/* English B1 core words: common nouns. Every new card has two examples and three collocations.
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
  /** New Words topic: placed after the last B1 topic (Society), in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.length;
    list.forEach(function (x, i) { if (x.id === 'society' || /^b1_core_/.test(x.id)) at = i + 1; });
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b1_core_nouns', name: 'Common Nouns: Things & Places', level: 'b1', desc: 'Ordinary words for things, places and people: gate, edge, equipment, owner, valley.', scenario: { ru: 'мы собираемся в поход на выходные. Обсуди со мной маршрут, снаряжение, погоду и безопасность.', de: 'Wir planen eine Wanderung am Wochenende. Besprich mit mir Strecke, Ausrüstung, Wetter und Sicherheit.' } });
  GT.register({ tab: 'words', topic: 'b1_core_nouns', items: [
    N('en:w11:assistant', 'assistant', 'assistants', 'B1', 'помощник, ассистент', 'der Assistent, die Hilfskraft', [
      ex('Her [[assistant]] knows everything, including where her glasses are.', 'Её помощник знает всё, даже где её очки.', 'Ihr Assistent weiß alles, sogar, wo ihre Brille liegt.'),
      ex('He works as a teaching [[assistant]] at the local school.', 'Он работает помощником учителя в местной школе.', 'Er arbeitet als Unterrichtsassistent an der örtlichen Schule.')
    ], [['a personal assistant', 'личный помощник', 'ein persönlicher Assistent'], ['a shop assistant', 'продавец', 'ein Verkäufer'], ['assistant manager', 'заместитель управляющего', 'stellvertretender Geschäftsführer']]),
    N('en:w11:brain', 'brain', 'brains', 'B1', 'мозг; ум', 'das Gehirn; der Verstand', [
      ex('My [[brain]] doesn’t start working before ten.', 'Мой мозг не включается раньше десяти.', 'Mein Gehirn fängt nicht vor zehn an zu arbeiten.'),
      ex('The [[brain]] uses about a fifth of our energy.', 'Мозг расходует около пятой части нашей энергии.', 'Das Gehirn verbraucht etwa ein Fünftel unserer Energie.')
    ], [['use your brain', 'пошевелить мозгами', 'sein Hirn benutzen'], ['the human brain', 'человеческий мозг', 'das menschliche Gehirn'], ['brain damage', 'повреждение мозга', 'ein Hirnschaden']]),
    N('en:w11:button', 'button', 'buttons', 'B1', 'кнопка; пуговица', 'der Knopf, die Taste', [
      ex('Don’t press the red [[button]].', 'Не нажимай красную кнопку.', 'Drück nicht auf den roten Knopf.'),
      ex('There’s a [[button]] missing on your shirt.', 'У тебя на рубашке не хватает пуговицы.', 'An deinem Hemd fehlt ein Knopf.')
    ], [['press a button', 'нажать кнопку', 'einen Knopf drücken'], ['sew on a button', 'пришить пуговицу', 'einen Knopf annähen'], ['at the touch of a button', 'одним нажатием кнопки', 'auf Knopfdruck']]),
    N('en:w11:capital', 'capital', 'capitals', 'B1', 'столица; капитал; заглавная буква', 'die Hauptstadt; das Kapital; der Großbuchstabe', [
      ex('Canberra is the [[capital]] of Australia, whatever Sydney thinks.', 'Столица Австралии — Канберра, что бы ни думал Сидней.', 'Canberra ist die Hauptstadt Australiens, egal was Sydney denkt.'),
      ex('Please write your name in [[capitals]].', 'Пожалуйста, напишите имя заглавными буквами.', 'Bitte schreiben Sie Ihren Namen in Großbuchstaben.')
    ], [['the capital of Poland', 'столица Польши', 'die Hauptstadt Polens'], ['a capital letter', 'заглавная буква', 'ein Großbuchstabe'], ['raise capital', 'привлечь капитал', 'Kapital beschaffen']]),
    N('en:w11:chain', 'chain', 'chains', 'B1', 'цепь, цепочка; сеть (магазинов)', 'die Kette', [
      ex('She wears her grandmother’s ring on a [[chain]].', 'Она носит бабушкино кольцо на цепочке.', 'Sie trägt den Ring ihrer Großmutter an einer Kette.'),
      ex('The hotel belongs to a large [[chain]].', 'Отель принадлежит крупной сети.', 'Das Hotel gehört zu einer großen Kette.')
    ], [['a gold chain', 'золотая цепочка', 'eine goldene Kette'], ['a hotel chain', 'сеть отелей', 'eine Hotelkette'], ['a chain of events', 'цепь событий', 'eine Kette von Ereignissen']]),
    N('en:w11:countryside', 'countryside', '', 'B1', 'сельская местность, природа', 'das Land, die ländliche Gegend', [
      ex('We moved to the [[countryside]] for the peace and got a rooster.', 'Мы переехали за город ради тишины и получили петуха.', 'Wir sind wegen der Ruhe aufs Land gezogen und haben einen Hahn bekommen.'),
      ex('The train goes through beautiful [[countryside]].', 'Поезд идёт по красивой местности.', 'Der Zug fährt durch eine wunderschöne Landschaft.')
    ], [['in the countryside', 'за городом', 'auf dem Land'], ['the surrounding countryside', 'окрестности', 'die ländliche Umgebung'], ['open countryside', 'открытая местность', 'freies Land']]),
    N('en:w11:crew', 'crew', 'crews', 'B1', 'экипаж; бригада, съёмочная группа', 'die Crew, die Mannschaft', [
      ex('The [[crew]] served coffee while the plane waited for two hours.', 'Пока самолёт два часа стоял, экипаж разносил кофе.', 'Die Crew servierte Kaffee, während das Flugzeug zwei Stunden wartete.'),
      ex('A film [[crew]] has blocked our street again.', 'Съёмочная группа опять перекрыла нашу улицу.', 'Ein Filmteam hat wieder unsere Straße gesperrt.')
    ], [['a film crew', 'съёмочная группа', 'ein Filmteam'], ['crew members', 'члены экипажа', 'Besatzungsmitglieder'], ['the cabin crew', 'бортпроводники', 'das Kabinenpersonal']]),
    N('en:w11:desert', 'desert', 'deserts', 'B1', 'пустыня', 'die Wüste', [
      ex('It gets surprisingly cold in the [[desert]] at night.', 'Ночью в пустыне на удивление холодно.', 'Nachts wird es in der Wüste erstaunlich kalt.'),
      ex('They drove across the [[desert]] for three days.', 'Они три дня ехали через пустыню.', 'Sie fuhren drei Tage lang durch die Wüste.')
    ], [['in the desert', 'в пустыне', 'in der Wüste'], ['cross the desert', 'пересечь пустыню', 'die Wüste durchqueren'], ['a desert island', 'необитаемый остров', 'eine einsame Insel']]),
    N('en:w11:dirt', 'dirt', '', 'B1', 'грязь; земля', 'der Schmutz, der Dreck', [
      ex('The dog brought half the garden’s [[dirt]] into the kitchen.', 'Собака притащила на кухню полсада земли.', 'Der Hund hat den Dreck des halben Gartens in die Küche getragen.'),
      ex('I can’t get the [[dirt]] off these shoes.', 'Не могу отчистить грязь с этих ботинок.', 'Ich bekomme den Schmutz nicht von diesen Schuhen ab.')
    ], [['covered in dirt', 'весь в грязи', 'voller Dreck'], ['dirt under your nails', 'грязь под ногтями', 'Schmutz unter den Nägeln'], ['a dirt road', 'грунтовая дорога', 'eine unbefestigte Straße']]),
    N('en:w11:disease', 'disease', 'diseases', 'B1', 'болезнь, заболевание', 'die Krankheit', [
      ex('The [[disease]] is rare but easy to treat.', 'Болезнь редкая, но хорошо лечится.', 'Die Krankheit ist selten, aber gut behandelbar.'),
      ex('Smoking can cause heart [[disease]].', 'Курение может вызвать болезни сердца.', 'Rauchen kann zu Herzkrankheiten führen.')
    ], [['heart disease', 'болезнь сердца', 'eine Herzkrankheit'], ['a rare disease', 'редкое заболевание', 'eine seltene Krankheit'], ['prevent disease', 'предотвращать болезни', 'Krankheiten vorbeugen']]),
    N('en:w11:edge', 'edge', 'edges', 'B1', 'край', 'der Rand, die Kante', [
      ex('Don’t stand so close to the [[edge]].', 'Не стой так близко к краю.', 'Steh nicht so nah am Rand.'),
      ex('He was sitting on the [[edge]] of the bed, looking for his other sock.', 'Он сидел на краю кровати и искал второй носок.', 'Er saß auf der Bettkante und suchte seine andere Socke.')
    ], [['the edge of the table', 'край стола', 'die Tischkante'], ['on the edge of town', 'на окраине города', 'am Stadtrand'], ['a sharp edge', 'острый край', 'eine scharfe Kante']]),
    N('en:w11:electricity', 'electricity', '', 'B1', 'электричество', 'der Strom, die Elektrizität', [
      ex('The [[electricity]] went off just before the end of the match.', 'Электричество отключили прямо перед концом матча.', 'Der Strom fiel kurz vor Ende des Spiels aus.'),
      ex('We use much less [[electricity]] in summer.', 'Летом мы тратим намного меньше электричества.', 'Im Sommer verbrauchen wir viel weniger Strom.')
    ], [['an electricity bill', 'счёт за электричество', 'eine Stromrechnung'], ['save electricity', 'экономить электричество', 'Strom sparen'], ['run on electricity', 'работать от электричества', 'mit Strom laufen']]),
    N('en:w11:enemy', 'enemy', 'enemies', 'B1', 'враг', 'der Feind', [
      ex('He has no [[enemies]], but his friends don’t like him much.', 'Врагов у него нет, но друзья его не очень любят.', 'Er hat keine Feinde, aber seine Freunde mögen ihn nicht besonders.'),
      ex('The snail is a gardener’s worst [[enemy]].', 'Улитка — злейший враг садовода.', 'Die Schnecke ist der schlimmste Feind des Gärtners.')
    ], [['make enemies', 'нажить врагов', 'sich Feinde machen'], ['an old enemy', 'старый враг', 'ein alter Feind'], ['your own worst enemy', 'сам себе злейший враг', 'sich selbst der größte Feind']]),
    N('en:w11:energy', 'energy', 'energies', 'B1', 'энергия, силы', 'die Energie', [
      ex('Where do children get all that [[energy]] from?', 'Откуда у детей столько энергии?', 'Woher nehmen Kinder nur all diese Energie?'),
      ex('I haven’t got the [[energy]] to argue.', 'У меня нет сил спорить.', 'Mir fehlt die Energie zum Streiten.')
    ], [['save energy', 'экономить энергию', 'Energie sparen'], ['full of energy', 'полный сил', 'voller Energie'], ['solar energy', 'солнечная энергия', 'Sonnenenergie']]),
    N('en:w11:engine', 'engine', 'engines', 'B1', 'двигатель, мотор', 'der Motor', [
      ex('Turn the [[engine]] off while you’re waiting.', 'Выключи двигатель, пока ждёшь.', 'Schalt den Motor aus, während du wartest.'),
      ex('The [[engine]] makes a noise like an angry cat.', 'Мотор издаёт звуки, как злая кошка.', 'Der Motor klingt wie eine wütende Katze.')
    ], [['start the engine', 'завести двигатель', 'den Motor starten'], ['engine trouble', 'неполадки с двигателем', 'Motorprobleme'], ['a fire engine', 'пожарная машина', 'ein Feuerwehrauto']]),
    N('en:w11:entrance', 'entrance', 'entrances', 'B1', 'вход', 'der Eingang', [
      ex('I’ll meet you at the main [[entrance]].', 'Встретимся у главного входа.', 'Wir treffen uns am Haupteingang.'),
      ex('Somebody has parked in front of the [[entrance]].', 'Кто-то припарковался перед входом.', 'Jemand hat vor dem Eingang geparkt.')
    ], [['the main entrance', 'главный вход', 'der Haupteingang'], ['an entrance fee', 'плата за вход', 'das Eintrittsgeld'], ['an entrance exam', 'вступительный экзамен', 'eine Aufnahmeprüfung']]),
    N('en:w11:equipment', 'equipment', '', 'B1', 'оборудование, снаряжение', 'die Ausrüstung, die Geräte', [
      ex('He bought all the [[equipment]] and has been camping once.', 'Он купил всё снаряжение и ходил в поход один раз.', 'Er hat die ganze Ausrüstung gekauft und war einmal zelten.'),
      ex('The hospital needs new [[equipment]].', 'Больнице нужно новое оборудование.', 'Das Krankenhaus braucht neue Geräte.')
    ], [['a piece of equipment', 'прибор, единица оборудования', 'ein Gerät'], ['sports equipment', 'спортивный инвентарь', 'Sportgeräte'], ['office equipment', 'офисная техника', 'Büroausstattung']]),
    N('en:w11:explosion', 'explosion', 'explosions', 'B1', 'взрыв', 'die Explosion', [
      ex('The [[explosion]] could be heard ten miles away.', 'Взрыв было слышно за десять миль.', 'Die Explosion war zehn Meilen weit zu hören.'),
      ex('Nobody was hurt in the [[explosion]].', 'При взрыве никто не пострадал.', 'Bei der Explosion wurde niemand verletzt.')
    ], [['a loud explosion', 'громкий взрыв', 'eine laute Explosion'], ['cause an explosion', 'вызвать взрыв', 'eine Explosion verursachen'], ['a gas explosion', 'взрыв газа', 'eine Gasexplosion']]),
    N('en:w11:fence', 'fence', 'fences', 'B1', 'забор, ограда', 'der Zaun', [
      ex('Our dog can jump over any [[fence]].', 'Наша собака перепрыгнет через любой забор.', 'Unser Hund springt über jeden Zaun.'),
      ex('They painted the [[fence]] three times and still hate the colour.', 'Они трижды красили забор и всё равно ненавидят этот цвет.', 'Sie haben den Zaun dreimal gestrichen und hassen die Farbe noch immer.')
    ], [['climb over the fence', 'перелезть через забор', 'über den Zaun klettern'], ['a wooden fence', 'деревянный забор', 'ein Holzzaun'], ['put up a fence', 'поставить забор', 'einen Zaun aufstellen']]),
    N('en:w11:flag', 'flag', 'flags', 'B1', 'флаг', 'die Flagge, die Fahne', [
      ex('There’s a [[flag]] on the roof when the mayor is in.', 'Когда мэр на месте, на крыше висит флаг.', 'Wenn der Bürgermeister da ist, weht auf dem Dach eine Flagge.'),
      ex('Children were waving little [[flags]].', 'Дети махали маленькими флажками.', 'Kinder schwenkten kleine Fähnchen.')
    ], [['wave a flag', 'махать флагом', 'eine Fahne schwenken'], ['the national flag', 'государственный флаг', 'die Nationalflagge'], ['fly a flag', 'вывесить флаг', 'eine Flagge hissen']]),
    N('en:w11:fuel', 'fuel', 'fuels', 'B1', 'топливо, горючее', 'der Kraftstoff, der Brennstoff', [
      ex('We ran out of [[fuel]] five hundred metres from the petrol station.', 'Топливо кончилось в пятистах метрах от заправки.', 'Fünfhundert Meter vor der Tankstelle ging uns der Sprit aus.'),
      ex('Wood is still the cheapest [[fuel]] around here.', 'Дрова здесь по-прежнему самое дешёвое топливо.', 'Holz ist hier immer noch der billigste Brennstoff.')
    ], [['run out of fuel', 'остаться без топлива', 'keinen Sprit mehr haben'], ['fuel prices', 'цены на топливо', 'die Spritpreise'], ['add fuel to the fire', 'подлить масла в огонь', 'Öl ins Feuer gießen']]),
    N('en:w11:gate', 'gate', 'gates', 'B1', 'ворота, калитка; выход (на посадку)', 'das Tor; das Gate', [
      ex('Please close the [[gate]], or the sheep will visit the neighbours.', 'Закрывайте калитку, а то овцы уйдут в гости к соседям.', 'Bitte das Tor schließen, sonst besuchen die Schafe die Nachbarn.'),
      ex('Our flight leaves from [[gate]] twelve.', 'Наш рейс отправляется от выхода двенадцать.', 'Unser Flug geht von Gate zwölf.')
    ], [['the garden gate', 'садовая калитка', 'das Gartentor'], ['the school gate', 'школьные ворота', 'das Schultor'], ['a gate number', 'номер выхода', 'die Gate-Nummer']]),
    N('en:w11:guard', 'guard', 'guards', 'B1', 'охранник; охрана', 'der Wächter, das Sicherheitspersonal', [
      ex('The [[guard]] at the museum has seen the same painting for twenty years.', 'Охранник музея двадцать лет смотрит на одну и ту же картину.', 'Der Museumswärter sieht seit zwanzig Jahren dasselbe Bild.'),
      ex('There are two [[guards]] at the door.', 'У двери стоят два охранника.', 'An der Tür stehen zwei Wachleute.')
    ], [['a security guard', 'охранник', 'ein Wachmann'], ['be on guard', 'быть начеку, стоять на страже', 'auf der Hut sein, Wache stehen'], ['a prison guard', 'тюремный охранник', 'ein Gefängniswärter']]),
    N('en:w11:height', 'height', 'heights', 'B1', 'рост; высота', 'die Größe; die Höhe', [
      ex('We’re the same [[height]], but she wears heels.', 'Мы одного роста, но она на каблуках.', 'Wir sind gleich groß, aber sie trägt Absätze.'),
      ex('I’m afraid of [[heights]], so I’ll wait down here.', 'Я боюсь высоты, поэтому подожду внизу.', 'Ich habe Höhenangst, also warte ich hier unten.')
    ], [['of average height', 'среднего роста', 'mittelgroß'], ['be afraid of heights', 'бояться высоты', 'Höhenangst haben'], ['the height of the building', 'высота здания', 'die Höhe des Gebäudes']]),
    N('en:w11:hole', 'hole', 'holes', 'B1', 'дыра, отверстие; яма', 'das Loch', [
      ex('There’s a [[hole]] in my pocket and my keys are gone.', 'У меня дыра в кармане, и ключи пропали.', 'Ich habe ein Loch in der Tasche und die Schlüssel sind weg.'),
      ex('The dog has dug another [[hole]] in the lawn.', 'Собака выкопала на газоне ещё одну яму.', 'Der Hund hat noch ein Loch in den Rasen gegraben.')
    ], [['dig a hole', 'копать яму', 'ein Loch graben'], ['a hole in the roof', 'дыра в крыше', 'ein Loch im Dach'], ['full of holes', 'весь в дырах', 'voller Löcher']]),
    N('en:w11:instructions', 'instructions', 'instructions', 'B1', 'инструкция, указания', 'die Anleitung, die Anweisungen', [
      ex('He never reads the [[instructions]], and it shows.', 'Он никогда не читает инструкцию, и это заметно.', 'Er liest nie die Anleitung, und das sieht man.'),
      ex('Follow the [[instructions]] on the packet.', 'Следуйте инструкции на упаковке.', 'Befolgen Sie die Anweisungen auf der Packung.')
    ], [['follow the instructions', 'следовать инструкции', 'die Anweisungen befolgen'], ['clear instructions', 'чёткие указания', 'klare Anweisungen'], ['give instructions', 'давать указания', 'Anweisungen geben']]),
    N('en:w11:item', 'item', 'items', 'B1', 'предмет, вещь; пункт', 'der Gegenstand, der Artikel; der Punkt', [
      ex('You can take ten [[items]] into the fitting room.', 'В примерочную можно взять десять вещей.', 'Man darf zehn Teile in die Umkleidekabine mitnehmen.'),
      ex('The last [[item]] on the list is “sleep”.', 'Последний пункт в списке — «поспать».', 'Der letzte Punkt auf der Liste ist „schlafen“.')
    ], [['an item of clothing', 'предмет одежды', 'ein Kleidungsstück'], ['a luxury item', 'предмет роскоши', 'ein Luxusartikel'], ['the next item', 'следующий пункт', 'der nächste Punkt']]),
    N('en:w11:knee', 'knee', 'knees', 'B1', 'колено', 'das Knie', [
      ex('My [[knee]] always tells me when it’s going to rain.', 'Колено всегда предупреждает меня о дожде.', 'Mein Knie sagt mir immer, wann es regnet.'),
      ex('He went down on one [[knee]] and couldn’t get up again.', 'Он встал на одно колено и не смог подняться.', 'Er ging auf ein Knie und kam nicht mehr hoch.')
    ], [['on your knees', 'на коленях', 'auf Knien'], ['hurt your knee', 'повредить колено', 'sich am Knie verletzen'], ['knee-deep', 'по колено', 'knietief']]),
    N('en:w11:label', 'label', 'labels', 'B1', 'этикетка, ярлык', 'das Etikett', [
      ex('The [[label]] says “hand wash only”, so nobody wears it.', 'На ярлыке написано «только ручная стирка», поэтому это никто не носит.', 'Auf dem Etikett steht „nur Handwäsche“, also trägt es niemand.'),
      ex('Always read the [[label]] before you take a tablet.', 'Всегда читайте этикетку, прежде чем принять таблетку.', 'Lesen Sie immer das Etikett, bevor Sie eine Tablette nehmen.')
    ], [['read the label', 'прочитать этикетку', 'das Etikett lesen'], ['a price label', 'ценник', 'ein Preisschild'], ['put a label on', 'наклеить этикетку', 'ein Etikett aufkleben']]),
    N('en:w11:leaf', 'leaf', 'leaves', 'B1', 'лист (дерева)', 'das Blatt', [
      ex('A single [[leaf]] was floating on the coffee.', 'В кофе плавал один листик.', 'Ein einzelnes Blatt schwamm auf dem Kaffee.'),
      ex('The trees lose their [[leaves]] in October.', 'В октябре деревья сбрасывают листья.', 'Im Oktober verlieren die Bäume ihre Blätter.')
    ], [['autumn leaves', 'осенние листья', 'Herbstlaub'], ['turn over a new leaf', 'начать новую жизнь', 'ein neues Leben anfangen'], ['green leaves', 'зелёные листья', 'grüne Blätter']]),
    N('en:w11:length', 'length', 'lengths', 'B1', 'длина; продолжительность', 'die Länge; die Dauer', [
      ex('Measure the [[length]] of the wall before you buy the sofa.', 'Измерь длину стены, прежде чем покупать диван.', 'Miss die Länge der Wand, bevor du das Sofa kaufst.'),
      ex('The [[length]] of the film surprised everyone, especially our backs.', 'Продолжительность фильма удивила всех, особенно наши спины.', 'Die Länge des Films hat alle überrascht, besonders unsere Rücken.')
    ], [['two metres in length', 'два метра в длину', 'zwei Meter lang'], ['the length of your stay', 'продолжительность пребывания', 'die Dauer Ihres Aufenthalts'], ['at great length', 'очень подробно', 'sehr ausführlich']]),
    N('en:w11:material', 'material', 'materials', 'B1', 'материал; ткань', 'das Material; der Stoff', [
      ex('This [[material]] dries in an hour.', 'Эта ткань сохнет за час.', 'Dieser Stoff trocknet in einer Stunde.'),
      ex('The teacher puts all the [[material]] online.', 'Учитель выкладывает все материалы в интернет.', 'Der Lehrer stellt das ganze Material ins Netz.')
    ], [['building materials', 'стройматериалы', 'Baumaterial'], ['teaching material', 'учебные материалы', 'Unterrichtsmaterial'], ['a soft material', 'мягкая ткань', 'ein weicher Stoff']]),
    N('en:w11:medicine', 'medicine', 'medicines', 'B1', 'лекарство; медицина', 'das Medikament; die Medizin', [
      ex('This [[medicine]] tastes so bad that it must work.', 'Это лекарство такое противное, что точно поможет.', 'Diese Medizin schmeckt so scheußlich, dass sie wirken muss.'),
      ex('She’s studying [[medicine]] in Edinburgh.', 'Она изучает медицину в Эдинбурге.', 'Sie studiert Medizin in Edinburgh.')
    ], [['take your medicine', 'принимать лекарство', 'seine Medizin nehmen'], ['cough medicine', 'лекарство от кашля', 'ein Hustenmittel'], ['study medicine', 'изучать медицину', 'Medizin studieren']]),
    N('en:w11:member', 'member', 'members', 'B1', 'член, участник', 'das Mitglied', [
      ex('He’s been a [[member]] of the gym for years and has been there twice.', 'Он много лет числится в спортзале, а был там дважды.', 'Er ist seit Jahren Mitglied im Fitnessstudio und war zweimal da.'),
      ex('[[Members]] get in free.', 'Для членов клуба вход бесплатный.', 'Mitglieder haben freien Eintritt.')
    ], [['a member of the family', 'член семьи', 'ein Familienmitglied'], ['become a member', 'стать членом', 'Mitglied werden'], ['a member of staff', 'сотрудник', 'ein Mitarbeiter']]),
    N('en:w11:nation', 'nation', 'nations', 'B1', 'нация, народ, страна', 'die Nation, das Volk', [
      ex('The whole [[nation]] stayed up to watch the final.', 'Вся страна не спала, чтобы посмотреть финал.', 'Die ganze Nation blieb wach, um das Finale zu sehen.'),
      ex('Which [[nation]] drinks the most tea?', 'Какой народ пьёт больше всего чая?', 'Welche Nation trinkt am meisten Tee?')
    ], [['the whole nation', 'вся страна', 'die ganze Nation'], ['a rich nation', 'богатая страна', 'eine reiche Nation'], ['the United Nations', 'Организация Объединённых Наций', 'die Vereinten Nationen']]),
    N('en:w11:nature', 'nature', '', 'B1', 'природа; характер', 'die Natur; das Wesen', [
      ex('He loves [[nature]] as long as there’s a car park.', 'Он любит природу, если рядом есть парковка.', 'Er liebt die Natur, solange es einen Parkplatz gibt.'),
      ex('It’s not in her [[nature]] to give up.', 'Сдаваться не в её характере.', 'Aufzugeben liegt nicht in ihrer Natur.')
    ], [['protect nature', 'охранять природу', 'die Natur schützen'], ['human nature', 'человеческая природа', 'die menschliche Natur'], ['by nature', 'по натуре', 'von Natur aus']]),
    N('en:w11:needle', 'needle', 'needles', 'B1', 'игла, иголка', 'die Nadel', [
      ex('I closed my eyes when I saw the [[needle]].', 'Увидев иглу, я закрыл глаза.', 'Als ich die Nadel sah, machte ich die Augen zu.'),
      ex('Have you got a [[needle]] and thread?', 'У тебя есть иголка с ниткой?', 'Hast du Nadel und Faden?')
    ], [['a needle and thread', 'иголка с ниткой', 'Nadel und Faden'], ['like looking for a needle in a haystack', 'как искать иголку в стоге сена', 'wie die Suche nach der Nadel im Heuhaufen'], ['pine needles', 'сосновые иголки', 'Kiefernnadeln']]),
    N('en:w11:owner', 'owner', 'owners', 'B1', 'владелец, хозяин', 'der Besitzer, der Eigentümer', [
      ex('The [[owner]] of the café still washes the cups herself.', 'Хозяйка кафе до сих пор сама моет чашки.', 'Die Besitzerin des Cafés spült die Tassen immer noch selbst.'),
      ex('We’re looking for the [[owner]] of a black umbrella.', 'Мы ищем владельца чёрного зонта.', 'Wir suchen den Besitzer eines schwarzen Regenschirms.')
    ], [['a dog owner', 'владелец собаки', 'ein Hundebesitzer'], ['the previous owner', 'прежний владелец', 'der Vorbesitzer'], ['a home owner', 'домовладелец', 'ein Hausbesitzer']]),
    N('en:w11:path', 'path', 'paths', 'B1', 'тропинка, дорожка', 'der Weg, der Pfad', [
      ex('The [[path]] through the woods is shorter but muddier.', 'Тропинка через лес короче, но грязнее.', 'Der Weg durch den Wald ist kürzer, aber matschiger.'),
      ex('A cyclist was blocking the [[path]].', 'Дорогу загораживал велосипедист.', 'Ein Radfahrer versperrte den Weg.')
    ], [['follow the path', 'идти по тропинке', 'dem Weg folgen'], ['a cycle path', 'велодорожка', 'ein Radweg'], ['the garden path', 'садовая дорожка', 'der Gartenweg']]),
    N('en:w11:prize', 'prize', 'prizes', 'B1', 'приз, премия', 'der Preis, der Gewinn', [
      ex('First [[prize]] is a week in Italy, second prize is two weeks with my family.', 'Первый приз — неделя в Италии, второй — две недели с моей семьёй.', 'Der erste Preis ist eine Woche Italien, der zweite zwei Wochen mit meiner Familie.'),
      ex('She won a [[prize]] for the ugliest cake.', 'Она получила приз за самый некрасивый торт.', 'Sie hat einen Preis für die hässlichste Torte gewonnen.')
    ], [['win a prize', 'выиграть приз', 'einen Preis gewinnen'], ['first prize', 'первый приз', 'der erste Preis'], ['the Nobel Prize', 'Нобелевская премия', 'der Nobelpreis']]),
    N('en:w11:roof', 'roof', 'roofs', 'B1', 'крыша', 'das Dach', [
      ex('The cat is on the [[roof]] again and pretending it’s on purpose.', 'Кот опять на крыше и делает вид, что так и задумано.', 'Die Katze ist wieder auf dem Dach und tut, als sei es Absicht.'),
      ex('The [[roof]] has been leaking since Monday.', 'Крыша течёт с понедельника.', 'Das Dach ist seit Montag undicht.')
    ], [['a flat roof', 'плоская крыша', 'ein Flachdach'], ['under one roof', 'под одной крышей', 'unter einem Dach'], ['repair the roof', 'чинить крышу', 'das Dach reparieren']]),
    N('en:w11:section', 'section', 'sections', 'B1', 'раздел, отдел, часть', 'der Abschnitt, die Abteilung', [
      ex('The travel [[section]] is upstairs, next to the cookbooks.', 'Отдел путешествий наверху, рядом с кулинарными книгами.', 'Die Reiseabteilung ist oben neben den Kochbüchern.'),
      ex('The exam has four [[sections]].', 'Экзамен состоит из четырёх частей.', 'Die Prüfung hat vier Teile.')
    ], [['the sports section', 'спортивный раздел', 'der Sportteil'], ['the final section', 'последний раздел', 'der letzte Abschnitt'], ['a section of the road', 'участок дороги', 'ein Straßenabschnitt']]),
    N('en:w11:shadow', 'shadow', 'shadows', 'B1', 'тень (от предмета)', 'der Schatten', [
      ex('In the evening your [[shadow]] is taller than you are.', 'Вечером твоя тень выше тебя.', 'Abends ist dein Schatten größer als du.'),
      ex('The kitten is afraid of its own [[shadow]].', 'Котёнок боится собственной тени.', 'Das Kätzchen hat Angst vor seinem eigenen Schatten.')
    ], [['cast a shadow', 'отбрасывать тень', 'einen Schatten werfen'], ['in the shadow of', 'в тени (кого-либо, чего-либо)', 'im Schatten von'], ['a long shadow', 'длинная тень', 'ein langer Schatten']]),
    N('en:w11:shape', 'shape', 'shapes', 'B1', 'форма, очертания', 'die Form', [
      ex('She cuts the biscuits into the [[shape]] of stars.', 'Она вырезает печенье в форме звёзд.', 'Sie sticht die Kekse in Sternform aus.'),
      ex('He’s in good [[shape]] for his age.', 'Для своего возраста он в хорошей форме.', 'Er ist für sein Alter gut in Form.')
    ], [['in the shape of a heart', 'в форме сердца', 'in Herzform'], ['in good shape', 'в хорошей форме', 'gut in Form'], ['all shapes and sizes', 'всех форм и размеров', 'in allen Formen und Größen']]),
    N('en:w11:shore', 'shore', 'shores', 'B1', 'берег (моря, озера)', 'das Ufer, die Küste', [
      ex('The boat was only twenty metres from the [[shore]].', 'Лодка была всего в двадцати метрах от берега.', 'Das Boot war nur zwanzig Meter vom Ufer entfernt.'),
      ex('We had a picnic on the [[shore]] of the lake.', 'Мы устроили пикник на берегу озера.', 'Wir haben am Seeufer gepicknickt.')
    ], [['swim to the shore', 'доплыть до берега', 'ans Ufer schwimmen'], ['off the shore', 'недалеко от берега', 'vor der Küste'], ['the opposite shore', 'противоположный берег', 'das andere Ufer']]),
    N('en:w11:skin', 'skin', 'skins', 'B1', 'кожа; кожура', 'die Haut; die Schale', [
      ex('My [[skin]] goes red after ten minutes in the sun.', 'Моя кожа краснеет через десять минут на солнце.', 'Meine Haut wird nach zehn Minuten in der Sonne rot.'),
      ex('You can eat the [[skin]] of the potatoes.', 'Кожуру картофеля можно есть.', 'Die Schale der Kartoffeln kann man mitessen.')
    ], [['dry skin', 'сухая кожа', 'trockene Haut'], ['a banana skin', 'банановая кожура', 'eine Bananenschale'], ['skin colour', 'цвет кожи', 'die Hautfarbe']]),
    N('en:w11:soil', 'soil', 'soils', 'B1', 'почва, земля', 'der Boden, die Erde', [
      ex('The [[soil]] here is so dry that only stones grow.', 'Почва здесь такая сухая, что растут одни камни.', 'Der Boden ist hier so trocken, dass nur Steine wachsen.'),
      ex('Put some fresh [[soil]] in the pot.', 'Насыпь в горшок свежей земли.', 'Gib etwas frische Erde in den Topf.')
    ], [['rich soil', 'плодородная почва', 'fruchtbarer Boden'], ['sandy soil', 'песчаная почва', 'sandiger Boden'], ['on British soil', 'на британской земле', 'auf britischem Boden']]),
    N('en:w11:soldier', 'soldier', 'soldiers', 'B1', 'солдат, военный', 'der Soldat', [
      ex('Her grandfather was a [[soldier]] and hated talking about it.', 'Её дед был солдатом и не любил об этом говорить.', 'Ihr Großvater war Soldat und sprach nur ungern darüber.'),
      ex('Two [[soldiers]] were guarding the bridge.', 'Двое солдат охраняли мост.', 'Zwei Soldaten bewachten die Brücke.')
    ], [['a young soldier', 'молодой солдат', 'ein junger Soldat'], ['a wounded soldier', 'раненый солдат', 'ein verwundeter Soldat'], ['a toy soldier', 'игрушечный солдатик', 'ein Spielzeugsoldat']]),
    N('en:w11:square', 'square', 'squares', 'B1', 'площадь; квадрат', 'der Platz; das Quadrat', [
      ex('There’s a market in the [[square]] every Saturday.', 'Каждую субботу на площади рынок.', 'Jeden Samstag ist auf dem Platz Markt.'),
      ex('Fold the paper into a [[square]].', 'Сложи бумагу квадратом.', 'Falte das Papier zu einem Quadrat.')
    ], [['the main square', 'главная площадь', 'der Hauptplatz'], ['ten square metres', 'десять квадратных метров', 'zehn Quadratmeter'], ['back to square one', 'снова с нуля', 'zurück auf Los']]),
    N('en:w11:statue', 'statue', 'statues', 'B1', 'статуя, памятник', 'die Statue', [
      ex('Somebody puts a hat on the [[statue]] every winter.', 'Каждую зиму кто-то надевает на статую шапку.', 'Jeden Winter setzt jemand der Statue eine Mütze auf.'),
      ex('We met by the [[statue]] of the queen.', 'Мы встретились у памятника королеве.', 'Wir trafen uns an der Statue der Königin.')
    ], [['a bronze statue', 'бронзовая статуя', 'eine Bronzestatue'], ['put up a statue', 'поставить памятник', 'eine Statue aufstellen'], ['the statue of a horse', 'статуя лошади', 'die Statue eines Pferdes']]),
    N('en:w11:temperature', 'temperature', 'temperatures', 'B1', 'температура', 'die Temperatur; das Fieber', [
      ex('The [[temperature]] in the office is a political question.', 'Температура в офисе — вопрос политический.', 'Die Temperatur im Büro ist eine politische Frage.'),
      ex('He’s got a [[temperature]], so he’s staying in bed.', 'У него температура, поэтому он лежит в постели.', 'Er hat Fieber, deshalb bleibt er im Bett.')
    ], [['have a temperature', 'иметь температуру', 'Fieber haben'], ['at room temperature', 'комнатной температуры', 'bei Zimmertemperatur'], ['a sudden drop in temperature', 'резкое похолодание', 'ein plötzlicher Temperatursturz']]),
    N('en:w11:throat', 'throat', 'throats', 'B1', 'горло', 'der Hals, die Kehle', [
      ex('My [[throat]] hurts when I swallow.', 'Мне больно глотать.', 'Mir tut beim Schlucken der Hals weh.'),
      ex('He cleared his [[throat]] and forgot what he wanted to say.', 'Он откашлялся и забыл, что хотел сказать.', 'Er räusperte sich und vergaß, was er sagen wollte.')
    ], [['a sore throat', 'больное горло', 'Halsschmerzen'], ['clear your throat', 'откашляться', 'sich räuspern'], ['a lump in your throat', 'ком в горле', 'ein Kloß im Hals']]),
    N('en:w11:tongue', 'tongue', 'tongues', 'B1', 'язык', 'die Zunge', [
      ex('I’ve burnt my [[tongue]] on the soup.', 'Я обжёг язык супом.', 'Ich habe mir an der Suppe die Zunge verbrannt.'),
      ex('The boy stuck his [[tongue]] out at the inspector.', 'Мальчик показал контролёру язык.', 'Der Junge streckte dem Kontrolleur die Zunge heraus.')
    ], [['bite your tongue', 'прикусить язык', 'sich auf die Zunge beißen'], ['on the tip of my tongue', 'вертится на языке', 'es liegt mir auf der Zunge'], ['stick your tongue out', 'показать язык', 'die Zunge herausstrecken']]),
    N('en:w11:tower', 'tower', 'towers', 'B1', 'башня', 'der Turm', [
      ex('From the [[tower]] you can see three countries, or fog.', 'С башни видно три страны или туман.', 'Vom Turm aus sieht man drei Länder oder Nebel.'),
      ex('The church [[tower]] is older than the town.', 'Церковная башня старше самого города.', 'Der Kirchturm ist älter als die Stadt.')
    ], [['a church tower', 'колокольня', 'ein Kirchturm'], ['climb the tower', 'подняться на башню', 'auf den Turm steigen'], ['the Eiffel Tower', 'Эйфелева башня', 'der Eiffelturm']]),
    N('en:w11:trap', 'trap', 'traps', 'B1', 'ловушка', 'die Falle', [
      ex('The mouse ate the cheese and left the [[trap]] alone.', 'Мышь съела сыр, а ловушку не тронула.', 'Die Maus fraß den Käse und ließ die Falle in Ruhe.'),
      ex('His question was a [[trap]], and I walked right into it.', 'Его вопрос был ловушкой, и я в неё угодил.', 'Seine Frage war eine Falle, und ich bin hineingetappt.')
    ], [['set a trap', 'поставить ловушку', 'eine Falle stellen'], ['fall into a trap', 'попасть в ловушку', 'in eine Falle geraten'], ['a mouse trap', 'мышеловка', 'eine Mausefalle']]),
    N('en:w11:treasure', 'treasure', 'treasures', 'B1', 'сокровище, клад', 'der Schatz', [
      ex('They dug for [[treasure]] and found a water pipe.', 'Они искали клад, а нашли водопроводную трубу.', 'Sie gruben nach einem Schatz und fanden eine Wasserleitung.'),
      ex('The museum is full of [[treasures]] from Egypt.', 'В музее полно сокровищ из Египта.', 'Das Museum ist voller Schätze aus Ägypten.')
    ], [['buried treasure', 'зарытый клад', 'ein vergrabener Schatz'], ['a treasure hunt', 'поиски сокровищ', 'eine Schatzsuche'], ['art treasures', 'сокровища искусства', 'Kunstschätze']]),
    N('en:w11:valley', 'valley', 'valleys', 'B1', 'долина', 'das Tal', [
      ex('The village lies in a deep [[valley]] and gets two hours of sun.', 'Деревня лежит в глубокой долине, солнце там бывает два часа в день.', 'Das Dorf liegt in einem tiefen Tal und hat zwei Stunden Sonne.'),
      ex('A river runs through the [[valley]].', 'По долине течёт река.', 'Durch das Tal fließt ein Fluss.')
    ], [['a mountain valley', 'горная долина', 'ein Gebirgstal'], ['down in the valley', 'внизу в долине', 'unten im Tal'], ['a green valley', 'зелёная долина', 'ein grünes Tal']]),
    N('en:w11:virus', 'virus', 'viruses', 'B1', 'вирус', 'das Virus', [
      ex('The whole class has caught the same [[virus]].', 'Весь класс подхватил один и тот же вирус.', 'Die ganze Klasse hat sich dasselbe Virus eingefangen.'),
      ex('Don’t open that file, it could contain a [[virus]].', 'Не открывай этот файл, в нём может быть вирус.', 'Öffne die Datei nicht, sie könnte ein Virus enthalten.')
    ], [['catch a virus', 'подхватить вирус', 'sich ein Virus einfangen'], ['a computer virus', 'компьютерный вирус', 'ein Computervirus'], ['spread a virus', 'распространять вирус', 'ein Virus verbreiten']]),
    N('en:w11:wave', 'wave', 'waves', 'B1', 'волна', 'die Welle', [
      ex('A [[wave]] took his hat and brought back somebody else’s.', 'Волна унесла его шляпу и принесла чужую.', 'Eine Welle nahm seinen Hut mit und brachte einen fremden zurück.'),
      ex('The [[waves]] are too high for swimming today.', 'Сегодня волны слишком высокие для купания.', 'Heute sind die Wellen zum Schwimmen zu hoch.')
    ], [['high waves', 'высокие волны', 'hohe Wellen'], ['a heat wave', 'волна жары', 'eine Hitzewelle'], ['make waves', 'поднимать шум', 'Wellen schlagen']]),
    N('en:w11:weapon', 'weapon', 'weapons', 'B1', 'оружие', 'die Waffe', [
      ex('The police never found the [[weapon]].', 'Полиция так и не нашла оружие.', 'Die Polizei hat die Waffe nie gefunden.'),
      ex('Her best [[weapon]] is a long silence.', 'Её лучшее оружие — долгое молчание.', 'Ihre beste Waffe ist langes Schweigen.')
    ], [['carry a weapon', 'носить оружие', 'eine Waffe tragen'], ['the murder weapon', 'орудие убийства', 'die Mordwaffe'], ['a secret weapon', 'секретное оружие', 'eine Geheimwaffe']]),
    N('en:w11:youth', 'youth', 'youths', 'B1', 'молодость, юность; молодёжь', 'die Jugend', [
      ex('In his [[youth]] he played in a terrible band.', 'В юности он играл в ужасной группе.', 'In seiner Jugend spielte er in einer furchtbaren Band.'),
      ex('The town does very little for its [[youth]].', 'Город мало что делает для молодёжи.', 'Die Stadt tut sehr wenig für ihre Jugend.')
    ], [['in my youth', 'в моей юности', 'in meiner Jugend'], ['a youth club', 'молодёжный клуб', 'ein Jugendclub'], ['a youth hostel', 'молодёжный хостел', 'eine Jugendherberge']])
  ] });

  topic({ id: 'b1_core_ideas', name: 'Common Nouns: Facts & Ideas', level: 'b1', desc: 'Words for causes, results, feelings and qualities: lack, growth, difficulty, truth, reward.', scenario: { ru: 'мы коллеги, и наш проект застрял. Выясни со мной причины и трудности и предложи решение.', de: 'Wir sind Kollegen und unser Projekt steckt fest. Finde mit mir Ursachen und Schwierigkeiten heraus und schlag eine Lösung vor.' } });
  GT.register({ tab: 'words', topic: 'b1_core_ideas', items: [
    N('en:w11:absence', 'absence', 'absences', 'B1', 'отсутствие', 'die Abwesenheit, das Fehlen', [
      ex('In my [[absence]] the plants have died and the cat has got fatter.', 'За время моего отсутствия цветы погибли, а кот растолстел.', 'In meiner Abwesenheit sind die Pflanzen eingegangen und die Katze ist dicker geworden.'),
      ex('His [[absence]] was noticed only at lunch.', 'Его отсутствие заметили только в обед.', 'Seine Abwesenheit fiel erst beim Mittagessen auf.')
    ], [['in my absence', 'в моё отсутствие', 'in meiner Abwesenheit'], ['absence from work', 'отсутствие на работе', 'das Fehlen bei der Arbeit'], ['in the absence of evidence', 'за отсутствием доказательств', 'mangels Beweisen']]),
    N('en:w11:accent', 'accent', 'accents', 'B1', 'акцент; ударение', 'der Akzent', [
      ex('She speaks German with a Scottish [[accent]].', 'Она говорит по-немецки с шотландским акцентом.', 'Sie spricht Deutsch mit schottischem Akzent.'),
      ex('I love your [[accent]], don’t lose it.', 'Мне нравится твой акцент, не избавляйся от него.', 'Ich mag deinen Akzent, behalt ihn.')
    ], [['a strong accent', 'сильный акцент', 'ein starker Akzent'], ['speak with an accent', 'говорить с акцентом', 'mit Akzent sprechen'], ['a foreign accent', 'иностранный акцент', 'ein ausländischer Akzent']]),
    N('en:w11:aim', 'aim', 'aims', 'B1', 'цель', 'das Ziel', [
      ex('The [[aim]] of the game is to lose all your cards.', 'Цель игры — избавиться от всех карт.', 'Ziel des Spiels ist es, alle Karten loszuwerden.'),
      ex('Her [[aim]] is to run ten kilometres without stopping.', 'Её цель — пробежать десять километров без остановки.', 'Ihr Ziel ist es, zehn Kilometer ohne Pause zu laufen.')
    ], [['the main aim', 'главная цель', 'das Hauptziel'], ['achieve an aim', 'достичь цели', 'ein Ziel erreichen'], ['with the aim of', 'с целью', 'mit dem Ziel']]),
    N('en:w11:amount', 'amount', 'amounts', 'B1', 'количество; сумма', 'die Menge; der Betrag', [
      ex('Use a small [[amount]] of soap.', 'Возьмите немного мыла.', 'Nehmen Sie eine kleine Menge Seife.'),
      ex('You’ve been charged the wrong [[amount]].', 'С вас взяли неверную сумму.', 'Ihnen wurde ein falscher Betrag berechnet.')
    ], [['a large amount of money', 'крупная сумма денег', 'eine große Geldsumme'], ['the total amount', 'общая сумма', 'der Gesamtbetrag'], ['a small amount of time', 'немного времени', 'wenig Zeit']]),
    N('en:w11:announcement', 'announcement', 'announcements', 'B1', 'объявление', 'die Durchsage, die Bekanntgabe', [
      ex('Did you understand the [[announcement]]? Neither did anyone else.', 'Ты понял объявление? Остальные тоже нет.', 'Hast du die Durchsage verstanden? Die anderen auch nicht.'),
      ex('They made the [[announcement]] at dinner.', 'Они объявили об этом за ужином.', 'Sie gaben es beim Abendessen bekannt.')
    ], [['make an announcement', 'сделать объявление', 'eine Durchsage machen'], ['an official announcement', 'официальное объявление', 'eine offizielle Bekanntgabe'], ['a wedding announcement', 'объявление о свадьбе', 'eine Hochzeitsanzeige']]),
    N('en:w11:arrival', 'arrival', 'arrivals', 'B1', 'прибытие, приезд', 'die Ankunft', [
      ex('On [[arrival]] you’ll get a key and a cup of tea.', 'По прибытии вы получите ключ и чашку чая.', 'Bei der Ankunft bekommen Sie einen Schlüssel und eine Tasse Tee.'),
      ex('The baby’s early [[arrival]] surprised everybody.', 'Раннее появление малыша всех удивило.', 'Die frühe Ankunft des Babys hat alle überrascht.')
    ], [['on arrival', 'по прибытии', 'bei der Ankunft'], ['the arrival time', 'время прибытия', 'die Ankunftszeit'], ['late arrival', 'опоздание', 'verspätete Ankunft']]),
    N('en:w11:atmosphere', 'atmosphere', 'atmospheres', 'B1', 'атмосфера, обстановка', 'die Atmosphäre, die Stimmung', [
      ex('The food was average, but the [[atmosphere]] was great.', 'Еда была средняя, зато атмосфера отличная.', 'Das Essen war mittelmäßig, aber die Atmosphäre war toll.'),
      ex('There was a tense [[atmosphere]] in the office.', 'В офисе была напряжённая обстановка.', 'Im Büro herrschte eine angespannte Stimmung.')
    ], [['a friendly atmosphere', 'дружелюбная атмосфера', 'eine freundliche Atmosphäre'], ['a relaxed atmosphere', 'непринуждённая обстановка', 'eine entspannte Stimmung'], ['create an atmosphere', 'создать атмосферу', 'eine Atmosphäre schaffen']]),
    N('en:w11:attack', 'attack', 'attacks', 'B1', 'нападение, атака; приступ', 'der Angriff; der Anfall', [
      ex('The [[attack]] happened in broad daylight.', 'Нападение произошло средь бела дня.', 'Der Angriff geschah am helllichten Tag.'),
      ex('She had an [[attack]] of the giggles in church.', 'В церкви на неё напал приступ смеха.', 'Sie bekam in der Kirche einen Lachanfall.')
    ], [['under attack', 'под ударом', 'unter Beschuss'], ['an attack on a journalist', 'нападение на журналиста', 'ein Angriff auf einen Journalisten'], ['an asthma attack', 'приступ астмы', 'ein Asthmaanfall']]),
    N('en:w11:attention', 'attention', '', 'B1', 'внимание', 'die Aufmerksamkeit', [
      ex('May I have your [[attention]], please?', 'Минуточку внимания, пожалуйста!', 'Darf ich um Ihre Aufmerksamkeit bitten?'),
      ex('The puppy got all the [[attention]], the bride very little.', 'Всё внимание досталось щенку, а невесте почти ничего.', 'Der Welpe bekam die ganze Aufmerksamkeit, die Braut kaum etwas.')
    ], [['pay attention', 'быть внимательным', 'aufpassen'], ['attract attention', 'привлекать внимание', 'Aufmerksamkeit erregen'], ['the centre of attention', 'центр внимания', 'der Mittelpunkt']]),
    N('en:w11:average', 'average', 'averages', 'B1', 'среднее (значение)', 'der Durchschnitt', [
      ex('On [[average]] he loses two umbrellas a year.', 'В среднем он теряет два зонта в год.', 'Im Durchschnitt verliert er zwei Regenschirme pro Jahr.'),
      ex('Her marks are well above [[average]].', 'Её оценки намного выше среднего.', 'Ihre Noten liegen weit über dem Durchschnitt.')
    ], [['on average', 'в среднем', 'im Durchschnitt'], ['above average', 'выше среднего', 'überdurchschnittlich'], ['the national average', 'среднее по стране', 'der Landesdurchschnitt']]),
    N('en:w11:award', 'award', 'awards', 'B1', 'награда, премия', 'die Auszeichnung, der Preis', [
      ex('The film won three [[awards]] and no audience.', 'Фильм получил три награды и ни одного зрителя.', 'Der Film bekam drei Auszeichnungen und kein Publikum.'),
      ex('She keeps the [[award]] in the bathroom.', 'Она держит награду в ванной.', 'Sie bewahrt den Preis im Bad auf.')
    ], [['win an award', 'получить награду', 'eine Auszeichnung bekommen'], ['an award for bravery', 'награда за храбрость', 'eine Auszeichnung für Tapferkeit'], ['an awards ceremony', 'церемония награждения', 'eine Preisverleihung']]),
    N('en:w11:balance', 'balance', 'balances', 'B1', 'равновесие, баланс; остаток на счёте', 'das Gleichgewicht; der Kontostand', [
      ex('I lost my [[balance]] and sat down in the cake.', 'Я потерял равновесие и сел в торт.', 'Ich verlor das Gleichgewicht und setzte mich in die Torte.'),
      ex('Check your bank [[balance]] before you order.', 'Проверь остаток на счёте, прежде чем заказывать.', 'Prüf deinen Kontostand, bevor du bestellst.')
    ], [['lose your balance', 'потерять равновесие', 'das Gleichgewicht verlieren'], ['a healthy balance', 'здоровый баланс', 'ein gesundes Gleichgewicht'], ['a bank balance', 'остаток на счёте', 'ein Kontostand']]),
    N('en:w11:battle', 'battle', 'battles', 'B1', 'битва, борьба', 'die Schlacht, der Kampf', [
      ex('The [[battle]] lasted two days.', 'Битва длилась два дня.', 'Die Schlacht dauerte zwei Tage.'),
      ex('Getting him into the bath is a daily [[battle]].', 'Загнать его в ванну — ежедневная битва.', 'Ihn in die Badewanne zu bekommen, ist ein täglicher Kampf.')
    ], [['win a battle', 'выиграть битву', 'eine Schlacht gewinnen'], ['a battle against cancer', 'борьба с раком', 'ein Kampf gegen den Krebs'], ['a legal battle', 'судебная тяжба', 'ein Rechtsstreit']]),
    N('en:w11:beauty', 'beauty', 'beauties', 'B1', 'красота', 'die Schönheit', [
      ex('The [[beauty]] of this plan is that we don’t have to do anything.', 'Прелесть этого плана в том, что нам не надо ничего делать.', 'Das Schöne an diesem Plan ist, dass wir nichts tun müssen.'),
      ex('People come here for the [[beauty]] of the coast.', 'Люди приезжают сюда ради красоты побережья.', 'Die Leute kommen wegen der Schönheit der Küste her.')
    ], [['natural beauty', 'природная красота', 'die natürliche Schönheit'], ['a beauty salon', 'салон красоты', 'ein Schönheitssalon'], ['the beauty of it', 'прелесть этого', 'das Schöne daran']]),
    N('en:w11:birth', 'birth', 'births', 'B1', 'рождение', 'die Geburt', [
      ex('What’s your date of [[birth]]?', 'Какая у вас дата рождения?', 'Was ist Ihr Geburtsdatum?'),
      ex('He drove to the [[birth]] in his slippers.', 'На роды он приехал в тапочках.', 'Zur Geburt fuhr er in Hausschuhen.')
    ], [['date of birth', 'дата рождения', 'das Geburtsdatum'], ['give birth', 'родить', 'ein Kind bekommen'], ['at birth', 'при рождении', 'bei der Geburt']]),
    N('en:w11:breath', 'breath', 'breaths', 'B1', 'дыхание, вдох', 'der Atem, der Atemzug', [
      ex('Take a deep [[breath]] and count to ten.', 'Сделай глубокий вдох и сосчитай до десяти.', 'Atme tief ein und zähl bis zehn.'),
      ex('I could see my [[breath]] in the bedroom.', 'В спальне у меня шёл пар изо рта.', 'Ich konnte im Schlafzimmer meinen Atem sehen.')
    ], [['take a deep breath', 'глубоко вдохнуть', 'tief einatmen'], ['hold your breath', 'задержать дыхание', 'die Luft anhalten'], ['out of breath', 'запыхавшись', 'außer Atem']]),
    N('en:w11:charge', 'charge', 'charges', 'B1', 'плата; обвинение; ответственность', 'die Gebühr; die Anklage; die Verantwortung', [
      ex('There’s no [[charge]] for the second cup.', 'За вторую чашку платы не берут.', 'Die zweite Tasse kostet nichts.'),
      ex('Who’s in [[charge]] here?', 'Кто здесь главный?', 'Wer hat hier das Sagen?')
    ], [['free of charge', 'бесплатно', 'kostenlos'], ['be in charge of', 'отвечать за', 'verantwortlich sein für'], ['an extra charge', 'дополнительная плата', 'ein Aufpreis']]),
    N('en:w11:climate', 'climate', 'climates', 'B1', 'климат', 'das Klima', [
      ex('She moved to Spain because of the [[climate]].', 'Она переехала в Испанию из-за климата.', 'Sie ist wegen des Klimas nach Spanien gezogen.'),
      ex('Palm trees won’t grow in this [[climate]].', 'Пальмы в таком климате не растут.', 'In diesem Klima wachsen keine Palmen.')
    ], [['a warm climate', 'тёплый климат', 'ein warmes Klima'], ['climate change', 'изменение климата', 'der Klimawandel'], ['the political climate', 'политический климат', 'das politische Klima']]),
    N('en:w11:complaint', 'complaint', 'complaints', 'B1', 'жалоба', 'die Beschwerde', [
      ex('I’d like to make a [[complaint]] about the noise.', 'Я хочу пожаловаться на шум.', 'Ich möchte mich über den Lärm beschweren.'),
      ex('We’ve had only one [[complaint]], from the chef.', 'Поступила лишь одна жалоба, от повара.', 'Es gab nur eine Beschwerde, und zwar vom Koch.')
    ], [['make a complaint', 'подать жалобу', 'sich beschweren'], ['a letter of complaint', 'письменная жалоба', 'ein Beschwerdebrief'], ['a complaint about the service', 'жалоба на обслуживание', 'eine Beschwerde über den Service']]),
    N('en:w11:damage', 'damage', '', 'B1', 'ущерб, повреждение', 'der Schaden', [
      ex('The storm did a lot of [[damage]] to the roof.', 'Буря сильно повредила крышу.', 'Der Sturm hat das Dach schwer beschädigt.'),
      ex('Who’s going to pay for the [[damage]]?', 'Кто заплатит за ущерб?', 'Wer bezahlt den Schaden?')
    ], [['do damage', 'причинить ущерб', 'Schaden anrichten'], ['serious damage', 'серьёзный ущерб', 'schwere Schäden'], ['water damage', 'ущерб от воды', 'ein Wasserschaden']]),
    N('en:w11:death', 'death', 'deaths', 'B1', 'смерть', 'der Tod', [
      ex('After his [[death]] they found forty unopened letters.', 'После его смерти нашли сорок нераспечатанных писем.', 'Nach seinem Tod fand man vierzig ungeöffnete Briefe.'),
      ex('I was bored to [[death]] at that meeting.', 'На том собрании я умирал со скуки.', 'Ich habe mich bei der Besprechung zu Tode gelangweilt.')
    ], [['the cause of death', 'причина смерти', 'die Todesursache'], ['bored to death', 'умирающий со скуки', 'zu Tode gelangweilt'], ['a matter of life and death', 'вопрос жизни и смерти', 'eine Frage von Leben und Tod']]),
    N('en:w11:description', 'description', 'descriptions', 'B1', 'описание', 'die Beschreibung', [
      ex('The [[description]] said “cosy”, which means tiny.', 'В описании было слово «уютная», то есть крошечная.', 'In der Beschreibung stand „gemütlich“, das heißt winzig.'),
      ex('Can you give me a [[description]] of the man?', 'Можете описать этого мужчину?', 'Können Sie mir den Mann beschreiben?')
    ], [['a detailed description', 'подробное описание', 'eine genaue Beschreibung'], ['a job description', 'должностная инструкция', 'eine Stellenbeschreibung'], ['beyond description', 'не поддаётся описанию', 'unbeschreiblich']]),
    N('en:w11:detail', 'detail', 'details', 'B1', 'подробность, деталь', 'das Detail, die Einzelheit', [
      ex('Tell me everything, but leave out the [[details]].', 'Расскажи мне всё, но без подробностей.', 'Erzähl mir alles, aber ohne die Einzelheiten.'),
      ex('He described the meal in great [[detail]].', 'Он описал обед во всех подробностях.', 'Er beschrieb das Essen bis ins kleinste Detail.')
    ], [['in detail', 'подробно', 'ausführlich'], ['for further details', 'за дальнейшей информацией', 'für weitere Informationen'], ['contact details', 'контактные данные', 'Kontaktdaten']]),
    N('en:w11:difficulty', 'difficulty', 'difficulties', 'B1', 'трудность', 'die Schwierigkeit', [
      ex('She has [[difficulty]] saying no.', 'Ей трудно говорить «нет».', 'Es fällt ihr schwer, Nein zu sagen.'),
      ex('We found the house without any [[difficulty]].', 'Мы нашли дом без всякого труда.', 'Wir fanden das Haus ohne Schwierigkeiten.')
    ], [['have difficulty sleeping', 'плохо спать', 'Schlafprobleme haben'], ['with great difficulty', 'с большим трудом', 'mit großer Mühe'], ['financial difficulties', 'финансовые трудности', 'finanzielle Schwierigkeiten']]),
    N('en:w11:distance', 'distance', 'distances', 'B1', 'расстояние', 'die Entfernung, der Abstand', [
      ex('From a [[distance]] the painting looks almost finished.', 'Издали картина кажется почти законченной.', 'Aus der Entfernung sieht das Bild fast fertig aus.'),
      ex('The station is within walking [[distance]].', 'До вокзала можно дойти пешком.', 'Der Bahnhof ist zu Fuß erreichbar.')
    ], [['in the distance', 'вдалеке', 'in der Ferne'], ['keep your distance', 'держать дистанцию', 'Abstand halten'], ['a long distance', 'большое расстояние', 'eine weite Strecke']]),
    N('en:w11:duty', 'duty', 'duties', 'B1', 'долг, обязанность; дежурство; пошлина', 'die Pflicht; der Dienst; der Zoll', [
      ex('It’s my [[duty]] to tell you that you’ve got spinach in your teeth.', 'Мой долг сообщить, что у тебя в зубах шпинат.', 'Es ist meine Pflicht, dir zu sagen, dass du Spinat zwischen den Zähnen hast.'),
      ex('The doctor on [[duty]] hadn’t slept for a day.', 'Дежурный врач не спал сутки.', 'Der diensthabende Arzt hatte einen Tag lang nicht geschlafen.')
    ], [['on duty', 'на дежурстве', 'im Dienst'], ['a sense of duty', 'чувство долга', 'Pflichtgefühl'], ['do your duty', 'исполнить свой долг', 'seine Pflicht tun']]),
    N('en:w11:emergency', 'emergency', 'emergencies', 'B1', 'чрезвычайная ситуация, экстренный случай', 'der Notfall', [
      ex('In an [[emergency]], break the glass.', 'В экстренном случае разбейте стекло.', 'Im Notfall Scheibe einschlagen.'),
      ex('She keeps chocolate in the drawer for [[emergencies]].', 'На крайний случай она держит в ящике шоколад.', 'Für Notfälle hat sie Schokolade in der Schublade.')
    ], [['in an emergency', 'в экстренном случае', 'im Notfall'], ['an emergency exit', 'аварийный выход', 'ein Notausgang'], ['emergency services', 'экстренные службы', 'die Rettungsdienste']]),
    N('en:w11:fact', 'fact', 'facts', 'B1', 'факт', 'die Tatsache', [
      ex('The [[fact]] is that nobody asked us.', 'Факт в том, что нас никто не спросил.', 'Tatsache ist, dass uns niemand gefragt hat.'),
      ex('Check your [[facts]] before you post something.', 'Проверяй факты, прежде чем что-то публиковать.', 'Prüf die Fakten, bevor du etwas postest.')
    ], [['in fact', 'на самом деле', 'tatsächlich'], ['a well-known fact', 'общеизвестный факт', 'eine bekannte Tatsache'], ['face the facts', 'посмотреть правде в глаза', 'den Tatsachen ins Auge sehen']]),
    N('en:w11:favour', 'favour', 'favours', 'B1', 'услуга, одолжение', 'der Gefallen', [
      ex('Could you do me a [[favour]] and hold this snake?', 'Не окажешь услугу, не подержишь змею?', 'Könntest du mir einen Gefallen tun und diese Schlange halten?'),
      ex('I owe you a [[favour]].', 'Я у тебя в долгу.', 'Ich schulde dir einen Gefallen.')
    ], [['do somebody a favour', 'оказать кому-либо услугу', 'jemandem einen Gefallen tun'], ['ask a favour', 'попросить об одолжении', 'um einen Gefallen bitten'], ['be in favour of', 'быть за', 'für etwas sein']]),
    N('en:w11:figure', 'figure', 'figures', 'B1', 'цифра; фигура', 'die Zahl; die Gestalt, die Figur', [
      ex('These [[figures]] can’t be right.', 'Эти цифры не могут быть верными.', 'Diese Zahlen können nicht stimmen.'),
      ex('I saw a tall [[figure]] in the fog, and it was a lamp post.', 'В тумане я увидел высокую фигуру, это был фонарный столб.', 'Im Nebel sah ich eine große Gestalt, es war ein Laternenpfahl.')
    ], [['sales figures', 'показатели продаж', 'die Verkaufszahlen'], ['in round figures', 'в круглых цифрах', 'in runden Zahlen'], ['a key figure', 'ключевая фигура', 'eine Schlüsselfigur']]),
    N('en:w11:growth', 'growth', 'growths', 'B1', 'рост', 'das Wachstum', [
      ex('The company is proud of its [[growth]], and the staff are tired of it.', 'Компания гордится своим ростом, а сотрудники от него устали.', 'Die Firma ist stolz auf ihr Wachstum, die Mitarbeiter haben genug davon.'),
      ex('Children need sleep for healthy [[growth]].', 'Для здорового роста детям нужен сон.', 'Kinder brauchen für ein gesundes Wachstum Schlaf.')
    ], [['economic growth', 'экономический рост', 'das Wirtschaftswachstum'], ['population growth', 'рост населения', 'das Bevölkerungswachstum'], ['rapid growth', 'быстрый рост', 'schnelles Wachstum']]),
    N('en:w11:illness', 'illness', 'illnesses', 'B1', 'болезнь', 'die Krankheit', [
      ex('He came back to work after a long [[illness]].', 'Он вернулся на работу после долгой болезни.', 'Nach langer Krankheit kam er wieder zur Arbeit.'),
      ex('She’s never had a day off for [[illness]].', 'Она ни дня не пропустила по болезни.', 'Sie hat noch nie wegen Krankheit gefehlt.')
    ], [['a serious illness', 'тяжёлая болезнь', 'eine schwere Krankheit'], ['mental illness', 'психическое заболевание', 'eine psychische Erkrankung'], ['recover from an illness', 'поправиться после болезни', 'sich von einer Krankheit erholen']]),
    N('en:w11:importance', 'importance', '', 'B1', 'важность, значение', 'die Bedeutung, die Wichtigkeit', [
      ex('He understood the [[importance]] of backups one day too late.', 'Он понял важность резервных копий на день позже, чем надо.', 'Er verstand die Bedeutung von Backups einen Tag zu spät.'),
      ex('This decision is of great [[importance]] to the town.', 'Это решение очень важно для города.', 'Diese Entscheidung ist für die Stadt von großer Bedeutung.')
    ], [['of great importance', 'очень важный', 'von großer Bedeutung'], ['the importance of sleep', 'важность сна', 'die Bedeutung des Schlafs'], ['attach importance to', 'придавать значение', 'Wert legen auf']]),
    N('en:w11:introduction', 'introduction', 'introductions', 'B1', 'введение; представление (знакомство)', 'die Einleitung, die Einführung; die Vorstellung', [
      ex('Skip the [[introduction]], it’s longer than the book.', 'Пропусти введение, оно длиннее самой книги.', 'Überspring die Einleitung, sie ist länger als das Buch.'),
      ex('My next guest needs no [[introduction]].', 'Мой следующий гость не нуждается в представлении.', 'Meinen nächsten Gast muss ich nicht vorstellen.')
    ], [['a short introduction', 'краткое введение', 'eine kurze Einführung'], ['an introduction to biology', 'введение в биологию', 'eine Einführung in die Biologie'], ['the introduction of the euro', 'введение евро', 'die Einführung des Euro']]),
    N('en:w11:invitation', 'invitation', 'invitations', 'B1', 'приглашение', 'die Einladung', [
      ex('Thanks for the [[invitation]], shall I bring a chair?', 'Спасибо за приглашение, стул принести?', 'Danke für die Einladung, soll ich einen Stuhl mitbringen?'),
      ex('They sent out two hundred [[invitations]].', 'Они разослали двести приглашений.', 'Sie haben zweihundert Einladungen verschickt.')
    ], [['accept an invitation', 'принять приглашение', 'eine Einladung annehmen'], ['turn down an invitation', 'отклонить приглашение', 'eine Einladung ablehnen'], ['a wedding invitation', 'приглашение на свадьбу', 'eine Hochzeitseinladung']]),
    N('en:w11:lack', 'lack', '', 'B1', 'нехватка, отсутствие', 'der Mangel', [
      ex('There’s no [[lack]] of ideas, just a lack of time.', 'Идей хватает, не хватает времени.', 'An Ideen mangelt es nicht, nur an Zeit.'),
      ex('He looks grey from [[lack]] of sleep.', 'От недосыпа у него серое лицо.', 'Er sieht vor Schlafmangel ganz grau aus.')
    ], [['a lack of money', 'нехватка денег', 'Geldmangel'], ['for lack of time', 'из-за нехватки времени', 'aus Zeitmangel'], ['a lack of interest', 'отсутствие интереса', 'mangelndes Interesse']]),
    N('en:w11:level', 'level', 'levels', 'B1', 'уровень', 'das Niveau, der Stand', [
      ex('What [[level]] is your English?', 'Какой у тебя уровень английского?', 'Auf welchem Niveau ist dein Englisch?'),
      ex('The water [[level]] is rising.', 'Уровень воды поднимается.', 'Der Wasserstand steigt.')
    ], [['at a high level', 'на высоком уровне', 'auf hohem Niveau'], ['sea level', 'уровень моря', 'der Meeresspiegel'], ['stress levels', 'уровень стресса', 'der Stresspegel']]),
    N('en:w11:lie', 'lie', 'lies', 'B1', 'ложь', 'die Lüge', [
      ex('That’s a [[lie]], and not even a good one.', 'Это ложь, да ещё и неумелая.', 'Das ist eine Lüge und nicht mal eine gute.'),
      ex('He told so many [[lies]] that he needed a notebook.', 'Он столько врал, что ему понадобился блокнот.', 'Er hat so viele Lügen erzählt, dass er ein Notizbuch brauchte.')
    ], [['tell a lie', 'соврать', 'lügen'], ['a white lie', 'ложь во спасение', 'eine Notlüge'], ['a pack of lies', 'сплошная ложь', 'ein Haufen Lügen']]),
    N('en:w11:luck', 'luck', '', 'B1', 'удача, везение', 'das Glück', [
      ex('Good [[luck]] with your exam!', 'Удачи на экзамене!', 'Viel Glück bei der Prüfung!'),
      ex('With any [[luck]], the shop will still be open.', 'Если повезёт, магазин ещё открыт.', 'Mit etwas Glück hat der Laden noch offen.')
    ], [['good luck', 'удача, желаю удачи', 'viel Glück'], ['bad luck', 'невезение', 'Pech'], ['be in luck', 'повезти', 'Glück haben']]),
    N('en:w11:marriage', 'marriage', 'marriages', 'B1', 'брак, женитьба', 'die Ehe, die Heirat', [
      ex('After forty years of [[marriage]] they still argue about the window.', 'После сорока лет брака они всё ещё спорят из-за окна.', 'Nach vierzig Jahren Ehe streiten sie noch immer über das Fenster.'),
      ex('It’s her second [[marriage]] and his fourth.', 'Для неё это второй брак, для него четвёртый.', 'Für sie ist es die zweite Ehe, für ihn die vierte.')
    ], [['a happy marriage', 'счастливый брак', 'eine glückliche Ehe'], ['a proposal of marriage', 'предложение руки и сердца', 'ein Heiratsantrag'], ['by marriage', 'через брак (о родстве)', 'angeheiratet']]),
    N('en:w11:matter', 'matter', 'matters', 'B1', 'дело, вопрос', 'die Angelegenheit, die Sache', [
      ex('What’s the [[matter]]? You look pale.', 'Что случилось? Ты бледная.', 'Was ist los? Du siehst blass aus.'),
      ex('It’s only a [[matter]] of time before he finds out.', 'Он узнает, это лишь вопрос времени.', 'Es ist nur eine Frage der Zeit, bis er es erfährt.')
    ], [['a private matter', 'личное дело', 'eine Privatsache'], ['a matter of taste', 'дело вкуса', 'Geschmackssache'], ['no matter what', 'что бы ни случилось', 'egal was']]),
    N('en:w11:meaning', 'meaning', 'meanings', 'B1', 'значение, смысл', 'die Bedeutung, der Sinn', [
      ex('This word has at least six [[meanings]].', 'У этого слова минимум шесть значений.', 'Dieses Wort hat mindestens sechs Bedeutungen.'),
      ex('He doesn’t know the [[meaning]] of “five minutes”.', 'Он не знает, что значит «пять минут».', 'Er weiß nicht, was „fünf Minuten“ bedeutet.')
    ], [['the meaning of life', 'смысл жизни', 'der Sinn des Lebens'], ['a double meaning', 'двойной смысл', 'eine Doppeldeutigkeit'], ['the original meaning', 'первоначальное значение', 'die ursprüngliche Bedeutung']]),
    N('en:w11:mystery', 'mystery', 'mysteries', 'B1', 'тайна, загадка', 'das Rätsel, das Geheimnis', [
      ex('Where the second sock goes is a [[mystery]].', 'Куда девается второй носок — загадка.', 'Wohin die zweite Socke verschwindet, ist ein Rätsel.'),
      ex('The police have finally solved the [[mystery]].', 'Полиция наконец раскрыла тайну.', 'Die Polizei hat das Rätsel endlich gelöst.')
    ], [['solve a mystery', 'разгадать тайну', 'ein Rätsel lösen'], ['a complete mystery', 'полная загадка', 'ein völliges Rätsel'], ['remain a mystery', 'оставаться загадкой', 'ein Rätsel bleiben']]),
    N('en:w11:noise', 'noise', 'noises', 'B1', 'шум, звук', 'der Lärm, das Geräusch', [
      ex('Did you hear that [[noise]]? It came from the fridge.', 'Ты слышал этот звук? Он из холодильника.', 'Hast du das Geräusch gehört? Es kam aus dem Kühlschrank.'),
      ex('The neighbours complained about the [[noise]].', 'Соседи пожаловались на шум.', 'Die Nachbarn haben sich über den Lärm beschwert.')
    ], [['make a noise', 'шуметь', 'Lärm machen'], ['a strange noise', 'странный звук', 'ein seltsames Geräusch'], ['background noise', 'фоновый шум', 'Hintergrundgeräusche']]),
    N('en:w11:offer', 'offer', 'offers', 'B1', 'предложение', 'das Angebot', [
      ex('That’s my last [[offer]].', 'Это моё последнее предложение.', 'Das ist mein letztes Angebot.'),
      ex('He got two job [[offers]] in one day and slept badly.', 'За один день он получил два предложения работы и плохо спал.', 'Er bekam an einem Tag zwei Stellenangebote und schlief schlecht.')
    ], [['a special offer', 'спецпредложение', 'ein Sonderangebot'], ['accept an offer', 'принять предложение', 'ein Angebot annehmen'], ['a job offer', 'предложение работы', 'ein Stellenangebot']]),
    N('en:w11:period', 'period', 'periods', 'B1', 'период, срок', 'der Zeitraum, die Zeit', [
      ex('You can return it within a [[period]] of thirty days.', 'Вернуть товар можно в течение тридцати дней.', 'Sie können es innerhalb von dreißig Tagen zurückgeben.'),
      ex('It was the happiest [[period]] of her life.', 'Это был самый счастливый период её жизни.', 'Es war die glücklichste Zeit ihres Lebens.')
    ], [['a long period of time', 'длительное время', 'ein langer Zeitraum'], ['a trial period', 'испытательный срок', 'eine Probezeit'], ['a difficult period', 'трудный период', 'eine schwierige Zeit']]),
    N('en:w11:pleasure', 'pleasure', 'pleasures', 'B1', 'удовольствие', 'das Vergnügen, die Freude', [
      ex('It was a [[pleasure]] to meet you.', 'Было приятно с вами познакомиться.', 'Es war mir ein Vergnügen, Sie kennenzulernen.'),
      ex('Are you travelling for business or [[pleasure]]?', 'Вы едете по делам или отдыхать?', 'Reisen Sie geschäftlich oder privat?')
    ], [['with pleasure', 'с удовольствием', 'mit Vergnügen'], ['take pleasure in', 'получать удовольствие от', 'Freude haben an'], ['the pleasure is mine', 'мне тоже очень приятно', 'ganz meinerseits']]),
    N('en:w11:position', 'position', 'positions', 'B1', 'положение; должность; позиция', 'die Lage, die Position; die Stelle', [
      ex('I can’t sleep in this [[position]].', 'Я не могу спать в таком положении.', 'In dieser Position kann ich nicht schlafen.'),
      ex('She’s applied for a [[position]] in Dublin.', 'Она подала заявку на должность в Дублине.', 'Sie hat sich um eine Stelle in Dublin beworben.')
    ], [['a difficult position', 'трудное положение', 'eine schwierige Lage'], ['be in a position to', 'быть в состоянии (сделать что-либо)', 'in der Lage sein zu'], ['a senior position', 'руководящая должность', 'eine leitende Stelle']]),
    N('en:w11:power', 'power', 'powers', 'B1', 'власть, сила; электроэнергия', 'die Macht, die Kraft; der Strom', [
      ex('The [[power]] went out in the middle of my haircut.', 'Электричество отключилось посреди моей стрижки.', 'Mitten beim Haareschneiden fiel der Strom aus.'),
      ex('She has the [[power]] to say no, and she uses it.', 'У неё есть власть говорить «нет», и она ею пользуется.', 'Sie hat die Macht, Nein zu sagen, und nutzt sie.')
    ], [['come to power', 'прийти к власти', 'an die Macht kommen'], ['a power cut', 'отключение электричества', 'ein Stromausfall'], ['wind power', 'энергия ветра', 'Windkraft']]),
    N('en:w11:quality', 'quality', 'qualities', 'B1', 'качество', 'die Qualität; die Eigenschaft', [
      ex('The sound [[quality]] was so bad that I just nodded.', 'Качество звука было таким плохим, что я просто кивал.', 'Die Tonqualität war so schlecht, dass ich nur genickt habe.'),
      ex('Patience isn’t one of his [[qualities]].', 'Терпение не входит в число его достоинств.', 'Geduld gehört nicht zu seinen Eigenschaften.')
    ], [['high quality', 'высокое качество', 'hohe Qualität'], ['quality of life', 'качество жизни', 'die Lebensqualität'], ['poor quality', 'низкое качество', 'schlechte Qualität']]),
    N('en:w11:quantity', 'quantity', 'quantities', 'B1', 'количество', 'die Menge', [
      ex('It’s cheaper if you buy large [[quantities]].', 'Дешевле, если покупать в больших количествах.', 'Es ist billiger, wenn man große Mengen kauft.'),
      ex('Quality is more important than [[quantity]].', 'Качество важнее количества.', 'Qualität ist wichtiger als Quantität.')
    ], [['a large quantity of', 'большое количество', 'eine große Menge'], ['in small quantities', 'в небольших количествах', 'in kleinen Mengen'], ['quality, not quantity', 'качество, а не количество', 'Klasse statt Masse']]),
    N('en:w11:research', 'research', '', 'B1', 'исследование, исследования', 'die Forschung, die Recherche', [
      ex('[[Research]] shows that people don’t read to the end.', 'Исследования показывают, что люди не дочитывают до конца.', 'Die Forschung zeigt, dass Menschen nicht bis zum Ende lesen.'),
      ex('I’ve done some [[research]], and the hotel has rats.', 'Я навёл справки: в отеле крысы.', 'Ich habe recherchiert: Das Hotel hat Ratten.')
    ], [['do research', 'проводить исследования', 'forschen'], ['medical research', 'медицинские исследования', 'medizinische Forschung'], ['research into sleep', 'исследования сна', 'Schlafforschung']]),
    N('en:w11:result', 'result', 'results', 'B1', 'результат', 'das Ergebnis', [
      ex('You’ll get your test [[results]] on Friday.', 'Результаты анализов будут в пятницу.', 'Ihre Testergebnisse bekommen Sie am Freitag.'),
      ex('The [[result]] was a draw, and everybody went home cross.', 'Результат был ничейный, и все ушли домой недовольные.', 'Das Ergebnis war unentschieden, und alle gingen verärgert nach Hause.')
    ], [['as a result', 'в результате', 'infolgedessen'], ['exam results', 'результаты экзамена', 'Prüfungsergebnisse'], ['the end result', 'конечный результат', 'das Endergebnis']]),
    N('en:w11:reward', 'reward', 'rewards', 'B1', 'вознаграждение, награда', 'die Belohnung', [
      ex('They’re offering a [[reward]] for the missing tortoise.', 'За пропавшую черепаху предлагают вознаграждение.', 'Für die vermisste Schildkröte gibt es eine Belohnung.'),
      ex('As a [[reward]] for his patience he got the last biscuit.', 'В награду за терпение он получил последнее печенье.', 'Als Belohnung für seine Geduld bekam er den letzten Keks.')
    ], [['offer a reward', 'предложить вознаграждение', 'eine Belohnung aussetzen'], ['as a reward for', 'в награду за', 'als Belohnung für'], ['a financial reward', 'денежное вознаграждение', 'eine finanzielle Belohnung']]),
    N('en:w11:rule', 'rule', 'rules', 'B1', 'правило', 'die Regel', [
      ex('There’s one [[rule]] in this house: whoever cooks doesn’t wash up.', 'В этом доме одно правило: кто готовит, тот не моет посуду.', 'In diesem Haus gibt es eine Regel: Wer kocht, spült nicht.'),
      ex('It’s against the [[rules]] to use your hands.', 'Играть руками запрещено правилами.', 'Es ist gegen die Regeln, die Hände zu benutzen.')
    ], [['break a rule', 'нарушить правило', 'gegen eine Regel verstoßen'], ['as a rule', 'как правило', 'in der Regel'], ['follow the rules', 'соблюдать правила', 'sich an die Regeln halten']]),
    N('en:w11:safety', 'safety', '', 'B1', 'безопасность', 'die Sicherheit', [
      ex('For your own [[safety]], please don’t feed the bears.', 'Ради вашей безопасности не кормите медведей.', 'Zu Ihrer eigenen Sicherheit: Bitte füttern Sie die Bären nicht.'),
      ex('Everyone reached [[safety]] before the storm.', 'Все успели добраться до безопасного места до бури.', 'Alle konnten sich vor dem Sturm in Sicherheit bringen.')
    ], [['road safety', 'безопасность на дорогах', 'die Verkehrssicherheit'], ['a safety belt', 'ремень безопасности', 'ein Sicherheitsgurt'], ['for safety reasons', 'по соображениям безопасности', 'aus Sicherheitsgründen']]),
    N('en:w11:situation', 'situation', 'situations', 'B1', 'ситуация, положение', 'die Situation, die Lage', [
      ex('What would you do in my [[situation]]?', 'Что бы ты сделал на моём месте?', 'Was würdest du in meiner Situation tun?'),
      ex('The [[situation]] is serious but not hopeless.', 'Положение серьёзное, но не безнадёжное.', 'Die Lage ist ernst, aber nicht hoffnungslos.')
    ], [['a difficult situation', 'трудная ситуация', 'eine schwierige Situation'], ['in this situation', 'в этой ситуации', 'in dieser Lage'], ['the economic situation', 'экономическая ситуация', 'die wirtschaftliche Lage']]),
    N('en:w11:society', 'society', 'societies', 'B1', 'общество', 'die Gesellschaft', [
      ex('A [[society]] can be judged by its public toilets.', 'Об обществе можно судить по его общественным туалетам.', 'Eine Gesellschaft kann man an ihren öffentlichen Toiletten messen.'),
      ex('Old people are often invisible in our [[society]].', 'В нашем обществе пожилых людей часто не замечают.', 'Alte Menschen sind in unserer Gesellschaft oft unsichtbar.')
    ], [['modern society', 'современное общество', 'die moderne Gesellschaft'], ['a member of society', 'член общества', 'ein Mitglied der Gesellschaft'], ['a drama society', 'театральный кружок', 'eine Theatergruppe']]),
    N('en:w11:speed', 'speed', 'speeds', 'B1', 'скорость', 'die Geschwindigkeit', [
      ex('He eats at an incredible [[speed]].', 'Он ест с невероятной скоростью.', 'Er isst mit einer unglaublichen Geschwindigkeit.'),
      ex('What [[speed]] were you doing, madam?', 'С какой скоростью вы ехали, мадам?', 'Wie schnell sind Sie gefahren, meine Dame?')
    ], [['at full speed', 'на полной скорости', 'mit voller Geschwindigkeit'], ['top speed', 'максимальная скорость', 'die Höchstgeschwindigkeit'], ['the speed of light', 'скорость света', 'die Lichtgeschwindigkeit']]),
    N('en:w11:subject', 'subject', 'subjects', 'B1', 'предмет (школьный); тема', 'das Fach; das Thema', [
      ex('My favourite [[subject]] at school was lunch.', 'Моим любимым предметом в школе был обед.', 'Mein Lieblingsfach in der Schule war das Mittagessen.'),
      ex('Can we change the [[subject]]?', 'Можно сменить тему?', 'Können wir das Thema wechseln?')
    ], [['change the subject', 'сменить тему', 'das Thema wechseln'], ['a school subject', 'школьный предмет', 'ein Schulfach'], ['a sensitive subject', 'деликатная тема', 'ein heikles Thema']]),
    N('en:w11:talent', 'talent', 'talents', 'B1', 'талант', 'das Talent', [
      ex('He has a real [[talent]] for arriving when the work is done.', 'У него настоящий талант приходить, когда всё уже сделано.', 'Er hat ein echtes Talent dafür, erst zu kommen, wenn die Arbeit getan ist.'),
      ex('The school looks for young [[talent]].', 'Школа ищет молодые таланты.', 'Die Schule sucht junge Talente.')
    ], [['a talent for music', 'талант к музыке', 'ein Talent für Musik'], ['a hidden talent', 'скрытый талант', 'ein verborgenes Talent'], ['a talent show', 'конкурс талантов', 'eine Talentshow']]),
    N('en:w11:taste', 'taste', 'tastes', 'B1', 'вкус', 'der Geschmack', [
      ex('The soup has a strange [[taste]], like soap.', 'У супа странный вкус, как у мыла.', 'Die Suppe hat einen seltsamen Geschmack, wie Seife.'),
      ex('We have the same [[taste]] in music, unfortunately not in wallpaper.', 'У нас одинаковый вкус в музыке, но, увы, не в обоях.', 'Wir haben den gleichen Musikgeschmack, leider nicht bei Tapeten.')
    ], [['good taste', 'хороший вкус', 'guter Geschmack'], ['a bitter taste', 'горький вкус', 'ein bitterer Geschmack'], ['it’s a matter of taste', 'это дело вкуса', 'das ist Geschmackssache']]),
    N('en:w11:thought', 'thought', 'thoughts', 'B1', 'мысль', 'der Gedanke', [
      ex('The [[thought]] of Monday ruined my Sunday.', 'Мысль о понедельнике испортила мне воскресенье.', 'Der Gedanke an Montag hat mir den Sonntag verdorben.'),
      ex('Have you given it any [[thought]]?', 'Ты об этом подумал?', 'Hast du mal darüber nachgedacht?')
    ], [['a sudden thought', 'внезапная мысль', 'ein plötzlicher Gedanke'], ['lost in thought', 'погружённый в мысли', 'in Gedanken versunken'], ['on second thoughts', 'если подумать', 'wenn ich es mir recht überlege']]),
    N('en:w11:trouble', 'trouble', 'troubles', 'B1', 'проблема, неприятность', 'der Ärger, die Schwierigkeiten', [
      ex('The [[trouble]] is that we’ve got only one key.', 'Беда в том, что у нас только один ключ.', 'Das Problem ist, dass wir nur einen Schlüssel haben.'),
      ex('You’ll get into [[trouble]] if you park there.', 'У тебя будут неприятности, если там припаркуешься.', 'Du bekommst Ärger, wenn du da parkst.')
    ], [['get into trouble', 'попасть в неприятности', 'Ärger bekommen'], ['have trouble with', 'иметь проблемы с', 'Probleme haben mit'], ['take the trouble to', 'потрудиться (что-либо сделать)', 'sich die Mühe machen zu']]),
    N('en:w11:truth', 'truth', 'truths', 'B1', 'правда, истина', 'die Wahrheit', [
      ex('To tell you the [[truth]], I hate surprises.', 'Честно говоря, я ненавижу сюрпризы.', 'Um die Wahrheit zu sagen: Ich hasse Überraschungen.'),
      ex('The [[truth]] came out at the wedding.', 'Правда выплыла на свадьбе.', 'Die Wahrheit kam auf der Hochzeit ans Licht.')
    ], [['tell the truth', 'говорить правду', 'die Wahrheit sagen'], ['the whole truth', 'вся правда', 'die ganze Wahrheit'], ['the truth is that', 'правда в том, что', 'die Wahrheit ist, dass']]),
    N('en:w11:victory', 'victory', 'victories', 'B1', 'победа', 'der Sieg', [
      ex('They celebrated the [[victory]] until the police came.', 'Они праздновали победу, пока не приехала полиция.', 'Sie feierten den Sieg, bis die Polizei kam.'),
      ex('It was a small [[victory]], but the printer worked.', 'Победа была маленькая, но принтер заработал.', 'Es war ein kleiner Sieg, aber der Drucker funktionierte.')
    ], [['an easy victory', 'лёгкая победа', 'ein leichter Sieg'], ['a victory over', 'победа над', 'ein Sieg über'], ['celebrate a victory', 'праздновать победу', 'einen Sieg feiern']]),
    N('en:w11:view', 'view', 'views', 'B1', 'вид; взгляд, мнение', 'die Aussicht; die Ansicht', [
      ex('The room has a lovely [[view]] of the car park.', 'Из номера прекрасный вид на парковку.', 'Das Zimmer hat eine herrliche Aussicht auf den Parkplatz.'),
      ex('In my [[view]], the film is an hour too long.', 'На мой взгляд, фильм на час длиннее, чем нужно.', 'Meiner Ansicht nach ist der Film eine Stunde zu lang.')
    ], [['a view of the sea', 'вид на море', 'Meerblick'], ['in my view', 'на мой взгляд', 'meiner Ansicht nach'], ['a point of view', 'точка зрения', 'ein Standpunkt']]),
    N('en:w11:weight', 'weight', 'weights', 'B1', 'вес', 'das Gewicht', [
      ex('He’s lost a lot of [[weight]] since he bought a dog.', 'С тех пор как он завёл собаку, он сильно похудел.', 'Seit er einen Hund hat, hat er stark abgenommen.'),
      ex('The shelf broke under the [[weight]] of the dictionaries.', 'Полка сломалась под тяжестью словарей.', 'Das Regal brach unter dem Gewicht der Wörterbücher zusammen.')
    ], [['lose weight', 'похудеть', 'abnehmen'], ['put on weight', 'поправиться, набрать вес', 'zunehmen'], ['excess weight', 'лишний вес', 'Übergewicht']])
  ] });
})();
