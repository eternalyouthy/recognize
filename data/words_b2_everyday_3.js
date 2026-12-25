/* German B2 everyday topics: pets, music and photography. Every new card has two examples and three collocations.
 * Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function col(list) { return list.map(function (c) { return { t: c[0], ru: c[1], en: c[2] }; }); }
  function X(o, level, ru, en, examples, colloc) {
    o.level = level; o.ru = ru; o.en = en; o.de = o.t; o.examples = examples; o.colloc = col(colloc);
    return o;
  }
  function N(id, article, t, plural, level, ru, en, examples, colloc) {
    var o = { id: id, pos: 'noun', article: article, t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, en, examples, colloc);
  }
  function V(id, t, forms, level, ru, en, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, en, examples, colloc);
  }
  function W(id, pos, t, level, ru, en, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, en, examples, colloc); }
  /** New Words topic: placed before the core-words topics, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.findIndex(function (x) { return /^b2_core_/.test(x.id); });
    if (at < 0) at = list.length;
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b2_pets', name: 'Pets & Animals', level: 'b2', desc: 'Living with animals, from the lead to the vet: Welpe, Leine, füttern, stubenrein, Tierarzt.', scenario: { ru: 'я хочу взять собаку из приюта. Ты там работаешь, расспрашиваешь о моей жизни и рассказываешь о собаке.', en: 'I want to adopt a dog from a shelter. You work there, ask about my daily life and tell me about the dog.' } });
  GT.register({ tab: 'words', topic: 'b2_pets', items: [
    N('w10-haustier', 'das', 'Haustier', 'die Haustiere', 'B1', 'домашнее животное, питомец', 'pet', [
      ex('In dieser Wohnung sind [[Haustiere]] leider nicht erlaubt.', 'В этой квартире, к сожалению, нельзя держать животных.', 'Unfortunately, pets aren’t allowed in this flat.'),
      ex('Mein erstes [[Haustier]] war ein Hamster namens Karl.', 'Моим первым питомцем был хомяк по имени Карл.', 'My first pet was a hamster called Karl.')
    ], [['ein Haustier halten', 'держать домашнее животное', 'to keep a pet'], ['sich ein Haustier anschaffen', 'завести домашнее животное', 'to get a pet'], ['ein exotisches Haustier', 'экзотический питомец', 'an exotic pet']]),
    N('w10-tierarzt', 'der', 'Tierarzt', 'die Tierärzte', 'B2', 'ветеринар', 'vet', [
      ex('Die Katze frisst nicht mehr, wir müssen mit ihr zum [[Tierarzt]].', 'Кошка перестала есть, надо везти её к ветеринару.', 'The cat has stopped eating; we have to take her to the vet.'),
      ex('Der [[Tierarzt]] hat dem Hund eine Spritze gegeben.', 'Ветеринар сделал собаке укол.', 'The vet gave the dog an injection.')
    ], [['zum Tierarzt gehen', 'идти к ветеринару', 'to go to the vet'], ['ein Termin beim Tierarzt', 'приём у ветеринара', 'an appointment with the vet'], ['den Tierarzt rufen', 'вызвать ветеринара', 'to call the vet']]),
    N('w10-welpe', 'der', 'Welpe', 'die Welpen', 'B2', 'щенок', 'puppy', [
      ex('Der [[Welpe]] hat in der ersten Woche drei Paar Schuhe zerkaut.', 'За первую неделю щенок сгрыз три пары обуви.', 'The puppy chewed up three pairs of shoes in the first week.'),
      ex('[[Welpen]] sollten mindestens acht Wochen bei der Mutter bleiben.', 'Щенки должны оставаться с матерью минимум восемь недель.', 'Puppies should stay with their mother for at least eight weeks.')
    ], [['einen Welpen erziehen', 'воспитывать щенка', 'to train a puppy'], ['ein verspielter Welpe', 'игривый щенок', 'a playful puppy'], ['die Welpen säugen', 'кормить щенков молоком', 'to nurse the puppies']]),
    N('w10-leine', 'die', 'Leine', 'die Leinen', 'B2', 'поводок; верёвка', 'lead, leash; line', [
      ex('Im Park müssen Hunde an der [[Leine]] geführt werden.', 'В парке собак нужно водить на поводке.', 'In the park dogs must be kept on a lead.'),
      ex('Kaum war er von der [[Leine]], rannte er den Enten hinterher.', 'Едва его спустили с поводка, он помчался за утками.', 'As soon as he was off the lead, he ran after the ducks.')
    ], [['den Hund an die Leine nehmen', 'взять собаку на поводок', 'to put the dog on a lead'], ['die Wäsche auf die Leine hängen', 'повесить бельё на верёвку', 'to hang the washing on the line'], ['an der Leine ziehen', 'тянуть поводок', 'to pull on the lead']]),
    N('w10-halsband', 'das', 'Halsband', 'die Halsbänder', 'B2', 'ошейник', 'collar', [
      ex('Auf dem [[Halsband]] steht meine Telefonnummer.', 'На ошейнике указан мой номер телефона.', 'My phone number is on the collar.'),
      ex('Das [[Halsband]] ist zu eng, da muss noch ein Finger dazwischenpassen.', 'Ошейник слишком тугой: под него должен проходить палец.', 'The collar is too tight; you should be able to fit a finger under it.')
    ], [['dem Hund das Halsband anlegen', 'надеть собаке ошейник', 'to put the collar on the dog'], ['ein Halsband mit Namensschild', 'ошейник с адресником', 'a collar with a name tag'], ['das Halsband abnehmen', 'снять ошейник', 'to take off the collar']]),
    N('w10-maulkorb', 'der', 'Maulkorb', 'die Maulkörbe', 'B2', 'намордник', 'muzzle', [
      ex('Im Zug muss ein großer Hund einen [[Maulkorb]] tragen.', 'В поезде большая собака должна быть в наморднике.', 'On the train a big dog has to wear a muzzle.'),
      ex('Mit dem [[Maulkorb]] sieht er gefährlicher aus, als er ist.', 'В наморднике он выглядит опаснее, чем есть.', 'With the muzzle on he looks more dangerous than he is.')
    ], [['einen Maulkorb tragen', 'носить намордник', 'to wear a muzzle'], ['dem Hund den Maulkorb abnehmen', 'снять с собаки намордник', 'to take the dog’s muzzle off'], ['jemandem einen Maulkorb verpassen', 'заткнуть кому-либо рот (перен.)', 'to gag somebody (figurative)']]),
    N('w10-napf', 'der', 'Napf', 'die Näpfe', 'B2', 'миска (для животного)', 'bowl (for an animal)', [
      ex('Der [[Napf]] war in zehn Sekunden leer.', 'Миска опустела за десять секунд.', 'The bowl was empty in ten seconds.'),
      ex('Im Flur stehen zwei [[Näpfe]], einer für Wasser und einer für Futter.', 'В коридоре стоят две миски: одна для воды, другая для корма.', 'There are two bowls in the hall, one for water and one for food.')
    ], [['den Napf füllen', 'наполнить миску', 'to fill the bowl'], ['aus dem Napf fressen', 'есть из миски', 'to eat from the bowl'], ['ein leerer Napf', 'пустая миска', 'an empty bowl']]),
    N('w10-futter', 'das', 'Futter', '', 'B2', 'корм', '(animal) food, feed', [
      ex('Das [[Futter]] für zwei Hunde kostet mehr als mein eigenes Essen.', 'Корм для двух собак стоит дороже моей собственной еды.', 'The food for two dogs costs more than my own.'),
      ex('Im Winter finden die Vögel kaum [[Futter]].', 'Зимой птицы почти не находят корма.', 'In winter the birds hardly find any food.')
    ], [['den Hühnern Futter geben', 'дать курам корма', 'to feed the chickens'], ['nach Futter suchen', 'искать корм', 'to look for food'], ['trockenes Futter', 'сухой корм', 'dry food']]),
    V('w10-fuettern', 'füttern', ['füttert', 'fütterte', 'hat gefüttert'], 'B1', 'кормить', 'to feed', [
      ex('Kannst du am Wochenende unsere Katze [[füttern]]?', 'Можешь покормить нашу кошку в выходные?', 'Can you feed our cat at the weekend?'),
      ex('Bitte die Enten nicht mit Brot [[füttern]].', 'Пожалуйста, не кормите уток хлебом.', 'Please don’t feed bread to the ducks.')
    ], [['die Tiere füttern', 'кормить животных', 'to feed the animals'], ['zweimal täglich füttern', 'кормить два раза в день', 'to feed twice a day'], ['ein Baby füttern', 'кормить младенца', 'to feed a baby']]),
    N('w10-kaefig', 'der', 'Käfig', 'die Käfige', 'B2', 'клетка', 'cage', [
      ex('Der Papagei darf jeden Abend eine Stunde aus dem [[Käfig]].', 'Попугаю каждый вечер разрешается на час вылететь из клетки.', 'Every evening the parrot is allowed out of its cage for an hour.'),
      ex('Einmal pro Woche mache ich den [[Käfig]] sauber.', 'Раз в неделю я чищу клетку.', 'I clean the cage once a week.')
    ], [['in einem Käfig halten', 'держать в клетке', 'to keep in a cage'], ['den Käfig sauber machen', 'чистить клетку', 'to clean the cage'], ['ein goldener Käfig', 'золотая клетка', 'a gilded cage']]),
    N('w10-gehege', 'das', 'Gehege', 'die Gehege', 'B2', 'вольер, загон', 'enclosure', [
      ex('Die Ziegen sind schon wieder aus ihrem [[Gehege]] ausgebrochen.', 'Козы опять сбежали из загона.', 'The goats have broken out of their enclosure again.'),
      ex('Kinder dürfen das [[Gehege]] nur mit einem Pfleger betreten.', 'Детям можно заходить в вольер только со служителем.', 'Children may only enter the enclosure with a keeper.')
    ], [['ein großzügiges Gehege', 'просторный вольер', 'a spacious enclosure'], ['jemandem ins Gehege kommen', 'перейти кому-либо дорогу', 'to encroach on somebody’s territory'], ['das Gehege der Wölfe', 'вольер с волками', 'the wolves’ enclosure']]),
    N('w10-stall', 'der', 'Stall', 'die Ställe', 'B2', 'хлев, конюшня; клетка для кроликов', 'stable, barn; hutch', [
      ex('Bei Regen bleiben die Pferde im [[Stall]].', 'В дождь лошади остаются в конюшне.', 'When it rains, the horses stay in the stable.'),
      ex('Mein Onkel steht um fünf auf, um den [[Stall]] auszumisten.', 'Мой дядя встаёт в пять, чтобы вычистить хлев.', 'My uncle gets up at five to muck out the barn.')
    ], [['den Stall ausmisten', 'убирать навоз в хлеву', 'to muck out the stable'], ['im Stall stehen', 'стоять в стойле', 'to stand in the stable'], ['ein Stall für Kaninchen', 'клетка для кроликов', 'a rabbit hutch']]),
    N('w10-weide', 'die', 'Weide', 'die Weiden', 'B2', 'пастбище; ива', 'pasture; willow', [
      ex('Von Mai bis Oktober stehen die Kühe auf der [[Weide]].', 'С мая по октябрь коровы на пастбище.', 'From May to October the cows are out in the pasture.'),
      ex('Am Bach steht eine alte [[Weide]], unter der wir immer picknicken.', 'У ручья растёт старая ива, под которой мы всегда устраиваем пикник.', 'By the stream there’s an old willow where we always have our picnics.')
    ], [['die Kühe auf die Weide treiben', 'выгонять коров на пастбище', 'to drive the cows to pasture'], ['eine saftige Weide', 'сочное пастбище', 'lush pasture'], ['auf der Weide grasen', 'пастись на лугу', 'to graze in the pasture']]),
    N('w10-herde', 'die', 'Herde', 'die Herden', 'B2', 'стадо, отара', 'herd, flock', [
      ex('Eine [[Herde]] Schafe blockierte zwanzig Minuten lang die Straße.', 'Отара овец на двадцать минут перекрыла дорогу.', 'A flock of sheep blocked the road for twenty minutes.'),
      ex('Der Hund hält die [[Herde]] zusammen.', 'Собака не даёт стаду разбрестись.', 'The dog keeps the herd together.')
    ], [['eine Herde Kühe', 'стадо коров', 'a herd of cows'], ['die Herde hüten', 'пасти стадо', 'to tend the herd'], ['der Herde folgen', 'идти за стадом', 'to follow the herd']]),
    N('w10-rasse', 'die', 'Rasse', 'die Rassen', 'B2', 'порода', 'breed', [
      ex('Diese [[Rasse]] braucht sehr viel Bewegung.', 'Этой породе нужно очень много движения.', 'This breed needs a lot of exercise.'),
      ex('Welche [[Rasse]] ist das? – Von jeder ein bisschen.', 'Какая это порода? — Понемногу от каждой.', 'What breed is that? – A bit of everything.')
    ], [['eine seltene Rasse', 'редкая порода', 'a rare breed'], ['eine Rasse züchten', 'разводить породу', 'to breed a particular breed'], ['typisch für die Rasse', 'типично для породы', 'typical of the breed']]),
    N('w10-kralle', 'die', 'Kralle', 'die Krallen', 'B2', 'коготь', 'claw', [
      ex('Die Katze schärft ihre [[Krallen]] am liebsten am neuen Sofa.', 'Кошка больше всего любит точить когти о новый диван.', 'The cat’s favourite place to sharpen her claws is the new sofa.'),
      ex('Dem Hund muss man regelmäßig die [[Krallen]] schneiden.', 'Собаке нужно регулярно подстригать когти.', 'A dog’s claws have to be trimmed regularly.')
    ], [['die Krallen schärfen', 'точить когти', 'to sharpen its claws'], ['die Krallen zeigen', 'показать когти', 'to show one’s claws'], ['scharfe Krallen', 'острые когти', 'sharp claws']]),
    N('w10-schwanz', 'der', 'Schwanz', 'die Schwänze', 'B2', 'хвост', 'tail', [
      ex('Wenn ich nach Hause komme, wedelt er mit dem [[Schwanz]].', 'Когда я прихожу домой, он виляет хвостом.', 'When I come home, he wags his tail.'),
      ex('Pass auf, du stehst der Katze auf dem [[Schwanz]]!', 'Осторожно, ты наступил кошке на хвост!', 'Watch out, you’re standing on the cat’s tail!')
    ], [['mit dem Schwanz wedeln', 'вилять хвостом', 'to wag its tail'], ['den Schwanz einziehen', 'поджать хвост', 'to put one’s tail between one’s legs'], ['ein buschiger Schwanz', 'пушистый хвост', 'a bushy tail']]),
    N('w10-schnauze', 'die', 'Schnauze', 'die Schnauzen', 'B2', 'морда; (груб.) рот, пасть', 'muzzle, snout; trap (rude for mouth)', [
      ex('Der Hund legte mir die nasse [[Schnauze]] aufs Knie.', 'Собака положила мокрую морду мне на колено.', 'The dog laid its wet muzzle on my knee.'),
      ex('Ich habe die [[Schnauze]] voll, ich gehe nach Hause.', 'Я сыт этим по горло, я иду домой.', 'I’ve had it up to here, I’m going home.')
    ], [['eine feuchte Schnauze', 'влажный нос', 'a wet nose'], ['die Schnauze voll haben', 'быть сытым по горло (груб.)', 'to be fed up (coarse)'], ['dem Hund die Schnauze abwischen', 'вытереть собаке морду', 'to wipe the dog’s muzzle']]),
    N('w10-leckerli', 'das', 'Leckerli', 'die Leckerlis', 'B2', 'лакомство (для животного)', 'treat (for an animal)', [
      ex('Für ein [[Leckerli]] macht er alles, ohne [[Leckerli]] nichts.', 'За лакомство он сделает всё, без лакомства — ничего.', 'He’ll do anything for a treat and nothing without one.'),
      ex('Belohne sie sofort mit einem [[Leckerli]], sonst versteht sie es nicht.', 'Награждай её лакомством сразу, иначе она не поймёт.', 'Reward her with a treat straight away, or she won’t understand.')
    ], [['ein Leckerli geben', 'дать лакомство', 'to give a treat'], ['mit Leckerlis belohnen', 'поощрять лакомствами', 'to reward with treats'], ['eine Tüte Leckerlis', 'пакетик лакомств', 'a bag of treats']]),
    N('w10-katzenklo', 'das', 'Katzenklo', 'die Katzenklos', 'B2', 'кошачий туалет, лоток', 'litter tray', [
      ex('Wer ist heute mit dem [[Katzenklo]] dran?', 'Чья сегодня очередь убирать лоток?', 'Whose turn is it to do the litter tray today?'),
      ex('Die Katze geht nicht aufs [[Katzenklo]], wenn es schmutzig ist.', 'Кошка не ходит в лоток, если он грязный.', 'The cat won’t use the litter tray if it’s dirty.')
    ], [['das Katzenklo sauber machen', 'чистить лоток', 'to clean the litter tray'], ['aufs Katzenklo gehen', 'ходить в лоток', 'to use the litter tray'], ['die Streu für das Katzenklo', 'наполнитель для лотка', 'the litter for the tray']]),
    N('w10-hundesteuer', 'die', 'Hundesteuer', 'die Hundesteuern', 'B2', 'налог на собаку', 'dog licence fee, dog tax', [
      ex('In Deutschland zahlt man für jeden Hund [[Hundesteuer]].', 'В Германии за каждую собаку платят налог.', 'In Germany you pay a tax for every dog.'),
      ex('Die [[Hundesteuer]] ist hier für den zweiten Hund doppelt so hoch.', 'За вторую собаку налог здесь вдвое выше.', 'Here the dog tax is twice as high for a second dog.')
    ], [['Hundesteuer zahlen', 'платить налог на собаку', 'to pay dog tax'], ['von der Hundesteuer befreit', 'освобождённый от налога на собаку', 'exempt from dog tax'], ['den Hund zur Hundesteuer anmelden', 'зарегистрировать собаку для уплаты налога', 'to register a dog for the dog tax']]),
    N('w10-tierschutz', 'der', 'Tierschutz', '', 'B2', 'защита животных', 'animal protection, animal welfare', [
      ex('Sie arbeitet ehrenamtlich im [[Tierschutz]].', 'Она волонтёр в организации по защите животных.', 'She does voluntary work in animal welfare.'),
      ex('Der Hund kommt aus dem [[Tierschutz]] und hat Angst vor Männern.', 'Собака взята через приютскую организацию и боится мужчин.', 'The dog comes from a rescue organisation and is afraid of men.')
    ], [['sich für den Tierschutz einsetzen', 'выступать за защиту животных', 'to campaign for animal welfare'], ['gegen den Tierschutz verstoßen', 'нарушать правила защиты животных', 'to violate animal protection rules'], ['ein Hund aus dem Tierschutz', 'собака из приюта', 'a rescue dog']]),
    N('w10-tierhaltung', 'die', 'Tierhaltung', '', 'B2', 'содержание животных', 'keeping of animals, animal husbandry', [
      ex('Laut Mietvertrag ist die [[Tierhaltung]] nur mit Zustimmung erlaubt.', 'По договору аренды держать животных можно только с согласия хозяина.', 'According to the lease, keeping animals is only allowed with permission.'),
      ex('Viele Kunden wollen wissen, wie die [[Tierhaltung]] auf dem Hof aussieht.', 'Многие покупатели хотят знать, как содержат животных на ферме.', 'Many customers want to know how the animals are kept on the farm.')
    ], [['artgerechte Tierhaltung', 'содержание с учётом потребностей вида', 'species-appropriate husbandry'], ['die Tierhaltung verbieten', 'запретить держать животных', 'to forbid the keeping of animals'], ['Fleisch aus ökologischer Tierhaltung', 'мясо с экологических ферм', 'organically farmed meat']]),
    N('w10-tierquaelerei', 'die', 'Tierquälerei', 'die Tierquälereien', 'B2', 'жестокое обращение с животными', 'cruelty to animals', [
      ex('Einen Hund im heißen Auto zu lassen, ist [[Tierquälerei]].', 'Оставлять собаку в раскалённой машине — это жестокость.', 'Leaving a dog in a hot car is cruelty.'),
      ex('Wegen [[Tierquälerei]] darf er keine Tiere mehr halten.', 'За жестокое обращение ему запретили держать животных.', 'He is no longer allowed to keep animals because of cruelty.')
    ], [['wegen Tierquälerei anzeigen', 'заявить о жестоком обращении с животными', 'to report for cruelty to animals'], ['an Tierquälerei grenzen', 'граничить с жестокостью к животным', 'to border on animal cruelty'], ['Tierquälerei ist strafbar', 'жестокость к животным наказуема', 'cruelty to animals is a crime']]),
    N('w10-kaninchen', 'das', 'Kaninchen', 'die Kaninchen', 'B2', 'кролик', 'rabbit', [
      ex('Ein [[Kaninchen]] sollte man nie allein halten.', 'Кролика нельзя держать в одиночку.', 'You should never keep a rabbit on its own.'),
      ex('Unsere [[Kaninchen]] haben ein Loch unter dem Zaun gegraben.', 'Наши кролики прорыли лаз под забором.', 'Our rabbits have dug a hole under the fence.')
    ], [['ein zahmes Kaninchen', 'ручной кролик', 'a tame rabbit'], ['Kaninchen züchten', 'разводить кроликов', 'to breed rabbits'], ['wie die Kaninchen', 'как кролики (быстро размножаться)', 'like rabbits']]),
    N('w10-schildkroete', 'die', 'Schildkröte', 'die Schildkröten', 'B1', 'черепаха', 'tortoise, turtle', [
      ex('Die [[Schildkröte]] ist älter als mein Vater.', 'Черепаха старше моего отца.', 'The tortoise is older than my father.'),
      ex('Eine [[Schildkröte]] kann man nicht nebenbei halten, sie wird achtzig.', 'Черепаху не заведёшь просто так: она проживёт восемьдесят лет.', 'You can’t just keep a tortoise on the side; it will live to be eighty.')
    ], [['der Panzer der Schildkröte', 'панцирь черепахи', 'the tortoise’s shell'], ['langsam wie eine Schildkröte', 'медленный, как черепаха', 'as slow as a tortoise'], ['eine Schildkröte überwintern', 'обеспечить черепахе зимовку', 'to overwinter a tortoise']]),
    N('w10-wellensittich', 'der', 'Wellensittich', 'die Wellensittiche', 'B2', 'волнистый попугайчик', 'budgie', [
      ex('Unser [[Wellensittich]] ahmt das Klingeln meines Handys nach.', 'Наш волнистый попугайчик подражает звонку моего телефона.', 'Our budgie imitates my ringtone.'),
      ex('[[Wellensittiche]] brauchen immer einen Partner.', 'Волнистым попугайчикам всегда нужна пара.', 'Budgies always need a companion.')
    ], [['ein blauer Wellensittich', 'голубой волнистый попугайчик', 'a blue budgie'], ['den Wellensittich fliegen lassen', 'выпускать попугайчика полетать', 'to let the budgie fly about'], ['ein Paar Wellensittiche', 'пара волнистых попугайчиков', 'a pair of budgies']]),
    N('w10-ziege', 'die', 'Ziege', 'die Ziegen', 'B2', 'коза', 'goat', [
      ex('Die [[Ziege]] hat meinen Fahrplan gefressen.', 'Коза съела моё расписание.', 'The goat ate my timetable.'),
      ex('Aus der Milch der [[Ziegen]] macht sie Käse.', 'Из молока коз она делает сыр.', 'She makes cheese from the goats’ milk.')
    ], [['eine Ziege melken', 'доить козу', 'to milk a goat'], ['eine dumme Ziege', 'глупая баба (бран.)', 'a silly cow (insult)'], ['eine Ziege halten', 'держать козу', 'to keep a goat']]),
    N('w10-esel', 'der', 'Esel', 'die Esel', 'B2', 'осёл', 'donkey', [
      ex('Der [[Esel]] blieb mitten auf dem Weg stehen und ging keinen Schritt weiter.', 'Осёл остановился посреди дороги и не сделал больше ни шагу.', 'The donkey stopped in the middle of the path and wouldn’t take another step.'),
      ex('Ich [[Esel]] habe den Schlüssel drinnen liegen lassen!', 'Вот я осёл, оставил ключ внутри!', 'What an idiot I am, I’ve left the key inside!')
    ], [['stur wie ein Esel', 'упрямый как осёл', 'as stubborn as a mule'], ['auf einem Esel reiten', 'ехать верхом на осле', 'to ride a donkey'], ['einen Esel beladen', 'нагрузить осла', 'to load a donkey']]),
    N('w10-gans', 'die', 'Gans', 'die Gänse', 'B2', 'гусь', 'goose', [
      ex('Die [[Gänse]] auf dem Hof sind lauter als jeder Wachhund.', 'Гуси во дворе громче любой сторожевой собаки.', 'The geese on the farm are louder than any guard dog.'),
      ex('Zu Weihnachten gibt es bei uns immer eine gebratene [[Gans]].', 'На Рождество у нас всегда жареный гусь.', 'We always have roast goose at Christmas.')
    ], [['eine Gans braten', 'жарить гуся', 'to roast a goose'], ['die Gänse ziehen nach Süden', 'гуси летят на юг', 'the geese are flying south'], ['eine dumme Gans', 'глупая гусыня (бран.)', 'a silly goose']]),
    N('w10-taube', 'die', 'Taube', 'die Tauben', 'B2', 'голубь', 'pigeon, dove', [
      ex('Auf dem Bahnhof laufen überall [[Tauben]] herum.', 'По вокзалу повсюду разгуливают голуби.', 'There are pigeons walking around all over the station.'),
      ex('Bitte füttern Sie die [[Tauben]] nicht.', 'Пожалуйста, не кормите голубей.', 'Please don’t feed the pigeons.')
    ], [['die Tauben verscheuchen', 'прогонять голубей', 'to shoo away the pigeons'], ['eine weiße Taube', 'белый голубь', 'a white dove'], ['die Taube als Symbol des Friedens', 'голубь как символ мира', 'the dove as a symbol of peace']]),
    N('w10-moewe', 'die', 'Möwe', 'die Möwen', 'B2', 'чайка', 'seagull', [
      ex('Eine [[Möwe]] hat mir das Fischbrötchen aus der Hand geklaut.', 'Чайка утащила у меня из рук булочку с рыбой.', 'A seagull stole the fish roll out of my hand.'),
      ex('Das Geschrei der [[Möwen]] weckt uns jeden Morgen.', 'Крик чаек будит нас каждое утро.', 'The seagulls’ cries wake us every morning.')
    ], [['die Möwen kreischen', 'чайки кричат', 'the seagulls are screeching'], ['eine freche Möwe', 'наглая чайка', 'a cheeky seagull'], ['die Möwen kreisen über dem Hafen', 'чайки кружат над портом', 'the seagulls are circling over the harbour']]),
    N('w10-biene', 'die', 'Biene', 'die Bienen', 'B1', 'пчела', 'bee', [
      ex('Ohne [[Bienen]] gäbe es kaum Äpfel.', 'Без пчёл почти не было бы яблок.', 'Without bees there would be hardly any apples.'),
      ex('Mein Nachbar hält [[Bienen]] auf dem Dach.', 'Мой сосед держит пчёл на крыше.', 'My neighbour keeps bees on the roof.')
    ], [['Bienen halten', 'держать пчёл', 'to keep bees'], ['von einer Biene gestochen werden', 'быть ужаленным пчелой', 'to be stung by a bee'], ['fleißig wie eine Biene', 'трудолюбивый как пчёлка', 'as busy as a bee']]),
    N('w10-muecke', 'die', 'Mücke', 'die Mücken', 'B1', 'комар', 'mosquito', [
      ex('Wegen einer einzigen [[Mücke]] habe ich die ganze Nacht nicht geschlafen.', 'Из-за одного-единственного комара я не спал всю ночь.', 'Because of a single mosquito I didn’t sleep all night.'),
      ex('Am See gibt es abends furchtbar viele [[Mücken]].', 'У озера по вечерам ужасно много комаров.', 'There are an awful lot of mosquitoes by the lake in the evenings.')
    ], [['von Mücken zerstochen', 'искусанный комарами', 'covered in mosquito bites'], ['aus einer Mücke einen Elefanten machen', 'делать из мухи слона', 'to make a mountain out of a molehill'], ['ein Mittel gegen Mücken', 'средство от комаров', 'a mosquito repellent']]),
    N('w10-schnecke', 'die', 'Schnecke', 'die Schnecken', 'B2', 'улитка, слизень; булочка-улитка', 'snail, slug; swirl-shaped pastry', [
      ex('Die [[Schnecken]] haben über Nacht den ganzen Salat gefressen.', 'За ночь улитки съели весь салат.', 'The slugs ate all the lettuce overnight.'),
      ex('Eine [[Schnecke]] mit Zimt, bitte, und einen Kaffee.', 'Булочку с корицей, пожалуйста, и кофе.', 'A cinnamon roll and a coffee, please.')
    ], [['im Tempo einer Schnecke', 'со скоростью улитки', 'at a snail’s pace'], ['die Schnecken aus dem Beet sammeln', 'собирать улиток с грядки', 'to pick the slugs out of the flower bed'], ['jemanden zur Schnecke machen', 'устроить кому-либо разнос', 'to tear a strip off somebody']]),
    N('w10-schlange', 'die', 'Schlange', 'die Schlangen', 'B1', 'змея; очередь', 'snake; queue', [
      ex('Die [[Schlange]] ist harmlos, sie hat mehr Angst als du.', 'Змея безобидна, она боится больше тебя.', 'The snake is harmless; it’s more frightened than you are.'),
      ex('Vor der Bäckerei stand eine lange [[Schlange]].', 'Перед булочной стояла длинная очередь.', 'There was a long queue outside the bakery.')
    ], [['eine giftige Schlange', 'ядовитая змея', 'a venomous snake'], ['in der Schlange stehen', 'стоять в очереди', 'to stand in a queue'], ['die Schlange häutet sich', 'змея сбрасывает кожу', 'the snake is shedding its skin']]),
    N('w10-floh', 'der', 'Floh', 'die Flöhe', 'B2', 'блоха', 'flea', [
      ex('Seit der Hund [[Flöhe]] hat, kratzt sich die ganze Familie.', 'С тех пор как у собаки блохи, чешется вся семья.', 'Ever since the dog got fleas, the whole family has been scratching.'),
      ex('Diese Tropfen schützen vier Wochen lang vor [[Flöhen]].', 'Эти капли защищают от блох четыре недели.', 'These drops protect against fleas for four weeks.')
    ], [['Flöhe haben', 'иметь блох', 'to have fleas'], ['ein Mittel gegen Flöhe', 'средство от блох', 'a flea treatment'], ['jemandem einen Floh ins Ohr setzen', 'заронить кому-либо навязчивую идею', 'to put an idea into somebody’s head']]),
    V('w10-kratzen', 'kratzen', ['kratzt', 'kratzte', 'hat gekratzt'], 'B2', 'царапать, чесать; колоться (о ткани)', 'to scratch; to be scratchy', [
      ex('Vorsicht, die Katze [[kratzt]], wenn man ihren Bauch anfasst.', 'Осторожно, кошка царапается, если трогать её живот.', 'Careful, the cat scratches if you touch her tummy.'),
      ex('Dieser Pullover [[kratzt]] furchtbar am Hals.', 'Этот свитер ужасно колется у шеи.', 'This jumper is terribly scratchy around the neck.')
    ], [['sich am Kopf kratzen', 'почесать голову', 'to scratch one’s head'], ['an der Tür kratzen', 'скрестись в дверь', 'to scratch at the door'], ['im Hals kratzen', 'першить в горле', 'to irritate one’s throat']]),
    V('w10-schnurren', 'schnurren', ['schnurrt', 'schnurrte', 'hat geschnurrt'], 'B2', 'мурлыкать', 'to purr', [
      ex('Sobald man sie krault, fängt sie an zu [[schnurren]].', 'Стоит её почесать, как она начинает мурлыкать.', 'As soon as you tickle her, she starts to purr.'),
      ex('Der Kater lag auf der Heizung und [[schnurrte]].', 'Кот лежал на батарее и мурлыкал.', 'The tomcat was lying on the radiator, purring.')
    ], [['zufrieden schnurren', 'довольно мурлыкать', 'to purr contentedly'], ['laut schnurren', 'громко мурлыкать', 'to purr loudly'], ['der Motor schnurrt', 'мотор мурлычет (работает ровно)', 'the engine is purring']]),
    V('w10-knurren', 'knurren', ['knurrt', 'knurrte', 'hat geknurrt'], 'B2', 'рычать; урчать', 'to growl; to rumble', [
      ex('Wenn der Hund [[knurrt]], solltest du stehen bleiben.', 'Если собака рычит, лучше остановиться.', 'If the dog growls, you should stand still.'),
      ex('Mitten in der Besprechung [[knurrte]] mir laut der Magen.', 'Посреди совещания у меня громко заурчал живот.', 'In the middle of the meeting my stomach rumbled loudly.')
    ], [['böse knurren', 'злобно рычать', 'to growl angrily'], ['der Magen knurrt', 'урчит в животе', 'one’s stomach is rumbling'], ['leise knurren', 'тихо рычать', 'to growl softly']]),
    V('w10-streunen', 'streunen', ['streunt', 'streunte', 'ist gestreunt'], 'B2', 'бродить, бродяжничать (о животных)', 'to roam, to stray', [
      ex('Nachts [[streunt]] der Kater durch die Gärten.', 'По ночам кот бродит по садам.', 'At night the tomcat roams through the gardens.'),
      ex('Um den Bahnhof [[streunen]] viele Hunde.', 'Вокруг вокзала бродит много собак.', 'A lot of dogs roam around the station.')
    ], [['ein streunender Hund', 'бродячая собака', 'a stray dog'], ['durch die Gegend streunen', 'бродить по округе', 'to roam the area'], ['streunende Katzen kastrieren', 'стерилизовать бродячих кошек', 'to neuter stray cats']]),
    V('w10-aussetzen', 'aussetzen', ['setzt aus', 'setzte aus', 'hat ausgesetzt'], 'B2', 'бросить (животное); делать перерыв; подвергать', 'to abandon; to skip, to pause; to expose', [
      ex('Jedes Jahr zu Ferienbeginn werden Tiere [[ausgesetzt]].', 'Каждый год с началом отпусков животных выбрасывают на улицу.', 'Every year at the start of the holidays, animals are abandoned.'),
      ex('Wer eine Sechs würfelt, muss eine Runde [[aussetzen]].', 'Кто выбросит шестёрку, пропускает ход.', 'If you throw a six, you have to miss a turn.')
    ], [['einen Hund aussetzen', 'бросить собаку на улице', 'to abandon a dog'], ['eine Runde aussetzen', 'пропустить ход', 'to miss a turn'], ['etwas an jemandem auszusetzen haben', 'находить в ком-либо недостатки', 'to find fault with somebody']]),
    V('w10-einschlaefern', 'einschläfern', ['schläfert ein', 'schläferte ein', 'hat eingeschläfert'], 'B2', 'усыпить (животное); усыплять', 'to put down, to put to sleep', [
      ex('Der alte Hund hatte Schmerzen, wir mussten ihn [[einschläfern]] lassen.', 'Старая собака мучилась от боли, нам пришлось её усыпить.', 'The old dog was in pain and we had to have him put down.'),
      ex('Seine Stimme hat eine [[einschläfernde]] Wirkung.', 'Его голос действует усыпляюще.', 'His voice has a soporific effect.')
    ], [['ein Tier einschläfern lassen', 'усыпить животное', 'to have an animal put down'], ['einschläfernd wirken', 'действовать усыпляюще', 'to have a soporific effect'], ['schmerzlos einschläfern', 'безболезненно усыпить', 'to put to sleep painlessly']]),
    V('w10-kastrieren', 'kastrieren', ['kastriert', 'kastrierte', 'hat kastriert'], 'B2', 'кастрировать, стерилизовать', 'to neuter', [
      ex('Der Kater ist geimpft und [[kastriert]].', 'Кот привит и кастрирован.', 'The tomcat has been vaccinated and neutered.'),
      ex('Der Tierarzt rät, die Katze [[kastrieren]] zu lassen, bevor sie rausdarf.', 'Ветеринар советует стерилизовать кошку, прежде чем выпускать её на улицу.', 'The vet recommends having the cat neutered before she’s allowed out.')
    ], [['einen Kater kastrieren lassen', 'кастрировать кота', 'to have a tomcat neutered'], ['geimpft und kastriert', 'привит и кастрирован', 'vaccinated and neutered'], ['kastrierte Tiere', 'стерилизованные животные', 'neutered animals']]),
    V('w10-reiten', 'reiten', ['reitet', 'ritt', 'ist geritten'], 'B1', 'ездить верхом', 'to ride (a horse)', [
      ex('Sie [[reitet]], seit sie sechs ist.', 'Она ездит верхом с шести лет.', 'She has been riding since she was six.'),
      ex('Wir sind drei Stunden am Strand entlang [[geritten]].', 'Мы три часа ехали верхом вдоль берега.', 'We rode along the beach for three hours.')
    ], [['auf einem Pferd reiten', 'ехать верхом на лошади', 'to ride a horse'], ['im Galopp reiten', 'скакать галопом', 'to ride at a gallop'], ['reiten lernen', 'учиться ездить верхом', 'to learn to ride']]),
    W('w10-gassi-gehen', 'phrase', 'Gassi gehen', 'B2', 'выгуливать собаку', 'to walk the dog', [
      ex('Um sechs Uhr morgens bei Regen [[Gassi]] zu [[gehen]], ist kein Vergnügen.', 'Гулять с собакой в шесть утра под дождём — то ещё удовольствие.', 'Walking the dog in the rain at six in the morning is no fun.'),
      ex('Wer [[geht]] heute mit dem Hund [[Gassi]]?', 'Кто сегодня гуляет с собакой?', 'Who’s walking the dog today?')
    ], [['mit dem Hund Gassi gehen', 'гулять с собакой', 'to walk the dog'], ['eine Runde Gassi gehen', 'выйти на круг с собакой', 'to take the dog round the block'], ['dreimal am Tag Gassi gehen', 'выгуливать три раза в день', 'to walk the dog three times a day']]),
    W('w10-stubenrein', 'adj', 'stubenrein', 'B2', 'приученный к туалету (о животном)', 'house-trained', [
      ex('Der Welpe ist erst nach vier Monaten [[stubenrein]] geworden.', 'Щенок приучился ходить на улицу только через четыре месяца.', 'It took the puppy four months to become house-trained.'),
      ex('Der Witz war leider nicht ganz [[stubenrein]].', 'Шутка, к сожалению, была не вполне приличной.', 'Unfortunately, the joke wasn’t quite clean.')
    ], [['noch nicht stubenrein sein', 'ещё не быть приученным к туалету', 'not to be house-trained yet'], ['ein stubenreiner Hund', 'собака, приученная к туалету', 'a house-trained dog'], ['ein nicht ganz stubenreiner Witz', 'не совсем приличный анекдот', 'a slightly dirty joke']]),
    W('w10-anhaenglich', 'adj', 'anhänglich', 'B2', 'привязчивый, ласковый', 'affectionate, clingy', [
      ex('Seit dem Umzug ist die Katze extrem [[anhänglich]].', 'После переезда кошка не отходит от нас ни на шаг.', 'Since the move the cat has been extremely clingy.'),
      ex('Er ist ein [[anhänglicher]] Hund, der nie allein sein will.', 'Это привязчивая собака, которая никогда не хочет оставаться одна.', 'He’s an affectionate dog who never wants to be alone.')
    ], [['ein anhängliches Tier', 'привязчивое животное', 'an affectionate animal'], ['sehr anhänglich sein', 'быть очень привязчивым', 'to be very affectionate'], ['ein anhängliches Kind', 'ребёнок, который не отпускает от себя', 'a clingy child']]),
    W('w10-verspielt', 'adj', 'verspielt', 'B2', 'игривый; затейливый', 'playful; ornate', [
      ex('Mit zwölf Jahren ist der Hund immer noch [[verspielt]].', 'В двенадцать лет пёс по-прежнему игривый.', 'At twelve the dog is still playful.'),
      ex('Die Lampe ist mir zu [[verspielt]], ich mag klare Formen.', 'Эта лампа для меня слишком вычурная, я люблю чёткие формы.', 'The lamp is too fussy for me; I like clear shapes.')
    ], [['eine verspielte Katze', 'игривая кошка', 'a playful cat'], ['jung und verspielt', 'молодой и игривый', 'young and playful'], ['ein verspieltes Muster', 'затейливый узор', 'a fanciful pattern']])
  ] });

  topic({ id: 'b2_music_photo', name: 'Music & Photography', level: 'b2', desc: 'Playing, singing and taking pictures: Saite, Refrain, üben, Stativ, unscharf.', scenario: { ru: 'мы собираем любительскую группу и ищем фотографа для афиши. Обсуди со мной репетиции, песни и съёмку.', en: 'We are starting an amateur band and need a photo for the poster. Discuss rehearsals, songs and the photo shoot with me.' } });
  GT.register({ tab: 'words', topic: 'b2_music_photo', items: [
    N('w10-instrument', 'das', 'Instrument', 'die Instrumente', 'B1', 'инструмент (музыкальный)', 'instrument', [
      ex('Spielst du ein [[Instrument]]?', 'Ты играешь на каком-нибудь инструменте?', 'Do you play an instrument?'),
      ex('Mit vierzig ein [[Instrument]] zu lernen, ist möglich, aber die Nachbarn leiden.', 'В сорок лет научиться играть на инструменте можно, но страдают соседи.', 'It’s possible to learn an instrument at forty, but the neighbours suffer.')
    ], [['ein Instrument spielen', 'играть на инструменте', 'to play an instrument'], ['ein Instrument stimmen', 'настраивать инструмент', 'to tune an instrument'], ['ein Instrument beherrschen', 'владеть инструментом', 'to have mastered an instrument']]),
    N('w10-klavier', 'das', 'Klavier', 'die Klaviere', 'B1', 'пианино, фортепиано', 'piano', [
      ex('Im Wohnzimmer steht ein [[Klavier]], auf dem niemand spielt.', 'В гостиной стоит пианино, на котором никто не играет.', 'There’s a piano in the living room that nobody plays.'),
      ex('Sie hat ihn am [[Klavier]] begleitet.', 'Она аккомпанировала ему на фортепиано.', 'She accompanied him on the piano.')
    ], [['Klavier spielen', 'играть на пианино', 'to play the piano'], ['am Klavier sitzen', 'сидеть за пианино', 'to sit at the piano'], ['das Klavier stimmen lassen', 'вызвать настройщика пианино', 'to have the piano tuned']]),
    N('w10-geige', 'die', 'Geige', 'die Geigen', 'B2', 'скрипка', 'violin', [
      ex('Mein Sohn übt seit einem Monat [[Geige]], wir tragen jetzt Ohrstöpsel.', 'Мой сын уже месяц упражняется на скрипке, мы теперь ходим в берушах.', 'My son has been practising the violin for a month; we now wear earplugs.'),
      ex('Die [[Geige]] gehörte schon seinem Urgroßvater.', 'Эта скрипка принадлежала ещё его прадеду.', 'The violin once belonged to his great-grandfather.')
    ], [['Geige spielen', 'играть на скрипке', 'to play the violin'], ['die erste Geige spielen', 'играть первую скрипку', 'to call the tune'], ['der Bogen der Geige', 'смычок скрипки', 'the violin bow']]),
    N('w10-schlagzeug', 'das', 'Schlagzeug', 'die Schlagzeuge', 'B2', 'ударная установка', 'drums, drum kit', [
      ex('Er wollte Gitarre lernen, aber die Band brauchte jemanden am [[Schlagzeug]].', 'Он хотел учиться играть на гитаре, но группе нужен был ударник.', 'He wanted to learn the guitar, but the band needed somebody on drums.'),
      ex('Ein [[Schlagzeug]] in einer Mietwohnung ist keine gute Idee.', 'Ударная установка в съёмной квартире — не лучшая идея.', 'A drum kit in a rented flat isn’t a good idea.')
    ], [['Schlagzeug spielen', 'играть на ударных', 'to play the drums'], ['am Schlagzeug sitzen', 'сидеть за ударными', 'to be on drums'], ['ein elektronisches Schlagzeug', 'электронная ударная установка', 'an electronic drum kit']]),
    N('w10-trompete', 'die', 'Trompete', 'die Trompeten', 'B2', 'труба (муз.)', 'trumpet', [
      ex('Punkt sechs spielt ein Mann vom Turm [[Trompete]].', 'Ровно в шесть с башни играет трубач.', 'At six on the dot a man plays the trumpet from the tower.'),
      ex('Für die [[Trompete]] braucht man vor allem Luft.', 'Для игры на трубе нужно прежде всего дыхание.', 'What you need most for the trumpet is breath.')
    ], [['Trompete spielen', 'играть на трубе', 'to play the trumpet'], ['in die Trompete blasen', 'дуть в трубу', 'to blow the trumpet'], ['ein Solo für Trompete', 'соло для трубы', 'a trumpet solo']]),
    N('w10-blockfloete', 'die', 'Blockflöte', 'die Blockflöten', 'B2', 'блокфлейта', 'recorder', [
      ex('Fast jedes Kind hier hat irgendwann [[Blockflöte]] gelernt.', 'Почти каждый ребёнок здесь когда-нибудь учился играть на блокфлейте.', 'Almost every child here has learned the recorder at some point.'),
      ex('Drei [[Blockflöten]] gleichzeitig sind eine Prüfung für die Eltern.', 'Три блокфлейты одновременно — испытание для родителей.', 'Three recorders at once are a test for the parents.')
    ], [['Blockflöte spielen', 'играть на блокфлейте', 'to play the recorder'], ['Unterricht auf der Blockflöte', 'уроки игры на блокфлейте', 'recorder lessons'], ['eine Blockflöte aus Holz', 'деревянная блокфлейта', 'a wooden recorder']]),
    N('w10-orgel', 'die', 'Orgel', 'die Orgeln', 'B2', 'орган (муз.)', 'organ (instrument)', [
      ex('Als die [[Orgel]] einsetzte, wurde es in der Kirche ganz still.', 'Когда зазвучал орган, в церкви стало совсем тихо.', 'When the organ started, the church went completely quiet.'),
      ex('Die [[Orgel]] hat über zweitausend Pfeifen.', 'В органе больше двух тысяч труб.', 'The organ has over two thousand pipes.')
    ], [['die Orgel spielen', 'играть на органе', 'to play the organ'], ['ein Konzert für Orgel', 'концерт для органа', 'an organ concerto'], ['die Orgel restaurieren', 'реставрировать орган', 'to restore the organ']]),
    N('w10-saite', 'die', 'Saite', 'die Saiten', 'B2', 'струна', 'string (of an instrument)', [
      ex('Mitten im Lied ist mir eine [[Saite]] gerissen.', 'Посреди песни у меня лопнула струна.', 'A string broke in the middle of the song.'),
      ex('Eine normale Gitarre hat sechs [[Saiten]].', 'У обычной гитары шесть струн.', 'An ordinary guitar has six strings.')
    ], [['eine Saite reißt', 'струна рвётся', 'a string breaks'], ['neue Saiten aufziehen', 'натянуть новые струны', 'to put on new strings'], ['andere Saiten aufziehen', 'взяться за дело построже', 'to take a tougher line']]),
    N('w10-taste', 'die', 'Taste', 'die Tasten', 'B1', 'клавиша, кнопка', 'key, button', [
      ex('Bei diesem Klavier klemmen zwei [[Tasten]].', 'У этого пианино западают две клавиши.', 'Two keys on this piano stick.'),
      ex('Drücken Sie bitte die [[Taste]] mit dem Stern.', 'Нажмите, пожалуйста, клавишу со звёздочкой.', 'Please press the star key.')
    ], [['eine Taste drücken', 'нажать клавишу', 'to press a key'], ['in die Tasten greifen', 'ударить по клавишам', 'to strike the keys'], ['die schwarzen Tasten', 'чёрные клавиши', 'the black keys']]),
    N('w10-note', 'die', 'Note', 'die Noten', 'B1', 'нота; оценка (в школе)', 'note; mark, grade', [
      ex('Ich spiele nach Gehör, [[Noten]] kann ich nicht lesen.', 'Я играю на слух, ноты читать не умею.', 'I play by ear; I can’t read music.'),
      ex('In Musik hatte er trotzdem immer eine gute [[Note]].', 'По музыке у него всё равно всегда была хорошая оценка.', 'All the same, he always had a good mark in music.')
    ], [['Noten lesen', 'читать ноты', 'to read music'], ['eine falsche Note', 'фальшивая нота', 'a wrong note'], ['eine schlechte Note bekommen', 'получить плохую оценку', 'to get a bad mark']]),
    N('w10-takt', 'der', 'Takt', 'die Takte', 'B2', 'такт; тактичность', 'beat, bar; tact', [
      ex('Klatsch einfach im [[Takt]] mit!', 'Просто хлопай в такт!', 'Just clap along to the beat!'),
      ex('Nach acht [[Takten]] setzt die Geige ein.', 'Через восемь тактов вступает скрипка.', 'After eight bars the violin comes in.')
    ], [['den Takt halten', 'держать такт', 'to keep time'], ['aus dem Takt kommen', 'сбиться с такта', 'to lose the beat'], ['im Takt der Musik', 'в такт музыке', 'in time to the music']]),
    N('w10-rhythmus', 'der', 'Rhythmus', 'die Rhythmen', 'B2', 'ритм', 'rhythm', [
      ex('Bei diesem [[Rhythmus]] kann keiner still sitzen.', 'Под этот ритм никто не усидит на месте.', 'Nobody can sit still with this rhythm.'),
      ex('Nach dem Urlaub finde ich schwer in meinen [[Rhythmus]] zurück.', 'После отпуска мне трудно вернуться в свой ритм.', 'After a holiday I find it hard to get back into my rhythm.')
    ], [['den Rhythmus halten', 'держать ритм', 'to keep the rhythm'], ['ein schneller Rhythmus', 'быстрый ритм', 'a fast rhythm'], ['aus dem Rhythmus kommen', 'сбиться с ритма', 'to lose the rhythm']]),
    N('w10-melodie', 'die', 'Melodie', 'die Melodien', 'B2', 'мелодия', 'melody, tune', [
      ex('Diese [[Melodie]] kenne ich, aber mir fällt der Titel nicht ein.', 'Эту мелодию я знаю, но не могу вспомнить название.', 'I know this tune, but I can’t think of the title.'),
      ex('Er pfiff auf dem Heimweg eine alte [[Melodie]].', 'По дороге домой он насвистывал старую мелодию.', 'On the way home he whistled an old tune.')
    ], [['eine eingängige Melodie', 'запоминающаяся мелодия', 'a catchy tune'], ['eine Melodie summen', 'напевать мелодию', 'to hum a tune'], ['die Melodie erkennen', 'узнать мелодию', 'to recognise the tune']]),
    N('w10-akkord', 'der', 'Akkord', 'die Akkorde', 'B2', 'аккорд; сдельная работа', 'chord; piecework', [
      ex('Mit drei [[Akkorden]] kann man schon Hunderte Lieder spielen.', 'С тремя аккордами можно сыграть уже сотни песен.', 'With three chords you can already play hundreds of songs.'),
      ex('In der Fabrik wurde im [[Akkord]] gearbeitet.', 'На фабрике работали сдельно.', 'At the factory they were on piecework.')
    ], [['einen Akkord greifen', 'взять аккорд', 'to play a chord'], ['im Akkord arbeiten', 'работать сдельно, в бешеном темпе', 'to do piecework'], ['der letzte Akkord', 'последний аккорд', 'the final chord']]),
    N('w10-refrain', 'der', 'Refrain', 'die Refrains', 'B2', 'припев', 'chorus, refrain', [
      ex('Den Text kenne ich nicht, aber beim [[Refrain]] singe ich mit.', 'Слов я не знаю, но на припеве подпеваю.', 'I don’t know the words, but I sing along with the chorus.'),
      ex('Der [[Refrain]] ging mir tagelang nicht aus dem Kopf.', 'Припев несколько дней не выходил у меня из головы.', 'I couldn’t get the chorus out of my head for days.')
    ], [['den Refrain mitsingen', 'подпевать на припеве', 'to sing along with the chorus'], ['ein eingängiger Refrain', 'запоминающийся припев', 'a catchy chorus'], ['den Refrain wiederholen', 'повторить припев', 'to repeat the chorus']]),
    N('w10-strophe', 'die', 'Strophe', 'die Strophen', 'B2', 'куплет, строфа', 'verse', [
      ex('Von der ersten [[Strophe]] kennt jeder den Text, von der zweiten niemand.', 'Слова первого куплета знают все, второго — никто.', 'Everyone knows the words of the first verse and nobody those of the second.'),
      ex('Das Gedicht hat vier [[Strophen]].', 'В стихотворении четыре строфы.', 'The poem has four verses.')
    ], [['die erste Strophe', 'первый куплет', 'the first verse'], ['eine Strophe auswendig können', 'знать куплет наизусть', 'to know a verse by heart'], ['ein Lied mit fünf Strophen', 'песня из пяти куплетов', 'a song with five verses']]),
    N('w10-ohrwurm', 'der', 'Ohrwurm', 'die Ohrwürmer', 'B2', 'навязчивая мелодия', 'catchy tune, earworm', [
      ex('Danke, jetzt habe ich den ganzen Tag einen [[Ohrwurm]].', 'Спасибо, теперь эта песня весь день будет крутиться у меня в голове.', 'Thanks, now I’ll have that tune stuck in my head all day.'),
      ex('Das Lied ist nicht gut, aber ein [[Ohrwurm]].', 'Песня так себе, но прилипчивая.', 'The song isn’t good, but it’s catchy.')
    ], [['einen Ohrwurm haben', 'не мочь отделаться от мелодии', 'to have a tune stuck in one’s head'], ['zum Ohrwurm werden', 'стать привязчивой мелодией', 'to become a catchy hit'], ['einen Ohrwurm loswerden', 'избавиться от навязчивой мелодии', 'to get rid of an earworm']]),
    N('w10-schlager', 'der', 'Schlager', 'die Schlager', 'B2', 'шлягер, эстрадная песня', 'German pop song, schlager', [
      ex('Bei der Hochzeit lief ein [[Schlager]] nach dem anderen.', 'На свадьбе один за другим крутили шлягеры.', 'At the wedding they played one schlager after another.'),
      ex('Angeblich mag niemand [[Schlager]], aber alle können den Text.', 'Шлягеры якобы никто не любит, но слова знают все.', 'Supposedly nobody likes schlager, but everyone knows the words.')
    ], [['einen Schlager singen', 'петь шлягер', 'to sing a schlager'], ['ein alter Schlager', 'старый шлягер', 'an old pop song'], ['die Schlager der Siebziger', 'шлягеры семидесятых', 'the pop songs of the seventies']]),
    N('w10-probe', 'die', 'Probe', 'die Proben', 'B2', 'репетиция; проба', 'rehearsal; sample, trial', [
      ex('Zur letzten [[Probe]] kam nur die Hälfte des Chors.', 'На последнюю репетицию пришла лишь половина хора.', 'Only half the choir turned up for the last rehearsal.'),
      ex('Der Arzt schickt die [[Probe]] ins Labor.', 'Врач отправляет пробу в лабораторию.', 'The doctor is sending the sample to the lab.')
    ], [['zur Probe kommen', 'прийти на репетицию', 'to come to the rehearsal'], ['auf Probe', 'на пробу, с испытательным сроком', 'on a trial basis'], ['jemanden auf die Probe stellen', 'испытывать кого-либо', 'to put somebody to the test']]),
    V('w10-proben', 'proben', ['probt', 'probte', 'hat geprobt'], 'B2', 'репетировать', 'to rehearse', [
      ex('Die Band [[probt]] jeden Donnerstag im Keller unter der Bäckerei.', 'Группа репетирует каждый четверг в подвале под булочной.', 'The band rehearses every Thursday in the cellar under the bakery.'),
      ex('Vor der Rede habe ich zweimal vor dem Spiegel [[geprobt]].', 'Перед речью я дважды отрепетировал её перед зеркалом.', 'I rehearsed twice in front of the mirror before the speech.')
    ], [['ein Stück proben', 'репетировать пьесу', 'to rehearse a play'], ['für den Auftritt proben', 'репетировать к выступлению', 'to rehearse for the performance'], ['den Ernstfall proben', 'отрабатывать действия на случай ЧП', 'to practise for an emergency']]),
    V('w10-ueben', 'üben', ['übt', 'übte', 'hat geübt'], 'B1', 'упражняться, тренироваться', 'to practise', [
      ex('Wenn du jeden Tag zehn Minuten [[übst]], reicht das völlig.', 'Если заниматься по десять минут каждый день, этого вполне хватит.', 'If you practise for ten minutes every day, that’s plenty.'),
      ex('Die schwierige Stelle habe ich hundertmal [[geübt]].', 'Трудное место я отрабатывал сто раз.', 'I’ve practised the difficult bit a hundred times.')
    ], [['täglich üben', 'упражняться ежедневно', 'to practise daily'], ['Kritik üben', 'критиковать', 'to voice criticism'], ['das Einparken üben', 'тренироваться парковаться', 'to practise parking']]),
    V('w10-komponieren', 'komponieren', ['komponiert', 'komponierte', 'hat komponiert'], 'B2', 'сочинять музыку', 'to compose', [
      ex('Sie [[komponiert]] am liebsten nachts.', 'Больше всего она любит сочинять музыку по ночам.', 'She prefers to compose at night.'),
      ex('Das Stück hat er mit nur elf Jahren [[komponiert]].', 'Эту пьесу он сочинил всего в одиннадцать лет.', 'He composed the piece when he was only eleven.')
    ], [['ein Stück komponieren', 'сочинить пьесу', 'to compose a piece'], ['Musik für Filme komponieren', 'писать музыку к фильмам', 'to compose film music'], ['am Klavier komponieren', 'сочинять за пианино', 'to compose at the piano']]),
    V('w10-summen', 'summen', ['summt', 'summte', 'hat gesummt'], 'B2', 'напевать без слов; жужжать', 'to hum; to buzz', [
      ex('Beim Abwaschen [[summt]] er immer dasselbe Lied.', 'Моя посуду, он всегда напевает одну и ту же песню.', 'He always hums the same song when he’s washing up.'),
      ex('Irgendwo im Zimmer [[summt]] eine Fliege.', 'Где-то в комнате жужжит муха.', 'A fly is buzzing somewhere in the room.')
    ], [['ein Lied summen', 'напевать песню', 'to hum a song'], ['leise vor sich hin summen', 'тихонько напевать себе под нос', 'to hum quietly to oneself'], ['die Bienen summen', 'пчёлы жужжат', 'the bees are buzzing']]),
    V('w10-pfeifen', 'pfeifen', ['pfeift', 'pfiff', 'hat gepfiffen'], 'B2', 'свистеть, насвистывать', 'to whistle', [
      ex('Mein Großvater konnte ganze Opern [[pfeifen]].', 'Мой дед мог насвистеть целую оперу.', 'My grandfather could whistle whole operas.'),
      ex('Der Schiedsrichter hat viel zu spät [[gepfiffen]].', 'Судья свистнул слишком поздно.', 'The referee blew the whistle far too late.')
    ], [['ein Lied pfeifen', 'насвистывать песню', 'to whistle a song'], ['auf etwas pfeifen', 'плевать на что-либо', 'not to give a damn about something'], ['durch die Finger pfeifen', 'свистеть в пальцы', 'to whistle through one’s fingers']]),
    V('w10-mitsingen', 'mitsingen', ['singt mit', 'sang mit', 'hat mitgesungen'], 'B2', 'подпевать', 'to sing along', [
      ex('Du musst nicht gut singen, du musst nur [[mitsingen]].', 'Не обязательно петь хорошо, надо просто подпевать.', 'You don’t have to sing well, you just have to sing along.'),
      ex('Beim letzten Lied hat der ganze Saal [[mitgesungen]].', 'Последнюю песню вместе с артистами пел весь зал.', 'The whole hall sang along with the last song.')
    ], [['laut mitsingen', 'громко подпевать', 'to sing along loudly'], ['im Chor mitsingen', 'петь в хоре', 'to sing in a choir'], ['zum Mitsingen', 'чтобы подпевать', 'to sing along to']]),
    N('w10-verstaerker', 'der', 'Verstärker', 'die Verstärker', 'B2', 'усилитель', 'amplifier', [
      ex('Dreh den [[Verstärker]] leiser, die Nachbarn klopfen schon.', 'Убавь усилитель, соседи уже стучат.', 'Turn the amplifier down; the neighbours are already banging on the wall.'),
      ex('Ohne [[Verstärker]] hört man die elektrische Gitarre kaum.', 'Без усилителя электрогитару почти не слышно.', 'Without an amplifier you can hardly hear an electric guitar.')
    ], [['den Verstärker aufdrehen', 'сделать усилитель громче', 'to turn up the amplifier'], ['an den Verstärker anschließen', 'подключить к усилителю', 'to connect to the amplifier'], ['ohne Verstärker spielen', 'играть без усилителя', 'to play without an amplifier']]),
    N('w10-kopfhoerer', 'der', 'Kopfhörer', 'die Kopfhörer', 'B2', 'наушники', 'headphones', [
      ex('Mit [[Kopfhörern]] hört er dich nicht, winke lieber.', 'В наушниках он тебя не слышит, лучше помаши.', 'He can’t hear you with his headphones on; wave instead.'),
      ex('Mein linker [[Kopfhörer]] ist schon wieder kaputt.', 'У меня опять сломался левый наушник.', 'My left earphone is broken again.')
    ], [['die Kopfhörer aufsetzen', 'надеть наушники', 'to put on one’s headphones'], ['kabellose Kopfhörer', 'беспроводные наушники', 'wireless headphones'], ['über Kopfhörer hören', 'слушать в наушниках', 'to listen through headphones']]),
    N('w10-schallplatte', 'die', 'Schallplatte', 'die Schallplatten', 'B2', 'пластинка', '(vinyl) record', [
      ex('Auf dem Flohmarkt habe ich drei [[Schallplatten]] für fünf Euro gekauft.', 'На барахолке я купил три пластинки за пять евро.', 'I bought three records for five euros at the flea market.'),
      ex('Die [[Schallplatte]] hat einen Kratzer und springt immer an derselben Stelle.', 'На пластинке царапина, и она всё время заедает в одном месте.', 'The record has a scratch and always jumps in the same place.')
    ], [['eine Schallplatte auflegen', 'поставить пластинку', 'to put on a record'], ['Schallplatten sammeln', 'собирать пластинки', 'to collect records'], ['eine zerkratzte Schallplatte', 'поцарапанная пластинка', 'a scratched record']]),
    N('w10-lautstaerke', 'die', 'Lautstärke', 'die Lautstärken', 'B2', 'громкость', 'volume', [
      ex('Bei dieser [[Lautstärke]] verstehe ich mein eigenes Wort nicht.', 'При такой громкости я сам себя не слышу.', 'I can’t hear myself speak at this volume.'),
      ex('Kannst du die [[Lautstärke]] ein bisschen runterdrehen?', 'Можешь немного убавить громкость?', 'Can you turn the volume down a bit?')
    ], [['die Lautstärke regeln', 'регулировать громкость', 'to adjust the volume'], ['in voller Lautstärke', 'на полной громкости', 'at full volume'], ['die Lautstärke reduzieren', 'уменьшить громкость', 'to reduce the volume']]),
    N('w10-tournee', 'die', 'Tournee', 'die Tourneen', 'B2', 'гастроли, турне', 'tour', [
      ex('Die Gruppe ist gerade auf [[Tournee]] durch Osteuropa.', 'Группа сейчас на гастролях по Восточной Европе.', 'The group is currently on tour in Eastern Europe.'),
      ex('Nach vierzig Konzerten endete die [[Tournee]] in Wien.', 'После сорока концертов турне завершилось в Вене.', 'After forty concerts the tour ended in Vienna.')
    ], [['auf Tournee gehen', 'отправиться на гастроли', 'to go on tour'], ['die Tournee absagen', 'отменить гастроли', 'to cancel the tour'], ['eine Tournee durch Europa', 'турне по Европе', 'a tour of Europe']]),
    N('w10-strassenmusiker', 'der', 'Straßenmusiker', 'die Straßenmusiker', 'B2', 'уличный музыкант', 'busker, street musician', [
      ex('Der [[Straßenmusiker]] vor dem Bahnhof spielt besser als mancher Profi.', 'Уличный музыкант у вокзала играет лучше иного профессионала.', 'The busker outside the station plays better than some professionals.'),
      ex('[[Straßenmusiker]] dürfen hier nur dreißig Minuten am selben Ort spielen.', 'Уличным музыкантам можно играть здесь на одном месте только полчаса.', 'Buskers may only play in one spot for thirty minutes here.')
    ], [['einem Straßenmusiker zuhören', 'слушать уличного музыканта', 'to listen to a busker'], ['als Straßenmusiker auftreten', 'выступать уличным музыкантом', 'to perform as a busker'], ['dem Straßenmusiker ein paar Münzen geben', 'дать уличному музыканту несколько монет', 'to give the busker a few coins']]),
    W('w10-musikalisch', 'adj', 'musikalisch', 'B2', 'музыкальный', 'musical', [
      ex('Die ganze Familie ist [[musikalisch]], nur ich nicht.', 'Вся семья музыкальная, только я нет.', 'The whole family is musical, except me.'),
      ex('Für die [[musikalische]] Unterhaltung sorgte ein Trio.', 'Музыкальное сопровождение обеспечило трио.', 'A trio provided the musical entertainment.')
    ], [['musikalisch begabt', 'музыкально одарённый', 'musically gifted'], ['die musikalische Begleitung', 'музыкальное сопровождение', 'the musical accompaniment'], ['ein musikalisches Talent', 'музыкальный талант', 'a musical talent']]),
    W('w10-verstimmt', 'adj', 'verstimmt', 'B2', 'расстроенный (об инструменте; о человеке)', 'out of tune; put out, disgruntled', [
      ex('Das Klavier ist so [[verstimmt]], dass es schon wieder modern klingt.', 'Пианино настолько расстроено, что звучит уже почти современно.', 'The piano is so out of tune that it almost sounds modern again.'),
      ex('Sie war [[verstimmt]], weil niemand sie gefragt hatte.', 'Она была раздосадована тем, что её никто не спросил.', 'She was put out because nobody had asked her.')
    ], [['ein verstimmtes Klavier', 'расстроенное пианино', 'an out-of-tune piano'], ['leicht verstimmt sein', 'быть слегка раздосадованным', 'to be slightly put out'], ['die Gitarre klingt verstimmt', 'гитара звучит расстроенно', 'the guitar sounds out of tune']]),
    N('w10-stativ', 'das', 'Stativ', 'die Stative', 'B2', 'штатив', 'tripod', [
      ex('Bei so wenig Licht geht es nicht ohne [[Stativ]].', 'При таком слабом свете без штатива не обойтись.', 'In such poor light you can’t manage without a tripod.'),
      ex('Er schleppte das [[Stativ]] auf den Gipfel und vergaß die Kamera.', 'Он затащил штатив на вершину и забыл камеру.', 'He lugged the tripod up to the summit and forgot the camera.')
    ], [['das Stativ aufstellen', 'установить штатив', 'to set up the tripod'], ['die Kamera auf das Stativ schrauben', 'прикрутить камеру к штативу', 'to screw the camera onto the tripod'], ['ein leichtes Stativ', 'лёгкий штатив', 'a lightweight tripod']]),
    N('w10-blitz', 'der', 'Blitz', 'die Blitze', 'B1', 'молния; вспышка', 'lightning; flash', [
      ex('Im Museum ist Fotografieren ohne [[Blitz]] erlaubt.', 'В музее можно фотографировать без вспышки.', 'In the museum you may take photos without flash.'),
      ex('Der [[Blitz]] hat in den alten Baum eingeschlagen.', 'Молния ударила в старое дерево.', 'Lightning struck the old tree.')
    ], [['mit Blitz fotografieren', 'снимать со вспышкой', 'to take photos with flash'], ['wie der Blitz', 'молниеносно', 'like lightning'], ['vom Blitz getroffen', 'поражённый молнией', 'struck by lightning']]),
    N('w10-belichtung', 'die', 'Belichtung', 'die Belichtungen', 'B2', 'экспозиция, выдержка', 'exposure', [
      ex('Bei längerer [[Belichtung]] sieht das Wasser aus wie Nebel.', 'При длинной выдержке вода похожа на туман.', 'With a longer exposure the water looks like mist.'),
      ex('Die [[Belichtung]] stellt die Kamera automatisch ein.', 'Экспозицию камера выставляет автоматически.', 'The camera sets the exposure automatically.')
    ], [['die Belichtung einstellen', 'настроить экспозицию', 'to set the exposure'], ['eine lange Belichtung', 'длинная выдержка', 'a long exposure'], ['die richtige Belichtung', 'правильная экспозиция', 'the correct exposure']]),
    N('w10-vordergrund', 'der', 'Vordergrund', 'die Vordergründe', 'B2', 'передний план', 'foreground', [
      ex('Im [[Vordergrund]] steht meine Tante, dahinter irgendwo der Eiffelturm.', 'На переднем плане моя тётя, а где-то за ней Эйфелева башня.', 'In the foreground is my aunt, and somewhere behind her the Eiffel Tower.'),
      ex('Für ihn steht das Geld nicht im [[Vordergrund]].', 'Для него деньги не на первом месте.', 'Money isn’t his main concern.')
    ], [['im Vordergrund stehen', 'стоять на первом плане', 'to be the main concern'], ['sich in den Vordergrund drängen', 'лезть на первый план', 'to push oneself to the fore'], ['in den Vordergrund rücken', 'выйти на первый план', 'to come to the fore']]),
    N('w10-motiv', 'das', 'Motiv', 'die Motive', 'B2', 'сюжет (снимка), мотив', 'subject, motif; motive', [
      ex('Die alte Brücke ist ein beliebtes [[Motiv]].', 'Старый мост — излюбленный сюжет для снимков.', 'The old bridge is a popular subject for photos.'),
      ex('Die Polizei kennt das [[Motiv]] des Täters noch nicht.', 'Полиция ещё не знает мотива преступника.', 'The police don’t know the culprit’s motive yet.')
    ], [['ein beliebtes Motiv', 'популярный сюжет', 'a popular subject'], ['ein Motiv suchen', 'искать сюжет для съёмки', 'to look for a subject'], ['das Motiv für die Tat', 'мотив преступления', 'the motive for the crime']]),
    N('w10-schnappschuss', 'der', 'Schnappschuss', 'die Schnappschüsse', 'B2', 'моментальный снимок', 'snapshot', [
      ex('Das beste Foto des Urlaubs war ein [[Schnappschuss]].', 'Лучшим фото отпуска оказался случайный снимок.', 'The best photo of the holiday was a snapshot.'),
      ex('Auf dem [[Schnappschuss]] haben alle die Augen zu.', 'На этом снимке у всех закрыты глаза.', 'Everyone has their eyes closed in the snapshot.')
    ], [['ein gelungener Schnappschuss', 'удачный моментальный снимок', 'a great snapshot'], ['einen Schnappschuss machen', 'сделать моментальный снимок', 'to take a snapshot'], ['ein zufälliger Schnappschuss', 'случайный снимок', 'a chance snapshot']]),
    N('w10-portraet', 'das', 'Porträt', 'die Porträts', 'B2', 'портрет', 'portrait', [
      ex('Für das [[Porträt]] musste sie zwei Stunden still sitzen.', 'Ради портрета ей пришлось два часа сидеть неподвижно.', 'She had to sit still for two hours for the portrait.'),
      ex('An der Wand hängen [[Porträts]] aller früheren Direktoren.', 'На стене висят портреты всех прежних директоров.', 'Portraits of all the former directors hang on the wall.')
    ], [['ein Porträt malen', 'писать портрет', 'to paint a portrait'], ['jemandem Porträt sitzen', 'позировать для портрета', 'to sit for a portrait'], ['ein Porträt in Schwarz-Weiß', 'чёрно-белый портрет', 'a black and white portrait']]),
    N('w10-speicherkarte', 'die', 'Speicherkarte', 'die Speicherkarten', 'B2', 'карта памяти', 'memory card', [
      ex('Die [[Speicherkarte]] ist voll, ich muss erst etwas löschen.', 'Карта памяти заполнена, сначала надо что-нибудь удалить.', 'The memory card is full; I have to delete something first.'),
      ex('Er hat die [[Speicherkarte]] mit allen Hochzeitsfotos verloren.', 'Он потерял карту памяти со всеми свадебными фотографиями.', 'He lost the memory card with all the wedding photos.')
    ], [['die Speicherkarte einlegen', 'вставить карту памяти', 'to insert the memory card'], ['Fotos auf der Speicherkarte', 'фото на карте памяти', 'photos on the memory card'], ['die Speicherkarte löschen', 'очистить карту памяти', 'to wipe the memory card']]),
    N('w10-akku', 'der', 'Akku', 'die Akkus', 'B1', 'аккумулятор', '(rechargeable) battery', [
      ex('Mein [[Akku]] ist gleich leer, hast du ein Ladekabel?', 'У меня сейчас сядет аккумулятор, есть зарядка?', 'My battery’s about to die; have you got a charging cable?'),
      ex('Bei Kälte hält der [[Akku]] der Kamera nur halb so lange.', 'На холоде аккумулятора камеры хватает вдвое меньше.', 'In the cold the camera battery lasts only half as long.')
    ], [['den Akku aufladen', 'зарядить аккумулятор', 'to charge the battery'], ['ein leerer Akku', 'севший аккумулятор', 'a flat battery'], ['den Akku wechseln', 'заменить аккумулятор', 'to change the battery']]),
    W('w10-unscharf', 'adj', 'unscharf', 'B2', 'нерезкий, размытый', 'blurred, out of focus', [
      ex('Das Bild ist leider [[unscharf]], man erkennt kein Gesicht.', 'Снимок, к сожалению, нерезкий, лиц не разобрать.', 'Unfortunately, the picture is blurred; you can’t make out any faces.'),
      ex('Der Hintergrund ist absichtlich [[unscharf]].', 'Фон размыт намеренно.', 'The background is deliberately out of focus.')
    ], [['ein unscharfes Foto', 'нерезкое фото', 'a blurred photo'], ['unscharf sehen', 'видеть нечётко', 'to have blurred vision'], ['am Rand unscharf', 'размытый по краям', 'blurred at the edges']]),
    W('w10-verwackelt', 'adj', 'verwackelt', 'B2', 'смазанный (о снимке)', 'blurred (from camera shake)', [
      ex('Er hat so gelacht, dass alle Fotos [[verwackelt]] sind.', 'Он так смеялся, что все снимки вышли смазанными.', 'He was laughing so much that all the photos are shaky.'),
      ex('Das Video ist [[verwackelt]], aber man hört wenigstens den Ton.', 'Видео трясётся, но хотя бы слышно звук.', 'The video is shaky, but at least you can hear the sound.')
    ], [['ein verwackeltes Bild', 'смазанный снимок', 'a shaky picture'], ['völlig verwackelt', 'совершенно смазанный', 'completely blurred'], ['verwackelte Aufnahmen', 'смазанные кадры', 'shaky shots']]),
    V('w10-knipsen', 'knipsen', ['knipst', 'knipste', 'hat geknipst'], 'B2', 'щёлкать, фотографировать (разг.)', 'to snap (photos)', [
      ex('Sie [[knipst]] jedes Essen, bevor sie es anrührt.', 'Она фотографирует каждое блюдо, прежде чем к нему притронуться.', 'She snaps every meal before she touches it.'),
      ex('Im Urlaub haben wir über tausend Bilder [[geknipst]].', 'В отпуске мы нащёлкали больше тысячи снимков.', 'We snapped over a thousand pictures on holiday.')
    ], [['ein Foto knipsen', 'щёлкнуть фото', 'to snap a photo'], ['wild drauflosknipsen', 'щёлкать всё подряд', 'to snap away'], ['mit dem Handy knipsen', 'фотографировать на телефон', 'to take pictures with one’s phone']]),
    V('w10-zuschneiden', 'zuschneiden', ['schneidet zu', 'schnitt zu', 'hat zugeschnitten'], 'B2', 'обрезать (фото), раскроить', 'to crop, to cut to size', [
      ex('Wenn du das Bild [[zuschneidest]], sieht man den Mülleimer nicht mehr.', 'Если обрезать снимок, мусорного бака не будет видно.', 'If you crop the picture, you won’t see the bin any more.'),
      ex('Im Baumarkt hat man mir das Brett gleich [[zugeschnitten]].', 'В строительном магазине мне сразу отпилили доску по размеру.', 'At the DIY store they cut the board to size for me straight away.')
    ], [['ein Foto zuschneiden', 'обрезать фото', 'to crop a photo'], ['passend zuschneiden', 'отрезать точно по размеру', 'to cut to fit'], ['auf jemanden zugeschnitten', 'рассчитанный на кого-либо', 'tailored to somebody']]),
    V('w10-vergroessern', 'vergrößern', ['vergrößert', 'vergrößerte', 'hat vergrößert'], 'B1', 'увеличивать', 'to enlarge', [
      ex('Ich möchte dieses Foto [[vergrößern]] lassen.', 'Я хочу увеличить эту фотографию.', 'I’d like to have this photo enlarged.'),
      ex('Der Verein will den Probenraum [[vergrößern]].', 'Клуб хочет расширить репетиционный зал.', 'The club wants to enlarge the rehearsal room.')
    ], [['ein Foto vergrößern', 'увеличить фото', 'to enlarge a photo'], ['stark vergrößert', 'сильно увеличенный', 'greatly enlarged'], ['die Wohnung vergrößern', 'расширить квартиру', 'to extend the flat']]),
    V('w10-einrahmen', 'einrahmen', ['rahmt ein', 'rahmte ein', 'hat eingerahmt'], 'B2', 'вставить в рамку', 'to frame', [
      ex('Das Bild lasse ich [[einrahmen]] und schenke es meiner Mutter.', 'Эту картину я отдам вставить в рамку и подарю маме.', 'I’m going to have the picture framed and give it to my mother.'),
      ex('Seine erste Rechnung hat er [[eingerahmt]] und aufgehängt.', 'Свой первый счёт он вставил в рамку и повесил на стену.', 'He framed his first invoice and hung it up.')
    ], [['ein Bild einrahmen', 'вставить картину в рамку', 'to frame a picture'], ['schön eingerahmt', 'красиво оформленный в рамку', 'nicely framed'], ['ein Foto einrahmen lassen', 'отдать фото вставить в рамку', 'to have a photo framed']]),
    N('w10-gegenlicht', 'das', 'Gegenlicht', '', 'B2', 'контровой свет, съёмка против света', 'backlight', [
      ex('Im [[Gegenlicht]] sieht man von euch nur die Umrisse.', 'Против света от вас видны только силуэты.', 'Against the light, only your outlines are visible.'),
      ex('Bei [[Gegenlicht]] solltest du den Blitz benutzen.', 'При съёмке против света лучше использовать вспышку.', 'If the light is behind your subject, you should use the flash.')
    ], [['im Gegenlicht fotografieren', 'снимать против света', 'to take photos against the light'], ['bei starkem Gegenlicht', 'при сильном встречном свете', 'with strong backlight'], ['eine Aufnahme im Gegenlicht', 'снимок против света', 'a backlit shot']])
  ] });

  // Existing cards that belong to these topics too.
  [
    ['w7-tierheim', 'b2_pets'],
    ['w7-pfote', 'b2_pets'],
    ['w7-fell', 'b2_pets'],
    ['w6-streicheln', 'b2_pets'],
    ['w7-bellen', 'b2_pets'],
    ['b1-g2-beissen', 'b2_pets'],
    ['w7-zahm', 'b2_pets'],
    ['w8-zutraulich', 'b2_pets'],
    ['w7-scheu', 'b2_pets'],
    ['w7-zuechten', 'b2_pets'],
    ['w7-artgerecht', 'b2_pets'],
    ['b2-d23-chor', 'b2_music_photo'],
    ['b1-m3-orchester', 'b2_music_photo'],
    ['b2-d23-dirigent', 'b2_music_photo'],
    ['b2-d23-komponist', 'b2_music_photo'],
    ['b2-d23-zugabe', 'b2_music_photo'],
    ['b2-kultur-buehne', 'b2_music_photo'],
    ['b1-g2-lautsprecher', 'b2_music_photo'],
    ['b1-leisure-konzert', 'b2_music_photo'],
    ['w8-bildbearbeitung', 'b2_music_photo'],
    ['w9-hintergrund', 'b2_music_photo'],
    ['b1-g2-fotografieren', 'b2_music_photo']
  ].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
})();
