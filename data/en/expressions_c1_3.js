/* English expressions, part three: more British and American slang, reactions, rude words with honest labels, and everyday replies for real conversations. Original examples; ids are permanent. */
(function () {
  'use strict';
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(id, topic, level, register, t, ru, de, e, note) {
    var o = { id: id, topic: topic, type: 'chunk', t: t, pos: 'chunk', learnable: true, level: level, register: register, ru: ru, de: de, examples: [e] };
    if (note) o.note = { ru: note[0], de: note[1] };
    return o;
  }
  function S(id, topic, register, t, ru, de, exs, note) {
    return { id: id, topic: topic, type: 'chunk', t: t, pos: 'chunk', learnable: true, level: 'B2', register: register, ru: ru, de: de, examples: exs, note: { ru: note[0], de: note[1] } };
  }

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('en:w7x:slang:mate', 'slang-crew', 'slang', 'mate', 'приятель, дружище', 'Kumpel, Alter', [
      ex('Cheers, [[mate]]!', 'Спасибо, дружище!', 'Danke, Kumpel!'),
      ex('He’s an old [[mate]] from school.', 'Это мой старый школьный приятель.', 'Das ist ein alter Kumpel aus der Schule.'),
      ex('Watch it, [[mate]]!', 'Эй, приятель, полегче!', 'Pass auf, Freundchen!')], ['Британское и австралийское; тоном можно выразить и дружелюбие, и угрозу.', 'Britisch und australisch; je nach Ton freundlich oder drohend.']),
    S('en:w7x:slang:buddy', 'slang-crew', 'slang', 'buddy', 'приятель, дружок', 'Kumpel', [
      ex('He’s going fishing with his [[buddies]].', 'Он едет на рыбалку с приятелями.', 'Er geht mit seinen Kumpels angeln.'),
      ex('Hey [[buddy]], you dropped this.', 'Эй, приятель, у тебя упало.', 'Hey, Kumpel, du hast das fallen lassen.'),
      ex('My gym [[buddy]] moved away.', 'Мой напарник по спортзалу переехал.', 'Mein Trainingskumpel ist weggezogen.')], ['Американское; к незнакомцу может звучать раздражённо.', 'Amerikanisch; gegenüber Fremden klingt es manchmal gereizt.']),
    S('en:w7x:slang:alright', 'slang-crew', 'slang', 'Alright?', 'как жизнь?, привет!', 'Na, alles klar?', [
      ex('[[Alright]], Dave?', 'Привет, Дэйв, как жизнь?', 'Na, Dave, alles klar?'),
      ex('“[[Alright]]?” – “Yeah, not bad.”', '«Как жизнь?» — «Да неплохо».', '„Alles klar?“ – „Ja, ganz gut.“'),
      ex('He just said “[[Alright]]?” and walked on.', 'Он бросил «Привет» и пошёл дальше.', 'Er sagte nur „Na?“ und ging weiter.')], ['Британское приветствие; подробного ответа не ждут, достаточно „Alright!“', 'Britischer Gruß; eine ausführliche Antwort erwartet niemand, „Alright!“ genügt.']),
    S('en:w7x:slang:sup', 'slang-crew', 'slang', 'Sup?', 'чё как?', 'Was geht?', [
      ex('[[Sup]], guys?', 'Чё как, народ?', 'Was geht, Leute?'),
      ex('He texted me: “[[Sup]]?”', 'Он написал мне: «Чё как?»', 'Er schrieb mir: „Was geht?“'),
      ex('“[[Sup]]?” – “Not much.”', '«Чё как?» — «Да ничего».', '„Was geht?“ – „Nicht viel.“')], ['От „What’s up?“; больше в сообщениях.', 'Von „What’s up?“; meist in Chats.']),
    S('en:w7x:slang:lad', 'slang-crew', 'slang', 'lad', 'парень, пацан', 'Kerl, Junge', [
      ex('He’s a good [[lad]], really.', 'Он, вообще-то, хороший парень.', 'Er ist eigentlich ein guter Kerl.'),
      ex('I’m off to the pub with the [[lads]].', 'Я пошёл в паб с пацанами.', 'Ich gehe mit den Jungs in die Kneipe.'),
      ex('Come on, [[lads]], one more goal!', 'Давайте, пацаны, ещё один гол!', 'Kommt, Jungs, noch ein Tor!')], ['Британское; „one of the lads“ — свой в мужской компании.', 'Britisch; „one of the lads“ gehört zur Männerrunde.']),
    S('en:w7x:slang:lass', 'slang-crew', 'slang', 'lass', 'девушка, девчонка', 'Mädel', [
      ex('She’s a Yorkshire [[lass]].', 'Она девчонка из Йоркшира.', 'Sie ist ein Mädel aus Yorkshire.'),
      ex('A wee [[lass]] asked for directions.', 'Маленькая девчушка спросила дорогу.', 'Ein kleines Mädel fragte nach dem Weg.'),
      ex('She’s a clever [[lass]].', 'Она умная девчонка.', 'Sie ist ein kluges Mädel.')], ['Север Англии и Шотландия.', 'Nordengland und Schottland.']),
    S('en:w7x:slang:ta-ra', 'slang-crew', 'slang', 'Ta-ra!', 'пока!', 'tschüs!', [
      ex('[[Ta-ra]], love, see you Monday!', 'Пока, дорогая, до понедельника!', 'Tschüs, meine Liebe, bis Montag!'),
      ex('She shouted “[[Ta-ra]]!” from the bus.', 'Она крикнула «Пока!» из автобуса.', 'Sie rief aus dem Bus „Tschüs!“'),
      ex('Right, I’m off. [[Ta-ra]]!', 'Ну, я пошёл. Пока!', 'So, ich bin weg. Tschüs!')], ['Прощание на севере и в центре Англии.', 'Abschied in Nordengland und den Midlands.']),
    S('en:w7x:slang:laters', 'slang-crew', 'slang', 'Laters!', 'до скорого!', 'bis später!', [
      ex('Got to run. [[Laters]]!', 'Мне бежать. До скорого!', 'Ich muss los. Bis später!'),
      ex('[[Laters]], mate!', 'До скорого, приятель!', 'Bis später, Kumpel!'),
      ex('She said “[[Laters]]” and hung up.', 'Она сказала «До скорого» и положила трубку.', 'Sie sagte „Bis später“ und legte auf.')], ['Молодёжное сокращение от „See you later“.', 'Jugendsprachliche Kurzform von „See you later“.']),
    S('en:w7x:slang:cheerio', 'slang-crew', 'slang', 'Cheerio!', 'пока-пока!', 'tschüssi!', [
      ex('[[Cheerio]], old chap!', 'Пока-пока, старина!', 'Tschüssi, alter Junge!'),
      ex('Grandad always says “[[Cheerio]]”.', 'Дедушка всегда говорит «пока-пока».', 'Opa sagt immer „Tschüssi“.'),
      ex('Well, [[cheerio]], and thanks for the tea!', 'Ну, пока-пока, и спасибо за чай!', 'Also, tschüssi, und danke für den Tee!')], ['Британское, сегодня старомодное или шутливое.', 'Britisch, heute altmodisch oder scherzhaft.']),
    S('en:w7x:slang:ta', 'slang-crew', 'slang', 'ta', 'спасибочки', 'danke', [
      ex('“Here’s your tea.” – “[[Ta]]!”', '«Вот твой чай». — «Спасибочки!»', '„Hier ist dein Tee.“ – „Danke!“'),
      ex('[[Ta]] for the lift.', 'Спасибочки, что подвёз.', 'Danke fürs Mitnehmen.'),
      ex('Pass me the salt. [[Ta]], love.', 'Передай соль. Спасибо, милая.', 'Gib mir das Salz. Danke, Liebes.')], ['Короткое британское „спасибо“ за мелочи.', 'Kurzes britisches „danke“ für Kleinigkeiten.']),
    S('en:w7x:slang:love', 'slang-crew', 'slang', 'love', 'милая, дорогой (обращение)', 'meine Liebe, mein Lieber', [
      ex('What can I get you, [[love]]?', 'Что вам предложить, милая?', 'Was darf’s sein, meine Liebe?'),
      ex('Mind the step, [[love]].', 'Осторожно, ступенька, дорогой.', 'Vorsicht, Stufe, mein Lieber.'),
      ex('That’s three pounds, [[love]].', 'С вас три фунта, дорогая.', 'Das macht drei Pfund, meine Liebe.')], ['В Британии так к незнакомым обращаются продавцы и водители; не всем это нравится.', 'So reden in Großbritannien Verkäufer oder Busfahrer auch Fremde an; nicht jeder mag das.']),
    S('en:w7x:slang:oi', 'slang-crew', 'slang', 'Oi!', 'эй!', 'he!', [
      ex('[[Oi]], that’s my bike!', 'Эй, это мой велосипед!', 'He, das ist mein Rad!'),
      ex('[[Oi]], you two, get down!', 'Эй, вы двое, слезайте!', 'He, ihr zwei, runter da!'),
      ex('Someone shouted “[[Oi]]!” behind us.', 'Кто-то крикнул нам вслед: «Эй!»', 'Jemand rief hinter uns: „He!“')], ['Грубоватый оклик, обычно британский.', 'Rauer Zuruf, meist britisch.']),
    S('en:w7x:slang:plus-one', 'slang-crew', 'slang', 'plus-one', 'спутник, «плюс один»', 'Begleitung', [
      ex('Can I bring a [[plus-one]]?', 'Можно привести с собой кого-нибудь?', 'Kann ich eine Begleitung mitbringen?'),
      ex('I went as my cousin’s [[plus-one]].', 'Я пошёл как спутник кузины.', 'Ich bin als Begleitung meiner Cousine mitgegangen.'),
      ex('No [[plus-ones]], I’m afraid.', 'К сожалению, без спутников.', 'Leider keine Begleitpersonen.')], ['Гость, которого приглашённый приводит с собой.', 'Gast, den eine eingeladene Person mitbringt.']),
    S('en:w7x:slang:the-gang', 'slang-crew', 'slang', 'the gang', 'вся компания', 'die Clique, die Truppe', [
      ex('[[The gang]]’s all here!', 'Вся компания в сборе!', 'Die ganze Truppe ist da!'),
      ex('I’m meeting [[the gang]] on Friday.', 'В пятницу встречаюсь с компанией.', 'Am Freitag treffe ich die Clique.'),
      ex('Say hi to [[the gang]] from me.', 'Передавай от меня привет всей компании.', 'Grüß die Truppe von mir.')], ['О друзьях; без дружеского контекста „gang“ — банда.', 'Für den Freundeskreis; sonst bedeutet „gang“ eine Bande.']),
    S('en:w7x:slang:peeps', 'slang-crew', 'slang', 'peeps', 'народ, люди', 'Leute', [
      ex('Morning, [[peeps]]!', 'Доброе утро, народ!', 'Morgen, Leute!'),
      ex('Only my closest [[peeps]] are coming.', 'Будут только самые близкие.', 'Nur meine engsten Leute kommen.'),
      ex('Thanks for all the likes, [[peeps]]!', 'Спасибо за лайки, народ!', 'Danke für die ganzen Likes, Leute!')], ['Шутливое сокращение от „people“.', 'Scherzhafte Kurzform von „people“.']),
    S('en:w7x:slang:wingman', 'slang-crew', 'slang', 'wingman', 'напарник (помогает знакомиться)', 'Wingman, Flirthelfer', [
      ex('Be my [[wingman]] tonight.', 'Побудь сегодня моим напарником.', 'Sei heute Abend mein Wingman.'),
      ex('He’s a terrible [[wingman]].', 'Напарник из него ужасный.', 'Er ist ein miserabler Flirthelfer.'),
      ex('She needed a [[wingman]] at the party.', 'На вечеринке ей нужен был напарник.', 'Auf der Party brauchte sie Unterstützung beim Flirten.')], ['Друг, который помогает познакомиться с кем-то; изначально из авиации.', 'Freund, der beim Flirten hilft; ursprünglich aus der Fliegersprache.']),
    S('en:w7x:slang:easy-tiger', 'slang-crew', 'slang', 'Easy, tiger!', 'полегче, тигр!', 'ruhig, Brauner!', [
      ex('[[Easy, tiger]]! We’ve only just met.', 'Полегче, тигр! Мы только познакомились.', 'Ruhig, Brauner! Wir kennen uns erst seit eben.'),
      ex('[[Easy, tiger]], leave some cake for me.', 'Полегче, тигр, оставь мне торта.', 'Ruhig, Brauner, lass mir noch Kuchen übrig.'),
      ex('[[Easy, tiger]], it’s only a board game.', 'Полегче, тигр, это всего лишь настолка.', 'Ruhig, Brauner, es ist nur ein Brettspiel.')], ['Шутливая просьба притормозить.', 'Scherzhafte Bitte, sich zu bremsen.']),
    S('en:w7x:slang:hows-tricks', 'slang-crew', 'slang', 'How’s tricks?', 'как делишки?', 'wie läuft’s?', [
      ex('Hello, Bob, [[how’s tricks]]?', 'Привет, Боб, как делишки?', 'Hallo, Bob, wie läuft’s?'),
      ex('“[[How’s tricks]]?” – “Busy as ever.”', '«Как делишки?» — «Дел, как всегда, полно».', '„Wie läuft’s?“ – „Viel los, wie immer.“'),
      ex('So, [[how’s tricks]] in the new flat?', 'Ну, как делишки в новой квартире?', 'Na, wie läuft’s in der neuen Wohnung?')], ['Непринуждённое и чуть старомодное.', 'Locker und leicht altmodisch.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('en:w7x:slang:gross', 'slang-react', 'slang', 'gross', 'мерзкий, гадость', 'eklig, widerlich', [
      ex('There’s a hair in my soup. [[Gross]]!', 'У меня в супе волос. Гадость!', 'Da ist ein Haar in meiner Suppe. Eklig!'),
      ex('The toilets were absolutely [[gross]].', 'Туалеты были просто мерзкие.', 'Die Toiletten waren einfach widerlich.'),
      ex('Don’t be [[gross]]!', 'Фу, прекрати!', 'Sei nicht so eklig!')], ['О том, что вызывает отвращение; не путать с немецким „groß“.', 'Für alles, was Ekel auslöst; nicht mit dem deutschen „groß“ verwechseln.']),
    S('en:w7x:slang:wicked', 'slang-react', 'slang', 'wicked', 'классный, отпадный', 'krass, geil', [
      ex('That was a [[wicked]] concert!', 'Концерт был отпадный!', 'Das war ein krasses Konzert!'),
      ex('You got tickets? [[Wicked]]!', 'Достал билеты? Класс!', 'Du hast Karten? Geil!'),
      ex('She does a [[wicked]] impression of the boss.', 'Она классно пародирует шефа.', 'Sie macht den Chef genial nach.')], ['Британское; в Новой Англии (США) — усилитель «очень»: wicked good. Буквально «злой».', 'Britisch; in Neuengland (USA) verstärkend wie „sehr“: wicked good. Wörtlich „böse“.']),
    S('en:w7x:slang:naff', 'slang-react', 'slang', 'naff', 'безвкусный, убогий', 'geschmacklos, uncool', [
      ex('Those curtains are a bit [[naff]].', 'Эти шторы немного безвкусные.', 'Die Vorhänge sind ein bisschen geschmacklos.'),
      ex('What a [[naff]] present!', 'Какой убогий подарок!', 'Was für ein uncooles Geschenk!'),
      ex('The music was [[naff]], but we danced.', 'Музыка была убогая, но мы танцевали.', 'Die Musik war uncool, aber wir haben getanzt.')], ['Британское; о вещах и вкусе.', 'Britisch; über Dinge und Geschmack.']),
    S('en:w7x:slang:rubbish', 'slang-react', 'slang', 'rubbish', 'отстойный, никудышный', 'mies, schlecht', [
      ex('I’m [[rubbish]] at maths.', 'Я полный ноль в математике.', 'Ich bin in Mathe ganz mies.'),
      ex('The film was [[rubbish]].', 'Фильм был отстойный.', 'Der Film war mies.'),
      ex('What a [[rubbish]] excuse!', 'Какая никудышная отговорка!', 'Was für eine schlechte Ausrede!')], ['Британское; „I’m rubbish at …“ — «я совсем не умею».', 'Britisch; „I’m rubbish at …“ heißt „ich kann … gar nicht“.']),
    S('en:w7x:slang:get-in', 'slang-react', 'slang', 'Get in!', 'да!, есть!', 'jawoll!', [
      ex('Goal! [[Get in]]!', 'Гол! Есть!', 'Tor! Jawoll!'),
      ex('I passed! [[Get in]]!', 'Я сдал! Да!', 'Bestanden! Jawoll!'),
      ex('Free pizza? [[Get in]]!', 'Бесплатная пицца? Есть!', 'Gratispizza? Jawoll!')], ['Британский победный возглас, особенно в футболе.', 'Britischer Siegesruf, vor allem beim Fußball.']),
    S('en:w7x:slang:nice-one', 'slang-react', 'slang', 'Nice one!', 'молодец!, отлично!', 'super!, gut gemacht!', [
      ex('You fixed it? [[Nice one]]!', 'Починил? Молодец!', 'Du hast es repariert? Super!'),
      ex('[[Nice one]], thanks for the help.', 'Отлично, спасибо за помощь.', 'Super, danke für die Hilfe.'),
      ex('You’ve locked us out. [[Nice one]].', 'Ты захлопнул дверь снаружи. Ну молодец.', 'Du hast uns ausgesperrt. Na toll.')], ['Британская похвала; с иронией — «ну молодец».', 'Britisches Lob; ironisch auch „na toll“.']),
    S('en:w7x:slang:big-deal', 'slang-react', 'slang', 'Big deal!', 'подумаешь!', 'na und?, wenn schon!', [
      ex('He’s got a new phone. [[Big deal]]!', 'У него новый телефон. Подумаешь!', 'Er hat ein neues Handy. Na und?'),
      ex('So I was five minutes late. [[Big deal]]!', 'Ну опоздал я на пять минут. Подумаешь!', 'Dann war ich eben fünf Minuten zu spät. Wenn schon!'),
      ex('“She’s met the mayor.” – “[[Big deal]]!”', '«Она встречалась с мэром». — «Подумаешь!»', '„Sie hat den Bürgermeister getroffen.“ – „Na und?“')], ['С иронией: ничего особенного.', 'Ironisch: nichts Besonderes.']),
    S('en:w7x:slang:spot-on', 'slang-react', 'slang', 'spot on', 'в точку', 'genau richtig, haargenau', [
      ex('Your guess was [[spot on]].', 'Твоя догадка попала в точку.', 'Deine Vermutung war genau richtig.'),
      ex('The curry is [[spot on]].', 'Карри — то, что надо.', 'Das Curry ist genau richtig.'),
      ex('“So it’s a money problem?” – “[[Spot on]].”', '«Значит, дело в деньгах?» — «В точку».', '„Es geht also ums Geld?“ – „Haargenau.“')], ['Британское: абсолютно верно.', 'Britisch: völlig richtig.']),
    S('en:w7x:slang:im-stuffed', 'slang-react', 'slang', 'I’m stuffed.', 'я объелся', 'ich bin pappsatt', [
      ex('No dessert for me, [[I’m stuffed]].', 'Мне десерта не надо, я объелся.', 'Für mich keinen Nachtisch, ich bin pappsatt.'),
      ex('[[I’m stuffed]], that was delicious.', 'Я объелся, было очень вкусно.', 'Ich bin pappsatt, das war köstlich.'),
      ex('Three helpings and now [[I’m stuffed]].', 'Три порции, и теперь я объелся.', 'Drei Portionen, und jetzt bin ich pappsatt.')], ['После еды; „Get stuffed!“ — уже грубость.', 'Nach dem Essen; „Get stuffed!“ dagegen ist grob.']),
    S('en:w7x:slang:blimey', 'slang-react', 'slang', 'Blimey!', 'ничего себе!', 'Donnerwetter!', [
      ex('[[Blimey]], it’s cold!', 'Ничего себе, как холодно!', 'Donnerwetter, ist das kalt!'),
      ex('[[Blimey]], is that the time?', 'Ничего себе, уже столько времени?', 'Donnerwetter, schon so spät?'),
      ex('Ninety quid? [[Blimey]]!', 'Девяносто фунтов? Ничего себе!', 'Neunzig Pfund? Donnerwetter!')], ['Британское, безобидное и слегка старомодное.', 'Britisch, harmlos und leicht altmodisch.']),
    S('en:w7x:slang:meh', 'slang-react', 'slang', 'meh', 'так себе, без восторга', 'na ja, geht so', [
      ex('“How was the film?” – “[[Meh]].”', '«Как фильм?» — «Так себе».', '„Wie war der Film?“ – „Na ja.“'),
      ex('The food was a bit [[meh]].', 'Еда была так себе.', 'Das Essen war eher so na ja.'),
      ex('I feel pretty [[meh]] today.', 'Я сегодня как-то никак.', 'Ich fühle mich heute eher mittelmäßig.')], ['Безразличие; и как прилагательное.', 'Gleichgültigkeit; auch als Adjektiv.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('en:w7x:slang:geezer', 'slang-people', 'slang', 'geezer', 'мужик, чувак', 'Typ, Kerl', [
      ex('Some [[geezer]] sold me this watch.', 'Какой-то мужик продал мне эти часы.', 'Irgendein Typ hat mir diese Uhr verkauft.'),
      ex('He’s a proper [[geezer]].', 'Он настоящий мужик.', 'Er ist ein echter Kerl.'),
      ex('An old [[geezer]] was feeding the ducks.', 'Какой-то старикан кормил уток.', 'Ein alter Knacker fütterte die Enten.')], ['Британское; „old geezer“ — старикан. В США — только о стариках.', 'Britisch; „old geezer“ ist ein alter Knacker. In den USA nur für Alte.']),
    S('en:w7x:slang:bloke', 'slang-people', 'slang', 'bloke', 'мужик, парень', 'Kerl, Typ', [
      ex('He’s a nice [[bloke]].', 'Он славный мужик.', 'Er ist ein netter Kerl.'),
      ex('Who’s that [[bloke]] with the beard?', 'Кто этот парень с бородой?', 'Wer ist der Typ mit dem Bart?'),
      ex('Two [[blokes]] helped me with the car.', 'Два мужика помогли мне с машиной.', 'Zwei Männer haben mir mit dem Auto geholfen.')], ['Нейтрально-разговорное британское слово.', 'Ganz normales umgangssprachliches Wort in Großbritannien.']),
    S('en:w7x:slang:big-mouth', 'slang-people', 'slang', 'big mouth', 'трепло, болтун', 'Großmaul, Plaudertasche', [
      ex('Me and my [[big mouth]]!', 'Ох уж этот мой длинный язык!', 'Ich und mein loses Mundwerk!'),
      ex('He’s a [[big mouth]], so tell him nothing.', 'Он трепло, ничего ему не рассказывай.', 'Er ist eine Plaudertasche, erzähl ihm nichts.'),
      ex('She opened her [[big mouth]] and ruined the surprise.', 'Она проболталась и испортила сюрприз.', 'Sie hat sich verplappert und die Überraschung verdorben.')], ['О том, кто не умеет хранить тайны или много хвастает.', 'Wer nichts für sich behalten kann oder viel prahlt.']),
    S('en:w7x:slang:chatterbox', 'slang-people', 'slang', 'chatterbox', 'болтушка', 'Plappermaul', [
      ex('Our youngest is a real [[chatterbox]].', 'Наш младший — настоящий болтунишка.', 'Unser Jüngster ist ein richtiges Plappermaul.'),
      ex('Shush, you [[chatterbox]]!', 'Тсс, болтушка!', 'Pst, du Plappermaul!'),
      ex('He’s shy at work but a [[chatterbox]] at home.', 'На работе он тихий, а дома — болтун.', 'Bei der Arbeit ist er schüchtern, zu Hause ein Plappermaul.')], ['Добродушно, часто о детях.', 'Gutmütig, oft über Kinder.']),
    S('en:w7x:slang:couch-potato', 'slang-people', 'slang', 'couch potato', 'лежебока, диванный житель', 'Stubenhocker, Couch-Potato', [
      ex('I turned into a [[couch potato]] last winter.', 'Прошлой зимой я превратился в лежебоку.', 'Letzten Winter wurde ich zur Couch-Potato.'),
      ex('Get up, you [[couch potato]]!', 'Вставай, лежебока!', 'Steh auf, du Couch-Potato!'),
      ex('My brother’s no [[couch potato]]; he runs marathons.', 'Мой брат не лежебока, он бегает марафоны.', 'Mein Bruder ist kein Stubenhocker, er läuft Marathon.')], ['Кто всё время лежит перед телевизором.', 'Wer ständig vor dem Fernseher liegt.']),
    S('en:w7x:slang:airhead', 'slang-people', 'slang', 'airhead', 'пустышка, глупышка', 'Hohlkopf', [
      ex('She’s no [[airhead]]; she runs two companies.', 'Она не пустышка, она руководит двумя фирмами.', 'Sie ist kein Hohlkopf, sie leitet zwei Firmen.'),
      ex('He plays an [[airhead]] in the series.', 'В сериале он играет пустоголового красавчика.', 'In der Serie spielt er einen Hohlkopf.'),
      ex('I felt like a complete [[airhead]].', 'Я почувствовал себя полным тупицей.', 'Ich kam mir vor wie ein totaler Hohlkopf.')], ['Уничижительно, чаще о молодых.', 'Abwertend, meist über junge Leute.']),
    S('en:w7x:slang:nerd', 'slang-people', 'slang', 'nerd', 'нерд, ботаник', 'Nerd', [
      ex('I’m a bit of a grammar [[nerd]].', 'Я немного помешан на грамматике.', 'Ich bin ein kleiner Grammatik-Nerd.'),
      ex('The [[nerds]] run the world now.', 'Теперь миром правят ботаники.', 'Heute regieren die Nerds die Welt.'),
      ex('He’s a history [[nerd]] and proud of it.', 'Он повёрнут на истории и гордится этим.', 'Er ist ein Geschichts-Nerd und stolz darauf.')], ['Раньше обидно, теперь часто с гордостью.', 'Früher abwertend, heute oft mit Stolz gesagt.']),
    S('en:w7x:slang:goody-two-shoes', 'slang-people', 'slang', 'goody two-shoes', 'паинька, правильный', 'Musterknabe, Tugendlamm', [
      ex('Don’t be such a [[goody two-shoes]].', 'Не будь таким паинькой.', 'Sei nicht so ein Musterknabe.'),
      ex('She was the [[goody two-shoes]] of the class.', 'Она была главной паинькой в классе.', 'Sie war das Tugendlamm der Klasse.'),
      ex('I’m no [[goody two-shoes]], but that’s theft.', 'Я не паинька, но это воровство.', 'Ich bin kein Tugendlamm, aber das ist Diebstahl.')], ['С насмешкой: о том, кто всегда всё делает по правилам.', 'Spöttisch über jemanden, der immer alles richtig macht.']),
    S('en:w7x:slang:troublemaker', 'slang-people', 'slang', 'troublemaker', 'смутьян, возмутитель спокойствия', 'Unruhestifter', [
      ex('The teacher thought I was a [[troublemaker]].', 'Учитель считал меня смутьяном.', 'Der Lehrer hielt mich für einen Unruhestifter.'),
      ex('Two [[troublemakers]] were thrown out.', 'Двух смутьянов выставили.', 'Zwei Unruhestifter wurden hinausgeworfen.'),
      ex('Hello, little [[troublemaker]]!', 'Привет, маленький хулиган!', 'Hallo, du kleiner Unruhestifter!')], ['Разговорное, но не грубое.', 'Umgangssprachlich, aber nicht grob.']),
    S('en:w7x:slang:cheapskate', 'slang-people', 'slang', 'cheapskate', 'жмот, скряга', 'Geizhals', [
      ex('He never buys a round, the [[cheapskate]].', 'Он никогда никого не угощает, жмот.', 'Er gibt nie eine Runde aus, der Geizhals.'),
      ex('My uncle is a millionaire and a [[cheapskate]].', 'Мой дядя — миллионер и скряга.', 'Mein Onkel ist Millionär und ein Geizhals.'),
      ex('Don’t be a [[cheapskate]], leave a tip.', 'Не жмотничай, оставь чаевые.', 'Sei kein Geizhals, gib Trinkgeld.')], ['Насмешливо или с досадой.', 'Spöttisch oder verärgert.']),
    S('en:w7x:slang:party-pooper', 'slang-people', 'slang', 'party pooper', 'зануда; тот, кто портит всем веселье', 'Spaßbremse', [
      ex('Don’t be a [[party pooper]], stay a bit longer!', 'Не порти веселье, побудь ещё!', 'Sei keine Spaßbremse, bleib noch ein bisschen!'),
      ex('Sorry to be a [[party pooper]], but I’m tired.', 'Извините, что порчу веселье, но я устал.', 'Tut mir leid, dass ich die Spaßbremse bin, aber ich bin müde.'),
      ex('Who invited that [[party pooper]]?', 'Кто позвал этого зануду?', 'Wer hat denn die Spaßbremse eingeladen?')], ['Шутливый упрёк тому, кто не хочет веселиться.', 'Scherzhafter Vorwurf an jemanden, der nicht mitfeiern will.']),
    S('en:w7x:slang:busybody', 'slang-people', 'slang', 'busybody', 'сующий нос не в своё дело', 'Wichtigtuer, neugierige Person', [
      ex('The [[busybody]] next door reads our post.', 'Любопытная особа по соседству читает нашу почту.', 'Die neugierige Person von nebenan liest unsere Post.'),
      ex('I don’t want to be a [[busybody]], but are you all right?', 'Не хочу лезть не в своё дело, но у вас всё в порядке?', 'Ich will mich nicht einmischen, aber geht es Ihnen gut?'),
      ex('Every village has its [[busybody]].', 'В каждой деревне есть свой любитель совать нос в чужие дела.', 'In jedem Dorf gibt es jemanden, der seine Nase überall hineinsteckt.')], ['Кто вмешивается в чужие дела.', 'Wer sich ständig in fremde Angelegenheiten einmischt.']),
    S('en:w7x:slang:scaredy-cat', 'slang-people', 'slang', 'scaredy-cat', 'трусишка', 'Angsthase', [
      ex('Jump, [[scaredy-cat]]!', 'Прыгай, трусишка!', 'Spring schon, Angsthase!'),
      ex('I’m a [[scaredy-cat]] when it comes to spiders.', 'Когда дело доходит до пауков, я трусишка.', 'Bei Spinnen bin ich ein Angsthase.'),
      ex('Who’s the [[scaredy-cat]] now?', 'Ну и кто теперь трусишка?', 'Und wer ist jetzt der Angsthase?')], ['Детское, дразнилка; взрослым — в шутку.', 'Kindersprache zum Necken; unter Erwachsenen im Scherz.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('en:w7x:slang:dosh', 'slang-life', 'slang', 'dosh', 'бабки, деньжата', 'Kohle, Knete', [
      ex('I need some [[dosh]] for the weekend.', 'Мне нужны деньжата на выходные.', 'Ich brauche Kohle fürs Wochenende.'),
      ex('She’s got loads of [[dosh]].', 'У неё куча бабок.', 'Sie hat jede Menge Knete.'),
      ex('No [[dosh]], no deal.', 'Нет бабок — нет сделки.', 'Keine Kohle, kein Geschäft.')], ['Британское.', 'Britisch.']),
    S('en:w7x:slang:a-tenner', 'slang-life', 'slang', 'a tenner', 'десятка (10 фунтов)', 'Zehner', [
      ex('Can you lend me [[a tenner]]?', 'Одолжишь десятку?', 'Leihst du mir einen Zehner?'),
      ex('It cost me [[a tenner]].', 'Мне это обошлось в десятку.', 'Es hat mich einen Zehner gekostet.'),
      ex('I found [[a tenner]] in my jeans.', 'Я нашёл в джинсах десятку.', 'Ich habe in der Jeans einen Zehner gefunden.')], ['Британское; „a fiver“ — пятёрка.', 'Britisch; „a fiver“ ist ein Fünfer.']),
    S('en:w7x:slang:skint', 'slang-life', 'slang', 'skint', 'на мели', 'pleite, blank', [
      ex('I’m [[skint]] until payday.', 'Я на мели до зарплаты.', 'Bis zum Zahltag bin ich blank.'),
      ex('We were young, happy and [[skint]].', 'Мы были молоды, счастливы и без гроша.', 'Wir waren jung, glücklich und pleite.'),
      ex('Christmas always leaves me [[skint]].', 'После Рождества я всегда на мели.', 'Nach Weihnachten bin ich immer pleite.')], ['Британское; в США — „broke“.', 'Britisch; in den USA sagt man „broke“.']),
    S('en:w7x:slang:pricey', 'slang-life', 'slang', 'pricey', 'дороговатый', 'ziemlich teuer', [
      ex('The place is lovely but [[pricey]].', 'Место чудесное, но дороговатое.', 'Der Laden ist schön, aber ganz schön teuer.'),
      ex('London’s a bit [[pricey]].', 'Лондон — город недешёвый.', 'London ist nicht gerade billig.'),
      ex('That’s a [[pricey]] pair of trainers.', 'Дороговатые кроссовки.', 'Das sind aber ganz schön teure Turnschuhe.')], ['Разговорное, мягче, чем „expensive“.', 'Umgangssprachlich, milder als „expensive“.']),
    S('en:w7x:slang:a-rip-off', 'slang-life', 'slang', 'a rip-off', 'обдираловка', 'Abzocke', [
      ex('Six pounds for water? What [[a rip-off]]!', 'Шесть фунтов за воду? Вот обдираловка!', 'Sechs Pfund für Wasser? So eine Abzocke!'),
      ex('The tour was [[a rip-off]].', 'Экскурсия была обдираловкой.', 'Die Tour war die reinste Abzocke.'),
      ex('Avoid that taxi firm, it’s [[a rip-off]].', 'Не связывайся с этим такси, это обдираловка.', 'Meide das Taxiunternehmen, das ist Abzocke.')], ['О завышенной цене.', 'Über einen überhöhten Preis.']),
    S('en:w7x:slang:have-a-lie-in', 'slang-life', 'slang', 'have a lie-in', 'поваляться в постели подольше', 'ausschlafen', [
      ex('On Sundays we [[have a lie-in]].', 'По воскресеньям мы подолгу валяемся в постели.', 'Sonntags schlafen wir aus.'),
      ex('I [[had a lie-in]] until eleven.', 'Я провалялся до одиннадцати.', 'Ich habe bis elf ausgeschlafen.'),
      ex('You look tired. [[Have a lie-in]] tomorrow.', 'Ты выглядишь уставшим. Поспи завтра подольше.', 'Du siehst müde aus. Schlaf morgen mal aus.')], ['Британское; в США — „sleep in“.', 'Britisch; in den USA „sleep in“.']),
    S('en:w7x:slang:a-cuppa', 'slang-life', 'slang', 'a cuppa', 'чашечка чая', 'eine Tasse Tee', [
      ex('Fancy [[a cuppa]]?', 'Хочешь чайку?', 'Lust auf eine Tasse Tee?'),
      ex('I’ll put the kettle on for [[a cuppa]].', 'Поставлю чайник, попьём чайку.', 'Ich setze Wasser auf, für eine Tasse Tee.'),
      ex('Nothing beats [[a cuppa]] after a walk.', 'Нет ничего лучше чайку после прогулки.', 'Nichts geht über eine Tasse Tee nach dem Spaziergang.')], ['Британское, от „cup of“; обычно именно чай.', 'Britisch, von „cup of“; gemeint ist fast immer Tee.']),
    S('en:w7x:slang:nosh', 'slang-life', 'slang', 'nosh', 'еда, перекус', 'Futter, Essen', [
      ex('The [[nosh]] was brilliant.', 'Еда была отличная.', 'Das Essen war klasse.'),
      ex('Let’s get some [[nosh]] before the film.', 'Давай перекусим перед фильмом.', 'Holen wir uns vor dem Film was zu futtern.'),
      ex('There’s plenty of [[nosh]] in the fridge.', 'В холодильнике полно еды.', 'Im Kühlschrank ist genug zu futtern.')], ['Британское и шутливое; из идиша.', 'Britisch und scherzhaft; aus dem Jiddischen.']),
    S('en:w7x:slang:nick-something', 'slang-life', 'slang', 'nick something', 'стащить, стырить', 'etwas klauen', [
      ex('Someone [[nicked]] my bike.', 'Кто-то стырил мой велосипед.', 'Jemand hat mein Rad geklaut.'),
      ex('Who [[nicked]] my pen?', 'Кто стащил мою ручку?', 'Wer hat meinen Stift geklaut?'),
      ex('My phone got [[nicked]] on the Tube.', 'У меня в метро стащили телефон.', 'Mir wurde in der U-Bahn das Handy geklaut.')], ['Британское; „get nicked“ — попасться полиции.', 'Britisch; „get nicked“ heißt „verhaftet werden“.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    S('en:w7x:slang:bastard', 'slang-rude', 'slang', 'bastard', 'ублюдок, сволочь', 'Mistkerl, Bastard', [
      ex('That [[bastard]] stole my idea!', 'Этот ублюдок украл мою идею!', 'Der Mistkerl hat meine Idee geklaut!'),
      ex('You lucky [[bastard]]!', 'Везучий ты гад!', 'Du verdammter Glückspilz!'),
      ex('The poor [[bastard]] lost everything.', 'Бедняга потерял всё.', 'Der arme Kerl hat alles verloren.')], ['Грубо; „poor bastard“ — «бедняга», „lucky bastard“ — «везучий гад».', 'Grob; „poor bastard“ heißt „armer Kerl“, „lucky bastard“ „Glückspilz“.']),
    S('en:w7x:slang:wanker', 'slang-rude', 'slang', 'wanker', 'придурок, мудак', 'Wichser', [
      ex('The driver called me a [[wanker]].', 'Водитель обозвал меня мудаком.', 'Der Fahrer hat mich einen Wichser genannt.'),
      ex('What a [[wanker]]!', 'Вот мудак!', 'So ein Wichser!'),
      ex('My ex is a complete [[wanker]].', 'Мой бывший — полный мудак.', 'Mein Ex ist ein totaler Wichser.')], ['Очень грубое британское оскорбление.', 'Sehr grobe britische Beleidigung.']),
    S('en:w7x:slang:prick', 'slang-rude', 'slang', 'prick', 'козёл, мудак', 'Arsch, Blödmann', [
      ex('Stop being such a [[prick]].', 'Хватит вести себя как козёл.', 'Hör auf, dich wie ein Arsch zu benehmen.'),
      ex('He was a [[prick]] to the waiter.', 'Он по-скотски вёл себя с официантом.', 'Er war ein Arsch zum Kellner.'),
      ex('Some [[prick]] parked on the pavement.', 'Какой-то козёл припарковался на тротуаре.', 'Irgendein Blödmann hat auf dem Gehweg geparkt.')], ['Грубо; об эгоистичном, неприятном человеке, обычно мужчине.', 'Grob; für einen unangenehmen Menschen, meist einen Mann.']),
    S('en:w7x:slang:twat', 'slang-rude', 'slang', 'twat', 'придурок, мудила', 'Vollidiot', [
      ex('I felt like a right [[twat]].', 'Я почувствовал себя полным придурком.', 'Ich kam mir vor wie ein Vollidiot.'),
      ex('Don’t listen to that [[twat]].', 'Не слушай этого придурка.', 'Hör nicht auf den Vollidioten.'),
      ex('He behaved like a [[twat]] at the wedding.', 'На свадьбе он вёл себя как мудила.', 'Auf der Hochzeit hat er sich wie ein Vollidiot benommen.')], ['Вульгарное британское; буквально — женский половой орган, поэтому грубее, чем кажется.', 'Vulgär, britisch; bezeichnet wörtlich das weibliche Geschlechtsteil und ist gröber, als es klingt.']),
    S('en:w7x:slang:tosser', 'slang-rude', 'slang', 'tosser', 'придурок, козёл', 'Blödmann', [
      ex('Ignore him, he’s a [[tosser]].', 'Не обращай внимания, он придурок.', 'Beachte ihn nicht, er ist ein Blödmann.'),
      ex('Which [[tosser]] ate my lunch?', 'Какой козёл съел мой обед?', 'Welcher Blödmann hat mein Mittagessen gegessen?'),
      ex('He sounded like a pompous [[tosser]].', 'Он звучал как напыщенный придурок.', 'Er klang wie ein aufgeblasener Blödmann.')], ['Британское, слабее, чем „wanker“.', 'Britisch, schwächer als „wanker“.']),
    S('en:w7x:slang:bugger', 'slang-rude', 'slang', 'bugger', 'блин!; зараза', 'Mist!; Mistkerl', [
      ex('[[Bugger]]! I’ve missed the bus.', 'Блин! Я опоздал на автобус.', 'Mist! Ich habe den Bus verpasst.'),
      ex('The poor [[bugger]] is soaked.', 'Бедняга промок насквозь.', 'Der arme Kerl ist klatschnass.'),
      ex('This jar’s a [[bugger]] to open.', 'Эту банку, заразу, не открыть.', 'Dieses Glas ist verdammt schwer aufzukriegen.')], ['Британское, грубовато; многие считают почти безобидным.', 'Britisch, leicht vulgär; viele finden es fast harmlos.']),
    S('en:w7x:slang:bloody-hell', 'slang-rude', 'slang', 'bloody hell', 'чёрт возьми!', 'verdammt noch mal!', [
      ex('[[Bloody hell]], you scared me!', 'Чёрт возьми, ты меня напугал!', 'Verdammt noch mal, hast du mich erschreckt!'),
      ex('[[Bloody hell]], look at the price!', 'Чёрт возьми, посмотри на цену!', 'Verdammt noch mal, schau dir den Preis an!'),
      ex('Where the [[bloody hell]] have you been?', 'Где тебя черти носили?', 'Wo zum Teufel warst du?')], ['Британское, грубовато; при детях и начальстве не стоит.', 'Britisch, leicht vulgär; nicht vor Kindern oder dem Chef.']),
    S('en:w7x:slang:piss-up', 'slang-rude', 'slang', 'piss-up', 'пьянка', 'Besäufnis', [
      ex('The meeting turned into a [[piss-up]].', 'Встреча превратилась в пьянку.', 'Das Treffen wurde zum Besäufnis.'),
      ex('It’s just an annual office [[piss-up]].', 'Это просто ежегодная офисная пьянка.', 'Das ist bloß das jährliche Bürobesäufnis.'),
      ex('He couldn’t organise a [[piss-up]] in a brewery.', 'Он и пьянку на пивоварне не организует.', 'Der könnte nicht mal ein Besäufnis in einer Brauerei organisieren.')], ['Грубоватое британское слово.', 'Derbes britisches Wort.']),
    S('en:w7x:slang:pissed-off', 'slang-rude', 'slang', 'pissed off', 'взбешённый', 'stinksauer', [
      ex('I’m really [[pissed off]] with him.', 'Я на него страшно зол.', 'Ich bin echt stinksauer auf ihn.'),
      ex('She was [[pissed off]] about the delay.', 'Она бесилась из-за задержки.', 'Sie war stinksauer wegen der Verspätung.'),
      ex('You look [[pissed off]]. What happened?', 'Ты злой как чёрт. Что случилось?', 'Du siehst stinksauer aus. Was ist passiert?')], ['Грубовато; просто „pissed“ в Британии — пьяный, в США — злой.', 'Derb; „pissed“ allein heißt britisch „besoffen“, amerikanisch „sauer“.']),
    S('en:w7x:slang:arse', 'slang-rude', 'slang', 'arse', 'задница', 'Arsch', [
      ex('Get off your [[arse]] and help!', 'Подними задницу и помоги!', 'Krieg deinen Arsch hoch und hilf!'),
      ex('I fell on my [[arse]] in front of everyone.', 'Я при всех шлёпнулся на задницу.', 'Ich bin vor allen auf den Arsch gefallen.'),
      ex('My [[arse]] is numb from this chair.', 'У меня от этого стула задница онемела.', 'Mir ist von dem Stuhl der Arsch eingeschlafen.')], ['Британское; в США — „ass“.', 'Britisch; in den USA „ass“.']),
    S('en:w7x:slang:cant-be-arsed', 'slang-rude', 'slang', 'can’t be arsed', 'в лом, неохота', 'keinen Bock haben', [
      ex('I [[can’t be arsed]] to cook tonight.', 'Мне сегодня в лом готовить.', 'Ich habe heute keinen Bock zu kochen.'),
      ex('He [[couldn’t be arsed]] to reply.', 'Ему было лень ответить.', 'Er hatte keinen Bock zu antworten.'),
      ex('Go out? [[Can’t be arsed]].', 'Идти куда-то? В лом.', 'Weggehen? Keinen Bock.')], ['Грубовато; мягче — „can’t be bothered“.', 'Derb; milder ist „can’t be bothered“.']),
    S('en:w7x:slang:shut-the-fuck-up', 'slang-rude', 'slang', 'Shut the fuck up!', 'заткнись на хрен!', 'halt verdammt noch mal die Fresse!', [
      ex('[[Shut the fuck up]] and listen!', 'Заткнись на хрен и слушай!', 'Halt verdammt noch mal die Fresse und hör zu!'),
      ex('Someone yelled “[[Shut the fuck up]]!”', 'Кто-то заорал: «Заткнись на хрен!»', 'Jemand brüllte: „Halt verdammt noch mal die Fresse!“'),
      ex('Tell your mate to [[shut the fuck up]].', 'Скажи своему приятелю, чтобы заткнулся на хрен.', 'Sag deinem Kumpel, er soll verdammt noch mal die Fresse halten.')], ['Очень грубо и агрессивно; „Shut up!“ гораздо слабее.', 'Sehr grob und aggressiv; „Shut up!“ ist viel schwächer.']),
    S('en:w7x:slang:i-dont-give-a-shit', 'slang-rude', 'slang', 'I don’t give a shit.', 'мне насрать', 'das ist mir scheißegal', [
      ex('[[I don’t give a shit]] what they think.', 'Мне насрать, что они думают.', 'Es ist mir scheißegal, was die denken.'),
      ex('He [[doesn’t give a shit]] about rules.', 'Ему насрать на правила.', 'Regeln sind ihm scheißegal.'),
      ex('Honestly, [[I don’t give a shit]].', 'Честно, мне насрать.', 'Ehrlich, das ist mir scheißegal.')], ['Вульгарно; нейтрально — „I don’t care“.', 'Vulgär; neutral ist „I don’t care“.']),
    S('en:w7x:slang:crap', 'slang-rude', 'slang', 'crap', 'дерьмо, фигня', 'Mist, Scheiß', [
      ex('Don’t talk [[crap]]!', 'Не неси фигню!', 'Red keinen Scheiß!'),
      ex('There’s so much [[crap]] in the garage.', 'В гараже столько хлама.', 'In der Garage liegt so viel Mist.'),
      ex('Oh [[crap]], I forgot the keys!', 'Вот дерьмо, я забыл ключи!', 'Mist, ich habe die Schlüssel vergessen!')], ['Слабее, чем „shit“, но всё же грубовато.', 'Schwächer als „shit“, aber trotzdem derb.'])
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('en:w7x:i-didnt-see-that-coming', 'everyday-respond', 'B2', 'neutral', 'I didn’t see that coming.', 'Вот уж не ожидал.', 'Damit habe ich nicht gerechnet.',
      ex('They got married? [[I didn’t see that coming]].', 'Они поженились? Вот уж не ожидал.', 'Sie haben geheiratet? Damit habe ich nicht gerechnet.')),
    X('en:w7x:youre-telling-me', 'everyday-respond', 'B2', 'informal', 'You’re telling me!', 'Кому ты это рассказываешь!', 'Wem sagst du das!',
      ex('“Babies are hard work.” – “[[You’re telling me]]!”', '«С младенцами тяжело». — «Кому ты это рассказываешь!»', '„Babys sind anstrengend.“ – „Wem sagst du das!“')),
    X('en:w7x:so-what', 'everyday-respond', 'B2', 'neutral', 'So what?', 'Ну и что?', 'Na und?',
      ex('I’m wearing odd socks. [[So what]]?', 'У меня разные носки. Ну и что?', 'Ich habe zwei verschiedene Socken an. Na und?')),
    X('en:w7x:whatever', 'everyday-respond', 'B2', 'informal', 'Whatever.', 'Да как хочешь.', 'Mir doch egal.',
      ex('“I’ll go on my own then.” – “[[Whatever]].”', '«Тогда я пойду один». — «Да как хочешь».', '„Dann gehe ich eben allein.“ – „Mir doch egal.“'), ['Звучит безразлично и нередко обидно.', 'Klingt gleichgültig und oft verletzend.']),
    X('en:w7x:i-knew-it', 'everyday-respond', 'B2', 'neutral', 'I knew it!', 'Так и знал!', 'Ich hab’s gewusst!',
      ex('You ate the last biscuit? [[I knew it]]!', 'Ты съел последнее печенье? Так и знал!', 'Du hast den letzten Keks gegessen? Ich hab’s gewusst!')),
    X('en:w7x:you-must-be-joking', 'everyday-respond', 'B2', 'informal', 'You must be joking!', 'Ты, наверное, шутишь!', 'Das soll wohl ein Witz sein!',
      ex('Work on Christmas Day? [[You must be joking]]!', 'Работать на Рождество? Ты, наверное, шутишь!', 'An Weihnachten arbeiten? Das soll wohl ein Witz sein!')),
    X('en:w7x:come-to-think-of-it', 'everyday-respond', 'B2', 'neutral', 'Come to think of it, …', 'А вообще-то, если подумать, …', 'Wenn ich es mir recht überlege, …',
      ex('[[Come to think of it]], I haven’t seen him since May.', 'А вообще-то, если подумать, я не видел его с мая.', 'Wenn ich es mir recht überlege, habe ich ihn seit Mai nicht gesehen.')),
    X('en:w7x:that-explains-it', 'everyday-respond', 'B2', 'neutral', 'That explains it.', 'Тогда всё понятно.', 'Das erklärt es.',
      ex('You were up all night? [[That explains it]].', 'Ты не спал всю ночь? Тогда всё понятно.', 'Du warst die ganze Nacht wach? Das erklärt es.')),
    X('en:w7x:how-on-earth-did-you-do-that', 'everyday-respond', 'B2', 'informal', 'How on earth did you do that?', 'Как тебе это вообще удалось?', 'Wie um alles in der Welt hast du das gemacht?',
      ex('You’ve lost both shoes? [[How on earth did you do that]]?', 'Ты потерял оба ботинка? Как тебе это вообще удалось?', 'Du hast beide Schuhe verloren? Wie um alles in der Welt hast du das gemacht?')),
    X('en:w7x:if-only', 'everyday-respond', 'B2', 'neutral', 'If only!', 'Если бы!', 'Schön wär’s!',
      ex('“Are you off work this week?” – “[[If only]]!”', '«Ты на этой неделе не работаешь?» — «Если бы!»', '„Hast du diese Woche frei?“ – „Schön wär’s!“')),
    X('en:w7x:beats-me', 'everyday-respond', 'B2', 'informal', 'Beats me.', 'Понятия не имею.', 'Keine Ahnung.',
      ex('Why did he paint it pink? [[Beats me]].', 'Зачем он покрасил это в розовый? Понятия не имею.', 'Warum er es rosa gestrichen hat? Keine Ahnung.')),
    X('en:w7x:thats-news-to-me', 'everyday-respond', 'B2', 'neutral', 'That’s news to me.', 'Впервые слышу.', 'Das ist mir neu.',
      ex('The office is moving? [[That’s news to me]].', 'Офис переезжает? Впервые слышу.', 'Das Büro zieht um? Das ist mir neu.'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('en:w7x:its-not-for-me', 'everyday-opinion', 'B2', 'neutral', 'It’s not for me.', 'Это не для меня.', 'Das ist nichts für mich.',
      ex('City life is exciting, but [[it’s not for me]].', 'Городская жизнь увлекательна, но это не для меня.', 'Das Stadtleben ist aufregend, aber das ist nichts für mich.')),
    X('en:w7x:i-can-live-with-that', 'everyday-opinion', 'B2', 'neutral', 'I can live with that.', 'Меня это устраивает.', 'Damit kann ich leben.',
      ex('The room is small, but [[I can live with that]].', 'Комната маленькая, но меня это устраивает.', 'Das Zimmer ist klein, aber damit kann ich leben.')),
    X('en:w7x:its-better-than-nothing', 'everyday-opinion', 'B2', 'neutral', 'It’s better than nothing.', 'Это лучше, чем ничего.', 'Besser als nichts.',
      ex('A small discount? [[It’s better than nothing]].', 'Небольшая скидка? Это лучше, чем ничего.', 'Ein kleiner Rabatt? Besser als nichts.')),
    X('en:w7x:its-hard-to-say', 'everyday-opinion', 'B2', 'neutral', 'It’s hard to say.', 'Трудно сказать.', 'Schwer zu sagen.',
      ex('Who’ll win? [[It’s hard to say]].', 'Кто победит? Трудно сказать.', 'Wer gewinnt? Schwer zu sagen.')),
    X('en:w7x:im-sick-and-tired-of-it', 'everyday-opinion', 'B2', 'neutral', 'I’m sick and tired of it.', 'Мне это до смерти надоело.', 'Ich habe es gründlich satt.',
      ex('Roadworks again! [[I’m sick and tired of it]].', 'Опять дорожные работы! Мне это до смерти надоело.', 'Schon wieder eine Baustelle! Ich habe es gründlich satt.')),
    X('en:w7x:thats-a-load-of-rubbish', 'everyday-opinion', 'B2', 'informal', 'That’s a load of rubbish!', 'Полная чушь!', 'Das ist totaler Quatsch!',
      ex('Black cats bring bad luck? [[That’s a load of rubbish]]!', 'Чёрные кошки приносят несчастье? Полная чушь!', 'Schwarze Katzen bringen Unglück? Das ist totaler Quatsch!')),
    X('en:w7x:its-growing-on-me', 'everyday-opinion', 'B2', 'neutral', 'It’s growing on me.', 'Мне это начинает нравиться.', 'Langsam gefällt es mir.',
      ex('I hated the colour at first, but [[it’s growing on me]].', 'Сначала цвет меня раздражал, но он начинает мне нравиться.', 'Anfangs fand ich die Farbe furchtbar, aber langsam gefällt sie mir.')),
    X('en:w7x:im-not-fussed', 'everyday-opinion', 'B2', 'informal', 'I’m not fussed.', 'Мне без разницы.', 'Ist mir gleich.',
      ex('Tea or coffee? [[I’m not fussed]].', 'Чай или кофе? Мне без разницы.', 'Tee oder Kaffee? Ist mir gleich.'), ['Британское разговорное.', 'Britische Umgangssprache.']),
    X('en:w7x:there-are-worse-things', 'everyday-opinion', 'B2', 'neutral', 'There are worse things.', 'Бывает и хуже.', 'Es gibt Schlimmeres.',
      ex('Rain on holiday? [[There are worse things]].', 'Дождь в отпуске? Бывает и хуже.', 'Regen im Urlaub? Es gibt Schlimmeres.')),
    X('en:w7x:im-all-for-it', 'everyday-opinion', 'B2', 'neutral', 'I’m all for it.', 'Я обеими руками за.', 'Ich bin sehr dafür.',
      ex('A car-free centre? [[I’m all for it]].', 'Центр без машин? Я обеими руками за.', 'Eine autofreie Innenstadt? Ich bin sehr dafür.')),
    X('en:w7x:its-not-worth-it', 'everyday-opinion', 'B2', 'neutral', 'It’s not worth it.', 'Оно того не стоит.', 'Das ist es nicht wert.',
      ex('Two hours in the queue? [[It’s not worth it]].', 'Два часа в очереди? Оно того не стоит.', 'Zwei Stunden anstehen? Das ist es nicht wert.')),
    X('en:w7x:its-a-no-brainer', 'everyday-opinion', 'B2', 'informal', 'It’s a no-brainer.', 'Тут и думать нечего.', 'Da muss man nicht lange überlegen.',
      ex('Same price, twice the space: [[it’s a no-brainer]].', 'Та же цена, а места вдвое больше: тут и думать нечего.', 'Gleicher Preis, doppelt so viel Platz: Da muss man nicht lange überlegen.')),
    X('en:w7x:you-cant-please-everyone', 'everyday-opinion', 'B2', 'neutral', 'You can’t please everyone.', 'Всем не угодишь.', 'Man kann es nicht allen recht machen.',
      ex('Half of them wanted jazz. [[You can’t please everyone]].', 'Половина хотела джаз. Всем не угодишь.', 'Die Hälfte wollte Jazz. Man kann es nicht allen recht machen.'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('en:w7x:where-shall-we-meet', 'everyday-arrange', 'B2', 'neutral', 'Where shall we meet?', 'Где встретимся?', 'Wo treffen wir uns?',
      ex('The film’s at eight. [[Where shall we meet]]?', 'Фильм в восемь. Где встретимся?', 'Der Film fängt um acht an. Wo treffen wir uns?')),
    X('en:w7x:ill-pick-you-up', 'everyday-arrange', 'B2', 'neutral', 'I’ll pick you up.', 'Я за тобой заеду.', 'Ich hole dich ab.',
      ex('Stay there, [[I’ll pick you up]] in ten minutes.', 'Стой там, я за тобой заеду через десять минут.', 'Bleib da, ich hole dich in zehn Minuten ab.')),
    X('en:w7x:shall-i-bring-anything', 'everyday-arrange', 'B2', 'neutral', 'Shall I bring anything?', 'Мне что-нибудь принести?', 'Soll ich etwas mitbringen?',
      ex('Dinner on Saturday, lovely! [[Shall I bring anything]]?', 'Ужин в субботу, чудесно! Мне что-нибудь принести?', 'Abendessen am Samstag, wunderbar! Soll ich etwas mitbringen?')),
    X('en:w7x:are-you-nearly-ready', 'everyday-arrange', 'B2', 'neutral', 'Are you nearly ready?', 'Ты скоро?', 'Bist du bald fertig?',
      ex('The taxi’s outside. [[Are you nearly ready]]?', 'Такси у подъезда. Ты скоро?', 'Das Taxi steht draußen. Bist du bald fertig?')),
    X('en:w7x:its-on-me', 'everyday-arrange', 'B2', 'neutral', 'It’s on me.', 'Я угощаю.', 'Das geht auf mich.',
      ex('Put your purse away, [[it’s on me]].', 'Убери кошелёк, я угощаю.', 'Steck dein Portemonnaie weg, das geht auf mich.')),
    X('en:w7x:lets-split-the-bill', 'everyday-arrange', 'B2', 'neutral', 'Let’s split the bill.', 'Давай разделим счёт.', 'Teilen wir uns die Rechnung.',
      ex('You paid last time, so [[let’s split the bill]].', 'В прошлый раз платил ты, так что давай разделим счёт.', 'Letztes Mal hast du bezahlt, also teilen wir uns die Rechnung.')),
    X('en:w7x:can-you-give-me-a-lift', 'everyday-arrange', 'B2', 'neutral', 'Can you give me a lift?', 'Можешь меня подвезти?', 'Kannst du mich mitnehmen?',
      ex('You’re driving to York? [[Can you give me a lift]]?', 'Ты едешь в Йорк? Можешь меня подвезти?', 'Du fährst nach York? Kannst du mich mitnehmen?')),
    X('en:w7x:text-me-when-you-get-there', 'everyday-arrange', 'B2', 'neutral', 'Text me when you get there.', 'Напиши, как доедешь.', 'Schreib mir, wenn du da bist.',
      ex('Drive carefully and [[text me when you get there]].', 'Езжай осторожно и напиши, как доедешь.', 'Fahr vorsichtig und schreib mir, wenn du da bist.')),
    X('en:w7x:leave-it-with-me', 'everyday-arrange', 'B2', 'neutral', 'Leave it with me.', 'Предоставь это мне.', 'Überlass das mir.',
      ex('The tickets? [[Leave it with me]].', 'Билеты? Предоставь это мне.', 'Die Karten? Überlass das mir.')),
    X('en:w7x:consider-it-done', 'everyday-arrange', 'B2', 'neutral', 'Consider it done.', 'Считай, что сделано.', 'Schon so gut wie erledigt.',
      ex('A table for six? [[Consider it done]].', 'Столик на шестерых? Считай, что сделано.', 'Ein Tisch für sechs? Schon so gut wie erledigt.')),
    X('en:w7x:ill-be-there-in-a-jiffy', 'everyday-arrange', 'B2', 'informal', 'I’ll be there in a jiffy.', 'Мигом буду.', 'Ich bin im Nu da.',
      ex('Don’t start without me, [[I’ll be there in a jiffy]].', 'Без меня не начинайте, мигом буду.', 'Fangt nicht ohne mich an, ich bin im Nu da.')),
    X('en:w7x:ready-when-you-are', 'everyday-arrange', 'B2', 'neutral', 'Ready when you are.', 'Я готов, дело за тобой.', 'Von mir aus kann’s losgehen.',
      ex('Coat on, keys in hand: [[ready when you are]].', 'Пальто надел, ключи в руке: я готов, дело за тобой.', 'Mantel an, Schlüssel in der Hand: Von mir aus kann’s losgehen.')),
    X('en:w7x:same-time-next-week', 'everyday-arrange', 'B2', 'neutral', 'Same time next week?', 'В то же время через неделю?', 'Nächste Woche um dieselbe Zeit?',
      ex('That was a great game. [[Same time next week]]?', 'Отличная была игра. В то же время через неделю?', 'Das war ein tolles Spiel. Nächste Woche um dieselbe Zeit?'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('en:w7x:im-here-for-you', 'everyday-comfort', 'B2', 'neutral', 'I’m here for you.', 'Я рядом.', 'Ich bin für dich da.',
      ex('Whatever happens, [[I’m here for you]].', 'Что бы ни случилось, я рядом.', 'Egal, was passiert, ich bin für dich da.')),
    X('en:w7x:im-sorry-to-hear-that', 'everyday-comfort', 'B2', 'neutral', 'I’m sorry to hear that.', 'Мне очень жаль.', 'Das tut mir leid.',
      ex('You didn’t get the flat? [[I’m sorry to hear that]].', 'Квартира вам не досталась? Мне очень жаль.', 'Ihr habt die Wohnung nicht bekommen? Das tut mir leid.')),
    X('en:w7x:there-there', 'everyday-comfort', 'B2', 'neutral', 'There, there.', 'Ну-ну, будет.', 'Na, na, ist ja gut.',
      ex('[[There, there]], don’t cry.', 'Ну-ну, будет, не плачь.', 'Na, na, ist ja gut, nicht weinen.'), ['Говорят детям; взрослому может показаться снисходительным.', 'Zu Kindern; bei Erwachsenen klingt es leicht herablassend.']),
    X('en:w7x:its-not-your-fault', 'everyday-comfort', 'B2', 'neutral', 'It’s not your fault.', 'Ты не виноват.', 'Es ist nicht deine Schuld.',
      ex('The ice was thin. [[It’s not your fault]].', 'Лёд был тонкий. Ты не виноват.', 'Das Eis war dünn. Es ist nicht deine Schuld.')),
    X('en:w7x:dont-take-it-to-heart', 'everyday-comfort', 'B2', 'neutral', 'Don’t take it to heart.', 'Не принимай близко к сердцу.', 'Nimm es dir nicht zu Herzen.',
      ex('He says that to everyone. [[Don’t take it to heart]].', 'Он всем так говорит. Не принимай близко к сердцу.', 'Das sagt er zu jedem. Nimm es dir nicht zu Herzen.')),
    X('en:w7x:this-too-shall-pass', 'everyday-comfort', 'B2', 'neutral', 'This too shall pass.', 'И это пройдёт.', 'Auch das geht vorbei.',
      ex('It’s a hard winter, but [[this too shall pass]].', 'Зима тяжёлая, но и это пройдёт.', 'Es ist ein harter Winter, aber auch das geht vorbei.')),
    X('en:w7x:theres-always-next-time', 'everyday-comfort', 'B2', 'neutral', 'There’s always next time.', 'Всегда есть следующий раз.', 'Beim nächsten Mal klappt’s.',
      ex('You came fourth? [[There’s always next time]].', 'Ты занял четвёртое место? Всегда есть следующий раз.', 'Du bist Vierter geworden? Beim nächsten Mal klappt’s.')),
    X('en:w7x:time-heals-all-wounds', 'everyday-comfort', 'B2', 'neutral', 'Time heals all wounds.', 'Время лечит.', 'Die Zeit heilt alle Wunden.',
      ex('It hurts now, but [[time heals all wounds]].', 'Сейчас больно, но время лечит.', 'Jetzt tut es weh, aber die Zeit heilt alle Wunden.')),
    X('en:w7x:have-a-good-cry', 'everyday-comfort', 'B2', 'neutral', 'Have a good cry.', 'Поплачь, полегчает.', 'Wein dich ruhig aus.',
      ex('Here’s a tissue. [[Have a good cry]].', 'Вот платок. Поплачь, полегчает.', 'Hier ist ein Taschentuch. Wein dich ruhig aus.')),
    X('en:w7x:you-did-your-best', 'everyday-comfort', 'B2', 'neutral', 'You did your best.', 'Ты сделал всё, что мог.', 'Du hast dein Bestes gegeben.',
      ex('Nobody blames you, [[you did your best]].', 'Никто тебя не винит, ты сделал всё, что мог.', 'Niemand macht dir Vorwürfe, du hast dein Bestes gegeben.')),
    X('en:w7x:youre-not-alone-in-this', 'everyday-comfort', 'B2', 'neutral', 'You’re not alone in this.', 'Ты с этим не один.', 'Du bist damit nicht allein.',
      ex('Lots of parents feel that way. [[You’re not alone in this]].', 'Многие родители это чувствуют. Ты с этим не один.', 'Vielen Eltern geht es so. Du bist damit nicht allein.')),
    X('en:w7x:things-will-look-brighter-in-the-morning', 'everyday-comfort', 'B2', 'neutral', 'Things will look brighter in the morning.', 'Утро вечера мудренее.', 'Morgen sieht die Welt schon anders aus.',
      ex('Get some sleep. [[Things will look brighter in the morning]].', 'Поспи. Утро вечера мудренее.', 'Schlaf ein bisschen. Morgen sieht die Welt schon anders aus.')),
    X('en:w7x:it-wasnt-meant-to-be', 'everyday-comfort', 'B2', 'neutral', 'It wasn’t meant to be.', 'Значит, не судьба.', 'Es hat nicht sollen sein.',
      ex('We tried for two years, but [[it wasn’t meant to be]].', 'Мы пытались два года, но, значит, не судьба.', 'Wir haben es zwei Jahre versucht, aber es hat nicht sollen sein.')),
    X('en:w7x:youre-in-good-hands', 'everyday-comfort', 'B2', 'neutral', 'You’re in good hands.', 'Ты в надёжных руках.', 'Du bist in guten Händen.',
      ex('Dr Patel is excellent. [[You’re in good hands]].', 'Доктор Патель — отличный врач. Ты в надёжных руках.', 'Dr. Patel ist hervorragend. Du bist in guten Händen.')),
    X('en:w7x:no-need-to-apologise', 'everyday-comfort', 'B2', 'neutral', 'No need to apologise.', 'Не за что извиняться.', 'Du brauchst dich nicht zu entschuldigen.',
      ex('[[No need to apologise]], it was an old cup.', 'Не за что извиняться, чашка была старая.', 'Du brauchst dich nicht zu entschuldigen, die Tasse war alt.')),
    X('en:w7x:put-your-feet-up', 'everyday-comfort', 'B2', 'neutral', 'Put your feet up.', 'Отдохни, расслабься.', 'Leg die Füße hoch.',
      ex('You’ve had a long day. [[Put your feet up]].', 'У тебя был долгий день. Отдохни.', 'Du hattest einen langen Tag. Leg die Füße hoch.')),
    X('en:w7x:youll-get-there', 'everyday-comfort', 'B2', 'neutral', 'You’ll get there.', 'У тебя всё получится.', 'Du schaffst das schon noch.',
      ex('Your English is improving. [[You’ll get there]].', 'Твой английский становится лучше. У тебя всё получится.', 'Dein Englisch wird besser. Du schaffst das schon noch.'))
  ]});

  GT.register({ tab: 'expressions', type: 'chunk', items: [
    X('en:w7x:welcome-back', 'everyday-social', 'B1', 'neutral', 'Welcome back!', 'С возвращением!', 'Willkommen zurück!',
      ex('[[Welcome back]]! How was Portugal?', 'С возвращением! Как Португалия?', 'Willkommen zurück! Wie war Portugal?')),
    X('en:w7x:happy-birthday', 'everyday-social', 'B1', 'neutral', 'Happy birthday!', 'С днём рождения!', 'Alles Gute zum Geburtstag!',
      ex('[[Happy birthday]], Grandma!', 'С днём рождения, бабушка!', 'Alles Gute zum Geburtstag, Oma!')),
    X('en:w7x:merry-christmas', 'everyday-social', 'B1', 'neutral', 'Merry Christmas!', 'С Рождеством!', 'Frohe Weihnachten!',
      ex('[[Merry Christmas]] to you all!', 'С Рождеством вас всех!', 'Euch allen frohe Weihnachten!')),
    X('en:w7x:you-shouldnt-have', 'everyday-social', 'B2', 'neutral', 'You shouldn’t have!', 'Ну зачем же, не стоило!', 'Das wäre doch nicht nötig gewesen!',
      ex('Flowers? Oh, [[you shouldn’t have]]!', 'Цветы? Ну зачем же, не стоило!', 'Blumen? Das wäre doch nicht nötig gewesen!')),
    X('en:w7x:what-can-i-get-you', 'everyday-social', 'B2', 'neutral', 'What can I get you?', 'Чем тебя угостить?', 'Was darf ich dir anbieten?',
      ex('Have a seat! [[What can I get you]]?', 'Садись! Чем тебя угостить?', 'Setz dich! Was darf ich dir anbieten?')),
    X('en:w7x:heres-to', 'everyday-social', 'B2', 'neutral', 'Here’s to [X]!', 'За [X]!', 'Auf [X]!',
      ex('Raise your glasses: [[here’s to]] the happy couple!', 'Поднимем бокалы: за молодожёнов!', 'Erhebt die Gläser: auf das glückliche Paar!')),
    X('en:w7x:sweet-dreams', 'everyday-social', 'B2', 'neutral', 'Sweet dreams!', 'Сладких снов!', 'Träum was Schönes!',
      ex('Night-night, [[sweet dreams]]!', 'Спокойной ночи, сладких снов!', 'Gute Nacht, träum was Schönes!')),
    X('en:w7x:sleep-tight', 'everyday-social', 'B2', 'neutral', 'Sleep tight!', 'Крепкого сна!', 'Schlaf gut!',
      ex('Lights out now. [[Sleep tight]]!', 'Всё, гасим свет. Крепкого сна!', 'Licht aus jetzt. Schlaf gut!')),
    X('en:w7x:have-you-two-met', 'everyday-social', 'B2', 'neutral', 'Have you two met?', 'Вы знакомы?', 'Kennt ihr euch schon?',
      ex('Anna, this is Raj. [[Have you two met]]?', 'Анна, это Радж. Вы знакомы?', 'Anna, das ist Raj. Kennt ihr euch schon?')),
    X('en:w7x:its-so-good-to-see-you', 'everyday-social', 'B2', 'neutral', 'It’s so good to see you!', 'Как я рад тебя видеть!', 'Schön, dich zu sehen!',
      ex('Come in, come in! [[It’s so good to see you]]!', 'Заходи, заходи! Как я рад тебя видеть!', 'Komm rein, komm rein! Schön, dich zu sehen!')),
    X('en:w7x:thanks-for-having-us', 'everyday-social', 'B2', 'neutral', 'Thanks for having us.', 'Спасибо, что пригласили.', 'Danke für die Einladung.',
      ex('What a lovely evening. [[Thanks for having us]].', 'Какой чудесный вечер. Спасибо, что пригласили.', 'Was für ein schöner Abend. Danke für die Einladung.')),
    X('en:w7x:you-must-come-round-soon', 'everyday-social', 'B2', 'neutral', 'You must come round soon.', 'Приходите к нам в гости.', 'Ihr müsst uns bald besuchen kommen.',
      ex('The new kitchen’s finished. [[You must come round soon]].', 'Новая кухня готова. Приходите к нам в гости.', 'Die neue Küche ist fertig. Ihr müsst uns bald besuchen kommen.'), ['В Британии это часто просто вежливая фраза, а не точное приглашение.', 'In Großbritannien oft nur eine Höflichkeitsformel und keine feste Einladung.']),
    X('en:w7x:dont-be-a-stranger', 'everyday-social', 'B2', 'neutral', 'Don’t be a stranger!', 'Не пропадай!', 'Lass mal wieder von dir hören!',
      ex('Good luck in Leeds, and [[don’t be a stranger]]!', 'Удачи в Лидсе, и не пропадай!', 'Viel Glück in Leeds, und lass mal wieder von dir hören!')),
    X('en:w7x:you-dont-look-your-age', 'everyday-social', 'B2', 'neutral', 'You don’t look your age.', 'Тебе не дашь твоих лет.', 'Man sieht dir dein Alter nicht an.',
      ex('Fifty? [[You don’t look your age]]!', 'Пятьдесят? Тебе не дашь твоих лет!', 'Fünfzig? Man sieht dir dein Alter nicht an!')),
    X('en:w7x:did-you-find-us-all-right', 'everyday-social', 'B2', 'neutral', 'Did you find us all right?', 'Вы легко нас нашли?', 'Haben Sie gut hergefunden?',
      ex('Do come in. [[Did you find us all right]]?', 'Проходите. Вы легко нас нашли?', 'Kommen Sie herein. Haben Sie gut hergefunden?')),
    X('en:w7x:have-a-good-one', 'everyday-social', 'B1', 'informal', 'Have a good one!', 'Хорошего дня!', 'Schönen Tag noch!',
      ex('Here’s your change. [[Have a good one]]!', 'Вот ваша сдача. Хорошего дня!', 'Hier ist Ihr Wechselgeld. Schönen Tag noch!')),
    X('en:w7x:my-pleasure', 'everyday-social', 'B2', 'neutral', 'My pleasure.', 'Рад был помочь.', 'War mir ein Vergnügen.',
      ex('“Thanks for your help.” – “[[My pleasure]].”', '«Спасибо за помощь». — «Рад был помочь».', '„Danke für Ihre Hilfe.“ – „War mir ein Vergnügen.“')),
    X('en:w7x:happy-new-year', 'everyday-social', 'B1', 'neutral', 'Happy New Year!', 'С Новым годом!', 'Frohes neues Jahr!',
      ex('[[Happy New Year]], everyone!', 'С Новым годом всех!', 'Frohes neues Jahr euch allen!'))
  ]});

  GT.classifyExpressions({
    'slang-crew': ['en:w7x:slang:mate', 'en:w7x:slang:buddy', 'en:w7x:slang:alright', 'en:w7x:slang:sup', 'en:w7x:slang:lad', 'en:w7x:slang:lass', 'en:w7x:slang:ta-ra', 'en:w7x:slang:laters', 'en:w7x:slang:cheerio', 'en:w7x:slang:ta', 'en:w7x:slang:love', 'en:w7x:slang:oi', 'en:w7x:slang:plus-one', 'en:w7x:slang:the-gang', 'en:w7x:slang:peeps', 'en:w7x:slang:wingman', 'en:w7x:slang:easy-tiger', 'en:w7x:slang:hows-tricks'],
    'slang-react': ['en:w7x:slang:gross', 'en:w7x:slang:wicked', 'en:w7x:slang:naff', 'en:w7x:slang:rubbish', 'en:w7x:slang:get-in', 'en:w7x:slang:nice-one', 'en:w7x:slang:big-deal', 'en:w7x:slang:spot-on', 'en:w7x:slang:im-stuffed', 'en:w7x:slang:blimey', 'en:w7x:slang:meh'],
    'slang-people': ['en:w7x:slang:geezer', 'en:w7x:slang:bloke', 'en:w7x:slang:big-mouth', 'en:w7x:slang:chatterbox', 'en:w7x:slang:couch-potato', 'en:w7x:slang:airhead', 'en:w7x:slang:nerd', 'en:w7x:slang:goody-two-shoes', 'en:w7x:slang:troublemaker', 'en:w7x:slang:cheapskate', 'en:w7x:slang:party-pooper', 'en:w7x:slang:busybody', 'en:w7x:slang:scaredy-cat'],
    'slang-life': ['en:w7x:slang:dosh', 'en:w7x:slang:a-tenner', 'en:w7x:slang:skint', 'en:w7x:slang:pricey', 'en:w7x:slang:a-rip-off', 'en:w7x:slang:have-a-lie-in', 'en:w7x:slang:a-cuppa', 'en:w7x:slang:nosh', 'en:w7x:slang:nick-something'],
    'slang-rude': ['en:w7x:slang:bastard', 'en:w7x:slang:wanker', 'en:w7x:slang:prick', 'en:w7x:slang:twat', 'en:w7x:slang:tosser', 'en:w7x:slang:bugger', 'en:w7x:slang:bloody-hell', 'en:w7x:slang:piss-up', 'en:w7x:slang:pissed-off', 'en:w7x:slang:arse', 'en:w7x:slang:cant-be-arsed', 'en:w7x:slang:shut-the-fuck-up', 'en:w7x:slang:i-dont-give-a-shit', 'en:w7x:slang:crap'],
    'everyday-respond': ['en:w7x:i-didnt-see-that-coming', 'en:w7x:youre-telling-me', 'en:w7x:so-what', 'en:w7x:whatever', 'en:w7x:i-knew-it', 'en:w7x:you-must-be-joking', 'en:w7x:come-to-think-of-it', 'en:w7x:that-explains-it', 'en:w7x:how-on-earth-did-you-do-that', 'en:w7x:if-only', 'en:w7x:beats-me', 'en:w7x:thats-news-to-me'],
    'everyday-opinion': ['en:w7x:its-not-for-me', 'en:w7x:i-can-live-with-that', 'en:w7x:its-better-than-nothing', 'en:w7x:its-hard-to-say', 'en:w7x:im-sick-and-tired-of-it', 'en:w7x:thats-a-load-of-rubbish', 'en:w7x:its-growing-on-me', 'en:w7x:im-not-fussed', 'en:w7x:there-are-worse-things', 'en:w7x:im-all-for-it', 'en:w7x:its-not-worth-it', 'en:w7x:its-a-no-brainer', 'en:w7x:you-cant-please-everyone'],
    'everyday-arrange': ['en:w7x:where-shall-we-meet', 'en:w7x:ill-pick-you-up', 'en:w7x:shall-i-bring-anything', 'en:w7x:are-you-nearly-ready', 'en:w7x:its-on-me', 'en:w7x:lets-split-the-bill', 'en:w7x:can-you-give-me-a-lift', 'en:w7x:text-me-when-you-get-there', 'en:w7x:leave-it-with-me', 'en:w7x:consider-it-done', 'en:w7x:ill-be-there-in-a-jiffy', 'en:w7x:ready-when-you-are', 'en:w7x:same-time-next-week'],
    'everyday-comfort': ['en:w7x:im-here-for-you', 'en:w7x:im-sorry-to-hear-that', 'en:w7x:there-there', 'en:w7x:its-not-your-fault', 'en:w7x:dont-take-it-to-heart', 'en:w7x:this-too-shall-pass', 'en:w7x:theres-always-next-time', 'en:w7x:time-heals-all-wounds', 'en:w7x:have-a-good-cry', 'en:w7x:you-did-your-best', 'en:w7x:youre-not-alone-in-this', 'en:w7x:things-will-look-brighter-in-the-morning', 'en:w7x:it-wasnt-meant-to-be', 'en:w7x:youre-in-good-hands', 'en:w7x:no-need-to-apologise', 'en:w7x:put-your-feet-up', 'en:w7x:youll-get-there'],
    'everyday-social': ['en:w7x:welcome-back', 'en:w7x:happy-birthday', 'en:w7x:merry-christmas', 'en:w7x:you-shouldnt-have', 'en:w7x:what-can-i-get-you', 'en:w7x:heres-to', 'en:w7x:sweet-dreams', 'en:w7x:sleep-tight', 'en:w7x:have-you-two-met', 'en:w7x:its-so-good-to-see-you', 'en:w7x:thanks-for-having-us', 'en:w7x:you-must-come-round-soon', 'en:w7x:dont-be-a-stranger', 'en:w7x:you-dont-look-your-age', 'en:w7x:did-you-find-us-all-right', 'en:w7x:have-a-good-one', 'en:w7x:my-pleasure', 'en:w7x:happy-new-year']
  });
})();
