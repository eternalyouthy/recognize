/* Progress + settings in localStorage.
 *  - Settings (incl. the language pair) are global:            etrnl.settings.v1
 *  - Progress is per LEARNED language (FSRS cards, log, later): gt.progress.v1 (German, unchanged legacy key),
 *                                                               etrnl.progress.en.v1, etrnl.progress.ru.v1
 *  - The "I know" language never changes progress: a German card is the same card whether its gloss is RU or EN.
 *  - The old standalone English app (etrnl.english.progress.v1, simple interval scheduler) is converted once
 *    into FSRS cards on first use of the English pack. The legacy key itself is never modified.
 * JSON export contains every language; import accepts the unified file, old German and old English exports. */
(function () {
  'use strict';
  var SETTINGS_KEY = 'etrnl.settings.v1';
  var KEYS = { de: 'gt.progress.v1', en: 'etrnl.progress.en.v1', ru: 'etrnl.progress.ru.v1' };
  var LEGACY_EN_KEY = 'etrnl.english.progress.v1';
  var SCHEMA_VERSION = 2;
  var DAY = 86400000;
  var DEFAULT_SETTINGS = {
    newPerSession: 10,
    dailyGoal: 10,             // new cards per day shown on the start page; 0 = off
    typing: false,
    showRu: true,
    reviewModes: 'mix',        // 'mix' | 'meaning' | 'cloze' (for #prod cards)
    reviewDirection: 'both',   // 'both' | 'rec' | 'prod'
    retention: 0.9,
    showMediumWhy: true,       // show WHY? notes with confidence 'medium'
    hideSidePractice: false,   // hide the "Practice now" box in the sidebar
    hidePracticeReminder: false, // hide the "You haven't practised speaking…" banner on pages
    hideBasics: false,         // hide elementary/obvious words in Words & Professional
    theme: 'orbit',            // see THEMES in app.js
    speechRate: 0.9,
    speechVoice: 'auto',       // German voice (legacy name); other languages: speechVoice_<lang>
    knowLang: 'ru',            // "I know"
    learnLang: 'de'            // "I learn"
  };
  function keyFor(lang) { return KEYS[lang] || ('etrnl.progress.' + lang + '.v1'); }

  /* ---- clock ----
   * Every sync-relevant timestamp is UTC epoch ms (timezone-independent). The old Google Drive sync also kept a
   * server-clock offset in etrnl.clock.v1; Drive is gone and nothing could correct that value any more, so it is ignored. */
  function now() { return Date.now(); }
  GT.now = now;

  function fresh(lang) {
    return {
      version: SCHEMA_VERSION,
      language: lang,
      created: Date.now(),
      cards: {},          // <id>#rec / <id>#prod (or <id> for drills) -> FSRS card
      later: {},          // item id -> timestamp ("Later" in learn sessions)
      deleted: {},        // card key -> timestamp of removal (tombstone, so other devices don't resurrect it)
      resetAt: 0,         // legacy reset timestamp from file/sync imports; local resets do not create one
      log: {},            // 'YYYY-MM-DD' -> { reviews, learned }
      notes: {},          // item id -> { text, ts }
      bookmarks: {},      // item id -> { on, ts }
      mistakes: {},       // question key -> { ts, at, n, ok } wrong answers to practise again (see mistakes below)
      lastPractice: null,
      lastExport: null
    };
  }

  function isDrillKey(k) {
    var it = self.GT && GT.byId && GT.byId[k];
    if (!it && self.GT && GT.packs) {
      for (var l in GT.packs) {
        if (GT.packs[l] && GT.packs[l].byId && GT.packs[l].byId[k]) { it = GT.packs[l].byId[k]; break; }
      }
    }
    if (it) return it.type === 'drill';
    return /^(g-|de-g-|en-g[a-z0-9]*-|grammar:|affix:|ru-g[a-z0-9]*-|ru-sf-)/.test(k);
  }

  function isPlainObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function safeKey(k) { return !!k && k !== '__proto__' && k !== 'constructor' && k !== 'prototype'; }
  function cleanObj(src) {
    var out = {};
    if (!isPlainObj(src)) return out;
    Object.keys(src).forEach(function (k) { if (safeKey(k)) out[k] = src[k]; });
    return out;
  }
  function safeMap(src) { return cleanObj(src); }
  function safeCardMap(src) {
    var out = {};
    if (!isPlainObj(src)) return out;
    Object.keys(src).forEach(function (k) { if (safeKey(k) && isPlainObj(src[k])) out[k] = cleanObj(src[k]); });
    return out;
  }
  function safeTimeMap(src) {
    var out = {};
    if (!isPlainObj(src)) return out;
    Object.keys(src).forEach(function (k) { if (safeKey(k) && typeof src[k] === 'number' && Number.isFinite(src[k]) && src[k] >= 0) out[k] = src[k]; });
    return out;
  }
  function safeLogMap(src) {
    var out = {};
    if (!isPlainObj(src)) return out;
    Object.keys(src).forEach(function (k) { if (safeKey(k) && isPlainObj(src[k])) out[k] = cleanObj(src[k]); });
    return out;
  }
  function safeNotesMap(src) {
    var out = {};
    if (!isPlainObj(src)) return out;
    Object.keys(src).forEach(function (k) {
      if (safeKey(k) && isPlainObj(src[k])) {
        out[k] = { text: typeof src[k].text === 'string' ? src[k].text.slice(0, 1000) : '', ts: safeTs(src[k].ts, 0) };
      }
    });
    return out;
  }
  function safeBookmarksMap(src) {
    var out = {};
    if (!isPlainObj(src)) return out;
    Object.keys(src).forEach(function (k) {
      if (safeKey(k) && isPlainObj(src[k])) {
        out[k] = { on: !!src[k].on, ts: safeTs(src[k].ts, 0) };
      }
    });
    return out;
  }
  /* ---- My mistakes ----
   * Questions answered wrong in Practice, grammar drills and games; separate from the FSRS cards.
   * Key: '<kind>|<id>[|<detail>]' (js/app.js knows how to ask it again). Entry: ts = last wrong answer, n = wrong answers,
   * ok = local day of the first correct answer since then, at = last change. A correct answer on another day removes the
   * entry: it stays as { at, off: true } for a while, so that another device does not bring it back.
   * Both lists are limited; the newest entries stay, chosen the same way on every device. */
  var MISTAKES_MAX = 200, MISTAKES_GONE_MAX = 100;
  function limitMistakes(map) {
    var out = {};
    [[false, MISTAKES_MAX], [true, MISTAKES_GONE_MAX]].forEach(function (g) {
      var t = function (k) { return g[0] ? map[k].at : map[k].ts; };
      Object.keys(map).filter(function (k) { return !!map[k].off === g[0]; })
        .sort(function (a, b) { return t(b) - t(a) || (a < b ? -1 : 1); }).slice(0, g[1])
        .forEach(function (k) { out[k] = map[k]; });
    });
    return out;
  }
  function safeMistakesMap(src) {
    var out = {};
    if (!isPlainObj(src)) return out;
    Object.keys(src).forEach(function (k) {
      var m = src[k];
      if (!/^[a-z]+\|[^|]/.test(k) || k.length > 200 || !isPlainObj(m)) return;
      var ts = safeTs(m.ts, 0), at = Math.max(safeTs(m.at, 0), ts);
      if (!at) return;
      out[k] = m.off === true ? { at: at, off: true } :
        { ts: ts || at, at: at, n: Math.max(1, Math.min(999, safeTs(m.n, 1))), ok: /^\d{4}-\d\d-\d\d$/.test(m.ok) ? m.ok : '' };
    });
    return limitMistakes(out);
  }
  function mergeMistakes(a, b, resetAt) {
    var out = {};
    [a, b].forEach(function (src) {
      Object.keys(src).forEach(function (k) {
        var m = src[k], o = out[k];
        if (resetAt && m.at < resetAt) return;
        if (!o || m.at > o.at || (m.at === o.at && stableStr(m) > stableStr(o))) out[k] = m;
      });
    });
    return limitMistakes(out);
  }
  function safeTs(v, fallback) { return Number.isSafeInteger(v) && v >= 0 ? v : fallback; }
  function knownLangs() {
    var set = Object.assign({}, KEYS, datas);
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var m = /^etrnl\.progress\.([a-z]{2})\.v1$/.exec(localStorage.key(i) || '');
        if (m) set[m[1]] = 1;
      }
    } catch (e) {}
    return Object.keys(set).sort();
  }

  var PROGRESS_FIELDS = ['version', 'language', 'created', 'cards', 'later', 'deleted', 'resetAt', 'log', 'notes', 'bookmarks', 'mistakes', 'lastPractice', 'lastExport', 'settings'];
  function extraFields(src, fields) {
    var out = {};
    Object.keys(src || {}).forEach(function (k) { if (safeKey(k) && fields.indexOf(k) < 0) out[k] = src[k]; });
    return out;
  }
  // Preserve future metadata through older clients, with deterministic conflict resolution.
  function mergeExtras(a, b, fields) {
    var out = extraFields(a, fields), inc = extraFields(b, fields);
    Object.keys(inc).forEach(function (k) {
      if (!Object.prototype.hasOwnProperty.call(out, k) || stableStr(inc[k]) > stableStr(out[k])) out[k] = inc[k];
    });
    return out;
  }

  /** Migrate v1 cards (plain item id) -> v2 (<id>#rec + <id>#prod for known, <id>#prod for active). */
  function migrateCards(rawCards) {
    var out = {}, changed = false;
    Object.keys(rawCards || {}).forEach(function (k) {
      if (!safeKey(k)) return;
      var c = rawCards[k];
      if (!c || typeof c !== 'object') return;
      if (/#(rec|prod)$/.test(k) || isDrillKey(k)) { out[k] = c; return; }
      changed = true;
      if (c.state === 'known') {
        if (!out[k + '#rec']) out[k + '#rec'] = Object.assign({}, c);
        if (!out[k + '#prod']) out[k + '#prod'] = Object.assign({}, c);
      } else if (!out[k + '#prod']) out[k + '#prod'] = Object.assign({}, c);
    });
    return { cards: out, changed: changed };
  }

  /* ---- legacy duplicate id migration (preserves progress when duplicate cards are consolidated) ---- */
  var LEGACY_ID_MAP = {
    de: {
      'b1-health-verschreiben': 'r-schreiben-verschreiben',
      'b1-health-zustand': 'r-stehen-zustand',
      'b1-health-brechen': 'r-brechen-brechen',
      'b1-health-einnehmen': 'r-nehmen-einnehmen',
      'b1-health-abnehmen': 'r-nehmen-abnehmen',
      'b1-health-zunehmen': 'r-nehmen-zunehmen',
      'b2-gesellschaft-einsetzen': 'r-setzen-einsetzen',
      'it-sec-ablaufen': 'r-laufen-ablaufen',
      'b1-m2-streiten': 'b1-people-streiten',
      'b2-arbeitswelt-abstimmen': 'pro-office-abstimmen',
      'de-probal-lip-1': 'b2-m3-quellenangabe',
      'de-probal-lip-4': 'pro-m4-nutzungsrecht',
      'de-probal-mkt-1': 'pro-m4-konversionsrate'
    },
    en: {
      'en-pbal-bo5': 'en:m4:processing-time',
      'en-pbal-bd1': 'en:w2:official-stamp',
      'en-pbal-mkt1': 'en:pro3:conversion-rate',
      'en-pbal-mkt2': 'en:pro3:target-audience'
    },
    ru: {
      'ru-w-delo': 'ru-r-del-delo',
      'ru-w-podezd': 'ru-r-ezd-podezd',
      'ru-w-raspisanie': 'ru-r-pis-raspisanie',
      'ru-w-ostavatsya': 'ru-r28-stan-ostatsya',
      'ru-w-zakazyvat': 'ru-r27-kaz-zakazat',
      'ru-w2-zaderzhat-reys': 'ru-r27-derzh-zaderzhat',
      'ru-pro-ispravlyat': 'ru-r27-r-prav-ispravit',
      'ru-pro4-dorabatyvat': 'ru-r28-rabot-dorabotat',
      'ru-w3-marshrut': 'ru-w-marshrut',
      'ru-w2-dostovernyy': 'ru-w-dostoverny',
      'ru-pbal-med3': 'ru-w-b2e-obsledovanie',
      'ru-pbal-med4': 'ru-w-b2e-privivka',
      'ru-pbal-med5': 'ru-w-davlenie',
      'ru-pbal-med7': 'ru-w3-profilaktika',
      'ru-pbal-mkt5': 'ru-x27-otklik',
      'ru-pbal-lco5': 'ru-pro3-dolzhnostnaya',
      'ru-pbal-lco7': 'ru-content26-ip-secret',
      'ru-pbal-lab5': 'ru-content26-trade-safety',
      'ru-ch-w2-kak-proshli-vyhodnye': 'ru-ch-vyhodnye'
    }
  };
  function mapLegacyKey(key, map) {
    var m = /^(.+?)(#(rec|prod))?$/.exec(String(key || ''));
    if (!m || !map[m[1]]) return null;
    return map[m[1]] + (m[2] || '');
  }
  function migrateLegacyIds(cards, later, deleted, notes, bookmarks, lang) {
    if (!LEGACY_ID_MAP[lang]) return false;
    var map = Object.assign(Object.create(null), LEGACY_ID_MAP[lang]);   // no prototype: ids such as "toString" must not match
    var changed = false, touchedKeys = Object.create(null);
    Object.keys(cards).forEach(function (k) {
      var nk = mapLegacyKey(k, map);
      if (!nk || !safeKey(nk)) return;
      changed = true; touchedKeys[nk] = true;
      cards[nk] = cards[nk] ? mergeCard(cards[nk], cards[k]) : cleanObj(cards[k]);
      delete cards[k];
    });
    Object.keys(deleted).forEach(function (k) {
      var nk = mapLegacyKey(k, map);
      if (!nk || !safeKey(nk)) return;
      changed = true; touchedKeys[nk] = true;
      deleted[nk] = Math.max(deleted[nk] || 0, deleted[k]);
      delete deleted[k];
    });
    Object.keys(later).forEach(function (id) {
      var nid = map[id];
      if (!nid || !safeKey(nid)) return;
      changed = true;
      later[nid] = Math.max(later[nid] || 0, later[id]);
      delete later[id];
    });
    Object.keys(notes || {}).forEach(function (id) {
      var nid = map[id];
      if (!nid || !safeKey(nid)) return;
      changed = true;
      var cur = notes[nid], old = notes[id];
      if (!cur || old.ts > cur.ts || (old.ts === cur.ts && old.text > cur.text)) notes[nid] = old;
      delete notes[id];
    });
    Object.keys(bookmarks || {}).forEach(function (id) {
      var nid = map[id];
      if (!nid || !safeKey(nid)) return;
      changed = true;
      var curB = bookmarks[nid], oldB = bookmarks[id];
      if (!curB || oldB.ts > curB.ts || (oldB.ts === curB.ts && oldB.on && !curB.on)) bookmarks[nid] = oldB;
      delete bookmarks[id];
    });
    Object.keys(touchedKeys).forEach(function (nk) {
      if (cards[nk] && deleted[nk]) {
        if (cardTs(cards[nk]) > deleted[nk]) delete deleted[nk];
        else delete cards[nk];
      }
      var nid = baseId(nk);
      if (cards[nk] && later[nid]) delete later[nid];
    });
    return changed;
  }

  function normalize(d, lang) {
    var f = fresh(lang);
    if (!isPlainObj(d)) return { data: f, migrated: false, settings: null };
    var rawCards = safeCardMap(d.cards);
    // Modern ids are opaque. An unknown drill from a newer catalogue must not be renamed.
    var needsMig = (d.version || 1) < SCHEMA_VERSION;
    var mig = needsMig ? migrateCards(rawCards) : { cards: rawCards, changed: false };
    var later = safeTimeMap(d.later), deleted = safeTimeMap(d.deleted);
    var notes = safeNotesMap(d.notes), bookmarks = safeBookmarksMap(d.bookmarks);
    var legChanged = migrateLegacyIds(mig.cards, later, deleted, notes, bookmarks, lang);
    return {
      migrated: (d.version || 1) < SCHEMA_VERSION || mig.changed || legChanged,
      settings: isPlainObj(d.settings) ? d.settings : null,
      data: Object.assign(extraFields(d, PROGRESS_FIELDS), {
        version: SCHEMA_VERSION,
        language: lang,
        created: Number.isSafeInteger(d.created) && d.created > 0 ? d.created : f.created,
        cards: mig.cards,
        later: later,
        deleted: deleted,
        resetAt: safeTs(d.resetAt, 0),
        log: safeLogMap(d.log),
        notes: notes,
        bookmarks: bookmarks,
        mistakes: safeMistakesMap(d.mistakes),
        lastPractice: safeTs(d.lastPractice, null),
        lastExport: safeTs(d.lastExport, null)
      })
    };
  }

  /* ---- legacy English (interval scheduler) -> FSRS ---- */
  function legacyEnKey(k) {
    var m = /^(.+)#(rec|prod)$/.exec(k);
    if (!m) return null;
    if (/^grammar:/.test(m[1])) return m[2] === 'rec' ? m[1] : m[1] + '~prod';
    if (/^affix:/.test(m[1])) return m[2] === 'rec' ? m[1] : null;
    return k;
  }
  function legacyEnCard(c, now) {
    if (!c || typeof c !== 'object') return null;
    var due = Number(c.due) || now;
    if (c.known) return { state: 'known', known: now, last: now, added: now };
    if (!c.reps) { var n = GT.fsrs.newCard(now); n.due = due; n.added = now; return n; }
    var ivl = Math.max(0, Number(c.interval) || 0);
    return {
      state: ivl >= 1 ? 'review' : 'learning',
      s: Math.max(0.5, ivl), d: c.grade >= 4 ? 4 : c.grade === 1 ? 7 : 5,
      due: due, last: Math.max(0, due - ivl * DAY), reps: c.reps || 0, lapses: c.lapses || 0, added: now
    };
  }
  function convertLegacyEnglish(v) {
    if (!v || v.schemaVersion !== 1 || v.language !== 'en' || !v.cards) throw new Error('Not an English progress export.');
    var d = fresh('en'), now = Date.now();
    Object.keys(v.cards).forEach(function (k) {
      if (!safeKey(k)) return;
      var nk = legacyEnKey(k), nc = nk && legacyEnCard(v.cards[k], now);
      if (nk && safeKey(nk) && nc) d.cards[nk] = nc;
    });
    if (v.later && typeof v.later === 'object') Object.keys(v.later).forEach(function (id) { if (safeKey(id) && Number.isFinite(v.later[id])) d.later[id] = v.later[id]; });
    d.importedFrom = LEGACY_EN_KEY;
    return d;
  }

  function canLearn(l) { return GT.LEARN_ORDER.indexOf(l) >= 0; }
  function canKnow(l) { return GT.KNOW_ORDER.indexOf(l) >= 0; }
  function sanitizeSettings(src) {
    var out = {};
    if (!src || typeof src !== 'object') return out;
    if (src.newPerSession != null) {
      var nps = Math.round(Number(src.newPerSession));
      if (Number.isFinite(nps)) out.newPerSession = Math.max(1, Math.min(50, nps));
    }
    if (src.dailyGoal != null) {
      var dg = Math.round(Number(src.dailyGoal));
      if (Number.isFinite(dg)) out.dailyGoal = Math.max(0, Math.min(100, dg));
    }
    ['typing', 'showRu', 'showMediumWhy', 'hideSidePractice', 'hidePracticeReminder', 'hideBasics'].forEach(function (k) {
      if (typeof src[k] === 'boolean') out[k] = src[k];
    });
    if (src.reviewModes === 'mix' || src.reviewModes === 'meaning' || src.reviewModes === 'cloze') out.reviewModes = src.reviewModes;
    if (src.reviewDirection === 'both' || src.reviewDirection === 'rec' || src.reviewDirection === 'prod') out.reviewDirection = src.reviewDirection;
    // Languages mixed into one Review session (the learned languages with cards); empty / missing = all of them.
    if (Array.isArray(src.reviewLangs)) out.reviewLangs = src.reviewLangs.filter(function (l, i, a) { return canLearn(l) && a.indexOf(l) === i; });
    if (src.retention != null) {
      var ret = Number(src.retention);
      if (Number.isFinite(ret)) out.retention = Math.max(0.7, Math.min(0.99, ret));
    }
    ['theme', 'themeDark', 'themeLight'].forEach(function (k) {
      if (typeof src[k] === 'string' && /^[a-z0-9_-]{1,32}$/i.test(src[k])) out[k] = src[k];
    });
    if (src.speechRate != null) {
      var sr = Number(src.speechRate);
      if (Number.isFinite(sr)) out.speechRate = Math.max(0.5, Math.min(2, sr));
    }
    if (typeof src.speechVoice === 'string' && src.speechVoice.length <= 200) out.speechVoice = src.speechVoice;
    Object.keys(src).forEach(function (k) {
      if (/^speechVoice_[a-z]{2}$/.test(k) && (canKnow(k.slice(12)) || canLearn(k.slice(12))) && typeof src[k] === 'string' && src[k].length <= 200) out[k] = src[k];
    });
    if (canKnow(src.knowLang)) out.knowLang = src.knowLang;
    if (canLearn(src.learnLang)) out.learnLang = src.learnLang;
    if (out.knowLang && out.learnLang && out.knowLang === out.learnLang) { delete out.knowLang; delete out.learnLang; }
    return out;
  }

  var storageOk = true;
  var synced = Object.create(null);    // storage key -> raw text this tab last read or wrote (spots writes by other tabs)
  var unsaved = Object.create(null);   // storage key -> true while the last write failed: memory is ahead of storage
  function readJSON(key) {
    var raw;
    try { raw = localStorage.getItem(key); }
    catch (e) { storageOk = false; return null; }
    synced[key] = raw;
    if (!raw) return null;
    try { return JSON.parse(raw); }
    catch (e) { return null; }
  }
  function writeJSON(key, v) {
    try {
      var raw = JSON.stringify(v);
      localStorage.setItem(key, raw);
      synced[key] = raw; delete unsaved[key]; storageOk = true;
      return true;
    } catch (e) { unsaved[key] = true; storageOk = false; return false; }
  }

  /* ---- damaged progress: keep a copy before anything can overwrite it ---- */
  function damagedKey(lang) { return 'etrnl.damaged.' + lang; }
  var damagedNow = Object.create(null);   // lang -> was the copy kept? (found in this session)
  function readProgress(lang) {
    var key = keyFor(lang), v = readJSON(key), raw = synced[key];
    if (raw && !isPlainObj(v)) {
      try { localStorage.setItem(damagedKey(lang), raw); damagedNow[lang] = true; }
      catch (e) { damagedNow[lang] = false; }
      return null;
    }
    return v;
  }

  /* ---- settings (global) ---- */
  var settings = (function () {
    var s = readJSON(SETTINGS_KEY) || {};
    var de = readJSON(KEYS.de);   // settings of the former German-only app sit underneath (first run, partial files)
    return Object.assign({}, DEFAULT_SETTINGS, sanitizeSettings(de && de.settings), sanitizeSettings(s));
  })();

  var datas = {};      // lang -> progress data
  var active = settings.learnLang || 'de';

  function loadLang(lang) {
    if (datas[lang]) return datas[lang];
    var raw = readProgress(lang), res;
    if (!raw && lang === 'en') {
      var legacy = readJSON(LEGACY_EN_KEY);
      if (legacy) {
        try { datas.en = convertLegacyEnglish(legacy); writeJSON(keyFor('en'), datas.en); return datas.en; }
        catch (e) { /* unreadable legacy file: start fresh, legacy key untouched */ }
      }
    }
    res = normalize(raw, lang);
    datas[lang] = res.data;
    if (res.migrated) writeJSON(keyFor(lang), res.data);
    return datas[lang];
  }

  function dayKey(ts) {
    var d = ts ? new Date(ts) : new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function baseId(key) { return String(key || '').replace(/#(rec|prod)$/, ''); }
  function D() { return loadLang(active); }

  /* ---- merge across devices (last-writer-wins on the unified clock) ----
   *  - Per card: the card touched most recently (max of last / known / added) wins. A tie prefers Known,
   *    then more reps. Earliest `added` is kept.
   *  - deleted (tombstones): a card is dropped when its removal is newer than its last change.
   *  - resetAt: cards / later / log older than the latest reset are dropped.
   *  - later: union (max timestamp), minus any item that already has a card.
   *  - log: per-day max of reviews and learned (idempotent across repeated syncs). */
  function cardTs(c) { return Math.max(Number(c && c.last) || 0, Number(c && c.known) || 0, Number(c && c.added) || 0); }
  function mergeCard(a, b) {
    if (!isPlainObj(a)) return cleanObj(b);
    if (!isPlainObj(b)) return cleanObj(a);
    var ca = cleanObj(a), cb = cleanObj(b);
    var added = Math.min(ca.added || Infinity, cb.added || Infinity);
    var ta = cardTs(ca), tb = cardTs(cb), win;
    if (ta !== tb) win = tb > ta ? cb : ca;
    else if ((ca.state === 'known') !== (cb.state === 'known')) win = cb.state === 'known' ? cb : ca;
    else if ((cb.reps || 0) !== (ca.reps || 0)) win = (cb.reps || 0) > (ca.reps || 0) ? cb : ca;
    else if ((ca.due || 0) !== (cb.due || 0)) win = (cb.due || 0) > (ca.due || 0) ? cb : ca;
    // Full ties must not depend on import direction. Ignore added here: it is merged separately.
    else win = stableStr(Object.assign({}, cb, { added: 0 })) > stableStr(Object.assign({}, ca, { added: 0 })) ? cb : ca;
    var out = cleanObj(win);
    if (Number.isFinite(added)) out.added = added;
    // A new card can have only `added`. Keeping the earliest added must not move
    // its last change backwards, or a second import could choose a different winner.
    if (cardTs(out) < Math.max(ta, tb)) out.last = Math.max(ta, tb);
    return out;
  }

  function mergeLangData(localD, incD, lang) {
    var a = normalize(localD, lang).data;
    var b = normalize(incD, lang).data;
    var resetAt = Math.max(a.resetAt || 0, b.resetAt || 0);
    var deleted = Object.create(null);
    [a.deleted, b.deleted].forEach(function (src) {
      Object.keys(src).forEach(function (k) {
        if (!safeKey(k)) return;
        var t = Number(src[k]) || 0;
        if (t > resetAt && t > (deleted[k] || 0)) deleted[k] = t;
      });
    });
    var cards = Object.create(null);
    Object.keys(a.cards).forEach(function (k) { if (safeKey(k)) cards[k] = cleanObj(a.cards[k]); });
    Object.keys(b.cards).forEach(function (k) {
      if (!safeKey(k)) return;
      cards[k] = cards[k] ? mergeCard(cards[k], b.cards[k]) : cleanObj(b.cards[k]);
    });
    Object.keys(cards).forEach(function (k) {
      var t = cardTs(cards[k]);
      if ((resetAt && t < resetAt) || (deleted[k] && t <= deleted[k])) delete cards[k];
      else delete deleted[k];
    });
    var later = Object.create(null);
    Object.keys(a.later).forEach(function (id) {
      if (safeKey(id) && typeof a.later[id] === 'number' && Number.isFinite(a.later[id]) && a.later[id] >= 0) later[id] = a.later[id];
    });
    Object.keys(b.later).forEach(function (id) {
      if (safeKey(id) && typeof b.later[id] === 'number' && Number.isFinite(b.later[id]) && b.later[id] >= 0) later[id] = Math.max(later[id] || 0, b.later[id]);
    });
    Object.keys(later).forEach(function (id) { if (resetAt && later[id] < resetAt) delete later[id]; });
    // A removed card also supersedes an older Later marker from an offline device.
    // A new Later choice made after that removal is still valid.
    Object.keys(deleted).forEach(function (k) {
      var id = baseId(k);
      if (later[id] && later[id] <= deleted[k]) delete later[id];
    });
    Object.keys(cards).forEach(function (k) { delete later[baseId(k)]; });
    // Merge cutoffs must be identical on devices in different time zones.
    var resetDate = resetAt ? new Date(resetAt) : null;
    var resetDay = resetDate ? resetDate.getUTCFullYear() + '-' + String(resetDate.getUTCMonth() + 1).padStart(2, '0') + '-' + String(resetDate.getUTCDate()).padStart(2, '0') : '';
    var log = Object.create(null);
    [a.log, b.log].forEach(function (src) {
      Object.keys(src).forEach(function (day) {
        if (!safeKey(day) || (resetDay && day < resetDay)) return;
        var prev = log[day] || { reviews: 0, learned: 0 }, cur = isPlainObj(src[day]) ? src[day] : {};
        var revN = Number(cur.reviews), lrnN = Number(cur.learned);
        log[day] = Object.assign(mergeExtras(prev, cur, ['reviews', 'learned']), {
          reviews: Math.max(prev.reviews, Number.isFinite(revN) && revN >= 0 ? revN : 0),
          learned: Math.max(prev.learned, Number.isFinite(lrnN) && lrnN >= 0 ? lrnN : 0)
        });
      });
    });
    var notes = Object.create(null);
    [a.notes, b.notes].forEach(function (src) {
      Object.keys(src || {}).forEach(function (id) {
        if (!safeKey(id) || !isPlainObj(src[id])) return;
        var ts = safeTs(src[id].ts, 0);
        if (resetAt && ts < resetAt) return;
        if (!notes[id] || ts > notes[id].ts || (ts === notes[id].ts && String(src[id].text || '') > notes[id].text)) {
          notes[id] = { text: typeof src[id].text === 'string' ? src[id].text.slice(0, 1000) : '', ts: ts };
        }
      });
    });
    var bookmarks = Object.create(null);
    [a.bookmarks, b.bookmarks].forEach(function (src) {
      Object.keys(src || {}).forEach(function (id) {
        if (!safeKey(id) || !isPlainObj(src[id])) return;
        var ts = safeTs(src[id].ts, 0);
        if (resetAt && ts < resetAt) return;
        if (!bookmarks[id] || ts > bookmarks[id].ts || (ts === bookmarks[id].ts && !!src[id].on && !bookmarks[id].on)) {
          bookmarks[id] = { on: !!src[id].on, ts: ts };
        }
      });
    });
    var lp = Math.max(a.lastPractice || 0, b.lastPractice || 0);
    return Object.assign(mergeExtras(a, b, PROGRESS_FIELDS), {
      version: SCHEMA_VERSION,
      language: lang,
      created: Math.min(a.created || Date.now(), b.created || Date.now()),
      cards: cards,
      later: later,
      deleted: deleted,
      resetAt: resetAt,
      log: log,
      notes: notes,
      bookmarks: bookmarks,
      mistakes: mergeMistakes(a.mistakes, b.mistakes, resetAt),
      lastPractice: lp && lp >= resetAt ? lp : null,
      lastExport: Math.max(a.lastExport || 0, b.lastExport || 0) || null
    });
  }

  /** Order-independent fingerprint of progress: tells whether the local merge has anything the remote file lacks. */
  function stableStr(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v === undefined ? null : v);
    if (Array.isArray(v)) return '[' + v.map(stableStr).join(',') + ']';
    return '{' + Object.keys(v).sort().filter(function (k) { return v[k] !== undefined; }).map(function (k) { return JSON.stringify(k) + ':' + stableStr(v[k]); }).join(',') + '}';
  }
  function progressPrint(progress) {
    var out = {};
    Object.keys(progress || {}).sort().forEach(function (lang) {
      var d = normalize(progress[lang], lang).data;
      if (!Object.keys(d.cards).length && !Object.keys(d.later).length && !Object.keys(d.log).length &&
          !Object.keys(d.deleted).length && !Object.keys(d.notes || {}).length && !Object.keys(d.bookmarks || {}).length && !Object.keys(d.mistakes).length && !d.resetAt) return;
      out[lang] = { cards: d.cards, later: d.later, deleted: d.deleted, resetAt: d.resetAt, log: d.log, notes: d.notes, bookmarks: d.bookmarks, mistakes: d.mistakes };
    });
    return stableStr(out);
  }

  /* ---- several tabs ----
   * Every change is saved at once, so another tab's write normally means: storage is newer, take it over.
   * If this tab changed something before it noticed (or could not save), both versions are merged instead. */
  function parsedRaw(raw) {
    if (!raw) return null;
    try { var v = JSON.parse(raw); return isPlainObj(v) ? v : null; } catch (e) { return null; }
  }
  function mergeForeign(lang) {
    var key = keyFor(lang), raw;
    try { raw = localStorage.getItem(key); } catch (e) { return; }
    if (raw === synced[key]) return;
    var other = parsedRaw(raw);
    if (other) datas[lang] = mergeLangData(other, datas[lang], lang);
  }
  function adoptForeign(key, raw) {
    if (raw === synced[key]) return;
    var other = parsedRaw(raw);
    if (!other) return;
    if (key === SETTINGS_KEY) {
      // The open language pair belongs to each tab; everything else is shared.
      var pair = { knowLang: settings.knowLang, learnLang: settings.learnLang };
      Object.assign(settings, sanitizeSettings(other), pair);
      synced[key] = raw;
      return;
    }
    var lang = Object.keys(datas).find(function (l) { return keyFor(l) === key; });
    if (!lang) return;   // not loaded here yet: it will be read from storage when needed
    datas[lang] = unsaved[key] ? mergeLangData(other, datas[lang], lang) : normalize(other, lang).data;
    synced[key] = raw;
  }
  if (self.addEventListener) self.addEventListener('storage', function (e) {
    if (e.key && (!e.storageArea || e.storageArea === localStorage)) adoptForeign(e.key, e.newValue);
  });

  function parseImportText(text) {
    if (typeof text !== 'string' || text.length > 20000000) throw new Error('File is too large.');
    var parsed = JSON.parse(text), next = {}, newSettings = null;
    if (isPlainObj(parsed) && parsed.app === 'etrnl' && isPlainObj(parsed.progress)) {
      Object.keys(parsed.progress).forEach(function (lang) {
        if (!/^[a-z]{2}$/.test(lang)) throw new Error('Unknown language in file: ' + lang);
        var p = parsed.progress[lang];
        if (!isPlainObj(p) || !isPlainObj(p.cards)) throw new Error('Invalid progress for ' + lang + '.');
        next[lang] = normalize(p, lang).data;
      });
      if (isPlainObj(parsed.settings)) newSettings = parsed.settings;
    } else if (isPlainObj(parsed) && parsed.schemaVersion === 1 && parsed.language === 'en') {
      next.en = convertLegacyEnglish(parsed);
    } else {
      var p2 = isPlainObj(parsed) && parsed.progress ? parsed.progress : parsed;
      if (!isPlainObj(p2) || !isPlainObj(p2.cards)) {
        throw new Error('This file does not look like an ETRNL progress export.');
      }
      var res = normalize(p2, 'de');   // old ETRNL / DEUTSCH export
      next.de = res.data;
      newSettings = res.settings;
    }
    return { next: next, settings: newSettings };
  }

  function downloadText(text, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  var store = {
    get data() { return D(); },
    get settings() { return settings; },
    get lang() { return active; },
    /** Switch the active learned language (progress). Never touches other languages. */
    use: function (lang) { active = lang; loadLang(lang); },
    dataFor: function (lang) { return loadLang(lang); },
    storageOk: function () { return storageOk; },
    /** Languages whose saved progress was unreadable in this session: [{ lang, kept }]. */
    damaged: function () { return Object.keys(damagedNow).map(function (l) { return { lang: l, kept: damagedNow[l] }; }); },
    exportDamaged: function (lang) {
      var raw = null;
      try { raw = localStorage.getItem(damagedKey(lang)); } catch (e) {}
      if (raw) downloadText(raw, 'recgz-damaged-progress-' + lang + '.json');
    },
    save: function () {
      D();
      mergeForeign(active);
      var d = D(), ok = true;
      var out = d;
      // Keep the legacy German shape (settings inside) so old tooling / exports keep working.
      if (active === 'de') out = Object.assign({}, d, { settings: settings });
      ok = writeJSON(keyFor(active), out) && ok;
      ok = writeJSON(SETTINGS_KEY, settings) && ok;
      try { localStorage.setItem('gt.theme', settings.theme); } catch (e) { ok = false; }
      if (!ok && GT.toast) GT.toast('Could not save progress. Storage is blocked or full. Export your progress.');
    },
    saveSettings: function () {
      writeJSON(SETTINGS_KEY, settings);
      try { localStorage.setItem('gt.theme', settings.theme); } catch (e) {}
    },
    card: function (key) { return D().cards[key] || null; },
    cardsForItem: function (id) {
      var c = D().cards;
      return { rec: c[id + '#rec'] || null, prod: c[id + '#prod'] || null };
    },
    hasAnyCard: function (id) {
      var it = GT.byId[id], c = D().cards;
      if (it && it.type === 'drill') return !!c[id];
      return !!(c[id + '#rec'] || c[id + '#prod'] || c[id]);
    },
    setCard: function (key, card) {
      var d = D();
      d.cards[key] = card;
      delete d.deleted[key];
      delete d.later[baseId(key)];
      store.save();
    },
    setItemKnown: function (id, ts) {
      var d = D();
      ['rec', 'prod'].forEach(function (dir) {
        var k = id + '#' + dir;
        var t = Math.max(ts, d.deleted[k] ? (Number(d.deleted[k]) || 0) + 1 : 0);
        d.cards[k] = { state: 'known', known: t, last: t, added: t };
        delete d.deleted[k];
      });
      delete d.later[id];
      store.save();
    },
    addItemToReview: function (id, ts, dirs) {
      var d = D();
      (dirs || ['rec', 'prod']).forEach(function (dir) {
        var k = id + '#' + dir;
        var t = Math.max(ts, d.deleted[k] ? (Number(d.deleted[k]) || 0) + 1 : 0);
        var nc = GT.fsrs.newCard(t);
        nc.added = t;
        d.cards[k] = nc;
        delete d.deleted[k];
      });
      delete d.later[id];
      store.save();
    },
    removeCard: function (key) {
      var d = D();
      if (d.cards[key]) d.deleted[key] = Math.max(now(), cardTs(d.cards[key]) + 1);
      delete d.cards[key];
      store.save();
    },
    removeItem: function (id) {
      var d = D(), t = now();
      [id, id + '#rec', id + '#prod'].forEach(function (k) {
        if (d.cards[k]) d.deleted[k] = Math.max(t, cardTs(d.cards[k]) + 1);
        delete d.cards[k];
      });
      store.save();
    },
    markLater: function (id) {
      var d = D(), t = now();
      [id, id + '#rec', id + '#prod'].forEach(function (k) {
        if (d.deleted[k]) t = Math.max(t, (Number(d.deleted[k]) || 0) + 1);
      });
      d.later[id] = t;
      store.save();
    },
    setSetting: function (k, v) { settings[k] = v; store.save(); },
    dayKey: dayKey,
    logActivity: function (kind, n) {
      var d = D(), k = dayKey();
      var e = d.log[k] || (d.log[k] = { reviews: 0, learned: 0 });
      e[kind] = (e[kind] || 0) + (n || 1);
      store.save();
    },
    markPracticed: function () { D().lastPractice = now(); store.save(); },
    note: function (id) {
      var n = D().notes && D().notes[id];
      return n && typeof n.text === 'string' ? n.text : '';
    },
    setNote: function (id, text) {
      if (!safeKey(id)) return;
      var d = D();
      d.notes = d.notes || {};
      var clean = String(text || '').slice(0, 1000).trim();
      var prev = d.notes[id];
      if (!clean && !prev) return;
      if (prev && prev.text === clean) return;
      d.notes[id] = { text: clean, ts: Math.max(now(), ((prev && prev.ts) || 0) + 1) };
      store.save();
    },
    isBookmarked: function (id) {
      var b = D().bookmarks && D().bookmarks[id];
      return !!(b && b.on);
    },
    toggleBookmark: function (id) {
      if (!safeKey(id)) return false;
      var d = D();
      d.bookmarks = d.bookmarks || {};
      var prev = d.bookmarks[id];
      var next = !store.isBookmarked(id);
      d.bookmarks[id] = { on: next, ts: Math.max(now(), ((prev && prev.ts) || 0) + 1) };
      store.save();
      return next;
    },
    bookmarkedIds: function () {
      var b = D().bookmarks || {};
      return Object.keys(b).filter(function (id) { return b[id] && b[id].on; });
    },

    /** Open mistakes of the learned language: { key: { ts, at, n, ok } }. */
    mistakes: function () {
      var m = D().mistakes || {}, out = {};
      Object.keys(m).forEach(function (k) { if (!m[k].off) out[k] = m[k]; });
      return out;
    },
    /** Record an answer. Wrong: the question joins the list (or starts again). Right: only matters for a listed question;
     *  the second right answer must come on another day than the first. -> 'added' | 'once' | 'done' | '' */
    noteAnswer: function (key, right, when) {
      if (!safeKey(key)) return '';
      var d = D(), t = when || now(), list = d.mistakes || (d.mistakes = {}), m = list[key], open = m && !m.off, day = dayKey(t), res;
      var at = Math.max(t, m ? m.at + 1 : 0);
      if (!right) { list[key] = { ts: t, at: at, n: Math.min(999, (open ? m.n : 0) + 1), ok: '' }; res = 'added'; }
      else if (!open || m.ok === day) return '';
      else if (!m.ok) { list[key] = { ts: m.ts, at: at, n: m.n, ok: day }; res = 'once'; }
      else { list[key] = { at: at, off: true }; res = 'done'; }
      d.mistakes = limitMistakes(list);
      store.save();
      return res;
    },
    /** Remove one entry, or all open ones without a key. */
    dropMistake: function (key) {
      var d = D(), list = d.mistakes || {};
      (key ? [key] : Object.keys(list)).forEach(function (k) { if (list[k] && !list[k].off) list[k] = { at: Math.max(now(), list[k].at + 1), off: true }; });
      d.mistakes = limitMistakes(list);
      store.save();
    },

    buildPayload: function (markExport) {
      var now = Date.now(), progress = {};
      knownLangs().forEach(function (lang) {
        var d = loadLang(lang);
        if (markExport && lang === active) d.lastExport = now;
        if (Object.keys(d.cards).length || Object.keys(d.later).length || Object.keys(d.log).length ||
            Object.keys(d.deleted || {}).length || Object.keys(d.notes || {}).length || Object.keys(d.bookmarks || {}).length || Object.keys(d.mistakes || {}).length || d.resetAt || lang === active) {
          progress[lang] = d;
        }
      });
      return { app: 'etrnl', format: 3, exportedAt: new Date(now).toISOString(), settings: settings, progress: progress };
    },

    exportJSON: function () {
      var payload = store.buildPayload(true);
      store.save();
      downloadText(JSON.stringify(payload, null, 1), 'etrnl-progress-' + dayKey() + '.json');
    },

    buildKeyProgress: function () {
      var progress = {};
      knownLangs().forEach(function (lang) {
        // Progress keys do not carry a local reset (including markers left by older app versions).
        var d = Object.assign({}, loadLang(lang), { resetAt: 0 });
        var hasNotes = !!(d.notes && Object.keys(d.notes).length);
        var hasBookmarks = !!(d.bookmarks && Object.keys(d.bookmarks).length);
        if (!hasNotes) delete d.notes;
        if (!hasBookmarks) delete d.bookmarks;
        var hasMistakes = !!(d.mistakes && Object.keys(d.mistakes).length);
        if (!hasMistakes) delete d.mistakes;
        // Keep deletions, notes, bookmarks and future metadata, even without cards. A reset alone is not progress.
        if (Object.keys(d.cards).length || Object.keys(d.later).length || Object.keys(d.log).length ||
            Object.keys(d.deleted).length || hasNotes || hasBookmarks || hasMistakes || d.lastPractice || d.lastExport ||
            Object.keys(extraFields(d, PROGRESS_FIELDS)).length) progress[lang] = d;
      });
      return progress;
    },
    generateProgressKey: function () { return GT.progressKey.encodeAll(store.buildKeyProgress()); },
    addProgressKey: async function (text) {
      // Decode and validate the whole key before reading/merging/writing any progress.
      var decoded = await GT.progressKey.decode(text), incoming = {};
      if (decoded.language) incoming[decoded.language] = decoded;   // permanent V1 support
      else incoming = decoded.progress;
      var langs = Object.keys(incoming).sort(), merged = {}, added = 0, updated = 0, notesN = 0, bookmarksN = 0;
      langs.forEach(function (lang) {
        var before = loadLang(lang);
        // Reuse the file merge while ignoring reset barriers on BOTH sides: an old key
        // can restore a locally reset device, and a legacy reset-bearing key cannot clear another one.
        var next = mergeLangData(Object.assign({}, before, { resetAt: 0 }),
          Object.assign({}, incoming[lang], { resetAt: 0 }), lang);
        merged[lang] = next;
        Object.keys(next.cards).forEach(function (k) {
          if (!Object.prototype.hasOwnProperty.call(before.cards, k)) added++;
          else if (stableStr(before.cards[k]) !== stableStr(next.cards[k])) updated++;
        });
        // Explicit per-card removals also count as updates in the summary.
        Object.keys(before.cards).forEach(function (k) { if (!Object.prototype.hasOwnProperty.call(next.cards, k)) updated++; });
        Object.keys(next.notes || {}).forEach(function (id) {
          if (!before.notes || !before.notes[id] || stableStr(before.notes[id]) !== stableStr(next.notes[id])) notesN++;
        });
        Object.keys(next.bookmarks || {}).forEach(function (id) {
          if (!before.bookmarks || !before.bookmarks[id] || stableStr(before.bookmarks[id]) !== stableStr(next.bookmarks[id])) bookmarksN++;
        });
      });
      // localStorage has no transaction across keys: restore earlier writes if a later one fails.
      var saved = [], rollbackFailed = false;
      try {
        langs.forEach(function (lang) {
          var key = keyFor(lang), raw = localStorage.getItem(key);
          var out = lang === 'de' ? Object.assign({}, merged[lang], { settings: settings }) : merged[lang];
          if (!writeJSON(key, out)) throw new Error('Storage unavailable');
          saved.push({ key: key, raw: raw });
        });
      } catch (e) {
        storageOk = false;
        saved.reverse().forEach(function (entry) {
          try {
            if (entry.raw === null) localStorage.removeItem(entry.key);
            else localStorage.setItem(entry.key, entry.raw);
            synced[entry.key] = entry.raw;
          } catch (err) { rollbackFailed = true; }
        });
        throw new Error('Could not save progress. Storage is blocked or full.' +
          (rollbackFailed ? ' Some languages may have been saved. Try again or export your progress.' : ''));
      }
      langs.forEach(function (lang) { datas[lang] = merged[lang]; });
      return { languages: langs, added: added, updated: updated, notes: notesN, bookmarks: bookmarksN };
    },

    /**
     * Imports a JSON export string. By default (`!opts.replace`), MERGES incoming cards, later and log
     * with local progress so no cards or Known markers are lost. Pass `{ replace: true }` to overwrite.
     * Validates everything before changing data.
     */
    importJSON: function (text, opts) {
      opts = opts || {};
      var parsed = parseImportText(text), next = parsed.next, newSettings = parsed.settings;
      var langs = Object.keys(next);
      if (!langs.length) throw new Error('The file contains no progress.');
      var replace = !!opts.replace, mergedByLang = {}, saved = [], rollbackFailed = false;
      // Merging must not change how this device is set up; a browser without any cards yet is a restore and takes the file's settings.
      var hadCards = knownLangs().some(function (l) { return Object.keys(loadLang(l).cards).length > 0; });
      langs.forEach(function (lang) {
        mergedByLang[lang] = replace ? next[lang] : mergeLangData(loadLang(lang), next[lang], lang);
      });
      try {
        langs.forEach(function (lang) {
          var key = keyFor(lang), raw = localStorage.getItem(key);
          var out = lang === 'de' ? Object.assign({}, mergedByLang[lang], { settings: settings }) : mergedByLang[lang];
          if (!writeJSON(key, out)) throw new Error('Storage unavailable');
          saved.push({ key: key, raw: raw });
        });
      } catch (e) {
        storageOk = false;
        saved.reverse().forEach(function (entry) {
          try {
            if (entry.raw === null) localStorage.removeItem(entry.key);
            else localStorage.setItem(entry.key, entry.raw);
            synced[entry.key] = entry.raw;
          } catch (err) { rollbackFailed = true; }
        });
        throw new Error('Could not save progress. Storage is blocked or full.' +
          (rollbackFailed ? ' Some languages may have been saved. Try again or export your progress.' : ''));
      }
      langs.forEach(function (lang) { datas[lang] = mergedByLang[lang]; });
      if (newSettings && !opts.keepSettings && (replace || !hadCards)) {
        var keepPair = { knowLang: settings.knowLang, learnLang: settings.learnLang };
        var cleanS = sanitizeSettings(newSettings);
        if (cleanS.knowLang && !cleanS.learnLang && cleanS.knowLang === keepPair.learnLang) delete cleanS.knowLang;
        if (cleanS.learnLang && !cleanS.knowLang && cleanS.learnLang === keepPair.knowLang) delete cleanS.learnLang;
        Object.assign(settings, DEFAULT_SETTINGS, cleanS, cleanS.knowLang ? {} : keepPair);
        // A file with only one side of the pair can still collide with the default of the other side.
        if (settings.knowLang === settings.learnLang) Object.assign(settings, keepPair);
      }
      store.save();
      var verb = replace ? 'replaced' : 'merged';
      return langs.map(function (l) { return Object.keys(datas[l].cards).length + ' ' + l.toUpperCase() + ' cards'; }).join(' · ') + ' ' + verb;
    },
    mergeCard: mergeCard,
    mergeLangData: mergeLangData,
    /** Reset the ACTIVE language on this device only. Saved progress keys can restore it. */
    reset: function () {
      datas[active] = fresh(active);
      try { synced[keyFor(active)] = localStorage.getItem(keyFor(active)); } catch (e) {}   // a reset replaces storage, it never merges
      store.save();
    },
    /** Reset EVERY language on this device only (settings, theme and clock stay). Saved progress keys can restore it. */
    resetAll: function () {
      var langs = knownLangs(), next = {}, saved = [];
      langs.forEach(function (lang) { next[lang] = fresh(lang); });
      try {
        langs.forEach(function (lang) {
          var key = keyFor(lang), raw = localStorage.getItem(key);
          var out = lang === 'de' ? Object.assign({}, next[lang], { settings: settings }) : next[lang];
          if (!writeJSON(key, out)) throw new Error('Storage unavailable');
          saved.push({ key: key, raw: raw });
        });
      } catch (e) {
        storageOk = false;
        saved.reverse().forEach(function (entry) {
          try { if (entry.raw === null) localStorage.removeItem(entry.key); else localStorage.setItem(entry.key, entry.raw);
            synced[entry.key] = entry.raw; } catch (err) {}
        });
        throw new Error('Could not reset progress. Storage is blocked or full.');
      }
      langs.forEach(function (lang) { datas[lang] = next[lang]; });
      return langs;
    },
    progressPrint: progressPrint
  };

  GT.store = store;
})();
