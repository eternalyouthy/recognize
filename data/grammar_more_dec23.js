/* German GRAMMAR · ten more lessons (2026-12-23): B1 nicht / kein, cause & concession, hin / her, legen / liegen, dative verbs,
 * gender & plural; B2 separable or not (um-, über-, durch-, unter-, wieder-), double infinitive; C1 was auch immer, drohen / pflegen / scheinen zu.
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

  /* ---------- B1 · nicht / kein ---------- */
  lesson('Negation: nicht or kein', {
    id: 'negation', level: 'B1',
    title: b('Отрицание: nicht или kein', 'Negation: nicht or kein'),
    summary: b('kein отрицает существительное без артикля или с ein. Всё остальное отрицает nicht.', 'kein negates a noun with ein or no article. Everything else takes nicht.'),
    explanation: b(
      '<p><b>kein</b> ставится перед существительным, которое в утверждении стояло бы с <b>ein</b> или <b>без артикля</b>. Оно склоняется как <em>ein</em>, а во множественном числе — <em>keine</em>:</p>' +
      '<ul><li><em>Ich habe ein Auto.</em> → <em>Ich habe <b>kein</b> Auto.</em></li><li><em>Ich trinke Kaffee.</em> → <em>Ich trinke <b>keinen</b> Kaffee.</em></li><li><em>Ich habe Geschwister.</em> → <em>Ich habe <b>keine</b> Geschwister.</em></li></ul>' +
      '<p><b>nicht</b> отрицает всё остальное: глагол, прилагательное, наречие, имя собственное, существительное с <b>der / die / das</b> или <b>mein / dieser</b>:</p>' +
      '<ul><li><em>Ich arbeite heute <b>nicht</b>.</em></li><li><em>Das ist <b>nicht</b> teuer.</em></li><li><em>Ich kenne den Mann <b>nicht</b>.</em></li><li><em>Das ist <b>nicht</b> mein Schlüssel.</em></li></ul>' +
      '<p><b>Место nicht:</b> в конце предложения, но <b>перед</b> прилагательным, предложной группой и второй частью сказуемого: <em>Ich fahre <b>nicht</b> nach Köln. Ich habe ihn <b>nicht</b> gesehen. Ich rufe heute <b>nicht</b> an.</em></p>' +
      '<p>«Ещё нет» — <b>noch nicht / noch kein</b>; «больше не» — <b>nicht mehr / kein … mehr</b>: <em>Ich habe <b>noch keine</b> Antwort. Er wohnt <b>nicht mehr</b> hier.</em></p>',
      '<p><b>kein</b> stands before a noun that would otherwise take <b>ein</b> or <b>no article</b>. It is declined like <em>ein</em>; the plural is <em>keine</em>:</p>' +
      '<ul><li><em>Ich habe ein Auto.</em> → <em>Ich habe <b>kein</b> Auto.</em></li><li><em>Ich trinke Kaffee.</em> → <em>Ich trinke <b>keinen</b> Kaffee.</em></li><li><em>Ich habe Geschwister.</em> → <em>Ich habe <b>keine</b> Geschwister.</em></li></ul>' +
      '<p><b>nicht</b> negates everything else: verbs, adjectives, adverbs, names, and nouns with <b>der / die / das</b> or <b>mein / dieser</b>:</p>' +
      '<ul><li><em>Ich arbeite heute <b>nicht</b>.</em></li><li><em>Das ist <b>nicht</b> teuer.</em></li><li><em>Ich kenne den Mann <b>nicht</b>.</em></li><li><em>Das ist <b>nicht</b> mein Schlüssel.</em></li></ul>' +
      '<p><b>Position of nicht:</b> at the end, but <b>before</b> an adjective, a prepositional phrase and the second part of the verb: <em>Ich fahre <b>nicht</b> nach Köln. Ich habe ihn <b>nicht</b> gesehen. Ich rufe heute <b>nicht</b> an.</em></p>' +
      '<p>“Not yet” is <b>noch nicht / noch kein</b>, “no longer” is <b>nicht mehr / kein … mehr</b>: <em>Ich habe <b>noch keine</b> Antwort. Er wohnt <b>nicht mehr</b> hier.</em></p>'),
    tables: [table('Утверждение → отрицание', 'Statement → negation', ['Утверждение', 'Отрицание', 'Почему'], ['Statement', 'Negation', 'Why'], [0, 1],
      [['Ich habe Zeit.', 'Ich habe keine Zeit.', 'без артикля → kein'], ['Er ist Arzt.', 'Er ist kein Arzt.', 'профессия без артикля → kein'], ['Ich kenne das Buch.', 'Ich kenne das Buch nicht.', 'определённый артикль → nicht'], ['Sie wohnt in Bonn.', 'Sie wohnt nicht in Bonn.', 'перед предложной группой'], ['Ich bin schon fertig.', 'Ich bin noch nicht fertig.', 'schon → noch nicht']],
      [['Ich habe Zeit.', 'Ich habe keine Zeit.', 'no article → kein'], ['Er ist Arzt.', 'Er ist kein Arzt.', 'profession without article → kein'], ['Ich kenne das Buch.', 'Ich kenne das Buch nicht.', 'definite article → nicht'], ['Sie wohnt in Bonn.', 'Sie wohnt nicht in Bonn.', 'before a prepositional phrase'], ['Ich bin schon fertig.', 'Ich bin noch nicht fertig.', 'schon → noch nicht']])],
    examples: [
      ex('Wir haben [[keine]] Milch mehr.', 'У нас больше нет молока.', 'We’ve run out of milk.'),
      ex('Das ist [[nicht]] meine Tasche.', 'Это не моя сумка.', 'That’s not my bag.'),
      ex('Ich habe [[noch nicht]] gefrühstückt.', 'Я ещё не завтракал.', 'I haven’t had breakfast yet.'),
      ex('Er hat leider [[keinen]] Führerschein.', 'К сожалению, у него нет прав.', 'Unfortunately he doesn’t have a driving licence.'),
      ex('Wir fahren dieses Jahr [[nicht]] ans Meer.', 'В этом году мы не едем на море.', 'We’re not going to the seaside this year.')
    ],
    pitfalls: [
      pit('nicht ein → kein', 'nicht ein → kein', '<span class="wrong">Ich habe nicht ein Fahrrad.</span> → <span class="right">Ich habe kein Fahrrad.</span> «nicht ein» возможно только с ударением: «ни одного».', '<span class="wrong">Ich habe nicht ein Fahrrad.</span> → <span class="right">Ich habe kein Fahrrad.</span> “nicht ein” is only possible with stress: “not a single one”.'),
      pit('Двойного отрицания нет', 'No double negation', 'По-русски «никто ничего не знает», по-немецки отрицание одно: <span class="right">Niemand weiß etwas.</span> (не <span class="wrong">Niemand weiß nichts</span>).', 'One negative word is enough: <span class="right">Niemand weiß etwas.</span> (not <span class="wrong">Niemand weiß nichts</span>).'),
      pit('Ответ на отрицательный вопрос', 'Answering a negative question', 'Если хотите возразить, говорите <b>doch</b>: <em>Hast du keine Zeit? — <span class="right">Doch!</span></em> = «Да есть!»', 'To contradict a negative question say <b>doch</b>: <em>Hast du keine Zeit? — <span class="right">Doch!</span></em> = “Yes, I do!”')
    ],
    drills: [
      ch('de-g-neg-1', 'Ich habe heute leider ___ Zeit.', ['keine', 'nicht', 'kein'], 'Zeit без артикля, женский род → keine.', 'Zeit has no article and is feminine → keine.'),
      ch('de-g-neg-2', 'Das ist ___ mein Mantel.', ['nicht', 'kein', 'keinen'], 'Перед притяжательным mein — nicht.', 'Before the possessive mein use nicht.'),
      gap('de-g-neg-3', 'Er trinkt ___ Alkohol. (kein)', 'keinen', 'der Alkohol, Akkusativ → keinen.', 'der Alkohol, accusative → keinen.'),
      ch('de-g-neg-4', 'Ich habe den Film ___.', ['noch nicht gesehen', 'gesehen noch nicht', 'nicht noch gesehen'], 'nicht стоит перед Partizip II.', 'nicht goes before the Partizip II.'),
      ch('de-g-neg-5', '— Kommst du nicht mit? — ___, ich ziehe nur schnell die Schuhe an.', ['Doch', 'Ja', 'Nein'], 'Возражение на отрицательный вопрос → doch.', 'Contradicting a negative question → doch.'),
      gap('de-g-neg-6', 'Früher habe ich geraucht, aber jetzt rauche ich nicht ___.', 'mehr', '«больше не» = nicht mehr.', '“no longer” = nicht mehr.'),
      ch('de-g-neg-7', 'Meine Schwester ist ___ Lehrerin, sondern Ärztin.', ['keine', 'nicht eine', 'kein'], 'Профессия без артикля → keine. Возможно и «nicht Lehrerin, sondern …».', 'A profession without an article → keine. “nicht Lehrerin, sondern …” is also possible.'),
      ch('de-g-neg-8', 'Wir haben ___ keine Antwort bekommen, aber sie kommt bestimmt bald.', ['noch', 'mehr', 'schon'], '«ещё не» = noch keine.', '“not yet” = noch keine.'),
      ord('de-g-neg-9', 'Я сегодня не еду в город.', 'I’m not going into town today.', ['Ich', 'fahre', 'heute', 'nicht', 'in die Stadt.'], 'nicht стоит перед предложной группой.', 'nicht goes before the prepositional phrase.')
    ]
  });

  /* ---------- B1 · cause and concession ---------- */
  lesson('Reasons & results: weil, denn, deshalb, trotzdem', {
    id: 'grund_folge', level: 'B1',
    title: b('Причина, следствие, уступка: weil, denn, deshalb, obwohl, trotzdem', 'Cause, result, concession: weil, denn, deshalb, obwohl, trotzdem'),
    summary: b('Смысл похож, а порядок слов разный: weil / obwohl — глагол в конце, denn — обычный порядок, deshalb / trotzdem — глагол сразу после.', 'Similar meanings, different word order: weil / obwohl send the verb to the end, denn changes nothing, deshalb / trotzdem are followed by the verb.'),
    explanation: b(
      '<p>Одну и ту же мысль можно связать тремя способами. Выбор слова определяет порядок слов:</p>' +
      '<ul><li><b>Союз придаточного</b> (weil, da, obwohl) — глагол <b>в конце</b>: <em>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</em></li>' +
      '<li><b>Сочинительный союз</b> (denn, aber, und, oder, sondern) — «нулевая» позиция, порядок <b>не меняется</b>: <em>Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.</em></li>' +
      '<li><b>Наречие-связка</b> (deshalb, deswegen, darum, daher, trotzdem) — занимает первое место, глагол <b>сразу после него</b>: <em>Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.</em></li></ul>' +
      '<p><b>weil / denn</b> вводят причину, <b>deshalb</b> — следствие. <b>obwohl</b> вводит то, что «должно было помешать», <b>trotzdem</b> — то, что всё-таки случилось:</p>' +
      '<ul><li><em><b>Obwohl</b> es regnet, gehen wir spazieren.</em></li><li><em>Es regnet. <b>Trotzdem</b> gehen wir spazieren.</em></li></ul>' +
      '<p>С существительным: <b>wegen</b> (из-за) и <b>trotz</b> (несмотря на) + Genitiv: <em><b>Wegen</b> des Regens … <b>Trotz</b> des Regens …</em></p>',
      '<p>The same idea can be linked in three ways, and the linking word decides the word order:</p>' +
      '<ul><li><b>Subordinating conjunction</b> (weil, da, obwohl) — verb <b>at the end</b>: <em>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</em></li>' +
      '<li><b>Coordinating conjunction</b> (denn, aber, und, oder, sondern) — position 0, the order <b>doesn’t change</b>: <em>Ich bleibe zu Hause, <b>denn</b> ich <b>bin</b> krank.</em></li>' +
      '<li><b>Linking adverb</b> (deshalb, deswegen, darum, daher, trotzdem) — takes position 1, so the verb comes <b>right after it</b>: <em>Ich bin krank, <b>deshalb bleibe</b> ich zu Hause.</em></li></ul>' +
      '<p><b>weil / denn</b> introduce the reason, <b>deshalb</b> the result. <b>obwohl</b> introduces the obstacle, <b>trotzdem</b> what happens anyway:</p>' +
      '<ul><li><em><b>Obwohl</b> es regnet, gehen wir spazieren.</em></li><li><em>Es regnet. <b>Trotzdem</b> gehen wir spazieren.</em></li></ul>' +
      '<p>With a noun: <b>wegen</b> (because of) and <b>trotz</b> (despite) + genitive: <em><b>Wegen</b> des Regens … <b>Trotz</b> des Regens …</em></p>'),
    tables: [table('Где стоит глагол', 'Where the verb goes', ['Слово', 'Тип', 'Пример'], ['Word', 'Type', 'Example'], [0, 2],
      [['weil, da', 'причина, глагол в конце', '…, weil der Bus nicht kommt.'], ['denn', 'причина, порядок не меняется', '…, denn der Bus kommt nicht.'], ['deshalb, darum', 'следствие, глагол после', 'Der Bus kommt nicht, deshalb nehme ich ein Taxi.'], ['obwohl', 'уступка, глагол в конце', '…, obwohl es teuer ist.'], ['trotzdem', 'уступка, глагол после', 'Es ist teuer, trotzdem kaufe ich es.']],
      [['weil, da', 'reason, verb at the end', '…, weil der Bus nicht kommt.'], ['denn', 'reason, order unchanged', '…, denn der Bus kommt nicht.'], ['deshalb, darum', 'result, verb follows', 'Der Bus kommt nicht, deshalb nehme ich ein Taxi.'], ['obwohl', 'concession, verb at the end', '…, obwohl es teuer ist.'], ['trotzdem', 'concession, verb follows', 'Es ist teuer, trotzdem kaufe ich es.']])],
    examples: [
      ex('Ich lerne Deutsch, [[weil]] ich in Wien arbeiten möchte.', 'Я учу немецкий, потому что хочу работать в Вене.', 'I’m learning German because I want to work in Vienna.'),
      ex('Der Laden war zu, [[deshalb]] haben wir nichts gekauft.', 'Магазин был закрыт, поэтому мы ничего не купили.', 'The shop was closed, so we didn’t buy anything.'),
      ex('Sie ist müde, [[trotzdem]] geht sie zum Training.', 'Она устала, но всё равно идёт на тренировку.', 'She’s tired, but she’s going to training anyway.'),
      ex('Er kommt nicht mit, [[denn]] er muss lernen.', 'Он не пойдёт с нами, потому что ему нужно учиться.', 'He isn’t coming because he has to study.'),
      ex('[[Obwohl]] die Wohnung klein ist, fühlen wir uns wohl.', 'Хотя квартира маленькая, нам в ней хорошо.', 'Although the flat is small, we feel at home.')
    ],
    pitfalls: [
      pit('deshalb + глагол', 'deshalb + verb', '<span class="wrong">Deshalb ich bleibe zu Hause.</span> → <span class="right">Deshalb bleibe ich zu Hause.</span> Русское «поэтому» порядок не меняет, немецкое меняет.', '<span class="wrong">Deshalb ich bleibe zu Hause.</span> → <span class="right">Deshalb bleibe ich zu Hause.</span> English “so I stay” keeps subject + verb, German doesn’t.'),
      pit('obwohl ≠ trotzdem', 'obwohl ≠ trotzdem', '<span class="wrong">Trotzdem es regnet, gehen wir raus.</span> → <span class="right">Obwohl es regnet, gehen wir raus.</span>', '<span class="wrong">Trotzdem es regnet, gehen wir raus.</span> → <span class="right">Obwohl es regnet, gehen wir raus.</span> (although ≠ nevertheless)'),
      pit('denn не ставят в начало', 'denn can’t come first', 'Предложение с denn всегда второе: <span class="right">Ich gehe, denn es ist spät.</span> Начать с причины можно только через weil / da: <em>Weil es spät ist, gehe ich.</em>', 'A denn clause always comes second: <span class="right">Ich gehe, denn es ist spät.</span> To start with the reason use weil / da: <em>Weil es spät ist, gehe ich.</em>')
    ],
    drills: [
      ch('de-g-gf-1', 'Ich habe Kopfschmerzen, ___ bleibe ich heute im Bett.', ['deshalb', 'weil', 'denn'], 'После связки сразу глагол bleibe → deshalb.', 'The verb bleibe follows directly → deshalb.'),
      ch('de-g-gf-2', 'Wir nehmen den Zug, ___ das Auto ist in der Werkstatt.', ['denn', 'weil', 'deshalb'], 'Глагол ist стоит на обычном месте → denn.', 'The verb ist is in its normal place → denn.'),
      ch('de-g-gf-3', '___ sie wenig Zeit hatte, half sie mir.', ['Obwohl', 'Trotzdem', 'Deshalb'], 'Глагол в конце придаточного и уступка → obwohl.', 'Verb at the end plus concession → obwohl.'),
      ch('de-g-gf-4', 'Das Hotel war teuer, ___ waren wir unzufrieden.', ['trotzdem', 'obwohl', 'denn'], 'Дорого, но всё равно недовольны → trotzdem.', 'Expensive, yet unhappy → trotzdem.'),
      gap('de-g-gf-5', '___ des Sturms fielen alle Flüge aus. (Grund)', 'Wegen', 'wegen + Genitiv: des Sturms.', 'wegen + genitive: des Sturms.', ['Aufgrund', 'Infolge']),
      ch('de-g-gf-6', 'Welcher Satz ist richtig?', ['Darum rufe ich dich an.', 'Darum ich rufe dich an.', 'Darum ich dich anrufe.'], 'darum занимает первое место, глагол на втором.', 'darum takes position 1, the verb position 2.'),
      gap('de-g-gf-7', 'Er kauft das Rad nicht, weil es zu teuer ___. (sein, Präsens)', 'ist', 'weil → глагол в конце.', 'weil → verb at the end.'),
      ch('de-g-gf-8', '___ des schlechten Wetters war das Fest ein Erfolg.', ['Trotz', 'Wegen', 'Obwohl'], 'Предлог с Genitiv и уступка → trotz.', 'Preposition + genitive with concession → trotz.'),
      ord('de-g-gf-9', 'Идёт дождь, поэтому мы остаёмся дома.', 'It’s raining, so we’re staying at home.', ['Es regnet,', 'deshalb', 'bleiben', 'wir', 'zu Hause.'], 'deshalb + глагол + подлежащее.', 'deshalb + verb + subject.')
    ]
  });

  /* ---------- B1 · hin / her ---------- */
  lesson('hin & her: hinein, heraus, dorthin', {
    id: 'hin_her', level: 'B1',
    title: b('hin и her: туда и сюда', 'hin and her: there and here'),
    summary: b('hin — от говорящего, her — к говорящему. В разговоре оба сокращаются до r-: rein, raus, rauf, runter, rüber.', 'hin = away from the speaker, her = towards the speaker. In speech both shrink to r-: rein, raus, rauf, runter, rüber.'),
    explanation: b(
      '<p>В русском направление понятно из «туда / сюда» и приставок. В немецком для этого есть <b>hin</b> (от меня) и <b>her</b> (ко мне):</p>' +
      '<ul><li><em>Wo gehst du <b>hin</b>?</em> = <em><b>Wohin</b> gehst du?</em> — Куда ты идёшь?</li><li><em>Wo kommst du <b>her</b>?</em> = <em><b>Woher</b> kommst du?</em> — Откуда ты?</li><li><em>Komm <b>her</b>!</em> — Иди сюда! · <em>Geh <b>hin</b>!</em> — Иди туда!</li></ul>' +
      '<p>Вместе с предлогом получается отделяемая приставка: <b>hinein-, hinaus-, hinauf-, hinunter-, hinüber-</b> и <b>herein-, heraus-, herauf-, herunter-, herüber-</b>:</p>' +
      '<ul><li><em>Kommen Sie bitte <b>herein</b>!</em> — говорящий внутри.</li><li><em>Er ging in den Keller <b>hinunter</b>.</em> — говорящий остался наверху.</li></ul>' +
      '<p><b>В разговорной речи</b> различие стирается: везде <b>r-</b>: <em>Komm <b>rein</b>! Geh <b>raus</b>! Ich gehe mal <b>runter</b>.</em> (Краткое письмо и чаты — так же; в официальном тексте пишите полную форму.)</p>' +
      '<p>Есть и переносные значения, которые надо просто запомнить: <em>herausfinden</em> (выяснить), <em>hinweisen auf</em> (указывать на), <em>herstellen</em> (производить), <em>hinzufügen</em> (добавлять).</p>',
      '<p>German marks direction with <b>hin</b> (away from me) and <b>her</b> (towards me):</p>' +
      '<ul><li><em>Wo gehst du <b>hin</b>?</em> = <em><b>Wohin</b> gehst du?</em> — Where are you going (to)?</li><li><em>Wo kommst du <b>her</b>?</em> = <em><b>Woher</b> kommst du?</em> — Where do you come from?</li><li><em>Komm <b>her</b>!</em> — Come here! · <em>Geh <b>hin</b>!</em> — Go there!</li></ul>' +
      '<p>Combined with a preposition they form separable prefixes: <b>hinein-, hinaus-, hinauf-, hinunter-, hinüber-</b> and <b>herein-, heraus-, herauf-, herunter-, herüber-</b>:</p>' +
      '<ul><li><em>Kommen Sie bitte <b>herein</b>!</em> — the speaker is inside.</li><li><em>Er ging in den Keller <b>hinunter</b>.</em> — the speaker stayed upstairs.</li></ul>' +
      '<p><b>In everyday speech</b> the difference disappears and both become <b>r-</b>: <em>Komm <b>rein</b>! Geh <b>raus</b>! Ich gehe mal <b>runter</b>.</em> Use the full form in formal writing.</p>' +
      '<p>Some verbs are figurative and must be learnt: <em>herausfinden</em> (find out), <em>hinweisen auf</em> (point out), <em>herstellen</em> (produce), <em>hinzufügen</em> (add).</p>'),
    tables: [table('Полная и разговорная форма', 'Full and spoken form', ['от говорящего', 'к говорящему', 'разговорно', 'значение'], ['away', 'towards', 'spoken', 'meaning'], [0, 1, 2],
      [['hinein', 'herein', 'rein', 'внутрь'], ['hinaus', 'heraus', 'raus', 'наружу'], ['hinauf', 'herauf', 'rauf', 'наверх'], ['hinunter', 'herunter', 'runter', 'вниз'], ['hinüber', 'herüber', 'rüber', 'на ту / на эту сторону']],
      [['hinein', 'herein', 'rein', 'in'], ['hinaus', 'heraus', 'raus', 'out'], ['hinauf', 'herauf', 'rauf', 'up'], ['hinunter', 'herunter', 'runter', 'down'], ['hinüber', 'herüber', 'rüber', 'across, over']])],
    examples: [
      ex('[[Woher]] kennst du ihn eigentlich?', 'Откуда ты вообще его знаешь?', 'How do you know him, by the way?'),
      ex('Der Schlüssel ist [[heruntergefallen]].', 'Ключ упал вниз.', 'The key has fallen down.'),
      ex('Das Museum ist schön. Wir sollten mal [[hingehen]].', 'Музей красивый. Нам стоит туда сходить.', 'The museum is nice. We should go there some time.'),
      ex('Komm [[rein]], es ist kalt draußen!', 'Заходи, на улице холодно!', 'Come in, it’s cold outside!'),
      ex('Bring bitte den Müll [[raus]]!', 'Вынеси, пожалуйста, мусор!', 'Take the rubbish out, please!')
    ],
    pitfalls: [
      pit('Wo? ≠ Wohin?', 'Wo? ≠ Wohin?', '<span class="wrong">Wo gehst du?</span> → <span class="right">Wohin gehst du? / Wo gehst du hin?</span>', 'English “where” covers both: <span class="wrong">Wo gehst du?</span> → <span class="right">Wohin gehst du? / Wo gehst du hin?</span>'),
      pit('dort → dorthin', 'dort → dorthin', 'С движением нужно <b>dorthin / dahin</b>: <span class="wrong">Ich fahre dort.</span> → <span class="right">Ich fahre dorthin.</span>', 'With movement use <b>dorthin / dahin</b>: <span class="wrong">Ich fahre dort.</span> → <span class="right">Ich fahre dorthin.</span>')
    ],
    drills: [
      ch('de-g-hh-1', '___ fahrt ihr dieses Jahr in Urlaub?', ['Wohin', 'Wo', 'Woher'], 'Направление «куда» → wohin.', 'Direction “where to” → wohin.'),
      gap('de-g-hh-2', 'Wo kommen Sie ___? — Aus Polen.', 'her', 'Wo … her? = Woher?', 'Wo … her? = Woher?'),
      ch('de-g-hh-3', '(Sie sitzen im Büro, jemand klopft.) „Kommen Sie bitte ___!“', ['herein', 'hinein', 'hinaus'], 'Движение к говорящему, внутрь → herein.', 'Movement towards the speaker, inside → herein.'),
      ch('de-g-hh-4', 'Der Kaffee steht oben. Kannst du bitte mal ___gehen und ihn holen?', ['hinauf', 'herunter', 'herauf'], 'Оба внизу, движение вверх от говорящего → hinauf (разг. rauf).', 'Both are downstairs, movement up and away → hinauf (spoken rauf).'),
      ch('de-g-hh-5', 'Das Konzert war toll. Schade, dass du nicht ___ konntest.', ['hingehen', 'hergehen', 'dort gehen'], 'Туда → hingehen.', 'To that place → hingehen.'),
      gap('de-g-hh-6', 'In Köln war ich noch nie, aber ich will bald dort___.', 'hin', 'Направление: dorthin.', 'Direction: dorthin.'),
      ch('de-g-hh-7', 'Ich habe endlich ___, wo der Fehler liegt.', ['herausgefunden', 'hinausgefunden', 'hergefunden'], 'herausfinden — «выяснить», переносное значение.', 'herausfinden “to find out” is figurative.'),
      ch('de-g-hh-8', 'Umgangssprachlich für „Geh hinaus!“:', ['Geh raus!', 'Geh rein!', 'Geh rüber!'], 'hinaus / heraus → raus.', 'hinaus / heraus → raus.')
    ]
  });

  /* ---------- B1 · legen / liegen ---------- */
  lesson('stellen / stehen, legen / liegen, setzen / sitzen', {
    id: 'lage_richtung', level: 'B1',
    title: b('Положить или лежать: stellen / stehen, legen / liegen, setzen / sitzen, hängen', 'Put or be: stellen / stehen, legen / liegen, setzen / sitzen, hängen'),
    summary: b('Действие (куда?) — слабый глагол + Akkusativ. Положение (где?) — сильный глагол + Dativ.', 'Action (where to?): regular verb + accusative. Position (where?): irregular verb + dative.'),
    explanation: b(
      '<p>Русские пары «поставить — стоять, положить — лежать, посадить — сидеть» помогают: в немецком точно такие же пары.</p>' +
      '<ul><li><b>Действие</b> — <em>stellen, legen, setzen, hängen</em>: глаголы <b>правильные</b>, с дополнением в Akkusativ и вопросом <b>wohin?</b> → предлог + <b>Akkusativ</b>: <em>Ich <b>stelle</b> die Vase <b>auf den</b> Tisch.</em></li>' +
      '<li><b>Положение</b> — <em>stehen, liegen, sitzen, hängen</em>: глаголы <b>неправильные</b>, без дополнения, вопрос <b>wo?</b> → предлог + <b>Dativ</b>: <em>Die Vase <b>steht auf dem</b> Tisch.</em></li></ul>' +
      '<p><b>stehen / stellen</b> — о том, что стоит вертикально или на ножках, дне: бутылка, тарелка (!), машина, стол. <b>liegen / legen</b> — о том, что лежит плашмя: письмо, ковёр, нож; и о городах: <em>Bonn <b>liegt</b> am Rhein.</em></p>' +
      '<p><b>stecken</b> — когда что-то вставлено внутрь: <em>Der Schlüssel <b>steckt</b> im Schloss.</em> Форма одна для действия и положения.</p>' +
      '<p>О написанном говорят <b>stehen</b>: <em>Was <b>steht</b> in der E-Mail? In der Zeitung <b>steht</b>, dass …</em> — «Что написано…?»</p>',
      '<p>English “put” and “be” cover everything; German says <b>how</b> something is placed.</p>' +
      '<ul><li><b>Action</b> — <em>stellen, legen, setzen, hängen</em>: <b>regular</b> verbs with an accusative object; <b>wohin?</b> → preposition + <b>accusative</b>: <em>Ich <b>stelle</b> die Vase <b>auf den</b> Tisch.</em></li>' +
      '<li><b>Position</b> — <em>stehen, liegen, sitzen, hängen</em>: <b>irregular</b> verbs without an object; <b>wo?</b> → preposition + <b>dative</b>: <em>Die Vase <b>steht auf dem</b> Tisch.</em></li></ul>' +
      '<p><b>stehen / stellen</b> for things that stand upright or on their base: a bottle, a plate (!), a car, a table. <b>liegen / legen</b> for things lying flat: a letter, a rug, a knife; also for towns: <em>Bonn <b>liegt</b> am Rhein.</em></p>' +
      '<p><b>stecken</b> is used when something is inserted: <em>Der Schlüssel <b>steckt</b> im Schloss.</em> It has one form for both action and position.</p>' +
      '<p>For written information use <b>stehen</b>: <em>Was <b>steht</b> in der E-Mail? In der Zeitung <b>steht</b>, dass …</em> (it says …)</p>'),
    tables: [table('Пары глаголов', 'Verb pairs', ['Wohin? + Akk.', 'Perfekt', 'Wo? + Dat.', 'Perfekt'], ['Wohin? + acc.', 'Perfekt', 'Wo? + dat.', 'Perfekt'], [0, 1, 2, 3],
      [['stellen', 'hat gestellt', 'stehen', 'hat gestanden'], ['legen', 'hat gelegt', 'liegen', 'hat gelegen'], ['setzen', 'hat gesetzt', 'sitzen', 'hat gesessen'], ['hängen', 'hat gehängt', 'hängen', 'hat gehangen'], ['stecken', 'hat gesteckt', 'stecken', 'hat gesteckt']],
      [['stellen', 'hat gestellt', 'stehen', 'hat gestanden'], ['legen', 'hat gelegt', 'liegen', 'hat gelegen'], ['setzen', 'hat gesetzt', 'sitzen', 'hat gesessen'], ['hängen', 'hat gehängt', 'hängen', 'hat gehangen'], ['stecken', 'hat gesteckt', 'stecken', 'hat gesteckt']])],
    examples: [
      ex('Ich habe dein Handy auf den Schrank [[gelegt]].', 'Я положил твой телефон на шкаф.', 'I put your phone on the cupboard.'),
      ex('Dein Handy [[liegt]] auf dem Schrank.', 'Твой телефон лежит на шкафу.', 'Your phone is on the cupboard.'),
      ex('Die Teller [[stehen]] schon auf dem Tisch.', 'Тарелки уже на столе.', 'The plates are already on the table.'),
      ex('Sie hat das Bild über das Sofa [[gehängt]].', 'Она повесила картину над диваном.', 'She hung the picture above the sofa.'),
      ex('Wir haben zwei Stunden im Wartezimmer [[gesessen]].', 'Мы просидели в приёмной два часа.', 'We sat in the waiting room for two hours.')
    ],
    pitfalls: [
      pit('Тарелка «стоит»', 'Plates “stand”', 'По-русски тарелка тоже стоит, а вот книга на полке: <span class="right">Das Buch steht im Regal</span> (вертикально, корешком наружу), но <span class="right">liegt auf dem Tisch</span>.', 'A plate stands on its base: <span class="right">Der Teller steht auf dem Tisch.</span> A book <span class="right">steht im Regal</span> but <span class="right">liegt auf dem Tisch</span>.'),
      pit('Падеж решает вопрос', 'The question decides the case', '<span class="wrong">Ich lege das Buch auf dem Tisch.</span> → <span class="right">auf den Tisch</span> (wohin?).', '<span class="wrong">Ich lege das Buch auf dem Tisch.</span> → <span class="right">auf den Tisch</span> (wohin?).')
    ],
    drills: [
      ch('de-g-lr-1', 'Wohin soll ich die Blumen ___?', ['stellen', 'stehen', 'liegen'], 'Действие, wohin? → stellen.', 'Action, wohin? → stellen.'),
      ch('de-g-lr-2', 'Deine Brille ___ auf dem Nachttisch.', ['liegt', 'legt', 'stellt'], 'Положение, wo? → liegt.', 'Position, wo? → liegt.'),
      ch('de-g-lr-3', 'Ich setze mich in ___ Sessel.', ['den', 'dem', 'der'], 'sich setzen — wohin? → Akkusativ: in den Sessel.', 'sich setzen — wohin? → accusative: in den Sessel.'),
      gap('de-g-lr-4', 'Gestern hat das Auto noch hier ___. (stehen)', 'gestanden', 'Положение: stehen — gestanden.', 'Position: stehen — gestanden.'),
      gap('de-g-lr-5', 'Wer hat den Brief auf meinen Schreibtisch ___? (legen)', 'gelegt', 'Действие: legen — gelegt.', 'Action: legen — gelegt.'),
      ch('de-g-lr-6', 'Die Jacke hat die ganze Zeit an der Tür ___.', ['gehangen', 'gehängt', 'gelegen'], 'Положение → сильная форма gehangen.', 'Position → irregular form gehangen.'),
      ch('de-g-lr-7', 'In der Anleitung ___, dass man zuerst den Stecker ziehen muss.', ['steht', 'liegt', 'schreibt'], '«Написано» = steht.', '“It says” = steht.'),
      ch('de-g-lr-8', 'Freiburg ___ im Südwesten von Deutschland.', ['liegt', 'steht', 'sitzt'], 'О городах — liegen.', 'Towns use liegen.'),
      ord('de-g-lr-9', 'Поставь, пожалуйста, бутылку в холодильник.', 'Please put the bottle in the fridge.', ['Stell bitte', 'die Flasche', 'in den Kühlschrank.'], 'stellen + wohin? → in den Kühlschrank.', 'stellen + wohin? → in den Kühlschrank.')
    ]
  });

  /* ---------- B1 · dative verbs ---------- */
  lesson('Verbs with the dative: helfen, gehören, gefallen', {
    id: 'dativverben', level: 'B1',
    title: b('Глаголы с Dativ: helfen, gehören, gefallen, fehlen …', 'Verbs with the dative: helfen, gehören, gefallen, fehlen …'),
    summary: b('После этих глаголов стоит только Dativ: Ich helfe dir. Das gehört mir. Mir fehlt Zeit.', 'These verbs take a dative object only: Ich helfe dir. Das gehört mir. Mir fehlt Zeit.'),
    explanation: b(
      '<p>Большинство глаголов требует Akkusativ. Но есть группа, после которой стоит <b>только Dativ</b>. Самые нужные:</p>' +
      '<ul><li><b>Общение и помощь:</b> <em>helfen, danken, antworten, zuhören, widersprechen, raten, gratulieren</em></li>' +
      '<li><b>«Мне нравится / подходит / не хватает»:</b> <em>gefallen, schmecken, passen, stehen</em> (идти, об одежде), <em>fehlen, gehören, reichen</em></li>' +
      '<li><b>Движение относительно кого-то:</b> <em>folgen, begegnen, nachlaufen</em></li>' +
      '<li><b>Состояние и события:</b> <em>wehtun, passieren, gelingen, leidtun</em></li></ul>' +
      '<p>Часто падеж совпадает с русским дательным (<em>помогать кому? helfen + Dativ</em>), но не всегда: <em>благодарить <b>кого</b></em> → <em>danken + Dativ</em>, <em>поздравлять <b>кого</b></em> → <em>gratulieren + Dativ</em>, <em>встретить <b>кого</b></em> → <em>begegnen + Dativ</em>.</p>' +
      '<p>У <b>gefallen, schmecken, gehören, fehlen</b> подлежащее — вещь: <em>Die Schuhe <b>gefallen</b> mir.</em> (мн. число!) <em>Mir <b>fehlen</b> zwei Seiten.</em></p>' +
      '<p>В пассиве Dativ сохраняется: <em><b>Mir</b> wurde geholfen.</em></p>',
      '<p>Most verbs take the accusative. A small group takes <b>only the dative</b>. The most useful ones:</p>' +
      '<ul><li><b>Helping and communicating:</b> <em>helfen, danken, antworten, zuhören, widersprechen, raten, gratulieren</em></li>' +
      '<li><b>“I like it / it fits / I lack”:</b> <em>gefallen, schmecken, passen, stehen</em> (suit, of clothes), <em>fehlen, gehören, reichen</em></li>' +
      '<li><b>Moving in relation to someone:</b> <em>folgen, begegnen, nachlaufen</em></li>' +
      '<li><b>States and events:</b> <em>wehtun, passieren, gelingen, leidtun</em></li></ul>' +
      '<p>English gives no hint: “help <b>me</b>, thank <b>me</b>, follow <b>me</b>” all look alike, so learn the case with the verb: <em>jemandem helfen</em>.</p>' +
      '<p>With <b>gefallen, schmecken, gehören, fehlen</b> the thing is the subject: <em>Die Schuhe <b>gefallen</b> mir.</em> (plural verb!) = I like the shoes. <em>Mir <b>fehlen</b> zwei Seiten.</em> = I’m missing two pages.</p>' +
      '<p>The dative survives in the passive: <em><b>Mir</b> wurde geholfen.</em> = I was helped.</p>'),
    tables: [table('Полезные фразы', 'Useful phrases', ['Глагол', 'Пример', 'Перевод'], ['Verb', 'Example', 'Meaning'], [0, 1],
      [['danken', 'Ich danke Ihnen.', 'Благодарю Вас.'], ['gehören', 'Wem gehört die Jacke?', 'Чья это куртка?'], ['stehen', 'Der Hut steht dir gut.', 'Шляпа тебе идёт.'], ['fehlen', 'Du fehlst mir.', 'Я по тебе скучаю.'], ['begegnen', 'Ich bin ihr im Park begegnet.', 'Я встретил её в парке.'], ['zuhören', 'Hör mir bitte zu!', 'Послушай меня, пожалуйста!']],
      [['danken', 'Ich danke Ihnen.', 'Thank you.'], ['gehören', 'Wem gehört die Jacke?', 'Whose jacket is this?'], ['stehen', 'Der Hut steht dir gut.', 'The hat suits you.'], ['fehlen', 'Du fehlst mir.', 'I miss you.'], ['begegnen', 'Ich bin ihr im Park begegnet.', 'I ran into her in the park.'], ['zuhören', 'Hör mir bitte zu!', 'Listen to me, please!']])],
    examples: [
      ex('Kannst du [[meinem]] Bruder beim Umzug helfen?', 'Можешь помочь моему брату с переездом?', 'Can you help my brother with the move?'),
      ex('Die Suppe schmeckt [[den Kindern]] nicht.', 'Детям не нравится суп.', 'The children don’t like the soup.'),
      ex('[[Mir]] ist gestern etwas Komisches passiert.', 'Вчера со мной случилось кое-что странное.', 'Something strange happened to me yesterday.'),
      ex('Wir gratulieren [[dir]] zum Geburtstag!', 'Поздравляем тебя с днём рождения!', 'We wish you a happy birthday!'),
      ex('Der Hund folgt [[der Frau]] überallhin.', 'Собака повсюду ходит за женщиной.', 'The dog follows the woman everywhere.')
    ],
    pitfalls: [
      pit('danken, gratulieren — не Akkusativ', 'help, thank, follow are dative', '<span class="wrong">Ich danke Sie.</span> → <span class="right">Ich danke Ihnen.</span> По-русски «благодарю Вас», поэтому хочется Akkusativ.', '<span class="wrong">Ich helfe dich.</span> → <span class="right">Ich helfe dir.</span> <span class="wrong">Folgen Sie mich!</span> → <span class="right">Folgen Sie mir!</span>'),
      pit('gefallen согласуется с вещью', 'gefallen agrees with the thing', '<span class="wrong">Mir gefällt diese Lieder.</span> → <span class="right">Mir gefallen diese Lieder.</span>', '<span class="wrong">Mir gefällt diese Lieder.</span> → <span class="right">Mir gefallen diese Lieder.</span>'),
      pit('fragen, anrufen — Akkusativ', 'fragen, anrufen take the accusative', 'Обратная ловушка: <em>звонить <b>кому</b></em>, но <span class="right">Ich rufe dich an.</span> И <span class="right">Ich frage ihn.</span>', 'Not every “communication” verb is dative: <span class="right">Ich rufe dich an. Ich frage ihn.</span> (accusative)')
    ],
    drills: [
      ch('de-g-dv-1', 'Ich danke ___ für die Einladung.', ['Ihnen', 'Sie', 'Ihr'], 'danken + Dativ.', 'danken + dative.'),
      ch('de-g-dv-2', '___ gehört dieser Regenschirm?', ['Wem', 'Wen', 'Wer'], 'gehören + Dativ → wem?', 'gehören + dative → wem?'),
      gap('de-g-dv-3', 'Die Farbe steht ___ wirklich gut. (du)', 'dir', 'stehen «идти» + Dativ.', 'stehen “to suit” + dative.'),
      ch('de-g-dv-4', 'Mir ___ die neuen Möbel sehr.', ['gefallen', 'gefällt', 'gefalle'], 'Подлежащее die Möbel — множественное число.', 'The subject die Möbel is plural.'),
      ch('de-g-dv-5', 'Ich rufe ___ heute Abend an.', ['dich', 'dir', 'deiner'], 'anrufen + Akkusativ, хотя по-русски «кому».', 'anrufen + accusative.'),
      gap('de-g-dv-6', 'Der Lehrer antwortet ___ Schülerin sofort. (die)', 'der', 'antworten + Dativ: der Schülerin.', 'antworten + dative: der Schülerin.'),
      ch('de-g-dv-7', 'Gestern bin ich ___ alten Freund begegnet.', ['einem', 'einen', 'ein'], 'begegnen (sein) + Dativ.', 'begegnen (with sein) + dative.'),
      ch('de-g-dv-8', 'Was fehlt ___ denn? Sie sehen blass aus.', ['Ihnen', 'Sie', 'Ihren'], 'Was fehlt Ihnen? — «Что с Вами?» (у врача).', 'Was fehlt Ihnen? = “What’s wrong?” (at the doctor’s).'),
      ord('de-g-dv-9', 'Он помогает своей соседке.', 'He helps his neighbour (f).', ['Er', 'hilft', 'seiner', 'Nachbarin.'], 'helfen + Dativ: seiner Nachbarin.', 'helfen + dative: seiner Nachbarin.')
    ]
  });

  /* ---------- B1 · gender & plural ---------- */
  lesson('Gender & plural: rules that really help', {
    id: 'genus_plural', level: 'B1',
    title: b('Род и множественное число: правила, которые правда помогают', 'Gender and plural: rules that really help'),
    summary: b('Окончание слова часто выдаёт род, а род — форму множественного числа.', 'The ending of a noun often gives away its gender, and the gender suggests the plural.'),
    explanation: b(
      '<p>Род учат вместе со словом, но по окончанию его часто можно угадать.</p>' +
      '<ul><li><b>die</b> (почти без исключений): <em>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ei, -enz, -anz, -ur</em>: die Lösung, die Region, die Musik, die Natur. Большинство слов на <b>-e</b> тоже die: die Lampe.</li>' +
      '<li><b>der</b>: <em>-ling, -ismus, -or, -ig, -ich</em>, лица и приборы на <em>-er</em>: der Lehrling, der Motor, der Honig, der Drucker. Ещё дни, месяцы, времена года, стороны света, осадки: der Montag, der Regen.</li>' +
      '<li><b>das</b>: <em>-chen, -lein, -ment, -um, -tum</em>: das Mädchen, das Dokument, das Museum. Инфинитив-существительное: das Essen. Исключения: der Reichtum, der Irrtum.</li></ul>' +
      '<p><b>Сложное слово</b> берёт род последней части: <em>die Haustür</em> (das Haus + <b>die</b> Tür).</p>' +
      '<p><b>Множественное число</b> — чаще всего:</p>' +
      '<ul><li>die … → <b>-(e)n</b>: Lampe<b>n</b>, Lösung<b>en</b>; на -in → <b>-nen</b>: Lehrerin<b>nen</b></li>' +
      '<li>der … → <b>-e</b>, часто с умлаутом: Tisch<b>e</b>, St<b>ü</b>hl<b>e</b></li>' +
      '<li>das … → <b>-er</b> (с умлаутом) или <b>-e</b>: B<b>ü</b>ch<b>er</b>, Jahr<b>e</b></li>' +
      '<li>der / das на <b>-er, -en, -el, -chen</b> → без окончания: die Fenster, die Mädchen</li>' +
      '<li>иностранные слова и слова на гласную → <b>-s</b>: Hotel<b>s</b>, Auto<b>s</b></li></ul>',
      '<p>Learn the article with the noun — but the ending often gives it away.</p>' +
      '<ul><li><b>die</b> (almost no exceptions): <em>-ung, -heit, -keit, -schaft, -ion, -tät, -ik, -ei, -enz, -anz, -ur</em>: die Lösung, die Region, die Musik, die Natur. Most nouns in <b>-e</b> are die too: die Lampe.</li>' +
      '<li><b>der</b>: <em>-ling, -ismus, -or, -ig, -ich</em>, people and devices in <em>-er</em>: der Lehrling, der Motor, der Honig, der Drucker. Also days, months, seasons, compass points, rain and snow: der Montag, der Regen.</li>' +
      '<li><b>das</b>: <em>-chen, -lein, -ment, -um, -tum</em>: das Mädchen, das Dokument, das Museum. Verbs used as nouns: das Essen. Exceptions: der Reichtum, der Irrtum.</li></ul>' +
      '<p>A <b>compound</b> takes the gender of its last part: <em>die Haustür</em> (das Haus + <b>die</b> Tür).</p>' +
      '<p><b>Plural</b>, the most likely forms:</p>' +
      '<ul><li>die … → <b>-(e)n</b>: Lampe<b>n</b>, Lösung<b>en</b>; -in → <b>-nen</b>: Lehrerin<b>nen</b></li>' +
      '<li>der … → <b>-e</b>, often with an umlaut: Tisch<b>e</b>, St<b>ü</b>hl<b>e</b></li>' +
      '<li>das … → <b>-er</b> (with umlaut) or <b>-e</b>: B<b>ü</b>ch<b>er</b>, Jahr<b>e</b></li>' +
      '<li>der / das ending in <b>-er, -en, -el, -chen</b> → no ending: die Fenster, die Mädchen</li>' +
      '<li>foreign words and words ending in a vowel → <b>-s</b>: Hotel<b>s</b>, Auto<b>s</b></li></ul>'),
    tables: [table('Сигналы рода', 'Gender signals', ['Окончание', 'Артикль', 'Примеры'], ['Ending', 'Article', 'Examples'], [0, 1, 2],
      [['-ung, -heit, -keit, -schaft', 'die', 'Wohnung, Freiheit, Möglichkeit, Freundschaft'], ['-ion, -tät, -ik, -ur', 'die', 'Station, Universität, Politik, Kultur'], ['-ling, -ismus, -or', 'der', 'Frühling, Tourismus, Direktor'], ['-chen, -lein', 'das', 'Brötchen, Büchlein'], ['-ment, -um', 'das', 'Instrument, Zentrum']],
      [['-ung, -heit, -keit, -schaft', 'die', 'Wohnung, Freiheit, Möglichkeit, Freundschaft'], ['-ion, -tät, -ik, -ur', 'die', 'Station, Universität, Politik, Kultur'], ['-ling, -ismus, -or', 'der', 'Frühling, Tourismus, Direktor'], ['-chen, -lein', 'das', 'Brötchen, Büchlein'], ['-ment, -um', 'das', 'Instrument, Zentrum']])],
    examples: [
      ex('[[Das]] Mädchen wartet vor der Schule.', 'Девочка ждёт перед школой.', 'The girl is waiting outside the school.'),
      ex('In der Stadt gibt es zwei [[Museen]].', 'В городе два музея.', 'There are two museums in the town.'),
      ex('Meine [[Freundinnen]] kommen aus drei Ländern.', 'Мои подруги из трёх стран.', 'My friends come from three countries.'),
      ex('[[Die]] Haustür ist abgeschlossen.', 'Входная дверь заперта.', 'The front door is locked.'),
      ex('Wir brauchen noch vier [[Stühle]].', 'Нам нужны ещё четыре стула.', 'We need four more chairs.')
    ],
    pitfalls: [
      pit('Русский род не помогает', 'Natural gender can mislead', '«Проблема» — ж. р., но <span class="right">das Problem</span>; «шоколад» — м. р., но <span class="right">die Schokolade</span>.', '<span class="right">das Mädchen</span> is neuter because of -chen, not because of its meaning.'),
      pit('Museum → Museen', 'Museum → Museens? No!', 'Слова на -um меняют окончание: <em>das Museum → die Museen, das Zentrum → die Zentren</em>. Так же и <em>das Album → die Alben</em>.', 'Nouns in -um swap the ending: <em>das Museum → die Museen, das Zentrum → die Zentren, das Album → die Alben</em>.'),
      pit('Dativ мн. ч. + -n', 'Dative plural + -n', '<em>mit den Kinder<b>n</b>, in den Häuser<b>n</b></em> — кроме форм на -n и -s: <em>mit den Autos</em>.', '<em>mit den Kinder<b>n</b>, in den Häuser<b>n</b></em> — except plurals in -n and -s: <em>mit den Autos</em>.')
    ],
    drills: [
      ch('de-g-gp-1', '___ Universität liegt am Stadtrand.', ['Die', 'Der', 'Das'], '-tät → die.', '-tät → die.'),
      ch('de-g-gp-2', '___ Brötchen ist noch warm.', ['Das', 'Der', 'Die'], '-chen → das (здесь ед. число: ist).', '-chen → das (singular here: ist).'),
      ch('de-g-gp-3', '___ Schmetterling sitzt auf der Blume.', ['Der', 'Die', 'Das'], '-ling → der.', '-ling → der.'),
      ch('de-g-gp-4', 'Welcher Artikel? ___ Tischlampe', ['die', 'der', 'das'], 'Род по последней части: die Lampe.', 'Gender of the last part: die Lampe.'),
      gap('de-g-gp-5', 'Plural: das Buch — die ___', 'Bücher', 'das → -er с умлаутом.', 'das → -er with umlaut.'),
      gap('de-g-gp-6', 'Plural: die Kollegin — die ___', 'Kolleginnen', '-in → -innen.', '-in → -innen.'),
      gap('de-g-gp-7', 'Plural: das Fenster — die ___', 'Fenster', '-er у der / das → без окончания.', 'der / das nouns in -er → no ending.'),
      ch('de-g-gp-8', 'Wir haben mit ___ gesprochen.', ['den Nachbarn', 'den Nachbar', 'die Nachbarn'], 'mit + Dativ, мн. число: den Nachbarn.', 'mit + dative plural: den Nachbarn.'),
      ch('de-g-gp-9', 'Plural von „das Zentrum“:', ['die Zentren', 'die Zentrums', 'die Zentrümer'], '-um → -en.', '-um → -en.')
    ]
  });

  /* ---------- B2 · separable or not ---------- */
  lesson('Separable or not: umfahren, übersetzen, wiederholen', {
    id: 'praefix_doppel', level: 'B2',
    title: b('Отделяется или нет: durch-, über-, um-, unter-, wieder-', 'Separable or not: durch-, über-, um-, unter-, wieder-'),
    summary: b('Одни и те же приставки бывают ударными (отделяются) и безударными (не отделяются), и смысл меняется: umfahren ↔ umfahren.', 'The same prefixes can be stressed (separable) or unstressed (inseparable), and the meaning changes: umfahren ↔ umfahren.'),
    explanation: b(
      '<p>Приставки <b>durch-, über-, um-, unter-, wieder-, voll-</b> ведут себя по-разному. Правило слышно ухом:</p>' +
      '<ul><li><b>Ударение на приставке</b> → <b>отделяется</b>, ge- внутри, zu внутри: <em>ÚMziehen: Wir ziehen <b>um</b>. — um<b>ge</b>zogen — um<b>zu</b>ziehen.</em></li>' +
      '<li><b>Ударение на корне</b> → <b>не отделяется</b>, без ge-, zu перед глаголом: <em>überSÉTzen: Ich übersetze den Text. — übersetzt — <b>zu</b> übersetzen.</em></li></ul>' +
      '<p>Смысл часто подсказывает: <b>отделяемые</b> — конкретное, пространственное («прямой» смысл), <b>неотделяемые</b> — переносное:</p>' +
      '<ul><li><em>Er holt den Ball <b>wieder</b>.</em> (принесёт обратно) ↔ <em>Er <b>wiederholt</b> den Satz.</em> (повторяет)</li>' +
      '<li><em>Die Fähre setzt uns <b>über</b>.</em> (перевозит) ↔ <em>Sie <b>übersetzt</b> das Buch.</em> (переводит)</li>' +
      '<li><em>Er fährt das Schild <b>um</b>.</em> (сбивает) ↔ <em>Er <b>umfährt</b> die Baustelle.</em> (объезжает)</li></ul>' +
      '<p>Почти всегда неотделяемы: <em>überraschen, überzeugen, unterschreiben, unterstützen, unterrichten, umarmen, wiederholen, überweisen</em>.</p>',
      '<p>The prefixes <b>durch-, über-, um-, unter-, wieder-, voll-</b> behave in two ways, and you can hear which:</p>' +
      '<ul><li><b>Stress on the prefix</b> → <b>separable</b>, ge- and zu go inside: <em>ÚMziehen: Wir ziehen <b>um</b>. — um<b>ge</b>zogen — um<b>zu</b>ziehen.</em></li>' +
      '<li><b>Stress on the stem</b> → <b>inseparable</b>, no ge-, zu in front: <em>überSÉTzen: Ich übersetze den Text. — übersetzt — <b>zu</b> übersetzen.</em></li></ul>' +
      '<p>The meaning often helps: <b>separable</b> verbs tend to be literal and spatial, <b>inseparable</b> ones figurative:</p>' +
      '<ul><li><em>Er holt den Ball <b>wieder</b>.</em> (fetches it back) ↔ <em>Er <b>wiederholt</b> den Satz.</em> (repeats)</li>' +
      '<li><em>Die Fähre setzt uns <b>über</b>.</em> (ferries across) ↔ <em>Sie <b>übersetzt</b> das Buch.</em> (translates)</li>' +
      '<li><em>Er fährt das Schild <b>um</b>.</em> (knocks it over) ↔ <em>Er <b>umfährt</b> die Baustelle.</em> (drives around it)</li></ul>' +
      '<p>Almost always inseparable: <em>überraschen, überzeugen, unterschreiben, unterstützen, unterrichten, umarmen, wiederholen, überweisen</em>.</p>'),
    tables: [table('Одно написание — два глагола', 'One spelling, two verbs', ['Глагол', 'Отделяемый', 'Неотделяемый'], ['Verb', 'Separable', 'Inseparable'], [0],
      [['umfahren', 'сбить (fährt … um, umgefahren)', 'объехать (umfährt, umfahren)'], ['übersetzen', 'переправить (setzt … über, übergesetzt)', 'перевести (übersetzt)'], ['wiederholen', 'принести обратно (holt … wieder)', 'повторить (wiederholt)'], ['umstellen', 'переставить (stellt … um)', 'окружить (umstellt)'], ['unterstellen', 'поставить под крышу (stellt … unter)', 'приписать дурное (unterstellt)']],
      [['umfahren', 'knock over (fährt … um, umgefahren)', 'drive around (umfährt, umfahren)'], ['übersetzen', 'ferry across (setzt … über, übergesetzt)', 'translate (übersetzt)'], ['wiederholen', 'fetch back (holt … wieder)', 'repeat (wiederholt)'], ['umstellen', 'rearrange (stellt … um)', 'surround (umstellt)'], ['unterstellen', 'put under cover (stellt … unter)', 'insinuate (unterstellt)']])],
    examples: [
      ex('Wir sind letzten Monat [[umgezogen]].', 'В прошлом месяце мы переехали.', 'We moved house last month.'),
      ex('Hast du das Formular schon [[unterschrieben]]?', 'Ты уже подписал бланк?', 'Have you signed the form yet?'),
      ex('Können Sie das bitte [[wiederholen]]?', 'Не могли бы Вы это повторить?', 'Could you repeat that, please?'),
      ex('Er [[umfuhr]] den Stau über die Landstraße.', 'Он объехал пробку по обычному шоссе.', 'He avoided the traffic jam by taking the country road.'),
      ex('Das Geld wurde gestern [[überwiesen]].', 'Деньги перевели вчера.', 'The money was transferred yesterday.')
    ],
    pitfalls: [
      pit('Без ge- у неотделяемых', 'No ge- with inseparable verbs', '<span class="wrong">Ich habe den Text übergesetzt.</span> → <span class="right">übersetzt</span>. (<em>übergesetzt</em> — «переправил на другой берег».)', '<span class="wrong">Ich habe den Text übergesetzt.</span> → <span class="right">übersetzt</span>. (<em>übergesetzt</em> = ferried across.)'),
      pit('zu внутри или снаружи', 'zu inside or outside', '<span class="right">Es ist schwer, um<b>zu</b>ziehen.</span> Но: <span class="right">Vergiss nicht <b>zu</b> unterschreiben.</span>', '<span class="right">Es ist schwer, um<b>zu</b>ziehen.</span> But: <span class="right">Vergiss nicht <b>zu</b> unterschreiben.</span>')
    ],
    drills: [
      ch('de-g-pd-1', 'Sie hat den Vertrag noch nicht ___.', ['unterschrieben', 'untergeschrieben', 'geunterschrieben'], 'unterschreiben неотделяемый → без ge-.', 'unterschreiben is inseparable → no ge-.'),
      ch('de-g-pd-2', 'Nächste Woche ___.', ['ziehen wir um', 'umziehen wir', 'ziehen um wir'], 'umziehen (переехать) отделяемый.', 'umziehen (to move house) is separable.'),
      gap('de-g-pd-3', 'Das Buch wurde in zwanzig Sprachen ___. (übersetzen)', 'übersetzt', '«Перевести» — неотделяемый: übersetzt.', '“Translate” is inseparable: übersetzt.'),
      ch('de-g-pd-4', 'Der LKW hat ein Verkehrsschild ___, jetzt liegt es auf der Straße.', ['umgefahren', 'umfahren', 'umgefuhren'], '«Сбил» — отделяемый: umgefahren.', '“Knocked over” is separable: umgefahren.'),
      ch('de-g-pd-5', 'Vergiss nicht, die Rechnung ___.', ['zu überweisen', 'überzuweisen', 'zu überwiesen'], 'überweisen неотделяемый → zu перед глаголом.', 'überweisen is inseparable → zu in front.'),
      ch('de-g-pd-6', 'Wir haben vor, im Herbst ___.', ['umzuziehen', 'zu umziehen', 'umziehen zu'], 'umziehen отделяемый → zu внутри.', 'umziehen is separable → zu inside.'),
      gap('de-g-pd-7', 'Der Lehrer hat die Regel dreimal ___. (wiederholen = noch einmal sagen)', 'wiederholt', '«Повторить» — неотделяемый, без ge-.', '“Repeat” is inseparable, no ge-.'),
      ch('de-g-pd-8', 'Betonung: „die Baustelle umfahren“ (= außen herum)', ['umFAHren', 'UMfahren', 'umfahREN'], 'Неотделяемый → ударение на корне.', 'Inseparable → stress on the stem.')
    ]
  });

  /* ---------- B2 · double infinitive ---------- */
  lesson('Double infinitive: hat arbeiten müssen', {
    id: 'doppelinfinitiv', level: 'B2',
    title: b('Двойной инфинитив: hat arbeiten müssen', 'The double infinitive: hat arbeiten müssen'),
    summary: b('В Perfekt модальные глаголы, lassen, sehen и hören стоят в инфинитиве вместо Partizip II: Ich habe warten müssen.', 'In the Perfekt, modals, lassen, sehen and hören appear as an infinitive instead of a Partizip II: Ich habe warten müssen.'),
    explanation: b(
      '<p>Если модальный глагол (или <em>lassen, sehen, hören, brauchen</em>) стоит в Perfekt <b>вместе с другим инфинитивом</b>, вместо Partizip II берут <b>инфинитив</b>. В конце оказываются два инфинитива — отсюда название:</p>' +
      '<ul><li><em>Ich <b>habe</b> gestern lange <b>arbeiten müssen</b>.</em> (не gemusst)</li><li><em>Wir <b>haben</b> das Auto <b>reparieren lassen</b>.</em></li><li><em>Ich <b>habe</b> ihn <b>kommen sehen</b>.</em></li></ul>' +
      '<p>Вспомогательный глагол <b>всегда haben</b>, даже с глаголами движения: <em>Er <b>hat</b> früher gehen müssen.</em></p>' +
      '<p>Без второго глагола — обычное причастие: <em>Das habe ich nicht <b>gewollt</b>. Er hat Deutsch <b>gekonnt</b>.</em></p>' +
      '<p><b>В придаточном</b> исключение из правила «глагол в конец»: <em>haben</em> стоит <b>перед</b> двумя инфинитивами: <em>…, weil ich lange <b>habe arbeiten müssen</b>.</em></p>' +
      '<p>В устной речи и письмах чаще берут Präteritum: <em>Ich <b>musste</b> lange arbeiten.</em> А вот в Konjunktiv II прошедшего без двойного инфинитива не обойтись: <em>Du <b>hättest anrufen sollen</b>.</em></p>',
      '<p>When a modal verb (or <em>lassen, sehen, hören, brauchen</em>) is used in the Perfekt <b>together with another infinitive</b>, it appears as an <b>infinitive</b> instead of a Partizip II. Two infinitives end up at the end:</p>' +
      '<ul><li><em>Ich <b>habe</b> gestern lange <b>arbeiten müssen</b>.</em> (not gemusst)</li><li><em>Wir <b>haben</b> das Auto <b>reparieren lassen</b>.</em></li><li><em>Ich <b>habe</b> ihn <b>kommen sehen</b>.</em></li></ul>' +
      '<p>The auxiliary is <b>always haben</b>, even with verbs of motion: <em>Er <b>hat</b> früher gehen müssen.</em></p>' +
      '<p>Without a second verb you use the normal participle: <em>Das habe ich nicht <b>gewollt</b>. Er hat Deutsch <b>gekonnt</b>.</em></p>' +
      '<p><b>In a subordinate clause</b> there is an exception to “verb at the end”: <em>haben</em> goes <b>before</b> the two infinitives: <em>…, weil ich lange <b>habe arbeiten müssen</b>.</em></p>' +
      '<p>In everyday German the Präteritum is more common: <em>Ich <b>musste</b> lange arbeiten.</em> But the past Konjunktiv II needs the double infinitive: <em>Du <b>hättest anrufen sollen</b>.</em> (You should have called.)</p>'),
    tables: [table('Три варианта', 'Three versions', ['Форма', 'Пример'], ['Form', 'Example'], [1],
      [['Präteritum (обычно)', 'Ich musste lange warten.'], ['Perfekt', 'Ich habe lange warten müssen.'], ['придаточное', '…, dass ich lange habe warten müssen.'], ['Konjunktiv II', 'Ich hätte nicht so lange warten sollen.'], ['без второго глагола', 'Das habe ich nicht gewollt.']],
      [['Präteritum (usual)', 'Ich musste lange warten.'], ['Perfekt', 'Ich habe lange warten müssen.'], ['subordinate clause', '…, dass ich lange habe warten müssen.'], ['Konjunktiv II', 'Ich hätte nicht so lange warten sollen.'], ['no second verb', 'Das habe ich nicht gewollt.']])],
    examples: [
      ex('Sie [[hat]] den Termin nicht [[verschieben können]].', 'Она не смогла перенести встречу.', 'She wasn’t able to postpone the appointment.'),
      ex('Wir [[haben]] die Heizung [[reparieren lassen]].', 'Нам починили отопление.', 'We had the heating repaired.'),
      ex('Ich [[habe]] dich gar nicht [[hereinkommen hören]].', 'Я даже не слышал, как ты вошёл.', 'I didn’t even hear you come in.'),
      ex('Du [[hättest]] mir das früher [[sagen müssen]].', 'Ты должен был сказать мне это раньше.', 'You should have told me that earlier.'),
      ex('Ich weiß nicht, warum er so früh [[hat gehen müssen]].', 'Я не знаю, почему ему пришлось так рано уйти.', 'I don’t know why he had to leave so early.')
    ],
    pitfalls: [
      pit('Не gemusst, если есть второй глагол', 'Not gemusst with a second verb', '<span class="wrong">Ich habe arbeiten gemusst.</span> → <span class="right">Ich habe arbeiten müssen.</span>', '<span class="wrong">Ich habe arbeiten gemusst.</span> → <span class="right">Ich habe arbeiten müssen.</span>'),
      pit('haben, а не sein', 'haben, not sein', '<span class="wrong">Er ist gehen müssen.</span> → <span class="right">Er hat gehen müssen.</span>', '<span class="wrong">Er ist gehen müssen.</span> → <span class="right">Er hat gehen müssen.</span>'),
      pit('Порядок в придаточном', 'Order in the subordinate clause', '<span class="wrong">…, weil ich arbeiten müssen habe.</span> → <span class="right">…, weil ich habe arbeiten müssen.</span>', '<span class="wrong">…, weil ich arbeiten müssen habe.</span> → <span class="right">…, weil ich habe arbeiten müssen.</span>')
    ],
    drills: [
      ch('de-g-di-1', 'Wir haben gestern zwei Stunden ___.', ['warten müssen', 'warten gemusst', 'müssen warten'], 'Perfekt модального с инфинитивом → два инфинитива.', 'Perfekt of a modal with an infinitive → two infinitives.'),
      ch('de-g-di-2', 'Er ___ leider früher gehen müssen.', ['hat', 'ist', 'war'], 'Вспомогательный — haben.', 'The auxiliary is haben.'),
      gap('de-g-di-3', 'Ich habe mir die Haare schneiden ___. (lassen)', 'lassen', 'lassen + инфинитив → lassen, не gelassen.', 'lassen + infinitive → lassen, not gelassen.'),
      ch('de-g-di-4', 'Das habe ich wirklich nicht ___!', ['gewollt', 'wollen', 'gewollen'], 'Второго глагола нет → обычное причастие.', 'No second verb → the normal participle.'),
      ch('de-g-di-5', 'Es tut mir leid, dass du so lange ___.', ['hast warten müssen', 'warten müssen hast', 'warten gemusst hast'], 'В придаточном haben перед двумя инфинитивами.', 'In a subordinate clause haben precedes the two infinitives.'),
      gap('de-g-di-6', 'Du hättest mich anrufen ___! (sollen)', 'sollen', 'hättest … anrufen sollen — упрёк.', 'hättest … anrufen sollen — a reproach.'),
      ch('de-g-di-7', 'Ich habe sie noch nie so laut ___.', ['lachen hören', 'lachen gehört haben', 'gelacht hören'], 'hören + инфинитив → lachen hören.', 'hören + infinitive → lachen hören.'),
      ord('de-g-di-8', 'Нам пришлось продать машину.', 'We had to sell the car.', ['Wir', 'haben', 'das Auto', 'verkaufen', 'müssen.'], 'haben на втором месте, два инфинитива в конце.', 'haben in position 2, two infinitives at the end.')
    ]
  });

  /* ---------- C1 · was auch immer ---------- */
  lesson('was auch immer, so … auch: “no matter what / how”', {
    id: 'auch_immer', level: 'C1',
    title: b('Что бы ни, как бы ни: was auch immer, so … auch', 'Whatever, however: was auch immer, so … auch'),
    summary: b('Was auch (immer) passiert, … / So klug er auch ist, … — уступка «что бы ни», «каким бы ни».', 'Was auch (immer) passiert, … / So klug er auch ist, … — concession: “whatever”, “however clever”.'),
    explanation: b(
      '<p>Русское «что бы ни…, как бы ни…» передаётся придаточным с <b>auch</b> (часто + <b>immer</b>) и глаголом в конце:</p>' +
      '<ul><li><b>W-слово + auch (immer)</b>: <em><b>Was</b> du <b>auch</b> sagst, er glaubt dir nicht.</em> · <em><b>Wo auch immer</b> sie wohnt, sie findet Freunde.</em></li>' +
      '<li><b>so / wie + прилагательное + auch</b>: <em><b>So</b> müde ich <b>auch</b> war, ich konnte nicht schlafen.</em> — «Как бы я ни устал…»</li>' +
      '<li><b>egal / ganz gleich + W-слово</b> (разговорнее): <em><b>Egal, was</b> passiert, ich bin für dich da.</em></li></ul>' +
      '<p><b>Порядок слов в главном:</b> после таких придаточных главное предложение обычно <b>не переставляют</b> — подлежащее остаётся на первом месте: <em>Was auch passiert, <b>ich bleibe</b> hier.</em> Мысль понимается как отдельная: «неважно что».</p>' +
      '<p>Для пожелательной или торжественной уступки используют <b>mögen</b>: <em>Was auch immer kommen <b>mag</b>, wir sind bereit.</em></p>',
      '<p>English “whatever / wherever / however + adjective” becomes a clause with <b>auch</b> (often + <b>immer</b>) and the verb at the end:</p>' +
      '<ul><li><b>w-word + auch (immer)</b>: <em><b>Was</b> du <b>auch</b> sagst, er glaubt dir nicht.</em> · <em><b>Wo auch immer</b> sie wohnt, sie findet Freunde.</em></li>' +
      '<li><b>so / wie + adjective + auch</b>: <em><b>So</b> müde ich <b>auch</b> war, ich konnte nicht schlafen.</em> — However tired I was …</li>' +
      '<li><b>egal / ganz gleich + w-word</b> (more colloquial): <em><b>Egal, was</b> passiert, ich bin für dich da.</em> — No matter what happens …</li></ul>' +
      '<p><b>Main clause word order:</b> after these clauses the main clause usually has <b>no inversion</b>; the subject stays first: <em>Was auch passiert, <b>ich bleibe</b> hier.</em> The concession counts as a separate thought.</p>' +
      '<p>For a solemn tone add <b>mögen</b>: <em>Was auch immer kommen <b>mag</b>, wir sind bereit.</em> (Come what may …)</p>'),
    tables: [table('Модели', 'Patterns', ['Модель', 'Пример', 'Перевод'], ['Pattern', 'Example', 'Meaning'], [0, 1],
      [['was … auch', 'Was er auch versucht, es klappt nicht.', 'что бы он ни пробовал'], ['wer auch immer', 'Wer auch immer anruft, ich bin nicht da.', 'кто бы ни звонил'], ['so + Adj. … auch', 'So schön es auch klingt, es ist falsch.', 'как бы красиво ни звучало'], ['egal, ob', 'Egal, ob es regnet, wir gehen raus.', 'неважно, идёт дождь или нет'], ['wie dem auch sei', 'Wie dem auch sei, wir müssen los.', 'как бы то ни было']],
      [['was … auch', 'Was er auch versucht, es klappt nicht.', 'whatever he tries'], ['wer auch immer', 'Wer auch immer anruft, ich bin nicht da.', 'whoever calls'], ['so + adj. … auch', 'So schön es auch klingt, es ist falsch.', 'however nice it sounds'], ['egal, ob', 'Egal, ob es regnet, wir gehen raus.', 'no matter whether it rains'], ['wie dem auch sei', 'Wie dem auch sei, wir müssen los.', 'be that as it may']])],
    examples: [
      ex('[[Was auch immer]] du entscheidest, ich unterstütze dich.', 'Что бы ты ни решил, я тебя поддержу.', 'Whatever you decide, I’ll support you.'),
      ex('[[So]] teuer das Gerät [[auch]] war, es hielt nur ein Jahr.', 'Каким бы дорогим ни был прибор, он прослужил всего год.', 'Expensive as the device was, it lasted only a year.'),
      ex('[[Wo]] man [[auch]] hinsieht, überall wird gebaut.', 'Куда ни посмотри, везде стройка.', 'Wherever you look, there’s building work going on.'),
      ex('[[Egal, wie]] spät es wird, ruf mich bitte an.', 'Как бы поздно ни было, позвони мне, пожалуйста.', 'No matter how late it gets, please call me.')
    ],
    pitfalls: [
      pit('Без отрицания', 'No negation', 'В русском есть «ни», в немецком отрицания нет: <span class="wrong">Was du auch nicht sagst …</span> → <span class="right">Was du auch sagst …</span>', '<em>auch</em> does the job on its own; don’t add <em>nicht</em>.'),
      pit('Главное без инверсии', 'No inversion in the main clause', '<span class="wrong">Was auch passiert, bleibe ich hier.</span> → <span class="right">Was auch passiert, ich bleibe hier.</span>', '<span class="wrong">Was auch passiert, bleibe ich hier.</span> → <span class="right">Was auch passiert, ich bleibe hier.</span>')
    ],
    drills: [
      ch('de-g-ai-1', '___ auch immer das getan hat, er muss die Verantwortung übernehmen.', ['Wer', 'Was', 'Wem'], 'Подлежащее-человек → wer auch immer.', 'Person as subject → wer auch immer.'),
      ch('de-g-ai-2', '___ sehr ich mich auch bemühe, ich verstehe es nicht.', ['So', 'Als', 'Zu'], 'so + наречие … auch.', 'so + adverb … auch.'),
      gap('de-g-ai-3', 'Was du ___ sagst, sie hört nicht zu.', 'auch', 'was … auch = «что бы ни».', 'was … auch = “whatever”.', ['auch immer']),
      ch('de-g-ai-4', 'Was auch passiert, ___', ['wir halten zusammen.', 'halten wir zusammen.', 'zusammen wir halten.'], 'После уступки с auch главное без инверсии.', 'No inversion after a concession with auch.'),
      ch('de-g-ai-5', '___, wie viel es kostet, ich will dabei sein.', ['Egal', 'Trotz', 'Obwohl'], 'egal + W-слово — «неважно сколько».', 'egal + w-word = “no matter”.'),
      gap('de-g-ai-6', 'Was auch immer kommen ___, wir geben nicht auf. (mögen)', 'mag', 'mögen для торжественной уступки.', 'mögen gives a solemn concession.', ['möge']),
      ord('de-g-ai-7', 'Как бы он ни устал, он помогает всегда.', 'However tired he is, he always helps.', ['So müde', 'er', 'auch', 'ist,', 'er', 'hilft', 'immer.'], 'so + прилагательное + подлежащее + auch + глагол.', 'so + adjective + subject + auch + verb.'),
      ch('de-g-ai-8', '„Wie dem auch sei“ bedeutet:', ['als Überleitung: jedenfalls', 'so ist es richtig', 'das ist mir neu'], 'Устойчивая формула «как бы то ни было».', 'A fixed phrase: “be that as it may”.')
    ]
  });

  /* ---------- C1 · drohen / pflegen / scheinen zu ---------- */
  lesson('Modality verbs: scheinen, drohen, pflegen, wissen + zu', {
    id: 'modalitaetsverben', level: 'C1',
    title: b('Модальность с zu: scheinen, drohen, pflegen, wissen, versprechen, vermögen', 'Modality with zu: scheinen, drohen, pflegen, wissen, versprechen, vermögen'),
    summary: b('Das Haus droht einzustürzen («грозит обрушиться»), Er pflegt früh aufzustehen («имеет обыкновение»), Sie weiß sich zu helfen («умеет»).', 'Das Haus droht einzustürzen (“is in danger of collapsing”), Er pflegt früh aufzustehen (“tends to”), Sie weiß sich zu helfen (“knows how to”).'),
    explanation: b(
      '<p>Некоторые глаголы вместе с <b>zu + Infinitiv</b> теряют своё обычное значение и ведут себя почти как модальные:</p>' +
      '<ul><li><b>scheinen zu</b> — «кажется, похоже»: <em>Er <b>scheint</b> krank <b>zu sein</b>.</em></li>' +
      '<li><b>drohen zu</b> — «грозит (случиться плохое)», без угрожающего человека: <em>Die Lage <b>droht</b> zu eskalieren.</em></li>' +
      '<li><b>versprechen zu</b> — «обещает быть (хорошим)»: <em>Der Abend <b>verspricht</b> interessant zu werden.</em></li>' +
      '<li><b>pflegen zu</b> — «иметь обыкновение» (книжно): <em>Sie <b>pflegte</b> sonntags lange zu schlafen.</em></li>' +
      '<li><b>wissen zu</b> — «уметь»: <em>Er <b>weiß</b> mit Kindern umzugehen.</em></li>' +
      '<li><b>vermögen zu</b> — «быть в состоянии» (высокий стиль): <em>Niemand <b>vermochte</b> ihn zu trösten.</em></li></ul>' +
      '<p><b>Запятой нет</b>, и группа не выносится за рамку: в придаточном всё стоит вместе: <em>…, weil das Dach einzustürzen <b>droht</b>.</em></p>' +
      '<p>Если глагол стоит в обычном значении, это самостоятельная инфинитивная группа с запятой: <em>Er drohte, die Polizei zu rufen.</em> (он угрожал) ↔ <em>Es droht zu regnen.</em> (собирается дождь)</p>',
      '<p>With <b>zu + infinitive</b> some verbs lose their usual meaning and act almost like modals:</p>' +
      '<ul><li><b>scheinen zu</b> — seem to: <em>Er <b>scheint</b> krank <b>zu sein</b>.</em></li>' +
      '<li><b>drohen zu</b> — be in danger of (nobody is making a threat): <em>Die Lage <b>droht</b> zu eskalieren.</em></li>' +
      '<li><b>versprechen zu</b> — promise to be (something good): <em>Der Abend <b>verspricht</b> interessant zu werden.</em></li>' +
      '<li><b>pflegen zu</b> — be in the habit of (formal): <em>Sie <b>pflegte</b> sonntags lange zu schlafen.</em></li>' +
      '<li><b>wissen zu</b> — know how to: <em>Er <b>weiß</b> mit Kindern umzugehen.</em></li>' +
      '<li><b>vermögen zu</b> — be able to (elevated): <em>Niemand <b>vermochte</b> ihn zu trösten.</em></li></ul>' +
      '<p>There is <b>no comma</b>, and in a subordinate clause everything stays together: <em>…, weil das Dach einzustürzen <b>droht</b>.</em></p>' +
      '<p>In its ordinary meaning the verb takes a separate infinitive clause with a comma: <em>Er drohte, die Polizei zu rufen.</em> (he threatened) ↔ <em>Es droht zu regnen.</em> (it looks like rain)</p>'),
    tables: [table('Обычное и модальное значение', 'Ordinary vs modal meaning', ['Глагол', 'обычное', 'модальное с zu'], ['Verb', 'ordinary', 'modal with zu'], [0],
      [['drohen', 'угрожать кому-то', 'грозить случиться'], ['versprechen', 'обещать', 'обещать быть, подавать надежды'], ['pflegen', 'ухаживать', 'иметь обыкновение'], ['wissen', 'знать', 'уметь'], ['scheinen', 'светить', 'казаться']],
      [['drohen', 'threaten someone', 'be in danger of'], ['versprechen', 'promise', 'look likely to be'], ['pflegen', 'look after', 'be in the habit of'], ['wissen', 'know', 'know how to'], ['scheinen', 'shine', 'seem']])],
    examples: [
      ex('Der alte Turm [[droht einzustürzen]].', 'Старая башня вот-вот обрушится.', 'The old tower is in danger of collapsing.'),
      ex('Mein Großvater [[pflegte]] nach dem Essen eine Stunde [[zu ruhen]].', 'Мой дедушка имел обыкновение после еды час отдыхать.', 'My grandfather used to rest for an hour after lunch.'),
      ex('Sie [[scheint]] mit dem Ergebnis zufrieden [[zu sein]].', 'Похоже, она довольна результатом.', 'She seems to be happy with the result.'),
      ex('Er [[weiß]] sich in jeder Situation [[zu helfen]].', 'Он умеет выкрутиться в любой ситуации.', 'He knows how to cope in any situation.'),
      ex('Das Spiel [[verspricht]] spannend [[zu werden]].', 'Матч обещает быть захватывающим.', 'The match promises to be exciting.')
    ],
    pitfalls: [
      pit('Запятая меняет смысл', 'The comma changes the meaning', '<em>Er droht, zu gehen.</em> — «Он угрожает уйти». <em>Das Eis droht zu schmelzen.</em> — «Лёд вот-вот растает».', '<em>Er droht, zu gehen.</em> = He threatens to leave. <em>Das Eis droht zu schmelzen.</em> = The ice is about to melt.'),
      pit('Perfekt почти не употребляется', 'Hardly any Perfekt', 'В модальном значении берут Präteritum: <span class="right">Das Projekt drohte zu scheitern.</span> (не <span class="wrong">hat gedroht zu scheitern</span>)', 'In the modal meaning use the Präteritum: <span class="right">Das Projekt drohte zu scheitern.</span> (not <span class="wrong">hat gedroht zu scheitern</span>)')
    ],
    drills: [
      ch('de-g-mv-1', 'Die Firma steht schlecht da; sie ___ pleitezugehen.', ['droht', 'pflegt', 'weiß'], 'Плохое событие, которое может случиться → drohen.', 'Something bad may happen → drohen.'),
      ch('de-g-mv-2', 'Meine Tante ___ jeden Morgen um fünf aufzustehen.', ['pflegt', 'droht', 'vermag'], 'Привычка → pflegen zu.', 'A habit → pflegen zu.'),
      gap('de-g-mv-3', 'Niemand antwortet. Sie ___ nicht zu Hause zu sein. (scheinen, 3. Sg. Präsens)', 'scheint', 'scheinen zu — «похоже».', 'scheinen zu = seem to.'),
      ch('de-g-mv-4', 'Sie ist eine gute Lehrerin und ___ ihre Schüler zu motivieren.', ['weiß', 'droht', 'scheinen'], 'wissen zu = уметь.', 'wissen zu = know how to.'),
      ch('de-g-mv-5', 'In welchem Satz droht wirklich jemand?', ['Er droht, seinen Anwalt einzuschalten.', 'Der Damm droht zu brechen.', 'Es droht zu regnen.'], 'Человек + запятая → буквальная угроза.', 'A person + comma → a literal threat.'),
      ch('de-g-mv-6', 'Wir müssen handeln, weil die Lage ___.', ['zu eskalieren droht', 'droht zu eskalieren', 'zu droht eskalieren'], 'В придаточном спрягаемый глагол в конце.', 'In a subordinate clause the finite verb is last.'),
      gap('de-g-mv-7', 'Das Wochenende ___ sonnig zu werden. (versprechen, 3. Sg. Präsens)', 'verspricht', 'versprechen zu — хорошие перспективы.', 'versprechen zu — a good prospect.'),
      ch('de-g-mv-8', '„Er vermochte nicht zu antworten“ heißt:', ['Er konnte nicht antworten.', 'Er wollte nicht antworten.', 'Er durfte nicht antworten.'], 'vermögen zu = können (высокий стиль).', 'vermögen zu = können (elevated style).')
    ]
  });

  /* ---------- extra practice for shorter lessons ---------- */
  function practice(topic, list) {
    list.forEach(function (d) { GT.registerDrill(d, 'grammar', topic); pack.grammar[topic].drills.push(d); });
  }
  practice('konnektoren', [
    ch('de-g-konnektoren-p2', 'Er spricht ___ Englisch ___ Spanisch, nur Deutsch.', ['weder … noch', 'sowohl … als auch', 'entweder … oder'], '«ни … ни» → weder … noch.', '“neither … nor” → weder … noch.'),
    gap('de-g-konnektoren-p3', 'Je mehr ich lese, ___ besser verstehe ich den Text.', 'desto', 'je … desto (или umso).', 'je … desto (or umso).', ['umso']),
    ch('de-g-konnektoren-p4', 'Die Wohnung ist zwar klein, ___ sehr gemütlich.', ['aber', 'sondern', 'noch'], 'zwar … aber.', 'zwar … aber.'),
    ord('de-g-konnektoren-p5', 'Она говорит не только по-немецки, но и по-итальянски.', 'She speaks not only German but also Italian.', ['Sie', 'spricht', 'nicht nur', 'Deutsch,', 'sondern', 'auch', 'Italienisch.'], 'nicht nur …, sondern auch.', 'nicht nur …, sondern auch.')
  ]);
  practice('temporal', [
    ch('de-g-temporal-p2', '___ ich koche, deckt mein Sohn gleichzeitig den Tisch.', ['Während', 'Nachdem', 'Bevor'], 'Одновременность → während.', 'At the same time → während.'),
    ch('de-g-temporal-p3', '___ du losfährst, solltest du tanken.', ['Bevor', 'Nachdem', 'Seit'], 'Сначала заправиться → bevor.', 'Refuel first → bevor.'),
    gap('de-g-temporal-p4', 'Nachdem sie angekommen ___, rief sie uns an. (sein)', 'war', 'Предшествование в прошлом → Plusquamperfekt.', 'Earlier past → Plusquamperfekt.'),
    ch('de-g-temporal-p5', 'Seitdem er in Rente ist, ___ er viel.', ['reist', 'ist … gereist', 'reiste'], 'seitdem + продолжается сейчас → Präsens.', 'seitdem + still going on → present tense.')
  ]);
  practice('zeit-seit-vor', [
    ch('de-g-zeit-p2', 'Der Kurs hat ___ einer Stunde angefangen.', ['vor', 'seit', 'für'], 'Момент начала в прошлом → vor.', 'A point in the past → vor.'),
    ch('de-g-zeit-p3', 'Ich warte schon ___ zwanzig Minuten!', ['seit', 'vor', 'in'], 'Ждёт до сих пор → seit.', 'Still waiting → seit.'),
    ch('de-g-zeit-p4', '___ wann kennt ihr euch?', ['Seit', 'Vor', 'Ab'], '«С каких пор» → seit wann.', '“Since when” → seit wann.'),
    ch('de-g-zeit-p5', '— Wann beginnt der Film? — ___ zehn Minuten.', ['In', 'Vor', 'Seit'], '«Через» → in + Dativ.', '“in ten minutes” → in + dative.')
  ]);
  practice('ob-oder-wann', [
    ch('de-g-obwann-p2', 'Frag bitte, ___ das Restaurant sonntags geöffnet hat.', ['ob', 'wenn', 'dass'], 'Вопрос «да / нет» → ob.', 'A yes/no question → ob.'),
    ch('de-g-obwann-p3', '___ du Hilfe brauchst, sag Bescheid.', ['Wenn', 'Ob', 'Wann'], 'Условие → wenn.', 'A condition → wenn.'),
    gap('de-g-obwann-p4', 'Ich habe vergessen, ___ der Termin ist. (Uhrzeit)', 'wann', 'Вопрос о времени → wann.', 'A question about time → wann.', ['um wie viel Uhr']),
    ord('de-g-obwann-p5', 'Ты не знаешь, она уже дома?', 'Do you know if she’s home yet?', ['Weißt du,', 'ob', 'sie', 'schon', 'zu Hause', 'ist?'], 'ob + глагол в конце.', 'ob + verb at the end.')
  ]);
  practice('vorvergangenheit', [
    ch('de-g-vorv-p2', 'Ich war müde, weil ich schlecht ___.', ['geschlafen hatte', 'schlafen hatte', 'geschlafen habe gehabt'], 'Раньше другого прошедшего → Plusquamperfekt.', 'Earlier than another past event → Plusquamperfekt.'),
    gap('de-g-vorv-p3', 'Bevor wir umzogen, ___ wir zehn Jahre in Kiel gewohnt. (haben)', 'hatten', 'wohnen — haben: hatten gewohnt.', 'wohnen takes haben: hatten gewohnt.'),
    ch('de-g-vorv-p4', 'Als sie anrief, ___ ich schon eingeschlafen.', ['war', 'hatte', 'bin'], 'einschlafen — sein → war eingeschlafen.', 'einschlafen takes sein → war eingeschlafen.'),
    ord('de-g-vorv-p5', 'Когда я пришёл, они уже поели.', 'When I arrived they had already eaten.', ['Als', 'ich', 'kam,', 'hatten', 'sie', 'schon', 'gegessen.'], 'hatten + Partizip II.', 'hatten + Partizip II.')
  ]);
  practice('irreale_vergleiche', [
    ch('de-g-irr-p2', 'Er gibt Geld aus, als ___ er Millionär.', ['wäre', 'ist', 'würde'], 'als + Konjunktiv II сразу после als.', 'als + Konjunktiv II directly after it.'),
    gap('de-g-irr-p3', 'Sie tut so, als ob sie mich nicht ___. (kennen, Konj. II mit würde: zwei Wörter)', 'kennen würde', 'als ob → глагол в конце; kennen würde (книжно kennte).', 'als ob → verb at the end; kennen würde (bookish kennte).', ['kennte']),
    ch('de-g-irr-p4', 'Der Hund sieht aus, als ob er seit Tagen nichts ___.', ['gefressen hätte', 'hätte gefressen', 'frisst hätte'], 'Прошлое: Partizip II + hätte в конце.', 'Past: Partizip II + hätte at the end.')
  ]);
  practice('funktionsverbgefuege', [
    ch('de-g-fvg-p2', 'Der Verein ___ einen wichtigen Beitrag zur Integration.', ['leistet', 'macht', 'nimmt'], 'einen Beitrag leisten.', 'einen Beitrag leisten.'),
    ch('de-g-fvg-p3', 'Die Studie ___ zu dem Schluss, dass Lärm krank macht.', ['kommt', 'geht', 'bringt'], 'zu dem Schluss kommen.', 'zu dem Schluss kommen.'),
    gap('de-g-fvg-p4', 'Können Sie mir bitte einen Rat ___? (geben)', 'geben', 'einen Rat geben = raten.', 'einen Rat geben = raten.'),
    ch('de-g-fvg-p5', 'Das Thema wurde gestern erneut zur ___ gebracht.', ['Sprache', 'Rede', 'Wort'], 'zur Sprache bringen — «поднять тему».', 'zur Sprache bringen = to bring up.')
  ]);
  practice('subjektive_modalverben', [
    ch('de-g-smv-p2', 'Das ___ nicht stimmen, ich habe es selbst gesehen!', ['kann', 'soll', 'will'], 'Уверенное отрицание → kann nicht.', 'Confident denial → kann nicht.'),
    ch('de-g-smv-p3', 'Sie ___ früher eine berühmte Tänzerin gewesen sein, erzählt man.', ['soll', 'will', 'muss'], 'Слухи («говорят») → soll.', 'Hearsay → soll.'),
    ch('de-g-smv-p4', 'Er ___ den Unfall nicht bemerkt haben — behauptet er jedenfalls.', ['will', 'soll', 'dürfte'], 'Собственное утверждение, говорящий сомневается → will.', 'His own claim, which the speaker doubts → will.'),
    gap('de-g-smv-p5', 'Sie dürfte inzwischen angekommen ___. (haben / sein)', 'sein', 'ankommen — sein.', 'ankommen takes sein.')
  ]);
  practice('uneingeleitete_saetze', [
    ch('de-g-uns-p2', '___ es morgen schneien, bleiben die Schulen geschlossen.', ['Sollte', 'Wenn', 'Falls'], 'Глагол на первом месте вместо союза: Sollte es …', 'Verb first replaces the conjunction: Sollte es …'),
    ch('de-g-uns-p3', '___ ich mehr Zeit, würde ich Klavier lernen.', ['Hätte', 'Wenn', 'Habe'], 'Нереальное условие без wenn → Hätte ich …', 'Unreal condition without wenn → Hätte ich …'),
    ord('de-g-uns-p4', 'Если возникнут вопросы, звоните нам.', 'Should you have any questions, call us.', ['Sollten', 'Sie', 'Fragen', 'haben,', 'rufen', 'Sie', 'uns', 'an.'], 'Sollten Sie … — вежливое условие.', 'Sollten Sie … is a polite condition.')
  ]);
  practice('korrelate_c1', [
    ch('de-g-kor-p2', 'Ich freue mich ___, euch bald wiederzusehen.', ['darauf', 'darüber', 'daran'], 'Будущее событие → sich freuen auf.', 'A future event → sich freuen auf.'),
    ch('de-g-kor-p3', 'Er hat sich ___ gewöhnt, früh aufzustehen.', ['daran', 'dazu', 'darauf'], 'sich gewöhnen an → daran.', 'sich gewöhnen an → daran.'),
    gap('de-g-kor-p4', 'Es kommt ___ an, wie viel Zeit wir haben.', 'darauf', 'es kommt auf … an → darauf.', 'es kommt auf … an → darauf.')
  ]);
  practice('passiv_feinheiten', [
    ch('de-g-pf-p2', 'Als wir ankamen, ___ das Museum schon seit einer Stunde geschlossen.', ['war', 'wurde', 'worden'], 'Состояние → Zustandspassiv.', 'A state → Zustandspassiv.'),
    ch('de-g-pf-p3', 'Das Paket ist gestern geliefert ___.', ['worden', 'geworden', 'wurde'], 'Perfekt Passiv: ist … worden.', 'Perfekt passive: ist … worden.'),
    ch('de-g-pf-p4', 'Hier ___ nicht geraucht!', ['wird', 'ist', 'man'], 'Безличный пассив — запрет.', 'Impersonal passive as a prohibition.')
  ]);
  practice('konnektoren_c1', [
    ch('de-g-kc1-p2', 'Er kann kaum kochen, ___ backen.', ['geschweige denn', 'zumal', 'wohingegen'], '«не говоря уже о» → geschweige denn.', '“let alone” → geschweige denn.'),
    ch('de-g-kc1-p3', 'Die Mieten steigen, ___ immer mehr Menschen aufs Land ziehen.', ['sodass', 'geschweige denn', 'indem'], 'Следствие → sodass.', 'Result → sodass.'),
    ch('de-g-kc1-p4', '___ sich die Lage bessert, können wir wieder öffnen.', ['Sofern', 'Zumal', 'Obgleich'], 'Условие «если только» → sofern.', 'Condition “provided that” → sofern.')
  ]);
  practice('es_gebrauch', [
    ch('de-g-es-p2', 'Mir gefällt ___, wenn alle zusammen essen.', ['es', 'sich', 'man'], 'Коррелят es перед wenn.', 'Placeholder es before the wenn clause.'),
    ch('de-g-es-p3', 'Ich finde ___ schade, dass du gehst.', ['es', 'mich', 'sich'], 'finden + es + прилагательное, dass …', 'finden + es + adjective, dass …'),
    gap('de-g-es-p4', 'Wie geht ___ deinen Eltern?', 'es', 'es geht jemandem gut.', 'es geht jemandem gut.')
  ]);
})();
