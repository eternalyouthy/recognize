/* Run: node tests/audit-regression.test.cjs
 * Pure Node.js regression & security test suite (zero external dependencies).
 * Tests Progress Key codec/security/merge algebra, FSRS edge cases, Store persistence/rollback,
 * all 3 language packs (de/en/ru), WhichForm across all 6 language pairs, app.js adversarial routes
 * & Practice Studio modes, and Service Worker manifest completeness. */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');

const root = path.resolve(__dirname, '..');
const T = 1795608034567;
const DAY = 86400000;
const unrealm = v => v === undefined ? undefined : JSON.parse(JSON.stringify(v));

function envelope(version, lang, payload) {
  const body = Buffer.concat([
    Buffer.from([version]),
    lang === 'all' ? Buffer.alloc(2) : Buffer.from(lang),
    zlib.deflateRawSync(payload)
  ]);
  let crc = 0xffffffff;
  for (const byte of body) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  const check = Buffer.alloc(4);
  check.writeUInt32LE((crc ^ 0xffffffff) >>> 0);
  return 'RECGZ' + version + '-' + lang + '-' + Buffer.concat([body, check]).toString('base64url');
}

function varuint(n) {
  const out = [];
  do {
    const b = n % 128;
    n = Math.floor(n / 128);
    out.push(b + (n ? 128 : 0));
  } while (n);
  return Buffer.from(out);
}

function makeMockStorage() {
  const map = Object.create(null);
  return {
    _map: map,
    get length() { return Object.keys(map).length; },
    key(i) { return Object.keys(map)[i] || null; },
    getItem(k) { return Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null; },
    setItem(k, v) { map[k] = String(v); },
    removeItem(k) { delete map[k]; },
    clear() { Object.keys(map).forEach(k => delete map[k]); }
  };
}

function makeEl(tag, id, elements) {
  const classes = new Set();
  const attrs = Object.create(null);
  const el = {
    tagName: (tag || 'DIV').toUpperCase(),
    id: id || '',
    innerHTML: '',
    textContent: '',
    value: '',
    hidden: false,
    disabled: false,
    isConnected: true,
    dataset: {},
    style: { setProperty() {}, removeProperty() {} },
    classList: {
      add(...c) { c.forEach(x => classes.add(x)); },
      remove(...c) { c.forEach(x => classes.delete(x)); },
      toggle(x, f) { if (f === undefined) { if (classes.has(x)) classes.delete(x); else classes.add(x); } else if (f) classes.add(x); else classes.delete(x); },
      contains(x) { return classes.has(x); }
    },
    setAttribute(k, v) { attrs[k] = String(v); },
    getAttribute(k) { return k in attrs ? attrs[k] : null; },
    removeAttribute(k) { delete attrs[k]; },
    hasAttribute(k) { return k in attrs; },
    addEventListener() {},
    removeEventListener() {},
    appendChild(c) { return c; },
    insertAdjacentHTML() {},
    querySelector() { return null; },
    querySelectorAll() { return []; },
    closest() { return null; },
    contains() { return false; },
    focus() {},
    blur() {},
    remove() {},
    getBoundingClientRect() { return { top: 0, bottom: 0, left: 0, right: 0, width: 0, height: 0 }; }
  };
  if (id && elements) elements[id] = el;
  return el;
}

function createHarness(opts = {}) {
  const elements = Object.create(null);
  ['app', 'menuBtn', 'tabs', 'searchBtn', 'langBtn', 'langPair', 'langPop', 'userBtn', 'settingsBtn',
    'sidebar', 'sideToggle', 'scrim', 'main', 'bottomnav', 'toast'].forEach(id => makeEl('div', id, elements));
  const brand = makeEl('a');
  const logoLang = makeEl('span');
  const logoCode = makeEl('span');
  const docEl = makeEl('html');
  const bodyEl = makeEl('body');
  const headEl = makeEl('head');
  const winListeners = Object.create(null);
  const localStorage = opts.localStorage || makeMockStorage();

  const ctx = {
    console, setTimeout: () => 1, clearTimeout() {}, setInterval: () => 1, clearInterval() {},
    requestAnimationFrame: () => {},
    Date, Math, Object, Array, String, Number, Boolean, RegExp, Error, TypeError, RangeError,
    JSON, Promise, Map, Set, Uint8Array, DataView, Blob, TextEncoder, TextDecoder,
    CompressionStream, DecompressionStream,
    atob: globalThis.atob, btoa: globalThis.btoa,
    CSS: { escape: s => String(s) },
    localStorage,
    history: {
      state: null,
      replaceState(s, _t, u) {
        this.state = s;
        if (typeof u === 'string' && u.includes('#')) ctx.location.hash = u.slice(u.indexOf('#'));
      }
    },
    location: { protocol: 'http:', origin: 'http://localhost:8765', pathname: '/', search: '', hash: '#/start', replace(h) { this.hash = h; } },
    navigator: { clipboard: { writeText: () => Promise.resolve() } },
    matchMedia: () => ({ matches: false, addEventListener() {} }),
    scrollTo() {},
    confirm: () => true,
    alert: () => {},
    addEventListener(ev, fn) { (winListeners[ev] || (winListeners[ev] = [])).push(fn); },
    removeEventListener() {},
    document: {
      documentElement: docEl, body: bodyEl, head: headEl, title: '', activeElement: null, visibilityState: 'visible',
      addEventListener(ev, fn) { (winListeners['doc:' + ev] || (winListeners['doc:' + ev] = [])).push(fn); },
      removeEventListener() {},
      createElement: tag => makeEl(tag),
      getElementById: id => elements[id] || null,
      querySelector(sel) {
        if (sel.startsWith('#')) return elements[sel.slice(1)] || null;
        if (sel === '.brand') return brand;
        if (sel === '.logo-lang') return logoLang;
        if (sel === '.logo-code') return logoCode;
        return null;
      },
      querySelectorAll() { return []; }
    },
    window: null, self: null, globalThis: null
  };
  ctx.window = ctx.self = ctx.globalThis = ctx;
  vm.createContext(ctx);

  const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  const boot = [
    'js/core.js', 'js/i18n.js', 'js/topics.js', 'data/about.js', 'data/manifest.js',
    'data/links/cross.js', 'data/links/families.js', 'data/links/forms_cross.js', 'data/links/compare.js', 'data/links/false_friends_2.js', 'data/links/literature.js',
    'js/loader.js', 'js/validate.js', 'js/fsrs.js', 'js/store.js',
    'js/progress-key.js', 'js/whichform.js', 'js/roulette.js', 'js/search.js', 'js/reading.js', 'js/record.js', 'js/books.js', 'js/film.js', 'js/dictation.js', 'js/compare.js', 'js/similar.js',
    'js/forms/de.js', 'js/forms/en.js', 'js/forms/ru.js'
  ];
  boot.forEach(run);

  if (opts.loadPacks) {
    const GT = ctx.GT;
    for (const lang of Object.keys(ctx.GT_PACKS)) {
      const pack = GT.packs[lang] || GT.definePack(lang, {});
      GT._target = pack;
      const p = ctx.GT_PACKS[lang];
      for (const f of p.files) run((p.dir || '') + f);
      GT._target = null;
      pack.loaded = true;
      GT.setupExpressions(pack);
      GT.setupGrammarLevels(pack);
      GT.setupRootsExclusivity(pack);
      GT.validatePack(pack);
      (pack.config.afterLoad || []).forEach(fn => fn(pack));
    }
    GT.loadPack = lang => Promise.resolve(GT.packs[lang]);
  }
  if (opts.prepare) opts.prepare(ctx, run);
  if (opts.loadApp) run('js/app.js');

  return { ctx, GT: ctx.GT, elements, winListeners, localStorage, run };
}

function fresh(lang = 'de') {
  return { version: 2, language: lang, created: T - 100 * DAY, cards: {}, later: {}, deleted: {}, resetAt: 0, log: {}, lastPractice: null, lastExport: null };
}

async function testProgressKey() {
  const { GT } = createHarness();
  const DAMAGED = 'Key is damaged or incomplete — copy it again';

  // 1. Frozen v1 & v2 compatibility fixtures
  const f1 = require('./fixtures/progress-key-v1.json');
  const f2 = require('./fixtures/progress-key-v2.json');
  assert.deepEqual(unrealm(await GT.progressKey.decode(f1.key)), f1.data);
  assert.deepEqual(unrealm(await GT.progressKey.decode(f2.key)), f2.data);

  // 2. Version 0 rejected as DAMAGED (not "newer version")
  await assert.rejects(() => GT.progressKey.decode(envelope(0, 'all', Buffer.from([0]))), { message: DAMAGED });

  // 3. Future version still asks for site update
  const validBytes = Buffer.from(f1.key.slice('RECGZ1-en-'.length), 'base64url');
  const payload = zlib.inflateRawSync(validBytes.subarray(3, -4));
  await assert.rejects(() => GT.progressKey.decode(envelope(3, 'all', payload)), /newer version of RECGZ/);

  // 4. encode(null, 'de') rejects cleanly without TypeError
  await assert.rejects(() => GT.progressKey.encode(null, 'de'), { message: 'Unknown progress language.' });

  // 5. __proto__ in record extra JSON is rejected
  {
    const extra = Buffer.from('{"__proto__":{"polluted":true}}');
    const keyBytes = Buffer.from('a#rec');
    const p = Buffer.concat([
      varuint(0),
      varuint(3), varuint(2), varuint(0), varuint(0), varuint(0),
      varuint(1),
      varuint(0), varuint(keyBytes.length), keyBytes,
      varuint(0), varuint(extra.length), extra,
      varuint(0), varuint(0), varuint(0)
    ]);
    await assert.rejects(() => GT.progressKey.decode(envelope(1, 'de', p)), { message: DAMAGED });
  }

  // 6. __proto__ nested inside map tag=1 extra JSON is rejected
  {
    const keyBytes = Buffer.from('k1');
    const valJson = Buffer.from('{"nested":{"constructor":{"polluted":true}}}');
    const p = Buffer.concat([
      varuint(0),
      varuint(3), varuint(2), varuint(0), varuint(0), varuint(0),
      varuint(0),
      varuint(1), varuint(0), varuint(keyBytes.length), keyBytes, Buffer.from([1]), varuint(valJson.length), valJson,
      varuint(0), varuint(0)
    ]);
    await assert.rejects(() => GT.progressKey.decode(envelope(1, 'de', p)), { message: DAMAGED });
  }

  // 7. Quadratic prefix-compression memory bomb is rejected
  {
    const prefix = Buffer.alloc(50000, 97);
    const parts = [
      varuint(0),
      varuint(3), varuint(2), varuint(0), varuint(0), varuint(0),
      varuint(0),
      varuint(500)
    ];
    for (let i = 0; i < 500; i++) {
      const suf = Buffer.from(String(i).padStart(4, '0'));
      if (i === 0) parts.push(varuint(0), varuint(prefix.length + suf.length), prefix, suf);
      else parts.push(varuint(prefix.length), varuint(suf.length), suf);
      parts.push(Buffer.from([0]), varuint(0), varuint(0));
    }
    parts.push(varuint(0), varuint(0));
    await assert.rejects(() => GT.progressKey.decode(envelope(1, 'de', Buffer.concat(parts))), { message: DAMAGED });
  }

  // 8. Round-trip + opaque keys (toString, hasOwnProperty) + 2,000-pair commutativity/idempotence
  const d = fresh();
  d.cards['w1#rec'] = { state: 'review', s: 3.173, d: 7.1949, due: T + DAY, last: T, added: T - DAY, reps: 4, lapses: 1 };
  d.later.toString = T + 1;
  d.deleted.hasOwnProperty = T + 2;
  d.log['2026-11-26'] = { reviews: 12, learned: 4 };
  const k = await GT.progressKey.encodeAll({ de: d });
  assert.deepEqual(unrealm(await GT.progressKey.decode(k)), { progress: { de: d } });

  // Ids named like Object.prototype members must survive the merge too (legacy-id map lookup).
  const opaqueMerge = GT.store.mergeLangData(fresh(), d, 'de');
  assert.equal(opaqueMerge.later.toString, T + 1, 'later id "toString" lost in merge');
  assert.equal(opaqueMerge.deleted.hasOwnProperty, T + 2, 'deleted id "hasOwnProperty" lost in merge');

  let seed = 74649;
  const rand = n => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed % n; };
  const canonical = v => {
    if (v === null || typeof v !== 'object') return JSON.stringify(v);
    if (Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
    return '{' + Object.keys(v).sort().map(key => JSON.stringify(key) + ':' + canonical(v[key])).join(',') + '}';
  };
  for (let i = 0; i < 2000; i++) {
    const mk = () => {
      const p = fresh();
      p.resetAt = rand(5) ? 0 : T;
      for (let j = 0; j < 5; j++) {
        let time = T + rand(5);
        const id = 'random-' + j;
        switch (rand(5)) {
          case 0: {
            let card = GT.fsrs.newCard(time);
            card.added = time;
            for (let r = 0, n = rand(6); r < n; r++) card = GT.fsrs.rate(card, 1 + rand(4), time += rand(4), 0.9);
            p.cards[id + '#rec'] = card;
            break;
          }
          case 1: p.later[id] = time; break;
          case 2: p.deleted[id + '#rec'] = time; break;
          case 3: p.cards[id + '#rec'] = { state: 'known', known: time, last: time, added: time }; break;
        }
        if (rand(3) === 0) {
          p.notes = p.notes || {};
          p.notes[id] = { text: rand(3) === 0 ? '' : 'note-' + rand(5), ts: T + rand(5) };
        }
        if (rand(3) === 0) {
          p.bookmarks = p.bookmarks || {};
          p.bookmarks[id] = { on: rand(2) === 0, ts: T + rand(5) };
        }
      }
      p.log['2026-11-25'] = { reviews: rand(20), learned: rand(10) };
      return p;
    };
    const a = mk(), b = mk();
    const ab = GT.store.mergeLangData(a, b, 'de');
    const ba = GT.store.mergeLangData(b, a, 'de');
    assert.equal(canonical(ab), canonical(ba));
    assert.equal(canonical(ab), canonical(GT.store.mergeLangData(ab, a, 'de')));
    assert.equal(canonical(ab), canonical(GT.store.mergeLangData(ab, b, 'de')));
  }
}

function testFSRS() {
  const { GT } = createHarness();
  for (const badCard of [
    { state: 'review', s: 0, d: 5, last: 1000, due: 1000, reps: 1, lapses: 0 },
    { state: 'review', s: -1, d: 0, last: 1000, due: 1000, reps: 1, lapses: 0 },
    { state: 'review', s: NaN, d: Infinity, last: NaN, due: 1000, reps: -5, lapses: NaN },
    { state: 'known', known: T, last: T, added: T }
  ]) {
    for (const g of [1, 2, 3, 4]) {
      const out = GT.fsrs.rate(badCard, g, T, NaN);
      assert(Number.isFinite(out.s) && out.s > 0, 'FSRS s must stay finite > 0');
      assert(Number.isFinite(out.d) && out.d >= 1 && out.d <= 10, 'FSRS d must stay in [1,10]');
      assert(Number.isFinite(out.due) && out.due > T, 'FSRS due must stay finite');
      assert(Number.isInteger(out.reps) && out.reps >= 1);
      assert(Number.isInteger(out.lapses) && out.lapses >= 0);
      assert.equal(out.known, undefined);
    }
  }
}

