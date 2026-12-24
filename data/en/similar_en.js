/* Similar words (English): words learners mix up, what makes them different, and gap sentences with exactly one right answer.
 * GT.registerSimilar, see js/core.js. Group ids are permanent; append new gaps at the end (My mistakes saves their number). */
GT.registerSimilar([
  { id: "sim-say", level: "B1", words: [
    {"t":"say","pat":"say something (to somebody); say that …","ru":"сказать: важны сами слова. Человек только с to","de":"sagen: es geht um die Worte. Die Person steht nur mit to","ex":{"t":"He said goodbye to everyone and left.","ru":"Он со всеми попрощался и ушёл.","de":"Er verabschiedete sich von allen und ging."}},
    {"t":"tell","id":"en:vf6:tell","pat":"tell somebody something; tell a story / the truth / a lie","ru":"сказать кому-то, сообщить, рассказать. Человек сразу после глагола, без to","de":"jemandem etwas sagen oder erzählen. Die Person folgt direkt, ohne to","ex":{"t":"Tell me what happened.","ru":"Расскажи мне, что случилось.","de":"Erzähl mir, was passiert ist."}},
    {"t":"speak","id":"en:vf6:speak","pat":"speak a language; speak to / with somebody","ru":"говорить: способность речи, язык, более официальный разговор","de":"sprechen: Sprechfähigkeit, Sprachen, eher förmliche Gespräche","ex":{"t":"How many languages do you speak?","ru":"На скольких языках ты говоришь?","de":"Wie viele Sprachen sprichst du?"}},
    {"t":"talk","id":"en:vf4:talk","pat":"talk to somebody about something","ru":"разговаривать, беседовать, болтать","de":"sich unterhalten, reden","ex":{"t":"Stop talking and listen to me!","ru":"Перестань болтать и послушай меня!","de":"Hör auf zu reden und hör mir zu!"}}
  ], gaps: [
    {"t":"She ____ me that the shop was closed.","options":["said","told","spoke","talked"],"answer":1,"ru":"Она сказала мне, что магазин закрыт.","de":"Sie sagte mir, dass das Geschäft geschlossen sei."},
    {"t":"What did he ____ to you when he saw the bill?","options":["say","tell","speak","talk"],"answer":0,"ru":"Что он тебе сказал, когда увидел счёт?","de":"Was hat er zu dir gesagt, als er die Rechnung sah?"},
    {"t":"My grandmother ____ fluent Welsh.","options":["says","tells","speaks","talks"],"answer":2,"ru":"Моя бабушка свободно говорит по-валлийски.","de":"Meine Großmutter spricht fließend Walisisch."},
    {"t":"He ____ us a funny story about his first job.","options":["said","told","spoke","talked"],"answer":1,"ru":"Он рассказал нам смешную историю о своей первой работе.","de":"Er erzählte uns eine lustige Geschichte über seinen ersten Job."}
  ] },
  { id: "sim-do", level: "B1", words: [
    {"t":"do","pat":"do homework / the washing-up / a job / a course","ru":"делать: работу, задания, домашние дела","de":"tun, erledigen: Arbeit, Aufgaben, Hausarbeit","ex":{"t":"I'll do the washing-up if you cook.","ru":"Я помою посуду, если ты приготовишь.","de":"Ich spüle ab, wenn du kochst."}},
    {"t":"make","id":"en:vf:make","pat":"make a cake / a mistake / a decision / a noise","ru":"создавать что-то новое; также в сочетаниях с mistake, decision, noise, plan","de":"etwas herstellen; auch in festen Verbindungen mit mistake, decision, noise, plan","ex":{"t":"Grandad made this table himself.","ru":"Дедушка сам сделал этот стол.","de":"Opa hat diesen Tisch selbst gebaut."}}
  ], gaps: [
    {"t":"You've ____ three spelling mistakes in this email.","options":["done","made"],"answer":1,"ru":"Ты сделал три орфографические ошибки в этом письме.","de":"Du hast in dieser E-Mail drei Rechtschreibfehler gemacht."},
    {"t":"Could you ____ me a favour and feed the cat?","options":["do","make"],"answer":0,"ru":"Сделаешь мне одолжение и покормишь кошку?","de":"Könntest du mir einen Gefallen tun und die Katze füttern?"},
    {"t":"The committee has to ____ a decision by Friday.","options":["do","make"],"answer":1,"ru":"Комитет должен принять решение к пятнице.","de":"Der Ausschuss muss bis Freitag eine Entscheidung treffen."},
    {"t":"My brother is ____ an evening course in Spanish.","options":["doing","making"],"answer":0,"ru":"Мой брат ходит на вечерние курсы испанского.","de":"Mein Bruder macht einen Abendkurs in Spanisch."}
  ] },
  { id: "sim-borrow", level: "B1", words: [
    {"t":"borrow","id":"en:d23:borrow","pat":"borrow something from somebody","ru":"брать взаймы, на время","de":"sich etwas ausleihen (man bekommt es)","ex":{"t":"Can I borrow your umbrella until tomorrow?","ru":"Можно взять твой зонт до завтра?","de":"Kann ich mir deinen Schirm bis morgen ausleihen?"}},
    {"t":"lend","id":"en:d23:lend","pat":"lend somebody something; lend something to somebody","ru":"давать взаймы, на время","de":"jemandem etwas leihen (man gibt es)","ex":{"t":"My sister lent me her car for the weekend.","ru":"Сестра дала мне свою машину на выходные.","de":"Meine Schwester hat mir fürs Wochenende ihr Auto geliehen."}},
    {"t":"hire","id":"en:d23:hire","pat":"hire a car / a bike","ru":"брать напрокат за деньги, обычно ненадолго","de":"etwas gegen Geld mieten, meist für kurze Zeit","ex":{"t":"We hired bikes for a day and rode along the coast.","ru":"Мы взяли велосипеды напрокат на день и поехали вдоль берега.","de":"Wir mieteten für einen Tag Fahrräder und fuhren an der Küste entlang."}}
  ], gaps: [
    {"t":"Would you ____ me ten pounds until Monday?","options":["borrow","lend","hire"],"answer":1,"ru":"Одолжишь мне десять фунтов до понедельника?","de":"Würdest du mir bis Montag zehn Pfund leihen?"},
    {"t":"You can ____ up to eight books from the library, free of charge.","options":["borrow","lend"],"answer":0,"ru":"В библиотеке можно бесплатно взять до восьми книг.","de":"In der Bibliothek kann man kostenlos bis zu acht Bücher ausleihen."},
    {"t":"There were no buses on the island, so we paid £40 a day to ____ a car.","options":["borrow","lend","hire"],"answer":2,"ru":"Автобусов на острове не было, поэтому мы взяли машину напрокат за 40 фунтов в день.","de":"Auf der Insel fuhren keine Busse, also mieteten wir für 40 Pfund am Tag ein Auto."}
  ] },
  { id: "sim-bring", level: "B1", words: [
    {"t":"bring","id":"en:vf:bring","pat":"bring something (to somebody / here)","ru":"принести, привезти сюда, к говорящему или слушающему","de":"herbringen, mitbringen: zum Sprecher oder Hörer hin","ex":{"t":"Come at eight, and bring a bottle of wine.","ru":"Приходи в восемь и принеси бутылку вина.","de":"Komm um acht und bring eine Flasche Wein mit."}},
    {"t":"take","id":"en:vf:take","pat":"take something / somebody to a place","ru":"отнести, отвезти, взять с собой туда, прочь отсюда","de":"hinbringen, mitnehmen: vom Sprecher weg","ex":{"t":"Take these letters to the post office on your way home.","ru":"Отнеси эти письма на почту по пути домой.","de":"Bring diese Briefe auf dem Heimweg zur Post."}},
    {"t":"fetch","pat":"fetch something / somebody (from a place)","ru":"сходить за чем-то и вернуться с этим","de":"holen: hingehen und damit zurückkommen","ex":{"t":"The dog ran off to fetch the ball.","ru":"Собака побежала за мячом.","de":"Der Hund lief los, um den Ball zu holen."}}
  ], gaps: [
    {"t":"Can you ____ this plate away? I've finished eating.","options":["bring","take","fetch"],"answer":1,"ru":"Можешь унести эту тарелку? Я уже поел.","de":"Kannst du diesen Teller wegnehmen? Ich bin fertig mit dem Essen."},
    {"t":"I'm at home with a cold. Could you come round and ____ me some soup?","options":["bring","take"],"answer":0,"ru":"Я сижу дома с простудой. Можешь зайти и принести мне супа?","de":"Ich bin erkältet zu Hause. Könntest du vorbeikommen und mir Suppe bringen?"},
    {"t":"She went back upstairs to ____ her glasses.","options":["bring","take","fetch"],"answer":2,"ru":"Она снова поднялась наверх за очками.","de":"Sie ging noch einmal nach oben, um ihre Brille zu holen."}
  ] },
  { id: "sim-look", level: "B1", words: [
    {"t":"look at","pat":"look at something / somebody","ru":"посмотреть на что-то намеренно, обычно на неподвижное","de":"etwas bewusst ansehen, meist etwas Unbewegtes","ex":{"t":"Look at this photo of us in 1998!","ru":"Посмотри на эту нашу фотографию 1998 года!","de":"Schau dir dieses Foto von uns aus dem Jahr 1998 an!"}},
    {"t":"see","id":"en:vf6:see","pat":"see something / somebody","ru":"увидеть, видеть: само попадает в поле зрения","de":"sehen, erblicken: es kommt von selbst ins Blickfeld","ex":{"t":"I can't see anything without my glasses.","ru":"Без очков я ничего не вижу.","de":"Ohne Brille kann ich nichts sehen."}},
    {"t":"watch","pat":"watch TV / a match / somebody do something","ru":"смотреть какое-то время на то, что движется или меняется","de":"eine Zeit lang zusehen, wie sich etwas bewegt oder verändert","ex":{"t":"We watched the children play in the garden.","ru":"Мы смотрели, как дети играют в саду.","de":"Wir sahen den Kindern beim Spielen im Garten zu."}}
  ], gaps: [
    {"t":"It was so dark that I couldn't ____ the path.","options":["look at","see","watch"],"answer":1,"ru":"Было так темно, что я не видел тропинки.","de":"Es war so dunkel, dass ich den Weg nicht sehen konnte."},
    {"t":"Dad usually sits up late ____ television.","options":["looking at","seeing","watching"],"answer":2,"ru":"Папа обычно допоздна смотрит телевизор.","de":"Papa bleibt abends meist lange auf und sieht fern."},
    {"t":"The dentist ____ my teeth for a second and shook her head.","options":["looked at","watched"],"answer":0,"ru":"Стоматолог секунду посмотрела на мои зубы и покачала головой.","de":"Die Zahnärztin sah sich kurz meine Zähne an und schüttelte den Kopf."}
  ] },
  { id: "sim-remember", level: "B1", words: [
    {"t":"remember","pat":"remember something; remember to do something","ru":"помнить, вспомнить самому","de":"sich erinnern, an etwas denken","ex":{"t":"I can't remember where I parked the car.","ru":"Не могу вспомнить, где я припарковал машину.","de":"Ich weiß nicht mehr, wo ich das Auto geparkt habe."}},
    {"t":"remind","pat":"remind somebody to do something; remind somebody of something","ru":"напомнить кому-то. Человек обязателен","de":"jemanden erinnern. Die Person muss genannt werden","ex":{"t":"Remind me to buy some milk.","ru":"Напомни мне купить молока.","de":"Erinnere mich daran, Milch zu kaufen."}},
    {"t":"memorise","pat":"memorise something","ru":"выучить наизусть","de":"auswendig lernen","ex":{"t":"The actor had to memorise forty pages in a week.","ru":"Актёру пришлось выучить за неделю сорок страниц.","de":"Der Schauspieler musste in einer Woche vierzig Seiten auswendig lernen."}}
  ], gaps: [
    {"t":"This song always ____ me of our holiday in Wales.","options":["remembers","reminds","memorises"],"answer":1,"ru":"Эта песня всегда напоминает мне о нашем отпуске в Уэльсе.","de":"Dieses Lied erinnert mich immer an unseren Urlaub in Wales."},
    {"t":"Please ____ to lock the door when you go out.","options":["remember","remind"],"answer":0,"ru":"Не забудь, пожалуйста, запереть дверь, когда будешь уходить.","de":"Denk bitte daran, die Tür abzuschließen, wenn du gehst."},
    {"t":"Do you ____ the day we first met?","options":["remember","remind","memorise"],"answer":0,"ru":"Ты помнишь день, когда мы познакомились?","de":"Erinnerst du dich an den Tag, an dem wir uns kennengelernt haben?"}
  ] },
  { id: "sim-learn", level: "B1", words: [
    {"t":"learn","pat":"learn something; learn (how) to do something","ru":"учиться, научиться, узнать","de":"lernen, erfahren","ex":{"t":"I learnt to drive when I was nineteen.","ru":"Я научился водить в девятнадцать лет.","de":"Ich habe mit neunzehn Auto fahren gelernt."}},
    {"t":"teach","pat":"teach somebody something; teach somebody to do something","ru":"учить кого-то, преподавать","de":"jemandem etwas beibringen, unterrichten","ex":{"t":"My aunt taught me to play the piano.","ru":"Тётя научила меня играть на пианино.","de":"Meine Tante hat mir das Klavierspielen beigebracht."}},
    {"t":"study","pat":"study a subject; study for an exam","ru":"изучать предмет, заниматься по книгам","de":"ein Fach studieren, für etwas lernen (mit Büchern)","ex":{"t":"She studied law at Bristol University.","ru":"Она изучала право в Бристольском университете.","de":"Sie hat an der Universität Bristol Jura studiert."}}
  ], gaps: [
    {"t":"Who ____ you to swim?","options":["learnt","taught","studied"],"answer":1,"ru":"Кто научил тебя плавать?","de":"Wer hat dir das Schwimmen beigebracht?"},
    {"t":"Babies usually ____ to walk at around twelve months.","options":["learn","teach","study"],"answer":0,"ru":"Дети обычно учатся ходить примерно в год.","de":"Babys lernen meist mit etwa zwölf Monaten laufen."},
    {"t":"I can't come out tonight, I've got to ____ for tomorrow's exam.","options":["teach","study"],"answer":1,"ru":"Сегодня вечером я не могу никуда пойти, мне нужно готовиться к завтрашнему экзамену.","de":"Ich kann heute Abend nicht mitkommen, ich muss für die Prüfung morgen lernen."}
  ] },
  { id: "sim-miss", level: "B1", words: [
    {"t":"miss","pat":"miss a bus / a chance; miss somebody","ru":"опоздать, пропустить; скучать по кому-то","de":"verpassen; jemanden vermissen","ex":{"t":"Hurry up or we'll miss the train!","ru":"Поторопись, а то опоздаем на поезд!","de":"Beeil dich, sonst verpassen wir den Zug!"}},
    {"t":"lose","pat":"lose something; lose a game","ru":"потерять; проиграть","de":"verlieren","ex":{"t":"I've lost my keys again.","ru":"Я опять потерял ключи.","de":"Ich habe schon wieder meine Schlüssel verloren."}},
    {"t":"waste","id":"en:waste:n:material","pat":"waste time / money (on something)","ru":"тратить впустую","de":"verschwenden","ex":{"t":"Don't waste your money on that rubbish.","ru":"Не трать деньги на эту ерунду.","de":"Verschwende dein Geld nicht für diesen Mist."}}
  ], gaps: [
    {"t":"Now that he lives abroad, he really ____ his family.","options":["misses","loses","wastes"],"answer":0,"ru":"Теперь, живя за границей, он очень скучает по семье.","de":"Seit er im Ausland lebt, vermisst er seine Familie sehr."},
    {"t":"Our team ____ the match 3–0.","options":["missed","lost","wasted"],"answer":1,"ru":"Наша команда проиграла матч 0:3.","de":"Unsere Mannschaft hat das Spiel 0:3 verloren."},
    {"t":"Turn the lights off when you go out. Don't ____ electricity!","options":["miss","lose","waste"],"answer":2,"ru":"Выключай свет, когда уходишь. Не трать электричество впустую!","de":"Mach das Licht aus, wenn du gehst. Verschwende keinen Strom!"}
  ] },
  { id: "sim-win", level: "B1", words: [
    {"t":"win","pat":"win a match / a prize / a war","ru":"выиграть матч, приз, войну","de":"ein Spiel, einen Preis, einen Krieg gewinnen","ex":{"t":"Scotland won the match 2–1.","ru":"Шотландия выиграла матч 2:1.","de":"Schottland gewann das Spiel 2:1."}},
    {"t":"beat","id":"en:d23:beat","pat":"beat somebody (at something)","ru":"победить соперника. Дополнение: человек или команда","de":"einen Gegner schlagen. Das Objekt ist eine Person oder Mannschaft","ex":{"t":"She always beats me at chess.","ru":"Она всегда обыгрывает меня в шахматы.","de":"Sie schlägt mich immer beim Schach."}},
    {"t":"earn","pat":"earn money; earn respect","ru":"заработать трудом","de":"durch Arbeit verdienen","ex":{"t":"Nurses should earn more.","ru":"Медсёстры должны зарабатывать больше.","de":"Pflegekräfte sollten mehr verdienen."}}
  ], gaps: [
    {"t":"Did you ____ your brother at tennis?","options":["win","beat","earn"],"answer":1,"ru":"Ты обыграл брата в теннис?","de":"Hast du deinen Bruder im Tennis geschlagen?"},
    {"t":"He ____ a living by repairing old radios.","options":["won","beat","earned"],"answer":2,"ru":"Он зарабатывал на жизнь починкой старых радиоприёмников.","de":"Er verdiente seinen Lebensunterhalt mit der Reparatur alter Radios."},
    {"t":"They bought one ticket and ____ the lottery.","options":["won","beat","earned"],"answer":0,"ru":"Они купили один билет и выиграли в лотерею.","de":"Sie kauften ein einziges Los und gewannen im Lotto."}
  ] },
  { id: "sim-steal", level: "B1", words: [
    {"t":"steal","id":"en:d23:steal","pat":"steal something (from somebody)","ru":"украсть вещь. Дополнение: то, что взяли","de":"etwas stehlen. Das Objekt ist die Sache","ex":{"t":"Somebody has stolen my bike.","ru":"У меня украли велосипед.","de":"Jemand hat mein Fahrrad gestohlen."}},
    {"t":"rob","id":"en:d23:rob","pat":"rob somebody (of something); rob a bank","ru":"ограбить человека или место","de":"eine Person oder einen Ort ausrauben","ex":{"t":"Two men robbed the bank in broad daylight.","ru":"Двое мужчин ограбили банк средь бела дня.","de":"Zwei Männer überfielen am helllichten Tag die Bank."}},
    {"t":"burgle","pat":"burgle a house","ru":"обокрасть дом, проникнув внутрь","de":"in ein Haus oder eine Wohnung einbrechen","ex":{"t":"Our house was burgled while we were on holiday.","ru":"Наш дом обокрали, пока мы были в отпуске.","de":"Bei uns wurde eingebrochen, während wir im Urlaub waren."}}
  ], gaps: [
    {"t":"My wallet was ____ on the Underground.","options":["stolen","robbed","burgled"],"answer":0,"ru":"У меня украли кошелёк в метро.","de":"Mein Portemonnaie wurde in der U-Bahn gestohlen."},
    {"t":"The old man was ____ at knifepoint in the street.","options":["stolen","robbed","burgled"],"answer":1,"ru":"Старика ограбили на улице, угрожая ножом.","de":"Der alte Mann wurde auf der Straße mit einem Messer bedroht und ausgeraubt."},
    {"t":"A masked gang ____ the passengers of their watches and phones.","options":["stole","robbed","burgled"],"answer":1,"ru":"Банда в масках отобрала у пассажиров часы и телефоны.","de":"Eine maskierte Bande raubte den Fahrgästen Uhren und Handys."}
  ] },
  { id: "sim-rise", level: "B2", words: [
    {"t":"rise","pat":"rise (by / to …), rose, risen","ru":"подниматься, расти самому. Без дополнения","de":"von selbst steigen, aufgehen. Ohne Objekt","ex":{"t":"The sun rises at six in March.","ru":"В марте солнце встаёт в шесть.","de":"Im März geht die Sonne um sechs auf."}},
    {"t":"raise","pat":"raise something, raised, raised","ru":"поднять что-то. Нужно дополнение","de":"etwas heben, erhöhen. Braucht ein Objekt","ex":{"t":"Raise your hand if you know the answer.","ru":"Поднимите руку, если знаете ответ.","de":"Hebt die Hand, wenn ihr die Antwort wisst."}},
    {"t":"arise","id":"en:w5:arise","pat":"(a problem / question) arises, arose, arisen","ru":"возникать: о проблеме, вопросе","de":"entstehen, auftreten: Probleme, Fragen","ex":{"t":"Please call us if any difficulties arise.","ru":"Звоните нам, если возникнут трудности.","de":"Rufen Sie uns bitte an, falls Schwierigkeiten auftreten."}}
  ], gaps: [
    {"t":"The landlord has ____ the rent twice this year.","options":["risen","raised","arisen"],"answer":1,"ru":"Хозяин дважды за год поднял плату.","de":"Der Vermieter hat die Miete dieses Jahr zweimal erhöht."},
    {"t":"The number of visitors ____ by ten per cent last summer.","options":["rose","raised"],"answer":0,"ru":"Прошлым летом число посетителей выросло на десять процентов.","de":"Die Zahl der Besucher stieg im letzten Sommer um zehn Prozent."},
    {"t":"A new problem has ____: nobody has the key.","options":["raised","arisen"],"answer":1,"ru":"Возникла новая проблема: ни у кого нет ключа.","de":"Ein neues Problem ist aufgetaucht: Niemand hat den Schlüssel."}
  ] },
  { id: "sim-lie", level: "B2", words: [
    {"t":"lie","pat":"lie on the bed, lay, lain, lying","ru":"лежать, ложиться. Без дополнения","de":"liegen, sich hinlegen. Ohne Objekt","ex":{"t":"He lay on the sofa all afternoon.","ru":"Он всю вторую половину дня пролежал на диване.","de":"Er lag den ganzen Nachmittag auf dem Sofa."}},
    {"t":"lay","id":"en:vf4:lay","pat":"lay something on the table, laid, laid, laying","ru":"класть. Нужно дополнение","de":"etwas hinlegen. Braucht ein Objekt","ex":{"t":"She laid the baby gently in the cot.","ru":"Она бережно положила малыша в кроватку.","de":"Sie legte das Baby behutsam ins Bettchen."}}
  ], gaps: [
    {"t":"The dog was ____ in front of the fire.","options":["lying","laying"],"answer":0,"ru":"Собака лежала у камина.","de":"Der Hund lag vor dem Kamin."},
    {"t":"Could you ____ the table, please?","options":["lie","lay"],"answer":1,"ru":"Накрой, пожалуйста, на стол.","de":"Könntest du bitte den Tisch decken?"},
    {"t":"I'm going to ____ down for half an hour.","options":["lie","lay"],"answer":0,"ru":"Я прилягу на полчаса.","de":"Ich lege mich eine halbe Stunde hin."}
  ] },
  { id: "sim-affect", level: "B2", words: [
    {"t":"affect","pat":"affect somebody / something (verb)","ru":"влиять. Глагол","de":"beeinflussen, betreffen. Verb","ex":{"t":"Lack of sleep affects your memory.","ru":"Недосып влияет на память.","de":"Schlafmangel beeinträchtigt das Gedächtnis."}},
    {"t":"effect","pat":"have an effect on something (noun)","ru":"влияние, эффект. Существительное","de":"Wirkung, Auswirkung. Substantiv","ex":{"t":"The new law had little effect on prices.","ru":"Новый закон почти не повлиял на цены.","de":"Das neue Gesetz hatte kaum Auswirkungen auf die Preise."}},
    {"t":"influence","pat":"influence somebody; be a good influence on somebody","ru":"влияние на взгляды, поведение, решения. Глагол и существительное","de":"Einfluss auf Ansichten, Verhalten, Entscheidungen. Verb und Substantiv","ex":{"t":"Her friends are a bad influence on her.","ru":"Друзья плохо на неё влияют.","de":"Ihre Freunde haben einen schlechten Einfluss auf sie."}}
  ], gaps: [
    {"t":"The strike will ____ thousands of passengers.","options":["affect","effect"],"answer":0,"ru":"Забастовка затронет тысячи пассажиров.","de":"Der Streik wird Tausende Fahrgäste betreffen."},
    {"t":"The painkillers took ____ after half an hour.","options":["affect","effect","influence"],"answer":1,"ru":"Обезболивающее подействовало через полчаса.","de":"Die Schmerztabletten wirkten nach einer halben Stunde."},
    {"t":"He was fined for driving under the ____ of alcohol.","options":["affect","effect","influence"],"answer":2,"ru":"Его оштрафовали за вождение в состоянии опьянения.","de":"Er bekam eine Geldstrafe wegen Fahrens unter Alkoholeinfluss."}
  ] },
  { id: "sim-fun", level: "B1", words: [
    {"t":"fun","pat":"be (great) fun; have fun","ru":"приносящий удовольствие; удовольствие","de":"was Spaß macht; Spaß","ex":{"t":"The party was great fun.","ru":"На вечеринке было очень весело.","de":"Die Party hat großen Spaß gemacht."}},
    {"t":"funny","pat":"a funny joke / story","ru":"смешной; странный","de":"lustig, zum Lachen; seltsam","ex":{"t":"He told such a funny story that I cried with laughter.","ru":"Он рассказал такую смешную историю, что я смеялся до слёз.","de":"Er erzählte eine so lustige Geschichte, dass ich Tränen lachte."}}
  ], gaps: [
    {"t":"We had so much ____ at the beach.","options":["fun","funny"],"answer":0,"ru":"Мы так здорово провели время на пляже.","de":"Wir hatten so viel Spaß am Strand."},
    {"t":"There's a ____ smell in the fridge. Is the milk off?","options":["fun","funny"],"answer":1,"ru":"В холодильнике странно пахнет. Молоко скисло?","de":"Im Kühlschrank riecht es komisch. Ist die Milch schlecht?"},
    {"t":"I didn't laugh, because I didn't find the joke ____.","options":["fun","funny"],"answer":1,"ru":"Я не смеялся, потому что шутка не показалась мне смешной.","de":"Ich habe nicht gelacht, weil ich den Witz nicht lustig fand."}
  ] },
  { id: "sim-sensible", level: "B1", words: [
    {"t":"sensible","id":"en:x27:fam:sensible","pat":"a sensible decision / person","ru":"разумный, благоразумный","de":"vernünftig","ex":{"t":"It would be sensible to book in advance.","ru":"Разумно было бы забронировать заранее.","de":"Es wäre vernünftig, im Voraus zu buchen."}},
    {"t":"sensitive","id":"en:x27:fam:sensitive","pat":"sensitive skin; be sensitive to something","ru":"чувствительный, ранимый","de":"empfindlich, sensibel","ex":{"t":"My teeth are sensitive to cold drinks.","ru":"Мои зубы чувствительны к холодным напиткам.","de":"Meine Zähne reagieren empfindlich auf kalte Getränke."}}
  ], gaps: [
    {"t":"Don't be so ____! It was only a joke.","options":["sensible","sensitive"],"answer":1,"ru":"Не будь таким обидчивым! Это была просто шутка.","de":"Sei nicht so empfindlich! Das war nur ein Scherz."},
    {"t":"Wear ____ shoes, it's a five-mile walk.","options":["sensible","sensitive"],"answer":0,"ru":"Надень удобную обувь, идти пять миль.","de":"Zieh vernünftige Schuhe an, wir laufen fünf Meilen."},
    {"t":"This cream is for people with ____ skin.","options":["sensible","sensitive"],"answer":1,"ru":"Этот крем для людей с чувствительной кожей.","de":"Diese Creme ist für Menschen mit empfindlicher Haut."}
  ] },
  { id: "sim-economic", level: "B2", words: [
    {"t":"economic","pat":"economic growth / crisis / policy","ru":"экономический: относящийся к экономике","de":"wirtschaftlich: die Wirtschaft betreffend","ex":{"t":"The country is in a deep economic crisis.","ru":"Страна в глубоком экономическом кризисе.","de":"Das Land steckt in einer tiefen Wirtschaftskrise."}},
    {"t":"economical","pat":"an economical car","ru":"экономичный: тратит мало","de":"sparsam: verbraucht wenig","ex":{"t":"It's more economical to buy rice in large bags.","ru":"Рис выгоднее покупать большими мешками.","de":"Es ist sparsamer, Reis in großen Säcken zu kaufen."}}
  ], gaps: [
    {"t":"Our new boiler is much more ____, so our gas bills have halved.","options":["economic","economical"],"answer":1,"ru":"Наш новый котёл намного экономичнее, и счета за газ сократились вдвое.","de":"Unser neuer Heizkessel ist viel sparsamer, deshalb haben sich unsere Gasrechnungen halbiert."},
    {"t":"The minister defended the government's ____ policy.","options":["economic","economical"],"answer":0,"ru":"Министр защищал экономическую политику правительства.","de":"Der Minister verteidigte die Wirtschaftspolitik der Regierung."},
    {"t":"____ growth slowed to one per cent last year.","options":["Economic","Economical"],"answer":0,"ru":"В прошлом году экономический рост замедлился до одного процента.","de":"Das Wirtschaftswachstum verlangsamte sich letztes Jahr auf ein Prozent."}
  ] },
  { id: "sim-historic", level: "C1", words: [
    {"t":"historic","pat":"a historic moment / victory","ru":"исторически важный","de":"historisch bedeutsam","ex":{"t":"The moon landing was a historic moment.","ru":"Высадка на Луну была историческим моментом.","de":"Die Mondlandung war ein historischer Moment."}},
    {"t":"historical","pat":"a historical novel; historical research","ru":"исторический: связанный с прошлым, с наукой историей","de":"geschichtlich: die Vergangenheit oder Geschichtsforschung betreffend","ex":{"t":"She writes historical novels set in Tudor England.","ru":"Она пишет исторические романы о тюдоровской Англии.","de":"Sie schreibt historische Romane, die im England der Tudors spielen."}}
  ], gaps: [
    {"t":"The two leaders shook hands and signed a ____ peace agreement.","options":["historic","historical"],"answer":0,"ru":"Два лидера пожали руки и подписали историческое мирное соглашение.","de":"Die beiden Staatschefs gaben sich die Hand und unterzeichneten ein historisches Friedensabkommen."},
    {"t":"There is no ____ evidence that King Arthur really lived.","options":["historic","historical"],"answer":1,"ru":"Нет исторических доказательств того, что король Артур действительно существовал.","de":"Es gibt keine historischen Belege dafür, dass König Artus wirklich gelebt hat."},
    {"t":"The film is entertaining, but full of ____ mistakes.","options":["historic","historical"],"answer":1,"ru":"Фильм увлекательный, но полон исторических ошибок.","de":"Der Film ist unterhaltsam, aber voller historischer Fehler."}
  ] },
  { id: "sim-job", level: "B1", words: [
    {"t":"job","pat":"a job as a …; apply for a job","ru":"место работы, должность; одно дело. Исчисляемое","de":"Stelle; einzelne Aufgabe. Zählbar","ex":{"t":"He's got a new job as a driver.","ru":"У него новая работа, он водитель.","de":"Er hat eine neue Stelle als Fahrer."}},
    {"t":"work","id":"en:x27:vf:work","pat":"look for work; be at work","ru":"работа вообще. Неисчисляемое: без a и без множественного числа","de":"Arbeit allgemein. Nicht zählbar: ohne a, ohne Plural","ex":{"t":"I've got a lot of work to do this week.","ru":"На этой неделе у меня много работы.","de":"Ich habe diese Woche viel Arbeit."}},
    {"t":"career","id":"en:d23:career","pat":"a career in …; a long career","ru":"карьера: весь профессиональный путь","de":"Laufbahn: der ganze berufliche Weg","ex":{"t":"She had a long career in politics.","ru":"У неё была долгая карьера в политике.","de":"Sie hatte eine lange Karriere in der Politik."}}
  ], gaps: [
    {"t":"He has two part-time ____: mornings in a bakery, evenings in a bar.","options":["jobs","works","careers"],"answer":0,"ru":"У него две подработки: утром в пекарне, вечером в баре.","de":"Er hat zwei Teilzeitjobs: morgens in einer Bäckerei, abends in einer Bar."},
    {"t":"After thirty years, a knee injury ended her dancing ____.","options":["job","work","career"],"answer":2,"ru":"Травма колена положила конец её танцевальной карьере, длившейся тридцать лет.","de":"Nach dreißig Jahren beendete eine Knieverletzung ihre Tanzkarriere."},
    {"t":"My wife leaves for ____ at seven.","options":["job","work","career"],"answer":1,"ru":"Моя жена уходит на работу в семь.","de":"Meine Frau geht um sieben zur Arbeit."}
  ] },
  { id: "sim-trip", level: "B1", words: [
    {"t":"trip","pat":"go on a trip; a business trip","ru":"поездка туда и обратно, обычно короткая","de":"Ausflug, kurze Reise hin und zurück","ex":{"t":"We went on a day trip to Brighton.","ru":"Мы съездили на день в Брайтон.","de":"Wir machten einen Tagesausflug nach Brighton."}},
    {"t":"journey","id":"en:d23:journey","pat":"a long journey; the journey to work","ru":"путь из одного места в другое","de":"die Fahrt, der Weg von einem Ort zum anderen","ex":{"t":"My journey to work takes an hour.","ru":"Дорога до работы занимает у меня час.","de":"Mein Weg zur Arbeit dauert eine Stunde."}},
    {"t":"travel","pat":"travel (verb); air travel","ru":"путешествовать; поездки вообще. Существительное неисчисляемое","de":"reisen; das Reisen allgemein. Als Substantiv nicht zählbar","ex":{"t":"Foreign travel is getting more expensive.","ru":"Поездки за границу дорожают.","de":"Auslandsreisen werden immer teurer."}}
  ], gaps: [
    {"t":"He's away on a business ____ and comes back on Thursday.","options":["trip","journey","travel"],"answer":0,"ru":"Он в командировке и вернётся в четверг.","de":"Er ist auf Geschäftsreise und kommt am Donnerstag zurück."},
    {"t":"Air ____ has become much cheaper since the 1990s.","options":["trip","journey","travel"],"answer":2,"ru":"С девяностых годов авиаперелёты стали намного дешевле.","de":"Flugreisen sind seit den Neunzigerjahren viel billiger geworden."},
    {"t":"They broke down halfway through the ____ and arrived at midnight.","options":["journey","travel"],"answer":0,"ru":"На полпути у них сломалась машина, и они приехали в полночь.","de":"Auf halber Strecke hatten sie eine Panne und kamen erst um Mitternacht an."}
  ] },
  { id: "sim-during", level: "B1", words: [
    {"t":"during","pat":"during the night / the meeting (+ noun)","ru":"во время, в течение. После него существительное","de":"während. Danach steht ein Substantiv","ex":{"t":"I woke up twice during the night.","ru":"Ночью я дважды просыпался.","de":"Ich bin in der Nacht zweimal aufgewacht."}},
    {"t":"while","pat":"while I was sleeping (+ clause)","ru":"пока, в то время как. После него предложение","de":"während. Danach steht ein Satz","ex":{"t":"Somebody rang while you were out.","ru":"Пока тебя не было, кто-то звонил.","de":"Während du weg warst, hat jemand angerufen."}},
    {"t":"for","pat":"for two hours (+ length of time)","ru":"в течение: как долго","de":"wie lange: + Zeitraum","ex":{"t":"We waited for three hours.","ru":"Мы ждали три часа.","de":"Wir haben drei Stunden gewartet."}}
  ], gaps: [
    {"t":"Please don't talk ____ the film.","options":["during","while","for"],"answer":0,"ru":"Не разговаривай, пожалуйста, во время фильма.","de":"Bitte rede nicht während des Films."},
    {"t":"She lived in Leeds ____ six years.","options":["during","while","for"],"answer":2,"ru":"Она прожила в Лидсе шесть лет.","de":"Sie hat sechs Jahre in Leeds gewohnt."},
    {"t":"I burnt the rice ____ I was on the phone.","options":["during","while","for"],"answer":1,"ru":"Я сжёг рис, пока говорил по телефону.","de":"Mir ist der Reis angebrannt, während ich telefoniert habe."}
  ] },
  { id: "sim-since", level: "B1", words: [
    {"t":"since","pat":"since 2015 / since Monday","ru":"с какого-то момента до сих пор. Обычно с Present Perfect","de":"seit einem Zeitpunkt. Meist mit Present Perfect","ex":{"t":"I've known her since 2015.","ru":"Я знаю её с 2015 года.","de":"Ich kenne sie seit 2015."}},
    {"t":"for","pat":"for ten years","ru":"в течение какого-то срока","de":"seit / lang: + Dauer","ex":{"t":"I've known her for ten years.","ru":"Я знаю её десять лет.","de":"Ich kenne sie seit zehn Jahren."}},
    {"t":"ago","pat":"ten years ago","ru":"назад. С Past Simple, стоит после срока","de":"vor. Mit Past Simple, steht nach der Zeitangabe","ex":{"t":"I met her ten years ago.","ru":"Я познакомился с ней десять лет назад.","de":"Ich habe sie vor zehn Jahren kennengelernt."}}
  ], gaps: [
    {"t":"It hasn't rained ____ the end of May.","options":["since","for","ago"],"answer":0,"ru":"Дождя не было с конца мая.","de":"Seit Ende Mai hat es nicht geregnet."},
    {"t":"They moved here three weeks ____.","options":["since","for","ago"],"answer":2,"ru":"Они переехали сюда три недели назад.","de":"Sie sind vor drei Wochen hierhergezogen."},
    {"t":"He's been learning Japanese ____ two years.","options":["since","for","ago"],"answer":1,"ru":"Он учит японский уже два года.","de":"Er lernt seit zwei Jahren Japanisch."}
  ] },
  { id: "sim-until", level: "B1", words: [
    {"t":"until","pat":"wait until six; not … until","ru":"до: действие длится до этого момента","de":"bis: etwas dauert bis zu diesem Zeitpunkt an","ex":{"t":"The shop is open until ten.","ru":"Магазин открыт до десяти.","de":"Der Laden hat bis zehn geöffnet."}},
    {"t":"by","pat":"finish by six","ru":"к, не позже: действие завершится до этого момента","de":"bis spätestens: etwas ist dann fertig","ex":{"t":"Please send me the report by Friday.","ru":"Пришлите мне, пожалуйста, отчёт к пятнице.","de":"Bitte schicken Sie mir den Bericht bis spätestens Freitag."}}
  ], gaps: [
    {"t":"You have to hand in your essay ____ Monday morning at the latest.","options":["until","by"],"answer":1,"ru":"Сдать сочинение нужно самое позднее к утру понедельника.","de":"Du musst deinen Aufsatz spätestens bis Montagmorgen abgeben."},
    {"t":"We stayed at the party ____ three in the morning.","options":["until","by"],"answer":0,"ru":"Мы оставались на вечеринке до трёх утра.","de":"Wir blieben bis drei Uhr morgens auf der Party."},
    {"t":"____ the time we got to the cinema, the film had already started.","options":["Until","By"],"answer":1,"ru":"Когда мы добрались до кинотеатра, фильм уже начался.","de":"Als wir am Kino ankamen, hatte der Film schon angefangen."}
  ] },
  { id: "sim-in-time", level: "B2", words: [
    {"t":"in time","pat":"in time for something / to do something","ru":"вовремя, не слишком поздно: успеть до чего-то","de":"rechtzeitig, früh genug","ex":{"t":"We got home just in time to see the end of the match.","ru":"Мы вернулись как раз вовремя, чтобы увидеть конец матча.","de":"Wir kamen gerade noch rechtzeitig, um das Ende des Spiels zu sehen."}},
    {"t":"on time","pat":"arrive / start on time","ru":"точно по расписанию","de":"pünktlich, nach Plan","ex":{"t":"The 8.15 is never on time.","ru":"Поезд в 8:15 никогда не приходит вовремя.","de":"Der Zug um 8.15 Uhr ist nie pünktlich."}},
    {"t":"at times","pat":"at times, …","ru":"порой, временами","de":"manchmal, zeitweise","ex":{"t":"The job is hard at times.","ru":"Эта работа временами тяжёлая.","de":"Die Arbeit ist manchmal hart."}}
  ], gaps: [
    {"t":"Swiss trains nearly always leave ____, to the minute.","options":["in time","on time","at times"],"answer":1,"ru":"Швейцарские поезда почти всегда отправляются вовремя, минута в минуту.","de":"Schweizer Züge fahren fast immer pünktlich ab, auf die Minute."},
    {"t":"The doctors operated just ____ to save her sight.","options":["in time","on time","at times"],"answer":0,"ru":"Врачи прооперировали как раз вовремя, чтобы спасти ей зрение.","de":"Die Ärzte operierten gerade noch rechtzeitig, um ihr Augenlicht zu retten."},
    {"t":"I love living alone, though I do feel lonely ____.","options":["in time","on time","at times"],"answer":2,"ru":"Мне нравится жить одному, хотя порой бывает одиноко.","de":"Ich lebe gern allein, fühle mich aber manchmal einsam."}
  ] },
  { id: "sim-although", level: "B2", words: [
    {"t":"although","id":"en:d23:although","pat":"although + clause","ru":"хотя. После него предложение","de":"obwohl. Danach steht ein Satz","ex":{"t":"Although it was raining, we went for a walk.","ru":"Хотя шёл дождь, мы пошли гулять.","de":"Obwohl es regnete, gingen wir spazieren."}},
    {"t":"despite","pat":"despite + noun / -ing","ru":"несмотря на. После него существительное или -ing, без of","de":"trotz. Danach Substantiv oder -ing-Form, ohne of","ex":{"t":"Despite the rain, we went for a walk.","ru":"Несмотря на дождь, мы пошли гулять.","de":"Trotz des Regens gingen wir spazieren."}},
    {"t":"however","pat":"However, …","ru":"однако. Связывает два отдельных предложения, после него запятая","de":"jedoch. Verbindet zwei selbstständige Sätze, danach steht ein Komma","ex":{"t":"It was raining. However, we went for a walk.","ru":"Шёл дождь. Однако мы пошли гулять.","de":"Es regnete. Wir gingen jedoch spazieren."}}
  ], gaps: [
    {"t":"____ her cold, she finished the race.","options":["Although","Despite","However"],"answer":1,"ru":"Несмотря на простуду, она закончила забег.","de":"Trotz ihrer Erkältung beendete sie das Rennen."},
    {"t":"The hotel was lovely. The food, ____, was terrible.","options":["although","despite","however"],"answer":2,"ru":"Отель был прекрасный. Еда, однако, была ужасной.","de":"Das Hotel war wunderschön. Das Essen war jedoch furchtbar."},
    {"t":"____ he earns a lot, he never has any money.","options":["Although","Despite","However"],"answer":0,"ru":"Хотя он много зарабатывает, у него никогда нет денег.","de":"Obwohl er viel verdient, hat er nie Geld."}
  ] },
  { id: "sim-like", level: "B1", words: [
    {"t":"like","pat":"like a child (+ noun); look like","ru":"как, словно: сходство","de":"wie: Ähnlichkeit, Vergleich","ex":{"t":"He swims like a fish.","ru":"Он плавает как рыба.","de":"Er schwimmt wie ein Fisch."}},
    {"t":"as","pat":"work as a teacher (+ role)","ru":"в качестве кого-то: реальная роль или функция","de":"als: tatsächliche Rolle oder Funktion","ex":{"t":"She works as a teacher.","ru":"Она работает учителем.","de":"Sie arbeitet als Lehrerin."}},
    {"t":"as if","pat":"as if + clause","ru":"как будто. После него предложение","de":"als ob. Danach steht ein Satz","ex":{"t":"He talks as if he knew everything.","ru":"Он говорит так, будто всё знает.","de":"Er redet, als ob er alles wüsste."}}
  ], gaps: [
    {"t":"My cousin got a job ____ a nurse in a children's hospital.","options":["like","as","as if"],"answer":1,"ru":"Моя двоюродная сестра устроилась медсестрой в детскую больницу.","de":"Meine Cousine hat eine Stelle als Krankenschwester in einem Kinderkrankenhaus bekommen."},
    {"t":"Your new flatmate looks ____ a film star!","options":["like","as","as if"],"answer":0,"ru":"Твой новый сосед похож на кинозвезду!","de":"Dein neuer Mitbewohner sieht aus wie ein Filmstar!"},
    {"t":"She looked at me ____ I had said something stupid.","options":["as","as if"],"answer":1,"ru":"Она посмотрела на меня так, будто я сказал глупость.","de":"Sie sah mich an, als ob ich etwas Dummes gesagt hätte."}
  ] },
  { id: "sim-few", level: "B1", words: [
    {"t":"few","pat":"few people (+ plural, no \"a\")","ru":"мало, почти нет: звучит отрицательно","de":"wenige, kaum welche: klingt negativ","ex":{"t":"Few people understand how the system works.","ru":"Мало кто понимает, как устроена эта система.","de":"Nur wenige Menschen verstehen, wie das System funktioniert."}},
    {"t":"a few","pat":"a few people (+ plural)","ru":"несколько: немного, но есть","de":"ein paar, einige","ex":{"t":"We stayed for a few days.","ru":"Мы остались на несколько дней.","de":"Wir blieben ein paar Tage."}},
    {"t":"little","pat":"little time (+ uncountable)","ru":"мало, с неисчисляемыми: почти нет","de":"wenig, bei nicht zählbaren Wörtern: kaum etwas","ex":{"t":"There is little hope of finding them alive.","ru":"Мало надежды найти их живыми.","de":"Es gibt wenig Hoffnung, sie lebend zu finden."}},
    {"t":"a little","pat":"a little milk (+ uncountable)","ru":"немного, с неисчисляемыми","de":"ein bisschen, bei nicht zählbaren Wörtern","ex":{"t":"Add a little salt to the soup.","ru":"Добавьте в суп немного соли.","de":"Geben Sie ein wenig Salz in die Suppe."}}
  ], gaps: [
    {"t":"I've got ____ tickets left. Would you like one?","options":["few","a few","little","a little"],"answer":1,"ru":"У меня осталось несколько билетов. Хочешь один?","de":"Ich habe noch ein paar Karten übrig. Möchtest du eine?"},
    {"t":"The village is so remote that very ____ tourists ever get there.","options":["few","a few","little","a little"],"answer":0,"ru":"Деревня такая отдалённая, что туристы почти никогда туда не добираются.","de":"Das Dorf liegt so abgelegen, dass nur sehr wenige Touristen dorthin kommen."},
    {"t":"Can I have ____ sugar in my tea, please?","options":["few","a few","little","a little"],"answer":3,"ru":"Можно мне немного сахара в чай?","de":"Kann ich bitte ein bisschen Zucker in den Tee haben?"}
  ] },
  { id: "sim-yet", level: "B1", words: [
    {"t":"already","pat":"have already done something","ru":"уже: раньше, чем ожидали. Обычно в утверждениях","de":"schon: früher als erwartet. Meist in Aussagen","ex":{"t":"I've already seen this film.","ru":"Я уже видел этот фильм.","de":"Ich habe diesen Film schon gesehen."}},
    {"t":"yet","pat":"not … yet; Have you … yet?","ru":"ещё (не), уже? В отрицаниях и вопросах, в конце предложения","de":"noch (nicht), schon? In Verneinungen und Fragen, am Satzende","ex":{"t":"I haven't finished yet.","ru":"Я ещё не закончил.","de":"Ich bin noch nicht fertig."}},
    {"t":"still","pat":"be still doing something","ru":"всё ещё: продолжается","de":"immer noch: es dauert an","ex":{"t":"She's still asleep.","ru":"Она всё ещё спит.","de":"Sie schläft immer noch."}}
  ], gaps: [
    {"t":"Are you ____ living with your parents, or have you moved out?","options":["already","still","yet"],"answer":1,"ru":"Ты всё ещё живёшь с родителями или уже съехал?","de":"Wohnst du immer noch bei deinen Eltern oder bist du schon ausgezogen?"},
    {"t":"Has the postman been ____? I'm expecting a parcel.","options":["still","yet"],"answer":1,"ru":"Почтальон уже приходил? Я жду посылку.","de":"War der Briefträger schon da? Ich erwarte ein Paket."},
    {"t":"Don't cook for me, I've ____ eaten.","options":["already","still","yet"],"answer":0,"ru":"Не готовь на меня, я уже поел.","de":"Koch nicht für mich mit, ich habe schon gegessen."}
  ] },
  { id: "sim-prevent", level: "B2", words: [
    {"t":"prevent","id":"en:w5:prevent","pat":"prevent something; prevent somebody from doing something","ru":"предотвратить, помешать","de":"verhindern","ex":{"t":"A helmet can prevent serious injuries.","ru":"Шлем может предотвратить серьёзные травмы.","de":"Ein Helm kann schwere Verletzungen verhindern."}},
    {"t":"avoid","id":"en:avoid:v:main","pat":"avoid something; avoid doing something","ru":"избегать; стараться не делать","de":"vermeiden, aus dem Weg gehen","ex":{"t":"Try to avoid driving in the rush hour.","ru":"Старайтесь не ездить в час пик.","de":"Versuchen Sie, nicht im Berufsverkehr zu fahren."}},
    {"t":"protect","id":"en:protect:v:main","pat":"protect somebody from / against something","ru":"защищать от чего-то","de":"schützen","ex":{"t":"Sun cream protects your skin from burning.","ru":"Солнцезащитный крем защищает кожу от ожогов.","de":"Sonnencreme schützt die Haut vor Sonnenbrand."}}
  ], gaps: [
    {"t":"A fallen tree ____ us from leaving the village.","options":["prevented","avoided","protected"],"answer":0,"ru":"Упавшее дерево не дало нам выехать из деревни.","de":"Ein umgestürzter Baum hinderte uns daran, das Dorf zu verlassen."},
    {"t":"He's been ____ me ever since he borrowed that money.","options":["preventing","avoiding","protecting"],"answer":1,"ru":"Он избегает меня с тех пор, как занял эти деньги.","de":"Er geht mir aus dem Weg, seit er sich das Geld geliehen hat."},
    {"t":"The walls were built to ____ the town against attack.","options":["prevent","avoid","protect"],"answer":2,"ru":"Стены построили, чтобы защитить город от нападения.","de":"Die Mauern wurden gebaut, um die Stadt vor Angriffen zu schützen."}
  ] },
  { id: "sim-refuse", level: "B2", words: [
    {"t":"refuse","id":"en:w5:refuse","pat":"refuse to do something; refuse an offer","ru":"отказаться что-то сделать или принять","de":"sich weigern, etwas ablehnen","ex":{"t":"He refused to answer my question.","ru":"Он отказался отвечать на мой вопрос.","de":"Er weigerte sich, meine Frage zu beantworten."}},
    {"t":"deny","id":"en:w5:deny","pat":"deny something; deny doing something","ru":"отрицать: сказать, что это неправда","de":"leugnen, abstreiten","ex":{"t":"She denied taking the money.","ru":"Она отрицала, что взяла деньги.","de":"Sie bestritt, das Geld genommen zu haben."}},
    {"t":"reject","id":"en:w5:reject","pat":"reject a plan / an application","ru":"отвергнуть идею, заявку, кандидата","de":"einen Vorschlag, Antrag oder Bewerber ablehnen","ex":{"t":"Her novel was rejected by ten publishers.","ru":"Её роман отвергли десять издательств.","de":"Ihr Roman wurde von zehn Verlagen abgelehnt."}}
  ], gaps: [
    {"t":"The horse ____ to jump over the fence.","options":["refused","denied","rejected"],"answer":0,"ru":"Лошадь отказалась прыгать через забор.","de":"Das Pferd weigerte sich, über den Zaun zu springen."},
    {"t":"The minister ____ that he had known about the problem.","options":["refused","denied","rejected"],"answer":1,"ru":"Министр отрицал, что знал о проблеме.","de":"Der Minister bestritt, von dem Problem gewusst zu haben."},
    {"t":"Members voted 60 to 12 to ____ the plan.","options":["deny","reject"],"answer":1,"ru":"Участники собрания отвергли план 60 голосами против 12.","de":"Die Mitglieder lehnten den Plan mit 60 zu 12 Stimmen ab."}
  ] },
  { id: "sim-accept", level: "B1", words: [
    {"t":"accept","pat":"accept an offer / an invitation / the fact","ru":"принять: подарок, приглашение, факт","de":"etwas annehmen, akzeptieren","ex":{"t":"I was happy to accept the invitation.","ru":"Я с радостью принял приглашение.","de":"Ich habe die Einladung gern angenommen."}},
    {"t":"agree","id":"en:agree:v:main","pat":"agree to do something; agree with somebody","ru":"согласиться; быть того же мнения","de":"zustimmen, einverstanden sein; sich bereit erklären","ex":{"t":"I agree with you completely.","ru":"Я полностью с тобой согласен.","de":"Ich bin ganz deiner Meinung."}},
    {"t":"admit","pat":"admit (doing) something","ru":"признать неприятную правду","de":"etwas Unangenehmes zugeben","ex":{"t":"He admitted that he had lied.","ru":"Он признал, что солгал.","de":"Er gab zu, dass er gelogen hatte."}}
  ], gaps: [
    {"t":"My boss finally ____ to give me a day off.","options":["accepted","agreed","admitted"],"answer":1,"ru":"Начальник наконец согласился дать мне выходной.","de":"Mein Chef war endlich bereit, mir einen Tag freizugeben."},
    {"t":"The driver ____ falling asleep at the wheel.","options":["accepted","agreed","admitted"],"answer":2,"ru":"Водитель признался, что заснул за рулём.","de":"Der Fahrer gab zu, am Steuer eingeschlafen zu sein."},
    {"t":"Please ____ our apologies for the delay.","options":["accept","agree","admit"],"answer":0,"ru":"Примите, пожалуйста, наши извинения за задержку.","de":"Bitte entschuldigen Sie die Verspätung."}
  ] },
  { id: "sim-recipe", level: "B1", words: [
    {"t":"recipe","id":"en:more:recipe","pat":"a recipe for something","ru":"кулинарный рецепт","de":"Kochrezept","ex":{"t":"Can you give me the recipe for this soup?","ru":"Дашь мне рецепт этого супа?","de":"Gibst du mir das Rezept für diese Suppe?"}},
    {"t":"prescription","id":"en:prescription:n:main","pat":"a prescription for something","ru":"рецепт от врача","de":"Rezept vom Arzt","ex":{"t":"You can't buy this medicine without a prescription.","ru":"Это лекарство нельзя купить без рецепта.","de":"Dieses Medikament bekommt man nicht ohne Rezept."}},
    {"t":"receipt","id":"en:receipt:n:main","pat":"a receipt for something","ru":"чек: доказательство оплаты","de":"Kassenbon, Quittung","ex":{"t":"Keep the receipt in case you want to return the shoes.","ru":"Сохрани чек на случай, если захочешь вернуть туфли.","de":"Heb den Kassenbon auf, falls du die Schuhe zurückgeben willst."}}
  ], gaps: [
    {"t":"The doctor wrote me a ____ for stronger tablets.","options":["recipe","prescription","receipt"],"answer":1,"ru":"Врач выписал мне рецепт на более сильные таблетки.","de":"Der Arzt hat mir stärkere Tabletten verschrieben."},
    {"t":"I can't claim the taxi on expenses because I forgot to ask for a ____.","options":["recipe","prescription","receipt"],"answer":2,"ru":"Я не могу включить такси в расходы, потому что забыл попросить чек.","de":"Ich kann das Taxi nicht abrechnen, weil ich vergessen habe, nach einer Quittung zu fragen."},
    {"t":"I followed the ____ exactly, but the cake didn't rise.","options":["recipe","prescription","receipt"],"answer":0,"ru":"Я точно следовал рецепту, но пирог не поднялся.","de":"Ich habe mich genau an das Rezept gehalten, aber der Kuchen ist nicht aufgegangen."}
  ] },
  { id: "sim-fare", level: "B2", words: [
    {"t":"fare","id":"en:fare:n:main","pat":"bus / train / taxi fare","ru":"плата за проезд","de":"Fahrpreis","ex":{"t":"Train fares have gone up again.","ru":"Билеты на поезд снова подорожали.","de":"Die Fahrpreise bei der Bahn sind wieder gestiegen."}},
    {"t":"fee","id":"en:more:fee","pat":"school / entrance / legal fees","ru":"плата за услугу специалиста, учёбу, вход","de":"Gebühr, Honorar für Dienste, Schule, Eintritt","ex":{"t":"The lawyer's fees were enormous.","ru":"Гонорар адвоката был огромным.","de":"Das Anwaltshonorar war enorm."}},
    {"t":"fine","id":"en:d23:fine","pat":"a fine for something; pay a fine","ru":"штраф","de":"Geldstrafe, Bußgeld","ex":{"t":"I got a £70 fine for parking on a yellow line.","ru":"Я получил штраф в 70 фунтов за парковку на жёлтой линии.","de":"Ich bekam ein Bußgeld von 70 Pfund, weil ich im Parkverbot stand."}}
  ], gaps: [
    {"t":"The judge ordered him to pay a £500 ____ for dangerous driving.","options":["fare","fee","fine"],"answer":2,"ru":"Судья обязал его заплатить штраф в 500 фунтов за опасное вождение.","de":"Der Richter verurteilte ihn wegen gefährlichen Fahrens zu einer Geldstrafe von 500 Pfund."},
    {"t":"Many students take out a loan to pay their university ____.","options":["fares","fees","fines"],"answer":1,"ru":"Многие студенты берут кредит, чтобы оплатить учёбу в университете.","de":"Viele Studierende nehmen einen Kredit auf, um die Studiengebühren zu bezahlen."},
    {"t":"Have you got enough change for the bus ____?","options":["fare","fee","fine"],"answer":0,"ru":"У тебя хватит мелочи на автобус?","de":"Hast du genug Kleingeld für den Bus?"}
  ] },
  { id: "sim-opportunity", level: "B2", words: [
    {"t":"opportunity","id":"en:opportunity:n:main","pat":"an opportunity to do something","ru":"возможность, удобный случай сделать что-то хорошее","de":"gute Gelegenheit, etwas zu tun","ex":{"t":"Studying abroad is a great opportunity.","ru":"Учёба за границей даёт отличные возможности.","de":"Ein Auslandsstudium ist eine tolle Gelegenheit."}},
    {"t":"possibility","id":"en:possibility:n:main","pat":"a possibility of something / that …","ru":"вероятность, один из вариантов. Обычно не с to do","de":"Möglichkeit: etwas könnte passieren. Meist nicht mit to do","ex":{"t":"There's a possibility of snow tonight.","ru":"Ночью возможен снег.","de":"Heute Nacht ist Schnee möglich."}},
    {"t":"ability","id":"en:w5:ability","pat":"the ability to do something","ru":"способность, умение","de":"Fähigkeit","ex":{"t":"Her ability to stay calm is remarkable.","ru":"Её способность сохранять спокойствие поразительна.","de":"Ihre Fähigkeit, ruhig zu bleiben, ist bemerkenswert."}}
  ], gaps: [
    {"t":"Don't miss this ____ to see the band live!","options":["opportunity","possibility","ability"],"answer":0,"ru":"Не упусти эту возможность увидеть группу вживую!","de":"Verpass nicht diese Gelegenheit, die Band live zu sehen!"},
    {"t":"The police haven't ruled out the ____ of murder.","options":["opportunity","possibility","ability"],"answer":1,"ru":"Полиция не исключает возможности убийства.","de":"Die Polizei schließt die Möglichkeit eines Mordes nicht aus."},
    {"t":"Some snakes have the ____ to see heat.","options":["opportunity","possibility","ability"],"answer":2,"ru":"Некоторые змеи обладают способностью видеть тепло.","de":"Manche Schlangen haben die Fähigkeit, Wärme zu sehen."}
  ] },
  { id: "sim-reason", level: "B2", words: [
    {"t":"reason","id":"en:w5:reason","pat":"the reason for something / why …","ru":"причина как объяснение, довод","de":"der Grund, die Erklärung","ex":{"t":"What was the reason for your visit?","ru":"Какова была причина вашего визита?","de":"Was war der Grund für Ihren Besuch?"}},
    {"t":"cause","id":"en:w5:cause","pat":"the cause of something","ru":"то, что вызвало событие. С предлогом of","de":"die Ursache. Mit of","ex":{"t":"The cause of the fire is unknown.","ru":"Причина пожара неизвестна.","de":"Die Ursache des Brandes ist unbekannt."}},
    {"t":"excuse","pat":"an excuse for something; make excuses","ru":"отговорка, оправдание","de":"Ausrede, Entschuldigung","ex":{"t":"Stop making excuses and do your homework!","ru":"Хватит искать отговорки, делай уроки!","de":"Hör auf, Ausreden zu suchen, und mach deine Hausaufgaben!"}}
  ], gaps: [
    {"t":"Smoking is a major ____ of lung cancer.","options":["reason","cause","excuse"],"answer":1,"ru":"Курение является одной из главных причин рака лёгких.","de":"Rauchen ist eine Hauptursache für Lungenkrebs."},
    {"t":"The ____ why I'm calling is that I've lost my card.","options":["reason","cause","excuse"],"answer":0,"ru":"Я звоню потому, что потерял карту.","de":"Ich rufe an, weil ich meine Karte verloren habe."},
    {"t":"\"The dog ate my homework\" is the oldest ____ in the book, and no teacher believes it.","options":["reason","cause","excuse"],"answer":2,"ru":"«Собака съела мою домашнюю работу» считается самой старой отговоркой на свете, и ни один учитель ей не верит.","de":"„Der Hund hat meine Hausaufgaben gefressen“ ist die älteste Ausrede der Welt, und kein Lehrer glaubt sie."}
  ] },
  { id: "sim-wear", level: "B1", words: [
    {"t":"wear","id":"en:vf4:wear","pat":"wear something","ru":"быть одетым во что-то, носить","de":"anhaben, tragen","ex":{"t":"She was wearing a red coat.","ru":"На ней было красное пальто.","de":"Sie trug einen roten Mantel."}},
    {"t":"put on","id":"en:vf:put-on","pat":"put something on","ru":"надеть: само действие","de":"anziehen: die Handlung","ex":{"t":"Put your shoes on, we're leaving.","ru":"Обувайся, мы выходим.","de":"Zieh deine Schuhe an, wir gehen."}},
    {"t":"get dressed","pat":"get dressed","ru":"одеться. Без дополнения","de":"sich anziehen. Ohne Objekt","ex":{"t":"I had a shower and got dressed.","ru":"Я принял душ и оделся.","de":"Ich habe geduscht und mich angezogen."}}
  ], gaps: [
    {"t":"He has ____ glasses since he was five.","options":["worn","put on","got dressed"],"answer":0,"ru":"Он носит очки с пяти лет.","de":"Er trägt seit seinem fünften Lebensjahr eine Brille."},
    {"t":"Hurry up and ____, your taxi's here!","options":["wear","put on","get dressed"],"answer":2,"ru":"Скорее одевайся, твоё такси приехало!","de":"Beeil dich und zieh dich an, dein Taxi ist da!"},
    {"t":"Suddenly he stood up, ____ his hat and walked out.","options":["wore","put on","got dressed"],"answer":1,"ru":"Вдруг он встал, надел шляпу и вышел.","de":"Plötzlich stand er auf, setzte seinen Hut auf und ging hinaus."}
  ] },
  { id: "sim-expect", level: "B1", words: [
    {"t":"expect","pat":"expect something; expect somebody to do something","ru":"ожидать: думать, что это случится","de":"erwarten, damit rechnen","ex":{"t":"I didn't expect the exam to be so hard.","ru":"Я не ожидал, что экзамен будет таким трудным.","de":"Ich hatte nicht erwartet, dass die Prüfung so schwer wird."}},
    {"t":"wait for","pat":"wait for somebody / something","ru":"ждать, оставаясь на месте","de":"warten","ex":{"t":"I'll wait for you outside the cinema.","ru":"Я подожду тебя у кинотеатра.","de":"Ich warte vor dem Kino auf dich."}},
    {"t":"look forward to","id":"en:vf:look-forward-to","pat":"look forward to something / doing something","ru":"ждать с радостью. После to форма -ing","de":"sich auf etwas freuen. Nach to steht die -ing-Form","ex":{"t":"I look forward to hearing from you.","ru":"С нетерпением жду вашего ответа.","de":"Ich freue mich darauf, von Ihnen zu hören."}}
  ], gaps: [
    {"t":"We sat in the car and ____ the rain to stop.","options":["expected","waited for","looked forward to"],"answer":1,"ru":"Мы сидели в машине и ждали, когда закончится дождь.","de":"Wir saßen im Auto und warteten, dass der Regen aufhört."},
    {"t":"The kids are so excited. They're really ____ going to the zoo.","options":["expecting","waiting for","looking forward to"],"answer":2,"ru":"Дети в восторге. Они очень ждут похода в зоопарк.","de":"Die Kinder sind ganz aufgeregt. Sie freuen sich sehr auf den Zoobesuch."},
    {"t":"Economists ____ prices to fall next year.","options":["expect","wait for","look forward to"],"answer":0,"ru":"Экономисты ожидают, что в следующем году цены упадут.","de":"Ökonomen erwarten, dass die Preise nächstes Jahr fallen."}
  ] },
  { id: "sim-hope", level: "B1", words: [
    {"t":"hope","pat":"hope (that) …; hope to do something","ru":"надеяться: это возможно","de":"hoffen: es ist möglich","ex":{"t":"I hope you feel better soon.","ru":"Надеюсь, тебе скоро станет лучше.","de":"Ich hoffe, es geht dir bald besser."}},
    {"t":"wish","pat":"wish + past; wish somebody something","ru":"жалеть, что это не так (с прошедшим временем); пожелать","de":"sich wünschen, dass es anders wäre (mit Vergangenheitsform); jemandem etwas wünschen","ex":{"t":"I wish I had more time.","ru":"Жаль, что у меня мало времени.","de":"Ich wünschte, ich hätte mehr Zeit."}}
  ], gaps: [
    {"t":"I ____ I knew the answer, but I don't.","options":["hope","wish"],"answer":1,"ru":"Хотел бы я знать ответ, но не знаю.","de":"Ich wünschte, ich wüsste die Antwort, aber ich weiß sie nicht."},
    {"t":"We ____ the weather will be fine on Saturday.","options":["hope","wish"],"answer":0,"ru":"Мы надеемся, что в субботу будет хорошая погода.","de":"Wir hoffen, dass am Samstag schönes Wetter ist."},
    {"t":"They called to ____ me a happy birthday.","options":["hope","wish"],"answer":1,"ru":"Они позвонили поздравить меня с днём рождения.","de":"Sie riefen an, um mir zum Geburtstag zu gratulieren."}
  ] },
  { id: "sim-discover", level: "B2", words: [
    {"t":"discover","pat":"discover something","ru":"открыть то, что уже существовало","de":"etwas entdecken, das es schon gab","ex":{"t":"Fleming discovered penicillin in 1928.","ru":"Флеминг открыл пенициллин в 1928 году.","de":"Fleming entdeckte 1928 das Penicillin."}},
    {"t":"invent","pat":"invent something","ru":"изобрести новое; выдумать","de":"etwas Neues erfinden; ausdenken","ex":{"t":"Who invented the bicycle?","ru":"Кто изобрёл велосипед?","de":"Wer hat das Fahrrad erfunden?"}},
    {"t":"find out","id":"en:find-out:phr:main","pat":"find out something / who / when …","ru":"выяснить, узнать информацию","de":"herausfinden, in Erfahrung bringen","ex":{"t":"Can you find out what time the train leaves?","ru":"Можешь узнать, во сколько отправляется поезд?","de":"Kannst du herausfinden, wann der Zug fährt?"}}
  ], gaps: [
    {"t":"Two amateur divers have ____ a wreck off the Cornish coast.","options":["discovered","invented"],"answer":0,"ru":"Два дайвера-любителя обнаружили у берегов Корнуолла затонувшее судно.","de":"Zwei Hobbytaucher haben vor der Küste Cornwalls ein Wrack entdeckt."},
    {"t":"He ____ an excuse to leave early.","options":["discovered","invented","found out"],"answer":1,"ru":"Он придумал предлог, чтобы уйти пораньше.","de":"Er erfand eine Ausrede, um früher zu gehen."},
    {"t":"Call the clinic and ____ whether they're open on Saturday.","options":["invent","find out"],"answer":1,"ru":"Позвони в клинику и узнай, открыты ли они в субботу.","de":"Ruf in der Praxis an und finde heraus, ob sie samstags geöffnet hat."}
  ] },
  { id: "sim-check", level: "B2", words: [
    {"t":"check","id":"en:x27:vf:check","pat":"check something; check that …","ru":"проверить, всё ли в порядке","de":"überprüfen, ob alles stimmt","ex":{"t":"Check your answers before you hand in the test.","ru":"Проверь ответы, прежде чем сдать тест.","de":"Überprüfe deine Antworten, bevor du den Test abgibst."}},
    {"t":"control","pat":"control something / somebody","ru":"управлять, держать под контролем (не «проверять»)","de":"steuern, beherrschen (nicht „kontrollieren“ im Sinn von prüfen)","ex":{"t":"This lever controls the speed.","ru":"Этот рычаг регулирует скорость.","de":"Dieser Hebel regelt die Geschwindigkeit."}},
    {"t":"test","pat":"test something / somebody (on something)","ru":"испытать, проверить знания или работу","de":"testen, ausprobieren, abfragen","ex":{"t":"The new drug was tested on 500 volunteers.","ru":"Новое лекарство испытали на 500 добровольцах.","de":"Das neue Medikament wurde an 500 Freiwilligen getestet."}}
  ], gaps: [
    {"t":"A guard came through the train to ____ our tickets.","options":["check","control"],"answer":0,"ru":"По поезду прошёл проводник и проверил наши билеты.","de":"Ein Schaffner kam durch den Zug, um unsere Fahrkarten zu kontrollieren."},
    {"t":"The teacher couldn't ____ the class; the children were running everywhere.","options":["check","control"],"answer":1,"ru":"Учитель не мог справиться с классом: дети бегали повсюду.","de":"Der Lehrer hatte die Klasse nicht im Griff; die Kinder rannten überall herum."},
    {"t":"Could you ____ whether I locked the back door?","options":["control","check"],"answer":1,"ru":"Можешь проверить, запер ли я заднюю дверь?","de":"Kannst du nachsehen, ob ich die Hintertür abgeschlossen habe?"}
  ] },
  { id: "sim-realise", level: "B2", words: [
    {"t":"realise","id":"en:d23:realise","pat":"realise something / that …","ru":"понять, осознать","de":"begreifen, sich bewusst werden","ex":{"t":"I suddenly realised that I was on the wrong bus.","ru":"Я вдруг понял, что еду не на том автобусе.","de":"Plötzlich wurde mir klar, dass ich im falschen Bus saß."}},
    {"t":"notice","id":"en:d23:notice","pat":"notice something / somebody","ru":"заметить глазами или другими чувствами","de":"bemerken, mit den Sinnen wahrnehmen","ex":{"t":"Did you notice her new haircut?","ru":"Ты заметил её новую стрижку?","de":"Hast du ihre neue Frisur bemerkt?"}},
    {"t":"recognise","pat":"recognise somebody / something","ru":"узнать того, кого знаешь","de":"wiedererkennen","ex":{"t":"I didn't recognise you with a beard.","ru":"Я не узнал тебя с бородой.","de":"Mit Bart habe ich dich nicht erkannt."}}
  ], gaps: [
    {"t":"I hadn't seen Tom for twenty years, but I ____ his voice at once.","options":["realised","recognised"],"answer":1,"ru":"Я не видел Тома двадцать лет, но сразу узнал его голос.","de":"Ich hatte Tom zwanzig Jahre nicht gesehen, aber seine Stimme erkannte ich sofort."},
    {"t":"I'm so sorry! I didn't ____ you were asleep.","options":["realise","recognise"],"answer":0,"ru":"Прости, пожалуйста! Я не понял, что ты спишь.","de":"Tut mir so leid! Mir war nicht klar, dass du schläfst."},
    {"t":"He crept out of the room so quietly that nobody ____ him.","options":["realised","noticed","recognised"],"answer":1,"ru":"Он выскользнул из комнаты так тихо, что никто его не заметил.","de":"Er schlich so leise aus dem Zimmer, dass ihn niemand bemerkte."}
  ] },
  { id: "sim-let", level: "B1", words: [
    {"t":"let","id":"en:vf:let","pat":"let somebody do something","ru":"разрешать, давать. Без to","de":"lassen, erlauben. Ohne to","ex":{"t":"My parents let me stay up late.","ru":"Родители разрешают мне поздно ложиться.","de":"Meine Eltern lassen mich lange aufbleiben."}},
    {"t":"allow","pat":"allow somebody to do something; be allowed to","ru":"разрешать. С to; чаще официально","de":"erlauben. Mit to; oft förmlicher","ex":{"t":"You aren't allowed to park here.","ru":"Здесь нельзя парковаться.","de":"Hier darf man nicht parken."}},
    {"t":"make","id":"en:vf:make","pat":"make somebody do something","ru":"заставить. Без to","de":"jemanden zwingen oder dazu bringen, etwas zu tun. Ohne to","ex":{"t":"The film made me cry.","ru":"Фильм заставил меня плакать.","de":"Der Film hat mich zum Weinen gebracht."}}
  ], gaps: [
    {"t":"Smoking is not ____ anywhere in the building.","options":["let","allowed","made"],"answer":1,"ru":"Курить запрещено во всём здании.","de":"Im ganzen Gebäude ist Rauchen nicht erlaubt."},
    {"t":"I didn't want to apologise, but Mum ____ me do it.","options":["let","allowed","made"],"answer":2,"ru":"Я не хотел извиняться, но мама меня заставила.","de":"Ich wollte mich nicht entschuldigen, aber Mama hat mich dazu gezwungen."},
    {"t":"Please ____ me help you with those bags.","options":["let","allow"],"answer":0,"ru":"Давайте я помогу вам с сумками.","de":"Lassen Sie mich Ihnen mit den Taschen helfen."}
  ] },
  { id: "sim-fit", level: "B2", words: [
    {"t":"fit","id":"en:w7:fit","pat":"fit somebody","ru":"подходить по размеру","de":"passen: die Größe stimmt","ex":{"t":"These jeans don't fit me any more.","ru":"Эти джинсы мне больше не по размеру.","de":"Diese Jeans passt mir nicht mehr."}},
    {"t":"suit","id":"en:w7:suit","pat":"suit somebody","ru":"идти, быть к лицу; быть удобным (о времени)","de":"jemandem stehen; jemandem recht sein (Termin)","ex":{"t":"That colour really suits you.","ru":"Этот цвет тебе очень идёт.","de":"Die Farbe steht dir wirklich gut."}},
    {"t":"match","id":"en:w7:match","pat":"match something","ru":"сочетаться с другой вещью","de":"zu etwas anderem passen (Farbe, Muster)","ex":{"t":"The curtains match the carpet.","ru":"Шторы сочетаются с ковром.","de":"Die Vorhänge passen zum Teppich."}}
  ], gaps: [
    {"t":"The jacket is lovely, but it doesn't ____ me: the sleeves are too short.","options":["fit","suit","match"],"answer":0,"ru":"Пиджак красивый, но не по размеру: рукава коротки.","de":"Das Jackett ist schön, aber es passt mir nicht: Die Ärmel sind zu kurz."},
    {"t":"Would Tuesday at ten ____ you?","options":["fit","suit","match"],"answer":1,"ru":"Вам подойдёт вторник в десять?","de":"Würde Ihnen Dienstag um zehn passen?"},
    {"t":"You can't go out like that, your socks don't ____! One is blue and one is green.","options":["fit","suit","match"],"answer":2,"ru":"Нельзя так выходить, у тебя носки разные! Один синий, другой зелёный.","de":"So kannst du nicht rausgehen, deine Socken passen nicht zusammen! Eine ist blau, eine grün."}
  ] },
  { id: "sim-actually", level: "B1", words: [
    {"t":"actually","id":"en:d23:actually","pat":"Actually, …","ru":"на самом деле, вообще-то","de":"eigentlich, tatsächlich (nicht „aktuell“)","ex":{"t":"He looks young, but he's actually fifty.","ru":"Он выглядит молодо, но на самом деле ему пятьдесят.","de":"Er sieht jung aus, ist aber tatsächlich fünfzig."}},
    {"t":"currently","id":"en:d23:currently","pat":"be currently doing something","ru":"сейчас, в данный момент","de":"zurzeit, aktuell","ex":{"t":"She is currently working on a new album.","ru":"Сейчас она работает над новым альбомом.","de":"Sie arbeitet zurzeit an einem neuen Album."}},
    {"t":"eventually","id":"en:d23:eventually","pat":"eventually + past","ru":"в конце концов, спустя долгое время (не «возможно»)","de":"schließlich, am Ende (nicht „eventuell“)","ex":{"t":"It took three hours, but we eventually found the house.","ru":"Это заняло три часа, но в итоге мы нашли дом.","de":"Es dauerte drei Stunden, aber schließlich fanden wir das Haus."}},
    {"t":"possibly","id":"en:possibly:adv:main","pat":"could possibly; possibly","ru":"возможно","de":"möglicherweise, eventuell","ex":{"t":"This is possibly the best pizza in town.","ru":"Это, возможно, лучшая пицца в городе.","de":"Das ist möglicherweise die beste Pizza der Stadt."}}
  ], gaps: [
    {"t":"After months of searching, he ____ got a job.","options":["currently","eventually"],"answer":1,"ru":"После нескольких месяцев поисков он в конце концов нашёл работу.","de":"Nach monatelanger Suche fand er schließlich eine Stelle."},
    {"t":"The lift is ____ out of order. Please use the stairs today.","options":["currently","eventually"],"answer":0,"ru":"Лифт в данный момент не работает. Пользуйтесь сегодня лестницей.","de":"Der Aufzug ist zurzeit außer Betrieb. Bitte benutzen Sie heute die Treppe."},
    {"t":"\"How was Paris?\" \"____, we didn't go. Ben was ill.\"","options":["Actually","Currently","Eventually"],"answer":0,"ru":"«Как Париж?» «Вообще-то мы не поехали. Бен заболел».","de":"„Wie war Paris?“ – „Wir sind dann doch nicht gefahren. Ben war krank.“"}
  ] },
  { id: "sim-alone", level: "B1", words: [
    {"t":"alone","pat":"be / live alone","ru":"один, без других: факт, не чувство","de":"allein: ohne andere, eine Tatsache","ex":{"t":"He lives alone in a small flat.","ru":"Он живёт один в маленькой квартире.","de":"Er wohnt allein in einer kleinen Wohnung."}},
    {"t":"lonely","id":"en:more2:lonely","pat":"feel lonely; a lonely man","ru":"одинокий: грустно без людей","de":"einsam: traurig, weil man allein ist","ex":{"t":"I felt lonely when I first moved to London.","ru":"Мне было одиноко, когда я только переехал в Лондон.","de":"Ich fühlte mich einsam, als ich gerade nach London gezogen war."}}
  ], gaps: [
    {"t":"The old widow was an unhappy, ____ woman who longed for company.","options":["alone","lonely"],"answer":1,"ru":"Старая вдова была несчастной, одинокой женщиной и тосковала по общению.","de":"Die alte Witwe war eine unglückliche, einsame Frau, die sich nach Gesellschaft sehnte."},
    {"t":"I don't mind working ____. In fact, I prefer it.","options":["alone","lonely"],"answer":0,"ru":"Я не против работать один. Мне так даже больше нравится.","de":"Es macht mir nichts aus, allein zu arbeiten. Es ist mir sogar lieber."},
    {"t":"He has no friends in the city, and in the evenings he gets very ____.","options":["alone","lonely"],"answer":1,"ru":"У него нет друзей в городе, и по вечерам ему становится очень одиноко.","de":"Er hat keine Freunde in der Stadt, und abends fühlt er sich sehr einsam."}
  ] },
  { id: "sim-hard", level: "B1", words: [
    {"t":"hard","pat":"work hard","ru":"усердно, сильно; твёрдый, трудный","de":"hart, fleißig, stark","ex":{"t":"She works hard and deserves a holiday.","ru":"Она много работает и заслуживает отпуска.","de":"Sie arbeitet hart und hat Urlaub verdient."}},
    {"t":"hardly","id":"en:d23:hardly","pat":"hardly any; can hardly …","ru":"едва, почти не","de":"kaum","ex":{"t":"I hardly know my neighbours.","ru":"Я почти не знаю своих соседей.","de":"Ich kenne meine Nachbarn kaum."}}
  ], gaps: [
    {"t":"It was raining so ____ that we had to stop the car.","options":["hard","hardly"],"answer":0,"ru":"Дождь лил так сильно, что нам пришлось остановить машину.","de":"Es regnete so stark, dass wir anhalten mussten."},
    {"t":"Speak up! I can ____ hear you.","options":["hard","hardly"],"answer":1,"ru":"Говори громче! Я тебя едва слышу.","de":"Sprich lauter! Ich kann dich kaum hören."},
    {"t":"There's ____ any milk left, just enough for one cup of tea.","options":["hard","hardly"],"answer":1,"ru":"Молока почти не осталось, хватит только на одну чашку чая.","de":"Es ist kaum noch Milch da, gerade genug für eine Tasse Tee."}
  ] },
  { id: "sim-lately", level: "B1", words: [
    {"t":"late","pat":"arrive late","ru":"поздно, с опозданием","de":"spät, verspätet","ex":{"t":"Sorry I'm late!","ru":"Извините за опоздание!","de":"Entschuldigung, dass ich zu spät komme!"}},
    {"t":"lately","id":"en:w5:lately","pat":"have done something lately","ru":"в последнее время. Обычно с Present Perfect","de":"in letzter Zeit. Meist mit Present Perfect","ex":{"t":"I've been sleeping badly lately.","ru":"В последнее время я плохо сплю.","de":"In letzter Zeit schlafe ich schlecht."}},
    {"t":"later","pat":"two days later; later (on)","ru":"позже, потом","de":"später","ex":{"t":"I'll call you back later.","ru":"Я перезвоню тебе позже.","de":"Ich rufe dich später zurück."}}
  ], gaps: [
    {"t":"Have you seen any good films ____?","options":["late","lately","later"],"answer":1,"ru":"Ты смотрел в последнее время хорошие фильмы?","de":"Hast du in letzter Zeit gute Filme gesehen?"},
    {"t":"They married in May, and three months ____ they had split up.","options":["late","lately","later"],"answer":2,"ru":"Они поженились в мае, а спустя три месяца уже расстались.","de":"Sie heirateten im Mai, und drei Monate später hatten sie sich schon getrennt."},
    {"t":"The bus came twenty minutes ____, so I missed my interview.","options":["late","lately"],"answer":0,"ru":"Автобус опоздал на двадцать минут, и я пропустил собеседование.","de":"Der Bus kam zwanzig Minuten zu spät, deshalb habe ich mein Vorstellungsgespräch verpasst."}
  ] },
  { id: "sim-ensure", level: "C1", words: [
    {"t":"ensure","pat":"ensure something / that …","ru":"обеспечить, гарантировать","de":"sicherstellen","ex":{"t":"Please ensure that all windows are closed.","ru":"Убедитесь, пожалуйста, что все окна закрыты.","de":"Bitte stellen Sie sicher, dass alle Fenster geschlossen sind."}},
    {"t":"insure","pat":"insure something (against something)","ru":"застраховать","de":"versichern (bei einer Versicherung)","ex":{"t":"The painting is insured for two million pounds.","ru":"Картина застрахована на два миллиона фунтов.","de":"Das Gemälde ist für zwei Millionen Pfund versichert."}},
    {"t":"assure","pat":"assure somebody that …","ru":"заверить кого-то. Человек обязателен","de":"jemandem etwas versichern, zusichern. Mit Person","ex":{"t":"He assured me that the bill had been paid.","ru":"Он заверил меня, что счёт оплачен.","de":"Er versicherte mir, dass die Rechnung bezahlt sei."}}
  ], gaps: [
    {"t":"I can ____ you that your data is safe with us.","options":["ensure","insure","assure"],"answer":2,"ru":"Могу заверить вас, что ваши данные у нас в безопасности.","de":"Ich kann Ihnen versichern, dass Ihre Daten bei uns sicher sind."},
    {"t":"Is your house ____ against flooding?","options":["ensured","insured","assured"],"answer":1,"ru":"Ваш дом застрахован от наводнения?","de":"Ist Ihr Haus gegen Überschwemmung versichert?"},
    {"t":"Extra staff were hired to ____ that nobody had to queue for long.","options":["ensure","insure","assure"],"answer":0,"ru":"Наняли дополнительных сотрудников, чтобы никому не пришлось долго стоять в очереди.","de":"Es wurde zusätzliches Personal eingestellt, um sicherzustellen, dass niemand lange anstehen musste."}
  ] },
  { id: "sim-imply", level: "C1", words: [
    {"t":"imply","id":"en:d23:imply","pat":"imply something / that … (speaker)","ru":"намекать, подразумевать: это делает говорящий или текст","de":"andeuten: das tut, wer spricht oder schreibt","ex":{"t":"Are you implying that I lied?","ru":"Ты намекаешь, что я солгал?","de":"Willst du damit andeuten, dass ich gelogen habe?"}},
    {"t":"infer","id":"en:d23:infer","pat":"infer something from something (listener)","ru":"сделать вывод: это делает слушатель или читатель","de":"schließen, folgern: das tut, wer zuhört oder liest","ex":{"t":"We can infer from the bones that the animal was young.","ru":"По костям можно заключить, что животное было молодым.","de":"Aus den Knochen kann man schließen, dass das Tier jung war."}}
  ], gaps: [
    {"t":"She didn't say it openly, but her tone ____ that she was disappointed.","options":["implied","inferred"],"answer":0,"ru":"Она не сказала этого прямо, но её тон намекал на разочарование.","de":"Sie sagte es nicht offen, aber ihr Ton ließ durchblicken, dass sie enttäuscht war."},
    {"t":"From his silence I ____ that he disagreed.","options":["implied","inferred"],"answer":1,"ru":"По его молчанию я понял, что он не согласен.","de":"Aus seinem Schweigen schloss ich, dass er anderer Meinung war."},
    {"t":"Readers must ____ the killer's motive from a few small clues.","options":["imply","infer"],"answer":1,"ru":"Читателю приходится угадывать мотив убийцы по нескольким мелким подсказкам.","de":"Die Leser müssen das Motiv des Mörders aus einigen kleinen Hinweisen erschließen."}
  ] },
  { id: "sim-damage", level: "B2", words: [
    {"t":"damage","pat":"damage something; damage to something","ru":"повредить вещь, здоровье, репутацию","de":"Sachen, Gesundheit, Ruf beschädigen","ex":{"t":"The storm damaged hundreds of roofs.","ru":"Буря повредила сотни крыш.","de":"Der Sturm beschädigte Hunderte Dächer."}},
    {"t":"injure","pat":"injure somebody / your leg; be injured in an accident","ru":"травмировать, обычно в аварии или в спорте","de":"verletzen, meist bei Unfall oder Sport","ex":{"t":"Two people were injured in the crash.","ru":"В аварии пострадали два человека.","de":"Bei dem Unfall wurden zwei Menschen verletzt."}},
    {"t":"wound","id":"en:d23:wound","pat":"wound somebody; a bullet wound","ru":"ранить оружием","de":"mit einer Waffe verwunden","ex":{"t":"The soldier was wounded in battle.","ru":"Солдат был ранен в бою.","de":"Der Soldat wurde im Kampf verwundet."}}
  ], gaps: [
    {"t":"The parcel arrived late, and the box was badly ____.","options":["damaged","injured","wounded"],"answer":0,"ru":"Посылка пришла поздно, а коробка была сильно повреждена.","de":"Das Paket kam spät an, und der Karton war stark beschädigt."},
    {"t":"She slipped on the ice and ____ her back.","options":["injured","wounded"],"answer":0,"ru":"Она поскользнулась на льду и травмировала спину.","de":"Sie rutschte auf dem Eis aus und verletzte sich am Rücken."},
    {"t":"The general had been ____ twice by enemy fire.","options":["damaged","wounded"],"answer":1,"ru":"Генерал был дважды ранен вражеским огнём.","de":"Der General war zweimal durch feindliches Feuer verwundet worden."}
  ] },
  { id: "sim-used-to", level: "B2", words: [
    {"t":"used to","pat":"used to do something","ru":"раньше делал или раньше было так, а теперь нет","de":"früher so, heute nicht mehr","ex":{"t":"I used to smoke, but I gave up in 2010.","ru":"Раньше я курил, но бросил в 2010 году.","de":"Früher habe ich geraucht, 2010 habe ich aufgehört."}},
    {"t":"be used to","pat":"be used to something / doing something","ru":"привыкнуть: это уже привычно","de":"an etwas gewöhnt sein","ex":{"t":"I'm used to getting up early.","ru":"Я привык рано вставать.","de":"Ich bin es gewohnt, früh aufzustehen."}},
    {"t":"get used to","pat":"get used to something / doing something","ru":"привыкать: процесс","de":"sich an etwas gewöhnen","ex":{"t":"It took me a year to get used to driving on the left.","ru":"Мне понадобился год, чтобы привыкнуть к левостороннему движению.","de":"Ich habe ein Jahr gebraucht, um mich an den Linksverkehr zu gewöhnen."}}
  ], gaps: [
    {"t":"There ____ be a cinema here before they built the car park.","options":["used to","was used to","got used to"],"answer":0,"ru":"Раньше здесь был кинотеатр, пока не построили парковку.","de":"Hier war früher ein Kino, bevor sie das Parkhaus gebaut haben."},
    {"t":"Don't worry about the noise at night. You'll soon ____ it.","options":["used to","get used to"],"answer":1,"ru":"Не переживай из-за шума по ночам. Ты скоро привыкнешь.","de":"Mach dir keine Sorgen wegen des Lärms in der Nacht. Du gewöhnst dich bald daran."},
    {"t":"She ____ working nights now, after ten years as a nurse.","options":["used to","is used to"],"answer":1,"ru":"Проработав десять лет медсестрой, она уже привыкла к ночным сменам.","de":"Nach zehn Jahren als Krankenschwester ist sie an Nachtschichten gewöhnt."}
  ] },
  { id: "sim-beside", level: "B2", words: [
    {"t":"beside","pat":"beside the bed (+ place)","ru":"рядом с","de":"neben","ex":{"t":"Come and sit beside me.","ru":"Иди сядь рядом со мной.","de":"Setz dich neben mich."}},
    {"t":"besides","id":"en:d23:besides","pat":"besides English, …; Besides, …","ru":"кроме того, помимо","de":"außer, neben; außerdem","ex":{"t":"Besides English, she speaks three other languages.","ru":"Помимо английского, она говорит ещё на трёх языках.","de":"Außer Englisch spricht sie noch drei andere Sprachen."}},
    {"t":"except","pat":"everyone except me","ru":"за исключением","de":"außer, mit Ausnahme von","ex":{"t":"The museum is open every day except Monday.","ru":"Музей открыт ежедневно, кроме понедельника.","de":"Das Museum ist täglich außer montags geöffnet."}}
  ], gaps: [
    {"t":"I don't want to go out. ____, I'm broke.","options":["Beside","Besides","Except"],"answer":1,"ru":"Не хочу никуда идти. К тому же у меня нет денег.","de":"Ich will nicht ausgehen. Außerdem bin ich pleite."},
    {"t":"We walked along the path ____ the river.","options":["beside","besides","except"],"answer":0,"ru":"Мы шли по тропинке вдоль реки.","de":"Wir gingen den Weg am Fluss entlang."},
    {"t":"Everybody passed the test ____ poor Harry, who has to take it again.","options":["beside","except"],"answer":1,"ru":"Тест сдали все, кроме бедняги Гарри, которому придётся пересдавать.","de":"Alle haben den Test bestanden, nur der arme Harry nicht, der ihn wiederholen muss."}
  ] },
  { id: "sim-convince", level: "B2", words: [
    {"t":"convince","pat":"convince somebody that … / of something","ru":"убедить: человек поверил","de":"überzeugen: jemand glaubt es nun","ex":{"t":"She convinced me that she was telling the truth.","ru":"Она убедила меня, что говорит правду.","de":"Sie überzeugte mich davon, dass sie die Wahrheit sagte."}},
    {"t":"persuade","id":"en:d23:persuade","pat":"persuade somebody to do something","ru":"уговорить: человек что-то сделал","de":"überreden: jemand tut es nun","ex":{"t":"We persuaded Dad to come to the concert.","ru":"Мы уговорили папу пойти на концерт.","de":"Wir überredeten Papa, mit ins Konzert zu kommen."}},
    {"t":"insist","id":"en:w5:insist","pat":"insist on (doing) something; insist that …","ru":"настаивать. Без дополнения-человека","de":"darauf bestehen. Ohne Person als Objekt","ex":{"t":"He insisted on paying for dinner.","ru":"Он настоял на том, чтобы заплатить за ужин.","de":"Er bestand darauf, das Essen zu bezahlen."}}
  ], gaps: [
    {"t":"Grandma ____ on cooking for all twenty guests herself.","options":["convinced","persuaded","insisted"],"answer":2,"ru":"Бабушка настояла на том, чтобы самой готовить на всех двадцать гостей.","de":"Oma bestand darauf, selbst für alle zwanzig Gäste zu kochen."},
    {"t":"The evidence finally ____ the jury of his guilt.","options":["convinced","insisted"],"answer":0,"ru":"Доказательства в итоге убедили присяжных в его виновности.","de":"Die Beweise überzeugten die Geschworenen schließlich von seiner Schuld."},
    {"t":"It took hours to ____ the cat to come down from the tree.","options":["persuade","insist"],"answer":0,"ru":"Мы несколько часов уговаривали кошку слезть с дерева.","de":"Es dauerte Stunden, die Katze dazu zu bringen, vom Baum herunterzukommen."}
  ] },
  { id: "sim-shade", level: "B2", words: [
    {"t":"shade","pat":"in the shade; a shade of blue","ru":"тень как место, где прохладно; оттенок","de":"Schatten als kühler Ort; Farbton","ex":{"t":"It was thirty degrees in the shade.","ru":"В тени было тридцать градусов.","de":"Es waren dreißig Grad im Schatten."}},
    {"t":"shadow","pat":"a shadow on the wall","ru":"тень предмета или человека: тёмная фигура","de":"der Schatten, den etwas wirft: eine dunkle Form","ex":{"t":"The boy was afraid of his own shadow.","ru":"Мальчик боялся собственной тени.","de":"Der Junge hatte Angst vor seinem eigenen Schatten."}}
  ], gaps: [
    {"t":"It's too hot in the sun. Let's sit in the ____ for a while.","options":["shade","shadow"],"answer":0,"ru":"На солнце слишком жарко. Давай немного посидим в тени.","de":"In der Sonne ist es zu heiß. Setzen wir uns eine Weile in den Schatten."},
    {"t":"In the evening light the tower cast a long ____ across the square.","options":["shade","shadow"],"answer":1,"ru":"В вечернем свете башня отбрасывала на площадь длинную тень.","de":"Im Abendlicht warf der Turm einen langen Schatten über den Platz."},
    {"t":"I'd like to paint the kitchen a lighter ____ of green.","options":["shade","shadow"],"answer":0,"ru":"Я хочу покрасить кухню в более светлый оттенок зелёного.","de":"Ich möchte die Küche in einem helleren Grünton streichen."}
  ] },
  { id: "sim-customer", level: "B2", words: [
    {"t":"customer","id":"en:customer:n:main","pat":"a customer in a shop","ru":"покупатель в магазине, клиент фирмы","de":"Kunde in Geschäften oder bei Firmen","ex":{"t":"The shop was full of customers.","ru":"В магазине было полно покупателей.","de":"Der Laden war voller Kunden."}},
    {"t":"client","id":"en:it2:client","pat":"a lawyer's client","ru":"клиент специалиста: адвоката, консультанта","de":"Kunde oder Mandant bei Fachleuten wie Anwälten, Beratern","ex":{"t":"The lawyer advised her client to say nothing.","ru":"Адвокат посоветовала своему клиенту молчать.","de":"Die Anwältin riet ihrem Mandanten zu schweigen."}},
    {"t":"guest","pat":"a hotel guest","ru":"гость в доме или отеле","de":"Gast zu Hause oder im Hotel","ex":{"t":"Hotel guests can use the pool for free.","ru":"Гости отеля могут бесплатно пользоваться бассейном.","de":"Hotelgäste können den Pool kostenlos benutzen."}},
    {"t":"passenger","id":"en:x27:passenger","pat":"a passenger on a train","ru":"пассажир","de":"Fahrgast, Passagier","ex":{"t":"All passengers must fasten their seat belts.","ru":"Все пассажиры должны пристегнуть ремни.","de":"Alle Passagiere müssen sich anschnallen."}}
  ], gaps: [
    {"t":"The barrister visited her ____ in prison to prepare for the trial.","options":["customer","client","guest","passenger"],"answer":1,"ru":"Адвокат навестила своего подзащитного в тюрьме, чтобы подготовиться к суду.","de":"Die Anwältin besuchte ihren Mandanten im Gefängnis, um den Prozess vorzubereiten."},
    {"t":"The supermarket gives regular ____ a discount.","options":["customers","clients","guests","passengers"],"answer":0,"ru":"Супермаркет даёт постоянным покупателям скидку.","de":"Der Supermarkt gibt Stammkunden einen Rabatt."},
    {"t":"Sixty ____ came to my sister's wedding, mostly family and friends.","options":["customers","clients","guests","passengers"],"answer":2,"ru":"На свадьбу моей сестры пришло шестьдесят гостей, в основном родственники и друзья.","de":"Zur Hochzeit meiner Schwester kamen sechzig Gäste, vor allem Familie und Freunde."}
  ] },
  { id: "sim-last", level: "B1", words: [
    {"t":"at last","pat":"At last!","ru":"наконец-то: ждали и дождались","de":"endlich: nach langem Warten","ex":{"t":"At last! I thought you'd never come.","ru":"Наконец-то! Я думал, ты никогда не придёшь.","de":"Endlich! Ich dachte, du kommst nie."}},
    {"t":"at least","id":"en:d23:at-least","pat":"at least ten; at least …","ru":"по крайней мере, не меньше","de":"mindestens, wenigstens","ex":{"t":"You should drink at least a litre of water a day.","ru":"Нужно пить не меньше литра воды в день.","de":"Man sollte mindestens einen Liter Wasser am Tag trinken."}},
    {"t":"lastly","pat":"Lastly, …","ru":"и последнее: последний пункт в перечне","de":"zum Schluss: der letzte Punkt einer Aufzählung","ex":{"t":"Lastly, I'd like to thank my family.","ru":"И в заключение я хочу поблагодарить свою семью.","de":"Zum Schluss möchte ich meiner Familie danken."}}
  ], gaps: [
    {"t":"The house will cost ____ £300,000, probably more.","options":["at last","at least","lastly"],"answer":1,"ru":"Дом будет стоить не меньше 300 000 фунтов, а то и больше.","de":"Das Haus wird mindestens 300.000 Pfund kosten, wahrscheinlich mehr."},
    {"t":"You're here ____! What took you so long?","options":["at last","at least","lastly"],"answer":0,"ru":"Наконец-то ты здесь! Почему так долго?","de":"Da bist du ja endlich! Warum hat das so lange gedauert?"},
    {"t":"First, wash the rice. Then boil it. ____, add salt and butter.","options":["At last","At least","Lastly"],"answer":2,"ru":"Сначала промойте рис. Затем сварите. И напоследок добавьте соль и масло.","de":"Zuerst den Reis waschen. Dann kochen. Zum Schluss Salz und Butter dazugeben."}
  ] },
  { id: "sim-advise", level: "B2", words: [
    {"t":"advise","pat":"advise somebody to do something; advise doing something","ru":"советовать: специалист или знающий человек","de":"raten: jemand mit Fachwissen","ex":{"t":"The doctor advised me to rest.","ru":"Врач посоветовал мне отдохнуть.","de":"Der Arzt riet mir, mich auszuruhen."}},
    {"t":"suggest","pat":"suggest doing something; suggest that …","ru":"предложить идею. Не suggest me to do","de":"eine Idee vorschlagen. Nicht suggest me to do","ex":{"t":"I suggest taking a taxi.","ru":"Предлагаю взять такси.","de":"Ich schlage vor, ein Taxi zu nehmen."}},
    {"t":"offer","pat":"offer somebody something; offer to do something","ru":"предложить что-то дать или сделать самому","de":"anbieten, etwas zu geben oder selbst zu tun","ex":{"t":"He offered me a cup of tea.","ru":"Он предложил мне чашку чая.","de":"Er bot mir eine Tasse Tee an."}}
  ], gaps: [
    {"t":"A kind man ____ to carry my suitcase up the stairs.","options":["advised","suggested","offered"],"answer":2,"ru":"Любезный мужчина предложил поднять мой чемодан по лестнице.","de":"Ein netter Mann bot an, meinen Koffer die Treppe hochzutragen."},
    {"t":"My solicitor ____ me not to sign the contract.","options":["advised","suggested","offered"],"answer":0,"ru":"Мой юрист посоветовал мне не подписывать договор.","de":"Mein Anwalt riet mir, den Vertrag nicht zu unterschreiben."},
    {"t":"They've ____ her the job, and she's going to take it.","options":["advised","suggested","offered"],"answer":2,"ru":"Ей предложили эту работу, и она собирается согласиться.","de":"Man hat ihr die Stelle angeboten, und sie nimmt sie an."}
  ] },
  { id: "sim-hear", level: "B1", words: [
    {"t":"hear","pat":"hear something","ru":"слышать: звук сам доходит до ушей","de":"hören: ein Geräusch erreicht das Ohr","ex":{"t":"I can hear somebody upstairs.","ru":"Я слышу, что наверху кто-то есть.","de":"Ich höre oben jemanden."}},
    {"t":"listen to","pat":"listen to music / somebody","ru":"слушать внимательно. Дополнение с to","de":"bewusst zuhören, anhören. Das Objekt steht mit to","ex":{"t":"I always listen to podcasts on the train.","ru":"В поезде я всегда слушаю подкасты.","de":"Im Zug höre ich immer Podcasts."}},
    {"t":"overhear","id":"en:w6:overhear","pat":"overhear a conversation","ru":"случайно услышать чужой разговор","de":"zufällig mithören","ex":{"t":"I overheard two colleagues talking about me.","ru":"Я случайно услышал, как две коллеги говорили обо мне.","de":"Ich hörte zufällig, wie zwei Kolleginnen über mich sprachen."}}
  ], gaps: [
    {"t":"Please ____ me carefully, because I'm only going to say this once.","options":["hear","listen to","overhear"],"answer":1,"ru":"Пожалуйста, слушайте меня внимательно: я скажу это только один раз.","de":"Bitte hören Sie mir gut zu, denn ich sage das nur einmal."},
    {"t":"Did you ____ that bang? What was it?","options":["hear","listen to"],"answer":0,"ru":"Ты слышал этот грохот? Что это было?","de":"Hast du den Knall gehört? Was war das?"},
    {"t":"She spends every evening ____ jazz on her headphones.","options":["hearing","listening to","overhearing"],"answer":1,"ru":"Каждый вечер она слушает джаз в наушниках.","de":"Sie hört jeden Abend Jazz über Kopfhörer."}
  ] },
  { id: "sim-forget", level: "B1", words: [
    {"t":"forget","id":"en:d23:forget","pat":"forget something; forget to do something","ru":"забыть. Если названо место, говорят leave","de":"vergessen. Mit Ortsangabe sagt man leave","ex":{"t":"I forgot to post the letter.","ru":"Я забыл отправить письмо.","de":"Ich habe vergessen, den Brief einzuwerfen."}},
    {"t":"leave","pat":"leave something + place","ru":"оставить где-то, забыть там","de":"irgendwo lassen oder liegen lassen","ex":{"t":"I've left my phone at home.","ru":"Я оставил телефон дома.","de":"Ich habe mein Handy zu Hause liegen lassen."}}
  ], gaps: [
    {"t":"I always ____ a spare key with my neighbour, just in case.","options":["forget","leave"],"answer":1,"ru":"Я всегда оставляю запасной ключ у соседки, на всякий случай.","de":"Ich lasse für alle Fälle immer einen Ersatzschlüssel bei meiner Nachbarin."},
    {"t":"Don't ____ to feed the fish while we're away.","options":["forget","leave"],"answer":0,"ru":"Не забудь кормить рыбок, пока нас не будет.","de":"Vergiss nicht, die Fische zu füttern, während wir weg sind."},
    {"t":"I'm terribly sorry, I've ____ your name.","options":["forgotten","left"],"answer":0,"ru":"Простите, ради бога, я забыл ваше имя.","de":"Es tut mir furchtbar leid, ich habe Ihren Namen vergessen."}
  ] },
  { id: "sim-so-such", level: "B1", words: [
    {"t":"so","pat":"so + adjective / adverb (that …)","ru":"такой, так: перед прилагательным или наречием","de":"so: vor Adjektiv oder Adverb","ex":{"t":"The soup was so hot that I burnt my tongue.","ru":"Суп был такой горячий, что я обжёг язык.","de":"Die Suppe war so heiß, dass ich mir die Zunge verbrannte."}},
    {"t":"such","pat":"such (a) + (adjective) + noun","ru":"такой: перед существительным, часто с прилагательным","de":"so ein, solch: vor einem Substantiv, oft mit Adjektiv","ex":{"t":"It was such a lovely day that we ate outside.","ru":"День был такой чудесный, что мы ели на улице.","de":"Es war so ein schöner Tag, dass wir draußen gegessen haben."}},
    {"t":"too","pat":"too + adjective (to do something)","ru":"слишком: больше, чем нужно","de":"zu: mehr als gut ist","ex":{"t":"This coffee is too hot to drink.","ru":"Этот кофе слишком горячий, его нельзя пить.","de":"Dieser Kaffee ist zu heiß zum Trinken."}}
  ], gaps: [
    {"t":"They are ____ nice people!","options":["so","such","too"],"answer":1,"ru":"Они такие милые люди!","de":"Das sind so nette Leute!"},
    {"t":"This flat is far ____ small for five people.","options":["so","such","too"],"answer":2,"ru":"Эта квартира слишком мала для пяти человек.","de":"Diese Wohnung ist viel zu klein für fünf Personen."},
    {"t":"She was ____ tired that she fell asleep in her clothes.","options":["so","such","too"],"answer":0,"ru":"Она так устала, что заснула в одежде.","de":"Sie war so müde, dass sie in ihren Kleidern einschlief."}
  ] },
  { id: "sim-number", level: "B2", words: [
    {"t":"number","pat":"a (large) number of people (+ plural)","ru":"количество: с исчисляемыми во множественном числе","de":"Anzahl: mit zählbaren Wörtern im Plural","ex":{"t":"A large number of trees fell in the storm.","ru":"В бурю упало большое количество деревьев.","de":"Bei dem Sturm ist eine große Anzahl Bäume umgestürzt."}},
    {"t":"amount","pat":"a (large) amount of money (+ uncountable)","ru":"количество: с неисчисляемыми","de":"Menge: mit nicht zählbaren Wörtern","ex":{"t":"The project cost a huge amount of money.","ru":"Проект стоил огромных денег.","de":"Das Projekt hat eine riesige Menge Geld gekostet."}}
  ], gaps: [
    {"t":"The ____ of unemployed people has fallen again.","options":["number","amount"],"answer":0,"ru":"Число безработных снова снизилось.","de":"Die Zahl der Arbeitslosen ist wieder gesunken."},
    {"t":"You should reduce the ____ of salt you eat.","options":["number","amount"],"answer":1,"ru":"Вам следует есть меньше соли.","de":"Sie sollten weniger Salz essen."},
    {"t":"We've had a small ____ of complaints about the new menu.","options":["number","amount"],"answer":0,"ru":"На новое меню поступило несколько жалоб.","de":"Es gab ein paar Beschwerden über die neue Speisekarte."}
  ] },
  { id: "sim-interested", level: "B1", words: [
    {"t":"interested","pat":"be interested in something","ru":"заинтересованный: о чувстве человека","de":"interessiert: wie sich jemand fühlt","ex":{"t":"Are you interested in history?","ru":"Ты интересуешься историей?","de":"Interessierst du dich für Geschichte?"}},
    {"t":"interesting","pat":"an interesting book","ru":"интересный: о том, что вызывает интерес","de":"interessant: was Interesse weckt","ex":{"t":"It was an interesting lecture.","ru":"Это была интересная лекция.","de":"Es war ein interessanter Vortrag."}}
  ], gaps: [
    {"t":"Would you be ____ in joining our book club?","options":["interested","interesting"],"answer":0,"ru":"Вам было бы интересно вступить в наш книжный клуб?","de":"Hätten Sie Interesse, in unseren Lesekreis zu kommen?"},
    {"t":"The most ____ part of the museum is the old kitchen.","options":["interested","interesting"],"answer":1,"ru":"Интереснее всего в музее старая кухня.","de":"Der interessanteste Teil des Museums ist die alte Küche."},
    {"t":"She listened politely, but I could see she wasn't really ____.","options":["interested","interesting"],"answer":0,"ru":"Она вежливо слушала, но я видел, что ей не очень интересно.","de":"Sie hörte höflich zu, aber ich sah, dass es sie nicht wirklich interessierte."}
  ] }
]);
