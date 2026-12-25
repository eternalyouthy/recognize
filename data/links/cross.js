/* Cross-language sense-level links between the German (de), English (en) and Russian (ru) packs.
 * Always loaded with the app shell so cards can show 'In other languages' without loading other packs.
 * Each entry maps language code -> [itemId, displayText] plus an optional multilingual note { ru, en, de }.
 * Russian displayText uses '+' before the stressed vowel (converted to combining acute on registration). */
GT.link([
  {"de": ["it-sec-schwachstelle", "die Schwachstelle"], "en": ["en:vulnerability:n:main", "vulnerability"], "ru": ["ru-pro-uyazvimost", "уязв+имость"], "note": {"ru": "В нем. и рус. внутренняя форма прозрачна: schwach + Stelle («слабое место»), уязвимый + -ость; англ. vulnerability — от лат. vulnerāre («ранить»).", "en": "In German and Russian the inner form is transparent: schwach + Stelle (“weak spot”), уязвимый (“woundable”) + -ость; English vulnerability is from Latin vulnerāre (“to wound”).", "de": "Im Deutschen und Russischen ist die Bildung durchsichtig: schwach + Stelle, уязвимый („verwundbar“) + -ость; engl. vulnerability stammt aus lat. vulnerāre („verwunden“)."}},
  {"de": ["it-sec-angriff", "der Angriff"], "ru": ["ru-pro-ataka", "ат+ака"]},
  {"de": ["it-sec-angreifer", "der Angreifer"], "ru": ["ru-pro-zloumyshlennik", "злоум+ышленник"], "note": {"ru": "В официальных отчётах: der Angreifer / злоумышленник (букв. «замышляющий зло»).", "en": "Standard term in incident reports: der Angreifer / злоумышленник (lit. “evil-plotter”).", "de": "Standardbegriff in Vorfallsberichten: der Angreifer / злоумышленник (wörtl. „Übel-Planer“)."}},
  {"de": ["it-sec-berechtigung", "die Berechtigung"], "en": ["en:permission:n:main", "permission"]},
  {"de": ["it-sec-verschluesselung", "die Verschlüsselung"], "en": ["en:encryption:n:main", "encryption"], "note": {"ru": "Нем. Verschlüsselung образовано от der Schlüssel («ключ»); англ. encryption — от греч. kryptós («скрытый»).", "en": "German Verschlüsselung is built from der Schlüssel (“key”); English encryption comes from Greek kryptós (“hidden”).", "de": "Dt. Verschlüsselung ist von der Schlüssel abgeleitet; engl. encryption stammt von griech. kryptós („verborgen“)."}},
  {"de": ["it-sec-phishing", "das Phishing"], "en": ["en:phishing:n:main", "phishing"], "ru": ["ru-pro-fishing", "ф+ишинг"], "note": {"ru": "Международный ИБ-термин (1990-е, от англ. fishing — «рыбалка, выуживание данных»).", "en": "International security term (1990s, respelling of fishing — luring users into revealing data).", "de": "Internationaler IT-Sicherheitsbegriff (1990er, zu engl. fishing — „Angeln“ nach Zugangsdaten)."}},
  {"de": ["it-sec-sicherheitsvorfall", "der Sicherheitsvorfall"], "en": ["en:incident:n:main", "incident"], "ru": ["ru-pro-incident", "инцид+ент"], "note": {"ru": "Инцидент ИБ: нем. der Sicherheitsvorfall (или кратко der Vorfall), англ. (security) incident, рус. инцидент (ИБ).", "en": "Security incident: German der Sicherheitsvorfall (or der Vorfall), English (security) incident, Russian инцидент (ИБ).", "de": "Sicherheitsvorfall: dt. der Sicherheitsvorfall (oder der Vorfall), engl. (security) incident, russ. инцидент (ИБ)."}},
  {"de": ["r-fallen-vorfall", "der Vorfall"], "en": ["en:incident:n:main", "incident"], "ru": ["ru-pro-incident", "инцид+ент"]},
  {"de": ["it-sec-firewall", "die Firewall"], "en": ["en:firewall:n:main", "firewall"]},
  {"de": ["it-sec-2fa", "die Zwei-Faktor-Authentifizierung"], "en": ["en:multi-factor-authentication:n:main", "multi-factor authentication"]},
  {"de": ["it-sec-zugriff", "der Zugriff"], "en": ["en:access:n:main", "access"], "ru": ["ru-pro-dostup", "д+оступ"]},
  {"de": ["it-sec-schadsoftware", "die Schadsoftware"], "ru": ["ru-pro-vredonosny", "вредон+осный"], "note": {"ru": "Оба термина построены от корня «вред»: нем. Schad- (der Schaden) + Software; рус. вредоносный («приносящий вред», вредоносное ПО).", "en": "Both terms are built on “harm”: German Schad- (der Schaden) + Software; Russian вредоносный (“harm-carrying”, вредоносное ПО = malware).", "de": "Beide Begriffe enthalten „Schaden“: dt. Schad- (der Schaden) + Software; russ. вредоносный („Schaden tragend“, вредоносное ПО = Schadsoftware)."}},
  {"de": ["it-sec-bedrohung", "die Bedrohung"], "en": ["en:threat:n:main", "threat"], "ru": ["ru-pro5-ugroza", "угр+оза"]},
  {"de": ["it-sec-eindaemmen", "eindämmen"], "en": ["en:containment:n:main", "containment"], "note": {"ru": "Локализация инцидента: нем. глагол eindämmen (от der Damm — «дамба») и англ. существительное containment.", "en": "Incident containment: German verb eindämmen (from der Damm “dyke”) and English noun containment.", "de": "Eindämmung eines Vorfalls: dt. Verb eindämmen (von der Damm) und engl. Substantiv containment."}},
  {"de": ["it-sec-uebergabe", "die Übergabe"], "en": ["en:handover:n:main", "handover"]},
  {"de": ["it-sec-bericht", "der Bericht"], "ru": ["ru-pro-otchyot", "отчёт"]},
  {"de": ["it-sec-ueberwachen", "überwachen"], "en": ["en:monitoring:n:main", "monitoring"], "note": {"ru": "Нем. глагол überwachen («вести наблюдение, мониторить») и англ. существительное monitoring.", "en": "German verb überwachen (“to monitor”) and English noun monitoring.", "de": "Dt. Verb überwachen und engl. Substantiv monitoring."}},
  {"de": ["it-sec-datenleck", "das Datenleck"], "en": ["en:breach:n:main", "breach"], "ru": ["ru-pro-utechka", "ут+ечка"], "note": {"ru": "Утечка данных: нем. das Datenleck и англ. leak родственны (герм. *lek- «течь»); рус. утечка — от у- + течь.", "en": "Data leak / breach: German das Leck and English leak are Germanic cognates; Russian утечка is у- (“away”) + течь (“to flow”).", "de": "Datenleck: dt. das Leck und engl. leak sind germanische Kognaten; russ. утечка besteht aus у- („weg“) + течь („fließen“)."}},
  {"de": ["it-sec-anhang", "der Anhang"], "en": ["en:attachment:n:main", "attachment"]},
  {"de": ["it-sec-passwort", "das Passwort"], "ru": ["ru-pro-parol", "пар+оль"], "note": {"ru": "Род различается: нем. das Passwort (ср. р.), рус. паро́ль (м. р., из фр. parole — «слово»).", "en": "Note the gender: German das Passwort (neuter), Russian паро́ль (masculine, from French parole “word”).", "de": "Genus beachten: dt. das Passwort (Neutrum), russ. паро́ль (Maskulinum, aus frz. parole „Wort“)."}},
  {"de": ["it-sec-zugangsdaten", "die Zugangsdaten"], "en": ["en:credential:n:main", "credential"]},
  {"de": ["it-sec-benutzerkonto", "das Benutzerkonto"], "en": ["en:account:n:main", "account"], "ru": ["ru-r-pis-uchyotnaya-zapis", "учётная з+апись"]},
  {"de": ["it-sec-anmelden", "sich anmelden"], "ru": ["ru-r-hod-vhodit", "вход+ить"], "note": {"ru": "Вход в систему: нем. sich anmelden («заявить о себе»), рус. войти в систему (сущ. вход — ru-r-hod-vhod).", "en": "Logging in: German sich anmelden, Russian войти в систему (noun: вход).", "de": "Anmeldung im System: dt. sich anmelden, russ. войти в систему (Substantiv: вход)."}},
  {"de": ["it-sec-endgeraet", "das Endgerät"], "en": ["en:device:n:main", "device"]},
  {"de": ["it-sec-datenschutz", "der Datenschutz"], "en": ["en:privacy:n:main", "privacy"]},
  {"de": ["it-sec-richtlinie", "die Richtlinie"], "en": ["en:policy:n:main", "policy"]},
  {"de": ["it-sec-vorgabe", "die Vorgabe"], "en": ["en:requirement:n:main", "requirement"]},
  {"de": ["it-dev-anforderung", "die Anforderung"], "en": ["en:requirement:n:main", "requirement"]},
  {"de": ["it-sec-massnahme", "die Maßnahme"], "en": ["en:action:n:main", "action"]},
  {"de": ["it-sec-bewerten", "bewerten"], "en": ["en:evaluate:v:main", "evaluate"]},
  {"de": ["it-sec-auswerten", "auswerten"], "en": ["en:evaluate:v:main", "evaluate"]},
  {"de": ["it-sec-nachweis", "der Nachweis"], "en": ["en:proof:n:main", "proof"]},
  {"de": ["it-sec-sensibilisierung", "die Sensibilisierung"], "en": ["en:raise-awareness:chunk:main", "raise awareness"]},
  {"de": ["it-sec-zertifikat", "das Zertifikat"], "en": ["en:certificate:n:main", "certificate"]},
  {"de": ["it-sec-aktualisieren", "aktualisieren"], "en": ["en:update:n:main", "update"], "ru": ["ru-pro-obnovlenie", "обновл+ение"], "note": {"ru": "Нем. глагол aktualisieren («обновлять») и сущ. англ. update / рус. обновле́ние (от но́вый).", "en": "German verb aktualisieren (“to update”) alongside the nouns English update / Russian обновле́ние (from но́вый “new”).", "de": "Dt. Verb aktualisieren neben den Substantiven engl. update / russ. обновле́ние (von но́вый „neu“)."}},
  {"de": ["it-sec-wiederherstellen", "wiederherstellen"], "en": ["en:restore:v:main", "restore"]},
  {"de": ["it-sec-datensicherung", "die Datensicherung"], "en": ["en:backup:n:main", "backup"], "ru": ["ru-pro-rezervnaya-kopiya", "рез+ервная к+опия"]},
  {"de": ["it-sec-notfallplan", "der Notfallplan"], "en": ["en:contingency-plan:n:main", "contingency plan"]},
  {"de": ["it-infra-server", "der Server"], "en": ["en:server:n:main", "server"], "ru": ["ru-pro-server", "с+ервер"]},
  {"de": ["it-infra-netzwerk", "das Netzwerk"], "en": ["en:network:n:main", "network"], "ru": ["ru-pro-set", "сеть"]},
  {"de": ["it-infra-ausfall", "der Ausfall"], "en": ["en:outage:n:main", "outage"], "ru": ["ru-pro-sboy", "сбой"]},
  {"de": ["r-fallen-ausfallen", "ausfallen"], "en": ["en:break-down:phr:main", "break down"], "ru": ["ru-pro-upast", "уп+асть"], "note": {"ru": "Общий образ падения при отказе техники: нем. ausfallen (от fallen), англ. break down, рус. разг. упа́сть («сервер упал»).", "en": "Shared metaphor of falling/collapsing when a system fails: German ausfallen (from fallen), English break down, Russian colloquial упа́сть (“the server went down”).", "de": "Gemeinsames Bild des Fallens bei Systemausfall: dt. ausfallen (zu fallen), engl. break down, russ. ugs. упа́сть („der Server ist ausgefallen“)."}},
  {"de": ["it-dev-deployen", "deployen"], "en": ["en:deployment:n:main", "deployment"]},
  {"de": ["it-dev-commit", "der Commit"], "en": ["en:commit:n:main", "commit"]},
  {"de": ["it-comm-fehler", "der Fehler"], "en": ["en:bug:n:main", "bug"], "ru": ["ru-pro-oshibka", "ош+ибка"]},
  {"de": ["it-comm-beheben", "beheben"], "en": ["en:remediation:n:main", "remediation"], "ru": ["ru-r27-r-prav-ispravit", "испр+авить"], "note": {"ru": "Устранение ошибки или уязвимости: глаголы нем. beheben и рус. испра́вить / исправля́ть, англ. сущ. remediation.", "en": "Fixing a bug or vulnerability: verbs German beheben and Russian испра́вить / исправля́ть, English noun remediation.", "de": "Behebung eines Fehlers oder einer Lücke: Verben dt. beheben und russ. испра́вить / исправля́ть, engl. Substantiv remediation."}},
  {"en": ["en:developer:n:main", "developer"], "ru": ["ru-pro-razrabotchik", "разраб+отчик"]},
  {"en": ["en:release:n:software", "release"], "ru": ["ru-pro-reliz", "рел+из"]},
  {"en": ["en:branch:n:main", "branch"], "ru": ["ru-pro-vetka", "в+етка"], "note": {"ru": "В обоих языках «ветка дерева» перенесена на ветку в Git (branch / ве́тка).", "en": "In both languages “tree branch” was extended to a version-control branch (branch / ве́тка).", "de": "In beiden Sprachen wurde „Zweig eines Baumes“ auf den Entwicklungszweig in Git übertragen (branch / ве́тка)."}},
  {"de": ["b1-work-besprechung", "die Besprechung"], "ru": ["ru-pro-soveshchanie", "совещ+ание"], "note": {"ru": "Осторожно с ложным другом: рабочая встреча по-русски — совеща́ние (или встре́ча), а «ми́тинг» (ru-w-miting) — политическая акция.", "en": "Watch out for the false friend: a work meeting in Russian is совеща́ние, whereas ми́тинг (ru-w-miting) is a political rally.", "de": "Vorsicht vor dem falschen Freund: eine Besprechung heißt auf Russisch совеща́ние, während ми́тинг (ru-w-miting) eine politische Kundgebung ist."}},
  {"de": ["it-comm-meeting", "das Meeting"], "ru": ["ru-pro-soveshchanie", "совещ+ание"]},
  {"de": ["pro-office-frist", "die Frist"], "en": ["en:deadline:n:main", "deadline"], "ru": ["ru-pro-srok", "срок"]},
  {"de": ["r-geben-aufgabe", "die Aufgabe"], "en": ["en:task:n:main", "task"], "ru": ["ru-pro-zadacha", "зад+ача"]},
  {"de": ["pro-office-abstimmen", "abstimmen"], "en": ["en:negotiate:v:main", "negotiate"], "ru": ["ru-pro-soglasovyvat", "соглас+овывать"], "note": {"ru": "Согласование в работе: нем. abstimmen, англ. negotiate, рус. согласо́вывать.", "en": "Coordinating and agreeing terms at work: German abstimmen, English negotiate, Russian согласо́вывать.", "de": "Abstimmung im Arbeitsalltag: dt. abstimmen, engl. negotiate, russ. согласо́вывать."}},
  {"de": ["pro-office-abstimmen", "abstimmen"], "ru": ["ru-w-golosovat", "голосов+ать"], "note": {"ru": "Второе значение нем. abstimmen (über + Akk.) — «голосовать».", "en": "Second meaning of German abstimmen (über + acc.) — “to vote”.", "de": "Zweite Bedeutung von dt. abstimmen (über + Akk.) — „wählen, abstimmen“."}},
  {"en": ["en:reminder:n:main", "reminder"], "ru": ["ru-pro-napominanie", "напомин+ание"]},
  {"de": ["it-comm-rueckmeldung", "die Rückmeldung"], "en": ["en:feedback:n:main", "feedback"]},
  {"de": ["pro-office-absprache", "die Absprache"], "en": ["en:arrangement:n:main", "arrangement"]},
  {"de": ["pro-office-prioritaet", "die Priorität"], "en": ["en:priority:n:main", "priority"]},
  {"de": ["pro-office-protokoll", "das Protokoll"], "en": ["en:minutes:n:main", "minutes"]},
  {"de": ["pro-office-auslastung", "die Auslastung"], "en": ["en:workload:n:main", "workload"], "ru": ["ru-pro-nagruzka", "нагр+узка"]},
  {"de": ["b1-work-bewerben", "sich bewerben"], "en": ["en:apply:v:main", "apply"]},
  {"de": ["b1-work-erfahrung", "die Erfahrung"], "en": ["en:experience:n:main", "experience"], "ru": ["ru-w-opyt", "+опыт"]},
  {"de": ["b1-work-kuendigen", "kündigen"], "ru": ["ru-w-uvolnyatsya", "увольн+яться"], "note": {"ru": "Нем. kündigen означает и «уволиться самому», и «уволить сотрудника»; в русском они различаются частицей -ся (уво́литься vs уво́лить).", "en": "German kündigen means both “to resign” and “to dismiss”; Russian distinguishes them with -ся (уво́литься “resign” vs уво́лить “fire”).", "de": "Dt. kündigen heißt sowohl selbst kündigen als auch jemanden entlassen; das Russische unterscheidet mit -ся (уво́литься vs уво́лить)."}},
  {"de": ["b1-work-vertrag", "der Vertrag"], "en": ["en:contract:n:main", "contract"]},
  {"de": ["b1-work-ueberstunde", "die Überstunde"], "en": ["en:overtime:n:main", "overtime"], "ru": ["ru-pro5-sverhurochnye", "сверхур+очные"]},
  {"de": ["b1-work-verantwortlich", "verantwortlich"], "en": ["en:responsible:adj:main", "responsible"]},
  {"de": ["b2-beruf-aufstiegsmoeglichkeit", "die Aufstiegsmöglichkeit"], "en": ["en:opportunity:n:main", "opportunity"]},
  {"de": ["b2-beruf-selbststaendig", "sich selbstständig machen"], "en": ["en:self-employed:adj:main", "self-employed"]},
  {"de": ["b2-beruf-einarbeitung", "die Einarbeitung"], "en": ["en:onboarding:n:main", "onboarding"]},
  {"de": ["b2-beruf-probezeit", "die Probezeit"], "en": ["en:probation:n:main", "probation"]},
  {"de": ["b2-beruf-befoerderung", "die Beförderung"], "en": ["en:promotion:n:career", "promotion"], "ru": ["ru-w-povyshenie", "повыш+ение"]},
  {"de": ["b2-beruf-kuendigungsfrist", "die Kündigungsfrist"], "en": ["en:notice-period:n:main", "notice period"]},
  {"en": ["en:colleague:n:main", "colleague"], "ru": ["ru-w-kollega", "колл+ега"]},
  {"en": ["en:salary:n:main", "salary"], "ru": ["ru-w-zarplata", "зарпл+ата"]},
  {"en": ["en:annual-leave:n:main", "annual leave"], "ru": ["ru-w-otpusk", "+отпуск"]},
  {"en": ["en:line-manager:n:main", "line manager"], "ru": ["ru-w-nachalnik", "нач+альник"]},
  {"en": ["en:manager:n:main", "manager"], "ru": ["ru-r-vod-rukovoditel", "руковод+итель"]},
  {"de": ["r-fuehren-fuehrung", "die Führung"], "en": ["en:management:n:main", "management"], "ru": ["ru-r-vod-rukovodstvo", "руков+одство"], "note": {"ru": "Нем. die Führung (от führen «вести») и рус. руково́дство (рук- «рука» + -вод- «водить») построены на одном образе управления.", "en": "German die Führung (from führen “to lead”) and Russian руково́дство (рук- “hand” + -вод- “lead”) share the same metaphor of leading.", "de": "Dt. die Führung (zu führen) und russ. руково́дство (рук- „Hand“ + -вод- „führen“) nutzen dasselbe Bild des Führens."}},
  {"de": ["r-fuehren-fuehren", "führen"], "en": ["en:manage:v:main", "manage"], "ru": ["ru-r-vod-rukovodit", "руковод+ить"]},
  {"de": ["r-geben-arbeitgeber", "der Arbeitgeber"], "en": ["en:employer:n:main", "employer"]},
  {"de": ["r-stellen-angestellte", "der Angestellte"], "en": ["en:employee:n:main", "employee"]},
  {"en": ["en:employment:n:main", "employment"], "ru": ["ru-w-trudoustroystvo", "трудоустр+ойство"]},
  {"en": ["en:burnout:n:main", "burnout"], "ru": ["ru-w-vygoranie", "выгор+ание"], "note": {"ru": "Рус. выгора́ние — точная поморфемная калька англ. burnout (вы- «до конца» + гор- «гореть»).", "en": "Russian выгора́ние is an exact morpheme-by-morpheme calque of English burnout (вы- “out” + гор- “burn”).", "de": "Russ. выгора́ние ist eine genaue Lehnübersetzung von engl. burnout (вы- „aus“ + гор- „brennen“)."}},
  {"en": ["en:flexible:adj:main", "flexible"], "ru": ["ru-w-grafik", "гр+афик"], "note": {"ru": "Типичное сочетание: flexible working hours / ги́бкий гра́фик.", "en": "Typical collocation: flexible working hours / ги́бкий гра́фик.", "de": "Typische Verbindung: flexible working hours / ги́бкий гра́фик (flexible Arbeitszeiten)."}},
  {"de": ["b1-health-untersuchung", "die Untersuchung"], "en": ["en:check-up:n:main", "check-up"]},
  {"de": ["b1-health-behandeln", "behandeln"], "en": ["en:treatment:n:main", "treatment"], "note": {"ru": "Нем. глагол behandeln («лечить», сущ. die Behandlung) и англ. сущ. treatment.", "en": "German verb behandeln (“to treat”, noun die Behandlung) and English noun treatment.", "de": "Dt. Verb behandeln (Substantiv die Behandlung) und engl. Substantiv treatment."}},
  {"de": ["b1-health-rezept", "das Rezept"], "en": ["en:prescription:n:main", "prescription"], "ru": ["ru-w-recept", "рец+епт"], "note": {"ru": "Из лат. receptum / recipe! («возьми!»). Нем. das Rezept и рус. реце́пт означают и рецепт врача, и кулинарный рецепт; англ. prescription — только медицинский.", "en": "From Latin receptum / recipe! (“take!”). German das Rezept and Russian реце́пт mean both a medical prescription and a cooking recipe; English prescription is medical only.", "de": "Aus lat. receptum / recipe! („nimm!“). Dt. das Rezept und russ. реце́пт bedeuten Arzt- und Kochrezept; engl. prescription ist nur medizinisch."}},
  {"de": ["r-schreiben-verschreiben", "verschreiben"], "ru": ["ru-r-pis-vypisyvat", "вып+исывать"], "note": {"ru": "Выписать рецепт / лекарство: в обоих языках приставочный глагол от «писать» (ver- + schreiben / вы- + пи́сывать).", "en": "To prescribe medicine: both languages use a prefixed verb of “write” (ver- + schreiben / вы- + пи́сывать).", "de": "Ein Medikament verschreiben: beide Sprachen nutzen ein Präfixverb zu „schreiben“ (ver- + schreiben / вы- + пи́сывать)."}},
  {"de": ["b1-health-krankenkasse", "die Krankenkasse"], "en": ["en:insurance:n:main", "insurance"]},
  {"de": ["b1-health-ueberweisung", "die Überweisung"], "en": ["en:referral:n:main", "referral"], "note": {"ru": "В медицинском значении — направление к врачу-специалисту (die Überweisung / referral).", "en": "In the medical sense: a referral to a specialist (die Überweisung / referral).", "de": "Im medizinischen Sinn: die Überweisung zum Facharzt (engl. referral)."}},
  {"de": ["b1-health-ueberweisung", "die Überweisung"], "ru": ["ru-r-vod-perevod", "перев+од"], "note": {"ru": "В финансовом значении: банковский перевод (die Überweisung / перево́д).", "en": "In the banking sense: a money transfer (die Überweisung / перево́д).", "de": "Im Bankwesen: die Geldüberweisung (die Überweisung / перево́д)."}},
  {"de": ["b1-health-temperatur", "die Temperatur"], "ru": ["ru-w-temperatura", "температ+ура"], "note": {"ru": "Из лат. temperātūra. В обоих языках «у меня температура / ich habe Temperatur» без уточнения значит «повышенная температура, жар».", "en": "From Latin temperātūra. In both languages “у меня температура / ich habe Temperatur” alone means “I have a fever”.", "de": "Aus lat. temperātūra. In beiden Sprachen bedeutet „ich habe Temperatur / у меня температура“ allein schon „erhöhte Temperatur, Fieber“."}},
  {"de": ["b1-health-medizin", "die Medizin"], "ru": ["ru-w-lekarstvo", "лек+арство"]},
  {"de": ["b1-health-husten", "der Husten"], "ru": ["ru-w-kashel", "к+ашель"], "note": {"ru": "Когнаты: др.-в.-нем. huosto и рус. ка́шель восходят к одному и.-е. звукоподражательному корню *kʷās- (DWDS/Pfeifer, Фасмер).", "en": "Cognates: Old High German huosto and Russian ка́шель both go back to the Indo-European onomatopoeic root *kʷās- (DWDS/Pfeifer, Vasmer).", "de": "Kognaten: ahd. huosto und russ. ка́шель gehen auf dieselbe idg. lautmalerische Wurzel *kʷās- zurück (DWDS/Pfeifer, Vasmer)."}},
  {"de": ["b1-health-infektion", "die Infektion"], "en": ["en:infection:n:main", "infection"]},
  {"de": ["b1-health-stress", "der Stress"], "en": ["en:stress:n:main", "stress"]},
  {"de": ["b1-health-erholen", "sich erholen"], "en": ["en:recover:v:health", "recover"]},
  {"de": ["b1-health-pflegen", "pflegen"], "en": ["en:maintain:v:main", "maintain"], "note": {"ru": "Во втором значении нем. pflegen (данные, систему, код) соответствует англ. maintain.", "en": "In its second sense (maintaining data, a system or code), German pflegen matches English maintain.", "de": "In der zweiten Bedeutung (Daten, ein System pflegen) entspricht dt. pflegen dem engl. maintain."}},
  {"de": ["b1-health-fuehlen", "sich fühlen"], "ru": ["ru-w-chuvstvovat", "ч+увствовать себ+я"]},
  {"de": ["b1-health-abhaengig", "abhängig"], "en": ["en:dependent:adj:main", "dependent"], "note": {"ru": "Одинаковая внутренняя форма: нем. ab- + hängen — калька с лат. dē- + pendēre («свисать → зависеть»), откуда англ. dependent.", "en": "Same inner metaphor: German ab- + hängen is a calque of Latin dē- + pendēre (“hang from → depend”), the source of English dependent.", "de": "Gleiches Bild: dt. ab- + hängen ist eine Lehnübersetzung von lat. dē- + pendēre („herabhängen → abhängen“), woraus engl. dependent stammt."}},
  {"de": ["b1-health-vorsichtig", "vorsichtig"], "en": ["en:careful:adj:main", "careful"]},
  {"en": ["en:sick-leave:n:main", "sick leave"], "ru": ["ru-w-bolnichny", "больн+ичный"]},
  {"de": ["b1-health-ergebnis", "das Ergebnis"], "en": ["en:outcome:n:main", "outcome"]},
  {"de": ["b1-everyday-obwohl", "obwohl"], "ru": ["ru-w-hotya", "хот+я"], "note": {"ru": "В отличие от нем. obwohl (придаточное с глаголом в конце), рус. хотя́ порядок слов не меняет.", "en": "Unlike German obwohl (subordinate clause with verb-final order), Russian хотя́ does not change word order.", "de": "Anders als dt. obwohl (Nebensatz mit Verb am Ende) ändert russ. хотя́ die Wortstellung nicht."}},
  {"de": ["b1-everyday-trotzdem", "trotzdem"], "ru": ["ru-w-vsyo-ravno", "всё равн+о"]},
  {"de": ["b1-everyday-erledigen", "erledigen"], "en": ["en:deal-with:phr:main", "deal with"]},
  {"en": ["en:errand:n:main", "errand"], "ru": ["ru-r-del-delo", "д+ело"]},
  {"de": ["r-kommen-klarkommen", "klarkommen"], "en": ["en:manage:v:cope", "manage"], "ru": ["ru-w-uspevat", "успев+ать"], "note": {"ru": "Справиться с задачей: нем. klarkommen и англ. manage; рус. успева́ть добавляет смысл «справиться вовремя».", "en": "Coping / managing: German klarkommen and English manage; Russian успева́ть specifically means “to manage in time”.", "de": "Zurechtkommen / schaffen: dt. klarkommen und engl. manage; russ. успева́ть heißt speziell „es rechtzeitig schaffen“."}},
  {"en": ["en:decide:v:main", "decide"], "ru": ["ru-w-reshat", "реш+ать"], "note": {"ru": "Рус. реша́ть объединяет два значения: англ. decide (принять решение) и solve (решить задачу).", "en": "Russian реша́ть covers both English decide (“decide to do”) and solve (“solve a problem”).", "de": "Russ. реша́ть deckt zwei Verben ab: engl. decide / dt. entscheiden und solve / lösen."}},
  {"en": ["en:appointment:n:main", "appointment"], "ru": ["ru-r-pis-zapis", "з+апись"]},
  {"en": ["en:relative:n:person", "relative"], "ru": ["ru-w-rodstvennik", "р+одственник"]},
  {"en": ["en:trust:v:main", "trust"], "ru": ["ru-w-doveryat", "довер+ять"]},
  {"en": ["en:landlord:n:main", "landlord"], "ru": ["ru-w-hozyain", "хоз+яин"]},
  {"en": ["en:neighbour:n:main", "neighbour"], "ru": ["ru-w-sosed", "сос+ед"]},
  {"en": ["en:repair:v:main", "repair"], "ru": ["ru-w-remont", "рем+онт"], "note": {"ru": "Англ. глагол repair («чинить») и рус. сущ. ремо́нт (ремонт техники и ремонт квартиры).", "en": "English verb repair and Russian noun ремо́нт (both repairing an item and renovating a flat).", "de": "Engl. Verb repair („reparieren“) und russ. Substantiv ремо́нт (Reparatur und Wohnungsrenovierung)."}},
  {"en": ["en:invoice:n:main", "invoice"], "ru": ["ru-w-schyot", "счёт"]},
  {"en": ["en:discount:n:main", "discount"], "ru": ["ru-w-skidka", "ск+идка"]},
  {"de": ["r-stellen-bestellen", "bestellen"], "ru": ["ru-r27-kaz-zakazat", "заказ+ать"]},
  {"en": ["en:purchase:v:main", "purchase"], "ru": ["ru-w-pokupka", "пок+упка"]},
  {"de": ["r-ziehen-zug", "der Zug"], "ru": ["ru-w-poezd", "п+оезд"], "note": {"ru": "Нем. der Zug образовано от ziehen («тянуть»); рус. по́езд — от е́здить / е́хать.", "en": "German der Zug is derived from ziehen (“to pull”); Russian по́езд comes from е́здить / е́хать (“to go by vehicle”).", "de": "Dt. der Zug ist von ziehen abgeleitet; russ. по́езд stammt von е́здить / е́хать („fahren“)."}},
  {"en": ["en:return-ticket:n:main", "return ticket"], "ru": ["ru-w-bilet", "бил+ет"]},
  {"en": ["en:connection:n:transport", "connection"], "ru": ["ru-w-peresadka", "перес+адка"]},
  {"en": ["en:schedule:n:main", "schedule"], "ru": ["ru-r-pis-raspisanie", "распис+ание"]},
  {"en": ["en:schedule:n:main", "schedule"], "ru": ["ru-w-grafik", "гр+афик"]},
  {"de": ["r-tragen-antrag", "der Antrag"], "en": ["en:application:n:main", "application"], "ru": ["ru-w-zayavlenie", "заявл+ение"]},
  {"de": ["r-tragen-beantragen", "beantragen"], "en": ["en:apply:v:main", "apply"], "ru": ["ru-w-oformlyat", "оформл+ять"]},
  {"en": ["en:document:n:main", "document"], "ru": ["ru-w-dokument", "докум+ент"]},
  {"de": ["r-schreiben-unterschrift", "die Unterschrift"], "en": ["en:signature:n:main", "signature"], "ru": ["ru-r-pis-podpis", "п+одпись"], "note": {"ru": "Нем. die Unterschrift (unter + Schrift) и рус. по́дпись (под + пис-) построены по модели лат. subscriptio (откуда англ. signature / subscription).", "en": "German die Unterschrift (unter + Schrift) and Russian по́дпись (под + пис-) share the structure “under-writing”.", "de": "Dt. die Unterschrift (unter + Schrift) und russ. по́дпись (под + пис-) folgen demselben Bauplan „Unterschriebenes“."}},
  {"en": ["en:environment:n:main", "environment"], "ru": ["ru-w-okruzhayushchaya-sreda", "окруж+ающая сред+а"]},
  {"de": ["r-fallen-abfall", "der Abfall"], "en": ["en:waste:n:material", "waste"], "ru": ["ru-r-hod-othody", "отх+оды"], "note": {"ru": "Нем. der Abfall (ab- + fallen «то, что отпадает») и рус. отхо́ды (от- + ходить «то, что отходит») построены по одной словообразовательной модели.", "en": "German der Abfall (ab- + fallen “what falls off”) and Russian отхо́ды (от- + ходить “what goes off”) share the same derivational metaphor.", "de": "Dt. der Abfall (ab- + fallen) und russ. отхо́ды (от- + ходить „was abgeht“) folgen demselben Wortbildungsbild."}},
  {"de": ["r-nehmen-teilnahme", "die Teilnahme"], "en": ["en:participation:n:main", "participation"]},
  {"en": ["en:exhibition:n:main", "exhibition"], "ru": ["ru-r-stav-vystavka", "в+ыставка"]},
  {"de": ["r-kommen-einkommen", "das Einkommen"], "en": ["en:revenue:n:main", "revenue"], "ru": ["ru-r-hod-dohod", "дох+од"], "note": {"ru": "Нем. das Einkommen (ein- + kommen «то, что входит», ср. англ. income) и рус. дохо́д (до- + ходить «то, что доходит»).", "en": "German das Einkommen (ein- + kommen “what comes in”, cf. English income) and Russian дохо́д (до- + ходить “what reaches you”).", "de": "Dt. das Einkommen (ein- + kommen, vgl. engl. income) und russ. дохо́д (до- + ходить „was ankommt“)."}},
  {"de": ["r-geben-ausgabe", "die Ausgabe"], "en": ["en:expenditure:n:main", "expenditure"], "ru": ["ru-r-hod-rashod", "расх+од"]},
  {"de": ["r-legen-beleg", "der Beleg"], "en": ["en:receipt:n:main", "receipt"]},
  {"de": ["r-schlagen-vorschlag", "der Vorschlag"], "en": ["en:suggestion:n:main", "suggestion"]},
  {"de": ["r-schlagen-vorschlag", "der Vorschlag"], "en": ["en:proposal:n:main", "proposal"]},
  {"de": ["r-schlagen-ratschlag", "der Ratschlag"], "en": ["en:advice:n:main", "advice"]},
  {"de": ["r-halten-verhalten-n", "das Verhalten"], "en": ["en:behaviour:n:main", "behaviour"]},
  {"de": ["r-halten-unterhaltung", "die Unterhaltung"], "en": ["en:entertainment:n:main", "entertainment"]},
  {"de": ["r-stellen-einstellung", "die Einstellung"], "en": ["en:attitude:n:main", "attitude"]},
  {"de": ["r-ziehen-beziehung", "die Beziehung"], "en": ["en:relationship:n:main", "relationship"]},
  {"en": ["en:reliable:adj:main", "reliable"], "ru": ["ru-w-dostoverny", "дост+оверный"], "note": {"ru": "Англ. reliable — о людях, системах и источниках; рус. достове́рный — только об информации и источниках (о людях и технике — «надёжный»).", "en": "English reliable applies to people, systems and sources; Russian достове́рный is used only for information and sources (for people/systems: надёжный).", "de": "Engl. reliable gilt für Menschen, Systeme und Quellen; russ. достове́рный nur für Informationen und Quellen (für Menschen/Technik: надёжный)."}},
  {"de": ["r-stehen-stehen", "stehen"], "ru": ["ru-r-stav-stavit", "ст+авить"], "note": {"ru": "Когнаты по и.-е. корню *steh₂- («стоять», DWDS/Pfeifer, Фасмер): нем. stehen (и англ. stand) ↔ рус. «стоять», а нем. stellen и рус. ста́вить — каузативы («заставить стоять»).", "en": "Indo-European cognates (*steh₂- “to stand”, DWDS/Pfeifer, Vasmer): German stehen (and English stand) ↔ Russian стоять; German stellen and Russian ста́вить are their causatives (“make stand”).", "de": "Indogermanische Kognaten (*steh₂- „stehen“, DWDS/Pfeifer, Vasmer): dt. stehen (und engl. stand) ↔ russ. стоять; dt. stellen und russ. ста́вить sind die Kausative („zum Stehen bringen“)."}},
  {"de": ["r-stellen-stellen", "stellen"], "ru": ["ru-r-stav-stavit", "ст+авить"], "note": {"ru": "Каузативы к корню *steh₂- («стоять»): stellen и ста́вить совпадают и буквально (поставить вертикально), и в устойчивых оборотах (eine Aufgabe stellen = поставить задачу).", "en": "Causatives of *steh₂- (“to stand”): stellen and ста́вить match both literally (“put upright”) and in collocations (eine Aufgabe stellen = поставить задачу “set a task”).", "de": "Kausative zur Wurzel *steh₂- („stehen“): stellen und ста́вить decken sich wörtlich (aufrecht hinstellen) und in Kollokationen (eine Aufgabe stellen = поставить задачу)."}},
  {"de": ["r-stellen-vorstellen", "vorstellen"], "ru": ["ru-r-stav-predstavlyat", "представл+ять"], "note": {"ru": "Полный структурный двойник: vor- / пред- («перед») + stellen / ста́вить — и «знакомить, презентовать», и возвратное sich vorstellen / предста́вить себе́ («вообразить»).", "en": "Full structural twin: vor- / пред- (“in front”) + stellen / ста́вить — both “to introduce/present” and reflexive sich vorstellen / предста́вить себе́ (“to imagine”).", "de": "Voller Strukturzwilling: vor- / пред- („vor“) + stellen / ста́вить — sowohl „bekannt machen, präsentieren“ als auch reflexiv sich vorstellen / предста́вить себе́."}},
  {"de": ["r-stellen-vorstellung", "die Vorstellung"], "en": ["en:performance:n:main", "performance"], "ru": ["ru-r-stav-predstavlenie", "представл+ение"], "note": {"ru": "Нем. die Vorstellung и рус. представле́ние совмещают значения «идея, понятие» и «спектакль, выступление»; англ. performance — только второе.", "en": "German die Vorstellung and Russian представле́ние share both “idea, notion” and “stage performance”; English performance covers the latter.", "de": "Dt. die Vorstellung und russ. представле́ние vereinen „Idee, Begriff“ und „Aufführung“; engl. performance bezeichnet die Aufführung."}},
  {"de": ["r-stellen-ausstellen", "ausstellen"], "ru": ["ru-r-stav-vystavlyat", "выставл+ять"], "note": {"ru": "Параллель aus- / вы- + stellen / ста́вить: и «выставлять на выставке», и «выставлять счёт» (eine Rechnung ausstellen = выставить счёт).", "en": "Parallel aus- / вы- + stellen / ста́вить: both “to exhibit” and “to issue an invoice” (eine Rechnung ausstellen = выставить счёт).", "de": "Parallele aus- / вы- + stellen / ста́вить: sowohl „exponieren“ als auch „eine Rechnung ausstellen“ (выставить счёт)."}},
  {"de": ["r-stellen-zustellen", "zustellen"], "ru": ["ru-r-stav-dostavlyat", "доставл+ять"], "note": {"ru": "Доставлять (почту, заказ): zu- / до- («до цели») + stellen / ста́вить.", "en": "To deliver (mail, an order): zu- / до- (“up to the destination”) + stellen / ста́вить.", "de": "Zustellen / liefern: zu- / до- („bis zum Ziel“) + stellen / ста́вить."}},
  {"de": ["r-stellen-umstellen", "umstellen"], "ru": ["ru-r-stav-perestavlyat", "переставл+ять"], "note": {"ru": "Переставлять на другое место: отд. um- / пере- + stellen / ста́вить.", "en": "To move / rearrange to another spot: separable um- / пере- + stellen / ста́вить.", "de": "An einen anderen Platz stellen: trennbares um- / пере- + stellen / ста́вить."}},
  {"de": ["r-stellen-einstellen", "einstellen"], "en": ["en:employ:v:main", "employ"]},
  {"de": ["r-stellen-herstellen", "herstellen"], "en": ["en:produce:v:main", "produce"]},
  {"de": ["r-stellen-feststellen", "feststellen"], "en": ["en:find-out:phr:main", "find out"]},
  {"de": ["r-stehen-anstehen", "anstehen"], "ru": ["ru-w-ochered", "+очередь"], "note": {"ru": "В бытовом значении нем. anstehen — «стоять в очереди» (рус. о́чередь).", "en": "In its everyday sense German anstehen means “to stand in a queue” (Russian о́чередь).", "de": "Im Alltagssinn bedeutet dt. anstehen „in der Schlange stehen“ (russ. о́чередь)."}},
  {"de": ["r-schreiben-schreiben", "schreiben"], "ru": ["ru-r-pis-pisat", "пис+ать"], "note": {"ru": "Базовые глаголы семейств письма: нем. schreiben (из лат. scrībere, DWDS/Pfeifer) и рус. писа́ть (и.-е. *peyḱ- «пестрить, рисовать», Фасмер).", "en": "Base verbs of the writing families: German schreiben (from Latin scrībere, DWDS/Pfeifer) and Russian писа́ть (IE *peyḱ- “to mark, paint”, Vasmer).", "de": "Grundverben der Wortfamilien „schreiben“: dt. schreiben (aus lat. scrībere, DWDS/Pfeifer) und russ. писа́ть (idg. *peyḱ- „zeichnen, ritzen“, Vasmer)."}},
  {"de": ["r-schreiben-aufschreiben", "aufschreiben"], "ru": ["ru-r-pis-zapisyvat", "зап+исывать"]},
  {"de": ["r-schreiben-unterschreiben", "unterschreiben"], "ru": ["ru-r-pis-podpisyvat", "подп+исывать"], "note": {"ru": "Точная морфологическая параллель (калька с лат. subscribere): неотд. unter- / под- («под») + schreiben / писа́ть.", "en": "Exact morphological parallel (calque of Latin subscribere): inseparable unter- / под- (“under”) + schreiben / писа́ть (“write”).", "de": "Genaue morphologische Parallele (Lehnübersetzung von lat. subscribere): untrennbares unter- / под- („unter“) + schreiben / писа́ть."}},
  {"de": ["r-schreiben-beschreiben", "beschreiben"], "ru": ["ru-r-pis-opisyvat", "оп+исывать"], "note": {"ru": "Параллельная модель: be- / о- («вокруг, со всех сторон») + schreiben / писа́ть.", "en": "Parallel formation: be- / о- (“around, on all sides”) + schreiben / писа́ть (“write”).", "de": "Parallele Bildung: be- / о- („rundum“) + schreiben / писа́ть."}},
  {"de": ["r-schreiben-beschreibung", "die Beschreibung"], "ru": ["ru-r-pis-opisanie", "опис+ание"]},
  {"de": ["r-schreiben-umschreiben", "umschreiben"], "ru": ["ru-r-pis-perepisyvat", "переп+исывать"]},
  {"de": ["r-schreiben-zuschreiben", "zuschreiben"], "ru": ["ru-r-pis-pripisyvat", "прип+исывать"], "note": {"ru": "Структурная параллель: zu- / при- («к чему-то») + schreiben / пи́сывать — и «дописать», и «приписать авторство/причину».", "en": "Structural parallel: zu- / при- (“to, in addition”) + schreiben / пи́сывать — both “to add in writing” and “to attribute to”.", "de": "Strukturelle Parallele: zu- / при- („hinzu“) + schreiben / пи́сывать — sowohl „hinzuschreiben“ als auch „zuschreiben“."}},
  {"de": ["r-gehen-gehen", "gehen"], "ru": ["ru-r-hod-hodit", "ход+ить"], "note": {"ru": "Базовые глаголы семейств движения пешком: нем. gehen и рус. ходи́ть (многонаправленное) / идти́ (однонаправленное).", "en": "Base verbs of the walking families: German gehen and Russian ходи́ть (multidirectional) / идти́ (unidirectional).", "de": "Grundverben der Bewegung zu Fuß: dt. gehen und russ. ходи́ть (unbestimmt) / идти́ (zielgerichtet)."}},
  {"de": ["r-kommen-ankommen", "ankommen"], "ru": ["ru-r-hod-prihodit", "приход+ить"]},
  {"de": ["r-kommen-bekommen", "bekommen"], "ru": ["ru-w-poluchat", "получ+ать"]},
  {"de": ["r-fuehren-fuehren", "führen"], "ru": ["ru-r-vod-vodit", "вод+ить"], "note": {"ru": "Базовые глаголы семейств «вести»: нем. führen (каузатив к fahren, DWDS) и рус. води́ть / вести́.", "en": "Base verbs of the “lead” families: German führen (causative of fahren, DWDS) and Russian води́ть / вести́.", "de": "Grundverben der Familien „führen“: dt. führen (Kausativ zu fahren, DWDS) und russ. води́ть / вести́."}},
  {"de": ["r-fuehren-anfuehren", "anführen"], "ru": ["ru-r-vod-privodit", "привод+ить"], "note": {"ru": "Одинаковый образ: ein Beispiel anführen = привести́ приме́р; führen zu = привести́ к (результату).", "en": "Same metaphor: ein Beispiel anführen = привести́ приме́р (“give an example”); führen zu = привести́ к (“lead to”).", "de": "Gleiches Bild: ein Beispiel anführen = привести́ приме́р; führen zu = привести́ к."}},
  {"de": ["r-fuehren-einfuehren", "einführen"], "ru": ["ru-r-vod-vvodit", "ввод+ить"], "note": {"ru": "Вводить / внедрять (правила, систему): ein- / в- («внутрь») + führen / води́ть.", "en": "To introduce (rules, a system): ein- / в- (“into”) + führen / води́ть.", "de": "Einführen (Regeln, ein System): ein- / в- („hinein“) + führen / води́ть."}},
  {"de": ["r-fuehren-durchfuehren", "durchführen"], "en": ["en:carry-out:phr:main", "carry out"]},
  {"de": ["r-fuehren-ausfuehren", "ausführen"], "en": ["en:perform:v:main", "perform"]},
  {"de": ["r-setzen-uebersetzen", "übersetzen"], "ru": ["ru-r-vod-perevodit", "перевод+ить"], "note": {"ru": "Переводить на другой язык: параллельная модель неотд. über- («через») + setzen и рус. пере- («через») + води́ть.", "en": "To translate into another language: parallel formation with inseparable über- (“across”) + setzen and Russian пере- (“across”) + води́ть.", "de": "In eine andere Sprache übersetzen: parallele Bildung aus untrennbarem über- + setzen und russ. пере- („hinüber“) + води́ть."}},
  {"de": ["r-bauen-bauen", "bauen"], "en": ["en:construct:v:main", "construct"]},
  {"de": ["r-bauen-bau", "der Bau"], "en": ["en:construction:n:main", "construction"]},
  {"de": ["r-bauen-aufbauen", "aufbauen"], "en": ["en:set-up:phr:main", "set up"]},
  {"de": ["r-sprechen-ansprechen", "ansprechen"], "en": ["en:bring-up:phr:main", "bring up"]},
  {"de": ["r-sprechen-aussprechen", "aussprechen"], "en": ["en:express:v:main", "express"]},
  {"de": ["r-sprechen-widersprechen", "widersprechen"], "en": ["en:disagree:v:main", "disagree"]},
  {"de": ["r-sprechen-absprechen", "absprechen"], "en": ["en:arrange:v:main", "arrange"]},
  {"de": ["r-legen-ueberlegen", "überlegen"], "en": ["en:consider:v:main", "consider"]},
  {"de": ["r-legen-festlegen", "festlegen"], "en": ["en:define:v:main", "define"]},
  {"de": ["r-legen-verlegen", "verlegen"], "en": ["en:postpone:v:main", "postpone"]},
  {"de": ["r-nehmen-aufnehmen", "aufnehmen"], "ru": ["ru-r-pis-zapisyvat", "зап+исывать"], "note": {"ru": "В значении «записывать аудио/видео»: нем. aufnehmen, рус. запи́сывать.", "en": "In the sense “to record audio/video”: German aufnehmen, Russian запи́сывать.", "de": "In der Bedeutung „Audio/Video aufnehmen“: dt. aufnehmen, russ. запи́сывать."}},
  {"de": ["r-geben-uebergeben", "übergeben"], "en": ["en:hand-over:phr:main", "hand over"]},
  {"de": ["r-geben-freigeben", "freigeben"], "en": ["en:approve:v:main", "approve"]},
  {"de": ["r-halten-behalten", "behalten"], "ru": ["ru-r-stav-ostavlyat", "оставл+ять"]},
  {"de": ["r-halten-einhalten", "einhalten"], "en": ["en:meet-a-deadline:chunk:main", "meet a deadline"]},
  {"de": ["r-tragen-betragen", "betragen"], "ru": ["ru-r-stav-sostavlyat", "составл+ять"], "note": {"ru": "В значении «составлять (о сумме, цене, сроке)»: нем. betragen, рус. составля́ть.", "en": "In the sense “to amount to (a sum, price, period)”: German betragen, Russian составля́ть.", "de": "In der Bedeutung „betragen (Summe, Preis, Dauer)“: dt. betragen, russ. составля́ть."}},
  {"de": ["ch-opinion-meiner-meinung-nach", "Meiner Meinung nach [Verb] …"], "en": ["en:in-my-opinion:chunk:main", "in my opinion"], "ru": ["ru-ch-po-moemu", "По-м+оему, …"]},
  {"de": ["ch-clarify-was-meinen-sie", "Was meinen Sie genau mit [X]?"], "en": ["en:what-do-you-mean-by:chunk:main", "what do you mean by"], "ru": ["ru-ch-imeete-v-vidu", "Что вы им+еете в вид+у?"]},
  {"de": ["ch-clarify-richtig-verstanden", "Habe ich Sie richtig verstanden, dass [X]?"], "en": ["en:if-i-understand-correctly:chunk:main", "if I understand correctly"], "ru": ["ru-ch-pravilno-ponimayu", "Пр+авильно ли я понима́ю, что …?"]},
  {"de": ["ch-phone-verbinden", "Könnten Sie mich bitte mit [X] verbinden?"], "en": ["en:could-you-put-me-through:chunk:main", "could you put me through"], "ru": ["ru-ch-soedinite", "Соедин+ите меня́, пож+алуйста, с [X]."]},
  {"de": ["exp-day-macht-nichts", "Macht nichts."], "en": ["en:never-mind:chunk:main", "never mind"], "ru": ["ru-ex-ev-nichego-strashnogo", "Ничег+о стр+ашного."]},
  {"de": ["exp-day-kein-ding", "Kein Ding! / Kein Problem!"], "en": ["en:no-worries:chunk:main", "no worries"], "ru": ["ru-ex-ev-bez-problem", "Без пробл+ем."]},
  {"de": ["exp-day-klingt-gut", "Klingt gut!"], "en": ["en:sounds-good:chunk:main", "sounds good"], "ru": ["ru-ex-ev-dogovorilis", "Договор+ились."]},
  {"de": ["ch-standup-gestern-heute", "Gestern habe ich an [X] gearbeitet, heute kümmere ich mich um [Y]."], "en": ["en:i-am-currently-working-on:chunk:main", "I am currently working on"], "ru": ["ru-ch-vchera-zanimalsya", "Вчер+а я занима́лся (занима́лась) [X]."]},
  {"de": ["ch-help-komme-nicht-weiter", "Hast du kurz Zeit? Ich komme bei [X] nicht weiter."], "en": ["en:i-am-blocked-by:chunk:main", "I am blocked by"], "ru": ["ru-ch-bloker", "У меня́ блок+ер: [X]."]},
  {"de": ["ch-agree-da-hast-du-recht", "Da hast du recht, aber [X]."], "ru": ["ru-ch-ty-prav", "Тут ты прав (прав+а)."]},
  {"de": ["ch-complain-beschweren", "Ich möchte mich über [X] beschweren."], "en": ["en:i-would-like-to-make-a-complaint:chunk:main", "I would like to make a complaint"]},
  {"de": ["ch-appointments-termin-bei", "Ich hätte gern einen Termin bei [X]."], "en": ["en:i-would-like-to-book-an-appointment:chunk:main", "I would like to book an appointment"]},
  {"de": ["ch-appointments-verschieben", "Ich muss meinen Termin leider verschieben."], "en": ["en:could-we-reschedule:chunk:main", "could we reschedule"]},
  {"de": ["ch-appointments-passt-es", "Passt es Ihnen am [Tag] um [Uhrzeit]?"], "en": ["en:does-tuesday-work-for-you:chunk:main", "does Tuesday work for you"]},
  {"de": ["ch-email-freue-mich-auf", "Ich freue mich auf Ihre Rückmeldung."], "en": ["en:i-look-forward-to-hearing-from-you:chunk:main", "I look forward to hearing from you"]},
  {"de": ["ch-smalltalk-wochenende", "Wie war dein Wochenende?"], "en": ["en:how-was-your-weekend:chunk:main", "how was your weekend"]},
  {"de": ["exp-idiom-nagel-kopf", "Den Nagel auf den Kopf treffen."], "en": ["en:hit-the-nail-on-the-head:chunk:main", "hit the nail on the head"], "note": {"ru": "Одинаковый образ в немецком и английском: «ударить по шляпке гвоздя» = попасть в самую точку.", "en": "Identical image in German and English: “to hit the nail on the head”.", "de": "Identisches Bild im Deutschen und Englischen: „den Nagel auf den Kopf treffen“."}},
  {"de": ["exp-idiom-eis-brechen", "Das Eis brechen."], "en": ["en:break-the-ice:chunk:main", "break the ice"]},
  {"de": ["exp-idiom-kirche-im-dorf", "Die Kirche im Dorf lassen."], "ru": ["ru-ex-idiom-mukha-slon", "д+елать из м+ухи слон+а"], "note": {"ru": "Оба выражения призывают не преувеличивать («оставить церковь в деревне» / «не делать из мухи слона»; в нем. также aus einer Mücke einen Elefanten machen).", "en": "Both idioms warn against exaggerating (“leave the church in the village” / “make an elephant out of a fly”; German also says aus einer Mücke einen Elefanten machen).", "de": "Beide Redewendungen mahnen, nicht zu übertreiben („die Kirche im Dorf lassen“ / „aus einer Fliege einen Elefanten machen“)."}},
  {"de": ["exp-day-kommt-drauf-an", "Das kommt darauf an."], "en": ["en:it-depends:chunk:main", "it depends"]},
  {"de": ["exp-day-mal-sehen", "Mal sehen."], "ru": ["ru-ex-ev-posmotrim", "Посм+отрим."]},
  {"de": ["exp-day-kriegen-wir-hin", "Das kriegen wir hin."], "en": ["en:we'll-figure-it-out:chunk:main", "we'll figure it out"]},
  {"de": ["exp-day-ehrlich-gesagt", "Ehrlich gesagt, [Verb] …"], "en": ["en:to-be-honest:chunk:main", "to be honest"]},
  {"de": ["exp-day-macht-sinn", "Das macht Sinn."], "en": ["en:that-makes-sense:chunk:main", "that makes sense"]},
  {"de": ["exp-day-gleich-wieder-da", "Ich bin gleich wieder da."], "en": ["en:i'll-be-right-back:chunk:main", "I'll be right back"]},
  {"en": ["en:on-the-other-hand:chunk:main", "on the other hand"], "ru": ["ru-ch-s-odnoy-storony", "С одн+ой стороны́ …, с друг+ой стороны́ …"]},
  {"en": ["en:could-you-repeat-that:chunk:main", "could you repeat that"], "ru": ["ru-ch-povtorite", "Повтор+ите, пож+алуйста."]},
  {"en": ["en:i-will-call-you-back:chunk:main", "I will call you back"], "ru": ["ru-ch-perezvonyu", "Я вам перезвон+ю."]},
  {"de": ["r-stellen-stelle", "die Stelle"], "ru": ["ru-w-mesto", "м+есто"]},
  {"de": ["r-sprechen-gespraech", "das Gespräch"], "ru": ["ru-w-sobesedovanie", "собес+едование"], "note": {"ru": "Оба слова образованы от корня «говорить/беседовать» с приставкой ge- / со- («совместный разговор»); в нем. также das Vorstellungsgespräch.", "en": "Both words are built from “speak/converse” with the collective prefix ge- / со- (“joint conversation”); German also uses das Vorstellungsgespräch.", "de": "Beide Wörter sind mit dem Kollektivpräfix ge- / со- („gemeinsames Gespräch“) gebildet; spezifisch für Bewerbungen: das Vorstellungsgespräch."}},
  {"de": ["r-kommen-auskunft", "die Auskunft"], "ru": ["ru-w-spravka", "спр+авка"], "note": {"ru": "В значении «справка, информация (в справочной)»: die Auskunft / спра́вка.", "en": "In the sense “information (from an information desk)”: die Auskunft / спра́вка.", "de": "In der Bedeutung „Auskunft, Information (am Schalter)“: die Auskunft / спра́вка."}},
  {"de": ["it-sec-anmelden", "sich anmelden"], "ru": ["ru-r-pis-zapisyvatsya", "зап+исываться"], "note": {"ru": "В значении «записаться (на приём, курс), зарегистрироваться»: sich anmelden / запи́сываться.", "en": "In the sense “to sign up (for a course), to book an appointment, to register”: sich anmelden / запи́сываться.", "de": "In der Bedeutung „sich anmelden (für einen Kurs, Termin)“: sich anmelden / запи́сываться."}},
  {"de": ["r-geben-ausgeben", "ausgeben"], "ru": ["ru-r-vod-vyvodit", "вывод+ить"], "note": {"ru": "В ИТ-значении «выводить данные (на экран, в консоль)»: aus- («наружу») + geben / вы- («наружу») + води́ть.", "en": "In the IT sense “to output data (to the screen, console)”: aus- (“out”) + geben / вы- (“out”) + води́ть.", "de": "In der IT-Bedeutung „Daten ausgeben (Konsole, Bildschirm)“: aus- + geben / вы- + води́ть."}},
  {"de": ["r-legen-anlegen", "anlegen"], "ru": ["ru-r-vod-zavodit", "завод+ить"], "note": {"ru": "В офисном и ИТ-значении «создать, завести (тикет, учётную запись, папку)»: anlegen / заводи́ть.", "en": "In the office and IT sense “to create, to open (a ticket, an account, a folder)”: anlegen / заводи́ть.", "de": "Im Büro- und IT-Sinn „anlegen (Ticket, Konto, Ordner)“: anlegen / заводи́ть."}},
  {"de": ["r-kommen-reinkommen", "reinkommen"], "ru": ["ru-r-hod-vhodit", "вход+ить"]},
  {"de": ["r-stellen-umstellen", "umstellen"], "ru": ["ru-r-hod-perehodit", "переход+ить"], "note": {"ru": "В значении «перейти / перевести на новую систему»: umstellen (auf) / переходи́ть (на).", "en": "In the sense “to switch over to a new system”: umstellen (auf) / переходи́ть (на).", "de": "In der Bedeutung „auf ein neues System umstellen / umsteigen“: umstellen (auf) / переходи́ть (на)."}},
  {"en": ["en:convenient:adj:main", "convenient"], "ru": ["ru-r-hod-podhodyashchiy", "подход+ящий"]},
  {"de": ["ch-opinion-ich-bin-der-meinung", "Ich bin der Meinung, dass [X]."], "ru": ["ru-ch-mne-kazhetsya", "Мне к+ажется, что …"]},
  {"en": ["en:i-agree-up-to-a-point:chunk:main", "I agree up to a point"], "ru": ["ru-ch-ne-sovsem", "Не совс+ем так."]},
  {"en": ["en:draw-a-conclusion:chunk:main", "draw a conclusion"], "ru": ["ru-r-vod-vyvod", "в+ывод"], "note": {"ru": "Устойчивое сочетание: draw a conclusion / сде́лать вы́воды.", "en": "Collocation: draw a conclusion / сде́лать вы́воды.", "de": "Feste Verbindung: draw a conclusion / сде́лать вы́воды (Schlüsse ziehen)."}},
  {"de": ["exp-idiom-bahnhof", "Ich verstehe nur Bahnhof."], "en": ["en:x3:all-greek", "it’s all Greek to me"], "ru": ["ru-ex-idiom-kitayskaya-gramota", "кит+айская гр+амота"], "note": {"ru": "Непрозрачная идиома полного непонимания с разными «языковыми/географическими» образами: «вокзал» (нем.), «греческий» (англ.), «китайская грамота» (рус.).", "en": "Idioms for complete incomprehension with three cultural images: “train station” (German), “Greek” (English), “Chinese writing” (Russian).", "de": "Redewendungen für völliges Unverständnis mit drei verschiedenen Bildern: „Bahnhof“ (dt.), „Griechisch“ (engl.), „chinesische Schrift“ (russ.)."}},
  {"de": ["exp-idiom-zwei-fliegen", "Zwei Fliegen mit einer Klappe schlagen"], "en": ["en:x3:kill-two-birds", "kill two birds with one stone"], "ru": ["ru-ex-idiom-ubits-dvuh-zaytsev", "уб+ить двух з+айцев"], "note": {"ru": "Общая структура «одним действием решить две задачи» с разными животными: две мухи (нем.), две птицы (англ.), два зайца (рус.).", "en": "Shared “two goals with one action” pattern using three animals: two flies (German), two birds (English), two hares (Russian).", "de": "Gemeinsame Struktur „zwei Ziele mit einem Schlag“ mit verschiedenen Tieren: zwei Fliegen (dt.), zwei Vögel (engl.), zwei Hasen (russ.)."}},
  {"de": ["exp-idiom-daumen-druecken", "Jemandem die Daumen drücken."], "en": ["en:x3:fingers-crossed", "keep your fingers crossed"], "ru": ["ru-ex-idiom-derzhat-kulaki", "держ+ать кулак+и"], "note": {"ru": "Жесты пожелания удачи: сжимать большие пальцы (нем.), скрестить пальцы (англ.), держать кулаки (рус.).", "en": "Luck gestures across languages: press thumbs (German), cross fingers (English), clench fists (Russian).", "de": "Glücksgesten im Vergleich: Daumen drücken (dt.), Finger kreuzen (engl.), Fäuste halten (russ.)."}},
  {"de": ["exp-idiom-hund-begraben", "Da liegt der Hund begraben."], "ru": ["ru-ex-idiom-sobaka-zaryta", "вот где соб+ака зар+ыта"], "note": {"ru": "Точное совпадение образа в немецком и русском: «вот где собака зарыта».", "en": "Exact match in German and Russian: “that’s where the dog is buried”.", "de": "Genaue Entsprechung im Deutschen und Russischen: „da liegt der Hund begraben“."}},
  {"de": ["exp-idiom-senf-dazugeben", "Seinen Senf dazugeben"], "en": ["en:x3:put-two-cents", "put your two cents in"], "ru": ["ru-ex-idiom-pyat-kopeek", "вст+авить сво+и пять коп+еек"], "note": {"ru": "Непрошеный комментарий: «добавить горчицы» (нем.), «вложить два цента / пять копеек» (англ. / рус.).", "en": "Unsolicited comment: “add mustard” (German), “two cents / five kopecks” (English / Russian).", "de": "Ungebetener Kommentar: „Senf dazugeben“ (dt.), „zwei Cent / fünf Kopeken einwerfen“ (engl. / russ.)."}},
  {"de": ["exp-idiom-wald-baeume", "Den Wald vor lauter Bäumen nicht sehen"], "en": ["en:x3:wood-for-trees", "not see the wood for the trees"], "ru": ["ru-ex-idiom-za-derevyami-les", "за дер+евьями не в+идеть л+еса"]},
  {"de": ["exp-idiom-brei", "Um den heißen Brei herumreden"], "en": ["en:x3:beat-around-bush", "beat around the bush"]},
  {"de": ["exp-idiom-wolke-sieben", "Auf Wolke sieben schweben"], "en": ["en:x3:on-cloud-nine", "on cloud nine"], "ru": ["ru-ex-idiom-sedmoe-nebo", "на седьм+ом н+ебе"], "note": {"ru": "Счастливое состояние: облако/небо 7 (нем., рус.) против облака 9 (англ.).", "en": "Blissful state: cloud/heaven seven (German, Russian) vs cloud nine (English).", "de": "Glücksgefühl: Wolke/Himmel sieben (dt., russ.) gegenüber cloud nine (engl.)."}},
  {"de": ["exp-idiom-fettnaepfchen", "Ins Fettnäpfchen treten"], "ru": ["ru-ex-idiom-popast-vprosak", "поп+асть впрос+ак"]},
  {"de": ["exp-idiom-kaltes-wasser", "Ins kalte Wasser springen."], "en": ["en:x3:jump-deep-end", "jump in at the deep end"]},
  {"de": ["exp-idiom-teppich", "Etwas unter den Teppich kehren"], "en": ["en:x3:sweep-under-carpet", "sweep something under the carpet"]},
  {"de": ["exp-idiom-haende-voll", "Alle Hände voll zu tun haben"], "en": ["en:x3:have-hands-full", "have your hands full"]},
  {"de": ["exp-day-schade", "Schade!"], "en": ["en:x3:what-a-pity", "What a pity!"], "ru": ["ru-ex-ev-kak-zhal", "Как жаль!"]},
  {"de": ["exp-day-warum-nicht", "Warum nicht?"], "en": ["en:x3:why-not", "Why not?"], "ru": ["ru-ex-ev-pochemu-by-i-net", "Почем+у бы и нет?"]},
  {"de": ["exp-day-viel-spass", "Viel Spaß!"], "en": ["en:x3:have-fun", "Have fun!"], "ru": ["ru-ex-ev-priyatno-provesti", "При+ятно провест+и вр+емя!"]},
  {"de": ["exp-day-soweit-alles-gut", "Soweit alles gut."], "en": ["en:x3:so-far-so-good", "So far, so good."], "ru": ["ru-ex-ev-poka-vsyo-horosho", "Пок+а всё хорош+о."]},
  {"de": ["exp-day-kommt-nicht-infrage", "Das kommt gar nicht infrage!"], "en": ["en:x3:out-of-question", "That’s out of the question!"], "ru": ["ru-ex-ev-ni-za-chto", "Ни за что!"]},
  {"de": ["exp-day-keinen-kopf", "Mach dir keinen Kopf!"], "en": ["en:x3:dont-sweat-it", "Don’t sweat it."], "ru": ["ru-ex-ev-ne-perezhivay", "Не пережив+ай!"]},
  {"de": ["ch2-phone-ich-rufe-wegen-an", "Ich rufe wegen [Gen./Dat.] an."], "en": ["en:x3:calling-about", "I’m calling about [X]."], "ru": ["ru-ch2-zvonyu-po-povodu", "Я звон+ю по п+оводу [X]."]},
  {"de": ["ch2-email-im-anhang-sende-ich", "Im Anhang sende ich Ihnen [X]."], "en": ["en:x3:attached-find", "Attached you’ll find [X]."], "ru": ["ru-ch-vo-vlozhenii", "Во влож+ении — [X]."]},
  {"de": ["b1-m2-kuehlschrank", "der Kühlschrank"], "en": ["en:m3:fridge", "fridge"], "ru": ["ru-w3-holodilnik", "холод+ильник"]},
  {"de": ["b1-m2-waschmaschine", "die Waschmaschine"], "en": ["en:m3:washing-machine", "washing machine"], "ru": ["ru-w3-stiralnaya", "стир+альная маш+ина"]},
  {"de": ["b1-m2-kopfschmerzen", "die Kopfschmerzen"], "en": ["en:m3:headache", "headache"], "ru": ["ru-w3-golovnaya-bol", "головн+ая боль"]},
  {"de": ["b2-m2-verschwoerungstheorie", "die Verschwörungstheorie"], "en": ["en:m3:conspiracy-theory", "conspiracy theory"]},
  {"de": ["b2-m2-zensur", "die Zensur"], "en": ["en:m3:censorship", "censorship"], "ru": ["ru-w-cenzura", "ценз+ура"]},
  {"de": ["b2-m2-umschulung", "die Umschulung"], "en": ["en:m3:retraining", "retraining"], "ru": ["ru-pro2-perekvalifikatsiya", "переквалифик+ация"]},
  {"de": ["b2-m2-genesung", "die Genesung"], "ru": ["ru-w3-vyzdorovlenie", "выздоровл+ение"]},
  {"de": ["pro-m2-quellcode", "der Quellcode"], "ru": ["ru-pro2-iskhodny-kod", "исх+одный код"]},
  {"de": ["pro-m2-lastverteilung", "die Lastverteilung"], "en": ["en:it2:load-balancing", "load balancing"], "ru": ["ru-pro2-balansirovka", "балансир+овка нагр+узки"]},
  {"de": ["pro-m2-festplattenspeicher", "der Festplattenspeicher"], "en": ["en:it2:disk-space", "disk space"], "ru": ["ru-pro2-diskovoe", "д+исковое простр+анство"]},
  {"de": ["pro-m2-sicherheitsrichtlinie", "die Sicherheitsrichtlinie"], "en": ["en:it2:security-policy", "security policy"], "ru": ["ru-pro2-politika-bezopasnosti", "пол+итика безоп+асности"]},
  {"de": ["pro-m2-gehaltsspanne", "die Gehaltsspanne"], "en": ["en:it2:salary-range", "salary range"], "ru": ["ru-pro2-vilka-zarplaty", "в+илка зарпл+аты"]},
  {"de": ["exp-idiom-fuenfte-rad", "Das fünfte Rad am Wagen sein"], "en": ["en:x4:fifth-wheel", "fifth wheel"]},
  {"de": ["exp-idiom-katze-im-sack", "Die Katze im Sack kaufen"], "en": ["en:x4:pig-in-poke", "buy a pig in a poke"], "ru": ["ru-ex-idiom-kot-v-meshke", "куп+ить кот+а в мешк+е"], "note": {"ru": "Немецкий и русский используют «кота в мешке», а английский — «поросёнка в мешке» (poke).", "en": "German and Russian buy a “cat in a sack”, while English buys a “pig in a poke”.", "de": "Deutsch und Russisch kaufen eine „Katze im Sack“, Englisch ein „Ferkel im Sack“ (poke)."}},
  {"de": ["exp-idiom-kind-beim-namen", "Das Kind beim Namen nennen"], "en": ["en:x4:call-spade", "call a spade a spade"], "ru": ["ru-ex-idiom-svoimi-imenami", "назыв+ать в+ещи сво+ими имен+ами"]},
  {"de": ["exp-idiom-kopf-ueber-wasser", "Den Kopf über Wasser halten"], "en": ["en:x4:keep-head-above", "keep your head above water"]},
  {"de": ["exp-idiom-eigenen-fuessen", "Auf eigenen Füßen stehen"], "en": ["en:x4:stand-own-feet", "stand on your own two feet"]},
  {"de": ["exp-idiom-mit-feuer-spielen", "Mit dem Feuer spielen"], "en": ["en:x4:play-with-fire", "play with fire"], "ru": ["ru-ex-idiom-igrat-s-ognyom", "игр+ать с огнём"]},
  {"de": ["exp-idiom-rad-neu-erfinden", "Das Rad neu erfinden"], "en": ["en:x4:reinvent-wheel", "reinvent the wheel"], "ru": ["ru-ex-idiom-izobretat-velosiped", "изобрет+ать велосип+ед"], "note": {"ru": "Рус. «изобретать велосипед», нем. и англ. «изобретать колесо».", "en": "Russian “reinvent the bicycle” vs German and English “reinvent the wheel”.", "de": "Russ. „das Fahrrad neu erfinden“ gegenüber dt. und engl. „das Rad neu erfinden“."}},
  {"de": ["exp-idiom-zwischen-zeilen", "Zwischen den Zeilen lesen"], "en": ["en:x4:read-between-lines", "read between the lines"], "ru": ["ru-ex-idiom-chitat-mezhdu-strok", "чит+ать м+ежду строк"]},
  {"de": ["exp-idiom-oel-ins-feuer", "Öl ins Feuer gießen"], "en": ["en:x4:add-fuel-fire", "add fuel to the fire"], "ru": ["ru-ex-idiom-podlivat-masla", "подлив+ать м+асла в ог+онь"]},
  {"de": ["exp-idiom-kuehlen-kopf", "Einen kühlen Kopf bewahren"], "en": ["en:x4:cool-head", "keep a cool head"]},
  {"de": ["exp-day-wie-dem-auch-sei", "Wie dem auch sei."], "en": ["en:x4:be-that-as-it-may", "Be that as it may."], "ru": ["ru-ex-ev-kak-by-to-ni-bylo", "Как бы то ни б+ыло."]},
  {"de": ["exp-day-versteht-sich", "Das versteht sich von selbst."], "en": ["en:x4:goes-without-saying", "That goes without saying."], "ru": ["ru-ex-ev-samo-soboy", "+Это сам+о соб+ой разум+еется."]},
  {"de": ["exp-day-nichts-fuer-ungut", "Nichts für ungut."], "en": ["en:x4:no-offence", "No offence."], "ru": ["ru-ex-ev-bez-obid", "Без об+ид."]},
  {"de": ["exp-day-stein-vom-herzen", "Mir fällt ein Stein vom Herzen."], "en": ["en:x4:weight-off-mind", "That’s a weight off my mind."], "ru": ["ru-ex-ev-kamen-s-dushi", "К+амень с душ+и уп+ал!"]},
  {"de": ["ch3-opinion-fest-ueberzeugt", "Ich bin fest davon überzeugt, dass [X]."], "en": ["en:x4:firmly-convinced", "I’m firmly convinced that [X]."], "ru": ["ru-ch3-ubezhdyon-chto", "Я твёрдо убеждён (убежден+а), что …"]},
  {"de": ["ch3-agree-muss-widersprechen", "Da muss ich dir / Ihnen leider widersprechen."], "en": ["en:x4:afraid-disagree", "I’m afraid I have to disagree there."], "ru": ["ru-ch3-vynuzhden-ne-soglasitsya", "Вынужден(а) не соглас+иться."]},
  {"de": ["ch3-problem-ursache-eingrenzen", "Wir konnten die Ursache inzwischen eingrenzen."], "en": ["en:x4:narrowed-down", "We’ve narrowed down the root cause to [X]."], "ru": ["ru-ch3-lokalizovat-prichinu", "Нам удал+ось локализ+овать прич+ину."]},
  {"de": ["ch3-it_bug-nach-rollback", "Nach dem Rollback lief wieder alles stabil."], "en": ["en:x4:rollback-restored", "Rolling back restored stability."], "ru": ["ru-ch3-posle-otkata", "П+осле отк+ата всё сн+ова зараб+отало."]},
  {"de": ["pro-m3-eskalation", "die Eskalation"], "en": ["en:it3:escalation", "escalation"], "ru": ["ru-pro3-eskalatsiya", "эскал+ация"]},
  {"de": ["pro-m3-machbarkeit", "die Machbarkeit"], "en": ["en:it3:feasibility", "feasibility"], "ru": ["ru-pro3-osushestvimost", "осуществ+имость"]},
  {"de": ["pro-m3-codebasis", "die Codebasis"], "en": ["en:it3:codebase", "codebase"], "ru": ["ru-pro3-kodovaya-baza", "к+одовая б+аза"]},
  {"de": ["pro-m3-abwaertskompatibilitaet", "die Abwärtskompatibilität"], "en": ["en:it3:backward-compatibility", "backward compatibility"], "ru": ["ru-pro3-obratnaya-sovmestimost", "обр+атная совмест+имость"]},
  {"de": ["pro-m3-ausfallsicherheit", "die Ausfallsicherheit"], "ru": ["ru-pro3-otkazoustoychivost", "отказоуст+ойчивость"]},
  {"de": ["pro-m3-skalierbarkeit", "die Skalierbarkeit"], "en": ["en:it3:scalability", "scalability"], "ru": ["ru-pro3-masshtabiruemost", "масштаб+ируемость"]},
  {"de": ["pro-m3-angriffsflaeche", "die Angriffsfläche"], "ru": ["ru-pro3-poverhnost-ataki", "пов+ерхность ат+аки"]},
  {"de": ["pro-m3-vertraulichkeit", "die Vertraulichkeit"], "en": ["en:it3:confidentiality", "confidentiality"], "ru": ["ru-pro3-konfidentsialnost", "конфиденци+альность"]},
  {"de": ["pro-new-typografie", "die Typografie"], "en": ["en:pro3:typography", "typography"], "ru": ["ru-pro4-tipografika", "типогр+афика"]},
  {"de": ["pro-new-farbpalette", "die Farbpalette"], "en": ["en:pro3:colour-palette", "colour palette"], "ru": ["ru-pro4-palitra", "пал+итра"]},
  {"de": ["pro-new-raster", "das Raster"], "en": ["en:pro3:grid-system", "grid system"], "ru": ["ru-pro4-setka", "с+етка"]},
  {"de": ["pro-new-prototyp", "der Prototyp"], "en": ["en:pro3:prototype", "prototype"], "ru": ["ru-pro4-prototip", "протот+ип"]},
  {"de": ["pro-new-lesbarkeit", "die Lesbarkeit"], "en": ["en:pro3:readability", "readability"], "ru": ["ru-pro4-chitaemost", "чит+аемость"]},
  {"de": ["pro-new-kennzahl", "die Kennzahl"], "en": ["en:pro3:metric", "metric"], "ru": ["ru-pro4-metrika", "м+етрика"]},
  {"de": ["pro-new-voreingenommenheit", "die Voreingenommenheit"], "en": ["en:pro3:algorithmic-bias", "algorithmic bias"], "ru": ["ru-pro4-predvzyatost", "предвз+ятость"]},
  {"de": ["pro-new-halluzination", "die Halluzination"], "en": ["en:pro3:hallucination", "hallucination"], "ru": ["ru-pro4-gallyutsinatsiya", "галлюцин+ация"]},
  {"de": ["pro-new-schwellenwert", "der Schwellenwert"], "en": ["en:pro3:threshold", "threshold"], "ru": ["ru-pro4-porog", "пор+ог"]},
  {"de": ["pro-new-trainieren", "trainieren"], "en": ["en:pro3:train", "train"], "ru": ["ru-pro4-obuchat", "обуч+ать"]},
  {"de": ["pro-new-produktvision", "die Produktvision"], "en": ["en:pro3:product-vision", "product vision"], "ru": ["ru-pro4-videnie", "в+идение"]},
  {"de": ["pro-new-zielgruppe", "die Zielgruppe"], "en": ["en:pro3:target-audience", "target audience"], "ru": ["ru-pro4-auditoriya", "аудит+ория"]},
  {"de": ["pro-new-nutzerbeduerfnis", "das Nutzerbedürfnis"], "en": ["en:pro3:user-need", "user need"], "ru": ["ru-pro4-potrebnost", "потр+ебность"]},
  {"de": ["pro-new-abwanderungsrate", "die Abwanderungsrate"], "en": ["en:pro3:churn-rate", "churn rate"], "ru": ["ru-pro4-ottok", "отт+ок"]},
  {"de": ["pro-new-wettbewerbsvorteil", "der Wettbewerbsvorteil"], "en": ["en:pro3:competitive-edge", "competitive edge"], "ru": ["ru-pro4-preimushchestvo", "преим+ущество"]},
  {"de": ["pro-new-kostenvoranschlag", "der Kostenvoranschlag"], "en": ["en:pro3:cost-estimate", "cost estimate"], "ru": ["ru-pro4-smeta", "см+ета"]},
  {"de": ["pro-new-korrekturschleife", "die Korrekturschleife"], "en": ["en:pro3:revision-round", "revision round"], "ru": ["ru-pro4-pravka", "пр+авка"]},
  {"de": ["pro-new-vorauszahlung", "die Vorauszahlung"], "en": ["en:pro3:down-payment", "down payment"], "ru": ["ru-pro4-predoplata", "предопл+ата"]},
  {"de": ["pro-new-stundensatz", "der Stundensatz"], "en": ["en:pro3:hourly-rate", "hourly rate"], "ru": ["ru-pro4-stavka", "ст+авка"]},
  {"de": ["pro-new-verbindlich", "verbindlich"], "en": ["en:pro3:binding", "binding"], "ru": ["ru-pro4-obyazatelny", "обяз+ательный"]},
  {"de": ["pro-new-einwand", "der Einwand"], "en": ["en:pro3:objection", "objection"], "ru": ["ru-pro4-vozrazhenie", "возраж+ение"]},
  {"de": ["pro-new-lampenfieber", "das Lampenfieber"], "en": ["en:pro3:stage-fright", "stage fright"], "ru": ["ru-pro4-volnenie", "волн+ение"]},
  {"de": ["pro-new-veranschaulichen", "veranschaulichen"], "en": ["en:pro3:illustrate", "illustrate"], "ru": ["ru-pro4-illyustrirovat", "иллюстр+ировать"]},
  {"de": ["pro-new-zusammenfassen", "zusammenfassen"], "en": ["en:pro3:summarise", "summarise"], "ru": ["ru-pro4-podytozhit", "подыт+ожить"]},
  {"de": ["pro-new-praegnant", "prägnant"], "en": ["en:pro3:concise", "concise"], "ru": ["ru-pro4-yomky", "ёмкий"]},
  {"de": ["it-dev-code-review", "das Code-Review"], "en": ["en:code-review:n:main", "code review"], "ru": ["ru-w2-kod-revyu", "код-ревь+ю"]},
  {"de": ["it-dev-testumgebung", "die Testumgebung"], "en": ["en:staging:n:main", "staging"], "ru": ["ru-w2-stend", "стенд"], "note": {"ru": "Предрелизная среда: в нем. описательно die Testumgebung («тестовая среда»), в англ. staging, в рус. IT-жаргоне стенд.", "en": "Pre-release environment: descriptive Testumgebung in German, staging in English, and стенд (lit. “test rig”) in Russian.", "de": "Vorab-Testumgebung: beschreibend Testumgebung im Deutschen, staging im Englischen und стенд im Russischen."}},
  {"de": ["it-infra-bandbreite", "die Bandbreite"], "en": ["en:bandwidth:n:main", "bandwidth"], "ru": ["ru-w2-propusknaya", "пропускн+ая сп+особность"]},
  {"de": ["pro-m3-abfindung", "die Abfindung"], "en": ["en:it3:severance-pay", "severance pay"], "ru": ["ru-w2-vyhodnoe-posobie", "выходн+ое пос+обие"]},
  {"de": ["b1-m2-heizkoerper", "der Heizkörper"], "en": ["en:m3:radiator", "radiator"], "ru": ["ru-w3-batareya", "батар+ея"], "note": {"ru": "Батарея отопления: в нем. функционально der Heizkörper («нагревательное тело»), в англ. radiator, в рус. батаре́я.", "en": "Heating radiator: functional der Heizkörper (“heating body”) in German, radiator in English, батаре́я in Russian.", "de": "Heizkörper: funktional der Heizkörper im Deutschen, engl. radiator, russ. батаре́я."}},
  {"de": ["b1-m2-vorspeise", "die Vorspeise"], "en": ["en:m3:starter", "starter"], "ru": ["ru-w3-zakuska", "зак+уска"]},
  {"de": ["pro-new-algorithmus", "der Algorithmus"], "en": ["en:m3:algorithm", "algorithm"], "ru": ["ru-w3-algoritm", "алгор+итм"]},
  {"de": ["b2-m2-gleichberechtigung", "die Gleichberechtigung"], "en": ["en:more:equality", "equality"], "ru": ["ru-w3-ravenstvo", "р+авенство"]},
  {"de": ["pro-m2-freigabe", "die Freigabe"], "en": ["en:it2:sign-off", "sign-off"], "ru": ["ru-pro2-soglasovanie", "согласов+ание"]},
  {"de": ["it-infra-ausfallzeit", "die Ausfallzeit"], "en": ["en:it2:downtime", "downtime"], "ru": ["ru-pro2-prostoy", "прост+ой"]},
  {"de": ["pro-m2-schadprogramm", "das Schadprogramm"], "en": ["en:it2:malware", "malware"], "ru": ["ru-pro2-vredonosnaya", "вредон+осная прогр+амма"]},
  {"de": ["pro-m2-zugriffskontrolle", "die Zugriffskontrolle"], "en": ["en:access-control:n:main", "access control"], "ru": ["ru-pro2-kontrol-dostupa", "контр+оль д+оступа"]},
  {"de": ["pro-m2-schichtdienst", "der Schichtdienst"], "en": ["en:it2:shift-work", "shift work"], "ru": ["ru-pro2-smennaya-rabota", "см+енная раб+ота"]},
  {"de": ["pro-m3-automatisierung", "die Automatisierung"], "en": ["en:it3:automation", "automation"], "ru": ["ru-pro3-avtomatizatsiya", "автоматиз+ация"]},
  {"de": ["pro-m3-wartungsfenster", "das Wartungsfenster"], "en": ["en:it3:maintenance-window", "maintenance window"], "ru": ["ru-pro3-okno-obsluzhivaniya", "окн+о обсл+уживания"], "note": {"ru": "Все три языка используют метафору «окна»: Wartungsfenster / maintenance window / окно обслуживания.", "en": "All three languages share the “window” metaphor: Wartungsfenster, maintenance window, окно обслуживания.", "de": "Alle drei Sprachen nutzen dieselbe „Fenster“-Metapher: Wartungsfenster, maintenance window, окно обслуживания."}},
  {"de": ["pro-m3-penetrationstest", "der Penetrationstest"], "en": ["en:it3:penetration-test", "penetration test"], "ru": ["ru-pro3-pentest", "пент+ест"]},
  {"de": ["pro-m3-stellenbeschreibung", "die Stellenbeschreibung"], "en": ["en:it3:job-description", "job description"], "ru": ["ru-pro3-dolzhnostnaya", "должностн+ая инстр+укция"]},
  {"de": ["pro-m3-eigenverantwortung", "die Eigenverantwortung"], "en": ["en:it3:autonomy", "autonomy"], "ru": ["ru-pro3-samostoyatelnost", "самосто+ятельность"]},
  {"de": ["pro-new-weissraum", "der Weißraum"], "en": ["en:pro3:whitespace", "whitespace"], "ru": ["ru-pro4-otstup", "+отступ"], "note": {"ru": "Пустое пространство в вёрстке: нем. Weißraum, англ. whitespace (букв. «белое пространство»), в рус. обычно говорят отступ или «воздух».", "en": "Negative space in layout: German Weißraum and English whitespace are literal calques; Russian uses отступ (“spacing”) or «воздух» (“breathing room”).", "de": "Leerraum im Layout: dt. Weißraum und engl. whitespace entsprechen einander direkt; russ. отступ („Abstand“)."}},
  {"de": ["pro-new-vorhersage", "die Vorhersage"], "en": ["en:it3:forecast", "forecast"], "ru": ["ru-pro4-prognoz", "прогн+оз"]},
  {"de": ["pro-new-auftraggeber", "der Auftraggeber"], "en": ["en:it2:client", "client"], "ru": ["ru-pro4-zakazchik", "зак+азчик"]},
  {"de": ["pro-new-ausschreibung", "die Ausschreibung"], "en": ["en:it3:tender", "tender"], "ru": ["ru-pro4-tender", "т+ендер"]},
  {"de": ["pro-new-ueberarbeiten", "überarbeiten"], "en": ["en:pro3:refine", "refine"], "ru": ["ru-r28-rabot-dorabotat", "дораб+отать"]},
  {"de": ["b1-authorities-gebuehr", "die Gebühr"], "en": ["en:more:fee", "fee"], "ru": ["ru-w3-poshlina", "п+ошлина"]},
  {"de": ["b1-travel-bahnsteig", "der Bahnsteig"], "en": ["en:platform:n:train", "platform"], "ru": ["ru-w-platforma", "платф+орма"]},
  {"de": ["b1-travel-verspaetung", "die Verspätung"], "en": ["en:delay:n:main", "delay"], "ru": ["ru-w-b2e-zaderzhka", "зад+ержка"]},
  {"de": ["b1-travel-gepaeck", "das Gepäck"], "en": ["en:luggage:n:main", "luggage"], "ru": ["ru-w-bagazh", "баг+аж"]},
  {"de": ["b1-travel-unterkunft", "die Unterkunft"], "en": ["en:accommodation:n:main", "accommodation"], "ru": ["ru-r-zhiv-zhilyo", "жильё"]},
  {"de": ["b1-work-mitarbeiter", "der Mitarbeiter"], "en": ["en:employee:n:main", "employee"], "ru": ["ru-w-sotrudnik", "сотр+удник"]},
  {"de": ["b1-society-wahl", "die Wahl"], "en": ["en:more:election", "election"], "ru": ["ru-w-vybory", "в+ыборы"], "note": {"ru": "Выборы: в нем. обычно ед. ч. (die Wahl), в рус. вы́боры — только мн. ч.", "en": "Note number: German normally uses singular die Wahl (or die Wahlen); Russian вы́боры is plural-only.", "de": "Numerus beachten: dt. meist Singular die Wahl, russ. вы́боры nur im Plural."}},
  {"de": ["b2-wiss-abhaengigkeit", "die Abhängigkeit"], "en": ["en:dependence:n:main", "dependence"], "ru": ["ru-w2-zavisimost", "зав+исимость"], "note": {"ru": "Общая образность во всех трёх языках: hängen («висеть») → Abhängigkeit, dependēre → dependence, висеть → зависимость.", "en": "All three build “dependence” from “hanging”: ab-hängen → Abhängigkeit, Lat. de-pendēre → dependence, за-висеть → зависимость.", "de": "Alle drei bilden „Abhängigkeit“ aus „hängen“: ab-hängen, lat. de-pendēre, russ. за-висеть → зависимость."}},
  {"de": ["b2-recht-aufenthaltstitel", "der Aufenthaltstitel"], "en": ["en:more:residence-permit", "residence permit"], "ru": ["ru-w3-vnzh", "вид на ж+ительство"]},
  {"de": ["r-setzen-gesetz", "das Gesetz"], "en": ["en:more2:law", "law"], "ru": ["ru-w-zakon", "зак+он"], "note": {"ru": "Закон как «установленный порядок»: нем. setzen → Gesetz, др.-сканд. *lagu → law («положенное»), кон («предел») → закон.", "en": "All three link “law” to “that which is laid down”: setzen → Gesetz, Old Norse *lagu → law, кон (“rule/limit”) → закон.", "de": "Alle drei verbinden „Gesetz“ mit „Festgelegtem“: setzen → Gesetz, altnord. *lagu → law, кон („Grenze/Ordnung“) → закон."}},
  {"de": ["pro-new-barrierefreiheit", "die Barrierefreiheit"], "en": ["en:pro3:accessibility", "accessibility"], "note": {"ru": "Цифровая и физическая доступность: нем. буквально «свобода от барьеров» (Barrierefreiheit), англ. accessibility (a11y).", "en": "German frames it literally as “barrier-freedom” (Barrierefreiheit); English uses accessibility (often a11y).", "de": "Dt. betont wörtlich die Abwesenheit von Barrieren (Barrierefreiheit); engl. accessibility (oft a11y)."}},
  {"de": ["b1-m2-schauspieler", "der Schauspieler"], "en": ["en:actor:n:main", "actor"]},
  {"de": ["b1-m2-hilfsbereit", "hilfsbereit"], "en": ["en:helpful:adj:main", "helpful"]},
  {"de": ["b2-wirtschaft-inflation", "die Inflation"], "en": ["en:inflation:n:main", "inflation"]},
  {"de": ["b2-wirtschaft-verbraucher", "der Verbraucher"], "en": ["en:consumer:n:main", "consumer"]},
  {"de": ["pro-m2-testabdeckung", "die Testabdeckung"], "en": ["en:test-coverage:n:main", "test coverage"]},
  {"de": ["b1-m2-mietvertrag", "der Mietvertrag"], "en": ["en:tenancy-agreement:n:main", "tenancy agreement"]},
  {"de": ["b1-m2-sitzplatzreservierung", "die Sitzplatzreservierung"], "en": ["en:seat-reservation:n:main", "seat reservation"]},
  {"de": ["pro-m3-meilenstein", "der Meilenstein"], "en": ["en:milestone:n:main", "milestone"], "note": {"ru": "Калька с римских милевых камней: нем. Meilenstein ↔ англ. milestone.", "en": "Exact parallel from Roman distance stones: German Meile + Stein ↔ English milestone.", "de": "Direkte Parallele von römischen Wegsteinen: dt. Meilenstein ↔ engl. milestone."}},
  {"de": ["b1-m2-grosszuegig", "großzügig"], "en": ["en:more:generous", "generous"]},
  {"de": ["b2-umwelt-klimawandel", "der Klimawandel"], "en": ["en:more:climate-change", "climate change"]},
  {"de": ["b2-umwelt-erneuerbar", "erneuerbar"], "en": ["en:more:renewable", "renewable"]},
  {"de": ["b1-m2-rente", "die Rente"], "en": ["en:m3:pension", "pension"], "note": {"ru": "Осторожно: нем. die Rente — это пенсия по возрасту (не «аренда»); англ. rent в этом значении ложный друг.", "en": "False-friend trap: German die Rente means retirement pension (NOT “rent”!).", "de": "Vorsicht vor Verwechslung: dt. die Rente bedeutet Altersversorgung, nicht engl. rent (Miete)."}},
  {"de": ["b2-m2-erschoepfung", "die Erschöpfung"], "en": ["en:m3:exhaustion", "exhaustion"]},
  {"de": ["b2-psyche-achtsamkeit", "die Achtsamkeit"], "en": ["en:m3:mindfulness", "mindfulness"]},
  {"de": ["b2-m2-schadstoff", "der Schadstoff"], "en": ["en:m3:pollutant", "pollutant"]},
  {"de": ["b2-m2-oekostrom", "der Ökostrom"], "en": ["en:m3:green-energy", "green energy"]},
  {"de": ["b2-m2-mindestlohn", "der Mindestlohn"], "en": ["en:m3:minimum-wage", "minimum wage"]},
  {"de": ["b2-m2-lebenshaltungskosten", "die Lebenshaltungskosten"], "en": ["en:m3:cost-of-living", "cost of living"]},
  {"de": ["b2-m2-gewinn", "der Gewinn"], "en": ["en:m3:profit", "profit"]},
  {"de": ["b2-m2-zuwanderung", "die Zuwanderung"], "en": ["en:m3:immigration", "immigration"]},
  {"de": ["b2-m2-einbuergerung", "die Einbürgerung"], "en": ["en:m3:citizenship", "citizenship"]},
  {"de": ["pro-m2-statusmeldung", "die Statusmeldung"], "en": ["en:it2:status-update", "status update"]},
  {"de": ["pro-m2-versionskontrolle", "die Versionskontrolle"], "en": ["en:it2:version-control", "version control"]},
  {"de": ["pro-m2-fehlerbehebung", "die Fehlerbehebung"], "en": ["en:it2:bug-fix", "bug fix"]},
  {"de": ["pro-m3-laufzeitfehler", "der Laufzeitfehler"], "en": ["en:it2:runtime-error", "runtime error"]},
  {"de": ["pro-m3-speicherleck", "das Speicherleck"], "en": ["en:it2:memory-leak", "memory leak"], "note": {"ru": "Дословная параллель: нем. Speicher (память) + Leck (течь) ↔ англ. memory leak.", "en": "Direct parallel metaphor: German Speicher (“memory”) + Leck (“leak”) ↔ English memory leak.", "de": "Direkte Parallele: dt. Speicher + Leck ↔ engl. memory leak."}},
  {"de": ["pro-m3-betriebszeit", "die Betriebszeit"], "en": ["en:it2:uptime", "uptime"]},
  {"de": ["pro-m3-erpressungstrojaner", "der Erpressungstrojaner"], "en": ["en:it2:ransomware", "ransomware"], "ru": ["ru-pro5-programma-vymogatel", "прогр+амма-вымог+атель"], "note": {"ru": "Все три термина прямо называют вымогательство: нем. Erpressungstrojaner, англ. ransomware (от ransom «выкуп»), рус. программа-вымогатель.", "en": "All three name extortion directly: German Erpressungstrojaner (“extortion Trojan”), English ransomware, Russian программа-вымогатель (“extortionist program”).", "de": "Alle drei betonen die Erpressung: dt. Erpressungstrojaner, engl. ransomware (zu ransom „Lösegeld“), russ. программа-вымогатель."}},
  {"de": ["pro-m3-fluktuation", "die Fluktuation"], "en": ["en:it2:turnover", "turnover"], "note": {"ru": "В HR-контексте нем. die Fluktuation означает текучесть кадров (англ. staff turnover).", "en": "In HR contexts German die Fluktuation specifically means staff turnover.", "de": "Im HR-Kontext entspricht dt. Fluktuation dem engl. staff turnover (Personalwechsel)."}},
  {"de": ["pro-m3-aufwandsschaetzung", "die Aufwandsschätzung"], "en": ["en:it3:effort-estimate", "effort estimate"]},
  {"de": ["pro-m3-entscheidungstraeger", "der Entscheidungsträger"], "en": ["en:it3:decision-maker", "decision-maker"]},
  {"de": ["pro-m3-priorisieren", "priorisieren"], "en": ["en:it3:prioritise", "prioritise"]},
  {"de": ["pro-m3-wartbarkeit", "die Wartbarkeit"], "en": ["en:it3:maintainability", "maintainability"]},
  {"de": ["pro-m3-ausnahmebehandlung", "die Ausnahmebehandlung"], "en": ["en:it3:exception-handling", "exception handling"]},
  {"de": ["pro-m3-datenstruktur", "die Datenstruktur"], "en": ["en:it3:data-structure", "data structure"]},
  {"de": ["b1-people-freundschaft", "die Freundschaft"], "en": ["en:friendship:n:main", "friendship"]},
  {"de": ["b1-home-miete", "die Miete"], "en": ["en:rent:n:main", "rent"]},
  {"de": ["b1-authorities-termin", "der Termin"], "en": ["en:appointment:n:main", "appointment"], "note": {"ru": "Запланированная встреча (у врача, в ведомстве, по работе): нем. der Termin, англ. appointment.", "en": "Scheduled slot (doctor, office, business): German der Termin ↔ English appointment.", "de": "Fest vereinbarter Termin (Arzt, Amt, Geschäft): dt. der Termin ↔ engl. appointment."}},
  {"de": ["b1-work-vorstellungsgespraech", "das Vorstellungsgespräch"], "en": ["en:x2:job-interview", "job interview"]},
  {"de": ["b1-work-kollege", "der Kollege"], "en": ["en:colleague:n:main", "colleague"]},
  {"de": ["b1-work-arbeitslos", "arbeitslos"], "en": ["en:unemployed:adj:main", "unemployed"]},
  {"de": ["b2-arbeitswelt-erreichbarkeit", "die Erreichbarkeit"], "en": ["en:availability:n:main", "availability"]},
  {"de": ["b2-arbeitswelt-arbeitsbelastung", "die Arbeitsbelastung"], "en": ["en:workload:n:main", "workload"]},
  {"de": ["b2-medien-desinformation", "die Desinformation"], "en": ["en:disinformation:n:main", "disinformation"]},
  {"de": ["b2-ges-blutdruck", "der Blutdruck"], "ru": ["ru-w-davlenie", "давл+ение"]},
  {"de": ["b2-reisen-handgepaeck", "das Handgepäck"], "ru": ["ru-w-b2e-ruchnaya-klad", "ручн+ая кладь"]},
  {"de": ["it-dev-datenbank", "die Datenbank"], "ru": ["ru-w2-baza-dannyh", "б+аза д+анных"]},
  {"de": ["it-infra-rechenzentrum", "das Rechenzentrum"], "ru": ["ru-w2-data-tsentr", "д+ата-центр"]},
  {"de": ["pro-m3-berufserfahrung", "die Berufserfahrung"], "ru": ["ru-w2-stazh", "стаж"]},
  {"de": ["b2-wohnen-makler", "der Makler"], "ru": ["ru-w2-rieltor", "ри+елтор"]},
  {"de": ["b2-bez-verlobung", "die Verlobung"], "ru": ["ru-w2-pomolvka", "пом+олвка"]},
  {"de": ["b1-m2-puenktlichkeit", "die Pünktlichkeit"], "ru": ["ru-w3-punktuallnost", "пункту+альность"]},
  {"de": ["b2-m2-wohnflaeche", "die Wohnfläche"], "ru": ["ru-w3-zhilaya-ploshchad", "жил+ая пл+ощадь"]},
  {"de": ["b2-m2-einsamkeit", "die Einsamkeit"], "ru": ["ru-w3-odinochestvo", "один+очество"]},
  {"de": ["b1-m2-vermissen", "vermissen"], "ru": ["ru-w3-skuchat", "скуч+ать"], "note": {"ru": "Управление глаголов различается: нем. jemanden vermissen (+ Akk.), рус. скучать по кому-либо (+ Dat.).", "en": "Verb government differs: German jemanden vermissen (+ acc.), Russian скучать по (+ dat.).", "de": "Rektion beachten: dt. jemanden vermissen (+ Akk.), russ. скучать по + Dat."}},
  {"de": ["pro-m3-abwesenheitsnotiz", "die Abwesenheitsnotiz"], "ru": ["ru-pro3-avtootvetchik", "автоотв+етчик"]},
  {"de": ["pro-new-kontrast", "der Kontrast"], "ru": ["ru-pro4-kontrast", "контр+аст"]},
  {"de": ["pro-new-layout", "das Layout"], "ru": ["ru-pro4-maket", "мак+ет"]},
  {"de": ["pro-new-folie", "die Folie"], "ru": ["ru-pro4-slayd", "слайд"]},
  {"de": ["pro-new-entwerfen", "entwerfen"], "ru": ["ru-pro4-proektirovat", "проект+ировать"]},
  {"de": ["pro-new-generieren", "generieren"], "ru": ["ru-pro4-generirovat", "генер+ировать"]},
  {"de": ["b1-everyday-sofort", "sofort"], "ru": ["ru-w-srazu", "ср+азу"]},
  {"de": ["b1-home-wohnung", "die Wohnung"], "ru": ["ru-w-kvartira", "кварт+ира"]},
  {"de": ["b1-home-vermieter", "der Vermieter"], "ru": ["ru-w-b2e-arendodatel", "арендод+атель"]},
  {"de": ["b1-home-steckdose", "die Steckdose"], "ru": ["ru-w-rozetka", "роз+етка"]},
  {"de": ["b1-food-speisekarte", "die Speisekarte"], "ru": ["ru-w-menyu", "мен+ю"]},
  {"de": ["b1-food-quittung", "die Quittung"], "ru": ["ru-w-kvitanciya", "квит+анция"]},
  {"de": ["b1-travel-flughafen", "der Flughafen"], "ru": ["ru-w-aeroport", "аэроп+орт"]},
  {"de": ["b2-medien-glaubwuerdigkeit", "die Glaubwürdigkeit"], "ru": ["ru-w3-dostovernost", "достов+ерность"]},
  {"de": ["b2-bez-missverstaendnis", "das Missverständnis"], "ru": ["ru-w3-nedorazumenie", "недоразум+ение"]},
  {"en": ["en:m3:pharmacy", "pharmacy"], "ru": ["ru-w-apteka", "апт+ека"]},
  {"en": ["en:responsibility:n:main", "responsibility"], "ru": ["ru-w-obyazannost", "об+язанность"]},
  {"en": ["en:employer:n:main", "employer"], "ru": ["ru-w-rabotodatel", "работод+атель"]},
  {"en": ["en:overtime:n:main", "overtime"], "ru": ["ru-w-pererabotka", "перераб+отка"]},
  {"en": ["en:more:registration", "registration"], "ru": ["ru-w-registraciya", "регистр+ация"]},
  {"en": ["en:more2:tax", "tax"], "ru": ["ru-w-nalog", "нал+ог"]},
  {"en": ["en:more:citizen", "citizen"], "ru": ["ru-w-grazhdanin", "граждан+ин"]},
  {"en": ["en:more:volunteer", "volunteer"], "ru": ["ru-w-volonter", "волонтёр"]},
  {"en": ["en:m3:renew", "renew"], "ru": ["ru-w-prodlevat", "продлев+ать"]},
  {"en": ["en:side-effect:n:main", "side effect"], "ru": ["ru-w-b2e-pobochny", "поб+очный эфф+ект"]},
  {"en": ["en:departure:n:main", "departure"], "ru": ["ru-w-b2e-vylet", "в+ылет"]},
  {"en": ["en:more2:book", "book (to reserve)"], "ru": ["ru-w-b2e-bronirovat", "брон+ировать"], "note": {"ru": "Осторожно: здесь англ. глагол book означает «бронировать» (как нем. buchen), а не «книга».", "en": "Verb sense “to reserve” (like German buchen), not the noun “book”.", "de": "Verb „reservieren“ (wie dt. buchen, nicht „das Buch“)."}},
  {"en": ["en:deadline:n:main", "deadline"], "ru": ["ru-w2-dedlayn", "дедл+айн"]},
  {"en": ["en:agenda:n:main", "agenda"], "ru": ["ru-w2-povestka", "пов+естка дня"]},
  {"en": ["en:virtual-machine:n:main", "virtual machine"], "ru": ["ru-w2-virtualka", "вирту+альная маш+ина"]},
  {"en": ["en:it2:two-factor-auth", "two-factor authentication"], "ru": ["ru-w2-2fa", "двухфакт+орная аутентифик+ация"]},
  {"en": ["en:dizziness:n:main", "dizziness"], "ru": ["ru-w2-golovokruzhenie", "головокруж+ение"]},
  {"en": ["en:m3:visa", "visa"], "ru": ["ru-w2-viza", "в+иза"]},
  {"en": ["en:m3:customs", "customs"], "ru": ["ru-w2-tamozhnya", "там+ожня"]},
  {"en": ["en:m3:waiter", "waiter"], "ru": ["ru-w3-ofitsiant", "офици+ант"]},
  {"en": ["en:m3:boarding-pass", "boarding pass"], "ru": ["ru-w3-posadochny", "пос+адочный тал+он"]},
  {"en": ["en:m3:charity", "charity"], "ru": ["ru-w3-blagotvoritelnost", "благотвор+ительность"]},
  {"en": ["en:m3:petition", "petition"], "ru": ["ru-w3-petitsiya", "пет+иция"]},
  {"en": ["en:m3:freedom-of-speech", "freedom of speech"], "ru": ["ru-w3-svoboda-slova", "своб+ода сл+ова"]},
  {"en": ["en:m3:compromise", "compromise"], "ru": ["ru-w3-kompromiss", "компром+исс"]},
  {"en": ["en:feedback:n:main", "feedback"], "ru": ["ru-pro2-obratnaya-svyaz", "обр+атная связь"]},
  {"en": ["en:it2:blocker", "blocker"], "ru": ["ru-pro2-bloker", "бл+окер"]},
  {"en": ["en:it2:refactoring", "refactoring"], "ru": ["ru-pro2-refaktoring", "рефакт+оринг"]},
  {"en": ["en:it2:patch", "patch"], "ru": ["ru-pro2-patch", "патч"]},
  {"de": ["pro-m4-benutzeroberflaeche", "die Benutzeroberfläche"], "en": ["en:it4:user-interface", "user interface"], "ru": ["ru-pro5-interfeys", "интерф+ейс"]},
  {"de": ["pro-new-datensatz", "der Datensatz"], "en": ["en:pro3:dataset", "dataset"], "ru": ["ru-pro5-dataset", "датас+ет"]},
  {"de": ["pro-m4-ausreisser", "der Ausreißer"], "en": ["en:pro3:outlier", "outlier"], "ru": ["ru-pro4-vybros", "в+ыброс"], "note": {"ru": "Разные образы для аномального значения: нем. der Ausreißer («беглец»), англ. outlier («лежащий снаружи»), рус. вы́брос.", "en": "Different metaphors for a statistical anomaly: German der Ausreißer (“runaway”), English outlier, Russian вы́брос (“something thrown out”).", "de": "Unterschiedliche Bilder für statistische Anomalien: dt. der Ausreißer, engl. outlier, russ. вы́брос („Auswurf“)."}},
  {"de": ["pro-m4-anonymisieren", "anonymisieren"], "en": ["en:it4:anonymise", "anonymise"], "ru": ["ru-pro5-obezlichivat", "обезл+ичивать"], "note": {"ru": "Нем. и англ. используют греч. корень anonym- («без имени»), а рус. обезли́чивать буквально значит «убрать лицо» (без + лицо).", "en": "German and English use Greek anonym- (“nameless”), while Russian обезли́чивать literally means “to remove the face/identity”.", "de": "Dt. und engl. nutzen griech. anonym-, während russ. обезли́чивать wörtlich „entpersönlichen“ (ohne Gesicht) bedeutet."}},
  {"de": ["pro-m4-klassifizieren", "klassifizieren"], "en": ["en:it4:classify", "classify"], "ru": ["ru-pro5-klassifitsirovat", "классифиц+ировать"]},
  {"de": ["pro-m4-kundenbindung", "die Kundenbindung"], "en": ["en:pro3:retention", "retention"], "ru": ["ru-pro4-uderzhanie", "удерж+ание"]},
  {"de": ["pro-m4-konversionsrate", "die Konversionsrate"], "en": ["en:pro3:conversion-rate", "conversion rate"], "ru": ["ru-pro4-konversiya", "конв+ерсия"]},
  {"de": ["pro-m4-retrospektive", "die Retrospektive"], "en": ["en:it4:retrospective", "retrospective"], "ru": ["ru-pro5-retrospektiva", "ретроспект+ива"]},
  {"de": ["pro-m4-geheimhaltungsvereinbarung", "die Geheimhaltungsvereinbarung"], "en": ["en:it4:non-disclosure-agreement", "non-disclosure agreement"], "ru": ["ru-pro5-nda", "соглаш+ение о неразглаш+ении"]},
  {"de": ["pro-m4-nachbesserung", "die Nachbesserung"], "en": ["en:it4:rework", "rework"], "ru": ["ru-pro5-dorabotka", "дораб+отка"]},
  {"de": ["pro-m4-gliederung", "die Gliederung"], "en": ["en:it4:outline", "outline"], "ru": ["ru-pro5-struktura", "структ+ура"]},
  {"de": ["pro-m4-koerpersprache", "die Körpersprache"], "en": ["en:it4:body-language", "body language"], "ru": ["ru-pro5-yazyk-tela", "яз+ык т+ела"], "note": {"ru": "Точная параллель во всех трёх языках: die Körpersprache / body language / язы́к те́ла.", "en": "Exact parallel across all three languages: die Körpersprache, body language, язы́к те́ла.", "de": "Direkte Parallele in allen drei Sprachen: die Körpersprache, body language, язы́к те́ла."}},
  {"de": ["pro-m4-blickkontakt", "der Blickkontakt"], "en": ["en:it4:eye-contact", "eye contact"], "ru": ["ru-pro5-zritelny-kontakt", "зр+ительный конт+акт"]},
  {"de": ["pro-m4-hervorheben", "hervorheben"], "en": ["en:it4:highlight", "highlight"], "ru": ["ru-pro5-podchyorkivat", "подчёркивать"], "note": {"ru": "Три разных физических образа: нем. hervorheben («приподнять вперёд»), англ. highlight («подсветить»), рус. подчёркивать («провести черту снизу»).", "en": "Three distinct physical metaphors: German hervorheben (“lift forward”), English highlight (“shine light on”), Russian подчёркивать (“underline”).", "de": "Drei verschiedene Bilder: dt. hervorheben, engl. highlight („beleuchten“), russ. подчёркивать („unterstreichen“)."}},
  {"de": ["pro-m4-verteiler", "der Verteiler"], "en": ["en:it4:mailing-list", "mailing list"], "ru": ["ru-pro5-rassylka", "расс+ылка"]},
  {"de": ["pro-m4-weiterleiten", "weiterleiten"], "en": ["en:it4:forward", "forward"], "ru": ["ru-pro5-peresylat", "пересыл+ать"]},
  {"de": ["pro-m4-kompilieren", "kompilieren"], "en": ["en:it4:compile", "compile"], "ru": ["ru-pro5-kompilirovat", "компил+ировать"]},
  {"de": ["pro-m4-ueberlastung", "die Überlastung"], "en": ["en:it3:overload", "overload"], "ru": ["ru-pro5-peregruzka", "перегр+узка"], "note": {"ru": "Одинаковая модель «сверх + груз/нагрузка»: über + Last → Überlastung, over + load → overload, пере- + груз → перегру́зка.", "en": "Identical “over + load” word formation: über + Last → Überlastung, over + load → overload, пере- + груз → перегру́зка.", "de": "Gleiches Bildungsmuster „über + Last“: Überlastung, overload, russ. перегру́зка."}},
  {"de": ["pro-m4-datenverlust", "der Datenverlust"], "en": ["en:it4:data-loss", "data loss"], "ru": ["ru-pro5-poterya-dannyh", "пот+еря д+анных"]},
  {"de": ["pro-m3-zwischenspeicher", "der Zwischenspeicher"], "en": ["en:it3:cache", "cache"], "ru": ["ru-pro5-kesh", "кэш"]},
  {"de": ["pro-m3-datenverkehr", "der Datenverkehr"], "en": ["en:it3:network-traffic", "network traffic"], "ru": ["ru-pro5-trafik", "тр+афик"]},
  {"de": ["pro-m4-umleiten", "umleiten"], "en": ["en:it4:reroute", "reroute"], "ru": ["ru-pro5-perenapravlyat", "перенаправл+ять"]},
  {"de": ["it-sec-fehlalarm", "der Fehlalarm"], "en": ["en:it4:false-positive", "false positive"], "ru": ["ru-pro5-lozhnoe-srabatyvanie", "л+ожное сраб+атывание"]},
  {"de": ["pro-m4-rechteausweitung", "die Rechteausweitung"], "en": ["en:privilege-escalation:n:main", "privilege escalation"], "ru": ["ru-pro5-povyshenie-privilegiy", "повыш+ение привил+егий"]},
  {"de": ["pro-m4-gleitzeit", "die Gleitzeit"], "en": ["en:it3:flexitime", "flexitime"], "ru": ["ru-w2-gibkiy-grafik", "г+ибкий гр+афик"], "note": {"ru": "Нем. die Gleitzeit (букв. «скользящее время») соответствует англ. flexitime и рус. ги́бкий гра́фик.", "en": "German die Gleitzeit (lit. “gliding time”) matches English flexitime and Russian ги́бкий гра́фик (“flexible schedule”).", "de": "Dt. die Gleitzeit entspricht engl. flexitime und russ. ги́бкий гра́фик („flexibler Zeitplan“)."}},
  {"de": ["pro-m4-zeiterfassung", "die Zeiterfassung"], "en": ["en:it4:time-tracking", "time tracking"], "ru": ["ru-pro5-uchyot-vremeni", "учёт раб+очего вр+емени"]},
  {"de": ["pro-m4-benutzerfreundlichkeit", "die Benutzerfreundlichkeit"], "en": ["en:usability:n:main", "usability"]},
  {"de": ["pro-m4-zeilenabstand", "der Zeilenabstand"], "en": ["en:it4:line-height", "line height"]},
  {"de": ["pro-m4-nutzerfuehrung", "die Nutzerführung"], "en": ["en:it4:user-flow", "user flow"]},
  {"de": ["pro-m4-datenqualitaet", "die Datenqualität"], "en": ["en:it4:data-quality", "data quality"]},
  {"de": ["pro-m4-datenbereinigung", "die Datenbereinigung"], "en": ["en:it4:data-cleaning", "data cleaning"]},
  {"de": ["pro-m4-anwendungsfall", "der Anwendungsfall"], "en": ["en:it4:use-case", "use case"]},
  {"de": ["pro-m4-fehlerquote", "die Fehlerquote"], "en": ["en:it4:error-rate", "error rate"]},
  {"de": ["pro-m4-nutzerakzeptanz", "die Nutzerakzeptanz"], "en": ["en:it4:user-adoption", "user adoption"]},
  {"de": ["pro-m4-ausrollen", "ausrollen"], "en": ["en:pro3:roll-out", "roll out"]},
  {"de": ["pro-m4-tagessatz", "der Tagessatz"], "en": ["en:pro3:day-rate", "day rate"]},
  {"de": ["pro-m4-pauschale", "die Pauschale"], "en": ["en:it4:flat-fee", "flat fee"]},
  {"de": ["pro-m4-nutzungsrecht", "das Nutzungsrecht"], "en": ["en:it4:usage-rights", "usage rights"]},
  {"de": ["pro-m4-leistungsnachweis", "der Leistungsnachweis"], "en": ["en:it4:timesheet", "timesheet"]},
  {"de": ["pro-m4-ueberleitung", "die Überleitung"], "en": ["en:it4:transition", "transition"]},
  {"de": ["pro-m4-fragerunde", "die Fragerunde"], "en": ["en:it4:qa-session", "Q&A session"]},
  {"de": ["pro-m4-stichpunkt", "der Stichpunkt"], "en": ["en:pro3:bullet-point", "bullet point"]},
  {"de": ["pro-m4-fehlermeldung", "die Fehlermeldung"], "en": ["en:it4:error-message", "error message"]},
  {"de": ["pro-m4-konfigurationsdatei", "die Konfigurationsdatei"], "en": ["en:it4:config-file", "config file"]},
  {"de": ["pro-m4-reproduzieren", "reproduzieren"], "en": ["en:reproduce:v:main", "reproduce"]},
  {"de": ["pro-m4-durchsatz", "der Durchsatz"], "en": ["en:it4:throughput", "throughput"]},
  {"de": ["pro-m4-hochfahren", "hochfahren"], "en": ["en:it4:spin-up", "spin up"]},
  {"de": ["pro-m4-nachhaken", "nachhaken"], "en": ["en:it4:chase-up", "chase up"]},
  {"de": ["pro-m4-gehaltsvorstellung", "die Gehaltsvorstellung"], "en": ["en:it4:salary-expectation", "salary expectation"]},
  {"de": ["pro-m4-stellenausschreibung", "die Stellenausschreibung"], "en": ["en:it4:job-posting", "job posting"]},
  {"de": ["pro-m4-branchenwechsel", "der Branchenwechsel"], "en": ["en:it4:career-switch", "career switch"]},
  {"de": ["pro-m4-tarifvertrag", "der Tarifvertrag"], "en": ["en:it4:collective-agreement", "collective agreement"]},
  {"de": ["pro-m4-fehlkonfiguration", "die Fehlkonfiguration"], "en": ["en:it4:misconfiguration", "misconfiguration"]},
  {"de": ["pro-m4-datenminimierung", "die Datenminimierung"], "en": ["en:it4:data-minimisation", "data minimisation"]},
  {"de": ["it-sec-haerten", "härten"], "en": ["en:it4:hardening", "hardening"]},
  {"de": ["it-sec-lieferkette", "die Lieferkette"], "en": ["en:it4:supply-chain", "supply chain"]},
  {"de": ["b2-arbeitswelt-auslagern", "auslagern"], "en": ["en:it4:outsource", "outsource"]},
  {"de": ["pro-new-schriftart", "die Schriftart"], "ru": ["ru-pro5-shrift", "шрифт"]},
  {"de": ["pro-new-funktionsumfang", "der Funktionsumfang"], "ru": ["ru-pro5-funktsional", "функцион+ал"]},
  {"de": ["pro-new-markteinfuehrung", "die Markteinführung"], "ru": ["ru-pro5-zapusk", "з+апуск"]},
  {"de": ["pro-m4-honorar", "das Honorar"], "ru": ["ru-pro4-gonorar", "гонор+ар"], "note": {"ru": "Оба слова из лат. honorārium, но род разный: нем. das Honorar (ср. р.), рус. гонора́р (м. р.).", "en": "Both borrow Latin honorārium, with different gender: German das Honorar (neuter), Russian гонора́р (masculine).", "de": "Beide aus lat. honorārium, aber verschiedenes Genus: dt. das Honorar (Neutrum), russ. гонора́р (Maskulinum)."}},
  {"de": ["pro-new-einstieg", "der Einstieg"], "ru": ["ru-pro5-vstuplenie", "вступл+ение"]},
  {"de": ["pro-m4-anschaulich", "anschaulich"], "ru": ["ru-pro5-naglyadny", "нагл+ядный"], "note": {"ru": "Одинаковая внутренняя форма «перед глазами»: нем. an-schauen → anschaulich, рус. на-гляд-ный → нагля́дный.", "en": "Same inner form (“right before the eyes”): German an-schauen → anschaulich, Russian на-гляд-ный → нагля́дный.", "de": "Gleiche innere Form („vor Augen“): dt. an-schauen → anschaulich, russ. на-гляд-ный → нагля́дный."}},
  {"de": ["it-sec-blockieren", "blockieren"], "ru": ["ru-pro5-blokirovat", "блок+ировать"]},
  {"de": ["b2-wiss-stichprobe", "die Stichprobe"], "ru": ["ru-pro4-vyborka", "в+ыборка"]},
  {"en": ["en:it4:cluttered", "cluttered"], "ru": ["ru-pro5-peregruzhenny", "перегр+уженный"]},
  {"en": ["en:it4:roadmap", "roadmap"], "ru": ["ru-pro5-dorozhnaya-karta", "дор+ожная к+арта"], "note": {"ru": "Рус. доро́жная ка́рта — точная калька англ. roadmap в значении плана развития продукта.", "en": "Russian доро́жная ка́рта is a direct calque of English roadmap in product planning.", "de": "Russ. доро́жная ка́рта ist eine direkte Lehnübersetzung von engl. roadmap."}},
  {"en": ["en:it4:backlog", "backlog"], "ru": ["ru-pro5-beklog", "бэкл+ог"]},
  {"en": ["en:pro3:briefing", "briefing"], "ru": ["ru-pro5-brif", "бриф"]},
  {"en": ["en:pro3:statement-of-work", "statement of work"], "ru": ["ru-pro5-tz", "техн+ическое зад+ание"]},
  {"en": ["en:it4:non-binding", "non-binding"], "ru": ["ru-pro5-orientirovochny", "ориентир+овочный"]},
  {"en": ["en:it4:scheduling-conflict", "scheduling conflict"], "ru": ["ru-pro5-nakladka", "накл+адка"]},
  {"en": ["en:it4:delegate", "delegate"], "ru": ["ru-pro5-delegirovat", "делег+ировать"]},
  {"en": ["en:build:n:main", "build"], "ru": ["ru-pro5-sborka", "сб+орка"]},
  {"en": ["en:debugging:n:main", "debugging"], "ru": ["ru-pro5-otladka", "отл+адка"]},
  {"en": ["en:rollback:n:main", "rollback"], "ru": ["ru-pro5-otkat", "отк+ат"], "note": {"ru": "Одна и та же физическая метафора: англ. rollback («откатить назад») и рус. отка́т.", "en": "Same physical metaphor in both languages: English rollback and Russian отка́т (“rolling back”).", "de": "Dieselbe physische Metapher in beiden Sprachen: engl. rollback und russ. отка́т („Zurückrollen“)."}},
  {"en": ["en:it3:node", "node"], "ru": ["ru-pro5-uzel", "+узел"]},
  {"en": ["en:it4:redundancy", "redundancy"], "ru": ["ru-pro2-rezervirovanie", "резерв+ирование"]},
  {"en": ["en:it4:cover-letter", "cover letter"], "ru": ["ru-pro5-soprovoditelnoe", "сопровод+ительное письм+о"]}
]);

/* B1/B2 vocabulary expansion (2026-11): new Words cards linked to each other and to existing cards. */
GT.link([
  {"de":["b1-m3-streichholz","das Streichholz"],"ru":["ru-w4-spichka","сп+ичка"]},
  {"de":["b1-m3-fundbuero","das Fundbüro"],"en":["en:m4:lost-property-office","lost property office"],"ru":["ru-w4-byuro-nakhodok","бюр+о нах+одок"]},
  {"de":["b1-m3-geschlecht","das Geschlecht"],"en":["en:m4:gender","gender"],"ru":["ru-w4-pol","пол"]},
  {"de":["b1-m3-ehepaar","das Ehepaar"],"ru":["ru-w4-suprugi","супр+уги"]},
  {"de":["b1-m3-heimat","die Heimat"],"en":["en:m4:homeland","homeland"],"ru":["ru-w4-rodina","р+одина"]},
  {"de":["b1-m3-herkunft","die Herkunft"],"en":["en:m4:background","background"],"ru":["ru-w4-proiskhozhdenie","происхожд+ение"]},
  {"de":["b1-m3-geduld","die Geduld"],"ru":["ru-w4-terpenie","терп+ение"]},
  {"de":["b1-m3-humor","der Humor"],"en":["en:m4:sense-of-humour","sense of humour"],"ru":["ru-w4-chuvstvo-yumora","ч+увство +юмора"]},
  {"de":["b1-m3-klingel","die Klingel"],"en":["en:m4:doorbell","doorbell"],"ru":["ru-w4-zvonok","звон+ок"]},
  {"de":["b1-m3-briefkasten","der Briefkasten"],"en":["en:m4:letterbox","letterbox"],"ru":["ru-w4-pochtovyy-yashchik","почт+овый +ящик"]},
  {"de":["b1-m3-leitung","die Leitung"],"en":["en:m4:pipe","pipe"],"ru":["ru-w4-truba","труб+а"]},
  {"de":["b1-m3-schloss","das Schloss"],"ru":["ru-w4-zamok","зам+ок"],"note":{"ru":"Любопытная параллель: нем. Schloss — и дверной замо́к, и за́мок-дворец; в русском эти значения различает только ударение.","en":"A neat parallel: German Schloss means both “lock” and “castle”; Russian has the same pair, told apart only by stress: замо́к (lock) and за́мок (castle).","de":"Schöne Parallele: Schloss heißt Türschloss und Burg; im Russischen ebenso, nur die Betonung unterscheidet: замо́к (Türschloss) und за́мок (Burg)."}},
  {"de":["b1-m3-muelltonne","die Mülltonne"],"en":["en:m4:wheelie-bin","wheelie bin"],"ru":["ru-w4-musornyy-konteyner","м+усорный конт+ейнер"]},
  {"de":["b1-m3-kanne","die Kanne"],"en":["en:m4:jug","jug"],"ru":["ru-w4-kuvshin","кувш+ин"]},
  {"de":["b1-m3-gewuerz","das Gewürz"],"en":["en:m4:spice","spice"],"ru":["ru-w4-pryanost","пр+яность"]},
  {"de":["b1-m3-scheibe","die Scheibe"],"en":["en:m4:slice","slice"],"ru":["ru-w4-lomtik","л+омтик"]},
  {"de":["b1-m3-imbiss","der Imbiss"],"en":["en:m4:snack-bar","snack bar"],"ru":["ru-w4-zakusochnaya","зак+усочная"]},
  {"de":["b1-m3-braten","der Braten"],"en":["en:m4:roast","roast"],"ru":["ru-w4-zharkoe","жарк+ое"]},
  {"de":["b1-m3-verletzung","die Verletzung"],"en":["en:m4:injury","injury"],"ru":["ru-w2-travma","тр+авма"]},
  {"de":["b1-m3-gymnastik","die Gymnastik"],"ru":["ru-w4-gimnastika","гимн+астика"]},
  {"de":["b1-m3-fluessigkeit","die Flüssigkeit"],"en":["en:m4:fluid","fluid"],"ru":["ru-w4-zhidkost","ж+идкость"]},
  {"de":["b1-m3-werkstatt","die Werkstatt"],"en":["en:m4:workshop","workshop"],"ru":["ru-w4-masterskaya","мастерск+ая"]},
  {"de":["b1-m3-kantine","die Kantine"],"en":["en:m4:canteen","canteen"],"ru":["ru-w4-stolovaya","стол+овая"]},
  {"de":["b1-m3-beschaeftigung","die Beschäftigung"],"en":["en:employment:n:main","employment"],"ru":["ru-w4-zanyatost","з+анятость"]},
  {"de":["b1-m3-handwerker","der Handwerker"],"en":["en:m4:tradesman","tradesman"],"ru":["ru-w4-master","м+астер"]},
  {"de":["b1-m3-lager","das Lager"],"en":["en:m4:warehouse","warehouse"],"ru":["ru-r-lozh-sklad","склад"]},
  {"de":["b1-m3-landwirtschaft","die Landwirtschaft"],"en":["en:m4:agriculture","agriculture"],"ru":["ru-w4-selskoe-khozyaystvo","с+ельское хоз+яйство"]},
  {"de":["b1-m3-urkunde","die Urkunde"],"ru":["ru-w3-svidetelstvo","свид+етельство"]},
  {"de":["b1-m3-botschaft","die Botschaft"],"en":["en:m4:embassy","embassy"],"ru":["ru-w4-posolstvo","пос+ольство"]},
  {"de":["b1-m3-wohnort","der Wohnort"],"en":["en:m4:place-of-residence","place of residence"],"ru":["ru-w4-mesto-zhitelstva","м+есто ж+ительства"]},
  {"de":["b1-m3-konsulat","das Konsulat"],"en":["en:m4:consulate","consulate"],"ru":["ru-w4-konsulstvo","к+онсульство"]},
  {"de":["b1-m3-zoll","der Zoll"],"en":["en:m3:customs","customs"],"ru":["ru-w2-tamozhnya","там+ожня"]},
  {"de":["b1-m3-visum","das Visum"],"en":["en:m3:visa","visa"],"ru":["ru-w2-viza","в+иза"]},
  {"de":["b1-m3-ausfahrt","die Ausfahrt"],"ru":["ru-w4-sezd","съезд"]},
  {"de":["b1-m3-faehre","die Fähre"],"en":["en:m4:ferry","ferry"],"ru":["ru-w4-parom","пар+ом"]},
  {"de":["b1-m3-kreuzung","die Kreuzung"],"en":["en:m4:junction","junction"],"ru":["ru-w4-perekryostok","перекрёсток"]},
  {"de":["b1-m3-fahrbahn","die Fahrbahn"],"en":["en:m4:carriageway","carriageway"],"ru":["ru-w4-proezzhaya-chast","про+езжая часть"]},
  {"de":["b1-m3-kennzeichen","das Kennzeichen"],"en":["en:m4:number-plate","number plate"],"ru":["ru-w4-nomernoy-znak","номерн+ой знак"]},
  {"de":["b1-m3-kurve","die Kurve"],"en":["en:m4:bend","bend"],"ru":["ru-w4-povorot","повор+от"]},
  {"de":["b1-m3-orchester","das Orchester"],"en":["en:m4:orchestra","orchestra"]},
  {"de":["b1-m3-gedicht","das Gedicht"],"en":["en:m4:poem","poem"]},
  {"de":["b1-m3-bewohner","der Bewohner"],"en":["en:m4:resident","resident"],"ru":["ru-r-zhiv-zhitel","ж+итель"]},
  {"de":["b1-m3-oeffentlichkeit","die Öffentlichkeit"],"en":["en:m4:general-public","general public"]},
  {"de":["b1-m3-gewerkschaft","die Gewerkschaft"],"en":["en:m4:trade-union","trade union"]},
  {"de":["b1-m3-presse","die Presse"],"en":["en:m4:press","press"]},
  {"de":["b2-m3-selbstachtung","die Selbstachtung"],"en":["en:m4:self-respect","self-respect"]},
  {"de":["b2-m3-rueckhalt","der Rückhalt"],"en":["en:m4:emotional-support","emotional support"]},
  {"de":["b2-m3-gegendarstellung","die Gegendarstellung"],"ru":["ru-w4-oproverzhenie","опроверж+ение"]},
  {"de":["b2-m3-quellenangabe","die Quellenangabe"],"ru":["ru-w4-ssylka-na-istochnik","сс+ылка на ист+очник"]},
  {"de":["b2-m3-leserschaft","die Leserschaft"],"ru":["ru-w4-chitatelskaya-auditoriya","чит+ательская аудит+ория"]},
  {"de":["b2-m3-verschwendung","die Verschwendung"],"en":["en:m4:wastage","wastage"]},
  {"de":["b2-m3-lebensraum","der Lebensraum"],"en":["en:m4:habitat","habitat"]},
  {"de":["b2-m3-duerre","die Dürre"],"en":["en:more:drought","drought"]},
  {"de":["b2-m3-absatz","der Absatz"],"en":["en:m4:sales-volume","sales volume"]},
  {"de":["b2-m3-wahlkreis","der Wahlkreis"],"en":["en:m4:constituency","constituency"]},
  {"de":["b2-m3-wissensluecke","die Wissenslücke"],"en":["en:m4:knowledge-gap","knowledge gap"]},
  {"de":["b2-m3-wahlfach","das Wahlfach"],"en":["en:m4:optional-subject","optional subject"]},
  {"de":["b2-m3-anwesenheitspflicht","die Anwesenheitspflicht"],"en":["en:m4:compulsory-attendance","compulsory attendance"]},
  {"de":["b2-m3-uebergabeprotokoll","das Übergabeprotokoll"],"ru":["ru-w4-akt-priyoma-peredachi","акт приёма-перед+ачи"]},
  {"de":["b2-m3-mietrueckstand","der Mietrückstand"],"ru":["ru-w4-zadolzhennost-po-arende","зад+олженность по ар+енде"]},
  {"de":["b2-m3-hausverwaltung","die Hausverwaltung"],"ru":["ru-w-b2e-uk","управл+яющая комп+ания"]},
  {"de":["b2-m3-aussprache","die Aussprache"],"ru":["ru-w4-otkrovennyy-razgovor","откров+енный разгов+ор"]},
  {"de":["b2-m3-kraenkung","die Kränkung"],"ru":["ru-w-b2e-obida","об+ида"]},
  {"de":["b2-m3-versoehnung","die Versöhnung"],"ru":["ru-w3-primirenie","примир+ение"]},
  {"de":["b2-m3-gespraechsbereitschaft","die Gesprächsbereitschaft"],"ru":["ru-w4-gotovnost-k-dialogu","гот+овность к диал+огу"]},
  {"de":["b2-m3-nachsorge","die Nachsorge"],"ru":["ru-w4-posleduyushchee-nablyudenie","посл+едующее наблюд+ение"]},
  {"de":["b2-m3-pflegebedarf","der Pflegebedarf"],"ru":["ru-w4-potrebnost-v-ukhode","потр+ебность в ух+оде"]},
  {"de":["b2-m3-zweitmeinung","die Zweitmeinung"],"ru":["ru-w4-vtoroe-mnenie","втор+ое мн+ение"]},
  {"de":["b2-m3-teilstrecke","die Teilstrecke"],"ru":["ru-w4-uchastok-puti","уч+асток пут+и"]},
  {"de":["b2-m3-umbuchungsgebuehr","die Umbuchungsgebühr"],"ru":["ru-w4-sbor-za-perebronirovanie","сбор за перебронир+ование"]},
  {"de":["b2-m3-gepaeckaufbewahrung","die Gepäckaufbewahrung"],"ru":["ru-w4-kamera-khraneniya","к+амера хран+ения"]},
  {"de":["b2-m3-wettbewerbsfaehig","wettbewerbsfähig"],"en":["en:m4:competitive","competitive"],"ru":["ru-w4-competitive","конкурентоспос+обный"]},
  {"de":["b2-m3-familienfreundlich","familienfreundlich"],"en":["en:m4:family-friendly","family-friendly"]},
  {"de":["b2-m3-einbehalten","einbehalten"],"en":["en:m4:retain","retain"],"ru":["ru-w4-retain","удерж+ать"]},
  {"de":["b2-m3-grosshandel","der Großhandel"],"en":["en:m4:wholesale-trade","wholesale trade"],"ru":["ru-w4-wholesale-trade","опт+овая торг+овля"]},
  {"de":["b2-m3-versandhandel","der Versandhandel"],"en":["en:m4:mail-order","mail order"]},
  {"de":["b2-m3-fachschule","die Fachschule"],"en":["en:m4:vocational-college","vocational college"]},
  {"de":["b2-m3-respektlos","respektlos"],"en":["en:disrespectful:adj:main","disrespectful"],"ru":["ru-w4-disrespectful","неуваж+ительный"]},
  {"de":["b2-m3-duzen","duzen"],"en":["en:m4:be-on-first-name-terms","be on first-name terms"],"ru":["ru-w4-be-on-first-name-terms","обращ+аться на ты"],"note":{"ru":"В английском нет различия «ты/вы»: ближайший аналог — обращаться друг к другу по имени (be on first-name terms).","en":"English has no ты/вы or du/Sie distinction; the closest equivalent is being on first-name terms.","de":"Im Englischen gibt es kein du/Sie; am nächsten kommt „be on first-name terms“ (sich beim Vornamen nennen)."}},
  {"de":["b2-m3-siezen","siezen"],"ru":["ru-w4-address-formally","обращ+аться на вы"]},
  {"de":["b2-m3-beeindrucken","beeindrucken"],"en":["en:m4:impress","impress"],"ru":["ru-w4-impress","впечатл+ить"]},
  {"de":["b2-m3-streitgespraech","das Streitgespräch"],"en":["en:more2:debate","debate"],"ru":["ru-w4-heated-debate","пол+емика"]},
  {"de":["b2-m3-herunterladen","herunterladen"],"en":["en:more2:download","download"],"ru":["ru-w4-download","скач+ать"]},
  {"de":["b2-m3-navigieren","navigieren"],"en":["en:m4:navigate","navigate"],"ru":["ru-w4-navigate","ориент+ироваться"]},
  {"de":["b2-m3-ankuendigung","die Ankündigung"],"ru":["ru-w4-advance-notice","ан+онс"]},
  {"de":["b2-m3-betaeubungsspritze","die Betäubungsspritze"],"ru":["ru-w4-anaesthetic-injection","обезб+оливающий ук+ол"]},
  {"de":["b2-m3-innovativ","innovativ"],"en":["en:m4:innovative","innovative"]},
  {"de":["b2-m3-berufsabschluss","der Berufsabschluss"],"en":["en:m4:vocational-qualification","vocational qualification"],"ru":["ru-w4-berufsabschluss","профессион+альная квалифик+ация"]},
  {"de":["b2-m3-berufspraktikum","das Berufspraktikum"],"en":["en:m4:work-placement","work placement"],"ru":["ru-w4-berufspraktikum","произв+одственная пр+актика"]},
  {"de":["b2-m3-spezialisierung","die Spezialisierung"],"en":["en:m4:specialisation","specialisation"],"ru":["ru-w4-spezialisierung","специализ+ация"]},
  {"de":["b2-m3-familienbetrieb","der Familienbetrieb"],"en":["en:m4:family-run-business","family-run business"],"ru":["ru-w4-familienbetrieb","сем+ейное предпри+ятие"]},
  {"de":["b2-m3-zeitarbeit","die Zeitarbeit"],"en":["en:m4:agency-work","agency work"]},
  {"de":["b2-m3-belegschaft","die Belegschaft"],"en":["en:m4:workforce","workforce"],"ru":["ru-w4-belegschaft","трудов+ой коллект+ив"]},
  {"de":["b2-m3-verguetung","die Vergütung"],"en":["en:m4:remuneration","remuneration"],"ru":["ru-w4-verguetung","вознагражд+ение"]},
  {"de":["b2-m3-mengenrabatt","der Mengenrabatt"],"en":["en:m4:bulk-discount","bulk discount"]},
  {"de":["b2-m3-zahlungsempfaenger","der Zahlungsempfänger"],"en":["en:m4:payee","payee"],"ru":["ru-w4-zahlungsempfaenger","получ+атель платеж+а"]},
  {"de":["b2-m3-bestellnummer","die Bestellnummer"],"en":["en:m4:order-reference","order reference"]},
  {"de":["b2-m3-zukunftsorientiert","zukunftsorientiert"],"en":["en:m4:forward-looking","forward-looking"]},
  {"de":["b2-m3-hilfsorganisation","die Hilfsorganisation"],"en":["en:m4:aid-organisation","aid organisation"],"ru":["ru-w4-hilfsorganisation","гуманит+арная организ+ация"]},
  {"de":["b2-m3-betreuungsangebot","das Betreuungsangebot"],"en":["en:m4:childcare-provision","childcare provision"]},
  {"de":["b2-m3-arbeitslosenversicherung","die Arbeitslosenversicherung"],"en":["en:m4:unemployment-insurance","unemployment insurance"],"ru":["ru-w4-arbeitslosenversicherung","страхов+ание от безраб+отицы"]},
  {"de":["b2-m3-arbeitsunfaehigkeit","die Arbeitsunfähigkeit"],"ru":["ru-w4-arbeitsunfaehigkeit","нетрудоспос+обность"]},
  {"de":["b2-m3-platzwunde","die Platzwunde"],"en":["en:m4:laceration","laceration"],"ru":["ru-w4-platzwunde","рв+аная р+ана"]},
  {"de":["b2-m3-flugverbindung","die Flugverbindung"],"ru":["ru-w4-flugverbindung","авиасообщ+ение"]},
  {"de":["b2-m3-reibungslos","reibungslos"],"ru":["ru-w4-reibungslos","без зам+инок"]},
  {"de":["b2-m3-prognose","die Prognose"],"en":["en:it3:forecast","forecast"],"ru":["ru-pro4-prognoz","прогн+оз"]},
  {"de":["pro-b6-schichtplan","der Schichtplan"],"en":["en:m4:shift-rota","shift rota"],"ru":["ru-w4-grafik-smen","гр+афик смен"]},
  {"en":["en:m4:marital-status","marital status"],"ru":["ru-w4-semeynoe-polozhenie","сем+ейное полож+ение"]},
  {"de":["b2-recht-bearbeitungszeit","die Bearbeitungszeit"],"en":["en:m4:processing-time","processing time"],"ru":["ru-w4-srok-rassmotreniya","срок рассмотр+ения"]},
  {"de":["b2-psyche-gelassenheit","die Gelassenheit"],"en":["en:m4:composure","composure"]},
  {"de":["b2-psyche-anspannung","die Anspannung"],"en":["en:m4:tension","tension"]},
  {"de":["b2-medien-schlagzeile","die Schlagzeile"],"en":["en:m4:headline","headline"],"ru":["ru-w-zagolovok","загол+овок"]},
  {"de":["b2-medien-berichterstattung","die Berichterstattung"],"en":["en:m4:news-coverage","news coverage"],"ru":["ru-w4-osveshchenie","освещ+ение"]},
  {"de":["b2-wirtschaft-kaufkraft","die Kaufkraft"],"en":["en:m4:purchasing-power","purchasing power"]},
  {"de":["b2-gesellschaft-wahlbeteiligung","die Wahlbeteiligung"],"en":["en:m4:voter-turnout","voter turnout"],"ru":["ru-w4-yavka","+явка"]},
  {"de":["b2-gesellschaft-mitspracherecht","das Mitspracherecht"],"en":["en:m4:have-a-say","have a say"],"ru":["ru-w4-pravo-golosa","пр+аво г+олоса"]},
  {"de":["b2-gesellschaft-chancengleichheit","die Chancengleichheit"],"en":["en:m4:equal-opportunity","equal opportunity"],"ru":["ru-w4-ravenstvo-vozmozhnostey","р+авенство возм+ожностей"]},
  {"de":["b2-bildung-zulassungsvoraussetzung","die Zulassungsvoraussetzung"],"en":["en:m4:entry-requirement","entry requirement"]},
  {"en":["en:m4:self-motivated","self-motivated"],"ru":["ru-w4-eigeninitiativ","инициат+ивный"]},
  {"en":["en:m4:care-worker","care worker"],"ru":["ru-w4-sidelka","сид+елка"]},
  {"de":["b1-health-patient","der Patient"],"ru":["ru-w4-patsient","паци+ент"]},
  {"de":["b2-medien-reichweite","die Reichweite"],"ru":["ru-w4-okhvat","охв+ат"]},
  {"de":["b1-m2-buergerinitiative","die Bürgerinitiative"],"ru":["ru-w4-initsiativnaya-gruppa","инициат+ивная гр+уппа"]},
  {"de":["b2-gesellschaft-interessenkonflikt","der Interessenkonflikt"],"en":["en:pro5:conflict-of-interest","conflict of interest"],"ru":["ru-w4-konflikt-interesov","конфл+икт интер+есов"]},
  {"de":["pro-b6-instandhaltung","die Instandhaltung"],"ru":["ru-w4-soderzhanie","содерж+ание"]},
  {"en":["en:respect:n:noun","respect"],"ru":["ru-w4-uvazhenie","уваж+ение"]},
  {"de":["b2-ges-unvertraeglichkeit","die Unverträglichkeit"],"ru":["ru-w4-neperenosimost","неперенос+имость"]},
  {"en":["en:m4:rebuttal","rebuttal"],"ru":["ru-w4-oproverzhenie","опроверж+ение"]},
  {"de":["b2-m3-ausblick","der Ausblick"],"en":["en:vf:n:outlook","outlook"]}
]);

/* RECGZ content expansion 2026-11-26 — content only.
 * Editorial learning targets; original examples; permanent IDs. */
GT.link([
  {
    "ru": [
      "ru-content26-leisure-uvlechenie",
      "увлеч+ение"
    ],
    "en": [
      "en:more2:hobby",
      "hobby"
    ],
    "de": [
      "b1-leisure-hobby",
      "das Hobby"
    ]
  },
  {
    "ru": [
      "ru-content26-leisure-dosug",
      "дос+уг"
    ],
    "de": [
      "b1-leisure-freizeit",
      "die Freizeit"
    ]
  },
  {
    "ru": [
      "ru-content26-leisure-koncert",
      "конц+ерт"
    ],
    "de": [
      "b1-leisure-konzert",
      "das Konzert"
    ]
  },
  {
    "ru": [
      "ru-r-stav-vystavka",
      "вы́ставка"
    ],
    "en": [
      "en:exhibition:n:main",
      "exhibition"
    ],
    "de": [
      "b1-leisure-ausstellung",
      "die Ausstellung"
    ]
  },
  {
    "ru": [
      "ru-content26-leisure-zritel",
      "зр+итель"
    ],
    "de": [
      "b1-leisure-zuschauer",
      "der Zuschauer"
    ]
  },
  {
    "ru": [
      "ru-content26-leisure-roman",
      "ром+ан"
    ],
    "de": [
      "b2-kultur-roman",
      "der Roman"
    ]
  },
  {
    "ru": [
      "ru-content26-leisure-orchestra",
      "орк+естр"
    ],
    "en": [
      "en:m4:orchestra",
      "orchestra"
    ],
    "de": [
      "b1-m3-orchester",
      "das Orchester"
    ]
  },
  {
    "ru": [
      "ru-content26-leisure-poem",
      "стихотвор+ение"
    ],
    "en": [
      "en:m4:poem",
      "poem"
    ],
    "de": [
      "b1-m3-gedicht",
      "das Gedicht"
    ]
  },
  {
    "ru": [
      "ru-content26-society-uchastie",
      "уч+астие"
    ],
    "en": [
      "en:participation:n:main",
      "participation"
    ],
    "de": [
      "r-nehmen-teilnahme",
      "die Teilnahme"
    ]
  },
  {
    "ru": [
      "ru-content26-society-obrazovanie",
      "образов+ание"
    ],
    "en": [
      "en:education:n:main",
      "education"
    ]
  },
  {
    "ru": [
      "ru-content26-society-ekzamen",
      "экз+амен"
    ],
    "de": [
      "b1-society-pruefung",
      "die Prüfung"
    ]
  },
  {
    "ru": [
      "ru-content26-edu-stipendiya",
      "стип+ендия"
    ],
    "de": [
      "b2-bildung-stipendium",
      "das Stipendium"
    ]
  },
  {
    "ru": [
      "ru-content26-edu-uchebny-plan",
      "уч+ебный план"
    ],
    "en": [
      "en:curriculum:n:main",
      "curriculum"
    ]
  },
  {
    "ru": [
      "ru-content26-edu-kvalifikaciya",
      "квалифик+ация"
    ],
    "en": [
      "en:qualification:n:main",
      "qualification"
    ]
  },
  {
    "ru": [
      "ru-content26-edu-samoobrazovanie",
      "самообразов+ание"
    ],
    "de": [
      "b2-bildung-selbststudium",
      "das Selbststudium"
    ]
  },
  {
    "ru": [
      "ru-pro2-obratnaya-svyaz",
      "обра́тная связь"
    ],
    "en": [
      "en:feedback:n:main",
      "feedback"
    ],
    "de": [
      "it-comm-rueckmeldung",
      "die Rückmeldung"
    ]
  },
  {
    "ru": [
      "ru-content26-edu-poseshchaemost",
      "посещ+аемость"
    ],
    "en": [
      "en:attendance:n:main",
      "attendance"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-inflyaciya",
      "инфл+яция"
    ],
    "en": [
      "en:inflation:n:main",
      "inflation"
    ],
    "de": [
      "b2-wirtschaft-inflation",
      "die Inflation"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-pokupatelnaya",
      "покуп+ательная спос+обность"
    ],
    "en": [
      "en:m4:purchasing-power",
      "purchasing power"
    ],
    "de": [
      "b2-wirtschaft-kaufkraft",
      "die Kaufkraft"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-spros",
      "спрос"
    ],
    "en": [
      "en:demand:n:market",
      "demand"
    ],
    "de": [
      "b2-wirtschaft-nachfrage",
      "die Nachfrage"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-konkurenciya",
      "конкур+енция"
    ],
    "en": [
      "en:more2:competition",
      "competition"
    ],
    "de": [
      "b2-wirtschaft-wettbewerb",
      "der Wettbewerb"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-potrebitel",
      "потреб+итель"
    ],
    "en": [
      "en:consumer:n:main",
      "consumer"
    ],
    "de": [
      "b2-wirtschaft-verbraucher",
      "der Verbraucher"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-sberezheniya",
      "сбереж+ения"
    ],
    "en": [
      "en:more2:savings",
      "savings"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-rassrochka",
      "расср+очка"
    ],
    "de": [
      "b2-wirtschaft-ratenzahlung",
      "die Ratenzahlung"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-pribyl",
      "пр+ибыль"
    ],
    "en": [
      "en:m3:profit",
      "profit"
    ],
    "de": [
      "b2-m2-gewinn",
      "der Gewinn"
    ]
  },
  {
    "ru": [
      "ru-content26-econ-byudzhet",
      "бюдж+ет"
    ],
    "en": [
      "en:budget:n:main",
      "budget"
    ]
  },
  {
    "ru": [
      "ru-content26-sci-issledovanie",
      "иссл+едование"
    ],
    "de": [
      "b2-wiss-forschung",
      "die Forschung"
    ]
  },
  {
    "ru": [
      "ru-content26-sci-eksperiment",
      "эксперим+ент"
    ],
    "de": [
      "b2-wiss-experiment",
      "das Experiment"
    ]
  },
  {
    "ru": [
      "ru-content26-sci-nablyudenie",
      "наблюд+ение"
    ],
    "en": [
      "en:observation:n:main",
      "observation"
    ]
  },
  {
    "ru": [
      "ru-content26-sci-dokazatelstvo",
      "доказ+ательство"
    ],
    "en": [
      "en:evidence:n:main",
      "evidence"
    ]
  },
  {
    "ru": [
      "ru-content26-sci-prichina",
      "прич+ина"
    ],
    "de": [
      "it-sec-ursache",
      "die Ursache"
    ]
  },
  {
    "ru": [
      "ru-content26-sci-izmerenie",
      "измер+ение"
    ],
    "de": [
      "b2-m3-messung",
      "die Messung"
    ]
  },
  {
    "ru": [
      "ru-content26-psy-napryazhenie",
      "напряж+ение"
    ],
    "en": [
      "en:m4:tension",
      "tension"
    ],
    "de": [
      "b2-psyche-anspannung",
      "die Anspannung"
    ]
  },
  {
    "ru": [
      "ru-content26-psy-vosstanovlenie",
      "восстановл+ение"
    ],
    "de": [
      "b2-psyche-erholung",
      "die Erholung"
    ]
  },
  {
    "ru": [
      "ru-content26-psy-ustoichivost",
      "уст+ойчивость"
    ],
    "en": [
      "en:m3:resilience",
      "resilience"
    ]
  },
  {
    "ru": [
      "ru-content26-psy-razocharovanie",
      "разочаров+ание"
    ],
    "de": [
      "b2-m2-enttaeuschung",
      "die Enttäuschung"
    ]
  },
  {
    "ru": [
      "ru-content26-culture-recenziya",
      "рец+ензия"
    ],
    "de": [
      "b2-kultur-rezension",
      "die Rezension"
    ]
  },
  {
    "ru": [
      "ru-content26-culture-postanovka",
      "постан+овка"
    ],
    "de": [
      "b2-kultur-inszenierung",
      "die Inszenierung"
    ]
  },
  {
    "ru": [
      "ru-content26-culture-mnogoobrazie",
      "многообр+азие"
    ],
    "de": [
      "b2-gesellschaft-vielfalt",
      "die Vielfalt"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-predposylka",
      "предпос+ылка"
    ],
    "en": [
      "en:content26:c1-premise",
      "premise"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-dopushchenie",
      "допущ+ение"
    ],
    "en": [
      "en:content26:c1-assumption",
      "assumption"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-obosnovanie",
      "обоснов+ание"
    ],
    "en": [
      "en:content26:c1-justification",
      "justification"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-dvusmyslennost",
      "двусм+ысленность"
    ],
    "en": [
      "en:content26:c1-ambiguity",
      "ambiguity"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-protivorechie",
      "противор+ечие"
    ],
    "en": [
      "en:content26:c1-contradiction",
      "contradiction"
    ],
    "de": [
      "r-sprechen-widerspruch",
      "der Widerspruch"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-soglasovannost",
      "соглас+ованность"
    ],
    "en": [
      "en:content26:c1-consistency",
      "consistency"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-ogovorka",
      "огов+орка"
    ],
    "en": [
      "en:content26:c1-caveat",
      "caveat"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-oblast-primeneniya",
      "+область примен+ения"
    ],
    "en": [
      "en:content26:c1-scope",
      "scope of application"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-nyuans",
      "ню+анс"
    ],
    "en": [
      "en:content26:c1-nuance",
      "nuance"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-obobshchenie",
      "обобщ+ение"
    ],
    "en": [
      "en:content26:c1-generalisation",
      "generalisation"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-obosnovanny",
      "обосн+ованный"
    ],
    "en": [
      "en:content26:c1-justified",
      "justified"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-posledovatelny",
      "посл+едовательный"
    ],
    "en": [
      "en:content26:c1-coherent",
      "coherent"
    ]
  },
  {
    "ru": [
      "ru-pro4-ubeditelny",
      "убеди́тельный"
    ],
    "en": [
      "en:content26:c1-convincing",
      "convincing"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-proizvolny",
      "произв+ольный"
    ],
    "en": [
      "en:content26:c1-arbitrary",
      "arbitrary"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-kosvenny",
      "к+освенный"
    ],
    "en": [
      "en:content26:c1-indirect",
      "indirect"
    ]
  },
  {
    "ru": [
      "ru-content26-c1-sootnoshenie",
      "соотнош+ение"
    ],
    "en": [
      "en:content26:c1-ratio",
      "ratio"
    ]
  },
  {
    "ru": [
      "ru-content26-office-razreshenie",
      "разреш+ение"
    ],
    "en": [
      "en:permit:n:main",
      "permit"
    ]
  },
  {
    "ru": [
      "ru-content26-office-vedomstvo",
      "в+едомство"
    ],
    "de": [
      "b1-authorities-behoerde",
      "die Behörde"
    ]
  },
  {
    "ru": [
      "ru-content26-office-zayavitel",
      "заяв+итель"
    ],
    "en": [
      "en:applicant:n:main",
      "applicant"
    ],
    "de": [
      "pro-b5-antragsteller",
      "der Antragsteller"
    ]
  },
  {
    "ru": [
      "ru-content26-office-reshenie",
      "администрат+ивное реш+ение"
    ],
    "en": [
      "en:pro5:administrative-decision",
      "administrative decision"
    ],
    "de": [
      "pro-b5-verwaltungsakt",
      "der Verwaltungsakt"
    ]
  },
  {
    "ru": [
      "ru-content26-office-obzhalovanie",
      "обж+алование"
    ],
    "en": [
      "en:pro5:administrative-appeal",
      "administrative appeal"
    ],
    "de": [
      "r-sprechen-widerspruch",
      "der Widerspruch"
    ]
  },
  {
    "ru": [
      "ru-w-registraciya",
      "регистра́ция"
    ],
    "en": [
      "en:more:registration",
      "registration"
    ],
    "de": [
      "b1-auth-anmeldung",
      "die Anmeldung"
    ]
  },
  {
    "ru": [
      "ru-content26-tax-deklaraciya",
      "нал+оговая деклар+ация"
    ],
    "en": [
      "en:m3:tax-return",
      "tax return"
    ],
    "de": [
      "b1-auth-steuererklaerung",
      "die Steuererklärung"
    ]
  },
  {
    "ru": [
      "ru-content26-tax-vznos",
      "страхов+ой взнос"
    ],
    "en": [
      "en:pro5:social-security-contribution",
      "social security contribution"
    ]
  },
  {
    "ru": [
      "ru-w-nalog",
      "нало́г"
    ],
    "en": [
      "en:more2:tax",
      "tax"
    ],
    "de": [
      "b1-society-steuer",
      "die Steuer"
    ]
  },
  {
    "ru": [
      "ru-content26-docs-uvedomlenie",
      "уведомл+ение о вруч+ении"
    ],
    "en": [
      "en:pro5:acknowledgement-of-receipt",
      "acknowledgement of receipt"
    ]
  },
  {
    "ru": [
      "ru-content26-docs-hranenie",
      "срок хран+ения"
    ],
    "en": [
      "en:pro5:retention-period",
      "retention period"
    ]
  },
  {
    "ru": [
      "ru-content26-docs-nomer",
      "регистраци+онный н+омер"
    ],
    "en": [
      "en:pro5:reference-number",
      "reference number"
    ],
    "de": [
      "pro-b5-aktenzeichen",
      "das Aktenzeichen"
    ]
  },
  {
    "ru": [
      "ru-w3-doverennost",
      "дове́ренность"
    ],
    "en": [
      "en:pro5:power-of-attorney",
      "power of attorney"
    ],
    "de": [
      "b2-recht-vollmacht",
      "die Vollmacht"
    ]
  },
  {
    "ru": [
      "ru-content26-contract-uslovie",
      "усл+овие догов+ора"
    ],
    "de": [
      "pro-b5-vertragsklausel",
      "die Vertragsklausel"
    ]
  },
  {
    "ru": [
      "ru-content26-contract-narushenie",
      "наруш+ение догов+ора"
    ],
    "en": [
      "en:pro5:breach-of-contract",
      "breach of contract"
    ]
  },
  {
    "ru": [
      "ru-content26-contract-otvetstvennost",
      "отв+етственность"
    ],
    "en": [
      "en:it3:liability",
      "liability"
    ]
  },
  {
    "ru": [
      "ru-content26-contract-neustoyka",
      "неуст+ойка"
    ],
    "de": [
      "pro-b5-vertragsstrafe",
      "die Vertragsstrafe"
    ]
  },
  {
    "ru": [
      "ru-content26-contract-ushcherb",
      "возмещ+ение ущ+ерба"
    ],
    "de": [
      "b2-m2-schadensersatz",
      "der Schadensersatz"
    ]
  },
  {
    "ru": [
      "ru-r-govor-dogovor",
      "догово́р"
    ],
    "en": [
      "en:contract:n:main",
      "contract"
    ],
    "de": [
      "b1-work-vertrag",
      "der Vertrag"
    ]
  },
  {
    "ru": [
      "ru-content26-ip-copyright",
      "+авторское пр+аво"
    ],
    "de": [
      "pro-b5-urheberrecht",
      "das Urheberrecht"
    ]
  },
  {
    "ru": [
      "ru-content26-ip-trademark",
      "тов+арный знак"
    ],
    "en": [
      "en:pro5:trademark",
      "trademark"
    ]
  },
  {
    "ru": [
      "ru-content26-ip-royalty",
      "лицензи+онный сбор"
    ],
    "de": [
      "pro-b5-lizenzgebuehr",
      "die Lizenzgebühr"
    ]
  },
  {
    "ru": [
      "ru-content26-ip-secret",
      "комм+ерческая т+айна"
    ],
    "en": [
      "en:pro5:trade-secret",
      "trade secret"
    ],
    "de": [
      "pro-b5-geschaeftsgeheimnis",
      "das Geschäftsgeheimnis"
    ]
  },
  {
    "ru": [
      "ru-content26-ip-plagiarism",
      "плаги+ат"
    ],
    "en": [
      "en:pro5:plagiarism",
      "plagiarism"
    ],
    "de": [
      "pro-b5-plagiat",
      "das Plagiat"
    ]
  },
  {
    "ru": [
      "ru-content26-ip-domain",
      "общ+ественное досто+яние"
    ],
    "en": [
      "en:pro5:public-domain",
      "public domain"
    ],
    "de": [
      "pro-b5-gemeinfreiheit",
      "die Gemeinfreiheit"
    ]
  },
  {
    "ru": [
      "ru-content26-ip-usage",
      "пр+аво исп+ользования"
    ],
    "en": [
      "en:it4:usage-rights",
      "usage rights"
    ],
    "de": [
      "pro-m4-nutzungsrecht",
      "das Nutzungsrecht"
    ]
  },
  {
    "ru": [
      "ru-content26-crime-obvinenie",
      "обвин+ительное заключ+ение"
    ],
    "en": [
      "en:pro5:indictment",
      "indictment"
    ],
    "de": [
      "pro-b5-anklageschrift",
      "die Anklageschrift"
    ]
  },
  {
    "ru": [
      "ru-content26-crime-prokuratura",
      "прокурат+ура"
    ],
    "en": [
      "en:pro5:prosecution",
      "prosecution"
    ],
    "de": [
      "pro-b5-staatsanwaltschaft",
      "die Staatsanwaltschaft"
    ]
  },
  {
    "ru": [
      "ru-content26-crime-presumption",
      "през+умпция невин+овности"
    ],
    "en": [
      "en:pro5:presumption-of-innocence",
      "presumption of innocence"
    ],
    "de": [
      "pro-b5-unschuldsvermutung",
      "die Unschuldsvermutung"
    ]
  },
  {
    "ru": [
      "ru-content26-crime-acquittal",
      "оправд+ательный пригов+ор"
    ],
    "en": [
      "en:pro5:acquittal",
      "acquittal"
    ],
    "de": [
      "pro-b5-freispruch",
      "der Freispruch"
    ]
  },
  {
    "ru": [
      "ru-content26-crime-appeal",
      "апелл+яция"
    ],
    "de": [
      "pro-b5-berufung",
      "die Berufung"
    ]
  },
  {
    "ru": [
      "ru-content26-labour-collective",
      "коллект+ивный догов+ор"
    ],
    "en": [
      "en:it4:collective-agreement",
      "collective agreement"
    ]
  },
  {
    "ru": [
      "ru-content26-labour-notice",
      "срок уведомл+ения об увольн+ении"
    ],
    "en": [
      "en:notice-period:n:main",
      "notice period"
    ],
    "de": [
      "b2-beruf-kuendigungsfrist",
      "die Kündigungsfrist"
    ]
  },
  {
    "ru": [
      "ru-content26-labour-termination",
      "соглаш+ение о расторж+ении"
    ],
    "en": [
      "en:pro5:mutual-termination-agreement",
      "mutual termination agreement"
    ],
    "de": [
      "pro-b5-aufhebungsvertrag",
      "der Aufhebungsvertrag"
    ]
  },
  {
    "ru": [
      "ru-content26-labour-parental",
      "+отпуск по ух+оду за ребёнком"
    ],
    "de": [
      "pro-b5-elternzeit",
      "die Elternzeit"
    ]
  },
  {
    "ru": [
      "ru-pro3-ispytatelny",
      "испыта́тельный срок"
    ],
    "de": [
      "b2-beruf-probezeit",
      "die Probezeit"
    ]
  },
  {
    "ru": [
      "ru-content26-corp-ustav",
      "уст+ав"
    ],
    "en": [
      "en:pro5:articles-of-association",
      "articles of association"
    ],
    "de": [
      "pro-b5-satzung",
      "die Satzung"
    ]
  },
  {
    "ru": [
      "ru-content26-corp-diligence",
      "к+омплексная пров+ерка"
    ],
    "en": [
      "en:pro5:due-diligence",
      "due diligence"
    ]
  },
  {
    "ru": [
      "ru-content26-corp-compliance",
      "соблюд+ение тр+ебований"
    ],
    "en": [
      "en:it3:compliance",
      "compliance"
    ]
  },
  {
    "ru": [
      "ru-content26-corp-privacy",
      "защ+ита персон+альных д+анных"
    ],
    "de": [
      "it-sec-datenschutz",
      "der Datenschutz"
    ]
  },
  {
    "ru": [
      "ru-content26-corp-insolvency",
      "неплатёжеспос+обность"
    ],
    "en": [
      "en:pro5:insolvency",
      "insolvency"
    ]
  },
  {
    "ru": [
      "ru-content26-corp-governance",
      "корпорат+ивное управл+ение"
    ],
    "en": [
      "en:pro5:corporate-governance",
      "corporate governance"
    ]
  },
  {
    "ru": [
      "ru-content26-hotel-occupancy",
      "загр+узка гост+иницы"
    ],
    "en": [
      "en:pro6:occupancy-rate",
      "occupancy rate"
    ],
    "de": [
      "pro-b6-belegungsquote",
      "die Belegungsquote"
    ]
  },
  {
    "ru": [
      "ru-content26-hotel-checkout",
      "п+оздний в+ыезд"
    ],
    "en": [
      "en:pro6:late-checkout",
      "late checkout"
    ],
    "de": [
      "pro-b6-spaetabreise",
      "die Spätabreise"
    ]
  },
  {
    "ru": [
      "ru-content26-hotel-housekeeping",
      "уб+орка н+омера"
    ],
    "en": [
      "en:pro6:housekeeping",
      "housekeeping"
    ],
    "de": [
      "pro-b6-zimmerreinigung",
      "die Zimmerreinigung"
    ]
  },
  {
    "ru": [
      "ru-content26-hotel-noshow",
      "неза+езд"
    ],
    "en": [
      "en:pro6:no-show",
      "no-show"
    ]
  },
  {
    "ru": [
      "ru-content26-hotel-deposit",
      "зал+ог"
    ],
    "en": [
      "en:deposit:n:rent",
      "deposit"
    ],
    "de": [
      "b2-wohnen-kaution",
      "die Kaution"
    ]
  },
  {
    "ru": [
      "ru-content26-gastro-hygiene",
      "пищев+ая гиги+ена"
    ],
    "en": [
      "en:pro6:food-hygiene",
      "food hygiene"
    ],
    "de": [
      "pro-b6-lebensmittelhygiene",
      "die Lebensmittelhygiene"
    ]
  },
  {
    "ru": [
      "ru-content26-gastro-allergens",
      "маркир+овка аллерг+енов"
    ],
    "de": [
      "pro-b6-allergenkennzeichnung",
      "die Allergenkennzeichnung"
    ]
  },
  {
    "ru": [
      "ru-content26-gastro-table",
      "брон+ирование ст+олика"
    ],
    "de": [
      "pro-b6-tischreservierung",
      "die Tischreservierung"
    ]
  },
  {
    "ru": [
      "ru-content26-gastro-dish",
      "бл+юдо дня"
    ],
    "de": [
      "pro-b6-tagesgericht",
      "das Tagesgericht"
    ]
  },
  {
    "ru": [
      "ru-content26-gastro-service",
      "с+ервисный сбор"
    ],
    "en": [
      "en:pro6:service-charge",
      "service charge"
    ]
  },
  {
    "ru": [
      "ru-content26-gastro-perishable",
      "скороп+ортящийся"
    ],
    "en": [
      "en:pro6:perishable",
      "perishable"
    ]
  },
  {
    "ru": [
      "ru-content26-retail-stocktake",
      "инвентариз+ация"
    ],
    "en": [
      "en:pro6:stocktake",
      "stocktake"
    ],
    "de": [
      "pro-b6-inventur",
      "die Inventur"
    ]
  },
  {
    "ru": [
      "ru-content26-retail-warranty",
      "гарант+ийная прет+ензия"
    ],
    "en": [
      "en:pro6:warranty-claim",
      "warranty claim"
    ]
  },
  {
    "ru": [
      "ru-content26-retail-exchange",
      "обм+ен тов+ара"
    ],
    "de": [
      "b1-m2-umtausch",
      "der Umtausch"
    ]
  },
  {
    "ru": [
      "ru-w-kassa",
      "ка́сса"
    ],
    "de": [
      "b1-food-kasse",
      "die Kasse"
    ]
  },
  {
    "ru": [
      "ru-content26-account-balance",
      "бухг+алтерский бал+анс"
    ],
    "en": [
      "en:pro6:balance-sheet",
      "balance sheet"
    ],
    "de": [
      "pro-b6-bilanz",
      "die Bilanz"
    ]
  },
  {
    "ru": [
      "ru-content26-account-receivable",
      "дебит+орская зад+олженность"
    ],
    "en": [
      "en:pro6:accounts-receivable",
      "accounts receivable"
    ]
  },
  {
    "ru": [
      "ru-content26-account-payable",
      "кредит+орская зад+олженность"
    ],
    "en": [
      "en:pro6:accounts-payable",
      "accounts payable"
    ]
  },
  {
    "ru": [
      "ru-content26-account-depreciation",
      "амортиз+ация"
    ],
    "en": [
      "en:pro6:depreciation",
      "depreciation"
    ],
    "de": [
      "pro-b6-abschreibung",
      "die Abschreibung"
    ]
  },
  {
    "ru": [
      "ru-content26-account-liquidity",
      "ликв+идность"
    ],
    "en": [
      "en:pro6:liquidity",
      "liquidity"
    ],
    "de": [
      "pro-b6-liquiditaet",
      "die Liquidität"
    ]
  },
  {
    "ru": [
      "ru-content26-account-cashflow",
      "д+енежный пот+ок"
    ],
    "en": [
      "en:it4:cash-flow",
      "cash flow"
    ]
  },
  {
    "ru": [
      "ru-content26-account-audit",
      "бухг+алтерский ауд+ит"
    ],
    "de": [
      "pro-b6-buchpruefung",
      "die Buchprüfung"
    ]
  },
  {
    "ru": [
      "ru-pro5-prosrochka",
      "просро́чка"
    ],
    "de": [
      "pro-b6-zahlungsverzug",
      "der Zahlungsverzug"
    ]
  },
  {
    "ru": [
      "ru-content26-market-funnel",
      "вор+онка прод+аж"
    ],
    "en": [
      "en:pro6:sales-funnel",
      "sales funnel"
    ]
  },
  {
    "ru": [
      "ru-content26-market-release",
      "пресс-рел+из"
    ],
    "en": [
      "en:pro6:press-release",
      "press release"
    ],
    "de": [
      "pro-b6-pressemitteilung",
      "die Pressemitteilung"
    ]
  },
  {
    "ru": [
      "ru-content26-market-positioning",
      "позицион+ирование бр+енда"
    ],
    "en": [
      "en:pro6:brand-positioning",
      "brand positioning"
    ]
  },
  {
    "ru": [
      "ru-content26-market-share",
      "д+оля р+ынка"
    ],
    "en": [
      "en:pro6:market-share",
      "market share"
    ]
  },
  {
    "ru": [
      "ru-content26-market-campaign",
      "рекл+амная камп+ания"
    ],
    "de": [
      "pro-b6-werbekampagne",
      "die Werbekampagne"
    ]
  },
  {
    "ru": [
      "ru-content26-hr-screening",
      "отб+ор кандид+атов"
    ],
    "en": [
      "en:pro6:candidate-screening",
      "candidate screening"
    ],
    "de": [
      "pro-b6-bewerberauswahl",
      "die Bewerberauswahl"
    ]
  },
  {
    "ru": [
      "ru-content26-hr-appraisal",
      "оц+енка результ+атов раб+оты"
    ],
    "de": [
      "pro-b6-leistungsbeurteilung",
      "die Leistungsbeurteilung"
    ]
  },
  {
    "ru": [
      "ru-content26-hr-file",
      "л+ичное д+ело"
    ],
    "de": [
      "pro-b6-personalakte",
      "die Personalakte"
    ]
  },
  {
    "ru": [
      "ru-content26-hr-package",
      "компенсаци+онный пак+ет"
    ],
    "en": [
      "en:pro6:compensation-package",
      "compensation package"
    ]
  },
  {
    "ru": [
      "ru-pro3-tekuchest",
      "теку́честь ка́дров"
    ],
    "en": [
      "en:it3:staff-turnover",
      "staff turnover"
    ],
    "de": [
      "pro-m3-fluktuation",
      "die Fluktuation"
    ]
  },
  {
    "ru": [
      "ru-w-trudoustroystvo",
      "трудоустро́йство"
    ],
    "en": [
      "en:employment:n:main",
      "employment"
    ],
    "de": [
      "b1-m3-beschaeftigung",
      "die Beschäftigung"
    ]
  },
  {
    "ru": [
      "ru-content26-med-history",
      "ан+амнез"
    ],
    "en": [
      "en:pro6:patient-history",
      "patient history"
    ],
    "de": [
      "pro-b6-anamnese",
      "die Anamnese"
    ]
  },
  {
    "ru": [
      "ru-content26-med-consent",
      "информ+ированное согл+асие"
    ],
    "en": [
      "en:pro6:informed-consent",
      "informed consent"
    ]
  },
  {
    "ru": [
      "ru-content26-med-contraindication",
      "противопоказ+ание"
    ],
    "en": [
      "en:pro6:contraindication",
      "contraindication"
    ]
  },
  {
    "ru": [
      "ru-content26-med-dosage",
      "дозир+овка"
    ],
    "en": [
      "en:pro6:dosage",
      "dosage"
    ],
    "de": [
      "pro-b6-dosierung",
      "die Dosierung"
    ]
  },
  {
    "ru": [
      "ru-content26-med-summary",
      "выписн+ой эпикр+из"
    ],
    "en": [
      "en:pro6:discharge-summary",
      "discharge summary"
    ],
    "de": [
      "pro-b6-entlassungsbericht",
      "der Entlassungsbericht"
    ]
  },
  {
    "ru": [
      "ru-w3-lechenie",
      "лече́ние"
    ],
    "en": [
      "en:treatment:n:main",
      "treatment"
    ]
  },
  {
    "ru": [
      "ru-content26-log-supply",
      "цеп+очка пост+авок"
    ],
    "en": [
      "en:it4:supply-chain",
      "supply chain"
    ],
    "de": [
      "it-sec-lieferkette",
      "die Lieferkette"
    ]
  },
  {
    "ru": [
      "ru-content26-log-customs",
      "там+оженное оформл+ение"
    ],
    "en": [
      "en:pro6:customs-clearance",
      "customs clearance"
    ],
    "de": [
      "pro-b6-zollabfertigung",
      "die Zollabfertigung"
    ]
  },
  {
    "ru": [
      "ru-content26-log-consignment",
      "тр+анспортная накладн+ая"
    ],
    "de": [
      "pro-b6-frachtbrief",
      "der Frachtbrief"
    ]
  },
  {
    "ru": [
      "ru-content26-log-picking",
      "комплект+ация зак+аза"
    ],
    "en": [
      "en:pro6:order-picking",
      "order picking"
    ],
    "de": [
      "pro-b6-kommissionierung",
      "die Kommissionierung"
    ]
  },
  {
    "ru": [
      "ru-content26-log-cold",
      "холодов+ая цепь"
    ],
    "en": [
      "en:pro6:cold-chain",
      "cold chain"
    ]
  },
  {
    "ru": [
      "ru-content26-log-tracking",
      "отсл+еживание отправл+ения"
    ],
    "de": [
      "pro-b6-sendungsverfolgung",
      "die Sendungsverfolgung"
    ]
  },
  {
    "ru": [
      "ru-content26-trade-blueprint",
      "чертёж"
    ],
    "en": [
      "en:pro6:blueprint",
      "blueprint"
    ]
  },
  {
    "ru": [
      "ru-content26-trade-commissioning",
      "ввод в эксплуат+ацию"
    ],
    "en": [
      "en:pro6:commissioning",
      "commissioning"
    ]
  },
  {
    "ru": [
      "ru-content26-trade-safety",
      "охр+ана труд+а"
    ],
    "de": [
      "pro-b6-arbeitssicherheit",
      "die Arbeitssicherheit"
    ]
  },
  {
    "ru": [
      "ru-content26-trade-ppe",
      "ср+едства индивиду+альной защ+иты"
    ],
    "de": [
      "pro-b6-schutzausruestung",
      "die Schutzausrüstung"
    ]
  },
  {
    "ru": [
      "ru-content26-trade-maintenance",
      "техн+ическое обсл+уживание"
    ],
    "en": [
      "en:maintenance:n:main",
      "maintenance"
    ],
    "de": [
      "pro-b6-instandhaltung",
      "die Instandhaltung"
    ]
  },
  {
    "ru": [
      "ru-content26-trade-defects",
      "устран+ение деф+ектов"
    ],
    "de": [
      "pro-b6-maengelbeseitigung",
      "die Mängelbeseitigung"
    ]
  },
  {
    "ru": [
      "ru-pro5-akt-priyomki",
      "акт приёмки"
    ],
    "de": [
      "pro-b6-abnahmeprotokoll",
      "das Abnahmeprotokoll"
    ]
  },
  {
    "ru": [
      "ru-content26-root-pridumyvat",
      "прид+умывать"
    ],
    "en": [
      "en:come-up-with:phr:main",
      "come up with"
    ]
  },
  {
    "ru": [
      "ru-content26-root-zamenyat",
      "замен+ять"
    ],
    "de": [
      "r-setzen-ersetzen",
      "ersetzen"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-judge",
      "Наск+олько я мог+у суд+ить, [X]."
    ],
    "en": [
      "en:content26:ch-judge",
      "As far as I can judge, [X]."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-rule-out",
      "Я бы не стал(а) исключ+ать [X]."
    ],
    "en": [
      "en:content26:ch-rule-out",
      "I wouldn’t rule out [X]."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-hard-to-argue",
      "С +этим тр+удно посп+орить."
    ],
    "en": [
      "en:content26:ch-hard-to-argue",
      "It’s hard to argue with that."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-aim-method",
      "Я согл+асен (согл+асна) с ц+елью, но не с м+етодом."
    ],
    "en": [
      "en:content26:ch-aim-method",
      "I agree with the aim, but not the method."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-talking-about",
      "Речь идёт о [X] или о [Y]?"
    ],
    "en": [
      "en:content26:ch-talking-about",
      "Are we talking about [X] or [Y]?"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-include",
      "Что +именно вы отн+осите к [X]?"
    ],
    "en": [
      "en:content26:ch-include",
      "What exactly do you include in [X]?"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-resolution",
      "Прош+у сообщ+ить, как вы план+ируете реш+ить +эту пробл+ему."
    ],
    "en": [
      "en:content26:ch-resolution",
      "Please explain how you intend to resolve this."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-deadline-passed",
      "К сожал+ению, соглас+ованный срок уж+е истёк."
    ],
    "en": [
      "en:content26:ch-deadline-passed",
      "Unfortunately, the agreed deadline has passed."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-even-though",
      "Не получ+ается [X], хот+я [Y]."
    ],
    "en": [
      "en:content26:ch-even-though",
      "I can’t [X], even though [Y]."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-only-affects",
      "Пробл+ема затр+агивает т+олько [X]."
    ],
    "en": [
      "en:content26:ch-only-affects",
      "The issue only affects [X]."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-earlier",
      "М+ожно ли сдв+инуть встр+ечу на час р+аньше?"
    ],
    "en": [
      "en:content26:ch-earlier",
      "Could we bring the meeting forward by an hour?"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-local-time",
      "Подтверд+ите, пож+алуйста, м+естное вр+емя встр+ечи."
    ],
    "en": [
      "en:content26:ch-local-time",
      "Please confirm the local time of the meeting."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-prefer-email",
      "Мне уд+обнее, +если вы нап+ишете по электр+онной п+очте."
    ],
    "en": [
      "en:content26:ch-prefer-email",
      "I’d prefer it if you emailed me."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-stay-line",
      "Остав+айтесь, пож+алуйста, на л+инии."
    ],
    "en": [
      "en:content26:ch-stay-line",
      "Please stay on the line."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-following",
      "В продолж+ение н+ашего разгов+ора направл+яю [X]."
    ],
    "en": [
      "en:content26:ch-following",
      "Following our conversation, I’m sending [X]."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-please-note",
      "Прош+у прин+ять к св+едению, что [X]."
    ],
    "en": [
      "en:content26:ch-please-note",
      "Please note that [X]."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-settling-in",
      "Как ты здесь осв+аиваешься?"
    ],
    "en": [
      "en:content26:ch-settling-in",
      "How are you settling in?"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-lined-up",
      "Есть как+ие-нибудь интер+есные пл+аны?"
    ],
    "en": [
      "en:content26:ch-lined-up",
      "Got anything interesting lined up?"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-waiting-confirmation",
      "Жду подтвержд+ения от [X], чт+обы прод+олжить."
    ],
    "en": [
      "en:content26:ch-waiting-confirmation",
      "I’m waiting for confirmation from [X] before I can continue."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-end-day",
      "К конц+у дня рассч+итываю заверш+ить [X]."
    ],
    "en": [
      "en:content26:ch-end-day",
      "I expect to finish [X] by the end of the day."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-no-repro",
      "С +этими д+анными ош+ибка не воспроизв+одится."
    ],
    "en": [
      "en:content26:ch-no-repro",
      "I can’t reproduce the issue with this data."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-previous-version",
      "На предыд+ущей в+ерсии +этого не б+ыло."
    ],
    "en": [
      "en:content26:ch-previous-version",
      "This didn’t happen in the previous version."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-check-assumption",
      "М+ожешь пров+ерить моё предполож+ение?"
    ],
    "en": [
      "en:content26:ch-check-assumption",
      "Could you check my assumption?"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-where-start",
      "Покаж+и, пож+алуйста, с чег+о нач+ать."
    ],
    "en": [
      "en:content26:ch-where-start",
      "Could you show me where to start?"
    ]
  },
  {
    "ru": [
      "ru-content26-ch-criteria",
      "Предлаг+аю снач+ала согласов+ать крит+ерии."
    ],
    "en": [
      "en:content26:ch-criteria",
      "I suggest we agree on the criteria first."
    ]
  },
  {
    "ru": [
      "ru-content26-ch-responsibility",
      "Кто возьмёт на себ+я отв+етственность за [X]?"
    ],
    "en": [
      "en:content26:ch-responsibility",
      "Who will take responsibility for [X]?"
    ]
  },
  {
    "ru": [
      "ru-content26-contract-davnost",
      "срок исков+ой д+авности"
    ],
    "en": [
      "en:pro5:statute-of-limitations",
      "statute of limitations"
    ],
    "de": [
      "pro-b5-verjaehrung",
      "die Verjährung"
    ]
  },
  {
    "ru": [
      "ru-content26-hr-recruitment",
      "подб+ор персон+ала"
    ],
    "en": [
      "en:pro6:talent-acquisition",
      "talent acquisition"
    ],
    "de": [
      "pro-b6-personalbeschaffung",
      "die Personalbeschaffung"
    ]
  },
  {
    "ru": [
      "ru-content26-med-confidentiality",
      "врач+ебная т+айна"
    ],
    "en": [
      "en:pro6:medical-confidentiality",
      "medical confidentiality"
    ],
    "de": [
      "pro-b6-schweigepflicht",
      "die Schweigepflicht"
    ]
  }
]);

/* TELC B2 source expansion 2026-11-26 — data only.
 * Source: Einfach besser! 500, B2, English word list; original examples.
 * Permanent IDs; existing cards reused by lemma, part of speech and sense. */
GT.link([
  {
    "ru": [
      "ru-telc26-beratung",
      "консульт+ация"
    ],
    "en": [
      "en:telc26:beratung",
      "consultation"
    ],
    "de": [
      "telc26-beratung",
      "die Beratung"
    ]
  },
  {
    "ru": [
      "ru-telc26-betreuung",
      "ух+од"
    ],
    "en": [
      "en:care:n:main",
      "care"
    ],
    "de": [
      "telc26-betreuung",
      "die Betreuung"
    ]
  },
  {
    "ru": [
      "ru-telc26-branche",
      "+отрасль"
    ],
    "en": [
      "en:telc26:branche",
      "industry"
    ],
    "de": [
      "telc26-branche",
      "die Branche"
    ]
  },
  {
    "ru": [
      "ru-telc26-einzelhandel",
      "р+озничная торг+овля"
    ],
    "en": [
      "en:telc26:einzelhandel",
      "retail"
    ],
    "de": [
      "telc26-einzelhandel",
      "der Einzelhandel"
    ]
  },
  {
    "ru": [
      "ru-telc26-maschinenbau",
      "машиностро+ение"
    ],
    "en": [
      "en:telc26:maschinenbau",
      "mechanical engineering"
    ],
    "de": [
      "telc26-maschinenbau",
      "der Maschinenbau"
    ]
  },
  {
    "ru": [
      "ru-telc26-lehrgang",
      "уч+ебный курс"
    ],
    "en": [
      "en:telc26:lehrgang",
      "training course"
    ],
    "de": [
      "b2-m3-lehrgang",
      "der Lehrgang"
    ]
  },
  {
    "ru": [
      "ru-telc26-vorkenntnisse",
      "предвар+ительные зн+ания"
    ],
    "en": [
      "en:telc26:vorkenntnisse",
      "prior knowledge"
    ],
    "de": [
      "b2-bildung-vorkenntnisse",
      "die Vorkenntnisse"
    ]
  },
  {
    "ru": [
      "ru-telc26-zulassung",
      "д+опуск к обуч+ению"
    ],
    "en": [
      "en:telc26:zulassung",
      "admission"
    ],
    "de": [
      "telc26-zulassung",
      "die Zulassung"
    ]
  },
  {
    "ru": [
      "ru-telc26-fachwortschatz",
      "профессион+альная л+ексика"
    ],
    "en": [
      "en:telc26:fachwortschatz",
      "specialist vocabulary"
    ],
    "de": [
      "b2-m3-fachwortschatz",
      "der Fachwortschatz"
    ]
  },
  {
    "ru": [
      "ru-telc26-beglaubigte-uebersetzung",
      "зав+еренный перев+од"
    ],
    "en": [
      "en:telc26:beglaubigte-uebersetzung",
      "certified translation"
    ],
    "de": [
      "telc26-beglaubigte-uebersetzung",
      "die beglaubigte Übersetzung"
    ]
  },
  {
    "ru": [
      "ru-telc26-einzelunternehmer",
      "индивиду+альный предприним+атель"
    ],
    "en": [
      "en:telc26:einzelunternehmer",
      "sole proprietor"
    ],
    "de": [
      "telc26-einzelunternehmer",
      "der Einzelunternehmer"
    ]
  },
  {
    "ru": [
      "ru-telc26-stellengesuch",
      "объявл+ение о п+оиске раб+оты"
    ],
    "en": [
      "en:telc26:stellengesuch",
      "job-seeking advertisement"
    ],
    "de": [
      "telc26-stellengesuch",
      "das Stellengesuch"
    ]
  },
  {
    "ru": [
      "ru-telc26-gehaltsvorstellung",
      "зарпл+атные ожид+ания"
    ],
    "en": [
      "en:it4:salary-expectation",
      "salary expectation"
    ],
    "de": [
      "pro-m4-gehaltsvorstellung",
      "die Gehaltsvorstellung"
    ]
  },
  {
    "ru": [
      "ru-telc26-arbeitsverhaeltnis",
      "трудов+ые отнош+ения"
    ],
    "en": [
      "en:telc26:arbeitsverhaeltnis",
      "employment relationship"
    ],
    "de": [
      "telc26-arbeitsverhaeltnis",
      "das Arbeitsverhältnis"
    ]
  },
  {
    "ru": [
      "ru-telc26-lohnfortzahlung",
      "сохран+ение з+аработной пл+аты"
    ],
    "en": [
      "en:telc26:lohnfortzahlung",
      "continued payment of wages"
    ],
    "de": [
      "telc26-lohnfortzahlung",
      "die Lohnfortzahlung"
    ]
  },
  {
    "ru": [
      "ru-telc26-verschwiegenheitspflicht",
      "об+язанность сохран+ять конфиденци+альность"
    ],
    "en": [
      "en:telc26:verschwiegenheitspflicht",
      "duty of confidentiality"
    ],
    "de": [
      "b2-m3-verschwiegenheitspflicht",
      "die Verschwiegenheitspflicht"
    ]
  },
  {
    "ru": [
      "ru-telc26-arbeitsablauf",
      "раб+очий проц+есс"
    ],
    "en": [
      "en:telc26:arbeitsablauf",
      "workflow"
    ],
    "de": [
      "telc26-arbeitsablauf",
      "der Arbeitsablauf"
    ]
  },
  {
    "ru": [
      "ru-telc26-anweisung",
      "указ+ание"
    ],
    "en": [
      "en:telc26:anweisung",
      "instruction"
    ],
    "de": [
      "telc26-anweisung",
      "die Anweisung"
    ]
  },
  {
    "ru": [
      "ru-telc26-verbesserungsvorschlag",
      "предлож+ение по улучш+ению"
    ],
    "en": [
      "en:telc26:verbesserungsvorschlag",
      "suggestion for improvement"
    ],
    "de": [
      "telc26-verbesserungsvorschlag",
      "der Verbesserungsvorschlag"
    ]
  },
  {
    "ru": [
      "ru-telc26-gefahrenstelle",
      "оп+асный уч+асток"
    ],
    "en": [
      "en:telc26:gefahrenstelle",
      "hazardous area"
    ],
    "de": [
      "telc26-gefahrenstelle",
      "die Gefahrenstelle"
    ]
  },
  {
    "ru": [
      "ru-telc26-stromschlag",
      "уд+ар электр+ическим т+оком"
    ],
    "en": [
      "en:telc26:stromschlag",
      "electric shock"
    ],
    "de": [
      "telc26-stromschlag",
      "der Stromschlag"
    ]
  },
  {
    "ru": [
      "ru-telc26-ersthelfer",
      "сотр+удник, об+ученный п+ервой п+омощи"
    ],
    "en": [
      "en:telc26:ersthelfer",
      "first aider"
    ],
    "de": [
      "telc26-ersthelfer",
      "der Ersthelfer"
    ]
  },
  {
    "ru": [
      "ru-telc26-evakuierung",
      "эваку+ация"
    ],
    "en": [
      "en:telc26:evakuierung",
      "evacuation"
    ],
    "de": [
      "telc26-evakuierung",
      "die Evakuierung"
    ]
  },
  {
    "ru": [
      "ru-telc26-fluchtweg",
      "путь эваку+ации"
    ],
    "en": [
      "en:telc26:fluchtweg",
      "escape route"
    ],
    "de": [
      "telc26-fluchtweg",
      "der Fluchtweg"
    ]
  },
  {
    "ru": [
      "ru-telc26-gehoerschutz",
      "ср+едства защ+иты сл+уха"
    ],
    "en": [
      "en:telc26:gehoerschutz",
      "hearing protection"
    ],
    "de": [
      "b2-m3-gehoerschutz",
      "der Gehörschutz"
    ]
  },
  {
    "ru": [
      "ru-telc26-notausgang",
      "авар+ийный в+ыход"
    ],
    "en": [
      "en:telc26:notausgang",
      "emergency exit"
    ],
    "de": [
      "telc26-notausgang",
      "der Notausgang"
    ]
  },
  {
    "ru": [
      "ru-telc26-rutschgefahr",
      "оп+асность поскользн+уться"
    ],
    "en": [
      "en:telc26:rutschgefahr",
      "slip hazard"
    ],
    "de": [
      "telc26-rutschgefahr",
      "die Rutschgefahr"
    ]
  },
  {
    "ru": [
      "ru-telc26-sammelstelle",
      "м+есто сб+ора"
    ],
    "en": [
      "en:telc26:sammelstelle",
      "assembly point"
    ],
    "de": [
      "telc26-sammelstelle",
      "die Sammelstelle"
    ]
  },
  {
    "ru": [
      "ru-telc26-schutzbrille",
      "защ+итные очк+и"
    ],
    "en": [
      "en:telc26:schutzbrille",
      "safety goggles"
    ],
    "de": [
      "telc26-schutzbrille",
      "die Schutzbrille"
    ]
  },
  {
    "ru": [
      "ru-telc26-schutzhelm",
      "защ+итная к+аска"
    ],
    "en": [
      "en:telc26:schutzhelm",
      "hard hat"
    ],
    "de": [
      "telc26-schutzhelm",
      "der Schutzhelm"
    ]
  },
  {
    "ru": [
      "ru-telc26-qualitaetssicherung",
      "обесп+ечение к+ачества"
    ],
    "en": [
      "en:telc26:qualitaetssicherung",
      "quality assurance"
    ],
    "de": [
      "telc26-qualitaetssicherung",
      "die Qualitätssicherung"
    ]
  },
  {
    "ru": [
      "ru-telc26-richtlinie",
      "руковод+ящий пр+инцип"
    ],
    "en": [
      "en:telc26:richtlinie",
      "guideline"
    ],
    "de": [
      "it-sec-richtlinie",
      "die Richtlinie"
    ]
  },
  {
    "ru": [
      "ru-telc26-vorgehen",
      "пор+ядок д+ействий"
    ],
    "en": [
      "en:telc26:vorgehen",
      "procedure"
    ],
    "de": [
      "telc26-vorgehen",
      "das Vorgehen"
    ]
  },
  {
    "ru": [
      "ru-telc26-datenblatt",
      "техн+ическое опис+ание"
    ],
    "en": [
      "en:telc26:datenblatt",
      "datasheet"
    ],
    "de": [
      "b2-m3-datenblatt",
      "das Datenblatt"
    ]
  },
  {
    "ru": [
      "ru-telc26-muster",
      "образ+ец"
    ],
    "en": [
      "en:telc26:muster",
      "sample"
    ],
    "de": [
      "telc26-muster",
      "das Muster"
    ]
  },
  {
    "ru": [
      "ru-telc26-aussteller",
      "уч+астник в+ыставки"
    ],
    "en": [
      "en:telc26:aussteller",
      "exhibitor"
    ],
    "de": [
      "telc26-aussteller",
      "der Aussteller"
    ]
  },
  {
    "ru": [
      "ru-telc26-grosshaendler",
      "опт+овый продав+ец"
    ],
    "en": [
      "en:telc26:grosshaendler",
      "wholesaler"
    ],
    "de": [
      "telc26-grosshaendler",
      "der Großhändler"
    ]
  },
  {
    "ru": [
      "ru-telc26-wettbewerber",
      "конкур+ент"
    ],
    "en": [
      "en:telc26:wettbewerber",
      "competitor"
    ],
    "de": [
      "telc26-wettbewerber",
      "der Wettbewerber"
    ]
  },
  {
    "ru": [
      "ru-content26-trade-maintenance",
      "техни́ческое обслу́живание"
    ],
    "en": [
      "en:maintenance:n:main",
      "maintenance"
    ],
    "de": [
      "it-infra-wartung",
      "die Wartung"
    ]
  },
  {
    "ru": [
      "ru-telc26-preisnachlass",
      "сниж+ение цен+ы"
    ],
    "en": [
      "en:telc26:preisnachlass",
      "price reduction"
    ],
    "de": [
      "b2-m3-preisnachlass",
      "der Preisnachlass"
    ]
  },
  {
    "ru": [
      "ru-telc26-eilzuschlag",
      "допл+ата за ср+очность"
    ],
    "en": [
      "en:telc26:eilzuschlag",
      "express surcharge"
    ],
    "de": [
      "b2-m3-eilzuschlag",
      "der Eilzuschlag"
    ]
  },
  {
    "ru": [
      "ru-telc26-nettopreis",
      "цен+а без НДС"
    ],
    "en": [
      "en:telc26:nettopreis",
      "net price"
    ],
    "de": [
      "telc26-nettopreis",
      "der Nettopreis"
    ]
  },
  {
    "ru": [
      "ru-telc26-bruttopreis",
      "цен+а с НДС"
    ],
    "en": [
      "en:telc26:bruttopreis",
      "gross price"
    ],
    "de": [
      "telc26-bruttopreis",
      "der Bruttopreis"
    ]
  },
  {
    "ru": [
      "ru-telc26-sonderwunsch",
      "ос+обое пожел+ание"
    ],
    "en": [
      "en:telc26:sonderwunsch",
      "special request"
    ],
    "de": [
      "telc26-sonderwunsch",
      "der Sonderwunsch"
    ]
  },
  {
    "ru": [
      "ru-telc26-skonto",
      "ск+идка за доср+очную опл+ату"
    ],
    "en": [
      "en:telc26:skonto",
      "early payment discount"
    ],
    "de": [
      "telc26-skonto",
      "das Skonto"
    ]
  },
  {
    "ru": [
      "ru-pro4-predoplata",
      "предопла́та"
    ],
    "en": [
      "en:telc26:vorauszahlung",
      "advance payment"
    ],
    "de": [
      "pro-new-vorauszahlung",
      "die Vorauszahlung"
    ]
  },
  {
    "ru": [
      "ru-w3-rabochiy-den",
      "рабо́чий день"
    ],
    "en": [
      "en:telc26:werktag",
      "working day"
    ],
    "de": [
      "telc26-werktag",
      "der Werktag"
    ]
  },
  {
    "ru": [
      "ru-telc26-versand",
      "отпр+авка"
    ],
    "en": [
      "en:telc26:versand",
      "dispatch"
    ],
    "de": [
      "telc26-versand",
      "der Versand"
    ]
  },
  {
    "ru": [
      "ru-telc26-artikelnummer",
      "арт+икул"
    ],
    "en": [
      "en:telc26:artikelnummer",
      "item number"
    ],
    "de": [
      "telc26-artikelnummer",
      "die Artikelnummer"
    ]
  },
  {
    "ru": [
      "ru-telc26-artikelbezeichnung",
      "наименов+ание тов+ара"
    ],
    "en": [
      "en:telc26:artikelbezeichnung",
      "item description"
    ],
    "de": [
      "telc26-artikelbezeichnung",
      "die Artikelbezeichnung"
    ]
  },
  {
    "ru": [
      "ru-telc26-bestandskunde",
      "д+ействующий кли+ент"
    ],
    "en": [
      "en:telc26:bestandskunde",
      "existing customer"
    ],
    "de": [
      "telc26-bestandskunde",
      "der Bestandskunde"
    ]
  },
  {
    "ru": [
      "ru-telc26-kundennummer",
      "н+омер кли+ента"
    ],
    "en": [
      "en:telc26:kundennummer",
      "customer number"
    ],
    "de": [
      "telc26-kundennummer",
      "die Kundennummer"
    ]
  },
  {
    "ru": [
      "ru-telc26-neukunde",
      "н+овый кли+ент"
    ],
    "en": [
      "en:telc26:neukunde",
      "new customer"
    ],
    "de": [
      "telc26-neukunde",
      "der Neukunde"
    ]
  },
  {
    "ru": [
      "ru-telc26-mahnung",
      "тр+ебование об опл+ате"
    ],
    "en": [
      "en:telc26:mahnung",
      "payment demand"
    ],
    "de": [
      "pro-b6-mahnung",
      "die Mahnung"
    ]
  },
  {
    "ru": [
      "ru-telc26-lastschrift",
      "прям+ое спис+ание"
    ],
    "en": [
      "en:telc26:lastschrift",
      "direct debit"
    ],
    "de": [
      "telc26-lastschrift",
      "die Lastschrift"
    ]
  },
  {
    "ru": [
      "ru-telc26-zahlungserinnerung",
      "напомин+ание об опл+ате"
    ],
    "en": [
      "en:telc26:zahlungserinnerung",
      "payment reminder"
    ],
    "de": [
      "telc26-zahlungserinnerung",
      "die Zahlungserinnerung"
    ]
  },
  {
    "ru": [
      "ru-telc26-nettoverdienst",
      "з+аработок п+осле в+ычетов"
    ],
    "en": [
      "en:telc26:nettoverdienst",
      "net earnings"
    ],
    "de": [
      "telc26-nettoverdienst",
      "der Nettoverdienst"
    ]
  },
  {
    "ru": [
      "ru-telc26-bruttoverguetung",
      "вознагражд+ение до в+ычетов"
    ],
    "en": [
      "en:telc26:bruttoverguetung",
      "gross remuneration"
    ],
    "de": [
      "telc26-bruttoverguetung",
      "die Bruttovergütung"
    ]
  },
  {
    "ru": [
      "ru-telc26-rentenversicherung",
      "пенси+онное страхов+ание"
    ],
    "en": [
      "en:telc26:rentenversicherung",
      "pension insurance"
    ],
    "de": [
      "telc26-rentenversicherung",
      "die Rentenversicherung"
    ]
  },
  {
    "ru": [
      "ru-telc26-pflegeversicherung",
      "страхов+ание на сл+учай потр+ебности в ух+оде"
    ],
    "en": [
      "en:telc26:pflegeversicherung",
      "long-term care insurance"
    ],
    "de": [
      "b2-m3-pflegeversicherung",
      "die Pflegeversicherung"
    ]
  },
  {
    "ru": [
      "ru-telc26-kernzeit",
      "обяз+ательные час+ы прис+утствия"
    ],
    "en": [
      "en:it2:core-hours",
      "core hours"
    ],
    "de": [
      "telc26-kernzeit",
      "die Kernzeit"
    ]
  },
  {
    "ru": [
      "ru-telc26-wechselschicht",
      "раб+ота в черед+ующиеся см+ены"
    ],
    "en": [
      "en:telc26:wechselschicht",
      "rotating shift"
    ],
    "de": [
      "telc26-wechselschicht",
      "die Wechselschicht"
    ]
  },
  {
    "ru": [
      "ru-telc26-freistellung",
      "освобожд+ение от раб+оты"
    ],
    "en": [
      "en:telc26:freistellung",
      "leave of absence"
    ],
    "de": [
      "telc26-freistellung",
      "die Freistellung"
    ]
  },
  {
    "ru": [
      "ru-pro5-otgul",
      "отгу́л"
    ],
    "en": [
      "en:telc26:freizeitausgleich",
      "time off in lieu"
    ],
    "de": [
      "telc26-freizeitausgleich",
      "der Freizeitausgleich"
    ]
  },
  {
    "ru": [
      "ru-telc26-werkvertrag",
      "догов+ор подр+яда"
    ],
    "en": [
      "en:telc26:werkvertrag",
      "contract for work and services"
    ],
    "de": [
      "b2-m3-werkvertrag",
      "der Werkvertrag"
    ]
  },
  {
    "ru": [
      "ru-w2-podrabotka",
      "подрабо́тка"
    ],
    "en": [
      "en:telc26:nebentaetigkeit",
      "secondary employment"
    ],
    "de": [
      "pro-m3-nebentaetigkeit",
      "die Nebentätigkeit"
    ]
  },
  {
    "ru": [
      "ru-r-pros-prosba",
      "про́сьба"
    ],
    "en": [
      "en:request:n:main",
      "request"
    ],
    "de": [
      "telc26-anliegen",
      "das Anliegen"
    ]
  },
  {
    "ru": [
      "ru-telc26-entgegenkommen",
      "гот+овность пойт+и навстр+ечу"
    ],
    "en": [
      "en:telc26:entgegenkommen",
      "goodwill"
    ],
    "de": [
      "telc26-entgegenkommen",
      "das Entgegenkommen"
    ]
  },
  {
    "ru": [
      "ru-telc26-buchungsbestaetigung",
      "подтвержд+ение брон+ирования"
    ],
    "en": [
      "en:telc26:buchungsbestaetigung",
      "booking confirmation"
    ],
    "de": [
      "b2-reisen-buchungsbestaetigung",
      "die Buchungsbestätigung"
    ]
  },
  {
    "ru": [
      "ru-telc26-fahrgemeinschaft",
      "совм+естные по+ездки на маш+ине"
    ],
    "en": [
      "en:telc26:fahrgemeinschaft",
      "carpool"
    ],
    "de": [
      "b2-m3-fahrgemeinschaft",
      "die Fahrgemeinschaft"
    ]
  },
  {
    "ru": [
      "ru-telc26-besprechungsraum",
      "перегов+орная к+омната"
    ],
    "en": [
      "en:telc26:besprechungsraum",
      "meeting room"
    ],
    "de": [
      "telc26-besprechungsraum",
      "der Besprechungsraum"
    ]
  },
  {
    "ru": [
      "ru-telc26-gewerbegebiet",
      "пром+ышленная з+она"
    ],
    "en": [
      "en:telc26:gewerbegebiet",
      "industrial estate"
    ],
    "de": [
      "telc26-gewerbegebiet",
      "das Gewerbegebiet"
    ]
  },
  {
    "ru": [
      "ru-telc26-tagesordnungspunkt",
      "пункт пов+естки дня"
    ],
    "en": [
      "en:it2:agenda-item",
      "agenda item"
    ],
    "de": [
      "pro-m2-tagesordnungspunkt",
      "der Tagesordnungspunkt"
    ]
  },
  {
    "ru": [
      "ru-telc26-ergebnisprotokoll",
      "проток+ол пр+инятых реш+ений"
    ],
    "en": [
      "en:telc26:ergebnisprotokoll",
      "action minutes"
    ],
    "de": [
      "telc26-ergebnisprotokoll",
      "das Ergebnisprotokoll"
    ]
  },
  {
    "ru": [
      "ru-telc26-verlaufsprotokoll",
      "проток+ол х+ода обсужд+ения"
    ],
    "en": [
      "en:telc26:verlaufsprotokoll",
      "detailed minutes"
    ],
    "de": [
      "telc26-verlaufsprotokoll",
      "das Verlaufsprotokoll"
    ]
  },
  {
    "ru": [
      "ru-telc26-vorbesprechung",
      "предвар+ительное обсужд+ение"
    ],
    "en": [
      "en:telc26:vorbesprechung",
      "preliminary meeting"
    ],
    "de": [
      "telc26-vorbesprechung",
      "die Vorbesprechung"
    ]
  },
  {
    "ru": [
      "ru-telc26-abdeckung",
      "защ+итная кр+ышка"
    ],
    "en": [
      "en:telc26:abdeckung",
      "protective cover"
    ],
    "de": [
      "telc26-abdeckung",
      "die Abdeckung"
    ]
  },
  {
    "ru": [
      "ru-telc26-usb-anschluss",
      "USB-порт"
    ],
    "en": [
      "en:telc26:usb-anschluss",
      "USB port"
    ],
    "de": [
      "telc26-usb-anschluss",
      "der USB-Anschluss"
    ]
  },
  {
    "ru": [
      "ru-telc26-handwerklich",
      "рем+есленный"
    ],
    "en": [
      "en:telc26:handwerklich",
      "manual"
    ],
    "de": [
      "b2-m3-handwerklich",
      "handwerklich"
    ]
  },
  {
    "ru": [
      "ru-telc26-belastbar",
      "стрессоуст+ойчивый"
    ],
    "en": [
      "en:telc26:belastbar",
      "resilient"
    ],
    "de": [
      "telc26-belastbar",
      "belastbar"
    ]
  },
  {
    "ru": [
      "ru-telc26-lernbereit",
      "гот+овый уч+иться"
    ],
    "en": [
      "en:telc26:lernbereit",
      "willing to learn"
    ],
    "de": [
      "telc26-lernbereit",
      "lernbereit"
    ]
  },
  {
    "ru": [
      "ru-telc26-teamfaehig",
      "ум+еющий раб+отать в ком+анде"
    ],
    "en": [
      "en:telc26:teamfaehig",
      "able to work in a team"
    ],
    "de": [
      "telc26-teamfaehig",
      "teamfähig"
    ]
  },
  {
    "ru": [
      "ru-telc26-verhandlungssicher",
      "своб+одно влад+еющий язык+ом"
    ],
    "en": [
      "en:telc26:verhandlungssicher",
      "business fluent"
    ],
    "de": [
      "telc26-verhandlungssicher",
      "verhandlungssicher"
    ]
  },
  {
    "ru": [
      "ru-telc26-gewissenhaft",
      "доброс+овестный"
    ],
    "en": [
      "en:telc26:gewissenhaft",
      "conscientious"
    ],
    "de": [
      "telc26-gewissenhaft",
      "gewissenhaft"
    ]
  },
  {
    "ru": [
      "ru-telc26-faellig",
      "подлеж+ащий опл+ате"
    ],
    "en": [
      "en:telc26:faellig",
      "due"
    ],
    "de": [
      "telc26-faellig",
      "fällig"
    ]
  },
  {
    "ru": [
      "ru-telc26-fehlerhaft",
      "ош+ибочный"
    ],
    "en": [
      "en:telc26:fehlerhaft",
      "faulty"
    ],
    "de": [
      "telc26-fehlerhaft",
      "fehlerhaft"
    ]
  },
  {
    "ru": [
      "ru-telc26-angemessen",
      "ум+естный"
    ],
    "en": [
      "en:telc26:angemessen",
      "appropriate"
    ],
    "de": [
      "telc26-angemessen",
      "angemessen"
    ]
  },
  {
    "ru": [
      "ru-telc26-absolvieren",
      "пройт+и"
    ],
    "en": [
      "en:telc26:absolvieren",
      "complete"
    ],
    "de": [
      "b2-m3-absolvieren",
      "absolvieren"
    ]
  },
  {
    "ru": [
      "ru-telc26-protokollieren",
      "протокол+ировать"
    ],
    "en": [
      "en:telc26:protokollieren",
      "take minutes"
    ],
    "de": [
      "it-sec-protokollieren",
      "protokollieren"
    ]
  },
  {
    "ru": [
      "ru-telc26-nachvollziehen",
      "пон+ять"
    ],
    "en": [
      "en:telc26:nachvollziehen",
      "follow the reasoning"
    ],
    "de": [
      "b2-m3-nachvollziehen",
      "nachvollziehen"
    ]
  },
  {
    "ru": [
      "ru-telc26-widersprechen",
      "противор+ечить"
    ],
    "en": [
      "en:telc26:widersprechen",
      "contradict"
    ],
    "de": [
      "r-sprechen-widersprechen",
      "widersprechen"
    ]
  },
  {
    "ru": [
      "ru-telc26-zustimmen",
      "соглаш+аться"
    ],
    "en": [
      "en:agree:v:main",
      "agree"
    ],
    "de": [
      "b2-recht-zustimmen",
      "zustimmen"
    ]
  },
  {
    "ru": [
      "ru-w4-retain",
      "удержа́ть"
    ],
    "en": [
      "en:telc26:einbehalten",
      "withhold"
    ],
    "de": [
      "b2-m3-einbehalten",
      "einbehalten"
    ]
  },
  {
    "ru": [
      "ru-telc26-abbuchen",
      "сп+исывать со счёта"
    ],
    "en": [
      "en:telc26:abbuchen",
      "debit"
    ],
    "de": [
      "telc26-abbuchen",
      "abbuchen"
    ]
  },
  {
    "ru": [
      "ru-telc26-begleichen",
      "оплат+ить"
    ],
    "en": [
      "en:telc26:begleichen",
      "settle"
    ],
    "de": [
      "telc26-begleichen",
      "begleichen"
    ]
  },
  {
    "ru": [
      "ru-telc26-einrasten",
      "защёлкиваться"
    ],
    "en": [
      "en:telc26:einrasten",
      "click into place"
    ],
    "de": [
      "telc26-einrasten",
      "einrasten"
    ]
  },
  {
    "ru": [
      "ru-r-da-peredavat",
      "передава́ть"
    ],
    "en": [
      "en:telc26:ausrichten",
      "pass on"
    ],
    "de": [
      "telc26-ausrichten",
      "ausrichten"
    ]
  },
  {
    "ru": [
      "ru-telc26-verallgemeinern",
      "обобщ+ать"
    ],
    "en": [
      "en:telc26:verallgemeinern",
      "generalise"
    ],
    "de": [
      "telc26-verallgemeinern",
      "verallgemeinern"
    ]
  },
  {
    "ru": [
      "ru-telc26-bedingungen",
      "усл+овия пост+авки и опл+аты"
    ],
    "en": [
      "en:telc26:bedingungen",
      "terms of delivery and payment"
    ],
    "de": [
      "telc26-bedingungen",
      "die Liefer- und Zahlungsbedingungen"
    ]
  },
  {
    "ru": [
      "ru-telc26-ch-rechtzeitig-bescheid",
      "Пож+алуйста, сообщ+ите нам зар+анее."
    ],
    "en": [
      "en:telc26:ch-rechtzeitig-bescheid",
      "Please let us know in good time."
    ],
    "de": [
      "telc26-ch-rechtzeitig-bescheid",
      "Bitte geben Sie uns rechtzeitig Bescheid."
    ]
  },
  {
    "ru": [
      "ru-telc26-ch-rechnung-begleichen",
      "Я оплач+у счёт до [д+ата]."
    ],
    "en": [
      "en:telc26:ch-rechnung-begleichen",
      "I will settle the invoice by [date]."
    ],
    "de": [
      "telc26-ch-rechnung-begleichen",
      "Ich werde die Rechnung bis [Datum] begleichen."
    ]
  },
  {
    "ru": [
      "ru-telc26-ch-schriftform",
      "Для [X] тр+ебуется п+исьменная ф+орма."
    ],
    "en": [
      "en:telc26:ch-schriftform",
      "[X] must be in writing."
    ],
    "de": [
      "telc26-ch-schriftform",
      "[X] bedarf der Schriftform."
    ]
  },
  {
    "ru": [
      "ru-telc26-ch-ab-werk",
      "с зав+ода"
    ],
    "en": [
      "en:telc26:ch-ab-werk",
      "ex works"
    ],
    "de": [
      "telc26-ch-ab-werk",
      "ab Werk"
    ]
  },
  {
    "ru": [
      "ru-telc26-ch-nachfrage",
      "По запр+осу мы м+ожем напр+авить вам [X]."
    ],
    "en": [
      "en:telc26:ch-nachfrage",
      "On request, we can send you [X]."
    ],
    "de": [
      "telc26-ch-nachfrage",
      "Auf Nachfrage senden wir Ihnen [X]."
    ]
  },
  {
    "ru": [
      "ru-telc26-ch-gegenvorschlag",
      "Я хот+ел(а) бы предлож+ить встр+ечный вари+ант."
    ],
    "en": [
      "en:telc26:ch-gegenvorschlag",
      "I’d like to make a counterproposal."
    ],
    "de": [
      "telc26-ch-gegenvorschlag",
      "Ich möchte einen Gegenvorschlag machen."
    ]
  },
  {
    "ru": [
      "ru-telc26-ch-verstaendnis",
      "Пр+осим отнест+ись с поним+анием."
    ],
    "en": [
      "en:telc26:ch-verstaendnis",
      "We ask for your understanding."
    ],
    "de": [
      "telc26-ch-verstaendnis",
      "Wir bitten um Ihr Verständnis."
    ]
  }
]);


/* === Content expansion 2026-11-27 (Wave 1 cross-language sense links: 124) === */
GT.link([
  {
    "de": [
      "b1-x27-dringend",
      "dringend"
    ],
    "en": [
      "en:m3:urgent",
      "urgent"
    ],
    "ru": [
      "ru-x27-srochnyy",
      "сро́чный"
    ]
  },
  {
    "de": [
      "b1-x27-geduldig",
      "geduldig"
    ],
    "en": [
      "en:m3:patient",
      "patient"
    ],
    "ru": [
      "ru-w3-terpelivy",
      "терпели́вый"
    ]
  },
  {
    "de": [
      "b1-x27-ehrlich",
      "ehrlich"
    ],
    "en": [
      "en:x27:honest",
      "honest"
    ],
    "ru": [
      "ru-x27-chestnyy",
      "че́стный"
    ]
  },
  {
    "de": [
      "b1-x27-handtuch",
      "Handtuch"
    ],
    "en": [
      "en:x27:towel",
      "towel"
    ],
    "ru": [
      "ru-x27-polotentse",
      "полоте́нце"
    ]
  },
  {
    "de": [
      "b1-x27-fernbedienung",
      "Fernbedienung"
    ],
    "en": [
      "en:x27:remote-control",
      "remote control"
    ],
    "ru": [
      "ru-x27-pult",
      "пульт"
    ]
  },
  {
    "de": [
      "b1-x27-besichtigung",
      "Besichtigung"
    ],
    "en": [
      "en:x27:viewing",
      "viewing"
    ],
    "ru": [
      "ru-r-smotr-prosmotr",
      "просмо́тр"
    ]
  },
  {
    "de": [
      "b1-x27-ordentlich",
      "ordentlich"
    ],
    "en": [
      "en:x27:tidy",
      "tidy"
    ],
    "ru": [
      "ru-x27-akkuratnyy",
      "аккура́тный"
    ]
  },
  {
    "de": [
      "b1-x27-apotheke",
      "Apotheke"
    ],
    "en": [
      "en:m3:pharmacy",
      "pharmacy"
    ],
    "ru": [
      "ru-w-apteka",
      "апте́ка"
    ]
  },
  {
    "de": [
      "b1-x27-uebelkeit",
      "Übelkeit"
    ],
    "en": [
      "en:x27:nausea",
      "nausea"
    ],
    "ru": [
      "ru-x27-toshnota",
      "тошнота́"
    ]
  },
  {
    "de": [
      "b1-x27-schwindel",
      "Schwindel"
    ],
    "en": [
      "en:dizziness:n:main",
      "dizziness"
    ],
    "ru": [
      "ru-w2-golovokruzhenie",
      "головокруже́ние"
    ]
  },
  {
    "de": [
      "b1-x27-erlaubnis",
      "Erlaubnis"
    ],
    "en": [
      "en:permit:n:main",
      "permit"
    ],
    "ru": [
      "ru-content26-office-razreshenie",
      "разреше́ние"
    ]
  },
  {
    "de": [
      "b1-x27-verbot",
      "Verbot"
    ],
    "en": [
      "en:x27:ban",
      "ban"
    ],
    "ru": [
      "ru-x27-zapret",
      "запре́т"
    ]
  },
  {
    "de": [
      "b1-x27-erinnerung",
      "Erinnerung"
    ],
    "en": [
      "en:reminder:n:main",
      "reminder"
    ],
    "ru": [
      "ru-pro-napominanie",
      "напомина́ние"
    ]
  },
  {
    "de": [
      "b1-x27-bordkarte",
      "Bordkarte"
    ],
    "en": [
      "en:m3:boarding-pass",
      "boarding pass"
    ],
    "ru": [
      "ru-w3-posadochny",
      "поса́дочный тало́н"
    ]
  },
  {
    "de": [
      "b1-x27-passagier",
      "Passagier"
    ],
    "en": [
      "en:x27:passenger",
      "passenger"
    ],
    "ru": [
      "ru-x27-passazhir",
      "пассажи́р"
    ]
  },
  {
    "de": [
      "b1-x27-umbuchen",
      "umbuchen"
    ],
    "en": [
      "en:x27:rebook",
      "rebook"
    ],
    "ru": [
      "ru-x27-perebronirovat",
      "переброни́ровать"
    ]
  },
  {
    "de": [
      "b1-x27-vortrag",
      "Vortrag"
    ],
    "en": [
      "en:x27:lecture",
      "lecture"
    ],
    "ru": [
      "ru-x27-lektsiya",
      "ле́кция"
    ]
  },
  {
    "de": [
      "b1-x27-messe",
      "Messe"
    ],
    "en": [
      "en:x27:trade-fair",
      "trade fair"
    ],
    "ru": [
      "ru-r-stav-vystavka",
      "вы́ставка"
    ]
  },
  {
    "de": [
      "b1-x27-grundschule",
      "Grundschule"
    ],
    "en": [
      "en:x27:primary-school",
      "primary school"
    ],
    "ru": [
      "ru-x27-nachalnaya-shkola",
      "нача́льная шко́ла"
    ]
  },
  {
    "de": [
      "b1-x27-gymnasium",
      "Gymnasium"
    ],
    "en": [
      "en:x27:grammar-school",
      "grammar school"
    ],
    "ru": [
      "ru-x27-gimnaziya",
      "гимна́зия"
    ]
  },
  {
    "de": [
      "b1-x27-mehrheit",
      "Mehrheit"
    ],
    "en": [
      "en:more2:majority",
      "majority"
    ],
    "ru": [
      "ru-x27-bolshinstvo",
      "большинство́"
    ]
  },
  {
    "de": [
      "b2-x27-herausforderung",
      "Herausforderung"
    ],
    "en": [
      "en:challenge:n:main",
      "challenge"
    ],
    "ru": [
      "ru-x27-vyzov",
      "вы́зов"
    ]
  },
  {
    "de": [
      "b2-x27-konkurrenz",
      "Konkurrenz"
    ],
    "en": [
      "en:more2:competition",
      "competition"
    ],
    "ru": [
      "ru-content26-econ-konkurenciya",
      "конкуре́нция"
    ]
  },
  {
    "de": [
      "b2-x27-verantwortungsbewusst",
      "verantwortungsbewusst"
    ],
    "en": [
      "en:telc26:gewissenhaft",
      "conscientious"
    ],
    "ru": [
      "ru-telc26-gewissenhaft",
      "добросо́вестный"
    ]
  },
  {
    "de": [
      "b2-x27-qualifikation",
      "Qualifikation"
    ],
    "en": [
      "en:qualification:n:main",
      "qualification"
    ],
    "ru": [
      "ru-content26-edu-kvalifikaciya",
      "квалифика́ция"
    ]
  },
  {
    "de": [
      "b2-x27-kompetenz",
      "Kompetenz"
    ],
    "en": [
      "en:x27:competence",
      "competence"
    ],
    "ru": [
      "ru-x27-kompetentsiya",
      "компете́нция"
    ]
  },
  {
    "de": [
      "b2-x27-renovierung",
      "Renovierung"
    ],
    "en": [
      "en:x27:renovation",
      "renovation"
    ],
    "ru": [
      "ru-w-remont",
      "ремо́нт"
    ]
  },
  {
    "de": [
      "b2-x27-vermutung",
      "Vermutung"
    ],
    "en": [
      "en:content26:c1-assumption",
      "assumption"
    ],
    "ru": [
      "ru-content26-c1-dopushchenie",
      "допуще́ние"
    ]
  },
  {
    "de": [
      "c1-x27-vorbehalt",
      "Vorbehalt"
    ],
    "en": [
      "en:content26:c1-caveat",
      "caveat"
    ],
    "ru": [
      "ru-content26-c1-ogovorka",
      "огово́рка"
    ]
  },
  {
    "de": [
      "c1-x27-plausibilitaet",
      "Plausibilität"
    ],
    "en": [
      "en:x27:plausibility",
      "plausibility"
    ],
    "ru": [
      "ru-x27-pravdopodobie",
      "правдоподо́бие"
    ]
  },
  {
    "de": [
      "c1-x27-trugschluss",
      "Trugschluss"
    ],
    "en": [
      "en:x27:fallacy",
      "fallacy"
    ],
    "ru": [
      "ru-x27-zabluzhdenie",
      "заблужде́ние"
    ]
  },
  {
    "de": [
      "c1-x27-diskrepanz",
      "Diskrepanz"
    ],
    "en": [
      "en:x27:discrepancy",
      "discrepancy"
    ],
    "ru": [
      "ru-x27-nesootvetstvie",
      "несоотве́тствие"
    ]
  },
  {
    "de": [
      "c1-x27-praemisse",
      "Prämisse"
    ],
    "en": [
      "en:content26:c1-premise",
      "premise"
    ],
    "ru": [
      "ru-content26-c1-predposylka",
      "предпосы́лка"
    ]
  },
  {
    "de": [
      "c1-x27-differenziert",
      "differenziert"
    ],
    "en": [
      "en:x27:nuanced",
      "nuanced"
    ],
    "ru": [
      "ru-x27-tonkiy",
      "то́нкий"
    ]
  },
  {
    "de": [
      "c1-x27-einleuchtend",
      "einleuchtend"
    ],
    "en": [
      "en:content26:c1-convincing",
      "convincing"
    ],
    "ru": [
      "ru-pro4-ubeditelny",
      "убеди́тельный"
    ]
  },
  {
    "de": [
      "pro-x27-arbeitserlaubnis",
      "Arbeitserlaubnis"
    ],
    "en": [
      "en:x27:pro:work-permit",
      "work permit"
    ],
    "ru": [
      "ru-x27-pro-razreshenie-rabota",
      "разреше́ние на рабо́ту"
    ]
  },
  {
    "de": [
      "pro-x27-eheurkunde",
      "Eheurkunde"
    ],
    "en": [
      "en:x27:pro:marriage-certificate",
      "marriage certificate"
    ],
    "ru": [
      "ru-x27-pro-svidetelstvo-brake",
      "свиде́тельство о бра́ке"
    ]
  },
  {
    "de": [
      "pro-x27-finanzamt",
      "Finanzamt"
    ],
    "en": [
      "en:x27:pro:tax-office",
      "tax office"
    ],
    "ru": [
      "ru-x27-pro-nalogovaya-inspektsiya",
      "нало́говая инспе́кция"
    ]
  },
  {
    "de": [
      "pro-x27-gehaltsabrechnung",
      "Gehaltsabrechnung"
    ],
    "en": [
      "en:payslip:n:main",
      "payslip"
    ],
    "ru": [
      "ru-x27-pro-raschetnyy-listok",
      "расчётный листо́к"
    ]
  },
  {
    "de": [
      "pro-x27-kontoauszug",
      "Kontoauszug"
    ],
    "en": [
      "en:x27:pro:bank-statement",
      "bank statement"
    ],
    "ru": [
      "ru-x27-pro-vypiska-scheta",
      "вы́писка со счёта"
    ]
  },
  {
    "de": [
      "pro-x27-vorkasse",
      "Vorkasse"
    ],
    "en": [
      "en:telc26:vorauszahlung",
      "advance payment"
    ],
    "ru": [
      "ru-pro4-predoplata",
      "предопла́та"
    ]
  },
  {
    "de": [
      "pro-x27-betriebsgeheimnis",
      "Betriebsgeheimnis"
    ],
    "en": [
      "en:pro5:trade-secret",
      "trade secret"
    ],
    "ru": [
      "ru-content26-ip-secret",
      "комме́рческая та́йна"
    ]
  },
  {
    "de": [
      "pro-x27-vorgesetzte",
      "Vorgesetzte"
    ],
    "en": [
      "en:x27:pro:supervisor",
      "supervisor"
    ],
    "ru": [
      "ru-r-vod-rukovoditel",
      "руководи́тель"
    ]
  },
  {
    "de": [
      "pro-x27-nachfolger",
      "Nachfolger"
    ],
    "en": [
      "en:x27:pro:successor",
      "successor"
    ],
    "ru": [
      "ru-x27-pro-preemnik",
      "прее́мник"
    ]
  },
  {
    "de": [
      "pro-x27-praktikant",
      "Praktikant"
    ],
    "en": [
      "en:x27:pro:intern",
      "intern"
    ],
    "ru": [
      "ru-x27-pro-stazher",
      "стажёр"
    ]
  },
  {
    "de": [
      "pro-x27-ambulant",
      "ambulant"
    ],
    "en": [
      "en:x27:pro:outpatient",
      "outpatient"
    ],
    "ru": [
      "ru-x27-pro-ambulatornyy",
      "амбулато́рный"
    ]
  },
  {
    "de": [
      "pro-x27-stationaer",
      "stationär"
    ],
    "en": [
      "en:x27:pro:inpatient",
      "inpatient"
    ],
    "ru": [
      "ru-x27-pro-statsionarnyy",
      "стациона́рный"
    ]
  },
  {
    "de": [
      "pro-x27-unterweisung",
      "Unterweisung"
    ],
    "en": [
      "en:telc26:anweisung",
      "instruction"
    ],
    "ru": [
      "ru-pro5-poruchenie",
      "поруче́ние"
    ]
  },
  {
    "de": [
      "b1-m3-geduld",
      "Geduld"
    ],
    "en": [
      "en:x27:patience",
      "patience"
    ],
    "ru": [
      "ru-w4-terpenie",
      "терпе́ние"
    ]
  },
  {
    "de": [
      "b1-health-krankenwagen",
      "Krankenwagen"
    ],
    "en": [
      "en:x27:ambulance",
      "ambulance"
    ],
    "ru": [
      "ru-x27-skoraya-pomoshch",
      "ско́рая по́мощь"
    ]
  },
  {
    "de": [
      "b1-health-schmerzmittel",
      "Schmerzmittel"
    ],
    "en": [
      "en:x27:painkiller",
      "painkiller"
    ],
    "ru": [
      "ru-x27-obezbolivayushchee",
      "обезбо́ливающее"
    ]
  },
  {
    "de": [
      "b2-bildung-stipendium",
      "Stipendium"
    ],
    "en": [
      "en:x27:scholarship",
      "scholarship"
    ],
    "ru": [
      "ru-content26-edu-stipendiya",
      "стипе́ндия"
    ]
  },
  {
    "de": [
      "b2-m2-enttaeuschung",
      "Enttäuschung"
    ],
    "en": [
      "en:x27:disappointment",
      "disappointment"
    ],
    "ru": [
      "ru-content26-psy-razocharovanie",
      "разочарова́ние"
    ]
  },
  {
    "de": [
      "b2-gesellschaft-zusammenhalt",
      "Zusammenhalt"
    ],
    "en": [
      "en:x27:solidarity",
      "solidarity"
    ],
    "ru": [
      "ru-x27-solidarnost",
      "солида́рность"
    ]
  },
  {
    "de": [
      "b2-wiss-widerlegen",
      "widerlegen"
    ],
    "en": [
      "en:x27:refute",
      "refute"
    ],
    "ru": [
      "ru-x27-oprovergat",
      "опроверга́ть"
    ]
  },
  {
    "de": [
      "r-fallen-vorfall",
      "Vorfall"
    ],
    "en": [
      "en:incident:n:main",
      "incident"
    ],
    "ru": [
      "ru-x27-proisshestvie",
      "происше́ствие"
    ]
  },
  {
    "de": [
      "b1-leisure-hobby",
      "Hobby"
    ],
    "en": [
      "en:more2:hobby",
      "hobby"
    ],
    "ru": [
      "ru-x27-khobbi",
      "хо́бби"
    ]
  },
  {
    "de": [
      "b1-leisure-entspannen",
      "sich entspannen"
    ],
    "en": [
      "en:more2:relax",
      "relax"
    ],
    "ru": [
      "ru-x27-otdykhat",
      "отдыха́ть"
    ]
  },
  {
    "de": [
      "r-setzen-gesetz",
      "Gesetz"
    ],
    "en": [
      "en:more2:law",
      "law"
    ],
    "ru": [
      "ru-x27-pravo",
      "пра́во"
    ]
  },
  {
    "de": [
      "b1-society-umwelt",
      "Umwelt"
    ],
    "en": [
      "en:environment:n:main",
      "environment"
    ],
    "ru": [
      "ru-x27-ekologiya",
      "эколо́гия"
    ]
  },
  {
    "de": [
      "b2-m3-ausblick",
      "Ausblick"
    ],
    "en": [
      "en:vf:n:outlook",
      "outlook"
    ],
    "ru": [
      "ru-x27-krugozor",
      "кругозо́р"
    ]
  },
  {
    "de": [
      "b2-m2-umschulung",
      "Umschulung"
    ],
    "en": [
      "en:m3:retraining",
      "retraining"
    ],
    "ru": [
      "ru-x27-perepodgotovka",
      "переподгото́вка"
    ]
  },
  {
    "de": [
      "telc26-einzelhandel",
      "Einzelhandel"
    ],
    "en": [
      "en:telc26:einzelhandel",
      "retail"
    ],
    "ru": [
      "ru-x27-roznitsa",
      "ро́зница"
    ]
  },
  {
    "de": [
      "b2-wirtschaft-kaufkraft",
      "Kaufkraft"
    ],
    "en": [
      "en:m4:purchasing-power",
      "purchasing power"
    ],
    "ru": [
      "ru-x27-pokupatelskaya-sposobnost",
      "покупа́тельская спосо́бность"
    ]
  },
  {
    "de": [
      "b1-health-stress",
      "Stress"
    ],
    "en": [
      "en:stress:n:main",
      "stress"
    ],
    "ru": [
      "ru-x27-stress",
      "стресс"
    ]
  },
  {
    "de": [
      "it-comm-rueckmeldung",
      "Rückmeldung"
    ],
    "en": [
      "en:feedback:n:main",
      "feedback"
    ],
    "ru": [
      "ru-x27-otklik",
      "о́тклик"
    ]
  },
  {
    "de": [
      "b2-kultur-publikum",
      "Publikum"
    ],
    "en": [
      "en:audience:n:main",
      "audience"
    ],
    "ru": [
      "ru-x27-publika",
      "пу́блика"
    ]
  },
  {
    "de": [
      "pro-b5-lizenzgebuehr",
      "Lizenzgebühr"
    ],
    "en": [
      "en:pro5:royalty",
      "royalty"
    ],
    "ru": [
      "ru-x27-pro-litsenzionnoe-voznagrazhdenie",
      "лицензио́нное вознагражде́ние"
    ]
  },
  {
    "de": [
      "b2-recht-urteil",
      "Urteil"
    ],
    "en": [
      "en:pro5:verdict",
      "verdict"
    ],
    "ru": [
      "ru-x27-pro-prigovor",
      "пригово́р"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-ein-herz-und-eine-seele",
      "Ein Herz und eine Seele sein"
    ],
    "ru": [
      "ru-ex-idiom-x27-ne-razley-voda",
      "не разле́й вода́"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-aus-der-haut-fahren",
      "Aus der Haut fahren"
    ],
    "en": [
      "en:x27:idiom:fly-off-handle",
      "fly off the handle"
    ],
    "ru": [
      "ru-ex-idiom-x27-vyyti-iz-sebya",
      "вы́йти из себя́"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-mit-dem-linken-fuss",
      "Mit dem linken Fuß zuerst aufstehen"
    ],
    "en": [
      "en:x27:idiom:wrong-side-of-bed",
      "get up on the wrong side of the bed"
    ],
    "ru": [
      "ru-ex-idiom-x27-vstat-ne-s-toy-nogi",
      "встать не с той ноги́"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-ein-dickes-fell",
      "Ein dickes Fell haben"
    ],
    "en": [
      "en:x27:idiom:thick-skin",
      "have thick skin"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-jemanden-um-den-finger",
      "Jemanden um den Finger wickeln"
    ],
    "ru": [
      "ru-ex-idiom-x27-obvesti-vokrug-paltsa",
      "обвести́ вокру́г па́льца"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-tacheles-reden",
      "Tacheles reden"
    ],
    "en": [
      "en:x27:idiom:talk-turkey",
      "speak your mind"
    ],
    "ru": [
      "ru-ex-idiom-x27-na-chistotu",
      "поговори́ть начистоту́"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-den-mund-fusselig",
      "Sich den Mund fusselig reden"
    ],
    "en": [
      "en:x27:idiom:blue-in-face",
      "until you’re blue in the face"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-auf-der-zunge",
      "Es liegt mir auf der Zunge"
    ],
    "en": [
      "en:x27:idiom:tip-of-tongue",
      "on the tip of my tongue"
    ],
    "ru": [
      "ru-ex-idiom-x27-vertitsya-na-yazyke",
      "верте́ться на языке́"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-um-den-heissen-kern",
      "Auf den Punkt kommen"
    ],
    "en": [
      "en:x27:idiom:cut-to-chase",
      "cut to the chase"
    ],
    "ru": [
      "ru-ex-idiom-x27-pereyti-k-delu",
      "перейти́ к де́лу"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-ins-rollen-bringen",
      "Etwas ins Rollen bringen"
    ],
    "en": [
      "en:x27:idiom:get-off-ground",
      "get something off the ground"
    ],
    "ru": [
      "ru-ex-idiom-x27-sdvinut-s-mertvoy",
      "сдви́нуть с мёртвой то́чки"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-ueber-stunden-klagen",
      "Auf Hochtouren laufen"
    ],
    "en": [
      "en:x27:idiom:in-full-swing",
      "in full swing"
    ],
    "ru": [
      "ru-ex-idiom-x27-na-polnuyu-katushku",
      "рабо́тать на по́лную кату́шку"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-hand-in-hand",
      "Hand in Hand gehen"
    ],
    "ru": [
      "ru-ex-idiom-x27-ruka-ob-ruku",
      "идти́ рука́ о́б руку"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-schritt-fuer-schritt",
      "Schritt für Schritt vorankommen"
    ],
    "ru": [
      "ru-ex-idiom-x27-shag-za-shagom",
      "шаг за ша́гом"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-eine-extra-meile",
      "Den Bogen überspannen"
    ],
    "ru": [
      "ru-ex-idiom-x27-peregibat-palku",
      "перегиба́ть па́лку"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-in-der-klemme",
      "In der Klemme stecken"
    ],
    "en": [
      "en:x27:idiom:tight-spot",
      "in a tight spot"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-glueck-im-unglueck",
      "Glück im Unglück haben"
    ],
    "en": [
      "en:x27:idiom:silver-lining",
      "every cloud has a silver lining"
    ],
    "ru": [
      "ru-ex-idiom-x27-net-huda-bez-dobra",
      "нет ху́да без добра́"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-auf-messers-schneide",
      "Auf Messers Schneide stehen"
    ],
    "en": [
      "en:x27:idiom:knife-edge",
      "on a knife-edge"
    ],
    "ru": [
      "ru-ex-idiom-x27-na-voloske",
      "висе́ть на волоске́"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-im-dunkeln-tappen",
      "Im Dunkeln tappen"
    ],
    "en": [
      "en:x27:idiom:in-the-dark",
      "in the dark"
    ],
    "ru": [
      "ru-ex-idiom-x27-brodit-v-potemkah",
      "броди́ть в потёмках"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-auf-nummer-sicher",
      "Auf Nummer sicher gehen"
    ],
    "en": [
      "en:x27:idiom:play-it-safe",
      "play it safe"
    ],
    "ru": [
      "ru-ex-idiom-x27-podstrakhovatsya",
      "подстрахова́ться на вся́кий слу́чай"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-zwei-mal-ueberlegen",
      "Sich etwas zweimal überlegen"
    ],
    "en": [
      "en:x27:idiom:think-twice",
      "think twice"
    ],
    "ru": [
      "ru-ex-idiom-x27-sem-raz-otmer",
      "семь раз отме́рь, оди́н раз отре́жь"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-ins-gewissen-reden",
      "Auf eigene Faust handeln"
    ],
    "ru": [
      "ru-ex-idiom-x27-na-svoy-strah",
      "на свой страх и риск"
    ]
  },
  {
    "de": [
      "exp-idiom-x27-ein-auge-zudruecken",
      "Ein Auge zudrücken"
    ],
    "en": [
      "en:x27:idiom:turn-blind-eye",
      "turn a blind eye"
    ],
    "ru": [
      "ru-ex-idiom-x27-zakryt-glaza",
      "закры́ть глаза́ на что́-то"
    ]
  },
  {
    "de": [
      "exp-day-x27-echt-gesagt",
      "Du sagst es!"
    ],
    "en": [
      "en:x27:ev:tell-me-about-it",
      "Tell me about it!"
    ],
    "ru": [
      "ru-ex-ev-x27-i-ne-govori",
      "И не говори́!"
    ]
  },
  {
    "de": [
      "exp-day-x27-kaum-zu-glauben",
      "Kaum zu glauben!"
    ],
    "en": [
      "en:x27:ev:hard-to-believe",
      "Hard to believe!"
    ],
    "ru": [
      "ru-ex-ev-x27-trudno-poverit",
      "Тру́дно пове́рить!"
    ]
  },
  {
    "de": [
      "exp-day-x27-mach-sachen",
      "Ach was!"
    ],
    "en": [
      "en:x27:ev:youre-kidding",
      "You’re kidding!"
    ],
    "ru": [
      "ru-ex-ev-x27-ne-mozhet-byt",
      "Не мо́жет быть!"
    ]
  },
  {
    "de": [
      "exp-day-x27-hab-ich-mir-gedacht",
      "Das habe ich mir schon gedacht."
    ],
    "en": [
      "en:x27:ev:i-thought-as-much",
      "I thought as much."
    ],
    "ru": [
      "ru-ex-ev-x27-ya-tak-i-dumal",
      "Я так и ду́мал!"
    ]
  },
  {
    "de": [
      "exp-day-x27-moment-mal",
      "Moment mal!"
    ],
    "en": [
      "en:x27:ev:hang-on",
      "Hang on a second."
    ],
    "ru": [
      "ru-ex-ev-x27-podozhdi-sekundu",
      "Подожди́ секу́нду."
    ]
  },
  {
    "de": [
      "exp-day-x27-meiner-ansicht-nach",
      "Meiner Meinung nach …"
    ],
    "en": [
      "en:x27:ev:in-my-view",
      "In my view, …"
    ],
    "ru": [
      "ru-ex-ev-x27-na-moy-vzglyad",
      "По моему́ мне́нию, …"
    ]
  },
  {
    "de": [
      "exp-day-x27-bin-ganz-deiner-meinung",
      "Da bin ich ganz deiner Meinung."
    ],
    "ru": [
      "ru-ex-ev-x27-polnostyu-soglasen",
      "По́лностью согла́сен (согла́сна)."
    ]
  },
  {
    "de": [
      "exp-day-x27-da-bin-ich-skeptisch",
      "Da bin ich eher skeptisch."
    ],
    "en": [
      "en:x27:ev:im-not-sure-about-that",
      "I’m not so sure about that."
    ],
    "ru": [
      "ru-ex-ev-x27-somnevayus",
      "Что-то я сомнева́юсь."
    ]
  },
  {
    "de": [
      "exp-day-x27-auf-keinen-fall",
      "Auf keinen Fall!"
    ],
    "ru": [
      "ru-ex-ev-x27-ni-v-koem-sluchae",
      "Ни в ко́ем слу́чае!"
    ]
  },
  {
    "de": [
      "exp-day-x27-abgemacht",
      "Abgemacht!"
    ],
    "en": [
      "en:x27:ev:deal",
      "Deal!"
    ]
  },
  {
    "de": [
      "exp-day-x27-ich-gebe-bescheid",
      "Ich gebe dir Bescheid."
    ],
    "ru": [
      "ru-ex-ev-x27-day-znat",
      "Дай знать."
    ]
  },
  {
    "de": [
      "exp-day-x27-ich-bin-unterwegs",
      "Ich bin schon unterwegs."
    ],
    "ru": [
      "ru-ex-ev-x27-ya-uzhe-v-puti",
      "Я уже́ в пути́."
    ]
  },
  {
    "de": [
      "exp-day-x27-bis-morgen",
      "Bis morgen!"
    ],
    "en": [
      "en:x27:ev:see-you-tomorrow",
      "See you tomorrow!"
    ],
    "ru": [
      "ru-ex-ev-x27-do-zavtra",
      "До за́втра!"
    ]
  },
  {
    "de": [
      "exp-day-x27-halb-so-schlimm",
      "Das ist halb so schlimm."
    ],
    "en": [
      "en:x27:ev:could-be-worse",
      "It could be worse."
    ],
    "ru": [
      "ru-ex-ev-x27-byvaet-huzhe",
      "Быва́ет и ху́же."
    ]
  },
  {
    "de": [
      "exp-day-x27-alles-wird-gut",
      "Das wird schon wieder."
    ],
    "en": [
      "en:x27:ev:itll-turn-out-fine",
      "It’ll turn out fine."
    ],
    "ru": [
      "ru-ex-ev-x27-vsyo-budet-horosho",
      "Всё бу́дет хорошо́."
    ]
  },
  {
    "de": [
      "exp-day-x27-kein-grund-zur-sorge",
      "Kein Grund zur Sorge."
    ],
    "en": [
      "en:x27:ev:nothing-to-worry-about",
      "Nothing to worry about."
    ],
    "ru": [
      "ru-ex-ev-x27-net-povoda-dlya",
      "Нет по́вода для волне́ния."
    ]
  },
  {
    "de": [
      "exp-day-x27-nimm-dir-zeit",
      "Lass dir ruhig Zeit."
    ],
    "ru": [
      "ru-ex-ev-x27-ne-toropis",
      "Не торопи́сь."
    ]
  },
  {
    "de": [
      "exp-day-x27-schoenes-wochenende",
      "Schönes Wochenende!"
    ],
    "en": [
      "en:x27:ev:have-a-nice-weekend",
      "Have a nice weekend!"
    ],
    "ru": [
      "ru-ex-ev-x27-horoshih-vyhodnyh",
      "Хоро́ших выходны́х!"
    ]
  },
  {
    "de": [
      "exp-day-x27-guten-appetit",
      "Guten Appetit!"
    ],
    "en": [
      "en:x27:ev:enjoy-your-meal",
      "Enjoy your meal!"
    ],
    "ru": [
      "ru-ex-ev-x27-priyatnogo-appetita",
      "Прия́тного аппети́та!"
    ]
  },
  {
    "de": [
      "exp-day-x27-auf-wiedersehen",
      "Mach’s gut!"
    ],
    "en": [
      "en:x27:ev:take-care",
      "Take care!"
    ],
    "ru": [
      "ru-ex-ev-x27-beregi-sebya",
      "Береги́ себя́!"
    ]
  },
  {
    "de": [
      "exp-day-x27-herzlichen-glueckwunsch",
      "Herzlichen Glückwunsch!"
    ],
    "en": [
      "en:x27:ev:congratulations",
      "Congratulations!"
    ]
  },
  {
    "de": [
      "c1-x27-untermauern",
      "untermauern"
    ],
    "ru": [
      "ru-x27-podkreplyat",
      "подкрепля́ть"
    ]
  },
  {
    "de": [
      "pro-x27-steuernummer",
      "Steuernummer"
    ],
    "ru": [
      "ru-x27-pro-inn",
      "ИНН"
    ]
  },
  {
    "de": [
      "pro-x27-verwarnung",
      "Verwarnung"
    ],
    "ru": [
      "ru-x27-pro-vigovor",
      "вы́говор"
    ]
  },
  {
    "de": [
      "pro-x27-aufstiegschance",
      "Aufstiegschance"
    ],
    "ru": [
      "ru-x27-pro-karyernyy-rost",
      "карье́рный рост"
    ]
  },
  {
    "en": [
      "en:x27:matchstick",
      "matchstick"
    ],
    "ru": [
      "ru-w4-spichka",
      "спи́чка"
    ]
  },
  {
    "en": [
      "en:x27:polite",
      "polite"
    ],
    "ru": [
      "ru-x27-vezhlivyy",
      "ве́жливый"
    ]
  },
  {
    "de": [
      "b1-x27-dankbar",
      "dankbar"
    ],
    "en": [
      "en:x27:grateful",
      "grateful"
    ]
  },
  {
    "de": [
      "b1-x27-vorbild",
      "Vorbild"
    ],
    "en": [
      "en:x27:role-model",
      "role model"
    ]
  },
  {
    "de": [
      "b1-x27-feiertag",
      "Feiertag"
    ],
    "en": [
      "en:x27:public-holiday",
      "public holiday"
    ]
  },
  {
    "en": [
      "en:x27:bandage",
      "bandage"
    ],
    "ru": [
      "ru-x27-bint",
      "бинт"
    ]
  },
  {
    "de": [
      "b2-x27-entsorgen",
      "entsorgen"
    ],
    "en": [
      "en:x27:dispose",
      "dispose"
    ]
  },
  {
    "en": [
      "en:x27:self-esteem",
      "self-esteem"
    ],
    "ru": [
      "ru-content26-psy-samoocenka",
      "самооце́нка"
    ]
  }
]);

/* === Content expansion Wave 2 (2026-11-27): cross-language sense links (167) === */
GT.link([
  {
    "de": [
      "c1-w2-einwand",
      "Gegenargument"
    ],
    "en": [
      "en:w2:counterargument",
      "counterargument"
    ],
    "ru": [
      "ru-w2-kontrargument",
      "контраргуме́нт"
    ]
  },
  {
    "de": [
      "c1-w2-kernpunkt",
      "Kernpunkt"
    ],
    "en": [
      "en:w2:crux",
      "crux"
    ]
  },
  {
    "de": [
      "c1-w2-ausgangslage",
      "Ausgangslage"
    ],
    "en": [
      "en:w2:baseline",
      "baseline"
    ]
  },
  {
    "de": [
      "c1-w2-spannungsfeld",
      "Spannungsfeld"
    ],
    "ru": [
      "ru-w4-konflikt-interesov",
      "конфли́кт интере́сов"
    ]
  },
  {
    "de": [
      "c1-w2-hervorheben",
      "herausstellen"
    ],
    "en": [
      "en:it4:highlight",
      "highlight"
    ]
  },
  {
    "de": [
      "c1-w2-einraeumen",
      "einräumen"
    ],
    "en": [
      "en:w2:concede",
      "concede"
    ],
    "ru": [
      "ru-r-zna-priznavat",
      "признава́ть"
    ]
  },
  {
    "de": [
      "c1-w2-triftig",
      "triftig"
    ],
    "en": [
      "en:x27:valid",
      "valid"
    ],
    "ru": [
      "ru-w2-veskiy",
      "ве́ский"
    ]
  },
  {
    "de": [
      "c1-w2-schluessig",
      "schlüssig"
    ],
    "en": [
      "en:content26:c1-coherent",
      "coherent"
    ],
    "ru": [
      "ru-content26-c1-posledovatelny",
      "после́довательный"
    ]
  },
  {
    "de": [
      "c1-w2-maßgeblich",
      "maßgeblich"
    ],
    "en": [
      "en:decisive:adj:main",
      "decisive"
    ]
  },
  {
    "de": [
      "c1-w2-vorlaeufig",
      "vorläufig"
    ],
    "ru": [
      "ru-w2-predvaritelnyy",
      "предвари́тельный"
    ]
  },
  {
    "de": [
      "r-legen-belegen",
      "belegen"
    ],
    "en": [
      "en:w2:substantiate",
      "substantiate"
    ]
  },
  {
    "de": [
      "pro-new-entkraeften",
      "entkräften"
    ],
    "en": [
      "en:w2:dispel",
      "dispel"
    ],
    "ru": [
      "ru-w2-rasseyat-somneniya",
      "рассе́ивать"
    ]
  },
  {
    "de": [
      "c1-x27-relativieren",
      "relativieren"
    ],
    "en": [
      "en:w2:qualify",
      "qualify"
    ],
    "ru": [
      "ru-w2-smyagchat-tezis",
      "огова́ривать"
    ]
  },
  {
    "de": [
      "c1-x27-stichhaltig",
      "stichhaltig"
    ],
    "en": [
      "en:w2:cogent",
      "cogent"
    ],
    "ru": [
      "ru-pro4-ubeditelny",
      "убеди́тельный"
    ]
  },
  {
    "de": [
      "c1-x27-unabdingbar",
      "unabdingbar"
    ],
    "en": [
      "en:w2:indispensable",
      "indispensable"
    ]
  },
  {
    "de": [
      "b2-x27-vermutung",
      "Vermutung"
    ],
    "en": [
      "en:w2:arbitrary",
      "conjecture"
    ]
  },
  {
    "en": [
      "en:w2:tentative",
      "tentative"
    ],
    "ru": [
      "ru-pro5-orientirovochny",
      "ориентиро́вочный"
    ]
  },
  {
    "en": [
      "en:w2:inadvertently",
      "inadvertently"
    ],
    "ru": [
      "ru-w2-neprednamerenno",
      "непреднаме́ренно"
    ]
  },
  {
    "de": [
      "b2-umwelt-artenvielfalt",
      "Artenvielfalt"
    ],
    "en": [
      "en:w2:biodiversity",
      "biodiversity"
    ]
  },
  {
    "de": [
      "b2-umwelt-waermedaemmung",
      "Wärmedämmung"
    ],
    "en": [
      "en:w2:insulation",
      "insulation"
    ],
    "ru": [
      "ru-x27-uteplenie",
      "утепле́ние"
    ]
  },
  {
    "en": [
      "en:w2:subsidy",
      "subsidy"
    ],
    "ru": [
      "ru-x27-subsidiya",
      "субси́дия"
    ]
  },
  {
    "de": [
      "r-setzen-durchsetzen",
      "durchsetzen"
    ],
    "en": [
      "en:w2:enforce",
      "enforce"
    ]
  },
  {
    "de": [
      "b1-auth-anmeldung",
      "Anmeldung"
    ],
    "en": [
      "en:w2:residence-registration",
      "address registration"
    ],
    "ru": [
      "ru-x27-pro-registratsiya-adresa",
      "регистра́ция по ме́сту жи́тельства"
    ]
  },
  {
    "de": [
      "pro-b5-apostille",
      "Apostille"
    ],
    "en": [
      "en:w2:official-stamp",
      "apostille"
    ],
    "ru": [
      "ru-x27-pro-apostil",
      "апости́ль"
    ]
  },
  {
    "en": [
      "en:w2:municipality",
      "municipality"
    ],
    "ru": [
      "ru-x27-pro-munitsipalitet",
      "муниципалите́т"
    ]
  },
  {
    "de": [
      "b1-auth-sachbearbeiter",
      "Sachbearbeiter"
    ],
    "en": [
      "en:w2:counter-clerk",
      "caseworker"
    ]
  },
  {
    "en": [
      "en:w2:certify",
      "certify"
    ],
    "ru": [
      "ru-w2-pro-udostoveryat",
      "удостоверя́ть"
    ]
  },
  {
    "de": [
      "b2-x27-verpflichtend",
      "verpflichtend"
    ],
    "en": [
      "en:w2:mandatory",
      "mandatory"
    ],
    "ru": [
      "ru-pro4-obyazatelny",
      "обяза́тельный"
    ]
  },
  {
    "de": [
      "b1-home-treppenhaus",
      "Treppenhaus"
    ],
    "en": [
      "en:w2:stairwell",
      "stairwell"
    ],
    "ru": [
      "ru-r-ezd-podezd",
      "подъе́зд"
    ]
  },
  {
    "de": [
      "b2-ges-krankschreibung",
      "Krankschreibung"
    ],
    "en": [
      "en:w2:sick-note",
      "sick note"
    ]
  },
  {
    "en": [
      "en:w2:reassign",
      "mentoring"
    ],
    "ru": [
      "ru-x27-nastavnichestvo",
      "наста́вничество"
    ]
  },
  {
    "en": [
      "en:it3:benchmark",
      "benchmark"
    ],
    "ru": [
      "ru-w2-kriteriy",
      "крите́рий"
    ]
  },
  {
    "de": [
      "c1-x27-schlussfolgerung",
      "Schlussfolgerung"
    ],
    "ru": [
      "ru-w2-vyvod",
      "умозаключе́ние"
    ]
  },
  {
    "de": [
      "r-lassen-zulassen",
      "zulassen"
    ],
    "ru": [
      "ru-w2-priznavat-ustupku",
      "допуска́ть"
    ]
  },
  {
    "de": [
      "r-stellen-aufstellen",
      "aufstellen"
    ],
    "ru": [
      "ru-w2-vydvigat",
      "выдвига́ть"
    ]
  },
  {
    "de": [
      "pro-b5-anfechten",
      "anfechten"
    ],
    "ru": [
      "ru-w2-stavit-pod-somnenie",
      "оспа́ривать"
    ]
  },
  {
    "de": [
      "pro-new-zusammenfassen",
      "zusammenfassen"
    ],
    "en": [
      "en:pro3:summarise",
      "summarise"
    ],
    "ru": [
      "ru-w2-podytozhivat",
      "подыто́живать"
    ]
  },
  {
    "en": [
      "en:x27:untenable",
      "untenable"
    ],
    "ru": [
      "ru-w2-nesostoyatelnyy",
      "несостоя́тельный"
    ]
  },
  {
    "de": [
      "b2-ges-vorsorgeuntersuchung",
      "Vorsorgeuntersuchung"
    ],
    "ru": [
      "ru-w2-profilaktika",
      "диспансериза́ция"
    ]
  },
  {
    "de": [
      "b1-health-therapie",
      "Therapie"
    ],
    "ru": [
      "ru-w2-immunitet",
      "терапи́я"
    ]
  },
  {
    "de": [
      "b2-m2-zollkontrolle",
      "Zollkontrolle"
    ],
    "ru": [
      "ru-w2-tamozhennyy-kontrol",
      "тамо́женный контро́ль"
    ]
  },
  {
    "de": [
      "pro-w2-salvatorische-klausel",
      "Vertragsbruch"
    ],
    "en": [
      "en:pro5:breach-of-contract",
      "breach of contract"
    ]
  },
  {
    "de": [
      "pro-w2-verjaehrungsfrist",
      "Verjährungsfrist"
    ],
    "ru": [
      "ru-content26-contract-davnost",
      "срок исково́й да́вности"
    ]
  },
  {
    "de": [
      "pro-w2-lizenzvertrag",
      "Lizenzvertrag"
    ],
    "en": [
      "en:w2:pro:licensing-agreement",
      "licensing agreement"
    ],
    "ru": [
      "ru-x27-pro-litsenzionnyy-dogovor",
      "лицензио́нный догово́р"
    ]
  },
  {
    "de": [
      "pro-w2-abmahnung-ip",
      "Vervielfältigung"
    ],
    "en": [
      "en:reproduction:n:main",
      "reproduction"
    ]
  },
  {
    "de": [
      "pro-w2-strafverteidiger",
      "Strafverteidiger"
    ],
    "ru": [
      "ru-w2-pro-zashchitnik",
      "адвока́т по уголо́вным дела́м"
    ]
  },
  {
    "de": [
      "pro-w2-hinweisgeber",
      "Hinweisgeber"
    ],
    "en": [
      "en:pro5:whistleblower",
      "whistleblower"
    ]
  },
  {
    "de": [
      "pro-w2-geschaeftsfuehrer",
      "Geschäftsführer"
    ],
    "en": [
      "en:w2:pro:managing-director",
      "managing director"
    ]
  },
  {
    "de": [
      "pro-w2-ueberbuchung",
      "Überbuchung"
    ],
    "en": [
      "en:pro6:overbooking",
      "overbooking"
    ],
    "ru": [
      "ru-w2-pro-overbuking",
      "избыто́чное брони́рование"
    ]
  },
  {
    "de": [
      "pro-w2-unvertraeglichkeit",
      "Beilage"
    ],
    "en": [
      "en:w2:pro:dietary-requirement",
      "side dish"
    ],
    "ru": [
      "ru-w-garnir",
      "гарни́р"
    ]
  },
  {
    "de": [
      "pro-w2-kuechenbrigade",
      "Küchenbrigade"
    ],
    "en": [
      "en:pro6:kitchen-brigade",
      "kitchen brigade"
    ]
  },
  {
    "de": [
      "pro-w2-abkassieren",
      "abkassieren"
    ],
    "en": [
      "en:w2:pro:settle-the-bill",
      "settle the bill"
    ]
  },
  {
    "de": [
      "pro-w2-zimmerkategorie",
      "Schlüsselkarte"
    ],
    "ru": [
      "ru-w2-pro-klyuch-karta",
      "электронная ка́рта-клю́ч"
    ]
  },
  {
    "de": [
      "pro-w2-tagesgericht",
      "Tagesmenü"
    ],
    "en": [
      "en:w2:pro:corkage-fee",
      "set menu"
    ]
  },
  {
    "de": [
      "pro-b5-satzung",
      "Satzung"
    ],
    "en": [
      "en:w2:pro:articles-of-association",
      "bylaws"
    ]
  },
  {
    "de": [
      "pro-b5-handelsregister",
      "Handelsregister"
    ],
    "en": [
      "en:w2:pro:commercial-register",
      "commercial register"
    ]
  },
  {
    "de": [
      "pro-b5-vertragsstrafe",
      "Vertragsstrafe"
    ],
    "en": [
      "en:w2:pro:contractual-penalty",
      "contractual penalty"
    ]
  },
  {
    "en": [
      "en:w2:pro:binding",
      "legally binding"
    ],
    "ru": [
      "ru-w2-pro-yuridicheski-obyazyvayushchiy",
      "юриди́чески обя́зывающий"
    ]
  },
  {
    "de": [
      "pro-b5-lizenzgebuehr",
      "Lizenzgebühr"
    ],
    "en": [
      "en:w2:pro:public-domain",
      "royalty fee"
    ]
  },
  {
    "en": [
      "en:w2:pro:proprietary",
      "proprietary"
    ],
    "ru": [
      "ru-w2-pro-okhranyaemyy-zakonom",
      "проприета́рный"
    ]
  },
  {
    "de": [
      "pro-b5-bewaehrungsstrafe",
      "Bewährungsstrafe"
    ],
    "en": [
      "en:w2:pro:suspended-sentence",
      "suspended sentence"
    ],
    "ru": [
      "ru-w2-pro-uslovnyy-srok",
      "усло́вный срок"
    ]
  },
  {
    "en": [
      "en:w2:pro:plea",
      "testimony"
    ],
    "ru": [
      "ru-content26-crime-testimony",
      "свиде́тельские показа́ния"
    ]
  },
  {
    "de": [
      "b2-m3-gepaeckaufbewahrung",
      "Gepäckaufbewahrung"
    ],
    "en": [
      "en:w2:pro:late-checkout",
      "luggage storage"
    ]
  },
  {
    "de": [
      "pro-b6-kurtaxe",
      "Kurtaxe"
    ],
    "en": [
      "en:w2:pro:tourist-tax",
      "tourist tax"
    ]
  },
  {
    "de": [
      "pro-b6-tagesgericht",
      "Tagesgericht"
    ],
    "en": [
      "en:w2:pro:daily-special",
      "daily special"
    ],
    "ru": [
      "ru-content26-gastro-dish",
      "блю́до дня"
    ]
  },
  {
    "en": [
      "en:w2:pro:waiting-staff",
      "waiting staff"
    ],
    "ru": [
      "ru-w2-pro-komanda-zala",
      "обслу́живающий персона́л"
    ]
  },
  {
    "de": [
      "pro-b5-vertragsklausel",
      "Vertragsklausel"
    ],
    "ru": [
      "ru-w2-pro-punkt-dogovora",
      "пункт догово́ра"
    ]
  },
  {
    "de": [
      "pro-b5-hoehere-gewalt",
      "höhere Gewalt"
    ],
    "en": [
      "en:pro5:force-majeure",
      "force majeure"
    ],
    "ru": [
      "ru-w2-pro-fors-mazhor",
      "форс-мажо́р"
    ]
  },
  {
    "de": [
      "pro-b6-gewaehrleistungsfrist",
      "Gewährleistungsfrist"
    ],
    "ru": [
      "ru-w2-pro-garantiynyy-srok",
      "гаранти́йный срок"
    ]
  },
  {
    "de": [
      "b1-auth-verlaengern",
      "verlängern"
    ],
    "ru": [
      "ru-w2-pro-prolongirovat",
      "пролонги́ровать"
    ]
  },
  {
    "de": [
      "pro-b6-frachtbrief",
      "Frachtbrief"
    ],
    "ru": [
      "ru-w2-pro-nakladnaya-tovarnaya",
      "това́рная накладна́я"
    ]
  },
  {
    "de": [
      "pro-b6-zollabfertigung",
      "Zollabfertigung"
    ],
    "en": [
      "en:pro6:customs-clearance",
      "customs clearance"
    ],
    "ru": [
      "ru-w2-pro-rastamozhka",
      "тамо́женная очи́стка"
    ]
  },
  {
    "en": [
      "en:pro6:consignment",
      "consignment"
    ],
    "ru": [
      "ru-w2-pro-partiya-tovara",
      "па́ртия това́ра"
    ]
  },
  {
    "de": [
      "telc26-versand",
      "Versand"
    ],
    "en": [
      "en:telc26:versand",
      "dispatch"
    ],
    "ru": [
      "ru-w2-pro-otgruzka",
      "отгру́зка"
    ]
  },
  {
    "en": [
      "en:x27:shelf-life",
      "shelf life"
    ],
    "ru": [
      "ru-w2-pro-srok-khraneniya",
      "срок реализа́ции"
    ]
  },
  {
    "de": [
      "b1-authorities-behoerde",
      "Behörde"
    ],
    "ru": [
      "ru-w2-pro-vedomstvo",
      "инста́нция"
    ]
  },
  {
    "de": [
      "r-tragen-antrag",
      "Antrag"
    ],
    "ru": [
      "ru-w2-pro-khodataystvo",
      "ходата́йство"
    ]
  },
  {
    "de": [
      "pro-m4-zustaendigkeit",
      "Zuständigkeit"
    ],
    "en": [
      "en:pro5:jurisdiction",
      "jurisdiction"
    ],
    "ru": [
      "ru-w2-pro-podvedomstvennost",
      "юрисди́кция"
    ]
  },
  {
    "de": [
      "b1-food-trinkgeld",
      "Trinkgeld"
    ],
    "ru": [
      "ru-w2-pro-chayovye",
      "чаевы́е"
    ]
  },
  {
    "de": [
      "pro-b6-anrichten",
      "anrichten"
    ],
    "ru": [
      "ru-w2-pro-servirovat",
      "сервирова́ть"
    ]
  },
  {
    "de": [
      "b2-m3-uebergabeprotokoll",
      "Übergabeprotokoll"
    ],
    "ru": [
      "ru-w2-pro-akt-priema",
      "протоко́л переда́чи"
    ]
  },
  {
    "de": [
      "pro-b5-untersuchungshaft",
      "Untersuchungshaft"
    ],
    "en": [
      "en:pro5:remand",
      "remand"
    ],
    "ru": [
      "ru-w2-pro-soderzhanie-pod-strazhey",
      "заключе́ние под стра́жу"
    ]
  },
  {
    "en": [
      "en:investigate:v:main",
      "investigate"
    ],
    "ru": [
      "ru-w2-pro-rassledovat",
      "рассле́довать"
    ]
  },
  {
    "de": [
      "r-sprechen-freisprechen",
      "freisprechen"
    ],
    "ru": [
      "ru-w2-pro-opravdat",
      "опра́вдывать"
    ]
  },
  {
    "de": [
      "pro-b6-schichtuebergabe",
      "Schichtübergabe"
    ],
    "en": [
      "en:pro6:shift-handover",
      "shift handover"
    ],
    "ru": [
      "ru-w2-pro-peredacha-smeny",
      "переда́ча сме́ны"
    ]
  },
  {
    "de": [
      "r2-machen-base",
      "machen"
    ],
    "en": [
      "en:vf:make",
      "make"
    ],
    "ru": [
      "ru-r-del-delat",
      "де́лать"
    ]
  },
  {
    "de": [
      "r2-druecken-ausdruecken",
      "ausdrücken"
    ],
    "en": [
      "en:express:v:main",
      "express"
    ]
  },
  {
    "de": [
      "r2-druecken-ausdruck",
      "Ausdruck"
    ],
    "en": [
      "en:expression:n:main",
      "expression"
    ]
  },
  {
    "de": [
      "r2-druecken-eindruck",
      "Eindruck"
    ],
    "ru": [
      "ru-content26-leisure-vpechatlenie",
      "впечатле́ние"
    ]
  },
  {
    "de": [
      "r2-denken-base",
      "denken"
    ],
    "ru": [
      "ru-content26-root-dumat",
      "ду́мать"
    ]
  },
  {
    "de": [
      "r2-denken-nachdenken",
      "nachdenken"
    ],
    "ru": [
      "ru-content26-root-zadumyvatsya",
      "заду́мываться"
    ]
  },
  {
    "de": [
      "r2-denken-bedenken",
      "bedenken"
    ],
    "en": [
      "en:consider:v:main",
      "consider"
    ]
  },
  {
    "de": [
      "r2-denken-ueberdenken",
      "überdenken"
    ],
    "en": [
      "en:reconsider:v:main",
      "reconsider"
    ],
    "ru": [
      "ru-r-smotr-peresmatrivat",
      "пересма́тривать"
    ]
  },
  {
    "de": [
      "r2-denken-ausdenken",
      "ausdenken"
    ],
    "ru": [
      "ru-content26-root-pridumyvat",
      "приду́мывать"
    ]
  },
  {
    "de": [
      "r2-sagen-base",
      "sagen"
    ],
    "ru": [
      "ru-r-govor-govorit",
      "говори́ть"
    ]
  },
  {
    "de": [
      "r2-sagen-absagen",
      "absagen"
    ],
    "ru": [
      "ru-content26-root-otmenyat",
      "отменя́ть"
    ]
  },
  {
    "de": [
      "r2-sagen-zusagen",
      "zusagen"
    ],
    "en": [
      "en:confirm:v:main",
      "confirm"
    ]
  },
  {
    "de": [
      "r2-sagen-aussagen",
      "aussagen"
    ],
    "en": [
      "en:pro5:testify",
      "testify"
    ]
  },
  {
    "de": [
      "r2-sagen-besagen",
      "besagen"
    ],
    "en": [
      "en:pro5:stipulate",
      "stipulate"
    ]
  },
  {
    "de": [
      "r2-werfen-wegwerfen",
      "wegwerfen"
    ],
    "en": [
      "en:pro3:discard",
      "discard"
    ]
  },
  {
    "de": [
      "r2-schneiden-base",
      "schneiden"
    ],
    "en": [
      "en:x27:vf:cut",
      "cut"
    ],
    "ru": [
      "ru-r28-rez-rezat",
      "ре́зать"
    ]
  },
  {
    "de": [
      "r2-schneiden-abschneiden",
      "abschneiden"
    ],
    "ru": [
      "ru-r28-rez-otrezat",
      "отре́зать"
    ]
  },
  {
    "de": [
      "r2-schneiden-ausschneiden",
      "ausschneiden"
    ],
    "ru": [
      "ru-r28-rez-vyrezat",
      "вы́резать"
    ]
  },
  {
    "de": [
      "r2-schneiden-schnitt",
      "Schnitt"
    ],
    "ru": [
      "ru-r28-rez-razrez",
      "разре́з"
    ]
  },
  {
    "de": [
      "r2-teilen-mitteilen",
      "mitteilen"
    ],
    "en": [
      "en:inform:v:main",
      "inform"
    ]
  },
  {
    "de": [
      "r2-teilen-verteilen",
      "verteilen"
    ],
    "ru": [
      "ru-r-da-razdavat",
      "раздава́ть"
    ]
  },
  {
    "de": [
      "r2-teilen-aufteilen",
      "aufteilen"
    ],
    "ru": [
      "ru-r-bit-razbivat",
      "разбива́ть"
    ]
  },
  {
    "de": [
      "r2-teilen-beurteilen",
      "beurteilen"
    ],
    "en": [
      "en:evaluate:v:main",
      "evaluate"
    ],
    "ru": [
      "ru-pro4-otsenivat",
      "оце́нивать"
    ]
  },
  {
    "de": [
      "r2-hoeren-base",
      "hören"
    ],
    "ru": [
      "ru-r28-slysh-slyshat",
      "слы́шать"
    ]
  },
  {
    "de": [
      "r2-hoeren-gehoer",
      "Gehör"
    ],
    "ru": [
      "ru-r28-slysh-sluh",
      "слух"
    ]
  },
  {
    "de": [
      "r2-hoeren-aufhoeren",
      "aufhören"
    ],
    "ru": [
      "ru-r28-stan-perestat",
      "переста́ть"
    ]
  },
  {
    "de": [
      "r-stehen-aufstehen",
      "aufstehen"
    ],
    "ru": [
      "ru-r28-stan-vstat",
      "встать"
    ]
  },
  {
    "de": [
      "b1-x27-besorgen",
      "besorgen"
    ],
    "ru": [
      "ru-r28-stan-dostat",
      "доста́ть"
    ]
  },
  {
    "de": [
      "r-ziehen-ziehen",
      "ziehen"
    ],
    "en": [
      "en:x27:vf:pull",
      "pull"
    ],
    "ru": [
      "ru-r28-tyan-tyanut",
      "тяну́ть"
    ]
  },
  {
    "de": [
      "r-ziehen-anziehen",
      "anziehen"
    ],
    "ru": [
      "ru-r28-tyan-prityanut",
      "притяну́ть"
    ]
  },
  {
    "en": [
      "en:postpone:v:main",
      "postpone"
    ],
    "ru": [
      "ru-r28-tyan-ottyanut",
      "оттяну́ть"
    ]
  },
  {
    "en": [
      "en:m4:tension",
      "tension"
    ],
    "ru": [
      "ru-r28-tyan-natyazhenie",
      "натяже́ние"
    ]
  },
  {
    "de": [
      "r-richten-berichten",
      "berichten"
    ],
    "ru": [
      "ru-r28-klad-dokladyvat",
      "докла́дывать"
    ]
  },
  {
    "de": [
      "b1-travel-verpassen",
      "verpassen"
    ],
    "ru": [
      "ru-r28-pusk-propuskat",
      "пропуска́ть"
    ]
  },
  {
    "de": [
      "r-geben-freigeben",
      "freigeben"
    ],
    "ru": [
      "ru-r28-pusk-vypuskat",
      "выпуска́ть"
    ]
  },
  {
    "de": [
      "b1-authorities-ausweis",
      "Ausweis"
    ],
    "ru": [
      "ru-r28-pusk-propusk",
      "про́пуск"
    ]
  },
  {
    "de": [
      "r-arbeit-arbeiten",
      "arbeiten"
    ],
    "en": [
      "en:x27:vf:work",
      "work"
    ],
    "ru": [
      "ru-r28-rabot-rabotat",
      "рабо́тать"
    ]
  },
  {
    "de": [
      "b1-x27-verdienen",
      "verdienen"
    ],
    "ru": [
      "ru-r28-rabot-zarabotat",
      "зарабо́тать"
    ]
  },
  {
    "de": [
      "pro-new-ueberarbeiten",
      "überarbeiten"
    ],
    "ru": [
      "ru-r28-rabot-pererabotat",
      "перерабо́тать"
    ]
  },
  {
    "en": [
      "en:pro3:refine",
      "refine"
    ],
    "ru": [
      "ru-r28-rabot-dorabotat",
      "дорабо́тать"
    ]
  },
  {
    "en": [
      "en:develop:v:main",
      "develop"
    ],
    "ru": [
      "ru-r28-rabot-razrabotat",
      "разрабо́тать"
    ]
  },
  {
    "en": [
      "en:vf:n:income",
      "income"
    ],
    "ru": [
      "ru-r28-rabot-zarabotok",
      "за́работок"
    ]
  },
  {
    "de": [
      "ch-w2-es-laesst-sich-nicht-leugnen",
      "Es lässt sich nicht leugnen, dass [X]."
    ],
    "en": [
      "en:w2:ch:there-is-no-denying",
      "There is no denying that [X]."
    ],
    "ru": [
      "ru-ch-w2-nelzya-ne-priznat",
      "Нельзя́ не призна́ть, что …"
    ]
  },
  {
    "de": [
      "ch-w2-alles-in-allem",
      "Alles in allem halte ich [X] für sinnvoll."
    ],
    "en": [
      "en:w2:ch:on-balance",
      "On balance, I’d argue that [X]."
    ]
  },
  {
    "de": [
      "ch-w2-man-muss-allerdings-bedenken",
      "Man muss allerdings bedenken, dass [X]."
    ],
    "en": [
      "en:w2:ch:its-worth-bearing-in-mind",
      "It’s worth bearing in mind that [X]."
    ],
    "ru": [
      "ru-ch-w2-imeet-smysl-uchityvat",
      "Сто́ит учи́тывать, что …"
    ]
  },
  {
    "de": [
      "ch-w2-da-ist-was-dran",
      "Da ist durchaus etwas dran."
    ],
    "en": [
      "en:w2:ch:fair-point",
      "That’s a fair point, though [X]."
    ],
    "ru": [
      "ru-ch-w2-v-etom-est-ratsionalnoe-zerno",
      "В э́том есть разу́мное зерно́."
    ]
  },
  {
    "de": [
      "ch-w2-dem-kann-ich-nur-zustimmen",
      "Dem kann ich nur uneingeschränkt zustimmen."
    ],
    "ru": [
      "ru-ch-w2-razdelyayu-vashu-pozitsiyu",
      "Я по́лностью разделяю ва́шу пози́цию."
    ]
  },
  {
    "de": [
      "ch-w2-mit-verlaub-sehe-ich-anders",
      "Bei allem Respekt, das sehe ich anders."
    ],
    "en": [
      "en:w2:ch:with-all-due-respect",
      "With all due respect, I see it differently."
    ],
    "ru": [
      "ru-ch-w2-pri-vsem-uvazhenii",
      "При всём уваже́нии, я с э́тим не согла́сен (согла́сна)."
    ]
  },
  {
    "de": [
      "ch-w2-in-diesem-punkt-stimme-zu",
      "In diesem Punkt gehen wir konform, aber [X]."
    ],
    "ru": [
      "ru-ch-w2-soglashus-s-ogovorkoy",
      "В це́лом да, но с одно́й огово́ркой: …"
    ]
  },
  {
    "de": [
      "ch-w2-das-würde-ich-so-nicht-unterschreiben",
      "Das würde ich so pauschal nicht unterschreiben."
    ],
    "en": [
      "en:w2:ch:wouldnt-go-so-far",
      "I wouldn’t go quite that far, because [X]."
    ]
  },
  {
    "de": [
      "ch-w2-koennten-sie-das-naeher",
      "Könnten Sie das bitte etwas näher ausführen?"
    ],
    "en": [
      "en:w2:ch:could-you-elaborate",
      "Could you elaborate slightly on [X]?"
    ],
    "ru": [
      "ru-ch-w2-mozhno-po-podrobnee",
      "Не могли́ бы вы поясни́ть э́то на приме́ре?"
    ]
  },
  {
    "de": [
      "ch-w2-um-missverstaendnisse",
      "Um Missverständnisse auszuschließen: [X]"
    ],
    "en": [
      "en:w2:ch:just-to-avoid-ambiguity",
      "Just to avoid any ambiguity: [X]"
    ],
    "ru": [
      "ru-ch-w2-chtoby-isklyuchit-raznochteniya",
      "Что́бы не возни́кло недоразуме́ний: …"
    ]
  },
  {
    "de": [
      "ch-w2-heisst-das-im-klartext",
      "Heißt das im Klartext, dass [X]?"
    ],
    "en": [
      "en:w2:ch:am-i-right-in-thinking",
      "Am I right in thinking that [X]?"
    ],
    "ru": [
      "ru-ch-w2-pravilno-li-ya-ponyal",
      "Пра́вильно ли я по́нял(а), что …?"
    ]
  },
  {
    "de": [
      "ch-w2-entspricht-nicht-vereinbarung",
      "Das entspricht leider nicht unserer Vereinbarung."
    ],
    "ru": [
      "ru-ch-w2-eto-ne-sootvetstvuet",
      "Э́то не соотве́тствует на́шим договорённостям."
    ]
  },
  {
    "de": [
      "ch-w2-ich-bestehe-auf-nachbesserung",
      "Ich bestehe auf einer schnellen Nachbesserung."
    ],
    "ru": [
      "ru-ch-w2-prosim-ustranit-nedostatki",
      "Про́сим устрани́ть э́тот недостаток в кратча́йшие сро́ки."
    ]
  },
  {
    "de": [
      "ch-w2-trotz-mehrfacher-nachfrage",
      "Trotz mehrfacher Nachfrage habe ich noch keine Antwort erhalten."
    ],
    "ru": [
      "ru-ch-w2-nesmotrya-na-napominanie",
      "Несмотря́ на повторное обраще́ние, отве́та пока́ нет."
    ]
  },
  {
    "de": [
      "ch-w2-wir-suchen-nach-uebergangsloesung",
      "Wir arbeiten bereits an einer Übergangslösung."
    ],
    "en": [
      "en:w2:ch:working-on-workaround",
      "In the meantime, we’ve put a workaround in place."
    ],
    "ru": [
      "ru-ch-w2-my-ishchem-vremennoe-reshenie",
      "Мы сейча́с и́щем вре́менный обходно́й путь."
    ]
  },
  {
    "de": [
      "ch-w2-das-problem-ist-dringend",
      "Das Problem blockiert derzeit den gesamten Ablauf."
    ],
    "en": [
      "en:w2:ch:currently-blocked-by",
      "We’re currently blocked by [X]."
    ],
    "ru": [
      "ru-ch-w2-blokiruet-dalneyshuyu-rabotu",
      "Э́та оши́бка пока́ блоки́рует дальнейшую рабо́ту."
    ]
  },
  {
    "de": [
      "ch-w2-wir-muessen-ursache-pruefen",
      "Wir müssen zuerst prüfen, woran das liegt."
    ],
    "en": [
      "en:w2:ch:get-to-bottom-of",
      "We need to get to the bottom of why [X]."
    ],
    "ru": [
      "ru-ch-w2-nuzhno-ponyat-pervoprichinu",
      "Снача́ла ва́жно выясни́ть первопричи́ну сбо́я."
    ]
  },
  {
    "de": [
      "ch-w2-bleiben-wir-beim-thema",
      "Lass uns bitte kurz beim eigentlichen Thema bleiben."
    ],
    "ru": [
      "ru-ch-w2-vernemsya-k-glavnoy-teme",
      "Давайте вернёмся к основно́й те́ме пове́стки."
    ]
  },
  {
    "de": [
      "ch-w2-bleiben-sie-einen-moment-dran",
      "Bleiben Sie bitte einen Moment in der Leitung."
    ],
    "en": [
      "en:w2:ch:ill-put-you-through",
      "Hold the line, I’ll put you straight through."
    ],
    "ru": [
      "ru-ch-w2-podozhdite-na-linii-pozhaluysta",
      "Не кладите трубку, я сейчас переключу́ вас."
    ]
  },
  {
    "de": [
      "ch-w2-schoenen-feierabend-gewuenscht",
      "Ich wünsche dir einen schönen Feierabend!"
    ],
    "ru": [
      "ru-ch-w2-horoshego-otdyha-vecherom",
      "Желаю хоро́шего ве́чера по́сле рабо́ты!"
    ]
  },
  {
    "de": [
      "ch-w2-bin-im-plan-keine-blocker",
      "Ich liege im Plan und habe aktuell keine Blocker."
    ],
    "en": [
      "en:w2:ch:on-track-no-blockers",
      "Everything’s on track — no blockers on my side."
    ]
  },
  {
    "de": [
      "ch-w2-das-verhalten-ist-neu",
      "Dieses Verhalten tritt erst seit dem letzten Update auf."
    ],
    "en": [
      "en:w2:ch:regression-since-update",
      "This looks like a regression from yesterday’s deploy."
    ],
    "ru": [
      "ru-ch-w2-sboy-poyavilsya-posle-reliza",
      "Сбой возник сразу по́сле вчера́шнего рели́за."
    ]
  },
  {
    "de": [
      "ch-w2-habe-screenshot-und-logs-angehaengt",
      "Ich habe Screenshot und Log-Auszug ans Ticket gehängt."
    ],
    "ru": [
      "ru-ch-w2-prilozhil-skrinshot-i-logi",
      "Скриншо́т и фрагмент ло́га прикрепи́л к зада́че."
    ]
  },
  {
    "de": [
      "ch-w2-nach-cache-leeren-weg",
      "Nach dem Leeren des Caches war das Problem weg."
    ],
    "en": [
      "en:w2:ch:flushing-cache-resolved",
      "Clearing the cache resolved the glitch."
    ],
    "ru": [
      "ru-ch-w2-posle-ochistki-kesha-ok",
      "По́сле сброса кэша оши́бка исче́зла."
    ]
  },
  {
    "de": [
      "ch-w2-kannst-du-kurz-draufschauen",
      "Könntest du kurz auf meine Fehlermeldung schauen?"
    ],
    "en": [
      "en:w2:ch:second-pair-of-eyes",
      "Could I grab a second pair of eyes on this config?"
    ]
  },
  {
    "de": [
      "ch-w2-teilen-wir-kurz-bildschirm",
      "Sollen wir kurz den Bildschirm teilen?"
    ],
    "ru": [
      "ru-ch-w2-davay-rassharim-ekran",
      "Давай на пару мину́т расша́рим экра́н?"
    ]
  },
  {
    "de": [
      "ch-w2-welcher-zweig-ist-aktuell",
      "Welcher Branch ist dafür der richtige Ausgangspunkt?"
    ],
    "en": [
      "en:w2:ch:which-branch-base",
      "Which branch should I cut my feature branch from?"
    ],
    "ru": [
      "ru-ch-w2-ot-kakoy-vetki-otvetvitsya",
      "От како́й ве́тки сейчас пра́вильнее ответви́ться?"
    ]
  },
  {
    "de": [
      "ch-w2-uebersehe-hier-etwas",
      "Habe ich hier irgendeine Voraussetzung übersehen?"
    ],
    "ru": [
      "ru-ch-w2-ya-zdes-chto-to-upustil",
      "Подскажи́, я здесь ничего́ в настройках не упусти́л(а)?"
    ]
  },
  {
    "de": [
      "ch-w2-darf-ich-kurz-einhaken",
      "Darf ich an dieser Stelle kurz einhaken?"
    ],
    "en": [
      "en:w2:ch:can-i-chime-in",
      "May I chime in briefly before we move on?"
    ],
    "ru": [
      "ru-ch-w2-mozhno-korotko-vklinit-sya",
      "Мо́жно коро́ткое дополне́ние по э́тому пункту?"
    ]
  },
  {
    "de": [
      "ch-w2-halten-wir-das-als-aufgabe-fest",
      "Halten wir das direkt als To-do mit Besitzer fest."
    ],
    "ru": [
      "ru-ch-w2-zafiksiruem-zadachu-i-srok",
      "Давайте сра́зу зафикси́руем отве́тственного и срок."
    ]
  },
  {
    "en": [
      "en:w2:ch:how-did-weekend-go",
      "How did your weekend go? Get much rest?"
    ],
    "ru": [
      "ru-ch-vyhodnye",
      "Как провёл (провела́) выходны́е?"
    ]
  },
  {
    "en": [
      "en:w2:ch:where-do-we-draw-line",
      "Where exactly do we draw the line on scope?"
    ],
    "ru": [
      "ru-ch-w2-utochnite-pozh-granitsy",
      "Что́ и́менно вхо́дит в ра́мки э́той зада́чи?"
    ]
  },
  {
    "en": [
      "en:w2:ch:reproducible-only-in-prod",
      "It passes locally, yet fails under production load."
    ],
    "ru": [
      "ru-ch-w2-problema-tolko-v-prode",
      "На те́стовом стенде тишина́, а на боево́м падает."
    ]
  },
  {
    "en": [
      "en:w2:ch:following-up-on-thread",
      "Just following up on my previous email regarding [X]."
    ],
    "ru": [
      "ru-ch-w2-dubliruyu-pismo",
      "Дубли́рую письмо́, что́бы оно не затерялось."
    ]
  },
  {
    "en": [
      "en:w2:ch:gentle-reminder-deadline",
      "This is a gentle reminder that [X] is due by Friday."
    ],
    "ru": [
      "ru-ch-w2-napominayu-o-sroke",
      "Позвольте корректно напо́мнить о ближа́йшем сро́ке."
    ]
  },
  {
    "en": [
      "en:w2:ch:broadly-speaking",
      "Broadly speaking, [X]."
    ],
    "ru": [
      "ru-ch-w2-na-moy-subjektivnyy-vzglyad",
      "Е́сли смотре́ть ши́ре, …"
    ]
  },
  {
    "de": [
      "ch-w2-etwas-laesst-sich-nicht-oeffnen",
      "[X] lässt sich nicht mehr [Infinitiv]."
    ],
    "ru": [
      "ru-ch-w2-ne-poluchaetsya-otkryt",
      "Не получа́ется [инфинити́в], хотя́ всё сде́лано по инстру́кции."
    ]
  },
  {
    "de": [
      "it-dev-deployen",
      "deployen"
    ],
    "ru": [
      "ru-w2-razvyortyvat",
      "развёртывать"
    ]
  },
  {
    "de": [
      "pro-m3-berufserfahrung",
      "Berufserfahrung"
    ],
    "ru": [
      "ru-w2-stazh",
      "стаж"
    ]
  },
  // ---- reciprocal cross-language links across DE / EN / RU
  {"de":["b1-people-bekannte","der Bekannte"],"en":["en:more:acquaintance","acquaintance"],"ru":["ru-w-znakomyi","знак+омый"]},
  {"de":["b1-work-lebenslauf","der Lebenslauf"],"en":["en:m3:cv","CV"],"ru":["ru-w-rezyume","резюм+е"]},
  {"de":["b2-bildung-praktikum","das Praktikum"],"en":["en:x2:internship","internship"],"ru":["ru-pro5-stazhirovka","стажир+овка"]},
  {"de":["pro-new-reproduzierbar","reproduzierbar"],"en":["en:pro3:reproducible","reproducible"],"ru":["ru-pro4-vosproizvodimy","воспроизвод+имый"]},
  {"de":["b1-work-kuendigen","kündigen"],"en":["en:more2:resign","resign"]},
  {"de":["b1-people-nachbar","der Nachbar"],"en":["en:neighbour:n:main","neighbour"]},
  {"de":["b1-people-zuverlaessig","zuverlässig"],"en":["en:reliable:adj:main","reliable"]},
  {"de":["b1-home-vermieter","der Vermieter"],"en":["en:landlord:n:main","landlord"]},
  {"de":["b1-home-haushalt","der Haushalt"],"en":["en:household:n:main","household"]},
  {"de":["b1-food-rechnung","die Rechnung"],"en":["en:invoice:n:main","invoice"]},
  {"de":["b1-food-kasse","die Kasse"],"en":["en:x27:fam:checkout","checkout"]},
  {"de":["b1-food-rabatt","der Rabatt"],"en":["en:discount:n:main","discount"]},
  {"de":["b1-food-portion","die Portion"],"en":["en:portion:n:main","portion"]},
  {"de":["b1-authorities-formular","das Formular"],"en":["en:form:n:document","form"]},
  {"de":["b1-authorities-ausfuellen","ausfüllen"],"en":["en:more:fill-in","fill in"]},
  {"de":["b1-travel-fahrplan","der Fahrplan"],"en":["en:schedule:n:main","schedule"]},
  {"de":["b1-work-gehalt","das Gehalt"],"en":["en:salary:n:main","salary"]},
  {"de":["b1-society-vermeiden","vermeiden"],"en":["en:avoid:v:main","avoid"]},
  {"de":["b1-society-schuetzen","schützen"],"en":["en:protect:v:main","protect"]},
  {"de":["b1-people-verwandte","der Verwandte"],"en":["en:relative:n:person","relative"]},
  {"de":["b1-home-heizung","die Heizung"],"en":["en:heating:n:main","heating"]},
  {"de":["b1-home-moebliert","möbliert"],"en":["en:furnished:adj:main","furnished"]},
  {"de":["b1-food-zutat","die Zutat"],"en":["en:ingredient:n:main","ingredient"]},
  {"de":["b1-food-mahlzeit","die Mahlzeit"],"en":["en:more:meal","meal"]},
  {"de":["b1-food-scharf","scharf"],"en":["en:more:spicy","spicy"]},
  {"de":["b1-society-regierung","die Regierung"],"en":["en:more:government","government"]},
  {"de":["b1-society-buerger","der Bürger"],"en":["en:more:citizen","citizen"]},
  {"de":["b1-travel-abfahrt","die Abfahrt"],"en":["en:departure:n:main","departure"]},
  {"de":["b1-travel-einsteigen","einsteigen"],"en":["en:vf:get-on","get on"]},
  {"de":["b1-travel-aussteigen","aussteigen"],"en":["en:vf:get-off","get off"]},
  {"de":["b1-auth-verlaengern","verlängern"],"en":["en:m3:renew","renew"]},
  {"de":["b1-work-kunde","der Kunde"],"en":["en:customer:n:main","customer"]},
  {"de":["b1-m2-hauptgericht","das Hauptgericht"],"en":["en:m3:main-course","main course"]},
  {"de":["b1-m2-sonderangebot","das Sonderangebot"],"en":["en:m3:special-offer","special offer"]},
  {"de":["b1-m2-fieber","das Fieber"],"en":["en:m3:fever","fever"]},
  {"de":["b1-m2-teamarbeit","die Teamarbeit"],"en":["en:m3:teamwork","teamwork"]},
  {"de":["b1-m2-auszahlung","die Auszahlung"],"en":["en:vf3:w:payout","payout"]},
  {"de":["b1-m2-tageskarte","die Tageskarte"],"en":["en:m3:day-pass","day pass"]},
  {"de":["b1-m2-schwimmbad","das Schwimmbad"],"en":["en:m3:swimming-pool","swimming pool"]},
  {"de":["b1-x27-missgeschick","das Missgeschick"],"en":["en:x27:mishap","mishap"]},
  {"de":["b1-x27-chaotisch","chaotisch"],"en":["en:x27:messy","messy"]},
  {"de":["b1-x27-schwindelig","schwindelig"],"en":["en:x27:dizzy","dizzy"]},
  {"de":["b1-x27-anstrengend","anstrengend"],"en":["en:x27:exhausting","exhausting"]},
  {"de":["b1-x27-spontan","spontan"],"en":["en:x27:spontaneous","spontaneous"]},
  {"de":["b2-beruf-betriebsrat","der Betriebsrat"],"en":["en:pro5:works-council","works council"]},
  {"de":["b2-beruf-belastbarkeit","die Belastbarkeit"],"en":["en:m3:resilience","resilience"]},
  {"de":["b2-psyche-rueckschlag","der Rückschlag"],"en":["en:vf:n:setback","setback"]},
  {"de":["b2-psyche-bewaeltigen","bewältigen"],"en":["en:more2:cope","cope with"]},
  {"de":["b2-medien-verifizieren","verifizieren"],"en":["en:verify:v:main","verify"]},
  {"de":["b2-medien-irrefuehrend","irreführend"],"en":["en:x27:misleading","misleading"]},
  {"de":["b2-umwelt-wiederverwenden","wiederverwenden"],"en":["en:reuse:v:main","reuse"]},
  {"de":["b2-wirtschaft-rueckerstattung","die Rückerstattung"],"en":["en:refund:n:main","refund"]},
  {"de":["b2-bez-versoehnen","sich versöhnen"],"en":["en:vf:make-up","make up"]},
  {"de":["b2-bez-nachgeben","nachgeben"],"en":["en:vf:give-in","give in"]},
  {"de":["b2-bez-eifersuechtig","eifersüchtig"],"en":["en:m3:jealous","jealous"]},
  {"de":["b2-wiss-fortschritt","der Fortschritt"],"en":["en:progress:n:main","progress"]},
  {"de":["b2-wiss-durchbruch","der Durchbruch"],"en":["en:vf:n:breakthrough","breakthrough"]},
  {"de":["b2-wiss-ueberpruefen","überprüfen"],"en":["en:verify:v:main","verify"]},
  {"de":["b2-ges-nebenwirkung","die Nebenwirkung"],"en":["en:side-effect:n:main","side effect"]},
  {"de":["b2-reisen-verbindung","die Verbindung"],"en":["en:connection:n:main","connection"]},
  {"de":["b2-reisen-umleitung","die Umleitung"],"en":["en:diversion:n:main","diversion"]},
  {"de":["b2-kultur-ausverkauft","ausverkauft"],"en":["en:more2:sold-out","sold out"]},
  {"de":["b2-psyche-burnout","das Burn-out"],"en":["en:burnout:n:main","burnout"]},
  {"de":["b2-m2-nachhilfe","die Nachhilfe"],"en":["en:m3:tutoring","tutoring"]},
  {"de":["b2-x27-empathisch","empathisch"],"en":["en:x27:empathetic","empathetic"]},
  {"de":["b2-x27-aufgeschlossen","aufgeschlossen"],"en":["en:x27:open-minded","open-minded"]},
  {"de":["b2-x27-nachhaltig","nachhaltig"],"en":["en:sustainable:adj:main","sustainable"]},
  {"de":["b2-x27-verfuegbar","verfügbar"],"en":["en:available:adj:main","available"]},
  {"de":["b2-x27-erhaeltlich","erhältlich"],"en":["en:available:adj:main","available"]},
  {"de":["b2-x27-wiedergutmachen","wiedergutmachen"],"en":["en:vf:make-up-for","make up for"]},
  {"de":["b2-x27-einfuehlsam","einfühlsam"],"en":["en:x27:empathetic","empathetic"]},
  {"de":["it-sec-patch","der Patch"],"en":["en:it2:patch","patch"]},
  {"de":["it-sec-schicht","die Schicht"],"en":["en:more2:shift","shift"]},
  {"de":["it-sec-passwort","das Passwort"],"en":["en:more2:password","password"]},
  {"de":["it-dev-branch","der Branch"],"en":["en:branch:n:main","branch"]},
  {"de":["it-dev-mergen","mergen"],"en":["en:merge:v:main","merge"]},
  {"de":["it-dev-schaetzen","schätzen"],"en":["en:value:v:appreciate","value"]},
  {"de":["pro-m2-quellcode","der Quellcode"],"en":["en:source-code:n:main","source code"]},
  {"de":["pro-m2-karriereschritt","der Karriereschritt"],"en":["en:it2:career-move","career move"]},
  {"de":["pro-m2-entwicklungsgespraech","das Entwicklungsgespräch"],"en":["en:it2:appraisal","appraisal"]},
  {"de":["pro-m2-arbeitskraeftemangel","der Arbeitskräftemangel"],"en":["en:it2:labour-shortage","labour shortage"]},
  {"de":["pro-m3-abfrage","die Abfrage"],"en":["en:it3:query","query"]},
  {"de":["pro-m3-rechenleistung","die Rechenleistung"],"en":["en:it3:computing-power","computing power"]},
  {"de":["pro-m3-notfallwiederherstellung","die Notfallwiederherstellung"],"en":["en:it3:disaster-recovery","disaster recovery"]},
  {"de":["pro-m3-hochverfuegbarkeit","die Hochverfügbarkeit"],"en":["en:it3:high-availability","high availability"]},
  {"de":["pro-m3-auslastungsspitze","die Auslastungsspitze"],"en":["en:it3:load-spike","load spike"]},
  {"de":["pro-m3-angriffsflaeche","die Angriffsfläche"],"en":["en:attack-surface:n:main","attack surface"]},
  {"de":["pro-m3-integritaet","die Integrität"],"en":["en:it3:integrity","integrity"]},
  {"de":["pro-m3-protokollauswertung","die Protokollauswertung"],"en":["en:it3:log-analysis","log analysis"]},
  {"de":["pro-m3-datenpanne","die Datenpanne"],"en":["en:it3:data-breach","data breach"]},
  {"de":["pro-m3-fortbildungsbudget","das Fortbildungsbudget"],"en":["en:it3:training-budget","training budget"]},
  {"de":["pro-m3-fuehrungsposition","die Führungsposition"],"en":["en:it3:leadership-role","leadership role"]},
  {"de":["pro-m3-telearbeit","die Telearbeit"],"en":["en:it3:telework","telework"]},
  {"de":["pro-m3-mitarbeiterbindung","die Mitarbeiterbindung"],"en":["en:it3:employee-retention","employee retention"]},
  {"de":["pro-m3-work-life-balance","die Work-Life-Balance"],"en":["en:more2:work-life-balance","work-life balance"]},
  {"de":["pro-m3-burnout-praevention","die Burn-out-Prävention"],"en":["en:it3:burnout-prevention","burnout prevention"]},
  {"de":["pro-new-vektorgrafik","die Vektorgrafik"],"en":["en:pro3:vector-graphic","vector graphic"]},
  {"de":["pro-new-skizzieren","skizzieren"],"en":["en:pro3:sketch","sketch"]},
  {"de":["pro-new-stimmig","stimmig"],"en":["en:pro3:cohesive","cohesive"]},
  {"de":["pro-new-sprachmodell","das Sprachmodell"],"en":["en:pro3:language-model","language model"]},
  {"de":["pro-new-mustererkennung","die Mustererkennung"],"en":["en:pro3:pattern-recognition","pattern recognition"]},
  {"de":["pro-new-trainingsmaterial","das Trainingsmaterial"],"en":["en:pro3:training-data","training data"]},
  {"de":["pro-new-datengestuetzt","datengestützt"],"en":["en:pro3:data-driven","data-driven"]},
  {"de":["pro-new-engpass","der Engpass"],"en":["en:pro3:bottleneck","bottleneck"]},
  {"de":["pro-new-priorisierung","die Priorisierung"],"en":["en:pro3:prioritisation","prioritisation"]},
  {"de":["pro-new-validieren","validieren"],"en":["en:pro3:validate","validate"]},
  {"de":["pro-new-schlank","schlank"],"en":["en:pro3:lean","lean"]},
  {"de":["pro-new-abrechnen","abrechnen"],"en":["en:pro3:bill","bill"]},
  {"de":["pro-new-anpassen","anpassen"],"en":["en:adapt:v:main","adapt"]},
  {"de":["pro-new-fazit","das Fazit"],"en":["en:pro3:bottom-line","bottom line"]},
  {"de":["pro-m4-latenz","die Latenz"],"en":["en:latency:n:main","latency"]},
  {"de":["pro-x27-beratungsstelle","die Beratungsstelle"],"en":["en:x27:pro:advice-centre","advice centre"]},
  {"de":["pro-x27-einreichen","einreichen"],"en":["en:more:submit","submit"]},
  {"de":["pro-x27-steuernummer","die Steuernummer"],"en":["en:x27:pro:tax-number","tax number"]},
  {"de":["pro-x27-stundenlohn","der Stundenlohn"],"en":["en:x27:pro:hourly-wage","hourly wage"]},
  {"de":["pro-x27-verwarnung","die Verwarnung"],"en":["en:x27:pro:reprimand","reprimand"]},
  {"de":["pro-x27-fehlverhalten","das Fehlverhalten"],"en":["en:x27:pro:misconduct","misconduct"]},
  {"de":["pro-x27-befristet","befristet"],"en":["en:it3:fixed-term","fixed-term"]},
  {"de":["pro-x27-broschuere","die Broschüre"],"en":["en:x27:pro:brochure","brochure"]},
  {"de":["pro-x27-rezeption","die Rezeption"],"en":["en:x27:pro:front-desk","front desk"]},
  {"de":["pro-x27-einchecken","einchecken"],"en":["en:m3:check-in","check in"]},
  {"de":["pro-b5-umsatzsteuer","die Umsatzsteuer"],"en":["en:pro6:value-added-tax","value-added tax"]},
  {"de":["pro-b5-salvatorische-klausel","die salvatorische Klausel"],"en":["en:pro5:severability-clause","severability clause"]},
  {"de":["pro-b5-elternzeit","die Elternzeit"],"en":["en:x27:pro:parental-leave","parental leave"]},
  {"de":["pro-b6-markenbekanntheit","die Markenbekanntheit"],"en":["en:x27:pro:brand-awareness","brand awareness"]},
  {"de":["pro-b6-kaltakquise","die Kaltakquise"],"en":["en:pro6:cold-outreach","cold outreach"]},
  {"de":["pro-b6-nachfolgeplanung","die Nachfolgeplanung"],"en":["en:pro6:succession-planning","succession planning"]},
  {"de":["pro-b6-visite","die Visite"],"en":["en:pro6:ward-round","ward round"]},
  {"de":["pro-b6-triage","die Triage"],"en":["en:pro6:triage","triage"]},
  {"de":["pro-b6-durchlaufzeit","die Durchlaufzeit"],"en":["en:pro6:lead-time","lead time"]},
  {"de":["r-stellen-bestellen","bestellen"],"en":["en:more:order","order"]},
  {"de":["r-gehen-losgehen","losgehen"],"en":["en:vf:go-off","go off"]},
  {"de":["r-gehen-uebergehen","übergehen"],"en":["en:vf3:pass-over","pass over"]},
  {"de":["r-fallen-auffallen","auffallen"],"en":["en:x27:vf:stand-out","stand out"]},
  {"de":["r-stehen-beistehen","beistehen"],"en":["en:x27:vf:stand-by","stand by"]},
  {"de":["r-fuehren-auffuehren","aufführen"],"en":["en:perform:v:stage","perform"]},
  {"de":["r-schreiben-abschreiben","abschreiben"],"en":["en:pro6:write-off","write off"]},
  {"de":["r-brechen-aufbrechen","aufbrechen"],"en":["en:vf:set-off","set off"]},
  {"de":["r-finden-empfindlich","empfindlich"],"en":["en:x27:fam:sensitive","sensitive"]},
  {"de":["r-schliessen-beschluss","der Beschluss"],"en":["en:vf3:w:resolution","resolution"]},
  {"de":["r-wenden-verwenden","verwenden"],"en":["en:use:v:main","use"]},
  {"de":["r-recht-gerechtigkeit","die Gerechtigkeit"],"en":["en:x27:fairness","fairness"]},
  {"de":["r-sinn-sinnvoll","sinnvoll"],"en":["en:x27:fam:sensible","sensible"]},
  {"de":["r-sinn-sinnlos","sinnlos"],"en":["en:x27:fam:senseless","senseless"]},
  {"de":["r-sinn-unsinn","der Unsinn"],"en":["en:x27:fam:nonsense","nonsense"]},
  {"de":["r-hand-handeln","handeln"],"en":["en:act:v:main","act"]},
  {"de":["r-hand-handlung","die Handlung"],"en":["en:action:n:story","action"]},
  {"de":["r-hand-verhandlung","die Verhandlung"],"en":["en:it3:negotiation","negotiation"]},
  {"de":["r2-machen-ausmachen","ausmachen"],"en":["en:vf:turn-off","turn off"]},
  {"de":["r2-machen-anmachen","anmachen"],"en":["en:vf:turn-on","turn on"]},
  {"de":["r2-denken-ausdenken","ausdenken"],"en":["en:vf:make-up","make up"]},
  {"de":["r3-fahren-umfahren","umfahren"],"en":["en:vf3:w:bypass","bypass"]},
  {"de":["r3-rufen-widerrufen","widerrufen"],"en":["en:pro5:revoke","revoke"]},
  {"de":["r3-treten-auftreten","auftreten"],"en":["en:perform:v:stage","perform"]},
  {"de":["r3-schalten-ausschalten","ausschalten"],"en":["en:vf:turn-off","turn off"]},
  {"de":["r3-laden-hochladen","hochladen"],"en":["en:more2:upload","upload"]},
  {"de":["r3-suchen-aussuchen","aussuchen"],"en":["en:vf:pick-out","pick out"]},
  {"de":["r3-passen-anpassung","die Anpassung"],"en":["en:adaptation:n:main","adaptation"]},
  {"de":["b1-health-untersuchung","die Untersuchung"],"ru":["ru-w-b2e-obsledovanie","обсл+едование"]},
  {"de":["b1-health-erkaeltung","die Erkältung"],"ru":["ru-w-prostuda","прост+уда"]},
  {"de":["b1-health-tablette","die Tablette"],"ru":["ru-w-tabletka","табл+етка"]},
  {"de":["b1-health-schnupfen","der Schnupfen"],"ru":["ru-w3-nasmork","н+асморк"]},
  {"de":["b1-people-familie","die Familie"],"ru":["ru-w-semya","семь+я"]},
  {"de":["b1-people-eltern","die Eltern"],"ru":["ru-w-roditeli","род+ители"]},
  {"de":["b1-people-nachbar","der Nachbar"],"ru":["ru-w-sosed","сос+ед"]},
  {"de":["b1-people-paar","das Paar"],"ru":["ru-w-para","п+ара"]},
  {"de":["b1-home-aufzug","der Aufzug"],"ru":["ru-w-lift","л+ифт"]},
  {"de":["b1-home-balkon","der Balkon"],"ru":["ru-w3-balkon","балк+он"]},
  {"de":["b1-home-mieten","mieten"],"ru":["ru-w-snimat","сним+ать"]},
  {"de":["b1-food-rechnung","die Rechnung"],"ru":["ru-w-schyot","счёт"]},
  {"de":["b1-food-angebot","das Angebot"],"ru":["ru-r-lozh-predlozhenie","предлож+ение"]},
  {"de":["b1-food-rabatt","der Rabatt"],"ru":["ru-w-skidka","ск+идка"]},
  {"de":["b1-authorities-formular","das Formular"],"ru":["ru-x27-pro-blank","бланк"]},
  {"de":["b1-authorities-gueltig","gültig"],"ru":["ru-x27-deystvitelnyy","действ+ительный"]},
  {"de":["b1-travel-abfahren","abfahren"],"ru":["ru-r-ezd-otezzhat","отъезж+ать"]},
  {"de":["b1-work-gehalt","das Gehalt"],"ru":["ru-w-zarplata","зарпл+ата"]},
  {"de":["b1-work-kollege","der Kollege"],"ru":["ru-w-kollega","колл+ега"]},
  {"de":["b1-leisure-theater","das Theater"],"ru":["ru-x27-teatr","те+атр"]},
  {"de":["b1-leisure-kino","das Kino"],"ru":["ru-x27-kinoteatr","киноте+атр"]},
  {"de":["b1-society-energie","die Energie"],"ru":["ru-x27-energiya","эн+ергия"]},
  {"de":["b1-society-gesellschaft","die Gesellschaft"],"ru":["ru-w-obshchestvo","+общество"]},
  {"de":["b1-people-verwandte","der Verwandte"],"ru":["ru-w-rodstvennik","р+одственник"]},
  {"de":["b1-people-streiten","sich streiten"],"ru":["ru-w3-ssoritsya","сс+ориться"]},
  {"de":["b1-home-aufraeumen","aufräumen"],"ru":["ru-w-ubirat","убир+ать"]},
  {"de":["b1-food-gericht","das Gericht"],"ru":["ru-w-blyudo","бл+юдо"]},
  {"de":["b1-food-geschmack","der Geschmack"],"ru":["ru-x27-vkus","вкус"]},
  {"de":["b1-leisure-ausflug","der Ausflug"],"ru":["ru-x27-ekskursiya","экск+урсия"]},
  {"de":["b1-leisure-sehenswuerdigkeit","die Sehenswürdigkeit"],"ru":["ru-w-b2e-dostoprimechatelnost","достопримеч+ательность"]},
  {"de":["b1-society-buerger","der Bürger"],"ru":["ru-w-grazhdanin","граждан+ин"]},
  {"de":["b1-travel-aussteigen","aussteigen"],"ru":["ru-r-hod-vyhodit","выход+ить"]},
  {"de":["b1-auth-staatsangehoerigkeit","die Staatsangehörigkeit"],"ru":["ru-w-grazhdanstvo","гражд+анство"]},
  {"de":["b1-m2-normalerweise","normalerweise"],"ru":["ru-w3-obychno","об+ычно"]},
  {"de":["b1-m2-ploetzlich","plötzlich"],"ru":["ru-w3-vnezapno","внез+апно"]},
  {"de":["b1-m2-uebrigens","übrigens"],"ru":["ru-w3-kstati","кст+ати"]},
  {"de":["b1-m2-grosszuegig","großzügig"],"ru":["ru-w3-shchedry","щ+едрый"]},
  {"de":["b1-m2-schaffner","der Schaffner"],"ru":["ru-w3-provodnik","проводн+ик"]},
  {"de":["b1-x27-augenblick","der Augenblick"],"ru":["ru-x27-mgnovenie","мгнов+ение"]},
  {"de":["b1-x27-einzelheit","die Einzelheit"],"ru":["ru-x27-podrobnost","подр+обность"]},
  {"de":["b1-x27-vertrauen","das Vertrauen"],"ru":["ru-w-b2e-doverie","дов+ерие"]},
  {"de":["b1-x27-abflug","der Abflug"],"ru":["ru-w-b2e-vylet","в+ылет"]},
  {"de":["b1-x27-uebernachten","übernachten"],"ru":["ru-x27-nochevat","ночев+ать"]},
  {"de":["b1-x27-verspaeten","sich verspäten"],"ru":["ru-w-opazdyvat","оп+аздывать"]},
  {"de":["b1-x27-beliebt","beliebt"],"ru":["ru-x27-populyarnyy","попул+ярный"]},
  {"de":["b1-x27-schwierigkeit","die Schwierigkeit"],"ru":["ru-x27-trudnost","тр+удность"]},
  {"de":["b2-psyche-gelassenheit","die Gelassenheit"],"ru":["ru-x27-spokoystvie","спок+ойствие"]},
  {"de":["b2-wohnen-untermiete","die Untermiete"],"ru":["ru-x27-subarenda","субар+енда"]},
  {"de":["b2-wiss-auswirkung","die Auswirkung"],"ru":["ru-x27-posledstvie","посл+едствие"]},
  {"de":["b2-ges-impfung","die Impfung"],"ru":["ru-w-b2e-privivka","прив+ивка"]},
  {"de":["b2-ges-reha","die Reha"],"ru":["ru-w-b2e-reabilitatsiya","реабилит+ация"]},
  {"de":["b2-ges-chronisch","chronisch"],"ru":["ru-w-b2e-hronichesky","хрон+ический"]},
  {"de":["b2-reisen-verbindung","die Verbindung"],"ru":["ru-r27-vyaz-svyaz","связь"]},
  {"de":["b2-reisen-entschaedigung","die Entschädigung"],"ru":["ru-w3-kompensatsiya","компенс+ация"]},
  {"de":["b2-kultur-ehrenamt","das Ehrenamt"],"ru":["ru-x27-volonterstvo","волонтёрство"]},
  {"de":["b2-psyche-burnout","das Burn-out"],"ru":["ru-w-vygoranie","выгор+ание"]},
  {"de":["b2-bez-trennung","die Trennung"],"ru":["ru-x27-rasstavanie","расстав+ание"]},
  {"de":["b2-wiss-hypothese","die Hypothese"],"ru":["ru-pro5-gipoteza","гип+отеза"]},
  {"de":["b2-recht-zeuge","der Zeuge"],"ru":["ru-x27-pro-svidetel","свид+етель"]},
  {"de":["b2-m2-vertrauensbruch","der Vertrauensbruch"],"ru":["ru-w3-predatelstvo","пред+ательство"]},
  {"de":["b2-x27-neuigkeit","die Neuigkeit"],"ru":["ru-w-novost","н+овость"]},
  {"de":["b2-x27-gerecht","gerecht"],"ru":["ru-r27-r-prav-spravedlivyy","справедл+ивый"]},
  {"de":["b2-x27-vorsorge","die Vorsorge"],"ru":["ru-w3-profilaktika","профил+актика"]},
  {"de":["it-sec-patch","der Patch"],"ru":["ru-pro2-patch","патч"]},
  {"de":["it-sec-verschluesselung","die Verschlüsselung"],"ru":["ru-w2-shifrovanie","шифров+ание"]},
  {"de":["it-sec-2fa","die Zwei-Faktor-Authentifizierung"],"ru":["ru-w2-2fa","двухфакт+орная аутентифик+ация"]},
  {"de":["it-sec-log","das Log"],"ru":["ru-w2-log","лог"]},
  {"de":["it-sec-spur","die Spur"],"ru":["ru-r29-sled-sled","след"]},
  {"de":["it-sec-anhang","der Anhang"],"ru":["ru-r-lozh-prilozhenie","прилож+ение"]},
  {"de":["it-sec-massnahme","die Maßnahme"],"ru":["ru-r29-mer-mera","м+ера"]},
  {"de":["it-sec-audit","das Audit"],"ru":["ru-pro2-audit","ауд+ит"]},
  {"de":["it-sec-konfiguration","die Konfiguration"],"ru":["ru-pro5-konfiguratsiya","конфигур+ация"]},
  {"de":["it-sec-dienstleister","der Dienstleister"],"ru":["ru-pro4-podryadchik","подр+ядчик"]},
  {"de":["pro-office-prioritaet","die Priorität"],"ru":["ru-pro4-prioritet","приорит+ет"]},
  {"de":["pro-office-protokoll","das Protokoll"],"ru":["ru-w2-protokol","прот+окол"]},
  {"de":["it-dev-branch","der Branch"],"ru":["ru-pro-vetka","в+етка"]},
  {"de":["pro-new-schaubild","das Schaubild"],"ru":["ru-pro4-diagramma","диагр+амма"]},
  {"de":["pro-x27-abrechnung","die Abrechnung"],"ru":["ru-r29-schit-raschyot","расчёт"]},
  {"de":["pro-x27-rezeption","die Rezeption"],"ru":["ru-content26-hotel-reception","ст+ойка регистр+ации"]},
  {"de":["pro-b6-zimmerkategorie","die Zimmerkategorie"],"ru":["ru-x27-pro-kategoriya-nomera","катег+ория н+омера"]},
  {"de":["r-stellen-einstellung","die Einstellung"],"ru":["ru-r29-stro-nastroyka","настр+ойка"]},
  {"de":["r-ziehen-umzug","der Umzug"],"ru":["ru-r-ezd-pereezd","пере+езд"]},
  {"de":["r-ziehen-beziehung","die Beziehung"],"ru":["ru-w-otnosheniya","отнош+ения"]},
  {"de":["r-setzen-satz","der Satz"],"ru":["ru-r-lozh-predlozhenie","предлож+ение"]},
  {"de":["r-nehmen-abnehmen","abnehmen"],"ru":["ru-w-snimat","сним+ать"]},
  {"de":["r-geben-arbeitgeber","der Arbeitgeber"],"ru":["ru-w-rabotodatel","работод+атель"]},
  {"de":["r-kommen-durchkommen","durchkommen"],"ru":["ru-r29-zvon-dozvonitsya","дозвон+иться"]},
  {"de":["r-sehen-uebersicht","die Übersicht"],"ru":["ru-x27-svodka","св+одка"]},
  {"de":["r-sehen-absicht","die Absicht"],"ru":["ru-r29-mer-namerenie","нам+ерение"]},
  {"de":["r-fallen-zufall","der Zufall"],"ru":["ru-x27-sluchaynost","случ+айность"]},
  {"de":["r-stehen-verstaendnis","das Verständnis"],"ru":["ru-w-b2e-ponimanie","поним+ание"]},
  {"de":["r-tragen-beitrag","der Beitrag"],"ru":["ru-r-lozh-vklad","вкл+ад"]},
  {"de":["r-finden-erfindung","die Erfindung"],"ru":["ru-content26-sci-izobretenie","изобрет+ение"]},
  {"de":["r-richten-richtung","die Richtung"],"ru":["ru-w-b2e-napravlenie","направл+ение"]},
  {"de":["r-arbeit-zusammenarbeit","die Zusammenarbeit"],"ru":["ru-w3-sotrudnichestvo","сотр+удничество"]},
  {"de":["r-hand-behandlung","die Behandlung"],"ru":["ru-w3-lechenie","леч+ение"]},
  {"de":["r3-fahren-fahrt","die Fahrt"],"ru":["ru-r-ezd-poezdka","по+ездка"]},
  {"de":["r3-rufen-ruf","der Ruf"],"ru":["ru-w-reputaciya","репут+ация"]},
  {"de":["r3-rufen-aufruf","der Aufruf"],"ru":["ru-pro4-prizyv","приз+ыв"]},
  {"de":["r3-treten-auftritt","der Auftritt"],"ru":["ru-pro4-vystuplenie","выступл+ение"]},
  {"de":["r3-kaufen-kauf","der Kauf"],"ru":["ru-w-pokupka","пок+упка"]},
  {"de":["r3-kaufen-einkauf","der Einkauf"],"ru":["ru-w-pokupka","пок+упка"]},
  {"de":["r3-passen-passend","passend"],"ru":["ru-r-hod-podhodyashchiy","подход+ящий"]},
  {"de":["r3-zahlen-zahlung","die Zahlung"],"ru":["ru-r29-plat-platyozh","платёж"]},
  {"de":["r3-fassen-fassung","die Fassung"],"ru":["ru-w3-redaktsiya","ред+акция"]},
  {"en":["en:choice:n:main","choice"],"ru":["ru-r-br-vybor","в+ыбор"]},
  {"en":["en:relationship:n:main","relationship"],"ru":["ru-w-otnosheniya","отнош+ения"]},
  {"en":["en:confidence:n:main","confidence"],"ru":["ru-x27-uverennost","ув+еренность"]},
  {"en":["en:caring:adj:main","caring"],"ru":["ru-x27-zabotlivyy","заб+отливый"]},
  {"en":["en:receipt:n:main","receipt"],"ru":["ru-w-chek","ч+ек"]},
  {"en":["en:recover:v:health","recover"],"ru":["ru-w-vyzdoravlivat","выздор+авливать"]},
  {"en":["en:insurance:n:main","insurance"],"ru":["ru-w3-strahovka","страх+овка"]},
  {"en":["en:independent:adj:main","independent"],"ru":["ru-x27-nezavisimyy","незав+исимый"]},
  {"en":["en:supplier:n:main","supplier"],"ru":["ru-x27-postavshchik","поставщ+ик"]},
  {"en":["en:development:n:main","development"],"ru":["ru-x27-razrabotka","разраб+отка"]},
  {"en":["en:adaptation:n:main","adaptation"],"ru":["ru-x27-prisposoblenie","приспос+обление"]},
  {"en":["en:device:n:main","device"],"ru":["ru-r29-stro-ustroystvo","устр+ойство"]},
  {"en":["en:priority:n:main","priority"],"ru":["ru-pro4-prioritet","приорит+ет"]},
  {"en":["en:proposal:n:main","proposal"],"ru":["ru-r-lozh-predlozhenie","предлож+ение"]},
  {"en":["en:availability:n:main","availability"],"ru":["ru-pro2-dostupnost","дост+упность"]},
  {"en":["en:source-code:n:main","source code"],"ru":["ru-pro2-iskhodny-kod","исх+одный код"]},
  {"en":["en:attack-surface:n:main","attack surface"],"ru":["ru-pro3-poverhnost-ataki","пов+ерхность ат+аки"]},
  {"en":["en:encryption:n:main","encryption"],"ru":["ru-w2-shifrovanie","шифров+ание"]},
  {"en":["en:support:n:help","support"],"ru":["ru-r27-derzh-podderzhka","подд+ержка"]},
  {"en":["en:look-after:phr:main","look after"],"ru":["ru-r-smotr-prismatrivat","присм+атривать"]},
  {"en":["en:point-out:phr:main","point out"],"ru":["ru-r27-kaz-ukazat","указ+ать"]},
  {"en":["en:vf:take-off","take off"],"ru":["ru-w-snimat","сним+ать"]},
  {"en":["en:vf:go-out","go out"],"ru":["ru-r-hod-vyhodit","выход+ить"]},
  {"en":["en:vf:make-up","make up"],"ru":["ru-r-stav-sostavlyat","составл+ять"]},
  {"en":["en:vf:break","break"],"ru":["ru-r-bit-razbivat","разбив+ать"]},
  {"en":["en:vf:get-through","get through"],"ru":["ru-r29-zvon-dozvonitsya","дозвон+иться"]},
  {"en":["en:vf:let-through","let through"],"ru":["ru-r28-pusk-propuskat","пропуск+ать"]},
  {"en":["en:x27:vf:stand-up","stand up"],"ru":["ru-r28-stan-vstat","встать"]},
  {"en":["en:x27:fam:checkout","checkout"],"ru":["ru-w-kassa","к+асса"]},
  {"en":["en:more:generous","generous"],"ru":["ru-w3-shchedry","щ+едрый"]},
  {"en":["en:more:vote","vote"],"ru":["ru-w-golosovat","голосов+ать"]},
  {"en":["en:more2:resign","resign"],"ru":["ru-w-uvolnyatsya","увольн+яться"]},
  {"en":["en:more2:price","price"],"ru":["ru-w-cena","цен+а"]},
  {"en":["en:more2:upload","upload"],"ru":["ru-r-lozh-vykladyvat","выкл+адывать"]},
  {"en":["en:more2:password","password"],"ru":["ru-pro-parol","пар+оль"]},
  {"en":["en:m3:fever","fever"],"ru":["ru-w-temperatura","температ+ура"]},
  {"en":["en:m3:passport","passport"],"ru":["ru-w-pasport","п+аспорт"]},
  {"en":["en:m3:citizenship","citizenship"],"ru":["ru-w-grazhdanstvo","гражд+анство"]},
  {"en":["en:x27:tasty","tasty"],"ru":["ru-w3-vkusny","вк+усный"]},
  {"en":["en:x27:rumour","rumour"],"ru":["ru-r28-slysh-sluh","слух"]},
  {"en":["en:x27:implication","implication"],"ru":["ru-x27-posledstvie","посл+едствие"]},
  {"en":["en:it2:mentor","mentor"],"ru":["ru-r-stav-nastavnik","наст+авник"]},
  {"en":["en:it3:consensus","consensus"],"ru":["ru-pro3-konsensus","конс+енсус"]},
  {"en":["en:it3:technical-debt","technical debt"],"ru":["ru-pro3-tekhnicheskiy-dolg","техн+ический долг"]},
  {"en":["en:it3:cluster","cluster"],"ru":["ru-pro3-klaster","кл+астер"]},
  {"en":["en:pro3:value-proposition","value proposition"],"ru":["ru-x27-pro-tsennostnoe-predlozhenie","ц+енностное предлож+ение"]},
  {"en":["en:pro3:contractor","contractor"],"ru":["ru-pro4-podryadchik","подр+ядчик"]},
  {"en":["en:pro3:transparent","transparent"],"ru":["ru-pro4-prozrachny","прозр+ачный"]},
  {"en":["en:it4:mockup","mockup"],"ru":["ru-pro4-maket","мак+ет"]},
  {"en":["en:it4:transition","transition"],"ru":["ru-r-hod-perehod","перех+од"]},
  {"en":["en:x27:pro:alibi","alibi"],"ru":["ru-x27-pro-alibi","+алиби"]},
  {"en":["en:x27:pro:parental-leave","parental leave"],"ru":["ru-content26-labour-parental","+отпуск по ух+оду за ребёнком"]},
  {"en":["en:x27:pro:check-in","check-in"],"ru":["ru-x27-pro-registratsiya-zaezda","регистр+ация за+езда"]},
  {"en":["en:x2:job-interview","job interview"],"ru":["ru-w-sobesedovanie","собес+едование"]},
  {"de":["b1-health-wunde","die Wunde"],"en":["en:d23:wound","wound"]},
  {"de":["b1-health-operation","die Operation"],"en":["en:d23:surgery","surgery"]},
  {"de":["b1-health-station","die Station"],"en":["en:d23:ward","ward"]},
  {"de":["b1-health-sucht","die Sucht"],"en":["en:d23:addiction","addiction"]},
  {"de":["b1-health-bluten","bluten"],"en":["en:d23:bleed","bleed"]},
  {"de":["b1-health-schwanger","schwanger"],"en":["en:d23:pregnant","pregnant"]},
  {"de":["b1-work-abteilung","die Abteilung"],"en":["en:d23:department","department"]},
  {"de":["b1-home-keller","der Keller"],"en":["en:d23:basement","basement"]},
  {"de":["b1-work-beruf","der Beruf"],"en":["en:d23:profession","profession"]},
  {"de":["b1-society-bevoelkerung","die Bevölkerung"],"en":["en:d23:population","population"]},
  {"de":["b1-travel-stau","der Stau"],"en":["en:d23:traffic-jam","traffic jam"]},
  {"de":["b1-travel-grenze","die Grenze"],"en":["en:d23:border","border"]},
  {"de":["b1-work-lohn","der Lohn"],"en":["en:d23:wage","wage"]},
  {"de":["b1-m2-irgendwie","irgendwie"],"en":["en:d23:somehow","somehow"]},
  {"de":["b1-m2-tankstelle","die Tankstelle"],"en":["en:d23:petrol-station","petrol station"]},
  {"de":["b1-x27-bemerken","bemerken"],"en":["en:d23:notice","notice"]},
  {"de":["b1-x27-stehlen","stehlen"],"en":["en:d23:steal","steal"]},
  {"de":["b1-x27-faehigkeit","die Fähigkeit"],"en":["en:d23:skill","skill"]},
  {"de":["b1-g2-zusammenhang","der Zusammenhang"],"en":["en:connection:n:relation","connection"]},
  {"de":["b1-g2-zweck","der Zweck"],"en":["en:purpose:n:main","purpose"]},
  {"de":["b1-g2-einsam","einsam"],"en":["en:more2:lonely","lonely"]},
  {"de":["b1-g2-generation","die Generation"],"en":["en:d23:generation","generation"]},
  {"de":["b1-g2-kindheit","die Kindheit"],"en":["en:d23:childhood","childhood"]},
  {"de":["b1-g2-sorge","die Sorge"],"en":["en:concern:n:main","concern"]},
  {"de":["b1-g2-stolz","stolz"],"en":["en:d23:proud","proud"]},
  {"de":["b1-g2-streit","der Streit"],"en":["en:more:argument","argument"]},
  {"de":["b1-g2-umarmen","umarmen"],"en":["en:d23:hug","hug"]},
  {"de":["b1-g2-verzeihen","verzeihen"],"en":["en:d23:forgive","forgive"]},
  {"de":["b1-g2-vernuenftig","vernünftig"],"en":["en:reasonable:adj:main","reasonable"]},
  {"de":["b1-g2-jugendliche","der Jugendliche"],"en":["en:d23:teenager","teenager"]},
  {"de":["b1-g2-ueberreden","überreden"],"en":["en:d23:persuade","persuade"]},
  {"de":["b1-g2-gewohnheit","die Gewohnheit"],"en":["en:d23:habit","habit"]},
  {"de":["b1-g2-staub","der Staub"],"en":["en:d23:dust","dust"]},
  {"de":["b1-g2-stecker","der Stecker"],"en":["en:d23:plug","plug"]},
  {"de":["b1-g2-teppich","der Teppich"],"en":["en:d23:carpet","carpet"]},
  {"de":["b1-g2-werkzeug","das Werkzeug"],"en":["en:d23:tool","tool"]},
  {"de":["b1-g2-naehen","nähen"],"en":["en:d23:sew","sew"]},
  {"de":["b1-g2-spiegel","der Spiegel"],"en":["en:d23:mirror","mirror"]},
  {"de":["b1-g2-giessen","gießen"],"en":["en:d23:pour","pour"]},
  {"de":["b1-g2-regal","das Regal"],"en":["en:d23:shelf","shelf"]},
  {"de":["b1-g2-mehl","das Mehl"],"en":["en:d23:flour","flour"]},
  {"de":["b1-g2-reif","reif"],"en":["en:d23:ripe","ripe"]},
  {"de":["b1-g2-roh","roh"],"en":["en:d23:raw","raw"]},
  {"de":["b1-g2-schuessel","die Schüssel"],"en":["en:d23:bowl","bowl"]},
  {"de":["b1-g2-kredit","der Kredit"],"en":["en:more2:loan","loan"]},
  {"de":["b1-g2-vegetarisch","vegetarisch"],"en":["en:more:vegetarian","vegetarian"]},
  {"de":["b1-g2-geldautomat","der Geldautomat"],"en":["en:d23:cash-machine","cash machine"]},
  {"de":["b1-g2-sauer","sauer"],"en":["en:d23:sour","sour"]},
  {"de":["b1-g2-bitter","bitter"],"en":["en:d23:bitter","bitter"]},
  {"de":["b1-g2-opfer","das Opfer"],"en":["en:d23:victim","victim"]},
  {"de":["b1-g2-bewegung","die Bewegung"],"en":["en:vf3:w:movement","movement"]},
  {"de":["b1-g2-arbeitslosigkeit","die Arbeitslosigkeit"],"en":["en:unemployment:n:main","unemployment"]},
  {"de":["b1-g2-erfolg","der Erfolg"],"en":["en:success:n:main","success"]},
  {"de":["b1-g2-erfolgreich","erfolgreich"],"en":["en:successful:adj:main","successful"]},
  {"de":["b1-g2-karriere","die Karriere"],"en":["en:d23:career","career"]},
  {"de":["b1-g2-personal","das Personal"],"en":["en:d23:staff","staff"]},
  {"de":["b1-g2-produktion","die Produktion"],"en":["en:production:n:main","production"]},
  {"de":["b1-g2-streik","der Streik"],"en":["en:d23:strike","strike"]},
  {"de":["b1-g2-dieb","der Dieb"],"en":["en:d23:thief","thief"]},
  {"de":["b1-g2-einbrecher","der Einbrecher"],"en":["en:d23:burglar","burglar"]},
  {"de":["b1-g2-gefaengnis","das Gefängnis"],"en":["en:d23:prison","prison"]},
  {"de":["b1-g2-richter","der Richter"],"en":["en:d23:judge","judge"]},
  {"de":["b1-g2-verhaften","verhaften"],"en":["en:d23:arrest","arrest"]},
  {"de":["b1-g2-schuldig","schuldig"],"en":["en:d23:guilty","guilty"]},
  {"de":["b1-g2-fahrzeug","das Fahrzeug"],"en":["en:d23:vehicle","vehicle"]},
  {"de":["b1-g2-fussgaenger","der Fußgänger"],"en":["en:d23:pedestrian","pedestrian"]},
  {"de":["b1-g2-insel","die Insel"],"en":["en:d23:island","island"]},
  {"de":["b1-g2-kueste","die Küste"],"en":["en:d23:coast","coast"]},
  {"de":["b1-g2-landen","landen"],"en":["en:d23:land","land"]},
  {"de":["b1-g2-panne","die Panne"],"en":["en:vf:n:breakdown","breakdown"]},
  {"de":["b1-g2-ueberholen","überholen"],"en":["en:d23:overtake","overtake"]},
  {"de":["b1-g2-zelt","das Zelt"],"en":["en:d23:tent","tent"]},
  {"de":["b1-g2-autor","der Autor"],"en":["en:d23:author","author"]},
  {"de":["b1-g2-freiheit","die Freiheit"],"en":["en:d23:freedom","freedom"]},
  {"de":["b1-g2-gemeinschaft","die Gemeinschaft"],"en":["en:community:n:main","community"]},
  {"de":["b1-g2-gewalt","die Gewalt"],"en":["en:d23:violence","violence"]},
  {"de":["b1-g2-katastrophe","die Katastrophe"],"en":["en:d23:disaster","disaster"]},
  {"de":["b1-g2-krieg","der Krieg"],"en":["en:d23:war","war"]},
  {"de":["b1-g2-frieden","der Frieden"],"en":["en:d23:peace","peace"]},
  {"de":["b1-g2-landschaft","die Landschaft"],"en":["en:d23:scenery","scenery"]},
  {"de":["b1-g2-minderheit","die Minderheit"],"en":["en:m3:minority","minority"]},
  {"de":["b1-g2-nachteil","der Nachteil"],"en":["en:disadvantage:n:main","disadvantage"]},
  {"de":["b1-g2-vorteil","der Vorteil"],"en":["en:advantage:n:main","advantage"]},
  {"de":["b1-g2-protest","der Protest"],"en":["en:more2:protest","protest"]},
  {"de":["b1-g2-religion","die Religion"],"en":["en:d23:religion","religion"]},
  {"de":["b1-g2-umfrage","die Umfrage"],"en":["en:d23:survey","survey"]},
  {"de":["b1-g2-vergleich","der Vergleich"],"en":["en:comparison:n:main","comparison"]},
  {"de":["b1-g2-sturm","der Sturm"],"en":["en:d23:storm","storm"]},
  {"de":["b1-g2-nebel","der Nebel"],"en":["en:d23:fog","fog"]},
  {"de":["b1-g2-jahrhundert","das Jahrhundert"],"en":["en:d23:century","century"]},
  {"de":["b1-g2-jahrzehnt","das Jahrzehnt"],"en":["en:d23:decade","decade"]},
  {"de":["b1-g2-beobachten","beobachten"],"en":["en:observe:v:main","observe"]},
  {"de":["b2-medien-verzerrung","die Verzerrung"],"en":["en-b2s-bias","bias"]},
  {"de":["b2-wohnen-sanieren","sanieren"],"en":["en-b2h-refurbish","refurbish"]},
  {"de":["b2-bez-zuneigung","die Zuneigung"],"en":["en-b2r-affection","affection"]},
  {"de":["b2-wiss-bahnbrechend","bahnbrechend"],"en":["en:d23:groundbreaking","groundbreaking"]},
  {"de":["b2-recht-bussgeld","das Bußgeld"],"en":["en:d23:fine","fine"]},
  {"de":["b2-recht-einspruch","der Einspruch"],"en":["en-b2l-appeal","appeal"]},
  {"de":["b2-kultur-unterhaltsam","unterhaltsam"],"en":["en:d23:entertaining","entertaining"]},
  {"de":["b2-recht-anwalt","der Anwalt"],"en":["en:d23:lawyer","lawyer"]},
  {"de":["b2-kultur-buehne","die Bühne"],"en":["en:d23:stage","stage"]},
  {"de":["b2-m2-klage","die Klage"],"en":["en-b2l-lawsuit","lawsuit"]},
  {"de":["b2-m3-besetzung","die Besetzung"],"en":["en:d23:cast","cast"]},
  {"de":["b2-x27-missachten","missachten"],"en":["en:d23:disregard","disregard"]},
  {"de":["c1-x27-kausalitaet","die Kausalität"],"en":["en:d23:causation","causation"]},
  {"de":["c1-w2-plausibel","plausibel"],"en":["en:d23:plausible","plausible"]},
  {"de":["b2-d23-gruebeln","grübeln"],"en":["en:c1emo:brood","brood"]},
  {"de":["b2-d23-hochwasser","das Hochwasser"],"en":["en:d23:flood","flood"]},
  {"de":["b2-d23-armut","die Armut"],"en":["en:d23:poverty","poverty"]},
  {"de":["b2-d23-obdachlos","obdachlos"],"en":["en:d23:homeless","homeless"]},
  {"de":["b2-d23-fluechtling","der Flüchtling"],"en":["en:d23:refugee","refugee"]},
  {"de":["b2-d23-vorort","der Vorort"],"en":["en:d23:suburb","suburb"]},
  {"de":["b2-d23-schimmel","der Schimmel"],"en":["en:d23:mould","mould"]},
  {"de":["b2-d23-baugenehmigung","die Baugenehmigung"],"en":["en:d23:planning-permission","planning permission"]},
  {"de":["b2-d23-mitbewohner","der Mitbewohner"],"en":["en:m4:flatmate","flatmate"]},
  {"de":["b2-d23-entdeckung","die Entdeckung"],"en":["en:d23:discovery","discovery"]},
  {"de":["b2-d23-auswertung","die Auswertung"],"en":["en:evaluation:n:main","evaluation"]},
  {"de":["b2-d23-labor","das Labor"],"en":["en:d23:laboratory","laboratory"]},
  {"de":["b2-d23-patent","das Patent"],"en":["en:d23:patent","patent"]},
  {"de":["b2-d23-angeklagte","der Angeklagte"],"en":["en-b2l-defendant","defendant"]},
  {"de":["b2-d23-staatsanwalt","der Staatsanwalt"],"en":["en:w2:pro:prosecutor","public prosecutor"]},
  {"de":["b2-d23-testament","das Testament"],"en":["en:d23:will","will"]},
  {"de":["b2-d23-erben","erben"],"en":["en:d23:inherit","inherit"]},
  {"de":["b2-d23-sorgerecht","das Sorgerecht"],"en":["en:d23:custody","custody"]},
  {"de":["b2-d23-diagnose","die Diagnose"],"en":["en-b2hl-diagnosis","diagnosis"]},
  {"de":["b2-d23-allergie","die Allergie"],"en":["en:d23:allergy","allergy"]},
  {"de":["b2-d23-entzuendung","die Entzündung"],"en":["en-b2hl-inflam","inflammation"]},
  {"de":["b2-d23-ansteckend","ansteckend"],"en":["en:d23:contagious","contagious"]},
  {"de":["b2-d23-heilen","heilen"],"en":["en:d23:heal","heal"]},
  {"de":["b2-d23-narbe","die Narbe"],"en":["en:d23:scar","scar"]},
  {"de":["b2-d23-abgelegen","abgelegen"],"en":["en:d23:remote","remote"]},
  {"de":["b2-d23-gemaelde","das Gemälde"],"en":["en:d23:painting","painting"]},
  {"de":["b2-d23-drehbuch","das Drehbuch"],"en":["en:d23:screenplay","screenplay"]},
  {"de":["b2-d23-dirigent","der Dirigent"],"en":["en:d23:conductor","conductor"]},
  {"de":["b2-d23-chor","der Chor"],"en":["en:d23:choir","choir"]},
  {"de":["b2-d23-komponist","der Komponist"],"en":["en:d23:composer","composer"]},
  {"de":["b2-d23-langatmig","langatmig"],"en":["en:d23:long-winded","long-winded"]},
  {"de":["b2-d23-bindung","die Bindung"],"en":["en-b2r-bond","bond"]},
  {"de":["b2-d23-treue","die Treue"],"en":["en:d23:loyalty","loyalty"]},
  {"de":["c1-soc-umbruch","der Umbruch"],"en":["en:c1soc:upheaval","upheaval"]},
  {"de":["c1-soc-gefaelle","das Gefälle"],"en":["en:c1soc:disparity","disparity"]},
  {"de":["c1-soc-ungleichheit","die Ungleichheit"],"en":["en:c1soc:inequality","inequality"]},
  {"de":["c1-soc-polarisierung","die Polarisierung"],"en":["en:c1soc:polarisation","polarisation"]},
  {"de":["c1-soc-verdraengung","die Verdrängung"],"en":["en:c1soc:displacement","displacement"]},
  {"de":["c1-soc-verschaerfen","verschärfen"],"en":["en:c1soc:exacerbate","exacerbate"]},
  {"de":["c1-soc-entgegenwirken","entgegenwirken"],"en":["en:c1soc:counteract","counteract"]},
  {"de":["c1-soc-tiefgreifend","tiefgreifend"],"en":["en:c1soc:far_reaching","far-reaching"]},
  {"de":["c1-soc-benachteiligt","benachteiligt"],"en":["en:c1soc:disadvantaged","disadvantaged"]},
  {"de":["c1-soc-beispiellos","beispiellos"],"en":["en:c1soc:unprecedented","unprecedented"]},
  {"de":["c1-emo-beklommenheit","die Beklommenheit"],"en":["en:c1emo:apprehension","apprehension"]},
  {"de":["c1-emo-ehrfurcht","die Ehrfurcht"],"en":["en:c1emo:awe","awe"]},
  {"de":["c1-emo-groll","der Groll"],"en":["en:c1emo:grudge","grudge"]},
  {"de":["c1-emo-demut","die Demut"],"en":["en:d23:humility","humility"]},
  {"de":["c1-emo-beschwichtigen","beschwichtigen"],"en":["en:c1emo:placate","placate"]},
  {"de":["c1-emo-besonnen","besonnen"],"en":["en:d23:level-headed","level-headed"]},
  {"de":["c1-d23-zaesur","die Zäsur"],"en":["en:d23:watershed","watershed"]},
  {"de":["c1-d23-prekaer","prekär"],"en":["en:d23:precarious","precarious"]},
  {"de":["c1-d23-schwermut","die Schwermut"],"en":["en:d23:melancholy","melancholy"]},
  {"de":["c1-d23-argwohn","der Argwohn"],"en":["en:x27:fam:mistrust","mistrust"]},
  {"de":["c1-d23-sehnsucht","die Sehnsucht"],"en":["en:d23:longing","longing"]},
  {"de":["c1-d23-unbehagen","das Unbehagen"],"en":["en:discomfort:n:main","discomfort"]},
  {"de":["c1-d23-selbstgefaelligkeit","die Selbstgefälligkeit"],"en":["en:d23:complacency","complacency"]},
  {"de":["c1-d23-schmollen","schmollen"],"en":["en:d23:sulk","sulk"]},
  {"de":["c1-d23-unnahbar","unnahbar"],"en":["en:c1emo:aloof","aloof"]},
  {"de":["c1-d23-launisch","launisch"],"en":["en:d23:moody","moody"]},
  {"de":["c1-d23-abschwung","der Abschwung"],"en":["en:d23:downturn","downturn"]},
  {"de":["c1-d23-rezession","die Rezession"],"en":["en:more2:recession","recession"]},
  {"de":["c1-d23-monopol","das Monopol"],"en":["en:d23:monopoly","monopoly"]},
  {"de":["c1-d23-rendite","die Rendite"],"en":["en:d23:yield","yield"]},
  {"de":["c1-d23-stagnieren","stagnieren"],"en":["en:d23:stagnate","stagnate"]},
  {"de":["c1-d23-lukrativ","lukrativ"],"en":["en:d23:lucrative","lucrative"]},
  {"de":["c1-d23-paradigmenwechsel","der Paradigmenwechsel"],"en":["en:d23:paradigm-shift","paradigm shift"]},
  {"de":["c1-d23-validitaet","die Validität"],"en":["en-b2s-validity","validity"]},
  {"de":["c1-d23-phaenomen","das Phänomen"],"en":["en-b2s-phenom","phenomenon"]},
  {"de":["c1-d23-kontroverse","die Kontroverse"],"en":["en:d23:controversy","controversy"]},
  {"de":["c1-d23-postulieren","postulieren"],"en":["en:d23:postulate","postulate"]},
  {"de":["c1-d23-falsifizieren","falsifizieren"],"en":["en:d23:falsify","falsify"]},
  {"de":["c1-d23-herleiten","herleiten"],"en":["en:d23:derive","derive"]},
  {"de":["c1-d23-extrapolieren","extrapolieren"],"en":["en:d23:extrapolate","extrapolate"]},
  {"de":["c1-d23-empirisch","empirisch"],"en":["en-b2s-empirical","empirical"]},
  {"de":["c1-d23-interdisziplinaer","interdisziplinär"],"en":["en:d23:interdisciplinary","interdisciplinary"]},
  {"de":["c1-d23-unterton","der Unterton"],"en":["en:d23:undertone","undertone"]},
  {"de":["c1-d23-anspielung","die Anspielung"],"en":["en:d23:allusion","allusion"]},
  {"de":["c1-d23-unterstellen","unterstellen"],"en":["en:d23:insinuate","insinuate"]},
  {"de":["c1-d23-nuscheln","nuscheln"],"en":["en:d23:mumble","mumble"]},
  {"de":["c1-d23-abschweifen","abschweifen"],"en":["en:d23:digress","digress"]},
  {"de":["c1-d23-unmissverstaendlich","unmissverständlich"],"en":["en:d23:unequivocal","unequivocal"]},
  {"de":["c1-d23-darlegen","darlegen"],"en":["en:vf:set-out","set out"]},
  {"de":["c1-d23-bewirken","bewirken"],"en":["en:vf:bring-about","bring about"]},
  {"de":["c1-d23-befuerworten","befürworten"],"en":["en:support:v:encourage","support"]},
  {"de":["c1-d23-ausloesen","auslösen"],"en":["en:d23:trigger","trigger"]},
  {"de":["pro-w2-freispruch","das Strafmaß"],"en":["en:d23:sentence","sentence"]},
  {"de":["pro-b5-fristverlaengerung","die Fristverlängerung"],"en":["en-pbal-bd4","deadline extension"]},
  {"de":["ch-it_standup-fast-fertig","Mit [X] bin ich fast fertig."],"en":["en:x2:almost-done","I’m almost done with [X]."]},
  {"de":["exp-day-gute-besserung","Gute Besserung!"],"en":["en:x27:ev:get-well-soon","Get well soon!"]},
  {"de":["exp-idiom-sauer-apfel","In den sauren Apfel beißen"],"en":["en:bite-the-bullet:chunk:main","bite the bullet"]},
  {"de":["exp-idiom-heft-in-hand","Das Heft in die Hand nehmen"],"en":["en:x4:take-reins","take the reins"]},
  {"de":["exp-idiom-x27-jemandem-den-ruecken-staerken","Jemandem den Rücken stärken"],"en":["en:x27:idiom:have-someones-back","have someone’s back"]},
  {"de":["exp-day-x27-gesundheit","Gesundheit!"],"en":["en:x3:bless-you","Bless you!"]},
  {"de":["exp-slang-arschloch","Arschloch"],"en":["en:slang:asshole","asshole"]},
  {"de":["exp-slang-hurensohn","Hurensohn"],"en":["en:slang:sob","son of a bitch"]},
  {"de":["exp-slang-verpiss-dich","Verpiss dich!"],"en":["en:d23x:slang:piss-off","Piss off!"]},
  {"de":["exp-idiom-d23-jemandem-die-kalte-schulter-zeigen","Jemandem die kalte Schulter zeigen"],"en":["en:d23x:idiom:give-someone-the-cold-shoulder","give someone the cold shoulder"]},
  {"de":["exp-idiom-d23-jemanden-auf-den-arm-nehmen","Jemanden auf den Arm nehmen"],"en":["en:x2:pull-leg","pull someone’s leg"]},
  {"de":["exp-idiom-d23-auf-taube-ohren-stossen","Auf taube Ohren stoßen"],"en":["en:d23x:idiom:fall-on-deaf-ears","fall on deaf ears"]},
  {"de":["exp-idiom-d23-das-handtuch-werfen","Das Handtuch werfen"],"en":["en:d23x:idiom:throw-in-the-towel","throw in the towel"]},
  {"de":["exp-idiom-d23-kalte-fuesse-bekommen","Kalte Füße bekommen"],"en":["en:d23x:idiom:get-cold-feet","get cold feet"]},
  {"de":["exp-day-d23-gute-frage","Gute Frage!"],"en":["en:d23x:ev:good-question","Good question!"]},
  {"de":["exp-day-d23-nicht-dass-ich-wuesste","Nicht dass ich wüsste."],"en":["en:d23x:ev:not-that-i-know-of","Not that I know of."]},
  {"de":["exp-day-d23-ach-du-meine-guete","Ach du meine Güte!"],"en":["en:d23x:ev:oh-my-goodness","Oh my goodness!"]},
  {"de":["exp-day-d23-das-ist-nicht-so-mein-ding","Das ist nicht so mein Ding."],"en":["en:d23x:ev:its-not-really-my-thing","It’s not really my thing."]},
  {"de":["exp-day-d23-ich-bin-dabei","Ich bin dabei!"],"en":["en:d23x:ev:im-in","I’m in!"]},
  {"de":["exp-day-d23-wie-waers-mit","Wie wär’s mit [X]?"],"en":["en:d23x:ev:how-about","How about [X]?"]},
  {"de":["exp-day-d23-davon-geht-die-welt-nicht-unter","Davon geht die Welt nicht unter."],"en":["en:d23x:ev:its-not-the-end-of-the","It’s not the end of the world."]},
  {"de":["exp-day-d23-fuehl-dich-wie-zu-hause","Fühl dich wie zu Hause!"],"en":["en:d23x:ev:make-yourself-at-home","Make yourself at home!"]},
  {"de":["ch-d23-was-wuerdest-du-an-meiner-stelle","Was würdest du an meiner Stelle tun?"],"en":["en:d23x:ch:what-would-you-do-in-my","What would you do in my position?"]},
  {"de":["ch-d23-koennten-wir-uns-auf-einigen","Könnten wir uns auf [X] einigen?"],"en":["en:d23x:ch:could-we-agree-on","Could we agree on [X]?"]},
  {"de":["ch-d23-damit-koennte-ich-leben","Damit könnte ich leben."],"en":["en:d23x:ch:i-could-live-with-that","I could live with that."]},
  {"de":["ch-d23-das-ist-leider-nicht-verhandelbar","Das ist leider nicht verhandelbar."],"en":["en:d23x:ch:im-afraid-thats-not-negotiable","I’m afraid that’s not negotiable."]},
  {"de":["ch-d23-gibt-es-da-noch-spielraum","Gibt es da noch Spielraum?"],"en":["en:d23x:ch:is-there-any-room-for-manoeuvre","Is there any room for manoeuvre?"]},
  {"de":["ch-d23-damit-komme-ich-zum-naechsten-punkt","Damit komme ich zum nächsten Punkt."],"en":["en:d23x:ch:that-brings-me-to-my-next","That brings me to my next point."]},
  {"de":["ch-d23-lassen-sie-mich-das-an-einem","Lassen Sie mich das an einem Beispiel verdeutlichen."],"en":["en:d23x:ch:let-me-illustrate-this-with-an","Let me illustrate this with an example."]},
  {"de":["ch-d23-vielen-dank-fuer-ihre-aufmerksamkeit","Vielen Dank für Ihre Aufmerksamkeit."],"en":["en:d23x:ch:thank-you-for-your-attention","Thank you for your attention."]},
  {"de":["ch-d23-darauf-komme-ich-spaeter-noch-zurueck","Darauf komme ich später noch zurück."],"en":["en:d23x:ch:ill-come-back-to-that-later","I’ll come back to that later."]},
  {"de":["ch-d23-ein-gutes-beispiel-dafuer-ist","Ein gutes Beispiel dafür ist [X]."],"en":["en:d23x:ch:a-good-example-of-this-is","A good example of this is [X]."]},
  {"de":["r-ziehen-erziehung","die Erziehung"],"en":["en:d23:upbringing","upbringing"]},
  {"de":["r-sprechen-versprechen","versprechen"],"en":["en:d23:promise","promise"]},
  {"de":["r-fuehren-fuehrerschein","der Führerschein"],"en":["en:d23:driving-licence","driving licence"]},
  {"de":["r-brechen-verbrechen","das Verbrechen"],"en":["en:d23:crime","crime"]},
  {"de":["de-probal-med-5","die Vitalzeichen"],"en":["en:pro6:vital-signs","vital signs"]},
  {"de":["r-lassen-entlassen","entlassen"],"en":["en:d23:dismiss","dismiss"]},
  {"de":["r-finden-herausfinden","herausfinden"],"en":["en:figure-out:phr:main","figure out"]},
  {"de":["r-wenden-anwendung","die Anwendung"],"en":["en:application:n:software","application"]},
  {"de":["r3-fassen-umfassen","umfassen"],"en":["en:d23:comprise","comprise"]},
  {"de":["r4-spielen-spielen","spielen"],"en":["en:vf3:play","play"]},
  {"de":["r4-spielen-mitspielen","mitspielen"],"en":["en:vf3:play-along","play along"]},
  {"de":["r4-holen-einholen","einholen"],"en":["en:vf3:catch-up-with","catch up with"]},
  {"de":["r4-heben-abheben","abheben"],"en":["en:d23:withdraw","withdraw"]},
  {"de":["r4-haengen-vorhang","der Vorhang"],"en":["en:d23:curtain","curtain"]},
  {"de":["r4-raten-verraten","verraten"],"en":["en:vf:give-away","give away"]},
  {"de":["r4-loesen-loesen","lösen"],"en":["en:vf3:w:solve","solve"]},
  {"de":["r4-loesen-aufloesen","auflösen"],"en":["en:vf3:w:dissolve","dissolve"]},
  {"de":["r4-loesen-loesung","die Lösung"],"en":["en:solution:n:main","solution"]},
  {"de":["r4-decken-decke","die Decke"],"en":["en:d23:blanket","blanket"]}
]);
/* B2–C1 expansion (2026-12-23, second C1 batch) */
GT.link([
  {"de":["w5-ueberwinden","überwinden"],"en":["en:w5:overcome","overcome"]},
  {"de":["r-sehen-uebersehen","übersehen"],"en":["en:w5:overlook","overlook"]},
  {"de":["c1-d23-vernachlaessigen","vernachlässigen"],"en":["en:w5:neglect","neglect"]},
  {"de":["c1-w2-entkraeften-w2","unterscheiden"],"en":["en:w5:distinguish","distinguish"]},
  {"de":["w5-erwerben","erwerben"],"en":["en:w5:acquire","acquire"]},
  {"de":["r-halten-erhalten","erhalten"],"en":["en:w5:obtain","obtain"]},
  {"de":["w5-aufrechterhalten","aufrechterhalten"],"en":["en:w5:sustain","sustain"]},
  {"de":["r-tragen-ertragen","ertragen"],"en":["en:w5:endure","endure"]},
  {"de":["b1-g2-begegnen","begegnen"],"en":["en:w5:encounter","encounter"]},
  {"de":["r-schlagen-vorschlagen","vorschlagen"],"en":["en:w5:propose","propose"]},
  {"de":["w5-bestreiten","bestreiten"],"en":["en:w5:dispute","dispute"]},
  {"de":["w5-abstreiten","abstreiten"],"en":["en:w5:deny","deny"]},
  {"de":["c1-w2-einraeumen","einräumen"],"en":["en:w2:concede","concede"]},
  {"de":["it-sec-taeuschen","täuschen"],"en":["en:w5:deceive","deceive"]},
  {"de":["w5-verheimlichen","verheimlichen"],"en":["en:w5:conceal","conceal"]},
  {"de":["w5-enthuellen","enthüllen"],"en":["en:w5:reveal","reveal"]},
  {"de":["w5-preisgeben","preisgeben"],"en":["en:w5:disclose","disclose"]},
  {"de":["w5-beharren","beharren"],"en":["en:w5:insist","insist"]},
  {"de":["w5-sich-weigern","sich weigern"],"en":["en:w5:refuse","refuse"]},
  {"de":["w5-zurueckweisen","zurückweisen"],"en":["en:w5:reject","reject"]},
  {"de":["w5-zoegern","zögern"],"en":["en:w5:hesitate","hesitate"]},
  {"de":["w5-abschrecken","abschrecken"],"en":["en:w5:deter","deter"]},
  {"de":["w5-entmutigen","entmutigen"],"en":["en:w5:discourage","discourage"]},
  {"de":["r3-fordern-ueberfordern","überfordern"],"en":["en:w5:overwhelm","overwhelm"]},
  {"de":["w5-ablenken","ablenken"],"en":["en:w5:distract","distract"]},
  {"de":["b2-bez-einmischen","sich einmischen"],"en":["en:w5:interfere","interfere"]},
  {"de":["r2-greifen-eingreifen","eingreifen"],"en":["en:w5:intervene","intervene"]},
  {"de":["r-brechen-unterbrechen","unterbrechen"],"en":["en:w5:interrupt","interrupt"]},
  {"de":["r-geben-ergeben","ergeben"],"en":["en:w5:arise","arise"]},
  {"de":["w5-auftauchen","auftauchen"],"en":["en:w5:emerge","emerge"]},
  {"de":["b2-psyche-nachlassen","nachlassen"],"en":["en:w5:ease","ease"]},
  {"de":["w5-schrumpfen","schrumpfen"],"en":["en:w5:shrink","shrink"]},
  {"de":["pro-new-anpassen","anpassen"],"en":["en:w5:adjust","adjust"]},
  {"de":["w5-verstaerken","verstärken"],"en":["en:w5:reinforce","reinforce"]},
  {"de":["w5-ausgleichen","ausgleichen"],"en":["en:w5:compensate","compensate"]},
  {"de":["b2-psyche-bewaeltigen","bewältigen"],"en":["en:w5:tackle","tackle"]},
  {"de":["w5-zurechtkommen","zurechtkommen"],"en":["en:w5:cope","cope"]},
  {"de":["w5-sich-anstrengen","sich anstrengen"],"en":["en:make-an-effort:chunk:main","make an effort"]},
  {"de":["w5-streben","streben"],"en":["en:w5:strive","strive"]},
  {"de":["w5-einschaetzen","einschätzen"],"en":["en:w5:assess","assess"]},
  {"de":["w5-unterschaetzen","unterschätzen"],"en":["en:w5:underestimate","underestimate"]},
  {"de":["w5-ueberschaetzen","überschätzen"],"en":["en:w5:overestimate","overestimate"]},
  {"de":["w5-uebertreiben","übertreiben"],"en":["en:w5:exaggerate","exaggerate"]},
  {"de":["w5-vortaeuschen","vortäuschen"],"en":["en:w5:pretend","pretend"]},
  {"de":["w5-verhindern","verhindern"],"en":["en:w5:prevent","prevent"]},
  {"de":["w5-einschraenken","einschränken"],"en":["en:restrict:v:main","restrict"]},
  {"de":["r-setzen-durchsetzen","durchsetzen"],"en":["en:w2:enforce","enforce"]},
  {"de":["w5-verpflichten","verpflichten"],"en":["en:w5:oblige","oblige"]},
  {"de":["w5-gewaehren","gewähren"],"en":["en:w5:grant","grant"]},
  {"de":["w5-verweigern","verweigern"],"en":["en:telc26:einbehalten","withhold"]},
  {"de":["b2-ges-vorbeugen","vorbeugen"],"en":["en:w5:prevent","prevent"]},
  {"de":["r2-greifen-begreifen","begreifen"],"en":["en:w5:grasp","grasp"]},
  {"de":["w5-wahrnehmen","wahrnehmen"],"en":["en:w5:perceive","perceive"]},
  {"de":["w5-verschlechtern","verschlechtern"],"en":["en:w5:deteriorate","deteriorate"]},
  {"de":["w5-beschuldigen","beschuldigen"],"en":["en:w5:accuse","accuse"]},
  {"de":["r-recht-rechtfertigen","rechtfertigen"],"en":["en:w5:justify","justify"]},
  {"de":["w5-sich-beteiligen","sich beteiligen"],"en":["en:w5:participate","participate"]},
  {"de":["r2-teilen-verteilen","verteilen"],"en":["en:w5:distribute","distribute"]},
  {"de":["w5-gedeihen","gedeihen"],"en":["en:w5:thrive","thrive"]},
  {"de":["r4-schieben-verschieben","verschieben"],"en":["en:postpone:v:main","postpone"]},
  {"de":["r-geben-vorgeben","vorgeben"],"en":["en:vf:set","set"]},
  {"de":["w5-entscheidend","entscheidend"],"en":["en:w5:crucial","crucial"]},
  {"de":["w5-unerlaesslich","unerlässlich"],"en":["en:m3:essential","essential"]},
  {"de":["w5-bemerkenswert","bemerkenswert"],"en":["en:w5:remarkable","remarkable"]},
  {"de":["w5-beachtlich","beachtlich"],"en":["en:considerable:adj:main","considerable"]},
  {"de":["w5-hervorragend","hervorragend"],"en":["en:w5:outstanding","outstanding"]},
  {"de":["w5-unzureichend","unzureichend"],"en":["en:w5:insufficient","insufficient"]},
  {"de":["w5-ausreichend","ausreichend"],"en":["en:w5:sufficient","sufficient"]},
  {"de":["telc26-angemessen","angemessen"],"en":["en:telc26:angemessen","appropriate"]},
  {"de":["w5-vage","vage"],"en":["en:w5:vague","vague"]},
  {"de":["w5-deutlich","deutlich"],"en":["en:w5:distinct","distinct"]},
  {"de":["w5-offensichtlich","offensichtlich"],"en":["en:w5:obvious","obvious"]},
  {"de":["b1-g2-gruendlich","gründlich"],"en":["en:w5:thorough","thorough"]},
  {"de":["w5-oberflaechlich","oberflächlich"],"en":["en:w5:superficial","superficial"]},
  {"de":["w5-heikel","heikel"],"en":["en:w5:delicate","delicate"]},
  {"de":["w5-umstritten","umstritten"],"en":["en:w5:controversial","controversial"]},
  {"de":["c1-w2-fragwuerdig","fragwürdig"],"en":["en:w5:questionable","questionable"]},
  {"de":["w5-glaubwuerdig","glaubwürdig"],"en":["en:w5:credible","credible"]},
  {"de":["w5-widerspruechlich","widersprüchlich"],"en":["en:w5:contradictory","contradictory"]},
  {"de":["w5-voreilig","voreilig"],"en":["en:w5:hasty","hasty"]},
  {"de":["w5-ruecksichtslos","rücksichtslos"],"en":["en:w5:ruthless","ruthless"]},
  {"de":["w5-leichtsinnig","leichtsinnig"],"en":["en:w5:reckless","reckless"]},
  {"de":["w5-zoegerlich","zögerlich"],"en":["en:w5:reluctant","reluctant"]},
  {"de":["w5-ehrgeizig","ehrgeizig"],"en":["en:w5:ambitious","ambitious"]},
  {"de":["w5-vielseitig","vielseitig"],"en":["en:w5:versatile","versatile"]},
  {"de":["w5-geschickt","geschickt"],"en":["en:w5:skilled","skilled"]},
  {"de":["w5-zerbrechlich","zerbrechlich"],"en":["en:w5:fragile","fragile"]},
  {"de":["b2-umwelt-langlebig","langlebig"],"en":["en:w5:durable","durable"]},
  {"de":["w5-verletzlich","verletzlich"],"en":["en:w5:vulnerable","vulnerable"]},
  {"de":["b1-x27-geduldig","geduldig"],"en":["en:m3:patient","patient"]},
  {"de":["w5-feindselig","feindselig"],"en":["en:w5:hostile","hostile"]},
  {"de":["w5-aufrichtig","aufrichtig"],"en":["en:w5:sincere","sincere"]},
  {"de":["w5-bescheiden","bescheiden"],"en":["en:w5:modest","modest"]},
  {"de":["w5-loyal","loyal"],"en":["en:w5:loyal","loyal"]},
  {"de":["w5-leidenschaftlich","leidenschaftlich"],"en":["en:w5:passionate","passionate"]},
  {"de":["w5-gleichgueltig","gleichgültig"],"en":["en:indifferent:adj:main","indifferent"]},
  {"de":["w5-unvermeidlich","unvermeidlich"],"en":["en:w5:inevitable","inevitable"]},
  {"de":["w5-dauerhaft","dauerhaft"],"en":["en:w5:permanent","permanent"]},
  {"de":["w5-voruebergehend","vorübergehend"],"en":["en:w5:temporary","temporary"]},
  {"de":["it-sec-veraltet","veraltet"],"en":["en:w5:outdated","outdated"]},
  {"de":["w5-zeitgenoessisch","zeitgenössisch"],"en":["en-b2c-contemp","contemporary"]},
  {"de":["w5-allmaehlich","allmählich"],"en":["en:w5:gradual","gradual"]},
  {"de":["w5-drastisch","drastisch"],"en":["en:w5:drastic","drastic"]},
  {"de":["w5-heftig","heftig"],"en":["en:w5:fierce","fierce"]},
  {"de":["w5-streng","streng"],"en":["en:w5:strict","strict"]},
  {"de":["w5-hart","hart"],"en":["en:w5:harsh","harsh"]},
  {"de":["w5-gezielt","gezielt"],"en":["en:w5:targeted","targeted"]},
  {"de":["w5-absichtlich","absichtlich"],"en":["en:w5:deliberate","deliberate"]},
  {"de":["w5-zahlreich","zahlreich"],"en":["en:w5:numerous","numerous"]},
  {"de":["w5-reichlich","reichlich"],"en":["en:w5:ample","ample"]},
  {"de":["b1-g2-geeignet","geeignet"],"en":["en:w5:suitable","suitable"]},
  {"de":["w5-voreingenommen","voreingenommen"],"en":["en:w5:biased","biased"]},
  {"de":["w5-unertraeglich","unerträglich"],"en":["en:w5:unbearable","unbearable"]},
  {"de":["w5-erstaunlich","erstaunlich"],"en":["en:w5:astonishing","astonishing"]},
  {"de":["w5-ueberwaeltigend","überwältigend"],"en":["en:w5:overwhelming","overwhelming"]},
  {"de":["w5-unverzichtbar","unverzichtbar"],"en":["en:w2:indispensable","indispensable"]},
  {"de":["w5-naheliegend","naheliegend"],"en":["en:w5:obvious","obvious"]},
  {"de":["w5-ausmass","das Ausmaß"],"en":["en:w5:extent","extent"]},
  {"de":["w5-hindernis","das Hindernis"],"en":["en:w5:obstacle","obstacle"]},
  {"de":["b1-g2-nachteil","der Nachteil"],"en":["en:drawback:n:main","drawback"]},
  {"de":["w5-anreiz","der Anreiz"],"en":["en:w5:incentive","incentive"]},
  {"de":["w5-umstand","der Umstand"],"en":["en:w5:circumstance","circumstance"]},
  {"de":["r-sprechen-widerspruch","der Widerspruch"],"en":["en:content26:c1-contradiction","contradiction"]},
  {"de":["b2-bez-auseinandersetzung","die Auseinandersetzung"],"en":["en:w5:dispute","dispute"]},
  {"de":["r-nehmen-ausnahme","die Ausnahme"],"en":["en:w5:exception","exception"]},
  {"de":["it-sec-verdacht","der Verdacht"],"en":["en:w5:suspicion","suspicion"]},
  {"de":["r-sehen-absicht","die Absicht"],"en":["en:w5:intention","intention"]},
  {"de":["it-sec-ursache","die Ursache"],"en":["en:w5:cause","cause"]},
  {"de":["b1-g2-verhaeltnis","das Verhältnis"],"en":["en:content26:c1-ratio","ratio"]},
  {"de":["w5-ueberfluss","der Überfluss"],"en":["en:w5:abundance","abundance"]},
  {"de":["w5-belastung","die Belastung"],"en":["en:w5:burden","burden"]},
  {"de":["b2-x27-herausforderung","die Herausforderung"],"en":["en:challenge:n:main","challenge"]},
  {"de":["b1-x27-faehigkeit","die Fähigkeit"],"en":["en:w5:ability","ability"]},
  {"de":["w5-bewusstsein","das Bewusstsein"],"en":["en:w5:awareness","awareness"]},
  {"de":["b2-gesellschaft-vorurteil","das Vorurteil"],"en":["en:w5:prejudice","prejudice"]},
  {"de":["r2-druecken-eindruck","der Eindruck"],"en":["en:vf3:w:impression","impression"]},
  {"de":["w5-vorwand","der Vorwand"],"en":["en:w5:pretext","pretext"]},
  {"de":["w5-verpflichtung","die Verpflichtung"],"en":["en:w5:obligation","obligation"]},
  {"de":["w5-vorrang","der Vorrang"],"en":["en:priority:n:main","priority"]},
  {"de":["b2-gesellschaft-vielfalt","die Vielfalt"],"en":["en:w5:diversity","diversity"]},
  {"de":["w5-neigung","die Neigung"],"en":["en:w5:tendency","tendency"]},
  {"de":["r-fallen-zufall","der Zufall"],"en":["en:w5:coincidence","coincidence"]},
  {"de":["w5-schicksal","das Schicksal"],"en":["en:w5:fate","fate"]},
  {"de":["w5-versuchung","die Versuchung"],"en":["en:w5:temptation","temptation"]},
  {"de":["r3-rufen-ruf","der Ruf"],"en":["en:w5:reputation","reputation"]},
  {"de":["w5-luecke","die Lücke"],"en":["en:w5:gap","gap"]},
  {"de":["r-legen-grundlage","die Grundlage"],"en":["en:w5:foundation","foundation"]},
  {"de":["w5-ansatz","der Ansatz"],"en":["en:w5:approach","approach"]},
  {"de":["it-sec-massnahme","die Maßnahme"],"en":["en:w5:measure","measure"]},
  {"de":["w5-bestandteil","der Bestandteil"],"en":["en:w5:component","component"]},
  {"de":["c1-d23-ueberheblich","überheblich"],"en":["en:w5:arrogant","arrogant"]},
  {"de":["w5-herablassend","herablassend"],"en":["en:w5:condescending","condescending"]},
  {"de":["w5-selbstgefaellig","selbstgefällig"],"en":["en:w5:complacent","complacent"]},
  {"de":["w5-gerissen","gerissen"],"en":["en:w5:cunning","cunning"]},
  {"de":["w5-hinterhaeltig","hinterhältig"],"en":["en:w5:devious","devious"]},
  {"de":["w5-heuchlerisch","heuchlerisch"],"en":["en:w5:hypocritical","hypocritical"]},
  {"de":["w5-stur","stur"],"en":["en:m3:stubborn","stubborn"]},
  {"de":["w5-eigensinnig","eigensinnig"],"en":["en:w5:headstrong","headstrong"]},
  {"de":["w5-gelassen","gelassen"],"en":["en:w5:composed","composed"]},
  {"de":["c1-emo-unbeirrt","unbeirrt"],"en":["en:w5:undeterred","undeterred"]},
  {"de":["w5-zuvorkommend","zuvorkommend"],"en":["en:w5:obliging","obliging"]},
  {"de":["c1-d23-wankelmuetig","wankelmütig"],"en":["en:w5:fickle","fickle"]},
  {"de":["w5-akribisch","akribisch"],"en":["en:w5:meticulous","meticulous"]},
  {"de":["c1-emo-nachtragend","nachtragend"],"en":["en:w5:resentful","resentful"]},
  {"de":["w5-unbekuemmert","unbekümmert"],"en":["en:carefree:adj:main","carefree"]},
  {"de":["w5-abgebrueht","abgebrüht"],"en":["en:w5:hardened","hardened"]},
  {"de":["w5-gewieft","gewieft"],"en":["en:w5:shrewd","shrewd"]},
  {"de":["w5-sich-anbiedern","sich anbiedern"],"en":["en:w5:ingratiate-oneself","ingratiate oneself"]},
  {"de":["w5-brueskieren","brüskieren"],"en":["en:w5:snub","snub"]},
  {"de":["w5-bevormunden","bevormunden"],"en":["en:w5:patronise","patronise"]},
  {"de":["w5-schikanieren","schikanieren"],"en":["en:w5:harass","harass"]},
  {"de":["w5-sich-aufspielen","sich aufspielen"],"en":["en:w5:show-off","show off"]},
  {"de":["w5-einschuechtern","einschüchtern"],"en":["en:w5:intimidate","intimidate"]},
  {"de":["w5-verharmlosen","verharmlosen"],"en":["en:vf3:play-down","play down"]},
  {"de":["w5-sich-herausreden","sich herausreden"],"en":["en:w5:talk-ones-way-out","talk one’s way out"]},
  {"de":["w5-nachempfinden","nachempfinden"],"en":["en:w5:empathise","empathise"]},
  {"de":["b2-d23-verdraengen","verdrängen"],"en":["en:w5:repress","repress"]},
  {"de":["w5-sich-zusammenreissen","sich zusammenreißen"],"en":["en:w5:pull-oneself-together","pull oneself together"]},
  {"de":["b2-d23-zivilcourage","die Zivilcourage"],"en":["en:w5:moral-courage","moral courage"]},
  {"de":["w5-haltung","die Haltung"],"en":["en:w5:stance","stance"]},
  {"de":["w5-fingerspitzengefuehl","das Fingerspitzengefühl"],"en":["en:w5:tact","tact"]},
  {"de":["w5-besserwisser","der Besserwisser"],"en":["en:w5:know-all","know-all"]},
  {"de":["b2-wirtschaft-abwaegen","abwägen"],"en":["en:w5:weigh-up","weigh up"]},
  {"de":["b2-d23-gruebeln","grübeln"],"en":["en:w5:ruminate","ruminate"]},
  {"de":["w5-sich-entsinnen","sich entsinnen"],"en":["en:w5:recollect","recollect"]},
  {"de":["w5-mutmassen","mutmaßen"],"en":["en:w5:speculate","speculate"]},
  {"de":["w5-ergruenden","ergründen"],"en":["en:w5:fathom","fathom"]},
  {"de":["w5-durchschauen","durchschauen"],"en":["en:w5:see-through","see through"]},
  {"de":["c1-x27-hinterfragen","hinterfragen"],"en":["en:w5:question","question"]},
  {"de":["r-legen-festlegen","festlegen"],"en":["en:w5:commit-oneself","commit oneself"]},
  {"de":["w5-schwanken","schwanken"],"en":["en:w5:waver","waver"]},
  {"de":["c1-x27-trugschluss","der Trugschluss"],"en":["en:x27:fallacy","fallacy"]},
  {"de":["w5-bauchgefuehl","das Bauchgefühl"],"en":["en:w5:gut-feeling","gut feeling"]},
  {"de":["b1-g2-ahnung","die Ahnung"],"en":["en:w5:hunch","hunch"]},
  {"de":["w5-verstand","der Verstand"],"en":["en:w5:intellect","intellect"]},
  {"de":["w5-vernunft","die Vernunft"],"en":["en:w5:reason","reason"]},
  {"de":["w5-einsicht","die Einsicht"],"en":["en:w5:insight","insight"]},
  {"de":["w5-dilemma","das Dilemma"],"en":["en:w5:dilemma","dilemma"]},
  {"de":["c1-d23-zwiespalt","der Zwiespalt"],"en":["en:w5:inner-conflict","inner conflict"]},
  {"de":["w5-augenmass","das Augenmaß"],"en":["en:w5:sense-of-proportion","sense of proportion"]},
  {"de":["w5-blinde-fleck","der blinde Fleck"],"en":["en:w5:blind-spot","blind spot"]},
  {"de":["w5-gedankenspiel","das Gedankenspiel"],"en":["en:w5:thought-experiment","thought experiment"]},
  {"de":["w5-willkuer","die Willkür"],"en":["en:w5:arbitrariness","arbitrariness"]},
  {"de":["w5-weitsicht","die Weitsicht"],"en":["en:w5:foresight","foresight"]},
  {"de":["w5-rueckschau","die Rückschau"],"en":["en:w5:hindsight","hindsight"]},
  {"de":["w5-unbewusst","unbewusst"],"en":["en:w5:subconscious","subconscious"]},
  {"de":["w5-scharfsinnig","scharfsinnig"],"en":["en:w5:astute","astute"]},
  {"de":["c1-w2-schluessig","schlüssig"],"en":["en:w5:conclusive","conclusive"]},
  {"de":["w5-abwegig","abwegig"],"en":["en:w5:far-fetched","far-fetched"]},
  {"de":["w5-unentschlossen","unentschlossen"],"en":["en:undecided:adj:main","undecided"]},
  {"de":["w5-eingefahren","eingefahren"],"en":["en:w5:ingrained","ingrained"]},
  {"de":["w5-schlupfloch","das Schlupfloch"],"en":["en:w5:loophole","loophole"]},
  {"de":["w5-kehrtwende","die Kehrtwende"],"en":["en:w5:u-turn","U-turn"]},
  {"de":["w5-erdrutschsieg","der Erdrutschsieg"],"en":["en:w5:landslide-victory","landslide victory"]},
  {"de":["w5-zugestaendnis","das Zugeständnis"],"en":["en:w5:concession","concession"]},
  {"de":["w5-pattsituation","die Pattsituation"],"en":["en:w5:stalemate","stalemate"]},
  {"de":["w5-bestechung","die Bestechung"],"en":["en:w5:bribery","bribery"]},
  {"de":["w5-vetternwirtschaft","die Vetternwirtschaft"],"en":["en:w5:nepotism","nepotism"]},
  {"de":["w5-sprachrohr","das Sprachrohr"],"en":["en:w5:mouthpiece","mouthpiece"]},
  {"de":["w5-aufstand","der Aufstand"],"en":["en:w5:uprising","uprising"]},
  {"de":["w5-waffenstillstand","der Waffenstillstand"],"en":["en:w5:ceasefire","ceasefire"]},
  {"de":["w5-schulterschluss","der Schulterschluss"],"en":["en:w5:closing-of-ranks","closing of ranks"]},
  {"de":["w5-tauziehen","das Tauziehen"],"en":["en:w5:tug-of-war","tug-of-war"]},
  {"de":["c1-x27-spielraum","der Spielraum"],"en":["en:w5:leeway","leeway"]},
  {"de":["w5-zurueckrudern","zurückrudern"],"en":["en:w5:backpedal","backpedal"]},
  {"de":["w5-aushebeln","aushebeln"],"en":["en:d23:undermine","undermine"]},
  {"de":["w5-verwaessern","verwässern"],"en":["en:w5:water-down","water down"]},
  {"de":["w5-unterwandern","unterwandern"],"en":["en:w5:infiltrate","infiltrate"]},
  {"de":["w5-aechten","ächten"],"en":["en:w5:outlaw","outlaw"]},
  {"de":["pro-new-entkraeften","entkräften"],"en":["en:x27:refute","refute"]},
  {"de":["w5-vertuschen","vertuschen"],"en":["en:w5:cover-up","cover up"]},
  {"de":["w5-instrumentalisieren","instrumentalisieren"],"en":["en:w5:exploit","exploit"]},
  {"de":["w5-aufbegehren","aufbegehren"],"en":["en:w5:rebel","rebel"]},
  {"de":["b2-d23-rechtswidrig","rechtswidrig"],"en":["en:w5:unlawful","unlawful"]},
  {"de":["w5-mehrheitsfaehig","mehrheitsfähig"],"en":["en:w5:capable-of-winning-a-majority","capable of winning a majority"]},
  {"de":["w5-parteiuebergreifend","parteiübergreifend"],"en":["en:w5:cross-party","cross-party"]},
  {"de":["r-hand-handlung","die Handlung"],"en":["en:d23:plot","plot"]},
  {"de":["w5-verriss","der Verriss"],"en":["en:w5:scathing-review","scathing review"]},
  {"de":["w5-meisterwerk","das Meisterwerk"],"en":["en-b2c-master","masterpiece"]},
  {"de":["w5-zeitgeist","der Zeitgeist"],"en":["en:w5:zeitgeist","zeitgeist"]},
  {"de":["w5-erzaehlstrang","der Erzählstrang"],"en":["en:w5:narrative-thread","narrative thread"]},
  {"de":["w5-fesseln","fesseln"],"en":["en:w5:captivate","captivate"]},
  {"de":["w5-verkoerpern","verkörpern"],"en":["en:w5:embody","embody"]},
  {"de":["w5-schildern","schildern"],"en":["en:w5:depict","depict"]},
  {"de":["w5-karikieren","karikieren"],"en":["en:w5:caricature","caricature"]},
  {"de":["w5-kuerzen","kürzen"],"en":["en:w5:abridge","abridge"]},
  {"de":["w5-vielschichtig","vielschichtig"],"en":["en:w5:multifaceted","multifaceted"]},
  {"de":["w5-packend","packend"],"en":["en:d23:gripping","gripping"]},
  {"de":["w5-eindringlich","eindringlich"],"en":["en:w5:haunting","haunting"]},
  {"de":["w5-kitschig","kitschig"],"en":["en:w5:kitschy","kitschy"]},
  {"de":["b2-d23-langatmig","langatmig"],"en":["en:w5:long-drawn-out","long-drawn-out"]},
  {"de":["w5-ueberbewertet","überbewertet"],"en":["en:d23:overrated","overrated"]},
  {"de":["w5-hintergruendig","hintergründig"],"en":["en:w5:subtle","subtle"]},
  {"de":["b2-wiss-bahnbrechend","bahnbrechend"],"en":["en:w5:pioneering","pioneering"]},
  {"de":["w5-zeitlos","zeitlos"],"en":["en:w5:timeless","timeless"]},
  {"de":["w5-unverwechselbar","unverwechselbar"],"en":["en:w5:unmistakable","unmistakable"]},
  {"de":["w5-trostlos","trostlos"],"en":["en:w5:bleak","bleak"]},
  {"de":["w5-makellos","makellos"],"en":["en:w5:flawless","flawless"]},
  {"de":["w5-gekuenstelt","gekünstelt"],"en":["en:w5:contrived","contrived"]},
  {"de":["w5-schlendern","schlendern"],"en":["en:w5:stroll","stroll"]},
  {"de":["w5-stapfen","stapfen"],"en":["en:w5:trudge","trudge"]},
  {"de":["w5-huschen","huschen"],"en":["en:w5:dart","dart"]},
  {"de":["w5-taumeln","taumeln"],"en":["en:w5:stagger","stagger"]},
  {"de":["w5-schleichen","schleichen"],"en":["en:w5:creep","creep"]},
  {"de":["w5-stolpern","stolpern"],"en":["en:w5:stumble","stumble"]},
  {"de":["w5-funkeln","funkeln"],"en":["en:w5:sparkle","sparkle"]},
  {"de":["w5-schimmern","schimmern"],"en":["en:w5:shimmer","shimmer"]},
  {"de":["w5-flackern","flackern"],"en":["en:w5:flicker","flicker"]},
  {"de":["w5-rascheln","rascheln"],"en":["en:w5:rustle","rustle"]},
  {"de":["w5-knarren","knarren"],"en":["en:w5:creak","creak"]},
  {"de":["w5-murmeln","murmeln"],"en":["en:w5:murmur","murmur"]},
  {"de":["w5-seufzen","seufzen"],"en":["en:w5:sigh","sigh"]},
  {"de":["w5-kichern","kichern"],"en":["en:w5:giggle","giggle"]},
  {"de":["w5-spaehen","spähen"],"en":["en:w5:peer","peer"]},
  {"de":["w5-blinzeln","blinzeln"],"en":["en:w5:blink","blink"]},
  {"de":["w5-erroeten","erröten"],"en":["en:w5:blush","blush"]},
  {"de":["w5-verschlingen","verschlingen"],"en":["en:w5:devour","devour"]},
  {"de":["w5-durchnaessen","durchnässen"],"en":["en:w5:drench","drench"]},
  {"de":["w5-lodern","lodern"],"en":["en:w5:blaze","blaze"]},
  {"de":["w5-zwielicht","das Zwielicht"],"en":["en:w5:twilight","twilight"]},
  {"de":["w5-morgendaemmerung","die Morgendämmerung"],"en":["en:w5:dawn","dawn"]},
  {"de":["w5-abenddaemmerung","die Abenddämmerung"],"en":["en:w5:dusk","dusk"]},
  {"de":["w5-getoese","das Getöse"],"en":["en:w5:din","din"]},
  {"de":["w5-dickicht","das Dickicht"],"en":["en:w5:thicket","thicket"]},
  {"de":["w5-abgrund","der Abgrund"],"en":["en:w5:abyss","abyss"]},
  {"de":["w5-einoede","die Einöde"],"en":["en:w5:wasteland","wasteland"]},
  {"de":["b2-d23-fernweh","das Fernweh"],"en":["en:w5:wanderlust","wanderlust"]},
  {"de":["w5-mulmig","mulmig"],"en":["en:w5:queasy","queasy"]},
  {"de":["w5-schummrig","schummrig"],"en":["en:w5:dimly-lit","dimly lit"]},
  {"de":["w5-grell","grell"],"en":["en:w5:glaring","glaring"]},
  {"de":["w5-stickig","stickig"],"en":["en:w5:stuffy","stuffy"]},
  {"de":["w5-malerisch","malerisch"],"en":["en:w5:picturesque","picturesque"]},
  {"de":["w5-unheimlich","unheimlich"],"en":["en:w5:eerie","eerie"]},
  {"de":["w5-baufaellig","baufällig"],"en":["en:w5:dilapidated","dilapidated"]},
  {"de":["w5-klamm","klamm"],"en":["en:w5:clammy","clammy"]},
  {"de":["w5-gellend","gellend"],"en":["en:w5:shrill","shrill"]},
  {"de":["w5-allenfalls","allenfalls"],"en":["en:w5:at-best","at best"]},
  {"de":["w5-schlichtweg","schlichtweg"],"en":["en:w5:simply","simply"]},
  {"de":["w5-mitunter","mitunter"],"en":["en:w5:occasionally","occasionally"]},
  {"de":["w5-folglich","folglich"],"en":["en:w5:consequently","consequently"]},
  {"de":["w5-hingegen","hingegen"],"en":["en:w5:by-contrast","by contrast"]},
  {"de":["w5-nichtsdestotrotz","nichtsdestotrotz"],"en":["en:w5:nonetheless","nonetheless"]},
  {"de":["w5-vermeintlich","vermeintlich"],"en":["en:w5:supposedly","supposedly"]},
  {"de":["w5-mutmasslich","mutmaßlich"],"en":["en:w5:presumably","presumably"]},
  {"de":["w5-wohlgemerkt","wohlgemerkt"],"en":["en:w5:mind-you","mind you"]},
  {"de":["w5-notgedrungen","notgedrungen"],"en":["en:w5:out-of-necessity","out of necessity"]},
  {"de":["w5-kurzerhand","kurzerhand"],"en":["en:w5:without-further-ado","without further ado"]},
  {"de":["w5-unweigerlich","unweigerlich"],"en":["en:w5:inevitably","inevitably"]},
  {"de":["w5-zusehends","zusehends"],"en":["en:w5:visibly","visibly"]},
  {"de":["w5-neuerdings","neuerdings"],"en":["en:w5:lately","lately"]},
  {"de":["w5-vorerst","vorerst"],"en":["en:w5:for-the-time-being","for the time being"]},
  {"de":["w5-keineswegs","keineswegs"],"en":["en:w5:by-no-means","by no means"]},
  {"de":["w5-lediglich","lediglich"],"en":["en:w5:merely","merely"]},
  {"de":["w5-nahezu","nahezu"],"en":["en:w5:virtually","virtually"]},
  {"de":["w5-weitgehend","weitgehend"],"en":["en:w5:largely","largely"]},
  {"de":["w5-namentlich","namentlich"],"en":["en:w5:notably","notably"]},
  {"de":["w5-stillschweigend","stillschweigend"],"en":["en:w5:tacitly","tacitly"]},
  {"de":["w5-eigens","eigens"],"en":["en:w5:specifically","specifically"]},
  {"de":["w5-zwangslaeufig","zwangsläufig"],"en":["en:w5:necessarily","necessarily"]},
  {"de":["w5-filterblase","die Filterblase"],"en":["en:w5:filter-bubble","filter bubble"]},
  {"de":["w5-echokammer","die Echokammer"],"en":["en:w5:echo-chamber","echo chamber"]},
  {"de":["w5-ueberwachung","die Überwachung"],"en":["en:w5:surveillance","surveillance"]},
  {"de":["w5-datenmissbrauch","der Datenmissbrauch"],"en":["en:w5:misuse-of-data","misuse of data"]},
  {"de":["w5-reizueberflutung","die Reizüberflutung"],"en":["en:w5:sensory-overload","sensory overload"]},
  {"de":["w5-aufmerksamkeitsspanne","die Aufmerksamkeitsspanne"],"en":["en:w5:attention-span","attention span"]},
  {"de":["w5-deutungsmacht","die Deutungsmacht"],"en":["en:w5:power-of-interpretation","power of interpretation"]},
  {"de":["c1-soc-errungenschaft","die Errungenschaft"],"en":["en:w5:accomplishment","accomplishment"]},
  {"de":["w5-schattenseite","die Schattenseite"],"en":["en:w5:downside","downside"]},
  {"de":["w5-bequemlichkeit","die Bequemlichkeit"],"en":["en:w5:convenience","convenience"]},
  {"de":["w5-quantensprung","der Quantensprung"],"en":["en:w5:quantum-leap","quantum leap"]},
  {"de":["w5-wettruesten","das Wettrüsten"],"en":["en:w5:arms-race","arms race"]},
  {"de":["it-sec-ueberwachen","überwachen"],"en":["en:w5:monitor","monitor"]},
  {"de":["w5-baendigen","bändigen"],"en":["en:w5:tame","tame"]},
  {"de":["w5-entlarven","entlarven"],"en":["en:w5:debunk","debunk"]},
  {"de":["w5-ueberfluten","überfluten"],"en":["en:w5:inundate","inundate"]},
  {"de":["w5-sich-verselbststaendigen","sich verselbstständigen"],"en":["en:w5:take-on-a-life-of-its-own","take on a life of its own"]},
  {"de":["w5-faelschen","fälschen"],"en":["en:w5:forge","forge"]},
  {"de":["w5-nachahmen","nachahmen"],"en":["en:w5:mimic","mimic"]},
  {"de":["it-sec-eindaemmen","eindämmen"],"en":["en:w5:contain","contain"]},
  {"de":["w5-taeuschend-echt","täuschend echt"],"en":["en:w5:deceptively-realistic","deceptively realistic"]},
  {"de":["w5-allgegenwaertig","allgegenwärtig"],"en":["en:w5:ubiquitous","ubiquitous"]},
  {"de":["w5-unausgereift","unausgereift"],"en":["en:w5:half-baked","half-baked"]},
  {"de":["w5-stoeranfaellig","störanfällig"],"en":["en:w5:prone-to-failure","prone to failure"]},
  {"de":["w5-zukunftsweisend","zukunftsweisend"],"en":["en:m4:forward-looking","forward-looking"]},
  {"de":["w5-kluft","die Kluft"],"en":["en:w5:gap","gap"]},
  {"de":["w5-pleite","die Pleite"],"en":["en:w5:bankruptcy","bankruptcy"]},
  {"de":["w5-uebernahme","die Übernahme"],"en":["en:vf:n:takeover","takeover"]},
  {"de":["b2-d23-wohlstand","der Wohlstand"],"en":["en:w5:prosperity","prosperity"]},
  {"de":["w5-schneeballsystem","das Schneeballsystem"],"en":["en:w5:pyramid-scheme","pyramid scheme"]},
  {"de":["w5-marktluecke","die Marktlücke"],"en":["en:w5:gap-in-the-market","gap in the market"]},
  {"de":["w5-erwirtschaften","erwirtschaften"],"en":["en:w5:generate","generate"]},
  {"de":["w5-abwaelzen","abwälzen"],"en":["en:telc26:ausrichten","pass on"]},
  {"de":["w5-horten","horten"],"en":["en:w5:hoard","hoard"]},
  {"de":["w5-florieren","florieren"],"en":["en:w5:flourish","flourish"]},
  {"de":["w5-bezuschussen","bezuschussen"],"en":["en:w5:subsidise","subsidise"]},
  {"de":["w5-erschwinglich","erschwinglich"],"en":["en:x27:affordable","affordable"]},
  {"de":["w5-eintraeglich","einträglich"],"en":["en:w5:profitable","profitable"]},
  {"de":["w5-undurchsichtig","undurchsichtig"],"en":["en:w5:opaque","opaque"]},
  {"de":["w5-wechselbeziehung","die Wechselbeziehung"],"en":["en:w5:interrelation","interrelation"]},
  {"de":["w5-rueckschluss","der Rückschluss"],"en":["en:w5:inference","inference"]},
  {"de":["de-probal-med-1","der Befund"],"en":["en:d23:finding","finding"]},
  {"de":["w5-forschungsgegenstand","der Forschungsgegenstand"],"en":["en:w5:object-of-research","object of research"]},
  {"de":["w5-groessenordnung","die Größenordnung"],"en":["en:w5:order-of-magnitude","order of magnitude"]},
  {"de":["w5-vorstufe","die Vorstufe"],"en":["en:w5:precursor","precursor"]},
  {"de":["c1-x27-untermauern","untermauern"],"en":["en:x27:corroborate","corroborate"]},
  {"de":["b2-wiss-widerlegen","widerlegen"],"en":["en:w5:disprove","disprove"]},
  {"de":["w5-ermitteln","ermitteln"],"en":["en:w5:ascertain","ascertain"]},
  {"de":["w5-veranschlagen","veranschlagen"],"en":["en:w5:estimate","estimate"]},
  {"de":["w5-unerforscht","unerforscht"],"en":["en:w5:unexplored","unexplored"]},
  {"de":["w5-gaengig","gängig"],"en":["en:w5:prevalent","prevalent"]},
  {"de":["w5-wortspiel","das Wortspiel"],"en":["en:w5:pun","pun"]},
  {"de":["b1-g2-schweigen","das Schweigen"],"en":["en:w5:silence","silence"]},
  {"de":["w5-versprecher","der Versprecher"],"en":["en:w5:slip-of-the-tongue","slip of the tongue"]},
  {"de":["w5-ausschmuecken","ausschmücken"],"en":["en:w5:embellish","embellish"]},
  {"de":["w5-beschoenigen","beschönigen"],"en":["en:w5:gloss-over","gloss over"]},
  {"de":["w5-plaudern","plaudern"],"en":["en:w5:chat","chat"]},
  {"de":["w5-schwafeln","schwafeln"],"en":["en:w5:waffle","waffle"]},
  {"de":["b2-d23-laestern","lästern"],"en":["en:w5:badmouth","badmouth"]},
  {"de":["w5-zweideutig","zweideutig"],"en":["en:w5:ambiguous","ambiguous"]},
  {"de":["w5-bissig","bissig"],"en":["en:w5:biting","biting"]},
  {"de":["w5-nichtssagend","nichtssagend"],"en":["en:w5:meaningless","meaningless"]},
  {"de":["w5-weitschweifig","weitschweifig"],"en":["en:w5:rambling","rambling"]},
  {"de":["w5-bildhaft","bildhaft"],"en":["en:w5:figurative","figurative"]},
  {"de":["r-legen-auslegen","auslegen"],"en":["en:w5:construe","construe"]},
  {"de":["w5-unterbinden","unterbinden"],"en":["en:w5:put-a-stop-to","put a stop to"]},
  {"de":["w5-einbuessen","einbüßen"],"en":["en:w5:forfeit","forfeit"]},
  {"de":["w5-sich-anbahnen","sich anbahnen"],"en":["en:w5:be-in-the-offing","be in the offing"]},
  {"de":["w5-ueberwiegen","überwiegen"],"en":["en:w5:outweigh","outweigh"]},
  {"de":["w5-ausschoepfen","ausschöpfen"],"en":["en:w5:exhaust","exhaust"]},
  {"de":["w5-aufwerten","aufwerten"],"en":["en:d23:enhance","enhance"]},
  {"de":["w5-abflauen","abflauen"],"en":["en:w5:abate","abate"]},
  {"de":["w5-ausufern","ausufern"],"en":["en:w5:get-out-of-hand","get out of hand"]},
  {"de":["w5-erliegen","erliegen"],"en":["en:w5:succumb","succumb"]},
  {"de":["w5-fortbestehen","fortbestehen"],"en":["en:w5:persist","persist"]},
  {"de":["w5-entschaerfen","entschärfen"],"en":["en:w5:defuse","defuse"]},
  {"de":["w5-anprangern","anprangern"],"en":["en:w5:denounce","denounce"]},
  {"de":["r3-kennen-verkennen","verkennen"],"en":["en:w5:misjudge","misjudge"]},
  {"de":["w5-schmaelern","schmälern"],"en":["en:w5:diminish","diminish"]},
  {"de":["w5-innewohnen","innewohnen"],"en":["en:w5:be-inherent-in","be inherent in"]},
  {"de":["pro-office-abstimmen","abstimmen"],"en":["en:w5:coordinate","coordinate"]},
  {"de":["w5-delegieren","delegieren"],"en":["en:it4:delegate","delegate"]},
  {"de":["it-sec-protokollieren","protokollieren"],"en":["en:telc26:protokollieren","take minutes"]},
  {"de":["pro-office-schnittstelle","die Schnittstelle"],"en":["en:w5:interface","interface"]},
  {"de":["w5-flurfunk","der Flurfunk"],"en":["en:w5:office-grapevine","office grapevine"]},
  {"de":["w5-betriebsblindheit","die Betriebsblindheit"],"en":["en:w5:organisational-blindness","organisational blindness"]},
  {"de":["w5-zustaendigkeitsbereich","der Zuständigkeitsbereich"],"en":["en:w5:remit","remit"]},
  {"de":["w5-aufpreis","der Aufpreis"],"en":["en:w5:surcharge","surcharge"]},
  {"de":["b2-d23-nebensaison","die Nebensaison"],"en":["en:w5:off-season","off-season"]},
  {"de":["w5-fundsache","die Fundsache"],"en":["en:w5:lost-property","lost property"]},
  {"de":["telc26-entgegenkommen","das Entgegenkommen"],"en":["en:telc26:entgegenkommen","goodwill"]},
  {"de":["w5-bereitstellen","bereitstellen"],"en":["en:w5:provide","provide"]},
  {"de":["w5-ausgebucht","ausgebucht"],"en":["en:w5:fully-booked","fully booked"]},
  {"de":["b2-ges-unvertraeglichkeit","die Unverträglichkeit"],"en":["en:w5:intolerance","intolerance"]},
  {"de":["w5-laufkundschaft","die Laufkundschaft"],"en":["en:w5:walk-in-customers","walk-in customers"]},
  {"de":["w5-haltbarkeit","die Haltbarkeit"],"en":["en:x27:shelf-life","shelf life"]},
  {"de":["w5-gaumen","der Gaumen"],"en":["en:w5:palate","palate"]},
  {"de":["w5-abschmecken","abschmecken"],"en":["en:w5:season-to-taste","season to taste"]},
  {"de":["w5-verfeinern","verfeinern"],"en":["en:pro3:refine","refine"]},
  {"de":["w5-bekoemmlich","bekömmlich"],"en":["en:w5:easy-to-digest","easy to digest"]},
  {"de":["w5-verderblich","verderblich"],"en":["en:pro6:perishable","perishable"]},
  {"de":["w5-schnaeppchen","das Schnäppchen"],"en":["en:d23:bargain","bargain"]},
  {"de":["w5-stammkunde","der Stammkunde"],"en":["en:w5:regular-customer","regular customer"]},
  {"de":["w5-feilschen","feilschen"],"en":["en:w5:haggle","haggle"]},
  {"de":["w5-vorraetig","vorrätig"],"en":["en:w5:in-stock","in stock"]},
  {"de":["w5-reduziert","reduziert"],"en":["en:w5:reduced","reduced"]},
  {"de":["b2-m3-ruecklage","die Rücklage"],"en":["en:w5:reserves","reserves"]},
  {"de":["w5-tilgung","die Tilgung"],"en":["en:w5:repayment","repayment"]},
  {"de":["w5-gewinnspanne","die Gewinnspanne"],"en":["en:profit-margin:n:main","profit margin"]},
  {"de":["w5-eigenkapital","das Eigenkapital"],"en":["en:w5:equity","equity"]},
  {"de":["w5-veruntreuen","veruntreuen"],"en":["en:w5:misappropriate","misappropriate"]},
  {"de":["w5-zahlungsunfaehig","zahlungsunfähig"],"en":["en:w5:insolvent","insolvent"]},
  {"de":["w5-mundpropaganda","die Mundpropaganda"],"en":["en:w5:word-of-mouth","word of mouth"]},
  {"de":["w5-schleichwerbung","die Schleichwerbung"],"en":["en:w5:surreptitious-advertising","surreptitious advertising"]},
  {"de":["w5-aushaengeschild","das Aushängeschild"],"en":["en:w5:flagship","flagship"]},
  {"de":["w5-werbetraeger","der Werbeträger"],"en":["en:w5:advertising-medium","advertising medium"]},
  {"de":["w5-vermarkten","vermarkten"],"en":["en:w5:market","market"]},
  {"de":["w5-anpreisen","anpreisen"],"en":["en:w5:tout","tout"]},
  {"de":["w5-einpraegsam","einprägsam"],"en":["en:w5:catchy","catchy"]},
  {"de":["b2-beruf-quereinsteiger","der Quereinsteiger"],"en":["en:w5:career-changer","career changer"]},
  {"de":["w5-eignung","die Eignung"],"en":["en:w5:suitability","suitability"]},
  {"de":["w5-betriebsklima","das Betriebsklima"],"en":["en:w5:working-atmosphere","working atmosphere"]},
  {"de":["w5-abwerben","abwerben"],"en":["en:w5:poach","poach"]},
  {"de":["w5-freistellen","freistellen"],"en":["en:w5:release-from-duties","release from duties"]},
  {"de":["w5-frueherkennung","die Früherkennung"],"en":["en:w5:early-detection","early detection"]},
  {"de":["w5-linderung","die Linderung"],"en":["en:w5:relief","relief"]},
  {"de":["w5-verabreichen","verabreichen"],"en":["en:pro6:administer","administer"]},
  {"de":["w5-genesen","genesen"],"en":["en:w5:recuperate","recuperate"]},
  {"de":["w5-boesartig","bösartig"],"en":["en:w5:malignant","malignant"]},
  {"de":["w5-gutartig","gutartig"],"en":["en:w5:benign","benign"]},
  {"de":["w5-verschleiss","der Verschleiß"],"en":["en:w5:wear-and-tear","wear and tear"]},
  {"de":["w5-beschaffung","die Beschaffung"],"en":["en:it3:procurement","procurement"]},
  {"de":["w5-transportmittel","das Transportmittel"],"en":["en:w5:means-of-transport","means of transport"]},
  {"de":["w5-verladen","verladen"],"en":["en:w5:load","load"]},
  {"de":["w5-sperrig","sperrig"],"en":["en:w5:bulky","bulky"]},
  {"de":["w5-schweissnaht","die Schweißnaht"],"en":["en:w5:weld","weld"]},
  {"de":["w5-daemmung","die Dämmung"],"en":["en:w2:insulation","insulation"]},
  {"de":["w5-geruest","das Gerüst"],"en":["en:w5:scaffolding","scaffolding"]},
  {"de":["w5-nachruesten","nachrüsten"],"en":["en:pro6:retrofit","retrofit"]},
  {"de":["w5-abdichten","abdichten"],"en":["en:w5:seal","seal"]},
  {"de":["w5-massgeschneidert","maßgeschneidert"],"en":["en:w5:tailor-made","tailor-made"]},
  {"de":["w5-huerde","die Hürde"],"en":["en:w5:hurdle","hurdle"]},
  {"de":["w5-amtsweg","der Amtsweg"],"en":["en:w5:official-channels","official channels"]},
  {"de":["w5-stattgeben","stattgeben"],"en":["en:w5:grant","grant"]},
  {"de":["w5-unzulaessig","unzulässig"],"en":["en:w5:inadmissible","inadmissible"]},
  {"de":["w5-rueckwirkend","rückwirkend"],"en":["en:w5:retroactive","retroactive"]},
  {"de":["w5-steuerhinterziehung","die Steuerhinterziehung"],"en":["en:w5:tax-evasion","tax evasion"]},
  {"de":["w5-geltend-machen","geltend machen"],"en":["en:w5:claim","claim"]},
  {"de":["w5-sich-belaufen","sich belaufen"],"en":["en:w5:amount-to","amount to"]},
  {"de":["w5-absetzbar","absetzbar"],"en":["en:w5:tax-deductible","tax-deductible"]},
  {"de":["w5-kleingedruckte","das Kleingedruckte"],"en":["en:w5:small-print","small print"]},
  {"de":["b2-recht-haften","haften"],"en":["en:w5:be-liable","be liable"]},
  {"de":["w5-nichtig","nichtig"],"en":["en:w5:null-and-void","null and void"]},
  {"de":["w5-bindend","bindend"],"en":["en:pro3:binding","binding"]},
  {"de":["w5-einvernehmlich","einvernehmlich"],"en":["en:w5:amicable","amicable"]},
  {"de":["w5-notwehr","die Notwehr"],"en":["en:w5:self-defence","self-defence"]},
  {"de":["b1-g2-verurteilen","verurteilen"],"en":["en:w5:convict","convict"]},
  {"de":["w5-vernehmen","vernehmen"],"en":["en:w5:interrogate","interrogate"]},
  {"de":["w5-begnadigen","begnadigen"],"en":["en:w5:pardon","pardon"]},
  {"de":["w5-vorsaetzlich","vorsätzlich"],"en":["en:w5:wilful","wilful"]},
  {"de":["b2-medien-verzerrung","die Verzerrung"],"en":["en:w5:distortion","distortion"]},
  {"de":["w5-gewichtung","die Gewichtung"],"en":["en:w5:weighting","weighting"]},
  {"de":["w5-abgleichen","abgleichen"],"en":["en:w5:cross-check","cross-check"]},
  {"de":["w5-anmutung","die Anmutung"],"en":["en:w5:look-and-feel","look and feel"]},
  {"de":["r2-werfen-entwurf","der Entwurf"],"en":["en:w5:draft","draft"]},
  {"de":["r3-laden-ueberladen","überladen"],"en":["en:it4:cluttered","cluttered"]},
  {"de":["w5-schlicht","schlicht"],"en":["en:w5:understated","understated"]},
  {"de":["exp-w5-jemandem-honig-ums-maul-schmieren","Jemandem Honig ums Maul schmieren"],"en":["en:w5x:butter-someone-up","butter someone up"]},
  {"de":["exp-w5-ein-dorn-im-auge-sein","Ein Dorn im Auge sein"],"en":["en:w5x:be-a-thorn-in-someones-side","be a thorn in someone’s side"]},
  {"de":["exp-w5-jemanden-auf-die-palme-bringen","Jemanden auf die Palme bringen"],"en":["en:w5x:drive-someone-up-the-wall","drive someone up the wall"]},
  {"de":["exp-w5-ein-unbeschriebenes-blatt-sein","Ein unbeschriebenes Blatt sein"],"en":["en:w5x:be-an-unknown-quantity","be an unknown quantity"]},
  {"de":["exp-w5-sich-ins-eigene-fleisch-schneiden","Sich ins eigene Fleisch schneiden"],"en":["en:w5x:shoot-yourself-in-the-foot","shoot yourself in the foot"]},
  {"de":["exp-w5-jemandem-einen-korb-geben","Jemandem einen Korb geben"],"en":["en:w5x:turn-someone-down","turn someone down"]},
  {"de":["exp-w5-nicht-auf-den-kopf-gefallen-sein","Nicht auf den Kopf gefallen sein"],"en":["en:w5x:be-no-fool","be no fool"]},
  {"de":["exp-w5-etwas-im-schilde-fuehren","Etwas im Schilde führen"],"en":["en:w5x:be-up-to-something","be up to something"]},
  {"de":["exp-w5-mit-allen-wassern-gewaschen-sein","Mit allen Wassern gewaschen sein"],"en":["en:w5x:know-every-trick-in-the-book","know every trick in the book"]},
  {"de":["exp-w5-sein-herz-auf-der-zunge-tragen","Sein Herz auf der Zunge tragen"],"en":["en:w5x:wear-your-heart-on-your-sleeve","wear your heart on your sleeve"]},
  {"de":["exp-w5-jemandem-auf-der-nase-herumtanzen","Jemandem auf der Nase herumtanzen"],"en":["en:w5x:walk-all-over-someone","walk all over someone"]},
  {"de":["exp-w5-das-kriegsbeil-begraben","Das Kriegsbeil begraben"],"en":["en:w5x:bury-the-hatchet","bury the hatchet"]},
  {"de":["exp-w5-jemandem-das-wort-im-mund-umdrehen","Jemandem das Wort im Mund umdrehen"],"en":["en:w5x:twist-someones-words","twist someone’s words"]},
  {"de":["exp-w5-etwas-an-die-grosse-glocke-haengen","Etwas an die große Glocke hängen"],"en":["en:w5x:shout-something-from-the-rooftops","shout something from the rooftops"]},
  {"de":["exp-w5-dichthalten","dichthalten"],"en":["en:w5x:keep-your-mouth-shut","keep your mouth shut"]},
  {"de":["exp-w5-von-etwas-ein-lied-singen-koennen","Von etwas ein Lied singen können"],"en":["en:w5x:know-all-about-something-from-bitter-exper","know all about something from bitter experience"]},
  {"de":["exp-w5-jemandem-die-wuermer-aus-der-nase-ziehen","Jemandem die Würmer aus der Nase ziehen"],"en":["en:w5x:drag-it-out-of-someone","drag it out of someone"]},
  {"de":["exp-w5-lange-rede-kurzer-sinn","Lange Rede, kurzer Sinn"],"en":["en:w5x:long-story-short","long story short"]},
  {"de":["exp-w5-auf-dem-laufenden-sein","Auf dem Laufenden sein"],"en":["en:w5x:be-up-to-date","be up to date"]},
  {"de":["exp-w5-den-loewenanteil-uebernehmen","Den Löwenanteil übernehmen"],"en":["en:w5x:do-the-lions-share","do the lion’s share"]},
  {"de":["exp-w5-sein-licht-unter-den-scheffel-stellen","Sein Licht unter den Scheffel stellen"],"en":["en:w5x:hide-your-light-under-a-bushel","hide your light under a bushel"]},
  {"de":["exp-w5-von-der-hand-in-den-mund-leben","Von der Hand in den Mund leben"],"en":["en:w5x:live-from-hand-to-mouth","live from hand to mouth"]},
  {"de":["exp-w5-die-erste-geige-spielen","Die erste Geige spielen"],"en":["en:w5x:call-the-tune","call the tune"]},
  {"de":["exp-w5-etwas-mit-links-machen","Etwas mit links machen"],"en":["en:w5x:do-something-with-your-eyes-shut","do something with your eyes shut"]},
  {"de":["exp-w5-sich-ins-zeug-legen","Sich ins Zeug legen"],"en":["en:w5x:pull-out-all-the-stops","pull out all the stops"]},
  {"de":["exp-w5-das-ist-verlorene-liebesmueh","Das ist verlorene Liebesmüh."],"en":["en:w5x:flog-a-dead-horse","flog a dead horse"]},
  {"de":["exp-w5-etwas-aus-dem-boden-stampfen","Etwas aus dem Boden stampfen"],"en":["en:w5x:conjure-something-up-out-of-nowhere","conjure something up out of nowhere"]},
  {"de":["exp-w5-den-karren-aus-dem-dreck-ziehen","Den Karren aus dem Dreck ziehen"],"en":["en:w5x:sort-out-the-mess","sort out the mess"]},
  {"de":["exp-w5-dienst-nach-vorschrift-machen","Dienst nach Vorschrift machen"],"en":["en:w5x:do-the-bare-minimum","do the bare minimum"]},
  {"de":["exp-w5-sich-ins-gemachte-nest-setzen","Sich ins gemachte Nest setzen"],"en":["en:w5x:have-everything-handed-to-you-on-a-plate","have everything handed to you on a plate"]},
  {"de":["exp-w5-das-zuenglein-an-der-waage-sein","Das Zünglein an der Waage sein"],"en":["en:w5x:tip-the-balance","tip the balance"]},
  {"de":["exp-w5-ein-zweischneidiges-schwert-sein","Ein zweischneidiges Schwert sein"],"en":["en:w5x:be-a-double-edged-sword","be a double-edged sword"]},
  {"de":["exp-w5-wie-sand-am-meer","Wie Sand am Meer"],"en":["en:w5x:ten-a-penny","ten a penny"]},
  {"de":["exp-w5-auf-wackligen-beinen-stehen","Auf wackligen Beinen stehen"],"en":["en:w5x:be-on-shaky-ground","be on shaky ground"]},
  {"de":["exp-w5-ein-schuss-in-den-ofen-sein","Ein Schuss in den Ofen sein"],"en":["en:w5x:be-a-complete-flop","be a complete flop"]},
  {"de":["exp-w5-aus-einer-muecke-einen-elefanten-machen","Aus einer Mücke einen Elefanten machen"],"en":["en:w5x:make-a-mountain-out-of-a-molehill","make a mountain out of a molehill"]},
  {"de":["exp-w5-ein-tropfen-auf-den-heissen-stein","Ein Tropfen auf den heißen Stein"],"en":["en:w5x:a-drop-in-the-ocean","a drop in the ocean"]},
  {"de":["exp-w5-jetzt-haben-wir-den-salat","Jetzt haben wir den Salat!"],"en":["en:w5x:now-were-in-a-right-mess","now we’re in a right mess"]},
  {"de":["exp-w5-mit-ach-und-krach","Mit Ach und Krach"],"en":["en:w5x:by-the-skin-of-your-teeth","by the skin of your teeth"]},
  {"de":["exp-w5-in-teufels-kueche-kommen","In Teufels Küche kommen"],"en":["en:w5x:land-in-deep-trouble","land in deep trouble"]},
  {"de":["exp-w5-alle-jubeljahre","Alle Jubeljahre"],"en":["en:once-in-a-blue-moon:chunk:main","once in a blue moon"]},
  {"de":["exp-w5-das-dicke-ende-kommt-noch","Das dicke Ende kommt noch"],"en":["en:w5x:the-worst-is-yet-to-come","the worst is yet to come"]},
  {"de":["exp-w5-etwas-uebers-knie-brechen","Etwas übers Knie brechen"],"en":["en:w5x:rush-into-something","rush into something"]},
  {"de":["exp-w5-farbe-bekennen","Farbe bekennen"],"en":["en:w5x:nail-your-colours-to-the-mast","nail your colours to the mast"]},
  {"de":["exp-w5-die-zelte-abbrechen","Die Zelte abbrechen"],"en":["en:w5x:up-sticks","up sticks"]},
  {"de":["exp-w5-einen-schlussstrich-ziehen","Einen Schlussstrich ziehen"],"en":["en:w5x:draw-a-line-under-something","draw a line under something"]},
  {"de":["exp-w5-mit-offenen-karten-spielen","Mit offenen Karten spielen"],"en":["en:w5x:put-your-cards-on-the-table","put your cards on the table"]},
  {"de":["exp-w5-den-kuerzeren-ziehen","Den Kürzeren ziehen"],"en":["en:w5x:come-off-worse","come off worse"]},
  {"de":["exp-w5-lunte-riechen","Lunte riechen"],"en":["en:w5x:smell-a-rat","smell a rat"]},
  {"de":["exp-w5-das-kleinere-uebel-waehlen","Das kleinere Übel wählen"],"en":["en:w5x:choose-the-lesser-of-two-evils","choose the lesser of two evils"]},
  {"de":["exp-w5-va-banque-spielen","Va banque spielen"],"en":["en:w5x:go-for-broke","go for broke"]},
  {"de":["exp-w5-das-nenne-ich-mal","Das nenne ich mal [X]!"],"en":["en:w5x:now-thats-what-i-call","now that’s what I call [X]"]},
  {"de":["exp-w5-sag-bloss","Sag bloß!"],"en":["en:w5x:you-dont-say","you don’t say!"]},
  {"de":["exp-w5-wo-waren-wir-stehen-geblieben","Wo waren wir stehen geblieben?"],"en":["en:w5x:where-were-we","where were we?"]},
  {"de":["exp-w5-da-hast-du-mich-erwischt","Da hast du mich erwischt."],"en":["en:w5x:youve-got-me-there","you’ve got me there"]},
  {"de":["exp-w5-das-hat-gesessen","Das hat gesessen."],"en":["en:w5x:that-hit-home","that hit home"]},
  {"de":["exp-w5-nicht-zu-fassen","Nicht zu fassen!"],"en":["en:w5x:unbelievable","unbelievable!"]},
  {"de":["exp-w5-das-laesst-sich-hoeren","Das lässt sich hören."],"en":["en:w5x:now-youre-talking","now you’re talking"]},
  {"de":["exp-w5-dem-kann-ich-nur-zustimmen","Dem kann ich nur zustimmen."],"en":["en:x2:couldnt-agree-more","I couldn’t agree more"]},
  {"de":["exp-w5-das-wage-ich-zu-bezweifeln","Das wage ich zu bezweifeln."],"en":["en:w5x:i-beg-to-differ","I beg to differ"]},
  {"de":["exp-w5-das-ist-weit-hergeholt","Das ist weit hergeholt."],"en":["en:w5x:thats-a-stretch","that’s a stretch"]},
  {"de":["exp-w5-das-eine-schliesst-das-andere-nicht-aus","Das eine schließt das andere nicht aus."],"en":["en:w5x:its-not-an-either-or","it’s not an either-or"]},
  {"de":["exp-w5-da-gehen-die-meinungen-auseinander","Da gehen die Meinungen auseinander."],"en":["en:w5x:opinions-differ","opinions differ"]},
  {"de":["exp-w5-unterm-strich","Unterm Strich …"],"en":["en:w5x:on-balance","on balance"]},
  {"de":["exp-w5-halt-mir-den-termin-frei","Halt dir den Termin frei!"],"en":["en:w5x:save-the-date","save the date"]},
  {"de":["exp-w5-koennen-wir-das-spontan-entscheiden","Können wir das spontan entscheiden?"],"en":["en:w5x:can-we-play-it-by-ear","can we play it by ear?"]},
  {"de":["exp-w5-mir-kommt-etwas-dazwischen","Mir kommt etwas dazwischen."],"en":["en:w5x:somethings-come-up","something’s come up"]},
  {"de":["exp-w5-ich-will-dich-nicht-aufhalten","Ich will dich nicht aufhalten."],"en":["en:w5x:i-wont-keep-you","I won’t keep you"]},
  {"de":["exp-w5-wer-weiss-wofuer-es-gut-ist","Wer weiß, wofür es gut ist."],"en":["en:w5x:everything-happens-for-a-reason","everything happens for a reason"]},
  {"de":["exp-w5-ich-habe-ein-offenes-ohr-fuer-dich","Ich habe ein offenes Ohr für dich."],"en":["en:w5x:im-here-if-you-want-to-talk","I’m here if you want to talk"]},
  {"de":["exp-w5-das-ist-nicht-der-rede-wert","Das ist nicht der Rede wert."],"en":["en:w5x:dont-mention-it","don’t mention it"]},
  {"de":["exp-w5-du-hast-was-gut-bei-mir","Du hast was gut bei mir."],"en":["en:w5x:i-owe-you-one","I owe you one"]},
  {"de":["exp-w5-lass-dich-nicht-unterkriegen","Lass dich nicht unterkriegen!"],"en":["en:w5x:dont-let-it-get-you-down","don’t let it get you down"]},
  {"de":["exp-w5-schoen-dass-du-da-bist","Schön, dass du da bist."],"en":["en:w5x:its-good-to-have-you-here","it’s good to have you here"]},
  {"de":["exp-w5-fuehl-dich-gedrueckt","Fühl dich gedrückt!"],"en":["en:w5x:sending-hugs","sending hugs"]},
  {"de":["ch-w5-mir-leuchtet-nicht-ein-warum","Mir leuchtet nicht ein, warum [X]."],"en":["en:w5x:ch:i-fail-to-see-why","I fail to see why [X]."]},
  {"de":["ch-w5-das-mag-sein-aber","Das mag sein, aber [X]."],"en":["en:w5x:ch:that-may-be-so-but","That may be so, but [X]."]},
  {"de":["ch-w5-damit-vergleichen-sie-aepfel-mit-birnen","Damit vergleichen Sie Äpfel mit Birnen."],"en":["en:w5x:ch:thats-like-comparing-apples-and-oranges","That’s like comparing apples and oranges."]},
  {"de":["ch-w5-lassen-sie-mich-den-gedanken-zu-ende-fuehr","Lassen Sie mich den Gedanken zu Ende führen."],"en":["en:w5x:ch:let-me-finish-my-point","Let me finish my point."]},
  {"de":["ch-w5-der-springende-punkt-ist-dass","Der springende Punkt ist, dass [X]."],"en":["en:w5x:ch:the-crux-of-the-matter-is-that","The crux of the matter is that [X]."]},
  {"de":["ch-w5-unter-dem-strich-ueberwiegen","Unter dem Strich überwiegen [X]."],"en":["en:w5x:ch:all-things-considered-outweigh","All things considered, [X] outweigh [Y]."]},
  {"de":["ch-w5-worauf-ich-hinauswill-ist-folgendes","Worauf ich hinauswill, ist Folgendes: [X]."],"en":["en:w5x:ch:what-im-getting-at-is-this","What I’m getting at is this: [X]."]},
  {"de":["ch-w5-das-eine-hat-mit-dem-anderen-nichts-zu-tun","Das eine hat mit dem anderen nichts zu tun."],"en":["en:w5x:ch:the-two-have-nothing-to-do-with-each-other","The two have nothing to do with each other."]},
  {"de":["ch-w5-koennen-sie-das-belegen","Können Sie das belegen?"],"en":["en:w5x:ch:can-you-back-that-up","Can you back that up?"]},
  {"de":["ch-w5-mir-ist-aufgefallen-dass","Mir ist aufgefallen, dass [X]."],"en":["en:w5x:ch:ive-noticed-that","I’ve noticed that [X]."]},
  {"de":["ch-w5-da-ist-noch-luft-nach-oben","Da ist noch Luft nach oben."],"en":["en:w5x:ch:theres-room-for-improvement","There’s room for improvement."]},
  {"de":["ch-w5-besonders-gelungen-finde-ich","Besonders gelungen finde ich [X]."],"en":["en:w5x:ch:what-i-particularly-liked-was","What I particularly liked was [X]."]},
  {"de":["ch-w5-nimm-es-bitte-nicht-persoenlich-aber","Nimm es bitte nicht persönlich, aber [X]."],"en":["en:w5x:ch:please-dont-take-this-personally-but","Please don’t take this personally, but [X]."]},
  {"de":["ch-w5-ich-wuerde-mir-wuenschen-dass","Ich würde mir wünschen, dass [X]."],"en":["en:w5x:ch:id-appreciate-it-if","I’d appreciate it if [X]."]},
  {"de":["ch-w5-danke-fuer-die-ehrliche-rueckmeldung","Danke für die ehrliche Rückmeldung."],"en":["en:w5x:ch:thank-you-for-your-honest-feedback","Thank you for your honest feedback."]},
  {"de":["ch-w5-den-schuh-ziehe-ich-mir-an","Den Schuh ziehe ich mir an."],"en":["en:w5x:ch:ill-own-up-to-that","I’ll own up to that."]},
  {"de":["ch-w5-das-lasse-ich-so-nicht-stehen","Das lasse ich so nicht stehen."],"en":["en:w5x:ch:i-cant-let-that-stand","I can’t let that stand."]},
  {"de":["ch-w5-wie-hast-du-die-situation-erlebt","Wie hast du die Situation erlebt?"],"en":["en:w5x:ch:how-did-you-see-the-situation","How did you see the situation?"]},
  {"de":["ch-w5-ich-moechte-dir-einen-denkanstoss-geben","Ich möchte dir einen Denkanstoß geben: [X]."],"en":["en:w5x:ch:heres-some-food-for-thought","Here’s some food for thought: [X]."]},
  {"de":["ch-w5-woran-koennte-das-liegen","Woran könnte das liegen?"],"en":["en:w5x:ch:what-might-be-the-reason-for-that","What might be the reason for that?"]},
  {"de":["ch-w5-soweit-ich-das-beurteilen-kann","Soweit ich das beurteilen kann, [X]."],"en":["en:content26:ch-judge","As far as I can judge, [X]."]},
  {"de":["ch-w5-das-ist-mit-vorsicht-zu-geniessen","Das ist mit Vorsicht zu genießen."],"en":["en:w5x:ch:that-should-be-taken-with-caution","That should be taken with caution."]},
  {"de":["ch-w5-ich-will-nicht-ausschliessen-dass","Ich will nicht ausschließen, dass [X]."],"en":["en:w5x:ch:i-wouldnt-rule-out-that","I wouldn’t rule out that [X]."]},
  {"de":["ch-w5-wenn-mich-nicht-alles-taeuscht","Wenn mich nicht alles täuscht, [X]."],"en":["en:w5x:ch:if-im-not-mistaken","If I’m not mistaken, [X]."]},
  {"de":["ch-w5-im-grossen-und-ganzen","Im Großen und Ganzen [X]."],"en":["en:w5x:ch:by-and-large","By and large, [X]."]},
  {"de":["ch-w5-streng-genommen","Streng genommen [X]."],"en":["en:w5x:ch:strictly-speaking","Strictly speaking, [X]."]},
  {"de":["ch-w5-um-nicht-zu-sagen","Um nicht zu sagen [X]."],"en":["en:w5x:ch:not-to-say","Not to say [X]."]},
  {"de":["ch-w5-ich-lehne-mich-mal-aus-dem-fenster-und-sag","Ich lehne mich mal aus dem Fenster und sage: [X]."],"en":["en:w5x:ch:ill-go-out-on-a-limb-and-say","I’ll go out on a limb and say [X]."]},
  {"de":["ch-w5-in-gewisser-hinsicht","In gewisser Hinsicht [X]."],"en":["en:w5x:ch:in-some-respects","In some respects, [X]."]},
  {"de":["ch-w5-das-hat-mehr-damit-zu-tun-dass","Das hat mehr damit zu tun, dass [X]."],"en":["en:w5x:ch:it-has-more-to-do-with-the-fact-that","It has more to do with the fact that [X]."]}
]);

/* C1 expansion, third batch (2026-12-23): only pairs with the same meaning. */
GT.link([
  {"de":["w6-zwanghaft","zwanghaft"],"en":["en:w6:compulsive","compulsive"]},
  {"de":["w6-rueckfall","der Rückfall"],"en":["en:w6:relapse","relapse"]},
  {"de":["w6-trauma","das Trauma"],"en":["en:w6:trauma","trauma"]},
  {"de":["w6-selbstmitleid","das Selbstmitleid"],"en":["en:w6:self-pity","self-pity"]},
  {"de":["w6-panikattacke","die Panikattacke"],"en":["en:w6:panic-attack","panic attack"]},
  {"de":["w6-vorfahre","der Vorfahre"],"en":["en:w6:ancestor","ancestor"]},
  {"de":["w6-ausgrabung","die Ausgrabung"],"en":["en:w6:excavation","excavation"]},
  {"de":["w6-sklaverei","die Sklaverei"],"en":["en:w6:slavery","slavery"]},
  {"de":["w6-voelkermord","der Völkermord"],"en":["en:w6:genocide","genocide"]},
  {"de":["w6-graeueltat","die Gräueltat"],"en":["en:w6:atrocity","atrocity"]},
  {"de":["w6-hungersnot","die Hungersnot"],"en":["en:w6:famine","famine"]},
  {"de":["w6-bluetezeit","die Blütezeit"],"en":["en:w6:heyday","heyday"]},
  {"de":["w6-gewissen","das Gewissen"],"en":["en:w6:conscience","conscience"]},
  {"de":["w6-tugend","die Tugend"],"en":["en:w6:virtue","virtue"]},
  {"de":["w6-laster","das Laster"],"en":["en:w6:vice","vice"]},
  {"de":["w6-willensfreiheit","die Willensfreiheit"],"en":["en:w6:free-will","free will"]},
  {"de":["b2-medien-einwilligung","die Einwilligung"],"en":["en:w6:consent","consent"]},
  {"de":["w6-doppelmoral","die Doppelmoral"],"en":["en:w6:double-standard","double standard"]},
  {"de":["w6-selbstlos","selbstlos"],"en":["en:w6:selfless","selfless"]},
  {"de":["w6-bedingungslos","bedingungslos"],"en":["en:w6:unconditional","unconditional"]},
  {"de":["w6-ballungsraum","der Ballungsraum"],"en":["en:w6:conurbation","conurbation"]},
  {"de":["w6-zersiedelung","die Zersiedelung"],"en":["en:w6:urban-sprawl","urban sprawl"]},
  {"de":["r5-reissen-abreissen","abreißen"],"en":["en:w6:demolish","demolish"]},
  {"de":["w6-fassade","die Fassade"],"en":["en:w6:facade","facade"]},
  {"de":["w6-kuppel","die Kuppel"],"en":["en:w6:dome","dome"]},
  {"de":["w6-schandfleck","der Schandfleck"],"en":["en:w6:eyesore","eyesore"]},
  {"de":["w6-leitartikel","der Leitartikel"],"en":["en:w6:editorial","editorial"]},
  {"de":["w6-reisserisch","reißerisch"],"en":["en:w6:sensationalist","sensationalist"]},
  {"de":["w6-zensieren","zensieren"],"en":["en:w6:censor","censor"]},
  {"de":["w6-rhetorik","die Rhetorik"],"en":["en:w6:rhetoric","rhetoric"]},
  {"de":["w6-pointe","die Pointe"],"en":["en:w6:punchline","punchline"]},
  {"de":["b2-d23-treibhausgas","das Treibhausgas"],"en":["en:w6:greenhouse-gas","greenhouse gas"]},
  {"de":["w6-ausstossen","ausstoßen"],"en":["en:w6:emit","emit"]},
  {"de":["w6-windpark","der Windpark"],"en":["en:w6:wind-farm","wind farm"]},
  {"de":["b2-d23-windkraftanlage","die Windkraftanlage"],"en":["en:w6:wind-turbine","wind turbine"]},
  {"de":["w6-stromnetz","das Stromnetz"],"en":["en:w6:power-grid","power grid"]},
  {"de":["w6-daemmen","dämmen"],"en":["en:w6:insulate","insulate"]},
  {"de":["w6-waermepumpe","die Wärmepumpe"],"en":["en:w6:heat-pump","heat pump"]},
  {"de":["w6-hitzewelle","die Hitzewelle"],"en":["en:w6:heatwave","heatwave"]},
  {"de":["w6-kipppunkt","der Kipppunkt"],"en":["en:w6:tipping-point","tipping point"]},
  {"de":["w6-unumkehrbar","unumkehrbar"],"en":["en:w6:irreversible","irreversible"]},
  {"de":["w6-karg","karg"],"en":["en:w6:barren","barren"]},
  {"de":["w6-auswandern","auswandern"],"en":["en:w6:emigrate","emigrate"]},
  {"de":["b1-g2-asyl","das Asyl"],"en":["en:w6:asylum","asylum"]},
  {"de":["r4-schieben-abschieben","abschieben"],"en":["en:w6:deport","deport"]},
  {"de":["w6-zugehoerigkeitsgefuehl","das Zugehörigkeitsgefühl"],"en":["en:w6:sense-of-belonging","sense of belonging"]},
  {"de":["w6-zweisprachig","zweisprachig"],"en":["en:w6:bilingual","bilingual"]},
  {"de":["w6-muttersprachler","der Muttersprachler"],"en":["en:w6:native-speaker","native speaker"]},
  {"de":["w6-fremdenfeindlich","fremdenfeindlich"],"en":["en:w6:xenophobic","xenophobic"]},
  {"de":["w6-kulturschock","der Kulturschock"],"en":["en:w6:culture-shock","culture shock"]},
  {"de":["w6-exil","das Exil"],"en":["en:w6:exile","exile"]},
  {"de":["b1-g2-fliehen","fliehen"],"en":["en:w6:flee","flee"]},
  {"de":["w6-zuflucht","die Zuflucht"],"en":["en:w6:refuge","refuge"]},
  {"de":["w6-zinseszins","der Zinseszins"],"en":["en:w6:compound-interest","compound interest"]},
  {"de":["w6-zinssatz","der Zinssatz"],"en":["en:w6:interest-rate","interest rate"]},
  {"de":["w6-glaeubiger","der Gläubiger"],"en":["en:w6:creditor","creditor"]},
  {"de":["w6-pleitegehen","pleitegehen"],"en":["en:w6:go-bust","go bust"]},
  {"de":["w6-vererben","vererben"],"en":["en:w6:bequeath","bequeath"]},
  {"de":["w6-vermoegen","das Vermögen"],"en":["en:w6:fortune","fortune"]},
  {"de":["w6-wohlhabend","wohlhabend"],"en":["en:w6:well-off","well-off"]},
  {"de":["w6-mittellos","mittellos"],"en":["en:w6:destitute","destitute"]},
  {"de":["w6-sparsam","sparsam"],"en":["en:w6:thrifty","thrifty"]},
  {"de":["w6-geizig","geizig"],"en":["en:w6:stingy","stingy"]},
  {"de":["w6-verschwenderisch","verschwenderisch"],"en":["en:w6:extravagant","extravagant"]},
  {"de":["w6-verprassen","verprassen"],"en":["en:w6:squander","squander"]},
  {"de":["w6-risikoscheu","risikoscheu"],"en":["en:w6:risk-averse","risk-averse"]},
  {"de":["w6-komplize","der Komplize"],"en":["en:w6:accomplice","accomplice"]},
  {"de":["w6-beweggrund","der Beweggrund"],"en":["en:w6:motive","motive"]},
  {"de":["w6-gestehen","gestehen"],"en":["en:w6:confess","confess"]},
  {"de":["w6-haeftling","der Häftling"],"en":["en:w6:inmate","inmate"]},
  {"de":["w6-rache","die Rache"],"en":["en:w6:revenge","revenge"]},
  {"de":["w6-totschlag","der Totschlag"],"en":["en:w6:manslaughter","manslaughter"]},
  {"de":["w6-erpressen","erpressen"],"en":["en:w6:blackmail","blackmail"]},
  {"de":["w6-geisel","die Geisel"],"en":["en:w6:hostage","hostage"]},
  {"de":["w6-tatort","der Tatort"],"en":["en:w6:crime-scene","crime scene"]},
  {"de":["w6-haftbefehl","der Haftbefehl"],"en":["en:w6:arrest-warrant","arrest warrant"]},
  {"de":["w6-verhoer","das Verhör"],"en":["en:w6:interrogation","interrogation"]},
  {"de":["w6-beschlagnahmen","beschlagnahmen"],"en":["en:w6:seize","seize"]},
  {"de":["w6-justizirrtum","der Justizirrtum"],"en":["en:w6:miscarriage-of-justice","miscarriage of justice"]},
  {"de":["w6-gestank","der Gestank"],"en":["en:w6:stench","stench"]},
  {"de":["w6-modrig","modrig"],"en":["en:w6:musty","musty"]},
  {"de":["w6-beissend","beißend"],"en":["en:w6:acrid","acrid"]},
  {"de":["w6-fade","fade"],"en":["en:w6:bland","bland"]},
  {"de":["w6-kribbeln","kribbeln"],"en":["en:w6:tingle","tingle"]},
  {"de":["w6-pochen","pochen"],"en":["en:w6:throb","throb"]},
  {"de":["w6-zittern","zittern"],"en":["en:w6:tremble","tremble"]},
  {"de":["w6-gaehnen","gähnen"],"en":["en:w6:yawn","yawn"]},
  {"de":["w6-tasten","tasten"],"en":["en:w6:grope","grope"]},
  {"de":["w6-schluerfen","schlürfen"],"en":["en:w6:slurp","slurp"]},
  {"de":["w6-gedaempft","gedämpft"],"en":["en:w6:muffled","muffled"]},
  {"de":["w6-ohrenbetaeubend","ohrenbetäubend"],"en":["en:w6:deafening","deafening"]},
  {"de":["w6-verschwommen","verschwommen"],"en":["en:w6:blurred","blurred"]},
  {"de":["w6-staemmig","stämmig"],"en":["en:w6:stocky","stocky"]},
  {"de":["w6-gebrechlich","gebrechlich"],"en":["en:w6:frail","frail"]},
  {"de":["w6-keuchen","keuchen"],"en":["en:w6:pant","pant"]},
  {"de":["w6-humpeln","humpeln"],"en":["en:w6:limp","limp"]},
  {"de":["w6-gaensehaut","die Gänsehaut"],"en":["en:w6:goosebumps","goosebumps"]},
  {"de":["w6-wahrnehmbar","wahrnehmbar"],"en":["en:w6:perceptible","perceptible"]},
  {"de":["w6-haltlos","haltlos"],"en":["en:w6:unfounded","unfounded"]},
  {"de":["w6-hanebuechen","hanebüchen"],"en":["en:w6:preposterous","preposterous"]},
  {"de":["w6-betraechtlich","beträchtlich"],"en":["en:w6:substantial","substantial"]},
  {"de":["w6-eklatant","eklatant"],"en":["en:w6:blatant","blatant"]},
  {"de":["w6-frappierend","frappierend"],"en":["en:w6:striking","striking"]},
  {"de":["w6-dubios","dubios"],"en":["en:w6:dubious","dubious"]},
  {"de":["w6-zwielichtig","zwielichtig"],"en":["en:w6:shady","shady"]},
  {"de":["b1-g2-vergeblich","vergeblich"],"en":["en:w6:futile","futile"]},
  {"de":["w6-hartnaeckig","hartnäckig"],"en":["en:w6:persistent","persistent"]},
  {"de":["w6-unermuedlich","unermüdlich"],"en":["en:w6:tireless","tireless"]},
  {"de":["w6-kurzlebig","kurzlebig"],"en":["en:w6:short-lived","short-lived"]},
  {"de":["w6-sprunghaft","sprunghaft"],"en":["en:w6:erratic","erratic"]},
  {"de":["w6-tadellos","tadellos"],"en":["en:w6:impeccable","impeccable"]},
  {"de":["w6-ueppig","üppig"],"en":["en:w6:lavish","lavish"]},
  {"de":["w6-unscheinbar","unscheinbar"],"en":["en:w6:inconspicuous","inconspicuous"]},
  {"de":["w6-mittelmaessig","mittelmäßig"],"en":["en:w6:mediocre","mediocre"]},
  {"de":["w6-verworren","verworren"],"en":["en:w6:convoluted","convoluted"]},
  {"de":["w6-bilanz-ziehen","Bilanz ziehen"],"en":["en:w6:take-stock","take stock"]},
  {"de":["w6-partei-ergreifen","Partei ergreifen"],"en":["en:w6:take-sides","take sides"]},
  {"de":["w6-in-kraft-treten","in Kraft treten"],"en":["en:w6:come-into-force","come into force"]},
  {"de":["w6-zum-erliegen-kommen","zum Erliegen kommen"],"en":["en:w6:come-to-a-standstill","come to a standstill"]},
  {"de":["w6-zum-opfer-fallen","zum Opfer fallen"],"en":["en:w6:fall-victim-to","fall victim to"]},
  {"de":["w6-gefahr-laufen","Gefahr laufen"],"en":["en:w6:run-the-risk","run the risk"]},
  {"de":["w6-anspruch-erheben","Anspruch erheben"],"en":["en:w6:lay-claim-to","lay claim to"]},
  {"de":["w6-zur-rechenschaft-ziehen","zur Rechenschaft ziehen"],"en":["en:w6:hold-accountable","hold accountable"]},
  {"de":["w6-gerecht-werden","gerecht werden"],"en":["en:w6:do-justice-to","do justice to"]},
  {"de":["w6-aufsehen-erregen","Aufsehen erregen"],"en":["en:w6:cause-a-stir","cause a stir"]},
  {"de":["w6-vorahnung","die Vorahnung"],"en":["en:w6:premonition","premonition"]},
  {"de":["w6-geistesblitz","der Geistesblitz"],"en":["en:w6:brainwave","brainwave"]},
  {"de":["w6-leichtglaeubig","leichtgläubig"],"en":["en:w6:gullible","gullible"]},
  {"de":["w6-geistesabwesend","geistesabwesend"],"en":["en:w6:absent-minded","absent-minded"]},
  {"de":["w6-leinwand","die Leinwand"],"en":["en:w6:canvas","canvas"]},
  {"de":["w6-protagonist","der Protagonist"],"en":["en:w6:protagonist","protagonist"]},
  {"de":["b2-d23-zugabe","die Zugabe"],"en":["en:w6:encore","encore"]},
  {"de":["w6-ergreifend","ergreifend"],"en":["en:w6:poignant","poignant"]},
  {"de":["w6-verbuendete","der Verbündete"],"en":["en:w6:ally","ally"]},
  {"de":["w6-vermitteln","vermitteln"],"en":["en:w6:mediate","mediate"]},
  {"de":["w6-gewaltenteilung","die Gewaltenteilung"],"en":["en:w6:separation-of-powers","separation of powers"]},
  {"de":["w6-gesichtserkennung","die Gesichtserkennung"],"en":["en:w6:facial-recognition","facial recognition"]},
  {"de":["w6-automatisieren","automatisieren"],"en":["en:w6:automate","automate"]},
  {"de":["w6-technikaffin","technikaffin"],"en":["en:w6:tech-savvy","tech-savvy"]},
  {"de":["w6-viral-gehen","viral gehen"],"en":["en:w6:go-viral","go viral"]},
  {"de":["w6-spielerei","die Spielerei"],"en":["en:w6:gimmick","gimmick"]},
  {"de":["w6-prahlen","prahlen"],"en":["en:w6:boast","boast"]},
  {"de":["w6-schmeicheln","schmeicheln"],"en":["en:w6:flatter","flatter"]},
  {"de":["w6-trotzig","trotzig"],"en":["en:w6:defiant","defiant"]},
  {"de":["w6-taktlos","taktlos"],"en":["en:w6:tactless","tactless"]},
  {"de":["w6-aufdringlich","aufdringlich"],"en":["en:w6:pushy","pushy"]},
  {"de":["b1-g2-voraussetzung","die Voraussetzung"],"en":["en:w6:prerequisite","prerequisite"]},
  {"de":["w6-bruchteil","der Bruchteil"],"en":["en:w6:fraction","fraction"]},
  {"de":["w6-ausgangspunkt","der Ausgangspunkt"],"en":["en:w6:starting-point","starting point"]},
  {"de":["w6-verhaengen","verhängen"],"en":["en:w6:impose","impose"]},
  {"de":["w6-selbstfuersorge","die Selbstfürsorge"],"en":["en:w6:self-care","self-care"]},
  {"de":["w6-machbarkeitsstudie","die Machbarkeitsstudie"],"en":["en:w6:feasibility-study","feasibility study"]},
  {"de":["pro-b6-alleinstellungsmerkmal","das Alleinstellungsmerkmal"],"en":["en:w6:unique-selling-point","unique selling point"]},
  {"de":["w6-patentinhaber","der Patentinhaber"],"en":["en:w6:patent-holder","patent holder"]},
  {"de":["w6-tochtergesellschaft","die Tochtergesellschaft"],"en":["en:w6:subsidiary","subsidiary"]},
  {"de":["w6-aufsichtsrat","der Aufsichtsrat"],"en":["en:w6:supervisory-board","supervisory board"]},
  {"de":["w6-zeitreihe","die Zeitreihe"],"en":["en:w6:time-series","time series"]},
  {"de":["w6-farbverlauf","der Farbverlauf"],"en":["en:w6:gradient","gradient"]},
  {"de":["w6-raeumungsverkauf","der Räumungsverkauf"],"en":["en:w6:clearance-sale","clearance sale"]},
  {"de":["w6-eigenmarke","die Eigenmarke"],"en":["en:w6:own-brand","own brand"]},
  {"de":["w6-zwischenhaendler","der Zwischenhändler"],"en":["en:w6:middleman","middleman"]},
  {"de":["exp-w6-jemandem-den-wind-aus-den-segeln-nehmen","Jemandem den Wind aus den Segeln nehmen"],"en":["en:w6x:take-the-wind-out-of-someones-sails","take the wind out of someone’s sails"]},
  {"de":["exp-w6-jemandem-ein-x-fuer-ein-u-vormachen","Jemandem ein X für ein U vormachen"],"en":["en:w6x:pull-the-wool-over-someones-eyes","pull the wool over someone’s eyes"]},
  {"de":["exp-w6-jemandem-in-den-ruecken-fallen","Jemandem in den Rücken fallen"],"en":["en:w6x:stab-someone-in-the-back","stab someone in the back"]},
  {"de":["exp-w6-ein-wolf-im-schafspelz-sein","Ein Wolf im Schafspelz sein"],"en":["en:w6x:a-wolf-in-sheeps-clothing","a wolf in sheep’s clothing"]},
  {"de":["exp-w6-nicht-alle-tassen-im-schrank-haben","Nicht alle Tassen im Schrank haben"],"en":["en:w6x:have-a-screw-loose","have a screw loose"]},
  {"de":["exp-w6-kein-waesserchen-trueben-koennen","Kein Wässerchen trüben können"],"en":["en:w6x:butter-wouldnt-melt-in-someones-mouth","butter wouldn’t melt in someone’s mouth"]},
  {"de":["exp-w6-jemandem-wie-aus-dem-gesicht-geschnitten-s","Jemandem wie aus dem Gesicht geschnitten sein"],"en":["en:w6x:be-the-spitting-image-of-someone","be the spitting image of someone"]},
  {"de":["exp-w6-eine-leiche-im-keller-haben","Eine Leiche im Keller haben"],"en":["en:w6x:have-a-skeleton-in-the-cupboard","have a skeleton in the cupboard"]},
  {"de":["exp-w6-perlen-vor-die-saeue-werfen","Perlen vor die Säue werfen"],"en":["en:w6x:cast-pearls-before-swine","cast pearls before swine"]},
  {"de":["exp-w6-dampf-ablassen","Dampf ablassen"],"en":["en:w6x:let-off-steam","let off steam"]},
  {"de":["exp-w6-mit-jemandem-ein-huehnchen-zu-rupfen-haben","Mit jemandem ein Hühnchen zu rupfen haben"],"en":["en:w6x:have-a-bone-to-pick-with-someone","have a bone to pick with someone"]},
  {"de":["exp-idiom-d23-jemanden-im-stich-lassen","Jemanden im Stich lassen"],"en":["en:w6x:leave-someone-in-the-lurch","leave someone in the lurch"]},
  {"de":["exp-idiom-selben-boot","Im selben Boot sitzen."],"en":["en:w6x:be-in-the-same-boat","be in the same boat"]},
  {"de":["exp-idiom-d23-jemandem-die-leviten-lesen","Jemandem die Leviten lesen"],"en":["en:w6x:read-someone-the-riot-act","read someone the riot act"]},
  {"de":["exp-w6-das-letzte-wort-haben","Das letzte Wort haben"],"en":["en:w6x:have-the-last-word","have the last word"]},
  {"de":["exp-w6-etwas-fuer-bare-muenze-nehmen","Etwas für bare Münze nehmen"],"en":["en:w6x:take-something-at-face-value","take something at face value"]},
  {"de":["exp-w6-eins-und-eins-zusammenzaehlen","Eins und eins zusammenzählen"],"en":["en:w6x:put-two-and-two-together","put two and two together"]},
  {"de":["exp-w6-gegen-eine-wand-reden","Gegen eine Wand reden"],"en":["en:w6x:talk-to-a-brick-wall","talk to a brick wall"]},
  {"de":["exp-w6-kein-sterbenswoertchen-sagen","Kein Sterbenswörtchen sagen"],"en":["en:w6x:not-breathe-a-word","not breathe a word"]},
  {"de":["exp-w6-der-groschen-ist-gefallen","Der Groschen ist gefallen"],"en":["en:w6x:the-penny-drops","the penny drops"]},
  {"de":["exp-w6-aus-der-luft-gegriffen-sein","Aus der Luft gegriffen sein"],"en":["en:w6x:pluck-something-out-of-thin-air","pluck something out of thin air"]},
  {"de":["exp-idiom-faden","Den Faden verlieren"],"en":["en:w6x:lose-the-thread","lose the thread"]},
  {"de":["exp-idiom-d23-das-blaue-vom-himmel-versprechen","Das Blaue vom Himmel versprechen"],"en":["en:w6x:promise-the-earth","promise the earth"]},
  {"de":["exp-w6-jemandem-einen-strich-durch-die-rechnung-m","Jemandem einen Strich durch die Rechnung machen"],"en":["en:w6x:throw-a-spanner-in-the-works","throw a spanner in the works"]},
  {"de":["exp-w6-kinderkrankheiten-haben","Kinderkrankheiten haben"],"en":["en:w6x:have-teething-problems","have teething problems"]},
  {"de":["exp-w6-zum-alten-eisen-gehoeren","Zum alten Eisen gehören"],"en":["en:w6x:be-on-the-scrapheap","be on the scrapheap"]},
  {"de":["exp-w6-die-faeden-ziehen","Die Fäden ziehen"],"en":["en:w6x:pull-the-strings","pull the strings"]},
  {"de":["exp-idiom-d23-den-guertel-enger-schnallen","Den Gürtel enger schnallen"],"en":["en:w6x:tighten-your-belt","tighten your belt"]},
  {"de":["exp-idiom-gruenes-licht","Grünes Licht geben."],"en":["en:w6x:give-something-the-green-light","give something the green light"]},
  {"de":["exp-w6-licht-am-ende-des-tunnels-sehen","Licht am Ende des Tunnels sehen"],"en":["en:w6x:light-at-the-end-of-the-tunnel","light at the end of the tunnel"]},
  {"de":["exp-w6-schnee-von-gestern-sein","Schnee von gestern sein"],"en":["en:w6x:be-yesterdays-news","be yesterday’s news"]},
  {"de":["exp-w6-zwischen-baum-und-borke-stecken","Zwischen Baum und Borke stecken"],"en":["en:w6x:between-a-rock-and-a-hard-place","between a rock and a hard place"]},
  {"de":["exp-w6-auf-der-kippe-stehen","Auf der Kippe stehen"],"en":["en:w6x:hang-in-the-balance","hang in the balance"]},
  {"de":["exp-w6-auf-sand-gebaut-sein","Auf Sand gebaut sein"],"en":["en:w6x:be-built-on-sand","be built on sand"]},
  {"de":["exp-w6-ein-zankapfel-sein","Ein Zankapfel sein"],"en":["en:w6x:a-bone-of-contention","a bone of contention"]},
  {"de":["exp-w6-wie-ein-kartenhaus-zusammenfallen","Wie ein Kartenhaus zusammenfallen"],"en":["en:w6x:collapse-like-a-house-of-cards","collapse like a house of cards"]},
  {"de":["exp-w6-der-teufel-steckt-im-detail","Der Teufel steckt im Detail"],"en":["en:w6x:the-devil-is-in-the-detail","the devil is in the detail"]},
  {"de":["exp-w6-aus-dem-schneider-sein","Aus dem Schneider sein"],"en":["en:w6x:be-off-the-hook","be off the hook"]},
  {"de":["exp-w6-jemandem-durch-die-lappen-gehen","Jemandem durch die Lappen gehen"],"en":["en:w6x:slip-through-your-fingers","slip through your fingers"]},
  {"de":["exp-w6-mit-seinem-latein-am-ende-sein","Mit seinem Latein am Ende sein"],"en":["en:w6x:be-at-your-wits-end","be at your wits’ end"]},
  {"de":["exp-idiom-kopf-sand","Den Kopf in den Sand stecken"],"en":["en:w6x:bury-your-head-in-the-sand","bury your head in the sand"]},
  {"de":["exp-w6-ein-strohfeuer-sein","Ein Strohfeuer sein"],"en":["en:w6x:a-flash-in-the-pan","a flash in the pan"]},
  {"de":["exp-w6-das-pferd-von-hinten-aufzaeumen","Das Pferd von hinten aufzäumen"],"en":["en:w6x:put-the-cart-before-the-horse","put the cart before the horse"]},
  {"de":["exp-w6-den-weg-des-geringsten-widerstands-gehen","Den Weg des geringsten Widerstands gehen"],"en":["en:w6x:take-the-path-of-least-resistance","take the path of least resistance"]},
  {"de":["exp-w6-das-kind-mit-dem-bade-ausschuetten","Das Kind mit dem Bade ausschütten"],"en":["en:w6x:throw-the-baby-out-with-the-bathwater","throw the baby out with the bathwater"]},
  {"de":["exp-w6-wer-a-sagt-muss-auch-b-sagen","Wer A sagt, muss auch B sagen"],"en":["en:w6x:in-for-a-penny-in-for-a-pound","in for a penny, in for a pound"]},
  {"de":["exp-w6-gute-miene-zum-boesen-spiel-machen","Gute Miene zum bösen Spiel machen"],"en":["en:w6x:grin-and-bear-it","grin and bear it"]},
  {"de":["exp-idiom-d23-den-stier-bei-den-hoernern-packen","Den Stier bei den Hörnern packen"],"en":["en:w6x:take-the-bull-by-the-horns","take the bull by the horns"]},
  {"de":["exp-idiom-eine-karte","Alles auf eine Karte setzen."],"en":["en:w6x:put-all-your-eggs-in-one-basket","put all your eggs in one basket"]},
  {"de":["exp-idiom-d23-den-spiess-umdrehen","Den Spieß umdrehen"],"en":["en:w6x:turn-the-tables","turn the tables"]},
  {"de":["exp-w6-gut-zu-wissen","Gut zu wissen."],"en":["en:w6x:good-to-know","Good to know."]},
  {"de":["exp-w6-darauf-kannst-du-gift-nehmen","Darauf kannst du Gift nehmen!"],"en":["en:w6x:you-can-bet-your-life-on-it","You can bet your life on it."]},
  {"de":["exp-w6-so-klein-ist-die-welt","So klein ist die Welt!"],"en":["en:w6x:its-a-small-world","It’s a small world!"]},
  {"de":["exp-w6-das-ist-jacke-wie-hose","Das ist Jacke wie Hose."],"en":["en:w6x:its-six-of-one-and-half-a-dozen-of-the-oth","It’s six of one and half a dozen of the other."]},
  {"de":["exp-w6-das-ist-schon-die-halbe-miete","Das ist schon die halbe Miete."],"en":["en:w6x:thats-half-the-battle","That’s half the battle."]},
  {"de":["exp-w6-wie-mans-nimmt","Wie man’s nimmt."],"en":["en:w6x:it-depends-how-you-look-at-it","It depends how you look at it."]},
  {"de":["exp-w6-das-bleibt-unter-uns","Das bleibt unter uns."],"en":["en:w6x:thats-between-you-and-me","That’s between you and me."]},
  {"de":["exp-w6-alles-zu-seiner-zeit","Alles zu seiner Zeit."],"en":["en:w6x:all-in-good-time","All in good time."]},
  {"de":["exp-w6-noch-ist-nicht-aller-tage-abend","Noch ist nicht aller Tage Abend."],"en":["en:w6x:its-not-over-yet","It’s not over yet."]},
  {"de":["exp-w6-hals-und-beinbruch","Hals- und Beinbruch!"],"en":["en:w6x:break-a-leg","Break a leg!"]},
  {"de":["exp-slang-w5-schwaenzen","schwänzen"],"en":["en:w6x:slang:skive-off","skive off"]},
  {"de":["exp-slang-d23-verarschen","verarschen"],"en":["en:w6x:slang:take-the-piss","take the piss"]},
  {"de":["ch-w6-du-glaubst-nicht-was-mir-passiert-ist","Du glaubst nicht, was mir passiert ist!"],"en":["en:w6x:ch:youll-never-guess-what-happened","You’ll never guess what happened."]},
  {"de":["ch-w6-das-muss-so-um-gewesen-sein","Das muss so um [Jahr] gewesen sein."],"en":["en:w6x:ch:it-must-have-been-around","It must have been around [year]."]},
  {"de":["ch-w6-kaum-war-ich-da","Kaum war ich [X], da [Verb] [Y]."],"en":["en:w6x:ch:no-sooner-had-i-than","No sooner had I [X] than [Y]."]},
  {"de":["ch-w6-und-dann-kam-das-beste","Und dann kam das Beste: [X]."],"en":["en:w6x:ch:heres-the-best-bit","Here’s the best bit: [X]."]},
  {"de":["ch-w6-um-es-kurz-zu-machen","Um es kurz zu machen: [X]."],"en":["en:w6x:ch:to-cut-a-long-story-short","To cut a long story short, [X]."]},
  {"de":["ch-w6-im-nachhinein-kann-ich-darueber-lachen","Im Nachhinein kann ich darüber lachen."],"en":["en:w6x:ch:i-can-laugh-about-it-now","I can laugh about it now."]},
  {"de":["ch-w6-wie-sich-herausstellte","Wie sich herausstellte, [Verb] [X]."],"en":["en:w6x:ch:as-it-turned-out","As it turned out, [X]."]},
  {"de":["ch-w6-ich-dachte-ich-sehe-nicht-recht","Ich dachte, ich sehe nicht recht!"],"en":["en:w6x:ch:i-couldnt-believe-my-eyes","I couldn’t believe my eyes."]},
  {"de":["ch-w6-und-die-moral-von-der-geschichte","Und die Moral von der Geschichte: [X]."],"en":["en:w6x:ch:the-moral-of-the-story-is","The moral of the story is: [X]."]},
  {"de":["ch-w6-was-mich-an-der-stelle-reizt-ist","Was mich an der Stelle reizt, ist [X]."],"en":["en:w6x:ch:what-appeals-to-me-about-this-role-is","What appeals to me about this role is [X]."]},
  {"de":["ch-w6-in-meiner-letzten-position-war-ich-fuer-ve","In meiner letzten Position war ich für [X] verantwortlich."],"en":["en:w6x:ch:in-my-previous-role-i-was-responsible-for","In my previous role, I was responsible for [X]."]},
  {"de":["ch-w6-eine-herausforderung-war-fuer-mich-zu","Eine Herausforderung war für mich, [X] zu [Infinitiv]."],"en":["en:w6x:ch:one-challenge-i-faced-was","One challenge I faced was [X]."]},
  {"de":["ch-w6-daraus-habe-ich-gelernt-dass","Daraus habe ich gelernt, dass [X]."],"en":["en:w6x:ch:what-i-took-away-from-that-was","What I took away from that was [X]."]},
  {"de":["ch-w6-ich-suche-nach-einer-aufgabe-bei-der-ich","Ich suche nach einer Aufgabe, bei der ich [X]."],"en":["en:w6x:ch:im-looking-for-a-role-where-i-can","I’m looking for a role where I can [X]."]},
  {"de":["ch-w6-meine-gehaltsvorstellung-liegt-bei","Meine Gehaltsvorstellung liegt bei [Betrag]."],"en":["en:w6x:ch:im-looking-for-something-in-the-region-of","I’m looking for something in the region of [amount]."]},
  {"de":["ch-w6-wie-wuerden-sie-die-unternehmenskultur-bes","Wie würden Sie die Unternehmenskultur beschreiben?"],"en":["en:w6x:ch:how-would-you-describe-the-company-culture","How would you describe the company culture?"]},
  {"de":["ch-w6-wie-geht-es-im-bewerbungsverfahren-weiter","Wie geht es im Bewerbungsverfahren weiter?"],"en":["en:w6x:ch:what-are-the-next-steps-in-the-process","What are the next steps in the process?"]},
  {"de":["ch-w6-darf-ich-kurz-darueber-nachdenken","Darf ich kurz darüber nachdenken?"],"en":["en:w6x:ch:could-i-have-a-moment-to-think-about-that","Could I have a moment to think about that?"]},
  {"de":["ch-w6-die-zahl-der-ist-um-prozent-gestiegen","Die Zahl der [X] ist um [Zahl] Prozent gestiegen."],"en":["en:w6x:ch:the-number-of-has-risen-by-per-cent","The number of [X] has risen by [number] per cent."]},
  {"de":["ch-w6-ist-auf-zurueckgegangen","[X] ist auf [Zahl] zurückgegangen."],"en":["en:w6x:ch:has-fallen-to","[X] has fallen to [number]."]},
  {"de":["ch-w6-die-werte-schwanken-zwischen-und","Die Werte schwanken zwischen [X] und [Y]."],"en":["en:w6x:ch:the-figures-fluctuate-between-and","The figures fluctuate between [X] and [Y]."]},
  {"de":["ch-w6-der-hoechststand-wurde-im-jahr-erreicht","Der Höchststand wurde im Jahr [Jahr] erreicht."],"en":["en:w6x:ch:peaked-in","[X] peaked in [year]."]},
  {"de":["ch-w6-auf-den-ersten-blick-bei-naeherem-hinsehen","Auf den ersten Blick [Verb] [X], bei näherem Hinsehen aber [Y]."],"en":["en:w6x:ch:at-first-glance-but-on-closer-inspection","At first glance, [X], but on closer inspection, [Y]."]},
  {"de":["ch-w6-im-schnitt-jeder","Im Schnitt [Verb] jeder [X]."],"en":["en:w6x:ch:on-average-people","On average, people [X]."]},
  {"de":["ch-w6-die-daten-stammen-aus","Die Daten stammen aus [X]."],"en":["en:w6x:ch:the-data-is-taken-from","The data is taken from [X]."]},
  {"de":["ch-w6-sollte-sich-diese-entwicklung-fortsetzen","Sollte sich diese Entwicklung fortsetzen, [Verb] [X]."],"en":["en:w6x:ch:if-this-trend-continues","If this trend continues, [X]."]},
  {"de":["ch-w6-so-gern-ich-wuerde","So gern ich [X] würde, [Y]."],"en":["en:w6x:ch:much-as-id-like-to","Much as I’d like to [X], [Y]."]},
  {"de":["ch-w6-ich-weiss-ihr-angebot-zu-schaetzen-aber","Ich weiß Ihr Angebot zu schätzen, aber [X]."],"en":["en:w6x:ch:i-appreciate-the-offer-but","I appreciate the offer, but [X]."]},
  {"de":["ch-w6-da-muss-ich-leider-passen","Da muss ich leider passen."],"en":["en:w6x:ch:im-going-to-have-to-pass-on","I’m going to have to pass on [X]."]},
  {"de":["ch-w6-dafuer-fehlt-mir-im-moment-die-zeit","Dafür fehlt mir im Moment die Zeit."],"en":["en:w6x:ch:im-afraid-ive-got-too-much-on-at-the-momen","I’m afraid I’ve got too much on at the moment."]},
  {"de":["ch-w6-ich-moechte-ihnen-keine-falschen-hoffnunge","Ich möchte Ihnen keine falschen Hoffnungen machen."],"en":["en:w6x:ch:i-dont-want-to-get-your-hopes-up","I don’t want to get your hopes up."]},
  {"de":["ch-w6-ich-moechte-dir-nicht-zu-nahe-treten-aber","Ich möchte dir nicht zu nahe treten, aber [X]."],"en":["en:w6x:ch:no-offence-but","No offence, but [X]."]},
  {"de":["ch-w6-waere-es-fuer-sie-auch-in-ordnung-wenn","Wäre es für Sie auch in Ordnung, wenn [X]?"],"en":["en:w6x:ch:would-it-be-all-right-if-we-instead","Would it be all right if we [X] instead?"]},
  {"de":["ch-w6-kurz-gesagt","Kurz gesagt: [X]."],"en":["en:w6x:ch:in-a-nutshell","In a nutshell, [X]."]},
  {"de":["ch-w6-der-text-handelt-von","Der Text handelt von [X]."],"en":["en:w6x:ch:the-article-deals-with","The article deals with [X]."]},
  {"de":["ch-w6-die-autorin-vertritt-die-ansicht-dass","Die Autorin vertritt die Ansicht, dass [X]."],"en":["en:w6x:ch:the-author-argues-that","The author argues that [X]."]},
  {"de":["ch-w6-im-mittelpunkt-steht-die-frage-ob","Im Mittelpunkt steht die Frage, ob [X]."],"en":["en:w6x:ch:the-key-question-is-whether","The key question is whether [X]."]},
  {"de":["ch-w6-mit-anderen-worten","Mit anderen Worten: [X]."],"en":["en:w6x:ch:in-other-words","In other words, [X]."]},
  {"de":["ch-w6-daraus-ergibt-sich-dass","Daraus ergibt sich, dass [X]."],"en":["en:w6x:ch:it-follows-that","It follows that [X]."]},
  {"de":["ch-w6-ohne-ins-detail-zu-gehen","Ohne ins Detail zu gehen: [X]."],"en":["en:w6x:ch:without-going-into-too-much-detail","Without going into too much detail, [X]."]},
  {"de":["ch-w6-selbst-wenn-dem-so-waere","Selbst wenn dem so wäre: [X]."],"en":["en:w6x:ch:even-if-that-were-true","Even if that were true, [X]."]},
  {"de":["ch-w6-sie-weichen-meiner-frage-aus","Sie weichen meiner Frage aus."],"en":["en:w6x:ch:youre-dodging-the-question","You’re dodging the question."]},
  {"de":["ch-w6-was-mir-noch-fehlt-ist","Was mir noch fehlt, ist [X]."],"en":["en:w6x:ch:whats-still-missing-in-my-view-is","What’s still missing, in my view, is [X]."]},
  {"de":["ch-w6-beim-naechsten-mal-koenntest-du","Beim nächsten Mal könntest du [X]."],"en":["en:w6x:ch:next-time-you-might-want-to","Next time, you might want to [X]."]},
  {"de":["ch-w6-das-hast-du-souveraen-geloest","Das hast du souverän gelöst."],"en":["en:w6x:ch:you-handled-that-really-well","You handled that really well."]},
  {"de":["ch-w6-das-gilt-nur-bedingt","Das gilt nur bedingt."],"en":["en:w6x:ch:thats-only-partly-true","That’s only partly true."]},
  {"de":["ch-w6-nach-allem-was-wir-wissen","Nach allem, was wir wissen, [Verb] [X]."],"en":["en:w6x:ch:from-what-we-know-so-far","From what we know so far, [X]."]},
  {"de":["ch-w6-man-sollte-das-nicht-ueberbewerten","Man sollte das nicht überbewerten."],"en":["en:w6x:ch:i-wouldnt-read-too-much-into-it","I wouldn’t read too much into it."]},
  {"de":["ch-w6-da-liegen-wir-noch-weit-auseinander","Da liegen wir noch weit auseinander."],"en":["en:w6x:ch:were-still-some-way-apart-on","We’re still some way apart on [X]."]},
  {"de":["ch-w6-welche-alternative-schlagen-sie-vor","Welche Alternative schlagen Sie vor?"],"en":["en:w6x:ch:what-would-you-suggest-instead","What would you suggest instead?"]},
  {"de":["ch-w6-das-muesste-ich-intern-abklaeren","Das müsste ich intern abklären."],"en":["en:w6x:ch:id-need-to-run-that-past-my-manager","I’d need to run that past my manager."]},
  {"de":["ch-w6-bevor-ich-beginne","Bevor ich beginne, [Verb] [X]."],"en":["en:w6x:ch:before-i-start-id-like-to","Before I start, I’d like to [X]."]},
  {"de":["ch-w6-ihre-fragen-beantworte-ich-gern-im-anschlu","Ihre Fragen beantworte ich gern im Anschluss."],"en":["en:w6x:ch:ill-be-happy-to-take-questions-at-the-end","I’ll be happy to take questions at the end."]},
  {"de":["ch-w6-was-bedeutet-das-konkret-fuer","Was bedeutet das konkret für [X]?"],"en":["en:w6x:ch:so-what-does-this-mean-for","So what does this mean for [X]?"]},
  {"de":["ch-w6-vor-diesem-hintergrund","Vor diesem Hintergrund [Verb] [X]."],"en":["en:w6x:ch:against-this-backdrop","Against this backdrop, [X]."]},
  {"de":["ch-w6-es-bleibt-abzuwarten-ob","Es bleibt abzuwarten, ob [X]."],"en":["en:w6x:ch:it-remains-to-be-seen-whether","It remains to be seen whether [X]."]},
  // fourth expansion (SW v250)
  {"de":["b1-health-pflaster","das Pflaster"],"en":["en:w7:plaster","plaster"]},
  {"de":["b1-home-renovieren","renovieren"],"en":["en:w7:renovate","renovate"]},
  {"de":["b1-x27-versehen","das Versehen"],"en":["en:vf6:oversight","oversight"]},
  {"de":["b1-g2-schimpfen","schimpfen"],"en":["en:w7:scold","scold"]},
  {"de":["b1-g2-gemuetlich","gemütlich"],"en":["en:w7:cosy","cosy"]},
  {"de":["b1-g2-lehrling","der Lehrling"],"en":["en:w7:apprentice","apprentice"]},
  {"de":["b1-g2-entlassung","die Entlassung"],"en":["en:w7:dismissal","dismissal"]},
  {"de":["b1-g2-genehmigen","genehmigen"],"en":["en:w7:authorise","authorise"]},
  {"de":["b1-g2-taeter","der Täter"],"en":["en:w7:perpetrator","perpetrator"]},
  {"de":["b1-g2-rathaus","das Rathaus"],"en":["en:w7:town-hall","town hall"]},
  {"de":["b1-g2-schuld","die Schuld"],"en":["en:w7:guilt","guilt"]},
  {"de":["b1-g2-bremsen","bremsen"],"en":["en:w7:brake","brake"]},
  {"de":["b1-g2-treffpunkt","der Treffpunkt"],"en":["en:vf6:meeting-point","meeting point"]},
  {"de":["b1-g2-mangel","der Mangel"],"en":["en:w7:shortage","shortage"]},
  {"de":["b2-beruf-arbeitsmarkt","der Arbeitsmarkt"],"en":["en:w7:labour-market","labour market"]},
  {"de":["b2-reisen-ueberbucht","überbucht"],"en":["en:w7:overbooked","overbooked"]},
  {"de":["b2-ges-physiotherapie","die Physiotherapie"],"en":["en:w7:physiotherapy","physiotherapy"]},
  {"de":["b2-m2-rechtsberatung","die Rechtsberatung"],"en":["en:w7:legal-advice","legal advice"]},
  {"de":["b2-x27-pflegeheim","das Pflegeheim"],"en":["en:w7:care-home","care home"]},
  {"de":["b2-d23-gereizt","gereizt"],"en":["en:w7:irritable","irritable"]},
  {"de":["b2-d23-erderwaermung","die Erderwärmung"],"en":["en:w7:global-warming","global warming"]},
  {"de":["b2-d23-applaus","der Applaus"],"en":["en:w7:applause","applause"]},
  {"de":["b2-d23-untertitel","der Untertitel"],"en":["en:w7:subtitle","subtitle"]},
  {"de":["c1-d23-schwinden","schwinden"],"en":["en:w7:dwindle","dwindle"]},
  {"de":["c1-d23-ankurbeln","ankurbeln"],"en":["en:w7:stimulate","stimulate"]},
  {"de":["c1-d23-klischee","das Klischee"],"en":["en:w7:cliche","cliché"]},
  {"de":["c1-d23-ironie","die Ironie"],"en":["en:w7:irony","irony"]},
  {"de":["it-sec-eskalieren","eskalieren"],"en":["en:w7:escalate","escalate"]},
  {"de":["it-sec-vertraulich","vertraulich"],"en":["en:w7:confidential","confidential"]},
  {"de":["it-infra-neustarten","neu starten"],"en":["en:vf6:restart","restart"]},
  {"de":["pro-m3-personalmangel","der Personalmangel"],"en":["en:w7:staff-shortage","staff shortage"]},
  {"de":["pro-new-mehrwert","der Mehrwert"],"en":["en:w7:added-value","added value"]},
  {"de":["pro-w2-unschuldsvermutung","das Geständnis"],"en":["en:w7:confession","confession"]},
  {"de":["pro-b6-halbpension","die Halbpension"],"en":["en:w7:half-board","half board"]},
  {"de":["pro-b6-zimmerservice","der Zimmerservice"],"en":["en:w7:room-service","room service"]},
  {"de":["exp-slang-wichser","Wichser"],"en":["en:w7x:slang:wanker","wanker"]},
  {"de":["exp-day-d23-es-ist-nicht-deine-schuld","Es ist nicht deine Schuld."],"en":["en:w7x:its-not-your-fault","It’s not your fault."]},
  {"de":["w6-wahrnehmung","die Wahrnehmung"],"en":["en:w7:perception","perception"]},
  {"de":["w6-scham","die Scham"],"en":["en:w7:shame","shame"]},
  {"de":["w6-erobern","erobern"],"en":["en:w7:conquer","conquer"]},
  {"de":["w6-sterbehilfe","die Sterbehilfe"],"en":["en:w7:assisted-dying","assisted dying"]},
  {"de":["w6-suende","die Sünde"],"en":["en:w7:sin","sin"]},
  {"de":["w6-kreislaufwirtschaft","die Kreislaufwirtschaft"],"en":["en:w7:circular-economy","circular economy"]},
  {"de":["w6-heimweh","das Heimweh"],"en":["en:w7:homesickness","homesickness"]},
  {"de":["w6-sprachbarriere","die Sprachbarriere"],"en":["en:w7:language-barrier","language barrier"]},
  {"de":["w6-schuldner","der Schuldner"],"en":["en:w7:debtor","debtor"]},
  {"de":["w6-blase","die Blase"],"en":["en:w7:blister","blister"]},
  {"de":["w6-geldwaesche","die Geldwäsche"],"en":["en:w7:money-laundering","money laundering"]},
  {"de":["w6-rastlos","rastlos"],"en":["en:w7:restless","restless"]},
  {"de":["w6-wendepunkt","der Wendepunkt"],"en":["en:w7:turning-point","turning point"]},
  {"de":["w7-ausdauer","die Ausdauer"],"en":["en:w6:stamina","stamina"]},
  {"de":["w7-sich-verstauchen","sich verstauchen"],"en":["en:w7:sprain","sprain"]},
  {"de":["w7-turnier","das Turnier"],"en":["en:d23:tournament","tournament"]},
  {"de":["w7-schiedsrichter","der Schiedsrichter"],"en":["en:d23:referee","referee"]},
  {"de":["w7-torwart","der Torwart"],"en":["en:w7:goalkeeper","goalkeeper"]},
  {"de":["w7-aussenseiter","der Außenseiter"],"en":["en:w7:underdog","underdog"]},
  {"de":["w7-abstieg","der Abstieg"],"en":["en:w7:relegation","relegation"]},
  {"de":["w7-ziellinie","die Ziellinie"],"en":["en:w7:finishing-line","finishing line"]},
  {"de":["w7-seitenstechen","das Seitenstechen"],"en":["en:w7:stitch","stitch"]},
  {"de":["w7-ausser-atem","außer Atem"],"en":["en:w7:out-of-breath","out of breath"]},
  {"de":["w7-schaelen","schälen"],"en":["en:d23:peel","peel"]},
  {"de":["w7-hacken","hacken"],"en":["en:d23:chop","chop"]},
  {"de":["w7-koecheln","köcheln"],"en":["en:w7:simmer","simmer"]},
  {"de":["w7-kneten","kneten"],"en":["en:w7:knead","knead"]},
  {"de":["w7-auftauen","auftauen"],"en":["en:w7:defrost","defrost"]},
  {"de":["w7-vorheizen","vorheizen"],"en":["en:w7:preheat","preheat"]},
  {"de":["w7-prise","die Prise"],"en":["en:w7:pinch","pinch"]},
  {"de":["w7-teig","der Teig"],"en":["en:w7:dough","dough"]},
  {"de":["w7-hefe","die Hefe"],"en":["en:w7:yeast","yeast"]},
  {"de":["w7-schneidebrett","das Schneidebrett"],"en":["en:w7:chopping-board","chopping board"]},
  {"de":["w7-backblech","das Backblech"],"en":["en:w7:baking-tray","baking tray"]},
  {"de":["w7-bruehe","die Brühe"],"en":["en:w7:broth","broth"]},
  {"de":["w7-eintopf","der Eintopf"],"en":["en:w7:stew","stew"]},
  {"de":["w7-herzhaft","herzhaft"],"en":["en:w6:savoury","savoury"]},
  {"de":["w7-eichhoernchen","das Eichhörnchen"],"en":["en:w7:squirrel","squirrel"]},
  {"de":["w7-igel","der Igel"],"en":["en:w7:hedgehog","hedgehog"]},
  {"de":["w7-raubtier","das Raubtier"],"en":["en:w7:predator","predator"]},
  {"de":["w7-beute","die Beute"],"en":["en:w7:prey","prey"]},
  {"de":["w7-fell","das Fell"],"en":["en:w7:fur","fur"]},
  {"de":["w7-pfote","die Pfote"],"en":["en:w7:paw","paw"]},
  {"de":["w7-schnabel","der Schnabel"],"en":["en:w7:beak","beak"]},
  {"de":["w7-zahm","zahm"],"en":["en:w7:tame","tame"]},
  {"de":["w7-saeugetier","das Säugetier"],"en":["en:w7:mammal","mammal"]},
  {"de":["w7-wespe","die Wespe"],"en":["en:w7:wasp","wasp"]},
  {"de":["w7-wurzel","die Wurzel"],"en":["en:w7:root","root"]},
  {"de":["w7-eiche","die Eiche"],"en":["en:w7:oak","oak"]},
  {"de":["w7-lichtung","die Lichtung"],"en":["en:w7:clearing","clearing"]},
  {"de":["w7-pfuetze","die Pfütze"],"en":["en:w7:puddle","puddle"]},
  {"de":["w7-tierheim","das Tierheim"],"en":["en:w7:animal-shelter","animal shelter"]},
  {"de":["w7-baumwolle","die Baumwolle"],"en":["en:w7:cotton","cotton"]},
  {"de":["w7-seide","die Seide"],"en":["en:w7:silk","silk"]},
  {"de":["w7-aermel","der Ärmel"],"en":["en:w7:sleeve","sleeve"]},
  {"de":["w7-kragen","der Kragen"],"en":["en:w7:collar","collar"]},
  {"de":["w7-reissverschluss","der Reißverschluss"],"en":["en:w7:zip","zip"]},
  {"de":["w7-kapuze","die Kapuze"],"en":["en:w7:hood","hood"]},
  {"de":["w7-wasserdicht","wasserdicht"],"en":["en:w7:waterproof","waterproof"]},
  {"de":["w7-buegeln","bügeln"],"en":["en:w7:iron","iron"]},
  {"de":["w7-stricken","stricken"],"en":["en:w7:knit","knit"]},
  {"de":["w7-kleiderordnung","die Kleiderordnung"],"en":["en:w7:dress-code","dress code"]},
  {"de":["w7-blitzer","der Blitzer"],"en":["en:w7:speed-camera","speed camera"]},
  {"de":["w7-kreisverkehr","der Kreisverkehr"],"en":["en:d23:roundabout","roundabout"]},
  {"de":["w7-zebrastreifen","der Zebrastreifen"],"en":["en:w7:zebra-crossing","zebra crossing"]},
  {"de":["w7-kupplung","die Kupplung"],"en":["en:w7:clutch","clutch"]},
  {"de":["w7-reifenpanne","die Reifenpanne"],"en":["en:w7:flat-tyre","flat tyre"]},
  {"de":["w7-pendler","der Pendler"],"en":["en:x27:commuter","commuter"]},
  {"de":["w7-pubertaet","die Pubertät"],"en":["en:w7:puberty","puberty"]},
  {"de":["w7-einzelkind","das Einzelkind"],"en":["en:w7:only-child","only child"]},
  {"de":["w7-vormund","der Vormund"],"en":["en:w7:legal-guardian","legal guardian"]},
  {"de":["w7-stiefmutter","die Stiefmutter"],"en":["en:w7:stepmother","stepmother"]},
  {"de":["w7-wutanfall","der Wutanfall"],"en":["en:w7:tantrum","tantrum"]},
  {"de":["w7-glaube","der Glaube"],"en":["en:w7:faith","faith"]},
  {"de":["w7-atheist","der Atheist"],"en":["en:w7:atheist","atheist"]},
  {"de":["w7-predigt","die Predigt"],"en":["en:w7:sermon","sermon"]},
  {"de":["w7-gebet","das Gebet"],"en":["en:w7:prayer","prayer"]},
  {"de":["w7-beten","beten"],"en":["en:w7:pray","pray"]},
  {"de":["w7-pfarrer","der Pfarrer"],"en":["en:w7:vicar","vicar"]},
  {"de":["w7-moench","der Mönch"],"en":["en:w7:monk","monk"]},
  {"de":["w7-nonne","die Nonne"],"en":["en:w7:nun","nun"]},
  {"de":["w7-kloster","das Kloster"],"en":["en:w7:monastery","monastery"]},
  {"de":["w7-taufe","die Taufe"],"en":["en:w7:baptism","baptism"]},
  {"de":["w7-segen","der Segen"],"en":["en:w7:blessing","blessing"]},
  {"de":["w7-fasten","fasten"],"en":["en:w7:fast","fast"]},
  {"de":["w7-aberglaube","der Aberglaube"],"en":["en:w7:superstition","superstition"]},
  {"de":["w7-aberglaeubisch","abergläubisch"],"en":["en:w6:superstitious","superstitious"]},
  {"de":["w7-sekte","die Sekte"],"en":["en:w7:sect","sect"]},
  {"de":["w7-konvertieren","konvertieren"],"en":["en:w7:convert","convert"]},
  {"de":["w7-saekular","säkular"],"en":["en:w7:secular","secular"]},
  {"de":["w7-seele","die Seele"],"en":["en:w7:soul","soul"]},
  {"de":["w7-wehrpflicht","die Wehrpflicht"],"en":["en:w7:conscription","conscription"]},
  {"de":["w7-abruestung","die Abrüstung"],"en":["en:w7:disarmament","disarmament"]},
  {"de":["w7-rakete","die Rakete"],"en":["en:w7:missile","missile"]},
  {"de":["w7-botschafter","der Botschafter"],"en":["en:w7:ambassador","ambassador"]},
  {"de":["w7-vermittler","der Vermittler"],"en":["en:w7:mediator","mediator"]},
  {"de":["w7-kapitulieren","kapitulieren"],"en":["en:w7:surrender","surrender"]},
  {"de":["w7-kriegsverbrechen","das Kriegsverbrechen"],"en":["en:w7:war-crime","war crime"]},
  {"de":["w7-evakuieren","evakuieren"],"en":["en:w7:evacuate","evacuate"]},
  {"de":["w7-spion","der Spion"],"en":["en:w7:spy","spy"]},
  {"de":["w7-hinterhalt","der Hinterhalt"],"en":["en:w7:ambush","ambush"]},
  {"de":["w7-ueberfordert","überfordert"],"en":["en:m3:overwhelmed","overwhelmed"]},
  {"de":["w7-dankbarkeit","die Dankbarkeit"],"en":["en:w7:gratitude","gratitude"]},
  {"de":["w7-posten","posten"],"en":["en:w7:post","post"]},
  {"de":["w7-benachrichtigung","die Benachrichtigung"],"en":["en:w7:notification","notification"]},
  {"de":["w7-loeschen","löschen"],"en":["en:w7:delete","delete"]},
  {"de":["w7-hassrede","die Hassrede"],"en":["en:w7:hate-speech","hate speech"]},
  {"de":["w7-suchmaschine","die Suchmaschine"],"en":["en:w7:search-engine","search engine"]},
  {"de":["w7-sprachnachricht","die Sprachnachricht"],"en":["en:w7:voice-message","voice message"]},
  {"de":["w7-beschleunigen","beschleunigen"],"en":["en:w7:accelerate","accelerate"]},
  {"de":["w7-scheitern","scheitern"],"en":["en:d23:fail","fail"]},
  {"de":["w7-folgern","folgern"],"en":["en:d23:infer","infer"]},
  {"de":["w7-pauschal","pauschal"],"en":["en:w6:sweeping","sweeping"]},
  {"de":["w7-implizieren","implizieren"],"en":["en:d23:imply","imply"]},
  {"de":["w7-grauzone","die Grauzone"],"en":["en:w6:grey-area","grey area"]},
  {"de":["w7-diskriminierung","die Diskriminierung"],"en":["en:w6:discrimination","discrimination"]},
  {"de":["w7-tabu","das Tabu"],"en":["en:w6:taboo","taboo"]},
  {"de":["w7-obdachlosigkeit","die Obdachlosigkeit"],"en":["en:w6:homelessness","homelessness"]},
  {"de":["w7-inklusion","die Inklusion"],"en":["en:c1soc:inclusion","inclusion"]},
  {"de":["w7-kontrollgruppe","die Kontrollgruppe"],"en":["en:d23:control-group","control group"]},
  {"de":["w7-schwerkraft","die Schwerkraft"],"en":["en:d23:gravity","gravity"]},
  {"de":["w7-umlaufbahn","die Umlaufbahn"],"en":["en:w7:orbit","orbit"]},
  {"de":["w7-urknall","der Urknall"],"en":["en:w7:big-bang","Big Bang"]},
  {"de":["w7-versuchskaninchen","das Versuchskaninchen"],"en":["en:w7:guinea-pig","guinea pig"]},
  {"de":["w7-redner","der Redner"],"en":["en:w7:speaker","speaker"]},
  {"de":["w7-balkendiagramm","das Balkendiagramm"],"en":["en:w7:bar-chart","bar chart"]},
  {"de":["w7-fingerabdruck","der Fingerabdruck"],"en":["en:w7:fingerprint","fingerprint"]},
  {"de":["w7-buerokratisch","bürokratisch"],"en":["en:w7:bureaucratic","bureaucratic"]},
  {"de":["w7-kindergeld","das Kindergeld"],"en":["en:w7:child-benefit","child benefit"]},
  {"de":["w7-einkommensteuer","die Einkommensteuer"],"en":["en:w7:income-tax","income tax"]},
  {"de":["w7-erbschaftssteuer","die Erbschaftssteuer"],"en":["en:w7:inheritance-tax","inheritance tax"]},
  {"de":["w7-bruttogehalt","das Bruttogehalt"],"en":["en:x27:pro:gross-salary","gross salary"]},
  {"de":["w7-nettogehalt","das Nettogehalt"],"en":["en:x27:pro:net-salary","net salary"]},
  {"de":["w7-steuerpflichtig","steuerpflichtig"],"en":["en:w7:taxable","taxable"]},
  {"de":["w7-steuerfrei","steuerfrei"],"en":["en:w7:tax-free","tax-free"]},
  {"de":["w7-steueroase","die Steueroase"],"en":["en:w6:tax-haven","tax haven"]},
  {"de":["w7-ankreuzen","ankreuzen"],"en":["en:w7:tick","tick"]},
  {"de":["w7-buerge","der Bürge"],"en":["en:w7:guarantor","guarantor"]},
  {"de":["w7-abtreten","abtreten"],"en":["en:w2:pro:indemnify","assign"]},
  {"de":["w7-marke","die Marke"],"en":["en:d23:brand","brand"]},
  {"de":["w7-faelschung","die Fälschung"],"en":["en:w7:forgery","forgery"]},
  {"de":["w7-nachahmung","die Nachahmung"],"en":["en:w7:imitation","imitation"]},
  {"de":["w7-unbefugt","unbefugt"],"en":["en:w7:unauthorised","unauthorised"]},
  {"de":["w7-wasserzeichen","das Wasserzeichen"],"en":["en:w7:watermark","watermark"]},
  {"de":["w7-erfinder","der Erfinder"],"en":["en:w7:inventor","inventor"]},
  {"de":["w7-diebstahl","der Diebstahl"],"en":["en:w7:theft","theft"]},
  {"de":["w7-betrueger","der Betrüger"],"en":["en:w7:fraudster","fraudster"]},
  {"de":["w7-mord","der Mord"],"en":["en:w7:murder","murder"]},
  {"de":["w7-fahrlaessigkeit","die Fahrlässigkeit"],"en":["en:w6:negligence","negligence"]},
  {"de":["w7-durchsuchungsbefehl","der Durchsuchungsbefehl"],"en":["en:w7:search-warrant","search warrant"]},
  {"de":["w7-arbeitsvertrag","der Arbeitsvertrag"],"en":["en:w7:employment-contract","employment contract"]},
  {"de":["w7-urlaubsanspruch","der Urlaubsanspruch"],"en":["en:w7:holiday-entitlement","holiday entitlement"]},
  {"de":["w7-arbeitsgericht","das Arbeitsgericht"],"en":["en:pro5:employment-tribunal","employment tribunal"]},
  {"de":["w7-muttergesellschaft","die Muttergesellschaft"],"en":["en:w6:parent-company","parent company"]},
  {"de":["w7-korruption","die Korruption"],"en":["en:w6:corruption","corruption"]},
  {"de":["w7-verhaltenskodex","der Verhaltenskodex"],"en":["en:w7:code-of-conduct","code of conduct"]},
  {"de":["w7-datenschutzbeauftragte","der Datenschutzbeauftragte"],"en":["en:pro5:data-protection-officer","data protection officer"]},
  {"de":["w7-wirtschaftspruefer","der Wirtschaftsprüfer"],"en":["en:w7:auditor","auditor"]},
  {"de":["w7-rechtsabteilung","die Rechtsabteilung"],"en":["en:w7:legal-department","legal department"]},
  {"de":["w7-mehrheitsbeteiligung","die Mehrheitsbeteiligung"],"en":["en:w7:majority-stake","majority stake"]},
  {"de":["w7-kampagne","die Kampagne"],"en":["en:d23:campaign","campaign"]},
  {"de":["w7-marktforschung","die Marktforschung"],"en":["en:w7:market-research","market research"]},
  {"de":["w7-nische","die Nische"],"en":["en:w7:niche","niche"]},
  {"de":["w7-provision","die Provision"],"en":["en:w7:commission","commission"]},
  {"de":["w7-verpackung","die Verpackung"],"en":["en:w7:packaging","packaging"]},
  {"de":["w7-gehaltserhoehung","die Gehaltserhöhung"],"en":["en:w7:pay-rise","pay rise"]},
  {"de":["w7-ueberqualifiziert","überqualifiziert"],"en":["en:w7:overqualified","overqualified"]},
  {"de":["w7-defizit","das Defizit"],"en":["en:d23:deficit","deficit"]},
  {"de":["w7-ueberschuss","der Überschuss"],"en":["en:d23:surplus","surplus"]},
  {"de":["w7-geschaeftsjahr","das Geschäftsjahr"],"en":["en:w7:financial-year","financial year"]},
  {"de":["exp-slang-w7-der-kumpel","der Kumpel"],"en":["en:w7x:slang:mate","mate"]},
  {"de":["exp-slang-w7-homie","Homie"],"en":["en:slang:homie","homie"]},
  {"de":["exp-slang-w7-der-mistkerl","der Mistkerl"],"en":["en:w7x:slang:bastard","bastard"]},
  {"de":["exp-w7-wem-sagst-du-das","Wem sagst du das!"],"en":["en:w7x:youre-telling-me","You’re telling me!"]},
  {"de":["exp-w7-nicht-wirklich","Nicht wirklich."],"en":["en:x2:not-really","Not really."]},
  {"de":["exp-w7-na-und","Na und?"],"en":["en:w7x:so-what","So what?"]},
  {"de":["exp-w7-es-gibt-schlimmeres","Es gibt Schlimmeres."],"en":["en:w7x:there-are-worse-things","There are worse things."]},
  {"de":["exp-w7-ich-hole-dich-ab","Ich hole dich ab."],"en":["en:w7x:ill-pick-you-up","I’ll pick you up."]},
  {"de":["exp-w7-soll-ich-etwas-mitbringen","Soll ich etwas mitbringen?"],"en":["en:w7x:shall-i-bring-anything","Shall I bring anything?"]},
  {"de":["exp-w7-wo-treffen-wir-uns","Wo treffen wir uns?"],"en":["en:w7x:where-shall-we-meet","Where shall we meet?"]},
  {"de":["exp-w7-das-geht-auf-mich","Das geht auf mich."],"en":["en:w7x:its-on-me","It’s on me."]},
  {"de":["exp-w7-kannst-du-mich-mitnehmen","Kannst du mich mitnehmen?"],"en":["en:w7x:can-you-give-me-a-lift","Can you give me a lift?"]},
  {"de":["exp-w7-ich-bin-fuer-dich-da","Ich bin für dich da."],"en":["en:w7x:im-here-for-you","I’m here for you."]},
  {"de":["exp-w7-die-zeit-heilt-alle-wunden","Die Zeit heilt alle Wunden."],"en":["en:w7x:time-heals-all-wounds","Time heals all wounds."]},
  {"de":["exp-w7-morgen-sieht-die-welt-schon-anders-aus","Morgen sieht die Welt schon anders aus."],"en":["en:w7x:things-will-look-brighter-in-the-morning","Things will look brighter in the morning."]},
  {"de":["exp-w7-wein-dich-ruhig-aus","Wein dich ruhig aus."],"en":["en:w7x:have-a-good-cry","Have a good cry."]},
  {"de":["exp-w7-willkommen-zurueck","Willkommen zurück!"],"en":["en:w7x:welcome-back","Welcome back!"]},
  {"de":["exp-w7-alles-gute-zum-geburtstag","Alles Gute zum Geburtstag!"],"en":["en:w7x:happy-birthday","Happy birthday!"]},
  {"de":["exp-w7-frohe-weihnachten","Frohe Weihnachten!"],"en":["en:w7x:merry-christmas","Merry Christmas!"]},
  {"de":["exp-w7-was-darf-ich-dir-anbieten","Was darf ich dir anbieten?"],"en":["en:w7x:what-can-i-get-you","What can I get you?"]},
  {"de":["exp-w7-lange-nicht-gesehen","Lange nicht gesehen!"],"en":["en:x3:long-time-no-see","Long time no see!"]},
  {"de":["exp-w7-das-waere-doch-nicht-noetig-gewesen","Das wäre doch nicht nötig gewesen!"],"en":["en:w7x:you-shouldnt-have","You shouldn’t have!"]},
  {"de":["exp-w7-man-sieht-dir-dein-alter-nicht-an","Man sieht dir dein Alter nicht an."],"en":["en:w7x:you-dont-look-your-age","You don’t look your age."]},
  {"de":["exp-w7-haben-sie-gut-hergefunden","Haben Sie gut hergefunden?"],"en":["en:w7x:did-you-find-us-all-right","Did you find us all right?"]},
  {"de":["ch-w7-da-muss-ein-irrtum-vorliegen","Da muss ein Irrtum vorliegen."],"en":["en:w7x:ch:there-must-be-some-mistake","There must be some mistake."]},
  {"de":["ch-w7-mein-akku-ist-gleich-leer","Mein Akku ist gleich leer."],"en":["en:w7x:ch:my-batterys-about-to-die","My battery’s about to die."]},
  {"de":["ch-w7-das-wuerde-ich-mir-an-deiner-stelle-nicht","Das würde ich mir an deiner Stelle nicht gefallen lassen."],"en":["en:w7x:ch:i-wouldnt-put-up-with-that-if-i-were-you","I wouldn’t put up with that if I were you."]},
  {"de":["ch-w7-was-haeltst-du-bisher-davon","Was hältst du bisher davon?"],"en":["en:w7x:ch:what-do-you-think-of-it-so-far","What do you think of it so far?"]},
  {"de":["ch-w7-du-bist-auf-dem-richtigen-weg","Du bist auf dem richtigen Weg."],"en":["en:w7x:ch:youre-on-the-right-track","You’re on the right track."]},
  {"de":["ch-w7-ich-weiss-deine-muehe-zu-schaetzen","Ich weiß deine Mühe zu schätzen."],"en":["en:w7x:ch:i-appreciate-the-effort-youve-put-in","I appreciate the effort you’ve put in."]},
  {"de":["ch-w7-so-einfach-ist-das-nicht","So einfach ist das nicht."],"en":["en:w7x:ch:its-not-as-simple-as-that","It’s not as simple as that."]},
  {"de":["ch-w7-und-was-hast-du-dann-gemacht","Und was hast du dann gemacht?"],"en":["en:w7x:ch:and-what-did-you-do-then","And what did you do then?"]},
  {"de":["ch-w7-meine-kuendigungsfrist-betraegt","Meine Kündigungsfrist beträgt [Zeit]."],"en":["en:w7x:ch:my-notice-period-is","My notice period is [time]."]},
  {"de":["ch-w7-uebersehe-ich-etwas","Übersehe ich etwas?"],"en":["en:w7x:ch:am-i-missing-something","Am I missing something?"]},
  {"de":["ch-w7-wir-drehen-uns-im-kreis","Wir drehen uns im Kreis."],"en":["en:w7x:ch:were-going-round-in-circles","We’re going round in circles."]},
  {"de":["ch-w7-das-war-keine-absicht","Das war keine Absicht."],"en":["en:w7x:ch:i-didnt-mean-to","I didn’t mean to."]},
  {"de":["ch-w7-wie-kann-ich-das-wiedergutmachen","Wie kann ich das wiedergutmachen?"],"en":["en:w7x:ch:how-can-i-make-it-up-to-you","How can I make it up to you?"]},
  {"de":["ch-w7-es-kommt-nicht-wieder-vor","Es kommt nicht wieder vor."],"en":["en:w7x:ch:it-wont-happen-again","It won’t happen again."]},
  {"de":["ch-w7-entschuldigung-angenommen","Entschuldigung angenommen."],"en":["en:w7x:ch:apology-accepted","Apology accepted."]},
  {"de":["ch-w7-was-hast-du-schon-zu-verlieren","Was hast du schon zu verlieren?"],"en":["en:w7x:ch:what-have-you-got-to-lose","What have you got to lose?"]},
  {"de":["ch-w7-lass-uns-wenigstens","Lass uns wenigstens [X]."],"en":["en:w7x:ch:lets-at-least","Let’s at least [X]."]},
  {"de":["ch-w7-jetzt-oder-nie","Jetzt oder nie!"],"en":["en:w7x:ch:its-now-or-never","It’s now or never."]},
  {"de":["ch-w7-bist-du-dir-da-sicher","Bist du dir da sicher?"],"en":["en:w7x:ch:are-you-sure-about-that","Are you sure about that?"]},
  {"de":["ch-w7-das-habe-ich-anders-in-erinnerung","Das habe ich anders in Erinnerung."],"en":["en:w7x:ch:thats-not-how-i-remember-it","That’s not how I remember it."]},
  {"de":["ch-w7-wie-kommst-du-darauf","Wie kommst du darauf?"],"en":["en:w7x:ch:what-makes-you-say-that","What makes you say that?"]},
  {"de":["ch-w7-geht-mir-genauso","Geht mir genauso."],"en":["en:x2:same-here","Same here."]},
  {"de":["ch-w7-wie-soll-ich-sagen","Wie soll ich sagen …"],"en":["en:w7x:ch:how-shall-i-put-it","How shall I put it?"]},
  {"de":["ch-w7-lass-uns-das-thema-wechseln","Lass uns das Thema wechseln."],"en":["en:w7x:ch:lets-change-the-subject","Let’s change the subject."]},
  {"de":["ch-w7-ich-nehme-zurzeit","Ich nehme zurzeit [X]."],"en":["en:w7x:ch:im-currently-taking","I’m currently taking [X]."]},
  {"de":["ch-w7-ist-das-ansteckend","Ist das ansteckend?"],"en":["en:w7x:ch:is-it-contagious","Is it contagious?"]},
  {"de":["ch-w7-koennten-sie-mir-ein-rezept-ausstellen","Könnten Sie mir ein Rezept ausstellen?"],"en":["en:w7x:ch:could-you-write-me-a-prescription","Could you write me a prescription?"]},
  {"de":["ch-w7-wann-kann-ich-wieder-arbeiten","Wann kann ich wieder arbeiten?"],"en":["en:w7x:ch:when-can-i-go-back-to-work","When can I go back to work?"]},
  {"de":["r7-bleiben-bleiben","bleiben"],"en":["en:vf5:stay","stay"]},
  {"de":["r7-essen-essen","essen"],"en":["en:vf6:eat","eat"]},
  {"de":["r7-essen-sich-ueberessen","sich überessen"],"en":["en:vf6:overeat","overeat"]},
  {"de":["r7-essen-essbar","essbar"],"en":["en:vf6:edible","edible"]},
  {"de":["r7-essen-esser","der Esser"],"en":["en:vf6:eater","eater"]},
  {"de":["r7-reden-reden","reden"],"en":["en:vf4:talk","talk"]},
  {"de":["r7-reden-rede","die Rede"],"en":["en:vf6:speech","speech"]},
  {"de":["r7-stoeren-stoeren","stören"],"en":["en:d23:bother","bother"]},
  {"de":["r7-blicken-anblick","der Anblick"],"en":["en:vf6:sight","sight"]},
  // fifth expansion (SW v251)
  {"de":["b1-health-spritze","die Spritze"],"en":["en:w8:injection","injection"]},
  {"de":["b1-g2-baustelle","die Baustelle"],"en":["en:w8:building-site","building site"]},
  {"de":["b1-g2-vorfahrt","die Vorfahrt"],"en":["en:w8:right-of-way","right of way"]},
  {"de":["b1-g2-gegner","der Gegner"],"en":["en:w8:opponent","opponent"]},
  {"de":["b2-psyche-selbstzweifel","der Selbstzweifel"],"en":["en:w8:self-doubt","self-doubt"]},
  {"de":["b2-d23-naturschutzgebiet","das Naturschutzgebiet"],"en":["en:w8:nature-reserve","nature reserve"]},
  {"de":["c1-d23-staatsverschuldung","die Staatsverschuldung"],"en":["en:w8:national-debt","national debt"]},
  {"de":["it-sec-loesegeld","das Lösegeld"],"en":["en:w8:ransom","ransom"]},
  {"de":["it-dev-datenbank","die Datenbank"],"en":["en:w8:database","database"]},
  {"de":["pro-new-layout","das Layout"],"en":["en:w8:layout","layout"]},
  {"de":["pro-w2-zimmerkategorie","die Schlüsselkarte"],"en":["en:w8:key-card","key card"]},
  {"de":["pro-b5-standesamt","das Standesamt"],"en":["en:w8:registry-office","registry office"]},
  {"de":["pro-b5-beweislast","die Beweislast"],"en":["en:w8:burden-of-proof","burden of proof"]},
  {"de":["r-brechen-einbruch","der Einbruch"],"en":["en:w8:break-in","break-in"]},
  {"de":["r-laufen-ablaufen","ablaufen"],"en":["en:w8:expire","expire"]},
  {"de":["r-binden-buendnis","das Bündnis"],"en":["en:w8:alliance","alliance"]},
  {"de":["w6-truemmer","die Trümmer"],"en":["en:w8:rubble","rubble"]},
  {"de":["w6-abdanken","abdanken"],"en":["en:w8:abdicate","abdicate"]},
  {"de":["w6-ghostwriter","der Ghostwriter"],"en":["en:w8:ghostwriter","ghostwriter"]},
  {"de":["w6-wasserknappheit","die Wasserknappheit"],"en":["en:w8:water-shortage","water shortage"]},
  {"de":["w6-abschiebung","die Abschiebung"],"en":["en:w8:deportation","deportation"]},
  {"de":["w6-zaeh","zäh"],"en":["en:w8:tough","tough"]},
  {"de":["w6-kurzsichtig","kurzsichtig"],"en":["en:w8:short-sighted","short-sighted"]},
  {"de":["w6-misstrauensvotum","das Misstrauensvotum"],"en":["en:w8:vote-of-no-confidence","vote of no confidence"]},
  {"de":["w6-intensivstation","die Intensivstation"],"en":["en:w8:intensive-care-unit","intensive care unit"]},
  {"de":["r6-trauen-trauzeuge","der Trauzeuge"],"en":["en:w8:best-man","best man"]},
  {"de":["w7-verlaengerung","die Verlängerung"],"en":["en:w8:extra-time","extra time"]},
  {"de":["w7-stuermer","der Stürmer"],"en":["en:w8:striker","striker"]},
  {"de":["w7-sieb","das Sieb"],"en":["en:w8:sieve","sieve"]},
  {"de":["w7-nachgeschmack","der Nachgeschmack"],"en":["en:w8:aftertaste","aftertaste"]},
  {"de":["w7-unkraut","das Unkraut"],"en":["en:w8:weed","weed"]},
  {"de":["w7-leinen","das Leinen"],"en":["en:w8:linen","linen"]},
  {"de":["w7-kariert","kariert"],"en":["en:w8:checked","checked"]},
  {"de":["w7-einfarbig","einfarbig"],"en":["en:w8:plain","plain"]},
  {"de":["w7-naht","die Naht"],"en":["en:w8:seam","seam"]},
  {"de":["w7-gaspedal","das Gaspedal"],"en":["en:w8:accelerator","accelerator"]},
  {"de":["w7-draengeln","drängeln"],"en":["en:w8:tailgate","tailgate"]},
  {"de":["w7-adoptieren","adoptieren"],"en":["en:w8:adopt","adopt"]},
  {"de":["w7-predigen","predigen"],"en":["en:w8:preach","preach"]},
  {"de":["w7-moschee","die Moschee"],"en":["en:w8:mosque","mosque"]},
  {"de":["w7-synagoge","die Synagoge"],"en":["en:w8:synagogue","synagogue"]},
  {"de":["w7-friedensvertrag","der Friedensvertrag"],"en":["en:w8:peace-treaty","peace treaty"]},
  {"de":["w7-luftangriff","der Luftangriff"],"en":["en:w8:air-raid","air raid"]},
  {"de":["w7-gipfeltreffen","das Gipfeltreffen"],"en":["en:w8:summit","summit"]},
  {"de":["w7-klausel","die Klausel"],"en":["en:w8:clause","clause"]},
  {"de":["w7-mobbing","das Mobbing"],"en":["en:w8:bullying","bullying"]},
  {"de":["w7-slogan","der Slogan"],"en":["en:w8:slogan","slogan"]},
  {"de":["w7-fixkosten","die Fixkosten"],"en":["en:w8:fixed-costs","fixed costs"]},
  {"de":["w8-stummschalten","stummschalten"],"en":["en:w8:mute","mute"]},
  {"de":["w8-kompost","der Kompost"],"en":["en:w7:compost","compost"]},
  {"de":["w8-wiederverwerten","wiederverwerten"],"en":["en:more:recycle","recycle"]},
  {"de":["w8-waldbrand","der Waldbrand"],"en":["en:w6:wildfire","wildfire"]},
  {"de":["w8-lehrplan","der Lehrplan"],"en":["en:curriculum:n:main","curriculum"]},
  {"de":["w8-bueffeln","büffeln"],"en":["en:w6:cram","cram"]},
  {"de":["w8-vorlesung","die Vorlesung"],"en":["en:x27:lecture","lecture"]},
  {"de":["w8-abschlussarbeit","die Abschlussarbeit"],"en":["en:w6:dissertation","dissertation"]},
  {"de":["w8-untermieter","der Untermieter"],"en":["en:d23:lodger","lodger"]},
  {"de":["w8-dachboden","der Dachboden"],"en":["en:d23:attic","attic"]},
  {"de":["w8-fernbeziehung","die Fernbeziehung"],"en":["en:w8:long-distance-relationship","long-distance relationship"]},
  {"de":["w8-strahlung","die Strahlung"],"en":["en:w7:radiation","radiation"]},
  {"de":["w8-reagenzglas","das Reagenzglas"],"en":["en:w8:test-tube","test tube"]},
  {"de":["w8-rezeptfrei","rezeptfrei"],"en":["en:w6:over-the-counter","over-the-counter"]},
  {"de":["w8-jetlag","der Jetlag"],"en":["en:d23:jet-lag","jet lag"]},
  {"de":["w8-umweg","der Umweg"],"en":["en:m3:detour","detour"]},
  {"de":["w8-brettspiel","das Brettspiel"],"en":["en:m3:board-game","board game"]},
  {"de":["w8-teufelskreis","der Teufelskreis"],"en":["en:w6:vicious-circle","vicious circle"]},
  {"de":["w8-liegestuetz","der Liegestütz"],"en":["en:w7:press-up","press-up"]},
  {"de":["w8-pokal","der Pokal"],"en":["en:w8:trophy","trophy"]},
  {"de":["w8-medaille","die Medaille"],"en":["en:w8:medal","medal"]},
  {"de":["w8-foul","das Foul"],"en":["en:w7:foul","foul"]},
  {"de":["w8-eigentor","das Eigentor"],"en":["en:w8:own-goal","own goal"]},
  {"de":["w8-reibe","die Reibe"],"en":["en:w8:grater","grater"]},
  {"de":["w8-essloeffel","der Esslöffel"],"en":["en:w8:tablespoon","tablespoon"]},
  {"de":["w8-backpulver","das Backpulver"],"en":["en:w8:baking-powder","baking powder"]},
  {"de":["w8-abgiessen","abgießen"],"en":["en:w7:drain","drain"]},
  {"de":["w8-fuellung","die Füllung"],"en":["en:w8:filling","filling"]},
  {"de":["w8-specht","der Specht"],"en":["en:w8:woodpecker","woodpecker"]},
  {"de":["w8-eule","die Eule"],"en":["en:w7:owl","owl"]},
  {"de":["w8-hummel","die Hummel"],"en":["en:w8:bumblebee","bumblebee"]},
  {"de":["w8-raupe","die Raupe"],"en":["en:w8:caterpillar","caterpillar"]},
  {"de":["w8-moos","das Moos"],"en":["en:w7:moss","moss"]},
  {"de":["w8-knospe","die Knospe"],"en":["en:w8:bud","bud"]},
  {"de":["w8-saum","der Saum"],"en":["en:w7:hem","hem"]},
  {"de":["w8-guertel","der Gürtel"],"en":["en:w8:belt","belt"]},
  {"de":["w8-strumpfhose","die Strumpfhose"],"en":["en:w8:tights","tights"]},
  {"de":["w8-samt","der Samt"],"en":["en:w8:velvet","velvet"]},
  {"de":["w8-leder","das Leder"],"en":["en:w7:leather","leather"]},
  {"de":["w8-gebluemt","geblümt"],"en":["en:w8:floral","floral"]},
  {"de":["w8-laufsteg","der Laufsteg"],"en":["en:w8:catwalk","catwalk"]},
  {"de":["w8-standstreifen","der Standstreifen"],"en":["en:w8:hard-shoulder","hard shoulder"]},
  {"de":["w8-lenkrad","das Lenkrad"],"en":["en:w7:steering-wheel","steering wheel"]},
  {"de":["w8-scheibenwischer","der Scheibenwischer"],"en":["en:w8:windscreen-wiper","windscreen wiper"]},
  {"de":["w8-beule","die Beule"],"en":["en:w8:dent","dent"]},
  {"de":["w8-hin-und-hergerissen","hin- und hergerissen"],"en":["en:vf5:w:torn","torn"]},
  {"de":["w8-waffenruhe","die Waffenruhe"],"en":["en:w8:truce","truce"]},
  {"de":["w8-lehnwort","das Lehnwort"],"en":["en:w8:loanword","loanword"]},
  {"de":["w8-umgangssprachlich","umgangssprachlich"],"en":["en:d23:colloquial","colloquial"]},
  {"de":["w8-zungenbrecher","der Zungenbrecher"],"en":["en:w8:tongue-twister","tongue-twister"]},
  {"de":["w8-schlussfolgern","schlussfolgern"],"en":["en:d23:conclude","conclude"]},
  {"de":["w8-gedankengang","der Gedankengang"],"en":["en:w6:train-of-thought","train of thought"]},
  {"de":["w8-intuition","die Intuition"],"en":["en:w6:intuition","intuition"]},
  {"de":["w8-unvoreingenommen","unvoreingenommen"],"en":["en:w7:unbiased","unbiased"]},
  {"de":["w8-hinterbaenkler","der Hinterbänkler"],"en":["en:w8:backbencher","backbencher"]},
  {"de":["w8-stillleben","das Stillleben"],"en":["en:w6:still-life","still life"]},
  {"de":["w8-schluchzen","schluchzen"],"en":["en:w8:sob","sob"]},
  {"de":["w8-deepfake","das Deepfake"],"en":["en:w6:deepfake","deepfake"]},
  {"de":["w8-essstoerung","die Essstörung"],"en":["en:w8:eating-disorder","eating disorder"]},
  {"de":["w8-minderwertigkeitskomplex","der Minderwertigkeitskomplex"],"en":["en:w8:inferiority-complex","inferiority complex"]},
  {"de":["w8-eigennutz","der Eigennutz"],"en":["en:w6:self-interest","self-interest"]},
  {"de":["w8-panikmache","die Panikmache"],"en":["en:w7:scaremongering","scaremongering"]},
  {"de":["w8-stromausfall","der Stromausfall"],"en":["en:w6:power-cut","power cut"]},
  {"de":["w8-asylbewerber","der Asylbewerber"],"en":["en:w7:asylum-seeker","asylum seeker"]},
  {"de":["w8-zugehoerigkeit","die Zugehörigkeit"],"en":["en:w7:belonging","belonging"]},
  {"de":["w8-fremdenfeindlichkeit","die Fremdenfeindlichkeit"],"en":["en:w8:xenophobia","xenophobia"]},
  {"de":["w8-staatenlos","staatenlos"],"en":["en:w8:stateless","stateless"]},
  {"de":["w8-dividende","die Dividende"],"en":["en:w6:dividend","dividend"]},
  {"de":["w8-aktionaer","der Aktionär"],"en":["en:w6:shareholder","shareholder"]},
  {"de":["w8-in-betracht-ziehen","in Betracht ziehen"],"en":["en:consider:v:main","consider"]},
  {"de":["w8-tagesmutter","die Tagesmutter"],"en":["en:w8:childminder","childminder"]},
  {"de":["w8-halbbruder","der Halbbruder"],"en":["en:w7:half-brother","half-brother"]},
  {"de":["w8-hebamme","die Hebamme"],"en":["en:w8:midwife","midwife"]},
  {"de":["w8-stillen","stillen"],"en":["en:w8:breastfeed","breastfeed"]},
  {"de":["w8-windel","die Windel"],"en":["en:w7:nappy","nappy"]},
  {"de":["w8-taschengeld","das Taschengeld"],"en":["en:w7:pocket-money","pocket money"]},
  {"de":["w8-pflegekind","das Pflegekind"],"en":["en:w8:foster-child","foster child"]},
  {"de":["w8-enterben","enterben"],"en":["en:w8:disinherit","disinherit"]},
  {"de":["w8-priester","der Priester"],"en":["en:w7:priest","priest"]},
  {"de":["w8-bischof","der Bischof"],"en":["en:w8:bishop","bishop"]},
  {"de":["w8-papst","der Papst"],"en":["en:w8:pope","pope"]},
  {"de":["w8-altar","der Altar"],"en":["en:w8:altar","altar"]},
  {"de":["w8-heilig","heilig"],"en":["en:w6:sacred","sacred"]},
  {"de":["w8-prophet","der Prophet"],"en":["en:w8:prophet","prophet"]},
  {"de":["w8-wiedergeburt","die Wiedergeburt"],"en":["en:w8:reincarnation","reincarnation"]},
  {"de":["w8-fromm","fromm"],"en":["en:w7:devout","devout"]},
  {"de":["w8-schutzengel","der Schutzengel"],"en":["en:w8:guardian-angel","guardian angel"]},
  {"de":["w8-atomwaffe","die Atomwaffe"],"en":["en:w8:nuclear-weapon","nuclear weapon"]},
  {"de":["w8-fluechtlingslager","das Flüchtlingslager"],"en":["en:w8:refugee-camp","refugee camp"]},
  {"de":["w8-buergerkrieg","der Bürgerkrieg"],"en":["en:w7:civil-war","civil war"]},
  {"de":["w8-blickfang","der Blickfang"],"en":["en:w6:eye-catcher","eye-catcher"]},
  {"de":["w8-ausrichtung","die Ausrichtung"],"en":["en:w8:alignment","alignment"]},
  {"de":["w8-median","der Median"],"en":["en:w8:median","median"]},
  {"de":["w8-spalte","die Spalte"],"en":["en:w8:column","column"]},
  {"de":["w8-kinderkrankheiten","die Kinderkrankheiten"],"en":["en:w8:teething-problems","teething problems"]},
  {"de":["w8-vier-tage-woche","die Vier-Tage-Woche"],"en":["en:it3:four-day-week","four-day week"]},
  {"de":["w8-nachtschicht","die Nachtschicht"],"en":["en:w8:night-shift","night shift"]},
  {"de":["w8-rentenalter","das Rentenalter"],"en":["en:w8:retirement-age","retirement age"]},
  {"de":["w8-mildernde-umstaende","mildernde Umstände"],"en":["en:pro5:mitigating-circumstances","mitigating circumstances"]},
  {"de":["w8-vollpension","die Vollpension"],"en":["en:w7:full-board","full board"]},
  {"de":["w8-meerblick","der Meerblick"],"en":["en:w8:sea-view","sea view"]},
  {"de":["w8-kuechenchef","der Küchenchef"],"en":["en:w8:head-chef","head chef"]},
  {"de":["w8-selbstbedienungskasse","die Selbstbedienungskasse"],"en":["en:w8:self-checkout","self-checkout"]},
  {"de":["w8-preisschild","das Preisschild"],"en":["en-pbal-ret1","price tag"]},
  {"de":["w8-schnaeppchenjaeger","der Schnäppchenjäger"],"en":["en:w8:bargain-hunter","bargain hunter"]},
  {"de":["w8-infusion","die Infusion"],"en":["en:w8:drip","drip"]},
  {"de":["w8-rollstuhl","der Rollstuhl"],"en":["en:d23:wheelchair","wheelchair"]},
  {"de":["w8-rettungswagen","der Rettungswagen"],"en":["en:x27:ambulance","ambulance"]},
  {"de":["w8-wiederbeleben","wiederbeleben"],"en":["en:w8:resuscitate","resuscitate"]},
  {"de":["w8-palette","die Palette"],"en":["en:w6:pallet","pallet"]},
  {"de":["w8-spediteur","der Spediteur"],"en":["en:w8:haulier","haulier"]},
  {"de":["w8-bohrmaschine","die Bohrmaschine"],"en":["en:w8:drill","drill"]},
  {"de":["w8-wasserwaage","die Wasserwaage"],"en":["en:w8:spirit-level","spirit level"]},
  {"en":["en:x27:idiom:two-peas-in-a-pod","two peas in a pod"],"ru":["ru-ex-idiom-dve-kapli","как две ка́пли воды́"]},
  {"de":["b1-health-schaden","schaden"],"en":["en:w9:harm","harm"]},
  {"de":["b1-x27-zufriedenheit","die Zufriedenheit"],"en":["en:w9:satisfaction","satisfaction"]},
  {"de":["b1-g2-staendig","ständig"],"en":["en:w9:constant","constant"]},
  {"de":["b1-g2-laune","die Laune"],"en":["en:w9:mood","mood"]},
  {"de":["b1-g2-mut","der Mut"],"en":["en:w9:courage","courage"]},
  {"de":["b1-g2-neugierig","neugierig"],"en":["en:w9:curious","curious"]},
  {"de":["b1-g2-treu","treu"],"en":["en:w9:faithful","faithful"]},
  {"de":["b1-g2-wuetend","wütend"],"en":["en:w9:furious","furious"]},
  {"de":["b1-g2-liefern","liefern"],"en":["en:w9:deliver","deliver"]},
  {"de":["b1-g2-vorsicht","die Vorsicht"],"en":["en:w9:caution","caution"]},
  {"de":["b1-g2-begleiten","begleiten"],"en":["en:w9:accompany","accompany"]},
  {"de":["b1-g2-beeinflussen","beeinflussen"],"en":["en:w9:influence","influence"]},
  {"de":["b1-g2-kritik","die Kritik"],"en":["en:w9:criticism","criticism"]},
  {"de":["b1-g2-kritisieren","kritisieren"],"en":["en:w9:criticise","criticise"]},
  {"de":["b1-g2-verursachen","verursachen"],"en":["en:w9:cause","cause"]},
  {"de":["b1-g2-verlust","der Verlust"],"en":["en:w9:loss","loss"]},
  {"de":["b1-g2-wirkung","die Wirkung"],"en":["en:w9:effect","effect"]},
  {"de":["b1-g2-zerstoeren","zerstören"],"en":["en:w9:destroy","destroy"]},
  {"de":["b2-kultur-leidenschaft","die Leidenschaft"],"en":["en:w9:passion","passion"]},
  {"de":["b2-m3-einzigartig","einzigartig"],"en":["en:w9:unique","unique"]},
  {"de":["b2-x27-kombinieren","kombinieren"],"en":["en:w9:combine","combine"]},
  {"de":["b2-x27-umfangreich","umfangreich"],"en":["en:w9:extensive","extensive"]},
  {"de":["b2-d23-ausrede","die Ausrede"],"en":["en:w9:excuse","excuse"]},
  {"de":["it-sec-isolieren","isolieren"],"en":["en:w9:isolate","isolate"]},
  {"de":["r-setzen-umsetzen","umsetzen"],"en":["en:w9:implement","implement"]},
  {"de":["r-nehmen-benehmen","sich benehmen"],"en":["en:w9:behave","behave"]},
  {"de":["r-geben-zugeben","zugeben"],"en":["en:w9:admit","admit"]},
  {"de":["r-stehen-zustand","der Zustand"],"en":["en:w9:condition","condition"]},
  {"de":["r-tragen-beitragen","beitragen"],"en":["en:w9:contribute","contribute"]},
  {"de":["r-kraft-kraft","die Kraft"],"en":["en:w9:strength","strength"]},
  {"de":["r2-greifen-begriff","der Begriff"],"en":["en:w9:concept","concept"]},
  {"de":["r2-rechnen-berechnen","berechnen"],"en":["en:w9:calculate","calculate"]},
  {"de":["r3-treten-vertreten","vertreten"],"en":["en:w9:represent","represent"]},
  {"de":["r3-suchen-untersuchen","untersuchen"],"en":["en:w9:examine","examine"]},
  {"de":["r3-suchen-versuch","der Versuch"],"en":["en:w9:attempt-n","attempt"]},
  {"de":["r3-stimmen-bestimmen","bestimmen"],"en":["en:w9:determine","determine"]},
  {"de":["r3-fordern-erfordern","erfordern"],"en":["en:w9:require","require"]},
  {"de":["r4-leben-ueberleben","überleben"],"en":["en:w9:survive","survive"]},
  {"de":["r4-messen-maessig","mäßig"],"en":["en:w9:moderate","moderate"]},
  {"de":["r4-warten-erwarten","erwarten"],"en":["en:w9:expect","expect"]},
  {"de":["r4-warten-erwartung","die Erwartung"],"en":["en:w9:expectation","expectation"]},
  {"de":["w6-rau","rau"],"en":["en:w9:rough","rough"]},
  {"de":["w6-nutzen","der Nutzen"],"en":["en:w9:benefit-n","benefit"]},
  {"de":["r6-trauen-vertraut","vertraut"],"en":["en:w9:familiar","familiar"]},
  {"de":["r6-spannen-angespannt","angespannt"],"en":["en:w9:tense","tense"]},
  {"de":["r6-springen-ursprung","der Ursprung"],"en":["en:w9:origin","origin"]},
  {"de":["r6-folgen-folge","die Folge"],"en":["en:w9:consequence","consequence"]},
  {"de":["r6-fliessen-einflussreich","einflussreich"],"en":["en:w9:influential","influential"]},
  {"de":["w7-laessig","lässig"],"en":["en:w9:casual","casual"]},
  {"de":["w7-gehorchen","gehorchen"],"en":["en:w9:obey","obey"]},
  {"de":["w7-bereuen","bereuen"],"en":["en:w9:regret","regret"]},
  {"de":["w7-buchstaeblich","buchstäblich"],"en":["en:w9:literally","literally"]},
  {"de":["w8-knifflig","knifflig"],"en":["en:w9:tricky","tricky"]},
  {"de":["w8-ehrgeiz","der Ehrgeiz"],"en":["en:w9:ambition","ambition"]},
  {"de":["w9-erwaehnen","erwähnen"],"en":["en:d23:mention","mention"]},
  {"de":["w9-bezweifeln","bezweifeln"],"en":["en:w9:doubt","doubt"]},
  {"de":["w9-interpretieren","interpretieren"],"en":["en:w9:interpret","interpret"]},
  {"de":["w9-analysieren","analysieren"],"en":["en:d23:analyse","analyse"]},
  {"de":["w9-ueberzeugen","überzeugen"],"en":["en:w9:convince","convince"]},
  {"de":["w9-vorhersagen","vorhersagen"],"en":["en:predict:v:main","predict"]},
  {"de":["w9-ankuendigen","ankündigen"],"en":["en:w9:announce","announce"]},
  {"de":["w9-warnen","warnen"],"en":["en:w9:warn","warn"]},
  {"de":["w9-respektieren","respektieren"],"en":["en:respect:v:main","respect"]},
  {"de":["w9-bewundern","bewundern"],"en":["en:d23:admire","admire"]},
  {"de":["w9-verachten","verachten"],"en":["en:w9:despise","despise"]},
  {"de":["w9-ermutigen","ermutigen"],"en":["en:w9:encourage","encourage"]},
  {"de":["w9-sich-konzentrieren","sich konzentrieren"],"en":["en:w9:concentrate","concentrate"]},
  {"de":["w9-widerspiegeln","widerspiegeln"],"en":["en:w9:reflect","reflect"]},
  {"de":["w9-erweitern","erweitern"],"en":["en:w9:expand","expand"]},
  {"de":["w9-reduzieren","reduzieren"],"en":["en:w9:reduce","reduce"]},
  {"de":["w9-entfalten","entfalten"],"en":["en:c1soc:unfold","unfold"]},
  {"de":["w9-staerken","stärken"],"en":["en:w9:strengthen","strengthen"]},
  {"de":["w9-begrenzen","begrenzen"],"en":["en:w9:limit","limit"]},
  {"de":["w9-erfuellen","erfüllen"],"en":["en:w9:fulfil","fulfil"]},
  {"de":["w9-entfernen","entfernen"],"en":["en:w9:remove","remove"]},
  {"de":["w9-reagieren","reagieren"],"en":["en:react:v:main","react"]},
  {"de":["w9-unterstuetzen","unterstützen"],"en":["en:support:v:main","support"]},
  {"de":["w9-widerstehen","widerstehen"],"en":["en:w9:resist","resist"]},
  {"de":["w9-ernennen","ernennen"],"en":["en:w9:appoint","appoint"]},
  {"de":["w9-profitieren","profitieren"],"en":["en:w9:benefit","benefit"]},
  {"de":["w9-pruefen","prüfen"],"en":["en:x27:vf:check","check"]},
  {"de":["w9-riskieren","riskieren"],"en":["en:w9:risk","risk"]},
  {"de":["w9-widmen","widmen"],"en":["en:w9:dedicate","dedicate"]},
  {"de":["w9-neigen","neigen"],"en":["en:w9:tend","tend"]},
  {"de":["w9-integrieren","integrieren"],"en":["en:w6:integrate","integrate"]},
  {"de":["w9-ueberschreiten","überschreiten"],"en":["en:w6:exceed","exceed"]},
  {"de":["w9-ziel","das Ziel"],"en":["en:w9:goal","goal"]},
  {"de":["w9-entscheidung","die Entscheidung"],"en":["en:decision:n:main","decision"]},
  {"de":["w9-moeglichkeit","die Möglichkeit"],"en":["en:possibility:n:main","possibility"]},
  {"de":["w9-mittel","das Mittel"],"en":["en:w9:means","means"]},
  {"de":["w9-methode","die Methode"],"en":["en:w9:method","method"]},
  {"de":["w9-prinzip","das Prinzip"],"en":["en:w6:principle","principle"]},
  {"de":["w9-kriterium","das Kriterium"],"en":["en:w6:criterion","criterion"]},
  {"de":["w9-faktor","der Faktor"],"en":["en:w9:factor","factor"]},
  {"de":["w9-aspekt","der Aspekt"],"en":["en:w9:aspect","aspect"]},
  {"de":["w9-reaktion","die Reaktion"],"en":["en:reaction:n:main","reaction"]},
  {"de":["w9-notwendigkeit","die Notwendigkeit"],"en":["en:w9:necessity","necessity"]},
  {"de":["w9-wahrscheinlichkeit","die Wahrscheinlichkeit"],"en":["en:w6:probability","probability"]},
  {"de":["w9-struktur","die Struktur"],"en":["en:w9:structure","structure"]},
  {"de":["w9-element","das Element"],"en":["en:w9:element","element"]},
  {"de":["w9-bezug","der Bezug"],"en":["en:w9:reference","reference"]},
  {"de":["w9-perspektive","die Perspektive"],"en":["en:w9:perspective","perspective"]},
  {"de":["w9-theorie","die Theorie"],"en":["en:d23:theory","theory"]},
  {"de":["w9-ueberlegung","die Überlegung"],"en":["en:consideration:n:main","consideration"]},
  {"de":["w9-bewertung","die Bewertung"],"en":["en:assessment:n:main","assessment"]},
  {"de":["w9-vereinbarung","die Vereinbarung"],"en":["en:agreement:n:main","agreement"]},
  {"de":["w9-alternative","die Alternative"],"en":["en:alternative:n:main","alternative"]},
  {"de":["w9-verwendung","die Verwendung"],"en":["en:use:n:noun","use"]},
  {"de":["w9-verbesserung","die Verbesserung"],"en":["en:w9:improvement","improvement"]},
  {"de":["w9-einschraenkung","die Einschränkung"],"en":["en:w9:restriction","restriction"]},
  {"de":["w9-aufregung","die Aufregung"],"en":["en:w9:excitement","excitement"]},
  {"de":["w9-begeisterung","die Begeisterung"],"en":["en:w9:enthusiasm","enthusiasm"]},
  {"de":["w9-druck","der Druck"],"en":["en:vf3:w:pressure","pressure"]},
  {"de":["w9-ehrlichkeit","die Ehrlichkeit"],"en":["en:w9:honesty","honesty"]},
  {"de":["w9-entschlossenheit","die Entschlossenheit"],"en":["en:w9:determination","determination"]},
  {"de":["w9-existenz","die Existenz"],"en":["en:w6:existence","existence"]},
  {"de":["w9-fantasie","die Fantasie"],"en":["en:w9:imagination","imagination"]},
  {"de":["w9-gedaechtnis","das Gedächtnis"],"en":["en:w9:memory","memory"]},
  {"de":["w9-geheimnis","das Geheimnis"],"en":["en:w9:secret","secret"]},
  {"de":["w9-mitleid","das Mitleid"],"en":["en:w9:pity","pity"]},
  {"de":["w9-muehe","die Mühe"],"en":["en:effort:n:main","effort"]},
  {"de":["w9-neugier","die Neugier"],"en":["en:w9:curiosity","curiosity"]},
  {"de":["w9-schutz","der Schutz"],"en":["en:protection:n:main","protection"]},
  {"de":["w9-schwaeche","die Schwäche"],"en":["en:w9:weakness","weakness"]},
  {"de":["w9-ueberraschung","die Überraschung"],"en":["en:w9:surprise","surprise"]},
  {"de":["w9-unterstuetzung","die Unterstützung"],"en":["en:support:n:backing","support"]},
  {"de":["w9-vorliebe","die Vorliebe"],"en":["en:w9:preference","preference"]},
  {"de":["w9-anspruchsvoll","anspruchsvoll"],"en":["en:d23:demanding","demanding"]},
  {"de":["w9-aussergewoehnlich","außergewöhnlich"],"en":["en:w9:exceptional","exceptional"]},
  {"de":["w9-beeindruckend","beeindruckend"],"en":["en:vf3:w:impressive","impressive"]},
  {"de":["w9-bequem","bequem"],"en":["en:comfortable:adj:main","comfortable"]},
  {"de":["w9-brauchbar","brauchbar"],"en":["en:usable:adj:main","usable"]},
  {"de":["w9-grausam","grausam"],"en":["en:w9:cruel","cruel"]},
  {"de":["w9-hilflos","hilflos"],"en":["en:helpless:adj:main","helpless"]},
  {"de":["w9-komplex","komplex"],"en":["en:w9:complex","complex"]},
  {"de":["w9-kostbar","kostbar"],"en":["en:w9:precious","precious"]},
  {"de":["w9-lebhaft","lebhaft"],"en":["en:w9:lively","lively"]},
  {"de":["w9-umfassend","umfassend"],"en":["en:w6:comprehensive","comprehensive"]},
  {"de":["w9-aktuell","aktuell"],"en":["en:w9:current","current"]},
  {"de":["w9-ehemalig","ehemalig"],"en":["en:w9:former","former"]},
  {"de":["w9-entschlossen","entschlossen"],"en":["en:w9:determined","determined"]},
  {"de":["w9-faehig","fähig"],"en":["en:x27:capable","capable"]},
  {"de":["w9-haeufig","häufig"],"en":["en:w9:frequent","frequent"]},
  {"de":["w9-jeweilig","jeweilig"],"en":["en:respective:adj:main","respective"]},
  {"de":["w9-langfristig","langfristig"],"en":["en:w9:long-term","long-term"]},
  {"de":["w9-relevant","relevant"],"en":["en:w9:relevant","relevant"]},
  {"de":["w9-zugaenglich","zugänglich"],"en":["en:w9:accessible","accessible"]},
  {"de":["w9-anscheinend","anscheinend"],"en":["en:d23:apparently","apparently"]},
  {"de":["w9-einigermassen","einigermaßen"],"en":["en:w9:reasonably","reasonably"]},
  {"de":["w9-moeglicherweise","möglicherweise"],"en":["en:possibly:adv:main","possibly"]},
  {"de":["w9-relativ","relativ"],"en":["en:relatively:adv:main","relatively"]},
  {"de":["w9-sozusagen","sozusagen"],"en":["en:w6:so-to-speak","so to speak"]},
  {"de":["w9-teilweise","teilweise"],"en":["en:w9:partly","partly"]},
  {"de":["w9-zweifellos","zweifellos"],"en":["en:w9:undoubtedly","undoubtedly"]},
  {"de":["w9-stattdessen","stattdessen"],"en":["en:d23:instead","instead"]},
  {"de":["w9-wiederum","wiederum"],"en":["en:w9:in-turn","in turn"]},
  {"de":["w9-solange","solange"],"en":["en:w9:as-long-as","as long as"]},
  {"de":["w9-laut","laut"],"en":["en:w9:according-to","according to"]},
  {"de":["w9-ungeachtet","ungeachtet"],"en":["en:w9:regardless-of","regardless of"]},
  {"de":["b1-food-umtauschen","umtauschen"],"en":["en:w9:exchange","exchange"]},
  {"de":["b1-people-trennen","sich trennen"],"en":["en:w9:separate","separate"]},
  {"de":["b1-g2-auswaehlen","auswählen"],"en":["en:w9:select","select"]},
  {"de":["b1-g2-leistung","die Leistung"],"en":["en:w9:achievement","achievement"]},
  {"de":["b1-g2-betruegen","betrügen"],"en":["en:w9:cheat","cheat"]},
  {"de":["b1-g2-aussicht","die Aussicht"],"en":["en:w9:prospect","prospect"]},
  {"de":["b1-g2-foerdern","fördern"],"en":["en:w9:promote","promote"]},
  {"de":["c1-d23-andeutung","die Andeutung"],"en":["en:w9:hint","hint"]},
  {"de":["c1-d23-gewaehrleisten","gewährleisten"],"en":["en:w9:ensure","ensure"]},
  {"de":["it-sec-erkennen","erkennen"],"en":["en:w9:recognise","recognise"]},
  {"de":["pro-x27-genehmigung","die Genehmigung"],"en":["en:w9:approval","approval"]},
  {"de":["pro-x27-umgehend","umgehend"],"en":["en:w9:promptly","promptly"]},
  {"de":["r-nehmen-annehmen","annehmen"],"en":["en:w9:assume","assume"]},
  {"de":["r-fuehren-vorfuehren","vorführen"],"en":["en:w9:demonstrate","demonstrate"]},
  {"de":["r-lassen-anlass","der Anlass"],"en":["en:w9:occasion","occasion"]},
  {"de":["r3-suchen-versuchen","versuchen"],"en":["en:w9:attempt","attempt"]},
  {"de":["r4-steigen-steigern","steigern"],"en":["en:w9:boost","boost"]},
  {"de":["w5-zusichern","zusichern"],"en":["en:w9:assure","assure"]},
  {"de":["r6-sorgen-versorgen","versorgen"],"en":["en:w9:supply","supply"]},
  {"de":["r6-sitzen-besitzen","besitzen"],"en":["en:w9:possess","possess"]},
  {"de":["w7-verwoehnen","verwöhnen"],"en":["en:w9:spoil","spoil"]},
  {"de":["w7-beseitigen","beseitigen"],"en":["en:w9:eliminate","eliminate"]},
  {"de":["w7-erzielen","erzielen"],"en":["en:w9:achieve","achieve"]},
  {"de":["w7-letztlich","letztlich"],"en":["en:w9:ultimately","ultimately"]},
  {"de":["r7-aendern-abaendern","abändern"],"en":["en:w9:modify","modify"]},
  {"de":["w9-betonen","betonen"],"en":["en:d23:emphasise","emphasise"]},
  {"de":["w9-betrachten","betrachten"],"en":["en:w9:regard","regard"]},
  {"de":["w9-ermoeglichen","ermöglichen"],"en":["en:w9:enable","enable"]},
  {"de":["w9-verringern","verringern"],"en":["en:w9:lessen","lessen"]},
  {"de":["w9-erlangen","erlangen"],"en":["en:w9:gain","gain"]},
  {"de":["w9-behindern","behindern"],"en":["en:d23:hinder","hinder"]},
  {"de":["w9-missbrauchen","missbrauchen"],"en":["en:misuse:v:main","misuse"]},
  {"de":["w9-uebertreffen","übertreffen"],"en":["en:w6:surpass","surpass"]},
  {"de":["w9-wecken","wecken"],"en":["en:w9:arouse","arouse"]},
  {"de":["w9-ueberzeugung","die Überzeugung"],"en":["en:w6:conviction","conviction"]},
  {"de":["w9-behutsam","behutsam"],"en":["en:w9:gentle","gentle"]},
  {"de":["w9-herkoemmlich","herkömmlich"],"en":["en:w9:conventional","conventional"]},
  {"de":["w9-nachlaessig","nachlässig"],"en":["en:careless:adj:main","careless"]},
  {"de":["w9-zuversichtlich","zuversichtlich"],"en":["en:w9:confident","confident"]},
  {"de":["w9-ausdruecklich","ausdrücklich"],"en":["en:w9:explicit","explicit"]},
  {"de":["w9-bedeutend","bedeutend"],"en":["en:x27:fam:significant","significant"]},
  {"de":["w9-echt","echt"],"en":["en:w9:genuine","genuine"]},
  {"de":["w9-gewiss","gewiss"],"en":["en:w9:certain","certain"]},
  {"de":["w9-intensiv","intensiv"],"en":["en:w9:intense","intense"]},
  {"de":["w9-konsequent","konsequent"],"en":["en:w9:consistent","consistent"]},
  {"de":["w9-unmittelbar","unmittelbar"],"en":["en:w9:immediate","immediate"]},
  {"de":["w9-verbreitet","verbreitet"],"en":["en:w9:common","common"]},
  {"de":["w9-anfangs","anfangs"],"en":["en:w9:initially","initially"]},
  {"de":["w9-derzeit","derzeit"],"en":["en:d23:currently","currently"]},
  {"de":["w9-tatsaechlich","tatsächlich"],"en":["en:d23:actually","actually"]},
  {"de":["w9-ungern","ungern"],"en":["en:w9:reluctantly","reluctantly"]},
  {"de":["w9-ansonsten","ansonsten"],"en":["en:w9:otherwise","otherwise"]},
  {"de":["w9-dennoch","dennoch"],"en":["en:w9:nevertheless","nevertheless"]},
  {"de":["w9-aufgrund","aufgrund"],"en":["en:w9:due-to","due to"]},
  {"de":["w9-hinsichtlich","hinsichtlich"],"en":["en:w9:with-regard-to","with regard to"]},
  {"de":["w9-zugunsten","zugunsten"],"en":["en:w9:in-favour-of","in favour of"]},
  {"de":["b2-wiss-erforschen","erforschen"],"en":["en:w9:explore","explore"]},
  {"de":["c1-d23-hervorrufen","hervorrufen"],"en":["en:w9:provoke","provoke"]},
  {"de":["c1-d23-einbeziehen","einbeziehen"],"en":["en:w9:involve","involve"]},
  {"de":["w6-geringfuegig","geringfügig"],"en":["en:w9:minor","minor"]},
  {"de":["r6-dringen-draengen","drängen"],"en":["en:w9:urge","urge"]},
  {"de":["w7-zudem","zudem"],"en":["en:w9:moreover","moreover"]},
  {"de":["w8-blinken","blinken"],"en":["en:w9:indicate","indicate"]},
  {"de":["w9-sinken","sinken"],"en":["en:vf3:drop","drop"]},
  {"de":["w9-verwandeln","verwandeln"],"en":["en:transform:v:main","transform"]},
  {"de":["w9-nachdenklich","nachdenklich"],"en":["en:vf5:w:thoughtful","thoughtful"]},
  {"de":["w9-stabil","stabil"],"en":["en:w6:sturdy","sturdy"]},
  {"de":["w9-bewusst","bewusst"],"en":["en:aware:adj:main","aware"]},
  {"de":["w9-gesamt","gesamt"],"en":["en:w9:entire","entire"]},
  {"de":["w9-waehrenddessen","währenddessen"],"en":["en:m3:meanwhile","meanwhile"]}
]);

// Everyday B2 topics (SW v269): pets, music and photography, home repairs, insurance
GT.link([
  {"de":["b1-home-schluessel","der Schlüssel"],"en":["en:w10:key","key"]},
  {"de":["b1-g2-hammer","der Hammer"],"en":["en:w10:hammer","hammer"]},
  {"de":["b1-g2-nagel","der Nagel"],"en":["en:w10:nail","nail"]},
  {"de":["b1-g2-stechen","stechen"],"en":["en:w10:sting","sting"]},
  {"de":["b1-g2-beissen","beißen"],"en":["en:w10:bite","bite"]},
  {"de":["b1-g2-versichern","versichern"],"en":["en:w10:insure","insure"]},
  {"de":["b2-m3-bildunterschrift","die Bildunterschrift"],"en":["en:w10:caption","caption"]},
  {"de":["b2-d23-rohrbruch","der Rohrbruch"],"en":["en:w10:burst-pipe","burst pipe"]},
  {"de":["r4-stossen-zusammenstoss","der Zusammenstoß"],"en":["en:w10:collision","collision"]},
  {"de":["r5-reissen-riss","der Riss"],"en":["en:w10:crack","crack"]},
  {"de":["w6-fahrlaessig","fahrlässig"],"en":["en:w10:negligent","negligent"]},
  {"de":["r6-sichern-sicherung","die Sicherung"],"en":["en:w10:fuse","fuse"]},
  {"de":["w7-bellen","bellen"],"en":["en:w10:bark","bark"]},
  {"de":["w7-totalschaden","der Totalschaden"],"en":["en:w10:write-off","write-off"]},
  {"de":["w7-mikrofon","das Mikrofon"],"en":["en:w10:microphone","microphone"]},
  {"de":["w8-verstopft","verstopft"],"en":["en:w10:blocked","blocked"]},
  {"de":["w9-rahmen","der Rahmen"],"en":["en:w10:frame","frame"]},
  {"de":["w10-haustier","das Haustier"],"en":["en:w10:pet","pet"]},
  {"de":["w10-tierarzt","der Tierarzt"],"en":["en:w10:vet","vet"]},
  {"de":["w10-welpe","der Welpe"],"en":["en:w10:puppy","puppy"]},
  {"de":["w10-leine","die Leine"],"en":["en:w10:lead","lead"]},
  {"de":["w10-maulkorb","der Maulkorb"],"en":["en:w10:muzzle","muzzle"]},
  {"de":["w10-fuettern","füttern"],"en":["en:w8:feed","feed"]},
  {"de":["w10-kaefig","der Käfig"],"en":["en:w10:cage","cage"]},
  {"de":["w10-gehege","das Gehege"],"en":["en:vf5:w:enclosure","enclosure"]},
  {"de":["w10-stall","der Stall"],"en":["en:w10:stable","stable"]},
  {"de":["w10-herde","die Herde"],"en":["en:w7:herd","herd"]},
  {"de":["w10-rasse","die Rasse"],"en":["en:w10:breed","breed"]},
  {"de":["w10-kralle","die Kralle"],"en":["en:w7:claw","claw"]},
  {"de":["w10-schwanz","der Schwanz"],"en":["en:w10:tail","tail"]},
  {"de":["w10-katzenklo","das Katzenklo"],"en":["en:w10:litter-tray","litter tray"]},
  {"de":["w10-kaninchen","das Kaninchen"],"en":["en:w10:rabbit","rabbit"]},
  {"de":["w10-schildkroete","die Schildkröte"],"en":["en:w10:tortoise","tortoise"]},
  {"de":["w10-wellensittich","der Wellensittich"],"en":["en:w10:budgie","budgie"]},
  {"de":["w10-esel","der Esel"],"en":["en:w10:donkey","donkey"]},
  {"de":["w10-gans","die Gans"],"en":["en:w10:goose","goose"]},
  {"de":["w10-taube","die Taube"],"en":["en:w10:pigeon","pigeon"]},
  {"de":["w10-moewe","die Möwe"],"en":["en:w8:seagull","seagull"]},
  {"de":["w10-biene","die Biene"],"en":["en:w10:bee","bee"]},
  {"de":["w10-muecke","die Mücke"],"en":["en:w10:mosquito","mosquito"]},
  {"de":["w10-schlange","die Schlange"],"en":["en:w10:snake","snake"]},
  {"de":["w10-floh","der Floh"],"en":["en:w10:flea","flea"]},
  {"de":["w10-kratzen","kratzen"],"en":["en:w10:scratch","scratch"]},
  {"de":["w10-schnurren","schnurren"],"en":["en:w10:purr","purr"]},
  {"de":["w10-knurren","knurren"],"en":["en:w10:growl","growl"]},
  {"de":["w10-kastrieren","kastrieren"],"en":["en:w10:neuter","neuter"]},
  {"de":["w10-stubenrein","stubenrein"],"en":["en:w10:house-trained","house-trained"]},
  {"de":["w10-verspielt","verspielt"],"en":["en:w10:playful","playful"]},
  {"de":["w10-geige","die Geige"],"en":["en:w10:violin","violin"]},
  {"de":["w10-schlagzeug","das Schlagzeug"],"en":["en:w10:drums","drums"]},
  {"de":["w10-trompete","die Trompete"],"en":["en:w10:trumpet","trumpet"]},
  {"de":["w10-blockfloete","die Blockflöte"],"en":["en:w10:recorder","recorder"]},
  {"de":["w10-saite","die Saite"],"en":["en:w10:string","string"]},
  {"de":["w10-note","die Note"],"en":["en:w10:note","note"]},
  {"de":["w10-rhythmus","der Rhythmus"],"en":["en:w10:rhythm","rhythm"]},
  {"de":["w10-akkord","der Akkord"],"en":["en:w10:chord","chord"]},
  {"de":["w10-refrain","der Refrain"],"en":["en:w10:chorus","chorus"]},
  {"de":["w10-strophe","die Strophe"],"en":["en:w10:verse","verse"]},
  {"de":["w10-probe","die Probe"],"en":["en:d23:rehearsal","rehearsal"]},
  {"de":["w10-proben","proben"],"en":["en:w6:rehearse","rehearse"]},
  {"de":["w10-ueben","üben"],"en":["en:w10:practise","practise"]},
  {"de":["w10-komponieren","komponieren"],"en":["en:w10:compose","compose"]},
  {"de":["w10-summen","summen"],"en":["en:w10:hum","hum"]},
  {"de":["w10-pfeifen","pfeifen"],"en":["en:w10:whistle","whistle"]},
  {"de":["w10-mitsingen","mitsingen"],"en":["en:w10:sing-along","sing along"]},
  {"de":["w10-verstaerker","der Verstärker"],"en":["en:w10:amplifier","amplifier"]},
  {"de":["w10-kopfhoerer","der Kopfhörer"],"en":["en:w10:headphones","headphones"]},
  {"de":["w10-strassenmusiker","der Straßenmusiker"],"en":["en:w6:busker","busker"]},
  {"de":["w10-stativ","das Stativ"],"en":["en:w10:tripod","tripod"]},
  {"de":["w10-vordergrund","der Vordergrund"],"en":["en:w10:foreground","foreground"]},
  {"de":["w10-schnappschuss","der Schnappschuss"],"en":["en:w10:snapshot","snapshot"]},
  {"de":["w10-portraet","das Porträt"],"en":["en:d23:portrait","portrait"]},
  {"de":["w10-speicherkarte","die Speicherkarte"],"en":["en:w10:memory-card","memory card"]},
  {"de":["w10-zuschneiden","zuschneiden"],"en":["en:w6:crop","crop"]},
  {"de":["w10-vergroessern","vergrößern"],"en":["en:w10:enlarge","enlarge"]},
  {"de":["w10-schraube","die Schraube"],"en":["en:w10:screw","screw"]},
  {"de":["w10-schraubenzieher","der Schraubenzieher"],"en":["en:w10:screwdriver","screwdriver"]},
  {"de":["w10-zange","die Zange"],"en":["en:w10:pliers","pliers"]},
  {"de":["w10-saege","die Säge"],"en":["en:w10:saw","saw"]},
  {"de":["w10-duebel","der Dübel"],"en":["en:w10:wall-plug","wall plug"]},
  {"de":["w10-schraubenschluessel","der Schraubenschlüssel"],"en":["en:w8:spanner","spanner"]},
  {"de":["w10-lack","der Lack"],"en":["en:w10:varnish","varnish"]},
  {"de":["w10-abschleifen","abschleifen"],"en":["en:w10:sand-down","sand down"]},
  {"de":["w10-tapete","die Tapete"],"en":["en:w7:wallpaper","wallpaper"]},
  {"de":["w10-kleber","der Kleber"],"en":["en:w10:glue","glue"]},
  {"de":["w10-fliese","die Fliese"],"en":["en:w10:tile","tile"]},
  {"de":["w10-undicht","undicht"],"en":["en:w10:leaky","leaky"]},
  {"de":["w10-wasserhahn","der Wasserhahn"],"en":["en:d23:tap","tap"]},
  {"de":["w10-verlaengerungskabel","das Verlängerungskabel"],"en":["en:w10:extension-lead","extension lead"]},
  {"de":["w10-gluehbirne","die Glühbirne"],"en":["en:w10:light-bulb","light bulb"]},
  {"de":["w10-klempner","der Klempner"],"en":["en:d23:plumber","plumber"]},
  {"de":["w10-elektriker","der Elektriker"],"en":["en:w10:electrician","electrician"]},
  {"de":["w10-ersatzteil","das Ersatzteil"],"en":["en:w8:spare-part","spare part"]},
  {"de":["w10-rostig","rostig"],"en":["en:w10:rusty","rusty"]},
  {"de":["w10-haken","der Haken"],"en":["en:w10:hook","hook"]},
  {"de":["w10-eimer","der Eimer"],"en":["en:d23:bucket","bucket"]},
  {"de":["w10-versicherungsnehmer","der Versicherungsnehmer"],"en":["en:w10:policyholder","policyholder"]},
  {"de":["w10-hausratversicherung","die Hausratversicherung"],"en":["en:w10:contents-insurance","contents insurance"]},
  {"de":["w10-lebensversicherung","die Lebensversicherung"],"en":["en:w10:life-insurance","life insurance"]},
  {"de":["w10-kfz-versicherung","die Kfz-Versicherung"],"en":["en:w10:car-insurance","car insurance"]},
  {"de":["w10-selbstbeteiligung","die Selbstbeteiligung"],"en":["en:w10:excess","excess"]},
  {"de":["w10-erstatten","erstatten"],"en":["en:w7:reimburse","reimburse"]},
  {"de":["w10-ausschluss","der Ausschluss"],"en":["en:w10:exclusion","exclusion"]},
  {"de":["w10-unterversichert","unterversichert"],"en":["en:w10:underinsured","underinsured"]},
  {"de":["w10-wertsachen","die Wertsachen"],"en":["en:w10:valuables","valuables"]},
  {"de":["w10-versicherungsbetrug","der Versicherungsbetrug"],"en":["en:w10:insurance-fraud","insurance fraud"]},
  {"de":["w10-hagel","der Hagel"],"en":["en:w10:hail","hail"]},
  {"de":["w10-sturmschaden","der Sturmschaden"],"en":["en:w10:storm-damage","storm damage"]},
  {"de":["w10-wasserschaden","der Wasserschaden"],"en":["en:w10:water-damage","water damage"]},
  {"de":["w10-vorerkrankung","die Vorerkrankung"],"en":["en:w10:pre-existing-condition","pre-existing condition"]},
  {"de":["b2-reisen-stornieren","stornieren"],"en":["en:w10:cancel","cancel"]},
  {"de":["r4-wachsen-nachwuchs","der Nachwuchs"],"en":["en:w10:offspring","offspring"]},
  {"de":["w10-melodie","die Melodie"],"en":["en:w10:tune","tune"]},
  {"de":["w10-ohrwurm","der Ohrwurm"],"en":["en:w10:earworm","earworm"]},
  {"de":["w10-blitz","der Blitz"],"en":["en:w10:flash","flash"]},
  {"de":["w10-pinsel","der Pinsel"],"en":["en:w10:paintbrush","paintbrush"]},
  {"de":["w10-brett","das Brett"],"en":["en:w10:plank","plank"]},
  {"de":["w10-dichtung","die Dichtung"],"en":["en:w10:washer","washer"]},
  {"de":["w10-kabel","das Kabel"],"en":["en:w10:wire","wire"]},
  {"de":["w10-austauschen","austauschen"],"en":["en:w9:replace","replace"]},
  {"de":["b1-travel-schalter","der Schalter"],"en":["en:w10:switch","switch"]},
  {"de":["r-schliessen-anschliessen","anschließen"],"en":["en:w10:plug-in","plug in"]},
  {"de":["w8-flicken","flicken"],"en":["en:w10:mend","mend"]},
  {"de":["w9-locker","locker"],"en":["en:w10:loose","loose"]}
]);

// Common B1 words (SW v270)
GT.link([
  {"de":["b1-health-notfall","der Notfall"],"en":["en:w11:emergency","emergency"]},
  {"de":["b1-health-krankheit","die Krankheit"],"en":["en:w11:illness","illness"]},
  {"de":["b1-health-virus","der Virus"],"en":["en:w11:virus","virus"]},
  {"de":["b1-health-haut","die Haut"],"en":["en:w11:skin","skin"]},
  {"de":["b1-health-atem","der Atem"],"en":["en:w11:breath","breath"]},
  {"de":["b1-health-gewicht","das Gewicht"],"en":["en:w11:weight","weight"]},
  {"de":["b1-health-geburt","die Geburt"],"en":["en:w11:birth","birth"]},
  {"de":["b1-health-tod","der Tod"],"en":["en:w11:death","death"]},
  {"de":["b1-health-leiden","leiden"],"en":["en:w11:suffer","suffer"]},
  {"de":["b1-health-retten","retten"],"en":["en:w11:save","save"]},
  {"de":["b1-people-einladung","die Einladung"],"en":["en:w11:invitation","invitation"]},
  {"de":["b1-society-klima","das Klima"],"en":["en:w11:climate","climate"]},
  {"de":["b1-people-ehe","die Ehe"],"en":["en:w11:marriage","marriage"]},
  {"de":["b1-leisure-vergnuegen","das Vergnügen"],"en":["en:w11:pleasure","pleasure"]},
  {"de":["b1-travel-durchsage","die Durchsage"],"en":["en:w11:announcement","announcement"]},
  {"de":["b1-m3-mitglied","das Mitglied"],"en":["en:w11:member","member"]},
  {"de":["b1-x27-loben","loben"],"en":["en:w11:praise","praise"]},
  {"de":["b1-g2-aerger","der Ärger"],"en":["en:w11:trouble","trouble"]},
  {"de":["b1-g2-beleidigen","beleidigen"],"en":["en:w11:insult","insult"]},
  {"de":["b1-g2-jugend","die Jugend"],"en":["en:w11:youth","youth"]},
  {"de":["b1-g2-luege","die Lüge"],"en":["en:w11:lie","lie"]},
  {"de":["b1-g2-mutig","mutig"],"en":["en:w11:brave","brave"]},
  {"de":["b1-g2-peinlich","peinlich"],"en":["en:w11:embarrassing","embarrassing"]},
  {"de":["b1-g2-ernst","ernst"],"en":["en:w11:serious","serious"]},
  {"de":["b1-g2-klopfen","klopfen"],"en":["en:w11:knock","knock"]},
  {"de":["b1-g2-strom","der Strom"],"en":["en:w11:electricity","electricity"]},
  {"de":["b1-g2-nadel","die Nadel"],"en":["en:w11:needle","needle"]},
  {"de":["b1-g2-dach","das Dach"],"en":["en:w11:roof","roof"]},
  {"de":["b1-g2-qualitaet","die Qualität"],"en":["en:w11:quality","quality"]},
  {"de":["b1-g2-blind","blind"],"en":["en:w11:blind","blind"]},
  {"de":["b1-g2-taub","taub"],"en":["en:w11:deaf","deaf"]},
  {"de":["b1-g2-knie","das Knie"],"en":["en:w11:knee","knee"]},
  {"de":["b1-g2-wach","wach"],"en":["en:w11:awake","awake"]},
  {"de":["b1-g2-bestrafen","bestrafen"],"en":["en:w11:punish","punish"]},
  {"de":["b1-g2-entfernung","die Entfernung"],"en":["en:w11:distance","distance"]},
  {"de":["b1-g2-geschwindigkeit","die Geschwindigkeit"],"en":["en:w11:speed","speed"]},
  {"de":["b1-g2-veroeffentlichen","veröffentlichen"],"en":["en:w11:publish","publish"]},
  {"de":["b1-g2-entdecken","entdecken"],"en":["en:w11:discover","discover"]},
  {"de":["b1-g2-tatsache","die Tatsache"],"en":["en:w11:fact","fact"]},
  {"de":["r-kommen-ankunft","die Ankunft"],"en":["en:w11:arrival","arrival"]},
  {"de":["r-fuehren-einfuehrung","die Einführung"],"en":["en:w11:introduction","introduction"]},
  {"de":["r-binden-binden","binden"],"en":["en:w11:tie","tie"]},
  {"de":["r-finden-erfinden","erfinden"],"en":["en:w11:invent","invent"]},
  {"de":["r-weisen-beweisen","beweisen"],"en":["en:w11:prove","prove"]},
  {"de":["r2-denken-gedanke","der Gedanke"],"en":["en:w11:thought","thought"]},
  {"de":["r2-schneiden-abschnitt","der Abschnitt"],"en":["en:w11:section","section"]},
  {"de":["r2-teilen-base","teilen"],"en":["en:w11:share","share"]},
  {"de":["r3-treten-eintreten","eintreten"],"en":["en:w11:enter","enter"]},
  {"de":["r4-leiten-anleitung","die Anleitung"],"en":["en:w11:instructions","instructions"]},
  {"de":["r4-holen-holen","holen"],"en":["en:w11:fetch","fetch"]},
  {"de":["r4-leben-lebendig","lebendig"],"en":["en:w11:alive","alive"]},
  {"de":["r4-stecken-verstecken","verstecken"],"en":["en:w11:hide","hide"]},
  {"de":["r4-heben-heben","heben"],"en":["en:w11:lift","lift"]},
  {"de":["r4-wachsen-wachstum","das Wachstum"],"en":["en:w11:growth","growth"]},
  {"de":["w5-gleichgewicht","das Gleichgewicht"],"en":["en:w11:balance","balance"]},
  {"de":["r5-deuten-bedeutung","die Bedeutung"],"en":["en:w11:meaning","meaning"]},
  {"de":["r5-kehren-zurueckkehren","zurückkehren"],"en":["en:w11:return","return"]},
  {"de":["w6-starren","starren"],"en":["en:w11:stare","stare"]},
  {"de":["r6-sitzen-besitzer","der Besitzer"],"en":["en:w11:owner","owner"]},
  {"de":["r6-folgen-folgen","folgen"],"en":["en:w11:follow","follow"]},
  {"de":["r6-sichern-sicherheit","die Sicherheit"],"en":["en:w11:safety","safety"]},
  {"de":["r7-trinken-ertrinken","ertrinken"],"en":["en:w11:drown","drown"]},
  {"de":["r7-graben-begraben","begraben"],"en":["en:w11:bury","bury"]},
  {"de":["w8-knopf","der Knopf"],"en":["en:w11:button","button"]},
  {"de":["w8-schlacht","die Schlacht"],"en":["en:w11:battle","battle"]},
  {"de":["w8-soldat","der Soldat"],"en":["en:w11:soldier","soldier"]},
  {"de":["w8-sieg","der Sieg"],"en":["en:w11:victory","victory"]},
  {"de":["w8-etikett","das Etikett"],"en":["en:w11:label","label"]},
  {"de":["w9-erscheinen","erscheinen"],"en":["en:w11:appear","appear"]},
  {"de":["w9-scheinen","scheinen"],"en":["en:w11:seem","seem"]},
  {"de":["w9-verbessern","verbessern"],"en":["en:w11:improve","improve"]},
  {"de":["w9-verschwinden","verschwinden"],"en":["en:w11:disappear","disappear"]},
  {"de":["w9-verbreiten","verbreiten"],"en":["en:w11:spread","spread"]},
  {"de":["w9-existieren","existieren"],"en":["en:w11:exist","exist"]},
  {"de":["w9-hinzufuegen","hinzufügen"],"en":["en:w11:add","add"]},
  {"de":["w9-drohen","drohen"],"en":["en:w11:threaten","threaten"]},
  {"de":["w9-verteidigen","verteidigen"],"en":["en:w11:defend","defend"]},
  {"de":["w9-erlauben","erlauben"],"en":["en:w11:allow","allow"]},
  {"de":["w9-regel","die Regel"],"en":["en:w11:rule","rule"]},
  {"de":["w9-angelegenheit","die Angelegenheit"],"en":["en:w11:matter","matter"]},
  {"de":["w9-aufmerksamkeit","die Aufmerksamkeit"],"en":["en:w11:attention","attention"]},
  {"de":["w9-beschwerde","die Beschwerde"],"en":["en:w11:complaint","complaint"]},
  {"de":["w9-durchschnitt","der Durchschnitt"],"en":["en:w11:average","average"]},
  {"de":["w9-macht","die Macht"],"en":["en:w11:power","power"]},
  {"de":["w9-pflicht","die Pflicht"],"en":["en:w11:duty","duty"]},
  {"de":["w9-wahrheit","die Wahrheit"],"en":["en:w11:truth","truth"]},
  {"de":["w9-kompliziert","kompliziert"],"en":["en:w11:complicated","complicated"]},
  {"de":["w9-maechtig","mächtig"],"en":["en:w11:powerful","powerful"]},
  {"de":["w9-allgemein","allgemein"],"en":["en:w11:general","general"]},
  {"de":["w9-eng","eng"],"en":["en:w11:narrow","narrow"]},
  {"de":["w9-notwendig","notwendig"],"en":["en:w11:necessary","necessary"]},
  {"de":["w9-oeffentlich","öffentlich"],"en":["en:w11:public","public"]},
  {"de":["w9-typisch","typisch"],"en":["en:w11:typical","typical"]},
  {"de":["w9-aeusserst","äußerst"],"en":["en:w11:extremely","extremely"]},
  {"de":["w9-heutzutage","heutzutage"],"en":["en:w11:nowadays","nowadays"]},
  {"de":["w9-innerhalb","innerhalb"],"en":["en:w11:within","within"]},
  {"de":["w11-beamte","der Beamte"],"en":["en:w7:civil-servant","civil servant"]},
  {"de":["w11-empfang","der Empfang"],"en":["en:w7:reception","reception"]},
  {"de":["w11-form","die Form"],"en":["en:w11:shape","shape"]},
  {"de":["w11-kandidat","der Kandidat"],"en":["en:w7:candidate","candidate"]},
  {"de":["w11-laerm","der Lärm"],"en":["en:w11:noise","noise"]},
  {"de":["w11-menge","die Menge"],"en":["en:w11:amount","amount"]},
  {"de":["w11-minister","der Minister"],"en":["en:more2:minister","minister"]},
  {"de":["w11-rand","der Rand"],"en":["en:w11:edge","edge"]},
  {"de":["w11-reform","die Reform"],"en":["en:reform:n:change","reform"]},
  {"de":["w11-talent","das Talent"],"en":["en:w11:talent","talent"]},
  {"de":["w11-tradition","die Tradition"],"en":["en:d23:tradition","tradition"]},
  {"de":["w11-vorbereitung","die Vorbereitung"],"en":["en:preparation:n:main","preparation"]},
  {"de":["w11-zaun","der Zaun"],"en":["en:w11:fence","fence"]},
  {"de":["w11-zeichen","das Zeichen"],"en":["en:x27:fam:sign","sign"]},
  {"de":["w11-schreien","schreien"],"en":["en:w11:shout","shout"]},
  {"de":["w11-vorbereiten","vorbereiten"],"en":["en:prepare:v:main","prepare"]},
  {"de":["w11-abwesend","abwesend"],"en":["en:w11:absent","absent"]},
  {"de":["w11-aehnlich","ähnlich"],"en":["en:w11:similar","similar"]},
  {"de":["w11-aktiv","aktiv"],"en":["en:active:adj:main","active"]},
  {"de":["w11-ausser","außer"],"en":["en:w11:except","except"]},
  {"de":["w11-breit","breit"],"en":["en:w11:wide","wide"]},
  {"de":["w11-duenn","dünn"],"en":["en:w11:thin","thin"]},
  {"de":["w11-fair","fair"],"en":["en:w11:fair","fair"]},
  {"de":["w11-faul","faul"],"en":["en:d23:lazy","lazy"]},
  {"de":["w11-feucht","feucht"],"en":["en:d23:damp","damp"]},
  {"de":["w11-haesslich","hässlich"],"en":["en:w11:ugly","ugly"]},
  {"de":["w11-hoffentlich","hoffentlich"],"en":["en:w9:hopefully","hopefully"]},
  {"de":["w11-knapp","knapp"],"en":["en:x27:scarce","scarce"]},
  {"de":["w11-mild","mild"],"en":["en:w9:mild","mild"]},
  {"de":["w11-puenktlich","pünktlich"],"en":["en:m3:punctual","punctual"]},
  {"de":["w11-regelmaessig","regelmäßig"],"en":["en:regular:adj:main","regular"]},
  {"de":["w11-riesig","riesig"],"en":["en:w11:huge","huge"]},
  {"de":["w11-steil","steil"],"en":["en:w9:steep","steep"]},
  {"de":["w11-waehrend","während"],"en":["en:w11:during","during"]},
  {"de":["b1-health-frieren","frieren"],"en":["en:w11:freeze","freeze"]},
  {"de":["b1-m2-medikament","das Medikament"],"en":["en:w11:medicine","medicine"]},
  {"de":["b1-g2-ufer","das Ufer"],"en":["en:w11:shore","shore"]},
  {"de":["r3-suchen-besuchen","besuchen"],"en":["en:w11:attend","attend"]},
  {"de":["r4-steigen-steigen","steigen"],"en":["en:w11:rise","rise"]},
  {"de":["r4-raten-raten","raten"],"en":["en:w11:guess","guess"]},
  {"de":["r5-brennen-brennstoff","der Brennstoff"],"en":["en:w11:fuel","fuel"]},
  {"de":["w6-recherche","die Recherche"],"en":["en:w11:research","research"]},
  {"de":["w6-kehle","die Kehle"],"en":["en:w11:throat","throat"]},
  {"de":["r6-liegen-lage","die Lage"],"en":["en:w11:situation","situation"]},
  {"de":["w7-anklage","die Anklage"],"en":["en:w11:charge","charge"]},
  {"de":["w9-akzeptieren","akzeptieren"],"en":["en:w11:accept","accept"]},
  {"de":["w9-erhoehen","erhöhen"],"en":["en:w11:increase","increase"]},
  {"de":["w9-gewoehnlich","gewöhnlich"],"en":["en:w11:ordinary","ordinary"]},
  {"de":["w9-gluecklicherweise","glücklicherweise"],"en":["en:w11:fortunately","fortunately"]},
  {"de":["w11-figur","die Figur"],"en":["en:w11:figure","figure"]},
  {"de":["w11-fortsetzung","die Fortsetzung"],"en":["en:w6:sequel","sequel"]},
  {"de":["w11-einpacken","einpacken"],"en":["en:w11:wrap","wrap"]},
  {"de":["w11-sich-ereignen","sich ereignen"],"en":["en:w9:occur","occur"]},
  {"de":["w11-geschehen","geschehen"],"en":["en:w11:happen","happen"]},
  {"de":["w11-senden","senden"],"en":["en:vf5:send","send"]},
  {"de":["w11-flach","flach"],"en":["en:w9:shallow","shallow"]},
  {"de":["w11-komisch","komisch"],"en":["en:w11:strange","strange"]},
  {"de":["w11-still","still"],"en":["en:w11:silent","silent"]},
  {"de":["b1-g2-stimmung","die Stimmung"],"en":["en:w11:atmosphere","atmosphere"]},
  {"de":["r5-kehren-kehren","kehren"],"en":["en:w11:sweep","sweep"]},
  {"de":["w9-fremd","fremd"],"en":["en:w11:foreign","foreign"]},
  {"de":["w11-doppelt","doppelt"],"en":["en:w11:twice","twice"]},
  {"de":["w11-glatt","glatt"],"en":["en:w6:slippery","slippery"]},
  {"de":["w11-spitz","spitz"],"en":["en:w11:sharp","sharp"]},
  {"de":["w11-stoff","der Stoff"],"en":["en:w11:material","material"]}
]);
