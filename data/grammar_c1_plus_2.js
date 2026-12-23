/* German GRAMMAR · ten C1 lessons: participle phrases, zu … als dass, conditions beyond wenn, the free dative, agreement,
 * verbs with two sets of forms, finer negation, formal prepositions, indirect speech in detail, compounds.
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
  function ord(id, qru, qen, tokens, ru, en, accepted) {
    var d = { id: id, kind: 'reorder', q: b('Соберите фразу. «' + qru + '»', 'Build the sentence. “' + qen + '”'), tokens: tokens, answer: tokens.join(' '), explain: b(ru, en) };
    if (accepted) d.accepted = accepted;
    return d;
  }
  function table(cru, cen, hru, hen, deCols, rru, ren) { return { caption: b(cru, cen), head: b(hru, hen), deCols: deCols, rows: b(rru, ren || rru) }; }
  function lesson(name, page) {
    pack.config.TOPICS.grammar.push({ id: page.id, name: name, level: page.level });
    GT.registerGrammar(page);
  }

  /* ---------- C1 · participle phrases ---------- */
  lesson('Participle phrases: In Berlin angekommen, …', {
    id: 'partizipialsaetze', level: 'C1',
    title: b('Причастные обороты вместо придаточных', 'Participle phrases instead of clauses'),
    summary: b('In Berlin angekommen, rief sie an: причастие в конце оборота, подлежащее то же, что в главной части.', 'In Berlin angekommen, rief sie an: the participle ends the phrase, and the subject is that of the main clause.'),
    explanation: b(
      '<p>В письменном немецком придаточное можно сжать до оборота с причастием. Причастие стоит <b>в конце</b> оборота, окончаний у него нет:</p>' +
      '<ul><li><b>Partizip II</b> — действие уже завершено или пассив: <em>In Berlin <b>angekommen</b>, rief sie sofort an.</em> = <em>Nachdem sie in Berlin angekommen war, …</em></li><li><b>Partizip I</b> — одновременность: <em>Leise vor sich hin <b>summend</b>, räumte er auf.</em> = <em>Während er summte, …</em></li></ul>' +
      '<p>Подлежащее оборота — всегда <b>подлежащее главной части</b>. Оборот занимает первое место, поэтому дальше сразу идёт глагол.</p>' +
      '<p>Готовые формулы: <em>genau genommen, streng genommen, ehrlich gesagt, anders ausgedrückt, abgesehen von + Dativ, angenommen (, dass), vorausgesetzt (, dass)</em>.</p>',
      '<p>Written German can squeeze a clause into a phrase with a participle. The participle comes <b>last</b> and takes no ending:</p>' +
      '<ul><li><b>Partizip II</b> — a completed action or a passive: <em>In Berlin <b>angekommen</b>, rief sie sofort an.</em> = <em>Nachdem sie in Berlin angekommen war, …</em></li><li><b>Partizip I</b> — at the same time: <em>Leise vor sich hin <b>summend</b>, räumte er auf.</em> = <em>Während er summte, …</em></li></ul>' +
      '<p>The understood subject is always the <b>subject of the main clause</b>. The phrase fills the first position, so the verb follows at once.</p>' +
      '<p>Ready-made formulas: <em>genau genommen, streng genommen, ehrlich gesagt, anders ausgedrückt, abgesehen von + dative, angenommen (, dass), vorausgesetzt (, dass)</em>.</p>'),
    tables: [table('Оборот и придаточное', 'Phrase and clause', ['оборот', 'придаточное'], ['phrase', 'clause'], [0, 1],
      [['Zu Hause angekommen, …', 'Nachdem er zu Hause angekommen war, …'], ['Von allen gelobt, …', 'Weil sie von allen gelobt wurde, …'], ['Laut singend, …', 'Während sie laut sang, …'], ['Streng genommen …', 'Wenn man es streng nimmt, …'], ['Abgesehen vom Wetter …', 'Wenn man vom Wetter absieht, …']])],
    examples: [
      ex('[[In Rom angekommen]], suchten wir zuerst ein Café.', 'Приехав в Рим, мы первым делом стали искать кафе.', 'Having arrived in Rome, we looked for a café first.'),
      ex('[[Auf einen Stock gestützt]], ging er zur Tür.', 'Опираясь на трость, он пошёл к двери.', 'Leaning on a stick, he walked to the door.'),
      ex('[[Genau genommen]] ist eine Tomate eine Beere.', 'Строго говоря, помидор — это ягода.', 'Strictly speaking, a tomato is a berry.'),
      ex('[[Abgesehen von]] einem Kratzer ist das Rad wie neu.', 'Если не считать одной царапины, велосипед как новый.', 'Apart from one scratch the bike is as good as new.'),
      ex('[[Vor Freude strahlend]], nahm sie den Preis entgegen.', 'Сияя от радости, она приняла награду.', 'Beaming with joy, she accepted the award.')
    ],
    pitfalls: [
      pit('Чужое подлежащее', 'The wrong subject', '<span class="wrong">Zu Hause angekommen, klingelte das Telefon.</span> — получается, что домой пришёл телефон. → <span class="right">Als ich zu Hause ankam, klingelte das Telefon.</span>', '<span class="wrong">Zu Hause angekommen, klingelte das Telefon.</span> — here the telephone came home. → <span class="right">Als ich zu Hause ankam, klingelte das Telefon.</span>'),
      pit('Где стоит причастие', 'Where the participle goes', '<span class="wrong">Angekommen in Rom, wir suchten …</span> → <span class="right">In Rom angekommen, suchten wir …</span> Причастие обычно в конце оборота, глагол — сразу после запятой.', '<span class="wrong">Angekommen in Rom, wir suchten …</span> → <span class="right">In Rom angekommen, suchten wir …</span> The participle normally ends the phrase and the verb follows the comma.')
    ],
    drills: [
      ch('de-g-parts-1', 'Am Bahnhof ___, merkte sie, dass der Koffer fehlte.', ['angekommen', 'ankommen', 'angekommene'], 'Завершённое действие → Partizip II без окончания.', 'A completed action → Partizip II without an ending.'),
      ch('de-g-parts-2', 'Laut ___, lief das Kind durch den Park.', ['singend', 'gesungen', 'singen'], 'Одновременное действие → Partizip I.', 'A simultaneous action → Partizip I.'),
      gap('de-g-parts-3', '___ von zwei Fehlern war die Arbeit perfekt. (absehen)', 'Abgesehen', 'abgesehen von + Dativ — «не считая».', 'abgesehen von + dative = apart from.'),
      ch('de-g-parts-4', 'In der Küche angekommen, ___.', ['machte er sofort Tee', 'er machte sofort Tee', 'war der Tee schon kalt'], 'Подлежащее — тот, кто пришёл; после оборота сразу глагол.', 'The subject must be the person who arrived, and the verb follows the phrase.'),
      ch('de-g-parts-5', 'Streng ___ ist das nicht erlaubt.', ['genommen', 'nehmend', 'nehmen'], 'streng genommen — «строго говоря».', 'streng genommen = strictly speaking.'),
      gap('de-g-parts-6', 'Ehrlich ___ habe ich keine Lust. (sagen)', 'gesagt', 'ehrlich gesagt — «честно говоря».', 'ehrlich gesagt = to be honest.'),
      ch('de-g-parts-7', b('«Von der Kritik verletzt, zog sie sich zurück» значит:', '“Von der Kritik verletzt, zog sie sich zurück” means:'), ['Weil die Kritik sie verletzt hatte, zog sie sich zurück.', 'Obwohl die Kritik sie verletzt hatte, blieb sie.', 'Sie verletzte andere mit ihrer Kritik.'], 'Partizip II переходного глагола имеет пассивное значение.', 'The Partizip II of a transitive verb has a passive meaning.'),
      ord('de-g-parts-8', 'Придя домой, он лёг спать.', 'Having got home, he went to bed.', ['Zu Hause', 'angekommen,', 'legte', 'er', 'sich', 'schlafen.'], 'Оборот — на первом месте, затем глагол.', 'The phrase takes first position, then the verb.')
    ]
  });

  /* ---------- C1 · zu …, als dass; ohne dass ---------- */
  lesson('zu …, als dass · ohne dass · so …, dass', {
    id: 'als_dass', level: 'C1',
    title: b('Нереальные следствия: zu …, als dass', 'Results that do not happen: zu …, als dass'),
    summary: b('Es ist zu spät, als dass wir noch etwas ändern könnten: слишком …, чтобы …; обычно с Konjunktiv II.', 'Es ist zu spät, als dass wir noch etwas ändern könnten: too … for … to; usually with the Konjunktiv II.'),
    explanation: b(
      '<p>«Слишком …, чтобы …» по-немецки строится двумя способами:</p>' +
      '<ul><li>подлежащее <b>одно</b> → <b>zu …, um … zu</b>: <em>Er ist zu müde, <b>um</b> noch <b>zu</b> arbeiten.</em></li><li>подлежащие <b>разные</b> → <b>zu …, als dass</b> + Konjunktiv II: <em>Der Koffer ist zu schwer, <b>als dass</b> ich ihn tragen <b>könnte</b>.</em></li></ul>' +
      '<p>Отрицания в придаточном нет: значение «не» уже заложено в союзе.</p>' +
      '<p><b>ohne dass</b> — «без того чтобы», когда подлежащие разные: <em>Er ging, <b>ohne dass</b> es jemand merkte.</em> При одном подлежащем: <em>ohne … zu</em>.</p>' +
      '<p><b>so …, dass</b> — реальное следствие, поэтому Indikativ: <em>Es war <b>so</b> laut, <b>dass</b> ich nichts <b>verstand</b>.</em></p>',
      '<p>“Too … to …” can be built in two ways:</p>' +
      '<ul><li><b>same</b> subject → <b>zu …, um … zu</b>: <em>Er ist zu müde, <b>um</b> noch <b>zu</b> arbeiten.</em></li><li><b>different</b> subjects → <b>zu …, als dass</b> + Konjunktiv II: <em>Der Koffer ist zu schwer, <b>als dass</b> ich ihn tragen <b>könnte</b>.</em></li></ul>' +
      '<p>There is no negative in the clause: the conjunction already implies “not”.</p>' +
      '<p><b>ohne dass</b> means “without somebody else doing something”: <em>Er ging, <b>ohne dass</b> es jemand merkte.</em> With the same subject use <em>ohne … zu</em>.</p>' +
      '<p><b>so …, dass</b> gives a real result, so it takes the indicative: <em>Es war <b>so</b> laut, <b>dass</b> ich nichts <b>verstand</b>.</em></p>'),
    tables: [table('Какой союз выбрать', 'Which conjunction to choose', ['смысл', 'подлежащее', 'конструкция'], ['meaning', 'subject', 'structure'], [2],
      [['слишком …, чтобы', 'одно', 'zu müde, um zu lesen'], ['слишком …, чтобы', 'разные', 'zu teuer, als dass wir es kaufen könnten'], ['без того чтобы', 'одно', 'ohne zu fragen'], ['без того чтобы', 'разные', 'ohne dass jemand fragte'], ['так …, что', 'любое', 'so teuer, dass niemand es kauft']],
      [['too … to', 'same', 'zu müde, um zu lesen'], ['too … to', 'different', 'zu teuer, als dass wir es kaufen könnten'], ['without', 'same', 'ohne zu fragen'], ['without', 'different', 'ohne dass jemand fragte'], ['so … that', 'any', 'so teuer, dass niemand es kauft']])],
    examples: [
      ex('Die Lage ist zu ernst, [[als dass]] man darüber lachen könnte.', 'Положение слишком серьёзно, чтобы над ним смеяться.', 'The situation is too serious to laugh about.'),
      ex('Sie sprach zu leise, [[als dass]] wir sie verstanden hätten.', 'Она говорила слишком тихо, чтобы мы её поняли.', 'She spoke too quietly for us to understand her.'),
      ex('Er verließ das Zimmer, [[ohne dass]] ich es bemerkte.', 'Он вышел из комнаты так, что я не заметил.', 'He left the room without my noticing.'),
      ex('Ich bin zu alt, [[um]] mich darüber [[zu]] ärgern.', 'Я слишком стар, чтобы из-за этого злиться.', 'I’m too old to get annoyed about that.')
    ],
    pitfalls: [
      pit('Лишнее nicht', 'An extra nicht', '<span class="wrong">Es ist zu kalt, als dass man nicht baden könnte.</span> → <span class="right">Es ist zu kalt, als dass man baden könnte.</span>', '<span class="wrong">Es ist zu kalt, als dass man nicht baden könnte.</span> → <span class="right">Es ist zu kalt, als dass man baden könnte.</span>'),
      pit('um … zu при разных подлежащих', 'um … zu with two subjects', '<span class="wrong">Der Text ist zu schwer, um ich ihn zu verstehen.</span> → <span class="right">Der Text ist zu schwer, als dass ich ihn verstehen könnte.</span>', '<span class="wrong">Der Text ist zu schwer, um ich ihn zu verstehen.</span> → <span class="right">Der Text ist zu schwer, als dass ich ihn verstehen könnte.</span>')
    ],
    drills: [
      ch('de-g-alsd-1', 'Das Eis ist zu dünn, ___ man darauf laufen könnte.', ['als dass', 'so dass', 'um dass'], 'zu + прилагательное, разные подлежащие → als dass.', 'zu + adjective, different subjects → als dass.'),
      ch('de-g-alsd-2', 'Es ist zu dunkel, als dass wir etwas ___.', ['sehen könnten', 'nicht sehen könnten', 'zu sehen'], 'Konjunktiv II и без отрицания.', 'Konjunktiv II and no negative.'),
      ch('de-g-alsd-3', 'Sie war zu stolz, ___.', ['um Hilfe anzunehmen', 'als dass Hilfe anzunehmen', 'ohne dass Hilfe anzunehmen'], 'Подлежащее одно → um … zu.', 'Same subject → um … zu.'),
      gap('de-g-alsd-4', 'Er hat das Auto verkauft, ___ dass seine Frau davon wusste.', 'ohne', 'ohne dass — разные подлежащие.', 'ohne dass — different subjects.'),
      ch('de-g-alsd-5', 'Der Wind war so stark, dass Bäume ___.', ['umstürzten', 'umstürzen könnten hätten', 'umzustürzen'], 'Реальное следствие → Indikativ.', 'A real result → indicative.'),
      ch('de-g-alsd-6', 'Er ging, ___ sich zu verabschieden.', ['ohne', 'ohne dass', 'als dass'], 'Одно подлежащее → ohne … zu.', 'Same subject → ohne … zu.'),
      gap('de-g-alsd-7', 'Der Film war ___ langweilig, dass ich eingeschlafen bin.', 'so', 'so …, dass — реальное следствие.', 'so …, dass — a real result.', ['derart', 'dermaßen']),
      ord('de-g-alsd-8', 'Он слишком молод, чтобы ты мог ему это объяснить.', 'He is too young for you to explain it to him.', ['Er', 'ist', 'zu', 'jung,', 'als dass', 'du', 'es ihm', 'erklären', 'könntest.'], 'als dass + глагол в конце, Konjunktiv II.', 'als dass + verb at the end, Konjunktiv II.')
    ]
  });

  /* ---------- C1 · conditions ---------- */
  lesson('Conditions beyond wenn: sofern, es sei denn, bei', {
    id: 'bedingung_c1', level: 'C1',
    title: b('Условие без wenn: sofern, es sei denn, bei', 'Conditions beyond wenn: sofern, es sei denn, bei'),
    summary: b('sofern и vorausgesetzt — «при условии», es sei denn — «разве что», bei + Dativ — условие в виде существительного.', 'sofern and vorausgesetzt = provided, es sei denn = unless, bei + dative = a condition as a noun.'),
    explanation: b(
      '<p>Кроме <em>wenn</em> и <em>falls</em>, есть более точные средства:</p>' +
      '<ul><li><b>sofern</b> — «при условии что» (официально): <em><b>Sofern</b> nichts dazwischenkommt, liefern wir morgen.</em></li><li><b>vorausgesetzt, (dass)</b>: <em>Wir fahren, <b>vorausgesetzt, dass</b> das Wetter hält.</em> или <em>…, <b>vorausgesetzt</b>, das Wetter hält.</em></li><li><b>es sei denn, (dass)</b> — «разве что, если только не»: <em>Ich komme, <b>es sei denn</b>, ich bin krank.</em></li><li><b>außer wenn</b> — «кроме случаев, когда».</li><li><b>bei / im Falle + существительное</b>: <em><b>Bei</b> Regen fällt das Fest aus.</em></li><li><b>andernfalls, sonst</b> — «иначе»; это наречия, после них сразу глагол.</li></ul>' +
      '<p>После <em>es sei denn</em> и <em>vorausgesetzt</em> без <em>dass</em> порядок слов как в <b>главном</b> предложении.</p>',
      '<p>Besides <em>wenn</em> and <em>falls</em> there are more precise tools:</p>' +
      '<ul><li><b>sofern</b> — provided that (formal): <em><b>Sofern</b> nichts dazwischenkommt, liefern wir morgen.</em></li><li><b>vorausgesetzt, (dass)</b>: <em>Wir fahren, <b>vorausgesetzt, dass</b> das Wetter hält.</em> or <em>…, <b>vorausgesetzt</b>, das Wetter hält.</em></li><li><b>es sei denn, (dass)</b> — unless: <em>Ich komme, <b>es sei denn</b>, ich bin krank.</em></li><li><b>außer wenn</b> — except when.</li><li><b>bei / im Falle + noun</b>: <em><b>Bei</b> Regen fällt das Fest aus.</em></li><li><b>andernfalls, sonst</b> — otherwise; these are adverbs, so the verb follows directly.</li></ul>' +
      '<p>After <em>es sei denn</em> and <em>vorausgesetzt</em> without <em>dass</em> the word order is that of a <b>main clause</b>.</p>'),
    tables: [table('Порядок слов', 'Word order', ['средство', 'глагол', 'пример'], ['connector', 'verb', 'example'], [0, 2],
      [['sofern / falls', 'в конце', 'sofern es nicht regnet'], ['es sei denn,', 'на втором месте', 'es sei denn, es regnet'], ['es sei denn, dass', 'в конце', 'es sei denn, dass es regnet'], ['bei + Dativ', '—', 'bei Regen'], ['andernfalls / sonst', 'сразу после', 'sonst wird es zu spät']],
      [['sofern / falls', 'at the end', 'sofern es nicht regnet'], ['es sei denn,', 'second position', 'es sei denn, es regnet'], ['es sei denn, dass', 'at the end', 'es sei denn, dass es regnet'], ['bei + Dativ', '—', 'bei Regen'], ['andernfalls / sonst', 'straight after', 'sonst wird es zu spät']])],
    examples: [
      ex('Wir treffen uns im Garten, [[es sei denn]], es regnet.', 'Встречаемся в саду, если только не будет дождя.', 'We’re meeting in the garden unless it rains.'),
      ex('[[Sofern]] Sie Fragen haben, rufen Sie uns an.', 'Если у вас есть вопросы, звоните нам.', 'If you have any questions, give us a call.'),
      ex('Ich helfe dir, [[vorausgesetzt]], du fängst heute an.', 'Я тебе помогу при условии, что ты начнёшь сегодня.', 'I’ll help you, provided you start today.'),
      ex('[[Bei]] Verspätung zahlen Sie eine Gebühr.', 'В случае опоздания вы платите сбор.', 'If you are late, you pay a fee.')
    ],
    pitfalls: [
      pit('es sei denn + nicht', 'es sei denn + nicht', '«Если только <b>не</b>» = <em>es sei denn</em> уже содержит «не»: <span class="wrong">Ich komme, es sei denn, ich bin nicht krank.</span> → <span class="right">Ich komme, es sei denn, ich bin krank.</span>', 'Like <em>unless</em>, it already contains the negative: <span class="wrong">Ich komme, es sei denn, ich bin nicht krank.</span> → <span class="right">Ich komme, es sei denn, ich bin krank.</span>'),
      pit('sonst — не союз', 'sonst is not a conjunction', '<span class="wrong">Beeil dich, sonst wir kommen zu spät.</span> → <span class="right">Beeil dich, sonst kommen wir zu spät.</span>', '<span class="wrong">Beeil dich, sonst wir kommen zu spät.</span> → <span class="right">Beeil dich, sonst kommen wir zu spät.</span>')
    ],
    drills: [
      ch('de-g-bed-1', 'Ich bin um acht da, ___, der Zug hat Verspätung.', ['es sei denn', 'sofern', 'vorausgesetzt'], '«Если только поезд не опоздает» → es sei denn.', '“Unless the train is late” → es sei denn.'),
      ch('de-g-bed-2', '___ Nebel wird der Flughafen geschlossen.', ['Bei', 'Sofern', 'Falls'], 'Перед существительным нужен предлог.', 'A noun needs a preposition.'),
      ch('de-g-bed-3', 'Sofern alle Unterlagen ___, beginnen wir morgen.', ['vorliegen', 'liegen vor', 'vorzuliegen'], 'sofern — подчинительный союз, глагол в конце.', 'sofern is a subordinating conjunction: verb at the end.'),
      ch('de-g-bed-4', 'Schreib es auf, sonst ___.', ['vergisst du es', 'du vergisst es', 'du es vergisst'], 'sonst занимает первое место, затем глагол.', 'sonst takes first position, then the verb.'),
      gap('de-g-bed-5', 'Wir grillen, es sei ___, es gewittert.', 'denn', 'es sei denn — устойчивое сочетание.', 'es sei denn is a fixed expression.'),
      ch('de-g-bed-6', 'Du darfst das Auto nehmen, vorausgesetzt, ___.', ['du tankst es voll', 'du es volltankst', 'tankst es du voll'], 'Без dass — порядок слов главного предложения.', 'Without dass the word order is that of a main clause.'),
      gap('de-g-bed-7', 'Im ___ eines Brandes benutzen Sie bitte die Treppe. (der Fall)', 'Falle', 'im Falle + Genitiv — «в случае».', 'im Falle + genitive = in the event of.', ['Fall']),
      ord('de-g-bed-8', 'Я приду, если только не заболею.', 'I’ll come unless I’m ill.', ['Ich', 'komme,', 'es sei denn,', 'ich', 'bin', 'krank.'], 'После es sei denn — порядок слов главного предложения, без nicht.', 'Main-clause order after es sei denn, and no nicht.')
    ]
  });

  /* ---------- C1 · the free dative ---------- */
  lesson('The free dative: Mir ist die Vase runtergefallen', {
    id: 'freier_dativ', level: 'C1',
    title: b('Свободный Dativ: чьё, для кого, с кем случилось', 'The free dative: whose, for whom, who it happened to'),
    summary: b('Er wäscht sich die Hände; Mir ist das Glas runtergefallen; Du bist mir zu schnell: Dativ, которого глагол не требует.', 'Er wäscht sich die Hände; Mir ist das Glas runtergefallen; Du bist mir zu schnell: datives the verb does not require.'),
    explanation: b(
      '<p>Иногда Dativ стоит в предложении, хотя глагол его не требует. Он показывает, <b>кого</b> касается действие:</p>' +
      '<ul><li><b>чья часть тела или одежда</b>: <em>Sie putzt <b>dem Kind</b> die Nase. Ich wasche <b>mir</b> die Hände.</em> Притяжательное местоимение не нужно.</li><li><b>для кого, в чью пользу</b>: <em>Kochst du <b>mir</b> einen Tee?</em></li><li><b>с кем случилось что-то нечаянно</b>: <em><b>Mir</b> ist die Tasse runtergefallen.</em> Вину не подчёркивают.</li><li><b>чья оценка</b> с <em>zu</em> или <em>genug</em>: <em>Der Film war <b>mir</b> zu lang.</em></li></ul>' +
      '<p>Русскому это близко: «помой <b>ему</b> руки», «<b>мне</b> слишком громко».</p>',
      '<p>Sometimes a dative appears although the verb does not ask for one. It shows <b>who</b> is affected:</p>' +
      '<ul><li><b>whose body part or clothing</b>: <em>Sie putzt <b>dem Kind</b> die Nase. Ich wasche <b>mir</b> die Hände.</em> No possessive is needed.</li><li><b>for whose benefit</b>: <em>Kochst du <b>mir</b> einen Tee?</em></li><li><b>who an accident happened to</b>: <em><b>Mir</b> ist die Tasse runtergefallen.</em> It plays down the blame.</li><li><b>whose judgement</b>, with <em>zu</em> or <em>genug</em>: <em>Der Film war <b>mir</b> zu lang.</em></li></ul>' +
      '<p>English uses possessives or “for me” instead: <em>I wash my hands, too long for me</em>.</p>'),
    tables: [table('Четыре случая', 'Four uses', ['значение', 'пример'], ['meaning', 'example'], [1],
      [['часть тела, одежда', 'Der Hund hat ihm ins Bein gebissen.'], ['для кого', 'Ich trage Ihnen den Koffer.'], ['случайность', 'Mir ist der Schlüssel abgebrochen.'], ['чья оценка', 'Das geht mir zu schnell.']],
      [['body part, clothing', 'Der Hund hat ihm ins Bein gebissen.'], ['for whom', 'Ich trage Ihnen den Koffer.'], ['accident', 'Mir ist der Schlüssel abgebrochen.'], ['whose judgement', 'Das geht mir zu schnell.']])],
    examples: [
      ex('Ich habe [[mir]] den Arm gebrochen.', 'Я сломал руку.', 'I’ve broken my arm.'),
      ex('[[Meiner Mutter]] ist der Kuchen angebrannt.', 'У мамы подгорел пирог.', 'My mother’s cake got burnt.'),
      ex('Kannst du [[mir]] die Tür aufhalten?', 'Можешь подержать мне дверь?', 'Can you hold the door open for me?'),
      ex('Die Suppe ist [[mir]] zu salzig.', 'Суп для меня слишком солёный.', 'The soup is too salty for me.')
    ],
    pitfalls: [
      pit('Притяжательное вместо Dativ', 'A possessive instead of the dative', '<em>Ich wasche meine Haare</em> понятно, но естественнее <span class="right">Ich wasche mir die Haare.</span>', 'Ich wasche meine Haare is understood, but <span class="right">Ich wasche mir die Haare.</span> is what people say.'),
      pit('mich или mir', 'mich or mir', 'Есть второе дополнение в Akkusativ → Dativ: <span class="right">Ich wasche mich.</span> но <span class="right">Ich wasche mir die Füße.</span>', 'With another object in the accusative you need the dative: <span class="right">Ich wasche mich.</span> but <span class="right">Ich wasche mir die Füße.</span>')
    ],
    drills: [
      ch('de-g-fdat-1', 'Hast du ___ schon die Zähne geputzt?', ['dir', 'dich', 'deine'], 'Чьи зубы → Dativ.', 'Whose teeth → dative.'),
      ch('de-g-fdat-2', '___ ist das Handy ins Wasser gefallen.', ['Mir', 'Mich', 'Ich'], 'Нечаянное событие → Dativ.', 'An accident → dative.'),
      ch('de-g-fdat-3', 'Das Hotel ist ___ zu teuer.', ['uns', 'wir', 'unser'], 'Чья оценка → Dativ.', 'Whose judgement → dative.'),
      gap('de-g-fdat-4', 'Der Arzt hat ___ Kind in den Hals geschaut. (das)', 'dem', 'Dativ, средний род.', 'Dative, neuter.'),
      ch('de-g-fdat-5', 'Zieh ___ warm an!', ['dich', 'dir', 'dein'], 'Второго дополнения нет → Akkusativ.', 'No other object → accusative.'),
      ch('de-g-fdat-6', 'Zieh ___ eine Jacke an!', ['dir', 'dich', 'deine'], 'eine Jacke — Akkusativ, значит, dir.', 'eine Jacke is the accusative object, so dir.'),
      ch('de-g-fdat-7', 'Die Katze ist auf ihren Schoß gesprungen = Die Katze ist ___ auf den Schoß gesprungen.', ['ihr', 'sie', 'ihren'], 'Dativ женского рода — ihr.', 'The feminine dative is ihr.'),
      ord('de-g-fdat-8', 'У меня порвалась куртка.', 'My jacket got torn.', ['Mir', 'ist', 'die Jacke', 'gerissen.'], 'Dativ на первом месте, затем sein.', 'The dative comes first, then sein.', ['Die Jacke ist mir gerissen.'])
    ]
  });

  /* ---------- C1 · agreement ---------- */
  lesson('Agreement: eine Reihe von Gästen ist / sind', {
    id: 'kongruenz', level: 'C1',
    title: b('Согласование: единственное или множественное', 'Agreement: singular or plural'),
    summary: b('eine Reihe von Gästen kam / kamen, zwei Drittel sind, weder er noch sie weiß: как выбрать число глагола.', 'eine Reihe von Gästen kam / kamen, zwei Drittel sind, weder er noch sie weiß: choosing the number of the verb.'),
    explanation: b(
      '<p>Глагол согласуется с подлежащим, но что считать главным словом?</p>' +
      '<ul><li><b>количество + существительное во мн. числе</b> (<em>eine Reihe, eine Menge, ein Teil, die Hälfte, eine Gruppe</em>): по форме — ед. число, по смыслу допустимо и мн.: <em>Eine Reihe von Gästen <b>kam / kamen</b> zu spät.</em></li><li><b>die Zahl, die Anzahl</b> (само число растёт) — только ед.: <em>Die Zahl der Gäste <b>steigt</b>.</em></li><li><b>дроби и проценты</b> смотрят на свою форму: <em>Ein Drittel der Wähler <b>ist</b> …, zwei Drittel <b>sind</b> …; 1 Prozent <b>ist</b>, 20 Prozent <b>sind</b>.</em> При существительном во мн. числе встречается и мн. число: <em>ein Drittel der Wähler sind</em>.</li><li><b>oder, weder … noch, nicht nur … sondern auch</b>: глагол обычно согласуется с ближайшей частью: <em>Entweder du oder ich <b>muss</b> gehen.</em></li><li><b>и</b> (<em>und</em>) → мн. число.</li></ul>' +
      '<p>Если подлежащее <em>es</em>, а именная часть во мн. числе, глагол во множественном: <em>Es <b>sind</b> meine Nachbarn.</em></p>',
      '<p>The verb agrees with the subject, but which word is the subject?</p>' +
      '<ul><li><b>quantity + plural noun</b> (<em>eine Reihe, eine Menge, ein Teil, die Hälfte, eine Gruppe</em>): formally singular, but the plural is accepted too: <em>Eine Reihe von Gästen <b>kam / kamen</b> zu spät.</em></li><li><b>die Zahl, die Anzahl</b> (the number itself changes) — singular only: <em>Die Zahl der Gäste <b>steigt</b>.</em></li><li><b>fractions and percentages</b> follow their own form: <em>Ein Drittel der Wähler <b>ist</b> …, zwei Drittel <b>sind</b> …; 1 Prozent <b>ist</b>, 20 Prozent <b>sind</b>.</em> With a plural noun the plural also occurs: <em>ein Drittel der Wähler sind</em>.</li><li><b>oder, weder … noch, nicht nur … sondern auch</b>: the verb usually agrees with the nearest part: <em>Entweder du oder ich <b>muss</b> gehen.</em></li><li><b>und</b> → plural.</li></ul>' +
      '<p>With <em>es</em> and a plural noun after the verb, the verb is plural: <em>Es <b>sind</b> meine Nachbarn.</em></p>'),
    tables: [table('Число глагола', 'Number of the verb', ['подлежащее', 'глагол'], ['subject', 'verb'], [0, 1],
      [['die Zahl der Unfälle', 'sinkt'], ['eine Reihe von Unfällen', 'geschah / geschahen'], ['ein Viertel der Kinder', 'fehlt'], ['drei Viertel der Kinder', 'fehlen'], ['Zucker und Salz', 'fehlen'], ['es (= die Kinder)', 'sind']])],
    examples: [
      ex('Die Zahl der Bewerber [[ist]] gesunken.', 'Число кандидатов уменьшилось.', 'The number of applicants has gone down.'),
      ex('Zwei Drittel der Befragten [[sind]] zufrieden.', 'Две трети опрошенных довольны.', 'Two thirds of those surveyed are satisfied.'),
      ex('Entweder deine Eltern oder ich [[hole]] dich ab.', 'Тебя заберут или родители, или я.', 'Either your parents or I will pick you up.'),
      ex('Wer ist da? — Es [[sind]] nur die Nachbarn.', 'Кто там? — Это всего лишь соседи.', 'Who’s there? — It’s only the neighbours.')
    ],
    pitfalls: [
      pit('die Zahl + мн. число', 'die Zahl + plural', '<span class="wrong">Die Zahl der Touristen steigen.</span> → <span class="right">Die Zahl der Touristen steigt.</span>', '<span class="wrong">Die Zahl der Touristen steigen.</span> → <span class="right">Die Zahl der Touristen steigt.</span>'),
      pit('Das ist meine Eltern', 'Das ist meine Eltern', '<span class="wrong">Das ist meine Eltern.</span> → <span class="right">Das sind meine Eltern.</span> Глагол смотрит на существительное, а не на <em>das</em>.', '<span class="wrong">Das ist meine Eltern.</span> → <span class="right">Das sind meine Eltern.</span> The verb looks at the noun, not at <em>das</em>.')
    ],
    drills: [
      ch('de-g-kong-1', 'Die Zahl der Verkehrsunfälle ___ zurückgegangen.', ['ist', 'sind', 'haben'], 'Главное слово — die Zahl.', 'The main word is die Zahl.'),
      ch('de-g-kong-2', 'Drei Viertel der Wohnungen ___ leer.', ['stehen', 'steht', 'stehst'], 'Дробь во мн. числе.', 'A plural fraction.'),
      ch('de-g-kong-3', 'Nur ein Prozent der Bevölkerung ___ betroffen.', ['ist', 'sind', 'seid'], 'ein Prozent → ед. число.', 'ein Prozent → singular.'),
      ch('de-g-kong-4', 'Das ___ meine beiden Schwestern.', ['sind', 'ist', 'sein'], 'Существительное во мн. числе.', 'The noun is plural.'),
      gap('de-g-kong-5', 'Entweder mein Bruder oder ich ___ heute kochen. (müssen)', 'muss', 'Ближайшая часть — ich.', 'The nearest part is ich.'),
      ch('de-g-kong-6', 'Das Brot und der Käse ___ auf dem Tisch.', ['liegen', 'liegt', 'liegst'], 'und → мн. число.', 'und → plural.'),
      ch('de-g-kong-7', b('Где согласование неверное?', 'Which sentence has wrong agreement?'), ['Die Anzahl der Plätze sind begrenzt.', 'Eine Gruppe von Schülern wartete draußen.', 'Eine Gruppe von Schülern warteten draußen.'], 'die Anzahl → только ед. число: ist begrenzt.', 'die Anzahl is always singular: ist begrenzt.'),
      gap('de-g-kong-8', 'Zwanzig Prozent der Stimmen ___ ungültig. (sein, Präsens)', 'sind', '20 Prozent → мн. число.', '20 Prozent → plural.')
    ]
  });

  /* ---------- C1 · verbs with two sets of forms ---------- */
  lesson('Two sets of forms: hing or hängte?', {
    id: 'doppelformen_verben', level: 'C1',
    title: b('Глаголы с двумя рядами форм', 'Verbs with two sets of forms'),
    summary: b('hängen — hing / hängte, erschrecken — erschrak / erschreckte: сильная форма для состояния, слабая — для действия над чем-то.', 'hängen — hing / hängte, erschrecken — erschrak / erschreckte: strong for a state or change, weak for acting on something.'),
    explanation: b(
      '<p>Некоторые глаголы имеют и сильные, и слабые формы, и значения у них разные. Частая схема:</p>' +
      '<ul><li><b>сильный</b> — без дополнения, что-то происходит само: <em>Das Bild <b>hing</b> an der Wand. Ich bin <b>erschrocken</b>.</em></li><li><b>слабый</b> — с дополнением, кто-то это делает: <em>Er <b>hängte</b> das Bild auf. Du hast mich <b>erschreckt</b>.</em></li></ul>' +
      '<p>У других пар просто разный смысл: <em>bewegen — bewegte</em> «двигать», но <em>bewog</em> «побудить»; <em>schaffen — schaffte</em> «успеть», но <em>schuf</em> «создать»; <em>wiegen — wog</em> «весить, взвешивать», но <em>wiegte</em> «качать»; <em>schleifen — schliff</em> «точить», но <em>schleifte</em> «волочить».</p>',
      '<p>Some verbs have both strong and weak forms, with different meanings. A common pattern:</p>' +
      '<ul><li><b>strong</b> — no object, it happens by itself: <em>Das Bild <b>hing</b> an der Wand. Ich bin <b>erschrocken</b>.</em></li><li><b>weak</b> — with an object, somebody does it: <em>Er <b>hängte</b> das Bild auf. Du hast mich <b>erschreckt</b>.</em></li></ul>' +
      '<p>Other pairs simply differ in meaning: <em>bewegen — bewegte</em> move, but <em>bewog</em> induce; <em>schaffen — schaffte</em> manage, but <em>schuf</em> create; <em>wiegen — wog</em> weigh, but <em>wiegte</em> rock; <em>schleifen — schliff</em> sharpen, but <em>schleifte</em> drag.</p>'),
    tables: [table('Сильный и слабый', 'Strong and weak', ['глагол', 'сильный', 'слабый'], ['verb', 'strong', 'weak'], [0, 1, 2],
      [['hängen', 'hing, hat gehangen — висеть', 'hängte, hat gehängt — вешать'], ['erschrecken', 'erschrak, ist erschrocken — испугаться', 'erschreckte, hat erschreckt — напугать'], ['schaffen', 'schuf, hat geschaffen — создать', 'schaffte, hat geschafft — успеть'], ['bewegen', 'bewog, hat bewogen — побудить', 'bewegte, hat bewegt — двигать'], ['schleifen', 'schliff, hat geschliffen — точить', 'schleifte, hat geschleift — волочить'], ['wiegen', 'wog, hat gewogen — весить', 'wiegte, hat gewiegt — качать']],
      [['hängen', 'hing, hat gehangen — be hanging', 'hängte, hat gehängt — hang up'], ['erschrecken', 'erschrak, ist erschrocken — get a fright', 'erschreckte, hat erschreckt — frighten'], ['schaffen', 'schuf, hat geschaffen — create', 'schaffte, hat geschafft — manage'], ['bewegen', 'bewog, hat bewogen — induce', 'bewegte, hat bewegt — move'], ['schleifen', 'schliff, hat geschliffen — sharpen', 'schleifte, hat geschleift — drag'], ['wiegen', 'wog, hat gewogen — weigh', 'wiegte, hat gewiegt — rock']])],
    examples: [
      ex('Der Mantel [[hing]] im Flur.', 'Пальто висело в коридоре.', 'The coat was hanging in the hall.'),
      ex('Sie [[hängte]] den Mantel in den Schrank.', 'Она повесила пальто в шкаф.', 'She hung the coat in the wardrobe.'),
      ex('Was hat dich zu diesem Schritt [[bewogen]]?', 'Что побудило тебя к этому шагу?', 'What made you take this step?'),
      ex('Bach [[schuf]] über tausend Werke.', 'Бах создал больше тысячи произведений.', 'Bach created more than a thousand works.'),
      ex('Bin ich [[erschrocken]]!', 'Как же я испугался!', 'What a fright I got!')
    ],
    pitfalls: [
      pit('Ich habe erschrocken', 'Ich habe erschrocken', '<span class="wrong">Ich habe erschrocken.</span> → <span class="right">Ich bin erschrocken.</span> Но: <span class="right">Der Hund hat mich erschreckt.</span>', '<span class="wrong">Ich habe erschrocken.</span> → <span class="right">Ich bin erschrocken.</span> But: <span class="right">Der Hund hat mich erschreckt.</span>'),
      pit('senden: gesendet или gesandt', 'senden: gesendet or gesandt', 'Радио и ТВ — только <em>gesendet</em>; письма — <em>gesendet</em> или, более книжно, <em>gesandt</em>.', 'Broadcasts are only <em>gesendet</em>; letters can be <em>gesendet</em> or, more formally, <em>gesandt</em>.')
    ],
    drills: [
      ch('de-g-dopp-1', 'An der Wand ___ früher ein Spiegel.', ['hing', 'hängte', 'gehangen'], 'Состояние → сильная форма.', 'A state → the strong form.'),
      ch('de-g-dopp-2', 'Gestern ___ sie die Wäsche auf den Balkon.', ['hängte', 'hing', 'gehängt'], 'Действие с дополнением → слабая форма.', 'An action with an object → the weak form.'),
      ch('de-g-dopp-3', 'Du hast mich vielleicht ___!', ['erschreckt', 'erschrocken', 'erschreckend'], 'Кто-то кого-то напугал → слабая форма.', 'Somebody frightened somebody → weak form.'),
      ch('de-g-dopp-4', 'Bei dem Knall ist sie furchtbar ___.', ['erschrocken', 'erschreckt', 'erschrecken'], 'Испугалась сама + ist → сильная форма.', 'She got a fright, with ist → strong form.'),
      gap('de-g-dopp-5', 'Der Architekt hat ein Meisterwerk ___. (schaffen)', 'geschaffen', '«Создать» → сильная форма.', '“Create” → strong form.'),
      gap('de-g-dopp-6', 'Hast du die Prüfung ___? (schaffen)', 'geschafft', '«Справиться» → слабая форма.', '“Manage” → weak form.'),
      ch('de-g-dopp-7', 'Die Aussicht auf mehr Geld hat ihn ___, die Stelle zu wechseln.', ['bewogen', 'bewegt', 'gewogen'], 'bewegen «побудить» → bewogen.', 'bewegen in the sense “induce” → bewogen.'),
      ch('de-g-dopp-8', 'Das Paket ___ fast zehn Kilo.', ['wog', 'wiegte', 'gewogen'], '«Весить» → wog.', '“Weigh” → wog.')
    ]
  });

  /* ---------- C1 · finer negation ---------- */
  lesson('Finer negation: keineswegs, geschweige denn, nicht un-', {
    id: 'negation_c1', level: 'C1',
    title: b('Тонкости отрицания', 'Finer points of negation'),
    summary: b('keineswegs, kaum, geschweige denn, nicht unwichtig: усилить, смягчить или удвоить отрицание.', 'keineswegs, kaum, geschweige denn, nicht unwichtig: strengthening, softening or doubling a negative.'),
    explanation: b(
      '<ul><li><b>усилить</b>: <em>keineswegs, keinesfalls, auf keinen Fall, überhaupt nicht, durchaus nicht</em> — «вовсе не, ни в коем случае»</li><li><b>смягчить</b>: <em>kaum</em> «едва, почти не», <em>nicht unbedingt</em> «не обязательно», <em>nicht gerade</em> «не то чтобы»: <em>Das war <b>nicht gerade</b> höflich.</em></li><li><b>«не говоря уже о»</b>: <b>geschweige denn</b> — только после отрицания или <em>kaum</em>: <em>Er kann kaum lesen, <b>geschweige denn</b> schreiben.</em></li><li><b>двойное отрицание = осторожное «да»</b>: <em><b>nicht un</b>interessant</em> — «довольно интересно»; <em>Das ist <b>nicht ohne</b>.</em> — «непросто»</li></ul>' +
      '<p>В литературном немецком <b>одно</b> отрицание на предложение: <em>Niemand hat <b>etwas</b> gesagt</em>, а не «никто ничего не сказал» тремя отрицаниями.</p>',
      '<ul><li><b>stronger</b>: <em>keineswegs, keinesfalls, auf keinen Fall, überhaupt nicht, durchaus nicht</em> — by no means, certainly not</li><li><b>softer</b>: <em>kaum</em> hardly, <em>nicht unbedingt</em> not necessarily, <em>nicht gerade</em> not exactly: <em>Das war <b>nicht gerade</b> höflich.</em></li><li><b>“let alone”</b>: <b>geschweige denn</b> — only after a negative or <em>kaum</em>: <em>Er kann kaum lesen, <b>geschweige denn</b> schreiben.</em></li><li><b>double negative = a cautious yes</b>: <em><b>nicht un</b>interessant</em> — quite interesting; <em>Das ist <b>nicht ohne</b>.</em> — it’s no small matter</li></ul>' +
      '<p>Standard German uses <b>one</b> negative per clause: <em>Niemand hat <b>etwas</b> gesagt</em>, not <em>niemand … nichts</em>.</p>'),
    tables: [table('Сила отрицания', 'Strength of the negative', ['средство', 'значение'], ['expression', 'meaning'], [0],
      [['keineswegs', 'вовсе не'], ['keinesfalls', 'ни в коем случае'], ['nicht unbedingt', 'не обязательно'], ['kaum', 'едва, почти не'], ['nicht unwichtig', 'довольно важно'], ['geschweige denn', 'не говоря уже о']],
      [['keineswegs', 'by no means'], ['keinesfalls', 'under no circumstances'], ['nicht unbedingt', 'not necessarily'], ['kaum', 'hardly'], ['nicht unwichtig', 'fairly important'], ['geschweige denn', 'let alone']])],
    examples: [
      ex('Die Sache ist [[keineswegs]] erledigt.', 'Дело вовсе не закрыто.', 'The matter is by no means settled.'),
      ex('Ich habe keine Zeit zum Essen, [[geschweige denn]] zum Kochen.', 'У меня нет времени поесть, не говоря уже о том, чтобы готовить.', 'I have no time to eat, let alone cook.'),
      ex('Teuer heißt [[nicht unbedingt]] gut.', 'Дорого — не обязательно хорошо.', 'Expensive doesn’t necessarily mean good.'),
      ex('Der Vorschlag ist [[nicht uninteressant]].', 'Предложение небезынтересное.', 'The suggestion is not without interest.')
    ],
    pitfalls: [
      pit('Двойное отрицание по-русски', 'Two negatives', '<span class="wrong">Ich habe nie nichts gesehen.</span> → <span class="right">Ich habe nie etwas gesehen.</span>', '<span class="wrong">Ich habe nie nichts gesehen.</span> → <span class="right">Ich habe nie etwas gesehen.</span>'),
      pit('geschweige denn после утверждения', 'geschweige denn after a positive', '<span class="wrong">Er spricht Deutsch, geschweige denn Russisch.</span> → <span class="right">Er spricht kein Deutsch, geschweige denn Russisch.</span>', '<span class="wrong">Er spricht Deutsch, geschweige denn Russisch.</span> → <span class="right">Er spricht kein Deutsch, geschweige denn Russisch.</span>')
    ],
    drills: [
      ch('de-g-negc-1', 'Sie kann nicht einmal ein Ei kochen, ___ ein Menü.', ['geschweige denn', 'keineswegs', 'nicht unbedingt'], '«Не говоря уже о».', '“Let alone”.'),
      ch('de-g-negc-2', 'Niemand hat ___ bemerkt.', ['etwas', 'nichts', 'nicht'], 'Одно отрицание на предложение.', 'One negative per clause.'),
      ch('de-g-negc-3', b('«Das ist nicht unwichtig» значит:', '“Das ist nicht unwichtig” means:'), ['Das ist ziemlich wichtig.', 'Das ist völlig unwichtig.', 'Das ist verboten.'], 'Двойное отрицание = осторожное «да».', 'A double negative is a cautious yes.'),
      gap('de-g-negc-4', b('Es war so laut, dass ich dich ___ verstehen konnte. (едва)', 'Es war so laut, dass ich dich ___ verstehen konnte. (hardly)'), 'kaum', 'kaum — «едва».', 'kaum = hardly.', ['fast nicht']),
      ch('de-g-negc-5', b('Какой ответ отрицает сильнее всего?', 'Which answer is the strongest no?'), ['Keinesfalls!', 'Nicht unbedingt.', 'Eher nicht.'], 'keinesfalls — «ни в коем случае».', 'keinesfalls = under no circumstances.'),
      ch('de-g-negc-6', 'Mehr Geld macht nicht ___ glücklicher.', ['unbedingt', 'keineswegs', 'kaum'], 'nicht unbedingt — «не обязательно».', 'nicht unbedingt = not necessarily.'),
      ch('de-g-negc-7', 'Ich war noch ___ in Island.', ['nie', 'kein', 'niemand'], 'noch nie — «ещё никогда».', 'noch nie = never yet.'),
      ord('de-g-negc-8', 'Он едва может ходить, не говоря уже о беге.', 'He can hardly walk, let alone run.', ['Er', 'kann', 'kaum', 'gehen,', 'geschweige denn', 'laufen.'], 'После kaum возможно geschweige denn.', 'geschweige denn can follow kaum.')
    ]
  });

  /* ---------- C1 · formal prepositions with the dative ---------- */
  lesson('Formal prepositions: zufolge, gemäß, samt, zuliebe', {
    id: 'praepositionen_c1', level: 'C1',
    title: b('Книжные предлоги: до или после слова?', 'Formal prepositions: before or after the noun?'),
    summary: b('dem Bericht zufolge, den Regeln entsprechend, mir zuliebe — после слова; samt, binnen, entgegen — чаще до.', 'dem Bericht zufolge, den Regeln entsprechend, mir zuliebe stand after the noun; samt, binnen, entgegen mostly before.'),
    explanation: b(
      '<p>В прессе и официальных текстах встречаются предлоги с <b>Dativ</b>, которые стоят <b>после</b> существительного:</p>' +
      '<ul><li><b>zufolge</b> — «по сообщению, согласно»: <em>Einem Bericht <b>zufolge</b> …</em></li><li><b>zuliebe</b> — «ради»: <em>den Kindern <b>zuliebe</b></em></li><li><b>gegenüber</b> — «по отношению к»; с местоимением только после: <em>mir <b>gegenüber</b></em></li><li><b>entsprechend, gemäß</b> — «согласно, в соответствии с»: возможны обе позиции: <em>den Vorschriften <b>entsprechend</b> / <b>gemäß</b> den Vorschriften</em></li></ul>' +
      '<p>Перед словом с Dativ: <b>samt</b> «вместе с», <b>binnen</b> «в течение», <b>entgegen</b> «вопреки», <b>laut</b> «согласно» (часто и с Genitiv).</p>' +
      '<p><b>halber</b> «ради, из-за» — после слова, с <b>Genitiv</b>: <em>der Ordnung <b>halber</b></em>.</p>',
      '<p>Newspapers and official texts use prepositions with the <b>dative</b> that stand <b>after</b> the noun:</p>' +
      '<ul><li><b>zufolge</b> — according to: <em>Einem Bericht <b>zufolge</b> …</em></li><li><b>zuliebe</b> — for the sake of: <em>den Kindern <b>zuliebe</b></em></li><li><b>gegenüber</b> — towards; always after a pronoun: <em>mir <b>gegenüber</b></em></li><li><b>entsprechend, gemäß</b> — in accordance with: both positions are possible: <em>den Vorschriften <b>entsprechend</b> / <b>gemäß</b> den Vorschriften</em></li></ul>' +
      '<p>Before the noun, with the dative: <b>samt</b> together with, <b>binnen</b> within, <b>entgegen</b> contrary to, <b>laut</b> according to (often with the genitive as well).</p>' +
      '<p><b>halber</b>, for the sake of, follows the noun and takes the <b>genitive</b>: <em>der Ordnung <b>halber</b></em>.</p>'),
    tables: [table('Позиция и падеж', 'Position and case', ['предлог', 'позиция', 'падеж', 'пример'], ['preposition', 'position', 'case', 'example'], [0, 3],
      [['zufolge', 'после', 'Dativ', 'der Polizei zufolge'], ['zuliebe', 'после', 'Dativ', 'dir zuliebe'], ['entsprechend', 'после / до', 'Dativ', 'seinem Alter entsprechend'], ['samt', 'до', 'Dativ', 'samt allen Möbeln'], ['binnen', 'до', 'Dativ', 'binnen einem Jahr'], ['entgegen', 'до / после', 'Dativ', 'entgegen dem Rat'], ['halber', 'после', 'Genitiv', 'der Form halber']],
      [['zufolge', 'after', 'dative', 'der Polizei zufolge'], ['zuliebe', 'after', 'dative', 'dir zuliebe'], ['entsprechend', 'after / before', 'dative', 'seinem Alter entsprechend'], ['samt', 'before', 'dative', 'samt allen Möbeln'], ['binnen', 'before', 'dative', 'binnen einem Jahr'], ['entgegen', 'before / after', 'dative', 'entgegen dem Rat'], ['halber', 'after', 'genitive', 'der Form halber']])],
    examples: [
      ex('[[Einer Umfrage zufolge]] schlafen die meisten zu wenig.', 'Согласно опросу, большинство людей спят слишком мало.', 'According to a survey, most people sleep too little.'),
      ex('Er ist [[ihr zuliebe]] nach Graz gezogen.', 'Ради неё он переехал в Грац.', 'He moved to Graz for her sake.'),
      ex('Das Haus wurde [[samt]] Garten verkauft.', 'Дом продали вместе с садом.', 'The house was sold together with the garden.'),
      ex('[[Entgegen]] allen Erwartungen hat sie gewonnen.', 'Вопреки всем ожиданиям она победила.', 'Contrary to all expectations she won.')
    ],
    pitfalls: [
      pit('zufolge или infolge', 'zufolge or infolge', '<em>zufolge</em> — «по словам, согласно»; <em>infolge</em> + Genitiv — «вследствие»: <span class="right">infolge des Sturms</span>.', '<em>zufolge</em> means according to; <em>infolge</em> + genitive means as a result of: <span class="right">infolge des Sturms</span>.'),
      pit('gegenüber + местоимение', 'gegenüber + pronoun', '<span class="wrong">Er war gegenüber mir sehr höflich.</span> → <span class="right">Er war mir gegenüber sehr höflich.</span>', '<span class="wrong">Er war gegenüber mir sehr höflich.</span> → <span class="right">Er war mir gegenüber sehr höflich.</span>')
    ],
    drills: [
      ch('de-g-prac-1', '___ zufolge gab es keine Verletzten.', ['Dem Sprecher', 'Den Sprecher', 'Des Sprechers'], 'zufolge после слова → Dativ.', 'zufolge after the noun → dative.'),
      ch('de-g-prac-2', 'Ich habe nur dir ___ zugesagt.', ['zuliebe', 'zufolge', 'gemäß'], '«Ради тебя» → dir zuliebe.', '“For your sake” → dir zuliebe.'),
      ch('de-g-prac-3', '___ des Unwetters fiel der Strom aus.', ['Infolge', 'Zufolge', 'Entgegen'], '«Вследствие» → infolge + Genitiv.', '“As a result of” → infolge + genitive.'),
      ch('de-g-prac-4', 'Sie benahm sich ___ sehr unfair.', ['mir gegenüber', 'gegenüber mir', 'gegenüber ich'], 'Местоимение стоит перед gegenüber.', 'The pronoun precedes gegenüber.'),
      gap('de-g-prac-5', b('___ allen Warnungen ging er aufs Eis. (вопреки)', '___ allen Warnungen ging er aufs Eis. (contrary to)'), 'Entgegen', 'entgegen + Dativ.', 'entgegen + dative.', ['Trotz']),
      ch('de-g-prac-6', 'Bitte antworten Sie ___ einer Woche.', ['binnen', 'samt', 'zufolge'], '«В течение» → binnen.', '“Within” → binnen.'),
      ch('de-g-prac-7', 'Der Ordnung ___ möchte ich das noch einmal sagen.', ['halber', 'samt', 'binnen'], 'der Ordnung halber — «порядка ради».', 'der Ordnung halber = for the record.'),
      ord('de-g-prac-8', 'По данным исследования, кофе полезен.', 'According to a study, coffee is healthy.', ['Einer', 'Studie', 'zufolge', 'ist', 'Kaffee', 'gesund.'], 'Группа с zufolge — на первом месте, затем глагол.', 'The phrase with zufolge comes first, then the verb.', ['Kaffee ist einer Studie zufolge gesund.'])
    ]
  });

  /* ---------- C1 · indirect speech in detail ---------- */
  lesson('Indirect speech in detail: requests, questions, tenses', {
    id: 'indirekte_rede_c1', level: 'C1',
    title: b('Косвенная речь: просьбы, вопросы, времена', 'Indirect speech: requests, questions and tenses'),
    summary: b('Просьба → möge / solle, вопрос → ob, прошлое → habe / sei + Partizip II; если форма совпала с Indikativ — Konjunktiv II.', 'Requests → möge / solle, questions → ob, past → habe / sei + Partizip II; if the form looks indicative, use the Konjunktiv II.'),
    explanation: b(
      '<p>Konjunktiv I показывает: «это чужие слова». Подробности для прессы и отчётов:</p>' +
      '<ul><li><b>Прошлое — одна форма</b>. Präteritum, Perfekt и Plusquamperfekt → <b>habe / sei + Partizip II</b>: «Ich war krank.» → <em>Er sagte, er <b>sei</b> krank <b>gewesen</b>.</em></li><li><b>Просьба</b> → <b>möge</b> (вежливо), <b>приказ</b> → <b>solle</b>: «Warten Sie!» → <em>Sie sagte, ich <b>solle</b> warten.</em></li><li><b>Вопрос</b> → <b>ob</b> или вопросительное слово, глагол в конце: <em>Er fragte, <b>ob</b> ich Zeit <b>hätte</b>.</em></li><li><b>Форма совпала с Indikativ</b> (<em>sie haben, sie kommen</em>) → <b>Konjunktiv II</b> или <em>würde</em>: <em>Sie sagten, sie <b>hätten</b> keine Zeit.</em></li></ul>' +
      '<p>Меняются и слова: <em>ich → er/sie, heute → an diesem Tag, morgen → am nächsten Tag, hier → dort</em>.</p>',
      '<p>The Konjunktiv I signals “these are somebody else’s words”. The details, as in press reports:</p>' +
      '<ul><li><b>One past form</b>. Präteritum, Perfekt and Plusquamperfekt all become <b>habe / sei + Partizip II</b>: “Ich war krank.” → <em>Er sagte, er <b>sei</b> krank <b>gewesen</b>.</em></li><li><b>Requests</b> → <b>möge</b> (polite), <b>orders</b> → <b>solle</b>: “Warten Sie!” → <em>Sie sagte, ich <b>solle</b> warten.</em></li><li><b>Questions</b> → <b>ob</b> or a question word, verb last: <em>Er fragte, <b>ob</b> ich Zeit <b>hätte</b>.</em></li><li><b>The form looks like the indicative</b> (<em>sie haben, sie kommen</em>) → <b>Konjunktiv II</b> or <em>würde</em>: <em>Sie sagten, sie <b>hätten</b> keine Zeit.</em></li></ul>' +
      '<p>Other words shift too: <em>ich → er/sie, heute → an diesem Tag, morgen → am nächsten Tag, hier → dort</em>.</p>'),
    tables: [table('Прямая и косвенная речь', 'Direct and indirect', ['прямая', 'косвенная'], ['direct', 'indirect'], [0, 1],
      [['„Ich bin müde.“', 'Er sagte, er sei müde.'], ['„Ich kam zu spät.“', 'Er sagte, er sei zu spät gekommen.'], ['„Wir haben Zeit.“', 'Sie sagten, sie hätten Zeit.'], ['„Kommst du?“', 'Er fragte, ob ich käme.'], ['„Ruf mich an!“', 'Sie sagte, ich solle sie anrufen.']])],
    examples: [
      ex('Der Zeuge erklärte, er [[habe]] nichts [[gesehen]].', 'Свидетель заявил, что ничего не видел.', 'The witness stated that he had seen nothing.'),
      ex('Sie bat ihn, er [[möge]] sich kurz fassen.', 'Она попросила его быть кратким.', 'She asked him to be brief.'),
      ex('Die Reporterin wollte wissen, [[ob]] der Minister zurücktrete.', 'Журналистка хотела узнать, уходит ли министр в отставку.', 'The reporter wanted to know whether the minister was resigning.'),
      ex('Die Eltern sagten, sie [[wüssten]] von nichts.', 'Родители сказали, что ничего не знают.', 'The parents said they knew nothing about it.')
    ],
    pitfalls: [
      pit('sagte, dass + порядок слов', 'dass and word order', 'С <em>dass</em> глагол в конце, без <em>dass</em> — на втором месте: <span class="right">Er sagte, dass er krank sei.</span> <span class="right">Er sagte, er sei krank.</span>', 'With <em>dass</em> the verb goes last, without it second: <span class="right">Er sagte, dass er krank sei.</span> <span class="right">Er sagte, er sei krank.</span>'),
      pit('sie haben — не видно', 'sie haben is invisible', '<span class="wrong">Sie sagten, sie haben Hunger.</span> выглядит как факт → <span class="right">Sie sagten, sie hätten Hunger.</span>', '<span class="wrong">Sie sagten, sie haben Hunger.</span> looks like a fact → <span class="right">Sie sagten, sie hätten Hunger.</span>')
    ],
    drills: [
      ch('de-g-indc-1', '„Ich war im Kino.“ → Er sagte, er ___.', ['sei im Kino gewesen', 'wäre im Kino', 'sei im Kino'], 'Прошлое → sei + Partizip II.', 'Past → sei + Partizip II.'),
      ch('de-g-indc-2', '„Setzen Sie sich!“ → Sie sagte, ich ___ mich setzen.', ['solle', 'habe', 'werde'], 'Приказ → solle.', 'An order → solle.'),
      gap('de-g-indc-3', '„Hast du Hunger?“ → Er fragte, ___ ich Hunger hätte.', 'ob', 'Вопрос без вопросительного слова → ob.', 'A yes/no question → ob.'),
      ch('de-g-indc-4', '„Wir haben kein Geld.“ → Sie sagten, sie ___ kein Geld.', ['hätten', 'habe', 'seien'], 'haben = Indikativ → Konjunktiv II.', 'haben looks indicative → Konjunktiv II.'),
      gap('de-g-indc-5', 'Die Sprecherin teilte mit, die Lage ___ unter Kontrolle. (sein, Konjunktiv I)', 'sei', 'sein → sei.', 'sein → sei.'),
      ch('de-g-indc-6', '„Wo wohnt er?“ → Sie fragte, ___.', ['wo er wohne', 'wo wohne er', 'ob wo er wohne'], 'Вопросительное слово, глагол в конце.', 'Question word, verb last.'),
      ch('de-g-indc-7', '„Ich komme morgen.“ → Er sagte am Montag, er komme ___.', ['am nächsten Tag', 'am Tag davor', 'an diesem Tag'], 'morgen → am nächsten Tag.', 'morgen → am nächsten Tag.'),
      ord('de-g-indc-8', 'Она сказала, что всё забыла.', 'She said she had forgotten everything.', ['Sie', 'sagte,', 'sie', 'habe', 'alles', 'vergessen.'], 'Без dass глагол на втором месте.', 'Without dass the verb is second.')
    ]
  });

  /* ---------- C1 · linking elements ---------- */
  lesson('Compounds: Arbeitszimmer, Kindergarten, Haustür', {
    id: 'fugenelemente', level: 'C1',
    title: b('Сложные слова и соединительные элементы', 'Compounds and their linking elements'),
    summary: b('Arbeit-s-zimmer, Kind-er-garten, Sonne-n-licht: какой элемент между частями и что решает последнее слово.', 'Arbeit-s-zimmer, Kind-er-garten, Sonne-n-licht: what goes between the parts, and what the last word decides.'),
    explanation: b(
      '<p><b>Последнее слово</b> даёт род и число и основное значение: <em><b>die</b> Arbeit + <b>das</b> Zimmer → <b>das</b> Arbeitszimmer</em> — это комната. <em>Kartenspiel</em> — игра, <em>Spielkarte</em> — карта.</p>' +
      '<p>Между частями может стоять соединительный элемент:</p>' +
      '<ul><li><b>-s-</b> — всегда после <em>-ung, -heit, -keit, -schaft, -ion, -tät, -tum, -ling</em>: <em>Zeitung<b>s</b>artikel, Sicherheit<b>s</b>gurt</em>; часто и у других: <em>Arbeit<b>s</b>platz</em></li><li><b>-n- / -en-</b> — у многих слов женского рода на -e и у n-склонения: <em>Sonne<b>n</b>brille, Student<b>en</b>heim</em></li><li><b>-er- / -e-</b> — реже: <em>Kind<b>er</b>garten, Hund<b>e</b>futter</em></li><li><b>ничего</b>: <em>Haustür, Tischlampe</em>; основа глагола — тоже обычно без элемента: <em>Schlafzimmer</em></li></ul>' +
      '<p>Точного правила для всех слов нет, но после суффиксов из первого пункта -s- стоит почти всегда.</p>',
      '<p>The <b>last word</b> decides gender, plural and basic meaning: <em><b>die</b> Arbeit + <b>das</b> Zimmer → <b>das</b> Arbeitszimmer</em> is a room. A <em>Kartenspiel</em> is a game, a <em>Spielkarte</em> is a card.</p>' +
      '<p>A linking element may stand between the parts:</p>' +
      '<ul><li><b>-s-</b> — always after <em>-ung, -heit, -keit, -schaft, -ion, -tät, -tum, -ling</em>: <em>Zeitung<b>s</b>artikel, Sicherheit<b>s</b>gurt</em>; often elsewhere: <em>Arbeit<b>s</b>platz</em></li><li><b>-n- / -en-</b> — with many feminine nouns in -e and n-nouns: <em>Sonne<b>n</b>brille, Student<b>en</b>heim</em></li><li><b>-er- / -e-</b> — less often: <em>Kind<b>er</b>garten, Hund<b>e</b>futter</em></li><li><b>nothing</b>: <em>Haustür, Tischlampe</em>; verb stems usually add nothing either: <em>Schlafzimmer</em></li></ul>' +
      '<p>There is no rule for every word, but after the suffixes in the first point -s- is almost always there.</p>'),
    tables: [table('Элементы', 'Linking elements', ['элемент', 'слова'], ['element', 'words'], [0, 1],
      [['-s-', 'Wohnungstür, Freiheitsliebe, Geburtstag'], ['-n- / -en-', 'Straßenlampe, Studentenausweis'], ['-er-', 'Bilderrahmen, Kinderbuch'], ['-e-', 'Pferdestall, Hundeleine'], ['—', 'Haustür, Bettdecke, Kochbuch']])],
    examples: [
      ex('Wo ist dein [[Sicherheitsgurt]]?', 'Где твой ремень безопасности?', 'Where’s your seat belt?'),
      ex('Der [[Straßenlärm]] weckt mich jeden Morgen.', 'Уличный шум будит меня каждое утро.', 'The street noise wakes me every morning.'),
      ex('Sie sucht einen [[Bilderrahmen]] aus Holz.', 'Она ищет деревянную рамку для картины.', 'She’s looking for a wooden picture frame.'),
      ex('Unser [[Schlafzimmer]] geht zum Hof.', 'Наша спальня выходит во двор.', 'Our bedroom faces the courtyard.')
    ],
    pitfalls: [
      pit('Род — по последнему слову', 'Gender comes from the last word', '<span class="wrong">das Haustür</span> (потому что das Haus?) → <span class="right">die Haustür</span>: главное — <em>die Tür</em>.', '<span class="wrong">das Haustür</span> → <span class="right">die Haustür</span>: what counts is <em>die Tür</em>.'),
      pit('Раздельное написание', 'Writing them apart', '<span class="wrong">Sommer Ferien</span> → <span class="right">Sommerferien</span>. Сложное слово пишут слитно, длинное — иногда через дефис: <em>Lese-Rechtschreib-Schwäche</em>.', '<span class="wrong">Sommer Ferien</span> → <span class="right">Sommerferien</span>. Compounds are one word; very long ones may use hyphens: <em>Lese-Rechtschreib-Schwäche</em>.')
    ],
    drills: [
      ch('de-g-fug-1', 'Zeitung + Artikel =', ['der Zeitungsartikel', 'der Zeitungartikel', 'die Zeitungsartikel (Sg.)'], 'После -ung всегда -s-; род — от der Artikel.', '-s- always follows -ung; the gender comes from der Artikel.'),
      ch('de-g-fug-2', 'die Sonne + die Brille =', ['die Sonnenbrille', 'die Sonnebrille', 'die Sonnesbrille'], 'Женский род на -e → -n-.', 'A feminine noun in -e → -n-.'),
      gap('de-g-fug-3', 'Artikel? ___ Arbeitszimmer', 'das', 'Последнее слово — das Zimmer.', 'The last word is das Zimmer.', ['Das']),
      ch('de-g-fug-4', 'Gesundheit + Zustand =', ['der Gesundheitszustand', 'der Gesundheitzustand', 'der Gesundheitenzustand'], 'После -heit всегда -s-.', '-s- always follows -heit.'),
      ch('de-g-fug-5', b('Чем играют в покер?', 'What do you play poker with?'), ['mit Spielkarten', 'mit Kartenspielern', 'mit Spielkartons'], 'Последнее слово называет предмет: Karten.', 'The last word names the thing: Karten.'),
      ch('de-g-fug-6', 'schlafen + Zimmer =', ['das Schlafzimmer', 'das Schlafenzimmer', 'das Schlafszimmer'], 'Основа глагола без элемента.', 'A verb stem with no linking element.'),
      gap('de-g-fug-7', 'der Hund + das Futter = das ___', 'Hundefutter', 'Здесь элемент -e-.', 'Here the element is -e-.'),
      ch('de-g-fug-8', 'Freundschaft + Dienst =', ['der Freundschaftsdienst', 'der Freundschaftdienst', 'die Freundschaftsdienst'], 'После -schaft -s-; род — от der Dienst.', '-s- after -schaft; the gender comes from der Dienst.')
    ]
  });
})();
