/* English Professional topics topped up with B2–C1 vocabulary. British spelling, original examples, permanent ids. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(o, level, ru, de, e, note) {
    o.level = level; o.ru = ru; o.de = de;
    o.examples = Array.isArray(e) ? e : [e];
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

  GT.register({ tab: 'it', topic: 'work', items: [
    V('en:w5:coordinate', 'coordinate', ['coordinates', 'coordinated', 'coordinated'], 'C1', 'согласовывать, координировать', 'absprechen, abstimmen',
      ex('Please [[coordinate]] the date with the sales team.', 'Согласуйте, пожалуйста, дату с отделом продаж.', 'Bitte stimmen Sie den Termin mit dem Vertrieb ab.')),
    N('en:w5:interface', 'interface', 'interfaces', 'C1', 'стык, связующее звено; интерфейс', 'die Schnittstelle',
      ex('She works at the [[interface]] between engineering and sales.', 'Она работает на стыке техники и продаж.', 'Sie arbeitet an der Schnittstelle zwischen Technik und Vertrieb.')),
    N('en:w5:office-grapevine', 'office grapevine', '', 'C1', 'сарафанное радио, офисные слухи', 'der Flurfunk',
      ex('According to the [[office grapevine]], the boss is leaving in summer.', 'По слухам в офисе, шеф летом уходит.', 'Laut Flurfunk geht der Chef im Sommer.')),
    N('en:w5:organisational-blindness', 'organisational blindness', '', 'C1', 'замыленный взгляд', 'die Betriebsblindheit',
      ex('External consultants help against [[organisational blindness]].', 'Внешние консультанты помогают, когда взгляд замылился.', 'Externe Berater helfen gegen Betriebsblindheit.')),
    N('en:w5:remit', 'remit', 'remits', 'C1', 'зона ответственности', 'der Zuständigkeitsbereich',
      ex('That’s not within my [[remit]].', 'Это не входит в мою зону ответственности.', 'Das fällt nicht in meinen Zuständigkeitsbereich.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_hotel', items: [
    N('en:w5:surcharge', 'surcharge', 'surcharges', 'B2', 'доплата', 'der Aufpreis',
      ex('You can have a room with a sea view for a [[surcharge]].', 'За доплату можно получить номер с видом на море.', 'Gegen Aufpreis bekommen Sie ein Zimmer mit Meerblick.')),
    N('en:w5:off-season', 'off-season', '', 'B2', 'низкий сезон', 'die Nebensaison',
      ex('Rooms are half the price in the [[off-season]].', 'В низкий сезон номера вдвое дешевле.', 'In der Nebensaison sind die Zimmer halb so teuer.')),
    N('en:w5:lost-property', 'lost property', '', 'B2', 'забытая вещь, находка', 'die Fundsache',
      ex('We keep [[lost property]] for six months.', 'Забытые вещи мы храним полгода.', 'Fundsachen bewahren wir sechs Monate auf.')),
    V('en:w5:provide', 'provide', ['provides', 'provided', 'provided'], 'B2', 'предоставлять, подготовить', 'bereitstellen',
      ex('We [[provide]] towels free of charge.', 'Полотенца мы предоставляем бесплатно.', 'Handtücher stellen wir kostenlos bereit.')),
    W('en:w5:fully-booked', 'adj', 'fully booked', 'B2', 'полностью забронированный', 'ausgebucht',
      ex('We are [[fully booked]] over Easter.', 'На Пасху у нас всё забронировано.', 'Über Ostern sind wir ausgebucht.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    N('en:w5:intolerance', 'intolerance', 'intolerances', 'B2', 'непереносимость', 'die Unverträglichkeit',
      ex('Do you have any allergies or [[intolerances]]?', 'У вас есть аллергия или непереносимость?', 'Haben Sie Allergien oder Unverträglichkeiten?')),
    N('en:w5:walk-in-customers', 'walk-in customers', '', 'B2', 'случайные посетители', 'die Laufkundschaft',
      ex('We mainly live off [[walk-in customers]].', 'Мы живём в основном за счёт случайных посетителей.', 'Wir leben hauptsächlich von Laufkundschaft.')),
    N('en:w5:palate', 'palate', 'palates', 'B2', 'нёбо; вкус', 'der Gaumen',
      ex('The set menu is one for the discerning [[palate]].', 'Это меню для искушённых гурманов.', 'Das Menü ist etwas für verwöhnte Gaumen.')),
    V('en:w5:season-to-taste', 'season to taste', ['seasons to taste', 'seasoned to taste', 'seasoned to taste'], 'B2', 'доводить до вкуса, приправлять', 'abschmecken',
      ex('Finally, [[season to taste]] with salt and lemon.', 'В конце приправить по вкусу солью и лимоном.', 'Zum Schluss mit Salz und Zitrone abschmecken.')),
    W('en:w5:easy-to-digest', 'adj', 'easy to digest', 'B2', 'легко усваиваемый', 'bekömmlich',
      ex('Steamed vegetables are especially [[easy to digest]].', 'Тушёные овощи особенно легко усваиваются.', 'Gedünstetes Gemüse ist besonders bekömmlich.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    N('en:w5:regular-customer', 'regular customer', 'regular customers', 'B2', 'постоянный клиент', 'der Stammkunde',
      ex('[[Regular customers]] get a ten per cent discount.', 'Постоянные клиенты получают скидку десять процентов.', 'Stammkunden bekommen zehn Prozent Rabatt.')),
    V('en:w5:haggle', 'haggle', ['haggles', 'haggled', 'haggled'], 'B2', 'торговаться', 'feilschen',
      ex('You’re allowed to [[haggle]] at the flea market.', 'На блошином рынке можно торговаться.', 'Auf dem Flohmarkt darf man feilschen.')),
    W('en:w5:in-stock', 'adj', 'in stock', 'B2', 'в наличии', 'vorrätig',
      ex('I’m afraid that size is no longer [[in stock]].', 'Этого размера, к сожалению, больше нет в наличии.', 'Die Größe ist leider nicht mehr vorrätig.')),
    W('en:w5:reduced', 'adj', 'reduced', 'B2', 'уценённый', 'reduziert',
      ex('All winter coats are [[reduced]] by half.', 'Все зимние пальто уценены вдвое.', 'Alle Wintermäntel sind um die Hälfte reduziert.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_accounting', items: [
    N('en:w5:reserves', 'reserves', 'reserves', 'C1', 'резерв, накопления', 'die Rücklage',
      ex('We should build up [[reserves]] for hard times.', 'Нам стоит создать резервы на чёрный день.', 'Wir sollten Rücklagen für schlechte Zeiten bilden.')),
    N('en:w5:repayment', 'repayment', 'repayments', 'C1', 'погашение (долга)', 'die Tilgung',
      ex('[[Repayment]] doesn’t start for two years.', 'Погашение начинается только через два года.', 'Die Tilgung beginnt erst nach zwei Jahren.')),
    N('en:w5:equity', 'equity', '', 'C1', 'собственный капитал', 'das Eigenkapital',
      ex('The bank requires 20 per cent [[equity]].', 'Банк требует 20 процентов собственного капитала.', 'Die Bank verlangt 20 Prozent Eigenkapital.')),
    V('en:w5:misappropriate', 'misappropriate', ['misappropriates', 'misappropriated', 'misappropriated'], 'C1', 'растрачивать (чужие деньги)', 'veruntreuen',
      ex('He is said to have [[misappropriated]] company funds.', 'Говорят, он растратил деньги фирмы.', 'Er soll Firmengelder veruntreut haben.')),
    W('en:w5:insolvent', 'adj', 'insolvent', 'C1', 'неплатёжеспособный', 'zahlungsunfähig',
      ex('Two suppliers are already [[insolvent]].', 'Два поставщика уже неплатёжеспособны.', 'Zwei Lieferanten sind bereits zahlungsunfähig.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_marketing', items: [
    N('en:w5:word-of-mouth', 'word of mouth', '', 'C1', 'сарафанное радио', 'die Mundpropaganda',
      ex('The shop became known purely through [[word of mouth]].', 'Магазин стал известен только благодаря сарафанному радио.', 'Der Laden wurde allein durch Mundpropaganda bekannt.')),
    N('en:w5:surreptitious-advertising', 'surreptitious advertising', '', 'C1', 'скрытая реклама', 'die Schleichwerbung',
      ex('Without a label, that is [[surreptitious advertising]].', 'Без пометки это скрытая реклама.', 'Ohne Kennzeichnung ist das Schleichwerbung.')),
    N('en:w5:flagship', 'flagship', 'flagships', 'C1', 'визитная карточка, флагман', 'das Aushängeschild',
      ex('The model is the brand’s [[flagship]].', 'Эта модель — визитная карточка марки.', 'Das Modell ist das Aushängeschild der Marke.')),
    N('en:w5:advertising-medium', 'advertising medium', 'advertising media', 'C1', 'рекламоноситель', 'der Werbeträger',
      ex('Buses are a popular [[advertising medium]].', 'Автобусы — популярный носитель рекламы.', 'Busse sind beliebte Werbeträger.')),
    V('en:w5:market', 'market', ['markets', 'marketed', 'marketed'], 'C1', 'продвигать на рынке', 'vermarkten',
      ex('Regional products are easy to [[market]].', 'Местные продукты легко продвигать.', 'Regionale Produkte lassen sich gut vermarkten.')),
    V('en:w5:tout', 'tout', ['touts', 'touted', 'touted'], 'C1', 'расхваливать', 'anpreisen',
      ex('The product is [[touted]] as a miracle.', 'Средство расхваливают как чудо.', 'Das Mittel wird als Wunder angepriesen.')),
    W('en:w5:catchy', 'adj', 'catchy', 'C1', 'запоминающийся', 'einprägsam',
      ex('We need a short, [[catchy]] slogan.', 'Нам нужен короткий запоминающийся слоган.', 'Wir brauchen einen kurzen, einprägsamen Slogan.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_hr', items: [
    N('en:w5:career-changer', 'career changer', 'career changers', 'C1', 'специалист, сменивший профессию', 'der Quereinsteiger',
      ex('Many schools rely on [[career changers]].', 'Многие школы делают ставку на людей из других профессий.', 'Viele Schulen setzen auf Quereinsteiger.')),
    N('en:w5:suitability', 'suitability', '', 'C1', 'пригодность', 'die Eignung',
      ex('The test checks [[suitability]] for the profession.', 'Тест проверяет пригодность к профессии.', 'Der Test prüft die Eignung für den Beruf.')),
    N('en:w5:working-atmosphere', 'working atmosphere', '', 'C1', 'атмосфера в коллективе', 'das Betriebsklima',
      ex('A good [[working atmosphere]] matters more to me than money.', 'Хорошая атмосфера для меня важнее денег.', 'Ein gutes Betriebsklima ist mir wichtiger als Geld.')),
    V('en:w5:poach', 'poach', ['poaches', 'poached', 'poached'], 'C1', 'переманивать', 'abwerben',
      ex('Our competitor [[poached]] two developers.', 'Конкуренты переманили двух разработчиков.', 'Die Konkurrenz hat zwei Entwickler abgeworben.')),
    V('en:w5:release-from-duties', 'release from duties', ['releases from duties', 'released from duties', 'released from duties'], 'C1', 'освободить от исполнения обязанностей', 'freistellen',
      ex('He was immediately [[released from his duties]] after being given notice.', 'После уведомления об увольнении его сразу освободили от работы.', 'Nach der Kündigung wurde er sofort freigestellt.')),
    N('en:w5:permanent-contract', 'permanent contract', 'permanent contracts', 'C1', 'бессрочный трудовой договор', 'der unbefristete Vertrag',
      ex('After two years she got a [[permanent contract]].', 'Через два года она получила бессрочный договор.', 'Nach zwei Jahren bekam sie einen unbefristeten Vertrag.'))
  ]});

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    N('en:w5:early-detection', 'early detection', '', 'C1', 'раннее выявление', 'die Früherkennung',
      ex('[[Early detection]] saves lives.', 'Раннее выявление спасает жизни.', 'Früherkennung rettet Leben.')),
    N('en:w5:relief', 'relief', '', 'C1', 'облегчение', 'die Linderung',
      ex('The ointment provides quick [[relief]].', 'Мазь приносит быстрое облегчение.', 'Die Salbe verschafft schnelle Linderung.')),
    V('en:w5:recuperate', 'recuperate', ['recuperates', 'recuperated', 'recuperated'], 'C1', 'выздоравливать', 'genesen',
      ex('He has fully [[recuperated]].', 'Он полностью выздоровел.', 'Er ist vollständig genesen.')),
    W('en:w5:malignant', 'adj', 'malignant', 'C1', 'злокачественный', 'bösartig',
      ex('Fortunately the tumour was not [[malignant]].', 'К счастью, опухоль оказалась не злокачественной.', 'Zum Glück war der Tumor nicht bösartig.')),
    W('en:w5:benign', 'adj', 'benign', 'C1', 'доброкачественный', 'gutartig',
      ex('The change is [[benign]].', 'Это изменение доброкачественное.', 'Die Veränderung ist gutartig.'))
  ]});

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    N('en:w5:wear-and-tear', 'wear and tear', '', 'C1', 'износ', 'der Verschleiß',
      ex('Normal [[wear and tear]] is not covered by the warranty.', 'Обычный износ не покрывается гарантией.', 'Normaler Verschleiß ist von der Garantie ausgenommen.')),
    N('en:w5:means-of-transport', 'means of transport', 'means of transport', 'C1', 'транспортное средство', 'das Transportmittel',
      ex('The train is the cleanest [[means of transport]].', 'Поезд — самый чистый вид транспорта.', 'Die Bahn ist das sauberste Transportmittel.')),
    V('en:w5:load', 'load', ['loads', 'loaded', 'loaded'], 'C1', 'грузить', 'verladen',
      ex('The containers are [[loaded]] at night.', 'Контейнеры грузят ночью.', 'Die Container werden nachts verladen.')),
    W('en:w5:bulky', 'adj', 'bulky', 'C1', 'громоздкий', 'sperrig',
      ex('There is a surcharge for [[bulky]] goods.', 'За громоздкие грузы берут надбавку.', 'Für sperrige Güter gilt ein Zuschlag.'))
  ]});

  GT.register({ tab: 'it', topic: 'ops_trades', items: [
    N('en:w5:weld', 'weld', 'welds', 'B2', 'сварной шов', 'die Schweißnaht',
      ex('The [[weld]] still has to be inspected.', 'Сварной шов ещё нужно проверить.', 'Die Schweißnaht muss noch geprüft werden.')),
    N('en:w5:scaffolding', 'scaffolding', '', 'B2', 'строительные леса', 'das Gerüst',
      ex('The [[scaffolding]] is coming down tomorrow.', 'Леса завтра разберут.', 'Das Gerüst wird morgen abgebaut.')),
    V('en:w5:seal', 'seal', ['seals', 'sealed', 'sealed'], 'B2', 'герметизировать', 'abdichten',
      ex('The window is badly [[sealed]].', 'Окно плохо загерметизировано.', 'Das Fenster ist schlecht abgedichtet.')),
    W('en:w5:tailor-made', 'adj', 'tailor-made', 'B2', 'сделанный на заказ, индивидуальный', 'maßgeschneidert',
      ex('We offer [[tailor-made]] solutions.', 'Мы предлагаем индивидуальные решения.', 'Wir bieten maßgeschneiderte Lösungen.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_offices', items: [
    N('en:w5:hurdle', 'hurdle', 'hurdles', 'C1', 'барьер, препятствие', 'die Hürde',
      ex('The bureaucratic [[hurdles]] are high.', 'Бюрократические барьеры высоки.', 'Die bürokratischen Hürden sind hoch.')),
    N('en:w5:official-channels', 'official channels', '', 'C1', 'официальный путь', 'der Amtsweg',
      ex('This has to go through [[official channels]].', 'Это нужно решать официальным путём.', 'Das muss über den Amtsweg laufen.')),
    W('en:w5:inadmissible', 'adj', 'inadmissible', 'C1', 'недопустимый', 'unzulässig',
      ex('The application is [[inadmissible]] on formal grounds.', 'Заявление недопустимо по формальным причинам.', 'Der Antrag ist aus formalen Gründen unzulässig.')),
    W('en:w5:retroactive', 'adj', 'retroactive', 'C1', 'имеющий обратную силу', 'rückwirkend',
      ex('Child benefit is paid on a [[retroactive]] basis.', 'Детское пособие выплачивают задним числом.', 'Das Kindergeld wird rückwirkend gezahlt.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_tax', items: [
    N('en:w5:tax-evasion', 'tax evasion', '', 'C1', 'уклонение от налогов', 'die Steuerhinterziehung',
      ex('[[Tax evasion]] is no trivial offence.', 'Уклонение от налогов — это не шалость.', 'Steuerhinterziehung ist kein Kavaliersdelikt.')),
    V('en:w5:claim', 'claim', ['claims', 'claimed', 'claimed'], 'C1', 'заявлять (право), предъявлять к вычету', 'geltend machen',
      ex('You can [[claim]] your home office against tax.', 'Рабочий кабинет можно предъявить к вычету.', 'Das Arbeitszimmer können Sie geltend machen.')),
    V('en:w5:amount-to', 'amount to', ['amounts to', 'amounted to', 'amounted to'], 'C1', 'составлять (сумму)', 'sich belaufen',
      ex('The additional payment [[amounts to]] 340 euros.', 'Доплата составляет 340 евро.', 'Die Nachzahlung beläuft sich auf 340 Euro.')),
    W('en:w5:tax-deductible', 'adj', 'tax-deductible', 'C1', 'подлежащий вычету', 'absetzbar',
      ex('Donations are [[tax-deductible]].', 'Пожертвования можно вычесть из налогооблагаемого дохода.', 'Spenden sind steuerlich absetzbar.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_contracts', items: [
    N('en:w5:small-print', 'small print', '', 'C1', 'мелкий шрифт', 'das Kleingedruckte',
      ex('Always read the [[small print]].', 'Всегда читайте то, что мелким шрифтом.', 'Lesen Sie immer das Kleingedruckte.')),
    V('en:w5:be-liable', 'be liable', ['is liable', 'was liable', 'been liable'], 'C1', 'нести ответственность', 'haften',
      ex('Parents [[are liable]] for their children.', 'Родители несут ответственность за детей.', 'Eltern haften für ihre Kinder.')),
    W('en:w5:null-and-void', 'adj', 'null and void', 'C1', 'ничтожный (юр.)', 'nichtig',
      ex('Verbal agreements are [[null and void]] here.', 'Устные договорённости здесь ничтожны.', 'Mündliche Absprachen sind hier nichtig.')),
    W('en:w5:amicable', 'adj', 'amicable', 'C1', 'полюбовный, дружеский', 'einvernehmlich',
      ex('They reached an [[amicable]] solution.', 'Они пришли к полюбовному решению.', 'Sie fanden eine einvernehmliche Lösung.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_criminal', items: [
    N('en:w5:self-defence', 'self-defence', '', 'C1', 'самооборона', 'die Notwehr',
      ex('The court ruled that it was [[self-defence]].', 'Суд признал это самообороной.', 'Das Gericht erkannte auf Notwehr.')),
    V('en:w5:convict', 'convict', ['convicts', 'convicted', 'convicted'], 'C1', 'признать виновным, осудить', 'verurteilen',
      ex('She was [[convicted]] of fraud.', 'Её осудили за мошенничество.', 'Sie wurde wegen Betrugs verurteilt.')),
    V('en:w5:interrogate', 'interrogate', ['interrogates', 'interrogated', 'interrogated'], 'C1', 'допрашивать', 'vernehmen',
      ex('The police [[interrogated]] two suspects.', 'Полиция допросила двух подозреваемых.', 'Die Polizei vernahm zwei Verdächtige.')),
    V('en:w5:pardon', 'pardon', ['pardons', 'pardoned', 'pardoned'], 'C1', 'помиловать', 'begnadigen',
      ex('The president [[pardoned]] the prisoner.', 'Президент помиловал заключённого.', 'Der Präsident hat den Häftling begnadigt.')),
    W('en:w5:wilful', 'adj', 'wilful', 'C1', 'умышленный', 'vorsätzlich',
      ex('That was [[wilful]] bodily harm.', 'Это было умышленное причинение вреда здоровью.', 'Das war vorsätzliche Körperverletzung.'))
  ]});

  GT.register({ tab: 'it', topic: 'ai_data', items: [
    N('en:w5:distortion', 'distortion', 'distortions', 'C1', 'искажение', 'die Verzerrung',
      ex('Missing data lead to [[distortions]].', 'Нехватка данных ведёт к искажениям.', 'Fehlende Daten führen zu Verzerrungen.')),
    N('en:w5:weighting', 'weighting', 'weightings', 'C1', 'распределение весов', 'die Gewichtung',
      ex('The [[weighting]] of the factors is crucial.', 'Решающее значение имеют веса факторов.', 'Die Gewichtung der Faktoren ist entscheidend.')),
    N('en:w5:variance', 'variance', '', 'C1', 'дисперсия', 'die Varianz',
      ex('The [[variance]] in the values is high.', 'Дисперсия значений большая.', 'Die Varianz der Werte ist groß.')),
    V('en:w5:cross-check', 'cross-check', ['cross-checks', 'cross-checked', 'cross-checked'], 'C1', 'сверять', 'abgleichen',
      ex('Please [[cross-check]] the two lists.', 'Сверьте, пожалуйста, оба списка.', 'Bitte gleichen Sie beide Listen ab.'))
  ]});

  GT.register({ tab: 'it', topic: 'design', items: [
    N('en:w5:look-and-feel', 'look and feel', '', 'C1', 'общее впечатление, внешний вид', 'die Anmutung',
      ex('The paper has a refined [[look and feel]].', 'Бумага производит благородное впечатление.', 'Das Papier hat eine edle Anmutung.')),
    N('en:w5:draft', 'draft', 'drafts', 'C1', 'набросок, проект', 'der Entwurf',
      ex('The first [[draft]] was too playful.', 'Первый набросок был слишком вычурным.', 'Der erste Entwurf war zu verspielt.')),
    W('en:w5:understated', 'adj', 'understated', 'C1', 'простой, сдержанный', 'schlicht',
      ex('An [[understated]] logo stays modern for longer.', 'Сдержанный логотип дольше остаётся современным.', 'Ein schlichtes Logo bleibt länger modern.'))
  ]});

  /* existing cards that also belong here (same id, same progress) */
  [
    ['en:it4:delegate', 'it', 'work'],
    ['en:telc26:protokollieren', 'it', 'work'],
    ['en:deposit:n:rent', 'it', 'svc_hotel'],
    ['en:x27:shelf-life', 'it', 'svc_gastro'],
    ['en:pro6:perishable', 'it', 'svc_gastro'],
    ['en:d23:bargain', 'it', 'svc_retail'],
    ['en:profit-margin:n:main', 'it', 'fin_accounting'],
    ['en:m4:workforce', 'it', 'fin_hr'],
    ['en:referral:n:main', 'it', 'med_clinical'],
    ['en:side-effect:n:main', 'it', 'med_clinical'],
    ['en:pro6:administer', 'it', 'med_clinical'],
    ['en:it4:backlog', 'it', 'ops_logistics'],
    ['en:it3:procurement', 'it', 'ops_logistics'],
    ['en:it4:outsource', 'it', 'ops_logistics'],
    ['en:w2:insulation', 'it', 'ops_trades'],
    ['en:refund:n:main', 'it', 'bureau_tax'],
    ['en:receipt:n:main', 'it', 'bureau_tax'],
    ['en:pro3:binding', 'it', 'legal_contracts'],
    ['en:x27:vf:stand-out', 'it', 'design']
  ].forEach(function (m) { if (P.byId[m[0]]) GT.addMember(m[0], m[1], m[2]); });
})();
