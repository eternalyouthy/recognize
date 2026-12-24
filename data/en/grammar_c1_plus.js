/* English GRAMMAR · seven B2–C1 lessons: make / let / get / help, as if & as though, dependent prepositions, the with places,
 * gradable & extreme adjectives, emphatic do, agreement (the team is / are). British spelling. Explanations ru + de inline. Drill ids are permanent. */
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
  function ord(id, qru, qde, tokens, ru, de) {
    return { id: id, kind: 'reorder', q: b('Соберите: «' + qru + '»', 'Bilde den Satz: „' + qde + '“'), tokens: tokens, answer: tokens.join(' '), explain: b(ru, de) };
  }
  function table(cru, cde, hru, hde, cols, rru, rde) { return { caption: b(cru, cde), head: b(hru, hde), deCols: cols, rows: b(rru, rde) }; }
  function lesson(name, page) {
    pack.config.TOPICS.grammar.push({ id: page.id, name: name, level: page.level });
    GT.registerGrammar(page);
  }

  /* ---------- B2 · make / let / get / help ---------- */
  lesson('make, let, get, help: who makes whom do what', {
    id: 'make-let-get', level: 'B2',
    title: 'Causative verbs: make, let, have, get, help',
    summary: b('make / let / have + человек + глагол без to; get + человек + to; в пассиве made to do.', 'make / let / have + Person + Verb ohne to; get + Person + to; im Passiv made to do.'),
    explanation: b(
      '<p>Русские «заставить, разрешить, попросить, уговорить» по-английски — разные конструкции:</p>' +
      '<ul><li><b>make</b> sb <b>do</b> — заставить: <em>The film <b>made me cry</b>.</em></li><li><b>let</b> sb <b>do</b> — разрешить: <em><b>Let her finish</b>.</em></li><li><b>have</b> sb <b>do</b> — поручить: <em>I’ll <b>have my assistant call</b> you.</em></li><li><b>get</b> sb <b>to do</b> — уговорить, добиться: <em>I <b>got him to agree</b>.</em></li><li><b>help</b> sb <b>(to) do</b> — помочь, to необязательно</li></ul>' +
      '<p><b>Пассив:</b> у <em>make</em> появляется <b>to</b>: <em>We <b>were made to wait</b>.</em> У <em>let</em> пассива нет, вместо него <b>be allowed to</b>: <em>We were allowed to leave.</em></p>',
      '<p>Das deutsche „lassen“ hat im Englischen mehrere Entsprechungen:</p>' +
      '<ul><li><b>make</b> sb <b>do</b> — zwingen, bewirken: <em>The film <b>made me cry</b>.</em></li><li><b>let</b> sb <b>do</b> — erlauben, zulassen: <em><b>Let her finish</b>.</em></li><li><b>have</b> sb <b>do</b> — beauftragen: <em>I’ll <b>have my assistant call</b> you.</em></li><li><b>get</b> sb <b>to do</b> — dazu bringen: <em>I <b>got him to agree</b>.</em></li><li><b>help</b> sb <b>(to) do</b> — helfen, to ist freiwillig</li></ul>' +
      '<p><b>Passiv:</b> Bei <em>make</em> kommt <b>to</b> dazu: <em>We <b>were made to wait</b>.</em> <em>let</em> hat hier kein Passiv, dafür steht <b>be allowed to</b>: <em>We were allowed to leave.</em></p>'),
    tables: [table('Без to или с to', 'Ohne oder mit to', ['глагол', 'модель', 'пример'], ['Verb', 'Muster', 'Beispiel'], [0, 1, 2],
      [['make', 'make sb do', 'She made me laugh.'], ['let', 'let sb do', 'They let us stay.'], ['have', 'have sb do', 'He had the porter bring it up.'], ['get', 'get sb to do', 'I got them to listen.'], ['be made', 'be made to do', 'He was made to apologise.']],
      [['make', 'make sb do', 'She made me laugh.'], ['let', 'let sb do', 'They let us stay.'], ['have', 'have sb do', 'He had the porter bring it up.'], ['get', 'get sb to do', 'I got them to listen.'], ['be made', 'be made to do', 'He was made to apologise.']])],
    examples: [
      ex('My parents [[made me practise]] every day.', 'Родители заставляли меня заниматься каждый день.', 'Meine Eltern ließen mich jeden Tag üben.'),
      ex('Don’t [[let him drive]] in this state.', 'Не давай ему садиться за руль в таком состоянии.', 'Lass ihn in diesem Zustand nicht fahren.'),
      ex('How did you [[get her to change]] her mind?', 'Как тебе удалось её переубедить?', 'Wie hast du sie dazu gebracht, ihre Meinung zu ändern?'),
      ex('We [[were made to wait]] for two hours.', 'Нас заставили ждать два часа.', 'Man ließ uns zwei Stunden warten.')
    ],
    pitfalls: [
      pit('make somebody to do', 'make somebody to do', '<span class="wrong">She made me to wait.</span> → <span class="right">She made me wait.</span> to появляется только в пассиве.', '<span class="wrong">She made me to wait.</span> → <span class="right">She made me wait.</span> to steht nur im Passiv.'),
      pit('let или leave', 'let oder leave', '<em>let</em> — «позволить», <em>leave</em> — «оставить»: <span class="right">Let me go. Leave me alone.</span>', '<em>let</em> = zulassen, <em>leave</em> = zurücklassen: <span class="right">Let me go. Leave me alone.</span>')
    ],
    drills: [
      ch('en-g-mlg-1', 'This song always makes me ___.', ['smile', 'to smile', 'smiling'], 'make sb do — без to.', 'make sb do — ohne to.'),
      ch('en-g-mlg-2', 'I finally got my son ___ his room.', ['to tidy', 'tidy', 'tidying up of'], 'get sb to do.', 'get sb to do.'),
      gap('en-g-mlg-3', 'They were made ___ sign the paper.', 'to', 'В пассиве make требует to.', 'Im Passiv verlangt make to.'),
      ch('en-g-mlg-4', '___ me know when you arrive.', ['Let', 'Leave', 'Make'], 'let me know — дай знать.', 'let me know = gib mir Bescheid.'),
      ch('en-g-mlg-5', 'I’ll have the receptionist ___ you a taxi.', ['call', 'to call', 'calls'], 'have sb do — поручить.', 'have sb do = beauftragen.'),
      ch('en-g-mlg-6', 'We ___ leave early yesterday.', ['were allowed to', 'were let', 'were let to'], 'У let нет такого пассива.', 'let hat hier kein Passiv.'),
      ord('en-g-mlg-7', 'Что заставило тебя передумать?', 'Was hat dich umgestimmt?', ['What', 'made', 'you', 'change', 'your', 'mind?'], 'made + you + change, без to.', 'made + you + change, ohne to.')
    ]
  });

  /* ---------- B2 · as if / as though ---------- */
  lesson('as if & as though: comparing with the unreal', {
    id: 'as-if', level: 'B2',
    title: 'As if, as though and like',
    summary: b('He talks as if he knew everything: прошедшая форма показывает, что это неправда.', 'He talks as if he knew everything: Die Vergangenheitsform zeigt, dass es nicht stimmt.'),
    explanation: b(
      '<p><b>as if / as though</b> — «как будто». Время глагола показывает, насколько это реально:</p>' +
      '<ul><li><b>Возможно, так и есть</b> → обычное время: <em>It looks as if it<b>’s going to</b> rain.</em></li><li><b>Неправда сейчас</b> → Past Simple / were: <em>He talks as if he <b>owned</b> the place.</em></li><li><b>Неправда в прошлом</b> → Past Perfect: <em>She looked as if she <b>had seen</b> a ghost.</em></li></ul>' +
      '<p>Для <em>be</em> в формальной речи — <b>were</b> для всех лиц: <em>as if I <b>were</b> a child</em>; в разговоре часто <em>was</em>.</p>' +
      '<p><b>like</b> вместо as if — очень частая разговорная форма: <em>It sounds <b>like</b> you had fun.</em> В письменной работе лучше <em>as if</em>.</p>',
      '<p><b>as if / as though</b> = „als ob“. Die Zeitform zeigt, wie real es ist:</p>' +
      '<ul><li><b>Vielleicht stimmt es</b> → normale Zeit: <em>It looks as if it<b>’s going to</b> rain.</em></li><li><b>Stimmt jetzt nicht</b> → Past Simple / were: <em>He talks as if he <b>owned</b> the place.</em></li><li><b>Stimmte damals nicht</b> → Past Perfect: <em>She looked as if she <b>had seen</b> a ghost.</em></li></ul>' +
      '<p>Bei <em>be</em> steht formell <b>were</b> in allen Personen: <em>as if I <b>were</b> a child</em>; gesprochen oft <em>was</em>.</p>' +
      '<p><b>like</b> statt as if ist in der Umgangssprache sehr häufig: <em>It sounds <b>like</b> you had fun.</em> Schriftlich besser <em>as if</em>.</p>'),
    examples: [
      ex('You look [[as if]] you need a holiday.', 'У тебя такой вид, будто тебе нужен отпуск.', 'Du siehst aus, als bräuchtest du Urlaub.'),
      ex('He spends money [[as if he were]] a millionaire.', 'Он тратит деньги так, будто он миллионер.', 'Er gibt Geld aus, als wäre er Millionär.'),
      ex('She acted [[as though nothing had happened]].', 'Она вела себя так, словно ничего не случилось.', 'Sie tat so, als wäre nichts passiert.'),
      ex('It sounds [[like]] you’ve had a rough day.', 'Похоже, у тебя был тяжёлый день.', 'Klingt, als hättest du einen harten Tag gehabt.')
    ],
    pitfalls: [
      pit('as he knew', 'as he knew', '<span class="wrong">He talks as he knew everything.</span> → <span class="right">He talks as if he knew everything.</span> Без if смысл другой.', '<span class="wrong">He talks as he knew everything.</span> → <span class="right">He talks as if he knew everything.</span> Ohne if ändert sich der Sinn.'),
      pit('as if … would', 'as if … would', '<span class="wrong">as if he would be ill</span> → <span class="right">as if he were ill</span>.', '„als wäre er krank“: <span class="wrong">as if he would be ill</span> → <span class="right">as if he were ill</span>.')
    ],
    drills: [
      ch('en-g-asif-1', 'He treats me as if I ___ a child. (I’m 30.)', ['were', 'am', 'would be'], 'Неправда сейчас → were.', 'Stimmt jetzt nicht → were.'),
      ch('en-g-asif-2', 'She looked as if she ___ all night. (She hadn’t slept.)', ['had been crying', 'would cry', 'cries'], 'Действие до момента в прошлом → Past Perfect.', 'Vorher in der Vergangenheit → Past Perfect.'),
      gap('en-g-asif-3', 'He behaves as ___ he were the boss.', 'if', 'as if (или as though).', 'as if (oder as though).', ['though']),
      ch('en-g-asif-4', 'Look at the sky. It looks as if it ___ rain.', ['’s going to', 'went to', 'had'], 'Вполне реально → обычное время.', 'Sehr wahrscheinlich → normale Zeit.'),
      ch('en-g-asif-5', 'Which one is informal?', ['It looks like we’re late.', 'It looks as if we’re late.', 'It looks as though we’re late.'], 'like + предложение — разговорное.', 'like + Satz ist umgangssprachlich.'),
      ord('en-g-asif-6', 'Он говорит так, будто всё знает.', 'Er redet, als wüsste er alles.', ['He', 'talks', 'as', 'if', 'he', 'knew', 'everything.'], 'knew — нереальное настоящее.', 'knew = irreale Gegenwart.')
    ]
  });

  /* ---------- B2 · dependent prepositions ---------- */
  lesson('Dependent prepositions: good at, depend on, married to', {
    id: 'dependent-prepositions', level: 'B2',
    title: 'Dependent prepositions',
    summary: b('Предлог после слова нужно учить вместе со словом: depend on, interested in, married to.', 'Die Präposition lernt man mit dem Wort zusammen: depend on, interested in, married to.'),
    explanation: b(
      '<p>После многих глаголов, прилагательных и существительных стоит один определённый предлог. Русский подсказывает неверно, поэтому учите <b>пары</b>:</p>' +
      '<ul><li><b>on</b>: depend on, rely on, insist on, concentrate on, congratulate sb on</li><li><b>in</b>: interested in, succeed in, believe in, result in, an increase in</li><li><b>at</b>: good at, bad at, surprised at, laugh at</li><li><b>of</b>: afraid of, proud of, aware of, capable of, accuse sb of, tired of</li><li><b>to</b>: married to, similar to, used to, listen to, a solution to, the key to</li><li><b>for</b>: responsible for, famous for, apologise for, apply for, a reason for</li><li><b>from</b>: suffer from, prevent sb from, different from</li><li><b>with</b>: fed up with, deal with, provide sb with</li></ul>' +
      '<p>После предлога глагол всегда в <b>-ing</b>: <em>She’s good at <b>solving</b> problems.</em></p>' +
      '<p>Без предлога: <b>discuss, enter, marry, answer, approach, contact</b>.</p>',
      '<p>Viele Verben, Adjektive und Nomen verlangen eine feste Präposition, oft eine andere als im Deutschen. Lerne <b>Paare</b>:</p>' +
      '<ul><li><b>on</b>: depend on, rely on, insist on, concentrate on, congratulate sb on</li><li><b>in</b>: interested in, succeed in, believe in, result in, an increase in</li><li><b>at</b>: good at, bad at, surprised at, laugh at</li><li><b>of</b>: afraid of, proud of, aware of, capable of, accuse sb of, tired of</li><li><b>to</b>: married to, similar to, used to, listen to, a solution to, the key to</li><li><b>for</b>: responsible for, famous for, apologise for, apply for, a reason for</li><li><b>from</b>: suffer from, prevent sb from, different from</li><li><b>with</b>: fed up with, deal with, provide sb with</li></ul>' +
      '<p>Nach der Präposition steht das Verb immer mit <b>-ing</b>: <em>She’s good at <b>solving</b> problems.</em></p>' +
      '<p>Ohne Präposition: <b>discuss, enter, marry, answer, approach, contact</b>.</p>'),
    tables: [table('Частые ловушки', 'Typische Fallen', ['неверно', 'верно'], ['falsch', 'richtig'], [0, 1],
      [['depend from', 'depend on'], ['married with', 'married to'], ['good in maths', 'good at maths'], ['discuss about it', 'discuss it'], ['afraid from', 'afraid of'], ['responsible of', 'responsible for']],
      [['depend from', 'depend on'], ['married with', 'married to'], ['good in maths', 'good at maths'], ['discuss about it', 'discuss it'], ['afraid from', 'afraid of'], ['responsible of', 'responsible for']])],
    examples: [
      ex('It [[depends on]] the weather.', 'Это зависит от погоды.', 'Das hängt vom Wetter ab.'),
      ex('He’s [[married to]] a pilot.', 'Он женат на лётчице.', 'Er ist mit einer Pilotin verheiratet.'),
      ex('Nothing can [[prevent us from]] going.', 'Ничто не помешает нам поехать.', 'Nichts kann uns davon abhalten zu fahren.'),
      ex('Is there [[a solution to]] this problem?', 'Есть ли решение у этой проблемы?', 'Gibt es eine Lösung für dieses Problem?')
    ],
    pitfalls: [
      pit('discuss about', 'discuss about', '<span class="wrong">We discussed about the plan.</span> → <span class="right">We discussed the plan.</span> Но: <em>a discussion <b>about</b> the plan</em>.', '<span class="wrong">We discussed about the plan.</span> → <span class="right">We discussed the plan.</span> Aber: <em>a discussion <b>about</b> the plan</em>.'),
      pit('of или about', 'of oder about', '<em>I’ve heard <b>of</b> him</em> — знаю, что такой есть; <em>I’ve heard <b>about</b> it</em> — мне рассказывали.', '<em>I’ve heard <b>of</b> him</em> = der Name sagt mir etwas; <em>I’ve heard <b>about</b> it</em> = man hat mir davon erzählt.')
    ],
    drills: [
      ch('en-g-dp-1', 'She’s really good ___ languages.', ['at', 'in', 'on'], 'good at.', 'good at.'),
      ch('en-g-dp-2', 'Who is responsible ___ the budget?', ['for', 'of', 'about'], 'responsible for.', 'responsible for.'),
      gap('en-g-dp-3', 'He was accused ___ stealing the car.', 'of', 'accuse sb of + -ing.', 'accuse sb of + -ing.'),
      ch('en-g-dp-4', 'Let’s ___ later.', ['discuss it', 'discuss about it', 'discuss on it'], 'discuss — без предлога.', 'discuss steht ohne Präposition.'),
      ch('en-g-dp-5', 'She insisted ___ for dinner.', ['on paying', 'to pay', 'in paying'], 'insist on + -ing.', 'insist on + -ing.'),
      gap('en-g-dp-6', 'There has been a sharp increase ___ prices.', 'in', 'an increase in.', 'an increase in.'),
      ord('en-g-dp-7', 'Мне надоело ждать.', 'Ich habe das Warten satt.', ['I’m', 'tired', 'of', 'waiting.'], 'tired of + -ing.', 'tired of + -ing.')
    ]
  });

  /* ---------- B2 · the with places ---------- */
  lesson('the or nothing: countries, rivers, hospitals, school', {
    id: 'the-places', level: 'B2',
    title: 'Articles with places and institutions',
    summary: b('the Alps, the Thames, the UK — но Mount Everest, Lake Geneva, France. in hospital — пациент, in the hospital — в здании.', 'the Alps, the Thames, the UK, aber Mount Everest, Lake Geneva, France. in hospital = als Patient, in the hospital = im Gebäude.'),
    explanation: b(
      '<p><b>С the:</b></p><ul><li>реки, моря, океаны, каналы: <em>the Thames, the Black Sea, the Pacific</em></li><li>горные цепи и группы островов: <em>the Alps, the Canaries</em></li><li>страны с нарицательным словом или во мн. числе: <em>the UK, the USA, the Czech Republic, the Netherlands</em></li><li>музеи, отели, театры: <em>the Louvre, the Ritz</em></li></ul>' +
      '<p><b>Без артикля:</b></p><ul><li>страны, города, континенты: <em>France, Oslo, Asia</em></li><li>отдельные горы, озёра, острова: <em>Mount Etna, Lake Como, Malta</em></li><li>улицы, парки, станции: <em>Oxford Street, Hyde Park, Victoria Station</em></li></ul>' +
      '<p><b>Учреждения:</b> по назначению — без артикля, просто здание — с the: <em>He’s <b>in prison</b></em> (сидит) — <em>She works <b>in the prison</b></em>. Так же: <em>at school, at university, in church, in bed, at sea</em>.</p>',
      '<p><b>Mit the:</b></p><ul><li>Flüsse, Meere, Ozeane, Kanäle: <em>the Thames, the Black Sea, the Pacific</em></li><li>Gebirge und Inselgruppen: <em>the Alps, the Canaries</em></li><li>Länder mit Gattungswort oder im Plural: <em>the UK, the USA, the Czech Republic, the Netherlands</em></li><li>Museen, Hotels, Theater: <em>the Louvre, the Ritz</em></li></ul>' +
      '<p><b>Ohne Artikel:</b></p><ul><li>Länder, Städte, Kontinente: <em>France, Oslo, Asia</em>, auch <em>Switzerland, Turkey</em></li><li>einzelne Berge, Seen, Inseln: <em>Mount Etna, Lake Como, Malta</em></li><li>Straßen, Parks, Bahnhöfe: <em>Oxford Street, Hyde Park, Victoria Station</em></li></ul>' +
      '<p><b>Institutionen:</b> Zweck ohne Artikel, Gebäude mit the: <em>He’s <b>in prison</b></em> (als Häftling) — <em>She works <b>in the prison</b></em>. Ebenso: <em>at school, at university, in church, in bed, at sea</em>.</p>'),
    tables: [table('the или ничего', 'the oder nichts', ['the', 'без артикля'], ['the', 'ohne Artikel'], [0, 1],
      [['the Rhine', 'Lake Constance'], ['the Alps', 'Mont Blanc'], ['the Netherlands', 'Switzerland'], ['the British Museum', 'Buckingham Palace'], ['the Canary Islands', 'Tenerife']],
      [['the Rhine', 'Lake Constance'], ['the Alps', 'Mont Blanc'], ['the Netherlands', 'Switzerland'], ['the British Museum', 'Buckingham Palace'], ['the Canary Islands', 'Tenerife']])],
    examples: [
      ex('We sailed down [[the Danube]] to Vienna.', 'Мы доплыли по Дунаю до Вены.', 'Wir fuhren auf der Donau bis nach Wien.'),
      ex('My aunt is [[in hospital]] with a broken hip.', 'Моя тётя лежит в больнице с переломом бедра.', 'Meine Tante liegt mit einer gebrochenen Hüfte im Krankenhaus.'),
      ex('They moved from Turkey to [[the Netherlands]].', 'Они переехали из Турции в Нидерланды.', 'Sie sind aus der Türkei in die Niederlande gezogen.'),
      ex('He climbed [[Mount Etna]] last summer.', 'Прошлым летом он поднялся на Этну.', 'Letzten Sommer hat er den Ätna bestiegen.')
    ],
    pitfalls: [
      pit('the Switzerland', 'the Switzerland', '<span class="right">Switzerland, Turkey, Ukraine</span> — без артикля.', 'Anders als im Deutschen („die Schweiz, die Türkei“): <span class="wrong">the Switzerland</span> → <span class="right">Switzerland</span>.'),
      pit('in hospital и in the hospital', 'in hospital, in the hospital', 'Это британская норма. В американском английском почти всегда <em>in <b>the</b> hospital</em>.', 'Das ist die britische Norm. Im amerikanischen Englisch heißt es fast immer <em>in <b>the</b> hospital</em>.')
    ],
    drills: [
      ch('en-g-thep-1', 'Berlin lies on ___.', ['the Spree', 'Spree', 'a Spree'], 'Реки — с the.', 'Flüsse mit the.'),
      ch('en-g-thep-2', 'They spent a week in ___.', ['Switzerland', 'the Switzerland', 'a Switzerland'], 'Название страны без the.', 'Kein Artikel bei Switzerland.'),
      ch('en-g-thep-3', 'The burglar was sent to ___ for three years.', ['prison', 'the prison', 'a prison'], 'По назначению → без артикля.', 'Als Häftling → ohne Artikel.'),
      ch('en-g-thep-4', 'The plumber is at ___ fixing the pipes.', ['the school', 'school', 'schools'], 'Просто здание → the.', 'Nur das Gebäude → the.'),
      gap('en-g-thep-5', 'She lives in ___ Netherlands.', 'the', 'Мн. число → the.', 'Plural → the.'),
      ch('en-g-thep-6', '___ is the deepest lake in the world.', ['Lake Baikal', 'The Lake Baikal', 'A Lake Baikal'], 'Озёра — без артикля.', 'Seen ohne Artikel.'),
      ord('en-g-thep-7', 'Альпы красивы зимой.', 'Die Alpen sind im Winter schön.', ['The', 'Alps', 'are', 'beautiful', 'in', 'winter.'], 'Горная цепь → the.', 'Gebirge → the.')
    ]
  });

  /* ---------- B2 · gradable & extreme adjectives ---------- */
  lesson('very cold but absolutely freezing', {
    id: 'extreme-adjectives', level: 'B2',
    title: 'Gradable and extreme adjectives',
    summary: b('very + cold, но absolutely + freezing. Крайние прилагательные уже содержат «очень».', 'very + cold, aber absolutely + freezing. Extreme Adjektive enthalten das „sehr“ schon.'),
    explanation: b(
      '<p><b>Обычные</b> прилагательные можно усиливать: <em>very / extremely / fairly / a bit <b>cold</b></em>.</p>' +
      '<p><b>Крайние</b> уже означают «очень …»: <em>freezing = very cold</em>. С ними — <b>absolutely, completely, totally, utterly</b>, но не very: <em><b>absolutely</b> freezing</em>.</p>' +
      '<p><b>really</b> подходит ко всем: <em>really cold, really freezing</em>.</p>' +
      '<p><b>quite</b> меняет смысл: <em>quite good</em> — «довольно», но <em>quite brilliant</em> — «совершенно».</p>' +
      '<p>Устойчивые пары: <em><b>bitterly</b> cold, <b>deeply</b> concerned, <b>highly</b> unlikely, <b>utterly</b> ridiculous, <b>wide</b> awake, <b>fast</b> asleep</em>.</p>',
      '<p><b>Normale</b> Adjektive lassen sich verstärken: <em>very / extremely / fairly / a bit <b>cold</b></em>.</p>' +
      '<p><b>Extreme</b> bedeuten schon „sehr …“: <em>freezing = very cold</em>. Dazu passen <b>absolutely, completely, totally, utterly</b>, aber nicht very: <em><b>absolutely</b> freezing</em>.</p>' +
      '<p><b>really</b> passt immer: <em>really cold, really freezing</em>.</p>' +
      '<p><b>quite</b> ändert die Bedeutung: <em>quite good</em> = „ziemlich“, aber <em>quite brilliant</em> = „absolut“.</p>' +
      '<p>Feste Paare: <em><b>bitterly</b> cold, <b>deeply</b> concerned, <b>highly</b> unlikely, <b>utterly</b> ridiculous, <b>wide</b> awake, <b>fast</b> asleep</em>.</p>'),
    tables: [table('Обычное → крайнее', 'Normal → extrem', ['very …', 'absolutely …'], ['very …', 'absolutely …'], [0, 1],
      [['hungry', 'starving'], ['tired', 'exhausted'], ['big', 'enormous'], ['small', 'tiny'], ['bad', 'awful, dreadful'], ['good', 'superb, brilliant'], ['angry', 'furious'], ['funny', 'hilarious'], ['dirty', 'filthy'], ['surprised', 'astonished']],
      [['hungry', 'starving'], ['tired', 'exhausted'], ['big', 'enormous'], ['small', 'tiny'], ['bad', 'awful, dreadful'], ['good', 'superb, brilliant'], ['angry', 'furious'], ['funny', 'hilarious'], ['dirty', 'filthy'], ['surprised', 'astonished']])],
    examples: [
      ex('I’m [[absolutely exhausted]].', 'Я совершенно вымотан.', 'Ich bin völlig erschöpft.'),
      ex('The show was [[absolutely hilarious]].', 'Шоу было уморительное.', 'Die Show war zum Schreien komisch.'),
      ex('It’s [[highly unlikely]] that he’ll come.', 'Крайне маловероятно, что он придёт.', 'Es ist höchst unwahrscheinlich, dass er kommt.'),
      ex('The kids were [[fast asleep]] by nine.', 'К девяти дети уже крепко спали.', 'Um neun schliefen die Kinder tief und fest.')
    ],
    pitfalls: [
      pit('very enormous', 'very enormous', '<span class="wrong">very enormous, very freezing</span> → <span class="right">absolutely enormous, really freezing</span>.', '<span class="wrong">very enormous, very freezing</span> → <span class="right">absolutely enormous, really freezing</span>.'),
      pit('absolutely good', 'absolutely good', '<span class="wrong">absolutely good</span> → <span class="right">very good / absolutely brilliant</span>.', '<span class="wrong">absolutely good</span> → <span class="right">very good / absolutely brilliant</span>.')
    ],
    drills: [
      ch('en-g-ext-1', 'I skipped lunch, I’m ___ starving.', ['absolutely', 'very', 'fairly'], 'starving — крайнее → absolutely.', 'starving ist extrem → absolutely.'),
      ch('en-g-ext-2', 'The soup is ___ hot, be careful.', ['very', 'absolutely', 'utterly'], 'hot — обычное → very.', 'hot ist normal → very.'),
      ch('en-g-ext-3', 'very angry = ', ['furious', 'filthy', 'fearless'], 'furious — в ярости.', 'furious = wütend, außer sich.'),
      gap('en-g-ext-4', 'Don’t wake her, she’s ___ asleep.', 'fast', 'fast asleep — крепко спит.', 'fast asleep = tief schlafend.', ['sound']),
      ch('en-g-ext-5', 'It was a ___ cold night.', ['bitterly', 'highly', 'deeply'], 'bitterly cold — устойчиво.', 'bitterly cold ist ein festes Paar.'),
      ch('en-g-ext-6', 'We are ___ concerned about the results.', ['deeply', 'fast', 'wide'], 'deeply concerned.', 'deeply concerned.'),
      ord('en-g-ext-7', 'Вид был просто потрясающий.', 'Die Aussicht war absolut großartig.', ['The', 'view', 'was', 'absolutely', 'superb.'], 'absolutely + superb.', 'absolutely + superb.')
    ]
  });

  /* ---------- C1 · emphatic do ---------- */
  lesson('Emphatic do: I do understand', {
    id: 'emphatic-do', level: 'C1',
    title: 'Emphatic do and stressed auxiliaries',
    summary: b('do / does / did + инфинитив усиливает утверждение: I do like it. Соответствует русскому «ведь, правда, всё-таки».', 'do / does / did + Infinitiv verstärkt die Aussage: I do like it. Entspricht „doch, wirklich, sehr wohl“.'),
    explanation: b(
      '<p>В утверждениях Present и Past Simple обычно нет вспомогательного глагола. Если добавить <b>do / does / did</b> и выделить голосом, получится усиление:</p>' +
      '<ul><li><b>возражение:</b> <em>You never listen! — I <b>do</b> listen!</em></li><li><b>контраст:</b> <em>It’s small, but it <b>does</b> have a balcony.</em></li><li><b>искренность:</b> <em>I <b>do</b> apologise. I <b>do</b> hope you’ll come.</em></li><li><b>вежливое приглашение:</b> <em><b>Do</b> sit down. <b>Do</b> have some cake.</em></li></ul>' +
      '<p>Смысловой глагол возвращается в начальную форму: <em>He <b>did go</b></em>, не <em>did went</em>.</p>' +
      '<p>В остальных временах просто ударяют вспомогательный, без сокращения: <em>I <b>have</b> tried! She <b>is</b> coming.</em></p>',
      '<p>Aussagen im Present und Past Simple haben normalerweise kein Hilfsverb. Fügt man <b>do / does / did</b> hinzu und betont es, wird die Aussage verstärkt:</p>' +
      '<ul><li><b>Widerspruch:</b> <em>You never listen! — I <b>do</b> listen!</em></li><li><b>Gegensatz:</b> <em>It’s small, but it <b>does</b> have a balcony.</em></li><li><b>Nachdruck, Aufrichtigkeit:</b> <em>I <b>do</b> apologise. I <b>do</b> hope you’ll come.</em></li><li><b>höfliche Aufforderung:</b> <em><b>Do</b> sit down. <b>Do</b> have some cake.</em></li></ul>' +
      '<p>Das Vollverb steht im Infinitiv: <em>He <b>did go</b></em>, nicht <em>did went</em>.</p>' +
      '<p>In anderen Zeiten betont man einfach das Hilfsverb und kürzt es nicht: <em>I <b>have</b> tried! She <b>is</b> coming.</em></p>'),
    examples: [
      ex('I [[do understand]] your concerns.', 'Я правда понимаю ваши опасения.', 'Ich verstehe Ihre Bedenken durchaus.'),
      ex('She [[did warn]] us, to be fair.', 'Справедливости ради, она нас предупреждала.', 'Fairerweise muss man sagen: Sie hat uns gewarnt.'),
      ex('The flat [[does need]] some work, but I love it.', 'Квартире, конечно, нужен ремонт, но я её обожаю.', 'Die Wohnung muss zwar renoviert werden, aber ich liebe sie.'),
      ex('[[Do come]] and see us soon!', 'Обязательно приезжайте к нам!', 'Kommt uns doch bald besuchen!')
    ],
    pitfalls: [
      pit('did went', 'did went', '<span class="wrong">I did told you.</span> → <span class="right">I did tell you.</span>', '<span class="wrong">I did told you.</span> → <span class="right">I did tell you.</span>'),
      pit('Не в каждой фразе', 'Nicht in jedem Satz', 'Без контраста усиление звучит странно: <em>I get up at seven</em>, а не <em>I do get up at seven</em>.', 'Ohne Gegensatz klingt es seltsam: <em>I get up at seven</em>, nicht <em>I do get up at seven</em>.')
    ],
    drills: [
      ch('en-g-edo-1', '“You didn’t call!” — “I ___! You didn’t pick up.”', ['did call', 'did called', 'do called'], 'did + инфинитив.', 'did + Infinitiv.'),
      ch('en-g-edo-2', 'He’s strict, but he ___ care about his students.', ['does', 'do', 'is'], '3-е лицо → does.', '3. Person → does.'),
      gap('en-g-edo-3', '___ take a seat, please. (polite invitation)', 'Do', 'Do + императив — радушное приглашение.', 'Do + Imperativ = freundliche Einladung.'),
      ch('en-g-edo-4', 'I ___ hope it isn’t serious.', ['do', 'am', 'does'], 'Искренняя надежда → do hope.', 'Aufrichtige Hoffnung → do hope.'),
      ch('en-g-edo-5', 'Which sentence is correct?', ['She did tell me.', 'She did told me.', 'She does told me.'], 'После did — tell.', 'Nach did steht tell.'),
      ord('en-g-edo-6', 'Я ведь закрыл дверь!', 'Ich habe die Tür doch abgeschlossen!', ['I', 'did', 'lock', 'the', 'door!'], 'did + lock.', 'did + lock.')
    ]
  });

  /* ---------- C1 · agreement ---------- */
  lesson('The team is or are? Tricky agreement', {
    id: 'agreement-c1', level: 'C1',
    title: 'Subject–verb agreement in tricky cases',
    summary: b('the team is / are, the police are, neither of them is, ten miles is, a number of people are — но the number of people is.', 'the team is / are, the police are, neither of them is, ten miles is, a number of people are, aber the number of people is.'),
    explanation: b(
      '<ul><li><b>Коллективы</b> (team, government, family, staff, company): в британском можно оба числа. <em>The team <b>is</b> strong</em> — единое целое; <em>The team <b>are</b> arguing</em> — отдельные люди. В американском обычно единственное.</li><li><b>Всегда множественное:</b> <em>the police <b>are</b>, people <b>are</b>, cattle <b>are</b></em>.</li><li><b>Всегда единственное</b> несмотря на -s: <em>news, physics, maths, the United States <b>is</b></em>.</li><li><b>Количество как целое:</b> <em>Ten miles <b>is</b> a long way. Fifty pounds <b>is</b> too much.</em></li><li><b>each, every, either, neither, everyone</b> — единственное: <em>Neither of the answers <b>is</b> right.</em></li><li><b>a number of</b> + мн.: <em>A number of people <b>are</b> waiting.</em> <b>the number of</b> + ед.: <em>The number of accidents <b>is</b> falling.</em></li><li><b>either … or, neither … nor:</b> глагол по ближайшему слову: <em>Neither the coach nor the players <b>were</b> happy.</em></li></ul>',
      '<ul><li><b>Kollektive</b> (team, government, family, staff, company): im britischen Englisch beides. <em>The team <b>is</b> strong</em> = als Einheit; <em>The team <b>are</b> arguing</em> = einzelne Personen. Amerikanisch meist Singular.</li><li><b>Immer Plural:</b> <em>the police <b>are</b>, people <b>are</b>, cattle <b>are</b></em>.</li><li><b>Immer Singular</b> trotz -s: <em>news, physics, maths, the United States <b>is</b></em>.</li><li><b>Mengen als Einheit:</b> <em>Ten miles <b>is</b> a long way. Fifty pounds <b>is</b> too much.</em></li><li><b>each, every, either, neither, everyone</b> im Singular: <em>Neither of the answers <b>is</b> right.</em></li><li><b>a number of</b> + Plural: <em>A number of people <b>are</b> waiting.</em> <b>the number of</b> + Singular: <em>The number of accidents <b>is</b> falling.</em></li><li><b>either … or, neither … nor:</b> Das Verb richtet sich nach dem näheren Wort: <em>Neither the coach nor the players <b>were</b> happy.</em></li></ul>'),
    examples: [
      ex('The police [[are]] looking for a witness.', 'Полиция ищет свидетеля.', 'Die Polizei sucht einen Zeugen.'),
      ex('[[The number of]] tourists [[has]] doubled.', 'Число туристов удвоилось.', 'Die Zahl der Touristen hat sich verdoppelt.'),
      ex('Two weeks [[isn’t]] long enough.', 'Двух недель недостаточно.', 'Zwei Wochen sind nicht genug.'),
      ex('Neither of my brothers [[drives]].', 'Ни один из моих братьев не водит.', 'Keiner meiner beiden Brüder fährt Auto.')
    ],
    pitfalls: [
      pit('The police is', 'The police is', '<span class="wrong">The police is coming.</span> → <span class="right">The police are coming.</span> Один человек — <em>a police officer</em>.', 'Anders als „die Polizei kommt“: <span class="wrong">The police is coming.</span> → <span class="right">The police are coming.</span>'),
      pit('One of the …', 'One of the …', '<span class="right">One of my friends <b>lives</b> in Rome.</span> Глагол согласуется с one, а не с friends.', '<span class="right">One of my friends <b>lives</b> in Rome.</span> Das Verb richtet sich nach one, nicht nach friends.')
    ],
    drills: [
      ch('en-g-agr-1', 'The police ___ arrived.', ['have', 'has', 'is'], 'police → мн. число.', 'police → Plural.'),
      ch('en-g-agr-2', 'A number of students ___ complained.', ['have', 'has', 'is'], 'a number of → мн. число.', 'a number of → Plural.'),
      ch('en-g-agr-3', 'The number of students ___ growing.', ['is', 'are', 'have been'], 'the number of → ед. число.', 'the number of → Singular.'),
      gap('en-g-agr-4', 'Twenty pounds ___ too much for a sandwich. (be, present)', 'is', 'Сумма как целое → is.', 'Betrag als Einheit → is.'),
      ch('en-g-agr-5', 'One of the windows ___ broken.', ['is', 'are', 'were'], 'Согласование с one.', 'Kongruenz mit one.'),
      ch('en-g-agr-6', 'Neither the manager nor the employees ___ told.', ['were', 'was', 'is'], 'По ближайшему: employees → were.', 'Nach dem näheren Wort: employees → were.'),
      ch('en-g-agr-7', 'Physics ___ never interested me.', ['has', 'have', 'are'], 'physics → ед. число.', 'physics → Singular.')
    ]
  });

  /* ---------- extra tables & practice for the lessons above ---------- */
  function more(id, drills, tables) {
    var g = pack.grammar[id];
    if (!g) return;
    drills.forEach(function (d) { GT.registerDrill(d, 'grammar', id); g.drills.push(d); });
    if (tables) g.tables = (g.tables || []).concat(tables);
  }
  more('make-let-get', [
    ch('en-g-mlg-8', 'Can you help me ___ this sofa?', ['move', 'moving', 'moved'], 'help sb (to) do.', 'help sb (to) do.'),
    ch('en-g-mlg-9', 'What ___ you think he’s lying?', ['makes', 'lets', 'gets'], 'What makes you think …? — «Почему ты думаешь …?»', 'What makes you think …? = Wie kommst du darauf …?')
  ]);
  more('as-if', [
    ch('en-g-asif-7', 'Don’t look at me as though I ___ mad!', ['were', 'would be', 'be'], 'as though + were — это неправда.', 'as though + were: Es stimmt nicht.'),
    ch('en-g-asif-8', 'The room looked as if a bomb ___ it.', ['had hit', 'hits', 'would hit'], 'Воображаемое событие раньше → Past Perfect.', 'Vorgestelltes früheres Ereignis → Past Perfect.')
  ], [table('Какое время после as if', 'Welche Zeit nach as if', ['ситуация', 'форма', 'пример'], ['Situation', 'Form', 'Beispiel'], [1, 2],
    [['похоже на правду', 'present', 'It looks as if he’s asleep.'], ['неправда сейчас', 'past simple / were', 'He acts as if he were asleep.'], ['неправда раньше', 'past perfect', 'He looked as if he had slept in his clothes.']],
    [['wahrscheinlich wahr', 'present', 'It looks as if he’s asleep.'], ['jetzt nicht wahr', 'past simple / were', 'He acts as if he were asleep.'], ['früher nicht wahr', 'past perfect', 'He looked as if he had slept in his clothes.']])]);
  more('dependent-prepositions', [
    ch('en-g-dp-8', 'She’s been married ___ Tom for ten years.', ['to', 'with', 'by'], 'married to.', 'married to, nicht with.'),
    ch('en-g-dp-9', 'He apologised ___ late.', ['for being', 'to be', 'about be'], 'apologise for + -ing.', 'apologise for + -ing.')
  ]);
  more('the-places', [
    ch('en-g-thep-8', 'We crossed ___ by ferry.', ['the Baltic Sea', 'Baltic Sea', 'a Baltic Sea'], 'Моря — с the.', 'Meere mit the.'),
    ch('en-g-thep-9', 'She’s still in ___; she got up late yesterday too.', ['bed', 'the bed', 'a bed'], 'in bed — «в постели, спит».', 'in bed = im Bett (zum Schlafen), ohne Artikel.')
  ]);
  more('extreme-adjectives', [
    ch('en-g-ext-8', 'very small = ', ['tiny', 'filthy', 'huge'], 'tiny — крошечный.', 'tiny = winzig.'),
    ch('en-g-ext-9', 'It’s ___ unlikely that they’ll win.', ['highly', 'absolutely', 'bitterly'], 'highly unlikely — устойчиво.', 'highly unlikely ist ein festes Paar.')
  ]);
  more('emphatic-do', [
    ch('en-g-edo-7', '“Why don’t you like jazz?” — “But I ___ like it!”', ['do', 'did', 'am'], 'Возражение в настоящем → do.', 'Widerspruch im Präsens → do.'),
    ch('en-g-edo-8', 'He didn’t win, but he ___ finish the race.', ['did', 'does', 'had'], 'Контраст в прошлом → did.', 'Gegensatz in der Vergangenheit → did.')
  ], [table('Обычно → с усилением', 'Neutral → betont', ['обычно', 'с усилением'], ['neutral', 'betont'], [0, 1],
    [['I like it.', 'I do like it.'], ['She works hard.', 'She does work hard.'], ['He told me.', 'He did tell me.'], ['Come in!', 'Do come in!'], ['I’ve tried.', 'I HAVE tried.']],
    [['I like it.', 'I do like it.'], ['She works hard.', 'She does work hard.'], ['He told me.', 'He did tell me.'], ['Come in!', 'Do come in!'], ['I’ve tried.', 'I HAVE tried.']])]);
  more('agreement-c1', [
    ch('en-g-agr-8', 'Each of the rooms ___ its own bathroom.', ['has', 'have', 'are having'], 'each of → ед. число.', 'each of → Singular.')
  ], [table('is или are', 'is oder are', ['подлежащее', 'глагол'], ['Subjekt', 'Verb'], [0, 1],
    [['the police, people', 'are'], ['the news, physics, the USA', 'is'], ['the team, the staff', 'is / are'], ['a number of guests', 'are'], ['the number of guests', 'is'], ['neither of them, each of us', 'is'], ['three hours, ten pounds', 'is']],
    [['the police, people', 'are'], ['the news, physics, the USA', 'is'], ['the team, the staff', 'is / are'], ['a number of guests', 'are'], ['the number of guests', 'is'], ['neither of them, each of us', 'is'], ['three hours, ten pounds', 'is']])]);
})();
