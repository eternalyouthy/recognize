/* Russian WORDS · core vocabulary A2–B1, part 2 (people, home, food).
 * Two original examples per card; stress marked with + before the vowel. Ids ru-w5-*. */
(function () {
  'use strict';

  GT.register({ tab: 'words', topic: 'people', items: [
    { id: 'ru-w5-chelovek', pos: 'noun', level: 'A2', t: 'челов+ек', gender: 'm', plural: 'л+юди', en: 'person, human being', de: 'der Mensch, die Person',
      examples: [
        { t: 'Он хор+оший [[челов+ек]], т+олько не дав+ай ем+у петь.', en: 'He’s a good person, just don’t let him sing.', de: 'Er ist ein guter Mensch, lass ihn nur nicht singen.' },
        { t: 'В лифт помест+ится ещё од+ин [[челов+ек]].', en: 'There’s room for one more person in the lift.', de: 'In den Aufzug passt noch eine Person.' }
      ] },
    { id: 'ru-w5-rebyonok', pos: 'noun', level: 'A2', t: 'ребёнок', gender: 'm', plural: 'д+ети', en: 'child', de: 'das Kind',
      examples: [
        { t: '[[Ребёнок]] съел суп и потр+ебовал нагр+аду.', en: 'The child ate his soup and demanded a reward.', de: 'Das Kind aß die Suppe auf und verlangte eine Belohnung.' },
        { t: 'У них тр+ое [[дет+ей]] и од+ин +очень терпел+ивый кот.', en: 'They have three children and one very patient cat.', de: 'Sie haben drei Kinder und einen sehr geduldigen Kater.' }
      ] },
    { id: 'ru-w5-mama', pos: 'noun', level: 'A2', t: 'м+ама', gender: 'f', plural: 'м+амы', en: 'mum, mom', de: 'die Mama',
      examples: [
        { t: '[[М+ама]] звон+ит и спр+ашивает, над+ел ли я ш+апку.', en: 'Mum calls to ask whether I’ve put my hat on.', de: 'Mama ruft an und fragt, ob ich eine Mütze aufgesetzt habe.' },
        { t: 'По воскрес+еньям мы об+едаем у [[м+амы]].', en: 'On Sundays we have lunch at Mum’s.', de: 'Sonntags essen wir bei Mama zu Mittag.' }
      ] },
    { id: 'ru-w5-papa', pos: 'noun', level: 'A2', t: 'п+апа', gender: 'm', plural: 'п+апы', en: 'dad', de: 'der Papa',
      examples: [
        { t: '[[П+апа]] не храп+ит, он «д+умает».', en: 'Dad doesn’t snore, he’s “thinking”.', de: 'Papa schnarcht nicht, er „denkt nach“.' },
        { t: 'Мы с [[п+апой]] постр+оили дом для птиц.', en: 'Dad and I built a birdhouse.', de: 'Papa und ich haben ein Vogelhaus gebaut.' }
      ] },
    { id: 'ru-w5-babushka', pos: 'noun', level: 'A2', t: 'б+абушка', gender: 'f', plural: 'б+абушки', en: 'grandmother, grandma', de: 'die Großmutter, die Oma',
      examples: [
        { t: '[[Б+абушка]] счит+ает, что я сл+ишком худ+ой. Все б+абушки так счит+ают.', en: 'Grandma thinks I’m too thin. All grandmas do.', de: 'Oma findet, ich bin zu dünn. Das finden alle Omas.' },
        { t: 'Л+етом я жил у [[б+абушки]] в дер+евне.', en: 'In summer I used to stay with my grandma in the village.', de: 'Im Sommer wohnte ich bei meiner Oma auf dem Dorf.' }
      ] },
    { id: 'ru-w5-dedushka', pos: 'noun', level: 'A2', t: 'д+едушка', gender: 'm', plural: 'д+едушки', en: 'grandfather, grandpa', de: 'der Großvater, der Opa',
      examples: [
        { t: '[[Д+едушка]] игр+ает в ш+ахматы с компь+ютером и руг+ается на нег+о.', en: 'Grandpa plays chess against the computer and swears at it.', de: 'Opa spielt Schach gegen den Computer und schimpft mit ihm.' },
        { t: '+Это час+ы моег+о [[д+едушки]].', en: 'This is my grandfather’s watch.', de: 'Das ist die Uhr meines Großvaters.' }
      ] },
    { id: 'ru-w5-muzh', pos: 'noun', level: 'A2', t: 'муж', gender: 'm', plural: 'мужь+я', en: 'husband', de: 'der Mann, der Ehemann',
      examples: [
        { t: 'Мой [[муж]] ум+еет гот+овить одн+о бл+юдо: бутербр+од.', en: 'My husband can cook one dish: a sandwich.', de: 'Mein Mann kann ein einziges Gericht zubereiten: ein belegtes Brot.' },
        { t: 'Он+а познак+омилась с [[м+ужем]] в +очереди к врач+у.', en: 'She met her husband in the queue at the doctor’s.', de: 'Sie hat ihren Mann im Wartezimmer kennengelernt.' }
      ] },
    { id: 'ru-w5-zhena', pos: 'noun', level: 'A2', t: 'жен+а', gender: 'f', plural: 'жёны', en: 'wife', de: 'die Frau, die Ehefrau',
      examples: [
        { t: 'Мо+я [[жен+а]] всегд+а прав+а. Он+а сам+а так сказ+ала.', en: 'My wife is always right. She said so herself.', de: 'Meine Frau hat immer recht. Das hat sie selbst gesagt.' },
        { t: 'Он куп+ил [[жен+е]] цвет+ы без вс+якой прич+ины.', en: 'He bought his wife flowers for no reason at all.', de: 'Er hat seiner Frau ganz ohne Anlass Blumen gekauft.' }
      ] },
    { id: 'ru-w5-vnuk', pos: 'noun', level: 'A2', t: 'внук', gender: 'm', plural: 'вн+уки', en: 'grandson', de: 'der Enkel',
      examples: [
        { t: '[[Внук]] науч+ил д+еда отправл+ять голосов+ые сообщ+ения.', en: 'The grandson taught his grandad to send voice messages.', de: 'Der Enkel hat dem Opa beigebracht, Sprachnachrichten zu verschicken.' },
        { t: 'К ней приезж+ают [[вн+уки]], и дом ср+азу стан+овится гр+омким.', en: 'Her grandchildren come to visit, and the house gets loud at once.', de: 'Ihre Enkel kommen zu Besuch, und das Haus wird sofort laut.' }
      ] },
    { id: 'ru-w5-tyotya', pos: 'noun', level: 'A2', t: 'тётя', gender: 'f', plural: 'тёти', en: 'aunt', de: 'die Tante',
      examples: [
        { t: '[[Тётя]] Л+юда зн+ает всё про всех.', en: 'Aunt Lyuda knows everything about everyone.', de: 'Tante Ljuda weiß alles über alle.' },
        { t: 'Мы по+едем к [[тёте]] на д+ачу есть клубн+ику.', en: 'We’ll go to my aunt’s dacha to eat strawberries.', de: 'Wir fahren zu meiner Tante auf die Datscha, um Erdbeeren zu essen.' }
      ] },
    { id: 'ru-w5-dyadya', pos: 'noun', level: 'A2', t: 'д+ядя', gender: 'm', plural: 'д+яди', en: 'uncle', de: 'der Onkel',
      examples: [
        { t: '[[Д+ядя]] расск+азывает +эту ист+орию к+аждый Н+овый год.', en: 'My uncle tells that story every New Year.', de: 'Mein Onkel erzählt diese Geschichte jedes Silvester.' },
        { t: 'У моег+о [[д+яди]] три маш+ины, и ни одн+а не +едет.', en: 'My uncle has three cars, and none of them run.', de: 'Mein Onkel hat drei Autos, und keins davon fährt.' }
      ] },
    { id: 'ru-w5-vzroslyy', pos: 'adj', level: 'A2', t: 'взр+ослый', en: 'adult, grown-up', de: 'erwachsen',
      examples: [
        { t: 'Он уж+е [[взр+ослый]], но с г+орки кат+ается п+ервым.', en: 'He’s grown up now, but he’s still first down the slide.', de: 'Er ist schon erwachsen, rutscht aber trotzdem als Erster.' },
        { t: 'Бил+ет для [[взр+ослых]] ст+оит в два р+аза дор+оже.', en: 'An adult ticket costs twice as much.', de: 'Eine Karte für Erwachsene kostet doppelt so viel.' }
      ] },
    { id: 'ru-w5-vozrast', pos: 'noun', level: 'A2', t: 'в+озраст', gender: 'm', plural: 'в+озрасты', en: 'age', de: 'das Alter',
      examples: [
        { t: 'Он+а скрыв+ает свой [[в+озраст]], а торт со свеч+ами выдаёт.', en: 'She hides her age, but the cake with candles gives it away.', de: 'Sie verheimlicht ihr Alter, aber die Torte mit den Kerzen verrät es.' },
        { t: 'В твоём [[в+озрасте]] я уж+е раб+отал.', en: 'At your age I was already working.', de: 'In deinem Alter habe ich schon gearbeitet.' }
      ] },
    { id: 'ru-w5-imya', pos: 'noun', level: 'A2', t: '+имя', gender: 'n', plural: 'имен+а', en: 'name, first name', de: 'der Vorname, der Name',
      examples: [
        { t: 'Я забыв+аю [[имен+а]], но п+омню всех соб+ак.', en: 'I forget people’s names, but I remember all the dogs.', de: 'Ich vergesse Namen, aber ich erinnere mich an alle Hunde.' },
        { t: 'Как+ое [[+имя]] вы в+ыбрали для д+очери?', en: 'What name have you chosen for your daughter?', de: 'Welchen Namen haben Sie für Ihre Tochter ausgesucht?' }
      ] },
    { id: 'ru-w5-familiya', pos: 'noun', level: 'A2', t: 'фам+илия', gender: 'f', plural: 'фам+илии', en: 'surname, last name', de: 'der Nachname',
      examples: [
        { t: 'Мо+ю [[фам+илию]] ещё никт+о не напис+ал без ош+ибки.', en: 'Nobody has ever spelt my surname without a mistake.', de: 'Meinen Nachnamen hat noch niemand fehlerfrei geschrieben.' },
        { t: 'Как в+аша [[фам+илия]]?', en: 'What’s your surname?', de: 'Wie ist Ihr Nachname?' }
      ] },
    { id: 'ru-w5-harakter', pos: 'noun', level: 'B1', t: 'хар+актер', gender: 'm', plural: 'хар+актеры', en: 'character, personality', de: 'der Charakter',
      examples: [
        { t: 'У кот+а сл+ожный [[хар+актер]]: он л+юбит т+олько тишин+у и лос+ося.', en: 'The cat has a difficult personality: he only likes silence and salmon.', de: 'Der Kater hat einen schwierigen Charakter: Er mag nur Ruhe und Lachs.' },
        { t: '[[Хар+актером]] он+а в отц+а.', en: 'She takes after her father in character.', de: 'Im Charakter kommt sie nach dem Vater.' }
      ] },
    { id: 'ru-w5-dobryy', pos: 'adj', level: 'A2', t: 'д+обрый', en: 'kind, good-hearted', de: 'gutherzig, lieb',
      examples: [
        { t: 'Он так+ой [[д+обрый]], что извин+яется п+еред м+ухой.', en: 'He’s so kind that he apologises to flies.', de: 'Er ist so gutherzig, dass er sich bei Fliegen entschuldigt.' },
        { t: 'Сп+асибо, вы +очень [[добр+ы]].', en: 'Thank you, you’re very kind.', de: 'Danke, das ist sehr nett von Ihnen.' }
      ] },
    { id: 'ru-w5-zloy', pos: 'adj', level: 'A2', t: 'злой', en: 'angry; evil', de: 'böse, wütend',
      examples: [
        { t: 'Пок+а он не поз+автракает, он [[злой]].', en: 'Until he’s had breakfast, he’s in a foul mood.', de: 'Solange er nicht gefrühstückt hat, ist er böse.' },
        { t: 'Остор+ожно, [[зл+ая]] соб+ака! И х+итрый кот.', en: 'Beware of the dog! And the cunning cat.', de: 'Vorsicht, bissiger Hund! Und ein schlauer Kater.' }
      ] },
    { id: 'ru-w5-vesyolyy', pos: 'adj', level: 'A2', t: 'весёлый', en: 'cheerful, fun', de: 'fröhlich, lustig',
      examples: [
        { t: 'Как+ой [[весёлый]] сос+ед: поёт в шесть утр+а.', en: 'What a cheerful neighbour: he sings at six in the morning.', de: 'So ein fröhlicher Nachbar: Er singt um sechs Uhr morgens.' },
        { t: '+Это был+а с+амая [[весёлая]] по+ездка в мо+ей ж+изни.', en: 'That was the most fun trip of my life.', de: 'Das war die lustigste Reise meines Lebens.' }
      ] },
    { id: 'ru-w5-grustnyy', pos: 'adj', level: 'A2', t: 'гр+устный', en: 'sad', de: 'traurig',
      examples: [
        { t: 'Соб+ака сд+елала [[гр+устные]] глаз+а и получ+ила котл+ету.', en: 'The dog put on sad eyes and got a meatball.', de: 'Der Hund machte traurige Augen und bekam eine Frikadelle.' },
        { t: 'Почем+у ты так+ой [[гр+устный]]? Торт ведь ещё есть.', en: 'Why are you so sad? There’s still some cake.', de: 'Warum bist du so traurig? Es ist doch noch Torte da.' }
      ] },
    { id: 'ru-w5-umnyy', pos: 'adj', level: 'A2', t: '+умный', en: 'clever, smart', de: 'klug',
      examples: [
        { t: 'Он+а [[+умная]]: в+ышла з+амуж за п+екаря.', en: 'She’s clever: she married a baker.', de: 'Sie ist klug: Sie hat einen Bäcker geheiratet.' },
        { t: 'Ты сл+ишком [[+умный]], чт+обы в +это в+ерить.', en: 'You’re too smart to believe that.', de: 'Du bist zu klug, um das zu glauben.' }
      ] },
    { id: 'ru-w5-lenivyy', pos: 'adj', level: 'A2', t: 'лен+ивый', en: 'lazy', de: 'faul',
      examples: [
        { t: 'Я не [[лен+ивый]], я экон+омлю эн+ергию.', en: 'I’m not lazy, I’m saving energy.', de: 'Ich bin nicht faul, ich spare Energie.' },
        { t: 'Наш с+амый [[лен+ивый]] сотр+удник прид+умал л+учшую прогр+амму.', en: 'Our laziest employee came up with the best program.', de: 'Unser faulster Mitarbeiter hat sich das beste Programm ausgedacht.' }
      ] },
    { id: 'ru-w5-vlyublyatsya', pos: 'verb', level: 'B1', t: 'влюбл+яться', aspect: 'impf', forms: { praes: 'влюбл+яюсь, влюбл+яешься', praet: 'влюбл+ялся', perf: 'pf. влюб+иться (влюбл+юсь, вл+юбишься)' }, en: 'to fall in love', de: 'sich verlieben', gov: 'в + Вин. (в сос+еда)',
      examples: [
        { t: 'Он [[влюб+ился]] в библиот+екаршу и прочит+ал всег+о Толст+ого.', en: 'He fell in love with the librarian and read all of Tolstoy.', de: 'Er verliebte sich in die Bibliothekarin und las den ganzen Tolstoi.' },
        { t: 'К+аждую весн+у он+а [[влюбл+яется]] в как+ой-нибудь г+ород.', en: 'Every spring she falls in love with some city or other.', de: 'Jeden Frühling verliebt sie sich in irgendeine Stadt.' }
      ] },
    { id: 'ru-w5-priglashat', pos: 'verb', level: 'A2', t: 'приглаш+ать', aspect: 'impf', forms: { praes: 'приглаш+аю, приглаш+аешь', praet: 'приглаш+ал', perf: 'pf. приглас+ить (приглаш+у, приглас+ишь)' }, en: 'to invite', de: 'einladen',
      examples: [
        { t: 'Он+и [[приглас+или]] нас на +ужин и попрос+или принест+и +ужин.', en: 'They invited us to dinner and asked us to bring dinner.', de: 'Sie luden uns zum Abendessen ein und baten uns, das Abendessen mitzubringen.' },
        { t: 'Он всегд+а [[приглаш+ает]] сос+едей на сво+и вечер+инки, чт+обы он+и не ж+аловались.', en: 'He always invites the neighbours to his parties so they don’t complain.', de: 'Er lädt die Nachbarn immer zu seinen Partys ein, damit sie sich nicht beschweren.' }
      ] },
    { id: 'ru-w5-pozdravlyat', pos: 'verb', level: 'A2', t: 'поздравл+ять', aspect: 'impf', forms: { praes: 'поздравл+яю, поздравл+яешь', praet: 'поздравл+ял', perf: 'pf. поздр+авить (поздр+авлю, поздр+авишь)' }, en: 'to congratulate', de: 'gratulieren', gov: '+ Вин. + с + Твор. (др+уга с пр+аздником)',
      examples: [
        { t: 'Банк п+ервым [[поздр+авил]] мен+я с днём рожд+ения.', en: 'My bank was the first to wish me a happy birthday.', de: 'Meine Bank hat mir als Erste zum Geburtstag gratuliert.' },
        { t: '[[Поздравл+яю]] с н+овой раб+отой!', en: 'Congratulations on your new job!', de: 'Glückwunsch zum neuen Job!' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'home', items: [
    { id: 'ru-w5-dom', pos: 'noun', level: 'A2', t: 'дом', gender: 'm', plural: 'дом+а', en: 'house; home', de: 'das Haus',
      examples: [
        { t: 'В н+ашем [[д+оме]] т+онкие ст+ены: я зн+аю пин-код сос+еда.', en: 'The walls in our building are thin: I know my neighbour’s PIN.', de: 'In unserem Haus sind die Wände dünn: Ich kenne die PIN meines Nachbarn.' },
        { t: 'Он+и куп+или ст+арый [[дом]] с прив+идением.', en: 'They bought an old house with a ghost.', de: 'Sie haben ein altes Haus mit Gespenst gekauft.' }
      ] },
    { id: 'ru-w5-stol', pos: 'noun', level: 'A2', t: 'стол', gender: 'm', plural: 'стол+ы', en: 'table', de: 'der Tisch',
      examples: [
        { t: 'Кот леж+ит на [[стол+е]], хот+я зн+ает, что нельз+я.', en: 'The cat’s lying on the table, though he knows he isn’t allowed to.', de: 'Der Kater liegt auf dem Tisch, obwohl er weiß, dass er das nicht darf.' },
        { t: 'Все за [[стол]], суп ост+ынет!', en: 'Everyone to the table, the soup’s getting cold!', de: 'Alle zu Tisch, die Suppe wird kalt!' }
      ] },
    { id: 'ru-w5-stul', pos: 'noun', level: 'A2', t: 'стул', gender: 'm', plural: 'ст+улья', en: 'chair', de: 'der Stuhl',
      examples: [
        { t: 'На +этом [[ст+уле]] живёт мо+я од+ежда.', en: 'My clothes live on this chair.', de: 'Auf diesem Stuhl wohnen meine Klamotten.' },
        { t: 'Нам не хват+ает двух [[ст+ульев]].', en: 'We’re two chairs short.', de: 'Uns fehlen zwei Stühle.' }
      ] },
    { id: 'ru-w5-krovat', pos: 'noun', level: 'A2', t: 'кров+ать', gender: 'f', plural: 'кров+ати', en: 'bed', de: 'das Bett',
      examples: [
        { t: 'Мо+я [[кров+ать]] утр+ом ос+обенно уд+обная.', en: 'My bed is especially comfortable in the morning.', de: 'Mein Bett ist morgens besonders bequem.' },
        { t: 'Под [[кров+атью]] он нашёл пульт и пр+ошлый год.', en: 'Under the bed he found the remote and most of last year.', de: 'Unter dem Bett fand er die Fernbedienung und das halbe letzte Jahr.' }
      ] },
    { id: 'ru-w5-divan', pos: 'noun', level: 'A2', t: 'див+ан', gender: 'm', plural: 'див+аны', en: 'sofa', de: 'das Sofa',
      examples: [
        { t: 'Мы весь день подним+али [[див+ан]] на п+ятый эт+аж, а он не наш.', en: 'We spent all day carrying a sofa up to the fourth floor, and it isn’t ours.', de: 'Wir haben den ganzen Tag ein Sofa in den vierten Stock geschleppt, und es ist gar nicht unseres.' },
        { t: 'Г+ости спят на [[див+ане]].', en: 'Guests sleep on the sofa.', de: 'Gäste schlafen auf dem Sofa.' }
      ] },
    { id: 'ru-w5-shkaf', pos: 'noun', level: 'A2', t: 'шкаф', gender: 'm', plural: 'шкаф+ы', en: 'wardrobe, cupboard', de: 'der Schrank',
      examples: [
        { t: 'В [[шкаф+у]] нет м+еста, а над+еть н+ечего.', en: 'There’s no room in the wardrobe, and nothing to wear.', de: 'Im Schrank ist kein Platz, und zum Anziehen ist nichts da.' },
        { t: 'Ч+ашки сто+ят в [[шкаф+у]] над р+аковиной.', en: 'The cups are in the cupboard above the sink.', de: 'Die Tassen stehen im Schrank über der Spüle.' }
      ] },
    { id: 'ru-w5-polka', pos: 'noun', level: 'A2', t: 'п+олка', gender: 'f', plural: 'п+олки', en: 'shelf', de: 'das Regalbrett',
      examples: [
        { t: 'Я сам пов+есил +эту [[п+олку]], по+этому на неё нельз+я ничег+о ст+авить.', en: 'I put this shelf up myself, so you can’t put anything on it.', de: 'Dieses Brett habe ich selbst angebracht, deshalb darf man nichts daraufstellen.' },
        { t: 'Кн+ига сто+ит на в+ерхней [[п+олке]].', en: 'The book is on the top shelf.', de: 'Das Buch steht auf dem obersten Brett.' }
      ] },
    { id: 'ru-w5-stena', pos: 'noun', level: 'A2', t: 'стен+а', gender: 'f', plural: 'ст+ены', en: 'wall', de: 'die Wand',
      examples: [
        { t: 'Сын нарисов+ал драк+она пр+ямо на [[стен+е]].', en: 'My son drew a dragon right on the wall.', de: 'Mein Sohn hat einen Drachen direkt an die Wand gemalt.' },
        { t: 'Мы покр+асили [[ст+ены]] в б+елый, а кот доб+авил след+ы.', en: 'We painted the walls white, and the cat added paw prints.', de: 'Wir haben die Wände weiß gestrichen, und der Kater hat Pfotenabdrücke ergänzt.' }
      ] },
    { id: 'ru-w5-potolok', pos: 'noun', level: 'A2', t: 'потол+ок', gender: 'm', plural: 'потолк+и', en: 'ceiling', de: 'die Zimmerdecke',
      examples: [
        { t: 'Он д+олго смотр+ел в [[потол+ок]] и назв+ал +это раб+отой.', en: 'He stared at the ceiling for ages and called it work.', de: 'Er starrte lange an die Decke und nannte das Arbeit.' },
        { t: 'В ст+арых дом+ах выс+окие [[потолк+и]].', en: 'Old buildings have high ceilings.', de: 'In alten Häusern sind die Decken hoch.' }
      ] },
    { id: 'ru-w5-lampa', pos: 'noun', level: 'A2', t: 'л+ампа', gender: 'f', plural: 'л+ампы', en: 'lamp', de: 'die Lampe',
      examples: [
        { t: '[[Л+ампа]] миг+ает, как на дискот+еке.', en: 'The lamp’s flickering like at a disco.', de: 'Die Lampe flackert wie in der Disco.' },
        { t: 'Включ+и [[л+ампу]], я чит+аю на +ощупь.', en: 'Turn the lamp on, I’m reading by touch.', de: 'Mach die Lampe an, ich lese schon nach Gefühl.' }
      ] },
    { id: 'ru-w5-zerkalo', pos: 'noun', level: 'A2', t: 'з+еркало', gender: 'n', plural: 'зеркал+а', en: 'mirror', de: 'der Spiegel',
      examples: [
        { t: 'Попуг+ай сп+орит со сво+им отраж+ением в [[з+еркале]].', en: 'The parrot argues with its reflection in the mirror.', de: 'Der Papagei streitet mit seinem Spiegelbild.' },
        { t: 'В прих+ожей вис+ит больш+ое [[з+еркало]].', en: 'There’s a big mirror in the hall.', de: 'Im Flur hängt ein großer Spiegel.' }
      ] },
    { id: 'ru-w5-odeyalo', pos: 'noun', level: 'A2', t: 'оде+яло', gender: 'n', plural: 'оде+яла', en: 'blanket, duvet', de: 'die Decke',
      examples: [
        { t: 'Н+очью жен+а забрал+а всё [[оде+яло]].', en: 'In the night my wife took the whole duvet.', de: 'In der Nacht hat meine Frau die ganze Decke an sich gezogen.' },
        { t: 'Возьм+и ещё одн+о [[оде+яло]], здесь х+олодно.', en: 'Take another blanket, it’s cold in here.', de: 'Nimm noch eine Decke, hier ist es kalt.' }
      ] },
    { id: 'ru-w5-podushka', pos: 'noun', level: 'A2', t: 'под+ушка', gender: 'f', plural: 'под+ушки', en: 'pillow, cushion', de: 'das Kissen',
      examples: [
        { t: '[[Под+ушка]] п+ахнет соб+акой. Зн+ачит, соб+ака оп+ять спал+а здесь.', en: 'The pillow smells of dog. So the dog’s been sleeping here again.', de: 'Das Kissen riecht nach Hund. Also hat der Hund wieder hier geschlafen.' },
        { t: 'Без сво+ей [[под+ушки]] он не м+ожет засн+уть.', en: 'He can’t fall asleep without his own pillow.', de: 'Ohne sein eigenes Kissen kann er nicht einschlafen.' }
      ] },
    { id: 'ru-w5-dush', pos: 'noun', level: 'A2', t: 'душ', gender: 'm', plural: 'д+уши', en: 'shower', de: 'die Dusche',
      examples: [
        { t: 'Он поёт в [[д+уше]], а сос+еди пр+осят реперту+ар помен+ять.', en: 'He sings in the shower, and the neighbours are asking for a change of repertoire.', de: 'Er singt unter der Dusche, und die Nachbarn wünschen sich ein anderes Repertoire.' },
        { t: 'П+осле тренир+овки я ср+азу ид+у в [[душ]].', en: 'After training I go straight to the shower.', de: 'Nach dem Training gehe ich sofort duschen.' }
      ] },
    { id: 'ru-w5-vannaya', pos: 'noun', level: 'A2', t: 'в+анная', gender: 'f', plural: 'в+анные', en: 'bathroom', de: 'das Badezimmer',
      examples: [
        { t: 'Утр+ом в [[в+анную]] ст+оит +очередь, как в муз+ей.', en: 'In the morning there’s a queue for the bathroom, like at a museum.', de: 'Morgens steht vor dem Bad eine Schlange wie vor einem Museum.' },
        { t: 'В [[в+анной]] протек+ает кран.', en: 'The tap in the bathroom is dripping.', de: 'Im Bad tropft der Wasserhahn.' }
      ] },
    { id: 'ru-w5-klyuch', pos: 'noun', level: 'A2', t: 'ключ', gender: 'm', plural: 'ключ+и', en: 'key', de: 'der Schlüssel',
      examples: [
        { t: '[[Ключ+и]] всегд+а леж+ат в посл+еднем карм+ане.', en: 'The keys are always in the last pocket you check.', de: 'Die Schlüssel sind immer in der letzten Tasche.' },
        { t: 'Ост+авь [[ключ]] у сос+едки.', en: 'Leave the key with the neighbour.', de: 'Lass den Schlüssel bei der Nachbarin.' }
      ] },
    { id: 'ru-w5-vedro', pos: 'noun', level: 'B1', t: 'ведр+о', gender: 'n', plural: 'вёдра', en: 'bucket', de: 'der Eimer',
      examples: [
        { t: 'Кр+ыша течёт, по+этому [[ведр+о]] теп+ерь часть интерь+ера.', en: 'The roof leaks, so the bucket is now part of the interior.', de: 'Das Dach ist undicht, deshalb gehört der Eimer jetzt zur Einrichtung.' },
        { t: 'Он принёс [[ведр+о]] гриб+ов и ни одног+о не узн+ал.', en: 'He brought home a bucket of mushrooms and couldn’t identify a single one.', de: 'Er brachte einen Eimer Pilze mit und kannte keinen einzigen davon.' }
      ] },
    { id: 'ru-w5-sad', pos: 'noun', level: 'A2', t: 'сад', gender: 'm', plural: 'сад+ы', en: 'garden', de: 'der Garten',
      examples: [
        { t: 'У б+абушки в [[сад+у]] раст+ут +яблоки разм+ером с г+олову.', en: 'In Grandma’s garden there are apples the size of a head.', de: 'In Omas Garten wachsen Äpfel, so groß wie ein Kopf.' },
        { t: 'Весн+ой наш [[сад]] весь б+елый от цвет+ов.', en: 'In spring our garden is all white with blossom.', de: 'Im Frühling ist unser Garten ganz weiß vor Blüten.' }
      ] },
    { id: 'ru-w5-kovyor', pos: 'noun', level: 'A2', t: 'ковёр', gender: 'm', plural: 'ковр+ы', en: 'carpet, rug', de: 'der Teppich',
      examples: [
        { t: 'Под [[ковр+ом]] соб+ака хран+ит печ+енье.', en: 'The dog keeps biscuits under the rug.', de: 'Unter dem Teppich bewahrt der Hund Kekse auf.' },
        { t: 'Он пр+олил на [[ковёр]] вишнёвый сок.', en: 'He spilt cherry juice on the carpet.', de: 'Er hat Kirschsaft auf den Teppich verschüttet.' }
      ] },
    { id: 'ru-w5-tarelka', pos: 'noun', level: 'A2', t: 'тар+елка', gender: 'f', plural: 'тар+елки', en: 'plate', de: 'der Teller',
      examples: [
        { t: 'Он+а разб+ила [[тар+елку]] и сказ+ала, что +это на сч+астье.', en: 'She broke a plate and said it was for luck.', de: 'Sie zerbrach einen Teller und sagte, das bringe Glück.' },
        { t: 'Полож+и мне на [[тар+елку]] ещё карт+ошки.', en: 'Put some more potatoes on my plate.', de: 'Leg mir noch Kartoffeln auf den Teller.' }
      ] },
    { id: 'ru-w5-chashka', pos: 'noun', level: 'A2', t: 'ч+ашка', gender: 'f', plural: 'ч+ашки', en: 'cup', de: 'die Tasse',
      examples: [
        { t: '+Это мо+я [[ч+ашка]]. На ней нап+исано «Не тр+огай».', en: 'That’s my cup. It says “Don’t touch” on it.', de: 'Das ist meine Tasse. Da steht „Nicht anfassen“ drauf.' },
        { t: 'Он в+ыпил три [[ч+ашки]] к+офе и пом+ыл все +окна.', en: 'He drank three cups of coffee and washed all the windows.', de: 'Er trank drei Tassen Kaffee und putzte alle Fenster.' }
      ] },
    { id: 'ru-w5-lozhka', pos: 'noun', level: 'A2', t: 'л+ожка', gender: 'f', plural: 'л+ожки', en: 'spoon', de: 'der Löffel',
      examples: [
        { t: 'Суп так+ой густ+ой, что [[л+ожка]] сто+ит.', en: 'The soup is so thick the spoon stands up in it.', de: 'Die Suppe ist so dick, dass der Löffel darin steht.' },
        { t: 'Доб+авьте [[л+ожку]] мёда.', en: 'Add a spoonful of honey.', de: 'Geben Sie einen Löffel Honig dazu.' }
      ] },
    { id: 'ru-w5-vilka', pos: 'noun', level: 'A2', t: 'в+илка', gender: 'f', plural: 'в+илки', en: 'fork', de: 'die Gabel',
      examples: [
        { t: 'Он ест п+иццу [[в+илкой]] и нож+ом, как на экз+амене.', en: 'He eats pizza with a knife and fork, as if it were an exam.', de: 'Er isst Pizza mit Messer und Gabel, wie in einer Prüfung.' },
        { t: 'На стол+е не хват+ает [[в+илок]].', en: 'There aren’t enough forks on the table.', de: 'Auf dem Tisch fehlen Gabeln.' }
      ] },
    { id: 'ru-w5-nozh', pos: 'noun', level: 'A2', t: 'нож', gender: 'm', plural: 'нож+и', en: 'knife', de: 'das Messer',
      examples: [
        { t: '+Этим [[нож+ом]] м+ожно р+езать т+олько м+асло, и то тёплое.', en: 'You can only cut butter with this knife, and only warm butter.', de: 'Mit diesem Messer kann man nur Butter schneiden, und zwar warme.' },
        { t: 'Дай, пож+алуйста, [[нож]] для хл+еба.', en: 'Pass me the bread knife, please.', de: 'Gib mir bitte das Brotmesser.' }
      ] },
    { id: 'ru-w5-stakan', pos: 'noun', level: 'A2', t: 'стак+ан', gender: 'm', plural: 'стак+аны', en: 'glass (for drinking)', de: 'das Glas',
      examples: [
        { t: 'Оптим+ист в+идит [[стак+ан]] наполов+ину п+олным, а я в+ижу гр+язный стак+ан.', en: 'An optimist sees the glass as half full, and I see a dirty glass.', de: 'Der Optimist sieht ein halb volles Glas, ich sehe ein schmutziges Glas.' },
        { t: 'Принес+и мне [[стак+ан]] вод+ы.', en: 'Bring me a glass of water.', de: 'Bring mir ein Glas Wasser.' }
      ] },
    { id: 'ru-w5-svet', pos: 'noun', level: 'A2', t: 'свет', gender: 'm', en: 'light', de: 'das Licht',
      examples: [
        { t: 'В кварт+ире гор+ит [[свет]], а никог+о нет. Кр+оме кот+а.', en: 'The light’s on in the flat, but nobody’s in. Except the cat.', de: 'In der Wohnung brennt Licht, aber niemand ist da. Außer dem Kater.' },
        { t: 'В+ыключи [[свет]], я сплю.', en: 'Turn off the light, I’m sleeping.', de: 'Mach das Licht aus, ich schlafe.' }
      ] },
    { id: 'ru-w5-gryaznyy', pos: 'adj', level: 'A2', t: 'гр+язный', en: 'dirty', de: 'schmutzig',
      examples: [
        { t: 'Он в+ымыл маш+ину, и он+а ст+ала [[гр+язной]] ч+ерез пять мин+ут.', en: 'He washed the car, and it was dirty five minutes later.', de: 'Er wusch das Auto, und fünf Minuten später war es wieder schmutzig.' },
        { t: 'Сын+очек, покаж+и р+уки. [[Гр+язные]]!', en: 'Show me your hands, sweetheart. Filthy!', de: 'Zeig mal deine Hände, mein Schatz. Schmutzig!' }
      ] },
    { id: 'ru-w5-chistyy', pos: 'adj', level: 'A2', t: 'ч+истый', en: 'clean', de: 'sauber',
      examples: [
        { t: 'У нег+о [[ч+истый]] стол: всё леж+ит на пол+у.', en: 'His desk is clean: everything’s on the floor.', de: 'Sein Schreibtisch ist sauber: Alles liegt auf dem Boden.' },
        { t: 'Возьм+и [[ч+истое]] полот+енце.', en: 'Take a clean towel.', de: 'Nimm ein sauberes Handtuch.' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'food', items: [
    { id: 'ru-w5-hleb', pos: 'noun', level: 'A2', t: 'хлеб', gender: 'm', en: 'bread', de: 'das Brot',
      examples: [
        { t: 'Он пошёл за [[хл+ебом]] и верн+улся с велосип+едом.', en: 'He went out for bread and came back with a bicycle.', de: 'Er ging Brot holen und kam mit einem Fahrrad zurück.' },
        { t: 'Св+ежий [[хлеб]] л+учше не нюх+ать: съешь весь.', en: 'Better not smell fresh bread: you’ll eat the lot.', de: 'An frischem Brot riecht man besser nicht, sonst isst man es ganz auf.' }
      ] },
    { id: 'ru-w5-moloko', pos: 'noun', level: 'A2', t: 'молок+о', gender: 'n', en: 'milk', de: 'die Milch',
      examples: [
        { t: '[[Молок+о]] убеж+ало, пок+а я иск+ал телеф+он.', en: 'The milk boiled over while I was looking for my phone.', de: 'Die Milch ist übergekocht, während ich mein Handy suchte.' },
        { t: 'Ты пьёшь к+офе с [[молок+ом]]?', en: 'Do you take milk in your coffee?', de: 'Trinkst du Kaffee mit Milch?' }
      ] },
    { id: 'ru-w5-syr', pos: 'noun', level: 'A2', t: 'сыр', gender: 'm', plural: 'сыр+ы', en: 'cheese', de: 'der Käse',
      examples: [
        { t: 'Мышь не взял+а [[сыр]], он+а вег+ан.', en: 'The mouse didn’t take the cheese, she’s a vegan.', de: 'Die Maus hat den Käse nicht genommen, sie ist Veganerin.' },
        { t: 'Нар+ежь [[сыр]] т+онкими л+омтиками.', en: 'Cut the cheese into thin slices.', de: 'Schneide den Käse in dünne Scheiben.' }
      ] },
    { id: 'ru-w5-myaso', pos: 'noun', level: 'A2', t: 'м+ясо', gender: 'n', en: 'meat', de: 'das Fleisch',
      examples: [
        { t: 'Он не ест [[м+ясо]], но на шашлык+и х+одит.', en: 'He doesn’t eat meat, but he still goes to barbecues.', de: 'Er isst kein Fleisch, geht aber trotzdem zum Grillen.' },
        { t: '[[М+ясо]] н+ужно ж+арить на с+ильном огн+е.', en: 'The meat should be fried over a high heat.', de: 'Das Fleisch muss man bei starker Hitze braten.' }
      ] },
    { id: 'ru-w5-ryba', pos: 'noun', level: 'A2', t: 'р+ыба', gender: 'f', plural: 'р+ыбы', en: 'fish', de: 'der Fisch',
      examples: [
        { t: 'Разм+ер [[р+ыбы]] растёт с к+аждым расск+азом.', en: 'The fish gets bigger every time the story is told.', de: 'Der Fisch wird mit jeder Erzählung größer.' },
        { t: 'По четверг+ам в стол+овой [[р+ыба]].', en: 'It’s fish in the canteen on Thursdays.', de: 'Donnerstags gibt es in der Kantine Fisch.' }
      ] },
    { id: 'ru-w5-kuritsa', pos: 'noun', level: 'A2', t: 'к+урица', gender: 'f', plural: 'к+уры', en: 'chicken; hen', de: 'das Huhn, das Hähnchen',
      examples: [
        { t: '+Эта [[к+урица]] счит+ает себ+я гл+авной во двор+е.', en: 'This hen thinks she runs the yard.', de: 'Dieses Huhn hält sich für den Chef im Hof.' },
        { t: 'На +ужин б+удет [[к+урица]] с р+исом.', en: 'There’s chicken with rice for dinner.', de: 'Zum Abendessen gibt es Hähnchen mit Reis.' }
      ] },
    { id: 'ru-w5-yaytso', pos: 'noun', level: 'A2', t: 'яйц+о', gender: 'n', plural: '+яйца', en: 'egg', de: 'das Ei',
      examples: [
        { t: 'Я ум+ею гот+овить: вот [[яйц+о]], почт+и не сгор+ело.', en: 'I can cook: here’s an egg, it’s hardly burnt.', de: 'Ich kann kochen: Hier, ein Ei, fast nicht verbrannt.' },
        { t: 'Куп+и дес+яток [[я+иц]].', en: 'Buy ten eggs.', de: 'Kauf zehn Eier.' }
      ] },
    { id: 'ru-w5-ovoschi', pos: 'noun', level: 'A2', t: '+овощи', gender: 'pl', en: 'vegetables', de: 'das Gemüse',
      examples: [
        { t: 'Сын ест [[+овощи]] т+олько в в+иде ч+ипсов.', en: 'My son only eats vegetables in the form of crisps.', de: 'Mein Sohn isst Gemüse nur in Form von Chips.' },
        { t: 'На р+ынке [[+овощи]] свеж+ее, чем в магаз+ине.', en: 'The vegetables at the market are fresher than in the shop.', de: 'Auf dem Markt ist das Gemüse frischer als im Laden.' }
      ] },
    { id: 'ru-w5-frukty', pos: 'noun', level: 'A2', t: 'фр+укты', gender: 'pl', en: 'fruit', de: 'das Obst',
      examples: [
        { t: 'Торт с клубн+икой — +это уж+е [[фр+укты]].', en: 'Strawberry cake counts as fruit.', de: 'Erdbeertorte zählt schon als Obst.' },
        { t: 'Пом+ой [[фр+укты]] п+еред ед+ой.', en: 'Wash the fruit before you eat it.', de: 'Wasch das Obst vor dem Essen.' }
      ] },
    { id: 'ru-w5-kartoshka', pos: 'noun', level: 'A2', t: 'карт+ошка', gender: 'f', en: 'potatoes (colloquial)', de: 'die Kartoffeln (ugs.)',
      examples: [
        { t: 'Мы посад+или мех [[карт+ошки]] и собр+али два ведр+а.', en: 'We planted a sack of potatoes and harvested two buckets.', de: 'Wir haben einen Sack Kartoffeln gepflanzt und zwei Eimer geerntet.' },
        { t: 'Поч+исти, пож+алуйста, [[карт+ошку]].', en: 'Peel the potatoes, please.', de: 'Schäl bitte die Kartoffeln.' }
      ] },
    { id: 'ru-w5-yabloko', pos: 'noun', level: 'A2', t: '+яблоко', gender: 'n', plural: '+яблоки', en: 'apple', de: 'der Apfel',
      examples: [
        { t: 'Одн+о [[+яблоко]] в день, и врач т+оже х+очет +яблоко.', en: 'An apple a day, and the doctor wants one too.', de: 'Ein Apfel am Tag, und der Arzt will auch einen.' },
        { t: '+Эти [[+яблоки]] к+ислые, но для пирог+а подойд+ут.', en: 'These apples are sour, but they’ll do for a pie.', de: 'Diese Äpfel sind sauer, aber für einen Kuchen gehen sie.' }
      ] },
    { id: 'ru-w5-sahar', pos: 'noun', level: 'A2', t: 'с+ахар', gender: 'm', en: 'sugar', de: 'der Zucker',
      examples: [
        { t: 'Он пьёт чай без [[с+ахара]], но с трем+я конф+етами.', en: 'He drinks tea without sugar, but with three sweets.', de: 'Er trinkt Tee ohne Zucker, aber mit drei Bonbons.' },
        { t: 'Я переп+утал [[с+ахар]] и соль, прост+и за торт.', en: 'I mixed up the sugar and the salt, sorry about the cake.', de: 'Ich habe Zucker und Salz verwechselt, entschuldige die Torte.' }
      ] },
    { id: 'ru-w5-sol', pos: 'noun', level: 'A2', t: 'соль', gender: 'f', en: 'salt', de: 'das Salz',
      examples: [
        { t: 'В с+упе м+ало [[с+оли]], зат+о мн+ого любв+и.', en: 'There isn’t much salt in the soup, but there’s lots of love.', de: 'In der Suppe ist wenig Salz, aber viel Liebe.' },
        { t: 'Перед+ай, пож+алуйста, [[соль]].', en: 'Pass the salt, please.', de: 'Gib mir bitte das Salz.' }
      ] },
    { id: 'ru-w5-maslo', pos: 'noun', level: 'A2', t: 'м+асло', gender: 'n', en: 'butter; oil', de: 'die Butter; das Öl',
      examples: [
        { t: 'К+ашу [[м+аслом]] не исп+ортишь.', en: 'You can’t spoil porridge with butter (= there’s no such thing as too much of a good thing).', de: 'Mit Butter verdirbt man keinen Brei (= zu viel des Guten gibt es nicht).' },
        { t: 'Разогр+ейте [[м+асло]] на сковор+одке.', en: 'Heat the oil in a frying pan.', de: 'Erhitzen Sie das Öl in der Pfanne.' }
      ] },
    { id: 'ru-w5-sup', pos: 'noun', level: 'A2', t: 'суп', gender: 'm', plural: 'суп+ы', en: 'soup', de: 'die Suppe',
      examples: [
        { t: 'В моём [[с+упе]] пл+авает п+уговица. +Это к уд+аче?', en: 'There’s a button in my soup. Is that good luck?', de: 'In meiner Suppe schwimmt ein Knopf. Bringt das Glück?' },
        { t: 'На втор+ой день [[суп]] вкусн+ее.', en: 'Soup tastes better on the second day.', de: 'Am zweiten Tag schmeckt die Suppe besser.' }
      ] },
    { id: 'ru-w5-kasha', pos: 'noun', level: 'A2', t: 'к+аша', gender: 'f', plural: 'к+аши', en: 'porridge', de: 'der Brei',
      examples: [
        { t: 'По утр+ам он ест овс+яную [[к+ашу]] и жал+еет себ+я.', en: 'In the mornings he eats porridge and feels sorry for himself.', de: 'Morgens isst er Haferbrei und tut sich selbst leid.' },
        { t: 'Ребёнок разм+азал [[к+ашу]] по стен+е.', en: 'The child smeared porridge all over the wall.', de: 'Das Kind hat den Brei an die Wand geschmiert.' }
      ] },
    { id: 'ru-w5-chay', pos: 'noun', level: 'A2', t: 'чай', gender: 'm', en: 'tea', de: 'der Tee',
      examples: [
        { t: 'Мы зашл+и на ч+ашку [[ч+ая]] и ушл+и в п+олночь.', en: 'We dropped in for a cup of tea and left at midnight.', de: 'Wir kamen auf eine Tasse Tee vorbei und gingen um Mitternacht.' },
        { t: 'Теб+е [[чай]] с лим+оном?', en: 'Would you like lemon in your tea?', de: 'Möchtest du Tee mit Zitrone?' }
      ] },
    { id: 'ru-w5-sok', pos: 'noun', level: 'A2', t: 'сок', gender: 'm', plural: 'с+оки', en: 'juice', de: 'der Saft',
      examples: [
        { t: 'Он заказ+ал апельс+иновый [[сок]] с так+им в+идом, как б+удто +это в+иски.', en: 'He ordered an orange juice as if it were a whisky.', de: 'Er bestellte einen Orangensaft, als wäre es ein Whisky.' },
        { t: '+Этот [[сок]] сл+ишком сл+адкий.', en: 'This juice is too sweet.', de: 'Dieser Saft ist zu süß.' }
      ] },
    { id: 'ru-w5-voda', pos: 'noun', level: 'A2', t: 'вод+а', gender: 'f', en: 'water', de: 'das Wasser',
      examples: [
        { t: 'Кот пьёт [[в+оду]] т+олько из моег+о стак+ана.', en: 'The cat only drinks water from my glass.', de: 'Der Kater trinkt Wasser nur aus meinem Glas.' },
        { t: 'Гор+ячую [[в+оду]] отключ+или до понед+ельника.', en: 'The hot water’s been turned off until Monday.', de: 'Das warme Wasser ist bis Montag abgestellt.' }
      ] },
    { id: 'ru-w5-konfeta', pos: 'noun', level: 'A2', t: 'конф+ета', gender: 'f', plural: 'конф+еты', en: 'sweet, candy', de: 'das Bonbon, die Praline',
      examples: [
        { t: 'В кор+обке ост+алась одн+а [[конф+ета]] и два бр+ата.', en: 'There’s one sweet left in the box and two brothers.', de: 'In der Schachtel ist noch ein Bonbon, und da sind zwei Brüder.' },
        { t: 'На Н+овый год д+етям д+арят [[конф+еты]].', en: 'At New Year children are given sweets.', de: 'Zu Neujahr bekommen Kinder Süßigkeiten.' }
      ] },
    { id: 'ru-w5-morozhenoe', pos: 'noun', level: 'A2', t: 'мор+оженое', gender: 'n', en: 'ice cream', de: 'das Eis',
      examples: [
        { t: 'Р+усские ед+ят [[мор+оженое]] и зим+ой, пр+ямо на мор+озе.', en: 'Russians eat ice cream in winter too, right out in the frost.', de: 'Russen essen auch im Winter Eis, direkt draußen im Frost.' },
        { t: '[[Мор+оженое]] раст+аяло, пок+а он выбир+ал вкус.', en: 'The ice cream melted while he was choosing a flavour.', de: 'Das Eis schmolz, während er sich eine Sorte aussuchte.' }
      ] },
    { id: 'ru-w5-zavtrak', pos: 'noun', level: 'A2', t: 'з+автрак', gender: 'm', plural: 'з+автраки', en: 'breakfast', de: 'das Frühstück',
      examples: [
        { t: 'На [[з+автрак]] у нас вчер+ашний торт.', en: 'We’re having yesterday’s cake for breakfast.', de: 'Zum Frühstück gibt es bei uns die Torte von gestern.' },
        { t: '[[З+автрак]] включён в ст+оимость н+омера.', en: 'Breakfast is included in the room price.', de: 'Das Frühstück ist im Zimmerpreis inbegriffen.' }
      ] },
    { id: 'ru-w5-obed', pos: 'noun', level: 'A2', t: 'об+ед', gender: 'm', plural: 'об+еды', en: 'lunch', de: 'das Mittagessen',
      examples: [
        { t: 'До [[об+еда]] он гер+ой, п+осле об+еда спит.', en: 'Before lunch he’s a hero, after lunch he’s asleep.', de: 'Vor dem Mittagessen ist er ein Held, danach schläft er.' },
        { t: 'Что у нас сег+одня на [[об+ед]]?', en: 'What’s for lunch today?', de: 'Was gibt es heute zu Mittag?' }
      ] },
    { id: 'ru-w5-uzhin', pos: 'noun', level: 'A2', t: '+ужин', gender: 'm', plural: '+ужины', en: 'dinner, supper', de: 'das Abendessen',
      examples: [
        { t: 'Романт+ический [[+ужин]] съ+ела соб+ака.', en: 'The dog ate the romantic dinner.', de: 'Das romantische Abendessen hat der Hund gefressen.' },
        { t: 'За [[+ужином]] мы не см+отрим в телеф+он.', en: 'We don’t look at our phones at dinner.', de: 'Beim Abendessen schauen wir nicht aufs Handy.' }
      ] },
    { id: 'ru-w5-sladkiy', pos: 'adj', level: 'A2', t: 'сл+адкий', en: 'sweet', de: 'süß',
      examples: [
        { t: 'Мне нельз+я [[сл+адкое]], по+этому я ем в темнот+е.', en: 'I’m not allowed sweet things, so I eat them in the dark.', de: 'Ich darf nichts Süßes essen, deshalb esse ich es im Dunkeln.' },
        { t: 'Арб+уз оказ+ался +очень [[сл+адким]].', en: 'The watermelon turned out to be very sweet.', de: 'Die Wassermelone war sehr süß.' }
      ] },
    { id: 'ru-w5-gorkiy', pos: 'adj', level: 'A2', t: 'г+орький', en: 'bitter', de: 'bitter',
      examples: [
        { t: 'К+офе был [[г+орький]], как пр+авда.', en: 'The coffee was as bitter as the truth.', de: 'Der Kaffee war bitter wie die Wahrheit.' },
        { t: 'Лек+арство [[г+орькое]], зап+ей ег+о вод+ой.', en: 'The medicine is bitter, wash it down with water.', de: 'Die Medizin ist bitter, spül sie mit Wasser hinunter.' }
      ] },
    { id: 'ru-w5-golodnyy', pos: 'adj', level: 'A2', t: 'гол+одный', en: 'hungry', de: 'hungrig',
      examples: [
        { t: 'Никогд+а не ход+и в магаз+ин [[гол+одным]].', en: 'Never go to the shop hungry.', de: 'Geh niemals hungrig einkaufen.' },
        { t: 'Кот говор+ит, что он [[гол+одный]]. Он врёт.', en: 'The cat says he’s hungry. He’s lying.', de: 'Der Kater behauptet, er sei hungrig. Er lügt.' }
      ] },
    { id: 'ru-w5-magazin', pos: 'noun', level: 'A2', t: 'магаз+ин', gender: 'm', plural: 'магаз+ины', en: 'shop, store', de: 'der Laden, das Geschäft',
      examples: [
        { t: 'Я пошёл в [[магаз+ин]] за с+олью и куп+ил всё, кр+оме с+оли.', en: 'I went to the shop for salt and bought everything except salt.', de: 'Ich ging in den Laden, um Salz zu holen, und kaufte alles außer Salz.' },
        { t: '[[Магаз+ин]] откр+ыт до десят+и.', en: 'The shop is open until ten.', de: 'Das Geschäft hat bis zehn geöffnet.' }
      ] },
    { id: 'ru-w5-dengi', pos: 'noun', level: 'A2', t: 'д+еньги', gender: 'pl', en: 'money', de: 'das Geld',
      examples: [
        { t: '[[Д+еньги]] л+юбят счёт, а мо+и л+юбят убег+ать.', en: 'Money likes to be counted, but mine likes to run away.', de: 'Geld will gezählt werden, meines will nur weglaufen.' },
        { t: 'У мен+я нет с соб+ой [[д+енег]].', en: 'I don’t have any money on me.', de: 'Ich habe kein Geld dabei.' }
      ] },
    { id: 'ru-w5-dorogoy', pos: 'adj', level: 'A2', t: 'дорог+ой', en: 'expensive; dear', de: 'teuer; lieb',
      examples: [
        { t: 'Он куп+ил [[дорог+ой]] тренажёр и в+ешает на нег+о руб+ашки.', en: 'He bought an expensive exercise machine and hangs his shirts on it.', de: 'Er kaufte ein teures Trainingsgerät und hängt seine Hemden daran.' },
        { t: '[[Дорог+ие]] друзь+я, торт уж+е на стол+е!', en: 'Dear friends, the cake is on the table!', de: 'Liebe Freunde, die Torte steht schon auf dem Tisch!' }
      ] },
    { id: 'ru-w5-deshyovyy', pos: 'adj', level: 'A2', t: 'дешёвый', en: 'cheap', de: 'billig',
      examples: [
        { t: '[[Дешёвые]] т+уфли пр+ожили од+ин дождь.', en: 'The cheap shoes survived one rain shower.', de: 'Die billigen Schuhe haben genau einen Regen überlebt.' },
        { t: 'Есть ли у вас что-нибудь под+ешевле? — Есть [[дешёвый]] чай.', en: '“Do you have anything cheaper?” “We have cheap tea.”', de: '„Haben Sie etwas Günstigeres?“ – „Wir haben billigen Tee.“' }
      ] }
  ] });
})();
