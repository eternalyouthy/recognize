/* English GRAMMAR · ten B2–C1 lessons: reduced clauses, compound adjectives, ’s / of / noun + noun, preparatory it, nouns + that / to / of,
 * sentence adverbs, will / would beyond the future, finer negation, purpose, verbs with two objects. British spelling.
 * Explanations ru + de inline. Drill ids are permanent. */
(function () {
  'use strict';
  var pack = GT._target;
  function b(ru, de) { return { ru: ru, de: de }; }
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function pit(tru, tde, hru, hde) { return { title: b(tru, tde), html: b(hru, hde) }; }
  function ch(id, q, options, ru, de) { return { id: id, kind: 'choice', q: q, options: options, answer: 0, explain: b(ru, de) }; }
  function gap(id, q, answer, ru, de, accepted) {
    var d = { id: id, kind: 'gap', q: q, answer: answer, explain: b(ru, de) };
    if (accepted) d.accepted = accepted;
    return d;
  }
  function ord(id, qru, qde, tokens, ru, de, accepted) {
    var d = { id: id, kind: 'reorder', q: b('Соберите: «' + qru + '»', 'Bilde den Satz: „' + qde + '“'), tokens: tokens, answer: tokens.join(' '), explain: b(ru, de) };
    if (accepted) d.accepted = accepted;
    return d;
  }
  function table(cru, cde, hru, hde, cols, rru, rde) { return { caption: b(cru, cde), head: b(hru, hde), deCols: cols, rows: b(rru, rde || rru) }; }
  function lesson(name, page) {
    pack.config.TOPICS.grammar.push({ id: page.id, name: name, level: page.level });
    GT.registerGrammar(page);
  }

  /* ---------- C1 · reduced clauses ---------- */
  lesson('Reduced clauses: when asked, if necessary, while waiting', {
    id: 'reduced-clauses', level: 'C1',
    title: 'Reduced clauses: when asked, if necessary',
    summary: b('После when, while, if, once, although можно убрать подлежащее и be: when asked = when she was asked.', 'Nach when, while, if, once, although dürfen Subjekt und be wegfallen: when asked = when she was asked.'),
    explanation: b(
      '<p>Если подлежащее придаточного и главной части одно и то же, после союза можно убрать <b>подлежащее + be</b>:</p>' +
      '<ul><li>+ <b>причастие прошедшего времени</b> (пассив): <em><b>When asked</b> about the money, he went red.</em> = when he was asked</li><li>+ <b>-ing</b> (актив): <em><b>While waiting</b> for the bus, I read the news.</em> = while I was waiting</li><li>+ <b>прилагательное</b>: <em><b>Although tired</b>, she carried on.</em></li><li>+ <b>группа с предлогом</b>: <em><b>When in</b> doubt, ask.</em></li></ul>' +
      '<p>Так сокращают после <em>when, while, if, unless, once, until, although, though</em>. После <em>because</em> так нельзя.</p>' +
      '<p>Готовые формулы: <em>if necessary, if possible, if in doubt, once finished, unless otherwise stated, as expected, as agreed</em>.</p>',
      '<p>Haben Nebensatz und Hauptsatz dasselbe Subjekt, dürfen nach der Konjunktion <b>Subjekt + be</b> wegfallen:</p>' +
      '<ul><li>+ <b>Partizip Perfekt</b> (Passiv): <em><b>When asked</b> about the money, he went red.</em> = when he was asked</li><li>+ <b>-ing</b> (Aktiv): <em><b>While waiting</b> for the bus, I read the news.</em> = while I was waiting</li><li>+ <b>Adjektiv</b>: <em><b>Although tired</b>, she carried on.</em></li><li>+ <b>Präpositionalgruppe</b>: <em><b>When in</b> doubt, ask.</em></li></ul>' +
      '<p>Das geht nach <em>when, while, if, unless, once, until, although, though</em>, aber nicht nach <em>because</em>.</p>' +
      '<p>Feste Formeln: <em>if necessary, if possible, if in doubt, once finished, unless otherwise stated, as expected, as agreed</em>.</p>'),
    tables: [table('Полная и краткая форма', 'Lange und kurze Form', ['полная', 'краткая'], ['lang', 'kurz'], [0, 1],
      [['when it is heated', 'when heated'], ['while I was cooking', 'while cooking'], ['if it is necessary', 'if necessary'], ['although she was ill', 'although ill'], ['once it is opened', 'once opened'], ['as we had agreed', 'as agreed']])],
    examples: [
      ex('[[When heated]], the metal expands.', 'При нагревании металл расширяется.', 'Beim Erhitzen dehnt sich das Metall aus.'),
      ex('[[While cleaning]] the attic, we found old letters.', 'Убирая чердак, мы нашли старые письма.', 'Beim Aufräumen des Dachbodens fanden wir alte Briefe.'),
      ex('Call me at night [[if necessary]].', 'Если нужно, звони мне ночью.', 'Ruf mich notfalls auch nachts an.'),
      ex('[[Once opened]], the sauce must be kept in the fridge.', 'После вскрытия соус нужно хранить в холодильнике.', 'Nach dem Öffnen muss die Soße im Kühlschrank aufbewahrt werden.'),
      ex('[[Though small]], the flat is full of light.', 'Квартира хоть и маленькая, но очень светлая.', 'Die Wohnung ist zwar klein, aber sehr hell.')
    ],
    pitfalls: [
      pit('Разные подлежащие', 'Verschiedene Subjekte', '<span class="wrong">While driving home, a deer jumped out.</span> — получается, что за рулём был олень. → <span class="right">While I was driving home, a deer jumped out.</span>', '<span class="wrong">While driving home, a deer jumped out.</span> Hier säße das Reh am Steuer. → <span class="right">While I was driving home, a deer jumped out.</span>'),
      pit('because + причастие', 'because + Partizip', '<span class="wrong">Because tired, I went to bed.</span> → <span class="right">Because I was tired, …</span> или <span class="right">Being tired, …</span>', '<span class="wrong">Because tired, I went to bed.</span> → <span class="right">Because I was tired, …</span> oder <span class="right">Being tired, …</span>')
    ],
    drills: [
      ch('en-g-redc-1', 'When ___ by a reporter, the mayor refused to comment.', ['asked', 'asking', 'was asked'], 'Мэра спросили — пассив: when asked.', 'Der Bürgermeister wurde gefragt, also Passiv: when asked.'),
      ch('en-g-redc-2', 'While ___ dinner, he listened to a podcast.', ['making', 'made', 'he making'], 'Он сам готовил — актив: -ing.', 'Er kochte selbst, also Aktiv: -ing.'),
      gap('en-g-redc-3', b('We can meet on Sunday if ___. (это необходимо)', 'We can meet on Sunday if ___. (nötig)'), 'necessary', 'if necessary = if it is necessary.', 'if necessary = if it is necessary.', ['needed', 'required', 'need be']),
      ch('en-g-redc-4', '___ exhausted, the climbers reached the top.', ['Although', 'Despite', 'Because'], 'although + прилагательное; после despite нужно существительное или -ing.', 'although + Adjektiv; nach despite steht ein Nomen oder -ing.'),
      ch('en-g-redc-5', 'Once ___, the cake keeps for a week.', ['baked', 'baking', 'bake'], 'Пирог испекли — пассив.', 'Der Kuchen wird gebacken: Passiv.'),
      ch('en-g-redc-6', b('В каком предложении нет ошибки?', 'Welcher Satz ist richtig?'), ['While walking home, I met an old friend.', 'While walking home, my phone rang.', 'While walking home, it started to rain.'], 'Домой шёл я, а не телефон и не дождь.', 'Nach Hause ging ich, nicht das Telefon oder der Regen.'),
      ch('en-g-redc-7', 'When ___ doubt, leave it out.', ['in', 'it is', 'being'], 'when in doubt — «если сомневаешься».', 'when in doubt = im Zweifel.'),
      ord('en-g-redc-8', 'Как и ожидалось, поезд опоздал.', 'Wie erwartet hatte der Zug Verspätung.', ['As', 'expected,', 'the train', 'was', 'late.'], 'as expected — без подлежащего.', 'as expected steht ohne Subjekt.', ['The train was late, as expected.', 'The train, as expected, was late.', 'The train was, as expected, late.'])
    ]
  });

  /* ---------- B2 · compound adjectives ---------- */
  lesson('Compound adjectives: a ten-minute walk, well-paid', {
    id: 'compound-adjectives', level: 'B2',
    title: 'Compound adjectives: a ten-minute walk',
    summary: b('a ten-minute walk (без -s!), a well-paid job, a good-looking man: сложные прилагательные и дефис.', 'a ten-minute walk (ohne -s!), a well-paid job, a good-looking man: zusammengesetzte Adjektive und der Bindestrich.'),
    explanation: b(
      '<p>Несколько слов через дефис работают как одно прилагательное <b>перед</b> существительным:</p>' +
      '<ul><li><b>число + единица</b> — единица в <b>ед. числе</b>: <em>a <b>ten-minute</b> walk, a <b>three-bedroom</b> flat, a <b>five-year-old</b> girl</em></li><li><b>наречие + причастие</b>: <em>a <b>well-paid</b> job, a <b>well-lit</b> street</em></li><li><b>прилагательное / существительное + -ing</b>: <em>a <b>good-looking</b> man, a <b>time-consuming</b> task</em></li><li><b>прилагательное + существительное + -ed</b>: <em>a <b>short-sighted</b> boy, a <b>kind-hearted</b> woman</em></li></ul>' +
      '<p><b>После</b> глагола меры стоят без дефиса и с -s: <em>The walk takes <b>ten minutes</b>. She is <b>five years old</b>.</em></p>',
      '<p>Mehrere Wörter mit Bindestrich bilden ein Adjektiv <b>vor</b> dem Nomen:</p>' +
      '<ul><li><b>Zahl + Einheit</b>, die Einheit im <b>Singular</b>: <em>a <b>ten-minute</b> walk, a <b>three-bedroom</b> flat, a <b>five-year-old</b> girl</em></li><li><b>Adverb + Partizip</b>: <em>a <b>well-paid</b> job, a <b>well-lit</b> street</em></li><li><b>Adjektiv / Nomen + -ing</b>: <em>a <b>good-looking</b> man, a <b>time-consuming</b> task</em></li><li><b>Adjektiv + Nomen + -ed</b>: <em>a <b>short-sighted</b> boy, a <b>kind-hearted</b> woman</em></li></ul>' +
      '<p><b>Nach</b> dem Verb stehen Maße ohne Bindestrich und mit -s: <em>The walk takes <b>ten minutes</b>. She is <b>five years old</b>.</em></p>'),
    tables: [table('До и после', 'Davor und danach', ['после глагола', 'перед существительным'], ['nach dem Verb', 'vor dem Nomen'], [0, 1],
      [['The film lasts two hours.', 'a two-hour film'], ['The note is worth ten pounds.', 'a ten-pound note'], ['The boy is six years old.', 'a six-year-old boy'], ['The house has four bedrooms.', 'a four-bedroom house'], ['The author is well known.', 'a well-known author']])],
    examples: [
      ex('It’s a [[twenty-minute]] drive to the coast.', 'До побережья двадцать минут на машине.', 'Bis zur Küste sind es zwanzig Minuten mit dem Auto.'),
      ex('They have a [[three-year-old]] son.', 'У них трёхлетний сын.', 'Sie haben einen dreijährigen Sohn.'),
      ex('Filling in the forms is a [[time-consuming]] job.', 'Заполнение бланков отнимает много времени.', 'Das Ausfüllen der Formulare ist zeitraubend.'),
      ex('He’s so [[absent-minded]] that he lost his shoes.', 'Он такой рассеянный, что потерял ботинки.', 'Er ist so zerstreut, dass er seine Schuhe verloren hat.')
    ],
    pitfalls: [
      pit('a ten-minutes walk', 'a ten-minutes walk', '<span class="wrong">a ten-minutes walk</span> → <span class="right">a ten-minute walk</span>. Прилагательные в английском не имеют множественного числа.', '<span class="wrong">a ten-minutes walk</span> → <span class="right">a ten-minute walk</span>. Adjektive haben im Englischen keinen Plural.'),
      pit('She is five-year-old', 'She is five-year-old', '<span class="wrong">She is five-year-old.</span> → <span class="right">She is five years old.</span> или <span class="right">She is a five-year-old.</span>', '<span class="wrong">She is five-year-old.</span> → <span class="right">She is five years old.</span> oder <span class="right">She is a five-year-old.</span>')
    ],
    drills: [
      ch('en-g-comp-1', 'We went on a ___ hike.', ['five-hour', 'five-hours', 'five hours'], 'Единица в ед. числе, через дефис.', 'Einheit im Singular, mit Bindestrich.'),
      ch('en-g-comp-2', 'Their daughter is ___.', ['eight years old', 'eight-year-old', 'eight-years-old'], 'После be — с -s и без дефисов.', 'Nach be mit -s und ohne Bindestrich.'),
      gap('en-g-comp-3', 'a hotel with five stars = a ___ hotel', 'five-star', 'star в ед. числе.', 'star im Singular.', ['five star', '5-star']),
      ch('en-g-comp-4', 'She has a ___ job in a bank.', ['well-paid', 'good-paid', 'well-pay'], 'Наречие well + причастие.', 'Adverb well + Partizip.'),
      ch('en-g-comp-5', 'Someone who is generous and gentle is ___.', ['kind-hearted', 'kind-heart', 'kindly-hearted'], 'Прилагательное + существительное + -ed.', 'Adjektiv + Nomen + -ed.'),
      gap('en-g-comp-6', 'a girl who is ten years old = a ten-___-old girl', 'year', 'year без -s.', 'year ohne -s.'),
      ch('en-g-comp-7', 'Can you change a ___ note?', ['twenty-pound', 'twenty-pounds', 'twenty pound’s'], 'pound в ед. числе.', 'pound im Singular.'),
      ord('en-g-comp-8', 'До станции десять минут пешком.', 'Zum Bahnhof sind es zehn Minuten zu Fuß.', ['It’s', 'a', 'ten-minute', 'walk', 'to the station.'], 'a ten-minute walk.', 'a ten-minute walk.')
    ]
  });

  /* ---------- B2 · 's, of, noun + noun ---------- */
  lesson('’s, of or noun + noun: the car door, Tom’s car', {
    id: 'noun-genitive-compounds', level: 'B2',
    title: '’s, of or noun + noun?',
    summary: b('Tom’s car (люди), the end of the film (вещи), the car door (тип предмета), a week’s holiday (время).', 'Tom’s car (Personen), the end of the film (Dinge), the car door (Art von Ding), a week’s holiday (Zeit).'),
    explanation: b(
      '<p>Русский родительный и немецкий Genitiv передают тремя способами:</p>' +
      '<ul><li><b>’s</b> — люди, животные, организации, города: <em><b>my sister’s</b> flat, <b>the company’s</b> plans</em>; а также <b>время</b>: <em><b>yesterday’s</b> paper, <b>two weeks’</b> holiday</em></li><li><b>of</b> — вещи и абстракции: <em>the end <b>of</b> the street, the cause <b>of</b> the fire</em>; и длинные группы: <em>the daughter <b>of</b> the man who lives upstairs</em></li><li><b>существительное + существительное</b> — какой это <b>вид</b> предмета: <em>a <b>car door</b>, a <b>coffee cup</b>, <b>office furniture</b></em>. Первое слово обычно в ед. числе: <em>a <b>shoe</b> shop</em>.</li></ul>' +
      '<p>Сравните: <em>a <b>coffee cup</b></em> — чашка для кофе, <em>a <b>cup of coffee</b></em> — чашка с кофе.</p>' +
      '<p><b>Двойной генитив</b>: <em>a friend <b>of mine</b>, a cousin <b>of Anna’s</b></em>.</p>',
      '<p>Für den deutschen Genitiv und für zusammengesetzte Wörter gibt es drei Mittel:</p>' +
      '<ul><li><b>’s</b> — Personen, Tiere, Organisationen, Städte: <em><b>my sister’s</b> flat, <b>the company’s</b> plans</em>; auch <b>Zeitangaben</b>: <em><b>yesterday’s</b> paper, <b>two weeks’</b> holiday</em></li><li><b>of</b> — Dinge und Abstraktes: <em>the end <b>of</b> the street, the cause <b>of</b> the fire</em>; und lange Gruppen: <em>the daughter <b>of</b> the man who lives upstairs</em></li><li><b>Nomen + Nomen</b> — um welche <b>Art</b> es geht: <em>a <b>car door</b>, a <b>coffee cup</b>, <b>office furniture</b></em>. Das erste Wort steht meist im Singular: <em>a <b>shoe</b> shop</em>. Anders als im Deutschen schreibt man meist getrennt.</li></ul>' +
      '<p>Vergleiche: <em>a <b>coffee cup</b></em> = Kaffeetasse, <em>a <b>cup of coffee</b></em> = eine Tasse Kaffee.</p>' +
      '<p><b>Doppelter Genitiv</b>: <em>a friend <b>of mine</b>, a cousin <b>of Anna’s</b></em>.</p>'),
    tables: [table('Что выбрать', 'Was passt', ['о чём речь', 'форма', 'пример'], ['worum es geht', 'Form', 'Beispiel'], [1, 2],
      [['человек, животное', '’s', 'the dog’s bowl'], ['много людей', 's’', 'my parents’ house'], ['время', '’s / s’', 'a month’s notice'], ['вещь, абстракция', 'of', 'the price of success'], ['вид предмета', 'noun + noun', 'a kitchen table'], ['один из многих', 'of + mine / Tom’s', 'an idea of Tom’s']],
      [['Person, Tier', '’s', 'the dog’s bowl'], ['mehrere Personen', 's’', 'my parents’ house'], ['Zeit', '’s / s’', 'a month’s notice'], ['Ding, Abstraktes', 'of', 'the price of success'], ['Art von Ding', 'noun + noun', 'a kitchen table'], ['einer von mehreren', 'of + mine / Tom’s', 'an idea of Tom’s']])],
    examples: [
      ex('[[My neighbours’]] garden is full of roses.', 'Сад моих соседей полон роз.', 'Der Garten meiner Nachbarn ist voller Rosen.'),
      ex('I didn’t understand [[the end of the film]].', 'Я не понял конец фильма.', 'Das Ende des Films habe ich nicht verstanden.'),
      ex('He slammed the [[car door]].', 'Он хлопнул дверцей машины.', 'Er schlug die Autotür zu.'),
      ex('She’s a friend [[of mine]].', 'Она моя подруга.', 'Sie ist eine Freundin von mir.'),
      ex('We’ve got [[three weeks’]] holiday left.', 'У нас осталось три недели отпуска.', 'Wir haben noch drei Wochen Urlaub.')
    ],
    pitfalls: [
      pit('a friend of me', 'a friend of me', '<span class="wrong">a friend of me</span> → <span class="right">a friend of mine</span>. После of нужна форма mine, yours, hers, Tom’s.', '<span class="wrong">a friend of me</span> → <span class="right">a friend of mine</span>. Nach of steht mine, yours, hers, Tom’s.'),
      pit('Апостроф у множественного числа', 'Apostroph beim Plural', '<em>my brother’s room</em> — один брат, <em>my brothers’ room</em> — братьев несколько. Но <em>the children’s room</em>.', '<em>my brother’s room</em> = ein Bruder, <em>my brothers’ room</em> = mehrere Brüder. Aber <em>the children’s room</em>.')
    ],
    drills: [
      ch('en-g-ngen-1', 'Have you met ___?', ['Laura’s husband', 'the husband Laura', 'Laura husband'], 'Человек → ’s.', 'Person → ’s.'),
      ch('en-g-ngen-2', 'We met at the ___.', ['bus stop', 'bus’s stop', 'stop of bus'], 'Вид места → существительное + существительное.', 'Art von Ort → Nomen + Nomen.'),
      ch('en-g-ngen-3', 'He’s an old colleague of ___.', ['mine', 'me', 'my'], 'of + mine.', 'of + mine.'),
      ch('en-g-ngen-4', 'I read about it in ___ paper.', ['yesterday’s', 'yesterdays', 'the yesterday'], 'Время → ’s.', 'Zeitangabe → ’s.'),
      ch('en-g-ngen-5', 'My ___ house is on the hill. (= the house of my two grandparents)', ['grandparents’', 'grandparent’s', 'grandparents'], 'Мн. число на -s → апостроф после s.', 'Plural auf -s → Apostroph nach dem s.'),
      ch('en-g-ngen-6', 'Would you like another ___? (you want to drink it)', ['cup of tea', 'tea cup', 'tea’s cup'], 'cup of tea — чашка с чаем.', 'cup of tea = eine Tasse Tee.'),
      gap('en-g-ngen-7', 'What was the cause ___ the accident?', 'of', 'Абстракция → of.', 'Abstraktes → of.'),
      gap('en-g-ngen-8', 'a shop that sells shoes = a ___ shop', 'shoe', 'Первое слово в ед. числе.', 'Das erste Wort steht im Singular.')
    ]
  });

  /* ---------- C1 · preparatory it as object ---------- */
  lesson('find it hard to, make it clear that', {
    id: 'dummy-it', level: 'C1',
    title: 'Preparatory it: find it hard to, make it clear that',
    summary: b('I find it hard to believe: it держит место для to-инфинитива или that-придаточного.', 'I find it hard to believe: it hält den Platz für den Infinitiv oder den that-Satz frei.'),
    explanation: b(
      '<p>Английский не любит длинное дополнение в середине фразы. Его переносят в конец, а на его место ставят пустое <b>it</b>:</p>' +
      '<ul><li><b>find / think / consider it + прилагательное + to</b>: <em>I <b>find it hard to</b> believe.</em></li><li><b>make it + прилагательное + to / that</b>: <em>The noise <b>makes it impossible to</b> work. She <b>made it clear that</b> she was leaving.</em></li><li>устойчивые: <b>take it for granted that</b>, <b>owe it to</b> sb <b>to</b>, <b>leave it to</b> sb <b>to</b>, <b>see to it that</b></li><li><b>like / hate / appreciate it when / if</b>: <em>I <b>hate it when</b> people shout. I’d <b>appreciate it if</b> you called.</em></li></ul>' +
      '<p>По-русски слова <em>это</em> здесь нет: «мне трудно поверить».</p>',
      '<p>Ein langes Objekt steht im Englischen ungern in der Satzmitte. Es rückt ans Ende, an seine Stelle tritt ein leeres <b>it</b>:</p>' +
      '<ul><li><b>find / think / consider it + Adjektiv + to</b>: <em>I <b>find it hard to</b> believe.</em></li><li><b>make it + Adjektiv + to / that</b>: <em>The noise <b>makes it impossible to</b> work. She <b>made it clear that</b> she was leaving.</em></li><li>fest: <b>take it for granted that</b>, <b>owe it to</b> sb <b>to</b>, <b>leave it to</b> sb <b>to</b>, <b>see to it that</b></li><li><b>like / hate / appreciate it when / if</b>: <em>I <b>hate it when</b> people shout. I’d <b>appreciate it if</b> you called.</em></li></ul>' +
      '<p>Im Deutschen entspricht dem oft „es“: „Ich finde es schwer zu glauben“.</p>'),
    tables: [table('Модели', 'Muster', ['модель', 'пример'], ['Muster', 'Beispiel'], [0, 1],
      [['find it + adj + to', 'We found it easy to park.'], ['make it + adj + to', 'This app makes it simple to pay.'], ['make it clear that', 'He made it clear that he disagreed.'], ['take it for granted that', 'I took it for granted that you knew.'], ['appreciate it if', 'I’d appreciate it if you were quiet.'], ['hate it when', 'She hates it when he sings.']])],
    examples: [
      ex('I [[find it strange that]] nobody complained.', 'Мне кажется странным, что никто не пожаловался.', 'Ich finde es seltsam, dass sich niemand beschwert hat.'),
      ex('The snow [[made it difficult to]] see the road.', 'Из-за снега дорогу было плохо видно.', 'Der Schnee machte es schwer, die Straße zu erkennen.'),
      ex('We [[took it for granted that]] he would help.', 'Мы считали само собой разумеющимся, что он поможет.', 'Wir hielten es für selbstverständlich, dass er hilft.'),
      ex('I’d [[appreciate it if]] you didn’t smoke here.', 'Буду признателен, если вы не будете здесь курить.', 'Ich wäre Ihnen dankbar, wenn Sie hier nicht rauchen würden.')
    ],
    pitfalls: [
      pit('Пропущенное it', 'Das it fehlt', '<span class="wrong">I find hard to sleep.</span> → <span class="right">I find it hard to sleep.</span>', '<span class="wrong">I find hard to sleep.</span> → <span class="right">I find it hard to sleep.</span>'),
      pit('I’d appreciate if', 'I’d appreciate if', '<span class="wrong">I’d appreciate if you replied.</span> → <span class="right">I’d appreciate it if you replied.</span>', '<span class="wrong">I’d appreciate if you replied.</span> → <span class="right">I’d appreciate it if you replied.</span>')
    ],
    drills: [
      ch('en-g-dit-1', 'I find ___ to remember names.', ['it difficult', 'difficult', 'that difficult'], 'find it + прилагательное + to.', 'find it + Adjektiv + to.'),
      ch('en-g-dit-2', 'The teacher made ___ clear that phones were not allowed.', ['it', 'that', 'this to be'], 'make it clear that.', 'make it clear that.'),
      gap('en-g-dit-3', 'I would appreciate ___ if you could reply today.', 'it', 'appreciate it if.', 'appreciate it if.'),
      ch('en-g-dit-4', 'We take ___ that water comes out of the tap.', ['it for granted', 'for granted it', 'granted it'], 'take it for granted that.', 'take it for granted that.'),
      ch('en-g-dit-5', 'She hates ___ when people are late.', ['it', 'that', 'them'], 'hate it when.', 'hate it when.'),
      ch('en-g-dit-6', 'The new lift makes it easier ___ the top floor.', ['to reach', 'reaching of', 'reach'], 'make it easier to do.', 'make it easier to do.'),
      gap('en-g-dit-7', 'You owe ___ to yourself to take a break.', 'it', 'owe it to yourself to do.', 'owe it to yourself to do.'),
      ord('en-g-dit-8', 'Мне трудно ему поверить.', 'Ich finde es schwer, ihm zu glauben.', ['I', 'find', 'it', 'hard', 'to believe', 'him.'], 'find it + прилагательное + to.', 'find it + Adjektiv + to.')
    ]
  });

  /* ---------- C1 · noun + to / of / that ---------- */
  lesson('After nouns: the fact that, a chance to, the risk of', {
    id: 'noun-complements', level: 'C1',
    title: 'After nouns: that, to or of + -ing',
    summary: b('the fact that he left, a chance to win, the risk of losing: что стоит после абстрактного существительного.', 'the fact that he left, a chance to win, the risk of losing: was auf abstrakte Nomen folgt.'),
    explanation: b(
      '<p>После абстрактного существительного возможны три продолжения, и их нужно учить вместе со словом:</p>' +
      '<ul><li><b>that + предложение</b> — содержание мысли: <em>the <b>fact that</b>, the <b>idea that</b>, the <b>belief that</b>, <b>evidence that</b>, a <b>rumour that</b></em></li><li><b>to + инфинитив</b> — намерение, право, возможность: <em>a <b>decision to</b>, the <b>right to</b>, an <b>attempt to</b>, the <b>ability to</b>, a <b>willingness to</b></em></li><li><b>of + -ing</b>: <em>the <b>risk of</b> losing, the <b>habit of</b> biting, the <b>idea of</b> moving, no <b>intention of</b> selling</em></li></ul>' +
      '<p>Некоторые слова допускают две модели: <em>a <b>chance to</b> see her</em> — удобный случай, <em>a good <b>chance of</b> winning</em> — вероятность.</p>' +
      '<p>Это <em>that</em> нельзя заменить на <em>which</em>: <em>the news <b>that</b> he had died</em>.</p>',
      '<p>Nach abstrakten Nomen gibt es drei Fortsetzungen, die man mit dem Wort lernt:</p>' +
      '<ul><li><b>that + Satz</b> — Inhalt eines Gedankens: <em>the <b>fact that</b>, the <b>idea that</b>, the <b>belief that</b>, <b>evidence that</b>, a <b>rumour that</b></em></li><li><b>to + Infinitiv</b> — Absicht, Recht, Möglichkeit: <em>a <b>decision to</b>, the <b>right to</b>, an <b>attempt to</b>, the <b>ability to</b>, a <b>willingness to</b></em></li><li><b>of + -ing</b>: <em>the <b>risk of</b> losing, the <b>habit of</b> biting, the <b>idea of</b> moving, no <b>intention of</b> selling</em></li></ul>' +
      '<p>Manche Nomen kennen zwei Muster: <em>a <b>chance to</b> see her</em> = Gelegenheit, <em>a good <b>chance of</b> winning</em> = Wahrscheinlichkeit.</p>' +
      '<p>Dieses <em>that</em> lässt sich nicht durch <em>which</em> ersetzen: <em>the news <b>that</b> he had died</em>.</p>'),
    tables: [table('Три модели', 'Drei Muster', ['that', 'to', 'of + -ing'], ['that', 'to', 'of + -ing'], [0, 1, 2],
      [['the fact that', 'the right to', 'the risk of'], ['the belief that', 'a decision to', 'the habit of'], ['the news that', 'an attempt to', 'the thought of'], ['evidence that', 'the ability to', 'the advantage of'], ['the feeling that', 'permission to', 'the possibility of']])],
    examples: [
      ex('[[The fact that]] he apologised changes nothing.', 'То, что он извинился, ничего не меняет.', 'Dass er sich entschuldigt hat, ändert nichts.'),
      ex('Everyone has [[the right to]] remain silent.', 'Каждый имеет право хранить молчание.', 'Jeder hat das Recht zu schweigen.'),
      ex('There’s [[a risk of]] losing all the data.', 'Есть риск потерять все данные.', 'Es besteht die Gefahr, alle Daten zu verlieren.'),
      ex('She has [[no intention of]] retiring.', 'Она не собирается уходить на пенсию.', 'Sie hat nicht die Absicht, in Rente zu gehen.')
    ],
    pitfalls: [
      pit('possibility to do', 'possibility to do', '«Возможность что-то сделать» — это <em>opportunity / chance to</em>: <span class="wrong">I had the possibility to study abroad.</span> → <span class="right">I had the opportunity to study abroad.</span> <em>Possibility of</em> — вероятность.', '„Die Möglichkeit, etwas zu tun“ ist <em>opportunity / chance to</em>: <span class="wrong">I had the possibility to study abroad.</span> → <span class="right">I had the opportunity to study abroad.</span> <em>Possibility of</em> = Wahrscheinlichkeit.'),
      pit('the fact which', 'the fact which', '<span class="wrong">The fact which he lied …</span> → <span class="right">The fact that he lied …</span>', '<span class="wrong">The fact which he lied …</span> → <span class="right">The fact that he lied …</span>')
    ],
    drills: [
      ch('en-g-nco-1', 'His decision ___ surprised us all.', ['to resign', 'of resigning', 'that resign'], 'decision to do.', 'decision to do.'),
      ch('en-g-nco-2', 'She’s in the habit of ___ late.', ['working', 'work', 'to work'], 'of + -ing.', 'of + -ing.'),
      ch('en-g-nco-3', 'I like the idea ___ by the sea.', ['of living', 'to living', 'which living'], 'the idea of + -ing.', 'the idea of + -ing.'),
      gap('en-g-nco-4', 'There is no evidence ___ the painting is a fake.', 'that', 'evidence that + предложение.', 'evidence that + Satz.'),
      ch('en-g-nco-5', 'I never had the ___ to learn an instrument.', ['opportunity', 'possibility', 'probability'], 'opportunity to do — «возможность».', 'opportunity to do = Möglichkeit, Gelegenheit.'),
      ch('en-g-nco-6', 'The fact ___ it’s old doesn’t mean it’s valuable.', ['that', 'which', 'of'], 'the fact that.', 'the fact that.'),
      gap('en-g-nco-7', 'The team has a good chance of ___ the cup. (win)', 'winning', 'a chance of + -ing — вероятность.', 'a chance of + -ing = Wahrscheinlichkeit.'),
      ord('en-g-nco-8', 'Он не собирается извиняться.', 'Er hat nicht die Absicht, sich zu entschuldigen.', ['He', 'has', 'no', 'intention', 'of', 'apologising.'], 'no intention of + -ing.', 'no intention of + -ing.')
    ]
  });

  /* ---------- C1 · sentence adverbs ---------- */
  lesson('Sentence adverbs: frankly, clearly, hopefully', {
    id: 'sentence-adverbs', level: 'C1',
    title: 'Sentence adverbs: frankly, clearly, hopefully',
    summary: b('Clearly, he was lying ≠ He spoke clearly: наречие может комментировать всю фразу.', 'Clearly, he was lying ≠ He spoke clearly: Ein Adverb kann den ganzen Satz kommentieren.'),
    explanation: b(
      '<p>Такие наречия показывают отношение говорящего ко <b>всему предложению</b>:</p>' +
      '<ul><li><b>насколько я уверен</b>: <em>clearly, obviously, apparently, presumably, undoubtedly</em></li><li><b>как я к этому отношусь</b>: <em>fortunately, sadly, hopefully, surprisingly, understandably</em></li><li><b>как я это говорю</b>: <em>frankly, honestly, seriously, personally, strictly speaking</em></li></ul>' +
      '<p><b>Место</b>: чаще в начале с запятой: <em><b>Sadly</b>, the shop has closed.</em> Наречия уверенности — и в середине, перед смысловым глаголом или после be: <em>He <b>obviously</b> forgot. She is <b>clearly</b> upset.</em></p>' +
      '<p>Место меняет смысл: <em><b>Honestly</b>, he answered.</em> («честное слово») — <em>He answered <b>honestly</b>.</em> («ответил честно»)</p>',
      '<p>Diese Adverbien zeigen, wie der Sprecher zum <b>ganzen Satz</b> steht:</p>' +
      '<ul><li><b>wie sicher ich bin</b>: <em>clearly, obviously, apparently, presumably, undoubtedly</em></li><li><b>wie ich es finde</b>: <em>fortunately, sadly, hopefully, surprisingly, understandably</em></li><li><b>wie ich es sage</b>: <em>frankly, honestly, seriously, personally, strictly speaking</em></li></ul>' +
      '<p><b>Stellung</b>: meist am Anfang mit Komma: <em><b>Sadly</b>, the shop has closed.</em> Anders als im Deutschen folgt dann das Subjekt, nicht das Verb. Adverbien der Sicherheit stehen auch in der Mitte: <em>He <b>obviously</b> forgot. She is <b>clearly</b> upset.</em></p>' +
      '<p>Die Stellung ändert den Sinn: <em><b>Honestly</b>, he answered.</em> (ehrlich, glaub mir) — <em>He answered <b>honestly</b>.</em> (auf ehrliche Weise)</p>'),
    tables: [table('Наречие и смысл', 'Adverb und Bedeutung', ['наречие', 'по-русски'], ['Adverb', 'Deutsch'], [0],
      [['apparently', 'похоже, говорят'], ['presumably', 'вероятно, надо полагать'], ['hopefully', 'надеюсь'], ['admittedly', 'надо признать'], ['frankly', 'откровенно говоря'], ['understandably', 'что вполне понятно']],
      [['apparently', 'anscheinend'], ['presumably', 'vermutlich'], ['hopefully', 'hoffentlich'], ['admittedly', 'zugegebenermaßen'], ['frankly', 'offen gesagt'], ['understandably', 'verständlicherweise']])],
    examples: [
      ex('[[Apparently]], they’ve split up.', 'Похоже, они расстались.', 'Anscheinend haben sie sich getrennt.'),
      ex('[[Hopefully]], the weather will improve.', 'Надеюсь, погода наладится.', 'Hoffentlich wird das Wetter besser.'),
      ex('She was [[understandably]] nervous.', 'Она нервничала, и это понятно.', 'Sie war verständlicherweise nervös.'),
      ex('[[Frankly]], I couldn’t care less.', 'Откровенно говоря, мне всё равно.', 'Offen gesagt ist es mir völlig egal.')
    ],
    pitfalls: [
      pit('Порядок слов', 'Wortstellung', 'После наречия — подлежащее, затем глагол: <span class="right">Fortunately, nobody was hurt.</span>', '<span class="wrong">Fortunately was nobody hurt.</span> → <span class="right">Fortunately, nobody was hurt.</span> Das Subjekt bleibt vor dem Verb.'),
      pit('apparently или obviously', 'apparently oder obviously', '<em>apparently</em> — «говорят, похоже» (я слышал), <em>obviously</em> — «очевидно» (я вижу сам).', '<em>apparently</em> = anscheinend, wie man hört; <em>obviously</em> = offensichtlich, man sieht es.')
    ],
    drills: [
      ch('en-g-sadv-1', '___, nobody was injured in the crash.', ['Fortunately', 'Fortunate', 'With fortune'], 'Комментарий ко всей фразе → наречие.', 'Kommentar zum ganzen Satz → Adverb.'),
      ch('en-g-sadv-2', 'I haven’t checked, but ___ the shop shuts at six.', ['apparently', 'frankly', 'sadly for'], 'Знаю с чужих слов → apparently.', 'Vom Hörensagen → apparently.'),
      ch('en-g-sadv-3', b('Где honestly значит «честным образом»?', 'Wo bedeutet honestly „auf ehrliche Weise“?'), ['She answered every question honestly.', 'Honestly, I’ve had enough.', 'Honestly, who does that?'], 'В конце фразы — образ действия.', 'Am Satzende beschreibt es die Art und Weise.'),
      ch('en-g-sadv-4', 'Hopefully ___ soon.', ['the rain will stop', 'will the rain stop', 'will stop the rain'], 'Подлежащее перед глаголом.', 'Subjekt vor dem Verb.'),
      gap('en-g-sadv-5', b('___, the flat is small, but it’s in the centre. (признаю; admit)', '___, the flat is small, but it’s in the centre. (zugegeben; admit)'), 'Admittedly', 'admittedly — «надо признать».', 'admittedly = zugegebenermaßen.', ['Granted', 'I admit']),
      ch('en-g-sadv-6', 'He left without his coat; he was ___ in a hurry.', ['clearly', 'clear', 'more clearly'], 'После be — наречие уверенности.', 'Nach be steht das Adverb der Sicherheit.'),
      ch('en-g-sadv-7', '___ speaking, a whale is not a fish.', ['Strictly', 'Strict', 'Strictness'], 'strictly speaking — «строго говоря».', 'strictly speaking = streng genommen.'),
      ord('en-g-sadv-8', 'К сожалению, магазин закрылся.', 'Leider hat der Laden dichtgemacht.', ['Sadly,', 'the shop', 'has', 'closed', 'down.'], 'Наречие, затем подлежащее и глагол.', 'Adverb, dann Subjekt und Verb.', ['The shop has sadly closed down.', 'The shop has closed down, sadly.'])
    ]
  });

  /* ---------- C1 · will / would beyond the future ---------- */
  lesson('will and would beyond the future: The car won’t start', {
    id: 'will-would-nuances', level: 'C1',
    title: 'will and would beyond the future',
    summary: b('The car won’t start (не хочет), He will leave the door open (вечно оставляет), That’ll be the postman (наверняка).', 'The car won’t start (will nicht), He will leave the door open (ständig), That’ll be the postman (sicher).'),
    explanation: b(
      '<p><b>will</b> и <b>would</b> говорят не только о будущем:</p>' +
      '<ul><li><b>отказ</b> — человек или вещь «не хочет»: <em>The car <b>won’t</b> start. He <b>wouldn’t</b> listen.</em></li><li><b>типичное поведение</b>: <em>She’<b>ll</b> sit for hours watching birds.</em> В прошлом — <em>would</em>. С ударением на <em>will</em> — упрёк: <em>He <b>WILL</b> interrupt people.</em></li><li><b>уверенная догадка о настоящем</b>: <em>That’<b>ll</b> be Kate at the door.</em></li><li><b>«это на тебя похоже»</b>: <em>You <b>would</b> say that!</em></li><li><b>смягчение</b>: <em>I <b>would</b> say so. I <b>wouldn’t</b> know.</em></li></ul>' +
      '<p>После <em>if</em> обычно нет will, но <em>if you <b>will</b> / <b>would</b> wait a moment</em> возможно как вежливая просьба («если вы будете так добры»).</p>',
      '<p><b>will</b> und <b>would</b> drücken nicht nur Zukunft aus:</p>' +
      '<ul><li><b>Weigerung</b> — jemand oder etwas „will nicht“: <em>The car <b>won’t</b> start. He <b>wouldn’t</b> listen.</em></li><li><b>typisches Verhalten</b>: <em>She’<b>ll</b> sit for hours watching birds.</em> In der Vergangenheit <em>would</em>. Betontes <em>will</em> klingt vorwurfsvoll: <em>He <b>WILL</b> interrupt people.</em></li><li><b>sichere Vermutung über die Gegenwart</b>: <em>That’<b>ll</b> be Kate at the door.</em> — „Das wird Kate sein.“</li><li><b>„das sieht dir ähnlich“</b>: <em>You <b>would</b> say that!</em></li><li><b>Abschwächung</b>: <em>I <b>would</b> say so. I <b>wouldn’t</b> know.</em></li></ul>' +
      '<p>Nach <em>if</em> steht normalerweise kein will, aber <em>if you <b>will</b> / <b>would</b> wait a moment</em> geht als höfliche Bitte.</p>'),
    tables: [table('Значения', 'Bedeutungen', ['значение', 'сейчас', 'в прошлом'], ['Bedeutung', 'jetzt', 'früher'], [1, 2],
      [['отказ', 'The door won’t open.', 'The door wouldn’t open.'], ['привычка', 'He’ll talk for hours.', 'He would talk for hours.'], ['догадка', 'That’ll be the post.', 'That would have been in 1990.'], ['«в твоём духе»', '—', 'You would forget!']],
      [['Weigerung', 'The door won’t open.', 'The door wouldn’t open.'], ['Gewohnheit', 'He’ll talk for hours.', 'He would talk for hours.'], ['Vermutung', 'That’ll be the post.', 'That would have been in 1990.'], ['„typisch du“', '—', 'You would forget!']])],
    examples: [
      ex('I’ve tried everything, but the printer [[won’t]] print.', 'Я всё перепробовал, а принтер никак не печатает.', 'Ich habe alles versucht, aber der Drucker druckt einfach nicht.'),
      ex('We begged him, but he [[wouldn’t]] tell us.', 'Мы его умоляли, но он ни за что не хотел рассказывать.', 'Wir flehten ihn an, aber er wollte es uns nicht sagen.'),
      ex('Don’t get up, that[[’ll be]] my taxi.', 'Не вставайте, это, должно быть, моё такси.', 'Bleiben Sie sitzen, das wird mein Taxi sein.'),
      ex('My grandfather [[would]] tell us the same story every Christmas.', 'Дедушка каждое Рождество рассказывал нам одну и ту же историю.', 'Mein Großvater erzählte uns jedes Weihnachten dieselbe Geschichte.')
    ],
    pitfalls: [
      pit('would и состояния', 'would und Zustände', 'Для прошлых состояний нужен <em>used to</em>: <span class="wrong">I would have a dog as a child.</span> → <span class="right">I used to have a dog as a child.</span>', 'Für frühere Zustände braucht man <em>used to</em>: <span class="wrong">I would have a dog as a child.</span> → <span class="right">I used to have a dog as a child.</span>'),
      pit('«Не заводится»', '„springt nicht an“', '<em>The car doesn’t start</em> — общий факт, <em>The car won’t start</em> — не заводится сейчас, хотя я пытаюсь.', '<em>The car doesn’t start</em> klingt nach einer allgemeinen Tatsache; <em>The car won’t start</em> heißt: Ich versuche es gerade vergeblich.')
    ],
    drills: [
      ch('en-g-wwn-1', 'I’ve pulled and pulled, but the drawer ___ open.', ['won’t', 'needn’t', 'mustn’t'], '«Не хочет» открываться → won’t.', 'Sie „will nicht“ aufgehen → won’t.'),
      ch('en-g-wwn-2', 'The doorbell! That ___ be the pizza.', ['’ll', '’s', '’s going'], 'Уверенная догадка → will be.', 'Sichere Vermutung → will be.'),
      ch('en-g-wwn-3', 'Yesterday I asked her three times, but she just ___ answer.', ['wouldn’t', 'won’t', 'needn’t'], 'Отказ в прошлом → wouldn’t.', 'Weigerung in der Vergangenheit → wouldn’t.'),
      ch('en-g-wwn-4', 'As a boy I ___ a red bike.', ['used to have', 'would have', 'will have'], 'Состояние в прошлом → used to.', 'Früherer Zustand → used to.'),
      ch('en-g-wwn-5', b('Что значит «You would say that!»?', 'Was bedeutet „You would say that!“?'), ['That’s typical of you.', 'You should say that.', 'You used to say that every day.'], '«Ну конечно, это в твоём духе».', '„Das sieht dir ähnlich.“'),
      gap('en-g-wwn-6', b('Every summer we ___ camp by the lake. It was a tradition. (не used to)', 'Every summer we ___ camp by the lake. It was a tradition. (nicht used to)'), 'would', 'Повторявшееся действие → would.', 'Wiederholte Handlung → would.', ['’d', "'d"]),
      ch('en-g-wwn-7', 'If you ___ follow me, I’ll show you to your table.', ['would', 'did', 'had'], 'Вежливая просьба.', 'Höfliche Bitte.'),
      ord('en-g-wwn-8', 'Машина сегодня утром не заводится.', 'Das Auto springt heute Morgen nicht an.', ['The car', 'won’t', 'start', 'this morning.'], 'won’t — «никак не».', 'won’t = „will nicht“.', ['This morning the car won’t start.'])
    ]
  });

  /* ---------- C1 · finer negation ---------- */
  lesson('Finer negation: not uncommon, I don’t think, let alone', {
    id: 'negation-c1', level: 'C1',
    title: 'Finer points of negation',
    summary: b('I don’t think he’s right, not uncommon, hardly any, by no means, let alone: где стоит «не» и насколько оно сильное.', 'I don’t think he’s right, not uncommon, hardly any, by no means, let alone: Stellung und Stärke der Verneinung.'),
    explanation: b(
      '<ul><li><b>Перенос отрицания</b>. С <em>think, believe, suppose, expect, imagine</em> обычно отрицают главный глагол: <em>I <b>don’t think</b> he’s right</em>, а не «I think he isn’t right».</li><li><b>Одно отрицание</b>: <em>Nobody said <b>anything</b>.</em> После <em>hardly, barely, never, without</em> тоже идёт <em>any</em>: <em>hardly <b>any</b> money</em>.</li><li><b>Двойное отрицание = осторожное «да»</b>: <em>It’s <b>not uncommon</b></em> — «встречается нередко».</li><li><b>Усилить</b>: <em>by no means, not in the least, nothing like, no way</em>.</li><li><b>«Не говоря уже о»</b>: <em>I can’t boil an egg, <b>let alone</b> cook dinner.</em></li><li><b>not … until</b> — «только (тогда), когда»: <em>I did<b>n’t</b> realise <b>until</b> later.</em></li></ul>',
      '<ul><li><b>Verschobene Verneinung</b>. Bei <em>think, believe, suppose, expect, imagine</em> verneint man normalerweise das Hauptverb: <em>I <b>don’t think</b> he’s right</em>, nicht „I think he isn’t right“.</li><li><b>Nur eine Verneinung</b>: <em>Nobody said <b>anything</b>.</em> Auch nach <em>hardly, barely, never, without</em> steht <em>any</em>: <em>hardly <b>any</b> money</em>.</li><li><b>Doppelte Verneinung = vorsichtiges Ja</b>: <em>It’s <b>not uncommon</b></em> — „nicht selten“.</li><li><b>Verstärken</b>: <em>by no means, not in the least, nothing like, no way</em>.</li><li><b>„geschweige denn“</b>: <em>I can’t boil an egg, <b>let alone</b> cook dinner.</em></li><li><b>not … until</b> — „erst“: <em>I did<b>n’t</b> realise <b>until</b> later.</em></li></ul>'),
    tables: [table('Отрицание и сила', 'Verneinung und Stärke', ['выражение', 'смысл'], ['Ausdruck', 'Bedeutung'], [0],
      [['by no means', 'отнюдь не'], ['not in the least', 'нисколько'], ['hardly any', 'почти никаких'], ['not unlike', 'довольно похож'], ['not necessarily', 'не обязательно'], ['let alone', 'не говоря уже о']],
      [['by no means', 'keineswegs'], ['not in the least', 'nicht im Geringsten'], ['hardly any', 'kaum'], ['not unlike', 'durchaus ähnlich'], ['not necessarily', 'nicht unbedingt'], ['let alone', 'geschweige denn']])],
    examples: [
      ex('I [[don’t suppose]] you’ve got a pen?', 'У вас случайно не найдётся ручки?', 'Sie haben nicht zufällig einen Stift?'),
      ex('There was [[hardly any]] food left.', 'Еды почти не осталось.', 'Es war kaum noch Essen übrig.'),
      ex('It’s [[not uncommon]] for foxes to live in cities.', 'Лисы нередко живут в городах.', 'Es ist nicht ungewöhnlich, dass Füchse in Städten leben.'),
      ex('He can’t look after a plant, [[let alone]] a dog.', 'Он за цветком-то ухаживать не может, не говоря уже о собаке.', 'Er kann nicht einmal eine Pflanze versorgen, geschweige denn einen Hund.'),
      ex('We did[[n’t]] get home [[until]] midnight.', 'Мы добрались домой только к полуночи.', 'Wir kamen erst um Mitternacht nach Hause.')
    ],
    pitfalls: [
      pit('Двойное отрицание', 'Doppelte Verneinung', '<span class="wrong">I didn’t see nobody.</span> → <span class="right">I didn’t see anybody.</span> или <span class="right">I saw nobody.</span>', '<span class="wrong">I didn’t see nobody.</span> → <span class="right">I didn’t see anybody.</span> oder <span class="right">I saw nobody.</span>'),
      pit('hope не переносит отрицание', 'hope ist anders', '<span class="wrong">I don’t hope it rains.</span> → <span class="right">I hope it doesn’t rain.</span>', '<span class="wrong">I don’t hope it rains.</span> → <span class="right">I hope it doesn’t rain.</span>')
    ],
    drills: [
      ch('en-g-negc-1', 'There’s hardly ___ milk in the fridge.', ['any', 'no', 'none'], 'hardly уже отрицание → any.', 'hardly verneint schon → any.'),
      ch('en-g-negc-2', b('Как естественнее сказать «Думаю, она не придёт»?', 'Wie sagt man natürlich: „Ich glaube, sie kommt nicht“?'), ['I don’t think she’ll come.', 'I think not she’ll come.', 'I think she’ll come not.'], 'Отрицают think.', 'Man verneint think.'),
      ch('en-g-negc-3', 'I hope ___.', ['it doesn’t rain', 'it not rains', 'not it rains'], 'После hope отрицание остаётся в придаточном.', 'Nach hope bleibt die Verneinung im Nebensatz.'),
      gap('en-g-negc-4', 'I haven’t read the summary, let ___ the whole report.', 'alone', 'let alone — «не говоря уже о».', 'let alone = geschweige denn.'),
      ch('en-g-negc-5', '«Not unhappy with the result» =', ['fairly pleased with it', 'very sad about it', 'angry about it'], 'Двойное отрицание — осторожное «да».', 'Doppelte Verneinung = vorsichtiges Ja.'),
      ch('en-g-negc-6', 'He didn’t start school ___ he was seven.', ['until', 'since', 'by'], 'not … until — «только в семь».', 'not … until = erst mit sieben.'),
      ch('en-g-negc-7', 'She left without saying ___.', ['anything', 'nothing', 'something not'], 'without уже отрицание.', 'without verneint schon.'),
      ord('en-g-negc-8', 'Проблема отнюдь не решена.', 'Das Problem ist keineswegs gelöst.', ['The problem', 'is', 'by no means', 'solved.'], 'by no means — после be; в начале фразы — с инверсией.', 'by no means steht nach be; am Satzanfang mit Inversion.', ['By no means is the problem solved.'])
    ]
  });

  /* ---------- C1 · purpose ---------- */
  lesson('Purpose: so that, in order for, for fear of', {
    id: 'purpose-c1', level: 'C1',
    title: 'Purpose: so that, in order for, for fear of',
    summary: b('to / in order to — одно подлежащее; so that / for sb to — разные; so as not to — «чтобы не».', 'to / in order to bei gleichem Subjekt; so that / for sb to bei verschiedenen; so as not to = „um nicht zu“.'),
    explanation: b(
      '<ul><li><b>Подлежащее одно</b> → <b>to</b>, официальнее <b>in order to / so as to</b>: <em>I got up early <b>to</b> catch the train.</em></li><li><b>«Чтобы не»</b> → <b>in order not to / so as not to</b> или <b>so that … not</b>: <em>We whispered <b>so as not to</b> wake her.</em></li><li><b>Подлежащие разные</b> → <b>so that + can / will</b>, в прошлом <b>could / would</b>: <em>I wrote it down <b>so that</b> you <b>wouldn’t</b> forget.</em> Или <b>for sb to do</b>: <em>I’ve left the key <b>for you to</b> use.</em></li><li><b>«из страха, что»</b> → <b>for fear of -ing / for fear that</b>: <em>He said nothing <b>for fear of</b> offending her.</em></li><li><b>for + -ing / существительное</b> — назначение предмета: <em>a knife <b>for</b> cutting bread</em>, но не цель действия человека.</li></ul>' +
      '<p><em>in case</em> — «на случай, если», а не «чтобы»: <em>Take a coat <b>in case</b> it gets cold.</em></p>',
      '<ul><li><b>Gleiches Subjekt</b> → <b>to</b>, förmlicher <b>in order to / so as to</b> („um … zu“): <em>I got up early <b>to</b> catch the train.</em></li><li><b>„um nicht zu“</b> → <b>in order not to / so as not to</b> oder <b>so that … not</b>: <em>We whispered <b>so as not to</b> wake her.</em></li><li><b>Verschiedene Subjekte</b> („damit“) → <b>so that + can / will</b>, in der Vergangenheit <b>could / would</b>: <em>I wrote it down <b>so that</b> you <b>wouldn’t</b> forget.</em> Oder <b>for sb to do</b>: <em>I’ve left the key <b>for you to</b> use.</em></li><li><b>„aus Angst, dass“</b> → <b>for fear of -ing / for fear that</b>: <em>He said nothing <b>for fear of</b> offending her.</em></li><li><b>for + -ing / Nomen</b> — wozu ein Gegenstand dient: <em>a knife <b>for</b> cutting bread</em>, aber nicht die Absicht einer Person.</li></ul>' +
      '<p><em>in case</em> heißt „für den Fall, dass“, nicht „damit“: <em>Take a coat <b>in case</b> it gets cold.</em></p>'),
    tables: [table('Как выразить цель', 'Zweck ausdrücken', ['подлежащее', 'конструкция', 'пример'], ['Subjekt', 'Konstruktion', 'Beispiel'], [1, 2],
      [['одно', 'to / in order to', 'She left early to avoid the traffic.'], ['одно, «чтобы не»', 'so as not to', 'He tiptoed so as not to wake us.'], ['разные', 'so that + can / will', 'Speak up so that everyone can hear.'], ['разные', 'for sb to do', 'There’s a chair for him to sit on.'], ['страх', 'for fear of + -ing', 'for fear of missing the bus']],
      [['gleich', 'to / in order to', 'She left early to avoid the traffic.'], ['gleich, „um nicht zu“', 'so as not to', 'He tiptoed so as not to wake us.'], ['verschieden', 'so that + can / will', 'Speak up so that everyone can hear.'], ['verschieden', 'for sb to do', 'There’s a chair for him to sit on.'], ['Angst', 'for fear of + -ing', 'for fear of missing the bus']])],
    examples: [
      ex('I took a photo [[so that]] I wouldn’t forget the address.', 'Я сфотографировал адрес, чтобы не забыть.', 'Ich machte ein Foto, damit ich die Adresse nicht vergesse.'),
      ex('He spoke slowly [[so as not to]] confuse anyone.', 'Он говорил медленно, чтобы никого не запутать.', 'Er sprach langsam, um niemanden zu verwirren.'),
      ex('She stepped aside [[for him to]] pass.', 'Она отошла в сторону, чтобы он мог пройти.', 'Sie trat zur Seite, damit er vorbeikonnte.'),
      ex('They kept quiet [[for fear of]] losing their jobs.', 'Они молчали, боясь потерять работу.', 'Sie schwiegen aus Angst, ihre Stelle zu verlieren.')
    ],
    pitfalls: [
      pit('for to do / for doing', 'for to do / for doing', '<span class="wrong">I came for to help you.</span> <span class="wrong">I came for helping you.</span> → <span class="right">I came to help you.</span>', '<span class="wrong">I came for to help you.</span> <span class="wrong">I came for helping you.</span> → <span class="right">I came to help you.</span>'),
      pit('«чтобы» = that?', 'damit = that?', '<span class="wrong">I’ll open the window that you get some air.</span> → <span class="right">… so that you get some air.</span>', '„damit“ ist nicht bloß <em>that</em>: <span class="wrong">I’ll open the window that you get some air.</span> → <span class="right">… so that you get some air.</span>')
    ],
    drills: [
      ch('en-g-purp-1', 'I’m saving money ___ a bike.', ['to buy', 'for buy', 'for to buy'], 'Одно подлежащее → to.', 'Gleiches Subjekt → to.'),
      ch('en-g-purp-2', 'We left quietly ___ the baby.', ['so as not to wake', 'so as to not waking', 'for not wake'], '«Чтобы не» → so as not to.', '„um nicht zu“ → so as not to.'),
      ch('en-g-purp-3', 'She moved her bag ___ I could sit down.', ['so that', 'in order to', 'for that'], 'Разные подлежащие → so that.', 'Verschiedene Subjekte → so that.'),
      gap('en-g-purp-4', 'He hid the letter for ___ of being found out.', 'fear', 'for fear of + -ing.', 'for fear of + -ing.'),
      ch('en-g-purp-5', 'I’ve printed the map ___ you to take with you.', ['for', 'that', 'so'], 'for sb to do.', 'for sb to do.'),
      ch('en-g-purp-6', 'Take an umbrella ___ it rains.', ['in case', 'so that', 'in order that'], '«На случай, если» → in case.', '„falls“ → in case.'),
      gap('en-g-purp-7', 'They built a wall in ___ to keep the sea out.', 'order', 'in order to.', 'in order to.'),
      ord('en-g-purp-8', 'Говори громче, чтобы все тебя слышали.', 'Sprich lauter, damit dich alle hören.', ['Speak up', 'so that', 'everyone', 'can', 'hear', 'you.'], 'so that + can.', 'so that + can.', ['So that everyone can hear you, speak up.'])
    ]
  });

  /* ---------- B2 · two objects ---------- */
  lesson('Two objects: explain it to me, buy me a coffee', {
    id: 'two-objects', level: 'B2',
    title: 'Verbs with two objects: explain it to me',
    summary: b('give me the book = give the book to me, но explain, suggest, describe — только sth to sb.', 'give me the book = give the book to me, aber explain, suggest, describe nur mit sth to sb.'),
    explanation: b(
      '<p>Кому и что — порядок зависит от глагола:</p>' +
      '<ul><li><b>обе модели, с to</b>: <em>give, send, show, lend, offer, teach, tell, pay</em>: <em>Send <b>me the link</b>. = Send <b>the link to me</b>.</em></li><li><b>обе модели, с for</b> — сделать для кого-то: <em>buy, make, cook, get, find, book</em>: <em>I’ll make <b>you some tea</b>. = … <b>some tea for you</b>.</em></li><li><b>только sth to sb</b>: <em>explain, describe, suggest, say, introduce, report, admit, announce</em>: <em>Can you <b>explain it to me</b>?</em></li></ul>' +
      '<p>Если «что» — местоимение (<em>it, them</em>), оно идёт первым: <em>Give <b>it to me</b>.</em></p>',
      '<p>Wem und was — die Reihenfolge hängt vom Verb ab:</p>' +
      '<ul><li><b>beide Muster, mit to</b>: <em>give, send, show, lend, offer, teach, tell, pay</em>: <em>Send <b>me the link</b>. = Send <b>the link to me</b>.</em></li><li><b>beide Muster, mit for</b> — etwas für jemanden tun: <em>buy, make, cook, get, find, book</em>: <em>I’ll make <b>you some tea</b>. = … <b>some tea for you</b>.</em></li><li><b>nur sth to sb</b>: <em>explain, describe, suggest, say, introduce, report, admit, announce</em>: <em>Can you <b>explain it to me</b>?</em></li></ul>' +
      '<p>Ist das „Was“ ein Pronomen (<em>it, them</em>), steht es zuerst: <em>Give <b>it to me</b>.</em></p>'),
    tables: [table('Какая модель', 'Welches Muster', ['глаголы', 'sb sth', 'sth to / for sb'], ['Verben', 'sb sth', 'sth to / for sb'], [0, 1, 2],
      [['give, send, show', 'show me the photo', 'show the photo to me'], ['buy, make, cook', 'buy her a ring', 'buy a ring for her'], ['explain, describe', '—', 'explain the rule to us'], ['suggest, say', '—', 'suggest a plan to them'], ['cost, ask', 'cost me a fortune', '—']])],
    examples: [
      ex('Could you [[explain]] the rules [[to me]]?', 'Можешь объяснить мне правила?', 'Kannst du mir die Regeln erklären?'),
      ex('She [[bought us]] tickets for the match.', 'Она купила нам билеты на матч.', 'Sie hat uns Karten für das Spiel gekauft.'),
      ex('I’ve [[lent it to]] a friend.', 'Я одолжил это другу.', 'Ich habe es einem Freund geliehen.'),
      ex('He [[described]] the thief [[to]] the police.', 'Он описал вора полиции.', 'Er beschrieb der Polizei den Dieb.')
    ],
    pitfalls: [
      pit('explain me', 'explain me', '<span class="wrong">Explain me the problem.</span> → <span class="right">Explain the problem to me.</span>', '<span class="wrong">Explain me the problem.</span> → <span class="right">Explain the problem to me.</span>'),
      pit('suggest / recommend', 'suggest / recommend', '<span class="wrong">Can you suggest me a hotel?</span> → <span class="right">Can you suggest a hotel?</span> Кому — ясно и так, или <em>to me</em>.', '<span class="wrong">Can you suggest me a hotel?</span> → <span class="right">Can you suggest a hotel?</span> Das „mir“ lässt man weg oder sagt <em>to me</em>.')
    ],
    drills: [
      ch('en-g-twob-1', 'Can you explain ___?', ['this word to me', 'me this word', 'to me this word is'], 'explain sth to sb.', 'explain sth to sb.'),
      ch('en-g-twob-2', 'I’ll cook ___ dinner tonight.', ['you', 'to you', 'for you a'], 'cook sb sth.', 'cook sb sth.'),
      gap('en-g-twob-3', 'She made her neighbour a birthday cake. = She made a birthday cake ___ her neighbour.', 'for', 'make sth for sb.', 'make sth for sb.'),
      gap('en-g-twob-4', 'He introduced his wife ___ the guests.', 'to', 'introduce sb to sb.', 'introduce sb to sb.'),
      ch('en-g-twob-5', 'That’s my key. Give ___, please.', ['it to me', 'me to it', 'to me it'], 'Местоимение it идёт первым.', 'Das Pronomen it steht zuerst.'),
      ch('en-g-twob-6', 'What did he say ___?', ['to you', 'you', 'for you it'], 'say sth to sb.', 'say sth to sb.'),
      ch('en-g-twob-7', b('Где ошибка?', 'Welcher Satz ist falsch?'), ['She described me her flat.', 'She showed me her flat.', 'She told me about her flat.'], 'describe sth to sb: described her flat to me.', 'describe sth to sb: described her flat to me.'),
      ord('en-g-twob-8', 'Я отправлю тебе фотографии завтра.', 'Ich schicke dir morgen die Fotos.', ['I’ll', 'send', 'you', 'the photos', 'tomorrow.'], 'send sb sth.', 'send sb sth.', ['Tomorrow I’ll send you the photos.'])
    ]
  });
})();
