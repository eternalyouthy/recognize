/* Global Search / Command Palette (Ctrl+K / Cmd+K / /).
 * Searches across Words, Professional, Roots, Prefixes/Suffixes/Classical, Grammar, Chunks,
 * Expressions, Literature and Compare tools — optionally across all 3 language packs (DE / EN / RU). */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function plain(s) { return String(s || '').replace(/\[\[|\]\]/g, '').replace(/\[([^\[\]]+?)\]/g, '…'); }
  function norm(s) {
    return String(s || '').normalize('NFD').replace(/\u0301/g, '').normalize('NFC')
      .toLowerCase().replace(/\+/g, '').replace(/ё/g, 'е')
      .replace(/[.,!?;:„“”"'()…–—]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function fold(s) {
    return norm(s).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
  }
  /** Fallback of an added known language (none for the built-in ones). */
  function added() { return GT.LANGS[GT.know] && GT.LANGS[GT.know].fallback; }
  function gl(o, lang) {
    if (!o) return '';
    if (o[GT.know] && GT.know !== lang) return o[GT.know];
    var base = (GT.packs[lang] && GT.packs[lang].config.baseKnown) || 'ru', fb = added();
    if (fb && fb !== lang && o[fb]) return o[fb];
    if (base !== lang && o[base]) return o[base];
    var order = GT.LANG_CODES;
    for (var i = 0; i < order.length; i++) if (order[i] !== lang && o[order[i]]) return o[order[i]];
    return '';
  }
  function lx(o, field, lang) {
    if (!o) return '';
    var v = o[field];
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      var base = (GT.packs[lang] && GT.packs[lang].config.baseKnown) || 'ru';
      return v[GT.know] || v[added()] || v[base] || v[Object.keys(v)[0]] || '';
    }
    if (o.i18n && o.i18n[GT.know] && o.i18n[GT.know][field] != null) return o.i18n[GT.know][field];
    var fb = added();
    if (fb && o.i18n && o.i18n[fb] && o.i18n[fb][field] != null) return o.i18n[fb][field];
    return typeof v === 'string' ? v : '';
  }

  function scoreMatch(qn, qf, fields) {
    var best = 0;
    for (var i = 0; i < fields.length; i++) {
      var raw = fields[i];
      if (!raw) continue;
      var fn = norm(raw), ff = fold(raw);
      if (!fn) continue;
      var s = 0;
      if (fn === qn || ff === qf) s = 100;
      else if (fn.indexOf(qn) === 0 || ff.indexOf(qf) === 0) s = 72;
      else if ((' ' + fn).indexOf(' ' + qn) >= 0 || (' ' + ff).indexOf(' ' + qf) >= 0) s = 54;
      else if (fn.indexOf(qn) >= 0 || ff.indexOf(qf) >= 0) s = 28;
      if (i === 0 && s) s += 8; // headword/title boost
      if (s > best) best = s;
    }
    return best;
  }

  var TOOLS = [
    { id: 'cases', title: 'Cases across your languages', sub: 'Compare nominative, accusative, dative, genitive (DE / EN / RU)', keys: 'cases падежи kasus compare сравнение', href: '#/cases', badge: 'Compare' },
    { id: 'roots-cmp', title: 'Parallel root families', sub: 'Compare verb families across DE, EN and RU side by side', keys: 'roots compare families корни семьи параллели', href: '#/roots/compare', badge: 'Compare' },
    { id: 'pfx-matrix', title: 'Prefix & particle matrix', sub: 'aus- / out / вы-, über- / over / пере-, ein- / in / в-', keys: 'prefixes particles matrix приставки предлоги compare', href: '#/compare/prefixes', badge: 'Compare' },
    { id: 'false-friends', title: 'False friends reference', sub: 'bekommen ≠ become, актуальный ≠ actual, магазин ≠ Magazin', keys: 'false friends ложные друзья переводчика', href: '#/false-friends', badge: 'Compare' },
    { id: 'tenses', title: 'Tenses & aspect across 3 languages', sub: 'Perfekt / Present Perfect / НСВ & СВ overview', keys: 'tenses aspect времена вид глагола compare', href: '#/tenses', badge: 'Compare' },
    { id: 'audio', title: 'Hands-free audio / Shadowing mode', sub: 'Listen and repeat out loud without looking at the screen', keys: 'audio listening shadowing hands-free аудирование слушать', href: '#/audio', badge: 'Audio' },
    { id: 'today', title: 'Today’s session', sub: 'Reviews, new words, a text and an exercise in about 15 minutes', keys: 'today daily session plan 15 minutes сегодня план heute tagesplan', href: '#/today', badge: 'Practice' },
    { id: 'read', title: 'Texts & dialogues with questions', sub: 'Reports, interviews, stories and short dialogues: read them, or listen first', keys: 'reading texts listening comprehension passages чтение тексты вопросы lesen texte', href: '#/read', badge: 'Reading' },
    { id: 'books', title: 'Books', sub: 'Classic literature in the original: click a sentence for its translation', keys: 'books novel literature reading kafka verwandlung grimm hans glück märchen сказка wilde happy prince книги книга читать роман bücher buch lesen', href: '#/read', badge: 'Reading' },
    { id: 'dictation', title: 'Sentence dictation', sub: 'Listen to a sentence, type it, compare word by word', keys: 'dictation listening typing диктант диктовка аудирование слушать писать diktat hören schreiben', href: '#/dictation', badge: 'Listening' },
    { id: 'films', title: 'Films', sub: 'Passages from classic books as films, read aloud, with subtitles and translation', keys: 'films movies watch video kafka verwandlung фильм фильмы кино смотреть film filme kino', href: '#/films', badge: 'Films' },
    { id: 'models', title: 'Model texts for writing', sub: 'Emails, complaints, applications, essays, summaries, charts', keys: 'writing model texts email letter essay complaint application summary письмо эссе жалоба заявление schreiben brief', href: '#/read/models', badge: 'Writing' },
    { id: 'similar', title: 'Similar words', sub: 'Words that are easy to mix up: the difference, a pattern, an example', keys: 'similar words confused synonyms difference похожие слова разница путать синонимы ähnliche wörter unterschied', href: '#/similar', badge: 'Practice' },
    { id: 'practice', title: 'Practice Studio', sub: 'Quizzes, Sentence builder, Government, Stress, Blitz, Dictation', keys: 'practice studio games тренировка игры', href: '#/practice', badge: 'Practice' }
  ];

  function searchPack(pk, lang, qn, qf, filter, results) {
    if (!pk || !pk.loaded) return;
    var langBonus = lang === GT.learn ? 5 : 0;

    if (filter === 'all' || filter === 'grammar') {
      var topicsG = (pk.config && pk.config.TOPICS && pk.config.TOPICS.grammar) || [];
      topicsG.forEach(function (t) {
        if (t.hidden) return;
        var pg = pk.grammar && pk.grammar[t.id];
        var title = (pg && lx(pg, 'title', lang)) || t.name;
        var sum = pg ? lx(pg, 'summary', lang) : '';
        var sc = scoreMatch(qn, qf, [title, t.name, t.id, sum]);
        if (sc) {
          results.push({
            score: sc + langBonus + 4,
            kind: 'grammar', lang: lang, id: t.id,
            title: title, sub: t.name + (sum ? ' · ' + sum : ''),
            badge: 'Grammar', href: '#/grammar/' + encodeURIComponent(t.id)
          });
        }
      });
    }

    if (filter === 'all' || filter === 'roots') {
      Object.keys(pk.roots || {}).forEach(function (rid) {
        var r = pk.roots[rid];
        var head = r.t || r.verb || rid;
        var mean = gl(r, lang);
        var sc = scoreMatch(qn, qf, [head, r.label, mean, rid]);
        if (sc) {
          results.push({
            score: sc + langBonus + 4,
            kind: 'root', lang: lang, id: rid,
            title: head, sub: mean || r.label || 'Word family',
            badge: 'Root', href: '#/roots/' + encodeURIComponent(rid), speak: plain(head)
          });
        }
      });
      Object.keys(pk.prefixes || {}).forEach(function (pid) {
        var pf = pk.prefixes[pid];
        var mean = gl(pf, lang);
        var sc = scoreMatch(qn, qf, [pf.label, pid, mean]);
        if (sc) {
          results.push({
            score: sc + langBonus + 2,
            kind: 'affix', lang: lang, id: pid,
            title: pf.label, sub: mean,
            badge: pf.kind === 'particle' ? 'Particle' : 'Prefix',
            href: '#/roots/p-' + encodeURIComponent(pid)
          });
        }
      });
      Object.keys(pk.suffixes || {}).forEach(function (sid) {
        var sf = pk.suffixes[sid];
        var mean = gl(sf, lang);
        var sc = scoreMatch(qn, qf, [sf.label, sid, mean]);
        if (sc) {
          results.push({
            score: sc + langBonus + 2,
            kind: 'affix', lang: lang, id: sid,
            title: sf.label, sub: mean,
            badge: 'Suffix', href: '#/roots/s-' + encodeURIComponent(sid)
          });
        }
      });
      Object.keys(pk.classical || {}).forEach(function (cid) {
        var cl = pk.classical[cid];
        var mean = gl(cl, lang);
        var sc = scoreMatch(qn, qf, [cl.label, cid, mean]);
        if (sc) {
          results.push({
            score: sc + langBonus + 2,
            kind: 'affix', lang: lang, id: cid,
            title: cl.label, sub: mean,
            badge: 'Classical', href: '#/roots/c-' + encodeURIComponent(cid)
          });
        }
      });
    }

    (pk.items || []).forEach(function (it) {
      if (!it || it.type === 'drill') return;
      if (filter === 'words' && it.tab !== 'words' && it.tab !== 'it') return;
      if (filter === 'expressions' && it.tab !== 'chunks' && it.tab !== 'expressions' && it.tab !== 'literature') return;
      if (filter === 'roots' && it.tab !== 'roots') return;
      if (filter === 'grammar') return;

      var head = plain(it.t);
      var mean = gl(it, lang);
      var litExtra = it.lit ? [lx(it.lit, 'author', lang), lx(it.lit, 'work', lang), it.lit.workOrig] : [];
      var sc = scoreMatch(qn, qf, [head, it.ru, it.en, it.de, it.plural, it.gov].concat(litExtra));
      if (!sc) return;

      var dispHead = it.article ? it.article + ' ' + head : head;
      var badge = it.tab === 'it' ? 'Pro' : it.tab === 'chunks' ? 'Chunk' : it.tab === 'expressions' ? 'Expr' : it.tab === 'literature' ? 'Lit' : it.tab === 'roots' ? 'Root' : 'Word';
      results.push({
        score: sc + langBonus + (it.tab === 'words' ? 2 : 0),
        kind: 'item', lang: lang, id: it.id,
        title: dispHead, sub: mean || (it.gov ? it.gov : ''),
        badge: badge, href: '#/item/' + encodeURIComponent(it.id), speak: dispHead
      });
    });
  }

  function query(q, opts) {
    opts = opts || {};
    var qn = norm(q), qf = fold(q);
    var filter = opts.filter || 'all';
    var allLangs = !!opts.allLangs;
    var limit = opts.limit || 45;
    if (!qn) {
      return TOOLS.map(function (t) {
        return { score: 10, kind: 'tool', lang: GT.learn, id: t.id, title: t.title, sub: t.sub, badge: t.badge, href: t.href };
      });
    }
    var results = [];
    if (filter === 'all') {
      TOOLS.forEach(function (t) {
        var sc = scoreMatch(qn, qf, [t.title, t.keys, t.sub]);
        if (sc) results.push({ score: sc + 6, kind: 'tool', lang: GT.learn, id: t.id, title: t.title, sub: t.sub, badge: t.badge, href: t.href });
      });
    }
    var langs = allLangs ? (GT.LEARN_ORDER || ['de', 'en', 'ru']) : [GT.learn];
    langs.forEach(function (l) {
      searchPack(GT.packs[l], l, qn, qf, filter, results);
    });
    results.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.title.length - b.title.length;
    });
    return results.slice(0, limit);
  }

  /* ---------------- UI modal ---------------- */
  var ui = { open: false, q: '', filter: 'all', allLangs: false, loading: false, sel: 0, results: [], opener: null };
  var FILTERS = [['all', 'All'], ['words', 'Words & Pro'], ['roots', 'Roots & Affixes'], ['grammar', 'Grammar'], ['expressions', 'Expressions']];

  function ensureDOM() {
    if (typeof document === 'undefined' || !document.body) return null;
    var scrim = document.getElementById('cmdScrim');
    if (scrim) return scrim;
    scrim = document.createElement('div');
    scrim.id = 'cmdScrim';
    scrim.className = 'cmd-scrim';
    scrim.hidden = true;
    scrim.innerHTML =
      '<div class="cmd-modal" role="dialog" aria-modal="true" aria-label="Global search">' +
        '<div class="cmd-head">' +
          '<input id="cmdInput" class="cmd-input" type="search" placeholder="Search words, roots, affixes, grammar, compare tools…" autocomplete="off" spellcheck="false">' +
          '<button class="icon-btn cmd-close" type="button" data-cmd="close" aria-label="Close search">✕</button>' +
        '</div>' +
        '<div class="cmd-bar">' +
          '<div class="cmd-filters" id="cmdFilters"></div>' +
          '<label class="cmd-all"><input type="checkbox" id="cmdAllLangs"><span>All 3 languages</span></label>' +
        '</div>' +
        '<div class="cmd-list" id="cmdList" role="listbox"></div>' +
        '<div class="cmd-foot mono-muted"><span>↑↓ navigate · Enter open · Esc close</span><span id="cmdCount"></span></div>' +
      '</div>';
    document.body.appendChild(scrim);

    scrim.addEventListener('click', function (e) {
      if (e.target === scrim) { close(); return; }
      var btn = e.target.closest('[data-cmd]');
      if (!btn) return;
      var act = btn.dataset.cmd;
      if (act === 'close') close();
      else if (act === 'filter') { ui.filter = btn.dataset.v; ui.sel = 0; renderList(); }
      else if (act === 'go') { activate(Number(btn.dataset.idx)); }
      else if (act === 'speak') {
        e.stopPropagation();
        var r = ui.results[Number(btn.dataset.idx)];
        if (r && r.speak && GT.speak) GT.speak(r.speak, btn, r.lang);
      }
    });
    var inp = document.getElementById('cmdInput');
    if (inp) {
      inp.addEventListener('input', function () { ui.q = inp.value; ui.sel = 0; renderList(); });
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); if (ui.results.length) { ui.sel = (ui.sel + 1) % ui.results.length; highlightSel(); } }
        else if (e.key === 'ArrowUp') { e.preventDefault(); if (ui.results.length) { ui.sel = (ui.sel - 1 + ui.results.length) % ui.results.length; highlightSel(); } }
        else if (e.key === 'Enter') { e.preventDefault(); activate(ui.sel); }
        else if (e.key === 'Escape') { e.preventDefault(); close(); }
      });
    }
    var chk = document.getElementById('cmdAllLangs');
    if (chk) {
      chk.addEventListener('change', function () {
        ui.allLangs = !!chk.checked;
        ui.sel = 0;
        if (ui.allLangs && GT.loadPack) {
          var langs = (GT.LEARN_ORDER || ['de', 'en', 'ru']).filter(function (l) { return !(GT.packs[l] && GT.packs[l].loaded); });
          if (langs.length) {
            ui.loading = true;
            renderList();
            Promise.all(langs.map(function (l) { return GT.loadPack(l).catch(function () {}); })).then(function () {
              ui.loading = false;
              if (ui.open) renderList();
            });
            return;
          }
        }
        renderList();
      });
    }
    return scrim;
  }

  function renderFilters() {
    var el = document.getElementById('cmdFilters');
    if (!el) return;
    el.innerHTML = FILTERS.map(function (f) {
      return '<button type="button" class="cmd-pill' + (ui.filter === f[0] ? ' active' : '') + '" data-cmd="filter" data-v="' + f[0] + '">' + esc(f[1]) + '</button>';
    }).join('');
  }

  function highlightSel() {
    var list = document.getElementById('cmdList');
    if (!list) return;
    var rows = list.querySelectorAll('.cmd-row');
    rows.forEach(function (r, idx) {
      r.classList.toggle('active', idx === ui.sel);
      if (idx === ui.sel && r.scrollIntoView) r.scrollIntoView({ block: 'nearest' });
    });
  }

  function renderList() {
    renderFilters();
    var list = document.getElementById('cmdList'), cnt = document.getElementById('cmdCount');
    if (!list) return;
    if (ui.loading) {
      list.innerHTML = '<div class="cmd-empty mono-muted">Loading language packs…</div>';
      if (cnt) cnt.textContent = '';
      return;
    }
    ui.results = query(ui.q, { filter: ui.filter, allLangs: ui.allLangs, limit: 45 });
    if (ui.sel >= ui.results.length) ui.sel = 0;
    if (cnt) cnt.textContent = ui.results.length + (ui.results.length === 45 ? '+' : '') + ' results';
    if (!ui.results.length) {
      list.innerHTML = '<div class="cmd-empty">No matches for “' + esc(ui.q) + '”.' + (!ui.allLangs ? ' Try enabling <b>All 3 languages</b>.' : '') + '</div>';
      return;
    }
    list.innerHTML = ui.results.map(function (r, i) {
      var langBadge = (ui.allLangs || r.lang !== GT.learn) ? '<span class="tag outline cmd-lang">' + esc(r.lang.toUpperCase()) + '</span>' : '';
      return '<div class="cmd-row' + (i === ui.sel ? ' active' : '') + '" role="option" aria-selected="' + (i === ui.sel) + '" data-cmd="go" data-idx="' + i + '">' +
        '<div class="cmd-row-main">' +
          '<div class="cmd-row-top"><span class="cmd-title" lang="' + esc(r.lang) + '">' + esc(r.title) + '</span>' + langBadge + '<span class="tag dim cmd-kind">' + esc(r.badge) + '</span></div>' +
          (r.sub ? '<div class="cmd-sub" lang="' + esc(GT.know) + '">' + esc(r.sub) + '</div>' : '') +
        '</div>' +
        (r.speak ? '<button type="button" class="speak xs" data-cmd="speak" data-idx="' + i + '" aria-label="Pronounce" title="Pronounce">🔊</button>' : '') +
      '</div>';
    }).join('');
  }

  function activate(idx) {
    var r = ui.results[idx];
    if (!r) return;
    close();
    if (r.lang && r.lang !== GT.learn && GT.setLanguages) {
      GT.setLanguages('learn', r.lang, r.href);
    } else {
      location.hash = r.href;
    }
  }

  function open(initialQuery) {
    var scrim = ensureDOM();
    if (!scrim) return;
    ui.opener = document.activeElement;
    ui.open = true;
    if (typeof initialQuery === 'string') ui.q = initialQuery;
    scrim.hidden = false;
    var sbtn = document.getElementById('searchBtn');
    if (sbtn) sbtn.classList.add('active');
    var inp = document.getElementById('cmdInput');
    if (inp) { inp.value = ui.q; inp.focus(); inp.select(); }
    var chk = document.getElementById('cmdAllLangs');
    if (chk) chk.checked = ui.allLangs;
    renderList();
  }

  function close() {
    var scrim = document.getElementById('cmdScrim');
    if (scrim) scrim.hidden = true;
    ui.open = false;
    var sbtn = document.getElementById('searchBtn');
    if (sbtn) sbtn.classList.remove('active');
    if (ui.opener && ui.opener.isConnected && typeof ui.opener.focus === 'function') ui.opener.focus();
  }

  GT.search = { open: open, close: close, isOpen: function () { return ui.open; }, query: query };
})();
