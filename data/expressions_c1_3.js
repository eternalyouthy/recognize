/* German expressions, part three: more youth and street slang, reactions, rude words with honest labels, and everyday replies for real conversations. Original examples; ids are permanent. */
(function () {
  'use strict';
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function X(id, topic, level, register, t, ru, en, e, note) {
    var o = { id: id, topic: topic, type: 'chunk', t: t, de: t, level: level, register: register, ru: ru, en: en, examples: [e] };
    if (note) o.note = { ru: note[0], en: note[1] };
    return o;
  }
  function S(id, topic, register, t, ru, en, exs, note) {
    return { id: id, topic: topic, type: 'chunk', t: t, de: t, level: 'B2', register: register, ru: ru, en: en, examples: exs, note: { ru: note[0], en: note[1] } };
  }

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('exp-slang-w7-yo', 'slang-crew', 'slang', 'Yo!', 'Йо!', 'Yo!', [
      ex('[[Yo]], alles klar bei dir?', 'Йо, у тебя всё нормально?', 'Yo, everything OK with you?'),
      ex('[[Yo]], wo seid ihr gerade?', 'Йо, вы где сейчас?', 'Yo, where are you guys right now?'),
      ex('[[Yo]], lange nicht gesehen!', 'Йо, давно не виделись!', 'Yo, long time no see!')], ['Молодёжное приветствие, пришло из рэпа; старшим так не говорят.', 'A youth greeting from rap culture; don’t use it with older people.']),
    S('exp-slang-w7-der-kumpel', 'slang-crew', 'slang', 'der Kumpel', 'приятель, кореш', 'mate, buddy', [
      ex('Ich gehe mit ein paar [[Kumpels]] ins Stadion.', 'Я иду с парой приятелей на стадион.', 'I’m going to the stadium with a few mates.'),
      ex('Er ist ein alter [[Kumpel]] von mir.', 'Он мой старый приятель.', 'He’s an old mate of mine.'),
      ex('Frag doch deinen [[Kumpel]] mit dem Transporter.', 'Спроси своего приятеля с фургоном.', 'Ask your mate with the van.')], ['Нейтрально-разговорное слово, понятное всем поколениям.', 'Informal rather than youth slang; every generation understands it.']),
    S('exp-slang-w7-die-clique', 'slang-crew', 'slang', 'die Clique', 'компания, тусовка', 'clique, circle of friends', [
      ex('Unsere [[Clique]] trifft sich immer am See.', 'Наша компания всегда встречается у озера.', 'Our group of friends always meets at the lake.'),
      ex('Sie gehört nicht mehr zur [[Clique]].', 'Она больше не в нашей тусовке.', 'She’s no longer part of the clique.'),
      ex('In der [[Clique]] kennt jeder jeden.', 'В компании все друг друга знают.', 'Everyone knows everyone in the clique.')], ['Постоянная компания друзей, чаще у подростков.', 'A regular group of friends, usually teenagers.']),
    S('exp-slang-w7-jo', 'slang-crew', 'slang', 'Jo!', 'ага, йоу', 'yep, yo', [
      ex('[[Jo]], passt!', 'Ага, годится!', 'Yep, that works!'),
      ex('[[Jo]], mach ich.', 'Ага, сделаю.', 'Yep, will do.'),
      ex('[[Jo]], Leute, wer hat Hunger?', 'Йоу, народ, кто голодный?', 'Yo, guys, who’s hungry?')], ['И «да», и короткое приветствие; произносится коротко.', 'Works both as “yes” and as a quick greeting; pronounced short.']),
    S('exp-slang-w7-leute', 'slang-crew', 'slang', 'Leute!', 'народ!, ребята!', 'guys!, people!', [
      ex('[[Leute]], wir müssen los!', 'Народ, нам пора!', 'Guys, we have to go!'),
      ex('Hört mal, [[Leute]], ich habe eine Idee.', 'Слушайте, ребята, у меня идея.', 'Listen, guys, I’ve got an idea.'),
      ex('Danke euch, [[Leute]]!', 'Спасибо вам, ребята!', 'Thank you, guys!')], ['Дружеское обращение к группе; подходит почти для любой компании.', 'A friendly way to address a group; fine in almost any informal company.']),
    S('exp-slang-w7-tschuessi', 'slang-crew', 'slang', 'Tschüssi!', 'пока-пока!', 'bye-bye!', [
      ex('Bis morgen, [[tschüssi]]!', 'До завтра, пока-пока!', 'See you tomorrow, bye-bye!'),
      ex('[[Tschüssi]], und grüß deine Mama!', 'Пока-пока, и привет маме!', 'Bye-bye, and say hi to your mum!'),
      ex('Ich muss auflegen, [[tschüssi]]!', 'Кладу трубку, пока-пока!', 'I have to hang up, bye-bye!')], ['Шутливо-ласковое прощание; кому-то кажется слащавым.', 'A cutesy goodbye; some people find it too sweet.']),
    S('exp-slang-w7-haste-mal', 'slang-crew', 'slang', 'Haste mal …?', 'есть у тебя …?', 'got a …?', [
      ex('[[Haste mal]] ’n Euro?', 'Есть у тебя евро?', 'Got a euro?'),
      ex('[[Haste mal]] Feuer?', 'Огоньку не найдётся?', 'Got a light?'),
      ex('[[Haste mal]] ’ne Minute?', 'Есть у тебя минутка?', 'Got a minute?')], ['Слитная разговорная форма от „Hast du mal …?“; часто у прохожих просят мелочь.', 'Spoken contraction of “Hast du mal …?”; often used to ask strangers for change.']),
    S('exp-slang-w7-was-los', 'slang-crew', 'slang', 'Was los?', 'что такое?, как жизнь?', 'what’s up?', [
      ex('Na, [[was los]] bei euch?', 'Ну, как у вас жизнь?', 'So, what’s going on with you lot?'),
      ex('[[Was los]], warum so still?', 'Что такое, чего молчишь?', 'What’s up, why so quiet?'),
      ex('Na Leute, [[was los]], wer kommt mit?', 'Ну что, народ, как жизнь, кто с нами?', 'What’s up, guys, who’s coming along?')], ['Сокращение от „Was ist los?“; может звучать и как вызов.', 'Short for “Was ist los?”; depending on the tone it can sound like a challenge.']),
    S('exp-slang-w7-ciao', 'slang-crew', 'slang', 'Ciao!', 'чао!', 'ciao!, bye!', [
      ex('Ich bin dann weg, [[ciao]]!', 'Ну, я пошёл, чао!', 'I’m off then, bye!'),
      ex('[[Ciao]], ihr Lieben!', 'Чао, мои дорогие!', 'Bye, my dears!'),
      ex('[[Ciao]], bis Samstag!', 'Чао, до субботы!', 'Bye, see you on Saturday!')], ['Итальянское „ciao“ в немецком — обычно прощание; в Швейцарии им и здороваются.', 'In German, “ciao” is normally a goodbye; in Switzerland it is also used as a hello.']),
    S('exp-slang-w7-schwesterherz', 'slang-crew', 'slang', 'Schwesterherz', 'сестрёнка', 'sis', [
      ex('Na, [[Schwesterherz]], wie war die Prüfung?', 'Ну, сестрёнка, как экзамен?', 'So, sis, how was the exam?'),
      ex('[[Schwesterherz]], du bist die Beste!', 'Сестрёнка, ты лучшая!', 'Sis, you’re the best!'),
      ex('Komm schon, [[Schwesterherz]], nur zehn Euro!', 'Ну же, сестрёнка, всего десять евро!', 'Come on, sis, just ten euros!')], ['Ласково или шутливо — родной сестре или близкой подруге.', 'Affectionate or joking; for your sister or a close female friend.']),
    S('exp-slang-w7-die-gang', 'slang-crew', 'slang', 'die Gang', 'банда, шайка (в шутку — компания)', 'gang', [
      ex('Die ganze [[Gang]] ist heute da.', 'Сегодня вся банда в сборе.', 'The whole gang is here today.'),
      ex('Unsere [[Gang]] macht jedes Jahr eine Radtour.', 'Наша банда каждый год устраивает велопоход.', 'Our gang goes on a cycling trip every year.'),
      ex('Wo ist denn der Rest der [[Gang]]?', 'А где остальная банда?', 'Where’s the rest of the gang?')], ['О друзьях — в шутку; о преступниках — всерьёз.', 'A joke when you mean your friends, serious when you mean criminals.']),
    S('exp-slang-w7-homie', 'slang-crew', 'slang', 'Homie', 'друган, хоуми', 'homie', [
      ex('Das ist mein [[Homie]] aus Kreuzberg.', 'Это мой друган из Кройцберга.', 'That’s my homie from Kreuzberg.'),
      ex('Danke, [[Homie]], du hast mich gerettet.', 'Спасибо, друган, ты меня спас.', 'Thanks, homie, you saved me.'),
      ex('Er zockt jeden Abend mit seinen [[Homies]].', 'Он каждый вечер рубится в игры со своими друганами.', 'He games with his homies every night.')], ['Из американского сленга; звучит слегка по-рэперски.', 'Borrowed from American slang; sounds a bit like rap talk.']),
    S('exp-slang-w7-peace', 'slang-crew', 'slang', 'Peace!', 'мир!, бывай!', 'peace!', [
      ex('Ich hau ab, Leute, [[peace]]!', 'Я сваливаю, народ, бывайте!', 'I’m off, guys, peace!'),
      ex('Kein Streit mehr, okay? [[Peace]]!', 'Больше не ссоримся, ладно? Мир!', 'No more fighting, OK? Peace!'),
      ex('[[Peace]], bis nächste Woche!', 'Бывай, до следующей недели!', 'Peace, see you next week!')], ['Прощание с жестом «V»; звучит немного старомодно-хиппово.', 'A goodbye with the V sign; sounds slightly hippie and dated.']),
    S('exp-slang-w7-meister', 'slang-crew', 'slang', 'Meister', 'шеф, командир (обращение)', 'boss, chief', [
      ex('Entschuldigung, [[Meister]], wo geht’s hier zum Bahnhof?', 'Извините, командир, как пройти к вокзалу?', 'Excuse me, chief, how do I get to the station?'),
      ex('Zwei Döner, [[Meister]]!', 'Два донера, шеф!', 'Two kebabs, boss!'),
      ex('Alles klar, [[Meister]], machen wir.', 'Понял, шеф, сделаем.', 'All right, chief, we’ll do it.')], ['Шутливое или слегка фамильярное обращение к незнакомому мужчине.', 'A jokey, slightly cheeky way to address a man you don’t know.']),
    S('exp-slang-w7-tach', 'slang-crew', 'slang', 'Tach!', 'здрасьте!', 'hello!', [
      ex('[[Tach]], Herr Nachbar!', 'Здрасьте, сосед!', 'Hello there, neighbour!'),
      ex('[[Tach]] zusammen!', 'Всем здрасьте!', 'Hello, everybody!'),
      ex('Ein kurzes [[Tach]], und weg war er.', 'Короткое «здрасьте» — и его уже нет.', 'A quick hello and he was gone.')], ['Сокращённое „Guten Tag“; типично для Рура и севера.', 'Clipped “Guten Tag”; typical of the Ruhr area and the north.']),
    S('exp-slang-w7-wir-sehen-uns', 'slang-crew', 'slang', 'Wir sehen uns!', 'увидимся!', 'see you around!', [
      ex('Muss los, [[wir sehen uns]]!', 'Мне пора, увидимся!', 'Got to go, see you around!'),
      ex('Alles klar, [[wir sehen uns]] im Park.', 'Ладно, увидимся в парке.', 'All right, see you in the park.'),
      ex('[[Wir sehen uns]], Jungs!', 'Увидимся, пацаны!', 'See you around, lads!')], ['Непринуждённое прощание, без конкретной даты.', 'A casual goodbye without a fixed date.']),
    S('exp-slang-w7-jungs-und-maedels', 'slang-crew', 'slang', 'Jungs und Mädels', 'пацаны и девчонки', 'boys and girls, lads and lasses', [
      ex('Auf geht’s, [[Jungs und Mädels]]!', 'Вперёд, пацаны и девчонки!', 'Let’s go, boys and girls!'),
      ex('Na, [[Jungs und Mädels]], wie war’s?', 'Ну что, пацаны и девчонки, как прошло?', 'Well, boys and girls, how was it?'),
      ex('Alle [[Jungs und Mädels]] aus dem Kurs kommen mit.', 'Все пацаны и девчонки с курса идут с нами.', 'All the lads and girls from the course are coming.')], ['Бодрое обращение к смешанной компании.', 'A cheerful way to address a mixed group.']),
    S('exp-slang-w7-dicker', 'slang-crew', 'slang', 'Dicker', 'братан, толстый (обращение)', 'dude, man', [
      ex('[[Dicker]], was war das denn?', 'Братан, что это было?', 'Dude, what was that?'),
      ex('Entspann dich, [[Dicker]].', 'Расслабься, братан.', 'Relax, dude.'),
      ex('[[Dicker]], ich bin so müde.', 'Братан, я так устал.', 'Man, I’m so tired.')], ['Изначально «толстяк»; среди друзей вес ни при чём, но чужого можно обидеть.', 'Literally “fatty”; among friends weight has nothing to do with it, but a stranger may be offended.']),
    S('exp-slang-w7-gruess-dich', 'slang-crew', 'slang', 'Grüß dich!', 'привет!', 'hi there!', [
      ex('Ah, [[grüß dich]], Karin!', 'А, привет, Карин!', 'Ah, hi there, Karin!'),
      ex('[[Grüß dich]], komm rein!', 'Привет, заходи!', 'Hi there, come in!'),
      ex('Na, [[grüß dich]], alter Freund!', 'Ну, привет, старый друг!', 'Well, hello, old friend!')], ['Дружелюбно, часто на юге Германии и в Австрии; группе говорят „Grüßt euch!“.', 'Friendly, common in southern Germany and Austria; to a group you say “Grüßt euch!”.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('exp-slang-w7-no-front-aber', 'slang-react', 'slang', 'No front, aber …', 'без обид, но …', 'no offence, but …', [
      ex('[[No front, aber]] das Shirt ist hässlich.', 'Без обид, но футболка уродская.', 'No offence, but that shirt is ugly.'),
      ex('[[No front, aber]] du singst schief.', 'Без обид, но ты фальшивишь.', 'No offence, but you’re singing off-key.'),
      ex('[[No front, aber]] das war echt schwach.', 'Без обид, но это было реально слабо.', 'No offence, but that was really weak.')], ['Смягчает критику, которая следом; часто звучит неискренне.', 'Meant to soften the criticism that follows; often sounds insincere.']),
    S('exp-slang-w7-ich-kann-nicht-mehr', 'slang-react', 'slang', 'Ich kann nicht mehr!', 'я не могу!, умираю!', 'I’m dying!', [
      ex('Sein Tanz, haha, [[ich kann nicht mehr]]!', 'Его танец, ха-ха, я не могу!', 'His dancing, haha, I’m dying!'),
      ex('Schau dir die Katze an, [[ich kann nicht mehr]]!', 'Посмотри на кота, умираю!', 'Look at the cat, I’m dying!'),
      ex('Hör auf, [[ich kann nicht mehr]]!', 'Хватит, я не могу!', 'Stop it, I’m dying!')], ['Здесь — от смеха; в другом контексте — «я больше не выдержу».', 'Here because you’re laughing so hard; otherwise it means “I can’t take any more”.']),
    S('exp-slang-w7-voll', 'slang-react', 'slang', 'Voll!', 'точно!, ещё как!', 'totally!', [
      ex('„War das Konzert gut?“ – „[[Voll]]!“', '«Концерт хороший был?» — «Ещё как!»', '“Was the concert good?” – “Totally!”'),
      ex('„Der nervt.“ – „[[Voll]].“', '«Он бесит». — «Точно».', '“He’s annoying.” – “Totally.”'),
      ex('Das ist [[voll]] unfair!', 'Это капец как нечестно!', 'That’s so unfair!')], ['Полное согласие; ещё и усилитель: „voll müde“.', 'Full agreement; also an intensifier: “voll müde”.']),
    S('exp-slang-w7-nice', 'slang-react', 'slang', 'Nice!', 'класс!', 'nice!', [
      ex('Du hast den Job? [[Nice]]!', 'Тебе дали работу? Класс!', 'You got the job? Nice!'),
      ex('Echt [[nice]] hier.', 'Реально классно тут.', 'It’s really nice here.'),
      ex('Zwei Karten umsonst? [[Nice]]!', 'Два билета бесплатно? Класс!', 'Two free tickets? Nice!')], ['Английское слово, самая ходовая похвала у молодёжи.', 'The English word, young people’s everyday word of praise.']),
    S('exp-slang-w7-mega', 'slang-react', 'slang', 'Mega!', 'супер!, мега!', 'awesome!', [
      ex('Der Ausblick ist [[mega]]!', 'Вид просто супер!', 'The view is awesome!'),
      ex('Das war [[mega]] lecker.', 'Это было супервкусно.', 'That was super tasty.'),
      ex('Du kommst auch? [[Mega]]!', 'Ты тоже придёшь? Супер!', 'You’re coming too? Awesome!')], ['И самостоятельно, и как усилитель: „mega lecker“.', 'On its own or as an intensifier: “mega lecker”.']),
    S('exp-slang-w7-ach-du-scheisse', 'slang-react', 'slang', 'Ach du Scheiße!', 'ох ни фига себе!', 'holy shit!', [
      ex('[[Ach du Scheiße]], der Keller steht unter Wasser!', 'Ни фига себе, подвал затопило!', 'Holy shit, the cellar’s flooded!'),
      ex('[[Ach du Scheiße]], ist das teuer!', 'Ни фига себе, как дорого!', 'Holy shit, that’s expensive!'),
      ex('[[Ach du Scheiße]], ich habe die Prüfung vergessen!', 'Ох блин, я забыл про экзамен!', 'Holy shit, I forgot about the exam!')], ['Грубовато: испуг или удивление. Мягче: „Ach du Schreck!“', 'Vulgar; shock or surprise. Milder: “Ach du Schreck!”']),
    S('exp-slang-w7-was-geht-denn-hier-ab', 'slang-react', 'slang', 'Was geht denn hier ab?', 'что тут творится?', 'what’s going on here?', [
      ex('Musik um drei Uhr nachts? [[Was geht denn hier ab]]?', 'Музыка в три часа ночи? Что тут творится?', 'Music at three in the morning? What’s going on here?'),
      ex('[[Was geht denn hier ab]], Party ohne mich?', 'Что тут творится, вечеринка без меня?', 'What’s going on here, a party without me?'),
      ex('Überall Polizei. [[Was geht denn hier ab]]?', 'Всюду полиция. Что тут творится?', 'Police everywhere. What’s going on here?')], ['Удивление или возмущение, когда застаёшь что-то странное.', 'Surprise or annoyance when you walk in on something strange.']),
    S('exp-slang-w7-easy', 'slang-react', 'slang', 'Easy!', 'легко!, без проблем!', 'easy!', [
      ex('„Schaffst du das bis Freitag?“ – „[[Easy]]!“', '«Успеешь до пятницы?» — «Легко!»', '“Can you do it by Friday?” – “Easy!”'),
      ex('Bleib [[easy]], wir haben Zeit.', 'Спокойно, время есть.', 'Take it easy, we’ve got time.'),
      ex('Die Prüfung war voll [[easy]].', 'Экзамен был вообще лёгкий.', 'The exam was dead easy.')], ['«Без проблем» или «спокойно».', 'Means “no problem” or “take it easy”.']),
    S('exp-slang-w7-willst-du-mich-verarschen', 'slang-react', 'slang', 'Willst du mich verarschen?', 'ты издеваешься?', 'are you taking the piss?', [
      ex('Hundert Euro Strafe? [[Willst du mich verarschen]]?', 'Штраф сто евро? Ты издеваешься?', 'A hundred-euro fine? Are you taking the piss?'),
      ex('Schon wieder zu spät, [[willst du mich verarschen]]?', 'Опять опоздал, ты издеваешься?', 'Late again, are you taking the piss?'),
      ex('Das soll Kunst sein? [[Willst du mich verarschen]]?', 'И это искусство? Ты издеваешься?', 'That’s supposed to be art? Are you taking the piss?')], ['Грубо; мягче — „Willst du mich veräppeln?“', 'Vulgar; the mild version is “Willst du mich veräppeln?”']),
    S('exp-slang-w7-nicht-dein-ernst', 'slang-react', 'slang', 'Nicht dein Ernst!', 'да ладно!, ты серьёзно?!', 'you can’t be serious!', [
      ex('Du hast ihn geheiratet? [[Nicht dein Ernst]]!', 'Ты вышла за него? Да ладно!', 'You married him? You can’t be serious!'),
      ex('Kein Kaffee mehr da? [[Nicht dein Ernst]]!', 'Кофе кончился? Ты серьёзно?!', 'No coffee left? You can’t be serious!'),
      ex('[[Nicht dein Ernst]], das war mein letztes Bier!', 'Да ладно, это было моё последнее пиво!', 'You can’t be serious, that was my last beer!')], ['Недоверие и возмущение; грубым не считается.', 'Disbelief or indignation; not rude.']),
    S('exp-slang-w7-kannste-knicken', 'slang-react', 'slang', 'Kannste knicken!', 'можешь забыть!, фигушки!', 'forget it!', [
      ex('Urlaub im Dezember? [[Kannste knicken]]!', 'Отпуск в декабре? Можешь забыть!', 'Holiday in December? Forget it!'),
      ex('Ohne Reservierung [[kannste]] den Laden [[knicken]].', 'Без брони можешь про это заведение забыть.', 'Without a booking you can forget that place.'),
      ex('Geld zurück? [[Kannste knicken]].', 'Деньги обратно? Фигушки.', 'Your money back? Forget it.')], ['= „Das kannst du vergessen!“; „kannste“ — от „kannst du“.', '= “Das kannst du vergessen!”; “kannste” is short for “kannst du”.']),
    S('exp-slang-w7-hae', 'slang-react', 'slang', 'Hä?', 'чё?, а?', 'huh?', [
      ex('[[Hä]]? Was hat er gesagt?', 'Чё? Что он сказал?', 'Huh? What did he say?'),
      ex('[[Hä]], das verstehe ich nicht.', 'А? Не понимаю.', 'Huh, I don’t get it.'),
      ex('Morgen ist Feiertag? [[Hä]]?', 'Завтра выходной? Чего?', 'It’s a public holiday tomorrow? Huh?')], ['Непонимание; в адрес старших и клиентов звучит невежливо.', 'You didn’t understand; impolite to customers or older people.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('exp-slang-w7-der-spinner', 'slang-people', 'slang', 'der Spinner', 'псих, чудик', 'nutter, weirdo', [
      ex('Du willst im Januar zelten? Du [[Spinner]]!', 'Хочешь в январе в палатку? Ну ты чудик!', 'Camping in January? You nutter!'),
      ex('Der [[Spinner]] fährt ohne Licht.', 'Этот псих едет без фар.', 'That nutter is driving without lights.'),
      ex('Alle hielten ihn für einen [[Spinner]].', 'Все считали его чудиком.', 'Everyone thought he was a weirdo.')], ['От друга звучит беззлобно, от незнакомца — обидно.', 'Harmless from a friend, insulting from a stranger.']),
    S('exp-slang-w7-der-angeber', 'slang-people', 'slang', 'der Angeber', 'хвастун, понторез', 'show-off', [
      ex('Schon wieder eine neue Uhr, so ein [[Angeber]]!', 'Опять новые часы, вот понторез!', 'Another new watch, what a show-off!'),
      ex('Er ist ein [[Angeber]], aber ein netter.', 'Он хвастун, но милый.', 'He’s a show-off, but a nice one.'),
      ex('Glaub dem [[Angeber]] kein Wort.', 'Не верь ни слову этого хвастуна.', 'Don’t believe a word that show-off says.')], ['Обычное разговорное слово; женщина — die Angeberin.', 'Ordinary colloquial word; for a woman, die Angeberin.']),
    S('exp-slang-w7-der-schleimer', 'slang-people', 'slang', 'der Schleimer', 'подлиза', 'creep, suck-up', [
      ex('Er lobt die Chefin jeden Tag, dieser [[Schleimer]].', 'Он каждый день хвалит начальницу, подлиза.', 'He praises the boss every day, the suck-up.'),
      ex('In der Schule galt sie als [[Schleimerin]].', 'В школе её считали подлизой.', 'At school she had a name for being a suck-up.'),
      ex('Sei kein [[Schleimer]] und sag die Wahrheit.', 'Не будь подлизой, скажи правду.', 'Don’t be a suck-up, tell the truth.')], ['О том, кто льстит начальству или учителям.', 'Somebody who sucks up to bosses or teachers.']),
    S('exp-slang-w7-die-nervensaege', 'slang-people', 'slang', 'die Nervensäge', 'зануда, достающий человек', 'pain in the neck', [
      ex('Mein kleiner Bruder ist eine [[Nervensäge]].', 'Мой младший брат кого угодно достанет.', 'My little brother is a pain in the neck.'),
      ex('Diese [[Nervensäge]] ruft fünfmal am Tag an.', 'Этот зануда звонит по пять раз на дню.', 'That pain in the neck calls five times a day.'),
      ex('Hör auf, du [[Nervensäge]]!', 'Прекрати, достал!', 'Stop it, you pest!')], ['«Пила для нервов»; часто о детях, полушутя.', 'Literally “nerve saw”; often half-jokingly about children.']),
    S('exp-slang-w7-das-weichei', 'slang-people', 'slang', 'das Weichei', 'тряпка, слабак', 'wimp', [
      ex('Spring schon, du [[Weichei]]!', 'Прыгай уже, слабак!', 'Jump, you wimp!'),
      ex('Bei zehn Grad eine Mütze? So ein [[Weichei]].', 'Шапка в десять градусов? Вот тряпка.', 'A woolly hat at ten degrees? What a wimp.'),
      ex('Er ist kein [[Weichei]], er hat nur Respekt vor der Höhe.', 'Он не слабак, просто побаивается высоты.', 'He’s not a wimp, he’s just wary of heights.')], ['Обидно, хотя среди друзей говорят и в шутку.', 'Insulting, although friends also use it as a joke.']),
    S('exp-slang-w7-der-trottel', 'slang-people', 'slang', 'der Trottel', 'болван, растяпа', 'twit, dope', [
      ex('Ich [[Trottel]] habe den Schlüssel drinnen gelassen.', 'Я, болван, оставил ключ внутри.', 'Like a twit, I left the key inside.'),
      ex('Welcher [[Trottel]] parkt so?', 'Какой болван так паркуется?', 'What sort of twit parks like that?'),
      ex('Er ist kein [[Trottel]], nur zerstreut.', 'Он не болван, просто рассеянный.', 'He’s not a dope, just absent-minded.')], ['Мягче, чем „Idiot“; о себе — вполне безобидно.', 'Milder than “Idiot”; harmless when you mean yourself.']),
    S('exp-slang-w7-die-labertasche', 'slang-people', 'slang', 'die Labertasche', 'болтун, трепло', 'chatterbox, windbag', [
      ex('Mein Friseur ist eine echte [[Labertasche]].', 'Мой парикмахер — тот ещё болтун.', 'My hairdresser is a real chatterbox.'),
      ex('Komm zum Punkt, du [[Labertasche]].', 'Ближе к делу, болтун.', 'Get to the point, you windbag.'),
      ex('Mit der [[Labertasche]] telefoniere ich nie unter einer Stunde.', 'С этим треплом я меньше часа по телефону не говорю.', 'I’m never on the phone to that chatterbox for less than an hour.')], ['От „labern“ — трепаться; скорее добродушно.', 'From “labern”, to waffle; usually good-natured.']),
    S('exp-slang-w7-der-stubenhocker', 'slang-people', 'slang', 'der Stubenhocker', 'домосед', 'homebody, stay-at-home', [
      ex('Komm raus, du [[Stubenhocker]]!', 'Выходи на улицу, домосед!', 'Come outside, you stay-at-home!'),
      ex('Im Winter werde ich zum [[Stubenhocker]].', 'Зимой я превращаюсь в домоседа.', 'In winter I turn into a homebody.'),
      ex('Ihr Sohn ist ein [[Stubenhocker]] und liest den ganzen Tag.', 'Её сын — домосед и весь день читает.', 'Her son is a homebody and reads all day.')], ['С лёгким упрёком: всё время сидит дома.', 'Slightly reproachful: somebody who never leaves the house.']),
    S('exp-slang-w7-der-schisser', 'slang-people', 'slang', 'der Schisser', 'трус, ссыкун', 'scaredy-cat, chicken', [
      ex('Komm mit in die Achterbahn, du [[Schisser]]!', 'Пошли на американские горки, трусишка!', 'Come on the roller coaster, you chicken!'),
      ex('Bei Gewitter bin ich ein echter [[Schisser]].', 'В грозу я настоящий трус.', 'I’m a real scaredy-cat in thunderstorms.'),
      ex('Der [[Schisser]] hat schon wieder abgesagt.', 'Этот трус опять отказался.', 'The chicken has pulled out again.')], ['Грубовато, но среди друзей обычно в шутку.', 'Slightly vulgar, but usually a joke among friends.']),
    S('exp-slang-w7-der-hammertyp', 'slang-people', 'slang', 'der Hammertyp', 'классный парень', 'great guy', [
      ex('Dein Opa ist ein [[Hammertyp]].', 'Твой дед — классный мужик.', 'Your grandad is a great guy.'),
      ex('So ein [[Hammertyp]], und er ist noch Single!', 'Такой классный парень, и до сих пор один!', 'Such a great guy, and he’s still single!'),
      ex('Der neue Trainer ist ein [[Hammertyp]].', 'Новый тренер — классный мужик.', 'The new coach is a great guy.')], ['Восторженно; можно сказать и „Hammerfrau“.', 'Enthusiastic praise; “Hammerfrau” exists too.']),
    S('exp-slang-w7-der-chaot', 'slang-people', 'slang', 'der Chaot', 'раздолбай, человек-хаос', 'scatterbrain, messy person', [
      ex('Mein Mitbewohner ist ein liebenswerter [[Chaot]].', 'Мой сосед по квартире — милый раздолбай.', 'My flatmate is a lovable scatterbrain.'),
      ex('Ich bin so ein [[Chaot]], wo ist mein Pass?', 'Я такой раздолбай, где мой паспорт?', 'I’m such a scatterbrain, where’s my passport?'),
      ex('Bei diesen [[Chaoten]] findet man nie eine saubere Tasse.', 'У этих раздолбаев никогда не найдёшь чистой чашки.', 'You can never find a clean cup with those messy lot.')], ['О неорганизованном человеке; о радикалах в новостях — «погромщик».', 'A disorganised person; in the news also “rioter”.']),
    S('exp-slang-w7-der-korinthenkacker', 'slang-people', 'slang', 'der Korinthenkacker', 'буквоед, крохобор', 'nit-picker', [
      ex('Zwei Cent Differenz, dieser [[Korinthenkacker]]!', 'Разница в два цента, вот крохобор!', 'Two cents’ difference, what a nit-picker!'),
      ex('Unser Hausmeister ist ein [[Korinthenkacker]].', 'Наш завхоз — буквоед.', 'Our caretaker is a nit-picker.'),
      ex('Ich will kein [[Korinthenkacker]] sein, aber da fehlt ein Komma.', 'Не хочу быть буквоедом, но тут не хватает запятой.', 'I don’t want to be a nit-picker, but there’s a comma missing.')], ['Грубовато-смешно о мелочном педанте; вежливо — „der Pedant“.', 'Vulgar but funny word for a petty pedant; politely, “der Pedant”.']),
    S('exp-slang-w7-die-rampensau', 'slang-people', 'slang', 'die Rampensau', 'прирождённый артист, душа сцены', 'born performer', [
      ex('Auf der Bühne wird sie zur [[Rampensau]].', 'На сцене она в своей стихии.', 'On stage she turns into a born performer.'),
      ex('Er ist schüchtern, aber vor Publikum eine [[Rampensau]].', 'Он стеснительный, но перед публикой — прирождённый артист.', 'He’s shy, but in front of an audience he’s a born performer.'),
      ex('Für so eine Show braucht man eine [[Rampensau]].', 'Для такого шоу нужен прирождённый артист.', 'You need a born performer for a show like that.')], ['Несмотря на „Sau“, это комплимент: человек обожает сцену.', 'Despite the “Sau” it is a compliment: somebody who loves the stage.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('exp-slang-w7-blank-sein', 'slang-life', 'slang', 'blank sein', 'быть на мели, без гроша', 'to be broke, skint', [
      ex('Am Monatsende bin ich immer [[blank]].', 'В конце месяца я всегда на мели.', 'I’m always broke at the end of the month.'),
      ex('Nach dem Umzug waren wir total [[blank]].', 'После переезда мы были совсем без гроша.', 'After the move we were totally skint.'),
      ex('Ich komme nicht mit, ich bin [[blank]].', 'Я не иду, я на мели.', 'I’m not coming, I’m broke.')], ['О деньгах; не путать с „blank“ — «голый, блестящий».', 'About money; “blank” otherwise means “bare” or “shiny”.']),
    S('exp-slang-w7-der-fuffi', 'slang-life', 'slang', 'der Fuffi', 'полтинник (50 евро)', 'fifty-euro note', [
      ex('Leihst du mir einen [[Fuffi]]?', 'Одолжишь полтинник?', 'Can you lend me fifty?'),
      ex('Das Ticket kostet einen [[Fuffi]].', 'Билет стоит полтинник.', 'The ticket costs fifty euros.'),
      ex('Ich habe nur noch einen [[Fuffi]] dabei.', 'У меня с собой только полтинник.', 'I’ve only got a fifty on me.')], ['Также der Zehner, der Zwanni, der Hunni.', 'Compare der Zehner, der Zwanni, der Hunni.']),
    S('exp-slang-w7-vorgluehen', 'slang-life', 'slang', 'vorglühen', 'разогреваться (пить перед клубом)', 'to have pre-drinks', [
      ex('Wir [[glühen]] bei Tom [[vor]] und gehen dann in den Club.', 'Разогреваемся у Тома, а потом в клуб.', 'We’re having pre-drinks at Tom’s and then going to the club.'),
      ex('Sie haben so lange [[vorgeglüht]], dass sie den Zug verpasst haben.', 'Они так долго разогревались, что опоздали на поезд.', 'They spent so long on pre-drinks that they missed the train.'),
      ex('Kommst du heute mit zum [[Vorglühen]]?', 'Придёшь сегодня на разогрев?', 'Are you coming for pre-drinks tonight?')], ['Пить дома, прежде чем идти в бар или клуб.', 'To drink at home before going out.']),
    S('exp-slang-w7-versacken', 'slang-life', 'slang', 'versacken', 'зависнуть (в баре)', 'to end up staying out', [
      ex('Wir sind gestern in der Kneipe [[versackt]].', 'Вчера мы зависли в баре.', 'We ended up staying at the pub till late last night.'),
      ex('Pass auf, dass du nicht wieder [[versackst]].', 'Смотри, опять не зависни.', 'Mind you don’t end up staying out all night again.'),
      ex('Nach der Arbeit bin ich bei Kollegen [[versackt]].', 'После работы я завис у коллег.', 'After work I ended up at some colleagues’ place for hours.')], ['Хотел выпить одно пиво, а просидел до утра.', 'You meant to have one beer and stayed till morning.']),
    S('exp-slang-w7-die-mucke', 'slang-life', 'slang', 'die Mucke', 'музон', 'tunes, music', [
      ex('Mach mal die [[Mucke]] lauter!', 'Сделай музон погромче!', 'Turn the tunes up!'),
      ex('Er hört nur alte [[Mucke]].', 'Он слушает только старый музон.', 'He only listens to old music.'),
      ex('Gute [[Mucke]], gutes Essen, gute Leute.', 'Хороший музон, хорошая еда, хорошие люди.', 'Good tunes, good food, good people.')], ['Непринуждённое слово для музыки; ещё и концерт музыкантов.', 'Casual word for music; musicians also use it for a gig.']),
    S('exp-slang-w7-die-oeffis', 'slang-life', 'slang', 'die Öffis', 'общественный транспорт', 'public transport', [
      ex('Mit den [[Öffis]] bist du schneller da.', 'На общественном транспорте доберёшься быстрее.', 'You’ll get there faster by public transport.'),
      ex('Die [[Öffis]] fahren nachts nur jede Stunde.', 'Ночью транспорт ходит только раз в час.', 'At night public transport only runs once an hour.'),
      ex('Ich nehme lieber die [[Öffis]] als das Auto.', 'Я лучше поеду на транспорте, чем на машине.', 'I’d rather take public transport than the car.')], ['Изначально австрийское слово; только во множественном числе.', 'Originally Austrian; plural only.']),
    S('exp-slang-w7-malochen', 'slang-life', 'slang', 'malochen', 'вкалывать', 'to slog, to graft', [
      ex('Mein Opa hat vierzig Jahre unter Tage [[malocht]].', 'Мой дед сорок лет вкалывал в шахте.', 'My grandad slogged away down the pit for forty years.'),
      ex('Ich [[maloche]] die ganze Woche, da will ich sonntags schlafen.', 'Я всю неделю вкалываю, в воскресенье хочу поспать.', 'I graft all week, so on Sundays I want to sleep.'),
      ex('Sie [[malochen]] auf dem Bau.', 'Они вкалывают на стройке.', 'They slog away on a building site.')], ['Из идиша через язык шахтёров Рура; о тяжёлом физическом труде.', 'From Yiddish via Ruhr miners’ speech; hard physical work.']),
    S('exp-slang-w7-jobben', 'slang-life', 'slang', 'jobben', 'подрабатывать', 'to do casual work', [
      ex('In den Ferien [[jobbe]] ich im Freibad.', 'На каникулах я подрабатываю в бассейне.', 'I work at the outdoor pool in the holidays.'),
      ex('Sie hat neben dem Studium in einer Bar [[gejobbt]].', 'Во время учёбы она подрабатывала в баре.', 'She worked in a bar while she was studying.'),
      ex('Er [[jobbt]] als Fahrradkurier.', 'Он подрабатывает велокурьером.', 'He’s got a casual job as a bike courier.')], ['Временная работа, особенно студенческая.', 'Temporary work, typically by students.']),
    S('exp-slang-w7-einen-lauf-haben', 'slang-life', 'slang', 'einen Lauf haben', 'быть в ударе', 'to be on a roll', [
      ex('Drei Siege, die Mannschaft [[hat einen Lauf]].', 'Три победы, команда в ударе.', 'Three wins, the team’s on a roll.'),
      ex('Ich [[habe]] gerade [[einen Lauf]], stör mich nicht!', 'Я сейчас в ударе, не мешай!', 'I’m on a roll, don’t disturb me!'),
      ex('Letztes Jahr [[hatte]] sie beruflich [[einen Lauf]].', 'В прошлом году в работе ей везло.', 'Last year she was on a roll at work.')], ['Изначально из спорта: удача идёт одна за другой.', 'Originally from sport: one success after another.']),
    S('exp-slang-w7-der-absacker', 'slang-life', 'slang', 'der Absacker', 'посошок', 'nightcap, one for the road', [
      ex('Kommt ihr noch auf einen [[Absacker]] mit?', 'Зайдёте ещё на посошок?', 'Are you coming for a nightcap?'),
      ex('Nur ein [[Absacker]], dann gehen wir.', 'Только на посошок, и пойдём.', 'Just one for the road, then we’ll go.'),
      ex('Aus dem [[Absacker]] wurden drei.', 'Посошок превратился в три.', 'One nightcap turned into three.')], ['Последний бокал в конце вечера.', 'The last drink of the evening.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('exp-slang-w7-der-mistkerl', 'slang-rude', 'slang', 'der Mistkerl', 'негодяй, гад', 'bastard, scumbag', [
      ex('Dieser [[Mistkerl]] hat mich belogen!', 'Этот гад мне соврал!', 'That bastard lied to me!'),
      ex('Der [[Mistkerl]] ist einfach weggefahren.', 'Этот негодяй просто уехал.', 'The scumbag just drove off.'),
      ex('Lass mich in Ruhe, du [[Mistkerl]]!', 'Отстань от меня, гад!', 'Leave me alone, you bastard!')], ['Сильное ругательство, но без мата; можно услышать и в кино днём.', 'A strong insult without a taboo word; you hear it even in daytime films.']),
    S('exp-slang-w7-die-schlampe', 'slang-rude', 'slang', 'die Schlampe', 'шлюха; неряха', 'slut', [
      ex('Er hat sie „[[Schlampe]]“ genannt und wurde angezeigt.', 'Он обозвал её «шлюхой», и на него подали заявление.', 'He called her a “slut” and was reported to the police.'),
      ex('Niemand hat das Recht, dich [[Schlampe]] zu nennen.', 'Никто не имеет права называть тебя шлюхой.', 'Nobody has the right to call you a slut.'),
      ex('Im Film schreit sie: „Du [[Schlampe]]!“', 'В фильме она кричит: «Шлюха!»', 'In the film she shouts, “You slut!”')], ['Очень оскорбительно и сексистски. Знать, чтобы понимать; самому не говорить.', 'Very offensive and sexist. Know it to understand it; don’t say it.']),
    S('exp-slang-w7-hau-ab', 'slang-rude', 'slang', 'Hau ab!', 'вали отсюда!', 'get lost!', [
      ex('[[Hau ab]], oder ich rufe die Polizei!', 'Вали отсюда, или я вызову полицию!', 'Get lost or I’ll call the police!'),
      ex('Ich will dich nicht mehr sehen, [[hau ab]]!', 'Видеть тебя больше не хочу, вали!', 'I don’t want to see you any more, get lost!'),
      ex('[[Hau]] endlich [[ab]] und lass mich schlafen!', 'Вали уже и дай мне поспать!', 'Just get lost and let me sleep!')], ['Грубо и агрессивно; помягче — „Lass mich in Ruhe!“', 'Rude and aggressive; “Lass mich in Ruhe!” is milder.']),
    S('exp-slang-w7-kacken', 'slang-rude', 'slang', 'kacken', 'срать', 'to crap, to shit', [
      ex('Der Hund hat auf den Teppich [[gekackt]].', 'Собака насрала на ковёр.', 'The dog crapped on the carpet.'),
      ex('Ich muss mal [[kacken]].', 'Мне надо посрать.', 'I need a crap.'),
      ex('Irgendein Vogel hat aufs Auto [[gekackt]].', 'Какая-то птица насрала на машину.', 'Some bird crapped on the car.')], ['Вульгарно; детям и врачу говорят „Aa machen“ и „Stuhlgang haben“.', 'Vulgar; with children say “Aa machen”, to a doctor “Stuhlgang haben”.']),
    S('exp-slang-w7-verkackt', 'slang-rude', 'slang', 'verkackt', 'запорол, просрал', 'screwed up', [
      ex('Ich habe die Matheprüfung total [[verkackt]].', 'Я полностью запорол экзамен по математике.', 'I totally screwed up the maths exam.'),
      ex('Er hat es bei ihr [[verkackt]].', 'Он всё с ней просрал.', 'He’s blown it with her.'),
      ex('Wer hat das [[verkackt]]?', 'Кто это запорол?', 'Who screwed this up?')], ['От „verkacken“ — всё испортить; грубовато, но у молодёжи обычно.', 'From “verkacken”, to blow it; vulgar but common among young people.']),
    S('exp-slang-w7-beschissen', 'slang-rude', 'slang', 'beschissen', 'хреновый, дерьмовый', 'shitty', [
      ex('Mir geht’s [[beschissen]].', 'Мне хреново.', 'I feel shitty.'),
      ex('Was für ein [[beschissenes]] Wetter!', 'Какая дерьмовая погода!', 'What shitty weather!'),
      ex('Der Service war einfach [[beschissen]].', 'Обслуживание было просто дерьмовое.', 'The service was just shitty.')], ['От „scheißen“; прилично — „miserabel“.', 'From “scheißen”; the polite word is “miserabel”.']),
    S('exp-slang-w7-am-arsch', 'slang-rude', 'slang', 'am Arsch', 'в заднице, накрылся', 'knackered, screwed', [
      ex('Mein Handy ist [[am Arsch]].', 'Мой телефон накрылся.', 'My phone’s knackered.'),
      ex('Nach der Schicht bin ich völlig [[am Arsch]].', 'После смены я полностью без сил.', 'I’m absolutely knackered after my shift.'),
      ex('Wenn das rauskommt, sind wir [[am Arsch]].', 'Если это всплывёт, нам крышка.', 'If that gets out, we’re screwed.')], ['О вещах — «сломан», о людях — «без сил» или «в беде».', 'Of things “broken”, of people “exhausted” or “in trouble”.']),
    S('exp-slang-w7-du-kannst-mich-mal', 'slang-rude', 'slang', 'Du kannst mich mal!', 'пошёл ты!', 'get stuffed!', [
      ex('Noch eine Überstunde? [[Du kannst mich mal]]!', 'Ещё сверхурочные? Да пошёл ты!', 'More overtime? Get stuffed!'),
      ex('Ach, [[du kannst mich mal]] mit deinen Regeln!', 'Да пошёл ты со своими правилами!', 'Oh, get stuffed with your rules!'),
      ex('Sie sagte nur „[[Du kannst mich mal]]“ und ging.', 'Она только бросила «пошёл ты» и ушла.', 'She just said “get stuffed” and left.')], ['Недосказанное „… am Arsch lecken“; грубо, но без мата.', 'The unfinished “… am Arsch lecken”; rude, but the taboo word is left out.']),
    S('exp-slang-w7-der-drecksack', 'slang-rude', 'slang', 'der Drecksack', 'подонок, сволочь', 'scumbag', [
      ex('Der [[Drecksack]] schuldet mir noch Geld.', 'Этот подонок до сих пор должен мне денег.', 'That scumbag still owes me money.'),
      ex('So ein [[Drecksack]], er hat den Hund ausgesetzt!', 'Вот сволочь, он бросил собаку!', 'What a scumbag, he abandoned the dog!'),
      ex('Im Krimi ist der nette Arzt der [[Drecksack]].', 'В детективе подонком оказывается милый врач.', 'In the crime story the nice doctor turns out to be the scumbag.')], ['Сильное ругательство, почти всегда о мужчине.', 'A strong insult, nearly always for a man.']),
    S('exp-slang-w7-der-bastard', 'slang-rude', 'slang', 'der Bastard', 'ублюдок', 'bastard', [
      ex('Du verdammter [[Bastard]]!', 'Проклятый ублюдок!', 'You bloody bastard!'),
      ex('Die [[Bastarde]] haben mein Rad geklaut.', 'Эти ублюдки украли мой велосипед.', 'The bastards nicked my bike.'),
      ex('„[[Bastard]]“, zischte sie.', '«Ублюдок», — прошипела она.', '“Bastard,” she hissed.')], ['Оскорбительно; о собаке-полукровке раньше говорили нейтрально.', 'Offensive; it used to be a neutral word for a mongrel dog.']),
    S('exp-slang-w7-verdammte-scheisse', 'slang-rude', 'slang', 'verdammte Scheiße!', 'чёрт возьми!, твою мать!', 'bloody hell!, fuck!', [
      ex('[[Verdammte Scheiße]], der Zug ist weg!', 'Твою мать, поезд ушёл!', 'Bloody hell, the train’s gone!'),
      ex('[[Verdammte Scheiße]], tut das weh!', 'Чёрт возьми, как больно!', 'Fuck, that hurts!'),
      ex('Wo ist, [[verdammte Scheiße]], mein Schlüssel?', 'Где, твою мать, мой ключ?', 'Where the fuck is my key?')], ['Сильное ругательство от злости, ни на кого не направлено.', 'Strong swearing out of anger, not aimed at anybody.']),
    S('exp-slang-w7-der-pisser', 'slang-rude', 'slang', 'der Pisser', 'козёл, говнюк', 'prick', [
      ex('Der [[Pisser]] hat mir den Parkplatz geklaut.', 'Этот козёл занял моё место.', 'That prick stole my parking space.'),
      ex('Was will der [[Pisser]] denn?', 'Чего этому говнюку надо?', 'What does that prick want?'),
      ex('Halt dich fern von dem [[Pisser]].', 'Держись подальше от этого говнюка.', 'Stay away from that prick.')], ['Оскорбительно; буквально — «тот, кто мочится».', 'Offensive; literally “pisser”.']),
    S('exp-slang-w7-auf-den-sack-gehen', 'slang-rude', 'slang', 'auf den Sack gehen', 'задалбывать', 'to get on someone’s tits', [
      ex('Du [[gehst]] mir echt [[auf den Sack]]!', 'Ты меня реально задолбал!', 'You’re really pissing me off!'),
      ex('Die Werbung [[geht]] allen [[auf den Sack]].', 'Эта реклама всех задолбала.', 'Everyone’s pissed off with that advert.'),
      ex('Hör auf, mir [[auf den Sack zu gehen]]!', 'Хватит меня задалбывать!', 'Stop pissing me off!')], ['Вульгарно; прилично — „auf die Nerven gehen“.', 'Vulgar; the polite version is “auf die Nerven gehen”.']),
    S('exp-slang-w7-der-arschkriecher', 'slang-rude', 'slang', 'der Arschkriecher', 'жополиз', 'arse-licker', [
      ex('Er wurde befördert, der [[Arschkriecher]].', 'Его повысили, жополиза.', 'He got promoted, the arse-licker.'),
      ex('Ich bin kein [[Arschkriecher]], ich finde die Idee wirklich gut.', 'Я не жополиз, мне правда нравится идея.', 'I’m not an arse-licker, I really do like the idea.'),
      ex('Unter dem alten Chef gab es nur [[Arschkriecher]].', 'При старом шефе были одни жополизы.', 'Under the old boss there were nothing but arse-lickers.')], ['Вульгарный вариант слова „Schleimer“.', 'The vulgar version of “Schleimer”.']),
    S('exp-slang-w7-die-fresse', 'slang-rude', 'slang', 'die Fresse', 'рожа, хлебало', 'gob, mug', [
      ex('Er hat eine auf die [[Fresse]] bekommen.', 'Он получил по роже.', 'He got a smack in the gob.'),
      ex('Ich bin mit der Idee voll auf die [[Fresse]] geflogen.', 'С этой идеей я конкретно облажался.', 'I fell flat on my face with that idea.'),
      ex('Was ziehst du für eine [[Fresse]]?', 'Чего рожу скорчил?', 'What are you pulling that face for?')], ['Грубое слово для лица и рта; „auf die Fresse fallen“ — потерпеть провал.', 'Vulgar word for face or mouth; “auf die Fresse fallen” is to fail badly.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('exp-w7-ach-so-ist-das', 'everyday-respond', 'B2', 'neutral', 'Ach so ist das!', 'Вот оно что!', 'So that’s how it is!',
      ex('Ihr seid Geschwister? [[Ach so ist das]]!', 'Вы брат и сестра? Вот оно что!', 'You’re brother and sister? So that’s how it is!')),
    X('exp-w7-das-glaube-ich-dir-gern', 'everyday-respond', 'B1', 'neutral', 'Das glaube ich dir gern.', 'Охотно верю.', 'I can well believe it.',
      ex('Acht Stunden im Stau? [[Das glaube ich dir gern]], dass du müde bist.', 'Восемь часов в пробке? Охотно верю, что ты устал.', 'Eight hours in traffic? I can well believe you’re tired.')),
    X('exp-w7-wem-sagst-du-das', 'everyday-respond', 'B2', 'neutral', 'Wem sagst du das!', 'Кому ты это рассказываешь!', 'You’re telling me!',
      ex('„Kinder kosten Nerven.“ – „[[Wem sagst du das]]!“', '«Дети треплют нервы». — «Кому ты это рассказываешь!»', '“Children wear you out.” – “You’re telling me!”')),
    X('exp-w7-das-haette-ich-nicht-gedacht', 'everyday-respond', 'B2', 'neutral', 'Das hätte ich nicht gedacht.', 'Никогда бы не подумал.', 'I’d never have thought it.',
      ex('Du bist schon Großvater? [[Das hätte ich nicht gedacht]].', 'Ты уже дедушка? Никогда бы не подумал.', 'You’re a grandfather already? I’d never have thought it.')),
    X('exp-w7-das-ist-ja-ein-ding', 'everyday-respond', 'B2', 'neutral', 'Das ist ja ein Ding!', 'Вот это да!', 'Well I never!',
      ex('Er hat im Lotto gewonnen? [[Das ist ja ein Ding]]!', 'Он выиграл в лотерею? Вот это да!', 'He won the lottery? Well I never!')),
    X('exp-w7-tja-so-ist-das-nun-mal', 'everyday-respond', 'B2', 'neutral', 'Tja, so ist das nun mal.', 'Что ж, так уж есть.', 'Well, that’s the way it is.',
      ex('Die Miete steigt wieder. [[Tja, so ist das nun mal]].', 'Аренда опять растёт. Что ж, так уж есть.', 'The rent’s going up again. Well, that’s the way it is.')),
    X('exp-w7-nicht-wirklich', 'everyday-respond', 'B2', 'neutral', 'Nicht wirklich.', 'Не особо.', 'Not really.',
      ex('„Hat dir der Film gefallen?“ – „[[Nicht wirklich]].“', '«Тебе понравился фильм?» — «Не особо».', '“Did you like the film?” – “Not really.”')),
    X('exp-w7-mir-doch-egal', 'everyday-respond', 'B2', 'informal', 'Mir doch egal!', 'Да мне-то что!', 'I don’t care!',
      ex('„Dann gehe ich allein.“ – „[[Mir doch egal]]!“', '«Тогда я пойду один». — «Да мне-то что!»', '“Then I’ll go on my own.” – “I don’t care!”'), ['Звучит резко, иногда обиженно, по-детски.', 'Sounds abrupt, sometimes sulky or childish.']),
    X('exp-w7-wie-kommst-du-denn-darauf', 'everyday-respond', 'B2', 'neutral', 'Wie kommst du denn darauf?', 'С чего это ты взял?', 'Whatever gave you that idea?',
      ex('Ich und eifersüchtig? [[Wie kommst du denn darauf]]?', 'Я ревную? С чего это ты взял?', 'Me, jealous? Whatever gave you that idea?')),
    X('exp-w7-ach-wirklich', 'everyday-respond', 'B1', 'neutral', 'Ach, wirklich?', 'Да? Правда?', 'Oh, really?',
      ex('[[Ach, wirklich]]? Das wusste ich gar nicht.', 'Да? Правда? А я и не знал.', 'Oh, really? I had no idea.')),
    X('exp-w7-da-sagst-du-was', 'everyday-respond', 'B2', 'neutral', 'Da sagst du was!', 'Вот это ты верно заметил!', 'You’ve got a point there!',
      ex('Wir sollten öfter rausgehen. – [[Da sagst du was]]!', 'Надо почаще выбираться. — Вот это ты верно заметил!', 'We should get out more. – You’ve got a point there!')),
    X('exp-w7-na-und', 'everyday-respond', 'B2', 'informal', 'Na und?', 'Ну и что?', 'So what?',
      ex('„Du hast zwei verschiedene Socken an.“ – „[[Na und]]?“', '«У тебя разные носки». — «Ну и что?»', '“You’re wearing odd socks.” – “So what?”'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('exp-w7-das-sagt-mir-nichts', 'everyday-opinion', 'B2', 'neutral', 'Das sagt mir nichts.', 'Мне это ни о чём не говорит.', 'That doesn’t mean anything to me.',
      ex('„Kennst du Bad Muskau?“ – „Nein, [[das sagt mir nichts]].“', '«Знаешь Бад-Мускау?» — «Нет, мне это ни о чём не говорит».', '“Do you know Bad Muskau?” – “No, that doesn’t mean anything to me.”')),
    X('exp-w7-das-hat-was', 'everyday-opinion', 'B2', 'neutral', 'Das hat was.', 'В этом что-то есть.', 'It’s got a certain something.',
      ex('Ein Tisch aus alten Türen? [[Das hat was]].', 'Стол из старых дверей? В этом что-то есть.', 'A table made of old doors? It’s got a certain something.')),
    X('exp-w7-ich-kann-damit-leben', 'everyday-opinion', 'B2', 'neutral', 'Ich kann damit leben.', 'Меня это устраивает, жить можно.', 'I can live with that.',
      ex('Die Küche ist klein, aber [[ich kann damit leben]].', 'Кухня маленькая, но жить можно.', 'The kitchen is small, but I can live with that.')),
    X('exp-w7-das-halte-ich-fuer-keine-gute-idee', 'everyday-opinion', 'B2', 'neutral', 'Das halte ich für keine gute Idee.', 'По-моему, это не лучшая идея.', 'I don’t think that’s a good idea.',
      ex('Betrunken schwimmen? [[Das halte ich für keine gute Idee]].', 'Плавать пьяным? По-моему, это не лучшая идея.', 'Swimming drunk? I don’t think that’s a good idea.')),
    X('exp-w7-das-ist-doch-quatsch', 'everyday-opinion', 'B2', 'informal', 'Das ist doch Quatsch!', 'Да это же чушь!', 'That’s nonsense!',
      ex('Freitag der Dreizehnte bringt Pech? [[Das ist doch Quatsch]]!', 'Пятница, тринадцатое, приносит несчастье? Да это же чушь!', 'Friday the thirteenth is unlucky? That’s nonsense!')),
    X('exp-w7-schwer-zu-sagen', 'everyday-opinion', 'B2', 'neutral', 'Schwer zu sagen.', 'Трудно сказать.', 'Hard to say.',
      ex('Wer gewinnt? [[Schwer zu sagen]].', 'Кто победит? Трудно сказать.', 'Who’ll win? Hard to say.')),
    X('exp-w7-besser-als-nichts', 'everyday-opinion', 'B2', 'neutral', 'Besser als nichts.', 'Лучше, чем ничего.', 'Better than nothing.',
      ex('Zehn Euro Rabatt sind [[besser als nichts]].', 'Скидка в десять евро — лучше, чем ничего.', 'Ten euros off is better than nothing.')),
    X('exp-w7-das-ist-mir-zu-kompliziert', 'everyday-opinion', 'B2', 'neutral', 'Das ist mir zu kompliziert.', 'Для меня это слишком сложно.', 'That’s too complicated for me.',
      ex('Steuern selbst machen? [[Das ist mir zu kompliziert]].', 'Самому заполнять налоговую декларацию? Для меня это слишком сложно.', 'Doing my own taxes? That’s too complicated for me.')),
    X('exp-w7-das-haengt-mir-zum-hals-heraus', 'everyday-opinion', 'B2', 'informal', 'Das hängt mir zum Hals heraus.', 'Мне это уже поперёк горла.', 'I’m sick and tired of it.',
      ex('Immer dasselbe Kantinenessen, [[das hängt mir zum Hals heraus]]!', 'Вечно одна и та же еда в столовой, мне это уже поперёк горла!', 'The same canteen food every day, I’m sick and tired of it!')),
    X('exp-w7-es-gibt-schlimmeres', 'everyday-opinion', 'B2', 'neutral', 'Es gibt Schlimmeres.', 'Бывает и хуже.', 'There are worse things.',
      ex('Regen im Urlaub? [[Es gibt Schlimmeres]].', 'Дождь в отпуске? Бывает и хуже.', 'Rain on holiday? There are worse things.')),
    X('exp-w7-das-kann-mir-gestohlen-bleiben', 'everyday-opinion', 'B2', 'informal', 'Das kann mir gestohlen bleiben.', 'Обойдусь без этого.', 'I can do without that.',
      ex('Karneval? [[Das kann mir gestohlen bleiben]].', 'Карнавал? Обойдусь без этого.', 'Carnival? I can do without that.')),
    X('exp-w7-das-lasse-ich-gelten', 'everyday-opinion', 'B2', 'neutral', 'Das lasse ich gelten.', 'Это я принимаю.', 'I’ll accept that.',
      ex('Stau auf der Autobahn? Na gut, [[das lasse ich gelten]].', 'Пробка на автобане? Ладно, это я принимаю.', 'Traffic on the motorway? All right, I’ll accept that.'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('exp-w7-sag-einfach-bescheid', 'everyday-arrange', 'B2', 'neutral', 'Sag einfach Bescheid.', 'Просто скажи.', 'Just let me know.',
      ex('Wenn du Hilfe brauchst, [[sag einfach Bescheid]].', 'Если нужна помощь, просто скажи.', 'If you need help, just let me know.')),
    X('exp-w7-wann-soll-ich-da-sein', 'everyday-arrange', 'B2', 'neutral', 'Wann soll ich da sein?', 'Во сколько мне быть?', 'What time should I be there?',
      ex('Die Party ist bei dir? [[Wann soll ich da sein]]?', 'Вечеринка у тебя? Во сколько мне быть?', 'The party’s at yours? What time should I be there?')),
    X('exp-w7-ich-hole-dich-ab', 'everyday-arrange', 'B2', 'neutral', 'Ich hole dich ab.', 'Я за тобой заеду.', 'I’ll pick you up.',
      ex('Bleib, wo du bist, [[ich hole dich ab]].', 'Оставайся на месте, я за тобой заеду.', 'Stay where you are, I’ll pick you up.')),
    X('exp-w7-soll-ich-etwas-mitbringen', 'everyday-arrange', 'B2', 'neutral', 'Soll ich etwas mitbringen?', 'Мне что-нибудь принести?', 'Shall I bring anything?',
      ex('Samstag um acht, gern! [[Soll ich etwas mitbringen]]?', 'В субботу в восемь, с радостью! Мне что-нибудь принести?', 'Saturday at eight, lovely! Shall I bring anything?')),
    X('exp-w7-wo-treffen-wir-uns', 'everyday-arrange', 'B2', 'neutral', 'Wo treffen wir uns?', 'Где встречаемся?', 'Where shall we meet?',
      ex('Das Konzert beginnt um sieben. [[Wo treffen wir uns]]?', 'Концерт начинается в семь. Где встречаемся?', 'The concert starts at seven. Where shall we meet?')),
    X('exp-w7-bist-du-bald-so-weit', 'everyday-arrange', 'B2', 'neutral', 'Bist du bald so weit?', 'Ты скоро?', 'Are you nearly ready?',
      ex('Das Taxi wartet. [[Bist du bald so weit]]?', 'Такси ждёт. Ты скоро?', 'The taxi’s waiting. Are you nearly ready?')),
    X('exp-w7-von-mir-aus-kanns-losgehen', 'everyday-arrange', 'B2', 'neutral', 'Von mir aus kann’s losgehen.', 'Я готов, можем начинать.', 'I’m ready when you are.',
      ex('Schuhe an, Jacke an, [[von mir aus kann’s losgehen]].', 'Обулся, оделся, я готов, можем выходить.', 'Shoes on, jacket on, I’m ready when you are.')),
    X('exp-w7-es-wird-spaeter-bei-mir', 'everyday-arrange', 'B2', 'neutral', 'Es wird später bei mir.', 'Я задержусь.', 'I’m going to be late.',
      ex('Fangt schon an, [[es wird später bei mir]].', 'Начинайте, я задержусь.', 'Start without me, I’m going to be late.')),
    X('exp-w7-lass-uns-in-kontakt-bleiben', 'everyday-arrange', 'B2', 'neutral', 'Lass uns in Kontakt bleiben.', 'Давай не теряться.', 'Let’s stay in touch.',
      ex('Schade, dass du wegziehst. [[Lass uns in Kontakt bleiben]].', 'Жаль, что ты уезжаешь. Давай не теряться.', 'It’s a pity you’re moving away. Let’s stay in touch.')),
    X('exp-w7-wollen-wir-uns-das-teilen', 'everyday-arrange', 'B2', 'neutral', 'Wollen wir uns das teilen?', 'Поделим пополам?', 'Shall we share this?',
      ex('Die Pizza ist riesig. [[Wollen wir uns das teilen]]?', 'Пицца огромная. Поделим пополам?', 'The pizza is huge. Shall we share it?')),
    X('exp-w7-das-geht-auf-mich', 'everyday-arrange', 'B2', 'neutral', 'Das geht auf mich.', 'Я угощаю.', 'It’s on me.',
      ex('Steck dein Geld weg, [[das geht auf mich]].', 'Убери деньги, я угощаю.', 'Put your money away, it’s on me.')),
    X('exp-w7-getrennt-oder-zusammen', 'everyday-arrange', 'B2', 'neutral', 'Getrennt oder zusammen?', 'Раздельно или вместе?', 'Together or separately?',
      ex('Die Rechnung, gern. [[Getrennt oder zusammen]]?', 'Счёт, конечно. Раздельно или вместе?', 'The bill, of course. Together or separately?'), ['Стандартный вопрос официанта об оплате.', 'What waiters ask when you want to pay.']),
    X('exp-w7-kannst-du-mich-mitnehmen', 'everyday-arrange', 'B2', 'neutral', 'Kannst du mich mitnehmen?', 'Можешь меня подвезти?', 'Can you give me a lift?',
      ex('Du fährst nach Köln? [[Kannst du mich mitnehmen]]?', 'Ты едешь в Кёльн? Можешь меня подвезти?', 'You’re driving to Cologne? Can you give me a lift?')),
    X('exp-w7-schreib-mir-wenn-du-da-bist', 'everyday-arrange', 'B2', 'neutral', 'Schreib mir, wenn du da bist.', 'Напиши, как доедешь.', 'Text me when you get there.',
      ex('Fahr vorsichtig und [[schreib mir, wenn du da bist]].', 'Езжай осторожно и напиши, как доедешь.', 'Drive carefully and text me when you get there.')),
    X('exp-w7-ich-lasse-mich-ueberraschen', 'everyday-arrange', 'B2', 'neutral', 'Ich lasse mich überraschen.', 'Пусть будет сюрприз.', 'Surprise me.',
      ex('Sag nicht, wohin wir fahren. [[Ich lasse mich überraschen]].', 'Не говори, куда мы едем. Пусть будет сюрприз.', 'Don’t tell me where we’re going. Surprise me.')),
    X('exp-w7-passt-es-dir-gerade', 'everyday-arrange', 'B2', 'neutral', 'Passt es dir gerade?', 'Тебе сейчас удобно?', 'Is now a good time?',
      ex('Ich hätte eine Frage. [[Passt es dir gerade]]?', 'У меня вопрос. Тебе сейчас удобно?', 'I’ve got a question. Is now a good time?'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('exp-w7-du-bist-nicht-allein', 'everyday-comfort', 'B2', 'neutral', 'Du bist nicht allein.', 'Ты не один.', 'You’re not alone.',
      ex('Ruf mich jederzeit an, [[du bist nicht allein]].', 'Звони мне в любое время, ты не один.', 'Call me any time, you’re not alone.')),
    X('exp-w7-ich-bin-fuer-dich-da', 'everyday-comfort', 'B2', 'neutral', 'Ich bin für dich da.', 'Я рядом.', 'I’m here for you.',
      ex('Egal, was passiert, [[ich bin für dich da]].', 'Что бы ни случилось, я рядом.', 'Whatever happens, I’m here for you.')),
    X('exp-w7-das-tut-mir-leid-fuer-dich', 'everyday-comfort', 'B2', 'neutral', 'Das tut mir leid für dich.', 'Очень тебе сочувствую.', 'I’m sorry to hear that.',
      ex('Ihr habt euch getrennt? [[Das tut mir leid für dich]].', 'Вы расстались? Очень тебе сочувствую.', 'You’ve split up? I’m sorry to hear that.')),
    X('exp-w7-halb-so-wild', 'everyday-comfort', 'B2', 'neutral', 'Halb so wild.', 'Ничего страшного.', 'It’s no big deal.',
      ex('Ein Kratzer im Lack? [[Halb so wild]].', 'Царапина на краске? Ничего страшного.', 'A scratch in the paint? It’s no big deal.')),
    X('exp-w7-nimms-nicht-so-schwer', 'everyday-comfort', 'B2', 'neutral', 'Nimm’s nicht so schwer.', 'Не принимай близко к сердцу.', 'Don’t take it so hard.',
      ex('[[Nimm’s nicht so schwer]], es war nur ein Spiel.', 'Не принимай близко к сердцу, это была всего лишь игра.', 'Don’t take it so hard, it was only a game.')),
    X('exp-w7-aller-anfang-ist-schwer', 'everyday-comfort', 'B2', 'neutral', 'Aller Anfang ist schwer.', 'Лиха беда начало.', 'The first step is always the hardest.',
      ex('Nach zwei Klavierstunden klingt es noch schief. [[Aller Anfang ist schwer]].', 'После двух уроков пианино ещё звучит фальшиво. Лиха беда начало.', 'After two piano lessons it still sounds off. The first step is always the hardest.')),
    X('exp-w7-das-renkt-sich-wieder-ein', 'everyday-comfort', 'B2', 'neutral', 'Das renkt sich wieder ein.', 'Всё ещё наладится.', 'It’ll sort itself out.',
      ex('Ihr habt gestritten? [[Das renkt sich wieder ein]].', 'Вы поссорились? Всё ещё наладится.', 'You’ve had a row? It’ll sort itself out.')),
    X('exp-w7-ruh-dich-erst-mal-aus', 'everyday-comfort', 'B2', 'neutral', 'Ruh dich erst mal aus.', 'Сначала отдохни.', 'Get some rest first.',
      ex('Morgen sehen wir weiter. [[Ruh dich erst mal aus]].', 'Завтра разберёмся. Сначала отдохни.', 'We’ll see about it tomorrow. Get some rest first.')),
    X('exp-w7-mach-dir-keine-vorwuerfe', 'everyday-comfort', 'B2', 'neutral', 'Mach dir keine Vorwürfe.', 'Не вини себя.', 'Don’t blame yourself.',
      ex('Du konntest es nicht wissen. [[Mach dir keine Vorwürfe]].', 'Ты не мог этого знать. Не вини себя.', 'You couldn’t have known. Don’t blame yourself.')),
    X('exp-w7-lass-dich-mal-druecken', 'everyday-comfort', 'B2', 'neutral', 'Lass dich mal drücken!', 'Дай обниму!', 'Come here and have a hug!',
      ex('Du siehst traurig aus. [[Lass dich mal drücken]]!', 'Ты выглядишь грустным. Дай обниму!', 'You look sad. Come here and have a hug!')),
    X('exp-w7-das-wuenscht-man-niemandem', 'everyday-comfort', 'B2', 'neutral', 'Das wünscht man niemandem.', 'Такого никому не пожелаешь.', 'You wouldn’t wish it on anyone.',
      ex('Drei Monate im Krankenhaus, [[das wünscht man niemandem]].', 'Три месяца в больнице, такого никому не пожелаешь.', 'Three months in hospital, you wouldn’t wish it on anyone.')),
    X('exp-w7-die-zeit-heilt-alle-wunden', 'everyday-comfort', 'B2', 'neutral', 'Die Zeit heilt alle Wunden.', 'Время лечит.', 'Time heals all wounds.',
      ex('Jetzt tut es weh, aber [[die Zeit heilt alle Wunden]].', 'Сейчас больно, но время лечит.', 'It hurts now, but time heals all wounds.')),
    X('exp-w7-jeder-macht-mal-fehler', 'everyday-comfort', 'B2', 'neutral', 'Jeder macht mal Fehler.', 'Все ошибаются.', 'Everyone makes mistakes.',
      ex('Nicht so schlimm, [[jeder macht mal Fehler]].', 'Ничего страшного, все ошибаются.', 'It’s not so bad, everyone makes mistakes.')),
    X('exp-w7-lass-den-kopf-nicht-haengen', 'everyday-comfort', 'B2', 'neutral', 'Lass den Kopf nicht hängen!', 'Не вешай нос!', 'Don’t be downhearted!',
      ex('Es gibt noch andere Wohnungen. [[Lass den Kopf nicht hängen]]!', 'Есть и другие квартиры. Не вешай нос!', 'There are other flats. Don’t be downhearted!')),
    X('exp-w7-morgen-sieht-die-welt-schon-anders-aus', 'everyday-comfort', 'B2', 'neutral', 'Morgen sieht die Welt schon anders aus.', 'Утро вечера мудренее.', 'Things will look brighter in the morning.',
      ex('Geh schlafen. [[Morgen sieht die Welt schon anders aus]].', 'Иди спать. Утро вечера мудренее.', 'Go to bed. Things will look brighter in the morning.')),
    X('exp-w7-wein-dich-ruhig-aus', 'everyday-comfort', 'B2', 'neutral', 'Wein dich ruhig aus.', 'Поплачь, легче станет.', 'Have a good cry.',
      ex('Hier ist ein Taschentuch. [[Wein dich ruhig aus]].', 'Вот платок. Поплачь, легче станет.', 'Here’s a tissue. Have a good cry.')),
    X('exp-w7-es-geht-vorbei', 'everyday-comfort', 'B2', 'neutral', 'Es geht vorbei.', 'Это пройдёт.', 'It’ll pass.',
      ex('Prüfungsstress kennt jeder, [[es geht vorbei]].', 'Стресс перед экзаменами знаком каждому, это пройдёт.', 'Everyone knows exam stress; it’ll pass.')),
    X('exp-w7-schwamm-drueber', 'everyday-comfort', 'B2', 'neutral', 'Schwamm drüber!', 'Забыли!', 'Let’s forget about it!',
      ex('Du hast dich entschuldigt, also [[Schwamm drüber]]!', 'Ты извинился, так что забыли!', 'You’ve apologised, so let’s forget about it!'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('exp-w7-willkommen-zurueck', 'everyday-social', 'B1', 'neutral', 'Willkommen zurück!', 'С возвращением!', 'Welcome back!',
      ex('[[Willkommen zurück]]! Wie war der Urlaub?', 'С возвращением! Как отпуск?', 'Welcome back! How was your holiday?')),
    X('exp-w7-alles-gute-zum-geburtstag', 'everyday-social', 'B1', 'neutral', 'Alles Gute zum Geburtstag!', 'С днём рождения!', 'Happy birthday!',
      ex('[[Alles Gute zum Geburtstag]], liebe Oma!', 'С днём рождения, дорогая бабушка!', 'Happy birthday, dear Grandma!')),
    X('exp-w7-gute-reise', 'everyday-social', 'B1', 'neutral', 'Gute Reise!', 'Счастливого пути!', 'Have a good trip!',
      ex('Habt ihr alles? Dann [[gute Reise]]!', 'Всё взяли? Тогда счастливого пути!', 'Got everything? Then have a good trip!')),
    X('exp-w7-frohe-weihnachten', 'everyday-social', 'B1', 'neutral', 'Frohe Weihnachten!', 'С Рождеством!', 'Merry Christmas!',
      ex('[[Frohe Weihnachten]] und schöne Feiertage!', 'С Рождеством и хороших праздников!', 'Merry Christmas and enjoy the holidays!')),
    X('exp-w7-bleib-gesund', 'everyday-social', 'B2', 'neutral', 'Bleib gesund!', 'Береги себя, не болей!', 'Stay healthy!',
      ex('Bis zum Frühling, und [[bleib gesund]]!', 'До весны, и не болей!', 'See you in the spring, and stay healthy!')),
    X('exp-w7-was-darf-ich-dir-anbieten', 'everyday-social', 'B2', 'neutral', 'Was darf ich dir anbieten?', 'Чем тебя угостить?', 'What can I get you?',
      ex('Setz dich! [[Was darf ich dir anbieten]]?', 'Садись! Чем тебя угостить?', 'Have a seat! What can I get you?')),
    X('exp-w7-darf-ich-vorstellen', 'everyday-social', 'B2', 'neutral', 'Darf ich vorstellen?', 'Разрешите представить?', 'May I introduce you?',
      ex('[[Darf ich vorstellen]]? Meine Schwester Clara.', 'Разрешите представить: моя сестра Клара.', 'May I introduce you? This is my sister Clara.')),
    X('exp-w7-wir-koennen-uns-gern-duzen', 'everyday-social', 'B2', 'neutral', 'Wir können uns gern duzen.', 'Можем перейти на «ты».', 'We can drop the formalities.',
      ex('Ich bin Petra, [[wir können uns gern duzen]].', 'Я Петра, можем перейти на «ты».', 'I’m Petra, we can drop the formalities.'), ['Обычно на «ты» предлагает перейти старший по возрасту или должности.', 'Usually the older or more senior person suggests this.']),
    X('exp-w7-lange-nicht-gesehen', 'everyday-social', 'B2', 'neutral', 'Lange nicht gesehen!', 'Давно не виделись!', 'Long time no see!',
      ex('Tobias! [[Lange nicht gesehen]]!', 'Тобиас! Давно не виделись!', 'Tobias! Long time no see!')),
    X('exp-w7-nett-dass-du-an-mich-gedacht-hast', 'everyday-social', 'B2', 'neutral', 'Nett, dass du an mich gedacht hast.', 'Мило, что ты обо мне вспомнил.', 'It’s nice of you to think of me.',
      ex('Blumen? [[Nett, dass du an mich gedacht hast]].', 'Цветы? Мило, что ты обо мне вспомнил.', 'Flowers? It’s nice of you to think of me.')),
    X('exp-w7-das-waere-doch-nicht-noetig-gewesen', 'everyday-social', 'B2', 'neutral', 'Das wäre doch nicht nötig gewesen!', 'Ну зачем же, не стоило!', 'You shouldn’t have!',
      ex('Ein Geschenk für mich? [[Das wäre doch nicht nötig gewesen]]!', 'Подарок мне? Ну зачем же, не стоило!', 'A present for me? You shouldn’t have!')),
    X('exp-w7-auf-dich', 'everyday-social', 'B2', 'neutral', 'Auf dich!', 'За тебя!', 'Here’s to you!',
      ex('Glas hoch, [[auf dich]] und den neuen Job!', 'Поднимем бокалы: за тебя и новую работу!', 'Raise your glasses: here’s to you and the new job!')),
    X('exp-w7-schlaf-gut-und-traeum-was-schoenes', 'everyday-social', 'B2', 'neutral', 'Schlaf gut und träum was Schönes!', 'Спокойной ночи и сладких снов!', 'Sleep well and sweet dreams!',
      ex('Licht aus! [[Schlaf gut und träum was Schönes]]!', 'Гасим свет! Спокойной ночи и сладких снов!', 'Lights out! Sleep well and sweet dreams!')),
    X('exp-w7-man-sieht-dir-dein-alter-nicht-an', 'everyday-social', 'B2', 'neutral', 'Man sieht dir dein Alter nicht an.', 'Тебе не дашь твоих лет.', 'You don’t look your age.',
      ex('Fünfzig? [[Man sieht dir dein Alter nicht an]]!', 'Пятьдесят? Тебе не дашь твоих лет!', 'Fifty? You don’t look your age!')),
    X('exp-w7-schoene-gruesse-soll-ich-dir-ausrichten', 'everyday-social', 'B2', 'neutral', 'Schöne Grüße soll ich dir ausrichten.', 'Тебе просили передать привет.', 'I’m to give you their regards.',
      ex('Ich war bei Tante Ilse, [[schöne Grüße soll ich dir ausrichten]].', 'Я был у тёти Ильзе, она просила передать тебе привет.', 'I went to see Aunt Ilse; she sends you her regards.')),
    X('exp-w7-danke-fuer-die-blumen', 'everyday-social', 'B2', 'neutral', 'Danke für die Blumen!', 'Спасибо за комплимент!', 'Thanks for the compliment!',
      ex('„Du kochst wie ein Profi.“ – „[[Danke für die Blumen]]!“', '«Ты готовишь как профи». — «Спасибо за комплимент!»', '“You cook like a pro.” – “Thanks for the compliment!”'), ['Часто говорят иронически, в ответ на колкость.', 'Often ironic, as a reply to a dig.']),
    X('exp-w7-naechstes-mal-bin-ich-dran', 'everyday-social', 'B2', 'neutral', 'Nächstes Mal bin ich dran.', 'В следующий раз моя очередь.', 'It’s my turn next time.',
      ex('Danke fürs Essen! [[Nächstes Mal bin ich dran]].', 'Спасибо за угощение! В следующий раз моя очередь.', 'Thanks for the meal! It’s my turn next time.')),
    X('exp-w7-haben-sie-gut-hergefunden', 'everyday-social', 'B2', 'neutral', 'Haben Sie gut hergefunden?', 'Вы легко нас нашли?', 'Did you find us all right?',
      ex('Kommen Sie herein! [[Haben Sie gut hergefunden]]?', 'Проходите! Вы легко нас нашли?', 'Do come in! Did you find us all right?')),
    X('exp-w7-schoenen-tag-noch', 'everyday-social', 'B1', 'neutral', 'Schönen Tag noch!', 'Хорошего дня!', 'Have a nice day!',
      ex('Hier ist Ihr Wechselgeld, [[schönen Tag noch]]!', 'Вот ваша сдача, хорошего дня!', 'Here’s your change, have a nice day!')),
    X('exp-w7-ich-will-nicht-laenger-stoeren', 'everyday-social', 'B2', 'neutral', 'Ich will nicht länger stören.', 'Не буду больше мешать.', 'I won’t disturb you any longer.',
      ex('Sie haben zu tun, [[ich will nicht länger stören]].', 'У вас дела, не буду больше мешать.', 'You’re busy, I won’t disturb you any longer.'))
  ]});

  GT.classifyExpressions({
    'slang-crew': ['exp-slang-w7-yo', 'exp-slang-w7-der-kumpel', 'exp-slang-w7-die-clique', 'exp-slang-w7-jo', 'exp-slang-w7-leute', 'exp-slang-w7-tschuessi', 'exp-slang-w7-haste-mal', 'exp-slang-w7-was-los', 'exp-slang-w7-ciao', 'exp-slang-w7-schwesterherz', 'exp-slang-w7-die-gang', 'exp-slang-w7-homie', 'exp-slang-w7-peace', 'exp-slang-w7-meister', 'exp-slang-w7-tach', 'exp-slang-w7-wir-sehen-uns', 'exp-slang-w7-jungs-und-maedels', 'exp-slang-w7-dicker', 'exp-slang-w7-gruess-dich'],
    'slang-react': ['exp-slang-w7-no-front-aber', 'exp-slang-w7-ich-kann-nicht-mehr', 'exp-slang-w7-voll', 'exp-slang-w7-nice', 'exp-slang-w7-mega', 'exp-slang-w7-ach-du-scheisse', 'exp-slang-w7-was-geht-denn-hier-ab', 'exp-slang-w7-easy', 'exp-slang-w7-willst-du-mich-verarschen', 'exp-slang-w7-nicht-dein-ernst', 'exp-slang-w7-kannste-knicken', 'exp-slang-w7-hae'],
    'slang-people': ['exp-slang-w7-der-spinner', 'exp-slang-w7-der-angeber', 'exp-slang-w7-der-schleimer', 'exp-slang-w7-die-nervensaege', 'exp-slang-w7-das-weichei', 'exp-slang-w7-der-trottel', 'exp-slang-w7-die-labertasche', 'exp-slang-w7-der-stubenhocker', 'exp-slang-w7-der-schisser', 'exp-slang-w7-der-hammertyp', 'exp-slang-w7-der-chaot', 'exp-slang-w7-der-korinthenkacker', 'exp-slang-w7-die-rampensau'],
    'slang-life': ['exp-slang-w7-blank-sein', 'exp-slang-w7-der-fuffi', 'exp-slang-w7-vorgluehen', 'exp-slang-w7-versacken', 'exp-slang-w7-die-mucke', 'exp-slang-w7-die-oeffis', 'exp-slang-w7-malochen', 'exp-slang-w7-jobben', 'exp-slang-w7-einen-lauf-haben', 'exp-slang-w7-der-absacker'],
    'slang-rude': ['exp-slang-w7-der-mistkerl', 'exp-slang-w7-die-schlampe', 'exp-slang-w7-hau-ab', 'exp-slang-w7-kacken', 'exp-slang-w7-verkackt', 'exp-slang-w7-beschissen', 'exp-slang-w7-am-arsch', 'exp-slang-w7-du-kannst-mich-mal', 'exp-slang-w7-der-drecksack', 'exp-slang-w7-der-bastard', 'exp-slang-w7-verdammte-scheisse', 'exp-slang-w7-der-pisser', 'exp-slang-w7-auf-den-sack-gehen', 'exp-slang-w7-der-arschkriecher', 'exp-slang-w7-die-fresse'],
    'everyday-respond': ['exp-w7-ach-so-ist-das', 'exp-w7-das-glaube-ich-dir-gern', 'exp-w7-wem-sagst-du-das', 'exp-w7-das-haette-ich-nicht-gedacht', 'exp-w7-das-ist-ja-ein-ding', 'exp-w7-tja-so-ist-das-nun-mal', 'exp-w7-nicht-wirklich', 'exp-w7-mir-doch-egal', 'exp-w7-wie-kommst-du-denn-darauf', 'exp-w7-ach-wirklich', 'exp-w7-da-sagst-du-was', 'exp-w7-na-und'],
    'everyday-opinion': ['exp-w7-das-sagt-mir-nichts', 'exp-w7-das-hat-was', 'exp-w7-ich-kann-damit-leben', 'exp-w7-das-halte-ich-fuer-keine-gute-idee', 'exp-w7-das-ist-doch-quatsch', 'exp-w7-schwer-zu-sagen', 'exp-w7-besser-als-nichts', 'exp-w7-das-ist-mir-zu-kompliziert', 'exp-w7-das-haengt-mir-zum-hals-heraus', 'exp-w7-es-gibt-schlimmeres', 'exp-w7-das-kann-mir-gestohlen-bleiben', 'exp-w7-das-lasse-ich-gelten'],
    'everyday-arrange': ['exp-w7-sag-einfach-bescheid', 'exp-w7-wann-soll-ich-da-sein', 'exp-w7-ich-hole-dich-ab', 'exp-w7-soll-ich-etwas-mitbringen', 'exp-w7-wo-treffen-wir-uns', 'exp-w7-bist-du-bald-so-weit', 'exp-w7-von-mir-aus-kanns-losgehen', 'exp-w7-es-wird-spaeter-bei-mir', 'exp-w7-lass-uns-in-kontakt-bleiben', 'exp-w7-wollen-wir-uns-das-teilen', 'exp-w7-das-geht-auf-mich', 'exp-w7-getrennt-oder-zusammen', 'exp-w7-kannst-du-mich-mitnehmen', 'exp-w7-schreib-mir-wenn-du-da-bist', 'exp-w7-ich-lasse-mich-ueberraschen', 'exp-w7-passt-es-dir-gerade'],
    'everyday-comfort': ['exp-w7-du-bist-nicht-allein', 'exp-w7-ich-bin-fuer-dich-da', 'exp-w7-das-tut-mir-leid-fuer-dich', 'exp-w7-halb-so-wild', 'exp-w7-nimms-nicht-so-schwer', 'exp-w7-aller-anfang-ist-schwer', 'exp-w7-das-renkt-sich-wieder-ein', 'exp-w7-ruh-dich-erst-mal-aus', 'exp-w7-mach-dir-keine-vorwuerfe', 'exp-w7-lass-dich-mal-druecken', 'exp-w7-das-wuenscht-man-niemandem', 'exp-w7-die-zeit-heilt-alle-wunden', 'exp-w7-jeder-macht-mal-fehler', 'exp-w7-lass-den-kopf-nicht-haengen', 'exp-w7-morgen-sieht-die-welt-schon-anders-aus', 'exp-w7-wein-dich-ruhig-aus', 'exp-w7-es-geht-vorbei', 'exp-w7-schwamm-drueber'],
    'everyday-social': ['exp-w7-willkommen-zurueck', 'exp-w7-alles-gute-zum-geburtstag', 'exp-w7-gute-reise', 'exp-w7-frohe-weihnachten', 'exp-w7-bleib-gesund', 'exp-w7-was-darf-ich-dir-anbieten', 'exp-w7-darf-ich-vorstellen', 'exp-w7-wir-koennen-uns-gern-duzen', 'exp-w7-lange-nicht-gesehen', 'exp-w7-nett-dass-du-an-mich-gedacht-hast', 'exp-w7-das-waere-doch-nicht-noetig-gewesen', 'exp-w7-auf-dich', 'exp-w7-schlaf-gut-und-traeum-was-schoenes', 'exp-w7-man-sieht-dir-dein-alter-nicht-an', 'exp-w7-schoene-gruesse-soll-ich-dir-ausrichten', 'exp-w7-danke-fuer-die-blumen', 'exp-w7-naechstes-mal-bin-ich-dran', 'exp-w7-haben-sie-gut-hergefunden', 'exp-w7-schoenen-tag-noch', 'exp-w7-ich-will-nicht-laenger-stoeren']
  });
})();
