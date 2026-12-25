/* English B2 everyday topics: pets, music and photography. Every new card has two examples and three collocations.
 * Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function col(list) { return list.map(function (c) { return { t: c[0], ru: c[1], de: c[2] }; }); }
  function X(o, level, ru, de, examples, colloc) {
    o.level = level; o.ru = ru; o.de = de; o.examples = examples; o.colloc = col(colloc);
    return o;
  }
  function N(id, t, plural, level, ru, de, examples, colloc) {
    var o = { id: id, pos: 'noun', t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, de, examples, colloc);
  }
  function V(id, t, forms, level, ru, de, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, de, examples, colloc);
  }
  function W(id, pos, t, level, ru, de, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, de, examples, colloc); }
  /** New Words topic: placed before the core-words topics, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.findIndex(function (x) { return /^b2_core_/.test(x.id); });
    if (at < 0) at = list.length;
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b2_pets', name: 'Pets & Animals', level: 'b2', desc: 'Living with animals, from the lead to the vet: puppy, vet, bark, house-trained, neuter.', scenario: { ru: 'я хочу взять собаку из приюта. Ты там работаешь, расспрашиваешь о моей жизни и рассказываешь о собаке.', de: 'Ich möchte einen Hund aus dem Tierheim aufnehmen. Du arbeitest dort, fragst mich nach meinem Alltag und erzählst mir von dem Hund.' } });
  GT.register({ tab: 'words', topic: 'b2_pets', items: [
    N('en:w10:pet', 'pet', 'pets', 'B1', 'домашнее животное, питомец', 'das Haustier', [
      ex('Are [[pets]] allowed in the flat?', 'В квартире можно держать животных?', 'Sind in der Wohnung Haustiere erlaubt?'),
      ex('A goldfish is the only [[pet]] that has never woken me up.', 'Золотая рыбка — единственный питомец, который ни разу меня не разбудил.', 'Ein Goldfisch ist das einzige Haustier, das mich nie geweckt hat.')
    ], [['keep a pet', 'держать домашнее животное', 'ein Haustier halten'], ['pet food', 'корм для животных', 'das Tierfutter'], ['an exotic pet', 'экзотический питомец', 'ein exotisches Haustier']]),
    N('en:w10:vet', 'vet', 'vets', 'B1', 'ветеринар', 'der Tierarzt, die Tierärztin', [
      ex('The cat hides as soon as I say the word “[[vet]]”.', 'Кошка прячется, стоит мне произнести слово «ветеринар».', 'Die Katze versteckt sich, sobald ich das Wort „Tierarzt“ sage.'),
      ex('Our [[vet]] charges more than my dentist.', 'Наш ветеринар берёт больше, чем мой стоматолог.', 'Unser Tierarzt ist teurer als mein Zahnarzt.')
    ], [['take the dog to the vet', 'отвезти собаку к ветеринару', 'mit dem Hund zum Tierarzt gehen'], ['a vet’s bill', 'счёт от ветеринара', 'eine Tierarztrechnung'], ['call the vet', 'вызвать ветеринара', 'den Tierarzt rufen']]),
    N('en:w10:puppy', 'puppy', 'puppies', 'B1', 'щенок', 'der Welpe', [
      ex('The [[puppy]] slept in my shoe on his first night.', 'В первую ночь щенок спал в моём ботинке.', 'Der Welpe schlief in der ersten Nacht in meinem Schuh.'),
      ex('[[Puppies]] need to go out every two hours.', 'Щенков нужно выводить каждые два часа.', 'Welpen müssen alle zwei Stunden raus.')
    ], [['train a puppy', 'воспитывать щенка', 'einen Welpen erziehen'], ['a litter of puppies', 'помёт щенков', 'ein Wurf Welpen'], ['puppy love', 'детская влюблённость', 'eine Jugendschwärmerei']]),
    N('en:w10:kitten', 'kitten', 'kittens', 'B1', 'котёнок', 'das Kätzchen', [
      ex('The [[kitten]] climbed the curtain and didn’t know how to get down.', 'Котёнок забрался на штору и не знал, как слезть.', 'Das Kätzchen kletterte den Vorhang hoch und wusste nicht, wie es wieder runterkommt.'),
      ex('We’ve found homes for all six [[kittens]].', 'Мы пристроили всех шестерых котят.', 'Wir haben für alle sechs Kätzchen ein Zuhause gefunden.')
    ], [['a playful kitten', 'игривый котёнок', 'ein verspieltes Kätzchen'], ['a litter of kittens', 'помёт котят', 'ein Wurf Kätzchen'], ['a stray kitten', 'бездомный котёнок', 'ein streunendes Kätzchen']]),
    N('en:w10:breed', 'breed', 'breeds', 'B2', 'порода', 'die Rasse', [
      ex('What [[breed]] is your dog?', 'Какой породы ваша собака?', 'Welche Rasse ist Ihr Hund?'),
      ex('This [[breed]] is known for being stubborn.', 'Эта порода известна своим упрямством.', 'Diese Rasse ist für ihre Sturheit bekannt.')
    ], [['a rare breed', 'редкая порода', 'eine seltene Rasse'], ['a large breed', 'крупная порода', 'eine große Rasse'], ['a dying breed', 'вымирающий вид (о людях)', 'eine aussterbende Art']]),
    N('en:w10:breeder', 'breeder', 'breeders', 'B2', 'заводчик', 'der Züchter', [
      ex('A good [[breeder]] will ask you more questions than you ask them.', 'Хороший заводчик задаст вам больше вопросов, чем вы ему.', 'Ein guter Züchter stellt Ihnen mehr Fragen als Sie ihm.'),
      ex('We visited the [[breeder]] twice before choosing a puppy.', 'Мы дважды ездили к заводчику, прежде чем выбрать щенка.', 'Wir waren zweimal beim Züchter, bevor wir einen Welpen aussuchten.')
    ], [['a dog breeder', 'заводчик собак', 'ein Hundezüchter'], ['a responsible breeder', 'ответственный заводчик', 'ein verantwortungsvoller Züchter'], ['buy from a breeder', 'купить у заводчика', 'beim Züchter kaufen']]),
    N('en:w10:lead', 'lead', 'leads', 'B2', 'поводок; провод', 'die Leine; das Kabel', [
      ex('Please keep your dog on a [[lead]] near the sheep.', 'Рядом с овцами, пожалуйста, держите собаку на поводке.', 'Bitte führen Sie Ihren Hund in der Nähe der Schafe an der Leine.'),
      ex('She clipped the [[lead]] onto his collar and off they went.', 'Она пристегнула поводок к ошейнику, и они отправились.', 'Sie machte die Leine am Halsband fest, und los ging’s.')
    ], [['on a lead', 'на поводке', 'an der Leine'], ['let a dog off the lead', 'спустить собаку с поводка', 'einen Hund von der Leine lassen'], ['pull on the lead', 'тянуть поводок', 'an der Leine ziehen']]),
    N('en:w10:muzzle', 'muzzle', 'muzzles', 'B2', 'намордник; морда', 'der Maulkorb; die Schnauze, das Maul', [
      ex('He wears a [[muzzle]] on the bus, although he’s never bitten anyone.', 'В автобусе он в наморднике, хотя никого ни разу не укусил.', 'Im Bus trägt er einen Maulkorb, obwohl er noch nie jemanden gebissen hat.'),
      ex('The horse pushed its soft [[muzzle]] into my hand.', 'Лошадь ткнулась мягкой мордой мне в ладонь.', 'Das Pferd drückte mir sein weiches Maul in die Hand.')
    ], [['wear a muzzle', 'носить намордник', 'einen Maulkorb tragen'], ['put a muzzle on a dog', 'надеть на собаку намордник', 'einem Hund einen Maulkorb anlegen'], ['a grey muzzle', 'седая морда', 'eine graue Schnauze']]),
    N('en:w10:cage', 'cage', 'cages', 'B2', 'клетка', 'der Käfig', [
      ex('The parrot has learned to open its own [[cage]].', 'Попугай научился сам открывать свою клетку.', 'Der Papagei hat gelernt, seinen Käfig selbst zu öffnen.'),
      ex('I clean the hamster’s [[cage]] every Sunday.', 'Каждое воскресенье я чищу клетку хомяка.', 'Jeden Sonntag mache ich den Käfig des Hamsters sauber.')
    ], [['keep in a cage', 'держать в клетке', 'im Käfig halten'], ['clean out the cage', 'вычистить клетку', 'den Käfig sauber machen'], ['rattle somebody’s cage', 'выводить кого-либо из себя', 'jemanden auf die Palme bringen']]),
    N('en:w10:kennel', 'kennel', 'kennels', 'B2', 'собачья будка; (мн.) собачья гостиница', 'die Hundehütte; (Pl.) die Hundepension', [
      ex('The dog has a lovely [[kennel]] and sleeps on our bed.', 'У собаки чудесная будка, а спит она на нашей кровати.', 'Der Hund hat eine schöne Hütte und schläft in unserem Bett.'),
      ex('We put him in [[kennels]] when we go abroad.', 'Когда мы уезжаем за границу, мы отдаём его в собачью гостиницу.', 'Wenn wir ins Ausland fahren, geben wir ihn in eine Hundepension.')
    ], [['a dog in a kennel', 'собака в будке', 'ein Hund in der Hütte'], ['put a dog in kennels', 'отдать собаку в гостиницу для животных', 'einen Hund in die Pension geben'], ['build a kennel', 'построить будку', 'eine Hundehütte bauen']]),
    N('en:w10:litter-tray', 'litter tray', 'litter trays', 'B2', 'кошачий туалет, лоток', 'das Katzenklo', [
      ex('Whoever wanted the cat cleans the [[litter tray]].', 'Кто хотел кошку, тот и убирает лоток.', 'Wer die Katze wollte, macht auch das Katzenklo sauber.'),
      ex('She refuses to use the [[litter tray]] if it’s been moved.', 'Если лоток переставить, она отказывается им пользоваться.', 'Sie geht nicht aufs Katzenklo, wenn es woanders steht.')
    ], [['clean the litter tray', 'чистить лоток', 'das Katzenklo sauber machen'], ['change the litter tray', 'сменить наполнитель в лотке', 'das Katzenklo frisch machen'], ['use the litter tray', 'ходить в лоток', 'aufs Katzenklo gehen']]),
    N('en:w10:rescue-dog', 'rescue dog', 'rescue dogs', 'B2', 'собака из приюта', 'der Hund aus dem Tierheim', [
      ex('Our [[rescue dog]] was scared of umbrellas for a year.', 'Наша собака из приюта целый год боялась зонтов.', 'Unser Hund aus dem Tierheim hatte ein Jahr lang Angst vor Regenschirmen.'),
      ex('With a [[rescue dog]] you need patience, not pity.', 'С собакой из приюта нужно терпение, а не жалость.', 'Bei einem Hund aus dem Tierheim braucht man Geduld, kein Mitleid.')
    ], [['adopt a rescue dog', 'взять собаку из приюта', 'einen Hund aus dem Tierheim aufnehmen'], ['a nervous rescue dog', 'пугливая собака из приюта', 'ein ängstlicher Tierheimhund'], ['a home for a rescue dog', 'дом для собаки из приюта', 'ein Zuhause für einen Hund aus dem Tierheim']]),
    V('en:w10:rehome', 'rehome', ['rehomes', 'rehomed', 'rehomed'], 'B2', 'пристроить (животное) в новые руки', 'ein neues Zuhause finden für, vermitteln', [
      ex('They [[rehome]] about two hundred cats a year.', 'Они пристраивают около двухсот кошек в год.', 'Sie vermitteln etwa zweihundert Katzen im Jahr.'),
      ex('When Grandad went into care, his dog had to be [[rehomed]].', 'Когда дедушка переехал в дом престарелых, его собаку пришлось пристраивать.', 'Als Opa ins Heim kam, musste für seinen Hund ein neues Zuhause gefunden werden.')
    ], [['rehome a dog', 'пристроить собаку', 'ein neues Zuhause für einen Hund finden'], ['successfully rehomed', 'успешно пристроенный', 'erfolgreich vermittelt'], ['rehome abandoned animals', 'пристраивать брошенных животных', 'ausgesetzte Tiere vermitteln']]),
    V('en:w10:neuter', 'neuter', ['neuters', 'neutered', 'neutered'], 'B2', 'кастрировать, стерилизовать', 'kastrieren', [
      ex('The shelter [[neuters]] every cat before it’s adopted.', 'В приюте каждую кошку стерилизуют, прежде чем отдать.', 'Das Tierheim kastriert jede Katze, bevor sie vermittelt wird.'),
      ex('Has he been [[neutered]] yet?', 'Его уже кастрировали?', 'Ist er schon kastriert?')
    ], [['neuter a cat', 'стерилизовать кошку', 'eine Katze kastrieren'], ['vaccinated and neutered', 'привит и кастрирован', 'geimpft und kastriert'], ['have a dog neutered', 'кастрировать собаку (у ветеринара)', 'einen Hund kastrieren lassen']]),
    V('en:w10:microchip', 'microchip', ['microchips', 'microchipped', 'microchipped'], 'B2', 'чипировать', 'chippen', [
      ex('In Britain all dogs must be [[microchipped]].', 'В Великобритании все собаки должны быть чипированы.', 'In Großbritannien müssen alle Hunde gechippt sein.'),
      ex('The vet can [[microchip]] her in a minute.', 'Ветеринар чипирует её за минуту.', 'Der Tierarzt kann sie in einer Minute chippen.')
    ], [['microchip a pet', 'чипировать питомца', 'ein Haustier chippen lassen'], ['a microchipped dog', 'чипированная собака', 'ein gechippter Hund'], ['vaccinated and microchipped', 'привит и чипирован', 'geimpft und gechippt']]),
    V('en:w10:bark', 'bark', ['barks', 'barked', 'barked'], 'B1', 'лаять', 'bellen', [
      ex('He only [[barks]] at people in uniform.', 'Он лает только на людей в форме.', 'Er bellt nur Leute in Uniform an.'),
      ex('The dog next door [[barked]] all night.', 'Соседская собака лаяла всю ночь.', 'Der Hund nebenan hat die ganze Nacht gebellt.')
    ], [['bark at a stranger', 'лаять на незнакомца', 'einen Fremden anbellen'], ['bark loudly', 'громко лаять', 'laut bellen'], ['bark up the wrong tree', 'идти по ложному следу', 'auf dem Holzweg sein']]),
    V('en:w10:bite', 'bite', ['bites', 'bit', 'bitten'], 'B1', 'кусать', 'beißen', [
      ex('Does your dog [[bite]]?', 'Ваша собака кусается?', 'Beißt Ihr Hund?'),
      ex('I was [[bitten]] by a hamster on my first day at work.', 'В первый же рабочий день меня укусил хомяк.', 'An meinem ersten Arbeitstag wurde ich von einem Hamster gebissen.')
    ], [['bite one’s nails', 'грызть ногти', 'an den Nägeln kauen'], ['bite one’s tongue', 'прикусить язык', 'sich auf die Zunge beißen'], ['bite into an apple', 'надкусить яблоко', 'in einen Apfel beißen']]),
    V('en:w10:scratch', 'scratch', ['scratches', 'scratched', 'scratched'], 'B2', 'царапать, чесать', 'kratzen', [
      ex('The cat [[scratched]] the sofa the day it was delivered.', 'Кошка исцарапала диван в день доставки.', 'Die Katze hat das Sofa am Tag der Lieferung zerkratzt.'),
      ex('Don’t [[scratch]] that bite or it’ll get worse.', 'Не чеши укус, а то будет хуже.', 'Kratz nicht an dem Stich, sonst wird es schlimmer.')
    ], [['scratch one’s head', 'почесать голову', 'sich am Kopf kratzen'], ['scratch at the door', 'скрестись в дверь', 'an der Tür kratzen'], ['scratch the surface', 'затронуть лишь поверхность', 'an der Oberfläche kratzen']]),
    V('en:w10:purr', 'purr', ['purrs', 'purred', 'purred'], 'B2', 'мурлыкать', 'schnurren', [
      ex('She only [[purrs]] when nobody is watching.', 'Она мурлычет, только когда никто не смотрит.', 'Sie schnurrt nur, wenn niemand hinsieht.'),
      ex('The cat lay on my laptop and [[purred]].', 'Кошка лежала на моём ноутбуке и мурлыкала.', 'Die Katze lag auf meinem Laptop und schnurrte.')
    ], [['purr loudly', 'громко мурлыкать', 'laut schnurren'], ['purr with pleasure', 'мурлыкать от удовольствия', 'vor Wohlbehagen schnurren'], ['the engine purrs', 'мотор ровно гудит', 'der Motor schnurrt']]),
    V('en:w10:growl', 'growl', ['growls', 'growled', 'growled'], 'B2', 'рычать', 'knurren', [
      ex('If he [[growls]], put the bone down slowly.', 'Если он зарычит, медленно положи кость.', 'Wenn er knurrt, leg den Knochen langsam hin.'),
      ex('“Not before my coffee,” he [[growled]].', '«Не раньше, чем я выпью кофе», — прорычал он.', '„Nicht vor meinem Kaffee“, knurrte er.')
    ], [['growl at the postman', 'рычать на почтальона', 'den Briefträger anknurren'], ['growl softly', 'тихо рычать', 'leise knurren'], ['growl an answer', 'прорычать ответ', 'eine Antwort knurren']]),
    V('en:w10:howl', 'howl', ['howls', 'howled', 'howled'], 'B2', 'выть', 'heulen', [
      ex('The dog [[howls]] every time I play the violin.', 'Собака воет каждый раз, когда я играю на скрипке.', 'Der Hund heult jedes Mal, wenn ich Geige spiele.'),
      ex('The wind [[howled]] around the house all night.', 'Всю ночь вокруг дома выл ветер.', 'Der Wind heulte die ganze Nacht ums Haus.')
    ], [['howl at the moon', 'выть на луну', 'den Mond anheulen'], ['howl with laughter', 'хохотать до слёз', 'vor Lachen brüllen'], ['the wind howls', 'ветер воет', 'der Wind heult']]),
    V('en:w10:wag', 'wag', ['wags', 'wagged', 'wagged'], 'B2', 'вилять (хвостом)', 'wedeln', [
      ex('He [[wags]] his tail at everyone, even at burglars.', 'Он виляет хвостом всем, даже грабителям.', 'Er wedelt bei jedem mit dem Schwanz, sogar bei Einbrechern.'),
      ex('The dog’s tail [[wagged]] so hard that it knocked over a glass.', 'Собака так махала хвостом, что опрокинула стакан.', 'Der Hund wedelte so stark mit dem Schwanz, dass ein Glas umfiel.')
    ], [['wag its tail', 'вилять хвостом', 'mit dem Schwanz wedeln'], ['wag a finger at somebody', 'грозить кому-либо пальцем', 'jemandem mit dem Finger drohen'], ['wag furiously', 'бешено вилять', 'heftig wedeln']]),
    V('en:w10:groom', 'groom', ['grooms', 'groomed', 'groomed'], 'B2', 'ухаживать за шерстью, вычёсывать', 'das Fell pflegen, striegeln', [
      ex('A long-haired cat has to be [[groomed]] every day.', 'Длинношёрстную кошку нужно вычёсывать каждый день.', 'Eine Langhaarkatze muss man jeden Tag bürsten.'),
      ex('The monkeys were [[grooming]] each other in the sun.', 'Обезьяны вычёсывали друг друга на солнышке.', 'Die Affen pflegten sich in der Sonne gegenseitig das Fell.')
    ], [['groom a horse', 'чистить лошадь', 'ein Pferd striegeln'], ['groom itself', 'вылизываться', 'sich putzen'], ['well groomed', 'ухоженный', 'gepflegt']]),
    V('en:w10:moult', 'moult', ['moults', 'moulted', 'moulted'], 'B2', 'линять', 'haaren, sich mausern', [
      ex('In spring he [[moults]] so much that I could knit a second dog.', 'Весной он так линяет, что я мог бы связать вторую собаку.', 'Im Frühling haart er so stark, dass ich einen zweiten Hund stricken könnte.'),
      ex('The parrot isn’t ill, it’s just [[moulting]].', 'Попугай не болен, он просто линяет.', 'Der Papagei ist nicht krank, er mausert sich nur.')
    ], [['start to moult', 'начать линять', 'anfangen zu haaren'], ['moult in spring', 'линять весной', 'im Frühling haaren'], ['moult all over the sofa', 'усыпать шерстью весь диван', 'das ganze Sofa vollhaaren']]),
    V('en:w10:sting', 'sting', ['stings', 'stung', 'stung'], 'B2', 'жалить; жечь, щипать', 'stechen; brennen', [
      ex('A bee only [[stings]] if it feels threatened.', 'Пчела жалит, только если чувствует угрозу.', 'Eine Biene sticht nur, wenn sie sich bedroht fühlt.'),
      ex('This might [[sting]] a little.', 'Может немного щипать.', 'Das könnte ein bisschen brennen.')
    ], [['get stung by a wasp', 'быть ужаленным осой', 'von einer Wespe gestochen werden'], ['sting like mad', 'жечь как огнём', 'wie verrückt brennen'], ['my eyes sting', 'у меня щиплет глаза', 'mir brennen die Augen']]),
    N('en:w10:tail', 'tail', 'tails', 'B1', 'хвост', 'der Schwanz', [
      ex('The kitten was chasing its own [[tail]].', 'Котёнок гонялся за собственным хвостом.', 'Das Kätzchen jagte seinen eigenen Schwanz.'),
      ex('You’re standing on the cat’s [[tail]]!', 'Ты стоишь у кошки на хвосте!', 'Du stehst der Katze auf dem Schwanz!')
    ], [['a bushy tail', 'пушистый хвост', 'ein buschiger Schwanz'], ['heads or tails', 'орёл или решка', 'Kopf oder Zahl'], ['chase one’s tail', 'ходить по кругу впустую', 'sich im Kreis drehen']]),
    N('en:w10:whiskers', 'whiskers', 'whiskers', 'B2', 'усы (животного)', 'die Schnurrhaare', [
      ex('A cat uses its [[whiskers]] to feel its way in the dark.', 'С помощью усов кошка находит дорогу в темноте.', 'Mit den Schnurrhaaren findet sich eine Katze im Dunkeln zurecht.'),
      ex('There was cream on his [[whiskers]] and the jug was empty.', 'Усы у него были в сливках, а кувшин пуст.', 'Er hatte Sahne an den Schnurrhaaren, und das Kännchen war leer.')
    ], [['long whiskers', 'длинные усы', 'lange Schnurrhaare'], ['twitch its whiskers', 'шевелить усами', 'mit den Schnurrhaaren zucken'], ['the cat’s whiskers', 'нечто потрясающее (разг.)', 'das Allergrößte']]),
    N('en:w10:feather', 'feather', 'feathers', 'B2', 'перо', 'die Feder', [
      ex('There were [[feathers]] all over the kitchen, and the cat looked innocent.', 'По всей кухне были перья, а кошка смотрела невинно.', 'In der ganzen Küche lagen Federn, und die Katze guckte unschuldig.'),
      ex('The suitcase was as light as a [[feather]].', 'Чемодан был лёгкий как пёрышко.', 'Der Koffer war federleicht.')
    ], [['a feather pillow', 'перьевая подушка', 'ein Federkissen'], ['birds of a feather', 'одного поля ягоды', 'vom gleichen Schlag'], ['ruffle somebody’s feathers', 'задеть кого-либо', 'jemanden verärgern']]),
    N('en:w10:wing', 'wing', 'wings', 'B1', 'крыло', 'der Flügel', [
      ex('The pigeon had a broken [[wing]].', 'У голубя было сломано крыло.', 'Die Taube hatte einen gebrochenen Flügel.'),
      ex('Our office is in the west [[wing]] of the building.', 'Наш офис в западном крыле здания.', 'Unser Büro ist im Westflügel des Gebäudes.')
    ], [['spread its wings', 'расправить крылья', 'die Flügel ausbreiten'], ['take somebody under one’s wing', 'взять кого-либо под крыло', 'jemanden unter seine Fittiche nehmen'], ['flap its wings', 'хлопать крыльями', 'mit den Flügeln schlagen']]),
    N('en:w10:hoof', 'hoof', 'hooves', 'B2', 'копыто', 'der Huf', [
      ex('You could hear the [[hooves]] on the cobbles long before you saw the horse.', 'Стук копыт по мостовой слышался задолго до того, как показалась лошадь.', 'Man hörte die Hufe auf dem Pflaster, lange bevor man das Pferd sah.'),
      ex('The pony has a stone in its [[hoof]].', 'У пони камешек в копыте.', 'Das Pony hat einen Stein im Huf.')
    ], [['the sound of hooves', 'стук копыт', 'das Hufgeklapper'], ['clean the hooves', 'чистить копыта', 'die Hufe auskratzen'], ['a cracked hoof', 'треснувшее копыто', 'ein rissiger Huf']]),
    N('en:w10:rabbit', 'rabbit', 'rabbits', 'B1', 'кролик', 'das Kaninchen', [
      ex('The [[rabbit]] ate the cable of my new lamp.', 'Кролик перегрыз провод моей новой лампы.', 'Das Kaninchen hat das Kabel meiner neuen Lampe durchgebissen.'),
      ex('You shouldn’t keep a [[rabbit]] on its own.', 'Кролика не стоит держать в одиночку.', 'Man sollte ein Kaninchen nicht allein halten.')
    ], [['a pet rabbit', 'домашний кролик', 'ein Hauskaninchen'], ['a rabbit hutch', 'клетка для кроликов', 'ein Kaninchenstall'], ['breed like rabbits', 'плодиться как кролики', 'sich vermehren wie die Karnickel']]),
    N('en:w10:tortoise', 'tortoise', 'tortoises', 'B2', 'черепаха (сухопутная)', 'die (Land-)Schildkröte', [
      ex('The [[tortoise]] escaped, and it still took us two days to find it.', 'Черепаха сбежала, и мы всё равно искали её два дня.', 'Die Schildkröte ist ausgebrochen, und wir haben trotzdem zwei Tage gesucht.'),
      ex('A [[tortoise]] may well live longer than you.', 'Черепаха вполне может прожить дольше вас.', 'Eine Schildkröte lebt womöglich länger als Sie.')
    ], [['a giant tortoise', 'гигантская черепаха', 'eine Riesenschildkröte'], ['the tortoise’s shell', 'панцирь черепахи', 'der Panzer der Schildkröte'], ['the hare and the tortoise', 'заяц и черепаха', 'der Hase und die Schildkröte']]),
    N('en:w10:parrot', 'parrot', 'parrots', 'B2', 'попугай', 'der Papagei', [
      ex('The [[parrot]] says “Not now” in my father’s voice.', 'Попугай говорит «Не сейчас» голосом моего отца.', 'Der Papagei sagt „Jetzt nicht“ mit der Stimme meines Vaters.'),
      ex('[[Parrots]] get bored if nobody talks to them.', 'Попугаям скучно, если с ними никто не разговаривает.', 'Papageien langweilen sich, wenn niemand mit ihnen spricht.')
    ], [['a talking parrot', 'говорящий попугай', 'ein sprechender Papagei'], ['repeat like a parrot', 'повторять как попугай', 'wie ein Papagei nachplappern'], ['teach a parrot to speak', 'научить попугая говорить', 'einem Papagei das Sprechen beibringen']]),
    N('en:w10:budgie', 'budgie', 'budgies', 'B2', 'волнистый попугайчик', 'der Wellensittich', [
      ex('Our [[budgie]] fell in love with the mirror.', 'Наш волнистый попугайчик влюбился в зеркало.', 'Unser Wellensittich hat sich in den Spiegel verliebt.'),
      ex('A single [[budgie]] is a lonely [[budgie]].', 'Один попугайчик — это одинокий попугайчик.', 'Ein einzelner Wellensittich ist ein einsamer Wellensittich.')
    ], [['keep budgies', 'держать волнистых попугайчиков', 'Wellensittiche halten'], ['a pair of budgies', 'пара волнистых попугайчиков', 'ein Paar Wellensittiche'], ['let the budgie out', 'выпустить попугайчика полетать', 'den Wellensittich fliegen lassen']]),
    N('en:w10:donkey', 'donkey', 'donkeys', 'B2', 'осёл', 'der Esel', [
      ex('The [[donkey]] carried the bags and I carried the water.', 'Осёл нёс сумки, а я нёс воду.', 'Der Esel trug die Taschen und ich das Wasser.'),
      ex('I haven’t seen him for [[donkey]]’s years.', 'Я не видел его сто лет.', 'Ich habe ihn seit Ewigkeiten nicht gesehen.')
    ], [['as stubborn as a donkey', 'упрямый как осёл', 'stur wie ein Esel'], ['do the donkey work', 'делать чёрную работу', 'die Drecksarbeit machen'], ['a donkey ride', 'катание на осле', 'ein Eselritt']]),
    N('en:w10:goose', 'goose', 'geese', 'B2', 'гусь', 'die Gans', [
      ex('The [[geese]] chased the postman back to his van.', 'Гуси загнали почтальона обратно в фургон.', 'Die Gänse jagten den Postboten zurück zu seinem Auto.'),
      ex('One [[goose]] always keeps watch while the others eat.', 'Один гусь всегда сторожит, пока остальные едят.', 'Eine Gans hält immer Wache, während die anderen fressen.')
    ], [['a wild goose chase', 'бессмысленная погоня', 'ein sinnloses Unterfangen'], ['a flock of geese', 'стая гусей', 'eine Schar Gänse'], ['roast goose', 'жареный гусь', 'der Gänsebraten']]),
    N('en:w10:pigeon', 'pigeon', 'pigeons', 'B2', 'голубь', 'die Taube', [
      ex('A [[pigeon]] landed on the table and stole a chip.', 'Голубь сел на стол и украл картошку фри.', 'Eine Taube landete auf dem Tisch und klaute eine Pommes.'),
      ex('My uncle races [[pigeons]] and knows each one by name.', 'Мой дядя разводит гоночных голубей и знает каждого по имени.', 'Mein Onkel züchtet Brieftauben und kennt jede beim Namen.')
    ], [['feed the pigeons', 'кормить голубей', 'die Tauben füttern'], ['a carrier pigeon', 'почтовый голубь', 'eine Brieftaube'], ['put the cat among the pigeons', 'вызвать переполох', 'für Aufruhr sorgen']]),
    N('en:w10:bee', 'bee', 'bees', 'B1', 'пчела', 'die Biene', [
      ex('Without [[bees]] there’d be hardly any apples.', 'Без пчёл почти не было бы яблок.', 'Ohne Bienen gäbe es kaum Äpfel.'),
      ex('A [[bee]] has got into the car, so please stay calm.', 'В машину залетела пчела, так что, пожалуйста, спокойно.', 'Eine Biene ist im Auto, also bitte ruhig bleiben.')
    ], [['keep bees', 'держать пчёл', 'Bienen halten'], ['a swarm of bees', 'рой пчёл', 'ein Bienenschwarm'], ['as busy as a bee', 'трудолюбивый как пчёлка', 'bienenfleißig']]),
    N('en:w10:mosquito', 'mosquito', 'mosquitoes', 'B2', 'комар', 'die Mücke', [
      ex('One [[mosquito]] is enough to ruin a night.', 'Одного комара достаточно, чтобы испортить ночь.', 'Eine einzige Mücke reicht, um einem die Nacht zu verderben.'),
      ex('The [[mosquitoes]] always bite me and never my husband.', 'Комары всегда кусают меня и никогда мужа.', 'Die Mücken stechen immer mich und nie meinen Mann.')
    ], [['a mosquito bite', 'комариный укус', 'ein Mückenstich'], ['a mosquito net', 'москитная сетка', 'ein Moskitonetz'], ['mosquitoes carry diseases', 'комары переносят болезни', 'Mücken übertragen Krankheiten']]),
    N('en:w10:flea', 'flea', 'fleas', 'B2', 'блоха', 'der Floh', [
      ex('The cat brought [[fleas]] home, and then the guests got them.', 'Кошка принесла домой блох, а потом они перешли на гостей.', 'Die Katze brachte Flöhe mit nach Hause, und dann bekamen die Gäste sie.'),
      ex('One [[flea]] can jump a hundred times its own height.', 'Блоха может прыгнуть на высоту в сто раз больше собственного роста.', 'Ein Floh kann hundertmal so hoch springen, wie er groß ist.')
    ], [['a flea collar', 'ошейник от блох', 'ein Flohhalsband'], ['have fleas', 'иметь блох', 'Flöhe haben'], ['a flea market', 'блошиный рынок', 'ein Flohmarkt']]),
    N('en:w10:snake', 'snake', 'snakes', 'B1', 'змея', 'die Schlange', [
      ex('Most [[snakes]] are more afraid of you than you are of them.', 'Большинство змей боится вас больше, чем вы их.', 'Die meisten Schlangen haben mehr Angst vor Ihnen als Sie vor ihnen.'),
      ex('He keeps a [[snake]] and wonders why nobody visits.', 'Он держит змею и удивляется, что никто не приходит в гости.', 'Er hält eine Schlange und wundert sich, dass niemand zu Besuch kommt.')
    ], [['a venomous snake', 'ядовитая змея', 'eine giftige Schlange'], ['a snake bite', 'укус змеи', 'ein Schlangenbiss'], ['a snake sheds its skin', 'змея сбрасывает кожу', 'eine Schlange häutet sich']]),
    N('en:w10:jellyfish', 'jellyfish', 'jellyfish', 'B2', 'медуза', 'die Qualle', [
      ex('The beach was closed because of [[jellyfish]].', 'Пляж закрыли из-за медуз.', 'Der Strand war wegen Quallen gesperrt.'),
      ex('I trod on a [[jellyfish]] and screamed like a child.', 'Я наступил на медузу и завопил как ребёнок.', 'Ich bin auf eine Qualle getreten und habe geschrien wie ein Kind.')
    ], [['get stung by a jellyfish', 'обжечься о медузу', 'sich an einer Qualle verbrennen'], ['a transparent jellyfish', 'прозрачная медуза', 'eine durchsichtige Qualle'], ['jellyfish wash up on the beach', 'медуз выбрасывает на берег', 'Quallen werden an den Strand gespült']]),
    N('en:w10:livestock', 'livestock', '', 'B2', 'скот', 'das Vieh', [
      ex('Dogs must not get near the [[livestock]].', 'Собак нельзя подпускать к скоту.', 'Hunde dürfen nicht in die Nähe des Viehs.'),
      ex('The floods killed most of the farm’s [[livestock]].', 'Наводнение погубило почти весь скот на ферме.', 'Bei dem Hochwasser verendete fast das ganze Vieh des Hofes.')
    ], [['keep livestock', 'держать скот', 'Vieh halten'], ['livestock farming', 'животноводство', 'die Viehzucht'], ['a livestock market', 'скотный рынок', 'ein Viehmarkt']]),
    N('en:w10:stable', 'stable', 'stables', 'B2', 'конюшня', 'der (Pferde-)Stall', [
      ex('She’s at the [[stables]] before school every day.', 'Она каждый день до школы на конюшне.', 'Sie ist jeden Tag vor der Schule im Stall.'),
      ex('The old [[stable]] has been turned into a holiday flat.', 'Старую конюшню переделали в жильё для отпускников.', 'Der alte Stall wurde zur Ferienwohnung umgebaut.')
    ], [['muck out the stable', 'чистить конюшню', 'den Stall ausmisten'], ['a riding stable', 'школа верховой езды', 'ein Reitstall'], ['in the stable', 'в конюшне', 'im Stall']]),
    N('en:w10:barn', 'barn', 'barns', 'B2', 'амбар, сарай', 'die Scheune', [
      ex('The kittens were born in the [[barn]], behind the hay.', 'Котята родились в амбаре за сеном.', 'Die Kätzchen kamen in der Scheune hinter dem Heu zur Welt.'),
      ex('They got married in a [[barn]], in wellies.', 'Они поженились в амбаре, в резиновых сапогах.', 'Sie haben in einer Scheune geheiratet, in Gummistiefeln.')
    ], [['a converted barn', 'перестроенный амбар', 'eine umgebaute Scheune'], ['a barn owl', 'сипуха', 'eine Schleiereule'], ['store hay in the barn', 'хранить сено в амбаре', 'Heu in der Scheune lagern']]),
    N('en:w10:offspring', 'offspring', 'offspring', 'B2', 'потомство', 'der Nachwuchs, die Jungen', [
      ex('The female protects her [[offspring]] fiercely.', 'Самка яростно защищает потомство.', 'Das Weibchen verteidigt seine Jungen mit aller Kraft.'),
      ex('He came to the party with all five of his [[offspring]].', 'Он пришёл на праздник со всеми пятью отпрысками.', 'Er kam mit allen fünf Sprösslingen zur Feier.')
    ], [['produce offspring', 'давать потомство', 'Nachwuchs bekommen'], ['feed their offspring', 'кормить потомство', 'ihre Jungen füttern'], ['protect one’s offspring', 'защищать потомство', 'seine Jungen beschützen']]),
    N('en:w10:cub', 'cub', 'cubs', 'B2', 'детёныш (хищника)', 'das Junge', [
      ex('The lioness carried the [[cub]] in her mouth.', 'Львица несла детёныша в зубах.', 'Die Löwin trug das Junge im Maul.'),
      ex('Never get between a bear and her [[cubs]].', 'Никогда не вставайте между медведицей и её детёнышами.', 'Kommen Sie nie zwischen eine Bärin und ihre Jungen.')
    ], [['a lion cub', 'львёнок', 'ein Löwenjunges'], ['a bear with cubs', 'медведица с медвежатами', 'eine Bärin mit Jungen'], ['fox cubs', 'лисята', 'Fuchswelpen']]),
    N('en:w10:animal-cruelty', 'animal cruelty', '', 'B2', 'жестокое обращение с животными', 'die Tierquälerei', [
      ex('He was fined for [[animal cruelty]].', 'Его оштрафовали за жестокое обращение с животными.', 'Er musste wegen Tierquälerei eine Geldstrafe zahlen.'),
      ex('Leaving a dog in a hot car is [[animal cruelty]].', 'Оставлять собаку в раскалённой машине — жестокость.', 'Einen Hund im heißen Auto zu lassen ist Tierquälerei.')
    ], [['report animal cruelty', 'сообщить о жестоком обращении с животными', 'Tierquälerei anzeigen'], ['a case of animal cruelty', 'случай жестокого обращения с животными', 'ein Fall von Tierquälerei'], ['a campaign against animal cruelty', 'кампания против жестокого обращения с животными', 'eine Kampagne gegen Tierquälerei']]),
    W('en:w10:venomous', 'adj', 'venomous', 'B2', 'ядовитый (жалит или кусает)', 'giftig (Tier)', [
      ex('The spider looks terrible but isn’t [[venomous]].', 'Паук выглядит жутко, но он не ядовитый.', 'Die Spinne sieht schlimm aus, ist aber nicht giftig.'),
      ex('She gave him a [[venomous]] look across the table.', 'Она бросила на него через стол ядовитый взгляд.', 'Sie warf ihm über den Tisch einen giftigen Blick zu.')
    ], [['a venomous spider', 'ядовитый паук', 'eine giftige Spinne'], ['highly venomous', 'очень ядовитый', 'hochgiftig'], ['a venomous attack', 'злобный выпад', 'ein giftiger Angriff']]),
    W('en:w10:house-trained', 'adj', 'house-trained', 'B2', 'приученный к туалету', 'stubenrein', [
      ex('It took us four months to get him [[house-trained]].', 'Мы четыре месяца приучали его к туалету.', 'Wir brauchten vier Monate, bis er stubenrein war.'),
      ex('She’s two, friendly and fully [[house-trained]].', 'Ей два года, она дружелюбная и полностью приучена к туалету.', 'Sie ist zwei, freundlich und absolut stubenrein.')
    ], [['fully house-trained', 'полностью приученный к туалету', 'vollständig stubenrein'], ['not house-trained yet', 'ещё не приученный к туалету', 'noch nicht stubenrein'], ['a house-trained puppy', 'щенок, приученный к туалету', 'ein stubenreiner Welpe']]),
    W('en:w10:obedient', 'adj', 'obedient', 'B2', 'послушный', 'gehorsam', [
      ex('He’s very [[obedient]] as long as you’re holding a sausage.', 'Он очень послушный, пока у вас в руке сосиска.', 'Er ist sehr gehorsam, solange man eine Wurst in der Hand hat.'),
      ex('I was an [[obedient]] child, but I made up for it later.', 'Я был послушным ребёнком, но потом наверстал.', 'Ich war ein gehorsames Kind, habe das aber später nachgeholt.')
    ], [['an obedient dog', 'послушная собака', 'ein gehorsamer Hund'], ['perfectly obedient', 'безупречно послушный', 'vollkommen gehorsam'], ['obedient to orders', 'послушный приказам', 'den Befehlen gehorsam']]),
    W('en:w10:playful', 'adj', 'playful', 'B2', 'игривый', 'verspielt', [
      ex('Even at twelve he’s still [[playful]].', 'Даже в двенадцать лет он всё ещё игривый.', 'Selbst mit zwölf ist er noch verspielt.'),
      ex('She gave me a [[playful]] push.', 'Она шутливо толкнула меня.', 'Sie gab mir einen neckischen Schubs.')
    ], [['a playful mood', 'игривое настроение', 'eine ausgelassene Stimmung'], ['a playful tone', 'шутливый тон', 'ein scherzhafter Ton'], ['young and playful', 'молодой и игривый', 'jung und verspielt']])
  ] });

  topic({ id: 'b2_music_photo', name: 'Music & Photography', level: 'b2', desc: 'Playing, singing and taking pictures: tune, chorus, gig, lens, blurry.', scenario: { ru: 'мы собираем любительскую группу и ищем фотографа для афиши. Обсуди со мной репетиции, песни и съёмку.', de: 'Wir gründen eine Hobbyband und brauchen ein Foto für das Plakat. Besprich mit mir Proben, Lieder und das Fotoshooting.' } });
  GT.register({ tab: 'words', topic: 'b2_music_photo', items: [
    N('en:w10:violin', 'violin', 'violins', 'B1', 'скрипка', 'die Geige', [
      ex('She’s played the [[violin]] since she was four.', 'Она играет на скрипке с четырёх лет.', 'Sie spielt Geige, seit sie vier ist.'),
      ex('He left a priceless [[violin]] in a taxi.', 'Он забыл в такси бесценную скрипку.', 'Er hat eine unbezahlbare Geige im Taxi liegen lassen.')
    ], [['play the violin', 'играть на скрипке', 'Geige spielen'], ['a violin lesson', 'урок скрипки', 'eine Geigenstunde'], ['a violin concerto', 'концерт для скрипки', 'ein Violinkonzert']]),
    N('en:w10:drums', 'drums', 'drums', 'B1', 'ударные, барабаны', 'das Schlagzeug', [
      ex('Who’s that on [[drums]]?', 'А кто это на ударных?', 'Wer sitzt da am Schlagzeug?'),
      ex('My son plays the [[drums]], so our neighbours never visit.', 'Мой сын играет на барабанах, так что соседи к нам не заходят.', 'Mein Sohn spielt Schlagzeug, deshalb besuchen uns die Nachbarn nie.')
    ], [['play the drums', 'играть на ударных', 'Schlagzeug spielen'], ['on drums', 'на ударных', 'am Schlagzeug'], ['a drum kit', 'ударная установка', 'ein Schlagzeug']]),
    N('en:w10:trumpet', 'trumpet', 'trumpets', 'B2', 'труба (муз.)', 'die Trompete', [
      ex('He practises the [[trumpet]] in the garage with the door shut.', 'Он упражняется на трубе в гараже с закрытой дверью.', 'Er übt Trompete in der Garage, bei geschlossener Tür.'),
      ex('A single [[trumpet]] played at the end of the ceremony.', 'В конце церемонии прозвучала одинокая труба.', 'Am Ende der Feier spielte eine einzelne Trompete.')
    ], [['play the trumpet', 'играть на трубе', 'Trompete spielen'], ['a trumpet solo', 'соло на трубе', 'ein Trompetensolo'], ['blow one’s own trumpet', 'хвалить самого себя', 'sich selbst loben']]),
    N('en:w10:recorder', 'recorder', 'recorders', 'B2', 'блокфлейта; записывающее устройство', 'die Blockflöte; das Aufnahmegerät', [
      ex('Thirty children playing the [[recorder]] is a sound you never forget.', 'Тридцать детей с блокфлейтами — этот звук не забудешь никогда.', 'Dreißig Kinder mit Blockflöten, diesen Klang vergisst man nie.'),
      ex('The journalist put a small [[recorder]] on the table.', 'Журналист положил на стол маленький диктофон.', 'Der Journalist legte ein kleines Aufnahmegerät auf den Tisch.')
    ], [['play the recorder', 'играть на блокфлейте', 'Blockflöte spielen'], ['a voice recorder', 'диктофон', 'ein Diktiergerät'], ['a wooden recorder', 'деревянная блокфлейта', 'eine Blockflöte aus Holz']]),
    N('en:w10:string', 'string', 'strings', 'B2', 'струна; верёвка', 'die Saite; die Schnur', [
      ex('A [[string]] broke in the middle of the solo.', 'Посреди соло лопнула струна.', 'Mitten im Solo riss eine Saite.'),
      ex('Have you got a piece of [[string]] for this parcel?', 'У тебя нет верёвочки для этой посылки?', 'Hast du ein Stück Schnur für das Paket?')
    ], [['a guitar string', 'гитарная струна', 'eine Gitarrensaite'], ['pull strings', 'пустить в ход связи', 'seine Beziehungen spielen lassen'], ['no strings attached', 'без всяких условий', 'ohne Bedingungen']]),
    N('en:w10:key', 'key', 'keys', 'B1', 'ключ; клавиша; тональность', 'der Schlüssel; die Taste; die Tonart', [
      ex('Two of the black [[keys]] on this piano don’t work.', 'Две чёрные клавиши на этом пианино не работают.', 'Zwei der schwarzen Tasten an diesem Klavier funktionieren nicht.'),
      ex('Can we play it in a lower [[key]]? I can’t reach the top notes.', 'Можно сыграть в тональности пониже? Я не беру верхние ноты.', 'Können wir es in einer tieferen Tonart spielen? Ich komme nicht an die hohen Töne.')
    ], [['press a key', 'нажать клавишу', 'eine Taste drücken'], ['in the key of C', 'в тональности до', 'in C'], ['a spare key', 'запасной ключ', 'ein Ersatzschlüssel']]),
    N('en:w10:sheet-music', 'sheet music', '', 'B2', 'ноты (листы)', 'die Noten', [
      ex('I can’t read [[sheet music]], I just listen and copy.', 'Я не читаю ноты, просто слушаю и повторяю.', 'Ich kann keine Noten lesen, ich höre einfach zu und spiele nach.'),
      ex('The wind blew the [[sheet music]] into the audience.', 'Ветер сдул ноты в зал.', 'Der Wind wehte die Noten ins Publikum.')
    ], [['read sheet music', 'читать ноты', 'Noten lesen'], ['a page of sheet music', 'страница нот', 'ein Notenblatt'], ['download the sheet music', 'скачать ноты', 'die Noten herunterladen']]),
    N('en:w10:note', 'note', 'notes', 'B1', 'нота; записка, заметка', 'die Note, der Ton; die Notiz', [
      ex('She held the last [[note]] for twenty seconds.', 'Последнюю ноту она тянула двадцать секунд.', 'Sie hielt den letzten Ton zwanzig Sekunden lang.'),
      ex('He left a [[note]] on the fridge: “Gone to buy milk”.', 'Он оставил на холодильнике записку: «Ушёл за молоком».', 'Er hinterließ eine Notiz am Kühlschrank: „Bin Milch holen.“')
    ], [['hit a wrong note', 'взять неверную ноту', 'einen falschen Ton spielen'], ['a high note', 'высокая нота', 'ein hoher Ton'], ['take notes', 'делать записи', 'sich Notizen machen']]),
    N('en:w10:rhythm', 'rhythm', 'rhythms', 'B2', 'ритм', 'der Rhythmus', [
      ex('I’ve got no sense of [[rhythm]], but I dance anyway.', 'У меня нет чувства ритма, но я всё равно танцую.', 'Ich habe kein Rhythmusgefühl, aber ich tanze trotzdem.'),
      ex('After the holidays it takes a week to find your [[rhythm]] again.', 'После каникул нужна неделя, чтобы вернуться в ритм.', 'Nach den Ferien braucht man eine Woche, um wieder in seinen Rhythmus zu kommen.')
    ], [['a sense of rhythm', 'чувство ритма', 'das Rhythmusgefühl'], ['a steady rhythm', 'ровный ритм', 'ein gleichmäßiger Rhythmus'], ['to the rhythm of the music', 'в ритм музыке', 'im Rhythmus der Musik']]),
    N('en:w10:tune', 'tune', 'tunes', 'B2', 'мелодия', 'die Melodie', [
      ex('I know the [[tune]] but not the words.', 'Мелодию я знаю, а слова нет.', 'Die Melodie kenne ich, den Text nicht.'),
      ex('He whistled the same [[tune]] all the way to Leeds.', 'До самого Лидса он насвистывал одну и ту же мелодию.', 'Er pfiff bis Leeds immer dieselbe Melodie.')
    ], [['hum a tune', 'напевать мелодию', 'eine Melodie summen'], ['out of tune', 'фальшиво, расстроенно', 'verstimmt'], ['change one’s tune', 'запеть по-другому', 'andere Töne anschlagen']]),
    N('en:w10:chord', 'chord', 'chords', 'B2', 'аккорд', 'der Akkord', [
      ex('With three [[chords]] you can play half the songs in the world.', 'Тремя аккордами можно сыграть половину песен на свете.', 'Mit drei Akkorden kann man die Hälfte aller Lieder spielen.'),
      ex('The last [[chord]] was wrong, but nobody noticed.', 'Последний аккорд был неверный, но никто не заметил.', 'Der letzte Akkord war falsch, aber niemand hat es gemerkt.')
    ], [['play a chord', 'взять аккорд', 'einen Akkord spielen'], ['a minor chord', 'минорный аккорд', 'ein Mollakkord'], ['strike a chord with somebody', 'найти отклик у кого-либо', 'bei jemandem Anklang finden']]),
    N('en:w10:chorus', 'chorus', 'choruses', 'B2', 'припев; хор', 'der Refrain; der Chor', [
      ex('Everybody joins in with the [[chorus]].', 'Припев подхватывают все.', 'Beim Refrain singen alle mit.'),
      ex('There was a [[chorus]] of complaints when the bar closed.', 'Когда бар закрылся, раздался хор жалоб.', 'Als die Bar schloss, gab es einen Chor von Beschwerden.')
    ], [['sing the chorus', 'петь припев', 'den Refrain singen'], ['in chorus', 'хором', 'im Chor'], ['a catchy chorus', 'запоминающийся припев', 'ein eingängiger Refrain']]),
    N('en:w10:verse', 'verse', 'verses', 'B2', 'куплет; стихи', 'die Strophe; der Vers', [
      ex('I always forget the second [[verse]].', 'Я вечно забываю второй куплет.', 'Ich vergesse immer die zweite Strophe.'),
      ex('He wrote his resignation letter in [[verse]].', 'Он написал заявление об уходе в стихах.', 'Er hat seine Kündigung in Versen geschrieben.')
    ], [['the first verse', 'первый куплет', 'die erste Strophe'], ['in verse', 'в стихах', 'in Versform'], ['chapter and verse', 'со всеми подробностями', 'in allen Einzelheiten']]),
    N('en:w10:earworm', 'earworm', 'earworms', 'B2', 'навязчивая мелодия', 'der Ohrwurm', [
      ex('Thanks to that advert I’ve had an [[earworm]] since Monday.', 'Из-за этой рекламы у меня с понедельника в голове одна и та же мелодия.', 'Dank dieser Werbung habe ich seit Montag einen Ohrwurm.'),
      ex('The only cure for an [[earworm]] is another [[earworm]].', 'Единственное лекарство от навязчивой мелодии — другая навязчивая мелодия.', 'Gegen einen Ohrwurm hilft nur ein anderer Ohrwurm.')
    ], [['get rid of an earworm', 'избавиться от навязчивой мелодии', 'einen Ohrwurm loswerden'], ['a terrible earworm', 'ужасно привязчивая мелодия', 'ein furchtbarer Ohrwurm'], ['have an earworm', 'не мочь отделаться от мелодии', 'einen Ohrwurm haben']]),
    V('en:w10:compose', 'compose', ['composes', 'composed', 'composed'], 'B2', 'сочинять (музыку); составлять', 'komponieren; verfassen', [
      ex('He [[composed]] the piece on the back of a bill.', 'Он сочинил эту пьесу на обороте счёта.', 'Er hat das Stück auf der Rückseite einer Rechnung komponiert.'),
      ex('I spent an hour [[composing]] a polite answer.', 'Я час сочинял вежливый ответ.', 'Ich habe eine Stunde an einer höflichen Antwort gefeilt.')
    ], [['compose music', 'сочинять музыку', 'Musik komponieren'], ['compose a letter', 'составить письмо', 'einen Brief verfassen'], ['compose oneself', 'взять себя в руки', 'sich fassen']]),
    V('en:w10:hum', 'hum', ['hums', 'hummed', 'hummed'], 'B2', 'напевать без слов; гудеть', 'summen; brummen', [
      ex('She [[hums]] when she’s nervous.', 'Когда она нервничает, она что-то напевает.', 'Sie summt, wenn sie nervös ist.'),
      ex('The fridge [[hummed]] quietly in the corner.', 'В углу тихо гудел холодильник.', 'Der Kühlschrank brummte leise in der Ecke.')
    ], [['hum a song', 'напевать песню', 'ein Lied summen'], ['hum to oneself', 'напевать себе под нос', 'vor sich hin summen'], ['hum along', 'подпевать без слов', 'mitsummen']]),
    V('en:w10:whistle', 'whistle', ['whistles', 'whistled', 'whistled'], 'B2', 'свистеть', 'pfeifen', [
      ex('He [[whistled]] and three dogs came running, none of them his.', 'Он свистнул, и прибежали три собаки, и ни одна из них не его.', 'Er pfiff, und drei Hunde kamen angerannt, keiner davon war seiner.'),
      ex('Can you [[whistle]] with your fingers?', 'Ты умеешь свистеть в два пальца?', 'Kannst du auf den Fingern pfeifen?')
    ], [['whistle a tune', 'насвистывать мелодию', 'eine Melodie pfeifen'], ['whistle for a taxi', 'свистом подозвать такси', 'nach einem Taxi pfeifen'], ['the kettle whistles', 'чайник свистит', 'der Kessel pfeift']]),
    V('en:w10:sing-along', 'sing along', ['sings along', 'sang along', 'sung along'], 'B2', 'подпевать', 'mitsingen', [
      ex('You don’t have to be good, you only have to [[sing along]].', 'Не обязательно петь хорошо, достаточно подпевать.', 'Man muss nicht gut sein, man muss nur mitsingen.'),
      ex('The whole pub was [[singing along]].', 'Подпевал весь паб.', 'Die ganze Kneipe sang mit.')
    ], [['sing along with the chorus', 'подпевать припев', 'beim Refrain mitsingen'], ['sing along to the radio', 'подпевать радио', 'zum Radio mitsingen'], ['sing along at the top of one’s voice', 'подпевать во всё горло', 'aus vollem Hals mitsingen']]),
    V('en:w10:practise', 'practise', ['practises', 'practised', 'practised'], 'B1', 'упражняться, тренироваться', 'üben', [
      ex('[[Practising]] for ten minutes every day is better than two hours on Sunday.', 'Десять минут занятий каждый день лучше, чем два часа в воскресенье.', 'Jeden Tag zehn Minuten zu üben ist besser als zwei Stunden am Sonntag.'),
      ex('She [[practised]] the speech in front of her cat.', 'Она отрепетировала речь перед своей кошкой.', 'Sie hat die Rede vor ihrer Katze geübt.')
    ], [['practise the piano', 'заниматься на пианино', 'Klavier üben'], ['practise every day', 'упражняться каждый день', 'jeden Tag üben'], ['practise what one preaches', 'самому следовать своим советам', 'sich an die eigenen Ratschläge halten']]),
    N('en:w10:gig', 'gig', 'gigs', 'B2', 'концерт, выступление (разг.); подработка', 'der Auftritt, das Konzert; der Gelegenheitsjob', [
      ex('Our first [[gig]] was in front of nine people and a dog.', 'Наш первый концерт прошёл перед девятью людьми и собакой.', 'Unser erster Auftritt war vor neun Leuten und einem Hund.'),
      ex('He pays the rent with small [[gigs]] here and there.', 'Он оплачивает жильё мелкими подработками.', 'Er bezahlt die Miete mit kleinen Jobs hier und da.')
    ], [['play a gig', 'отыграть концерт', 'einen Auftritt haben'], ['go to a gig', 'пойти на концерт', 'auf ein Konzert gehen'], ['the gig economy', 'экономика подработок', 'die Gig-Economy']]),
    N('en:w10:amplifier', 'amplifier', 'amplifiers', 'B2', 'усилитель', 'der Verstärker', [
      ex('The guitar’s fine, it’s the [[amplifier]] that’s making that noise.', 'С гитарой всё в порядке, это усилитель так шумит.', 'Die Gitarre ist in Ordnung, das Geräusch kommt vom Verstärker.'),
      ex('We carried the [[amplifier]] up four floors.', 'Мы тащили усилитель на четыре этажа вверх.', 'Wir haben den Verstärker vier Stockwerke hochgetragen.')
    ], [['plug into an amplifier', 'подключить к усилителю', 'an einen Verstärker anschließen'], ['a guitar amplifier', 'гитарный усилитель', 'ein Gitarrenverstärker'], ['turn down the amplifier', 'убавить усилитель', 'den Verstärker leiser drehen']]),
    N('en:w10:headphones', 'headphones', 'headphones', 'B1', 'наушники', 'die Kopfhörer', [
      ex('Put your [[headphones]] on, please, the whole bus can hear it.', 'Наденьте, пожалуйста, наушники, это слышит весь автобус.', 'Setzen Sie bitte Kopfhörer auf, der ganze Bus hört mit.'),
      ex('With my [[headphones]] on I didn’t notice the fire alarm.', 'В наушниках я не услышал пожарную тревогу.', 'Mit meinen Kopfhörern habe ich den Feueralarm nicht bemerkt.')
    ], [['a pair of headphones', 'пара наушников', 'ein Paar Kopfhörer'], ['wireless headphones', 'беспроводные наушники', 'kabellose Kopfhörer'], ['listen through headphones', 'слушать в наушниках', 'über Kopfhörer hören']]),
    N('en:w10:vinyl', 'vinyl', '', 'B2', 'виниловые пластинки, винил', 'das Vinyl, die Schallplatten', [
      ex('He only buys music on [[vinyl]].', 'Музыку он покупает только на виниле.', 'Er kauft Musik nur auf Vinyl.'),
      ex('[[Vinyl]] sounds warmer, or at least that’s what people tell me.', 'Винил звучит теплее, так мне, по крайней мере, говорят.', 'Vinyl klingt wärmer, sagt man mir jedenfalls.')
    ], [['collect vinyl', 'собирать пластинки', 'Schallplatten sammeln'], ['on vinyl', 'на виниле', 'auf Vinyl'], ['a vinyl floor', 'виниловый пол', 'ein Vinylboden']]),
    W('en:w10:tone-deaf', 'adj', 'tone-deaf', 'B2', 'без музыкального слуха; нетактичный', 'unmusikalisch; taktlos', [
      ex('I’m completely [[tone-deaf]], so I just move my lips.', 'У меня совсем нет слуха, поэтому я просто шевелю губами.', 'Ich bin völlig unmusikalisch, deshalb bewege ich nur die Lippen.'),
      ex('Joking about bonuses was a bit [[tone-deaf]] after the job cuts.', 'Шутить о премиях после сокращений было, мягко говоря, бестактно.', 'Nach dem Stellenabbau war der Scherz über Boni etwas taktlos.')
    ], [['completely tone-deaf', 'совсем без слуха', 'völlig unmusikalisch'], ['a tone-deaf remark', 'бестактное замечание', 'eine taktlose Bemerkung'], ['be tone-deaf', 'не иметь слуха', 'kein musikalisches Gehör haben']]),
    W('en:w10:play-by-ear', 'phrase', 'play by ear', 'B2', 'играть на слух', 'nach Gehör spielen', [
      ex('He never had lessons, he [[plays by ear]].', 'Он никогда не брал уроков, он играет на слух.', 'Er hatte nie Unterricht, er spielt nach Gehör.'),
      ex('She can [[play]] anything [[by ear]] after hearing it once.', 'Услышав один раз, она может сыграть на слух что угодно.', 'Sie kann alles nach Gehör spielen, wenn sie es einmal gehört hat.')
    ], [['play by ear', 'играть на слух', 'nach Gehör spielen'], ['play it by ear', 'действовать по обстоятельствам', 'es auf sich zukommen lassen'], ['learn to play by ear', 'научиться играть на слух', 'lernen, nach Gehör zu spielen']]),
    N('en:w10:festival', 'festival', 'festivals', 'B1', 'фестиваль', 'das Festival', [
      ex('It rained at the [[festival]], as tradition demands.', 'На фестивале лил дождь, как и требует традиция.', 'Auf dem Festival hat es geregnet, wie es die Tradition verlangt.'),
      ex('The film [[festival]] opens on Friday.', 'Кинофестиваль открывается в пятницу.', 'Das Filmfestival beginnt am Freitag.')
    ], [['a music festival', 'музыкальный фестиваль', 'ein Musikfestival'], ['at a festival', 'на фестивале', 'auf einem Festival'], ['a festival ticket', 'билет на фестиваль', 'ein Festivalticket']]),
    N('en:w10:line-up', 'line-up', 'line-ups', 'B2', 'состав участников', 'das Programm, die Besetzung', [
      ex('This year’s [[line-up]] is weaker, but the food is better.', 'Состав в этом году слабее, зато еда лучше.', 'Das Programm ist dieses Jahr schwächer, dafür ist das Essen besser.'),
      ex('The band is back in its original [[line-up]].', 'Группа вернулась в первоначальном составе.', 'Die Band ist wieder in der ursprünglichen Besetzung da.')
    ], [['the original line-up', 'первоначальный состав', 'die Originalbesetzung'], ['announce the line-up', 'объявить состав участников', 'das Programm bekannt geben'], ['an impressive line-up', 'впечатляющий состав', 'ein beeindruckendes Programm']]),
    N('en:w10:support-act', 'support act', 'support acts', 'B2', 'артист на разогреве', 'die Vorband', [
      ex('The [[support act]] was better than the main band.', 'Группа на разогреве была лучше основной.', 'Die Vorband war besser als die Hauptband.'),
      ex('They started as a [[support act]] and now they fill stadiums.', 'Они начинали на разогреве, а теперь собирают стадионы.', 'Sie haben als Vorband angefangen und füllen heute Stadien.')
    ], [['play as a support act', 'играть на разогреве', 'als Vorband spielen'], ['an unknown support act', 'никому не известная группа на разогреве', 'eine unbekannte Vorband'], ['miss the support act', 'пропустить разогрев', 'die Vorband verpassen']]),
    N('en:w10:soundtrack', 'soundtrack', 'soundtracks', 'B2', 'саундтрек, музыка к фильму', 'der Soundtrack, die Filmmusik', [
      ex('I’ve forgotten the film, but I still listen to the [[soundtrack]].', 'Фильм я забыл, но музыку из него слушаю до сих пор.', 'Den Film habe ich vergessen, aber den Soundtrack höre ich noch.'),
      ex('That song was the [[soundtrack]] to our summer.', 'Эта песня была саундтреком нашего лета.', 'Dieses Lied war der Soundtrack unseres Sommers.')
    ], [['a film soundtrack', 'саундтрек к фильму', 'eine Filmmusik'], ['write the soundtrack', 'написать музыку к фильму', 'die Filmmusik schreiben'], ['the original soundtrack', 'оригинальный саундтрек', 'der Original-Soundtrack']]),
    N('en:w10:microphone', 'microphone', 'microphones', 'B2', 'микрофон', 'das Mikrofon', [
      ex('Is the [[microphone]] on? – Yes, and we all heard that.', 'Микрофон включён? — Да, и мы всё слышали.', 'Ist das Mikrofon an? – Ja, und das haben wir alle gehört.'),
      ex('Speak directly into the [[microphone]].', 'Говорите прямо в микрофон.', 'Sprechen Sie direkt ins Mikrofon.')
    ], [['speak into the microphone', 'говорить в микрофон', 'ins Mikrofon sprechen'], ['a hidden microphone', 'скрытый микрофон', 'ein verstecktes Mikrofon'], ['switch off the microphone', 'выключить микрофон', 'das Mikrofon ausschalten']]),
    N('en:w10:lens', 'lens', 'lenses', 'B2', 'объектив; линза', 'das Objektiv; die Linse', [
      ex('There’s a fingerprint on the [[lens]], that’s why everything looks foggy.', 'На объективе отпечаток пальца, поэтому всё как в тумане.', 'Auf dem Objektiv ist ein Fingerabdruck, deshalb sieht alles neblig aus.'),
      ex('She lost a contact [[lens]] in the swimming pool.', 'Она потеряла в бассейне контактную линзу.', 'Sie hat im Schwimmbad eine Kontaktlinse verloren.')
    ], [['a wide-angle lens', 'широкоугольный объектив', 'ein Weitwinkelobjektiv'], ['clean the lens', 'протереть объектив', 'das Objektiv putzen'], ['contact lenses', 'контактные линзы', 'die Kontaktlinsen']]),
    N('en:w10:tripod', 'tripod', 'tripods', 'B2', 'штатив', 'das Stativ', [
      ex('You won’t get a sharp picture of the stars without a [[tripod]].', 'Без штатива резкого снимка звёзд не получится.', 'Ohne Stativ bekommt man kein scharfes Bild von den Sternen.'),
      ex('He set up the [[tripod]] and ran back into the picture.', 'Он установил штатив и побежал обратно в кадр.', 'Er stellte das Stativ auf und rannte zurück ins Bild.')
    ], [['set up a tripod', 'установить штатив', 'ein Stativ aufstellen'], ['use a tripod', 'пользоваться штативом', 'ein Stativ benutzen'], ['a sturdy tripod', 'устойчивый штатив', 'ein stabiles Stativ']]),
    N('en:w10:flash', 'flash', 'flashes', 'B2', 'вспышка', 'der Blitz', [
      ex('No [[flash]] in the museum, please.', 'В музее, пожалуйста, без вспышки.', 'Im Museum bitte ohne Blitz.'),
      ex('There was a [[flash]] of light and then a bang.', 'Вспыхнул свет, а потом раздался грохот.', 'Es gab einen Lichtblitz und dann einen Knall.')
    ], [['turn off the flash', 'выключить вспышку', 'den Blitz ausschalten'], ['in a flash', 'в мгновение ока', 'im Nu'], ['a flash of inspiration', 'озарение', 'ein Geistesblitz']]),
    N('en:w10:shutter-speed', 'shutter speed', 'shutter speeds', 'B2', 'выдержка (фото)', 'die Verschlusszeit', [
      ex('For running children you need a fast [[shutter speed]].', 'Чтобы снимать бегающих детей, нужна короткая выдержка.', 'Für rennende Kinder braucht man eine kurze Verschlusszeit.'),
      ex('At a slow [[shutter speed]] the waterfall looks like silk.', 'На длинной выдержке водопад похож на шёлк.', 'Bei langer Verschlusszeit sieht der Wasserfall aus wie Seide.')
    ], [['a fast shutter speed', 'короткая выдержка', 'eine kurze Verschlusszeit'], ['adjust the shutter speed', 'изменить выдержку', 'die Verschlusszeit anpassen'], ['a slow shutter speed', 'длинная выдержка', 'eine lange Verschlusszeit']]),
    W('en:w10:blurry', 'adj', 'blurry', 'B2', 'размытый, нечёткий', 'verschwommen, unscharf', [
      ex('The only photo of all of us is [[blurry]].', 'Единственная фотография, где мы все вместе, размыта.', 'Das einzige Foto von uns allen ist unscharf.'),
      ex('Without my glasses everything is [[blurry]].', 'Без очков я вижу всё размыто.', 'Ohne Brille sehe ich alles verschwommen.')
    ], [['a blurry photo', 'размытое фото', 'ein unscharfes Foto'], ['blurry vision', 'нечёткое зрение', 'verschwommenes Sehen'], ['slightly blurry', 'слегка размытый', 'leicht unscharf']]),
    N('en:w10:foreground', 'foreground', 'foregrounds', 'B2', 'передний план', 'der Vordergrund', [
      ex('The boat in the [[foreground]] gives the picture depth.', 'Лодка на переднем плане придаёт снимку глубину.', 'Das Boot im Vordergrund gibt dem Bild Tiefe.'),
      ex('In the [[foreground]] you can see my thumb.', 'На переднем плане виден мой большой палец.', 'Im Vordergrund sieht man meinen Daumen.')
    ], [['in the foreground', 'на переднем плане', 'im Vordergrund'], ['foreground and background', 'передний и задний план', 'Vordergrund und Hintergrund'], ['a sharp foreground', 'резкий передний план', 'ein scharfer Vordergrund']]),
    N('en:w10:snapshot', 'snapshot', 'snapshots', 'B2', 'моментальный снимок; картина момента', 'der Schnappschuss; die Momentaufnahme', [
      ex('It’s only a [[snapshot]], but it’s my favourite picture of her.', 'Это всего лишь случайный снимок, но мой любимый с ней.', 'Es ist nur ein Schnappschuss, aber mein liebstes Bild von ihr.'),
      ex('The survey is a [[snapshot]] of what people think today.', 'Опрос показывает, что люди думают на сегодняшний день.', 'Die Umfrage ist eine Momentaufnahme dessen, was die Leute heute denken.')
    ], [['holiday snapshots', 'снимки из отпуска', 'die Urlaubsschnappschüsse'], ['take a snapshot', 'сделать снимок', 'einen Schnappschuss machen'], ['a snapshot of daily life', 'картинка повседневной жизни', 'eine Momentaufnahme des Alltags']]),
    N('en:w10:close-up', 'close-up', 'close-ups', 'B2', 'крупный план', 'die Nahaufnahme', [
      ex('In the [[close-up]] you can see every hair on the bee.', 'На крупном плане видна каждая волосинка пчелы.', 'In der Nahaufnahme sieht man jedes Haar der Biene.'),
      ex('Please, no [[close-ups]] before I’ve had my coffee.', 'Только, пожалуйста, без крупных планов, пока я не выпью кофе.', 'Bitte keine Nahaufnahmen vor meinem ersten Kaffee.')
    ], [['a close-up of a flower', 'крупный план цветка', 'eine Nahaufnahme einer Blume'], ['in close-up', 'крупным планом', 'in Nahaufnahme'], ['take a close-up', 'снять крупным планом', 'eine Nahaufnahme machen']]),
    N('en:w10:memory-card', 'memory card', 'memory cards', 'B2', 'карта памяти', 'die Speicherkarte', [
      ex('I flew to Iceland without a [[memory card]].', 'Я улетел в Исландию без карты памяти.', 'Ich bin ohne Speicherkarte nach Island geflogen.'),
      ex('The [[memory card]] is full of pictures of the same cat.', 'Карта памяти забита снимками одной и той же кошки.', 'Die Speicherkarte ist voll mit Bildern von immer derselben Katze.')
    ], [['a spare memory card', 'запасная карта памяти', 'eine Ersatzspeicherkarte'], ['the memory card is full', 'карта памяти заполнена', 'die Speicherkarte ist voll'], ['insert a memory card', 'вставить карту памяти', 'eine Speicherkarte einlegen']]),
    V('en:w10:enlarge', 'enlarge', ['enlarges', 'enlarged', 'enlarged'], 'B2', 'увеличивать', 'vergrößern', [
      ex('We had the wedding photo [[enlarged]] for my parents.', 'Мы увеличили свадебную фотографию для родителей.', 'Wir haben das Hochzeitsfoto für meine Eltern vergrößern lassen.'),
      ex('They want to [[enlarge]] the kitchen by knocking down a wall.', 'Они хотят расширить кухню, снеся стену.', 'Sie wollen die Küche vergrößern und dafür eine Wand einreißen.')
    ], [['enlarge a photo', 'увеличить фото', 'ein Foto vergrößern'], ['an enlarged copy', 'увеличенная копия', 'eine vergrößerte Kopie'], ['click to enlarge', 'нажмите, чтобы увеличить', 'zum Vergrößern klicken']]),
    N('en:w10:frame', 'frame', 'frames', 'B2', 'рамка, рама; оправа; кадр', 'der Rahmen; das (Brillen-)Gestell; das Einzelbild', [
      ex('The [[frame]] cost more than the picture.', 'Рамка стоила дороже картины.', 'Der Rahmen war teurer als das Bild.'),
      ex('These glasses are too heavy, have you got a lighter [[frame]]?', 'Эти очки слишком тяжёлые, есть оправа полегче?', 'Diese Brille ist zu schwer, haben Sie ein leichteres Gestell?')
    ], [['a picture frame', 'рамка для картины', 'ein Bilderrahmen'], ['a window frame', 'оконная рама', 'ein Fensterrahmen'], ['frame of mind', 'расположение духа', 'die Gemütsverfassung']]),
    V('en:w10:pose', 'pose', ['poses', 'posed', 'posed'], 'B2', 'позировать; представлять (проблему)', 'posieren; darstellen', [
      ex('Nobody was allowed to eat until everyone had [[posed]] for a photo.', 'Никому не разрешалось есть, пока все не попозируют для фото.', 'Niemand durfte essen, bevor nicht alle für ein Foto posiert hatten.'),
      ex('The ice [[poses]] a danger to cyclists.', 'Лёд представляет опасность для велосипедистов.', 'Das Eis stellt für Radfahrer eine Gefahr dar.')
    ], [['pose for a photo', 'позировать для фото', 'für ein Foto posieren'], ['pose a threat', 'представлять угрозу', 'eine Bedrohung darstellen'], ['pose a question', 'поставить вопрос', 'eine Frage aufwerfen']]),
    V('en:w10:zoom-in', 'zoom in', ['zooms in', 'zoomed in', 'zoomed in'], 'B2', 'приближать, увеличивать масштаб', 'heranzoomen', [
      ex('[[Zoom in]] on the window, there’s somebody standing there.', 'Приблизь окно, там кто-то стоит.', 'Zoom mal das Fenster heran, da steht jemand.'),
      ex('He [[zoomed in]] so far that you could count the freckles.', 'Он так приблизил, что можно было сосчитать веснушки.', 'Er hat so weit herangezoomt, dass man die Sommersprossen zählen konnte.')
    ], [['zoom in on a detail', 'приблизить деталь', 'ein Detail heranzoomen'], ['zoom in and out', 'приближать и отдалять', 'hinein- und herauszoomen'], ['zoom in on the map', 'увеличить карту', 'die Karte vergrößern']]),
    N('en:w10:angle', 'angle', 'angles', 'B2', 'угол; ракурс, точка зрения', 'der Winkel; die Perspektive', [
      ex('From this [[angle]] the tower looks straight.', 'С этого ракурса башня кажется прямой.', 'Aus diesem Winkel sieht der Turm gerade aus.'),
      ex('Let’s look at the problem from a different [[angle]].', 'Давайте взглянем на проблему под другим углом.', 'Betrachten wir das Problem aus einem anderen Blickwinkel.')
    ], [['from every angle', 'со всех сторон', 'aus jedem Blickwinkel'], ['a right angle', 'прямой угол', 'ein rechter Winkel'], ['at an angle', 'под углом, наискось', 'schräg']]),
    W('en:w10:photogenic', 'adj', 'photogenic', 'B2', 'фотогеничный', 'fotogen', [
      ex('My dog is more [[photogenic]] than I am.', 'Моя собака фотогеничнее меня.', 'Mein Hund ist fotogener als ich.'),
      ex('It’s a [[photogenic]] village, and every tourist knows it.', 'Это фотогеничная деревушка, и все туристы об этом знают.', 'Es ist ein fotogenes Dorf, und jeder Tourist weiß das.')
    ], [['extremely photogenic', 'чрезвычайно фотогеничный', 'äußerst fotogen'], ['a photogenic face', 'фотогеничное лицо', 'ein fotogenes Gesicht'], ['a photogenic spot', 'живописное место для снимков', 'ein fotogener Ort']]),
    N('en:w10:natural-light', 'natural light', '', 'B2', 'естественное освещение', 'das Tageslicht, das natürliche Licht', [
      ex('Stand by the window, [[natural light]] is kinder.', 'Встань у окна, естественный свет выгоднее.', 'Stell dich ans Fenster, Tageslicht schmeichelt mehr.'),
      ex('The studio gets [[natural light]] until about four.', 'В студии естественный свет есть примерно до четырёх.', 'Im Atelier hat man bis etwa vier Uhr Tageslicht.')
    ], [['in natural light', 'при естественном свете', 'bei Tageslicht'], ['plenty of natural light', 'много естественного света', 'viel Tageslicht'], ['a room without natural light', 'комната без естественного света', 'ein Raum ohne Tageslicht']]),
    N('en:w10:caption', 'caption', 'captions', 'B2', 'подпись (к фото)', 'die Bildunterschrift', [
      ex('The best thing about the photo is the [[caption]].', 'Лучшее в этой фотографии — подпись.', 'Das Beste an dem Foto ist die Bildunterschrift.'),
      ex('Read the [[captions]], they explain who’s who.', 'Читай подписи, там написано, кто есть кто.', 'Lies die Bildunterschriften, da steht, wer wer ist.')
    ], [['write a caption', 'написать подпись', 'eine Bildunterschrift schreiben'], ['a photo caption', 'подпись к фото', 'eine Bildunterschrift'], ['a funny caption', 'смешная подпись', 'eine witzige Bildunterschrift']])
  ] });

  // Existing cards that belong to these topics too.
  [
    ['en:w7:animal-shelter', 'b2_pets'],
    ['en:w7:paw', 'b2_pets'],
    ['en:w7:claw', 'b2_pets'],
    ['en:w7:fur', 'b2_pets'],
    ['en:w7:beak', 'b2_pets'],
    ['en:w8:stray', 'b2_pets'],
    ['en:w7:hedgehog', 'b2_pets'],
    ['en:w8:feed', 'b2_pets'],
    ['en:w7:guinea-pig', 'b2_pets'],
    ['en:w7:tame', 'b2_pets'],
    ['en:w8:affectionate', 'b2_pets'],
    ['en:d23:shy', 'b2_pets'],
    ['en:d23:choir', 'b2_music_photo'],
    ['en:m4:orchestra', 'b2_music_photo'],
    ['en:d23:conductor', 'b2_music_photo'],
    ['en:d23:composer', 'b2_music_photo'],
    ['en:d23:rehearsal', 'b2_music_photo'],
    ['en:w6:encore', 'b2_music_photo'],
    ['en:w7:applause', 'b2_music_photo'],
    ['en:d23:stage', 'b2_music_photo'],
    ['en:w7:lyrics', 'b2_music_photo'],
    ['en:w6:busker', 'b2_music_photo'],
    ['en:w5:catchy', 'b2_music_photo'],
    ['en:w6:crop', 'b2_music_photo'],
    ['en:d23:portrait', 'b2_music_photo'],
    ['en:w7:cover-version', 'b2_music_photo']
  ].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
})();
