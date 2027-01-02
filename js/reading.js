/* Reading & Listening Passages + Hands-Free Audio / Shadowing Mode (js/reading.js).
 * Routes:
 *   #/read                 list of all long texts (passages with comprehension questions)
 *   #/read/models          list of the model texts for writing (passages with a task)
 *   #/read/<tab>/<topic>   dedicated topic passage reader (or example sentences fallback)
 *   #/read/<tab>/<topic>/<id>  one passage of a topic that has several
 *   #/read/books/<id>[/<n>]  a book chapter (js/books.js)
 *   #/audio                hands-free shadowing player (default: due cards or deck)
 *   #/audio/<scope>        hands-free player for a specific scope (due | deck | topic:<tab>.<id> | root:<id>)
 * Also provides inline passage box for viewTopic(tab, id) via GT.reading.topicBoxHTML(tab, id). */
(function () {
  'use strict';
  var GT = (self.GT = self.GT || {});

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function plain(s) { return String(s || '').replace(/\[\[|\]\]/g, '').replace(/\[([^\[\]]+?)\]/g, '…'); }
  function stripTokens(s) { return String(s || '').replace(/\{\{([^|{}]+)\|[^{}]+\}\}/g, '$1'); }
  function gl(o) { return GT.gl ? GT.gl(o) : (o && (o[GT.know] || o.ru || o.en || o.de || '')) || ''; }

  /* ---------------- shared TTS helper ---------------- */
  function speakText(text, lang, rate, onEnd, onWord, volume) {
    if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') {
      if (onEnd) setTimeout(onEnd, 350);
      return;
    }
    try { speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(plain(stripTokens(text)).replace(/\u0301/g, ''));
    var L = (GT.LANGS && GT.LANGS[lang]) || { speech: 'de-DE' };
    u.lang = L.speech;
    if (GT.pickVoiceFor) {
      var v = GT.pickVoiceFor(lang);
      if (v) u.voice = v;
    }
    u.rate = rate || 0.9;
    if (volume != null) u.volume = volume;
    var done = false;
    var finish = function () { if (!done) { done = true; if (onEnd) onEnd(); } };
    u.onend = finish;
    u.onerror = finish;
    if (onWord) u.onboundary = function (e) { if (!e.name || e.name === 'word') onWord(e.charIndex); };
    rd.utterance = u;   // Chrome may drop an utterance nobody holds, and its end is then never reported
    GT.spoken = (GT.spoken || 0) + 1;
    speechSynthesis.speak(u);
  }

  /* ---------------- Passage Reader state ---------------- */
  var rd = {
    open: true,
    showTr: true,
    showTrLong: false,   // long texts start without the translation: read first, then check
    stage: 'text',       // 'listen' (audio, text hidden) → 'ask' (questions, text still hidden) → 'text'
    askOpen: false,      // short dialogue on the topic page: its questions stay folded until asked for
    showRec: false,      // buttons to record oneself under every sentence
    showModel: false,    // model texts: the answer stays folded until asked for
    answers: {},         // question index -> chosen option (this visit only, nothing is saved)
    rate: 0.9,
    playing: false,
    paused: false,
    sentIdx: -1,
    activePassage: null,
    selectedItemId: null,
    selectedSent: 0,
    seqToken: 0
  };

  function passagesFor(tab, topic) { return (GT.passages && GT.passages[tab + '.' + topic]) || []; }
  /** One passage of a topic: by id, else the first. */
  function passageFor(tab, topic, id) {
    var list = passagesFor(tab, topic);
    return (id && list.find(function (ps) { return ps.id === id; })) || list[0] || null;
  }
  function hasQuestions(ps) { return !!(ps && ps.questions && ps.questions.length); }
  function isLong(ps) { return hasQuestions(ps) && !ps.short; }
  function canListen() { return typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined'; }
  /** Names of the people who speak; the audio does not say them, but the questions use them. */
  function speakers(ps) { return ps.sentences.map(function (s) { return s.speaker; }).filter(function (n, i, all) { return n && all.indexOf(n) === i; }); }
  function countText(ps) {
    var n = ps.sentences.length, s = rd.playing && ps.sentences[rd.sentIdx];
    return s ? (rd.sentIdx + 1) + ' / ' + n + (s.speaker ? ' · ' + s.speaker : '') : n + ' sentences';
  }
  /** The title often gives the content away: hidden while the text is. */
  function shownTitle(ps) { return rd.stage === 'text' ? passageTitle(ps) : 'Listen first'; }
  function isModel(ps) { return !!(ps && ps.task); }   // model text for writing: task, phrases, model answer, notes
  function ownPage(ps) { return isLong(ps) || isModel(ps); }
  function trOn(ps) { return ownPage(ps) ? rd.showTrLong : rd.showTr; }
  var KINDS = { dialogue: 'Dialogue', report: 'Report', opinion: 'Opinion', interview: 'Interview', work: 'At work', story: 'Story',
    email: 'Email', letter: 'Letter', complaint: 'Complaint', application: 'Application', essay: 'Essay', summary: 'Summary', chart: 'Chart' };
  function kindName(ps) { return KINDS[ps.kind] || 'Text'; }
  /* \p{M}: the stress marks of Russian words must not split them. */
  function wordCount(ps) {
    return ps.sentences.reduce(function (n, s) { return n + (stripTokens(s.t).match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}’'.,:-]*/gu) || []).length; }, 0);
  }
  function readHref(ps) { return '#/read/' + encodeURIComponent(ps.tab) + '/' + encodeURIComponent(ps.topic) + '/' + encodeURIComponent(ps.id); }
  /** All texts with questions (or, for `modelTexts`, all model texts) of the active pack, in the order of the menu. */
  function longTexts() { return collect(isLong); }
  function modelTexts() { return collect(isModel); }
  function shortWithQuestions() { return collect(function (ps) { return hasQuestions(ps) && ps.short; }); }
  function collect(want) {
    var out = [], T = GT.TOPICS || {};
    ['words', 'it', 'expressions', 'chunks', 'literature'].forEach(function (tab) {
      (T[tab] || []).forEach(function (t) { if (!t.hidden) passagesFor(tab, t.id).forEach(function (ps) { if (want(ps)) out.push(ps); }); });
    });
    return out;
  }
  /** "Report · 223 words · 4 questions": always one line (.rd-meta). */
  function longMeta(ps, short) {
    return (short ? '' : kindName(ps) + ' · ') + wordCount(ps) + ' words · ' + ps.questions.length + ' questions';
  }
  /** The one line under the title of a reading page: level, kind, length, questions. */
  function pageMeta(ps) {
    if (ps.isFallback) return 'Example sentences from this topic';
    return (ps.level ? ps.level + ' · ' : '') + (isLong(ps) ? longMeta(ps) : (KINDS[ps.kind] ? kindName(ps) + ' · ' : '') + wordCount(ps) + ' words' + (hasQuestions(ps) ? ' · ' + ps.questions.length + ' questions' : ''));
  }
  /** Open another passage: playback, card popover and answers belong to the previous one. */
  function activate(ps) {
    if (rd.activePassage === ps) return;
    stopPassagePlay();
    rd.activePassage = ps;
    rd.selectedItemId = null;
    rd.answers = {};
    rd.stage = 'text';
    rd.askOpen = false;
    rd.showModel = false;
  }

  function fallbackPassage(tab, topic) {
    var list = (GT.members && GT.members[tab + '.' + topic]) || [];
    var sents = [];
    list.forEach(function (it) {
      if (sents.length >= 10) return;
      var ex = it.examples && it.examples[0];
      if (!ex || !ex.t) return;
      var marked = String(ex.t).replace(/\[\[(.+?)\]\]/, '{{$1|' + it.id + '}}').replace(/\[\[|\]\]/g, '');
      sents.push({ t: marked, ru: ex.ru, en: ex.en, de: ex.de });
    });
    if (!sents.length) return null;
    var tp = GT.topic && GT.topic(tab, topic);
    return { tab: tab, topic: topic, kind: 'examples', title: tp ? tp.name : topic, sentences: sents, isFallback: true };
  }

  function passageTitle(ps) {
    if (!ps) return '';
    if (typeof ps.title === 'string') return ps.title;
    return (ps.title && (ps.title[GT.learn] || ps.title[GT.know] || ps.title.en || ps.title.ru || ps.title.de)) || '';
  }
  function passageSubTitle(ps) {
    if (!ps || typeof ps.title === 'string' || !ps.title) return '';
    return ps.title[GT.know] || '';
  }

  function renderTokensHTML(str, idx) {
    var out = '', last = 0, re = /\{\{([^|{}]+)\|([^{}]+)\}\}/g, m;
    while ((m = re.exec(str))) {
      if (m.index > last) out += esc(str.slice(last, m.index));
      var surf = m[1], id = m[2], exists = GT.byId && GT.byId[id];
      if (exists) {
        var inDeck = GT.store && GT.store.hasAnyCard && GT.store.hasAnyCard(id);
        // A link, not a button: a phrase of several words has to wrap like the text around it.
        out += '<a href="#/item/' + encodeURIComponent(id) + '" class="rd-tok' + (inDeck ? ' in-deck' : '') + (rd.selectedItemId === id && rd.selectedSent === idx ? ' active' : '') +
          '" data-rd="tok" data-id="' + esc(id) + '" data-idx="' + idx + '">' + esc(surf) + '</a>';
      } else {
        out += '<mark class="hl">' + esc(surf) + '</mark>';
      }
      last = m.index + m[0].length;
    }
    if (last < str.length) out += esc(str.slice(last));
    return out;
  }

  function popoverHTML() {
    if (!rd.selectedItemId || !GT.byId || !GT.byId[rd.selectedItemId]) return '';
    var it = GT.byId[rd.selectedItemId];
    var S = GT.store;
    var pair = S && S.cardsForItem ? S.cardsForItem(it.id) : {};
    var isKnown = pair.rec && pair.prod && pair.rec.state === 'known' && pair.prod.state === 'known';
    var inDeck = !!(pair.rec || pair.prod);
    var head = (it.article ? '<span class="a-' + esc(it.article) + '">' + esc(it.article) + '</span> ' : '') + esc(frame(it.t));
    var stateBadge = isKnown ? '<span class="tag ok">Known</span>' : inDeck ? '<span class="tag outline">In deck</span>' : '<span class="tag dim">New</span>';
    return '<div class="rd-pop" id="rdPopover" role="dialog" aria-label="Word card">' +
      '<div class="rd-pop-head">' +
        '<div><strong class="rd-pop-hw" lang="' + esc(GT.learn) + '">' + head + '</strong> ' + stateBadge +
        (it.gov ? ' <span class="gov">' + esc(GT.lx(it, 'gov')) + '</span>' : '') + '</div>' +
        '<div class="rd-pop-ctl">' +
          '<button type="button" class="speak xs" data-rd="speak-pop" data-id="' + esc(it.id) + '" aria-label="Pronounce">🔊</button>' +
          '<button type="button" class="icon-btn rd-pop-x" data-rd="close-pop" aria-label="Close">✕</button>' +
        '</div>' +
      '</div>' +
      '<p class="rd-pop-mean" lang="' + esc(GT.know) + '">' + esc(frame(gl(it))) + '</p>' +
      '<div class="rd-pop-acts">' +
        (!inDeck ? '<button type="button" class="btn primary small" data-rd="add-item" data-id="' + esc(it.id) + '">+ Review</button>' : '') +
        (!isKnown ? '<button type="button" class="btn small" data-rd="know-item" data-id="' + esc(it.id) + '">Know it</button>' : '') +
        '<a class="btn ghost small" href="#/item/' + encodeURIComponent(it.id) + '">Open card →</a>' +
      '</div>' +
    '</div>';
  }

  function passageBodyHTML(ps) {
    if (!ps) return '';
    if (isModel(ps) && !rd.showModel) return taskHTML(ps) + '<div class="rd-reveal"><button type="button" class="btn primary" data-rd="show-model">Show model answer</button><p class="rd-hint">Write your own version first, then compare.</p></div>';
    if (rd.stage !== 'text' && !isModel(ps)) return listenHTML(ps);
    var model = isModel(ps), long = ownPage(ps), showTr = trOn(ps);
    var sents = ps.sentences.map(function (s, i) {
      var tr = gl(s);
      var playCls = rd.playing && rd.sentIdx === i ? ' playing' : '';
      return '<div class="rd-sent' + playCls + (long && s.para && i ? ' rd-para' : '') + '" data-rd-idx="' + i + '">' +
        '<button type="button" class="speak xs rd-sbtn" data-rd="play-from" data-idx="' + i + '" aria-label="Play sentence" title="Play from here">▶</button>' +
        '<div class="rd-sbody">' +
          '<p class="rd-st" lang="' + esc(GT.learn) + '">' +
            (s.speaker ? '<span class="rd-spk">' + esc(s.speaker) + ':</span> ' : '') +
            renderTokensHTML(s.t, i) +
          '</p>' +
          (showTr && tr ? '<p class="rd-str" lang="' + esc(GT.know) + '">' + esc(tr) + '</p>' : '') +
          (rd.showRec && GT.record ? GT.record.html(plain(stripTokens(s.t)), GT.learn) : '') +
        '</div>' +
      '</div>' + (rd.selectedItemId && rd.selectedSent === i ? popoverHTML() : '');
    }).join('');

    var playLabel = rd.playing ? (rd.paused ? 'Resume' : 'Pause') : 'Listen all';
    return (model ? taskHTML(ps) + '<h3 class="section-title" id="rdModel" tabindex="-1">Model answer</h3>' : '') + '<div class="rd-controls">' +
      '<button type="button" class="btn primary small" data-rd="toggle-play">' + esc(playLabel) + '</button>' +
      (rd.playing ? '<button type="button" class="btn ghost small" data-rd="stop-play">Stop</button>' : '') +
      '<button type="button" class="btn small" data-rd="toggle-tr">' + (showTr ? 'Hide translation' : 'Show translation') + '</button>' +
      (GT.record && GT.record.can() ? '<button type="button" class="btn small" data-rd="toggle-rec" aria-pressed="' + rd.showRec + '">Record yourself</button>' : '') +
      (!model && canListen() ? '<button type="button" class="btn small" data-rd="listen-first">Listen first</button>' : '') +
      (!model && long && GT.dictation && canListen() ? '<a class="btn small" href="' + GT.dictation.href('text:' + ps.id) + '">Dictation</a>' : '') + rateHTML() +
      (long ? '' : '<a class="btn ghost small" href="#/audio/topic:' + encodeURIComponent(ps.tab + '.' + ps.topic) + '">Shadowing audio →</a>') +
    '</div>' +
    '<div class="rd-sents' + (long ? ' rd-long' : '') + '">' + sents + '</div>' +
    (model ? notesHTML(ps) : !hasQuestions(ps) ? '' : long || rd.askOpen || rd.fullPage ? questionsHTML(ps)
      : '<div class="actions-row" style="margin-top:16px"><button type="button" class="btn small" data-rd="show-q">Answer ' + ps.questions.length + ' questions</button></div>');
  }
  function rateHTML() {
    return '<label class="rd-rate">Speed <select data-rd-rate aria-label="Reading speed">' + [0.75, 0.9, 1.0, 1.15].map(function (r) {
      return '<option value="' + r + '"' + (Math.abs(rd.rate - r) < 0.01 ? ' selected' : '') + '>' + r + '×</option>';
    }).join('') + '</select></label>';
  }
  /** Listen first: 1 the audio with the text hidden, 2 the questions (if the text has any), 3 the text. */
  function listenHTML(ps) {
    var ask = rd.stage === 'ask', qs = hasQuestions(ps), steps = qs ? ['Listen', 'Questions', 'Text'] : ['Listen', 'Text'], who = speakers(ps);
    return '<p class="rd-steps">' + steps.map(function (s, i) { var on = i === (ask ? 1 : 0); return '<span' + (on ? ' class="on" aria-current="step"' : '') + '>' + (i + 1) + ' ' + s + '</span>'; }).join('') + '</p>' +
      '<div class="rd-controls"><button type="button" class="btn ' + (ask ? '' : 'primary ') + 'small" data-rd="toggle-play">' + (rd.playing ? (rd.paused ? 'Resume' : 'Pause') : ask ? 'Listen again' : 'Play') + '</button>' +
        (rd.playing ? '<button type="button" class="btn ghost small" data-rd="stop-play">Stop</button>' : '') + rateHTML() +
        '<span class="mono-muted" data-rd-count>' + esc(countText(ps)) + '</span></div>' +
      (who.length > 1 ? '<p class="rd-who">Speakers: <span lang="' + esc(GT.learn) + '">' + esc(who.join(', ')) + '</span></p>' : '') +
      (ask ? questionsHTML(ps, true) : '<p class="notice rd-hidden">The text is hidden. Listen once or twice' + (qs ? ', then answer the questions.' : ', then read it to check.') + '</p>') +
      '<div class="actions-row rd-next">' + (qs && !ask ? '<button type="button" class="btn primary" data-rd="to-ask">Questions →</button>' : '<button type="button" class="btn primary" data-rd="to-text">Show the text →</button>') +
        (ask ? '' : '<button type="button" class="btn ghost" data-rd="to-text">' + (qs ? 'Skip to the text' : 'Cancel') + '</button>') + '</div>';
  }

  /* Model texts: the task (with its figures or source text) and phrases that help to write; the notes follow the answer. */
  function taskHTML(ps) {
    var tr = gl(ps.task), src = ps.source && findPassage(ps.source);
    return '<section class="rd-task"><span class="label ice">Task</span><p class="rd-st" lang="' + esc(GT.learn) + '">' + esc(ps.task[GT.learn]) + '</p>' +
      (tr ? '<p class="rd-str" lang="' + esc(GT.know) + '">' + esc(tr) + '</p>' : '') +
      (src ? '<div class="rd-links"><a class="rd-link" href="' + readHref(src) + '"><span class="rd-meta">Source text · ' + wordCount(src) + ' words</span><b lang="' + esc(GT.learn) + '">' + esc(passageTitle(src)) + '</b></a></div>' : '') +
      (ps.figures ? figuresHTML(ps.figures) : '') + '</section>' +
      '<section class="rd-phr"><span class="label ice">Useful phrases</span><ul>' + (ps.phrases || []).map(function (id) {
        var it = GT.byId && GT.byId[id];
        return it ? '<li><a href="#/item/' + encodeURIComponent(id) + '" lang="' + esc(GT.learn) + '">' + esc(frame(it.t)) + '</a><span lang="' + esc(GT.know) + '">' + esc(frame(gl(it))) + '</span></li>' : '';
      }).join('') + '</ul></section>';
  }
  /** "Ein Grund dafür dürfte [X] sein." → "Ein Grund dafür dürfte … sein."; neighbouring gaps and a full stop after a gap merge. */
  function frame(s) { return plain(s).replace(/…(\s*…)+/g, '…').replace(/…\.(?=\s|$)/g, '…'); }
  /** Bars drawn from the figures of a chart task: { title, unit?, series: ['2015', '2025'], rows: [[label, n, n]] }, all in the learned language. */
  function figuresHTML(f) {
    var max = Math.max.apply(null, f.rows.map(function (r) { return Math.max.apply(null, r.slice(1)); })) || 1;
    var num = function (n) { return GT.learn === 'de' ? String(n).replace('.', ',') : String(n); };
    return '<figure class="rd-fig" lang="' + esc(GT.learn) + '"><figcaption>' + esc(f.title) + '</figcaption>' +
      (f.series.length > 1 ? '<p class="rd-legend">' + f.series.map(function (s, i) { return '<span><i class="s' + i + '"></i>' + esc(s) + '</span>'; }).join('') + '</p>' : '') +
      f.rows.map(function (r) {
        return '<div class="rd-row"><span class="rd-rl">' + esc(r[0]) + '</span><div class="rd-bars">' + r.slice(1).map(function (n, i) {
          return '<div class="rd-bar"><i class="s' + i + '" style="width:' + Math.round(n / max * 1000) / 10 + '%"></i><b' + (f.series.length > 1 ? ' aria-label="' + esc(f.series[i] + ': ' + num(n)) + '"' : '') + '>' + num(n) + (f.unit ? '&nbsp;' + esc(f.unit) : '') + '</b></div>';
        }).join('') + '</div></div>';
      }).join('') + '</figure>';
  }
  function notesHTML(ps) {
    return '<section class="rd-notes"><h3 class="section-title">How it is built</h3><ol lang="' + esc(GT.know) + '">' + ps.notes.map(function (n) { return '<li>' + esc(gl(n)) + '</li>'; }).join('') + '</ol></section>';
  }
  function findPassage(id) {
    var P = GT.passages || {}, hit = null;
    Object.keys(P).some(function (k) { return (hit = P[k].find(function (ps) { return ps.id === id; })); });
    return hit;
  }

  /* Comprehension questions: one try each; afterwards the sentence that proves the answer is quoted. */
  function questionsHTML(ps, textHidden) {
    var done = Object.keys(rd.answers).length, right = 0;
    var h = ps.questions.map(function (q, qi) {
      var pick = rd.answers[qi], answered = pick != null;
      if (answered && pick === q.answer) right++;
      return '<li class="rd-q" data-rd-q="' + qi + '"><p class="rd-qt" lang="' + esc(GT.learn) + '">' + esc(q.q) + '</p><div class="options">' +
        q.options.map(function (o, oi) {
          var cls = !answered ? '' : oi === q.answer ? ' ok' : oi === pick ? ' bad' : '';
          return '<button type="button" class="opt wide' + cls + '" data-rd="answer" data-q="' + qi + '" data-o="' + oi + '"' + (answered ? ' disabled' : '') +
            ' lang="' + esc(GT.learn) + '">' + esc(o) + '</button>';
        }).join('') + '</div>' +
        (answered ? '<div class="rd-ev" tabindex="-1"><span class="label' + (pick === q.answer ? ' ice' : '') + '">' + (pick === q.answer ? 'Correct' : 'Not quite') + (textHidden ? '' : ' · in the text') + '</span>' +
          (textHidden ? [] : [].concat(q.ref)).map(function (r) {
            var s = ps.sentences[r], tr = gl(s);
            return '<p class="rd-st" lang="' + esc(GT.learn) + '">' + (s.speaker ? '<span class="rd-spk">' + esc(s.speaker) + ':</span> ' : '') + esc(stripTokens(s.t)) + '</p>' + (tr ? '<p class="rd-str" lang="' + esc(GT.know) + '">' + esc(tr) + '</p>' : '');
          }).join('') + '</div>' : '') + '</li>';
    }).join('');
    return '<section class="rd-qs" aria-label="Questions about the text"><h3 class="section-title">Questions</h3><ol class="rd-qlist">' + h + '</ol>' +
      (done ? '<p class="rd-score" role="status">' + right + ' of ' + ps.questions.length + ' correct' + (done < ps.questions.length ? ' so far' : '') +
        ' <button type="button" class="btn ghost small" data-rd="reset-q">Try again</button></p>' : '') + '</section>';
  }
  function longLinksHTML(list) {
    return '<div class="rd-links">' + list.map(function (ps) {
      return '<a class="rd-link" href="' + readHref(ps) + '"><span class="rd-meta">' + esc((ps.level ? ps.level + ' · ' : '') + kindName(ps) + ' · ' + wordCount(ps) + ' words') + '</span><b lang="' + esc(GT.learn) + '">' + esc(passageTitle(ps)) + '</b></a>';
    }).join('') + '</div>';
  }

  function topicBoxHTML(tab, topic) {
    // The short passage opens on the topic page; long texts are linked, each has its own page.
    var list = passagesFor(tab, topic), ps = list.find(function (x) { return !ownPage(x); }), long = list.filter(isLong), models = list.filter(isModel);
    function links(label, l) { return l.length ? '<section class="box navy rd-box"><span class="label ice" style="margin:0">' + label + '</span>' + longLinksHTML(l) + '</section>' : ''; }
    var modelBox = links('Model texts for writing', models);
    if (!ps) return links('Read &amp; Listen', long) + modelBox;
    activate(ps);
    rd.fullPage = false;
    var sub = passageSubTitle(ps);
    return '<section class="box navy rd-box" id="rdBox">' +
      '<div class="box-head rd-head">' +
        '<div><span class="label ice" style="margin:0">Read &amp; Listen · ' + esc(kindName(ps)) + '</span>' +
        '<h3 class="rd-title"><span data-rd-title lang="' + esc(rd.stage === 'text' ? GT.learn : 'en') + '">' + esc(shownTitle(ps)) + '</span>' + (sub ? ' <span class="mono-muted" data-rd-sub' + (rd.stage === 'text' ? '' : ' hidden') + '>· ' + esc(sub) + '</span>' : '') + '</h3></div>' +
        '<div class="rd-head-acts">' +
          '<a class="btn ghost small" href="' + readHref(ps) + '">Full view</a>' +
          '<button type="button" class="btn small" data-rd="toggle-box" aria-expanded="' + rd.open + '">' + (rd.open ? 'Collapse' : 'Read passage') + '</button>' +
        '</div>' +
      '</div>' +
      (rd.open ? '<div class="rd-inner">' + passageBodyHTML(ps) + '</div>' : '') +
    '</section>' + links('Long texts with questions', long) + modelBox;
  }

  function refreshReader() {
    var ps = rd.activePassage, act = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.rd;
    if (ps && document.querySelectorAll) {
      document.querySelectorAll('[data-rd-title]').forEach(function (el) { el.textContent = shownTitle(ps); el.lang = rd.stage === 'text' ? GT.learn : 'en'; });
      document.querySelectorAll('[data-rd-sub]').forEach(function (el) { el.hidden = rd.stage !== 'text'; });
    }
    drawReader();
    // Playing redraws the controls: keep the keyboard focus on the same button.
    var again = /^(toggle-play|stop-play|toggle-tr|toggle-rec)$/.test(act || '') && document.querySelector('.rd-controls [data-rd="' + act + '"]');
    if (again && again.focus) again.focus({ preventScroll: true });
  }
  function drawReader() {
    var box = document.getElementById('rdBox');
    if (box && rd.activePassage) {
      var inner = box.querySelector('.rd-inner');
      if (rd.open) {
        if (!inner) {
          inner = document.createElement('div');
          inner.className = 'rd-inner';
          box.appendChild(inner);
        }
        inner.innerHTML = passageBodyHTML(rd.activePassage);
      } else if (inner) {
        inner.remove();
      }
      var tBtn = box.querySelector('[data-rd="toggle-box"]');
      if (tBtn) { tBtn.textContent = rd.open ? 'Collapse' : 'Read passage'; tBtn.setAttribute('aria-expanded', String(rd.open)); }
      return;
    }
    var pageEl = document.getElementById('rdPageBody');
    if (pageEl && rd.activePassage) pageEl.innerHTML = passageBodyHTML(rd.activePassage);
  }

  function playSentenceAt(idx) {
    var ps = rd.activePassage;
    if (!ps || idx < 0 || idx >= ps.sentences.length) {
      rd.playing = false; rd.paused = false; rd.sentIdx = -1;
      refreshReader();
      return;
    }
    var going = rd.playing && !rd.paused;
    rd.playing = true; rd.paused = false; rd.sentIdx = idx;
    var tok = ++rd.seqToken, count = document.querySelector('[data-rd-count]');
    // Text hidden: only the counter moves, so an answer being chosen is not redrawn under the learner's finger.
    if (going && rd.stage !== 'text' && count) count.textContent = countText(ps); else refreshReader();
    var row = document.querySelector('.rd-sent[data-rd-idx="' + idx + '"]');
    if (row && row.scrollIntoView) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    speakText(ps.sentences[idx].t, GT.learn, rd.rate, function () {
      if (tok !== rd.seqToken || !rd.playing || rd.paused) return;
      playSentenceAt(idx + 1);
    });
  }

  function stopPassagePlay() {
    rd.seqToken++;
    rd.playing = false;
    rd.paused = false;
    rd.sentIdx = -1;
    if (typeof speechSynthesis !== 'undefined') { try { speechSynthesis.cancel(); } catch (e) {} }
  }

  /** #/read — every long text of the learned language, by section; #/read/models — the model texts for writing. */
  function renderReadIndex(api, models) {
    var groups = { words: 'Words', it: 'Professional', expressions: 'Expressions', chunks: 'Expressions', literature: 'Expressions' }, out = {}, all = models ? modelTexts() : longTexts();
    all.forEach(function (ps) { var g = models ? kindName(ps) : 'Long texts · ' + groups[ps.tab]; (out[g] || (out[g] = [])).push(ps); });
    var dialogues = models ? [] : shortWithQuestions();
    if (dialogues.length) { out['Short dialogues'] = dialogues; all = all.concat(dialogues); }
    var h = api.crumbs('<a href="#/practice">Practice</a>') + '<header class="page-head rd-ph">' +
      (models ? '<h1>Model texts</h1><p class="lead">A writing task, phrases that help, a model answer and notes on how it is built.</p></header>'
        : '<h1>Texts &amp; dialogues</h1><p class="lead">Read or listen first, then answer the questions. Every highlighted word opens its card.</p></header>');
    if (!models && GT.books) h += GT.books.indexHTML();
    if (!all.length) h += '<div class="empty-state"><h3>No long texts yet</h3><p>Every topic page has a short passage or example sentences to read.</p></div>';
    Object.keys(out).forEach(function (g) {
      h += '<h3 class="section-title">' + g + '</h3><div class="grid">' + out[g].map(function (ps) {
        var tp = GT.topic && GT.topic(ps.tab, ps.topic);
        return '<a class="tile" href="' + readHref(ps) + '"><div class="tile-top"><span>' + esc(ps.level || '') + '</span><span class="ct">' + esc(kindName(ps)) + '</span></div>' +
          '<h4 lang="' + esc(GT.learn) + '">' + esc(passageTitle(ps)) + '</h4>' + (tp ? '<p>' + esc(tp.name) + '</p>' : '') + '<p class="rd-meta">' + esc(models ? wordCount(ps) + ' words' : longMeta(ps, true)) + '</p></a>';
      }).join('') + '</div>';
    });
    api.page(h, 'mid');
  }

  function renderRead(tab, topic, api, id) {
    stopAudioPlayer();
    if (tab === 'books' && topic) { stopPassagePlay(); GT.books.render(topic, api, id); return; }
    if (!tab || !topic) { stopPassagePlay(); renderReadIndex(api, tab === 'models'); return; }
    var ps = passageFor(tab, topic, id) || fallbackPassage(tab, topic);
    activate(ps);
    rd.open = true;
    rd.fullPage = true;
    var tp = GT.topic && GT.topic(tab, topic);
    var crumb = api.crumbs('<a href="#/' + encodeURIComponent(tab) + '/' + encodeURIComponent(topic) + '">' + esc(tp ? tp.name : topic) + '</a>');
    if (!ps) {
      api.page(crumb + '<div class="empty-state"><h3>No reading text here yet</h3><p>Add examples or words to this topic first.</p></div>', 'mid');
      return;
    }
    var h = crumb + '<header class="page-head rd-ph">' +
      '<h1 data-rd-title lang="' + esc(rd.stage === 'text' ? GT.learn : 'en') + '">' + esc(shownTitle(ps)) + '</h1>' +
      '<p class="rd-meta">' + esc(pageMeta(ps)) + '</p></header>' +
      '<div class="box rd-page" id="rdPageBody">' + passageBodyHTML(ps) + '</div>' +
      (ownPage(ps) ? '' : '<p class="rd-hint">Tap a highlighted word to open its card.</p>');
    if (api.foot) h += api.foot;
    var more = passagesFor(tab, topic).filter(function (x) { return x !== ps && ownPage(x); });
    if (more.length) h += '<h3 class="section-title">More in this topic</h3>' + longLinksHTML(more);
    api.page(h, 'mid');
  }

  /* ---------------- Hands-Free Audio / Shadowing Mode (#/audio) ---------------- */
  var au = {
    scope: 'due',
    items: [],
    idx: 0,
    playing: false,
    step: 'idle', // 'word' | 'pause' | 'meaning' | 'example'
    rate: 0.9,
    pauseSec: 3,
    sayMeaning: true,
    sayExample: true,
    shuffle: false,
    loop: true,
    timer: null,
    wakeLock: null,
    token: 0
  };

  function requestWakeLock() {
    try {
      if (typeof navigator !== 'undefined' && navigator.wakeLock && navigator.wakeLock.request && !au.wakeLock) {
        navigator.wakeLock.request('screen').then(function (wl) { au.wakeLock = wl; }).catch(function () {});
      }
    } catch (e) {}
  }
  function releaseWakeLock() {
    try { if (au.wakeLock && au.wakeLock.release) au.wakeLock.release().catch(function () {}); } catch (e) {}
    au.wakeLock = null;
  }

  function resolveAudioItems(scope) {
    // "Due" means due today, exactly as in Review.
    var S = GT.store, eod = new Date().setHours(23, 59, 59, 999), out = [], seen = Object.create(null);
    function pushItem(it) {
      if (!it || it.type === 'drill' || seen[it.id]) return;
      seen[it.id] = true;
      out.push(it);
    }
    if (!scope || scope === 'due') {
      if (S && S.data && S.data.cards) {
        Object.keys(S.data.cards).forEach(function (k) {
          var c = S.data.cards[k];
          if (!c || c.state === 'known' || (c.due || 0) > eod) return;
          var parsed = GT.parseCardKey ? GT.parseCardKey(k) : { id: k };
          pushItem(GT.byId && GT.byId[parsed.id]);
        });
      }
    } else if (scope === 'deck') {
      if (S && S.data && S.data.cards) {
        Object.keys(S.data.cards).forEach(function (k) {
          var parsed = GT.parseCardKey ? GT.parseCardKey(k) : { id: k };
          pushItem(GT.byId && GT.byId[parsed.id]);
        });
      }
    } else if (scope.indexOf('topic:') === 0) {
      var tp = scope.slice(6).split('.');
      if (tp[1] && tp[1] !== 'all') ((GT.members && GT.members[tp[0] + '.' + tp[1]]) || []).forEach(pushItem);
      else (GT.items || []).forEach(function (it) { if (GT.inTab ? GT.inTab(it, tp[0]) : it.tab === tp[0]) pushItem(it); });   // whole section, e.g. Review filter "words"
    } else if (scope.indexOf('root:') === 0) {
      var rid = scope.slice(5);
      ((GT.members && GT.members['roots.' + rid]) || []).forEach(pushItem);
    } else if (scope === 'all') {
      (GT.items || []).forEach(pushItem);
    }
    if (au.shuffle) {
      out = out.slice();
      for (var i = out.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = out[i]; out[i] = out[j]; out[j] = t;
      }
    }
    return out;
  }

  function stopAudioPlayer() {
    au.token++;
    au.playing = false;
    au.step = 'idle';
    if (au.timer) { clearTimeout(au.timer); au.timer = null; }
    if (typeof speechSynthesis !== 'undefined') { try { speechSynthesis.cancel(); } catch (e) {} }
    releaseWakeLock();
  }

  function runAudioCard() {
    if (!au.playing || !au.items.length) return;
    if (au.idx >= au.items.length) {
      if (au.loop) au.idx = 0;
      else { stopAudioPlayer(); refreshAudioUI(); return; }
    }
    var it = au.items[au.idx], tok = ++au.token;
    var wordText = (it.article ? it.article + ' ' : '') + plain(it.t);
    au.step = 'word';
    refreshAudioUI();
    requestWakeLock();

    speakText(wordText, GT.learn, au.rate, function () {
      if (tok !== au.token || !au.playing) return;
      au.step = 'pause';
      refreshAudioUI();
      var delay = Math.max(0, Number(au.pauseSec) || 0) * 1000;
      au.timer = setTimeout(function () {
        if (tok !== au.token || !au.playing) return;
        var afterMeaning = function () {
          if (tok !== au.token || !au.playing) return;
          var ex = it.examples && it.examples[0] && it.examples[0].t;
          if (au.sayExample && ex) {
            au.step = 'example';
            refreshAudioUI();
            speakText(ex, GT.learn, au.rate, function () {
              if (tok !== au.token || !au.playing) return;
              au.timer = setTimeout(function () { au.idx++; runAudioCard(); }, 650);
            });
          } else {
            au.timer = setTimeout(function () { au.idx++; runAudioCard(); }, 500);
          }
        };
        var mean = gl(it);
        if (au.sayMeaning && mean) {
          au.step = 'meaning';
          refreshAudioUI();
          speakText(mean, GT.know, Math.min(1.05, au.rate + 0.05), afterMeaning);
        } else {
          afterMeaning();
        }
      }, delay);
    });
  }

  function audioSourceOptions(curScope) {
    var opts = [
      ['due', 'Due for review'],
      ['deck', 'My deck (all added words)']
    ];
    if (GT.TOPICS) {
      (GT.TOPICS.words || []).forEach(function (t) {
        if (!t.hidden && (GT.members['words.' + t.id] || []).length) opts.push(['topic:words.' + t.id, 'Words · ' + t.name]);
      });
      (GT.TOPICS.it || []).forEach(function (t) {
        if (!t.hidden && (GT.members['it.' + t.id] || []).length) opts.push(['topic:it.' + t.id, 'Pro · ' + t.name]);
      });
    }
    if (curScope && !opts.some(function (o) { return o[0] === curScope; })) {
      opts.unshift([curScope, 'Current selection']);
    }
    return opts.map(function (o) {
      return '<option value="' + esc(o[0]) + '"' + (curScope === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
    }).join('');
  }

  function audioBodyHTML() {
    var cur = au.items[au.idx] || au.items[0];
    if (!cur) {
      return '<div class="empty-state"><h3>' + (au.scope === 'due' ? 'Nothing due for review' : 'No cards in this audio source') + '</h3><p>Pick another source above, for example a topic, or learn a few words first.</p></div>';
    }
    var ex = cur.examples && cur.examples[0];
    var stepLabel = au.step === 'word' ? 'Listening · Target word'
      : au.step === 'pause' ? 'Your turn · Repeat aloud…'
      : au.step === 'meaning' ? 'Meaning'
      : au.step === 'example' ? 'Example in context'
      : 'Ready to play';
    return '<div class="au-stage">' +
      '<div class="au-meta"><span class="label ice">' + esc(stepLabel) + '</span>' +
      '<span class="mono-muted">' + (au.idx + 1) + ' / ' + au.items.length + '</span></div>' +
      '<div class="au-word" lang="' + esc(GT.learn) + '">' + (cur.article ? '<span class="a-' + esc(cur.article) + '">' + esc(cur.article) + '</span> ' : '') + esc(plain(cur.t)) + '</div>' +
      '<div class="au-mean" lang="' + esc(GT.know) + '">' + esc(gl(cur)) + '</div>' +
      (ex ? '<div class="au-ex"><p class="ex-de" lang="' + esc(GT.learn) + '">' + esc(plain(ex.t)) + '</p>' +
        (gl(ex) ? '<p class="ex-tr" lang="' + esc(GT.know) + '">' + esc(gl(ex)) + '</p>' : '') + '</div>' : '') +
      (au.step === 'pause' ? '<div class="au-pulse" style="animation-duration:' + au.pauseSec + 's"><i></i></div>' : '<div class="au-pulse idle"><i></i></div>') +
      '<div class="au-transport">' +
        '<button type="button" class="btn" data-au="prev">← Prev</button>' +
        '<button type="button" class="btn primary" data-au="toggle">' + (au.playing ? 'Pause' : 'Play →') + '</button>' +
        '<button type="button" class="btn" data-au="next">Next →</button>' +
      '</div>' +
    '</div>';
  }

  function refreshAudioUI() {
    var el = document.getElementById('auStageWrap');
    if (el) el.innerHTML = audioBodyHTML();
  }

  function renderAudio(scope, api) {
    stopPassagePlay();
    // Opened without a source: due cards, else the deck, else the first topic. The Source menu shows which one it is.
    var firstTopic = GT.TOPICS && GT.TOPICS.words && GT.TOPICS.words[0];
    var targetScope = scope || ['due', 'deck'].find(function (s) { return resolveAudioItems(s).length; }) || (firstTopic ? 'topic:words.' + firstTopic.id : 'due');
    // Rebuild the list when the source or the learned language changed (cached items belong to one pack).
    if (au.scope !== targetScope || !au.items.length || au.lang !== GT.learn) {
      stopAudioPlayer();
      au.lang = GT.learn;
      au.scope = targetScope;
      au.idx = 0;
      au.items = resolveAudioItems(au.scope);
    }
    var crumb = api.crumbs('<a href="#/practice">Practice</a> · Hands-free Audio');
    var h = crumb + '<header class="page-head"><span class="eyebrow">Shadowing Player · ' + esc((GT.LANGS[GT.learn] || {}).name || GT.learn) + '</span>' +
      '<h1>Hands-free Audio</h1><p class="lead">Hear the word, repeat it aloud during the shadowing pause, then check the meaning and an example — eyes off the screen.</p></header>' +
      '<div class="box au-settings">' +
        '<div class="studio-grid">' +
          '<label class="st-field"><span class="label">Source</span><select id="auSource">' + audioSourceOptions(au.scope) + '</select></label>' +
          '<label class="st-field"><span class="label">Shadowing pause</span><select id="auPause">' +
            [0, 1.5, 3, 5].map(function (s) { return '<option value="' + s + '"' + (au.pauseSec === s ? ' selected' : '') + '>' + (s === 0 ? 'No pause' : s + ' s repeat pause') + '</option>'; }).join('') +
          '</select></label>' +
          '<label class="st-field"><span class="label">Speed</span><select id="auRate">' +
            [0.75, 0.9, 1.0, 1.15].map(function (r) { return '<option value="' + r + '"' + (Math.abs(au.rate - r) < 0.01 ? ' selected' : '') + '>' + r + '×</option>'; }).join('') +
          '</select></label>' +
          '<div class="au-checks">' +
            '<label class="st-check"><input type="checkbox" id="auMean"' + (au.sayMeaning ? ' checked' : '') + '><span>Speak meaning</span></label>' +
            '<label class="st-check"><input type="checkbox" id="auEx"' + (au.sayExample ? ' checked' : '') + '><span>Speak example</span></label>' +
            '<label class="st-check"><input type="checkbox" id="auShuf"' + (au.shuffle ? ' checked' : '') + '><span>Shuffle</span></label>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="box" id="auStageWrap">' + audioBodyHTML() + '</div>';
    api.page(h, 'mid');
  }

  /* ---------------- Global event delegation ---------------- */
  if (typeof document !== 'undefined') {
    document.addEventListener('click', function (e) {
      var rBtn = e.target.closest && e.target.closest('[data-rd]');
      if (rBtn) {
        var act = rBtn.dataset.rd;
        if (act === 'toggle-box') { rd.open = !rd.open; if (!rd.open) stopPassagePlay(); refreshReader(); }
        else if (act === 'toggle-rec') { rd.showRec = !rd.showRec; if (!rd.showRec && GT.record) GT.record.hush(); refreshReader(); }
        else if (act === 'toggle-tr') { if (ownPage(rd.activePassage)) rd.showTrLong = !rd.showTrLong; else rd.showTr = !rd.showTr; refreshReader(); }
        else if (act === 'listen-first' || act === 'to-ask' || act === 'to-text') {
          if (act !== 'to-ask') stopPassagePlay();
          if (act === 'listen-first') { rd.answers = {}; rd.selectedItemId = null; }
          if (act === 'to-text' && rd.stage === 'ask') rd.askOpen = true;
          rd.stage = act === 'listen-first' ? 'listen' : act === 'to-ask' ? 'ask' : 'text';
          refreshReader();
          var top = document.querySelector('.rd-steps, .rd-controls'), foc = act === 'to-ask' ? document.querySelector('.rd-q .opt') : document.querySelector('.rd-controls [data-rd="toggle-play"]');
          if (top && top.scrollIntoView) top.scrollIntoView({ block: 'nearest' });
          if (foc && foc.focus) foc.focus({ preventScroll: true });
        }
        else if (act === 'show-q') { rd.askOpen = true; refreshReader(); var fq = document.querySelector('.rd-q .opt'); if (fq && fq.focus) fq.focus({ preventScroll: true }); }
        else if (act === 'answer') {
          var qi = Number(rBtn.dataset.q);
          if (rd.answers[qi] == null) rd.answers[qi] = Number(rBtn.dataset.o);
          refreshReader();
          var ev = document.querySelector('.rd-q[data-rd-q="' + qi + '"] .rd-ev');
          if (ev && ev.focus) ev.focus({ preventScroll: true });   // the clicked button is disabled now
        }
        else if (act === 'show-model') {
          rd.showModel = true; refreshReader();
          var mh = document.getElementById('rdModel'); if (mh && mh.focus) mh.focus();
        }
        else if (act === 'reset-q') { rd.answers = {}; refreshReader(); }
        else if (act === 'toggle-play') {
          if (GT.record) GT.record.hush();
          if (!rd.playing) playSentenceAt(rd.sentIdx >= 0 ? rd.sentIdx : 0);
          else if (rd.paused) { playSentenceAt(rd.sentIdx >= 0 ? rd.sentIdx : 0); }
          else { rd.paused = true; rd.seqToken++; if (typeof speechSynthesis !== 'undefined') try { speechSynthesis.cancel(); } catch (err) {} refreshReader(); }
        }
        else if (act === 'stop-play') { stopPassagePlay(); refreshReader(); }
        else if (act === 'play-from') { if (GT.record) GT.record.hush(); playSentenceAt(Number(rBtn.dataset.idx) || 0); }
        else if (act === 'tok') {
          if (e.ctrlKey || e.metaKey || e.shiftKey) return;   // new tab: the full card
          e.preventDefault();
          var id = rBtn.dataset.id;
          var si = Number(rBtn.dataset.idx) || 0;
          rd.selectedItemId = rd.selectedItemId === id && rd.selectedSent === si ? null : id;
          rd.selectedSent = si;
          refreshReader();
        }
        else if (act === 'close-pop') { rd.selectedItemId = null; refreshReader(); }
        else if (act === 'speak-pop') {
          var it = GT.byId && GT.byId[rBtn.dataset.id];
          if (it) speakText((it.article ? it.article + ' ' : '') + plain(it.t), GT.learn, rd.rate);
        }
        else if (act === 'add-item' && GT.store && GT.fsrs) {
          var now = GT.now ? GT.now() : Date.now(), wid = rBtn.dataset.id;
          var hadBefore = GT.store.hasAnyCard ? GT.store.hasAnyCard(wid) : false;
          if (GT.store.addItemToReview) GT.store.addItemToReview(wid, now);
          else {
            var c = GT.fsrs.newCard(now); c.added = now;
            GT.store.setCard(GT.cardKey(wid, 'rec'), c);
            var c2 = GT.fsrs.newCard(now); c2.added = now;
            GT.store.setCard(GT.cardKey(wid, 'prod'), c2);
          }
          if (!hadBefore && GT.store.logActivity) GT.store.logActivity('learned');
          if (GT.toast) GT.toast('Added to Review');
          refreshReader();
        }
        else if (act === 'know-item' && GT.store) {
          var now2 = GT.now ? GT.now() : Date.now(), kid = rBtn.dataset.id;
          var hadBefore2 = GT.store.hasAnyCard ? GT.store.hasAnyCard(kid) : false;
          if (GT.store.setItemKnown) GT.store.setItemKnown(kid, now2);
          else {
            GT.store.setCard(GT.cardKey(kid, 'rec'), { state: 'known', known: now2, last: now2, added: now2 });
            GT.store.setCard(GT.cardKey(kid, 'prod'), { state: 'known', known: now2, last: now2, added: now2 });
          }
          if (!hadBefore2 && GT.store.logActivity) GT.store.logActivity('learned');
          if (GT.toast) GT.toast('Marked as known');
          refreshReader();
        }
        return;
      }

      var aBtn = e.target.closest && e.target.closest('[data-au]');
      if (aBtn) {
        var aAct = aBtn.dataset.au;
        if (aAct === 'toggle') {
          if (au.playing) { stopAudioPlayer(); refreshAudioUI(); }
          else { au.playing = true; runAudioCard(); }
        } else if (aAct === 'prev') {
          var was = au.playing; stopAudioPlayer();
          au.idx = au.items.length ? (au.idx - 1 + au.items.length) % au.items.length : 0;
          if (was) { au.playing = true; runAudioCard(); } else refreshAudioUI();
        } else if (aAct === 'next') {
          var was2 = au.playing; stopAudioPlayer();
          au.idx = au.items.length ? (au.idx + 1) % au.items.length : 0;
          if (was2) { au.playing = true; runAudioCard(); } else refreshAudioUI();
        }
      }
    });

    document.addEventListener('change', function (e) {
      var t = e.target;
      if (!t) return;
      if (t.hasAttribute && t.hasAttribute('data-rd-rate')) {
        rd.rate = Number(t.value) || 0.9;
      } else if (t.id === 'auSource') {
        stopAudioPlayer(); au.scope = t.value; au.lang = GT.learn; au.idx = 0; au.items = resolveAudioItems(au.scope); refreshAudioUI();
      } else if (t.id === 'auPause') {
        au.pauseSec = Number(t.value) || 0;
      } else if (t.id === 'auRate') {
        au.rate = Number(t.value) || 0.9;
      } else if (t.id === 'auMean') {
        au.sayMeaning = !!t.checked;
      } else if (t.id === 'auEx') {
        au.sayExample = !!t.checked;
      } else if (t.id === 'auShuf') {
        var was = au.playing; stopAudioPlayer(); au.shuffle = !!t.checked; au.idx = 0; au.items = resolveAudioItems(au.scope);
        if (was) { au.playing = true; runAudioCard(); } else refreshAudioUI();
      }
    });
  }

  GT.reading = {
    speak: function (text, lang, onEnd, rate, onWord, volume) { speakText(text, lang, rate || rd.rate, onEnd, onWord, volume); },
    topicBoxHTML: topicBoxHTML,
    renderRead: renderRead,
    renderAudio: renderAudio,
    passageFor: passageFor,
    passagesFor: passagesFor,
    longTexts: longTexts,
    modelTexts: modelTexts,
    /** Silence, with the page staying as it is. */
    quiet: function () { var was = rd.playing; stopPassagePlay(); stopAudioPlayer(); if (was) refreshReader(); },
    stop: function () { stopPassagePlay(); stopAudioPlayer(); rd.selectedItemId = null; }
  };
})();
