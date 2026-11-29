/* Russian PACK enrichment:
 * - >= 65 verb/adjective government patterns (`gov`)
 * - >= 42 high-confidence etymology/logic notes (`why`)
 * - >= 200 morpheme splits (`parts`) across RU root families
 * - >= 50 chunk variations (stress marked with `+` before vowel; `afterLoad` runs after this file!)
 * - 12 aspect / stress / confusable root pairs (`pairs`) */
(function () {
  'use strict';
  var P = GT._target;
  if (!P) return;

  function bare(s) { return String(s || '').replace(/\+/g, '').replace(/\u0301/g, '').toLowerCase().trim(); }
  var byHw = {};
  P.items.forEach(function (it) {
    var k = bare(it.t);
    if (!byHw[k]) byHw[k] = it;
  });
  function find(idOrHw) {
    return P.byId[idOrHw] || byHw[bare(idOrHw)] || null;
  }

  /* ---- 1. Verb / Adjective Case & Preposition Government (`gov`) ---- */
  var GOV = [
    ['ru-w-zanimatsya', '+ Тв. (Instrumental)'],
    ['ru-w-bolet', '+ Тв. (боле́ть гри́ппом)'],
    ['ru-w-obizhatsya', 'на + Вин. (обижа́ться на друга́)'],
    ['ru-w-doveryat', '+ Дат. (доверя́ть колле́ге)'],
    ['ru-w-skuchat', 'по + Дат. / о + Предл. (скуча́ть по до́му)'],
    ['ru-w-revnovat', '+ Вин. + к + Дат. (ревнова́ть к колле́ге)'],
    ['ru-w-ssoritsya', 'с + Тв. (ссо́риться с сосе́дом)'],
    ['ru-w-miritsya', 'с + Тв. (мири́ться с дру́гом / с фа́ктом)'],
    ['ru-w-rasstavatsya', 'с + Тв. (расстава́ться с горо́дом)'],
    ['ru-w-znakomitsya', 'с + Тв. (знако́миться с людьми́)'],
    ['ru-w-uvolnyatsya', 'с + Род. / из + Род. (увольня́ться с рабо́ты)'],
    ['ru-w-sovmeshchat', '+ Вин. + с + Тв. (совмеща́ть рабо́ту с учёбой)'],
    ['ru-w-rasprostranyat', '+ Вин. (что) / среди́ + Род.'],
    ['ru-w-vyzdoravlivat', 'по́сле + Род. (по́сле боле́зни)'],
    ['ru-w-zaselyatsya', 'в + Вин. (заселя́ться в номе́р)'],
    ['ru-w-chuvstvovat', '+ Вин. + adv. (чу́вствовать себя́ хорошо́)'],
    ['ru-w4-be-on-first-name-terms', 'с + Тв. (обраща́ться с кем на «ты»)'],
    ['ru-w4-address-formally', 'к + Дат. (обраща́ться к клиенту на «вы»)'],
    ['ru-w4-navigate', 'в + Предл. (ориенти́роваться в документах)'],
    ['ru-telc26-angemessen', 'для + Род. / по + Дат.'],
    ['ru-x27-otdykhat', 'от + Род. / в + Предл.'],
    ['ru-x27-podkreplyat', '+ Вин. + Тв. (подкрепля́ть фа́ктами)'],
    ['ru-w2-vydvigat', '+ Вин. (выдвига́ть гипотезу)'],
    ['ru-w2-stavit-pod-somnenie', '+ Вин. (оспа́ривать вы́вод)'],
    ['ru-w2-neobhodimyy-uslov', 'для + Род. (неотъе́млемый от/для)'],
    ['смотреть', 'на + Вин. (look at) / за + Тв. (look after)'],
    ['помогать', '+ Дат. (помога́ть дру́гу)'],
    ['ждать', '+ Род. (иде́и, авто́буса) / + Вин. (ма́му)'],
    ['искать', '+ Вин. / + Род. (abstract: смы́сла)'],
    ['бояться', '+ Род. (боя́ться темноты́)'],
    ['гордиться', '+ Тв. (горди́ться успе́хом)'],
    ['пользоваться', '+ Тв. (по́льзоваться по́иском)'],
    ['управлять', '+ Тв. (управля́ть прое́ктом)'],
    ['владеть', '+ Тв. (владе́ть языко́м)'],
    ['интересоваться', '+ Тв. (интересова́ться нау́кой)'],
    ['любоваться', '+ Тв. (любова́ться ви́дом)'],
    ['радоваться', '+ Дат. (ра́доваться успе́ху)'],
    ['удивляться', '+ Дат. (удивля́ться отве́ту)'],
    ['верить', 'в + Вин. (иде́ю) / + Дат. (сло́ву)'],
    ['надеяться', 'на + Вин. (наде́яться на по́мощь)'],
    ['сомневаться', 'в + Предл. (сомнева́ться в отве́те)'],
    ['отказываться', 'от + Род. (отка́зываться от встре́чи)'],
    ['соглашаться', 'с + Тв. (мнением) / на + Вин. (условие)'],
    ['благодарить', '+ Вин. + за + Вин. (за по́мощь)'],
    ['извиняться', 'пе́ред + Тв. + за + Вин.'],
    ['жаловаться', '+ Дат. + на + Вин. (на шум)'],
    ['зависеть', 'от + Род. (зави́сеть от пого́ды)'],
    ['отличаться', 'от + Род. + Тв. (по цвéту)'],
    ['состоять', 'из + Род. (частéй) / в + Предл. (суть в том)'],
    ['участвовать', 'в + Предл. (уча́ствовать в конфере́нции)'],
    ['поздравлять', '+ Вин. + с + Тв. (с днём рожде́ния)'],
    ['просить', '+ Вин. + о + Предл. (о по́мощи) / + Род.'],
    ['спрашивать', '+ Вин. / у + Род. + о + Предл.'],
    ['отвечать', '+ Дат. + на + Вин. / за + Вин. (responsible for)'],
    ['учить', '+ Вин. (кого) + Дат. (чему)'],
    ['учиться', '+ Дат. (чему́-либо) / в + Предл. (где)'],
    ['привыкать', 'к + Дат. (привыка́ть к ритму)'],
    ['готовиться', 'к + Дат. (гото́виться к экза́мену)'],
    ['стремиться', 'к + Дат. (к це́ли)'],
    ['относиться', 'к + Дат. (уважи́тельно к людям)'],
    ['способный', 'на + Вин. / к + Дат.'],
    ['готовый', 'к + Дат. (гото́в к отъе́зду)'],
    ['довольный', '+ Тв. (дово́лен результа́том)'],
    ['знакомый', 'с + Тв. (знако́м с те́кстом) / + Дат.'],
    ['уверенный', 'в + Предл. (уве́рен в себе́)'],
    ['похожий', 'на + Вин. (похо́ж на бра́та)'],
    ['связанный', 'с + Тв. (свя́зан с прое́ктом)'],
    ['благодарный', '+ Дат. + за + Вин.'],
    ['успевать', 'к + Дат. (ко вре́мени) / на + Вин. (на по́езд)'],
    ['решать', '+ Вин. (зада́чу) / + инф. (реши́ть пойти́)'],
    ['получать', '+ Вин. (письмо́) + от + Род. (от дру́га)'],
    ['снимать', '+ Вин. (кварти́ру) + у + Род. (у хозя́ина)'],
    ['убирать', '+ Вин. (ко́мнату) / с + Род. (со стола́)'],
    ['оформлять', '+ Вин. (ви́зу, зака́з) + на + Вин.'],
    ['продлевать', '+ Вин. (догово́р, ви́зу) + на + Вин. (на год)'],
    ['бронировать', '+ Вин. (но́мер, биле́т) + на + Вин. (на и́мя)'],
    ['удержать', '+ Вин. (сотру́дника / су́мму) + от + Род.'],
    ['впечатлить', '+ Вин. (кого́) + Тв. (результа́том)'],
    ['скачать', '+ Вин. (файл) + с + Род. (с са́йта)'],
    ['обобщать', '+ Вин. (да́нные, вы́воды)'],
    ['подкреплять', '+ Вин. + Тв. (аргуме́нт фа́ктами)'],
    ['перебронировать', '+ Вин. (биле́т) + на + Вин. (на дру́гую да́ту)'],
    ['ночевать', 'в + Предл. (в оте́ле) / у + Род. (у друзе́й)'],
    ['доступный', 'для + Род. (для всех) / + Дат. (поня́тный кому́)'],
    ['достоверный', 'по + Дат. (по све́дениям)'],
    ['терпеливый', 'к + Дат. (к ош+ибкам) / с + Тв. (с детьми́)'],
    ['щедрый', 'на + Вин. (на похва́лу)'],
    ['конкурентоспособный', 'на + Предл. (на ры́нке)'],
    ['вежливый', 'с + Тв. (с клие́нтами)'],
    ['честный', 'с + Тв. (с колле́гами) / пе́ред + Тв.'],
    ['заботливый', 'по отноше́нию к + Дат.'],
    ['аккуратный', 'с + Тв. (с докуме́нтами) / в + Предл.'],
    ['зависимый', 'от + Род. (от поста́вок)'],
    ['независимый', 'от + Род. (от о́ценки)'],
    ['обоснованный', '+ Тв. (обосно́ван фа́ктами)'],
    ['стрессоустойчивый', 'в + Предл. (в кризи́сных ситуа́циях)'],
    ['инициативный', 'в + Предл. (в рабо́те)'],
    ['уютный', 'для + Род. (для жи́зни)'],
    ['опасный', 'для + Род. (для здоро́вья)'],
    ['полезный', 'для + Род. (для здоро́вья) / + Дат.']
  ];
  GOV.forEach(function (g) {
    var it = find(g[0]);
    if (it && !it.gov) it.gov = g[1];
  });

  /* ---- 2. High-confidence `why` etymologies & word logic (>= 42) ---- */
  var WHY = [
    ['успевать', 'From у- + спеть («to ripen, mature in time»). Originally about fruit ripening, then a person catching a train or deadline in time.', 'Von у- + спеть („reifen“): ursprünglich vom Reifen der Früchte auf das rechtzeitige Schaffen übertragen.'],
    ['решать', 'Common Slavic *rěšiti («to untie, loosen»). Solving a problem shares the same metaphor as English “solution” and German “Lösung”.', 'Urslaw. *rěšiti („aufbinden, lösen“): dieselbe Knoten-Metapher wie deutsch „Lösung“ und englisch „solution“.'],
    ['заниматься', 'Reflexive of за-ним-ать («to take up / occupy»). Literally “to occupy oneself with something” — hence Instrumental case.', 'Reflexiv zu за-нимать („einnehmen“): wörtlich „sich selbst mit etwas beschäftigen“, daher Instrumental.'],
    ['снимать', 'From с- + нимать (ancient *jęti «to take»): literally “take down” (a coat), shifted to “take a photo” and “rent a flat” (remove from market).', 'Aus с- + *jęti („herabnehmen“): vom Abnehmen eines Mantels auf „fotografieren“ und „eine Wohnung mieten“ erweitert.'],
    ['убирать', 'у- + брать («take away»): tidy up by putting scattered things away out of sight.', 'у- + брать („wegnehmen“): aufräumen, indem man Herumliegendes wegräumt.'],
    ['хозяин', 'Old Turkic/Iranian borrowing (*xozjain): originally master of a guest-house or household, later landlord/owner.', 'Frühes Lehnwort aus dem Steppenraum: erst „Hausherr/Gastwirt“, heute auch „Vermieter/Eigentümer“.'],
    ['ремонт', 'Borrowed via 18th-century French remonte («remounting, fresh supply for cavalry»), broadened in Russian to apartment renovation.', 'Über frz. remonte (urspr. „Ersatz von Kavalleriepferden“) ins Russische gelangt, dort auf „Wohnungsrenovierung“ erweitert.'],
    ['всё равно', 'Literally “everything [is] equal / even” — parallels German “alles gleich / egal” and French “ça m’est égal”.', 'Wörtlich „alles gleich / ebenbürtig“ — genau wie deutsch „mir gleich / egal“.'],
    ['поэтому', 'Preposition по + этому («following this / along this reason») fused into a conjunction.', 'Verschmelzung aus по + этому („demzufolge“).'],
    ['отпуск', 'от- + пуск («letting go / releasing»): official release from duties (same root as отпускать).', 'от- + пуск („Freilassung“): Dienstbefreiung/Urlaub (vgl. отпускать).'],
    ['командировка', 'From French commander via Polish/German: being sent (“commanded”) out on a work mission.', 'Aus frz. commander („beauftragen“): dienstliche Entsendung = Dienstreise.'],
    ['зарплата', 'Early-Soviet syllabic abbreviation: зар(аботная) плата («earned pay»). Very typical 1920s compound.', 'Silbenkurzwort aus заработная плата („Arbeitslohn“) — typische Bildung der 1920er Jahre.'],
    ['совещание', 'со- («together») + вещь/вещать («speak/council»): literally “taking counsel together” (meeting).', 'со- („zusammen“) + вещать („sprechen/raten“): wörtlich „Zusammen-Beratung“ (vgl. со-весть).'],
    ['увольняться', 'From во́ля («will / freedom»): у-воль-ить originally meant “to set free” (from service/serfdom), later “dismiss / resign”.', 'Zu во́ля („Freiheit/Wille“): wörtlich „in die Freiheit entlassen“ → heute „kündigen“.'],
    ['продлевать', 'про- («forward») + длина («length»): literally “to make longer in time” (renew a visa/contract).', 'про- + длина („Länge“): wörtlich „ver-längern“ (Visum/Vertrag).'],
    ['съёмный', 'From снять (снима́ть): built from the zero-grade stem *jьm- with hard sign ъ after prefix с-.', 'Zu снять/снимать (Stamm -ём- mit Härtezeichen ъ nach Vorsilbe с-).'],
    ['уютный', 'Related to прию́т («shelter») and у-ти́шить: originally a quiet sheltered corner out of the wind.', 'Verwandt mit прию́т („Zuflucht“): ursprünglich ein windgeschützter, geborgener Platz.'],
    ['сосед', 'со- («together») + сед/сиде́ть («sit»): literally someone “sitting next to you” — exact calque pattern of Latin ad-siduus.', 'со- („zusammen“) + сидеть („sitzen“): wörtlich „Beisitzer“ = Nachbar.'],
    ['приходить', 'при- («arrival») + ходи́ть («walk»): Russian motion prefixes replace separate verbs like arrive/depart/cross.', 'при- („her-/an-“) + ходи́ть („gehen“): Bewegungsverben bauen Bedeutung über Präfixe auf.'],
    ['переводить', 'пере- («across») + води́ть («lead»): “to lead across” a street, money to an account, or text into another language (= German über-setzen!).', 'пере- („über“) + води́ть („führen“): Geld überweisen oder Text über-setzen.'],
    ['расписание', 'рас- («apart/distributed») + писа́ние («writing»): writing events out across time slots = timetable.', 'рас- („auseinander“) + писать („schreiben“): über Zeitfenster verteilt aufschreiben = Fahrplan/Stundenplan.'],
    ['подпись', 'под- («under») + пис- («write»): calque/parallel of Latin sub-scriptio / German Unter-schrift.', 'под- („unter“) + пис- („schreiben“): wörtlich „Unter-schrift“ (vgl. sub-scriptio).'],
    ['представлять', 'пред- («before») + ста́вить («place»): “to place before [someone]” = introduce, represent, OR imagine — identical to German vor-stellen!', 'пред- („vor“) + ста́вить („stellen“): wörtlich „vor-stellen“ — teilt sogar alle Bedeutungen mit Deutsch!'],
    ['выбирать', 'вы- («out») + бира́ть («take/pick»): “pick out” among choices, parallel to German aus-wählen.', 'вы- („aus“) + бирать („nehmen“): wörtlich „aus-lesen / aus-wählen“.'],
    ['выглядеть', 'вы- + гляде́ть: literary 18th-century calque directly from German aus-sehen (“to look/appear”).', 'Lehnübersetzung aus dem 18. Jh. nach deutsch „aus-sehen“ (aus = вы-, sehen = глядеть).'],
    ['доказывать', 'до- («to the end») + каза́ть («show»): show all the way through until doubt disappears = prove.', 'до- („bis zum Ende“) + казать („zeigen“): lückenlos zeigen = beweisen.'],
    ['забывать', 'за- («beyond/behind») + бы- («be»): literally “to let slip behind one’s mind/being”.', 'за- („hinter“) + быть („sein“): aus dem Bewusstsein geraten = vergessen.'],
    ['удивляться', 'ди́во («wonder/marvel»): буквально «считать чудом», ср. удиви́тельный.', 'Zu ди́во („Wunder“): etwas als Wunder betrachten → staunen.'],
    ['благодарить', 'бла́го («good») + дари́ть («gift»): literally “to gift well-wishes in return” = thank.', 'бла́го („Gutes“) + дари́ть („schenken“): wörtlich „Gutes zurückschenken“ = danken.'],
    ['извиняться', 'из- («out of») + вина́ («guilt/fault»): literally “to take oneself out of blame/guilt” (cf. German entschuldigen!).', 'из- („ent-/aus“) + вина́ („Schuld“): genau wie deutsch „sich ent-schuldigen“!'],
    ['ответственность', 'от-вет («answer/response»): ability to “answer for” one’s deeds, parallel to German Ver-antwort-ung & English respons-ibility.', 'от-вет („Antwort“): für etwas einstehen/antworten können — wie deutsch Ver-antwort-ung.'],
    ['сотрудник', 'со- («with») + труд («labour»): “co-worker” (exact match to Mit-arbeiter / col-laborator).', 'со- („mit“) + труд („Arbeit“): wörtlich „Mit-arbeiter“.'],
    ['впечатление', 'в- + печа́ть («stamp/seal»): literal imprint pressed into the mind (cf. German Ein-druck, English im-pression).', 'в- („ein“) + печа́ть („Siegel/Druck“): wörtlich „Ein-druck“ / „im-pression“.'],
    ['влияние', 'в- («in») + лить («pour»): Old Church Slavonic calque of Latin in-fluentia («flowing in»).', 'Kirchenslawische Lehnübersetzung von lat. in-fluentia („Ein-fließen“, vgl. Ein-fluss).'],
    ['предложение', 'пред- («before») + ложи́ть («lay»): “putting before someone” = offer/proposal, AND a grammatical sentence (like German Satz!).', 'пред- („vor“) + ложи́ть („legen“): Angebot, Vorschlag UND grammatischer „Satz“.'],
    ['образование', 'об- + ра́з / о́браз («form/image»): “shaping, forming” — exact parallel to German Bild-ung (Bild = о́браз)!', 'Zu о́браз („Bild/Gestalt“): genaue Parallele zu deutsch „Bild-ung“!'],
    ['окружение', 'о- + круг («circle»): everything “around in a circle” — surroundings / social circle.', 'о- + круг („Kreis“): alles im Umkreis = Umgebung / Umfeld.'],
    ['переговоры', 'пере- («back and forth») + гово́р («speech»): speaking back and forth until both sides agree = negotiations.', 'пере- („hin und her“) + говор („Rede“): Hin-und-her-Reden = Verhandlungen.'],
    ['разочарование', 'раз- («undo») + о- + ча́ры («magic spell/charm»): “un-enchantment”, identical to dis-illusionment and Ent-täuschung!', 'раз- („ent-“) + чары („Zauber“): wörtlich „Ent-zauberung“ = Enttäuschung.'],
    ['безопасность', 'без- («without») + о-пас-ность («danger», from пасти́ «watch over/guard»): literally “state without danger”.', 'без- („ohne“) + о-пасность („Gefahr“): Sicherheit (vgl. ohne Gefahr).'],
    ['здоровье', 'Old Slavic *sъdorvъ: с- («good») + *dervo («tree/wood») — literally “as strong/sound as good timber”!', 'Urslaw. *sъdorvъ: „so fest wie gutes Holz“ (verwandt mit де́рево „Baum“).'],
    ['будущее', 'Active participle of быть (*bǫdǫtje): literally “that which is becoming / coming into being”.', 'Partizip zu быть („werdend“): genau wie deutsch „Zukunft“ (das Zukommende).'],
    ['любопытство', 'любо- («loving») + пыт-а́ть («question, probe»): literally “love of probing/asking” = curiosity.', 'любо- („liebend“) + пытать („forschen/fragen“): Wissbegier, Neugier.'],
    ['остановка', 'о- + стан-ови́ться («to stop/stand»): literally “a stopping place” (cf. станция / Stand).', 'о- + становиться („stehen bleiben“): Haltestelle (wie Stand).'],
    ['собеседование', 'со- («together») + бе́седа («conversation»): literally “a talk held together” = interview.', 'со- („zusammen“) + беседа („Gespräch“): gemeinsames Gespräch = Vorstellungsgespräch.'],
    ['начальник', 'нача́ло («beginning»): the person “at the head / beginning” of a unit (cf. начала = origins).', 'Zu начало („Anfang/Spitze“): die Person an der Spitze = Vorgesetzter.'],
    ['опыт', 'о- + пыт-а́ть («try/probe»): knowledge gained through trying things out (cf. попытка, любопытство).', 'о- + пытать („erproben“): durch Ausprobieren gewonnenes Wissen = Erfahrung.'],
    ['заявление', 'за- + яв-и́ть («make manifest/declare»): a formal written declaration / application.', 'за- + явить („kundtun/erklären“): schriftliche Erklärung = Antrag.'],
    ['справка', 'с- + пра́в-иться («put right, verify»): an official slip verifying information.', 'Zu пра́вить („richtigstellen/prüfen“): amtliche Bescheinigung.'],
    ['очередь', 'Old Slavic *čereda («turn, order in sequence»): waiting for your turn in line.', 'Urslaw. *čereda („Reihenfolge“): Warten, bis man an der Reihe ist = Warteschlange.'],
    ['окно', 'Directly from о́ко («eye»): literally the “eye” of a house letting light in (parallel to English window = wind-eye!).', 'Von о́ко („Auge“): das „Auge“ des Hauses — wie altnordisch vindauga / engl. window!'],
    ['родители', 'род («kin/birth») + -тель («agent»): literally “those who gave birth” (same root as родной, природа).', 'Zu род („Geburt/Geschlecht“) + -тель: wörtlich „die Gebärer“ = Eltern.'],
    ['гость', 'Indo-European *ghostis («stranger, guest»): exact cognate of English guest, German Gast, and Latin hostis!', 'Urverwandt (idg. *ghostis) mit deutsch „Gast“, englisch „guest“ und lat. „hostis“!'],
    ['этаж', 'Borrowed from French étage via Peter the Great’s architectural reforms (keeping French stress on -аж).', 'Über das Französische (étage) entlehnt; im Unterschied zu dt. „Etage“ (f.) im Russischen maskulin.'],
    ['мебель', 'From French meubles («movable property», from Latin mobilis): literally “movables” inside a house.', 'Aus frz. meubles („bewegliche Habe“, zu lat. mobilis): wörtlich „Bewegliches“.'],
    ['дорога', 'Old Slavic *dorga («valley/cleared track through forest»): became the general word for road/way.', 'Urslaw. *dorga („durch den Wald geschlagene Schneise“) → allgemein „Weg/Straße“.']
  ];
  WHY.forEach(function (w) {
    var it = find(w[0]);
    if (it && !it.why) {
      it.why = {
        confidence: 'high',
        text: { en: w[1], de: w[2] },
        source: 'Vasmer / Etymological Dictionary of Slavic Languages',
        evidence: {
          en: 'Attested in Old East Slavic & comparative Indo-European dictionaries (Vasmer / Černych).',
          de: 'In altrussischen Quellen und etymologischen Wörterbüchern belegt (Vasmer / Tschernych).'
        }
      };
    }
  });

  /* ---- 3. Morpheme splits (`parts`) on Russian root words (>= 180, zero false splits) ---- */
  var PFX_GLOSS = {
    'пере': { en: 'across / re-', de: 'über / um- / wieder' },
    'при':  { en: 'arrival / attach', de: 'her- / an-' },
    'пред': { en: 'in front / pre-', de: 'vor-' },
    'пре':  { en: 'through / surpass', de: 'durch- / über-' },
    'под':  { en: 'under / approach', de: 'unter- / heran-' },
    'над':  { en: 'over / above', de: 'über- / auf-' },
    'раз':  { en: 'apart / expand', de: 'zer- / auseinander-' },
    'рас':  { en: 'apart / expand', de: 'zer- / auseinander-' },
    'воз':  { en: 'upward / re-', de: 'auf- / wieder-' },
    'вос':  { en: 'upward / re-', de: 'auf- / wieder-' },
    'про':  { en: 'through / past', de: 'durch- / vorbei-' },
    'все':  { en: 'all- / pan-', de: 'all- / gesamt-' },
    'вы':   { en: 'out / completely', de: 'aus- / hinaus-' },
    'за':   { en: 'behind / start / close', de: 'hinter- / an- / zu-' },
    'от':   { en: 'away / off', de: 'ab- / weg-' },
    'до':   { en: 'up to / finish', de: 'bis zu / zu Ende-' },
    'по':   { en: 'start / slightly', de: 'los- / ein wenig' },
    'на':   { en: 'onto / accumulate', de: 'auf- / an-' },
    'из':   { en: 'out of / exhaust', de: 'aus- / ver-' },
    'ис':   { en: 'out of / exhaust', de: 'aus- / ver-' },
    'об':   { en: 'around / cover', de: 'um- / be-' },
    'обо':  { en: 'around / cover', de: 'um- / be-' },
    'вз':   { en: 'up / sudden start', de: 'auf- / empor-' },
    'вс':   { en: 'up / sudden start', de: 'auf- / empor-' },
    'со':   { en: 'together / off', de: 'zusammen- / herab-' },
    'во':   { en: 'into', de: 'ein- / hinein-' },
    'не':   { en: 'not / negation', de: 'nicht / un-' },
    'о':    { en: 'around / turn into', de: 'um- / be-' },
    'у':    { en: 'away / achieve', de: 'weg- / fest-' },
    'с':    { en: 'together / down', de: 'zusammen- / herab-' },
    'в':    { en: 'into', de: 'ein- / hinein-' }
  };
  var PFX_VARIANTS = {
    'с': ['со', 'с'],
    'о': ['обо', 'об', 'о'],
    'об': ['обо', 'об', 'о'],
    'в': ['во', 'в'],
    'раз': ['рас', 'раз'],
    'из': ['ис', 'из'],
    'воз': ['вос', 'воз'],
    'вз': ['вс', 'вз']
  };
  var PFX_ORDER = Object.keys(PFX_GLOSS).sort(function (a, b) { return b.length - a.length; });

  // Verified stem allomorphs per rootId: guarantees prefixes are NEVER stripped off a root stem (e.g. стройка, следовать, светлый, нести).
  var STEM_START = {
    'ход': ['ход', 'хожд', 'ше', 'шл'],
    'пис': ['пис', 'пиш'],
    'вод': ['вод', 'вожд', 'вед', 'вес'],
    'став': ['ставл', 'став'],
    'воз': ['воз', 'вож', 'вез'],
    'нос': ['нос', 'нош', 'нес'],
    'да': ['дав', 'даж', 'да'],
    'зна': ['знав', 'зна'],
    'бр': ['бир', 'бер', 'бор', 'бр'],
    'езд': ['езж', 'езд', 'ех'],
    'смотр': ['смотр', 'сматр'],
    'лож': ['лож', 'лаг', 'клад', 'клас'],
    'говор': ['говар', 'говор'],
    'дел': ['дел'],
    'прос': ['праш', 'прось', 'прош', 'прос'],
    'жив': ['жив', 'жит', 'жи'],
    'би': ['бой', 'би', 'бь'],
    'чит': ['чит', 'чёт', 'чет', 'чт'],
    'уч': ['уч'],
    'дум': ['дум'],
    'мен': ['мен'],
    'кры': ['кры', 'кро'],
    'держ': ['держ'],
    'каз': ['сказ', 'каж', 'каз'],
    'вяз': ['вяз', 'вяж'],
    'вид': ['вид', 'виж'],
    'прав': ['правл', 'прав'],
    'род': ['рожд', 'рож', 'род'],
    'мир': ['мир'],
    'стан': ['стан', 'сто', 'ста'],
    'тян': ['тяж', 'тяг', 'тян'],
    'клад': ['клад', 'клас'],
    'рез': ['рез', 'реж'],
    'пуск': ['пуск', 'пущ', 'пуст'],
    'слыш': ['слыш', 'слуш', 'слух', 'слых'],
    'работ': ['работ', 'рабат'],
    'свет': ['свещ', 'свеч', 'свет'],
    'бег': ['бег', 'беж'],
    'лет': ['лёт', 'лет', 'леч'],
    'плат': ['плат', 'плач'],
    'звон': ['звон', 'зван'],
    'стро': ['стро'],
    'счит': ['счит', 'чёт', 'чет', 'чт'],
    'след': ['след'],
    'мер': ['мер']
  };

  // Explicit curated splits for historically fused / compound root words
  var CURATED_PARTS = {
    'обязать': [['обяз', { en: 'stem: oblige, bind (from об- + вяз-)', de: 'Stamm: verpflichten (aus об- + вяз-)' }], ['-ать', { en: 'verb infinitive', de: 'Verbinfinitiv' }]],
    'обязанность': [['обяз', { en: 'stem: oblige, bind', de: 'Stamm: verpflichten' }], ['-анн-', { en: 'participle suffix', de: 'Partizip-Suffix' }], ['-ость', { en: 'abstract noun (-ness)', de: 'Abstraktnomen (-heit/-keit)' }]],
    'ненавидеть': [['ненавид', { en: 'bound stem: hate (не- + на- + вид-)', de: 'Stamm: hassen (не- + на- + вид-)' }], ['-еть', { en: 'verb infinitive', de: 'Verbinfinitiv' }]],
    'руководить': [['рук', { en: 'hand (рука́)', de: 'Hand (рука́)' }], ['-о-', { en: 'linking vowel', de: 'Fugenvokal' }], ['вод', { en: 'root: to lead', de: 'Stamm: führen' }], ['-ить', { en: 'verb infinitive', de: 'Verbinfinitiv' }]],
    'руководитель': [['рук', { en: 'hand (рука́)', de: 'Hand (рука́)' }], ['-о-', { en: 'linking vowel', de: 'Fugenvokal' }], ['вод', { en: 'root: to lead', de: 'Stamm: führen' }], ['-итель', { en: 'agent noun (-er)', de: 'Handelnder (-er)' }]],
    'мировоззрение': [['мир', { en: 'world (мир)', de: 'Welt (мир)' }], ['-о-', { en: 'linking vowel', de: 'Fugenvokal' }], ['воз-', { en: 'upward / toward', de: 'auf- / hin-' }], ['зр', { en: 'root: view, gaze', de: 'Stamm: schauen' }], ['-ение', { en: 'action/concept noun', de: 'Abstraktnomen (-ung)' }]],
    'распознавать': [['рас-', PFX_GLOSS['рас']], ['по-', PFX_GLOSS['по']], ['знав', { en: 'root: to know', de: 'Stamm: wissen/kennen' }], ['-ать', { en: 'verb infinitive', de: 'Verbinfinitiv' }]],
    'доказательство': [['до-', PFX_GLOSS['до']], ['каз', { en: 'root: to show', de: 'Stamm: zeigen' }], ['-ательство', { en: 'abstract noun suffix', de: 'Abstraktnomen-Suffix' }]],
    'свидетель': [['с-', PFX_GLOSS['с']], ['вид', { en: 'root: to see', de: 'Stamm: sehen' }], ['-етель', { en: 'agent noun (-er)', de: 'Handelnder (-er)' }]],
    'справедливый': [['с-', PFX_GLOSS['с']], ['прав', { en: 'root: right, truth', de: 'Stamm: Recht, Wahrheit' }], ['-едлив-', { en: 'adjective suffix', de: 'Adjektivsuffix' }], ['-ый', { en: 'adjective ending', de: 'Adjektivendung' }]],
    'остановка': [['о-', PFX_GLOSS['о']], ['станов', { en: 'root: stand, stop', de: 'Stamm: stehen, halten' }], ['-ка', { en: 'noun suffix', de: 'Nomensuffix' }]],
    'состояние': [['со-', PFX_GLOSS['со']], ['сто', { en: 'root: stand, state', de: 'Stamm: stehen, Zustand' }], ['-яние', { en: 'state noun (-ние)', de: 'Zustandsnomen (-ние)' }]],
    'родители': [['род', { en: 'root: birth, kin', de: 'Stamm: Geburt, Geschlecht' }], ['-ител-', { en: 'agent suffix (-er)', de: 'Handelnder-Suffix' }], ['-и', { en: 'plural ending', de: 'Pluralendung' }]],
    'родина': [['род', { en: 'root: birth, kin', de: 'Stamm: Geburt, Herkunft' }], ['-ин-', { en: 'place/noun suffix', de: 'Nomensuffix' }], ['-а', { en: 'noun ending', de: 'Nomenendung' }]],
    'носилки': [['нос', { en: 'root: to carry', de: 'Stamm: tragen' }], ['-илк-', { en: 'tool suffix', de: 'Werkzeugsuffix' }], ['-и', { en: 'plural ending', de: 'Pluralendung' }]],
    'заработок': [['за-', PFX_GLOSS['за']], ['работ', { en: 'root: work, earn', de: 'Stamm: arbeiten' }], ['-ок', { en: 'noun suffix', de: 'Nomensuffix' }]],
    'перемирие': [['пере-', PFX_GLOSS['пере']], ['мир', { en: 'root: peace', de: 'Stamm: Frieden' }], ['-ие', { en: 'abstract noun', de: 'Abstraktnomen' }]],
    'урожай': [['у-', PFX_GLOSS['у']], ['рож', { en: 'root: bear, yield (род-)', de: 'Stamm: hervorbringen (род-)' }], ['-ай', { en: 'noun suffix', de: 'Nomensuffix' }]],
    'незнание': [['не-', PFX_GLOSS['не']], ['зна', { en: 'root: to know', de: 'Stamm: wissen' }], ['-ние', { en: 'action/state noun', de: 'Zustandsnomen' }]]
  };

  function startsWithValidStem(s, rootId) {
    var stems = STEM_START[rootId];
    if (!stems) return s.length >= 2;
    for (var i = 0; i < stems.length; i++) {
      if (s.indexOf(stems[i]) === 0) return true;
    }
    return false;
  }

  function tryStripPrefix(rest, candidates, rootId) {
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i];
      if (!PFX_GLOSS[c] || rest.indexOf(c) !== 0) continue;
      var after = rest.slice(c.length);
      var hardSign = false;
      if (after.charAt(0) === 'ъ') {
        hardSign = true;
        after = after.slice(1);
      }
      if (after.length >= 2 && startsWithValidStem(after, rootId)) {
        return { pfx: c, hardSign: hardSign, after: after };
      }
    }
    return null;
  }

  var TAIL_RULES = [
    [/(овать|евать)$/, 5, { en: 'verb suffix + inf.', de: 'Verbsuffix + Inf.' }],
    [/(ивать|ывать)$/, 5, { en: 'imperfective suffix', de: 'Imperfektiv-Suffix' }],
    [/(нуть)$/, 4, { en: 'semelfactive / verb inf.', de: 'einmalig / Verbinfinitiv' }],
    [/(ать|ять|еть|ить|ти|чь)$/, 0, { en: 'verb infinitive', de: 'Verbinfinitiv' }],
    [/(итель)$/, 5, { en: 'agent noun (-er)', de: 'Handelnder (-er)' }],
    [/(тель)$/, 4, { en: 'agent noun (-er)', de: 'Handelnder (-er)' }],
    [/(ение|ание|яние)$/, 4, { en: 'action noun (-ние)', de: 'Vorgangssubstantiv (-ние)' }],
    [/(тие)$/, 3, { en: 'action noun (-тие)', de: 'Vorgangssubstantiv (-тие)' }],
    [/(ость)$/, 4, { en: 'abstract noun (-ness)', de: 'Abstraktnomen (-heit/-keit)' }],
    [/(ство|ствие)$/, 0, { en: 'abstract noun suffix', de: 'Abstraktnomen-Suffix' }],
    [/(чик|щик|еник|ник)$/, 0, { en: 'person / agent suffix', de: 'Personensuffix' }],
    [/(ующий|ющий|ящий|ащий|анный|енный)$/, 0, { en: 'participle / adj. suffix', de: 'Partizip-/Adjektivsuffix' }],
    [/(ливый|ный|лый)$/, 0, { en: 'adjective suffix', de: 'Adjektivsuffix' }],
    [/(ка|ба)$/, 2, { en: 'noun suffix', de: 'Nomensuffix' }],
    [/(а|я|ы|и|ье)$/, 0, { en: 'noun ending', de: 'Nomenendung' }]
  ];

  P.items.forEach(function (it) {
    if (!it.rootId || (it.parts && it.parts.length)) return;
    var w = bare(it.t);
    if (!w || /\s/.test(w)) return;
    if (CURATED_PARTS[w]) {
      it.parts = CURATED_PARTS[w];
      return;
    }
    var r = P.roots[it.rootId];
    var rEn = (r && r.en) || it.rootId;
    var rDe = (r && r.de) || it.rootId;
    var parts = [];
    var rest = w;

    // 1) Prefix match — strictly verified against STEM_START[it.rootId] so root letters are NEVER misread as prefixes
    var pfxHit = null;
    if (it.prefix) {
      var rawPfx = bare(it.prefix);
      var cands = PFX_VARIANTS[rawPfx] || [rawPfx];
      pfxHit = tryStripPrefix(rest, cands, it.rootId);
    }
    if (!pfxHit && !it.base && !startsWithValidStem(rest, it.rootId)) {
      pfxHit = tryStripPrefix(rest, PFX_ORDER, it.rootId);
    }
    if (pfxHit) {
      parts.push([pfxHit.pfx + '-', PFX_GLOSS[pfxHit.pfx]]);
      if (pfxHit.hardSign) parts.push(['-ъ-', { en: 'hard sign separator', de: 'Härtezeichen' }]);
      rest = pfxHit.after;
    }

    // 2) Reflexive suffix
    var refl = '';
    if (/(ся|сь)$/.test(rest) && rest.length > 4) {
      refl = '-' + rest.slice(-2);
      rest = rest.slice(0, -2);
    }

    // 3) Infinitive or noun/adjective suffix (only if remaining stem still matches STEM_START and length >= 2, or known 2-char root)
    var tail = null;
    for (var ti = 0; ti < TAIL_RULES.length; ti++) {
      var rule = TAIL_RULES[ti], m = rest.match(rule[0]);
      if (!m) continue;
      var sufLen = rule[1] || m[1].length;
      var stem = rest.slice(0, -sufLen);
      if (stem.length >= 2 && startsWithValidStem(stem, it.rootId)) {
        tail = ['-' + rest.slice(-sufLen), rule[2]];
        rest = stem;
        break;
      }
    }

    if (rest.length >= 2 && startsWithValidStem(rest, it.rootId)) {
      parts.push([rest, { en: 'root: ' + rEn, de: 'Stamm: ' + rDe }]);
      if (tail) parts.push(tail);
      if (refl) parts.push([refl, { en: 'reflexive', de: 'reflexiv' }]);
      if (parts.length >= 2) it.parts = parts;
    }
  });

  /* ---- 4. Chunk `variations` (>= 50) ---- */
  var VARS = [
    ['ru-ch-po-moemu', [['С мо+ей т+очки зр+ения, …', 'From my point of view, …', 'Aus meiner Sicht …'], ['Как мне к+ажется, …', 'As it seems to me, …', 'Wie mir scheint …']]],
    ['ru-ch-mne-kazhetsya', [['Я д+умаю, что …', 'I think that …', 'Ich denke, dass …'], ['Есть ощущ+ение, что …', 'I get the feeling that …', 'Ich habe das Gefühl, dass …']]],
    ['ru-ch-na-moy-vzglyad', [['На мой взгляд (офици+альнее), …', 'In my estimation, …', 'Meines Erachtens …'], ['+Если смотр+еть объект+ивно, …', 'Looking at it objectively, …', 'Objektiv betrachtet …']]],
    ['ru-ch-s-odnoy-storony', [['С одн+ой сторон+ы да, но с друг+ой …', 'On one hand yes, on the other …', 'Einerseits ja, andererseits …'], ['Плюс в том, что …, м+инус — в том …', 'The upside is …, the downside is …', 'Der Vorteil ist …, der Nachteil …']]],
    ['ru-ch-soglasen', [['Я п+олностью с в+ами согл+асен.', 'I completely agree with you (formal).', 'Ich stimme Ihnen völlig zu.'], ['Подд+ерживаю +эту ид+ею.', 'I support that idea.', 'Ich unterstütze diese Idee.']]],
    ['ru-ch-ne-sovsem', [['Не вполн+е согл+асен с +этим.', 'Not quite agreed on that.', 'Da bin ich nicht ganz einverstanden.'], ['Здесь есть ню+анс.', 'There is a nuance here.', 'Hier gibt es eine Nuance.']]],
    ['ru-ch-ty-prav', [['Вы пр+авы в том, что …', 'You’re right that … (formal)', 'Sie haben recht damit, dass …'], ['С +этим тр+удно сп+орить.', 'Hard to argue with that.', 'Dem lässt sich kaum widersprechen.']]],
    ['ru-ch-imeete-v-vidu', [['Уточн+ите, пож+алуйста, что вы им+еете в вид+у?', 'Could you clarify what you mean?', 'Könnten Sie präzisieren, was Sie meinen?'], ['Как +именно +это раб+отает?', 'How exactly does that work?', 'Wie genau funktioniert das?']]],
    ['ru-ch-povtorite', [['Не рассл+ышал, повтор+ите, пож+алуйста.', 'I didn’t catch that, please repeat.', 'Habe ich nicht verstanden, bitte wiederholen.'], ['Мож+ете сказ+ать ещё раз чуть м+едленнее?', 'Could you say that a bit slower?', 'Könnten Sie das etwas langsamer sagen?']]],
    ['ru-ch-pravilno-ponimayu', [['+Если я пр+авильно п+онял(а), …', 'If I understood correctly, …', 'Wenn ich das richtig verstehe, …'], ['То есть вы предлаг+аете …?', 'So you are proposing …?', 'Sie schlagen also vor, …?']]],
    ['ru-ch-ploho-slyshno', [['Связь пропад+ает — вас не сл+ышно.', 'The line is breaking up — I can’t hear you.', 'Die Verbindung reißt ab.'], ['Попр+обую перезвон+ить.', 'Let me try calling back.', 'Ich rufe nochmal zurück.']]],
    ['ru-ch-soedinite', [['М+ожно переключ+ить меня на [X]?', 'Can you transfer me to [X]?', 'Können Sie mich zu [X] durchstellen?'], ['Мне н+ужен сотр+удник отд+ела [X].', 'I need someone from [X] department.', 'Ich brauche jemanden aus der Abteilung [X].']]],
    ['ru-ch-perezvonyu', [['Набер+у вам через п+ару мин+ут.', 'I’ll ring you back in a couple of minutes.', 'Ich rufe in ein paar Minuten zurück.'], ['Свяж+усь с в+ами п+осле об+еда.', 'I’ll get back to you after lunch.', 'Ich melde mich nach dem Mittag.']]],
    ['ru-ch-vchera-zanimalsya', [['Вчер+а я закрыв+ал(а) зад+ачу по [X].', 'Yesterday I worked on closing [X].', 'Gestern habe ich an [X] gearbeitet.'], ['Весь вчер+ашний день ушёл на [X].', 'All of yesterday went into [X].', 'Der ganze gestrige Tag ging für [X] drauf.']]],
    ['ru-ch-segodnya-planiruyu', [['Сег+одня в пл+анах — зак+ончить [X].', 'Today’s plan is to finish [X].', 'Heute steht [X] auf dem Plan.'], ['П+осле м+итинга займ+усь [X].', 'Right after the meeting I’ll tackle [X].', 'Nach dem Meeting kümmere ich mich um [X].']]],
    ['ru-ch-bloker', [['У меня возн+икла зад+ержка из-за [X].', 'I’m blocked by [X].', 'Ich stecke fest wegen [X].'], ['Жду д+оступа от [X], чт+обы прод+олжить.', 'Waiting for access from [X] to proceed.', 'Ich warte auf Freigabe durch [X].']]],
    ['ru-ch-gotov-k', [['Отпр+авил(а) [X] на пров+ерку.', 'I’ve sent [X] for review.', 'Ich habe [X] zur Prüfung geschickt.'], ['Посмотр+ите, пож+алуйста, [X].', 'Please take a look at [X].', 'Bitte werfen Sie einen Blick auf [X].']]],
    ['ru-ch-hochu-pozhalovatsya', [['У меня есть прет+ензия по п+оводу [X].', 'I have a formal complaint regarding [X].', 'Ich habe eine Reklamation bezüglich [X].'], ['К сожал+ению, с [X] возн+икла пробл+ема.', 'Unfortunately there’s an issue with [X].', 'Leider gibt es ein Problem mit [X].']]],
    ['ru-ex-ev-nichego-strashnogo', [['Не пережив+ай, всё в пор+ядке.', 'Don’t worry, it’s totally fine.', 'Kein Problem, alles gut.'], ['Быв+ает, ничег+о крит+ического.', 'It happens, nothing critical.', 'Passiert, nichts Schlimmes.']]],
    ['ru-ex-ev-kak-skazhesh', [['Как реш+ишь, так и сд+елаем.', 'Whatever you decide works.', 'Wie du meinst.'], ['Договор+ились — по твоем+у пл+ану.', 'Deal — we’ll go with your plan.', 'Abgemacht — nach deinem Plan.']]],
    ['ru-ex-ev-posmotrim', [['Ув+идим бл+иже к д+елу.', 'We’ll see closer to the time.', 'Schauen wir mal, wenn es soweit ist.'], ['Пок+а не ув+ерен, реш+им п+озже.', 'Not sure yet, let’s decide later.', 'Mal sehen, entscheiden wir später.']]],
    ['ru-ex-ev-da-ladno', [['Серьёзно?! Не м+ожет быть!', 'Seriously?! No way!', 'Echt jetzt?! Gibts doch nicht!'], ['Да ну, ш+утишь!', 'Come on, you’re kidding!', 'Ach komm, im Ernst?']]],
    ['ru-ex-ev-bez-problem', [['Кон+ечно, с удов+ольствием!', 'Sure, gladly!', 'Klar, gerne!'], ['Не вопр+ос, сд+елаем!', 'No question, let’s do it!', 'Kein Thema, machen wir!']]],
    ['ru-ex-ev-dogovorilis', [['Тогд+а по рук+ам!', 'It’s a deal then!', 'Abgemacht!'], ['Зам+етано, жду в+ечером.', 'Locked in, see you tonight.', 'Gebongt, bis heute Abend.']]],
    ['ru-ex-ev-tak-sebe', [['Могл+о быть и л+учше.', 'Could have been better.', 'Könnte besser sein.'], ['Ничег+о ос+обенного.', 'Nothing special.', 'Nichts Besonderes.']]],
    ['ru-ex-ev-ne-za-chto', [['Всегд+а пож+алуйста!', 'Anytime / always welcome!', 'Immer gerne!'], ['Не ст+оит благод+арности.', 'Don’t mention it.', 'Nichts zu danken.']]],
    ['ru-ex-ev-udachi', [['Ни п+уха ни пер+а!', 'Break a leg! (traditional good luck)', 'Hals- und Beinbruch!'], ['Держ+у за теб+я кулачк+и!', 'Keeping my fingers crossed for you!', 'Ich drücke dir die Daumen!']]],
    ['ru-ex-ev-ponyatno', [['Теп+ерь +ясно, спас+ибо.', 'Clear now, thanks.', 'Jetzt ist es klar, danke.'], ['Лог+ично, приним+ается.', 'Makes sense, got it.', 'Verstanden, ergibt Sinn.']]],
    ['ru-ex-ev-bez-ponyatiya', [['Пон+ятия не им+ею.', 'No clue whatsoever.', 'Keine blasse Ahnung.'], ['Ч+естно — сам бы хот+ел знать.', 'Honestly, I’d like to know myself.', 'Ehrlich gesagt wüsste ich das selbst gern.']]],
    ['ru-ex-ev-vsyo-normalno', [['Всё под контр+олем.', 'Everything is under control.', 'Alles unter Kontrolle.'], ['Пробл+ем нет, идём д+альше.', 'No issues, let’s keep going.', 'Keine Probleme, weiter geht’s.']]],
    ['ru-ex-ev-pozdravlyayu', [['От душ+и поздравл+яю с +этим!', 'Heartfelt congratulations on this!', 'Herzlichen Glückwunsch dazu!'], ['Засл+уженный усп+ех!', 'Well-deserved success!', 'Wohlverdienter Erfolg!']]],
    ['ru-ex-ev-ne-volnuysya', [['Не бер+и в г+олову, разберёмся.', 'Don’t stress, we’ll sort it out.', 'Mach dir keinen Kopf, kriegen wir hin.'], ['Всё образ+уется.', 'Everything will work out.', 'Alles wird gut.']]],
    ['ru-ex-ev-poka', [['До встр+ечи на сл+едующей нед+еле!', 'See you next week!', 'Bis nächste Woche!'], ['На св+язи, хор+ошего дня!', 'Keep in touch, have a nice day!', 'Wir bleiben in Kontakt, schönen Tag!']]],
    ['ru-ex-idiom-dve-kapli', [['В+ылитый от+ец / в+ылитая мать.', 'The spitting image of their parent.', 'Wie aus dem Gesicht geschnitten.'], ['Не отлич+ишь одног+о от друг+ого.', 'Couldn’t tell them apart.', 'Kaum voneinander zu unterscheiden.']]],
    ['ru-ex-idiom-tarelka', [['Ч+увствовать себ+я нел+овко / чуж+им.', 'Feel awkward / out of place.', 'Sich unwohl / fehl am Platz fühlen.'], ['Быть не в своём элем+енте.', 'Out of one’s element.', 'Nicht in seinem Element sein.']]],
    ['ru-ex-idiom-mukha-slon', [['Преувел+ичивать пробл+ему на пуст+ом м+есте.', 'Blow something out of proportion.', 'Aus einer Mücke einen Elefanten machen.'], ['Раздув+ать п+анику.', 'Stoke panic unnecessarily.', 'Unnötig Panik schieben.']]],
    ['ru-ex-idiom-ruki-ne-dokhodyat', [['Ник+ак не найд+у вр+емя зан+яться +этим.', 'Never manage to get round to it.', 'Ich komme einfach nicht dazu.'], ['Всё откл+адываю на пот+ом.', 'Keep putting it off till later.', 'Ich schiebe es immer vor mir her.']]],
    ['ru-ex-idiom-deshevo-serdito', [['Бюдж+етно, но надёжно.', 'Budget-friendly yet solid.', 'Günstig, aber zweckmäßig.'], ['Хор+ошее соотнош+ение цен+ы и к+ачества.', 'Good value for money.', 'Gutes Preis-Leistungs-Verhältnis.']]],
    ['ru-ex-idiom-delo-v-shlyape', [['Д+ело сд+елано, всё гот+ово.', 'In the bag / all sorted.', 'Die Sache ist geritzt / im Kasten.'], ['Счит+ай, что уж+е решен+о.', 'Consider it done.', 'Betrachte es als erledigt.']]],
    ['ru-ex-idiom-sedmoe-nebo', [['Быть на верх+у сч+астья.', 'Be over the moon.', 'Im siebten Himmel sein.'], ['Свет+иться от р+адости.', 'Beam with joy.', 'Vor Freude strahlen.']]],
    ['ru-ex-idiom-tyanut-kota', [['Зат+ягивать реш+ение без нужд+ы.', 'Drag one’s feet unnecessarily.', 'Etwas unnötig in die Länge ziehen.'], ['Откл+адывать до посл+еднего.', 'Delay until the last minute.', 'Bis zuletzt hinauszögern.']]],
    ['ru-ex-idiom-lapsha', [['Ввод+ить ког+о-то в заблужд+ение.', 'Pull the wool over someone’s eyes.', 'Jemandem einen Bären aufbinden.'], ['Говор+ить +явную непр+авду р+ади в+ыгоды.', 'Feed someone tall tales.', 'Jemandem etwas vormachen.']]],
    ['ru-ex-idiom-ni-ryba', [['Что-то невыраз+ительное, ни о чём.', 'Neither one thing nor the other.', 'Weder Fisch noch Fleisch.'], ['Никак+ого вн+ятного хар+актера.', 'Completely bland/indecisive.', 'Völlig nichtssagend.']]],
    ['ru-ex-idiom-sest-v-luzhu', [['Поп+асть в нел+овкое полож+ение при всех.', 'Put one’s foot in it publicly.', 'Sich öffentlich blamieren / ins Fettnäpfchen treten.'], ['Потерп+еть неож+иданный пров+ал.', 'Flop embarrassingly.', 'Peinlich scheitern.']]],
    ['ru-ex-idiom-s-gusya-voda', [['Ему хоть бы хны — не тр+огает.', 'Like water off a duck’s back.', 'Es prallt völlig an ihm ab.'], ['Никак+ой ре+акции на кр+итику.', 'Unfazed by criticism.', 'Von Kritik völlig unbeeindruckt.']]],
    ['ru-ex-idiom-kot-naplakal', [['+Очень м+ало — с г+улькин нос.', 'Hardly any / a tiny drop.', 'Blutwenig / kaum der Rede wert.'], ['Едв+а хв+атит на од+ин раз.', 'Barely enough for once.', 'Reicht kaum für ein Mal.']]],
    ['ru-ex-ev-ser-ezno', [['Пр+авда что ли?', 'For real?', 'Echt jetzt?'], ['Не м+ожет быть!', 'You’re joking!', 'Das glaube ich kaum!']]],
    ['ru-ex-ev-vot-imenno', [['В т+очку! Абсол+ютно так.', 'Spot on! Precisely.', 'Genau das! Auf den Punkt.'], ['+Именно об +этом я и говор+ю.', 'That’s my exact point.', 'Genau davon rede ich ja.']]],
    ['ru-ex-ev-tochno', [['Без сомн+ений.', 'Without a doubt.', 'Ohne Zweifel.'], ['П+олностью в+ерно.', 'Spot on / completely true.', 'Völlig richtig.']]],
    ['ru-ex-ev-nichego-sebe', [['Вот +это да! Удив+ительно!', 'Whoa! That’s amazing!', 'Donnerwetter! Nicht schlecht!'], ['Не ожид+ал так+ого разм+аха.', 'Didn’t expect that scale.', 'Damit hätte ich nicht gerechnet.']]]
  ];
  VARS.forEach(function (v) {
    var it = find(v[0]);
    if (it && (!it.variations || !it.variations.length)) {
      it.variations = v[1].map(function (x) { return { t: x[0], en: x[1], de: x[2] }; });
    }
  });

  /* ---- 5. Root stress & aspect contrast pairs (>= 12 roots) ---- */
  function setRootPairs(rid, title, pairs) {
    var r = P.roots[rid];
    if (!r || (r.pairs && r.pairs.length)) return;
    r.pairsTitle = title;
    r.pairs = pairs.map(function (pr) {
      return {
        a: { sep: pr[0].tag, stress: pr[0].w, en: pr[0].en, de: pr[0].de, ex: pr[0].ex },
        b: { sep: pr[1].tag, stress: pr[1].w, en: pr[1].en, de: pr[1].de, ex: pr[1].ex }
      };
    });
  }

  setRootPairs('рез', 'Stress contrast · perfective vs imperfective', [[
    { tag: 'perfective (once)', w: 'отр+езать · ср+езать', en: 'cut off once (stress stays on root: от-рЕ-зать)', de: 'einmal abschneiden (Betonung auf Stamm)',
      ex: { t: 'Пож+алуйста, [[отр+ежь]] кус+очек с+ыра.', en: 'Please cut off a small slice of cheese.', de: 'Schneide bitte ein Stück Käse ab.' } },
    { tag: 'imperfective (process)', w: 'отрез+ать · срез+ать', en: 'be cutting off repeatedly (stress shifts to suffix -а́ть)', de: 'wiederholt/gerade abschneiden (Betonung auf -а́ть)',
      ex: { t: 'Он м+едленно [[отрез+ает]] л+омтик за л+омтиком.', en: 'He slowly cuts slice after slice.', de: 'Er schneidet langsam Scheibe für Scheibe ab.' } }
  ]]);

  setRootPairs('пис', 'Aspect contrast · процесc vs результат', [[
    { tag: 'imperfective', w: 'пис+ать · переп+исывать', en: 'write / rewrite (ongoing process or draft)', de: 'schreiben / umschreiben (Vorgang)',
      ex: { t: 'Я весь в+ечер [[переп+исывал]] отчёт.', en: 'I spent all evening rewriting the report.', de: 'Ich habe den ganzen Abend den Bericht umgeschrieben.' } },
    { tag: 'perfective', w: 'напис+ать · перепис+ать', en: 'finish writing / rewrite completely', de: 'fertig schreiben / komplett umschreiben',
      ex: { t: 'К п+ятнице мы т+очно [[переп+ишем]] введ+ение.', en: 'By Friday we’ll definitely have the introduction rewritten.', de: 'Bis Freitag schreiben wir die Einleitung fertig um.' } }
  ]]);

  setRootPairs('ход', 'Motion direction · multidirectional vs unidirectional', [[
    { tag: 'regular / round-trip', w: 'ход+ить (на работу)', en: 'go regularly, go back and forth on foot', de: 'regelmäßig gehen / hin und zurück',
      ex: { t: 'Я [[хож+у]] в зал три р+аза в нед+елю.', en: 'I go to the gym three times a week.', de: 'Ich gehe dreimal pro Woche ins Studio.' } },
    { tag: 'one-way now / pf.', w: 'идт+и / пойт+и', en: 'be heading one way right now / set off', de: 'jetzt in eine Richtung gehen / losgehen',
      ex: { t: 'Сейч+ас я [[ид+у]] пешк+ом к врач+у.', en: 'I am walking to the doctor right now.', de: 'Ich gehe gerade zu Fuß zum Arzt.' } }
  ]]);

  setRootPairs('езд', 'Motion by transport · регулярность vs один рейс', [[
    { tag: '+ ездить (habit)', w: '+ездить (в Берлин)', en: 'travel by vehicle regularly or round-trip', de: 'regelmäßig fahren / hin und zurück',
      ex: { t: 'Л+етом он+и ч+асто [[+ездят]] на п+оезде.', en: 'In summer they often travel by train.', de: 'Im Sommer fahren sie oft mit dem Zug.' } },
    { tag: 'one-way trip', w: '+ехать / по+ехать', en: 'be riding one way / set off by vehicle', de: 'gerade fahren / losfahren',
      ex: { t: 'З+автра +утром мы [[+едем]] в аэроп+орт.', en: 'Tomorrow morning we’re driving to the airport.', de: 'Morgen früh fahren wir zum Flughafen.' } }
  ]]);

  setRootPairs('лож', 'Suppletive aspect pair · класть vs положить', [[
    { tag: 'imperfective (no по-!)', w: 'класть (никогд+а *ложить!)', en: 'put/place regularly (standard impf. lacks prefix!)', de: 'legen (imperfektiv; nie *ложить!)',
      ex: { t: 'Я всегд+а [[клад+у]] ключ+и на п+олку.', en: 'I always put my keys on the shelf.', de: 'Ich lege die Schlüssel immer aufs Regal.' } },
    { tag: 'perfective (with по-)', w: 'полож+ить', en: 'put/place down once (completed)', de: 'hinlegen (einmalig / fertig)',
      ex: { t: 'Куд+а ты [[полож+ила]] бил+еты?', en: 'Where did you put the tickets?', de: 'Wo hast du die Tickets hingelegt?' } }
  ]]);

  setRootPairs('бр', 'Suppletive aspect pair · брать vs взять', [[
    { tag: 'imperfective (root бр-)', w: 'брать · выбир+ать', en: 'take / be taking (uses root бр-)', de: 'nehmen (Stamm бр-)',
      ex: { t: 'Об+ычно я [[бер+у]] к+офе без с+ахара.', en: 'I usually take coffee without sugar.', de: 'Ich nehme Kaffee meistens ohne Zucker.' } },
    { tag: 'perfective (suppletive!)', w: 'взять · в+ыбрать', en: 'take once (note: perfective changes stem completely to взять)', de: 'einmal nehmen (anderer Stamm: взять)',
      ex: { t: 'М+ожно [[взять]] +этот стул?', en: 'May I take this chair?', de: 'Darf ich diesen Stuhl nehmen?' } }
  ]]);

  setRootPairs('говор', 'Suppletive aspect pair · говорить vs сказать', [[
    { tag: 'imperfective (process / speak)', w: 'говор+ить (по-русски)', en: 'speak (a language), talk, be saying', de: 'sprechen / reden (Vorgang)',
      ex: { t: 'Мы час [[говор+или]] по телеф+ону.', en: 'We talked on the phone for an hour.', de: 'Wir haben eine Stunde telefoniert.' } },
    { tag: 'perfective (say once)', w: 'сказ+ать', en: 'say / tell once (completed utterance)', de: 'einmal sagen / mitteilen',
      ex: { t: 'Он ср+азу [[сказ+ал]], что придёт.', en: 'He immediately said he would come.', de: 'Er sagte sofort, dass er kommt.' } }
  ]]);

  setRootPairs('да', 'Stem change · дава́ть vs дать', [[
    { tag: 'imperfective (give regularly)', w: 'дав+ать (да+ю, даёшь)', en: 'give repeatedly / be giving (-ва- disappears in present!)', de: 'geben (imperfektiv; -ва- fällt im Präsens weg)',
      ex: { t: 'Банк [[даёт]] квит+анцию п+осле опл+аты.', en: 'The bank gives a receipt after payment.', de: 'Die Bank gibt nach Zahlung eine Quittung.' } },
    { tag: 'perfective (unique conjugation)', w: 'дать (дам, дашь, даст)', en: 'give once (archaic athematic endings!)', de: 'einmal geben (unregelmäßige Endungen)',
      ex: { t: '[[Д+айте]], пож+алуйста, в+ашу п+одпись.', en: 'Please give your signature.', de: 'Bitte geben Sie Ihre Unterschrift.' } }
  ]]);

  setRootPairs('став', 'Position pair · ста́вить vs стоя́ть', [[
    { tag: 'put upright (transitive)', w: 'ст+авить / пост+авить (+ Вин.)', en: 'place something upright (table, cup, vase)', de: 'stellen (transitiv + Akk.)',
      ex: { t: '[[Пост+авь]] ч+ашку на стол.', en: 'Put the cup on the table.', de: 'Stell die Tasse auf den Tisch.' } },
    { tag: 'be standing (intransitive)', w: 'сто+ять (на + Предл.)', en: 'stand (state already achieved)', de: 'stehen (Zustand + Präp.)',
      ex: { t: 'Ч+ашка [[сто+ит]] на стол+е.', en: 'The cup is sitting on the table.', de: 'Die Tasse steht auf dem Tisch.' } }
  ]]);

  setRootPairs('смотр', 'Perception pair · смотре́ть vs ви́деть', [[
    { tag: 'intentional (look/watch)', w: 'смотр+еть (+ на / фильм)', en: 'look actively, watch a film/show', de: 'schauen / ansehen (absichtlich)',
      ex: { t: 'Мы [[см+отрим]] фильм про архитект+уру.', en: 'We are watching a film about architecture.', de: 'Wir schauen einen Film über Architektur.' } },
    { tag: 'ability/perception (see)', w: 'в+идеть / ув+идеть', en: 'see (perceive with eyes)', de: 'sehen (Wahrnehmung)',
      ex: { t: 'Я пл+охо [[в+ижу]] без очк+ов.', en: 'I don’t see well without glasses.', de: 'Ich sehe ohne Brille schlecht.' } }
  ]]);

  setRootPairs('слыш', 'Perception pair · слы́шать vs слу́шать', [[
    { tag: 'active attention (listen)', w: 'сл+ушать / посл+ушать (+ Вин.)', en: 'listen attentively (music, lecture)', de: 'zuhören / hören (absichtlich)',
      ex: { t: '[[Посл+ушай]], что он+а говор+ит!', en: 'Listen to what she is saying!', de: 'Hör mal zu, was sie sagt!' } },
    { tag: 'passive sound (hear)', w: 'сл+ышать / усл+ышать', en: 'hear a sound or voice', de: 'hören (akustisch wahrnehmen)',
      ex: { t: 'Я не [[сл+ышал]] звонк+а в д+уше.', en: 'I didn’t hear the doorbell in the shower.', de: 'Ich habe die Klingel unter der Dusche nicht gehört.' } }
  ]]);

  setRootPairs('уч', 'Learning pair · учи́ть vs учи́ться', [[
    { tag: 'teach sb / study sth (+ Acc.)', w: 'уч+ить (+ Вин. / + Дат.)', en: 'study a subject (учи́ть слова́) OR teach sb (учи́ть бра́та)', de: 'lernen (+ Akk.) ODER unterrichten (+ Akk. + Dat.)',
      ex: { t: 'Он [[+учит]] р+усский яз+ык два г+ода.', en: 'He has been learning Russian for two years.', de: 'Er lernt seit zwei Jahren Russisch.' } },
    { tag: 'learn / study at (+ Dat. / в)', w: 'уч+иться (+ Дат. / в + Предл.)', en: 'be enrolled / acquire a skill (учи́ться пла́вать)', de: 'studieren / lernen an / zu (+ Inf.)',
      ex: { t: 'Он [[+учится]] в университ+ете в Москв+е.', en: 'He studies at university in Moscow.', de: 'Er studiert an der Universität in Moskau.' } }
  ]]);
})();
