/* Russian PRO & SLANG balance:
 * - Brings all 8 thin (<20) Professional topics to >= 20 items cleanly.
 * - Balances non-rude RU slang categories (`slang-crew`, `slang-react`, `slang-people`, `slang-life`) to >= 12 items each.
 * Note: `+` marks stress strictly BEFORE stressed vowel (never before `ё`); `afterLoad` converts `+` to U+0301. */
(function () {
  'use strict';
  function w(id, t, g, pos, en, de, ex) {
    return { id: id, type: 'word', pos: pos, gender: g || undefined, t: t, en: en, de: de, examples: ex };
  }
  function sl(id, t, en, de, ex, note) {
    return { id: id, type: 'chunk', register: 'slang', t: t, en: en, de: de, examples: ex, note: note };
  }

  /* ---- 1. Thin Professional topics ---- */
  GT.register({ tab: 'it', topic: 'legal_corporate', items: [
    w('ru-pbal-lco1', 'проток+ол собр+ания', 'm', 'noun', 'minutes of a meeting / resolution protocol', 'Sitzungsprotokoll',
      [{ t: 'Подпиш+ите [[проток+ол собр+ания]] уч+астников.', en: 'Sign the minutes of the shareholders’ meeting.', de: 'Unterschreiben Sie das Gesellschafterprotokoll.' }]),
    w('ru-pbal-lco2', 'сов+ет директ+оров', 'm', 'noun', 'board of directors', 'Verwaltungsrat / Aufsichtsrat',
      [{ t: 'Сд+елку одобр+яет [[сов+ет директ+оров]].', en: 'The board of directors approves the transaction.', de: 'Der Verwaltungsrat genehmigt die Transaktion.' }]),
    w('ru-pbal-lco3', 'уст+авный капит+ал', 'm', 'noun', 'share capital / authorised capital', 'Stammkapital / Grundkapital',
      [{ t: 'Миним+альный [[уст+авный капит+ал]] внесён на счёт.', en: 'The minimum share capital has been paid into the account.', de: 'Das Mindeststammkapital wurde eingezahlt.' }]),
    w('ru-pbal-lco4', 'юри+дический а́дрес'.replace('а́','+а').replace('+ди','д+и'), 'm', 'noun', 'registered business address', 'Geschäftssitz / ladungsfähige Anschrift',
      [{ t: 'Уведомл+ения прих+одят на [[юрид+ический +адрес]].', en: 'Official notices arrive at the registered address.', de: 'Amtliche Zustellungen gehen an den Geschäftssitz.' }]),
    w('ru-pbal-lco5', 'должностн+ая инстр+укция', 'f', 'noun', 'job description / charter of duties', 'Stellenbeschreibung / Aufgabenkatalog',
      [{ t: 'Об+язанности фикс+ирует [[должностн+ая инстр+укция]].', en: 'Duties are set out in the official job description.', de: 'Pflichten sind in der Stellenbeschreibung geregelt.' }]),
    w('ru-pbal-lco6', 'пр+аво п+одписи', 'n', 'noun', 'signing authority', 'Unterschriftsberechtigung',
      [{ t: 'Генер+альный дир+ектор им+еет [[пр+аво п+одписи]].', en: 'The CEO holds signing authority.', de: 'Der Geschäftsführer hat Zeichnungsberechtigung.' }]),
    w('ru-pbal-lco7', 'комм+ерческая т+айна', 'f', 'noun', 'trade secret / commercial confidentiality', 'Geschäftsgeheimnis',
      [{ t: 'Алго+ритм расчёта — [[комм+ерческая т+айна]].'.replace('о+р','ор'), en: 'The pricing algorithm is a trade secret.', de: 'Der Kalkulationsalgorithmus ist Geschäftsgeheimnis.' }])
  ]});

  GT.register({ tab: 'it', topic: 'svc_retail', items: [
    w('ru-pbal-ret1', 'к+ассовый чек', 'm', 'noun', 'sales receipt / till slip', 'Kassenbon / Kassenbeleg',
      [{ t: 'Сохран+ите [[к+ассовый чек]] для возвр+ата.', en: 'Keep the till receipt for returns.', de: 'Bewahren Sie den Kassenbon für eine Rückgabe auf.' }]),
    w('ru-pbal-ret2', 'ц+енник', 'm', 'noun', 'price tag / shelf label', 'Preisschild',
      [{ t: 'На витр+ине сто+ит акци+онный [[ц+енник]].', en: 'There is a promotional price tag on display.', de: 'Im Schaufenster steht ein Aktionspreisschild.' }]),
    w('ru-pbal-ret3', 'прим+ерочная', 'f', 'noun', 'fitting room / changing room', 'Umkleidekabine',
      [{ t: 'Своб+одная [[прим+ерочная]] — спр+ава от к+ассы.', en: 'The free fitting room is to the right of the till.', de: 'Die freie Umkleidekabine ist rechts von der Kasse.' }]),
    w('ru-pbal-ret4', 'ск+идочная к+арта', 'f', 'noun', 'discount / loyalty card', 'Kundenkarte / Rabattkarte',
      [{ t: 'По [[ск+идочной к+арте]] д+ействует кэшб+эк.', en: 'Cashback applies with a loyalty card.', de: 'Mit der Kundenkarte gilt ein Rabatt.' }]),
    w('ru-pbal-ret5', 'гарант+ийный тал+он', 'm', 'noun', 'warranty card / certificate', 'Garantieschein',
      [{ t: 'Печ+ать продавц+а нужн+а на [[гарант+ийном тал+оне]].', en: 'The seller’s stamp is needed on the warranty card.', de: 'Auf dem Garantieschein ist ein Händlerstempel nötig.' }]),
    w('ru-pbal-ret6', 'дост+авка до дв+ери', 'f', 'noun', 'door-to-door delivery', 'Lieferung bis zur Haustür',
      [{ t: 'Мы оф+ормили [[дост+авку до дв+ери]] на п+ятницу.', en: 'We arranged door-to-door delivery for Friday.', de: 'Wir haben die Haustürlieferung für Freitag gebucht.' }]),
    w('ru-pbal-ret7', 'кн+ига ж+алоб', 'f', 'noun', 'customer complaint logbook', 'Beschwerdebuch',
      [{ t: 'Кли+ент попрос+ил предост+авить [[кн+игу ж+алоб]].', en: 'The customer asked for the complaint book.', de: 'Der Kunde verlangte nach dem Beschwerdebuch.' }])
  ]});

  GT.register({ tab: 'it', topic: 'med_clinical', items: [
    w('ru-pbal-med1', 'медк+арта', 'f', 'noun', 'medical chart / health record', 'Patientenakte',
      [{ t: 'Вся ист+ория прив+ивок есть в электр+онной [[медк+арте]].', en: 'Your entire vaccine history is in the digital chart.', de: 'Die gesamte Impfhistorie steht in der elektronischen Akte.' }]),
    w('ru-pbal-med2', 'курс леч+ения', 'm', 'noun', 'course of treatment', 'Behandlungszyklus / Therapie',
      [{ t: 'Не прерыв+айте [[курс леч+ения]] до конц+а нед+ели.', en: 'Do not stop the course of treatment before the end of the week.', de: 'Brechen Sie die Therapie nicht vor Wochenende ab.' }]),
    w('ru-pbal-med3', 'обсл+едование', 'n', 'noun', 'medical check-up / examination', 'Untersuchung',
      [{ t: 'Пл+ановое [[обсл+едование]] займёт тр+идцать мин+ут.', en: 'The routine examination takes thirty minutes.', de: 'Die Routineuntersuchung dauert dreißig Minuten.' }]),
    w('ru-pbal-med4', 'прив+ивка', 'f', 'noun', 'vaccination / jab', 'Impfung',
      [{ t: 'Ежег+одная [[прив+ивка]] от гр+иппа д+елается +осенью.', en: 'The annual flu vaccination is given in autumn.', de: 'Die jährliche Grippeimpfung erfolgt im Herbst.' }]),
    w('ru-pbal-med5', 'давл+ение', 'n', 'noun', 'blood pressure', 'Blutdruck',
      [{ t: 'Медсестр+а изм+ерила [[давл+ение]] перед приёмом.', en: 'The nurse checked blood pressure before the appointment.', de: 'Die Pflegekraft maß vor der Sprechstunde den Blutdruck.' }]),
    w('ru-pbal-med6', 'ан+ализ кр+ови', 'm', 'noun', 'blood test / blood count', 'Blutuntersuchung / Blutbild',
      [{ t: 'Сд+айте +утренний [[ан+ализ кр+ови]] натощ+ак.', en: 'Take your morning blood test on an empty stomach.', de: 'Machen Sie die morgendliche Blutuntersuchung nüchtern.' }]),
    w('ru-pbal-med7', 'профил+актика', 'f', 'noun', 'prevention / prophylaxis', 'Vorsorge / Prävention',
      [{ t: 'Гиги+ена сна — л+учшая [[профил+актика]] уст+алости.', en: 'Sleep hygiene is the best prevention against fatigue.', de: 'Schlafhygiene ist die beste Vorsorge gegen Erschöpfung.' }])
  ]});

  GT.register({ tab: 'it', topic: 'fin_marketing', items: [
    w('ru-pbal-mkt1', 'целев+ая аудит+ория', 'f', 'noun', 'target audience', 'Zielgruppe',
      [{ t: 'Н+аша [[целев+ая аудит+ория]] — специал+исты от двадцат+и пят+и лет.', en: 'Our target audience is specialists aged 25 and above.', de: 'Unsere Zielgruppe sind Fachkräfte ab 25 Jahren.' }]),
    w('ru-pbal-mkt2', 'з+апуск прод+укта', 'm', 'noun', 'product launch', 'Produkteinführung',
      [{ t: 'Мы гот+овим [[з+апуск прод+укта]] к нач+алу +осени.', en: 'We are preparing the product launch for early autumn.', de: 'Wir bereiten die Produkteinführung für den Herbst vor.' }]),
    w('ru-pbal-mkt3', 'брендб+ук', 'm', 'noun', 'brand guidelines / brand book', 'Markenhandbuch / Brandbook',
      [{ t: 'Цвет+а и шрифт+ы закреплен+ы в [[брендб+уке]].', en: 'Colours and fonts are specified in the brand book.', de: 'Farben und Schriften sind im Markenhandbuch festgelegt.' }]),
    w('ru-pbal-mkt4', 'рекл+амный бюдж+ет', 'm', 'noun', 'advertising budget', 'Werbebudget',
      [{ t: 'Распредел+ите [[рекл+амный бюдж+ет]] на три кан+ала.', en: 'Split the ad budget across three channels.', de: 'Verteilen Sie das Werbebudget auf drei Kanäle.' }]),
    w('ru-pbal-mkt5', '+отклик', 'm', 'noun', 'response rate / audience engagement', 'Resonanz / Rücklauf',
      [{ t: 'Н+овая расс+ылка дал+а выс+окий [[+отклик]].', en: 'The new newsletter produced a high response rate.', de: 'Der neue Newsletter erzielte eine hohe Resonanz.' }]),
    w('ru-pbal-mkt6', 'ф+окус-гр+уппа', 'f', 'noun', 'focus group', 'Fokusgruppe',
      [{ t: 'Сл+оганы тест+ировали на [[ф+окус-гр+уппе]].', en: 'The slogans were tested on a focus group.', de: 'Die Slogans wurden an einer Fokusgruppe getestet.' }])
  ]});

  GT.register({ tab: 'it', topic: 'legal_labour', items: [
    w('ru-pbal-lab1', 'больн+ичный лист', 'm', 'noun', 'sick leave certificate / sick note', 'Arbeitsunfähigkeitsbescheinigung',
      [{ t: 'Электр+онный [[больн+ичный лист]] прих+одит в бухг+алтерию сам.', en: 'The digital sick note goes directly to payroll.', de: 'Die digitale Krankmeldung geht direkt an die Buchhaltung.' }]),
    w('ru-pbal-lab2', 'сверхур+очная раб+ота', 'f', 'noun', 'overtime work', 'Überstunden',
      [{ t: '[[Сверхур+очная раб+ота]] опл+ачивается в пов+ышенном разм+ере.', en: 'Overtime work is paid at a higher rate.', de: 'Überstunden werden erhöht vergütet.' }]),
    w('ru-pbal-lab3', 'командир+овочные', 'pl', 'noun', 'business travel allowance / per diem', 'Reisekostenpauschale / Spesen',
      [{ t: 'Бухг+алтерия переч+ислила [[командир+овочные]] до в+ылета.', en: 'Accounting transferred the travel allowance before departure.', de: 'Die Buchhaltung überwies die Spesen vor Abflug.' }]),
    w('ru-pbal-lab4', 'отпускн+ые', 'pl', 'noun', 'holiday pay', 'Urlaubsgeld',
      [{ t: '[[Отпускн+ые]] выпл+ачиваются за три дня до +отпуска.', en: 'Holiday pay is paid out three days before leave begins.', de: 'Das Urlaubsgeld wird drei Tage vor Urlaubsbeginn ausgezahlt.' }]),
    w('ru-pbal-lab5', 'охр+ана труд+а', 'f', 'noun', 'occupational safety / workplace health & safety', 'Arbeitsschutz / Arbeitssicherheit',
      [{ t: 'Ежег+одный инструкт+аж по [[охр+ане труд+а]] обяз+ателен.', en: 'Annual occupational safety briefing is mandatory.', de: 'Die jährliche Arbeitsschutz-Unterweisung ist Pflicht.' }])
  ]});

  GT.register({ tab: 'it', topic: 'fin_hr', items: [
    w('ru-pbal-hr1', 'адапт+ация новичк+а', 'f', 'noun', 'employee onboarding', 'Einarbeitung / Onboarding',
      [{ t: 'Пл+авная [[адапт+ация новичк+а]] сниж+ает тек+учесть в п+ервые м+есяцы.', en: 'Smooth onboarding lowers turnover in the first months.', de: 'Geplantes Onboarding senkt frühe Fluktuation.' }]),
    w('ru-pbal-hr2', 'рекоменд+ательное письм+о', 'n', 'noun', 'reference letter / letter of recommendation', 'Empfehlungsschreiben / Arbeitszeugnis',
      [{ t: 'Кандид+ат прилож+ил [[рекоменд+ательное письм+о]] с пр+ошлого м+еста.', en: 'The candidate enclosed a reference letter from his last role.', de: 'Der Bewerber fügte ein Empfehlungsschreiben bei.' }]),
    w('ru-pbal-hr3', 'грейд', 'm', 'noun', 'salary band / job grade', 'Gehaltsstufe / Job-Grade',
      [{ t: 'Повыш+ение перев+одит специал+иста на сл+едующий [[грейд]].', en: 'Promotion moves the specialist to the next salary grade.', de: 'Die Beförderung stuft in die nächste Gehaltsstufe hoch.' }]),
    w('ru-pbal-hr4', 'т+естовое зад+ание', 'n', 'noun', 'take-home assessment / test task', 'Probearbeitsaufgabe',
      [{ t: 'Нас +очень пор+адовало в+аше [[т+естовое зад+ание]].', en: 'We were very pleased with your test task.', de: 'Ihre Probeaufgabe hat uns sehr überzeugt.' }]),
    w('ru-pbal-hr5', '+отклик на вак+ансию', 'm', 'noun', 'job application', 'Bewerbungseingang',
      [{ t: 'На н+овую роль уж+е пришл+о с+орок [[+откликов на вак+ансию]].', en: 'Forty applications have already come in for the new role.', de: 'Auf die neue Stelle sind schon vierzig Bewerbungen eingegangen.' }])
  ]});

  GT.register({ tab: 'it', topic: 'bureau_tax', items: [
    w('ru-pbal-tax1', 'нал+оговый резид+ент', 'm', 'noun', 'tax resident', 'Steuerinländer / steuerlich Ansässiger',
      [{ t: 'Кто живёт в стран+е б+ольше полуг+ода, стан+овится [[нал+оговым резид+ентом]].', en: 'Whoever lives in the country over half a year becomes a tax resident.', de: 'Wer über ein halbes Jahr im Land wohnt, wird Steuerinländer.' }]),
    w('ru-pbal-tax2', 'квит+анция об опл+ате', 'f', 'noun', 'payment receipt / proof of payment', 'Zahlungsbeleg / Quittung',
      [{ t: 'Прилож+ите [[квит+анцию об опл+ате]] госп+ошлины.', en: 'Attach proof of payment for the state fee.', de: 'Legen Sie den Zahlungsbeleg für die Gebühr bei.' }]),
    w('ru-pbal-tax3', 'пен+я за проср+очку', 'f', 'noun', 'late-payment penalty / surcharge', 'Säumniszuschlag',
      [{ t: 'П+осле десят+и дней начисл+яется [[пен+я за проср+очку]].', en: 'A late-payment surcharge accrues after ten days.', de: 'Nach zehn Tagen fällt ein Säumniszuschlag an.' }])
  ]});

  GT.register({ tab: 'it', topic: 'fin_accounting', items: [
    w('ru-pbal-acc1', 'св+ерка расчётов', 'f', 'noun', 'account reconciliation', 'Kontenabstimmung',
      [{ t: 'В конц+е кварт+ала пров+одится [[св+ерка расчётов]] с поставщик+ами.', en: 'At quarter-end we run account reconciliation with suppliers.', de: 'Am Quartalsende erfolgt die Kontenabstimmung mit Lieferanten.' }])
  ]});

  /* ---- 2. RU Non-rude Slang Balance ---- */
  GT.register({ tab: 'expressions', topic: 'slang-crew', items: [
    sl('ru-sl-crew-1', 'Здар+ова, друж+ище!', 'Hey there, buddy!', 'Hallo, alter Freund!',
      [{ t: '[[Здар+ова, друж+ище!]] Давн+о не в+иделись!', en: 'Hey buddy! Long time no see!', de: 'Hey Kumpel! Lange nicht gesehen!' }],
      { en: 'Warm, friendly masculine greeting between close mates.', de: 'Herzliche Begrüßung unter engen Freunden.' }),
    sl('ru-sl-crew-2', 'Сал+ют!', 'Hey / hi there! (casual cheer)', 'Salü / Hallo!',
      [{ t: '[[Сал+ют!]] Как+ой план на в+ечер?', en: 'Hey! What’s the plan for tonight?', de: 'Hallo! Was steht heute Abend an?' }],
      { en: 'Lighthearted casual greeting borrowed from French salut.', de: 'Lockere Begrüßung aus frz. salut.' }),
    sl('ru-sl-crew-3', 'брат+ишка', 'little bro / mate', 'Kumpel / Bruder',
      [{ t: 'В+ыручи, [[брат+ишка]] — скинь ф+отки со встр+ечи.', en: 'Help me out, mate — send me the photos from the meetup.', de: 'Hilf mir aus, Kumpel — schick mir die Fotos.' }],
      { en: 'Affectionate form of address among male friends.', de: 'Kumpelhafte Anrede unter Freunden.' }),
    sl('ru-sl-crew-4', 'На св+язи!', 'Keep in touch / talk soon!', 'Wir bleiben dran / bis dann!',
      [{ t: 'Л+адно, бег+у на п+оезд — [[на св+язи!]]', en: 'Alright, running for the train — catch you soon!', de: 'Gut, ich renne zum Zug — wir hören uns!' }],
      { en: 'Classic sign-off meaning “keep in touch / ping me”.', de: 'Typischer Abschied: „Wir bleiben in Kontakt!“' }),
    sl('ru-sl-crew-5', 'Сво+и л+юди!', 'All friends here / no outsiders!', 'Wir sind unter uns!',
      [{ t: 'Не стесн+яйся, здесь [[сво+и л+юди!]]', en: 'Don’t hold back, we’re all friends here!', de: 'Kein Grund zur Scheu, wir sind unter uns!' }],
      { en: 'Literally “our own people” — relaxed atmosphere with zero formality.', de: 'Wörtlich „unsere Leute“ — locker unter Freunden.' })
  ]});

  GT.register({ tab: 'expressions', topic: 'slang-react', items: [
    sl('ru-sl-react-1', 'Чётко!', 'Clean! / Spot-on! / Awesome!', 'Sauber! / Stark!',
      [{ t: 'Всё сраб+отало с п+ервого р+аза — [[чётко!]]', en: 'Everything worked on the first try — sweet!', de: 'Hat auf Anhieb geklappt — stark!' }],
      { en: 'Shows approval when something is crisp, smart or well executed.', de: 'Ausdruck der Anerkennung für etwas Gelungenes.' }),
    sl('ru-sl-react-2', 'Улёт!', 'Mind-blowing! / Wild!', 'Der Wahnsinn! / Hammer!',
      [{ t: 'Вид с кр+ыши пр+осто [[улёт!]]', en: 'The view from the roof is totally unreal!', de: 'Die Aussicht vom Dach ist der Hammer!' }],
      { en: 'From улета́ть (“fly away”): blown away in a good way (or sarcastically “unbelievable”).', de: 'Zu улета́ть („abheben“): begeisterter Ausruf.' }),
    sl('ru-sl-react-3', 'Да ну н+афиг!', 'No way! / Seriously?!', 'Echt jetzt?! / Niemals!',
      [{ t: 'Ты сдал экз+амен без подгот+овки? [[Да ну н+афиг!]]', en: 'You passed without revising? No way!', de: 'Du hast ohne Lernen bestanden? Niemals!' }],
      { en: 'Mild emphatic disbelief (safe substitute for stronger curses).', de: 'Lockere Überraschung (mildere Variante).' }),
    sl('ru-sl-react-4', 'Топ!', 'Top-notch! / Class!', 'Top! / Klasse!',
      [{ t: 'Н+овый плейл+ист — пр+осто [[топ!]]', en: 'The new playlist is pure gold!', de: 'Die neue Playlist ist einfach top!' }],
      { en: 'Short reaction meaning “top tier” — very common in chats.', de: 'Kurze Reaktion im Chat für „erstklassig“.' })
  ]});

  GT.register({ tab: 'expressions', topic: 'slang-people', items: [
    sl('ru-sl-ppl-1', 'свой п+арень', 'one of us / down-to-earth guy', 'ein echter Kumpeltyp',
      [{ t: 'Н+овый тимл+ид — абсол+ютно [[свой п+арень]].', en: 'The new team lead is a totally down-to-earth guy.', de: 'Der neue Teamleiter ist absolut bodenständig.' }],
      { en: 'High praise meaning “genuine, unpretentious, on our wavelength”.', de: 'Großes Lob: „bodenständig, einer von uns“.' }),
    sl('ru-sl-ppl-2', 'т+оксик', 'toxic person (slang noun)', 'toxische Person',
      [{ t: 'С так+им [[т+оксиком]] про+екты выгор+ают.', en: 'Projects burn out quickly with a toxic teammate like that.', de: 'Mit so einer toxischen Person brennen Teams aus.' }],
      { en: 'English loanword turned into a standalone Russian noun.', de: 'Aus dem Englischen entlehntes Substantiv.' }),
    sl('ru-sl-ppl-3', 'звездан+утый', 'full of oneself / acting like a diva', 'abgehoben / eingebildet',
      [{ t: 'Не обращ+ай вним+ания, он чуть [[звездан+утый]].', en: 'Ignore him, he’s got a bit of a diva ego.', de: 'Ignorier ihn, er hält sich für was Besseres.' }],
      { en: 'Playful/critical slang from звезда́ («acting like a celebrity star»).', de: 'Spöttisch von звезда́ („Starallüren habend“).' }),
    sl('ru-sl-ppl-4', 'трудог+олик', 'workaholic', 'Workaholic',
      [{ t: 'Он оп+ять в +офисе в субб+оту — насто+ящий [[трудог+олик]].', en: 'He’s in the office on Saturday again — a total workaholic.', de: 'Er ist samstags wieder im Büro — ein echter Workaholic.' }],
      { en: 'Blend of труд («work») + алкого́лик (calque of workaholic).', de: 'Mischung aus труд („Arbeit“) + -голик.' })
  ]});

  GT.register({ tab: 'expressions', topic: 'slang-life', items: [
    sl('ru-sl-life-1', 'в+ыгореть', 'burn out (from work/stress)', 'ausbrennen / Burnout bekommen',
      [{ t: 'Без выходн+ых м+ожно б+ыстро [[в+ыгореть]].', en: 'Without days off you can burn out fast.', de: 'Ohne freie Tage brennt man schnell aus.' }],
      { en: 'Standard modern IT & everyday verb for burnout (выгора́ние).', de: 'Gängiges Verb für Burnout (выгора́ние).' }),
    sl('ru-sl-life-2', 'заб+ить (на + Вин.)', 'blow off / stop caring about / skip', 'sausen lassen / drauf pfeifen',
      [{ t: 'Дав+ай [[забьём]] на отчёты до понед+ельника.', en: 'Let’s forget about the reports until Monday.', de: 'Lass uns die Berichte bis Montag vergessen.' }],
      { en: 'Very common colloquial verb: заби́ть на + Accusative.', de: 'Sehr häufig umgangssprachlich: заби́ть на + Akk.' }),
    sl('ru-sl-life-3', 'пересек+аться', 'cross paths / meet up briefly', 'sich kurz treffen / über den Weg laufen',
      [{ t: 'Дав+ай [[пересечёмся]] на к+офе в+озле метр+о.', en: 'Let’s meet up quickly for coffee near the metro.', de: 'Lass uns kurz auf einen Kaffee an der U-Bahn treffen.' }],
      { en: 'Literally “intersect” — standard casual word for meeting up.', de: 'Wörtlich „sich kreuzen“ — locker für „sich treffen“.' }),
    sl('ru-sl-life-4', 'зал+ипнуть (в + Вин.)', 'get hooked / zone out scrolling', 'hängen bleiben / festkleben an',
      [{ t: 'Я на час [[зал+ип]] в ст+арый сери+ал.', en: 'I got totally hooked on an old series for an hour.', de: 'Ich bin eine Stunde an einer alten Serie kleben geblieben.' }],
      { en: 'From ли́пнуть (“stick”): getting glued to a screen, game or book.', de: 'Von ли́пнуть („kleben“): am Bildschirm hängen bleiben.' })
  ]});
})();
