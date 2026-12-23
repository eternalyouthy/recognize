/* German Professional topics topped up with B2–C1 vocabulary. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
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

  GT.register({ tab: 'it', topic: 'workcomm', items: [
    V('w5-delegieren', 'delegieren', ['delegiert', 'delegierte', 'hat delegiert'], 'C1', 'делегировать', 'to delegate',
      ex('Gute Chefs [[delegieren]], statt alles selbst zu machen.', 'Хорошие начальники делегируют, а не делают всё сами.', 'Good managers delegate instead of doing everything themselves.')),
    N('w5-flurfunk', 'der', 'Flurfunk', '', 'C1', 'сарафанное радио, офисные слухи', 'office grapevine',
      ex('Laut [[Flurfunk]] geht der Chef im Sommer.', 'По слухам в офисе, шеф летом уходит.', 'According to the office grapevine, the boss is leaving in summer.')),
    N('w5-betriebsblindheit', 'die', 'Betriebsblindheit', '', 'C1', 'замыленный взгляд', 'organisational blindness',
      ex('Externe Berater helfen gegen [[Betriebsblindheit]].', 'Внешние консультанты помогают, когда взгляд замылился.', 'External consultants help against organisational blindness.')),
    N('w5-zustaendigkeitsbereich', 'der', 'Zuständigkeitsbereich', 'die Zuständigkeitsbereiche', 'C1', 'зона ответственности', 'remit',
      ex('Das fällt nicht in meinen [[Zuständigkeitsbereich]].', 'Это не входит в мою зону ответственности.', 'That’s not within my remit.')),
    W('w5-federfuehrend', 'adj', 'federführend', 'C1', 'ведущий, ответственный', 'lead, in charge',
      ex('Unsere Abteilung ist bei dem Projekt [[federführend]].', 'Наш отдел — ведущий в этом проекте.', 'Our department is in charge of the project.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_hotel', items: [
    N('w5-aufpreis', 'der', 'Aufpreis', 'die Aufpreise', 'B2', 'доплата', 'surcharge',
      ex('Gegen [[Aufpreis]] bekommen Sie ein Zimmer mit Meerblick.', 'За доплату можно получить номер с видом на море.', 'You can have a room with a sea view for a surcharge.')),
    N('w5-anzahlung', 'die', 'Anzahlung', 'die Anzahlungen', 'B2', 'задаток, предоплата', 'deposit',
      ex('Bei der Buchung ist eine [[Anzahlung]] von 20 Prozent fällig.', 'При бронировании вносится задаток 20 процентов.', 'A deposit of 20 per cent is due when you book.')),
    N('w5-fundsache', 'die', 'Fundsache', 'die Fundsachen', 'B2', 'забытая вещь, находка', 'lost property',
      ex('[[Fundsachen]] bewahren wir sechs Monate auf.', 'Забытые вещи мы храним полгода.', 'We keep lost property for six months.')),
    V('w5-bereitstellen', 'bereitstellen', ['stellt bereit', 'stellte bereit', 'hat bereitgestellt'], 'B2', 'предоставлять, подготовить', 'to provide',
      ex('Handtücher [[stellen]] wir kostenlos [[bereit]].', 'Полотенца мы предоставляем бесплатно.', 'We provide towels free of charge.')),
    W('w5-ausgebucht', 'adj', 'ausgebucht', 'B2', 'полностью забронированный', 'fully booked',
      ex('Über Ostern sind wir [[ausgebucht]].', 'На Пасху у нас всё забронировано.', 'We are fully booked over Easter.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    N('w5-laufkundschaft', 'die', 'Laufkundschaft', '', 'B2', 'случайные посетители', 'walk-in customers',
      ex('Wir leben hauptsächlich von [[Laufkundschaft]].', 'Мы живём в основном за счёт случайных посетителей.', 'We mainly live off walk-in customers.')),
    N('w5-haltbarkeit', 'die', 'Haltbarkeit', '', 'B2', 'срок годности', 'shelf life',
      ex('Prüfen Sie immer die [[Haltbarkeit]] der Ware.', 'Всегда проверяйте срок годности.', 'Always check the shelf life of the goods.')),
    N('w5-gaumen', 'der', 'Gaumen', 'die Gaumen', 'B2', 'нёбо; вкус', 'palate',
      ex('Das Menü ist etwas für verwöhnte [[Gaumen]].', 'Это меню для искушённых гурманов.', 'The set menu is one for the discerning palate.')),
    V('w5-abschmecken', 'abschmecken', ['schmeckt ab', 'schmeckte ab', 'hat abgeschmeckt'], 'B2', 'доводить до вкуса, приправлять', 'to season to taste',
      ex('Zum Schluss mit Salz und Zitrone [[abschmecken]].', 'В конце приправить по вкусу солью и лимоном.', 'Finally, season to taste with salt and lemon.')),
    V('w5-verfeinern', 'verfeinern', ['verfeinert', 'verfeinerte', 'hat verfeinert'], 'B2', 'улучшать (вкус), доводить', 'to refine, enhance',
      ex('Die Soße wird mit Sahne [[verfeinert]].', 'Соус улучшают сливками.', 'The sauce is enhanced with cream.')),
    W('w5-bekoemmlich', 'adj', 'bekömmlich', 'B2', 'легко усваиваемый', 'easy to digest',
      ex('Gedünstetes Gemüse ist besonders [[bekömmlich]].', 'Тушёные овощи особенно легко усваиваются.', 'Steamed vegetables are especially easy to digest.')),
    W('w5-verderblich', 'adj', 'verderblich', 'B2', 'скоропортящийся', 'perishable',
      ex('[[Verderbliche]] Ware gehört sofort in die Kühlung.', 'Скоропортящиеся продукты сразу убирают в холод.', 'Perishable goods must be refrigerated immediately.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    N('w5-ladenhueter', 'der', 'Ladenhüter', 'die Ladenhüter', 'B2', 'неходовой товар', 'slow seller, shelf warmer',
      ex('Die [[Ladenhüter]] kommen in den Schlussverkauf.', 'Неходовой товар идёт на распродажу.', 'The slow sellers go into the clearance sale.')),
    N('w5-schnaeppchen', 'das', 'Schnäppchen', 'die Schnäppchen', 'B2', 'выгодная покупка', 'bargain',
      ex('Für fünfzig Euro war das ein echtes [[Schnäppchen]].', 'За пятьдесят евро это была настоящая находка.', 'At fifty euros it was a real bargain.')),
    N('w5-mogelpackung', 'die', 'Mogelpackung', 'die Mogelpackungen', 'B2', 'обманчивая упаковка, надувательство', 'deceptive packaging; con',
      ex('Verbraucherschützer kritisieren [[Mogelpackungen]].', 'Защитники прав потребителей критикуют обманчивую упаковку.', 'Consumer groups criticise deceptive packaging.')),
    N('w5-stammkunde', 'der', 'Stammkunde', 'die Stammkunden', 'B2', 'постоянный клиент', 'regular customer',
      ex('[[Stammkunden]] bekommen zehn Prozent Rabatt.', 'Постоянные клиенты получают скидку десять процентов.', 'Regular customers get a ten per cent discount.'), ['n-склонение: den Stammkunden.', 'n-declension: den Stammkunden.']),
    V('w5-feilschen', 'feilschen', ['feilscht', 'feilschte', 'hat gefeilscht'], 'B2', 'торговаться', 'to haggle',
      ex('Auf dem Flohmarkt darf man [[feilschen]].', 'На блошином рынке можно торговаться.', 'You’re allowed to haggle at the flea market.')),
    W('w5-vorraetig', 'adj', 'vorrätig', 'B2', 'в наличии', 'in stock',
      ex('Die Größe ist leider nicht mehr [[vorrätig]].', 'Этого размера, к сожалению, больше нет в наличии.', 'I’m afraid that size is no longer in stock.')),
    W('w5-reduziert', 'adj', 'reduziert', 'B2', 'уценённый', 'reduced',
      ex('Alle Wintermäntel sind um die Hälfte [[reduziert]].', 'Все зимние пальто уценены вдвое.', 'All winter coats are reduced by half.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_accounting', items: [
    N('w5-aussenstaende', 'die', 'Außenstände', '', 'C1', 'непогашенная задолженность', 'receivables, money owed to a company',
      ex('Unsere [[Außenstände]] belaufen sich auf 80.000 Euro.', 'Непогашенная задолженность перед нами — 80 000 евро.', 'Our receivables amount to 80,000 euros.'), ['Только мн. число.', 'Plural only.']),
    N('w5-tilgung', 'die', 'Tilgung', 'die Tilgungen', 'C1', 'погашение (долга)', 'repayment',
      ex('Die [[Tilgung]] beginnt erst nach zwei Jahren.', 'Погашение начинается только через два года.', 'Repayment doesn’t start for two years.')),
    N('w5-gewinnspanne', 'die', 'Gewinnspanne', 'die Gewinnspannen', 'C1', 'норма прибыли, маржа', 'profit margin',
      ex('Bei Büchern ist die [[Gewinnspanne]] gering.', 'На книгах маржа небольшая.', 'The profit margin on books is small.')),
    N('w5-eigenkapital', 'das', 'Eigenkapital', '', 'C1', 'собственный капитал', 'equity',
      ex('Die Bank verlangt 20 Prozent [[Eigenkapital]].', 'Банк требует 20 процентов собственного капитала.', 'The bank requires 20 per cent equity.')),
    V('w5-verbuchen', 'verbuchen', ['verbucht', 'verbuchte', 'hat verbucht'], 'C1', 'проводить по счетам; записать на свой счёт', 'to post, enter (in the accounts)',
      ex('Die Zahlung wurde doppelt [[verbucht]].', 'Платёж провели дважды.', 'The payment was posted twice.')),
    V('w5-veruntreuen', 'veruntreuen', ['veruntreut', 'veruntreute', 'hat veruntreut'], 'C1', 'растрачивать (чужие деньги)', 'to misappropriate',
      ex('Er soll Firmengelder [[veruntreut]] haben.', 'Говорят, он растратил деньги фирмы.', 'He is said to have misappropriated company funds.')),
    W('w5-zahlungsunfaehig', 'adj', 'zahlungsunfähig', 'C1', 'неплатёжеспособный', 'insolvent',
      ex('Zwei Lieferanten sind bereits [[zahlungsunfähig]].', 'Два поставщика уже неплатёжеспособны.', 'Two suppliers are already insolvent.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_marketing', items: [
    N('w5-zugkraft', 'die', 'Zugkraft', '', 'C1', 'притягательность', 'pull, appeal',
      ex('Der Name hat immer noch große [[Zugkraft]].', 'Это имя всё ещё очень притягательно.', 'The name still has a lot of pull.')),
    N('w5-mundpropaganda', 'die', 'Mundpropaganda', '', 'C1', 'сарафанное радио', 'word of mouth',
      ex('Der Laden wurde allein durch [[Mundpropaganda]] bekannt.', 'Магазин стал известен только благодаря сарафанному радио.', 'The shop became known purely through word of mouth.')),
    N('w5-schleichwerbung', 'die', 'Schleichwerbung', '', 'C1', 'скрытая реклама', 'surreptitious advertising',
      ex('Ohne Kennzeichnung ist das [[Schleichwerbung]].', 'Без пометки это скрытая реклама.', 'Without a label, that is surreptitious advertising.')),
    N('w5-aushaengeschild', 'das', 'Aushängeschild', 'die Aushängeschilder', 'C1', 'визитная карточка, флагман', 'flagship',
      ex('Das Modell ist das [[Aushängeschild]] der Marke.', 'Эта модель — визитная карточка марки.', 'The model is the brand’s flagship.')),
    N('w5-werbetraeger', 'der', 'Werbeträger', 'die Werbeträger', 'C1', 'рекламоноситель', 'advertising medium',
      ex('Busse sind beliebte [[Werbeträger]].', 'Автобусы — популярный носитель рекламы.', 'Buses are a popular advertising medium.')),
    V('w5-vermarkten', 'vermarkten', ['vermarktet', 'vermarktete', 'hat vermarktet'], 'C1', 'продвигать на рынке', 'to market',
      ex('Regionale Produkte lassen sich gut [[vermarkten]].', 'Местные продукты легко продвигать.', 'Regional products are easy to market.')),
    V('w5-anpreisen', 'anpreisen', ['preist an', 'pries an', 'hat angepriesen'], 'C1', 'расхваливать', 'to tout',
      ex('Das Mittel wird als Wunder [[angepriesen]].', 'Средство расхваливают как чудо.', 'The product is touted as a miracle.')),
    W('w5-einpraegsam', 'adj', 'einprägsam', 'C1', 'запоминающийся', 'catchy',
      ex('Wir brauchen einen kurzen, [[einprägsamen]] Slogan.', 'Нам нужен короткий запоминающийся слоган.', 'We need a short, catchy slogan.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_hr', items: [
    N('w5-eignung', 'die', 'Eignung', 'die Eignungen', 'C1', 'пригодность', 'suitability',
      ex('Der Test prüft die [[Eignung]] für den Beruf.', 'Тест проверяет пригодность к профессии.', 'The test checks suitability for the profession.')),
    N('w5-betriebsklima', 'das', 'Betriebsklima', '', 'C1', 'атмосфера в коллективе', 'working atmosphere',
      ex('Ein gutes [[Betriebsklima]] ist mir wichtiger als Geld.', 'Хорошая атмосфера для меня важнее денег.', 'A good working atmosphere matters more to me than money.')),
    V('w5-abwerben', 'abwerben', ['wirbt ab', 'warb ab', 'hat abgeworben'], 'C1', 'переманивать', 'to poach',
      ex('Die Konkurrenz hat zwei Entwickler [[abgeworben]].', 'Конкуренты переманили двух разработчиков.', 'Our competitor poached two developers.')),
    V('w5-freistellen', 'freistellen', ['stellt frei', 'stellte frei', 'hat freigestellt'], 'C1', 'освободить от работы; оставить на усмотрение', 'to release from duties',
      ex('Nach der Kündigung wurde er sofort [[freigestellt]].', 'После уведомления об увольнении его сразу освободили от работы.', 'He was immediately released from his duties after being given notice.')),
    W('w5-unbefristet', 'adj', 'unbefristet', 'C1', 'бессрочный', 'permanent (job)',
      ex('Nach zwei Jahren bekam sie einen [[unbefristeten]] Vertrag.', 'Через два года она получила бессрочный договор.', 'After two years she got a permanent contract.'))
  ]});

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    N('w5-eingriff', 'der', 'Eingriff', 'die Eingriffe', 'C1', 'операция, вмешательство', 'procedure, operation',
      ex('Es ist nur ein kleiner [[Eingriff]].', 'Это лишь небольшая операция.', 'It’s only a minor procedure.')),
    N('w5-frueherkennung', 'die', 'Früherkennung', '', 'C1', 'раннее выявление', 'early detection',
      ex('[[Früherkennung]] rettet Leben.', 'Раннее выявление спасает жизни.', 'Early detection saves lives.')),
    N('w5-linderung', 'die', 'Linderung', '', 'C1', 'облегчение', 'relief',
      ex('Die Salbe verschafft schnelle [[Linderung]].', 'Мазь приносит быстрое облегчение.', 'The ointment provides quick relief.')),
    V('w5-verabreichen', 'verabreichen', ['verabreicht', 'verabreichte', 'hat verabreicht'], 'C1', 'давать, вводить (лекарство)', 'to administer',
      ex('Das Mittel wird alle vier Stunden [[verabreicht]].', 'Препарат дают каждые четыре часа.', 'The drug is administered every four hours.')),
    V('w5-genesen', 'genesen', ['genest', 'genas', 'ist genesen'], 'C1', 'выздоравливать', 'to recuperate',
      ex('Er ist vollständig [[genesen]].', 'Он полностью выздоровел.', 'He has fully recuperated.')),
    W('w5-boesartig', 'adj', 'bösartig', 'C1', 'злокачественный', 'malignant',
      ex('Zum Glück war der Tumor nicht [[bösartig]].', 'К счастью, опухоль оказалась не злокачественной.', 'Fortunately the tumour was not malignant.')),
    W('w5-gutartig', 'adj', 'gutartig', 'C1', 'доброкачественный', 'benign',
      ex('Die Veränderung ist [[gutartig]].', 'Это изменение доброкачественное.', 'The change is benign.'))
  ]});

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    N('w5-verschleiss', 'der', 'Verschleiß', '', 'C1', 'износ', 'wear and tear',
      ex('Normaler [[Verschleiß]] ist von der Garantie ausgenommen.', 'Обычный износ не покрывается гарантией.', 'Normal wear and tear is not covered by the warranty.')),
    N('w5-rueckstand', 'der', 'Rückstand', 'die Rückstände', 'C1', 'отставание, задолженность', 'backlog',
      ex('Wir müssen den [[Rückstand]] bis Freitag aufholen.', 'Нам нужно наверстать отставание до пятницы.', 'We have to clear the backlog by Friday.')),
    N('w5-beschaffung', 'die', 'Beschaffung', '', 'C1', 'закупка, снабжение', 'procurement',
      ex('Die [[Beschaffung]] der Ersatzteile dauert Wochen.', 'Закупка запчастей занимает недели.', 'The procurement of spare parts takes weeks.')),
    N('w5-transportmittel', 'das', 'Transportmittel', 'die Transportmittel', 'C1', 'транспортное средство', 'means of transport',
      ex('Die Bahn ist das sauberste [[Transportmittel]].', 'Поезд — самый чистый вид транспорта.', 'The train is the cleanest means of transport.')),
    V('w5-verladen', 'verladen', ['verlädt', 'verlud', 'hat verladen'], 'C1', 'грузить', 'to load',
      ex('Die Container werden nachts [[verladen]].', 'Контейнеры грузят ночью.', 'The containers are loaded at night.')),
    W('w5-sperrig', 'adj', 'sperrig', 'C1', 'громоздкий', 'bulky',
      ex('Für [[sperrige]] Güter gilt ein Zuschlag.', 'За громоздкие грузы берут надбавку.', 'There is a surcharge for bulky goods.'))
  ]});

  GT.register({ tab: 'it', topic: 'ops_trades', items: [
    N('w5-schweissnaht', 'die', 'Schweißnaht', 'die Schweißnähte', 'B2', 'сварной шов', 'weld',
      ex('Die [[Schweißnaht]] muss noch geprüft werden.', 'Сварной шов ещё нужно проверить.', 'The weld still has to be inspected.')),
    N('w5-rohbau', 'der', 'Rohbau', 'die Rohbauten', 'B2', 'коробка здания', 'shell (of a building)',
      ex('Der [[Rohbau]] steht seit März.', 'Коробка здания стоит с марта.', 'The shell of the building has been up since March.')),
    N('w5-daemmung', 'die', 'Dämmung', 'die Dämmungen', 'B2', 'изоляция, утепление', 'insulation',
      ex('Eine gute [[Dämmung]] senkt die Heizkosten.', 'Хорошее утепление снижает расходы на отопление.', 'Good insulation cuts heating costs.')),
    N('w5-geruest', 'das', 'Gerüst', 'die Gerüste', 'B2', 'строительные леса', 'scaffolding',
      ex('Das [[Gerüst]] wird morgen abgebaut.', 'Леса завтра разберут.', 'The scaffolding is coming down tomorrow.')),
    V('w5-nachruesten', 'nachrüsten', ['rüstet nach', 'rüstete nach', 'hat nachgerüstet'], 'B2', 'дооснащать', 'to retrofit, upgrade',
      ex('Alte Heizungen müssen [[nachgerüstet]] werden.', 'Старые системы отопления нужно дооснастить.', 'Old heating systems have to be retrofitted.')),
    V('w5-abdichten', 'abdichten', ['dichtet ab', 'dichtete ab', 'hat abgedichtet'], 'B2', 'герметизировать', 'to seal',
      ex('Das Fenster ist schlecht [[abgedichtet]].', 'Окно плохо загерметизировано.', 'The window is badly sealed.')),
    W('w5-massgeschneidert', 'adj', 'maßgeschneidert', 'B2', 'сделанный на заказ, индивидуальный', 'tailor-made',
      ex('Wir bieten [[maßgeschneiderte]] Lösungen.', 'Мы предлагаем индивидуальные решения.', 'We offer tailor-made solutions.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_offices', items: [
    N('w5-huerde', 'die', 'Hürde', 'die Hürden', 'C1', 'барьер, препятствие', 'hurdle',
      ex('Die bürokratischen [[Hürden]] sind hoch.', 'Бюрократические барьеры высоки.', 'The bureaucratic hurdles are high.')),
    N('w5-auflage', 'die', 'Auflage', 'die Auflagen', 'C1', 'условие, предписание; тираж', 'condition, requirement; edition',
      ex('Die Genehmigung ist mit strengen [[Auflagen]] verbunden.', 'Разрешение выдано со строгими условиями.', 'The permit comes with strict conditions.')),
    N('w5-amtsweg', 'der', 'Amtsweg', '', 'C1', 'официальный путь', 'official channels',
      ex('Das muss über den [[Amtsweg]] laufen.', 'Это нужно решать официальным путём.', 'This has to go through official channels.')),
    V('w5-stattgeben', 'stattgeben', ['gibt statt', 'gab statt', 'hat stattgegeben'], 'C1', 'удовлетворить (жалобу, заявление)', 'to grant, uphold',
      ex('Dem Widerspruch wurde [[stattgegeben]].', 'Возражение удовлетворили.', 'The objection was upheld.'), ['stattgeben + Dat.', 'stattgeben + dative.']),
    V('w5-erlassen', 'erlassen', ['erlässt', 'erließ', 'hat erlassen'], 'C1', 'издавать (указ); освобождать (от платы)', 'to issue, enact; waive',
      ex('Die Behörde hat eine neue Verordnung [[erlassen]].', 'Ведомство издало новое постановление.', 'The authority has issued a new regulation.')),
    W('w5-unzulaessig', 'adj', 'unzulässig', 'C1', 'недопустимый', 'inadmissible',
      ex('Der Antrag ist aus formalen Gründen [[unzulässig]].', 'Заявление недопустимо по формальным причинам.', 'The application is inadmissible on formal grounds.')),
    W('w5-rueckwirkend', 'adj', 'rückwirkend', 'C1', 'имеющий обратную силу', 'retroactive',
      ex('Das Kindergeld wird [[rückwirkend]] gezahlt.', 'Детское пособие выплачивают задним числом.', 'Child benefit is paid on a retroactive basis.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_tax', items: [
    N('w5-abgaben', 'die', 'Abgaben', '', 'C1', 'сборы, отчисления', 'levies, duties',
      ex('Steuern und [[Abgaben]] steigen weiter.', 'Налоги и сборы продолжают расти.', 'Taxes and levies continue to rise.')),
    N('w5-steuerhinterziehung', 'die', 'Steuerhinterziehung', '', 'C1', 'уклонение от налогов', 'tax evasion',
      ex('[[Steuerhinterziehung]] ist kein Kavaliersdelikt.', 'Уклонение от налогов — это не шалость.', 'Tax evasion is no trivial offence.')),
    V('w5-geltend-machen', 'geltend machen', ['macht geltend', 'machte geltend', 'hat geltend gemacht'], 'C1', 'заявлять (право), предъявлять к вычету', 'to claim',
      ex('Das Arbeitszimmer können Sie [[geltend machen]].', 'Рабочий кабинет можно предъявить к вычету.', 'You can claim your home office against tax.')),
    V('w5-sich-belaufen', 'sich belaufen', ['beläuft sich', 'belief sich', 'hat sich belaufen'], 'C1', 'составлять (сумму)', 'to amount to',
      ex('Die Nachzahlung [[beläuft]] [[sich]] auf 340 Euro.', 'Доплата составляет 340 евро.', 'The additional payment amounts to 340 euros.'), ['sich belaufen auf + Akk.', 'sich belaufen auf + accusative.']),
    W('w5-absetzbar', 'adj', 'absetzbar', 'C1', 'подлежащий вычету', 'tax-deductible',
      ex('Spenden sind steuerlich [[absetzbar]].', 'Пожертвования можно вычесть из налогооблагаемого дохода.', 'Donations are tax-deductible.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_contracts', items: [
    N('w5-kleingedruckte', 'das', 'Kleingedruckte', '', 'C1', 'мелкий шрифт', 'small print',
      ex('Lesen Sie immer das [[Kleingedruckte]].', 'Всегда читайте то, что мелким шрифтом.', 'Always read the small print.'), ['Склоняется как прилагательное: im Kleingedruckten.', 'Declined like an adjective: im Kleingedruckten.']),
    N('w5-sittenwidrigkeit', 'die', 'Sittenwidrigkeit', '', 'C1', 'противоречие добрым нравам', 'violation of public policy (§ 138 BGB)',
      ex('Der Vertrag ist wegen [[Sittenwidrigkeit]] nichtig.', 'Договор ничтожен как противоречащий добрым нравам.', 'The contract is void because it is contrary to public policy.')),
    V('w5-vereinbaren', 'vereinbaren', ['vereinbart', 'vereinbarte', 'hat vereinbart'], 'C1', 'договариваться', 'to agree on, arrange',
      ex('Die Parteien haben Stillschweigen [[vereinbart]].', 'Стороны договорились о неразглашении.', 'The parties agreed on confidentiality.')),
    V('w5-erloeschen', 'erlöschen', ['erlischt', 'erlosch', 'ist erloschen'], 'C1', 'прекращаться, утрачивать силу; гаснуть', 'to expire, lapse; go out',
      ex('Der Anspruch [[erlischt]] nach drei Jahren.', 'Право требования прекращается через три года.', 'The claim lapses after three years.')),
    W('w5-nichtig', 'adj', 'nichtig', 'C1', 'ничтожный (юр.)', 'null and void',
      ex('Mündliche Absprachen sind hier [[nichtig]].', 'Устные договорённости здесь ничтожны.', 'Verbal agreements are null and void here.')),
    W('w5-bindend', 'adj', 'bindend', 'C1', 'обязательный к исполнению', 'binding',
      ex('Das Angebot ist bis Freitag [[bindend]].', 'Предложение имеет силу до пятницы.', 'The offer is binding until Friday.')),
    W('w5-einvernehmlich', 'adj', 'einvernehmlich', 'C1', 'по обоюдному согласию', 'amicable',
      ex('Sie fanden eine [[einvernehmliche]] Lösung.', 'Они нашли решение по обоюдному согласию.', 'They reached an amicable solution.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_criminal', items: [
    N('w5-indiz', 'das', 'Indiz', 'die Indizien', 'C1', 'улика, косвенное доказательство', 'circumstantial evidence; sign',
      ex('Es gibt nur [[Indizien]], aber keine Beweise.', 'Есть только косвенные улики, но не доказательства.', 'There is only circumstantial evidence, no proof.')),
    N('w5-tathergang', 'der', 'Tathergang', 'die Tathergänge', 'C1', 'ход преступления', 'sequence of events (of a crime)',
      ex('Der genaue [[Tathergang]] ist unklar.', 'Точный ход событий неясен.', 'The exact sequence of events is unclear.')),
    N('w5-notwehr', 'die', 'Notwehr', '', 'C1', 'самооборона', 'self-defence',
      ex('Das Gericht erkannte auf [[Notwehr]].', 'Суд признал это самообороной.', 'The court ruled that it was self-defence.')),
    V('w5-vernehmen', 'vernehmen', ['vernimmt', 'vernahm', 'hat vernommen'], 'C1', 'допрашивать', 'to question, interrogate',
      ex('Die Polizei [[vernahm]] drei Zeugen.', 'Полиция допросила трёх свидетелей.', 'The police questioned three witnesses.')),
    V('w5-begnadigen', 'begnadigen', ['begnadigt', 'begnadigte', 'hat begnadigt'], 'C1', 'помиловать', 'to pardon',
      ex('Der Präsident hat den Häftling [[begnadigt]].', 'Президент помиловал заключённого.', 'The president pardoned the prisoner.')),
    W('w5-vorsaetzlich', 'adj', 'vorsätzlich', 'C1', 'умышленный', 'wilful',
      ex('Das war [[vorsätzliche]] Körperverletzung.', 'Это было умышленное причинение вреда здоровью.', 'That was wilful bodily harm.'))
  ]});

  GT.register({ tab: 'it', topic: 'ai_data', items: [
    N('w5-gewichtung', 'die', 'Gewichtung', 'die Gewichtungen', 'C1', 'распределение весов', 'weighting',
      ex('Die [[Gewichtung]] der Faktoren ist entscheidend.', 'Решающее значение имеют веса факторов.', 'The weighting of the factors is crucial.')),
    N('w5-streuung', 'die', 'Streuung', 'die Streuungen', 'C1', 'разброс', 'spread, dispersion',
      ex('Die [[Streuung]] der Werte ist groß.', 'Разброс значений большой.', 'The spread of the values is wide.')),
    V('w5-abgleichen', 'abgleichen', ['gleicht ab', 'glich ab', 'hat abgeglichen'], 'C1', 'сверять', 'to cross-check',
      ex('Bitte [[gleichen]] Sie beide Listen [[ab]].', 'Сверьте, пожалуйста, оба списка.', 'Please cross-check the two lists.')),
    W('w5-aussagekraeftig', 'adj', 'aussagekräftig', 'C1', 'показательный, информативный', 'meaningful, informative',
      ex('Die Stichprobe ist zu klein, um [[aussagekräftig]] zu sein.', 'Выборка слишком мала, чтобы быть показательной.', 'The sample is too small to be meaningful.'))
  ]});

  GT.register({ tab: 'it', topic: 'design', items: [
    N('w5-anmutung', 'die', 'Anmutung', 'die Anmutungen', 'C1', 'общее впечатление, внешний вид', 'look and feel',
      ex('Das Papier hat eine edle [[Anmutung]].', 'Бумага производит благородное впечатление.', 'The paper has a refined look and feel.')),
    N('w5-blickfuehrung', 'die', 'Blickführung', '', 'C1', 'направление взгляда', 'visual flow, visual guidance',
      ex('Die [[Blickführung]] lenkt die Nutzer zum Button.', 'Композиция направляет взгляд пользователя к кнопке.', 'The visual flow guides users to the button.')),
    W('w5-schlicht', 'adj', 'schlicht', 'C1', 'простой, сдержанный', 'understated',
      ex('Ein [[schlichtes]] Logo bleibt länger modern.', 'Сдержанный логотип дольше остаётся современным.', 'An understated logo stays modern for longer.'))
  ]});

  /* existing cards that also belong here (same id, same progress) */
  [
    ['pro-office-abstimmen', 'it', 'workcomm'],
    ['it-sec-protokollieren', 'it', 'workcomm'],
    ['pro-office-schnittstelle', 'it', 'workcomm'],
    ['pro-office-auslastung', 'it', 'svc_hotel'],
    ['b2-d23-nebensaison', 'it', 'svc_hotel'],
    ['telc26-entgegenkommen', 'it', 'svc_hotel'],
    ['b2-ges-unvertraeglichkeit', 'it', 'svc_gastro'],
    ['b2-wirtschaft-reklamieren', 'it', 'svc_retail'],
    ['b2-m3-ruecklage', 'it', 'fin_accounting'],
    ['b2-beruf-quereinsteiger', 'it', 'fin_hr'],
    ['b2-beruf-einarbeitung', 'it', 'fin_hr'],
    ['b2-m3-belegschaft', 'it', 'fin_hr'],
    ['b1-health-ueberweisung', 'it', 'med_clinical'],
    ['b2-ges-nebenwirkung', 'it', 'med_clinical'],
    ['b2-arbeitswelt-auslagern', 'it', 'ops_logistics'],
    ['r-legen-verlegen', 'it', 'ops_trades'],
    ['b2-wirtschaft-rueckerstattung', 'it', 'bureau_tax'],
    ['r-legen-beleg', 'it', 'bureau_tax'],
    ['b2-recht-haften', 'it', 'legal_contracts'],
    ['b1-g2-strafe', 'it', 'legal_criminal'],
    ['b1-g2-verurteilen', 'it', 'legal_criminal'],
    ['b2-medien-verzerrung', 'it', 'ai_data'],
    ['it-sec-auswerten', 'it', 'ai_data'],
    ['r2-werfen-entwurf', 'it', 'design'],
    ['r3-laden-ueberladen', 'it', 'design'],
    ['r4-heben-abheben', 'it', 'design']
  ].forEach(function (m) { if (P.byId[m[0]]) GT.addMember(m[0], m[1], m[2]); });
})();
