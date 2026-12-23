/* German professional terms C1: more cards for product, documents, IP & corporate law, AI & data, design, hospitality, retail, medicine, logistics, infrastructure and work communication. */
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

  GT.register({ tab: 'it', topic: 'product', items: [
    N('w6-machbarkeitsstudie', 'die', 'Machbarkeitsstudie', 'die Machbarkeitsstudien', 'C1', 'технико-экономическое обоснование', 'feasibility study',
      ex('Die [[Machbarkeitsstudie]] hat drei Monate gedauert.', 'Технико-экономическое обоснование заняло три месяца.', 'The feasibility study took three months.')),
    N('w6-nutzungsstatistik', 'die', 'Nutzungsstatistik', 'die Nutzungsstatistiken', 'C1', 'статистика использования', 'usage statistics',
      ex('Laut [[Nutzungsstatistik]] öffnet kaum jemand das Menü.', 'По статистике использования, меню почти никто не открывает.', 'According to the usage statistics, hardly anyone opens the menu.')),
    N('w6-produktlebenszyklus', 'der', 'Produktlebenszyklus', 'die Produktlebenszyklen', 'C1', 'жизненный цикл продукта', 'product life cycle',
      ex('Am Ende des [[Produktlebenszyklus]] sinkt der Umsatz.', 'В конце жизненного цикла продукта выручка падает.', 'At the end of the product life cycle, sales fall.')),
    N('w6-marktreife', 'die', 'Marktreife', '', 'C1', 'готовность к выходу на рынок', 'market readiness',
      ex('Bis zur [[Marktreife]] fehlt noch ein Jahr.', 'До выхода на рынок нужен ещё год.', 'It is still a year away from being ready for the market.')),
    N('w6-zielkonflikt', 'der', 'Zielkonflikt', 'die Zielkonflikte', 'C1', 'конфликт целей, противоречие между целями', 'trade-off, conflict of objectives',
      ex('Zwischen Tempo und Qualität besteht ein [[Zielkonflikt]].', 'Между скоростью и качеством возникает конфликт целей.', 'There is a trade-off between speed and quality.')),
    V('w6-einstampfen', 'einstampfen', ['stampft ein', 'stampfte ein', 'hat eingestampft'], 'C1', 'свернуть, похоронить (проект)', 'to scrap, to ditch',
      ex('Das Management hat das Projekt [[eingestampft]].', 'Руководство свернуло проект.', 'Management scrapped the project.'), ['разговорное', 'informal'])
  ]});

  GT.register({ tab: 'it', topic: 'bureau_docs', items: [
    N('w6-empfangsbestaetigung', 'die', 'Empfangsbestätigung', 'die Empfangsbestätigungen', 'C1', 'подтверждение получения', 'acknowledgement of receipt',
      ex('Bitte unterschreiben Sie die [[Empfangsbestätigung]].', 'Пожалуйста, распишитесь в получении.', 'Please sign the acknowledgement of receipt.')),
    N('w6-aufbewahrungsfrist', 'die', 'Aufbewahrungsfrist', 'die Aufbewahrungsfristen', 'C1', 'срок хранения (документов)', 'retention period',
      ex('Für Rechnungen gilt eine lange [[Aufbewahrungsfrist]].', 'Для счетов действует длительный срок хранения.', 'A long retention period applies to invoices.')),
    N('w6-geburtsurkunde', 'die', 'Geburtsurkunde', 'die Geburtsurkunden', 'B2', 'свидетельство о рождении', 'birth certificate',
      ex('Für den Antrag brauchen Sie eine [[Geburtsurkunde]].', 'Для заявления нужно свидетельство о рождении.', 'You need a birth certificate for the application.')),
    V('w6-beilegen', 'beilegen', ['legt bei', 'legte bei', 'hat beigelegt'], 'B2', 'приложить (к письму); уладить (спор)', 'to enclose; to settle (a dispute)',
      ex('Ich habe dem Brief eine Kopie [[beigelegt]].', 'Я приложил к письму копию.', 'I have enclosed a copy with the letter.')),
    W('w6-unvollstaendig', 'adj', 'unvollständig', 'B2', 'неполный', 'incomplete',
      ex('Ihr Antrag ist leider [[unvollständig]].', 'К сожалению, ваше заявление неполное.', 'Unfortunately your application is incomplete.')),
    W('w6-formlos', 'adj', 'formlos', 'C1', 'в свободной форме', 'informal, without a set form',
      ex('Ein [[formloser]] Antrag genügt.', 'Достаточно заявления в свободной форме.', 'An informal application is enough.'), ['В языке ведомств: без специального бланка.', 'In official language: no special form is needed.'])
  ]});
  ['b2-recht-vollmacht', 'b1-g2-einschreiben', 'b1-authorities-bescheid'].forEach(function (id) { GT.addMember(id, 'it', 'bureau_docs'); });

  GT.register({ tab: 'it', topic: 'legal_ip', items: [
    N('w6-urheberrechtsverletzung', 'die', 'Urheberrechtsverletzung', 'die Urheberrechtsverletzungen', 'C1', 'нарушение авторских прав', 'copyright infringement',
      ex('Das Hochladen des Films war eine [[Urheberrechtsverletzung]].', 'Загрузка фильма была нарушением авторских прав.', 'Uploading the film was a copyright infringement.')),
    N('w6-einstweilige-verfuegung', 'die', 'einstweilige Verfügung', 'die einstweiligen Verfügungen', 'C1', 'предварительный судебный запрет', '(interim) injunction',
      ex('Der Verlag erwirkte eine [[einstweilige Verfügung]].', 'Издательство добилось предварительного запрета.', 'The publisher obtained an interim injunction.')),
    N('w6-tantieme', 'die', 'Tantieme', 'die Tantiemen', 'C1', 'авторские отчисления, роялти', 'royalty',
      ex('Die Autorin lebt von ihren [[Tantiemen]].', 'Писательница живёт на авторские отчисления.', 'The author lives on her royalties.'), ['обычно во мн. числе', 'usually plural']),
    N('w6-patentinhaber', 'der', 'Patentinhaber', 'die Patentinhaber', 'C1', 'патентообладатель', 'patent holder',
      ex('Der [[Patentinhaber]] verlangt eine Lizenzgebühr.', 'Патентообладатель требует лицензионных отчислений.', 'The patent holder is demanding a licence fee.')),
    N('w6-nachahmerprodukt', 'das', 'Nachahmerprodukt', 'die Nachahmerprodukte', 'C1', 'продукт-подражание, копия', 'imitation product, copycat',
      ex('Billige [[Nachahmerprodukte]] überschwemmen den Markt.', 'Дешёвые копии наводняют рынок.', 'Cheap copycat products are flooding the market.')),
    N('w6-zitatrecht', 'das', 'Zitatrecht', '', 'C1', 'право цитирования', 'right to quote',
      ex('Das [[Zitatrecht]] erlaubt kurze Auszüge.', 'Право цитирования допускает короткие отрывки.', 'The right to quote allows short extracts.')),
    W('w6-urheberrechtlich', 'adj', 'urheberrechtlich', 'C1', 'в области авторского права', 'copyright-related, by copyright',
      ex('Das Foto ist [[urheberrechtlich]] geschützt.', 'Фотография защищена авторским правом.', 'The photo is protected by copyright.'))
  ]});
  ['b1-health-verletzen'].forEach(function (id) { GT.addMember(id, 'it', 'legal_ip'); });

  GT.register({ tab: 'it', topic: 'legal_corporate', items: [
    N('w6-aufsichtsrat', 'der', 'Aufsichtsrat', 'die Aufsichtsräte', 'C1', 'наблюдательный совет', 'supervisory board',
      ex('Der [[Aufsichtsrat]] kontrolliert den Vorstand.', 'Наблюдательный совет контролирует правление.', 'The supervisory board monitors the management board.')),
    N('w6-tochtergesellschaft', 'die', 'Tochtergesellschaft', 'die Tochtergesellschaften', 'C1', 'дочерняя компания', 'subsidiary',
      ex('Die [[Tochtergesellschaft]] sitzt in Wien.', 'Дочерняя компания находится в Вене.', 'The subsidiary is based in Vienna.')),
    N('w6-fusion', 'die', 'Fusion', 'die Fusionen', 'C1', 'слияние', 'merger',
      ex('Nach der [[Fusion]] gab es zwei Personalabteilungen.', 'После слияния осталось два отдела кадров.', 'After the merger there were two HR departments.')),
    N('w6-anteilseigner', 'der', 'Anteilseigner', 'die Anteilseigner', 'C1', 'акционер, владелец доли', 'shareholder',
      ex('Die [[Anteilseigner]] stimmten dem Plan zu.', 'Акционеры одобрили план.', 'The shareholders approved the plan.')),
    N('w6-haftung', 'die', 'Haftung', '', 'C1', 'ответственность (юридическая)', 'liability',
      ex('Für Garderobe übernehmen wir keine [[Haftung]].', 'За вещи в гардеробе мы ответственности не несём.', 'We accept no liability for items left in the cloakroom.')),
    N('w6-unternehmensfuehrung', 'die', 'Unternehmensführung', '', 'C1', 'руководство компанией', 'corporate management, corporate governance',
      ex('Gute [[Unternehmensführung]] braucht klare Regeln.', 'Хорошее управление компанией требует чётких правил.', 'Good corporate governance needs clear rules.')),
    V('w6-liquidieren', 'liquidieren', ['liquidiert', 'liquidierte', 'hat liquidiert'], 'C1', 'ликвидировать (фирму)', 'to wind up, to liquidate',
      ex('Die Firma wurde nach dem Skandal [[liquidiert]].', 'После скандала фирму ликвидировали.', 'The company was wound up after the scandal.'))
  ]});
  ['w5-uebernahme', 'b2-gesellschaft-interessenkonflikt', 'b2-recht-haften'].forEach(function (id) { GT.addMember(id, 'it', 'legal_corporate'); });

  GT.register({ tab: 'it', topic: 'ai_data', items: [
    N('w6-ueberanpassung', 'die', 'Überanpassung', 'die Überanpassungen', 'C1', 'переобучение (модели)', 'overfitting',
      ex('[[Überanpassung]] erkennt man an neuen Daten.', 'Переобучение выявляется на новых данных.', 'Overfitting shows up on new data.')),
    N('w6-stichprobengroesse', 'die', 'Stichprobengröße', 'die Stichprobengrößen', 'C1', 'размер выборки', 'sample size',
      ex('Bei dieser [[Stichprobengröße]] ist alles Zufall.', 'При таком размере выборки всё — случайность.', 'With this sample size everything is down to chance.')),
    N('w6-wahrscheinlichkeitsverteilung', 'die', 'Wahrscheinlichkeitsverteilung', 'die Wahrscheinlichkeitsverteilungen', 'C1', 'распределение вероятностей', 'probability distribution',
      ex('Das Modell liefert eine [[Wahrscheinlichkeitsverteilung]], keine Gewissheit.', 'Модель выдаёт распределение вероятностей, а не точный ответ.', 'The model gives a probability distribution, not a certainty.')),
    N('w6-zeitreihe', 'die', 'Zeitreihe', 'die Zeitreihen', 'C1', 'временной ряд', 'time series',
      ex('Die [[Zeitreihe]] reicht bis 1950 zurück.', 'Временной ряд начинается с 1950 года.', 'The time series goes back to 1950.')),
    N('w6-mittelwert', 'der', 'Mittelwert', 'die Mittelwerte', 'B2', 'среднее значение', 'mean, average',
      ex('Ein Ausreißer verschiebt den [[Mittelwert]].', 'Один выброс сдвигает среднее значение.', 'A single outlier shifts the mean.')),
    V('w6-einspeisen', 'einspeisen', ['speist ein', 'speiste ein', 'hat eingespeist'], 'C1', 'вводить, подавать (данные, ток)', 'to feed in',
      ex('Die Daten werden nachts [[eingespeist]].', 'Данные загружаются ночью.', 'The data is fed in at night.')),
    V('w6-auslesen', 'auslesen', ['liest aus', 'las aus', 'hat ausgelesen'], 'C1', 'считывать (данные)', 'to read out (data)',
      ex('Die Werkstatt hat den Fehlerspeicher [[ausgelesen]].', 'В мастерской считали память ошибок.', 'The garage read out the fault memory.'))
  ]});
  ['b2-medien-verzerrung'].forEach(function (id) { GT.addMember(id, 'it', 'ai_data'); });

  GT.register({ tab: 'it', topic: 'design', items: [
    N('w6-farbverlauf', 'der', 'Farbverlauf', 'die Farbverläufe', 'C1', 'градиент', 'colour gradient',
      ex('Der [[Farbverlauf]] wirkt auf dem Handy unruhig.', 'На телефоне градиент выглядит беспокойно.', 'The gradient looks restless on a phone.')),
    N('w6-gestaltungselement', 'das', 'Gestaltungselement', 'die Gestaltungselemente', 'C1', 'элемент оформления', 'design element',
      ex('Der Kreis ist das wichtigste [[Gestaltungselement]].', 'Главный элемент оформления — круг.', 'The circle is the most important design element.')),
    N('w6-formensprache', 'die', 'Formensprache', 'die Formensprachen', 'C1', 'язык форм, стилистика', 'design language',
      ex('Die [[Formensprache]] erinnert an das Bauhaus.', 'Язык форм напоминает Баухаус.', 'The design language recalls the Bauhaus.')),
    N('w6-strichstaerke', 'die', 'Strichstärke', 'die Strichstärken', 'C1', 'толщина линии', 'line weight, stroke weight',
      ex('Mit dünner [[Strichstärke]] verschwindet das Symbol.', 'При тонкой линии значок теряется.', 'With a thin stroke weight the icon disappears.')),
    W('w6-unaufdringlich', 'adj', 'unaufdringlich', 'C1', 'ненавязчивый', 'unobtrusive',
      ex('Die Hinweise sollen [[unaufdringlich]] bleiben.', 'Подсказки должны оставаться ненавязчивыми.', 'The hints should remain unobtrusive.'))
  ]});
  ['r3-laden-ueberladen', 'w5-zeitlos'].forEach(function (id) { GT.addMember(id, 'it', 'design'); });

  GT.register({ tab: 'it', topic: 'svc_hotel', items: [
    N('w6-auslastungsprognose', 'die', 'Auslastungsprognose', 'die Auslastungsprognosen', 'C1', 'прогноз загрузки', 'occupancy forecast',
      ex('Die [[Auslastungsprognose]] für August ist gut.', 'Прогноз загрузки на август хороший.', 'The occupancy forecast for August is good.')),
    N('w6-beschwerdemanagement', 'das', 'Beschwerdemanagement', '', 'C1', 'работа с жалобами', 'complaints management',
      ex('Gutes [[Beschwerdemanagement]] schützt vor schlechten Bewertungen.', 'Хорошая работа с жалобами защищает от плохих отзывов.', 'Good complaints management protects you from bad reviews.'))
  ]});
  ['b2-d23-nebensaison', 'b1-x27-umbuchen'].forEach(function (id) { GT.addMember(id, 'it', 'svc_hotel'); });

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    N('w6-wareneinsatz', 'der', 'Wareneinsatz', '', 'C1', 'себестоимость продуктов', 'cost of goods, food cost',
      ex('Der [[Wareneinsatz]] liegt bei dreißig Prozent.', 'Затраты на продукты составляют тридцать процентов.', 'Food costs are at thirty per cent.')),
    V('w6-nachschenken', 'nachschenken', ['schenkt nach', 'schenkte nach', 'hat nachgeschenkt'], 'B2', 'подлить', 'to top up, to refill',
      ex('Darf ich Ihnen Wein [[nachschenken]]?', 'Подлить вам вина?', 'May I top up your wine?'))
  ]});
  ['b2-ges-unvertraeglichkeit', 'b1-food-trinkgeld', 'b1-x27-servieren'].forEach(function (id) { GT.addMember(id, 'it', 'svc_gastro'); });

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    N('w6-umtauschfrist', 'die', 'Umtauschfrist', 'die Umtauschfristen', 'B2', 'срок обмена товара', 'exchange period',
      ex('Die [[Umtauschfrist]] beträgt zwei Wochen.', 'Обменять товар можно в течение двух недель.', 'The exchange period is two weeks.')),
    N('w6-eigenmarke', 'die', 'Eigenmarke', 'die Eigenmarken', 'C1', 'собственная торговая марка', 'own brand',
      ex('Die [[Eigenmarke]] schmeckt genauso gut.', 'Продукт собственной марки магазина не хуже на вкус.', 'The own brand tastes just as good.')),
    N('w6-raeumungsverkauf', 'der', 'Räumungsverkauf', 'die Räumungsverkäufe', 'C1', 'распродажа при закрытии', 'clearance sale, closing-down sale',
      ex('Im [[Räumungsverkauf]] kosteten die Lampen die Hälfte.', 'На распродаже перед закрытием лампы стоили вполовину дешевле.', 'In the closing-down sale the lamps were half price.')),
    W('w6-vergriffen', 'adj', 'vergriffen', 'C1', 'распроданный', 'sold out, out of stock',
      ex('Die erste Auflage war sofort [[vergriffen]].', 'Первый тираж разошёлся мгновенно.', 'The first edition sold out at once.'))
  ]});
  ['b2-wirtschaft-lieferengpass', 'b1-food-umtauschen'].forEach(function (id) { GT.addMember(id, 'it', 'svc_retail'); });

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    N('w6-gegenanzeige', 'die', 'Gegenanzeige', 'die Gegenanzeigen', 'C1', 'противопоказание', 'contraindication',
      ex('Schwangerschaft ist eine [[Gegenanzeige]].', 'Беременность — противопоказание.', 'Pregnancy is a contraindication.')),
    N('w6-intensivstation', 'die', 'Intensivstation', 'die Intensivstationen', 'B2', 'реанимация', 'intensive care unit',
      ex('Er lag eine Woche auf der [[Intensivstation]].', 'Он неделю лежал в реанимации.', 'He was in intensive care for a week.')),
    N('w6-betaeubung', 'die', 'Betäubung', 'die Betäubungen', 'C1', 'анестезия, наркоз', 'anaesthesia',
      ex('Der Zahn wird unter örtlicher [[Betäubung]] gezogen.', 'Зуб удаляют под местной анестезией.', 'The tooth is taken out under local anaesthetic.')),
    N('w6-krankheitsbild', 'das', 'Krankheitsbild', 'die Krankheitsbilder', 'C1', 'клиническая картина', 'clinical picture',
      ex('Das [[Krankheitsbild]] ist untypisch.', 'Клиническая картина нетипична.', 'The clinical picture is untypical.')),
    V('w6-einweisen', 'einweisen', ['weist ein', 'wies ein', 'hat eingewiesen'], 'C1', 'направить (в больницу); проинструктировать', 'to admit, to send to hospital; to brief',
      ex('Der Hausarzt hat sie ins Krankenhaus [[eingewiesen]].', 'Семейный врач направил её в больницу.', 'Her GP had her admitted to hospital.')),
    W('w6-verschreibungspflichtig', 'adj', 'verschreibungspflichtig', 'C1', 'рецептурный', 'prescription-only',
      ex('Das Mittel ist [[verschreibungspflichtig]].', 'Это средство отпускается по рецепту.', 'The medicine is prescription-only.'))
  ]});
  ['b2-ges-nebenwirkung', 'b1-health-ueberweisung', 'b2-m3-nachsorge', 'b2-ges-chronisch', 'b2-d23-nuechtern'].forEach(function (id) { GT.addMember(id, 'it', 'med_clinical'); });

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    N('w6-lieferzeit', 'die', 'Lieferzeit', 'die Lieferzeiten', 'B2', 'срок поставки', 'delivery time, lead time',
      ex('Die [[Lieferzeit]] beträgt zurzeit sechs Wochen.', 'Срок поставки сейчас шесть недель.', 'The delivery time is currently six weeks.')),
    N('w6-kuehlkette', 'die', 'Kühlkette', 'die Kühlketten', 'C1', 'холодовая цепь', 'cold chain',
      ex('Die [[Kühlkette]] darf nicht unterbrochen werden.', 'Холодовую цепь нельзя прерывать.', 'The cold chain must not be broken.')),
    N('w6-laderampe', 'die', 'Laderampe', 'die Laderampen', 'C1', 'погрузочная рампа', 'loading bay, loading ramp',
      ex('Der Lkw steht schon an der [[Laderampe]].', 'Грузовик уже стоит у рампы.', 'The lorry is already at the loading bay.')),
    N('w6-zwischenhaendler', 'der', 'Zwischenhändler', 'die Zwischenhändler', 'C1', 'посредник, перекупщик', 'middleman, intermediary',
      ex('Ohne [[Zwischenhändler]] wird der Kaffee billiger.', 'Без посредников кофе дешевле.', 'Without a middleman the coffee gets cheaper.')),
    N('w6-leerfahrt', 'die', 'Leerfahrt', 'die Leerfahrten', 'C1', 'порожний рейс', 'empty run',
      ex('Jede dritte Fahrt ist eine [[Leerfahrt]].', 'Каждый третий рейс — порожний.', 'Every third journey is an empty run.')),
    N('w6-bestellmenge', 'die', 'Bestellmenge', 'die Bestellmengen', 'B2', 'объём заказа', 'order quantity',
      ex('Ab einer [[Bestellmenge]] von hundert Stück gibt es Rabatt.', 'При заказе от ста штук действует скидка.', 'There is a discount on orders of a hundred or more.')),
    V('w6-auslasten', 'auslasten', ['lastet aus', 'lastete aus', 'hat ausgelastet'], 'C1', 'полностью загружать (мощности)', 'to use to capacity',
      ex('Das Lager ist zu neunzig Prozent [[ausgelastet]].', 'Склад загружен на девяносто процентов.', 'The warehouse is at ninety per cent capacity.'))
  ]});
  ['c1-d23-drosseln'].forEach(function (id) { GT.addMember(id, 'it', 'ops_logistics'); });

  GT.register({ tab: 'it', topic: 'infra', items: [
    N('w6-stoeranfaelligkeit', 'die', 'Störanfälligkeit', '', 'C1', 'подверженность сбоям', 'susceptibility to faults',
      ex('Die [[Störanfälligkeit]] steigt mit dem Alter der Anlage.', 'С возрастом установки сбои учащаются.', 'The older the system, the more prone to faults it is.')),
    N('w6-altlast', 'die', 'Altlast', 'die Altlasten', 'C1', 'унаследованная проблема, «наследие»', 'legacy problem, legacy burden',
      ex('Die alte Software ist eine teure [[Altlast]].', 'Старое ПО — дорогое наследство.', 'The old software is an expensive legacy problem.'))
  ]});

  GT.register({ tab: 'it', topic: 'workcomm', items: [
    N('w6-einarbeitungszeit', 'die', 'Einarbeitungszeit', 'die Einarbeitungszeiten', 'B2', 'период ввода в должность', 'training period, settling-in period',
      ex('Die [[Einarbeitungszeit]] dauert drei Monate.', 'Ввод в должность длится три месяца.', 'The settling-in period lasts three months.')),
    N('w6-bearbeitungsstand', 'der', 'Bearbeitungsstand', 'die Bearbeitungsstände', 'C1', 'стадия обработки', 'processing status',
      ex('Wie ist der aktuelle [[Bearbeitungsstand]]?', 'На какой стадии сейчас вопрос?', 'What is the current status?'))
  ]});
})();
