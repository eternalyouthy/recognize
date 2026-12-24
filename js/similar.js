/* Similar words: groups of words learners mix up (js/core.js GT.registerSimilar; data/similar_de.js, data/en/similar_en.js).
 * Routes:
 *   #/similar        all groups of the learned language
 *   #/similar/<id>   one group: what each word means, its pattern and an example, then gap sentences
 * The same gap sentences form the Practice game "Similar words" (js/app.js). Wrong answers go to My mistakes. */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var state = { id: null, picks: {}, level: 'all' }, last = null;

  function list() { return GT.similar || []; }
  function find(id) { return list().find(function (g) { return g.id === id; }) || null; }
  function name(g) { return g.words.map(function (w) { return w.t; }).join(' · '); }
  function href(g) { return '#/similar/' + encodeURIComponent(g.id); }
  function key(g, i) { return 'similar|' + g.id + '|' + i; }

  function renderList(api) {
    var all = list(), levels = ['all'].concat(['B1', 'B2', 'C1'].filter(function (l) { return all.some(function (g) { return g.level === l; }); }));
    if (levels.indexOf(state.level) < 0) state.level = 'all';
    var shown = all.filter(function (g) { return state.level === 'all' || g.level === state.level; });
    api.page(api.crumbs('<a href="#/practice">Practice</a> · Similar words') +
      '<header class="page-head"><h1>Similar words</h1><p class="lead" lang="' + GT.know + '">' + esc(GT.hint('studio.similar')) + '</p></header>' +
      '<div class="ff-bar"><div class="seg-tabs" role="group" aria-label="Level">' + levels.map(function (l) {
        return '<button type="button" class="seg-tab' + (state.level === l ? ' active' : '') + '" data-sim-level="' + l + '" aria-pressed="' + (state.level === l) + '">' + (l === 'all' ? 'All' : l) + '</button>';
      }).join('') + '</div><a class="btn primary" href="#/practice?kind=similar">Practise all →</a></div>' +
      '<div class="rd-links sim-list">' + shown.map(function (g) {
        return '<a class="rd-link" href="' + href(g) + '"><span class="rd-meta">' + g.level + '</span><b lang="' + GT.learn + '">' + esc(name(g)) + '</b></a>';
      }).join('') + '</div>', 'mid');
  }

  function renderGroup(api, g) {
    if (state.id !== g.id) { state.id = g.id; state.picks = {}; }
    var K = ' lang="' + GT.know + '"', L = ' lang="' + GT.learn + '"', right = 0, done = Object.keys(state.picks).length, all = list(), at = all.indexOf(g);
    var h = api.crumbs('<a href="#/similar">Similar words</a> · ' + g.level) +
      '<header class="page-head"><h1' + L + '>' + esc(name(g)) + '</h1></header>' +
      '<div class="sim-words">' + g.words.map(function (w) {
        var hw = w.id && GT.byId[w.id] ? '<a href="#/item/' + encodeURIComponent(w.id) + '"' + L + '>' + esc(w.t) + '</a>' : '<span' + L + '>' + esc(w.t) + '</span>';
        return '<section class="sim-word"><h2>' + hw + '</h2><p class="gov"' + L + '>' + esc(w.pat) + '</p><p class="sim-d"' + K + '>' + esc(GT.gl(w)) + '</p>' +
          '<div class="ex"><div class="grow"><p class="ex-de"' + L + '>' + esc(w.ex.t) + '</p><p class="ex-tr"' + K + '>' + esc(GT.gl(w.ex)) + '</p></div>' + api.speak(w.ex.t) + '</div></section>';
      }).join('') + '</div>' +
      '<section class="rd-qs"><h3 class="section-title">Which word fits?</h3><ol class="rd-qlist">' + g.gaps.map(function (q, qi) {
        var pick = state.picks[qi], answered = pick != null;
        if (answered && pick === q.answer) right++;
        return '<li class="rd-q" data-sim-q="' + qi + '" tabindex="-1"><p class="rd-qt"' + L + '>' + (answered ? esc(q.t).replace('____', '<b>' + esc(q.options[q.answer]) + '</b>') : esc(q.t).replace('____', '<span class="blank">____</span>')) + '</p>' +
          '<p class="ex-tr"' + K + '>' + esc(GT.gl(q)) + '</p><div class="options">' + q.options.map(function (o, oi) {
            var cls = !answered ? '' : oi === q.answer ? ' ok' : oi === pick ? ' bad' : '';
            return '<button type="button" class="opt' + cls + '" data-sim-q="' + qi + '" data-sim-o="' + oi + '"' + (answered ? ' disabled' : '') + L + '>' + esc(o) + '</button>';
          }).join('') + '</div></li>';
      }).join('') + '</ol>' + (done ? '<p class="rd-score" role="status">' + right + ' of ' + g.gaps.length + ' correct' + (done < g.gaps.length ? ' so far' : '') + ' <button type="button" class="btn ghost small" data-sim-reset>Try again</button></p>' : '') + '</section>' +
      '<nav class="item-pager" aria-label="Groups">' + (at > 0 ? '<a class="btn ghost" href="' + href(all[at - 1]) + '" rel="prev">← Prev</a>' : '<span></span>') +
      (at < all.length - 1 ? '<a class="btn outline" href="' + href(all[at + 1]) + '" rel="next">Next →</a>' : '<span></span>') + '</nav>';
    api.page(h, 'mid');
  }

  function render(id, api) {
    last = { id: id, api: api };
    if (!list().length) { location.replace('#/practice'); return; }
    var g = id && find(id);
    if (g) renderGroup(api, g); else renderList(api);
  }

  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest && e.target.closest('[data-sim-o], [data-sim-reset], [data-sim-level]');
      if (!el || !last) return;
      var y = window.scrollY, d = el.dataset;
      if (d.simLevel) state.level = d.simLevel;
      else if (d.simO != null) {
        var g = find(state.id), qi = Number(d.simQ), o = Number(d.simO);
        if (!g || state.picks[qi] != null) return;
        state.picks[qi] = o;
        GT.store.noteAnswer(key(g, qi), o === g.gaps[qi].answer);
      } else state.picks = {};
      render(last.id, last.api);
      window.scrollTo(0, y);
      var f = d.simO != null ? document.querySelector('li[data-sim-q="' + d.simQ + '"]') : d.simLevel ? document.querySelector('[data-sim-level="' + d.simLevel + '"]') : document.querySelector('li[data-sim-q="0"]');
      if (f && f.focus) f.focus({ preventScroll: true });
    });
  }

  GT.similarWords = {
    render: render, find: find, name: name, href: href, key: key,
    /** Groups a card belongs to (link on the card). */
    forItem: function (id) { return list().filter(function (g) { return g.words.some(function (w) { return w.id === id; }); }); }
  };
})();
