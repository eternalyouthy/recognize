/* German GRAMMAR · nine B2–C1 lessons: passive with modals, no article, dessen / deren, prepositions of time, the jobs of werden,
 * erst / nur / schon / noch, comparing amounts, the first position, leaving words out.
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

  /* ---------- B2 · passive with modal verbs ---------- */
  lesson('Passive with modals: muss repariert werden', {
    id: 'passiv_modal', level: 'B2',
    title: b('Пассив с модальными глаголами: muss repariert werden', 'Passive with modal verbs: muss repariert werden'),
    summary: b('Модальный глагол + Partizip II + werden: Das Rad muss repariert werden. В прошлом меняется только модальный: musste repariert werden.', 'Modal + Partizip II + werden: Das Rad muss repariert werden. In the past only the modal changes: musste repariert werden.'),
    explanation: b(
      '<p>Когда важно действие, а не исполнитель, модальный глагол соединяют с <b>инфинитивом пассива</b>: Partizip II + <b>werden</b>.</p>' +
      '<ul><li>настоящее: <em>Das Rad <b>muss repariert werden</b>.</em></li><li>прошедшее: <em>Das Rad <b>musste repariert werden</b>.</em></li><li>совет, упрёк: <em>Das <b>sollte geprüft werden</b>.</em> — <em>Das <b>hätte geprüft werden müssen</b>.</em></li></ul>' +
      '<p>В придаточном модальный глагол уходит в самый конец: <em>…, weil das Rad repariert werden <b>muss</b>.</em> Но <em>hätte</em> встаёт перед тремя глаголами: <em>…, dass das <b>hätte</b> geprüft werden müssen.</em></p>' +
      '<p>Запрет — <b>darf nicht</b>, отсутствие необходимости — <b>muss nicht</b>: <em>Die Tür darf nicht geöffnet werden</em> («нельзя») и <em>Das Formular muss nicht unterschrieben werden</em> («не обязательно»).</p>',
      '<p>When the action matters more than the person, a modal combines with the <b>passive infinitive</b>: Partizip II + <b>werden</b>.</p>' +
      '<ul><li>present: <em>Das Rad <b>muss repariert werden</b>.</em></li><li>past: <em>Das Rad <b>musste repariert werden</b>.</em></li><li>advice, criticism: <em>Das <b>sollte geprüft werden</b>.</em> — <em>Das <b>hätte geprüft werden müssen</b>.</em></li></ul>' +
      '<p>In a subordinate clause the modal goes to the very end: <em>…, weil das Rad repariert werden <b>muss</b>.</em> But <em>hätte</em> comes before the three verbs: <em>…, dass das <b>hätte</b> geprüft werden müssen.</em></p>' +
      '<p>A ban is <b>darf nicht</b>, no need is <b>muss nicht</b>: <em>Die Tür darf nicht geöffnet werden</em> (must not) but <em>Das Formular muss nicht unterschrieben werden</em> (need not).</p>'),
    tables: [table('Актив и пассив', 'Active and passive', ['актив', 'пассив'], ['active', 'passive'], [0, 1],
      [['Man muss den Müll trennen.', 'Der Müll muss getrennt werden.'], ['Man konnte das Problem lösen.', 'Das Problem konnte gelöst werden.'], ['Man darf hier nicht rauchen.', 'Hier darf nicht geraucht werden.'], ['Man hätte ihn warnen müssen.', 'Er hätte gewarnt werden müssen.']])],
    examples: [
      ex('Der Antrag [[muss]] bis Freitag [[abgegeben werden]].', 'Заявление нужно сдать до пятницы.', 'The application has to be handed in by Friday.'),
      ex('Der Fehler [[konnte]] nicht [[gefunden werden]].', 'Ошибку не удалось найти.', 'The error could not be found.'),
      ex('Medikamente [[dürfen]] nicht im Bad [[aufbewahrt werden]].', 'Лекарства нельзя хранить в ванной.', 'Medicines must not be kept in the bathroom.'),
      ex('Ich weiß nicht, ob die Heizung [[repariert werden kann]].', 'Не знаю, можно ли починить отопление.', 'I don’t know whether the heating can be repaired.'),
      ex('Das [[hätte]] früher [[gesagt werden müssen]].', 'Об этом нужно было сказать раньше.', 'That should have been said earlier.')
    ],
    pitfalls: [
      pit('Забытое werden', 'Forgetting werden', '<span class="wrong">Das Auto muss repariert.</span> → <span class="right">Das Auto muss repariert werden.</span>', '<span class="wrong">Das Auto muss repariert.</span> → <span class="right">Das Auto muss repariert werden.</span>'),
      pit('worden вместо werden', 'worden instead of werden', '<span class="wrong">Das Auto musste repariert worden.</span> → <span class="right">Das Auto musste repariert werden.</span> После модального глагола — инфинитив werden.', '<span class="wrong">Das Auto musste repariert worden.</span> → <span class="right">Das Auto musste repariert werden.</span> A modal takes the infinitive werden.')
    ],
    drills: [
      ch('de-g-pmod-1', 'Die Rechnung muss heute noch ___.', ['bezahlt werden', 'bezahlen werden', 'bezahlt worden'], 'muss + Partizip II + werden.', 'muss + Partizip II + werden.'),
      ch('de-g-pmod-2', 'Gestern ___ zwei Flüge gestrichen werden.', ['mussten', 'müssen', 'gemusst'], 'В прошлом меняется только модальный глагол.', 'In the past only the modal verb changes.'),
      ch('de-g-pmod-3', 'Feuerwehrausfahrt: Hier ___ nicht geparkt werden!', ['darf', 'muss', 'braucht'], 'Запрет → darf nicht.', 'A ban → darf nicht.'),
      gap('de-g-pmod-4', 'Der Text kann leicht ___ werden. (übersetzen)', 'übersetzt', 'Partizip II от неотделяемого übersetzen — без ge-.', 'Partizip II of inseparable übersetzen has no ge-.'),
      gap('de-g-pmod-5', 'Man muss die Fenster putzen. → Die Fenster ___ geputzt werden.', 'müssen', 'Подлежащее die Fenster — множественное число.', 'The subject die Fenster is plural.'),
      ch('de-g-pmod-6', 'Er ist sauer, weil sein Auto abgeschleppt ___.', ['werden musste', 'musste werden', 'worden musste'], 'В придаточном модальный глагол последний.', 'In a subordinate clause the modal comes last.'),
      ch('de-g-pmod-7', 'Der Brief ist weg! Er ___ vorher kopiert werden müssen.', ['hätte', 'wäre', 'würde'], 'Упрёк о прошлом: hätte + Partizip II + werden + müssen.', 'Criticism about the past: hätte + Partizip II + werden + müssen.'),
      ord('de-g-pmod-8', 'Торт нужно хранить в холодильнике.', 'The cake has to be kept in the fridge.', ['Die Torte', 'muss', 'im Kühlschrank', 'aufbewahrt', 'werden.'], 'Модальный глагол всегда на втором месте; в обычном порядке aufbewahrt werden стоит в конце.', 'The modal is always second; in the neutral order aufbewahrt werden comes at the end.', ['Im Kühlschrank muss die Torte aufbewahrt werden.', 'Aufbewahrt werden muss die Torte im Kühlschrank.', 'Im Kühlschrank aufbewahrt werden muss die Torte.'])
    ]
  });

  /* ---------- B2 · no article ---------- */
  lesson('No article: Er ist Arzt, mit großer Freude', {
    id: 'nullartikel', level: 'B2',
    title: b('Когда артикль не нужен', 'When German uses no article'),
    summary: b('Профессии, материалы, абстрактные понятия и устойчивые сочетания часто стоят без артикля: Sie ist Ärztin, aus Holz, zu Fuß.', 'Professions, materials, abstract ideas and set phrases often take no article: Sie ist Ärztin, aus Holz, zu Fuß.'),
    explanation: b(
      '<p>Без артикля обычно стоят:</p>' +
      '<ul><li><b>профессия, национальность, вера</b> после sein, werden, bleiben, als: <em>Er ist <b>Koch</b>. Sie arbeitet als <b>Lehrerin</b>.</em></li><li><b>вещества и материалы</b> вообще: <em>Ich trinke <b>Tee</b>. Der Ring ist aus <b>Gold</b>.</em></li><li><b>чувства и понятия</b> вообще: <em>Ich habe <b>Angst</b>. Das braucht <b>Zeit</b>.</em></li><li><b>неопределённое множественное число</b>: <em>Wir haben <b>Gäste</b>.</em></li><li><b>устойчивые сочетания</b>: <em>zu Fuß, nach Hause, vor Freude, auf Reisen, in Eile, von Beruf</em></li></ul>' +
      '<p>Если человека <b>характеризуют</b> прилагательным (gut, bekannt, leidenschaftlich) или речь о <b>конкретном</b> предмете, артикль обычно возвращается: <em>Er ist <b>ein guter</b> Koch. <b>Der</b> Tee, den du gekocht hast, ist kalt.</em></p>' +
      '<p>Без артикля род и падеж показывает прилагательное: <em>mit groß<b>em</b> Interesse, aus rein<b>er</b> Neugier, bei schön<b>em</b> Wetter</em>.</p>',
      '<p>There is usually no article with:</p>' +
      '<ul><li><b>a profession, nationality or faith</b> after sein, werden, bleiben, als: <em>Er ist <b>Koch</b>. Sie arbeitet als <b>Lehrerin</b>.</em></li><li><b>substances and materials</b> in general: <em>Ich trinke <b>Tee</b>. Der Ring ist aus <b>Gold</b>.</em></li><li><b>feelings and ideas</b> in general: <em>Ich habe <b>Angst</b>. Das braucht <b>Zeit</b>.</em></li><li><b>an indefinite plural</b>: <em>Wir haben <b>Gäste</b>.</em></li><li><b>set phrases</b>: <em>zu Fuß, nach Hause, vor Freude, auf Reisen, in Eile, von Beruf</em></li></ul>' +
      '<p>When an adjective <b>describes the person</b> (gut, bekannt, leidenschaftlich), or you mean one <b>specific</b> thing, the article usually comes back: <em>Er ist <b>ein guter</b> Koch. <b>Der</b> Tee, den du gekocht hast, ist kalt.</em></p>' +
      '<p>Without an article the adjective shows gender and case: <em>mit groß<b>em</b> Interesse, aus rein<b>er</b> Neugier, bei schön<b>em</b> Wetter</em>.</p>'),
    tables: [table('Без артикля и с артиклем', 'Without and with an article', ['без артикля', 'с артиклем'], ['no article', 'article'], [0, 1],
      [['Sie ist Ärztin.', 'Sie ist eine bekannte Ärztin.'], ['Ich habe Hunger.', 'Ich habe einen Riesenhunger.'], ['Der Tisch ist aus Holz.', 'Das Holz dieser Eiche ist hart.'], ['Geduld ist wichtig.', 'Die Geduld der Mutter war am Ende.']])],
    examples: [
      ex('Mein Bruder wird [[Tischler]].', 'Мой брат станет столяром.', 'My brother is going to be a carpenter.'),
      ex('Sie zitterte [[vor Kälte]].', 'Она дрожала от холода.', 'She was shivering with cold.'),
      ex('Bei [[schlechtem Wetter]] bleiben wir zu Hause.', 'В плохую погоду мы остаёмся дома.', 'We stay at home in bad weather.'),
      ex('Er ist [[ein leidenschaftlicher Koch]].', 'Он страстный любитель готовить.', 'He is a passionate cook.'),
      ex('Ich sage dir das [[aus Erfahrung]].', 'Я говорю тебе это по опыту.', 'I’m telling you this from experience.')
    ],
    pitfalls: [
      pit('ein перед профессией', 'ein before a profession', '<span class="wrong">Ich bin ein Ingenieur von Beruf.</span> → <span class="right">Ich bin Ingenieur von Beruf.</span>', '<span class="wrong">Ich bin ein Ingenieur von Beruf.</span> → <span class="right">Ich bin Ingenieur von Beruf.</span> English needs an article here, German does not.'),
      pit('Забытое окончание', 'A missing ending', '<span class="wrong">mit groß Freude</span> → <span class="right">mit großer Freude</span> Без артикля падеж показывает прилагательное.', '<span class="wrong">mit groß Freude</span> → <span class="right">mit großer Freude</span> With no article, the adjective has to show the case.')
    ],
    drills: [
      ch('de-g-null-1', 'Meine Tante ist ___.', ['Richterin', 'die Richterin von Beruf', 'einer Richterin'], 'Профессия после sein — без артикля.', 'A profession after sein takes no article.'),
      ch('de-g-null-2', 'Er ist ___ ausgezeichneter Zahnarzt.', ['ein', '—', 'eines'], 'Профессия с оценкой (ausgezeichnet) → ein.', 'A profession with a word of praise or criticism → ein.'),
      ch('de-g-null-3', 'Das Kleid ist aus reiner ___.', ['Seide', 'der Seide', 'einer Seide'], 'Материал после aus — без артикля.', 'A material after aus takes no article.'),
      gap('de-g-null-4', 'Sie hörte mit groß___ Interesse zu.', 'em', 'das Interesse, Dativ без артикля → -em.', 'das Interesse, dative with no article → -em.'),
      gap('de-g-null-5', 'Aus rein___ Neugier öffnete er den Brief.', 'er', 'die Neugier, Dativ без артикля → -er.', 'die Neugier, dative with no article → -er.'),
      ch('de-g-null-6', 'Wir gehen ___ zur Arbeit.', ['zu Fuß', 'zum Fuß', 'zu dem Fuß'], 'zu Fuß — устойчивое сочетание без артикля.', 'zu Fuß is a set phrase with no article.'),
      ch('de-g-null-7', '___ Kaffee, den du gekocht hast, ist zu stark.', ['Der', '—', 'Ein'], 'Речь о конкретном кофе → der.', 'This is one specific coffee → der.'),
      ord('de-g-null-8', 'Она работает учительницей в Граце.', 'She works as a teacher in Graz.', ['Sie', 'arbeitet', 'als', 'Lehrerin', 'in', 'Graz.'], 'После als профессия стоит без артикля.', 'After als the profession has no article.', ['Sie arbeitet in Graz als Lehrerin.', 'In Graz arbeitet sie als Lehrerin.', 'Als Lehrerin arbeitet sie in Graz.'])
    ]
  });

  /* ---------- B2 · relative clauses with dessen / deren ---------- */
  lesson('Relative dessen / deren: der Mann, dessen Hund …', {
    id: 'relativ_dessen', level: 'B2',
    title: b('Относительные dessen и deren', 'Relative clauses with dessen and deren'),
    summary: b('dessen — для мужского и среднего рода, deren — для женского рода и множественного числа. Существительное после них идёт без артикля.', 'dessen for masculine and neuter, deren for feminine and plural. The noun after them has no article.'),
    explanation: b(
      '<p>Русское «которого, которой, чей» в роли владельца — это <b>dessen</b> или <b>deren</b>. Выбор зависит от <b>владельца</b>, то есть слова перед запятой:</p>' +
      '<ul><li>der / das → <b>dessen</b>: <em>der Mann, <b>dessen</b> Tochter …</em></li><li>die / множественное число → <b>deren</b>: <em>die Frau, <b>deren</b> Auto …; die Leute, <b>deren</b> Haus …</em></li></ul>' +
      '<p>После dessen и deren существительное стоит <b>без артикля</b>, а прилагательное получает сильное окончание: <em>die Autorin, deren neu<b>er</b> Roman …</em></p>' +
      '<p>Предлог ставят перед dessen / deren, и он управляет следующим существительным, а не самим местоимением: <em>der Nachbar, <b>mit dessen Hund</b> ich spazieren gehe</em>.</p>',
      '<p>English “whose” is <b>dessen</b> or <b>deren</b>. The choice depends on the <b>owner</b>, the word before the comma:</p>' +
      '<ul><li>der / das → <b>dessen</b>: <em>der Mann, <b>dessen</b> Tochter …</em></li><li>die / plural → <b>deren</b>: <em>die Frau, <b>deren</b> Auto …; die Leute, <b>deren</b> Haus …</em></li></ul>' +
      '<p>The noun after dessen or deren has <b>no article</b>, and an adjective takes a strong ending: <em>die Autorin, deren neu<b>er</b> Roman …</em></p>' +
      '<p>A preposition goes before dessen / deren and governs the noun that follows, not the pronoun: <em>der Nachbar, <b>mit dessen Hund</b> ich spazieren gehe</em>.</p>'),
    tables: [table('Чей?', 'Whose?', ['владелец', 'форма', 'пример'], ['owner', 'form', 'example'], [0, 1, 2],
      [['der Freund', 'dessen', 'der Freund, dessen Bruder Pilot ist'], ['das Kind', 'dessen', 'das Kind, dessen Fahrrad weg ist'], ['die Stadt', 'deren', 'die Stadt, deren Altstadt berühmt ist'], ['die Nachbarn', 'deren', 'die Nachbarn, deren Katze schreit']])],
    examples: [
      ex('Das ist der Autor, [[dessen]] Bücher ich sammle.', 'Это автор, чьи книги я собираю.', 'That’s the author whose books I collect.'),
      ex('Die Frau, [[deren]] Koffer verschwunden ist, wartet noch.', 'Женщина, у которой пропал чемодан, всё ещё ждёт.', 'The woman whose suitcase has disappeared is still waiting.'),
      ex('Wir helfen Familien, [[deren]] Häuser zerstört wurden.', 'Мы помогаем семьям, чьи дома были разрушены.', 'We help families whose houses were destroyed.'),
      ex('Der Kollege, [[mit dessen]] Hilfe ich gerechnet hatte, war krank.', 'Коллега, на чью помощь я рассчитывал, болел.', 'The colleague whose help I had been counting on was ill.'),
      ex('Sie wohnt in einem Dorf, [[an dessen]] Namen ich mich nie erinnere.', 'Она живёт в деревне, название которой я никак не запомню.', 'She lives in a village whose name I can never remember.')
    ],
    pitfalls: [
      pit('Род предмета вместо рода владельца', 'Looking at the wrong noun', '<span class="wrong">der Mann, deren Tochter</span> → <span class="right">der Mann, dessen Tochter</span> Важен владелец (der Mann), а не Tochter.', '<span class="wrong">der Mann, deren Tochter</span> → <span class="right">der Mann, dessen Tochter</span> The owner (der Mann) decides, not Tochter.'),
      pit('Лишний артикль', 'An extra article', '<span class="wrong">die Frau, deren das Auto</span> → <span class="right">die Frau, deren Auto</span>', '<span class="wrong">die Frau, deren das Auto</span> → <span class="right">die Frau, deren Auto</span>')
    ],
    drills: [
      ch('de-g-dessen-1', 'Der Junge, ___ Mutter Ärztin ist, will Pilot werden.', ['dessen', 'deren', 'den'], 'Владелец — der Junge → dessen.', 'The owner is der Junge → dessen.'),
      ch('de-g-dessen-2', 'Die Firma, ___ Chef verhaftet wurde, ist pleite.', ['deren', 'dessen', 'der'], 'Владелец — die Firma → deren.', 'The owner is die Firma → deren.'),
      gap('de-g-dessen-3', 'Die Kinder, ___ Eltern arbeiten, essen in der Schule.', 'deren', 'Множественное число → deren.', 'Plural → deren.'),
      gap('de-g-dessen-4', 'Das Haus, ___ Dach undicht ist, wird verkauft.', 'dessen', 'das Haus → dessen.', 'das Haus → dessen.'),
      ch('de-g-dessen-5', 'Die Sängerin, deren ___ Album gerade erschienen ist, kommt nach Köln.', ['neues', 'das neue', 'neue'], 'das Album, без артикля → neues.', 'das Album with no article → neues.'),
      ch('de-g-dessen-6', 'Der Freund, ___ Wohnung wir feiern, hat Geburtstag.', ['in dessen', 'in deren', 'dessen in'], 'Предлог перед dessen; владелец — der Freund.', 'The preposition precedes dessen; the owner is der Freund.'),
      ch('de-g-dessen-7', 'Die Nachbarin, mit ___ Hund ich spazieren gehe, ist verreist.', ['deren', 'dessen', 'der'], 'Владелица — die Nachbarin → deren; предлог на форму не влияет.', 'The owner is die Nachbarin → deren; the preposition does not affect the form.'),
      ord('de-g-dessen-8', 'Это женщина, чья машина стоит перед дверью.', 'That is the woman whose car is parked outside the door.', ['Das', 'ist', 'die Frau,', 'deren', 'Auto', 'vor der Tür', 'steht.'], 'deren + существительное без артикля, глагол в конце.', 'deren + noun without an article, verb at the end.')
    ]
  });

  /* ---------- B2 · prepositions of time ---------- */
  lesson('Time prepositions: innerhalb, ab, bis zu, über', {
    id: 'zeitpraep', level: 'B2',
    title: b('Предлоги времени: innerhalb, ab, während, gegen', 'Prepositions of time: innerhalb, ab, während, gegen'),
    summary: b('ab — начиная с, bis (zu) — до, innerhalb / binnen — в течение (срок), während — во время, gegen — около, zu — в праздник.', 'ab = from … on, bis (zu) = until, innerhalb / binnen = within, während = during, gegen = around, zu = at (a holiday).'),
    explanation: b(
      '<ul><li><b>ab</b> + Dativ — момент начала, чаще в будущем или по расписанию: <em><b>ab</b> nächster Woche, <b>ab</b> 18 Uhr</em>. В рассказе о прошлом тоже возможно: <em><b>ab</b> 1990 lebte er in Köln</em>. Если действие началось раньше и ещё длится — <b>seit</b>.</li><li><b>bis</b> без артикля — <em>bis Montag</em>; с артиклем нужен <b>bis zu</b> + Dativ: <em>bis <b>zum</b> Ende</em>.</li><li><b>innerhalb</b> + Genitiv и книжное <b>binnen</b> + Dativ (или Genitiv) — срок, за который что-то случится: <em><b>innerhalb</b> eines Jahres, <b>binnen</b> einer Woche</em>.</li><li><b>während</b> + Genitiv — параллельно событию: <em><b>während</b> des Essens</em>.</li><li><b>gegen</b> + Akkusativ — приблизительно: <em><b>gegen</b> acht</em>; <b>um</b> + время — точно: <em><b>um</b> acht</em>.</li><li><b>zu</b> — праздники и поводы: <em><b>zu</b> Weihnachten, <b>zum</b> Geburtstag</em> (на юге и <em>an Weihnachten</em>).</li><li><b>über</b> + Akkusativ — на протяжении: <em><b>über</b> Nacht, <b>übers</b> Wochenende</em>.</li></ul>',
      '<ul><li><b>ab</b> + dative — a starting point, usually in the future or in a timetable: <em><b>ab</b> nächster Woche, <b>ab</b> 18 Uhr</em>. It is also possible in a story about the past: <em><b>ab</b> 1990 lebte er in Köln</em>. If something began earlier and is still going on, use <b>seit</b>.</li><li><b>bis</b> with no article — <em>bis Montag</em>; with an article you need <b>bis zu</b> + dative: <em>bis <b>zum</b> Ende</em>.</li><li><b>innerhalb</b> + genitive and the more formal <b>binnen</b> + dative (or genitive) — a time limit: <em><b>innerhalb</b> eines Jahres, <b>binnen</b> einer Woche</em>.</li><li><b>während</b> + genitive — at the same time as an event: <em><b>während</b> des Essens</em>.</li><li><b>gegen</b> + accusative — approximately: <em><b>gegen</b> acht</em>; <b>um</b> + time — exactly: <em><b>um</b> acht</em>.</li><li><b>zu</b> — holidays and occasions: <em><b>zu</b> Weihnachten, <b>zum</b> Geburtstag</em> (in the south also <em>an Weihnachten</em>).</li><li><b>über</b> + accusative — throughout: <em><b>über</b> Nacht, <b>übers</b> Wochenende</em>.</li></ul>'),
    tables: [table('Предлог и смысл', 'Preposition and meaning', ['предлог', 'смысл', 'пример'], ['preposition', 'meaning', 'example'], [0, 2],
      [['ab + Dativ', 'начиная с', 'ab dem 1. Mai'], ['bis zu + Dativ', 'вплоть до', 'bis zum Abend'], ['innerhalb + Genitiv', 'в срок до', 'innerhalb eines Monats'], ['während + Genitiv', 'во время', 'während der Ferien'], ['gegen + Akkusativ', 'около', 'gegen Mitternacht'], ['über + Akkusativ', 'на протяжении', 'über die Feiertage']],
      [['ab + Dativ', 'from … on', 'ab dem 1. Mai'], ['bis zu + Dativ', 'until', 'bis zum Abend'], ['innerhalb + Genitiv', 'within', 'innerhalb eines Monats'], ['während + Genitiv', 'during', 'während der Ferien'], ['gegen + Akkusativ', 'around', 'gegen Mitternacht'], ['über + Akkusativ', 'over, throughout', 'über die Feiertage']])],
    examples: [
      ex('[[Ab]] morgen gilt der neue Fahrplan.', 'С завтрашнего дня действует новое расписание.', 'The new timetable applies from tomorrow.'),
      ex('Bitte antworten Sie [[innerhalb]] einer Woche.', 'Ответьте, пожалуйста, в течение недели.', 'Please reply within a week.'),
      ex('[[Während]] des Films hat er dreimal telefoniert.', 'Во время фильма он трижды говорил по телефону.', 'He was on the phone three times during the film.'),
      ex('Wir sind [[bis zum]] Schluss geblieben.', 'Мы остались до самого конца.', 'We stayed until the very end.'),
      ex('[[Übers]] Wochenende fahren wir ans Meer.', 'На выходные мы едем на море.', 'We’re going to the seaside over the weekend.')
    ],
    pitfalls: [
      pit('seit о будущем', 'seit for the future', '<span class="wrong">Seit nächster Woche arbeite ich weniger.</span> → <span class="right">Ab nächster Woche arbeite ich weniger.</span>', '<span class="wrong">Seit nächster Woche arbeite ich weniger.</span> → <span class="right">Ab nächster Woche arbeite ich weniger.</span>'),
      pit('bis с артиклем', 'bis with an article', '<span class="wrong">bis das Ende</span> → <span class="right">bis zum Ende</span>', '<span class="wrong">bis das Ende</span> → <span class="right">bis zum Ende</span>')
    ],
    drills: [
      ch('de-g-zeitp-1', '___ nächstem Monat steigen die Preise.', ['Ab', 'Seit', 'Während'], 'Начало в будущем → ab.', 'A start in the future → ab.'),
      ch('de-g-zeitp-2', 'Sie arbeitet ___ 2015 bei uns und will noch lange bleiben.', ['seit', 'ab', 'binnen'], 'Началось раньше и длится → seit.', 'It began earlier and continues → seit.'),
      ch('de-g-zeitp-3', 'Die Ware kommt ___ von drei Tagen.', ['innerhalb', 'während', 'gegen'], 'Срок → innerhalb; перед числом возможно innerhalb von + Dativ.', 'A time limit → innerhalb; with a number, innerhalb von + dative is used.'),
      gap('de-g-zeitp-4', 'Während ___ Konzerts war das Handy aus. (das Konzert)', 'des', 'während + Genitiv: des Konzerts.', 'während + genitive: des Konzerts.'),
      gap('de-g-zeitp-5', 'Er schlief bis ___ Mittag. (zu + der Mittag)', 'zum', 'С артиклем — bis zu + Dativ: bis zum Mittag.', 'With an article it is bis zu + dative: bis zum Mittag.'),
      ch('de-g-zeitp-6', 'Ich weiß es nicht genau, wir kommen wohl ___ sieben.', ['gegen', 'ab dem', 'über'], 'Приблизительное время → gegen.', 'An approximate time → gegen.'),
      ch('de-g-zeitp-7', 'Lass den Teig ___ Nacht im Kühlschrank.', ['über', 'binnen', 'ab'], 'На протяжении всей ночи → über Nacht.', 'The whole night through → über Nacht.'),
      ord('de-g-zeitp-8', 'С понедельника столовая закрыта.', 'From Monday the canteen is closed.', ['Ab', 'Montag', 'ist', 'die Kantine', 'geschlossen.'], 'Глагол всегда на втором месте: Ab Montag ist … или Die Kantine ist ab Montag …', 'The verb is always second: Ab Montag ist … or Die Kantine ist ab Montag …', ['Die Kantine ist ab Montag geschlossen.', 'Geschlossen ist die Kantine ab Montag.', 'Geschlossen ist ab Montag die Kantine.'])
    ]
  });

  /* ---------- B2 · the jobs of werden ---------- */
  lesson('Three jobs of werden: wird Arzt, wird kommen, wird gebaut', {
    id: 'werden_rollen', level: 'B2',
    title: b('Три роли глагола werden', 'The three jobs of werden'),
    summary: b('werden = «становиться», помощник будущего и помощник пассива. Причастие — geworden или worden.', 'werden = “to become”, the future auxiliary and the passive auxiliary. Its participle is geworden or worden.'),
    explanation: b(
      '<p>Смотрите, что стоит <b>вместе</b> с werden:</p>' +
      '<ul><li>+ <b>существительное или прилагательное</b> — «становиться»: <em>Er <b>wird</b> Vater. Es <b>wird</b> kalt.</em></li><li>+ <b>инфинитив</b> — будущее или предположение: <em>Sie <b>wird</b> dich anrufen. Er <b>wird</b> krank sein.</em></li><li>+ <b>Partizip II</b> — пассив: <em>Das Haus <b>wird</b> verkauft.</em></li></ul>' +
      '<p>В перфекте «становиться» и пассив идут с <b>sein</b>, но причастия разные: самостоятельный глагол — <b>geworden</b>, помощник пассива — <b>worden</b>: <em>Es ist kalt <b>geworden</b>. — Das Haus ist verkauft <b>worden</b>.</em></p>' +
      '<p><b>würde</b> + инфинитив — это уже Konjunktiv II: <em>Ich <b>würde</b> gern mitkommen.</em></p>',
      '<p>Look at what comes <b>with</b> werden:</p>' +
      '<ul><li>+ <b>a noun or adjective</b> — “become”: <em>Er <b>wird</b> Vater. Es <b>wird</b> kalt.</em></li><li>+ <b>an infinitive</b> — future or assumption: <em>Sie <b>wird</b> dich anrufen. Er <b>wird</b> krank sein.</em></li><li>+ <b>Partizip II</b> — passive: <em>Das Haus <b>wird</b> verkauft.</em></li></ul>' +
      '<p>In the perfect, “become” and the passive both take <b>sein</b>, but the participles differ: the full verb has <b>geworden</b>, the passive auxiliary <b>worden</b>: <em>Es ist kalt <b>geworden</b>. — Das Haus ist verkauft <b>worden</b>.</em></p>' +
      '<p><b>würde</b> + infinitive is Konjunktiv II: <em>Ich <b>würde</b> gern mitkommen.</em></p>'),
    tables: [table('Роль и перфект', 'Job and perfect', ['роль', 'настоящее', 'перфект'], ['job', 'present', 'perfect'], [1, 2],
      [['становиться', 'Sie wird Chefin.', 'Sie ist Chefin geworden.'], ['пассив', 'Der Brief wird geschrieben.', 'Der Brief ist geschrieben worden.'], ['будущее', 'Es wird regnen.', '—']],
      [['become', 'Sie wird Chefin.', 'Sie ist Chefin geworden.'], ['passive', 'Der Brief wird geschrieben.', 'Der Brief ist geschrieben worden.'], ['future', 'Es wird regnen.', '—']])],
    examples: [
      ex('Nach der Schule will sie [[Pilotin werden]].', 'После школы она хочет стать пилотом.', 'After school she wants to become a pilot.'),
      ex('Das [[wird]] schon [[klappen]].', 'Всё получится.', 'It’ll work out.'),
      ex('Hier [[wird]] seit Monaten [[gebaut]].', 'Здесь уже несколько месяцев идёт стройка.', 'There’s been building work here for months.'),
      ex('Du [[bist]] aber groß [[geworden]]!', 'Как же ты вырос!', 'Haven’t you grown!'),
      ex('Mir [[ist]] das Fahrrad gestohlen [[worden]].', 'У меня украли велосипед.', 'My bike has been stolen.')
    ],
    pitfalls: [
      pit('geworden в пассиве', 'geworden in the passive', '<span class="wrong">Das Haus ist verkauft geworden.</span> → <span class="right">Das Haus ist verkauft worden.</span>', '<span class="wrong">Das Haus ist verkauft geworden.</span> → <span class="right">Das Haus ist verkauft worden.</span>'),
      pit('bekommen ≠ become', 'bekommen is not “become”', '<span class="wrong">Er bekommt Arzt.</span> → <span class="right">Er wird Arzt.</span> Bekommen значит «получать».', '<span class="wrong">Er bekommt Arzt.</span> → <span class="right">Er wird Arzt.</span> Bekommen means “to get”.')
    ],
    drills: [
      ch('de-g-werd-1', 'Sie ist letztes Jahr Oma ___.', ['geworden', 'worden', 'werden'], 'Самостоятельный глагол «стать» → geworden.', 'The full verb “become” → geworden.'),
      ch('de-g-werd-2', 'Der Dieb ist gestern gefasst ___.', ['worden', 'geworden', 'werden'], 'Пассив → worden.', 'Passive → worden.'),
      ch('de-g-werd-3', 'Morgen wird es ___.', ['schneien', 'geschneit', 'schneit'], 'Будущее: werden + инфинитив.', 'Future: werden + infinitive.'),
      ch('de-g-werd-4', 'In dieser Fabrik werden Fahrräder ___.', ['hergestellt', 'herstellen', 'herzustellen'], 'Пассив: werden + Partizip II.', 'Passive: werden + Partizip II.'),
      gap('de-g-werd-5', 'Im Winter ___ es früh dunkel. (werden, Präsens)', 'wird', 'es wird dunkel — «темнеет».', 'es wird dunkel = it gets dark.'),
      gap('de-g-werd-6', 'Die Milch ist sauer ___.', 'geworden', 'sauer werden → ist sauer geworden.', 'sauer werden → ist sauer geworden.'),
      ch('de-g-werd-7', 'Was bedeutet „Er wird im Stau stehen“ am ehesten?', ['Er steht vermutlich im Stau.', 'Er ist in den Stau gestellt worden.', 'Er wird zum Stau.'], 'Futur I может выражать предположение о настоящем.', 'Futur I can express an assumption about the present.'),
      ord('de-g-werd-8', 'Окно вчера починили.', 'The window was repaired yesterday.', ['Das Fenster', 'ist', 'gestern', 'repariert', 'worden.'], 'Перфект пассива: ist + Partizip II + worden.', 'Perfect passive: ist + Partizip II + worden.', ['Gestern ist das Fenster repariert worden.', 'Repariert worden ist das Fenster gestern.', 'Repariert worden ist gestern das Fenster.'])
    ]
  });

  /* ---------- B2 · erst / nur, schon / noch ---------- */
  lesson('erst or nur, schon or noch?', {
    id: 'fokuspartikeln', level: 'B2',
    title: b('erst, nur, schon, noch: маленькие слова со смыслом', 'erst, nur, schon, noch: small words that matter'),
    summary: b('erst — «пока только, не раньше», nur — «всего лишь», schon — «уже, раньше ожидаемого», noch — «ещё».', 'erst = only so far / not until, nur = only (that’s all), schon = already, noch = still.'),
    explanation: b(
      '<ul><li><b>nur</b> ограничивает количество, и больше не будет: <em>Ich habe <b>nur</b> zehn Euro.</em></li><li><b>erst</b> — «пока только» (будет больше) или «не раньше чем»: <em>Sie ist <b>erst</b> zwölf. Er kommt <b>erst</b> um neun.</em></li><li><b>schon</b> — раньше или больше, чем ожидалось: <em>Es ist <b>schon</b> elf! Er ist <b>schon</b> da.</em></li><li><b>noch</b> — состояние продолжается: <em>Sie schläft <b>noch</b>.</em></li></ul>' +
      '<p><b>Отрицание</b> меняет пары местами: <em>schon</em> → <b>noch nicht / noch kein</b>, <em>noch</em> → <b>nicht mehr / kein mehr</b>: <em>Bist du schon fertig? — Nein, <b>noch nicht</b>. Wohnst du noch hier? — Nein, <b>nicht mehr</b>.</em></p>' +
      '<p>Эти слова обычно стоят прямо <b>перед</b> тем, к чему относятся. <b>Sogar</b> и <b>selbst</b> — «даже»: <em><b>Sogar</b> der Chef hat gelacht.</em></p>',
      '<ul><li><b>nur</b> limits an amount, and there will be no more: <em>Ich habe <b>nur</b> zehn Euro.</em></li><li><b>erst</b> means “only … so far” (more is expected) or “not until”: <em>Sie ist <b>erst</b> zwölf. Er kommt <b>erst</b> um neun.</em></li><li><b>schon</b> means earlier or more than expected: <em>Es ist <b>schon</b> elf! Er ist <b>schon</b> da.</em></li><li><b>noch</b> means that a state continues: <em>Sie schläft <b>noch</b>.</em></li></ul>' +
      '<p>In the <b>negative</b> the pairs swap: <em>schon</em> → <b>noch nicht / noch kein</b>, <em>noch</em> → <b>nicht mehr / kein mehr</b>: <em>Bist du schon fertig? — Nein, <b>noch nicht</b>. Wohnst du noch hier? — Nein, <b>nicht mehr</b>.</em></p>' +
      '<p>These words usually come right <b>before</b> what they refer to. <b>Sogar</b> and <b>selbst</b> mean “even”: <em><b>Sogar</b> der Chef hat gelacht.</em></p>'),
    tables: [table('Вопрос и отрицательный ответ', 'Question and negative answer', ['вопрос', 'ответ «нет»'], ['question', 'answer “no”'], [0, 1],
      [['Ist er schon da?', 'Nein, noch nicht.'], ['Hast du schon Kinder?', 'Nein, noch keine.'], ['Regnet es noch?', 'Nein, nicht mehr.'], ['Hast du noch Geld?', 'Nein, keins mehr.']])],
    examples: [
      ex('Ich lerne [[erst]] seit drei Monaten Deutsch.', 'Я учу немецкий всего три месяца.', 'I’ve only been learning German for three months.'),
      ex('Der Laden macht [[erst]] um zehn auf.', 'Магазин открывается только в десять.', 'The shop doesn’t open until ten.'),
      ex('Wir haben [[nur]] einen Schlüssel.', 'У нас только один ключ.', 'We only have one key.'),
      ex('Was, es ist [[schon]] Mitternacht?', 'Как, уже полночь?', 'What, is it midnight already?'),
      ex('Er arbeitet [[nicht mehr]] hier.', 'Он здесь больше не работает.', 'He doesn’t work here any more.')
    ],
    pitfalls: [
      pit('nur о времени', 'nur with a point in time', '<span class="wrong">Er kommt nur um neun.</span> (в смысле «не раньше девяти») → <span class="right">Er kommt erst um neun.</span>', '<span class="wrong">Er kommt nur um neun.</span> (meaning “not until nine”) → <span class="right">Er kommt erst um neun.</span>'),
      pit('«ещё не»', '“not yet”', '<span class="wrong">Ich bin nicht noch fertig.</span> → <span class="right">Ich bin noch nicht fertig.</span>', '<span class="wrong">Ich bin nicht noch fertig.</span> → <span class="right">Ich bin noch nicht fertig.</span>')
    ],
    drills: [
      ch('de-g-fokus-1', 'Meine Tochter kann schon lesen, dabei ist sie ___ vier!', ['erst', 'schon', 'nicht mehr'], '«Всего четыре, пока» → erst.', '“Only four so far” → erst.'),
      ch('de-g-fokus-2', 'Der Zug fährt ___ in einer Stunde, wir haben Zeit.', ['erst', 'schon', 'nicht mehr'], '«Не раньше чем через час» → erst.', '“Not for another hour” → erst.'),
      ch('de-g-fokus-3', 'Es gibt ___ noch zwei Karten, danach ist Schluss.', ['nur', 'erst', 'schon'], 'Больше не будет → nur (noch).', 'There won’t be any more → nur (noch).'),
      ch('de-g-fokus-4', '„Hast du schon gegessen?“ – „Nein, ___.“', ['noch nicht', 'nicht mehr', 'nicht schon'], 'schon → noch nicht.', 'schon → noch nicht.'),
      ch('de-g-fokus-5', '„Rauchst du noch?“ – „Nein, seit Mai ___.“', ['nicht mehr', 'noch nicht', 'nicht noch'], 'noch → nicht mehr.', 'noch → nicht mehr.'),
      gap('de-g-fokus-6', b('Du bist ___ hier? Ich dachte, du kommst um acht! (раньше, чем ожидалось)', 'Du bist ___ hier? Ich dachte, du kommst um acht! (earlier than expected)'), 'schon', 'Раньше ожидаемого → schon.', 'Earlier than expected → schon.', ['bereits']),
      ch('de-g-fokus-7', 'Alle waren begeistert, ___ mein strenger Opa.', ['sogar', 'erst', 'noch'], '«Даже» → sogar.', '“Even” → sogar.'),
      ord('de-g-fokus-8', 'Мы встретимся только на следующей неделе.', 'We won’t meet until next week.', ['Wir', 'treffen', 'uns', 'erst', 'nächste Woche.'], 'erst стоит перед указанием времени.', 'erst comes right before the time.', ['Erst nächste Woche treffen wir uns.'])
    ]
  });

  /* ---------- B2 · comparing amounts ---------- */
  lesson('Comparing amounts: doppelt so viel, immer besser', {
    id: 'vergleich_b2', level: 'B2',
    title: b('Сравниваем величины: doppelt so viel, weitaus besser', 'Comparing amounts: doppelt so viel, weitaus besser'),
    summary: b('doppelt so groß wie, dreimal so viel wie, viel / etwas / weitaus größer als, immer größer.', 'doppelt so groß wie, dreimal so viel wie, viel / etwas / weitaus größer als, immer größer.'),
    explanation: b(
      '<ul><li><b>Во сколько раз:</b> <em>doppelt / dreimal / halb <b>so</b> … <b>wie</b></em> + прилагательное в обычной форме: <em>Die Wohnung ist <b>doppelt so groß wie</b> die alte.</em></li><li><b>На сколько:</b> <em><b>um</b> zehn Prozent höher, zwei Jahre älter <b>als</b></em></li><li><b>Насколько сильно:</b> <em>viel, weit(aus), deutlich, wesentlich</em> — намного; <em>etwas, ein bisschen, kaum</em> — чуть-чуть: <em><b>deutlich</b> teurer als</em></li><li><b>Постепенное изменение:</b> <em><b>immer</b> + сравнительная степень</em>: <em>Es wird <b>immer wärmer</b>.</em></li><li><b>Почти равно:</b> <em>fast so … <b>wie</b>, nicht ganz so … <b>wie</b></em>; <b>равно:</b> <em>genauso … <b>wie</b></em></li></ul>' +
      '<p>Правило: сравнительная степень → <b>als</b>, so / genauso → <b>wie</b>. «Очень» со сравнительной степенью — <em>viel</em>, не <em>sehr</em>.</p>',
      '<ul><li><b>How many times:</b> <em>doppelt / dreimal / halb <b>so</b> … <b>wie</b></em> + the basic adjective: <em>Die Wohnung ist <b>doppelt so groß wie</b> die alte.</em></li><li><b>By how much:</b> <em><b>um</b> zehn Prozent höher, zwei Jahre älter <b>als</b></em></li><li><b>How strongly:</b> <em>viel, weit(aus), deutlich, wesentlich</em> — much; <em>etwas, ein bisschen, kaum</em> — slightly: <em><b>deutlich</b> teurer als</em></li><li><b>Gradual change:</b> <em><b>immer</b> + comparative</em>: <em>Es wird <b>immer wärmer</b>.</em></li><li><b>Almost equal:</b> <em>fast so … <b>wie</b>, nicht ganz so … <b>wie</b></em>; <b>equal:</b> <em>genauso … <b>wie</b></em></li></ul>' +
      '<p>The rule: comparative → <b>als</b>, so / genauso → <b>wie</b>. “Much” before a comparative is <em>viel</em>, never <em>sehr</em>.</p>'),
    tables: [table('Способы сравнить', 'Ways to compare', ['смысл', 'образец'], ['meaning', 'pattern'], [1],
      [['в два раза', 'doppelt so teuer wie'], ['вполовину', 'halb so teuer wie'], ['на 5 % больше', 'um 5 % höher als'], ['намного', 'weitaus / viel teurer als'], ['чуть-чуть', 'etwas teurer als'], ['всё больше', 'immer teurer']],
      [['twice as', 'doppelt so teuer wie'], ['half as', 'halb so teuer wie'], ['5 % more', 'um 5 % höher als'], ['much', 'weitaus / viel teurer als'], ['slightly', 'etwas teurer als'], ['more and more', 'immer teurer']])],
    examples: [
      ex('Dieses Jahr kamen [[dreimal so viele]] Besucher [[wie]] letztes Jahr.', 'В этом году посетителей было в три раза больше, чем в прошлом.', 'Three times as many visitors came this year as last year.'),
      ex('Die Miete ist [[um]] zwanzig Prozent gestiegen.', 'Аренда выросла на двадцать процентов.', 'The rent has gone up by twenty per cent.'),
      ex('Das Original ist [[weitaus]] besser [[als]] die Kopie.', 'Оригинал намного лучше копии.', 'The original is far better than the copy.'),
      ex('Die Schlange wurde [[immer länger]].', 'Очередь становилась всё длиннее.', 'The queue got longer and longer.'),
      ex('Der Film ist nicht [[halb so]] spannend [[wie]] das Buch.', 'Фильм и вполовину не так захватывает, как книга.', 'The film isn’t half as exciting as the book.')
    ],
    pitfalls: [
      pit('«в два раза больше»', '“twice as big”', '<span class="wrong">doppelt größer als</span> → <span class="right">doppelt so groß wie</span>', '<span class="wrong">doppelt größer als</span> → <span class="right">doppelt so groß wie</span>'),
      pit('sehr со сравнением', 'sehr with a comparative', '<span class="wrong">sehr besser</span> → <span class="right">viel besser</span>', '<span class="wrong">sehr besser</span> → <span class="right">viel besser</span>')
    ],
    drills: [
      ch('de-g-vergl-1', 'Berlin ist etwa doppelt so groß ___ Hamburg.', ['wie', 'denn', 'dass'], 'so … → wie.', 'so … → wie.'),
      ch('de-g-vergl-2', 'Der neue Drucker ist ___ schneller als der alte.', ['viel', 'sehr', 'so'], 'Со сравнительной степенью — viel.', 'viel goes with a comparative.'),
      ch('de-g-vergl-3', 'Die Tage werden ___ kürzer.', ['immer', 'mehr', 'so'], 'Постепенное изменение → immer + сравнительная степень.', 'Gradual change → immer + comparative.'),
      gap('de-g-vergl-4', 'Die Preise sind ___ fünf Prozent gesunken.', 'um', 'На сколько → um.', 'By how much → um.'),
      gap('de-g-vergl-5', 'Das zweite Bild ist deutlich teurer ___ das erste.', 'als', 'Сравнительная степень → als.', 'Comparative → als.'),
      ch('de-g-vergl-6', 'Er verdient dreimal ___ ich.', ['so viel wie', 'mehr als wie', 'so viel denn'], 'dreimal so viel wie.', 'dreimal so viel wie.'),
      ch('de-g-vergl-7', 'Der Test war nur ___ so schwer wie erwartet: ein Kinderspiel!', ['halb', 'Hälfte', 'halber'], 'halb so … wie — «вполовину».', 'halb so … wie = half as … as.'),
      ord('de-g-vergl-8', 'Её чемодан вдвое тяжелее моего.', 'Her suitcase is twice as heavy as mine.', ['Ihr Koffer', 'ist', 'doppelt', 'so', 'schwer', 'wie', 'meiner.'], 'doppelt so + прилагательное + wie.', 'doppelt so + adjective + wie.', ['Doppelt so schwer wie meiner ist ihr Koffer.', 'Doppelt so schwer ist ihr Koffer wie meiner.'])
    ]
  });

  /* ---------- C1 · what comes first ---------- */
  lesson('What comes first: Den kenne ich, Gewusst habe ich es nicht', {
    id: 'vorfeld', level: 'C1',
    title: b('Первое место: чем начать предложение', 'The first position: how to open a sentence'),
    summary: b('Перед глаголом может стоять почти любой член предложения. Первое место связывает с предыдущим или выделяет.', 'Almost any element can stand before the verb. The first position links back or adds emphasis.'),
    explanation: b(
      '<p>Глагол в главном предложении стоит вторым, а <b>первое место</b> свободно. Говорящий ставит туда:</p>' +
      '<ul><li><b>то, о чём уже шла речь</b> — для связи: <em>Kennst du Paul? — <b>Den</b> kenne ich seit Jahren.</em></li><li><b>то, что противопоставляется</b>: <em><b>Kaffee</b> trinke ich gern, <b>Tee</b> nie.</em></li><li><b>то, что подчёркивается</b> — даже часть сказуемого: <em><b>Gelogen</b> hat er nicht. <b>Schön</b> ist das nicht.</em></li><li><b>рамку</b>: время, место, придаточное: <em><b>Als ich kam</b>, war alles vorbei.</em></li></ul>' +
      '<p>На первом месте — только <b>один</b> член предложения, подлежащее уходит за глагол. Безударное <em>es</em> в роли дополнения туда не ставят: вместо него берут <b>das</b>: <em><b>Das</b> weiß ich nicht.</em></p>' +
      '<p>Союзы <em>und, aber, oder, denn, sondern</em> места не занимают: <em>Aber <b>das</b> wusste ich.</em></p>',
      '<p>The verb of a main clause is second, but the <b>first position</b> is free. Speakers put there:</p>' +
      '<ul><li><b>what was just mentioned</b>, to link back: <em>Kennst du Paul? — <b>Den</b> kenne ich seit Jahren.</em></li><li><b>what is being contrasted</b>: <em><b>Kaffee</b> trinke ich gern, <b>Tee</b> nie.</em></li><li><b>what is being stressed</b>, even part of the predicate: <em><b>Gelogen</b> hat er nicht. <b>Schön</b> ist das nicht.</em></li><li><b>a frame</b>: time, place or a clause: <em><b>Als ich kam</b>, war alles vorbei.</em></li></ul>' +
      '<p>Only <b>one</b> element fits there, and the subject moves behind the verb. Unstressed <em>es</em> as an object cannot go first; use <b>das</b> instead: <em><b>Das</b> weiß ich nicht.</em></p>' +
      '<p>The conjunctions <em>und, aber, oder, denn, sondern</em> do not count: <em>Aber <b>das</b> wusste ich.</em></p>'),
    tables: [table('Нейтрально и выразительно', 'Neutral and marked', ['нейтрально', 'с выделением'], ['neutral', 'marked'], [0, 1],
      [['Ich kenne den Mann nicht.', 'Den Mann kenne ich nicht.'], ['Er hat das nicht gewollt.', 'Gewollt hat er das nicht.'], ['Man findet so etwas selten.', 'So etwas findet man selten.'], ['Ich weiß es nicht.', 'Das weiß ich nicht.']])],
    examples: [
      ex('[[Diesen Fehler]] mache ich nie wieder.', 'Такой ошибки я больше не допущу.', 'That’s a mistake I’ll never make again.'),
      ex('[[Verstanden]] habe ich kein Wort.', 'Понять я не понял ни слова.', 'I didn’t understand a single word.'),
      ex('Sein neues Buch? [[Das]] lese ich gerade.', 'Его новая книга? Как раз её читаю.', 'His new book? I’m reading it right now.'),
      ex('[[Mit so einer Antwort]] hatte sie nicht gerechnet.', 'На такой ответ она не рассчитывала.', 'She hadn’t expected an answer like that.'),
      ex('[[Billig]] war der Urlaub nicht.', 'Дешёвым этот отпуск не назовёшь.', 'It wasn’t a cheap holiday, that’s for sure.')
    ],
    pitfalls: [
      pit('Два члена перед глаголом', 'Two elements before the verb', '<span class="wrong">Gestern ich habe ihn gesehen.</span> → <span class="right">Gestern habe ich ihn gesehen.</span>', '<span class="wrong">Gestern ich habe ihn gesehen.</span> → <span class="right">Gestern habe ich ihn gesehen.</span>'),
      pit('es-дополнение в начале', 'Object es in first position', '<span class="wrong">Es habe ich nicht gewusst.</span> → <span class="right">Das habe ich nicht gewusst.</span>', '<span class="wrong">Es habe ich nicht gewusst.</span> → <span class="right">Das habe ich nicht gewusst.</span>')
    ],
    drills: [
      ch('de-g-vorf-1', '„Magst du Oliven?“ – „___ mag ich überhaupt nicht.“', ['Die', 'Es', 'Ihnen'], 'Связь с предыдущим: die (= Oliven), Akkusativ.', 'It links back: die (= Oliven), accusative.'),
      ch('de-g-vorf-2', 'Den Schlüssel ___.', ['habe ich verloren', 'ich habe verloren', 'verloren ich habe'], 'После первого члена сразу глагол, затем подлежащее.', 'After the first element comes the verb, then the subject.'),
      ch('de-g-vorf-3', 'Welcher Satz betont, dass er nicht gelogen hat?', ['Gelogen hat er nicht.', 'Er nicht hat gelogen.', 'Gelogen er hat nicht.'], 'Partizip на первом месте, hat — на втором.', 'The participle is first and hat second.'),
      gap('de-g-vorf-4', '„Er heiratet wieder.“ – „___ habe ich gewusst!“ (es)', 'Das', 'es-дополнение не стоит первым → das.', 'Object es cannot come first → das.'),
      gap('de-g-vorf-5', '___ Film habe ich schon dreimal gesehen. (dieser)', 'Diesen', 'Дополнение остаётся в Akkusativ и на первом месте.', 'The object stays accusative even in first position.'),
      ch('de-g-vorf-6', 'Aber ___ ihm nicht erzählt.', ['das habe ich', 'habe das ich', 'das ich habe'], 'aber места не занимает: das — первое, habe — второе.', 'aber does not count: das is first, habe second.'),
      ch('de-g-vorf-7', 'Weil es regnete, ___.', ['blieben wir zu Hause', 'wir blieben zu Hause', 'zu Hause blieben'], 'Придаточное занимает первое место → сразу глагол.', 'The clause fills the first position, so the verb follows.'),
      ord('de-g-vorf-8', 'Этому человеку я не верю (начните с «этому человеку»).', 'This man I don’t believe (start with “this man”).', ['Diesem', 'Mann', 'glaube', 'ich', 'nicht.'], 'glauben + Dativ; дополнение выделено на первом месте.', 'glauben + dative; the object is stressed in first position.')
    ]
  });

  /* ---------- C1 · leaving words out ---------- */
  lesson('Leaving words out: Vor- und Nachteile', {
    id: 'auslassung', level: 'C1',
    title: b('Что можно опустить: Vor- und Nachteile', 'What can be left out: Vor- und Nachteile'),
    summary: b('Повторяющуюся часть слова заменяет дефис, а повторяющийся глагол или подлежащее после und просто опускают.', 'A hyphen replaces a repeated part of a word; a repeated verb or subject after und is simply left out.'),
    explanation: b(
      '<ul><li><b>Общая вторая часть сложного слова:</b> <em>Vor<b>-</b> und Nachteile</em> = Vorteile und Nachteile, <em>ein<b>-</b> bis zweimal</em>, <em>be<b>-</b> und entladen</em>. Дефис стоит сразу после первой части.</li><li><b>Общая первая часть:</b> <em>Gartenmöbel und <b>-</b>geräte</em> = Gartenmöbel und Gartengeräte.</li><li><b>Общее подлежащее:</b> <em>Er stand auf und (er) ging.</em> Но если на первом месте другой член, подлежащее повторяют: <em>Er stand auf, und dann ging <b>er</b>.</em></li><li><b>Общий глагол:</b> <em>Ich trinke Tee und sie (trinkt) Kaffee.</em></li></ul>' +
      '<p>У опущенного глагола может быть другое личное окончание (<em>ich trinke … sie trinkt</em>), но <b>падеж</b> общего дополнения должен совпадать. Если он разный, повторите местоимение: <em>Ich habe <b>ihn</b> gesehen und <b>ihm</b> gewinkt.</em></p>' +
      '<p>Артикль повторяют, если речь о разных людях: <em><b>der</b> Autor und <b>der</b> Regisseur</em> (двое), <em>der Autor und Regisseur</em> (один человек).</p>',
      '<ul><li><b>A shared second part of a compound:</b> <em>Vor<b>-</b> und Nachteile</em> = Vorteile und Nachteile, <em>ein<b>-</b> bis zweimal</em>, <em>be<b>-</b> und entladen</em>. The hyphen directly follows the first part.</li><li><b>A shared first part:</b> <em>Gartenmöbel und <b>-</b>geräte</em> = Gartenmöbel und Gartengeräte.</li><li><b>A shared subject:</b> <em>Er stand auf und (er) ging.</em> But if something else comes first, repeat the subject: <em>Er stand auf, und dann ging <b>er</b>.</em></li><li><b>A shared verb:</b> <em>Ich trinke Tee und sie (trinkt) Kaffee.</em></li></ul>' +
      '<p>A dropped verb may have a different personal ending (<em>ich trinke … sie trinkt</em>), but a shared object must be in the same <b>case</b>. If the case changes, repeat the pronoun: <em>Ich habe <b>ihn</b> gesehen und <b>ihm</b> gewinkt.</em></p>' +
      '<p>Repeat the article for two different people: <em><b>der</b> Autor und <b>der</b> Regisseur</em> (two people), <em>der Autor und Regisseur</em> (one person).</p>'),
    tables: [table('Полная и краткая форма', 'Full and short form', ['полная', 'краткая'], ['full', 'short'], [0, 1],
      [['Eingang und Ausgang', 'Ein- und Ausgang'], ['Haupteingang und Nebeneingang', 'Haupt- und Nebeneingang'], ['Kinderbücher und Kinderspiele', 'Kinderbücher und -spiele'], ['dreimal bis viermal', 'drei- bis viermal']])],
    examples: [
      ex('Alles hat seine [[Vor- und Nachteile]].', 'У всего есть свои плюсы и минусы.', 'Everything has its pros and cons.'),
      ex('Der Laden verkauft [[Damen- und Herrenschuhe]].', 'В магазине продают женскую и мужскую обувь.', 'The shop sells men’s and women’s shoes.'),
      ex('Ich gehe [[zwei- bis dreimal]] pro Woche schwimmen.', 'Я хожу плавать два-три раза в неделю.', 'I go swimming two or three times a week.'),
      ex('Sie nahm den Mantel [[und ging]].', 'Она взяла пальто и ушла.', 'She took her coat and left.'),
      ex('Er spielt Geige [[und seine Schwester Cello]].', 'Он играет на скрипке, а его сестра — на виолончели.', 'He plays the violin and his sister the cello.')
    ],
    pitfalls: [
      pit('Забытый дефис', 'A missing hyphen', '<span class="wrong">Vor und Nachteile</span> → <span class="right">Vor- und Nachteile</span>', '<span class="wrong">Vor und Nachteile</span> → <span class="right">Vor- und Nachteile</span>'),
      pit('Разный падеж', 'Different cases', '<span class="wrong">Ich habe ihn gesehen und gewinkt.</span> (хотели сказать «помахал ему») → <span class="right">Ich habe ihn gesehen und ihm gewinkt.</span>', '<span class="wrong">Ich habe ihn gesehen und gewinkt.</span> (meaning “waved to him”) → <span class="right">Ich habe ihn gesehen und ihm gewinkt.</span>')
    ],
    drills: [
      ch('de-g-ausl-1', 'Sommerkleidung und Winterkleidung → ___', ['Sommer- und Winterkleidung', 'Sommer und Winterkleidung', 'Sommerkleidung- und Winter'], 'Общая вторая часть → дефис после первой.', 'A shared second part → hyphen after the first part.'),
      ch('de-g-ausl-2', 'Büromöbel und Bürogeräte → ___', ['Büromöbel und -geräte', 'Büro- und Möbelgeräte', 'Büromöbel- und geräte'], 'Общая первая часть → дефис перед второй.', 'A shared first part → hyphen before the second part.'),
      gap('de-g-ausl-3', 'Hinfahrt und Rückfahrt → ___ und Rückfahrt', 'Hin-', 'Вторую часть -fahrt заменяет дефис.', 'The hyphen replaces -fahrt.'),
      ch('de-g-ausl-4', 'Ich habe sie angerufen und ___ alles erklärt.', ['ihr', 'sie', 'ihn'], 'anrufen + Akkusativ (sie), erklären + Dativ (ihr) → падеж разный, нужна новая форма.', 'anrufen + accusative (sie), erklären + dative (ihr) → the case changes, so a new form is needed.'),
      ch('de-g-ausl-5', 'Welche Formulierung meint eine einzige Person?', ['der Sänger und Komponist', 'der Sänger und der Komponist', 'der Sänger sowie der Komponist'], 'Один артикль — один человек.', 'One article — one person.'),
      ch('de-g-ausl-6', 'Sie kam herein, und plötzlich ___.', ['lachte sie', 'sie lachte', 'lachte'], 'На первом месте plötzlich → подлежащее нужно повторить за глаголом.', 'plötzlich comes first, so the subject has to be repeated after the verb.'),
      gap('de-g-ausl-7', 'zweistündig bis dreistündig → ___ bis dreistündig', 'zwei-', 'Общую часть -stündig заменяет дефис.', 'The hyphen replaces the shared part -stündig.'),
      ord('de-g-ausl-8', 'Я заказываю рыбу, а он — мясо.', 'I’m ordering fish and he’s having meat.', ['Ich', 'bestelle', 'Fisch', 'und', 'er', 'Fleisch.'], 'Общий глагол bestellt во второй части опущен.', 'The shared verb bestellt is left out in the second part.')
    ]
  });
})();
