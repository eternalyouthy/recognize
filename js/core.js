/* ETRNL core: language packs + data registration + localisation helpers.
 *
 * One shared app, many learnable languages. Every learnable language is a PACK:
 *   GT.packs.de / GT.packs.en / GT.packs.ru  -> { items, byId, grammar, roots, prefixes, suffixes, classical, config, ... }
 * The app always works on the ACTIVE pack. GT.items, GT.byId, GT.TOPICS, GT.roots ... are getters that point
 * to the active pack, so view code never needs to know which language it is rendering.
 *
 * Data files call GT.register(...), GT.registerRoot(...), etc. They are loaded by GT.loadPack(lang)
 * (see index.html), which sets the "loading pack" first, so data files never name their language.
 *
 * Field conventions (see README.md → "Data model"):
 *   t                 target-language text (the thing being learned). Legacy German files use `de`,
 *                     which is aliased to `t` on registration (config.targetKey = 'de').
 *   ru / en / de      short GLOSS (meaning) in that known language. Read with GT.gl(obj).
 *   note, explain ... explanations. A plain string is written in the pack's base explanation language
 *                     (config.baseKnown); an object { en: '…', de: '…' } holds several languages;
 *                     obj.i18n[lang][field] holds overlay translations. Read with GT.lx(obj, field).
 */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});
  var LANG_CODES = GT.LANG_CODES = ['ru', 'en', 'de'];   // js/i18n.js adds every further language of GT.LANGS

  GT.packs = {};
  GT.learn = 'de';   // language being learned (active pack)
  GT.know = 'ru';    // language the learner already knows (glosses & explanations)
  GT.loadErrors = GT.loadErrors || [];

  function blankPack(lang) {
    return {
      lang: lang, loaded: false, loading: null,
      items: [], byId: Object.create(null), grammar: Object.create(null), roots: Object.create(null), prefixes: Object.create(null), suffixes: Object.create(null), classical: Object.create(null),
      passages: Object.create(null), passageIds: Object.create(null), similar: [],
      suffixOrder: [], classicalOrder: [], duplicates: [], loadErrors: [], members: Object.create(null),
      config: { TOPICS: {}, NAV: [], PRO_SUBS: [], ROOT_PLAN: [], PREFIX_PLAN: [], baseKnown: 'ru', features: {}, intro: {} }
    };
  }
  GT.pack = null;      // active pack
  GT._target = null;   // pack receiving registrations while its files load

  /** Create or extend a pack's config (navigation, topics, plans, feature flags, texts). */
  GT.definePack = function (lang, config) {
    var p = GT.packs[lang] || (GT.packs[lang] = blankPack(lang));
    Object.keys(config || {}).forEach(function (k) { p.config[k] = config[k]; });
    var T = p.config.TOPICS;
    ['words', 'it', 'expressions', 'chunks', 'literature', 'grammar', 'roots'].forEach(function (tab) { if (!T[tab]) T[tab] = []; });
    if (!GT.pack) GT.pack = p;
    return p;
  };
  GT.setActive = function (lang) {
    GT.pack = GT.packs[lang] || GT.definePack(lang, {});
    GT.learn = lang;
  };
  function target() {
    if (!GT._target) GT._target = GT.pack || GT.definePack('de', {});
    return GT._target;
  }

  /* Active-pack getters: existing view code keeps using GT.items, GT.roots, GT.TOPICS ... */
  ['items', 'byId', 'grammar', 'roots', 'prefixes', 'suffixes', 'classical', 'passages', 'similar', 'suffixOrder', 'classicalOrder', 'duplicates', 'members'].forEach(function (k) {
    Object.defineProperty(GT, k, { configurable: true, get: function () { return (GT.pack || target())[k]; } });
  });
  ['TOPICS', 'NAV', 'PRO_SUBS', 'ROOT_PLAN', 'PREFIX_PLAN', 'B1_TOTAL'].forEach(function (k) {
    Object.defineProperty(GT, k, {
      configurable: true,
      get: function () { return (GT.pack || target()).config[k]; },
      set: function (v) { (GT.pack || target()).config[k] = v; }
    });
  });
  GT.cfg = function (k, dflt) { var c = (GT.pack || target()).config; return c[k] != null ? c[k] : dflt; };
  GT.feature = function (k) { return !!(GT.pack && GT.pack.config.features && GT.pack.config.features[k]); };

  /* ---------- target-text alias (legacy `de` -> `t`) ---------- */
  function aliasDeep(o, key, depth) {
    if (!o || typeof o !== 'object' || depth > 6) return;
    if (Array.isArray(o)) { o.forEach(function (x) { aliasDeep(x, key, depth + 1); }); return; }
    if (typeof o[key] === 'string' && o.t == null) o.t = o[key];
    Object.keys(o).forEach(function (k) { if (k !== 'i18n' && o[k] && typeof o[k] === 'object') aliasDeep(o[k], key, depth + 1); });
  }
  function normalize(p, o) { if (p.config.targetKey) aliasDeep(o, p.config.targetKey, 0); return o; }

  function addMember(p, it, tab, topic) {
    var key = tab + '.' + topic;
    it.memberOf = it.memberOf || Object.create(null);
    it.tabs = it.tabs || Object.create(null);
    if (it.memberOf[key]) return;
    it.memberOf[key] = true;
    it.tabs[tab] = true;
    (p.members[key] || (p.members[key] = [])).push(it);
  }
  GT.addMember = function (id, tab, topic) {
    var p = target(), it = p.byId[id];
    if (it) addMember(p, it, tab, topic);
  };
  /* Moves a card from one topic to another of the same tab (topic splits). Id and progress stay the same. */
  GT.moveMember = function (id, tab, from, to) {
    var p = target(), it = p.byId[id], key = tab + '.' + from;
    if (!it || !it.memberOf || !it.memberOf[key]) return;
    delete it.memberOf[key];
    var list = p.members[key] || [], i = list.indexOf(it);
    if (i >= 0) list.splice(i, 1);
    if (it.tab === tab && it.topic === from) it.topic = to;
    addMember(p, it, tab, to);
  };
  GT.inTopic = function (it, tab, topic) { return !!(it && it.memberOf && it.memberOf[tab + '.' + topic]); };
  GT.inTab = function (it, tab) { return !!(it && it.tabs && it.tabs[tab]); };

  /**
   * GT.register({ tab: 'words', topic: 'health', items: [...] })
   * tab: 'words' | 'it' | 'chunks' | 'expressions'. For chunks, topic is the function id (e.g. 'opinion').
   * Optional item.alsoIn: [['it','security'], ...] — extra topic memberships (shared progress, one card).
   */
  GT.register = function (pack) {
    var p = target();
    (pack.items || []).forEach(function (it) {
      it.tab = it.tab || pack.tab;
      it.topic = it.topic || pack.topic;
      it.type = it.type || pack.type || (it.tab === 'chunks' || it.tab === 'literature' ? 'chunk' : 'word');
      if (p.byId[it.id]) { p.duplicates.push(it.id); return; }
      normalize(p, it);
      p.items.push(it);
      p.byId[it.id] = it;
      addMember(p, it, it.tab, it.topic);
      (it.alsoIn || []).forEach(function (m) { addMember(p, it, m[0], m[1]); });
    });
  };

  /* ---------- Expressions: sections (Idioms, Slang, Everyday Phrases) with categories ----------
   * Same structure in every pack. A section is a topic of tab `expressions` (e.g. `idioms`); its categories are
   * topics too (`idioms-people`, parent: 'idioms'). Category membership comes from GT.classifyExpressions (a map
   * per pack) or from items registered with a category as their topic. Every category member is also a member
   * of its section, so "All idioms" = the section topic. Names are interface text (English). */
  GT.EXP_SECTIONS = [
    { id: 'idioms', name: 'Idioms', desc: 'Figurative expressions with literal vs real meaning.', cats: [
      { id: 'idioms-people', name: 'People & Feelings', desc: 'Relationships, getting along, moods, nerves and happiness.' },
      { id: 'idioms-talk', name: 'Talking & Understanding', desc: 'Speaking plainly, gossip, jokes, getting it — or not getting it at all.' },
      { id: 'idioms-work', name: 'Work & Effort', desc: 'Being busy, getting started, putting things off and working smart.' },
      { id: 'idioms-situations', name: 'Problems & Luck', desc: 'Trouble, hidden problems, good luck and staying afloat.' },
      { id: 'idioms-decisions', name: 'Decisions & Risk', desc: 'Risky bets, hard choices, staying calm and keeping perspective.' }
    ] },
    { id: 'slang', name: 'Slang', desc: 'Street and youth slang: what people actually say among friends.', cats: [
      { id: 'slang-crew', name: 'Greetings & Crew', desc: 'How friends address and greet each other on the street.' },
      { id: 'slang-react', name: 'Reactions & Hype', desc: 'Wow, cool, cringe, no way: reacting like a local.' },
      { id: 'slang-people', name: 'People & Attitude', desc: 'Labels for people, respect, showing off and drama.' },
      { id: 'slang-life', name: 'Money, Chilling & Street', desc: 'Cash, food, hanging out, partying and getting out of trouble.' },
      { id: 'slang-rude', name: 'Swearing & Insults (18+)', desc: 'Swear words and fighting words. Know them so you understand them; say them and you may get hit.' }
    ] },
    { id: 'everyday', name: 'Everyday Phrases', desc: 'Short high-frequency replies for everyday conversation.', cats: [
      { id: 'everyday-respond', name: 'Reacting & Replying', desc: 'Really? I see. Exactly. No idea. Quick reactions in conversation.' },
      { id: 'everyday-opinion', name: 'Agreeing & Doubting', desc: 'It depends, why not, no way, it’s a matter of taste.' },
      { id: 'everyday-arrange', name: 'Plans & Arrangements', desc: 'We’ll see, sounds good, let me know, I’ll be right back.' },
      { id: 'everyday-comfort', name: 'Reassuring & Comforting', desc: 'Never mind, don’t worry, we’ll manage, no offence.' },
      { id: 'everyday-social', name: 'Wishes & Politeness', desc: 'Thanks, you’re welcome, sorry, good luck, get well soon.' }
    ] }
  ];
  /* Chunk functions grouped for the sidebar (ids with - or _). */
  GT.CHUNK_GROUPS = [
    { name: 'Discussion', ids: ['opinion', 'agree', 'clarify', 'advice', 'negotiate', 'debate', 'persuading', 'doubting', 'nuance', 'feedback', 'declining'] },
    { name: 'Problems & Services', ids: ['complain', 'problem', 'appointments', 'doctor'] },
    { name: 'Calls, Emails & Small Talk', ids: ['phone', 'email', 'smalltalk', 'keep_talking', 'storytelling', 'apologising'] },
    { name: 'Talks & Writing', ids: ['present', 'essay', 'trends', 'summarising'] },
    { name: 'IT & Work', ids: ['it_standup', 'it_bug', 'it_help', 'it_meeting', 'interview'] }
  ];
  /** GT.classifyExpressions({ 'idioms-people': [ids], ... }, { slang: { desc, scenario } }) — per pack. */
  GT.classifyExpressions = function (map, topics) {
    var p = target();
    p.expCats = p.expCats || {};
    Object.keys(map || {}).forEach(function (k) { p.expCats[k] = (p.expCats[k] || []).concat(map[k]); });
    p.expTopics = p.expTopics || {};
    Object.keys(topics || {}).forEach(function (k) { p.expTopics[k] = topics[k]; });
  };
  function dropMember(p, it, key) {
    if (!it.memberOf || !it.memberOf[key]) return;
    delete it.memberOf[key];
    var list = p.members[key];
    if (list) { var i = list.indexOf(it); if (i >= 0) list.splice(i, 1); }
  }
  /** Rebuild TOPICS.expressions, category memberships, the Expressions menu and chunk groups (after a pack loads). */
  /**
   * Grammar sidebar by CEFR level: every grammar topic gets group "<level> grammar" (B1 grammar, B2 grammar, C1 grammar …),
   * in level order. The level comes from topic.level, the registered page's level, or a " · B2" suffix on the topic name
   * (the suffix is then removed). config.grammarFold maps levels into a neighbour group (English/German: A2 → B1).
   */
  var LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  GT.setupGrammarLevels = function (p) {
    var T = p.config.TOPICS.grammar || [], fold = p.config.grammarFold || {};
    T.forEach(function (t, i) {
      var m = /\s·\s(A1|A2|B1|B2|C1|C2)\s*$/.exec(t.name || ''), page = p.grammar[t.id];
      if (m) t.name = t.name.slice(0, m.index);
      var lv = String(t.level || (page && page.level) || (m && m[1]) || 'B1').toUpperCase();
      t.level = lv; t._i = i;
      lv = fold[lv] || lv;
      t.group = lv + ' grammar';
      t._o = LEVEL_ORDER.indexOf(lv);
    });
    T.sort(function (a, b) { return (a._o - b._o) || (a._i - b._i); });
    T.forEach(function (t) { delete t._i; delete t._o; });
  };
  /** Keep Roots and Words mutually exclusive: any card in a root family belongs to Roots (and Professional if attached), never Words. */
  GT.setupRootsExclusivity = function (p) {
    if (!p || !p.items) return;
    p.items.forEach(function (it) {
      if (!it.tabs || !it.tabs.roots || !it.tabs.words) return;
      Object.keys(it.memberOf || {}).forEach(function (k) {
        if (k.indexOf('words.') === 0) dropMember(p, it, k);
      });
      delete it.tabs.words;
      if (it.tab === 'words') {
        it.tab = 'roots';
        it.topic = it.rootId || it.topic;
      }
    });
  };
  /** Categories of expressions take the topic text of their section. GT.setupExpressions does it for what the pack brings;
   *  translations loaded later (GT_KNOW_FILES) need it once more. */
  GT.inheritTopicTexts = function (p, know) {
    var list = p.config.TOPICS && p.config.TOPICS.expressions || [];
    list.forEach(function (t) {
      var sec = t.parent && list.find(function (x) { return x.id === t.parent; }), from = sec && sec.i18n && sec.i18n[know];
      if (!from || t.scenario !== sec.scenario) return;
      t.i18n = Object.assign({}, t.i18n);
      t.i18n[know] = Object.assign({}, from, t.i18n[know]);
    });
  };
  GT.setupExpressions = function (p) {
    var T = p.config.TOPICS;
    if (!T) return;
    var old = {}, parentOf = {}, list = [], extra = p.expTopics || {};
    (T.expressions || []).forEach(function (t) { old[t.id] = t; });
    GT.EXP_SECTIONS.forEach(function (sec) {
      var o = old[sec.id] || {}, x = extra[sec.id] || {};
      var u = Object.assign({}, o, x, { id: sec.id, name: sec.name, group: sec.name, hidden: false, section: true,
        cats: sec.cats.map(function (c) { return c.id; }) });
      u.desc = x.desc || o.desc || sec.desc;
      list.push(u);
      sec.cats.forEach(function (c) {
        parentOf[c.id] = sec.id;
        var oc = old[c.id] || {}, xc = extra[c.id] || {};
        var catObj = Object.assign({}, oc, xc, { id: c.id, name: c.name, desc: c.desc, parent: sec.id, group: sec.name, hidden: false,
          scenario: xc.scenario || oc.scenario || u.scenario });
        if (!xc.scenario && u.i18n) {
          var mergedI18n = {};
          Object.keys(u.i18n).forEach(function (l) {
            mergedI18n[l] = Object.assign({}, u.i18n[l], oc.i18n && oc.i18n[l], xc.i18n && xc.i18n[l]);
          });
          if (oc.i18n) Object.keys(oc.i18n).forEach(function (l) { if (!mergedI18n[l]) mergedI18n[l] = Object.assign({}, oc.i18n[l], xc.i18n && xc.i18n[l]); });
          if (xc.i18n) Object.keys(xc.i18n).forEach(function (l) { if (!mergedI18n[l]) mergedI18n[l] = Object.assign({}, xc.i18n[l]); });
          catObj.i18n = mergedI18n;
        }
        list.push(catObj);
      });
    });
    var map = p.expCats || {}, seen = {};
    Object.keys(map).forEach(function (cat) {
      if (!parentOf[cat]) { p.loadErrors.push('expressions: unknown category ' + cat); return; }
      map[cat].forEach(function (id) {
        var it = p.byId[id];
        if (!it) { p.loadErrors.push('expressions: unknown id ' + id + ' in ' + cat); return; }
        if (seen[id]) return;
        seen[id] = true;
        Object.keys(it.memberOf || {}).forEach(function (k) { if (parentOf[k.slice(12)] && k.indexOf('expressions.') === 0) dropMember(p, it, k); });
      });
    });
    var placed = {};
    Object.keys(map).forEach(function (cat) {
      if (!parentOf[cat]) return;
      map[cat].forEach(function (id) {
        var it = p.byId[id];
        if (!it) return;
        addMember(p, it, 'expressions', cat);
        if (it.tab === 'expressions' && !placed[id]) { it.topic = cat; placed[id] = true; }   // breadcrumbs show the category
      });
    });
    p.items.forEach(function (it) {
      Object.keys(it.memberOf || {}).forEach(function (k) {
        if (k.indexOf('expressions.') === 0 && parentOf[k.slice(12)]) addMember(p, it, 'expressions', parentOf[k.slice(12)]);
      });
    });
    T.expressions = list;
    // Menu: Idioms · Chunks · Slang · Everyday Phrases · Literary Phrases
    (p.config.NAV || []).forEach(function (g) {
      if (g.id !== 'expressions') return;
      var secItems = GT.EXP_SECTIONS.map(function (sec) { return { label: sec.name, href: '#/expressions/' + sec.id, tab: 'expressions', topic: sec.id }; });
      var idIdx = secItems.findIndex(function (x) { return x.topic === 'idioms'; });
      var chItem = { label: 'Chunks', href: '#/chunks', match: ['chunks'] };
      if (idIdx >= 0) secItems.splice(idIdx + 1, 0, chItem); else secItems.unshift(chItem);
      g.items = secItems.concat([
        { label: 'Literary Phrases', href: '#/literature', match: ['literature'] }
      ]);
    });
    (T.chunks || []).forEach(function (t) {
      var k = t.id.replace(/-/g, '_');
      GT.CHUNK_GROUPS.forEach(function (g) { if (g.ids.indexOf(k) >= 0) t.group = g.name; });
    });
    // Content files push topics at runtime: keep each group together, so its heading appears once on the overview.
    var groupOrder = GT.CHUNK_GROUPS.map(function (g) { return g.name; });
    (T.chunks || []).sort(function (a, b) {
      var x = groupOrder.indexOf(a.group), y = groupOrder.indexOf(b.group);
      return (x < 0 ? groupOrder.length : x) - (y < 0 ? groupOrder.length : y);
    });
  };

  /**
   * GT.registerRoot({ id, verb, ru, label?, words: [ word entries ], pairs: [...] })
   * Each word gets tab 'roots' (unless it already belongs to a topic) and rootId = root id.
   * Extra word fields: base, prefix, sep, stress, parallel, transparency, core, drill, prefixDrill.
   */
  GT.registerRoot = function (root) {
    var p = target();
    normalize(p, root);
    root.ids = root.ids || [];
    (root.words || []).forEach(function (w) {
      w.type = w.type || 'word';
      if (w.lost && !w.transparency) w.transparency = 'opaque';
      var existing = p.byId[w.id];
      if (existing && existing !== w) { p.duplicates.push(w.id); return; }
      if (!existing) {
        w.tab = w.tab || 'roots'; w.topic = w.topic || root.id;
        p.items.push(w); p.byId[w.id] = w;
      }
      w.rootId = w.rootId || root.id;
      addMember(p, w, 'roots', root.id);
      (w.alsoIn || []).forEach(function (m) { addMember(p, w, m[0], m[1]); });
      if (root.ids.indexOf(w.id) < 0) root.ids.push(w.id);
    });
    p.roots[root.id] = root;
  };
  /** GT.registerPrefix({ id: 'ab', label: 'ab-', sep, ru, meanings: [...], match, grammar }) */
  GT.registerPrefix = function (pf) { var p = target(); normalize(p, pf); p.prefixes[pf.id] = pf; };
  /** GT.registerSuffix({ id: 'ung', label: '-ung', gender, posChange, ru, pattern, spelling, exceptions, limitations, productivity, examples, exercise }) */
  GT.registerSuffix = function (s) {
    var p = target();
    normalize(p, s);
    if (!p.suffixes[s.id]) p.suffixOrder.push(s.id);
    p.suffixes[s.id] = s;
  };
  /** GT.registerClassical({ id: 'tele', label: 'tele-', origin, ru, history, limitations, examples, source }) */
  GT.registerClassical = function (c) {
    var p = target();
    normalize(p, c);
    if (!p.classical[c.id]) p.classicalOrder.push(c.id);
    p.classical[c.id] = c;
  };
  /**
   * GT.registerPassages([{ tab, topic, id?, level?, kind, title, sentences: [{ speaker?, para?, t, ru, en, de }], questions? }])
   * p.passages['<tab>.<topic>'] is a LIST: a topic holds any number of passages, in load order.
   * id        route part (#/read/<tab>/<topic>/<id>), unique in the pack; required for texts with questions.
   *           Passages without one get their position in the topic ('1', '2' …).
   * para      true on a sentence that starts a new paragraph.
   * questions [{ q, options: [..], answer: <index>, ref: <sentence index> | [indices] }] in the learned language;
   *           ref = the sentence(s) that prove the answer, shown after answering.
   * A passage with `task` is a model text for writing: task {learned + known languages}, phrases [card ids], notes [{ru, en, de}],
   *           optional source (id of the text to summarise) and figures { title, unit?, series, rows: [[label, n…]] } for a chart.
   */
  GT.registerPassages = function (list) {
    var p = target();
    (list || []).forEach(function (ps) {
      if (!ps || !ps.tab || !ps.topic) return;
      var key = ps.tab + '.' + ps.topic, arr = p.passages[key] || (p.passages[key] = []);
      if (ps.id) {
        if (p.passageIds[ps.id]) { p.duplicates.push('passage:' + ps.id); return; }
        p.passageIds[ps.id] = true;
      } else ps.id = String(arr.length + 1);
      normalize(p, ps);
      arr.push(ps);
    });
  };

  /**
   * Comprehension questions for passages that are already registered (short dialogues).
   * GT.registerQuestions({ '<tab>.<topic>/<passage id>': [{ q, options, answer, ref }] }): same shape as `questions` above.
   * The passage keeps its short layout (ps.short): it stays on the topic page.
   */
  GT.registerQuestions = function (map) {
    var p = target();
    Object.keys(map || {}).forEach(function (k) {
      var at = k.split('/'), ps = (p.passages[at[0]] || []).filter(function (x) { return x.id === at[1]; })[0];
      if (!ps || ps.questions) { (p.missingOverlay || (p.missingOverlay = [])).push('questions:' + k); return; }
      ps.questions = map[k]; ps.short = true;
    });
  };

  /**
   * Similar words (js/similar.js). GT.registerSimilar([{ id, level, words: [{ t, id?, pat, <known>, ex: { t, <known> } }],
   *   gaps: [{ t: 'sentence with ____', options: [..], answer: <index>, <known> }] }])
   * words[].id links to an existing card; the text of the word itself says how it differs from the others. Ids are permanent.
   */
  GT.registerSimilar = function (list) {
    var p = target();
    (list || []).forEach(function (g) {
      if (p.similar.some(function (x) { return x.id === g.id; })) { p.duplicates.push('similar:' + g.id); return; }
      p.similar.push(g);
    });
  };

  /** GT.registerGrammar({ id: 'passiv', title, ... drills: [...] }) */
  GT.registerGrammar = function (page) {
    var p = target();
    normalize(p, page);
    p.grammar[page.id] = page;
    (page.drills || []).forEach(function (d) {
      d.type = 'drill';
      d.tab = d.tab || 'grammar';
      d.topic = d.topic || page.id;
      if (p.byId[d.id]) { p.duplicates.push(d.id); return; }
      p.byId[d.id] = d;
      d.memberOf = Object.create(null); d.memberOf[d.tab + '.' + d.topic] = true;
      d.tabs = Object.create(null); d.tabs[d.tab] = true;
    });
  };
  /** Stand-alone reviewable drill (e.g. an affix exercise that has its own schedule). */
  GT.registerDrill = function (d, tab, topic) {
    var p = target();
    d.type = 'drill'; d.tab = tab; d.topic = topic;
    if (p.byId[d.id]) { p.duplicates.push(d.id); return; }
    p.byId[d.id] = d;
    d.memberOf = Object.create(null); d.memberOf[tab + '.' + topic] = true;
    d.tabs = Object.create(null); d.tabs[tab] = true;
  };

  /**
   * Practice material for cards that already exist: further examples (always appended, because
   * GT.localize matches examples by position) and typical collocations.
   * GT.enrich({ 'w-id': { examples: [{ t: '… [[…]] …', ru: '…', en: '…' }], colloc: [{ t: '…', ru: '…', en: '…' }] } });
   */
  GT.enrich = function (map) {
    var p = target();
    Object.keys(map || {}).forEach(function (id) {
      var it = p.byId[id], o = map[id];
      if (!it) { (p.missingOverlay || (p.missingOverlay = [])).push(id); return; }
      if (o.examples) {
        it.examples = (it.examples || []).concat(o.examples);
      }
      // One example names its sense (a new one in another meaning, or an older one): the others need a sense too, and that is the card's gloss.
      if ((it.examples || []).some(function (e) { return e.sense; })) it.examples.forEach(function (e) {
        if (!e.sense) Object.defineProperty(e, 'sense', { configurable: true, enumerable: true, get: function () { var m = {}; m[GT.glLang(it)] = GT.gl(it); return m; } });
      });
      if (o.colloc) it.colloc = (it.colloc || []).concat(o.colloc);
    });
  };

  /**
   * Gaps for the Collocations game. GT.registerCollocGaps({ 'item-id': [[<colloc index>, 'missing word', ['wrong', 'wrong', 'wrong']], …] })
   * The wrong options are curated: none of them may fit the collocation (tests/audit-regression.test.cjs checks the pack).
   */
  GT.registerCollocGaps = function (map) {
    var p = target();
    Object.keys(map || {}).forEach(function (id) {
      var it = p.byId[id];
      if (!it || !it.colloc) { (p.missingOverlay || (p.missingOverlay = [])).push(id); return; }
      it.collocGaps = (it.collocGaps || []).concat(map[id]);
    });
  };

  /**
   * Overlay translations for an already registered pack (e.g. English glosses for German words).
   * GT.localize('en', { 'b1-health-praxis': { gloss: 'doctor's practice', examples: ['…', '…'], note: '…' } })
   *   gloss -> item[lang]; examples[i] -> item.examples[i][lang]; any other field -> item.i18n[lang][field].
   * Topic texts: GT.localize('en', {}, { 'words.health': { scenario: '…' } }).
   */
  GT.localize = function (lang, map, topics) {
    var p = target();
    Object.keys(map || {}).forEach(function (id) {
      var it = p.byId[id], o = map[id];
      if (!it) { (p.missingOverlay || (p.missingOverlay = [])).push(id); return; }
      Object.keys(o).forEach(function (k) {
        if (k === 'gloss') it[lang] = o.gloss;
        else if (k === 'examples') (o.examples || []).forEach(function (s, i) { if (s && it.examples && it.examples[i]) it.examples[i][lang] = s; });
        else if (k === 'meaningExamples') (o.meaningExamples || []).forEach(function (s, i) { if (s && it.meaningExamples && it.meaningExamples[i]) it.meaningExamples[i][lang] = s; });
        else if (k === 'senses') (o.senses || []).forEach(function (s, i) { if (s && it.examples && it.examples[i]) { it.examples[i].i18n = it.examples[i].i18n || {}; (it.examples[i].i18n[lang] = it.examples[i].i18n[lang] || {}).sense = s; } });
        else if (k === 'variations') (o.variations || []).forEach(function (s, i) { if (s && it.variations && it.variations[i]) it.variations[i][lang] = s; });
        else if (k === 'parts') (o.parts || []).forEach(function (s, i) {
          if (s && it.parts && it.parts[i]) {
            var cur = it.parts[i][1];
            if (cur && typeof cur === 'object') cur[lang] = s;
            else { var m = { ru: cur || '' }; m[lang] = s; it.parts[i][1] = m; }
          }
        });
        else if (k === 'why' && it.why && typeof it.why === 'object') {
          it.why.i18n = it.why.i18n || {};
          it.why.i18n[lang] = Object.assign(it.why.i18n[lang] || {}, o.why);
        }
        else if (k === 'usageNote' && it.usage && typeof it.usage === 'object') {
          it.usage.i18n = it.usage.i18n || {};
          (it.usage.i18n[lang] = it.usage.i18n[lang] || {}).note = o.usageNote;
        }
        else if (k === 'drill' && it.drill && typeof it.drill === 'object') {
          it.drill[lang] = o.drill;
        }
        else if (k === 'prefixDrill' && it.prefixDrill) {
          var pdList = Array.isArray(it.prefixDrill) ? it.prefixDrill : [it.prefixDrill];
          var srcList = Array.isArray(o.prefixDrill) ? o.prefixDrill : [o.prefixDrill];
          srcList.forEach(function (s, i) {
            if (s && pdList[i]) { pdList[i].i18n = pdList[i].i18n || {}; (pdList[i].i18n[lang] = pdList[i].i18n[lang] || {}).explain = s; }
          });
        }
        else { it.i18n = it.i18n || {}; (it.i18n[lang] = it.i18n[lang] || {})[k] = o[k]; }
      });
    });
    Object.keys(topics || {}).forEach(function (key) {
      var parts = key.split('.'), list = p.config.TOPICS[parts[0]] || [];
      var t = list.find(function (x) { return x.id === parts[1]; });
      if (!t) return;
      t.i18n = t.i18n || {};
      t.i18n[lang] = Object.assign(t.i18n[lang] || {}, topics[key]);
    });
  };

  /* ---------- cross-language links (always loaded; see data/links/*.js) ---------- */
  var RU_VOWELS = 'аеиоуыэюяАЕИОУЫЭЮЯ';
  var RU_STRESS_RE = new RegExp('\\+([' + RU_VOWELS + '])', 'g');
  function normLinkStress(s) {
    return typeof s === 'string' && s.indexOf('+') >= 0 ? s.replace(RU_STRESS_RE, '$1\u0301') : String(s || '');
  }
  GT.links = [];
  GT.linksByKey = Object.create(null);
  /**
   * GT.link([{ de: ['it-sec-schwachstelle', 'die Schwachstelle'], en: ['en:vulnerability:n:main', 'vulnerability'], ru: ['ru-pro-uyazvimost', 'уязв+имость'], note? }, ...])
   * Value per language may be [id, displayText] or a bare id string.
   */
  GT.link = function (list) {
    (list || []).forEach(function (raw) {
      if (!raw || typeof raw !== 'object') return;
      var entries = {}, langs = [];
      LANG_CODES.forEach(function (l) {
        var v = raw[l];
        if (!v) return;
        var id = Array.isArray(v) ? v[0] : v;
        var text = Array.isArray(v) ? normLinkStress(v[1]) : '';
        if (!id) return;
        entries[l] = { id: String(id), text: text };
        langs.push(l);
      });
      var sig = langs.map(function (l) { return l + ':' + entries[l].id; }).join('|');
      if (!sig || GT.links.some(function (g) { return g._sig === sig; })) return;
      var group = { _sig: sig, entries: entries, langs: langs };
      if (raw.note) group.note = raw.note;
      if (raw.i18n) group.i18n = raw.i18n;
      GT.links.push(group);
      langs.forEach(function (l) {
        var k = l + ':' + entries[l].id;
        (GT.linksByKey[k] || (GT.linksByKey[k] = [])).push(group);
      });
    });
  };
  /** Returns all cross-language link groups containing `id` in `lang` (defaults to GT.learn). */
  GT.linksFor = function (id, lang) {
    return GT.linksByKey[(lang || GT.learn) + ':' + id] || [];
  };

  /* ---------- localisation helpers ---------- */
  function baseKnown() { return (GT.pack && GT.pack.config.baseKnown) || 'ru'; }
  /** Language shown when a text is missing in `know`: an added language names it in GT.LANGS (`fallback`), the built-in ones use the base of the pack. */
  function fallback() { return (GT.LANGS && GT.LANGS[GT.know] && GT.LANGS[GT.know].fallback) || baseKnown(); }
  GT.knowFallback = fallback;
  /** Entry of a { ru, en, de, … } map for the known language. */
  GT.pickKnow = function (map) { return map[GT.know] || map[fallback()] || map.ru; };
  /** Which known language a gloss on `o` resolves to (K, else its fallback, else base, else any non-target language). */
  GT.glLang = function (o) {
    if (!o) return GT.know;
    if (o[GT.know]) return GT.know;
    var f = fallback(), b = baseKnown();
    if (f !== GT.learn && o[f]) return f;
    if (b !== GT.learn && o[b]) return b;
    for (var i = 0; i < LANG_CODES.length; i++) if (LANG_CODES[i] !== GT.learn && o[LANG_CODES[i]]) return LANG_CODES[i];
    return GT.know;
  };
  /** Short meaning/translation of `o` in the known language, with graceful fallback. */
  GT.gl = function (o) {
    if (!o) return '';
    var l = GT.glLang(o);
    return l === GT.learn ? '' : (o[l] || '');
  };
  function isLangMap(v) {
    return v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length && Object.keys(v).every(function (k) { return LANG_CODES.indexOf(k) >= 0; });
  }
  GT.lxLang = function (o, field) {
    if (!o) return GT.know;
    var v = o[field];
    var f = fallback(), b = baseKnown();
    if (isLangMap(v)) return v[GT.know] != null ? GT.know : v[f] != null ? f : v[b] != null ? b : Object.keys(v)[0];
    if (GT.know === b) return GT.know;
    if (o.i18n && o.i18n[GT.know] && o.i18n[GT.know][field] != null) return GT.know;
    return f !== b && o.i18n && o.i18n[f] && o.i18n[f][field] != null ? f : b;
  };
  /** Explanation field `field` of `o` in the known language (object map, i18n overlay, or base-language fallback). */
  GT.lx = function (o, field) {
    if (!o) return '';
    var v = o[field];
    if (v == null) return v === undefined ? undefined : null;
    var l = GT.lxLang(o, field);
    if (isLangMap(v)) return v[l];
    return o.i18n && l !== baseKnown() ? o.i18n[l][field] : v;
  };

  /** Split review key helpers: words & chunks have <id>#rec and <id>#prod; grammar drills use <id>. */
  GT.isDualCard = function (it) { return !!(it && it.type !== 'drill'); };
  GT.cardKey = function (id, dir) { return dir ? id + '#' + dir : id; };
  GT.parseCardKey = function (key) {
    var m = /^(.+)#(rec|prod)$/.exec(key);
    return m ? { id: m[1], dir: m[2] } : { id: key, dir: null };
  };

  /**
   * Lexical meaning categories & tooltip definitions, per known language.
   * Separate from morphological root-link transparency ('transparent'|'figurative'|'opaque').
   */
  GT.MEANING_CATEGORIES_I18N = {
    ru: {
      polysemous: { label: 'Многозначное', heading: 'Почему многозначное?', summary: 'У слова есть несколько самостоятельных словарных значений — это не обязательно метафора.', cls: 'poly' },
      figurative: { label: 'Переносное', heading: 'Почему переносное?', summary: 'Слово используется не в буквальном, а в образном или метафорическом смысле.', cls: 'fig' },
      colloquial: { label: 'Разговорное', heading: 'Почему разговорное?', summary: 'Слово или это его значение характерно для неформальной повседневной речи.', cls: 'colloq' }
    },
    en: {
      polysemous: { label: 'Polysemous', heading: 'Why polysemous?', summary: 'The word has several established dictionary meanings — not necessarily a metaphor.', cls: 'poly' },
      figurative: { label: 'Figurative', heading: 'Why figurative?', summary: 'The word is used in a figurative or metaphorical sense, not literally.', cls: 'fig' },
      colloquial: { label: 'Colloquial', heading: 'Why colloquial?', summary: 'The word or this meaning of it belongs to informal everyday speech.', cls: 'colloq' }
    },
    de: {
      polysemous: { label: 'Mehrdeutig', heading: 'Warum mehrdeutig?', summary: 'Das Wort hat mehrere feste Wörterbuchbedeutungen — das ist nicht unbedingt eine Metapher.', cls: 'poly' },
      figurative: { label: 'Übertragen', heading: 'Warum übertragen?', summary: 'Das Wort wird nicht wörtlich, sondern bildlich oder metaphorisch verwendet.', cls: 'fig' },
      colloquial: { label: 'Umgangssprachlich', heading: 'Warum umgangssprachlich?', summary: 'Das Wort oder diese Bedeutung gehört zur informellen Alltagssprache.', cls: 'colloq' }
    }
  };
  GT.OPAQUE_ROOT_META_I18N = {
    ru: { label: 'Смысл ушёл', heading: 'Почему «смысл ушёл»?', summary: 'Современное значение нельзя напрямую вывести из базового слова корня (даже если историческая связь сохраняется).' },
    en: { label: 'Meaning drifted', heading: 'Why “meaning drifted”?', summary: 'The modern meaning cannot be derived directly from the base word of the family (even if the historical link remains).' },
    de: { label: 'Bedeutung verblasst', heading: 'Warum „Bedeutung verblasst“?', summary: 'Die heutige Bedeutung lässt sich nicht direkt aus dem Grundwort der Familie ableiten (auch wenn der historische Zusammenhang besteht).' }
  };
  Object.defineProperty(GT, 'MEANING_CATEGORIES', { configurable: true, get: function () { return GT.pickKnow(GT.MEANING_CATEGORIES_I18N); } });
  Object.defineProperty(GT, 'OPAQUE_ROOT_META', { configurable: true, get: function () { return GT.pickKnow(GT.OPAQUE_ROOT_META_I18N); } });

  /** Returns curated meaning-category badge metadata for an item, or null if absent/incomplete. */
  GT.meaningInfo = function (it) {
    if (!it || !it.meaningType || !it.meaningExplanation) return null;
    var cat = GT.MEANING_CATEGORIES[it.meaningType];
    if (!cat) return null;
    return {
      type: it.meaningType,
      label: cat.label,
      heading: cat.heading,
      summary: cat.summary,
      cls: cat.cls,
      explanation: GT.lx(it, 'meaningExplanation'),
      examples: Array.isArray(it.meaningExamples) ? it.meaningExamples : []
    };
  };
})();
