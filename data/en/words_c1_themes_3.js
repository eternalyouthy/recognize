/* English words for B2–C1, new themes, part three: family, religion, sport, cooking, nature, fashion, war and diplomacy, traffic. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(o, level, ru, de, e, note) {
    o.level = level; o.ru = ru; o.de = de; o.examples = [e];
    if (note) o.note = { ru: note[0], de: note[1] };
    return o;
  }
  function N(id, t, plural, level, ru, de, e, note) {
    var o = { id: id, pos: 'noun', t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, de, e, note);
  }
  function V(id, t, forms, level, ru, de, e, note) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, de, e, note);
  }
  function W(id, pos, t, level, ru, de, e, note) { return X({ id: id, pos: pos, t: t }, level, ru, de, e, note); }
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'b2_sport', name: 'Sport & Fitness', level: 'b2', desc: 'Training, matches, winning and losing: stamina, referee, underdog, stitch, warm up.', scenario: { ru: 'я впервые пришёл в спортклуб и хочу записаться. Ты — тренер и расспрашиваешь о моём опыте и целях.', de: 'Ich bin zum ersten Mal in einem Sportverein und möchte mich anmelden. Du bist Trainer und fragst nach meiner Erfahrung und meinen Zielen.' } });
  GT.register({ tab: 'words', topic: 'b2_sport', items: [
    W('en:w7:warm-up', 'phrasal verb', 'warm up', 'B2', 'разминаться', 'sich aufwärmen',
      ex('Always [[warm up]] before you lift anything heavy.', 'Всегда разминайся, прежде чем поднимать тяжести.', 'Wärm dich immer auf, bevor du etwas Schweres hebst.')),
    N('en:w7:underdog', 'underdog', 'underdogs', 'B2', 'аутсайдер, от которого не ждут победы', 'der Außenseiter',
      ex('Everybody loves it when the [[underdog]] wins.', 'Все радуются, когда побеждает тот, на кого никто не ставил.', 'Alle freuen sich, wenn der Außenseiter gewinnt.')),
    N('en:w7:fixture', 'fixture', 'fixtures', 'B2', 'назначенный матч, игра по расписанию', 'das angesetzte Spiel, die Begegnung',
      ex('Our next [[fixture]] is away in Leeds.', 'Наш следующий матч — на выезде, в Лидсе.', 'Unser nächstes Spiel ist auswärts in Leeds.')),
    N('en:w7:substitute', 'substitute', 'substitutes', 'B2', 'запасной игрок, замена', 'der Ersatzspieler, der Ersatz',
      ex('The [[substitute]] scored with his first touch.', 'Запасной забил первым же касанием.', 'Der Ersatzspieler traf mit seiner ersten Ballberührung.')),
    N('en:w7:tackle', 'tackle', 'tackles', 'B2', 'отбор мяча', 'der Zweikampf, das Tackling',
      ex('It was a clean [[tackle]], not a foul.', 'Это был чистый отбор, а не нарушение.', 'Das war ein sauberer Zweikampf, kein Foul.')),
    N('en:w7:foul', 'foul', 'fouls', 'B2', 'нарушение правил, фол', 'das Foul',
      ex('He was booked for a late [[foul]].', 'Он получил жёлтую карточку за поздний фол.', 'Er sah wegen eines späten Fouls Gelb.')),
    N('en:w7:goalkeeper', 'goalkeeper', 'goalkeepers', 'B2', 'вратарь', 'der Torwart',
      ex('The [[goalkeeper]] dived the wrong way.', 'Вратарь прыгнул не в ту сторону.', 'Der Torwart sprang in die falsche Ecke.')),
    W('en:w7:knock-out', 'phrasal verb', 'knock out', 'B2', 'выбить (из турнира); нокаутировать', 'aus dem Turnier werfen; k. o. schlagen',
      ex('We were [[knocked out]] in the first round.', 'Мы вылетели в первом же раунде.', 'Wir sind schon in der ersten Runde ausgeschieden.')),
    N('en:w7:relegation', 'relegation', '', 'B2', 'вылет в низшую лигу', 'der Abstieg',
      ex('The club narrowly avoided [[relegation]].', 'Клуб едва избежал вылета.', 'Der Verein ist dem Abstieg knapp entgangen.')),
    N('en:w7:winning-streak', 'winning streak', 'winning streaks', 'B2', 'серия побед', 'die Siegesserie',
      ex('Their [[winning streak]] ended on Saturday.', 'Их победная серия прервалась в субботу.', 'Ihre Siegesserie ging am Samstag zu Ende.')),
    N('en:w7:stitch', 'stitch', 'stitches', 'B2', 'колющая боль в боку; стежок, шов', 'das Seitenstechen; der Stich, die Naht',
      ex('I had to stop because I had a [[stitch]].', 'Мне пришлось остановиться: закололо в боку.', 'Ich musste anhalten, weil ich Seitenstechen hatte.')),
    V('en:w7:sprain', 'sprain', ['sprains', 'sprained', 'sprained'], 'B2', 'растянуть связки, подвернуть', 'verstauchen',
      ex('I [[sprained]] my ankle stepping off the kerb.', 'Я подвернул ногу, сходя с тротуара.', 'Ich habe mir beim Heruntertreten vom Bordstein den Knöchel verstaucht.')),
    W('en:w7:pull-a-muscle', 'phrase', 'pull a muscle', 'B2', 'потянуть мышцу', 'sich einen Muskel zerren',
      ex('I [[pulled a muscle]] getting out of bed.', 'Я потянул мышцу, вставая с кровати.', 'Ich habe mir beim Aufstehen einen Muskel gezerrt.')),
    W('en:w7:sore', 'adj', 'sore', 'B2', 'больной, ноющий', 'schmerzend, wund',
      ex('My legs were so [[sore]] I could hardly get downstairs.', 'Ноги так болели, что я еле спустился по лестнице.', 'Meine Beine taten so weh, dass ich kaum die Treppe hinunterkam.')),
    W('en:w7:out-of-breath', 'phrase', 'out of breath', 'B2', 'запыхавшийся', 'außer Atem',
      ex('I’m [[out of breath]] after one flight of stairs.', 'Я запыхался после одного лестничного пролёта.', 'Nach einer Treppe bin ich schon außer Atem.')),
    W('en:w7:out-of-shape', 'phrase', 'out of shape', 'B2', 'в плохой форме', 'außer Form',
      ex('I’m so [[out of shape]] that running for the bus nearly killed me.', 'Я в такой плохой форме, что чуть не умер, пока бежал за автобусом.', 'Ich bin so außer Form, dass mich der Sprint zum Bus fast umgebracht hat.')),
    N('en:w7:press-up', 'press-up', 'press-ups', 'B2', 'отжимание', 'der Liegestütz',
      ex('He does fifty [[press-ups]] before breakfast.', 'Он делает пятьдесят отжиманий до завтрака.', 'Er macht vor dem Frühstück fünfzig Liegestütze.')),
    N('en:w7:treadmill', 'treadmill', 'treadmills', 'B2', 'беговая дорожка', 'das Laufband',
      ex('I’d rather run in the rain than on a [[treadmill]].', 'Я лучше побегаю под дождём, чем на беговой дорожке.', 'Ich laufe lieber im Regen als auf dem Laufband.')),
    N('en:w7:personal-best', 'personal best', 'personal bests', 'B2', 'личный рекорд', 'die persönliche Bestleistung',
      ex('She beat her [[personal best]] by two seconds.', 'Она улучшила личный рекорд на две секунды.', 'Sie verbesserte ihre persönliche Bestleistung um zwei Sekunden.')),
    N('en:w7:finishing-line', 'finishing line', 'finishing lines', 'B2', 'финишная черта', 'die Ziellinie',
      ex('He collapsed just before the [[finishing line]].', 'Он упал прямо перед финишной чертой.', 'Er brach kurz vor der Ziellinie zusammen.')),
    N('en:w7:spectator', 'spectator', 'spectators', 'B2', 'зритель (на соревнованиях)', 'der Zuschauer',
      ex('The match was played without [[spectators]].', 'Матч прошёл без зрителей.', 'Das Spiel fand ohne Zuschauer statt.')),
    W('en:w7:cheer-on', 'phrasal verb', 'cheer on', 'B2', 'подбадривать, болеть за', 'anfeuern',
      ex('The whole village came to [[cheer]] them [[on]].', 'Вся деревня пришла за них поболеть.', 'Das ganze Dorf kam, um sie anzufeuern.')),
    N('en:w7:sportsmanship', 'sportsmanship', '', 'B2', 'честная игра, спортивное поведение', 'die Fairness, das sportliche Verhalten',
      ex('Helping your opponent up is good [[sportsmanship]].', 'Помочь сопернику подняться — это по-спортивному.', 'Dem Gegner aufzuhelfen ist sportlich fair.')),
    N('en:w7:sore-loser', 'sore loser', 'sore losers', 'B2', 'тот, кто не умеет проигрывать', 'der schlechte Verlierer',
      ex('Don’t play cards with him, he’s a [[sore loser]].', 'Не играй с ним в карты, он не умеет проигрывать.', 'Spiel nicht mit ihm Karten, er ist ein schlechter Verlierer.')),
    W('en:w7:neck-and-neck', 'adv', 'neck and neck', 'B2', 'ноздря в ноздрю', 'Kopf an Kopf',
      ex('The two runners were [[neck and neck]] on the last lap.', 'На последнем круге бегуны шли ноздря в ноздрю.', 'Auf der letzten Runde lagen die beiden Läufer Kopf an Kopf.'))
  ]});

  topic({ id: 'b2_cooking', name: 'Cooking & Baking', level: 'b2', desc: 'In the kitchen: peel, chop, simmer, dough, clove, seasoning, whisk.', scenario: { ru: 'мы с тобой вместе готовим ужин для гостей. Ты — опытный повар и объясняешь мне каждый шаг.', de: 'Wir kochen zusammen ein Abendessen für Gäste. Du bist ein erfahrener Koch und erklärst mir jeden Schritt.' } });
  GT.register({ tab: 'words', topic: 'b2_cooking', items: [
    V('en:w7:grate', 'grate', ['grates', 'grated', 'grated'], 'B2', 'тереть на тёрке', 'reiben',
      ex('[[Grate]] some cheese over the top.', 'Натри сверху немного сыра.', 'Reibe etwas Käse darüber.')),
    V('en:w7:simmer', 'simmer', ['simmers', 'simmered', 'simmered'], 'B2', 'томиться на медленном огне', 'köcheln',
      ex('Let the sauce [[simmer]] for twenty minutes.', 'Пусть соус потомится двадцать минут.', 'Lass die Soße zwanzig Minuten köcheln.')),
    V('en:w7:whisk', 'whisk', ['whisks', 'whisked', 'whisked'], 'B2', 'взбивать венчиком', 'mit dem Schneebesen schlagen',
      ex('[[Whisk]] the eggs with a pinch of salt.', 'Взбей яйца со щепоткой соли.', 'Schlag die Eier mit einer Prise Salz auf.')),
    V('en:w7:knead', 'knead', ['kneads', 'kneaded', 'kneaded'], 'B2', 'месить', 'kneten',
      ex('[[Knead]] the dough until it’s smooth.', 'Вымешивай тесто, пока оно не станет гладким.', 'Knete den Teig, bis er glatt ist.')),
    V('en:w7:drain', 'drain', ['drains', 'drained', 'drained'], 'B2', 'слить воду', 'abgießen',
      ex('[[Drain]] the pasta but keep a cup of the water.', 'Слей воду с макарон, но оставь одну чашку.', 'Gieß die Nudeln ab, aber behalte eine Tasse Wasser zurück.')),
    V('en:w7:defrost', 'defrost', ['defrosts', 'defrosted', 'defrosted'], 'B2', 'размораживать', 'auftauen',
      ex('I forgot to [[defrost]] the chicken.', 'Я забыл разморозить курицу.', 'Ich habe vergessen, das Hähnchen aufzutauen.')),
    V('en:w7:preheat', 'preheat', ['preheats', 'preheated', 'preheated'], 'B2', 'предварительно разогреть', 'vorheizen',
      ex('[[Preheat]] the oven to 200 degrees.', 'Разогрейте духовку до 200 градусов.', 'Heizen Sie den Ofen auf 200 Grad vor.')),
    V('en:w7:sprinkle', 'sprinkle', ['sprinkles', 'sprinkled', 'sprinkled'], 'B2', 'посыпать', 'streuen, bestreuen',
      ex('[[Sprinkle]] the cake with icing sugar.', 'Посыпь пирог сахарной пудрой.', 'Bestreue den Kuchen mit Puderzucker.')),
    V('en:w7:marinate', 'marinate', ['marinates', 'marinated', 'marinated'], 'B2', 'мариновать', 'marinieren',
      ex('The meat has to [[marinate]] overnight.', 'Мясо должно мариноваться всю ночь.', 'Das Fleisch muss über Nacht marinieren.')),
    N('en:w7:dough', 'dough', 'doughs', 'B2', 'тесто (густое)', 'der Teig',
      ex('Leave the [[dough]] to rise in a warm place.', 'Оставь тесто подниматься в тёплом месте.', 'Lass den Teig an einem warmen Ort gehen.')),
    N('en:w7:batter', 'batter', 'batters', 'B2', 'жидкое тесто, кляр', 'der flüssige Teig',
      ex('There’s enough [[batter]] for ten pancakes.', 'Теста хватит на десять блинов.', 'Der Teig reicht für zehn Pfannkuchen.')),
    N('en:w7:yeast', 'yeast', '', 'B2', 'дрожжи', 'die Hefe',
      ex('Without [[yeast]] the bread won’t rise.', 'Без дрожжей хлеб не поднимется.', 'Ohne Hefe geht das Brot nicht auf.')),
    N('en:w7:clove', 'clove', 'cloves', 'B2', 'зубчик (чеснока); гвоздика', 'die (Knoblauch-)Zehe; die Gewürznelke',
      ex('Add two [[cloves]] of garlic.', 'Добавь два зубчика чеснока.', 'Gib zwei Knoblauchzehen dazu.')),
    N('en:w7:pinch', 'pinch', 'pinches', 'B2', 'щепотка', 'die Prise',
      ex('All it needs is a [[pinch]] of salt.', 'Тут не хватает только щепотки соли.', 'Es fehlt nur eine Prise Salz.')),
    N('en:w7:seasoning', 'seasoning', 'seasonings', 'B2', 'приправа', 'das Gewürz, die Würze',
      ex('Taste it and check the [[seasoning]].', 'Попробуй, хватает ли соли и специй.', 'Probier mal und schmeck es ab.')),
    N('en:w7:broth', 'broth', 'broths', 'B2', 'бульон', 'die Brühe',
      ex('Chicken [[broth]] is what you need for that cold.', 'При такой простуде тебе нужен куриный бульон.', 'Bei dieser Erkältung brauchst du Hühnerbrühe.')),
    N('en:w7:stew', 'stew', 'stews', 'B2', 'рагу, тушёное мясо', 'der Eintopf',
      ex('The [[stew]] tastes even better the next day.', 'На следующий день рагу ещё вкуснее.', 'Der Eintopf schmeckt am nächsten Tag noch besser.')),
    N('en:w7:colander', 'colander', 'colanders', 'B2', 'дуршлаг', 'das Sieb, der Durchschlag',
      ex('Tip the beans into a [[colander]].', 'Высыпь фасоль в дуршлаг.', 'Schütte die Bohnen in ein Sieb.')),
    N('en:w7:chopping-board', 'chopping board', 'chopping boards', 'B2', 'разделочная доска', 'das Schneidebrett',
      ex('Use a separate [[chopping board]] for raw meat.', 'Для сырого мяса бери отдельную доску.', 'Nimm für rohes Fleisch ein eigenes Schneidebrett.')),
    N('en:w7:baking-tray', 'baking tray', 'baking trays', 'B2', 'противень', 'das Backblech',
      ex('Line the [[baking tray]] with paper.', 'Застели противень бумагой.', 'Leg das Backblech mit Papier aus.')),
    N('en:w7:peeler', 'peeler', 'peelers', 'B2', 'овощечистка', 'der Schäler, der Sparschäler',
      ex('Who’s put the [[peeler]] in the wrong drawer?', 'Кто положил овощечистку не в тот ящик?', 'Wer hat den Schäler in die falsche Schublade gelegt?')),
    N('en:w7:lid', 'lid', 'lids', 'B2', 'крышка', 'der Deckel',
      ex('Put the [[lid]] on and turn the heat down.', 'Накрой крышкой и убавь огонь.', 'Leg den Deckel auf und dreh die Hitze runter.')),
    W('en:w7:runny', 'adj', 'runny', 'B2', 'жидкий, слишком текучий', 'dünnflüssig, flüssig',
      ex('I like my egg yolks [[runny]].', 'Я люблю жидкий желток.', 'Ich mag das Eigelb flüssig.')),
    W('en:w7:undercooked', 'adj', 'undercooked', 'B2', 'недоваренный, недожаренный', 'nicht gar',
      ex('The rice is still [[undercooked]].', 'Рис ещё не доварился.', 'Der Reis ist noch nicht gar.')),
    W('en:w7:mouldy', 'adj', 'mouldy', 'B2', 'заплесневелый', 'schimmelig',
      ex('The bread had gone [[mouldy]].', 'Хлеб заплесневел.', 'Das Brot war schimmelig geworden.')),
    W('en:w7:chewy', 'adj', 'chewy', 'B2', 'тягучий, жёсткий', 'zäh',
      ex('The steak was so [[chewy]] I gave up.', 'Стейк был такой жёсткий, что я сдался.', 'Das Steak war so zäh, dass ich aufgab.')),
    V('en:w7:dice', 'dice', ['dices', 'diced', 'diced'], 'B2', 'нарезать кубиками', 'würfeln',
      ex('[[Dice]] the carrots and fry them gently.', 'Нарежь морковь кубиками и слегка обжарь.', 'Würfle die Karotten und brate sie sanft an.'))
  ]});

  topic({ id: 'b2_nature', name: 'Nature & Animals', level: 'b2', desc: 'Woods, water, wildlife and pets: hedgehog, prey, burrow, hibernate, twig, puddle.', scenario: { ru: 'мы гуляем по лесу с лесником. Ты — лесник и рассказываешь о животных и растениях.', de: 'Wir machen mit einem Förster einen Spaziergang im Wald. Du bist der Förster und erzählst von Tieren und Pflanzen.' } });
  GT.register({ tab: 'words', topic: 'b2_nature', items: [
    N('en:w7:hedgehog', 'hedgehog', 'hedgehogs', 'B2', 'ёж', 'der Igel',
      ex('A [[hedgehog]] visits our garden every night.', 'Каждую ночь к нам в сад приходит ёж.', 'Jede Nacht besucht ein Igel unseren Garten.')),
    N('en:w7:squirrel', 'squirrel', 'squirrels', 'B2', 'белка', 'das Eichhörnchen',
      ex('The [[squirrels]] have eaten all the bird food.', 'Белки съели весь корм для птиц.', 'Die Eichhörnchen haben das ganze Vogelfutter gefressen.')),
    N('en:w7:badger', 'badger', 'badgers', 'B2', 'барсук', 'der Dachs',
      ex('You hardly ever see a [[badger]] in daylight.', 'Барсука почти никогда не увидишь днём.', 'Tagsüber sieht man fast nie einen Dachs.')),
    N('en:w7:swan', 'swan', 'swans', 'B2', 'лебедь', 'der Schwan',
      ex('Don’t go near the [[swans]] when they have young.', 'Не подходи к лебедям, когда у них птенцы.', 'Geh nicht zu nah an die Schwäne, wenn sie Junge haben.')),
    N('en:w7:owl', 'owl', 'owls', 'B2', 'сова', 'die Eule',
      ex('We heard an [[owl]] hooting in the woods.', 'Мы слышали, как в лесу ухала сова.', 'Wir hörten im Wald eine Eule rufen.')),
    N('en:w7:wasp', 'wasp', 'wasps', 'B2', 'оса', 'die Wespe',
      ex('There’s a [[wasp]] in my lemonade!', 'У меня в лимонаде оса!', 'In meiner Limonade ist eine Wespe!')),
    N('en:w7:mammal', 'mammal', 'mammals', 'B2', 'млекопитающее', 'das Säugetier',
      ex('A dolphin is a [[mammal]], not a fish.', 'Дельфин — млекопитающее, а не рыба.', 'Der Delfin ist ein Säugetier, kein Fisch.')),
    N('en:w7:reptile', 'reptile', 'reptiles', 'B2', 'рептилия, пресмыкающееся', 'das Reptil',
      ex('Snakes and lizards are [[reptiles]].', 'Змеи и ящерицы — рептилии.', 'Schlangen und Eidechsen sind Reptilien.')),
    N('en:w7:predator', 'predator', 'predators', 'B2', 'хищник', 'das Raubtier, der Fressfeind',
      ex('The rabbits have no natural [[predators]] on the island.', 'На острове у кроликов нет естественных врагов.', 'Auf der Insel haben die Kaninchen keine natürlichen Feinde.')),
    N('en:w7:prey', 'prey', '', 'B2', 'добыча', 'die Beute',
      ex('Owls can hear their [[prey]] under the snow.', 'Совы слышат свою добычу даже под снегом.', 'Eulen können ihre Beute sogar unter dem Schnee hören.')),
    N('en:w7:flock', 'flock', 'flocks', 'B2', 'стая (птиц), стадо (овец)', 'der Schwarm, die Herde',
      ex('A [[flock]] of geese flew over the house.', 'Над домом пролетела стая гусей.', 'Ein Schwarm Gänse flog über das Haus.')),
    N('en:w7:herd', 'herd', 'herds', 'B2', 'стадо', 'die Herde',
      ex('A [[herd]] of cows was blocking the road.', 'Дорогу перегородило стадо коров.', 'Eine Kuhherde versperrte die Straße.')),
    N('en:w7:paw', 'paw', 'paws', 'B2', 'лапа', 'die Pfote',
      ex('The cat left muddy [[paw]] prints on the bed.', 'Кошка оставила на кровати грязные следы лап.', 'Die Katze hinterließ schmutzige Pfotenabdrücke auf dem Bett.')),
    N('en:w7:fur', 'fur', 'furs', 'B2', 'мех, шерсть', 'das Fell, der Pelz',
      ex('There’s cat [[fur]] all over my jumper.', 'У меня весь свитер в кошачьей шерсти.', 'Mein ganzer Pullover ist voller Katzenhaare.')),
    N('en:w7:beak', 'beak', 'beaks', 'B2', 'клюв', 'der Schnabel',
      ex('The heron caught a fish in its [[beak]].', 'Цапля схватила клювом рыбу.', 'Der Reiher fing mit dem Schnabel einen Fisch.')),
    N('en:w7:claw', 'claw', 'claws', 'B2', 'коготь; клешня', 'die Kralle; die Schere',
      ex('The cat sharpens its [[claws]] on the sofa.', 'Кошка точит когти о диван.', 'Die Katze schärft ihre Krallen am Sofa.')),
    N('en:w7:burrow', 'burrow', 'burrows', 'B2', 'нора', 'der Bau (von Tieren)',
      ex('The rabbit disappeared into its [[burrow]].', 'Кролик скрылся в норе.', 'Das Kaninchen verschwand in seinem Bau.')),
    V('en:w7:hibernate', 'hibernate', ['hibernates', 'hibernated', 'hibernated'], 'B2', 'впадать в зимнюю спячку', 'Winterschlaf halten',
      ex('Bats [[hibernate]] in the old church tower.', 'Летучие мыши зимуют в старой церковной башне.', 'Im alten Kirchturm halten Fledermäuse Winterschlaf.')),
    V('en:w7:hatch', 'hatch', ['hatches', 'hatched', 'hatched'], 'B2', 'вылупиться', 'schlüpfen',
      ex('The chicks [[hatched]] this morning.', 'Цыплята вылупились сегодня утром.', 'Die Küken sind heute Morgen geschlüpft.')),
    W('en:w7:tame', 'adj', 'tame', 'B2', 'ручной', 'zahm',
      ex('The robin is so [[tame]] it eats from my hand.', 'Малиновка такая ручная, что ест у меня с руки.', 'Das Rotkehlchen ist so zahm, dass es mir aus der Hand frisst.')),
    V('en:w7:graze', 'graze', ['grazes', 'grazed', 'grazed'], 'B2', 'пастись', 'grasen, weiden',
      ex('Sheep were [[grazing]] on the hillside.', 'На склоне паслись овцы.', 'Am Hang grasten Schafe.')),
    N('en:w7:twig', 'twig', 'twigs', 'B2', 'веточка', 'der dünne Zweig',
      ex('A [[twig]] snapped under my foot.', 'Под моей ногой хрустнула веточка.', 'Unter meinem Fuß knackte ein Zweig.')),
    N('en:w7:root', 'root', 'roots', 'B2', 'корень', 'die Wurzel',
      ex('The tree’s [[roots]] are lifting the pavement.', 'Корни дерева приподнимают тротуар.', 'Die Wurzeln des Baums heben den Gehweg an.')),
    N('en:w7:trunk', 'trunk', 'trunks', 'B2', 'ствол; хобот; (амер.) багажник', 'der Baumstamm; der Rüssel; der Kofferraum (amerik.)',
      ex('Somebody had carved a heart into the [[trunk]].', 'Кто-то вырезал на стволе сердечко.', 'Jemand hatte ein Herz in den Stamm geritzt.')),
    N('en:w7:oak', 'oak', 'oaks', 'B2', 'дуб', 'die Eiche',
      ex('That [[oak]] is older than the church.', 'Этот дуб старше церкви.', 'Diese Eiche ist älter als die Kirche.')),
    N('en:w7:moss', 'moss', 'mosses', 'B2', 'мох', 'das Moos',
      ex('The stones were covered in [[moss]].', 'Камни поросли мхом.', 'Die Steine waren mit Moos bedeckt.')),
    V('en:w7:wilt', 'wilt', ['wilts', 'wilted', 'wilted'], 'B2', 'вянуть', 'welken',
      ex('The tulips are already [[wilting]].', 'Тюльпаны уже вянут.', 'Die Tulpen welken schon.')),
    N('en:w7:meadow', 'meadow', 'meadows', 'B2', 'луг', 'die Wiese',
      ex('We had lunch in a [[meadow]] full of poppies.', 'Мы пообедали на лугу, полном маков.', 'Wir aßen auf einer Wiese voller Mohnblumen zu Mittag.')),
    N('en:w7:clearing', 'clearing', 'clearings', 'B2', 'поляна', 'die Lichtung',
      ex('The path ends in a small [[clearing]].', 'Тропинка выходит на небольшую поляну.', 'Der Pfad endet auf einer kleinen Lichtung.')),
    N('en:w7:puddle', 'puddle', 'puddles', 'B2', 'лужа', 'die Pfütze',
      ex('She stepped right into a [[puddle]].', 'Она наступила прямо в лужу.', 'Sie trat mitten in eine Pfütze.')),
    N('en:w7:animal-shelter', 'animal shelter', 'animal shelters', 'B2', 'приют для животных', 'das Tierheim',
      ex('We got our dog from an [[animal shelter]].', 'Мы взяли собаку из приюта.', 'Wir haben unseren Hund aus dem Tierheim.'))
  ]});

  topic({ id: 'b2_fashion', name: 'Fashion & Clothes', level: 'b2', desc: 'Fabrics, fit and taste: cotton, baggy, zip, sleeve, creased, worn-out, dress code.', scenario: { ru: 'я ищу наряд на свадьбу и ничего не могу выбрать. Ты — продавец-консультант в магазине одежды.', de: 'Ich suche ein Outfit für eine Hochzeit und kann mich nicht entscheiden. Du berätst mich im Modegeschäft.' } });
  GT.register({ tab: 'words', topic: 'b2_fashion', items: [
    N('en:w7:cotton', 'cotton', '', 'B2', 'хлопок', 'die Baumwolle',
      ex('I only buy [[cotton]] sheets.', 'Я покупаю только хлопковое постельное бельё.', 'Ich kaufe nur Bettwäsche aus Baumwolle.')),
    N('en:w7:silk', 'silk', 'silks', 'B2', 'шёлк', 'die Seide',
      ex('The lining is pure [[silk]].', 'Подкладка из чистого шёлка.', 'Das Futter ist aus reiner Seide.')),
    N('en:w7:wool', 'wool', '', 'B2', 'шерсть', 'die Wolle',
      ex('This jumper is [[wool]], so wash it by hand.', 'Этот свитер шерстяной, так что стирай вручную.', 'Dieser Pullover ist aus Wolle, also wasch ihn mit der Hand.')),
    N('en:w7:leather', 'leather', 'leathers', 'B2', 'кожа (материал)', 'das Leder',
      ex('Real [[leather]] gets better with age.', 'Настоящая кожа с годами становится только лучше.', 'Echtes Leder wird mit den Jahren immer schöner.')),
    W('en:w7:stripy', 'adj', 'stripy', 'B2', 'полосатый', 'gestreift',
      ex('He turned up in [[stripy]] trousers.', 'Он явился в полосатых брюках.', 'Er erschien in einer gestreiften Hose.')),
    W('en:w7:baggy', 'adj', 'baggy', 'B2', 'мешковатый', 'weit geschnitten, schlabberig',
      ex('He hides his belly under [[baggy]] shirts.', 'Он прячет живот под мешковатыми рубашками.', 'Er versteckt seinen Bauch unter weiten Hemden.')),
    N('en:w7:sleeve', 'sleeve', 'sleeves', 'B2', 'рукав', 'der Ärmel',
      ex('Roll up your [[sleeves]] and help me.', 'Закатай рукава и помоги мне.', 'Krempel die Ärmel hoch und hilf mir.')),
    N('en:w7:collar', 'collar', 'collars', 'B2', 'воротник; ошейник', 'der Kragen; das Halsband',
      ex('There’s a coffee stain on your [[collar]].', 'У тебя на воротнике пятно от кофе.', 'Du hast einen Kaffeefleck auf dem Kragen.')),
    N('en:w7:zip', 'zip', 'zips', 'B2', 'молния (застёжка)', 'der Reißverschluss',
      ex('The [[zip]] on my jacket is broken.', 'У меня на куртке сломалась молния.', 'Der Reißverschluss an meiner Jacke ist kaputt.')),
    N('en:w7:hem', 'hem', 'hems', 'B2', 'подол, подогнутый край', 'der Saum',
      ex('The [[hem]] has come down at the back.', 'Сзади отпоролся подол.', 'Hinten hat sich der Saum gelöst.')),
    N('en:w7:lace', 'lace', 'laces', 'B2', 'кружево; шнурок', 'die Spitze; der Schnürsenkel',
      ex('Your [[laces]] are undone.', 'У тебя шнурки развязались.', 'Deine Schnürsenkel sind offen.')),
    N('en:w7:heel', 'heel', 'heels', 'B2', 'каблук; пятка', 'der Absatz; die Ferse',
      ex('My [[heel]] got stuck in the grating.', 'Каблук застрял в решётке.', 'Mein Absatz blieb im Gitter stecken.')),
    N('en:w7:hood', 'hood', 'hoods', 'B2', 'капюшон', 'die Kapuze',
      ex('Put your [[hood]] up, it’s pouring.', 'Надень капюшон, льёт как из ведра.', 'Setz die Kapuze auf, es gießt.')),
    V('en:w7:fit', 'fit', ['fits', 'fitted', 'fitted'], 'B2', 'подходить по размеру', 'passen',
      ex('These jeans don’t [[fit]] me any more.', 'Эти джинсы на меня больше не налезают.', 'Diese Jeans passt mir nicht mehr.')),
    V('en:w7:suit', 'suit', ['suits', 'suited', 'suited'], 'B2', 'идти, быть к лицу', 'jemandem stehen',
      ex('That colour really [[suits]] you.', 'Этот цвет тебе очень идёт.', 'Die Farbe steht dir wirklich gut.')),
    V('en:w7:match', 'match', ['matches', 'matched', 'matched'], 'B2', 'сочетаться', 'zusammenpassen, passen zu',
      ex('Your socks don’t [[match]].', 'У тебя носки разные.', 'Deine Socken passen nicht zusammen.')),
    W('en:w7:dress-up', 'phrasal verb', 'dress up', 'B2', 'нарядиться; переодеться кем-то', 'sich schick machen; sich verkleiden',
      ex('There’s no need to [[dress up]], it’s just a barbecue.', 'Наряжаться незачем, это просто барбекю.', 'Du musst dich nicht schick machen, es ist nur ein Grillabend.')),
    W('en:w7:scruffy', 'adj', 'scruffy', 'B2', 'неряшливый', 'ungepflegt, schlampig',
      ex('You can’t go to an interview looking so [[scruffy]].', 'Нельзя идти на собеседование в таком неряшливом виде.', 'So ungepflegt kannst du nicht zum Vorstellungsgespräch gehen.')),
    W('en:w7:fashionable', 'adj', 'fashionable', 'B2', 'модный', 'modisch, angesagt',
      ex('The area has become terribly [[fashionable]].', 'Этот район стал ужасно модным.', 'Die Gegend ist furchtbar angesagt.')),
    W('en:w7:worn-out', 'adj', 'worn-out', 'B2', 'изношенный', 'abgetragen, abgenutzt',
      ex('He refuses to throw away his [[worn-out]] slippers.', 'Он отказывается выбрасывать изношенные тапки.', 'Er weigert sich, seine abgetragenen Hausschuhe wegzuwerfen.')),
    W('en:w7:waterproof', 'adj', 'waterproof', 'B2', 'непромокаемый', 'wasserdicht',
      ex('Are those boots really [[waterproof]]?', 'Эти ботинки правда непромокаемые?', 'Sind die Stiefel wirklich wasserdicht?')),
    W('en:w7:creased', 'adj', 'creased', 'B2', 'мятый', 'zerknittert',
      ex('Your shirt is terribly [[creased]].', 'У тебя рубашка ужасно мятая.', 'Dein Hemd ist furchtbar zerknittert.')),
    V('en:w7:iron', 'iron', ['irons', 'ironed', 'ironed'], 'B2', 'гладить (утюгом)', 'bügeln',
      ex('I never [[iron]] anything if I can help it.', 'Я ничего не глажу, если без этого можно обойтись.', 'Ich bügle nie, wenn es sich vermeiden lässt.')),
    V('en:w7:knit', 'knit', ['knits', 'knitted', 'knitted'], 'B2', 'вязать спицами', 'stricken',
      ex('My gran [[knitted]] me a scarf.', 'Бабушка связала мне шарф.', 'Meine Oma hat mir einen Schal gestrickt.')),
    N('en:w7:dress-code', 'dress code', 'dress codes', 'B2', 'дресс-код', 'die Kleiderordnung',
      ex('The [[dress code]] is smart casual.', 'Дресс-код — «смарт-кэжуал»: опрятно, но без костюма.', 'Die Kleiderordnung ist gepflegt, aber leger.')),
    N('en:w7:underwear', 'underwear', '', 'B2', 'нижнее бельё', 'die Unterwäsche',
      ex('Pack enough [[underwear]] for a week.', 'Возьми белья на неделю.', 'Pack genug Unterwäsche für eine Woche ein.')),
    N('en:w7:outfit', 'outfit', 'outfits', 'B2', 'наряд, комплект одежды', 'das Outfit, die Kleidung',
      ex('She changed her [[outfit]] three times before leaving.', 'Перед выходом она трижды сменила наряд.', 'Sie zog sich dreimal um, bevor sie ging.')),
    N('en:w7:hand-me-down', 'hand-me-down', 'hand-me-downs', 'B2', 'вещь, доставшаяся от старших', 'das abgelegte Kleidungsstück',
      ex('As the youngest, I grew up in [[hand-me-downs]].', 'Я была младшей и росла в вещах от старших.', 'Als Jüngste bin ich in abgelegten Sachen aufgewachsen.')),
    N('en:w7:fast-fashion', 'fast fashion', '', 'B2', 'быстрая мода', 'die Fast Fashion, die Wegwerfmode',
      ex('[[Fast fashion]] is cheap for us and expensive for the planet.', 'Быстрая мода дёшево обходится нам и дорого — планете.', 'Wegwerfmode ist billig für uns und teuer für den Planeten.'))
  ]});

  topic({ id: 'b2_traffic', name: 'Driving & Traffic', level: 'b2', desc: 'On the road: roundabout, clutch, overtake, flat tyre, pothole, tailback, swerve.', scenario: { ru: 'практический экзамен по вождению в Великобритании. Ты — экзаменатор и даёшь указания, а потом задаёшь вопросы.', de: 'Eine praktische Fahrprüfung in Großbritannien. Du bist der Prüfer, gibst Anweisungen und stellst danach Fragen.' } });
  GT.register({ tab: 'words', topic: 'b2_traffic', items: [
    N('en:w7:dual-carriageway', 'dual carriageway', 'dual carriageways', 'B2', 'дорога с разделительной полосой', 'die Straße mit getrennten Fahrbahnen',
      ex('You can overtake once we’re on the [[dual carriageway]].', 'Обгонишь, когда выедем на дорогу с разделительной полосой.', 'Du kannst überholen, sobald wir auf der vierspurigen Straße sind.')),
    N('en:w7:lane', 'lane', 'lanes', 'B2', 'полоса, ряд; узкая улочка', 'die Spur; die Gasse',
      ex('He changed [[lanes]] without indicating.', 'Он перестроился, не включив поворотник.', 'Er wechselte die Spur, ohne zu blinken.')),
    N('en:w7:zebra-crossing', 'zebra crossing', 'zebra crossings', 'B2', 'пешеходный переход, зебра', 'der Zebrastreifen',
      ex('He didn’t even slow down at the [[zebra crossing]].', 'Он даже не притормозил у зебры.', 'Er bremste am Zebrastreifen nicht einmal ab.')),
    V('en:w7:brake', 'brake', ['brakes', 'braked', 'braked'], 'B2', 'тормозить', 'bremsen',
      ex('She [[braked]] hard to avoid the cat.', 'Она резко затормозила, чтобы не сбить кошку.', 'Sie bremste scharf, um der Katze auszuweichen.')),
    V('en:w7:accelerate', 'accelerate', ['accelerates', 'accelerated', 'accelerated'], 'B2', 'ускоряться', 'beschleunigen, Gas geben',
      ex('[[Accelerate]] gently when the road is wet.', 'На мокрой дороге разгоняйся плавно.', 'Gib bei nasser Straße nur sanft Gas.')),
    V('en:w7:reverse', 'reverse', ['reverses', 'reversed', 'reversed'], 'B2', 'сдавать задним ходом; отменить', 'rückwärtsfahren; umkehren',
      ex('I [[reversed]] straight into a lamp post.', 'Сдавая назад, я въехал прямо в фонарный столб.', 'Ich bin rückwärts direkt gegen eine Laterne gefahren.')),
    V('en:w7:swerve', 'swerve', ['swerves', 'swerved', 'swerved'], 'B2', 'резко вильнуть', 'ausweichen, ausscheren',
      ex('The driver [[swerved]] to avoid a deer.', 'Водитель резко вильнул, чтобы не сбить оленя.', 'Der Fahrer wich ruckartig einem Reh aus.')),
    V('en:w7:skid', 'skid', ['skids', 'skidded', 'skidded'], 'B2', 'пойти юзом, заскользить', 'ins Schleudern geraten, rutschen',
      ex('The car [[skidded]] on the ice.', 'Машину занесло на льду.', 'Das Auto geriet auf dem Eis ins Schleudern.')),
    N('en:w7:clutch', 'clutch', 'clutches', 'B2', 'сцепление', 'die Kupplung',
      ex('Take your foot off the [[clutch]] slowly.', 'Плавно отпусти сцепление.', 'Nimm den Fuß langsam von der Kupplung.')),
    N('en:w7:gear', 'gear', 'gears', 'B2', 'передача; снаряжение', 'der Gang; die Ausrüstung',
      ex('You’re in the wrong [[gear]].', 'Ты не на той передаче.', 'Du bist im falschen Gang.')),
    N('en:w7:steering-wheel', 'steering wheel', 'steering wheels', 'B2', 'руль', 'das Lenkrad',
      ex('Keep both hands on the [[steering wheel]].', 'Держи руль двумя руками.', 'Lass beide Hände am Lenkrad.')),
    N('en:w7:windscreen', 'windscreen', 'windscreens', 'B2', 'лобовое стекло', 'die Windschutzscheibe',
      ex('A stone cracked my [[windscreen]].', 'Камешек оставил трещину на лобовом стекле.', 'Ein Stein hat einen Riss in meine Windschutzscheibe geschlagen.')),
    N('en:w7:flat-tyre', 'flat tyre', 'flat tyres', 'B2', 'спущенное колесо', 'die Reifenpanne, der platte Reifen',
      ex('Do you know how to change a [[flat tyre]]?', 'Ты умеешь менять спустившее колесо?', 'Weißt du, wie man einen platten Reifen wechselt?')),
    N('en:w7:pothole', 'pothole', 'potholes', 'B2', 'яма на дороге', 'das Schlagloch',
      ex('The whole street is full of [[potholes]].', 'Вся улица в ямах.', 'Die ganze Straße ist voller Schlaglöcher.')),
    N('en:w7:tailback', 'tailback', 'tailbacks', 'B2', 'затор, длинная пробка', 'der Rückstau',
      ex('There’s a five-mile [[tailback]] on the M25.', 'На трассе M25 пробка в пять миль.', 'Auf der M25 gibt es fünf Meilen Rückstau.')),
    N('en:w7:speed-camera', 'speed camera', 'speed cameras', 'B2', 'камера контроля скорости', 'der Blitzer',
      ex('Slow down, there’s a [[speed camera]] ahead.', 'Сбавь скорость, впереди камера.', 'Fahr langsamer, da vorn steht ein Blitzer.')),
    N('en:w7:drink-driving', 'drink-driving', '', 'B2', 'вождение в нетрезвом виде', 'die Trunkenheit am Steuer',
      ex('He lost his job after being caught [[drink-driving]].', 'Он потерял работу после того, как попался пьяным за рулём.', 'Er verlor seine Stelle, nachdem man ihn betrunken am Steuer erwischt hatte.')),
    V('en:w7:tow', 'tow', ['tows', 'towed', 'towed'], 'B2', 'буксировать', 'abschleppen',
      ex('The car had to be [[towed]] to a garage.', 'Машину пришлось отбуксировать в мастерскую.', 'Das Auto musste in eine Werkstatt abgeschleppt werden.')),
    N('en:w7:rush-hour', 'rush hour', 'rush hours', 'B2', 'час пик', 'die Hauptverkehrszeit, die Stoßzeit',
      ex('I avoid the [[rush hour]] whenever I can.', 'Я избегаю часа пик, когда могу.', 'Ich meide die Hauptverkehrszeit, wann immer ich kann.'))
  ]});

  topic({ id: 'c1_family', name: 'Family & Upbringing', level: 'c1', desc: 'Raising children and growing up: toddler, sibling rivalry, spoilt, strict, grounded, estranged, in-laws.', scenario: { ru: 'мы с партнёром спорим о том, как воспитывать подростка. Ты — мой партнёр и придерживаешься более строгих взглядов.', de: 'Mein Partner und ich streiten darüber, wie wir unseren Teenager erziehen. Du bist mein Partner und strenger als ich.' } });
  GT.register({ tab: 'words', topic: 'c1_family', items: [
    N('en:w7:toddler', 'toddler', 'toddlers', 'B2', 'малыш, который только научился ходить', 'das Kleinkind',
      ex('A [[toddler]] can empty a cupboard in seconds.', 'Малыш способен опустошить шкаф за секунды.', 'Ein Kleinkind räumt einen Schrank in Sekunden aus.')),
    N('en:w7:only-child', 'only child', 'only children', 'B2', 'единственный ребёнок', 'das Einzelkind',
      ex('As an [[only child]], I was used to getting my own way.', 'Я был единственным ребёнком и привык, что всё по-моему.', 'Als Einzelkind war ich daran gewöhnt, meinen Willen zu bekommen.')),
    N('en:w7:triplet', 'triplet', 'triplets', 'B2', 'один из тройняшек', 'der Drilling',
      ex('The [[triplets]] dress differently on purpose.', 'Тройняшки нарочно одеваются по-разному.', 'Die Drillinge ziehen sich absichtlich unterschiedlich an.')),
    N('en:w7:stepmother', 'stepmother', 'stepmothers', 'B2', 'мачеха', 'die Stiefmutter',
      ex('She gets on better with her [[stepmother]] than with her mum.', 'С мачехой она ладит лучше, чем с мамой.', 'Mit ihrer Stiefmutter versteht sie sich besser als mit ihrer Mutter.')),
    N('en:w7:half-brother', 'half-brother', 'half-brothers', 'B2', 'единокровный/единоутробный брат', 'der Halbbruder',
      ex('I only met my [[half-brother]] at our father’s funeral.', 'С единокровным братом я познакомился лишь на похоронах отца.', 'Meinen Halbbruder lernte ich erst bei der Beerdigung unseres Vaters kennen.')),
    N('en:w7:single-parent', 'single parent', 'single parents', 'B2', 'родитель-одиночка', 'der/die Alleinerziehende',
      ex('Life is expensive for a [[single parent]].', 'Родителю-одиночке жизнь обходится дорого.', 'Für Alleinerziehende ist das Leben teuer.')),
    N('en:w7:legal-guardian', 'legal guardian', 'legal guardians', 'C1', 'законный опекун', 'der Vormund',
      ex('Her uncle became her [[legal guardian]].', 'Её законным опекуном стал дядя.', 'Ihr Onkel wurde ihr Vormund.')),
    N('en:w7:sibling-rivalry', 'sibling rivalry', '', 'B2', 'соперничество братьев и сестёр', 'die Geschwisterrivalität',
      ex('[[Sibling rivalry]] doesn’t end when you turn thirty.', 'Соперничество братьев и сестёр не кончается в тридцать лет.', 'Geschwisterrivalität hört mit dreißig nicht auf.')),
    W('en:w7:spoilt', 'adj', 'spoilt', 'B2', 'избалованный', 'verwöhnt',
      ex('He behaves like a [[spoilt]] child.', 'Он ведёт себя как избалованный ребёнок.', 'Er benimmt sich wie ein verwöhntes Kind.')),
    N('en:w7:helicopter-parent', 'helicopter parent', 'helicopter parents', 'C1', 'гиперопекающий родитель', 'die Helikoptermutter, der Helikoptervater',
      ex('She’s a [[helicopter parent]] who phones the school every day.', 'Она из тех мам, что контролируют каждый шаг: звонит в школу ежедневно.', 'Sie ist eine Helikoptermutter, die jeden Tag in der Schule anruft.')),
    W('en:w7:grounded', 'adj', 'grounded', 'B2', 'наказанный домашним арестом; здравомыслящий', 'mit Hausarrest; bodenständig',
      ex('I can’t come, I’m [[grounded]] till Sunday.', 'Я не приду, мне до воскресенья запретили выходить.', 'Ich kann nicht kommen, ich habe bis Sonntag Hausarrest.')),
    N('en:w7:tantrum', 'tantrum', 'tantrums', 'B2', 'истерика, детский каприз', 'der Trotzanfall, der Wutanfall',
      ex('He threw a [[tantrum]] over the wrong colour cup.', 'Он закатил истерику из-за чашки не того цвета.', 'Er bekam einen Trotzanfall, weil der Becher die falsche Farbe hatte.')),
    N('en:w7:pocket-money', 'pocket money', '', 'B2', 'карманные деньги', 'das Taschengeld',
      ex('He gets five pounds [[pocket money]] a week.', 'Он получает пять фунтов карманных денег в неделю.', 'Er bekommt fünf Pfund Taschengeld pro Woche.')),
    N('en:w7:nappy', 'nappy', 'nappies', 'B2', 'подгузник', 'die Windel',
      ex('Whose turn is it to change the [[nappy]]?', 'Чья очередь менять подгузник?', 'Wer ist mit dem Windelwechseln dran?')),
    N('en:w7:lullaby', 'lullaby', 'lullabies', 'B2', 'колыбельная', 'das Wiegenlied, das Schlaflied',
      ex('Dad’s [[lullabies]] always kept us awake.', 'Папины колыбельные только мешали нам уснуть.', 'Papas Schlaflieder hielten uns immer wach.')),
    N('en:w7:puberty', 'puberty', '', 'B2', 'переходный возраст', 'die Pubertät',
      ex('His voice broke in the first year of [[puberty]].', 'В начале переходного возраста у него сломался голос.', 'Im ersten Jahr der Pubertät kam er in den Stimmbruch.')),
    W('en:w7:rebellious', 'adj', 'rebellious', 'C1', 'бунтарский, непокорный', 'rebellisch, aufsässig',
      ex('She went through a [[rebellious]] phase at fifteen.', 'В пятнадцать у неё был бунтарский период.', 'Mit fünfzehn hatte sie eine rebellische Phase.')),
    W('en:w7:come-of-age', 'phrase', 'come of age', 'C1', 'достичь совершеннолетия', 'volljährig werden',
      ex('He’ll inherit the house when he [[comes of age]].', 'Он унаследует дом, когда достигнет совершеннолетия.', 'Er erbt das Haus, wenn er volljährig wird.')),
    N('en:w7:empty-nest', 'empty nest', 'empty nests', 'C1', '«опустевшее гнездо» (дети уехали)', 'das leere Nest',
      ex('With the twins at university, we have an [[empty nest]].', 'Близнецы уехали в университет, и гнездо опустело.', 'Seit die Zwillinge studieren, ist unser Nest leer.')),
    V('en:w7:scold', 'scold', ['scolds', 'scolded', 'scolded'], 'C1', 'бранить', 'schimpfen, ausschimpfen',
      ex('The nurse [[scolded]] him for getting out of bed.', 'Медсестра отчитала его за то, что он встал с постели.', 'Die Krankenschwester schimpfte mit ihm, weil er aufgestanden war.'))
  ]});

  topic({ id: 'c1_religion', name: 'Religion & Belief', level: 'c1', desc: 'Faith, church and doubt: worship, sermon, pilgrimage, sin, atheist, superstition, secular.', scenario: { ru: 'беседа о вере и сомнениях за ужином. Ты — друг, который вырос в верующей семье.', de: 'Ein Gespräch über Glauben und Zweifel beim Abendessen. Du bist ein Freund aus einer gläubigen Familie.' } });
  GT.register({ tab: 'words', topic: 'c1_religion', items: [
    N('en:w7:faith', 'faith', 'faiths', 'B2', 'вера', 'der Glaube',
      ex('His [[faith]] helped him through the illness.', 'Вера помогла ему пережить болезнь.', 'Sein Glaube half ihm durch die Krankheit.')),
    N('en:w7:belief', 'belief', 'beliefs', 'B2', 'убеждение, вера', 'der Glaube, die Überzeugung',
      ex('She never talks about her religious [[beliefs]].', 'Она никогда не говорит о своих религиозных убеждениях.', 'Sie spricht nie über ihre religiösen Überzeugungen.')),
    W('en:w7:devout', 'adj', 'devout', 'C1', 'набожный', 'fromm, tiefgläubig',
      ex('My aunt is a [[devout]] Catholic.', 'Моя тётя — набожная католичка.', 'Meine Tante ist eine fromme Katholikin.')),
    V('en:w7:worship', 'worship', ['worships', 'worshipped', 'worshipped'], 'C1', 'поклоняться; боготворить', 'anbeten, verehren',
      ex('The Romans [[worshipped]] many gods.', 'Римляне поклонялись многим богам.', 'Die Römer verehrten viele Götter.')),
    V('en:w7:pray', 'pray', ['prays', 'prayed', 'prayed'], 'B2', 'молиться', 'beten',
      ex('They [[prayed]] for rain.', 'Они молились о дожде.', 'Sie beteten um Regen.')),
    N('en:w7:prayer', 'prayer', 'prayers', 'B2', 'молитва', 'das Gebet',
      ex('She says a [[prayer]] before every meal.', 'Перед каждой едой она читает молитву.', 'Vor jedem Essen spricht sie ein Gebet.')),
    N('en:w7:sermon', 'sermon', 'sermons', 'C1', 'проповедь', 'die Predigt',
      ex('The [[sermon]] went on for forty minutes.', 'Проповедь длилась сорок минут.', 'Die Predigt dauerte vierzig Minuten.')),
    N('en:w7:parish', 'parish', 'parishes', 'C1', 'церковный приход', 'die Gemeinde, die Pfarrei',
      ex('The [[parish]] is raising money for a new roof.', 'Приход собирает деньги на новую крышу.', 'Die Gemeinde sammelt Geld für ein neues Dach.')),
    N('en:w7:vicar', 'vicar', 'vicars', 'B2', 'приходской священник (англиканский)', 'der Pfarrer (anglikanisch)',
      ex('The [[vicar]] christened all three of us.', 'Этот священник крестил всех нас троих.', 'Der Pfarrer hat uns alle drei getauft.')),
    N('en:w7:priest', 'priest', 'priests', 'B2', 'священник', 'der Priester',
      ex('The [[priest]] visited him in hospital.', 'Священник навестил его в больнице.', 'Der Priester besuchte ihn im Krankenhaus.')),
    N('en:w7:monk', 'monk', 'monks', 'B2', 'монах', 'der Mönch',
      ex('The [[monks]] still make their own cheese.', 'Монахи до сих пор сами делают сыр.', 'Die Mönche machen ihren Käse noch selbst.')),
    N('en:w7:nun', 'nun', 'nuns', 'B2', 'монахиня', 'die Nonne',
      ex('She was taught by [[nuns]].', 'Её учили монахини.', 'Sie wurde von Nonnen unterrichtet.')),
    N('en:w7:monastery', 'monastery', 'monasteries', 'B2', 'монастырь (мужской)', 'das Kloster',
      ex('You can stay the night in the [[monastery]].', 'В монастыре можно переночевать.', 'Im Kloster kann man übernachten.')),
    N('en:w7:congregation', 'congregation', 'congregations', 'C1', 'прихожане, паства', 'die Kirchgänger, die Gemeinde',
      ex('The whole [[congregation]] stood up to sing.', 'Все прихожане встали, чтобы петь.', 'Die ganze Gemeinde stand zum Singen auf.')),
    N('en:w7:baptism', 'baptism', 'baptisms', 'C1', 'крещение', 'die Taufe',
      ex('The [[baptism]] is on Easter Sunday.', 'Крещение назначено на пасхальное воскресенье.', 'Die Taufe ist am Ostersonntag.')),
    N('en:w7:pilgrimage', 'pilgrimage', 'pilgrimages', 'C1', 'паломничество', 'die Pilgerreise, die Wallfahrt',
      ex('Every year she goes on a [[pilgrimage]] to Lourdes.', 'Каждый год она совершает паломничество в Лурд.', 'Jedes Jahr macht sie eine Wallfahrt nach Lourdes.')),
    N('en:w7:sin', 'sin', 'sins', 'B2', 'грех', 'die Sünde',
      ex('It would be a [[sin]] to throw this cake away.', 'Выбросить такой торт было бы грехом.', 'Es wäre eine Sünde, diesen Kuchen wegzuwerfen.')),
    N('en:w7:blessing', 'blessing', 'blessings', 'C1', 'благословение; благо', 'der Segen',
      ex('The delay turned out to be a [[blessing]].', 'Задержка оказалась благом.', 'Die Verspätung erwies sich als Segen.')),
    N('en:w7:heaven', 'heaven', 'heavens', 'B2', 'рай, небеса', 'der Himmel',
      ex('A hot bath after that walk was [[heaven]].', 'Горячая ванна после такой прогулки — просто рай.', 'Ein heißes Bad nach dieser Wanderung war der Himmel auf Erden.')),
    N('en:w7:soul', 'soul', 'souls', 'B2', 'душа', 'die Seele',
      ex('There wasn’t a [[soul]] on the beach.', 'На пляже не было ни души.', 'Am Strand war keine Menschenseele.')),
    N('en:w7:afterlife', 'afterlife', '', 'C1', 'загробная жизнь', 'das Leben nach dem Tod',
      ex('Do you believe in an [[afterlife]]?', 'Ты веришь в загробную жизнь?', 'Glaubst du an ein Leben nach dem Tod?')),
    N('en:w7:atheist', 'atheist', 'atheists', 'C1', 'атеист', 'der Atheist',
      ex('He is an [[atheist]] who loves church music.', 'Он атеист, который обожает церковную музыку.', 'Er ist Atheist und liebt Kirchenmusik.')),
    N('en:w7:agnostic', 'agnostic', 'agnostics', 'C1', 'агностик', 'der Agnostiker',
      ex('I’m not an atheist, I’m an [[agnostic]].', 'Я не атеист, я агностик.', 'Ich bin kein Atheist, sondern Agnostiker.')),
    W('en:w7:secular', 'adj', 'secular', 'C1', 'светский', 'säkular, weltlich',
      ex('They chose a [[secular]] school for their daughter.', 'Они выбрали для дочери светскую школу.', 'Sie wählten eine weltliche Schule für ihre Tochter.')),
    V('en:w7:convert', 'convert', ['converts', 'converted', 'converted'], 'C1', 'перейти в другую веру; преобразовать', 'konvertieren; umwandeln',
      ex('She [[converted]] to Islam in her twenties.', 'Она приняла ислам, когда ей было за двадцать.', 'Sie konvertierte in ihren Zwanzigern zum Islam.')),
    N('en:w7:sect', 'sect', 'sects', 'C1', 'секта', 'die Sekte',
      ex('The [[sect]] cut its members off from their families.', 'Секта отрезала своих членов от семей.', 'Die Sekte schnitt ihre Mitglieder von ihren Familien ab.')),
    N('en:w7:superstition', 'superstition', 'superstitions', 'B2', 'суеверие', 'der Aberglaube',
      ex('It’s only a [[superstition]], but I never walk under ladders.', 'Это всего лишь суеверие, но под лестницами я не хожу.', 'Es ist nur Aberglaube, aber ich gehe nie unter Leitern durch.')),
    W('en:w7:holier-than-thou', 'adj', 'holier-than-thou', 'C1', 'ханжеский, святее всех', 'scheinheilig, selbstgerecht',
      ex('I can’t stand his [[holier-than-thou]] attitude.', 'Терпеть не могу, когда он строит из себя святого.', 'Ich kann seine selbstgerechte Art nicht ausstehen.')),
    V('en:w7:fast', 'fast', ['fasts', 'fasted', 'fasted'], 'C1', 'поститься', 'fasten',
      ex('Many Muslims [[fast]] during Ramadan.', 'Многие мусульмане постятся в Рамадан.', 'Viele Muslime fasten im Ramadan.'))
  ]});

  topic({ id: 'c1_war', name: 'War & Diplomacy', level: 'c1', desc: 'Conflict, negotiation and peace: ceasefire, troops, ambassador, deterrent, casualty, surrender, treaty.', scenario: { ru: 'дипломатический приём: наши страны ведут трудные переговоры о перемирии. Ты — дипломат другой стороны.', de: 'Ein diplomatischer Empfang: Unsere Länder verhandeln mühsam über eine Waffenruhe. Du bist Diplomat der Gegenseite.' } });
  GT.register({ tab: 'words', topic: 'c1_war', items: [
    N('en:w7:troops', 'troops', 'troops', 'C1', 'войска', 'die Truppen',
      ex('The government is sending more [[troops]] to the border.', 'Правительство направляет к границе новые войска.', 'Die Regierung schickt weitere Truppen an die Grenze.'), ['В этом значении только во множественном числе.', 'In dieser Bedeutung nur im Plural.']),
    N('en:w7:conscription', 'conscription', '', 'C1', 'воинский призыв', 'die Wehrpflicht',
      ex('Britain abolished [[conscription]] in 1960.', 'Великобритания отменила призыв в 1960 году.', 'Großbritannien schaffte die Wehrpflicht 1960 ab.')),
    N('en:w7:casualty', 'casualty', 'casualties', 'C1', 'пострадавший, раненый или убитый', 'das Opfer, der/die Verletzte oder Tote',
      ex('There were heavy [[casualties]] on both sides.', 'Обе стороны понесли тяжёлые потери.', 'Auf beiden Seiten gab es viele Opfer.')),
    N('en:w7:civilian', 'civilian', 'civilians', 'B2', 'мирный житель', 'der Zivilist',
      ex('Most of the victims were [[civilians]].', 'Большинство погибших — мирные жители.', 'Die meisten Opfer waren Zivilisten.')),
    V('en:w7:surrender', 'surrender', ['surrenders', 'surrendered', 'surrendered'], 'C1', 'сдаться', 'sich ergeben, kapitulieren',
      ex('The garrison refused to [[surrender]].', 'Гарнизон отказался сдаваться.', 'Die Garnison weigerte sich, sich zu ergeben.')),
    V('en:w7:retreat', 'retreat', ['retreats', 'retreated', 'retreated'], 'C1', 'отступать; уединяться', 'sich zurückziehen',
      ex('The soldiers were forced to [[retreat]].', 'Солдатам пришлось отступить.', 'Die Soldaten mussten sich zurückziehen.')),
    N('en:w7:ambush', 'ambush', 'ambushes', 'C1', 'засада', 'der Hinterhalt',
      ex('The convoy drove into an [[ambush]].', 'Колонна попала в засаду.', 'Der Konvoi geriet in einen Hinterhalt.')),
    N('en:w7:air-strike', 'air strike', 'air strikes', 'C1', 'авиаудар', 'der Luftangriff',
      ex('An [[air strike]] hit the bridge last night.', 'Прошлой ночью по мосту нанесли авиаудар.', 'Letzte Nacht traf ein Luftangriff die Brücke.')),
    N('en:w7:missile', 'missile', 'missiles', 'B2', 'ракета', 'die Rakete',
      ex('The [[missile]] missed its target by miles.', 'Ракета пролетела далеко мимо цели.', 'Die Rakete flog meilenweit am Ziel vorbei.')),
    V('en:w7:evacuate', 'evacuate', ['evacuates', 'evacuated', 'evacuated'], 'C1', 'эвакуировать', 'evakuieren',
      ex('The whole village had to be [[evacuated]].', 'Пришлось эвакуировать всю деревню.', 'Das ganze Dorf musste evakuiert werden.')),
    N('en:w7:war-crime', 'war crime', 'war crimes', 'C1', 'военное преступление', 'das Kriegsverbrechen',
      ex('He was found guilty of [[war crimes]].', 'Его признали виновным в военных преступлениях.', 'Er wurde wegen Kriegsverbrechen verurteilt.')),
    N('en:w7:prisoner-of-war', 'prisoner of war', 'prisoners of war', 'C1', 'военнопленный', 'der Kriegsgefangene',
      ex('My great-grandfather was a [[prisoner of war]] in Kent.', 'Мой прадед был военнопленным в Кенте.', 'Mein Urgroßvater war Kriegsgefangener in Kent.')),
    N('en:w7:ambassador', 'ambassador', 'ambassadors', 'B2', 'посол', 'der Botschafter',
      ex('The [[ambassador]] was recalled in protest.', 'Посла отозвали в знак протеста.', 'Aus Protest wurde der Botschafter zurückgerufen.')),
    N('en:w7:envoy', 'envoy', 'envoys', 'C1', 'посланник', 'der Gesandte, der Sondergesandte',
      ex('The UN sent a special [[envoy]] to the region.', 'ООН направила в регион специального посланника.', 'Die UNO schickte einen Sondergesandten in die Region.')),
    N('en:w7:mediator', 'mediator', 'mediators', 'C1', 'посредник', 'der Vermittler',
      ex('Norway acted as [[mediator]] between the two sides.', 'Норвегия выступила посредником между двумя сторонами.', 'Norwegen trat als Vermittler zwischen beiden Seiten auf.')),
    N('en:w7:negotiating-table', 'negotiating table', 'negotiating tables', 'C1', 'стол переговоров', 'der Verhandlungstisch',
      ex('Only pressure brought them back to the [[negotiating table]].', 'Лишь давление вернуло их за стол переговоров.', 'Erst Druck brachte sie an den Verhandlungstisch zurück.')),
    N('en:w7:disarmament', 'disarmament', '', 'C1', 'разоружение', 'die Abrüstung',
      ex('The talks on nuclear [[disarmament]] have stalled.', 'Переговоры о ядерном разоружении зашли в тупик.', 'Die Gespräche über atomare Abrüstung sind festgefahren.')),
    N('en:w7:peacekeeper', 'peacekeeper', 'peacekeepers', 'C1', 'миротворец', 'der Friedenssoldat, der Blauhelmsoldat',
      ex('UN [[peacekeepers]] patrol the buffer zone.', 'Буферную зону патрулируют миротворцы ООН.', 'Blauhelmsoldaten der UNO überwachen die Pufferzone.')),
    N('en:w7:veteran', 'veteran', 'veterans', 'C1', 'ветеран', 'der Veteran',
      ex('Fewer and fewer [[veterans]] come to the ceremony each year.', 'С каждым годом на церемонию приходит всё меньше ветеранов.', 'Jedes Jahr kommen weniger Veteranen zur Gedenkfeier.')),
    N('en:w7:intelligence', 'intelligence', '', 'C1', 'разведданные, разведка; ум', 'die Geheimdienstinformationen; die Intelligenz',
      ex('The attack was based on false [[intelligence]].', 'Нападение основывалось на ложных разведданных.', 'Der Angriff beruhte auf falschen Geheimdienstinformationen.')),
    N('en:w7:spy', 'spy', 'spies', 'B2', 'шпион', 'der Spion',
      ex('For years nobody suspected she was a [[spy]].', 'Годами никто не подозревал, что она шпионка.', 'Jahrelang ahnte niemand, dass sie eine Spionin war.')),
    V('en:w7:escalate', 'escalate', ['escalates', 'escalated', 'escalated'], 'C1', 'обостряться, перерастать', 'eskalieren',
      ex('A small dispute quickly [[escalated]] into open war.', 'Мелкий спор быстро перерос в открытую войну.', 'Ein kleiner Streit eskalierte schnell zum offenen Krieg.'))
  ]});

  // Existing cards join these topics (same id, same progress).
  GT.addMember('en:w6:stamina', 'words', 'b2_sport');
  GT.addMember('en:d23:referee', 'words', 'b2_sport');
  GT.addMember('en:w2:qualify', 'words', 'b2_sport');
  GT.addMember('en:d23:peel', 'words', 'b2_cooking');
  GT.addMember('en:d23:chop', 'words', 'b2_cooking');
  GT.addMember('en:d23:stir', 'words', 'b2_cooking');
  GT.addMember('en:w6:savoury', 'words', 'b2_cooking');
  GT.addMember('en:w6:bland', 'words', 'b2_cooking');
  GT.addMember('en:d23:sew', 'words', 'b2_fashion');
  GT.addMember('en:d23:roundabout', 'words', 'b2_traffic');
  GT.addMember('en:m4:junction', 'words', 'b2_traffic');
  GT.addMember('en:d23:motorway', 'words', 'b2_traffic');
  GT.addMember('en:d23:pavement', 'words', 'b2_traffic');
  GT.addMember('en:d23:pedestrian', 'words', 'b2_traffic');
  GT.addMember('en:d23:overtake', 'words', 'b2_traffic');
  GT.addMember('en:m4:number-plate', 'words', 'b2_traffic');
  GT.addMember('en:d23:speed-limit', 'words', 'b2_traffic');
  GT.addMember('en:d23:driving-licence', 'words', 'b2_traffic');
  GT.addMember('en:d23:lorry', 'words', 'b2_traffic');
  GT.addMember('en:d23:petrol-station', 'words', 'b2_traffic');
  GT.addMember('en:d23:upbringing', 'words', 'c1_family');
  GT.addMember('en:w6:next-of-kin', 'words', 'c1_family');
  GT.addMember('en:d23:in-laws', 'words', 'c1_family');
  GT.addMember('en:w5:strict', 'words', 'c1_family');
  GT.addMember('en:w6:lenient', 'words', 'c1_family');
  GT.addMember('en-b2r-estranged', 'words', 'c1_family');
  GT.addMember('en:w6:repent', 'words', 'c1_religion');
  GT.addMember('en:w5:ceasefire', 'words', 'c1_war');
  GT.addMember('en:w6:treaty', 'words', 'c1_war');
  GT.addMember('en:w6:invade', 'words', 'c1_war');
  GT.addMember('en:w6:siege', 'words', 'c1_war');
  GT.addMember('en:m4:embassy', 'words', 'c1_war');
  GT.addMember('en:w6:deterrent', 'words', 'c1_war');
  GT.addMember('en:w5:stalemate', 'words', 'c1_war');
})();
