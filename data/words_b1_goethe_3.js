/* German B1 vocabulary from the Goethe-Zertifikat B1 Wortliste, third large batch (2026-12-23). Original examples; ids are permanent. */
(function () {
  'use strict';
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function X(o, level, ru, en, e, note) {
    o.level = level; o.ru = ru; o.en = en; o.de = o.t;
    o.examples = Array.isArray(e) ? e : [e];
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

  GT.register({ tab: 'words', topic: 'health', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 68
    V('b1-g2-operieren', 'operieren', ['operiert', 'operierte', 'hat operiert'], 'B1', 'оперировать', 'to operate on',
      ex('Sein Knie muss nächste Woche [[operiert]] werden.', 'На следующей неделе ему должны прооперировать колено.', 'His knee has to be operated on next week.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    N('b1-g2-besserung', 'die', 'Besserung', '', 'B1', 'улучшение, выздоровление', 'improvement, recovery',
      ex('Ich habe gehört, du bist krank. Gute [[Besserung]]!', 'Я слышал, ты болеешь. Выздоравливай!', 'I heard you’re ill. Get well soon!')),
    // Goethe-Zertifikat B1 Wortliste, S. 46
    N('b1-g2-gift', 'das', 'Gift', 'die Gifte', 'B1', 'яд', 'poison',
      ex('Vorsicht, diese Beeren enthalten [[Gift]].', 'Осторожно, эти ягоды содержат яд.', 'Careful, these berries contain poison.'), ['Ложный друг: английское gift — «подарок» (das Geschenk).', 'False friend: an English “gift” is das Geschenk.']),
    W('b1-g2-giftig', 'adj', 'giftig', 'B1', 'ядовитый', 'poisonous, toxic',
      ex('Manche Pilze sind sehr [[giftig]].', 'Некоторые грибы очень ядовиты.', 'Some mushrooms are very poisonous.')),
    // Goethe-Zertifikat B1 Wortliste, S. 95
    N('b1-g2-vorsicht', 'die', 'Vorsicht', '', 'B1', 'осторожность', 'caution, care',
      ex('[[Vorsicht]], die Stufe ist rutschig!', 'Осторожно, ступенька скользкая!', 'Careful, the step is slippery!')),
    // Goethe-Zertifikat B1 Wortliste, S. 68
    N('b1-g2-opfer', 'das', 'Opfer', 'die Opfer', 'B1', 'жертва, пострадавший', 'victim',
      ex('Die [[Opfer]] des Unfalls wurden sofort ins Krankenhaus gebracht.', 'Пострадавших в аварии сразу доставили в больницу.', 'The victims of the accident were taken to hospital immediately.')),
    // Goethe-Zertifikat B1 Wortliste, S. 24
    W('b1-g2-behindert', 'adj', 'behindert', 'B1', 'имеющий инвалидность; для инвалидов', 'disabled',
      ex('Für [[behinderte]] Menschen gibt es einen Aufzug am Eingang.', 'Для людей с инвалидностью у входа есть лифт.', 'There’s a lift at the entrance for disabled people.'), ['Нейтральнее: Menschen mit Behinderung.', 'More neutral: Menschen mit Behinderung.']),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    W('b1-g2-betrunken', 'adj', 'betrunken', 'B1', 'пьяный', 'drunk',
      ex('Wer [[betrunken]] Auto fährt, verliert den Führerschein.', 'Кто водит пьяным, лишается прав.', 'Anyone who drives drunk loses their licence.')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    N('b1-g2-gefahr', 'die', 'Gefahr', 'die Gefahren', 'B1', 'опасность', 'danger',
      ex('Die Ärztin sagt, er ist außer [[Gefahr]].', 'Врач говорит, что он вне опасности.', 'The doctor says he’s out of danger.')),
    W('b1-g2-gefaehrlich', 'adj', 'gefährlich', 'B1', 'опасный', 'dangerous',
      ex('Es ist [[gefährlich]], bei Rot über die Straße zu gehen.', 'Опасно переходить дорогу на красный свет.', 'It’s dangerous to cross the street on red.')),
    // Goethe-Zertifikat B1 Wortliste, S. 87
    W('b1-g2-toedlich', 'adj', 'tödlich', 'B1', 'смертельный', 'fatal, deadly',
      ex('Zu viel von diesem Medikament kann [[tödlich]] sein.', 'Слишком большая доза этого лекарства может быть смертельной.', 'Too much of this medicine can be fatal.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    V('b1-g2-betreuen', 'betreuen', ['betreut', 'betreute', 'hat betreut'], 'B1', 'ухаживать, присматривать; курировать', 'to look after, care for',
      ex('Eine Krankenschwester [[betreut]] die alten Menschen zu Hause.', 'Медсестра ухаживает за пожилыми людьми на дому.', 'A nurse looks after the elderly people at home.')),
    // Goethe-Zertifikat B1 Wortliste, S. 40
    N('b1-g2-feuerwehr', 'die', 'Feuerwehr', 'die Feuerwehren', 'B1', 'пожарная служба', 'fire brigade',
      ex('Rufen Sie sofort die [[Feuerwehr]], im Keller brennt es!', 'Срочно вызывайте пожарных, в подвале горит!', 'Call the fire brigade at once, there’s a fire in the basement!'))
  ]});

  GT.register({ tab: 'words', topic: 'body', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 27
    W('b1-g2-blind', 'adj', 'blind', 'B1', 'слепой', 'blind',
      ex('Er ist seit seiner Geburt [[blind]].', 'Он слепой от рождения.', 'He has been blind since birth.')),
    // Goethe-Zertifikat B1 Wortliste, S. 86
    W('b1-g2-taub', 'adj', 'taub', 'B1', 'глухой; онемевший', 'deaf; numb',
      ex('Mein Großvater ist auf einem Ohr fast [[taub]].', 'Мой дедушка почти глух на одно ухо.', 'My grandfather is almost deaf in one ear.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    N('b1-g2-muskel', 'der', 'Muskel', 'die Muskeln', 'B1', 'мышца', 'muscle',
      ex('Nach dem Training tun mir alle [[Muskeln]] weh.', 'После тренировки у меня болят все мышцы.', 'All my muscles ache after training.')),
    // Goethe-Zertifikat B1 Wortliste, S. 66
    N('b1-g2-nerv', 'der', 'Nerv', 'die Nerven', 'B1', 'нерв', 'nerve',
      ex('Der Zahnarzt hat einen [[Nerv]] getroffen, das tat sehr weh.', 'Стоматолог задел нерв, это было очень больно.', 'The dentist hit a nerve and it really hurt.')),
    // Goethe-Zertifikat B1 Wortliste, S. 78
    N('b1-g2-schulter', 'die', 'Schulter', 'die Schultern', 'B1', 'плечо', 'shoulder',
      ex('Ich habe Schmerzen in der rechten [[Schulter]].', 'У меня болит правое плечо.', 'I have pain in my right shoulder.')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    N('b1-g2-knie', 'das', 'Knie', 'die Knie', 'B1', 'колено', 'knee',
      ex('Beim Fußball habe ich mir das [[Knie]] verletzt.', 'Играя в футбол, я повредил колено.', 'I injured my knee playing football.')),
    // Goethe-Zertifikat B1 Wortliste, S. 61
    N('b1-g2-lippe', 'die', 'Lippe', 'die Lippen', 'B1', 'губа', 'lip',
      ex('Im Winter habe ich immer trockene [[Lippen]].', 'Зимой у меня всегда сухие губы.', 'I always have dry lips in winter.')),
    // Goethe-Zertifikat B1 Wortliste, S. 100
    N('b1-g2-zigarette', 'die', 'Zigarette', 'die Zigaretten', 'B1', 'сигарета', 'cigarette',
      ex('Sie hat seit zwei Jahren keine [[Zigarette]] mehr geraucht.', 'Она уже два года не выкурила ни одной сигареты.', 'She hasn’t smoked a cigarette for two years.')),
    // Goethe-Zertifikat B1 Wortliste, S. 73
    N('b1-g2-raucher', 'der', 'Raucher', 'die Raucher', 'B1', 'курильщик', 'smoker',
      ex('Als starker [[Raucher]] hat er oft Husten.', 'Как заядлый курильщик, он часто кашляет.', 'As a heavy smoker, he often has a cough.')),
    // Goethe-Zertifikat B1 Wortliste, S. 97
    V('b1-g2-wehtun', 'wehtun', ['tut weh', 'tat weh', 'hat wehgetan'], 'B1', 'болеть, причинять боль', 'to hurt',
      ex('Wo [[tut]] es denn genau [[weh]]?', 'Где именно болит?', 'Where exactly does it hurt?')),
    // Goethe-Zertifikat B1 Wortliste, S. 37
    V('b1-g2-ernaehren', 'sich ernähren', ['ernährt sich', 'ernährte sich', 'hat sich ernährt'], 'B1', 'питаться', 'to eat (a certain diet)',
      ex('Seit der Diagnose [[ernährt]] er sich viel gesünder.', 'После постановки диагноза он питается намного здоровее.', 'Since the diagnosis he has been eating much more healthily.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    V('b1-g2-bewegen', 'sich bewegen', ['bewegt sich', 'bewegte sich', 'hat sich bewegt'], 'B1', 'двигаться', 'to move, get exercise',
      ex('Wer im Büro sitzt, sollte sich mehr [[bewegen]].', 'Тем, кто сидит в офисе, стоит больше двигаться.', 'People who sit in an office should get more exercise.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    N('b1-g2-bewegung', 'die', 'Bewegung', 'die Bewegungen', 'B1', 'движение', 'movement, exercise',
      ex('[[Bewegung]] an der frischen Luft tut dir gut.', 'Движение на свежем воздухе тебе полезно.', 'Exercise in the fresh air is good for you.')),
    // Goethe-Zertifikat B1 Wortliste, S. 96
    W('b1-g2-wach', 'adj', 'wach', 'B1', 'бодрствующий, не спящий', 'awake',
      ex('Um drei Uhr nachts war ich plötzlich [[wach]].', 'В три часа ночи я внезапно проснулся.', 'At three in the morning I was suddenly awake.')),
    // Goethe-Zertifikat B1 Wortliste, S. 83
    V('b1-g2-stechen', 'stechen', ['sticht', 'stach', 'hat gestochen'], 'B1', 'колоть, жалить', 'to sting, prick',
      ex('Eine Biene hat mich in den Fuß [[gestochen]].', 'Пчела ужалила меня в ногу.', 'A bee stung me on the foot.')),
    // Goethe-Zertifikat B1 Wortliste, S. 24
    V('b1-g2-beissen', 'beißen', ['beißt', 'biss', 'hat gebissen'], 'B1', 'кусать', 'to bite',
      ex('Keine Angst, der Hund [[beißt]] nicht.', 'Не бойтесь, собака не кусается.', 'Don’t worry, the dog doesn’t bite.')),
    // Goethe-Zertifikat B1 Wortliste, S. 37
    V('b1-g2-erkaelten', 'sich erkälten', ['erkältet sich', 'erkältete sich', 'hat sich erkältet'], 'B1', 'простудиться', 'to catch a cold',
      ex('Zieh dich warm an, sonst [[erkältest]] du dich.', 'Оденься теплее, а то простудишься.', 'Dress warmly or you’ll catch a cold.')),
    // Goethe-Zertifikat B1 Wortliste, S. 98
    V('b1-g2-wiegen', 'wiegen', ['wiegt', 'wog', 'hat gewogen'], 'B1', 'весить; взвешивать', 'to weigh',
      ex('Das Baby [[wiegt]] jetzt schon fünf Kilo.', 'Малыш весит уже пять килограммов.', 'The baby already weighs five kilos.'))
  ]});

  GT.register({ tab: 'words', topic: 'work', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 21
    N('b1-g2-aushilfe', 'die', 'Aushilfe', 'die Aushilfen', 'B1', 'временный работник, подмена', 'temporary help, casual worker',
      ex('Für das Weihnachtsgeschäft suchen wir noch [[Aushilfen]].', 'На рождественский сезон мы ищем временных работников.', 'We’re still looking for temporary staff for the Christmas season.')),
    N('b1-g2-arbeitslosigkeit', 'die', 'Arbeitslosigkeit', '', 'B1', 'безработица', 'unemployment',
      ex('In dieser Region ist die [[Arbeitslosigkeit]] ziemlich hoch.', 'В этом регионе довольно высокая безработица.', 'Unemployment is quite high in this region.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    N('b1-g2-betrieb', 'der', 'Betrieb', 'die Betriebe', 'B1', 'предприятие; работа (в действии)', 'business, company; operation',
      ex('In unserem [[Betrieb]] arbeiten vierzig Leute.', 'На нашем предприятии работает сорок человек.', 'Forty people work in our company.')),
    // Goethe-Zertifikat B1 Wortliste, S. 36
    N('b1-g2-erfolg', 'der', 'Erfolg', 'die Erfolge', 'B1', 'успех', 'success',
      ex('Ich wünsche dir viel [[Erfolg]] bei der Prüfung!', 'Желаю тебе успехов на экзамене!', 'I wish you every success in the exam!')),
    // Goethe-Zertifikat B1 Wortliste, S. 36
    W('b1-g2-erfolgreich', 'adj', 'erfolgreich', 'B1', 'успешный', 'successful',
      ex('Sie hat ihre Ausbildung [[erfolgreich]] abgeschlossen.', 'Она успешно закончила профессиональное обучение.', 'She successfully completed her training.')),
    // Goethe-Zertifikat B1 Wortliste, S. 38
    N('b1-g2-fabrik', 'die', 'Fabrik', 'die Fabriken', 'B1', 'завод, фабрика', 'factory',
      ex('Die [[Fabrik]] produziert rund um die Uhr.', 'Завод работает круглосуточно.', 'The factory produces around the clock.'), ['Ложный друг: английское fabric — «ткань» (der Stoff).', 'False friend: English “fabric” is der Stoff.']),
    // Goethe-Zertifikat B1 Wortliste, S. 38
    N('b1-g2-fachmann', 'der', 'Fachmann', 'die Fachleute', 'B1', 'специалист', 'expert, specialist',
      ex('Die Heizung sollte lieber ein [[Fachmann]] reparieren.', 'Ремонт отопления лучше доверить специалисту.', 'It would be better to have the heating repaired by a specialist.'), ['Женский род: die Fachfrau; множественное: die Fachleute.', 'Feminine: die Fachfrau; plural: die Fachleute.']),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    N('b1-g2-fortbildung', 'die', 'Fortbildung', 'die Fortbildungen', 'B1', 'повышение квалификации', 'further training',
      ex('Meine Chefin bezahlt mir eine [[Fortbildung]] in Excel.', 'Начальница оплачивает мне курс повышения квалификации по Excel.', 'My boss is paying for me to take a training course in Excel.')),
    // Goethe-Zertifikat B1 Wortliste, S. 49
    N('b1-g2-hersteller', 'der', 'Hersteller', 'die Hersteller', 'B1', 'производитель', 'manufacturer',
      ex('Bei Problemen wenden Sie sich bitte an den [[Hersteller]].', 'При возникновении проблем обращайтесь к производителю.', 'If there are problems, please contact the manufacturer.')),
    // Goethe-Zertifikat B1 Wortliste, S. 51
    N('b1-g2-industrie', 'die', 'Industrie', 'die Industrien', 'B1', 'промышленность', 'industry',
      ex('In der [[Industrie]] verdient man oft mehr als im Handel.', 'В промышленности часто зарабатывают больше, чем в торговле.', 'You often earn more in industry than in retail.')),
    // Goethe-Zertifikat B1 Wortliste, S. 54
    N('b1-g2-karriere', 'die', 'Karriere', 'die Karrieren', 'B1', 'карьера', 'career',
      ex('Sie möchte im Ausland [[Karriere]] machen.', 'Она хочет сделать карьеру за границей.', 'She wants to make a career abroad.')),
    // Goethe-Zertifikat B1 Wortliste, S. 56
    N('b1-g2-konferenz', 'die', 'Konferenz', 'die Konferenzen', 'B1', 'конференция, совещание', 'conference',
      ex('Die [[Konferenz]] findet dieses Jahr in Leipzig statt.', 'Конференция в этом году проходит в Лейпциге.', 'The conference is taking place in Leipzig this year.')),
    // Goethe-Zertifikat B1 Wortliste, S. 60
    N('b1-g2-leistung', 'die', 'Leistung', 'die Leistungen', 'B1', 'достижение, результат работы; услуга', 'performance, achievement; service',
      ex('Für ihre gute [[Leistung]] bekam sie eine Prämie.', 'За хорошую работу она получила премию.', 'She received a bonus for her good performance.')),
    // Goethe-Zertifikat B1 Wortliste, S. 60
    N('b1-g2-lehrling', 'der', 'Lehrling', 'die Lehrlinge', 'B1', 'ученик (на производстве)', 'apprentice',
      ex('Der [[Lehrling]] lernt gerade, wie man Brot backt.', 'Ученик сейчас учится печь хлеб.', 'The apprentice is learning how to bake bread.'), ['Официально сегодня чаще: der / die Auszubildende (Azubi).', 'The official term today is der / die Auszubildende (Azubi).']),
    // Goethe-Zertifikat B1 Wortliste, S. 59
    N('b1-g2-lehrstelle', 'die', 'Lehrstelle', 'die Lehrstellen', 'B1', 'место для профобучения', 'apprenticeship place',
      ex('Nach der Schule sucht er eine [[Lehrstelle]] als Tischler.', 'После школы он ищет место ученика столяра.', 'After school he’s looking for an apprenticeship as a carpenter.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-maschine', 'die', 'Maschine', 'die Maschinen', 'B1', 'машина, станок', 'machine',
      ex('Die [[Maschine]] schaltet sich automatisch aus.', 'Станок выключается автоматически.', 'The machine switches itself off automatically.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-mechaniker', 'der', 'Mechaniker', 'die Mechaniker', 'B1', 'механик', 'mechanic',
      ex('Der [[Mechaniker]] hat den Fehler sofort gefunden.', 'Механик сразу нашёл неисправность.', 'The mechanic found the fault straight away.')),
    // Goethe-Zertifikat B1 Wortliste, S. 69
    V('b1-g2-organisieren', 'organisieren', ['organisiert', 'organisierte', 'hat organisiert'], 'B1', 'организовывать', 'to organise',
      ex('Wer [[organisiert]] dieses Jahr die Weihnachtsfeier?', 'Кто в этом году организует рождественский вечер?', 'Who is organising the Christmas party this year?')),
    // Goethe-Zertifikat B1 Wortliste, S. 70
    N('b1-g2-personal', 'das', 'Personal', '', 'B1', 'персонал', 'staff, personnel',
      ex('Das Hotel sucht dringend [[Personal]] für die Küche.', 'Отель срочно ищет персонал на кухню.', 'The hotel urgently needs staff for the kitchen.')),
    // Goethe-Zertifikat B1 Wortliste, S. 70
    V('b1-g2-planen', 'planen', ['plant', 'plante', 'hat geplant'], 'B1', 'планировать', 'to plan',
      ex('Wir [[planen]], im Herbst eine neue Filiale zu eröffnen.', 'Мы планируем осенью открыть новый филиал.', 'We’re planning to open a new branch in autumn.')),
    // Goethe-Zertifikat B1 Wortliste, S. 70
    N('b1-g2-planung', 'die', 'Planung', 'die Planungen', 'B1', 'планирование', 'planning',
      ex('Eine gute [[Planung]] spart später viel Zeit.', 'Хорошее планирование потом экономит много времени.', 'Good planning saves a lot of time later.')),
    // Goethe-Zertifikat B1 Wortliste, S. 71
    N('b1-g2-praesentation', 'die', 'Präsentation', 'die Präsentationen', 'B1', 'презентация', 'presentation',
      ex('Morgen muss ich eine [[Präsentation]] vor dem ganzen Team halten.', 'Завтра мне нужно выступить с презентацией перед всей командой.', 'I have to give a presentation to the whole team tomorrow.')),
    // Goethe-Zertifikat B1 Wortliste, S. 71
    V('b1-g2-produzieren', 'produzieren', ['produziert', 'produzierte', 'hat produziert'], 'B1', 'производить', 'to produce',
      ex('Hier werden jeden Tag tausend Fahrräder [[produziert]].', 'Здесь каждый день производят тысячу велосипедов.', 'A thousand bicycles are produced here every day.')),
    // Goethe-Zertifikat B1 Wortliste, S. 71
    N('b1-g2-produktion', 'die', 'Produktion', 'die Produktionen', 'B1', 'производство', 'production',
      ex('Die [[Produktion]] musste wegen fehlender Teile gestoppt werden.', 'Производство пришлось остановить из-за нехватки деталей.', 'Production had to be stopped because of missing parts.')),
    // Goethe-Zertifikat B1 Wortliste, S. 79
    W('b1-g2-selbststaendig', 'adj', 'selbstständig', 'B1', 'самостоятельный; работающий на себя', 'independent; self-employed',
      ex('Seit letztem Jahr ist er [[selbstständig]] und hat einen eigenen Laden.', 'С прошлого года он работает на себя, у него собственный магазин.', 'He’s been self-employed since last year and has his own shop.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-streik', 'der', 'Streik', 'die Streiks', 'B1', 'забастовка', 'strike',
      ex('Wegen eines [[Streiks]] fahren heute keine Züge.', 'Из-за забастовки поезда сегодня не ходят.', 'No trains are running today because of a strike.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    V('b1-g2-streiken', 'streiken', ['streikt', 'streikte', 'hat gestreikt'], 'B1', 'бастовать', 'to go on strike',
      ex('Die Busfahrer [[streiken]] für höhere Löhne.', 'Водители автобусов бастуют, требуя повышения зарплаты.', 'The bus drivers are on strike for higher wages.')),
    // Goethe-Zertifikat B1 Wortliste, S. 85
    N('b1-g2-taetigkeit', 'die', 'Tätigkeit', 'die Tätigkeiten', 'B1', 'деятельность, работа, занятие', 'activity, job, occupation',
      ex('Beschreiben Sie bitte Ihre jetzige [[Tätigkeit]].', 'Опишите, пожалуйста, вашу нынешнюю работу.', 'Please describe your current job.')),
    // Goethe-Zertifikat B1 Wortliste, S. 90
    N('b1-g2-unternehmer', 'der', 'Unternehmer', 'die Unternehmer', 'B1', 'предприниматель', 'entrepreneur, business owner',
      ex('Die [[Unternehmer]] klagen über zu viel Bürokratie.', 'Предприниматели жалуются на избыток бюрократии.', 'Business owners complain about too much bureaucracy.')),
    // Goethe-Zertifikat B1 Wortliste, S. 94
    N('b1-g2-vertreter', 'der', 'Vertreter', 'die Vertreter', 'B1', 'представитель; замещающий', 'representative; stand-in',
      ex('Frau Koch ist krank, ihr [[Vertreter]] ist Herr Lang.', 'Госпожа Кох болеет, её замещает господин Ланг.', 'Ms Koch is ill, her stand-in is Mr Lang.')),
    // Goethe-Zertifikat B1 Wortliste, S. 94
    N('b1-g2-verwaltung', 'die', 'Verwaltung', 'die Verwaltungen', 'B1', 'администрация, управление', 'administration',
      ex('Den Schlüssel bekommen Sie in der [[Verwaltung]].', 'Ключ вы получите в администрации.', 'You can get the key from the administration office.')),
    // Goethe-Zertifikat B1 Wortliste, S. 35
    N('b1-g2-entlassung', 'die', 'Entlassung', 'die Entlassungen', 'B1', 'увольнение; выписка (из больницы)', 'dismissal, layoff; discharge',
      ex('Die Firma hat hundert [[Entlassungen]] angekündigt.', 'Фирма объявила об увольнении ста человек.', 'The company has announced a hundred redundancies.')),
    // Goethe-Zertifikat B1 Wortliste, S. 40
    W('b1-g2-fleissig', 'adj', 'fleißig', 'B1', 'прилежный, трудолюбивый', 'hard-working, diligent',
      ex('Sie war [[fleißig]] und hat die Prüfung mit Bestnote bestanden.', 'Она усердно занималась и сдала экзамен на высший балл.', 'She worked hard and passed the exam with top marks.')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    W('b1-g2-geeignet', 'adj', 'geeignet', 'B1', 'подходящий, пригодный', 'suitable',
      ex('Für diese Stelle ist er besonders gut [[geeignet]].', 'Для этой должности он подходит особенно хорошо.', 'He is particularly well suited to this position.')),
    // Goethe-Zertifikat B1 Wortliste, S. 48
    N('b1-g2-haendler', 'der', 'Händler', 'die Händler', 'B1', 'торговец, дилер', 'dealer, trader',
      ex('Ich habe das Auto bei einem [[Händler]] gekauft, nicht privat.', 'Я купил машину у дилера, а не у частного лица.', 'I bought the car from a dealer, not privately.')),
    // Goethe-Zertifikat B1 Wortliste, S. 51
    N('b1-g2-ingenieur', 'der', 'Ingenieur', 'die Ingenieure', 'B1', 'инженер', 'engineer',
      ex('Als [[Ingenieur]] plant er Brücken und Tunnel.', 'Как инженер он проектирует мосты и туннели.', 'As an engineer he designs bridges and tunnels.'))
  ]});

  GT.register({ tab: 'words', topic: 'authorities', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 16
    V('b1-g2-ablehnen', 'ablehnen', ['lehnt ab', 'lehnte ab', 'hat abgelehnt'], 'B1', 'отклонять, отказывать', 'to reject, refuse',
      ex('Die Behörde hat meinen Antrag [[abgelehnt]].', 'Ведомство отклонило моё заявление.', 'The office rejected my application.')),
    // Goethe-Zertifikat B1 Wortliste, S. 45
    V('b1-g2-genehmigen', 'genehmigen', ['genehmigt', 'genehmigte', 'hat genehmigt'], 'B1', 'разрешать, одобрять (официально)', 'to approve, authorise',
      ex('Der Bau der neuen Garage wurde endlich [[genehmigt]].', 'Строительство нового гаража наконец одобрили.', 'The construction of the new garage was finally approved.')),
    // Goethe-Zertifikat B1 Wortliste, S. 20
    N('b1-g2-asyl', 'das', 'Asyl', '', 'B1', 'убежище', 'asylum',
      ex('Die Familie hat in Deutschland [[Asyl]] beantragt.', 'Семья попросила убежища в Германии.', 'The family applied for asylum in Germany.')),
    // Goethe-Zertifikat B1 Wortliste, S. 31
    N('b1-g2-dieb', 'der', 'Dieb', 'die Diebe', 'B1', 'вор', 'thief',
      ex('Der [[Dieb]] wurde noch am selben Tag gefasst.', 'Вора поймали в тот же день.', 'The thief was caught the same day.')),
    // Goethe-Zertifikat B1 Wortliste, S. 33
    N('b1-g2-einbrecher', 'der', 'Einbrecher', 'die Einbrecher', 'B1', 'взломщик, грабитель', 'burglar',
      ex('Die [[Einbrecher]] kamen durch das Kellerfenster.', 'Взломщики проникли через подвальное окно.', 'The burglars came in through the basement window.')),
    // Goethe-Zertifikat B1 Wortliste, S. 34
    N('b1-g2-einschreiben', 'das', 'Einschreiben', 'die Einschreiben', 'B1', 'заказное письмо', 'registered letter',
      ex('Die Kündigung schicken Sie am besten per [[Einschreiben]].', 'Уведомление о расторжении лучше отправить заказным письмом.', 'It’s best to send the notice of termination by registered post.')),
    // Goethe-Zertifikat B1 Wortliste, S. 36
    W('b1-g2-erforderlich', 'adj', 'erforderlich', 'B1', 'необходимый, требуемый', 'required, necessary',
      ex('Für die Anmeldung ist ein gültiger Pass [[erforderlich]].', 'Для регистрации требуется действующий паспорт.', 'A valid passport is required for registration.')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    N('b1-g2-gefaengnis', 'das', 'Gefängnis', 'die Gefängnisse', 'B1', 'тюрьма', 'prison',
      ex('Für den Überfall muss er vier Jahre ins [[Gefängnis]].', 'За ограбление он должен сесть в тюрьму на четыре года.', 'He has to go to prison for four years for the robbery.')),
    // Goethe-Zertifikat B1 Wortliste, S. 74
    N('b1-g2-richter', 'der', 'Richter', 'die Richter', 'B1', 'судья', 'judge',
      ex('Der [[Richter]] hat beide Seiten angehört.', 'Судья выслушал обе стороны.', 'The judge heard both sides.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-strafe', 'die', 'Strafe', 'die Strafen', 'B1', 'наказание; штраф', 'punishment, penalty',
      ex('Ohne Fahrschein müssen Sie 60 Euro [[Strafe]] zahlen.', 'За проезд без билета придётся заплатить 60 евро штрафа.', 'Without a ticket you have to pay a 60-euro fine.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-strafzettel', 'der', 'Strafzettel', 'die Strafzettel', 'B1', 'штрафная квитанция', 'parking ticket',
      ex('Ich habe falsch geparkt und einen [[Strafzettel]] bekommen.', 'Я неправильно припарковался и получил штраф.', 'I parked illegally and got a ticket.')),
    // Goethe-Zertifikat B1 Wortliste, S. 85
    N('b1-g2-taeter', 'der', 'Täter', 'die Täter', 'B1', 'преступник, виновный', 'perpetrator, culprit',
      ex('Von dem [[Täter]] fehlt bisher jede Spur.', 'Никаких следов преступника пока нет.', 'So far there is no trace of the perpetrator.')),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    N('b1-g2-verbrecher', 'der', 'Verbrecher', 'die Verbrecher', 'B1', 'преступник', 'criminal',
      ex('Die Polizei sucht den [[Verbrecher]] in ganz Europa.', 'Полиция ищет преступника по всей Европе.', 'The police are looking for the criminal all over Europe.')),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    V('b1-g2-verhaften', 'verhaften', ['verhaftet', 'verhaftete', 'hat verhaftet'], 'B1', 'арестовывать', 'to arrest',
      ex('Am Flughafen wurden zwei Männer [[verhaftet]].', 'В аэропорту арестовали двух мужчин.', 'Two men were arrested at the airport.')),
    // Goethe-Zertifikat B1 Wortliste, S. 94
    V('b1-g2-verurteilen', 'verurteilen', ['verurteilt', 'verurteilte', 'hat verurteilt'], 'B1', 'приговаривать, осуждать', 'to convict, sentence',
      ex('Das Gericht hat ihn zu einer Geldstrafe [[verurteilt]].', 'Суд приговорил его к денежному штрафу.', 'The court sentenced him to a fine.')),
    // Goethe-Zertifikat B1 Wortliste, S. 93
    V('b1-g2-versichern', 'versichern', ['versichert', 'versicherte', 'hat versichert'], 'B1', 'страховать; уверять', 'to insure; to assure',
      ex('Haben Sie Ihr Fahrrad gegen Diebstahl [[versichert]]?', 'Вы застраховали велосипед от кражи?', 'Have you insured your bicycle against theft?')),
    // Goethe-Zertifikat B1 Wortliste, S. 93
    N('b1-g2-versicherung', 'die', 'Versicherung', 'die Versicherungen', 'B1', 'страховка; страховая компания', 'insurance; insurance company',
      ex('Den Schaden bezahlt zum Glück die [[Versicherung]].', 'Ущерб, к счастью, оплатит страховка.', 'Fortunately the insurance will pay for the damage.')),
    // Goethe-Zertifikat B1 Wortliste, S. 56
    N('b1-g2-girokonto', 'das', 'Girokonto', 'die Girokonten', 'B1', 'расчётный (текущий) счёт', 'current account',
      ex('Für das Gehalt brauchen Sie ein [[Girokonto]].', 'Для получения зарплаты вам нужен текущий счёт.', 'You need a current account for your salary.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    V('b1-g2-betruegen', 'betrügen', ['betrügt', 'betrog', 'hat betrogen'], 'B1', 'обманывать, мошенничать; изменять', 'to cheat, defraud',
      ex('Er hat ältere Leute am Telefon [[betrogen]].', 'Он обманывал пожилых людей по телефону.', 'He defrauded elderly people over the phone.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    V('b1-g2-bestrafen', 'bestrafen', ['bestraft', 'bestrafte', 'hat bestraft'], 'B1', 'наказывать', 'to punish',
      ex('Zu schnelles Fahren wird hier streng [[bestraft]].', 'Превышение скорости здесь строго наказывают.', 'Speeding is severely punished here.')),
    // Goethe-Zertifikat B1 Wortliste, S. 25
    V('b1-g2-beschaedigen', 'beschädigen', ['beschädigt', 'beschädigte', 'hat beschädigt'], 'B1', 'повреждать', 'to damage',
      ex('Das Paket kam leider [[beschädigt]] an.', 'Посылка, к сожалению, пришла повреждённой.', 'Unfortunately the parcel arrived damaged.')),
    // Goethe-Zertifikat B1 Wortliste, S. 72
    N('b1-g2-rathaus', 'das', 'Rathaus', 'die Rathäuser', 'B1', 'ратуша, мэрия', 'town hall',
      ex('Den neuen Ausweis können Sie im [[Rathaus]] abholen.', 'Новое удостоверение можно забрать в ратуше.', 'You can pick up your new ID card at the town hall.')),
    // Goethe-Zertifikat B1 Wortliste, S. 83
    N('b1-g2-stempel', 'der', 'Stempel', 'die Stempel', 'B1', 'печать, штамп', 'stamp',
      ex('Ohne [[Stempel]] ist die Bescheinigung nicht gültig.', 'Без печати справка недействительна.', 'The certificate isn’t valid without a stamp.')),
    // Goethe-Zertifikat B1 Wortliste, S. 51
    W('b1-g2-illegal', 'adj', 'illegal', 'B1', 'незаконный', 'illegal',
      ex('Es ist [[illegal]], hier Müll abzuladen.', 'Сваливать здесь мусор незаконно.', 'It’s illegal to dump rubbish here.')),
    // Goethe-Zertifikat B1 Wortliste, S. 58
    N('b1-g2-kuendigung', 'die', 'Kündigung', 'die Kündigungen', 'B1', 'расторжение, увольнение, уведомление об этом', 'notice of termination, cancellation',
      ex('Die [[Kündigung]] muss schriftlich erfolgen.', 'Уведомление о расторжении должно быть письменным.', 'Notice of termination must be given in writing.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    N('b1-g2-bestaetigung', 'die', 'Bestätigung', 'die Bestätigungen', 'B1', 'подтверждение', 'confirmation',
      ex('Sie bekommen die [[Bestätigung]] per E-Mail.', 'Подтверждение вы получите по электронной почте.', 'You’ll receive the confirmation by email.')),
    // Goethe-Zertifikat B1 Wortliste, S. 78
    W('b1-g2-schuldig', 'adj', 'schuldig', 'B1', 'виновный; должный', 'guilty; owing',
      ex('Das Gericht hat ihn für [[schuldig]] erklärt.', 'Суд признал его виновным.', 'The court found him guilty.')),
    // Goethe-Zertifikat B1 Wortliste, S. 78
    N('b1-g2-schuld', 'die', 'Schuld', '', 'B1', 'вина', 'guilt, fault, blame',
      ex('Es ist nicht deine [[Schuld]], dass der Zug ausgefallen ist.', 'Не твоя вина, что поезд отменили.', 'It’s not your fault that the train was cancelled.'), ['Во множественном die Schulden — это «долги».', 'The plural die Schulden means “debts”.']),
    // Goethe-Zertifikat B1 Wortliste, S. 35
    N('b1-g2-empfaenger', 'der', 'Empfänger', 'die Empfänger', 'B1', 'получатель', 'recipient',
      ex('Der Name des [[Empfängers]] ist nicht lesbar.', 'Имя получателя неразборчиво.', 'The recipient’s name is illegible.'))
  ]});

  GT.register({ tab: 'words', topic: 'travel', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 16
    V('b1-g2-abbiegen', 'abbiegen', ['biegt ab', 'bog ab', 'ist abgebogen'], 'B1', 'сворачивать, поворачивать', 'to turn (off)',
      ex('An der Ampel müssen Sie links [[abbiegen]].', 'На светофоре нужно повернуть налево.', 'You have to turn left at the traffic lights.')),
    // Goethe-Zertifikat B1 Wortliste, S. 19
    V('b1-g2-anschnallen', 'sich anschnallen', ['schnallt sich an', 'schnallte sich an', 'hat sich angeschnallt'], 'B1', 'пристёгиваться', 'to fasten one’s seat belt',
      ex('Bitte [[schnallen]] Sie sich vor dem Start [[an]].', 'Пожалуйста, пристегнитесь перед взлётом.', 'Please fasten your seat belts before take-off.')),
    // Goethe-Zertifikat B1 Wortliste, S. 22
    N('b1-g2-aussicht', 'die', 'Aussicht', 'die Aussichten', 'B1', 'вид; перспектива', 'view; prospect',
      ex('Vom Turm hat man eine wunderbare [[Aussicht]] auf die Stadt.', 'С башни открывается чудесный вид на город.', 'There’s a wonderful view of the city from the tower.')),
    // Goethe-Zertifikat B1 Wortliste, S. 23
    N('b1-g2-baustelle', 'die', 'Baustelle', 'die Baustellen', 'B1', 'стройка, ремонт дороги', 'building site, roadworks',
      ex('Wegen einer [[Baustelle]] ist nur eine Spur frei.', 'Из-за дорожных работ свободна только одна полоса.', 'Only one lane is open because of roadworks.')),
    // Goethe-Zertifikat B1 Wortliste, S. 24
    V('b1-g2-begleiten', 'begleiten', ['begleitet', 'begleitete', 'hat begleitet'], 'B1', 'сопровождать, провожать', 'to accompany',
      ex('Kannst du mich zum Bahnhof [[begleiten]]?', 'Можешь проводить меня до вокзала?', 'Can you come with me to the station?')),
    // Goethe-Zertifikat B1 Wortliste, S. 28
    V('b1-g2-bremsen', 'bremsen', ['bremst', 'bremste', 'hat gebremst'], 'B1', 'тормозить', 'to brake',
      ex('Der Fahrer musste plötzlich stark [[bremsen]].', 'Водителю пришлось внезапно резко затормозить.', 'The driver suddenly had to brake hard.')),
    // Goethe-Zertifikat B1 Wortliste, S. 28
    N('b1-g2-bremse', 'die', 'Bremse', 'die Bremsen', 'B1', 'тормоз', 'brake',
      ex('An deinem Fahrrad funktioniert die hintere [[Bremse]] nicht.', 'На твоём велосипеде не работает задний тормоз.', 'The rear brake on your bike isn’t working.')),
    // Goethe-Zertifikat B1 Wortliste, S. 33
    N('b1-g2-einbahnstrasse', 'die', 'Einbahnstraße', 'die Einbahnstraßen', 'B1', 'улица с односторонним движением', 'one-way street',
      ex('Hier dürfen Sie nicht fahren, das ist eine [[Einbahnstraße]].', 'Сюда ехать нельзя, это улица с односторонним движением.', 'You can’t drive here, it’s a one-way street.')),
    // Goethe-Zertifikat B1 Wortliste, S. 35
    N('b1-g2-entfernung', 'die', 'Entfernung', 'die Entfernungen', 'B1', 'расстояние', 'distance',
      ex('Die [[Entfernung]] zwischen den beiden Städten beträgt 300 Kilometer.', 'Расстояние между двумя городами составляет 300 километров.', 'The distance between the two cities is 300 kilometres.')),
    // Goethe-Zertifikat B1 Wortliste, S. 39
    N('b1-g2-fahrzeug', 'das', 'Fahrzeug', 'die Fahrzeuge', 'B1', 'транспортное средство', 'vehicle',
      ex('Bitte stellen Sie Ihr [[Fahrzeug]] nicht vor der Einfahrt ab.', 'Пожалуйста, не оставляйте автомобиль перед въездом.', 'Please don’t park your vehicle in front of the entrance.')),
    // Goethe-Zertifikat B1 Wortliste, S. 43
    N('b1-g2-fussgaenger', 'der', 'Fußgänger', 'die Fußgänger', 'B1', 'пешеход', 'pedestrian',
      ex('An dieser Stelle haben [[Fußgänger]] Vorrang.', 'В этом месте у пешеходов преимущество.', 'Pedestrians have priority here.')),
    // Goethe-Zertifikat B1 Wortliste, S. 43
    N('b1-g2-fussgaengerzone', 'die', 'Fußgängerzone', 'die Fußgängerzonen', 'B1', 'пешеходная зона', 'pedestrian zone',
      ex('In der [[Fußgängerzone]] gibt es viele kleine Geschäfte.', 'В пешеходной зоне много маленьких магазинов.', 'There are lots of small shops in the pedestrian zone.')),
    // Goethe-Zertifikat B1 Wortliste, S. 45
    N('b1-g2-geschwindigkeit', 'die', 'Geschwindigkeit', 'die Geschwindigkeiten', 'B1', 'скорость', 'speed',
      ex('Der Zug fährt mit einer [[Geschwindigkeit]] von 250 km/h.', 'Поезд движется со скоростью 250 км/ч.', 'The train travels at a speed of 250 km/h.')),
    // Goethe-Zertifikat B1 Wortliste, S. 48
    N('b1-g2-hafen', 'der', 'Hafen', 'die Häfen', 'B1', 'порт, гавань', 'port, harbour',
      ex('Im [[Hafen]] liegen heute drei große Schiffe.', 'Сегодня в порту стоят три больших корабля.', 'There are three large ships in the harbour today.')),
    // Goethe-Zertifikat B1 Wortliste, S. 52
    N('b1-g2-insel', 'die', 'Insel', 'die Inseln', 'B1', 'остров', 'island',
      ex('Auf der [[Insel]] sind keine Autos erlaubt.', 'На острове запрещены автомобили.', 'Cars aren’t allowed on the island.')),
    // Goethe-Zertifikat B1 Wortliste, S. 58
    N('b1-g2-kueste', 'die', 'Küste', 'die Küsten', 'B1', 'побережье', 'coast',
      ex('Wir sind mit dem Rad die [[Küste]] entlanggefahren.', 'Мы проехали на велосипедах вдоль побережья.', 'We cycled along the coast.')),
    // Goethe-Zertifikat B1 Wortliste, S. 53
    N('b1-g2-jugendherberge', 'die', 'Jugendherberge', 'die Jugendherbergen', 'B1', 'молодёжный хостел', 'youth hostel',
      ex('In der [[Jugendherberge]] haben wir nette Leute kennengelernt.', 'В хостеле мы познакомились с приятными людьми.', 'We met some nice people at the youth hostel.')),
    // Goethe-Zertifikat B1 Wortliste, S. 58
    V('b1-g2-landen', 'landen', ['landet', 'landete', 'ist gelandet'], 'B1', 'приземляться', 'to land',
      ex('Das Flugzeug ist pünktlich in Wien [[gelandet]].', 'Самолёт вовремя приземлился в Вене.', 'The plane landed in Vienna on time.')),
    // Goethe-Zertifikat B1 Wortliste, S. 59
    N('b1-g2-landung', 'die', 'Landung', 'die Landungen', 'B1', 'посадка, приземление', 'landing',
      ex('Bei der [[Landung]] war es ziemlich windig.', 'Во время посадки было довольно ветрено.', 'It was quite windy during the landing.')),
    // Goethe-Zertifikat B1 Wortliste, S. 61
    V('b1-g2-losfahren', 'losfahren', ['fährt los', 'fuhr los', 'ist losgefahren'], 'B1', 'отправляться, трогаться в путь', 'to set off, leave',
      ex('Wenn wir um sechs [[losfahren]], sind wir mittags da.', 'Если выедем в шесть, к обеду будем на месте.', 'If we set off at six, we’ll be there by midday.')),
    // Goethe-Zertifikat B1 Wortliste, S. 69
    N('b1-g2-panne', 'die', 'Panne', 'die Pannen', 'B1', 'поломка (в пути)', 'breakdown',
      ex('Auf der Autobahn hatten wir eine [[Panne]].', 'На автобане у нас сломалась машина.', 'We had a breakdown on the motorway.')),
    // Goethe-Zertifikat B1 Wortliste, S. 75
    N('b1-g2-rundfahrt', 'die', 'Rundfahrt', 'die Rundfahrten', 'B1', 'обзорная экскурсия (на транспорте)', '(sightseeing) tour',
      ex('Am ersten Tag machen wir eine [[Rundfahrt]] durch die Stadt.', 'В первый день мы поедем на обзорную экскурсию по городу.', 'On the first day we’re taking a tour of the city.')),
    // Goethe-Zertifikat B1 Wortliste, S. 73
    N('b1-g2-reifen', 'der', 'Reifen', 'die Reifen', 'B1', 'шина', 'tyre',
      ex('Der rechte [[Reifen]] hat zu wenig Luft.', 'В правой шине мало воздуха.', 'There isn’t enough air in the right tyre.')),
    // Goethe-Zertifikat B1 Wortliste, S. 74
    V('b1-g2-reservieren', 'reservieren', ['reserviert', 'reservierte', 'hat reserviert'], 'B1', 'бронировать', 'to reserve, book',
      ex('Ich habe für heute Abend einen Tisch [[reserviert]].', 'Я забронировал столик на сегодняшний вечер.', 'I’ve booked a table for this evening.')),
    // Goethe-Zertifikat B1 Wortliste, S. 75
    N('b1-g2-rueckkehr', 'die', 'Rückkehr', '', 'B1', 'возвращение', 'return',
      ex('Nach meiner [[Rückkehr]] aus dem Urlaub rufe ich dich an.', 'После возвращения из отпуска я тебе позвоню.', 'I’ll call you when I get back from holiday.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-strecke', 'die', 'Strecke', 'die Strecken', 'B1', 'участок пути, маршрут, дистанция', 'route, stretch, distance',
      ex('Auf dieser [[Strecke]] gibt es oft Verspätungen.', 'На этом маршруте часто бывают опоздания.', 'There are often delays on this route.')),
    // Goethe-Zertifikat B1 Wortliste, S. 88
    V('b1-g2-ueberholen', 'überholen', ['überholt', 'überholte', 'hat überholt'], 'B1', 'обгонять', 'to overtake',
      ex('In der Kurve darf man nicht [[überholen]].', 'На повороте обгонять нельзя.', 'You’re not allowed to overtake on a bend.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    V('b1-g2-ueberqueren', 'überqueren', ['überquert', 'überquerte', 'hat überquert'], 'B1', 'переходить, пересекать', 'to cross',
      ex('[[Überqueren]] Sie die Straße nur an der Ampel.', 'Переходите улицу только на светофоре.', 'Only cross the street at the traffic lights.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    N('b1-g2-ufer', 'das', 'Ufer', 'die Ufer', 'B1', 'берег (реки, озера)', 'bank, shore',
      ex('Am anderen [[Ufer]] liegt ein kleines Dorf.', 'На другом берегу находится маленькая деревня.', 'There’s a small village on the other bank.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    N('b1-g2-umgebung', 'die', 'Umgebung', 'die Umgebungen', 'B1', 'окрестности; окружение', 'surroundings, area',
      ex('In der [[Umgebung]] kann man sehr gut wandern.', 'В окрестностях можно отлично гулять в походах.', 'The surrounding area is great for hiking.')),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    N('b1-g2-verkehrsmittel', 'das', 'Verkehrsmittel', 'die Verkehrsmittel', 'B1', 'вид транспорта', 'means of transport',
      ex('Mit öffentlichen [[Verkehrsmitteln]] sind Sie schneller als mit dem Auto.', 'На общественном транспорте вы доберётесь быстрее, чем на машине.', 'You’ll be quicker by public transport than by car.')),
    // Goethe-Zertifikat B1 Wortliste, S. 95
    N('b1-g2-vorfahrt', 'die', 'Vorfahrt', '', 'B1', 'преимущество проезда', 'right of way',
      ex('Wer von rechts kommt, hat [[Vorfahrt]].', 'Преимущество у того, кто едет справа.', 'Vehicles coming from the right have right of way.')),
    // Goethe-Zertifikat B1 Wortliste, S. 93
    V('b1-g2-verreisen', 'verreisen', ['verreist', 'verreiste', 'ist verreist'], 'B1', 'уезжать (в путешествие)', 'to go away (on a trip)',
      ex('Über Ostern sind unsere Nachbarn [[verreist]].', 'На Пасху наши соседи уехали.', 'Our neighbours are away over Easter.')),
    // Goethe-Zertifikat B1 Wortliste, S. 100
    N('b1-g2-zelt', 'das', 'Zelt', 'die Zelte', 'B1', 'палатка', 'tent',
      ex('Das [[Zelt]] ist in fünf Minuten aufgebaut.', 'Палатка ставится за пять минут.', 'The tent can be put up in five minutes.')),
    // Goethe-Zertifikat B1 Wortliste, S. 100
    V('b1-g2-zelten', 'zelten', ['zeltet', 'zeltete', 'hat gezeltet'], 'B1', 'жить в палатке', 'to camp',
      ex('Als Studenten haben wir jeden Sommer am See [[gezeltet]].', 'Студентами мы каждое лето жили в палатках у озера.', 'As students we camped by the lake every summer.')),
    // Goethe-Zertifikat B1 Wortliste, S. 85
    V('b1-g2-tanken', 'tanken', ['tankt', 'tankte', 'hat getankt'], 'B1', 'заправляться', 'to fill up, refuel',
      ex('Wir müssen vor der Grenze noch [[tanken]].', 'Перед границей нам ещё нужно заправиться.', 'We still have to fill up before the border.'))
  ]});

  GT.register({ tab: 'words', topic: 'leisure', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 16
    N('b1-g2-abenteuer', 'das', 'Abenteuer', 'die Abenteuer', 'B1', 'приключение', 'adventure',
      ex('Die Reise durch Island war ein richtiges [[Abenteuer]].', 'Поездка по Исландии была настоящим приключением.', 'The trip through Iceland was a real adventure.')),
    // Goethe-Zertifikat B1 Wortliste, S. 22
    N('b1-g2-autor', 'der', 'Autor', 'die Autoren', 'B1', 'автор', 'author',
      ex('Der [[Autor]] liest heute aus seinem neuen Buch.', 'Автор сегодня читает отрывки из своей новой книги.', 'The author is reading from his new book today.')),
    // Goethe-Zertifikat B1 Wortliste, S. 26
    V('b1-g2-besichtigen', 'besichtigen', ['besichtigt', 'besichtigte', 'hat besichtigt'], 'B1', 'осматривать (достопримечательность, квартиру)', 'to visit, view',
      ex('Am Vormittag [[besichtigen]] wir das alte Schloss.', 'До обеда мы осмотрим старый замок.', 'In the morning we’re visiting the old castle.')),
    // Goethe-Zertifikat B1 Wortliste, S. 29
    N('b1-g2-burg', 'die', 'Burg', 'die Burgen', 'B1', 'крепость, замок', 'castle, fortress',
      ex('Oben auf dem Berg steht eine alte [[Burg]].', 'На вершине горы стоит старая крепость.', 'There’s an old castle at the top of the mountain.')),
    // Goethe-Zertifikat B1 Wortliste, S. 30
    N('b1-g2-denkmal', 'das', 'Denkmal', 'die Denkmäler', 'B1', 'памятник', 'monument, memorial',
      ex('Wir treffen uns um drei vor dem [[Denkmal]].', 'Встречаемся в три перед памятником.', 'We’re meeting at three in front of the monument.')),
    // Goethe-Zertifikat B1 Wortliste, S. 37
    N('b1-g2-eroeffnung', 'die', 'Eröffnung', 'die Eröffnungen', 'B1', 'открытие', 'opening',
      ex('Zur [[Eröffnung]] der Ausstellung kamen über 200 Gäste.', 'На открытие выставки пришло более 200 гостей.', 'Over 200 guests came to the opening of the exhibition.')),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    V('b1-g2-fotografieren', 'fotografieren', ['fotografiert', 'fotografierte', 'hat fotografiert'], 'B1', 'фотографировать', 'to photograph, take pictures',
      ex('Im Museum darf man leider nicht [[fotografieren]].', 'В музее, к сожалению, нельзя фотографировать.', 'Unfortunately you aren’t allowed to take photos in the museum.')),
    // Goethe-Zertifikat B1 Wortliste, S. 46
    V('b1-g2-gewinnen', 'gewinnen', ['gewinnt', 'gewann', 'hat gewonnen'], 'B1', 'выигрывать, побеждать', 'to win',
      ex('Unsere Mannschaft hat drei zu eins [[gewonnen]].', 'Наша команда выиграла со счётом три — один.', 'Our team won three–one.')),
    // Goethe-Zertifikat B1 Wortliste, S. 43
    N('b1-g2-galerie', 'die', 'Galerie', 'die Galerien', 'B1', 'галерея', 'gallery',
      ex('In der kleinen [[Galerie]] hängen Bilder von jungen Künstlern.', 'В маленькой галерее висят картины молодых художников.', 'Pictures by young artists are on display in the small gallery.')),
    // Goethe-Zertifikat B1 Wortliste, S. 49
    N('b1-g2-held', 'der', 'Held', 'die Helden', 'B1', 'герой', 'hero',
      ex('Der [[Held]] der Geschichte ist ein Junge aus Hamburg.', 'Герой истории — мальчик из Гамбурга.', 'The hero of the story is a boy from Hamburg.'), ['n-склонение: den Helden.', 'n-declension: den Helden.']),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    V('b1-g2-klettern', 'klettern', ['klettert', 'kletterte', 'ist geklettert'], 'B1', 'лазить, карабкаться', 'to climb',
      ex('Die Kinder sind auf den Baum [[geklettert]].', 'Дети залезли на дерево.', 'The children climbed up the tree.')),
    // Goethe-Zertifikat B1 Wortliste, S. 57
    N('b1-g2-krimi', 'der', 'Krimi', 'die Krimis', 'B1', 'детектив', 'crime novel, thriller',
      ex('Sonntags schaut halb Deutschland den [[Krimi]] im Ersten.', 'По воскресеньям пол-Германии смотрит детектив на канале ARD.', 'On Sundays half of Germany watches the crime drama on ARD.')),
    // Goethe-Zertifikat B1 Wortliste, S. 58
    N('b1-g2-kuenstler', 'der', 'Künstler', 'die Künstler', 'B1', 'художник, артист', 'artist',
      ex('Der [[Künstler]] malt vor allem Menschen.', 'Художник рисует в основном людей.', 'The artist mainly paints people.')),
    // Goethe-Zertifikat B1 Wortliste, S. 59
    N('b1-g2-lautsprecher', 'der', 'Lautsprecher', 'die Lautsprecher', 'B1', 'громкоговоритель, динамик', 'loudspeaker',
      ex('Aus dem [[Lautsprecher]] kam laute Musik.', 'Из динамика звучала громкая музыка.', 'Loud music was coming from the speaker.')),
    // Goethe-Zertifikat B1 Wortliste, S. 61
    N('b1-g2-literatur', 'die', 'Literatur', 'die Literaturen', 'B1', 'литература', 'literature',
      ex('Sie interessiert sich für moderne [[Literatur]] aus Afrika.', 'Она интересуется современной литературой Африки.', 'She’s interested in modern literature from Africa.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-maerchen', 'das', 'Märchen', 'die Märchen', 'B1', 'сказка', 'fairy tale',
      ex('Abends lese ich meiner Tochter ein [[Märchen]] vor.', 'Вечером я читаю дочке сказку.', 'In the evening I read my daughter a fairy tale.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    V('b1-g2-malen', 'malen', ['malt', 'malte', 'hat gemalt'], 'B1', 'рисовать (красками), писать картины', 'to paint',
      ex('In ihrer Freizeit [[malt]] sie Landschaften.', 'В свободное время она рисует пейзажи.', 'She paints landscapes in her free time.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-maler', 'der', 'Maler', 'die Maler', 'B1', 'художник; маляр', 'painter',
      ex('Der [[Maler]] hat in diesem Haus gelebt.', 'Художник жил в этом доме.', 'The painter lived in this house.')),
    // Goethe-Zertifikat B1 Wortliste, S. 70
    N('b1-g2-picknick', 'das', 'Picknick', 'die Picknicks', 'B1', 'пикник', 'picnic',
      ex('Bei schönem Wetter machen wir ein [[Picknick]] im Park.', 'В хорошую погоду мы устроим пикник в парке.', 'If the weather is nice, we’ll have a picnic in the park.')),
    // Goethe-Zertifikat B1 Wortliste, S. 75
    N('b1-g2-rolle', 'die', 'Rolle', 'die Rollen', 'B1', 'роль', 'role, part',
      [ex('In dem Film spielt sie die [[Rolle]] der Mutter.', 'В этом фильме она играет роль матери.', 'She plays the part of the mother in the film.'),
      ex('Geld spielt für ihn keine [[Rolle]].', 'Деньги для него не играют роли.', 'Money doesn’t matter to him.')]),
    // Goethe-Zertifikat B1 Wortliste, S. 75
    V('b1-g2-sammeln', 'sammeln', ['sammelt', 'sammelte', 'hat gesammelt'], 'B1', 'собирать, коллекционировать', 'to collect',
      ex('Mein Onkel [[sammelt]] alte Postkarten.', 'Мой дядя коллекционирует старые открытки.', 'My uncle collects old postcards.')),
    // Goethe-Zertifikat B1 Wortliste, S. 78
    N('b1-g2-schriftsteller', 'der', 'Schriftsteller', 'die Schriftsteller', 'B1', 'писатель', 'writer',
      ex('Der [[Schriftsteller]] bekam für den Roman einen wichtigen Preis.', 'Писатель получил за роман важную премию.', 'The writer won an important prize for the novel.')),
    // Goethe-Zertifikat B1 Wortliste, S. 80
    N('b1-g2-serie', 'die', 'Serie', 'die Serien', 'B1', 'сериал; серия', 'series',
      ex('Welche [[Serie]] schaust du gerade?', 'Какой сериал ты сейчас смотришь?', 'Which series are you watching at the moment?')),
    // Goethe-Zertifikat B1 Wortliste, S. 80
    N('b1-g2-sieger', 'der', 'Sieger', 'die Sieger', 'B1', 'победитель', 'winner',
      ex('Der [[Sieger]] bekommt einen Pokal und 500 Euro.', 'Победитель получит кубок и 500 евро.', 'The winner gets a trophy and 500 euros.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-stimmung', 'die', 'Stimmung', 'die Stimmungen', 'B1', 'настроение, атмосфера', 'mood, atmosphere',
      ex('Auf der Party war die [[Stimmung]] super.', 'На вечеринке была отличная атмосфера.', 'The atmosphere at the party was great.')),
    // Goethe-Zertifikat B1 Wortliste, S. 86
    V('b1-g2-tauchen', 'tauchen', ['taucht', 'tauchte', 'ist getaucht'], 'B1', 'нырять', 'to dive',
      ex('Wir sind bis zum Schiffswrack [[getaucht]].', 'Мы нырнули до самых обломков корабля.', 'We dived down to the shipwreck.'), ['Perfekt и с haben (о занятии), и с sein (о движении).', 'Perfekt with haben (the activity) or sein (movement).']),
    // Goethe-Zertifikat B1 Wortliste, S. 87
    N('b1-g2-treffpunkt', 'der', 'Treffpunkt', 'die Treffpunkte', 'B1', 'место встречи', 'meeting point',
      ex('Unser [[Treffpunkt]] ist der Eingang vom Kino.', 'Место встречи — вход в кинотеатр.', 'Our meeting point is the cinema entrance.')),
    // Goethe-Zertifikat B1 Wortliste, S. 100
    V('b1-g2-zeichnen', 'zeichnen', ['zeichnet', 'zeichnete', 'hat gezeichnet'], 'B1', 'рисовать, чертить (карандашом)', 'to draw',
      ex('Er kann sehr gut Tiere [[zeichnen]].', 'Он очень хорошо рисует животных.', 'He can draw animals very well.')),
    // Goethe-Zertifikat B1 Wortliste, S. 72
    N('b1-g2-raetsel', 'das', 'Rätsel', 'die Rätsel', 'B1', 'загадка, головоломка', 'puzzle, riddle',
      ex('Beim Frühstück löst mein Opa immer ein [[Rätsel]] in der Zeitung.', 'За завтраком дедушка всегда решает головоломку в газете.', 'My grandpa always solves a puzzle in the newspaper at breakfast.')),
    // Goethe-Zertifikat B1 Wortliste, S. 98
    V('b1-g2-wetten', 'wetten', ['wettet', 'wettete', 'hat gewettet'], 'B1', 'спорить (на что-то), держать пари', 'to bet',
      ex('Ich [[wette]], dass er wieder zu spät kommt.', 'Спорим, он опять опоздает.', 'I bet he’ll be late again.')),
    // Goethe-Zertifikat B1 Wortliste, S. 68
    V('b1-g2-veroeffentlichen', 'veröffentlichen', ['veröffentlicht', 'veröffentlichte', 'hat veröffentlicht'], 'B1', 'публиковать, издавать', 'to publish, release',
      ex('Die Band hat gestern ihr neues Album [[veröffentlicht]].', 'Группа вчера выпустила новый альбом.', 'The band released their new album yesterday.')),
    // Goethe-Zertifikat B1 Wortliste, S. 39
    V('b1-g2-faulenzen', 'faulenzen', ['faulenzt', 'faulenzte', 'hat gefaulenzt'], 'B1', 'бездельничать', 'to laze around',
      ex('Am Sonntag will ich nur [[faulenzen]].', 'В воскресенье я хочу только бездельничать.', 'On Sunday I just want to laze around.'))
  ]});

  GT.register({ tab: 'words', topic: 'society', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 24
    N('b1-g2-bedingung', 'die', 'Bedingung', 'die Bedingungen', 'B1', 'условие', 'condition',
      ex('Ich helfe dir, aber nur unter einer [[Bedingung]].', 'Я помогу тебе, но только при одном условии.', 'I’ll help you, but only on one condition.')),
    // Goethe-Zertifikat B1 Wortliste, S. 24
    V('b1-g2-begruenden', 'begründen', ['begründet', 'begründete', 'hat begründet'], 'B1', 'обосновывать', 'to give reasons for, justify',
      ex('[[Begründen]] Sie bitte Ihre Meinung.', 'Обоснуйте, пожалуйста, своё мнение.', 'Please give reasons for your opinion.')),
    // Goethe-Zertifikat B1 Wortliste, S. 24
    V('b1-g2-behaupten', 'behaupten', ['behauptet', 'behauptete', 'hat behauptet'], 'B1', 'утверждать', 'to claim',
      ex('Er [[behauptet]], dass er davon nichts gewusst hat.', 'Он утверждает, что ничего об этом не знал.', 'He claims he knew nothing about it.')),
    // Goethe-Zertifikat B1 Wortliste, S. 31
    N('b1-g2-diskussion', 'die', 'Diskussion', 'die Diskussionen', 'B1', 'дискуссия, обсуждение', 'discussion',
      ex('Nach dem Vortrag gab es eine lebhafte [[Diskussion]].', 'После доклада была оживлённая дискуссия.', 'There was a lively discussion after the talk.')),
    // Goethe-Zertifikat B1 Wortliste, S. 31
    V('b1-g2-diskutieren', 'diskutieren', ['diskutiert', 'diskutierte', 'hat diskutiert'], 'B1', 'обсуждать, дискутировать', 'to discuss',
      ex('Darüber haben wir schon oft [[diskutiert]].', 'Мы это уже много раз обсуждали.', 'We’ve discussed that many times.'), ['diskutieren über + Akk.', 'diskutieren über + accusative.']),
    // Goethe-Zertifikat B1 Wortliste, S. 33
    N('b1-g2-einfluss', 'der', 'Einfluss', 'die Einflüsse', 'B1', 'влияние', 'influence',
      ex('Das Wetter hat großen [[Einfluss]] auf die Ernte.', 'Погода сильно влияет на урожай.', 'The weather has a big influence on the harvest.')),
    // Goethe-Zertifikat B1 Wortliste, S. 34
    V('b1-g2-beeinflussen', 'beeinflussen', ['beeinflusst', 'beeinflusste', 'hat beeinflusst'], 'B1', 'влиять на', 'to influence',
      ex('Werbung [[beeinflusst]], was wir kaufen.', 'Реклама влияет на то, что мы покупаем.', 'Advertising influences what we buy.')),
    // Goethe-Zertifikat B1 Wortliste, S. 34
    N('b1-g2-einwohner', 'der', 'Einwohner', 'die Einwohner', 'B1', 'житель', 'inhabitant',
      ex('Die Stadt hat etwa 90.000 [[Einwohner]].', 'В городе около 90 000 жителей.', 'The city has about 90,000 inhabitants.')),
    // Goethe-Zertifikat B1 Wortliste, S. 36
    N('b1-g2-entwicklung', 'die', 'Entwicklung', 'die Entwicklungen', 'B1', 'развитие; разработка', 'development',
      ex('Die [[Entwicklung]] der Preise macht vielen Sorgen.', 'Динамика цен беспокоит многих.', 'The way prices are developing worries many people.')),
    // Goethe-Zertifikat B1 Wortliste, S. 36
    V('b1-g2-entwickeln', 'entwickeln', ['entwickelt', 'entwickelte', 'hat entwickelt'], 'B1', 'развивать, разрабатывать', 'to develop',
      ex('Die Forscher haben ein neues Medikament [[entwickelt]].', 'Учёные разработали новое лекарство.', 'The researchers have developed a new drug.')),
    // Goethe-Zertifikat B1 Wortliste, S. 35
    V('b1-g2-entdecken', 'entdecken', ['entdeckt', 'entdeckte', 'hat entdeckt'], 'B1', 'открывать, обнаруживать', 'to discover',
      ex('Bei einem Spaziergang haben wir ein nettes Café [[entdeckt]].', 'На прогулке мы обнаружили милое кафе.', 'We discovered a nice café while out for a walk.')),
    // Goethe-Zertifikat B1 Wortliste, S. 36
    N('b1-g2-ereignis', 'das', 'Ereignis', 'die Ereignisse', 'B1', 'событие', 'event',
      ex('Der Mauerfall war ein historisches [[Ereignis]].', 'Падение Берлинской стены было историческим событием.', 'The fall of the Wall was a historic event.')),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    N('b1-g2-flucht', 'die', 'Flucht', 'die Fluchten', 'B1', 'бегство', 'flight, escape',
      ex('Viele Menschen sind auf der [[Flucht]] vor dem Krieg.', 'Многие люди бегут от войны.', 'Many people are fleeing from the war.')),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    V('b1-g2-fliehen', 'fliehen', ['flieht', 'floh', 'ist geflohen'], 'B1', 'бежать, спасаться бегством', 'to flee',
      ex('Meine Großeltern sind 1945 in den Westen [[geflohen]].', 'Мои бабушка и дедушка в 1945 году бежали на Запад.', 'My grandparents fled to the West in 1945.')),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    N('b1-g2-freiheit', 'die', 'Freiheit', 'die Freiheiten', 'B1', 'свобода', 'freedom',
      ex('Für viele bedeutet Reisen [[Freiheit]].', 'Для многих путешествия — это свобода.', 'For many people travelling means freedom.')),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    V('b1-g2-foerdern', 'fördern', ['fördert', 'förderte', 'hat gefördert'], 'B1', 'поддерживать, способствовать', 'to support, promote',
      ex('Der Staat [[fördert]] den Kauf von Elektroautos.', 'Государство поддерживает покупку электромобилей.', 'The state subsidises the purchase of electric cars.')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    N('b1-g2-gegner', 'der', 'Gegner', 'die Gegner', 'B1', 'противник', 'opponent',
      ex('Die [[Gegner]] des Projekts wollen vor Gericht gehen.', 'Противники проекта хотят обратиться в суд.', 'The project’s opponents want to go to court.')),
    // Goethe-Zertifikat B1 Wortliste, S. 45
    N('b1-g2-gemeinschaft', 'die', 'Gemeinschaft', 'die Gemeinschaften', 'B1', 'сообщество, общность', 'community',
      ex('In der [[Gemeinschaft]] lernt es sich leichter.', 'В коллективе учиться легче.', 'Learning is easier in a community.')),
    // Goethe-Zertifikat B1 Wortliste, S. 46
    N('b1-g2-gewalt', 'die', 'Gewalt', '', 'B1', 'насилие; власть, сила', 'violence; force',
      ex('[[Gewalt]] ist keine Lösung.', 'Насилие — не выход.', 'Violence is not a solution.')),
    // Goethe-Zertifikat B1 Wortliste, S. 54
    N('b1-g2-katastrophe', 'die', 'Katastrophe', 'die Katastrophen', 'B1', 'катастрофа', 'catastrophe, disaster',
      ex('Das Hochwasser war eine [[Katastrophe]] für die ganze Region.', 'Наводнение стало катастрофой для всего региона.', 'The flood was a disaster for the whole region.')),
    // Goethe-Zertifikat B1 Wortliste, S. 56
    N('b1-g2-konflikt', 'der', 'Konflikt', 'die Konflikte', 'B1', 'конфликт', 'conflict',
      ex('Der [[Konflikt]] zwischen den beiden Ländern dauert schon Jahre.', 'Конфликт между двумя странами длится уже много лет.', 'The conflict between the two countries has lasted for years.')),
    // Goethe-Zertifikat B1 Wortliste, S. 56
    N('b1-g2-kompromiss', 'der', 'Kompromiss', 'die Kompromisse', 'B1', 'компромисс', 'compromise',
      ex('Am Ende haben beide Parteien einen [[Kompromiss]] gefunden.', 'В итоге обе стороны нашли компромисс.', 'In the end both parties found a compromise.')),
    // Goethe-Zertifikat B1 Wortliste, S. 57
    N('b1-g2-krieg', 'der', 'Krieg', 'die Kriege', 'B1', 'война', 'war',
      ex('Der [[Krieg]] hat das Leben der Menschen völlig verändert.', 'Война полностью изменила жизнь людей.', 'The war completely changed people’s lives.')),
    N('b1-g2-frieden', 'der', 'Frieden', '', 'B1', 'мир (не война)', 'peace',
      ex('Alle hoffen auf einen dauerhaften [[Frieden]].', 'Все надеются на прочный мир.', 'Everyone is hoping for a lasting peace.')),
    // Goethe-Zertifikat B1 Wortliste, S. 57
    N('b1-g2-krise', 'die', 'Krise', 'die Krisen', 'B1', 'кризис', 'crisis',
      ex('In der [[Krise]] haben viele Menschen ihre Arbeit verloren.', 'Во время кризиса многие потеряли работу.', 'Many people lost their jobs in the crisis.')),
    // Goethe-Zertifikat B1 Wortliste, S. 53
    V('b1-g2-kaempfen', 'kämpfen', ['kämpft', 'kämpfte', 'hat gekämpft'], 'B1', 'бороться, сражаться', 'to fight',
      ex('Frauen mussten lange für das Wahlrecht [[kämpfen]].', 'Женщинам пришлось долго бороться за избирательное право.', 'Women had to fight for the right to vote for a long time.')),
    // Goethe-Zertifikat B1 Wortliste, S. 57
    N('b1-g2-kritik', 'die', 'Kritik', '', 'B1', 'критика', 'criticism',
      ex('An dem neuen Gesetz gibt es viel [[Kritik]].', 'Новый закон вызывает много критики.', 'There’s a lot of criticism of the new law.')),
    // Goethe-Zertifikat B1 Wortliste, S. 57
    V('b1-g2-kritisieren', 'kritisieren', ['kritisiert', 'kritisierte', 'hat kritisiert'], 'B1', 'критиковать', 'to criticise',
      ex('Die Opposition [[kritisiert]] die Pläne der Regierung.', 'Оппозиция критикует планы правительства.', 'The opposition is criticising the government’s plans.')),
    // Goethe-Zertifikat B1 Wortliste, S. 58
    N('b1-g2-landschaft', 'die', 'Landschaft', 'die Landschaften', 'B1', 'ландшафт, пейзаж', 'landscape, scenery',
      ex('Die [[Landschaft]] in Norwegen ist wunderschön.', 'Природа Норвегии прекрасна.', 'The scenery in Norway is beautiful.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-mangel', 'der', 'Mangel', 'die Mängel', 'B1', 'нехватка; дефект', 'shortage; defect',
      ex('Auf dem Land gibt es einen [[Mangel]] an Ärzten.', 'В сельской местности не хватает врачей.', 'There’s a shortage of doctors in rural areas.')),
    // Goethe-Zertifikat B1 Wortliste, S. 63
    N('b1-g2-minderheit', 'die', 'Minderheit', 'die Minderheiten', 'B1', 'меньшинство', 'minority',
      ex('Nur eine [[Minderheit]] war gegen den Vorschlag.', 'Только меньшинство было против предложения.', 'Only a minority was against the proposal.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    N('b1-g2-nachteil', 'der', 'Nachteil', 'die Nachteile', 'B1', 'недостаток, минус', 'disadvantage',
      ex('Ein [[Nachteil]] des Stadtlebens ist der Lärm.', 'Один из недостатков городской жизни — шум.', 'One disadvantage of city life is the noise.')),
    // Goethe-Zertifikat B1 Wortliste, S. 95
    N('b1-g2-vorteil', 'der', 'Vorteil', 'die Vorteile', 'B1', 'преимущество, плюс', 'advantage',
      ex('Der größte [[Vorteil]] ist, dass man Zeit spart.', 'Самое большое преимущество в том, что экономишь время.', 'The biggest advantage is that you save time.')),
    // Goethe-Zertifikat B1 Wortliste, S. 72
    N('b1-g2-protest', 'der', 'Protest', 'die Proteste', 'B1', 'протест', 'protest',
      ex('Trotz der [[Proteste]] wurde der Baum gefällt.', 'Несмотря на протесты, дерево срубили.', 'The tree was cut down despite the protests.')),
    // Goethe-Zertifikat B1 Wortliste, S. 72
    V('b1-g2-protestieren', 'protestieren', ['protestiert', 'protestierte', 'hat protestiert'], 'B1', 'протестовать', 'to protest',
      ex('Tausende haben gegen die Schließung [[protestiert]].', 'Тысячи людей протестовали против закрытия.', 'Thousands protested against the closure.')),
    // Goethe-Zertifikat B1 Wortliste, S. 74
    N('b1-g2-religion', 'die', 'Religion', 'die Religionen', 'B1', 'религия', 'religion',
      ex('In unserer Klasse gibt es Kinder mit verschiedenen [[Religionen]].', 'В нашем классе есть дети разных вероисповеданий.', 'There are children of different religions in our class.')),
    // Goethe-Zertifikat B1 Wortliste, S. 86
    N('b1-g2-tatsache', 'die', 'Tatsache', 'die Tatsachen', 'B1', 'факт', 'fact',
      ex('Es ist eine [[Tatsache]], dass wir zu viel wegwerfen.', 'Факт в том, что мы слишком много выбрасываем.', 'It’s a fact that we throw too much away.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    N('b1-g2-umfrage', 'die', 'Umfrage', 'die Umfragen', 'B1', 'опрос', 'survey, poll',
      ex('Laut einer [[Umfrage]] sind die meisten mit ihrem Leben zufrieden.', 'Согласно опросу, большинство довольны своей жизнью.', 'According to a survey, most people are satisfied with their lives.')),
    // Goethe-Zertifikat B1 Wortliste, S. 91
    V('b1-g2-verursachen', 'verursachen', ['verursacht', 'verursachte', 'hat verursacht'], 'B1', 'вызывать, быть причиной', 'to cause',
      ex('Der Sturm hat große Schäden [[verursacht]].', 'Буря причинила большой ущерб.', 'The storm caused major damage.')),
    // Goethe-Zertifikat B1 Wortliste, S. 93
    N('b1-g2-verlust', 'der', 'Verlust', 'die Verluste', 'B1', 'потеря, утрата; убыток', 'loss',
      ex('Den [[Verlust]] der Kreditkarte müssen Sie sofort melden.', 'О потере кредитной карты нужно сразу сообщить.', 'You must report the loss of your credit card immediately.')),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    N('b1-g2-vergleich', 'der', 'Vergleich', 'die Vergleiche', 'B1', 'сравнение', 'comparison',
      ex('Im [[Vergleich]] zu München sind die Mieten hier niedrig.', 'По сравнению с Мюнхеном аренда здесь недорогая.', 'Rents here are low compared to Munich.')),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    N('b1-g2-vergangenheit', 'die', 'Vergangenheit', '', 'B1', 'прошлое', 'past',
      ex('In der [[Vergangenheit]] war das ganz anders.', 'В прошлом всё было совсем иначе.', 'Things were quite different in the past.')),
    // Goethe-Zertifikat B1 Wortliste, S. 95
    N('b1-g2-voraussetzung', 'die', 'Voraussetzung', 'die Voraussetzungen', 'B1', 'предпосылка, необходимое условие', 'requirement, prerequisite',
      ex('Gute Deutschkenntnisse sind [[Voraussetzung]] für diese Stelle.', 'Хорошее знание немецкого — обязательное условие для этой должности.', 'A good knowledge of German is a requirement for this job.')),
    // Goethe-Zertifikat B1 Wortliste, S. 98
    N('b1-g2-wirkung', 'die', 'Wirkung', 'die Wirkungen', 'B1', 'действие, эффект', 'effect',
      ex('Die [[Wirkung]] der Reform sieht man erst nach Jahren.', 'Эффект реформы виден лишь спустя годы.', 'The effect of the reform only becomes visible after years.')),
    // Goethe-Zertifikat B1 Wortliste, S. 98
    N('b1-g2-wissenschaft', 'die', 'Wissenschaft', 'die Wissenschaften', 'B1', 'наука', 'science',
      ex('Die [[Wissenschaft]] sucht nach neuen Energiequellen.', 'Наука ищет новые источники энергии.', 'Science is looking for new sources of energy.')),
    // Goethe-Zertifikat B1 Wortliste, S. 98
    N('b1-g2-wissenschaftler', 'der', 'Wissenschaftler', 'die Wissenschaftler', 'B1', 'учёный', 'scientist, scholar',
      ex('[[Wissenschaftler]] aus fünf Ländern arbeiten an dem Projekt.', 'Над проектом работают учёные из пяти стран.', 'Scientists from five countries are working on the project.')),
    // Goethe-Zertifikat B1 Wortliste, S. 100
    V('b1-g2-zerstoeren', 'zerstören', ['zerstört', 'zerstörte', 'hat zerstört'], 'B1', 'разрушать, уничтожать', 'to destroy',
      ex('Das Feuer hat das ganze Gebäude [[zerstört]].', 'Огонь уничтожил всё здание.', 'The fire destroyed the whole building.')),
    // Goethe-Zertifikat B1 Wortliste, S. 85
    N('b1-g2-sturm', 'der', 'Sturm', 'die Stürme', 'B1', 'буря, шторм', 'storm',
      ex('Der [[Sturm]] hat viele Bäume umgeworfen.', 'Буря повалила много деревьев.', 'The storm blew down many trees.')),
    // Goethe-Zertifikat B1 Wortliste, S. 46
    N('b1-g2-gewitter', 'das', 'Gewitter', 'die Gewitter', 'B1', 'гроза', 'thunderstorm',
      ex('Bei [[Gewitter]] darf man nicht im See schwimmen.', 'В грозу нельзя купаться в озере.', 'You mustn’t swim in the lake during a thunderstorm.')),
    // Goethe-Zertifikat B1 Wortliste, S. 50
    N('b1-g2-hitze', 'die', 'Hitze', '', 'B1', 'жара', 'heat',
      ex('Bei dieser [[Hitze]] kann man nicht arbeiten.', 'В такую жару невозможно работать.', 'You can’t work in this heat.')),
    // Goethe-Zertifikat B1 Wortliste, S. 53
    N('b1-g2-kaelte', 'die', 'Kälte', '', 'B1', 'холод', 'cold',
      ex('Bei dieser [[Kälte]] springt das Auto nicht an.', 'На таком холоде машина не заводится.', 'The car won’t start in this cold.')),
    // Goethe-Zertifikat B1 Wortliste, S. 66
    N('b1-g2-nebel', 'der', 'Nebel', 'die Nebel', 'B1', 'туман', 'fog',
      ex('Wegen dichten [[Nebels]] konnten wir kaum etwas sehen.', 'Из-за густого тумана мы почти ничего не видели.', 'We could hardly see anything because of thick fog.')),
    // Goethe-Zertifikat B1 Wortliste, S. 37
    N('b1-g2-ernte', 'die', 'Ernte', 'die Ernten', 'B1', 'урожай, сбор урожая', 'harvest',
      ex('Nach dem trockenen Sommer war die [[Ernte]] schlecht.', 'После засушливого лета урожай был плохим.', 'The harvest was poor after the dry summer.')),
    // Goethe-Zertifikat B1 Wortliste, S. 43
    N('b1-g2-gebirge', 'das', 'Gebirge', 'die Gebirge', 'B1', 'горы, горный массив', 'mountains, mountain range',
      ex('Im [[Gebirge]] schneit es manchmal noch im Mai.', 'В горах снег иногда идёт ещё и в мае.', 'In the mountains it sometimes still snows in May.')),
    // Goethe-Zertifikat B1 Wortliste, S. 15
    N('b1-g2-jahrhundert', 'das', 'Jahrhundert', 'die Jahrhunderte', 'B1', 'век, столетие', 'century',
      ex('Die Kirche stammt aus dem 13. [[Jahrhundert]].', 'Церковь построена в XIII веке.', 'The church dates from the 13th century.')),
    // Goethe-Zertifikat B1 Wortliste, S. 15
    N('b1-g2-jahrzehnt', 'das', 'Jahrzehnt', 'die Jahrzehnte', 'B1', 'десятилетие', 'decade',
      ex('In den letzten [[Jahrzehnten]] hat sich die Stadt stark verändert.', 'За последние десятилетия город сильно изменился.', 'The city has changed a lot in recent decades.')),
    // Goethe-Zertifikat B1 Wortliste, S. 25
    V('b1-g2-beobachten', 'beobachten', ['beobachtet', 'beobachtete', 'hat beobachtet'], 'B1', 'наблюдать', 'to observe, watch',
      ex('Vom Fenster aus kann man die Vögel [[beobachten]].', 'Из окна можно наблюдать за птицами.', 'You can watch the birds from the window.'))
  ]});
})();
