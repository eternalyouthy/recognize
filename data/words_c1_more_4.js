/* German words for C1: every C1 topic brought up to about 50 cards. Original examples; ids are permanent. */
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

  GT.register({ tab: 'words', topic: 'c1_argumentation', items: [
    V('w8-ins-feld-fuehren', 'ins Feld führen', ['führt ins Feld', 'führte ins Feld', 'hat ins Feld geführt'], 'C1', 'приводить как довод', 'to put forward (as an argument)',
      ex('Gegen den Plan [[führte]] sie vor allem die Kosten [[ins Feld]].', 'Против плана она приводила прежде всего довод о расходах.', 'Her main argument against the plan was the cost.')),
    W('w8-hieb-und-stichfest', 'adj', 'hieb- und stichfest', 'C1', 'неопровержимый, железный', 'watertight, cast-iron',
      ex('Sein Alibi ist [[hieb- und stichfest]].', 'Алиби у него железное.', 'His alibi is watertight.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_society', items: [
    N('w8-parallelgesellschaft', 'die', 'Parallelgesellschaft', 'die Parallelgesellschaften', 'C1', 'параллельное общество (замкнутая группа)', 'parallel society',
      ex('Der Begriff „[[Parallelgesellschaft]]“ ist politisch umstritten.', 'Понятие «параллельное общество» политически спорно.', 'The term “parallel society” is politically controversial.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_emotions', items: [
    N('w8-ueberdruss', 'der', 'Überdruss', '', 'C1', 'пресыщение, отвращение от избытка', 'weariness, surfeit',
      ex('Er hatte die Geschichte bis zum [[Überdruss]] gehört.', 'Эту историю он уже наслушался до тошноты.', 'He had heard the story ad nauseam.')),
    W('w8-schwermuetig', 'adj', 'schwermütig', 'C1', 'меланхоличный, тоскливый', 'melancholy',
      ex('Im November wird sie immer ein wenig [[schwermütig]].', 'В ноябре на неё всегда находит лёгкая тоска.', 'She always gets a little melancholy in November.')),
    W('w8-hin-und-hergerissen', 'adj', 'hin- und hergerissen', 'C1', 'разрывающийся (между двумя чувствами)', 'torn',
      ex('Ich bin [[hin- und hergerissen]] zwischen Freude und Angst.', 'Я разрываюсь между радостью и страхом.', 'I’m torn between joy and fear.')),
    N('w8-beklemmung', 'die', 'Beklemmung', 'die Beklemmungen', 'C1', 'чувство стеснения, гнетущая тревога', 'feeling of oppression, unease',
      ex('Im engen Aufzug überkam ihn eine plötzliche [[Beklemmung]].', 'В тесном лифте его внезапно охватила тревога.', 'In the cramped lift a sudden feeling of oppression came over him.')),
    N('w8-erleichterung', 'die', 'Erleichterung', 'die Erleichterungen', 'B2', 'облегчение', 'relief',
      ex('Zu unserer großen [[Erleichterung]] war niemand verletzt.', 'К нашему огромному облегчению, никто не пострадал.', 'To our great relief, nobody was hurt.')),
    W('w8-aufgewuehlt', 'adj', 'aufgewühlt', 'C1', 'взволнованный, в смятении', 'churned up, deeply agitated',
      ex('Noch Stunden nach dem Film war sie [[aufgewühlt]].', 'Даже спустя часы после фильма она была в смятении.', 'She was still churned up hours after the film.')),
    N('w8-verlegenheit', 'die', 'Verlegenheit', 'die Verlegenheiten', 'C1', 'смущение, неловкость', 'embarrassment',
      ex('Vor lauter [[Verlegenheit]] lachte er zu laut.', 'От смущения он засмеялся слишком громко.', 'He was so embarrassed that he laughed too loudly.')),
    W('w8-unbeschwert', 'adj', 'unbeschwert', 'C1', 'беззаботный', 'carefree',
      ex('Es war der letzte [[unbeschwerte]] Sommer ihrer Kindheit.', 'Это было последнее беззаботное лето её детства.', 'It was the last carefree summer of her childhood.')),
    N('w8-demuetigung', 'die', 'Demütigung', 'die Demütigungen', 'C1', 'унижение', 'humiliation',
      ex('Die Entlassung vor versammelter Mannschaft war eine [[Demütigung]].', 'Увольнение на глазах у всего коллектива было унижением.', 'Being dismissed in front of the whole team was a humiliation.')),
    N('w8-ergriffenheit', 'die', 'Ergriffenheit', '', 'C1', 'глубокая растроганность', 'deep emotion',
      ex('In der Kirche herrschte stille [[Ergriffenheit]].', 'В церкви царила тихая растроганность.', 'There was a hush of deep emotion in the church.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_economy', items: [
    N('w8-leitzins', 'der', 'Leitzins', 'die Leitzinsen', 'C1', 'ключевая ставка', 'key interest rate',
      ex('Die Zentralbank hat den [[Leitzins]] erneut gesenkt.', 'Центробанк снова снизил ключевую ставку.', 'The central bank has cut the key interest rate again.')),
    V('w8-abwandern', 'abwandern', ['wandert ab', 'wanderte ab', 'ist abgewandert'], 'C1', 'уходить, переезжать (о людях, фирмах)', 'to move away, to migrate',
      ex('Viele junge Fachkräfte [[wandern]] ins Ausland [[ab]].', 'Многие молодые специалисты уезжают за границу.', 'Many young skilled workers are moving abroad.')),
    N('w8-marktwirtschaft', 'die', 'Marktwirtschaft', 'die Marktwirtschaften', 'C1', 'рыночная экономика', 'market economy',
      ex('In der [[Marktwirtschaft]] bestimmt die Nachfrage den Preis mit.', 'В рыночной экономике спрос влияет на цену.', 'In a market economy demand helps to determine the price.')),
    N('w8-planwirtschaft', 'die', 'Planwirtschaft', 'die Planwirtschaften', 'C1', 'плановая экономика', 'planned economy',
      ex('In der [[Planwirtschaft]] der DDR wartete man jahrelang auf ein Auto.', 'При плановой экономике ГДР машину ждали годами.', 'In the GDR’s planned economy people waited years for a car.')),
    N('w8-sozialabgaben', 'die', 'Sozialabgaben', 'die Sozialabgaben', 'C1', 'социальные отчисления', 'social security contributions',
      ex('Vom Bruttolohn gehen Steuern und [[Sozialabgaben]] ab.', 'Из начисленной зарплаты вычитают налоги и социальные отчисления.', 'Tax and social security contributions are deducted from your gross pay.'), ['Обычно только во множественном числе.', 'Usually only in the plural.']),
    N('w8-ueberangebot', 'das', 'Überangebot', 'die Überangebote', 'C1', 'избыток предложения', 'oversupply',
      ex('Ein [[Überangebot]] an Milch drückt den Preis.', 'Избыток молока сбивает цену.', 'An oversupply of milk is pushing the price down.')),
    N('w8-sparmassnahme', 'die', 'Sparmaßnahme', 'die Sparmaßnahmen', 'C1', 'мера экономии', 'cost-cutting measure',
      ex('Die Bibliothek fiel den [[Sparmaßnahmen]] der Stadt zum Opfer.', 'Библиотека пала жертвой городской экономии.', 'The library fell victim to the city’s cost-cutting measures.')),
    N('w8-niedriglohnsektor', 'der', 'Niedriglohnsektor', 'die Niedriglohnsektoren', 'C1', 'сектор низкооплачиваемого труда', 'low-wage sector',
      ex('Jeder Sechste arbeitet dort im [[Niedriglohnsektor]].', 'Там каждый шестой занят в секторе низкооплачиваемого труда.', 'One in six people there works in the low-wage sector.')),
    N('w8-privatisierung', 'die', 'Privatisierung', 'die Privatisierungen', 'C1', 'приватизация', 'privatisation',
      ex('Seit der [[Privatisierung]] ist das Wasser teurer geworden.', 'После приватизации вода подорожала.', 'Water has become more expensive since privatisation.')),
    N('w8-flaute', 'die', 'Flaute', 'die Flauten', 'C1', 'застой, затишье; штиль', 'slump, slack period',
      ex('Nach der [[Flaute]] im Winter ziehen die Bestellungen wieder an.', 'После зимнего затишья заказов снова становится больше.', 'After the winter slump orders are picking up again.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_science', items: [
    N('w8-reproduzierbarkeit', 'die', 'Reproduzierbarkeit', '', 'C1', 'воспроизводимость', 'reproducibility',
      ex('Mangelnde [[Reproduzierbarkeit]] ist in der Psychologie ein Problem.', 'Недостаточная воспроизводимость — проблема в психологии.', 'A lack of reproducibility is a problem in psychology.')),
    V('w8-herausfiltern', 'herausfiltern', ['filtert heraus', 'filterte heraus', 'hat herausgefiltert'], 'C1', 'отфильтровать, выделить', 'to filter out',
      ex('Zunächst müssen wir die Messfehler [[herausfiltern]].', 'Сначала нужно отсеять ошибки измерения.', 'First we have to filter out the measurement errors.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_language', items: [
    N('w8-wortschatz', 'der', 'Wortschatz', 'die Wortschätze', 'B2', 'словарный запас', 'vocabulary',
      ex('Durch das Lesen wächst der [[Wortschatz]] fast von selbst.', 'Когда читаешь, словарный запас растёт почти сам собой.', 'Your vocabulary grows almost by itself when you read.')),
    N('w8-lehnwort', 'das', 'Lehnwort', 'die Lehnwörter', 'C1', 'заимствованное слово', 'loanword',
      ex('„Fenster“ ist ein altes [[Lehnwort]] aus dem Lateinischen.', '«Fenster» — старое заимствование из латыни.', '“Fenster” is an old loanword from Latin.')),
    N('w8-fremdwort', 'das', 'Fremdwort', 'die Fremdwörter', 'B2', 'иностранное слово', 'foreign word, borrowed term',
      ex('Ein Text voller [[Fremdwörter]] wirkt nicht automatisch klug.', 'Текст, набитый иностранными словами, не кажется от этого умным.', 'A text full of foreign words doesn’t automatically seem clever.')),
    N('w8-sprachgefuehl', 'das', 'Sprachgefühl', '', 'C1', 'чувство языка', 'feeling for language',
      ex('Die Regel kenne ich nicht, das sagt mir mein [[Sprachgefühl]].', 'Правила я не знаю, мне это подсказывает чувство языка.', 'I don’t know the rule; my feeling for the language tells me.')),
    W('w8-umgangssprachlich', 'adj', 'umgangssprachlich', 'C1', 'разговорный (о стиле)', 'colloquial',
      ex('„Kriegen“ ist [[umgangssprachlich]], in einem Bericht schreibt man „erhalten“.', '«Kriegen» — разговорное слово, в отчёте пишут «erhalten».', '“Kriegen” is colloquial; in a report you write “erhalten”.')),
    W('w8-sinngemaess', 'adj', 'sinngemäß', 'C1', 'передающий смысл, не дословный', 'in essence, not verbatim',
      ex('Er sagte [[sinngemäß]], das sei nicht sein Problem.', 'По смыслу он сказал, что это не его проблема.', 'What he said was, in essence, that it wasn’t his problem.')),
    N('w8-betonung', 'die', 'Betonung', 'die Betonungen', 'C1', 'ударение; акцент', 'stress, emphasis',
      ex('Bei „umfahren“ ändert die [[Betonung]] die Bedeutung.', 'У «umfahren» ударение меняет значение.', 'With “umfahren” the stress changes the meaning.')),
    V('w8-stottern', 'stottern', ['stottert', 'stotterte', 'hat gestottert'], 'C1', 'заикаться', 'to stammer, to stutter',
      ex('Wenn er aufgeregt ist, [[stottert]] er leicht.', 'Когда он волнуется, он слегка заикается.', 'He stammers slightly when he’s nervous.')),
    N('w8-schachtelsatz', 'der', 'Schachtelsatz', 'die Schachtelsätze', 'C1', 'громоздкое предложение с множеством придаточных', 'convoluted sentence',
      ex('Nach dem dritten [[Schachtelsatz]] hatte ich den Faden verloren.', 'После третьего громоздкого предложения я потерял нить.', 'After the third convoluted sentence I had lost the thread.')),
    N('w8-zungenbrecher', 'der', 'Zungenbrecher', 'die Zungenbrecher', 'C1', 'скороговорка; труднопроизносимое слово', 'tongue-twister',
      ex('„Streichholzschächtelchen“ ist für viele ein [[Zungenbrecher]].', '«Streichholzschächtelchen» для многих настоящая скороговорка.', '“Streichholzschächtelchen” is a tongue-twister for many people.')),
    N('w8-gebaerdensprache', 'die', 'Gebärdensprache', 'die Gebärdensprachen', 'C1', 'жестовый язык', 'sign language',
      ex('Die Rede wird in [[Gebärdensprache]] übersetzt.', 'Речь переводят на жестовый язык.', 'The speech is being interpreted into sign language.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_verbs', items: [
    V('w8-bezwecken', 'bezwecken', ['bezweckt', 'bezweckte', 'hat bezweckt'], 'C1', 'преследовать цель, добиваться', 'to aim at, to intend',
      ex('Was [[bezweckst]] du eigentlich mit dieser Frage?', 'Чего ты, собственно, добиваешься этим вопросом?', 'What exactly are you trying to achieve with that question?')),
    V('w8-beipflichten', 'beipflichten', ['pflichtet bei', 'pflichtete bei', 'hat beigepflichtet'], 'C1', 'соглашаться, поддерживать (мнение)', 'to agree with',
      ex('In diesem Punkt [[pflichte]] ich Ihnen voll und ganz [[bei]].', 'В этом пункте я с вами полностью согласен.', 'On this point I agree with you entirely.'), ['С Dativ: jemandem beipflichten.', 'With the dative: jemandem beipflichten.']),
    V('w8-muenden', 'münden', ['mündet', 'mündete', 'ist/hat gemündet'], 'C1', 'впадать; выливаться во что-то', 'to flow into; to culminate in',
      ex('Der Streit [[mündete]] in eine offene Feindschaft.', 'Ссора вылилась в открытую вражду.', 'The quarrel culminated in open hostility.')),
    V('w8-praezisieren', 'präzisieren', ['präzisiert', 'präzisierte', 'hat präzisiert'], 'C1', 'уточнять', 'to specify, to make more precise',
      ex('Könnten Sie Ihre Frage bitte [[präzisieren]]?', 'Не могли бы вы уточнить вопрос?', 'Could you make your question more precise, please?')),
    V('w8-gegenueberstellen', 'gegenüberstellen', ['stellt gegenüber', 'stellte gegenüber', 'hat gegenübergestellt'], 'C1', 'сопоставлять, противопоставлять', 'to contrast, to compare',
      ex('Die Tabelle [[stellt]] Kosten und Nutzen [[gegenüber]].', 'Таблица сопоставляет затраты и пользу.', 'The table sets the costs against the benefits.')),
    V('w8-umreissen', 'umreißen', ['umreißt', 'umriss', 'hat umrissen'], 'C1', 'очертить, обрисовать', 'to outline',
      ex('Die Ministerin [[umriss]] kurz die Ziele der Reform.', 'Министр кратко обрисовала цели реформы.', 'The minister briefly outlined the aims of the reform.')),
    V('w8-schlussfolgern', 'schlussfolgern', ['schlussfolgert', 'schlussfolgerte', 'hat geschlussfolgert'], 'C1', 'делать вывод', 'to conclude, to infer',
      ex('Daraus [[schlussfolgern]] die Autoren, dass Pausen wichtig sind.', 'Отсюда авторы делают вывод, что перерывы важны.', 'From this the authors conclude that breaks are important.')),
    V('w8-verknuepfen', 'verknüpfen', ['verknüpft', 'verknüpfte', 'hat verknüpft'], 'C1', 'связывать, увязывать', 'to link, to combine',
      ex('Der Roman [[verknüpft]] zwei Familiengeschichten.', 'Роман связывает две семейные истории.', 'The novel links two family stories.')),
    V('w8-abschwaechen', 'abschwächen', ['schwächt ab', 'schwächte ab', 'hat abgeschwächt'], 'C1', 'смягчать, ослаблять', 'to tone down, to weaken',
      ex('In der zweiten Fassung wurde die Kritik deutlich [[abgeschwächt]].', 'Во второй редакции критику заметно смягчили.', 'The criticism was toned down considerably in the second version.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_behaviour', items: [
    N('w8-taktgefuehl', 'das', 'Taktgefühl', '', 'C1', 'чувство такта', 'tact',
      ex('Mit viel [[Taktgefühl]] sprach sie das heikle Thema an.', 'Она очень тактично затронула щекотливую тему.', 'She raised the delicate subject with great tact.')),
    V('w8-katzbuckeln', 'katzbuckeln', ['katzbuckelt', 'katzbuckelte', 'hat gekatzbuckelt'], 'C1', 'подобострастно кланяться, пресмыкаться (неодобр.)', 'to grovel (disapproving)',
      ex('Ich werde bestimmt nicht vor dem Chef [[katzbuckeln]].', 'Пресмыкаться перед начальником я точно не стану.', 'I’m certainly not going to grovel to the boss.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_mind', items: [
    N('w8-gedankengang', 'der', 'Gedankengang', 'die Gedankengänge', 'C1', 'ход мыслей', 'train of thought',
      ex('Ich kann Ihrem [[Gedankengang]] nicht ganz folgen.', 'Я не совсем улавливаю ход ваших мыслей.', 'I can’t quite follow your train of thought.')),
    N('w8-einbildung', 'die', 'Einbildung', 'die Einbildungen', 'C1', 'плод воображения; самомнение', 'imagination; conceit',
      ex('Das Geräusch war keine [[Einbildung]], ich habe es auch gehört.', 'Этот шум не плод воображения, я его тоже слышал.', 'The noise wasn’t your imagination – I heard it too.')),
    N('w8-bauchentscheidung', 'die', 'Bauchentscheidung', 'die Bauchentscheidungen', 'C1', 'интуитивное решение', 'gut decision',
      ex('Der Umzug nach Bremen war eine reine [[Bauchentscheidung]].', 'Переезд в Бремен был чисто интуитивным решением.', 'Moving to Bremen was purely a gut decision.')),
    N('w8-zerstreutheit', 'die', 'Zerstreutheit', '', 'C1', 'рассеянность', 'absent-mindedness',
      ex('In seiner [[Zerstreutheit]] legte er die Brille in den Kühlschrank.', 'По рассеянности он положил очки в холодильник.', 'In his absent-mindedness he put his glasses in the fridge.')),
    V('w8-sich-vergewissern', 'sich vergewissern', ['vergewissert sich', 'vergewisserte sich', 'hat sich vergewissert'], 'C1', 'убедиться, удостовериться', 'to make sure',
      ex('Sie [[vergewisserte sich]], dass die Tür abgeschlossen war.', 'Она убедилась, что дверь заперта.', 'She made sure that the door was locked.')),
    N('w8-gedankensprung', 'der', 'Gedankensprung', 'die Gedankensprünge', 'C1', 'резкий переход мысли', 'mental leap, jump',
      ex('Bei seinen [[Gedankensprüngen]] kommt keiner mit.', 'За его скачками мысли никто не поспевает.', 'Nobody can keep up when he jumps from one idea to another.')),
    N('w8-intuition', 'die', 'Intuition', 'die Intuitionen', 'C1', 'интуиция', 'intuition',
      ex('Erfahrene Ärzte verlassen sich auch auf ihre [[Intuition]].', 'Опытные врачи полагаются и на интуицию.', 'Experienced doctors also rely on their intuition.')),
    N('w8-kopfzerbrechen', 'das', 'Kopfzerbrechen', '', 'C1', 'мучительные раздумья, головная боль (перен.)', 'worry, headache (figurative)',
      ex('Die Finanzierung bereitet uns noch [[Kopfzerbrechen]].', 'Над финансированием нам ещё приходится ломать голову.', 'The funding is still giving us a headache.')),
    W('w8-unvoreingenommen', 'adj', 'unvoreingenommen', 'C1', 'непредвзятый', 'unbiased, open-minded',
      ex('Eine Außenstehende kann das [[unvoreingenommen]] beurteilen.', 'Посторонний человек может судить об этом непредвзято.', 'An outsider can judge this without bias.')),
    N('w8-weitblick', 'der', 'Weitblick', '', 'C1', 'дальновидность', 'foresight',
      ex('Mit großem [[Weitblick]] kaufte die Stadt damals das Gelände.', 'Город тогда очень дальновидно купил эту землю.', 'The city showed great foresight in buying the site back then.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_politics', items: [
    N('w8-machtwechsel', 'der', 'Machtwechsel', 'die Machtwechsel', 'C1', 'смена власти', 'change of power',
      ex('Nach sechzehn Jahren kam es zum [[Machtwechsel]].', 'Через шестнадцать лет произошла смена власти.', 'After sixteen years there was a change of power.')),
    N('w8-amtsmissbrauch', 'der', 'Amtsmissbrauch', 'die Amtsmissbräuche', 'C1', 'злоупотребление должностью', 'abuse of office',
      ex('Dem Bürgermeister wird [[Amtsmissbrauch]] vorgeworfen.', 'Мэра обвиняют в злоупотреблении должностью.', 'The mayor is accused of abuse of office.')),
    N('w8-hinterbaenkler', 'der', 'Hinterbänkler', 'die Hinterbänkler', 'C1', 'рядовой депутат', 'backbencher',
      ex('Der Antrag kam von einem bis dahin unbekannten [[Hinterbänkler]].', 'Предложение внёс неизвестный до тех пор рядовой депутат.', 'The motion came from a previously unknown backbencher.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_arts', items: [
    N('w8-stillleben', 'das', 'Stillleben', 'die Stillleben', 'C1', 'натюрморт', 'still life',
      ex('Auf dem [[Stillleben]] liegt neben den Trauben ein Totenschädel.', 'На натюрморте рядом с виноградом лежит череп.', 'In the still life there’s a skull lying next to the grapes.')),
    N('w8-erzaehlperspektive', 'die', 'Erzählperspektive', 'die Erzählperspektiven', 'C1', 'повествовательная перспектива', 'narrative perspective',
      ex('Im letzten Kapitel wechselt die [[Erzählperspektive]].', 'В последней главе меняется повествовательная перспектива.', 'The narrative perspective changes in the last chapter.')),
    N('w8-handlungsstrang', 'der', 'Handlungsstrang', 'die Handlungsstränge', 'C1', 'сюжетная линия', 'strand of the plot, storyline',
      ex('Am Ende laufen alle drei [[Handlungsstränge]] zusammen.', 'В конце все три сюжетные линии сходятся.', 'All three storylines come together at the end.')),
    W('w8-fesselnd', 'adj', 'fesselnd', 'C1', 'захватывающий', 'gripping',
      ex('Der Krimi ist von der ersten Seite an [[fesselnd]].', 'Детектив захватывает с первой страницы.', 'The crime novel is gripping from the first page.')),
    N('w8-klappentext', 'der', 'Klappentext', 'die Klappentexte', 'C1', 'аннотация на обложке', 'blurb',
      ex('Der [[Klappentext]] verrät leider schon den Mörder.', 'Аннотация на обложке, увы, сразу выдаёт убийцу.', 'Unfortunately the blurb gives away the murderer.')),
    N('w8-leitmotiv', 'das', 'Leitmotiv', 'die Leitmotive', 'C1', 'лейтмотив', 'leitmotif, recurring theme',
      ex('Das Meer zieht sich als [[Leitmotiv]] durch ihr gesamtes Werk.', 'Море проходит лейтмотивом через всё её творчество.', 'The sea runs through all her work as a leitmotif.')),
    N('w8-neuverfilmung', 'die', 'Neuverfilmung', 'die Neuverfilmungen', 'C1', 'новая экранизация, ремейк', 'remake, new film version',
      ex('Die [[Neuverfilmung]] hält sich enger an die Romanvorlage.', 'Новая экранизация ближе к роману.', 'The new film version sticks more closely to the novel.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_vivid', items: [
    V('w8-knistern', 'knistern', ['knistert', 'knisterte', 'hat geknistert'], 'C1', 'потрескивать; шуршать', 'to crackle',
      ex('Im Kamin [[knisterte]] ein Feuer.', 'В камине потрескивал огонь.', 'A fire was crackling in the hearth.')),
    V('w8-torkeln', 'torkeln', ['torkelt', 'torkelte', 'ist getorkelt'], 'C1', 'идти шатаясь', 'to stagger, to reel',
      ex('Zwei Betrunkene [[torkelten]] über die Straße.', 'Двое пьяных, шатаясь, переходили улицу.', 'Two drunks were staggering across the road.')),
    V('w8-schluchzen', 'schluchzen', ['schluchzt', 'schluchzte', 'hat geschluchzt'], 'C1', 'всхлипывать, рыдать', 'to sob',
      ex('„Er kommt nicht wieder“, [[schluchzte]] das Mädchen.', '«Он не вернётся», — всхлипывала девочка.', '“He’s not coming back,” the girl sobbed.')),
    V('w8-tuscheln', 'tuscheln', ['tuschelt', 'tuschelte', 'hat getuschelt'], 'C1', 'шушукаться', 'to whisper (secretively)',
      ex('Kaum drehte sie sich um, [[tuschelten]] die Kollegen.', 'Стоило ей отвернуться, как коллеги начинали шушукаться.', 'As soon as she turned round, her colleagues started whispering.')),
    V('w8-wimmeln', 'wimmeln', ['wimmelt', 'wimmelte', 'hat gewimmelt'], 'C1', 'кишеть', 'to teem, to swarm',
      ex('Im Sommer [[wimmelt]] es am See von Touristen.', 'Летом на озере кишмя кишат туристы.', 'In summer the lake is swarming with tourists.'), ['С предлогом: es wimmelt von + Dativ.', 'With a preposition: es wimmelt von + dative.']),
    V('w8-prasseln', 'prasseln', ['prasselt', 'prasselte', 'ist/hat geprasselt'], 'C1', 'барабанить (о дожде); трещать (об огне)', 'to patter, to pelt; to crackle',
      ex('Dicke Regentropfen [[prasselten]] aufs Zeltdach.', 'Крупные капли дождя барабанили по палатке.', 'Fat raindrops pelted down on the roof of the tent.')),
    V('w8-zucken', 'zucken', ['zuckt', 'zuckte', 'hat gezuckt'], 'C1', 'вздрагивать, подёргиваться; (mit den Schultern) пожимать плечами', 'to twitch, to shrug',
      ex('Sie [[zuckte]] nur mit den Schultern und ging.', 'Она только пожала плечами и ушла.', 'She just shrugged her shoulders and left.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_digital', items: [
    N('w8-deepfake', 'das', 'Deepfake', 'die Deepfakes', 'C1', 'дипфейк', 'deepfake',
      ex('Das Video mit dem Kanzler entpuppte sich als [[Deepfake]].', 'Видео с канцлером оказалось дипфейком.', 'The video of the chancellor turned out to be a deepfake.'), ['Также: der Deepfake.', 'Also: der Deepfake.']),
    W('w8-selbstlernend', 'adj', 'selbstlernend', 'C1', 'самообучающийся', 'self-learning',
      ex('Das [[selbstlernende]] System erkennt Betrug immer besser.', 'Самообучающаяся система всё лучше распознаёт мошенничество.', 'The self-learning system is getting better and better at detecting fraud.')),
    N('w8-datenspur', 'die', 'Datenspur', 'die Datenspuren', 'C1', 'цифровой след', 'data trail',
      ex('Jeder Klick hinterlässt eine [[Datenspur]].', 'Каждый клик оставляет цифровой след.', 'Every click leaves a data trail.')),
    N('w8-cyberangriff', 'der', 'Cyberangriff', 'die Cyberangriffe', 'C1', 'кибератака', 'cyberattack',
      ex('Nach dem [[Cyberangriff]] stand das Krankenhaus tagelang still.', 'После кибератаки больница несколько дней не работала.', 'After the cyberattack the hospital was at a standstill for days.')),
    W('w8-fehleranfaellig', 'adj', 'fehleranfällig', 'C1', 'подверженный ошибкам', 'error-prone',
      ex('Spracherkennung ist bei Dialekten noch [[fehleranfällig]].', 'С диалектами распознавание речи всё ещё часто ошибается.', 'Speech recognition is still error-prone with dialects.')),
    V('w8-ausspaehen', 'ausspähen', ['späht aus', 'spähte aus', 'hat ausgespäht'], 'C1', 'тайно выведывать, шпионить за', 'to spy out, to snoop on',
      ex('Mit gefälschten Mails wurden Passwörter [[ausgespäht]].', 'С помощью поддельных писем выведывали пароли.', 'Fake emails were used to spy out passwords.')),
    N('w8-entmuendigung', 'die', 'Entmündigung', 'die Entmündigungen', 'C1', 'лишение права решать самому; лишение дееспособности', 'depriving someone of the right to decide; legal incapacitation (historical)',
      ex('Kritiker sehen in der App eine [[Entmündigung]] der Patienten.', 'Критики считают, что приложение лишает пациентов права решать самим.', 'Critics feel the app takes decisions out of patients’ hands.'), ['Как юридический термин в Германии устарело: с 1992 года вместо этого rechtliche Betreuung.', 'Obsolete as a legal term in Germany: replaced in 1992 by “rechtliche Betreuung”.'])
  ]});

  GT.register({ tab: 'words', topic: 'c1_psych', items: [
    N('w8-bewaeltigungsstrategie', 'die', 'Bewältigungsstrategie', 'die Bewältigungsstrategien', 'C1', 'стратегия преодоления, копинг', 'coping strategy',
      ex('Humor ist für ihn eine [[Bewältigungsstrategie]].', 'Юмор для него — способ справляться с трудностями.', 'Humour is a coping strategy for him.')),
    N('w8-bindungsangst', 'die', 'Bindungsangst', 'die Bindungsängste', 'C1', 'страх близких отношений', 'fear of commitment',
      ex('Hinter seiner [[Bindungsangst]] steckt eine alte Verletzung.', 'За его страхом близости кроется старая рана.', 'An old hurt lies behind his fear of commitment.')),
    N('w8-angststoerung', 'die', 'Angststörung', 'die Angststörungen', 'C1', 'тревожное расстройство', 'anxiety disorder',
      ex('Eine [[Angststörung]] lässt sich meist gut behandeln.', 'Тревожное расстройство обычно хорошо поддаётся лечению.', 'An anxiety disorder can usually be treated successfully.')),
    N('w8-essstoerung', 'die', 'Essstörung', 'die Essstörungen', 'C1', 'расстройство пищевого поведения', 'eating disorder',
      ex('Auch Männer leiden an [[Essstörungen]].', 'Мужчины тоже страдают расстройствами пищевого поведения.', 'Men suffer from eating disorders too.')),
    N('w8-minderwertigkeitskomplex', 'der', 'Minderwertigkeitskomplex', 'die Minderwertigkeitskomplexe', 'C1', 'комплекс неполноценности', 'inferiority complex',
      ex('Mit seiner Prahlerei überspielt er einen [[Minderwertigkeitskomplex]].', 'Хвастовством он прикрывает комплекс неполноценности.', 'His boasting covers up an inferiority complex.')),
    N('w8-selbsthilfegruppe', 'die', 'Selbsthilfegruppe', 'die Selbsthilfegruppen', 'C1', 'группа взаимопомощи', 'self-help group',
      ex('In der [[Selbsthilfegruppe]] muss niemand etwas erklären.', 'В группе взаимопомощи никому не нужно ничего объяснять.', 'In the self-help group nobody has to explain anything.')),
    N('w8-trauerarbeit', 'die', 'Trauerarbeit', '', 'C1', 'работа горя, проживание утраты', 'grieving process',
      ex('Briefe an die Verstorbene gehörten zu seiner [[Trauerarbeit]].', 'Письма к умершей были для него частью проживания утраты.', 'Writing letters to her after her death was part of his grieving process.')),
    N('w8-belastungsgrenze', 'die', 'Belastungsgrenze', 'die Belastungsgrenzen', 'C1', 'предел нагрузки, выносливости', 'breaking point, limit',
      ex('Viele Pflegekräfte arbeiten an der [[Belastungsgrenze]].', 'Многие работники по уходу трудятся на пределе сил.', 'Many care workers are working at breaking point.')),
    N('w8-selbstwahrnehmung', 'die', 'Selbstwahrnehmung', 'die Selbstwahrnehmungen', 'C1', 'самовосприятие', 'self-perception',
      ex('Zwischen [[Selbstwahrnehmung]] und Wirkung klafft oft eine Lücke.', 'Между тем, как мы видим себя, и тем, как нас видят, часто разрыв.', 'There’s often a gap between our self-perception and how we come across.')),
    N('w8-fremdbestimmung', 'die', 'Fremdbestimmung', '', 'C1', 'жизнь по чужой воле, внешний контроль', 'being controlled by others',
      ex('Er kündigte, weil er die ständige [[Fremdbestimmung]] nicht mehr ertrug.', 'Он уволился, потому что больше не мог жить по чужой указке.', 'He resigned because he could no longer stand being controlled by others.')),
    N('w8-triebfeder', 'die', 'Triebfeder', 'die Triebfedern', 'C1', 'движущая сила, побудительный мотив', 'driving force',
      ex('Ehrgeiz war nie die [[Triebfeder]] ihres Handelns.', 'Честолюбие никогда не было движущей силой её поступков.', 'Ambition was never the driving force behind what she did.')),
    N('w8-suchtverhalten', 'das', 'Suchtverhalten', '', 'C1', 'аддиктивное поведение', 'addictive behaviour',
      ex('Ständiges Spielen am Handy kann in [[Suchtverhalten]] umschlagen.', 'Постоянные игры на телефоне могут перерасти в зависимость.', 'Constant gaming on your phone can turn into addictive behaviour.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_history', items: [
    N('w8-zeitalter', 'das', 'Zeitalter', 'die Zeitalter', 'C1', 'век, эпоха', 'age, era',
      ex('Wir leben im digitalen [[Zeitalter]].', 'Мы живём в цифровую эпоху.', 'We live in the digital age.')),
    N('w8-aufarbeitung', 'die', 'Aufarbeitung', 'die Aufarbeitungen', 'C1', 'осмысление, проработка прошлого', 'critical reappraisal, coming to terms',
      ex('Die [[Aufarbeitung]] der Diktatur dauert bis heute an.', 'Осмысление диктатуры продолжается по сей день.', 'The process of coming to terms with the dictatorship continues to this day.')),
    N('w8-mauerfall', 'der', 'Mauerfall', '', 'C1', 'падение Берлинской стены', 'fall of the Berlin Wall',
      ex('Beim [[Mauerfall]] war sie gerade einmal sechs Jahre alt.', 'Когда пала Берлинская стена, ей было всего шесть лет.', 'She was only six when the Berlin Wall came down.')),
    N('w8-leibeigenschaft', 'die', 'Leibeigenschaft', '', 'C1', 'крепостное право', 'serfdom',
      ex('In Preußen wurde die [[Leibeigenschaft]] im 19. Jahrhundert aufgehoben.', 'В Пруссии крепостную зависимость отменили в XIX веке.', 'Serfdom was abolished in Prussia in the 19th century.')),
    N('w8-kolonialismus', 'der', 'Kolonialismus', '', 'C1', 'колониализм', 'colonialism',
      ex('Die Ausstellung zeigt die Folgen des [[Kolonialismus]].', 'Выставка показывает последствия колониализма.', 'The exhibition shows the consequences of colonialism.')),
    N('w8-thronfolger', 'der', 'Thronfolger', 'die Thronfolger', 'C1', 'наследник престола', 'heir to the throne',
      ex('Das Attentat auf den [[Thronfolger]] löste den Krieg aus.', 'Убийство наследника престола послужило поводом к войне.', 'The assassination of the heir to the throne triggered the war.')),
    N('w8-kaiserreich', 'das', 'Kaiserreich', 'die Kaiserreiche', 'C1', 'империя; (das Kaiserreich) Германская империя 1871–1918', 'empire; (das Kaiserreich) the German Empire, 1871–1918',
      ex('Das Gebäude stammt noch aus dem [[Kaiserreich]].', 'Это здание построено ещё при кайзере.', 'The building dates back to the German Empire.')),
    N('w8-schlacht', 'die', 'Schlacht', 'die Schlachten', 'C1', 'битва, сражение', 'battle',
      ex('In der [[Schlacht]] starben an einem Tag Tausende.', 'В этой битве за один день погибли тысячи.', 'Thousands died in a single day in the battle.')),
    N('w8-flugblatt', 'das', 'Flugblatt', 'die Flugblätter', 'C1', 'листовка', 'leaflet, flyer',
      ex('Die Geschwister verteilten heimlich [[Flugblätter]] gegen das Regime.', 'Брат и сестра тайно распространяли листовки против режима.', 'The brother and sister secretly distributed leaflets against the regime.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_ethics', items: [
    N('w8-menschenbild', 'das', 'Menschenbild', 'die Menschenbilder', 'C1', 'представление о человеке', 'view of human nature',
      ex('Hinter jeder Erziehung steht ein bestimmtes [[Menschenbild]].', 'За любым воспитанием стоит определённое представление о человеке.', 'Every kind of upbringing is based on a certain view of human nature.')),
    N('w8-gewissenskonflikt', 'der', 'Gewissenskonflikt', 'die Gewissenskonflikte', 'C1', 'конфликт с совестью', 'moral conflict',
      ex('Der Befehl stürzte ihn in einen [[Gewissenskonflikt]].', 'Этот приказ поставил его перед конфликтом с совестью.', 'The order plunged him into a moral conflict.')),
    N('w8-gerechtigkeitssinn', 'der', 'Gerechtigkeitssinn', '', 'C1', 'чувство справедливости', 'sense of justice',
      ex('Kinder haben einen ausgeprägten [[Gerechtigkeitssinn]].', 'У детей обострённое чувство справедливости.', 'Children have a strong sense of justice.')),
    N('w8-eigennutz', 'der', 'Eigennutz', '', 'C1', 'корысть, личная выгода', 'self-interest',
      ex('Er half ihr nicht aus [[Eigennutz]], sondern aus Freundschaft.', 'Он помог ей не из корысти, а по дружбе.', 'He helped her not out of self-interest but out of friendship.')),
    N('w8-verantwortungsbewusstsein', 'das', 'Verantwortungsbewusstsein', '', 'C1', 'чувство ответственности', 'sense of responsibility',
      ex('Für diese Stelle braucht man viel [[Verantwortungsbewusstsein]].', 'Для этой должности нужно большое чувство ответственности.', 'You need a strong sense of responsibility for this job.')),
    N('w8-unrecht', 'das', 'Unrecht', '', 'C1', 'несправедливость, неправота', 'injustice, wrong',
      ex('Wer schweigt, macht sich am [[Unrecht]] mitschuldig.', 'Кто молчит, тот становится соучастником несправедливости.', 'Those who stay silent share the blame for injustice.')),
    N('w8-rechtfertigung', 'die', 'Rechtfertigung', 'die Rechtfertigungen', 'C1', 'оправдание', 'justification',
      ex('Für Folter gibt es keine [[Rechtfertigung]].', 'Пыткам нет оправдания.', 'There is no justification for torture.')),
    N('w8-dasein', 'das', 'Dasein', '', 'C1', 'бытие, существование', 'existence',
      ex('Sie fristet ein einsames [[Dasein]] am Rand der Stadt.', 'Она влачит одинокое существование на окраине города.', 'She ekes out a lonely existence on the edge of town.')),
    N('w8-moralapostel', 'der', 'Moralapostel', 'die Moralapostel', 'C1', 'моралист, любитель читать мораль (неодобр.)', 'moraliser (disapproving)',
      ex('Spiel dich hier nicht als [[Moralapostel]] auf!', 'Не строй из себя тут моралиста!', 'Don’t get all holier-than-thou with us!'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_city', items: [
    N('w8-hochhaus', 'das', 'Hochhaus', 'die Hochhäuser', 'B2', 'высотка, многоэтажный дом', 'high-rise, tower block',
      ex('Vom zwanzigsten Stock des [[Hochhauses]] sieht man die Alpen.', 'С двадцатого этажа высотки видны Альпы.', 'From the twentieth floor of the tower block you can see the Alps.')),
    N('w8-speckguertel', 'der', 'Speckgürtel', 'die Speckgürtel', 'C1', 'зажиточные пригороды (шутл.)', 'affluent commuter belt (humorous)',
      ex('Im [[Speckgürtel]] der Stadt sind die Preise explodiert.', 'В богатых пригородах цены взлетели.', 'Prices have exploded in the city’s commuter belt.')),
    N('w8-bauweise', 'die', 'Bauweise', 'die Bauweisen', 'C1', 'способ строительства, тип застройки', 'style or method of construction',
      ex('In traditioneller [[Bauweise]] wurde fast ohne Nägel gebaut.', 'При традиционном способе строили почти без гвоздей.', 'In the traditional style of construction hardly any nails were used.')),
    N('w8-innenhof', 'der', 'Innenhof', 'die Innenhöfe', 'C1', 'внутренний двор', 'inner courtyard',
      ex('Im [[Innenhof]] steht ein alter Kastanienbaum.', 'Во внутреннем дворе стоит старый каштан.', 'There’s an old chestnut tree in the courtyard.')),
    N('w8-kopfsteinpflaster', 'das', 'Kopfsteinpflaster', 'die Kopfsteinpflaster', 'C1', 'булыжная мостовая', 'cobblestones, cobbled surface',
      ex('Auf [[Kopfsteinpflaster]] ist Radfahren kein Vergnügen.', 'Ездить на велосипеде по булыжнику — то ещё удовольствие.', 'Cycling on cobblestones is no fun.')),
    V('w8-zubetonieren', 'zubetonieren', ['betoniert zu', 'betonierte zu', 'hat zubetoniert'], 'C1', 'закатать в бетон, застроить', 'to concrete over',
      ex('Man [[hat]] den halben Park [[zubetoniert]].', 'Половину парка закатали в бетон.', 'They’ve concreted over half the park.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_media', items: [
    N('w8-meinungsmache', 'die', 'Meinungsmache', '', 'C1', 'манипуляция общественным мнением', 'manipulation of public opinion',
      ex('Das ist keine Berichterstattung mehr, sondern [[Meinungsmache]].', 'Это уже не журналистика, а манипуляция мнением.', 'That isn’t reporting any more; it’s manipulating public opinion.')),
    N('w8-redaktionsschluss', 'der', 'Redaktionsschluss', 'die Redaktionsschlüsse', 'C1', 'срок сдачи номера, дедлайн редакции', 'press deadline',
      ex('Bei [[Redaktionsschluss]] lag das Ergebnis noch nicht vor.', 'К моменту сдачи номера результата ещё не было.', 'The result was not yet available when we went to press.')),
    N('w8-halbwahrheit', 'die', 'Halbwahrheit', 'die Halbwahrheiten', 'C1', 'полуправда', 'half-truth',
      ex('[[Halbwahrheiten]] sind schwerer zu widerlegen als Lügen.', 'Полуправду опровергнуть труднее, чем ложь.', 'Half-truths are harder to refute than lies.')),
    N('w8-leserbrief', 'der', 'Leserbrief', 'die Leserbriefe', 'C1', 'письмо читателя в редакцию', 'letter to the editor',
      ex('Auf den Artikel kamen über zweihundert [[Leserbriefe]].', 'На статью пришло больше двухсот писем читателей.', 'The article prompted more than two hundred letters to the editor.')),
    N('w8-geruecht', 'das', 'Gerücht', 'die Gerüchte', 'B2', 'слух', 'rumour',
      ex('Das [[Gerücht]] verbreitete sich in wenigen Stunden.', 'Слух разлетелся за несколько часов.', 'The rumour spread within a few hours.')),
    N('w8-panikmache', 'die', 'Panikmache', '', 'C1', 'нагнетание паники', 'scaremongering',
      ex('Warnungen vor dem Sturm sind keine [[Panikmache]].', 'Предупреждать о буре — не значит сеять панику.', 'Warning people about the storm isn’t scaremongering.')),
    W('w8-oeffentlich-rechtlich', 'adj', 'öffentlich-rechtlich', 'C1', 'общественный (о СМИ)', 'public-service (broadcaster)',
      ex('Die [[öffentlich-rechtlichen]] Sender werden durch Beiträge finanziert.', 'Общественные телеканалы финансируются за счёт взносов.', 'Public-service broadcasters are funded by licence fees.')),
    N('w8-faktencheck', 'der', 'Faktencheck', 'die Faktenchecks', 'C1', 'проверка фактов', 'fact check',
      ex('Der [[Faktencheck]] zeigt: Die Zahl stimmt nicht.', 'Проверка фактов показывает: цифра неверна.', 'The fact check shows that the figure is wrong.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_climate', items: [
    N('w8-windkraft', 'die', 'Windkraft', '', 'C1', 'энергия ветра', 'wind power',
      ex('An der Küste deckt die [[Windkraft]] den gesamten Bedarf.', 'На побережье энергия ветра покрывает всю потребность.', 'On the coast wind power covers all the demand.')),
    N('w8-solaranlage', 'die', 'Solaranlage', 'die Solaranlagen', 'B2', 'солнечная электростанция, солнечные батареи', 'solar panels, solar power system',
      ex('Die [[Solaranlage]] auf dem Dach rechnet sich nach zwölf Jahren.', 'Солнечные батареи на крыше окупаются через двенадцать лет.', 'The solar panels on the roof pay for themselves after twelve years.')),
    N('w8-klimaneutralitaet', 'die', 'Klimaneutralität', '', 'C1', 'климатическая нейтральность', 'climate neutrality',
      ex('Bis 2040 will die Stadt [[Klimaneutralität]] erreichen.', 'К 2040 году город хочет стать климатически нейтральным.', 'The city wants to achieve climate neutrality by 2040.')),
    N('w8-gletscherschmelze', 'die', 'Gletscherschmelze', '', 'C1', 'таяние ледников', 'melting of the glaciers',
      ex('Die [[Gletscherschmelze]] bedroht die Wasserversorgung ganzer Täler.', 'Таяние ледников угрожает водоснабжению целых долин.', 'The melting of the glaciers threatens the water supply of whole valleys.')),
    N('w8-stromausfall', 'der', 'Stromausfall', 'die Stromausfälle', 'B2', 'отключение электричества', 'power cut',
      ex('Beim [[Stromausfall]] saßen wir drei Stunden im Dunkeln.', 'Когда отключили свет, мы три часа сидели в темноте.', 'During the power cut we sat in the dark for three hours.')),
    N('w8-fernwaerme', 'die', 'Fernwärme', '', 'C1', 'центральное отопление (от теплоцентрали)', 'district heating',
      ex('Unser Haus wird mit [[Fernwärme]] beheizt.', 'Наш дом отапливается от теплоцентрали.', 'Our building is heated by district heating.')),
    N('w8-wasserstoff', 'der', 'Wasserstoff', '', 'C1', 'водород', 'hydrogen',
      ex('Die Busse fahren mit [[Wasserstoff]] und stoßen nur Wasserdampf aus.', 'Автобусы ездят на водороде и выделяют только водяной пар.', 'The buses run on hydrogen and emit only water vapour.')),
    N('w8-extremwetter', 'das', 'Extremwetter', '', 'C1', 'экстремальная погода', 'extreme weather',
      ex('Versicherungen rechnen mit immer mehr Schäden durch [[Extremwetter]].', 'Страховщики ждут всё больше ущерба от экстремальной погоды.', 'Insurers expect more and more damage from extreme weather.')),
    W('w8-klimaschaedlich', 'adj', 'klimaschädlich', 'C1', 'вредный для климата', 'harmful to the climate',
      ex('Kurzstreckenflüge sind besonders [[klimaschädlich]].', 'Короткие перелёты особенно вредны для климата.', 'Short-haul flights are particularly harmful to the climate.')),
    N('w8-staudamm', 'der', 'Staudamm', 'die Staudämme', 'C1', 'плотина', 'dam',
      ex('Für den [[Staudamm]] mussten drei Dörfer weichen.', 'Ради плотины пришлось снести три деревни.', 'Three villages had to make way for the dam.')),
    V('w8-austrocknen', 'austrocknen', ['trocknet aus', 'trocknete aus', 'ist/hat ausgetrocknet'], 'C1', 'высыхать, пересыхать', 'to dry up, to dry out',
      ex('Im August [[trocknet]] der Bach völlig [[aus]].', 'В августе ручей полностью пересыхает.', 'In August the stream dries up completely.')),
    N('w8-ernteausfall', 'der', 'Ernteausfall', 'die Ernteausfälle', 'C1', 'неурожай, потеря урожая', 'crop failure',
      ex('Der Hagel führte zu massiven [[Ernteausfällen]].', 'Град привёл к огромным потерям урожая.', 'The hail led to massive crop failures.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_migration', items: [
    N('w8-asylantrag', 'der', 'Asylantrag', 'die Asylanträge', 'C1', 'заявление о предоставлении убежища', 'application for asylum',
      ex('Über ihren [[Asylantrag]] wurde erst nach zwei Jahren entschieden.', 'Решение по её заявлению об убежище приняли только через два года.', 'It took two years for a decision on her asylum application.')),
    N('w8-asylbewerber', 'der', 'Asylbewerber', 'die Asylbewerber', 'C1', 'проситель убежища', 'asylum seeker',
      ex('[[Asylbewerber]] dürfen in den ersten Monaten meist nicht arbeiten.', 'В первые месяцы просителям убежища обычно нельзя работать.', 'Asylum seekers are usually not allowed to work in the first few months.')),
    N('w8-fluchtursache', 'die', 'Fluchtursache', 'die Fluchtursachen', 'C1', 'причина бегства', 'reason for fleeing, cause of displacement',
      ex('Armut ist nicht die einzige [[Fluchtursache]].', 'Бедность — не единственная причина бегства.', 'Poverty is not the only reason why people flee.')),
    N('w8-heimatgefuehl', 'das', 'Heimatgefühl', 'die Heimatgefühle', 'C1', 'чувство родины', 'feeling of home',
      ex('Der Duft von Dill weckt bei mir [[Heimatgefühle]].', 'Запах укропа вызывает у меня чувство родного дома.', 'The smell of dill makes me feel at home.')),
    N('w8-zugehoerigkeit', 'die', 'Zugehörigkeit', 'die Zugehörigkeiten', 'C1', 'принадлежность', 'belonging, membership',
      ex('Der Fußballverein gab ihm ein Gefühl von [[Zugehörigkeit]].', 'Футбольный клуб дал ему чувство, что он свой.', 'The football club gave him a sense of belonging.')),
    W('w8-entwurzelt', 'adj', 'entwurzelt', 'C1', 'оторванный от корней', 'uprooted',
      ex('Nach dem dritten Umzug fühlte sie sich [[entwurzelt]].', 'После третьего переезда она чувствовала себя оторванной от корней.', 'After her third move she felt uprooted.')),
    N('w8-fremdenfeindlichkeit', 'die', 'Fremdenfeindlichkeit', '', 'C1', 'ксенофобия', 'xenophobia',
      ex('Gegen [[Fremdenfeindlichkeit]] gingen Tausende auf die Straße.', 'Против ксенофобии вышли на улицы тысячи людей.', 'Thousands took to the streets against xenophobia.')),
    N('w8-gastarbeiter', 'der', 'Gastarbeiter', 'die Gastarbeiter', 'C1', 'гастарбайтер (приглашённый рабочий 50–70-х)', 'guest worker',
      ex('Sein Großvater kam 1964 als [[Gastarbeiter]] nach Köln.', 'Его дед приехал в Кёльн в 1964 году как гастарбайтер.', 'His grandfather came to Cologne in 1964 as a guest worker.'), ['Историческое слово; о сегодняшних мигрантах так не говорят.', 'A historical term; not used for today’s migrants.']),
    N('w8-aussiedler', 'der', 'Aussiedler', 'die Aussiedler', 'C1', 'переселенец (этнический немец из Восточной Европы и бывшего СССР)', 'ethnic German resettler',
      ex('Viele Familien von [[Aussiedlern]] aus Kasachstan leben hier schon in dritter Generation.', 'Многие семьи переселенцев из Казахстана живут здесь уже в третьем поколении.', 'Many families of ethnic German resettlers from Kazakhstan have lived here for three generations.'), ['Приехавших с 1993 года официально называют Spätaussiedler.', 'Those arriving since 1993 are officially called Spätaussiedler.']),
    W('w8-staatenlos', 'adj', 'staatenlos', 'C1', 'не имеющий гражданства', 'stateless',
      ex('Nach dem Zerfall des Landes waren sie plötzlich [[staatenlos]].', 'После распада страны они вдруг оказались без гражданства.', 'After the country fell apart they were suddenly stateless.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_money', items: [
    N('w8-aktienkurs', 'der', 'Aktienkurs', 'die Aktienkurse', 'C1', 'курс акций', 'share price',
      ex('Der [[Aktienkurs]] brach um ein Drittel ein.', 'Курс акций упал на треть.', 'The share price fell by a third.')),
    N('w8-sparplan', 'der', 'Sparplan', 'die Sparpläne', 'C1', 'накопительный план', 'savings plan',
      ex('Mit dem [[Sparplan]] legt sie jeden Monat fünfzig Euro an.', 'По накопительному плану она вкладывает пятьдесят евро в месяц.', 'She invests fifty euros a month through a savings plan.')),
    N('w8-dividende', 'die', 'Dividende', 'die Dividenden', 'C1', 'дивиденд', 'dividend',
      ex('Dieses Jahr zahlt der Konzern keine [[Dividende]].', 'В этом году концерн не выплачивает дивиденды.', 'The group isn’t paying a dividend this year.')),
    N('w8-schuldenfalle', 'die', 'Schuldenfalle', 'die Schuldenfallen', 'C1', 'долговая ловушка', 'debt trap',
      ex('Ratenkäufe werden schnell zur [[Schuldenfalle]].', 'Покупки в рассрочку быстро превращаются в долговую ловушку.', 'Buying in instalments quickly becomes a debt trap.')),
    N('w8-geldanlage', 'die', 'Geldanlage', 'die Geldanlagen', 'C1', 'вложение денег', 'investment',
      ex('Gold gilt vielen als sichere [[Geldanlage]].', 'Золото многие считают надёжным вложением.', 'Many people regard gold as a safe investment.')),
    N('w8-boersencrash', 'der', 'Börsencrash', 'die Börsencrashs', 'C1', 'биржевой крах', 'stock market crash',
      ex('Beim [[Börsencrash]] verlor er sein halbes Vermögen.', 'Во время биржевого краха он потерял половину состояния.', 'He lost half his fortune in the stock market crash.')),
    N('w8-hypothek', 'die', 'Hypothek', 'die Hypotheken', 'C1', 'ипотека, залог недвижимости', 'mortgage',
      ex('Auf dem Haus lastet noch eine [[Hypothek]].', 'Дом ещё в ипотеке.', 'There’s still a mortgage on the house.')),
    N('w8-aktionaer', 'der', 'Aktionär', 'die Aktionäre', 'C1', 'акционер', 'shareholder',
      ex('Die [[Aktionäre]] stimmten der Übernahme zu.', 'Акционеры одобрили поглощение.', 'The shareholders approved the takeover.')),
    N('w8-immobilienblase', 'die', 'Immobilienblase', 'die Immobilienblasen', 'C1', 'пузырь на рынке недвижимости', 'property bubble',
      ex('Platzt die [[Immobilienblase]], trifft es auch die Banken.', 'Если лопнет пузырь на рынке недвижимости, пострадают и банки.', 'If the property bubble bursts, the banks will be hit too.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_crime', items: [
    N('w8-hehlerei', 'die', 'Hehlerei', 'die Hehlereien', 'C1', 'скупка и сбыт краденого', 'handling stolen goods',
      ex('Der Antiquitätenhändler wurde wegen [[Hehlerei]] verurteilt.', 'Торговца антиквариатом осудили за сбыт краденого.', 'The antiques dealer was convicted of handling stolen goods.')),
    N('w8-kronzeuge', 'der', 'Kronzeuge', 'die Kronzeugen', 'C1', 'соучастник, дающий показания против сообщников в обмен на смягчение наказания', 'accomplice who testifies for a lighter sentence',
      ex('Der [[Kronzeuge]] belastete seine früheren Komplizen schwer.', 'Пошедший на сделку соучастник дал изобличающие показания против бывших сообщников.', 'The witness who had struck a deal gave damning evidence against his former accomplices.')),
    N('w8-fahndung', 'die', 'Fahndung', 'die Fahndungen', 'C1', 'розыск', 'police search, manhunt',
      ex('Die [[Fahndung]] nach dem Täter läuft auf Hochtouren.', 'Розыск преступника идёт полным ходом.', 'The search for the culprit is in full swing.')),
    N('w8-geiselnahme', 'die', 'Geiselnahme', 'die Geiselnahmen', 'C1', 'захват заложников', 'hostage-taking',
      ex('Die [[Geiselnahme]] endete nach elf Stunden unblutig.', 'Захват заложников через одиннадцать часов закончился без крови.', 'The hostage-taking ended after eleven hours without bloodshed.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_collocations', items: [
    V('w8-in-betracht-ziehen', 'in Betracht ziehen', ['zieht in Betracht', 'zog in Betracht', 'hat in Betracht gezogen'], 'C1', 'принимать в расчёт, рассматривать как вариант', 'to consider',
      ex('[[Haben]] Sie auch eine Teilzeitstelle [[in Betracht gezogen]]?', 'Вы рассматривали и вариант с частичной занятостью?', 'Have you considered a part-time job as well?')),
    V('w8-in-kauf-nehmen', 'in Kauf nehmen', ['nimmt in Kauf', 'nahm in Kauf', 'hat in Kauf genommen'], 'C1', 'мириться с чем-то ради цели', 'to put up with, to accept',
      ex('Für das Haus im Grünen [[nehmen]] sie einen langen Arbeitsweg [[in Kauf]].', 'Ради дома на природе они мирятся с долгой дорогой на работу.', 'They put up with a long commute in return for a house in the country.')),
    V('w8-ruecksicht-nehmen', 'Rücksicht nehmen', ['nimmt Rücksicht', 'nahm Rücksicht', 'hat Rücksicht genommen'], 'C1', 'считаться с кем-то', 'to show consideration',
      ex('[[Nehmt]] bitte [[Rücksicht]] auf die Nachbarn!', 'Пожалуйста, считайтесь с соседями!', 'Please show some consideration for the neighbours!'), ['С предлогом: Rücksicht nehmen auf + Akkusativ.', 'With a preposition: Rücksicht nehmen auf + accusative.']),
    V('w8-einen-beitrag-leisten', 'einen Beitrag leisten', ['leistet einen Beitrag', 'leistete einen Beitrag', 'hat einen Beitrag geleistet'], 'C1', 'вносить вклад', 'to make a contribution',
      ex('Jeder kann [[einen]] kleinen [[Beitrag]] zum Klimaschutz [[leisten]].', 'Каждый может внести небольшой вклад в защиту климата.', 'Everyone can make a small contribution to climate protection.')),
    V('w8-massnahmen-ergreifen', 'Maßnahmen ergreifen', ['ergreift Maßnahmen', 'ergriff Maßnahmen', 'hat Maßnahmen ergriffen'], 'C1', 'принимать меры', 'to take measures',
      ex('Die Behörden [[ergriffen]] sofort [[Maßnahmen]] gegen die Seuche.', 'Власти сразу приняли меры против эпидемии.', 'The authorities immediately took measures against the epidemic.')),
    V('w8-auf-ablehnung-stossen', 'auf Ablehnung stoßen', ['stößt auf Ablehnung', 'stieß auf Ablehnung', 'ist auf Ablehnung gestoßen'], 'C1', 'встретить неприятие', 'to meet with rejection',
      ex('Sein Vorschlag [[stieß]] im Team [[auf Ablehnung]].', 'Его предложение встретило в команде неприятие.', 'His suggestion was rejected by the team.')),
    V('w8-schritt-halten', 'Schritt halten', ['hält Schritt', 'hielt Schritt', 'hat Schritt gehalten'], 'C1', 'идти в ногу, поспевать', 'to keep up, to keep pace',
      ex('Kleine Läden können mit dem Onlinehandel kaum [[Schritt halten]].', 'Маленькие магазины едва поспевают за онлайн-торговлей.', 'Small shops can hardly keep pace with online retail.')),
    V('w8-kritik-ueben', 'Kritik üben', ['übt Kritik', 'übte Kritik', 'hat Kritik geübt'], 'C1', 'критиковать, выступать с критикой', 'to criticise',
      ex('Die Opposition [[übte]] scharfe [[Kritik]] am Haushalt.', 'Оппозиция резко раскритиковала бюджет.', 'The opposition sharply criticised the budget.'), ['С предлогом: Kritik üben an + Dativ.', 'With a preposition: Kritik üben an + dative.'])
  ]});

  GT.register({ tab: 'words', topic: 'c1_family', items: [
    N('w8-tagesmutter', 'die', 'Tagesmutter', 'die Tagesmütter', 'C1', 'няня, которая берёт детей к себе домой', 'childminder',
      ex('Vormittags ist die Kleine bei einer [[Tagesmutter]].', 'По утрам малышка у няни.', 'In the mornings the little one is at a childminder’s.')),
    N('w8-stiefvater', 'der', 'Stiefvater', 'die Stiefväter', 'C1', 'отчим', 'stepfather',
      ex('Mit ihrem [[Stiefvater]] verstand sie sich vom ersten Tag an.', 'С отчимом она поладила с первого дня.', 'She got on with her stepfather from the very first day.')),
    N('w8-halbbruder', 'der', 'Halbbruder', 'die Halbbrüder', 'C1', 'единокровный или единоутробный брат (один общий родитель)', 'half-brother',
      ex('Von seinem [[Halbbruder]] erfuhr er erst mit vierzig.', 'О том, что у него есть брат по одному из родителей, он узнал лишь в сорок.', 'He only found out about his half-brother at forty.')),
    N('w8-patenkind', 'das', 'Patenkind', 'die Patenkinder', 'C1', 'крестник, крестница', 'godchild',
      ex('Zu Weihnachten schreibt sie jedem [[Patenkind]] einen Brief.', 'На Рождество она пишет каждому крестнику письмо.', 'At Christmas she writes a letter to each of her godchildren.')),
    N('w8-nachkomme', 'der', 'Nachkomme', 'die Nachkommen', 'C1', 'потомок', 'descendant',
      ex('Die [[Nachkommen]] des Malers leben heute in Kanada.', 'Потомки художника живут сегодня в Канаде.', 'The painter’s descendants live in Canada today.')),
    N('w8-ahnenforschung', 'die', 'Ahnenforschung', '', 'C1', 'изучение родословной', 'genealogy',
      ex('Seit der Rente betreibt er [[Ahnenforschung]].', 'Выйдя на пенсию, он занялся своей родословной.', 'Since retiring he has been researching his family tree.')),
    N('w8-hebamme', 'die', 'Hebamme', 'die Hebammen', 'C1', 'акушерка', 'midwife',
      ex('Die [[Hebamme]] kommt nach der Geburt noch bis zu zwölf Wochen ins Haus.', 'После родов акушерка может приходить на дом ещё до двенадцати недель.', 'The midwife keeps coming to the house for up to twelve weeks after the birth.')),
    N('w8-saeugling', 'der', 'Säugling', 'die Säuglinge', 'C1', 'грудной ребёнок', 'infant, baby',
      ex('Ein [[Säugling]] braucht alle paar Stunden Milch.', 'Грудному ребёнку каждые несколько часов нужно молоко.', 'A young baby needs milk every few hours.')),
    V('w8-stillen', 'stillen', ['stillt', 'stillte', 'hat gestillt'], 'C1', 'кормить грудью; утолять', 'to breastfeed; to satisfy',
      ex('Sie [[stillt]] ihre Tochter seit fünf Monaten.', 'Она уже пять месяцев кормит дочь грудью.', 'She’s been breastfeeding her daughter for five months.')),
    N('w8-schnuller', 'der', 'Schnuller', 'die Schnuller', 'B2', 'соска, пустышка', 'dummy, pacifier',
      ex('Ohne [[Schnuller]] schläft er nicht ein.', 'Без соски он не засыпает.', 'He won’t fall asleep without his dummy.')),
    N('w8-windel', 'die', 'Windel', 'die Windeln', 'B2', 'подгузник, пелёнка', 'nappy',
      ex('Nachts trägt sie noch eine [[Windel]].', 'На ночь ей ещё надевают подгузник.', 'She still wears a nappy at night.')),
    N('w8-taschengeld', 'das', 'Taschengeld', 'die Taschengelder', 'B2', 'карманные деньги', 'pocket money',
      ex('Er spart sein [[Taschengeld]] für ein gebrauchtes Rad.', 'Он копит карманные деньги на подержанный велосипед.', 'He’s saving his pocket money for a second-hand bike.')),
    V('w8-ermahnen', 'ermahnen', ['ermahnt', 'ermahnte', 'hat ermahnt'], 'C1', 'делать замечание, увещевать', 'to admonish, to tell off',
      ex('Ständig [[ermahnt]] sie ihn, gerade zu sitzen.', 'Она постоянно делает ему замечания, чтобы сидел прямо.', 'She’s always telling him to sit up straight.')),
    N('w8-helikoptereltern', 'die', 'Helikoptereltern', 'die Helikoptereltern', 'C1', 'гиперопекающие родители', 'helicopter parents',
      ex('[[Helikoptereltern]] fahren ihr Kind bis vor das Schultor.', 'Гиперопекающие родители подвозят ребёнка к самым воротам школы.', 'Helicopter parents drive their child right up to the school gate.'), ['Только во множественном числе; разговорное, с иронией.', 'Plural only; informal and ironic.']),
    N('w8-pflegekind', 'das', 'Pflegekind', 'die Pflegekinder', 'C1', 'приёмный ребёнок (под опекой)', 'foster child',
      ex('Neben zwei eigenen haben sie ein [[Pflegekind]] aufgenommen.', 'Кроме двух своих детей они взяли приёмного.', 'They’ve taken in a foster child alongside their own two.')),
    N('w8-waise', 'die', 'Waise', 'die Waisen', 'C1', 'сирота', 'orphan',
      ex('Mit neun Jahren war sie [[Waise]].', 'В девять лет она осталась сиротой.', 'She was an orphan at the age of nine.')),
    W('w8-kinderlos', 'adj', 'kinderlos', 'C1', 'бездетный', 'childless',
      ex('Das Paar blieb [[kinderlos]] und bereute es nie.', 'Пара осталась бездетной и никогда об этом не жалела.', 'The couple remained childless and never regretted it.')),
    V('w8-enterben', 'enterben', ['enterbt', 'enterbte', 'hat enterbt'], 'C1', 'лишить наследства', 'to disinherit',
      ex('Aus Wut über die Heirat [[enterbte]] er seinen Sohn.', 'Разгневанный этим браком, он лишил сына наследства.', 'Furious about the marriage, he disinherited his son.')),
    V('w8-bemuttern', 'bemuttern', ['bemuttert', 'bemutterte', 'hat bemuttert'], 'C1', 'опекать, как маленького', 'to mother, to fuss over',
      ex('Hör auf, mich zu [[bemuttern]], ich bin dreißig!', 'Хватит меня опекать, мне тридцать лет!', 'Stop mothering me – I’m thirty!')),
    N('w8-verwandtschaft', 'die', 'Verwandtschaft', 'die Verwandtschaften', 'C1', 'родня; родство', 'relatives; kinship',
      ex('Zur Hochzeit kam die ganze [[Verwandtschaft]] aus Polen.', 'На свадьбу приехала вся родня из Польши.', 'All the relatives came from Poland for the wedding.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_religion', items: [
    N('w8-priester', 'der', 'Priester', 'die Priester', 'B2', 'священник', 'priest',
      ex('Der [[Priester]] sprach leise ein Gebet.', 'Священник тихо прочёл молитву.', 'The priest quietly said a prayer.'), ['«Priester» — в католической и православной церкви; у протестантов — «Pfarrer», но так называют и католического приходского священника.', '“Priester” is Catholic or Orthodox; a Protestant minister is a “Pfarrer”, a word also used for a Catholic parish priest.']),
    N('w8-bischof', 'der', 'Bischof', 'die Bischöfe', 'C1', 'епископ', 'bishop',
      ex('Der [[Bischof]] weihte die neue Kapelle ein.', 'Епископ освятил новую часовню.', 'The bishop consecrated the new chapel.')),
    N('w8-papst', 'der', 'Papst', 'die Päpste', 'B2', 'папа римский', 'pope',
      ex('Der [[Papst]] rief zum Frieden auf.', 'Папа римский призвал к миру.', 'The Pope called for peace.')),
    N('w8-altar', 'der', 'Altar', 'die Altäre', 'C1', 'алтарь', 'altar',
      ex('Auf dem [[Altar]] brennen zwei Kerzen.', 'На алтаре горят две свечи.', 'Two candles are burning on the altar.')),
    V('w8-beichten', 'beichten', ['beichtet', 'beichtete', 'hat gebeichtet'], 'C1', 'исповедоваться; признаваться', 'to confess',
      ex('Ich muss dir etwas [[beichten]]: Ich habe die Vase zerbrochen.', 'Должен тебе кое в чём признаться: вазу разбил я.', 'I’ve got a confession to make: I broke the vase.')),
    V('w8-segnen', 'segnen', ['segnet', 'segnete', 'hat gesegnet'], 'C1', 'благословлять', 'to bless',
      ex('Zum Schluss [[segnete]] der Pfarrer die Gemeinde.', 'В конце пастор благословил прихожан.', 'At the end the pastor blessed the congregation.')),
    N('w8-konfirmation', 'die', 'Konfirmation', 'die Konfirmationen', 'C1', 'конфирмация', 'confirmation (Protestant)',
      ex('Zur [[Konfirmation]] bekam sie eine Uhr von ihrer Patin.', 'На конфирмацию крёстная подарила ей часы.', 'Her godmother gave her a watch for her confirmation.')),
    V('w8-pilgern', 'pilgern', ['pilgert', 'pilgerte', 'ist gepilgert'], 'C1', 'совершать паломничество', 'to go on a pilgrimage',
      ex('Nach der Trennung [[ist]] er nach Santiago [[gepilgert]].', 'После расставания он отправился в паломничество в Сантьяго.', 'After the break-up he went on a pilgrimage to Santiago.')),
    W('w8-heilig', 'adj', 'heilig', 'B2', 'святой, священный', 'holy, sacred',
      ex('Der Sonntag ist ihm [[heilig]], da arbeitet er nie.', 'Воскресенье для него свято: в этот день он никогда не работает.', 'Sunday is sacred to him – he never works then.')),
    N('w8-auferstehung', 'die', 'Auferstehung', 'die Auferstehungen', 'C1', 'воскресение', 'resurrection',
      ex('Zu Ostern feiern Christen die [[Auferstehung]] Jesu.', 'На Пасху христиане празднуют воскресение Иисуса.', 'At Easter Christians celebrate the resurrection of Jesus.')),
    N('w8-ramadan', 'der', 'Ramadan', '', 'C1', 'Рамадан', 'Ramadan',
      ex('Im [[Ramadan]] fasten viele Muslime von der Morgendämmerung bis zum Sonnenuntergang.', 'В Рамадан многие мусульмане постятся от рассвета до захода солнца.', 'During Ramadan many Muslims fast from dawn to sunset.')),
    N('w8-religionsfreiheit', 'die', 'Religionsfreiheit', '', 'C1', 'свобода вероисповедания', 'religious freedom',
      ex('Die [[Religionsfreiheit]] ist im Grundgesetz verankert.', 'Свобода вероисповедания закреплена в конституции Германии.', 'Religious freedom is enshrined in the German constitution.')),
    N('w8-prophet', 'der', 'Prophet', 'die Propheten', 'C1', 'пророк', 'prophet',
      ex('Der [[Prophet]] gilt im eigenen Land nichts.', 'Нет пророка в своём отечестве.', 'A prophet has no honour in his own country.')),
    N('w8-erloesung', 'die', 'Erlösung', 'die Erlösungen', 'C1', 'спасение, избавление', 'salvation, release',
      ex('Nach langer Krankheit war der Tod für ihn eine [[Erlösung]].', 'После долгой болезни смерть была для него избавлением.', 'After a long illness death came to him as a release.')),
    N('w8-weihrauch', 'der', 'Weihrauch', '', 'C1', 'ладан', 'incense',
      ex('In der Kirche hing noch der Duft von [[Weihrauch]].', 'В церкви ещё стоял запах ладана.', 'The scent of incense still hung in the church.')),
    N('w8-saekularisierung', 'die', 'Säkularisierung', 'die Säkularisierungen', 'C1', 'секуляризация', 'secularisation',
      ex('Mit der [[Säkularisierung]] verlor die Kirche an Einfluss.', 'С секуляризацией церковь утратила влияние.', 'With secularisation the church lost influence.')),
    N('w8-bestattung', 'die', 'Bestattung', 'die Bestattungen', 'C1', 'погребение, похороны', 'funeral, burial',
      ex('Die [[Bestattung]] findet im engsten Familienkreis statt.', 'Похороны пройдут в узком семейном кругу.', 'The funeral will be for close family only.')),
    N('w8-wiedergeburt', 'die', 'Wiedergeburt', 'die Wiedergeburten', 'C1', 'перерождение, возрождение', 'rebirth, reincarnation',
      ex('Im Buddhismus spielt die [[Wiedergeburt]] eine zentrale Rolle.', 'В буддизме перерождение играет центральную роль.', 'Rebirth plays a central role in Buddhism.')),
    W('w8-fromm', 'adj', 'fromm', 'C1', 'набожный, благочестивый', 'devout, pious',
      ex('Die Großmutter war sehr [[fromm]] und ging täglich in die Kirche.', 'Бабушка была очень набожной и каждый день ходила в церковь.', 'Grandmother was very devout and went to church every day.')),
    N('w8-schutzengel', 'der', 'Schutzengel', 'die Schutzengel', 'C1', 'ангел-хранитель', 'guardian angel',
      ex('Bei dem Unfall hatte er wohl einen [[Schutzengel]].', 'В этой аварии его, видно, спас ангел-хранитель.', 'He must have had a guardian angel in that accident.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_war', items: [
    N('w8-waffenruhe', 'die', 'Waffenruhe', 'die Waffenruhen', 'C1', 'временное прекращение огня, перемирие', 'truce, (temporary) ceasefire',
      ex('Die [[Waffenruhe]] hielt nur wenige Stunden.', 'Перемирие продержалось всего несколько часов.', 'The truce lasted only a few hours.')),
    N('w8-soldat', 'der', 'Soldat', 'die Soldaten', 'B2', 'солдат', 'soldier',
      ex('Der junge [[Soldat]] schrieb seiner Mutter jeden Tag.', 'Молодой солдат каждый день писал матери.', 'The young soldier wrote to his mother every day.')),
    N('w8-wehrdienst', 'der', 'Wehrdienst', '', 'C1', 'военная служба', 'military service',
      ex('Nach dem [[Wehrdienst]] begann er eine Lehre als Koch.', 'После военной службы он пошёл учиться на повара.', 'After his military service he began training as a chef.')),
    V('w8-aufruesten', 'aufrüsten', ['rüstet auf', 'rüstete auf', 'hat aufgerüstet'], 'C1', 'вооружаться, наращивать вооружения', 'to arm, to build up weapons',
      ex('Beide Seiten [[rüsten]] seit Jahren heimlich [[auf]].', 'Обе стороны уже годами тайно вооружаются.', 'Both sides have been secretly building up their weapons for years.')),
    N('w8-atomwaffe', 'die', 'Atomwaffe', 'die Atomwaffen', 'C1', 'ядерное оружие', 'nuclear weapon',
      ex('Das Land hat auf [[Atomwaffen]] verzichtet.', 'Страна отказалась от ядерного оружия.', 'The country has given up nuclear weapons.')),
    N('w8-panzer', 'der', 'Panzer', 'die Panzer', 'B2', 'танк; панцирь', 'tank; shell (of an animal)',
      ex('[[Panzer]] rollten durch die menschenleeren Straßen.', 'По безлюдным улицам катились танки.', 'Tanks rolled through the deserted streets.')),
    N('w8-sprengstoff', 'der', 'Sprengstoff', 'die Sprengstoffe', 'C1', 'взрывчатка', 'explosive',
      ex('In dem Koffer fand die Polizei [[Sprengstoff]].', 'В чемодане полиция нашла взрывчатку.', 'The police found explosives in the suitcase.')),
    V('w8-belagern', 'belagern', ['belagert', 'belagerte', 'hat belagert'], 'C1', 'осаждать', 'to besiege',
      ex('Neun Monate lang wurde die Stadt [[belagert]].', 'Город осаждали девять месяцев.', 'The city was besieged for nine months.')),
    V('w8-einmarschieren', 'einmarschieren', ['marschiert ein', 'marschierte ein', 'ist einmarschiert'], 'C1', 'войти (о войсках), вторгнуться', 'to invade, to march in',
      ex('Im Morgengrauen [[marschierten]] die Truppen [[ein]].', 'На рассвете вошли войска.', 'The troops marched in at dawn.')),
    N('w8-kapitulation', 'die', 'Kapitulation', 'die Kapitulationen', 'C1', 'капитуляция', 'surrender',
      ex('Der General unterschrieb die bedingungslose [[Kapitulation]].', 'Генерал подписал безоговорочную капитуляцию.', 'The general signed the unconditional surrender.')),
    N('w8-sieg', 'der', 'Sieg', 'die Siege', 'B2', 'победа', 'victory',
      ex('Dieser [[Sieg]] hatte einen hohen Preis.', 'За эту победу заплатили дорогой ценой.', 'This victory came at a high price.')),
    N('w8-fluechtlingslager', 'das', 'Flüchtlingslager', 'die Flüchtlingslager', 'C1', 'лагерь беженцев', 'refugee camp',
      ex('In dem [[Flüchtlingslager]] fehlt es an sauberem Wasser.', 'В лагере беженцев не хватает чистой воды.', 'There is a shortage of clean water in the refugee camp.')),
    N('w8-hinterbliebene', 'der', 'Hinterbliebene', 'die Hinterbliebenen', 'C1', 'родственник погибшего, умершего', 'bereaved relative',
      ex('Die [[Hinterbliebenen]] erhalten eine Rente.', 'Родственники погибших получают пенсию.', 'The bereaved relatives receive a pension.'), ['Склоняется как прилагательное; обычно во множественном числе.', 'Declined like an adjective; usually plural.']),
    N('w8-voelkerrecht', 'das', 'Völkerrecht', '', 'C1', 'международное право', 'international law',
      ex('Der Angriff verstößt gegen das [[Völkerrecht]].', 'Это нападение нарушает международное право.', 'The attack violates international law.')),
    N('w8-annexion', 'die', 'Annexion', 'die Annexionen', 'C1', 'аннексия', 'annexation',
      ex('Die [[Annexion]] wurde von kaum einem Staat anerkannt.', 'Аннексию не признало почти ни одно государство.', 'Hardly any state recognised the annexation.')),
    V('w8-desertieren', 'desertieren', ['desertiert', 'desertierte', 'ist desertiert'], 'C1', 'дезертировать', 'to desert',
      ex('Er [[desertierte]], weil er nicht auf Zivilisten schießen wollte.', 'Он дезертировал, потому что не хотел стрелять в мирных жителей.', 'He deserted because he refused to shoot at civilians.')),
    N('w8-buergerkrieg', 'der', 'Bürgerkrieg', 'die Bürgerkriege', 'C1', 'гражданская война', 'civil war',
      ex('Im [[Bürgerkrieg]] standen sich sogar Brüder gegenüber.', 'В гражданской войне друг против друга стояли даже братья.', 'In the civil war even brothers fought on opposite sides.')),
    N('w8-unterhaendler', 'der', 'Unterhändler', 'die Unterhändler', 'C1', 'переговорщик', 'negotiator',
      ex('Die [[Unterhändler]] trafen sich an einem geheimen Ort.', 'Переговорщики встретились в тайном месте.', 'The negotiators met at a secret location.')),
    N('w8-militaerputsch', 'der', 'Militärputsch', 'die Militärputsche', 'C1', 'военный переворот', 'military coup',
      ex('Nach dem [[Militärputsch]] floh der Präsident ins Ausland.', 'После военного переворота президент бежал за границу.', 'After the military coup the president fled abroad.')),
    W('w8-verfeindet', 'adj', 'verfeindet', 'C1', 'враждующий', 'hostile, feuding',
      ex('Die beiden [[verfeindeten]] Lager reden wieder miteinander.', 'Два враждующих лагеря снова разговаривают друг с другом.', 'The two feuding camps are talking to each other again.'))
  ]});
})();
