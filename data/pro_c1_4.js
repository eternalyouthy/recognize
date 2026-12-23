/* German professional vocabulary, part four: every topic brought up to about 45 cards. Original examples; ids are permanent. */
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

  GT.register({ tab: 'it', topic: 'dev', items: [
    N('w8-programmiersprache', 'die', 'Programmiersprache', 'die Programmiersprachen', 'B2', 'язык программирования', 'programming language',
      ex('Welche [[Programmiersprache]] hast du als Erstes gelernt?', 'Какой язык программирования ты выучил первым?', 'Which programming language did you learn first?')),
    N('w8-endlosschleife', 'die', 'Endlosschleife', 'die Endlosschleifen', 'B2', 'бесконечный цикл', 'infinite loop',
      ex('Das Skript hängt in einer [[Endlosschleife]].', 'Скрипт завис в бесконечном цикле.', 'The script is stuck in an infinite loop.')),
    V('w8-auskommentieren', 'auskommentieren', ['kommentiert aus', 'kommentierte aus', 'hat auskommentiert'], 'B2', 'закомментировать', 'to comment out',
      ex('[[Kommentier]] die Zeile mal [[aus]] und starte neu.', 'Закомментируй эту строку и перезапусти.', 'Comment out that line and restart.')),
    V('w8-zusammenfuehren', 'zusammenführen', ['führt zusammen', 'führte zusammen', 'hat zusammengeführt'], 'B2', 'объединять, сливать (ветки)', 'to merge',
      ex('Erst nach dem Review [[führen]] wir die Zweige [[zusammen]].', 'Ветки мы сливаем только после ревью.', 'We only merge the branches after the review.'))
  ]});

  GT.register({ tab: 'it', topic: 'infra', items: [
    N('w8-festplatte', 'die', 'Festplatte', 'die Festplatten', 'B2', 'жёсткий диск', 'hard drive',
      ex('Die [[Festplatte]] macht seit gestern komische Geräusche.', 'Жёсткий диск со вчерашнего дня издаёт странные звуки.', 'The hard drive has been making strange noises since yesterday.')),
    V('w8-herunterfahren', 'herunterfahren', ['fährt herunter', 'fuhr herunter', 'hat heruntergefahren'], 'B2', 'выключить (компьютер), завершить работу', 'to shut down',
      ex('[[Fahren]] Sie den Rechner bitte vor dem Update [[herunter]].', 'Перед обновлением выключите, пожалуйста, компьютер.', 'Please shut down the computer before the update.')),
    N('w8-notstromaggregat', 'das', 'Notstromaggregat', 'die Notstromaggregate', 'B2', 'аварийный генератор', 'emergency generator',
      ex('Beim Stromausfall springt das [[Notstromaggregat]] an.', 'При отключении электричества включается аварийный генератор.', 'The emergency generator kicks in when there’s a power cut.')),
    N('w8-serverraum', 'der', 'Serverraum', 'die Serverräume', 'B2', 'серверная', 'server room',
      ex('Zum [[Serverraum]] haben nur drei Leute Zutritt.', 'Доступ в серверную есть только у троих.', 'Only three people have access to the server room.')),
    N('w8-kuehlung', 'die', 'Kühlung', 'die Kühlungen', 'B2', 'охлаждение', 'cooling',
      ex('Ohne [[Kühlung]] überhitzen die Server in Minuten.', 'Без охлаждения серверы перегреваются за считаные минуты.', 'Without cooling the servers overheat within minutes.')),
    N('w8-systemabsturz', 'der', 'Systemabsturz', 'die Systemabstürze', 'B2', 'сбой, падение системы', 'system crash',
      ex('Nach dem [[Systemabsturz]] fehlten die Daten eines ganzen Tages.', 'После падения системы пропали данные за целый день.', 'After the system crash a whole day’s data was missing.')),
    N('w8-netzwerkausfall', 'der', 'Netzwerkausfall', 'die Netzwerkausfälle', 'B2', 'сбой сети', 'network outage',
      ex('Ein [[Netzwerkausfall]] legte alle Kassen lahm.', 'Сбой сети парализовал все кассы.', 'A network outage brought all the tills to a standstill.')),
    N('w8-verbindungsabbruch', 'der', 'Verbindungsabbruch', 'die Verbindungsabbrüche', 'B2', 'обрыв соединения', 'dropped connection',
      ex('Bei jedem [[Verbindungsabbruch]] startet der Download von vorn.', 'При каждом обрыве соединения загрузка начинается заново.', 'Every time the connection drops, the download starts all over again.')),
    N('w8-kabelsalat', 'der', 'Kabelsalat', 'die Kabelsalate', 'B2', 'клубок проводов (разг.)', 'tangle of cables (informal)',
      ex('Hinter dem Schreibtisch herrscht [[Kabelsalat]].', 'За столом клубок проводов.', 'There’s a tangle of cables behind the desk.')),
    N('w8-umgebungsvariable', 'die', 'Umgebungsvariable', 'die Umgebungsvariablen', 'B2', 'переменная окружения', 'environment variable',
      ex('Das Passwort steht in einer [[Umgebungsvariable]], nicht im Code.', 'Пароль хранится в переменной окружения, а не в коде.', 'The password is stored in an environment variable, not in the code.'))
  ]});

  GT.register({ tab: 'it', topic: 'design', items: [
    N('w8-blickfang', 'der', 'Blickfang', 'die Blickfänge', 'B2', 'то, что притягивает взгляд', 'eye-catcher',
      ex('Das rote Sofa ist der [[Blickfang]] des Plakats.', 'Красный диван сразу притягивает взгляд на плакате.', 'The red sofa is the eye-catcher on the poster.')),
    N('w8-ausrichtung', 'die', 'Ausrichtung', 'die Ausrichtungen', 'B2', 'выравнивание; направленность', 'alignment; orientation',
      ex('Bei der [[Ausrichtung]] der Icons stimmt etwas nicht.', 'С выравниванием иконок что-то не так.', 'Something’s wrong with the alignment of the icons.')),
    N('w8-bildbearbeitung', 'die', 'Bildbearbeitung', 'die Bildbearbeitungen', 'B2', 'обработка изображений', 'image editing',
      ex('Für die [[Bildbearbeitung]] nutzt sie ein kostenloses Programm.', 'Для обработки изображений она пользуется бесплатной программой.', 'She uses a free program for image editing.')),
    N('w8-zuschnitt', 'der', 'Zuschnitt', 'die Zuschnitte', 'B2', 'кадрирование; покрой', 'crop; cut',
      ex('Bei diesem [[Zuschnitt]] fehlt der Hälfte der Leute der Kopf.', 'При таком кадрировании у половины людей срезаны головы.', 'With this crop, half the people have their heads cut off.')),
    N('w8-schriftgroesse', 'die', 'Schriftgröße', 'die Schriftgrößen', 'B2', 'размер шрифта', 'font size',
      ex('Auf dem Handy ist die [[Schriftgröße]] viel zu klein.', 'На телефоне шрифт слишком мелкий.', 'The font size is far too small on a phone.')),
    N('w8-seitenverhaeltnis', 'das', 'Seitenverhältnis', 'die Seitenverhältnisse', 'B2', 'соотношение сторон', 'aspect ratio',
      ex('Das Video hat ein anderes [[Seitenverhältnis]] als der Bildschirm.', 'У видео другое соотношение сторон, чем у экрана.', 'The video has a different aspect ratio from the screen.')),
    N('w8-druckvorlage', 'die', 'Druckvorlage', 'die Druckvorlagen', 'B2', 'макет для печати', 'print-ready artwork',
      ex('Die [[Druckvorlage]] muss bis Montag bei der Druckerei sein.', 'Макет для печати должен быть в типографии к понедельнику.', 'The print-ready artwork has to be with the printers by Monday.')),
    N('w8-bedienbarkeit', 'die', 'Bedienbarkeit', '', 'B2', 'удобство управления', 'usability, ease of use',
      ex('Schönes Design ersetzt keine gute [[Bedienbarkeit]].', 'Красивый дизайн не заменит удобства.', 'Beautiful design is no substitute for ease of use.')),
    N('w8-piktogramm', 'das', 'Piktogramm', 'die Piktogramme', 'B2', 'пиктограмма', 'pictogram',
      ex('Ein [[Piktogramm]] versteht man auch ohne Deutschkenntnisse.', 'Пиктограмму поймёшь и без знания немецкого.', 'You can understand a pictogram without knowing any German.'))
  ]});

  GT.register({ tab: 'it', topic: 'ai_data', items: [
    N('w8-trainingsdaten', 'die', 'Trainingsdaten', 'die Trainingsdaten', 'B2', 'обучающие данные', 'training data',
      ex('Das Modell ist nur so gut wie seine [[Trainingsdaten]].', 'Модель хороша ровно настолько, насколько хороши её обучающие данные.', 'The model is only as good as its training data.'), ['Только во множественном числе.', 'Plural only.']),
    N('w8-korrelation', 'die', 'Korrelation', 'die Korrelationen', 'B2', 'корреляция', 'correlation',
      ex('Eine [[Korrelation]] beweist noch keinen Zusammenhang von Ursache und Wirkung.', 'Корреляция ещё не доказывает причинной связи.', 'A correlation doesn’t prove cause and effect.')),
    N('w8-median', 'der', 'Median', 'die Mediane', 'B2', 'медиана', 'median',
      ex('Der [[Median]] ist hier aussagekräftiger als der Durchschnitt.', 'Медиана здесь показательнее среднего.', 'The median tells us more here than the average.')),
    N('w8-spalte', 'die', 'Spalte', 'die Spalten', 'B2', 'столбец, колонка', 'column',
      ex('In der dritten [[Spalte]] stehen die Umsätze.', 'В третьем столбце указана выручка.', 'The third column shows the turnover.')),
    V('w8-hochrechnen', 'hochrechnen', ['rechnet hoch', 'rechnete hoch', 'hat hochgerechnet'], 'B2', 'экстраполировать, оценить по выборке', 'to project, to extrapolate',
      ex('[[Rechnet]] man die Zahlen auf das Jahr [[hoch]], ergibt sich ein Plus.', 'Если пересчитать цифры на весь год, получится прирост.', 'If you project the figures for the whole year, there’s an increase.')),
    N('w8-datenerhebung', 'die', 'Datenerhebung', 'die Datenerhebungen', 'B2', 'сбор данных', 'data collection',
      ex('Die [[Datenerhebung]] dauerte länger als die Auswertung.', 'Сбор данных занял больше времени, чем их анализ.', 'Collecting the data took longer than analysing it.')),
    N('w8-durchschnittswert', 'der', 'Durchschnittswert', 'die Durchschnittswerte', 'B2', 'среднее значение', 'average value',
      ex('Der [[Durchschnittswert]] verdeckt die großen Unterschiede.', 'Среднее значение скрывает большие различия.', 'The average hides the big differences.'))
  ]});

  GT.register({ tab: 'it', topic: 'product', items: [
    N('w8-kinderkrankheiten', 'die', 'Kinderkrankheiten', 'die Kinderkrankheiten', 'B2', '«детские болезни», недоработки новинки', 'teething problems',
      ex('Die App hat noch ein paar [[Kinderkrankheiten]].', 'У приложения ещё есть кое-какие «детские болезни».', 'The app still has a few teething problems.'), ['В переносном смысле — только во множественном числе.', 'In this figurative sense, plural only.']),
    N('w8-rueckrufaktion', 'die', 'Rückrufaktion', 'die Rückrufaktionen', 'B2', 'отзыв продукции', 'product recall',
      ex('Wegen defekter Akkus startet der Hersteller eine [[Rückrufaktion]].', 'Из-за бракованных аккумуляторов производитель отзывает продукцию.', 'The manufacturer is launching a recall because of faulty batteries.')),
    N('w8-lastenheft', 'das', 'Lastenheft', 'die Lastenhefte', 'B2', 'список требований заказчика, ТЗ', 'requirements specification (by the client)',
      ex('Diese Funktion stand nie im [[Lastenheft]].', 'Этой функции никогда не было в требованиях заказчика.', 'That feature was never in the requirements specification.'))
  ]});

  GT.register({ tab: 'it', topic: 'clients', items: [
    N('w8-zahlungsziel', 'das', 'Zahlungsziel', 'die Zahlungsziele', 'B2', 'срок оплаты', 'payment term',
      ex('Das [[Zahlungsziel]] beträgt vierzehn Tage.', 'Срок оплаты — четырнадцать дней.', 'The payment term is fourteen days.')),
    N('w8-festpreis', 'der', 'Festpreis', 'die Festpreise', 'B2', 'твёрдая цена', 'fixed price',
      ex('Wir haben für das Projekt einen [[Festpreis]] vereinbart.', 'За проект мы договорились о твёрдой цене.', 'We agreed on a fixed price for the project.')),
    N('w8-auftragslage', 'die', 'Auftragslage', 'die Auftragslagen', 'B2', 'ситуация с заказами', 'order situation',
      ex('Trotz guter [[Auftragslage]] stellt die Firma niemanden ein.', 'Хотя заказов хватает, фирма никого не нанимает.', 'Although business is good, the company isn’t hiring anyone.')),
    N('w8-kundenstamm', 'der', 'Kundenstamm', 'die Kundenstämme', 'B2', 'база постоянных клиентов', 'client base',
      ex('Einen festen [[Kundenstamm]] baut man nicht über Nacht auf.', 'Постоянную клиентуру не наработаешь за одну ночь.', 'You don’t build up a solid client base overnight.')),
    N('w8-zahlungsmoral', 'die', 'Zahlungsmoral', '', 'B2', 'платёжная дисциплина', 'payment practices',
      ex('Die [[Zahlungsmoral]] mancher Kunden ist miserabel.', 'Платёжная дисциплина у некоторых клиентов ужасная.', 'Some clients are terrible at paying on time.')),
    N('w8-erstgespraech', 'das', 'Erstgespräch', 'die Erstgespräche', 'B2', 'первая ознакомительная беседа', 'initial consultation',
      ex('Das [[Erstgespräch]] ist bei mir immer kostenlos.', 'Первая консультация у меня всегда бесплатная.', 'My initial consultation is always free.')),
    N('w8-durststrecke', 'die', 'Durststrecke', 'die Durststrecken', 'B2', 'трудный период, полоса безденежья', 'lean period',
      ex('Nach einer langen [[Durststrecke]] kamen plötzlich drei Aufträge.', 'После долгого затишья вдруг пришло сразу три заказа.', 'After a long lean period three jobs came in all at once.'))
  ]});

  GT.register({ tab: 'it', topic: 'presentations', items: [
    N('w8-schlusswort', 'das', 'Schlusswort', 'die Schlussworte', 'B2', 'заключительное слово', 'closing remarks',
      ex('Die Direktorin sprach ein kurzes [[Schlusswort]].', 'Директор произнесла короткое заключительное слово.', 'The director made a few closing remarks.')),
    N('w8-kernbotschaft', 'die', 'Kernbotschaft', 'die Kernbotschaften', 'B2', 'главная мысль, ключевое сообщение', 'key message',
      ex('Jede Folie braucht genau eine [[Kernbotschaft]].', 'На каждом слайде должна быть ровно одна главная мысль.', 'Every slide needs exactly one key message.')),
    N('w8-stehpult', 'das', 'Stehpult', 'die Stehpulte', 'B2', 'кафедра, трибуна', 'lectern',
      ex('Er klammerte sich die ganze Zeit ans [[Stehpult]].', 'Он всё время держался за трибуну.', 'He clung to the lectern the whole time.'))
  ]});

  GT.register({ tab: 'it', topic: 'b2_arbeitswelt', items: [
    N('w8-homeoffice', 'das', 'Homeoffice', 'die Homeoffices', 'B2', 'работа из дома, домашний офис', 'working from home, home office',
      ex('Dienstags und donnerstags bin ich im [[Homeoffice]].', 'По вторникам и четвергам я работаю из дома.', 'I work from home on Tuesdays and Thursdays.'), ['Ложный друг: в британском английском «the Home Office» — министерство внутренних дел.', 'False friend: in British English “the Home Office” is the interior ministry.']),
    N('w8-vier-tage-woche', 'die', 'Vier-Tage-Woche', 'die Vier-Tage-Wochen', 'B2', 'четырёхдневная рабочая неделя', 'four-day week',
      ex('Nach dem Test wollen alle die [[Vier-Tage-Woche]] behalten.', 'После эксперимента все хотят оставить четырёхдневку.', 'After the trial everyone wants to keep the four-day week.')),
    N('w8-teilzeitkraft', 'die', 'Teilzeitkraft', 'die Teilzeitkräfte', 'B2', 'сотрудник на неполной ставке', 'part-time employee',
      ex('Drei [[Teilzeitkräfte]] teilen sich zwei Stellen.', 'Три сотрудника на неполной ставке делят две должности.', 'Three part-timers share two jobs.')),
    N('w8-grossraumbuero', 'das', 'Großraumbüro', 'die Großraumbüros', 'B2', 'офис открытого типа', 'open-plan office',
      ex('Im [[Großraumbüro]] trägt jeder Zweite Kopfhörer.', 'В открытом офисе каждый второй сидит в наушниках.', 'In the open-plan office every other person wears headphones.')),
    N('w8-dienstwagen', 'der', 'Dienstwagen', 'die Dienstwagen', 'B2', 'служебная машина', 'company car',
      ex('Den [[Dienstwagen]] darf sie auch privat nutzen.', 'Служебной машиной она может пользоваться и в личных целях.', 'She’s allowed to use the company car privately too.')),
    N('w8-nachtschicht', 'die', 'Nachtschicht', 'die Nachtschichten', 'B2', 'ночная смена', 'night shift',
      ex('Nach der dritten [[Nachtschicht]] ist er völlig erledigt.', 'После третьей ночной смены он совершенно без сил.', 'After his third night shift he’s absolutely exhausted.')),
    N('w8-rentenalter', 'das', 'Rentenalter', '', 'B2', 'пенсионный возраст', 'retirement age',
      ex('Das [[Rentenalter]] soll schrittweise steigen.', 'Пенсионный возраст планируют постепенно повышать.', 'The retirement age is to be raised gradually.')),
    N('w8-lohnerhoehung', 'die', 'Lohnerhöhung', 'die Lohnerhöhungen', 'B2', 'повышение зарплаты', 'pay rise',
      ex('Die Gewerkschaft fordert sechs Prozent [[Lohnerhöhung]].', 'Профсоюз требует повысить зарплату на шесть процентов.', 'The union is demanding a six per cent pay rise.')),
    N('w8-berufseinsteiger', 'der', 'Berufseinsteiger', 'die Berufseinsteiger', 'B2', 'начинающий специалист', 'person starting their career',
      ex('Für [[Berufseinsteiger]] gibt es ein eigenes Trainingsprogramm.', 'Для начинающих специалистов есть отдельная программа обучения.', 'There’s a special training programme for people starting their careers.')),
    N('w8-sabbatjahr', 'das', 'Sabbatjahr', 'die Sabbatjahre', 'B2', 'год перерыва в работе, саббатикал', 'sabbatical year',
      ex('Im [[Sabbatjahr]] ist sie mit dem Rad durch Südamerika gefahren.', 'За год саббатикала она проехала на велосипеде по Южной Америке.', 'She cycled through South America on her sabbatical.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_offices', items: [
    N('w8-wartenummer', 'die', 'Wartenummer', 'die Wartenummern', 'B2', 'номерок в очереди', 'queue number',
      ex('Ziehen Sie bitte eine [[Wartenummer]] und nehmen Sie Platz.', 'Возьмите, пожалуйста, номерок и присаживайтесь.', 'Please take a queue number and have a seat.')),
    N('w8-amtsdeutsch', 'das', 'Amtsdeutsch', '', 'B2', 'канцелярский немецкий, канцелярит', 'officialese',
      ex('Das Schreiben ist in reinstem [[Amtsdeutsch]] verfasst.', 'Письмо написано чистейшим канцелярским языком.', 'The letter is written in pure officialese.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_tax', items: [
    N('w8-steuernachzahlung', 'die', 'Steuernachzahlung', 'die Steuernachzahlungen', 'B2', 'доплата налога', 'additional tax payment',
      ex('Mit einer [[Steuernachzahlung]] hatte ich nicht gerechnet.', 'Я не рассчитывал, что придётся доплачивать налоги.', 'I hadn’t expected to have to pay extra tax.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_docs', items: [
    N('w8-aktenordner', 'der', 'Aktenordner', 'die Aktenordner', 'B2', 'папка-регистратор', 'lever arch file, folder',
      ex('Die ganze Wand steht voller [[Aktenordner]].', 'Вся стена заставлена папками.', 'The whole wall is lined with files.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_ip', items: [
    N('w8-markenschutz', 'der', 'Markenschutz', '', 'B2', 'охрана товарного знака', 'trademark protection',
      ex('Ohne Eintragung gibt es in der Regel keinen [[Markenschutz]].', 'Без регистрации товарный знак, как правило, не охраняется.', 'As a rule there’s no trademark protection without registration.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_criminal', items: [
    W('w8-mildernde-umstaende', 'phrase', 'mildernde Umstände', 'B2', 'смягчающие обстоятельства', 'mitigating circumstances',
      ex('Das Gericht berücksichtigte [[mildernde Umstände]].', 'Суд учёл смягчающие обстоятельства.', 'The court took mitigating circumstances into account.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_labour', items: [
    N('w8-sonderurlaub', 'der', 'Sonderurlaub', 'die Sonderurlaube', 'B2', 'дополнительный отпуск по особому случаю', 'special leave',
      ex('Für die eigene Hochzeit bekommt man meist einen Tag [[Sonderurlaub]].', 'На собственную свадьбу обычно дают один дополнительный выходной.', 'You usually get a day’s special leave for your own wedding.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_hotel', items: [
    N('w8-vollpension', 'die', 'Vollpension', '', 'B2', 'полный пансион', 'full board',
      ex('Mit [[Vollpension]] kostet das Zimmer zwanzig Euro mehr.', 'С полным пансионом номер стоит на двадцать евро дороже.', 'With full board the room costs twenty euros more.')),
    N('w8-zustellbett', 'das', 'Zustellbett', 'die Zustellbetten', 'B2', 'дополнительная кровать', 'extra bed',
      ex('Für das Kind stellen wir gern ein [[Zustellbett]] auf.', 'Для ребёнка мы с удовольствием поставим дополнительную кровать.', 'We’d be happy to put up an extra bed for the child.')),
    N('w8-gepaeckraum', 'der', 'Gepäckraum', 'die Gepäckräume', 'B2', 'камера хранения (в отеле)', 'luggage room',
      ex('Ihre Koffer können bis zum Abend im [[Gepäckraum]] bleiben.', 'Ваши чемоданы могут до вечера постоять в камере хранения.', 'Your suitcases can stay in the luggage room until this evening.')),
    N('w8-wellnessbereich', 'der', 'Wellnessbereich', 'die Wellnessbereiche', 'B2', 'спа-зона', 'spa area',
      ex('Der [[Wellnessbereich]] ist bis 22 Uhr geöffnet.', 'Спа-зона открыта до 22 часов.', 'The spa area is open until 10 p.m.')),
    N('w8-bettwaesche', 'die', 'Bettwäsche', '', 'B2', 'постельное бельё', 'bed linen',
      ex('Die [[Bettwäsche]] wird jeden dritten Tag gewechselt.', 'Постельное бельё меняют раз в три дня.', 'The bed linen is changed every three days.')),
    N('w8-meldeschein', 'der', 'Meldeschein', 'die Meldescheine', 'B2', 'регистрационная карта гостя', 'registration form',
      ex('Bitte füllen Sie noch den [[Meldeschein]] aus.', 'Пожалуйста, заполните ещё карту гостя.', 'Please just fill in the registration form.'), ['С 2025 года в Германии его обязаны заполнять только иностранные гости.', 'Since 2025 only foreign guests in Germany have to fill one in.']),
    N('w8-fruehstuecksbuefett', 'das', 'Frühstücksbüfett', 'die Frühstücksbüfetts', 'B2', 'завтрак «шведский стол»', 'breakfast buffet',
      ex('Am [[Frühstücksbüfett]] gibt es auch glutenfreies Brot.', 'На шведском столе за завтраком есть и безглютеновый хлеб.', 'There’s gluten-free bread at the breakfast buffet too.')),
    N('w8-reinigungskraft', 'die', 'Reinigungskraft', 'die Reinigungskräfte', 'B2', 'уборщик, уборщица', 'cleaner',
      ex('Die [[Reinigungskraft]] hat unter dem Bett einen Ring gefunden.', 'Уборщица нашла под кроватью кольцо.', 'The cleaner found a ring under the bed.')),
    N('w8-zimmerpreis', 'der', 'Zimmerpreis', 'die Zimmerpreise', 'B2', 'стоимость номера', 'room rate',
      ex('Das Frühstück ist im [[Zimmerpreis]] enthalten.', 'Завтрак входит в стоимость номера.', 'Breakfast is included in the room rate.')),
    N('w8-ruhezeit', 'die', 'Ruhezeit', 'die Ruhezeiten', 'B2', 'время тишины; время отдыха', 'quiet hours; rest period',
      ex('Ab 22 Uhr gilt im ganzen Haus die [[Ruhezeit]].', 'После 22 часов во всём отеле действует режим тишины.', 'Quiet hours apply throughout the hotel from 10 p.m.')),
    N('w8-meerblick', 'der', 'Meerblick', '', 'B2', 'вид на море', 'sea view',
      ex('Zimmer mit [[Meerblick]] sind schon alle vergeben.', 'Номера с видом на море уже все заняты.', 'All the rooms with a sea view are already taken.')),
    N('w8-gastfreundschaft', 'die', 'Gastfreundschaft', '', 'B2', 'гостеприимство', 'hospitality',
      ex('Vielen Dank für Ihre herzliche [[Gastfreundschaft]]!', 'Большое спасибо за ваше радушное гостеприимство!', 'Thank you very much for your warm hospitality!')),
    N('w8-tagungsraum', 'der', 'Tagungsraum', 'die Tagungsräume', 'B2', 'конференц-зал', 'conference room',
      ex('Der [[Tagungsraum]] fasst sechzig Personen.', 'Конференц-зал рассчитан на шестьдесят человек.', 'The conference room holds sixty people.'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    N('w8-kuechenchef', 'der', 'Küchenchef', 'die Küchenchefs', 'B2', 'шеф-повар', 'head chef',
      ex('Der [[Küchenchef]] empfiehlt heute den Zander.', 'Шеф-повар сегодня рекомендует судака.', 'The head chef recommends the zander today.')),
    V('w8-zapfen', 'zapfen', ['zapft', 'zapfte', 'hat gezapft'], 'B2', 'наливать из крана (пиво)', 'to draw, to pull (beer)',
      ex('Ein gutes Pils [[zapft]] man langsam.', 'Хороший пильзнер наливают не спеша.', 'A good Pils is drawn slowly.')),
    N('w8-biergarten', 'der', 'Biergarten', 'die Biergärten', 'B2', 'пивной сад, пивная на открытом воздухе', 'beer garden',
      ex('In bayerischen [[Biergärten]] darf man oft sein Essen mitbringen.', 'В баварские пивные сады часто можно приносить свою еду.', 'In Bavarian beer gardens you’re often allowed to bring your own food.')),
    N('w8-lieferdienst', 'der', 'Lieferdienst', 'die Lieferdienste', 'B2', 'служба доставки', 'delivery service',
      ex('Bestellen wir heute beim [[Lieferdienst]]?', 'Закажем сегодня доставку?', 'Shall we order from a delivery service today?')),
    N('w8-mindestbestellwert', 'der', 'Mindestbestellwert', 'die Mindestbestellwerte', 'B2', 'минимальная сумма заказа', 'minimum order value',
      ex('Der [[Mindestbestellwert]] liegt bei fünfzehn Euro.', 'Минимальная сумма заказа — пятнадцать евро.', 'The minimum order is fifteen euros.')),
    N('w8-gedeck', 'das', 'Gedeck', 'die Gedecke', 'B2', 'столовый прибор (на одного); дежурное меню', 'place setting, cover; set menu',
      ex('Am Tisch fehlt noch ein [[Gedeck]].', 'На столе не хватает ещё одного прибора.', 'There’s still one place setting missing at the table.')),
    N('w8-tresen', 'der', 'Tresen', 'die Tresen', 'B2', 'барная стойка, прилавок', 'bar, counter',
      ex('Wer allein kommt, sitzt gern am [[Tresen]].', 'Кто приходит один, любит сидеть у стойки.', 'People who come on their own like to sit at the bar.')),
    N('w8-fritteuse', 'die', 'Fritteuse', 'die Fritteusen', 'B2', 'фритюрница', 'deep fryer',
      ex('Das Öl in der [[Fritteuse]] muss gewechselt werden.', 'Масло во фритюрнице пора менять.', 'The oil in the deep fryer needs changing.')),
    N('w8-dunstabzugshaube', 'die', 'Dunstabzugshaube', 'die Dunstabzugshauben', 'B2', 'кухонная вытяжка', 'extractor hood',
      ex('Schalt die [[Dunstabzugshaube]] ein, bevor du brätst!', 'Включи вытяжку, прежде чем жарить!', 'Turn on the extractor hood before you start frying!')),
    N('w8-getraenkekarte', 'die', 'Getränkekarte', 'die Getränkekarten', 'B2', 'карта напитков', 'drinks menu',
      ex('Darf ich Ihnen schon einmal die [[Getränkekarte]] bringen?', 'Принести вам пока карту напитков?', 'May I bring you the drinks menu to start with?')),
    N('w8-ruhetag', 'der', 'Ruhetag', 'die Ruhetage', 'B2', 'выходной день (заведения)', 'closing day',
      ex('Montag ist bei uns [[Ruhetag]].', 'По понедельникам мы закрыты.', 'We’re closed on Mondays.')),
    N('w8-kuechenhilfe', 'die', 'Küchenhilfe', 'die Küchenhilfen', 'B2', 'помощник на кухне', 'kitchen assistant',
      ex('Als [[Küchenhilfe]] hat er vor allem Kartoffeln geschält.', 'Помощником на кухне он в основном чистил картошку.', 'As a kitchen assistant he mostly peeled potatoes.')),
    W('w8-durchgebraten', 'adj', 'durchgebraten', 'B2', 'полностью прожаренный', 'well done',
      ex('Möchten Sie das Steak rosa oder [[durchgebraten]]?', 'Вам стейк средней прожарки или полностью прожаренный?', 'Would you like your steak pink or well done?'))
  ]});

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    N('w8-selbstbedienungskasse', 'die', 'Selbstbedienungskasse', 'die Selbstbedienungskassen', 'B2', 'касса самообслуживания', 'self-checkout',
      ex('An der [[Selbstbedienungskasse]] geht es meistens schneller.', 'На кассе самообслуживания обычно быстрее.', 'It’s usually quicker at the self-checkout.')),
    V('w8-nachbestellen', 'nachbestellen', ['bestellt nach', 'bestellte nach', 'hat nachbestellt'], 'B2', 'дозаказать', 'to reorder',
      ex('Größe 40 ist weg, wir [[haben]] sie schon [[nachbestellt]].', 'Сорокового размера нет, мы его уже дозаказали.', 'Size 40 is gone; we’ve already reordered it.')),
    N('w8-preisschild', 'das', 'Preisschild', 'die Preisschilder', 'B2', 'ценник', 'price tag',
      ex('Entfernen Sie bitte das [[Preisschild]], es ist ein Geschenk.', 'Снимите, пожалуйста, ценник, это подарок.', 'Please take off the price tag – it’s a present.')),
    N('w8-wechselgeld', 'das', 'Wechselgeld', '', 'B2', 'сдача, мелочь для размена', 'change',
      ex('Zählen Sie das [[Wechselgeld]] bitte gleich nach.', 'Пересчитайте, пожалуйста, сдачу сразу.', 'Please check your change straight away.')),
    N('w8-sortiment', 'das', 'Sortiment', 'die Sortimente', 'B2', 'ассортимент', 'range of products',
      ex('Regionale Käsesorten haben wir neu im [[Sortiment]].', 'У нас в ассортименте появились местные сыры.', 'We’ve added regional cheeses to our range.')),
    N('w8-filiale', 'die', 'Filiale', 'die Filialen', 'B2', 'филиал, магазин сети', 'branch',
      ex('Die Bäckerei eröffnet ihre dritte [[Filiale]].', 'Пекарня открывает третий магазин.', 'The bakery is opening its third branch.')),
    N('w8-warteschleife', 'die', 'Warteschleife', 'die Warteschleifen', 'B2', 'ожидание на линии', 'being on hold, phone queue',
      ex('Eine halbe Stunde hing ich in der [[Warteschleife]].', 'Полчаса я провисел на линии в ожидании.', 'I was on hold for half an hour.')),
    N('w8-etikett', 'das', 'Etikett', 'die Etiketten', 'B2', 'этикетка, бирка', 'label',
      ex('Auf dem [[Etikett]] steht, wie man das Hemd wäscht.', 'На этикетке написано, как стирать рубашку.', 'The label says how to wash the shirt.')),
    N('w8-ladenschluss', 'der', 'Ladenschluss', '', 'B2', 'закрытие магазина', 'closing time',
      ex('Kurz vor [[Ladenschluss]] werden die Brötchen billiger.', 'Перед закрытием булочки дешевеют.', 'The rolls get cheaper just before closing time.')),
    N('w8-restposten', 'der', 'Restposten', 'die Restposten', 'B2', 'остаток товара', 'remaining stock, remnant',
      ex('Die [[Restposten]] gibt es zum halben Preis.', 'Остатки товара продаются за полцены.', 'The remaining stock is half price.')),
    N('w8-schnaeppchenjaeger', 'der', 'Schnäppchenjäger', 'die Schnäppchenjäger', 'B2', 'охотник за скидками', 'bargain hunter',
      ex('Am ersten Tag des Schlussverkaufs kamen die [[Schnäppchenjäger]] in Scharen.', 'В первый день распродажи охотники за скидками пришли толпами.', 'On the first day of the sale the bargain hunters came in droves.'))
  ]});

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    N('w8-pflegekraft', 'die', 'Pflegekraft', 'die Pflegekräfte', 'B2', 'медработник по уходу', 'nurse, care worker',
      ex('Auf der Station fehlen vier [[Pflegekräfte]].', 'В отделении не хватает четырёх медработников по уходу.', 'The ward is short of four nurses.')),
    N('w8-infusion', 'die', 'Infusion', 'die Infusionen', 'B2', 'капельница, вливание', 'drip, infusion',
      ex('Die [[Infusion]] läuft noch etwa eine Stunde.', 'Капельница будет идти ещё примерно час.', 'The drip will take about another hour.')),
    N('w8-rollstuhl', 'der', 'Rollstuhl', 'die Rollstühle', 'B2', 'инвалидная коляска', 'wheelchair',
      ex('Nach der Operation saß sie drei Wochen im [[Rollstuhl]].', 'После операции она три недели передвигалась в инвалидной коляске.', 'After the operation she was in a wheelchair for three weeks.')),
    N('w8-rettungswagen', 'der', 'Rettungswagen', 'die Rettungswagen', 'B2', 'машина скорой помощи', 'ambulance',
      ex('Der [[Rettungswagen]] war in sechs Minuten da.', 'Скорая приехала через шесть минут.', 'The ambulance was there in six minutes.')),
    V('w8-wiederbeleben', 'wiederbeleben', ['belebt wieder', 'belebte wieder', 'hat wiederbelebt'], 'B2', 'реанимировать, оживлять', 'to resuscitate, to revive',
      ex('Ein Passant [[hat]] den Mann noch auf der Straße [[wiederbelebt]].', 'Прохожий реанимировал мужчину прямо на улице.', 'A passer-by resuscitated the man there in the street.')),
    V('w8-desinfizieren', 'desinfizieren', ['desinfiziert', 'desinfizierte', 'hat desinfiziert'], 'B2', 'дезинфицировать', 'to disinfect',
      ex('[[Desinfizieren]] Sie sich bitte die Hände.', 'Пожалуйста, продезинфицируйте руки.', 'Please disinfect your hands.')),
    N('w8-bereitschaftsdienst', 'der', 'Bereitschaftsdienst', 'die Bereitschaftsdienste', 'B2', 'дежурство', 'on-call duty',
      ex('Am Wochenende hat Doktor Weber [[Bereitschaftsdienst]].', 'В выходные дежурит доктор Вебер.', 'Doctor Weber is on call at the weekend.'))
  ]});

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    N('w8-gabelstapler', 'der', 'Gabelstapler', 'die Gabelstapler', 'B2', 'вилочный погрузчик', 'forklift truck',
      ex('Für den [[Gabelstapler]] braucht man einen eigenen Schein.', 'Чтобы водить погрузчик, нужны отдельные права.', 'You need a special licence to drive a forklift truck.')),
    N('w8-lagerhalle', 'die', 'Lagerhalle', 'die Lagerhallen', 'B2', 'складское помещение', 'warehouse',
      ex('Die [[Lagerhalle]] ist so groß wie drei Fußballfelder.', 'Склад размером с три футбольных поля.', 'The warehouse is as big as three football pitches.')),
    N('w8-palette', 'die', 'Palette', 'die Paletten', 'B2', 'паллета, поддон; гамма', 'pallet; range',
      ex('Auf jede [[Palette]] passen vierzig Kartons.', 'На один поддон помещается сорок коробок.', 'Each pallet holds forty boxes.')),
    N('w8-spediteur', 'der', 'Spediteur', 'die Spediteure', 'B2', 'экспедитор, транспортная фирма', 'haulier, freight forwarder',
      ex('Der [[Spediteur]] holt die Ware um sieben Uhr ab.', 'Экспедитор заберёт товар в семь часов.', 'The haulier is collecting the goods at seven.')),
    N('w8-lieferant', 'der', 'Lieferant', 'die Lieferanten', 'B2', 'поставщик', 'supplier',
      ex('Wir haben den [[Lieferanten]] gewechselt.', 'Мы сменили поставщика.', 'We’ve changed supplier.')),
    N('w8-ladungssicherung', 'die', 'Ladungssicherung', '', 'B2', 'крепление груза', 'load securing',
      ex('Bei mangelhafter [[Ladungssicherung]] droht ein Bußgeld.', 'За плохо закреплённый груз грозит штраф.', 'You can be fined for a poorly secured load.')),
    N('w8-retoure', 'die', 'Retoure', 'die Retouren', 'B2', 'возврат товара', 'return (of goods)',
      ex('Jedes zweite Paar Schuhe kommt als [[Retoure]] zurück.', 'Каждая вторая пара обуви возвращается обратно.', 'Every second pair of shoes comes back as a return.')),
    N('w8-seefracht', 'die', 'Seefracht', '', 'B2', 'морские перевозки', 'sea freight',
      ex('Per [[Seefracht]] dauert es sechs Wochen, ist aber viel billiger.', 'Морем груз идёт шесть недель, зато намного дешевле.', 'Sea freight takes six weeks but is much cheaper.')),
    N('w8-fuhrpark', 'der', 'Fuhrpark', 'die Fuhrparks', 'B2', 'автопарк', 'vehicle fleet',
      ex('Der gesamte [[Fuhrpark]] wird auf Elektroautos umgestellt.', 'Весь автопарк переводят на электромобили.', 'The entire fleet is being switched to electric cars.')),
    N('w8-versandkosten', 'die', 'Versandkosten', 'die Versandkosten', 'B2', 'стоимость доставки', 'shipping costs',
      ex('Ab fünfzig Euro entfallen die [[Versandkosten]].', 'При заказе от пятидесяти евро доставка бесплатная.', 'There are no shipping costs on orders of fifty euros or more.'), ['Только во множественном числе.', 'Plural only.'])
  ]});

  GT.register({ tab: 'it', topic: 'ops_trades', items: [
    N('w8-bohrmaschine', 'die', 'Bohrmaschine', 'die Bohrmaschinen', 'B2', 'дрель', 'drill',
      ex('Leihst du mir am Samstag deine [[Bohrmaschine]]?', 'Одолжишь мне в субботу дрель?', 'Can you lend me your drill on Saturday?')),
    N('w8-wasserwaage', 'die', 'Wasserwaage', 'die Wasserwaagen', 'B2', 'строительный уровень', 'spirit level',
      ex('Laut [[Wasserwaage]] hängt das Regal schief.', 'По уровню видно, что полка висит криво.', 'According to the spirit level the shelf isn’t straight.')),
    N('w8-dachdecker', 'der', 'Dachdecker', 'die Dachdecker', 'B2', 'кровельщик', 'roofer',
      ex('Bei Sturm dürfen die [[Dachdecker]] nicht aufs Dach.', 'В шторм кровельщикам нельзя на крышу.', 'Roofers aren’t allowed on the roof in a storm.'))
  ]});
})();
