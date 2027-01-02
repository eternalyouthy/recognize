/* Dictation of whole sentences (js/dictation.js): #/dictation[/<source>]
 *   film:<book>/<chapter>   a passage with a human recording (the pieces are the subtitles of the film, js/film.js)
 *   text:<passage id>       a long text, read by the browser voice
 * Listen, type, compare word by word. Capital letters count as a small slip, punctuation not at all; ß = ss, ä = ae.
 * Not to be confused with the Studio mode "Dictation", where one word is missing.
 * The place in every source and the speed are stored in etrnl.dictation.v1. */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});
  var KEY = 'etrnl.dictation.v1', MIN = 3, MAX = 16;   // words in a piece
  var D = null;   // { src, name, list: [{ t, tr, who, sample }], i, result, hint, right, all }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function prefs() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }  }
  function save(k, v) { var p = prefs(); p[k] = v; try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function place(src, i) { var at = prefs().at || {}; if (i == null) return at[src] || 0; at[src] = i; save('at', at); }

  /* ---------------- comparing ---------------- */
  /** Written words without the punctuation around them. */
  function words(s) { return String(s).replace(/\u0301/g, '').split(/[\s–—]+/).map(function (w) { return w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''); }).filter(Boolean); }
  function plain(w) { return w.replace(/[’‘ʼ]/g, "'").replace(/ß/g, 'ss').replace(/ё/g, 'е').replace(/Ё/g, 'Е'); }
  function wide(w) { return plain(w).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue'); }
  function distance(a, b) {
    var row = [], i, j, left, up;
    for (j = 0; j <= b.length; j++) row[j] = j;
    for (i = 1; i <= a.length; i++) for (left = row[0], row[0] = i, j = 1; j <= b.length; j++) {
      up = row[j];
      row[j] = Math.min(up + 1, row[j - 1] + 1, left + (a[i - 1] === b[j - 1] ? 0 : 1));
      left = up;
    }
    return row[b.length];
  }
  /** ok | case (only the capital letter) | near (a slip of the pen) | wrong */
  function same(want, got) {
    var a = wide(want), b = wide(got);
    if (a === b) return want[0].toLowerCase() === want[0] === (got[0].toLowerCase() === got[0]) ? 'ok' : 'case';
    return distance(a, b) <= (a.length > 7 ? 2 : a.length > 3 ? 1 : 0) ? 'near' : 'wrong';
  }
  var COST = { ok: 0, case: 0.1, near: 0.6, wrong: 1.4 };
  /** What was said against what was typed: [{ k: ok|case|near|wrong|missing|extra, want, got }]. */
  function compare(text, typed) {
    var a = words(text), b = words(typed), T = [], out = [], i, j;
    for (i = 0; i <= a.length; i++) for (T[i] = [], j = 0; j <= b.length; j++) {
      T[i][j] = !i ? j : !j ? i : Math.min(T[i - 1][j] + 1, T[i][j - 1] + 1, T[i - 1][j - 1] + COST[same(a[i - 1], b[j - 1])]);
    }
    for (i = a.length, j = b.length; i || j;) {
      var k = i && j ? same(a[i - 1], b[j - 1]) : null;
      if (k && Math.abs(T[i][j] - T[i - 1][j - 1] - COST[k]) < 1e-9) out.unshift({ k: k, want: a[--i], got: b[--j] });
      else if (i && Math.abs(T[i][j] - T[i - 1][j] - 1) < 1e-9) out.unshift({ k: 'missing', want: a[--i] });
      else out.unshift({ k: 'extra', got: b[--j] });
    }
    return out;
  }

  /* ---------------- sources ---------------- */
  function usable(t) { var n = words(t).length; return n >= MIN && n <= MAX && !/\d/.test(t); }
  function texts() { return GT.reading && GT.reading.longTexts ? GT.reading.longTexts() : []; }
  function filmsHere() { return GT.books ? GT.books.films().filter(function (x) { return x.b.reader; }) : []; }
  function srcOf(x) { return 'film:' + x.b.id + '/' + x.n; }
  function title(ps) { return typeof ps.title === 'object' ? ps.title[GT.learn] : ps.title; }
  function href(src) { return '#/dictation/' + encodeURIComponent(src); }

  /** Promise of { name, list }. */
  function fetchSource(src) {
    var f = filmsHere().filter(function (x) { return srcOf(x) === src; })[0];
    if (f) return GT.books.filmData(f.b, f.n).then(function (d) {
      var v = (GT.film.voices(f.b.id, f.n) || [])[0], list = [];
      if (!v) throw new Error('no recording');
      var skip = (d.film.skip || '').split(' ');   // '<sentence>.<piece>': the reader says another word than the text
      d.sentences.slice(0, d.film.to + 1).forEach(function (s, i) {
        var tr = GT.books.tr(s);
        GT.film.pieces(s.t, d.film.cuts && d.film.cuts[i]).forEach(function (p, c) {
          if (usable(p) && skip.indexOf(i + '.' + c) < 0) list.push({ t: p, tr: tr.t, trLang: tr.lang, sample: GT.film.sample(f.b.id, f.n, i, c) });
        });
      });
      return { name: f.b.title, list: list };
    });
    var ps = texts().filter(function (x) { return 'text:' + x.id === src; })[0];
    if (!ps) return Promise.reject(new Error(src));
    return Promise.resolve({ name: title(ps), list: ps.sentences.map(function (s) {
      return { t: s.t.replace(/\{\{([^|{}]+)\|[^{}]+\}\}/g, '$1').replace(/\[\[|\]\]/g, ''), tr: GT.gl(s), trLang: GT.know, who: s.speaker };
    }).filter(function (x) { return usable(x.t); }) });
  }
  function optionsHTML(cur) {
    function opt(src, name) { return '<option value="' + esc(src) + '"' + (src === cur ? ' selected' : '') + '>' + esc(name) + '</option>'; }
    var f = filmsHere(), h = f.length ? '<optgroup label="Human voice">' + f.map(function (x) { return opt(srcOf(x), x.b.title + ' · ' + x.b.level); }).join('') + '</optgroup>' : '';
    ['A2', 'B1', 'B2', 'C1'].forEach(function (l) {
      var of = texts().filter(function (x) { return x.level === l; });
      if (of.length) h += '<optgroup label="Browser voice · ' + l + '">' + of.map(function (x) { return opt('text:' + x.id, title(x)); }).join('') + '</optgroup>';
    });
    return h;
  }

  /* ---------------- page ---------------- */
  function body() { return document.getElementById('dcBody'); }
  function resultHTML(q) {
    return '<p class="dc-res" lang="' + GT.learn + '">' + D.result.map(function (r) {
      if (r.k === 'ok') return esc(r.want);
      if (r.k === 'case') return '<b class="dc-near" title="Capital letter">' + esc(r.want) + '</b>';
      if (r.k === 'extra') return '<s class="dc-bad">' + esc(r.got) + '</s>';
      if (r.k === 'missing') return '<b class="dc-miss">' + esc(r.want) + '</b>';
      return '<span class="dc-pair"><s class="dc-bad">' + esc(r.got) + '</s> <b class="' + (r.k === 'wrong' ? 'dc-miss' : 'dc-near') + '"' + (r.k === 'near' ? ' title="Spelling"' : '') + '>' + esc(r.want) + '</b></span>';
    }).join(' ') + '</p><p class="dc-full" lang="' + GT.learn + '">' + esc(q.t) + '</p><p class="dc-tr" lang="' + esc(q.trLang) + '">' + esc(q.tr) + '</p>';
  }
  function score() {
    var want = D.result.filter(function (r) { return r.k !== 'extra'; });
    return { right: want.filter(function (r) { return r.k === 'ok' || r.k === 'case'; }).length, all: want.length };
  }
  function draw() {
    var el = body(); if (!el || !D) return;
    if (D.i >= D.list.length) {
      el.innerHTML = '<p class="dc-end">' + (D.all ? D.right + ' of ' + D.all + ' words right in this round.' : 'The end.') + '</p><div class="actions-row"><button type="button" class="btn primary" data-dc="restart">Start again</button></div>';
      return;
    }
    var q = D.list[D.i], s = D.result && score();
    el.innerHTML = '<div class="dc-top"><span class="rd-meta">' + (D.i + 1) + ' / ' + D.list.length + (q.who ? ' · ' + esc(q.who) : '') + ' · ' + words(q.t).length + ' words</span></div>' +
      '<div class="dc-play"><button type="button" class="btn' + (D.result ? '' : ' primary') + '" data-dc="play">Listen</button><button type="button" class="btn" data-dc="slow">Slower</button>' +
        (D.result ? '' : '<button type="button" class="btn ghost" data-dc="hint"' + (D.hint ? ' disabled' : '') + '>First letters</button>') + '</div>' +
      (D.hint && !D.result ? '<p class="dc-hint" lang="' + GT.learn + '">' + words(q.t).map(function (w) { return esc(w[0]) + '<i>' + '·'.repeat(w.length - 1) + '</i>'; }).join(' ') + '</p>' : '') +
      (D.result
        ? '<p class="dc-score" role="status">' + (s.right === s.all && D.result.length === s.all ? 'All ' + s.all + ' words right.' : s.right + ' of ' + s.all + ' words right.') + '</p>' + resultHTML(q) +
          (GT.record ? GT.record.html(q.t, GT.learn, q.sample) : '') +
          '<div class="actions-row"><button type="button" class="btn primary" data-dc="next">' + (D.i + 1 < D.list.length ? 'Next →' : 'Finish') + '</button><button type="button" class="btn" data-dc="again">Try again</button></div>'
        : '<textarea id="dcIn" class="dc-in" rows="3" lang="' + GT.learn + '" aria-label="Type what you hear" placeholder="Type what you hear" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">' + esc(D.typed || '') + '</textarea>' +
          '<div class="actions-row"><button type="button" class="btn primary" data-dc="check">Check</button><button type="button" class="btn ghost" data-dc="next">Skip</button></div>');
  }
  function focus() { var t = document.getElementById('dcIn') || document.querySelector('#dcBody [data-dc="next"]'); if (t) t.focus({ preventScroll: true }); }
  function play(rate) {
    var q = D.list[D.i];
    if (q && GT.record) GT.record.model(q.t, GT.learn, q.sample, null, rate);
  }
  function go(i, sound) {
    D.i = i; D.result = null; D.hint = false; D.typed = '';
    place(D.src, i < D.list.length ? i : 0);
    draw();
    if (i < D.list.length) { focus(); if (sound) play(1); } else if (GT.record) GT.record.hush();
  }
  function act(a) {
    var t = document.getElementById('dcIn');
    if (t) D.typed = t.value;
    if (a === 'play' || a === 'slow') { play(a === 'slow' ? 0.72 : 1); if (t) t.focus({ preventScroll: true }); }
    else if (a === 'hint') { D.hint = true; draw(); focus(); }
    else if (a === 'next') go(D.i + 1, true);
    else if (a === 'again') { D.result = null; D.typed = ''; draw(); focus(); play(1); }
    else if (a === 'restart') { D.right = D.all = 0; go(0, true); }
    else if (a === 'check') {
      if (!words(D.typed).length) { focus(); return; }
      D.result = compare(D.list[D.i].t, D.typed);
      // A second try shows its result but does not count twice.
      if (!D.list[D.i].done) { var s = score(); D.right += s.right; D.all += s.all; D.list[D.i].done = true; }
      draw(); focus();
    }
  }

  function render(src, api) {
    var all = filmsHere().map(srcOf).concat(texts().map(function (x) { return 'text:' + x.id; }));
    if (all.indexOf(src) < 0) { var last = prefs()['last.' + GT.learn]; src = all.indexOf(last) >= 0 ? last : all[0]; }
    var head = api.crumbs('<a href="#/practice">Practice</a> · Dictation') + '<header class="page-head"><h1>Dictation</h1><p class="lead">Listen to a sentence, type it, and compare word by word. Punctuation does not count.</p></header>';
    D = null;
    if (!src) { api.page(head + '<div class="empty-state"><h3>No texts for dictation here yet</h3></div>', 'mid'); return; }
    save('last.' + GT.learn, src);
    api.page(head + '<label class="st-field dc-src"><span class="label">Text</span><select id="dcSrc">' + optionsHTML(src) + '</select></label><div class="box dc" id="dcBody"><p class="rd-meta">Loading…</p></div>' +
      '<p class="rd-hint dc-keys">Enter: check, then the next sentence. Shift + Enter: listen again.</p>', 'mid');
    var box = body();
    fetchSource(src).then(function (x) {
      if (body() !== box) return;   // another page meanwhile
      D = { src: src, list: x.list, i: 0, result: null, hint: false, typed: '', right: 0, all: 0 };
      D.i = Math.min(place(src), x.list.length - 1);
      draw();
    }).catch(function () { if (body() === box) box.innerHTML = '<p>This text did not load. Check the connection and open the page again.</p>'; });
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-dc]');
      if (b && D) act(b.dataset.dc);
    });
    document.addEventListener('change', function (e) { if (e.target && e.target.id === 'dcSrc') location.hash = href(e.target.value); });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || !D || !e.target || e.target.id !== 'dcIn' || e.isComposing) return;
      e.preventDefault();
      act(e.shiftKey ? 'play' : 'check');
    });
  }
  GT.dictation = { render: render, compare: compare, usable: usable, href: href, has: function () { return !!(filmsHere().length || texts().length); } };
})();
