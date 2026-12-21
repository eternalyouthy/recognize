/* English GRAMMAR · part 5: parity batch
 * 1) Reference tables for all 25 grammar pages previously without tables.
 * 2) Extra drills on all 33 lessons with <= 6 drills so every EN grammar page has >= 8 drills.
 * Uses local patch(id, o) so existing explanations and drill IDs remain intact. */
(function () {
  'use strict';
  var P = GT._target;
  if (!P || !P.grammar) return;

  function patch(id, o) {
    var pg = P.grammar[id];
    if (!pg) { P.loadErrors.push('en/grammar_expand_5: missing page ' + id); return; }
    if (o.tables && o.tables.length) pg.tables = (pg.tables || []).concat(o.tables);
    pg.drills = pg.drills || [];
    (o.drills || []).forEach(function (d) {
      GT.registerDrill(d, 'grammar', id);
      pg.drills.push(d);
    });
  }

  /* ---- Pages needing only extra drills ---- */
  patch('perfect', {
    drills: [
      { id: 'en-g5-perf-1', kind: 'choice', q: 'Look! Someone ___ the window.', options: ['has broken', 'broke', 'breaks'], answer: 0,
        explain: { ru: 'Виден результат сейчас (окно разбито) → Present Perfect.', de: 'Sichtbares Ergebnis jetzt → Present Perfect.' } },
      { id: 'en-g5-perf-2', kind: 'gap', q: 'We ___ (meet) at a conference in Berlin five years ago.', answer: 'met',
        explain: { ru: 'Чёткое прошлое время «five years ago» → Past Simple.', de: 'Abgeschlossene Zeitangabe (ago) → Past Simple.' } }
    ]
  });
  patch('conditionals', {
    drills: [
      { id: 'en-g5-cond-1', kind: 'choice', q: 'If I ___ his number, I’d call him right now.', options: ['had', 'have', 'would have'], answer: 0,
        explain: { ru: '2nd Conditional (сейчас нереально): после if → Past Simple (had), без would.', de: '2. Konditional: nach if steht Past Simple, kein would.' } },
      { id: 'en-g5-cond-2', kind: 'gap', q: 'She’ll miss the train unless she ___ (hurry).', answer: 'hurries',
        explain: { ru: 'unless = if … not + Present Simple.', de: 'unless = if … not + Present Simple.' } }
    ]
  });
  patch('passive', {
    drills: [
      { id: 'en-g5-pass-1', kind: 'choice', q: 'A new metro line ___ right now near our office.', options: ['is being built', 'is building', 'has built'], answer: 0,
        explain: { ru: 'Пассив в процессе сейчас → is being + V3.', de: 'Vorgangspassiv Gegenwart → is being + 3. Form.' } },
      { id: 'en-g5-pass-2', kind: 'gap', q: 'This novel was ___ (write) in 1924.', answer: 'written',
        explain: { ru: 'Past Simple Passive: was + V3 (written).', de: 'Past Simple Passiv: was + 3. Form (written).' } }
    ]
  });
  patch('modals', {
    drills: [
      { id: 'en-g5-mod-1', kind: 'choice', q: 'You ___ wear a tie here — the office dress code is casual.', options: ['don’t have to', 'mustn’t', 'can’t'], answer: 0,
        explain: { ru: 'Нет необходимости → don’t have to (а mustn’t = запрещено).', de: 'Keine Pflicht → don’t have to (mustn’t = verboten).' } },
      { id: 'en-g5-mod-2', kind: 'gap', q: 'Passengers ___ not cross the tracks — it is strictly forbidden.', answer: 'must',
        explain: { ru: 'Строгий запрет → must not (mustn’t).', de: 'Strenges Verbot → must not.' } }
    ]
  });
  patch('patterns', {
    drills: [
      { id: 'en-g5-pat-1', kind: 'choice', q: 'She suggested ___ a short break before continuing.', options: ['taking', 'to take', 'take'], answer: 0,
        explain: { ru: 'suggest + -ing (не infinitive с to!).', de: 'suggest + -ing (nie suggest to do).' } },
      { id: 'en-g5-pat-2', kind: 'gap', q: 'He managed ___ (finish) the task on time.', answer: 'to finish',
        explain: { ru: 'manage + to-infinitive.', de: 'manage + to-Infinitiv.' } }
    ]
  });
  patch('deduction', {
    drills: [
      { id: 'en-g5-ded-1', kind: 'choice', q: 'She isn’t answering — she ___ have left her phone at home.', options: ['might', 'mustn’t', 'can'], answer: 0,
        explain: { ru: 'Возможно в прошлом → might / may / could + have + V3.', de: 'Möglichkeit in der Vergangenheit → might/may/could have + V3.' } },
      { id: 'en-g5-ded-2', kind: 'gap', q: 'He ___ (can’t) have stolen the key — he was out of town all week!', answer: "can't", accepted: ['cannot', 'can’t', 'couldn’t', "couldn't"],
        explain: { ru: 'Невозможно в прошлом → can’t / couldn’t have + V3.', de: 'Unmöglich in der Vergangenheit → can’t/couldn’t have + V3.' } }
    ]
  });
  patch('perfect-continuous', {
    drills: [
      { id: 'en-g5-pc-1', kind: 'choice', q: 'My eyes hurt because I ___ at a screen since 8 a.m.', options: ['have been staring', 'stare', 'am staring'], answer: 0,
        explain: { ru: 'Длительность с since 8 a.m. с видимым результатом сейчас → Present Perfect Continuous.', de: 'Dauer seit 8 Uhr mit Folge jetzt → Present Perfect Continuous.' } },
      { id: 'en-g5-pc-2', kind: 'gap', q: 'How long have you been ___ (learn) English?', answer: 'learning',
        explain: { ru: 'How long + have been + V-ing.', de: 'How long + have been + V-ing.' } }
    ]
  });
  patch('wish', {
    drills: [
      { id: 'en-g5-wish-1', kind: 'choice', q: 'I wish I ___ taller.', options: ['were', 'am', 'would be'], answer: 0,
        explain: { ru: 'Сожаление о настоящем → I wish + Past Simple (were / was).', de: 'Wunsch in der Gegenwart → wish + Past Simple (were).' } },
      { id: 'en-g5-wish-2', kind: 'gap', q: 'If only I ___ (not say) that yesterday!', answer: "hadn't said", accepted: ['hadn’t said', 'had not said'],
        explain: { ru: 'Сожаление о прошлом → Past Perfect (hadn’t + V3).', de: 'Bedauern über Vergangenes → Past Perfect.' } }
    ]
  });
  patch('reported-statements', {
    drills: [
      { id: 'en-g5-rs-1', kind: 'choice', q: 'He told ___ he would be late.', options: ['me', 'to me', 'that'], answer: 0,
        explain: { ru: 'tell + лицо без предлога to (tell me), а say + to me.', de: 'tell + Person ohne to (tell me); say + to me.' } },
      { id: 'en-g5-rs-2', kind: 'gap', q: '“I can’t come.” → She said she ___ come.', answer: "couldn't", accepted: ['couldn’t', 'could not'],
        explain: { ru: 'Сдвиг времён назад: can’t → couldn’t.', de: 'Zeitenverschiebung: can’t → couldn’t.' } }
    ]
  });
  patch('used-to', {
    drills: [
      { id: 'en-g5-ut-1', kind: 'choice', q: 'Living in a noisy city felt strange at first, but I ___ it now.', options: ["'m used to", 'used to', 'use to'], answer: 0,
        explain: { ru: 'быть привыкшим к чему-то сейчас → be used to + сущ./-ing.', de: 'gewohnt sein → be used to + Nomen/-ing.' } },
      { id: 'en-g5-ut-2', kind: 'gap', q: 'Did you ___ to play chess at school?', answer: 'use',
        explain: { ru: 'После Did пишем use to (без -d).', de: 'Nach Did entfällt das -d: use to.' } }
    ]
  });
  patch('contrast', {
    drills: [
      { id: 'en-g5-con-1', kind: 'choice', q: '___ the heavy rain, the match went ahead.', options: ['Despite', 'Although', 'However'], answer: 0,
        explain: { ru: 'Перед существительным/герундием → Despite / In spite of (без of после despite).', de: 'Vor Nomen → Despite / In spite of.' } },
      { id: 'en-g5-con-2', kind: 'gap', q: '___ he was exhausted, he finished writing the email.', answer: 'Although', accepted: ['Though', 'Even though'],
        explain: { ru: 'Перед целой фразой (подлежащее + глагол) → Although / Though.', de: 'Vor einem Nebensatz mit Subjekt + Verb → Although.' } }
    ]
  });
  patch('narrative-tenses', {
    drills: [
      { id: 'en-g5-nar-1', kind: 'choice', q: 'The sun ___ when we stepped outside.', options: ['was shining', 'had shone', 'shines'], answer: 0,
        explain: { ru: 'Фоновая обстановка в рассказе → Past Continuous.', de: 'Hintergrundhandlung → Past Continuous.' } },
      { id: 'en-g5-nar-2', kind: 'choice', q: 'By the time we arrived, the film ___.', options: ['had already started', 'already started', 'was starting'], answer: 0,
        explain: { ru: 'Действие произошло раньше другого прошлого момента → Past Perfect.', de: 'Vorzeitigkeit in der Vergangenheit → Past Perfect.' } },
      { id: 'en-g5-nar-3', kind: 'gap', q: 'He ___ (open) the door, turned on the light, and sat down.', answer: 'opened',
        explain: { ru: 'Последовательность основных действий → Past Simple.', de: 'Abfolge der Haupthandlungen → Past Simple.' } }
    ]
  });
  patch('future-forms', {
    drills: [
      { id: 'en-g5-ff-1', kind: 'choice', q: 'The train ___ at 07:42 tomorrow morning.', options: ['leaves', 'is leaving to', 'will left'], answer: 0,
        explain: { ru: 'Расписания (поезда, рейсы, уроки) → Present Simple.', de: 'Fahrpläne / feste Zeiten → Present Simple.' } },
      { id: 'en-g5-ff-2', kind: 'choice', q: '“The phone is ringing.” — “I ___ get it!”', options: ["'ll", "'m going to", 'get'], answer: 0,
        explain: { ru: 'Спонтанное решение в момент речи → will.', de: 'Spontane Entscheidung im Sprechmoment → will.' } },
      { id: 'en-g5-ff-3', kind: 'gap', q: 'Look at those dark clouds — it is ___ to rain.', answer: 'going',
        explain: { ru: 'Предсказание по очевидным признакам сейчас → be going to.', de: 'Vorhersage aufgrund klarer Anzeichen → be going to.' } }
    ]
  });
  patch('ing-to-meaning', {
    drills: [
      { id: 'en-g5-itm-1', kind: 'choice', q: 'I still remember ___ the Eiffel Tower for the first time.', options: ['seeing', 'to see', 'see'], answer: 0,
        explain: { ru: 'Воспоминание о прошлом опыте → remember + -ing.', de: 'Erinnerung an Vergangenes → remember + -ing.' } },
      { id: 'en-g5-itm-2', kind: 'choice', q: 'On our way home, we stopped ___ some milk.', options: ['to buy', 'buying', 'buy'], answer: 0,
        explain: { ru: 'Остановиться, чтобы сделать другое действие → stop + to-inf.', de: 'Anhalten, um etwas anderes zu tun → stop + to-Inf.' } },
      { id: 'en-g5-itm-3', kind: 'gap', q: 'Please try ___ (press) the red button if it freezes again.', answer: 'pressing',
        explain: { ru: 'Эксперимент («попробуй этот способ») → try + -ing.', de: 'Ausprobieren als Experiment → try + -ing.' } }
    ]
  });

  /* ---- 25 pages missing tables (+ extra drills for small ones) ---- */
  patch('relative', {
    tables: [{
      caption: { ru: 'Относительные местоимения (Defining)', de: 'Relativpronomen (Defining)' },
      head: { ru: ['Роль', 'Люди', 'Вещи', 'Обязательно ли?'], de: ['Funktion', 'Personen', 'Sachen', 'Weglassbar?'] },
      deCols: [1, 2],
      rows: {
        ru: [['Подлежащее', 'who / that', 'which / that', 'Нет (нужно!)'], ['Дополнение', 'who / that / —', 'which / that / —', 'Да (можно опустить)'], ['Принадлежность', 'whose', 'whose', 'Нет (нужно!)']],
        de: [['Subjekt', 'who / that', 'which / that', 'Nein (nötig!)'], ['Objekt', 'who / that / —', 'which / that / —', 'Ja (kann entfallen)'], ['Besitz', 'whose', 'whose', 'Nein (nötig!)']]
      }
    }],
    drills: [
      { id: 'en-g5-rel-1', kind: 'choice', q: 'The colleague ___ joined last month speaks four languages.', options: ['who', 'which', 'whose'], answer: 0,
        explain: { ru: 'Человек-подлежащее → who / that.', de: 'Person als Subjekt → who / that.' } },
      { id: 'en-g5-rel-2', kind: 'gap', q: 'The woman ___ car blocked the driveway came out to move it.', answer: 'whose',
        explain: { ru: '«Чья машина» (принадлежность) → whose.', de: '„Deren Auto“ (Besitz) → whose.' } }
    ]
  });

  patch('hedging', {
    tables: [{
      caption: { ru: 'Смягчение (Hedging)', de: 'Abschwächung (Hedging)' },
      head: { ru: ['Прямо / резко', 'Смягчённо (академ./вежливо)'], de: ['Direkt', 'Abgeschwächt (höflich/akademisch)'] },
      deCols: [0, 1],
      rows: [
        ['This causes stress.', 'This tends to cause / may cause stress.'],
        ['People prefer A.', 'People generally seem to prefer A.'],
        ['You are wrong.', 'I’m not sure I completely agree.']
      ]
    }],
    drills: [
      { id: 'en-g5-hed-1', kind: 'choice', q: 'Remote work ___ to improve work-life balance.', options: ['tends', 'must', 'forces'], answer: 0,
        explain: { ru: 'tend to + inf. = мягкое обобщение («как правило»).', de: 'tend to + Inf. = vorsichtige Verallgemeinerung.' } },
      { id: 'en-g5-hed-2', kind: 'choice', q: 'That approach appears ___ effective in small teams.', options: ['to be somewhat', 'definitely is', 'always'], answer: 0,
        explain: { ru: 'appear to be + somewhat — академическое смягчение.', de: 'appear to be + somewhat — akademische Vorsicht.' } },
      { id: 'en-g5-hed-3', kind: 'gap', q: 'The delay seems to have been ___ (cause) by bad weather.', answer: 'caused',
        explain: { ru: 'seem to have been + V3.', de: 'seem to have been + 3. Form.' } }
    ]
  });

  patch('past-perfect', {
    tables: [{
      caption: { ru: 'Past Perfect vs Past Simple', de: 'Past Perfect vs. Past Simple' },
      head: { ru: ['Время', 'Форма', 'Функция'], de: ['Zeit', 'Form', 'Funktion'] },
      deCols: [1],
      rows: {
        ru: [['Past Perfect', 'had + V3', 'Раньше другого момента в прошлом'], ['Past Simple', 'V2 / -ed', 'Основная линия рассказа']],
        de: [['Past Perfect', 'had + 3. Form', 'Vorzeitig vor anderem Vergangenen'], ['Past Simple', '2. Form / -ed', 'Haupthandlung']]
      }
    }],
    drills: [
      { id: 'en-g5-pp-1', kind: 'choice', q: 'We couldn’t get in because we ___ the keys inside.', options: ['had left', 'left', 'have left'], answer: 0,
        explain: { ru: 'Сначала оставили ключи, потом не смогли войти → had left.', de: 'Zuerst vergessen → Vorzeitigkeit → had left.' } },
      { id: 'en-g5-pp-2', kind: 'gap', q: 'She told me she had already ___ (see) the documentary.', answer: 'seen',
        explain: { ru: 'had + V3 (seen).', de: 'had + 3. Form (seen).' } }
    ]
  });

  patch('future-perfect', {
    tables: [{
      caption: { ru: 'Future Perfect vs Future Continuous', de: 'Future Perfect vs. Future Continuous' },
      head: { ru: ['Время', 'Форма', 'Сигналы'], de: ['Zeit', 'Form', 'Signale'] },
      deCols: [1, 2],
      rows: {
        ru: [['Future Perfect', 'will have + V3', 'by Friday, by next year'], ['Future Continuous', 'will be + V-ing', 'at this time tomorrow']],
        de: [['Future Perfect', 'will have + 3. Form', 'by Friday, by next year'], ['Future Continuous', 'will be + V-ing', 'at this time tomorrow']]
      }
    }],
    drills: [
      { id: 'en-g5-fp-1', kind: 'choice', q: 'By 6 p.m., the team ___ all the tests.', options: ['will have finished', 'will be finish', 'finished'], answer: 0,
        explain: { ru: 'К определённому моменту в будущем (by 6 p.m.) → will have + V3.', de: 'Bis zu einem Zeitpunkt abgeschlossen (by) → will have + V3.' } },
      { id: 'en-g5-fp-2', kind: 'gap', q: 'Don’t call at 8 — I’ll be ___ (have) dinner then.', answer: 'having',
        explain: { ru: 'Процесс в конкретный момент будущего → will be + V-ing.', de: 'Laufende Handlung in der Zukunft → will be + V-ing.' } }
    ]
  });

  patch('third-conditional', {
    tables: [{
      caption: { ru: '3rd Conditional — Нереальное прошлое', de: '3. Konditional — Irreale Vergangenheit' },
      head: { ru: ['Часть предложения', 'Форма', 'Пример'], de: ['Teilsatz', 'Form', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        ru: [['Условие (if)', 'had + V3', 'If I had checked the map,'], ['Следствие', 'would / could have + V3', 'I wouldn’t have got lost.']],
        de: [['Bedingung (if)', 'had + 3. Form', 'If I had checked the map,'], ['Folge', 'would / could have + 3. Form', 'I wouldn’t have got lost.']]
      }
    }],
    drills: [
      { id: 'en-g5-3c-1', kind: 'choice', q: 'If we had left ten minutes earlier, we ___ caught the bus.', options: ['would have', 'would', 'had'], answer: 0,
        explain: { ru: 'Следствие в 3rd Conditional → would have + V3.', de: 'Folgesatz im 3. Konditional → would have + 3. Form.' } },
      { id: 'en-g5-3c-2', kind: 'gap', q: 'She wouldn’t have fallen if she ___ (wear) boots.', answer: 'had worn', accepted: ["'d worn"],
        explain: { ru: 'В if-части 3rd Conditional → Past Perfect (had worn).', de: 'Im if-Satz des 3. Konditionals → Past Perfect (had worn).' } }
    ]
  });

  patch('reported-questions', {
    tables: [{
      caption: { ru: 'Прямой vs Косвенный вопрос', de: 'Direkte vs. Indirekte Frage' },
      head: { ru: ['Прямой вопрос', 'Косвенный вопрос (порядок!)'], de: ['Direkte Frage', 'Indirekte Frage (Wortstellung!)'] },
      deCols: [0, 1],
      rows: [
        ['Where does he live?', 'She asked where he lived.'],
        ['Are you ready?', 'He asked if / whether I was ready.'],
        ['What did they say?', 'They asked what I had said.']
      ]
    }],
    drills: [
      { id: 'en-g5-rq-1', kind: 'choice', q: 'The interviewer asked me why I ___ that company.', options: ['had chosen', 'did I choose', 'had I chosen'], answer: 0,
        explain: { ru: 'Прямой порядок (подлежащее + глагол), без вспомогательного did и инверсии.', de: 'Aussagestellung nach why (Subjekt + Verb), keine Inversion.' } },
      { id: 'en-g5-rq-2', kind: 'gap', q: 'She asked ___ we needed any extra chairs.', answer: 'if', accepted: ['whether'],
        explain: { ru: 'Да/нет вопрос в косвенной речи вводится союзом if / whether.', de: 'Ja/Nein-Frage → if / whether.' } }
    ]
  });

  patch('relative-nondefining', {
    tables: [{
      caption: { ru: 'Defining vs Non-defining (с запятыми)', de: 'Defining vs. Non-defining (mit Komma)' },
      head: { ru: ['Признак', 'Defining (без запятых)', 'Non-defining (с запятыми)'], de: ['Merkmal', 'Defining (ohne Komma)', 'Non-defining (mit Komma)'] },
      deCols: [1, 2],
      rows: {
        ru: [['that можно?', 'Да (who/which/that)', 'НЕТ! Только who/which'], ['Опустить местоимение?', 'Иногда да (объект)', 'НИКОГДА'], ['which про всё предложение?', 'Нет', 'Да: …, which surprised everyone.']],
        de: [['that erlaubt?', 'Ja (who/which/that)', 'NEIN! Nur who/which'], ['Weglassbar?', 'Manchmal (Objekt)', 'NIE'], ['which für ganzen Satz?', 'Nein', 'Ja: …, which surprised everyone.']]
      }
    }],
    drills: [
      { id: 'en-g5-rnd-1', kind: 'choice', q: 'My sister, ___ lives in Munich, visits us twice a year.', options: ['who', 'that', 'whom'], answer: 0,
        explain: { ru: 'После запятой (non-defining) для людей ставим who, но не that.', de: 'Nach Komma (Non-defining) bei Personen nur who, kein that.' } },
      { id: 'en-g5-rnd-2', kind: 'gap', q: 'He missed the call, ___ meant he didn’t get the update.', answer: 'which',
        explain: { ru: 'Оценка всей предыдущей фразы после запятой → …, which …', de: 'Satzbezug nach Komma → …, which …' } }
    ]
  });

  patch('deduction-present', {
    tables: [{
      caption: { ru: 'Степень уверенности (сейчас)', de: 'Sicherheit der Vermutung (Gegenwart)' },
      head: { ru: ['Уверенность', 'Глагол', 'Пример'], de: ['Gewissheit', 'Modalverb', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        ru: [['~95% уверен (да)', 'must be / must + V-ing', 'He must be tired after that flight.'], ['~50% возможно', 'may / might / could be', 'She might be working from home.'], ['~95% уверен (нет)', 'can’t be (НЕ mustn’t!)', 'That can’t be true!']],
        de: [['~95% sicher (ja)', 'must be / must + V-ing', 'He must be tired after that flight.'], ['~50% möglich', 'may / might / could be', 'She might be working from home.'], ['~95% sicher (nein)', 'can’t be (NICHT mustn’t!)', 'That can’t be true!']]
      }
    }],
    drills: [
      { id: 'en-g5-dp-1', kind: 'choice', q: 'The lights are on inside — someone ___ be at home.', options: ['must', 'can’t', 'mustn’t'], answer: 0,
        explain: { ru: 'Логичный вывод «наверняка» → must.', de: 'Logischer Schluss („sicherlich“) → must.' } },
      { id: 'en-g5-dp-2', kind: 'gap', q: 'Wait — that ___ be Anna’s coat; hers is dark blue, not green.', answer: "can't", accepted: ['cannot', 'can’t'],
        explain: { ru: 'Логичное «не может быть» → can’t.', de: 'Unmöglichkeit → can’t.' } }
    ]
  });

  patch('past-ability', {
    tables: [{
      caption: { ru: 'could vs was able to / managed to', de: 'could vs. was able to / managed to' },
      head: { ru: ['Ситуация', 'Форма', 'Пример'], de: ['Situation', 'Form', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        ru: [['Способность вообще', 'could', 'She could swim when she was four.'], ['Один конкретный успех в прошлом', 'was/were able to / managed to', 'We were able to catch the last train.'], ['Неудача (даже разовая)', 'couldn’t / wasn’t able to', 'I couldn’t open the file.']],
        de: [['Allgemeine Fähigkeit', 'could', 'She could swim when she was four.'], ['Einmaliger Erfolg', 'was/were able to / managed to', 'We were able to catch the last train.'], ['Misserfolg (auch einmalig)', 'couldn’t / wasn’t able to', 'I couldn’t open the file.']]
      }
    }],
    drills: [
      { id: 'en-g5-pa-1', kind: 'choice', q: 'The traffic was awful, but we ___ get to the airport in time.', options: ['managed to', 'could', 'manage to'], answer: 0,
        explain: { ru: 'Однократное преодоление трудности в прошлом → managed to / were able to (не утверд. could).', de: 'Einmaliges Gelingen → managed to / were able to (nicht could).' } },
      { id: 'en-g5-pa-2', kind: 'gap', q: 'Grandad ___ speak three languages fluently when he was young.', answer: 'could',
        explain: { ru: 'Общая способность в прошлом → could.', de: 'Allgemeine Fähigkeit → could.' } }
    ]
  });

  patch('articles', {
    tables: [{
      caption: { ru: 'Выбор артикля: a/an, the, zero (—)', de: 'Artikelwahl: a/an, the, Nullartikel (—)' },
      head: { ru: ['Случай', 'Артикль', 'Пример'], de: ['Fall', 'Artikel', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        ru: [['Впервые / один из многих', 'a / an', 'I bought a new laptop.'], ['Уже известно обоим / единственный', 'the', 'Close the door, please. / the sun'], ['Вообще (мн. ч. или неисчисл.)', '— (без артикля)', 'Dogs are loyal. Time flies.']],
        de: [['Ersterwähnung / beliebig', 'a / an', 'I bought a new laptop.'], ['Bekannt / eindeutig', 'the', 'Close the door, please. / the sun'], ['Allgemein (Plural / unzählbar)', '— (Nullartikel)', 'Dogs are loyal. Time flies.']]
      }
    }],
    drills: [
      { id: 'en-g5-art-1', kind: 'choice', q: '___ patience is essential when learning a language.', options: ['— (no article)', 'The', 'A'], answer: 0,
        explain: { ru: 'Абстрактное неисчисляемое понятие вообще → без артикля.', de: 'Abstraktes Konzept allgemein → Nullartikel.' } },
      { id: 'en-g5-art-2', kind: 'gap', q: 'He is ___ honest colleague you can always rely on.', answer: 'an',
        explain: { ru: 'Немая буква h в honest → гласный звук [ɒ] → an.', de: 'Stummes h in honest → Vokal lautlich → an.' } }
    ]
  });

  patch('quantifiers', {
    tables: [{
      caption: { ru: 'Quantifiers: исчисляемые vs неисчисляемые', de: 'Mengenwörter: zählbar vs. unzählbar' },
      head: { ru: ['Значение', 'Исчисляемые (books)', 'Неисчисляемые (time)'], de: ['Bedeutung', 'Zählbar (books)', 'Unzählbar (time)'] },
      deCols: [1, 2],
      rows: {
        ru: [['Много', 'many / a lot of', 'much / a lot of'], ['Немного (хватает)', 'a few', 'a little'], ['Мало (не хватает)', 'few', 'little']],
        de: [['Viel(e)', 'many / a lot of', 'much / a lot of'], ['Ein wenig (ausreichend)', 'a few', 'a little'], ['Wenig (zu wenig)', 'few', 'little']]
      }
    }],
    drills: [
      { id: 'en-g5-q-1', kind: 'choice', q: 'We have ___ minutes left, so let’s grab a quick coffee.', options: ['a few', 'a little', 'few'], answer: 0,
        explain: { ru: 'minutes исчисляемое + позитивное «хватит» → a few.', de: 'minutes zählbar + positiv („reicht noch“) → a few.' } },
      { id: 'en-g5-q-2', kind: 'gap', q: 'How ___ luggage are you checking in?', answer: 'much',
        explain: { ru: 'luggage в английском неисчисляемое → How much.', de: 'luggage ist unzählbar → How much.' } }
    ]
  });

  patch('ed-ing', {
    tables: [{
      caption: { ru: '-ed (ощущение) vs -ing (источник чувства)', de: '-ed (Empfindung) vs. -ing (Auslöser)' },
      head: { ru: ['О чём говорим?', 'Форма', 'Пример'], de: ['Was beschreiben wir?', 'Endung', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        ru: [['Кто-то испытывает эмоцию', '-ed', 'I felt bored during the talk.'], ['Что-то/кто-то вызывает эмоцию', '-ing', 'The talk was boring.']],
        de: [['Jemand empfindet das Gefühl', '-ed', 'I felt bored during the talk.'], ['Etwas/jemand löst es aus', '-ing', 'The talk was boring.']]
      }
    }],
    drills: [
      { id: 'en-g5-ei-1', kind: 'choice', q: 'The instructions were so ___ that nobody knew what to do.', options: ['confusing', 'confused', 'confuse'], answer: 0,
        explain: { ru: 'Инструкции вызывают замешательство (качество предмета) → confusing.', de: 'Die Anleitung löst Verwirrung aus → confusing.' } },
      { id: 'en-g5-ei-2', kind: 'gap', q: 'Are you ___ (interest) in joining the design workshop?', answer: 'interested',
        explain: { ru: 'Ваше чувство → interested.', de: 'Empfindung einer Person → interested.' } }
    ]
  });

  patch('zero-conditional', {
    tables: [{
      caption: { ru: 'Zero vs First Conditional', de: 'Zero vs. First Conditional' },
      head: { ru: ['Тип', 'Формула', 'Смысл'], de: ['Typ', 'Formel', 'Bedeutung'] },
      deCols: [1],
      rows: {
        ru: [['Zero Conditional', 'If + Present, Present', 'Всегда / закон природы / правило'], ['1st Conditional', 'If + Present, will + V', 'Конкретная ситуация в будущем']],
        de: [['Zero Conditional', 'If + Present, Present', 'Immer gültig / Regel / Naturgesetz'], ['1. Konditional', 'If + Present, will + V', 'Konkreter Fall in der Zukunft']]
      }
    }],
    drills: [
      { id: 'en-g5-0c-1', kind: 'choice', q: 'If water reaches 100 °C, it ___.', options: ['boils', 'is going to boil', 'would boil'], answer: 0,
        explain: { ru: 'Научный факт (всегда верно) → Zero Conditional (Present + Present).', de: 'Naturgesetz → Zero Conditional (Present + Present).' } },
      { id: 'en-g5-0c-2', kind: 'choice', q: 'When I drink coffee after 6 p.m., I ___ sleep well.', options: ["don't", "won't be", "wouldn't"], answer: 0,
        explain: { ru: 'Регулярная привычка («каждый раз когда») → Present Simple.', de: 'Regelmäßige Folge → Present Simple.' } },
      { id: 'en-g5-0c-3', kind: 'gap', q: 'Plants die if they ___ (not get) enough light.', answer: "don't get", accepted: ['do not get', 'don’t get'],
        explain: { ru: 'Zero Conditional: оба глагола в Present Simple.', de: 'Beide Verben im Present Simple.' } }
    ]
  });

  patch('polite-indirect', {
    tables: [{
      caption: { ru: 'Вежливые косвенные конструкции', de: 'Höfliche indirekte Einleitungen' },
      head: { ru: ['Вежливое начало', 'Знак препинания'], de: ['Höfliche Einleitung', 'Satzzeichen'] },
      deCols: [0],
      rows: {
        ru: [['Could you tell me …? / Do you know …?', 'Вопросительный знак (?)'], ['I’d like to know … / I was wondering …', 'Точка (.)'], ['Would you mind telling me …?', 'Вопросительный знак (?)']],
        de: [['Could you tell me …? / Do you know …?', 'Fragezeichen (?)'], ['I’d like to know … / I was wondering …', 'Punkt (.)'], ['Would you mind telling me …?', 'Fragezeichen (?)']]
      }
    }],
    drills: [
      { id: 'en-g5-pi-1', kind: 'choice', q: 'Could you let me know when the report ___ ready?', options: ['will be', 'will it be', 'it will be'], answer: 0,
        explain: { ru: 'После when в косвенном вопросе прямой порядок слов.', de: 'Indirekte Frage: Aussagestellung nach when.' } },
      { id: 'en-g5-pi-2', kind: 'choice', q: 'Would you mind ___ me how this form works?', options: ['showing', 'to show', 'show'], answer: 0,
        explain: { ru: 'Would you mind + V-ing.', de: 'Would you mind + V-ing.' } },
      { id: 'en-g5-pi-3', kind: 'gap', q: 'I was wondering ___ you had received my email.', answer: 'if', accepted: ['whether'],
        explain: { ru: 'Закрытый вопрос → if / whether.', de: 'Ja/Nein-Frage → if / whether.' } }
    ]
  });

  patch('future-time-clauses', {
    tables: [{
      caption: { ru: 'Союзы времени будущего (НЕ will!)', de: 'Zeitkonjunktionen für Zukünftiges (KEIN will!)' },
      head: { ru: ['Союз', 'Глагол в придаточном', 'Пример'], de: ['Konjunktion', 'Verb im Nebensatz', 'Beispiel'] },
      deCols: [0, 2],
      rows: [
        ['when / as soon as / once', 'Present Simple / Perfect', 'Call me as soon as you arrive.'],
        ['before / after / until', 'Present Simple / Perfect', 'Wait here until he comes back.'],
        ['(indirect question) when', 'will (+ V)', 'I don’t know when he will arrive.']
      ]
    }],
    drills: [
      { id: 'en-g5-ftc-1', kind: 'choice', q: 'We can discuss the details once the client ___ the contract.', options: ['signs', 'will sign', 'is signing to'], answer: 0,
        explain: { ru: 'После once → Present Simple (или Present Perfect has signed).', de: 'Nach once → Present Simple.' } },
      { id: 'en-g5-ftc-2', kind: 'gap', q: 'Wait in the lobby until your name ___ (be) called.', answer: 'is',
        explain: { ru: 'После until о будущем — Present Simple.', de: 'Nach until für Zukünftiges steht Present Simple.' } }
    ]
  });

  patch('causative-have', {
    tables: [{
      caption: { ru: 'Каузатив: сам vs заказал услугу', de: 'Kausativ: selbst tun vs. machen lassen' },
      head: { ru: ['Форма', 'Смысл', 'Пример'], de: ['Form', 'Bedeutung', 'Beispiel'] },
      deCols: [0, 2],
      rows: {
        ru: [['have/get + obj + V3', 'Сделали для меня', 'I had my bike repaired.'], ['have + someone + V', 'Поручить человеку', 'I’ll have an engineer check it.'], ['get + someone + to V', 'Убедить/попросить', 'I got my friend to help me.']],
        de: [['have/get + Obj + V3', 'Machen lassen (Service)', 'I had my bike repaired.'], ['have + Person + Inf.', 'Jemanden beauftragen', 'I’ll have an engineer check it.'], ['get + Person + to-Inf.', 'Jemanden dazu bringen', 'I got my friend to help me.']]
      }
    }],
    drills: [
      { id: 'en-g5-ch-1', kind: 'choice', q: 'We should ___ the boiler checked before winter starts.', options: ['have', 'make', 'let'], answer: 0,
        explain: { ru: 'Заказать проверку специалисту → have/get + obj + V3.', de: 'Überprüfen lassen → have/get + Objekt + 3. Form.' } },
      { id: 'en-g5-ch-2', kind: 'gap', q: 'How often do you have your teeth ___ (check)?', answer: 'checked',
        explain: { ru: 'have + объект + V3 (checked).', de: 'have + Objekt + 3. Form (checked).' } }
    ]
  });

  patch('so-such', {
    tables: [{
      caption: { ru: 'so vs such / too vs enough', de: 'so vs. such / too vs. enough' },
      head: { ru: ['Слово', 'Что идёт дальше', 'Пример'], de: ['Wort', 'Was folgt', 'Beispiel'] },
      deCols: [0, 2],
      rows: {
        ru: [['so', 'прилаг. / наречие (без сущ.)', 'so tired / so fast'], ['such (a/an)', '(прилаг.) + существительное', 'such a long day / such nice people'], ['enough', 'ПОСЛЕ прилаг., ДО сущ.', 'warm enough / enough time']],
        de: [['so', 'Adjektiv / Adverb (ohne Nomen)', 'so tired / so fast'], ['such (a/an)', '(Adjektiv) + Nomen', 'such a long day / such nice people'], ['enough', 'NACH Adjektiv, VOR Nomen', 'warm enough / enough time']]
      }
    }],
    drills: [
      { id: 'en-g5-ss-1', kind: 'choice', q: 'It was ___ warm weather that we ate outdoors.', options: ['such', 'so', 'such a'], answer: 0,
        explain: { ru: 'weather — неисчисляемое существительное → such (без артикля a).', de: 'weather ist unzählbar → such (ohne a).' } },
      { id: 'en-g5-ss-2', kind: 'gap', q: 'Is the suitcase light ___ to carry upstairs?', answer: 'enough',
        explain: { ru: 'enough ставится ПОСЛЕ прилагательного.', de: 'enough steht NACH dem Adjektiv.' } }
    ]
  });

  patch('preposition-ing', {
    tables: [{
      caption: { ru: 'Предлог + V-ing (никогда не to-inf!)', de: 'Präposition + V-ing (nie to-Inf.!)' },
      head: { ru: ['Выражение', 'Ловушка с to'], de: ['Ausdruck', 'to-Falle'] },
      deCols: [0, 1],
      rows: {
        ru: [['look forward to + -ing', 'тут to — предлог! (not: see)'], ['be used to + -ing', 'тут to — предлог! (not: drive)'], ['interested in / good at / insist on + -ing', 'после любого предлога — -ing']],
        de: [['look forward to + -ing', 'to ist hier Präposition!'], ['be used to + -ing', 'to ist hier Präposition!'], ['interested in / good at / insist on + -ing', 'Nach Präposition immer -ing']]
      }
    }],
    drills: [
      { id: 'en-g5-pi5-1', kind: 'choice', q: 'I’m really looking forward to ___ you next week.', options: ['meeting', 'meet', 'met'], answer: 0,
        explain: { ru: 'После предлога to в выражении look forward to всегда идёт V-ing.', de: 'Nach look forward to steht immer V-ing.' } },
      { id: 'en-g5-pi5-2', kind: 'gap', q: 'Before ___ (leave) the room, turn off the monitor.', answer: 'leaving',
        explain: { ru: 'before / after + V-ing.', de: 'before / after + V-ing.' } }
    ]
  });

  patch('modified-comparatives', {
    tables: [{
      caption: { ru: 'Усиление и смягчение сравнений', de: 'Verstärkung und Abschwächung von Vergleichen' },
      head: { ru: ['Степень', 'Наречия', 'Пример'], de: ['Grad', 'Modifikatoren', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        ru: [['Большая разница', 'much / far / a lot / significantly', 'far easier than before'], ['Маленькая разница', 'a bit / slightly / a little', 'slightly cheaper today'], ['Равенство / почти', 'just as … as / nearly as … as', 'nearly as fast as the train']],
        de: [['Großer Unterschied', 'much / far / a lot / significantly', 'far easier than before'], ['Kleiner Unterschied', 'a bit / slightly / a little', 'slightly cheaper today'], ['Gleich / fast', 'just as … as / nearly as … as', 'nearly as fast as the train']]
      }
    }],
    drills: [
      { id: 'en-g5-mc-1', kind: 'choice', q: 'This route is ___ faster than going through the centre.', options: ['far', 'very', 'many'], answer: 0,
        explain: { ru: 'Перед сравнительной степенью нельзя ставить very — нужно much / far / a lot.', de: 'Vor dem Komparativ kein very — sondern much / far / a lot.' } },
      { id: 'en-g5-mc-2', kind: 'gap', q: 'The ___ (soon) we send the invoice, the earlier we get paid.', answer: 'sooner',
        explain: { ru: 'Конструкция the + сравн. степень, the + сравн. степень.', de: 'Je …, desto …: The sooner …, the earlier …' } }
    ]
  });

  patch('frequency-position', {
    tables: [{
      caption: { ru: 'Позиция наречий частотности (always, often, never…)', de: 'Position der Häufigkeitsadverbien' },
      head: { ru: ['Тип сказуемого', 'Позиция наречия', 'Пример'], de: ['Verbtyp', 'Position', 'Beispiel'] },
      deCols: [1, 2],
      rows: {
        ru: [['Обычный глагол', 'ДО глагола', 'She usually takes the metro.'], ['Глагол be', 'ПОСЛЕ be', 'They are rarely late.'], ['Модальный / have / will', 'ПОСЛЕ первого вспомогательного', 'I have never seen that.']],
        de: [['Vollverb', 'VOR dem Verb', 'She usually takes the metro.'], ['Verb be', 'NACH be', 'They are rarely late.'], ['Modal-/Hilfsverb', 'NACH dem 1. Hilfsverb', 'I have never seen that.']]
      }
    }]
  });

  patch('duration-for-since', {
    tables: [{
      caption: { ru: 'for vs since vs ago', de: 'for vs. since vs. ago' },
      head: { ru: ['Слово', 'Значение', 'Пример'], de: ['Wort', 'Bedeutung', 'Beispiel'] },
      deCols: [0, 2],
      rows: {
        ru: [['for', 'сколько длится отрезок', 'for three years / for a long time'], ['since', 'отправная точка + Perf.', 'since 2021 / since Monday'], ['ago', 'назад (ТОЛЬКО Past Simple!)', 'three years ago (V2)']],
        de: [['for', 'Zeitspanne (wie lange?)', 'for three years / for a long time'], ['since', 'Anfangspunkt + Perf.', 'since 2021 / since Monday'], ['ago', 'vor (NUR Past Simple!)', 'three years ago (V2)']]
      }
    }]
  });

  patch('past-habitual', {
    tables: [{
      caption: { ru: 'used to vs would (привычки в прошлом)', de: 'used to vs. would (Gewohnheiten früher)' },
      head: { ru: ['Форма', 'Действия', 'Состояния (live, know, be)'], de: ['Form', 'Handlungen', 'Zustände (live, know, be)'] },
      deCols: [0],
      rows: {
        ru: [['used to + V', 'Да (We used to meet often)', 'Да (I used to live here)'], ['would + V', 'Да (We would often meet)', 'НЕТ! (*I would live there)']],
        de: [['used to + V', 'Ja (We used to meet often)', 'Ja (I used to live here)'], ['would + V', 'Ja (We would often meet)', 'NEIN! (*I would live there)']]
      }
    }]
  });

  patch('rather-better-time', {
    tables: [{
      caption: { ru: 'had better · would rather · it’s time', de: 'had better · would rather · it’s time' },
      head: { ru: ['Конструкция', 'Форма глагола', 'Пример'], de: ['Konstruktion', 'Verbform', 'Beispiel'] },
      deCols: [0, 2],
      rows: {
        ru: [['had better (совет/предупр.)', 'bare infinitive (не to!)', 'You’d better leave now.'], ['would rather (сам / другой)', 'V / Past Simple', 'I’d rather stay. / I’d rather you didn’t.'], ['it’s (high) time', 'Past Simple (о настоящем!)', 'It’s time we went home.']],
        de: [['had better (Rat / Warnung)', 'bare infinitive (ohne to!)', 'You’d better leave now.'], ['would rather (selbst / andere)', 'V / Past Simple', 'I’d rather stay. / I’d rather you didn’t.'], ['it’s (high) time', 'Past Simple (für die Gegenwart!)', 'It’s time we went home.']]
      }
    }]
  });

  patch('inversion', {
    tables: [{
      caption: { ru: 'Отрицательные начала + инверсия (C1)', de: 'Negative Spitzenstellung + Inversion (C1)' },
      head: { ru: ['Фраза в начале', 'Порядок: вспомог. + подлеж. + глагол'], de: ['Einleitung am Satzanfang', 'Stellung: Hilfsverb + Subjekt + Verb'] },
      deCols: [0, 1],
      rows: [
        ['Never / Seldom / Rarely', 'Never have I seen such precision.'],
        ['Not only … but also', 'Not only did he arrive early, he fixed the bug.'],
        ['No sooner … than / Hardly … when', 'No sooner had we sat down than the alarm rang.'],
        ['Only after / Only then', 'Only then did she realise the mistake.']
      ]
    }]
  });

  patch('subjunctive', {
    tables: [{
      caption: { ru: 'Mandative Subjunctive (C1)', de: 'Konjunktiv nach Forderungen (C1)' },
      head: { ru: ['После глаголов / прилаг.', 'Глагол (без -s / be!)'], de: ['Nach Verben / Adjektiven', 'Verb (ohne -s / be!)'] },
      deCols: [0, 1],
      rows: {
        ru: [['insist / demand / recommend / suggest + that', 'that he submit / be informed immediately'], ['it is essential / vital / crucial + that', 'that every member attend the briefing'], ['Were / Had / Should (условная инверсия)', 'Were it simpler, we would switch today.']],
        de: [['insist / demand / recommend / suggest + that', 'that he submit / be informed immediately'], ['it is essential / vital / crucial + that', 'that every member attend the briefing'], ['Were / Had / Should (Inversion statt if)', 'Were it simpler, we would switch today.']]
      }
    }]
  });
})();
