/* Data validator for any language pack. Runs after a pack loads; results appear in Settings → Data
 * and in the console as GT.pack.validation. Checks mirror the authoring rules in README.md. */
(function () {
  'use strict';
  function has(v) { return v != null && v !== '' && !(typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length); }
  /** Text of a collocation around its missing word: [before, after]; any other length = the word is not there exactly once. */
  GT.collocSplit = function (text, gap) {
    var L = 'A-Za-zÄÖÜäöüßéèêàçñ-', esc = String(gap).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return (' ' + text + ' ').split(new RegExp('(?:^|[^' + L + '])' + esc + '(?![' + L + '])')).map(function (s) { return s.trim(); });
  };
  /** Languages that must be complete. An added known language may have gaps: it has a fallback. */
  function builtIn(lang) { return Object.keys(GT.LANGS).filter(function (l) { return l !== lang && !GT.LANGS[l].fallback; }); }
  GT.validatePack = function (p) {
    var errs = [], cfg = p.config, base = cfg.baseKnown || 'ru', lang = p.lang;
    function e(id, msg) { errs.push(id + ': ' + msg); }
    Object.keys(p.byId).forEach(function (id) {
      var it = p.byId[id];
      if (it.type === 'drill') {
        if (it.kind === 'choice' && !(it.options && it.options[it.answer] != null)) e(id, 'choice drill answer out of range');
        if (it.kind === 'gap' && !has(it.answer)) e(id, 'gap drill without answer');
        return;
      }
      if (!has(it.t)) e(id, 'missing target text');
      if (!has(it[base])) e(id, 'missing ' + base + ' meaning');
      if (lang === 'de' && it.pos === 'noun' && !it.article) e(id, 'noun without article');
      if (lang === 'ru' && it.pos === 'noun' && !it.gender) e(id, 'noun without gender');
      if (lang !== 'en' && it.pos === 'verb' && !it.forms) e(id, 'verb without forms');
      (it.examples || []).forEach(function (x, i) {
        if (!/\[\[.+?\]\]/.test(x.t || '')) e(id, 'example ' + i + ' without [[target]]');
        if (!has(x[base])) e(id, 'example ' + i + ' without ' + base + ' translation');
      });
      if (it.colloc) {
        var seenC = {};
        if (!Array.isArray(it.colloc) || it.colloc.length < 2 || it.colloc.length > 6) e(id, 'colloc needs 2–6 entries');
        else it.colloc.forEach(function (c, i) {
          var ct = String(c.t || '');
          if (!has(ct) || /\[\[|\]\]/.test(ct)) e(id, 'colloc ' + i + ' needs plain target text');
          if (seenC[ct.toLowerCase()]) e(id, 'colloc ' + i + ' repeated');
          seenC[ct.toLowerCase()] = 1;
          builtIn(lang).forEach(function (l) {
            if (!has(c[l])) e(id, 'colloc ' + i + ' without ' + l + ' translation');
            else if (l !== 'ru' && /[а-яё]/i.test(c[l])) e(id, 'colloc ' + i + ': Russian in the ' + l + ' translation');
          });
        });
      }
      (it.collocGaps || []).forEach(function (g) {
        var c = (it.colloc || [])[g[0]], opts = [g[1]].concat(g[2] || []);
        if (!c || GT.collocSplit(c.t, g[1]).length !== 2) e(id, 'collocation gap "' + g[1] + '" must occur exactly once in its collocation');
        if (opts.length !== 4 || opts.some(function (x, i) { return !has(x) || opts.indexOf(x) !== i; })) e(id, 'collocation gap "' + g[1] + '" needs three different wrong options');
      });
      if (it.why && typeof it.why === 'object') {
        if (['high', 'medium'].indexOf(it.why.confidence) < 0 || !has(it.why.source) || !has(it.why.evidence)) e(id, 'WHY? needs confidence + source + evidence');
      }
      if (it.meaningType) {
        if (['polysemous', 'figurative', 'colloquial'].indexOf(it.meaningType) < 0) e(id, 'unknown meaningType');
        if (!has(it.meaningExplanation) || !(it.meaningExamples && it.meaningExamples.length)) e(id, 'meaningType without explanation/examples');
      }
      if (it.tab === 'literature' || it.lit) {
        var L = it.lit;
        if (!L || typeof L !== 'object') e(id, 'literature item missing lit object');
        else {
          ['workOrig', 'year', 'quote'].forEach(function (f) {
            if (!has(L[f])) e(id, 'literature item missing ' + f);
          });
          var examples = it.examples || [], parts = it.parts || [];
          if (examples.length !== 2) e(id, 'literature item needs two examples');
          if (!parts.length) e(id, 'literature item needs grammar notes');
          builtIn(lang).forEach(function (l) {
            ['author', 'work', 'literal', 'breakdown', 'context', 'tone'].forEach(function (f) {
              if (!L[f] || !has(L[f][l])) e(id, 'literature item missing ' + l + ' ' + f);
            });
            if (!has(it[l]) && l !== base) e(id, 'literature item missing ' + l + ' meaning');
            if (l !== base && examples.some(function (x) { return !has(x[l]); })) e(id, 'literature example missing ' + l + ' translation');
            if (parts.some(function (part) { return !part[1] || !has(part[1][l]); })) e(id, 'literature grammar note missing ' + l + ' gloss');
          });
        }
      }
      (Array.isArray(it.prefixDrill) ? it.prefixDrill : it.prefixDrill ? [it.prefixDrill] : []).forEach(function (pd) {
        var pf = p.prefixes[it.prefix];
        if (pf && pf.meanings && !pf.meanings[pd.meaning]) e(id, 'prefixDrill.meaning out of range');
        if (!(it.examples || [])[pd.ex]) e(id, 'prefixDrill.ex out of range');
      });
    });
    (cfg.ROOT_PLAN || []).forEach(function (r) { if (!p.roots[r]) errs.push('root plan: ' + r + ' not loaded (shown as "soon")'); });
    (p.similar || []).forEach(function (g) {
      var know = builtIn(lang);
      var glossed = function (o, at) { know.forEach(function (l) { if (!has(o[l])) errs.push(at + ': missing ' + l); else if (l !== 'ru' && /[а-яё]/i.test(o[l])) errs.push(at + ': Russian in ' + l); }); };
      if (['B1', 'B2', 'C1'].indexOf(g.level) < 0 || (g.words || []).length < 2 || (g.gaps || []).length < 3) errs.push(g.id + ': needs a level, 2+ words and 3+ gaps');
      (g.words || []).forEach(function (w) {
        var at = g.id + ' "' + w.t + '"';
        if (!has(w.t) || !has(w.pat) || !w.ex || !has(w.ex.t)) errs.push(at + ': word, pattern or example missing');
        if (w.id && (!p.byId[w.id] || p.byId[w.id].type === 'drill')) errs.push(at + ': unknown item id ' + w.id);
        glossed(w, at); glossed(w.ex || {}, at + ' example');
      });
      (g.gaps || []).forEach(function (q, i) {
        var o = q.options || [], at = g.id + ' gap ' + (i + 1);
        if (String(q.t || '').split('____').length !== 2) errs.push(at + ': exactly one ____');
        if (o.length < 2 || o.some(function (x, k) { return !has(x) || o.indexOf(x) !== k; }) || o[q.answer] == null) errs.push(at + ': options or answer');
        glossed(q, at);
      });
    });
    Object.keys(p.passages || {}).forEach(function (pk) {
      (p.passages[pk] || []).forEach(function (ps) {
        var at = 'passage ' + pk + '/' + ps.id;
        if (!Array.isArray(ps.sentences) || !ps.sentences.length) { errs.push(at + ': empty sentences'); return; }
        // Texts with questions and model texts need the translation in every known language; short passages only in the base one.
        var need = ps.questions || ps.task ? builtIn(lang) : [base];
        ps.sentences.forEach(function (s, idx) {
          if (!has(s.t)) errs.push(at + '[' + idx + ']: missing t');
          need.forEach(function (l) { if (!has(s[l])) errs.push(at + '[' + idx + ']: missing ' + l + ' translation'); });
          var m, re = /\{\{([^|{}]+)\|([^{}]+)\}\}/g;
          while ((m = re.exec(s.t || ''))) {
            if (!p.byId[m[2]] || p.byId[m[2]].type === 'drill') errs.push(at + '[' + idx + ']: unknown item id "' + m[2] + '"');
          }
          if (/\{\{|\}\}/.test(String(s.t || '').replace(re, ''))) errs.push(at + '[' + idx + ']: broken {{…|id}} token');
        });
        if (ps.task) {
          if (!has(ps.task[lang])) errs.push(at + ': task missing in the learned language');
          need.forEach(function (l) {
            if (!has(ps.task[l]) || !has(ps.title && ps.title[l])) errs.push(at + ': task or title missing ' + l);
            if (!(ps.notes || []).length || ps.notes.some(function (n) { return !has(n[l]); })) errs.push(at + ': notes missing ' + l);
          });
          if (!(ps.phrases || []).length) errs.push(at + ': no useful phrases');
          (ps.phrases || []).forEach(function (id, i) { if (!p.byId[id] || p.byId[id].type === 'drill' || ps.phrases.indexOf(id) !== i) errs.push(at + ': bad phrase id "' + id + '"'); });
          if (ps.source && !p.passageIds[ps.source]) errs.push(at + ': unknown source text "' + ps.source + '"');
          var fg = ps.figures;
          if (fg && (!has(fg.title) || !(fg.series || []).length || !(fg.rows || []).length || fg.rows.some(function (r) { return !has(r[0]) || r.length !== fg.series.length + 1 || r.slice(1).some(function (n) { return typeof n !== 'number'; }); }))) errs.push(at + ': figures need a title, series and rows of [label, numbers]');
        }
        if (!ps.questions) return;
        if (!Array.isArray(ps.questions) || !ps.questions.length) errs.push(at + ': empty questions');
        else ps.questions.forEach(function (q, qi) {
          var o = q.options || [], refs = [].concat(q.ref == null ? [] : q.ref), w = at + ' question ' + (qi + 1);
          if (!has(q.q)) errs.push(w + ': missing text');
          if (o.length < 3 || o.some(function (x, i) { return !has(x) || o.indexOf(x) !== i; })) errs.push(w + ': needs 3+ different options');
          if (typeof q.answer !== 'number' || o[q.answer] == null) errs.push(w + ': answer out of range');
          if (!refs.length || refs.some(function (r) { return !ps.sentences[r]; })) errs.push(w + ': ref must point to a sentence');
        });
      });
    });
    (GT.links || []).forEach(function (g, idx) {
      if (!g.langs || g.langs.length < 2) errs.push('link #' + idx + ': needs at least 2 languages');
      var cur = g.entries && g.entries[lang];
      if (!cur) return;
      var target = p.byId[cur.id];
      if (!target) errs.push('link #' + idx + ': ' + lang + ' id "' + cur.id + '" not found in pack');
      else if (target.type === 'drill') errs.push('link #' + idx + ': ' + lang + ' id "' + cur.id + '" is a drill');
      if (!has(cur.text)) errs.push('link #' + idx + ': ' + lang + ' id "' + cur.id + '" missing display text');
      g.langs.forEach(function (ol) {
        if (ol === lang) return;
        var op = GT.packs && GT.packs[ol];
        if (op && op.loaded && !op.byId[g.entries[ol].id]) {
          errs.push('link #' + idx + ' (' + cur.id + '): ' + ol + ' id "' + g.entries[ol].id + '" not found in ' + ol + ' pack');
        }
      });
    });
    p.validation = errs;
    return errs;
  };
  /** Load all packs and verify every cross-language link id across all packs. */
  GT.validateLinks = function () {
    var langs = Object.keys(self.GT_PACKS || {});
    return Promise.all(langs.map(function (l) { return GT.loadPack(l); })).then(function () {
      var errs = [];
      (GT.links || []).forEach(function (g, idx) {
        if (!g.langs || g.langs.length < 2) errs.push('link #' + idx + ': needs at least 2 languages');
        (g.langs || []).forEach(function (l) {
          var e = g.entries[l], pk = GT.packs[l];
          if (!pk || !pk.byId[e.id]) errs.push('link #' + idx + ': ' + l + ' id "' + (e && e.id) + '" not found');
          else if (pk.byId[e.id].type === 'drill') errs.push('link #' + idx + ': ' + l + ' id "' + e.id + '" is a drill');
          if (!has(e && e.text)) errs.push('link #' + idx + ': ' + l + ' id "' + (e && e.id) + '" missing display text');
        });
      });
      langs.forEach(function (l) { if (GT.packs[l]) GT.validatePack(GT.packs[l]); });
      return errs;
    });
  };
})();
