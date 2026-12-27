/* Short Russian dialogues with questions, part 2 (Job). They open on the topic page; format: README, "Reading passages".
 * Stress: "+" before the stressed vowel (never before ё). {{surface|item-id}} links a word to its card. */
GT.registerPassages([
  {
    id: 'ru-sd-it-b2-work', tab: 'it', topic: 'b2_work', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Почт+и своб+одный гр+афик', en: 'An almost free schedule', de: 'Fast freie Arbeitszeiten' },
    sentences: [
      { speaker: 'Кандидатка', t: 'В объявл+ении нап+исано: «{{г+ибкий гр+афик|ru-w2-gibkiy-grafik}}». Что +это зн+ачит?', en: 'The advert says “flexible hours”. What does that mean?', de: 'In der Anzeige steht „flexible Arbeitszeiten“. Was heißt das?' },
      { speaker: 'Директор', t: 'Вы с+ами реш+аете, когд+а прийт+и: в в+осемь +или без пят+и в+осемь.', en: 'You decide for yourself when to come: at eight or at five to eight.', de: 'Sie entscheiden selbst, wann Sie kommen: um acht oder um fünf vor acht.' },
      { speaker: 'Кандидатка', t: 'А {{удалёнка|ru-w-udalyonka}} возм+ожна?', en: 'Is remote work possible?', de: 'Ist Homeoffice möglich?' },
      { speaker: 'Директор', t: 'Кон+ечно. П+осле раб+оты м+ожете раб+отать из д+ома.', en: 'Of course. After work you can work from home.', de: 'Natürlich. Nach der Arbeit können Sie von zu Hause arbeiten.' },
      { speaker: 'Кандидатка', t: 'Пон+ятно. Тогд+а мо+и {{зарпл+атные ожид+ания|ru-telc26-gehaltsvorstellung}} т+оже г+ибкие: от больш+их до +очень больш+их.', en: 'I see. Then my salary expectations are flexible too: from high to very high.', de: 'Verstehe. Dann sind meine Gehaltsvorstellungen auch flexibel: von hoch bis sehr hoch.' },
      { speaker: 'Директор', t: 'Вы нам подх+одите. У вас хор+ошее ч+увство +юмора.', en: 'You’re right for us. You have a good sense of humour.', de: 'Sie passen zu uns. Sie haben Sinn für Humor.' }
    ],
    questions: [
      { q: 'Как дир+ектор поним+ает г+ибкий гр+афик?', options: ['Сотр+удники с+ами выбир+ают раб+очие дни.', 'Р+азница всег+о в пять мин+ут.', 'Приход+ить м+ожно т+олько п+осле об+еда.'], answer: 1, ref: 1 },
      { q: 'Когд+а м+ожно раб+отать из д+ома?', options: ['Т+олько во вр+емя бол+езни.', 'Два дня в нед+елю.', 'П+осле об+ычного раб+очего дня.'], answer: 2, ref: 3 },
      { q: 'Как кандид+атка отвеч+ает дир+ектору?', options: ['Он+а об+иженно ух+одит.', 'Он+а соглаш+ается на люб+ую зарпл+ату.', 'Он+а ш+утит в ег+о ст+иле.'], answer: 2, ref: [4, 5] }
    ]
  },
  {
    id: 'ru-sd-it-workcomm', tab: 'it', topic: 'workcomm', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Совещ+ание о совещ+аниях', en: 'A meeting about meetings', de: 'Eine Besprechung über Besprechungen' },
    sentences: [
      { speaker: 'Марина', t: 'Что у нас в {{пов+естке дня|ru-w2-povestka}}?', en: 'What’s on our agenda?', de: 'Was steht bei uns auf der Tagesordnung?' },
      { speaker: 'Костя', t: 'Од+ин вопр+ос: почем+у у нас так мн+ого {{совещ+аний|ru-pro-soveshchanie}}?', en: 'One question: why do we have so many meetings?', de: 'Eine Frage: Warum haben wir so viele Besprechungen?' },
      { speaker: 'Марина', t: 'В+ажная т+ема. Кто ведёт {{проток+ол|ru-w2-protokol}}?', en: 'An important topic. Who is taking the minutes?', de: 'Ein wichtiges Thema. Wer führt Protokoll?' },
      { speaker: 'Костя', t: 'Я. Но в пять у мен+я друг+ой {{созв+он|ru-pro-sozvon}}.', en: 'I am. But I have another call at five.', de: 'Ich. Aber um fünf habe ich noch eine Telefonkonferenz.' },
      { speaker: 'Марина', t: 'Тогд+а перенесём +эту т+ему на з+автра. {{Напомин+ание|ru-pro-napominanie}} я пришл+ю.', en: 'Then let’s move this topic to tomorrow. I’ll send a reminder.', de: 'Dann verschieben wir das Thema auf morgen. Ich schicke eine Erinnerung.' },
      { speaker: 'Костя', t: 'Зап+исываю: «Реш+или провест+и ещё одн+о совещ+ание».', en: 'I’m writing it down: “Decided to hold one more meeting.”', de: 'Ich schreibe auf: „Beschluss: noch eine Besprechung.“' }
    ],
    questions: [
      { q: 'О чём хот+ели поговор+ить колл+еги?', options: ['О том, кто раб+отает до пят+и.', 'О том, как пис+ать проток+ол.', 'О том, что встреч сл+ишком мн+ого.'], answer: 2, ref: 1 },
      { q: 'Почем+у разгов+ор ок+ончился так р+ано?', options: ['Мар+ина заб+ыла т+ему встр+ечи.', 'Проток+ол уж+е был гот+ов.', 'У К+ости ск+оро ещё од+ин звон+ок.'], answer: 2, ref: 3 },
      { q: 'Чем всё зак+ончилось?', options: ['Встреч ст+ало на одн+у б+ольше.', 'К+остя отказ+ался вест+и проток+ол.', 'Все совещ+ания отмен+или.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-infra', tab: 'it', topic: 'infra', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Кто в+ыключил с+ервер?', en: 'Who switched off the server?', de: 'Wer hat den Server ausgeschaltet?' },
    sentences: [
      { speaker: 'Инженер', t: '{{Монит+оринг|ru-w2-monitoring}} пок+азывает {{сбой|ru-pro-sboy}}: к+аждый в+ечер в семь {{с+ервер|ru-pro-server}} {{п+адает|ru-pro-upast}}.', en: 'Monitoring shows a failure: every evening at seven the server goes down.', de: 'Das Monitoring zeigt eine Störung: Jeden Abend um sieben fällt der Server aus.' },
      { speaker: 'Начальник', t: 'М+ожет, {{нагр+узка|ru-pro-nagruzka}} сл+ишком больш+ая?', en: 'Perhaps the load is too high?', de: 'Vielleicht ist die Last zu hoch?' },
      { speaker: 'Инженер', t: 'Нет, в семь {{тр+афик|ru-pro5-trafik}} почт+и нулев+ой.', en: 'No, at seven there is almost no traffic.', de: 'Nein, um sieben gibt es fast keinen Traffic.' },
      { speaker: 'Уборщица', t: 'Извин+ите, а +это не та роз+етка, куд+а я включ+аю пылес+ос?', en: 'Excuse me, isn’t that the socket where I plug in the vacuum cleaner?', de: 'Entschuldigung, ist das nicht die Steckdose, in die ich den Staubsauger stecke?' },
      { speaker: 'Начальник', t: 'Три нед+ели мы иск+али {{сбой|ru-pro-sboy}} в {{обновл+ениях|ru-pro-obnovlenie}}!', en: 'We’ve been looking for the fault in the updates for three weeks!', de: 'Drei Wochen lang haben wir den Fehler in den Updates gesucht!' },
      { speaker: 'Инженер', t: 'Зат+о теп+ерь мы зн+аем, что {{рез+ервная к+опия|ru-pro-rezervnaya-kopiya}} раб+отает.', en: 'At least now we know that the backup works.', de: 'Immerhin wissen wir jetzt, dass die Sicherungskopie funktioniert.' }
    ],
    questions: [
      { q: 'Когд+а отключ+ается с+ервер?', options: ['К+аждый в+ечер в одн+о вр+емя.', 'Когд+а на с+айте мн+ого люд+ей.', 'П+осле к+аждого обновл+ения.'], answer: 0, ref: 0 },
      { q: 'В чём насто+ящая прич+ина?', options: ['С+ервер отключ+ают от с+ети.', 'В обновл+ении был+а ош+ибка.', 'Тр+афик сл+ишком больш+ой.'], answer: 0, ref: 3 },
      { q: 'Что хор+ошего в+идит инжен+ер?', options: ['Пылес+ос м+ожно не покуп+ать.', 'К+опия д+анных раб+отает.', 'Нач+альник никог+о не руг+ает.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-design', tab: 'it', topic: 'design', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Сд+елайте логот+ип поб+ольше', en: 'Make the logo bigger', de: 'Machen Sie das Logo größer' },
    sentences: [
      { speaker: 'Заказчик', t: '{{Мак+ет|ru-pro4-maket}} отл+ичный. Т+олько логот+ип сд+елайте поб+ольше.', en: 'The mock-up is excellent. Just make the logo a bit bigger.', de: 'Der Entwurf ist ausgezeichnet. Machen Sie nur das Logo etwas größer.' },
      { speaker: 'Дизайнер', t: '+Если он б+удет ещё б+ольше, исч+езнет {{чит+аемость|ru-pro4-chitaemost}}.', en: 'If it gets any bigger, the text will be unreadable.', de: 'Wenn es noch größer wird, leidet die Lesbarkeit.' },
      { speaker: 'Заказчик', t: 'Тогд+а убер+ите текст.', en: 'Then remove the text.', de: 'Dann nehmen Sie den Text weg.' },
      { speaker: 'Дизайнер', t: 'Без т+екста ост+анутся логот+ип и {{+отступы|ru-pro4-otstup}}.', en: 'Without the text there will only be the logo and the margins.', de: 'Ohne Text bleiben nur das Logo und die Abstände.' },
      { speaker: 'Заказчик', t: 'А {{+отступы|ru-pro4-otstup}} нам зач+ем? Там же пуст+о.', en: 'And what do we need the margins for? There’s nothing there.', de: 'Und wozu brauchen wir die Abstände? Da ist doch nichts.' },
      { speaker: 'Дизайнер', t: 'Поздравл+яю: мы с в+ами спроект+ировали флаг.', en: 'Congratulations: you and I have just designed a flag.', de: 'Gratuliere: Wir haben gerade eine Flagge entworfen.' }
    ],
    questions: [
      { q: 'Что пр+осит измен+ить зак+азчик?', options: ['Назв+ание комп+ании.', 'Разм+ер логот+ипа.', 'Цвет ф+она.'], answer: 1, ref: 0 },
      { q: 'Чег+о бо+ится диз+айнер?', options: ['Зак+азчик не запл+атит.', 'Текст ст+анет тр+удно чит+ать.', 'Мак+ет не усп+еют напеч+атать.'], answer: 1, ref: 1 },
      { q: 'Почем+у в конц+е звуч+ит сл+ово «флаг»?', options: ['На мак+ете почт+и ничег+о не ост+алось.', 'Зак+азчик л+юбит +яркие цвет+а.', 'Комп+ания раб+отает на госуд+арство.'], answer: 0, ref: [3, 5] }
    ]
  },
  {
    id: 'ru-sd-it-ai-data', tab: 'it', topic: 'ai_data', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Т+очность сто проц+ентов', en: 'One hundred per cent accuracy', de: 'Hundert Prozent Genauigkeit' },
    sentences: [
      { speaker: 'Аналитик', t: 'Н+аша {{нейрос+еть|ru-pro4-neyroset}} отлич+ает кот+ов от соб+ак. {{Т+очность|ru-pro4-tochnost}} — сто проц+ентов!', en: 'Our neural network tells cats from dogs. Accuracy: one hundred per cent!', de: 'Unser neuronales Netz unterscheidet Katzen von Hunden. Genauigkeit: hundert Prozent!' },
      { speaker: 'Руководительница', t: 'Подозр+ительно. Как+ая у вас {{в+ыборка|ru-pro4-vyborka}}?', en: 'Suspicious. What sample did you use?', de: 'Verdächtig. Was für eine Stichprobe habt ihr?' },
      { speaker: 'Аналитик', t: 'Т+ысяча фотогр+афий.', en: 'A thousand photos.', de: 'Tausend Fotos.' },
      { speaker: 'Руководительница', t: 'И ск+олько там соб+ак?', en: 'And how many dogs are there?', de: 'Und wie viele Hunde sind dabei?' },
      { speaker: 'Аналитик', t: 'Ни одн+ой. Он+а всегд+а отвеч+ает «кот» и никогд+а не ошиб+ается.', en: 'None. It always answers “cat” and is never wrong.', de: 'Kein einziger. Es antwortet immer „Katze“ und irrt sich nie.' },
      { speaker: 'Руководительница', t: 'Так м+ожно и без нейрос+ети. Доб+авь соб+ак и {{обуч+и|ru-pro4-obuchat}} её з+аново.', en: 'You can do that without a neural network. Add some dogs and train it again.', de: 'Das geht auch ohne neuronales Netz. Nimm Hunde dazu und trainiere es neu.' }
    ],
    questions: [
      { q: 'Почем+у руковод+ительница сомнев+ается?', options: ['Фотогр+афий сл+ишком мн+ого.', 'Он+а не л+юбит кот+ов.', 'Результ+ат сл+ишком хор+оший.'], answer: 2, ref: [0, 1] },
      { q: 'Что не так с фотогр+афиями?', options: ['Их сд+елала сам+а нейрос+еть.', 'На них т+олько кот+ы.', 'Он+и плох+ого к+ачества.'], answer: 1, ref: 4 },
      { q: 'Что н+ужно сд+елать?', options: ['Доб+авить д+анные и обуч+ить з+аново.', 'Взять друг+ую нейрос+еть.', 'Удал+ить полов+ину фотогр+афий.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-product', tab: 'it', topic: 'product', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Прилож+ение для сна', en: 'A sleep app', de: 'Eine App zum Schlafen' },
    sentences: [
      { speaker: 'Продакт', t: 'У нас стр+анный {{отт+ок|ru-pro4-ottok}}: л+юди откр+ыли прилож+ение од+ин раз и исч+езли.', en: 'We have a strange churn: people opened the app once and disappeared.', de: 'Wir haben eine merkwürdige Abwanderung: Die Leute haben die App einmal geöffnet und sind verschwunden.' },
      { speaker: 'Исследовательница', t: 'Как+ую {{потр+ебность|ru-pro4-potrebnost}} он+о закрыв+ает?', en: 'What need does it meet?', de: 'Welches Bedürfnis deckt sie ab?' },
      { speaker: 'Продакт', t: 'Помог+ает засн+уть.', en: 'It helps you fall asleep.', de: 'Sie hilft beim Einschlafen.' },
      { speaker: 'Исследовательница', t: 'Тогд+а мо+я {{гип+отеза|ru-pro5-gipoteza}} прост+ая: он+и засн+ули.', en: 'Then my hypothesis is simple: they fell asleep.', de: 'Dann ist meine Hypothese einfach: Sie sind eingeschlafen.' },
      { speaker: 'Продакт', t: 'А как же {{вовлечённость|ru-pro5-vovlechennost}}? Инв+естор ждёт, что л+юди б+удут сид+еть в прилож+ении по два час+а.', en: 'What about engagement? The investor expects people to spend two hours at a time in the app.', de: 'Und das Engagement? Der Investor erwartet, dass die Leute zwei Stunden am Stück in der App verbringen.' },
      { speaker: 'Исследовательница', t: 'Доб+авьте н+овости. Тогд+а никт+о не уснёт.', en: 'Add news. Then nobody will fall asleep.', de: 'Bauen Sie Nachrichten ein. Dann schläft keiner mehr ein.' }
    ],
    questions: [
      { q: 'Для чег+о н+ужно прилож+ение?', options: ['Чт+обы чит+ать н+овости.', 'Чт+обы р+аньше встав+ать.', 'Чт+обы быстр+ее усн+уть.'], answer: 2, ref: 2 },
      { q: 'Как исслед+овательница объясн+яет отт+ок?', options: ['Прилож+ение отл+ично раб+отает.', 'Прилож+ение сл+ишком дорог+ое.', 'Л+юди не п+оняли, как им п+ользоваться.'], answer: 0, ref: 3 },
      { q: 'Чем+у меш+ает жел+ание инв+естора?', options: ['Раб+оте с новост+ями.', 'Гл+авной ц+ели прилож+ения.', 'Б+ыстрому з+апуску рекл+амы.'], answer: 1, ref: [4, 5] }
    ]
  },
  {
    id: 'ru-sd-it-clients', tab: 'it', topic: 'clients', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'М+аленькая пр+авка', en: 'A small change', de: 'Eine kleine Änderung' },
    sentences: [
      { speaker: 'Клиент', t: 'У мен+я одн+а м+аленькая {{пр+авка|ru-pro4-pravka}}. Пять мин+ут раб+оты.', en: 'I have one small change. Five minutes’ work.', de: 'Ich habe eine kleine Änderung. Fünf Minuten Arbeit.' },
      { speaker: 'Подрядчица', t: 'Сл+ушаю.', en: 'I’m listening.', de: 'Ich höre.' },
      { speaker: 'Клиент', t: 'Пусть интерн+ет-магаз+ин ст+анет ещё и соци+альной с+етью.', en: 'Let the online shop be a social network as well.', de: 'Der Onlineshop soll auch noch ein soziales Netzwerk werden.' },
      { speaker: 'Подрядчица', t: '+Этого нет в {{техн+ическом зад+ании|ru-pro5-tz}}. Я подгот+овлю н+овую {{см+ету|ru-pro4-smeta}}.', en: 'That isn’t in the specification. I’ll prepare a new estimate.', de: 'Das steht nicht im Pflichtenheft. Ich mache einen neuen Kostenvoranschlag.' },
      { speaker: 'Клиент', t: 'За пять мин+ут раб+оты?', en: 'For five minutes’ work?', de: 'Für fünf Minuten Arbeit?' },
      { speaker: 'Подрядчица', t: 'За пять мин+ут я напиш+у см+ету. Остальн+ое займёт год, и нужн+а {{предопл+ата|ru-pro4-predoplata}}.', en: 'In five minutes I’ll write the estimate. The rest will take a year, and I need an advance payment.', de: 'In fünf Minuten schreibe ich den Kostenvoranschlag. Der Rest dauert ein Jahr, und ich brauche eine Anzahlung.' }
    ],
    questions: [
      { q: 'Что кли+ент назыв+ает м+аленькой пр+авкой?', options: ['Созд+ание ц+елой соци+альной с+ети.', 'Н+овый цвет кн+опки.', 'Исправл+ение ош+ибки в т+ексте.'], answer: 0, ref: [0, 2] },
      { q: 'Почем+у нужн+а н+овая см+ета?', options: ['Подр+ядчица подним+ает ц+ены к+аждый год.', 'Ст+арая см+ета потер+ялась.', 'О так+ой раб+оте не догов+аривались.'], answer: 2, ref: 3 },
      { q: 'На что уйдёт пять мин+ут?', options: ['На всю раб+оту.', 'На расчёт ст+оимости.', 'На звон+ок дир+ектору.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-presentations', tab: 'it', topic: 'presentations', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Репет+иция п+еред кот+ом', en: 'Rehearsal in front of the cat', de: 'Generalprobe vor der Katze' },
    sentences: [
      { speaker: 'Рома', t: 'З+автра моё {{выступл+ение|ru-pro4-vystuplenie}}, и у мен+я стр+ашное {{волн+ение|ru-pro4-volnenie}}.', en: 'My talk is tomorrow, and I’m terribly nervous.', de: 'Morgen halte ich meinen Vortrag und bin furchtbar aufgeregt.' },
      { speaker: 'Лиза', t: '{{Репет+иция|ru-pro5-repetitsiya}} был+а?', en: 'Have you rehearsed?', de: 'Hast du geprobt?' },
      { speaker: 'Рома', t: 'Да, п+еред кот+ом. На втор+ом {{сл+айде|ru-pro4-slayd}} он ушёл.', en: 'Yes, in front of the cat. He left at the second slide.', de: 'Ja, vor der Katze. Bei der zweiten Folie ist sie gegangen.' },
      { speaker: 'Лиза', t: 'А ск+олько у теб+я сл+айдов?', en: 'How many slides do you have?', de: 'Wie viele Folien hast du denn?' },
      { speaker: 'Рома', t: 'В+осемьдесят.', en: 'Eighty.', de: 'Achtzig.' },
      { speaker: 'Лиза', t: 'Ост+авь д+есять. Кот дал теб+е отл+ичную обр+атную связь.', en: 'Keep ten. The cat gave you excellent feedback.', de: 'Behalte zehn. Die Katze hat dir ein hervorragendes Feedback gegeben.' }
    ],
    questions: [
      { q: 'Что з+автра д+елает Р+ома?', options: ['Выступ+ает п+еред п+убликой.', 'Сдаёт экз+амен.', 'Идёт с кот+ом к врач+у.'], answer: 0, ref: 0 },
      { q: 'Когд+а ушёл кот?', options: ['В с+амом конц+е.', 'Почт+и ср+азу.', 'Кот всё досл+ушал.'], answer: 1, ref: 2 },
      { q: 'Что сов+етует Л+иза?', options: ['Доб+авить б+ольше карт+инок.', 'Повтор+ить выступл+ение п+еред кот+ом.', 'Сд+елать презент+ацию кор+оче.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-bureau-offices', tab: 'it', topic: 'bureau_offices', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Спр+авка о спр+авке', en: 'A certificate about a certificate', de: 'Eine Bescheinigung über die Bescheinigung' },
    sentences: [
      { speaker: 'Заявитель', t: 'Я за {{разреш+ением на раб+оту|ru-x27-pro-razreshenie-rabota}}. {{Предвар+ительная з+апись|ru-w2-pro-zapis-na-priem}} на д+есять.', en: 'I’ve come for my work permit. I have an appointment at ten.', de: 'Ich komme wegen der Arbeitserlaubnis. Ich habe einen Termin um zehn.' },
      { speaker: 'Сотрудница', t: 'Нужн+а {{регистр+ация по м+есту ж+ительства|ru-x27-pro-registratsiya-adresa}}.', en: 'You need to be registered at your address.', de: 'Sie brauchen eine Anmeldung am Wohnsitz.' },
      { speaker: 'Заявитель', t: 'Её не да+ют без разреш+ения на раб+оту.', en: 'They won’t give me that without a work permit.', de: 'Die bekomme ich nicht ohne Arbeitserlaubnis.' },
      { speaker: 'Сотрудница', t: 'Тогд+а н+ужен {{письм+енный отк+аз|ru-w2-pro-reshenie-otkaz}} от них.', en: 'Then you need a written refusal from them.', de: 'Dann brauchen Sie von dort eine schriftliche Ablehnung.' },
      { speaker: 'Заявитель', t: 'Вот он. И отк+аз дать отк+аз — т+оже вот.', en: 'Here it is. And here is their refusal to issue a refusal, too.', de: 'Hier ist sie. Und die Ablehnung, eine Ablehnung auszustellen, habe ich auch dabei.' },
      { speaker: 'Сотрудница', t: 'П+ервый челов+ек, кот+орый подгот+овился! {{Госп+ошлину|ru-w2-pro-poshlina}} опл+атите в окн+е три.', en: 'The first person who came prepared! Pay the state fee at window three.', de: 'Der Erste, der vorbereitet kommt! Die Gebühr zahlen Sie an Schalter drei.' }
    ],
    questions: [
      { q: 'Зач+ем мужч+ина пришёл?', options: ['Оплат+ить счёт за кварт+иру.', 'Получ+ить разреш+ение на раб+оту.', 'Под+ать ж+алобу на сотр+удницу.'], answer: 1, ref: 0 },
      { q: 'В чём сл+ожность?', options: ['Од+ин докум+ент не да+ют без друг+ого.', 'Сотр+удница не говор+ит по-р+усски.', 'Мужч+ина опозд+ал на приём.'], answer: 0, ref: [1, 2] },
      { q: 'Почем+у сотр+удница дов+ольна?', options: ['Раб+очий день ок+ончен.', 'Заяв+итель уж+е заплат+ил п+ошлину.', 'У заяв+ителя есть все бум+аги.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-bureau-tax', tab: 'it', topic: 'bureau_tax', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Нал+оговый в+ычет на кот+а', en: 'A tax deduction for the cat', de: 'Die Katze von der Steuer absetzen' },
    sentences: [
      { speaker: 'Клиентка', t: 'Я заполн+яю {{нал+оговую деклар+ацию|ru-content26-tax-deklaraciya}}. М+ожно ли получ+ить {{нал+оговый в+ычет|ru-content26-tax-vychet}} на кот+а?', en: 'I’m filling in my tax return. Can I get a tax deduction for my cat?', de: 'Ich mache gerade meine Steuererklärung. Kann ich die Katze absetzen?' },
      { speaker: 'Консультант', t: 'К сожал+ению, нет. В+ычет да+ют на дет+ей.', en: 'Unfortunately not. The deduction is for children.', de: 'Leider nicht. Den Freibetrag gibt es für Kinder.' },
      { speaker: 'Клиентка', t: 'Он живёт со мной д+есять лет и ни р+азу не раб+отал.', en: 'He has lived with me for ten years and has never worked.', de: 'Sie lebt seit zehn Jahren bei mir und hat noch nie gearbeitet.' },
      { speaker: 'Консультант', t: 'То же м+ожно сказ+ать и о моём с+ыне, но у с+ына есть {{ИНН|ru-x27-pro-inn}}.', en: 'The same goes for my son, but he has a tax number.', de: 'Das gilt auch für meinen Sohn, aber er hat eine Steuernummer.' },
      { speaker: 'Клиентка', t: 'А +если я опл+ачивала кот+у леч+ение? {{Квит+анция об опл+ате|ru-pbal-tax2}} есть.', en: 'And what if I paid for the cat’s medical treatment? I have the receipt.', de: 'Und wenn ich eine Behandlung für sie bezahlt habe? Die Quittung habe ich.' },
      { speaker: 'Консультант', t: 'Паци+ент — «Б+арсик, чет+ыре л+апы». {{Нал+оговая инсп+екция|ru-x27-pro-nalogovaya-inspektsiya}} зам+етит.', en: 'The patient is “Barsik, four paws”. The tax office will notice.', de: 'Patient: „Barsik, vier Pfoten“. Das Finanzamt wird das merken.' }
    ],
    questions: [
      { q: 'На ког+о да+ют в+ычет?', options: ['На всех, кто не раб+отает.', 'На дет+ей.', 'На дом+ашних жив+отных.'], answer: 1, ref: 1 },
      { q: 'Чем сын консульт+анта отлич+ается от кот+а?', options: ['Он давн+о раб+отает.', 'Он живёт отд+ельно.', 'У нег+о есть нал+оговый н+омер.'], answer: 2, ref: 3 },
      { q: 'Почем+у квит+анция не пом+ожет?', options: ['Он+а сл+ишком ст+арая.', 'На ней нет д+аты.', 'Из неё в+идно, что паци+ент — кот.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-bureau-docs', tab: 'it', topic: 'bureau_docs', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Дублик+ат дублик+ата', en: 'A duplicate of the duplicate', de: 'Das Duplikat vom Duplikat' },
    sentences: [
      { speaker: 'Посетитель', t: 'Мне н+ужен {{дублик+ат докум+ента|ru-w2-pro-zaverennaya-kopiya}}: {{свид+етельства о бр+аке|ru-x27-pro-svidetelstvo-brake}}.', en: 'I need a duplicate of a document: my marriage certificate.', de: 'Ich brauche ein Duplikat der Heiratsurkunde.' },
      { speaker: 'Архивариус', t: 'В пр+ошлом год+у вы уж+е бр+али дублик+ат.', en: 'You already took a duplicate last year.', de: 'Letztes Jahr haben Sie schon ein Duplikat geholt.' },
      { speaker: 'Посетитель', t: 'Жен+а спр+ятала ег+о в надёжное м+есто.', en: 'My wife put it in a safe place.', de: 'Meine Frau hat es an einem sicheren Ort versteckt.' },
      { speaker: 'Архивариус', t: 'А оригин+ал?', en: 'And the original?', de: 'Und das Original?' },
      { speaker: 'Посетитель', t: 'Я спр+ятал ег+о ещё надёжнее.', en: 'I put that in an even safer place.', de: 'Das habe ich noch sicherer versteckt.' },
      { speaker: 'Архивариус', t: 'Держ+ите {{бланк|ru-x27-pro-blank}}. И запиш+ите, под как+им {{регистраци+онным н+омером|ru-content26-docs-nomer}} он+о леж+ит у нас: у нас ничег+о не пр+ячут.', en: 'Here’s the form. And write down the registration number we keep it under: we don’t hide anything here.', de: 'Hier ist das Formular. Und notieren Sie sich die Registernummer, unter der sie bei uns liegt: Bei uns wird nichts versteckt.' }
    ],
    questions: [
      { q: 'Как+ой докум+ент н+ужен посет+ителю?', options: ['Дов+еренность от жен+ы.', 'П+аспорт.', 'Свид+етельство о бр+аке.'], answer: 2, ref: 0 },
      { q: 'Куд+а исч+ез п+ервый дублик+ат?', options: ['Ег+о заб+ыли в арх+иве.', 'Ег+о укр+али.', 'Он где-то д+ома, но ег+о не найт+и.'], answer: 2, ref: 2 },
      { q: 'Что сов+етует архив+ариус?', options: ['Запис+ать н+омер докум+ента.', 'Спрос+ить жен+у ещё раз.', 'Хран+ить бум+аги в б+анке.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-legal-contracts', tab: 'it', topic: 'legal_contracts', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Пункт девятн+адцать', en: 'Clause nineteen', de: 'Punkt neunzehn' },
    sentences: [
      { speaker: 'Юрист', t: 'В {{п+ункте догов+ора|ru-w2-pro-punkt-dogovora}} н+омер девятн+адцать есть {{неуст+ойка|ru-content26-contract-neustoyka}}: проц+ент за к+аждый день.', en: 'Clause nineteen of the contract contains a penalty: one per cent for every day.', de: 'In Punkt neunzehn des Vertrags steht eine Vertragsstrafe: ein Prozent für jeden Tag.' },
      { speaker: 'Клиент', t: 'За к+аждый день {{наруш+ения догов+ора|ru-content26-contract-narushenie}}?', en: 'For every day of a breach of contract?', de: 'Für jeden Tag der Vertragsverletzung?' },
      { speaker: 'Юрист', t: 'Нет, пр+осто за к+аждый день.', en: 'No, simply for every day.', de: 'Nein, einfach für jeden Tag.' },
      { speaker: 'Клиент', t: 'То есть я д+олжен плат+ить, д+аже +если всё хорош+о?', en: 'So I have to pay even if everything is fine?', de: 'Ich muss also zahlen, selbst wenn alles in Ordnung ist?' },
      { speaker: 'Юрист', t: '+Именно. Я бы попрос+ил {{дополн+ительное соглаш+ение|ru-w2-pro-dopolnitelnoe-soglashenie}}.', en: 'Exactly. I would ask for a supplementary agreement.', de: 'Genau. Ich würde eine Zusatzvereinbarung verlangen.' },
      { speaker: 'Клиент', t: 'А я ещё д+умал, почем+у он+и подар+или мне так+ую крас+ивую р+учку.', en: 'And I was wondering why they gave me such a nice pen.', de: 'Und ich habe mich schon gewundert, warum sie mir so einen schönen Stift geschenkt haben.' }
    ],
    questions: [
      { q: 'Что стр+анного в п+ункте девятн+адцать?', options: ['Плат+ить н+адо д+аже без наруш+ений.', 'Он нап+исан на друг+ом язык+е.', 'В нём нет с+уммы.'], answer: 0, ref: [2, 3] },
      { q: 'Что сов+етует юр+ист?', options: ['Измен+ить усл+овия п+исьменно.', 'Ср+азу заплат+ить.', 'Подпис+ать, не чит+ая.'], answer: 0, ref: 4 },
      { q: 'Что кли+ент теп+ерь поним+ает о р+учке?', options: ['Р+учку н+адо верн+уть.', 'Ег+о хот+ели уговор+ить подпис+ать.', 'Р+учка ст+оит дор+оже догов+ора.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-legal-ip', tab: 'it', topic: 'legal_ip', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Чья +это п+есня?', en: 'Whose song is it?', de: 'Wessen Lied ist das?' },
    sentences: [
      { speaker: 'Музыкант', t: 'Мо+ю мел+одию укр+али! Хоч+у защит+ить своё {{+авторское пр+аво|ru-content26-ip-copyright}}.', en: 'My tune has been stolen! I want to protect my copyright.', de: 'Meine Melodie wurde gestohlen! Ich möchte mein Urheberrecht schützen.' },
      { speaker: 'Юристка', t: 'Нап+ойте, пож+алуйста.', en: 'Please hum it.', de: 'Summen Sie sie bitte vor.' },
      { speaker: 'Музыкант', t: 'Та-та-та-там, та-та-та-там.', en: 'Da-da-da-dum, da-da-da-dum.', de: 'Ta-ta-ta-taa, ta-ta-ta-taa.' },
      { speaker: 'Юристка', t: '+Это Бетх+овен. П+ятая симф+ония.', en: 'That’s Beethoven. The Fifth Symphony.', de: 'Das ist Beethoven. Die Fünfte.' },
      { speaker: 'Музыкант', t: 'Но у мен+я он+а быстр+ее!', en: 'But mine is faster!', de: 'Aber bei mir ist sie schneller!' },
      { speaker: 'Юристка', t: '+Это {{общ+ественное досто+яние|ru-content26-ip-domain}}: игр+ать м+ожно всем. А вот назв+ать её сво+ей — уж+е {{плаги+ат|ru-content26-ip-plagiarism}}.', en: 'It’s in the public domain: anyone may play it. But calling it your own is plagiarism.', de: 'Das ist gemeinfrei: Jeder darf es spielen. Es aber als eigenes Werk auszugeben, ist schon ein Plagiat.' }
    ],
    questions: [
      { q: 'На что ж+алуется музык+ант?', options: ['На плох+ой инструм+ент.', 'На кр+ажу мел+одии.', 'На н+изкий гонор+ар.'], answer: 1, ref: 0 },
      { q: 'Что выясн+яется?', options: ['П+есню никт+о не сл+ышал.', 'Мел+одию сочин+ил Бетх+овен.', 'Мел+одию сочин+ила юр+истка.'], answer: 1, ref: 3 },
      { q: 'Что разрешен+о д+елать с +этой м+узыкой?', options: ['Её м+ожет игр+ать к+аждый.', 'Её м+ожно назв+ать сво+ей.', 'Её нельз+я исполн+ять быстр+ее.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-legal-criminal', tab: 'it', topic: 'legal_criminal', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: '+Алиби с п+иццей', en: 'An alibi with pizza', de: 'Ein Alibi mit Pizza' },
    sentences: [
      { speaker: 'Следователь', t: 'Где вы б+ыли в п+ятницу в д+евять в+ечера?', en: 'Where were you at nine on Friday evening?', de: 'Wo waren Sie am Freitag um neun Uhr abends?' },
      { speaker: 'Подозреваемый', t: 'У мен+я {{+алиби|ru-x27-pro-alibi}}. Я ел п+иццу д+ома.', en: 'I have an alibi. I was eating pizza at home.', de: 'Ich habe ein Alibi. Ich habe zu Hause Pizza gegessen.' },
      { speaker: 'Следователь', t: 'Есть {{свид+етели|ru-x27-pro-svidetel}}?', en: 'Are there any witnesses?', de: 'Gibt es Zeugen?' },
      { speaker: 'Подозреваемый', t: 'Курь+ер. Он м+ожет дать {{свид+етельские показ+ания|ru-content26-crime-testimony}}.', en: 'The courier. He can testify.', de: 'Der Bote. Er kann aussagen.' },
      { speaker: 'Следователь', t: 'Курь+ера мы уж+е допрос+или. Он говор+ит, что ждал у дв+ери полчас+а, но никт+о не откр+ыл.', en: 'We’ve already questioned the courier. He says he waited at the door for half an hour but nobody opened.', de: 'Den Boten haben wir schon befragt. Er sagt, er habe eine halbe Stunde vor der Tür gewartet, aber niemand habe geöffnet.' },
      { speaker: 'Подозреваемый', t: 'Тогд+а я хоч+у позвон+ить {{адвок+ату|ru-w2-pro-zashchitnik}}.', en: 'Then I’d like to call my lawyer.', de: 'Dann möchte ich meinen Anwalt anrufen.' }
    ],
    questions: [
      { q: 'Что подозрев+аемый говор+ит о п+ятнице?', options: ['Что он ничег+о не п+омнит.', 'Что он развоз+ил п+иццу.', 'Что он был д+ома.'], answer: 2, ref: 1 },
      { q: 'Что рассказ+ал курь+ер?', options: ['Он п+ередал п+иццу л+ично.', 'Дверь ем+у не откр+ыли.', 'Он заб+ыл о зак+азе.'], answer: 1, ref: 4 },
      { q: 'Почем+у подозрев+аемый х+очет позвон+ить адвок+ату?', options: ['Ег+о в+ерсия не подтверд+илась.', 'Сл+едователь +этого тр+ебует.', 'Он х+очет пом+очь курь+еру.'], answer: 0, ref: [4, 5] }
    ]
  },
  {
    id: 'ru-sd-it-legal-labour', tab: 'it', topic: 'legal_labour', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Больн+ичный лист с в+идом на м+оре', en: 'Sick leave with a sea view', de: 'Krankgeschrieben mit Meerblick' },
    sentences: [
      { speaker: 'Кадровичка', t: 'Вы б+ыли на больн+ичном с п+ервого по дес+ятое. {{Больн+ичный лист|ru-pbal-lab1}} пр+иняли, всё в пор+ядке.', en: 'You were on sick leave from the first to the tenth. We’ve received the certificate, everything is fine.', de: 'Sie waren vom Ersten bis zum Zehnten krankgeschrieben. Die Bescheinigung liegt vor, alles in Ordnung.' },
      { speaker: 'Сотрудник', t: 'Спас+ибо. Мне уж+е л+учше.', en: 'Thank you. I’m feeling better.', de: 'Danke. Es geht mir schon besser.' },
      { speaker: 'Кадровичка', t: 'Т+олько вот в четв+ерг вы в+ыложили ф+ото: вы и дельф+ин.', en: 'It’s just that on Thursday you posted a photo: you and a dolphin.', de: 'Nur haben Sie am Donnerstag ein Foto gepostet: Sie und ein Delfin.' },
      { speaker: 'Сотрудник', t: '+Это ст+арая фотогр+афия.', en: 'It’s an old photo.', de: 'Das ist ein altes Foto.' },
      { speaker: 'Кадровичка', t: 'На вас футб+олка с корпорат+ива. Он был две нед+ели наз+ад.', en: 'You’re wearing the T-shirt from the staff party. That was two weeks ago.', de: 'Sie tragen das T-Shirt vom Firmenfest. Das war vor zwei Wochen.' },
      { speaker: 'Сотрудник', t: 'А м+ожно з+адним числ+ом оф+ормить +отпуск и {{отпускн+ые|ru-pbal-lab4}}?', en: 'Could I arrange leave and holiday pay retroactively?', de: 'Kann ich rückwirkend Urlaub und Urlaubsgeld beantragen?' }
    ],
    questions: [
      { q: 'Где сотр+удник был в четв+ерг?', options: ['У врач+а в больн+ице.', 'На корпорат+иве.', 'Скор+ее всег+о, на м+оре.'], answer: 2, ref: [2, 4] },
      { q: 'Как кадров+ичка понял+а, что ф+ото н+овое?', options: ['По футб+олке.', 'По д+ате в больн+ичном.', 'По пог+оде.'], answer: 0, ref: 4 },
      { q: 'О чём пр+осит сотр+удник в конц+е?', options: ['Дать ем+у ещё нед+елю больн+ичного.', 'Счит+ать +эти дни +отпуском.', 'Удал+ить фотогр+афию.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-legal-corporate', tab: 'it', topic: 'legal_corporate', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Сов+ет директор+ов из одног+о челов+ека', en: 'A one-person board of directors', de: 'Ein Verwaltungsrat aus einer Person' },
    sentences: [
      { speaker: 'Нотариус', t: 'Кто у вас вх+одит в {{сов+ет директор+ов|ru-pbal-lco2}}?', en: 'Who sits on your board of directors?', de: 'Wer sitzt bei Ihnen im Verwaltungsrat?' },
      { speaker: 'Предпринимательница', t: 'Я.', en: 'I do.', de: 'Ich.' },
      { speaker: 'Нотариус', t: 'А {{пр+аво п+одписи|ru-pbal-lco6}} у ког+о?', en: 'And who is authorised to sign?', de: 'Und wer ist zeichnungsberechtigt?' },
      { speaker: 'Предпринимательница', t: 'Т+оже у мен+я. Но +если я в +отпуске, никт+о ничег+о не подп+исывает.', en: 'Me again. But if I’m on holiday, nobody signs anything.', de: 'Auch ich. Aber wenn ich im Urlaub bin, unterschreibt niemand etwas.' },
      { speaker: 'Нотариус', t: 'Тогд+а н+ужен {{проток+ол собр+ания|ru-pbal-lco1}}. Вы за?', en: 'Then we need minutes of the meeting. Are you in favour?', de: 'Dann brauchen wir ein Sitzungsprotokoll. Sind Sie dafür?' },
      { speaker: 'Предпринимательница', t: 'Од+ин г+олос за, од+ин воздерж+ался. Мне н+адо под+умать.', en: 'One vote in favour, one abstention. I need to think about it.', de: 'Eine Stimme dafür, eine Enthaltung. Ich muss noch nachdenken.' }
    ],
    questions: [
      { q: 'Ск+олько люд+ей в сов+ете директор+ов?', options: ['Од+ин.', 'Три.', 'Два.'], answer: 0, ref: 1 },
      { q: 'Что происх+одит, когд+а хоз+яйка ф+ирмы отдых+ает?', options: ['Подп+исывает нот+ариус.', 'Подп+исывает замест+итель.', 'Докум+енты ждут её возвращ+ения.'], answer: 2, ref: 3 },
      { q: 'Почем+у голосов+ание смешн+ое?', options: ['Нот+ариус т+оже голосов+ал.', 'Од+ин челов+ек голос+ует за дво+их.', 'Все б+ыли пр+отив.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-svc-gastro', tab: 'it', topic: 'svc_gastro', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Бл+юдо дня', en: 'Dish of the day', de: 'Tagesgericht' },
    sentences: [
      { speaker: 'Гостья', t: 'Как+ое сег+одня {{бл+юдо дня|ru-content26-gastro-dish}}?', en: 'What’s the dish of the day?', de: 'Was ist heute das Tagesgericht?' },
      { speaker: 'Официант', t: 'Сал+ат с ор+ехами.', en: 'A salad with nuts.', de: 'Salat mit Nüssen.' },
      { speaker: 'Гостья', t: 'У мен+я {{аллерг+ия|ru-w3-allergiya}} на ор+ехи.', en: 'I’m allergic to nuts.', de: 'Ich habe eine Nussallergie.' },
      { speaker: 'Официант', t: 'Тогд+а сал+ат без ор+ехов.', en: 'Then the salad without the nuts.', de: 'Dann Salat ohne Nüsse.' },
      { speaker: 'Гостья', t: 'А что ост+анется в сал+ате?', en: 'And what will be left in the salad?', de: 'Und was bleibt dann im Salat?' },
      { speaker: 'Официант', t: 'Тар+елка. Зат+о {{чаев+ые|ru-w2-pro-chayovye}} за неё мы не берём.', en: 'The plate. But we don’t take a tip for it.', de: 'Der Teller. Dafür nehmen wir aber auch kein Trinkgeld.' }
    ],
    questions: [
      { q: 'Почем+у г+остья не м+ожет заказ+ать сал+ат?', options: ['Ей нельз+я ор+ехи.', 'Он+а не л+юбит +овощи.', 'Сал+ат уж+е зак+ончился.'], answer: 0, ref: 2 },
      { q: 'Из чег+о состо+ит сал+ат?', options: ['Из р+ыбы и р+иса.', 'Почт+и т+олько из ор+ехов.', 'Из овощ+ей и с+ыра.'], answer: 1, ref: [4, 5] },
      { q: 'Что офици+ант говор+ит о чаев+ых?', options: ['Он+и уж+е в счёте.', 'Их м+ожно дать т+олько к+артой.', 'За пуст+ую тар+елку их не н+адо.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-svc-retail', tab: 'it', topic: 'svc_retail', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Обм+ен тов+ара', en: 'An exchange', de: 'Ein Umtausch' },
    sentences: [
      { speaker: 'Покупатель', t: 'Хоч+у помен+ять св+итер. Вот {{к+ассовый чек|ru-pbal-ret1}}.', en: 'I’d like to exchange this jumper. Here’s the receipt.', de: 'Ich möchte diesen Pullover umtauschen. Hier ist der Kassenbon.' },
      { speaker: 'Продавщица', t: 'Что с ним не так?', en: 'What’s wrong with it?', de: 'Was stimmt damit nicht?' },
      { speaker: 'Покупатель', t: 'Он стал м+аленьким.', en: 'It’s become too small.', de: 'Er ist zu klein geworden.' },
      { speaker: 'Продавщица', t: 'Вы ег+о стир+али?', en: 'Have you washed it?', de: 'Haben Sie ihn gewaschen?' },
      { speaker: 'Покупатель', t: 'Нет. Я пр+осто был у б+абушки на пр+аздниках.', en: 'No. I’ve just been at my grandmother’s for the holidays.', de: 'Nein. Ich war nur über die Feiertage bei meiner Oma.' },
      { speaker: 'Продавщица', t: 'Пон+ятно. {{Прим+ерочная|ru-pbal-ret3}} спр+ава, возьм+ите на два разм+ера б+ольше.', en: 'I see. The changing room is on the right, take two sizes bigger.', de: 'Verstehe. Die Umkleide ist rechts, nehmen Sie ihn zwei Nummern größer.' }
    ],
    questions: [
      { q: 'Почем+у покуп+атель х+очет помен+ять св+итер?', options: ['Ем+у не нр+авится цвет.', 'Св+итер ем+у мал.', 'Св+итер порв+ался.'], answer: 1, ref: 2 },
      { q: 'Почем+у св+итер б+ольше не подх+одит?', options: ['Покуп+атель попр+авился в гост+ях.', 'Св+итер сел п+осле ст+ирки.', 'В магаз+ине переп+утали разм+ер.'], answer: 0, ref: [3, 4] },
      { q: 'Что предлаг+ает продавщ+ица?', options: ['Похуд+еть до весн+ы.', 'Верн+уть д+еньги.', 'Прим+ерить разм+ер поб+ольше.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-fin-accounting', tab: 'it', topic: 'fin_accounting', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: '+Очень в+ажный кли+ент', en: 'A very important client', de: 'Ein sehr wichtiger Kunde' },
    sentences: [
      { speaker: 'Бухгалтер', t: '{{Дебит+орская зад+олженность|ru-content26-account-receivable}} растёт. Од+ин кли+ент не пл+атит уж+е полг+ода.', en: 'Our receivables are growing. One client hasn’t paid for six months.', de: 'Unsere Außenstände wachsen. Ein Kunde zahlt schon seit einem halben Jahr nicht.' },
      { speaker: 'Директор', t: 'Отпр+авьте ем+у {{напомин+ание об опл+ате|ru-telc26-zahlungserinnerung}}.', en: 'Send him a payment reminder.', de: 'Schicken Sie ihm eine Zahlungserinnerung.' },
      { speaker: 'Бухгалтер', t: 'Отпр+авила пять. Он ни на одн+о не отв+етил.', en: 'I’ve sent five. He hasn’t answered a single one.', de: 'Ich habe fünf geschickt. Er hat auf keine geantwortet.' },
      { speaker: 'Директор', t: 'Возмут+ительно! Кто +это?', en: 'Outrageous! Who is it?', de: 'Unerhört! Wer ist das?' },
      { speaker: 'Бухгалтер', t: 'Вы. За рем+онт в+ашей д+ачи.', en: 'You. For the repairs to your holiday cottage.', de: 'Sie. Für die Renovierung Ihrer Datscha.' },
      { speaker: 'Директор', t: 'Гм. Тогд+а не б+удем спеш+ить. Так+их кли+ентов н+адо бер+ечь.', en: 'Hm. Then let’s not rush. Clients like that must be looked after.', de: 'Hm. Dann wollen wir nichts überstürzen. Solche Kunden muss man pflegen.' }
    ],
    questions: [
      { q: 'В чём пробл+ема?', options: ['У ф+ирмы нет кли+ентов.', 'Кли+ент д+олго не пл+атит.', 'Бухг+алтер потер+яла счёт.'], answer: 1, ref: 0 },
      { q: 'Кто не пл+атит?', options: ['Брат дир+ектора.', 'Стро+ительная ф+ирма.', 'Сам дир+ектор.'], answer: 2, ref: 4 },
      { q: 'Как мен+яется мн+ение дир+ектора?', options: ['Он ср+азу достаёт д+еньги.', 'Он увольн+яет бухг+алтера.', 'Он б+ольше не х+очет тороп+ить кли+ента.'], answer: 2, ref: [3, 5] }
    ]
  },
  {
    id: 'ru-sd-it-fin-marketing', tab: 'it', topic: 'fin_marketing', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Рекл+ама для всех', en: 'Advertising for everyone', de: 'Werbung für alle' },
    sentences: [
      { speaker: 'Маркетолог', t: 'Кто н+аша {{целев+ая аудит+ория|ru-pbal-mkt1}}?', en: 'Who is our target audience?', de: 'Wer ist unsere Zielgruppe?' },
      { speaker: 'Владелец', t: 'Все.', en: 'Everyone.', de: 'Alle.' },
      { speaker: 'Маркетолог', t: 'Все — +это никт+о. Кто действ+ительно покуп+ает в+аши з+имние ш+ины?', en: 'Everyone means no one. Who really buys your winter tyres?', de: 'Alle heißt niemand. Wer kauft Ihre Winterreifen denn wirklich?' },
      { speaker: 'Владелец', t: 'Вод+ители. Но я хоч+у охват+ить и тех, у ког+о нет маш+ины.', en: 'Drivers. But I also want to reach people who have no car.', de: 'Autofahrer. Aber ich will auch die erreichen, die kein Auto haben.' },
      { speaker: 'Маркетолог', t: 'Зач+ем им ш+ины?', en: 'What do they need tyres for?', de: 'Wozu brauchen die Reifen?' },
      { speaker: 'Владелец', t: 'Вот +это и должн+а объясн+ить н+аша {{рекл+амная камп+ания|ru-content26-market-campaign}}. {{Рекл+амный бюдж+ет|ru-pbal-mkt4}} — пять т+ысяч.', en: 'That is what our advertising campaign has to explain. The advertising budget is five thousand.', de: 'Genau das soll unsere Werbekampagne erklären. Das Werbebudget beträgt fünftausend.' }
    ],
    questions: [
      { q: 'Что продаёт влад+елец?', options: ['Маш+ины.', 'З+имнюю од+ежду.', 'Ш+ины для маш+ин.'], answer: 2, ref: 2 },
      { q: 'Ког+о влад+елец х+очет привл+ечь?', options: ['Т+олько +опытных вод+ителей.', 'Влад+ельцев друг+их фирм.', 'Д+аже тех, кто не в+одит.'], answer: 2, ref: 3 },
      { q: 'Почем+у зад+ача маркет+олога почт+и невыполн+има?', options: ['Л+юдям без маш+ины ш+ины не нужн+ы.', 'Зим+ой никт+о не см+отрит рекл+аму.', 'Камп+ания уж+е ок+ончена.'], answer: 0, ref: [4, 5] }
    ]
  },
  {
    id: 'ru-sd-it-fin-hr', tab: 'it', topic: 'fin_hr', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Л+учший +отклик на вак+ансию', en: 'The best application', de: 'Die beste Bewerbung' },
    sentences: [
      { speaker: 'Рекрутер', t: 'У нас дв+ести {{+откликов|ru-pbal-hr5}}. Как провест+и {{отб+ор кандид+атов|ru-content26-hr-screening}}?', en: 'We have two hundred applications. How do we select the candidates?', de: 'Wir haben zweihundert Bewerbungen. Wie treffen wir die Auswahl?' },
      { speaker: 'Начальница', t: 'Дай всем {{т+естовое зад+ание|ru-pbal-hr4}}.', en: 'Give everyone a test task.', de: 'Gib allen eine Probeaufgabe.' },
      { speaker: 'Рекрутер', t: 'Дал. Сто девян+осто д+евять реш+или ег+о одн+ой и той же нейрос+етью.', en: 'I did. A hundred and ninety-nine solved it with the same AI.', de: 'Habe ich. Hundertneunundneunzig haben sie mit derselben KI gelöst.' },
      { speaker: 'Начальница', t: 'А двухс+отый?', en: 'And the two hundredth?', de: 'Und der zweihundertste?' },
      { speaker: 'Рекрутер', t: 'Напис+ал: «Не зн+аю, но мог+у спрос+ить у колл+ег».', en: 'He wrote: “I don’t know, but I can ask my colleagues.”', de: 'Er schrieb: „Weiß ich nicht, aber ich kann die Kollegen fragen.“' },
      { speaker: 'Начальница', t: 'Вот челов+ек, {{ум+еющий раб+отать в ком+анде|ru-telc26-teamfaehig}}! Приглаш+ай.', en: 'A team player! Invite him.', de: 'Teamfähig! Lade ihn ein.' }
    ],
    questions: [
      { q: 'Как реш+или зад+ание почт+и все кандид+аты?', options: ['С п+омощью компь+ютерной прогр+аммы.', 'Вм+есте с друзь+ями.', 'Без вс+якой п+омощи.'], answer: 0, ref: 2 },
      { q: 'Что отв+етил посл+едний кандид+ат?', options: ['Он ч+естно призн+ался, что не зн+ает.', 'Он отказ+ался от раб+оты.', 'Он присл+ал л+учшее реш+ение.'], answer: 0, ref: 4 },
      { q: 'Почем+у ег+о приглаш+ают?', options: ['Он быстр+ее всех присл+ал отв+ет.', 'Он гот+ов обращ+аться к колл+егам.', 'Он пр+осит м+енее выс+окую зарпл+ату.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-it-med-clinical', tab: 'it', topic: 'med_clinical', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Сов+ет из интерн+ета', en: 'Advice from the internet', de: 'Ein Rat aus dem Internet' },
    sentences: [
      { speaker: 'Врач', t: 'Для {{ан+амнеза|ru-content26-med-history}} мне н+ужно знать, чем вы бол+ели р+аньше.', en: 'For your medical history I need to know what illnesses you’ve had.', de: 'Für die Anamnese muss ich wissen, welche Krankheiten Sie hatten.' },
      { speaker: 'Пациентка', t: '+Если в+ерить интерн+ету +или на с+амом д+еле?', en: 'According to the internet or in reality?', de: 'Laut Internet oder wirklich?' },
      { speaker: 'Врач', t: 'На с+амом д+еле.', en: 'In reality.', de: 'Wirklich.' },
      { speaker: 'Пациентка', t: 'Тогд+а т+олько н+асморком. А +если в+ерить интерн+ету, я умерл+а в м+арте.', en: 'Then only a cold. According to the internet I died in March.', de: 'Dann nur Schnupfen. Laut Internet bin ich im März gestorben.' },
      { speaker: 'Врач', t: 'Дав+айте сд+елаем {{ан+ализ кр+ови|ru-pbal-med6}}. {{Противопоказ+ания|ru-content26-med-contraindication}} к лек+арствам есть?', en: 'Let’s do a blood test. Are there any medicines you mustn’t take?', de: 'Machen wir ein Blutbild. Gibt es Medikamente, die Sie nicht nehmen dürfen?' },
      { speaker: 'Пациентка', t: 'Одн+о: мне нельз+я чит+ать инстр+укцию.', en: 'Just one thing: I mustn’t read the package leaflet.', de: 'Nur eins: Ich darf den Beipackzettel nicht lesen.' }
    ],
    questions: [
      { q: 'Чем паци+ентка действ+ительно бол+ела?', options: ['Аллерг+ией на лек+арства.', 'Прост+удой.', 'Тяжёлой бол+езнью с+ердца.'], answer: 1, ref: 3 },
      { q: 'Что назнач+ает врач?', options: ['Опер+ацию.', 'Ан+ализ.', 'Дл+ительный +отдых.'], answer: 1, ref: 4 },
      { q: 'Почем+у паци+ентке нельз+я чит+ать инстр+укцию?', options: ['Он+а ср+азу нах+одит у себ+я все бол+езни.', 'Инстр+укция на друг+ом язык+е.', 'Он+а пл+охо в+идит.'], answer: 0, ref: [1, 3, 5] }
    ]
  },
  {
    id: 'ru-sd-it-ops-logistics', tab: 'it', topic: 'ops_logistics', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Где н+аша пос+ылка?', en: 'Where is our parcel?', de: 'Wo ist unser Paket?' },
    sentences: [
      { speaker: 'Клиентка', t: '{{Отсл+еживание отправл+ения|ru-content26-log-tracking}} пок+азывает, что мой {{хр+упкий груз|ru-w2-pro-khrupkiy-gruz}} поех+ал в Омск, а я в Т+омске.', en: 'Tracking shows that my fragile goods have gone to Omsk, and I’m in Tomsk.', de: 'Die Sendungsverfolgung zeigt, dass meine zerbrechliche Ware nach Omsk gefahren ist, ich bin aber in Tomsk.' },
      { speaker: 'Диспетчер', t: '+Это одн+а б+уква р+азницы.', en: 'It’s only one letter different.', de: 'Das ist nur ein Buchstabe Unterschied.' },
      { speaker: 'Клиентка', t: 'И девятьс+от килом+етров.', en: 'And nine hundred kilometres.', de: 'Und neunhundert Kilometer.' },
      { speaker: 'Диспетчер', t: '{{Перев+озчик|ru-w2-pro-gruzoperevozchik}} уж+е развор+ачивается. Что в кор+обке?', en: 'The carrier is already turning round. What’s in the box?', de: 'Der Spediteur dreht schon um. Was ist in dem Karton?' },
      { speaker: 'Клиентка', t: 'Б+ыли бок+алы.', en: 'It used to be wine glasses.', de: 'Weingläser waren es.' },
      { speaker: 'Диспетчер', t: 'Нап+ишем в {{тов+арной накладн+ой|ru-w2-pro-nakladnaya-tovarnaya}}: «стекл+о, м+елкое».', en: 'We’ll write on the delivery note: “glass, small pieces”.', de: 'Wir schreiben auf den Lieferschein: „Glas, kleinteilig“.' }
    ],
    questions: [
      { q: 'Почем+у груз поп+ал не туд+а?', options: ['Кли+ентка указ+ала непр+авильный +адрес.', 'Дор+ога был+а закр+ыта.', 'Переп+утали пох+ожие назв+ания город+ов.'], answer: 2, ref: [0, 1] },
      { q: 'Что б+удет д+елать перев+озчик?', options: ['Вернёт кли+ентке д+еньги.', 'Повезёт груз обр+атно.', 'Ост+авит груз в +Омске.'], answer: 1, ref: 3 },
      { q: 'Чег+о опас+ается кли+ентка?', options: ['Бок+алы уж+е разб+иты.', 'Кор+обку укр+али.', 'Дост+авка подорож+ает.'], answer: 0, ref: 4 }
    ]
  },
  {
    id: 'ru-sd-it-ops-trades', tab: 'it', topic: 'ops_trades', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Г+олову н+адо бер+ечь', en: 'Look after your head', de: 'Pass auf deinen Kopf auf' },
    sentences: [
      { speaker: 'Прораб', t: 'Где тво+я {{защ+итная к+аска|ru-telc26-schutzhelm}}?', en: 'Where’s your hard hat?', de: 'Wo ist dein Schutzhelm?' },
      { speaker: 'Новичок', t: 'В маш+ине. В к+аске ж+арко.', en: 'In the car. It’s too hot in a hard hat.', de: 'Im Auto. Unter dem Helm ist es zu heiß.' },
      { speaker: 'Прораб', t: '+Это {{оп+асный уч+асток|ru-telc26-gefahrenstelle}}. Без к+аски вход+ить нельз+я.', en: 'This is a danger area. You can’t come in without a helmet.', de: 'Das ist ein Gefahrenbereich. Ohne Helm darfst du nicht rein.' },
      { speaker: 'Новичок', t: 'А почем+у в+аша к+аска леж+ит на стол+е?', en: 'Then why is your helmet lying on the table?', de: 'Und warum liegt Ihr Helm auf dem Tisch?' },
      { speaker: 'Прораб', t: 'В ней мой об+ед.', en: 'My lunch is in it.', de: 'Da ist mein Mittagessen drin.' },
      { speaker: 'Новичок', t: 'Зн+ачит, {{охр+ана труд+а|ru-content26-trade-safety}} сег+одня защищ+ает котл+еты.', en: 'So today health and safety is protecting the meatballs.', de: 'Dann schützt der Arbeitsschutz heute die Frikadellen.' }
    ],
    questions: [
      { q: 'Почем+у нович+ок без к+аски?', options: ['К+аску он потер+ял.', 'К+аска ем+у мал+а.', 'Ем+у в ней ж+арко.'], answer: 2, ref: 1 },
      { q: 'Что в к+аске у прор+аба?', options: ['Ед+а.', 'Инструм+енты.', 'Докум+енты.'], answer: 0, ref: 4 },
      { q: 'Кто наруш+ает пр+авила?', options: ['Никт+о.', '+Оба.', 'Т+олько нович+ок.'], answer: 1, ref: [0, 3] }
    ]
  },
  {
    id: 'ru-sd-it-svc-hotel', tab: 'it', topic: 'svc_hotel', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Р+анний за+езд', en: 'Early check-in', de: 'Früher Check-in' },
    sentences: [
      { speaker: 'Гость', t: 'У мен+я {{брон+ирование|ru-content26-hotel-bronirovanie}} на сег+одня. Возм+ожен {{р+анний за+езд|ru-w2-pro-rannee-zaselenie}}?', en: 'I have a reservation for today. Is an early check-in possible?', de: 'Ich habe für heute reserviert. Ist ein früher Check-in möglich?' },
      { speaker: 'Администратор', t: 'Сейч+ас пять утр+а.', en: 'It’s five in the morning.', de: 'Es ist fünf Uhr morgens.' },
      { speaker: 'Гость', t: 'По+этому я и говор+ю: р+анний.', en: 'That’s why I say early.', de: 'Deshalb sage ich ja: früh.' },
      { speaker: 'Администратор', t: 'В в+ашем н+омере ещё спит друг+ой гость. У нег+о {{п+оздний в+ыезд|ru-content26-hotel-checkout}}.', en: 'Another guest is still asleep in your room. He has a late check-out.', de: 'In Ihrem Zimmer schläft noch ein anderer Gast. Er hat einen späten Check-out.' },
      { speaker: 'Гость', t: 'Я мог+у подожд+ать у б+ара.', en: 'I can wait at the bar.', de: 'Ich kann an der Bar warten.' },
      { speaker: 'Администратор', t: 'Бар откр+оется в шесть в+ечера. Но {{шв+едский стол|ru-w2-pro-zavtrak-shvedskiy-stol}} — ч+ерез час, я вас разбуж+у.', en: 'The bar opens at six in the evening. But the breakfast buffet starts in an hour, I’ll wake you.', de: 'Die Bar öffnet um achtzehn Uhr. Aber das Frühstücksbuffet beginnt in einer Stunde, ich wecke Sie.' }
    ],
    questions: [
      { q: 'Когд+а при+ехал гость?', options: ['Р+ано +утром.', 'П+осле об+еда.', 'П+оздно в+ечером.'], answer: 0, ref: 1 },
      { q: 'Почем+у он не м+ожет войт+и в н+омер?', options: ['В н+омере идёт рем+онт.', 'Он не заброн+ировал н+омер.', 'Н+омер ещё з+анят.'], answer: 2, ref: 3 },
      { q: 'Чег+о гость ждёт сейч+ас?', options: ['Откр+ытия б+ара.', 'З+автрака.', 'Такс+и.'], answer: 1, ref: 5 }
    ]
  }
]);
