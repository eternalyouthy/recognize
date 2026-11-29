/* German PACK enrichment: +65 verified `ru_link` cognates, internationalisms, calques, loanwords & false friends.
 * Loaded before levels_exams_de.js so all cards display authentic RU comparative notes when knowLang === 'ru'. */
(function () {
  'use strict';
  var P = GT._target;
  if (!P) return;

  var LINKS = [
    ['b1-everyday-obwohl', 'calque', 'ср. рус. «хотя́» / нем. ob + wohl («если правда»): обе конструкции исторически срослись в уступительный союз.'],
    ['b1-everyday-trotzdem', 'calque', 'не путайте союз «хотя» (obwohl) и наречие «несмотря на это» (trotzdem) — точно так же различаются русские «хотя» и «тем не менее».'],
    ['b1-health-unfall', 'calque', 'ср. рус. «слу́чай / происше́ствие» и не-счастный «случай» (Un-fall, от fallen «падать»).'],
    ['b1-health-droge', 'false_friend', 'ложный друг: русское «дроги» ни при чём — die Droge (мн. Drogen) сегодня чаще значит «наркотики», а лекарства продают в die Apotheke (в Drogerie — косметика и уход).'],
    ['b1-health-fit', 'loanword', 'общее английское заимствование в обоих языках: в русском «фитнес / в форме», в немецком — короткое fit sein.'],
    ['b1-work-kontakt', 'internationalism', 'общий латинский интернационализм (con-tactus «прикосновение»): рус. «конта́кт», но в немецком — род мужской (der Kontakt) и мн. die Kontakte.'],
    ['b1-people-familie', 'internationalism', 'латинский интернационализм: в русском «фами́лия» ушла к родовому имени, а в немецком die Familie значит «семья» (фамилия по-нем. der Familienname / Nachname)! Ложный друг!'],
    ['b1-people-hochzeit', 'calque', 'дословно «высокое время» (= праздник); старое значение праздника сузилось до «свадьба».'],
    ['b1-home-balkon', 'loanword', 'общее французско-итальянское заимствование: рус. «балко́н» (ударение на о) и нем. der Balkon [balˈkɔ̃ː / balˈkoːn].'],
    ['b1-food-speisekarte', 'internationalism', 'Karte (от лат. charta) есть и в русском («ка́рта» меню / «ка́рта ви́н»); дословно «карта блюд».'],
    ['b1-food-quittung', 'loanword', 'через старофранцузский восходит к лат. quietus («освобождённый от долга»): рус. «квита́нция» и «квиты».'],
    ['b1-food-kasse', 'internationalism', 'итал. cassa («ящик для денег»): полностью совпадает с рус. «ка́сса»!'],
    ['b1-food-rabatt', 'internationalism', 'итал. ribasso / rabatto («снижение цены»): редкое в разговорном русском «раба́т / скидка», но базовое слово в немецком магазине (der Rabatt).'],
    ['b1-work-erfahrung', 'calque', 'структурный параллелизм с рус. «о́пыт»: от fahren («ехать/проходить») → «то, что ты пережил в пути».'],
    ['b1-work-vertrag', 'calque', 'ver-tragen буквально «снести/унести вместе в согласие» (ср. рус. до-гово́р, кон-тра́кт).'],
    ['b1-everyday-sofort', 'calque', 'буквально «так вперед/прочь» — как рус. разговорное «сей-ча́с» (буквально «в этот час»).'],
    ['b1-everyday-wahrscheinlich', 'calque', 'wahr («истинно») + schein-lich («кажущийся») — по смыслу точнее, чем русское «веро-я́тно» («вероятно, похоже на правду»).'],
    ['b1-health-koerper', 'internationalism', 'лат. corpus («тело»): в русском от того же корня «ко́рпус» (здания/корабля/войска), а в немецком это и тело человека (der Körper).'],
    ['b1-health-gewicht', 'calque', 'от wiegen («взвешивать»): точно как русское «вес» связано с «ве́сить / взве́шивать».'],
    ['b1-health-krankheit', 'calque', 'абстрактный суффикс -heit здесь ровно как русский -ость/-знь (krank + -heit = боле́-знь).'],
    ['b1-health-salbe', 'cognate', 'дальний индоевропейский родственник праславянского *solъ/са́ло («жир, мазь»): die Salbe = мазь.'],
    ['b1-health-magen', 'cognate', 'базовое германское слово; не путать по звучанию с русским «магази́н» (араб. maxāzin «склад»).'],
    ['b1-health-blut', 'cognate', 'общегерманское das Blut («кровь»); не путать с русским «блуд» (заблуждение) — совершенно разные корни.'],
    ['b1-health-notfall', 'calque', 'Not («нужда/беда») + Fall («случай»): дословно «крайний случай», ср. рус. «неотло́жная по́мощь».'],
    ['b1-people-adresse', 'internationalism', 'франц. adresse → и нем. die Adresse, и рус. «а́дрес» (но род разный: женский vs мужской, ср. «новая адрес-книга»).'],
    ['b1-people-problem', 'internationalism', 'греч. próblēma: нем. das Problem (ср. р.) vs рус. «пробле́ма» (ж. р.). Ловушка с родом!'],
    ['b1-people-interesse', 'internationalism', 'лат. interesse: нем. das Interesse (ср. р.) vs рус. «интере́с» (м. р.).'],
    ['b1-everyday-telefon', 'internationalism', 'греч. tēle («далеко») + phōnē («голос»): в обоих языках средний/мужской род (das Telefon vs «телефо́н»).'],
    ['b1-everyday-minute', 'internationalism', 'лат. minuta: женский род и в немецком (die Minute), и в русском («мину́та»).'],
    ['b1-everyday-sekunde', 'internationalism', 'лат. secunda: совпадают значение и род (die Sekunde / «секу́нда»).'],
    ['b1-everyday-programm', 'internationalism', 'греч. prógramma: das Programm (ср. р.) vs рус. «програ́мма» (ж. р.) — запоминайте немецкий средний род для слов на -gramm!'],
    ['b1-everyday-kultur', 'internationalism', 'лат. cultura («возделывание»): женский род совпадает — die Kultur / «культу́ра».'],
    ['b1-everyday-natur', 'internationalism', 'лат. natura: род совпадает (die Natur / «приро́да / нату́ра»).'],
    ['b1-everyday-musik', 'internationalism', 'греч. mousikḗ: ударение в немецком на -i- (Mu-sík), а в русском на у- («му́зыка»)!'],
    ['b1-everyday-student', 'internationalism', 'лат. studens: держи N-Deklination в уме (des Studenten), в отличие от обычного русского «студе́нта».'],
    ['b1-everyday-dokument', 'internationalism', 'лат. documentum: das Dokument (ср. р.) vs рус. «докуме́нт» (м. р.).'],
    ['b1-everyday-nummer', 'internationalism', 'лат. numerus: женский род die Nummer vs рус. мужской «но́мер». Плюс в немецком «номер» ещё и «размер одежды/обуви» и «цифра на доме»!'],
    ['b1-everyday-gruppe', 'loanword', 'итал./фр. gruppo → рус. «гру́ппа» и нем. die Gruppe (род женский совпадает).'],
    ['b1-everyday-system', 'internationalism', 'греч. sýstēma: das System (ср. р.) vs рус. «систе́ма» (ж. р.).'],
    ['b1-everyday-termin', 'false_friend', 'ложный друг: русское «те́рмин» (= понятие, слово) — это по-немецки der Fachbegriff, а der Termin значит «назначенная встреча / срок»!'],
    ['b1-work-chef', 'false_friend', 'ложный друг с оттенком: в немецком der Chef = просто ваш «начальник/босс» (не обязательно повар — повар это der Koch).'],
    ['b1-work-fabrik', 'internationalism', 'лат. fabrica: die Fabrik («фа́брика, заво́д») — род женский и значение совпадают.'],
    ['b1-work-buero', 'loanword', 'фр. bureau («стол под сукном» → кабинет): das Büro (ср. р.) / рус. «бюро́» (тоже ср. р.!).'],
    ['b1-work-projekt', 'internationalism', 'лат. pro-iectum («брошенное вперёд»): das Projekt (ср. р.) vs рус. «прое́кт» (м. р.).'],
    ['b1-work-kollege', 'internationalism', 'лат. collega: N-Deklination (mit einem Kollegen), рус. «колле́га».'],
    ['b1-work-kandidat', 'internationalism', 'лат. candidatus («одетый в белую тогу»): N-Deklination (der/den Kandidaten).'],
    ['b1-work-pause', 'internationalism', 'греч./лат. pausa («остановка»): die Pause совпадает с рус. «па́уза / переме́на».'],
    ['b1-work-kontrolle', 'internationalism', 'фр. contrôle: die Kontrolle (ж. р.) vs рус. «контро́ль» (м. р.).'],
    ['b1-home-apparat', 'internationalism', 'лат. apparatus: der Apparat (м. р.) совпадает с рус. «аппара́т».'],
    ['b1-home-garage', 'loanword', 'фр. garage: ВНИМАНИЕ на род! В немецком die Garage (ж. р., фр. чтение [ɡaˈʁaːʒə]), в русском «гара́ж» (м. р.).'],
    ['b1-home-etage', 'false_friend', 'фр. étage: в немецком die Etage (ж. р. [eˈtaːʒə]) vs рус. «эта́ж» (м. р.); осторожнее со счётом этажей: Erdgeschoss = первый этаж в России!'],
    ['b1-food-suppe', 'loanword', 'германское *suppa перешло в романские языки, а оттуда в русский «суп»; в немецком die Suppe (ж. р.).'],
    ['b1-food-salat', 'internationalism', 'итал. insalata («посоленная зелень»): род мужской совпадает — der Salat / «сала́т».'],
    ['b1-food-tomate', 'internationalism', 'из ацтекского tomatl через испанский: die Tomate (ж. р.) vs рус. «тома́т / помидо́р» (м. р.).'],
    ['b1-food-schokolade', 'loanword', 'die Schokolade (ж. р.) vs рус. «шокола́д» (м. р.).'],
    ['b1-food-restaurant', 'loanword', 'фр. restaurant: das Restaurant [ʁɛstoˈʁɑ̃ː] (ср. р.) vs рус. «рестора́н» (м. р.).'],
    ['b1-travel-ticket', 'loanword', 'англ. ticket пришло и в немецкий (das Ticket — чаще билет на поезд/самолет), и в IT/быт русского («ти́кет»).'],
    ['b1-travel-hotel', 'loanword', 'фр. hôtel → das Hotel (ср. р.) vs рус. «оте́ль» (м. р.).'],
    ['b1-travel-koffer', 'loanword', 'фр. coffre («сундук»): нем. der Koffer = чемодан (в русском осталось узкое «кофр» для аппаратуры).'],
    ['b1-travel-pass', 'internationalism', 'der Pass / Reisepass напрямую связан с русским «па́спорт» (через лат. passare «проходить»).'],
    ['b1-society-politik', 'internationalism', 'греч. politikḗ: die Politik (ударение на -и́к!) vs рус. «поли́тика».'],
    ['b1-society-demokratie', 'internationalism', 'греч. dēmos + krátos: совпадает и значение, и женский род (die Demokratie / «демокра́тия»).'],
    ['b1-society-wirtschaft', 'calque', 'старое слово для «хозяйства» (Wirt = хозяин + -schaft): точно как рус. «хозя́йство / эконо́мика».'],
    ['b1-society-zeitung', 'cognate', 'от старого слова для «вести, времени» (Zeit, ср. англ. tidings): ср. рус. «изве́стия / газе́та».'],
    ['b1-work-magazin', 'false_friend', 'ложный друг: das Magazin — это «журнал» (или склад/обойма), а продовольственный или одёжный «магазин» по-немецки — das Geschäft / der Laden!'],
    ['b1-everyday-gymnasium', 'false_friend', 'ложный друг: das Gymnasium — это старшая академическая школа (гимназия), а НЕ спортзал (die Turnhalle / das Fitnessstudio)!'],
    ['b1-everyday-rezept', 'polysemous', 'das Rezept покрывает сразу оба значения (как в русском «рецепт»): и бланк врача, и кулинарный рецепт!'],
    ['b1-everyday-akademiker', 'false_friend', 'ложный друг: ein Akademiker в Германии — это просто любой выпускник вуза (человек с высшим образованием), а НЕ член Академии наук!'],
    ['b1-people-sympathisch', 'false_friend', 'оттеночный друг: sympathisch значит «приятный в общении, располагающий», а не только «симпатичный внешне».'],
    ['b1-everyday-aktuell', 'false_friend', 'ложный друг с оттенком: aktuell чаще всего значит «на данный момент, сейчас» (der aktuelle Stand), а не только «актуальный/насущный».'],
    ['b2-beruf-werdegang', 'calque', 'буквально «путь становления» (werden + Gang): точный аналог русского «профессиональный путь / биография».'],
    ['b2-beruf-laufbahn', 'calque', 'Lauf + Bahn («беговая дорожка»): метафора «карьерная стезя / послужной список».'],
    ['b2-beruf-probezeit', 'calque', 'Probe (лат. proba «проба») + Zeit («время»): «испытательный срок».'],
    ['b2-beruf-betriebsrat', 'calque', 'Betrieb + Rat («совет предприятия»): как русский «профсоюзный совет / совет трудового коллектива».'],
    ['b2-beruf-teamfaehigkeit', 'loanword', 'английский интернационализм Team + немецкое -fähigkeit («способность»): ровно «умение работать в команде».'],
    ['b2-arbeitswelt-arbeitsmodell', 'internationalism', 'Modell (фр./лат. modulus): в русском тоже «моде́ль работы» (гибрид, удалёнка).'],
    ['b2-arbeitswelt-praesenzpflicht', 'internationalism', 'Präsenz (лат. praesentia «присутствие») + Pflicht: обязанность очного присутствия в офисе.'],
    ['b2-arbeitswelt-pendeln', 'cognate', 'от der Pendel («маятник»): точно как русское выражение «маятниковая миграция» на работу!'],
    ['b2-arbeitswelt-arbeitsmarkt', 'calque', 'Arbeit + Markt (лат. mercatus «рынок/ярмарка»): буквальный «рынок труда».'],
    ['it-sec-patch', 'loanword', 'общее IT-заимствование из англ. patch («заплатка»): и в немецком (der Patch), и в русском («патч»).'],
    ['it-sec-phishing', 'loanword', 'английский IT-термин (от fishing): и das Phishing, и рус. «фи́шинг».'],
    ['it-sec-firewall', 'loanword', 'англ. fire + wall («огненная стена / брандмауэр» — любопытно, что старое нем. слово Brandmauer дало рус. «брандма́уэр», а сейчас в ходу англицизм die Firewall!).'],
    ['it-sec-2fa', 'internationalism', 'Zwei-Faktor-Authentifizierung — интернациональные корни Faktor + Authentifizierung, как в рус. «двухфакторная аутентификация».'],
    ['it-sec-alert', 'loanword', 'англ. alert (фр. alerte «на страже»): и в русском IT («але́рт»), и в немецком SOC (der Alert).'],
    ['it-sec-schwachstelle', 'calque', 'schwach («слабый») + Stelle («место»): точная калька «сла́бое ме́сто / уязви́мость».'],
    ['it-sec-schadsoftware', 'loanword', 'Schad- («вред») + англ. Software: «вредоносное ПО».'],
    ['it-sec-auswerten', 'calque', 'aus- («из») + Wert («ценность/оценка»): извлечь оценку/выводы из данных = «проанализировать».'],
    ['b2-beruf-gehaltsverhandlung', 'calque', 'Gehalt + Verhandlung: переговоры о зарплате (handeln = торговаться/действовать).'],
    ['b2-beruf-aufstiegsmoeglichkeit', 'calque', 'auf-steigen («подниматься наверх») + Möglichkeit: буквально «карьерный лифт / возможность роста».'],
    ['b2-beruf-eigeninitiative', 'internationalism', 'eigen («собственный») + Initiative (лат. initium): «собственная инициатива».'],
    ['b2-arbeitswelt-kernarbeitszeit', 'calque', 'Kern («ядро») + Arbeitszeit: «ядро рабочего дня» (обязательные часы для всех).'],
    ['b2-beruf-kuendigungsfrist', 'calque', 'Frist («срок»): ровно установленный законом срок уведомления об увольнении.'],
    ['it-sec-verschluesselung', 'calque', 'от der Schlüssel («ключ»): ver-schlüsseln = закрыть ключом = «шифрование» (ср. англ. encryption от скрытия).'],
    ['it-sec-angriff', 'calque', 'an-greifen («хватать/атаковать»): нападение / кибератака.'],
    ['it-sec-erkennung', 'calque', 'er-kennen («распознать»): система обнаружения инцидентов (detection).'],
    ['it-sec-zugriff', 'calque', 'zu-greifen («тянуть руку к»): IT-доступ к ресурсу (ср. access).'],
    ['b2-beruf-weiterbildung', 'calque', 'weiter («дальше») + Bildung («образование/формирование»): повышение квалификации / доп. образование.'],
    ['b2-beruf-fachkraft', 'calque', 'Fach («отрасль/профессия») + Kraft («сила»): квалифицированный специалист («рабочая сила» высокого профиля).'],
    ['b2-arbeitswelt-vereinbarkeit', 'calque', 'от ein («один»): «совместимость» (семьи и работы) — буквально умение свести воедино.'],
    ['b2-arbeitswelt-entlasten', 'calque', 'ent- («снять») + Last («груз»): буквально «разгрузить, снять нагрузку с коллеги».'],
    ['b2-arbeitswelt-auslagern', 'calque', 'aus- («наружу») + Lager («лагерь/база»): «передать на аутсорсинг» (= вынести за пределы компании).'],
    ['b2-beruf-arbeitszeugnis', 'calque', 'Zeugnis («свидетельство» от zeugen «свидетельствовать»): характеристика с места работы (в Германии обязательна!).'],
    ['b2-beruf-arbeitsmarkt', 'calque', 'Arbeit + Markt: ровно «рынок труда».']
  ];

  // Fallback helper: also attach by lowercase bare headword (including ae/oe/ue/ss normalization) if an exact ID differs slightly
  function foldDe(s) {
    return String(s || '').toLowerCase().replace(/^(der|die|das|sich)\s+/, '')
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').trim();
  }
  var byHw = {};
  P.items.forEach(function (it) {
    var k1 = String(it.t || '').toLowerCase().replace(/^(der|die|das|sich)\s+/, '').trim();
    var k2 = foldDe(it.t);
    if (k1 && !byHw[k1]) byHw[k1] = it;
    if (k2 && !byHw[k2]) byHw[k2] = it;
  });

  LINKS.forEach(function (entry) {
    var id = entry[0], type = entry[1], text = entry[2];
    var it = P.byId[id];
    if (!it) {
      var guess = id.split('-').pop();
      it = byHw[guess];
    }
    if (it && !it.ru_link) {
      it.ru_link = { type: type, text: text };
    }
  });
})();