async function testStore() {
  // 1. Tombstone clearing on re-learn / re-know / markLater
  {
    const { GT } = createHarness();
    const S = GT.store;
    const t = GT.now();
    S.setItemKnown('w1', t);
    S.removeItem('w1');
    S.setItemKnown('w1', t);
    assert(S.data.cards['w1#rec'] && S.data.cards['w1#prod']);
    assert(!S.data.deleted['w1#rec'] && !S.data.deleted['w1#prod']);
    let merged = S.mergeLangData(S.data, S.data, 'de');
    assert(merged.cards['w1#rec'] && merged.cards['w1#prod']);

    S.removeItem('w1');
    S.addItemToReview('w1', t, ['rec']);
    assert(S.data.cards['w1#rec'] && !S.data.deleted['w1#rec']);
    merged = S.mergeLangData(S.data, S.data, 'de');
    assert(merged.cards['w1#rec']);

    S.removeItem('w1');
    S.markLater('w1');
    merged = S.mergeLangData(S.data, S.data, 'de');
    assert(merged.later.w1 > 0);
  }

  // 2. Malformed JSON import & array cards rejected cleanly
  {
    const { GT } = createHarness();
    const S = GT.store;
    assert.throws(() => S.importJSON(JSON.stringify({ app: 'etrnl', progress: { de: { version: 2, cards: [1, 2, 3] } } })));
    S.importJSON(JSON.stringify({
      app: 'etrnl',
      progress: { de: { version: 2, cards: { 'x#rec': null, 'y#rec': 'str' }, later: { z: 'bad' }, log: { '2026-11-26': 'bad' } } }
    }));
    assert.deepEqual(unrealm(S.data.cards), {});
    assert.deepEqual(unrealm(S.data.later), {});
    assert.equal(S.data.log['2026-11-26'], undefined);
  }

  // 3. Corrupt localStorage key does not poison storageOk
  {
    const storage = makeMockStorage();
    storage.setItem('etrnl.progress.en.v1', '{corrupt json');
    const { GT } = createHarness({ localStorage: storage });
    GT.store.dataFor('en');
    assert.equal(GT.store.storageOk(), true);
  }

  // 4. Persisted unknown future language (fr) survives reload in knownLangs()
  {
    const storage = makeMockStorage();
    const frData = fresh('fr');
    frData.cards['bonjour#rec'] = { state: 'known', known: T, last: T, added: T };
    storage.setItem('etrnl.progress.fr.v1', JSON.stringify(frData));
    const { GT } = createHarness({ localStorage: storage });
    assert(GT.store.buildKeyProgress().fr);
    assert(GT.store.buildPayload(false).progress.fr);
    GT.store.resetAll();
    assert.deepEqual(unrealm(GT.store.dataFor('fr').cards), {});
  }

  // 5. importJSON rolls back all languages on QuotaExceededError
  {
    const storage = makeMockStorage();
    const { GT } = createHarness({ localStorage: storage });
    const S = GT.store;
    const origDe = fresh('de');
    origDe.cards['keep#rec'] = { state: 'known', known: T, last: T, added: T };
    S.importJSON(JSON.stringify({ app: 'etrnl', progress: { de: origDe } }), { replace: true, keepSettings: true });
    const beforeStorage = Object.assign({}, storage._map);

    const origSet = storage.setItem.bind(storage);
    let fail = false;
    storage.setItem = (k, v) => {
      if (k === 'etrnl.progress.ru.v1' && !fail) {
        fail = true;
        throw new Error('QuotaExceededError');
      }
      return origSet(k, v);
    };
    const incDe = fresh('de'); incDe.cards['new#rec'] = { state: 'known', known: T + 1, last: T + 1, added: T + 1 };
    const incRu = fresh('ru'); incRu.cards['ru#rec'] = { state: 'known', known: T + 1, last: T + 1, added: T + 1 };
    assert.throws(() => S.importJSON(JSON.stringify({ app: 'etrnl', progress: { de: incDe, ru: incRu } }), { keepSettings: true }), /Could not save progress/);
    assert.deepEqual(unrealm(storage._map), beforeStorage);
    assert(!S.dataFor('de').cards['new#rec']);
  }

  // 6. Legacy duplicate ID migration preserves progress and resolves collisions cleanly
  {
    const { GT } = createHarness();
    const S = GT.store;
    const legacyDe = fresh('de');
    legacyDe.cards['b1-health-brechen#rec'] = { state: 'known', known: T + 100, last: T + 100, added: T };
    const legacyRu = fresh('ru');
    legacyRu.cards['ru-w-delo#rec'] = { state: 'review', s: 4, d: 5, due: T + 2 * DAY, last: T + 50, added: T, reps: 2, lapses: 0 };
    const key = await GT.progressKey.encodeAll({ de: legacyDe, ru: legacyRu });
    const existingDe = fresh('de');
    existingDe.cards['r-brechen-brechen#rec'] = { state: 'review', s: 1, d: 5, due: T + DAY, last: T + 10, added: T, reps: 1, lapses: 0 };
    S.importJSON(JSON.stringify({ app: 'etrnl', progress: { de: existingDe } }), { replace: true, keepSettings: true });
    await S.addProgressKey(key);
    assert.equal(S.dataFor('de').cards['b1-health-brechen#rec'], undefined);
    assert.equal(S.dataFor('de').cards['r-brechen-brechen#rec'].state, 'known');
    assert.equal(S.dataFor('ru').cards['ru-w-delo#rec'], undefined);
    assert.equal(S.dataFor('ru').cards['ru-r-del-delo#rec'].reps, 2);
    const reEncoded = await GT.progressKey.encodeAll(S.buildKeyProgress());
    const decoded = await GT.progressKey.decode(reEncoded);
    assert.equal(decoded.progress.de.cards['r-brechen-brechen#rec'].state, 'known');
    assert.equal(decoded.progress.ru.cards['ru-r-del-delo#rec'].reps, 2);
    assert.equal(decoded.progress.de.notes, undefined, 'empty notes should not bloat Progress Key extra JSON');
    assert.equal(decoded.progress.de.bookmarks, undefined, 'empty bookmarks should not bloat Progress Key extra JSON');
  }

  // 7. Progress Key round-trip & cross-device merge with all new items, drills (en-gx-*, en-g5-*, ru-ge-*), notes & bookmarks
  {
    const { GT: GT1 } = createHarness();
    const S1 = GT1.store;
    // Empty blur on untouched card must NOT create empty note tombstone
    S1.use('de');
    S1.setNote('b1-work-vertrag', '   ');
    assert.deepEqual(unrealm(S1.dataFor('de').notes), {});

    // DE: new pro item + note with Cyrillic/umlauts + active bookmark + unbookmarked tombstone
    S1.addItemToReview('de-probal-med-1', T);
    S1.setNote('b1-health-rezept', 'Ärztliches Rezept ≠ кулинарный, но в DE оба!');
    S1.toggleBookmark('b1-work-vertrag');
    S1.toggleBookmark('b1-home-balkon');
    S1.toggleBookmark('b1-home-balkon'); // toggled OFF -> { on: false, ts }
    assert.equal(S1.isBookmarked('b1-home-balkon'), false);

    // EN: ZERO cards — ONLY bookmark on new B2 item + note on colon-ID item!
    S1.use('en');
    S1.toggleBookmark('en-b2h-tenancy');
    S1.setNote('en:available:adj:main', 'available for sth / to sb');

    // RU: new pro item + new slang + new grammar drills (ru-ge-* and en-gx-*/en-g5-* tested without packs loaded!)
    S1.use('ru');
    S1.setItemKnown('ru-pbal-lco1', T);
    S1.addItemToReview('ru-sl-crew-1', T, ['rec']);
    const drillCard = GT1.fsrs.newCard(T); drillCard.added = T;
    S1.setCard('ru-ge-wo-re1', drillCard);

    const key = await S1.generateProgressKey();
    assert(key.startsWith('RECGZ2-all-'), 'Expected V2 multi-language key');

    // Reset all on Device 1 and restore solely from Progress Key
    S1.resetAll();
    assert.equal(S1.dataFor('en').bookmarks['en-b2h-tenancy'], undefined);
    const res1 = await S1.addProgressKey(key);
    assert.deepEqual(unrealm(res1.languages), ['de', 'en', 'ru']);
    assert(res1.notes >= 2 && res1.bookmarks >= 2, 'Expected notes & bookmarks counted in addProgressKey summary');

    S1.use('en');
    assert.equal(S1.isBookmarked('en-b2h-tenancy'), true, '0-card language bookmark lost in Progress Key!');
    assert.equal(S1.note('en:available:adj:main'), 'available for sth / to sb', '0-card language note lost in Progress Key!');
    S1.use('ru');
    assert(S1.card('ru-ge-wo-re1') && !S1.card('ru-ge-wo-re1#prod'), 'ru-ge-* drill key misclassified');
    assert.equal(S1.card('ru-pbal-lco1#rec').state, 'known');

    // Cross-device merge on Device 2 (older note & older active bookmark get superseded by Device 1's key)
    const { GT: GT2 } = createHarness();
    const S2 = GT2.store;
    const oldDe = fresh('de');
    oldDe.notes = { 'b1-health-rezept': { text: 'old note', ts: 1000 } };
    oldDe.bookmarks = { 'b1-home-balkon': { on: true, ts: 1000 }, 'de-only-dev2': { on: true, ts: 2000 } };
    const oldEn = { version: 1, language: 'en', created: T, cards: { 'en-gx-perfect-1': drillCard, 'en-g5-perf-1': drillCard } };
    S2.importJSON(JSON.stringify({ app: 'etrnl', progress: { de: oldDe, en: oldEn } }), { replace: true, keepSettings: true });
    assert(S2.dataFor('en').cards['en-gx-perfect-1'] && !S2.dataFor('en').cards['en-gx-perfect-1#prod'], 'en-gx-* drill key misclassified on v1 migration');
    assert(S2.dataFor('en').cards['en-g5-perf-1'] && !S2.dataFor('en').cards['en-g5-perf-1#prod'], 'en-g5-* drill key misclassified on v1 migration');

    await S2.addProgressKey(key);
    S2.use('de');
    assert.equal(S2.note('b1-health-rezept'), 'Ärztliches Rezept ≠ кулинарный, но в DE оба!');
    assert.equal(S2.isBookmarked('b1-home-balkon'), false, 'unbookmark tombstone did not propagate via Progress Key');
    assert.equal(S2.isBookmarked('b1-work-vertrag'), true);
    assert.equal(S2.isBookmarked('de-only-dev2'), true, 'Device 2 local bookmark should be preserved');
  }
}

function testPacksAndWhichForm() {
  const { ctx, GT } = createHarness({ loadPacks: true });
  for (const lang of ['de', 'en', 'ru']) {
    const p = GT.packs[lang];
    assert.deepEqual(unrealm(p.loadErrors), [], lang + ' loadErrors');
    assert.deepEqual(unrealm(p.duplicates), [], lang + ' duplicates');
    assert.deepEqual(unrealm(p.missingOverlay || []), [], lang + ' missingOverlay');
    assert.deepEqual(unrealm(p.validation || []), [], lang + ' validation');

    // Words and Roots must be mutually exclusive, with zero root vs non-root lemma+pos duplicates
    const normHead = s => {
      let x = String(s || '').replace(/\+/g, '').replace(/\u0301/g, '').replace(/\[\[|\]\]/g, '').trim().toLowerCase();
      if (lang === 'de') x = x.replace(/^(der|die|das)\s+/i, '').replace(/^sich\s+/i, '');
      if (lang === 'en') x = x.replace(/^to\s+/i, '');
      return x.replace(/\s+/g, ' ');
    };
    const byLemmaPos = new Map();
    for (const it of p.items) {
      assert(!(it.tabs && it.tabs.words && it.tabs.roots), `${lang} dual Words+Roots membership on ${it.id}`);
      const k = normHead(it.t) + '|' + (it.pos || '');
      if (!byLemmaPos.has(k)) byLemmaPos.set(k, []);
      byLemmaPos.get(k).push(it);
    }
    for (const [k, arr] of byLemmaPos.entries()) {
      if (arr.length > 1) {
        const hasRoot = arr.some(x => x.tabs && x.tabs.roots);
        const hasNonRoot = arr.some(x => x.tabs && !x.tabs.roots);
        assert(!(hasRoot && hasNonRoot), `${lang} root vs non-root duplicate on ${k}: ${arr.map(x => x.id).join(', ')}`);
      }
    }
  }
  assert.equal(GT.packs.ru.byId['ru-r-govor-vygovarivat'].core, true, 'ru-r-govor-vygovarivat must be core');
  assert.deepEqual(unrealm(GT.whichForm.check()), []);
  if (ctx.ETEnglish) assert.deepEqual(unrealm(ctx.ETEnglish.errors), []);

  // Cross-language links
  (GT.links || []).forEach((g, idx) => {
    assert(g.langs && g.langs.length >= 2, 'link #' + idx);
    g.langs.forEach(l => {
      const e = g.entries[l], pk = GT.packs[l];
      assert(pk && pk.byId[e.id] && pk.byId[e.id].type !== 'drill', 'link #' + idx + ' ' + l);
    });
  });

  // WhichForm across all 6 language pairs
  const api = { page() {}, esc: s => String(s == null ? '' : s), crumbs: s => s, setKeys() {} };
  for (const learn of ['de', 'en', 'ru']) {
    for (const know of ['ru', 'en', 'de']) {
      if (learn === know) continue;
      GT.setActive(learn);
      GT.know = know;
      const d = GT.whichForm.active();
      const ref = d.reference(api);
      assert(!/\bundefined\b/.test(ref), `ref undefined ${know}->${learn}`);
      const cases = GT.FORMS_CROSS.casesPage(api);
      assert(!/\bundefined\b/.test(cases), `cases undefined ${know}->${learn}`);
      const modes = typeof d.modes === 'function' ? d.modes() : d.modes;
      for (const m of modes) {
        const gm = d.games[m.game];
        const items = gm.items().filter(it => !gm.match || gm.match(it, m.id));
        assert(items.length > 0, `empty mode ${know}->${learn} ${m.id}`);
        for (const raw of items) {
          const t = gm.task(raw);
          const ans = gm.answer(t);
          const opts = gm.options(t);
          assert(opts.includes(ans), `ans missing from opts ${know}->${learn} ${m.id}`);
          gm.question(t, { revealed: false, hint: 1, ans, esc: api.esc, blank: '___' });
          gm.hint(t, 1, api.esc);
          gm.hint(t, 2, api.esc);
          gm.explain(t, opts.find(o => o !== ans));
          if (gm.forms) gm.forms.html(t, api.esc);
        }
      }
    }
  }
}

/** The whole app with all packs: a route is opened with triggerHash(hash). */
async function openApp() {
  const h = createHarness({ loadPacks: true, loadApp: true }), { ctx, winListeners } = h;
  await new Promise(r => setImmediate(r));
  const triggerHash = hash => {
    ctx.history.state = null;
    ctx.location.hash = hash;
    (winListeners.hashchange || []).forEach(fn => fn());
  };
  return Object.assign({ triggerHash, clickFns: winListeners['doc:click'] || [], submitFns: winListeners['doc:submit'] || [] }, h);
}

async function testStudio() {
  const { ctx, GT, elements, winListeners, triggerHash, clickFns, submitFns } = await openApp();

  // Adversarial routes: no crashes, no raw HTML injection
  const xssHash = '#/roots/drill/%22%3E%3Cimg%20src=x%20onerror=alert(1)%3E';
  for (const h of [
    '#/item/toString', '#/item/__proto__', '#/item/nonexistent',
    '#/roots/toString', '#/roots/p-toString', '#/roots/s-toString', '#/roots/c-toString',
    xssHash, '#/practice?kind=toString&scope=root:toString', '#/practice?level=constructor',
    '#/review/toString', '#/grammar/toString', '#/words/toString'
  ]) {
    triggerHash(h);
    assert(!elements.main.innerHTML.includes('<img src=x onerror'), 'XSS payload leaked in ' + h);
  }

  // Verify Practice Studio modes across all 3 languages (including gov, falsefriends, stress)
  const modes = ['colloc', 'mixed', 'cloze', 'translation', 'recognition', 'derivative', 'builder', 'duel', 'family', 'match', 'odd', 'blitz', 'gender', 'affix', 'grammar', 'gov', 'falsefriends', 'stress'];
  for (const lang of ['de', 'en', 'ru']) {
    await GT.setLanguages('learn', lang);
    for (const kind of modes) {
      if (lang === 'en' && kind === 'gender') continue;
      if (lang === 'ru' && kind === 'colloc') continue;
      if (lang !== 'ru' && kind === 'stress') continue;
      const fakeForm = {
        dataset: { act: 'studio-start' },
        elements: {
          kind: { value: kind }, level: { value: 'all' }, section: { value: 'all' },
          topic: { value: '', disabled: true }, limit: { value: '12' }, studied: { checked: false },
          grammar: { value: '' }
        }
      };
      submitFns.forEach(fn => fn({ target: fakeForm, preventDefault() {} }));
      const st = GT.studioState();
      assert(st && st.questions.length > 0, `empty studio ${lang} ${kind}`);
      for (const q of st.questions) {
        if (q.options) {
          assert(q.answer && typeof q.answer === 'string' && q.answer.trim().length > 0, `blank studio answer in ${lang} ${kind}`);
          assert(q.options.every(o => typeof o === 'string' && o.trim().length > 0), `blank studio option in ${lang} ${kind}`);
          assert(q.options.includes(q.answer), `answer missing from studio options in ${lang} ${kind}`);
        }
      }
    }
  }

  // False friends quiz: four options, no meaning of a linked entry and none that shares a word with the answer
  for (const know of ['ru', 'en', 'de']) {
    await GT.setLanguages('know', know); await GT.setLanguages('learn', know === 'de' ? 'en' : 'de');
    const stems = s => (s.toLowerCase().replace(/\u0301/g, '').match(/[a-zäöüßа-яё]{4,}/g) || []).map(w => w.slice(0, 5));
    const clean = s => s.replace(/\s*\((?:=\s*|nicht\s)[^)]*\)/g, '').trim();
    GT.FALSE_FRIENDS.forEach(ff => [0, 1].forEach(side => {
      const o = GT.ffOptions(ff, side), trap = clean(ff[side ? 'meaning1' : 'meaning2'][know]);
      assert(o.options.length === 4 && new Set(o.options).size === 4 && o.options.includes(o.answer), `${ff.id} ${know}: bad options ${o.options}`);
      assert.equal(o.answer, clean(ff[side ? 'meaning2' : 'meaning1'][know]));
      const linked = GT.FALSE_FRIENDS.filter(x => (ff.like || []).includes(x.id) || (x.like || []).includes(ff.id));
      o.options.filter(x => x !== o.answer && x !== trap).forEach(x => {
        assert(!stems(x).some(w => stems(o.answer).includes(w)), `${ff.id} ${know}: "${x}" shares a word with "${o.answer}"`);
        assert(!linked.some(l => clean(l.meaning1[know]) === x || clean(l.meaning2[know]) === x), `${ff.id} ${know}: option from a linked entry`);
      });
    }));
  }
  await GT.setLanguages('know', 'ru');

  // English verb patterns: a wrong option never shares a preposition or complement type with the right one
  await GT.setLanguages('learn', 'en');
  const govOf = h => GT.items.find(i => i.gov && i.t === h);
  const keysOf = (h, ans) => GT.govParts(govOf(h).gov, govOf(h), ans).slice().sort().join(',');
  assert.equal(keysOf('accuse', true), 'obj,of');
  assert.equal(keysOf('insist', true), 'on,that,upon');
  assert.equal(keysOf('let', true), 'bare inf,obj,to');
  assert.equal(keysOf('avoid', true), 'ing,obj');
  let govAsked = 0;
  GT.items.filter(i => i.gov).forEach(it => {
    const q = GT.govQuestion(it);
    if (!q) return;
    govAsked++;
    assert(GT.govParts(it.gov, it, true).length, 'no complement recognised in the pattern of ' + it.t + ': ' + it.gov);
    assert.equal(new Set(q.options).size, 4, 'gov options for ' + it.t);
    const right = GT.govParts(it.gov, it, true);
    q.options.filter(o => o !== q.answer).forEach(o => {
      assert(!GT.govParts(o, null).some(k => right.includes(k)), it.t + ': wrong option "' + o + '" also fits "' + q.answer + '"');
    });
  });
  assert(govAsked >= 200, 'English gov questions: ' + govAsked);

  // Verify False Friends trainer across all 6 (know, learn) pairs symmetrically (both side=0 and side=1, zero raw +)
  for (const learn of ['de', 'en', 'ru']) {
    for (const know of ['ru', 'en', 'de']) {
      if (learn === know) continue;
      await GT.setLanguages('learn', learn);
      await GT.setLanguages('know', know);
      const fakeForm = {
        dataset: { act: 'studio-start' },
        elements: {
          kind: { value: 'falsefriends' }, level: { value: 'all' }, section: { value: 'all' },
          topic: { value: '', disabled: true }, limit: { value: '25' }, studied: { checked: false },
          grammar: { value: '' }
        }
      };
      submitFns.forEach(fn => fn({ target: fakeForm, preventDefault() {} }));
      const st = GT.studioState();
      assert(st && st.questions.length >= 6, `too few falsefriends questions for ${know}->${learn}`);
      for (const q of st.questions) {
        assert(q.answer && q.answer.trim().length > 0, `empty FF answer ${know}->${learn} ${q.id}`);
        assert.equal(q.options.length, 4, `FF options != 4 for ${know}->${learn} ${q.id}`);
        assert.equal(new Set(q.options).size, 4, `duplicate FF options for ${know}->${learn} ${q.id}`);
        assert(q.options.includes(q.answer), `FF answer missing from options for ${know}->${learn} ${q.id}`);
        assert(!/\+[аеиоуыэюяАЕИОУЫЭЮЯ]/.test(q.word + ' ' + q.otherWord + ' ' + q.answer + ' ' + q.explain), `raw + stress leaked in FF ${q.id}`);
      }
    }
  }
}

