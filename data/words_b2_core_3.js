/* German high-frequency words for B2–C1 that had no card yet: adjectives, adverbs, linking words. Every card has two examples and three collocations.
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
  function W(id, pos, t, level, ru, en, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, en, examples, colloc); }
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'b2_core_describe', name: 'Describing People & Things', level: 'b2', desc: 'What somebody or something is like: ausführlich, raffiniert, umständlich, zurückhaltend, verlässlich.', scenario: { ru: 'я описываю нового коллегу и свою новую работу. Ты просишь описать подробнее.', en: 'I describe a new colleague and my new job. You ask me to describe them in more detail.' } });
  GT.register({ tab: 'words', topic: 'b2_core_describe', items: [
    W('w9-abwechslungsreich', 'adj', 'abwechslungsreich', 'B2', 'разнообразный', 'varied', [
      ex('Der Job ist stressig, aber [[abwechslungsreich]].', 'Работа нервная, но разнообразная.', 'The job is stressful, but there’s plenty of variety.'),
      ex('Eine [[abwechslungsreiche]] Ernährung ist besser als jede Diät.', 'Разнообразное питание лучше любой диеты.', 'A varied diet is better than any slimming plan.')
    ], [['ein abwechslungsreiches Programm', 'разнообразная программа', 'a varied programme'], ['eine abwechslungsreiche Landschaft', 'разнообразный ландшафт', 'a varied landscape'], ['den Unterricht abwechslungsreich gestalten', 'делать уроки разнообразными', 'to make lessons varied']]),
    W('w9-albern', 'adj', 'albern', 'B2', 'глупый, дурацкий', 'silly', [
      ex('Hör auf, so [[albern]] zu lachen!', 'Хватит так глупо смеяться!', 'Stop giggling like that!'),
      ex('Wegen so einer [[albernen]] Kleinigkeit streiten sie seit Tagen.', 'Из-за такого пустяка они ссорятся уже несколько дней.', 'They’ve been arguing for days over something so silly.')
    ], [['ein alberner Witz', 'дурацкая шутка', 'a silly joke'], ['sich albern benehmen', 'дурачиться', 'to act silly'], ['sich albern vorkommen', 'чувствовать себя глупо', 'to feel silly']]),
    W('w9-alltaeglich', 'adj', 'alltäglich', 'B2', 'повседневный, обыденный', 'everyday, ordinary', [
      ex('In den Bergen ist Schnee im Mai etwas ganz [[Alltägliches]].', 'В горах снег в мае — обычное дело.', 'In the mountains snow in May is nothing out of the ordinary.'),
      ex('Sie fotografiert [[alltägliche]] Dinge wie Schuhe und Tassen.', 'Она снимает обыденные вещи вроде обуви и чашек.', 'She photographs everyday things like shoes and cups.')
    ], [['alltägliche Probleme', 'повседневные проблемы', 'everyday problems'], ['eine alltägliche Situation', 'обыденная ситуация', 'an everyday situation'], ['nichts Alltägliches', 'нечто необычное', 'something out of the ordinary']]),
    W('w9-anspruchsvoll', 'adj', 'anspruchsvoll', 'B2', 'требовательный, сложный', 'demanding, challenging', [
      ex('Der Wanderweg ist schön, aber [[anspruchsvoll]].', 'Маршрут красивый, но сложный.', 'The trail is beautiful but challenging.'),
      ex('Unsere Kunden werden immer [[anspruchsvoller]].', 'Наши клиенты становятся всё требовательнее.', 'Our customers are getting more and more demanding.')
    ], [['eine anspruchsvolle Aufgabe', 'сложная задача', 'a challenging task'], ['ein anspruchsvolles Publikum', 'требовательная публика', 'a demanding audience'], ['geistig anspruchsvoll', 'требующий умственных усилий', 'intellectually demanding']]),
    W('w9-aufwendig', 'adj', 'aufwendig', 'B2', 'трудоёмкий, затратный', 'elaborate, time-consuming', [
      ex('Das Rezept klingt lecker, ist mir aber zu [[aufwendig]].', 'Рецепт звучит вкусно, но для меня это слишком хлопотно.', 'The recipe sounds delicious, but it’s too much work for me.'),
      ex('Das Schloss wurde [[aufwendig]] restauriert.', 'Замок отреставрировали, не жалея сил и средств.', 'The castle was elaborately restored.')
    ], [['eine aufwendige Reparatur', 'дорогостоящий ремонт', 'a costly repair'], ['aufwendig gestaltet', 'богато оформленный', 'elaborately designed'], ['zeitlich aufwendig', 'трудоёмкий', 'time-consuming']]),
    W('w9-ausfuehrlich', 'adj', 'ausführlich', 'B2', 'подробный', 'detailed', [
      ex('In ihrer Mail beschreibt sie [[ausführlich]], was passiert ist.', 'В письме она подробно описывает, что произошло.', 'In her email she describes in detail what happened.'),
      ex('Für ein [[ausführliches]] Gespräch fehlt mir heute die Zeit.', 'На подробный разговор у меня сегодня нет времени.', 'I don’t have time for a long talk today.')
    ], [['ausführlich berichten', 'подробно рассказывать', 'to report in detail'], ['eine ausführliche Beschreibung', 'подробное описание', 'a detailed description'], ['etwas ausführlich besprechen', 'подробно обсудить', 'to discuss something at length']]),
    W('w9-aussergewoehnlich', 'adj', 'außergewöhnlich', 'B2', 'необыкновенный, исключительный', 'exceptional, unusual', [
      ex('Für März ist es [[außergewöhnlich]] warm.', 'Для марта необыкновенно тепло.', 'It’s exceptionally warm for March.'),
      ex('Sie hat eine [[außergewöhnliche]] Stimme.', 'У неё необыкновенный голос.', 'She has an exceptional voice.')
    ], [['eine außergewöhnliche Leistung', 'выдающееся достижение', 'an exceptional achievement'], ['nichts Außergewöhnliches', 'ничего особенного', 'nothing out of the ordinary'], ['ein außergewöhnlicher Mensch', 'необыкновенный человек', 'an extraordinary person']]),
    W('w9-bedenklich', 'adj', 'bedenklich', 'C1', 'вызывающий опасения, сомнительный', 'worrying, questionable', [
      ex('Sein Zustand ist laut den Ärzten [[bedenklich]].', 'По словам врачей, его состояние вызывает опасения.', 'According to the doctors his condition is giving cause for concern.'),
      ex('Die Pilze sahen etwas [[bedenklich]] aus.', 'Грибы выглядели несколько подозрительно.', 'The mushrooms looked a bit dubious.')
    ], [['eine bedenkliche Entwicklung', 'тревожная тенденция', 'a worrying development'], ['gesundheitlich bedenklich', 'вредный для здоровья', 'harmful to health'], ['moralisch bedenklich', 'сомнительный с точки зрения морали', 'morally questionable']]),
    W('w9-beeindruckend', 'adj', 'beeindruckend', 'B2', 'впечатляющий', 'impressive', [
      ex('Die Aussicht vom Turm ist wirklich [[beeindruckend]].', 'Вид с башни действительно впечатляет.', 'The view from the tower is really impressive.'),
      ex('Er spricht [[beeindruckend]] gut Deutsch.', 'Он впечатляюще хорошо говорит по-немецки.', 'His German is impressively good.')
    ], [['eine beeindruckende Leistung', 'впечатляющий результат', 'an impressive achievement'], ['tief beeindruckend', 'глубоко впечатляющий', 'deeply impressive'], ['beeindruckende Zahlen', 'впечатляющие цифры', 'impressive figures']]),
    W('w9-begabt', 'adj', 'begabt', 'B2', 'одарённый, способный', 'gifted, talented', [
      ex('Ihre Tochter ist musikalisch sehr [[begabt]].', 'Ваша дочь очень музыкальна.', 'Your daughter is musically very gifted.'),
      ex('Für [[begabte]] Schüler gibt es einen eigenen Mathekurs.', 'Для одарённых учеников есть отдельный курс математики.', 'There’s a special maths class for gifted pupils.')
    ], [['künstlerisch begabt', 'художественно одарённый', 'artistically gifted'], ['hoch begabt', 'очень одарённый', 'highly gifted'], ['handwerklich begabt', 'мастер на все руки', 'good with one’s hands']]),
    W('w9-behutsam', 'adj', 'behutsam', 'C1', 'осторожный, бережный', 'gentle, careful', [
      ex('Sie weckte das Kind [[behutsam]].', 'Она бережно разбудила ребёнка.', 'She gently woke the child.'),
      ex('Mit dem Thema muss man [[behutsam]] umgehen.', 'С этой темой нужно обращаться деликатно.', 'This subject has to be handled with care.')
    ], [['behutsam vorgehen', 'действовать осторожно', 'to proceed carefully'], ['ein behutsamer Umgang', 'бережное обращение', 'careful handling'], ['behutsam anfassen', 'осторожно прикасаться', 'to touch gently']]),
    W('w9-bequem', 'adj', 'bequem', 'B1', 'удобный; ленивый', 'comfortable; lazy', [
      ex('Auf dem Sofa schläft man erstaunlich [[bequem]].', 'На этом диване на удивление удобно спать.', 'The sofa is surprisingly comfortable to sleep on.'),
      ex('Er ist zu [[bequem]], um selbst einzukaufen.', 'Он слишком ленив, чтобы самому ходить за покупками.', 'He’s too lazy to do his own shopping.')
    ], [['bequeme Schuhe', 'удобная обувь', 'comfortable shoes'], ['es sich bequem machen', 'устроиться поудобнее', 'to make oneself comfortable'], ['bequem zu erreichen', 'легкодоступный', 'easy to reach']]),
    W('w9-bestaendig', 'adj', 'beständig', 'C1', 'постоянный, устойчивый', 'constant, settled', [
      ex('Das Wetter bleibt bis Sonntag [[beständig]].', 'До воскресенья погода останется устойчивой.', 'The weather will stay settled until Sunday.'),
      ex('Sie lebt in der [[beständigen]] Angst, etwas zu vergessen.', 'Она живёт в постоянном страхе что-то забыть.', 'She lives in constant fear of forgetting something.')
    ], [['beständiges Wetter', 'устойчивая погода', 'settled weather'], ['beständig wachsen', 'постоянно расти', 'to grow steadily'], ['gegen Hitze beständig', 'устойчивый к жаре', 'resistant to heat']]),
    W('w9-brauchbar', 'adj', 'brauchbar', 'B2', 'пригодный, годный', 'usable, useful', [
      ex('Unter den alten Möbeln war kaum etwas [[Brauchbares]].', 'Среди старой мебели не было почти ничего годного.', 'There was hardly anything usable among the old furniture.'),
      ex('Endlich macht jemand einen [[brauchbaren]] Vorschlag!', 'Наконец-то дельное предложение!', 'At last somebody’s made a useful suggestion!')
    ], [['ein brauchbares Ergebnis', 'приемлемый результат', 'a usable result'], ['brauchbare Informationen', 'полезная информация', 'useful information'], ['nicht mehr brauchbar', 'уже непригодный', 'no longer usable']]),
    W('w9-dicht', 'adj', 'dicht', 'B1', 'густой, плотный; герметичный', 'thick, dense; tight', [
      ex('Auf der Autobahn war [[dichter]] Nebel.', 'На автобане был густой туман.', 'There was thick fog on the motorway.'),
      ex('Das Fenster ist nicht mehr [[dicht]], es zieht.', 'Окно уже неплотно закрывается, сквозит.', 'The window doesn’t seal properly any more, there’s a draught.')
    ], [['dichter Verkehr', 'плотное движение', 'heavy traffic'], ['dicht besiedelt', 'густонаселённый', 'densely populated'], ['dicht nebeneinander', 'вплотную друг к другу', 'close together']]),
    W('w9-eigenartig', 'adj', 'eigenartig', 'B2', 'странный, своеобразный', 'strange, peculiar', [
      ex('Hier riecht es irgendwie [[eigenartig]].', 'Здесь как-то странно пахнет.', 'There’s a strange smell in here.'),
      ex('Er hatte ein [[eigenartiges]] Gefühl, als er das Haus betrat.', 'У него возникло странное чувство, когда он вошёл в дом.', 'He had a peculiar feeling when he entered the house.')
    ], [['ein eigenartiges Verhalten', 'странное поведение', 'strange behaviour'], ['eigenartig schmecken', 'иметь странный вкус', 'to taste odd'], ['ein eigenartiger Mensch', 'своеобразный человек', 'a peculiar person']]),
    W('w9-eigenstaendig', 'adj', 'eigenständig', 'C1', 'самостоятельный', 'independent', [
      ex('Nach der Einarbeitung arbeiten Sie völlig [[eigenständig]].', 'После ввода в курс дела вы работаете полностью самостоятельно.', 'After the training period you’ll work entirely independently.'),
      ex('Schweizerdeutsch klingt für viele wie eine [[eigenständige]] Sprache.', 'Многим швейцарский немецкий кажется самостоятельным языком.', 'To many people Swiss German sounds like a language of its own.')
    ], [['eigenständig arbeiten', 'работать самостоятельно', 'to work independently'], ['eigenständig denken', 'мыслить самостоятельно', 'to think for oneself'], ['eine eigenständige Entscheidung', 'самостоятельное решение', 'an independent decision']]),
    W('w9-einfallsreich', 'adj', 'einfallsreich', 'C1', 'изобретательный', 'inventive, imaginative', [
      ex('Kinder sind beim Ausredenerfinden sehr [[einfallsreich]].', 'Дети очень изобретательны, когда придумывают отговорки.', 'Children are very inventive when it comes to excuses.'),
      ex('Das Schaufenster ist jedes Jahr [[einfallsreich]] dekoriert.', 'Витрину каждый год оформляют с выдумкой.', 'The shop window is imaginatively decorated every year.')
    ], [['eine einfallsreiche Lösung', 'остроумное решение', 'an inventive solution'], ['ein einfallsreicher Koch', 'изобретательный повар', 'an imaginative cook'], ['wenig einfallsreich', 'без выдумки', 'not very imaginative']]),
    W('w9-einheitlich', 'adj', 'einheitlich', 'B1', 'единый, единообразный', 'uniform, consistent', [
      ex('Für die Prüfung gelten [[einheitliche]] Regeln.', 'Для экзамена действуют единые правила.', 'The same rules apply to everyone taking the exam.'),
      ex('Die Ferien sind in Deutschland nicht [[einheitlich]] geregelt.', 'В Германии нет единых сроков каникул.', 'School holidays aren’t the same across Germany.')
    ], [['einheitliche Preise', 'единые цены', 'standard prices'], ['einheitlich gekleidet', 'одинаково одетые', 'dressed alike'], ['ein einheitliches Bild', 'единая картина', 'a consistent picture']]),
    W('w9-einmalig', 'adj', 'einmalig', 'B2', 'единственный в своём роде; разовый', 'unique; one-off', [
      ex('Das Angebot ist [[einmalig]], greif zu!', 'Предложение уникальное, хватай!', 'It’s a unique offer, grab it!'),
      ex('Es fällt nur eine [[einmalige]] Gebühr an.', 'Взимается только разовый сбор.', 'There’s only a one-off fee.')
    ], [['eine einmalige Gelegenheit', 'уникальный случай', 'a unique opportunity'], ['eine einmalige Zahlung', 'разовый платёж', 'a one-off payment'], ['einmalig schön', 'неповторимо красивый', 'uniquely beautiful']]),
    W('w9-einseitig', 'adj', 'einseitig', 'B2', 'односторонний', 'one-sided', [
      ex('Der Bericht ist leider sehr [[einseitig]].', 'К сожалению, репортаж очень односторонний.', 'Unfortunately the report is very one-sided.'),
      ex('Wer sich [[einseitig]] ernährt, wird leichter krank.', 'Кто питается однообразно, тот чаще болеет.', 'If your diet isn’t varied enough, you fall ill more easily.')
    ], [['eine einseitige Darstellung', 'одностороннее изложение', 'a one-sided account'], ['einseitige Liebe', 'безответная любовь', 'unrequited love'], ['einseitig bedruckt', 'с печатью на одной стороне', 'printed on one side']]),
    W('w9-erschreckend', 'adj', 'erschreckend', 'B2', 'пугающий, ужасающий', 'alarming, frightening', [
      ex('Die Zahl der Unfälle ist [[erschreckend]] hoch.', 'Число аварий пугающе велико.', 'The number of accidents is alarmingly high.'),
      ex('Es ist [[erschreckend]], wie wenig er darüber weiß.', 'Просто ужас, как мало он об этом знает.', 'It’s frightening how little he knows about it.')
    ], [['erschreckend wenig', 'пугающе мало', 'alarmingly little'], ['ein erschreckendes Ergebnis', 'пугающий результат', 'an alarming result'], ['erschreckend ähnlich', 'до жути похожий', 'frighteningly similar']]),
    W('w9-ernsthaft', 'adj', 'ernsthaft', 'B1', 'серьёзный', 'serious', [
      ex('Denkst du [[ernsthaft]] über eine Kündigung nach?', 'Ты всерьёз думаешь об увольнении?', 'Are you seriously thinking of handing in your notice?'),
      ex('Zum Glück gab es keine [[ernsthaften]] Verletzungen.', 'К счастью, серьёзных травм не было.', 'Fortunately there were no serious injuries.')
    ], [['ernsthafte Zweifel', 'серьёзные сомнения', 'serious doubts'], ['ernsthaft krank', 'серьёзно больной', 'seriously ill'], ['ein ernsthaftes Gespräch', 'серьёзный разговор', 'a serious conversation']]),
    W('w9-faszinierend', 'adj', 'faszinierend', 'B2', 'захватывающий, увлекательный', 'fascinating', [
      ex('Ich finde es [[faszinierend]], wie Bienen miteinander sprechen.', 'Поразительно, как общаются пчёлы.', 'I find it fascinating how bees communicate.'),
      ex('Der Kontinent hat eine [[faszinierende]] Tierwelt.', 'На этом континенте удивительный животный мир.', 'The continent has fascinating wildlife.')
    ], [['ein faszinierendes Thema', 'увлекательная тема', 'a fascinating topic'], ['eine faszinierende Persönlichkeit', 'яркая личность', 'a fascinating personality'], ['faszinierend einfach', 'поразительно простой', 'fascinatingly simple']]),
    W('w9-flexibel', 'adj', 'flexibel', 'B1', 'гибкий', 'flexible', [
      ex('Bei den Arbeitszeiten sind wir sehr [[flexibel]].', 'С рабочим временем у нас всё очень гибко.', 'We’re very flexible about working hours.'),
      ex('Man braucht einen [[flexiblen]] Plan, falls es regnet.', 'Нужен гибкий план на случай дождя.', 'You need a flexible plan in case it rains.')
    ], [['flexible Arbeitszeiten', 'гибкий график', 'flexible working hours'], ['flexibel reagieren', 'гибко реагировать', 'to respond flexibly'], ['flexibel einsetzbar', 'универсальный в применении', 'versatile']]),
    W('w9-fremd', 'adj', 'fremd', 'B1', 'чужой, незнакомый', 'strange, foreign; someone else’s', [
      ex('In der neuen Stadt fühlte sie sich anfangs [[fremd]].', 'В новом городе она поначалу чувствовала себя чужой.', 'At first she felt like a stranger in the new city.'),
      ex('Man öffnet keine [[fremde]] Post!', 'Чужие письма не открывают!', 'You don’t open other people’s post!')
    ], [['eine fremde Sprache', 'чужой язык', 'a foreign language'], ['sich fremd fühlen', 'чувствовать себя чужим', 'to feel like a stranger'], ['ein fremdes Auto', 'чужая машина', 'someone else’s car']]),
    W('w9-geheimnisvoll', 'adj', 'geheimnisvoll', 'B2', 'таинственный', 'mysterious', [
      ex('Sie lächelte [[geheimnisvoll]] und schwieg.', 'Она таинственно улыбнулась и промолчала.', 'She smiled mysteriously and said nothing.'),
      ex('Um das alte Haus ranken sich [[geheimnisvolle]] Geschichten.', 'О старом доме ходят таинственные истории.', 'There are mysterious stories about the old house.')
    ], [['ein geheimnisvoller Fremder', 'таинственный незнакомец', 'a mysterious stranger'], ['geheimnisvoll tun', 'напускать таинственность', 'to be secretive'], ['ein geheimnisvoller Ort', 'таинственное место', 'a mysterious place']]),
    W('w9-gewaltig', 'adj', 'gewaltig', 'B2', 'огромный, мощный', 'enormous, huge', [
      ex('Der Sturm hat [[gewaltige]] Schäden angerichtet.', 'Буря нанесла огромный ущерб.', 'The storm caused enormous damage.'),
      ex('Da irrst du dich aber [[gewaltig]]!', 'Тут ты сильно ошибаешься!', 'You’re hugely mistaken there!')
    ], [['ein gewaltiger Unterschied', 'огромная разница', 'a huge difference'], ['eine gewaltige Menge', 'огромное количество', 'an enormous amount'], ['sich gewaltig ärgern', 'страшно злиться', 'to be extremely annoyed']]),
    W('w9-gewoehnlich', 'adj', 'gewöhnlich', 'B1', 'обычный, заурядный', 'usual, ordinary', [
      ex('Es war ein ganz [[gewöhnlicher]] Dienstag.', 'Был самый обычный вторник.', 'It was a perfectly ordinary Tuesday.'),
      ex('Er kommt [[gewöhnlich]] gegen acht nach Hause.', 'Обычно он приходит домой около восьми.', 'He usually gets home around eight.')
    ], [['wie gewöhnlich', 'как обычно', 'as usual'], ['ein gewöhnlicher Tag', 'обычный день', 'an ordinary day'], ['etwas ganz Gewöhnliches', 'нечто вполне обычное', 'something quite ordinary']]),
    W('w9-grausam', 'adj', 'grausam', 'B2', 'жестокий', 'cruel', [
      ex('Es war [[grausam]], ihr das am Geburtstag zu sagen.', 'Было жестоко говорить ей это в день рождения.', 'It was cruel to tell her that on her birthday.'),
      ex('Im Krieg geschahen [[grausame]] Dinge.', 'На войне происходили жестокие вещи.', 'Cruel things happened during the war.')
    ], [['grausam behandeln', 'жестоко обращаться', 'to treat cruelly'], ['eine grausame Strafe', 'жестокое наказание', 'a cruel punishment'], ['die grausame Wahrheit', 'жестокая правда', 'the cruel truth']]),
    W('w9-grossartig', 'adj', 'großartig', 'B2', 'великолепный, замечательный', 'great, magnificent', [
      ex('Das Konzert gestern war [[großartig]].', 'Вчерашний концерт был великолепен.', 'Yesterday’s concert was great.'),
      ex('Du hast [[großartige]] Arbeit geleistet!', 'Ты проделал замечательную работу!', 'You’ve done a great job!')
    ], [['eine großartige Idee', 'замечательная идея', 'a great idea'], ['sich großartig fühlen', 'чувствовать себя великолепно', 'to feel great'], ['ein großartiger Erfolg', 'блестящий успех', 'a great success']]),
    W('w9-herkoemmlich', 'adj', 'herkömmlich', 'C1', 'традиционный, обычный', 'conventional, traditional', [
      ex('LEDs brauchen viel weniger Strom als [[herkömmliche]] Lampen.', 'Светодиоды потребляют намного меньше электроэнергии, чем обычные лампы.', 'LEDs use far less electricity than conventional bulbs.'),
      ex('Der Käse wird noch auf [[herkömmliche]] Weise hergestellt.', 'Этот сыр всё ещё делают традиционным способом.', 'The cheese is still made in the traditional way.')
    ], [['herkömmliche Methoden', 'традиционные методы', 'conventional methods'], ['im herkömmlichen Sinne', 'в привычном смысле', 'in the conventional sense'], ['herkömmliche Energiequellen', 'традиционные источники энергии', 'conventional energy sources']]),
    W('w9-hilflos', 'adj', 'hilflos', 'B2', 'беспомощный', 'helpless', [
      ex('Ohne Handy bin ich in dieser Stadt völlig [[hilflos]].', 'Без телефона я в этом городе совершенно беспомощен.', 'Without my phone I’m completely lost in this city.'),
      ex('Er sah mich [[hilflos]] an.', 'Он беспомощно посмотрел на меня.', 'He looked at me helplessly.')
    ], [['sich hilflos fühlen', 'чувствовать себя беспомощным', 'to feel helpless'], ['hilflos zusehen', 'беспомощно наблюдать', 'to look on helplessly'], ['ein hilfloser Versuch', 'беспомощная попытка', 'a feeble attempt']]),
    W('w9-hilfreich', 'adj', 'hilfreich', 'B2', 'полезный', 'helpful', [
      ex('Deine Tipps waren sehr [[hilfreich]].', 'Твои советы очень помогли.', 'Your tips were very helpful.'),
      ex('Eine [[hilfreiche]] Verkäuferin suchte die passende Größe.', 'Любезная продавщица нашла нужный размер.', 'A helpful shop assistant looked for the right size.')
    ], [['ein hilfreicher Hinweis', 'полезная подсказка', 'a helpful hint'], ['hilfreich sein', 'быть полезным', 'to be helpful'], ['wenig hilfreich', 'малополезный', 'not very helpful']]),
    W('w9-komplex', 'adj', 'komplex', 'B2', 'сложный, комплексный', 'complex', [
      ex('Das Thema ist zu [[komplex]] für einen kurzen Artikel.', 'Тема слишком сложна для короткой статьи.', 'The subject is too complex for a short article.'),
      ex('Hinter der App steckt ein [[komplexes]] System.', 'За приложением стоит сложная система.', 'There’s a complex system behind the app.')
    ], [['komplexe Zusammenhänge', 'сложные взаимосвязи', 'complex relationships'], ['ein komplexes Problem', 'сложная проблема', 'a complex problem'], ['äußerst komplex', 'крайне сложный', 'extremely complex']]),
    W('w9-kompliziert', 'adj', 'kompliziert', 'B1', 'сложный, запутанный', 'complicated', [
      ex('Die Anleitung ist viel zu [[kompliziert]] geschrieben.', 'Инструкция написана слишком сложно.', 'The instructions are far too complicated.'),
      ex('Warum einfach, wenn es auch [[kompliziert]] geht?', 'Зачем просто, если можно сложно?', 'Why make it simple when you can make it complicated?')
    ], [['eine komplizierte Beziehung', 'запутанные отношения', 'a complicated relationship'], ['unnötig kompliziert', 'неоправданно сложный', 'unnecessarily complicated'], ['ein komplizierter Bruch', 'сложный перелом', 'a complicated fracture']]),
    W('w9-konkret', 'adj', 'konkret', 'B2', 'конкретный', 'specific, concrete', [
      ex('Kannst du ein [[konkretes]] Beispiel nennen?', 'Можешь привести конкретный пример?', 'Can you give a specific example?'),
      ex('Was heißt das jetzt [[konkret]] für uns?', 'Что это конкретно значит для нас?', 'What does that mean for us in concrete terms?')
    ], [['konkrete Pläne', 'конкретные планы', 'concrete plans'], ['konkret werden', 'перейти к конкретике', 'to get down to specifics'], ['ein konkreter Vorschlag', 'конкретное предложение', 'a concrete proposal']]),
    W('w9-kostbar', 'adj', 'kostbar', 'B2', 'драгоценный, ценный', 'precious, valuable', [
      ex('Verschwende nicht meine [[kostbare]] Zeit!', 'Не трать моё драгоценное время!', 'Don’t waste my precious time!'),
      ex('In der Wüste ist Wasser besonders [[kostbar]].', 'В пустыне вода особенно ценна.', 'Water is especially precious in the desert.')
    ], [['kostbarer Schmuck', 'драгоценные украшения', 'valuable jewellery'], ['kostbare Zeit', 'драгоценное время', 'precious time'], ['eine kostbare Erinnerung', 'дорогое воспоминание', 'a precious memory']]),
    W('w9-laestig', 'adj', 'lästig', 'B2', 'надоедливый, обременительный', 'annoying', [
      ex('Die Fliegen sind heute besonders [[lästig]].', 'Мухи сегодня особенно надоедливы.', 'The flies are especially annoying today.'),
      ex('Bügeln ist für mich eine [[lästige]] Pflicht.', 'Глажка для меня — нудная обязанность.', 'Ironing is a tiresome chore for me.')
    ], [['jemandem lästig werden', 'надоедать кому-либо', 'to become a nuisance to someone'], ['eine lästige Angewohnheit', 'неприятная привычка', 'an annoying habit'], ['lästige Werbung', 'назойливая реклама', 'annoying adverts']]),
    W('w9-lebhaft', 'adj', 'lebhaft', 'B2', 'оживлённый, живой', 'lively', [
      ex('Auf dem Markt herrscht [[lebhaftes]] Treiben.', 'На рынке царит оживление.', 'The market is bustling.'),
      ex('An den Tag erinnere ich mich noch [[lebhaft]].', 'Я до сих пор живо помню тот день.', 'I still remember that day vividly.')
    ], [['eine lebhafte Diskussion', 'оживлённая дискуссия', 'a lively discussion'], ['ein lebhaftes Kind', 'подвижный ребёнок', 'a lively child'], ['sich lebhaft erinnern', 'живо помнить', 'to remember vividly']]),
    W('w9-locker', 'adj', 'locker', 'B1', 'непринуждённый; неплотный', 'relaxed, casual; loose', [
      ex('Die Stimmung im Team ist ziemlich [[locker]].', 'Атмосфера в команде довольно непринуждённая.', 'The atmosphere in the team is pretty relaxed.'),
      ex('Eine Schraube am Stuhl ist [[locker]].', 'На стуле разболтался винт.', 'One of the screws on the chair is loose.')
    ], [['eine lockere Atmosphäre', 'непринуждённая атмосфера', 'a relaxed atmosphere'], ['etwas locker sehen', 'относиться к чему-либо спокойно', 'to be relaxed about something'], ['locker sitzen', 'свободно сидеть', 'to fit loosely']]),
    W('w9-maechtig', 'adj', 'mächtig', 'B2', 'могущественный; мощный', 'powerful, mighty', [
      ex('Sie ist die [[mächtigste]] Frau im Konzern.', 'Она самая влиятельная женщина в концерне.', 'She’s the most powerful woman in the group.'),
      ex('Vor dem Haus steht eine [[mächtige]] Eiche.', 'Перед домом стоит могучий дуб.', 'A mighty oak stands in front of the house.')
    ], [['ein mächtiger Gegner', 'могущественный противник', 'a powerful opponent'], ['mächtig stolz sein', 'страшно гордиться', 'to be mighty proud'], ['die Mächtigen der Welt', 'сильные мира сего', 'the powerful of this world']]),
    W('w9-menschlich', 'adj', 'menschlich', 'B2', 'человеческий; человечный', 'human; humane', [
      ex('Irren ist [[menschlich]].', 'Человеку свойственно ошибаться.', 'To err is human.'),
      ex('Trotz des Stresses blieb der Umgang sehr [[menschlich]].', 'Несмотря на стресс, люди обращались друг с другом по-человечески.', 'Despite the stress, people treated each other very decently.')
    ], [['menschliches Versagen', 'человеческая ошибка', 'human error'], ['der menschliche Körper', 'человеческое тело', 'the human body'], ['menschlich enttäuscht', 'разочарованный по-человечески', 'disappointed on a personal level']]),
    W('w9-merkwuerdig', 'adj', 'merkwürdig', 'B1', 'странный', 'strange, odd', [
      ex('[[Merkwürdig]], die Tür war doch abgeschlossen!', 'Странно, дверь ведь была заперта!', 'That’s odd, the door was locked!'),
      ex('Mir ist heute etwas [[Merkwürdiges]] passiert.', 'Со мной сегодня произошло нечто странное.', 'Something strange happened to me today.')
    ], [['ein merkwürdiges Geräusch', 'странный звук', 'a strange noise'], ['sich merkwürdig verhalten', 'странно себя вести', 'to behave oddly'], ['merkwürdig still', 'странно тихо', 'strangely quiet']]),
    W('w9-nachdenklich', 'adj', 'nachdenklich', 'B2', 'задумчивый', 'thoughtful, pensive', [
      ex('Nach dem Film waren alle sehr [[nachdenklich]].', 'После фильма все были очень задумчивы.', 'Everyone was in a thoughtful mood after the film.'),
      ex('„Vielleicht hast du recht“, sagte er [[nachdenklich]].', '«Может, ты и прав», — задумчиво сказал он.', '“Maybe you’re right,” he said thoughtfully.')
    ], [['jemanden nachdenklich machen', 'заставить кого-либо задуматься', 'to give someone pause for thought'], ['ein nachdenklicher Blick', 'задумчивый взгляд', 'a pensive look'], ['nachdenklich nicken', 'задумчиво кивнуть', 'to nod thoughtfully']]),
    W('w9-nachlaessig', 'adj', 'nachlässig', 'C1', 'небрежный, халатный', 'careless, sloppy', [
      ex('Mit Passwörtern gehen viele erstaunlich [[nachlässig]] um.', 'Многие удивительно небрежно обращаются с паролями.', 'Many people are surprisingly careless with their passwords.'),
      ex('Der Bericht war [[nachlässig]] geschrieben und voller Fehler.', 'Отчёт был написан небрежно и полон ошибок.', 'The report was sloppily written and full of mistakes.')
    ], [['nachlässig arbeiten', 'работать небрежно', 'to work sloppily'], ['nachlässig gekleidet', 'небрежно одетый', 'sloppily dressed'], ['nachlässiger Umgang mit Daten', 'небрежное обращение с данными', 'careless handling of data']]),
    W('w9-raffiniert', 'adj', 'raffiniert', 'B2', 'хитроумный, изысканный', 'clever, sophisticated', [
      ex('Der Betrüger ging sehr [[raffiniert]] vor.', 'Мошенник действовал очень хитро.', 'The con man was very cunning.'),
      ex('Das ist ein einfaches, aber [[raffiniertes]] Gericht.', 'Это простое, но изысканное блюдо.', 'It’s a simple but sophisticated dish.')
    ], [['ein raffinierter Plan', 'хитроумный план', 'a clever plan'], ['raffiniert gewürzt', 'изысканно приправленный', 'subtly seasoned'], ['raffinierter Zucker', 'рафинированный сахар', 'refined sugar']]),
    W('w9-sachlich', 'adj', 'sachlich', 'B2', 'деловой, объективный', 'objective, matter-of-fact', [
      ex('Können wir bitte [[sachlich]] bleiben?', 'Давайте, пожалуйста, без эмоций.', 'Can we please stick to the facts?'),
      ex('Ihre Antwort war kurz und [[sachlich]].', 'Её ответ был кратким и деловым.', 'Her answer was short and to the point.')
    ], [['sachlich bleiben', 'держаться сути, без эмоций', 'to stay objective'], ['eine sachliche Diskussion', 'предметная дискуссия', 'an objective discussion'], ['sachlich falsch', 'неверный по существу', 'factually wrong']]),
    W('w9-sensibel', 'adj', 'sensibel', 'B2', 'чувствительный, деликатный', 'sensitive', [
      ex('Sie ist [[sensibler]], als sie wirkt.', 'Она чувствительнее, чем кажется.', 'She’s more sensitive than she seems.'),
      ex('Das ist ein [[sensibles]] Thema in unserer Familie.', 'В нашей семье это деликатная тема.', 'It’s a sensitive subject in our family.')
    ], [['sensible Daten', 'конфиденциальные данные', 'sensitive data'], ['ein sensibles Kind', 'чувствительный ребёнок', 'a sensitive child'], ['sensibel reagieren', 'остро реагировать', 'to react sensitively']]),
    W('w9-stabil', 'adj', 'stabil', 'B2', 'устойчивый, прочный', 'stable, sturdy', [
      ex('Der Tisch steht nicht besonders [[stabil]].', 'Стол стоит не очень устойчиво.', 'The table isn’t very steady.'),
      ex('Die Preise sind seit einem Jahr [[stabil]].', 'Цены стабильны уже год.', 'Prices have been stable for a year.')
    ], [['eine stabile Beziehung', 'стабильные отношения', 'a stable relationship'], ['stabil bleiben', 'оставаться стабильным', 'to remain stable'], ['ein stabiles Regal', 'прочная полка', 'a sturdy shelf']]),
    W('w9-umfassend', 'adj', 'umfassend', 'B2', 'всеобъемлющий, обширный', 'comprehensive, extensive', [
      ex('Sie hat ein [[umfassendes]] Wissen über Pflanzen.', 'У неё обширные знания о растениях.', 'She has an extensive knowledge of plants.'),
      ex('Wir beraten Sie gern [[umfassend]].', 'Мы охотно дадим вам исчерпывающую консультацию.', 'We’ll be happy to give you comprehensive advice.')
    ], [['umfassende Informationen', 'исчерпывающая информация', 'comprehensive information'], ['umfassend informieren', 'всесторонне информировать', 'to inform fully'], ['eine umfassende Reform', 'всеобъемлющая реформа', 'a sweeping reform']]),
    W('w9-umstaendlich', 'adj', 'umständlich', 'B2', 'громоздкий, замысловатый', 'awkward, long-winded', [
      ex('Mit dem Bus ist der Weg ziemlich [[umständlich]].', 'На автобусе добираться довольно неудобно.', 'It’s quite awkward to get there by bus.'),
      ex('Er erklärt immer alles so [[umständlich]].', 'Он всегда так сложно всё объясняет.', 'He always explains everything in such a long-winded way.')
    ], [['umständlich erklären', 'объяснять замысловато', 'to explain in a roundabout way'], ['ein umständliches Verfahren', 'громоздкая процедура', 'a cumbersome procedure'], ['unnötig umständlich', 'неоправданно сложно', 'unnecessarily complicated']]),
    W('w9-verlaesslich', 'adj', 'verlässlich', 'B2', 'надёжный', 'reliable', [
      ex('Auf ihn ist Verlass, er ist ein [[verlässlicher]] Freund.', 'На него можно положиться, он надёжный друг.', 'You can count on him, he’s a reliable friend.'),
      ex('Gibt es dazu [[verlässliche]] Zahlen?', 'Есть ли об этом достоверные данные?', 'Are there any reliable figures on this?')
    ], [['eine verlässliche Quelle', 'надёжный источник', 'a reliable source'], ['verlässliche Daten', 'достоверные данные', 'reliable data'], ['ein verlässlicher Partner', 'надёжный партнёр', 'a reliable partner']]),
    W('w9-zurueckhaltend', 'adj', 'zurückhaltend', 'B2', 'сдержанный', 'reserved, restrained', [
      ex('In Gruppen ist sie eher [[zurückhaltend]].', 'В компании она скорее сдержанна.', 'She tends to be reserved in groups.'),
      ex('Die Kunden reagierten [[zurückhaltend]] auf das neue Modell.', 'Клиенты сдержанно отреагировали на новую модель.', 'Customers were lukewarm about the new model.')
    ], [['zurückhaltend reagieren', 'сдержанно реагировать', 'to react with reserve'], ['ein zurückhaltender Mensch', 'сдержанный человек', 'a reserved person'], ['zurückhaltend formulieren', 'сформулировать сдержанно', 'to word cautiously']]),
    W('w9-zuversichtlich', 'adj', 'zuversichtlich', 'B2', 'уверенный в хорошем исходе', 'confident, optimistic', [
      ex('Ich bin [[zuversichtlich]], dass wir rechtzeitig fertig werden.', 'Я уверен, что мы закончим вовремя.', 'I’m confident we’ll finish on time.'),
      ex('Trotz allem blickt sie [[zuversichtlich]] in die Zukunft.', 'Несмотря ни на что, она смотрит в будущее с уверенностью.', 'In spite of everything she’s optimistic about the future.')
    ], [['sich zuversichtlich zeigen', 'выражать уверенность', 'to express confidence'], ['zuversichtlich stimmen', 'внушать оптимизм', 'to give cause for optimism'], ['zuversichtlich bleiben', 'сохранять оптимизм', 'to stay optimistic']])
  ] });

  topic({ id: 'b2_core_judge', name: 'Precise Adjectives', level: 'b2', desc: 'For exact statements: wesentlich, grundsätzlich, konsequent, üblich, unmittelbar.', scenario: { ru: 'я оцениваю два варианта, например две квартиры. Ты просишь меня говорить точнее и обосновывать.', en: 'I compare two options, for example two flats. You ask me to be more precise and to give reasons.' } });
  GT.register({ tab: 'words', topic: 'b2_core_judge', items: [
    W('w9-aktuell', 'adj', 'aktuell', 'B1', 'актуальный, текущий', 'current, up to date', [
      ex('Die [[aktuellen]] Preise stehen auf der Website.', 'Текущие цены указаны на сайте.', 'The current prices are on the website.'),
      ex('Das Thema ist [[aktueller]] denn je.', 'Тема актуальна как никогда.', 'The topic is more relevant than ever.')
    ], [['die aktuelle Lage', 'текущая ситуация', 'the current situation'], ['aktuelle Nachrichten', 'последние новости', 'the latest news'], ['auf dem aktuellen Stand sein', 'быть в курсе последних данных', 'to be up to date']]),
    W('w9-allgemein', 'adj', 'allgemein', 'B1', 'общий, всеобщий', 'general', [
      ex('Im [[Allgemeinen]] bin ich mit der Wohnung zufrieden.', 'В целом я доволен квартирой.', 'In general I’m happy with the flat.'),
      ex('Es ist [[allgemein]] bekannt, dass Rauchen schadet.', 'Общеизвестно, что курение вредно.', 'It’s common knowledge that smoking is harmful.')
    ], [['im Allgemeinen', 'в общем', 'in general'], ['allgemein bekannt', 'общеизвестный', 'generally known'], ['die allgemeine Meinung', 'общее мнение', 'the general opinion']]),
    W('w9-angeblich', 'adj', 'angeblich', 'B2', 'якобы; мнимый', 'alleged, supposedly', [
      ex('Er war [[angeblich]] den ganzen Abend zu Hause.', 'Он якобы весь вечер был дома.', 'He was supposedly at home all evening.'),
      ex('Der [[angebliche]] Arzt hatte nie Medizin studiert.', 'Мнимый врач никогда не изучал медицину.', 'The so-called doctor had never studied medicine.')
    ], [['der angebliche Täter', 'предполагаемый преступник', 'the alleged offender'], ['angeblich krank sein', 'быть якобы больным', 'to be supposedly ill'], ['aus angeblichem Zeitmangel', 'якобы из-за нехватки времени', 'supposedly for lack of time']]),
    W('w9-ausdruecklich', 'adj', 'ausdrücklich', 'B2', 'недвусмысленный, прямой', 'express, explicit', [
      ex('Ich habe dich [[ausdrücklich]] darum gebeten!', 'Я тебя прямо об этом просил!', 'I expressly asked you to do that!'),
      ex('Ohne [[ausdrückliche]] Erlaubnis darf man hier nicht filmen.', 'Без прямого разрешения здесь нельзя снимать.', 'Filming here isn’t allowed without explicit permission.')
    ], [['ausdrücklich verbieten', 'прямо запретить', 'to forbid expressly'], ['auf ausdrücklichen Wunsch', 'по прямой просьбе', 'at someone’s express request'], ['ausdrücklich darauf hinweisen', 'особо указать на это', 'to point out explicitly']]),
    W('w9-bedeutend', 'adj', 'bedeutend', 'B2', 'значительный, выдающийся', 'important, significant', [
      ex('Er war einer der [[bedeutendsten]] Maler seiner Zeit.', 'Он был одним из самых значительных художников своего времени.', 'He was one of the most important painters of his time.'),
      ex('Die neue Wohnung ist [[bedeutend]] heller.', 'Новая квартира значительно светлее.', 'The new flat is considerably brighter.')
    ], [['eine bedeutende Rolle', 'значительная роль', 'an important role'], ['bedeutend besser', 'значительно лучше', 'considerably better'], ['ein bedeutender Fund', 'важная находка', 'an important find']]),
    W('w9-berechtigt', 'adj', 'berechtigt', 'B2', 'обоснованный; имеющий право', 'justified; entitled', [
      ex('Deine Kritik ist völlig [[berechtigt]].', 'Твоя критика совершенно справедлива.', 'Your criticism is completely justified.'),
      ex('Nur Mitglieder sind [[berechtigt]], hier zu parken.', 'Право парковаться здесь есть только у членов клуба.', 'Only members are entitled to park here.')
    ], [['eine berechtigte Frage', 'справедливый вопрос', 'a legitimate question'], ['berechtigte Zweifel', 'обоснованные сомнения', 'justified doubts'], ['zur Teilnahme berechtigt', 'имеющий право участвовать', 'entitled to take part']]),
    W('w9-betroffen', 'adj', 'betroffen', 'B2', 'пострадавший, затронутый; подавленный', 'affected; upset', [
      ex('Von der Sperrung sind drei Buslinien [[betroffen]].', 'Перекрытие затронуло три автобусных маршрута.', 'Three bus routes are affected by the closure.'),
      ex('Die Nachricht machte uns alle [[betroffen]].', 'Известие всех нас потрясло.', 'The news left us all shaken.')
    ], [['direkt betroffen sein', 'быть затронутым напрямую', 'to be directly affected'], ['die betroffenen Familien', 'пострадавшие семьи', 'the families affected'], ['betroffen schweigen', 'потрясённо молчать', 'to be silent with shock']]),
    W('w9-bewusst', 'adj', 'bewusst', 'B2', 'сознательный; осознающий', 'conscious, deliberate; aware', [
      ex('Mir war nicht [[bewusst]], wie spät es ist.', 'Я не осознавал, насколько уже поздно.', 'I wasn’t aware of how late it was.'),
      ex('Sie verzichtet ganz [[bewusst]] auf ein Smartphone.', 'Она совершенно сознательно обходится без смартфона.', 'She has made a deliberate choice not to have a smartphone.')
    ], [['sich einer Sache bewusst sein', 'осознавать что-либо', 'to be aware of something'], ['eine bewusste Entscheidung', 'осознанное решение', 'a deliberate decision'], ['bewusst leben', 'жить осознанно', 'to live consciously']]),
    W('w9-direkt', 'adj', 'direkt', 'B1', 'прямой', 'direct', [
      ex('Gibt es einen [[direkten]] Zug nach Prag?', 'Есть прямой поезд до Праги?', 'Is there a direct train to Prague?'),
      ex('Sie sagt immer sehr [[direkt]], was sie denkt.', 'Она всегда очень прямо говорит, что думает.', 'She always says very directly what she thinks.')
    ], [['auf direktem Weg', 'прямым путём', 'by the most direct route'], ['direkt gegenüber', 'прямо напротив', 'directly opposite'], ['eine direkte Frage', 'прямой вопрос', 'a direct question']]),
    W('w9-durchschnittlich', 'adj', 'durchschnittlich', 'B1', 'средний; посредственный', 'average', [
      ex('Ein Deutscher trinkt [[durchschnittlich]] vier Tassen Kaffee am Tag.', 'Немец в среднем выпивает четыре чашки кофе в день.', 'On average a German drinks four cups of coffee a day.'),
      ex('Das Essen war gut, der Service eher [[durchschnittlich]].', 'Еда была хорошей, а обслуживание так себе.', 'The food was good, the service rather average.')
    ], [['das durchschnittliche Einkommen', 'средний доход', 'the average income'], ['durchschnittlich begabt', 'со средними способностями', 'of average ability'], ['ein durchschnittlicher Schüler', 'средний ученик', 'an average pupil']]),
    W('w9-echt', 'adj', 'echt', 'B1', 'настоящий, подлинный', 'real, genuine', [
      ex('Ist die Tasche aus [[echtem]] Leder?', 'Эта сумка из натуральной кожи?', 'Is the bag real leather?'),
      ex('Das war eine [[echte]] Überraschung!', 'Это был настоящий сюрприз!', 'That was a real surprise!')
    ], [['ein echter Freund', 'настоящий друг', 'a true friend'], ['echtes Gold', 'настоящее золото', 'real gold'], ['echt lecker', 'реально вкусно (разг.)', 'really tasty']]),
    W('w9-ehemalig', 'adj', 'ehemalig', 'B2', 'бывший', 'former', [
      ex('In der [[ehemaligen]] Fabrik gibt es jetzt Wohnungen.', 'В здании бывшей фабрики теперь квартиры.', 'There are flats in the former factory now.'),
      ex('Auf dem Fest traf er viele [[ehemalige]] Mitschüler.', 'На празднике он встретил много бывших одноклассников.', 'He met a lot of former classmates at the party.')
    ], [['der ehemalige Präsident', 'бывший президент', 'the former president'], ['ein ehemaliger Kollege', 'бывший коллега', 'a former colleague'], ['die ehemalige Grenze', 'бывшая граница', 'the former border']]),
    W('w9-einzeln', 'adj', 'einzeln', 'B1', 'отдельный, по одному', 'individual, single', [
      ex('Bitte treten Sie [[einzeln]] ein.', 'Пожалуйста, заходите по одному.', 'Please come in one at a time.'),
      ex('Man kann die Teller auch [[einzeln]] kaufen.', 'Тарелки можно купить и поштучно.', 'You can buy the plates individually too.')
    ], [['jeder Einzelne', 'каждый в отдельности', 'every single person'], ['im Einzelnen', 'в деталях', 'in detail'], ['einzelne Teile', 'отдельные части', 'individual parts']]),
    W('w9-endgueltig', 'adj', 'endgültig', 'B2', 'окончательный', 'final, definitive', [
      ex('Das ist mein [[endgültiges]] Angebot.', 'Это моё окончательное предложение.', 'That’s my final offer.'),
      ex('Nach dem dritten Streit hat sie sich [[endgültig]] getrennt.', 'После третьей ссоры она рассталась с ним окончательно.', 'After the third row she left him for good.')
    ], [['eine endgültige Entscheidung', 'окончательное решение', 'a final decision'], ['endgültig vorbei', 'окончательно позади', 'over for good'], ['das endgültige Ergebnis', 'окончательный результат', 'the final result']]),
    W('w9-eng', 'adj', 'eng', 'B1', 'узкий, тесный', 'narrow, tight; close', [
      ex('Die Hose ist mir nach Weihnachten zu [[eng]].', 'После Рождества брюки мне тесны.', 'My trousers are too tight after Christmas.'),
      ex('Durch die [[engen]] Gassen passt kein Auto.', 'По узким улочкам машина не проедет.', 'The lanes are too narrow for cars.')
    ], [['eng befreundet sein', 'быть близкими друзьями', 'to be close friends'], ['eng zusammenhängen', 'быть тесно связанным', 'to be closely connected'], ['eine enge Kurve', 'крутой поворот', 'a tight bend']]),
    W('w9-entschlossen', 'adj', 'entschlossen', 'B1', 'решительный, полный решимости', 'determined, resolute', [
      ex('Sie ist fest [[entschlossen]], den Marathon zu laufen.', 'Она твёрдо решила пробежать марафон.', 'She’s absolutely determined to run the marathon.'),
      ex('Der Lehrer griff [[entschlossen]] ein.', 'Учитель решительно вмешался.', 'The teacher stepped in resolutely.')
    ], [['fest entschlossen sein', 'быть полным решимости', 'to be determined'], ['entschlossen handeln', 'действовать решительно', 'to act decisively'], ['ein entschlossener Blick', 'решительный взгляд', 'a determined look']]),
    W('w9-entsprechend', 'adj', 'entsprechend', 'B2', 'соответствующий', 'corresponding, appropriate', [
      ex('Bringen Sie bitte die [[entsprechenden]] Unterlagen mit.', 'Принесите, пожалуйста, соответствующие документы.', 'Please bring the relevant documents.'),
      ex('Es war kalt, und wir waren [[entsprechend]] angezogen.', 'Было холодно, и мы были соответственно одеты.', 'It was cold and we were dressed accordingly.')
    ], [['dem Alter entsprechend', 'по возрасту', 'in keeping with one’s age'], ['eine entsprechende Antwort', 'соответствующий ответ', 'an appropriate answer'], ['entsprechend teuer', 'соответственно дорогой', 'correspondingly expensive']]),
    W('w9-faehig', 'adj', 'fähig', 'B2', 'способный (zu)', 'capable, able', [
      ex('Dazu ist er nicht [[fähig]].', 'Он на это не способен.', 'He isn’t capable of that.'),
      ex('Wir suchen [[fähige]] Leute für unser Team.', 'Мы ищем толковых людей в команду.', 'We’re looking for capable people for our team.')
    ], [['zu allem fähig sein', 'быть способным на всё', 'to be capable of anything'], ['eine fähige Mitarbeiterin', 'толковая сотрудница', 'a capable employee'], ['fähig sein, etwas zu tun', 'быть способным что-либо сделать', 'to be able to do something']]),
    W('w9-gegenseitig', 'adj', 'gegenseitig', 'B2', 'взаимный', 'mutual, each other', [
      ex('Wir helfen uns [[gegenseitig]] bei den Hausaufgaben.', 'Мы помогаем друг другу с домашними заданиями.', 'We help each other with our homework.'),
      ex('[[Gegenseitiges]] Vertrauen ist die Basis jeder Beziehung.', 'Взаимное доверие — основа любых отношений.', 'Mutual trust is the basis of any relationship.')
    ], [['in gegenseitigem Einverständnis', 'по обоюдному согласию', 'by mutual consent'], ['sich gegenseitig helfen', 'помогать друг другу', 'to help each other'], ['gegenseitige Hilfe', 'взаимопомощь', 'mutual help']]),
    W('w9-gering', 'adj', 'gering', 'B1', 'незначительный, небольшой', 'low, slight, small', [
      ex('Die Chance auf einen Sitzplatz ist um diese Zeit [[gering]].', 'Шанс найти место в это время невелик.', 'The chance of getting a seat at this time is slim.'),
      ex('Er interessiert sich nicht im [[Geringsten]] für Fußball.', 'Он ни в малейшей степени не интересуется футболом.', 'He isn’t the least bit interested in football.')
    ], [['ein geringes Risiko', 'небольшой риск', 'a low risk'], ['nicht im Geringsten', 'нисколько', 'not in the least'], ['von geringer Bedeutung', 'малозначительный', 'of little importance']]),
    W('w9-gesamt', 'adj', 'gesamt', 'B2', 'весь, целый', 'whole, entire', [
      ex('Das [[gesamte]] Team war bei der Feier dabei.', 'На празднике был весь коллектив.', 'The entire team was at the party.'),
      ex('Die [[gesamten]] Kosten trägt die Versicherung.', 'Все расходы несёт страховая.', 'The insurance company covers all the costs.')
    ], [['die gesamte Familie', 'вся семья', 'the whole family'], ['im gesamten Land', 'по всей стране', 'throughout the country'], ['der gesamte Betrag', 'вся сумма', 'the full amount']]),
    W('w9-gewiss', 'adj', 'gewiss', 'B2', 'определённый, некоторый; конечно', 'certain; certainly', [
      ex('Ab einem [[gewissen]] Alter schläft man weniger.', 'С определённого возраста спишь меньше.', 'Beyond a certain age you sleep less.'),
      ex('Ein [[gewisser]] Herr Brandt hat angerufen.', 'Звонил некий господин Брандт.', 'A certain Mr Brandt rang.')
    ], [['in gewissem Maße', 'в известной мере', 'to a certain extent'], ['eine gewisse Ähnlichkeit', 'некоторое сходство', 'a certain similarity'], ['in gewisser Weise', 'в некотором смысле', 'in a way']]),
    W('w9-grundlegend', 'adj', 'grundlegend', 'B2', 'основополагающий, коренной', 'fundamental, basic', [
      ex('Durch das Internet hat sich unser Leben [[grundlegend]] verändert.', 'Интернет коренным образом изменил нашу жизнь.', 'The internet has fundamentally changed our lives.'),
      ex('Im Kurs lernt man die [[grundlegenden]] Techniken.', 'На курсе изучают основные приёмы.', 'You learn the basic techniques on the course.')
    ], [['ein grundlegender Unterschied', 'принципиальное различие', 'a fundamental difference'], ['sich grundlegend ändern', 'коренным образом измениться', 'to change fundamentally'], ['grundlegende Kenntnisse', 'базовые знания', 'basic knowledge']]),
    W('w9-grundsaetzlich', 'adj', 'grundsätzlich', 'B2', 'принципиальный; в принципе', 'fundamental; in principle', [
      ex('[[Grundsätzlich]] habe ich nichts gegen Hunde.', 'В принципе, я ничего не имею против собак.', 'In principle I have nothing against dogs.'),
      ex('Es gibt eine [[grundsätzliche]] Frage, die wir klären müssen.', 'Есть принципиальный вопрос, который нам нужно выяснить.', 'There’s a fundamental question we need to settle.')
    ], [['grundsätzlich einverstanden sein', 'в принципе быть согласным', 'to agree in principle'], ['ein grundsätzliches Problem', 'принципиальная проблема', 'a fundamental problem'], ['grundsätzlich verboten', 'в принципе запрещено', 'generally prohibited']]),
    W('w9-haeufig', 'adj', 'häufig', 'B1', 'частый', 'frequent, common', [
      ex('Der [[häufigste]] Fehler ist die falsche Endung.', 'Самая частая ошибка — неправильное окончание.', 'The most common mistake is the wrong ending.'),
      ex('Im Winter fällt der Strom hier [[häufig]] aus.', 'Зимой здесь часто отключается электричество.', 'There are frequent power cuts here in winter.')
    ], [['häufig vorkommen', 'часто встречаться', 'to be common'], ['eine häufige Ursache', 'частая причина', 'a common cause'], ['häufig gestellte Fragen', 'часто задаваемые вопросы', 'frequently asked questions']]),
    W('w9-individuell', 'adj', 'individuell', 'B1', 'индивидуальный', 'individual', [
      ex('Jeder Schüler wird [[individuell]] gefördert.', 'С каждым учеником занимаются индивидуально.', 'Every pupil gets individual support.'),
      ex('Das hängt von Ihren [[individuellen]] Bedürfnissen ab.', 'Это зависит от ваших личных потребностей.', 'That depends on your individual needs.')
    ], [['individuelle Beratung', 'индивидуальная консультация', 'individual advice'], ['individuell verschieden sein', 'быть у каждого по-разному', 'to vary from person to person'], ['individuell anpassen', 'подогнать индивидуально', 'to adapt individually']]),
    W('w9-intensiv', 'adj', 'intensiv', 'B1', 'интенсивный, насыщенный', 'intensive, intense', [
      ex('In den letzten Wochen vor der Prüfung lernt sie [[intensiv]].', 'В последние недели перед экзаменом она усиленно занимается.', 'She studies intensively in the last few weeks before the exam.'),
      ex('Der Käse hat einen sehr [[intensiven]] Geruch.', 'У этого сыра очень резкий запах.', 'The cheese has a very intense smell.')
    ], [['intensiv trainieren', 'интенсивно тренироваться', 'to train intensively'], ['ein intensives Gespräch', 'насыщенный разговор', 'an intense conversation'], ['intensive Farben', 'насыщенные цвета', 'intense colours']]),
    W('w9-jeweilig', 'adj', 'jeweilig', 'C1', 'соответствующий (в каждом случае)', 'respective, relevant', [
      ex('Fragen Sie im [[jeweiligen]] Hotel nach.', 'Уточните в соответствующем отеле.', 'Ask at the hotel in question.'),
      ex('Die Schüler stellten ihre [[jeweiligen]] Heimatländer vor.', 'Ученики рассказали каждый о своей родной стране.', 'The pupils presented their respective home countries.')
    ], [['das jeweilige Land', 'соответствующая страна', 'the country in question'], ['zum jeweiligen Zeitpunkt', 'в соответствующий момент', 'at the time in question'], ['die jeweiligen Aufgaben', 'соответствующие задачи', 'the respective tasks']]),
    W('w9-konsequent', 'adj', 'konsequent', 'B2', 'последовательный, твёрдый', 'consistent, firm', [
      ex('Bei Kindern muss man freundlich, aber [[konsequent]] sein.', 'С детьми нужно быть ласковым, но последовательным.', 'With children you have to be friendly but consistent.'),
      ex('Sie trainiert [[konsequent]] jeden Morgen.', 'Она неизменно тренируется каждое утро.', 'She trains every single morning without fail.')
    ], [['konsequent bleiben', 'оставаться последовательным', 'to be consistent'], ['ein konsequentes Vorgehen', 'последовательные действия', 'a consistent approach'], ['eine Regel konsequent anwenden', 'неуклонно применять правило', 'to apply a rule consistently']]),
    W('w9-konstant', 'adj', 'konstant', 'B2', 'постоянный, неизменный', 'constant', [
      ex('Die Temperatur im Keller ist das ganze Jahr [[konstant]].', 'Температура в подвале круглый год постоянная.', 'The temperature in the cellar is constant all year round.'),
      ex('Er steht unter [[konstantem]] Druck.', 'Он находится под постоянным давлением.', 'He’s under constant pressure.')
    ], [['konstant bleiben', 'оставаться неизменным', 'to remain constant'], ['konstante Leistung', 'стабильный результат', 'a consistent performance'], ['eine konstante Geschwindigkeit', 'постоянная скорость', 'a constant speed']]),
    W('w9-kritisch', 'adj', 'kritisch', 'B1', 'критический, критичный', 'critical', [
      ex('Lies die Nachrichten immer mit einem [[kritischen]] Blick.', 'Всегда читай новости критически.', 'Always read the news with a critical eye.'),
      ex('Der Zustand des Patienten ist noch [[kritisch]].', 'Состояние пациента всё ещё критическое.', 'The patient’s condition is still critical.')
    ], [['sich kritisch äußern', 'высказываться критически', 'to be critical'], ['eine kritische Phase', 'критический период', 'a critical phase'], ['kritisch hinterfragen', 'критически осмыслять', 'to question critically']]),
    W('w9-kuenftig', 'adj', 'künftig', 'B2', 'будущий; впредь', 'future; in future', [
      ex('Bitte geben Sie [[künftig]] Ihre Kundennummer an.', 'Пожалуйста, впредь указывайте номер клиента.', 'Please quote your customer number in future.'),
      ex('Das sind die [[künftigen]] Besitzer des Hauses.', 'Это будущие владельцы дома.', 'These are the future owners of the house.')
    ], [['künftige Generationen', 'будущие поколения', 'future generations'], ['meine künftige Schwiegermutter', 'моя будущая свекровь (тёща)', 'my future mother-in-law'], ['künftig vermeiden', 'впредь избегать', 'to avoid in future']]),
    W('w9-kurzfristig', 'adj', 'kurzfristig', 'B2', 'краткосрочный; в последний момент', 'short-term; at short notice', [
      ex('Der Termin wurde [[kurzfristig]] abgesagt.', 'Встречу отменили в последний момент.', 'The appointment was cancelled at short notice.'),
      ex('[[Kurzfristig]] hilft eine Tablette, auf Dauer nicht.', 'Ненадолго таблетка поможет, но в долгосрочной перспективе — нет.', 'A tablet helps in the short term, but not in the long run.')
    ], [['kurzfristig absagen', 'отменить в последний момент', 'to cancel at short notice'], ['eine kurzfristige Lösung', 'временное решение', 'a short-term solution'], ['kurzfristig einspringen', 'срочно подменить', 'to step in at short notice']]),
    W('w9-langfristig', 'adj', 'langfristig', 'B2', 'долгосрочный', 'long-term', [
      ex('[[Langfristig]] lohnt sich die Solaranlage.', 'В долгосрочной перспективе солнечная установка окупится.', 'The solar panels will pay for themselves in the long term.'),
      ex('Wir suchen eine [[langfristige]] Lösung.', 'Мы ищем долгосрочное решение.', 'We’re looking for a long-term solution.')
    ], [['langfristig planen', 'планировать надолго', 'to plan for the long term'], ['langfristige Folgen', 'долгосрочные последствия', 'long-term consequences'], ['ein langfristiger Vertrag', 'долгосрочный договор', 'a long-term contract']]),
    W('w9-logisch', 'adj', 'logisch', 'B2', 'логичный', 'logical', [
      ex('Deine Erklärung klingt [[logisch]].', 'Твоё объяснение звучит логично.', 'Your explanation sounds logical.'),
      ex('Es ist doch [[logisch]], dass er sauer ist.', 'Понятно же, что он злится.', 'It’s only logical that he’s annoyed.')
    ], [['logisch denken', 'мыслить логически', 'to think logically'], ['eine logische Folge', 'логичное следствие', 'a logical consequence'], ['logisch aufgebaut', 'логично построенный', 'logically structured']]),
    W('w9-notwendig', 'adj', 'notwendig', 'B1', 'необходимый', 'necessary', [
      ex('Ist es wirklich [[notwendig]], so früh loszufahren?', 'Действительно необходимо выезжать так рано?', 'Is it really necessary to leave so early?'),
      ex('Wir nehmen nur das [[Notwendigste]] mit.', 'Мы берём только самое необходимое.', 'We’re only taking the bare essentials.')
    ], [['unbedingt notwendig', 'крайне необходимый', 'absolutely necessary'], ['die notwendigen Schritte', 'необходимые шаги', 'the necessary steps'], ['etwas für notwendig halten', 'считать что-либо необходимым', 'to consider something necessary']]),
    W('w9-objektiv', 'adj', 'objektiv', 'B2', 'объективный', 'objective', [
      ex('Als Mutter kann ich das nicht [[objektiv]] beurteilen.', 'Как мать я не могу судить об этом объективно.', 'As a mother I can’t judge that objectively.'),
      ex('[[Objektiv]] gesehen war es ein gutes Spiel.', 'Объективно говоря, это была хорошая игра.', 'Objectively speaking it was a good match.')
    ], [['objektiv betrachtet', 'с объективной точки зрения', 'viewed objectively'], ['objektiv berichten', 'объективно освещать', 'to report objectively'], ['ein objektives Urteil', 'объективное суждение', 'an objective judgement']]),
    W('w9-oeffentlich', 'adj', 'öffentlich', 'B1', 'общественный, публичный', 'public', [
      ex('Er redet nicht gern [[öffentlich]].', 'Он не любит выступать на публике.', 'He doesn’t like speaking in public.'),
      ex('[[Öffentliche]] Toiletten sind hier schwer zu finden.', 'Общественные туалеты здесь трудно найти.', 'Public toilets are hard to find here.')
    ], [['öffentliche Verkehrsmittel', 'общественный транспорт', 'public transport'], ['die öffentliche Meinung', 'общественное мнение', 'public opinion'], ['öffentlich bekannt geben', 'публично объявить', 'to announce publicly']]),
    W('w9-praezise', 'adj', 'präzise', 'B2', 'точный', 'precise', [
      ex('Die Uhr geht auch nach Jahren noch [[präzise]].', 'Часы и через годы идут точно.', 'The clock still keeps precise time after all these years.'),
      ex('Bitte geben Sie eine [[präzise]] Antwort.', 'Пожалуйста, дайте чёткий ответ.', 'Please give a precise answer.')
    ], [['präzise formulieren', 'точно формулировать', 'to word precisely'], ['präzise Angaben', 'точные данные', 'precise details'], ['präzise arbeiten', 'работать точно', 'to work with precision']]),
    W('w9-realistisch', 'adj', 'realistisch', 'B1', 'реалистичный', 'realistic', [
      ex('Sei [[realistisch]], in einer Woche schaffst du das nie.', 'Будь реалистом, за неделю ты никогда не справишься.', 'Be realistic, you’ll never manage it in a week.'),
      ex('Ist ein Umzug im März [[realistisch]]?', 'Реально ли переехать в марте?', 'Is it realistic to move in March?')
    ], [['ein realistisches Ziel', 'реалистичная цель', 'a realistic goal'], ['etwas realistisch einschätzen', 'реалистично оценивать', 'to assess something realistically'], ['realistisch bleiben', 'оставаться реалистом', 'to stay realistic']]),
    W('w9-relevant', 'adj', 'relevant', 'B2', 'важный, относящийся к делу', 'relevant', [
      ex('Welche Informationen sind für die Prüfung [[relevant]]?', 'Какая информация важна для экзамена?', 'Which information is relevant for the exam?'),
      ex('Streichen Sie alles, was nicht [[relevant]] ist.', 'Вычеркните всё, что не относится к делу.', 'Cross out everything that isn’t relevant.')
    ], [['relevante Themen', 'важные темы', 'relevant topics'], ['gesellschaftlich relevant', 'общественно значимый', 'socially relevant'], ['für die Praxis relevant', 'важный для практики', 'relevant to practice']]),
    W('w9-selbstverstaendlich', 'adj', 'selbstverständlich', 'B1', 'само собой разумеющийся; конечно', 'natural, taken for granted; of course', [
      ex('[[Selbstverständlich]] können Sie die Schuhe umtauschen.', 'Разумеется, вы можете обменять туфли.', 'Of course you can exchange the shoes.'),
      ex('Sauberes Wasser ist nicht überall [[selbstverständlich]].', 'Чистая вода не везде нечто само собой разумеющееся.', 'Clean water can’t be taken for granted everywhere.')
    ], [['etwas für selbstverständlich halten', 'считать что-либо само собой разумеющимся', 'to take something for granted'], ['ganz selbstverständlich', 'совершенно естественно', 'quite naturally'], ['alles andere als selbstverständlich', 'вовсе не само собой разумеющееся', 'anything but a matter of course']]),
    W('w9-spuerbar', 'adj', 'spürbar', 'B2', 'ощутимый, заметный', 'noticeable', [
      ex('Der Unterschied ist sofort [[spürbar]].', 'Разница ощущается сразу.', 'You notice the difference straight away.'),
      ex('Seit dem Umbau ist es im Büro [[spürbar]] leiser.', 'После перестройки в офисе стало заметно тише.', 'It’s been noticeably quieter in the office since the conversion.')
    ], [['deutlich spürbar', 'хорошо ощутимый', 'clearly noticeable'], ['eine spürbare Verbesserung', 'ощутимое улучшение', 'a noticeable improvement'], ['kaum spürbar', 'едва заметный', 'barely noticeable']]),
    W('w9-typisch', 'adj', 'typisch', 'B1', 'типичный', 'typical', [
      ex('Das ist wieder [[typisch]] Paul!', 'Это так похоже на Пауля!', 'That’s typical of Paul!'),
      ex('Was ist ein [[typisches]] Gericht aus dieser Gegend?', 'Какое блюдо типично для этих мест?', 'What’s a typical dish from this area?')
    ], [['typisch deutsch', 'типично немецкий', 'typically German'], ['ein typischer Fehler', 'типичная ошибка', 'a typical mistake'], ['typisch für etwas sein', 'быть типичным для чего-либо', 'to be typical of something']]),
    W('w9-ueblich', 'adj', 'üblich', 'B1', 'обычный, принятый', 'usual, customary', [
      ex('In Deutschland ist es [[üblich]], pünktlich zu sein.', 'В Германии принято быть пунктуальным.', 'In Germany it’s customary to be on time.'),
      ex('Wir treffen uns um sieben am [[üblichen]] Ort.', 'Встречаемся в семь на обычном месте.', 'We’re meeting at seven in the usual place.')
    ], [['wie üblich', 'как обычно', 'as usual'], ['die üblichen Verdächtigen', 'обычные подозреваемые', 'the usual suspects'], ['allgemein üblich', 'общепринятый', 'common practice']]),
    W('w9-unabhaengig', 'adj', 'unabhängig', 'B2', 'независимый (von)', 'independent', [
      ex('Mit achtzehn wollte sie finanziell [[unabhängig]] sein.', 'В восемнадцать она хотела быть финансово независимой.', 'At eighteen she wanted to be financially independent.'),
      ex('Der Preis gilt [[unabhängig]] von der Größe.', 'Цена действует независимо от размера.', 'The price is the same regardless of size.')
    ], [['unabhängig voneinander', 'независимо друг от друга', 'independently of each other'], ['eine unabhängige Zeitung', 'независимая газета', 'an independent newspaper'], ['unabhängig davon, ob', 'независимо от того, …ли', 'regardless of whether']]),
    W('w9-unmittelbar', 'adj', 'unmittelbar', 'B2', 'непосредственный', 'immediate, direct', [
      ex('Das Hotel liegt [[unmittelbar]] am See.', 'Отель находится прямо у озера.', 'The hotel is right by the lake.'),
      ex('[[Unmittelbar]] nach dem Essen sollte man nicht schwimmen.', 'Сразу после еды не стоит плавать.', 'You shouldn’t swim immediately after a meal.')
    ], [['in unmittelbarer Nähe', 'в непосредственной близости', 'in the immediate vicinity'], ['unmittelbar bevorstehen', 'вот-вот наступить', 'to be imminent'], ['unmittelbar danach', 'сразу после этого', 'immediately afterwards']]),
    W('w9-verbreitet', 'adj', 'verbreitet', 'B2', 'распространённый', 'common, widespread', [
      ex('Dieser Name ist in Bayern sehr [[verbreitet]].', 'Эта фамилия очень распространена в Баварии.', 'This name is very common in Bavaria.'),
      ex('Es ist eine [[verbreitete]] Meinung, dass Deutsch schwer ist.', 'Распространено мнение, что немецкий трудный.', 'It’s a widely held view that German is difficult.')
    ], [['weit verbreitet', 'широко распространённый', 'widespread'], ['eine verbreitete Krankheit', 'распространённая болезнь', 'a common disease'], ['ein verbreiteter Irrtum', 'распространённое заблуждение', 'a common misconception']]),
    W('w9-vollstaendig', 'adj', 'vollständig', 'B2', 'полный', 'complete, full', [
      ex('Bitte füllen Sie das Formular [[vollständig]] aus.', 'Пожалуйста, заполните бланк полностью.', 'Please fill in the form completely.'),
      ex('Nach der Operation ist er [[vollständig]] gesund geworden.', 'После операции он полностью выздоровел.', 'He made a full recovery after the operation.')
    ], [['der vollständige Name', 'полное имя', 'the full name'], ['eine vollständige Liste', 'полный список', 'a complete list'], ['vollständig zerstört', 'полностью разрушенный', 'completely destroyed']]),
    W('w9-vorhanden', 'adj', 'vorhanden', 'B2', 'имеющийся в наличии', 'available, existing', [
      ex('Parkplätze sind ausreichend [[vorhanden]].', 'Парковочных мест достаточно.', 'There are plenty of parking spaces available.'),
      ex('Wir arbeiten mit dem [[vorhandenen]] Material.', 'Мы работаем с тем материалом, что есть.', 'We work with the material we have.')
    ], [['reichlich vorhanden', 'в избытке', 'available in abundance'], ['die vorhandenen Mittel', 'имеющиеся средства', 'the available funds'], ['noch vorhanden sein', 'ещё иметься', 'to be still there']]),
    W('w9-wesentlich', 'adj', 'wesentlich', 'B2', 'существенный; значительно', 'essential; considerably', [
      ex('Der neue Akku hält [[wesentlich]] länger.', 'Новый аккумулятор держит значительно дольше.', 'The new battery lasts considerably longer.'),
      ex('Der Text enthält alle [[wesentlichen]] Punkte.', 'Текст содержит все существенные моменты.', 'The text contains all the essential points.')
    ], [['im Wesentlichen', 'в основном', 'essentially'], ['ein wesentlicher Unterschied', 'существенная разница', 'a major difference'], ['wesentlich besser', 'значительно лучше', 'considerably better']]),
    W('w9-zufaellig', 'adj', 'zufällig', 'B1', 'случайный', 'accidental, by chance', [
      ex('Ich habe sie [[zufällig]] im Supermarkt getroffen.', 'Я случайно встретил её в супермаркете.', 'I bumped into her in the supermarket.'),
      ex('Hast du [[zufällig]] ein Ladegerät dabei?', 'У тебя случайно нет с собой зарядки?', 'Do you happen to have a charger on you?')
    ], [['rein zufällig', 'чисто случайно', 'purely by chance'], ['eine zufällige Entdeckung', 'случайное открытие', 'a chance discovery'], ['zufällig hören', 'случайно услышать', 'to happen to hear']]),
    W('w9-zugaenglich', 'adj', 'zugänglich', 'C1', 'доступный', 'accessible, available', [
      ex('Das Archiv ist für alle [[zugänglich]].', 'Архив доступен для всех.', 'The archive is open to everyone.'),
      ex('Der Strand ist nur zu Fuß [[zugänglich]].', 'На пляж можно попасть только пешком.', 'The beach is only accessible on foot.')
    ], [['öffentlich zugänglich', 'общедоступный', 'open to the public'], ['schwer zugänglich', 'труднодоступный', 'hard to get to'], ['etwas zugänglich machen', 'сделать доступным', 'to make something accessible']]),
    W('w9-zulaessig', 'adj', 'zulässig', 'C1', 'допустимый, разрешённый', 'permitted, permissible', [
      ex('Handgepäck ist nur bis acht Kilo [[zulässig]].', 'Ручная кладь допускается только до восьми килограммов.', 'Hand luggage is only allowed up to eight kilos.'),
      ex('Wörterbücher sind in der Prüfung nicht [[zulässig]].', 'Словари на экзамене не разрешены.', 'Dictionaries aren’t permitted in the exam.')
    ], [['die zulässige Höchstgeschwindigkeit', 'максимально допустимая скорость', 'the speed limit'], ['rechtlich zulässig', 'допустимый по закону', 'legally permissible'], ['gerade noch zulässig', 'на грани допустимого', 'only just permissible']]),
    W('w9-zweifelhaft', 'adj', 'zweifelhaft', 'C1', 'сомнительный', 'doubtful, dubious', [
      ex('Ob er kommt, ist [[zweifelhaft]].', 'Придёт ли он — сомнительно.', 'It’s doubtful whether he’ll come.'),
      ex('Die Firma hat einen [[zweifelhaften]] Ruf.', 'У фирмы сомнительная репутация.', 'The company has a dubious reputation.')
    ], [['ein zweifelhaftes Vergnügen', 'сомнительное удовольствие', 'a dubious pleasure'], ['von zweifelhafter Qualität', 'сомнительного качества', 'of doubtful quality'], ['ein zweifelhaftes Angebot', 'сомнительное предложение', 'a dubious offer']])
  ] });

  topic({ id: 'b2_core_adverbs', name: 'How Much & How Sure', level: 'b2', desc: 'Adverbs of degree, time and certainty: äußerst, vermutlich, tatsächlich, derzeit, letztendlich.', scenario: { ru: 'мы строим догадки о том, что случилось с соседом. Я говорю, насколько я в чём уверен.', en: 'We guess what has happened to a neighbour. I say how sure I am about each idea.' } });
  GT.register({ tab: 'words', topic: 'b2_core_adverbs', items: [
    W('w9-anfangs', 'adv', 'anfangs', 'B2', 'вначале, поначалу', 'at first, initially', [
      ex('[[Anfangs]] habe ich kein Wort verstanden.', 'Поначалу я не понимал ни слова.', 'At first I didn’t understand a word.'),
      ex('Der [[anfangs]] so ruhige Nachbar entpuppte sich als Partylöwe.', 'Поначалу такой тихий сосед оказался любителем вечеринок.', 'The neighbour, so quiet at first, turned out to be a party animal.')
    ], [['anfangs skeptisch sein', 'поначалу сомневаться', 'to be sceptical at first'], ['wie anfangs vermutet', 'как предполагалось вначале', 'as initially suspected'], ['anfangs schwierig', 'поначалу трудно', 'difficult at first']]),
    W('w9-anscheinend', 'adv', 'anscheinend', 'B2', 'по-видимому, похоже', 'apparently', [
      ex('Es ist [[anscheinend]] niemand zu Hause.', 'Похоже, никого нет дома.', 'Apparently nobody’s in.'),
      ex('[[Anscheinend]] hat er meine Nachricht nicht gelesen.', 'Похоже, он не прочитал моё сообщение.', 'He doesn’t seem to have read my message.')
    ], [['anscheinend nicht', 'видимо, нет', 'apparently not'], ['anscheinend vergessen haben', 'видимо, забыть', 'to have apparently forgotten'], ['anscheinend krank sein', 'по-видимому, болеть', 'to be apparently ill']]),
    W('w9-anschliessend', 'adv', 'anschließend', 'B2', 'затем, после этого', 'afterwards, then', [
      ex('Wir gehen ins Kino und [[anschließend]] etwas trinken.', 'Мы идём в кино, а потом куда-нибудь выпить.', 'We’re going to the cinema and then for a drink.'),
      ex('Es gibt einen Vortrag mit [[anschließender]] Diskussion.', 'Будет доклад с последующей дискуссией.', 'There’ll be a talk followed by a discussion.')
    ], [['direkt anschließend', 'сразу после этого', 'immediately afterwards'], ['die anschließende Feier', 'последующий праздник', 'the party afterwards'], ['anschließend gut umrühren', 'затем хорошо перемешать', 'then stir well']]),
    W('w9-aeusserst', 'adv', 'äußerst', 'B2', 'крайне, чрезвычайно', 'extremely', [
      ex('Die Straßen sind heute [[äußerst]] glatt.', 'Дороги сегодня крайне скользкие.', 'The roads are extremely icy today.'),
      ex('Sie reagierte [[äußerst]] gelassen.', 'Она отреагировала крайне спокойно.', 'She reacted extremely calmly.')
    ], [['äußerst selten', 'крайне редко', 'extremely rarely'], ['äußerst wichtig', 'чрезвычайно важно', 'extremely important'], ['äußerst ungern', 'крайне неохотно', 'most reluctantly']]),
    W('w9-demnaechst', 'adv', 'demnächst', 'B2', 'в скором времени', 'soon, shortly', [
      ex('Hier eröffnet [[demnächst]] eine Bäckerei.', 'Здесь скоро откроется пекарня.', 'A bakery is opening here soon.'),
      ex('Wir sollten uns [[demnächst]] mal treffen.', 'Нам надо бы как-нибудь на днях встретиться.', 'We ought to meet up some time soon.')
    ], [['demnächst erscheinen', 'скоро выйти', 'to be published soon'], ['demnächst im Kino', 'скоро в кинотеатрах', 'coming soon to cinemas'], ['demnächst umziehen', 'скоро переехать', 'to be moving soon']]),
    W('w9-derzeit', 'adv', 'derzeit', 'B2', 'в настоящее время', 'at present, currently', [
      ex('Das Museum ist [[derzeit]] geschlossen.', 'Музей сейчас закрыт.', 'The museum is currently closed.'),
      ex('[[Derzeit]] arbeiten hier vierzig Leute.', 'В настоящее время здесь работает сорок человек.', 'Forty people work here at present.')
    ], [['derzeit nicht verfügbar', 'сейчас недоступно', 'currently unavailable'], ['derzeit gültig', 'действующий в настоящее время', 'currently valid'], ['wie es derzeit aussieht', 'судя по нынешней ситуации', 'as things stand at present']]),
    W('w9-einigermassen', 'adv', 'einigermaßen', 'B2', 'более или менее', 'reasonably, fairly', [
      ex('Nach zwei Tagen im Bett geht es mir wieder [[einigermaßen]].', 'После двух дней в постели мне уже более-менее.', 'After two days in bed I’m feeling more or less all right again.'),
      ex('Das Zimmer ist klein, aber [[einigermaßen]] sauber.', 'Комната маленькая, но более-менее чистая.', 'The room is small but reasonably clean.')
    ], [['einigermaßen zufrieden', 'более-менее довольный', 'reasonably satisfied'], ['einigermaßen gut', 'более-менее хорошо', 'reasonably well'], ['einigermaßen überrascht', 'несколько удивлённый', 'somewhat surprised']]),
    W('w9-gluecklicherweise', 'adv', 'glücklicherweise', 'B2', 'к счастью', 'fortunately', [
      ex('[[Glücklicherweise]] wurde niemand verletzt.', 'К счастью, никто не пострадал.', 'Fortunately nobody was hurt.'),
      ex('Ich hatte [[glücklicherweise]] einen Schirm dabei.', 'К счастью, у меня был с собой зонт.', 'Luckily I had an umbrella with me.')
    ], [['glücklicherweise rechtzeitig', 'к счастью, вовремя', 'fortunately in time'], ['glücklicherweise nicht', 'к счастью, нет', 'fortunately not'], ['glücklicherweise versichert sein', 'к счастью, быть застрахованным', 'to be insured, fortunately']]),
    W('w9-halbwegs', 'adv', 'halbwegs', 'B2', 'более-менее, сносно', 'halfway, reasonably', [
      ex('Gibt es hier ein [[halbwegs]] günstiges Hotel?', 'Здесь есть хоть сколько-нибудь недорогой отель?', 'Is there a reasonably cheap hotel here?'),
      ex('Der Plan klingt [[halbwegs]] vernünftig.', 'План звучит более-менее разумно.', 'The plan sounds reasonably sensible.')
    ], [['halbwegs normal', 'более-менее нормальный', 'halfway normal'], ['halbwegs pünktlich', 'более-менее вовремя', 'more or less on time'], ['halbwegs funktionieren', 'кое-как работать', 'to more or less work']]),
    W('w9-hauptsaechlich', 'adv', 'hauptsächlich', 'B2', 'главным образом', 'mainly', [
      ex('Ich fahre [[hauptsächlich]] mit dem Rad zur Arbeit.', 'На работу я езжу в основном на велосипеде.', 'I mainly cycle to work.'),
      ex('Die Kunden sind [[hauptsächlich]] Touristen.', 'Клиенты — главным образом туристы.', 'The customers are mainly tourists.')
    ], [['hauptsächlich aus Holz bestehen', 'состоять в основном из дерева', 'to be made mainly of wood'], ['sich hauptsächlich beschäftigen mit', 'заниматься в основном (чем-либо)', 'to deal mainly with'], ['hauptsächlich deshalb', 'главным образом поэтому', 'mainly for that reason']]),
    W('w9-heutzutage', 'adv', 'heutzutage', 'B2', 'в наше время', 'nowadays', [
      ex('[[Heutzutage]] schreibt kaum noch jemand Briefe.', 'В наше время уже почти никто не пишет писем.', 'Hardly anyone writes letters nowadays.'),
      ex('Ohne Handy geht [[heutzutage]] gar nichts mehr.', 'Сегодня без телефона никуда.', 'You can’t do anything without a phone these days.')
    ], [['die Jugend heutzutage', 'нынешняя молодёжь', 'young people nowadays'], ['heutzutage üblich', 'принято в наше время', 'common nowadays'], ['heutzutage selten', 'в наше время редкость', 'rare nowadays']]),
    W('w9-hoechstens', 'adv', 'höchstens', 'B1', 'самое большее, максимум', 'at most', [
      ex('Das dauert [[höchstens]] zehn Minuten.', 'Это займёт максимум десять минут.', 'It’ll take ten minutes at most.'),
      ex('Fleisch esse ich [[höchstens]] einmal pro Woche.', 'Мясо я ем не чаще раза в неделю.', 'I eat meat once a week at most.')
    ], [['höchstens zwei Personen', 'максимум два человека', 'two people at most'], ['höchstens eine Stunde', 'не больше часа', 'an hour at the most'], ['wenn überhaupt, dann höchstens', 'если вообще, то разве что', 'if at all, then at most']]),
    W('w9-insbesondere', 'adv', 'insbesondere', 'C1', 'в особенности', 'in particular, especially', [
      ex('Kritik kam [[insbesondere]] von den Eltern.', 'Критика исходила прежде всего от родителей.', 'Criticism came from the parents in particular.'),
      ex('Der Süden, [[insbesondere]] die Küste, ist sehr trocken.', 'Юг, в особенности побережье, очень засушлив.', 'The south, especially the coast, is very dry.')
    ], [['insbesondere dann, wenn', 'особенно тогда, когда', 'especially when'], ['insbesondere bei Kindern', 'в особенности у детей', 'particularly in children'], ['insbesondere deshalb', 'особенно поэтому', 'for this reason in particular']]),
    W('w9-jederzeit', 'adv', 'jederzeit', 'B2', 'в любое время', 'at any time', [
      ex('Sie können mich [[jederzeit]] anrufen.', 'Вы можете звонить мне в любое время.', 'You can ring me at any time.'),
      ex('Das Abo ist [[jederzeit]] kündbar.', 'Подписку можно отменить в любой момент.', 'You can cancel the subscription at any time.')
    ], [['jederzeit erreichbar', 'доступен в любое время', 'available at any time'], ['jederzeit willkommen', 'желанный гость в любое время', 'welcome any time'], ['jederzeit möglich', 'возможно в любой момент', 'possible at any time']]),
    W('w9-keinesfalls', 'adv', 'keinesfalls', 'C1', 'ни в коем случае; отнюдь не', 'under no circumstances; by no means', [
      ex('Den Hund [[keinesfalls]] im heißen Auto lassen!', 'Ни в коем случае не оставлять собаку в жаркой машине!', 'Never leave the dog in a hot car!'),
      ex('Das ist [[keinesfalls]] meine Schuld.', 'Это никоим образом не моя вина.', 'This is by no means my fault.')
    ], [['keinesfalls vergessen', 'ни в коем случае не забыть', 'on no account forget'], ['keinesfalls sicher', 'отнюдь не наверняка', 'by no means certain'], ['keinesfalls akzeptabel', 'совершенно неприемлемо', 'by no means acceptable']]),
    W('w9-letztendlich', 'adv', 'letztendlich', 'B2', 'в конечном счёте', 'in the end, ultimately', [
      ex('[[Letztendlich]] musst du das selbst entscheiden.', 'В конечном счёте решать тебе самому.', 'Ultimately you have to decide for yourself.'),
      ex('Wir haben lange gesucht und [[letztendlich]] doch die erste Wohnung genommen.', 'Мы долго искали и в итоге всё-таки взяли первую квартиру.', 'We searched for ages and in the end took the first flat after all.')
    ], [['letztendlich doch', 'в итоге всё-таки', 'after all'], ['letztendlich entscheiden', 'в конечном счёте решить', 'to decide in the end'], ['was letztendlich zählt', 'что в конечном счёте важно', 'what counts in the end']]),
    W('w9-mindestens', 'adv', 'mindestens', 'B1', 'как минимум, не менее', 'at least', [
      ex('Man sollte [[mindestens]] sieben Stunden schlafen.', 'Спать нужно не меньше семи часов.', 'You should sleep at least seven hours.'),
      ex('Das Haus ist [[mindestens]] hundert Jahre alt.', 'Дому как минимум сто лет.', 'The house is at least a hundred years old.')
    ], [['mindestens einmal', 'как минимум один раз', 'at least once'], ['mindestens genauso gut', 'как минимум не хуже', 'at least as good'], ['mindestens haltbar bis', 'годен до', 'best before']]),
    W('w9-moeglicherweise', 'adv', 'möglicherweise', 'B2', 'возможно', 'possibly', [
      ex('[[Möglicherweise]] komme ich eine Stunde später.', 'Возможно, я приду на час позже.', 'I may possibly be an hour late.'),
      ex('Der Fehler liegt [[möglicherweise]] am Kabel.', 'Возможно, дело в кабеле.', 'The cable may be to blame.')
    ], [['möglicherweise falsch', 'возможно, неверно', 'possibly wrong'], ['möglicherweise gefährlich', 'возможно, опасно', 'potentially dangerous'], ['möglicherweise auch', 'возможно, также', 'possibly also']]),
    W('w9-moeglichst', 'adv', 'möglichst', 'B2', 'по возможности; как можно', 'as … as possible; if possible', [
      ex('Antworte bitte [[möglichst]] schnell.', 'Ответь, пожалуйста, как можно быстрее.', 'Please reply as quickly as possible.'),
      ex('Er wollte [[möglichst]] wenig auffallen.', 'Он хотел как можно меньше привлекать внимание.', 'He wanted to attract as little attention as possible.')
    ], [['möglichst bald', 'как можно скорее', 'as soon as possible'], ['möglichst viele', 'как можно больше', 'as many as possible'], ['möglichst ohne Stress', 'по возможности без стресса', 'without stress if possible']]),
    W('w9-momentan', 'adv', 'momentan', 'B2', 'в данный момент', 'at the moment', [
      ex('[[Momentan]] habe ich sehr viel zu tun.', 'Сейчас у меня очень много дел.', 'I’ve got a lot on at the moment.'),
      ex('Das ist nur ein [[momentanes]] Problem.', 'Это лишь временная проблема.', 'It’s only a temporary problem.')
    ], [['momentan nicht möglich', 'сейчас невозможно', 'not possible at the moment'], ['die momentane Situation', 'нынешняя ситуация', 'the current situation'], ['momentan arbeitslos', 'сейчас без работы', 'unemployed at the moment']]),
    W('w9-nirgendwo', 'adv', 'nirgendwo', 'B1', 'нигде', 'nowhere, not anywhere', [
      ex('Ich kann meine Brille [[nirgendwo]] finden.', 'Я нигде не могу найти очки.', 'I can’t find my glasses anywhere.'),
      ex('[[Nirgendwo]] schmeckt das Brot so gut wie hier.', 'Нигде хлеб не бывает таким вкусным, как здесь.', 'Nowhere does bread taste as good as here.')
    ], [['nirgendwo sonst', 'больше нигде', 'nowhere else'], ['nirgendwo hingehören', 'нигде не чувствовать себя своим', 'to belong nowhere'], ['fast nirgendwo', 'почти нигде', 'almost nowhere']]),
    W('w9-notfalls', 'adv', 'notfalls', 'B2', 'в крайнем случае', 'if need be', [
      ex('[[Notfalls]] schlafen wir im Auto.', 'В крайнем случае переночуем в машине.', 'If need be, we’ll sleep in the car.'),
      ex('Er würde seine Meinung [[notfalls]] auch vor Gericht verteidigen.', 'В случае необходимости он отстаивал бы своё мнение и в суде.', 'If necessary he’d defend his view in court.')
    ], [['notfalls auch allein', 'если надо, то и в одиночку', 'alone if need be'], ['notfalls die Polizei rufen', 'в крайнем случае вызвать полицию', 'to call the police if necessary'], ['notfalls zu Fuß', 'в крайнем случае пешком', 'on foot if need be']]),
    W('w9-regelrecht', 'adv', 'regelrecht', 'C1', 'прямо-таки, настоящий', 'downright, really', [
      ex('Die Fans haben den Laden [[regelrecht]] gestürmt.', 'Фанаты буквально взяли магазин штурмом.', 'The fans quite literally stormed the shop.'),
      ex('Es entstand eine [[regelrechte]] Panik.', 'Началась настоящая паника.', 'There was outright panic.')
    ], [['regelrecht besessen', 'прямо-таки одержимый', 'downright obsessed'], ['ein regelrechter Skandal', 'настоящий скандал', 'an outright scandal'], ['regelrecht süchtig', 'прямо-таки зависимый', 'positively addicted']]),
    W('w9-relativ', 'adv', 'relativ', 'B1', 'относительно, довольно', 'relatively, fairly', [
      ex('Die Miete ist hier [[relativ]] niedrig.', 'Аренда здесь относительно низкая.', 'Rents are relatively low here.'),
      ex('Erfolg ist [[relativ]].', 'Успех — понятие относительное.', 'Success is relative.')
    ], [['relativ einfach', 'относительно просто', 'relatively simple'], ['relativ häufig', 'довольно часто', 'fairly often'], ['relativ gesehen', 'относительно говоря', 'relatively speaking']]),
    W('w9-seltsamerweise', 'adv', 'seltsamerweise', 'C1', 'как ни странно', 'strangely enough', [
      ex('[[Seltsamerweise]] hat niemand den Alarm gehört.', 'Как ни странно, никто не слышал сигнализации.', 'Strangely enough, nobody heard the alarm.'),
      ex('Der Hund mag [[seltsamerweise]] keine Wurst.', 'Как ни странно, собака не любит колбасу.', 'Oddly enough, the dog doesn’t like sausage.')
    ], [['seltsamerweise nie', 'как ни странно, никогда', 'strangely, never'], ['seltsamerweise trotzdem', 'как ни странно, всё равно', 'strangely enough, still'], ['seltsamerweise ruhig', 'как ни странно, спокойный', 'strangely enough, calm']]),
    W('w9-sicherlich', 'adv', 'sicherlich', 'B2', 'наверняка, конечно', 'certainly, surely', [
      ex('Das war [[sicherlich]] nicht seine Absicht.', 'Это наверняка не входило в его намерения.', 'That surely wasn’t his intention.'),
      ex('Sie haben [[sicherlich]] schon davon gehört.', 'Вы, конечно, уже об этом слышали.', 'You’ve no doubt heard about it already.')
    ], [['sicherlich richtig', 'безусловно верно', 'certainly correct'], ['sicherlich nicht', 'конечно, нет', 'certainly not'], ['sicherlich einer der besten', 'безусловно один из лучших', 'certainly one of the best']]),
    W('w9-sozusagen', 'adv', 'sozusagen', 'B2', 'так сказать', 'so to speak', [
      ex('Er ist [[sozusagen]] mein zweiter Vater.', 'Он мне, так сказать, второй отец.', 'He’s my second father, so to speak.'),
      ex('Das Café ist [[sozusagen]] mein Büro.', 'Это кафе — так сказать, мой офис.', 'The café is my office, as it were.')
    ], [['sozusagen über Nacht', 'так сказать, за одну ночь', 'overnight, so to speak'], ['sozusagen als Test', 'так сказать, на пробу', 'as a test, so to speak'], ['sozusagen nebenbei', 'так сказать, между делом', 'on the side, as it were']]),
    W('w9-spaetestens', 'adv', 'spätestens', 'B1', 'не позднее', 'at the latest', [
      ex('Ich bin [[spätestens]] um zehn zurück.', 'Я вернусь не позднее десяти.', 'I’ll be back by ten at the latest.'),
      ex('[[Spätestens]] jetzt hätte er sich entschuldigen müssen.', 'Уж теперь-то он должен был извиниться.', 'By this point at the latest he should have apologised.')
    ], [['spätestens bis Freitag', 'не позднее пятницы', 'by Friday at the latest'], ['spätestens dann', 'уж тогда-то точно', 'by then at the latest'], ['spätestens in einer Woche', 'не позднее чем через неделю', 'in a week at the latest']]),
    W('w9-stets', 'adv', 'stets', 'B2', 'всегда, неизменно', 'always', [
      ex('Sie war [[stets]] freundlich zu uns.', 'Она всегда была приветлива с нами.', 'She was always friendly to us.'),
      ex('Er erledigte seine Aufgaben [[stets]] zu unserer vollen Zufriedenheit.', 'Он всегда выполнял свои задачи к нашему полному удовлетворению.', 'He always carried out his duties to our complete satisfaction.')
    ], [['stets bemüht sein', 'всегда стараться', 'to always make an effort'], ['stets pünktlich', 'всегда пунктуальный', 'always on time'], ['wie stets', 'как всегда', 'as always']]),
    W('w9-tatsaechlich', 'adv', 'tatsächlich', 'B1', 'действительно, на самом деле', 'actually, really', [
      ex('Er hat [[tatsächlich]] beim ersten Mal bestanden.', 'Он действительно сдал с первого раза.', 'He actually passed first time.'),
      ex('Die [[tatsächlichen]] Kosten lagen viel höher.', 'Реальные расходы были гораздо выше.', 'The actual costs were much higher.')
    ], [['die tatsächliche Lage', 'реальное положение', 'the actual situation'], ['tatsächlich passieren', 'произойти на самом деле', 'to actually happen'], ['ob das tatsächlich stimmt', 'правда ли это на самом деле', 'whether it’s really true']]),
    W('w9-teilweise', 'adv', 'teilweise', 'B2', 'частично', 'partly', [
      ex('Die Straße ist [[teilweise]] gesperrt.', 'Улица частично перекрыта.', 'The road is partly closed.'),
      ex('Das Haus wurde im Krieg [[teilweise]] zerstört.', 'Во время войны дом был частично разрушен.', 'The house was partly destroyed in the war.')
    ], [['nur teilweise richtig', 'верно лишь отчасти', 'only partly correct'], ['teilweise bewölkt', 'переменная облачность', 'partly cloudy'], ['teilweise erfolgreich', 'частично успешный', 'partly successful']]),
    W('w9-ungern', 'adv', 'ungern', 'B2', 'неохотно', 'reluctantly', [
      ex('Ich fahre nur [[ungern]] nachts Auto.', 'Я неохотно вожу ночью.', 'I don’t like driving at night.'),
      ex('Sie gibt [[ungern]] zu, dass sie Hilfe braucht.', 'Она неохотно признаёт, что ей нужна помощь.', 'She doesn’t like to admit that she needs help.')
    ], [['äußerst ungern', 'крайне неохотно', 'most reluctantly'], ['ungern allein sein', 'не любить быть одному', 'to dislike being alone'], ['etwas ungern hören', 'неохотно слышать что-либо', 'to dislike hearing something']]),
    W('w9-vermutlich', 'adv', 'vermutlich', 'B2', 'вероятно, предположительно', 'presumably, probably', [
      ex('[[Vermutlich]] steckt er im Stau.', 'Вероятно, он застрял в пробке.', 'He’s probably stuck in traffic.'),
      ex('Der [[vermutliche]] Täter ist auf der Flucht.', 'Предполагаемый преступник в бегах.', 'The suspected offender is on the run.')
    ], [['vermutlich ja', 'вероятно, да', 'presumably so'], ['die vermutliche Ursache', 'предполагаемая причина', 'the probable cause'], ['vermutlich vergessen', 'вероятно, забытый', 'presumably forgotten']]),
    W('w9-vorhin', 'adv', 'vorhin', 'B1', 'только что, недавно', 'earlier, just now', [
      ex('[[Vorhin]] war der Schlüssel noch hier!', 'Только что ключ ещё был здесь!', 'The key was here a moment ago!'),
      ex('Was hast du [[vorhin]] am Telefon gesagt?', 'Что ты сказал недавно по телефону?', 'What did you say on the phone earlier?')
    ], [['der Anruf von vorhin', 'недавний звонок', 'the call from earlier'], ['wie vorhin gesagt', 'как я только что сказал', 'as I said earlier'], ['gerade vorhin', 'только что', 'just now']]),
    W('w9-weitaus', 'adv', 'weitaus', 'C1', 'гораздо, намного', 'far, much', [
      ex('Das Buch ist [[weitaus]] spannender als der Film.', 'Книга гораздо увлекательнее фильма.', 'The book is far more exciting than the film.'),
      ex('Der [[weitaus]] größte Teil des Geldes ging an Schulen.', 'Подавляющая часть денег пошла школам.', 'By far the largest part of the money went to schools.')
    ], [['weitaus mehr', 'гораздо больше', 'far more'], ['weitaus besser', 'намного лучше', 'far better'], ['weitaus häufiger', 'гораздо чаще', 'far more often']]),
    W('w9-weiterhin', 'adv', 'weiterhin', 'B2', 'по-прежнему, и дальше', 'still, continue to', [
      ex('Es bleibt [[weiterhin]] kalt.', 'По-прежнему будет холодно.', 'It will stay cold.'),
      ex('Ich wünsche dir [[weiterhin]] viel Erfolg!', 'Желаю тебе дальнейших успехов!', 'I wish you continued success!')
    ], [['weiterhin gültig', 'по-прежнему действительный', 'still valid'], ['weiterhin arbeiten', 'продолжать работать', 'to continue working'], ['weiterhin alles Gute', 'и дальше всего хорошего', 'all the best for the future']]),
    W('w9-zeitweise', 'adv', 'zeitweise', 'B2', 'временами', 'at times, temporarily', [
      ex('[[Zeitweise]] lebten wir zu sechst in zwei Zimmern.', 'Временами мы жили вшестером в двух комнатах.', 'At times six of us lived in two rooms.'),
      ex('Die Website war [[zeitweise]] nicht erreichbar.', 'Сайт временами был недоступен.', 'The website was down at times.')
    ], [['zeitweise Regen', 'временами дождь', 'rain at times'], ['zeitweise gesperrt', 'временно закрытый', 'temporarily closed'], ['nur zeitweise', 'лишь временами', 'only at times']]),
    W('w9-ziemlich', 'adv', 'ziemlich', 'B1', 'довольно', 'quite, pretty', [
      ex('Ich bin [[ziemlich]] müde.', 'Я довольно сильно устал.', 'I’m pretty tired.'),
      ex('Das war ein [[ziemlicher]] Schock für uns.', 'Для нас это был изрядный шок.', 'It was quite a shock for us.')
    ], [['ziemlich sicher', 'почти уверен', 'pretty sure'], ['ziemlich viel', 'довольно много', 'quite a lot'], ['so ziemlich alles', 'почти всё', 'pretty much everything']]),
    W('w9-zweifellos', 'adv', 'zweifellos', 'B2', 'несомненно', 'undoubtedly', [
      ex('Sie ist [[zweifellos]] die beste Spielerin im Team.', 'Она, несомненно, лучший игрок в команде.', 'She’s undoubtedly the best player in the team.'),
      ex('Das war [[zweifellos]] ein Fehler.', 'Это, несомненно, была ошибка.', 'That was undoubtedly a mistake.')
    ], [['zweifellos richtig', 'несомненно верно', 'undoubtedly correct'], ['zweifellos zu den Besten gehören', 'несомненно, входить в число лучших', 'to be undoubtedly among the best'], ['zweifellos beeindruckend', 'несомненно впечатляющий', 'undoubtedly impressive']]),
    W('w9-zwischendurch', 'adv', 'zwischendurch', 'B2', 'в промежутке, между делом', 'in between, now and then', [
      ex('[[Zwischendurch]] esse ich gern Nüsse.', 'В перерывах я люблю есть орехи.', 'I like eating nuts between meals.'),
      ex('Wir haben sechs Stunden gelernt und [[zwischendurch]] nur Kaffee getrunken.', 'Мы занимались шесть часов и в перерывах только пили кофе.', 'We studied for six hours and only stopped for coffee.')
    ], [['zwischendurch eine Pause machen', 'время от времени делать перерыв', 'to take a break now and then'], ['ein Snack für zwischendurch', 'перекус на ходу', 'a snack between meals'], ['zwischendurch mal lüften', 'время от времени проветривать', 'to air the room now and then']])
  ] });

  topic({ id: 'b2_core_linking', name: 'Linking Words', level: 'b2', desc: 'Connecting ideas in speech and writing: dennoch, somit, sofern, aufgrund, angesichts.', scenario: { ru: 'я высказываю мнение о жизни в большом городе. Ты возражаешь, а я связываю свои доводы в цельный ответ.', en: 'I give my opinion on life in a big city. You object, and I link my arguments into one clear answer.' } });
  GT.register({ tab: 'words', topic: 'b2_core_linking', items: [
    W('w9-andererseits', 'adv', 'andererseits', 'B1', 'с другой стороны', 'on the other hand', [
      ex('Die Wohnung ist teuer, [[andererseits]] liegt sie super.', 'Квартира дорогая, с другой стороны, расположена отлично.', 'The flat is expensive; on the other hand, it’s in a great location.'),
      ex('Einerseits will ich ausgehen, [[andererseits]] bin ich müde.', 'С одной стороны, хочется куда-нибудь пойти, с другой — я устал.', 'On the one hand I want to go out, on the other I’m tired.')
    ], [['einerseits … andererseits', 'с одной стороны … с другой стороны', 'on the one hand … on the other'], ['andererseits aber', 'но с другой стороны', 'but on the other hand'], ['andererseits verständlich', 'с другой стороны, понятно', 'on the other hand understandable']]),
    W('w9-ansonsten', 'adv', 'ansonsten', 'B2', 'в остальном; иначе', 'otherwise, apart from that', [
      ex('Der Flug hatte Verspätung, [[ansonsten]] lief alles gut.', 'Рейс задержался, в остальном всё прошло хорошо.', 'The flight was late, but otherwise everything went well.'),
      ex('Zieh dich warm an, [[ansonsten]] wirst du krank.', 'Оденься теплее, иначе заболеешь.', 'Wrap up warm, otherwise you’ll get ill.')
    ], [['ansonsten gesund', 'в остальном здоров', 'otherwise healthy'], ['ansonsten nichts Neues', 'в остальном ничего нового', 'apart from that, nothing new'], ['ansonsten alles bestens', 'в остальном всё отлично', 'otherwise everything’s fine']]),
    W('w9-bestenfalls', 'adv', 'bestenfalls', 'C1', 'в лучшем случае', 'at best', [
      ex('Das ist [[bestenfalls]] eine Notlösung.', 'Это в лучшем случае временный выход.', 'It’s a stopgap at best.'),
      ex('[[Bestenfalls]] sind wir um Mitternacht da.', 'В лучшем случае мы будем там к полуночи.', 'At best we’ll be there by midnight.')
    ], [['bestenfalls mittelmäßig', 'в лучшем случае посредственный', 'mediocre at best'], ['bestenfalls nutzlos', 'в лучшем случае бесполезно', 'useless at best'], ['bestenfalls ein paar Euro', 'в лучшем случае пара евро', 'a few euros at best']]),
    W('w9-daraufhin', 'adv', 'daraufhin', 'B2', 'после этого, в ответ на это', 'as a result, thereupon', [
      ex('Er beschwerte sich laut, und [[daraufhin]] kam der Chef.', 'Он громко пожаловался, и тогда пришёл начальник.', 'He complained loudly, whereupon the manager came.'),
      ex('Die Firma ging pleite. [[Daraufhin]] zog die Familie um.', 'Фирма обанкротилась. После этого семья переехала.', 'The company went bankrupt. As a result the family moved.')
    ], [['daraufhin kündigen', 'после этого уволиться', 'to resign as a result'], ['daraufhin beschließen', 'вследствие этого решить', 'to decide as a result'], ['daraufhin antworten', 'ответить на это', 'to say in reply']]),
    W('w9-demzufolge', 'adv', 'demzufolge', 'C1', 'следовательно', 'consequently', [
      ex('Es gab keine Beweise, [[demzufolge]] wurde er freigesprochen.', 'Доказательств не было, следовательно, его оправдали.', 'There was no evidence; consequently he was acquitted.'),
      ex('Der Zug fällt aus. Wir kommen [[demzufolge]] später.', 'Поезд отменён. Следовательно, мы приедем позже.', 'The train’s been cancelled, so we’ll be late.')
    ], [['demzufolge ungültig', 'следовательно, недействительный', 'consequently invalid'], ['demzufolge notwendig', 'следовательно, необходимо', 'therefore necessary'], ['demzufolge auch', 'следовательно, и', 'consequently also']]),
    W('w9-dennoch', 'adv', 'dennoch', 'B2', 'всё же, тем не менее', 'nevertheless, still', [
      ex('Es regnete, [[dennoch]] machten sie einen Ausflug.', 'Шёл дождь, тем не менее они поехали на прогулку.', 'It was raining; nevertheless they went on a trip.'),
      ex('Die Arbeit ist hart und [[dennoch]] schön.', 'Работа тяжёлая и всё же прекрасная.', 'The work is hard and yet rewarding.')
    ], [['und dennoch', 'и всё же', 'and yet'], ['aber dennoch', 'но тем не менее', 'but still'], ['dennoch gelingen', 'всё же удаться', 'to succeed nevertheless']]),
    W('w9-gleichzeitig', 'adv', 'gleichzeitig', 'B1', 'одновременно', 'at the same time', [
      ex('Ich kann nicht telefonieren und [[gleichzeitig]] kochen.', 'Я не могу одновременно говорить по телефону и готовить.', 'I can’t talk on the phone and cook at the same time.'),
      ex('Der Test ist lang und [[gleichzeitig]] sehr schwer.', 'Тест длинный и вместе с тем очень трудный.', 'The test is long and very difficult at the same time.')
    ], [['gleichzeitig stattfinden', 'проходить одновременно', 'to take place at the same time'], ['alle gleichzeitig', 'все одновременно', 'all at once'], ['gleichzeitig aber auch', 'но в то же время и', 'but at the same time also']]),
    W('w9-indessen', 'adv', 'indessen', 'C1', 'тем временем; однако', 'meanwhile; however', [
      ex('Die Gäste aßen, [[indessen]] packte er die Koffer.', 'Гости ели, а он тем временем собирал чемоданы.', 'The guests were eating; meanwhile he packed the suitcases.'),
      ex('Der Plan klang gut, die Umsetzung war [[indessen]] schwierig.', 'План звучал хорошо, однако осуществить его было трудно.', 'The plan sounded good; putting it into practice, however, was difficult.')
    ], [['indessen weiterarbeiten', 'тем временем продолжать работать', 'to carry on working in the meantime'], ['indessen zeigt sich', 'между тем оказывается', 'it turns out, however'], ['niemand indessen', 'однако никто', 'nobody, however']]),
    W('w9-somit', 'adv', 'somit', 'B2', 'таким образом, тем самым', 'thus, therefore', [
      ex('Sie hat alle Prüfungen bestanden und ist [[somit]] fertig.', 'Она сдала все экзамены и тем самым закончила учёбу.', 'She has passed all her exams and is therefore finished.'),
      ex('Morgen ist Feiertag. [[Somit]] bleibt das Büro geschlossen.', 'Завтра праздник. Таким образом, офис закрыт.', 'Tomorrow is a public holiday. The office will therefore be closed.')
    ], [['und somit', 'и таким образом', 'and thus'], ['somit klar', 'таким образом, ясно', 'thus clear'], ['somit entfallen', 'тем самым отпасть', 'to be dropped as a result']]),
    W('w9-stattdessen', 'adv', 'stattdessen', 'B2', 'вместо этого', 'instead', [
      ex('Der Film war ausverkauft, [[stattdessen]] gingen wir essen.', 'Билеты в кино закончились, вместо этого мы пошли поесть.', 'The film was sold out, so we went for a meal instead.'),
      ex('Nimm nicht den Aufzug, geh [[stattdessen]] zu Fuß.', 'Не езди на лифте, лучше пройдись пешком.', 'Don’t take the lift, walk instead.')
    ], [['sondern stattdessen', 'а вместо этого', 'but instead'], ['stattdessen vorschlagen', 'предложить взамен', 'to suggest instead'], ['stattdessen lieber', 'лучше вместо этого', 'rather, instead']]),
    W('w9-unterdessen', 'adv', 'unterdessen', 'C1', 'тем временем', 'meanwhile', [
      ex('Ich decke den Tisch, du kannst [[unterdessen]] den Salat machen.', 'Я накрою на стол, а ты тем временем сделай салат.', 'I’ll lay the table; you can make the salad in the meantime.'),
      ex('[[Unterdessen]] war es dunkel geworden.', 'Тем временем стемнело.', 'Meanwhile it had got dark.')
    ], [['unterdessen warten', 'тем временем ждать', 'to wait in the meantime'], ['unterdessen einkaufen', 'тем временем сходить за покупками', 'to do the shopping in the meantime'], ['unterdessen weitergehen', 'тем временем продолжаться', 'to continue meanwhile']]),
    W('w9-vielmehr', 'adv', 'vielmehr', 'C1', 'скорее, напротив', 'rather', [
      ex('Er ist nicht faul, [[vielmehr]] fehlt ihm die Motivation.', 'Он не ленив, скорее ему не хватает мотивации.', 'He isn’t lazy; rather, he lacks motivation.'),
      ex('Es war kein Streit, [[vielmehr]] eine lebhafte Diskussion.', 'Это была не ссора, а скорее оживлённая дискуссия.', 'It wasn’t a row but rather a lively discussion.')
    ], [['sondern vielmehr', 'а скорее', 'but rather'], ['oder vielmehr', 'или, вернее', 'or rather'], ['es geht vielmehr darum', 'речь скорее о том', 'it’s more a question of']]),
    W('w9-waehrenddessen', 'adv', 'währenddessen', 'B2', 'в это время, тем временем', 'in the meantime, meanwhile', [
      ex('Koch du die Nudeln, ich räume [[währenddessen]] auf.', 'Свари макароны, а я тем временем приберусь.', 'You cook the pasta, I’ll tidy up in the meantime.'),
      ex('Sie schlief, [[währenddessen]] fuhr er weiter.', 'Она спала, а он тем временем ехал дальше.', 'She slept while he drove on.')
    ], [['währenddessen Musik hören', 'слушать при этом музыку', 'to listen to music in the meantime'], ['währenddessen telefonieren', 'тем временем говорить по телефону', 'to be on the phone meanwhile'], ['währenddessen aufpassen', 'присматривать в это время', 'to keep an eye out meanwhile']]),
    W('w9-wiederum', 'adv', 'wiederum', 'B2', 'в свою очередь; снова', 'in turn; again', [
      ex('Sie erzählte es ihrer Schwester, die es [[wiederum]] mir erzählte.', 'Она рассказала сестре, а та, в свою очередь, мне.', 'She told her sister, who in turn told me.'),
      ex('Ich [[wiederum]] mag es lieber ruhig.', 'А я, наоборот, люблю, когда тихо.', 'I, on the other hand, prefer it quiet.')
    ], [['das wiederum', 'это, в свою очередь', 'this in turn'], ['andere wiederum', 'другие же', 'others, on the other hand'], ['das wiederum bedeutet', 'это в свою очередь означает', 'this in turn means']]),
    W('w9-falls', 'conjunction', 'falls', 'B1', 'в случае если', 'in case, if', [
      ex('[[Falls]] du Hunger hast: Im Kühlschrank ist Suppe.', 'Если проголодаешься, в холодильнике есть суп.', 'If you’re hungry, there’s soup in the fridge.'),
      ex('Nimm einen Schirm mit, [[falls]] es regnet.', 'Возьми зонт на случай дождя.', 'Take an umbrella in case it rains.')
    ], [['falls nötig', 'при необходимости', 'if necessary'], ['falls möglich', 'если возможно', 'if possible'], ['falls ja', 'если да', 'if so']]),
    W('w9-indem', 'conjunction', 'indem', 'B1', 'тем, что (способ)', 'by (doing)', [
      ex('Man lernt am besten, [[indem]] man viel liest.', 'Лучше всего учишься, когда много читаешь.', 'The best way to learn is by reading a lot.'),
      ex('Du kannst Strom sparen, [[indem]] du das Licht ausmachst.', 'Можно экономить электричество, выключая свет.', 'You can save electricity by switching the light off.')
    ], [['Zeit sparen, indem man plant', 'экономить время благодаря планированию', 'to save time by planning'], ['helfen, indem man zuhört', 'помочь тем, что слушаешь', 'to help by listening'], ['Geld sparen, indem man selbst kocht', 'экономить, готовя самому', 'to save money by cooking for oneself']]),
    W('w9-sodass', 'conjunction', 'sodass', 'B1', 'так что', 'so that, with the result that', [
      ex('Es war glatt, [[sodass]] viele zu spät kamen.', 'Было скользко, так что многие опоздали.', 'It was icy, so a lot of people were late.'),
      ex('Er sprach sehr leise, [[sodass]] ich nichts verstand.', 'Он говорил очень тихо, так что я ничего не понял.', 'He spoke very quietly, so I couldn’t understand a thing.')
    ], [['sodass es niemand merkte', 'так что никто не заметил', 'so nobody noticed'], ['sodass am Ende', 'так что в итоге', 'so that in the end'], ['sodass keiner', 'так что никто', 'so that nobody']]),
    W('w9-sofern', 'conjunction', 'sofern', 'C1', 'если, при условии что', 'provided that, if', [
      ex('Wir grillen am Samstag, [[sofern]] das Wetter mitspielt.', 'В субботу жарим шашлык, если погода позволит.', 'We’re having a barbecue on Saturday, provided the weather’s good.'),
      ex('Rauchen ist erlaubt, [[sofern]] es niemanden stört.', 'Курить можно, если это никому не мешает.', 'Smoking is allowed as long as it doesn’t bother anyone.')
    ], [['sofern möglich', 'если возможно', 'if possible'], ['sofern vorhanden', 'при наличии', 'if available'], ['sofern nicht anders vereinbart', 'если не оговорено иное', 'unless otherwise agreed']]),
    W('w9-solange', 'conjunction', 'solange', 'B1', 'пока', 'as long as', [
      ex('[[Solange]] es schneit, bleiben wir hier.', 'Пока идёт снег, мы останемся здесь.', 'We’ll stay here as long as it’s snowing.'),
      ex('Du kannst bleiben, [[solange]] du willst.', 'Можешь оставаться сколько хочешь.', 'You can stay as long as you like.')
    ], [['solange der Vorrat reicht', 'пока есть в наличии', 'while stocks last'], ['solange ich lebe', 'пока я жив', 'as long as I live'], ['solange nichts passiert', 'пока ничего не происходит', 'as long as nothing happens']]),
    W('w9-zumal', 'conjunction', 'zumal', 'C1', 'тем более что', 'especially since', [
      ex('Ich bleibe zu Hause, [[zumal]] ich noch arbeiten muss.', 'Я останусь дома, тем более что мне ещё нужно работать.', 'I’m staying at home, especially since I still have work to do.'),
      ex('Der Weg ist gefährlich, [[zumal]] im Winter.', 'Дорога опасная, особенно зимой.', 'The path is dangerous, particularly in winter.')
    ], [['zumal bei Nacht', 'особенно ночью', 'particularly at night'], ['zumal da', 'тем более что', 'especially as'], ['zumal es teuer ist', 'тем более что это дорого', 'especially since it’s expensive']]),
    W('w9-soweit', 'conjunction', 'soweit', 'C1', 'насколько', 'as far as', [
      ex('[[Soweit]] ich weiß, hat er zwei Kinder.', 'Насколько я знаю, у него двое детей.', 'As far as I know he has two children.'),
      ex('Wir helfen, [[soweit]] es uns möglich ist.', 'Мы поможем, насколько это в наших силах.', 'We’ll help as far as we can.')
    ], [['soweit ich weiß', 'насколько я знаю', 'as far as I know'], ['soweit ich mich erinnere', 'насколько я помню', 'as far as I remember'], ['soweit bekannt', 'насколько известно', 'as far as is known']]),
    W('w9-sowie', 'conjunction', 'sowie', 'B2', 'а также', 'as well as', [
      ex('Im Preis sind Frühstück [[sowie]] Parkplatz enthalten.', 'В цену входят завтрак и парковка.', 'The price includes breakfast as well as parking.'),
      ex('Eingeladen sind Eltern [[sowie]] Freunde der Schule.', 'Приглашены родители, а также друзья школы.', 'Parents as well as friends of the school are invited.')
    ], [['sowie auch', 'а также и', 'as well as'], ['Kinder sowie Erwachsene', 'дети, а также взрослые', 'children as well as adults'], ['Fragen sowie Anregungen', 'вопросы и предложения', 'questions as well as suggestions']]),
    W('w9-angesichts', 'preposition', 'angesichts', 'C1', 'ввиду, перед лицом (+ Gen.)', 'in view of', [
      ex('[[Angesichts]] der hohen Preise bleiben viele zu Hause.', 'Ввиду высоких цен многие остаются дома.', 'In view of the high prices many people are staying at home.'),
      ex('[[Angesichts]] dieser Zahlen müssen wir handeln.', 'При таких цифрах мы должны действовать.', 'In the light of these figures we have to act.')
    ], [['angesichts der Lage', 'ввиду ситуации', 'in view of the situation'], ['angesichts der Tatsache, dass', 'ввиду того, что', 'in view of the fact that'], ['angesichts des Todes', 'перед лицом смерти', 'in the face of death']]),
    W('w9-anhand', 'preposition', 'anhand', 'C1', 'на основании, с помощью (+ Gen.)', 'on the basis of, using', [
      ex('[[Anhand]] der Fotos konnte die Polizei ihn finden.', 'По фотографиям полиция смогла его найти.', 'The police were able to find him using the photos.'),
      ex('Ich erkläre das am besten [[anhand]] eines Beispiels.', 'Лучше всего я объясню это на примере.', 'It’s best if I explain this using an example.')
    ], [['anhand eines Beispiels', 'на примере', 'by means of an example'], ['anhand der Daten', 'на основании данных', 'on the basis of the data'], ['anhand folgender Kriterien', 'по следующим критериям', 'using the following criteria']]),
    W('w9-anlaesslich', 'preposition', 'anlässlich', 'C1', 'по случаю (+ Gen.)', 'on the occasion of', [
      ex('[[Anlässlich]] des Jubiläums gibt es ein großes Fest.', 'По случаю юбилея состоится большой праздник.', 'There’ll be a big celebration to mark the anniversary.'),
      ex('Der Präsident hielt [[anlässlich]] des Feiertags eine Rede.', 'Президент произнёс речь по случаю праздника.', 'The president gave a speech on the occasion of the holiday.')
    ], [['anlässlich des Geburtstags', 'по случаю дня рождения', 'on the occasion of the birthday'], ['anlässlich seines Besuchs', 'по случаю его визита', 'on the occasion of his visit'], ['anlässlich der Eröffnung', 'по случаю открытия', 'to mark the opening']]),
    W('w9-aufgrund', 'preposition', 'aufgrund', 'B2', 'из-за, вследствие (+ Gen. / von + Dat.)', 'because of, due to', [
      ex('[[Aufgrund]] eines Unfalls ist die Straße gesperrt.', 'Из-за аварии дорога перекрыта.', 'The road is closed due to an accident.'),
      ex('Er wurde [[aufgrund]] seines Alters nicht eingestellt.', 'Его не взяли на работу из-за возраста.', 'He wasn’t given the job because of his age.')
    ], [['aufgrund der Tatsache, dass', 'в силу того, что', 'due to the fact that'], ['aufgrund von Krankheit', 'по болезни', 'due to illness'], ['aufgrund des Wetters', 'из-за погоды', 'due to the weather']]),
    W('w9-bezueglich', 'preposition', 'bezüglich', 'C1', 'относительно, касательно (+ Gen.)', 'regarding', [
      ex('[[Bezüglich]] Ihrer Anfrage teilen wir Ihnen Folgendes mit.', 'Относительно вашего запроса сообщаем следующее.', 'With regard to your enquiry we can inform you as follows.'),
      ex('Haben Sie noch Fragen [[bezüglich]] des Vertrags?', 'У вас ещё есть вопросы относительно договора?', 'Do you have any more questions about the contract?')
    ], [['bezüglich Ihres Schreibens', 'касательно вашего письма', 'with regard to your letter'], ['Fragen bezüglich der Rechnung', 'вопросы по счёту', 'questions regarding the invoice'], ['bezüglich des Termins', 'относительно встречи', 'regarding the appointment']]),
    W('w9-hinsichtlich', 'preposition', 'hinsichtlich', 'C1', 'в отношении (+ Gen.)', 'with regard to', [
      ex('[[Hinsichtlich]] der Qualität gibt es keine Unterschiede.', 'В отношении качества различий нет.', 'There are no differences in terms of quality.'),
      ex('Die Hotels unterscheiden sich vor allem [[hinsichtlich]] der Lage.', 'Отели отличаются прежде всего расположением.', 'The hotels differ mainly in terms of location.')
    ], [['hinsichtlich der Kosten', 'в отношении расходов', 'with regard to the costs'], ['Bedenken hinsichtlich der Sicherheit', 'сомнения относительно безопасности', 'concerns about safety'], ['hinsichtlich des Zeitplans', 'относительно графика', 'with regard to the schedule']]),
    W('w9-infolge', 'preposition', 'infolge', 'C1', 'вследствие (+ Gen. / von + Dat.)', 'as a result of', [
      ex('[[Infolge]] des Sturms fiel der Strom aus.', 'Вследствие бури отключилось электричество.', 'The power went out as a result of the storm.'),
      ex('Er starb [[infolge]] einer schweren Krankheit.', 'Он умер вследствие тяжёлой болезни.', 'He died as a result of a serious illness.')
    ], [['infolge eines Unfalls', 'вследствие аварии', 'as a result of an accident'], ['infolge der Krise', 'вследствие кризиса', 'as a result of the crisis'], ['infolge von Überarbeitung', 'вследствие переутомления', 'as a result of overwork']]),
    W('w9-inklusive', 'preposition', 'inklusive', 'B1', 'включая (+ Gen.; без артикля — без окончания)', 'including', [
      ex('Das Zimmer kostet 90 Euro [[inklusive]] Frühstück.', 'Номер стоит 90 евро, включая завтрак.', 'The room costs 90 euros including breakfast.'),
      ex('Alle Preise verstehen sich [[inklusive]] Mehrwertsteuer.', 'Все цены указаны с учётом НДС.', 'All prices include VAT.')
    ], [['inklusive Versand', 'включая доставку', 'including postage'], ['alles inklusive', 'всё включено', 'all-inclusive'], ['inklusive aller Kosten', 'включая все расходы', 'including all costs']]),
    W('w9-innerhalb', 'preposition', 'innerhalb', 'B1', 'внутри; в течение (+ Gen. / von + Dat.)', 'within', [
      ex('Bitte antworten Sie [[innerhalb]] von zwei Wochen.', 'Пожалуйста, ответьте в течение двух недель.', 'Please reply within two weeks.'),
      ex('[[Innerhalb]] der Stadt fährt man am besten mit dem Rad.', 'В пределах города лучше всего ездить на велосипеде.', 'Within the city it’s best to cycle.')
    ], [['innerhalb kürzester Zeit', 'в кратчайший срок', 'within a very short time'], ['innerhalb der Familie', 'внутри семьи', 'within the family'], ['innerhalb von 24 Stunden', 'в течение 24 часов', 'within 24 hours']]),
    W('w9-laut', 'preposition', 'laut', 'B2', 'согласно, по словам (+ Dat. / Gen.)', 'according to', [
      ex('[[Laut]] Wetterbericht wird es morgen sonnig.', 'Согласно прогнозу, завтра будет солнечно.', 'According to the forecast it’ll be sunny tomorrow.'),
      ex('[[Laut]] Vertrag muss der Vermieter die Heizung reparieren.', 'По договору чинить отопление обязан арендодатель.', 'Under the contract the landlord has to repair the heating.')
    ], [['laut Polizei', 'по данным полиции', 'according to the police'], ['laut einer Studie', 'согласно исследованию', 'according to a study'], ['laut Gesetz', 'по закону', 'by law']]),
    W('w9-mithilfe', 'preposition', 'mithilfe', 'B2', 'с помощью (+ Gen. / von)', 'with the help of', [
      ex('[[Mithilfe]] einer App lernt sie jeden Tag zehn Wörter.', 'С помощью приложения она каждый день учит десять слов.', 'She learns ten words a day with the help of an app.'),
      ex('Er öffnete die Dose [[mithilfe]] eines Messers.', 'Он открыл банку с помощью ножа.', 'He opened the tin with a knife.')
    ], [['mithilfe von Freunden', 'с помощью друзей', 'with the help of friends'], ['mithilfe eines Wörterbuchs', 'с помощью словаря', 'with the help of a dictionary'], ['mithilfe moderner Technik', 'с помощью современной техники', 'with the aid of modern technology']]),
    W('w9-ungeachtet', 'preposition', 'ungeachtet', 'C1', 'невзирая на (+ Gen.)', 'regardless of, despite', [
      ex('[[Ungeachtet]] aller Warnungen ging er schwimmen.', 'Невзирая на все предупреждения, он пошёл купаться.', 'He went swimming despite all the warnings.'),
      ex('[[Ungeachtet]] ihres Alters lernt sie noch Klavier.', 'Невзирая на возраст, она ещё учится играть на пианино.', 'Regardless of her age she’s still learning the piano.')
    ], [['ungeachtet der Kosten', 'невзирая на расходы', 'regardless of the cost'], ['ungeachtet dessen', 'несмотря на это', 'despite this'], ['ungeachtet aller Kritik', 'вопреки всей критике', 'despite all the criticism']]),
    W('w9-zugunsten', 'preposition', 'zugunsten', 'C1', 'в пользу (+ Gen.)', 'in favour of', [
      ex('Sie verzichtete [[zugunsten]] ihrer Schwester auf das Erbe.', 'Она отказалась от наследства в пользу сестры.', 'She gave up the inheritance in favour of her sister.'),
      ex('Das Konzert findet [[zugunsten]] eines Kinderheims statt.', 'Концерт проходит в пользу детского дома.', 'The concert is in aid of a children’s home.')
    ], [['zugunsten der Umwelt', 'на благо окружающей среды', 'for the benefit of the environment'], ['zugunsten der Opfer', 'в пользу пострадавших', 'in aid of the victims'], ['sich zugunsten von jemandem entscheiden', 'решить в чью-либо пользу', 'to decide in someone’s favour']])
  ] });
})();
