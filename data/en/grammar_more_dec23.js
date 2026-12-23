/* English GRAMMAR · twelve more lessons (2026-12-23): B1 countable / uncountable, simple vs continuous & stative verbs, comparison,
 * phrasal verb word order, in / on / at, some / any / no; B2 so do I / neither, adjective order, whatever / whoever;
 * C1 most of whom, nominalisation, however hard / try as he might. Plus extra practice for the older lessons.
 * British spelling. Explanations ru + de inline. Drill ids are permanent. */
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

  /* ---------- B1 · countable & uncountable ---------- */
  lesson('Countable & uncountable: advice, information, news', {
    id: 'countable', level: 'B1',
    title: 'Countable and uncountable nouns',
    summary: b('advice, information, news, furniture, luggage, money — без a/an и без -s. Глагол в единственном числе.', 'advice, information, news, furniture, luggage, money — ohne a/an und ohne -s. Das Verb steht im Singular.'),
    explanation: b(
      '<p>Часть английских слов нельзя посчитать, даже если по-русски это «советы», «новости», «деньги»:</p>' +
      '<ul><li><b>advice, information, news, research, progress, homework, knowledge</b></li><li><b>furniture, luggage, equipment, money, traffic, rubbish, bread</b></li><li><b>weather, work</b> (работа вообще), <b>accommodation, travel</b></li></ul>' +
      '<p>Что из этого следует:</p>' +
      '<ul><li>нет <b>a/an</b> и нет <b>-s</b>: <em>We got <b>some advice</b>.</em></li><li>глагол в ед. числе: <em>The news <b>is</b> good.</em></li><li>количество: <b>much, little, a lot of, some, any</b>, а не many / few</li><li>«один» — через <b>a piece of, a bit of, an item of</b>: <em><b>a piece of</b> advice, <b>two pieces of</b> luggage</em></li></ul>' +
      '<p>Некоторые слова меняют смысл: <em>paper</em> (бумага) — <em>a paper</em> (газета, статья); <em>coffee</em> — <em>two coffees</em> (две чашки); <em>time</em> (время) — <em>three times</em> (три раза); <em>experience</em> (опыт) — <em>an experience</em> (случай).</p>',
      '<p>Manche englischen Nomen sind nicht zählbar, obwohl man sie im Deutschen in den Plural setzt („Informationen, Ratschläge, Möbel“):</p>' +
      '<ul><li><b>advice, information, news, research, progress, homework, knowledge</b></li><li><b>furniture, luggage, equipment, money, traffic, rubbish, bread</b></li><li><b>weather, work</b> (Arbeit allgemein), <b>accommodation, travel</b></li></ul>' +
      '<p>Das bedeutet:</p>' +
      '<ul><li>kein <b>a/an</b>, kein <b>-s</b>: <em>We got <b>some advice</b>.</em></li><li>Verb im Singular: <em>The news <b>is</b> good.</em></li><li>Mengen mit <b>much, little, a lot of, some, any</b>, nicht many / few</li><li>„ein(e)“ mit <b>a piece of, a bit of, an item of</b>: <em><b>a piece of</b> advice, <b>two pieces of</b> luggage</em></li></ul>' +
      '<p>Bei einigen Wörtern ändert sich die Bedeutung: <em>paper</em> (Papier) — <em>a paper</em> (Zeitung, Aufsatz); <em>coffee</em> — <em>two coffees</em> (zwei Tassen); <em>time</em> (Zeit) — <em>three times</em> (dreimal); <em>experience</em> (Erfahrung) — <em>an experience</em> (Erlebnis).</p>'),
    tables: [table('Как сказать «один»', 'So sagt man „ein(e)“', ['неисчисляемое', 'единица', 'исчисляемый синоним'], ['nicht zählbar', 'eine Einheit', 'zählbares Synonym'], [0, 1, 2],
      [['advice', 'a piece of advice', 'a tip'], ['luggage', 'a piece of luggage', 'a suitcase'], ['work', 'a piece of work', 'a job'], ['bread', 'a slice / loaf of bread', 'a roll'], ['news', 'a piece of news', 'a report'], ['accommodation', 'a place to stay', 'a flat, a room']],
      [['advice', 'a piece of advice', 'a tip'], ['luggage', 'a piece of luggage', 'a suitcase'], ['work', 'a piece of work', 'a job'], ['bread', 'a slice / loaf of bread', 'a roll'], ['news', 'a piece of news', 'a report'], ['accommodation', 'a place to stay', 'a flat, a room']])],
    examples: [
      ex('Can I give you [[a piece of advice]]?', 'Можно дать тебе один совет?', 'Darf ich dir einen Rat geben?'),
      ex('The [[news is]] on at ten.', 'Новости в десять.', 'Die Nachrichten kommen um zehn.'),
      ex('We don’t have [[much luggage]].', 'У нас немного багажа.', 'Wir haben nicht viel Gepäck.'),
      ex('This [[information]] is out of date.', 'Эта информация устарела.', 'Diese Informationen sind veraltet.'),
      ex('She’s looking for [[work]] in Bristol.', 'Она ищет работу в Бристоле.', 'Sie sucht Arbeit in Bristol.')
    ],
    pitfalls: [
      pit('informations, advices — ошибка', 'informations, advices sind falsch', '<span class="wrong">He gave me two advices.</span> → <span class="right">He gave me two pieces of advice.</span>', '<span class="wrong">I need some informations.</span> → <span class="right">I need some information.</span> <span class="wrong">two advices</span> → <span class="right">two pieces of advice</span>'),
      pit('Деньги — it', 'money = it', '<span class="wrong">The money are on the table.</span> → <span class="right">The money is on the table.</span>', 'hair, money, news haben ein Singularverb: <span class="right">Her hair is long.</span> (nicht <span class="wrong">Her hairs are long</span>)')
    ],
    drills: [
      ch('en-g-cu-1', 'She gave me some useful ___.', ['advice', 'advices', 'an advice'], 'advice неисчисляемое.', 'advice ist nicht zählbar.'),
      ch('en-g-cu-2', 'The news ___ terrible.', ['is', 'are', 'were'], 'news — глагол в ед. числе.', 'news steht mit Singularverb.'),
      gap('en-g-cu-3', 'I only have one ___ of luggage.', 'piece', 'a piece of luggage.', 'a piece of luggage.', ['item']),
      ch('en-g-cu-4', 'How ___ furniture do you need?', ['much', 'many', 'few'], 'furniture неисчисляемое → much.', 'furniture ist nicht zählbar → much.'),
      ch('en-g-cu-5', 'She found ___ at the hospital.', ['a job', 'a work', 'works'], '«место работы» → a job; work без артикля.', '„eine Stelle“ → a job; work steht ohne Artikel.'),
      ch('en-g-cu-6', 'We’ve made a lot of ___ this week.', ['progress', 'progresses', 'a progress'], 'progress неисчисляемое.', 'progress ist nicht zählbar.'),
      ch('en-g-cu-7', 'Two ___, please. One with milk.', ['coffees', 'coffee', 'pieces of coffee'], 'В кафе = две чашки → coffees.', 'Im Café = zwei Tassen → coffees.'),
      gap('en-g-cu-8', 'The money ___ on the table. (be, present)', 'is', 'money → is.', 'money → is.')
    ]
  });

  /* ---------- B1 · present simple / continuous, stative verbs ---------- */
  lesson('Present simple or continuous? Stative verbs', {
    id: 'present-stative', level: 'B1',
    title: 'Present simple, present continuous and stative verbs',
    summary: b('I work — вообще; I’m working — сейчас. Но know, want, like, believe обычно не ставят в continuous.', 'I work = generell; I’m working = gerade. Verben wie know, want, like, believe stehen normalerweise nicht in der -ing-Form.'),
    explanation: b(
      '<p><b>Present Simple</b> — привычки, факты, расписания: <em>I <b>work</b> in a bank. The train <b>leaves</b> at nine.</em></p>' +
      '<p><b>Present Continuous</b> (am/is/are + -ing) — прямо сейчас, временно или в процессе изменения: <em>I<b>’m working</b> from home this week. Prices <b>are rising</b>.</em></p>' +
      '<p><b>Глаголы состояния</b> (stative verbs) обычно стоят только в Simple, даже если речь о «сейчас»:</p>' +
      '<ul><li>мысли: <em>know, believe, understand, remember, mean, agree</em></li><li>чувства: <em>like, love, hate, want, need, prefer</em></li><li>обладание: <em>have, own, belong, contain, cost</em></li><li>восприятие: <em>see, hear, smell, taste, seem</em></li></ul>' +
      '<p>Некоторые бывают и тем, и другим, но со сменой смысла:</p>' +
      '<ul><li><em>I <b>think</b> it’s fine.</em> (считаю) ↔ <em>I<b>’m thinking</b> about it.</em> (обдумываю)</li><li><em>I <b>have</b> a car.</em> ↔ <em>I<b>’m having</b> lunch.</em></li><li><em>I <b>see</b>.</em> (понимаю) ↔ <em>I<b>’m seeing</b> the doctor tomorrow.</em> (встречаюсь)</li></ul>',
      '<p><b>Present Simple</b> für Gewohnheiten, Fakten, Fahrpläne: <em>I <b>work</b> in a bank. The train <b>leaves</b> at nine.</em></p>' +
      '<p><b>Present Continuous</b> (am/is/are + -ing) für jetzt, vorübergehend oder im Wandel: <em>I<b>’m working</b> from home this week. Prices <b>are rising</b>.</em> Im Deutschen steht für beides das Präsens.</p>' +
      '<p><b>Zustandsverben</b> (stative verbs) stehen normalerweise nur im Simple, auch bei „gerade jetzt“:</p>' +
      '<ul><li>Denken: <em>know, believe, understand, remember, mean, agree</em></li><li>Gefühle: <em>like, love, hate, want, need, prefer</em></li><li>Besitz: <em>have, own, belong, contain, cost</em></li><li>Wahrnehmung: <em>see, hear, smell, taste, seem</em></li></ul>' +
      '<p>Manche gibt es in beiden Formen — mit anderer Bedeutung:</p>' +
      '<ul><li><em>I <b>think</b> it’s fine.</em> (meine) ↔ <em>I<b>’m thinking</b> about it.</em> (denke gerade nach)</li><li><em>I <b>have</b> a car.</em> ↔ <em>I<b>’m having</b> lunch.</em></li><li><em>I <b>see</b>.</em> (verstehe) ↔ <em>I<b>’m seeing</b> the doctor tomorrow.</em> (habe einen Termin)</li></ul>'),
    tables: [table('Сигналы времени', 'Signalwörter', ['Simple', 'Continuous'], ['Simple', 'Continuous'], [0, 1],
      [['every day, usually, often', 'now, at the moment'], ['on Mondays', 'this week, currently'], ['I don’t understand.', 'I’m learning to drive.'], ['The bus leaves at six.', 'I’m leaving tomorrow.']],
      [['every day, usually, often', 'now, at the moment'], ['on Mondays', 'this week, currently'], ['I don’t understand.', 'I’m learning to drive.'], ['The bus leaves at six.', 'I’m leaving tomorrow.']])],
    examples: [
      ex('She usually [[walks]] to work, but today she[[’s taking]] the bus.', 'Обычно она ходит на работу пешком, но сегодня едет на автобусе.', 'Normalerweise geht sie zu Fuß zur Arbeit, aber heute nimmt sie den Bus.'),
      ex('I [[don’t understand]] this question.', 'Я не понимаю этот вопрос.', 'Ich verstehe diese Frage nicht.'),
      ex('We[[’re thinking]] of moving to Wales.', 'Мы подумываем переехать в Уэльс.', 'Wir überlegen, nach Wales zu ziehen.'),
      ex('This soup [[tastes]] of garlic.', 'Этот суп отдаёт чесноком.', 'Diese Suppe schmeckt nach Knoblauch.'),
      ex('The children [[are growing]] up so fast.', 'Дети так быстро растут.', 'Die Kinder werden so schnell groß.')
    ],
    pitfalls: [
      pit('I am agree', 'I am agree', 'agree — глагол: <span class="wrong">I am agree.</span> → <span class="right">I agree.</span>', 'agree ist ein Verb: <span class="wrong">I am agree.</span> → <span class="right">I agree.</span>'),
      pit('I’m knowing, I’m wanting', 'I’m knowing, I’m wanting', '<span class="wrong">I’m wanting a coffee.</span> → <span class="right">I want a coffee.</span> Слоган <em>I’m loving it</em> — намеренная игра.', '<span class="wrong">I’m wanting a coffee.</span> → <span class="right">I want a coffee.</span> Der Slogan <em>I’m loving it</em> spielt bewusst damit.')
    ],
    drills: [
      ch('en-g-ps-1', 'Shh! The baby ___.', ['is sleeping', 'sleeps', 'sleep'], 'Прямо сейчас → continuous.', 'Gerade jetzt → continuous.'),
      ch('en-g-ps-2', 'I ___ what you mean.', ['understand', 'am understanding', 'understanding'], 'understand — глагол состояния.', 'understand ist ein Zustandsverb.'),
      gap('en-g-ps-3', 'Water ___ at 100 °C. (boil)', 'boils', 'Факт → Present Simple.', 'Fakt → Present Simple.'),
      ch('en-g-ps-4', 'I ___ lunch with Kate at the moment — can I call you back?', ['’m having', 'have', '’ve'], 'have lunch — действие → continuous.', 'have lunch ist eine Handlung → continuous.'),
      gap('en-g-ps-5', 'What are you ___ about? You look worried. (think)', 'thinking', '«О чём думаешь (сейчас)?» → continuous.', '„Worüber denkst du gerade nach?“ → continuous.'),
      ch('en-g-ps-6', 'This jacket ___ to my brother.', ['belongs', 'is belonging', 'belong'], 'belong — состояние.', 'belong ist ein Zustand.'),
      ch('en-g-ps-7', 'We ___ with my parents until our flat is ready.', ['’re living', 'live', 'lives'], 'Временная ситуация → continuous.', 'Vorübergehend → continuous.'),
      ch('en-g-ps-8', 'Which sentence is correct?', ['I agree with you.', 'I am agree with you.', 'I’m agreeing with you completely.'], 'agree без be и обычно без -ing.', 'agree ohne be und normalerweise ohne -ing.')
    ]
  });

  /* ---------- B1 · comparison ---------- */
  lesson('Comparison: -er, more, as … as, the most', {
    id: 'comparison', level: 'B1',
    title: 'Comparatives and superlatives',
    summary: b('cheaper / more expensive, the cheapest / the most expensive, as cheap as; good — better — best.', 'cheaper / more expensive, the cheapest / the most expensive, as cheap as; good — better — best.'),
    explanation: b(
      '<ul><li><b>Короткие</b> слова (1 слог, 2 слога на -y): <b>-er / the -est</b>: <em>cheap — cheap<b>er</b> — the cheap<b>est</b>; easy — eas<b>ier</b></em>.</li>' +
      '<li><b>Длинные</b>: <b>more / the most</b>: <em><b>more</b> comfortable — <b>the most</b> comfortable</em>.</li>' +
      '<li><b>Исключения</b>: <em>good — better — best; bad — worse — worst; far — further — furthest; little — less — least; many/much — more — most</em>.</li></ul>' +
      '<p><b>than</b> — «чем»: <em>This flat is bigger <b>than</b> ours.</em> После него — <em>me / him</em> или <em>I am / he is</em>.</p>' +
      '<p><b>as … as</b> — «такой же, как»; <b>not as … as</b> — «не такой, как»: <em>It’s <b>not as cold as</b> yesterday.</em></p>' +
      '<p><b>the … the …</b> — «чем… тем…»: <em><b>The sooner, the better.</b> <b>The more</b> you practise, <b>the easier</b> it gets.</em></p>' +
      '<p>После превосходной степени — <b>in</b> для мест и групп, <b>of</b> для множеств: <em>the tallest building <b>in</b> the city, the best <b>of</b> all</em>.</p>',
      '<ul><li><b>Kurze</b> Adjektive (1 Silbe, 2 Silben auf -y): <b>-er / the -est</b>: <em>cheap — cheap<b>er</b> — the cheap<b>est</b>; easy — eas<b>ier</b></em>.</li>' +
      '<li><b>Lange</b>: <b>more / the most</b>: <em><b>more</b> comfortable — <b>the most</b> comfortable</em> — anders als im Deutschen nie mit -er.</li>' +
      '<li><b>Unregelmäßig</b>: <em>good — better — best; bad — worse — worst; far — further — furthest; little — less — least; many/much — more — most</em>.</li></ul>' +
      '<p><b>than</b> = „als“: <em>This flat is bigger <b>than</b> ours.</em></p>' +
      '<p><b>as … as</b> = „so … wie“; <b>not as … as</b> = „nicht so … wie“: <em>It’s <b>not as cold as</b> yesterday.</em></p>' +
      '<p><b>the … the …</b> = „je … desto“: <em><b>The sooner, the better.</b> <b>The more</b> you practise, <b>the easier</b> it gets.</em></p>' +
      '<p>Nach dem Superlativ <b>in</b> bei Orten und Gruppen, <b>of</b> bei Mengen: <em>the tallest building <b>in</b> the city, the best <b>of</b> all</em>.</p>'),
    tables: [table('Правописание', 'Schreibung', ['Правило', 'Пример'], ['Regel', 'Beispiel'], [1],
      [['+ er / est', 'fast — faster — fastest'], ['немая e: + r / st', 'nice — nicer — nicest'], ['краткая гласная + согласная: удвоение', 'big — bigger — biggest'], ['согласная + y → i', 'happy — happier — happiest'], ['исключения', 'good — better — best']],
      [['+ er / est', 'fast — faster — fastest'], ['stummes e: + r / st', 'nice — nicer — nicest'], ['kurzer Vokal + Konsonant: Verdopplung', 'big — bigger — biggest'], ['Konsonant + y → i', 'happy — happier — happiest'], ['unregelmäßig', 'good — better — best']])],
    examples: [
      ex('The train is [[more expensive than]] the bus.', 'Поезд дороже автобуса.', 'Der Zug ist teurer als der Bus.'),
      ex('It’s [[the best]] film I’ve ever seen.', 'Это лучший фильм, который я видел.', 'Das ist der beste Film, den ich je gesehen habe.'),
      ex('My coffee isn’t [[as strong as]] yours.', 'Мой кофе не такой крепкий, как твой.', 'Mein Kaffee ist nicht so stark wie deiner.'),
      ex('[[The older]] I get, [[the less]] I care.', 'Чем старше я становлюсь, тем меньше меня это волнует.', 'Je älter ich werde, desto egaler ist es mir.'),
      ex('Things are getting [[worse and worse]].', 'Становится всё хуже и хуже.', 'Es wird immer schlimmer.')
    ],
    pitfalls: [
      pit('Не удваивайте степень', 'Nicht doppelt steigern', '<span class="wrong">more cheaper</span> → <span class="right">cheaper</span> / <span class="right">much cheaper</span>', '<span class="wrong">more cheaper</span> → <span class="right">cheaper</span>; „viel billiger“ = <span class="right">much cheaper</span>'),
      pit('than, а не as', 'than, nicht as', '<span class="wrong">bigger as</span> → <span class="right">bigger than</span>; но <span class="right">as big as</span>.', 'Deutsches „als“ verführt: <span class="wrong">bigger as</span> → <span class="right">bigger than</span>. Aber: <span class="right">as big as</span>.')
    ],
    drills: [
      ch('en-g-cp-1', 'This hotel is ___ than the last one.', ['more comfortable', 'comfortabler', 'most comfortable'], 'Длинное слово → more.', 'Langes Adjektiv → more.'),
      gap('en-g-cp-2', 'My cold is ___ than yesterday. (bad)', 'worse', 'bad — worse — worst.', 'bad — worse — worst.'),
      ch('en-g-cp-3', 'He isn’t as tall ___ his sister.', ['as', 'than', 'like'], 'as … as.', 'as … as.'),
      gap('en-g-cp-4', 'It’s the ___ city in the country. (big)', 'biggest', 'Удвоение g: biggest.', 'Verdopplung: biggest.'),
      ch('en-g-cp-5', '___ you leave, the less traffic there is.', ['The earlier', 'Earlier', 'The earliest'], 'the … the — «чем… тем».', 'the … the = je … desto.'),
      ch('en-g-cp-6', 'What’s the longest river ___ the world?', ['in', 'of', 'on'], 'Место → in the world.', 'Ort → in the world.'),
      ch('en-g-cp-7', 'Living here is ___ cheaper than in London.', ['much', 'more', 'very'], 'Усиление сравнения → much / a lot / far.', 'Verstärkung des Komparativs → much / a lot / far.'),
      ord('en-g-cp-8', 'Чем больше ты спишь, тем лучше себя чувствуешь.', 'Je mehr du schläfst, desto besser fühlst du dich.', ['The more', 'you', 'sleep,', 'the better', 'you', 'feel.'], 'the + сравнительная степень + подлежащее + глагол.', 'the + Komparativ + Subjekt + Verb.')
    ]
  });

  /* ---------- B1 · phrasal verbs word order ---------- */
  lesson('Phrasal verbs: turn it off, look after her', {
    id: 'phrasal-order', level: 'B1',
    title: 'Word order with phrasal verbs',
    summary: b('turn off the light = turn the light off, но с местоимением только turn it off. А look after her не разделяется.', 'turn off the light = turn the light off, mit Pronomen aber nur turn it off. look after her ist dagegen nicht trennbar.'),
    explanation: b(
      '<p>Есть три типа:</p>' +
      '<ul><li><b>Разделяемые</b> (turn off, pick up, put on, throw away, fill in): существительное — в середине или в конце, <b>местоимение — только в середине</b>: <em>Turn off the light. / Turn the light off. / Turn <b>it</b> off.</em></li>' +
      '<li><b>Неразделяемые</b> (look after, look for, get over, run into, deal with): дополнение всегда <b>после</b> частицы: <em>I look after <b>her</b>.</em></li>' +
      '<li><b>Из трёх частей</b> (look forward to, put up with, run out of, get on with) — никогда не разделяются: <em>I can’t put up with <b>it</b>.</em></li></ul>' +
      '<p>У многих нет дополнения вообще: <em>The plane <b>took off</b>. Our car <b>broke down</b>.</em></p>' +
      '<p>Длинное дополнение ставят в конец: <em>Please fill in <b>the form that was sent to you</b>.</em></p>',
      '<p>Es gibt drei Typen:</p>' +
      '<ul><li><b>Trennbar</b> (turn off, pick up, put on, throw away, fill in): Nomen in der Mitte oder am Ende, <b>Pronomen nur in der Mitte</b>: <em>Turn off the light. / Turn the light off. / Turn <b>it</b> off.</em></li>' +
      '<li><b>Nicht trennbar</b> (look after, look for, get over, run into, deal with): Objekt immer <b>nach</b> der Partikel: <em>I look after <b>her</b>.</em></li>' +
      '<li><b>Dreiteilig</b> (look forward to, put up with, run out of, get on with) — nie getrennt: <em>I can’t put up with <b>it</b>.</em></li></ul>' +
      '<p>Viele haben gar kein Objekt: <em>The plane <b>took off</b>. Our car <b>broke down</b>.</em></p>' +
      '<p>Lange Objekte stehen am Ende: <em>Please fill in <b>the form that was sent to you</b>.</em> Anders als im Deutschen kann die Partikel also direkt beim Verb bleiben.</p>'),
    tables: [table('Три типа', 'Drei Typen', ['тип', 'с существительным', 'с местоимением'], ['Typ', 'mit Nomen', 'mit Pronomen'], [1, 2],
      [['разделяемый', 'put your coat on / put on your coat', 'put it on'], ['неразделяемый', 'look after the dog', 'look after it'], ['три части', 'run out of milk', 'run out of it'], ['без дополнения', 'The car broke down.', '—']],
      [['trennbar', 'put your coat on / put on your coat', 'put it on'], ['nicht trennbar', 'look after the dog', 'look after it'], ['dreiteilig', 'run out of milk', 'run out of it'], ['ohne Objekt', 'The car broke down.', '—']])],
    examples: [
      ex('If you don’t know the word, [[look it up]].', 'Если не знаешь слово, посмотри его в словаре.', 'Wenn du das Wort nicht kennst, schlag es nach.'),
      ex('Could you [[turn the music down]]?', 'Можешь сделать музыку потише?', 'Könntest du die Musik leiser machen?'),
      ex('I [[ran into him]] at the airport.', 'Я случайно встретил его в аэропорту.', 'Ich habe ihn zufällig am Flughafen getroffen.'),
      ex('We’ve [[run out of]] coffee.', 'У нас кончился кофе.', 'Uns ist der Kaffee ausgegangen.'),
      ex('Don’t [[throw them away]] — they’re still good.', 'Не выбрасывай их, они ещё хорошие.', 'Wirf sie nicht weg — sie sind noch gut.')
    ],
    pitfalls: [
      pit('turn off it', 'turn off it', '<span class="wrong">Turn off it.</span> → <span class="right">Turn it off.</span>', '<span class="wrong">Turn off it.</span> → <span class="right">Turn it off.</span>'),
      pit('look her after', 'look her after', '<span class="wrong">Can you look her after?</span> → <span class="right">Can you look after her?</span>', 'Nicht wie im Deutschen trennen: <span class="wrong">Can you look her after?</span> → <span class="right">Can you look after her?</span>')
    ],
    drills: [
      ch('en-g-po-1', 'The TV is too loud. Can you ___?', ['turn it down', 'turn down it', 'turned it down'], 'Местоимение в середину.', 'Pronomen in die Mitte.'),
      ch('en-g-po-2', 'Who’s going to ___ while you’re away?', ['look after them', 'look them after', 'look after'], 'look after не разделяется.', 'look after ist nicht trennbar.'),
      ch('en-g-po-3', 'I’m looking forward to ___.', ['it', 'it to', 'there'], 'Три части + дополнение в конце.', 'Dreiteilig, Objekt am Ende.'),
      ch('en-g-po-4', 'Here’s the form. Please ___.', ['fill it in', 'fill in it', 'it fill in'], 'fill in разделяемый → fill it in.', 'fill in ist trennbar → fill it in.'),
      gap('en-g-po-5', 'We ran into ___ at the market. (they)', 'them', 'run into не разделяется: into them.', 'run into ist nicht trennbar: into them.'),
      ch('en-g-po-6', 'Your shoes are wet. ___!', ['Take them off', 'Take off them', 'Take off they'], 'take off разделяемый → take them off.', 'take off ist trennbar → take them off.'),
      ch('en-g-po-7', 'How do you ___ all that noise?', ['put up with', 'put with up', 'put up'], 'put up with — «мириться с».', 'put up with = ertragen.'),
      ord('en-g-po-8', 'Подбери их, пожалуйста.', 'Heb sie bitte auf.', ['Pick', 'them', 'up,', 'please.'], 'pick + местоимение + up.', 'pick + Pronomen + up.')
    ]
  });

  /* ---------- B1 · in / on / at ---------- */
  lesson('in, on, at: time and place', {
    id: 'in-on-at', level: 'B1',
    title: 'Prepositions of time and place: in, on, at',
    summary: b('at — точка, on — день или поверхность, in — отрезок или пространство: at six, on Monday, in May; at the door, on the wall, in the room.', 'at = Punkt, on = Tag oder Fläche, in = Zeitraum oder Raum: at six, on Monday, in May; at the door, on the wall, in the room.'),
    explanation: b(
      '<p><b>Время</b> — от точки к отрезку:</p>' +
      '<ul><li><b>at</b>: <em>at six, at noon, at night, at the weekend</em> (брит.), <em>at Christmas</em></li><li><b>on</b>: <em>on Monday, on 5 May, on my birthday, on Friday evening</em></li><li><b>in</b>: <em>in May, in 2020, in the morning, in summer, in ten minutes</em> (через)</li></ul>' +
      '<p>Без предлога: <em>last week, next year, this morning, every day</em>.</p>' +
      '<p><b>Место</b>:</p>' +
      '<ul><li><b>at</b> — точка, адрес, мероприятие: <em>at the bus stop, at home, at work, at school, at a party, at 10 King Street</em></li>' +
      '<li><b>on</b> — поверхность, линия, этаж, транспорт, где можно ходить: <em>on the wall, on the second floor, on the left, on the bus, on the plane, on the internet</em></li>' +
      '<li><b>in</b> — внутри, в городе и стране, в машине: <em>in the kitchen, in Berlin, in the car, in a taxi, in the photo, in bed</em></li></ul>' +
      '<p>Движение: <b>to</b> (<em>go to work</em>), но <b>arrive at / in</b>: <em>arrive <b>at</b> the station, arrive <b>in</b> London</em>. <b>home</b> без предлога: <em>go home</em>.</p>',
      '<p><b>Zeit</b> — vom Punkt zum Zeitraum:</p>' +
      '<ul><li><b>at</b>: <em>at six, at noon, at night, at the weekend</em> (brit.), <em>at Christmas</em></li><li><b>on</b>: <em>on Monday, on 5 May, on my birthday, on Friday evening</em></li><li><b>in</b>: <em>in May, in 2020, in the morning, in summer, in ten minutes</em></li></ul>' +
      '<p>Ohne Präposition: <em>last week, next year, this morning, every day</em>.</p>' +
      '<p><b>Ort</b>:</p>' +
      '<ul><li><b>at</b> — Punkt, Adresse, Veranstaltung: <em>at the bus stop, at home, at work, at school, at a party, at 10 King Street</em></li>' +
      '<li><b>on</b> — Fläche, Linie, Etage, Verkehrsmittel zum Herumlaufen: <em>on the wall, on the second floor, on the left, on the bus, on the plane, on the internet</em></li>' +
      '<li><b>in</b> — innen, Stadt und Land, Auto: <em>in the kitchen, in Berlin, in the car, in a taxi, in the photo, in bed</em></li></ul>' +
      '<p>Bewegung: <b>to</b> (<em>go to work</em>), aber <b>arrive at / in</b>: <em>arrive <b>at</b> the station, arrive <b>in</b> London</em>. <b>home</b> ohne Präposition: <em>go home</em>.</p>'),
    tables: [table('Время и место', 'Zeit und Ort', ['', 'время', 'место'], ['', 'Zeit', 'Ort'], [0, 1, 2],
      [['at', 'at 7 o’clock, at night', 'at the station, at home'], ['on', 'on Tuesday, on 1 June', 'on the table, on the train'], ['in', 'in July, in the evening', 'in the box, in Spain']],
      [['at', 'at 7 o’clock, at night', 'at the station, at home'], ['on', 'on Tuesday, on 1 June', 'on the table, on the train'], ['in', 'in July, in the evening', 'in the box, in Spain']])],
    examples: [
      ex('The meeting is [[on]] Thursday [[at]] ten.', 'Встреча в четверг в десять.', 'Das Treffen ist am Donnerstag um zehn.'),
      ex('We met [[in]] 2015 [[at]] a wedding.', 'Мы познакомились в 2015 году на свадьбе.', 'Wir haben uns 2015 auf einer Hochzeit kennengelernt.'),
      ex('I read it [[on]] the internet.', 'Я прочитал это в интернете.', 'Das habe ich im Internet gelesen.'),
      ex('Who’s the woman [[in]] this photo?', 'Кто эта женщина на фото?', 'Wer ist die Frau auf diesem Foto?'),
      ex('We arrived [[at]] the airport two hours early.', 'Мы приехали в аэропорт на два часа раньше.', 'Wir sind zwei Stunden zu früh am Flughafen angekommen.')
    ],
    pitfalls: [
      pit('«На» ≠ on', '„am“ ≠ at', 'на фото = <span class="right">in the photo</span>, на работе = <span class="right">at work</span>, на улице (адрес) = <span class="right">in the street</span>.', '„am Montag“ = <span class="right">on Monday</span>, „am Morgen“ = <span class="right">in the morning</span>, „auf dem Foto“ = <span class="right">in the photo</span>.'),
      pit('in 2020, а не 2020', 'in 2020, nicht nur 2020', 'По-английски год с предлогом: <span class="right">I was born in 1998.</span>', 'Im Englischen mit Präposition: <span class="wrong">I was born 1998.</span> → <span class="right">I was born in 1998.</span>')
    ],
    drills: [
      ch('en-g-ioa-1', 'My birthday is ___ 12 April.', ['on', 'in', 'at'], 'Дата → on.', 'Datum → on.'),
      ch('en-g-ioa-2', 'I always wake up ___ night.', ['at', 'in', 'on'], 'at night, но in the night — «среди ночи».', 'at night — feste Wendung.'),
      gap('en-g-ioa-3', 'She was born ___ 1998.', 'in', 'Год → in.', 'Jahr → in.'),
      ch('en-g-ioa-4', 'They live ___ the third floor.', ['on', 'in', 'at'], 'Этаж → on.', 'Etage → on.'),
      ch('en-g-ioa-5', 'We arrived ___ Rome late in the evening.', ['in', 'at', 'to'], 'arrive in + город.', 'arrive in + Stadt.'),
      gap('en-g-ioa-6', 'He’s not here, he’s ___ work.', 'at', 'at work.', 'at work.'),
      ch('en-g-ioa-7', 'See you ___ next Friday!', ['—', 'on', 'at'], 'С next предлога нет.', 'Mit next steht keine Präposition.'),
      ch('en-g-ioa-8', 'I left my umbrella ___ the bus.', ['on', 'at', 'into'], 'on the bus, on the train, но in the car.', 'on the bus, on the train, aber in the car.')
    ]
  });

  /* ---------- B1 · some / any / no ---------- */
  lesson('some, any, no: somebody, anything, nowhere', {
    id: 'some-any', level: 'B1',
    title: 'some, any, no and their compounds',
    summary: b('some — в утверждениях и предложениях, any — в вопросах и отрицаниях, no — отрицание само по себе; any в утверждении — «любой».', 'some in Aussagen und Angeboten, any in Fragen und Verneinungen, no verneint schon allein; any in Aussagen heißt „jeder beliebige“.'),
    explanation: b(
      '<ul><li><b>some</b> (somebody, something, somewhere) — в утверждениях: <em>There’s <b>someone</b> at the door.</em> И в вопросах, если это предложение или просьба: <em>Would you like <b>some</b> tea? Can I have <b>some</b> water?</em></li>' +
      '<li><b>any</b> (anybody, anything, anywhere) — в вопросах и отрицаниях: <em>Is <b>anyone</b> home? I don’t know <b>anything</b> about it.</em> После <em>if</em>, <em>without</em>, <em>hardly</em> — тоже any.</li>' +
      '<li><b>any</b> в утверждении — «любой, какой угодно»: <em>You can come <b>any</b> time. <b>Anyone</b> can do it.</em></li>' +
      '<li><b>no</b> (nobody, nothing, nowhere) — глагол <b>без not</b>: <em><b>Nobody</b> called. = There were<b>n’t any</b> calls.</em></li></ul>' +
      '<p>Слова на -body / -one / -thing — ед. число: <em>Everybody <b>is</b> here.</em> А местоимение к ним — <em>they</em>: <em>Somebody left <b>their</b> phone.</em></p>' +
      '<p>Прилагательное идёт <b>после</b>: <em>something <b>interesting</b>, nothing <b>new</b>, somewhere <b>quiet</b></em>.</p>',
      '<ul><li><b>some</b> (somebody, something, somewhere) in Aussagen: <em>There’s <b>someone</b> at the door.</em> Auch in Fragen, wenn man etwas anbietet oder bittet: <em>Would you like <b>some</b> tea? Can I have <b>some</b> water?</em></li>' +
      '<li><b>any</b> (anybody, anything, anywhere) in Fragen und Verneinungen: <em>Is <b>anyone</b> home? I don’t know <b>anything</b> about it.</em> Auch nach <em>if</em>, <em>without</em>, <em>hardly</em>.</li>' +
      '<li><b>any</b> in Aussagen = „jeder beliebige, egal welcher“: <em>You can come <b>any</b> time. <b>Anyone</b> can do it.</em></li>' +
      '<li><b>no</b> (nobody, nothing, nowhere) — das Verb steht <b>ohne not</b>: <em><b>Nobody</b> called.</em></li></ul>' +
      '<p>-body / -one / -thing: Verb im Singular: <em>Everybody <b>is</b> here.</em> Das Pronomen dazu ist <em>they</em>: <em>Somebody left <b>their</b> phone.</em></p>' +
      '<p>Das Adjektiv steht <b>dahinter</b>, kleingeschrieben und ohne Endung: <em>something <b>interesting</b></em> (etwas Interessantes), <em>nothing <b>new</b></em>.</p>'),
    tables: [table('Обзор', 'Übersicht', ['', 'человек', 'вещь', 'место'], ['', 'Person', 'Sache', 'Ort'], [0, 1, 2, 3],
      [['some', 'somebody / someone', 'something', 'somewhere'], ['any', 'anybody / anyone', 'anything', 'anywhere'], ['no', 'nobody / no one', 'nothing', 'nowhere'], ['every', 'everybody / everyone', 'everything', 'everywhere']],
      [['some', 'somebody / someone', 'something', 'somewhere'], ['any', 'anybody / anyone', 'anything', 'anywhere'], ['no', 'nobody / no one', 'nothing', 'nowhere'], ['every', 'everybody / everyone', 'everything', 'everywhere']])],
    examples: [
      ex('Is there [[anything]] in the fridge?', 'В холодильнике есть что-нибудь?', 'Ist etwas im Kühlschrank?'),
      ex('Let’s go [[somewhere quiet]].', 'Пойдём куда-нибудь, где тихо.', 'Lass uns irgendwohin gehen, wo es ruhig ist.'),
      ex('There’s [[nothing]] we can do.', 'Мы ничего не можем сделать.', 'Wir können nichts machen.'),
      ex('Would you like [[some]] more soup?', 'Хочешь ещё супа?', 'Möchtest du noch etwas Suppe?'),
      ex('You can sit [[anywhere]] you like.', 'Можешь сесть где угодно.', 'Du kannst dich hinsetzen, wo du willst.')
    ],
    pitfalls: [
      pit('Одно отрицание', 'Nur eine Verneinung', '<span class="wrong">I don’t know nothing.</span> → <span class="right">I don’t know anything. / I know nothing.</span>', '<span class="wrong">I don’t know nothing.</span> → <span class="right">I don’t know anything. / I know nothing.</span>'),
      pit('somebody ≠ anybody в утверждении', 'jeder ≠ somebody', '<em>Anybody can cook.</em> — готовить может любой. <em>Somebody can cook.</em> — кто-то умеет готовить.', '<em>Anybody can cook.</em> — Jeder kann kochen. <em>Somebody can cook.</em> — Irgendjemand kann kochen.')
    ],
    drills: [
      ch('en-g-sa-1', 'I didn’t see ___ in the office.', ['anybody', 'nobody', 'somebody'], 'not + any.', 'not + any.'),
      ch('en-g-sa-2', 'Would you like ___ cake?', ['some', 'many', 'no'], 'Предложение → some.', 'Angebot → some.'),
      gap('en-g-sa-3', 'It’s very easy. ___ can do it! (= it doesn’t matter who)', 'Anyone', 'any в утверждении = «любой».', 'any in Aussagen = jeder beliebige.', ['Anybody']),
      ch('en-g-sa-4', '___ told me about the party, so I didn’t go.', ['Nobody', 'Anybody', 'Somebody'], 'Без not → nobody.', 'Ohne not → nobody.'),
      ch('en-g-sa-5', 'Did you do ___ at the weekend?', ['anything interesting', 'interesting anything', 'something interestingly'], 'Прилагательное после anything.', 'Adjektiv nach anything.'),
      ch('en-g-sa-6', 'Everybody ___ hungry.', ['is', 'are', 'be'], 'everybody — ед. число.', 'everybody steht mit Singular.'),
      gap('en-g-sa-7', 'He left without saying ___. He was completely silent.', 'anything', 'without + any.', 'without + any.', ['a word', 'a thing']),
      ch('en-g-sa-8', 'I’ve looked for my keys ___.', ['everywhere', 'anywhere', 'nowhere'], '«Везде» → everywhere.', '„überall“ → everywhere.')
    ]
  });

  /* ---------- B2 · so do I / neither ---------- */
  lesson('So do I, neither do I, both, either, neither', {
    id: 'so-neither', level: 'B2',
    title: 'So do I, neither do I — and both / either / neither',
    summary: b('«Я тоже»: So do I. «Я тоже нет»: Neither do I. Вспомогательный глагол берут из первой фразы.', '„Ich auch“: So do I. „Ich auch nicht“: Neither do I. Das Hilfsverb kommt aus dem ersten Satz.'),
    explanation: b(
      '<p>Согласие строится так: <b>so / neither + вспомогательный глагол + подлежащее</b> (порядок как в вопросе!):</p>' +
      '<ul><li><em>I’m tired. — <b>So am I.</b></em></li><li><em>I like jazz. — <b>So do I.</b></em></li><li><em>I’ve never been there. — <b>Neither have I.</b></em></li><li><em>I can’t swim. — <b>Neither can I.</b></em></li></ul>' +
      '<p>Вспомогательный глагол повторяет время первой фразы: Past Simple → <b>did</b>, Present Perfect → <b>have / has</b>, will → <b>will</b>.</p>' +
      '<p>Проще и разговорнее: <em>Me too. / Me neither. / I do too. / I don’t either.</em> Возражение: <em>I like jazz. — <b>I don’t.</b></em> · <em>I didn’t enjoy it. — <b>I did!</b></em></p>' +
      '<p><b>both</b> — оба, <b>either</b> — любой из двух, <b>neither</b> — ни один из двух:</p>' +
      '<ul><li><em><b>Both</b> films <b>are</b> good.</em></li><li><em>You can take <b>either</b> bus.</em></li><li><em><b>Neither</b> answer <b>is</b> right.</em></li><li>пары: <b>both … and, either … or, neither … nor</b></li></ul>',
      '<p>Zustimmung: <b>so / neither + Hilfsverb + Subjekt</b> (Wortstellung wie in der Frage!):</p>' +
      '<ul><li><em>I’m tired. — <b>So am I.</b></em> (Ich auch.)</li><li><em>I like jazz. — <b>So do I.</b></em></li><li><em>I’ve never been there. — <b>Neither have I.</b></em> (Ich auch nicht.)</li><li><em>I can’t swim. — <b>Neither can I.</b></em></li></ul>' +
      '<p>Das Hilfsverb richtet sich nach dem ersten Satz: Past Simple → <b>did</b>, Present Perfect → <b>have / has</b>, will → <b>will</b>.</p>' +
      '<p>Einfacher und lockerer: <em>Me too. / Me neither. / I do too. / I don’t either.</em> Widerspruch: <em>I like jazz. — <b>I don’t.</b></em> · <em>I didn’t enjoy it. — <b>I did!</b></em> (Ich schon!)</p>' +
      '<p><b>both</b> = beide, <b>either</b> = einer von beiden (egal welcher), <b>neither</b> = keiner von beiden:</p>' +
      '<ul><li><em><b>Both</b> films <b>are</b> good.</em></li><li><em>You can take <b>either</b> bus.</em></li><li><em><b>Neither</b> answer <b>is</b> right.</em></li><li>Paare: <b>both … and, either … or, neither … nor</b></li></ul>'),
    tables: [table('Ответы', 'Antworten', ['Фраза', 'Я тоже', 'А я — нет / да'], ['Aussage', 'Ich auch (nicht)', 'Ich nicht / Ich schon'], [0, 1, 2],
      [['I’m hungry.', 'So am I.', 'I’m not.'], ['She works a lot.', 'So do I.', 'I don’t.'], ['I haven’t eaten.', 'Neither have I.', 'I have.'], ['We went home.', 'So did we.', 'We didn’t.'], ['I won’t go.', 'Neither will I.', 'I will.']],
      [['I’m hungry.', 'So am I.', 'I’m not.'], ['She works a lot.', 'So do I.', 'I don’t.'], ['I haven’t eaten.', 'Neither have I.', 'I have.'], ['We went home.', 'So did we.', 'We didn’t.'], ['I won’t go.', 'Neither will I.', 'I will.']])],
    examples: [
      ex('“I hate getting up early.” “[[So do I]].”', '«Ненавижу рано вставать». — «Я тоже».', '„Ich hasse es, früh aufzustehen.“ — „Ich auch.“'),
      ex('My brother can’t drive, and [[neither can I]].', 'Мой брат не водит, и я тоже.', 'Mein Bruder kann nicht Auto fahren und ich auch nicht.'),
      ex('[[Neither]] of my parents [[speaks]] English.', 'Никто из моих родителей не говорит по-английски.', 'Keiner meiner Eltern spricht Englisch.'),
      ex('We can go on [[either]] Saturday [[or]] Sunday.', 'Мы можем поехать либо в субботу, либо в воскресенье.', 'Wir können entweder am Samstag oder am Sonntag fahren.')
    ],
    pitfalls: [
      pit('Порядок слов', 'Wortstellung', '<span class="wrong">So I do.</span> (= «так и есть») → <span class="right">So do I.</span> (= «я тоже»)', '<span class="wrong">So I do.</span> („stimmt, das tue ich“) → <span class="right">So do I.</span> („ich auch“)'),
      pit('neither уже отрицание', 'neither ist schon verneint', '<span class="wrong">I don’t like neither.</span> → <span class="right">I like neither. / I don’t like either.</span>', '<span class="wrong">I don’t like neither.</span> → <span class="right">I like neither. / I don’t like either.</span>')
    ],
    drills: [
      ch('en-g-sn-1', '“I’ve finished.” “___.”', ['So have I', 'So do I', 'So I have'], 'have finished → So have I.', 'have finished → So have I.'),
      ch('en-g-sn-2', '“I didn’t sleep well.” “___.”', ['Neither did I', 'Neither do I', 'So didn’t I'], 'Past Simple, отрицание → Neither did I.', 'Past Simple, verneint → Neither did I.'),
      gap('en-g-sn-3', '“I’m from Leeds.” “Really? So ___ I!”', 'am', 'be → So am I.', 'be → So am I.'),
      ch('en-g-sn-4', '___ of the two hotels had free rooms, so we went home.', ['Neither', 'Both', 'Either'], 'Ни одного из двух → neither.', 'Keins von beiden → neither.'),
      ch('en-g-sn-5', 'Tea or coffee? — ___ is fine, thanks.', ['Either', 'Both', 'Neither'], '«Любое из двух» → either is.', '„Egal, eins von beiden“ → either is.'),
      gap('en-g-sn-6', 'It’s both cheap ___ delicious.', 'and', 'both … and.', 'both … and.'),
      ch('en-g-sn-7', '“She didn’t like it.” “Really? ___! It was great.”', ['I did', 'So did I', 'Neither did I'], 'Возражение → I did.', 'Widerspruch → I did.'),
      ord('en-g-sn-8', 'Ни он, ни его жена не пришли.', 'Weder er noch seine Frau sind gekommen.', ['Neither', 'he', 'nor', 'his wife', 'came.'], 'neither … nor, глагол без отрицания.', 'neither … nor, Verb ohne Verneinung.')
    ]
  });

  /* ---------- B2 · adjective order ---------- */
  lesson('Adjective order: a lovely old wooden table', {
    id: 'adjective-order', level: 'B2',
    title: 'The order of adjectives',
    summary: b('Мнение → размер → возраст → форма → цвет → происхождение → материал → назначение: a lovely small old round brown French wooden dining table.', 'Meinung → Größe → Alter → Form → Farbe → Herkunft → Material → Zweck: a lovely small old round brown French wooden dining table.'),
    explanation: b(
      '<p>Если перед существительным несколько прилагательных, их порядок в английском почти фиксирован. Носители чувствуют ошибку сразу, хотя правило назвать не могут:</p>' +
      '<p><b>мнение – размер – возраст – форма – цвет – происхождение – материал – назначение</b></p>' +
      '<ul><li><em>a <b>beautiful old</b> house</em> (мнение + возраст)</li><li><em>a <b>big black</b> dog</em> (размер + цвет)</li><li><em>an <b>expensive Italian leather</b> bag</em> (мнение + происхождение + материал)</li><li><em>a <b>new sleeping</b> bag</em> (возраст + назначение)</li></ul>' +
      '<p>На практике больше трёх подряд не ставят. Лишнее выносят назад: <em>a big black dog <b>with</b> long ears</em>.</p>' +
      '<p><b>Запятые</b> ставят между прилагательными одного типа: <em>a long, boring meeting</em>. Между разными группами запятая не нужна: <em>a big red bus</em>. Два цвета соединяет <b>and</b>: <em>a black and white cat</em>.</p>',
      '<p>Stehen mehrere Adjektive vor einem Nomen, ist die Reihenfolge im Englischen ziemlich fest — ähnlich wie im Deutschen („ein schöner alter Holztisch“):</p>' +
      '<p><b>Meinung – Größe – Alter – Form – Farbe – Herkunft – Material – Zweck</b></p>' +
      '<ul><li><em>a <b>beautiful old</b> house</em> (Meinung + Alter)</li><li><em>a <b>big black</b> dog</em> (Größe + Farbe)</li><li><em>an <b>expensive Italian leather</b> bag</em> (Meinung + Herkunft + Material)</li><li><em>a <b>new sleeping</b> bag</em> (Alter + Zweck)</li></ul>' +
      '<p>Mehr als drei sind selten; den Rest stellt man nach: <em>a big black dog <b>with</b> long ears</em>.</p>' +
      '<p><b>Komma</b> nur zwischen Adjektiven derselben Art: <em>a long, boring meeting</em>, aber <em>a big red bus</em>. Zwei Farben verbindet <b>and</b>: <em>a black and white cat</em>.</p>'),
    tables: [table('Порядок', 'Reihenfolge', ['Группа', 'Примеры'], ['Gruppe', 'Beispiele'], [1],
      [['1 мнение', 'lovely, ugly, expensive'], ['2 размер', 'big, tiny, tall'], ['3 возраст', 'new, old, ancient'], ['4 форма', 'round, square, long'], ['5 цвет', 'red, dark blue'], ['6 происхождение', 'Italian, northern'], ['7 материал', 'wooden, cotton, plastic'], ['8 назначение', 'sleeping, running, dining']],
      [['1 Meinung', 'lovely, ugly, expensive'], ['2 Größe', 'big, tiny, tall'], ['3 Alter', 'new, old, ancient'], ['4 Form', 'round, square, long'], ['5 Farbe', 'red, dark blue'], ['6 Herkunft', 'Italian, northern'], ['7 Material', 'wooden, cotton, plastic'], ['8 Zweck', 'sleeping, running, dining']])],
    examples: [
      ex('They live in a [[lovely little stone]] cottage.', 'Они живут в прелестном маленьком каменном домике.', 'Sie wohnen in einem hübschen kleinen Steinhäuschen.'),
      ex('He was wearing a [[horrible old green]] jumper.', 'На нём был ужасный старый зелёный свитер.', 'Er trug einen scheußlichen alten grünen Pullover.'),
      ex('I bought a pair of [[comfortable black running]] shoes.', 'Я купил удобные чёрные кроссовки.', 'Ich habe bequeme schwarze Laufschuhe gekauft.'),
      ex('It was a [[long, tiring]] journey.', 'Это была долгая, утомительная поездка.', 'Es war eine lange, anstrengende Reise.')
    ],
    pitfalls: [
      pit('Мнение всегда впереди', 'Meinung steht vorn', '<span class="wrong">a wooden beautiful box</span> → <span class="right">a beautiful wooden box</span>', '<span class="wrong">a wooden beautiful box</span> → <span class="right">a beautiful wooden box</span>'),
      pit('Прилагательное без окончаний', 'Keine Endungen', 'Во множественном числе не меняется: <span class="right">two old Italian cars</span>.', 'Adjektive bleiben unverändert: <span class="right">two old Italian cars</span>.')
    ],
    drills: [
      ch('en-g-ao-1', 'She has a ___ dog.', ['friendly little brown', 'brown little friendly', 'little brown friendly'], 'мнение – размер – цвет.', 'Meinung – Größe – Farbe.'),
      ch('en-g-ao-2', 'We sat at a ___ table.', ['big round wooden', 'wooden round big', 'round big wooden'], 'размер – форма – материал.', 'Größe – Form – Material.'),
      ch('en-g-ao-3', 'He drives ___ car.', ['an expensive new German', 'a German new expensive', 'a new expensive German'], 'мнение – возраст – происхождение.', 'Meinung – Alter – Herkunft.'),
      ch('en-g-ao-4', 'Whose is this ___ bag?', ['small red leather', 'leather small red', 'red small leather'], 'размер – цвет – материал.', 'Größe – Farbe – Material.'),
      ord('en-g-ao-5', 'Это красивый старый итальянский город.', 'Das ist eine schöne alte italienische Stadt.', ['It’s', 'a', 'beautiful', 'old', 'Italian', 'town.'], 'мнение – возраст – происхождение.', 'Meinung – Alter – Herkunft.'),
      ch('en-g-ao-6', 'The bride wore a ___ dress.', ['long white silk', 'silk white long', 'white long silk'], 'размер – цвет – материал.', 'Größe – Farbe – Material.'),
      ch('en-g-ao-7', 'I need new ___ boots.', ['black hiking', 'hiking black', 'hiking and black'], 'Назначение стоит прямо перед существительным.', 'Der Zweck steht direkt vor dem Nomen.'),
      ch('en-g-ao-8', 'They have a ___ cat.', ['black and white', 'black white', 'black, white'], 'Два цвета соединяет and.', 'Zwei Farben verbindet and.')
    ]
  });

  /* ---------- B2 · whatever, whoever ---------- */
  lesson('whatever, whoever, wherever, however', {
    id: 'wh-ever', level: 'B2',
    title: 'Whatever, whoever, whichever, wherever, whenever, however',
    summary: b('«Что бы ни, кто бы ни, где бы ни, как бы ни» и «всё, что угодно».', '„Was auch immer, wer auch immer, wo auch immer, egal wie“ und „alles, was …“.'),
    explanation: b(
      '<p>Слова на <b>-ever</b> работают двумя способами:</p>' +
      '<ul><li><b>«неважно что / кто / где»</b> — отдельная часть через запятую: <em><b>Whatever</b> happens, don’t panic.</em> · <em><b>However</b> hard I try, I can’t remember his name.</em></li>' +
      '<li><b>«любой, кто / всё, что / каждый раз, когда»</b> — часть предложения без запятой: <em><b>Whoever</b> arrives first can start.</em> · <em>Take <b>whatever</b> you need.</em> · <em>Come <b>whenever</b> you like.</em></li></ul>' +
      '<p><b>whichever</b> — из ограниченного набора: <em>Take <b>whichever</b> seat you want.</em></p>' +
      '<p><b>however + прилагательное / наречие</b> = «как бы ни»: <em><b>However</b> late it is, call me.</em> Не путайте с <em>However, …</em> («однако»).</p>' +
      '<p>После -ever о будущем — <b>настоящее время</b>: <em>Whatever he <b>says</b>, I won’t agree.</em> <b>no matter what / who / how</b> значит то же самое.</p>' +
      '<p>Разговорное <em>Whatever.</em> — «Да какая разница / ну и ладно» — звучит грубовато.</p>',
      '<p>Wörter auf <b>-ever</b> haben zwei Funktionen:</p>' +
      '<ul><li><b>„egal was / wer / wo“</b> — eigener Satzteil mit Komma: <em><b>Whatever</b> happens, don’t panic.</em> · <em><b>However</b> hard I try, I can’t remember his name.</em></li>' +
      '<li><b>„jeder, der / alles, was / immer wenn“</b> — Teil des Satzes ohne Komma: <em><b>Whoever</b> arrives first can start.</em> · <em>Take <b>whatever</b> you need.</em> · <em>Come <b>whenever</b> you like.</em></li></ul>' +
      '<p><b>whichever</b> bei begrenzter Auswahl: <em>Take <b>whichever</b> seat you want.</em></p>' +
      '<p><b>however + Adjektiv / Adverb</b> = „egal wie“: <em><b>However</b> late it is, call me.</em> Nicht verwechseln mit <em>However, …</em> („jedoch“).</p>' +
      '<p>Für die Zukunft steht nach -ever das <b>Präsens</b>: <em>Whatever he <b>says</b>, I won’t agree.</em> <b>no matter what / who / how</b> bedeutet dasselbe.</p>' +
      '<p>Umgangssprachlich <em>Whatever.</em> = „Mir doch egal“ — klingt schnell unhöflich.</p>'),
    tables: [table('Значения', 'Bedeutungen', ['Слово', 'Пример', 'Перевод'], ['Wort', 'Beispiel', 'Übersetzung'], [0, 1],
      [['whatever', 'Do whatever you want.', 'делай что хочешь'], ['whoever', 'Whoever said that was wrong.', 'кто бы это ни сказал'], ['wherever', 'I’ll find you wherever you are.', 'где бы ты ни был'], ['whenever', 'Call me whenever you like.', 'когда угодно'], ['however', 'However expensive it is, I’ll buy it.', 'как бы дорого ни было']],
      [['whatever', 'Do whatever you want.', 'mach, was du willst'], ['whoever', 'Whoever said that was wrong.', 'wer auch immer das gesagt hat'], ['wherever', 'I’ll find you wherever you are.', 'wo auch immer du bist'], ['whenever', 'Call me whenever you like.', 'wann immer du willst'], ['however', 'However expensive it is, I’ll buy it.', 'egal wie teuer es ist']])],
    examples: [
      ex('[[Whatever]] you decide, I’ll support you.', 'Что бы ты ни решил, я тебя поддержу.', 'Egal, was du entscheidest, ich unterstütze dich.'),
      ex('[[Whoever]] broke the window should pay for it.', 'Кто разбил окно, тот и должен платить.', 'Wer das Fenster kaputt gemacht hat, soll es bezahlen.'),
      ex('He gets lost [[wherever]] he goes.', 'Куда бы он ни пошёл, он теряется.', 'Wo er auch hingeht, er verläuft sich.'),
      ex('[[However]] tired she is, she always smiles.', 'Какой бы усталой она ни была, она всегда улыбается.', 'Egal wie müde sie ist, sie lächelt immer.')
    ],
    pitfalls: [
      pit('Не will после -ever', 'Kein will nach -ever', '<span class="wrong">Whatever will happen, …</span> → <span class="right">Whatever happens, …</span>', '<span class="wrong">Whatever will happen, …</span> → <span class="right">Whatever happens, …</span>'),
      pit('Глагол в конец не уходит', 'Verb nicht ans Ende', 'Порядок слов обычный: <span class="right">wherever you go</span>.', 'Normale Wortstellung: <span class="right">Wherever you go, …</span> (nicht wie „wohin du auch gehst“).')
    ],
    drills: [
      ch('en-g-we-1', '___ you go, take your passport.', ['Wherever', 'However', 'Whoever'], 'Место → wherever.', 'Ort → wherever.'),
      ch('en-g-we-2', '___ finishes first can go home.', ['Whoever', 'Whatever', 'Whenever'], '«Тот, кто» → whoever.', '„Wer (auch immer)“ → whoever.'),
      ch('en-g-we-3', '___ hard he studied, he kept failing.', ['However', 'Whatever', 'Wherever'], 'however + наречие.', 'however + Adverb.'),
      gap('en-g-we-4', 'Whatever ___, stay calm. (happen)', 'happens', 'После whatever — настоящее время.', 'Nach whatever steht das Präsens.'),
      ch('en-g-we-5', 'There are three rooms. Take ___ one you prefer.', ['whichever', 'whoever', 'however'], 'Ограниченный выбор → whichever.', 'Begrenzte Auswahl → whichever.'),
      ch('en-g-we-6', 'I smile ___ I think of that day.', ['whenever', 'whatever', 'whichever'], '«Каждый раз, когда» → whenever.', '„immer wenn“ → whenever.'),
      ch('en-g-we-7', 'Which means the same as “However late you arrive…”?', ['No matter how late you arrive…', 'Although you arrive late…', 'But you arrive late…'], 'however = no matter how.', 'however = no matter how.'),
      gap('en-g-we-8', 'Eat ___ you like — everything’s free.', 'whatever', 'whatever = «всё, что».', 'whatever = „alles, was“.', ['anything', 'what', 'as much as', 'all'])
    ]
  });

  /* ---------- C1 · most of whom ---------- */
  lesson('Relatives with quantifiers: most of whom, two of which', {
    id: 'relative-quantifiers', level: 'C1',
    title: 'Relative clauses with quantifiers: most of whom, some of which',
    summary: b('She has four brothers, all of whom live abroad. — количественное слово + of whom / of which после запятой.', 'She has four brothers, all of whom live abroad. — Mengenwort + of whom / of which nach dem Komma.'),
    explanation: b(
      '<p>Чтобы добавить «большинство из которых, ни один из которых», берут <b>количественное слово + of + whom</b> (люди) / <b>which</b> (вещи). Перед ним — запятая:</p>' +
      '<ul><li><em>She invited fifty people, <b>most of whom</b> came.</em></li><li><em>We tested ten models, <b>none of which</b> worked.</em></li><li><em>He told several stories, <b>the best of which</b> was about his cat.</em></li></ul>' +
      '<p>Подходят: <b>all, both, most, many, some, a few, half, one, none, neither, the majority, the first, the best …</b></p>' +
      '<p>В официальном стиле предлог может стоять перед which / whom и без количества: <em>the company <b>for which</b> she works</em> (разг. <em>the company she works for</em>), <em>the extent <b>to which</b>…, the way <b>in which</b>…</em></p>' +
      '<p>Есть и <b>whose</b> для вещей: <em>a country <b>whose</b> population is shrinking</em>.</p>',
      '<p>Für „die meisten von denen, von denen keiner“ verwendet man <b>Mengenwort + of + whom</b> (Personen) / <b>which</b> (Sachen), davor ein Komma:</p>' +
      '<ul><li><em>She invited fifty people, <b>most of whom</b> came.</em> (…, von denen die meisten kamen)</li><li><em>We tested ten models, <b>none of which</b> worked.</em></li><li><em>He told several stories, <b>the best of which</b> was about his cat.</em></li></ul>' +
      '<p>Möglich sind: <b>all, both, most, many, some, a few, half, one, none, neither, the majority, the first, the best …</b> Im Englischen steht das Mengenwort <b>vorn</b>, im Deutschen später im Satz.</p>' +
      '<p>Im formellen Stil steht die Präposition auch sonst vor which / whom: <em>the company <b>for which</b> she works</em> (ugs. <em>the company she works for</em>), <em>the extent <b>to which</b>…, the way <b>in which</b>…</em></p>' +
      '<p>Und <b>whose</b> gilt auch für Sachen: <em>a country <b>whose</b> population is shrinking</em>.</p>'),
    tables: [table('Модели', 'Muster', ['люди', 'вещи'], ['Personen', 'Sachen'], [0, 1],
      [['…, all of whom agreed', '…, all of which are free'], ['…, both of whom are doctors', '…, both of which failed'], ['…, none of whom replied', '…, none of which I liked'], ['…, one of whom is my cousin', '…, one of which was broken']],
      [['…, all of whom agreed', '…, all of which are free'], ['…, both of whom are doctors', '…, both of which failed'], ['…, none of whom replied', '…, none of which I liked'], ['…, one of whom is my cousin', '…, one of which was broken']])],
    examples: [
      ex('There were twelve candidates, [[three of whom]] were interviewed.', 'Было двенадцать кандидатов, трёх из которых пригласили на собеседование.', 'Es gab zwölf Bewerber, von denen drei eingeladen wurden.'),
      ex('He owns two houses, [[neither of which]] he lives in.', 'У него два дома, ни в одном из которых он не живёт.', 'Er besitzt zwei Häuser, von denen er in keinem wohnt.'),
      ex('The study, [[the results of which]] surprised everyone, took ten years.', 'Исследование, результаты которого удивили всех, заняло десять лет.', 'Die Studie, deren Ergebnisse alle überraschten, dauerte zehn Jahre.'),
      ex('It depends on the extent [[to which]] people cooperate.', 'Это зависит от того, в какой мере люди готовы сотрудничать.', 'Es hängt davon ab, in welchem Maße die Menschen mitmachen.')
    ],
    pitfalls: [
      pit('most of them — это новое предложение', 'most of them = neuer Satz', '<span class="wrong">She has many friends, most of them live abroad.</span> → <span class="right">…, most of whom live abroad.</span> (или точка: <em>Most of them live abroad.</em>)', '<span class="wrong">She has many friends, most of them live abroad.</span> → <span class="right">…, most of whom live abroad.</span> (oder neuer Satz mit Punkt)'),
      pit('of who — ошибка', 'of who ist falsch', 'После предлога только <b>whom</b>: <span class="right">none of whom</span>.', 'Nach Präposition nur <b>whom</b>: <span class="right">none of whom</span>.')
    ],
    drills: [
      ch('en-g-rq-1', 'I have three sisters, all of ___ are older than me.', ['whom', 'which', 'them'], 'Люди, после предлога → whom.', 'Personen nach Präposition → whom.'),
      ch('en-g-rq-2', 'She wrote six novels, none of ___ was published.', ['which', 'whom', 'them'], 'Вещи → which.', 'Sachen → which.'),
      gap('en-g-rq-3', 'He asked two questions, ___ of which I could answer. They were both too hard.', 'neither', 'Из двух → neither.', 'Von zweien → neither.'),
      ch('en-g-rq-4', 'The guests, most of ___ I’d never met, were very friendly.', ['whom', 'who', 'them'], 'most of whom.', 'most of whom.'),
      ch('en-g-rq-5', 'We must consider the way ___ children learn.', ['in which', 'which', 'on which'], 'the way in which.', 'the way in which.'),
      ch('en-g-rq-6', 'It’s a village ___ population has halved.', ['whose', 'which', 'of who'], 'whose и для вещей.', 'whose auch für Sachen.'),
      ord('en-g-rq-7', 'Он купил пять книг, две из которых были на испанском.', 'Er kaufte fünf Bücher, von denen zwei auf Spanisch waren.', ['He', 'bought', 'five', 'books,', 'two', 'of', 'which', 'were', 'in', 'Spanish.'], 'число + of which.', 'Zahl + of which.'),
      ch('en-g-rq-8', 'Which is more formal?', ['the person to whom I spoke', 'the person I spoke to', 'the person who I spoke to'], 'Предлог перед whom — официальный стиль.', 'Präposition vor whom = formeller Stil.')
    ]
  });

  /* ---------- C1 · nominalisation ---------- */
  lesson('Nominalisation: The decision to close…', {
    id: 'nominalisation', level: 'C1',
    title: 'Nominalisation in formal writing',
    summary: b('They decided to close → The decision to close. — глаголы и прилагательные превращаются в существительные, текст становится плотнее.', 'They decided to close → The decision to close. — Verben und Adjektive werden zu Nomen, der Text wird dichter.'),
    explanation: b(
      '<p>В отчётах, эссе и новостях действие часто прячут в существительное. Так можно связать мысль с предыдущей фразой и убрать лишних «они» и «мы»:</p>' +
      '<ul><li><em>Prices <b>rose sharply</b>. This worried investors.</em> → <em><b>The sharp rise in prices</b> worried investors.</em></li><li><em>They <b>failed</b> to act.</em> → <em><b>Their failure to act</b> …</em></li></ul>' +
      '<p>Что меняется:</p>' +
      '<ul><li>глагол → существительное: <em>decide → decision, grow → growth, analyse → analysis, refuse → refusal, arrive → arrival</em></li><li><b>наречие → прилагательное</b>: <em>changed <b>rapidly</b> → a <b>rapid</b> change</em></li><li>дополнение → <b>of / in / to</b>: <em>destroy the forest → the destruction <b>of</b> the forest; increase → an increase <b>in</b> costs</em></li><li>к существительному часто нужен «пустой» глагол: <em><b>make</b> a decision, <b>carry out</b> an analysis, <b>undergo</b> a change</em></li></ul>' +
      '<p>Не увлекайтесь: несколько таких существительных подряд — это канцелярит. В письмах и разговоре лучше глагол.</p>',
      '<p>In Berichten, Aufsätzen und Nachrichten steckt die Handlung oft in einem Nomen (wie beim deutschen Nominalstil). So knüpft man an den vorigen Satz an:</p>' +
      '<ul><li><em>Prices <b>rose sharply</b>. This worried investors.</em> → <em><b>The sharp rise in prices</b> worried investors.</em></li><li><em>They <b>failed</b> to act.</em> → <em><b>Their failure to act</b> …</em></li></ul>' +
      '<p>Was sich ändert:</p>' +
      '<ul><li>Verb → Nomen: <em>decide → decision, grow → growth, analyse → analysis, refuse → refusal, arrive → arrival</em></li><li><b>Adverb → Adjektiv</b>: <em>changed <b>rapidly</b> → a <b>rapid</b> change</em></li><li>Objekt → <b>of / in / to</b>: <em>destroy the forest → the destruction <b>of</b> the forest; increase → an increase <b>in</b> costs</em></li><li>oft mit „leerem“ Verb: <em><b>make</b> a decision, <b>carry out</b> an analysis, <b>undergo</b> a change</em></li></ul>' +
      '<p>Nicht übertreiben: Englisch verträgt weniger Nominalstil als Deutsch. In E-Mails und Gesprächen ist das Verb besser.</p>'),
    tables: [table('Глагол → существительное', 'Verb → Nomen', ['глагол', 'существительное', 'сочетание'], ['Verb', 'Nomen', 'Verbindung'], [0, 1, 2],
      [['decide', 'decision', 'make a decision to …'], ['rise', 'rise', 'a rise in prices'], ['fail', 'failure', 'the failure to respond'], ['remove', 'removal', 'the removal of the wall'], ['analyse', 'analysis', 'carry out an analysis of …'], ['grow', 'growth', 'the growth of the city']],
      [['decide', 'decision', 'make a decision to …'], ['rise', 'rise', 'a rise in prices'], ['fail', 'failure', 'the failure to respond'], ['remove', 'removal', 'the removal of the wall'], ['analyse', 'analysis', 'carry out an analysis of …'], ['grow', 'growth', 'the growth of the city']])],
    examples: [
      ex('[[The sudden closure of]] the factory shocked the town.', 'Внезапное закрытие фабрики потрясло город.', 'Die plötzliche Schließung der Fabrik schockierte die Stadt.'),
      ex('There has been [[a steady increase in]] demand.', 'Наблюдается постоянный рост спроса.', 'Es gibt einen stetigen Anstieg der Nachfrage.'),
      ex('[[His refusal to]] apologise made things worse.', 'Его отказ извиниться только ухудшил ситуацию.', 'Seine Weigerung, sich zu entschuldigen, machte alles schlimmer.'),
      ex('The report calls for [[the introduction of]] stricter rules.', 'В отчёте призывают ввести более строгие правила.', 'Der Bericht fordert die Einführung strengerer Regeln.')
    ],
    pitfalls: [
      pit('increase in, а не increase of', 'increase in, nicht increase of', 'Изменение <b>чего</b> → <b>in</b>: <span class="right">a rise in prices</span>. <b>of</b> — на сколько: <span class="right">a rise of 5%</span>.', 'Was steigt → <b>in</b>: <span class="right">a rise in prices</span>. Um wie viel → <b>of</b>: <span class="right">a rise of 5%</span>.'),
      pit('Наречие не остаётся', 'Adverb wird Adjektiv', '<span class="wrong">the quickly growth</span> → <span class="right">the quick growth</span>', '<span class="wrong">the quickly growth</span> → <span class="right">the quick growth</span>')
    ],
    drills: [
      ch('en-g-nm-1', 'The company grew rapidly. → The company’s ___ …', ['rapid growth', 'rapidly growth', 'rapid grow'], 'Наречие → прилагательное, grow → growth.', 'Adverb → Adjektiv, grow → growth.'),
      gap('en-g-nm-2', 'They refused to pay. → Their ___ to pay caused problems.', 'refusal', 'refuse → refusal.', 'refuse → refusal.'),
      ch('en-g-nm-3', 'There was a sharp fall ___ sales.', ['in', 'of', 'at'], 'fall / rise in + что изменилось.', 'fall / rise in + was sich ändert.'),
      gap('en-g-nm-4', 'She arrived unexpectedly. → Her unexpected ___ surprised us.', 'arrival', 'arrive → arrival.', 'arrive → arrival.'),
      ch('en-g-nm-5', 'The scientists carried ___ an analysis of the water.', ['out', 'on', 'up'], 'carry out an analysis.', 'carry out an analysis.'),
      ch('en-g-nm-6', 'Unemployment rose ___ 2 per cent, a rise that worried many.', ['by', 'in', 'of'], 'После глагола — by; после существительного — of.', 'Nach dem Verb by, nach dem Nomen of.'),
      gap('en-g-nm-7', 'decide → a ___', 'decision', 'decide → decision.', 'decide → decision.'),
      ch('en-g-nm-8', 'Best for a friendly email:', ['We’ve decided to move the party.', 'A decision has been made regarding the relocation of the party.', 'The relocation of the party is a decision.'], 'В живом письме лучше глагол.', 'In einer lockeren Mail ist das Verb besser.')
    ]
  });

  /* ---------- C1 · concession ---------- */
  lesson('Concession: However hard…, Try as he might, Much as I like…', {
    id: 'concession-c1', level: 'C1',
    title: 'Advanced concession: tired as she was, much as I’d like to',
    summary: b('Tired as she was, she kept going. Try as he might, he couldn’t open it. — выразительные варианты «хотя».', 'Tired as she was, she kept going. Try as he might, he couldn’t open it. — ausdrucksstarke Varianten von „obwohl“.'),
    explanation: b(
      '<p>Кроме <em>although, despite</em> есть приёмы, которые делают текст выразительнее:</p>' +
      '<ul><li><b>прилагательное + as + подлежащее + be</b>: <em><b>Tired as she was</b>, she carried on.</em> — «Как бы она ни устала…» (также <b>though</b>: <em>Strange though it may seem …</em>)</li>' +
      '<li><b>Much as + подлежащее + глагол</b>: <em><b>Much as I like</b> him, I don’t trust him.</em> — «При всей моей симпатии…»</li>' +
      '<li><b>Try as + подлежащее + might</b>: <em><b>Try as he might</b>, he couldn’t sleep.</em> — «Как он ни старался…»</li>' +
      '<li><b>However + прилагательное / наречие</b>: <em><b>However carefully</b> we planned, something always went wrong.</em></li>' +
      '<li><b>may … but</b>: <em>He <b>may</b> be rich, <b>but</b> he isn’t happy.</em></li></ul>' +
      '<p>Короткие формы без глагола: <em><b>Though</b> small, the room is comfortable. <b>If somewhat</b> expensive, the hotel is excellent.</em></p>',
      '<p>Neben <em>although, despite</em> gibt es Muster, die einen Text lebendiger machen:</p>' +
      '<ul><li><b>Adjektiv + as + Subjekt + be</b>: <em><b>Tired as she was</b>, she carried on.</em> — „So müde sie auch war, …“ (auch <b>though</b>: <em>Strange though it may seem …</em>)</li>' +
      '<li><b>Much as + Subjekt + Verb</b>: <em><b>Much as I like</b> him, I don’t trust him.</em> — „So sehr ich ihn auch mag, …“</li>' +
      '<li><b>Try as + Subjekt + might</b>: <em><b>Try as he might</b>, he couldn’t sleep.</em> — „So sehr er sich auch bemühte, …“</li>' +
      '<li><b>However + Adjektiv / Adverb</b>: <em><b>However carefully</b> we planned, something always went wrong.</em></li>' +
      '<li><b>may … but</b>: <em>He <b>may</b> be rich, <b>but</b> he isn’t happy.</em> — „Er mag reich sein, aber …“</li></ul>' +
      '<p>Kurzformen ohne Verb: <em><b>Though</b> small, the room is comfortable. <b>If somewhat</b> expensive, the hotel is excellent.</em></p>'),
    tables: [table('Перефразируйте although', 'although umformulieren', ['Нейтрально', 'Выразительно'], ['Neutral', 'Ausdrucksstark'], [0, 1],
      [['Although it was late, we kept working.', 'Late as it was, we kept working.'], ['Although I admire her, I disagree.', 'Much as I admire her, I disagree.'], ['Although he tried hard, he failed.', 'Try as he might, he failed.'], ['Although it is small, it’s bright.', 'Though small, it’s bright.']],
      [['Although it was late, we kept working.', 'Late as it was, we kept working.'], ['Although I admire her, I disagree.', 'Much as I admire her, I disagree.'], ['Although he tried hard, he failed.', 'Try as he might, he failed.'], ['Although it is small, it’s bright.', 'Though small, it’s bright.']])],
    examples: [
      ex('[[Strange as]] it may sound, I enjoy ironing.', 'Как ни странно это звучит, мне нравится гладить.', 'So seltsam es klingen mag, ich bügle gern.'),
      ex('[[Much as]] I’d love to stay, I have to go.', 'Как бы мне ни хотелось остаться, мне пора.', 'So gern ich bleiben würde, ich muss los.'),
      ex('[[Try as she might]], she couldn’t remember the name.', 'Как она ни старалась, она не могла вспомнить имя.', 'So sehr sie sich auch bemühte, der Name fiel ihr nicht ein.'),
      ex('[[However]] small the risk is, we should take it seriously.', 'Каким бы малым ни был риск, к нему нужно отнестись серьёзно.', 'Egal wie klein das Risiko ist, wir sollten es ernst nehmen.')
    ],
    pitfalls: [
      pit('Прилагательное первым', 'Adjektiv zuerst', '<span class="wrong">As tired she was</span> → <span class="right">Tired as she was</span>. (В американском встречается и <em>As tired as she was</em>.)', '<span class="wrong">As tired she was</span> → <span class="right">Tired as she was</span>. (Amerikanisch auch <em>As tired as she was</em>.)'),
      pit('Без but', 'Kein but dahinter', '<span class="wrong">Although it was late, but we stayed.</span> → <span class="right">Although it was late, we stayed.</span>', '<span class="wrong">Although it was late, but we stayed.</span> → <span class="right">Although it was late, we stayed.</span>')
    ],
    drills: [
      ch('en-g-cc-1', '___ as she was, she refused to give up.', ['Exhausted', 'Exhaustion', 'However exhausted'], 'прилагательное + as + подлежащее.', 'Adjektiv + as + Subjekt.'),
      ch('en-g-cc-2', '___ as I respect him, I can’t agree with him.', ['Much', 'More', 'However'], 'Much as + глагол чувства.', 'Much as + Gefühlsverb.'),
      gap('en-g-cc-3', 'Try as I ___, I can’t open this jar.', 'might', 'Устойчиво: Try as I might.', 'Feste Wendung: Try as I might.', ['may']),
      ch('en-g-cc-4', '___ carefully you drive, accidents can happen.', ['However', 'Although', 'Much as'], 'however + наречие.', 'however + Adverb.'),
      ch('en-g-cc-5', 'He ___ be a genius, but he can’t boil an egg.', ['may', 'must', 'should'], 'may … but — уступка.', 'may … but — Einräumung.'),
      ord('en-g-cc-6', 'Как бы поздно ни было, она позвонила.', 'So spät es auch war, sie rief an.', ['Late', 'as', 'it', 'was,', 'she', 'called.'], 'Late as it was, …', 'Late as it was, …'),
      ch('en-g-cc-7', '___ expensive, the course was worth it.', ['Though', 'Despite', 'In spite'], 'though + прилагательное без глагола.', 'though + Adjektiv ohne Verb.'),
      ch('en-g-cc-8', 'Much as I’d like to help, …', ['I simply don’t have time.', 'but I don’t have time.', 'so I don’t have time.'], 'Главное предложение без but.', 'Hauptsatz ohne but.')
    ]
  });

  /* ---------- extra practice for the older lessons ---------- */
  function practice(topic, list) {
    list.forEach(function (d) { GT.registerDrill(d, 'grammar', topic); pack.grammar[topic].drills.push(d); });
  }
  practice('perfect', [
    ch('en-g-perfect-x1', 'I ___ my homework yet.', ['haven’t finished', 'didn’t finish', 'don’t finish'], 'yet → Present Perfect.', 'yet → Present Perfect.'),
    ch('en-g-perfect-x2', 'When ___ you ___ your car?', ['did … buy', 'have … bought', 'has … bought'], 'When? → Past Simple.', 'When? → Past Simple.')
  ]);
  practice('conditionals', [
    ch('en-g-cond-x1', 'If it ___ tomorrow, we’ll stay in.', ['rains', 'will rain', 'rained'], 'После if нет will.', 'Nach if steht kein will.'),
    ord('en-g-cond-x2', 'Что бы ты сделал, если бы выиграл миллион?', 'Was würdest du tun, wenn du eine Million gewinnen würdest?', ['What', 'would', 'you', 'do', 'if', 'you', 'won', 'a', 'million?'], 'Second Conditional: would + if + Past Simple.', 'Second Conditional: would + if + Past Simple.')
  ]);
  practice('passive', [
    ch('en-g-pass-x1', 'English ___ all over the world.', ['is spoken', 'speaks', 'is speaking'], 'is + V3.', 'is + Partizip.'),
    gap('en-g-pass-x2', 'My bike has been ___! (steal)', 'stolen', 'steal — stole — stolen.', 'steal — stole — stolen.')
  ]);
  practice('modals', [
    ch('en-g-mod-x1', 'You ___ see that film — it’s brilliant!', ['must', 'mustn’t', 'don’t have to'], 'Горячая рекомендация → must.', 'Starke Empfehlung → must.'),
    ch('en-g-mod-x2', 'You ___ smoke in here. It’s not allowed.', ['mustn’t', 'don’t have to', 'needn’t'], 'Запрет → mustn’t.', 'Verbot → mustn’t.')
  ]);
  practice('patterns', [
    ch('en-g-pat-x1', 'I can’t stand ___ in queues.', ['waiting', 'wait', 'to waiting'], 'can’t stand + -ing.', 'can’t stand + -ing.'),
    ch('en-g-pat-x2', 'She agreed ___ us.', ['to help', 'helping', 'help'], 'agree to do.', 'agree to do.')
  ]);
  practice('relative', [
    ch('en-g-rel-x1', 'The film ___ we saw last night was awful.', ['—', 'who', 'what'], 'Дополнение можно опустить (that / which).', 'Objektpronomen kann wegfallen (that / which).'),
    ord('en-g-rel-x2', 'Женщина, которая живёт рядом, — врач.', 'Die Frau, die nebenan wohnt, ist Ärztin.', ['The', 'woman', 'who', 'lives', 'next', 'door', 'is', 'a', 'doctor.'], 'who + глагол, без запятых.', 'who + Verb, ohne Kommas.')
  ]);
  practice('perfect-continuous', [
    ch('en-g-pc-x1', 'You look tired. — I ___ all night.', ['’ve been working', 'work', 'was work'], 'Результат длительного процесса → Present Perfect Continuous.', 'Folge eines langen Vorgangs → Present Perfect Continuous.'),
    ch('en-g-pc-x2', 'How long ___ each other?', ['have you known', 'have you been knowing', 'do you know'], 'know — глагол состояния.', 'know ist ein Zustandsverb.')
  ]);
  practice('past-perfect', [
    ch('en-g-pp-x1', 'I was nervous because I ___ before.', ['had never flown', 'have never flown', 'never fly'], 'Раньше другого прошедшего → Past Perfect.', 'Vor einem anderen Zeitpunkt → Past Perfect.'),
    ch('en-g-pp-x2', 'After he ___ the letter, he burned it.', ['had read', 'has read', 'reads'], 'Сначала прочитал → had read.', 'Zuerst gelesen → had read.')
  ]);
  practice('reported-statements', [
    ch('en-g-rs-x1', '“I love you.” → He said he ___ me.', ['loved', 'loves to', 'has love'], 'Сдвиг: love → loved.', 'Verschiebung: love → loved.'),
    ch('en-g-rs-x2', 'She said ___ she was ill.', ['that', 'me', 'to'], 'say (that) …, но tell me.', 'say (that) …, aber tell me.')
  ]);
  practice('deduction-present', [
    ch('en-g-dp-x1', 'He drives a Ferrari. He ___ be rich.', ['must', 'can’t', 'mustn’t'], 'Уверенный вывод → must.', 'Sichere Folgerung → must.'),
    ch('en-g-dp-x2', 'Take an umbrella — it ___ rain.', ['might', 'must', 'can’t'], 'Возможно → might.', 'Vielleicht → might.')
  ]);
  practice('past-ability', [
    ch('en-g-pa-x1', 'She ___ read when she was four.', ['could', 'can', 'managed'], 'Общее умение в прошлом → could.', 'Allgemeine Fähigkeit früher → could.'),
    ch('en-g-pa-x2', 'The fire spread fast, but everyone ___ escape.', ['was able to', 'could to', 'can'], 'Удалось в конкретном случае → was able to.', 'Einmaliger Erfolg → was able to.')
  ]);
  practice('used-to', [
    ch('en-g-ut-x1', 'There ___ be a cinema here.', ['used to', 'is used to', 'was used to'], 'Раньше было → used to be.', 'Früher gab es → used to be.'),
    ch('en-g-ut-x2', 'I’ll never get used to ___ on the left.', ['driving', 'drive', 'drove'], 'get used to + -ing.', 'get used to + -ing.')
  ]);
  practice('articles', [
    ch('en-g-art-x1', 'We’re flying to ___ Netherlands tomorrow.', ['the', 'a', '—'], 'Страны во мн. числе — с the.', 'Länder im Plural stehen mit the.'),
    ch('en-g-art-x2', 'We had ___ breakfast at eight.', ['—', 'the', 'a'], 'Приёмы пищи без артикля.', 'Mahlzeiten ohne Artikel.')
  ]);
  practice('quantifiers', [
    ch('en-g-qu-x1', 'I have ___ friends here, so I’m not lonely.', ['a few', 'few', 'a little'], 'Есть несколько (хорошо) → a few.', 'Ein paar (positiv) → a few.'),
    ch('en-g-qu-x2', 'There’s too ___ sugar in this tea.', ['much', 'many', 'few'], 'sugar неисчисляемое.', 'sugar ist nicht zählbar.')
  ]);
  practice('ed-ing', [
    ch('en-g-ei-x1', 'I was ___ by the ending of the book.', ['surprised', 'surprising', 'surprise'], 'Чувство человека → -ed.', 'Gefühl der Person → -ed.'),
    ch('en-g-ei-x2', 'What an ___ evening! Nothing happened at all.', ['incredibly boring', 'incredibly bored', 'incredible bored'], 'Свойство вечера → boring.', 'Eigenschaft des Abends → boring.')
  ]);
  practice('zero-conditional', [
    ch('en-g-zc-x1', 'If you mix blue and yellow, you ___ green.', ['get', 'will be got', 'got'], 'Общий факт → Present Simple.', 'Allgemeiner Fakt → Present Simple.')
  ]);
  practice('polite-indirect', [
    ch('en-g-pi-x1', 'Do you know where ___?', ['she lives', 'does she live', 'lives she'], 'Косвенный вопрос — прямой порядок слов.', 'Indirekte Frage — normale Wortstellung.')
  ]);
  practice('future-time-clauses', [
    ch('en-g-ftc-x1', 'I’ll tell her when I ___ her.', ['see', 'will see', 'saw'], 'После when о будущем — Present Simple.', 'Nach when steht für die Zukunft das Present Simple.')
  ]);
  practice('so-such', [
    ch('en-g-ss-x1', 'They’re ___ nice people!', ['such', 'so', 'such a'], 'such + прилагательное + мн. число.', 'such + Adjektiv + Plural.')
  ]);
  practice('preposition-ing', [
    ch('en-g-pi2-x1', 'She’s good at ___ languages.', ['learning', 'learn', 'to learn'], 'После предлога → -ing.', 'Nach Präposition → -ing.')
  ]);
  practice('frequency-position', [
    ch('en-g-fp-x1', 'Which sentence is correct?', ['She is always late.', 'She always is late.', 'Always she is late.'], 'После be.', 'Nach be.'),
    ch('en-g-fp-x2', 'I ___ meat.', ['hardly ever eat', 'eat hardly ever', 'hardly eat ever'], 'Перед основным глаголом.', 'Vor dem Vollverb.')
  ]);
  practice('duration-for-since', [
    ch('en-g-dfs-x1', 'I haven’t seen her ___ ages.', ['for', 'since', 'from'], 'Отрезок → for.', 'Zeitraum → for.'),
    ch('en-g-dfs-x2', 'We’ve been friends ___ we were kids.', ['since', 'for', 'from'], 'Момент начала → since.', 'Anfangspunkt → since.')
  ]);
  practice('narrative-tenses', [
    ch('en-g-nt-x1', 'I ___ home when I saw the accident.', ['was walking', 'walked', 'had walk'], 'Фон → Past Continuous.', 'Hintergrund → Past Continuous.')
  ]);
  practice('future-forms', [
    ch('en-g-ff-x1', 'Look at those clouds! It ___.', ['’s going to rain', 'will rain', 'rains'], 'Видимые признаки → going to.', 'Sichtbare Anzeichen → going to.'),
    ch('en-g-ff-x2', 'The phone’s ringing. — I ___ it!', ['’ll get', '’m going to get', 'get'], 'Решение в момент речи → will.', 'Spontane Entscheidung → will.')
  ]);
  practice('question-tags', [
    ch('en-g-qt-x1', 'You’ve been here before, ___?', ['haven’t you', 'didn’t you', 'aren’t you'], 'have → haven’t.', 'have → haven’t.'),
    ch('en-g-qt-x2', 'Let’s go, ___?', ['shall we', 'will we', 'don’t we'], 'Let’s → shall we.', 'Let’s → shall we.')
  ]);
  practice('deduction', [
    ch('en-g-ded-x1', 'He ___ the train — he’s already here!', ['can’t have missed', 'must have missed', 'should have missed'], 'Невозможно → can’t have + V3.', 'Unmöglich → can’t have + Partizip.')
  ]);
  practice('hedging', [
    ch('en-g-hed-x1', 'It ___ that the plan needs more time.', ['would seem', 'is seemed', 'seems to'], 'It would seem that — осторожно.', 'It would seem that — vorsichtig.')
  ]);
  practice('future-perfect', [
    ch('en-g-fpf-x1', 'By next June, she ___ here for ten years.', ['will have worked', 'will work', 'works'], 'К моменту в будущем → Future Perfect.', 'Bis zu einem Zeitpunkt in der Zukunft → Future Perfect.')
  ]);
  practice('third-conditional', [
    ord('en-g-tc-x1', 'Если бы я знал, я бы пришёл.', 'Wenn ich es gewusst hätte, wäre ich gekommen.', ['If', 'I', 'had', 'known,', 'I', 'would', 'have', 'come.'], 'If + had + V3, would have + V3.', 'If + had + Partizip, would have + Partizip.')
  ]);
  practice('wish', [
    ch('en-g-wi-x1', 'I wish you ___ so loudly!', ['wouldn’t talk', 'don’t talk', 'won’t talk'], 'Раздражает чужая привычка → wouldn’t.', 'Störendes Verhalten → wouldn’t.')
  ]);
  practice('reported-questions', [
    ch('en-g-rq2-x1', 'He wanted to know what time ___.', ['it was', 'was it', 'is it'], 'Прямой порядок слов.', 'Normale Wortstellung.')
  ]);
  practice('relative-nondefining', [
    ch('en-g-rn-x1', 'Edinburgh, ___ I studied, is beautiful.', ['where', 'that', 'which'], 'Место → where; that после запятой нельзя.', 'Ort → where; that ist nach Komma nicht möglich.')
  ]);
  practice('contrast', [
    ch('en-g-con-x1', 'Despite ___ tired, she finished the race.', ['being', 'she was', 'be'], 'despite + -ing.', 'despite + -ing.')
  ]);
  practice('causative-have', [
    ord('en-g-ch-x1', 'Мне постригли волосы.', 'Ich habe mir die Haare schneiden lassen.', ['I', 'had', 'my', 'hair', 'cut.'], 'have + вещь + V3.', 'have + Sache + Partizip.')
  ]);
  practice('modified-comparatives', [
    ch('en-g-mc-x1', 'It’s ___ warmer than yesterday, but not much.', ['slightly', 'far', 'very'], '«Чуть» → slightly / a bit.', '„etwas“ → slightly / a bit.')
  ]);
  practice('past-habitual', [
    ch('en-g-ph-x1', 'Which one is NOT possible?', ['We would live in York.', 'We used to live in York.', 'We would play outside for hours.'], 'would не употребляют с состояниями (live).', 'would nicht mit Zuständen (live).')
  ]);
  practice('ing-to-meaning', [
    ch('en-g-im-x1', 'I’ll never forget ___ the Alps for the first time.', ['seeing', 'to see', 'see'], 'Воспоминание → forget + -ing.', 'Erinnerung → forget + -ing.'),
    ch('en-g-im-x2', 'We stopped ___ some petrol.', ['to buy', 'buying', 'buy'], 'Остановились, чтобы → to.', 'Anhalten, um zu → to.')
  ]);
  practice('reporting-passive', [
    ch('en-g-rp-x1', 'The painting is thought ___ stolen.', ['to have been', 'that it was', 'being'], 'Раньше момента речи → to have been + V3.', 'Vorzeitig → to have been + Partizip.')
  ]);
  practice('past-modals', [
    ch('en-g-pm-x1', 'You ___ have cooked so much — there are only two of us!', ['needn’t', 'mustn’t', 'couldn’t'], 'Сделали зря → needn’t have.', 'Unnötig getan → needn’t have.')
  ]);
  practice('linking-b2', [
    ch('en-g-lb-x1', 'You can borrow it ___ you bring it back tomorrow.', ['provided that', 'whereas', 'unless'], 'Условие → provided that.', 'Bedingung → provided that.')
  ]);
  practice('rather-better-time', [
    ch('en-g-rb-x1', 'It’s time we ___ home.', ['went', 'go', 'going'], 'it’s time + Past Simple.', 'it’s time + Past Simple.')
  ]);
  practice('future-in-the-past', [
    ch('en-g-fip-x1', 'I ___ call you, but my battery died.', ['was going to', 'am going to', 'will'], 'Несбывшийся план → was going to.', 'Nicht ausgeführter Plan → was going to.')
  ]);
  practice('inversion', [
    ch('en-g-inv-x1', 'Hardly ___ sat down when the phone rang.', ['had I', 'I had', 'did I'], 'Hardly + had + подлежащее.', 'Hardly + had + Subjekt.'),
    ch('en-g-inv-x2', 'Under no circumstances ___ this door.', ['should you open', 'you should open', 'you open'], 'Отрицательное начало → инверсия.', 'Verneinter Anfang → Inversion.')
  ]);
  practice('subjunctive', [
    ch('en-g-sub-x1', 'It’s essential that everyone ___ on time.', ['be', 'is being', 'to be'], 'essential that + be.', 'essential that + be.')
  ]);
  practice('ellipsis-substitution', [
    ch('en-g-els-x1', '— Is she coming? — I hope ___.', ['so', 'it', 'that'], 'hope so.', 'hope so.'),
    ch('en-g-els-x2', 'My phone is old. I need a new ___.', ['one', 'it', 'some'], 'one заменяет существительное.', 'one ersetzt das Nomen.')
  ]);
  practice('fronting-emphasis', [
    ch('en-g-fe-x1', 'So loud ___ that nobody could sleep.', ['was the music', 'the music was', 'did the music'], 'So + прилагательное вперёд → инверсия.', 'So + Adjektiv vorn → Inversion.')
  ]);
  practice('discourse-markers-c1', [
    ch('en-g-dm-x1', 'It was a useful, ___ exhausting, trip.', ['albeit', 'nonetheless', 'inasmuch as'], 'albeit + прилагательное — «хотя и».', 'albeit + Adjektiv = „wenn auch“.')
  ]);
})();
