/* Cross-language Compare Hubs (js/compare.js) using data/links/compare.js & data/links/families.js.
 * Routes:
 *   #/compare            Compare hub overview
 *   #/roots/compare      Parallel root families across DE / EN / RU
 *   #/compare/prefixes   Prefix & particle correspondence matrix
 *   #/false-friends      False friends reference + filter + Practice Studio launch
 *   #/tenses             Tenses & aspect across DE / EN / RU */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function stress(s) {
    return String(s || '').replace(/\+([аеиоуыэюяАЕИОУЫЭЮЯ])/g, '$1\u0301');
  }
  function lx(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return stress(obj);
    return stress(obj[GT.know] || obj.ru || obj.en || obj.de || '');
  }

  var COMPARE_TABS = [
    { id: 'compare', label: 'Overview', href: '#/compare' },
    { id: 'roots-cmp', label: 'Parallel roots', href: '#/roots/compare' },
    { id: 'prefixes', label: 'Prefix matrix', href: '#/compare/prefixes' },
    { id: 'false-friends', label: 'False friends', href: '#/false-friends' },
    { id: 'tenses', label: 'Tenses & aspect', href: '#/tenses' },
    { id: 'cases', label: 'Cases', href: '#/cases' }
  ];

  function hubTabsHTML(activeId) {
    return '<div class="cmp-tabs-wrap"><nav class="seg-tabs cmp-tabs" aria-label="Cross-language comparisons">' +
      COMPARE_TABS.map(function (t) {
        return '<a class="seg-tab' + (t.id === activeId ? ' active' : '') + '" href="' + t.href + '">' + esc(t.label) + '</a>';
      }).join('') +
    '</nav></div>';
  }

  function jumpChipHTML(lang, href, text) {
    var L = (GT.LANGS && GT.LANGS[lang]) || { short: lang.toUpperCase() };
    return '<a class="cmp-chip" href="' + esc(href) + '" data-cmp-lang="' + esc(lang) + '" data-cmp-href="' + esc(href) + '" title="Open in ' + esc(L.name || lang) + '">' +
      '<span class="tag outline">' + esc(L.short) + '</span> ' +
      '<span lang="' + esc(lang) + '">' + esc(stress(text)) + '</span>' +
    '</a>';
  }

  function cellLinkHTML(lang, entry) {
    if (!entry) return '<span class="mono-muted">—</span>';
    var id = entry[0], txt = stress(entry[1]);
    var href = '#/item/' + encodeURIComponent(id);
    return '<a class="cmp-cell-link" href="' + href + '" data-cmp-lang="' + esc(lang) + '" data-cmp-href="' + href + '" lang="' + esc(lang) + '">' + esc(txt) + '</a>';
  }

  function renderHub(api) {
    var cards = [
      { href: '#/roots/compare', tag: 'Roots', title: 'Parallel root families', desc: 'Compare nehmen ↔ take ↔ брать, legen/stellen ↔ put ↔ класть/ставить, schreiben ↔ писать side by side.' },
      { href: '#/compare/prefixes', tag: 'Prefixes', title: 'Prefix & particle matrix', desc: 'See how aus- / out / вы-, über- / over / пере-, ein- / in / в- map across all three languages.' },
      { href: '#/false-friends', tag: 'Traps', title: 'False friends reference', desc: '100 deceptive look-alikes (bekommen ≠ become, фамилия ≠ Familie, актуальный ≠ actual) with examples & trainer.' },
      { href: '#/tenses', tag: 'Grammar', title: 'Tenses & aspect across 3 languages', desc: 'How German Perfekt/Präteritum, English Past/Present Perfect and Russian НСВ/СВ divide past & duration.' },
      { href: '#/cases', tag: 'Cases', title: 'Cases across your languages', desc: 'Nominative, Accusative, Dative, Genitive, Instrumental & Prepositional compared.' }
    ];
    var h = api.crumbs('Language · Compare') +
      '<header class="page-head"><h1>Cross-Language Hub</h1>' +
      '<p class="lead">Compare word families, prefixes, false friends, cases and tense systems across German, English and Russian.</p></header>' +
      hubTabsHTML('compare') +
      '<div class="grid">' +
      cards.map(function (c, i) {
        return '<a class="tile" href="' + c.href + '"><div class="tile-top"><span>0' + (i + 1) + '</span><span class="ct">' + esc(c.tag) + '</span></div>' +
          '<h4>' + esc(c.title) + '</h4><p>' + esc(c.desc) + '</p></a>';
      }).join('') +
      '</div>';
    api.page(h, 'mid');
  }

  function renderRootsCompare(api) {
    var list = GT.ROOT_COMPARE || [];
    var h = api.crumbs('<a href="#/compare">Compare</a> · Parallel root families') +
      '<header class="page-head"><span class="eyebrow">Compare · Word families</span><h1>Parallel Root Families</h1>' +
      '<p class="lead">Where German, English and Russian share the exact same metaphor — and where they split it differently. Click any word or root to open it.</p></header>' +
      hubTabsHTML('roots-cmp');

    list.forEach(function (fam) {
      var rootChips = ['de', 'en', 'ru'].filter(function (l) { return fam.roots && fam.roots[l]; }).map(function (l) {
        return jumpChipHTML(l, '#/roots/' + encodeURIComponent(fam.roots[l]), fam.roots[l].replace(/^vf-/, ''));
      }).join('');
      var rows = fam.rows.map(function (r) {
        return '<tr>' +
          '<td>' + cellLinkHTML('de', r.de) + '</td>' +
          '<td>' + cellLinkHTML('en', r.en) + '</td>' +
          '<td>' + cellLinkHTML('ru', r.ru) + '</td>' +
          '<td class="mono-muted" lang="' + esc(GT.know) + '">' + esc(lx(r.gloss)) + '</td>' +
        '</tr>';
      }).join('');
      h += '<section class="box cmp-card">' +
        '<div class="box-head" style="flex-wrap:wrap;gap:10px"><h3 class="cmp-title" lang="' + esc(GT.know) + '">' + esc(lx(fam.title)) + '</h3>' +
        '<div class="cmp-chips">' + rootChips + '</div></div>' +
        '<p class="note muted" lang="' + esc(GT.know) + '" style="margin-bottom:14px">' + esc(lx(fam.note)) + '</p>' +
        '<div class="table-wrap"><table><thead><tr><th>DE</th><th>EN</th><th>RU</th><th>Meaning</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '</section>';
    });
    api.page(h, 'mid');
  }

  function renderPrefixesMatrix(api) {
    var rows = (GT.PREFIX_MATRIX || []).map(function (m) {
      var ex = m.ex || {};
      return '<tr>' +
        '<td><strong class="de" lang="de">' + esc(m.de) + '</strong><br><span class="cmp-sub">' + cellLinkHTML('de', ex.de) + '</span></td>' +
        '<td><strong class="de" lang="en">' + esc(m.en) + '</strong><br><span class="cmp-sub">' + cellLinkHTML('en', ex.en) + '</span></td>' +
        '<td><strong class="de" lang="ru">' + esc(m.ru) + '</strong><br><span class="cmp-sub">' + cellLinkHTML('ru', ex.ru) + '</span></td>' +
        '<td lang="' + esc(GT.know) + '">' + esc(lx(m.vector)) + '</td>' +
      '</tr>';
    }).join('');
    var h = api.crumbs('<a href="#/compare">Compare</a> · Prefix &amp; particle matrix') +
      '<header class="page-head"><span class="eyebrow">Compare · Spatial &amp; directional logic</span><h1>Prefix &amp; Particle Matrix</h1>' +
      '<p class="lead">German verb prefixes, English phrasal particles and Russian prefixes encode the same physical directions. Learn the spatial vector once, recognise it in all three languages.</p></header>' +
      hubTabsHTML('prefixes') +
      '<div class="table-wrap"><table><thead><tr><th>German</th><th>English</th><th>Russian</th><th>Core spatial vector</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    api.page(h, 'mid');
  }

  var ffFilter = 'all';
  function renderFalseFriends(api, params) {
    if (params && params.pair) ffFilter = params.pair;
    var all = GT.FALSE_FRIENDS || [];
    var pairs = [['all', 'All pairs (' + all.length + ')'], ['de-en', 'DE ↔ EN'], ['de-ru', 'DE ↔ RU'], ['ru-en', 'RU ↔ EN']];
    var list = all.filter(function (f) {
      if (ffFilter === 'all') return true;
      var k = f.pair.slice().sort().join('-');
      return k === ffFilter || f.pair.join('-') === ffFilter;
    });
    var h = api.crumbs('<a href="#/compare">Compare</a> · False friends') +
      '<header class="page-head"><span class="eyebrow">Compare · Interference traps</span><h1>False Friends</h1>' +
      '<p class="lead">Words that look or sound identical across German, English and Russian — but mean something completely different.</p></header>' +
      hubTabsHTML('false-friends') +
      '<div class="ff-bar">' +
        '<div class="seg-tabs ff-filter" role="group" aria-label="Language pair">' +
        pairs.map(function (p) {
          return '<button type="button" class="seg-tab' + (ffFilter === p[0] ? ' active' : '') + '" data-ff-pair="' + p[0] + '" aria-pressed="' + (ffFilter === p[0]) + '">' + esc(p[1]) + '</button>';
        }).join('') +
        '</div>' +
        '<a class="btn primary ff-train" href="#/practice?kind=falsefriends">Train False Friends →</a>' +
      '</div>' +
      '<div class="ff-grid">' +
      list.map(function (f) {
        var l1 = f.pair[0], l2 = f.pair[1];
        var side = function (lang, id, word) {
          var L = (GT.LANGS && GT.LANGS[lang]) || {};
          var inner = '<span class="ff-lang">' + esc(L.short || lang.toUpperCase()) + '</span><span class="ff-word" lang="' + esc(lang) + '">' + esc(stress(word)) + '</span>';
          if (!id) return '<span class="ff-side">' + inner + '</span>';
          var href = '#/item/' + encodeURIComponent(id);
          return '<a class="ff-side" href="' + esc(href) + '" data-cmp-lang="' + esc(lang) + '" data-cmp-href="' + esc(href) + '" title="Open in ' + esc(L.name || lang) + '">' + inner + '</a>';
        };
        var exHTML = function (ex, lang) {   // no translation line when the example is already in the known language
          if (!ex) return '';
          var tr = lang === GT.know ? '' : lx(ex);
          return '<div class="ff-ex"><p class="ex-de" lang="' + esc(lang) + '">' + esc(stress(ex.t)) + '</p>' +
            (tr ? '<p class="ex-tr" lang="' + esc(GT.know) + '">' + esc(tr) + '</p>' : '') + '</div>';
        };
        return '<article class="box ff-card">' +
          '<div class="ff-vs">' + side(l1, f.id1, f.w1) + side(l2, f.id2, f.w2) + '<span class="ff-neq" aria-label="not equal to">≠</span></div>' +
          '<dl class="ff-rows">' +
            '<dt class="ff-k ok">Means</dt><dd lang="' + esc(GT.know) + '">' + esc(lx(f.meaning1)) + '</dd>' +
            '<dt class="ff-k bad">Trap</dt><dd lang="' + esc(GT.know) + '">' + esc(lx(f.trap)) + '</dd>' +
          '</dl>' +
          exHTML(f.ex1, l1) + exHTML(f.ex2, l2) +
          (f.note ? '<p class="ff-note" lang="' + esc(GT.know) + '">' + esc(lx(f.note)) + '</p>' : '') +
        '</article>';
      }).join('') +
      '</div>';
    api.page(h, 'mid');
  }

  function renderTenses(api) {
    var list = GT.TENSE_COMPARE || [];
    var h = api.crumbs('<a href="#/compare">Compare</a> · Tenses &amp; aspect') +
      '<header class="page-head"><span class="eyebrow">Compare · Verb systems</span><h1>Tenses &amp; Aspect Across 3 Languages</h1>' +
      '<p class="lead">Why German, English and Russian slice time, completion and ongoing duration differently — and the main traps to watch out for.</p></header>' +
      hubTabsHTML('tenses');

    list.forEach(function (t) {
      h += '<section class="box cmp-card">' +
        '<h3 class="cmp-title" lang="' + esc(GT.know) + '">' + esc(lx(t.title)) + '</h3>' +
        '<div class="table-wrap" style="margin:14px 0"><table><thead><tr><th>German</th><th>English</th><th>Russian</th></tr></thead>' +
        '<tbody><tr><td lang="de">' + esc(t.de) + '</td><td lang="en">' + esc(t.en) + '</td><td lang="ru">' + esc(stress(t.ru)) + '</td></tr></tbody></table></div>' +
        '<div class="pitfall" style="margin:0"><p lang="' + esc(GT.know) + '">' + esc(lx(t.trap)) + '</p></div>' +
      '</section>';
    });
    api.page(h, 'mid');
  }

  function grammarLinksHTML(grammarId) {
    var links = GT.GRAMMAR_LINKS || [];
    var hit = links.find(function (g) { return g[GT.learn] === grammarId; });
    if (!hit) return '';
    var chips = ['de', 'en', 'ru'].filter(function (l) { return l !== GT.learn && hit[l]; }).map(function (l) {
      var href = '#/grammar/' + encodeURIComponent(hit[l]);
      var L = (GT.LANGS && GT.LANGS[l]) || { short: l.toUpperCase(), name: l };
      return '<a class="chip chip-link" href="' + href + '" data-cmp-lang="' + esc(l) + '" data-cmp-href="' + href + '">' +
        '<span class="tag outline">' + esc(L.short) + '</span> ' + esc(lx(hit.label)) + ' →</a>';
    }).join('');
    if (!chips) return '';
    return '<div class="box xlinks" style="margin-top:24px"><span class="label">In other languages</span><div class="fam">' + chips + '</div></div>';
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('click', function (e) {
      var j = e.target.closest && e.target.closest('[data-cmp-lang]');
      if (j) {
        var lang = j.dataset.cmpLang, href = j.dataset.cmpHref;
        if (lang && lang !== GT.learn && GT.setLanguages) {
          e.preventDefault();
          GT.setLanguages('learn', lang, href);
        }
        return;
      }
      var ff = e.target.closest && e.target.closest('[data-ff-pair]');
      if (ff && GT.compare && GT.compare._lastApi) {
        ffFilter = ff.dataset.ffPair;
        renderFalseFriends(GT.compare._lastApi);
      }
    });
  }

  GT.compare = {
    TABS: COMPARE_TABS,
    hubTabsHTML: hubTabsHTML,
    grammarLinksHTML: grammarLinksHTML,
    renderHub: function (api) { this._lastApi = api; renderHub(api); },
    renderRootsCompare: function (api) { this._lastApi = api; renderRootsCompare(api); },
    renderPrefixesMatrix: function (api) { this._lastApi = api; renderPrefixesMatrix(api); },
    renderFalseFriends: function (api, p) { this._lastApi = api; renderFalseFriends(api, p); },
    renderTenses: function (api) { this._lastApi = api; renderTenses(api); }
  };
})();
