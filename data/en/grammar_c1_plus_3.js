/* English GRAMMAR · nine B2–C1 lessons: the more … the more, like / as, too / enough, verb + object + to, each / every / all,
 * reporting verbs, the get-passive, quite / rather / fairly, vague language. British spelling.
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

  /* ---------- B2 · the more …, the more … ---------- */
  lesson('The more, the merrier: the + comparative twice', {
    id: 'the-more-the', level: 'B2',
    title: 'The more …, the more …',
    summary: b('The + сравнительная степень в обеих частях: The older I get, the less I sleep — «чем …, тем …».', 'The + Komparativ in beiden Teilen: The older I get, the less I sleep — „je …, desto …“.'),
    explanation: b(
      '<p>Две величины меняются вместе. В <b>обеих</b> частях стоит <b>the + сравнительная степень</b>, а за ней — обычный порядок слов:</p>' +
      '<ul><li><em><b>The longer</b> we waited, <b>the angrier</b> he got.</em></li><li>с существительным: <em><b>The more money</b> he earns, <b>the more</b> he spends.</em> <em><b>The fewer people</b> know, <b>the better</b>.</em></li><li>коротко, без глагола: <em><b>The sooner, the better.</b></em> <em><b>The more, the merrier.</b></em></li></ul>' +
      '<p>В первой части о будущем говорят в <b>настоящем времени</b>: <em>The earlier you <b>start</b>, the sooner you’<b>ll finish</b>.</em></p>' +
      '<p><b>All the + сравнительная степень</b> — «тем более»: <em>It was raining, which made the job <b>all the harder</b>.</em></p>',
      '<p>Zwei Größen verändern sich gemeinsam. In <b>beiden</b> Teilen steht <b>the + Komparativ</b>, danach folgt die normale Wortstellung (Subjekt vor Verb, anders als nach „desto“):</p>' +
      '<ul><li><em><b>The longer</b> we waited, <b>the angrier</b> he got.</em></li><li>mit Nomen: <em><b>The more money</b> he earns, <b>the more</b> he spends.</em> <em><b>The fewer people</b> know, <b>the better</b>.</em></li><li>kurz, ohne Verb: <em><b>The sooner, the better.</b></em> <em><b>The more, the merrier.</b></em></li></ul>' +
      '<p>Geht es um die Zukunft, steht im ersten Teil das <b>Präsens</b>: <em>The earlier you <b>start</b>, the sooner you’<b>ll finish</b>.</em></p>' +
      '<p><b>All the + Komparativ</b> heißt „umso“: <em>It was raining, which made the job <b>all the harder</b>.</em></p>'),
    tables: [table('Как строится', 'Aufbau', ['первая часть', 'вторая часть'], ['erster Teil', 'zweiter Teil'], [0, 1],
      [['The more you practise,', 'the easier it gets.'], ['The less I know,', 'the happier I am.'], ['The more people we invite,', 'the more food we need.'], ['The bigger the dog,', 'the bigger the bill.']])],
    examples: [
      ex('[[The older]] I get, [[the less]] I worry.', 'Чем я старше, тем меньше переживаю.', 'Je älter ich werde, desto weniger mache ich mir Sorgen.'),
      ex('[[The more]] he talked, [[the less]] I believed him.', 'Чем больше он говорил, тем меньше я ему верил.', 'Je mehr er redete, desto weniger glaubte ich ihm.'),
      ex('[[The earlier]] we leave, [[the quieter]] the roads will be.', 'Чем раньше мы выедем, тем свободнее будут дороги.', 'Je früher wir losfahren, desto leerer sind die Straßen.'),
      ex('Bring your friends: [[the more, the merrier]]!', 'Приводи друзей: чем больше народу, тем веселее!', 'Bring deine Freunde mit: Je mehr, desto besser!'),
      ex('He had no map, which made it [[all the harder]].', 'У него не было карты, и от этого всё было ещё труднее.', 'Er hatte keine Karte, was es umso schwieriger machte.')
    ],
    pitfalls: [
      pit('Пропущенное the', 'Fehlendes the', '<span class="wrong">More you eat, more you want.</span> → <span class="right">The more you eat, the more you want.</span>', '<span class="wrong">More you eat, more you want.</span> → <span class="right">The more you eat, the more you want.</span>'),
      pit('more + -er', 'more + -er', '<span class="wrong">The more older I get</span> → <span class="right">The older I get</span>', '<span class="wrong">The more older I get</span> → <span class="right">The older I get</span>')
    ],
    drills: [
      ch('en-g-more-1', 'The longer I live here, ___ I like it.', ['the more', 'more', 'the most'], 'Во второй части тоже the + сравнительная степень.', 'Auch im zweiten Teil: the + Komparativ.'),
      ch('en-g-more-2', '___ it got, the slower we walked.', ['The hotter', 'Hotter', 'The more hot'], 'hot → the hotter.', 'hot → the hotter.'),
      ch('en-g-more-3', 'The more people come, the ___ food will be left.', ['less', 'fewer', 'least'], 'food неисчисляемое → less.', 'food ist unzählbar → less.'),
      gap('en-g-more-4', 'The sooner you tell her, the ___. (good)', 'better', 'good → better; глагол можно не повторять.', 'good → better; das Verb darf fehlen.'),
      gap('en-g-more-5', 'The ___ I read about it, the angrier I got. (much)', 'more', 'much → more.', 'much → more.'),
      ch('en-g-more-6', 'The harder you ___ now, the easier the exam will be.', ['work', 'will work', 'would work'], 'О будущем в первой части — настоящее время.', 'Bei Zukunftsbezug steht im ersten Teil das Präsens.'),
      ch('en-g-more-7', 'She has two small children, which makes her success ___ impressive.', ['all the more', 'the all more', 'all more'], 'all the more + прилагательное — «тем более».', 'all the more + Adjektiv = umso.'),
      ord('en-g-more-8', 'Чем громче он кричал, тем тише становилась она.', 'Je lauter er schrie, desto leiser wurde sie.', ['The louder', 'he shouted,', 'the quieter', 'she', 'became.'], 'После the quieter — подлежащее, затем глагол.', 'Nach the quieter kommt erst das Subjekt, dann das Verb.')
    ]
  });

  /* ---------- B2 · like and as ---------- */
  lesson('like or as? work as a cook, eat like a horse', {
    id: 'like-as', level: 'B2',
    title: 'like or as?',
    summary: b('like + существительное — «похоже на», as + существительное — «в роли», as + предложение — «так, как».', 'like + Nomen = ähnlich wie, as + Nomen = in der Rolle als, as + Satz = so wie.'),
    explanation: b(
      '<ul><li><b>like + существительное / местоимение</b> — сходство: <em>She sings <b>like</b> her mother.</em> <em>It looks <b>like</b> rain.</em></li><li><b>as + существительное</b> — роль, работа, функция: <em>He works <b>as</b> a driver.</em> <em>I used my coat <b>as</b> a blanket.</em></li><li><b>as + подлежащее + глагол</b> — «так, как»: <em>Do <b>as</b> I say.</em> <em><b>As</b> you know, …</em> В разговоре здесь часто говорят и <b>like</b>: <em>Do it <b>like</b> I showed you.</em></li><li><b>as … as</b> — равенство: <em><b>as</b> cold <b>as</b> ice</em></li><li><b>such as / like</b> — «например»: <em>big cities <b>such as</b> Leeds</em></li></ul>' +
      '<p>Сравните: <em>He talks <b>like</b> a doctor</em> (не врач) — <em>He speaks <b>as</b> a doctor</em> (он врач и говорит в этой роли).</p>',
      '<ul><li><b>like + Nomen / Pronomen</b> — Ähnlichkeit: <em>She sings <b>like</b> her mother.</em> <em>It looks <b>like</b> rain.</em></li><li><b>as + Nomen</b> — Rolle, Beruf, Funktion: <em>He works <b>as</b> a driver.</em> <em>I used my coat <b>as</b> a blanket.</em></li><li><b>as + Subjekt + Verb</b> — „so wie“: <em>Do <b>as</b> I say.</em> <em><b>As</b> you know, …</em> Umgangssprachlich steht hier oft auch <b>like</b>: <em>Do it <b>like</b> I showed you.</em></li><li><b>as … as</b> — Gleichheit: <em><b>as</b> cold <b>as</b> ice</em></li><li><b>such as / like</b> — „zum Beispiel“: <em>big cities <b>such as</b> Leeds</em></li></ul>' +
      '<p>Vergleiche: <em>He talks <b>like</b> a doctor</em> (er ist keiner) — <em>He speaks <b>as</b> a doctor</em> (er ist Arzt und spricht in dieser Rolle).</p>'),
    tables: [table('Что выбрать', 'Was passt?', ['смысл', 'форма', 'пример'], ['Bedeutung', 'Form', 'Beispiel'], [1, 2],
      [['сходство', 'like + noun', 'He swims like a fish.'], ['роль, работа', 'as + noun', 'She works as a vet.'], ['так, как', 'as + clause', 'Leave it as it is.'], ['например', 'such as / like', 'fruit such as plums']],
      [['Ähnlichkeit', 'like + noun', 'He swims like a fish.'], ['Rolle, Beruf', 'as + noun', 'She works as a vet.'], ['so wie', 'as + clause', 'Leave it as it is.'], ['zum Beispiel', 'such as / like', 'fruit such as plums']])],
    examples: [
      ex('My sister eats [[like]] a horse.', 'Моя сестра ест за троих.', 'Meine Schwester isst wie ein Scheunendrescher.'),
      ex('He worked [[as]] a waiter for two years.', 'Два года он работал официантом.', 'Er hat zwei Jahre als Kellner gearbeitet.'),
      ex('[[As]] I said yesterday, the shop is closed on Monday.', 'Как я уже говорил вчера, в понедельник магазин закрыт.', 'Wie ich gestern gesagt habe, ist der Laden am Montag geschlossen.'),
      ex('We use this room [[as]] an office.', 'Мы используем эту комнату как кабинет.', 'Wir nutzen dieses Zimmer als Büro.'),
      ex('You sound just [[like]] your dad.', 'Ты говоришь прямо как твой папа.', 'Du klingst genau wie dein Vater.')
    ],
    pitfalls: [
      pit('Профессия', 'Der Beruf', '<span class="wrong">She works like a nurse.</span> (если она медсестра) → <span class="right">She works as a nurse.</span>', '<span class="wrong">She works like a nurse.</span> (wenn sie Krankenschwester ist) → <span class="right">She works as a nurse.</span>'),
      pit('Сходство', 'Ähnlichkeit', '<span class="wrong">He runs as a cheetah.</span> → <span class="right">He runs like a cheetah.</span>', '<span class="wrong">He runs as a cheetah.</span> → <span class="right">He runs like a cheetah.</span> Deutsches „wie“ vor einem Nomen ist meist like.')
    ],
    drills: [
      ch('en-g-like-1', 'Before university she worked ___ an au pair.', ['as', 'like', 'such as'], 'Настоящая работа → as.', 'Ein echter Job → as.'),
      ch('en-g-like-2', 'This cheese smells ___ old socks.', ['like', 'as', 'such'], 'Сходство → like.', 'Ähnlichkeit → like.'),
      ch('en-g-like-3', '___ you can see, the kitchen needs painting.', ['As', 'Such as', 'As like'], 'as + подлежащее + глагол.', 'as + Subjekt + Verb.'),
      gap('en-g-like-4', 'He used a shoe ___ a hammer.', 'as', 'Ботинок в роли молотка → as.', 'Der Schuh in der Funktion eines Hammers → as.'),
      gap('en-g-like-5', 'My brother looks ___ our grandfather.', 'like', 'look like — «быть похожим».', 'look like = ähnlich sehen.'),
      ch('en-g-like-6', 'She enjoys winter sports ___ skiing and curling.', ['such as', 'as', 'so as'], 'Примеры → such as (или like).', 'Beispiele → such as (oder like).'),
      ch('en-g-like-7', 'Which sentence means he really is her father?', ['As her father, he was worried.', 'Like her father, he was worried.', 'He worried just like her father.'], 'as = в роли; like = похоже на.', 'as = in der Rolle; like = ähnlich wie.'),
      ord('en-g-like-8', 'Оставь всё как есть.', 'Lass alles, wie es ist.', ['Leave', 'everything', 'as', 'it', 'is.'], 'as + подлежащее + глагол.', 'as + Subjekt + Verb.')
    ]
  });

  /* ---------- B2 · too and enough ---------- */
  lesson('too heavy for me to lift, not warm enough to swim', {
    id: 'too-enough', level: 'B2',
    title: 'too and enough',
    summary: b('too стоит перед прилагательным, enough — после него, но перед существительным: too cold, warm enough, enough time.', 'too steht vor dem Adjektiv, enough danach, aber vor dem Nomen: too cold, warm enough, enough time.'),
    explanation: b(
      '<ul><li><b>too + прилагательное / наречие</b> — «слишком»: <em>It’s <b>too</b> late.</em></li><li><b>too much / too many + существительное</b>: <em><b>too much</b> noise, <b>too many</b> cars</em></li><li><b>прилагательное / наречие + enough</b>: <em>The water isn’t <b>warm enough</b>.</em></li><li><b>enough + существительное</b>: <em>We have <b>enough chairs</b>.</em></li></ul>' +
      '<p>Дальше может идти <b>(for + кто) + to + глагол</b>: <em>The box is too heavy <b>for me to lift</b>.</em> <em>He’s old enough <b>to vote</b>.</em></p>' +
      '<p>Если подлежащее — это и есть предмет действия, его не повторяют дополнением: <em>The box is too heavy to lift</em>, а не <em>to lift it</em>. Но: <em>He’s too tired to lift <b>it</b></em>.</p>' +
      '<p><b>Too</b> обычно означает проблему. Просто «очень» — <b>very</b>.</p>',
      '<ul><li><b>too + Adjektiv / Adverb</b> — „zu“: <em>It’s <b>too</b> late.</em></li><li><b>too much / too many + Nomen</b>: <em><b>too much</b> noise, <b>too many</b> cars</em></li><li><b>Adjektiv / Adverb + enough</b>: <em>The water isn’t <b>warm enough</b>.</em></li><li><b>enough + Nomen</b>: <em>We have <b>enough chairs</b>.</em></li></ul>' +
      '<p>Danach kann <b>(for + Person) + to + Verb</b> folgen: <em>The box is too heavy <b>for me to lift</b>.</em> <em>He’s old enough <b>to vote</b>.</em></p>' +
      '<p>Ist das Subjekt selbst das, womit etwas getan wird, wird es nicht als Objekt wiederholt: <em>The box is too heavy to lift</em>, nicht <em>to lift it</em>. Aber: <em>He’s too tired to lift <b>it</b></em>.</p>' +
      '<p><b>Too</b> bedeutet meist ein Problem. Ein einfaches „sehr“ ist <b>very</b>.</p>'),
    tables: [table('Место слова', 'Stellung', ['слово', 'с прилагательным', 'с существительным'], ['Wort', 'mit Adjektiv', 'mit Nomen'], [0, 1, 2],
      [['too', 'too small', 'too much sugar / too many eggs'], ['enough', 'big enough', 'enough sugar / enough eggs'], ['not enough', 'not big enough', 'not enough sugar']])],
    examples: [
      ex('The soup is [[too hot to eat]].', 'Суп слишком горячий, есть невозможно.', 'Die Suppe ist zu heiß zum Essen.'),
      ex('She isn’t [[tall enough to reach]] the shelf.', 'Ей не хватает роста, чтобы достать до полки.', 'Sie ist nicht groß genug, um ans Regal zu kommen.'),
      ex('It’s [[too far for the children to walk]].', 'Детям туда слишком далеко идти пешком.', 'Für die Kinder ist es zu Fuß zu weit.'),
      ex('Have we got [[enough bread]] for breakfast?', 'У нас хватит хлеба на завтрак?', 'Haben wir genug Brot zum Frühstück?'),
      ex('There were [[too many people]] in the lift.', 'В лифте было слишком много людей.', 'Im Aufzug waren zu viele Leute.')
    ],
    pitfalls: [
      pit('enough перед прилагательным', 'enough vor dem Adjektiv', '<span class="wrong">enough old to drive</span> → <span class="right">old enough to drive</span>', '<span class="wrong">enough old to drive</span> → <span class="right">old enough to drive</span>'),
      pit('that вместо to', 'that statt to', '<span class="wrong">It’s too heavy that I can lift it.</span> → <span class="right">It’s too heavy for me to lift.</span>', '<span class="wrong">It’s too heavy that I can lift it.</span> → <span class="right">It’s too heavy for me to lift.</span>')
    ],
    drills: [
      ch('en-g-tooe-1', 'He isn’t ___ to stay at home alone.', ['old enough', 'enough old', 'too old enough'], 'enough — после прилагательного.', 'enough steht nach dem Adjektiv.'),
      ch('en-g-tooe-2', 'We don’t have ___ for a taxi.', ['enough money', 'money enough of', 'too money'], 'enough — перед существительным.', 'enough steht vor dem Nomen.'),
      ch('en-g-tooe-3', 'There’s ___ salt in this soup.', ['too much', 'too many', 'too'], 'salt неисчисляемое → too much.', 'salt ist unzählbar → too much.'),
      ch('en-g-tooe-4', 'The print is too small ___.', ['for me to read', 'that I read it', 'for me reading'], 'too + прилагательное + for + кто + to.', 'too + Adjektiv + for + Person + to.'),
      gap('en-g-tooe-5', 'It’s ___ cold to swim, let’s go home.', 'too', 'Холод мешает → too.', 'Die Kälte ist ein Problem → too.'),
      gap('en-g-tooe-6', 'You aren’t driving slowly ___.', 'enough', 'Наречие + enough.', 'Adverb + enough.'),
      ch('en-g-tooe-7', 'Thank you, the hotel was ___ comfortable. We loved it.', ['very', 'too', 'enough'], 'Проблемы нет → very.', 'Kein Problem → very.'),
      ord('en-g-tooe-8', 'Чай слишком горячий, мне его не выпить.', 'Der Tee ist mir zu heiß zum Trinken.', ['The tea', 'is', 'too', 'hot', 'for me', 'to drink.'], 'В конце it не нужно.', 'Am Ende steht kein it.')
    ]
  });

  /* ---------- B2 · verb + object + to ---------- */
  lesson('I want you to listen: verb + object + to', {
    id: 'object-infinitive', level: 'B2',
    title: 'Verb + object + to-infinitive',
    summary: b('«Я хочу, чтобы ты …» — I want you to …, без that. Так же expect, ask, allow, encourage, warn, remind.', '„Ich will, dass du …“ heißt I want you to …, ohne that. Ebenso expect, ask, allow, encourage, warn, remind.'),
    explanation: b(
      '<p>После многих глаголов английский обходится без придаточного: <b>глагол + кого + to + инфинитив</b>:</p>' +
      '<ul><li>желание, ожидание: <em>I <b>want / need / expect</b> you <b>to be</b> on time. I’<b>d like</b> him <b>to stay</b>.</em></li><li>просьба, приказ, совет: <em>She <b>asked / told / advised / warned</b> me <b>to wait</b>.</em></li><li>разрешение, помощь, толчок: <em>They <b>allowed / encouraged / forced</b> us <b>to try</b>.</em></li><li>напоминание: <em><b>Remind</b> me <b>to call</b> Mum.</em></li></ul>' +
      '<p>Отрицание — <b>not to</b>: <em>He told us <b>not to</b> touch it.</em> Местоимение — в форме дополнения: <em>him, her, us, them</em>.</p>' +
      '<p>Иначе ведут себя: <b>suggest, insist</b> (<em>suggest <b>that he goes</b></em>) и <b>let, make</b> (<em>let him <b>go</b></em> без to).</p>',
      '<p>Nach vielen Verben braucht Englisch keinen dass-Satz: <b>Verb + Person + to + Infinitiv</b>:</p>' +
      '<ul><li>Wunsch, Erwartung: <em>I <b>want / need / expect</b> you <b>to be</b> on time. I’<b>d like</b> him <b>to stay</b>.</em></li><li>Bitte, Befehl, Rat: <em>She <b>asked / told / advised / warned</b> me <b>to wait</b>.</em></li><li>Erlaubnis, Anstoß: <em>They <b>allowed / encouraged / forced</b> us <b>to try</b>.</em></li><li>Erinnerung: <em><b>Remind</b> me <b>to call</b> Mum.</em></li></ul>' +
      '<p>Verneint wird mit <b>not to</b>: <em>He told us <b>not to</b> touch it.</em> Das Pronomen steht in der Objektform: <em>him, her, us, them</em>.</p>' +
      '<p>Anders funktionieren <b>suggest, insist</b> (<em>suggest <b>that he goes</b></em>) und <b>let, make</b> (<em>let him <b>go</b></em> ohne to).</p>'),
    tables: [table('Глаголы с этой моделью', 'Verben mit diesem Muster', ['глагол', 'пример'], ['Verb', 'Beispiel'], [0, 1],
      [['want', 'I want you to know this.'], ['expect', 'Nobody expected her to win.'], ['allow', 'They allow us to park here.'], ['remind', 'Remind me to buy milk.'], ['warn', 'He warned me not to go.'], ['persuade', 'We persuaded Dad to rest.']])],
    examples: [
      ex('I don’t [[want you to worry]].', 'Я не хочу, чтобы ты волновался.', 'Ich will nicht, dass du dir Sorgen machst.'),
      ex('The doctor [[advised him to rest]].', 'Врач посоветовал ему отдохнуть.', 'Der Arzt riet ihm, sich auszuruhen.'),
      ex('Nobody [[expected it to snow]] in May.', 'Никто не ждал, что в мае пойдёт снег.', 'Niemand hatte erwartet, dass es im Mai schneit.'),
      ex('My aunt [[persuaded us to stay]] for dinner.', 'Тётя уговорила нас остаться на ужин.', 'Meine Tante überredete uns, zum Abendessen zu bleiben.'),
      ex('She [[told me not to open]] the parcel.', 'Она велела мне не открывать посылку.', 'Sie sagte mir, ich solle das Paket nicht öffnen.')
    ],
    pitfalls: [
      pit('want that', 'want that', '<span class="wrong">I want that you help me.</span> → <span class="right">I want you to help me.</span>', '<span class="wrong">I want that you help me.</span> → <span class="right">I want you to help me.</span>'),
      pit('suggest + кого + to', 'suggest + Person + to', '<span class="wrong">He suggested me to apply.</span> → <span class="right">He suggested that I apply.</span>', '<span class="wrong">He suggested me to apply.</span> → <span class="right">He suggested that I apply.</span>')
    ],
    drills: [
      ch('en-g-obji-1', 'My parents want ___ a lawyer.', ['me to become', 'that I become', 'me become'], 'want + кого + to.', 'want + Person + to.'),
      ch('en-g-obji-2', 'The guard told us ___ the paintings.', ['not to touch', 'to not touching', 'don’t touch'], 'Отрицание инфинитива: not to.', 'Verneinter Infinitiv: not to.'),
      ch('en-g-obji-3', 'We’d like ___ at our wedding.', ['her to sing', 'she to sing', 'that she sings'], 'would like + her + to.', 'would like + her + to.'),
      gap('en-g-obji-4', 'Remind me ___ the oven off. (turn)', 'to turn', 'remind + кого + to.', 'remind + Person + to.'),
      gap('en-g-obji-5', 'I didn’t expect ___ to be so tall. (he)', 'him', 'Форма дополнения: him.', 'Objektform: him.'),
      ch('en-g-obji-6', 'My colleague suggested ___ a break.', ['that I take', 'me to take', 'me take'], 'После suggest — that-предложение или -ing, без «кого + to».', 'Nach suggest steht ein that-Satz oder -ing, nicht Person + to.'),
      ch('en-g-obji-7', 'Her parents let her ___ out late.', ['stay', 'to stay', 'staying'], 'let + кого + инфинитив без to.', 'let + Person + Infinitiv ohne to.'),
      ord('en-g-obji-8', 'Я хочу, чтобы вы меня выслушали.', 'Ich möchte, dass Sie mir zuhören.', ['I', 'want', 'you', 'to listen', 'to me.'], 'want + you + to, без that.', 'want + you + to, ohne that.')
    ]
  });

  /* ---------- B2 · each, every, all, whole, both ---------- */
  lesson('every day, all day: each, every, all, whole', {
    id: 'each-every-all', level: 'B2',
    title: 'each, every, all and whole',
    summary: b('every day — каждый день, all day — весь день. После each и every — единственное число.', 'every day = jeden Tag, all day = den ganzen Tag. Nach each und every steht der Singular.'),
    explanation: b(
      '<ul><li><b>every + единственное число</b> — все как группа: <em><b>Every</b> child <b>gets</b> a present.</em></li><li><b>each</b> — каждый по отдельности, возможен и о двоих: <em>She had a bag in <b>each</b> hand.</em> <em><b>Each of</b> the boys has a key.</em> После every слово of невозможно, говорят <b>every one of</b>.</li><li><b>all + множественное или неисчисляемое</b>: <em><b>all</b> children, <b>all</b> (of) the money</em></li><li><b>the whole + единственное число</b> — целиком: <em><b>the whole</b> cake, my <b>whole</b> life</em></li></ul>' +
      '<p>Время: <em><b>every</b> morning</em> — каждое утро, <em><b>all</b> morning / <b>the whole</b> morning</em> — всё утро. Интервал: <em><b>every</b> two weeks</em> — раз в две недели.</p>' +
      '<p>«Все» о людях — <b>everybody / everyone</b> (глагол в единственном числе), «всё» — <b>everything</b>. Одно <em>all</em> так почти не используют.</p>',
      '<ul><li><b>every + Singular</b> — alle als Gruppe: <em><b>Every</b> child <b>gets</b> a present.</em></li><li><b>each</b> — jeder einzeln, auch bei zweien: <em>She had a bag in <b>each</b> hand.</em> <em><b>Each of</b> the boys has a key.</em> Nach every ist of nicht möglich, man sagt <b>every one of</b>.</li><li><b>all + Plural oder Unzählbares</b>: <em><b>all</b> children, <b>all</b> (of) the money</em></li><li><b>the whole + Singular</b> — ganz: <em><b>the whole</b> cake, my <b>whole</b> life</em></li></ul>' +
      '<p>Zeit: <em><b>every</b> morning</em> = jeden Morgen, <em><b>all</b> morning / <b>the whole</b> morning</em> = den ganzen Morgen. Abstand: <em><b>every</b> two weeks</em> = alle zwei Wochen.</p>' +
      '<p>„Alle“ (Personen) heißt <b>everybody / everyone</b> (mit Verb im Singular), „alles“ heißt <b>everything</b>. Ein bloßes <em>all</em> steht so kaum.</p>'),
    tables: [table('Каждый и весь', 'Jeder und ganz', ['слово', 'что следует', 'пример'], ['Wort', 'Was folgt', 'Beispiel'], [0, 1, 2],
      [['every', 'singular noun', 'every room'], ['each', 'singular noun / of + plural', 'each room, each of the rooms'], ['all', 'plural / uncountable', 'all rooms, all the water'], ['the whole', 'singular noun', 'the whole house']])],
    examples: [
      ex('It rained [[all day]].', 'Весь день шёл дождь.', 'Es regnete den ganzen Tag.'),
      ex('[[Every seat]] was taken.', 'Все места были заняты.', 'Jeder Platz war besetzt.'),
      ex('He ate [[the whole pizza]] himself.', 'Он один съел целую пиццу.', 'Er hat die ganze Pizza allein gegessen.'),
      ex('[[Each of]] the twins has their own room.', 'У каждого из близнецов своя комната.', 'Jeder der Zwillinge hat ein eigenes Zimmer.'),
      ex('The bus runs [[every twenty minutes]].', 'Автобус ходит каждые двадцать минут.', 'Der Bus fährt alle zwanzig Minuten.')
    ],
    pitfalls: [
      pit('every + множественное', 'every + Plural', '<span class="wrong">Every students have a card.</span> → <span class="right">Every student has a card.</span>', '<span class="wrong">Every students have a card.</span> → <span class="right">Every student has a card.</span>'),
      pit('«все знают»', '„alle wissen“', '<span class="wrong">All know that.</span> → <span class="right">Everybody knows that.</span>', '<span class="wrong">All know that.</span> → <span class="right">Everybody knows that.</span>')
    ],
    drills: [
      ch('en-g-each-1', 'I was so ill that I stayed in bed ___.', ['all day', 'every day', 'all days'], '«Весь день» → all day.', '„Den ganzen Tag“ → all day.'),
      ch('en-g-each-2', '___ of the players was given a medal.', ['Each', 'Every', 'Whole'], 'Перед of — each.', 'Vor of steht each.'),
      ch('en-g-each-3', 'Everybody ___ to be happy.', ['wants', 'want', 'are wanting'], 'everybody → единственное число.', 'everybody → Verb im Singular.'),
      gap('en-g-each-4', 'She read the ___ book on the train, from start to finish.', 'whole', 'the whole + единственное число.', 'the whole + Singular.', ['entire']),
      ch('en-g-each-5', 'We meet ___ two weeks.', ['every', 'all', 'each of'], 'Интервал → every two weeks.', 'Abstand → every two weeks.'),
      gap('en-g-each-6', 'Every child in the class ___ a different animal. (draw, past simple)', 'drew', 'draw — drew — drawn.', 'draw — drew — drawn.'),
      ch('en-g-each-7', 'He was carrying a suitcase in ___ hand.', ['each', 'every', 'all'], 'Рук две → each.', 'Bei zweien → each.'),
      ord('en-g-each-8', 'Все места в автобусе были заняты (начните с every).', 'Alle Plätze im Bus waren besetzt (beginne mit every).', ['Every', 'seat', 'on the bus', 'was', 'taken.'], 'every seat → was.', 'every seat → was.')
    ]
  });

  /* ---------- B2 · reporting verbs ---------- */
  lesson('deny doing, refuse to do: reporting verbs', {
    id: 'reporting-verbs', level: 'B2',
    title: 'Reporting verbs: deny, refuse, accuse, remind',
    summary: b('Вместо said одним глаголом передают смысл слов: She denied taking it. He refused to help. У каждого глагола своя модель.', 'Statt said drückt ein Verb die Absicht aus: She denied taking it. He refused to help. Jedes Verb hat sein Muster.'),
    explanation: b(
      '<p>Один точный глагол часто лучше длинной косвенной речи. Модель нужно запоминать вместе с глаголом:</p>' +
      '<ul><li><b>+ to do</b>: <em>agree, offer, promise, refuse, threaten</em> — <em>He <b>offered to help</b>.</em></li><li><b>+ кого + to do</b>: <em>advise, ask, invite, remind, warn (not to)</em> — <em>She <b>reminded me to lock</b> up.</em></li><li><b>+ -ing</b>: <em>admit, deny, suggest, recommend</em> — <em>He <b>denied stealing</b> it.</em></li><li><b>+ предлог + -ing</b>: <em>apologise <b>for</b>, insist <b>on</b></em>; <b>+ кого + предлог + -ing</b>: <em>accuse sb <b>of</b>, blame sb <b>for</b>, congratulate sb <b>on</b></em></li><li><b>+ that</b>: <em>admit, claim, complain, deny, insist, promise</em></li></ul>' +
      '<p>Чтобы подчеркнуть, что действие было раньше, после <em>admit, deny</em> берут <b>having + причастие</b>: <em>He admitted <b>having lied</b>.</em></p>',
      '<p>Ein treffendes Verb ist oft besser als lange indirekte Rede. Lerne das Muster gleich mit:</p>' +
      '<ul><li><b>+ to do</b>: <em>agree, offer, promise, refuse, threaten</em> — <em>He <b>offered to help</b>.</em></li><li><b>+ Person + to do</b>: <em>advise, ask, invite, remind, warn (not to)</em> — <em>She <b>reminded me to lock</b> up.</em></li><li><b>+ -ing</b>: <em>admit, deny, suggest, recommend</em> — <em>He <b>denied stealing</b> it.</em></li><li><b>+ Präposition + -ing</b>: <em>apologise <b>for</b>, insist <b>on</b></em>; <b>+ Person + Präposition + -ing</b>: <em>accuse sb <b>of</b>, blame sb <b>for</b>, congratulate sb <b>on</b></em></li><li><b>+ that</b>: <em>admit, claim, complain, deny, insist, promise</em></li></ul>' +
      '<p>Um die Vorzeitigkeit zu betonen, steht nach <em>admit, deny</em> <b>having + Partizip</b>: <em>He admitted <b>having lied</b>.</em></p>'),
    tables: [table('Прямая речь и глагол', 'Direkte Rede und Verb', ['слова', 'пересказ'], ['Äußerung', 'Wiedergabe'], [0, 1],
      [['“I didn’t do it.”', 'He denied doing it.'], ['“I won’t pay!”', 'She refused to pay.'], ['“You lied!”', 'He accused me of lying.'], ['“Sorry I’m late.”', 'She apologised for being late.'], ['“Let’s eat out.”', 'He suggested eating out.'], ['“I’ll call you.”', 'She promised to call me.']])],
    examples: [
      ex('He [[refused to answer]] the question.', 'Он отказался отвечать на вопрос.', 'Er weigerte sich, die Frage zu beantworten.'),
      ex('She [[admitted breaking]] the vase.', 'Она призналась, что разбила вазу.', 'Sie gab zu, die Vase zerbrochen zu haben.'),
      ex('They [[accused him of cheating]].', 'Его обвинили в списывании.', 'Sie warfen ihm vor, betrogen zu haben.'),
      ex('My neighbour [[insisted on driving]] me home.', 'Сосед настоял на том, чтобы отвезти меня домой.', 'Mein Nachbar bestand darauf, mich nach Hause zu fahren.'),
      ex('He [[apologised for shouting]].', 'Он извинился за то, что накричал.', 'Er entschuldigte sich dafür, dass er geschrien hatte.')
    ],
    pitfalls: [
      pit('deny + to', 'deny + to', '<span class="wrong">He denied to take the money.</span> → <span class="right">He denied taking the money.</span>', '<span class="wrong">He denied to take the money.</span> → <span class="right">He denied taking the money.</span>'),
      pit('accuse for', 'accuse for', '<span class="wrong">They accused her for lying.</span> → <span class="right">They accused her of lying.</span>', '<span class="wrong">They accused her for lying.</span> → <span class="right">They accused her of lying.</span>')
    ],
    drills: [
      ch('en-g-repv-1', 'The suspect denied ___ near the bank.', ['being', 'to be', 'be'], 'deny + -ing.', 'deny + -ing.'),
      ch('en-g-repv-2', 'She offered ___ me to the station.', ['to drive', 'driving', 'for driving'], 'offer + to.', 'offer + to.'),
      ch('en-g-repv-3', 'The teacher accused them ___ copying.', ['of', 'for', 'in'], 'accuse sb of + -ing.', 'accuse sb of + -ing.'),
      gap('en-g-repv-4', 'He apologised ___ forgetting my name.', 'for', 'apologise for + -ing.', 'apologise for + -ing.'),
      gap('en-g-repv-5', 'My friend suggested ___ a cake. (bake)', 'baking', 'suggest + -ing.', 'suggest + -ing.'),
      ch('en-g-repv-6', '“Don’t swim here, it’s dangerous!” — He warned us ___ there.', ['not to swim', 'to not swimming', 'don’t swim'], 'warn + кого + not to.', 'warn + Person + not to.'),
      ch('en-g-repv-7', '“I’ll pay, and that’s final!” — She insisted ___.', ['on paying', 'to pay', 'for paying'], 'insist on + -ing.', 'insist on + -ing.'),
      ord('en-g-repv-8', 'Он пригрозил вызвать полицию.', 'Er drohte, die Polizei zu rufen.', ['He', 'threatened', 'to call', 'the police.'], 'threaten + to.', 'threaten + to.')
    ]
  });

  /* ---------- B2 · the get-passive ---------- */
  lesson('get lost, get fired: the get-passive', {
    id: 'get-passive', level: 'B2',
    title: 'The get-passive: get paid, get stolen',
    summary: b('В разговоре вместо be часто ставят get: My bike got stolen. Обычно это событие, часто неприятное или неожиданное.', 'Umgangssprachlich steht oft get statt be: My bike got stolen. Meist geht es um ein Ereignis, oft unangenehm oder unerwartet.'),
    explanation: b(
      '<p><b>get + причастие прошедшего времени</b> = пассив разговорной речи:</p>' +
      '<ul><li>событие, часто неприятное: <em>He <b>got fired</b>. My phone <b>got stolen</b>.</em></li><li>удача: <em>She <b>got promoted</b>.</em></li><li>то, что человек делает сам: <em>get dressed, get married, get divorced, get lost, get changed</em></li></ul>' +
      '<p>get — обычный глагол, поэтому нужен <b>do / did</b>: <em><b>Did</b> anyone <b>get hurt</b>? We <b>didn’t get paid</b>.</em></p>' +
      '<p>О <b>состоянии</b> и в официальном тексте — <b>be</b>: <em>The shop <b>is closed</b>. The bridge <b>was built</b> in 1890.</em> С глаголами <em>know, like, want, need, believe</em> get-пассив не образуют.</p>',
      '<p><b>get + Partizip Perfekt</b> = das Passiv der Umgangssprache:</p>' +
      '<ul><li>ein Ereignis, oft unangenehm: <em>He <b>got fired</b>. My phone <b>got stolen</b>.</em></li><li>Glück: <em>She <b>got promoted</b>.</em></li><li>was man selbst tut: <em>get dressed, get married, get divorced, get lost, get changed</em></li></ul>' +
      '<p>get ist ein Vollverb und braucht deshalb <b>do / did</b>: <em><b>Did</b> anyone <b>get hurt</b>? We <b>didn’t get paid</b>.</em></p>' +
      '<p>Für einen <b>Zustand</b> und in formellen Texten steht <b>be</b>: <em>The shop <b>is closed</b>. The bridge <b>was built</b> in 1890.</em> Mit <em>know, like, want, need, believe</em> gibt es kein get-Passiv.</p>'),
    tables: [table('be и get', 'be und get', ['be', 'get'], ['be', 'get'], [0, 1],
      [['They are married. (state)', 'They got married in May. (event)'], ['He was arrested. (neutral)', 'He got arrested. (informal)'], ['Were you hurt?', 'Did you get hurt?'], ['I wasn’t invited.', 'I didn’t get invited.']])],
    examples: [
      ex('Our car [[got scratched]] in the car park.', 'Нашу машину поцарапали на парковке.', 'Unser Auto wurde auf dem Parkplatz zerkratzt.'),
      ex('We [[got lost]] on the way to the lake.', 'По дороге к озеру мы заблудились.', 'Auf dem Weg zum See haben wir uns verlaufen.'),
      ex('[[Did]] you [[get paid]] on time?', 'Тебе вовремя заплатили?', 'Hast du dein Geld pünktlich bekommen?'),
      ex('He [[got caught]] without a ticket.', 'Его поймали без билета.', 'Er wurde ohne Fahrschein erwischt.'),
      ex('[[Get dressed]], the taxi’s here!', 'Одевайся, такси приехало!', 'Zieh dich an, das Taxi ist da!')
    ],
    pitfalls: [
      pit('Вопрос без did', 'Frage ohne did', '<span class="wrong">Got you hurt?</span> → <span class="right">Did you get hurt?</span>', '<span class="wrong">Got you hurt?</span> → <span class="right">Did you get hurt?</span>'),
      pit('get с глаголами состояния', 'get mit Zustandsverben', '<span class="wrong">He got known by everyone.</span> → <span class="right">He was known by everyone.</span>', '<span class="wrong">He got known by everyone.</span> → <span class="right">He was known by everyone.</span>')
    ],
    drills: [
      ch('en-g-getp-1', 'My uncle ___ fired last week.', ['got', 'has', 'gets'], 'Событие в прошлом: got + причастие.', 'Ereignis in der Vergangenheit: got + Partizip.'),
      ch('en-g-getp-2', '___ anyone get hurt in the accident?', ['Did', 'Was', 'Has'], 'get — обычный глагол → did.', 'get ist ein Vollverb → did.'),
      gap('en-g-getp-3', 'My umbrella got ___ on the bus. (steal)', 'stolen', 'steal — stole — stolen.', 'steal — stole — stolen.'),
      ch('en-g-getp-4', 'The castle ___ in the twelfth century.', ['was built', 'got build', 'did get built by'], 'Нейтральный рассказ об истории → be.', 'Sachlicher Text über Geschichte → be.'),
      ch('en-g-getp-5', 'They ___ married for thirty years now.', ['have been', 'have got', 'got'], 'Состояние → be married.', 'Zustand → be married.'),
      gap('en-g-getp-6', 'We didn’t ___ invited to the party.', 'get', 'После didn’t — начальная форма get.', 'Nach didn’t steht die Grundform get.'),
      ch('en-g-getp-7', 'Take a map or you’ll ___.', ['get lost', 'be losing', 'lose'], 'get lost — «заблудиться».', 'get lost = sich verlaufen.'),
      ord('en-g-getp-8', 'Моего брата повысили.', 'Mein Bruder ist befördert worden.', ['My brother', 'got', 'promoted.'], 'got + причастие.', 'got + Partizip.')
    ]
  });

  /* ---------- B2 · quite, rather, fairly, pretty ---------- */
  lesson('quite, rather, fairly, pretty: how much is that?', {
    id: 'quite-rather', level: 'B2',
    title: 'quite, rather, fairly, pretty',
    summary: b('Все четыре смягчают: fairly — «в общем», quite и pretty — «довольно», rather — «довольно-таки», часто с критикой или удивлением.', 'Alle vier schwächen ab: fairly = einigermaßen, quite und pretty = ziemlich, rather = recht, oft mit Kritik oder Überraschung.'),
    explanation: b(
      '<ul><li><b>fairly</b> — умеренно: <em>The test was <b>fairly</b> easy.</em></li><li><b>quite</b> — «довольно», в британском английском часто сдержанно: <em>The film was <b>quite</b> good</em> (неплохой, но не блестящий).</li><li><b>pretty</b> — то же, но разговорное: <em>I’m <b>pretty</b> tired.</em></li><li><b>rather</b> — сильнее, часто о плохом или неожиданном: <em>It’s <b>rather</b> cold in here.</em></li></ul>' +
      '<p>С <b>абсолютными</b> и крайними прилагательными quite значит «совершенно»: <em>You’re <b>quite right</b>. It’s <b>quite impossible</b>.</em></p>' +
      '<p><b>Место артикля:</b> <em><b>quite a</b> long walk, <b>rather a</b> long walk</em> (или <em>a rather long walk</em>), но <em><b>a fairly</b> long walk, <b>a pretty</b> long walk</em>.</p>' +
      '<p><b>quite a lot (of), quite a few</b> = много: <em><b>Quite a few</b> people came.</em> Не путайте <b>quite</b> и <b>quiet</b> («тихий»).</p>',
      '<ul><li><b>fairly</b> — mäßig: <em>The test was <b>fairly</b> easy.</em></li><li><b>quite</b> — „ziemlich“, im britischen Englisch oft zurückhaltend: <em>The film was <b>quite</b> good</em> (ganz gut, aber nicht toll).</li><li><b>pretty</b> — dasselbe, aber umgangssprachlich: <em>I’m <b>pretty</b> tired.</em></li><li><b>rather</b> — stärker, oft bei Negativem oder Unerwartetem: <em>It’s <b>rather</b> cold in here.</em></li></ul>' +
      '<p>Mit <b>absoluten</b> und extremen Adjektiven heißt quite „völlig“: <em>You’re <b>quite right</b>. It’s <b>quite impossible</b>.</em></p>' +
      '<p><b>Stellung des Artikels:</b> <em><b>quite a</b> long walk, <b>rather a</b> long walk</em> (oder <em>a rather long walk</em>), aber <em><b>a fairly</b> long walk, <b>a pretty</b> long walk</em>.</p>' +
      '<p><b>quite a lot (of), quite a few</b> = viele: <em><b>Quite a few</b> people came.</em> Verwechsle <b>quite</b> nicht mit <b>quiet</b> („leise“).</p>'),
    tables: [table('Сила и стиль', 'Stärke und Stil', ['слово', 'оттенок', 'с артиклем'], ['Wort', 'Nuance', 'mit Artikel'], [0, 2],
      [['fairly', 'умеренно', 'a fairly good idea'], ['quite', 'довольно', 'quite a good idea'], ['pretty', 'довольно, разговорное', 'a pretty good idea'], ['rather', 'сильнее, часто критика', 'rather a strange idea']],
      [['fairly', 'mäßig', 'a fairly good idea'], ['quite', 'ziemlich', 'quite a good idea'], ['pretty', 'ziemlich, umgangssprachlich', 'a pretty good idea'], ['rather', 'stärker, oft Kritik', 'rather a strange idea']])],
    examples: [
      ex('It’s [[quite a]] long way to the beach.', 'До пляжа довольно далеко.', 'Es ist ein ziemlich weiter Weg zum Strand.'),
      ex('The soup is [[rather]] salty.', 'Суп довольно-таки солёный.', 'Die Suppe ist recht salzig.'),
      ex('I’m [[pretty]] sure I locked the door.', 'Я почти уверен, что запер дверь.', 'Ich bin mir ziemlich sicher, dass ich abgeschlossen habe.'),
      ex('You’re [[quite]] right, I forgot.', 'Ты совершенно прав, я забыл.', 'Du hast völlig recht, ich habe es vergessen.'),
      ex('[[Quite a few]] shops were closed.', 'Довольно много магазинов было закрыто.', 'Ziemlich viele Geschäfte waren zu.')
    ],
    pitfalls: [
      pit('Артикль с quite', 'Artikel bei quite', '<span class="wrong">a quite big house</span> → <span class="right">quite a big house</span>', '<span class="wrong">a quite big house</span> → <span class="right">quite a big house</span>'),
      pit('quite a few ≠ немного', 'quite a few ≠ wenige', '<span class="wrong">Quite a few people came, so the room was empty.</span> → <span class="right">Quite a few people came, so the room was full.</span>', '<span class="wrong">Quite a few people came, so the room was empty.</span> → <span class="right">Quite a few people came, so the room was full.</span>')
    ],
    drills: [
      ch('en-g-quite-1', 'We had ___ nice weather in Wales.', ['fairly', 'quite a', 'a rather'], 'weather неисчисляемое → артикль не нужен.', 'weather ist unzählbar → kein Artikel.'),
      ch('en-g-quite-2', 'It was ___ interesting talk.', ['quite an', 'a quite', 'quite'], 'quite + a/an + прилагательное + существительное.', 'quite + a/an + Adjektiv + Nomen.'),
      ch('en-g-quite-3', '“___ a few guests were late.” What does it mean?', ['Quite: many guests were late.', 'Quite: hardly anyone was late.', 'Quite: nobody was late.'], 'quite a few = довольно много.', 'quite a few = ziemlich viele.'),
      gap('en-g-quite-4', b('I’m not joking, it’s ___ impossible to park here. (совершенно)', 'I’m not joking, it’s ___ impossible to park here. (völlig)'), 'quite', 'С абсолютным прилагательным quite = «совершенно».', 'Bei absoluten Adjektiven heißt quite „völlig“.', ['absolutely', 'completely', 'totally', 'utterly']),
      ch('en-g-quite-5', 'Which one is informal?', ['I’m pretty hungry.', 'I’m fairly hungry.', 'I’m rather hungry.'], 'pretty в значении «довольно» — разговорное.', 'pretty im Sinn von „ziemlich“ ist umgangssprachlich.'),
      ch('en-g-quite-6', 'Please be ___, the baby’s asleep.', ['quiet', 'quite', 'quit'], 'quiet — «тихий».', 'quiet = leise.'),
      gap('en-g-quite-7', 'She’s got quite ___ lot of books.', 'a', 'quite a lot of.', 'quite a lot of.'),
      ord('en-g-quite-8', 'Это была довольно хорошая идея.', 'Das war eine ziemlich gute Idee.', ['It', 'was', 'quite', 'a', 'good', 'idea.'], 'quite стоит перед артиклем.', 'quite steht vor dem Artikel.')
    ]
  });

  /* ---------- C1 · vague language ---------- */
  lesson('Vague language: sort of, or so, and stuff', {
    id: 'vague-language', level: 'C1',
    title: 'Vague language: sort of, or so, -ish',
    summary: b('Носители часто говорят неточно нарочно: ten or so, greenish, sort of tired, and things like that. Это звучит естественно и вежливо.', 'Muttersprachler sind oft absichtlich ungenau: ten or so, greenish, sort of tired, and things like that. Das klingt natürlich und höflich.'),
    explanation: b(
      '<p>Точность не всегда нужна, а порой звучит резко. Основные средства:</p>' +
      '<ul><li><b>число</b>: <em>ten <b>or so</b>, <b>about / around / roughly</b> ten, ten-<b>ish</b>, forty-<b>odd</b> people</em> (сорок с лишним)</li><li><b>степень</b>: <em>I’m <b>sort of / kind of</b> tired.</em> <em>a green<b>ish</b> colour</em></li><li><b>список</b>: <em>bread, cheese <b>and so on</b>; books, pens <b>and things like that / and stuff</b></em></li><li><b>выбор</b>: <em>a coffee <b>or something</b></em></li><li><b>предмет без названия</b>: <em>that <b>thing</b> for opening bottles, a <b>thingy</b></em></li></ul>' +
      '<p>Стиль: <em>roughly, approximately, and so on</em> годятся и для письма; <em>sort of, and stuff, thingy</em> и -ish после чисел (<em>ten-ish</em>) — только для разговора; <em>greenish, reddish</em> нейтральны. Слишком много таких слов — и вы звучите неуверенно.</p>' +
      '<p><b>odd</b> ставят после числа через дефис, <b>or so</b> — после числа или после всей группы: <em>twenty <b>or so</b> people, a week <b>or so</b></em>.</p>',
      '<p>Genauigkeit ist nicht immer nötig und klingt manchmal schroff. Die wichtigsten Mittel:</p>' +
      '<ul><li><b>Zahl</b>: <em>ten <b>or so</b>, <b>about / around / roughly</b> ten, ten-<b>ish</b>, forty-<b>odd</b> people</em> (gut vierzig)</li><li><b>Grad</b>: <em>I’m <b>sort of / kind of</b> tired.</em> <em>a green<b>ish</b> colour</em></li><li><b>Aufzählung</b>: <em>bread, cheese <b>and so on</b>; books, pens <b>and things like that / and stuff</b></em></li><li><b>Auswahl</b>: <em>a coffee <b>or something</b></em></li><li><b>Gegenstand ohne Namen</b>: <em>that <b>thing</b> for opening bottles, a <b>thingy</b></em></li></ul>' +
      '<p>Stil: <em>roughly, approximately, and so on</em> passen auch in geschriebene Texte; <em>sort of, and stuff, thingy</em> und -ish nach Zahlen (<em>ten-ish</em>) nur ins Gespräch; <em>greenish, reddish</em> sind neutral. Zu viele davon klingen unsicher.</p>' +
      '<p><b>odd</b> steht mit Bindestrich nach der Zahl, <b>or so</b> nach der Zahl oder nach der ganzen Gruppe: <em>twenty <b>or so</b> people, a week <b>or so</b></em>.</p>'),
    tables: [table('Точно и приблизительно', 'Genau und ungefähr', ['точно', 'приблизительно'], ['genau', 'ungefähr'], [0, 1],
      [['at eight', 'at eight-ish'], ['twenty people', 'twenty or so people'], ['thirty-four years', 'thirty-odd years'], ['It’s strange.', 'It’s sort of strange.'], ['a sandwich', 'a sandwich or something']])],
    examples: [
      ex('I’ll be there at [[seven-ish]].', 'Я буду где-то около семи.', 'Ich bin so gegen sieben da.'),
      ex('We’ve known each other for [[thirty-odd]] years.', 'Мы знакомы тридцать с лишним лет.', 'Wir kennen uns seit gut dreißig Jahren.'),
      ex('It’s [[sort of]] like a pancake, but thicker.', 'Это что-то вроде блина, только толще.', 'Es ist so eine Art Pfannkuchen, nur dicker.'),
      ex('Do you want a biscuit [[or something]]?', 'Хочешь печенья или ещё чего-нибудь?', 'Möchtest du einen Keks oder so?'),
      ex('The course lasts a month [[or so]].', 'Курс длится примерно месяц.', 'Der Kurs dauert ungefähr einen Monat.')
    ],
    pitfalls: [
      pit('Два «примерно» сразу', 'Zweimal „ungefähr“', '<span class="wrong">about ten or so minutes roughly</span> → <span class="right">ten minutes or so</span>', '<span class="wrong">about ten or so minutes roughly</span> → <span class="right">ten minutes or so</span>'),
      pit('Разговорное в официальном письме', 'Umgangssprache im formellen Text', '<span class="wrong">The report covers costs and stuff.</span> → <span class="right">The report covers costs and related matters.</span>', '<span class="wrong">The report covers costs and stuff.</span> → <span class="right">The report covers costs and related matters.</span>')
    ],
    drills: [
      ch('en-g-vague-1', 'There were fifty-___ people at the funeral.', ['odd', 'about', 'roughly'], 'После числа через дефис → odd.', 'Mit Bindestrich nach der Zahl → odd.'),
      ch('en-g-vague-2', 'The repair will take a week ___.', ['or so', 'odd', 'ish of'], 'После всей группы → or so.', 'Nach der ganzen Gruppe → or so.'),
      ch('en-g-vague-3', 'Which phrase suits a formal report?', ['approximately 200 visitors', '200-ish visitors', 'like, 200 visitors'], 'approximately — нейтрально-официальное.', 'approximately passt in formelle Texte.'),
      gap('en-g-vague-4', 'Her hair is a sort ___ reddish brown.', 'of', 'a sort of — «что-то вроде».', 'a sort of = eine Art.'),
      gap('en-g-vague-5', b('Shall we get a pizza or ___? (что-нибудь)', 'Shall we get a pizza or ___? (irgendetwas)'), 'something', 'or something — «или ещё что-нибудь».', 'or something = oder so.', ['anything']),
      ch('en-g-vague-6', '“He’s kind of shy.” What does the speaker mean?', ['He’s a little shy.', 'He’s kind and shy.', 'He’s never shy.'], 'kind of смягчает прилагательное.', 'kind of schwächt das Adjektiv ab.'),
      ch('en-g-vague-7', 'They sell candles, soap ___.', ['and so on', 'and so', 'or so on'], 'Конец перечисления → and so on.', 'Ende der Aufzählung → and so on.'),
      ord('en-g-vague-8', 'Приходи где-то около шести.', 'Komm so gegen sechs.', ['Come', 'at', 'around', 'six.'], 'around + время.', 'around + Uhrzeit.')
    ]
  });
})();
