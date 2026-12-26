/* Russian WORDS · core vocabulary A2–B1, part 4 (city, nature, clothes).
 * Two original examples per card; stress marked with + before the vowel. Ids ru-w5-*. */
(function () {
  'use strict';

  GT.register({ tab: 'words', topic: 'city', items: [
    { id: 'ru-w5-gorod', pos: 'noun', level: 'A2', t: 'г+ород', gender: 'm', plural: 'город+а', en: 'city, town', de: 'die Stadt',
      examples: [
        { t: 'Наш [[г+ород]] так+ой м+аленький, что тур+ист у нас од+ин, и мы зн+аем, как ег+о зов+ут.', en: 'Our town is so small that we have one tourist, and we know his name.', de: 'Unsere Stadt ist so klein, dass wir einen einzigen Touristen haben, und wir wissen, wie er heißt.' },
        { t: 'Он+и жив+ут в больш+ом [[г+ороде]].', en: 'They live in a big city.', de: 'Sie leben in einer großen Stadt.' }
      ] },
    { id: 'ru-w5-derevnya', pos: 'noun', level: 'A2', t: 'дер+евня', gender: 'f', plural: 'дер+евни', en: 'village', de: 'das Dorf',
      examples: [
        { t: 'В [[дер+евне]] н+овости быстр+ее интерн+ета.', en: 'In a village, news travels faster than the internet.', de: 'Im Dorf sind Neuigkeiten schneller als das Internet.' },
        { t: 'Л+етом вся семь+я живёт в [[дер+евне]].', en: 'In summer the whole family lives in the village.', de: 'Im Sommer wohnt die ganze Familie auf dem Dorf.' }
      ] },
    { id: 'ru-w5-ulitsa', pos: 'noun', level: 'A2', t: '+улица', gender: 'f', plural: '+улицы', en: 'street', de: 'die Straße',
      examples: [
        { t: 'На н+ашей [[+улице]] пять апт+ек и ни одн+ой пек+арни.', en: 'There are five chemists on our street and not a single bakery.', de: 'In unserer Straße gibt es fünf Apotheken und keine einzige Bäckerei.' },
        { t: 'Д+ети игр+ают на [[+улице]] до в+ечера.', en: 'The children play outside until evening.', de: 'Die Kinder spielen bis zum Abend draußen.' }
      ] },
    { id: 'ru-w5-ploschad', pos: 'noun', level: 'A2', t: 'пл+ощадь', gender: 'f', plural: 'пл+ощади', en: 'square (in a town); area', de: 'der Platz; die Fläche',
      examples: [
        { t: 'На гл+авной [[пл+ощади]] г+олуби вед+ут себ+я как хоз+яева.', en: 'On the main square the pigeons behave as if they own the place.', de: 'Auf dem Hauptplatz benehmen sich die Tauben wie die Hausherren.' },
        { t: 'Встр+етимся на [[пл+ощади]] у фонт+ана.', en: 'Let’s meet in the square by the fountain.', de: 'Treffen wir uns auf dem Platz am Brunnen.' }
      ] },
    { id: 'ru-w5-most', pos: 'noun', level: 'A2', t: 'мост', gender: 'm', plural: 'мост+ы', en: 'bridge', de: 'die Brücke',
      examples: [
        { t: 'В Петерб+урге н+очью разв+одят [[мост+ы]], и опозд+авшие гул+яют до утр+а.', en: 'In St Petersburg the bridges are raised at night, and latecomers walk around until morning.', de: 'In Petersburg werden nachts die Brücken hochgeklappt, und wer zu spät kommt, spaziert bis zum Morgen.' },
        { t: 'За [[мост+ом]] поверн+ите нал+ево.', en: 'Turn left after the bridge.', de: 'Biegen Sie hinter der Brücke links ab.' }
      ] },
    { id: 'ru-w5-park', pos: 'noun', level: 'A2', t: 'парк', gender: 'm', plural: 'п+арки', en: 'park', de: 'der Park',
      examples: [
        { t: 'В [[п+арке]] б+елка укр+ала у мен+я ор+ехи пр+ямо из карм+ана.', en: 'In the park a squirrel stole nuts right out of my pocket.', de: 'Im Park hat mir ein Eichhörnchen Nüsse direkt aus der Tasche geklaut.' },
        { t: 'По утр+ам он+а б+егает в [[п+арке]].', en: 'She runs in the park in the mornings.', de: 'Morgens läuft sie im Park.' }
      ] },
    { id: 'ru-w5-zdanie', pos: 'noun', level: 'A2', t: 'зд+ание', gender: 'n', plural: 'зд+ания', en: 'building', de: 'das Gebäude',
      examples: [
        { t: '+Это [[зд+ание]] постр+оил архит+ектор, кот+орый не люб+ил +окна.', en: 'This building was designed by an architect who disliked windows.', de: 'Dieses Gebäude hat ein Architekt entworfen, der keine Fenster mochte.' },
        { t: 'Мой +офис в с+инем [[зд+ании]].', en: 'My office is in the blue building.', de: 'Mein Büro ist im blauen Gebäude.' }
      ] },
    { id: 'ru-w5-tserkov', pos: 'noun', level: 'A2', t: 'ц+ерковь', gender: 'f', plural: 'ц+еркви', en: 'church', de: 'die Kirche',
      examples: [
        { t: 'К+олокол [[ц+еркви]] б+удит всех, кр+оме свящ+енника.', en: 'The church bell wakes everyone except the priest.', de: 'Die Kirchenglocke weckt alle außer dem Pfarrer.' },
        { t: 'Р+ядом сто+ит ст+арая [[ц+ерковь]].', en: 'There’s an old church nearby.', de: 'In der Nähe steht eine alte Kirche.' }
      ] },
    { id: 'ru-w5-pekarnya', pos: 'noun', level: 'A2', t: 'пек+арня', gender: 'f', plural: 'пек+арни', en: 'bakery', de: 'die Bäckerei',
      examples: [
        { t: 'З+апах из [[пек+арни]] сильн+ее мо+ей ди+еты.', en: 'The smell from the bakery is stronger than my diet.', de: 'Der Duft aus der Bäckerei ist stärker als meine Diät.' },
        { t: '[[Пек+арня]] открыв+ается в шесть.', en: 'The bakery opens at six.', de: 'Die Bäckerei öffnet um sechs.' }
      ] },
    { id: 'ru-w5-kafe', pos: 'noun', level: 'A2', t: 'каф+е', gender: 'n', en: 'café', de: 'das Café',
      examples: [
        { t: 'Он раб+отает в [[каф+е]]: не офици+антом, пр+осто там есть вайф+ай.', en: 'He works in a café: not as a waiter, they’ve just got wifi.', de: 'Er arbeitet im Café: nicht als Kellner, es gibt dort nur WLAN.' },
        { t: 'Дав+айте поз+автракаем в [[каф+е]] на угл+у.', en: 'Let’s have breakfast at the café on the corner.', de: 'Frühstücken wir im Café an der Ecke.' }
      ] },
    { id: 'ru-w5-restoran', pos: 'noun', level: 'A2', t: 'рестор+ан', gender: 'm', plural: 'рестор+аны', en: 'restaurant', de: 'das Restaurant',
      examples: [
        { t: 'В +этом [[рестор+ане]] п+орции так+ие м+аленькие, что к ним да+ют л+упу.', en: 'The portions in this restaurant are so small they come with a magnifying glass.', de: 'In diesem Restaurant sind die Portionen so klein, dass man eine Lupe dazubekommt.' },
        { t: 'Мы заказ+али ст+олик в [[рестор+ане]].', en: 'We’ve booked a table at a restaurant.', de: 'Wir haben im Restaurant einen Tisch reserviert.' }
      ] },
    { id: 'ru-w5-svetofor', pos: 'noun', level: 'A2', t: 'светоф+ор', gender: 'm', plural: 'светоф+оры', en: 'traffic lights', de: 'die Ampel',
      examples: [
        { t: 'Я ни р+азу не в+идел +этот [[светоф+ор]] зелёным.', en: 'I’ve never once seen these traffic lights green.', de: 'Ich habe diese Ampel noch nie grün gesehen.' },
        { t: 'На [[светоф+оре]] ид+ите пр+ямо.', en: 'Go straight on at the traffic lights.', de: 'Gehen Sie an der Ampel geradeaus.' }
      ] },
    { id: 'ru-w5-ugol', pos: 'noun', level: 'A2', t: '+угол', gender: 'm', plural: 'угл+ы', en: 'corner; angle', de: 'die Ecke; der Winkel',
      examples: [
        { t: 'Соб+ака зн+ает к+аждый [[+угол]] в н+ашем рай+оне и к+аждый подп+исывает.', en: 'The dog knows every corner in our neighbourhood and signs each one.', de: 'Der Hund kennt jede Ecke in unserem Viertel und unterschreibt an jeder.' },
        { t: 'Апт+ека за [[угл+ом]].', en: 'The chemist’s is round the corner.', de: 'Die Apotheke ist um die Ecke.' }
      ] },
    { id: 'ru-w5-rayon', pos: 'noun', level: 'A2', t: 'рай+он', gender: 'm', plural: 'рай+оны', en: 'district, neighbourhood', de: 'der Stadtteil, das Viertel',
      examples: [
        { t: 'У нас т+ихий [[рай+он]]: с+амый гр+омкий ж+итель — пет+ух.', en: 'Ours is a quiet neighbourhood: the loudest resident is a rooster.', de: 'Wir wohnen in einem ruhigen Viertel: Der lauteste Bewohner ist ein Hahn.' },
        { t: 'В как+ом [[рай+оне]] вы живёте?', en: 'Which district do you live in?', de: 'In welchem Stadtteil wohnen Sie?' }
      ] },
    { id: 'ru-w5-dvor', pos: 'noun', level: 'A2', t: 'двор', gender: 'm', plural: 'двор+ы', en: 'courtyard, yard', de: 'der Hof',
      examples: [
        { t: 'Во [[двор+е]] сид+ят три б+абушки. +Это н+аша сист+ема безоп+асности.', en: 'Three grannies sit in the courtyard. That’s our security system.', de: 'Im Hof sitzen drei Omas. Das ist unser Sicherheitssystem.' },
        { t: '+Окна вых+одят во [[двор]].', en: 'The windows look out onto the courtyard.', de: 'Die Fenster gehen auf den Hof.' }
      ] },
    { id: 'ru-w5-trotuar', pos: 'noun', level: 'B1', t: 'троту+ар', gender: 'm', plural: 'троту+ары', en: 'pavement, sidewalk', de: 'der Gehweg',
      examples: [
        { t: 'По [[троту+ару]] +едет самок+ат, а на нём п+апа с портф+елем.', en: 'There’s a scooter coming along the pavement, with a dad and his briefcase on it.', de: 'Auf dem Gehweg fährt ein Roller, darauf ein Papa mit Aktentasche.' },
        { t: 'Не парк+уйтесь на [[троту+аре]]!', en: 'Don’t park on the pavement!', de: 'Parken Sie nicht auf dem Gehweg!' }
      ] },
    { id: 'ru-w5-nalevo', pos: 'adv', level: 'A2', t: 'нал+ево', en: '(to the) left', de: 'nach links',
      examples: [
        { t: 'Навиг+атор сказ+ал «[[нал+ево]]», а там был пруд.', en: 'The satnav said “left”, but there was a pond there.', de: 'Das Navi sagte „links“, aber da war ein Teich.' },
        { t: 'В конц+е корид+ора поверн+ите [[нал+ево]].', en: 'At the end of the corridor turn left.', de: 'Biegen Sie am Ende des Flurs links ab.' }
      ] },
    { id: 'ru-w5-napravo', pos: 'adv', level: 'A2', t: 'напр+аво', en: '(to the) right', de: 'nach rechts',
      examples: [
        { t: 'Он+а сказ+ала [[напр+аво]], а показ+ала нал+ево. Мы по+ехали пр+ямо.', en: 'She said right but pointed left. We went straight on.', de: 'Sie sagte rechts, zeigte aber nach links. Wir fuhren geradeaus.' },
        { t: 'П+осле апт+еки ид+ите [[напр+аво]].', en: 'Go right after the chemist’s.', de: 'Gehen Sie nach der Apotheke nach rechts.' }
      ] },
    { id: 'ru-w5-pryamo', pos: 'adv', level: 'A2', t: 'пр+ямо', en: 'straight on; directly', de: 'geradeaus; direkt',
      examples: [
        { t: 'Ид+ите [[пр+ямо]], пок+а не ув+идите стр+анного челов+ека. +Это наш гид.', en: 'Go straight on until you see a strange man. That’s our guide.', de: 'Gehen Sie geradeaus, bis Sie einen seltsamen Mann sehen. Das ist unser Reiseführer.' },
        { t: 'П+оезд идёт [[пр+ямо]] до Москв+ы.', en: 'The train goes directly to Moscow.', de: 'Der Zug fährt direkt bis Moskau.' }
      ] },
    { id: 'ru-w5-ryadom', pos: 'adv', level: 'A2', t: 'р+ядом', en: 'near, next to, beside', de: 'in der Nähe, neben',
      examples: [
        { t: 'Он сел [[р+ядом]] со мной, хот+я весь авт+обус был пуст+ой.', en: 'He sat down next to me, though the whole bus was empty.', de: 'Er setzte sich neben mich, obwohl der ganze Bus leer war.' },
        { t: 'Мо+я шк+ола совс+ем [[р+ядом]].', en: 'My school is very close by.', de: 'Meine Schule ist ganz in der Nähe.' }
      ] },
    { id: 'ru-w5-daleko', pos: 'adv', level: 'A2', t: 'далек+о', en: 'far (away)', de: 'weit (weg)',
      examples: [
        { t: 'До пенс+ии ещё [[далек+о]], но я уж+е в+ыбрал кр+есло.', en: 'Retirement is still a long way off, but I’ve already picked the armchair.', de: 'Bis zur Rente ist es noch weit, aber den Sessel habe ich schon ausgesucht.' },
        { t: 'Вокз+ал [[далек+о]] отс+юда?', en: 'Is the station far from here?', de: 'Ist der Bahnhof weit von hier?' }
      ] },
    { id: 'ru-w5-shumnyy', pos: 'adj', level: 'A2', t: 'ш+умный', en: 'noisy', de: 'laut',
      examples: [
        { t: 'Н+аша +улица [[ш+умная]], зат+о не сл+ышно п+ения сос+еда.', en: 'Our street is noisy, but at least you can’t hear the neighbour singing.', de: 'Unsere Straße ist laut, dafür hört man den Nachbarn nicht singen.' },
        { t: 'В [[ш+умном]] каф+е тр+удно разгов+аривать.', en: 'It’s hard to talk in a noisy café.', de: 'In einem lauten Café kann man sich schlecht unterhalten.' }
      ] },
    { id: 'ru-w5-parkovka', pos: 'noun', level: 'B1', t: 'парк+овка', gender: 'f', plural: 'парк+овки', en: 'car park; parking (space)', de: 'der Parkplatz',
      examples: [
        { t: 'Он иск+ал [[парк+овку]] так д+олго, что фильм уж+е зак+ончился.', en: 'He looked for a parking space for so long that the film had finished.', de: 'Er suchte so lange einen Parkplatz, dass der Film schon zu Ende war.' },
        { t: '[[Парк+овка]] здесь пл+атная.', en: 'You have to pay for parking here.', de: 'Das Parken ist hier kostenpflichtig.' }
      ] },
    { id: 'ru-w5-prohozhiy', pos: 'noun', level: 'B1', t: 'прох+ожий', gender: 'm', plural: 'прох+ожие', en: 'passer-by', de: 'der Passant',
      examples: [
        { t: '[[Прох+ожий]] показ+ал нам дор+огу и пошёл с н+ами: ем+у т+оже ст+ало интер+есно.', en: 'A passer-by showed us the way and came along: he’d got curious too.', de: 'Ein Passant zeigte uns den Weg und kam mit: Er war auch neugierig geworden.' },
        { t: 'Спрос+и у [[прох+ожих]], где муз+ей.', en: 'Ask the passers-by where the museum is.', de: 'Frag die Passanten, wo das Museum ist.' }
      ] },
    { id: 'ru-w5-zabluditsya', pos: 'verb', level: 'B1', t: 'заблуд+иться', aspect: 'pf', forms: { praes: 'заблуж+усь, забл+удишься', praet: 'заблуд+ился' }, en: 'to get lost', de: 'sich verlaufen',
      examples: [
        { t: 'Он [[заблуд+ился]] в м+ебельном магаз+ине и поз+автракал там.', en: 'He got lost in a furniture shop and had breakfast there.', de: 'Er verlief sich im Möbelhaus und frühstückte dort.' },
        { t: 'Возьм+и к+арту, чт+обы не [[заблуд+иться]].', en: 'Take a map so you don’t get lost.', de: 'Nimm eine Karte mit, damit du dich nicht verläufst.' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'nature', items: [
    { id: 'ru-w5-pogoda', pos: 'noun', level: 'A2', t: 'пог+ода', gender: 'f', en: 'weather', de: 'das Wetter',
      examples: [
        { t: 'Как+ая [[пог+ода]], так+ое и настро+ение. Сег+одня град.', en: 'The mood depends on the weather. Today it’s hail.', de: 'Wie das Wetter, so die Laune. Heute hagelt es.' },
        { t: 'За выходн+ые [[пог+ода]] ни р+азу не измен+илась: дождь.', en: 'The weather didn’t change once all weekend: rain.', de: 'Das Wetter hat sich am Wochenende kein einziges Mal geändert: Regen.' }
      ] },
    { id: 'ru-w5-dozhd', pos: 'noun', level: 'A2', t: 'дождь', gender: 'm', plural: 'дожд+и', en: 'rain', de: 'der Regen',
      examples: [
        { t: '[[Дождь]] пошёл, как т+олько я пом+ыл маш+ину.', en: 'It started raining the moment I’d washed the car.', de: 'Es fing an zu regnen, sobald ich das Auto gewaschen hatte.' },
        { t: 'Мы гул+яли под [[дождём]] без зонт+а.', en: 'We walked in the rain without an umbrella.', de: 'Wir gingen ohne Schirm im Regen spazieren.' }
      ] },
    { id: 'ru-w5-sneg', pos: 'noun', level: 'A2', t: 'снег', gender: 'm', en: 'snow', de: 'der Schnee',
      examples: [
        { t: 'В апр+еле оп+ять пошёл [[снег]], и снегов+ик верн+улся на раб+оту.', en: 'It snowed again in April, and the snowman went back to work.', de: 'Im April schneite es wieder, und der Schneemann trat seinen Dienst wieder an.' },
        { t: 'Д+ети р+адуются п+ервому [[сн+егу]].', en: 'The children are delighted by the first snow.', de: 'Die Kinder freuen sich über den ersten Schnee.' }
      ] },
    { id: 'ru-w5-veter', pos: 'noun', level: 'A2', t: 'в+етер', gender: 'm', plural: 'в+етры', en: 'wind', de: 'der Wind',
      examples: [
        { t: '[[В+етер]] унёс ег+о шл+япу, и теп+ерь её н+осит берёза.', en: 'The wind carried off his hat, and now a birch tree is wearing it.', de: 'Der Wind trug seinen Hut davon, und jetzt trägt ihn eine Birke.' },
        { t: 'Сег+одня с+ильный [[в+етер]] с м+оря.', en: 'There’s a strong wind from the sea today.', de: 'Heute weht starker Wind vom Meer.' }
      ] },
    { id: 'ru-w5-solntse', pos: 'noun', level: 'A2', t: 'с+олнце', gender: 'n', en: 'sun', de: 'die Sonne',
      examples: [
        { t: 'В октябр+е [[с+олнце]] св+етит, но не гр+еет, как л+ампа в холод+ильнике.', en: 'In October the sun shines but gives no warmth, like a fridge light.', de: 'Im Oktober scheint die Sonne, wärmt aber nicht, wie die Lampe im Kühlschrank.' },
        { t: 'Кот спит на [[с+олнце]].', en: 'The cat’s sleeping in the sun.', de: 'Der Kater schläft in der Sonne.' }
      ] },
    { id: 'ru-w5-nebo', pos: 'noun', level: 'A2', t: 'н+ебо', gender: 'n', en: 'sky', de: 'der Himmel',
      examples: [
        { t: 'На [[н+ебе]] ни +облака, а зонт весь день со мной.', en: 'There isn’t a cloud in the sky, and I’ve carried my umbrella all day.', de: 'Am Himmel ist keine Wolke, und ich habe den ganzen Tag den Schirm dabei.' },
        { t: 'Н+очью в дер+евне на [[н+ебе]] мн+ого звёзд.', en: 'In the village there are lots of stars in the sky at night.', de: 'Auf dem Dorf sieht man nachts viele Sterne am Himmel.' }
      ] },
    { id: 'ru-w5-oblako', pos: 'noun', level: 'A2', t: '+облако', gender: 'n', plural: 'облак+а', en: 'cloud', de: 'die Wolke',
      examples: [
        { t: '+Это [[+облако]] пох+оже на моег+о нач+альника.', en: 'That cloud looks like my boss.', de: 'Diese Wolke sieht aus wie mein Chef.' },
        { t: 'Самолёт лет+ел над [[облак+ами]].', en: 'The plane was flying above the clouds.', de: 'Das Flugzeug flog über den Wolken.' }
      ] },
    { id: 'ru-w5-moroz', pos: 'noun', level: 'A2', t: 'мор+оз', gender: 'm', plural: 'мор+озы', en: 'frost, freezing cold', de: 'der Frost',
      examples: [
        { t: 'В так+ой [[мор+оз]] д+аже снегов+ик пр+осится дом+ой.', en: 'In frost like this even the snowman asks to come inside.', de: 'Bei so einem Frost will sogar der Schneemann ins Haus.' },
        { t: 'За г+ородом дв+адцать гр+адусов [[мор+оза]].', en: 'It’s minus twenty outside the city.', de: 'Außerhalb der Stadt sind es zwanzig Grad unter null.' }
      ] },
    { id: 'ru-w5-zima', pos: 'noun', level: 'A2', t: 'зим+а', gender: 'f', plural: 'з+имы', en: 'winter', de: 'der Winter',
      examples: [
        { t: '[[Зим+а]] пришл+а внез+апно, как всегд+а, в декабр+е.', en: 'Winter came unexpectedly, as always, in December.', de: 'Der Winter kam überraschend, wie immer, im Dezember.' },
        { t: 'Мы всю [[з+иму]] кат+аемся на л+ыжах.', en: 'We ski all winter.', de: 'Wir fahren den ganzen Winter Ski.' }
      ] },
    { id: 'ru-w5-vesna', pos: 'noun', level: 'A2', t: 'весн+а', gender: 'f', plural: 'вёсны', en: 'spring', de: 'der Frühling',
      examples: [
        { t: '[[Весн+ой]] кот+ы по+ют гр+омче, чем сос+ед в д+уше.', en: 'In spring the cats sing louder than my neighbour in the shower.', de: 'Im Frühling singen die Kater lauter als mein Nachbar unter der Dusche.' },
        { t: 'Наступ+ила [[весн+а]], и снег раст+аял.', en: 'Spring came, and the snow melted.', de: 'Der Frühling kam, und der Schnee schmolz.' }
      ] },
    { id: 'ru-w5-osen', pos: 'noun', level: 'A2', t: '+осень', gender: 'f', en: 'autumn, fall', de: 'der Herbst',
      examples: [
        { t: '[[+Осенью]] все пьют чай и говор+ят о см+ысле ж+изни.', en: 'In autumn everyone drinks tea and talks about the meaning of life.', de: 'Im Herbst trinken alle Tee und reden über den Sinn des Lebens.' },
        { t: 'Золот+ая [[+осень]]: с+амое крас+ивое вр+емя г+ода.', en: 'Golden autumn is the most beautiful time of the year.', de: 'Der goldene Herbst ist die schönste Zeit des Jahres.' }
      ] },
    { id: 'ru-w5-les', pos: 'noun', level: 'A2', t: 'лес', gender: 'm', plural: 'лес+а', en: 'forest, wood', de: 'der Wald',
      examples: [
        { t: 'Мы пошл+и в [[лес]] за гриб+ами, а нашл+и друг+их гр+ибников.', en: 'We went to the forest for mushrooms and found other mushroom pickers.', de: 'Wir gingen in den Wald, um Pilze zu suchen, und fanden andere Pilzsammler.' },
        { t: 'В [[лес+у]] т+ихо и п+ахнет сосн+ой.', en: 'It’s quiet in the forest and smells of pine.', de: 'Im Wald ist es still und es riecht nach Kiefern.' }
      ] },
    { id: 'ru-w5-derevo', pos: 'noun', level: 'A2', t: 'д+ерево', gender: 'n', plural: 'дер+евья', en: 'tree; wood', de: 'der Baum; das Holz',
      examples: [
        { t: 'Кот зал+ез на [[д+ерево]], а сним+али ег+о пож+арные.', en: 'The cat climbed the tree, and the firefighters got him down.', de: 'Der Kater kletterte auf den Baum, und die Feuerwehr holte ihn herunter.' },
        { t: 'Стол сд+елан из [[д+ерева]].', en: 'The table is made of wood.', de: 'Der Tisch ist aus Holz.' }
      ] },
    { id: 'ru-w5-tsvetok', pos: 'noun', level: 'A2', t: 'цвет+ок', gender: 'm', plural: 'цвет+ы', en: 'flower', de: 'die Blume',
      examples: [
        { t: 'У неё не увяд+ает т+олько пл+астиковый [[цвет+ок]].', en: 'The only flower that doesn’t wilt in her home is the plastic one.', de: 'Bei ihr verwelkt nur die Plastikblume nicht.' },
        { t: 'Он подар+ил уч+ительнице [[цвет+ы]].', en: 'He gave the teacher flowers.', de: 'Er schenkte der Lehrerin Blumen.' }
      ] },
    { id: 'ru-w5-trava', pos: 'noun', level: 'A2', t: 'трав+а', gender: 'f', plural: 'тр+авы', en: 'grass', de: 'das Gras',
      examples: [
        { t: 'У сос+еда [[трав+а]] всегд+а зелен+ее, потом+у что он её кр+асит.', en: 'The neighbour’s grass is always greener because he paints it.', de: 'Das Gras des Nachbarn ist immer grüner, weil er es anmalt.' },
        { t: 'Д+ети сид+ят на [[трав+е]].', en: 'The children are sitting on the grass.', de: 'Die Kinder sitzen im Gras.' }
      ] },
    { id: 'ru-w5-reka', pos: 'noun', level: 'A2', t: 'рек+а', gender: 'f', plural: 'р+еки', en: 'river', de: 'der Fluss',
      examples: [
        { t: 'Л+етом мы куп+аемся в [[рек+е]], а л+етом — +это два дня.', en: 'In summer we swim in the river, and summer means two days.', de: 'Im Sommer baden wir im Fluss, und Sommer heißt: zwei Tage.' },
        { t: 'Г+ород сто+ит на [[рек+е]].', en: 'The city stands on a river.', de: 'Die Stadt liegt an einem Fluss.' }
      ] },
    { id: 'ru-w5-ozero', pos: 'noun', level: 'A2', t: '+озеро', gender: 'n', plural: 'озёра', en: 'lake', de: 'der See',
      examples: [
        { t: 'Байк+ал — с+амое глуб+окое [[+озеро]] в м+ире.', en: 'Lake Baikal is the deepest lake in the world.', de: 'Der Baikal ist der tiefste See der Welt.' },
        { t: 'Он урон+ил телеф+он в [[+озеро]], и теп+ерь р+ыбы на св+язи.', en: 'He dropped his phone in the lake, and now the fish can be reached.', de: 'Ihm ist das Handy in den See gefallen, und jetzt sind die Fische erreichbar.' }
      ] },
    { id: 'ru-w5-gora', pos: 'noun', level: 'A2', t: 'гор+а', gender: 'f', plural: 'г+оры', en: 'mountain', de: 'der Berg',
      examples: [
        { t: 'На [[г+ору]] мы шли пять час+ов, а вниз я скат+ился за мин+уту.', en: 'It took us five hours to climb the mountain, and I slid down in a minute.', de: 'Fünf Stunden stiegen wir auf den Berg, und hinunter rutschte ich in einer Minute.' },
        { t: 'Он+и провел+и +отпуск в [[гор+ах]].', en: 'They spent their holiday in the mountains.', de: 'Sie haben ihren Urlaub in den Bergen verbracht.' }
      ] },
    { id: 'ru-w5-ostrov', pos: 'noun', level: 'A2', t: '+остров', gender: 'm', plural: 'остров+а', en: 'island', de: 'die Insel',
      examples: [
        { t: 'На +этом [[+острове]] д+есять ж+ителей и двен+адцать мн+ений.', en: 'This island has ten inhabitants and twelve opinions.', de: 'Auf dieser Insel gibt es zehn Einwohner und zwölf Meinungen.' },
        { t: 'До [[+острова]] м+ожно допл+ыть на п+ароме.', en: 'You can get to the island by ferry.', de: 'Man kommt mit der Fähre auf die Insel.' }
      ] },
    { id: 'ru-w5-sobaka', pos: 'noun', level: 'A2', t: 'соб+ака', gender: 'f', plural: 'соб+аки', en: 'dog', de: 'der Hund',
      examples: [
        { t: 'Н+аша [[соб+ака]] зн+ает ком+анду «сид+еть», но счит+ает её обсужд+аемой.', en: 'Our dog knows the command “sit” but considers it open to discussion.', de: 'Unser Hund kennt das Kommando „Sitz“, hält es aber für verhandelbar.' },
        { t: 'Он+и вз+яли [[соб+аку]] из при+юта.', en: 'They got a dog from a shelter.', de: 'Sie haben einen Hund aus dem Tierheim geholt.' }
      ] },
    { id: 'ru-w5-koshka', pos: 'noun', level: 'A2', t: 'к+ошка', gender: 'f', plural: 'к+ошки', en: 'cat', de: 'die Katze',
      examples: [
        { t: '[[К+ошка]] с+ела на клавиат+уру и отпр+авила нач+альнику «ы-ы-ы».', en: 'The cat sat on the keyboard and sent the boss “y-y-y”.', de: 'Die Katze setzte sich auf die Tastatur und schickte dem Chef „y-y-y“.' },
        { t: 'У сос+едки три [[к+ошки]].', en: 'My neighbour has three cats.', de: 'Meine Nachbarin hat drei Katzen.' }
      ] },
    { id: 'ru-w5-ptitsa', pos: 'noun', level: 'A2', t: 'пт+ица', gender: 'f', plural: 'пт+ицы', en: 'bird', de: 'der Vogel',
      examples: [
        { t: 'Р+анняя [[пт+ица]] б+удит всех ост+альных.', en: 'The early bird wakes up everyone else.', de: 'Der frühe Vogel weckt alle anderen.' },
        { t: 'Зим+ой мы к+ормим [[птиц]].', en: 'We feed the birds in winter.', de: 'Im Winter füttern wir die Vögel.' }
      ] },
    { id: 'ru-w5-zhivotnoe', pos: 'noun', level: 'A2', t: 'жив+отное', gender: 'n', plural: 'жив+отные', en: 'animal', de: 'das Tier',
      examples: [
        { t: 'Хом+як — т+ихое [[жив+отное]] до трёх час+ов н+очи.', en: 'A hamster is a quiet animal until three in the morning.', de: 'Der Hamster ist ein ruhiges Tier, bis um drei Uhr nachts.' },
        { t: 'В +этот парк нельз+я с [[жив+отными]].', en: 'You can’t bring animals into this park.', de: 'In diesen Park darf man keine Tiere mitnehmen.' }
      ] },
    { id: 'ru-w5-medved', pos: 'noun', level: 'A2', t: 'медв+едь', gender: 'm', plural: 'медв+еди', en: 'bear', de: 'der Bär',
      examples: [
        { t: 'Нет, по +улицам у нас не х+одят [[медв+еди]]. Т+олько по пр+аздникам.', en: 'No, bears don’t walk our streets. Only on public holidays.', de: 'Nein, bei uns laufen keine Bären auf der Straße herum. Nur an Feiertagen.' },
        { t: 'Зим+ой [[медв+едь]] спит.', en: 'In winter the bear sleeps.', de: 'Im Winter schläft der Bär.' }
      ] },
    { id: 'ru-w5-teplo', pos: 'adv', level: 'A2', t: 'тепл+о', en: 'warm', de: 'warm',
      examples: [
        { t: 'Мне [[тепл+о]], на мне три св+итера и к+ошка.', en: 'I’m warm: I’m wearing three jumpers and a cat.', de: 'Mir ist warm, ich trage drei Pullover und eine Katze.' },
        { t: 'Сег+одня [[тепл+о]], м+ожно без к+уртки.', en: 'It’s warm today, you don’t need a jacket.', de: 'Heute ist es warm, man braucht keine Jacke.' }
      ] },
    { id: 'ru-w5-holodno', pos: 'adv', level: 'A2', t: 'х+олодно', en: 'cold', de: 'kalt',
      examples: [
        { t: 'В +офисе так [[х+олодно]], что пингв+ин попрос+ил бы ч+аю.', en: 'It’s so cold in the office that a penguin would ask for tea.', de: 'Im Büro ist es so kalt, dass ein Pinguin um Tee bitten würde.' },
        { t: 'Закр+ой окн+о, мне [[х+олодно]].', en: 'Close the window, I’m cold.', de: 'Mach das Fenster zu, mir ist kalt.' }
      ] },
    { id: 'ru-w5-zharko', pos: 'adv', level: 'A2', t: 'ж+арко', en: 'hot', de: 'heiß',
      examples: [
        { t: 'Так [[ж+арко]], что к+урица несёт варёные +яйца.', en: 'It’s so hot that the hen’s laying boiled eggs.', de: 'Es ist so heiß, dass das Huhn gekochte Eier legt.' },
        { t: 'Мне [[ж+арко]], откр+ой балк+он.', en: 'I’m hot, open the balcony door.', de: 'Mir ist heiß, mach die Balkontür auf.' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'clothes', items: [
    { id: 'ru-w5-odezhda', pos: 'noun', level: 'A2', t: 'од+ежда', gender: 'f', en: 'clothes, clothing', de: 'die Kleidung',
      examples: [
        { t: 'По её [[од+ежде]] не поймёшь, идёт он+а в те+атр +или за карт+ошкой.', en: 'You can’t tell from her clothes whether she’s going to the theatre or to buy potatoes.', de: 'An ihrer Kleidung erkennt man nicht, ob sie ins Theater geht oder Kartoffeln holt.' },
        { t: 'Возьм+и тёплую [[од+ежду]].', en: 'Take warm clothes.', de: 'Nimm warme Kleidung mit.' }
      ] },
    { id: 'ru-w5-rubashka', pos: 'noun', level: 'A2', t: 'руб+ашка', gender: 'f', plural: 'руб+ашки', en: 'shirt', de: 'das Hemd',
      examples: [
        { t: 'Он гл+адит т+олько ту часть [[руб+ашки]], кот+орую в+идно на видеозвонк+е.', en: 'He only irons the part of his shirt that shows on video calls.', de: 'Er bügelt nur den Teil des Hemdes, den man im Videocall sieht.' },
        { t: 'Теб+е идёт +эта [[руб+ашка]].', en: 'This shirt suits you.', de: 'Dieses Hemd steht dir.' }
      ] },
    { id: 'ru-w5-bryuki', pos: 'noun', level: 'A2', t: 'бр+юки', gender: 'pl', en: 'trousers, pants', de: 'die Hose',
      examples: [
        { t: 'Мо+и [[бр+юки]] ст+али м+еньше. Он+и сам+и, я ни при чём.', en: 'My trousers have got smaller. All by themselves, it’s nothing to do with me.', de: 'Meine Hose ist kleiner geworden. Ganz von selbst, ich kann nichts dafür.' },
        { t: '+Эти [[бр+юки]] мне велик+и.', en: 'These trousers are too big for me.', de: 'Diese Hose ist mir zu groß.' }
      ] },
    { id: 'ru-w5-dzhinsy', pos: 'noun', level: 'A2', t: 'дж+инсы', gender: 'pl', en: 'jeans', de: 'die Jeans',
      examples: [
        { t: 'Он+а куп+ила [[дж+инсы]] с д+ырками, а б+абушка их заш+ила.', en: 'She bought ripped jeans, and her grandma sewed them up.', de: 'Sie kaufte eine Jeans mit Löchern, und die Oma hat sie zugenäht.' },
        { t: 'На раб+оту м+ожно ход+ить в [[дж+инсах]].', en: 'You can wear jeans to work.', de: 'Zur Arbeit darf man Jeans tragen.' }
      ] },
    { id: 'ru-w5-platye', pos: 'noun', level: 'A2', t: 'пл+атье', gender: 'n', plural: 'пл+атья', en: 'dress', de: 'das Kleid',
      examples: [
        { t: 'Он+а в+ыбрала [[пл+атье]] за пять мин+ут, а т+уфли за пять нед+ель.', en: 'She chose the dress in five minutes and the shoes in five weeks.', de: 'Das Kleid hat sie in fünf Minuten ausgesucht, die Schuhe in fünf Wochen.' },
        { t: 'У неё н+овое кр+асное [[пл+атье]].', en: 'She has a new red dress.', de: 'Sie hat ein neues rotes Kleid.' }
      ] },
    { id: 'ru-w5-yubka', pos: 'noun', level: 'A2', t: '+юбка', gender: 'f', plural: '+юбки', en: 'skirt', de: 'der Rock',
      examples: [
        { t: 'Шотл+андец объясн+ил, что +это не [[+юбка]].', en: 'The Scotsman explained that it wasn’t a skirt.', de: 'Der Schotte erklärte, dass das kein Rock sei.' },
        { t: 'Он+а над+ела чёрную [[+юбку]].', en: 'She put on a black skirt.', de: 'Sie zog einen schwarzen Rock an.' }
      ] },
    { id: 'ru-w5-kurtka', pos: 'noun', level: 'A2', t: 'к+уртка', gender: 'f', plural: 'к+уртки', en: 'jacket', de: 'die Jacke',
      examples: [
        { t: 'В карм+ане зимн+ей [[к+уртки]] я нашёл пр+ошлую з+иму: чек и конф+ету.', en: 'In my winter jacket pocket I found last winter: a receipt and a sweet.', de: 'In der Tasche der Winterjacke fand ich den letzten Winter: einen Kassenzettel und ein Bonbon.' },
        { t: 'Застегн+и [[к+уртку]], на +улице в+етер.', en: 'Do up your jacket, it’s windy outside.', de: 'Mach die Jacke zu, draußen ist es windig.' }
      ] },
    { id: 'ru-w5-palto', pos: 'noun', level: 'A2', t: 'пальт+о', gender: 'n', en: 'coat', de: 'der Mantel',
      examples: [
        { t: 'Сл+ово «[[пальт+о]]» не измен+яется, а вот моё пальт+о уж+е измен+илось.', en: 'The Russian word for “coat” never changes, but my coat certainly has.', de: 'Das russische Wort für „Mantel“ verändert sich nie, mein Mantel aber schon.' },
        { t: 'Пов+есьте [[пальт+о]] в шкаф.', en: 'Hang your coat in the wardrobe.', de: 'Hängen Sie den Mantel in den Schrank.' }
      ] },
    { id: 'ru-w5-shapka', pos: 'noun', level: 'A2', t: 'ш+апка', gender: 'f', plural: 'ш+апки', en: '(warm) hat', de: 'die Mütze',
      examples: [
        { t: 'Для м+амы без [[ш+апки]] х+олодно уж+е при плюс десят+и.', en: 'As far as Mum’s concerned, ten degrees is too cold to go without a hat.', de: 'Für Mama ist es ohne Mütze schon bei plus zehn Grad zu kalt.' },
        { t: 'Над+ень [[ш+апку]] и перч+атки.', en: 'Put on your hat and gloves.', de: 'Setz die Mütze auf und zieh Handschuhe an.' }
      ] },
    { id: 'ru-w5-obuv', pos: 'noun', level: 'A2', t: '+обувь', gender: 'f', en: 'footwear, shoes', de: 'die Schuhe, das Schuhwerk',
      examples: [
        { t: 'В Росс+ии в гост+ях сним+ают [[+обувь]], по+этому носк+и должн+ы быть ц+елыми.', en: 'In Russia you take your shoes off when visiting, so your socks must be free of holes.', de: 'In Russland zieht man bei Besuchen die Schuhe aus, also dürfen die Socken keine Löcher haben.' },
        { t: 'Магаз+ин [[+обуви]] на втор+ом этаж+е.', en: 'The shoe shop is on the first floor.', de: 'Das Schuhgeschäft ist im ersten Stock.' }
      ] },
    { id: 'ru-w5-botinki', pos: 'noun', level: 'A2', t: 'бот+инки', gender: 'pl', en: '(ankle) boots, shoes', de: 'die Schuhe, die Stiefeletten',
      examples: [
        { t: 'Щен+ок съел од+ин [[бот+инок]] и сказ+ал взгл+ядом: «Принес+и втор+ой».', en: 'The puppy ate one shoe and said with his eyes: “Bring the other one.”', de: 'Der Welpe fraß einen Schuh, und sein Blick sagte: „Bring den zweiten.“' },
        { t: 'Мо+и [[бот+инки]] пром+окли.', en: 'My boots are soaked.', de: 'Meine Schuhe sind durchnässt.' }
      ] },
    { id: 'ru-w5-tufli', pos: 'noun', level: 'A2', t: 'т+уфли', gender: 'pl', en: '(dress) shoes', de: 'die Schuhe (elegant)',
      examples: [
        { t: 'Он+а пришл+а в [[т+уфлях]], а ушл+а в чуж+их т+апочках.', en: 'She arrived in smart shoes and left in someone else’s slippers.', de: 'Sie kam in eleganten Schuhen und ging in fremden Hausschuhen.' },
        { t: '+Эти [[т+уфли]] мне мал+ы.', en: 'These shoes are too small for me.', de: 'Diese Schuhe sind mir zu klein.' }
      ] },
    { id: 'ru-w5-nosok', pos: 'noun', level: 'A2', t: 'нос+ок', gender: 'm', plural: 'носк+и', en: 'sock', de: 'die Socke',
      examples: [
        { t: 'Стир+альная маш+ина берёт пл+ату: од+ин [[нос+ок]] за ст+ирку.', en: 'The washing machine charges a fee: one sock per wash.', de: 'Die Waschmaschine verlangt eine Gebühr: eine Socke pro Wäsche.' },
        { t: 'Б+абушка связ+ала мне тёплые [[носк+и]].', en: 'Grandma knitted me warm socks.', de: 'Oma hat mir warme Socken gestrickt.' }
      ] },
    { id: 'ru-w5-ochki', pos: 'noun', level: 'A2', t: 'очк+и', gender: 'pl', en: 'glasses, spectacles', de: 'die Brille',
      examples: [
        { t: 'Он над+ел [[очк+и]], ув+идел свой п+очерк и снял очк+и.', en: 'He put on his glasses, saw his handwriting and took them off.', de: 'Er setzte die Brille auf, sah seine Handschrift und nahm sie wieder ab.' },
        { t: 'Без [[очк+ов]] я ничег+о не в+ижу.', en: 'I can’t see anything without my glasses.', de: 'Ohne Brille sehe ich nichts.' }
      ] },
    { id: 'ru-w5-zont', pos: 'noun', level: 'A2', t: 'зонт', gender: 'm', plural: 'зонт+ы', en: 'umbrella', de: 'der Regenschirm',
      examples: [
        { t: '[[Зонт]] раб+отает пр+осто: взял — с+олнце, заб+ыл — дождь.', en: 'An umbrella works like this: take it and it’s sunny, forget it and it rains.', de: 'Ein Regenschirm funktioniert einfach: mitgenommen – Sonne, vergessen – Regen.' },
        { t: 'Под одн+им [[зонт+ом]] нам т+есно.', en: 'It’s a squeeze under one umbrella.', de: 'Unter einem Schirm ist es für uns eng.' }
      ] },
    { id: 'ru-w5-sumka', pos: 'noun', level: 'A2', t: 'с+умка', gender: 'f', plural: 'с+умки', en: 'bag', de: 'die Tasche',
      examples: [
        { t: 'В её [[с+умке]] есть всё, кр+оме тог+о, что он+а +ищет.', en: 'There’s everything in her bag except what she’s looking for.', de: 'In ihrer Tasche ist alles, nur nicht das, was sie sucht.' },
        { t: 'Пост+авь [[с+умку]] на стул.', en: 'Put the bag on the chair.', de: 'Stell die Tasche auf den Stuhl.' }
      ] },
    { id: 'ru-w5-karman', pos: 'noun', level: 'A2', t: 'карм+ан', gender: 'm', plural: 'карм+аны', en: 'pocket', de: 'die Tasche (Hosentasche)',
      examples: [
        { t: 'У нег+о в [[карм+ане]] к+амни, болт и полконф+еты. Ем+у с+орок лет.', en: 'He’s got stones, a bolt and half a sweet in his pocket. He’s forty.', de: 'In seiner Tasche sind Steine, eine Schraube und ein halbes Bonbon. Er ist vierzig.' },
        { t: 'Не держ+и р+уки в [[карм+анах]].', en: 'Don’t keep your hands in your pockets.', de: 'Nimm die Hände aus den Taschen.' }
      ] },
    { id: 'ru-w5-odevatsya', pos: 'verb', level: 'A2', t: 'одев+аться', aspect: 'impf', forms: { praes: 'одев+аюсь, одев+аешься', praet: 'одев+ался', perf: 'pf. од+еться (од+енусь, од+енешься)' }, en: 'to get dressed; to dress', de: 'sich anziehen; sich kleiden',
      examples: [
        { t: 'Он [[одев+ается]] в темнот+е, и +это зам+етно.', en: 'He gets dressed in the dark, and it shows.', de: 'Er zieht sich im Dunkeln an, und das merkt man.' },
        { t: '[[Од+енься]] тепл+о, там мор+оз.', en: 'Dress warmly, it’s freezing out there.', de: 'Zieh dich warm an, draußen friert es.' }
      ] },
    { id: 'ru-w5-krasivyy', pos: 'adj', level: 'A2', t: 'крас+ивый', en: 'beautiful, handsome', de: 'schön',
      examples: [
        { t: 'Как+ой [[крас+ивый]] торт! Кто ег+о пок+усал?', en: 'What a beautiful cake! Who’s bitten it?', de: 'Was für eine schöne Torte! Wer hat reingebissen?' },
        { t: 'У теб+я крас+ивая ул+ыбка, а г+олос ещё [[крас+ивее]].', en: 'You have a beautiful smile, and an even more beautiful voice.', de: 'Du hast ein schönes Lächeln und eine noch schönere Stimme.' }
      ] },
    { id: 'ru-w5-modnyy', pos: 'adj', level: 'B1', t: 'м+одный', en: 'fashionable, trendy', de: 'modisch',
      examples: [
        { t: 'Д+едушкин св+итер сн+ова стал [[м+одным]].', en: 'Grandpa’s jumper has come back into fashion.', de: 'Opas Pullover ist wieder modern.' },
        { t: 'Он+а всегд+а в [[м+одной]] од+ежде.', en: 'She always wears fashionable clothes.', de: 'Sie trägt immer modische Kleidung.' }
      ] },
    { id: 'ru-w5-vysokiy', pos: 'adj', level: 'A2', t: 'выс+окий', en: 'tall, high', de: 'groß, hoch',
      examples: [
        { t: 'Он так+ой [[выс+окий]], что узнаёт о дожд+е п+ервым.', en: 'He’s so tall that he’s the first to know when it’s raining.', de: 'Er ist so groß, dass er als Erster merkt, wenn es regnet.' },
        { t: '+Это с+амое [[выс+окое]] зд+ание в г+ороде.', en: 'This is the tallest building in the city.', de: 'Das ist das höchste Gebäude der Stadt.' }
      ] }
  ] });
})();
