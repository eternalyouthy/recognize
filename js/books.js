/* Books: whole chapters to read, sentence by sentence (js/books.js).
 *   #/read/books/<book id>[/<chapter>]   the reader; the books are listed on #/read
 * A click on a sentence opens its translation and what the hard words mean IN THIS SENTENCE.
 * Chapters are separate files (data/books/<id>/<n>.js), loaded only when opened and never part of a language pack:
 * the service worker keeps opened chapters for offline use. The bookmark is stored in etrnl.books.v1. */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});
  var KEY = 'etrnl.books.v1';

  /* chapters: names of the chapters that exist here; total: chapters of the whole book; films: chapters with a film (js/film.js). */
  GT.BOOKS = [
    { id: 'verwandlung', lang: 'de', title: 'Die Verwandlung', author: 'Franz Kafka', year: 1915, level: 'C1', chapters: ['I', 'II', 'III'], total: 3, minutes: [35, 35, 35], films: { 1: 'the opening scene' },
      about: 'Gregor Samsa wakes up one morning as an enormous insect, and his first worry is that he has missed his train.',
      note: 'Original spelling of 1915: daß, muß, Schloß = today dass, muss, Schloss.' },
    { id: 'happy-prince', lang: 'en', title: 'The Happy Prince', author: 'Oscar Wilde', year: 1888, level: 'B2', chapters: ['I'], total: 1, minutes: [18],
      about: 'A golden statue sees the misery of its city and asks a swallow on its way to Egypt for help. A complete short tale.',
      note: 'Spelling of the original edition: to-night, to-morrow, some one.' }
  ];
  var chapters = {};   // '<id>/<n>' -> { sentences }
  var loading = {};
  GT.registerChapter = function (id, n, data) { chapters[id + '/' + n] = data; };

  var st = { book: null, n: 1, open: -1, drawn: 0 };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function data() { return st.book && chapters[st.book.id + '/' + st.n]; }
  function list() { return GT.BOOKS.filter(function (b) { return b.lang === GT.learn; }); }
  function href(b, n) { return '#/read/books/' + b.id + (n ? '/' + n : ''); }
  /** Translation in the known language, else English: { t, lang }. */
  function tr(o) { return o[GT.know] ? { t: o[GT.know], lang: GT.know } : { t: o.en || '', lang: 'en' }; }

  function marks() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function mark(b) { return marks()[b.id] || null; }
  function saveMark(i) {
    var d = data(); if (!d) return;
    var all = marks();
    all[st.book.id] = { ch: st.n, s: i, of: d.sentences.length };
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch (e) {}
  }

  /** Load a chapter once; a failed download can be tried again. */
  function load(b, n) {
    var k = b.id + '/' + n;
    if (chapters[k]) return Promise.resolve(chapters[k]);
    return loading[k] || (loading[k] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'data/books/' + k + '.js';
      s.onload = function () { delete loading[k]; if (chapters[k]) resolve(chapters[k]); else reject(new Error(k)); };
      s.onerror = function () { delete loading[k]; s.remove(); reject(new Error(k)); };
      document.body.appendChild(s);
    }));
  }

  /* ---------------- list on #/read ---------------- */
  function indexHTML() {
    var books = list();
    if (!books.length) return '';
    return '<h3 class="section-title">Books</h3><div class="grid">' + books.map(function (b) {
      var m = mark(b), pct = m && m.of ? Math.round((m.s + 1) / m.of * 100) : 0;
      return '<a class="tile bk-tile" href="' + href(b, m && m.ch) + '"><div class="tile-top"><span>' + esc(b.level) + '</span><span class="ct">Book</span></div>' +
        '<h4 lang="' + b.lang + '">' + esc(b.title) + '</h4><p>' + esc(b.author) + '</p>' +
        '<p class="rd-meta">' + (m ? 'Continue' + (b.total > 1 ? ' · chapter ' + b.chapters[m.ch - 1] : '') + ' · ' + pct + '%' : b.total === 1 ? 'Complete tale' : b.chapters.length === b.total ? b.total + ' chapters, complete' : 'Chapter ' + b.chapters.join(', ') + ' of ' + b.total) + '</p></a>';
    }).join('') + '</div>';
  }

  /* ---------------- reader ---------------- */
  /** Text cut into its parts (cuts: [[start, part number]…]) with the explained words (hits) marked inside them. */
  function piecesHTML(t, cuts, hits) {
    return (cuts || [[0, null]]).map(function (c, ci, all) {
      var end = all[ci + 1] ? all[ci + 1][0] : t.length, stop = c[0] + t.slice(c[0], end).replace(/\s+$/, '').length, at = c[0], out = '';
      (hits || []).forEach(function (h) {
        var a = Math.max(h.at, c[0]), b = Math.min(h.end, stop);
        if (a >= b) return;
        out += esc(t.slice(at, a)) + '<span class="bk-w" data-w="' + h.i + '" style="--i:' + h.i + '">' + esc(t.slice(a, b)) + '</span>';
        at = b;
      });
      out += esc(t.slice(at, stop));
      return (c[1] == null ? out : '<span class="bk-c" data-c="' + c[1] + '">' + out + '</span>') + esc(t.slice(stop, end));
    }).join('');
  }
  /** Parts of the translation shown now; null when this language has none. */
  function partsFor(s) { return s.parts && s.parts[tr(s).lang] ? s.parts : null; }
  /** The sentence; when open, its explained words and its parts are marked. */
  function sentHTML(s, open) {
    if (!open) return esc(s.t);
    var hits = [], p = partsFor(s);
    (s.words || []).forEach(function (w, i) {
      var from = 0, at;
      while ((at = s.t.indexOf(w.w, from)) >= 0) {
        var end = at + w.w.length, letter = /\p{L}/u;
        var whole = !letter.test(s.t.charAt(at - 1)) && !letter.test(s.t.charAt(end));
        if (whole && !hits.some(function (h) { return at < h.end && end > h.at; })) { hits.push({ at: at, end: end, i: i }); return; }
        from = at + 1;
      }
    });
    hits.sort(function (a, b) { return a.at - b.at; });
    return piecesHTML(s.t, p && p.t, hits);
  }
  /** Light up one part in the sentence and in its translation; null: none. */
  function lightPart(k) {
    document.querySelectorAll('.bk-s.open .bk-c, .flm-s .bk-c, .bk-tr .bk-c').forEach(function (x) { x.classList.toggle('lit', x.dataset.c === k); });
  }

  var heads = null, headsOf = null;
  /** Card with exactly this headword ("der Umfang", "sich nähern"), if the pack has one. */
  function cardFor(base) {
    if (headsOf !== GT.byId) {
      heads = Object.create(null); headsOf = GT.byId;
      Object.keys(GT.byId || {}).forEach(function (id) {
        var it = GT.byId[id];
        if (!it || !it.t || it.type === 'drill') return;
        var k = ((it.article ? it.article + ' ' : '') + it.t).toLowerCase();
        if (!heads[k]) heads[k] = id;
      });
    }
    return heads[base.toLowerCase()] || null;
  }

  /** Translation and hard words of a sentence; the pause of a film shows the same. */
  function explainHTML(s) {
    var t = tr(s);
    return '<p class="bk-tr" lang="' + t.lang + '">' + piecesHTML(t.t, s.parts && s.parts[t.lang]) + '</p>' +
      (s.words ? '<ul class="bk-words">' + s.words.map(function (w, wi) {
        var g = tr(w), id = cardFor(w.b);
        return '<li data-w="' + wi + '" style="--i:' + wi + '"><b lang="' + st.book.lang + '">' + esc(w.b) + '</b> <span lang="' + g.lang + '">' + esc(g.t) + '</span>' +
          (id ? ' <button type="button" class="bk-more" data-bk="card" data-id="' + esc(id) + '" aria-expanded="false" aria-label="Card: ' + esc(w.b) + '">Card</button>' : '') + '</li>';
      }).join('') + '</ul>' : '');
  }
  function panelHTML(s, i) {
    return '<div class="bk-clip"><div class="bk-in">' + explainHTML(s) +
      '<div class="bk-acts"><button type="button" class="btn small" data-bk="say">Listen</button>' +
      (i + 1 < data().sentences.length ? '<button type="button" class="btn small" data-bk="next">Next sentence →</button>' : '') +
      '<button type="button" class="btn ghost small" data-bk="close">Close</button></div></div></div>';
  }

  function plain(s) { return String(s || '').replace(/\[\[|\]\]/g, '').replace(/\[([^\[\]]+?)\]/g, '…'); }
  /** The card itself, opened under the word: the reader stays on the page. */
  function cardHTML(id) {
    var it = GT.byId[id], S = GT.store, inDeck = !!(S && S.hasAnyCard && S.hasAnyCard(id));
    return '<div class="bk-clip"><div class="bk-ci"><p class="bk-cm" lang="' + esc(GT.know) + '">' + esc(plain(GT.gl(it))) + '</p>' +
      (it.gov ? '<p class="bk-gov">' + esc(GT.lx(it, 'gov')) + '</p>' : '') +
      (it.examples || []).slice(0, 2).map(function (ex) {
        return '<p class="bk-ex"><span lang="' + st.book.lang + '">' + esc(plain(ex.t)) + '</span><small lang="' + esc(GT.know) + '">' + esc(plain(GT.gl(ex))) + '</small></p>';
      }).join('') +
      '<div class="bk-acts">' + (inDeck ? '<span class="tag outline">In deck</span>' : '<button type="button" class="btn small" data-bk="add" data-id="' + esc(id) + '">+ Review</button>') +
      '<a class="btn ghost small" href="#/item/' + encodeURIComponent(id) + '">Full card →</a></div></div></div>';
  }
  function toggleCard(btn) {
    var li = btn.closest('li'), box = li.querySelector('.bk-card:not(.off)');
    btn.setAttribute('aria-expanded', String(!box));
    if (box) { box.classList.add('off'); box.classList.remove('on'); setTimeout(function () { box.remove(); }, 260); return; }
    box = document.createElement('div');
    box.className = 'bk-card';
    box.innerHTML = cardHTML(btn.dataset.id);
    li.appendChild(box);
    void box.offsetHeight;
    box.classList.add('on');
  }
  function addCard(btn) {
    var S = GT.store, id = btn.dataset.id;
    if (!S || !S.addItemToReview) return;
    var had = S.hasAnyCard(id);
    S.addItemToReview(id, GT.now ? GT.now() : Date.now());
    if (!had && S.logActivity) S.logActivity('learned');
    if (GT.toast) GT.toast('Added to Review');
    var tag = document.createElement('span');
    tag.className = 'tag outline'; tag.textContent = 'In deck'; tag.tabIndex = -1;
    btn.replaceWith(tag);
    tag.focus({ preventScroll: true });
  }

  function textHTML(d) {
    var h = '', b = st.book;
    d.sentences.forEach(function (s, i) {
      if (s.para || !i) h += (i ? '</div>' : '') + '<div class="bk-p">';
      h += '<span class="bk-s" role="button" tabindex="0" aria-expanded="false" data-s="' + i + '">' + sentHTML(s) + '</span> ';
    });
    return '<div class="bk-text" id="bkText" lang="' + b.lang + '">' + h + '</div></div>';
  }

  function el(i) { return document.querySelector('.bk-s[data-s="' + i + '"]'); }
  function hush() { if (GT.film && GT.film.playing()) return; try { if (self.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} }

  function close(animate) {
    var i = st.open, s = el(i), panel = document.querySelector('.bk-panel:not(.off)');
    st.open = -1;
    hush();
    if (s) { s.classList.remove('open'); s.setAttribute('aria-expanded', 'false'); s.innerHTML = sentHTML(data().sentences[i]); }
    if (!panel) return;
    if (!animate) { panel.remove(); return; }
    panel.classList.add('off');
    panel.classList.remove('on');
    setTimeout(function () { panel.remove(); }, 260);
  }
  function open(i) {
    var s = el(i), d = data();
    if (!s || !d) return;
    // Another panel further up disappears: the clicked line must stay under the finger.
    var top = s.getBoundingClientRect().top;
    if (st.open >= 0) close(false);
    st.open = i;
    s.classList.add('open');
    s.setAttribute('aria-expanded', 'true');
    s.innerHTML = sentHTML(d.sentences[i], true);
    var p = document.createElement('div');
    p.className = 'bk-panel';
    p.lang = 'en';
    p.innerHTML = panelHTML(d.sentences[i], i);
    s.after(p);
    var shift = s.getBoundingClientRect().top - top;
    if (shift) window.scrollBy({ top: shift, behavior: 'instant' });
    void p.offsetHeight;   // start from the closed state, then animate
    p.classList.add('on');
    saveMark(i);
  }
  function next() {
    var i = st.open + 1, s = el(i);
    if (!s) return;
    open(i);
    s.focus({ preventScroll: true });
    var r = s.getBoundingClientRect();
    if (r.top < 90 || r.bottom > innerHeight * 0.6) window.scrollBy({ top: r.top - innerHeight * 0.28, behavior: calm() ? 'instant' : 'smooth' });
  }
  function calm() { return !!(self.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }

  /** The film of this chapter (data/books/<id>/<n>.film.js): loaded with the page, so that the click starts it at once. */
  function loadFilm(b, n) {
    var k = b.id + '/' + n + '.film';
    if (GT.film.get(b.id, n)) return Promise.resolve();
    function get(file) {
      return new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = 'data/books/' + file + '.js';
        s.onload = resolve;
        s.onerror = function () { s.remove(); reject(new Error(file)); };
        document.body.appendChild(s);
      });
    }
    // The times of the recorded voices come first; without them the film still plays, with a browser voice.
    return loading[k] || (loading[k] = get(b.id + '/' + n + '.voices').catch(function () {}).then(function () { return get(k); })
      .then(function () { delete loading[k]; }, function (e) { delete loading[k]; throw e; }));
  }
  function playFilm() {
    var b = st.book, n = st.n, film = GT.film.get(b.id, n);
    if (!film) {
      loadFilm(b, n).then(function () { if (st.book === b && st.n === n && document.getElementById('bkText') && GT.film.get(b.id, n)) playFilm(); },
        function () { if (GT.toast) GT.toast('The film did not load. Check the connection.'); });
      return;
    }
    close(false);
    GT.film.play({ book: b, chapter: n, sentences: data().sentences, film: film, onSentence: function (i) {
      document.querySelectorAll('.bk-s.spoken').forEach(function (x) { x.classList.remove('spoken'); });
      if (st.book === b && st.n === n && el(i)) el(i).classList.add('spoken');
    }, onMini: function (i) { if (st.book === b && st.n === n) goTo(i); }, onExit: function (i, mini) {
      var s = el(i);
      if (!s || mini || st.book !== b || st.n !== n) return;   // the reader is on another page, or reading here already
      saveMark(i);
      goTo(i);
      s.focus({ preventScroll: true });
    } });
  }
  /** Bring a sentence into view and light it up for a moment. */
  function goTo(i) {
    var s = el(i);
    if (!s || !s.getBoundingClientRect) return;
    window.scrollBy({ top: s.getBoundingClientRect().top - innerHeight * 0.3, behavior: 'instant' });
    s.classList.add('here');
    setTimeout(function () { s.classList.remove('here'); }, 1800);
  }

  /** Reading progress: the line on top, and the bookmark at the first sentence in view. */
  var ticking = false;
  function onScroll() {
    if (ticking || !document.getElementById('bkText')) return;
    ticking = true;
    setTimeout(function () {
      ticking = false;
      var t = document.getElementById('bkText'), bar = document.getElementById('bkBar');
      if (!t || !data()) return;
      var r = t.getBoundingClientRect(), done = Math.min(1, Math.max(0, (innerHeight - r.top) / r.height));
      if (r.top > 0) done = 0;
      if (bar) bar.style.transform = 'scaleX(' + done + ')';
      if (done === 0 || st.open >= 0) return;
      var all = t.querySelectorAll('.bk-s'), lo = 0, hi = all.length - 1;
      while (lo < hi) { var mid = (lo + hi) >> 1; if (all[mid].getBoundingClientRect().bottom < 100) lo = mid + 1; else hi = mid; }
      saveMark(done === 1 ? all.length - 1 : lo);
    }, 120);
  }

  function render(id, api, n) {
    var b = list().filter(function (x) { return x.id === id; })[0], token = ++st.drawn;
    var crumb = api.crumbs('<a href="#/read">Texts &amp; dialogues</a>');
    hush();
    st.open = -1;
    if (!b) { st.book = null; api.page(crumb + '<div class="empty-state"><h3>This book is not here</h3><p>Books belong to one language: choose it under “I learn”.</p></div>', 'mid'); return; }
    var m = mark(b);
    n = Number(n) || (m && m.ch) || 1;
    if (!b.chapters[n - 1]) n = 1;
    st.book = b; st.n = n;
    function draw(body) {
      api.page('<div class="bk-bar" aria-hidden="true"><i id="bkBar"></i></div>' + crumb +
        '<header class="page-head rd-ph bk-head"><h1 lang="' + b.lang + '">' + esc(b.title) + '</h1><p class="rd-meta">' + esc(b.author + ' · ' + b.year + ' · ' + b.level) + '</p>' +
        '<p class="lead">' + esc(b.about) + '</p></header>' + body, 'mid');
    }
    var k = b.id + '/' + n;
    if (!chapters[k]) draw('<p class="bk-wait" role="status">Loading the chapter…</p>');
    var show = function (d) {
      if (token !== st.drawn || !/^#\/read\/books\//.test(location.hash)) return;   // the reader has left meanwhile
      var film = GT.film && b.films && b.films[n];
      if (film) loadFilm(b, n).catch(function () {});
      draw('<p class="rd-hint">Click a sentence for its translation and the hard words.' + (d.sentences[0][GT.know] ? '' : ' This book is translated into English only.') + ' ' + esc(b.note || '') + '</p>' +
        (film ? '<p class="bk-film"><button type="button" class="btn" data-bk="film">▶ Watch as a film</button> <span class="rd-meta">' + esc(b.films[n]) + ', read aloud</span></p>' : '') +
        (b.total > 1 ? '<h2 class="bk-ch">' + esc(b.chapters[n - 1]) + '</h2>' : '') + textHTML(d) +
        '<div class="bk-end">' + (b.chapters[n] ? '<a class="btn primary" href="' + href(b, n + 1) + '">Chapter ' + esc(b.chapters[n]) + ' →</a>'
          : '<p class="rd-hint">' + (b.chapters.length < b.total ? 'End of chapter ' + esc(b.chapters[n - 1]) + '. The next chapters are not here yet.' : 'The end.') + '</p>') + '</div>');
      if (GT.film && GT.film.mark) GT.film.mark();
      if (m && m.ch === n && m.s > 2) setTimeout(function () {
        if (token === st.drawn) goTo(m.s);
      }, 60);
    };
    if (chapters[k]) { show(chapters[k]); return; }
    return load(b, n).then(show, function () {
      if (token === st.drawn) draw('<div class="empty-state"><h3>The chapter did not load</h3><p>Check the connection. Chapters you have opened once also work offline.</p><button type="button" class="btn primary" data-bk="retry">Try again</button></div>');
      st.retry = function () { render(id, api, n); };
    });
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      var btn = e.target.closest('[data-bk]');
      if (btn) {
        var a = btn.dataset.bk;
        if (a === 'close') { var was = el(st.open); close(true); if (was) was.focus({ preventScroll: true }); }
        else if (a === 'next') next();
        else if (a === 'card') toggleCard(btn);
        else if (a === 'add') addCard(btn);
        else if (a === 'film' && data()) playFilm();
        else if (a === 'retry' && st.retry) st.retry();
        else if (a === 'say' && GT.film) GT.film.pause();
        if (a === 'say' && data() && GT.reading) GT.reading.speak(data().sentences[st.open].t, st.book.lang);
        return;
      }
      // Touch: a tap on a part of the translation (or of the open sentence) shows its counterpart; the mouse only has to point.
      var c = e.target.closest('.bk-tr .bk-c') || (self.matchMedia && matchMedia('(hover: none)').matches && e.target.closest('.bk-s.open .bk-c, .flm-s .bk-c'));
      if (c) { lightPart(c.dataset.c); return; }
      var s = e.target.closest('.bk-s');
      if (!s || !data()) return;
      var sel = self.getSelection && String(getSelection());
      if (sel && e.detail === 1) return;   // text is being selected, not clicked
      var i = Number(s.dataset.s);
      if (i === st.open) close(true); else open(i);
    });
    document.addEventListener('keydown', function (e) {
      if (!data() || !e.target.closest) return;
      if (e.key === 'Escape' && st.open >= 0 && document.getElementById('bkText')) { var o = el(st.open); close(true); if (o) o.focus({ preventScroll: true }); return; }
      var s = e.target.closest('.bk-s');
      if (!s || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      var i = Number(s.dataset.s);
      if (i === st.open) close(true); else open(i);
    });
    // A word in the sentence and its explanation light up together.
    document.addEventListener('mouseover', function (e) {
      if (!e.target.closest || (st.open < 0 && !document.querySelector('.flm-s'))) return;
      var c = e.target.closest('.bk-s.open .bk-c, .flm-s .bk-c, .bk-tr .bk-c');
      lightPart(c ? c.dataset.c : null);
      var w = e.target.closest('.bk-s.open [data-w], .flm-s [data-w], .bk-words [data-w]'), k = w ? w.dataset.w : null;
      document.querySelectorAll('.bk-s.open [data-w], .flm-s [data-w], .bk-words [data-w]').forEach(function (x) { x.classList.toggle('lit', x.dataset.w === k); });
    });
    if (self.addEventListener) self.addEventListener('scroll', onScroll, { passive: true });
  }

  GT.books = { list: list, render: render, indexHTML: indexHTML, load: load, tr: tr, explainHTML: explainHTML, sentHTML: function (s) { return sentHTML(s, true); } };
})();
