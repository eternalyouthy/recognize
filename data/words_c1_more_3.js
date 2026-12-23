/* German words for B2–C1: every B2 topic brought up to about 50 cards. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function X(o, level, ru, en, e, note) {
    o.level = level; o.ru = ru; o.en = en; o.de = o.t; o.examples = [e];
    if (note) o.note = { ru: note[0], en: note[1] };
    return o;
  }
  function N(id, article, t, plural, level, ru, en, e, note) {
    var o = { id: id, pos: 'noun', article: article, t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, en, e, note);
  }
  function V(id, t, forms, level, ru, en, e, note) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, en, e, note);
  }
  function W(id, pos, t, level, ru, en, e, note) { return X({ id: id, pos: pos, t: t }, level, ru, en, e, note); }

  GT.register({ tab: 'words', topic: 'b2_psyche', items: [
    N('w8-ausgeglichenheit', 'die', 'Ausgeglichenheit', '', 'B2', 'уравновешенность', 'composure, inner balance',
      ex('Yoga hilft ihr, ihre [[Ausgeglichenheit]] zu bewahren.', 'Йога помогает ей сохранять душевное равновесие.', 'Yoga helps her keep her inner balance.')),
    N('w8-gefuehlsausbruch', 'der', 'Gefühlsausbruch', 'die Gefühlsausbrüche', 'B2', 'вспышка эмоций', 'emotional outburst',
      ex('Nach seinem [[Gefühlsausbruch]] war es im Zimmer ganz still.', 'После его вспышки в комнате стало совсем тихо.', 'After his emotional outburst the room went completely quiet.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_medien', items: [
    N('w8-klickzahl', 'die', 'Klickzahl', 'die Klickzahlen', 'B2', 'число просмотров, кликов', 'number of clicks, views',
      ex('Das Video hat fantastische [[Klickzahlen]], aber kaum Inhalt.', 'У видео фантастическое число просмотров, а содержания почти нет.', 'The video has fantastic view counts but hardly any substance.')),
    V('w8-stummschalten', 'stummschalten', ['schaltet stumm', 'schaltete stumm', 'hat stummgeschaltet'], 'B2', 'отключить звук', 'to mute',
      ex('Bitte [[schalten]] Sie Ihr Mikrofon [[stumm]].', 'Пожалуйста, отключите микрофон.', 'Please mute your microphone.')),
    N('w8-livestream', 'der', 'Livestream', 'die Livestreams', 'B2', 'прямая трансляция', 'livestream',
      ex('Das Konzert wird im [[Livestream]] übertragen.', 'Концерт показывают в прямой трансляции.', 'The concert is being shown on a livestream.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_umwelt', items: [
    N('w8-einwegverpackung', 'die', 'Einwegverpackung', 'die Einwegverpackungen', 'B2', 'одноразовая упаковка', 'disposable packaging',
      ex('Das Café verzichtet seit Mai auf [[Einwegverpackungen]].', 'С мая кафе отказалось от одноразовой упаковки.', 'The café has done without disposable packaging since May.')),
    N('w8-pfandflasche', 'die', 'Pfandflasche', 'die Pfandflaschen', 'B2', 'бутылка, которую сдают за деньги', 'returnable bottle',
      ex('Wir bringen die [[Pfandflaschen]] zurück zum Supermarkt.', 'Мы сдаём бутылки обратно в супермаркет.', 'We take the returnable bottles back to the supermarket.')),
    N('w8-umweltschuetzer', 'der', 'Umweltschützer', 'die Umweltschützer', 'B2', 'защитник природы, эколог', 'environmentalist',
      ex('[[Umweltschützer]] protestieren gegen den Bau der Straße.', 'Защитники природы протестуют против строительства дороги.', 'Environmentalists are protesting against the construction of the road.')),
    N('w8-kompost', 'der', 'Kompost', 'die Komposte', 'B2', 'компост', 'compost',
      ex('Kaffeesatz und Eierschalen gehören auf den [[Kompost]].', 'Кофейную гущу и яичную скорлупу кладут в компост.', 'Coffee grounds and eggshells go on the compost.')),
    V('w8-wiederverwerten', 'wiederverwerten', ['verwertet wieder', 'verwertete wieder', 'hat wiederverwertet'], 'B2', 'перерабатывать, использовать повторно', 'to recycle',
      ex('Altes Glas lässt sich fast vollständig [[wiederverwerten]].', 'Старое стекло можно переработать почти полностью.', 'Old glass can be recycled almost completely.')),
    N('w8-mikroplastik', 'das', 'Mikroplastik', '', 'B2', 'микропластик', 'microplastics',
      ex('Sogar im Schnee der Alpen wurde [[Mikroplastik]] gefunden.', 'Микропластик нашли даже в альпийском снегу.', 'Microplastics have even been found in Alpine snow.')),
    N('w8-waldbrand', 'der', 'Waldbrand', 'die Waldbrände', 'B2', 'лесной пожар', 'forest fire, wildfire',
      ex('Wegen der Trockenheit ist die Gefahr von [[Waldbränden]] hoch.', 'Из-за засухи высока опасность лесных пожаров.', 'Because of the drought there’s a high risk of forest fires.')),
    W('w8-umweltschonend', 'adj', 'umweltschonend', 'B2', 'щадящий окружающую среду', 'eco-friendly, low-impact',
      ex('Wir putzen nur noch mit [[umweltschonenden]] Mitteln.', 'Мы убираем теперь только экологичными средствами.', 'We now clean only with eco-friendly products.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_wirtschaft', items: [
    N('w8-preissteigerung', 'die', 'Preissteigerung', 'die Preissteigerungen', 'B2', 'повышение цен', 'price increase',
      ex('Viele Familien spüren die [[Preissteigerungen]] beim Einkaufen.', 'Многие семьи ощущают рост цен, когда ходят за покупками.', 'Many families notice the price increases when they go shopping.')),
    N('w8-verbraucherschutz', 'der', 'Verbraucherschutz', '', 'B2', 'защита прав потребителей', 'consumer protection',
      ex('Beim [[Verbraucherschutz]] gibt es noch große Lücken.', 'В защите прав потребителей ещё есть большие пробелы.', 'There are still big gaps in consumer protection.')),
    N('w8-konkurrenzkampf', 'der', 'Konkurrenzkampf', 'die Konkurrenzkämpfe', 'B2', 'конкурентная борьба', 'competition, rivalry',
      ex('Zwischen den Billigfliegern herrscht ein harter [[Konkurrenzkampf]].', 'Между бюджетными авиакомпаниями идёт жёсткая конкурентная борьба.', 'There is fierce competition between the budget airlines.')),
    N('w8-handelsabkommen', 'das', 'Handelsabkommen', 'die Handelsabkommen', 'B2', 'торговое соглашение', 'trade agreement',
      ex('Nach zehn Jahren wurde das [[Handelsabkommen]] endlich unterzeichnet.', 'Через десять лет торговое соглашение наконец подписали.', 'After ten years the trade agreement was finally signed.')),
    N('w8-rabattaktion', 'die', 'Rabattaktion', 'die Rabattaktionen', 'B2', 'акция со скидками', 'discount campaign',
      ex('Während der [[Rabattaktion]] standen die Leute bis auf die Straße Schlange.', 'Во время акции со скидками очередь стояла до самой улицы.', 'During the discount campaign the queue went out into the street.')),
    N('w8-kleinunternehmer', 'der', 'Kleinunternehmer', 'die Kleinunternehmer', 'B2', 'мелкий предприниматель', 'small business owner',
      ex('Für [[Kleinunternehmer]] sind die hohen Mieten ein Problem.', 'Для мелких предпринимателей высокая арендная плата — проблема.', 'High rents are a problem for small business owners.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_gesellschaft', items: [
    V('w8-benachteiligen', 'benachteiligen', ['benachteiligt', 'benachteiligte', 'hat benachteiligt'], 'B2', 'ставить в невыгодное положение, ущемлять', 'to disadvantage',
      ex('Das neue Gesetz [[benachteiligt]] Alleinstehende.', 'Новый закон ставит одиноких людей в невыгодное положение.', 'The new law disadvantages single people.')),
    N('w8-stammtisch', 'der', 'Stammtisch', 'die Stammtische', 'B2', 'компания завсегдатаев; регулярная встреча в кафе или пивной', 'regulars’ table, regular get-together',
      ex('Jeden Donnerstag trifft sich der [[Stammtisch]] im „Goldenen Hirsch“.', 'Каждый четверг компания завсегдатаев встречается в «Золотом олене».', 'The regulars meet at the “Goldener Hirsch” every Thursday.')),
    N('w8-bevoelkerungsschicht', 'die', 'Bevölkerungsschicht', 'die Bevölkerungsschichten', 'B2', 'слой населения', 'section of the population',
      ex('Die Partei wird von allen [[Bevölkerungsschichten]] gewählt.', 'За эту партию голосуют все слои населения.', 'People from all sections of the population vote for the party.')),
    N('w8-gemeinschaftsgefuehl', 'das', 'Gemeinschaftsgefühl', '', 'B2', 'чувство общности', 'sense of community',
      ex('Das Straßenfest stärkt das [[Gemeinschaftsgefühl]] im Viertel.', 'Уличный праздник укрепляет чувство общности в районе.', 'The street party strengthens the sense of community in the area.')),
    N('w8-nachbarschaftshilfe', 'die', 'Nachbarschaftshilfe', '', 'B2', 'соседская взаимопомощь', 'neighbourly help',
      ex('Über die [[Nachbarschaftshilfe]] fand sie jemanden, der für sie einkauft.', 'Через соседскую взаимопомощь она нашла человека, который ходит для неё в магазин.', 'Through the neighbourhood help scheme she found someone to do her shopping.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_bildung', items: [
    N('w8-lernstoff', 'der', 'Lernstoff', '', 'B2', 'учебный материал', 'material to be learnt',
      ex('Vor der Prüfung wiederholten wir den gesamten [[Lernstoff]].', 'Перед экзаменом мы повторили весь материал.', 'Before the exam we went over all the material again.')),
    V('w8-sitzenbleiben', 'sitzenbleiben', ['bleibt sitzen', 'blieb sitzen', 'ist sitzengeblieben'], 'B2', 'остаться на второй год (разг.)', 'to have to repeat a year (informal)',
      ex('In der siebten Klasse [[ist]] er [[sitzengeblieben]].', 'В седьмом классе он остался на второй год.', 'He had to repeat his seventh year at school.')),
    N('w8-lehrplan', 'der', 'Lehrplan', 'die Lehrpläne', 'B2', 'учебный план, программа', 'curriculum, syllabus',
      ex('Programmieren steht inzwischen auf dem [[Lehrplan]].', 'Программирование теперь входит в учебную программу.', 'Coding is now on the curriculum.')),
    N('w8-klausur', 'die', 'Klausur', 'die Klausuren', 'B2', 'письменная контрольная, экзаменационная работа', 'written exam, test',
      ex('Nächste Woche schreiben wir eine [[Klausur]] in Mathe.', 'На следующей неделе мы пишем контрольную по математике.', 'We’ve got a written maths exam next week.')),
    V('w8-bueffeln', 'büffeln', ['büffelt', 'büffelte', 'hat gebüffelt'], 'B2', 'зубрить (разг.)', 'to cram, to swot (informal)',
      ex('Die ganze Nacht [[hat]] sie Vokabeln [[gebüffelt]].', 'Она всю ночь зубрила слова.', 'She spent all night cramming vocabulary.')),
    N('w8-vorlesung', 'die', 'Vorlesung', 'die Vorlesungen', 'B2', 'лекция', 'lecture',
      ex('Die [[Vorlesung]] beginnt pünktlich um Viertel nach neun.', 'Лекция начинается ровно в четверть десятого.', 'The lecture starts at quarter past nine sharp.')),
    N('w8-hoersaal', 'der', 'Hörsaal', 'die Hörsäle', 'B2', 'лекционный зал, аудитория', 'lecture hall',
      ex('Der [[Hörsaal]] war so voll, dass viele auf der Treppe saßen.', 'Аудитория была так переполнена, что многие сидели на ступеньках.', 'The lecture hall was so full that many people sat on the steps.')),
    N('w8-pruefungsangst', 'die', 'Prüfungsangst', 'die Prüfungsängste', 'B2', 'страх перед экзаменом', 'exam nerves',
      ex('Gegen [[Prüfungsangst]] hilft vor allem gute Vorbereitung.', 'От страха перед экзаменом лучше всего помогает хорошая подготовка.', 'Good preparation is the best cure for exam nerves.')),
    N('w8-abschlussarbeit', 'die', 'Abschlussarbeit', 'die Abschlussarbeiten', 'B2', 'дипломная, выпускная работа', 'dissertation, final thesis',
      ex('Für ihre [[Abschlussarbeit]] hat sie zwanzig Lehrer interviewt.', 'Для дипломной работы она взяла интервью у двадцати учителей.', 'She interviewed twenty teachers for her dissertation.')),
    N('w8-volkshochschule', 'die', 'Volkshochschule', 'die Volkshochschulen', 'B2', 'народный университет, центр образования для взрослых', 'adult education centre',
      ex('An der [[Volkshochschule]] lerne ich abends Italienisch.', 'По вечерам я учу итальянский на курсах для взрослых.', 'I’m learning Italian at evening classes at the adult education centre.')),
    N('w8-klassenfahrt', 'die', 'Klassenfahrt', 'die Klassenfahrten', 'B2', 'поездка всем классом', 'school trip',
      ex('Auf der [[Klassenfahrt]] ist keiner vor zwei Uhr eingeschlafen.', 'В поездке с классом никто не засыпал раньше двух.', 'Nobody got to sleep before two on the school trip.')),
    N('w8-auslandssemester', 'das', 'Auslandssemester', 'die Auslandssemester', 'B2', 'семестр за границей', 'semester abroad',
      ex('Während des [[Auslandssemesters]] in Porto hat er surfen gelernt.', 'Во время семестра в Порту он научился сёрфингу.', 'During his semester abroad in Porto he learned to surf.')),
    W('w8-wissbegierig', 'adj', 'wissbegierig', 'B2', 'любознательный', 'eager to learn, inquisitive',
      ex('Die Kinder sind [[wissbegierig]] und stellen ständig Fragen.', 'Дети любознательны и постоянно задают вопросы.', 'The children are inquisitive and are always asking questions.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_wohnen', items: [
    N('w8-untermieter', 'der', 'Untermieter', 'die Untermieter', 'B2', 'субарендатор, жилец', 'subtenant, lodger',
      ex('Unser [[Untermieter]] zahlt 400 Euro für das kleine Zimmer.', 'Наш жилец платит 400 евро за маленькую комнату.', 'Our lodger pays 400 euros for the small room.')),
    N('w8-dachboden', 'der', 'Dachboden', 'die Dachböden', 'B2', 'чердак', 'attic, loft',
      ex('Auf dem [[Dachboden]] stehen noch Omas Koffer.', 'На чердаке до сих пор стоят бабушкины чемоданы.', 'Grandma’s suitcases are still up in the attic.')),
    W('w8-hellhoerig', 'adj', 'hellhörig', 'B2', 'с плохой звукоизоляцией', 'poorly soundproofed, with thin walls',
      ex('Die Wohnung ist so [[hellhörig]], dass ich den Nachbarn schnarchen höre.', 'В квартире такая слышимость, что я слышу, как храпит сосед.', 'The walls are so thin that I can hear my neighbour snoring.')),
    N('w8-abstellraum', 'der', 'Abstellraum', 'die Abstellräume', 'B2', 'кладовка', 'storage room, box room',
      ex('Der Staubsauger steht im [[Abstellraum]].', 'Пылесос стоит в кладовке.', 'The vacuum cleaner is in the storage room.')),
    N('w8-rauchmelder', 'der', 'Rauchmelder', 'die Rauchmelder', 'B2', 'датчик дыма', 'smoke detector',
      ex('Der [[Rauchmelder]] piept, weil die Batterie leer ist.', 'Датчик дыма пищит, потому что села батарейка.', 'The smoke detector is beeping because the battery is flat.')),
    W('w8-verstopft', 'adj', 'verstopft', 'B2', 'засорённый', 'blocked',
      ex('Der Abfluss in der Dusche ist schon wieder [[verstopft]].', 'Слив в душе опять засорился.', 'The shower drain is blocked again.')),
    N('w8-sperrmuell', 'der', 'Sperrmüll', '', 'B2', 'крупногабаритный мусор', 'bulky waste',
      ex('Das alte Sofa kommt morgen auf den [[Sperrmüll]].', 'Старый диван завтра отправится на свалку крупного мусора.', 'The old sofa is going out with the bulky waste tomorrow.')),
    N('w8-waschkeller', 'der', 'Waschkeller', 'die Waschkeller', 'B2', 'прачечная в подвале', 'laundry room in the basement',
      ex('Im [[Waschkeller]] hängt ein Plan, wer wann waschen darf.', 'В подвальной прачечной висит график, кто когда может стирать.', 'There’s a rota in the basement laundry room showing who can wash when.')),
    N('w8-wohngegend', 'die', 'Wohngegend', 'die Wohngegenden', 'B2', 'жилой район', 'residential area',
      ex('Sie ziehen in eine ruhige [[Wohngegend]] am Stadtrand.', 'Они переезжают в тихий жилой район на окраине.', 'They’re moving to a quiet residential area on the edge of town.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_beziehungen', items: [
    N('w8-fernbeziehung', 'die', 'Fernbeziehung', 'die Fernbeziehungen', 'B2', 'отношения на расстоянии', 'long-distance relationship',
      ex('Nach zwei Jahren [[Fernbeziehung]] zieht er endlich zu ihr.', 'После двух лет отношений на расстоянии он наконец переезжает к ней.', 'After two years of a long-distance relationship he’s finally moving in with her.')),
    N('w8-lebensgefaehrte', 'der', 'Lebensgefährte', 'die Lebensgefährten', 'B2', 'спутник жизни, гражданский муж', 'partner (you live with)',
      ex('Ihr [[Lebensgefährte]] kümmert sich um den Garten.', 'Садом занимается её спутник жизни.', 'Her partner looks after the garden.')),
    N('w8-machtspiel', 'das', 'Machtspiel', 'die Machtspiele', 'B2', 'борьба за власть, манипуляции', 'power game',
      ex('Wer sich zuerst meldet, ist für ihn ein [[Machtspiel]].', 'Кто первым напишет — для него это борьба за власть.', 'For him, who gets in touch first is a power game.')),
    V('w8-sich-verkrachen', 'sich verkrachen', ['verkracht sich', 'verkrachte sich', 'hat sich verkracht'], 'B2', 'рассориться (разг.)', 'to fall out (informal)',
      ex('Die Brüder [[haben sich]] wegen des Erbes [[verkracht]].', 'Братья рассорились из-за наследства.', 'The brothers fell out over the inheritance.')),
    V('w8-sich-verloben', 'sich verloben', ['verlobt sich', 'verlobte sich', 'hat sich verlobt'], 'B2', 'обручиться', 'to get engaged',
      ex('Sie [[haben sich]] am Strand von Rügen [[verlobt]].', 'Они обручились на пляже острова Рюген.', 'They got engaged on the beach on Rügen.')),
    N('w8-liebeskummer', 'der', 'Liebeskummer', '', 'B2', 'страдания из-за несчастной любви', 'heartache, lovesickness',
      ex('Gegen [[Liebeskummer]] hilft nur Zeit.', 'От несчастной любви лечит только время.', 'Only time heals heartache.')),
    N('w8-freundeskreis', 'der', 'Freundeskreis', 'die Freundeskreise', 'B2', 'круг друзей', 'circle of friends',
      ex('Aus unserem [[Freundeskreis]] sind fast alle verheiratet.', 'В нашем кругу друзей почти все женаты.', 'Almost everyone in our circle of friends is married.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_wissenschaft', items: [
    N('w8-messwert', 'der', 'Messwert', 'die Messwerte', 'B2', 'показание прибора, измеренное значение', 'reading, measured value',
      ex('Die [[Messwerte]] weichen kaum voneinander ab.', 'Измеренные значения почти не отличаются друг от друга.', 'The readings hardly differ from one another.')),
    N('w8-versuchsreihe', 'die', 'Versuchsreihe', 'die Versuchsreihen', 'B2', 'серия экспериментов', 'series of experiments',
      ex('Erst die dritte [[Versuchsreihe]] brachte ein klares Ergebnis.', 'Только третья серия экспериментов дала ясный результат.', 'Only the third series of experiments gave a clear result.')),
    N('w8-forschungsgebiet', 'das', 'Forschungsgebiet', 'die Forschungsgebiete', 'B2', 'область исследований', 'field of research',
      ex('Ihr [[Forschungsgebiet]] ist der Schlaf von Vögeln.', 'Область её исследований — сон птиц.', 'Her field of research is how birds sleep.')),
    W('w8-nachweisbar', 'adj', 'nachweisbar', 'B2', 'доказуемый, обнаруживаемый', 'detectable, demonstrable',
      ex('Der Stoff ist noch nach Wochen im Blut [[nachweisbar]].', 'Вещество обнаруживается в крови даже спустя недели.', 'The substance can still be detected in the blood weeks later.')),
    N('w8-strahlung', 'die', 'Strahlung', 'die Strahlungen', 'B2', 'излучение', 'radiation',
      ex('Die Sonnencreme schützt die Haut vor schädlicher [[Strahlung]].', 'Крем от солнца защищает кожу от вредного излучения.', 'Sun cream protects your skin from harmful radiation.')),
    N('w8-vorlaeufer', 'der', 'Vorläufer', 'die Vorläufer', 'B2', 'предшественник', 'forerunner, precursor',
      ex('Dieses Gerät gilt als [[Vorläufer]] des Smartphones.', 'Это устройство считают предшественником смартфона.', 'This device is regarded as the forerunner of the smartphone.')),
    V('w8-tuefteln', 'tüfteln', ['tüftelt', 'tüftelte', 'hat getüftelt'], 'B2', 'мастерить, корпеть, придумывая решение', 'to tinker, to puzzle away',
      ex('Jahrelang [[tüftelte]] er in der Garage an seinem Motor.', 'Он годами возился в гараже со своим мотором.', 'For years he tinkered with his engine in the garage.')),
    N('w8-sensor', 'der', 'Sensor', 'die Sensoren', 'B2', 'датчик', 'sensor',
      ex('Ein [[Sensor]] schaltet das Licht ein, sobald jemand vorbeigeht.', 'Датчик включает свет, как только кто-то проходит мимо.', 'A sensor switches on the light as soon as someone walks past.')),
    N('w8-teilchen', 'das', 'Teilchen', 'die Teilchen', 'B2', 'частица', 'particle',
      ex('Die [[Teilchen]] sind viel kleiner als ein Haar.', 'Эти частицы намного меньше волоса.', 'The particles are much smaller than a hair.')),
    N('w8-reagenzglas', 'das', 'Reagenzglas', 'die Reagenzgläser', 'B2', 'пробирка', 'test tube',
      ex('Im [[Reagenzglas]] färbte sich die Flüssigkeit blau.', 'Жидкость в пробирке посинела.', 'The liquid in the test tube turned blue.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_recht', items: [
    N('w8-rechtsschutzversicherung', 'die', 'Rechtsschutzversicherung', 'die Rechtsschutzversicherungen', 'B2', 'страховка судебных расходов', 'legal expenses insurance',
      ex('Meine [[Rechtsschutzversicherung]] übernimmt die Anwaltskosten.', 'Моя страховка судебных расходов покрывает услуги адвоката.', 'My legal expenses insurance covers the lawyer’s fees.')),
    W('w8-volljaehrig', 'adj', 'volljährig', 'B2', 'совершеннолетний', 'of age',
      ex('Mit achtzehn ist man in Deutschland [[volljährig]].', 'В Германии совершеннолетними становятся в восемнадцать.', 'In Germany you come of age at eighteen.')),
    W('w8-minderjaehrig', 'adj', 'minderjährig', 'B2', 'несовершеннолетний', 'underage, under 18',
      ex('Für [[minderjährige]] Kinder unterschreiben die Eltern.', 'За несовершеннолетних детей подписывают родители.', 'Parents sign on behalf of children who are minors.')),
    N('w8-rechtsweg', 'der', 'Rechtsweg', '', 'B2', 'судебный порядок, обращение в суд', 'legal action, recourse to the courts',
      ex('Wenn die Firma nicht zahlt, bleibt nur der [[Rechtsweg]].', 'Если фирма не заплатит, останется только обращаться в суд.', 'If the company doesn’t pay, the only option is legal action.')),
    N('w8-anwaltskosten', 'die', 'Anwaltskosten', 'die Anwaltskosten', 'B2', 'расходы на адвоката', 'lawyer’s fees',
      ex('Wer den Prozess verliert, zahlt in der Regel auch die [[Anwaltskosten]] der Gegenseite.', 'Проигравший процесс обычно оплачивает и адвоката другой стороны.', 'Whoever loses the case usually also pays the other side’s lawyer’s fees.'), ['Только во множественном числе.', 'Plural only.']),
    N('w8-rechtsstreit', 'der', 'Rechtsstreit', 'die Rechtsstreite', 'B2', 'судебный спор, тяжба', 'legal dispute, lawsuit',
      ex('Der [[Rechtsstreit]] um das Grundstück dauert schon sechs Jahre.', 'Тяжба из-за участка длится уже шесть лет.', 'The legal dispute over the land has been going on for six years.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_gesundheit', items: [
    N('w8-uebergewicht', 'das', 'Übergewicht', '', 'B2', 'лишний вес', 'excess weight, being overweight',
      ex('[[Übergewicht]] belastet die Knie.', 'Лишний вес даёт нагрузку на колени.', 'Being overweight puts strain on your knees.')),
    N('w8-krankenpflege', 'die', 'Krankenpflege', '', 'B2', 'уход за больными', 'nursing',
      ex('Sie arbeitet seit dreißig Jahren in der [[Krankenpflege]].', 'Она тридцать лет работает в сфере ухода за больными.', 'She has worked in nursing for thirty years.')),
    N('w8-abwehrkraefte', 'die', 'Abwehrkräfte', 'die Abwehrkräfte', 'B2', 'защитные силы организма', 'the body’s defences',
      ex('Bewegung an der frischen Luft stärkt die [[Abwehrkräfte]].', 'Движение на свежем воздухе укрепляет защитные силы организма.', 'Exercise in the fresh air strengthens the body’s defences.'), ['Обычно только во множественном числе.', 'Usually only in the plural.']),
    W('w8-rezeptfrei', 'adj', 'rezeptfrei', 'B2', 'отпускаемый без рецепта', 'over-the-counter',
      ex('Das Schmerzmittel ist [[rezeptfrei]] erhältlich.', 'Это обезболивающее продаётся без рецепта.', 'This painkiller is available over the counter.')),
    N('w8-prellung', 'die', 'Prellung', 'die Prellungen', 'B2', 'ушиб', 'bruise, contusion',
      ex('Zum Glück war es nur eine [[Prellung]] und kein Bruch.', 'К счастью, это был только ушиб, а не перелом.', 'Luckily it was only a bruise, not a fracture.')),
    V('w8-auskurieren', 'auskurieren', ['kuriert aus', 'kurierte aus', 'hat auskuriert'], 'B2', 'вылечить полностью', 'to get over completely',
      ex('[[Kurieren]] Sie die Grippe erst richtig [[aus]].', 'Сначала вылечите грипп как следует.', 'Get over your flu properly first.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_reisen', items: [
    N('w8-zwischenlandung', 'die', 'Zwischenlandung', 'die Zwischenlandungen', 'B2', 'промежуточная посадка', 'stopover',
      ex('Der Flug nach Sydney geht mit [[Zwischenlandung]] in Singapur.', 'Рейс в Сидней летит с посадкой в Сингапуре.', 'The flight to Sydney has a stopover in Singapore.')),
    N('w8-anschlussflug', 'der', 'Anschlussflug', 'die Anschlussflüge', 'B2', 'стыковочный рейс', 'connecting flight',
      ex('Wegen der Verspätung verpassten wir den [[Anschlussflug]].', 'Из-за задержки мы опоздали на стыковочный рейс.', 'Because of the delay we missed our connecting flight.')),
    N('w8-jetlag', 'der', 'Jetlag', 'die Jetlags', 'B2', 'джетлаг, нарушение ритма после перелёта', 'jet lag',
      ex('Am dritten Tag war der [[Jetlag]] endlich vorbei.', 'На третий день джетлаг наконец прошёл.', 'By the third day the jet lag was finally gone.')),
    W('w8-seekrank', 'adj', 'seekrank', 'B2', 'страдающий морской болезнью', 'seasick',
      ex('Auf der Fähre wurde die halbe Klasse [[seekrank]].', 'На пароме полкласса укачало.', 'Half the class got seasick on the ferry.')),
    N('w8-umweg', 'der', 'Umweg', 'die Umwege', 'B2', 'крюк, окольный путь', 'detour',
      ex('Der kleine [[Umweg]] über die Küste lohnt sich.', 'Небольшой крюк вдоль побережья того стоит.', 'The short detour along the coast is worth it.')),
    N('w8-aussichtspunkt', 'der', 'Aussichtspunkt', 'die Aussichtspunkte', 'B2', 'смотровая площадка', 'viewpoint',
      ex('Vom [[Aussichtspunkt]] sieht man bis in die Schweiz.', 'Со смотровой площадки видно до самой Швейцарии.', 'From the viewpoint you can see as far as Switzerland.')),
    V('w8-trampen', 'trampen', ['trampt', 'trampte', 'ist/hat getrampt'], 'B2', 'ездить автостопом', 'to hitchhike',
      ex('Mit zwanzig [[ist]] sie bis nach Portugal [[getrampt]].', 'В двадцать лет она доехала автостопом до Португалии.', 'At twenty she hitchhiked all the way to Portugal.')),
    N('w8-reiselust', 'die', 'Reiselust', '', 'B2', 'тяга к путешествиям', 'love of travel',
      ex('Auch mit achtzig hat er seine [[Reiselust]] nicht verloren.', 'И в восемьдесят он не утратил тяги к путешествиям.', 'Even at eighty he hasn’t lost his love of travel.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_kultur', items: [
    N('w8-kabarett', 'das', 'Kabarett', 'die Kabaretts', 'B2', 'сатирическое кабаре', 'satirical cabaret',
      ex('Im [[Kabarett]] bekommt jede Partei ihr Fett weg.', 'В сатирическом кабаре достаётся каждой партии.', 'In political cabaret every party gets its share of mockery.')),
    N('w8-brettspiel', 'das', 'Brettspiel', 'die Brettspiele', 'B2', 'настольная игра', 'board game',
      ex('Bei Regen holen wir die [[Brettspiele]] raus.', 'Когда идёт дождь, мы достаём настольные игры.', 'When it rains, we get out the board games.')),
    N('w8-volksfest', 'das', 'Volksfest', 'die Volksfeste', 'B2', 'народное гулянье, ярмарка', 'fair, public festival',
      ex('Auf dem [[Volksfest]] gibt es ein Riesenrad.', 'На народном гулянье есть колесо обозрения.', 'There’s a big wheel at the fair.')),
    N('w8-vorverkauf', 'der', 'Vorverkauf', 'die Vorverkäufe', 'B2', 'предварительная продажа', 'advance sale',
      ex('Im [[Vorverkauf]] kosten die Karten fünf Euro weniger.', 'В предварительной продаже билеты на пять евро дешевле.', 'Tickets are five euros cheaper in advance.')),
    N('w8-freilichtmuseum', 'das', 'Freilichtmuseum', 'die Freilichtmuseen', 'B2', 'музей под открытым небом', 'open-air museum',
      ex('Im [[Freilichtmuseum]] stehen Bauernhäuser aus drei Jahrhunderten.', 'В музее под открытым небом стоят крестьянские дома трёх столетий.', 'The open-air museum has farmhouses from three centuries.')),
    N('w8-premiere', 'die', 'Premiere', 'die Premieren', 'B2', 'премьера', 'premiere, opening night',
      ex('Nach der [[Premiere]] klatschte das Publikum zehn Minuten lang.', 'После премьеры публика хлопала десять минут.', 'After the premiere the audience clapped for ten minutes.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_adjectives', items: [
    W('w8-tollpatschig', 'adj', 'tollpatschig', 'B2', 'неуклюжий', 'clumsy',
      ex('Ich bin so [[tollpatschig]], schon wieder ist ein Glas kaputt.', 'Я такой неуклюжий, опять стакан разбил.', 'I’m so clumsy – I’ve broken another glass.')),
    W('w8-muehsam', 'adj', 'mühsam', 'B2', 'трудный, утомительный', 'laborious, tedious',
      ex('Es war [[mühsam]], alle Belege zu sortieren.', 'Разложить все чеки было утомительно.', 'Sorting all the receipts was tedious.')),
    W('w8-knifflig', 'adj', 'knifflig', 'B2', 'каверзный, мудрёный', 'tricky',
      ex('Die letzte Frage im Quiz war richtig [[knifflig]].', 'Последний вопрос викторины был по-настоящему каверзным.', 'The last question in the quiz was really tricky.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_concepts', items: [
    N('w8-teufelskreis', 'der', 'Teufelskreis', 'die Teufelskreise', 'B2', 'замкнутый круг', 'vicious circle',
      ex('Schulden machen, um Schulden zu zahlen, ist ein [[Teufelskreis]].', 'Влезать в долги, чтобы отдать долги, — замкнутый круг.', 'Borrowing money to pay off debts is a vicious circle.')),
    N('w8-nebeneffekt', 'der', 'Nebeneffekt', 'die Nebeneffekte', 'B2', 'побочный эффект', 'side effect, by-product',
      ex('Ein angenehmer [[Nebeneffekt]]: Ich schlafe besser.', 'Приятный побочный эффект: я лучше сплю.', 'A pleasant side effect: I sleep better.'), ['О лекарствах говорят «die Nebenwirkung».', 'For medicines the word is “die Nebenwirkung”.']),
    N('w8-kettenreaktion', 'die', 'Kettenreaktion', 'die Kettenreaktionen', 'B2', 'цепная реакция', 'chain reaction',
      ex('Ein einziger Unfall löste eine [[Kettenreaktion]] aus.', 'Одна-единственная авария вызвала цепную реакцию.', 'A single accident set off a chain reaction.')),
    N('w8-ausweg', 'der', 'Ausweg', 'die Auswege', 'B2', 'выход (из ситуации)', 'way out',
      ex('Sie sah keinen anderen [[Ausweg]], als zu kündigen.', 'Она не видела иного выхода, кроме как уволиться.', 'She saw no other way out than to resign.')),
    N('w8-notloesung', 'die', 'Notlösung', 'die Notlösungen', 'B2', 'временный выход, решение от безысходности', 'stopgap, makeshift solution',
      ex('Das Klebeband ist nur eine [[Notlösung]].', 'Скотч — это только временный выход.', 'The sticky tape is only a stopgap.')),
    N('w8-sachverhalt', 'der', 'Sachverhalt', 'die Sachverhalte', 'B2', 'обстоятельства дела, суть', 'facts of the matter',
      ex('Bitte schildern Sie uns den [[Sachverhalt]] schriftlich.', 'Пожалуйста, изложите нам обстоятельства дела письменно.', 'Please describe the facts of the matter to us in writing.')),
    N('w8-grundvoraussetzung', 'die', 'Grundvoraussetzung', 'die Grundvoraussetzungen', 'B2', 'основное условие', 'basic requirement',
      ex('Vertrauen ist die [[Grundvoraussetzung]] für jede Zusammenarbeit.', 'Доверие — основное условие любого сотрудничества.', 'Trust is the basic requirement for any collaboration.')),
    N('w8-patentloesung', 'die', 'Patentlösung', 'die Patentlösungen', 'B2', 'универсальное готовое решение', 'magic formula, quick fix',
      ex('Eine [[Patentlösung]] für Schlafprobleme gibt es nicht.', 'Универсального рецепта от бессонницы не существует.', 'There’s no magic formula for sleep problems.')),
    N('w8-randerscheinung', 'die', 'Randerscheinung', 'die Randerscheinungen', 'B2', 'второстепенное явление', 'marginal phenomenon',
      ex('Elektroautos sind längst keine [[Randerscheinung]] mehr.', 'Электромобили уже давно не редкость.', 'Electric cars stopped being a marginal phenomenon long ago.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_sport', items: [
    N('w8-liegestuetz', 'der', 'Liegestütz', 'die Liegestütze', 'B2', 'отжимание', 'press-up, push-up',
      ex('Er schafft dreißig [[Liegestütze]] am Stück.', 'Он делает тридцать отжиманий подряд.', 'He can do thirty press-ups in a row.')),
    N('w8-trikot', 'das', 'Trikot', 'die Trikots', 'B2', 'футболка игрока, спортивная форма', 'jersey, shirt',
      ex('Die Spieler tauschten nach dem Abpfiff die [[Trikots]].', 'После финального свистка игроки обменялись футболками.', 'The players swapped shirts after the final whistle.')),
    N('w8-elfmeter', 'der', 'Elfmeter', 'die Elfmeter', 'B2', 'пенальти, одиннадцатиметровый', 'penalty',
      ex('In der letzten Minute verschoss er den [[Elfmeter]].', 'На последней минуте он не забил пенальти.', 'He missed the penalty in the last minute.')),
    N('w8-halbzeit', 'die', 'Halbzeit', 'die Halbzeiten', 'B2', 'тайм; перерыв между таймами', 'half; half-time',
      ex('In der zweiten [[Halbzeit]] fielen drei Tore.', 'Во втором тайме забили три гола.', 'There were three goals in the second half.')),
    N('w8-mitgliedsbeitrag', 'der', 'Mitgliedsbeitrag', 'die Mitgliedsbeiträge', 'B2', 'членский взнос', 'membership fee',
      ex('Der [[Mitgliedsbeitrag]] wird vierteljährlich abgebucht.', 'Членский взнос списывают раз в квартал.', 'The membership fee is debited every three months.')),
    N('w8-trainingsplan', 'der', 'Trainingsplan', 'die Trainingspläne', 'B2', 'план тренировок', 'training schedule',
      ex('Der [[Trainingsplan]] sieht zwei Ruhetage pro Woche vor.', 'План тренировок предусматривает два дня отдыха в неделю.', 'The training schedule includes two rest days a week.')),
    V('w8-sich-dehnen', 'sich dehnen', ['dehnt sich', 'dehnte sich', 'hat sich gedehnt'], 'B2', 'растягиваться, делать растяжку', 'to stretch',
      ex('Nach dem Laufen [[dehne]] ich [[mich]] immer kurz.', 'После пробежки я всегда немного растягиваюсь.', 'I always stretch for a bit after a run.')),
    N('w8-pokal', 'der', 'Pokal', 'die Pokale', 'B2', 'кубок', 'cup, trophy',
      ex('Die Kapitänin hob den [[Pokal]] in die Höhe.', 'Капитан команды подняла кубок над головой.', 'The captain lifted the trophy into the air.')),
    N('w8-medaille', 'die', 'Medaille', 'die Medaillen', 'B2', 'медаль', 'medal',
      ex('Mit neununddreißig gewann sie ihre erste [[Medaille]].', 'В тридцать девять лет она завоевала свою первую медаль.', 'She won her first medal at thirty-nine.')),
    N('w8-rekord', 'der', 'Rekord', 'die Rekorde', 'B2', 'рекорд', 'record',
      ex('Der [[Rekord]] hielt fast zwanzig Jahre.', 'Рекорд продержался почти двадцать лет.', 'The record stood for almost twenty years.')),
    N('w8-titelverteidiger', 'der', 'Titelverteidiger', 'die Titelverteidiger', 'B2', 'действующий чемпион', 'defending champion',
      ex('Der [[Titelverteidiger]] ist schon im Achtelfinale ausgeschieden.', 'Действующий чемпион вылетел уже в одной восьмой финала.', 'The defending champions went out as early as the last sixteen.')),
    V('w8-einwechseln', 'einwechseln', ['wechselt ein', 'wechselte ein', 'hat eingewechselt'], 'B2', 'выпустить на замену', 'to bring on (as a substitute)',
      ex('Die Trainerin [[wechselte]] zur Halbzeit zwei Stürmerinnen [[ein]].', 'В перерыве тренер выпустила на замену двух нападающих.', 'The coach brought on two strikers at half-time.')),
    N('w8-foul', 'das', 'Foul', 'die Fouls', 'B2', 'фол, нарушение правил', 'foul',
      ex('Für das [[Foul]] bekam er die Rote Karte.', 'За этот фол он получил красную карточку.', 'He got a red card for the foul.')),
    V('w8-foulen', 'foulen', ['foult', 'foulte', 'hat gefoult'], 'B2', 'нарушить правила против игрока', 'to foul',
      ex('Der Verteidiger [[hat]] ihn von hinten [[gefoult]].', 'Защитник сбил его сзади.', 'The defender fouled him from behind.')),
    V('w8-anpfeifen', 'anpfeifen', ['pfeift an', 'pfiff an', 'hat angepfiffen'], 'B2', 'дать стартовый свисток', 'to blow the whistle to start',
      ex('Das Spiel wird um halb neun [[angepfiffen]].', 'Матч начинается в полдевятого.', 'The match kicks off at half past eight.')),
    N('w8-kondition', 'die', 'Kondition', '', 'B2', 'физическая форма, выносливость', 'fitness, stamina',
      ex('Nach der langen Pause fehlt mir die [[Kondition]].', 'После долгого перерыва мне не хватает физической формы.', 'After the long break I’m not very fit.')),
    N('w8-ehrgeiz', 'der', 'Ehrgeiz', '', 'B2', 'честолюбие, амбиция', 'ambition',
      ex('Im Training packte sie plötzlich der [[Ehrgeiz]].', 'На тренировке в ней вдруг проснулся азарт.', 'During training she was suddenly gripped by ambition.')),
    N('w8-hantel', 'die', 'Hantel', 'die Hanteln', 'B2', 'гантель; штанга', 'dumbbell, barbell',
      ex('Fang lieber mit leichten [[Hanteln]] an.', 'Начни лучше с лёгких гантелей.', 'You’d better start with light dumbbells.')),
    N('w8-sportmuffel', 'der', 'Sportmuffel', 'die Sportmuffel', 'B2', 'человек, который не любит спорт (разг.)', 'person who hates sport (informal)',
      ex('Selbst [[Sportmuffel]] haben beim Tanzen Spaß.', 'Танцевать нравится даже тем, кто терпеть не может спорт.', 'Even people who hate sport enjoy dancing.')),
    N('w8-heimspiel', 'das', 'Heimspiel', 'die Heimspiele', 'B2', 'домашний матч', 'home game',
      ex('Beim [[Heimspiel]] ist das Stadion immer voll.', 'На домашних матчах стадион всегда полон.', 'The stadium is always full for a home game.')),
    N('w8-eigentor', 'das', 'Eigentor', 'die Eigentore', 'B2', 'автогол; промах, которым вредишь самому себе', 'own goal',
      ex('Mit dieser Bemerkung hat er ein [[Eigentor]] geschossen.', 'Этим замечанием он навредил самому себе.', 'He scored an own goal with that remark.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_cooking', items: [
    N('w8-schneebesen', 'der', 'Schneebesen', 'die Schneebesen', 'B2', 'венчик', 'whisk',
      ex('Rühren Sie die Soße mit dem [[Schneebesen]] glatt.', 'Размешайте соус венчиком до однородности.', 'Stir the sauce with a whisk until smooth.')),
    N('w8-messbecher', 'der', 'Messbecher', 'die Messbecher', 'B2', 'мерный стакан', 'measuring jug',
      ex('Der [[Messbecher]] fasst einen Liter.', 'Мерный стакан вмещает литр.', 'The measuring jug holds one litre.')),
    N('w8-reibe', 'die', 'Reibe', 'die Reiben', 'B2', 'тёрка', 'grater',
      ex('Pass auf deine Finger auf, die [[Reibe]] ist scharf.', 'Береги пальцы, тёрка острая.', 'Mind your fingers – the grater is sharp.')),
    N('w8-topflappen', 'der', 'Topflappen', 'die Topflappen', 'B2', 'прихватка', 'oven cloth, pot holder',
      ex('Ohne [[Topflappen]] verbrennst du dir die Hände.', 'Без прихватки обожжёшь руки.', 'Without an oven cloth you’ll burn your hands.')),
    N('w8-essloeffel', 'der', 'Esslöffel', 'die Esslöffel', 'B2', 'столовая ложка', 'tablespoon',
      ex('Geben Sie zwei [[Esslöffel]] Öl in die Pfanne.', 'Налейте на сковороду две столовые ложки масла.', 'Put two tablespoons of oil in the pan.')),
    N('w8-backpulver', 'das', 'Backpulver', '', 'B2', 'разрыхлитель', 'baking powder',
      ex('Ohne [[Backpulver]] geht der Kuchen nicht auf.', 'Без разрыхлителя пирог не поднимется.', 'The cake won’t rise without baking powder.')),
    V('w8-puerieren', 'pürieren', ['püriert', 'pürierte', 'hat püriert'], 'B2', 'делать пюре, измельчать', 'to purée, to blend',
      ex('Zum Schluss wird die Suppe [[püriert]].', 'В конце суп измельчают в пюре.', 'Finally, the soup is blended.')),
    V('w8-abgiessen', 'abgießen', ['gießt ab', 'goss ab', 'hat abgegossen'], 'B2', 'слить (воду)', 'to drain',
      ex('[[Gieß]] die Nudeln [[ab]], bevor sie zu weich werden!', 'Слей воду с макарон, пока они не разварились!', 'Drain the pasta before it gets too soft!')),
    V('w8-schmoren', 'schmoren', ['schmort', 'schmorte', 'hat geschmort'], 'B2', 'тушить; тушиться', 'to braise',
      ex('Das Fleisch muss zwei Stunden [[schmoren]].', 'Мясо должно тушиться два часа.', 'The meat needs to braise for two hours.')),
    V('w8-ueberbacken', 'überbacken', ['überbackt', 'überbackte', 'hat überbacken'], 'B2', 'запекать с корочкой (сыром)', 'to bake with a topping, to gratinate',
      ex('Wir [[überbacken]] die Zucchini mit Käse.', 'Мы запекаем кабачки с сыром.', 'We bake the courgettes with cheese on top.')),
    V('w8-panieren', 'panieren', ['paniert', 'panierte', 'hat paniert'], 'B2', 'панировать', 'to coat in breadcrumbs',
      ex('Die Schnitzel werden erst [[paniert]] und dann gebraten.', 'Шницели сначала панируют, а потом жарят.', 'The schnitzels are first coated in breadcrumbs and then fried.')),
    V('w8-einfrieren', 'einfrieren', ['friert ein', 'fror ein', 'hat eingefroren'], 'B2', 'заморозить', 'to freeze',
      ex('Den Rest der Suppe [[friere]] ich [[ein]].', 'Остаток супа я заморожу.', 'I’ll freeze the rest of the soup.')),
    V('w8-verruehren', 'verrühren', ['verrührt', 'verrührte', 'hat verrührt'], 'B2', 'размешать, смешать', 'to stir together',
      ex('[[Verrühren]] Sie Mehl und Milch zu einem glatten Teig.', 'Размешайте муку с молоком в однородное тесто.', 'Stir the flour and milk into a smooth batter.')),
    N('w8-hausmannskost', 'die', 'Hausmannskost', '', 'B2', 'простая домашняя еда', 'plain home cooking',
      ex('In diesem Gasthof gibt es deftige [[Hausmannskost]].', 'В этом трактире подают сытную домашнюю еду.', 'This inn serves hearty home cooking.')),
    N('w8-kochloeffel', 'der', 'Kochlöffel', 'die Kochlöffel', 'B2', 'деревянная ложка для готовки', 'wooden spoon, cooking spoon',
      ex('Mit dem [[Kochlöffel]] in der Hand dirigierte er die Musik im Radio mit.', 'С деревянной ложкой в руке он дирижировал музыкой по радио.', 'With a wooden spoon in his hand he conducted along to the music on the radio.')),
    N('w8-fuellung', 'die', 'Füllung', 'die Füllungen', 'B2', 'начинка', 'filling, stuffing',
      ex('Für die [[Füllung]] brauchen wir Spinat und Quark.', 'Для начинки нам нужны шпинат и творог.', 'We need spinach and quark for the filling.')),
    N('w8-kruemel', 'der', 'Krümel', 'die Krümel', 'B2', 'крошка', 'crumb',
      ex('Vom Kuchen ist kein [[Krümel]] übrig geblieben.', 'От пирога не осталось ни крошки.', 'Not a crumb was left of the cake.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_nature', items: [
    N('w8-specht', 'der', 'Specht', 'die Spechte', 'B2', 'дятел', 'woodpecker',
      ex('Morgens um fünf weckt uns der [[Specht]].', 'В пять утра нас будит дятел.', 'The woodpecker wakes us at five in the morning.')),
    N('w8-eule', 'die', 'Eule', 'die Eulen', 'B2', 'сова', 'owl',
      ex('Nachts hört man im Park eine [[Eule]] rufen.', 'Ночью в парке слышно, как кричит сова.', 'At night you can hear an owl calling in the park.')),
    N('w8-schwalbe', 'die', 'Schwalbe', 'die Schwalben', 'B2', 'ласточка', 'swallow',
      ex('Die [[Schwalben]] haben unter dem Dach ein Nest gebaut.', 'Ласточки свили гнездо под крышей.', 'The swallows have built a nest under the roof.')),
    N('w8-hummel', 'die', 'Hummel', 'die Hummeln', 'B2', 'шмель', 'bumblebee',
      ex('Eine dicke [[Hummel]] hat sich ins Zimmer verirrt.', 'В комнату залетел толстый шмель.', 'A fat bumblebee has strayed into the room.')),
    N('w8-raupe', 'die', 'Raupe', 'die Raupen', 'B2', 'гусеница', 'caterpillar',
      ex('Aus der [[Raupe]] wird bald ein Schmetterling.', 'Из гусеницы скоро появится бабочка.', 'The caterpillar will soon turn into a butterfly.')),
    N('w8-ameise', 'die', 'Ameise', 'die Ameisen', 'B2', 'муравей', 'ant',
      ex('In der Küche krabbeln überall [[Ameisen]].', 'По кухне везде ползают муравьи.', 'There are ants crawling all over the kitchen.')),
    N('w8-fledermaus', 'die', 'Fledermaus', 'die Fledermäuse', 'B2', 'летучая мышь', 'bat',
      ex('[[Fledermäuse]] schlafen mit dem Kopf nach unten.', 'Летучие мыши спят вниз головой.', 'Bats sleep hanging upside down.')),
    N('w8-regenwurm', 'der', 'Regenwurm', 'die Regenwürmer', 'B2', 'дождевой червь', 'earthworm',
      ex('[[Regenwürmer]] lockern die Erde auf.', 'Дождевые черви рыхлят землю.', 'Earthworms loosen the soil.')),
    N('w8-birke', 'die', 'Birke', 'die Birken', 'B2', 'берёза', 'birch',
      ex('Vor dem Haus steht eine alte [[Birke]].', 'Перед домом стоит старая берёза.', 'There’s an old birch in front of the house.')),
    N('w8-tanne', 'die', 'Tanne', 'die Tannen', 'B2', 'пихта; ёлка', 'fir tree',
      ex('Der Schnee liegt schwer auf den [[Tannen]].', 'На пихтах лежит тяжёлый снег.', 'The snow lies heavy on the fir trees.')),
    N('w8-moos', 'das', 'Moos', 'die Moose', 'B2', 'мох', 'moss',
      ex('Das [[Moos]] fühlt sich weich wie ein Teppich an.', 'Мох на ощупь мягкий, как ковёр.', 'The moss feels as soft as a carpet.')),
    N('w8-bach', 'der', 'Bach', 'die Bäche', 'B2', 'ручей', 'stream, brook',
      ex('Die Kinder haben im [[Bach]] einen Damm gebaut.', 'Дети построили на ручье плотину.', 'The children built a dam in the stream.')),
    N('w8-moor', 'das', 'Moor', 'die Moore', 'B2', 'болото, торфяник', 'bog, peatland',
      ex('Im [[Moor]] darf man die Wege nicht verlassen.', 'На болоте нельзя сходить с тропы.', 'You mustn’t leave the paths in the bog.')),
    N('w8-rinde', 'die', 'Rinde', 'die Rinden', 'B2', 'кора; корка', 'bark; rind',
      ex('Die [[Rinde]] der Buche ist ganz glatt.', 'У бука совсем гладкая кора.', 'The bark of the beech is completely smooth.')),
    N('w8-knospe', 'die', 'Knospe', 'die Knospen', 'B2', 'почка (растения), бутон', 'bud',
      ex('An den Zweigen zeigen sich die ersten [[Knospen]].', 'На ветках появляются первые почки.', 'The first buds are appearing on the branches.')),
    V('w8-duengen', 'düngen', ['düngt', 'düngte', 'hat gedüngt'], 'B2', 'удобрять', 'to fertilise',
      ex('Die Rosen [[düngen]] wir zweimal im Jahr.', 'Розы мы удобряем два раза в год.', 'We fertilise the roses twice a year.')),
    V('w8-pfluecken', 'pflücken', ['pflückt', 'pflückte', 'hat gepflückt'], 'B2', 'собирать, срывать (ягоды, цветы)', 'to pick',
      ex('Im Juli [[pflücken]] wir Kirschen bei meinem Onkel.', 'В июле мы собираем вишню у моего дяди.', 'In July we pick cherries at my uncle’s.')),
    V('w8-bestaeuben', 'bestäuben', ['bestäubt', 'bestäubte', 'hat bestäubt'], 'B2', 'опылять', 'to pollinate',
      ex('Ohne Bienen würden viele Obstbäume nicht [[bestäubt]].', 'Без пчёл многие фруктовые деревья не опылялись бы.', 'Without bees many fruit trees wouldn’t be pollinated.')),
    W('w8-zutraulich', 'adj', 'zutraulich', 'B2', 'ласковый, доверчивый (о животном)', 'friendly, trusting',
      ex('Die Katze ist sehr [[zutraulich]] und kommt sofort zu jedem.', 'Кошка очень доверчивая и сразу идёт к каждому.', 'The cat is very friendly and comes straight up to everyone.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_fashion', items: [
    N('w8-knopf', 'der', 'Knopf', 'die Knöpfe', 'B2', 'пуговица; кнопка', 'button',
      ex('Mir ist ein [[Knopf]] am Hemd abgegangen.', 'У меня оторвалась пуговица на рубашке.', 'A button has come off my shirt.')),
    N('w8-saum', 'der', 'Saum', 'die Säume', 'B2', 'подгиб, подол', 'hem',
      ex('Der [[Saum]] ist aufgegangen, ich muss ihn nähen.', 'Подол распоролся, надо подшить.', 'The hem has come undone; I need to sew it.')),
    N('w8-schleife', 'die', 'Schleife', 'die Schleifen', 'B2', 'бант', 'bow',
      ex('Hilf mir mal, die [[Schleife]] am Rücken zu binden.', 'Помоги завязать бант на спине.', 'Help me tie the bow at the back.')),
    N('w8-guertel', 'der', 'Gürtel', 'die Gürtel', 'B2', 'ремень, пояс', 'belt',
      ex('Ohne [[Gürtel]] rutscht mir die Hose.', 'Без ремня с меня сползают брюки.', 'My trousers slip down without a belt.')),
    N('w8-strumpfhose', 'die', 'Strumpfhose', 'die Strumpfhosen', 'B2', 'колготки', 'tights',
      ex('Im Winter trage ich unter der Jeans eine [[Strumpfhose]].', 'Зимой я ношу под джинсами колготки.', 'In winter I wear tights under my jeans.')),
    N('w8-kapuzenpullover', 'der', 'Kapuzenpullover', 'die Kapuzenpullover', 'B2', 'толстовка с капюшоном, худи', 'hoodie',
      ex('Zu Hause lebt er in seinem alten [[Kapuzenpullover]].', 'Дома он не вылезает из старой толстовки.', 'At home he lives in his old hoodie.')),
    N('w8-krawatte', 'die', 'Krawatte', 'die Krawatten', 'B2', 'галстук', 'tie',
      ex('Muss ich zur Feier eine [[Krawatte]] tragen?', 'Мне обязательно надевать на праздник галстук?', 'Do I have to wear a tie to the party?')),
    N('w8-samt', 'der', 'Samt', 'die Samte', 'B2', 'бархат', 'velvet',
      ex('Das Kleid aus blauem [[Samt]] hat sie nur einmal getragen.', 'Платье из синего бархата она надела лишь раз.', 'She wore the blue velvet dress only once.')),
    N('w8-leder', 'das', 'Leder', 'die Leder', 'B2', 'кожа (материал)', 'leather',
      ex('Echtes [[Leder]] braucht regelmäßig Pflege.', 'Натуральная кожа требует регулярного ухода.', 'Real leather needs regular care.')),
    W('w8-gepunktet', 'adj', 'gepunktet', 'B2', 'в горошек', 'spotted, polka-dot',
      ex('Sie trug ein [[gepunktetes]] Kleid im Stil der Fünfziger.', 'На ней было платье в горошек в стиле пятидесятых.', 'She wore a polka-dot dress in fifties style.')),
    W('w8-gebluemt', 'adj', 'geblümt', 'B2', 'в цветочек', 'floral, flowery',
      ex('Die [[geblümte]] Bluse passt nicht zum karierten Rock.', 'Блузка в цветочек не подходит к клетчатой юбке.', 'The floral blouse doesn’t go with the checked skirt.')),
    W('w8-altmodisch', 'adj', 'altmodisch', 'B2', 'старомодный', 'old-fashioned',
      ex('Der Mantel wirkt [[altmodisch]], aber mir gefällt er.', 'Пальто выглядит старомодно, но мне оно нравится.', 'The coat looks old-fashioned, but I like it.')),
    V('w8-knittern', 'knittern', ['knittert', 'knitterte', 'hat geknittert'], 'B2', 'мяться', 'to crease, to crumple',
      ex('Leinen [[knittert]] schon beim Hinsetzen.', 'Лён мнётся, стоит только сесть.', 'Linen creases as soon as you sit down.')),
    V('w8-ausleiern', 'ausleiern', ['leiert aus', 'leierte aus', 'ist ausgeleiert'], 'B2', 'растянуться (об одежде)', 'to go baggy, to stretch out of shape',
      ex('Der Pullover [[ist]] an den Ärmeln völlig [[ausgeleiert]].', 'У свитера совсем растянулись рукава.', 'The jumper’s sleeves have gone completely baggy.')),
    V('w8-flicken', 'flicken', ['flickt', 'flickte', 'hat geflickt'], 'B2', 'латать, чинить', 'to patch, to mend',
      ex('Oma [[flickte]] jede Hose, statt eine neue zu kaufen.', 'Бабушка латала любые брюки, вместо того чтобы покупать новые.', 'Grandma would patch every pair of trousers instead of buying new ones.')),
    N('w8-secondhandladen', 'der', 'Secondhandladen', 'die Secondhandläden', 'B2', 'магазин секонд-хенд', 'second-hand shop',
      ex('Diese Jacke stammt aus einem [[Secondhandladen]].', 'Эта куртка из секонд-хенда.', 'This jacket is from a second-hand shop.')),
    N('w8-laufsteg', 'der', 'Laufsteg', 'die Laufstege', 'B2', 'подиум', 'catwalk',
      ex('Auf dem [[Laufsteg]] sieht das gut aus, im Büro eher nicht.', 'На подиуме это смотрится хорошо, а в офисе не очень.', 'It looks good on the catwalk, but not so much in the office.')),
    W('w8-tragbar', 'adj', 'tragbar', 'B2', 'который можно носить; портативный; приемлемый', 'wearable; portable; acceptable',
      ex('Die Mode dieser Saison ist wieder [[tragbar]].', 'Мода этого сезона снова годится для жизни.', 'This season’s fashion is actually wearable again.')),
    N('w8-fleck', 'der', 'Fleck', 'die Flecken', 'B2', 'пятно', 'stain, mark',
      ex('Der [[Fleck]] geht auch bei sechzig Grad nicht raus.', 'Пятно не отстирывается даже при шестидесяти градусах.', 'The stain won’t come out even at sixty degrees.')),
    V('w8-zuknoepfen', 'zuknöpfen', ['knöpft zu', 'knöpfte zu', 'hat zugeknöpft'], 'B2', 'застегнуть (на пуговицы)', 'to button up',
      ex('[[Knöpf]] den Mantel [[zu]], draußen ist es eisig!', 'Застегни пальто, на улице мороз!', 'Button up your coat – it’s freezing outside!'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_traffic', items: [
    N('w8-standstreifen', 'der', 'Standstreifen', 'die Standstreifen', 'B2', 'обочина автострады, полоса для остановки', 'hard shoulder',
      ex('Auf dem [[Standstreifen]] darf man nur im Notfall halten.', 'На обочине автострады можно останавливаться только в крайнем случае.', 'You may only stop on the hard shoulder in an emergency.')),
    N('w8-ueberholspur', 'die', 'Überholspur', 'die Überholspuren', 'B2', 'полоса для обгона', 'fast lane, overtaking lane',
      ex('Er fährt immer auf der [[Überholspur]].', 'Он всегда едет по полосе для обгона.', 'He always drives in the fast lane.')),
    N('w8-lenkrad', 'das', 'Lenkrad', 'die Lenkräder', 'B2', 'руль', 'steering wheel',
      ex('Halten Sie das [[Lenkrad]] mit beiden Händen fest.', 'Держите руль обеими руками.', 'Hold the steering wheel with both hands.')),
    N('w8-handbremse', 'die', 'Handbremse', 'die Handbremsen', 'B2', 'ручной тормоз', 'handbrake',
      ex('Am Berg unbedingt die [[Handbremse]] anziehen!', 'На склоне обязательно ставь на ручник!', 'Always put the handbrake on when you park on a hill!')),
    V('w8-blinken', 'blinken', ['blinkt', 'blinkte', 'hat geblinkt'], 'B2', 'включать поворотник; мигать', 'to indicate, to flash',
      ex('Vor dem Abbiegen musst du [[blinken]].', 'Перед поворотом надо включить поворотник.', 'You have to indicate before turning.')),
    N('w8-scheinwerfer', 'der', 'Scheinwerfer', 'die Scheinwerfer', 'B2', 'фара; прожектор', 'headlight; spotlight',
      ex('Der linke [[Scheinwerfer]] ist kaputt.', 'Левая фара не работает.', 'The left headlight is broken.')),
    N('w8-scheibenwischer', 'der', 'Scheibenwischer', 'die Scheibenwischer', 'B2', 'дворник (автомобиля)', 'windscreen wiper',
      ex('Bei dem Regen kamen die [[Scheibenwischer]] kaum hinterher.', 'В такой ливень дворники едва справлялись.', 'In that rain the windscreen wipers could hardly keep up.')),
    N('w8-beule', 'die', 'Beule', 'die Beulen', 'B2', 'вмятина; шишка', 'dent; bump',
      ex('Seit dem Parkhaus hat die Tür eine [[Beule]].', 'После паркинга на двери вмятина.', 'The door has had a dent since we used the multi-storey car park.')),
    N('w8-kratzer', 'der', 'Kratzer', 'die Kratzer', 'B2', 'царапина', 'scratch',
      ex('Für jeden [[Kratzer]] verlangt der Autovermieter Geld.', 'За каждую царапину прокат берёт деньги.', 'The car hire company charges for every scratch.')),
    N('w8-auffahrunfall', 'der', 'Auffahrunfall', 'die Auffahrunfälle', 'B2', 'столкновение сзади, наезд на впереди идущую машину', 'rear-end collision',
      ex('Im Nebel kam es zu mehreren [[Auffahrunfällen]].', 'В тумане произошло несколько столкновений.', 'There were several rear-end collisions in the fog.')),
    N('w8-abschleppwagen', 'der', 'Abschleppwagen', 'die Abschleppwagen', 'B2', 'эвакуатор', 'tow truck, breakdown truck',
      ex('Der [[Abschleppwagen]] kommt in einer Stunde.', 'Эвакуатор приедет через час.', 'The tow truck will be here in an hour.')),
    N('w8-fahrverbot', 'das', 'Fahrverbot', 'die Fahrverbote', 'B2', 'временный запрет водить машину; запрет на движение', 'driving ban',
      ex('Er war zu schnell und bekam einen Monat [[Fahrverbot]].', 'Он превысил скорость, и его на месяц лишили прав.', 'He was speeding and got a one-month driving ban.')),
    N('w8-parkhaus', 'das', 'Parkhaus', 'die Parkhäuser', 'B2', 'многоэтажный паркинг', 'multi-storey car park',
      ex('Das [[Parkhaus]] am Bahnhof ist rund um die Uhr geöffnet.', 'Паркинг у вокзала открыт круглосуточно.', 'The multi-storey car park by the station is open round the clock.')),
    N('w8-winterreifen', 'der', 'Winterreifen', 'die Winterreifen', 'B2', 'зимняя шина', 'winter tyre',
      ex('Bei Schnee sind [[Winterreifen]] Pflicht.', 'При снеге зимние шины обязательны.', 'Winter tyres are compulsory when there’s snow.')),
    N('w8-glatteis', 'das', 'Glatteis', '', 'B2', 'гололёд', 'black ice',
      ex('Wegen [[Glatteis]] fielen die Schulbusse aus.', 'Из-за гололёда отменили школьные автобусы.', 'The school buses were cancelled because of black ice.')),
    N('w8-mitfahrgelegenheit', 'die', 'Mitfahrgelegenheit', 'die Mitfahrgelegenheiten', 'B2', 'попутка, поездка с попутчиками', 'lift, ride share',
      ex('Ich suche für Freitag eine [[Mitfahrgelegenheit]] nach Leipzig.', 'Ищу на пятницу попутку до Лейпцига.', 'I’m looking for a lift to Leipzig on Friday.')),
    N('w8-schleichweg', 'der', 'Schleichweg', 'die Schleichwege', 'B2', 'объездной путь, короткая дорога в обход', 'back route, short cut',
      ex('Der Taxifahrer kennt jeden [[Schleichweg]].', 'Таксист знает все объездные пути.', 'The taxi driver knows every back route.')),
    N('w8-draengler', 'der', 'Drängler', 'die Drängler', 'B2', 'водитель, прижимающийся сзади', 'tailgater',
      ex('Lass den [[Drängler]] doch einfach vorbei!', 'Да пропусти ты этого типа, который висит на хвосте!', 'Just let the tailgater past!')),
    N('w8-schulterblick', 'der', 'Schulterblick', 'die Schulterblicke', 'B2', 'взгляд через плечо (в слепую зону)', 'over-the-shoulder check',
      ex('Wegen des fehlenden [[Schulterblicks]] fiel er durch die Prüfung.', 'Он не сдал экзамен, потому что не посмотрел через плечо.', 'He failed the test because he didn’t check over his shoulder.'))
  ]});

  // Existing cards join these topics (same id, same progress).
  GT.addMember('w5-abschmecken', 'words', 'b2_cooking');
  GT.addMember('w6-knusprig', 'words', 'b2_cooking');
  GT.addMember('w6-fade', 'words', 'b2_cooking');
})();