async function testRoulette() {
  const { ctx, GT, elements, winListeners, triggerHash, clickFns, submitFns } = await openApp();

  // Root roulette renders build & same modes across all 6 language pairs without leaks or Review store mutation
  const forbiddenByLang = {
    de: ['vorstellen', 'besetzt', 'abgesehen', 'gefällt', 'fällt etw. auf', 'kommt an auf'],
    en: ['look out', 'carried away', 'call in'],
    ru: []
  };
  for (const lang of ['de', 'en', 'ru']) {
    await GT.setLanguages('learn', lang);
    const knowLangs = ['ru', 'en', 'de'].filter(k => k !== lang);
    const pool = GT.roulette.pool();
    assert(pool.all.length > 0, `empty roulette pool in ${lang}`);
    if (lang === 'de') {
      const poolT = new Set(pool.all.map(w => w.t));
      assert(!poolT.has('freisprechen') && !poolT.has('fernsehen') && !poolT.has('beantragen'), 'non-standard DE compound leaked into roulette pool');
    }
    for (const w of pool.all) {
      const r = GT.roots[w.rootId];
      if (!w.base) {
        assert(w.core, `non-core word in roulette pool: ${lang} ${w.t}`);
        const pk = lang === 'ru' && w.prefix === 'об' ? 'о' : w.prefix;
        assert(GT.prefixes[pk], `unregistered prefix in roulette pool: ${lang} ${w.t} (${w.prefix})`);
      }
      const pd = Array.isArray(w.prefixDrill) ? w.prefixDrill[0] : w.prefixDrill;
      const ex = (pd && w.examples && w.examples[pd.ex]) || (w.examples && w.examples[0]);
      for (const kl of knowLangs) {
        await GT.setLanguages('know', kl);
        assert(ex && GT.gl(ex), `missing example context for roulette card ${lang}->${kl} ${w.t}`);
        const pg = GT.roulette.promptGloss(w, r, GT.roulette.pfxDisplayOf(w, r), !w.prefix, !!w.particle);
        assert(pg.length > 0, `empty promptGloss for ${lang}->${kl} ${w.t}`);
        if (!w.base) {
          const cleanT = String(w.t || '').replace(/^sich\s+/, '').replace(/\u0301/g, '').toLowerCase();
          assert(!pg.toLowerCase().includes(cleanT), `target word leaked in promptGloss: ${lang}->${kl} ${w.t} -> ${pg}`);
          for (const bad of forbiddenByLang[lang]) {
            assert(!pg.toLowerCase().includes(bad), `forbidden leak "${bad}" in promptGloss: ${lang}->${kl} ${w.t} -> ${pg}`);
          }
        }
      }
    }

    const knowLang = lang === 'ru' ? 'en' : 'ru';
    await GT.setLanguages('know', knowLang);
    const beforeCards = JSON.stringify(GT.store.data.cards);
    triggerHash('#/roots/roulette');
    const st = GT.roulette.state();
    assert.equal(st.mode, 'build', `roulette default mode not build in ${lang}`);
    assert(elements.main.innerHTML.includes('id="rrGame"'), `roulette missing in ${lang}`);
    assert(elements.main.innerHTML.includes('class="drill ag-card"'), `roulette card missing in ${lang}`);
    assert(elements.main.innerHTML.includes('class="rr-prompt-mean"'), `roulette translation prompt missing in ${lang}`);
    assert(elements.main.innerHTML.includes('class="rr-prompt-ctx"'), `roulette usage context missing in ${lang}`);
    assert(elements.main.innerHTML.includes('class="rr-base"'), `roulette base root missing in ${lang}`);
    assert(elements.main.innerHTML.includes('rr-opts-pfx'), `roulette prefix options missing in ${lang}`);
    assert(!elements.main.innerHTML.includes('class="rr-base-gl"'), `roulette spoiled base gloss before reveal in ${lang}`);
    assert(elements.main.innerHTML.includes('1–6 · H hint'), `roulette 6-option key hint missing in ${lang}`);
    assert(!elements.main.innerHTML.includes('rr-opts-mean'), `roulette old meaning options still rendered in ${lang}`);
    assert(!elements.main.innerHTML.includes('Guess the meaning'), `roulette old mode tab still rendered in ${lang}`);
    assert(elements.main.innerHTML.includes(`lang="${knowLang}"`), `roulette translation missing known lang ${knowLang} for ${lang}`);
    assert.equal(st.cur.optPfx.length, 6, `roulette expected 6 options in ${lang}`);
    assert.equal(new Set(st.cur.optPfx.map(s => s.toLowerCase())).size, 6, `roulette options not distinct in ${lang}`);
    assert.equal(st.cur.optPfx[5], '—', `roulette missing dash option in slot 6 for ${lang}`);
    assert(st.cur.optPfx.includes(st.cur.pfxDisplay), `roulette answer missing from options in ${lang}`);
    elements.rrGame = { innerHTML: '' };
    try {
      const modeBtn = { dataset: { rr: 'mode', v: 'same' } };
      clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-rr]' ? modeBtn : null) }, preventDefault() {} }));
      const sameSt = GT.roulette.state();
      assert.equal(sameSt.mode, 'same', `roulette failed to switch to same mode in ${lang}`);
      assert.equal(sameSt.cur.optPfx.length, 6, `same mode expected 6 options in ${lang}`);
      assert.equal(sameSt.cur.optPfx[5], '—', `same mode missing dash option in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('class="rr-prompt-mean"'), `same mode missing translation prompt in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('class="rr-prompt-ctx"'), `same mode missing usage context in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('rr-opts-pfx'), `same mode missing prefix options in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('rr-next'), `same mode missing full-width Next button in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('Switch root'), `same mode missing Switch root button in ${lang}`);
      assert(!elements.rrGame.innerHTML.includes('class="rr-base-gl"'), `same mode spoiled base gloss before reveal in ${lang}`);
      assert(!elements.rrGame.innerHTML.includes('rr-opts-mean'), `same mode rendered old meaning options in ${lang}`);
      const hintBtn = { dataset: { rr: 'hint' } };
      clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-rr]' ? hintBtn : null) }, preventDefault() {} }));
      assert(elements.rrGame.innerHTML.includes('class="rr-hints"'), `hint 1 missing .rr-hints in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('class="rr-h-blank"'), `hint 1 missing masked sentence in ${lang}`);
      clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-rr]' ? hintBtn : null) }, preventDefault() {} }));
      assert.equal(GT.roulette.state().hint, 2, `hint 2 did not advance in ${lang}`);
      clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-rr]' ? hintBtn : null) }, preventDefault() {} }));
      const hintedSt = GT.roulette.state();
      assert.equal(hintedSt.cur.elim.length, 3, `hint 3 did not eliminate 3 options in ${lang}`);
      assert(!hintedSt.cur.elim.includes(hintedSt.cur.pfxDisplay), `hint 3 eliminated the correct answer in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('rr-elim'), `hint 3 missing rr-elim class in ${lang}`);
      const elimBtn = { dataset: { rr: 'opt', v: hintedSt.cur.elim[0] } };
      clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-rr]' ? elimBtn : null) }, preventDefault() {} }));
      assert.equal(GT.roulette.state().revealed, false, `eliminated option was clickable in ${lang}`);
      const optBtn = { dataset: { rr: 'opt', v: sameSt.cur.pfxDisplay } };
      clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-rr]' ? optBtn : null) }, preventDefault() {} }));
      assert(elements.rrGame.innerHTML.includes('class="drill-answer"'), `roulette failed to reveal answer in ${lang}`);
      assert(elements.rrGame.innerHTML.includes('class="btn primary rr-next"'), `revealed roulette missing full-width Next button in ${lang}`);
      const backBtn = { dataset: { rr: 'mode', v: 'build' } };
      clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-rr]' ? backBtn : null) }, preventDefault() {} }));
    } finally {
      delete elements.rrGame;
    }
    assert.equal(JSON.stringify(GT.store.data.cards), beforeCards, `roulette mutated store in ${lang}`);
    triggerHash('#/practice');
    assert(elements.main.innerHTML.includes('Root roulette'), `practice Games missing Root roulette in ${lang}`);
    assert(!elements.main.innerHTML.includes('guess the meaning or build the word'), `practice card still has old roulette desc in ${lang}`);
  }

  // Feature flag OFF hides Root roulette entry points and redirects #/roots/roulette -> #/roots
  await GT.setLanguages('learn', 'de');
  GT.pack.config.features.rootRoulette = false;
  try {
    triggerHash('#/roots');
    assert(!elements.main.innerHTML.includes('Play Root roulette'), 'roots button shown when flag off');
    assert(!elements.sidebar.innerHTML.includes('#/roots/roulette'), 'sidebar link shown when flag off');
    triggerHash('#/practice');
    assert(!elements.main.innerHTML.includes('#/roots/roulette'), 'practice card shown when flag off');
    triggerHash('#/roots/roulette');
    assert.equal(ctx.location.hash, '#/roots', 'disabled roulette did not redirect to #/roots');
  } finally {
    GT.pack.config.features.rootRoulette = true;
  }

  // Review landing respects filter for "next card"
  await GT.setLanguages('learn', 'de');
  const deWords = GT.items.find(x => x.tab === 'words');
  const deIt = GT.items.find(x => x.tab === 'it');
  const futureCard = { state: 'review', s: 5, d: 5, due: Date.now() + 5 * DAY, last: Date.now(), added: Date.now(), reps: 1, lapses: 0 };
  GT.store.setCard(deWords.id + '#rec', futureCard);
  triggerHash('#/review/it.' + deIt.topic);
  assert(elements.main.innerHTML.includes('No cards in this filter yet'), 'Review next card leaked from another filter');

  // Cross-language equivalent jump on language switch (#/roots/<id> & #/item/<id>)
  elements.rdetail = { innerHTML: '' };
  try {
    await GT.setLanguages('know', 'ru');
    await GT.setLanguages('learn', 'de');
    triggerHash('#/roots/sprechen');
    await GT.setLanguages('know', 'de'); // swaps RU->DE to DE->RU
    assert.equal(decodeURIComponent(ctx.location.hash), '#/roots/говор', 'sprechen did not jump to говор');
    assert(elements.rdetail.innerHTML.includes('ru-r-govor-govorit'), 'говор detail missing говорить');

    await GT.setLanguages('know', 'ru'); // swaps back to RU->DE on говор -> sprechen
    assert.equal(decodeURIComponent(ctx.location.hash), '#/roots/sprechen', 'говор did not jump back to sprechen');

    const selBtn = { tagName: 'BUTTON', dataset: { act: 'root-select', root: 'sprechen', id: 'r-sprechen-aussprechen' } };
    clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-act]' ? selBtn : null) }, preventDefault() {} }));
    await GT.setLanguages('learn', 'ru');
    assert.equal(decodeURIComponent(ctx.location.hash), '#/roots/говор');
    assert(elements.rdetail.innerHTML.includes('ru-r-govor-vygovarivat'), 'aussprechen did not select выговаривать');

    await GT.setLanguages('learn', 'de');
    assert.equal(decodeURIComponent(ctx.location.hash), '#/roots/sprechen');
    assert(elements.rdetail.innerHTML.includes('r-sprechen-aussprechen'), 'выговаривать did not jump back to aussprechen');

    triggerHash('#/roots/nehmen');
    await GT.setLanguages('learn', 'en');
    assert.equal(decodeURIComponent(ctx.location.hash), '#/roots/vf-take');
    await GT.setLanguages('learn', 'ru');
    assert.equal(decodeURIComponent(ctx.location.hash), '#/roots/бр');

    await GT.setLanguages('learn', 'de');
    triggerHash('#/item/b1-health-rezept');
    await GT.setLanguages('learn', 'ru');
    assert.equal(ctx.location.hash, '#/item/ru-w-recept');
    await GT.setLanguages('learn', 'en');
    assert.equal(decodeURIComponent(ctx.location.hash), '#/item/en:prescription:n:main');

    // Unlinked root falls back cleanly to #/roots without crashing
    await GT.setLanguages('learn', 'de');
    triggerHash('#/roots/Arbeit');
    await GT.setLanguages('learn', 'en');
    assert.equal(ctx.location.hash, '#/roots');
  } finally {
    delete elements.rdetail;
  }
}

async function testAppAndSW() {
  const { ctx, GT, elements, winListeners, triggerHash, clickFns, submitFns } = await openApp();

  // Phases 1-6 feature & content parity checks
  // 1) Global search (GT.search.query)
  assert(GT.search && typeof GT.search.query === 'function', 'GT.search.query missing');
  const qRes = GT.search.query('Vertrag', { lang: 'all' });
  assert(qRes.length > 0, 'Global search returned no hits for Vertrag');
  const qTool = GT.search.query('false friends', { lang: 'tools' });
  assert(qTool.some(r => r.href === '#/false-friends'), 'Global search missing False Friends tool');

  // 2) Reading & Audio passages (#/read, #/audio)
  const passages = l => Object.values(GT.packs[l].passages).flat();
  const short = l => passages(l).filter(ps => (!ps.questions || ps.short) && !ps.task).length, long = l => passages(l).filter(ps => ps.questions && !ps.short).length;
  assert.deepEqual(['de', 'en', 'ru'].map(short), [119, 118, 70], 'short passages de / en / ru');
  assert.deepEqual(['de', 'en', 'ru'].map(long), [95, 98, 24], 'long texts de / en / ru');
  const cyrText = /[а-яё]/i;
  for (const l of ['de', 'en', 'ru']) for (const key of Object.keys(GT.packs[l].passages)) {
    assert((GT.packs[l].members[key] || []).length, `passage for an empty topic: ${l} ${key}`);
    for (const ps of GT.packs[l].passages[key]) {
      for (const s of ps.sentences) for (const m of s.t.matchAll(/\{\{[^|}]+\|([^}]+)\}\}/g)) assert(GT.packs[l].byId[m[1]], `passage links to a missing card: ${l} ${key} ${m[1]}`);
      if (!ps.questions) continue;
      const other = l === 'de' ? 'en' : 'de', at = l + ' ' + ps.id;
      const words = ps.sentences.map(s => s.t.replace(/\{\{([^|}]+)\|[^}]+\}\}/g, '$1')).join(' ').split(/\s+/).length;
      // Russian has no articles: the same content takes fewer words
      if (!ps.short) assert(words >= (l === 'ru' ? 155 : 190) && words <= 360, `${at}: ${words} words`);
      assert(ps.questions.length >= (ps.short ? 3 : 4), at + ': enough questions');
      if (!ps.short) assert(ps.title.ru && ps.title[other] && ps.title[l] && /^(B1|B2|C1)$/.test(ps.level), at + ': title in three languages, level');
      if (l === 'ru') {
        assert(ps.sentences.every(s => cyrText.test(s.t) && s.en && s.de && !cyrText.test(s.en + s.de)), at + ': Russian leaked or a translation is missing');
        assert(ps.questions.every(q => [q.q].concat(q.options).every(x => cyrText.test(x) && !/[a-z+]/i.test(x))), at + ': questions must be in the learned language');
        continue;
      }
      assert(ps.sentences.every(s => cyrText.test(s.ru) && !cyrText.test(s.t + s[other])), at + ': Russian leaked or missing');
      assert(ps.questions.every(q => !cyrText.test(q.q + q.options.join(''))), at + ': questions must be in the learned language');
    }
  }
  // The right option must not be recognisable by its position or by being the longest one
  for (const l of ['de', 'en', 'ru']) {
    const qs = passages(l).flatMap(ps => ps.questions || []);
    if (qs.length < 40) continue;
    for (let i = 0; i < 3; i++) assert(qs.filter(q => q.answer === i).length / qs.length > 0.2, l + ': answers cluster by position');
    assert(qs.filter(q => q.options.every((o, i) => i === q.answer || o.length < q.options[q.answer].length)).length / qs.length < 0.5, l + ': the right answer is usually the longest');
  }

  // A topic holds several passages; none replaces another, repeated ids are reported, bad questions are caught
  {
    const p = GT.definePack('xx', { baseKnown: 'ru', TOPICS: { words: [{ id: 'a', name: 'A' }] } });
    GT._target = p;
    const sent = [{ t: 'Eins.', ru: 'Один.', en: 'One.' }];
    GT.registerPassages([
      { tab: 'words', topic: 'a', title: 'one', sentences: sent },
      { tab: 'words', topic: 'a', title: 'two', sentences: sent },
      { tab: 'words', topic: 'a', id: 'x', title: 'three', sentences: sent, questions: [{ q: 'Q?', options: ['a', 'b', 'c'], answer: 1, ref: 0 }] },
      { tab: 'words', topic: 'a', id: 'x', title: 'again', sentences: sent },
      { tab: 'words', topic: 'a', id: 'y', title: 'bad', sentences: sent, questions: [{ q: 'Q?', options: ['a', 'a', 'c'], answer: 3, ref: 4 }] }
    ]);
    GT._target = null;
    assert.deepEqual(unrealm(p.passages['words.a'].map(x => x.id)), ['1', '2', 'x', 'y']);
    assert.deepEqual(unrealm(p.duplicates), ['passage:x']);
    const errs = GT.validatePack(p).filter(e => e.startsWith('passage'));
    assert(['different options', 'answer out of range', 'ref must point', 'missing de translation'].every(m => errs.some(e => e.includes('/y') && e.includes(m))), errs.join('\n'));
    assert(!errs.some(e => /\/[12]/.test(e)), 'short passages need only the base language');
    delete GT.packs.xx;
  }

  // GT.enrich appends examples (overlays match them by position) and collocations; the validator checks collocations
  {
    const p = GT.packs.xx = { lang: 'xx', config: { baseKnown: 'ru', TOPICS: {} }, byId: { w: { id: 'w', t: 'w', ru: 'ж', examples: [{ t: '[[a]]', ru: 'а' }] } }, passages: {}, duplicates: [], roots: {}, prefixes: {} };
    GT._target = p;
    GT.enrich({ w: { examples: [{ t: '[[b]]', ru: 'б', en: 'b' }], colloc: [{ t: 'x y', ru: 'икс', en: 'x', de: 'x' }, { t: 'X y', ru: 'икс', en: 'икс' }] }, gone: { colloc: [] } });
    GT._target = null;
    assert.deepEqual(unrealm(p.byId.w.examples.map(x => x.t)), ['[[a]]', '[[b]]'], 'examples are appended');
    assert.deepEqual(unrealm(p.missingOverlay), ['gone']);
    const errs = GT.validatePack(p);
    assert(['colloc 1 repeated', 'colloc 1 without de', 'colloc 1: Russian in the en'].every(m => errs.some(e => e.includes(m))) && !errs.some(e => e.includes('colloc 0')), errs.join('\n'));
    delete GT.packs.xx;
  }
  for (const l of ['de', 'en']) for (const k of ['en', 'de', 'ru'].filter(x => x !== l)) {
    await GT.setLanguages('learn', l); await GT.setLanguages('know', k);
    const list = GT.pack.items.filter(i => i.colloc);
    assert(list.length >= 500, l + ' cards with collocations: ' + list.length);
    assert(list.every(i => i.examples.length >= 2), l + ': every card with collocations has a second example');
    // When the new example shows another sense, every example names its sense (the older ones: the card's gloss).
    const sensed = list.filter(i => i.examples.some(e => e.sense));
    assert(sensed.length >= 15, l + ' examples in another sense: ' + sensed.length);
    sensed.forEach(i => i.examples.forEach(e => { const v = GT.lx(e, 'sense'); assert(v && /[а-яё]/i.test(v) === (k === 'ru'), i.id + ' sense for ' + k + ': ' + v); }));
    // Cards written with one example per sense (their own senses are plain strings) name one sense in each example instead.
    const perSense = i => i.examples.filter(e => typeof e.sense === 'string').length >= 2;
    assert(sensed.every(i => perSense(i) || GT.lx(i.examples[0], 'sense') === GT.gl(i)), l + ': the first example keeps the main meaning');
    triggerHash('#/item/' + encodeURIComponent(list[0].id));
    const ch = list.find(i => i.type === 'chunk'); triggerHash('#/item/' + encodeURIComponent(ch.id)); assert(elements.main.innerHTML.includes('<ul class="colloc">'), l + ': collocations on a phrase card'); triggerHash('#/item/' + encodeURIComponent(list[0].id));
    const box = (elements.main.innerHTML.match(/<ul class="colloc">[\s\S]*?<\/ul>/) || [''])[0];
    assert(box.includes('colloc-tr" lang="' + k + '"') && /[а-яё]/i.test(box) === (k === 'ru'), l + '/' + k + ' collocations on the card');
  }

  // Every drill shown on a grammar page is registered: otherwise a click on it does nothing and My mistakes loses it
  for (const l of ['de', 'en', 'ru']) for (const pg of Object.values(GT.packs[l].grammar)) for (const d of pg.drills) assert(GT.packs[l].byId[d.id] === d && d.topic === pg.id, l + ' drill not registered on its page: ' + d.id);

  // Every B2–C1 grammar lesson has at least 12 drills, and a reorder drill's other orders use exactly its tokens
  for (const l of ['de', 'en']) {
    await GT.setLanguages('learn', l);
    const words = t => t.toLowerCase().replace(/[.,!?;:„“”"'’()…–—]/g, ' ').trim().split(/\s+/).sort().join(' ');
    for (const pg of Object.values(GT.pack.grammar)) {
      if (/^(B2|C1)/.test(pg.level || '')) assert(pg.drills.length >= 12, l + ' grammar ' + pg.id + ': ' + pg.drills.length + ' drills');
      for (const d of pg.drills) if (d.kind === 'reorder') for (const x of [d.answer].concat(d.accepted || [])) assert.equal(words(x), words(d.tokens.join(' ')), d.id + ': ' + x);
    }
  }

  // Books: every chapter has translated sentences, and every explained word occurs in its sentence
  {
    for (const b of GT.BOOKS) b.chapters.forEach((_, ci) => {
      let ch = null; const reg = GT.registerChapter;
      new Function('GT', fs.readFileSync(path.join(root, 'data/books/' + b.id + '/' + (ci + 1) + '.js'), 'utf8'))({ registerChapter: (id, n, d) => { assert.equal(id + n, b.id + (ci + 1)); ch = d; reg(id, n, d); } });
      const tl = ['de', 'en', 'ru'].filter(l => l !== b.lang && (l !== 'en' || b.lang === 'de') && (l !== 'de' || b.lang === 'en')); // de: en+ru, en: de+ru
      ch.sentences.forEach((s, i) => {
        assert(s.t && tl.every(l => s[l]) && (s.words || []).every(w => tl.every(l => w[l])), b.id + ' sentence ' + i + ' needs text and translation');
        if (s.parts) {
          const sets = Object.keys(s.parts).map(l => {
            const cuts = s.parts[l], text = s[l];
            assert(cuts[0][0] === 0 && cuts.every((c, j) => c[0] < text.length && (!j || c[0] > cuts[j - 1][0])), b.id + ' sentence ' + i + ' parts ' + l);
            return [...new Set(cuts.map(c => c[1]))].sort().join();
          });
          assert(new Set(sets).size === 1, b.id + ' sentence ' + i + ': every part needs its counterpart');
        }
        (s.words || []).forEach(w => assert(s.t.includes(w.w) && w.b, b.id + ' sentence ' + i + ': ' + w.w));
      });
      // Film of the chapter: every cut is found in its sentence, every shot has a scene and comes in order
      if (!b.films || !b.films[ci + 1]) return;
      new Function('GT', fs.readFileSync(path.join(root, 'data/books/' + b.id + '/' + (ci + 1) + '.film.js'), 'utf8'))(GT);
      const film = GT.film.get(b.id, ci + 1), flat = x => x.replace(/\s/g, '');
      const cut = ch.sentences.slice(0, film.to + 1).map((s, i) => {
        const p = GT.film.pieces(s.t, film.cuts[i]);
        assert(p.length === (film.cuts[i] || []).length + 1 && flat(p.join('')) === flat(s.t), b.id + ' film: cuts of sentence ' + i);
        p.forEach(x => assert(x.length <= 130, b.id + ' film: piece too long for a subtitle: ' + x));
        return p.length;
      });
      assert(film.chapters[0][0] === 0 && film.chapters.every((c, j) => c[1] && c[0] <= film.to && (!j || c[0] > film.chapters[j - 1][0])), b.id + ' film: chapters');
      // Recorded voices: a time for every word of every piece, in order, and the file itself (Cloudflare: 25 MiB at most)
      const voicesFile = path.join(root, 'data/books/' + b.id + '/' + (ci + 1) + '.voices.js');
      if (fs.existsSync(voicesFile)) {
        new Function('GT', fs.readFileSync(voicesFile, 'utf8'))(GT);
        GT.film.voices(b.id, ci + 1).forEach(v => {
          assert(v.id && v.name && v.t.length === film.to + 1, b.id + ' voice ' + v.id + ': run the tool that made it again (see the first line of the voices file)');
          let at = 0;
          v.t.forEach((rows, i) => {
            const p = GT.film.pieces(ch.sentences[i].t, film.cuts[i]);
            assert(rows.length === p.length, b.id + ' voice ' + v.id + ': pieces of sentence ' + i + ', run the tool that made it again (see the first line of the voices file)');
            rows.forEach((row, j) => {
              assert(row.length === p[j].split(/\s+/).length + 1, b.id + ' voice ' + v.id + ': words of sentence ' + i + ', run the tool that made it again (see the first line of the voices file)');
              row.forEach(x => { assert(x >= at, b.id + ' voice ' + v.id + ': time runs back in sentence ' + i); at = x; });
            });
          });
          const size = fs.statSync(path.join(root, 'data/books/' + b.id + '/' + (ci + 1) + '.' + v.id + '.mp3')).size;
          assert(size > 1e5 && size < 25 * 1024 * 1024, b.id + ' voice ' + v.id + ': size ' + size);
        });
      }
      let last = -1;
      film.shots.forEach(x => {
        const at = x.s * 100 + (x.c || 0);
        assert(film.scenes[x.scene] && x.cam.length === 2 && at > last && (x.c || 0) < cut[x.s], b.id + ' film: shot ' + at);
        last = at;
      });
      assert(!/NaN|undefined/.test(JSON.stringify(film.scenes)), b.id + ' film: broken drawing');
    });
    await GT.setLanguages('learn', 'de'); await GT.setLanguages('know', 'en');
    triggerHash('#/read');
    assert(elements.main.innerHTML.includes('#/read/books/verwandlung'), 'books are listed with the texts');
    // The Films page: every film, its stills, and the explanation of a sentence while no book is open
    {
      const f = GT.film.get('hans-im-glueck', 1), v = GT.film.voices('hans-im-glueck', 1)[0];
      f.skip.split(' ').forEach(x => { const [s, c] = x.split('.'); assert(v.t[s] && v.t[s][c], 'hans-im-glueck: skip ' + x); });
    }
    triggerHash('#/films');
    assert(elements.main.innerHTML.includes('data-film="verwandlung/1"'), 'the film is on the Films page');
    assert(GT.books.explainHTML({ t: 'Der Hund bellt.', en: 'The dog barks.', ru: 'Собака лает.', words: [{ w: 'bellt', b: 'bellen', en: 'barks', ru: 'лает' }] }).includes('bellen'), 'a film explains sentences without an open book');
    for (const id of ['verwandlung', 'hans-im-glueck']) { const f = GT.film.get(id, 1); f.shots.forEach((x, i) => { const pic = GT.film.still(f, x); assert(pic.startsWith('<svg') && !/NaN|undefined/.test(pic), 'still of shot ' + i); }); }
    // Dictation: words are aligned, punctuation and ß / ss do not count, capitals are a small slip
    {
      const kinds = (a, b) => GT.dictation.compare(a, b).map(r => r.k).join(' ');
      assert.equal(kinds('»Was ist mit mir geschehen?« dachte er.', 'was ist mit mir geschehen dachte er'), 'case ok ok ok ok ok ok');
      assert.equal(kinds('Er muß heute gehen.', 'Er muss gehen'), 'ok ok missing ok');
      assert.equal(kinds('Die Tür ist offen.', 'Die Tuer ist ganz ofen'), 'ok ok ok extra near');
      assert.equal(kinds('Er kam nach Hause.', 'Er geht nach Hause'), 'ok wrong ok ok');
      triggerHash('#/dictation/text%3Ade-lt-leiter');
      assert(elements.main.innerHTML.includes('value="text:de-lt-leiter" selected') && elements.main.innerHTML.includes('value="film:verwandlung/1"'), 'dictation offers texts and the recorded film');
      for (const x of GT.reading.longTexts()) assert(x.sentences.some(s => GT.dictation.usable(s.t.replace(/\{\{([^|{}]+)\|[^{}]+\}\}/g, '$1'))), x.id + ': no sentence short enough for dictation');
    }
    triggerHash('#/read/books/verwandlung/1');
    assert(elements.main.innerHTML.includes('data-s="274"') && elements.main.innerHTML.includes('Ungeziefer'), 'the chapter is rendered');
    assert(elements.main.innerHTML.includes('data-bk="film"'), 'the chapter offers its film');
    triggerHash('#/read/books/verwandlung/3');
    assert(elements.main.innerHTML.includes('data-s="236"') && elements.main.innerHTML.includes('The end.'), 'the last chapter ends the book');
    assert(!elements.main.innerHTML.includes('translated into English only'));
    await GT.setLanguages('learn', 'en'); await GT.setLanguages('know', 'de');
    triggerHash('#/read');
    assert(elements.main.innerHTML.includes('#/read/books/happy-prince') && !elements.main.innerHTML.includes('#/read/books/verwandlung'), 'every language lists its own books');
    triggerHash('#/read/books/happy-prince/1');
    assert(elements.main.innerHTML.includes('data-s="204"'), 'the English tale is rendered');
    assert(!elements.main.innerHTML.includes('translated into English only'));
    await GT.setLanguages('learn', 'de'); await GT.setLanguages('know', 'en');
    triggerHash('#/read/books/nope');
    assert(elements.main.innerHTML.includes('This book is not here'));
  }

  // Long text: own page, links from the topic page, questions answered once with the proving sentence, text hidden for listening
  await GT.setLanguages('learn', 'de'); await GT.setLanguages('know', 'en');
  {
    const ps = passages('de').find(x => x.id === 'de-lt-werkstatt'), q = ps.questions[0];
    const click = d => { elements.rdPageBody = elements.rdPageBody || { innerHTML: '' }; (winListeners['doc:click'] || []).forEach(fn => fn({ target: { closest: s => (s === '[data-rd]' ? { dataset: d } : null) }, preventDefault() {} })); return elements.rdPageBody.innerHTML; };
    triggerHash('#/words/b2_umwelt');
    assert(elements.main.innerHTML.includes('#/read/words/b2_umwelt/de-lt-werkstatt'), 'topic page must link its long text');
    assert(elements.main.innerHTML.includes('id="rdBox"'), 'the short passage stays on the topic page');
    triggerHash('#/read');
    assert(elements.main.innerHTML.includes('#/read/words/b2_umwelt/de-lt-werkstatt'), 'list of long texts');
    triggerHash('#/read/words/b2_umwelt/de-lt-werkstatt');
    const page = elements.main.innerHTML;
    assert(page.includes('data-rd="answer"') && !page.includes('rd-ev') && !page.includes('rd-str'), 'long text starts without answers and translation');
    let h = click({ rd: 'answer', q: '0', o: String((q.answer + 1) % 3) });
    assert(h.includes('Not quite') && h.includes('opt wide bad') && h.includes('opt wide ok') && h.includes('0 of ' + ps.questions.length), 'wrong answer shows the right one and the score');
    h = click({ rd: 'answer', q: '0', o: String(q.answer) });
    assert(h.includes('Not quite'), 'a question can be answered only once');
    h = click({ rd: 'reset-q' });
    assert(!h.includes('rd-ev'));
    h = click({ rd: 'answer', q: '0', o: String(q.answer) });
    assert(h.includes('Correct') && !/[а-яё]{3}/i.test(h), 'right answer, nothing in Russian for know = en');
    delete ctx.speechSynthesis; delete ctx.SpeechSynthesisUtterance;
    triggerHash('#/words/b2_umwelt'); triggerHash('#/read/words/b2_umwelt/de-lt-werkstatt');
    assert(!elements.main.innerHTML.includes('data-rd="listen-first"'), 'no Listen first without speech synthesis');
    ctx.speechSynthesis = { cancel() {}, speak() {}, getVoices: () => [] }; ctx.SpeechSynthesisUtterance = function () {};
    // Listen first: audio with the text hidden, then the questions without quotes from the text, then the text
    for (const [route, x] of [['#/read/words/b2_umwelt/de-lt-werkstatt', ps], ['#/words/home', passages('de').find(y => y.tab === 'words' && y.topic === 'home')], ['#/read/chunks/essay', passages('de').find(y => y.tab === 'chunks' && y.topic === 'essay')]]) {
      delete elements.rdPageBody; delete elements.rdBox;
      triggerHash(route);
      assert(elements.main.innerHTML.includes('data-rd="listen-first"'), route + ' offers Listen first');
      const text = x.sentences.map(s => s.t.replace(/\{\{([^|{}]+)\|[^{}]+\}\}/g, '$1'));
      const names = [...new Set(x.sentences.map(s => s.speaker).filter(Boolean))];
      const hidden = html => !html.includes('rd-sent') && text.every(t => !html.includes(t));
      h = click({ rd: 'listen-first' });
      assert(hidden(h) && h.includes('data-rd="toggle-play"') && !h.includes('data-rd="answer"'), route + ' step 1');
      if (names.length > 1) assert(h.includes('Speakers: ') && names.every(n => h.includes(n)), route + ': the questions use names the audio does not say');
      if (x.questions) {
        assert(!h.includes('rd-ev'), 'old answers are cleared');
        h = click({ rd: 'to-ask' });
        assert(hidden(h) && h.includes('data-rd="answer"'), route + ' step 2');
        h = click({ rd: 'answer', q: '0', o: String(x.questions[0].answer) });
        assert(hidden(h) && h.includes('Correct') && h.includes('1 of '), 'the proof is not quoted while the text is hidden');
      } else assert(!h.includes('data-rd="to-ask"'));
      h = click({ rd: 'to-text' });
      assert(h.includes('rd-sent') && (!x.questions || (h.includes('in the text') && h.includes('Correct'))), route + ' step 3 keeps the answers');
      triggerHash('#/words/everyday'); triggerHash(route);
      assert(elements.main.innerHTML.includes('rd-sent'), 'another visit starts with the text');
    }
    // About 40 short dialogues per language have questions; each shows them on demand and stays on its topic page
    for (const l of ['de', 'en']) {
      const list = passages(l).filter(y => y.short);
      assert(list.length >= 40 && list.every(y => y.kind === 'dialogue' && y.questions.length >= 3 && y.questions.length <= 4), l + ' dialogues with questions: ' + list.length);
      assert(!(GT.packs[l].missingOverlay || []).some(k => /^questions:/.test(k)));
      const at = [0, 0, 0];
      list.forEach(y => y.questions.forEach(z => { at[z.answer]++; assert.equal(z.options.length, 3); assert(![].concat(z.ref).some(r => !y.sentences[r]), z.q); }));
      assert(at.every(n => n > list.length * 0.8), l + ': right answers are spread over the options');
    }
    delete elements.rdPageBody;
    triggerHash('#/words/home');
    assert(elements.main.innerHTML.includes('id="rdBox"') && elements.main.innerHTML.includes('data-rd="show-q"') && !elements.main.innerHTML.includes('data-rd="answer"'));
    assert(click({ rd: 'show-q' }).includes('data-rd="answer"'));
    triggerHash('#/read');
    assert(elements.main.innerHTML.includes('Short dialogues') && elements.main.innerHTML.includes('#/read/words/home/1"'));
    triggerHash('#/read/words/b2_umwelt/de-lt-werkstatt');
    delete elements.rdPageBody;
    triggerHash('#/read/words/b2_umwelt');
    assert(!elements.main.innerHTML.includes('data-rd="answer"') && elements.main.innerHTML.includes('de-lt-werkstatt'), 'old address still opens the short passage');
    triggerHash('#/read/words/b2_umwelt/toString');
    assert(elements.main.innerHTML.includes('id="rdPageBody"'));
  }
  // Model text for writing: task and phrases first, the answer and the notes only after "Show model answer"
  {
    const click = d => { elements.rdPageBody = elements.rdPageBody || { innerHTML: '' }; (winListeners['doc:click'] || []).forEach(fn => fn({ target: { closest: s => (s === '[data-rd]' ? { dataset: d } : null) }, preventDefault() {} })); return elements.rdPageBody.innerHTML; };
    for (const l of ['de', 'en']) {
      await GT.setLanguages('learn', l); if (l === 'en') await GT.setLanguages('know', 'de');
      const models = passages(l).filter(x => x.task);
      assert(models.length >= 12 && models.every(m => m.tab === 'chunks' && m.notes.length >= 3), l + ' model texts');
      assert.equal(GT.reading.modelTexts().length, models.length);
      assert(!GT.reading.longTexts().some(x => x.task), 'model texts are not in the list of long texts');
      triggerHash('#/chunks/trends');
      const id = l + '-mt-' + (l === 'de' ? 'arbeitsweg' : 'leisure');
      assert(elements.main.innerHTML.includes('Model texts for writing') && elements.main.innerHTML.includes('#/read/chunks/trends/' + id), 'topic page links its model texts');
      assert(elements.main.innerHTML.includes('id="rdBox"'), 'the short passage stays on the topic page');
      triggerHash('#/read/models');
      assert(models.every(m => elements.main.innerHTML.includes('/' + m.id + '"')), 'list of model texts');
      triggerHash('#/read/chunks/trends/' + id);
      let h = elements.main.innerHTML;
      assert(h.includes('rd-task') && h.includes('rd-fig') && h.includes('rd-phr') && h.includes('data-rd="show-model"') && !h.includes('rd-sent') && !h.includes('rd-notes'), 'the answer is hidden at first');
      h = click({ rd: 'show-model' });
      assert(h.includes('rd-sent') && h.includes('rd-notes') && !h.includes('data-rd="show-model"') && !h.includes('rd-str" lang="' + GT.know + '">' + models[0].sentences[0][GT.know]), 'answer and notes after the button');
      assert(!/[а-яё]{3}/i.test(h), 'nothing in Russian for know = ' + GT.know);
      delete elements.rdPageBody;
    }
  }
  await GT.setLanguages('know', 'ru');
  await GT.setLanguages('learn', 'de');
  triggerHash('#/read/words/everyday');
  assert(elements.main.innerHTML.includes('class="rd-meta"'), 'Read view missing its one-line meta');
  assert.equal((elements.main.innerHTML.match(/class="eyebrow"/g) || []).length, 1, 'a reading page has one small line above the title');
  triggerHash('#/audio');
  assert(elements.main.innerHTML.includes('Hands-free Audio'), 'Audio landing broken');

  // 3) Cross-language Compare hubs
  for (const hRoute of ['#/compare', '#/roots/compare', '#/compare/prefixes', '#/false-friends', '#/tenses']) {
    triggerHash(hRoute);
    assert(elements.main.innerHTML.includes('<h1>'), 'Compare route failed: ' + hRoute);
  }
  assert(Array.isArray(GT.FALSE_FRIENDS) && GT.FALSE_FRIENDS.length >= 100, 'Expected >= 100 false friends');

  // 4) Bookmarks, Personal Notes & Merge + Stats/User + Studio new modes
  GT.store.setNote('b1-health-rezept', 'remember das Rezept');
  GT.store.toggleBookmark('b1-health-rezept');
  assert.equal(GT.store.note('b1-health-rezept'), 'remember das Rezept');
  assert.equal(GT.store.isBookmarked('b1-health-rezept'), true);
  const tsFuture = Date.now() + 5000;
  GT.store.importJSON(JSON.stringify({ cards: {}, log: {}, notes: { 'b1-work-vertrag': { text: 'der Vertrag', ts: tsFuture } }, bookmarks: { 'b1-work-vertrag': { on: true, ts: tsFuture } } }));
  assert.equal(GT.store.note('b1-health-rezept'), 'remember das Rezept');
  assert.equal(GT.store.note('b1-work-vertrag'), 'der Vertrag');
  assert.equal(GT.store.isBookmarked('b1-work-vertrag'), true);
  triggerHash('#/item/b1-health-rezept');
  assert(elements.main.innerHTML.includes('bm-toggle'), 'Item missing bookmark toggle');
  assert(elements.main.innerHTML.includes('id="itemNoteInput" data-id="b1-health-rezept"'), 'Item note textarea missing data-id for blur auto-save');
  assert(elements.main.innerHTML.includes('id="itemNoteSaved"'), 'Item missing #itemNoteSaved status');
  {
    const bmBtn = makeEl('button');
    bmBtn.dataset = { act: 'bm-toggle', id: 'b1-health-rezept' };
    bmBtn.classList.add('bm-btn', 'active');
    clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-act]' ? bmBtn : null) }, preventDefault() {} }));
    assert.equal(bmBtn.classList.contains('active'), false, 'bm-toggle did not remove .active');
    clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-act]' ? bmBtn : null) }, preventDefault() {} }));
    assert.equal(bmBtn.classList.contains('active'), true, 'bm-toggle did not restore .active');
  }
  GT.store.setItemKnown('b1-health-rezept', Date.now());
  triggerHash('#/stats');
  assert(elements.main.innerHTML.includes('Next 14 days'), 'Stats missing Forecast');
  assert(elements.main.innerHTML.includes('All languages'), 'Stats missing 3-language summary');
  assert(elements.main.innerHTML.includes('lang3-card cur'), 'Stats 3-language summary missing .cur active class');
  assert(/class="lang3-card cur"[\s\S]*?<p class="big" style="font-size:32px">[1-9]\d* <span class="mono-muted" style="font-size:12px">known cards<\/span>/.test(elements.main.innerHTML), 'langSummaryHTML failed to count known/review cards');
  triggerHash('#/user');
  assert(elements.main.innerHTML.includes('All languages'), 'User missing 3-language summary');
  triggerHash('#/words/work');
  assert(elements.main.innerHTML.includes('examFilterBar'), 'DE words.work missing exam filter bar');
  triggerHash('#/practice');
  assert(elements.main.innerHTML.includes('id="stStudied"'), 'Studio missing #stStudied checkbox');
  assert(elements.main.innerHTML.includes('id="stGrammar"'), 'Studio missing #stGrammar select');
  assert(elements.main.innerHTML.includes('>Verb government'), 'Studio missing gov mode');
  assert(elements.main.innerHTML.includes('>False friends'), 'Studio missing falsefriends mode');
  assert(elements.main.innerHTML.includes('>Bookmarks'), 'Studio missing bookmarks scope');

  // Verify govBox grammar rule links resolve in all 3 packs
  for (const lang of ['de', 'en', 'ru']) {
    await GT.setLanguages('learn', lang);
    const govItem = GT.items.find(i => i.gov && i.type !== 'chunk');
    assert(govItem, `missing gov item in ${lang}`);
    triggerHash('#/item/' + encodeURIComponent(govItem.id));
    const m = elements.main.innerHTML.match(/href="#\/grammar\/([^"]+)">Grammar rule/);
    assert(m && GT.grammar[decodeURIComponent(m[1])], `broken or missing govBox Grammar rule link in ${lang}: ${m && m[1]}`);
  }
  await GT.setLanguages('learn', 'ru');
  triggerHash('#/practice');
  assert(elements.main.innerHTML.includes('>Word stress'), 'RU Studio missing stress mode');

  // 5) Content parity floors, Compare cross-ref integrity, and zero RU morpheme/stress regressions across DE / EN / RU
  const pDe = GT.packs.de, pEn = GT.packs.en, pRu = GT.packs.ru;
  for (const [k, pk] of [['de', pDe], ['en', pEn], ['ru', pRu]]) {
    assert.deepEqual(unrealm(GT.validatePack(pk)), [], k + ' validatePack errors');
    assert.equal(pk.duplicates.length, 0, k + ' duplicates');
    assert.deepEqual(unrealm(pk.loadErrors), [], k + ' loadErrors');
    (pk.config.TOPICS.it || []).forEach(t => {
      const cnt = (pk.members['it.' + t.id] || []).length;
      if (cnt > 0) assert(cnt >= 20, `${k}.it.${t.id} below 20: ${cnt}`);
    });
    for (const [pkey, psg] of Object.entries(pk.passages || {}).flatMap(([key, list]) => list.map(ps => [key + '/' + ps.id, ps]))) {
      assert(psg.sentences && psg.sentences.length >= 3, `${k} passage ${pkey} < 3 sentences`);
      for (const s of psg.sentences) {
        for (const m of String(s.t || '').matchAll(/\{\{([^}|]+)\|([^}]+)\}\}/g)) {
          assert(pk.byId[m[2]], `${k} passage ${pkey} broken item ref ${m[2]}`);
        }
        assert(!/\+[аеиоуыэюяАЕИОУЫЭЮЯ]/.test(JSON.stringify(s)), `${k} passage ${pkey} unconverted +stress`);
      }
    }
  }
  (GT.ROOT_COMPARE || []).forEach(fam => {
    for (const [l, rid] of Object.entries(fam.roots || {})) assert(GT.packs[l].roots[rid], `ROOT_COMPARE ${fam.id} missing ${l} root ${rid}`);
    (fam.rows || []).forEach(r => {
      for (const l of ['de', 'en', 'ru']) if (r[l]) assert(GT.packs[l].byId[r[l][0]], `ROOT_COMPARE ${fam.id} missing ${l} item ${r[l][0]}`);
    });
  });
  (GT.PREFIX_MATRIX || []).forEach(pm => {
    for (const l of ['de', 'en', 'ru']) if (pm.ex && pm.ex[l]) assert(GT.packs[l].byId[pm.ex[l][0]], `PREFIX_MATRIX ${pm.id} missing ${l} item ${pm.ex[l][0]}`);
  });
  (GT.FALSE_FRIENDS || []).forEach(ff => {
    assert.notEqual(ff.id, 'ff-rezept-de-ru', 'non-false-friend Rezept=рецепт should not appear in FALSE_FRIENDS');
    if (ff.id1) assert(GT.packs[ff.pair[0]].byId[ff.id1], `FALSE_FRIENDS ${ff.id} missing id1`);
    if (ff.id2) assert(GT.packs[ff.pair[1]].byId[ff.id2], `FALSE_FRIENDS ${ff.id} missing id2`);
    assert(ff.meaning2 && ff.meaning2.en && ff.meaning2.ru && ff.meaning2.de, `FALSE_FRIENDS ${ff.id} missing meaning2`);
    assert.notEqual(ff.id, 'ff-angina-de-ru', 'die Angina = ангина (tonsillitis) is not a false friend');
    assert(ff.pair.length === 2 && ff.pair[0] !== ff.pair[1] && ff.w1 && ff.w2, `FALSE_FRIENDS ${ff.id} bad pair`);
    for (const k of ['meaning1', 'meaning2', 'trap', 'ex1', 'ex2', 'note']) {
      if (!ff[k]) { assert(k === 'ex2', `FALSE_FRIENDS ${ff.id} missing ${k}`); continue; }
      for (const l of ['ru', 'en', 'de']) assert(ff[k][l], `FALSE_FRIENDS ${ff.id} missing ${k}.${l}`);
      if (/^meaning|^ex/.test(k)) for (const l of ['en', 'de']) assert(!/[а-яё]/i.test(ff[k][l]), `FALSE_FRIENDS ${ff.id} Russian in ${k}.${l}`);
      if (/^ex/.test(k)) { const l = ff.pair[k === 'ex1' ? 0 : 1]; assert.equal(ff[k].t, ff[k][l], `FALSE_FRIENDS ${ff.id} ${k}.t differs from ${k}.${l}`); }
    }
    (ff.like || []).forEach(id => assert(GT.FALSE_FRIENDS.some(x => x.id === id), `FALSE_FRIENDS ${ff.id} unknown like ${id}`));
  });
  assert.equal(new Set(GT.FALSE_FRIENDS.map(f => f.id)).size, GT.FALSE_FRIENDS.length, 'duplicate FALSE_FRIENDS id');
  const ffPairs = GT.FALSE_FRIENDS.map(f => f.pair.join('-') + ' ' + f.w1 + ' / ' + f.w2);
  assert.equal(new Set(ffPairs).size, ffPairs.length, 'duplicate FALSE_FRIENDS pair');
  (GT.GRAMMAR_LINKS || []).forEach(gl => {
    for (const l of ['de', 'en', 'ru']) if (gl[l]) assert(GT.packs[l].grammar[gl[l]], `GRAMMAR_LINKS missing ${l}.${gl[l]}`);
  });
  assert.deepEqual(unrealm(pRu.byId['ru-r29-stro-stroyka'].parts.map(p => p[0])), ['строй', '-ка']);
  assert.deepEqual(unrealm(pRu.byId['ru-r29-sled-sledovat'].parts.map(p => p[0])), ['след', '-овать']);
  assert.deepEqual(unrealm(pRu.byId['ru-r-nos-nesti'].parts.map(p => p[0])), ['нес', '-ти']);
  assert.deepEqual(unrealm(pRu.byId['ru-pro4-obuchat'].parts.map(p => p[0])), ['об-', 'уч', '-ать']);
  assert.deepEqual(unrealm(pRu.byId['ru-r29-zvon-sozvonitsya'].parts.map(p => p[0])), ['со-', 'звон', '-ить', '-ся']);
  assert.deepEqual(unrealm(await GT.validateLinks()), [], 'cross-language links errors');
  assert.equal(pDe.items.filter(i => !i.level).length, 0, 'DE items still missing CEFR level');
  assert(pDe.items.filter(i => i.ru_link).length >= 100, 'DE ru_link below 100');
  const enChunks = pEn.items.filter(i => i.tab === 'chunks');
  assert.equal(enChunks.length, 740, 'EN chunks count mismatch');
  assert(enChunks.every(c => c.topics && c.topics.length > 0), 'EN chunks missing topics tags');
  for (const tid of ['b2_housing', 'b2_relationships', 'b2_science', 'b2_rights', 'b2_health', 'b2_culture']) {
    assert((pEn.members['words.' + tid] || []).length >= 12, 'EN missing B2 everyday topic ' + tid);
  }
  Object.keys(pEn.grammar).forEach(gid => {
    const pg = pEn.grammar[gid];
    assert(pg.tables && pg.tables.length > 0, 'EN grammar missing table: ' + gid);
    assert((pg.drills || []).length >= 8, 'EN grammar <8 drills: ' + gid);
  });
  assert(pEn.items.filter(i => i.gov).length >= 200, 'EN gov below 200');
  assert(pEn.items.filter(i => i.why).length >= 40, 'EN why below 40');
  assert(pEn.items.filter(i => i.meaningType).length >= 30, 'EN meaningType below 30');
  assert(pEn.items.filter(i => i.variations && i.variations.length).length >= 90, 'EN variations below 90');
  assert(Object.values(pEn.roots).filter(r => r.pairs && r.pairs.length).length >= 10, 'EN root pairs below 10');

  let ruReorder = 0;
  Object.keys(pRu.grammar).forEach(gid => {
    const pg = pRu.grammar[gid];
    assert(pg.tables && pg.tables.length > 0, 'RU grammar missing table: ' + gid);
    assert(pg.pitfalls && pg.pitfalls.length > 0, 'RU grammar missing pitfalls: ' + gid);
    assert((pg.drills || []).length >= 8, 'RU grammar <8 drills: ' + gid);
    ruReorder += (pg.drills || []).filter(d => d.kind === 'reorder').length;
  });
  assert(ruReorder >= 16, 'RU reorder drills below 16');
  assert(pRu.items.filter(i => i.gov).length >= 60, 'RU gov below 60');
  assert(pRu.items.filter(i => i.why).length >= 40, 'RU why below 40');
  assert(pRu.items.filter(i => i.parts && i.parts.length).length >= 180, 'RU parts below 180');
  assert(pRu.items.filter(i => i.variations && i.variations.length).length >= 50, 'RU variations below 50');
  assert(Object.values(pRu.roots).filter(r => r.pairs && r.pairs.length).length >= 10, 'RU root pairs below 10');
  for (const sc of ['slang-crew', 'slang-react', 'slang-people', 'slang-life']) {
    assert((pRu.members['expressions.' + sc] || []).length >= 12, 'RU slang thin: ' + sc);
  }

  // Service worker SHELL completeness
  const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const scriptTags = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map(m => m[1]);
  const swCtx = { self: null, importScripts(f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), swCtx); }, addEventListener() {} };
  swCtx.self = swCtx;
  vm.createContext(swCtx);
  vm.runInContext(sw, swCtx);
  for (const u of swCtx.SHELL) {
    if (u !== './') assert(fs.existsSync(path.join(root, u)), 'Missing SW shell file on disk: ' + u);
  }
  // Fonts are self-hosted: nothing is requested from a font server, and every font file exists
  const fontCss = fs.readFileSync(path.join(root, 'css/fonts.css'), 'utf8');
  for (const [name, text] of Object.entries({ 'index.html': html, 'sw.js': sw, 'css/fonts.css': fontCss, 'css/app.css': fs.readFileSync(path.join(root, 'css/app.css'), 'utf8') })) {
    assert(!/fonts\.(googleapis|gstatic)\.com/.test(text), 'Google Fonts request in ' + name);
  }
  const fontFiles = [...fontCss.matchAll(/url\('\.\.\/(fonts\/[^']+)'\)/g)].map(m => m[1]);
  assert(fontFiles.length > 40);
  for (const f of fontFiles) assert(fs.existsSync(path.join(root, f)), 'Missing font file: ' + f);
  assert(swCtx.SHELL.includes('css/fonts.css'));
  for (const s of scriptTags) assert(swCtx.SHELL.includes(s), 'index.html script missing from SW SHELL: ' + s);
  // Translations loaded on demand: every file is there, nobody downloads them in advance, and the language is set up
  const know = swCtx.GT_KNOW_FILES, listed = Object.values(swCtx.GT_PACKS).flatMap(p => p.files.map(f => (p.dir || '') + f));
  for (const learn of Object.keys(know)) for (const k of Object.keys(know[learn])) {
    assert(GT.KNOW_ORDER.includes(k) && GT.LANGS[k] && GT.KNOW_ORDER.includes(GT.LANGS[k].fallback), 'GT_KNOW_FILES: set up "' + k + '" in js/i18n.js, with a fallback');
    for (const f of know[learn][k]) {
      assert(fs.existsSync(path.join(root, f)), 'Missing file of GT_KNOW_FILES: ' + f);
      assert(!swCtx.SHELL.includes(f) && !listed.includes(f), f + ' must not be loaded for everybody');
      assert(swCtx.KNOW.includes(f));
    }
  }
}

/* A further known language (made up: "xx"), loaded by the real js/loader.js only when it is chosen. */
async function testKnowFiles() {
  const requested = [], fail = new Set();
  const { ctx, GT, elements, localStorage } = createHarness({
    loadApp: true,
    prepare(c, run) {
      const G = c.GT;
      c.document.body.appendChild = s => {
        if (!s.src) return s;
        requested.push(s.src);
        if (fail.has(s.src)) { s.onerror(); return s; }
        if (s.src === 'data/i18n/de.xx.js') {
          vm.runInContext("GT.localize('xx', { 'b1-everyday-obwohl': { gloss: 'XX-gloss', note: 'XX-note', examples: ['XX-example'] } }, { 'expressions.idioms': { scenario: 'XX-scenario' } });", c);
        } else run(s.src);
        s.onload();
        return s;
      };
      G.LANGS.xx = { code: 'xx', name: 'Xish', native: 'Xish', short: 'XX', brand: 'XISH', speech: 'xx-XX', voiceLang: /^xx/i, voiceRegion: /^xx/i, nameIn: {}, adjIn: {}, fallback: 'en' };
      G.LANG_CODES.push('xx'); G.KNOW_ORDER.push('xx');
      c.GT_KNOW_FILES.de.xx = ['data/i18n/de.xx.js'];
    }
  });
  await GT.loadPack('de');
  const own = f => requested.filter(x => x === f).length, file = 'data/i18n/de.xx.js', it = GT.packs.de.byId['b1-everyday-obwohl'];
  assert.equal(own(file), 0, 'nobody else downloads the added language');
  assert(!GT.knowPending('de', 'en') && GT.knowPending('de', 'xx'));

  // Offline: the fallback shows, and the next attempt loads the file
  fail.add(file);
  await GT.setLanguages('know', 'xx');
  assert.equal(GT.gl(it), 'although'); assert.equal(GT.glLang(it), 'en');
  assert(GT.knowPending('de', 'xx'));
  fail.clear();
  await GT.setLanguages('know', 'ru');
  await GT.setLanguages('know', 'xx');
  assert.equal(own(file), 2);
  assert.equal(GT.gl(it), 'XX-gloss'); assert.equal(GT.lx(it, 'note'), 'XX-note'); assert.equal(GT.gl(it.examples[0]), 'XX-example');
  await Promise.all([GT.loadPack('de'), GT.loadPack('de')]);
  assert.equal(own(file), 2, 'loaded once');

  // What is not translated yet: English, never Russian
  const rest = GT.packs.de.items.filter(x => x !== it && x.en && x.ru);
  assert(rest.length > 1000 && rest.every(x => GT.gl(x) === x.en));
  const noted = rest.find(x => typeof x.note === 'string' && x.i18n && x.i18n.en && x.i18n.en.note);
  assert.equal(GT.lx(noted, 'note'), noted.i18n.en.note); assert.equal(GT.lxLang(noted, 'note'), 'en');
  assert.equal(GT.hint('pickMeaning'), GT.HINTS.en.pickMeaning);
  assert.equal(GT.MEANING_CATEGORIES, GT.MEANING_CATEGORIES_I18N.en);
  // A category of expressions takes the topic text of its section
  const T = GT.packs.de.config.TOPICS.expressions, sec = T.find(t => t.id === 'idioms');
  for (const t of T.filter(t => t.parent === 'idioms' && t.scenario === sec.scenario)) assert.equal(t.i18n.xx.scenario, 'XX-scenario', t.id);
  assert.deepEqual(unrealm(GT.validatePack(GT.packs.de)), [], 'an added language may have gaps');

  // Settings keep the choice; an added language has no lessons, so it can never become the learned one
  assert.equal(GT.store.settings.knowLang, 'xx');
  assert.equal(GT.store.sanitizeSettings ? GT.store.sanitizeSettings({ learnLang: 'xx' }).learnLang : undefined, undefined);
  await GT.setLanguages('know', 'de');
  assert.equal(GT.know, 'de'); assert.equal(GT.learn, 'en');
  await GT.setLanguages('know', 'xx');
  assert.equal(GT.gl(GT.packs.en.items[0]), GT.packs.en.items[0].ru || GT.packs.en.items[0].de, 'a pair without any translations still works');
  await GT.setLanguages('learn', 'de');
  assert.equal(GT.gl(it), 'XX-gloss'); assert.equal(own(file), 2);
}

/* Audit of 2026-12: answer checking, several tabs, damaged storage, language leaks, duplicate cards. */
/** Collocations game: a wrong option never occurs together with the headword anywhere in the pack, and is never a verb that fits almost anything. */
async function testCollocations() {
  const { GT } = createHarness({ loadPacks: true, loadApp: true });
  await new Promise(r => setImmediate(r));
  const generic = {
    de: 'machen haben geben nehmen sein tun werden bekommen kriegen bringen lassen gehen stehen halten finden'.split(' '),
    en: 'make do have get take give be go put keep'.split(' ')
  };
  for (const lang of ['de', 'en']) {
    await GT.setLanguages('learn', lang);
    const pack = GT.packs[lang], cards = pack.items.filter(i => i.collocGaps);
    assert(cards.length >= 480, lang + ' cards with collocation gaps: ' + cards.length);
    const stem = w => lang === 'de' ? w.toLowerCase().replace(/(en|er|es|em|e|n|t|s)$/, '') : w.toLowerCase().replace(/(ing|ed|es|s|e|ly)$/, '');
    const plain = s => String(s || '').replace(/\{\{([^|{}]+)\|[^{}]+\}\}/g, '$1').replace(/\[\[|\]\]/g, '').toLowerCase();
    const texts = [];
    pack.items.forEach(i => { texts.push(i.t); [i.examples, i.colloc, i.meaningExamples].forEach(l => (l || []).forEach(e => texts.push(e.t || e))); });
    Object.values(pack.passages).forEach(l => l.forEach(p => p.sentences.forEach(s => texts.push(s.t))));
    const byStem = new Map(), byWord = new Map();
    texts.forEach((t, n) => new Set(plain(t).match(/[\p{L}-]+/gu) || []).forEach(w => {
      const s = stem(w);
      if (!byStem.has(s)) byStem.set(s, new Set());
      byStem.get(s).add(n);
      if (!byWord.has(w)) byWord.set(w, []);
      byWord.get(w).push(n);
    }));
    const words = [...byWord.keys()], bad = [];
    for (const it of cards) {
      const head = stem(it.t.replace(/^sich /, '').split(' ')[0]), near = new Set(byStem.get(head) || []);
      if (head.length > 4) words.filter(w => w.startsWith(head)).forEach(w => byWord.get(w).forEach(n => near.add(n)));
      it.collocGaps.forEach((g, i) => {
        const q = GT.collocQuestion(it, i);
        const open = /(^|\s)a\(n\) ________/i.test(q && q.context), vowel = w => /^[aeiou]/i.test(w);
        assert(q && q.answer === g[1] && q.context.replace('a(n) ________', (vowel(g[1]) ? 'an' : 'a') + ' ________').replace('________', q.answer) === it.colloc[g[0]].t.replace(/\ban (?=u(ni|se))/, 'a '), it.id + ': gap ' + g[1]);
        if (lang === 'en' && q.options && /(^|\s)an? ________/i.test(q.context)) assert(q.options.every(w => vowel(w) === vowel(q.answer)), it.id + ': the article gives the answer away');
        assert(!open || lang === 'en', it.id);
        assert.equal(!q.options, /^C/i.test(it.level || ''), it.id + ': C1 is typed, the rest is a choice');
        g[2].forEach(w => {
          if (generic[lang].includes(w)) bad.push(it.id + ': generic ' + w);
          // another form of the answer itself (criticism / critical): only that very form must not occur
          const x = stem(w), y = stem(g[1]), sameWord = x.startsWith(y) || (x.length > 3 && y.startsWith(x));
          for (const n of (sameWord ? byWord.get(w.toLowerCase()) : byStem.get(x)) || []) if (near.has(n)) { bad.push(it.id + ': ' + w + ' in "' + texts[n] + '"'); break; }
        });
        for (const l of ['ru', 'en', 'de']) if (l !== 'ru' && l !== lang) assert(!/[а-яё]/i.test(it.colloc[g[0]][l]), it.id + ' Russian in ' + l);
      });
    }
    assert.deepEqual(bad, [], lang + ': wrong options that may fit');
  }
}

/** My mistakes: saved per learned language, separate from FSRS, gone after two right answers on different days. */
async function testMistakes() {
  const KEY = 'gt.progress.v1', D0 = new Date(2026, 5, 1, 12).getTime();
  const plain = v => JSON.parse(JSON.stringify(v));   // values from the page's own realm
  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // Rules, limit and old data
  {
    const storage = makeMockStorage();
    const old = { version: 2, language: 'de', created: 1000, cards: { 'x#rec': { state: 'known', known: 5000, last: 5000, added: 5000 } }, later: { y: 6000 }, deleted: {}, resetAt: 0,
      log: { '2026-01-01': { reviews: 3, learned: 1 } }, notes: { x: { text: 'n', ts: 7000 } }, bookmarks: { x: { on: true, ts: 7000 } }, lastPractice: 8000, lastExport: null, future: { a: 1 } };
    storage.setItem(KEY, JSON.stringify(old));
    const { GT } = createHarness({ localStorage: storage }), S = GT.store;
    assert.deepEqual(plain(S.data), Object.assign({ mistakes: {} }, old), 'progress saved before My mistakes loads unchanged');
    assert.equal(S.noteAnswer('cloze|x', true, D0), '', 'a right answer adds nothing');
    assert.equal(S.noteAnswer('cloze|x', false, D0), 'added');
    assert.equal(S.noteAnswer('cloze|x', true, D0 + 1000), 'once');
    assert.equal(S.noteAnswer('cloze|x', true, D0 + 2000), '', 'twice on one day counts once');
    assert.equal(S.noteAnswer('cloze|x', false, D0 + DAY), 'added', 'wrong again: starts over');
    assert.deepEqual(plain(S.mistakes()['cloze|x']), { ts: D0 + DAY, at: D0 + DAY, n: 2, ok: '' });
    assert.equal(S.noteAnswer('cloze|x', true, D0 + 2 * DAY), 'once');
    assert.equal(S.noteAnswer('cloze|x', true, D0 + 5 * DAY), 'done');
    assert.deepEqual(plain(S.mistakes()), {});
    assert.deepEqual(plain(S.data.cards), old.cards, 'FSRS cards are not touched');
    assert.deepEqual(plain(S.data.log), old.log);
    for (let i = 0; i < 260; i++) S.noteAnswer('gov|w' + i, false, D0 + i);
    assert.equal(Object.keys(S.mistakes()).length, 200, 'the list is limited');
    assert(!S.mistakes()['gov|w59'] && S.mistakes()['gov|w60'], 'the oldest mistakes go first');
    S.dropMistake();
    assert.equal(Object.keys(S.mistakes()).length, 0);
    assert.equal(Object.keys(S.data.mistakes).length, 100, 'removal marks are limited too');
    // Languages stay apart
    S.use('en');
    S.noteAnswer('ff|a', false, D0);
    S.use('de');
    assert(!S.mistakes()['ff|a'] && S.dataFor('en').mistakes['ff|a']);
  }
  // Export / import, Progress Key, merge
  {
    const A = createHarness().GT.store, hB = createHarness(), B = hB.GT.store;
    A.noteAnswer('colloc|r-treffen|Entscheidung', false, D0);
    A.noteAnswer('drill|g-1', false, D0 + 1);
    const file = JSON.stringify(A.buildPayload());
    B.noteAnswer('drill|g-2', false, D0 + 2);
    B.importJSON(file);
    assert.deepEqual(Object.keys(B.mistakes()).sort(), ['colloc|r-treffen|Entscheidung', 'drill|g-1', 'drill|g-2']);
    B.dropMistake('drill|g-1');
    B.importJSON(file);
    assert(!B.mistakes()['drill|g-1'], 'an older file does not bring a removed mistake back');
    const C = createHarness().GT.store;
    await C.addProgressKey(await B.generateProgressKey());
    assert.deepEqual(plain(C.data.mistakes), plain(B.data.mistakes), 'the Progress Key carries mistakes');
    assert.equal(C.progressPrint({ de: C.data }), B.progressPrint({ de: B.data }));
    A.resetAll();
    assert.deepEqual(plain(A.mistakes()), {});
    await A.addProgressKey(await B.generateProgressKey());
    assert.deepEqual(plain(A.data.mistakes), plain(B.data.mistakes), 'a saved key restores them after a reset');
    // Damaged entries are dropped, the rest survives
    const raw = '{"mistakes":{"cloze|a":{"ts":5,"at":9,"n":"x","ok":"soon"},"cloze|b":7,"BAD":{"ts":5},"cloze|c":{"ts":-1},"__proto__":{"ts":5},"cloze|d":{"at":4,"off":true,"x":1}},"cards":{}}';
    assert.deepEqual(plain(B.mergeLangData(JSON.parse(raw), {}, 'de').mistakes), { 'cloze|a': { ts: 5, at: 9, n: 1, ok: '' }, 'cloze|d': { at: 4, off: true } });
    // Merging is commutative and repeatable
    const rnd = mulberry(7), make = () => { const m = {}; for (let i = 0; i < 260; i++) if (rnd() < 0.8) { const ts = Math.floor(rnd() * 50) + 1, at = ts + Math.floor(rnd() * 5); m['gov|' + i] = rnd() < 0.3 ? { at, off: true } : { ts, at, n: 1 + Math.floor(rnd() * 3), ok: rnd() < 0.5 ? '' : '2026-06-01' }; } return { cards: {}, created: 1, mistakes: m }; };
    for (let i = 0; i < 40; i++) {
      const x = make(), y = make(), xy = B.mergeLangData(x, y, 'de'), yx = B.mergeLangData(y, x, 'de');
      assert.deepEqual(plain(xy.mistakes), plain(yx.mistakes));
      assert.deepEqual(plain(B.mergeLangData(xy, y, 'de').mistakes), plain(xy.mistakes));
    }
  }
  // Every game: a wrong answer is listed, can be asked again and leaves the list
  const { ctx, GT, elements, triggerHash, clickFns, submitFns } = await openApp(), S = GT.store;
  const click = dataset => { const el = makeEl('button'); el.dataset = dataset; clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-act]' ? el : null) }, preventDefault() {} })); };
  const start = kind => submitFns.forEach(fn => fn({ target: { dataset: { act: 'studio-start' }, elements: { kind: { value: kind }, level: { value: 'all' }, section: { value: 'all' }, topic: { value: '', disabled: true }, limit: { value: '8' }, studied: { checked: false }, grammar: { value: '' } } }, preventDefault() {} }));
  for (const lang of ['de', 'en', 'ru']) {
    await GT.setLanguages('know', lang === 'en' ? 'de' : 'en');
    await GT.setLanguages('learn', lang);
    triggerHash('#/practice/mistakes');
    assert(elements.main.innerHTML.includes('No mistakes saved'));
    const cards = JSON.stringify(S.data.cards), log = JSON.stringify(S.data.log);
    for (const kind of ['recognition', 'translation', 'cloze', 'derivative', 'duel', 'colloc', 'gender', 'affix', 'grammar', 'gov', 'falsefriends', 'odd', 'builder', 'stress']) {
      if ((lang === 'en' && kind === 'gender') || (lang === 'ru' && kind === 'colloc') || (lang !== 'ru' && kind === 'stress')) continue;
      S.dropMistake();
      triggerHash('#/practice');
      start(kind);
      const st = GT.studioState(), q = st.questions[0];
      if (q.kind === 'stress') click({ act: 'st-stress', v: String(q.answerIdx + 1) }); else if (q.kind === 'builder') click({ act: 'st-bcheck' }); else click({ act: 'st-reveal' });
      assert.equal(st.isCorrect, false, lang + ' ' + kind);
      const key = GT.mistakesApi.open()[0];
      assert(key && GT.mistakesApi.open().length === 1, lang + ' ' + kind + ': the wrong answer is saved');
      const again = GT.mistakesApi.question(key);
      assert(again && again.mkey === key, lang + ' ' + key + ' can be asked again');
      if (kind !== 'odd') assert.equal(GT.mistakesApi.key(Object.assign({}, again, { mkey: '' })), key, 'the same question comes back');
      triggerHash('#/practice/mistakes');
      assert(elements.main.innerHTML.includes('data-act="mk-start"') && elements.main.innerHTML.includes('class="mk-row"'), lang + ' ' + kind + ' row');
      if (lang !== 'ru') assert(!/[а-яё]/i.test(elements.main.innerHTML.replace(/<select[\s\S]*?<\/select>/g, '')), lang + ' ' + kind + ': no Russian for people who do not know it');
      click({ act: 'mk-start' });
      assert.equal(GT.studioState().questions.length, 1);
    }
    // Match and Blitz: the words that went wrong are kept
    S.dropMistake();
    triggerHash('#/practice'); start('match');
    { const q = GT.studioState().questions[0]; click({ act: 'st-match', side: 'l', i: '0' }); click({ act: 'st-match', side: 'r', i: '1' }); q.pairs.forEach((_, i) => { click({ act: 'st-match', side: 'l', i: String(i) }); click({ act: 'st-match', side: 'r', i: String(i) }); });
      assert.deepEqual(plain(GT.mistakesApi.open()), ['recognition|' + q.pairs[0].id]); }
    S.dropMistake();
    triggerHash('#/practice'); start('blitz');
    { const c = GT.studioState().questions[0].cards[0]; click({ act: 'st-blitz', v: c.truth ? '0' : '1' }); click({ act: 'st-end' }); assert.deepEqual(plain(GT.mistakesApi.open()), ['recognition|' + c.id]); }
    // Grammar page drills
    S.dropMistake();
    const gid = Object.keys(GT.grammar).find(g => GT.grammar[g].drills.some(d => d.kind === 'choice')), d = GT.grammar[gid].drills.find(x => x.kind === 'choice');
    triggerHash('#/grammar/' + gid);
    click({ act: 'd-opt', id: d.id, ctx: 'page', i: String(d.answer ? 0 : 1) });
    assert.deepEqual(plain(GT.mistakesApi.open()), ['drill|' + d.id]);
    // Hints and second tries do not count as right; a plain right answer does
    triggerHash('#/practice/mistakes'); click({ act: 'mk-start' });
    let st = GT.studioState(); st.questions[0].hints = 1;
    click({ act: 'st-choice', v: st.questions[0].answer });
    assert.equal(S.mistakes()['drill|' + d.id].ok, '');
    triggerHash('#/practice/mistakes'); click({ act: 'mk-start' }); st = GT.studioState();
    click({ act: 'st-choice', v: st.questions[0].answer });
    assert.equal(S.mistakes()['drill|' + d.id].ok, S.dayKey());
    S.data.mistakes['drill|' + d.id].ok = '2020-01-01';
    triggerHash('#/practice/mistakes'); click({ act: 'mk-start' }); st = GT.studioState();
    click({ act: 'st-choice', v: st.questions[0].answer });
    assert.deepEqual(plain(S.mistakes()), {}, 'right on a second day: gone');
    assert.equal(JSON.stringify(S.data.cards) + JSON.stringify(S.data.log), cards + log, 'Review is not touched');
    // A mistake whose card no longer exists stays quiet
    S.noteAnswer('cloze|no-such-card', false); S.noteAnswer('cloze|toString', false);
    triggerHash('#/practice/mistakes');
    assert(elements.main.innerHTML.includes('No mistakes saved'));
  }
}

/** Similar words: data, the pages, the Practice game and saved mistakes. */
async function testSimilar() {
  const { ctx, GT, elements, triggerHash, clickFns, submitFns } = await openApp(), S = GT.store;
  for (const lang of ['de', 'en']) {
    const p = GT.packs[lang], ids = new Set(), seen = new Set(), taken = new Map();
    assert(p.similar.length >= 45, lang + ': about 50 groups');
    const pool = new Set();   // every example sentence of the pack
    p.items.forEach(it => (it.examples || []).forEach(e => pool.add(String(e.t).replace(/\[\[|\]\]/g, '').trim())));
    p.similar.forEach(g => {
      assert(!ids.has(g.id)); ids.add(g.id);
      assert(g.gaps.length >= 3 && g.gaps.length <= 4, g.id);
      const answers = new Set(g.gaps.map(q => q.options[q.answer]));
      assert(answers.size > 1, g.id + ': not always the same answer');
      g.gaps.forEach(q => {
        assert(!seen.has(q.t), 'sentence repeated: ' + q.t); seen.add(q.t);
        q.options.forEach((o, i) => { if (i !== q.answer) assert(!pool.has(q.t.replace('____', o)), 'a wrong option gives a sentence of the pack: ' + q.t); });
        g.words.forEach(w => assert(w.ex.t !== q.t.replace('____', q.options[q.answer]), 'the example gives the answer away: ' + q.t));
      });
      g.words.forEach(w => { assert(!taken.has(w.t + '|' + g.id)); taken.set(w.t + '|' + g.id, 1); });
    });
  }
  assert.equal(GT.packs.ru.similar.length, 0, 'the Russian pack is not touched');
  const click = dataset => { const el = makeEl('button'); el.dataset = dataset; clickFns.forEach(fn => fn({ target: { closest: s => ((dataset.act ? s === '[data-act]' : s.indexOf('data-sim-o') >= 0) ? el : null) }, preventDefault() {} })); };
  for (const [know, lang] of [['ru', 'de'], ['en', 'de'], ['ru', 'en'], ['de', 'en']]) {
    await GT.setLanguages('know', know); await GT.setLanguages('learn', lang);
    S.dropMistake();
    triggerHash('#/similar');
    const all = GT.similar;
    all.forEach(g => assert(elements.main.innerHTML.includes('#/similar/' + g.id + '"'), g.id));
    for (const g of all) {
      triggerHash('#/similar/' + g.id);
      if (know !== 'ru') assert(!/[а-яё]/i.test(elements.main.innerHTML), g.id + ': no Russian for people who do not know it');
      assert(!/undefined|>null</.test(elements.main.innerHTML), g.id);
    }
    // On the group page an answer is final and a wrong one is saved
    const g = all[0];
    triggerHash('#/similar/' + g.id);
    const q = g.gaps[0], wrong = q.answer ? 0 : 1;
    click({ simQ: '0', simO: String(wrong) });
    assert(elements.main.innerHTML.includes('0 of ' + g.gaps.length + ' correct so far'));
    assert.deepEqual(JSON.parse(JSON.stringify(GT.mistakesApi.open())), ['similar|' + g.id + '|0']);
    click({ simQ: '0', simO: String(q.answer) });
    assert(elements.main.innerHTML.includes('0 of ' + g.gaps.length), 'one try each');
    assert.equal(GT.mistakesApi.question('similar|' + g.id + '|0').answer, q.options[q.answer]);
    triggerHash('#/practice/mistakes');
    assert(elements.main.innerHTML.includes('#/similar/' + g.id));
    // Practice: one gap per group, the level is respected
    for (const level of ['all', 'b1', 'c']) {
      triggerHash('#/practice');
      submitFns.forEach(fn => fn({ target: { dataset: { act: 'studio-start' }, elements: { kind: { value: 'similar' }, level: { value: level }, section: { value: 'all' }, topic: { value: '', disabled: true }, limit: { value: '8' }, studied: { checked: false }, grammar: { value: '' } } }, preventDefault() {} }));
      const qs = GT.studioState().questions;
      assert(qs.length > 0);
      if (level === 'all') assert.equal(new Set(qs.map(x => x.group.id)).size, qs.length);
      if (level === 'b1') assert(qs.every(x => x.group.level === 'B1'));
      if (level === 'c') assert(qs.every(x => x.group.level === 'C1'));
    }
    // A card shows its group
    const w = all.flatMap(x => x.words.map(y => [x, y])).find(x => x[1].id);
    triggerHash('#/item/' + w[1].id);
    assert(elements.main.innerHTML.includes('#/similar/' + w[0].id));
  }
}

async function testAuditFixes() {
  // Storage: another tab's change is taken over, and merged when this tab saves before noticing it
  {
    const storage = makeMockStorage();
    const A = createHarness({ localStorage: storage }), B = createHarness({ localStorage: storage });
    const tell = h => (h.winListeners.storage || []).forEach(fn => fn({ key: 'gt.progress.v1', newValue: storage.getItem('gt.progress.v1') }));
    A.GT.store.data; B.GT.store.data;
    A.GT.store.setNote('x', 'from A');
    B.GT.store.setNote('y', 'from B');                       // B never got the event
    let raw = JSON.parse(storage.getItem('gt.progress.v1'));
    assert.equal(raw.notes.x.text, 'from A');
    assert.equal(raw.notes.y.text, 'from B');
    tell(A);
    assert.equal(A.GT.store.note('y'), 'from B');
    A.GT.store.setItemKnown('w', T); tell(B);
    A.GT.store.reset();                                      // a reset must not come back from the other tab
    tell(B);
    B.GT.store.setNote('z', 'later');
    raw = JSON.parse(storage.getItem('gt.progress.v1'));
    assert.deepEqual(Object.keys(raw.cards), []);
    assert.deepEqual(Object.keys(raw.notes), ['z']);
  }
  // Damaged progress is copied before it can be overwritten
  {
    const storage = makeMockStorage();
    storage.setItem('gt.progress.v1', '{"cards":{"a#rec":');
    const { GT } = createHarness({ localStorage: storage });
    GT.store.setNote('x', 'new');
    assert.equal(storage.getItem('etrnl.damaged.de'), '{"cards":{"a#rec":');
    assert.deepEqual(unrealm(GT.store.damaged()), [{ lang: 'de', kept: true }]);
  }
  // Import & merge keeps settings of a device in use; a fresh browser takes the file's
  {
    const file = JSON.stringify({ app: 'etrnl', settings: { theme: 'swiss' }, progress: { de: fresh('de') } });
    const used = createHarness().GT.store, empty = createHarness().GT.store;
    used.setItemKnown('x', T);
    used.importJSON(file); assert.equal(used.settings.theme, 'orbit');
    empty.importJSON(file); assert.equal(empty.settings.theme, 'swiss');
  }

  const { ctx, GT, elements, winListeners } = createHarness({ loadPacks: true, loadApp: true });
  await new Promise(r => setImmediate(r));
  const go = h => { ctx.history.state = null; ctx.location.hash = h; (winListeners.hashchange || []).forEach(fn => fn()); };
  const submit = target => (winListeners['doc:submit'] || []).forEach(fn => fn({ target, preventDefault() {} }));
  const start = kind => {
    submit({ dataset: { act: 'studio-start' }, elements: {
      kind: { value: kind }, level: { value: 'all' }, section: { value: 'all' }, topic: { value: '', disabled: true },
      limit: { value: '200' }, studied: { checked: false }, grammar: { value: '' } } });
    return GT.studioState();
  };
  elements.stInput = { value: '', focus() {} };
  const ask = (st, q, text) => {
    Object.assign(st, { questions: [q], i: 0, checked: false });
    elements.stInput.value = text;
    submit({ dataset: { act: 'st-type' } });
    return st.verdict;
  };
  await GT.setLanguages('learn', 'de');

  // Grammar drills: the ending is the answer
  let st = start('grammar');
  const gap = { id: 't', entry: { type: 'drill' }, kind: 'grammar', hints: 0, context: '', answer: 'schwarzen', accepted: ['schwarzen'], options: null };
  assert.equal(ask(st, gap, 'schwarzer'), 'bad');
  assert.equal(ask(st, gap, 'Schwarzen'), 'ok');
  // Cloze: only the form the sentence needs; typos inside the word are still forgiven
  // A round is at most 25 random questions, so one round may hold no suitable question: draw again
  let cloze = null;
  for (let round = 0; round < 40 && !cloze; round++) {
    st = start('cloze');
    cloze = st.questions.find(q => q.kind === 'cloze' && q.inflected && q.parts === 1 && q.dict.length && q.answer.length > 8 && /^\p{L}{5}/u.test(q.answer));   // the typo below drops character 4: it must be a letter, not the comma of “Ach, …”
  }
  assert(cloze, 'no inflected cloze found');
  assert.equal(ask(st, cloze, cloze.entry.t), 'form');
  assert.equal(st.isCorrect, false);
  assert.equal(ask(st, cloze, cloze.answer), 'ok');
  assert.equal(ask(st, cloze, cloze.answer.slice(0, 3) + cloze.answer.slice(4)), 'almost');

  // German noun without a plural entered: no claim about it
  for (const it of GT.items.filter(i => i.pos === 'noun' && !i.plural).slice(0, 5)) {
    go('#/item/' + encodeURIComponent(it.id));
    assert(!/No plural/i.test(elements.main.innerHTML), 'false "No plural" on ' + it.id);
  }

  // Nothing in Russian on pages for people who do not know Russian (lines without any translation)
  const cyr = /[а-яё]{3,}/i;
  for (const [learn, know] of [['de', 'en'], ['en', 'de']]) {
    await GT.setLanguages('learn', learn); await GT.setLanguages('know', know);
    assert.deepEqual([GT.learn, GT.know], [learn, know]);
    const leaks = [];
    for (const it of Object.values(GT.packs[learn].byId)) {
      if (cyr.test(String(GT.lx(it, 'gov') || ''))) leaks.push(it.id + ' gov');
      if (it.type === 'drill') ['q', 'hint', 'explain'].forEach(f => { if (cyr.test(String(GT.lx(it, f) || ''))) leaks.push(it.id + ' ' + f); });
      (it.examples || []).forEach((x, i) => { if (cyr.test(String(GT.lx(x, 'sense') || ''))) leaks.push(it.id + ' sense ' + i); });
    }
    for (const id of Object.keys(GT.grammar)) {
      go('#/grammar/' + id);
      const cells = [...elements.main.innerHTML.matchAll(/<t[dh][^>]*>(.*?)<\/t[dh]>|<h[35][^>]*>(.*?)<\/h[35]>/g)].map(m => m[1] || m[2] || '');
      if (cells.some(c => cyr.test(c))) leaks.push('grammar ' + id);
    }
    assert.deepEqual(leaks, [], 'Russian shown to ' + know + ' speakers learning ' + learn);
  }

  // AI prompts are entirely in the known language and name the right exam
  await GT.setLanguages('learn', 'en'); await GT.setLanguages('know', 'ru');
  const ph = {};
  for (const k of ['w1', 'w2', 'w3', 'e1', 'e2', 'e3', 'r2g', 'r5g', 'steer', 'grammar', 'useList', 'useGrammar', 'startTask']) {
    ph[k] = Object.fromEntries(['ru', 'en', 'de'].map(l => [l, GT.HINTS[l].prompt[k]]));
    assert(ph[k].ru && ph[k].en && ph[k].de && cyr.test(ph[k].ru) && !cyr.test(ph[k].en + ph[k].de), 'prompt text ' + k);
  }

  // One headword = one card (English splits real homonyms on purpose: en:<word>:<pos>:<sense>)
  for (const lang of ['de', 'en', 'ru']) {
    const seen = new Map(), dups = [];
    for (const it of GT.packs[lang].items) {
      if (it.type !== 'word') continue;
      const key = String(it.t).normalize('NFD').replace(/\u0301/g, '').normalize('NFC').toLowerCase().trim() + '|' + it.pos + '|' + (it.article || it.gender || '');
      const split = (/^en:[^:]+:[^:]+:/.exec(it.id) || [])[0];
      if (seen.has(key) && !(split && split === seen.get(key).split)) dups.push(seen.get(key).id + ' = ' + it.id);
      else seen.set(key, { id: it.id, split });
    }
    assert.deepEqual(dups, [], 'duplicate headwords in ' + lang);
  }
  // … and progress of the merged cards moves to the surviving ones
  {
    const storage = makeMockStorage();
    const ru = fresh('ru');
    ru.cards['ru-pbal-med5#rec'] = { state: 'known', known: T, last: T, added: T };
    storage.setItem('etrnl.progress.ru.v1', JSON.stringify(ru));
    const d = createHarness({ localStorage: storage }).GT.store.dataFor('ru');
    assert.deepEqual(Object.keys(d.cards), ['ru-w-davlenie#rec']);
  }
}

// All parts run by default; name one or more to run them alone (they are independent, so several processes can share the work):
//   node tests/audit-regression.test.cjs core studio roulette app collocations mistakes similar fixes
/* Today (#/today): the plan, its steps, skipping, a new day; nothing of it enters progress. */
async function testToday() {
  const KEY = 'etrnl.today.v1';
  const { ctx, GT, elements, winListeners, triggerHash, clickFns } = await openApp(), S = GT.store;
  const click = d => clickFns.forEach(fn => fn({ target: { closest: s => (s === '[data-act]' ? { dataset: d, closest: () => null } : null) }, preventDefault() {} }));
  const main = () => elements.main.innerHTML, saved = () => JSON.parse(ctx.localStorage.getItem(KEY));
  const steps = l => saved()[l].steps, step = (l, k) => steps(l).find(s => s.k === k);
  const rewrite = fn => { const v = saved(); fn(v); ctx.localStorage.setItem(KEY, JSON.stringify(v)); (winListeners.storage || []).forEach(f => f({ key: KEY })); };
  const goStep = k => { const m = main().match(new RegExp('href="([^"]+today=' + (k === 'exercise' || k === 'mistakes' ? k : '1') + ')"')); assert(m, 'link to ' + k); triggerHash(m[1].replace(/&amp;/g, '&')); };
  const finishStudio = right => { for (let n = 0; n < 60 && GT.studioState() && GT.studioState().i < GT.studioState().questions.length; n++) { const st = GT.studioState(); st.checked = true; st.isCorrect = right; click({ act: 'st-next' }); } };

  await GT.setLanguages('know', 'ru'); await GT.setLanguages('learn', 'de');
  triggerHash('#/start');
  assert(main().includes('href="#/today"') && main().includes('about 15 min') && !ctx.localStorage.getItem(KEY), 'the start page has the button and makes no plan');
  // A new learner: no reviews and no mistakes, so neither step is offered
  triggerHash('#/today');
  assert.deepEqual(steps('de').map(s => s.k), ['words', 'text', 'exercise']);
  assert(!/undefined|NaN|\[object/.test(main()) && !/streak|due today/i.test(main()));
  const minutes = () => Number(main().match(/about (\d+) min/)[1]);
  assert(minutes() >= 9 && minutes() <= 18, 'minutes ' + minutes());

  // With reviews and mistakes: all five steps
  triggerHash('#/start');   // changing the language on #/today would make the plan at once
  await GT.setLanguages('learn', 'en'); await GT.setLanguages('know', 'de');
  const words = GT.pack.items.filter(i => i.tab === 'words' && i.type === 'word').slice(0, 30), past = GT.now() - 9 * DAY;
  words.forEach(i => S.addItemToReview(i.id, past));
  S.noteAnswer('cloze|' + words[0].id, false); S.noteAnswer('recognition|' + words[1].id, false);
  triggerHash('#/today');
  assert.deepEqual(steps('en').map(s => s.k), ['review', 'words', 'text', 'exercise', 'mistakes']);
  assert.equal(step('en', 'review').n, 20); assert.equal(step('en', 'words').n, 5); assert.equal(step('en', 'mistakes').n, 2);
  assert(minutes() >= 12 && minutes() <= 18, 'minutes ' + minutes());
  assert(!/[а-яё]/i.test(main()), 'no Russian for a German speaker');
  const plan = JSON.stringify(steps('en'));
  triggerHash('#/start'); triggerHash('#/today');
  assert.equal(JSON.stringify(steps('en')), plan, 'the plan stays the same all day');
  assert(saved().de, 'one plan per language');

  // Reviews: 20 cards; stopping early leaves the step open, finishing closes it
  goStep('review');
  assert(main().includes('/ 20'), 'at most 20 cards');
  click({ act: 'reveal' }); click({ act: 'rate', g: '4' }); click({ act: 'r-end' });
  assert(!step('en', 'review').st && main().includes('Continue: Review'), 'ended early');
  // The button leads to the address that is already open: no hashchange, so the click itself has to start the step again
  const link = h => { let stopped = false; const a = { getAttribute: () => h }; clickFns.forEach(fn => fn({ target: { closest: s => (s === 'a[href*="today="]' && h.includes('today=') ? a : null) }, preventDefault() { stopped = true; } })); if (!stopped) triggerHash(h); };
  link('#/review/all/go?today=1');
  assert(main().includes('data-act="reveal"') && !main().includes('Continue: Review'), 'Continue starts the step again');
  for (let n = 0; n < 80 && main().includes('data-act="reveal"'); n++) { click({ act: 'reveal' }); click({ act: 'rate', g: '4' }); }
  assert.equal(step('en', 'review').st, 'done');
  assert(main().includes('Next: New words') && main().includes('#/words/'));

  // New words: five of them, through the usual Learn page
  triggerHash(main().match(/href="(#\/words\/[^"]+today=1)"/)[1]);
  assert(main().includes('1 / 5'));
  for (let n = 0; n < 5; n++) click({ act: 'l-learn' });
  assert.equal(step('en', 'words').st, 'done');

  // The text has its own button; the plain address of the same text has none
  goStep('text');
  const at = ctx.location.hash;
  assert(at.startsWith('#/read/') && main().includes('data-act="today-text"'));
  triggerHash(at.split('?')[0]);
  assert(!main().includes('data-act="today-text"'));
  triggerHash(at); click({ act: 'today-text' });
  assert.equal(step('en', 'text').st, 'done');

  // Skip and put back
  triggerHash('#/today');
  click({ act: 'today-skip', k: 'exercise' });
  assert.equal(step('en', 'exercise').st, 'skip'); assert(main().includes('Skipped') && main().includes('Put back'));
  click({ act: 'today-skip', k: 'exercise' });
  assert(!step('en', 'exercise').st);
  triggerHash('#/start'); assert(main().includes('Continue today') && main().includes('3 of 5')); triggerHash('#/today');

  // Exercise and mistakes run in Practice
  goStep('exercise');
  assert.equal(GT.studioState().questions.length, step('en', 'exercise').n);
  click({ act: 'st-end' });
  assert(!step('en', 'exercise').st && main().includes('Continue: Exercise'));
  triggerHash('#/today'); goStep('exercise'); finishStudio(true);
  assert.equal(step('en', 'exercise').st, 'done');
  assert(main().includes('Next: My mistakes') && !main().includes('data-act="st-again"'));
  goStep('mistakes');
  assert.equal(GT.studioState().questions.length, 2); finishStudio(true);
  assert(main().includes('Finish today'));
  triggerHash('#/today'); assert(main().includes('5 of 5 done') && main().includes('That’s it for today'));
  triggerHash('#/start'); assert(main().includes('session: done'));

  // Progress and files know nothing about it
  assert(!JSON.stringify(S.buildPayload(false)).includes('"steps"') && !JSON.stringify(S.buildKeyProgress()).includes('"steps"'));

  // A new day: a new plan, another kind of exercise, another text; damaged data does no harm
  const before = step('en', 'text').id, ex = step('en', 'exercise').kind;
  rewrite(v => { v.en.day = '2020-01-01'; });
  triggerHash('#/today');
  assert(steps('en').every(s => !s.st) && step('en', 'text').id !== before && step('en', 'exercise').kind !== ex);
  rewrite(v => { v.en.steps = [null, { k: 'toString', n: 3 }, { k: 'text', id: 'words.gone/1' }, { k: 'exercise', kind: 'grammar', gid: 'constructor', n: 5 }, { k: 'words', n: 5 }]; });
  triggerHash('#/today');
  assert(main().includes('0 of 1 done'));
  for (const bad of ['{', '[]', '7', '{"en":{"day":"' + S.dayKey() + '","steps":{}}}']) {
    ctx.localStorage.setItem(KEY, bad); (winListeners.storage || []).forEach(f => f({ key: KEY }));
    triggerHash('#/start'); triggerHash('#/today'); assert(main().includes('td-list'), bad);
  }
  // Without a plan the step addresses still open something useful
  ctx.localStorage.removeItem(KEY); (winListeners.storage || []).forEach(f => f({ key: KEY }));
  triggerHash('#/practice?today=exercise'); assert.equal(ctx.location.hash, '#/today');
  // Words put off with "Later" and topics with one or two leftovers don't fill the step
  {
    await GT.setLanguages('learn', 'de'); triggerHash('#/start');
    ctx.localStorage.removeItem(KEY); (winListeners.storage || []).forEach(f => f({ key: KEY }));
    const first = GT.TOPICS.words.find(t => (GT.members['words.' + t.id] || []).length > 5), ids = GT.members['words.' + first.id].map(i => i.id);
    ids.slice(2).forEach(id => S.addItemToReview(id, GT.now())); ids.slice(0, 2).forEach(id => S.markLater ? S.markLater(id) : (S.data.later[id] = GT.now()));
    triggerHash('#/today');
    assert(!main().includes('#/words/' + first.id + '/learn'), 'another topic when only put-off words are left');
  }
  // Every language pair can build a plan
  for (const l of ['de', 'en', 'ru']) for (const k of ['ru', 'en', 'de'].filter(x => x !== l)) {
    await GT.setLanguages('learn', l); await GT.setLanguages('know', k);
    ctx.localStorage.removeItem(KEY); (winListeners.storage || []).forEach(f => f({ key: KEY }));
    triggerHash('#/start'); triggerHash('#/today');
    assert(steps(l).length >= 3 && !/undefined|NaN/.test(main()), l + '/' + k);
    goStep('exercise'); assert(GT.studioState().questions.length >= 6, l + '/' + k + ' exercise');
  }
}

// js/record.js alone: the microphone goes off at once, also while the browser still asks; nothing plays after a cancel
async function testRecord() {
  const on = {}, tracks = [], started = [], tick = () => new Promise(r => setTimeout(r, 5));
  let grant, key = null;
  const box = { dataset: { recKey: 'Hallo', recLang: 'de' }, innerHTML: '', contains: () => false, querySelector: () => null };
  const press = act => on.click({ target: { closest: () => ({ dataset: { rec: act }, closest: () => box }) } });
  function Recorder() { this.state = 'inactive'; this.start = () => { this.state = 'recording'; }; this.stop = () => { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: { size: 1, type: 'a' } }); this.onstop(); }, 0); }; }
  const speech = { cancel: () => { const d = key; key = null; if (d) setTimeout(d, 0); } };   // like Chrome: a cancelled voice reports its end
  const ctx = {
    document: { addEventListener: (t, f) => { on[t] = f; }, querySelectorAll: () => [box], activeElement: null }, addEventListener: (t, f) => { on[t] = f; },
    navigator: { mediaDevices: { getUserMedia: () => new Promise(r => { grant = () => { const t = { live: true, stop() { this.live = false; } }; tracks.push(t); r({ getTracks: () => [t] }); }; }) } },
    MediaRecorder: Recorder, Blob: function () {}, URL: { createObjectURL: () => 'blob:mine', revokeObjectURL() {} }, speechSynthesis: speech,
    Audio: function () { this.play = () => { started.push(this.src); return Promise.resolve(); }; this.pause = () => {}; },
    setTimeout: (f, ms) => setTimeout(f, Math.min(ms || 0, 1)), setInterval: () => 0, clearInterval() {}, Date, Promise, JSON, String, Math
  };
  ctx.self = ctx;
  ctx.GT = { reading: { quiet() {}, speak: (t, l, done) => { key = done; } } };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'js/record.js'), 'utf8'), ctx);
  const rec = ctx.GT.record;
  press('start'); rec.hush(); grant(); await tick();
  assert(tracks.length === 1 && !tracks[0].live, 'cancelled while the browser asks: the microphone is given back');
  press('start'); grant(); await tick();
  assert(tracks[1].live && box.innerHTML.includes('data-rec="stop"'), 'recording');
  rec.model('Hallo', 'de');
  assert(!tracks[1].live, 'the model voice is never recorded');
  press('start'); grant(); await tick(); press('stop'); await tick();
  assert(!tracks[2].live && box.innerHTML.includes('data-rec="both"'), 'stopped: compare is offered');
  press('both'); rec.hush(); await tick(); await tick();
  assert.deepEqual(started, [], 'nothing plays after a cancel');
  press('both'); key(); await tick(); await tick();
  assert.deepEqual(started, ['blob:mine'], 'after the model comes the recording, once');
  press('start'); grant(); await tick(); on.hashchange();
  assert(!tracks[3].live, 'leaving the page turns the microphone off');
}

const PARTS = {
  core: async () => { await testProgressKey(); testFSRS(); await testStore(); testPacksAndWhichForm(); },
  studio: testStudio,
  roulette: testRoulette,
  app: testAppAndSW,
  know: testKnowFiles,
  collocations: testCollocations,
  mistakes: testMistakes,
  similar: testSimilar,
  today: testToday,
  fixes: async () => { await testAuditFixes(); await testRecord(); }
};
if (require.main === module) (async () => {
  const asked = process.argv.slice(2), unknown = asked.filter(a => !PARTS[a]);
  if (unknown.length) throw new Error('Unknown part: ' + unknown.join(', ') + ' — use ' + Object.keys(PARTS).join(', '));
  const names = asked.length ? asked : Object.keys(PARTS);
  for (const n of names) await PARTS[n]();
  console.log('PASS — audit-regression ' + (asked.length ? names.join(' + ') : 'suite (Progress Key, FSRS, Store, 3 Packs, WhichForm, Collocations, App, SW)'));
})();
