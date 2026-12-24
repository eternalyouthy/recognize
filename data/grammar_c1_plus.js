/* German GRAMMAR · seven B2–C1 lessons: nominalised adjectives, das / dass & commas, brauchen / haben / sein + zu,
 * apposition, clause ↔ noun phrase, genitive verbs & adjectives, the position after the verb bracket (Nachfeld).
 * Explanations ru + en inline. Drill ids are permanent. */
(function () {
  'use strict';
  var pack = GT._target;
  function b(ru, en) { return { ru: ru, en: en }; }
  function ex(de, ru, en) { return { de: de, ru: ru, en: en }; }
  function pit(tru, ten, hru, hen) { return { title: b(tru, ten), html: b(hru, hen) }; }
  function ch(id, q, options, ru, en) { return { id: id, kind: 'choice', q: q, options: options, answer: 0, explain: b(ru, en) }; }
  function gap(id, q, answer, ru, en, accepted) {
    var d = { id: id, kind: 'gap', q: q, answer: answer, explain: b(ru, en) };
    if (accepted) d.accepted = accepted;
    return d;
  }
  function ord(id, qru, qen, tokens, ru, en) {
    return { id: id, kind: 'reorder', q: b('Соберите фразу. «' + qru + '»', 'Build the sentence. “' + qen + '”'), tokens: tokens, answer: tokens.join(' '), explain: b(ru, en) };
  }
  function table(cru, cen, hru, hen, deCols, rru, ren) { return { caption: b(cru, cen), head: b(hru, hen), deCols: deCols, rows: b(rru, ren) }; }
  function lesson(name, page) {
    pack.config.TOPICS.grammar.push({ id: page.id, name: name, level: page.level });
    GT.registerGrammar(page);
  }

  /* ---------- B2 · nominalised adjectives ---------- */
  lesson('Adjectives as nouns: der Bekannte, etwas Neues', {
    id: 'nominalisierte_adjektive', level: 'B2',
    title: b('Прилагательные как существительные', 'Adjectives used as nouns'),
    summary: b('der Bekannte, ein Bekannter, etwas Neues: пишутся с большой буквы, но склоняются как прилагательные.', 'der Bekannte, ein Bekannter, etwas Neues: written with a capital, but declined like adjectives.'),
    explanation: b(
      '<p>Прилагательное или причастие может стать существительным. Пишется оно с <b>большой буквы</b>, а окончания сохраняет <b>как у прилагательного</b>:</p>' +
      '<ul><li><em>der bekannte Mann</em> → <em>der <b>Bekannte</b></em></li><li><em>ein bekannter Mann</em> → <em>ein <b>Bekannter</b></em></li><li><em>mit einem bekannten Mann</em> → <em>mit einem <b>Bekannten</b></em></li></ul>' +
      '<p>Так ведут себя <b>люди</b>: <em>der/die Deutsche, Verwandte, Angestellte, Jugendliche, Kranke, Reisende, Vorgesetzte, Arbeitslose</em>.</p>' +
      '<p>И <b>абстрактное</b>, средний род: <em>das Gute, das Wichtigste</em>. После <b>etwas, nichts, viel, wenig</b> — окончание <b>-es</b>: <em>etwas Neu<b>es</b>, nichts Besonder<b>es</b></em>. После <b>alles</b> — <b>-e</b>: <em>alles Gut<b>e</b></em>.</p>' +
      '<p>Исключение: <em>ander-</em> обычно пишут с маленькой буквы: <em>etwas anderes</em>.</p>',
      '<p>An adjective or participle can turn into a noun. It takes a <b>capital letter</b> but keeps its <b>adjective endings</b>:</p>' +
      '<ul><li><em>der bekannte Mann</em> → <em>der <b>Bekannte</b></em></li><li><em>ein bekannter Mann</em> → <em>ein <b>Bekannter</b></em></li><li><em>mit einem bekannten Mann</em> → <em>mit einem <b>Bekannten</b></em></li></ul>' +
      '<p>This is how many words for <b>people</b> work: <em>der/die Deutsche, Verwandte, Angestellte, Jugendliche, Kranke, Reisende, Vorgesetzte, Arbeitslose</em>.</p>' +
      '<p>And <b>abstract</b> neuter ones: <em>das Gute, das Wichtigste</em>. After <b>etwas, nichts, viel, wenig</b> the ending is <b>-es</b>: <em>etwas Neu<b>es</b>, nichts Besonder<b>es</b></em>. After <b>alles</b> it is <b>-e</b>: <em>alles Gut<b>e</b></em>.</p>' +
      '<p>Exception: <em>ander-</em> is normally written with a small letter: <em>etwas anderes</em>.</p>'),
    tables: [table('der / die Angestellte', 'der / die Angestellte', ['Падеж', 'мужской', 'женский', 'мн. число', 'без артикля'], ['Case', 'masculine', 'feminine', 'plural', 'no article'], [1, 2, 3, 4],
      [['Nominativ', 'der Angestellte / ein Angestellter', 'die Angestellte', 'die Angestellten', 'Angestellte'], ['Akkusativ', 'den / einen Angestellten', 'die Angestellte', 'die Angestellten', 'Angestellte'], ['Dativ', 'dem / einem Angestellten', 'der Angestellten', 'den Angestellten', 'Angestellten'], ['Genitiv', 'des / eines Angestellten', 'der Angestellten', 'der Angestellten', 'Angestellter']],
      [['Nominativ', 'der Angestellte / ein Angestellter', 'die Angestellte', 'die Angestellten', 'Angestellte'], ['Akkusativ', 'den / einen Angestellten', 'die Angestellte', 'die Angestellten', 'Angestellte'], ['Dativ', 'dem / einem Angestellten', 'der Angestellten', 'den Angestellten', 'Angestellten'], ['Genitiv', 'des / eines Angestellten', 'der Angestellten', 'der Angestellten', 'Angestellter']])],
    examples: [
      ex('Ein [[Bekannter]] von mir arbeitet beim Radio.', 'Один мой знакомый работает на радио.', 'An acquaintance of mine works in radio.'),
      ex('Gibt es etwas [[Neues]]?', 'Есть что-нибудь новое?', 'Is there any news?'),
      ex('Wir haben [[Verwandte]] in Kanada.', 'У нас есть родственники в Канаде.', 'We have relatives in Canada.'),
      ex('Ich wünsche dir alles [[Gute]]!', 'Желаю тебе всего хорошего!', 'I wish you all the best!'),
      ex('Das [[Schlimmste]] haben wir hinter uns.', 'Самое страшное уже позади.', 'The worst is behind us.')
    ],
    pitfalls: [
      pit('ein Deutscher, но der Deutsche', 'ein Deutscher but der Deutsche', '<span class="wrong">Er ist ein Deutsche.</span> → <span class="right">Er ist ein Deutscher.</span> Это единственная национальность, которая склоняется так: <em>der Russe, der Franzose</em> — обычные существительные.', '<span class="wrong">Er ist ein Deutsche.</span> → <span class="right">Er ist ein Deutscher.</span> It is the only nationality that works this way; <em>der Russe, der Franzose</em> are ordinary nouns.'),
      pit('der Junge — не сюда', 'der Junge is different', '<em>der Junge</em> («мальчик») — n-склонение: <span class="right">ein Junge</span>, не <span class="wrong">ein Junger</span>. То же <em>der Kunde, der Kollege</em>.', '<em>der Junge</em> (boy) is an n-noun: <span class="right">ein Junge</span>, not <span class="wrong">ein Junger</span>. The same goes for <em>der Kunde, der Kollege</em>.')
    ],
    drills: [
      ch('de-g-nadj-1', 'Mein Bruder ist ___ bei der Stadt.', ['Angestellter', 'Angestellte', 'Angestellten'], 'Без артикля, мужской род, Nominativ → -er.', 'No article, masculine, nominative → -er.'),
      ch('de-g-nadj-2', 'Ich habe gestern einen alten ___ getroffen.', ['Bekannten', 'Bekannter', 'Bekannte'], 'Akkusativ после einen → -en.', 'Accusative after einen → -en.'),
      gap('de-g-nadj-3', 'Hast du etwas ___ erlebt? (interessant)', 'Interessantes', 'etwas + -es, с большой буквы.', 'etwas + -es, with a capital letter.'),
      ch('de-g-nadj-4', 'Alles ___ zum Geburtstag!', ['Gute', 'Gutes', 'Guten'], 'После alles → -e.', 'After alles → -e.'),
      ch('de-g-nadj-5', 'Die Zahl der ___ ist gesunken.', ['Arbeitslosen', 'Arbeitslose', 'Arbeitsloser'], 'Genitiv мн. ч. с артиклем → -en.', 'Genitive plural with an article → -en.'),
      gap('de-g-nadj-6', 'Für ___ unter 16 ist der Eintritt frei. (jugendlich)', 'Jugendliche', 'Akkusativ мн. ч. без артикля → -e.', 'Accusative plural without an article → -e.'),
      ord('de-g-nadj-7', 'Сегодня не произошло ничего особенного.', 'Nothing special happened today.', ['Heute', 'ist', 'nichts', 'Besonderes', 'passiert.'], 'nichts + Besonderes: -es и большая буква.', 'nichts + Besonderes: -es and a capital letter.')
    ]
  });

  /* ---------- B2 · das / dass & commas ---------- */
  lesson('das or dass? Commas that matter', {
    id: 'das_dass_komma', level: 'B2',
    title: b('das или dass? И где нужна запятая', 'das or dass? And where the comma goes'),
    summary: b('Можно заменить на dieses, jenes или welches → das. Нельзя → dass. Придаточное всегда отделяют запятой.', 'If you can replace it with dieses, jenes or welches → das. If not → dass. A subordinate clause always takes a comma.'),
    explanation: b(
      '<p><b>dass</b> — союз «что», глагол уходит в конец: <em>Ich weiß, <b>dass</b> du recht hast.</em></p>' +
      '<p><b>das</b> — артикль (<em>das Haus</em>), указательное местоимение (<em>Das stimmt.</em>) или относительное «который» (<em>das Buch, <b>das</b> ich lese</em>).</p>' +
      '<p><b>Проверка:</b> подставьте <em>dieses, jenes, welches</em>. Звучит нормально → <b>das</b>. Не звучит → <b>dass</b>.</p>' +
      '<p><b>Запятая ставится всегда:</b></p><ul><li>перед придаточным и после него: <em>Dass du kommst<b>,</b> freut mich.</em></li><li>перед <b>um / ohne / statt / außer / als … zu</b>: <em>Er ging<b>,</b> ohne zu grüßen.</em></li><li>перед распространённой zu-группой (с 2024 года всегда): <em>Sie hat vergessen<b>,</b> das Fenster zu schließen. Ich habe Lust<b>,</b> heute tanzen zu gehen.</em></li><li>перед <b>aber, sondern, denn</b></li></ul>' +
      '<p><b>Не ставится</b> перед <em>und, oder, sowie</em> между равными частями и перед <em>als / wie</em> без глагола: <em>Sie ist größer als ich.</em></p>',
      '<p><b>dass</b> is the conjunction “that”; the verb goes to the end: <em>Ich weiß, <b>dass</b> du recht hast.</em></p>' +
      '<p><b>das</b> is an article (<em>das Haus</em>), a demonstrative (<em>Das stimmt.</em>) or a relative pronoun (<em>das Buch, <b>das</b> ich lese</em>).</p>' +
      '<p><b>The test:</b> try <em>dieses, jenes, welches</em>. If it works → <b>das</b>. If it doesn’t → <b>dass</b>.</p>' +
      '<p><b>A comma is required:</b></p><ul><li>before and after a subordinate clause: <em>Dass du kommst<b>,</b> freut mich.</em></li><li>before <b>um / ohne / statt / außer / als … zu</b>: <em>Er ging<b>,</b> ohne zu grüßen.</em></li><li>before an extended zu-group (always, since 2024): <em>Sie hat vergessen<b>,</b> das Fenster zu schließen. Ich habe Lust<b>,</b> heute tanzen zu gehen.</em></li><li>before <b>aber, sondern, denn</b></li></ul>' +
      '<p><b>No comma</b> before <em>und, oder, sowie</em> between equal parts, or before <em>als / wie</em> without a verb: <em>Sie ist größer als ich.</em></p>'),
    tables: [table('Проверка заменой', 'The replacement test', ['Предложение', 'Проверка', 'Итог'], ['Sentence', 'Test', 'Result'], [0],
      [['Das Kleid, das sie trägt, ist neu.', 'welches ✓', 'das'], ['Das glaube ich nicht.', 'dieses ✓', 'das'], ['Ich glaube, dass es regnet.', 'dieses ✗', 'dass'], ['Es ist schade, dass du gehst.', 'welches ✗', 'dass']],
      [['Das Kleid, das sie trägt, ist neu.', 'welches ✓', 'das'], ['Das glaube ich nicht.', 'dieses ✓', 'das'], ['Ich glaube, dass es regnet.', 'dieses ✗', 'dass'], ['Es ist schade, dass du gehst.', 'welches ✗', 'dass']])],
    examples: [
      ex('Ich hoffe, [[dass]] alles klappt.', 'Надеюсь, что всё получится.', 'I hope that everything works out.'),
      ex('Das ist ein Problem, [[das]] uns alle betrifft.', 'Это проблема, которая касается всех нас.', 'It’s a problem that affects all of us.'),
      ex('[[Dass]] er lügt, sieht man sofort.', 'Что он врёт, видно сразу.', 'You can tell at once that he’s lying.'),
      ex('Sie ging nach Hause, [[ohne]] sich zu verabschieden.', 'Она ушла домой, не попрощавшись.', 'She went home without saying goodbye.')
    ],
    pitfalls: [
      pit('Английская запятая после обстоятельства', 'No comma after an opening phrase', '<span class="wrong">Nach dem Essen, gehen wir spazieren.</span> → <span class="right">Nach dem Essen gehen wir spazieren.</span> После обстоятельства в начале запятой нет.', '<span class="wrong">Nach dem Essen, gehen wir spazieren.</span> → <span class="right">Nach dem Essen gehen wir spazieren.</span> Unlike English, German has no comma here.'),
      pit('das, dass рядом', 'das and dass side by side', '<em>Ich weiß, <span class="right">dass das</span> nicht stimmt.</em> Первое — союз, второе — «это».', '<em>Ich weiß, <span class="right">dass das</span> nicht stimmt.</em> The first is the conjunction, the second means “that thing”.')
    ],
    drills: [
      ch('de-g-dass-1', 'Ich finde es toll, ___ du mitkommst.', ['dass', 'das'], 'dieses / welches не подставить → dass.', 'dieses / welches doesn’t fit → dass.'),
      ch('de-g-dass-2', 'Das Hotel, ___ wir gebucht haben, liegt am See.', ['das', 'dass'], '= welches → das.', '= welches → das.'),
      ch('de-g-dass-3', 'Glaubst du, ___ das eine gute Idee ist?', ['dass', 'das'], 'Союз после glauben → dass.', 'Conjunction after glauben → dass.'),
      gap('de-g-dass-4', '___ habe ich nicht gewusst.', 'Das', '= dieses habe ich nicht gewusst → Das.', '= dieses habe ich nicht gewusst → Das.'),
      ch('de-g-dass-5', b('Где запятая стоит верно?', 'Which one is punctuated correctly?'), ['Nach der Arbeit gehe ich schwimmen.', 'Nach der Arbeit, gehe ich schwimmen.', 'Nach, der Arbeit gehe ich schwimmen.'], 'После обстоятельства запятая не ставится.', 'There is no comma after an adverbial.'),
      ch('de-g-dass-6', 'Er spart, ___ eine Reise machen zu können.', ['um', 'dass', 'das'], 'Цель + zu + инфинитив → um … zu, с запятой.', 'Purpose + zu + infinitive → um … zu, with a comma.'),
      ord('de-g-dass-7', 'Я знаю, что это трудно.', 'I know that this is difficult.', ['Ich', 'weiß,', 'dass', 'das', 'schwer', 'ist.'], 'dass (союз) + das («это»), глагол в конце.', 'dass (conjunction) + das (this), verb at the end.')
    ]
  });

  /* ---------- B2 · brauchen, haben, sein + zu ---------- */
  lesson('nicht brauchen zu, haben zu, sein zu', {
    id: 'brauchen_haben_sein_zu', level: 'B2',
    title: b('Замена модальных глаголов: nicht brauchen zu, haben zu, sein zu', 'Alternatives to modal verbs: nicht brauchen zu, haben zu, sein zu'),
    summary: b('nicht brauchen zu = не нужно; haben zu = должен сам; sein zu = это нужно или можно сделать.', 'nicht brauchen zu = needn’t; haben zu = somebody must do it; sein zu = it must or can be done.'),
    explanation: b(
      '<p><b>nicht / nur / kaum brauchen + zu</b> — «не нужно, нужно лишь». Это отрицание <em>müssen</em>: <em>Du musst nicht warten.</em> = <em>Du <b>brauchst nicht zu</b> warten.</em></p>' +
      '<p><b>haben + zu</b> — обязанность, активный смысл, строже <em>müssen</em>: <em>Besucher <b>haben</b> sich an der Pforte <b>zu</b> melden.</em></p>' +
      '<p><b>sein + zu</b> — пассивный смысл, действие совершают с предметом. По контексту «нужно» или «можно»:</p>' +
      '<ul><li><em>Das Formular <b>ist</b> bis Montag ab<b>zu</b>geben.</em> = muss abgegeben werden</li><li><em>Der Fehler <b>ist</b> leicht <b>zu</b> finden.</em> = kann gefunden werden</li><li><em>Das <b>ist</b> nicht <b>zu</b> glauben!</em> = kann man nicht glauben</li></ul>' +
      '<p>У отделяемых глаголов <b>zu</b> встаёт внутрь: <em>ab<b>zu</b>geben, aus<b>zu</b>füllen</em>.</p>',
      '<p><b>nicht / nur / kaum brauchen + zu</b> — “needn’t, only need to”. It is the negative of <em>müssen</em>: <em>Du musst nicht warten.</em> = <em>Du <b>brauchst nicht zu</b> warten.</em></p>' +
      '<p><b>haben + zu</b> — an obligation, active, stricter than <em>müssen</em>: <em>Besucher <b>haben</b> sich an der Pforte <b>zu</b> melden.</em></p>' +
      '<p><b>sein + zu</b> — passive in meaning: something must or can be done to the subject.</p>' +
      '<ul><li><em>Das Formular <b>ist</b> bis Montag ab<b>zu</b>geben.</em> = muss abgegeben werden</li><li><em>Der Fehler <b>ist</b> leicht <b>zu</b> finden.</em> = kann gefunden werden</li><li><em>Das <b>ist</b> nicht <b>zu</b> glauben!</em> = kann man nicht glauben</li></ul>' +
      '<p>With separable verbs <b>zu</b> goes inside: <em>ab<b>zu</b>geben, aus<b>zu</b>füllen</em>.</p>'),
    tables: [table('Кто действует?', 'Who does it?', ['Конструкция', 'Смысл', 'Равно'], ['Construction', 'Meaning', 'Equals'], [0, 2],
      [['Er hat die Rechnung zu bezahlen.', 'активно: он обязан', 'Er muss sie bezahlen.'], ['Die Rechnung ist zu bezahlen.', 'пассивно: её нужно оплатить', 'Sie muss bezahlt werden.'], ['Er braucht nicht zu bezahlen.', 'нет необходимости', 'Er muss nicht bezahlen.']],
      [['Er hat die Rechnung zu bezahlen.', 'active: he is obliged', 'Er muss sie bezahlen.'], ['Die Rechnung ist zu bezahlen.', 'passive: it has to be paid', 'Sie muss bezahlt werden.'], ['Er braucht nicht zu bezahlen.', 'no necessity', 'Er muss nicht bezahlen.']])],
    examples: [
      ex('Du [[brauchst]] dich nicht [[zu]] entschuldigen.', 'Тебе не нужно извиняться.', 'You don’t need to apologise.'),
      ex('Alle Türen [[sind]] nachts [[abzuschließen]].', 'Все двери на ночь следует запирать.', 'All doors must be locked at night.'),
      ex('Ich [[habe]] heute noch viel [[zu]] erledigen.', 'Мне сегодня ещё много чего нужно сделать.', 'I still have a lot to do today.'),
      ex('Die Schrift [[ist]] kaum [[zu]] lesen.', 'Почерк почти невозможно разобрать.', 'The writing is barely legible.')
    ],
    pitfalls: [
      pit('nicht müssen ≠ нельзя', 'nicht müssen is not “mustn’t”', '<em>Du musst nicht kommen</em> = <em>Du brauchst nicht zu kommen</em> («можешь не приходить»). «Нельзя» — <span class="right">Du darfst nicht kommen</span>.', '<em>Du musst nicht kommen</em> = <em>Du brauchst nicht zu kommen</em> (you don’t have to). “You mustn’t” is <span class="right">Du darfst nicht kommen</span>.'),
      pit('brauchen без отрицания', 'brauchen without a negative', '<span class="wrong">Ich brauche zu arbeiten.</span> → <span class="right">Ich muss arbeiten.</span> brauchen + zu живёт только с nicht, kein, nur, kaum.', '<span class="wrong">Ich brauche zu arbeiten.</span> → <span class="right">Ich muss arbeiten.</span> brauchen + zu only works with nicht, kein, nur, kaum.')
    ],
    drills: [
      ch('de-g-bhs-1', 'Morgen ist Feiertag. Du ___ nicht früh aufzustehen.', ['brauchst', 'musst', 'sollst'], 'nicht + zu-инфинитив → brauchst.', 'nicht + zu-infinitive → brauchst.'),
      ch('de-g-bhs-2', 'Die Miete ___ bis zum dritten Werktag zu zahlen.', ['ist', 'hat', 'braucht'], 'Подлежащее — предмет, пассивный смысл → sein zu.', 'The subject is a thing, passive meaning → sein zu.'),
      ch('de-g-bhs-3', 'Der Mieter ___ den Schaden sofort zu melden.', ['hat', 'ist', 'wird'], 'Действует сам человек → haben zu.', 'The person acts → haben zu.'),
      gap('de-g-bhs-4', 'Das Formular ist bitte bis Montag vollständig ___. (ausfüllen)', 'auszufüllen', 'zu между приставкой и корнем: aus-zu-füllen.', 'zu goes between prefix and stem: aus-zu-füllen.'),
      ch('de-g-bhs-5', '„Das Problem ist nicht zu lösen.“ =', ['Man kann es nicht lösen.', 'Man darf es nicht lösen.', 'Man braucht es nicht zu lösen.'], 'Здесь sein zu = «можно»; с nicht — «невозможно».', 'Here sein zu means “can”; with nicht, “impossible”.'),
      ch('de-g-bhs-6', 'Du brauchst mich nur ___.', ['anzurufen', 'anrufen', 'zu anrufen'], 'nur brauchen + zu: an-zu-rufen.', 'nur brauchen + zu: an-zu-rufen.'),
      ord('de-g-bhs-7', 'Тебе не нужно меня забирать.', 'You don’t need to pick me up.', ['Du', 'brauchst', 'mich', 'nicht', 'abzuholen.'], 'brauchen + nicht + ab-zu-holen.', 'brauchen + nicht + ab-zu-holen.')
    ]
  });

  /* ---------- C1 · apposition ---------- */
  lesson('Apposition: Frau Weber, die neue Chefin, …', {
    id: 'apposition', level: 'C1',
    title: b('Приложение (Apposition)', 'Apposition'),
    summary: b('Пояснение в запятых стоит в том же падеже, что и слово, к которому оно относится.', 'The added explanation between commas takes the same case as the noun it belongs to.'),
    explanation: b(
      '<p>Приложение коротко поясняет существительное без придаточного: <em>Frau Weber<b>, die neue Chefin,</b> kommt aus Kiel.</em> Это признак письменного, плотного стиля.</p>' +
      '<p><b>Главное правило — тот же падеж:</b></p>' +
      '<ul><li>Nom.: <em>Mein Bruder, <b>ein guter Koch</b>, hat geholfen.</em></li><li>Akk.: <em>Ich kenne Herrn Roth, <b>den neuen Trainer</b>.</em></li><li>Dat.: <em>Wir sprachen mit Frau Roth, <b>der Leiterin</b> des Museums.</em></li><li>Gen.: <em>das Werk Goethes, <b>des größten</b> deutschen <b>Dichters</b></em></li></ul>' +
      '<p>Приложение с <b>als</b> запятыми не выделяется и тоже согласуется: <em>Ihnen <b>als erfahrenem Arzt</b> vertraue ich.</em></p>' +
      '<p><b>Даты:</b> <em>am Montag, <b>dem 5. Mai</b></em> (или <em>den 5. Mai</em> — допустимы оба варианта).</p>' +
      '<p>После меры приложение без предлога: <em>ein Glas <b>Wasser</b>, mit zwei Litern <b>Milch</b></em>.</p>',
      '<p>An apposition explains a noun briefly, without a relative clause: <em>Frau Weber<b>, die neue Chefin,</b> kommt aus Kiel.</em> It is typical of dense written style.</p>' +
      '<p><b>The main rule is: same case.</b></p>' +
      '<ul><li>Nom.: <em>Mein Bruder, <b>ein guter Koch</b>, hat geholfen.</em></li><li>Acc.: <em>Ich kenne Herrn Roth, <b>den neuen Trainer</b>.</em></li><li>Dat.: <em>Wir sprachen mit Frau Roth, <b>der Leiterin</b> des Museums.</em></li><li>Gen.: <em>das Werk Goethes, <b>des größten</b> deutschen <b>Dichters</b></em></li></ul>' +
      '<p>With <b>als</b> there are no commas, but the case still agrees: <em>Ihnen <b>als erfahrenem Arzt</b> vertraue ich.</em></p>' +
      '<p><b>Dates:</b> <em>am Montag, <b>dem 5. Mai</b></em> (<em>den 5. Mai</em> is also accepted).</p>' +
      '<p>After a measure there is no preposition: <em>ein Glas <b>Wasser</b>, mit zwei Litern <b>Milch</b></em>.</p>'),
    examples: [
      ex('Wien, [[die Hauptstadt Österreichs]], hat zwei Millionen Einwohner.', 'В Вене, столице Австрии, живут два миллиона человек.', 'Vienna, the capital of Austria, has a population of two million.'),
      ex('Ich treffe mich mit Jonas, [[meinem ältesten Freund]].', 'Я встречаюсь с Йонасом, моим самым старым другом.', 'I’m meeting Jonas, my oldest friend.'),
      ex('Der Film handelt von Marie Curie, [[einer der bekanntesten Forscherinnen]].', 'Фильм рассказывает о Марии Кюри, одной из самых известных учёных.', 'The film is about Marie Curie, one of the best-known scientists.'),
      ex('Die Prüfung findet am Freitag, [[dem 12. Juni]], statt.', 'Экзамен состоится в пятницу, 12 июня.', 'The exam takes place on Friday, 12 June.')
    ],
    pitfalls: [
      pit('Приложение «застряло» в Nominativ', 'Stuck in the nominative', '<span class="wrong">mit Herrn Klein, der neue Kollege</span> → <span class="right">mit Herrn Klein, dem neuen Kollegen</span>.', '<span class="wrong">mit Herrn Klein, der neue Kollege</span> → <span class="right">mit Herrn Klein, dem neuen Kollegen</span>.'),
      pit('Забытая вторая запятая', 'The missing second comma', 'Приложение выделяют с двух сторон: <span class="right">Anna, meine Schwester, wohnt in Rom.</span>', 'Set the apposition off on both sides: <span class="right">Anna, meine Schwester, wohnt in Rom.</span>')
    ],
    drills: [
      ch('de-g-app-1', 'Kennst du Herrn Yilmaz, ___?', ['unseren neuen Nachbarn', 'unser neuer Nachbar', 'unserem neuen Nachbarn'], 'kennen + Akk. → приложение в Akkusativ.', 'kennen + acc. → apposition in the accusative.'),
      ch('de-g-app-2', 'Sie wohnt bei ihrer Tante, ___.', ['einer pensionierten Lehrerin', 'eine pensionierte Lehrerin', 'einen pensionierten Lehrerin'], 'bei + Dativ → einer.', 'bei + dative → einer.'),
      ch('de-g-app-3', 'Die Rede des Kanzlers, ___, dauerte zwei Stunden.', ['eines geübten Redners', 'ein geübter Redner', 'einem geübten Redner'], 'Опорное слово в Genitiv → Genitiv.', 'The noun is genitive → genitive.'),
      gap('de-g-app-4', 'Das Fest beginnt am Samstag, ___ 3. August.', 'dem', 'am = an dem → dem (возможно и den).', 'am = an dem → dem (den is also accepted).', ['den']),
      ch('de-g-app-5', 'Ich rate dir ___ Freund, das nicht zu tun.', ['als', 'wie', 'als ob'], 'Роль, качество → als.', 'A role → als.'),
      ord('de-g-app-6', 'Анна, моя сестра, живёт в Риме.', 'Anna, my sister, lives in Rome.', ['Anna,', 'meine', 'Schwester,', 'wohnt', 'in', 'Rom.'], 'Приложение в запятых сразу после имени.', 'The apposition follows the name, between commas.')
    ]
  });

  /* ---------- C1 · clause ↔ noun phrase ---------- */
  lesson('Clause to noun phrase: weil → wegen, obwohl → trotz', {
    id: 'verbal_nominal', level: 'C1',
    title: b('Придаточное ↔ предложная группа', 'Clause ↔ prepositional phrase'),
    summary: b('Союз превращается в предлог, глагол — в существительное: weil es regnet → wegen des Regens.', 'The conjunction becomes a preposition and the verb a noun: weil es regnet → wegen des Regens.'),
    explanation: b(
      '<p>На экзаменах C1 и в научных текстах часто нужно «свернуть» придаточное. Шаги:</p>' +
      '<ol><li>союз → предлог: <em>weil → <b>wegen</b></em></li><li>глагол или прилагательное → существительное: <em>ankommen → <b>die Ankunft</b></em></li><li>подлежащее или дополнение → <b>Genitiv</b> (или <em>von + Dat.</em>): <em>die Preise steigen → der Anstieg <b>der Preise</b></em></li><li>местоимение → притяжательное: <em>nachdem <b>er</b> ankam → nach <b>seiner</b> Ankunft</em></li><li>наречие → прилагательное: <em>weil es <b>stark</b> regnete → wegen des <b>starken</b> Regens</em></li></ol>' +
      '<p>В разговоре лучше наоборот: разверните группу в придаточное, будет живее.</p>',
      '<p>C1 exams and academic texts often require you to condense a clause. The steps:</p>' +
      '<ol><li>conjunction → preposition: <em>weil → <b>wegen</b></em></li><li>verb or adjective → noun: <em>ankommen → <b>die Ankunft</b></em></li><li>subject or object → <b>genitive</b> (or <em>von + dat.</em>): <em>die Preise steigen → der Anstieg <b>der Preise</b></em></li><li>pronoun → possessive: <em>nachdem <b>er</b> ankam → nach <b>seiner</b> Ankunft</em></li><li>adverb → adjective: <em>weil es <b>stark</b> regnete → wegen des <b>starken</b> Regens</em></li></ol>' +
      '<p>In conversation do the reverse: a clause sounds livelier.</p>'),
    tables: [table('Союз → предлог', 'Conjunction → preposition', ['Смысл', 'союз', 'предлог', 'пример'], ['Meaning', 'conjunction', 'preposition', 'example'], [1, 2, 3],
      [['причина', 'weil, da', 'wegen, aufgrund + Gen.', 'aufgrund des Streiks'], ['уступка', 'obwohl', 'trotz + Gen.', 'trotz der Kälte'], ['цель', 'um … zu, damit', 'zu + Dat.', 'zur Verbesserung der Luft'], ['условие', 'wenn, falls', 'bei + Dat.', 'bei schlechtem Wetter'], ['до', 'bevor', 'vor + Dat.', 'vor dem Essen'], ['после', 'nachdem', 'nach + Dat.', 'nach ihrer Rückkehr'], ['в течение', 'während', 'während + Gen.', 'während der Fahrt'], ['способ', 'indem', 'durch + Akk.', 'durch regelmäßiges Üben']],
      [['cause', 'weil, da', 'wegen, aufgrund + gen.', 'aufgrund des Streiks'], ['concession', 'obwohl', 'trotz + gen.', 'trotz der Kälte'], ['purpose', 'um … zu, damit', 'zu + dat.', 'zur Verbesserung der Luft'], ['condition', 'wenn, falls', 'bei + dat.', 'bei schlechtem Wetter'], ['before', 'bevor', 'vor + dat.', 'vor dem Essen'], ['after', 'nachdem', 'nach + dat.', 'nach ihrer Rückkehr'], ['during', 'während', 'während + gen.', 'während der Fahrt'], ['means', 'indem', 'durch + acc.', 'durch regelmäßiges Üben']])],
    examples: [
      ex('[[Trotz seiner Müdigkeit]] fuhr er weiter.', 'Несмотря на усталость, он ехал дальше.', 'Despite his tiredness he drove on.'),
      ex('[[Nach dem Ende des Konzerts]] gab es Applaus.', 'После окончания концерта раздались аплодисменты.', 'There was applause after the end of the concert.'),
      ex('[[Bei Regen]] findet das Fest in der Halle statt.', 'В случае дождя праздник пройдёт в зале.', 'If it rains, the party will be held indoors.'),
      ex('[[Durch den Bau]] der Brücke sparen Pendler Zeit.', 'Благодаря строительству моста жители пригородов экономят время.', 'Commuters save time thanks to the construction of the bridge.')
    ],
    pitfalls: [
      pit('während: союз и предлог', 'während is both', '<em><b>Während</b> wir aßen, …</em> (союз, глагол в конце) — <em><b>während</b> des Essens</em> (предлог + Genitiv).', '<em><b>Während</b> wir aßen, …</em> (conjunction, verb at the end) — <em><b>während</b> des Essens</em> (preposition + genitive).'),
      pit('trotz ≠ trotzdem ≠ obwohl', 'trotz ≠ trotzdem ≠ obwohl', '<em>trotz</em> + существительное; <em>trotzdem</em> — наречие, начинает главное предложение; <em>obwohl</em> — союз с глаголом в конце.', '<em>trotz</em> + noun; <em>trotzdem</em> is an adverb in a main clause; <em>obwohl</em> is a conjunction with the verb at the end.')
    ],
    drills: [
      ch('de-g-vn-1', 'Weil es stark schneite, fiel der Zug aus. = ___ fiel der Zug aus.', ['Wegen des starken Schneefalls', 'Trotz des starken Schneefalls', 'Bei dem starken Schneefall zu'], 'Причина → wegen + Gen.', 'Cause → wegen + gen.'),
      ch('de-g-vn-2', 'Obwohl er krank war, arbeitete er. = ___ arbeitete er.', ['Trotz seiner Krankheit', 'Wegen seiner Krankheit', 'Trotzdem seiner Krankheit'], 'Уступка → trotz; er → seiner.', 'Concession → trotz; er → seiner.'),
      ch('de-g-vn-3', 'Bevor sie abreiste, … = ___', ['Vor ihrer Abreise', 'Bevor ihrer Abreise', 'Vor ihre Abreise'], 'vor + Dativ (время), sie → ihr-.', 'vor + dative (time), sie → ihr-.'),
      gap('de-g-vn-4', 'Wenn das Wetter schön ist, grillen wir. = ___ schönem Wetter grillen wir.', 'Bei', 'Условие → bei + Dat.', 'Condition → bei + dat.'),
      ch('de-g-vn-5', 'Man lernt, indem man wiederholt. = Man lernt ___ Wiederholung.', ['durch', 'zu', 'aufgrund'], 'Способ → durch + Akk.', 'Means → durch + acc.'),
      gap('de-g-vn-6', 'Um das Klima zu schützen, … = ___ Schutz des Klimas …', 'Zum', 'Цель → zu + dem = zum.', 'Purpose → zu + dem = zum.'),
      ord('de-g-vn-7', 'После его приезда мы поели.', 'After his arrival we ate.', ['Nach', 'seiner', 'Ankunft', 'haben', 'wir', 'gegessen.'], 'nachdem er ankam → nach seiner Ankunft.', 'nachdem er ankam → nach seiner Ankunft.')
    ]
  });

  /* ---------- C1 · genitive verbs & adjectives ---------- */
  lesson('Verbs & adjectives with the genitive: bedürfen, sich bewusst sein', {
    id: 'genitivverben', level: 'C1',
    title: b('Глаголы и прилагательные с Genitiv', 'Verbs and adjectives with the genitive'),
    summary: b('Небольшая группа книжных слов требует Genitiv: bedürfen, gedenken, sich bedienen; sich bewusst, sicher, würdig.', 'A small, formal group takes the genitive: bedürfen, gedenken, sich bedienen; sich bewusst, sicher, würdig.'),
    explanation: b(
      '<p>В прессе, законах и речах живут слова с дополнением в <b>Genitiv</b>:</p>' +
      '<ul><li><b>bedürfen</b> — нуждаться: <em>Das bedarf <b>einer Erklärung</b>.</em></li><li><b>gedenken</b> — чтить память: <em>Wir gedenken <b>der Opfer</b>.</em></li><li><b>sich bedienen</b> — пользоваться: <em>Er bediente sich <b>eines Tricks</b>.</em></li><li><b>sich enthalten</b> — воздержаться: <em>Sie enthielt sich <b>der Stimme</b>.</em></li><li><b>sich erfreuen</b> — пользоваться (популярностью): <em>Yoga erfreut sich <b>großer Beliebtheit</b>.</em></li></ul>' +
      '<p><b>Юридическое:</b> <em>jemanden <b>des Mordes</b> anklagen / verdächtigen / beschuldigen / überführen</em>.</p>' +
      '<p><b>Прилагательные</b> (стоят после дополнения): <em>sich <b>eines Fehlers bewusst</b> sein, sich <b>seiner Sache sicher</b> sein, <b>der Rede wert</b>, <b>des Lebens müde</b></em>.</p>' +
      '<p>Устойчивые обстоятельства: <em>eines Tages, meines Erachtens (m. E.), schweren Herzens, guten Mutes</em>.</p>',
      '<p>Newspapers, laws and speeches use words with a <b>genitive</b> object:</p>' +
      '<ul><li><b>bedürfen</b> — to require: <em>Das bedarf <b>einer Erklärung</b>.</em></li><li><b>gedenken</b> — to commemorate: <em>Wir gedenken <b>der Opfer</b>.</em></li><li><b>sich bedienen</b> — to make use of: <em>Er bediente sich <b>eines Tricks</b>.</em></li><li><b>sich enthalten</b> — to abstain: <em>Sie enthielt sich <b>der Stimme</b>.</em></li><li><b>sich erfreuen</b> — to enjoy (popularity): <em>Yoga erfreut sich <b>großer Beliebtheit</b>.</em></li></ul>' +
      '<p><b>Legal:</b> <em>jemanden <b>des Mordes</b> anklagen / verdächtigen / beschuldigen / überführen</em>.</p>' +
      '<p><b>Adjectives</b> (they follow the noun): <em>sich <b>eines Fehlers bewusst</b> sein, sich <b>seiner Sache sicher</b> sein, <b>der Rede wert</b>, <b>des Lebens müde</b></em>.</p>' +
      '<p>Fixed adverbials: <em>eines Tages, meines Erachtens (m. E.), schweren Herzens, guten Mutes</em>.</p>'),
    tables: [table('Книжно → проще', 'Formal → everyday', ['Genitiv', 'в разговоре'], ['Genitive', 'in conversation'], [0, 1],
      [['Das bedarf keiner Antwort.', 'Darauf muss man nicht antworten.'], ['Er bedient sich fremder Ideen.', 'Er benutzt fremde Ideen.'], ['Wir gedenken der Toten.', 'Wir denken an die Toten.'], ['Sie ist sich der Gefahr bewusst.', 'Sie kennt die Gefahr.']],
      [['Das bedarf keiner Antwort.', 'Darauf muss man nicht antworten.'], ['Er bedient sich fremder Ideen.', 'Er benutzt fremde Ideen.'], ['Wir gedenken der Toten.', 'Wir denken an die Toten.'], ['Sie ist sich der Gefahr bewusst.', 'Sie kennt die Gefahr.']])],
    examples: [
      ex('Diese Regelung bedarf [[einer Überarbeitung]].', 'Это правило нуждается в переработке.', 'This rule needs revising.'),
      ex('Ich bin mir [[meiner Verantwortung]] bewusst.', 'Я осознаю свою ответственность.', 'I’m aware of my responsibility.'),
      ex('[[Schweren Herzens]] verkauften sie das Haus.', 'С тяжёлым сердцем они продали дом.', 'They sold the house with a heavy heart.'),
      ex('Drei Abgeordnete enthielten sich [[der Stimme]].', 'Трое депутатов воздержались.', 'Three MPs abstained.')
    ],
    pitfalls: [
      pit('gedenken + zu — другое', 'gedenken + zu is different', '<em>Wir gedenken der Opfer</em> — «чтим память». <em>Was gedenken Sie zu tun?</em> — «Что вы намерены делать?»', '<em>Wir gedenken der Opfer</em> — we commemorate. <em>Was gedenken Sie zu tun?</em> — What do you intend to do?'),
      pit('sich стоит в Dativ', 'sich in the dative', '<em>Ich bin <b>mir</b> dessen bewusst</em>: sich здесь в Dativ, а то, что осознают, — в Genitiv.', '<em>Ich bin <b>mir</b> dessen bewusst</em>: the reflexive is dative, the thing you are aware of is genitive.')
    ],
    drills: [
      ch('de-g-genv-1', 'Das bedarf ___ Prüfung.', ['einer genauen', 'eine genaue', 'einem genauen'], 'bedürfen + Genitiv, die Prüfung → einer.', 'bedürfen + genitive, die Prüfung → einer.'),
      ch('de-g-genv-2', 'Er ist sich ___ bewusst.', ['des Risikos', 'das Risiko', 'dem Risiko'], 'sich bewusst sein + Genitiv.', 'sich bewusst sein + genitive.'),
      ch('de-g-genv-3', 'Man verdächtigt ihn ___.', ['des Betrugs', 'dem Betrug', 'den Betrug'], 'jemanden (Akk.) einer Sache (Gen.) verdächtigen.', 'jemanden (acc.) einer Sache (gen.) verdächtigen.'),
      gap('de-g-genv-4', '___ Tages stand er einfach vor der Tür. (ein)', 'Eines', 'eines Tages — однажды.', 'eines Tages — one day.'),
      ch('de-g-genv-5', 'Das Café erfreut sich ___.', ['großer Beliebtheit', 'große Beliebtheit', 'großem Beliebtheit'], 'Genitiv без артикля, женский род → -er.', 'Genitive without an article, feminine → -er.'),
      ord('de-g-genv-6', 'По моему мнению, это ошибка.', 'In my view this is a mistake.', ['Meines', 'Erachtens', 'ist', 'das', 'ein', 'Fehler.'], 'meines Erachtens — устойчивый Genitiv.', 'meines Erachtens is a fixed genitive.')
    ]
  });

  /* ---------- C1 · Nachfeld ---------- */
  lesson('After the bracket: Nachfeld & Ausklammerung', {
    id: 'nachfeld', level: 'C1',
    title: b('За рамкой: что можно вынести в конец', 'Beyond the bracket: what can follow the final verb'),
    summary: b('После глагольной рамки обычно ничего нет. Исключения: сравнения с als / wie, придаточные, длинные предложные группы.', 'Normally nothing follows the verb bracket. Exceptions: comparisons with als / wie, clauses, long prepositional phrases.'),
    explanation: b(
      '<p>Немецкая рамка закрывается вторым глаголом: <em>Ich <b>habe</b> gestern lange <b>gewartet</b>.</em> Место после неё — <b>Nachfeld</b>.</p>' +
      '<p><b>Выносится почти всегда:</b></p><ul><li>придаточные и zu-группы: <em>Ich habe <b>gehört</b>, dass er umzieht.</em></li><li>сравнения с <b>als / wie</b>: <em>Sie hat besser <b>gespielt</b> als ihr Bruder.</em></li></ul>' +
      '<p><b>Можно вынести</b> — для ритма или акцента:</p><ul><li>длинную предложную группу: <em>Er hat lange <b>gesprochen</b> über seine Zeit in Afrika.</em></li><li>перечисление: <em>Wir haben viel <b>gesehen</b>: Berge, Seen, kleine Dörfer.</em></li><li>уточнение: <em>Ich <b>rufe</b> dich <b>an</b>, und zwar morgen früh.</em></li></ul>' +
      '<p><b>Нельзя</b> выносить дополнение в Akkusativ / Dativ без предлога и короткие местоимения.</p>',
      '<p>The German bracket is closed by the second verb: <em>Ich <b>habe</b> gestern lange <b>gewartet</b>.</em> The slot after it is the <b>Nachfeld</b>.</p>' +
      '<p><b>Almost always moved out:</b></p><ul><li>clauses and zu-phrases: <em>Ich habe <b>gehört</b>, dass er umzieht.</em></li><li>comparisons with <b>als / wie</b>: <em>Sie hat besser <b>gespielt</b> als ihr Bruder.</em></li></ul>' +
      '<p><b>May be moved out</b> for rhythm or emphasis:</p><ul><li>a long prepositional phrase: <em>Er hat lange <b>gesprochen</b> über seine Zeit in Afrika.</em></li><li>a list: <em>Wir haben viel <b>gesehen</b>: Berge, Seen, kleine Dörfer.</em></li><li>an afterthought: <em>Ich <b>rufe</b> dich <b>an</b>, und zwar morgen früh.</em></li></ul>' +
      '<p>You <b>cannot</b> move out an accusative or dative object without a preposition, or a short pronoun.</p>'),
    examples: [
      ex('Er hat schneller geantwortet [[als erwartet]].', 'Он ответил быстрее, чем ожидалось.', 'He answered sooner than expected.'),
      ex('Ich habe mich gefreut [[über deinen langen Brief]].', 'Я обрадовался твоему длинному письму.', 'I was so pleased about your long letter.'),
      ex('Wir müssen reden, [[und zwar sofort]].', 'Нам нужно поговорить, причём немедленно.', 'We need to talk, and right now.'),
      ex('Sie hat genauso reagiert [[wie ihre Mutter]].', 'Она отреагировала точно так же, как её мать.', 'She reacted exactly like her mother.')
    ],
    pitfalls: [
      pit('Калька с русского и английского', 'Copying English word order', '<span class="wrong">Ich habe gekauft ein neues Fahrrad.</span> → <span class="right">Ich habe ein neues Fahrrad gekauft.</span> Дополнение без предлога остаётся внутри рамки.', '<span class="wrong">Ich habe gekauft ein neues Fahrrad.</span> → <span class="right">Ich habe ein neues Fahrrad gekauft.</span> An object without a preposition stays inside the bracket.'),
      pit('als внутри рамки', 'als inside the bracket', '<em>Sie hat besser als ihr Bruder gespielt</em> — не ошибка, но тяжелее. Естественнее: <span class="right">Sie hat besser gespielt als ihr Bruder.</span>', '<em>Sie hat besser als ihr Bruder gespielt</em> is not wrong but heavier. More natural: <span class="right">Sie hat besser gespielt als ihr Bruder.</span>')
    ],
    drills: [
      ch('de-g-nf-1', b('Какой порядок слов верный?', 'Which word order is correct?'), ['Ich habe gestern einen Film gesehen.', 'Ich habe gesehen gestern einen Film.', 'Ich habe gestern gesehen einen Film.'], 'Akkusativ-дополнение не выносится.', 'An accusative object cannot follow the bracket.'),
      ch('de-g-nf-2', b('Что звучит естественнее?', 'Which sounds most natural?'), ['Es hat länger gedauert als geplant.', 'Es hat als geplant länger gedauert.', 'Es hat gedauert länger als geplant.'], 'Сравнение с als выносится за рамку.', 'The als comparison goes after the bracket.'),
      ch('de-g-nf-3', 'Ich komme vorbei, ___ heute noch.', ['und zwar', 'nämlich dass', 'sodass'], 'Уточнение → und zwar.', 'An afterthought → und zwar.'),
      gap('de-g-nf-4', 'Er hat genauso laut gelacht ___ früher.', 'wie', 'genauso … wie.', 'genauso … wie.'),
      ord('de-g-nf-5', 'Она пела лучше, чем обычно.', 'She sang better than usual.', ['Sie', 'hat', 'besser', 'gesungen', 'als', 'sonst.'], 'Рамка hat … gesungen, затем сравнение.', 'The bracket hat … gesungen, then the comparison.')
    ]
  });

  /* ---------- extra tables & practice for the lessons above ---------- */
  function more(id, drills, tables) {
    var g = pack.grammar[id];
    if (!g) return;
    drills.forEach(function (d) { GT.registerDrill(d, 'grammar', id); g.drills.push(d); });
    if (tables) g.tables = (g.tables || []).concat(tables);
  }
  more('nominalisierte_adjektive', [
    ch('de-g-nadj-8', 'Sie ist die ___ in der Familie. (jung, Superlativ)', ['Jüngste', 'jüngste', 'Jüngsten'], 'Существительное → большая буква; Nominativ → -e.', 'Used as a noun → capital; nominative → -e.')
  ]);
  more('das_dass_komma', [
    ch('de-g-dass-8', 'Das Schlimmste ist, ___ niemand etwas gesagt hat.', ['dass', 'das'], 'Союз, заменить на welches нельзя → dass.', 'A conjunction; welches doesn’t fit → dass.')
  ]);
  more('brauchen_haben_sein_zu', [
    ch('de-g-bhs-8', 'Hunde ___ an der Leine zu führen.', ['sind', 'haben', 'brauchen'], 'Собак ведут — пассивный смысл → sein zu.', 'The dogs are led: passive meaning → sein zu.')
  ]);
  more('apposition', [
    ch('de-g-app-7', 'Er hat das Auto seiner Schwester, ___, verkauft.', ['einer Musikerin', 'eine Musikerin', 'einen Musikerin'], 'Опорное слово в Genitiv: seiner Schwester → einer.', 'The noun is genitive: seiner Schwester → einer.'),
    ch('de-g-app-8', 'Wir danken Dr. Vogel, ___.', ['unserem langjährigen Hausarzt', 'unser langjähriger Hausarzt', 'unseren langjährigen Hausarzt'], 'danken + Dativ → unserem.', 'danken + dative → unserem.')
  ], [table('Тот же падеж', 'Same case', ['Падеж', 'пример'], ['Case', 'example'], [1],
    [['Nominativ', 'Das ist Paul, mein bester Freund.'], ['Akkusativ', 'Ich besuche Paul, meinen besten Freund.'], ['Dativ', 'Ich helfe Paul, meinem besten Freund.'], ['Genitiv', 'das Haus meines Onkels, eines reichen Mannes']],
    [['Nominative', 'Das ist Paul, mein bester Freund.'], ['Accusative', 'Ich besuche Paul, meinen besten Freund.'], ['Dative', 'Ich helfe Paul, meinem besten Freund.'], ['Genitive', 'das Haus meines Onkels, eines reichen Mannes']])]);
  more('verbal_nominal', [
    ch('de-g-vn-8', 'Während wir fuhren, schlief sie. = ___ schlief sie.', ['Während der Fahrt', 'Bei die Fahrt', 'Nach der Fahrt'], 'während + Genitiv: der Fahrt.', 'während + genitive: der Fahrt.')
  ]);
  more('genitivverben', [
    ch('de-g-genv-7', 'Heute gedenken wir ___.', ['der Opfer', 'die Opfer', 'den Opfern'], 'gedenken + Genitiv.', 'gedenken + genitive.'),
    ch('de-g-genv-8', 'Bist du dir ___ ganz sicher?', ['deiner Sache', 'deine Sache', 'deinen Sachen'], 'sich einer Sache sicher sein → Genitiv.', 'sich einer Sache sicher sein → genitive.')
  ]);
  more('nachfeld', [
    ch('de-g-nf-6', b('Какой порядок слов верный?', 'Which word order is correct?'), ['Ich habe ihr das Buch gegeben.', 'Ich habe gegeben ihr das Buch.', 'Ich habe das Buch gegeben ihr.'], 'Дополнения без предлога остаются внутри рамки.', 'Objects without a preposition stay inside the bracket.'),
    ch('de-g-nf-7', 'Ich habe nicht gewusst, ___.', ['dass du kommst', 'dass kommst du', 'du dass kommst'], 'Придаточное стоит за рамкой, глагол в его конце.', 'The clause follows the bracket, with its own verb at the end.'),
    gap('de-g-nf-8', 'Der Film war besser, ___ ich gedacht hatte.', 'als', 'Сравнительная степень → als.', 'Comparative → als.')
  ], [table('Что стоит после рамки', 'What can follow the bracket', ['часть', 'за рамкой?', 'пример'], ['element', 'after the bracket?', 'example'], [2],
    [['придаточное', 'да, почти всегда', 'Er hat gesagt, dass er kommt.'], ['als / wie + сравнение', 'да, обычно', 'Es war teurer geworden als gedacht.'], ['длинная предложная группа', 'можно', 'Ich habe lange gewartet auf diesen Tag.'], ['дополнение без предлога', 'нет', 'Ich habe den Brief gelesen.']],
    [['subordinate clause', 'yes, almost always', 'Er hat gesagt, dass er kommt.'], ['als / wie + comparison', 'yes, usually', 'Es war teurer geworden als gedacht.'], ['long prepositional phrase', 'possible', 'Ich habe lange gewartet auf diesen Tag.'], ['object without preposition', 'no', 'Ich habe den Brief gelesen.']])]);
})();
