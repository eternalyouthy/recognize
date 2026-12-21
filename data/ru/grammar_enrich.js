/* Russian GRAMMAR enrichment:
 * 1) Reference tables for the 5 lessons missing them (chtoby, impersonal, budushchee, svoi-ili-ego, uslovie-by).
 * 2) Pitfalls for the 3 lessons missing them (budushchee, svoi-ili-ego, uslovie-by).
 * 3) Extra drills on small lessons (conjugation, past, imperative, numerals, motion_prefixes) so all reach >= 8 drills.
 * 4) 18 reorder (sentence-building) drills across word_order and core syntax lessons. */
(function () {
  'use strict';
  var P = GT._target;
  if (!P || !P.grammar) return;

  function patch(id, o) {
    var pg = P.grammar[id];
    if (!pg) { P.loadErrors.push('ru/grammar_enrich: missing page ' + id); return; }
    if (o.tables && o.tables.length) pg.tables = (pg.tables || []).concat(o.tables);
    if (o.pitfalls && o.pitfalls.length) pg.pitfalls = (pg.pitfalls || []).concat(o.pitfalls);
    pg.drills = pg.drills || [];
    (o.drills || []).forEach(function (d) {
      GT.registerDrill(d, 'grammar', id);
      pg.drills.push(d);
    });
  }

  /* ---- 1. Missing tables (5 lessons) ---- */
  patch('chtoby', {
    tables: [{
      caption: { en: 'что́бы — Infinitive vs Past tense', de: 'что́бы — Infinitiv vs. Präteritum' },
      head: { en: ['Subjects', 'Structure after что́бы', 'Example'], de: ['Subjekte', 'Form nach что́бы', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        en: [
          ['Same subject', 'что́бы + infinitive', 'Я прие́хал, что́бы уви́деть тебя́'],
          ['Different subjects', 'что́бы + past (-л/-ла/-ли)', 'Я хочу́, что́бы ты прие́хал(а)'],
          ['Impersonal / general', 'что́бы + infinitive', 'Ну́жно вре́мя, что́бы всё поня́ть']
        ],
        de: [
          ['Gleiches Subjekt', 'что́бы + Infinitiv', 'Я прие́хал, что́бы уви́деть тебя́'],
          ['Verschiedene Subjekte', 'что́бы + Präteritum (-л/-ла/-ли)', 'Я хочу́, что́бы ты прие́хал(а)'],
          ['Unpersönlich / allgemein', 'что́бы + Infinitiv', 'Ну́жно вре́мя, что́бы всё поня́ть']
        ]
      }
    }],
    drills: [
      { id: 'ru-ge-chto-re1', kind: 'reorder',
        q: { en: 'Build: I want him to call tomorrow.', de: 'Bilde: Ich möchte, dass er morgen anruft.' },
        tokens: ['чт+обы', 'хоч+у,', 'позвон+ил', 'он', 'Я', 'з+автра'],
        answer: 'Я хоч+у, чт+обы он позвон+ил з+автра', accepted: ['Я хочу, чтобы он завтра позвонил', 'Я хочу, чтобы завтра он позвонил'],
        explain: { en: 'Different subjects (я ≠ он) require past tense (позвони́л) after что́бы.', de: 'Verschiedene Subjekte → Präteritum (позвони́л) nach что́бы.' } },
      { id: 'ru-ge-chto-re2', kind: 'reorder',
        q: { en: 'Build: We came to help you.', de: 'Bilde: Wir sind gekommen, um dir zu helfen.' },
        tokens: ['теб+е', 'пришл+и,', 'пом+очь', 'Мы', 'чт+обы'],
        answer: 'Мы пришл+и, чт+обы пом+очь теб+е',
        explain: { en: 'Same subject (мы = мы) takes что́бы + infinitive (помо́чь).', de: 'Gleiches Subjekt → что́бы + Infinitiv.' } }
    ]
  });

  patch('impersonal', {
    tables: [{
      caption: { en: 'Common impersonal patterns (Dative experiencer)', de: 'Häufige unpersönliche Muster (Dativ)' },
      head: { en: ['Pattern', 'Tense change', 'Example'], de: ['Muster', 'Zeitwechsel', 'Beispiel'] },
      deCols: [0, 2],
      rows: {
        en: [
          ['Кому́ + на́до / ну́жно + inf.', 'бы́ло / бу́дет + на́до', 'Мне ну́жно идти́. / Мне ну́жно бы́ло идти́.'],
          ['Кому́ + мо́жно / нельзя́ + inf.', 'бы́ло / бу́дет + мо́жно', 'Здесь нельзя́ кури́ть.'],
          ['Кому́ + хо́лодно / гру́стно / интере́сно', 'бы́ло / бу́дет + adv.', 'Ей бы́ло интере́сно чита́ть.'],
          ['Кому́ + хо́чется / прихо́дится', 'хоте́лось / пришло́сь', 'Нам пришло́сь подожда́ть.']
        ],
        de: [
          ['Кому́ + на́до / ну́жно + Inf.', 'бы́ло / бу́дет + на́до', 'Мне ну́жно идти́. / Мне ну́жно бы́ло идти́.'],
          ['Кому́ + мо́жно / нельзя́ + Inf.', 'бы́ло / бу́дет + мо́жно', 'Здесь нельзя́ кури́ть.'],
          ['Кому́ + хо́лодно / гру́стно / интере́сно', 'бы́ло / бу́дет + Adv.', 'Ей бы́ло интере́сно чита́ть.'],
          ['Кому́ + хо́чется / прихо́дится', 'хоте́лось / пришло́сь', 'Нам пришло́сь подожда́ть.']
        ]
      }
    }],
    drills: [
      { id: 'ru-ge-imp-re1', kind: 'reorder',
        q: { en: 'Build: I felt cold in the room yesterday.', de: 'Bilde: Mir war gestern im Zimmer kalt.' },
        tokens: ['к+омнате', 'б+ыло', 'Мне', 'вчер+а', 'х+олодно', 'в'],
        answer: 'Мне вчер+а б+ыло х+олодно в к+омнате', accepted: ['Мне вчера было в комнате холодно', 'Мне вчера в комнате было холодно', 'Мне было вчера холодно в комнате', 'Мне было холодно вчера в комнате'],
        explain: { en: 'Impersonal past uses neuter бы́ло + short adverb in -о with Dative мне.', de: 'Unpersönliches Präteritum: мне + бы́ло + Adverb auf -о.' } },
      { id: 'ru-ge-imp-re2', kind: 'reorder',
        q: { en: 'Build: We had to wait for the bus.', de: 'Bilde: Wir mussten auf den Bus warten.' },
        tokens: ['пришл+ось', 'авт+обус', 'Нам', 'ждать'],
        answer: 'Нам пришл+ось ждать авт+обус',
        explain: { en: 'Dative нам + пришло́сь (neuter past of прийти́сь) + infinitive.', de: 'Dativ нам + пришло́сь + Infinitiv.' } }
    ]
  });

  patch('budushchee', {
    tables: [{
      caption: { en: 'Compound Future (Impf.) vs Simple Future (Pf.)', de: 'Zusammengesetzte (Impf.) vs. einfache Zukunft (Pf.)' },
      head: { en: ['Aspect', 'Formation', 'Meaning'], de: ['Aspekt', 'Bildung', 'Bedeutung'] },
      deCols: [0, 1],
      rows: {
        en: [
          ['Imperfective (process / habit)', 'бу́ду / бу́дешь / бу́дут + impf. inf.', 'За́втра я бу́ду рабо́тать весь день.'],
          ['Perfective (single result)', 'conjugated perfective stem (no бу́ду!)', 'За́втра я сде́лаю отчёт к пяти́.']
        ],
        de: [
          ['Imperfektiv (Vorgang / Gewohnheit)', 'бу́ду / бу́дешь / бу́дут + impf. Inf.', 'За́втра я бу́ду рабо́тать весь день.'],
          ['Perfektiv (einmaliges Ergebnis)', 'konjugierter pf. Stamm (ohne бу́ду!)', 'За́втра я сде́лаю отчёт к пяти́.']
        ]
      }
    }],
    pitfalls: [
      {
        title: { en: 'Never combine бу́ду + perfective infinitive', de: 'Nie бу́ду + perfektiver Infinitiv' },
        html: { en: '<span class="wrong">Я бу́ду купи́ть биле́т.</span> → <span class="right">Я куплю́ биле́т</span> (result) or <span class="right">Я бу́ду покупа́ть</span> (process).', de: '<span class="wrong">Я бу́ду купи́ть биле́т.</span> → <span class="right">Я куплю́ биле́т</span> (Ergebnis) oder <span class="right">Я бу́ду покупа́ть</span> (Vorgang).' }
      }
    ],
    drills: [
      { id: 'ru-ge-bud-re1', kind: 'reorder',
        q: { en: 'Build: Tomorrow evening I will be reading a book.', de: 'Bilde: Morgen Abend werde ich ein Buch lesen.' },
        tokens: ['в+ечером', 'б+уду', 'кн+игу', 'З+автра', 'чит+ать', 'я'],
        answer: 'З+автра в+ечером я б+уду чит+ать кн+игу',
        explain: { en: 'Process in the future takes бу́ду + imperfective infinitive (чита́ть).', de: 'Vorgang in der Zukunft: бу́ду + imperfektiver Infinitiv.' } }
    ]
  });

  patch('svoi-ili-ego', {
    tables: [{
      caption: { en: 'свой vs мой / его́ / её / их', de: 'свой vs. мой / его́ / её / их' },
      head: { en: ['Subject', 'Owned by subject', 'Owned by someone else'], de: ['Subjekt', 'Gehört dem Subjekt', 'Gehört jemand anderem'] },
      deCols: [1, 2],
      rows: {
        en: [
          ['Я (1st sg)', 'Я взял свою́ / мою́ су́мку', 'Я взял его́ су́мку'],
          ['Он (3rd sg)', 'Он взял свою́ су́мку (own)', 'Он взял его́ су́мку (another man’s!)'],
          ['Она́ (3rd sg)', 'Она́ лю́бит свою́ рабо́ту', 'Она́ чита́ет её письмо́ (another woman’s!)'],
          ['Они́ (3rd pl)', 'Они́ прода́ли свой дом', 'Они́ прода́ли их дом (not theirs!)']
        ],
        de: [
          ['Я (1. Sg.)', 'Я взял свою́ / мою́ су́мку', 'Я взял его́ су́мку'],
          ['Он (3. Sg.)', 'Он взял свою́ су́мку (eigene)', 'Он взял его́ су́мку (fremde!)'],
          ['Она́ (3. Sg.)', 'Она́ лю́бит свою́ рабо́ту', 'Она́ чита́ет её письмо́ (fremder Brief!)'],
          ['Они́ (3. Pl.)', 'Они́ прода́ли свой дом', 'Они́ прода́ли их дом (fremdes Haus!)']
        ]
      }
    }],
    pitfalls: [
      {
        title: { en: 'Never use свой as the subject', de: 'свой steht nie als Subjekt im Nominativ' },
        html: { en: '<span class="wrong">Свой брат прие́хал.</span> → <span class="right">Его́ / Мой брат прие́хал.</span>', de: '<span class="wrong">Свой брат прие́хал.</span> → <span class="right">Его́ / Мой брат прие́хал.</span>' }
      }
    ],
    drills: [
      { id: 'ru-ge-svoi-re1', kind: 'reorder',
        q: { en: 'Build: Anna lost her own passport.', de: 'Bilde: Anna hat ihren eigenen Pass verloren.' },
        tokens: ['п+аспорт', '+Анна', 'свой', 'потер+яла'],
        answer: '+Анна потер+яла свой п+аспорт',
        explain: { en: 'Subject А́нна owns the passport → reflexive свой, NOT её.', de: 'Das Subjekt А́нна ist Besitzerin → свой statt её.' } }
    ]
  });

  patch('uslovie-by', {
    tables: [{
      caption: { en: 'Real (е́сли + Pres./Fut.) vs Unreal (е́сли бы + Past)', de: 'Real (е́сли + Präs./Fut.) vs. Irreal (е́сли бы + Prät.)' },
      head: { en: ['Type', 'Condition', 'Result'], de: ['Typ', 'Bedingung', 'Folge'] },
      deCols: [1, 2],
      rows: {
        en: [
          ['Real', 'Е́сли пойдёт дождь,', 'мы оста́немся до́ма.'],
          ['Unreal (present/future)', 'Е́сли бы у меня́ бы́ло вре́мя,', 'я бы пошёл с ва́ми.'],
          ['Unreal (past)', 'Е́сли бы ты позвони́л вчера́,', 'мы бы встре́тились.']
        ],
        de: [
          ['Real', 'Е́сли пойдёт дождь,', 'мы оста́немся до́ма.'],
          ['Irreal (Gegenwart/Zukunft)', 'Е́сли бы у меня́ бы́ло вре́мя,', 'я бы пошёл с ва́ми.'],
          ['Irreal (Vergangenheit)', 'Е́сли бы ты позвони́л вчера́,', 'мы бы встре́тились.']
        ]
      }
    }],
    pitfalls: [
      {
        title: { en: 'Always past tense with бы', de: 'Nach бы immer Präteritum' },
        html: { en: '<span class="wrong">Е́сли бы я могу́…</span> → <span class="right">Е́сли бы я мог / могла́…</span> Verbs with бы always take the past -л form.', de: '<span class="wrong">Е́сли бы я могу́…</span> → <span class="right">Е́сли бы я мог / могла́…</span>' }
      }
    ],
    drills: [
      { id: 'ru-ge-by-re1', kind: 'reorder',
        q: { en: 'Build: If I had known, I would have stayed.', de: 'Bilde: Wenn ich es gewusst hätte, wäre ich geblieben.' },
        tokens: ['бы', 'ост+ался', '+Если', 'я', 'я', 'бы', 'знал,'],
        answer: '+Если бы я знал, я бы ост+ался',
        explain: { en: 'Both clauses require past tense + particle бы.', de: 'In beiden Teilsätzen stehen Präteritum + бы.' } }
    ]
  });

  /* ---- 2. Expand the 5 small lessons to >= 8 drills ---- */
  patch('conjugation', {
    drills: [
      { id: 'ru-ge-conj-6', kind: 'choice', q: { en: 'Мы ___ (говори́ть) по-ру́сски ка́ждый день.', de: 'Мы ___ (говори́ть) по-ру́сски ка́ждый день.' },
        options: ['говор+им', 'говор+ем', 'говор+ите'], answer: 0,
        explain: { en: '2nd conjugation (-и-) takes -им for мы.', de: '2. Konjugation (-и-): мы + -им.' } },
      { id: 'ru-ge-conj-7', kind: 'gap', q: { en: 'Они́ ___ (писа́ть, пи́шут) но́вый прое́кт.', de: 'Они́ ___ (писа́ть) но́вый прое́кт.' },
        answer: 'п+ишут', accepted: ['пишут'],
        explain: { en: 'Consonant alternation с → ш in all forms: пишу́, пи́шешь, пи́шут.', de: 'Konsonantenwechsel с → ш: пишу́ … пи́шут.' } },
      { id: 'ru-ge-conj-8', kind: 'reorder', q: { en: 'Build: Where do your friends live?', de: 'Bilde: Wo wohnen deine Freunde?' },
        tokens: ['друзь+я?', 'жив+ут', 'Где', 'тво+и'], answer: 'Где жив+ут тво+и друзь+я?',
        explain: { en: 'живу́т = 3rd pl. of жить (1st conjugation).', de: 'живу́т = 3. Pl. von жить.' } }
    ]
  });

  patch('past', {
    drills: [
      { id: 'ru-ge-past-6', kind: 'choice', q: { en: 'Вчера́ на́ша гру́ппа ___ (пойти́) в музе́й.', de: 'Вчера́ на́ша гру́ппа ___ (пойти́) в музе́й.' },
        options: ['пошл+а', 'пошёл', 'пошл+и'], answer: 0,
        explain: { en: 'гру́ппа is feminine → пошла́.', de: 'гру́ппа ist feminin → пошла́.' } },
      { id: 'ru-ge-past-7', kind: 'gap', q: { en: 'Он ___ (нести́) тяжёлую су́мку домо́й.', de: 'Он ___ (нести́) тяжёлую су́мку домо́й.' },
        answer: 'нёс',
        explain: { en: 'Masculine past of нести́ drops -л: нёс.', de: 'Maskulinum Präteritum von нести́ ohne -л: нёс.' } },
      { id: 'ru-ge-past-8', kind: 'reorder', q: { en: 'Build: She could not find her keys.', de: 'Bilde: Sie konnte ihre Schlüssel nicht finden.' },
        tokens: ['ключ+и', 'не', 'найт+и', 'Он+а', 'смогл+а'], answer: 'Он+а не смогл+а найт+и ключ+и',
        explain: { en: 'Feminine past of смочь is смогла́ (from stem мог-).', de: 'Femininum Präteritum von смочь: смогла́.' } }
    ]
  });

  patch('imperative', {
    drills: [
      { id: 'ru-ge-imp-6', kind: 'choice', q: { en: 'Пожа́луйста, ___ (дать) мне стака́н воды́.', de: 'Пожа́луйста, ___ (дать) мне стака́н воды́.' },
        options: ['д+айте', 'дав+ал', 'д+али'], answer: 0,
        explain: { en: 'Polite plural/вы imperative of дать → да́йте.', de: 'Höfliche Form (вы) von дать → да́йте.' } },
      { id: 'ru-ge-imp-7', kind: 'gap', q: { en: 'Не ___ (забы́ть, ты)! За́втра экза́мен.', de: 'Не ___ (забы́ть, ты)! За́втра экза́мен.' },
        answer: 'заб+удь', accepted: ['забудь'],
        explain: { en: 'Future stem забу́д- drops ending → забу́дь (softened with ь).', de: 'Stamm забу́д- → Imperativ забу́дь.' } },
      { id: 'ru-ge-imp-8', kind: 'reorder', q: { en: 'Build: Let us start the meeting now.', de: 'Bilde: Lasst uns die Besprechung jetzt beginnen.' },
        tokens: ['встр+ечу', 'начнём', 'сейч+ас', 'Дав+ай'], answer: 'Дав+ай начнём встр+ечу сейч+ас', accepted: ['Давай сейчас начнём встречу', 'Давай начнём сейчас встречу'],
        explain: { en: 'Дава́й + 1st pl. future forms “let’s …”.', de: 'Дава́й + 1. Pl. Futur = „lasst uns …“.' } }
    ]
  });

  patch('numerals', {
    drills: [
      { id: 'ru-ge-num-6', kind: 'choice', q: { en: 'В аудито́рии два́дцать ___ (студе́нт).', de: 'В аудито́рии два́дцать ___ (студе́нт).' },
        options: ['чет+ыре студ+ента', 'чет+ыре студ+ентов', 'четырёх студ+ента'], answer: 0,
        explain: { en: '24 ends in 4 → Genitive singular (четы́ре студе́нта).', de: 'Nach 2, 3, 4 steht Genitiv Singular: четы́ре студе́нта.' } },
      { id: 'ru-ge-num-7', kind: 'gap', q: { en: 'Биле́т сто́ит ___ (500) рубле́й.', de: 'Биле́т сто́ит ___ (500) рубле́й.' },
        answer: 'пятьс+от', accepted: ['пятьсот'],
        explain: { en: '500 = пятьсо́т (from пять + сот).', de: '500 = пятьсо́т.' } },
      { id: 'ru-ge-num-8', kind: 'reorder', q: { en: 'Build: I have only two hours left.', de: 'Bilde: Mir bleiben nur noch zwei Stunden.' },
        tokens: ['час+а', 'У', 'два', 'ост+алось', 'мен+я', 'т+олько'], answer: 'У мен+я ост+алось т+олько два час+а', accepted: ['У меня только два часа осталось'],
        explain: { en: 'Neuter verb оста́лось + 2–4 takes Genitive singular: два часа́.', de: 'Nach два steht Genitiv Singular: два часа́.' } }
    ]
  });

  patch('motion_prefixes', {
    drills: [
      { id: 'ru-ge-mp-6', kind: 'choice', q: { en: 'По́езд ___ (arrive) на пе́рвый путь че́рез пять мину́т.', de: 'По́езд ___ (ankommen) на пе́рвый путь че́рез пять мину́т.' },
        options: ['придёт', 'уйдёт', 'перейдёт'], answer: 0,
        explain: { en: 'при- marks arrival; у- departure; пере- crossing.', de: 'при- = Ankunft; у- = Weggehen; пере- = Überqueren.' } },
      { id: 'ru-ge-mp-7', kind: 'gap', q: { en: 'Не могу́ дозва́ться — он то́лько что ___ (вы́йти) из о́фиса.', de: 'Он то́лько что ___ (вы́йти) из о́фиса.' },
        answer: 'в+ышел', accepted: ['вышел'],
        explain: { en: 'вы́- + идти́ → вы́шел (exited out of).', de: 'вы́- + идти́ → вы́шел (hinausgegangen).' } },
      { id: 'ru-ge-mp-8', kind: 'reorder', q: { en: 'Build: Drop by my place on your way home.', de: 'Bilde: Komm auf dem Heimweg kurz bei mir vorbei.' },
        tokens: ['ко', 'по', 'Зайд+и', 'мне', 'дор+оге', 'дом+ой'], answer: 'Зайд+и ко мне по дор+оге дом+ой', accepted: ['Зайди по дороге домой ко мне'],
        explain: { en: 'за- + идти́ → зайти́ ко мне (brief stop on the way).', de: 'зайти́ ко мне = kurz vorbeischauen.' } }
    ]
  });

  /* ---- 3. Word order & syntax reorder drills (reaching >= 18 total RU reorder drills) ---- */
  patch('word_order', {
    drills: [
      { id: 'ru-ge-wo-re1', kind: 'reorder',
        q: { en: 'Theme → rheme ("Who wrote this letter?" — Focus on the author at the end):', de: 'Thema → Rhema („Wer hat diesen Brief geschrieben?“ — Fokus am Ende):' },
        tokens: ['П+авел', 'напис+ал', '+Это', 'письм+о'],
        answer: '+Это письм+о напис+ал П+авел',
        explain: { en: 'New information (the answer "Па́вел") moves to sentence-final position in Russian.', de: 'Neue Information (das Rhema „Па́вел“) steht im Russischen am Satzende.' } },
      { id: 'ru-ge-wo-re2', kind: 'reorder',
        q: { en: 'Neutral order: My brother works in Berlin.', de: 'Neutrale Stellung: Mein Bruder arbeitet in Berlin.' },
        tokens: ['в', 'Берл+ине', 'раб+отает', 'Мой', 'брат'],
        answer: 'Мой брат раб+отает в Берл+ине',
        explain: { en: 'Known subject (Мой брат) → verb → new location (в Берли́не).', de: 'Subjekt (Thema) → Verb → Ort (Rhema).' } },
      { id: 'ru-ge-wo-re3', kind: 'reorder',
        q: { en: 'Time/place frame first: Yesterday evening an interesting lecture took place here.', de: 'Zeit/Ort voran: Gestern Abend fand hier ein interessanter Vortrag statt.' },
        tokens: ['состо+ялась', 'Вчер+а', 'интер+есная', 'л+екция', 'здесь', 'в+ечером'],
        answer: 'Вчер+а в+ечером здесь состо+ялась интер+есная л+екция',
        explain: { en: 'Time/place setting opens the sentence; new subject comes at the end.', de: 'Zeit/Ort als Rahmen am Anfang; das neue Subjekt rückt ans Ende.' } },
      { id: 'ru-ge-wo-re4', kind: 'reorder',
        q: { en: 'Emphatic contrast: Specifically THIS book I liked most.', de: 'Betonter Kontrast: Genau DIESES Buch hat mir am besten gefallen.' },
        tokens: ['понр+авилась', '+Именно', 'мне', 'кн+ига', '+эта', 'всег+о', 'б+ольше'],
        answer: '+Именно +эта кн+ига мне понр+авилась б+ольше всег+о',
        explain: { en: 'Particle и́менно fronts the contrasted element (+эта кн+ига).', de: 'Die Partikel и́менно hebt das kontrastierte Glied am Anfang hervor.' } },
      { id: 'ru-ge-wo-re5', kind: 'reorder',
        q: { en: 'Indirect yes/no question with ли: Tell me whether the store is open today.', de: 'Indirekte Ja/Nein-Frage mit ли: Sag mir, ob das Geschäft heute geöffnet ist.' },
        tokens: ['сег+одня', 'ли', 'откр+ыт', 'Скаж+и,', 'магаз+ин'],
        answer: 'Скаж+и, откр+ыт ли сег+одня магаз+ин', accepted: ['Скажи, открыт ли магазин сегодня'],
        explain: { en: 'ли stands immediately after the questioned predicate (откры́т ли).', de: 'ли steht direkt hinter dem erfragten Wort (откры́т ли).' } },
      { id: 'ru-ge-wo-re6', kind: 'reorder',
        q: { en: 'Question answering "When did the train arrive?":', de: 'Antwort auf „Wann ist der Zug angekommen?“:' },
        tokens: ['р+овно', 'П+оезд', 'в', 'пришёл', 'пять'],
        answer: 'П+оезд пришёл р+овно в пять',
        explain: { en: 'Known subject + verb (по́езд пришёл) come first; answer time (ро́вно в пять) ends the sentence.', de: 'Bekanntes (по́езд пришёл) vorn; die gesuchte Zeit (ро́вно в пять) am Ende.' } }
    ]
  });
})();
