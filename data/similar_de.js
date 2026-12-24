/* Similar words (German): words learners mix up, what makes them different, and gap sentences with exactly one right answer.
 * GT.registerSimilar, see js/core.js. Group ids are permanent; append new gaps at the end (My mistakes saves their number). */
GT.registerSimilar([
  { id: "sim-aendern", level: "B1", words: [
    {"t":"ändern","id":"r7-aendern-aendern","pat":"etw. (Akk.) ändern","ru":"сделать что-то другим: план, дату, правило, мнение. Предмет остаётся тем же, меняется какая-то его часть","en":"to make something different: a plan, a date, a rule, your mind. It stays the same thing, but some part of it is new","ex":{"t":"Kannst du bitte das Datum in der Einladung ändern?","ru":"Можешь, пожалуйста, изменить дату в приглашении?","en":"Could you change the date in the invitation, please?"}},
    {"t":"verändern","id":"r7-aendern-veraendern","pat":"jdn./etw. (Akk.) verändern","ru":"глубоко преобразить: человека, жизнь, общество. Часто это итог долгого процесса","en":"to transform somebody or something deeply: a person, a life, a society. Often the result of a long process","ex":{"t":"Das Internet hat unser Leben stark verändert.","ru":"Интернет сильно изменил нашу жизнь.","en":"The internet has changed our lives greatly."}},
    {"t":"wechseln","pat":"etw. (Akk.) wechseln","ru":"заменить одно другим того же рода: работу, врача, шины, тему, деньги","en":"to replace one thing with another of the same kind: a job, a doctor, tyres, the subject, money","ex":{"t":"Vor dem Winter müssen wir die Reifen wechseln.","ru":"Перед зимой нам нужно поменять шины.","en":"We have to change the tyres before winter."}}
  ], gaps: [
    {"t":"Mit dieser Praxis bin ich unzufrieden, ich möchte den Zahnarzt ____.","options":["ändern","verändern","wechseln"],"answer":2,"ru":"Этой клиникой я недоволен и хочу сменить стоматолога.","en":"I'm unhappy with this practice and would like to change dentists."},
    {"t":"Die neue Frisur hat ihr Gesicht völlig ____.","options":["geändert","verändert","gewechselt"],"answer":1,"ru":"Новая причёска совершенно изменила её лицо.","en":"The new hairstyle has completely changed her face."},
    {"t":"Unser Flug wurde gestrichen, deshalb mussten wir unsere Pläne ____.","options":["ändern","verändern","wechseln"],"answer":0,"ru":"Наш рейс отменили, поэтому нам пришлось изменить планы.","en":"Our flight was cancelled, so we had to change our plans."},
    {"t":"Sie hat zum dritten Mal in zwei Jahren die Stelle ____.","options":["geändert","verändert","gewechselt"],"answer":2,"ru":"Она в третий раз за два года сменила место работы.","en":"She has changed jobs for the third time in two years."}
  ] },
  { id: "sim-kennen", level: "B1", words: [
    {"t":"kennen","id":"r3-kennen-base","pat":"jdn./etw. (Akk.) kennen","ru":"быть знакомым с человеком, городом, фильмом. Всегда с дополнением, а не с придаточным","en":"to be familiar with a person, a town, a film. It takes an object, not a clause","ex":{"t":"Kennst du ein gutes Restaurant in der Nähe?","ru":"Знаешь какой-нибудь хороший ресторан поблизости?","en":"Do you know a good restaurant nearby?"}},
    {"t":"wissen","pat":"etw. (Akk.) wissen; wissen, dass / wo / ob …","ru":"владеть информацией. Обычно с придаточным или со словами das, es, nichts, viel","en":"to have a piece of information. Usually with a clause or with das, es, nichts, viel","ex":{"t":"Weißt du, wann der Zug fährt?","ru":"Ты знаешь, когда отправляется поезд?","en":"Do you know when the train leaves?"}},
    {"t":"können","pat":"etw. (Akk.) können; etw. tun können","ru":"уметь: владеть языком, навыком или чем-то выученным","en":"to have a skill: a language, an ability or something you have learnt","ex":{"t":"Meine Nachbarin kann fünf Sprachen.","ru":"Моя соседка владеет пятью языками.","en":"My neighbour speaks five languages."}}
  ], gaps: [
    {"t":"____ du den neuen Kollegen schon?","options":["Kennst","Weißt","Kannst"],"answer":0,"ru":"Ты уже знаком с новым коллегой?","en":"Do you know the new colleague yet?"},
    {"t":"Leider ____ ich nicht, wo er wohnt.","options":["kenne","weiß","kann"],"answer":1,"ru":"К сожалению, я не знаю, где он живёт.","en":"Unfortunately I don't know where he lives."},
    {"t":"Nach drei Jahren in Warschau ____ er gut Polnisch.","options":["kennt","weiß","kann"],"answer":2,"ru":"После трёх лет в Варшаве он хорошо говорит по-польски.","en":"After three years in Warsaw he speaks good Polish."},
    {"t":"Berlin ____ ich gut, dort habe ich studiert.","options":["kenne","weiß","kann"],"answer":0,"ru":"Берлин я хорошо знаю, я там учился.","en":"I know Berlin well, I studied there."}
  ] },
  { id: "sim-hoeren", level: "B1", words: [
    {"t":"hören","id":"r2-hoeren-base","pat":"jdn./etw. (Akk.) hören","ru":"воспринимать звук ушами или слушать музыку, радио, лекцию","en":"to perceive a sound, or to listen to music, the radio, a lecture","ex":{"t":"Ich höre Schritte im Treppenhaus.","ru":"Я слышу шаги на лестнице.","en":"I can hear footsteps on the stairs."}},
    {"t":"zuhören","id":"b1-x27-zuhoeren","pat":"jdm. (Dat.) zuhören","ru":"внимательно слушать говорящего. Человек стоит в дательном падеже","en":"to pay attention to somebody who is speaking. The person is in the dative","ex":{"t":"Hör mir bitte zu, das ist wichtig!","ru":"Послушай меня, пожалуйста, это важно!","en":"Listen to me, please, this is important!"}},
    {"t":"sich anhören","id":"r2-hoeren-anhoeren","pat":"sich (Dat.) etw. (Akk.) anhören","ru":"прослушать что-то целиком и осознанно: песню, доклад, жалобу","en":"to listen to something on purpose from beginning to end: a song, a talk, a complaint","ex":{"t":"Ich habe mir ihren Vorschlag in Ruhe angehört.","ru":"Я спокойно выслушал её предложение.","en":"I listened calmly to her suggestion."}}
  ], gaps: [
    {"t":"Sprich lauter, ich kann dich kaum ____!","options":["hören","zuhören","anhören"],"answer":0,"ru":"Говори громче, я тебя едва слышу!","en":"Speak up, I can hardly hear you!"},
    {"t":"Die Schüler haben der Lehrerin aufmerksam ____.","options":["gehört","zugehört","angehört"],"answer":1,"ru":"Ученики внимательно слушали учительницу.","en":"The pupils listened to the teacher attentively."},
    {"t":"Der Chef hat sich alle Beschwerden geduldig ____.","options":["gehört","zugehört","angehört"],"answer":2,"ru":"Начальник терпеливо выслушал все жалобы.","en":"The boss listened patiently to all the complaints."}
  ] },
  { id: "sim-bringen", level: "B1", words: [
    {"t":"bringen","id":"r4-bringen-bringen","pat":"jdm. etw. (Akk.) bringen; jdn. zu + Dat. bringen","ru":"доставить что-то или кого-то к месту или человеку","en":"to take or bring something or somebody to a place or a person","ex":{"t":"Er bringt seinen Sohn jeden Morgen in den Kindergarten.","ru":"Он каждое утро отводит сына в детский сад.","en":"He takes his son to nursery every morning."}},
    {"t":"holen","id":"r4-holen-holen","pat":"etw. (Akk.) holen","ru":"сходить за чем-то и вернуться с этим","en":"to go somewhere, get something and come back with it","ex":{"t":"Ich hole schnell Brot vom Bäcker und bin gleich zurück.","ru":"Я быстро схожу за хлебом в булочную и сразу вернусь.","en":"I'll just get some bread from the baker's and be right back."}},
    {"t":"mitnehmen","id":"r-nehmen-mitnehmen","pat":"jdn./etw. (Akk.) mitnehmen","ru":"взять с собой, когда уходишь или уезжаешь","en":"to take something or somebody along when you leave","ex":{"t":"Vergiss nicht, einen Schirm mitzunehmen!","ru":"Не забудь взять с собой зонт!","en":"Don't forget to take an umbrella with you!"}}
  ], gaps: [
    {"t":"Die Getränke sind noch im Keller, ich gehe sie schnell ____.","options":["bringen","holen","mitnehmen"],"answer":1,"ru":"Напитки ещё в подвале, я быстро за ними схожу.","en":"The drinks are still in the cellar, I'll just go and get them."},
    {"t":"Wenn du nach Hamburg fährst, kannst du mich dann ____?","options":["bringen","holen","mitnehmen"],"answer":2,"ru":"Если ты едешь в Гамбург, можешь взять меня с собой?","en":"If you're driving to Hamburg, can you give me a lift?"},
    {"t":"Könnten Sie uns bitte die Speisekarte an den Tisch ____?","options":["bringen","holen","mitnehmen"],"answer":0,"ru":"Не могли бы вы принести нам меню к столу?","en":"Could you bring the menu to our table, please?"}
  ] },
  { id: "sim-stellen", level: "B1", words: [
    {"t":"stellen","id":"r-stellen-stellen","pat":"etw. (Akk.) irgendwohin stellen","ru":"поставить: предмет стоит вертикально или на ножках, на дне","en":"to put something so that it stands upright or on its base","ex":{"t":"Stell die Flasche bitte in den Kühlschrank.","ru":"Поставь, пожалуйста, бутылку в холодильник.","en":"Put the bottle in the fridge, please."}},
    {"t":"legen","id":"r-legen-legen","pat":"etw. (Akk.) irgendwohin legen","ru":"положить: предмет лежит плоско","en":"to put something so that it lies flat","ex":{"t":"Leg das Messer bitte neben den Teller.","ru":"Положи, пожалуйста, нож рядом с тарелкой.","en":"Put the knife next to the plate, please."}},
    {"t":"setzen","id":"r-setzen-setzen","pat":"jdn. irgendwohin setzen; sich setzen","ru":"посадить кого-то или сесть самому","en":"to seat somebody, or (with sich) to sit down","ex":{"t":"Sie setzte das Baby auf ihren Schoß.","ru":"Она посадила малыша к себе на колени.","en":"She sat the baby on her lap."}}
  ], gaps: [
    {"t":"____ dich doch zu uns an den Tisch, dieser Stuhl ist noch frei!","options":["Stell","Leg","Setz"],"answer":2,"ru":"Садись к нам за стол, этот стул ещё свободен!","en":"Come and sit at our table, this chair is still free!"},
    {"t":"Wohin soll ich die Stehlampe ____? In die Ecke?","options":["stellen","legen","setzen"],"answer":0,"ru":"Куда поставить торшер? В угол?","en":"Where shall I put the standard lamp? In the corner?"},
    {"t":"Sie faltete das Hemd und ____ es in den Koffer.","options":["stellte","legte","setzte"],"answer":1,"ru":"Она сложила рубашку и положила её в чемодан.","en":"She folded the shirt and put it in the suitcase."}
  ] },
  { id: "sim-denken", level: "B1", words: [
    {"t":"denken","id":"r2-denken-base","pat":"an + Akk. denken; denken, dass …","ru":"думать о ком-то, помнить о чём-то; иметь мнение","en":"to have somebody or something in mind; to have an opinion","ex":{"t":"Denk bitte an die Milch, wenn du einkaufen gehst!","ru":"Не забудь про молоко, когда пойдёшь в магазин!","en":"Remember the milk when you go shopping!"}},
    {"t":"nachdenken","id":"r2-denken-nachdenken","pat":"über + Akk. nachdenken","ru":"размышлять над вопросом какое-то время, искать решение","en":"to think something over for a while, looking for an answer","ex":{"t":"Über dein Angebot muss ich erst nachdenken.","ru":"Над твоим предложением мне сначала надо подумать.","en":"I need to think about your offer first."}},
    {"t":"glauben","pat":"jdm. (Dat.) glauben; an + Akk. glauben","ru":"считать правдой, верить человеку или в кого-то, во что-то","en":"to take something to be true; to believe a person or believe in something","ex":{"t":"Glaub ihm kein Wort, er lügt!","ru":"Не верь ни одному его слову, он врёт!","en":"Don't believe a word he says, he's lying!"}}
  ], gaps: [
    {"t":"Wir haben lange über die Frage ____ und keine Lösung gefunden.","options":["gedacht","nachgedacht","geglaubt"],"answer":1,"ru":"Мы долго думали над этим вопросом и не нашли решения.","en":"We thought about the question for a long time and found no solution."},
    {"t":"Mit zehn Jahren hat er noch fest an Geister ____.","options":["gedacht","nachgedacht","geglaubt"],"answer":2,"ru":"В десять лет он ещё твёрдо верил в привидения.","en":"At ten he still firmly believed in ghosts."},
    {"t":"Lieb, dass du an meinen Geburtstag ____ hast!","options":["gedacht","nachgedacht","geglaubt"],"answer":0,"ru":"Как мило, что ты вспомнил о моём дне рождения!","en":"How kind of you to remember my birthday!"}
  ] },
  { id: "sim-bedeuten", level: "B1", words: [
    {"t":"bedeuten","id":"r5-deuten-bedeuten","pat":"etw. (Akk.) bedeuten; jdm. viel bedeuten","ru":"иметь значение: о слове, знаке, событии; быть важным для кого-то","en":"to have a meaning (a word, a sign, an event); to be important to somebody","ex":{"t":"Diese Freundschaft bedeutet mir sehr viel.","ru":"Эта дружба очень много для меня значит.","en":"This friendship means a great deal to me."}},
    {"t":"meinen","pat":"etw. (Akk.) meinen; meinen, dass …","ru":"иметь в виду или считать. Так может только человек","en":"to have in mind or to be of the opinion. Only a person can do this","ex":{"t":"Welches Auto meinst du, das rote oder das blaue?","ru":"Какую машину ты имеешь в виду, красную или синюю?","en":"Which car do you mean, the red one or the blue one?"}}
  ], gaps: [
    {"t":"Das rote Licht ____, dass der Akku leer ist.","options":["bedeutet","meint"],"answer":0,"ru":"Красный огонёк означает, что аккумулятор разряжен.","en":"The red light means that the battery is flat."},
    {"t":"Entschuldigung, so habe ich das nicht ____.","options":["bedeutet","gemeint"],"answer":1,"ru":"Извини, я не это имел в виду.","en":"Sorry, I didn't mean it like that."},
    {"t":"Was ____ dein Arzt dazu?","options":["bedeutet","meint"],"answer":1,"ru":"А что об этом думает твой врач?","en":"What does your doctor think about it?"},
    {"t":"Was ____ dieses Schild mit dem roten Kreis?","options":["bedeutet","meint"],"answer":0,"ru":"Что означает этот знак с красным кругом?","en":"What does this sign with the red circle mean?"}
  ] },
  { id: "sim-aussehen", level: "B1", words: [
    {"t":"aussehen","id":"r-sehen-aussehen","pat":"+ Adj. / wie + Nom. aussehen","ru":"иметь внешний вид, выглядеть","en":"to have a certain appearance","ex":{"t":"Du siehst müde aus. Hast du schlecht geschlafen?","ru":"Ты выглядишь усталым. Плохо спал?","en":"You look tired. Did you sleep badly?"}},
    {"t":"scheinen","pat":"zu + Inf. scheinen; die Sonne scheint","ru":"казаться, производить впечатление (обычно с zu + Infinitiv); светить","en":"to seem (usually with zu + infinitive); to shine","ex":{"t":"Er scheint niemanden zu kennen.","ru":"Он, кажется, никого не знает.","en":"He doesn't seem to know anyone."}},
    {"t":"erscheinen","pat":"irgendwo erscheinen","ru":"появиться: прийти или выйти из печати","en":"to appear: to turn up, or to be published","ex":{"t":"Ihr neuer Roman erscheint im Herbst.","ru":"Её новый роман выйдет осенью.","en":"Her new novel comes out in autumn."}}
  ], gaps: [
    {"t":"Der Zeuge ist nicht vor Gericht ____.","options":["ausgesehen","geschienen","erschienen"],"answer":2,"ru":"Свидетель не явился в суд.","en":"The witness did not appear in court."},
    {"t":"Wie soll die Torte ____? Rund oder eckig?","options":["aussehen","scheinen","erscheinen"],"answer":0,"ru":"Как должен выглядеть торт? Круглый или прямоугольный?","en":"What should the cake look like? Round or square?"},
    {"t":"Niemand ____ etwas bemerkt zu haben.","options":["sieht","scheint","erscheint"],"answer":1,"ru":"Кажется, никто ничего не заметил.","en":"Nobody seems to have noticed anything."}
  ] },
  { id: "sim-brauchen", level: "B1", words: [
    {"t":"brauchen","pat":"jdn./etw. (Akk.) brauchen","ru":"нуждаться: без этого не обойтись","en":"to need: you can't do without it","ex":{"t":"Für den Antrag brauche ich deine Unterschrift.","ru":"Для заявления мне нужна твоя подпись.","en":"I need your signature for the application."}},
    {"t":"verbrauchen","id":"b2-x27-verbrauchen","pat":"etw. (Akk.) verbrauchen","ru":"израсходовать: воду, ток, бензин. После этого запаса становится меньше","en":"to use up water, electricity, petrol. Afterwards there is less of it","ex":{"t":"Wir haben alle Vorräte verbraucht, der Kühlschrank ist leer.","ru":"Мы израсходовали все запасы, холодильник пуст.","en":"We have used up all our supplies, the fridge is empty."}},
    {"t":"benutzen","id":"r6-nutzen-benutzen","pat":"etw. (Akk.) benutzen","ru":"пользоваться предметом как инструментом. Он остаётся","en":"to use a thing as a tool. It is still there afterwards","ex":{"t":"Darf ich mal dein Wörterbuch benutzen?","ru":"Можно мне воспользоваться твоим словарём?","en":"May I use your dictionary for a moment?"}}
  ], gaps: [
    {"t":"Der Vorrat an Trinkwasser war nach drei Tagen völlig ____.","options":["gebraucht","verbraucht","benutzt"],"answer":1,"ru":"Через три дня запас питьевой воды был полностью израсходован.","en":"After three days the supply of drinking water was completely used up."},
    {"t":"Im Brandfall darf man den Aufzug nicht ____.","options":["brauchen","verbrauchen","benutzen"],"answer":2,"ru":"При пожаре нельзя пользоваться лифтом.","en":"You must not use the lift if there is a fire."},
    {"t":"Meine Oma ist krank und ____ Hilfe.","options":["braucht","verbraucht","benutzt"],"answer":0,"ru":"Моя бабушка больна, и ей нужна помощь.","en":"My grandma is ill and needs help."}
  ] },
  { id: "sim-treffen", level: "B1", words: [
    {"t":"treffen","pat":"jdn. (Akk.) treffen; sich mit + Dat. treffen","ru":"встретить или встретиться по договорённости. Perfekt с haben","en":"to meet, by chance or by arrangement. Perfect with haben","ex":{"t":"Ich treffe mich heute Abend mit meinen Freunden.","ru":"Сегодня вечером я встречаюсь с друзьями.","en":"I'm meeting my friends this evening."}},
    {"t":"begegnen","id":"b1-g2-begegnen","pat":"jdm. (Dat.) begegnen","ru":"встретить случайно. Дательный падеж, Perfekt с sein","en":"to run into somebody by chance. Dative, perfect with sein","ex":{"t":"Im Park bin ich einem alten Schulfreund begegnet.","ru":"В парке я случайно встретил старого школьного друга.","en":"I ran into an old school friend in the park."}},
    {"t":"kennenlernen","id":"r4-lernen-kennenlernen","pat":"jdn. (Akk.) kennenlernen","ru":"познакомиться, увидеть в первый раз","en":"to get to know somebody, to meet for the first time","ex":{"t":"Meine Eltern haben sich beim Tanzen kennengelernt.","ru":"Мои родители познакомились на танцах.","en":"My parents met each other at a dance."}}
  ], gaps: [
    {"t":"Gestern bin ich zufällig meinem Chef im Schwimmbad ____.","options":["getroffen","begegnet","kennengelernt"],"answer":1,"ru":"Вчера я случайно встретил начальника в бассейне.","en":"Yesterday I happened to run into my boss at the swimming pool."},
    {"t":"Ich habe meinen Mann vor zehn Jahren im Urlaub ____. Seitdem sind wir ein Paar.","options":["begegnet","kennengelernt"],"answer":1,"ru":"Я познакомилась с мужем десять лет назад в отпуске. С тех пор мы вместе.","en":"I met my husband on holiday ten years ago. We have been a couple ever since."},
    {"t":"Wollen wir uns um acht vor dem Kino ____?","options":["treffen","begegnen","kennenlernen"],"answer":0,"ru":"Встретимся в восемь у кинотеатра?","en":"Shall we meet outside the cinema at eight?"}
  ] },
  { id: "sim-besuchen", level: "B1", words: [
    {"t":"besuchen","id":"r3-suchen-besuchen","pat":"jdn./etw. (Akk.) besuchen","ru":"навестить человека; ходить в школу, на курс, на мероприятие","en":"to visit a person; to attend a school, a course, an event","ex":{"t":"Am Sonntag besuchen wir meine Großeltern.","ru":"В воскресенье мы навестим моих бабушку и дедушку.","en":"On Sunday we're visiting my grandparents."}},
    {"t":"besichtigen","id":"b1-g2-besichtigen","pat":"etw. (Akk.) besichtigen","ru":"осмотреть место: замок, завод, квартиру. Не о людях","en":"to look round a place: a castle, a factory, a flat. Never used with people","ex":{"t":"Morgen können wir die Wohnung besichtigen.","ru":"Завтра мы можем посмотреть квартиру.","en":"We can view the flat tomorrow."}}
  ], gaps: [
    {"t":"Sie ____ seit September einen Deutschkurs.","options":["besucht","besichtigt"],"answer":0,"ru":"С сентября она ходит на курсы немецкого.","en":"She has been attending a German course since September."},
    {"t":"Bevor ihr das Haus kauft, solltet ihr es unbedingt bei Tageslicht ____.","options":["besuchen","besichtigen"],"answer":1,"ru":"Прежде чем покупать дом, обязательно осмотрите его при дневном свете.","en":"Before you buy the house, you should definitely look round it in daylight."},
    {"t":"Im Krankenhaus darf man Patienten nur bis 20 Uhr ____.","options":["besuchen","besichtigen"],"answer":0,"ru":"Навещать пациентов в больнице можно только до 20 часов.","en":"Patients in hospital may only be visited until 8 p.m."}
  ] },
  { id: "sim-bitten", level: "B1", words: [
    {"t":"bitten","pat":"jdn. (Akk.) um + Akk. bitten","ru":"просить о чём-то","en":"to ask for something, to request","ex":{"t":"Er hat mich um Hilfe gebeten.","ru":"Он попросил меня о помощи.","en":"He asked me for help."}},
    {"t":"fragen","id":"r6-fragen-fragen","pat":"jdn. (Akk.) nach + Dat. fragen; fragen, ob …","ru":"задать вопрос, чтобы получить информацию","en":"to ask a question in order to get information","ex":{"t":"Eine Touristin hat mich nach dem Weg gefragt.","ru":"Туристка спросила у меня дорогу.","en":"A tourist asked me the way."}},
    {"t":"verlangen","id":"b1-g2-verlangen","pat":"etw. (Akk.) von jdm. verlangen","ru":"требовать: просьбой это уже не назовёшь","en":"to demand: much stronger than a request","ex":{"t":"Der Vermieter verlangt drei Monatsmieten Kaution.","ru":"Арендодатель требует залог в размере трёх месячных плат.","en":"The landlord demands a deposit of three months' rent."}}
  ], gaps: [
    {"t":"Darf ich Sie um einen Gefallen ____?","options":["bitten","fragen","verlangen"],"answer":0,"ru":"Можно попросить вас об одолжении?","en":"May I ask you a favour?"},
    {"t":"Sie hat mich ____, ob ich Vegetarier bin.","options":["gebeten","gefragt","verlangt"],"answer":1,"ru":"Она спросила меня, вегетарианец ли я.","en":"She asked me whether I was a vegetarian."},
    {"t":"Für die Reparatur hat die Werkstatt 600 Euro ____.","options":["gebeten","gefragt","verlangt"],"answer":2,"ru":"За ремонт мастерская запросила 600 евро.","en":"The garage charged 600 euros for the repair."}
  ] },
  { id: "sim-antworten", level: "B1", words: [
    {"t":"antworten","pat":"jdm. (Dat.) auf + Akk. antworten","ru":"ответить кому-то; на что ответили, стоит после auf","en":"to answer somebody; what you answer comes after auf","ex":{"t":"Antworte mir bitte auf meine Frage!","ru":"Ответь мне, пожалуйста, на мой вопрос!","en":"Please answer my question!"}},
    {"t":"beantworten","pat":"etw. (Akk.) beantworten","ru":"дать ответ на вопрос или письмо. Дополнение в аккузативе без предлога","en":"to give an answer to a question or a letter. Direct object, no preposition","ex":{"t":"Der Minister hat alle Fragen beantwortet.","ru":"Министр ответил на все вопросы.","en":"The minister answered all the questions."}}
  ], gaps: [
    {"t":"Warum hast du nicht auf meine Nachricht ____?","options":["geantwortet","beantwortet"],"answer":0,"ru":"Почему ты не ответил на моё сообщение?","en":"Why didn't you answer my message?"},
    {"t":"Ich muss heute noch zwanzig E-Mails ____.","options":["antworten","beantworten"],"answer":1,"ru":"Мне сегодня ещё нужно ответить на двадцать писем.","en":"I still have to answer twenty emails today."},
    {"t":"Er hat mir sofort ____.","options":["geantwortet","beantwortet"],"answer":0,"ru":"Он мне сразу ответил.","en":"He answered me straight away."}
  ] },
  { id: "sim-sagen", level: "B1", words: [
    {"t":"sagen","id":"r2-sagen-base","pat":"jdm. etw. (Akk.) sagen; sagen, dass …","ru":"произнести конкретные слова или сообщить что-то","en":"to say particular words or tell somebody something","ex":{"t":"Sag mir bitte die Wahrheit!","ru":"Скажи мне, пожалуйста, правду!","en":"Tell me the truth, please!"}},
    {"t":"sprechen","id":"r-sprechen-sprechen","pat":"mit + Dat. über + Akk. sprechen; eine Sprache sprechen","ru":"разговаривать, говорить на языке, выступать","en":"to talk, to speak a language, to give a speech","ex":{"t":"Sprechen Sie Englisch?","ru":"Вы говорите по-английски?","en":"Do you speak English?"}},
    {"t":"erzählen","id":"r6-zaehlen-erzaehlen","pat":"jdm. etw. (Akk.) erzählen; von + Dat. erzählen","ru":"рассказывать историю или о том, что пережил","en":"to tell a story or talk about what you have experienced","ex":{"t":"Opa erzählt uns gern Geschichten aus seiner Kindheit.","ru":"Дедушка любит рассказывать нам истории из своего детства.","en":"Grandpa likes telling us stories from his childhood."}}
  ], gaps: [
    {"t":"Vor dem Schlafen möchte Mia immer ein Märchen ____ bekommen.","options":["gesagt","gesprochen","erzählt"],"answer":2,"ru":"Перед сном Мия всегда хочет, чтобы ей рассказали сказку.","en":"Mia always wants to be told a fairy tale before she goes to sleep."},
    {"t":"Kann ich bitte mit Frau Berger ____?","options":["sagen","sprechen","erzählen"],"answer":1,"ru":"Можно поговорить с госпожой Бергер?","en":"Could I speak to Ms Berger, please?"},
    {"t":"Er ging weg, ohne ein einziges Wort zu ____.","options":["sagen","erzählen"],"answer":0,"ru":"Он ушёл, не сказав ни слова.","en":"He left without saying a single word."}
  ] },
  { id: "sim-merken", level: "B1", words: [
    {"t":"bemerken","id":"b1-x27-bemerken","pat":"jdn./etw. (Akk.) bemerken","ru":"заметить что-то глазами или вниманием","en":"to notice something or somebody","ex":{"t":"Der Dieb schlich hinaus, und keiner hat ihn bemerkt.","ru":"Вор прокрался наружу, и никто его не заметил.","en":"The thief crept out and nobody noticed him."}},
    {"t":"sich merken","pat":"sich (Dat.) etw. (Akk.) merken","ru":"запомнить, сохранить в памяти на будущее","en":"to keep something in your memory for later","ex":{"t":"Ich kann mir keine Telefonnummern merken.","ru":"Я не могу запоминать номера телефонов.","en":"I can't remember phone numbers."}},
    {"t":"sich erinnern","id":"b1-g2-erinnern","pat":"sich (Akk.) an + Akk. erinnern","ru":"вспомнить, помнить прошлое","en":"to remember something from the past","ex":{"t":"Erinnerst du dich an unseren ersten Urlaub?","ru":"Ты помнишь наш первый отпуск?","en":"Do you remember our first holiday?"}},
    {"t":"erinnern","pat":"jdn. (Akk.) an + Akk. erinnern","ru":"напомнить кому-то о чём-то","en":"to remind somebody of something","ex":{"t":"Erinnere mich bitte daran, dass ich Oma anrufen muss!","ru":"Напомни мне, пожалуйста, что я должен позвонить бабушке!","en":"Please remind me that I have to ring Grandma!"}}
  ], gaps: [
    {"t":"Mein Passwort ist so einfach, dass ich es mir leicht ____ kann.","options":["bemerken","merken","erinnern"],"answer":1,"ru":"Мой пароль такой простой, что его легко запомнить.","en":"My password is so simple that I can easily remember it."},
    {"t":"Tut mir leid, ich kann mich nicht an Ihren Namen ____.","options":["bemerken","merken","erinnern"],"answer":2,"ru":"Извините, я не могу вспомнить ваше имя.","en":"I'm sorry, I can't remember your name."},
    {"t":"Erst zu Hause hat sie den Fleck auf ihrer Bluse ____.","options":["bemerkt","erinnert"],"answer":0,"ru":"Только дома она заметила пятно на блузке.","en":"She only noticed the stain on her blouse when she got home."}
  ] },
  { id: "sim-lernen", level: "B1", words: [
    {"t":"lernen","id":"r4-lernen-lernen","pat":"etw. (Akk.) lernen; für + Akk. lernen","ru":"учиться чему-то, учить, готовиться к экзамену","en":"to learn something, to study for a test","ex":{"t":"Mit sechs Jahren hat sie schwimmen gelernt.","ru":"В шесть лет она научилась плавать.","en":"She learnt to swim when she was six."}},
    {"t":"studieren","pat":"etw. (Akk.) studieren; an + Dat. studieren","ru":"учиться в вузе","en":"to be a student at a university","ex":{"t":"Mein Bruder studiert Medizin in Heidelberg.","ru":"Мой брат изучает медицину в Гейдельберге.","en":"My brother is studying medicine in Heidelberg."}},
    {"t":"unterrichten","id":"r-richten-unterrichten","pat":"jdn. (Akk.) in + Dat. unterrichten; ein Fach unterrichten","ru":"преподавать, вести уроки","en":"to teach, to give lessons","ex":{"t":"Herr Wolf unterrichtet Mathe an einer Realschule.","ru":"Господин Вольф преподаёт математику в реальной школе.","en":"Mr Wolf teaches maths at a secondary school."}},
    {"t":"beibringen","id":"b2-x27-beibringen","pat":"jdm. (Dat.) etw. (Akk.) beibringen","ru":"научить кого-то чему-то, часто вне школы","en":"to teach somebody a skill, often outside school","ex":{"t":"Mein Vater hat mir das Kochen beigebracht.","ru":"Папа научил меня готовить.","en":"My father taught me to cook."}}
  ], gaps: [
    {"t":"Wer hat dir das Radfahren ____?","options":["gelernt","studiert","unterrichtet","beigebracht"],"answer":3,"ru":"Кто научил тебя кататься на велосипеде?","en":"Who taught you to ride a bike?"},
    {"t":"Die Fünftklässler müssen bis morgen zehn Vokabeln ____.","options":["lernen","studieren","beibringen"],"answer":0,"ru":"Пятиклассникам нужно до завтра выучить десять слов.","en":"The eleven-year-olds have to learn ten words by tomorrow."},
    {"t":"Nach dem Abitur möchte sie an der Universität Wien Jura ____.","options":["studieren","beibringen"],"answer":0,"ru":"После школы она хочет изучать право в Венском университете.","en":"After her final school exams she wants to study law at the University of Vienna."}
  ] },
  { id: "sim-als-wenn", level: "B1", words: [
    {"t":"als","pat":"als + Nebensatz (Vergangenheit)","ru":"когда: одно событие или один период в прошлом","en":"when: one event or one period in the past","ex":{"t":"Als ich klein war, wohnten wir auf dem Land.","ru":"Когда я был маленьким, мы жили в деревне.","en":"When I was little, we lived in the country."}},
    {"t":"wenn","pat":"wenn + Nebensatz","ru":"когда, если: повторяется, в настоящем или в будущем","en":"when, whenever, if: repeated, present or future","ex":{"t":"Wenn du ankommst, ruf mich bitte an.","ru":"Когда приедешь, позвони мне, пожалуйста.","en":"Ring me when you arrive, please."}},
    {"t":"wann","pat":"wann + Frage / indirekte Frage","ru":"когда, в какое время: только в вопросе, прямом или косвенном","en":"at what time: only in a question, direct or indirect","ex":{"t":"Weißt du, wann das Geschäft öffnet?","ru":"Ты знаешь, когда открывается магазин?","en":"Do you know when the shop opens?"}}
  ], gaps: [
    {"t":"____ wir gestern nach Hause kamen, brannte überall Licht.","options":["Als","Wenn","Wann"],"answer":0,"ru":"Когда мы вчера пришли домой, везде горел свет.","en":"When we got home yesterday, the lights were on everywhere."},
    {"t":"Jedes Mal, ____ er seine Tante besuchte, gab es Apfelkuchen.","options":["als","wenn","wann"],"answer":1,"ru":"Каждый раз, когда он навещал тётю, был яблочный пирог.","en":"Every time he visited his aunt, there was apple cake."},
    {"t":"Er hat mir nicht gesagt, ____ er zurückkommt.","options":["als","wann"],"answer":1,"ru":"Он не сказал мне, когда вернётся.","en":"He didn't tell me when he would be back."}
  ] },
  { id: "sim-seit-vor", level: "B1", words: [
    {"t":"seit","pat":"seit + Dat.","ru":"с какого-то момента и до сих пор. Глагол обычно в Präsens","en":"from a point in the past until now. The verb is usually in the present","ex":{"t":"Ich lerne seit zwei Jahren Deutsch.","ru":"Я учу немецкий уже два года.","en":"I have been learning German for two years."}},
    {"t":"vor","pat":"vor + Dat.","ru":"назад: момент в прошлом, который уже закончился","en":"ago: a finished moment in the past","ex":{"t":"Vor zwei Jahren bin ich nach Köln gezogen.","ru":"Два года назад я переехал в Кёльн.","en":"I moved to Cologne two years ago."}},
    {"t":"ab","pat":"ab + Dat.","ru":"начиная с какого-то момента, чаще всего в будущем","en":"starting from a point in time, mostly in the future","ex":{"t":"Ab nächster Woche gilt der neue Fahrplan.","ru":"Со следующей недели действует новое расписание.","en":"The new timetable applies from next week."}}
  ], gaps: [
    {"t":"____ drei Wochen regnet es fast ohne Pause.","options":["Seit","Vor","Ab"],"answer":0,"ru":"Уже три недели почти без перерыва идёт дождь.","en":"It has been raining almost non-stop for three weeks."},
    {"t":"Der Zug ist ____ fünf Minuten abgefahren.","options":["seit","vor","ab"],"answer":1,"ru":"Поезд ушёл пять минут назад.","en":"The train left five minutes ago."},
    {"t":"____ nächstem Montag arbeite ich in einer anderen Abteilung.","options":["Seit","Vor","Ab"],"answer":2,"ru":"Со следующего понедельника я работаю в другом отделе.","en":"From next Monday I'll be working in a different department."}
  ] },
  { id: "sim-trotzdem", level: "B1", words: [
    {"t":"obwohl","id":"b1-everyday-obwohl","pat":"obwohl + Nebensatz (Verb am Ende)","ru":"хотя: вводит придаточное, глагол в конце","en":"although: starts a subordinate clause, verb at the end","ex":{"t":"Obwohl er müde war, half er mir.","ru":"Хотя он устал, он мне помог.","en":"Although he was tired, he helped me."}},
    {"t":"trotzdem","id":"b1-everyday-trotzdem","pat":"trotzdem + Verb + Subjekt","ru":"всё равно, тем не менее: начинает новое главное предложение","en":"nevertheless: belongs to a new main clause","ex":{"t":"Er war müde. Trotzdem half er mir.","ru":"Он устал. Тем не менее он мне помог.","en":"He was tired. He helped me all the same."}},
    {"t":"trotz","pat":"trotz + Gen.","ru":"несмотря на: предлог перед существительным","en":"in spite of: a preposition before a noun","ex":{"t":"Trotz seiner Müdigkeit half er mir.","ru":"Несмотря на усталость, он мне помог.","en":"In spite of being tired, he helped me."}}
  ], gaps: [
    {"t":"____ das Hotel teuer war, gab es kein Frühstück.","options":["Obwohl","Trotz"],"answer":0,"ru":"Хотя отель был дорогой, завтрака не было.","en":"Although the hotel was expensive, there was no breakfast."},
    {"t":"____ des schlechten Wetters war der Markt voll.","options":["Obwohl","Trotzdem","Trotz"],"answer":2,"ru":"Несмотря на плохую погоду, на рынке было полно народу.","en":"In spite of the bad weather, the market was packed."},
    {"t":"Ich habe ihn gewarnt, ____ ist er losgefahren.","options":["obwohl","trotzdem","trotz"],"answer":1,"ru":"Я его предупредил, но он всё равно поехал.","en":"I warned him, but he set off all the same."}
  ] },
  { id: "sim-weil", level: "B1", words: [
    {"t":"weil","pat":"weil + Nebensatz (Verb am Ende)","ru":"потому что: придаточное, глагол в конце","en":"because: subordinate clause, verb at the end","ex":{"t":"Ich bleibe zu Hause, weil ich krank bin.","ru":"Я остаюсь дома, потому что болею.","en":"I'm staying at home because I'm ill."}},
    {"t":"denn","pat":"…, denn + Hauptsatz (Verb an Position 2)","ru":"так как, ведь: порядок слов главного предложения","en":"because, for: followed by normal main-clause word order","ex":{"t":"Ich bleibe zu Hause, denn ich bin krank.","ru":"Я остаюсь дома, так как я болею.","en":"I'm staying at home, because I'm ill."}},
    {"t":"deshalb","id":"b1-everyday-deshalb","pat":"deshalb + Verb + Subjekt","ru":"поэтому: называет следствие, а не причину","en":"therefore: introduces the result, not the reason","ex":{"t":"Ich bin krank, deshalb bleibe ich zu Hause.","ru":"Я болею, поэтому остаюсь дома.","en":"I'm ill, so I'm staying at home."}},
    {"t":"wegen","pat":"wegen + Gen.","ru":"из-за: предлог перед существительным","en":"because of: a preposition before a noun","ex":{"t":"Wegen meiner Erkältung bleibe ich zu Hause.","ru":"Из-за простуды я остаюсь дома.","en":"I'm staying at home because of my cold."}}
  ], gaps: [
    {"t":"Der Flug fiel aus, ____ es zu stark schneite.","options":["weil","denn","deshalb","wegen"],"answer":0,"ru":"Рейс отменили, потому что шёл слишком сильный снег.","en":"The flight was cancelled because it was snowing too heavily."},
    {"t":"Mein Rad ist kaputt, ____ nehme ich heute den Bus.","options":["weil","denn","deshalb","wegen"],"answer":2,"ru":"Мой велосипед сломан, поэтому сегодня я еду на автобусе.","en":"My bike is broken, so I'm taking the bus today."},
    {"t":"Wir müssen leise sein, ____ das Baby schläft schon.","options":["weil","denn","deshalb","wegen"],"answer":1,"ru":"Нам надо вести себя тихо, ведь малыш уже спит.","en":"We have to be quiet, because the baby is already asleep."},
    {"t":"____ eines Unfalls ist die Autobahn gesperrt.","options":["Weil","Denn","Deshalb","Wegen"],"answer":3,"ru":"Из-за аварии автобан перекрыт.","en":"The motorway is closed because of an accident."}
  ] },
  { id: "sim-nachdem", level: "B1", words: [
    {"t":"nachdem","pat":"nachdem + Nebensatz (Plusquamperfekt/Perfekt)","ru":"после того как: союз, глагол в конце","en":"after: conjunction, verb at the end","ex":{"t":"Nachdem wir gegessen hatten, gingen wir spazieren.","ru":"После того как мы поели, мы пошли гулять.","en":"After we had eaten, we went for a walk."}},
    {"t":"nach","pat":"nach + Dat.","ru":"после: предлог перед существительным","en":"after: preposition before a noun","ex":{"t":"Nach dem Essen gingen wir spazieren.","ru":"После еды мы пошли гулять.","en":"After the meal we went for a walk."}},
    {"t":"danach","pat":"danach + Verb + Subjekt","ru":"потом, после этого: наречие в главном предложении","en":"after that: an adverb in a main clause","ex":{"t":"Wir aßen, danach gingen wir spazieren.","ru":"Мы поели, а потом пошли гулять.","en":"We ate, and after that we went for a walk."}}
  ], gaps: [
    {"t":"____ der Prüfung fühlte sie sich leer.","options":["Nachdem","Nach","Danach"],"answer":1,"ru":"После экзамена она чувствовала себя опустошённой.","en":"After the exam she felt empty."},
    {"t":"____ er den Brief gelesen hatte, sagte er lange nichts.","options":["Nachdem","Nach","Danach"],"answer":0,"ru":"Прочитав письмо, он долго молчал.","en":"After he had read the letter, he said nothing for a long time."},
    {"t":"Zuerst räumen wir auf, ____ können wir einen Film sehen.","options":["nachdem","nach","danach"],"answer":2,"ru":"Сначала уберёмся, а потом можем посмотреть фильм.","en":"First we'll tidy up, and after that we can watch a film."}
  ] },
  { id: "sim-erst-nur", level: "B1", words: [
    {"t":"erst","pat":"erst + Zeit / Menge","ru":"ещё только, лишь: раньше или меньше, чем думали (erst acht Uhr); либо позже, чем ждали (erst morgen)","en":"only, not until: earlier or less so far than expected (erst acht Uhr), or later than hoped (erst morgen)","ex":{"t":"Es ist erst acht Uhr, wir haben noch Zeit.","ru":"Ещё только восемь часов, у нас есть время.","en":"It's only eight o'clock, we still have time."}},
    {"t":"nur","pat":"nur + Menge / Person / Sache","ru":"только: ограничивает, больше не будет","en":"only: a limit, there is no more than that","ex":{"t":"Der Kurs kostet nur zwanzig Euro.","ru":"Курс стоит всего двадцать евро.","en":"The course costs only twenty euros."}},
    {"t":"schon","pat":"schon + Zeit / Menge","ru":"уже: позже или больше, чем думали (schon elf Uhr); либо раньше, чем ждали (schon fertig)","en":"already: later or more than you thought (schon elf Uhr), or sooner than expected (schon fertig)","ex":{"t":"Ist es schon elf? Dann muss ich los!","ru":"Уже одиннадцать? Тогда мне пора!","en":"Is it eleven already? Then I must go!"}}
  ], gaps: [
    {"t":"Meine Tochter läuft Marathon, dabei ist sie ____ siebzehn.","options":["erst","schon"],"answer":0,"ru":"Моя дочь бегает марафоны, а ей ведь всего семнадцать.","en":"My daughter runs marathons, and yet she's only seventeen."},
    {"t":"Leider hat das Hotel ____ zwölf Zimmer, und alle sind belegt.","options":["erst","nur"],"answer":1,"ru":"К сожалению, в отеле всего двенадцать номеров, и все заняты.","en":"Unfortunately the hotel only has twelve rooms, and they are all taken."},
    {"t":"Beeil dich, der Film hat ____ angefangen!","options":["erst","nur","schon"],"answer":2,"ru":"Поторопись, фильм уже начался!","en":"Hurry up, the film has already started!"}
  ] },
  { id: "sim-verhindern", level: "B2", words: [
    {"t":"verhindern","id":"w5-verhindern","pat":"etw. (Akk.) verhindern","ru":"предотвратить: сделать так, чтобы что-то не произошло","en":"to prevent: to make sure something doesn't happen","ex":{"t":"Die Polizei konnte einen Anschlag verhindern.","ru":"Полиции удалось предотвратить теракт.","en":"The police were able to prevent an attack."}},
    {"t":"vermeiden","id":"b1-society-vermeiden","pat":"etw. (Akk.) vermeiden","ru":"избегать: сам не делаешь этого или обходишь стороной","en":"to avoid: not to do something yourself or to keep away from it","ex":{"t":"Mein Arzt sagt, ich soll Stress vermeiden.","ru":"Врач говорит, что мне нужно избегать стресса.","en":"My doctor says I should avoid stress."}},
    {"t":"verbieten","id":"r4-bieten-verbieten","pat":"jdm. (Dat.) etw. (Akk.) verbieten","ru":"запретить: сказать, что этого делать нельзя","en":"to forbid: to say that something isn't allowed","ex":{"t":"Meine Eltern haben mir das Rauchen verboten.","ru":"Родители запретили мне курить.","en":"My parents forbade me to smoke."}}
  ], gaps: [
    {"t":"Der Hausmeister hat den Kindern ____, im Hof Fußball zu spielen.","options":["verhindert","vermieden","verboten"],"answer":2,"ru":"Управляющий запретил детям играть в футбол во дворе.","en":"The caretaker has forbidden the children to play football in the yard."},
    {"t":"Nach der Operation sollten Sie fettes Essen ____.","options":["verhindern","vermeiden","verbieten"],"answer":1,"ru":"После операции вам следует избегать жирной пищи.","en":"You should avoid fatty food after the operation."},
    {"t":"Ein mutiger Passant hat den Überfall ____.","options":["verhindert","vermieden","verboten"],"answer":0,"ru":"Смелый прохожий предотвратил нападение.","en":"A brave passer-by prevented the robbery."}
  ] },
  { id: "sim-fehlen", level: "B1", words: [
    {"t":"fehlen","pat":"jdm. (Dat.) fehlen","ru":"отсутствовать; тот, по кому скучают, это подлежащее","en":"to be missing; the missed person is the subject","ex":{"t":"Du fehlst mir sehr.","ru":"Мне тебя очень не хватает.","en":"I miss you very much."}},
    {"t":"vermissen","id":"b1-m2-vermissen","pat":"jdn./etw. (Akk.) vermissen","ru":"скучать по кому-то; не находить вещь","en":"to miss somebody; to be unable to find something","ex":{"t":"Ich vermisse meine Familie.","ru":"Я скучаю по семье.","en":"I miss my family."}},
    {"t":"verpassen","id":"b1-travel-verpassen","pat":"etw. (Akk.) verpassen","ru":"опоздать, упустить: поезд, шанс, фильм","en":"to be too late for something: a train, a chance, a film","ex":{"t":"Lauf, sonst verpassen wir den letzten Bus!","ru":"Беги, а то мы опоздаем на последний автобус!","en":"Run, or we'll miss the last bus!"}}
  ], gaps: [
    {"t":"Wegen des Staus haben wir unseren Flug ____.","options":["gefehlt","vermisst","verpasst"],"answer":2,"ru":"Из-за пробки мы опоздали на самолёт.","en":"We missed our flight because of the traffic jam."},
    {"t":"In dieser Suppe ____ Salz.","options":["fehlt","vermisst","verpasst"],"answer":0,"ru":"В этом супе не хватает соли.","en":"There isn't enough salt in this soup."},
    {"t":"Seit dem Umzug nach Oslo ____ sie ihre alten Freunde.","options":["fehlt","vermisst","verpasst"],"answer":1,"ru":"После переезда в Осло она скучает по старым друзьям.","en":"Since moving to Oslo she has missed her old friends."}
  ] },
  { id: "sim-sparen", level: "B1", words: [
    {"t":"sparen","id":"b1-food-sparen","pat":"etw. (Akk.) sparen; auf + Akk. sparen","ru":"экономить или копить: деньги, время, энергию","en":"to use less or put aside: money, time, energy","ex":{"t":"Wir sparen auf ein neues Auto.","ru":"Мы копим на новую машину.","en":"We're saving up for a new car."}},
    {"t":"speichern","pat":"etw. (Akk.) speichern","ru":"сохранить данные; накапливать тепло, энергию","en":"to save data; to store heat or energy","ex":{"t":"Hast du die Datei gespeichert?","ru":"Ты сохранил файл?","en":"Have you saved the file?"}},
    {"t":"retten","id":"b1-health-retten","pat":"jdn./etw. (Akk.) retten","ru":"спасти от опасности","en":"to save from danger","ex":{"t":"Die Feuerwehr rettete zwei Kinder aus dem Haus.","ru":"Пожарные спасли из дома двоих детей.","en":"The fire brigade saved two children from the house."}}
  ], gaps: [
    {"t":"Mit dem Fahrrad ____ ich jeden Morgen zehn Minuten.","options":["spare","speichere","rette"],"answer":0,"ru":"На велосипеде я каждое утро экономлю десять минут.","en":"I save ten minutes every morning by going by bike."},
    {"t":"Der Notarzt konnte dem Mann das Leben ____.","options":["sparen","speichern","retten"],"answer":2,"ru":"Врач скорой помощи смог спасти мужчине жизнь.","en":"The emergency doctor was able to save the man's life."},
    {"t":"Bitte ____ Sie das Dokument, bevor Sie den Computer ausschalten.","options":["sparen","speichern","retten"],"answer":1,"ru":"Сохраните, пожалуйста, документ, прежде чем выключить компьютер.","en":"Please save the document before you turn off the computer."}
  ] },
  { id: "sim-empfehlen", level: "B1", words: [
    {"t":"empfehlen","pat":"jdm. etw. (Akk.) empfehlen","ru":"рекомендовать то, что сам считаешь хорошим","en":"to say that something is good and right for somebody","ex":{"t":"Welchen Wein können Sie uns empfehlen?","ru":"Какое вино вы можете нам порекомендовать?","en":"Which wine can you recommend to us?"}},
    {"t":"vorschlagen","id":"r-schlagen-vorschlagen","pat":"jdm. etw. (Akk.) vorschlagen","ru":"предложить идею или план","en":"to put forward an idea or a plan","ex":{"t":"Ich schlage vor, dass wir uns um sieben treffen.","ru":"Я предлагаю встретиться в семь.","en":"I suggest that we meet at seven."}},
    {"t":"raten","id":"r4-raten-raten","pat":"jdm. (Dat.) zu + Dat. raten","ru":"посоветовать: совет даётся с zu","en":"to advise; the advice comes with zu","ex":{"t":"Der Arzt hat mir zu mehr Bewegung geraten.","ru":"Врач посоветовал мне больше двигаться.","en":"The doctor advised me to take more exercise."}}
  ], gaps: [
    {"t":"Mein Anwalt hat mir zu einem Vergleich ____.","options":["empfohlen","vorgeschlagen","geraten"],"answer":2,"ru":"Мой адвокат посоветовал мне пойти на мировое соглашение.","en":"My lawyer advised me to settle."},
    {"t":"Zum Essen ____ ich Ihnen einen trockenen Weißwein.","options":["empfehle","rate"],"answer":0,"ru":"К этому блюду я рекомендую вам сухое белое вино.","en":"I recommend a dry white wine with your meal."},
    {"t":"Der Chef hat drei Termine ____, wir müssen nur noch einen auswählen.","options":["vorgeschlagen","geraten"],"answer":0,"ru":"Начальник предложил три даты, нам осталось только выбрать одну.","en":"The boss has suggested three dates, we only have to choose one."}
  ] },
  { id: "sim-oeffnen", level: "B1", words: [
    {"t":"öffnen","pat":"etw. (Akk.) öffnen","ru":"открыть дверь, окно, файл, конверт","en":"to open a door, a window, a file, an envelope","ex":{"t":"Kannst du bitte das Fenster öffnen?","ru":"Можешь, пожалуйста, открыть окно?","en":"Can you open the window, please?"}},
    {"t":"eröffnen","pat":"etw. (Akk.) eröffnen","ru":"открыть впервые или официально: магазин, счёт, выставку","en":"to open for the first time or officially: a shop, an account, an exhibition","ex":{"t":"Der Bürgermeister hat die Ausstellung eröffnet.","ru":"Мэр открыл выставку.","en":"The mayor opened the exhibition."}}
  ], gaps: [
    {"t":"Ich möchte bei Ihrer Bank ein Konto ____.","options":["öffnen","eröffnen"],"answer":1,"ru":"Я хочу открыть счёт в вашем банке.","en":"I would like to open an account with your bank."},
    {"t":"Der Verdächtige weigerte sich, seinen Koffer zu ____.","options":["öffnen","eröffnen"],"answer":0,"ru":"Подозреваемый отказался открыть свой чемодан.","en":"The suspect refused to open his suitcase."},
    {"t":"Mit einer kurzen Rede ____ die Präsidentin den Kongress.","options":["öffnete","eröffnete"],"answer":1,"ru":"Президент открыла конгресс короткой речью.","en":"The president opened the congress with a short speech."}
  ] },
  { id: "sim-steigen", level: "B2", words: [
    {"t":"steigen","id":"r4-steigen-steigen","pat":"(um + Akk.) steigen, Perfekt mit sein","ru":"расти самому: цена, температура, число. Без дополнения","en":"to rise by itself: a price, a temperature, a number. No object","ex":{"t":"Die Mieten steigen von Jahr zu Jahr.","ru":"Аренда растёт из года в год.","en":"Rents rise from year to year."}},
    {"t":"steigern","id":"r4-steigen-steigern","pat":"etw. (Akk.) steigern","ru":"повысить: продажи, качество, результат. Нужно дополнение","en":"to raise or improve: sales, quality, a performance. Needs an object","ex":{"t":"Die Firma will ihren Umsatz steigern.","ru":"Фирма хочет увеличить оборот.","en":"The company wants to increase its turnover."}},
    {"t":"senken","id":"b2-umwelt-senken","pat":"etw. (Akk.) senken","ru":"снизить: цены, налоги, температуру. Нужно дополнение","en":"to lower: prices, taxes, a fever. Needs an object","ex":{"t":"Die Regierung hat die Steuern gesenkt.","ru":"Правительство снизило налоги.","en":"The government has lowered taxes."}},
    {"t":"sinken","pat":"(um + Akk.) sinken, Perfekt mit sein","ru":"падать, снижаться самому. Без дополнения","en":"to fall by itself. No object","ex":{"t":"Nachts sinkt die Temperatur unter null.","ru":"Ночью температура опускается ниже нуля.","en":"At night the temperature falls below zero."}}
  ], gaps: [
    {"t":"Dieses Medikament soll das Fieber ____.","options":["steigen","senken","sinken"],"answer":1,"ru":"Это лекарство должно сбить температуру.","en":"This medicine is meant to bring the fever down."},
    {"t":"Durch Training konnte sie ihre Leistung deutlich ____.","options":["steigen","steigern","sinken"],"answer":1,"ru":"Благодаря тренировкам она смогла заметно улучшить результат.","en":"She was able to improve her performance considerably through training."},
    {"t":"Weil weniger Kinder geboren werden, ____ die Zahl der Einwohner.","options":["steigt","steigert","senkt","sinkt"],"answer":3,"ru":"Детей рождается меньше, поэтому число жителей сокращается.","en":"Because fewer children are being born, the number of inhabitants is falling."},
    {"t":"Nach dem Regen ist der Fluss um zwei Meter ____.","options":["gestiegen","gesteigert","gesenkt"],"answer":0,"ru":"После дождя уровень реки поднялся на два метра.","en":"After the rain the river rose by two metres."}
  ] },
  { id: "sim-entdecken", level: "B1", words: [
    {"t":"entdecken","id":"b1-g2-entdecken","pat":"etw. (Akk.) entdecken","ru":"найти то, что уже существовало","en":"to find something that already existed","ex":{"t":"Kolumbus entdeckte 1492 Amerika.","ru":"Колумб открыл Америку в 1492 году.","en":"Columbus discovered America in 1492."}},
    {"t":"erfinden","id":"r-finden-erfinden","pat":"etw. (Akk.) erfinden","ru":"придумать то, чего раньше не было","en":"to create something that didn't exist before","ex":{"t":"Wer hat das Telefon erfunden?","ru":"Кто изобрёл телефон?","en":"Who invented the telephone?"}},
    {"t":"entwickeln","id":"b1-g2-entwickeln","pat":"etw. (Akk.) entwickeln","ru":"разработать шаг за шагом: продукт, метод, план","en":"to work out step by step: a product, a method, a plan","ex":{"t":"Das Team entwickelt seit drei Jahren einen Impfstoff.","ru":"Команда уже три года разрабатывает вакцину.","en":"The team has been developing a vaccine for three years."}}
  ], gaps: [
    {"t":"Astronomen haben einen neuen Planeten ____.","options":["entdeckt","erfunden","entwickelt"],"answer":0,"ru":"Астрономы открыли новую планету.","en":"Astronomers have discovered a new planet."},
    {"t":"Die Geschichte stimmt nicht, er hat sie einfach ____!","options":["entdeckt","erfunden"],"answer":1,"ru":"Эта история неправда, он её просто выдумал!","en":"The story isn't true, he simply made it up!"},
    {"t":"Die Ingenieure ____ das Modell Schritt für Schritt weiter.","options":["entdecken","entwickeln"],"answer":1,"ru":"Инженеры шаг за шагом дорабатывают модель.","en":"The engineers keep developing the model step by step."}
  ] },
  { id: "sim-erreichen", level: "B1", words: [
    {"t":"erreichen","pat":"etw. (Akk.) / jdn. erreichen","ru":"дойти до цели или места; дозвониться","en":"to get to a goal or a place; to get hold of somebody","ex":{"t":"Unter dieser Nummer erreichen Sie mich immer.","ru":"По этому номеру вы всегда можете со мной связаться.","en":"You can always reach me on this number."}},
    {"t":"schaffen","id":"r6-schaffen-schaffen","pat":"etw. (Akk.) schaffen; es schaffen, … zu …","ru":"справиться, успеть; часто с трудом","en":"to manage to do something, often with effort","ex":{"t":"Ich schaffe die Arbeit heute nicht mehr allein.","ru":"Сегодня я уже не справлюсь с работой один.","en":"I can't get the work done on my own today."}},
    {"t":"erfüllen","pat":"etw. (Akk.) erfüllen; jdm. einen Wunsch erfüllen","ru":"исполнить желание, выполнить условие, задачу","en":"to grant a wish, to meet a condition, to fulfil a duty","ex":{"t":"Sie erfüllen leider nicht alle Voraussetzungen.","ru":"К сожалению, вы отвечаете не всем требованиям.","en":"Unfortunately you don't meet all the requirements."}}
  ], gaps: [
    {"t":"Mit dieser Reise hat er sich einen Kindheitstraum ____.","options":["erreicht","geschafft","erfüllt"],"answer":2,"ru":"Этой поездкой он осуществил свою детскую мечту.","en":"With this trip he made a childhood dream come true."},
    {"t":"Hast du es ____, alle Fragen in einer Stunde zu beantworten?","options":["erreicht","geschafft","erfüllt"],"answer":1,"ru":"Ты успел ответить на все вопросы за час?","en":"Did you manage to answer all the questions in an hour?"},
    {"t":"Dieser Zug ____ Hannover planmäßig um 9.15 Uhr.","options":["erreicht","schafft","erfüllt"],"answer":0,"ru":"Этот поезд по расписанию прибывает в Ганновер в 9:15.","en":"This train is scheduled to arrive in Hanover at 9.15."}
  ] },
  { id: "sim-entscheiden", level: "B1", words: [
    {"t":"entscheiden","id":"r5-scheiden-entscheiden","pat":"(über) etw. (Akk.) entscheiden","ru":"решить вопрос, вынести решение","en":"to settle a question, to give a ruling","ex":{"t":"Das Gericht entscheidet nächste Woche über den Fall.","ru":"Суд вынесет решение по делу на следующей неделе.","en":"The court will decide the case next week."}},
    {"t":"sich entscheiden","id":"r5-scheiden-entscheiden","pat":"sich für / gegen + Akk. entscheiden","ru":"выбрать один из вариантов","en":"to choose one of several options","ex":{"t":"Ich habe mich für das blaue Kleid entschieden.","ru":"Я выбрала синее платье.","en":"I decided on the blue dress."}},
    {"t":"beschließen","id":"r-schliessen-beschliessen","pat":"etw. (Akk.) beschließen; beschließen, … zu …","ru":"принять решение что-то сделать; официально постановить","en":"to resolve to do something; to pass officially","ex":{"t":"Das Parlament hat ein neues Gesetz beschlossen.","ru":"Парламент принял новый закон.","en":"Parliament has passed a new law."}}
  ], gaps: [
    {"t":"Wir können uns einfach nicht für einen Namen ____.","options":["entscheiden","beschließen"],"answer":0,"ru":"Мы никак не можем выбрать имя.","en":"We simply can't decide on a name."},
    {"t":"Der Stadtrat hat höhere Parkgebühren ____.","options":["entschieden","beschlossen"],"answer":1,"ru":"Городской совет утвердил более высокую плату за парковку.","en":"The town council has approved higher parking charges."},
    {"t":"Bei Gleichstand ____ das Los, wer gewinnt.","options":["entscheidet","beschließt"],"answer":0,"ru":"При равном счёте победителя определяет жребий.","en":"If there is a tie, the winner is decided by drawing lots."}
  ] },
  { id: "sim-stattfinden", level: "B1", words: [
    {"t":"stattfinden","pat":"irgendwann / irgendwo stattfinden","ru":"состояться: о запланированном событии","en":"to take place: a planned event","ex":{"t":"Das Konzert findet im Stadtpark statt.","ru":"Концерт состоится в городском парке.","en":"The concert takes place in the town park."}},
    {"t":"passieren","pat":"jdm. (Dat.) passieren, Perfekt mit sein","ru":"случиться, чаще неожиданно или неприятно","en":"to happen, mostly unexpectedly or unpleasantly","ex":{"t":"Was ist denn mit deinem Arm passiert?","ru":"Что случилось с твоей рукой?","en":"What happened to your arm?"}},
    {"t":"vorkommen","id":"r-kommen-vorkommen","pat":"(in + Dat.) vorkommen; jdm. … vorkommen","ru":"встречаться, бывать; казаться кому-то","en":"to occur, to be found; to seem to somebody","ex":{"t":"Dieser Fehler kommt oft in Prüfungen vor.","ru":"Эта ошибка часто встречается на экзаменах.","en":"This mistake often occurs in exams."}}
  ], gaps: [
    {"t":"Die Prüfung wird in Raum 12 ____.","options":["stattfinden","passieren","vorkommen"],"answer":0,"ru":"Экзамен состоится в кабинете 12.","en":"The exam will take place in room 12."},
    {"t":"Ist bei dem Unfall jemandem etwas ____?","options":["stattgefunden","passiert","vorgekommen"],"answer":1,"ru":"Кто-нибудь пострадал в аварии?","en":"Was anybody hurt in the accident?"},
    {"t":"Wölfe können inzwischen auch in dieser Gegend ____.","options":["stattfinden","passieren","vorkommen"],"answer":2,"ru":"Теперь волки могут встречаться и в этой местности.","en":"Wolves can now be found in this area too."}
  ] },
  { id: "sim-behandeln", level: "B2", words: [
    {"t":"behandeln","id":"b1-health-behandeln","pat":"jdn./etw. (Akk.) behandeln","ru":"обращаться с кем-то; лечить; разбирать тему","en":"to treat a person or an illness; to deal with a topic","ex":{"t":"Welcher Arzt hat Sie bisher behandelt?","ru":"Какой врач вас лечил до сих пор?","en":"Which doctor has treated you so far?"}},
    {"t":"handeln","id":"r-hand-handeln","pat":"handeln; von + Dat. handeln; mit + Dat. handeln","ru":"действовать; быть о чём-то (о книге); торговать","en":"to act; to be about something (a book); to trade","ex":{"t":"Das Buch handelt von einer Reise durch Island.","ru":"Книга рассказывает о путешествии по Исландии.","en":"The book is about a journey through Iceland."}},
    {"t":"verhandeln","id":"r-hand-verhandeln","pat":"mit + Dat. über + Akk. verhandeln","ru":"вести переговоры, чтобы прийти к соглашению","en":"to negotiate in order to reach an agreement","ex":{"t":"Die Gewerkschaft verhandelt mit den Arbeitgebern über höhere Löhne.","ru":"Профсоюз ведёт с работодателями переговоры о повышении зарплат.","en":"The union is negotiating higher wages with the employers."}}
  ], gaps: [
    {"t":"Die Regierung redet seit Monaten nur, jetzt muss sie endlich ____!","options":["behandeln","handeln"],"answer":1,"ru":"Правительство уже несколько месяцев только говорит, теперь оно должно наконец действовать!","en":"The government has done nothing but talk for months; now it must finally act!"},
    {"t":"Er wurde von seinen Kollegen immer unfair ____.","options":["behandelt","gehandelt","verhandelt"],"answer":0,"ru":"Коллеги всегда обращались с ним несправедливо.","en":"He was always treated unfairly by his colleagues."},
    {"t":"Über den Preis können wir gern noch ____.","options":["behandeln","verhandeln"],"answer":1,"ru":"О цене мы ещё можем договориться.","en":"We can still negotiate the price."}
  ] },
  { id: "sim-verwechseln", level: "B2", words: [
    {"t":"verwechseln","id":"b1-x27-verwechseln","pat":"jdn./etw. (Akk.) mit + Dat. verwechseln","ru":"перепутать, принять одно за другое","en":"to mix up, to take one for the other","ex":{"t":"Am Telefon verwechselt man mich oft mit meiner Mutter.","ru":"По телефону меня часто путают с мамой.","en":"On the phone people often take me for my mother."}},
    {"t":"tauschen","pat":"etw. (Akk.) (gegen + Akk.) tauschen","ru":"обменяться: отдать одно и получить другое","en":"to swap: to give one thing and get another","ex":{"t":"Wollen wir die Plätze tauschen? Dann kannst du am Fenster sitzen.","ru":"Поменяемся местами? Тогда ты сможешь сидеть у окна.","en":"Shall we swap seats? Then you can sit by the window."}},
    {"t":"unterscheiden","id":"c1-w2-entkraeften-w2","pat":"jdn./etw. (Akk.) (von + Dat.) unterscheiden","ru":"видеть разницу, различать","en":"to see the difference","ex":{"t":"Ich kann die Zwillinge kaum unterscheiden.","ru":"Я едва различаю этих близнецов.","en":"I can hardly tell the twins apart."}}
  ], gaps: [
    {"t":"Entschuldigung, ich habe Sie mit einem Kollegen ____.","options":["verwechselt","getauscht","unterschieden"],"answer":0,"ru":"Извините, я принял вас за коллегу.","en":"Sorry, I mistook you for a colleague."},
    {"t":"Kleine Kinder können Realität und Fantasie oft nicht klar ____.","options":["tauschen","unterscheiden"],"answer":1,"ru":"Маленькие дети часто не могут чётко отличить реальность от фантазии.","en":"Small children often can't clearly tell reality from imagination."},
    {"t":"Ich habe mit Jan die Schicht ____, deshalb habe ich am Freitag frei.","options":["verwechselt","getauscht","unterschieden"],"answer":1,"ru":"Я поменялся с Яном сменами, поэтому в пятницу у меня выходной.","en":"I swapped shifts with Jan, so I have Friday off."}
  ] },
  { id: "sim-leihen", level: "B1", words: [
    {"t":"leihen","pat":"jdm. etw. (Akk.) leihen; sich (Dat.) etw. leihen","ru":"дать на время или взять на время, обычно бесплатно","en":"to lend or to borrow, usually free of charge","ex":{"t":"Kannst du mir bis morgen zwanzig Euro leihen?","ru":"Можешь одолжить мне двадцать евро до завтра?","en":"Can you lend me twenty euros until tomorrow?"}},
    {"t":"mieten","id":"b1-home-mieten","pat":"etw. (Akk.) mieten","ru":"взять внаём за деньги","en":"to pay to use something: a flat, a car","ex":{"t":"Wir suchen ein Haus, das wir für den Sommer mieten können.","ru":"Мы ищем дом, который можно снять на лето.","en":"We're looking for a house that we can rent for the summer."}},
    {"t":"vermieten","id":"b2-x27-vermieten","pat":"etw. (Akk.) an + Akk. vermieten","ru":"сдать внаём и получать деньги","en":"to let something out and get money for it","ex":{"t":"Die Eigentümerin vermietet das Zimmer nur an Studenten.","ru":"Хозяйка сдаёт комнату только студентам.","en":"The owner lets the room only to students."}}
  ], gaps: [
    {"t":"Die Familie ____ im Sommer zwei Zimmer an Touristen, um etwas dazuzuverdienen.","options":["leiht","mietet","vermietet"],"answer":2,"ru":"Летом семья сдаёт туристам две комнаты, чтобы немного подзаработать.","en":"In summer the family lets two rooms to tourists to earn a bit extra."},
    {"t":"Darf ich mir kurz deinen Kugelschreiber ____?","options":["leihen","mieten","vermieten"],"answer":0,"ru":"Можно на минутку одолжить у тебя ручку?","en":"May I borrow your pen for a moment?"},
    {"t":"Als Student habe ich ein winziges Zimmer für 300 Euro im Monat ____.","options":["geliehen","gemietet"],"answer":1,"ru":"Студентом я снимал крошечную комнату за 300 евро в месяц.","en":"As a student I rented a tiny room for 300 euros a month."}
  ] },
  { id: "sim-aufhoeren", level: "B1", words: [
    {"t":"aufhören","id":"r2-hoeren-aufhoeren","pat":"mit + Dat. aufhören; aufhören, … zu …","ru":"перестать что-то делать","en":"to stop doing something","ex":{"t":"Hör endlich auf zu weinen!","ru":"Да перестань же плакать!","en":"Do stop crying!"}},
    {"t":"beenden","pat":"etw. (Akk.) beenden","ru":"завершить что-то. Нужно дополнение","en":"to bring something to an end. Needs an object","ex":{"t":"Der Trainer beendete seine Karriere mit fünfzig.","ru":"Тренер завершил карьеру в пятьдесят лет.","en":"The coach ended his career at fifty."}},
    {"t":"enden","pat":"irgendwann / irgendwo / mit + Dat. enden","ru":"закончиться самому. Без дополнения","en":"to come to an end by itself. No object","ex":{"t":"Der Film endet mit einer Hochzeit.","ru":"Фильм заканчивается свадьбой.","en":"The film ends with a wedding."}}
  ], gaps: [
    {"t":"Er will im neuen Jahr mit dem Rauchen ____.","options":["aufhören","beenden","enden"],"answer":0,"ru":"В новом году он хочет бросить курить.","en":"He wants to give up smoking in the new year."},
    {"t":"Die Präsidenten wollen den Krieg ____.","options":["aufhören","beenden","enden"],"answer":1,"ru":"Президенты хотят закончить войну.","en":"The presidents want to end the war."},
    {"t":"Das Spiel ____ mit einem Unentschieden.","options":["beendete","endete"],"answer":1,"ru":"Матч закончился вничью.","en":"The match ended in a draw."}
  ] },
  { id: "sim-bewerben", level: "B1", words: [
    {"t":"sich bewerben","id":"b1-work-bewerben","pat":"sich um + Akk. / bei + Dat. bewerben","ru":"подать заявку на работу или место: могут и не взять","en":"to apply for a job or a place: you may be turned down","ex":{"t":"Ich habe mich bei drei Firmen beworben.","ru":"Я подал заявки в три фирмы.","en":"I've applied to three companies."}},
    {"t":"beantragen","id":"r-tragen-beantragen","pat":"etw. (Akk.) beantragen","ru":"подать заявление в ведомство: паспорт, визу, пособие","en":"to apply to an authority for a passport, a visa, a benefit","ex":{"t":"Wo kann man einen neuen Pass beantragen?","ru":"Где можно подать заявление на новый паспорт?","en":"Where can you apply for a new passport?"}},
    {"t":"sich anmelden","id":"it-sec-anmelden","pat":"sich zu + Dat. / für + Akk. anmelden","ru":"записаться, зарегистрироваться на курс или экзамен","en":"to sign up for a course or an exam","ex":{"t":"Bis Freitag kann man sich noch zur Prüfung anmelden.","ru":"До пятницы ещё можно записаться на экзамен.","en":"You can still sign up for the exam until Friday."}}
  ], gaps: [
    {"t":"Nach der Geburt haben sie sofort Kindergeld ____.","options":["beworben","beantragt","angemeldet"],"answer":1,"ru":"После рождения ребёнка они сразу подали заявление на детское пособие.","en":"They applied for child benefit straight after the birth."},
    {"t":"Sie hat sich um eine Stelle als Ärztin ____.","options":["beworben","beantragt","angemeldet"],"answer":0,"ru":"Она подала заявку на должность врача.","en":"She has applied for a job as a doctor."},
    {"t":"Meine Tochter möchte ich gern für den Schwimmkurs ____.","options":["bewerben","beantragen","anmelden"],"answer":2,"ru":"Я хотел бы записать дочь на курсы плавания.","en":"I'd like to sign my daughter up for the swimming course."}
  ] },
  { id: "sim-sorgen", level: "B2", words: [
    {"t":"sorgen","id":"r6-sorgen-sorgen","pat":"für + Akk. sorgen","ru":"заботиться о ком-то; обеспечить что-то","en":"to look after somebody; to make sure of something","ex":{"t":"Die Band sorgte für gute Stimmung.","ru":"Группа создала хорошее настроение.","en":"The band made sure there was a good atmosphere."}},
    {"t":"sich sorgen","id":"r6-sorgen-sorgen","pat":"sich um + Akk. sorgen","ru":"волноваться, беспокоиться","en":"to be worried","ex":{"t":"Meine Mutter sorgt sich ständig um mich.","ru":"Мама постоянно за меня волнуется.","en":"My mother is always worrying about me."}},
    {"t":"versorgen","id":"r6-sorgen-versorgen","pat":"jdn. mit + Dat. versorgen","ru":"снабжать; ухаживать за больным, обрабатывать рану","en":"to supply; to see to a patient or a wound","ex":{"t":"Das Kraftwerk versorgt die Stadt mit Strom.","ru":"Электростанция снабжает город электричеством.","en":"The power station supplies the town with electricity."}}
  ], gaps: [
    {"t":"Ein Lkw ____ die Dörfer mit Trinkwasser.","options":["sorgt","versorgt"],"answer":1,"ru":"Грузовик снабжает деревни питьевой водой.","en":"A lorry supplies the villages with drinking water."},
    {"t":"Neue Lampen ____ für mehr Sicherheit im Park.","options":["sorgen","versorgen"],"answer":0,"ru":"Новые фонари делают парк безопаснее.","en":"New lamps make the park safer."},
    {"t":"Du brauchst dich nicht um mich zu ____, mir geht es gut.","options":["sorgen","versorgen"],"answer":0,"ru":"Тебе не нужно за меня волноваться, у меня всё хорошо.","en":"You needn't worry about me, I'm fine."}
  ] },
  { id: "sim-verbringen", level: "B1", words: [
    {"t":"verbringen","id":"r4-bringen-verbringen","pat":"Zeit (Akk.) irgendwo verbringen","ru":"провести время: человек решает как","en":"to spend time: a person decides how","ex":{"t":"Wir haben die Ferien am Meer verbracht.","ru":"Мы провели каникулы на море.","en":"We spent the holidays by the sea."}},
    {"t":"dauern","pat":"+ Akk. (eine Stunde, lange) dauern","ru":"длиться: сколько времени занимает","en":"to last: how much time something takes","ex":{"t":"Die Sitzung dauert höchstens eine Stunde.","ru":"Совещание длится не больше часа.","en":"The meeting lasts an hour at most."}},
    {"t":"vergehen","id":"r-gehen-vergehen","pat":"(schnell/langsam) vergehen, Perfekt mit sein","ru":"проходить: о времени, боли","en":"to pass: time, pain","ex":{"t":"Im Urlaub vergeht die Zeit wie im Flug.","ru":"В отпуске время летит незаметно.","en":"Time flies when you're on holiday."}}
  ], gaps: [
    {"t":"Wie lange hat die Operation ____?","options":["verbracht","gedauert","vergangen"],"answer":1,"ru":"Сколько длилась операция?","en":"How long did the operation take?"},
    {"t":"Seit unserem letzten Treffen sind drei Jahre ____.","options":["verbracht","gedauert","vergangen"],"answer":2,"ru":"С нашей последней встречи прошло три года.","en":"Three years have passed since we last met."},
    {"t":"Meine Kinder ____ zu viel Zeit am Handy.","options":["verbringen","dauern","vergehen"],"answer":0,"ru":"Мои дети проводят слишком много времени в телефоне.","en":"My children spend too much time on their phones."}
  ] },
  { id: "sim-wachsen", level: "B1", words: [
    {"t":"wachsen","id":"r4-wachsen-wachsen","pat":"wachsen, Perfekt mit sein","ru":"расти: человек, растение, город, фирма","en":"to get bigger: a person, a plant, a town, a company","ex":{"t":"Tomaten wachsen am besten in der Sonne.","ru":"Помидоры лучше всего растут на солнце.","en":"Tomatoes grow best in the sun."}},
    {"t":"aufwachsen","id":"r4-wachsen-aufwachsen","pat":"irgendwo aufwachsen, Perfekt mit sein","ru":"вырасти где-то, провести детство","en":"to spend your childhood somewhere","ex":{"t":"Ich bin in einem kleinen Dorf aufgewachsen.","ru":"Я вырос в маленькой деревне.","en":"I grew up in a small village."}},
    {"t":"zunehmen","id":"r-nehmen-zunehmen","pat":"(um + Akk.) zunehmen","ru":"увеличиваться; поправляться, набирать вес","en":"to increase; to put on weight","ex":{"t":"Über Weihnachten habe ich drei Kilo zugenommen.","ru":"За Рождество я поправился на три килограмма.","en":"I put on three kilos over Christmas."}}
  ], gaps: [
    {"t":"Meine Großmutter ist mit sechs Geschwistern ____.","options":["gewachsen","aufgewachsen"],"answer":1,"ru":"Моя бабушка выросла с шестью братьями и сёстрами.","en":"My grandmother grew up with six brothers and sisters."},
    {"t":"Der Junge ist in einem Jahr zehn Zentimeter ____.","options":["gewachsen","aufgewachsen"],"answer":0,"ru":"Мальчик за год вырос на десять сантиметров.","en":"The boy has grown ten centimetres in a year."},
    {"t":"Seit ich nicht mehr rauche, habe ich etwas ____.","options":["gewachsen","aufgewachsen","zugenommen"],"answer":2,"ru":"С тех пор как я бросил курить, я немного поправился.","en":"I've put on a bit of weight since I stopped smoking."}
  ] },
  { id: "sim-wirken", level: "C1", words: [
    {"t":"wirken","id":"r4-wirken-wirken","pat":"(auf + Akk.) wirken; + Adj. wirken","ru":"действовать; производить впечатление","en":"to have an effect; to give an impression","ex":{"t":"Die Tablette wirkt nach etwa zwanzig Minuten.","ru":"Таблетка действует примерно через двадцать минут.","en":"The tablet works after about twenty minutes."}},
    {"t":"bewirken","id":"c1-d23-bewirken","pat":"etw. (Akk.) bewirken","ru":"вызвать результат. Нужно дополнение","en":"to bring about a result. Needs an object","ex":{"t":"Der Protest hat leider nichts bewirkt.","ru":"Протест, к сожалению, ничего не изменил.","en":"Unfortunately the protest achieved nothing."}},
    {"t":"sich auswirken","id":"r4-wirken-auswirken","pat":"sich auf + Akk. auswirken","ru":"отразиться на чём-то","en":"to have consequences for something","ex":{"t":"Schlafmangel wirkt sich negativ auf die Konzentration aus.","ru":"Недосып плохо сказывается на концентрации.","en":"Lack of sleep has a negative effect on concentration."}}
  ], gaps: [
    {"t":"Auf Fremde kann er ziemlich arrogant ____.","options":["wirken","bewirken","auswirken"],"answer":0,"ru":"На незнакомых он может производить впечатление довольно высокомерного.","en":"He can seem rather arrogant to strangers."},
    {"t":"Die Krise wird sich auch auf kleinere Betriebe ____.","options":["wirken","bewirken","auswirken"],"answer":2,"ru":"Кризис отразится и на небольших предприятиях.","en":"The crisis will affect smaller firms too."},
    {"t":"Mit einer einzigen Spende kann man schon viel ____.","options":["wirken","bewirken","auswirken"],"answer":1,"ru":"Даже одним пожертвованием можно многого добиться.","en":"You can achieve a lot with just one donation."}
  ] },
  { id: "sim-beurteilen", level: "C1", words: [
    {"t":"beurteilen","id":"r2-teilen-beurteilen","pat":"jdn./etw. (Akk.) (nach + Dat.) beurteilen","ru":"оценить, составить мнение: может быть и хорошим","en":"to assess, to form an opinion: it may be a good one","ex":{"t":"Man soll Menschen nicht nach ihrem Aussehen beurteilen.","ru":"Не стоит судить о людях по внешности.","en":"You shouldn't judge people by their looks."}},
    {"t":"verurteilen","id":"b1-g2-verurteilen","pat":"jdn. zu + Dat. verurteilen; etw. (Akk.) verurteilen","ru":"вынести приговор; резко осудить","en":"to sentence in court; to condemn","ex":{"t":"Der Angeklagte wurde zu drei Jahren Haft verurteilt.","ru":"Обвиняемого приговорили к трём годам заключения.","en":"The defendant was sentenced to three years in prison."}},
    {"t":"urteilen","pat":"über + Akk. urteilen","ru":"судить, высказывать суждение. С предлогом über","en":"to pass judgement. With the preposition über","ex":{"t":"Du urteilst zu schnell über andere.","ru":"Ты слишком поспешно судишь о других.","en":"You are too quick to judge others."}}
  ], gaps: [
    {"t":"Das Gericht hat den Täter zu einer Geldstrafe ____.","options":["beurteilt","verurteilt","geurteilt"],"answer":1,"ru":"Суд приговорил преступника к штрафу.","en":"The court sentenced the offender to a fine."},
    {"t":"Ohne die Zahlen kann ich die Lage der Firma nicht ____.","options":["beurteilen","urteilen"],"answer":0,"ru":"Без цифр я не могу оценить положение фирмы.","en":"I can't assess the company's situation without the figures."},
    {"t":"Wer sind wir, dass wir über ihr Leben ____?","options":["beurteilen","verurteilen","urteilen"],"answer":2,"ru":"Кто мы такие, чтобы судить о её жизни?","en":"Who are we to judge her life?"}
  ] },
  { id: "sim-erziehen", level: "B2", words: [
    {"t":"erziehen","id":"r-ziehen-erziehen","pat":"jdn. (zu + Dat.) erziehen","ru":"воспитывать: характер, поведение","en":"to bring up: character and behaviour","ex":{"t":"Sie haben ihre Kinder sehr streng erzogen.","ru":"Они воспитывали детей очень строго.","en":"They brought their children up very strictly."}},
    {"t":"ausbilden","id":"r5-bilden-ausbilden","pat":"jdn. zu + Dat. ausbilden","ru":"обучать профессии","en":"to train somebody for a job","ex":{"t":"Der Betrieb bildet jedes Jahr zehn Lehrlinge aus.","ru":"Предприятие каждый год обучает десять учеников.","en":"The firm trains ten apprentices every year."}},
    {"t":"bilden","id":"r5-bilden-bilden","pat":"etw. (Akk.) bilden; sich bilden","ru":"образовать, составить: группу, правительство, предложение","en":"to form: a group, a government, a sentence","ex":{"t":"Bilden Sie bitte Gruppen zu viert!","ru":"Разделитесь, пожалуйста, на группы по четыре человека!","en":"Please form groups of four!"}}
  ], gaps: [
    {"t":"Die Partei will mit den Grünen eine Regierung ____.","options":["erziehen","ausbilden","bilden"],"answer":2,"ru":"Партия хочет сформировать правительство вместе с «зелёными».","en":"The party wants to form a government with the Greens."},
    {"t":"In der Klinik werden auch Pflegekräfte ____.","options":["erzogen","ausgebildet","gebildet"],"answer":1,"ru":"В клинике обучают и медсестёр.","en":"The hospital also trains nurses."},
    {"t":"Eltern sollten ihre Kinder dazu ____, ehrlich zu sein.","options":["erziehen","ausbilden","bilden"],"answer":0,"ru":"Родителям следует воспитывать в детях честность.","en":"Parents should bring their children up to be honest."}
  ] },
  { id: "sim-anscheinend", level: "B2", words: [
    {"t":"anscheinend","pat":"anscheinend + Aussage","ru":"видимо, похоже: есть признаки, и, скорее всего, это правда","en":"apparently: there are signs of it and it is probably true","ex":{"t":"Niemand macht auf, sie sind anscheinend nicht zu Hause.","ru":"Никто не открывает, видимо, их нет дома.","en":"Nobody is answering the door, apparently they're out."}},
    {"t":"scheinbar","id":"w5-scheinbar","pat":"scheinbar + Adj. / Aussage","ru":"мнимо: только так кажется, на самом деле нет (в разговоре часто и «видимо»)","en":"seemingly: it only looks that way and isn't true (in speech often also \"apparently\")","ex":{"t":"Die scheinbar einfache Aufgabe kostete uns drei Stunden.","ru":"Простая на первый взгляд задача отняла у нас три часа.","en":"The seemingly simple task took us three hours."}},
    {"t":"offensichtlich","id":"w5-offensichtlich","pat":"offensichtlich + Aussage","ru":"явно, очевидно: это видно каждому","en":"obviously: everybody can see it","ex":{"t":"Der Mann war offensichtlich betrunken, er konnte kaum stehen.","ru":"Мужчина был явно пьян, он едва стоял на ногах.","en":"The man was obviously drunk, he could hardly stand."}}
  ], gaps: [
    {"t":"In Wirklichkeit dreht sich die Erde, die Sonne bewegt sich nur ____.","options":["anscheinend","scheinbar","offensichtlich"],"answer":1,"ru":"На самом деле вращается Земля, а движение Солнца нам только кажется.","en":"In reality the Earth turns; the sun only seems to move."},
    {"t":"Er kannte den Weg nur ____, in Wahrheit hatte er sich längst verlaufen.","options":["anscheinend","scheinbar","offensichtlich"],"answer":1,"ru":"Только казалось, что он знает дорогу, а на самом деле он давно заблудился.","en":"He only seemed to know the way; in truth he had been lost for ages."},
    {"t":"Es ist ganz ____, dass er lügt: Er wird sofort rot.","options":["anscheinend","scheinbar","offensichtlich"],"answer":2,"ru":"Совершенно очевидно, что он врёт: он сразу краснеет.","en":"It's quite obvious that he's lying: he goes red straight away."}
  ] },
  { id: "sim-grund", level: "B1", words: [
    {"t":"der Grund","pat":"der Grund für + Akk.","ru":"причина как довод: почему человек так поступает или думает","en":"the reason why somebody does or thinks something","ex":{"t":"Aus welchem Grund haben Sie gekündigt?","ru":"По какой причине вы уволились?","en":"For what reason did you hand in your notice?"}},
    {"t":"die Ursache","id":"it-sec-ursache","pat":"die Ursache für + Akk. / + Gen.","ru":"то, что вызвало событие: пожар, болезнь, поломку","en":"what made something happen: a fire, an illness, a fault","ex":{"t":"Die Ursache des Brandes ist noch unklar.","ru":"Причина пожара пока не выяснена.","en":"The cause of the fire is still unclear."}},
    {"t":"der Anlass","id":"r-lassen-anlass","pat":"der Anlass zu + Dat. / für + Akk.; aus Anlass + Gen.","ru":"повод, событие, в связи с которым что-то делают","en":"the occasion for doing something","ex":{"t":"Zu diesem Anlass trägt man einen Anzug.","ru":"По такому поводу надевают костюм.","en":"People wear a suit on an occasion like this."}}
  ], gaps: [
    {"t":"Sie hat aus persönlichen ____ abgesagt.","options":["Gründen","Ursachen","Anlässen"],"answer":0,"ru":"Она отказалась по личным причинам.","en":"She cancelled for personal reasons."},
    {"t":"Techniker suchen noch nach der ____ der Panne.","options":["Ursache","Anlass"],"answer":0,"ru":"Техники ещё ищут причину поломки.","en":"Technicians are still looking for the cause of the breakdown."},
    {"t":"Dieses Kleid trage ich nur zu besonderen ____.","options":["Gründen","Ursachen","Anlässen"],"answer":2,"ru":"Это платье я надеваю только по особым случаям.","en":"I only wear this dress on special occasions."}
  ] },
  { id: "sim-folge", level: "B2", words: [
    {"t":"die Folge","id":"r6-folgen-folge","pat":"die Folge + Gen. / von + Dat.; zur Folge haben","ru":"последствие, часто неприятное; серия сериала","en":"a consequence, often unpleasant; an episode","ex":{"t":"Der Unfall hatte für ihn schwere Folgen.","ru":"Авария имела для него тяжёлые последствия.","en":"The accident had serious consequences for him."}},
    {"t":"das Ergebnis","id":"b1-health-ergebnis","pat":"das Ergebnis + Gen.","ru":"результат теста, матча, расчёта, исследования","en":"the result of a test, a match, a calculation, a study","ex":{"t":"Das Ergebnis der Prüfung bekommen Sie per Post.","ru":"Результат экзамена вы получите по почте.","en":"You'll get the result of the exam by post."}},
    {"t":"die Wirkung","id":"b1-g2-wirkung","pat":"die Wirkung auf + Akk.","ru":"действие, эффект: лекарства, света, слов","en":"the effect of a medicine, light, words","ex":{"t":"Kaffee hat auf mich keine Wirkung.","ru":"Кофе на меня не действует.","en":"Coffee has no effect on me."}}
  ], gaps: [
    {"t":"Das ____ der Wahl steht erst morgen fest.","options":["Folge","Ergebnis","Wirkung"],"answer":1,"ru":"Результат выборов будет известен только завтра.","en":"The result of the election won't be known until tomorrow."},
    {"t":"Unter den ____ der Dürre leiden vor allem die Bauern.","options":["Folgen","Ergebnissen"],"answer":0,"ru":"От последствий засухи страдают прежде всего фермеры.","en":"It is mainly the farmers who are suffering from the consequences of the drought."},
    {"t":"Das Schmerzmittel verliert nach vier Stunden seine ____.","options":["Folge","Wirkung"],"answer":1,"ru":"Обезболивающее через четыре часа перестаёт действовать.","en":"The painkiller loses its effect after four hours."}
  ] },
  { id: "sim-preis", level: "B1", words: [
    {"t":"der Preis","pat":"der Preis für + Akk.","ru":"цена товара","en":"the amount you pay for goods","ex":{"t":"Der Preis für Butter ist wieder gestiegen.","ru":"Цена на масло снова выросла.","en":"The price of butter has gone up again."}},
    {"t":"die Kosten (Pl.)","pat":"die Kosten für + Akk.","ru":"расходы: всё, что придётся заплатить в сумме. Только множественное число","en":"expenses: everything you have to pay in total. Plural only","ex":{"t":"Die Versicherung übernimmt die Kosten für die Reparatur.","ru":"Страховая берёт на себя расходы на ремонт.","en":"The insurance covers the cost of the repair."}},
    {"t":"die Gebühr","id":"b1-authorities-gebuehr","pat":"eine Gebühr für + Akk.","ru":"сбор: фиксированная плата за услугу ведомства, банка","en":"a fee: a fixed charge by an authority, a bank","ex":{"t":"Für den neuen Ausweis zahlt man eine Gebühr.","ru":"За новое удостоверение личности взимается сбор.","en":"You pay a fee for a new identity card."}}
  ], gaps: [
    {"t":"Die Bank verlangt für jede Überweisung eine kleine ____.","options":["Preis","Kosten","Gebühr"],"answer":2,"ru":"Банк берёт за каждый перевод небольшую комиссию.","en":"The bank charges a small fee for every transfer."},
    {"t":"Wer trägt die ____ für den Umzug, du oder die Firma?","options":["Preise","Kosten"],"answer":1,"ru":"Кто несёт расходы на переезд, ты или фирма?","en":"Who is paying the cost of the move, you or the company?"},
    {"t":"Zum halben ____ nehme ich den Mantel sofort.","options":["Preis","Kosten","Gebühr"],"answer":0,"ru":"За полцены я сразу возьму это пальто.","en":"At half price I'll take the coat straight away."}
  ] },
  { id: "sim-arbeit", level: "B1", words: [
    {"t":"die Arbeit","id":"r-arbeit-arbeit","pat":"bei der Arbeit sein; Arbeit suchen","ru":"работа вообще: деятельность, труд","en":"work in general: the activity, the effort","ex":{"t":"Der Garten macht viel Arbeit.","ru":"С садом много работы.","en":"The garden is a lot of work."}},
    {"t":"die Stelle","id":"r-stellen-stelle","pat":"eine Stelle als … (bei + Dat.)","ru":"рабочее место, должность в фирме","en":"a job, a position in a company","ex":{"t":"In unserer Abteilung ist eine Stelle frei.","ru":"В нашем отделе есть вакансия.","en":"There is a vacant position in our department."}},
    {"t":"der Beruf","id":"b1-work-beruf","pat":"einen Beruf lernen; von Beruf … sein","ru":"профессия, которой учатся","en":"the profession you have trained for","ex":{"t":"Was sind Sie von Beruf?","ru":"Кто вы по профессии?","en":"What do you do for a living?"}}
  ], gaps: [
    {"t":"Mein Onkel ist Koch von ____.","options":["Arbeit","Stelle","Beruf"],"answer":2,"ru":"Мой дядя по профессии повар.","en":"My uncle is a cook by profession."},
    {"t":"Auf die ausgeschriebene ____ haben sich vierzig Leute beworben.","options":["Arbeit","Stelle","Beruf"],"answer":1,"ru":"На объявленную вакансию откликнулись сорок человек.","en":"Forty people applied for the advertised position."},
    {"t":"Mit drei kleinen Kindern hat man viel ____.","options":["Arbeit","Beruf"],"answer":0,"ru":"С тремя маленькими детьми много хлопот.","en":"Three small children are a lot of work."}
  ] },
  { id: "sim-gelegenheit", level: "B2", words: [
    {"t":"die Gelegenheit","pat":"die Gelegenheit zu + Dat.; bei Gelegenheit","ru":"удобный случай, момент, который надо использовать","en":"a good moment that you should use","ex":{"t":"Auf der Messe hatte ich Gelegenheit, mit dem Chef zu sprechen.","ru":"На выставке мне представился случай поговорить с начальником.","en":"At the trade fair I had an opportunity to talk to the boss."}},
    {"t":"die Möglichkeit","pat":"die Möglichkeit zu + Dat. / … zu …","ru":"возможность, вариант: это осуществимо","en":"something that can be done, an option","ex":{"t":"Es gibt zwei Möglichkeiten: Bus oder Bahn.","ru":"Есть два варианта: автобус или поезд.","en":"There are two possibilities: bus or train."}},
    {"t":"die Chance","pat":"Chancen auf + Akk.; eine Chance haben","ru":"шанс: вероятность успеха","en":"the likelihood of success","ex":{"t":"Unsere Chancen auf den Sieg stehen gut.","ru":"Наши шансы на победу высоки.","en":"Our chances of winning are good."}}
  ], gaps: [
    {"t":"Mit dieser Verletzung hat er kaum noch ____ auf eine Medaille.","options":["Gelegenheiten","Möglichkeiten","Chancen"],"answer":2,"ru":"С такой травмой у него почти нет шансов на медаль.","en":"With this injury he has hardly any chance of a medal."},
    {"t":"Komm doch bei ____ mal bei uns vorbei!","options":["Gelegenheit","Möglichkeit","Chance"],"answer":0,"ru":"Загляни к нам как-нибудь при случае!","en":"Do drop in on us some time when you get the chance!"},
    {"t":"Zahlen kann man bar oder mit Karte, eine dritte ____ gibt es nicht.","options":["Gelegenheit","Möglichkeit","Chance"],"answer":1,"ru":"Платить можно наличными или картой, третьего варианта нет.","en":"You can pay in cash or by card; there is no third option."}
  ] },
  { id: "sim-erfahrung", level: "B1", words: [
    {"t":"die Erfahrung","id":"b1-work-erfahrung","pat":"Erfahrung mit / in + Dat.","ru":"опыт: знания, полученные на практике","en":"knowledge that comes from practice","ex":{"t":"Haben Sie schon Erfahrung im Verkauf?","ru":"У вас уже есть опыт в продажах?","en":"Do you already have experience in sales?"}},
    {"t":"das Erlebnis","id":"b1-leisure-erlebnis","pat":"ein … Erlebnis","ru":"яркое событие, которое пережил и запомнил","en":"an event you have lived through and remember","ex":{"t":"Der Flug im Heißluftballon war ein tolles Erlebnis.","ru":"Полёт на воздушном шаре оставил потрясающие впечатления.","en":"The hot-air balloon flight was a fantastic experience."}},
    {"t":"das Ereignis","id":"b1-g2-ereignis","pat":"ein … Ereignis","ru":"событие, о котором говорят все; сам участвовать не обязательно","en":"an event people talk about; you needn't have been there","ex":{"t":"Der Mauerfall war ein historisches Ereignis.","ru":"Падение Берлинской стены стало историческим событием.","en":"The fall of the Berlin Wall was a historic event."}}
  ], gaps: [
    {"t":"Für diese Stelle braucht man mehrere Jahre ____.","options":["Erfahrung","Erlebnis","Ereignis"],"answer":0,"ru":"Для этой должности нужен опыт в несколько лет.","en":"You need several years' experience for this job."},
    {"t":"Das Museum erinnert an die politischen ____ des Jahres 1848.","options":["Erfahrungen","Erlebnisse","Ereignisse"],"answer":2,"ru":"Музей напоминает о политических событиях 1848 года.","en":"The museum commemorates the political events of 1848."},
    {"t":"Am Lagerfeuer erzählte jeder sein lustigstes ____.","options":["Erfahrung","Erlebnis"],"answer":1,"ru":"У костра каждый рассказывал самый смешной случай из своей жизни.","en":"Round the campfire everybody told the story of the funniest thing that had ever happened to them."}
  ] },
  { id: "sim-platz", level: "B1", words: [
    {"t":"der Platz","pat":"Platz haben / machen; auf dem Platz","ru":"свободное место; сиденье; площадь","en":"room, a seat, a square","ex":{"t":"Im Koffer ist kein Platz mehr.","ru":"В чемодане больше нет места.","en":"There's no room left in the suitcase."}},
    {"t":"der Ort","pat":"an einem Ort","ru":"место на карте: населённый пункт, местность","en":"a place on the map: a town, a location","ex":{"t":"Das ist ein ruhiger Ort mit 2000 Einwohnern.","ru":"Это тихий городок с населением 2000 человек.","en":"It's a quiet place with 2,000 inhabitants."}},
    {"t":"die Stelle","id":"r-stellen-stelle","pat":"an dieser Stelle","ru":"точка: конкретное место на теле, поверхности, в тексте","en":"a particular spot on a body, a surface, in a text","ex":{"t":"An dieser Stelle tut es weh.","ru":"Вот в этом месте болит.","en":"It hurts at this spot."}}
  ], gaps: [
    {"t":"Kannst du bitte auf dem Sofa ein bisschen ____ machen?","options":["Platz","Ort","Stelle"],"answer":0,"ru":"Можешь немного подвинуться на диване?","en":"Could you make a bit of room on the sofa, please?"},
    {"t":"Lies die spannendste ____ im Roman noch einmal vor!","options":["Platz","Ort","Stelle"],"answer":2,"ru":"Прочитай ещё раз вслух самое захватывающее место в романе!","en":"Read out the most exciting passage in the novel again!"},
    {"t":"Geben Sie bitte ____ und Datum Ihrer Geburt an.","options":["Platz","Ort","Stelle"],"answer":1,"ru":"Укажите, пожалуйста, место и дату вашего рождения.","en":"Please give the place and date of your birth."}
  ] },
  { id: "sim-antrag", level: "B2", words: [
    {"t":"der Antrag","id":"r-tragen-antrag","pat":"einen Antrag auf + Akk. stellen","ru":"официальное заявление, прошение","en":"a formal application or request","ex":{"t":"Der Antrag auf Wohngeld wurde abgelehnt.","ru":"Заявление на жилищное пособие отклонили.","en":"The application for housing benefit was rejected."}},
    {"t":"der Auftrag","id":"r-tragen-auftrag","pat":"einen Auftrag bekommen / erteilen","ru":"заказ на работу, поручение","en":"an order for work, an assignment","ex":{"t":"Die Baufirma hat einen großen Auftrag von der Stadt bekommen.","ru":"Строительная фирма получила крупный заказ от города.","en":"The building firm has received a big order from the city."}},
    {"t":"das Angebot","id":"b1-food-angebot","pat":"ein Angebot machen / annehmen","ru":"предложение: что можно купить или получить","en":"an offer: what somebody could buy or get","ex":{"t":"Das Angebot gilt nur bis Samstag.","ru":"Предложение действует только до субботы.","en":"The offer is only valid until Saturday."}}
  ], gaps: [
    {"t":"Haben Sie den ____ auf Elternzeit schon gestellt?","options":["Antrag","Angebot"],"answer":0,"ru":"Вы уже подали заявление на отпуск по уходу за ребёнком?","en":"Have you already applied for parental leave?"},
    {"t":"Im Supermarkt sind heute Erdbeeren im ____.","options":["Antrag","Auftrag","Angebot"],"answer":2,"ru":"Сегодня в супермаркете клубника по акции.","en":"Strawberries are on special offer at the supermarket today."},
    {"t":"Der Detektiv handelt im ____ einer reichen Witwe.","options":["Antrag","Auftrag","Angebot"],"answer":1,"ru":"Детектив действует по поручению богатой вдовы.","en":"The detective is acting on behalf of a rich widow."}
  ] },
  { id: "sim-rezept", level: "B1", words: [
    {"t":"das Rezept","id":"b1-health-rezept","pat":"ein Rezept für + Akk.","ru":"рецепт: кулинарный или на лекарство","en":"instructions for cooking, or a doctor's prescription","ex":{"t":"Dieses Medikament gibt es nur auf Rezept.","ru":"Это лекарство отпускают только по рецепту.","en":"This medicine is only available on prescription."}},
    {"t":"die Rechnung","id":"b1-food-rechnung","pat":"eine Rechnung über + Akk. bezahlen","ru":"счёт: сколько надо заплатить","en":"a bill: it tells you how much to pay","ex":{"t":"Die Rechnung vom Klempner muss ich noch bezahlen.","ru":"Мне ещё нужно оплатить счёт сантехника.","en":"I still have to pay the plumber's bill."}},
    {"t":"die Quittung","id":"b1-food-quittung","pat":"eine Quittung über / für + Akk.","ru":"квитанция: доказательство, что уже заплатил","en":"a receipt: proof that you have already paid","ex":{"t":"Ich habe bar bezahlt. Kann ich eine Quittung bekommen?","ru":"Я заплатил наличными. Можно получить квитанцию?","en":"I paid in cash. Can I have a receipt?"}}
  ], gaps: [
    {"t":"Herr Ober, wir möchten zahlen. Bringen Sie uns bitte die ____!","options":["Rezept","Rechnung"],"answer":1,"ru":"Официант, мы хотим расплатиться. Принесите нам, пожалуйста, счёт!","en":"Waiter, we'd like to pay. Could you bring us the bill?"},
    {"t":"Der Arzt hat mir ein ____ für Antibiotika ausgestellt.","options":["Rezept","Rechnung","Quittung"],"answer":0,"ru":"Врач выписал мне рецепт на антибиотики.","en":"The doctor gave me a prescription for antibiotics."},
    {"t":"Heben Sie die ____ auf, sie beweist, dass Sie schon bezahlt haben.","options":["Rezept","Quittung"],"answer":1,"ru":"Сохраните квитанцию, она доказывает, что вы уже заплатили.","en":"Keep the receipt, it proves that you have already paid."}
  ] },
  { id: "sim-bequem", level: "B1", words: [
    {"t":"bequem","pat":"ein bequemer Stuhl; es sich bequem machen","ru":"удобный для тела или без усилий: обувь, кресло, поездка","en":"comfortable for the body, or without effort: shoes, a chair, a journey","ex":{"t":"Zieh bequeme Schuhe an, wir laufen viel.","ru":"Надень удобную обувь, мы будем много ходить.","en":"Wear comfortable shoes, we'll be walking a lot."}},
    {"t":"gemütlich","id":"b1-g2-gemuetlich","pat":"ein gemütlicher Abend","ru":"уютный: приятная, спокойная атмосфера","en":"cosy: a pleasant, relaxed atmosphere","ex":{"t":"Mit Kerzen wird das Zimmer gleich viel gemütlicher.","ru":"Со свечами в комнате сразу становится намного уютнее.","en":"Candles make the room much cosier at once."}},
    {"t":"praktisch","pat":"ein praktisches Gerät","ru":"удобный в использовании, практичный","en":"useful and handy","ex":{"t":"Ein Rucksack mit vielen Taschen ist auf Reisen sehr praktisch.","ru":"Рюкзак с множеством карманов очень удобен в поездках.","en":"A rucksack with lots of pockets is very handy when you travel."}}
  ], gaps: [
    {"t":"Meine neuen Stiefel sind schön, aber leider nicht ____: Mir tun die Zehen weh.","options":["bequem","gemütlich"],"answer":0,"ru":"Мои новые сапоги красивые, но, увы, неудобные: болят пальцы.","en":"My new boots are lovely, but unfortunately not comfortable: my toes hurt."},
    {"t":"Wir hatten einen ____ Abend mit Freunden am Kamin.","options":["bequemen","gemütlichen","praktischen"],"answer":1,"ru":"Мы уютно провели вечер с друзьями у камина.","en":"We had a cosy evening with friends by the fire."},
    {"t":"So ein Klapprad ist ____, man kann es sogar mit in den Bus nehmen.","options":["gemütlich","praktisch"],"answer":1,"ru":"Такой складной велосипед очень практичен, его можно взять даже в автобус.","en":"A folding bike like this is handy, you can even take it on the bus."}
  ] },
  { id: "sim-selbststaendig", level: "B2", words: [
    {"t":"selbstständig","id":"b1-g2-selbststaendig","pat":"selbstständig arbeiten; sich selbstständig machen","ru":"самостоятельный, без чужой помощи; работающий на себя","en":"without help from others; self-employed","ex":{"t":"Mit achtzig kocht und putzt sie noch völlig selbstständig.","ru":"В восемьдесят лет она ещё совершенно самостоятельно готовит и убирает.","en":"At eighty she still cooks and cleans entirely on her own."}},
    {"t":"selbstbewusst","id":"b2-x27-selbstbewusst","pat":"selbstbewusst auftreten","ru":"уверенный в себе","en":"sure of yourself and your abilities","ex":{"t":"Im Vorstellungsgespräch solltest du selbstbewusst auftreten.","ru":"На собеседовании нужно держаться уверенно.","en":"You should come across as confident in the interview."}},
    {"t":"selbstverständlich","pat":"für jdn. selbstverständlich sein","ru":"само собой разумеющийся; конечно","en":"natural, a matter of course; of course","ex":{"t":"Für mich ist es selbstverständlich, älteren Leuten zu helfen.","ru":"Помогать пожилым для меня само собой разумеется.","en":"For me, helping older people goes without saying."}}
  ], gaps: [
    {"t":"Nach zehn Jahren als Angestellter hat er sich ____ gemacht und eine Firma gegründet.","options":["selbstständig","selbstbewusst","selbstverständlich"],"answer":0,"ru":"Проработав десять лет по найму, он стал работать на себя и основал фирму.","en":"After ten years as an employee he went self-employed and set up a company."},
    {"t":"Gesundheit ist nicht ____, dafür sollte man dankbar sein.","options":["selbstständig","selbstbewusst","selbstverständlich"],"answer":2,"ru":"Здоровье даётся не каждому, за него нужно быть благодарным.","en":"You can't take good health for granted; you should be grateful for it."},
    {"t":"Früher war sie schüchtern, heute ist sie ____ und spricht gern vor Publikum.","options":["selbstbewusst","selbstverständlich"],"answer":0,"ru":"Раньше она была застенчивой, а теперь уверена в себе и охотно выступает перед публикой.","en":"She used to be shy, but now she's confident and enjoys speaking in public."}
  ] },
  { id: "sim-sondern", level: "B1", words: [
    {"t":"aber","pat":"…, aber …","ru":"но: добавляет другое, первое остаётся верным","en":"but: adds something different, the first part stays true","ex":{"t":"Das Zimmer ist klein, aber hell.","ru":"Комната маленькая, но светлая.","en":"The room is small but bright."}},
    {"t":"sondern","pat":"nicht / kein …, sondern …","ru":"а: первое отрицается, второе его заменяет","en":"but (instead): the first part is denied and replaced by the second","ex":{"t":"Das ist kein Hund, sondern ein Wolf.","ru":"Это не собака, а волк.","en":"That isn't a dog but a wolf."}},
    {"t":"doch","pat":"…, doch …; Doch!","ru":"но (книжнее, чем aber); «да нет же» в ответ на отрицание","en":"but (more formal than aber); \"yes\" to contradict a negative","ex":{"t":"„Magst du keinen Käse?“ – „Doch, sehr gern!“","ru":"«Ты не любишь сыр?» «Почему же, очень люблю!»","en":"\"Don't you like cheese?\" \"Yes, I do, very much!\""}}
  ], gaps: [
    {"t":"Wir fahren nicht mit dem Auto, ____ mit dem Zug.","options":["aber","sondern","doch"],"answer":1,"ru":"Мы едем не на машине, а на поезде.","en":"We're not going by car but by train."},
    {"t":"Er spricht nicht perfekt, ____ man versteht ihn gut.","options":["aber","sondern"],"answer":0,"ru":"Он говорит не идеально, но его хорошо понимают.","en":"He doesn't speak perfectly, but you can understand him well."},
    {"t":"„Hast du denn keinen Hunger?“ – „____, ich habe seit dem Morgen nichts gegessen!“","options":["Aber","Sondern","Doch"],"answer":2,"ru":"«Ты что, не голоден?» «Ещё как, я с утра ничего не ел!»","en":"\"Aren't you hungry?\" \"Yes, I am, I haven't eaten since this morning!\""}
  ] },
  { id: "sim-gewinnen", level: "B1", words: [
    {"t":"gewinnen","id":"b1-g2-gewinnen","pat":"etw. (Akk.) gewinnen; gegen + Akk. gewinnen","ru":"выиграть: игру, приз, время","en":"to win: a game, a prize, time","ex":{"t":"Unsere Mannschaft hat das Spiel 3:1 gewonnen.","ru":"Наша команда выиграла матч 3:1.","en":"Our team won the match 3–1."}},
    {"t":"verdienen","id":"b1-x27-verdienen","pat":"Geld (Akk.) verdienen; etw. (Akk.) verdienen","ru":"зарабатывать трудом; заслуживать","en":"to earn by working; to deserve","ex":{"t":"Als Pilotin verdient sie sehr gut.","ru":"Работая пилотом, она очень хорошо зарабатывает.","en":"She earns very good money as a pilot."}},
    {"t":"bekommen","id":"r-kommen-bekommen","pat":"etw. (Akk.) bekommen","ru":"получить: подарок, письмо, ответ","en":"to get: a present, a letter, an answer","ex":{"t":"Zum Geburtstag habe ich ein Fahrrad bekommen.","ru":"На день рождения я получил велосипед.","en":"I got a bike for my birthday."}}
  ], gaps: [
    {"t":"In den Ferien möchte ich als Kellner ein bisschen Geld ____.","options":["gewinnen","verdienen"],"answer":1,"ru":"На каникулах я хочу немного заработать официантом.","en":"I'd like to earn a bit of money as a waiter in the holidays."},
    {"t":"Beim Schach ____ fast immer mein kleiner Bruder gegen mich.","options":["gewinnt","verdient","bekommt"],"answer":0,"ru":"В шахматах мой младший брат почти всегда у меня выигрывает.","en":"My little brother almost always beats me at chess."},
    {"t":"Seit Montag warte ich, aber ich habe noch keine Antwort ____.","options":["gewonnen","verdient","bekommen"],"answer":2,"ru":"Я жду с понедельника, но ответа ещё не получил.","en":"I've been waiting since Monday, but I haven't had an answer yet."}
  ] },
  { id: "sim-pruefen", level: "B2", words: [
    {"t":"prüfen","pat":"etw. (Akk.) prüfen; jdn. in + Dat. prüfen","ru":"проверять, правильно ли; экзаменовать","en":"to check whether something is right; to examine","ex":{"t":"Bitte prüfen Sie die Rechnung, bevor Sie zahlen.","ru":"Проверьте, пожалуйста, счёт перед оплатой.","en":"Please check the bill before you pay."}},
    {"t":"beweisen","id":"r-weisen-beweisen","pat":"(jdm.) etw. (Akk.) beweisen","ru":"доказать фактами","en":"to show with facts that something is true","ex":{"t":"Die Polizei kann ihm die Tat nicht beweisen.","ru":"Полиция не может доказать его вину.","en":"The police can't prove that he did it."}},
    {"t":"bestätigen","id":"b1-auth-bestaetigen","pat":"(jdm.) etw. (Akk.) bestätigen","ru":"подтвердить: да, это так","en":"to say or write: yes, this is so","ex":{"t":"Können Sie mir den Termin per E-Mail bestätigen?","ru":"Можете подтвердить мне время встречи по электронной почте?","en":"Can you confirm the appointment by email?"}}
  ], gaps: [
    {"t":"Vor jeder langen Fahrt ____ ich den Reifendruck.","options":["prüfe","beweise","bestätige"],"answer":0,"ru":"Перед каждой дальней поездкой я проверяю давление в шинах.","en":"I check the tyre pressure before every long journey."},
    {"t":"Das Hotel hat meine Buchung noch nicht ____, ich warte auf die E-Mail.","options":["bewiesen","bestätigt"],"answer":1,"ru":"Отель ещё не подтвердил мою бронь, я жду письмо.","en":"The hotel hasn't confirmed my booking yet, I'm waiting for the email."},
    {"t":"Der Anwalt will vor Gericht ____, dass sein Mandant unschuldig ist.","options":["prüfen","beweisen"],"answer":1,"ru":"Адвокат хочет доказать в суде, что его клиент невиновен.","en":"The lawyer wants to prove in court that his client is innocent."}
  ] },
  { id: "sim-sehen", level: "B1", words: [
    {"t":"sehen","id":"r-sehen-sehen","pat":"jdn./etw. (Akk.) sehen","ru":"видеть, увидеть","en":"to see","ex":{"t":"Ohne Brille sehe ich fast nichts.","ru":"Без очков я почти ничего не вижу.","en":"I can see almost nothing without my glasses."}},
    {"t":"sich ansehen","id":"r-sehen-ansehen","pat":"sich (Dat.) etw. (Akk.) ansehen","ru":"внимательно посмотреть, осмотреть","en":"to look at something carefully","ex":{"t":"Der Arzt muss sich die Wunde ansehen.","ru":"Врачу нужно осмотреть рану.","en":"The doctor needs to look at the wound."}},
    {"t":"zusehen","id":"r-sehen-zusehen","pat":"jdm. (Dat.) bei + Dat. zusehen","ru":"наблюдать, как кто-то что-то делает. Дательный падеж","en":"to watch somebody do something. Dative","ex":{"t":"Ich sehe meiner Oma gern beim Backen zu.","ru":"Я люблю смотреть, как бабушка печёт.","en":"I like watching my grandma bake."}}
  ], gaps: [
    {"t":"Die Kinder dürfen dem Koch bei der Arbeit ____.","options":["sehen","ansehen","zusehen"],"answer":2,"ru":"Детям разрешают смотреть, как работает повар.","en":"The children are allowed to watch the chef at work."},
    {"t":"Es war so neblig, dass man die Straße kaum noch ____ konnte.","options":["sehen","ansehen","zusehen"],"answer":0,"ru":"Был такой туман, что дорогу было едва видно.","en":"It was so foggy that you could hardly see the road."},
    {"t":"Hast du dir den Vertrag schon genau ____?","options":["gesehen","angesehen","zugesehen"],"answer":1,"ru":"Ты уже внимательно посмотрел договор?","en":"Have you had a close look at the contract yet?"}
  ] },
  { id: "sim-zahlen", level: "B1", words: [
    {"t":"zählen","id":"r6-zaehlen-zaehlen","pat":"etw. (Akk.) zählen; zu + Dat. zählen","ru":"считать по порядку; относиться к числу","en":"to count; to be one of","ex":{"t":"Das Kind kann schon bis hundert zählen.","ru":"Ребёнок уже умеет считать до ста.","en":"The child can already count to a hundred."}},
    {"t":"zahlen","id":"r3-zahlen-base","pat":"(etw.) (für + Akk.) zahlen","ru":"платить","en":"to pay","ex":{"t":"Ich zahle lieber mit Karte.","ru":"Я предпочитаю платить картой.","en":"I prefer to pay by card."}},
    {"t":"rechnen","id":"r2-rechnen-base","pat":"rechnen; mit + Dat. rechnen","ru":"вычислять; ожидать чего-то","en":"to do sums; to expect something","ex":{"t":"Mit so viel Applaus hatte ich nicht gerechnet.","ru":"Я не ожидал таких аплодисментов.","en":"I hadn't expected so much applause."}}
  ], gaps: [
    {"t":"Wir müssen heute Abend mit starkem Regen ____.","options":["zählen","zahlen","rechnen"],"answer":2,"ru":"Сегодня вечером следует ожидать сильного дождя.","en":"We must expect heavy rain this evening."},
    {"t":"Berlin ____ zu den beliebtesten Reisezielen Europas.","options":["zählt","zahlt"],"answer":0,"ru":"Берлин входит в число самых популярных направлений Европы.","en":"Berlin is one of the most popular destinations in Europe."},
    {"t":"Wer zu spät kommt, muss fünf Euro Strafe ____.","options":["zählen","zahlen","rechnen"],"answer":1,"ru":"Кто опоздает, должен заплатить пять евро штрафа.","en":"Anyone who comes late has to pay a five-euro fine."}
  ] },
  { id: "sim-vernuenftig", level: "B2", words: [
    {"t":"vernünftig","id":"b1-g2-vernuenftig","pat":"vernünftig sein; ein vernünftiger Vorschlag","ru":"разумный: думает, прежде чем делать","en":"sensible: somebody thinks before acting","ex":{"t":"Sei vernünftig und fahr bei Glatteis langsam!","ru":"Будь благоразумным и в гололёд езди медленно!","en":"Be sensible and drive slowly when it's icy!"}},
    {"t":"sinnvoll","id":"r-sinn-sinnvoll","pat":"es ist sinnvoll, … zu …","ru":"имеющий смысл, полезный: о деле, не о человеке","en":"useful, making sense: about an action, not a person","ex":{"t":"Es ist sinnvoll, Vokabeln in Sätzen zu lernen.","ru":"Слова имеет смысл учить в предложениях.","en":"It makes sense to learn words in sentences."}},
    {"t":"sensibel","pat":"ein sensibler Mensch","ru":"чувствительный, легко ранимый (не «разумный»)","en":"easily hurt or moved, sensitive","ex":{"t":"Er ist sehr sensibel und nimmt Kritik persönlich.","ru":"Он очень чувствительный и принимает критику на свой счёт.","en":"He's very sensitive and takes criticism personally."}}
  ], gaps: [
    {"t":"Meine Tochter ist schon sehr ____ für ihr Alter: Sie gibt nie zu viel Geld aus.","options":["vernünftig","sinnvoll"],"answer":0,"ru":"Моя дочь очень благоразумна для своего возраста: она никогда не тратит слишком много.","en":"My daughter is very sensible for her age: she never spends too much money."},
    {"t":"Sei vorsichtig mit solchen Witzen, Lena ist ____ und weint schnell.","options":["vernünftig","sinnvoll","sensibel"],"answer":2,"ru":"Осторожнее с такими шутками, Лена ранимая и легко может заплакать.","en":"Be careful with jokes like that, Lena is sensitive and cries easily."},
    {"t":"Was wäre ein ____ Geschenk für jemanden, der schon alles hat?","options":["sinnvolles","sensibles"],"answer":0,"ru":"Какой подарок будет полезным для того, у кого уже всё есть?","en":"What would be a useful present for somebody who already has everything?"}
  ] },
  { id: "sim-teilnehmen", level: "B2", words: [
    {"t":"teilnehmen","id":"r-nehmen-teilnehmen","pat":"an + Dat. teilnehmen","ru":"принимать участие: в курсе, встрече, конкурсе","en":"to take part in a course, a meeting, a competition","ex":{"t":"An der Sitzung nehmen zwölf Personen teil.","ru":"В совещании участвуют двенадцать человек.","en":"Twelve people are taking part in the meeting."}},
    {"t":"sich beteiligen","id":"w5-sich-beteiligen","pat":"sich an + Dat. beteiligen","ru":"внести свою долю: в расходы, в разговор, в дело","en":"to do or pay your share: costs, a discussion, a cause","ex":{"t":"Beteiligst du dich an dem Geschenk für Eva?","ru":"Ты скинешься на подарок Еве?","en":"Are you chipping in for Eva's present?"}},
    {"t":"beitragen","id":"r-tragen-beitragen","pat":"zu + Dat. beitragen","ru":"способствовать, вносить вклад в результат. С предлогом zu","en":"to help to bring about a result. With zu","ex":{"t":"Bäume tragen zu besserer Luft in der Stadt bei.","ru":"Деревья помогают сделать воздух в городе чище.","en":"Trees help to improve the air in the city."}}
  ], gaps: [
    {"t":"Jeder kann etwas zum Umweltschutz ____.","options":["teilnehmen","beteiligen","beitragen"],"answer":2,"ru":"Каждый может внести вклад в защиту природы.","en":"Everybody can contribute something to protecting the environment."},
    {"t":"Über 300 Läufer haben am Stadtmarathon ____.","options":["teilgenommen","beteiligt","beigetragen"],"answer":0,"ru":"В городском марафоне приняли участие более 300 бегунов.","en":"More than 300 runners took part in the city marathon."},
    {"t":"Alle Nachbarn haben sich an den Kosten für die neue Haustür ____.","options":["teilgenommen","beteiligt","beigetragen"],"answer":1,"ru":"Все соседи внесли свою долю за новую входную дверь.","en":"All the neighbours paid their share of the new front door."}
  ] }
]);
