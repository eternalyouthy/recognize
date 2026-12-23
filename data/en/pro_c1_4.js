/* English professional vocabulary, part four: every topic brought up to about 45 cards. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(o, level, ru, de, e, note) {
    o.level = level; o.ru = ru; o.de = de; o.examples = [e];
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

  GT.register({ tab: 'it', topic: 'design', items: [
    N('en:w8:layout', 'layout', 'layouts', 'B2', 'макет, расположение элементов', 'das Layout, die Anordnung',
      ex('The [[layout]] falls apart on small screens.', 'На маленьких экранах вёрстка разваливается.', 'Auf kleinen Bildschirmen zerfällt das Layout.')),
    N('en:w8:alignment', 'alignment', '', 'B2', 'выравнивание', 'die Ausrichtung',
      ex('Check the [[alignment]] of the text boxes.', 'Проверь выравнивание текстовых блоков.', 'Prüf die Ausrichtung der Textfelder.')),
    N('en:w8:drop-down-menu', 'drop-down menu', 'drop-down menus', 'B2', 'выпадающее меню', 'das Dropdown-Menü',
      ex('Choose your country from the [[drop-down menu]].', 'Выберите страну в выпадающем меню.', 'Wählen Sie Ihr Land aus dem Dropdown-Menü.')),
    N('en:w8:style-guide', 'style guide', 'style guides', 'B2', 'руководство по стилю', 'der Styleguide, die Gestaltungsrichtlinien',
      ex('According to the [[style guide]], headings are never underlined.', 'По руководству стиля заголовки никогда не подчёркивают.', 'Laut Styleguide werden Überschriften nie unterstrichen.')),
    N('en:w8:stock-photo', 'stock photo', 'stock photos', 'B2', 'стоковое фото', 'das Stockfoto',
      ex('Everyone can tell it’s a [[stock photo]].', 'Любому видно, что это стоковое фото.', 'Jeder sieht, dass das ein Stockfoto ist.')),
    W('en:w8:clunky', 'adj', 'clunky', 'B2', 'громоздкий, неудобный', 'klobig, umständlich',
      ex('The old booking form was slow and [[clunky]].', 'Старая форма бронирования была медленной и неудобной.', 'Das alte Buchungsformular war langsam und umständlich.')),
    N('en:w8:placeholder-text', 'placeholder text', '', 'B2', 'текст-заглушка', 'der Platzhaltertext',
      ex('Someone published the page with the [[placeholder text]] still in it.', 'Кто-то опубликовал страницу прямо с текстом-заглушкой.', 'Jemand hat die Seite mitsamt Platzhaltertext veröffentlicht.')),
    N('en:w8:thumbnail', 'thumbnail', 'thumbnails', 'B2', 'миниатюра, превью', 'das Vorschaubild',
      ex('Click on the [[thumbnail]] to see the full picture.', 'Нажмите на миниатюру, чтобы увидеть всю картинку.', 'Klicken Sie auf das Vorschaubild, um das ganze Bild zu sehen.')),
    V('en:w8:retouch', 'retouch', ['retouches', 'retouched', 'retouched'], 'B2', 'ретушировать', 'retuschieren',
      ex('The photo has clearly been [[retouched]].', 'Фото явно ретушировали.', 'Das Foto wurde eindeutig retuschiert.'))
  ]});

  GT.register({ tab: 'it', topic: 'ai_data', items: [
    N('en:w8:database', 'database', 'databases', 'B2', 'база данных', 'die Datenbank',
      ex('The [[database]] is backed up every night.', 'Резервную копию базы данных делают каждую ночь.', 'Die Datenbank wird jede Nacht gesichert.')),
    N('en:w8:column', 'column', 'columns', 'B2', 'столбец', 'die Spalte',
      ex('Sort the table by the second [[column]].', 'Отсортируй таблицу по второму столбцу.', 'Sortier die Tabelle nach der zweiten Spalte.')),
    N('en:w8:row', 'row', 'rows', 'B2', 'строка', 'die Zeile',
      ex('Each [[row]] stands for one customer.', 'Каждая строка — это один клиент.', 'Jede Zeile steht für einen Kunden.')),
    N('en:w8:median', 'median', 'medians', 'B2', 'медиана', 'der Median',
      ex('One millionaire changes the average, but not the [[median]].', 'Один миллионер меняет среднее, но не медиану.', 'Ein einzelner Millionär verändert den Durchschnitt, aber nicht den Median.')),
    N('en:w8:machine-learning', 'machine learning', '', 'B2', 'машинное обучение', 'das maschinelle Lernen',
      ex('We use [[machine learning]] to spot fake reviews.', 'Мы находим поддельные отзывы с помощью машинного обучения.', 'Mit maschinellem Lernen erkennen wir gefälschte Bewertungen.')),
    N('en:w8:raw-data', 'raw data', '', 'B2', 'сырые данные', 'die Rohdaten',
      ex('Can I see the [[raw data]] as well?', 'Можно посмотреть и сырые данные?', 'Kann ich auch die Rohdaten sehen?')),
    N('en:w8:spike', 'spike', 'spikes', 'B2', 'резкий скачок, пик', 'der sprunghafte Anstieg, die Spitze',
      ex('There was a [[spike]] in traffic at noon.', 'В полдень был резкий скачок трафика.', 'Mittags gab es einen sprunghaften Anstieg der Zugriffe.')),
    N('en:w8:duplicate', 'duplicate', 'duplicates', 'B2', 'дубликат', 'das Duplikat',
      ex('Remove the [[duplicates]] before you count.', 'Перед подсчётом удали дубликаты.', 'Entfern vor dem Zählen die Duplikate.')),
    N('en:w8:chatbot', 'chatbot', 'chatbots', 'B2', 'чат-бот', 'der Chatbot',
      ex('The [[chatbot]] couldn’t answer, so I asked for a human.', 'Чат-бот не смог ответить, и я попросил живого человека.', 'Der Chatbot wusste keine Antwort, also habe ich einen Menschen verlangt.')),
    N('en:w8:scatter-plot', 'scatter plot', 'scatter plots', 'B2', 'точечная диаграмма', 'das Streudiagramm',
      ex('Each dot on the [[scatter plot]] is one school.', 'Каждая точка на диаграмме — это одна школа.', 'Jeder Punkt im Streudiagramm steht für eine Schule.'))
  ]});

  GT.register({ tab: 'it', topic: 'product', items: [
    N('en:w8:iteration', 'iteration', 'iterations', 'B2', 'итерация, очередная версия', 'die Iteration, der Durchlauf',
      ex('The third [[iteration]] finally felt right.', 'Третья версия наконец получилась удачной.', 'Die dritte Iteration fühlte sich endlich richtig an.')),
    N('en:w8:time-to-market', 'time to market', '', 'B2', 'время вывода на рынок', 'die Zeit bis zur Markteinführung',
      ex('Small teams have a shorter [[time to market]].', 'Небольшие команды быстрее выводят продукт на рынок.', 'Kleine Teams bringen Produkte schneller auf den Markt.')),
    N('en:w8:nice-to-have', 'nice-to-have', 'nice-to-haves', 'B2', 'необязательная, но приятная функция', 'das Nice-to-have, das Extra',
      ex('Dark mode is a [[nice-to-have]], not a priority.', 'Тёмная тема — приятное дополнение, а не приоритет.', 'Der Dunkelmodus ist ein nettes Extra, keine Priorität.')),
    N('en:w8:teething-problems', 'teething problems', 'teething problems', 'B2', 'проблемы начального этапа', 'die Kinderkrankheiten, die Anlaufschwierigkeiten',
      ex('Apart from a few [[teething problems]], the launch went well.', 'Если не считать мелких неполадок на старте, запуск прошёл хорошо.', 'Von ein paar Kinderkrankheiten abgesehen, lief der Start gut.'), ['Обычно во множественном числе.', 'Meist im Plural.'])
  ]});

  GT.register({ tab: 'it', topic: 'clients', items: [
    N('en:w8:repeat-business', 'repeat business', '', 'B2', 'повторные заказы', 'die Folgeaufträge',
      ex('Most of my income comes from [[repeat business]].', 'Большую часть дохода мне приносят повторные заказы.', 'Den Großteil meines Einkommens verdanke ich Folgeaufträgen.')),
    N('en:w8:ballpark-figure', 'ballpark figure', 'ballpark figures', 'B2', 'приблизительная цифра (разг.)', 'die grobe Schätzung, die Hausnummer (ugs.)',
      ex('Can you give me a [[ballpark figure]]?', 'Можете назвать примерную цифру?', 'Können Sie mir eine ungefähre Hausnummer nennen?')),
    N('en:w8:kill-fee', 'kill fee', 'kill fees', 'B2', 'компенсация за отменённый заказ', 'das Ausfallhonorar',
      ex('The magazine dropped the article but paid a [[kill fee]].', 'Журнал снял статью, но выплатил компенсацию.', 'Die Zeitschrift strich den Artikel, zahlte aber ein Ausfallhonorar.')),
    W('en:w8:out-of-pocket', 'adj', 'out of pocket', 'B2', 'в убытке, потративший свои деньги', 'auf den Kosten sitzen geblieben, im Minus',
      ex('The client cancelled and I was left £200 [[out of pocket]].', 'Клиент всё отменил, и я остался в минусе на 200 фунтов.', 'Der Kunde sagte ab, und ich blieb auf 200 Pfund Kosten sitzen.'))
  ]});

  GT.register({ tab: 'it', topic: 'presentations', items: [
    N('en:w8:closing-remarks', 'closing remarks', 'closing remarks', 'B2', 'заключительное слово', 'die Schlussworte',
      ex('I’ll keep my [[closing remarks]] short.', 'Моё заключительное слово будет коротким.', 'Meine Schlussworte halte ich kurz.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w8:flip-chart', 'flip chart', 'flip charts', 'B2', 'флипчарт', 'das Flipchart',
      ex('Someone has stolen the pens from the [[flip chart]].', 'Кто-то стащил маркеры от флипчарта.', 'Jemand hat die Stifte vom Flipchart geklaut.')),
    N('en:w8:lectern', 'lectern', 'lecterns', 'B2', 'кафедра, пюпитр', 'das Rednerpult',
      ex('He gripped the [[lectern]] with both hands.', 'Он вцепился в кафедру обеими руками.', 'Er umklammerte das Rednerpult mit beiden Händen.')),
    N('en:w8:running-order', 'running order', 'running orders', 'B2', 'порядок выступлений', 'der Programmablauf',
      ex('There’s been a change to the [[running order]].', 'Порядок выступлений изменился.', 'Am Programmablauf hat sich etwas geändert.')),
    W('en:w8:dumb-down', 'phrasal verb', 'dumb down', 'B2', 'чрезмерно упрощать (разг., неодобр.)', '(zu stark) vereinfachen, verflachen (ugs., abwertend)',
      ex('Explain it simply, but don’t [[dumb]] it [[down]].', 'Объясняй просто, но не примитивно.', 'Erklär es einfach, aber nicht zu platt.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_offices', items: [
    N('en:w8:registry-office', 'registry office', 'registry offices', 'B2', 'ЗАГС', 'das Standesamt',
      ex('They got married at the [[registry office]] on a Tuesday.', 'Они расписались в ЗАГСе во вторник.', 'Sie haben an einem Dienstag im Standesamt geheiratet.'), ['Официально — register office, в речи чаще registry office.', 'Offiziell: register office; im Alltag meist registry office.']),
    N('en:w8:passport-photo', 'passport photo', 'passport photos', 'B2', 'фото на паспорт', 'das Passfoto',
      ex('You’re not allowed to smile in a [[passport photo]].', 'На фото для паспорта нельзя улыбаться.', 'Auf einem Passfoto darf man nicht lächeln.')),
    W('en:w8:in-person', 'adv', 'in person', 'B2', 'лично', 'persönlich',
      ex('You have to collect the document [[in person]].', 'Документ нужно забрать лично.', 'Sie müssen das Dokument persönlich abholen.')),
    N('en:w8:parking-permit', 'parking permit', 'parking permits', 'B2', 'разрешение на парковку', 'der Parkausweis',
      ex('A resident’s [[parking permit]] costs ninety pounds a year.', 'Разрешение на парковку для жителей стоит девяносто фунтов в год.', 'Ein Anwohnerparkausweis kostet neunzig Pfund im Jahr.')),
    V('en:w8:jump-through-hoops', 'jump through hoops', ['jumps through hoops', 'jumped through hoops', 'jumped through hoops'], 'B2', 'проходить через бюрократические круги ада', 'einen Bürokratie-Marathon absolvieren',
      ex('I had to [[jump through hoops]] to get this visa.', 'Чтобы получить эту визу, мне пришлось обить все пороги.', 'Für dieses Visum musste ich einen wahren Bürokratie-Marathon hinter mich bringen.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_tax', items: [
    N('en:w8:tax-refund', 'tax refund', 'tax refunds', 'B2', 'возврат налога', 'die Steuererstattung',
      ex('I spent my [[tax refund]] on a new bike.', 'Возврат налога я потратил на новый велосипед.', 'Von der Steuererstattung habe ich mir ein neues Rad gekauft.')),
    N('en:w8:national-insurance', 'National Insurance', '', 'B2', 'система соцстрахования (Великобритания)', 'die britische Sozialversicherung',
      ex('My new employer asked for my [[National Insurance]] number.', 'Новый работодатель попросил мой номер социального страхования.', 'Mein neuer Arbeitgeber hat nach meiner britischen Sozialversicherungsnummer gefragt.')),
    N('en:w8:tax-year', 'tax year', 'tax years', 'B2', 'налоговый год', 'das Steuerjahr',
      ex('The British [[tax year]] starts on 6 April.', 'Британский налоговый год начинается 6 апреля.', 'Das britische Steuerjahr beginnt am 6. April.')),
    N('en:w8:unemployment-benefit', 'unemployment benefit', 'unemployment benefits', 'B2', 'пособие по безработице', 'das Arbeitslosengeld',
      ex('He lived on [[unemployment benefit]] for three months.', 'Три месяца он жил на пособие по безработице.', 'Drei Monate lang lebte er von Arbeitslosengeld.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_docs', items: [
    N('en:w8:paper-trail', 'paper trail', 'paper trails', 'B2', 'документальный след', 'die schriftlichen Belege, die lückenlose Dokumentation',
      ex('Do it by email so that there’s a [[paper trail]].', 'Сделай это по электронной почте, чтобы осталось письменное подтверждение.', 'Mach das per E-Mail, damit es schriftlich belegt ist.')),
    N('en:w8:ring-binder', 'ring binder', 'ring binders', 'B2', 'папка на кольцах', 'der Ringordner',
      ex('All the invoices are in the blue [[ring binder]].', 'Все счета лежат в синей папке на кольцах.', 'Alle Rechnungen sind im blauen Ringordner.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_contracts', items: [
    N('en:w8:clause', 'clause', 'clauses', 'B2', 'пункт договора, оговорка', 'die Klausel',
      ex('Read [[clause]] nine before you sign.', 'Прочитай пункт девять, прежде чем подписывать.', 'Lies Klausel neun, bevor du unterschreibst.')),
    N('en:w8:verbal-agreement', 'verbal agreement', 'verbal agreements', 'B2', 'устная договорённость', 'die mündliche Vereinbarung',
      ex('A [[verbal agreement]] is hard to prove in court.', 'Устную договорённость трудно доказать в суде.', 'Eine mündliche Vereinbarung ist vor Gericht schwer zu beweisen.')),
    N('en:w8:third-party', 'third party', 'third parties', 'B2', 'третья сторона', 'der Dritte',
      ex('We never share your data with [[third parties]].', 'Мы никогда не передаём ваши данные третьим лицам.', 'Wir geben Ihre Daten niemals an Dritte weiter.')),
    N('en:w8:expiry-date', 'expiry date', 'expiry dates', 'B2', 'дата окончания срока', 'das Ablaufdatum',
      ex('The contract has no [[expiry date]].', 'У договора нет даты окончания.', 'Der Vertrag hat kein Ablaufdatum.')),
    W('en:w8:enforceable', 'adj', 'enforceable', 'B2', 'имеющий юридическую силу, исполнимый', 'durchsetzbar',
      ex('A contract signed under threat isn’t [[enforceable]].', 'Договор, подписанный под угрозой, не имеет юридической силы.', 'Ein unter Drohung unterschriebener Vertrag ist nicht durchsetzbar.')),
    N('en:w8:subcontractor', 'subcontractor', 'subcontractors', 'B2', 'субподрядчик', 'der Subunternehmer',
      ex('The builder blamed a [[subcontractor]] for the delay.', 'Строитель свалил вину за задержку на субподрядчика.', 'Der Bauunternehmer schob die Verzögerung auf einen Subunternehmer.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_ip', items: [
    N('en:w8:ghostwriter', 'ghostwriter', 'ghostwriters', 'B2', 'гострайтер, автор «за другого»', 'der Ghostwriter',
      ex('His autobiography was written by a [[ghostwriter]].', 'Его автобиографию написал гострайтер.', 'Seine Autobiografie hat ein Ghostwriter geschrieben.')),
    W('en:w8:unlicensed', 'adj', 'unlicensed', 'B2', 'нелицензионный; без лицензии', 'nicht lizenziert',
      ex('The office was full of [[unlicensed]] software.', 'В офисе было полно нелицензионных программ.', 'Im Büro gab es jede Menge nicht lizenzierte Software.')),
    N('en:w8:copyright-notice', 'copyright notice', 'copyright notices', 'B2', 'уведомление об авторских правах', 'der Copyright-Vermerk',
      ex('There’s a [[copyright notice]] at the bottom of the page.', 'Внизу страницы стоит уведомление об авторских правах.', 'Unten auf der Seite steht ein Copyright-Vermerk.')),
    N('en:w8:copycat', 'copycat', 'copycats', 'B2', 'подражатель (разг.)', 'der Nachahmer (ugs.)',
      ex('Within weeks [[copycats]] were selling the same lamp.', 'Через несколько недель подражатели продавали такую же лампу.', 'Wenige Wochen später verkauften Nachahmer die gleiche Lampe.')),
    N('en:w8:patent-attorney', 'patent attorney', 'patent attorneys', 'B2', 'патентный поверенный', 'der Patentanwalt',
      ex('A good [[patent attorney]] is worth every penny.', 'Хороший патентный поверенный стоит каждого пенни.', 'Ein guter Patentanwalt ist jeden Cent wert.')),
    N('en:w8:reverse-engineering', 'reverse engineering', '', 'B2', 'обратная разработка', 'das Reverse Engineering, die Nachkonstruktion',
      ex('The contract forbids [[reverse engineering]].', 'Договор запрещает обратную разработку.', 'Der Vertrag verbietet Reverse Engineering.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_criminal', items: [
    N('en:w8:court-order', 'court order', 'court orders', 'B2', 'постановление суда', 'der Gerichtsbeschluss',
      ex('The website was blocked by [[court order]].', 'Сайт заблокировали по постановлению суда.', 'Die Website wurde per Gerichtsbeschluss gesperrt.')),
    N('en:w8:witness-box', 'witness box', 'witness boxes', 'B2', 'место для дачи показаний', 'der Zeugenstand',
      ex('She stayed calm in the [[witness box]].', 'Давая показания, она сохраняла спокойствие.', 'Im Zeugenstand blieb sie ruhig.')),
    N('en:w8:restraining-order', 'restraining order', 'restraining orders', 'B2', 'судебный запрет на приближение', 'das Kontakt- und Näherungsverbot',
      ex('He breached the [[restraining order]] twice.', 'Он дважды нарушил запрет на приближение.', 'Er verstieß zweimal gegen das Näherungsverbot.')),
    V('en:w8:adjourn', 'adjourn', ['adjourns', 'adjourned', 'adjourned'], 'B2', 'отложить, прервать (заседание)', 'vertagen',
      ex('The hearing was [[adjourned]] until Monday.', 'Слушание отложили до понедельника.', 'Die Verhandlung wurde auf Montag vertagt.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_labour', items: [
    N('en:w8:fixed-term-contract', 'fixed-term contract', 'fixed-term contracts', 'B2', 'срочный трудовой договор', 'der befristete Vertrag',
      ex('I’m on a [[fixed-term contract]] until December.', 'У меня срочный договор до декабря.', 'Ich habe einen befristeten Vertrag bis Dezember.')),
    N('en:w8:probationary-period', 'probationary period', 'probationary periods', 'B2', 'испытательный срок', 'die Probezeit',
      ex('During the [[probationary period]] the notice period is one week.', 'Во время испытательного срока предупреждают об увольнении за неделю.', 'In der Probezeit beträgt die Kündigungsfrist eine Woche.')),
    N('en:w8:holiday-pay', 'holiday pay', '', 'B2', 'отпускные', 'das Urlaubsentgelt, der bezahlte Urlaub',
      ex('Even temps are entitled to [[holiday pay]].', 'Отпускные положены даже временным работникам.', 'Auch Aushilfen haben Anspruch auf bezahlten Urlaub.')),
    N('en:w8:industrial-action', 'industrial action', '', 'B2', 'забастовочные акции', 'der Arbeitskampf',
      ex('Trains are cancelled because of [[industrial action]].', 'Поезда отменены из-за забастовки.', 'Wegen eines Arbeitskampfs fallen Züge aus.')),
    N('en:w8:voluntary-redundancy', 'voluntary redundancy', 'voluntary redundancies', 'B2', 'добровольное увольнение по сокращению с компенсацией', 'das freiwillige Ausscheiden gegen Abfindung',
      ex('He took [[voluntary redundancy]] at fifty-eight.', 'В пятьдесят восемь он добровольно ушёл по сокращению с компенсацией.', 'Mit achtundfünfzig ist er freiwillig gegen Abfindung ausgeschieden.')),
    N('en:w8:disciplinary-hearing', 'disciplinary hearing', 'disciplinary hearings', 'B2', 'дисциплинарное разбирательство', 'die Disziplinaranhörung',
      ex('You can bring a colleague to the [[disciplinary hearing]].', 'На дисциплинарное разбирательство можно прийти с коллегой.', 'Zur Disziplinaranhörung dürfen Sie eine Kollegin mitbringen.')),
    N('en:w8:bullying', 'bullying', '', 'B2', 'травля', 'das Mobbing',
      ex('The company has a clear policy on [[bullying]].', 'В компании есть чёткие правила на случай травли.', 'Die Firma hat klare Regeln gegen Mobbing.')),
    N('en:w8:casual-worker', 'casual worker', 'casual workers', 'B2', 'временный работник без постоянного договора', 'die Aushilfskraft',
      ex('At harvest time the farm hires dozens of [[casual workers]].', 'На время урожая ферма нанимает десятки временных работников.', 'Zur Erntezeit stellt der Hof Dutzende Aushilfskräfte ein.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_corporate', items: [
    N('en:w8:board-of-directors', 'board of directors', 'boards of directors', 'B2', 'совет директоров', 'der Vorstand, der Verwaltungsrat',
      ex('The [[board of directors]] meets four times a year.', 'Совет директоров собирается четыре раза в год.', 'Der Verwaltungsrat tagt viermal im Jahr.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_hotel', items: [
    N('en:w8:key-card', 'key card', 'key cards', 'B2', 'ключ-карта', 'die Schlüsselkarte',
      ex('My [[key card]] has stopped working again.', 'Моя ключ-карта опять не работает.', 'Meine Schlüsselkarte funktioniert schon wieder nicht.')),
    N('en:w8:sea-view', 'sea view', 'sea views', 'B2', 'вид на море', 'der Meerblick',
      ex('The [[sea view]] turned out to be a car park with a bit of blue.', 'Вид на море оказался парковкой с кусочком синевы.', 'Der Meerblick entpuppte sich als Parkplatz mit ein bisschen Blau.')),
    W('en:w8:en-suite', 'adj', 'en suite', 'B2', 'с собственной ванной комнатой', 'mit eigenem Bad',
      ex('All our rooms are [[en suite]].', 'Во всех наших номерах есть своя ванная.', 'Alle unsere Zimmer haben ein eigenes Bad.')),
    N('en:w8:lobby', 'lobby', 'lobbies', 'B2', 'холл, лобби', 'die Lobby, die Empfangshalle',
      ex('I’ll wait for you in the [[lobby]].', 'Подожду вас в холле.', 'Ich warte in der Lobby auf Sie.')),
    N('en:w8:hospitality', 'hospitality', '', 'B2', 'гостеприимство; гостиничный бизнес', 'die Gastfreundschaft; das Gastgewerbe',
      ex('She’s worked in [[hospitality]] all her life.', 'Она всю жизнь работает в гостиничном бизнесе.', 'Sie arbeitet schon ihr Leben lang im Gastgewerbe.')),
    N('en:w8:double-booking', 'double booking', 'double bookings', 'B2', 'двойное бронирование', 'die Doppelbuchung',
      ex('Because of a [[double booking]] we moved them to a suite.', 'Из-за двойного бронирования мы переселили их в люкс.', 'Wegen einer Doppelbuchung haben wir sie in eine Suite umquartiert.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    N('en:w8:head-chef', 'head chef', 'head chefs', 'B2', 'шеф-повар', 'der Küchenchef',
      ex('The [[head chef]] shouts, but he’s fair.', 'Шеф-повар кричит, но он справедливый.', 'Der Küchenchef brüllt, aber er ist fair.')),
    N('en:w8:cutlery', 'cutlery', '', 'B2', 'столовые приборы', 'das Besteck',
      ex('Could we have some more [[cutlery]], please?', 'Можно нам ещё приборы, пожалуйста?', 'Könnten wir bitte noch Besteck bekommen?')),
    N('en:w8:wine-list', 'wine list', 'wine lists', 'B2', 'винная карта', 'die Weinkarte',
      ex('The [[wine list]] is longer than the menu.', 'Винная карта длиннее меню.', 'Die Weinkarte ist länger als die Speisekarte.')),
    N('en:w8:last-orders', 'last orders', 'last orders', 'B2', 'последние заказы перед закрытием', 'die letzte Runde',
      ex('“[[Last orders]], please!” called the barman.', '«Последние заказы!» — крикнул бармен.', '„Letzte Runde!“, rief der Barkeeper.')),
    N('en:w8:high-chair', 'high chair', 'high chairs', 'B2', 'детский стульчик для кормления', 'der Hochstuhl',
      ex('Do you need a [[high chair]] for the little one?', 'Вам нужен детский стульчик для малыша?', 'Brauchen Sie einen Hochstuhl für die Kleine?')),
    V('en:w8:split-the-bill', 'split the bill', ['splits the bill', 'split the bill', 'split the bill'], 'B2', 'разделить счёт', 'sich die Rechnung teilen',
      ex('Shall we [[split the bill]]?', 'Разделим счёт?', 'Wollen wir uns die Rechnung teilen?')),
    N('en:w8:kitchen-porter', 'kitchen porter', 'kitchen porters', 'B2', 'кухонный рабочий', 'die Küchenhilfe, der Spüler',
      ex('He started out as a [[kitchen porter]] and now owns the place.', 'Он начинал кухонным рабочим, а теперь он хозяин заведения.', 'Er hat als Küchenhilfe angefangen, heute gehört ihm der Laden.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    N('en:w8:till', 'till', 'tills', 'B2', 'касса', 'die Kasse',
      ex('Please pay at the [[till]] by the exit.', 'Платите, пожалуйста, на кассе у выхода.', 'Bitte zahlen Sie an der Kasse am Ausgang.')),
    N('en:w8:self-checkout', 'self-checkout', 'self-checkouts', 'B2', 'касса самообслуживания', 'die Selbstbedienungskasse',
      ex('The [[self-checkout]] never recognises my avocado.', 'Касса самообслуживания никогда не распознаёт моё авокадо.', 'Die Selbstbedienungskasse erkennt meine Avocado nie.')),
    N('en:w8:shop-assistant', 'shop assistant', 'shop assistants', 'B2', 'продавец-консультант', 'der Verkäufer',
      ex('The [[shop assistant]] found me the last pair in my size.', 'Продавец нашёл мне последнюю пару моего размера.', 'Der Verkäufer hat mir das letzte Paar in meiner Größe herausgesucht.')),
    N('en:w8:gift-voucher', 'gift voucher', 'gift vouchers', 'B2', 'подарочный сертификат', 'der Geschenkgutschein',
      ex('The [[gift voucher]] is valid for three years.', 'Подарочный сертификат действует три года.', 'Der Geschenkgutschein ist drei Jahre gültig.')),
    N('en:w8:click-and-collect', 'click and collect', '', 'B2', 'онлайн-заказ с самовывозом', 'die Abholung im Laden (Click & Collect)',
      ex('With [[click and collect]] you don’t pay for delivery.', 'При самовывозе за доставку платить не нужно.', 'Bei Abholung im Laden zahlt man keinen Versand.')),
    N('en:w8:mystery-shopper', 'mystery shopper', 'mystery shoppers', 'B2', 'тайный покупатель', 'der Testkäufer',
      ex('The rude customer was in fact a [[mystery shopper]].', 'Грубый клиент на самом деле был тайным покупателем.', 'Der unhöfliche Kunde war in Wahrheit ein Testkäufer.')),
    W('en:w8:while-stocks-last', 'adv', 'while stocks last', 'B2', 'пока товар есть в наличии', 'solange der Vorrat reicht',
      ex('The offer is valid only [[while stocks last]].', 'Предложение действует, только пока товар есть в наличии.', 'Das Angebot gilt nur, solange der Vorrat reicht.')),
    N('en:w8:sell-by-date', 'sell-by date', 'sell-by dates', 'B2', 'срок реализации', 'das Haltbarkeitsdatum (letzter Verkaufstag)',
      ex('The yoghurt is two days past its [[sell-by date]].', 'Срок реализации йогурта истёк два дня назад.', 'Das Haltbarkeitsdatum des Joghurts ist seit zwei Tagen abgelaufen.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_accounting', items: [
    N('en:w8:bookkeeper', 'bookkeeper', 'bookkeepers', 'B2', 'бухгалтер (учётчик)', 'der Buchhalter',
      ex('Our [[bookkeeper]] comes in on Fridays.', 'Наш бухгалтер приходит по пятницам.', 'Unsere Buchhalterin kommt immer freitags.')),
    N('en:w8:net-profit', 'net profit', 'net profits', 'B2', 'чистая прибыль', 'der Reingewinn, der Nettogewinn',
      ex('[[Net profit]] fell despite higher sales.', 'Несмотря на рост продаж, чистая прибыль упала.', 'Trotz höherer Umsätze sank der Reingewinn.')),
    N('en:w8:fixed-costs', 'fixed costs', 'fixed costs', 'B2', 'постоянные расходы', 'die Fixkosten',
      ex('Rent and insurance are [[fixed costs]].', 'Аренда и страховка — это постоянные расходы.', 'Miete und Versicherung sind Fixkosten.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w8:bad-debt', 'bad debt', 'bad debts', 'B2', 'безнадёжный долг', 'die uneinbringliche Forderung',
      ex('We had to write off £8,000 in [[bad debts]].', 'Нам пришлось списать 8000 фунтов безнадёжных долгов.', 'Wir mussten uneinbringliche Forderungen von 8000 Pfund abschreiben.')),
    W('en:w8:in-the-black', 'adv', 'in the black', 'B2', 'в плюсе, с прибылью', 'in den schwarzen Zahlen',
      ex('For the first time in years the café is [[in the black]].', 'Впервые за многие годы кафе работает в плюс.', 'Zum ersten Mal seit Jahren schreibt das Café schwarze Zahlen.')),
    N('en:w8:standing-order', 'standing order', 'standing orders', 'B2', 'постоянное платёжное поручение', 'der Dauerauftrag',
      ex('I pay the rent by [[standing order]].', 'За квартиру я плачу постоянным поручением.', 'Die Miete zahle ich per Dauerauftrag.')),
    N('en:w8:due-date', 'due date', 'due dates', 'B2', 'срок оплаты', 'das Fälligkeitsdatum',
      ex('The [[due date]] is printed at the top of the invoice.', 'Срок оплаты указан вверху счёта.', 'Das Fälligkeitsdatum steht oben auf der Rechnung.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_marketing', items: [
    N('en:w8:slogan', 'slogan', 'slogans', 'B2', 'слоган', 'der Werbespruch, der Slogan',
      ex('Nobody could remember the new [[slogan]].', 'Новый слоган никто не мог запомнить.', 'Den neuen Slogan konnte sich niemand merken.')),
    N('en:w8:sponsorship', 'sponsorship', 'sponsorships', 'B2', 'спонсорство', 'das Sponsoring',
      ex('The festival depends on [[sponsorship]] from local firms.', 'Фестиваль держится на спонсорстве местных фирм.', 'Das Festival ist auf Sponsoring durch örtliche Firmen angewiesen.')),
    N('en:w8:publicity-stunt', 'publicity stunt', 'publicity stunts', 'B2', 'рекламный трюк', 'der Werbegag',
      ex('The “stolen” statue was just a [[publicity stunt]].', '«Кража» статуи была просто рекламным трюком.', 'Die „gestohlene“ Statue war nur ein Werbegag.')),
    N('en:w8:sales-pitch', 'sales pitch', 'sales pitches', 'B2', 'рекламная речь, презентация товара', 'das Verkaufsgespräch, die Verkaufsmasche',
      ex('His [[sales pitch]] lasted twenty minutes and I still didn’t buy.', 'Он расхваливал товар двадцать минут, но я так ничего и не купил.', 'Er pries seine Ware zwanzig Minuten lang an, und ich habe trotzdem nichts gekauft.'))
  ]});

  GT.register({ tab: 'it', topic: 'fin_hr', items: [
    N('en:w8:perk', 'perk', 'perks', 'B2', 'бонус, льгота для сотрудников', 'die Zusatzleistung, die Vergünstigung',
      ex('Free lunch is one of the [[perks]] of the job.', 'Бесплатный обед — один из бонусов этой работы.', 'Das kostenlose Mittagessen ist eine der Vergünstigungen in diesem Job.')),
    N('en:w8:job-advert', 'job advert', 'job adverts', 'B2', 'объявление о вакансии', 'die Stellenanzeige',
      ex('The [[job advert]] didn’t mention the salary.', 'В объявлении о вакансии не указали зарплату.', 'In der Stellenanzeige stand nichts über das Gehalt.')),
    N('en:w8:hiring-freeze', 'hiring freeze', 'hiring freezes', 'B2', 'заморозка найма', 'der Einstellungsstopp',
      ex('There’s a [[hiring freeze]] until the end of the year.', 'До конца года действует заморозка найма.', 'Bis Jahresende gilt ein Einstellungsstopp.'))
  ]});

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    N('en:w8:nurse', 'nurse', 'nurses', 'B1', 'медсестра, медбрат', 'die Pflegekraft',
      ex('The night [[nurse]] checks on him every hour.', 'Ночная медсестра заходит к нему каждый час.', 'Die Nachtschwester sieht jede Stunde nach ihm.')),
    N('en:w8:drip', 'drip', 'drips', 'B2', 'капельница', 'der Tropf, die Infusion',
      ex('She was on a [[drip]] for two days.', 'Она два дня лежала под капельницей.', 'Sie hing zwei Tage am Tropf.')),
    N('en:w8:operating-theatre', 'operating theatre', 'operating theatres', 'B2', 'операционная', 'der Operationssaal',
      ex('He was taken straight to the [[operating theatre]].', 'Его сразу отвезли в операционную.', 'Er wurde direkt in den Operationssaal gebracht.')),
    N('en:w8:consultant', 'consultant', 'consultants', 'B2', 'старший врач-специалист в больнице (брит.)', 'der Facharzt, der Oberarzt (brit.)',
      ex('The [[consultant]] will see you on Thursday.', 'Старший врач примет вас в четверг.', 'Der Facharzt hat am Donnerstag Zeit für Sie.')),
    V('en:w8:resuscitate', 'resuscitate', ['resuscitates', 'resuscitated', 'resuscitated'], 'B2', 'реанимировать', 'wiederbeleben',
      ex('The paramedics managed to [[resuscitate]] her.', 'Медикам скорой удалось её реанимировать.', 'Die Sanitäter konnten sie wiederbeleben.')),
    N('en:w8:intensive-care-unit', 'intensive care unit', 'intensive care units', 'B2', 'отделение интенсивной терапии, реанимация', 'die Intensivstation',
      ex('He spent a week in the [[intensive care unit]].', 'Он неделю провёл в реанимации.', 'Er lag eine Woche auf der Intensivstation.')),
    W('en:w8:on-call', 'adv', 'on call', 'B2', 'на дежурстве, на вызове', 'in Bereitschaft',
      ex('I’m [[on call]] this weekend, so I can’t drink.', 'В эти выходные я дежурю, поэтому пить не могу.', 'Ich habe dieses Wochenende Bereitschaft, also trinke ich nichts.')),
    N('en:w8:injection', 'injection', 'injections', 'B2', 'укол, инъекция', 'die Spritze',
      ex('The [[injection]] only stings for a second.', 'От укола больно всего секунду.', 'Die Spritze pikst nur eine Sekunde lang.')),
    N('en:w8:medical-history', 'medical history', 'medical histories', 'B2', 'анамнез, перенесённые болезни', 'die Krankengeschichte',
      ex('The doctor asked about my family’s [[medical history]].', 'Врач спросил, чем болели мои родственники.', 'Die Ärztin fragte nach Krankheiten in meiner Familie.')),
    N('en:w8:stretcher', 'stretcher', 'stretchers', 'B2', 'носилки', 'die Trage',
      ex('They carried him off the pitch on a [[stretcher]].', 'Его унесли с поля на носилках.', 'Man trug ihn auf einer Trage vom Platz.'))
  ]});

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    N('en:w8:cargo', 'cargo', 'cargoes', 'B2', 'груз', 'die Fracht, die Ladung',
      ex('The ship was carrying a [[cargo]] of bananas.', 'Судно везло груз бананов.', 'Das Schiff hatte eine Ladung Bananen an Bord.')),
    N('en:w8:shipment', 'shipment', 'shipments', 'B2', 'партия товара, отправка', 'die Lieferung, die Sendung',
      ex('The next [[shipment]] is due on Friday.', 'Следующая партия ожидается в пятницу.', 'Die nächste Lieferung soll am Freitag eintreffen.')),
    N('en:w8:tracking-number', 'tracking number', 'tracking numbers', 'B2', 'номер отслеживания', 'die Sendungsnummer',
      ex('You can follow the parcel with this [[tracking number]].', 'По этому номеру можно отследить посылку.', 'Mit dieser Sendungsnummer können Sie das Paket verfolgen.')),
    N('en:w8:forklift', 'forklift', 'forklifts', 'B2', 'вилочный погрузчик', 'der Gabelstapler',
      ex('Nobody is allowed to ride on the [[forklift]].', 'Кататься на погрузчике никому нельзя.', 'Auf dem Gabelstapler darf niemand mitfahren.')),
    N('en:w8:haulier', 'haulier', 'hauliers', 'B2', 'транспортная компания, автоперевозчик', 'der Spediteur',
      ex('The [[haulier]] charges extra for deliveries after six.', 'За доставку после шести перевозчик берёт доплату.', 'Für Lieferungen nach 18 Uhr verlangt der Spediteur einen Aufschlag.')),
    N('en:w8:courier', 'courier', 'couriers', 'B2', 'курьер', 'der Kurier',
      ex('A [[courier]] will pick up the contract at noon.', 'Курьер заберёт договор в полдень.', 'Ein Kurier holt den Vertrag mittags ab.')),
    N('en:w8:fleet', 'fleet', 'fleets', 'B2', 'парк машин; флот', 'der Fuhrpark; die Flotte',
      ex('Half of our [[fleet]] is already electric.', 'Половина нашего автопарка уже на электричестве.', 'Die Hälfte unseres Fuhrparks fährt schon elektrisch.')),
    N('en:w8:inventory', 'inventory', 'inventories', 'B2', 'складские запасы; инвентарная опись', 'der Lagerbestand; das Inventar',
      ex('We’re selling off old [[inventory]] at half price.', 'Мы распродаём старые складские запасы за полцены.', 'Wir verkaufen alte Lagerbestände zum halben Preis.'), ['В британском английском складские запасы чаще называют stock.', 'Im britischen Englisch heißt der Lagerbestand meist stock.']),
    N('en:w8:air-freight', 'air freight', '', 'B2', 'авиаперевозка грузов', 'die Luftfracht',
      ex('[[Air freight]] is fast but expensive.', 'Авиаперевозки — это быстро, но дорого.', 'Luftfracht ist schnell, aber teuer.')),
    N('en:w8:perishable-goods', 'perishable goods', 'perishable goods', 'B2', 'скоропортящиеся товары', 'die verderblichen Waren',
      ex('[[Perishable goods]] travel in refrigerated lorries.', 'Скоропортящиеся товары возят в рефрижераторах.', 'Verderbliche Waren werden in Kühl-Lkws transportiert.'), ['Только во множественном числе.', 'Nur im Plural.']),
    W('en:w8:in-transit', 'adv', 'in transit', 'B2', 'в пути, при перевозке', 'unterwegs, auf dem Transportweg',
      ex('Two boxes were damaged [[in transit]].', 'Две коробки повредились при перевозке.', 'Zwei Kisten wurden auf dem Transport beschädigt.')),
    N('en:w8:bubble-wrap', 'bubble wrap', '', 'B2', 'пузырчатая плёнка', 'die Luftpolsterfolie',
      ex('Wrap the glasses in [[bubble wrap]].', 'Заверни стаканы в пузырчатую плёнку.', 'Wickle die Gläser in Luftpolsterfolie ein.'))
  ]});

  GT.register({ tab: 'it', topic: 'ops_trades', items: [
    N('en:w8:spirit-level', 'spirit level', 'spirit levels', 'B2', 'строительный уровень', 'die Wasserwaage',
      ex('Check it with a [[spirit level]] before you drill.', 'Проверь уровнем, прежде чем сверлить.', 'Prüf es mit der Wasserwaage, bevor du bohrst.')),
    N('en:w8:drill', 'drill', 'drills', 'B2', 'дрель', 'die Bohrmaschine',
      ex('The neighbour got his [[drill]] out at seven on Sunday.', 'В воскресенье в семь утра сосед взялся за дрель.', 'Der Nachbar hat am Sonntag um sieben die Bohrmaschine ausgepackt.')),
    N('en:w8:building-site', 'building site', 'building sites', 'B2', 'стройка', 'die Baustelle',
      ex('No entry to the [[building site]] without a hard hat.', 'На стройку без каски вход запрещён.', 'Betreten der Baustelle nur mit Helm.')),
    N('en:w8:carpenter', 'carpenter', 'carpenters', 'B2', 'плотник', 'der Zimmermann, der Schreiner',
      ex('The [[carpenter]] made the stairs out of oak.', 'Плотник сделал лестницу из дуба.', 'Der Schreiner hat die Treppe aus Eiche gebaut.')),
    N('en:w8:spanner', 'spanner', 'spanners', 'B2', 'гаечный ключ', 'der Schraubenschlüssel',
      ex('Pass me the ten-millimetre [[spanner]].', 'Подай мне ключ на десять.', 'Gib mir mal den Zehner-Schraubenschlüssel.'), ['Брит.; в американском английском — wrench.', 'Brit.; im amerikanischen Englisch: wrench.']),
    N('en:w8:crane', 'crane', 'cranes', 'B2', 'кран (подъёмный); журавль', 'der Kran; der Kranich',
      ex('The [[crane]] can’t be used in strong wind.', 'При сильном ветре краном пользоваться нельзя.', 'Bei starkem Wind darf der Kran nicht benutzt werden.')),
    N('en:w8:cowboy-builder', 'cowboy builder', 'cowboy builders', 'B2', 'горе-строитель, халтурщик (брит., разг.)', 'der Pfuscher am Bau (brit., ugs.)',
      ex('The kitchen was ruined by a [[cowboy builder]].', 'Кухню испортил какой-то халтурщик.', 'Ein Pfuscher hat die Küche ruiniert.')),
    N('en:w8:spare-part', 'spare part', 'spare parts', 'B2', 'запчасть', 'das Ersatzteil',
      ex('They no longer make [[spare parts]] for this boiler.', 'Для этого котла больше не выпускают запчастей.', 'Für diesen Heizkessel werden keine Ersatzteile mehr hergestellt.'))
  ]});

  GT.register({ tab: 'it', topic: 'world-of-work', items: [
    N('en:w8:job-security', 'job security', '', 'B2', 'гарантия занятости', 'die Arbeitsplatzsicherheit',
      ex('I’d rather have [[job security]] than a high salary.', 'Мне важнее гарантия занятости, чем высокая зарплата.', 'Ein sicherer Arbeitsplatz ist mir wichtiger als ein hohes Gehalt.')),
    N('en:w8:night-shift', 'night shift', 'night shifts', 'B2', 'ночная смена', 'die Nachtschicht',
      ex('After a week of [[night shifts]] I don’t know what day it is.', 'После недели ночных смен я не понимаю, какой сегодня день.', 'Nach einer Woche Nachtschicht weiß ich nicht mehr, welcher Tag ist.')),
    N('en:w8:retirement-age', 'retirement age', 'retirement ages', 'B2', 'пенсионный возраст', 'das Rentenalter',
      ex('The [[retirement age]] is going up again.', 'Пенсионный возраст опять повышают.', 'Das Rentenalter wird schon wieder angehoben.')),
    N('en:w8:hot-desking', 'hot-desking', '', 'B2', 'работа без закреплённого места', 'das Desksharing',
      ex('Since [[hot-desking]] started, nobody can find anyone.', 'С тех пор как у нас нет закреплённых мест, никто никого не может найти.', 'Seit es Desksharing gibt, findet keiner mehr den anderen.')),
    N('en:w8:pay-gap', 'pay gap', 'pay gaps', 'B2', 'разрыв в оплате труда', 'die Lohnlücke, das Lohngefälle',
      ex('The [[pay gap]] between men and women is closing slowly.', 'Разрыв в зарплатах мужчин и женщин сокращается медленно.', 'Die Lohnlücke zwischen Männern und Frauen schließt sich langsam.')),
    N('en:w8:dead-end-job', 'dead-end job', 'dead-end jobs', 'B2', 'работа без перспектив', 'der Job ohne Perspektive',
      ex('I was stuck in a [[dead-end job]] for five years.', 'Я на пять лет застрял на работе без перспектив.', 'Fünf Jahre lang steckte ich in einem Job ohne Perspektive fest.')),
    N('en:w8:rat-race', 'rat race', '', 'B2', 'крысиные бега, вечная гонка', 'das Hamsterrad',
      ex('They left the [[rat race]] and bought a farm.', 'Они вышли из этой вечной гонки и купили ферму.', 'Sie sind aus dem Hamsterrad ausgestiegen und haben einen Hof gekauft.')),
    N('en:w8:skills-shortage', 'skills shortage', 'skills shortages', 'B2', 'нехватка квалифицированных кадров', 'der Fachkräftemangel',
      ex('The [[skills shortage]] is worst in care and construction.', 'Хуже всего с кадрами в сфере ухода и строительстве.', 'Am schlimmsten ist der Fachkräftemangel in der Pflege und am Bau.')),
    N('en:w8:career-break', 'career break', 'career breaks', 'B2', 'перерыв в карьере', 'die berufliche Auszeit',
      ex('She took a [[career break]] to look after her mother.', 'Она сделала перерыв в карьере, чтобы ухаживать за матерью.', 'Sie nahm sich eine berufliche Auszeit, um ihre Mutter zu pflegen.')),
    V('en:w8:reskill', 'reskill', ['reskills', 'reskilled', 'reskilled'], 'B2', 'переучиваться; переучивать', 'umschulen; sich umschulen lassen',
      ex('The company [[reskilled]] two hundred factory workers.', 'Компания переучила двести заводских рабочих.', 'Die Firma hat zweihundert Fabrikarbeiter umgeschult.'))
  ]});
})();
