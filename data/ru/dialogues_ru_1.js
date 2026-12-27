/* Short Russian dialogues with questions, part 1 (Words, Chunks). They open on the topic page; format: README, "Reading passages".
 * Stress: "+" before the stressed vowel (never before ё). {{surface|item-id}} links a word to its card. */
GT.registerPassages([
  {
    id: 'ru-sd-words-b2-society', tab: 'words', topic: 'b2_society', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'П+одпись за сквер', en: 'A signature for the park', de: 'Eine Unterschrift für den Park' },
    sentences: [
      { speaker: 'Волонтёр', t: 'Подпиш+ите, пож+алуйста, {{пет+ицию|ru-w3-petitsiya}}: мы пр+отив парк+овки на м+есте скв+ера.', en: 'Please sign our petition: we’re against building a car park where the little park is.', de: 'Unterschreiben Sie bitte unsere Petition: Wir sind gegen einen Parkplatz an der Stelle des kleinen Parks.' },
      { speaker: 'Прохожий', t: 'А {{вл+асти|ru-w-vlasti}} вас вообщ+е сл+ушают?', en: 'Do the authorities ever listen to you?', de: 'Hören die Behörden überhaupt auf Sie?' },
      { speaker: 'Волонтёр', t: 'В пр+ошлом год+у посл+ушали: мы собр+али т+ысячу п+одписей, и пруд ост+ался.', en: 'Last year they did: we collected a thousand signatures, and the pond stayed.', de: 'Letztes Jahr schon: Wir haben tausend Unterschriften gesammelt, und der Teich ist geblieben.' },
      { speaker: 'Прохожий', t: 'Хорош+о, но где тогд+а ст+авить маш+ины?', en: 'Fine, but where should people park then?', de: 'Gut, aber wo soll man dann parken?' },
      { speaker: 'Волонтёр', t: 'Мы предлаг+аем {{компром+исс|ru-w3-kompromiss}}: м+аленькая парк+овка у вокз+ала, а дер+евья не тр+огаем.', en: 'We’re proposing a compromise: a small car park by the station, and the trees are left alone.', de: 'Wir schlagen einen Kompromiss vor: ein kleiner Parkplatz am Bahnhof, und die Bäume bleiben stehen.' },
      { speaker: 'Прохожий', t: 'Подп+исываю. Т+олько не смотр+ите нал+ево: +это мо+я маш+ина сто+ит под л+ипой.', en: 'I’ll sign. Just don’t look to the left: that’s my car under the lime tree.', de: 'Ich unterschreibe. Schauen Sie nur nicht nach links: Das unter der Linde ist mein Auto.' }
    ],
    questions: [
      { q: 'Пр+отив чег+о выступ+ает волонтёр?', options: ['Пр+отив парк+овки вм+есто скв+ера.', 'Пр+отив н+ового вокз+ала.', 'Пр+отив пруд+а в ц+ентре г+орода.'], answer: 0, ref: 0 },
      { q: 'Что предлаг+ают волонтёры?', options: ['Запрет+ить маш+ины во всём г+ороде.', 'Постр+оить парк+овку в друг+ом м+есте.', 'Посад+ить н+овые дер+евья у вокз+ала.'], answer: 1, ref: 4 },
      { q: 'Что смешн+ого в конц+е диал+ога?', options: ['Маш+ина принадлеж+ит волонтёру.', 'Прох+ожий не ум+еет вод+ить маш+ину.', 'Прох+ожий сам пост+авил маш+ину в скв+ере.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-b2-relations', tab: 'words', topic: 'b2_relations', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Кто п+ервый позвон+ит', en: 'Who will call first', de: 'Wer ruft zuerst an?' },
    sentences: [
      { speaker: 'Вера', t: 'Мы с Т+аней {{посс+орились|ru-w-b2e-ssoritsya}} и со вчер+ашнего дня не разгов+ариваем.', en: 'Tanya and I have fallen out and haven’t spoken since yesterday.', de: 'Tanja und ich haben uns gestritten und reden seit gestern nicht mehr miteinander.' },
      { speaker: 'Глеб', t: 'Из-за чег+о?', en: 'What about?', de: 'Worüber?' },
      { speaker: 'Вера', t: 'Он+а не поздр+авила мен+я с днём рожд+ения. +Это же {{неуваж+ительно|ru-w4-disrespectful}}!', en: 'She didn’t wish me a happy birthday. That’s just disrespectful!', de: 'Sie hat mir nicht zum Geburtstag gratuliert. Das ist doch respektlos!' },
      { speaker: 'Глеб', t: 'М+ожет быть, +это пр+осто {{недоразум+ение|ru-w3-nedorazumenie}}. Ты её спрос+ила?', en: 'Maybe it’s just a misunderstanding. Did you ask her?', de: 'Vielleicht ist es nur ein Missverständnis. Hast du sie gefragt?' },
      { speaker: 'Вера', t: 'Зач+ем? Он+а и сам+а должн+а п+омнить: дв+адцать восьм+ое м+ая.', en: 'Why should I? She ought to remember: the twenty-eighth of May.', de: 'Wozu? Sie muss es selbst wissen: der achtundzwanzigste Mai.' },
      { speaker: 'Глеб', t: 'В+ера, сег+одня дв+адцать седьм+ое. {{Мир+итесь|ru-w-b2e-miritsya}} скор+ее, пок+а он+а не узн+ала.', en: 'Vera, today is the twenty-seventh. Make up quickly, before she finds out.', de: 'Wera, heute ist der siebenundzwanzigste. Vertragt euch schnell, bevor sie es merkt.' }
    ],
    questions: [
      { q: 'Почем+у В+ера об+иделась на Т+аню?', options: ['Т+аня заб+ыла верн+уть ей д+еньги.', 'Т+аня не поздр+авила её.', 'Т+аня посс+орилась с Гл+ебом.'], answer: 1, ref: 2 },
      { q: 'Что Глеб сов+етовал снач+ала?', options: ['Поговор+ить с Т+аней.', 'Куп+ить Т+ане под+арок.', 'Подожд+ать нед+елю и молч+ать.'], answer: 0, ref: 3 },
      { q: 'В чём ош+ибка В+еры?', options: ['Он+а переп+утала Т+аню с друг+ой подр+угой.', 'Он+а сам+а никог+о не поздравл+яла.', 'Её день рожд+ения ещё не наступ+ил.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-b2-travel', tab: 'words', topic: 'b2_travel', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Стул в ручн+ой кл+ади', en: 'A chair in the hand luggage', de: 'Ein Stuhl im Handgepäck' },
    sentences: [
      { speaker: 'Инспектор', t: '{{Там+оженный контр+оль|ru-w2-tamozhennyy-kontrol}}. Что у вас в {{ручн+ой кл+ади|ru-w-b2e-ruchnaya-klad}}?', en: 'Customs control. What have you got in your hand luggage?', de: 'Zollkontrolle. Was haben Sie im Handgepäck?' },
      { speaker: 'Пассажир', t: 'Сувен+иры. Одн+а л+ожка, магн+ит и стул.', en: 'Souvenirs. One spoon, a magnet and a chair.', de: 'Souvenirs. Ein Löffel, ein Magnet und ein Stuhl.' },
      { speaker: 'Инспектор', t: 'Стул? Насто+ящий?', en: 'A chair? A real one?', de: 'Ein Stuhl? Ein echter?' },
      { speaker: 'Пассажир', t: 'Складн+ой. Из-за {{зад+ержки|ru-w-b2e-zaderzhka}} я просид+ел на нём пять час+ов, а в з+але не б+ыло мест.', en: 'A folding one. Because of the delay I sat on it for five hours; there were no seats in the hall.', de: 'Ein Klappstuhl. Wegen der Verspätung habe ich fünf Stunden darauf gesessen, in der Halle war kein Platz frei.' },
      { speaker: 'Инспектор', t: 'Провоз+ите. Но бо+юсь, {{перес+адочный рейс|ru-w2-tranzit}} вы пропуст+или.', en: 'You may take it through. But I’m afraid you’ve missed your connecting flight.', de: 'Den dürfen Sie mitnehmen. Aber Ihren Anschlussflug haben Sie leider verpasst.' },
      { speaker: 'Пассажир', t: 'Зн+аю. По+этому я и не пр+одал стул.', en: 'I know. That’s why I haven’t sold the chair.', de: 'Ich weiß. Deshalb habe ich den Stuhl auch nicht verkauft.' }
    ],
    questions: [
      { q: 'Что нашл+и у пассаж+ира в ручн+ой кл+ади?', options: ['Кр+упную с+умму д+енег.', 'Складн+ой стул.', 'Дорог+ую пос+уду без ч+ека.'], answer: 1, ref: [1, 3] },
      { q: 'Зач+ем пассаж+иру был н+ужен стул?', options: ['Он хот+ел прод+ать ег+о дор+оже.', 'Он вёз ег+о в под+арок.', 'В з+але ожид+ания не б+ыло своб+одных мест.'], answer: 2, ref: 3 },
      { q: 'Почем+у стул ещё пригод+ится?', options: ['Инсп+ектор пр+осит ег+о себ+е.', 'В самолёте т+оже не хват+ает мест.', 'Пассаж+иру сн+ова придётся ждать.'], answer: 2, ref: [4, 5] }
    ]
  },
  {
    id: 'ru-sd-words-b2-education', tab: 'words', topic: 'b2_education', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'З+апись на курс', en: 'Signing up for a course', de: 'Anmeldung zum Kurs' },
    sentences: [
      { speaker: 'Администратор', t: 'На {{уч+ебный курс|ru-telc26-lehrgang}} «Как всё успев+ать» ещё есть мест+а. Вас запис+ать?', en: 'There are still places on the course “How to get everything done”. Shall I sign you up?', de: 'Im Kurs „Wie man alles schafft“ gibt es noch Plätze. Soll ich Sie anmelden?' },
      { speaker: 'Клиентка', t: 'Да, но у мен+я нет {{предвар+ительных зн+аний|ru-telc26-vorkenntnisse}}.', en: 'Yes, but I have no previous knowledge.', de: 'Ja, aber ich habe keine Vorkenntnisse.' },
      { speaker: 'Администратор', t: '+Это не стр+ашно. {{Дипл+ома|ru-x27-diplom}} мы т+оже не тр+ебуем.', en: 'That doesn’t matter. We don’t require a degree either.', de: 'Das macht nichts. Einen Abschluss verlangen wir auch nicht.' },
      { speaker: 'Клиентка', t: 'А {{посещ+аемость|ru-content26-edu-poseshchaemost}} важн+а? Я мог+у оп+аздывать.', en: 'Does attendance matter? I might be late.', de: 'Ist die Anwesenheit wichtig? Ich komme vielleicht zu spät.' },
      { speaker: 'Администратор', t: 'У нас все оп+аздывают, по+этому нач+ало в семь, а на с+амом д+еле — в семь тр+идцать.', en: 'Everyone is late here, so it starts at seven, but really at seven thirty.', de: 'Bei uns kommen alle zu spät, deshalb ist der Beginn um sieben, in Wirklichkeit aber um halb acht.' },
      { speaker: 'Клиентка', t: 'Отл+ично. А когд+а б+ыло п+ервое зан+ятие? Вчер+а?', en: 'Excellent. And when was the first class? Yesterday?', de: 'Ausgezeichnet. Und wann war die erste Stunde? Gestern?' }
    ],
    questions: [
      { q: 'Как+ой курс выбир+ает кли+ентка?', options: ['Курс для начин+ающих администр+аторов.', 'Языков+ой курс для взр+ослых.', 'Курс о том, как распредел+ять вр+емя.'], answer: 2, ref: 0 },
      { q: 'Что н+ужно для з+аписи на курс?', options: ['Пройт+и вступ+ительный экз+амен.', 'Дипл+ом и хор+ошие оц+енки.', 'Ничег+о ос+обенного не н+ужно.'], answer: 2, ref: [1, 2] },
      { q: 'Во ск+олько зан+ятия начин+аются на с+амом д+еле?', options: ['В полов+ине восьм+ого.', 'Р+овно в семь.', 'В семь утр+а.'], answer: 0, ref: 4 }
    ]
  },
  {
    id: 'ru-sd-words-b2-economy', tab: 'words', topic: 'b2_economy', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Ск+идка пятьдес+ят проц+ентов', en: 'Fifty per cent off', de: 'Fünfzig Prozent Rabatt' },
    sentences: [
      { speaker: 'Муж', t: 'Смотр+и, {{распрод+ажа|ru-x27-rasprodazha}}! Ч+айник ст+оил шесть т+ысяч, а теп+ерь три.', en: 'Look, a sale! The kettle was six thousand and now it’s three.', de: 'Schau, Ausverkauf! Der Wasserkocher hat sechstausend gekostet, jetzt nur drei.' },
      { speaker: 'Жена', t: 'Вчер+а он ст+оил две с полов+иной.', en: 'Yesterday it was two and a half.', de: 'Gestern hat er zweieinhalb gekostet.' },
      { speaker: 'Муж', t: 'Не м+ожет быть. Есть же {{конкур+енция|ru-content26-econ-konkurenciya}}, зач+ем им так рисков+ать?', en: 'That can’t be. There’s competition, why would they take such a risk?', de: 'Das kann nicht sein. Es gibt doch Konkurrenz, warum sollten sie das riskieren?' },
      { speaker: 'Жена', t: 'Потом+у что {{потреб+итель|ru-content26-econ-potrebitel}} в+идит кр+асную ц+ифру и перестаёт счит+ать.', en: 'Because the consumer sees a red number and stops counting.', de: 'Weil der Verbraucher eine rote Zahl sieht und aufhört zu rechnen.' },
      { speaker: 'Муж', t: 'Зн+ачит, мы ничег+о не покуп+аем и экон+омим три т+ысячи?', en: 'So we buy nothing and save three thousand?', de: 'Also kaufen wir nichts und sparen dreitausend?' },
      { speaker: 'Жена', t: '+Именно. На +эти д+еньги я уж+е заказ+ала т+уфли. Со ск+идкой.', en: 'Exactly. I’ve already ordered shoes with that money. At a discount.', de: 'Genau. Von dem Geld habe ich schon Schuhe bestellt. Mit Rabatt.' }
    ],
    questions: [
      { q: 'Почем+у жен+а не в+ерит ск+идке?', options: ['Р+аньше ч+айник ст+оил деш+евле.', 'Он+а зн+ает продавц+а.', 'Ч+айник уж+е был в употребл+ении.'], answer: 0, ref: 1 },
      { q: 'Как, по слов+ам жен+ы, д+ействует кр+асная ц+ифра?', options: ['Л+юди перест+ают счит+ать.', 'Л+юди начин+ают сомнев+аться.', 'Л+юди ср+авнивают ц+ены в р+азных магаз+инах.'], answer: 0, ref: 3 },
      { q: 'Что ст+анет с д+еньгами?', options: ['На них к+упят друг+ой ч+айник.', 'Он+и уж+е потр+ачены на т+уфли.', 'Семь+я отл+ожит их на +отпуск.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-b2-science', tab: 'words', topic: 'b2_science', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Ч+истый эксперим+ент', en: 'A clean experiment', de: 'Ein sauberes Experiment' },
    sentences: [
      { speaker: 'Мама', t: 'Почем+у все мо+и фи+алки сто+ят в холод+ильнике?', en: 'Why are all my violets in the fridge?', de: 'Warum stehen alle meine Veilchen im Kühlschrank?' },
      { speaker: 'Сын', t: '+Это {{эксперим+ент|ru-content26-sci-eksperiment}}. Я провер+яю, раст+ут ли цвет+ы без св+ета.', en: 'It’s an experiment. I’m checking whether flowers grow without light.', de: 'Das ist ein Experiment. Ich prüfe, ob Blumen ohne Licht wachsen.' },
      { speaker: 'Мама', t: 'И как+ие у теб+я {{д+анные|ru-x27-dannye}}?', en: 'And what data do you have?', de: 'Und welche Daten hast du?' },
      { speaker: 'Сын', t: 'Пять цветк+ов из шест+и пог+ибли. {{Прич+ину|ru-content26-sci-prichina}} я пок+а не зн+аю: х+олод +или темнот+а.', en: 'Five flowers out of six have died. I don’t know the cause yet: the cold or the dark.', de: 'Fünf von sechs Blumen sind eingegangen. Die Ursache kenne ich noch nicht: die Kälte oder die Dunkelheit.' },
      { speaker: 'Мама', t: 'Зн+ачит, у теб+я ср+азу две прич+ины и ни одног+о в+ывода.', en: 'So you have two causes at once and no conclusion.', de: 'Du hast also zwei Ursachen auf einmal und keine Schlussfolgerung.' },
      { speaker: 'Сын', t: 'По+этому н+ужно {{наблюд+ение|ru-content26-sci-nablyudenie}} за втор+ой гр+уппой. У б+абушки есть к+актусы?', en: 'That’s why I need to observe a second group. Does Grandma have any cacti?', de: 'Deshalb brauche ich eine zweite Gruppe zum Beobachten. Hat Oma Kakteen?' }
    ],
    questions: [
      { q: 'Что хот+ел в+ыяснить сын?', options: ['Как+ие цвет+ы м+ожно хран+ить в холод+ильнике.', 'Н+ужен ли цвет+ам свет.', 'Как д+олго жив+ут к+актусы.'], answer: 1, ref: 1 },
      { q: 'Почем+у эксперим+ент не уд+ался?', options: ['М+ама в+ыбросила раст+ения.', 'Непон+ятно, что +именно погуб+ило цвет+ы.', 'Все цвет+ы в+ыжили и д+аже в+ыросли.'], answer: 1, ref: [3, 4] },
      { q: 'Что сын х+очет сд+елать д+альше?', options: ['Прод+олжить эксперим+ент с друг+ими раст+ениями.', 'Куп+ить м+аме н+овые фи+алки.', 'Спрос+ить сов+ета у уч+ителя.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-b2-culture', tab: 'words', topic: 'b2_culture', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Стул в з+але н+омер пять', en: 'The chair in room five', de: 'Der Stuhl in Saal fünf' },
    sentences: [
      { speaker: 'Посетитель', t: 'Как+ой с+ильный {{з+амысел|ru-content26-culture-zamysel}}! Пуст+ой стул как с+имвол один+очества.', en: 'What a powerful concept! An empty chair as a symbol of loneliness.', de: 'Was für ein starker Gedanke! Ein leerer Stuhl als Symbol der Einsamkeit.' },
      { speaker: 'Смотрительница', t: 'Да, мн+огие остан+авливаются.', en: 'Yes, many people stop here.', de: 'Ja, viele bleiben hier stehen.' },
      { speaker: 'Посетитель', t: 'А кто +автор +этого {{произвед+ения|ru-content26-culture-proizvedenie}}? Табл+ички нет.', en: 'And who is the artist? There’s no label.', de: 'Und von wem ist das Werk? Es gibt kein Schild.' },
      { speaker: 'Смотрительница', t: '+Автора я не зн+аю, но куп+или ег+о в м+ебельном на Лесн+ой.', en: 'I don’t know the artist, but it was bought at the furniture shop on Lesnaya Street.', de: 'Den Künstler kenne ich nicht, aber gekauft wurde er im Möbelgeschäft in der Lesnaja-Straße.' },
      { speaker: 'Посетитель', t: 'См+елая {{интерпрет+ация|ru-content26-culture-interpretaciya}} {{соврем+енного иск+усства|ru-x27-sovremennoe-iskusstvo}}!', en: 'A bold interpretation of modern art!', de: 'Eine kühne Deutung moderner Kunst!' },
      { speaker: 'Смотрительница', t: '+Это мой стул. Разреш+ите, я с+яду, у мен+я см+ена до восьм+и.', en: 'It’s my chair. If you don’t mind, I’ll sit down, I’m on duty until eight.', de: 'Das ist mein Stuhl. Erlauben Sie, dass ich mich setze, ich habe bis acht Dienst.' }
    ],
    questions: [
      { q: 'Что под+умал посет+итель?', options: ['Что в з+але м+ало мест.', 'Что стул заб+ыл кто-то из посет+ителей.', 'Что стул — +это произвед+ение иск+усства.'], answer: 2, ref: [0, 2] },
      { q: 'Отк+уда на с+амом д+еле стул?', options: ['Из мастерск+ой изв+естного худ+ожника.', 'Из об+ычного магаз+ина.', 'Из друг+ого муз+ея.'], answer: 1, ref: 3 },
      { q: 'Чей +это стул?', options: ['Смотр+ительницы з+ала.', 'Худ+ожника.', 'Посет+ителя.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-c1-argumentation', tab: 'words', topic: 'c1_argumentation', level: 'C1', kind: 'dialogue', short: true,
    title: { ru: 'Почт+и безупр+ечная л+огика', en: 'Almost flawless logic', de: 'Fast makellose Logik' },
    sentences: [
      { speaker: 'Дочь', t: 'Пап, у мен+я есть {{в+еский|ru-w2-veskiy}} аргум+ент в п+ользу соб+аки.', en: 'Dad, I have a weighty argument in favour of a dog.', de: 'Papa, ich habe ein gewichtiges Argument für einen Hund.' },
      { speaker: 'Отец', t: 'В+ыдвинь ег+о. Т+олько без {{обобщ+ений|ru-content26-c1-obobshchenie}} вр+оде «у всех есть».', en: 'Put it forward. But no generalisations like “everybody has one”.', de: 'Bring es vor. Aber ohne Verallgemeinerungen wie „alle haben einen“.' },
      { speaker: 'Дочь', t: 'Ты сам говор+ил: кто мн+ого х+одит, тот здор+ов. С соб+акой х+одят три р+аза в день. Сл+едовательно, соб+ака — +это здор+овье.', en: 'You said yourself: people who walk a lot are healthy. With a dog you walk three times a day. Therefore a dog means health.', de: 'Du hast selbst gesagt: Wer viel geht, ist gesund. Mit einem Hund geht man dreimal am Tag. Folglich ist ein Hund Gesundheit.' },
      { speaker: 'Отец', t: '{{Умозаключ+ение|ru-w2-vyvod}} крас+ивое, но {{предпос+ылка|ru-content26-c1-predposylka}} неточн+а: ход+ить б+уду я, а не ты.', en: 'A fine conclusion, but the premise is inaccurate: I’m the one who’ll be walking, not you.', de: 'Ein schöner Schluss, aber die Prämisse stimmt nicht ganz: Gehen werde ich, nicht du.' },
      { speaker: 'Дочь', t: 'Так и здор+ов б+удешь ты. Где здесь {{противор+ечие|ru-content26-c1-protivorechie}}?', en: 'Then you’re the one who’ll be healthy. Where’s the contradiction?', de: 'Dann wirst ja auch du gesund. Wo ist da der Widerspruch?' },
      { speaker: 'Отец', t: 'Призна+ю, {{опров+ергнуть|ru-x27-oprovergat}} +это тр+удно. Спрос+и м+аму.', en: 'I admit that’s hard to refute. Ask your mother.', de: 'Ich gebe zu, das ist schwer zu widerlegen. Frag deine Mutter.' }
    ],
    questions: [
      { q: 'Как дочь док+азывает, что соб+ака нужн+а?', options: ['Соб+ака б+удет охран+ять их дом.', 'У всех друз+ей уж+е есть соб+аки.', 'Прог+улки с ней пол+езны для здор+овья.'], answer: 2, ref: 2 },
      { q: 'Как+ое возраж+ение у отц+а?', options: ['Гул+ять с соб+акой придётся ем+у.', 'Хор+ошая соб+ака ст+оит д+орого.', 'Ходьб+а не пол+езна для здор+овья.'], answer: 0, ref: 3 },
      { q: 'Чем зак+анчивается спор?', options: ['От+ец р+езко запрещ+ает завод+ить соб+аку.', 'От+ец не нах+одит, что отв+етить.', 'Дочь отк+азывается от сво+ей ид+еи.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-b2-environment', tab: 'words', topic: 'b2_environment', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Пять ведёр под м+ойкой', en: 'Five bins under the sink', de: 'Fünf Eimer unter der Spüle' },
    sentences: [
      { speaker: 'Гость', t: 'У вас под м+ойкой пять ведёр. Куд+а в+ыбросить ч+айный пак+етик?', en: 'You’ve got five bins under the sink. Where do I throw away a tea bag?', de: 'Ihr habt fünf Eimer unter der Spüle. Wohin kommt ein Teebeutel?' },
      { speaker: 'Хозяйка', t: 'Мы {{сортир+уем|ru-dec26-env-sortirovat}} всё. Чай — в зелёное, бум+ажный ярлыч+ок — в с+инее, а скр+епку — в с+ерое.', en: 'We sort everything. The tea goes in the green one, the paper tag in the blue one, and the staple in the grey one.', de: 'Wir trennen alles. Der Tee kommt in den grünen, das Papieretikett in den blauen und die Klammer in den grauen.' },
      { speaker: 'Гость', t: 'А н+итку?', en: 'And the string?', de: 'Und der Faden?' },
      { speaker: 'Хозяйка', t: 'Про н+итку мы сп+орим с м+ужем уж+е год.', en: 'My husband and I have been arguing about the string for a year.', de: 'Über den Faden streite ich mit meinem Mann seit einem Jahr.' },
      { speaker: 'Гость', t: 'М+ожет, пр+още покуп+ать чай без пак+етиков? +Это {{эколог+ичнее|ru-dec26-env-ekologichnyy}}.', en: 'Maybe it would be easier to buy loose tea? It’s greener.', de: 'Vielleicht wäre es einfacher, losen Tee zu kaufen? Das ist umweltfreundlicher.' },
      { speaker: 'Хозяйка', t: 'Пр+още, кон+ечно. Но о чём мы тогд+а б+удем разгов+аривать?', en: 'Easier, of course. But then what would we talk about?', de: 'Einfacher schon. Aber worüber reden wir dann noch?' }
    ],
    questions: [
      { q: 'Что хоз+яйка д+елает с ч+айным пак+етиком?', options: ['Д+елит ег+о на ч+асти.', 'Исп+ользует ег+о ещё раз.', 'Брос+ает ег+о в +общее ведр+о.'], answer: 0, ref: 1 },
      { q: 'О чём хоз+яйка сп+орит с м+ужем?', options: ['Кто д+олжен вынос+ить м+усор.', 'Как+ой чай вкусн+ее.', 'Куд+а в+ыбросить н+итку.'], answer: 2, ref: 3 },
      { q: 'Почем+у он+а не покуп+ает чай без пак+етиков?', options: ['Муж ег+о не пьёт.', 'Исч+езнет т+ема для разгов+ора.', 'Он ст+оит гор+аздо дор+оже.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-b2-rights', tab: 'words', topic: 'b2_rights', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Прет+ензия к петух+у', en: 'A complaint about a rooster', de: 'Beschwerde über einen Hahn' },
    sentences: [
      { speaker: 'Клиент', t: 'Я хоч+у под+ать {{иск|ru-dec26-rights-isk}}. Мой сос+ед {{наруш+ает|ru-dec26-rights-narushat}} тишин+у: ег+о пет+ух крич+ит в чет+ыре утр+а.', en: 'I want to file a lawsuit. My neighbour is disturbing the peace: his rooster crows at four in the morning.', de: 'Ich will Klage einreichen. Mein Nachbar stört die Nachtruhe: Sein Hahn kräht um vier Uhr morgens.' },
      { speaker: 'Юрист', t: 'А вы ем+у об +этом говор+или?', en: 'Have you told him about it?', de: 'Haben Sie ihm das gesagt?' },
      { speaker: 'Клиент', t: 'Нет, я ср+азу к вам.', en: 'No, I came straight to you.', de: 'Nein, ich bin gleich zu Ihnen gekommen.' },
      { speaker: 'Юрист', t: 'Снач+ала напиш+ите {{прет+ензию|ru-dec26-rights-pretenziya}}. +Если он не отв+етит, вы б+удете {{ист+ец|ru-dec26-rights-istets}}, а он — {{отв+етчик|ru-dec26-rights-otvetchik}}.', en: 'First write a formal complaint. If he doesn’t respond, you’ll be the claimant and he’ll be the defendant.', de: 'Schreiben Sie zuerst eine Beschwerde. Antwortet er nicht, sind Sie der Kläger und er der Beklagte.' },
      { speaker: 'Клиент', t: 'А пет+ух?', en: 'And the rooster?', de: 'Und der Hahn?' },
      { speaker: 'Юрист', t: 'Пет+ух — гл+авное доказ+ательство. Бед+а в том, что в суд+е он замолч+ит.', en: 'The rooster is the main evidence. The trouble is that in court he’ll go silent.', de: 'Der Hahn ist das Hauptbeweismittel. Das Problem ist nur, dass er vor Gericht schweigen wird.' }
    ],
    questions: [
      { q: 'На что ж+алуется кли+ент?', options: ['На шум р+ано +утром.', 'На гр+убость сос+еда.', 'На грязь во двор+е сос+еда.'], answer: 0, ref: 0 },
      { q: 'Что н+ужно сд+елать снач+ала?', options: ['Ср+азу пойт+и в суд.', 'Напис+ать сос+еду.', 'Позв+ать пол+ицию н+очью.'], answer: 1, ref: 3 },
      { q: 'О чём ш+утит юр+ист?', options: ['Петух+а м+ожно назн+ачить свид+етелем сос+еда.', 'Сос+ед принесёт в суд друг+ого петух+а.', 'Пет+ух не ст+анет крич+ать в суд+е.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-c1-society', tab: 'words', topic: 'c1_society', level: 'C1', kind: 'dialogue', short: true,
    title: { ru: 'Посл+едний ст+арый дв+орик', en: 'The last old courtyard', de: 'Der letzte alte Hof' },
    sentences: [
      { speaker: 'Журналистка', t: 'Вы — {{коренн+ой|ru-dec26-c1-korennoy}} ж+итель. Что измен+илось в рай+оне?', en: 'You were born and bred here. What has changed in the neighbourhood?', de: 'Sie sind ein Alteingesessener. Was hat sich im Viertel verändert?' },
      { speaker: 'Старик', t: 'Р+аньше весь двор зав+идовал одном+у телев+изору. Теп+ерь у к+аждого свой, и зав+идовать н+екому. +Это и есть {{перел+ом|ru-dec26-c1-perelom}}.', en: 'The whole courtyard used to envy one television set. Now everyone has their own, and there is nobody to envy. That’s the turning point.', de: 'Früher beneidete der ganze Hof einen einzigen Fernseher. Jetzt hat jeder seinen eigenen, und es gibt niemanden zu beneiden. Das ist der Umbruch.' },
      { speaker: 'Журналистка', t: 'То есть {{сплочённость|ru-dec26-c1-splochennost}} исч+езла?', en: 'So the solidarity has gone?', de: 'Der Zusammenhalt ist also verschwunden?' },
      { speaker: 'Старик', t: 'Не исч+езла, а пере+ехала. Мы собир+аемся у апт+еки.', en: 'It hasn’t gone, it has moved. We meet outside the chemist’s.', de: 'Nicht verschwunden, sondern umgezogen. Wir treffen uns vor der Apotheke.' },
      { speaker: 'Журналистка', t: 'А молодёжь? Говор+ят, нам+етился {{раск+ол|ru-dec26-c1-raskol}} м+ежду покол+ениями.', en: 'And the young? They say a rift has opened between the generations.', de: 'Und die Jugend? Es heißt, zwischen den Generationen tue sich eine Kluft auf.' },
      { speaker: 'Старик', t: 'Как+ой раск+ол? Он+и сид+ят напр+отив, в каф+е, и т+оже ни на что не ж+алуются, кр+оме здор+овья.', en: 'What rift? They sit across the road in the café, and they don’t complain about anything either, except their health.', de: 'Was für eine Kluft? Sie sitzen gegenüber im Café und klagen auch über nichts, außer über die Gesundheit.' }
    ],
    questions: [
      { q: 'Что, по мн+ению старик+а, ст+ало перел+омом?', options: ['Молод+ые у+ехали из рай+она.', 'Телев+изор появ+ился у к+аждого.', 'Во двор+е откр+ыли каф+е и апт+еку.'], answer: 1, ref: 1 },
      { q: 'Где теп+ерь собир+аются сос+еди?', options: ['У апт+еки.', 'В кварт+ире с больш+им телев+изором.', 'В каф+е напр+отив.'], answer: 0, ref: 3 },
      { q: 'Как стар+ик отн+осится к молодёжи?', options: ['Совс+ем её не поним+ает.', 'Счит+ает её лен+ивой и гр+убой.', 'Не в+идит больш+ой р+азницы.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-c1-emotions', tab: 'words', topic: 'c1_emotions', level: 'C1', kind: 'dialogue', short: true,
    title: { ru: 'Невозмут+имый кли+ент', en: 'The unflappable customer', de: 'Der unerschütterliche Kunde' },
    sentences: [
      { speaker: 'Стажёр', t: 'Я пр+олил к+офе на ег+о пальт+о, а он д+аже не повыс+ил г+олос. Как+ое {{самооблад+ание|ru-dec26b-c1-samoobladanie}}!', en: 'I spilt coffee on his coat and he didn’t even raise his voice. What self-control!', de: 'Ich habe Kaffee über seinen Mantel gekippt, und er hat nicht einmal die Stimme gehoben. Was für eine Selbstbeherrschung!' },
      { speaker: 'Официантка', t: '+Это и вызыв+ает мо+и {{опас+ения|ru-dec26b-c1-opasenie}}.', en: 'That is precisely what worries me.', de: 'Genau das macht mir Sorgen.' },
      { speaker: 'Стажёр', t: 'Почем+у? Он улыбн+улся и попрос+ил кн+игу +отзывов.', en: 'Why? He smiled and asked for the comments book.', de: 'Warum? Er hat gelächelt und nach dem Gästebuch gefragt.' },
      { speaker: 'Официантка', t: 'Вот +именно. Кто крич+ит, тот ч+ерез час всё заб+удет. А {{злоп+амятный|ru-dec26b-c1-zlopamyatnyy}} челов+ек улыб+ается и п+ишет.', en: 'Exactly. People who shout have forgotten it all an hour later. But someone who bears grudges smiles and writes.', de: 'Eben. Wer schreit, hat nach einer Stunde alles vergessen. Wer nachtragend ist, lächelt und schreibt.' },
      { speaker: 'Стажёр', t: 'Я заглян+ул. Там одн+о сл+ово: «Умиротвор+ение».', en: 'I had a look. There is just one word: “Serenity”.', de: 'Ich habe hineingeschaut. Da steht nur ein Wort: „Seelenfrieden“.' },
      { speaker: 'Официантка', t: 'Тогд+а мен+я м+учает {{раск+аяние|ru-dec26b-c1-raskayanie}}: он пр+осто хот+ел согр+еться.', en: 'Then I’m filled with remorse: he simply wanted to warm up.', de: 'Dann quält mich die Reue: Er wollte sich einfach nur aufwärmen.' }
    ],
    questions: [
      { q: 'Что случ+илось с кли+ентом?', options: ['Ем+у принесл+и хол+одный к+офе.', 'Ем+у исп+ортили пальт+о.', 'Он посс+орился со стажёром.'], answer: 1, ref: 0 },
      { q: 'Ког+о офици+антка счит+ает оп+асным кли+ентом?', options: ['Тог+о, кто не оставл+яет чаев+ых.', 'Тог+о, кто гр+омко руг+ается и шум+ит.', 'Тог+о, кто не крич+ит, а п+ишет ж+алобы.'], answer: 2, ref: 3 },
      { q: 'Как+ой +отзыв ост+авил кли+ент?', options: ['Дл+инный и злой.', 'Он ничег+о не напис+ал.', 'Дов+ольный.'], answer: 2, ref: 4 }
    ]
  },
  {
    id: 'ru-sd-words-verbs', tab: 'words', topic: 'verbs', level: 'A2', kind: 'dialogue', short: true,
    title: { ru: 'Где мо+и очк+и?', en: 'Where are my glasses?', de: 'Wo ist meine Brille?' },
    sentences: [
      { speaker: 'Дедушка', t: 'Я уж+е час {{ищ+у|ru-w5-iskat}} очк+и. {{Помог+и|ru-w5-pomogat}} мне, пож+алуйста.', en: 'I’ve been looking for my glasses for an hour. Help me, please.', de: 'Ich suche seit einer Stunde meine Brille. Hilf mir bitte.' },
      { speaker: 'Внучка', t: 'Где ты их посл+едний раз в+идел?', en: 'Where did you last see them?', de: 'Wo hast du sie zuletzt gesehen?' },
      { speaker: 'Дедушка', t: 'Не {{п+омню|ru-w5-pomnit}}. Я чит+ал, пот+ом {{спал|ru-w5-spat}}, пот+ом {{чин+ил|ru-w5-chinit}} р+адио.', en: 'I don’t remember. I was reading, then sleeping, then fixing the radio.', de: 'Ich weiß es nicht mehr. Ich habe gelesen, dann geschlafen, dann das Radio repariert.' },
      { speaker: 'Внучка', t: 'В холод+ильнике ты смотр+ел?', en: 'Did you look in the fridge?', de: 'Hast du im Kühlschrank nachgesehen?' },
      { speaker: 'Дедушка', t: 'Не {{см+ейся|ru-w5-smeyatsya}}! Хот+я подожд+и… Там я в пр+ошлый раз {{нашёл|ru-w5-nahodit}} телеф+он.', en: 'Don’t laugh! Although wait… that’s where I found the phone last time.', de: 'Lach nicht! Obwohl, warte … Dort habe ich letztes Mal das Telefon gefunden.' },
      { speaker: 'Внучка', t: 'Д+еда, не {{б+ойся|ru-w5-boyatsya}}, он+и у теб+я на голов+е.', en: 'Grandad, don’t worry, they’re on your head.', de: 'Opa, keine Angst, sie sitzt auf deinem Kopf.' }
    ],
    questions: [
      { q: 'Что д+елал д+едушка п+осле сна?', options: ['Разгов+аривал по телеф+ону.', 'Чит+ал кн+игу.', 'Чин+ил р+адио.'], answer: 2, ref: 2 },
      { q: 'Что д+едушка нашёл в холод+ильнике в пр+ошлый раз?', options: ['Очк+и.', 'Р+адио.', 'Телеф+он.'], answer: 2, ref: 4 },
      { q: 'Где очк+и?', options: ['У нег+о на голов+е.', 'У вн+учки в карм+ане.', 'В холод+ильнике.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-city', tab: 'words', topic: 'city', level: 'A2', kind: 'dialogue', short: true,
    title: { ru: 'Как пройт+и к муз+ею?', en: 'How do I get to the museum?', de: 'Wie komme ich zum Museum?' },
    sentences: [
      { speaker: 'Туристка', t: 'Извин+ите, я {{заблуд+илась|ru-w5-zabluditsya}}. Как пройт+и к муз+ею?', en: 'Excuse me, I’m lost. How do I get to the museum?', de: 'Entschuldigung, ich habe mich verlaufen. Wie komme ich zum Museum?' },
      { speaker: 'Прохожий', t: 'Ид+ите {{пр+ямо|ru-w5-pryamo}} до {{светоф+ора|ru-w5-svetofor}}, пот+ом {{напр+аво|ru-w5-napravo}}. Там б+удет {{мост|ru-w5-most}}.', en: 'Go straight on to the traffic lights, then right. You’ll see a bridge.', de: 'Gehen Sie geradeaus bis zur Ampel, dann rechts. Dort ist eine Brücke.' },
      { speaker: 'Туристка', t: 'А +это {{далек+о|ru-w5-daleko}}?', en: 'Is it far?', de: 'Ist das weit?' },
      { speaker: 'Прохожий', t: 'Мин+ут д+есять. За мост+ом {{пл+ощадь|ru-w5-ploschad}}, и муз+ей {{р+ядом|ru-w5-ryadom}}.', en: 'About ten minutes. Behind the bridge there’s a square, and the museum is right there.', de: 'Etwa zehn Minuten. Hinter der Brücke liegt ein Platz, und das Museum ist gleich daneben.' },
      { speaker: 'Туристка', t: 'Спас+ибо! Вы так хорош+о зн+аете г+ород.', en: 'Thank you! You know the town so well.', de: 'Danke! Sie kennen die Stadt so gut.' },
      { speaker: 'Прохожий', t: 'Ещё бы! Я сам ищ+у +этот муз+ей с утр+а.', en: 'I should think so! I’ve been looking for that museum since this morning myself.', de: 'Kein Wunder! Ich suche dieses Museum selbst seit heute Morgen.' }
    ],
    questions: [
      { q: 'Куд+а н+адо поверн+уть у светоф+ора?', options: ['Напр+аво.', 'Нал+ево.', 'Никуд+а, н+ужно идт+и пр+ямо.'], answer: 0, ref: 1 },
      { q: 'Где нах+одится муз+ей?', options: ['Р+ядом с пл+ощадью.', 'У светоф+ора.', 'П+еред мост+ом.'], answer: 0, ref: 3 },
      { q: 'Почем+у прох+ожий хорош+о зн+ает дор+огу?', options: ['Он раб+отает в +этом муз+ее г+идом.', 'Он сам д+олго +ищет муз+ей.', 'Он живёт на +этой пл+ощади.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-words-nature', tab: 'words', topic: 'nature', level: 'A2', kind: 'dialogue', short: true,
    title: { ru: 'Пог+ода на выходн+ые', en: 'Weekend weather', de: 'Wetter fürs Wochenende' },
    sentences: [
      { speaker: 'Юля', t: 'Как+ая сег+одня {{пог+ода|ru-w5-pogoda}}? Мы +едем на {{+озеро|ru-w5-ozero}} +или нет?', en: 'What’s the weather like today? Are we going to the lake or not?', de: 'Wie ist das Wetter heute? Fahren wir zum See oder nicht?' },
      { speaker: 'Миша', t: 'В телеф+оне {{с+олнце|ru-w5-solntse}}.', en: 'The phone says sun.', de: 'Laut Handy scheint die Sonne.' },
      { speaker: 'Юля', t: 'А за окн+ом {{дождь|ru-w5-dozhd}} и {{в+етер|ru-w5-veter}}.', en: 'And outside it’s rainy and windy.', de: 'Und draußen ist es regnerisch und windig.' },
      { speaker: 'Миша', t: 'Стр+анно. Подожд+и, +это пог+ода в С+очи.', en: 'Strange. Wait, that’s the weather in Sochi.', de: 'Komisch. Warte, das ist das Wetter in Sotschi.' },
      { speaker: 'Юля', t: 'Тогд+а ост+анемся д+ома. {{Х+олодно|ru-w5-holodno}}, и {{соб+ака|ru-w5-sobaka}} не х+очет выход+ить.', en: 'Then let’s stay at home. It’s cold, and the dog doesn’t want to go out.', de: 'Dann bleiben wir zu Hause. Es ist kalt, und der Hund will nicht raus.' },
      { speaker: 'Миша', t: '+Или по+едем в С+очи. Там {{тепл+о|ru-w5-teplo}}.', en: 'Or let’s go to Sochi. It’s warm there.', de: 'Oder wir fahren nach Sotschi. Dort ist es warm.' }
    ],
    questions: [
      { q: 'Куд+а +Юля и М+иша хот+ели по+ехать снач+ала?', options: ['К друзь+ям в г+ород.', 'На +озеро.', 'К м+орю в С+очи.'], answer: 1, ref: 0 },
      { q: 'Как+ая пог+ода на с+амом д+еле?', options: ['Св+етит с+олнце.', 'Идёт дождь.', 'Идёт снег.'], answer: 1, ref: 2 },
      { q: 'Почем+у М+иша ош+ибся?', options: ['Он смотр+ел пог+оду друг+ого г+орода.', 'Он пов+ерил соб+аке.', 'Он не посмотр+ел в телеф+он.'], answer: 0, ref: 3 }
    ]
  },
  {
    id: 'ru-sd-words-clothes', tab: 'words', topic: 'clothes', level: 'A2', kind: 'dialogue', short: true,
    title: { ru: 'Как+ую руб+ашку над+еть?', en: 'Which shirt should I wear?', de: 'Welches Hemd soll ich anziehen?' },
    sentences: [
      { speaker: 'Артём', t: 'У мен+я встр+еча. Что над+еть: б+елую {{руб+ашку|ru-w5-rubashka}} +или с+инюю?', en: 'I’ve got a meeting. What should I wear: the white shirt or the blue one?', de: 'Ich habe einen Termin. Was soll ich anziehen: das weiße Hemd oder das blaue?' },
      { speaker: 'Света', t: 'Б+елую. И {{пальт+о|ru-w5-palto}}, а не {{к+уртку|ru-w5-kurtka}}: он+о {{крас+ивое|ru-w5-krasivyy}}.', en: 'The white one. And the coat, not the jacket: it looks good.', de: 'Das weiße. Und den Mantel, nicht die Jacke: Der ist schön.' },
      { speaker: 'Артём', t: 'А {{ш+апку|ru-w5-shapka}} н+ужно?', en: 'Do I need a hat?', de: 'Brauche ich eine Mütze?' },
      { speaker: 'Света', t: 'Н+ужно. И возьм+и {{зонт|ru-w5-zont}}, б+удет дождь.', en: 'Yes. And take an umbrella, it’s going to rain.', de: 'Ja. Und nimm einen Schirm mit, es wird regnen.' },
      { speaker: 'Артём', t: 'Всё, я гот+ов. Как я в+ыгляжу?', en: 'Right, I’m ready. How do I look?', de: 'So, ich bin fertig. Wie sehe ich aus?' },
      { speaker: 'Света', t: 'Отл+ично. Т+олько {{бот+инки|ru-w5-botinki}} р+азные: од+ин чёрный, друг+ой кор+ичневый.', en: 'Great. But your shoes don’t match: one is black, the other brown.', de: 'Super. Nur die Schuhe sind verschieden: einer schwarz, der andere braun.' }
    ],
    questions: [
      { q: 'Как+ую руб+ашку сов+етует Св+ета?', options: ['С+инюю.', 'Чёрную.', 'Б+елую.'], answer: 2, ref: 1 },
      { q: 'Зач+ем н+ужен зонт?', options: ['На +улице ж+арко и с+олнечно.', 'Б+удет дождь.', 'Зонт подх+одит к пальт+о.'], answer: 1, ref: 3 },
      { q: 'Что не так с од+еждой Артёма?', options: ['На нём р+азные бот+инки.', 'Он заб+ыл пальт+о.', 'Руб+ашка гр+язная.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-opinion', tab: 'chunks', topic: 'opinion', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Рем+онт +или м+оре', en: 'Renovation or the sea', de: 'Renovieren oder ans Meer' },
    sentences: [
      { speaker: 'Инна', t: '{{По-моем+у|ru-ch-po-moemu}}, н+адо снач+ала сд+елать рем+онт, а пот+ом +ехать на м+оре.', en: 'In my opinion we should do the renovation first and then go to the seaside.', de: 'Meiner Meinung nach sollten wir erst renovieren und dann ans Meer fahren.' },
      { speaker: 'Марк', t: '{{Мне к+ажется, что|ru-ch-mne-kazhetsya}} рем+онт никогд+а не зак+ончится.', en: 'I think the renovation will never end.', de: 'Ich glaube, die Renovierung wird nie fertig.' },
      { speaker: 'Инна', t: '{{С одн+ой сторон+ы|ru-ch-s-odnoy-storony}}, ты прав. С друг+ой сторон+ы, у нас в в+анной нет дв+ери.', en: 'On the one hand, you’re right. On the other hand, our bathroom has no door.', de: 'Einerseits hast du recht. Andererseits hat unser Bad keine Tür.' },
      { speaker: 'Марк', t: '{{Ст+оит уч+итывать, что|ru-ch-w2-imeet-smysl-uchityvat}} без дв+ери мы живём уж+е три г+ода.', en: 'It’s worth bearing in mind that we’ve been living without a door for three years.', de: 'Man muss bedenken, dass wir schon seit drei Jahren ohne Tür leben.' },
      { speaker: 'Инна', t: '{{+Если ч+естно, я д+умаю, что|ru-ch2-esli-chestno}} в +этом и пробл+ема.', en: 'To be honest, I think that’s exactly the problem.', de: 'Ehrlich gesagt denke ich, dass genau das das Problem ist.' },
      { speaker: 'Марк', t: 'Хорош+о, компром+исс: +едем на м+оре и прив+озим отт+уда дверь.', en: 'All right, a compromise: we go to the seaside and bring back a door.', de: 'Gut, ein Kompromiss: Wir fahren ans Meer und bringen von dort eine Tür mit.' }
    ],
    questions: [
      { q: 'Почем+у Марк не х+очет начин+ать рем+онт?', options: ['У них нет д+енег на рем+онт.', 'Он счит+ает, что в кварт+ире и так крас+иво.', 'Он д+умает, что рем+онт никогд+а не к+ончится.'], answer: 2, ref: 1 },
      { q: 'Чег+о не хват+ает в кварт+ире?', options: ['Дв+ери в в+анную.', 'Окн+а на к+ухне.', 'Св+ета в корид+оре.'], answer: 0, ref: 2 },
      { q: 'Что предлаг+ает Марк в конц+е?', options: ['Подожд+ать ещё три г+ода.', 'По+ехать на м+оре и куп+ить там дверь.', 'Ост+аться д+ома и сд+елать рем+онт.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-agree', tab: 'chunks', topic: 'agree', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Почт+и согл+асие', en: 'Almost in agreement', de: 'Fast einig' },
    sentences: [
      { speaker: 'Начальница', t: 'Предлаг+аю провод+ить совещ+ания ст+оя. Так он+и б+удут кор+оче.', en: 'I suggest holding meetings standing up. That will make them shorter.', de: 'Ich schlage vor, Besprechungen im Stehen abzuhalten. Dann sind sie kürzer.' },
      { speaker: 'Борис', t: '{{+Это звуч+ит лог+ично|ru-ch3-eto-logichno}}.', en: 'That sounds logical.', de: 'Das klingt logisch.' },
      { speaker: 'Вера', t: '{{В ц+елом да, но с одн+ой огов+оркой|ru-ch-w2-soglashus-s-ogovorkoy}}: у мен+я бол+ит кол+ено.', en: 'On the whole yes, but with one reservation: my knee hurts.', de: 'Im Großen und Ganzen ja, aber mit einer Einschränkung: Mein Knie tut weh.' },
      { speaker: 'Начальница', t: '{{Тут ты прав+а|ru-ch-ty-prav}}. В+ера м+ожет сид+еть.', en: 'You’re right there. Vera can sit.', de: 'Da hast du recht. Wera darf sitzen.' },
      { speaker: 'Борис', t: '{{Я согл+асен с ц+елью, но не с м+етодом|ru-content26-ch-aim-method}}: л+учше пр+осто отмен+ить полов+ину встреч.', en: 'I agree with the goal but not with the method: it would be better simply to cancel half the meetings.', de: 'Mit dem Ziel bin ich einverstanden, aber nicht mit der Methode: Besser streichen wir einfach die Hälfte der Termine.' },
      { speaker: 'Начальница', t: '{{С +этим тр+удно посп+орить|ru-content26-ch-hard-to-argue}}. Дав+айте соберёмся в четв+ерг и +это обс+удим.', en: 'It’s hard to argue with that. Let’s meet on Thursday and discuss it.', de: 'Dagegen lässt sich schwer etwas sagen. Treffen wir uns am Donnerstag und besprechen das.' }
    ],
    questions: [
      { q: 'Зач+ем нач+альница х+очет совещ+ания ст+оя?', options: ['Чт+обы он+и шли быстр+ее.', 'Чт+обы сотр+удники б+ольше дв+игались.', 'В перегов+орной не хват+ает ст+ульев.'], answer: 0, ref: 0 },
      { q: 'Почем+у В+ере м+ожно сид+еть?', options: ['Он+а раб+отает из д+ома.', 'Он+а п+ишет проток+ол.', 'У неё бол+ит ног+а.'], answer: 2, ref: [2, 3] },
      { q: 'Что смешн+ого в посл+едней р+еплике?', options: ['Нач+альница заб+ыла, что предлаг+ала Бор+ис.', 'О сокращ+ении встреч б+удут говор+ить на ещё одн+ой встр+ече.', 'В четв+ерг +офис закр+ыт.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-clarify', tab: 'chunks', topic: 'clarify', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Гот+ова на днях', en: 'Ready any day now', de: 'Fertig in den nächsten Tagen' },
    sentences: [
      { speaker: 'Мастер', t: 'Маш+ина б+удет гот+ова «на днях».', en: 'The car will be ready “any day now”.', de: 'Das Auto ist „in den nächsten Tagen“ fertig.' },
      { speaker: 'Клиентка', t: '{{Что вы им+еете в вид+у|ru-ch-imeete-v-vidu}}? З+автра?', en: 'What do you mean? Tomorrow?', de: 'Was meinen Sie damit? Morgen?' },
      { speaker: 'Мастер', t: 'З+автра +или не з+автра. Н+ужно подожд+ать дет+аль.', en: 'Tomorrow or not tomorrow. We have to wait for a part.', de: 'Morgen oder nicht morgen. Wir müssen auf ein Teil warten.' },
      { speaker: 'Клиентка', t: '{{Пр+авильно ли я поним+аю, что|ru-ch-pravilno-ponimayu}} вы её ещё не заказ+али?', en: 'Do I understand correctly that you haven’t ordered it yet?', de: 'Verstehe ich richtig, dass Sie es noch gar nicht bestellt haben?' },
      { speaker: 'Мастер', t: 'Заказ+али! Почт+и. {{Повтор+ите, пож+алуйста|ru-ch-povtorite}}, как+ая у вас маш+ина?', en: 'We have! Almost. Could you say again what car you have?', de: 'Doch! Fast. Sagen Sie bitte noch einmal, was für ein Auto haben Sie?' },
      { speaker: 'Клиентка', t: 'С+иняя. Он+а сто+ит пр+ямо за в+ами.', en: 'A blue one. It’s right behind you.', de: 'Ein blaues. Es steht direkt hinter Ihnen.' }
    ],
    questions: [
      { q: 'Чег+о ждёт м+астер?', options: ['Н+овой дет+али.', 'Опл+аты за рем+онт.', 'Звонк+а друг+ого кли+ента.'], answer: 0, ref: 2 },
      { q: 'Что понял+а кли+ентка?', options: ['Маш+ина уж+е гот+ова.', 'Дет+аль ещё не зак+азана.', 'М+астер зн+ает маш+ину +очень хорош+о.'], answer: 1, ref: [3, 4] },
      { q: 'Где сейч+ас маш+ина?', options: ['В друг+ом г+ороде.', 'Д+ома у кли+ентки.', 'В мастерск+ой, р+ядом с м+астером.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-phone', tab: 'chunks', topic: 'phone', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Вы не туд+а поп+али', en: 'You have the wrong number', de: 'Falsch verbunden' },
    sentences: [
      { speaker: 'Мужчина', t: 'Алл+о, {{я звон+ю по п+оводу|ru-ch2-zvonyu-po-povodu}} кот+а.', en: 'Hello, I’m calling about the cat.', de: 'Hallo, ich rufe wegen des Katers an.' },
      { speaker: 'Женщина', t: '{{Вы не туд+а поп+али|ru-ch-ne-tuda}}. +Это стоматол+огия.', en: 'You have the wrong number. This is a dental surgery.', de: 'Sie sind falsch verbunden. Hier ist eine Zahnarztpraxis.' },
      { speaker: 'Мужчина', t: '{{Вас пл+охо сл+ышно|ru-ch-ploho-slyshno}}. Он с+ерый, с б+елыми л+апами!', en: 'I can hardly hear you. He’s grey with white paws!', de: 'Ich höre Sie schlecht. Er ist grau mit weißen Pfoten!' },
      { speaker: 'Женщина', t: 'С б+елыми л+апами? {{Остав+айтесь, пож+алуйста, на л+инии|ru-content26-ch-stay-line}}. Он сид+ит у нас в кр+есле.', en: 'With white paws? Please hold the line. He’s sitting in our chair.', de: 'Mit weißen Pfoten? Bleiben Sie bitte am Apparat. Er sitzt bei uns im Behandlungsstuhl.' },
      { speaker: 'Мужчина', t: 'Зн+ачит, я поп+ал пр+авильно! Я сейч+ас при+еду.', en: 'So I did get the right number! I’ll come right away.', de: 'Dann bin ich ja doch richtig! Ich komme sofort.' },
      { speaker: 'Женщина', t: 'Приезж+айте. Т+олько он зап+исан на три час+а, а сейч+ас два.', en: 'Do come. Only his appointment is at three, and it’s two now.', de: 'Kommen Sie. Nur hat er erst um drei einen Termin, und jetzt ist es zwei.' }
    ],
    questions: [
      { q: 'Куд+а поп+ал мужч+ина?', options: ['К ветерин+ару.', 'К зубн+ому врач+у.', 'В магаз+ин для жив+отных.'], answer: 1, ref: 1 },
      { q: 'Почем+у ж+енщина не пов+есила тр+убку?', options: ['Он+а узн+ала кот+а по опис+анию.', 'Он+а пл+охо сл+ышала и не понял+а.', 'Он+а хот+ела запис+ать мужч+ину на приём.'], answer: 0, ref: 3 },
      { q: 'Где кот?', options: ['Д+ома у мужч+ины.', 'На +улице п+еред кл+иникой.', 'В кр+есле у стомат+олога.'], answer: 2, ref: 3 }
    ]
  },
  {
    id: 'ru-sd-chunks-it-standup', tab: 'chunks', topic: 'it_standup', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Утр+енняя планёрка', en: 'Morning stand-up', de: 'Stand-up am Morgen' },
    sentences: [
      { speaker: 'Лена', t: '{{Вчер+а я заним+алась|ru-ch-vchera-zanimalsya}} п+оиском. {{Сег+одня план+ирую|ru-ch-segodnya-planiruyu}} зак+ончить т+есты.', en: 'Yesterday I worked on the search. Today I plan to finish the tests.', de: 'Gestern habe ich an der Suche gearbeitet. Heute will ich die Tests abschließen.' },
      { speaker: 'Дима', t: '{{У мен+я бл+окер|ru-ch-bloker}}: нет д+оступа к с+ерверу. {{Жду подтвержд+ения от|ru-content26-ch-waiting-confirmation}} администр+атора.', en: 'I have a blocker: no access to the server. I’m waiting for confirmation from the administrator.', de: 'Ich habe einen Blocker: keinen Zugriff auf den Server. Ich warte auf die Bestätigung vom Administrator.' },
      { speaker: 'Тимлид', t: 'Как давн+о?', en: 'Since when?', de: 'Seit wann?' },
      { speaker: 'Дима', t: 'С понед+ельника. Он не отвеч+ает на п+исьма.', en: 'Since Monday. He isn’t answering emails.', de: 'Seit Montag. Er antwortet nicht auf E-Mails.' },
      { speaker: 'Паша', t: 'Извин+ите, администр+атор — +это я. {{Бл+океров у мен+я нет|ru-ch3-blokery-net}}, но и д+оступа к п+очте т+оже.', en: 'Sorry, the administrator is me. I have no blockers, but no access to my email either.', de: 'Entschuldigung, der Administrator bin ich. Blocker habe ich keine, aber auch keinen Zugriff auf meine E-Mails.' },
      { speaker: 'Тимлид', t: 'Прекр+асно. С+ядьте р+ядом и реш+ите всё г+олосом.', en: 'Wonderful. Sit next to each other and sort it out by talking.', de: 'Wunderbar. Setzt euch nebeneinander und klärt das mündlich.' }
    ],
    questions: [
      { q: 'Чем сег+одня заним+ается Л+ена?', options: ['Настр+ойкой с+ервера.', 'Т+естами.', 'П+оиском н+ового администр+атора.'], answer: 1, ref: 0 },
      { q: 'Почем+у Д+има не м+ожет раб+отать?', options: ['Он не зн+ает, что ем+у д+елать.', 'Он бол+еет с понед+ельника.', 'Он ждёт д+оступа к с+ерверу.'], answer: 2, ref: 1 },
      { q: 'Почем+у П+аша не отвеч+ал на п+исьма?', options: ['Он об+иделся на Д+иму.', 'Он был в +отпуске до сег+одня.', 'Он сам не мог откр+ыть п+очту.'], answer: 2, ref: 4 }
    ]
  },
  {
    id: 'ru-sd-chunks-complain', tab: 'chunks', topic: 'complain', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Ж+алоба на тишин+у', en: 'A complaint about silence', de: 'Beschwerde über die Stille' },
    sentences: [
      { speaker: 'Гость', t: '{{Я хоч+у пож+аловаться на|ru-ch-hochu-pozhalovatsya}} мой н+омер. Там сл+ишком т+ихо.', en: 'I want to complain about my room. It’s too quiet.', de: 'Ich möchte mich über mein Zimmer beschweren. Es ist zu still.' },
      { speaker: 'Администратор', t: 'Прост+ите, т+ихо? Об+ычно ж+алуются на шум.', en: 'Sorry, quiet? People usually complain about noise.', de: 'Verzeihung, still? Normalerweise beschwert man sich über Lärm.' },
      { speaker: 'Гость', t: 'В рекл+аме б+ыло нап+исано: «заснёте под шум м+оря». {{+Это не соотв+етствует н+ашим договорённостям|ru-ch-w2-eto-ne-sootvetstvuet}}.', en: 'The advert said: “fall asleep to the sound of the sea”. This is not what we agreed.', de: 'In der Werbung stand: „Einschlafen beim Rauschen des Meeres“. Das entspricht nicht unserer Vereinbarung.' },
      { speaker: 'Администратор', t: 'Сег+одня нет волн. Мы, к сожал+ению, на них не вли+яем.', en: 'There are no waves today. Unfortunately, we have no influence on them.', de: 'Heute gibt es keine Wellen. Darauf haben wir leider keinen Einfluss.' },
      { speaker: 'Гость', t: '{{+Это непри+емлемо|ru-ch-tak-ne-goditsya}}. {{Я хоч+у верн+уть д+еньги|ru-ch-vernut-dengi}}.', en: 'This is unacceptable. I want my money back.', de: 'Das ist inakzeptabel. Ich möchte mein Geld zurück.' },
      { speaker: 'Администратор', t: 'Мог+у предлож+ить н+омер над к+ухней. Там шум+ит всю ночь, и беспл+атно.', en: 'I can offer you a room above the kitchen. It’s noisy all night there, and free of charge.', de: 'Ich kann Ihnen ein Zimmer über der Küche anbieten. Da rauscht es die ganze Nacht, und zwar kostenlos.' }
    ],
    questions: [
      { q: 'На что ж+алуется гость?', options: ['За стен+ой гр+омко игр+ает м+узыка.', 'Из окн+а не в+идно м+оря.', 'В н+омере не сл+ышно м+оря.'], answer: 2, ref: [0, 2] },
      { q: 'Почем+у м+оре т+ихое?', options: ['В н+омере закр+ыты +окна.', 'Гост+иница сто+ит далек+о от б+ерега.', 'Нет волн.'], answer: 2, ref: 3 },
      { q: 'Что предлаг+ает администр+атор?', options: ['Друг+ой, ш+умный н+омер.', 'Верн+уть все д+еньги ср+азу.', 'Беспл+атный +ужин в рестор+ане.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-problem', tab: 'chunks', topic: 'problem', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'У мен+я не раб+отает л+ампа', en: 'My lamp isn’t working', de: 'Meine Lampe geht nicht' },
    sentences: [
      { speaker: 'Бабушка', t: 'Алл+о, {{у мен+я не раб+отает|ru-ch-ne-rabotaet}} л+ампа. {{Я уж+е перепр+обовала всё|ru-ch2-pereproboval}}.', en: 'Hello, my lamp isn’t working. I’ve already tried everything.', de: 'Hallo, meine Lampe geht nicht. Ich habe schon alles ausprobiert.' },
      { speaker: 'Внук', t: 'Л+ампочку мен+яла?', en: 'Did you change the bulb?', de: 'Hast du die Birne gewechselt?' },
      { speaker: 'Бабушка', t: 'Мен+яла. {{Подскаж+и, пож+алуйста, что д+елать|ru-ch-chto-delat}}, +если и н+овая не гор+ит?', en: 'I did. Tell me, please, what should I do if the new one doesn’t light up either?', de: 'Ja. Sag mir bitte, was ich tun soll, wenn auch die neue nicht leuchtet.' },
      { speaker: 'Внук', t: 'А друг+ие л+ампы гор+ят?', en: 'Are the other lamps working?', de: 'Brennen die anderen Lampen?' },
      { speaker: 'Бабушка', t: 'Нет. И телев+изор не раб+отает, и холод+ильник молч+ит.', en: 'No. And the television isn’t working, and the fridge is silent.', de: 'Nein. Und der Fernseher geht nicht, und der Kühlschrank ist still.' },
      { speaker: 'Внук', t: 'Б+абушка, у теб+я во всём д+оме нет св+ета. Посмотр+и в окн+о.', en: 'Grandma, the power is off in your whole building. Look out of the window.', de: 'Oma, bei dir ist im ganzen Haus der Strom weg. Schau aus dem Fenster.' }
    ],
    questions: [
      { q: 'Что б+абушка уж+е сд+елала?', options: ['Помен+яла л+ампочку.', 'Куп+ила н+овую л+ампу.', 'Позвал+а м+астера.'], answer: 0, ref: [1, 2] },
      { q: 'Что ещё не раб+отает?', options: ['Холод+ильник и телев+изор.', 'Телеф+он и р+адио.', 'Т+олько одн+а л+ампа в к+омнате.'], answer: 0, ref: 4 },
      { q: 'В чём прич+ина?', options: ['Н+овая л+ампочка слом+алась.', 'В д+оме нет электр+ичества.', 'Л+ампа +очень ст+арая.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-appointments', tab: 'chunks', topic: 'appointments', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'З+апись к парикм+ахеру', en: 'An appointment at the hairdresser’s', de: 'Ein Termin beim Friseur' },
    sentences: [
      { speaker: 'Клиент', t: '{{Я хоч+у запис+аться к|ru-ch-zapisatsya}} Мар+ине на п+ятницу.', en: 'I’d like to make an appointment with Marina for Friday.', de: 'Ich möchte einen Termin bei Marina für Freitag.' },
      { speaker: 'Администратор', t: '{{Вам уд+обно|ru-ch-vam-udobno}} в п+ятницу в три?', en: 'Would Friday at three suit you?', de: 'Passt Ihnen Freitag um drei?' },
      { speaker: 'Клиент', t: '{{Я бо+юсь, что не смог+у прийт+и|ru-ch2-boyus-ne-smogu}} в три. {{М+ожно ли сдв+инуть встр+ечу|ru-content26-ch-earlier}} на час р+аньше?', en: 'I’m afraid I can’t come at three. Could we move it an hour earlier?', de: 'Ich fürchte, um drei kann ich nicht. Ginge es eine Stunde früher?' },
      { speaker: 'Администратор', t: 'В два з+анято. {{Как+ой друг+ой день вам бы подошёл|ru-ch3-kakoy-slot}}?', en: 'Two o’clock is taken. What other day would suit you?', de: 'Um zwei ist belegt. Welcher andere Tag würde Ihnen passen?' },
      { speaker: 'Клиент', t: 'Никак+ой. В субб+оту у мен+я св+адьба.', en: 'None. I’m getting married on Saturday.', de: 'Keiner. Am Samstag heirate ich.' },
      { speaker: 'Администратор', t: 'Тогд+а приход+ите в два. Кли+ент на два — +это мой муж, он подождёт.', en: 'Then come at two. The two o’clock client is my husband, he can wait.', de: 'Dann kommen Sie um zwei. Der Kunde um zwei ist mein Mann, der kann warten.' }
    ],
    questions: [
      { q: 'Почем+у кли+ент не м+ожет в+ыбрать друг+ой день?', options: ['Он уезж+ает в командир+овку.', 'В субб+оту он ж+енится.', 'Мар+ина ух+одит в +отпуск.'], answer: 1, ref: 4 },
      { q: 'Как+ое вр+емя б+ыло з+анято?', options: ['Вся п+ятница.', 'Два час+а.', 'Три час+а.'], answer: 1, ref: 3 },
      { q: 'Кто уст+упит своё м+есто?', options: ['Муж администр+атора.', 'Нев+еста кли+ента.', 'Парикм+ахер Мар+ина.'], answer: 0, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-email', tab: 'chunks', topic: 'email', level: 'B2', kind: 'text', short: true,
    title: { ru: 'Письм+о без влож+ения', en: 'An email without an attachment', de: 'Eine E-Mail ohne Anhang' },
    sentences: [
      { t: '{{Здр+авствуйте|ru-ch-zdravstvuyte}}, Ир+ина П+авловна!', en: 'Dear Irina Pavlovna,', de: 'Guten Tag, Irina Pawlowna,' },
      { t: '{{В продолж+ение н+ашего разгов+ора направл+яю|ru-content26-ch-following}} догов+ор. {{Прош+у подтверд+ить получ+ение письм+а|ru-ch2-podtverdit-poluchenie}}.', en: 'Further to our conversation, I am sending the contract. Please confirm receipt of this email.', de: 'im Anschluss an unser Gespräch sende ich Ihnen den Vertrag. Bitte bestätigen Sie den Erhalt dieser E-Mail.' },
      { para: true, t: 'Ир+ина П+авловна, д+обрый день ещё раз! Влож+ение я, к сожал+ению, заб+ыл.', en: 'Dear Irina Pavlovna, good afternoon again! Unfortunately, I forgot the attachment.', de: 'Guten Tag noch einmal, Irina Pawlowna! Den Anhang habe ich leider vergessen.' },
      { t: '{{Во влож+ении|ru-ch-vo-vlozhenii}} — докум+ент. {{+Если возн+икнут вопр+осы, пож+алуйста, пиш+ите|ru-ch3-esli-vozniknut-voprosy}}.', en: 'The document is attached. If you have any questions, please write to me.', de: 'Im Anhang finden Sie das Dokument. Bei Fragen schreiben Sie mir bitte.' },
      { para: true, t: 'Ир+ина П+авловна, прош+у не открыв+ать пред+ыдущий файл: +это рец+епт пирог+а мо+ей м+амы.', en: 'Dear Irina Pavlovna, please do not open the previous file: it is my mother’s pie recipe.', de: 'Irina Pawlowna, bitte öffnen Sie die vorige Datei nicht: Es ist das Kuchenrezept meiner Mutter.' },
      { t: '{{Зар+анее благодар+ю|ru-ch3-zaranee-blagodaryu}} за поним+ание. {{С уваж+ением|ru-ch-s-uvazheniem}}, Ден+ис Ковалёв', en: 'Thank you in advance for your understanding. Kind regards, Denis Kovalev', de: 'Vielen Dank im Voraus für Ihr Verständnis. Mit freundlichen Grüßen, Denis Kowaljow' }
    ],
    questions: [
      { q: 'Чег+о не хват+ало в п+ервом письм+е?', options: ['+Имени получ+ателя.', 'Пр+осьбы подтверд+ить получ+ение.', 'Влож+ения.'], answer: 2, ref: [1, 2] },
      { q: 'Что Ден+ис присл+ал по ош+ибке?', options: ['Друг+ой догов+ор.', 'Рец+епт пирог+а.', 'Фотогр+афию м+амы.'], answer: 1, ref: 4 },
      { q: 'О чём Ден+ис пр+осит в посл+еднем письм+е?', options: ['Не открыв+ать файл.', 'Верн+уть письм+о обр+атно.', 'Б+ыстро подпис+ать докум+ент.'], answer: 0, ref: 4 }
    ]
  },
  {
    id: 'ru-sd-chunks-smalltalk', tab: 'chunks', topic: 'smalltalk', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'Разгов+ор у кофемаш+ины', en: 'A chat by the coffee machine', de: 'Plaudern an der Kaffeemaschine' },
    sentences: [
      { speaker: 'Олег', t: '{{Как провел+а выходн+ые|ru-ch-vyhodnye}}?', en: 'How was your weekend?', de: 'Wie war dein Wochenende?' },
      { speaker: 'Нина', t: 'Отл+ично, +оба дня спал+а. А ты?', en: 'Great, I slept through both days. And you?', de: 'Super, ich habe beide Tage geschlafen. Und du?' },
      { speaker: 'Олег', t: 'А я +оба дня собир+ал кров+ать. {{Ну и пог+ода сег+одня|ru-ch-pogoda}}!', en: 'And I spent both days putting a bed together. What awful weather today!', de: 'Und ich habe beide Tage ein Bett zusammengebaut. Was für ein Wetter heute!' },
      { speaker: 'Нина', t: 'Уж+асная. {{Как+ие пл+аны на выходн+ые|ru-ch2-plany-vyhodnye}}?', en: 'Terrible. Any plans for the weekend?', de: 'Schrecklich. Was hast du am Wochenende vor?' },
      { speaker: 'Олег', t: 'Сег+одня же понед+ельник!', en: 'But it’s only Monday!', de: 'Heute ist doch erst Montag!' },
      { speaker: 'Нина', t: 'Вот +именно. Н+адо о чём-то мечт+ать. {{Я пошл+а за к+офе — теб+е взять|ru-ch3-budesh-kofe}}?', en: 'Exactly. One has to dream about something. I’m going for coffee — shall I get you one?', de: 'Eben. Von irgendetwas muss man ja träumen. Ich hole Kaffee — soll ich dir einen mitbringen?' }
    ],
    questions: [
      { q: 'Что д+елала Н+ина на выходн+ых?', options: ['Собир+ала кров+ать.', 'Гул+яла под дождём.', 'Спал+а.'], answer: 2, ref: 1 },
      { q: 'Как+ой сег+одня день?', options: ['Понед+ельник.', 'Воскрес+енье.', 'П+ятница.'], answer: 0, ref: 4 },
      { q: 'Почем+у Н+ина уж+е говор+ит о выходн+ых?', options: ['Он+а переп+утала дни нед+ели.', 'Ей х+очется мечт+ать о хор+ошем.', 'Он+а уезж+ает в +отпуск.'], answer: 1, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-it-bug', tab: 'chunks', topic: 'it_bug', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Баг, кот+орый л+юбит об+ед', en: 'The bug that loves lunch', de: 'Der Bug, der die Mittagspause liebt' },
    sentences: [
      { speaker: 'Тестировщица', t: '{{Баг воспроизв+одится, когд+а|ru-ch-vosproizvodit}} на час+ах р+овно двен+адцать.', en: 'The bug occurs when the clock says exactly twelve.', de: 'Der Bug tritt auf, wenn es genau zwölf Uhr ist.' },
      { speaker: 'Разработчик', t: '{{Лок+ально всё раб+отает|ru-ch-u-menya-lokalno}}. Я пров+ерил дв+ажды.', en: 'Locally everything works. I’ve checked twice.', de: 'Lokal funktioniert alles. Ich habe es zweimal geprüft.' },
      { speaker: 'Тестировщица', t: 'Во ск+олько пров+ерил?', en: 'What time did you check?', de: 'Um wie viel Uhr hast du geprüft?' },
      { speaker: 'Разработчик', t: 'В од+иннадцать и в час. В двен+адцать я об+едаю.', en: 'At eleven and at one. At twelve I have lunch.', de: 'Um elf und um eins. Um zwölf esse ich zu Mittag.' },
      { speaker: 'Тестировщица', t: '{{В л+огах чётко в+идно, где п+адает|ru-ch3-v-logah-vidno}}: ф+ункция д+елит на ноль.', en: 'The logs clearly show where it crashes: the function divides by zero.', de: 'In den Logs sieht man deutlich, wo es abstürzt: Die Funktion teilt durch null.' },
      { speaker: 'Разработчик', t: 'Зн+ачит, сег+одня я об+едаю в час.', en: 'So today I’m having lunch at one.', de: 'Dann esse ich heute eben um eins.' }
    ],
    questions: [
      { q: 'Когд+а появл+яется ош+ибка?', options: ['В п+олдень.', 'Т+олько н+очью.', 'К+аждый час.'], answer: 0, ref: 0 },
      { q: 'Почем+у разраб+отчик её не в+идел?', options: ['Он вообщ+е ничег+о не провер+ял.', 'Он удал+ил все л+оги.', 'В +это вр+емя он об+едал.'], answer: 2, ref: 3 },
      { q: 'Что помогл+о найт+и ош+ибку?', options: ['Перезагр+узка компь+ютера.', 'Л+оги.', 'Звон+ок кли+ента.'], answer: 1, ref: 4 }
    ]
  },
  {
    id: 'ru-sd-chunks-it-help', tab: 'chunks', topic: 'it_help', level: 'B1', kind: 'dialogue', short: true,
    title: { ru: 'У теб+я есть мин+утка?', en: 'Have you got a minute?', de: 'Hast du kurz Zeit?' },
    sentences: [
      { speaker: 'Стажёр', t: '{{У теб+я есть мин+утка|ru-ch-est-minutka}}? {{Не мог+у разобр+аться с|ru-ch-ne-mogu-razobratsya}} отчётом.', en: 'Have you got a minute? I can’t work out this report.', de: 'Hast du kurz Zeit? Ich komme mit dem Bericht nicht klar.' },
      { speaker: 'Коллега', t: 'Кон+ечно. Что не получ+ается?', en: 'Of course. What’s the trouble?', de: 'Klar. Was klappt nicht?' },
      { speaker: 'Стажёр', t: 'Табл+ица пуст+ая. {{Я уж+е пр+обовал|ru-ch3-uzhe-proboval}} всё, {{но не помогл+о|ru-ch3-uzhe-proboval}}.', en: 'The table is empty. I’ve tried everything, but it didn’t help.', de: 'Die Tabelle ist leer. Ich habe schon alles versucht, aber es hat nicht geholfen.' },
      { speaker: 'Коллега', t: '{{Дав+ай на п+ару мин+ут расш+арим экр+ан|ru-ch-w2-davay-rassharim-ekran}}. Так… А фильтр ты в+идел?', en: 'Let’s share the screen for a couple of minutes. Right… have you seen the filter?', de: 'Lass uns kurz den Bildschirm teilen. So … Hast du den Filter gesehen?' },
      { speaker: 'Стажёр', t: 'Как+ой фильтр?', en: 'What filter?', de: 'Welchen Filter?' },
      { speaker: 'Коллега', t: '«Показ+ать т+олько сотр+удников по +имени Ибраг+им». Сн+имем ег+о, и всё появ+ится.', en: '“Show only employees called Ibrahim.” We’ll remove it and everything will appear.', de: '„Nur Mitarbeiter namens Ibrahim anzeigen.“ Den nehmen wir raus, und alles ist da.' }
    ],
    questions: [
      { q: 'Как+ая у стажёра пробл+ема?', options: ['В табл+ице нет д+анных.', 'Компь+ютер не включ+ается.', 'Он потер+ял отчёт.'], answer: 0, ref: 2 },
      { q: 'Почем+у табл+ица пуст+ая?', options: ['Колл+ега заб+ыл присл+ать файл.', 'В ней включён фильтр.', 'Д+анные удал+ил администр+атор.'], answer: 1, ref: [3, 5] },
      { q: 'Что сд+елает колл+ега?', options: ['Нап+ишет отчёт сам.', 'Позовёт Ибраг+има.', 'Уберёт фильтр.'], answer: 2, ref: 5 }
    ]
  },
  {
    id: 'ru-sd-chunks-it-meeting', tab: 'chunks', topic: 'it_meeting', level: 'B2', kind: 'dialogue', short: true,
    title: { ru: 'Пункт н+омер семь', en: 'Item number seven', de: 'Punkt sieben' },
    sentences: [
      { speaker: 'Ведущий', t: '{{Дав+айте подведём ит+оги|ru-ch-podvedyom-itogi}}. Мы два час+а обсужд+али цвет кн+опки.', en: 'Let’s sum up. We’ve spent two hours discussing the colour of the button.', de: 'Fassen wir zusammen. Wir haben zwei Stunden über die Farbe des Buttons gesprochen.' },
      { speaker: 'Аня', t: '{{М+ожно кор+откое дополн+ение по +этому п+ункту|ru-ch-w2-mozhno-korotko-vklinit-sya}}?', en: 'May I add something briefly on this point?', de: 'Darf ich kurz etwas zu diesem Punkt ergänzen?' },
      { speaker: 'Ведущий', t: '{{Дав+айте обс+удим +это отд+ельно|ru-ch-obsudim-otdelno}}. {{Кто возьмёт на себ+я отв+етственность за|ru-content26-ch-responsibility}} кн+опку?', en: 'Let’s discuss that separately. Who will take responsibility for the button?', de: 'Besprechen wir das separat. Wer übernimmt die Verantwortung für den Button?' },
      { speaker: 'Семён', t: 'Я. {{Предлаг+аю|ru-ch-predlagayu}} зелёный.', en: 'I will. I suggest green.', de: 'Ich. Ich schlage Grün vor.' },
      { speaker: 'Ведущий', t: 'Возраж+ений нет? Отл+ично. Что ты хот+ела доб+авить, +Аня?', en: 'No objections? Excellent. What did you want to add, Anya?', de: 'Keine Einwände? Ausgezeichnet. Was wolltest du ergänzen, Anja?' },
      { speaker: 'Аня', t: 'Что +эту кн+опку мы удал+или ещё в м+арте.', en: 'That we removed this button back in March.', de: 'Dass wir diesen Button schon im März entfernt haben.' }
    ],
    questions: [
      { q: 'Что ком+анда обсужд+ала два час+а?', options: ['Сво+и отпуск+а.', 'Цвет кн+опки.', 'План на март.'], answer: 1, ref: 0 },
      { q: 'Кто теп+ерь отвеч+ает за кн+опку?', options: ['Семён.', '+Аня.', 'Вед+ущий.'], answer: 0, ref: 3 },
      { q: 'Почем+у обсужд+ение б+ыло напр+асным?', options: ['Все заб+ыли запис+ать реш+ение.', 'Кли+енту не понр+авился зелёный цвет.', 'Кн+опки давн+о нет.'], answer: 2, ref: 5 }
    ]
  }
]);
