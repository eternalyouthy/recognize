/* German B1 core words: common nouns and verbs. Every new card has two examples and three collocations.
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
  /** New Words topic: placed after the last B1 topic (Society), in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.length;
    list.forEach(function (x, i) { if (x.id === 'society' || /^b1_core_/.test(x.id)) at = i + 1; });
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b1_core_nouns', name: 'Common Nouns', level: 'b1', desc: 'Ordinary words for things, places, people and ideas: Ampel, Lärm, Staat, Stoff, Vorbereitung.', scenario: { ru: 'мы соседи по дому и готовим праздник во дворе. Обсуди со мной шум, место, разрешение от города и список дел.', en: 'we are neighbours planning a party in the courtyard. Discuss noise, space, permission from the council and the to-do list with me.' } });
  GT.register({ tab: 'words', topic: 'b1_core_nouns', items: [
    N('w11-ampel', 'die', 'Ampel', 'Ampeln', 'B1', 'светофор', 'traffic light', [
      ex('Bei Rot bleibt er stehen, auch wenn die [[Ampel]] nachts um drei rot ist.', 'На красный он останавливается, даже если светофор красный в три часа ночи.', 'He stops at red, even if the traffic light is red at three in the morning.'),
      ex('An der nächsten [[Ampel]] müssen Sie links abbiegen.', 'На следующем светофоре вам нужно повернуть налево.', 'You have to turn left at the next traffic light.')
    ], [['die Ampel ist rot', 'горит красный', 'the light is red'], ['an der Ampel halten', 'остановиться на светофоре', 'to stop at the lights'], ['eine rote Ampel überfahren', 'проехать на красный', 'to run a red light']]),
    N('w11-altersheim', 'das', 'Altersheim', 'Altersheime', 'B1', 'дом престарелых', 'old people’s home', [
      ex('Meine Oma ist ins [[Altersheim]] gezogen und spielt dort jeden Abend Karten.', 'Бабушка переехала в дом престарелых и каждый вечер играет там в карты.', 'My grandma has moved into an old people’s home and plays cards there every evening.'),
      ex('Im [[Altersheim]] fehlt es an Pflegekräften.', 'В доме престарелых не хватает персонала по уходу.', 'The old people’s home is short of care staff.')
    ], [['ins Altersheim ziehen', 'переехать в дом престарелых', 'to move into an old people’s home'], ['im Altersheim leben', 'жить в доме престарелых', 'to live in an old people’s home'], ['ein Platz im Altersheim', 'место в доме престарелых', 'a place in an old people’s home']]),
    N('w11-abbildung', 'die', 'Abbildung', 'Abbildungen', 'B1', 'иллюстрация, рисунок', 'illustration, figure', [
      ex('Die [[Abbildung]] auf Seite zwölf zeigt den Motor von innen.', 'Рисунок на странице двенадцать показывает двигатель изнутри.', 'The illustration on page twelve shows the inside of the engine.'),
      ex('Das Buch hat viele [[Abbildungen]] und wenig Text.', 'В книге много иллюстраций и мало текста.', 'The book has lots of illustrations and little text.')
    ], [['die Abbildung zeigt', 'рисунок показывает', 'the illustration shows'], ['eine farbige Abbildung', 'цветная иллюстрация', 'a colour illustration'], ['siehe Abbildung 3', 'см. рисунок 3', 'see figure 3']]),
    N('w11-angehoerige', 'der', 'Angehörige', 'Angehörigen', 'B1', 'родственник, близкий', 'relative', [
      ex('Nur [[Angehörige]] dürfen den Patienten besuchen.', 'Навещать пациента могут только родственники.', 'Only relatives may visit the patient.'),
      ex('Nach dem Unfall hat die Polizei die [[Angehörigen]] informiert.', 'После аварии полиция сообщила родственникам.', 'After the accident the police informed the relatives.')
    ], [['die nächsten Angehörigen', 'ближайшие родственники', 'the next of kin'], ['Angehörige pflegen', 'ухаживать за близкими', 'to care for relatives'], ['die Angehörigen informieren', 'сообщить родственникам', 'to inform the relatives']]),
    N('w11-anrufbeantworter', 'der', 'Anrufbeantworter', 'Anrufbeantworter', 'B1', 'автоответчик', 'answering machine', [
      ex('Ich spreche nicht gern auf den [[Anrufbeantworter]].', 'Я не люблю говорить на автоответчик.', 'I don’t like talking to answering machines.'),
      ex('Auf dem [[Anrufbeantworter]] sind drei Nachrichten von deiner Mutter.', 'На автоответчике три сообщения от твоей мамы.', 'There are three messages from your mother on the answering machine.')
    ], [['auf den Anrufbeantworter sprechen', 'оставить сообщение на автоответчике', 'to leave a message on the answering machine'], ['den Anrufbeantworter abhören', 'прослушать автоответчик', 'to check the answering machine'], ['der Anrufbeantworter ist an', 'автоответчик включён', 'the answering machine is on']]),
    N('w11-aufforderung', 'die', 'Aufforderung', 'Aufforderungen', 'B1', 'требование, призыв', 'request, demand', [
      ex('Trotz mehrerer [[Aufforderungen]] hat er die Rechnung nicht bezahlt.', 'Несмотря на несколько требований, он не оплатил счёт.', 'Despite several requests, he hasn’t paid the bill.'),
      ex('Das war keine Bitte, das war eine [[Aufforderung]].', 'Это была не просьба, а требование.', 'That wasn’t a request, it was a demand.')
    ], [['eine schriftliche Aufforderung', 'письменное требование', 'a written demand'], ['eine Aufforderung bekommen', 'получить требование', 'to receive a demand'], ['die Aufforderung zum Tanz', 'приглашение на танец', 'an invitation to dance']]),
    N('w11-ausland', 'das', 'Ausland', '', 'B1', 'заграница', 'foreign countries, abroad', [
      ex('Sie hat zwei Jahre im [[Ausland]] gearbeitet.', 'Она два года работала за границей.', 'She worked abroad for two years.'),
      ex('Telefonieren ins [[Ausland]] kostet extra.', 'Звонки за границу оплачиваются отдельно.', 'Calls abroad cost extra.')
    ], [['ins Ausland gehen', 'уехать за границу', 'to go abroad'], ['im Ausland studieren', 'учиться за границей', 'to study abroad'], ['aus dem Ausland kommen', 'приехать из-за границы', 'to come from abroad']]),
    N('w11-batterie', 'die', 'Batterie', 'Batterien', 'B1', 'батарейка', 'battery', [
      ex('Die Uhr steht, wahrscheinlich ist die [[Batterie]] leer.', 'Часы стоят, наверное, села батарейка.', 'The clock has stopped; the battery is probably flat.'),
      ex('Alte [[Batterien]] gehören nicht in den Hausmüll.', 'Старые батарейки нельзя выбрасывать в обычный мусор.', 'Old batteries don’t belong in the household rubbish.')
    ], [['die Batterie wechseln', 'заменить батарейку', 'to change the battery'], ['die Batterie ist leer', 'батарейка села', 'the battery is flat'], ['mit Batterien laufen', 'работать на батарейках', 'to run on batteries']]),
    N('w11-beamte', 'der', 'Beamte', 'Beamten', 'B1', 'чиновник, госслужащий', 'civil servant, official', [
      ex('Der [[Beamte]] am Schalter wollte noch ein Formular sehen.', 'Чиновник в окошке захотел увидеть ещё один бланк.', 'The official at the counter wanted to see one more form.'),
      ex('Viele Lehrer sind in Deutschland [[Beamte]].', 'Многие учителя в Германии являются госслужащими.', 'Many teachers in Germany are civil servants.')
    ], [['ein hoher Beamter', 'высокопоставленный чиновник', 'a senior official'], ['Beamter werden', 'стать госслужащим', 'to become a civil servant'], ['der zuständige Beamte', 'ответственный чиновник', 'the official in charge']]),
    N('w11-buergermeister', 'der', 'Bürgermeister', 'Bürgermeister', 'B1', 'мэр, бургомистр', 'mayor', [
      ex('Der [[Bürgermeister]] hat die neue Brücke auf dem Fahrrad eröffnet.', 'Мэр открыл новый мост, проехав по нему на велосипеде.', 'The mayor opened the new bridge on a bicycle.'),
      ex('In unserem Dorf kennt der [[Bürgermeister]] jeden beim Namen.', 'В нашей деревне бургомистр знает каждого по имени.', 'In our village the mayor knows everyone by name.')
    ], [['zum Bürgermeister wählen', 'избрать мэром', 'to elect as mayor'], ['der neue Bürgermeister', 'новый мэр', 'the new mayor'], ['als Bürgermeister kandidieren', 'баллотироваться в мэры', 'to run for mayor']]),
    N('w11-darstellung', 'die', 'Darstellung', 'Darstellungen', 'B1', 'изображение, изложение', 'description, representation', [
      ex('Seine [[Darstellung]] des Streits klingt ganz anders als ihre.', 'Его изложение ссоры звучит совсем иначе, чем её.', 'His account of the argument sounds quite different from hers.'),
      ex('Das Buch enthält eine klare [[Darstellung]] des Problems.', 'Книга содержит ясное изложение проблемы.', 'The book contains a clear description of the problem.')
    ], [['eine klare Darstellung', 'ясное изложение', 'a clear description'], ['die Darstellung im Film', 'изображение в фильме', 'the portrayal in the film'], ['eine grafische Darstellung', 'графическое изображение', 'a graphic representation']]),
    N('w11-demokratie', 'die', 'Demokratie', 'Demokratien', 'B1', 'демократия', 'democracy', [
      ex('Zu einer [[Demokratie]] gehören freie Wahlen.', 'Демократии нужны свободные выборы.', 'Free elections are part of a democracy.'),
      ex('In unserer Familie herrscht keine [[Demokratie]], den Film sucht Oma aus.', 'В нашей семье демократии нет: фильм выбирает бабушка.', 'Our family is no democracy: Grandma chooses the film.')
    ], [['in einer Demokratie leben', 'жить при демократии', 'to live in a democracy'], ['die Demokratie schützen', 'защищать демократию', 'to protect democracy'], ['eine junge Demokratie', 'молодая демократия', 'a young democracy']]),
    N('w11-einfall', 'der', 'Einfall', 'Einfälle', 'B1', 'идея, внезапная мысль', 'idea', [
      ex('Mitten in der Nacht hatte sie den rettenden [[Einfall]].', 'Посреди ночи ей пришла спасительная идея.', 'In the middle of the night she had the idea that saved the day.'),
      ex('Die Kinder haben immer die verrücktesten [[Einfälle]].', 'Детям всегда приходят самые безумные идеи.', 'Children always have the craziest ideas.')
    ], [['ein guter Einfall', 'хорошая идея', 'a good idea'], ['einen Einfall haben', 'придумать что-то', 'to have an idea'], ['ein plötzlicher Einfall', 'внезапная мысль', 'a sudden idea']]),
    N('w11-einnahme', 'die', 'Einnahme', 'Einnahmen', 'B1', 'доход, выручка; приём (лекарства)', 'income, takings; taking (medicine)', [
      ex('Die [[Einnahmen]] vom Flohmarkt gehen an das Tierheim.', 'Выручка с блошиного рынка пойдёт приюту для животных.', 'The takings from the flea market go to the animal shelter.'),
      ex('Bei [[Einnahme]] dieser Tabletten sollten Sie nicht Auto fahren.', 'При приёме этих таблеток не стоит садиться за руль.', 'You shouldn’t drive while taking these tablets.')
    ], [['Einnahmen und Ausgaben', 'доходы и расходы', 'income and expenditure'], ['die Einnahme von Medikamenten', 'приём лекарств', 'taking medication'], ['hohe Einnahmen', 'высокие доходы', 'high income']]),
    N('w11-empfang', 'der', 'Empfang', 'Empfänge', 'B1', 'приём; стойка администратора; связь (сигнал)', 'reception; signal', [
      ex('Bitte geben Sie den Schlüssel am [[Empfang]] ab.', 'Пожалуйста, сдайте ключ на стойке администратора.', 'Please leave the key at reception.'),
      ex('Im Keller habe ich keinen [[Empfang]].', 'В подвале у меня нет связи.', 'I’ve got no signal in the basement.')
    ], [['am Empfang warten', 'ждать у стойки администратора', 'to wait at reception'], ['keinen Empfang haben', 'не ловить сеть', 'to have no signal'], ['ein herzlicher Empfang', 'сердечный приём', 'a warm welcome']]),
    N('w11-erhoehung', 'die', 'Erhöhung', 'Erhöhungen', 'B1', 'повышение', 'increase', [
      ex('Die [[Erhöhung]] der Fahrpreise ärgert viele Pendler.', 'Повышение цен на проезд злит многих, кто ездит на работу.', 'The increase in fares annoys many commuters.'),
      ex('Über eine [[Erhöhung]] meines Gehalts will der Chef erst im Mai reden.', 'О повышении моей зарплаты начальник хочет говорить только в мае.', 'My boss doesn’t want to talk about an increase in my salary until May.')
    ], [['die Erhöhung der Miete', 'повышение аренды', 'the rent increase'], ['eine Erhöhung um fünf Prozent', 'повышение на пять процентов', 'a five per cent increase'], ['die Erhöhung der Preise', 'повышение цен', 'the increase in prices']]),
    N('w11-experte', 'der', 'Experte', 'Experten', 'B1', 'эксперт, специалист', 'expert', [
      ex('Im Fernsehen streiten zwei [[Experten]] über das Wetter.', 'По телевизору два эксперта спорят о погоде.', 'Two experts are arguing about the weather on TV.'),
      ex('Für alte Uhren ist mein Nachbar der [[Experte]].', 'По старым часам специалист у нас мой сосед.', 'My neighbour is the expert on old clocks.')
    ], [['ein Experte für Technik', 'эксперт по технике', 'an expert on technology'], ['einen Experten fragen', 'спросить специалиста', 'to ask an expert'], ['nach Meinung von Experten', 'по мнению экспертов', 'according to experts']]),
    N('w11-figur', 'die', 'Figur', 'Figuren', 'B1', 'фигура; персонаж', 'figure; character', [
      ex('Die [[Figur]] des Lehrers ist die lustigste im ganzen Film.', 'Персонаж учителя самый смешной во всём фильме.', 'The teacher is the funniest character in the whole film.'),
      ex('Er achtet auf seine [[Figur]] und isst nur meinen Kuchen auf.', 'Он следит за фигурой и доедает только мой пирог.', 'He watches his figure and only finishes off my cake.')
    ], [['eine gute Figur haben', 'иметь хорошую фигуру', 'to have a good figure'], ['eine Figur im Roman', 'персонаж романа', 'a character in the novel'], ['auf die Figur achten', 'следить за фигурой', 'to watch one’s figure']]),
    N('w11-flaeche', 'die', 'Fläche', 'Flächen', 'B1', 'площадь, поверхность', 'area, surface', [
      ex('Die Wohnung hat eine [[Fläche]] von sechzig Quadratmetern.', 'Площадь квартиры — шестьдесят квадратных метров.', 'The flat has an area of sixty square metres.'),
      ex('Auf der freien [[Fläche]] hinter dem Bahnhof entsteht ein Park.', 'На свободном участке за вокзалом появится парк.', 'A park is being created on the open space behind the station.')
    ], [['eine Fläche von hundert Quadratmetern', 'площадь в сто квадратных метров', 'an area of a hundred square metres'], ['eine freie Fläche', 'свободный участок', 'an open space'], ['eine glatte Fläche', 'гладкая поверхность', 'a smooth surface']]),
    N('w11-foerderung', 'die', 'Förderung', 'Förderungen', 'B1', 'поддержка, финансирование', 'support, funding', [
      ex('Für das Solardach gibt es eine [[Förderung]] vom Staat.', 'На солнечные панели на крыше государство даёт субсидию.', 'There is state funding for the solar roof.'),
      ex('Die [[Förderung]] junger Musiker liegt ihr am Herzen.', 'Поддержка молодых музыкантов ей очень важна.', 'Supporting young musicians is close to her heart.')
    ], [['eine Förderung beantragen', 'подать заявку на субсидию', 'to apply for funding'], ['die Förderung von Kindern', 'поддержка детей', 'support for children'], ['staatliche Förderung', 'государственная поддержка', 'state funding']]),
    N('w11-form', 'die', 'Form', 'Formen', 'B1', 'форма', 'shape, form', [
      ex('Der Kuchen hat die [[Form]] eines Igels.', 'Пирог сделан в форме ежа.', 'The cake is in the shape of a hedgehog.'),
      ex('Bitte kündigen Sie in schriftlicher [[Form]].', 'Пожалуйста, расторгните договор в письменной форме.', 'Please give notice in writing.')
    ], [['in Form sein', 'быть в форме', 'to be in good shape'], ['die Form eines Herzens', 'форма сердца', 'the shape of a heart'], ['in schriftlicher Form', 'в письменной форме', 'in writing']]),
    N('w11-fortsetzung', 'die', 'Fortsetzung', 'Fortsetzungen', 'B1', 'продолжение', 'continuation, sequel', [
      ex('Die [[Fortsetzung]] war leider schlechter als der erste Film.', 'Продолжение, к сожалению, оказалось хуже первого фильма.', 'Sadly, the sequel was worse than the first film.'),
      ex('[[Fortsetzung]] folgt!', 'Продолжение следует!', 'To be continued!')
    ], [['Fortsetzung folgt', 'продолжение следует', 'to be continued'], ['die Fortsetzung der Serie', 'продолжение сериала', 'the continuation of the series'], ['auf eine Fortsetzung warten', 'ждать продолжения', 'to wait for a sequel']]),
    N('w11-gemeinde', 'die', 'Gemeinde', 'Gemeinden', 'B1', 'община, муниципалитет; приход', 'municipality; parish', [
      ex('Die [[Gemeinde]] baut einen neuen Spielplatz.', 'Муниципалитет строит новую детскую площадку.', 'The municipality is building a new playground.'),
      ex('In unserer [[Gemeinde]] leben nur achthundert Menschen.', 'В нашей общине живёт всего восемьсот человек.', 'Only eight hundred people live in our municipality.')
    ], [['eine kleine Gemeinde', 'небольшая община', 'a small municipality'], ['die Gemeinde beschließt', 'муниципалитет постановляет', 'the council decides'], ['die katholische Gemeinde', 'католический приход', 'the Catholic parish']]),
    N('w11-haelfte', 'die', 'Hälfte', 'Hälften', 'B1', 'половина', 'half', [
      ex('Die [[Hälfte]] der Gäste kam zu spät, die andere Hälfte gar nicht.', 'Половина гостей опоздала, а другая половина вообще не пришла.', 'Half the guests came late, the other half not at all.'),
      ex('Ich nehme nur die [[Hälfte]], sonst platze ich.', 'Я возьму только половину, а то лопну.', 'I’ll only take half, or I’ll burst.')
    ], [['die Hälfte der Zeit', 'половина времени', 'half the time'], ['um die Hälfte billiger', 'вдвое дешевле', 'half the price'], ['in der zweiten Hälfte', 'во второй половине', 'in the second half']]),
    N('w11-halle', 'die', 'Halle', 'Hallen', 'B1', 'зал, большое помещение; павильон', 'hall', [
      ex('Bei Regen spielen wir in der [[Halle]].', 'Если дождь, играем в зале.', 'If it rains, we play indoors in the hall.'),
      ex('Die Messe findet in [[Halle]] vier statt.', 'Выставка проходит в павильоне номер четыре.', 'The trade fair is taking place in hall four.')
    ], [['in der Halle spielen', 'играть в зале', 'to play indoors'], ['eine große Halle', 'большой зал', 'a large hall'], ['die Halle mieten', 'снять зал', 'to hire the hall']]),
    N('w11-hof', 'der', 'Hof', 'Höfe', 'B1', 'двор; крестьянский двор, ферма', 'yard, courtyard; farm', [
      ex('Die Fahrräder stehen im [[Hof]].', 'Велосипеды стоят во дворе.', 'The bikes are in the yard.'),
      ex('Auf dem [[Hof]] meines Onkels gibt es mehr Katzen als Kühe.', 'На ферме моего дяди кошек больше, чем коров.', 'There are more cats than cows on my uncle’s farm.')
    ], [['im Hof spielen', 'играть во дворе', 'to play in the yard'], ['auf dem Hof arbeiten', 'работать на ферме', 'to work on the farm'], ['ein Fenster zum Hof', 'окно во двор', 'a window onto the courtyard']]),
    N('w11-huegel', 'der', 'Hügel', 'Hügel', 'B1', 'холм', 'hill', [
      ex('Vom [[Hügel]] aus sieht man die ganze Stadt.', 'С холма виден весь город.', 'From the hill you can see the whole town.'),
      ex('Auf dem Rad merkt man erst, wie viele [[Hügel]] es hier gibt.', 'Только на велосипеде замечаешь, сколько здесь холмов.', 'You only notice how many hills there are here when you’re on a bike.')
    ], [['auf einen Hügel steigen', 'подняться на холм', 'to climb a hill'], ['hinter dem Hügel', 'за холмом', 'behind the hill'], ['ein kleiner Hügel', 'небольшой холм', 'a small hill']]),
    N('w11-insekt', 'das', 'Insekt', 'Insekten', 'B1', 'насекомое', 'insect', [
      ex('Seit wir weniger mähen, gibt es im Garten mehr [[Insekten]].', 'С тех пор как мы реже косим, в саду стало больше насекомых.', 'Since we’ve been mowing less, there are more insects in the garden.'),
      ex('Ein [[Insekt]] hat sechs Beine, eine Spinne acht.', 'У насекомого шесть ног, а у паука восемь.', 'An insect has six legs, a spider has eight.')
    ], [['von einem Insekt gestochen werden', 'быть укушенным насекомым', 'to be stung by an insect'], ['nützliche Insekten', 'полезные насекомые', 'useful insects'], ['ein Mittel gegen Insekten', 'средство от насекомых', 'an insect repellent']]),
    N('w11-kanal', 'der', 'Kanal', 'Kanäle', 'B1', 'канал', 'canal; channel', [
      ex('Am [[Kanal]] kann man wunderbar Rad fahren.', 'Вдоль канала замечательно ездить на велосипеде.', 'It’s wonderful to cycle along the canal.'),
      ex('Schalt mal um, auf dem anderen [[Kanal]] läuft Fußball.', 'Переключи-ка, на другом канале футбол.', 'Switch over, there’s football on the other channel.')
    ], [['am Kanal entlang', 'вдоль канала', 'along the canal'], ['den Kanal wechseln', 'переключить канал', 'to change channels'], ['einen Kanal abonnieren', 'подписаться на канал', 'to subscribe to a channel']]),
    N('w11-kandidat', 'der', 'Kandidat', 'Kandidaten', 'B1', 'кандидат; участник (шоу)', 'candidate; contestant', [
      ex('Für die Stelle gibt es nur noch zwei [[Kandidaten]].', 'На место остались только два кандидата.', 'There are only two candidates left for the job.'),
      ex('Der [[Kandidat]] wusste alles, nur nicht den Namen seiner Schwiegermutter.', 'Участник знал всё, кроме имени своей тёщи.', 'The contestant knew everything except his mother-in-law’s name.')
    ], [['der beste Kandidat', 'лучший кандидат', 'the best candidate'], ['ein Kandidat für das Amt', 'кандидат на должность', 'a candidate for the office'], ['einen Kandidaten wählen', 'выбрать кандидата', 'to vote for a candidate']]),
    N('w11-kommentar', 'der', 'Kommentar', 'Kommentare', 'B1', 'комментарий', 'comment', [
      ex('Unter dem Video stehen tausend böse [[Kommentare]].', 'Под видео тысяча злых комментариев.', 'There are a thousand nasty comments under the video.'),
      ex('Er hat das Ergebnis ohne [[Kommentar]] weitergeleitet.', 'Он переслал результат без комментариев.', 'He forwarded the result without comment.')
    ], [['einen Kommentar schreiben', 'написать комментарий', 'to write a comment'], ['kein Kommentar', 'без комментариев', 'no comment'], ['ein kritischer Kommentar', 'критический комментарий', 'a critical comment']]),
    N('w11-kontrolle', 'die', 'Kontrolle', 'Kontrollen', 'B1', 'контроль, проверка', 'check; control', [
      ex('In der Bahn gab es heute zwei [[Kontrollen]].', 'Сегодня в поезде билеты проверяли дважды.', 'Tickets were checked twice on the train today.'),
      ex('Auf dem Eis hat er die [[Kontrolle]] über das Auto verloren.', 'На льду он потерял контроль над машиной.', 'He lost control of the car on the ice.')
    ], [['unter Kontrolle haben', 'держать под контролем', 'to have under control'], ['die Kontrolle verlieren', 'потерять контроль', 'to lose control'], ['die Kontrolle am Flughafen', 'досмотр в аэропорту', 'the airport security check']]),
    N('w11-kunststoff', 'der', 'Kunststoff', 'Kunststoffe', 'B1', 'пластик, пластмасса', 'plastic', [
      ex('Die Stühle sind aus [[Kunststoff]] und wiegen fast nichts.', 'Стулья из пластика и почти ничего не весят.', 'The chairs are made of plastic and weigh next to nothing.'),
      ex('Verpackungen aus [[Kunststoff]] kommen in die gelbe Tonne.', 'Пластиковую упаковку бросают в жёлтый бак.', 'Plastic packaging goes in the yellow bin.')
    ], [['aus Kunststoff', 'из пластика', 'made of plastic'], ['Kunststoff recyceln', 'перерабатывать пластик', 'to recycle plastic'], ['ein Fenster aus Kunststoff', 'пластиковое окно', 'a plastic window']]),
    N('w11-laerm', 'der', 'Lärm', '', 'B1', 'шум', 'noise', [
      ex('Bei dem [[Lärm]] kann doch niemand schlafen.', 'При таком шуме никто не может спать.', 'Nobody can sleep with that noise.'),
      ex('Die Baustelle macht seit sieben Uhr [[Lärm]].', 'Стройка шумит с семи утра.', 'The building site has been making a noise since seven o’clock.')
    ], [['viel Lärm machen', 'сильно шуметь', 'to make a lot of noise'], ['der Lärm der Straße', 'шум улицы', 'the noise of the street'], ['sich über den Lärm beschweren', 'жаловаться на шум', 'to complain about the noise']]),
    N('w11-linie', 'die', 'Linie', 'Linien', 'B1', 'линия, черта; маршрут', 'line; route', [
      ex('Ziehen Sie hier bitte eine gerade [[Linie]].', 'Проведите здесь, пожалуйста, прямую линию.', 'Please draw a straight line here.'),
      ex('Die [[Linie]] 4 fährt heute nicht bis zum Bahnhof.', 'Четвёртый маршрут сегодня не идёт до вокзала.', 'The number 4 isn’t going as far as the station today.')
    ], [['eine gerade Linie', 'прямая линия', 'a straight line'], ['mit der Linie 4 fahren', 'ехать на четвёртом номере', 'to take the number 4'], ['in erster Linie', 'в первую очередь', 'first and foremost']]),
    N('w11-lokal', 'das', 'Lokal', 'Lokale', 'B1', 'кафе, ресторанчик, заведение', 'pub, restaurant', [
      ex('Kennst du ein [[Lokal]], in dem man auch nach zehn noch etwas zu essen bekommt?', 'Знаешь заведение, где покормят и после десяти?', 'Do you know a place where you can still get food after ten?'),
      ex('In diesem [[Lokal]] haben sich meine Eltern kennengelernt.', 'В этом кафе познакомились мои родители.', 'My parents met in this pub.')
    ], [['ein gemütliches Lokal', 'уютное заведение', 'a cosy pub'], ['im Lokal essen', 'есть в ресторане', 'to eat in a restaurant'], ['ein Lokal eröffnen', 'открыть заведение', 'to open a restaurant']]),
    N('w11-menge', 'die', 'Menge', 'Mengen', 'B1', 'количество; толпа', 'amount, quantity; crowd', [
      ex('Eine kleine [[Menge]] Salz reicht völlig.', 'Небольшого количества соли вполне достаточно.', 'A small amount of salt is quite enough.'),
      ex('In der [[Menge]] habe ich dich sofort verloren.', 'В толпе я тебя сразу потерял.', 'I lost you in the crowd straight away.')
    ], [['eine Menge Geld', 'куча денег', 'a lot of money'], ['in großen Mengen', 'в больших количествах', 'in large quantities'], ['jede Menge Arbeit', 'уйма работы', 'loads of work']]),
    N('w11-metall', 'das', 'Metall', 'Metalle', 'B1', 'металл', 'metal', [
      ex('Die Tür ist aus [[Metall]] und im Sommer glühend heiß.', 'Дверь из металла и летом раскаляется.', 'The door is made of metal and scorching hot in summer.'),
      ex('Gold ist ein weiches [[Metall]].', 'Золото — мягкий металл.', 'Gold is a soft metal.')
    ], [['aus Metall', 'из металла', 'made of metal'], ['ein schweres Metall', 'тяжёлый металл', 'a heavy metal'], ['Metall verarbeiten', 'обрабатывать металл', 'to work metal']]),
    N('w11-migrant', 'der', 'Migrant', 'Migranten', 'B1', 'мигрант', 'migrant', [
      ex('Der Verein hilft [[Migranten]] bei der Wohnungssuche.', 'Объединение помогает мигрантам искать жильё.', 'The association helps migrants look for a flat.'),
      ex('Mein Chef ist selbst als [[Migrant]] nach Deutschland gekommen.', 'Мой начальник сам приехал в Германию как мигрант.', 'My boss came to Germany as a migrant himself.')
    ], [['Kurse für Migranten', 'курсы для мигрантов', 'courses for migrants'], ['junge Migranten', 'молодые мигранты', 'young migrants'], ['Migranten beraten', 'консультировать мигрантов', 'to advise migrants']]),
    N('w11-minister', 'der', 'Minister', 'Minister', 'B1', 'министр', 'minister', [
      ex('Der [[Minister]] kam mit der Straßenbahn, und keiner erkannte ihn.', 'Министр приехал на трамвае, и никто его не узнал.', 'The minister came by tram and nobody recognised him.'),
      ex('Nach dem Skandal musste der [[Minister]] zurücktreten.', 'После скандала министру пришлось уйти в отставку.', 'After the scandal the minister had to resign.')
    ], [['der Minister für Gesundheit', 'министр здравоохранения', 'the minister of health'], ['zum Minister ernennen', 'назначить министром', 'to appoint as minister'], ['der zuständige Minister', 'профильный министр', 'the minister responsible']]),
    N('w11-modell', 'das', 'Modell', 'Modelle', 'B1', 'модель; макет', 'model', [
      ex('Das neue [[Modell]] ist teurer, kann aber genau dasselbe.', 'Новая модель дороже, но умеет ровно то же самое.', 'The new model is more expensive but does exactly the same.'),
      ex('Im Museum steht ein [[Modell]] der alten Stadt.', 'В музее стоит макет старого города.', 'There’s a model of the old town in the museum.')
    ], [['das neueste Modell', 'новейшая модель', 'the latest model'], ['ein altes Modell', 'старая модель', 'an old model'], ['ein Modell bauen', 'строить модель', 'to build a model']]),
    N('w11-netz', 'das', 'Netz', 'Netze', 'B1', 'сеть; сетка', 'network; net', [
      ex('Im Tal gibt es kein [[Netz]], also erzählt man sich etwas.', 'В долине нет сети, поэтому люди рассказывают друг другу истории.', 'There’s no network in the valley, so people tell each other stories.'),
      ex('Der Ball ist im [[Netz]], eins zu null!', 'Мяч в сетке, один — ноль!', 'The ball’s in the net, one nil!')
    ], [['kein Netz haben', 'не ловить сеть', 'to have no signal'], ['im Netz surfen', 'сидеть в интернете', 'to surf the net'], ['ein soziales Netz', 'социальная защита, поддержка близких', 'a social safety net']]),
    N('w11-notiz', 'die', 'Notiz', 'Notizen', 'B1', 'заметка, запись', 'note', [
      ex('Auf dem Tisch lag eine [[Notiz]]: „Bin gleich zurück“, Datum von gestern.', 'На столе лежала записка: «Скоро буду», датированная вчерашним днём.', 'There was a note on the table: “Back soon”, dated yesterday.'),
      ex('Während des Vortrags habe ich mir [[Notizen]] gemacht.', 'Во время доклада я делал заметки.', 'I took notes during the talk.')
    ], [['sich Notizen machen', 'делать заметки', 'to take notes'], ['eine kurze Notiz', 'короткая заметка', 'a brief note'], ['keine Notiz von jemandem nehmen', 'не обращать на кого-либо внимания', 'to take no notice of somebody']]),
    N('w11-organisation', 'die', 'Organisation', 'Organisationen', 'B1', 'организация', 'organisation', [
      ex('Die [[Organisation]] des Festes hat drei Monate gedauert.', 'Организация праздника заняла три месяца.', 'Organising the party took three months.'),
      ex('Sie arbeitet für eine internationale [[Organisation]].', 'Она работает в международной организации.', 'She works for an international organisation.')
    ], [['eine gute Organisation', 'хорошая организация', 'good organisation'], ['die Organisation übernehmen', 'взять на себя организацию', 'to take on the organisation'], ['eine internationale Organisation', 'международная организация', 'an international organisation']]),
    N('w11-parlament', 'das', 'Parlament', 'Parlamente', 'B1', 'парламент', 'parliament', [
      ex('Das [[Parlament]] stimmt morgen über das Gesetz ab.', 'Завтра парламент голосует по законопроекту.', 'Parliament is voting on the law tomorrow.'),
      ex('Im [[Parlament]] sitzen mehr Juristen als Bäcker.', 'В парламенте юристов больше, чем пекарей.', 'There are more lawyers than bakers in parliament.')
    ], [['im Parlament sitzen', 'быть депутатом парламента', 'to sit in parliament'], ['das Parlament wählen', 'избирать парламент', 'to elect the parliament'], ['eine Sitzung des Parlaments', 'заседание парламента', 'a session of parliament']]),
    N('w11-plattform', 'die', 'Plattform', 'Plattformen', 'B1', 'платформа, площадка', 'platform', [
      ex('Auf dieser [[Plattform]] kann man gebrauchte Kleider tauschen.', 'На этой платформе можно обмениваться ношеной одеждой.', 'You can swap second-hand clothes on this platform.'),
      ex('Von der [[Plattform]] im Turm sieht man bis ans Meer.', 'С площадки на башне видно до самого моря.', 'From the platform in the tower you can see as far as the sea.')
    ], [['eine digitale Plattform', 'цифровая платформа', 'a digital platform'], ['auf einer Plattform anbieten', 'предлагать на платформе', 'to offer on a platform'], ['eine Plattform nutzen', 'пользоваться платформой', 'to use a platform']]),
    N('w11-politiker', 'der', 'Politiker', 'Politiker', 'B1', 'политик', 'politician', [
      ex('Der [[Politiker]] hat zehn Minuten geredet und nichts gesagt.', 'Политик говорил десять минут и ничего не сказал.', 'The politician talked for ten minutes and said nothing.'),
      ex('Viele junge Leute vertrauen den [[Politikern]] nicht.', 'Многие молодые люди не доверяют политикам.', 'Many young people don’t trust politicians.')
    ], [['ein bekannter Politiker', 'известный политик', 'a well-known politician'], ['Politiker aller Parteien', 'политики всех партий', 'politicians from all parties'], ['einen Politiker interviewen', 'взять интервью у политика', 'to interview a politician']]),
    N('w11-rand', 'der', 'Rand', 'Ränder', 'B1', 'край; поля (листа)', 'edge; margin', [
      ex('Stell das Glas nicht so nah an den [[Rand]].', 'Не ставь стакан так близко к краю.', 'Don’t put the glass so close to the edge.'),
      ex('Wir wohnen am [[Rand]] der Stadt.', 'Мы живём на окраине города.', 'We live on the edge of town.')
    ], [['am Rand der Stadt', 'на окраине города', 'on the outskirts of the city'], ['am Rand notieren', 'записать на полях', 'to note in the margin'], ['am Rande bemerken', 'заметить между прочим', 'to mention in passing']]),
    N('w11-realitaet', 'die', 'Realität', 'Realitäten', 'B1', 'реальность', 'reality', [
      ex('In der [[Realität]] ist das Zimmer halb so groß wie auf dem Foto.', 'В реальности комната вдвое меньше, чем на фото.', 'In reality the room is half the size it looks in the photo.'),
      ex('Irgendwann musst du der [[Realität]] ins Auge sehen.', 'Когда-нибудь тебе придётся посмотреть правде в глаза.', 'At some point you’ll have to face reality.')
    ], [['in der Realität', 'в реальности', 'in reality'], ['Traum und Realität', 'мечта и реальность', 'dream and reality'], ['mit der Realität nichts zu tun haben', 'не иметь ничего общего с реальностью', 'to have nothing to do with reality']]),
    N('w11-reform', 'die', 'Reform', 'Reformen', 'B1', 'реформа', 'reform', [
      ex('Die [[Reform]] soll den Schulen mehr Freiheit geben.', 'Реформа должна дать школам больше свободы.', 'The reform is supposed to give schools more freedom.'),
      ex('Seit der [[Reform]] ist das Formular zwei Seiten länger.', 'После реформы бланк стал на две страницы длиннее.', 'Since the reform the form has been two pages longer.')
    ], [['eine Reform der Rente', 'пенсионная реформа', 'a pension reform'], ['eine Reform planen', 'планировать реформу', 'to plan a reform'], ['für die Reform stimmen', 'голосовать за реформу', 'to vote for the reform']]),
    N('w11-region', 'die', 'Region', 'Regionen', 'B1', 'регион, область', 'region', [
      ex('Der Käse kommt aus der [[Region]].', 'Этот сыр местный.', 'The cheese is from the region.'),
      ex('In manchen [[Regionen]] fährt nur zweimal am Tag ein Bus.', 'В некоторых регионах автобус ходит только два раза в день.', 'In some regions there’s only a bus twice a day.')
    ], [['Produkte aus der Region', 'местные продукты', 'local produce'], ['eine ländliche Region', 'сельский регион', 'a rural region'], ['in der ganzen Region', 'во всём регионе', 'throughout the region']]),
    N('w11-reihe', 'die', 'Reihe', 'Reihen', 'B1', 'ряд; очередь (чья-то)', 'row; turn', [
      ex('Wir sitzen in der letzten [[Reihe]] und sehen vor allem Köpfe.', 'Мы сидим в последнем ряду и видим в основном головы.', 'We’re sitting in the last row and can see mainly heads.'),
      ex('Wer ist an der [[Reihe]]?', 'Чья очередь?', 'Whose turn is it?')
    ], [['an der Reihe sein', 'быть на очереди', 'to be one’s turn'], ['in der ersten Reihe', 'в первом ряду', 'in the front row'], ['eine Reihe von Fragen', 'ряд вопросов', 'a number of questions']]),
    N('w11-reinigung', 'die', 'Reinigung', 'Reinigungen', 'B1', 'уборка, чистка; химчистка', 'cleaning; dry-cleaner’s', [
      ex('Der Mantel muss in die [[Reinigung]].', 'Пальто надо сдать в химчистку.', 'The coat has to go to the dry-cleaner’s.'),
      ex('Für die [[Reinigung]] der Treppe sind alle Mieter zuständig.', 'За уборку лестницы отвечают все жильцы.', 'All tenants are responsible for cleaning the stairs.')
    ], [['in die Reinigung bringen', 'отнести в химчистку', 'to take to the dry-cleaner’s'], ['die Reinigung der Büros', 'уборка офисов', 'the cleaning of the offices'], ['eine gründliche Reinigung', 'тщательная уборка', 'a thorough clean']]),
    N('w11-rentner', 'der', 'Rentner', 'Rentner', 'B1', 'пенсионер', 'pensioner', [
      ex('Seit er [[Rentner]] ist, hat er weniger Zeit als vorher.', 'С тех пор как он на пенсии, времени у него меньше, чем раньше.', 'Since he became a pensioner he’s had less time than before.'),
      ex('[[Rentner]] zahlen im Museum nur die Hälfte.', 'Пенсионеры платят в музее только половину.', 'Pensioners pay only half price at the museum.')
    ], [['ein aktiver Rentner', 'активный пенсионер', 'an active pensioner'], ['Ermäßigung für Rentner', 'скидка для пенсионеров', 'a discount for pensioners'], ['als Rentner arbeiten', 'работать на пенсии', 'to work as a pensioner']]),
    N('w11-reservierung', 'die', 'Reservierung', 'Reservierungen', 'B1', 'бронь, резервирование', 'reservation, booking', [
      ex('Ohne [[Reservierung]] bekommt man hier am Samstag keinen Tisch.', 'Без брони столик здесь в субботу не получить.', 'You won’t get a table here on a Saturday without a reservation.'),
      ex('Ich möchte meine [[Reservierung]] ändern.', 'Я хочу изменить бронь.', 'I’d like to change my booking.')
    ], [['eine Reservierung für zwei Personen', 'бронь на двоих', 'a reservation for two'], ['die Reservierung bestätigen', 'подтвердить бронь', 'to confirm the booking'], ['die Reservierung stornieren', 'отменить бронь', 'to cancel the reservation']]),
    N('w11-rest', 'der', 'Rest', 'Reste', 'B1', 'остаток', 'rest; leftovers', [
      ex('Den [[Rest]] der Pizza essen wir zum Frühstück.', 'Остаток пиццы мы съедим на завтрак.', 'We’ll eat the rest of the pizza for breakfast.'),
      ex('Aus den [[Resten]] kocht sie die beste Suppe der Woche.', 'Из остатков она варит лучший суп недели.', 'She makes the best soup of the week from the leftovers.')
    ], [['der Rest des Tages', 'остаток дня', 'the rest of the day'], ['Reste essen', 'доедать остатки', 'to eat leftovers'], ['der letzte Rest', 'последний остаток', 'the last bit']]),
    N('w11-schild', 'das', 'Schild', 'Schilder', 'B1', 'табличка, вывеска, знак', 'sign', [
      ex('Auf dem [[Schild]] steht „Betreten verboten“, daneben sitzt ein Hase.', 'На табличке написано «Вход запрещён», а рядом сидит заяц.', 'The sign says “Keep off”, and a hare is sitting next to it.'),
      ex('Folgen Sie den [[Schildern]] zum Ausgang.', 'Следуйте указателям к выходу.', 'Follow the signs to the exit.')
    ], [['auf dem Schild steht', 'на табличке написано', 'the sign says'], ['ein Schild aufhängen', 'повесить табличку', 'to put up a sign'], ['ein Schild übersehen', 'не заметить знак', 'to miss a sign']]),
    N('w11-staat', 'der', 'Staat', 'Staaten', 'B1', 'государство', 'state', [
      ex('Der [[Staat]] zahlt einen Teil der Kosten.', 'Часть расходов оплачивает государство.', 'The state pays part of the costs.'),
      ex('Die Schulen werden vom [[Staat]] finanziert.', 'Школы финансирует государство.', 'The schools are funded by the state.')
    ], [['vom Staat bezahlt werden', 'оплачиваться государством', 'to be paid for by the state'], ['ein demokratischer Staat', 'демократическое государство', 'a democratic state'], ['Hilfe vom Staat', 'помощь от государства', 'help from the state']]),
    N('w11-statistik', 'die', 'Statistik', 'Statistiken', 'B1', 'статистика', 'statistics', [
      ex('Laut [[Statistik]] schläft jeder Deutsche gut sieben Stunden, mein Baby weiß das nicht.', 'По статистике, каждый немец спит чуть больше семи часов, но мой малыш об этом не знает.', 'According to the statistics every German sleeps a good seven hours; my baby doesn’t know that.'),
      ex('Die [[Statistik]] zeigt, dass immer mehr Menschen allein leben.', 'Статистика показывает, что всё больше людей живёт в одиночку.', 'The statistics show that more and more people live alone.')
    ], [['laut Statistik', 'по статистике', 'according to statistics'], ['eine Statistik zeigt', 'статистика показывает', 'statistics show'], ['eine Statistik über Unfälle', 'статистика аварий', 'statistics on accidents']]),
    N('w11-stoff', 'der', 'Stoff', 'Stoffe', 'B1', 'ткань; вещество; материал (учебный)', 'fabric; substance; material', [
      ex('Aus dem alten [[Stoff]] hat sie Taschen genäht.', 'Из старой ткани она сшила сумки.', 'She made bags out of the old fabric.'),
      ex('Dieser [[Stoff]] ist für Tiere gefährlich.', 'Это вещество опасно для животных.', 'This substance is dangerous for animals.')
    ], [['ein weicher Stoff', 'мягкая ткань', 'a soft fabric'], ['gefährliche Stoffe', 'опасные вещества', 'dangerous substances'], ['den Stoff wiederholen', 'повторить материал', 'to revise the material']]),
    N('w11-stufe', 'die', 'Stufe', 'Stufen', 'B1', 'ступенька; ступень, уровень', 'step; level', [
      ex('Vorsicht, die letzte [[Stufe]] ist höher als die anderen.', 'Осторожно, последняя ступенька выше остальных.', 'Careful, the last step is higher than the others.'),
      ex('Ich stelle die Heizung auf [[Stufe]] drei.', 'Я поставлю отопление на тройку.', 'I’ll turn the heating up to level three.')
    ], [['Vorsicht, Stufe!', 'осторожно, ступенька!', 'mind the step!'], ['die nächste Stufe', 'следующая ступень', 'the next level'], ['auf der Stufe sitzen', 'сидеть на ступеньке', 'to sit on the step']]),
    N('w11-symbol', 'das', 'Symbol', 'Symbole', 'B1', 'символ, значок', 'symbol, icon', [
      ex('Die Taube ist ein [[Symbol]] für den Frieden.', 'Голубь — символ мира.', 'The dove is a symbol of peace.'),
      ex('Klicken Sie auf das [[Symbol]] oben rechts.', 'Нажмите на значок справа вверху.', 'Click on the icon at the top right.')
    ], [['ein Symbol für Freiheit', 'символ свободы', 'a symbol of freedom'], ['auf ein Symbol klicken', 'нажать на значок', 'to click on an icon'], ['ein bekanntes Symbol', 'известный символ', 'a well-known symbol']]),
    N('w11-szene', 'die', 'Szene', 'Szenen', 'B1', 'сцена, эпизод', 'scene', [
      ex('Bei der letzten [[Szene]] hat das ganze Kino geweint.', 'На последней сцене плакал весь кинотеатр.', 'The whole cinema cried at the last scene.'),
      ex('Mach hier bitte keine [[Szene]].', 'Пожалуйста, не устраивай здесь сцен.', 'Please don’t make a scene here.')
    ], [['eine Szene drehen', 'снимать сцену', 'to shoot a scene'], ['jemandem eine Szene machen', 'устроить кому-либо сцену', 'to make a scene'], ['eine lustige Szene', 'смешная сцена', 'a funny scene']]),
    N('w11-tabelle', 'die', 'Tabelle', 'Tabellen', 'B1', 'таблица', 'table, chart', [
      ex('Die Preise finden Sie in der [[Tabelle]] unten.', 'Цены вы найдёте в таблице ниже.', 'You’ll find the prices in the table below.'),
      ex('Unsere Mannschaft steht in der [[Tabelle]] auf dem letzten Platz.', 'Наша команда на последнем месте в таблице.', 'Our team is at the bottom of the table.')
    ], [['in die Tabelle eintragen', 'внести в таблицу', 'to enter in the table'], ['die Tabelle zeigt', 'таблица показывает', 'the table shows'], ['an der Spitze der Tabelle', 'на вершине турнирной таблицы', 'at the top of the table']]),
    N('w11-talent', 'das', 'Talent', 'Talente', 'B1', 'талант', 'talent', [
      ex('Sie hat ein [[Talent]] dafür, immer den richtigen Moment zu verpassen.', 'У неё талант всегда упускать нужный момент.', 'She has a talent for always missing the right moment.'),
      ex('Mit etwas Fleiß könnte aus deinem [[Talent]] mehr werden.', 'При некотором усердии твой талант мог бы развиться.', 'With a bit of hard work you could make more of your talent.')
    ], [['ein Talent für Sprachen', 'талант к языкам', 'a talent for languages'], ['Talent haben', 'иметь талант', 'to have talent'], ['ein junges Talent', 'молодой талант', 'a young talent']]),
    N('w11-technik', 'die', 'Technik', 'Techniken', 'B1', 'техника; технический приём', 'technology; technique', [
      ex('Von [[Technik]] verstehe ich nichts, ich drücke einfach auf alles.', 'В технике я не разбираюсь, просто жму на всё подряд.', 'I know nothing about technology, I just press everything.'),
      ex('Mit dieser [[Technik]] lernst du Wörter viel schneller.', 'С этим приёмом ты будешь учить слова намного быстрее.', 'With this technique you’ll learn words much faster.')
    ], [['die moderne Technik', 'современная техника', 'modern technology'], ['sich für Technik interessieren', 'интересоваться техникой', 'to be interested in technology'], ['eine neue Technik lernen', 'освоить новый приём', 'to learn a new technique']]),
    N('w11-tradition', 'die', 'Tradition', 'Traditionen', 'B1', 'традиция', 'tradition', [
      ex('Bei uns ist es [[Tradition]], dass am Geburtstag der Jüngste den Kuchen anschneidet.', 'У нас традиция: в день рождения пирог разрезает самый младший.', 'It’s a tradition in our family that the youngest cuts the birthday cake.'),
      ex('Manche [[Traditionen]] sind jünger, als man denkt.', 'Некоторые традиции моложе, чем кажется.', 'Some traditions are younger than you think.')
    ], [['eine alte Tradition', 'старая традиция', 'an old tradition'], ['eine Tradition pflegen', 'поддерживать традицию', 'to keep up a tradition'], ['mit der Tradition brechen', 'порвать с традицией', 'to break with tradition']]),
    N('w11-transport', 'der', 'Transport', 'Transporte', 'B1', 'перевозка, транспортировка', 'transport', [
      ex('Beim [[Transport]] ist die Vase kaputtgegangen.', 'Ваза разбилась при перевозке.', 'The vase got broken in transit.'),
      ex('Der [[Transport]] mit der Bahn ist billiger als mit dem Lkw.', 'Перевозка по железной дороге дешевле, чем на грузовике.', 'Transport by rail is cheaper than by lorry.')
    ], [['der Transport von Waren', 'перевозка товаров', 'the transport of goods'], ['beim Transport beschädigt', 'повреждённый при перевозке', 'damaged in transit'], ['den Transport organisieren', 'организовать перевозку', 'to organise the transport']]),
    N('w11-traum', 'der', 'Traum', 'Träume', 'B1', 'сон; мечта', 'dream', [
      ex('Im [[Traum]] konnte ich fließend Finnisch.', 'Во сне я свободно говорил по-фински.', 'In my dream I could speak fluent Finnish.'),
      ex('Ihr [[Traum]] ist eine Bäckerei am Meer.', 'Её мечта — пекарня у моря.', 'Her dream is a bakery by the sea.')
    ], [['ein schlechter Traum', 'плохой сон', 'a bad dream'], ['sich einen Traum erfüllen', 'исполнить свою мечту', 'to make a dream come true'], ['der Traum vom eigenen Haus', 'мечта о собственном доме', 'the dream of owning a house']]),
    N('w11-vermietung', 'die', 'Vermietung', 'Vermietungen', 'B1', 'сдача внаём, прокат', 'letting, rental', [
      ex('Die [[Vermietung]] an Touristen ist in dieser Straße verboten.', 'Сдавать жильё туристам на этой улице запрещено.', 'Letting to tourists is forbidden in this street.'),
      ex('Die [[Vermietung]] der Boote übernimmt im Sommer mein Cousin.', 'Летом прокатом лодок занимается мой двоюродный брат.', 'My cousin runs the boat hire in summer.')
    ], [['die Vermietung von Zimmern', 'сдача комнат', 'the letting of rooms'], ['die Vermietung von Fahrrädern', 'прокат велосипедов', 'bicycle hire'], ['von der Vermietung leben', 'жить за счёт сдачи жилья', 'to live off rental income']]),
    N('w11-vermittlung', 'die', 'Vermittlung', 'Vermittlungen', 'B1', 'посредничество, подбор', 'placement, mediation', [
      ex('Die Agentur kümmert sich um die [[Vermittlung]] von Sprachlehrern.', 'Агентство занимается подбором преподавателей языков.', 'The agency finds language teachers for its clients.'),
      ex('Nur durch ihre [[Vermittlung]] reden die Brüder wieder miteinander.', 'Только благодаря её посредничеству братья снова разговаривают.', 'It’s only thanks to her mediation that the brothers are talking again.')
    ], [['die Vermittlung von Arbeitskräften', 'подбор персонала', 'the placement of workers'], ['eine Gebühr für die Vermittlung', 'плата за посредничество', 'an agency fee'], ['durch Vermittlung eines Freundes', 'при посредничестве друга', 'through a friend']]),
    N('w11-vorbereitung', 'die', 'Vorbereitung', 'Vorbereitungen', 'B1', 'подготовка', 'preparation', [
      ex('Die [[Vorbereitung]] auf die Prüfung hat sich gelohnt.', 'Подготовка к экзамену окупилась.', 'The preparation for the exam was worth it.'),
      ex('Die [[Vorbereitungen]] für die Hochzeit laufen seit einem Jahr.', 'Подготовка к свадьбе идёт уже год.', 'Preparations for the wedding have been going on for a year.')
    ], [['die Vorbereitung auf die Prüfung', 'подготовка к экзамену', 'preparation for the exam'], ['ohne Vorbereitung', 'без подготовки', 'without preparation'], ['die letzten Vorbereitungen treffen', 'закончить последние приготовления', 'to make the final preparations']]),
    N('w11-wettervorhersage', 'die', 'Wettervorhersage', 'Wettervorhersagen', 'B1', 'прогноз погоды', 'weather forecast', [
      ex('Laut [[Wettervorhersage]] scheint die Sonne, nimm also einen Schirm mit.', 'По прогнозу солнечно, так что возьми зонт.', 'The weather forecast says sunshine, so take an umbrella.'),
      ex('Vor der Wanderung schauen wir uns die [[Wettervorhersage]] an.', 'Перед походом мы смотрим прогноз погоды.', 'We check the weather forecast before the hike.')
    ], [['die Wettervorhersage für morgen', 'прогноз погоды на завтра', 'tomorrow’s weather forecast'], ['die Wettervorhersage hören', 'слушать прогноз погоды', 'to listen to the weather forecast'], ['laut Wettervorhersage', 'согласно прогнозу погоды', 'according to the weather forecast']]),
    N('w11-wunsch', 'der', 'Wunsch', 'Wünsche', 'B1', 'желание, пожелание', 'wish, request', [
      ex('Zum Geburtstag habe ich nur einen [[Wunsch]]: ausschlafen.', 'На день рождения у меня только одно желание: выспаться.', 'I have only one wish for my birthday: a lie-in.'),
      ex('Auf [[Wunsch]] bringen wir das Frühstück aufs Zimmer.', 'По желанию мы приносим завтрак в номер.', 'We bring breakfast to your room on request.')
    ], [['auf Wunsch', 'по желанию', 'on request'], ['einen Wunsch erfüllen', 'исполнить желание', 'to grant a wish'], ['mit den besten Wünschen', 'с наилучшими пожеланиями', 'with best wishes']]),
    N('w11-zaun', 'der', 'Zaun', 'Zäune', 'B1', 'забор', 'fence', [
      ex('Der Hund kennt jedes Loch im [[Zaun]].', 'Собака знает каждую дыру в заборе.', 'The dog knows every hole in the fence.'),
      ex('Über den [[Zaun]] hinweg reden die Nachbarn stundenlang.', 'Соседи часами разговаривают через забор.', 'The neighbours talk over the fence for hours.')
    ], [['über den Zaun klettern', 'перелезть через забор', 'to climb over the fence'], ['ein Loch im Zaun', 'дыра в заборе', 'a hole in the fence'], ['einen Zaun bauen', 'построить забор', 'to put up a fence']]),
    N('w11-zeichen', 'das', 'Zeichen', 'Zeichen', 'B1', 'знак, сигнал', 'sign, signal', [
      ex('Gib mir ein [[Zeichen]], wenn du gehen willst.', 'Дай мне знак, если захочешь уйти.', 'Give me a sign when you want to leave.'),
      ex('Dass er nicht anruft, ist kein gutes [[Zeichen]].', 'То, что он не звонит, не очень хороший знак.', 'It’s not a good sign that he isn’t calling.')
    ], [['ein gutes Zeichen', 'хороший знак', 'a good sign'], ['ein Zeichen geben', 'подать знак', 'to give a signal'], ['ein Zeichen für etwas sein', 'быть признаком чего-либо', 'to be a sign of something']])
  ] });

  topic({ id: 'b1_core_verbs', name: 'Common Verbs', level: 'b1', desc: 'What people do every day: abmachen, sich beeilen, sich erkundigen, tauschen, vorbereiten.', scenario: { ru: 'мы готовим сюрприз для коллеги. Договорись со мной, кто что покупает, украшает и организует.', en: 'we are preparing a surprise for a colleague. Arrange with me who buys, decorates and organises what.' } });
  GT.register({ tab: 'words', topic: 'b1_core_verbs', items: [
    V('w11-abmachen', 'abmachen', ['macht ab', 'machte ab', 'hat abgemacht'], 'B1', 'договориться; снять, отделить', 'to agree; to take off', [
      ex('Wir haben [[abgemacht]], dass jeder etwas zu essen mitbringt.', 'Мы договорились, что каждый принесёт что-нибудь поесть.', 'We agreed that everyone would bring something to eat.'),
      ex('[[Mach]] bitte das Preisschild [[ab]], es ist ein Geschenk.', 'Сними, пожалуйста, ценник, это подарок.', 'Please take the price tag off, it’s a present.')
    ], [['etwas mit jemandem abmachen', 'договориться с кем-либо о чём-либо', 'to agree something with somebody'], ['wie abgemacht', 'как договорились', 'as agreed'], ['das Etikett abmachen', 'снять этикетку', 'to take the label off']]),
    V('w11-sich-amuesieren', 'sich amüsieren', ['amüsiert sich', 'amüsierte sich', 'hat sich amüsiert'], 'B1', 'веселиться, развлекаться; смеяться (über + Akk.)', 'to enjoy oneself, to have fun; to be amused (by)', [
      ex('Habt ihr euch auf der Feier gut [[amüsiert]]?', 'Вы хорошо повеселились на празднике?', 'Did you have a good time at the party?'),
      ex('Die Kinder [[amüsieren]] sich über meinen Akzent.', 'Дети смеются над моим акцентом.', 'The children are amused by my accent.')
    ], [['sich gut amüsieren', 'хорошо проводить время', 'to have a good time'], ['sich über einen Witz amüsieren', 'смеяться над шуткой', 'to be amused by a joke'], ['sich köstlich amüsieren', 'повеселиться от души', 'to have a wonderful time']]),
    V('w11-sich-aufregen', 'sich aufregen', ['regt sich auf', 'regte sich auf', 'hat sich aufgeregt'], 'B1', 'возмущаться, волноваться (über + Akk.)', 'to get upset, to get worked up (about)', [
      ex('[[Reg]] dich nicht [[auf]], es ist nur ein Kratzer.', 'Не волнуйся, это всего лишь царапина.', 'Don’t get upset, it’s only a scratch.'),
      ex('Mein Vater [[regt]] sich jeden Morgen über die Zeitung [[auf]].', 'Мой отец каждое утро возмущается из-за газеты.', 'My father gets worked up about the newspaper every morning.')
    ], [['sich über den Lärm aufregen', 'возмущаться из-за шума', 'to get upset about the noise'], ['sich schnell aufregen', 'быстро выходить из себя', 'to get worked up easily'], ['sich umsonst aufregen', 'волноваться зря', 'to get upset over nothing']]),
    V('w11-aufwachen', 'aufwachen', ['wacht auf', 'wachte auf', 'ist aufgewacht'], 'B1', 'просыпаться', 'to wake up', [
      ex('Ich bin von meinem eigenen Schnarchen [[aufgewacht]].', 'Я проснулся от собственного храпа.', 'I woke up from my own snoring.'),
      ex('Am Wochenende [[wacht]] sie auch ohne Wecker um sechs [[auf]].', 'В выходные она и без будильника просыпается в шесть.', 'At weekends she wakes up at six even without an alarm.')
    ], [['früh aufwachen', 'рано просыпаться', 'to wake up early'], ['mitten in der Nacht aufwachen', 'проснуться посреди ночи', 'to wake up in the middle of the night'], ['aus einem Traum aufwachen', 'очнуться от сна', 'to wake from a dream']]),
    V('w11-beantworten', 'beantworten', ['beantwortet', 'beantwortete', 'hat beantwortet'], 'B1', 'ответить на (что-то)', 'to answer', [
      ex('Diese Frage kann ich Ihnen leider nicht [[beantworten]].', 'На этот вопрос я, к сожалению, не могу вам ответить.', 'I’m afraid I can’t answer that question.'),
      ex('Sie hat alle E-Mails [[beantwortet]] und ist nach Hause gegangen.', 'Она ответила на все письма и ушла домой.', 'She answered all her emails and went home.')
    ], [['eine Frage beantworten', 'ответить на вопрос', 'to answer a question'], ['einen Brief beantworten', 'ответить на письмо', 'to reply to a letter'], ['mit Ja beantworten', 'ответить «да»', 'to answer yes']]),
    V('w11-sich-bedanken', 'sich bedanken', ['bedankt sich', 'bedankte sich', 'hat sich bedankt'], 'B1', 'благодарить (bei + Dat., für + Akk.)', 'to thank, to say thank you', [
      ex('Er hat sich nicht einmal für das Geschenk [[bedankt]].', 'Он даже не поблагодарил за подарок.', 'He didn’t even say thank you for the present.'),
      ex('Ich möchte mich bei allen Helfern [[bedanken]].', 'Я хочу поблагодарить всех помощников.', 'I’d like to thank everyone who helped.')
    ], [['sich herzlich bedanken', 'сердечно поблагодарить', 'to thank warmly'], ['sich bei den Kollegen bedanken', 'поблагодарить коллег', 'to thank one’s colleagues'], ['sich für die Hilfe bedanken', 'поблагодарить за помощь', 'to say thank you for the help']]),
    V('w11-sich-beeilen', 'sich beeilen', ['beeilt sich', 'beeilte sich', 'hat sich beeilt'], 'B1', 'торопиться, спешить', 'to hurry', [
      ex('Wenn wir uns [[beeilen]], schaffen wir den Zug noch.', 'Если поторопимся, ещё успеем на поезд.', 'If we hurry, we’ll still catch the train.'),
      ex('Er hat sich so [[beeilt]], dass er zwei verschiedene Schuhe trug.', 'Он так спешил, что надел разные ботинки.', 'He was in such a hurry that he was wearing odd shoes.')
    ], [['sich beeilen müssen', 'быть вынужденным торопиться', 'to have to hurry'], ['sich mit der Arbeit beeilen', 'поторопиться с работой', 'to hurry with one’s work'], ['sich sehr beeilen', 'очень торопиться', 'to hurry a lot']]),
    V('w11-bluehen', 'blühen', ['blüht', 'blühte', 'hat geblüht'], 'B1', 'цвести', 'to bloom, to be in blossom', [
      ex('Im April [[blühen]] vor dem Haus die Kirschbäume.', 'В апреле перед домом цветут вишни.', 'In April the cherry trees in front of the house are in blossom.'),
      ex('Der Kaktus hat nach zwölf Jahren zum ersten Mal [[geblüht]].', 'Кактус впервые зацвёл через двенадцать лет.', 'The cactus bloomed for the first time after twelve years.')
    ], [['die Rosen blühen', 'цветут розы', 'the roses are in bloom'], ['im Frühling blühen', 'цвести весной', 'to bloom in spring'], ['das Geschäft blüht', 'дело процветает', 'business is booming']]),
    V('w11-buchstabieren', 'buchstabieren', ['buchstabiert', 'buchstabierte', 'hat buchstabiert'], 'B1', 'говорить по буквам', 'to spell', [
      ex('Könnten Sie Ihren Namen bitte [[buchstabieren]]?', 'Не могли бы вы назвать свою фамилию по буквам?', 'Could you spell your name, please?'),
      ex('Meinen Nachnamen muss ich immer dreimal [[buchstabieren]].', 'Свою фамилию мне всегда приходится диктовать по буквам три раза.', 'I always have to spell my surname three times.')
    ], [['den Namen buchstabieren', 'назвать имя по буквам', 'to spell the name'], ['ein Wort buchstabieren', 'произнести слово по буквам', 'to spell a word'], ['langsam buchstabieren', 'медленно диктовать по буквам', 'to spell slowly']]),
    V('w11-dekorieren', 'dekorieren', ['dekoriert', 'dekorierte', 'hat dekoriert'], 'B1', 'украшать', 'to decorate', [
      ex('Wer [[dekoriert]] dieses Jahr den Saal?', 'Кто в этом году украшает зал?', 'Who’s decorating the hall this year?'),
      ex('Sie hat die Torte mit frischen Beeren [[dekoriert]].', 'Она украсила торт свежими ягодами.', 'She decorated the cake with fresh berries.')
    ], [['den Tisch dekorieren', 'украсить стол', 'to decorate the table'], ['mit Blumen dekorieren', 'украсить цветами', 'to decorate with flowers'], ['das Schaufenster dekorieren', 'оформить витрину', 'to dress the shop window']]),
    V('w11-drucken', 'drucken', ['druckt', 'druckte', 'hat gedruckt'], 'B1', 'печатать (на принтере, в типографии)', 'to print', [
      ex('Der Drucker [[druckt]] alles, nur nicht meine Bewerbung.', 'Принтер печатает всё, кроме моего резюме.', 'The printer prints everything except my application.'),
      ex('Das Buch wurde in Leipzig [[gedruckt]].', 'Книга напечатана в Лейпциге.', 'The book was printed in Leipzig.')
    ], [['beidseitig drucken', 'печатать на обеих сторонах', 'to print double-sided'], ['in Farbe drucken', 'печатать в цвете', 'to print in colour'], ['ein Buch drucken', 'напечатать книгу', 'to print a book']]),
    V('w11-einpacken', 'einpacken', ['packt ein', 'packte ein', 'hat eingepackt'], 'B1', 'упаковать, завернуть', 'to pack, to wrap', [
      ex('Hast du die Zahnbürsten [[eingepackt]]?', 'Ты положила зубные щётки?', 'Have you packed the toothbrushes?'),
      ex('Soll ich es Ihnen als Geschenk [[einpacken]]?', 'Завернуть вам это как подарок?', 'Shall I gift-wrap it for you?')
    ], [['Geschenke einpacken', 'заворачивать подарки', 'to wrap presents'], ['Kleidung einpacken', 'упаковать одежду', 'to pack clothes'], ['in Papier einpacken', 'завернуть в бумагу', 'to wrap in paper']]),
    V('w11-sich-ereignen', 'sich ereignen', ['ereignet sich', 'ereignete sich', 'hat sich ereignet'], 'B1', 'случиться, произойти', 'to happen, to occur', [
      ex('Der Unfall [[ereignete]] sich gegen acht Uhr.', 'Авария произошла около восьми часов.', 'The accident happened at around eight o’clock.'),
      ex('In unserem Dorf hat sich seit 1998 nichts [[ereignet]].', 'В нашей деревне с 1998 года ничего не происходило.', 'Nothing has happened in our village since 1998.')
    ], [['ein Unfall ereignet sich', 'происходит авария', 'an accident occurs'], ['sich in der Nacht ereignen', 'произойти ночью', 'to happen during the night'], ['was sich ereignet hat', 'то, что произошло', 'what happened']]),
    V('w11-sich-erkundigen', 'sich erkundigen', ['erkundigt sich', 'erkundigte sich', 'hat sich erkundigt'], 'B1', 'справляться, узнавать (nach + Dat.)', 'to enquire, to ask (about)', [
      ex('Sie hat sich nach deiner Gesundheit [[erkundigt]].', 'Она справлялась о твоём здоровье.', 'She asked after your health.'),
      ex('[[Erkundigen]] Sie sich am besten direkt beim Amt.', 'Лучше всего узнайте прямо в ведомстве.', 'It’s best to enquire directly at the office.')
    ], [['sich nach dem Preis erkundigen', 'узнать цену', 'to enquire about the price'], ['sich bei der Bahn erkundigen', 'справиться на железной дороге', 'to ask the railway company'], ['sich telefonisch erkundigen', 'узнать по телефону', 'to enquire by phone']]),
    V('w11-eroeffnen', 'eröffnen', ['eröffnet', 'eröffnete', 'hat eröffnet'], 'B1', 'открыть (магазин, счёт, выставку)', 'to open', [
      ex('Nebenan hat eine Eisdiele [[eröffnet]], das wird teuer.', 'Рядом открылось кафе-мороженое, это дорого обойдётся.', 'An ice-cream parlour has opened next door; that’s going to be expensive.'),
      ex('Ich möchte ein Konto [[eröffnen]].', 'Я хочу открыть счёт.', 'I’d like to open an account.')
    ], [['ein Konto eröffnen', 'открыть счёт', 'to open an account'], ['ein Geschäft eröffnen', 'открыть магазин', 'to open a shop'], ['eine Ausstellung eröffnen', 'открыть выставку', 'to open an exhibition']]),
    V('w11-festsetzen', 'festsetzen', ['setzt fest', 'setzte fest', 'hat festgesetzt'], 'B1', 'установить, назначить', 'to set, to fix', [
      ex('Die Stadt hat eine neue Gebühr [[festgesetzt]].', 'Город установил новый сбор.', 'The city has set a new fee.'),
      ex('Der Termin wird vom Gericht [[festgesetzt]].', 'Дату назначает суд.', 'The date is fixed by the court.')
    ], [['einen Preis festsetzen', 'установить цену', 'to fix a price'], ['einen Termin festsetzen', 'назначить дату', 'to set a date'], ['die Miete festsetzen', 'установить арендную плату', 'to set the rent']]),
    V('w11-finanzieren', 'finanzieren', ['finanziert', 'finanzierte', 'hat finanziert'], 'B1', 'финансировать, оплачивать', 'to finance, to fund', [
      ex('Sie [[finanziert]] ihr Studium mit Nachtschichten.', 'Она оплачивает учёбу ночными сменами.', 'She finances her studies by working night shifts.'),
      ex('Das Projekt wird von der EU [[finanziert]].', 'Проект финансирует ЕС.', 'The project is funded by the EU.')
    ], [['ein Haus finanzieren', 'профинансировать покупку дома', 'to finance a house'], ['das Studium finanzieren', 'оплачивать учёбу', 'to finance one’s studies'], ['durch Spenden finanzieren', 'финансировать за счёт пожертвований', 'to fund through donations']]),
    V('w11-fuerchten', 'fürchten', ['fürchtet', 'fürchtete', 'hat gefürchtet'], 'B1', 'бояться, опасаться', 'to fear, to be afraid', [
      ex('Ich [[fürchte]], wir haben den falschen Koffer.', 'Боюсь, у нас не тот чемодан.', 'I’m afraid we’ve got the wrong suitcase.'),
      ex('Als Kind hat er sich vor dem Keller [[gefürchtet]].', 'В детстве он боялся подвала.', 'As a child he was afraid of the cellar.')
    ], [['sich vor dem Hund fürchten', 'бояться собаки', 'to be afraid of the dog'], ['das Schlimmste fürchten', 'опасаться худшего', 'to fear the worst'], ['um sein Leben fürchten', 'опасаться за свою жизнь', 'to fear for one’s life']]),
    V('w11-garantieren', 'garantieren', ['garantiert', 'garantierte', 'hat garantiert'], 'B1', 'гарантировать', 'to guarantee', [
      ex('Der Hersteller [[garantiert]], dass die Pfanne zehn Jahre hält.', 'Производитель гарантирует, что сковорода прослужит десять лет.', 'The manufacturer guarantees that the pan will last ten years.'),
      ex('Pünktlichkeit kann bei diesem Wetter niemand [[garantieren]].', 'При такой погоде никто не может гарантировать пунктуальность.', 'Nobody can guarantee punctuality in this weather.')
    ], [['Qualität garantieren', 'гарантировать качество', 'to guarantee quality'], ['Sicherheit garantieren', 'гарантировать безопасность', 'to guarantee safety'], ['den Preis garantieren', 'гарантировать цену', 'to guarantee the price']]),
    V('w11-geschehen', 'geschehen', ['geschieht', 'geschah', 'ist geschehen'], 'B1', 'происходить, случаться', 'to happen', [
      ex('Was ist gestern Abend [[geschehen]]?', 'Что случилось вчера вечером?', 'What happened last night?'),
      ex('Es [[geschieht]] selten, dass alle pünktlich sind.', 'Редко бывает, чтобы все пришли вовремя.', 'It rarely happens that everyone is on time.')
    ], [['ein Unglück ist geschehen', 'случилось несчастье', 'an accident has happened'], ['das geschieht ihm recht', 'так ему и надо', 'it serves him right'], ['es muss etwas geschehen', 'надо что-то делать', 'something must be done']]),
    V('w11-gratulieren', 'gratulieren', ['gratuliert', 'gratulierte', 'hat gratuliert'], 'B1', 'поздравлять (+ Dat., zu + Dat.)', 'to congratulate', [
      ex('Alle haben ihr zur bestandenen Prüfung [[gratuliert]].', 'Все поздравили её со сданным экзаменом.', 'Everyone congratulated her on passing the exam.'),
      ex('Darf man dir schon [[gratulieren]]?', 'Тебя уже можно поздравить?', 'Can we congratulate you yet?')
    ], [['zum Geburtstag gratulieren', 'поздравить с днём рождения', 'to wish a happy birthday'], ['herzlich gratulieren', 'сердечно поздравить', 'to congratulate warmly'], ['dem Gewinner gratulieren', 'поздравить победителя', 'to congratulate the winner']]),
    V('w11-hassen', 'hassen', ['hasst', 'hasste', 'hat gehasst'], 'B1', 'ненавидеть', 'to hate', [
      ex('Ich [[hasse]] es, wenn jemand beim Essen telefoniert.', 'Ненавижу, когда за едой говорят по телефону.', 'I hate it when people are on the phone while they’re eating.'),
      ex('Früher hat er Spinat [[gehasst]], heute baut er ihn an.', 'Раньше он ненавидел шпинат, а теперь его выращивает.', 'He used to hate spinach; now he grows it.')
    ], [['den Montag hassen', 'ненавидеть понедельники', 'to hate Mondays'], ['jemanden hassen', 'ненавидеть кого-либо', 'to hate somebody'], ['es hassen zu warten', 'ненавидеть ждать', 'to hate waiting']]),
    V('w11-installieren', 'installieren', ['installiert', 'installierte', 'hat installiert'], 'B1', 'установить', 'to install', [
      ex('Das Update hat sich nachts von selbst [[installiert]].', 'Обновление ночью установилось само.', 'The update installed itself overnight.'),
      ex('Der Elektriker [[installiert]] morgen den Herd.', 'Электрик завтра подключит плиту.', 'The electrician is installing the cooker tomorrow.')
    ], [['ein Programm installieren', 'установить программу', 'to install a program'], ['eine Heizung installieren', 'установить отопление', 'to install heating'], ['eine App installieren', 'установить приложение', 'to install an app']]),
    V('w11-klingen', 'klingen', ['klingt', 'klang', 'hat geklungen'], 'B1', 'звучать', 'to sound', [
      ex('Das [[klingt]] zu gut, um wahr zu sein.', 'Звучит слишком хорошо, чтобы быть правдой.', 'That sounds too good to be true.'),
      ex('Am Telefon [[klang]] ihre Stimme müde.', 'По телефону её голос звучал устало.', 'Her voice sounded tired on the phone.')
    ], [['gut klingen', 'хорошо звучать', 'to sound good'], ['das klingt nach Arbeit', 'похоже, придётся поработать', 'that sounds like work'], ['fremd klingen', 'звучать непривычно', 'to sound foreign']]),
    V('w11-kontrollieren', 'kontrollieren', ['kontrolliert', 'kontrollierte', 'hat kontrolliert'], 'B1', 'проверять, контролировать', 'to check, to control', [
      ex('Hat schon jemand die Fahrkarten [[kontrolliert]]?', 'Билеты уже проверяли?', 'Has anyone checked the tickets yet?'),
      ex('Sie [[kontrolliert]] dreimal, ob der Herd aus ist.', 'Она трижды проверяет, выключена ли плита.', 'She checks three times that the cooker is off.')
    ], [['die Ausweise kontrollieren', 'проверить документы', 'to check IDs'], ['regelmäßig kontrollieren', 'регулярно проверять', 'to check regularly'], ['die Rechnung kontrollieren', 'проверить счёт', 'to check the bill']]),
    V('w11-kopieren', 'kopieren', ['kopiert', 'kopierte', 'hat kopiert'], 'B1', 'копировать', 'to copy', [
      ex('Bitte [[kopieren]] Sie die Seiten drei bis fünf.', 'Пожалуйста, скопируйте страницы с третьей по пятую.', 'Please copy pages three to five.'),
      ex('Ich habe die Fotos auf den Laptop [[kopiert]].', 'Я скопировал фотографии на ноутбук.', 'I’ve copied the photos onto the laptop.')
    ], [['einen Ausweis kopieren', 'сделать копию удостоверения', 'to copy an ID'], ['eine Datei kopieren', 'скопировать файл', 'to copy a file'], ['den Stil kopieren', 'копировать стиль', 'to copy the style']]),
    V('w11-laecheln', 'lächeln', ['lächelt', 'lächelte', 'hat gelächelt'], 'B1', 'улыбаться', 'to smile', [
      ex('Bitte alle [[lächeln]], auch der Hund!', 'Все улыбаемся, и собака тоже!', 'Everybody smile, please, the dog too!'),
      ex('Sie hat nur [[gelächelt]] und nichts gesagt.', 'Она лишь улыбнулась и ничего не сказала.', 'She just smiled and said nothing.')
    ], [['freundlich lächeln', 'приветливо улыбаться', 'to give a friendly smile'], ['müde lächeln', 'устало улыбаться', 'to smile wearily'], ['in die Kamera lächeln', 'улыбаться в камеру', 'to smile at the camera']]),
    V('w11-markieren', 'markieren', ['markiert', 'markierte', 'hat markiert'], 'B1', 'отметить, выделить', 'to mark, to highlight', [
      ex('[[Markieren]] Sie die wichtigsten Wörter im Text.', 'Выделите самые важные слова в тексте.', 'Highlight the most important words in the text.'),
      ex('Der Weg ist mit gelben Punkten [[markiert]].', 'Маршрут отмечен жёлтыми точками.', 'The path is marked with yellow dots.')
    ], [['eine Stelle im Text markieren', 'выделить место в тексте', 'to highlight a passage'], ['mit einem Kreuz markieren', 'отметить крестиком', 'to mark with a cross'], ['den Weg markieren', 'разметить маршрут', 'to mark the path']]),
    V('w11-notieren', 'notieren', ['notiert', 'notierte', 'hat notiert'], 'B1', 'записать', 'to note down', [
      ex('Ich habe mir die Nummer auf der Hand [[notiert]] und dann das Geschirr gespült.', 'Я записал номер на руке, а потом мыл посуду.', 'I wrote the number on my hand and then did the washing-up.'),
      ex('[[Notieren]] Sie bitte, wann Sie angefangen haben.', 'Запишите, пожалуйста, когда вы начали.', 'Please note down when you started.')
    ], [['einen Termin notieren', 'записать встречу', 'to note down an appointment'], ['sich etwas notieren', 'записать себе что-либо', 'to make a note of something'], ['die Adresse notieren', 'записать адрес', 'to note down the address']]),
    V('w11-pflanzen', 'pflanzen', ['pflanzt', 'pflanzte', 'hat gepflanzt'], 'B1', 'сажать (растения)', 'to plant', [
      ex('Zur Geburt des Kindes haben sie einen Apfelbaum [[gepflanzt]].', 'В честь рождения ребёнка они посадили яблоню.', 'They planted an apple tree when the child was born.'),
      ex('Im Oktober [[pflanzt]] man Tulpen.', 'Тюльпаны сажают в октябре.', 'You plant tulips in October.')
    ], [['einen Baum pflanzen', 'посадить дерево', 'to plant a tree'], ['Gemüse pflanzen', 'сажать овощи', 'to plant vegetables'], ['in die Erde pflanzen', 'посадить в землю', 'to plant in the ground']]),
    V('w11-realisieren', 'realisieren', ['realisiert', 'realisierte', 'hat realisiert'], 'B1', 'осуществить; осознать', 'to carry out; to realise', [
      ex('Für die Idee gab es Applaus, [[realisiert]] wurde sie nie.', 'Идее аплодировали, но её так и не осуществили.', 'The idea was applauded but never carried out.'),
      ex('Erst im Zug habe ich [[realisiert]], dass Sonntag war.', 'Только в поезде я осознал, что сегодня воскресенье.', 'Only on the train did I realise it was Sunday.')
    ], [['einen Plan realisieren', 'осуществить план', 'to carry out a plan'], ['ein Projekt realisieren', 'реализовать проект', 'to carry out a project'], ['einen Traum realisieren', 'осуществить мечту', 'to make a dream come true']]),
    V('w11-schreien', 'schreien', ['schreit', 'schrie', 'hat geschrien'], 'B1', 'кричать', 'to shout, to scream', [
      ex('Du musst nicht so [[schreien]], ich stehe neben dir.', 'Не надо так кричать, я стою рядом.', 'There’s no need to shout, I’m standing next to you.'),
      ex('Das Baby hat die halbe Nacht [[geschrien]].', 'Малыш кричал полночи.', 'The baby screamed half the night.')
    ], [['laut schreien', 'громко кричать', 'to shout loudly'], ['um Hilfe schreien', 'звать на помощь', 'to scream for help'], ['vor Schmerz schreien', 'кричать от боли', 'to scream with pain']]),
    V('w11-senden', 'senden', ['sendet', 'sandte (sendete)', 'hat gesandt (gesendet)'], 'B1', 'отправлять; передавать (по ТВ, радио)', 'to send; to broadcast', [
      ex('Bitte [[senden]] Sie uns die Unterlagen bis Freitag.', 'Пожалуйста, пришлите нам документы до пятницы.', 'Please send us the documents by Friday.'),
      ex('Der Sender hat das Interview gestern [[gesendet]].', 'Канал показал интервью вчера.', 'The channel broadcast the interview yesterday.')
    ], [['eine Nachricht senden', 'отправить сообщение', 'to send a message'], ['per Post senden', 'отправить по почте', 'to send by post'], ['live senden', 'передавать в прямом эфире', 'to broadcast live']]),
    V('w11-siegen', 'siegen', ['siegt', 'siegte', 'hat gesiegt'], 'B1', 'победить', 'to win', [
      ex('Am Ende hat die Neugier [[gesiegt]], und sie öffnete das Paket.', 'В конце концов победило любопытство, и она открыла посылку.', 'In the end curiosity won and she opened the parcel.'),
      ex('Unsere Mannschaft [[siegte]] mit drei zu null.', 'Наша команда победила со счётом три — ноль.', 'Our team won three nil.')
    ], [['im Finale siegen', 'победить в финале', 'to win in the final'], ['knapp siegen', 'победить с небольшим перевесом', 'to win narrowly'], ['gegen den Meister siegen', 'победить чемпиона', 'to beat the champion']]),
    V('w11-stoppen', 'stoppen', ['stoppt', 'stoppte', 'hat gestoppt'], 'B1', 'остановить(ся)', 'to stop', [
      ex('Die Polizei hat einen Traktor auf der Autobahn [[gestoppt]].', 'Полиция остановила на автобане трактор.', 'The police stopped a tractor on the motorway.'),
      ex('Der Bus [[stoppt]] hier nur, wenn man winkt.', 'Автобус останавливается здесь, только если помахать.', 'The bus only stops here if you wave.')
    ], [['die Maschine stoppen', 'остановить машину (станок)', 'to stop the machine'], ['die Zeit stoppen', 'засечь время', 'to time something'], ['das Projekt stoppen', 'остановить проект', 'to stop the project']]),
    V('w11-tauschen', 'tauschen', ['tauscht', 'tauschte', 'hat getauscht'], 'B1', 'обменять(ся), меняться', 'to swap, to exchange', [
      ex('Wollen wir die Plätze [[tauschen]]? Dann sehen Sie besser.', 'Давайте поменяемся местами? Вам будет лучше видно.', 'Shall we swap seats? You’ll see better then.'),
      ex('Sie hat ihr Auto gegen ein Lastenrad [[getauscht]].', 'Она обменяла машину на грузовой велосипед.', 'She swapped her car for a cargo bike.')
    ], [['die Plätze tauschen', 'поменяться местами', 'to swap seats'], ['Geld tauschen', 'обменять деньги', 'to change money'], ['die Schicht tauschen', 'поменяться сменами', 'to swap shifts']]),
    V('w11-transportieren', 'transportieren', ['transportiert', 'transportierte', 'hat transportiert'], 'B1', 'перевозить, транспортировать', 'to transport', [
      ex('Wie willst du ein Klavier in einem Kleinwagen [[transportieren]]?', 'Как ты собираешься везти пианино в малолитражке?', 'How are you going to transport a piano in a small car?'),
      ex('Früher wurden die Waren auf dem Fluss [[transportiert]].', 'Раньше товары перевозили по реке.', 'Goods used to be transported on the river.')
    ], [['Waren transportieren', 'перевозить товары', 'to transport goods'], ['mit dem Lkw transportieren', 'перевозить на грузовике', 'to transport by lorry'], ['Möbel transportieren', 'перевозить мебель', 'to transport furniture']]),
    V('w11-traeumen', 'träumen', ['träumt', 'träumte', 'hat geträumt'], 'B1', 'видеть сны; мечтать (von + Dat.)', 'to dream', [
      ex('Ich habe [[geträumt]], dass ich die Prüfung im Schlafanzug schreibe.', 'Мне снилось, что я пишу экзамен в пижаме.', 'I dreamt that I was sitting the exam in my pyjamas.'),
      ex('Er [[träumt]] von einem Haus ohne Nachbarn.', 'Он мечтает о доме без соседей.', 'He dreams of a house without neighbours.')
    ], [['schlecht träumen', 'видеть плохие сны', 'to have bad dreams'], ['von einer Reise träumen', 'мечтать о путешествии', 'to dream of a trip'], ['mit offenen Augen träumen', 'грезить наяву', 'to daydream']]),
    V('w11-ueberfahren', 'überfahren', ['überfährt', 'überfuhr', 'hat überfahren'], 'B1', 'переехать, сбить (машиной); проехать (на красный, знак)', 'to run over; to go through (a red light, a sign)', [
      ex('Pass auf, du hättest fast den Igel [[überfahren]]!', 'Осторожно, ты чуть не переехал ежа!', 'Watch out, you almost ran over the hedgehog!'),
      ex('Bei der Fahrprüfung hat er eine rote Ampel [[überfahren]].', 'На экзамене по вождению он проехал на красный.', 'He went through a red light in his driving test.')
    ], [['ein Tier überfahren', 'переехать животное', 'to run over an animal'], ['ein Stoppschild überfahren', 'проехать знак «Стоп»', 'to drive through a stop sign'], ['fast überfahren werden', 'чуть не попасть под машину', 'to nearly get run over']]),
    V('w11-sich-verabreden', 'sich verabreden', ['verabredet sich', 'verabredete sich', 'hat sich verabredet'], 'B1', 'договориться о встрече (mit + Dat.)', 'to arrange to meet', [
      ex('Wir haben uns für acht Uhr vor dem Kino [[verabredet]].', 'Мы договорились встретиться в восемь у кинотеатра.', 'We’ve arranged to meet outside the cinema at eight.'),
      ex('Heute Abend kann ich nicht, ich bin schon [[verabredet]].', 'Сегодня вечером не могу, у меня уже встреча.', 'I can’t tonight, I’m already meeting someone.')
    ], [['sich mit Freunden verabreden', 'договориться с друзьями', 'to arrange to meet friends'], ['verabredet sein', 'иметь договорённость о встрече', 'to have arranged to meet someone'], ['sich zum Essen verabreden', 'договориться вместе поесть', 'to arrange to have a meal together']]),
    V('w11-verpacken', 'verpacken', ['verpackt', 'verpackte', 'hat verpackt'], 'B1', 'упаковать', 'to pack, to wrap up', [
      ex('Die Gläser waren in drei Schichten Papier [[verpackt]].', 'Бокалы были упакованы в три слоя бумаги.', 'The glasses were wrapped in three layers of paper.'),
      ex('Im Lager [[verpacken]] sie tausend Pakete am Tag.', 'На складе упаковывают тысячу посылок в день.', 'They pack a thousand parcels a day in the warehouse.')
    ], [['gut verpackt', 'хорошо упакованный', 'well packed'], ['in Kartons verpacken', 'упаковать в коробки', 'to pack in boxes'], ['einzeln verpacken', 'упаковать по отдельности', 'to wrap individually']]),
    V('w11-versaeumen', 'versäumen', ['versäumt', 'versäumte', 'hat versäumt'], 'B1', 'пропустить, упустить', 'to miss', [
      ex('Du hast nichts [[versäumt]], der Film war schrecklich.', 'Ты ничего не пропустила, фильм был ужасный.', 'You didn’t miss anything, the film was awful.'),
      ex('Wer die Frist [[versäumt]], muss eine Gebühr zahlen.', 'Кто пропустит срок, платит сбор.', 'Anyone who misses the deadline has to pay a fee.')
    ], [['den Zug versäumen', 'опоздать на поезд', 'to miss the train'], ['eine Frist versäumen', 'пропустить срок', 'to miss a deadline'], ['eine Gelegenheit versäumen', 'упустить возможность', 'to miss an opportunity']]),
    V('w11-vorbereiten', 'vorbereiten', ['bereitet vor', 'bereitete vor', 'hat vorbereitet'], 'B1', 'подготовить; sich v.: готовиться (auf + Akk.)', 'to prepare', [
      ex('Auf diese Frage war ich nicht [[vorbereitet]].', 'К этому вопросу я не был готов.', 'I wasn’t prepared for that question.'),
      ex('Sie [[bereitet]] sich seit Wochen auf das Gespräch [[vor]].', 'Она уже несколько недель готовится к разговору.', 'She’s been preparing for the conversation for weeks.')
    ], [['sich auf eine Prüfung vorbereiten', 'готовиться к экзамену', 'to prepare for an exam'], ['das Essen vorbereiten', 'готовить еду заранее', 'to prepare the meal'], ['gut vorbereitet sein', 'быть хорошо подготовленным', 'to be well prepared']]),
    V('w11-winken', 'winken', ['winkt', 'winkte', 'hat gewinkt'], 'B1', 'махать (рукой)', 'to wave', [
      ex('Ein fremder Mann [[winkte]] mir, also winkte ich zurück.', 'Незнакомец помахал мне, и я помахал в ответ.', 'A stranger waved at me, so I waved back.'),
      ex('Zum Abschied haben alle aus dem Fenster [[gewinkt]].', 'На прощание все махали из окна.', 'Everyone waved goodbye from the window.')
    ], [['mit der Hand winken', 'махать рукой', 'to wave one’s hand'], ['zum Abschied winken', 'махать на прощание', 'to wave goodbye'], ['einem Taxi winken', 'остановить такси взмахом руки', 'to hail a taxi']]),
    V('w11-wuenschen', 'wünschen', ['wünscht', 'wünschte', 'hat gewünscht'], 'B1', 'желать', 'to wish; to want', [
      ex('Ich [[wünsche]] Ihnen einen schönen Feierabend.', 'Желаю вам хорошего вечера.', 'Have a nice evening.'),
      ex('Was hast du dir zum Geburtstag [[gewünscht]]?', 'Что ты попросила на день рождения?', 'What did you ask for for your birthday?')
    ], [['viel Glück wünschen', 'пожелать удачи', 'to wish good luck'], ['sich ein Fahrrad wünschen', 'хотеть велосипед (в подарок)', 'to want a bike as a present'], ['gute Besserung wünschen', 'пожелать скорейшего выздоровления', 'to wish a speedy recovery']])
  ] });
})();
