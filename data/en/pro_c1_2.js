/* English professional terms C1: more cards for product, documents, IP & corporate law, AI & data, design, hospitality, retail, medicine and logistics. British spelling. */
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

  GT.register({ tab: 'it', topic: 'product', items: [
    N('en:w6:feasibility-study', 'feasibility study', 'feasibility studies', 'C1', 'технико-экономическое обоснование', 'die Machbarkeitsstudie',
      ex('The [[feasibility study]] killed the project.', 'После технико-экономического обоснования проект закрыли.', 'Die Machbarkeitsstudie bedeutete das Ende des Projekts.')),
    N('en:w6:unique-selling-point', 'unique selling point', 'unique selling points', 'C1', 'уникальное преимущество товара', 'das Alleinstellungsmerkmal',
      ex('Free repairs are our [[unique selling point]].', 'Наше уникальное преимущество — бесплатный ремонт.', 'Kostenlose Reparaturen sind unser Alleinstellungsmerkmal.'), ['Сокращение: USP', 'Abkürzung: USP']),
    N('en:w6:early-adopter', 'early adopter', 'early adopters', 'C1', 'ранний последователь, первый покупатель новинок', 'der Erstanwender, der Early Adopter',
      ex('[[Early adopters]] forgive a lot of bugs.', 'Первые пользователи прощают много багов.', 'Early Adopters verzeihen viele Fehler.')),
    V('en:w6:sunset', 'sunset', ['sunsets', 'sunset', 'sunset'], 'C1', 'постепенно закрыть (продукт)', 'auslaufen lassen',
      ex('We plan to [[sunset]] the old app in May.', 'Старое приложение мы планируем закрыть в мае.', 'Wir wollen die alte App im Mai auslaufen lassen.'), ['деловой жаргон', 'Business-Jargon']),
    V('en:w6:streamline', 'streamline', ['streamlines', 'streamlined', 'streamlined'], 'C1', 'упростить, оптимизировать (процесс)', 'verschlanken, straffen',
      ex('We need to [[streamline]] the checkout.', 'Нужно упростить оформление заказа.', 'Wir müssen den Bezahlvorgang straffen.')),
    W('en:w6:scalable', 'adj', 'scalable', 'C1', 'масштабируемый', 'skalierbar',
      ex('The idea is good but not [[scalable]].', 'Идея хорошая, но не масштабируется.', 'Die Idee ist gut, aber nicht skalierbar.')),
    N('en:w6:proof-of-concept', 'proof of concept', 'proofs of concept', 'C1', 'проверка концепции', 'der Machbarkeitsnachweis',
      ex('We built a [[proof of concept]] in two weeks.', 'За две недели мы сделали пробную версию, чтобы проверить идею.', 'Wir haben in zwei Wochen einen Machbarkeitsnachweis gebaut.'))
  ]});

  GT.register({ tab: 'it', topic: 'bureau_docs', items: [
    N('en:w6:proof-of-address', 'proof of address', '', 'B2', 'подтверждение адреса', 'der Adressnachweis',
      ex('A gas bill counts as [[proof of address]].', 'Счёт за газ считается подтверждением адреса.', 'Eine Gasrechnung gilt als Adressnachweis.')),
    N('en:w6:next-steps', 'next steps', 'next steps', 'C1', 'дальнейшие действия', 'die nächsten Schritte',
      ex('The letter explains the [[next steps]].', 'В письме объясняется, что делать дальше.', 'Der Brief erklärt die nächsten Schritte.')),
    N('en:w6:signatory', 'signatory', 'signatories', 'C1', 'подписант', 'der Unterzeichner',
      ex('Both [[signatories]] must be present.', 'Обе подписывающие стороны должны присутствовать.', 'Beide Unterzeichner müssen anwesend sein.')),
    V('en:w6:countersign', 'countersign', ['countersigns', 'countersigned', 'countersigned'], 'C1', 'подписать вторым, заверить подписью', 'gegenzeichnen',
      ex('Your manager has to [[countersign]] the form.', 'Форму должен подписать и ваш начальник.', 'Ihre Vorgesetzte muss das Formular gegenzeichnen.')),
    V('en:w6:expedite', 'expedite', ['expedites', 'expedited', 'expedited'], 'C1', 'ускорить (рассмотрение)', 'beschleunigen',
      ex('You can pay to [[expedite]] the application.', 'За ускоренное рассмотрение можно доплатить.', 'Gegen Gebühr wird der Antrag beschleunigt bearbeitet.')),
    W('en:w6:legible', 'adj', 'legible', 'B2', 'разборчивый', 'leserlich',
      ex('Make sure your handwriting is [[legible]].', 'Пишите, пожалуйста, разборчиво.', 'Achten Sie auf eine leserliche Schrift.')),
    W('en:w6:in-triplicate', 'adv', 'in triplicate', 'C1', 'в трёх экземплярах', 'in dreifacher Ausfertigung',
      ex('Everything had to be filled in [[in triplicate]].', 'Всё надо было заполнять в трёх экземплярах.', 'Alles musste in dreifacher Ausfertigung ausgefüllt werden.'))
  ]});
  ['en:utility-bill:n:main'].forEach(function (id) { GT.addMember(id, 'it', 'bureau_docs'); });

  GT.register({ tab: 'it', topic: 'legal_ip', items: [
    V('en:w6:infringe', 'infringe', ['infringes', 'infringed', 'infringed'], 'C1', 'нарушать (права)', 'verletzen (Rechte)',
      ex('The advert [[infringes]] our copyright.', 'Реклама нарушает наше авторское право.', 'Die Werbung verletzt unser Urheberrecht.'), ['infringe (on) something', 'infringe (on) something: gegen etwas verstoßen']),
    N('en:w6:patent-holder', 'patent holder', 'patent holders', 'C1', 'патентообладатель', 'der Patentinhaber',
      ex('The [[patent holder]] is suing three rivals.', 'Патентообладатель судится с тремя конкурентами.', 'Der Patentinhaber verklagt drei Konkurrenten.')),
    N('en:w6:knock-off', 'knock-off', 'knock-offs', 'C1', 'подделка, дешёвая копия', 'das Plagiat, die billige Kopie',
      ex('The bag is a cheap [[knock-off]].', 'Сумка — дешёвая подделка.', 'Die Tasche ist eine billige Kopie.'), ['разговорное', 'umgangssprachlich']),
    V('en:w6:counterfeit', 'counterfeit', ['counterfeits', 'counterfeited', 'counterfeited'], 'C1', 'подделывать', 'fälschen',
      ex('The gang [[counterfeited]] football shirts.', 'Банда подделывала футбольные майки.', 'Die Bande fälschte Fußballtrikots.')),
    W('en:w6:patent-pending', 'phrase', 'patent pending', 'C1', 'патент заявлен', 'Patent angemeldet',
      ex('The box says “[[patent pending]]”.', 'На коробке написано «патент заявлен».', 'Auf der Schachtel steht „Patent angemeldet“.')),
    N('en:w6:prior-written-consent', 'prior written consent', '', 'C1', 'предварительное письменное согласие', 'die vorherige schriftliche Zustimmung',
      ex('No copying without [[prior written consent]].', 'Копирование без предварительного письменного согласия запрещено.', 'Vervielfältigung nur mit vorheriger schriftlicher Zustimmung.')),
    W('en:w6:licensed', 'adj', 'licensed', 'C1', 'лицензированный', 'lizenziert',
      ex('Only [[licensed]] software may be installed.', 'Устанавливать можно только лицензионное ПО.', 'Es darf nur lizenzierte Software installiert werden.'))
  ]});

  GT.register({ tab: 'it', topic: 'legal_corporate', items: [
    N('en:w6:subsidiary', 'subsidiary', 'subsidiaries', 'C1', 'дочерняя компания', 'die Tochtergesellschaft',
      ex('The [[subsidiary]] is registered in Ireland.', 'Дочерняя компания зарегистрирована в Ирландии.', 'Die Tochtergesellschaft ist in Irland registriert.')),
    N('en:w6:parent-company', 'parent company', 'parent companies', 'C1', 'материнская компания', 'die Muttergesellschaft',
      ex('The [[parent company]] covered the losses.', 'Убытки покрыла материнская компания.', 'Die Muttergesellschaft deckte die Verluste.')),
    N('en:w6:supervisory-board', 'supervisory board', 'supervisory boards', 'C1', 'наблюдательный совет', 'der Aufsichtsrat',
      ex('German firms often have a [[supervisory board]].', 'У немецких фирм часто есть наблюдательный совет.', 'Deutsche Firmen haben oft einen Aufsichtsrat.')),
    N('en:w6:shell-company', 'shell company', 'shell companies', 'C1', 'фирма-пустышка, подставная компания', 'die Briefkastenfirma',
      ex('The money went through a [[shell company]].', 'Деньги прошли через подставную фирму.', 'Das Geld lief über eine Briefkastenfirma.')),
    N('en:w6:joint-venture', 'joint venture', 'joint ventures', 'C1', 'совместное предприятие', 'das Gemeinschaftsunternehmen, das Joint Venture',
      ex('They set up a [[joint venture]] in India.', 'Они создали совместное предприятие в Индии.', 'Sie gründeten ein Gemeinschaftsunternehmen in Indien.')),
    N('en:w6:quorum', 'quorum', 'quorums', 'C1', 'кворум', 'die Beschlussfähigkeit',
      ex('Without a [[quorum]] we can’t vote.', 'Без кворума голосовать нельзя.', 'Ohne Beschlussfähigkeit können wir nicht abstimmen.')),
    V('en:w6:divest', 'divest', ['divests', 'divested', 'divested'], 'C1', 'избавляться от активов, продать долю', 'veräußern, abstoßen',
      ex('The group will [[divest]] its media arm.', 'Группа избавится от медиабизнеса.', 'Der Konzern wird seine Mediensparte abstoßen.')),
    N('en:w6:annual-general-meeting', 'annual general meeting', 'annual general meetings', 'C1', 'ежегодное собрание акционеров', 'die Jahreshauptversammlung',
      ex('Angry shareholders spoke at the [[annual general meeting]].', 'На годовом собрании выступали рассерженные акционеры.', 'Auf der Jahreshauptversammlung sprachen verärgerte Aktionäre.'), ['Сокращение: AGM', 'Abkürzung: AGM'])
  ]});
  ['en:vf:n:takeover', 'en:vf4:wind-up'].forEach(function (id) { GT.addMember(id, 'it', 'legal_corporate'); });

  GT.register({ tab: 'it', topic: 'ai_data', items: [
    N('en:w6:time-series', 'time series', 'time series', 'C1', 'временной ряд', 'die Zeitreihe',
      ex('The [[time series]] covers sixty years.', 'Временной ряд охватывает шестьдесят лет.', 'Die Zeitreihe umfasst sechzig Jahre.')),
    N('en:w6:probability', 'probability', 'probabilities', 'B2', 'вероятность', 'die Wahrscheinlichkeit',
      ex('The model gives a [[probability]], not an answer.', 'Модель даёт вероятность, а не ответ.', 'Das Modell liefert eine Wahrscheinlichkeit, keine Antwort.')),
    N('en:w6:confounding-factor', 'confounding factor', 'confounding factors', 'C1', 'искажающий фактор', 'der Störfaktor',
      ex('Age is an obvious [[confounding factor]].', 'Возраст — очевидный искажающий фактор.', 'Das Alter ist ein offensichtlicher Störfaktor.')),
    N('en:w6:black-box', 'black box', 'black boxes', 'C1', '«чёрный ящик»', 'die Blackbox',
      ex('For most users the system is a [[black box]].', 'Для большинства пользователей система — чёрный ящик.', 'Für die meisten Nutzer ist das System eine Blackbox.')),
    V('en:w6:skew', 'skew', ['skews', 'skewed', 'skewed'], 'C1', 'искажать (результат)', 'verzerren',
      ex('One huge order [[skewed]] the average.', 'Один огромный заказ исказил среднее.', 'Ein Riesenauftrag hat den Durchschnitt verzerrt.')),
    W('en:w6:statistically-significant', 'adj', 'statistically significant', 'C1', 'статистически значимый', 'statistisch signifikant',
      ex('The difference is not [[statistically significant]].', 'Разница статистически незначима.', 'Der Unterschied ist nicht statistisch signifikant.'))
  ]});
  ['en-b2s-correl'].forEach(function (id) { GT.addMember(id, 'it', 'ai_data'); });

  GT.register({ tab: 'it', topic: 'design', items: [
    N('en:w6:gradient', 'gradient', 'gradients', 'C1', 'градиент', 'der Farbverlauf',
      ex('The [[gradient]] makes the text hard to read.', 'Из-за градиента текст плохо читается.', 'Durch den Farbverlauf ist der Text schwer zu lesen.')),
    N('en:w6:affordance', 'affordance', 'affordances', 'C1', 'подсказка о способе использования (в дизайне)', 'der Aufforderungscharakter, die Affordanz',
      ex('A handle is an [[affordance]] for pulling.', 'Ручка подсказывает, что нужно тянуть.', 'Ein Griff zeigt, dass man ziehen soll.')),
    N('en:w6:eye-catcher', 'eye-catcher', 'eye-catchers', 'C1', 'броская деталь', 'der Blickfang',
      ex('The red chair is the [[eye-catcher]] of the room.', 'Красное кресло — главный акцент комнаты.', 'Der rote Sessel ist der Blickfang des Zimmers.')),
    V('en:w6:crop', 'crop', ['crops', 'cropped', 'cropped'], 'B2', 'кадрировать, обрезать', 'zuschneiden',
      ex('Could you [[crop]] the photo a little tighter?', 'Можешь обрезать фото чуть плотнее?', 'Kannst du das Foto etwas enger zuschneiden?')),
    W('en:w6:sleek', 'adj', 'sleek', 'C1', 'элегантный, обтекаемый', 'elegant, schnittig',
      ex('The phone has a [[sleek]] metal case.', 'У телефона элегантный металлический корпус.', 'Das Handy hat ein elegantes Metallgehäuse.')),
    W('en:w6:pixelated', 'adj', 'pixelated', 'C1', 'пикселизированный, «в квадратиках»', 'verpixelt',
      ex('The logo looks [[pixelated]] on big screens.', 'На больших экранах логотип распадается на пиксели.', 'Auf großen Bildschirmen wirkt das Logo verpixelt.'))
  ]});
  ['en:w5:timeless'].forEach(function (id) { GT.addMember(id, 'it', 'design'); });

  GT.register({ tab: 'it', topic: 'svc_hotel', items: [
    N('en:w6:turndown-service', 'turndown service', '', 'C1', 'вечерняя подготовка номера', 'der Abendservice (Bett aufdecken)',
      ex('The suite comes with [[turndown service]].', 'В люксе вечером готовят постель ко сну.', 'In der Suite wird abends das Bett aufgedeckt.')),
    V('en:w6:accommodate', 'accommodate', ['accommodates', 'accommodated', 'accommodated'], 'B2', 'разместить; пойти навстречу', 'unterbringen; entgegenkommen',
      ex('The hotel can [[accommodate]] two hundred guests.', 'Отель может разместить двести гостей.', 'Das Hotel kann zweihundert Gäste unterbringen.')),
    W('en:w6:pet-friendly', 'adj', 'pet-friendly', 'B2', 'где можно с животными', 'haustierfreundlich',
      ex('Is the hotel [[pet-friendly]]?', 'В этот отель можно с животными?', 'Sind im Hotel Haustiere willkommen?'))
  ]});
  ['en:w6:amenity'].forEach(function (id) { GT.addMember(id, 'it', 'svc_hotel'); });

  GT.register({ tab: 'it', topic: 'svc_gastro', items: [
    N('en:w6:signature-dish', 'signature dish', 'signature dishes', 'C1', 'фирменное блюдо', 'das Gericht, für das ein Lokal bekannt ist',
      ex('Fish pie is their [[signature dish]].', 'Их фирменное блюдо — рыбная запеканка.', 'Der Fischauflauf ist ihre Spezialität.')),
    V('en:w6:garnish', 'garnish', ['garnishes', 'garnished', 'garnished'], 'C1', 'украшать (блюдо)', 'garnieren',
      ex('[[Garnish]] the soup with fresh parsley.', 'Украсьте суп свежей петрушкой.', 'Garnieren Sie die Suppe mit frischer Petersilie.')),
    W('en:w6:understaffed', 'adj', 'understaffed', 'B2', 'с нехваткой персонала', 'unterbesetzt',
      ex('The kitchen is hopelessly [[understaffed]].', 'На кухне катастрофически не хватает людей.', 'Die Küche ist hoffnungslos unterbesetzt.')),
    W('en:w6:lukewarm', 'adj', 'lukewarm', 'C1', 'едва тёплый; прохладный (отзыв)', 'lauwarm',
      ex('The soup arrived [[lukewarm]].', 'Суп принесли едва тёплым.', 'Die Suppe kam lauwarm an den Tisch.'))
  ]});
  ['en:more:leftovers'].forEach(function (id) { GT.addMember(id, 'it', 'svc_gastro'); });

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    N('en:w6:clearance-sale', 'clearance sale', 'clearance sales', 'C1', 'распродажа остатков', 'der Räumungsverkauf',
      ex('I bought the sofa in a [[clearance sale]].', 'Диван я купил на распродаже.', 'Das Sofa habe ich im Räumungsverkauf gekauft.')),
    N('en:w6:own-brand', 'own brand', 'own brands', 'C1', 'собственная марка магазина', 'die Eigenmarke',
      ex('The supermarket’s [[own brand]] is half the price.', 'Собственная марка супермаркета вдвое дешевле.', 'Die Eigenmarke des Supermarkts kostet die Hälfte.')),
    N('en:w6:impulse-buy', 'impulse buy', 'impulse buys', 'C1', 'импульсивная покупка', 'der Spontankauf',
      ex('The guitar was an [[impulse buy]].', 'Гитара была импульсивной покупкой.', 'Die Gitarre war ein Spontankauf.')),
    N('en:w6:footfall', 'footfall', '', 'C1', 'проходимость, поток посетителей', 'die Besucherfrequenz',
      ex('[[Footfall]] drops when it rains.', 'В дождь поток покупателей падает.', 'Bei Regen kommen weniger Kunden.')),
    N('en:w6:shoplifter', 'shoplifter', 'shoplifters', 'B2', 'магазинный вор', 'der Ladendieb',
      ex('The [[shoplifter]] hid a cheese under his hat.', 'Магазинный вор спрятал сыр под шляпой.', 'Der Ladendieb versteckte einen Käse unter dem Hut.')),
    V('en:w6:sell-out', 'sell out', ['sells out', 'sold out', 'sold out'], 'B2', 'распродать(ся)', 'ausverkauft sein',
      ex('The tickets [[sold out]] within an hour.', 'Билеты разошлись за час.', 'Die Karten waren innerhalb einer Stunde ausverkauft.'))
  ]});

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    N('en:w6:aftercare', 'aftercare', '', 'C1', 'уход после лечения', 'die Nachsorge',
      ex('The clinic offers excellent [[aftercare]].', 'В клинике прекрасно наблюдают после лечения.', 'Die Klinik bietet eine ausgezeichnete Nachsorge.')),
    N('en:w6:prognosis', 'prognosis', 'prognoses', 'C1', 'прогноз (болезни)', 'die Prognose',
      ex('The [[prognosis]] is better than we feared.', 'Прогноз лучше, чем мы опасались.', 'Die Prognose ist besser als befürchtet.')),
    N('en:w6:bedsore', 'bedsore', 'bedsores', 'C1', 'пролежень', 'die Druckstelle, der Dekubitus',
      ex('Turning patients prevents [[bedsores]].', 'Чтобы не было пролежней, больных переворачивают.', 'Regelmäßiges Umlagern verhindert Druckstellen.')),
    N('en:w6:swab', 'swab', 'swabs', 'C1', 'мазок; тампон', 'der Abstrich; der Tupfer',
      ex('The nurse took a throat [[swab]].', 'Медсестра взяла мазок из горла.', 'Die Pflegerin machte einen Rachenabstrich.')),
    V('en:w6:sedate', 'sedate', ['sedates', 'sedated', 'sedated'], 'C1', 'дать успокоительное', 'ruhigstellen, sedieren',
      ex('They had to [[sedate]] him before the scan.', 'Перед обследованием ему пришлось дать успокоительное.', 'Vor der Untersuchung musste er sediert werden.'))
  ]});
  ['en:side-effect:n:main', 'en:d23:anaesthetic', 'en:d23:contagious', 'en-b2hl-chronic'].forEach(function (id) { GT.addMember(id, 'it', 'med_clinical'); });

  GT.register({ tab: 'it', topic: 'ops_logistics', items: [
    N('en:w6:middleman', 'middleman', 'middlemen', 'C1', 'посредник', 'der Zwischenhändler',
      ex('Buying direct cuts out the [[middleman]].', 'При прямой покупке обходишься без посредника.', 'Beim Direktkauf spart man sich den Zwischenhändler.')),
    N('en:w6:freight', 'freight', '', 'C1', 'груз, фрахт', 'die Fracht',
      ex('Most [[freight]] still goes by road.', 'Большую часть грузов по-прежнему возят машинами.', 'Die meiste Fracht wird noch immer auf der Straße transportiert.')),
    N('en:w6:pallet', 'pallet', 'pallets', 'C1', 'поддон, паллета', 'die Palette',
      ex('The [[pallets]] are stacked four high.', 'Поддоны сложены в четыре яруса.', 'Die Paletten sind vierfach gestapelt.')),
    N('en:w6:shortfall', 'shortfall', 'shortfalls', 'C1', 'нехватка, недопоставка', 'der Fehlbetrag, das Defizit',
      ex('There was a [[shortfall]] of two hundred boxes.', 'Не хватило двухсот коробок.', 'Es fehlten zweihundert Kisten.')),
    V('en:w6:stockpile', 'stockpile', ['stockpiles', 'stockpiled', 'stockpiled'], 'C1', 'запасать, накапливать', 'horten, Vorräte anlegen',
      ex('Shops [[stockpiled]] goods before the strike.', 'Перед забастовкой магазины запасались товаром.', 'Vor dem Streik legten die Läden Vorräte an.')),
    W('en:w6:out-of-stock', 'adj', 'out of stock', 'B2', 'нет в наличии', 'nicht vorrätig, ausverkauft',
      ex('The blue model is [[out of stock]].', 'Синей модели нет в наличии.', 'Das blaue Modell ist nicht vorrätig.')),
    W('en:w6:just-in-time', 'adj', 'just-in-time', 'C1', '«точно в срок» (о поставках)', 'just in time, bedarfsgerecht',
      ex('[[Just-in-time]] delivery leaves no room for delays.', 'Поставки «точно в срок» не терпят задержек.', 'Just-in-time-Lieferungen lassen keinen Raum für Verspätungen.'))
  ]});
})();
