/* German high-frequency words for B2–C1 that had no card yet: verbs. Every card has two examples and three collocations.
 * Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function col(list) { return list.map(function (c) { return { t: c[0], ru: c[1], en: c[2] }; }); }
  function X(o, level, ru, en, examples, colloc) {
    o.level = level; o.ru = ru; o.en = en; o.de = o.t; o.examples = examples; o.colloc = col(colloc);
    return o;
  }
  function V(id, t, forms, level, ru, en, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, en, examples, colloc);
  }
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'b2_core_say', name: 'Say, Think & Feel', level: 'b2', desc: 'Verbs for opinions, doubts and feelings: betonen, erläutern, bezweifeln, überzeugen, sich einigen.', scenario: { ru: 'мы обсуждаем спорную идею. Ты сомневаешься и задаёшь вопросы, а я объясняю своё мнение и убеждаю тебя.', en: 'We are discussing a controversial idea. You have doubts and ask questions; I explain my view and try to convince you.' } });
  GT.register({ tab: 'words', topic: 'b2_core_say', items: [
    V('w9-betonen', 'betonen', ['betont', 'betonte', 'hat betont'], 'B2', 'подчёркивать, делать акцент', 'to stress, to emphasise', [
      ex('Die Ärztin [[betonte]], wie wichtig genug Schlaf ist.', 'Врач подчеркнула, как важно высыпаться.', 'The doctor stressed how important it is to get enough sleep.'),
      ex('Ich möchte noch einmal [[betonen]], dass niemand schuld ist.', 'Хочу ещё раз подчеркнуть, что никто не виноват.', 'I’d like to stress once more that nobody is to blame.')
    ], [['ausdrücklich betonen', 'особо подчеркнуть', 'to stress explicitly'], ['die Bedeutung von etwas betonen', 'подчёркивать значение чего-либо', 'to stress the importance of something'], ['immer wieder betonen', 'постоянно подчёркивать', 'to stress again and again']]),
    V('w9-erlaeutern', 'erläutern', ['erläutert', 'erläuterte', 'hat erläutert'], 'B2', 'разъяснять, пояснять', 'to explain in detail', [
      ex('Können Sie den dritten Punkt kurz [[erläutern]]?', 'Не могли бы вы коротко пояснить третий пункт?', 'Could you briefly explain the third point?'),
      ex('Der Architekt [[erläuterte]] uns die Pläne für den Umbau.', 'Архитектор разъяснил нам планы перестройки.', 'The architect talked us through the plans for the conversion.')
    ], [['kurz erläutern', 'коротко пояснить', 'to explain briefly'], ['etwas an einem Beispiel erläutern', 'пояснить что-либо на примере', 'to illustrate something with an example'], ['die Gründe erläutern', 'разъяснить причины', 'to explain the reasons']]),
    V('w9-erwaehnen', 'erwähnen', ['erwähnt', 'erwähnte', 'hat erwähnt'], 'B2', 'упоминать', 'to mention', [
      ex('Hat sie [[erwähnt]], wann sie zurückkommt?', 'Она упоминала, когда вернётся?', 'Did she mention when she’ll be back?'),
      ex('In seiner Rede [[erwähnte]] er die Kollegen mit keinem Wort.', 'В своей речи он ни словом не упомянул коллег.', 'He didn’t say a word about his colleagues in his speech.')
    ], [['nebenbei erwähnen', 'упомянуть вскользь', 'to mention in passing'], ['wie bereits erwähnt', 'как уже упоминалось', 'as already mentioned'], ['namentlich erwähnen', 'упомянуть поимённо', 'to mention by name']]),
    V('w9-entgegnen', 'entgegnen', ['entgegnet', 'entgegnete', 'hat entgegnet'], 'C1', 'возразить, ответить', 'to reply, to retort', [
      ex('„Das ist nicht mein Problem“, [[entgegnete]] der Verkäufer.', '«Это не моя проблема», — возразил продавец.', '“That’s not my problem,” the shop assistant retorted.'),
      ex('Auf diesen Vorwurf konnte sie nichts [[entgegnen]].', 'На этот упрёк ей было нечего ответить.', 'She had no answer to this accusation.')
    ], [['scharf entgegnen', 'резко возразить', 'to retort sharply'], ['auf eine Frage entgegnen', 'ответить на вопрос', 'to say in reply to a question'], ['nichts zu entgegnen haben', 'нечего возразить', 'to have nothing to say in reply']]),
    V('w9-bezweifeln', 'bezweifeln', ['bezweifelt', 'bezweifelte', 'hat bezweifelt'], 'B2', 'сомневаться (в чём-либо)', 'to doubt', [
      ex('Ich [[bezweifle]], dass der Zug pünktlich kommt.', 'Сомневаюсь, что поезд придёт вовремя.', 'I doubt that the train will be on time.'),
      ex('Fachleute [[bezweifeln]] den Nutzen dieser Tabletten.', 'Специалисты сомневаются в пользе этих таблеток.', 'Experts doubt that these tablets do any good.')
    ], [['etwas stark bezweifeln', 'сильно сомневаться в чём-либо', 'to seriously doubt something'], ['den Sinn von etwas bezweifeln', 'сомневаться в смысле чего-либо', 'to doubt the point of something'], ['das ist zu bezweifeln', 'в этом можно усомниться', 'that is open to doubt']]),
    V('w9-zweifeln', 'zweifeln', ['zweifelt', 'zweifelte', 'hat gezweifelt'], 'B1', 'сомневаться (an + Dat.)', 'to have doubts (about)', [
      ex('Nach der Absage [[zweifelte]] er an seinen Fähigkeiten.', 'После отказа он стал сомневаться в своих способностях.', 'After the rejection he began to doubt his abilities.'),
      ex('Wir haben keine Sekunde an dir [[gezweifelt]].', 'Мы ни секунды в тебе не сомневались.', 'We never doubted you for a second.')
    ], [['an sich selbst zweifeln', 'сомневаться в себе', 'to doubt oneself'], ['am Erfolg zweifeln', 'сомневаться в успехе', 'to have doubts about success'], ['keine Sekunde zweifeln', 'ни секунды не сомневаться', 'not to doubt for a second']]),
    V('w9-betrachten', 'betrachten', ['betrachtet', 'betrachtete', 'hat betrachtet'], 'B2', 'рассматривать, считать (als)', 'to look at, to regard (as)', [
      ex('Sie [[betrachtet]] ihre Nachbarin fast als Schwester.', 'Она считает соседку почти сестрой.', 'She regards her neighbour almost as a sister.'),
      ex('Man muss das Problem von zwei Seiten [[betrachten]].', 'Проблему нужно рассматривать с двух сторон.', 'You have to look at the problem from two sides.')
    ], [['etwas als selbstverständlich betrachten', 'считать что-либо само собой разумеющимся', 'to take something for granted'], ['genau betrachten', 'внимательно рассматривать', 'to look at closely'], ['ein Problem getrennt betrachten', 'рассматривать проблему отдельно', 'to look at a problem separately']]),
    V('w9-bezeichnen', 'bezeichnen', ['bezeichnet', 'bezeichnete', 'hat bezeichnet'], 'B2', 'называть, обозначать (als)', 'to call, to describe (as)', [
      ex('Er [[bezeichnet]] sich selbst als faul.', 'Он сам называет себя ленивым.', 'He describes himself as lazy.'),
      ex('Mit diesem Wort [[bezeichnet]] man einen kleinen Garten am Stadtrand.', 'Этим словом называют небольшой садовый участок на окраине города.', 'This word is used for a small garden on the edge of town.')
    ], [['sich als Künstler bezeichnen', 'называть себя художником', 'to call oneself an artist'], ['etwas als Fehler bezeichnen', 'назвать что-либо ошибкой', 'to describe something as a mistake'], ['genau bezeichnen', 'точно обозначить', 'to specify exactly']]),
    V('w9-definieren', 'definieren', ['definiert', 'definierte', 'hat definiert'], 'B2', 'определять, давать определение', 'to define', [
      ex('Jeder [[definiert]] Erfolg ein bisschen anders.', 'Каждый определяет успех немного по-своему.', 'Everyone defines success a little differently.'),
      ex('Bevor wir anfangen, müssen wir das Ziel klar [[definieren]].', 'Прежде чем начать, нужно чётко определить цель.', 'Before we start, we need to define the goal clearly.')
    ], [['einen Begriff definieren', 'дать определение понятию', 'to define a term'], ['klar definieren', 'чётко определить', 'to define clearly'], ['Ziele definieren', 'определить цели', 'to define goals']]),
    V('w9-formulieren', 'formulieren', ['formuliert', 'formulierte', 'hat formuliert'], 'B2', 'формулировать', 'to word, to put into words', [
      ex('Könntest du die Mail etwas höflicher [[formulieren]]?', 'Ты не мог бы сформулировать письмо повежливее?', 'Could you word the email a bit more politely?'),
      ex('Sie [[formulierte]] ihre Kritik sehr vorsichtig.', 'Она очень осторожно сформулировала свою критику.', 'She worded her criticism very carefully.')
    ], [['eine Frage formulieren', 'сформулировать вопрос', 'to word a question'], ['etwas anders formulieren', 'сформулировать иначе', 'to put something differently'], ['vorsichtig formuliert', 'осторожно выражаясь', 'to put it cautiously']]),
    V('w9-interpretieren', 'interpretieren', ['interpretiert', 'interpretierte', 'hat interpretiert'], 'B2', 'толковать, интерпретировать', 'to interpret', [
      ex('Ich weiß nicht, wie ich sein Schweigen [[interpretieren]] soll.', 'Не знаю, как толковать его молчание.', 'I don’t know how to interpret his silence.'),
      ex('Im Deutschunterricht [[interpretieren]] wir gerade ein Gedicht.', 'На уроке немецкого мы сейчас разбираем стихотворение.', 'In our German class we’re analysing a poem at the moment.')
    ], [['Daten interpretieren', 'интерпретировать данные', 'to interpret data'], ['etwas falsch interpretieren', 'неверно истолковать', 'to misinterpret something'], ['einen Text interpretieren', 'толковать текст', 'to interpret a text']]),
    V('w9-analysieren', 'analysieren', ['analysiert', 'analysierte', 'hat analysiert'], 'B1', 'анализировать', 'to analyse', [
      ex('Nach jedem Spiel [[analysiert]] die Trainerin die Fehler.', 'После каждой игры тренер разбирает ошибки.', 'After every match the coach analyses the mistakes.'),
      ex('Das Labor [[analysiert]] das Wasser aus dem See.', 'Лаборатория анализирует воду из озера.', 'The laboratory is analysing the water from the lake.')
    ], [['gründlich analysieren', 'тщательно проанализировать', 'to analyse thoroughly'], ['Daten analysieren', 'анализировать данные', 'to analyse data'], ['die Lage analysieren', 'анализировать положение', 'to analyse the situation']]),
    V('w9-urteilen', 'urteilen', ['urteilt', 'urteilte', 'hat geurteilt'], 'B2', 'судить (über + Akk.)', 'to judge', [
      ex('Du solltest nicht über Menschen [[urteilen]], die du kaum kennst.', 'Не стоит судить о людях, которых ты едва знаешь.', 'You shouldn’t judge people you hardly know.'),
      ex('Von außen kann man darüber schlecht [[urteilen]].', 'Со стороны об этом трудно судить.', 'It’s hard to judge that from the outside.')
    ], [['vorschnell urteilen', 'судить поспешно', 'to rush to judgement'], ['über andere urteilen', 'судить о других', 'to judge others'], ['nach dem Aussehen urteilen', 'судить по внешности', 'to judge by appearances']]),
    V('w9-ueberzeugen', 'überzeugen', ['überzeugt', 'überzeugte', 'hat überzeugt'], 'B1', 'убеждать', 'to convince', [
      ex('Deine Argumente [[überzeugen]] mich nicht.', 'Твои доводы меня не убеждают.', 'Your arguments don’t convince me.'),
      ex('Wie hast du ihn von der Idee [[überzeugt]]?', 'Как ты убедил его, что идея хорошая?', 'How did you win him over to the idea?')
    ], [['jemanden vom Gegenteil überzeugen', 'убедить кого-либо в обратном', 'to convince someone of the opposite'], ['sich selbst überzeugen', 'убедиться самому', 'to see for oneself'], ['leicht zu überzeugen', 'легко поддающийся убеждению', 'easy to convince']]),
    V('w9-sich-irren', 'sich irren', ['irrt sich', 'irrte sich', 'hat sich geirrt'], 'B1', 'ошибаться, заблуждаться', 'to be mistaken', [
      ex('Wenn ich mich nicht [[irre]], wohnt sie im dritten Stock.', 'Если не ошибаюсь, она живёт на четвёртом этаже.', 'If I’m not mistaken, she lives on the third floor.'),
      ex('Der Wetterbericht hat sich wieder einmal [[geirrt]].', 'Прогноз погоды опять ошибся.', 'The weather forecast got it wrong yet again.')
    ], [['sich im Datum irren', 'ошибиться датой', 'to get the date wrong'], ['sich gewaltig irren', 'сильно ошибаться', 'to be hugely mistaken'], ['wenn ich mich nicht irre', 'если не ошибаюсь', 'if I’m not mistaken']]),
    V('w9-merken', 'merken', ['merkt', 'merkte', 'hat gemerkt'], 'B1', 'замечать; (sich) запоминать', 'to notice; to remember', [
      ex('Erst zu Hause [[merkte]] ich, dass mein Schlüssel weg war.', 'Только дома я заметил, что ключ пропал.', 'I only noticed at home that my key was gone.'),
      ex('Hat er [[gemerkt]], dass wir über ihn gesprochen haben?', 'Он заметил, что мы говорили о нём?', 'Did he notice we were talking about him?')
    ], [['zu spät merken', 'заметить слишком поздно', 'to notice too late'], ['sich eine Nummer merken', 'запомнить номер', 'to remember a number'], ['kaum zu merken', 'едва заметно', 'hardly noticeable']]),
    V('w9-spueren', 'spüren', ['spürt', 'spürte', 'hat gespürt'], 'B1', 'чувствовать, ощущать', 'to feel, to sense', [
      ex('Nach der Wanderung [[spürte]] ich jeden Muskel.', 'После похода я чувствовал каждую мышцу.', 'After the hike I could feel every muscle.'),
      ex('Man [[spürt]] sofort, dass die beiden sich mögen.', 'Сразу чувствуется, что они друг другу нравятся.', 'You can sense straight away that the two of them like each other.')
    ], [['Schmerzen spüren', 'чувствовать боль', 'to feel pain'], ['die Folgen spüren', 'ощущать последствия', 'to feel the effects'], ['deutlich spüren', 'ясно ощущать', 'to feel clearly']]),
    V('w9-vorhersagen', 'vorhersagen', ['sagt vorher', 'sagte vorher', 'hat vorhergesagt'], 'B2', 'предсказывать', 'to predict, to forecast', [
      ex('Niemand konnte den Ausgang der Wahl [[vorhersagen]].', 'Никто не мог предсказать исход выборов.', 'Nobody could predict the outcome of the election.'),
      ex('Für morgen haben sie Regen [[vorhergesagt]].', 'На завтра обещали дождь.', 'They’ve forecast rain for tomorrow.')
    ], [['das Wetter vorhersagen', 'предсказывать погоду', 'to forecast the weather'], ['genau vorhersagen', 'точно предсказать', 'to predict exactly'], ['schwer vorherzusagen', 'трудно предсказать', 'hard to predict']]),
    V('w9-voraussehen', 'voraussehen', ['sieht voraus', 'sah voraus', 'hat vorausgesehen'], 'C1', 'предвидеть', 'to foresee', [
      ex('So viele Anmeldungen konnte keiner [[voraussehen]].', 'Столько заявок никто не мог предвидеть.', 'Nobody could have foreseen so many registrations.'),
      ex('Das war doch [[vorauszusehen]]!', 'Это же можно было предвидеть!', 'You could see that coming!')
    ], [['die Folgen voraussehen', 'предвидеть последствия', 'to foresee the consequences'], ['das war vorauszusehen', 'это можно было предвидеть', 'that was to be expected'], ['ein Problem voraussehen', 'предвидеть проблему', 'to foresee a problem']]),
    V('w9-ankuendigen', 'ankündigen', ['kündigt an', 'kündigte an', 'hat angekündigt'], 'B1', 'объявлять, предупреждать заранее', 'to announce', [
      ex('Die Firma [[kündigte]] höhere Preise [[an]].', 'Компания объявила о повышении цен.', 'The company announced higher prices.'),
      ex('Meine Schwiegereltern haben ihren Besuch für Sonntag [[angekündigt]].', 'Родители супруга предупредили, что приедут в воскресенье.', 'My in-laws have said they’re coming to visit on Sunday.')
    ], [['einen Besuch ankündigen', 'предупредить о визите', 'to announce a visit'], ['einen Streik ankündigen', 'объявить о забастовке', 'to announce a strike'], ['kurzfristig ankündigen', 'объявить в последний момент', 'to announce at short notice']]),
    V('w9-verkuenden', 'verkünden', ['verkündet', 'verkündete', 'hat verkündet'], 'C1', 'объявлять, провозглашать', 'to announce, to proclaim', [
      ex('Beim Abendessen [[verkündeten]] sie ihre Verlobung.', 'За ужином они объявили о помолвке.', 'They announced their engagement over dinner.'),
      ex('Morgen [[verkündet]] das Gericht sein Urteil.', 'Завтра суд огласит приговор.', 'The court will deliver its verdict tomorrow.')
    ], [['ein Urteil verkünden', 'огласить приговор', 'to deliver a verdict'], ['stolz verkünden', 'с гордостью объявить', 'to announce proudly'], ['eine gute Nachricht verkünden', 'объявить хорошую новость', 'to announce good news']]),
    V('w9-informieren', 'informieren', ['informiert', 'informierte', 'hat informiert'], 'B1', 'информировать, сообщать (über + Akk.)', 'to inform', [
      ex('Bitte [[informieren]] Sie uns, falls sich Ihre Adresse ändert.', 'Пожалуйста, сообщите нам, если ваш адрес изменится.', 'Please let us know if your address changes.'),
      ex('Ich habe mich im Internet über die Kurse [[informiert]].', 'Я почитал о курсах в интернете.', 'I read up on the courses online.')
    ], [['sich über etwas informieren', 'узнавать о чём-либо', 'to find out about something'], ['rechtzeitig informieren', 'своевременно сообщить', 'to inform in good time'], ['gut informiert sein', 'быть хорошо осведомлённым', 'to be well informed']]),
    V('w9-warnen', 'warnen', ['warnt', 'warnte', 'hat gewarnt'], 'B1', 'предупреждать, предостерегать (vor + Dat.)', 'to warn', [
      ex('Ein Schild [[warnt]] vor dem Hund.', 'Табличка предупреждает о собаке.', 'A sign warns people about the dog.'),
      ex('Ich habe dich [[gewarnt]], aber du wolltest nicht hören.', 'Я тебя предупреждал, но ты не хотел слушать.', 'I warned you, but you wouldn’t listen.')
    ], [['vor einer Gefahr warnen', 'предупреждать об опасности', 'to warn of a danger'], ['eindringlich warnen', 'настоятельно предостерегать', 'to warn urgently'], ['jemanden rechtzeitig warnen', 'вовремя предупредить кого-либо', 'to warn someone in time']]),
    V('w9-uebermitteln', 'übermitteln', ['übermittelt', 'übermittelte', 'hat übermittelt'], 'C1', 'передавать (сообщение, данные)', 'to pass on, to transmit', [
      ex('Bitte [[übermitteln]] Sie Ihrer Frau meine Grüße.', 'Пожалуйста, передайте привет вашей жене.', 'Please pass on my regards to your wife.'),
      ex('Die App [[übermittelt]] die Daten direkt an die Praxis.', 'Приложение передаёт данные прямо в клинику.', 'The app sends the data straight to the surgery.')
    ], [['Daten übermitteln', 'передавать данные', 'to transmit data'], ['Grüße übermitteln', 'передать привет', 'to pass on greetings'], ['eine Nachricht übermitteln', 'передать сообщение', 'to pass on a message']]),
    V('w9-wiedergeben', 'wiedergeben', ['gibt wieder', 'gab wieder', 'hat wiedergegeben'], 'B2', 'передавать, излагать', 'to convey, to reproduce', [
      ex('Der Artikel [[gibt]] das Gespräch nur teilweise [[wieder]].', 'Статья передаёт разговор лишь частично.', 'The article only partly reproduces the conversation.'),
      ex('Können Sie den Inhalt in eigenen Worten [[wiedergeben]]?', 'Можете изложить содержание своими словами?', 'Can you give the content in your own words?')
    ], [['den Inhalt wiedergeben', 'изложить содержание', 'to give the content'], ['in eigenen Worten wiedergeben', 'передать своими словами', 'to put in one’s own words'], ['etwas wörtlich wiedergeben', 'передать дословно', 'to repeat something word for word']]),
    V('w9-respektieren', 'respektieren', ['respektiert', 'respektierte', 'hat respektiert'], 'B2', 'уважать', 'to respect', [
      ex('Auch wenn ich anderer Meinung bin, [[respektiere]] ich deine Entscheidung.', 'Хотя я другого мнения, я уважаю твоё решение.', 'Even though I disagree, I respect your decision.'),
      ex('Bitte [[respektieren]] Sie die Privatsphäre der anderen Gäste.', 'Пожалуйста, уважайте личное пространство других гостей.', 'Please respect the other guests’ privacy.')
    ], [['eine Entscheidung respektieren', 'уважать решение', 'to respect a decision'], ['die Meinung anderer respektieren', 'уважать мнение других', 'to respect other people’s opinions'], ['sich gegenseitig respektieren', 'уважать друг друга', 'to respect each other']]),
    V('w9-bewundern', 'bewundern', ['bewundert', 'bewunderte', 'hat bewundert'], 'B2', 'восхищаться', 'to admire', [
      ex('Ich [[bewundere]] ihre Geduld mit den Kindern.', 'Я восхищаюсь её терпением с детьми.', 'I admire her patience with the children.'),
      ex('Vom Balkon aus [[bewunderten]] wir den Sonnenuntergang.', 'С балкона мы любовались закатом.', 'We admired the sunset from the balcony.')
    ], [['jemanden für seinen Mut bewundern', 'восхищаться чьей-либо смелостью', 'to admire someone for their courage'], ['heimlich bewundern', 'тайно восхищаться', 'to admire secretly'], ['die Aussicht bewundern', 'любоваться видом', 'to admire the view']]),
    V('w9-verachten', 'verachten', ['verachtet', 'verachtete', 'hat verachtet'], 'C1', 'презирать', 'to despise', [
      ex('Er [[verachtet]] Leute, die nach unten treten.', 'Он презирает тех, кто унижает слабых.', 'He despises people who bully those below them.'),
      ex('Ein kühles Bier ist jetzt nicht zu [[verachten]].', 'От холодного пива сейчас грех отказаться.', 'A cold beer wouldn’t go amiss right now.')
    ], [['jemanden zutiefst verachten', 'глубоко презирать кого-либо', 'to despise someone deeply'], ['nicht zu verachten sein', 'быть весьма неплохим', 'not to be sneezed at'], ['Feigheit verachten', 'презирать трусость', 'to despise cowardice']]),
    V('w9-befuerchten', 'befürchten', ['befürchtet', 'befürchtete', 'hat befürchtet'], 'B2', 'опасаться', 'to fear, to be afraid', [
      ex('Ich [[befürchte]], wir haben den letzten Bus verpasst.', 'Боюсь, мы опоздали на последний автобус.', 'I’m afraid we’ve missed the last bus.'),
      ex('Die Anwohner [[befürchten]] noch mehr Lärm.', 'Жители опасаются, что шума станет ещё больше.', 'The residents fear there will be even more noise.')
    ], [['das Schlimmste befürchten', 'опасаться худшего', 'to fear the worst'], ['wie befürchtet', 'как и опасались', 'as feared'], ['Folgen befürchten', 'опасаться последствий', 'to fear the consequences']]),
    V('w9-akzeptieren', 'akzeptieren', ['akzeptiert', 'akzeptierte', 'hat akzeptiert'], 'B1', 'принимать, соглашаться (с чем-либо)', 'to accept', [
      ex('Sie hat meine Entschuldigung sofort [[akzeptiert]].', 'Она сразу приняла мои извинения.', 'She accepted my apology straight away.'),
      ex('Ein Nein musst du auch [[akzeptieren]] können.', 'Нужно уметь принимать и отказ.', 'You have to be able to take no for an answer.')
    ], [['eine Entschuldigung akzeptieren', 'принять извинения', 'to accept an apology'], ['jemanden so akzeptieren, wie er ist', 'принимать кого-либо таким, какой он есть', 'to accept someone as they are'], ['Kartenzahlung akzeptieren', 'принимать оплату картой', 'to accept card payments']]),
    V('w9-hinnehmen', 'hinnehmen', ['nimmt hin', 'nahm hin', 'hat hingenommen'], 'C1', 'мириться (с чем-либо), терпеть', 'to put up with, to accept', [
      ex('So eine Beleidigung [[nehme]] ich nicht einfach [[hin]].', 'С таким оскорблением я просто так мириться не буду.', 'I’m not just going to put up with an insult like that.'),
      ex('Der Verein musste eine bittere Niederlage [[hinnehmen]].', 'Клубу пришлось смириться с горьким поражением.', 'The club had to swallow a bitter defeat.')
    ], [['etwas klaglos hinnehmen', 'безропотно терпеть', 'to accept something without complaint'], ['eine Niederlage hinnehmen', 'потерпеть поражение', 'to suffer a defeat'], ['nicht länger hinnehmen', 'больше не мириться', 'to put up with no longer']]),
    V('w9-sich-wundern', 'sich wundern', ['wundert sich', 'wunderte sich', 'hat sich gewundert'], 'B1', 'удивляться (über + Akk.)', 'to be surprised', [
      ex('Ich habe mich über die niedrige Rechnung [[gewundert]].', 'Я удивился, что счёт такой маленький.', 'I was surprised that the bill was so low.'),
      ex('[[Wundere]] dich nicht, bei uns ist es gerade ziemlich laut.', 'Не удивляйся, у нас сейчас довольно шумно.', 'Don’t be surprised, it’s pretty noisy here at the moment.')
    ], [['sich über etwas wundern', 'удивляться чему-либо', 'to be surprised at something'], ['das wundert mich nicht', 'меня это не удивляет', 'that doesn’t surprise me'], ['sich nur wundern können', 'только и остаётся удивляться', 'one can only be amazed']]),
    V('w9-praesentieren', 'präsentieren', ['präsentiert', 'präsentierte', 'hat präsentiert'], 'B1', 'представлять, показывать', 'to present', [
      ex('Nächste Woche [[präsentieren]] wir dem Kunden drei Entwürfe.', 'На следующей неделе мы представим клиенту три проекта.', 'Next week we’re presenting three designs to the client.'),
      ex('Das Museum [[präsentiert]] Fotos aus den Zwanzigerjahren.', 'Музей показывает фотографии двадцатых годов.', 'The museum is showing photos from the twenties.')
    ], [['Ergebnisse präsentieren', 'представить результаты', 'to present results'], ['ein Produkt präsentieren', 'представить продукт', 'to present a product'], ['sich gut präsentieren', 'хорошо себя подать', 'to present oneself well']]),
    V('w9-offenbaren', 'offenbaren', ['offenbart', 'offenbarte', 'hat offenbart'], 'C1', 'раскрывать, обнаруживать', 'to reveal', [
      ex('Die Prüfung [[offenbarte]] große Lücken im System.', 'Проверка выявила большие пробелы в системе.', 'The inspection revealed major gaps in the system.'),
      ex('Erst Jahre später [[offenbarte]] er seiner Familie die Wahrheit.', 'Лишь спустя годы он открыл семье правду.', 'It was years before he revealed the truth to his family.')
    ], [['ein Geheimnis offenbaren', 'раскрыть тайну', 'to reveal a secret'], ['Schwächen offenbaren', 'обнаружить слабые места', 'to reveal weaknesses'], ['jemandem seine Gefühle offenbaren', 'открыть кому-либо свои чувства', 'to reveal one’s feelings to someone']]),
    V('w9-verweisen', 'verweisen', ['verweist', 'verwies', 'hat verwiesen'], 'C1', 'ссылаться (auf + Akk.); направлять (an + Akk.)', 'to refer (to)', [
      ex('Die Dame am Telefon [[verwies]] mich an eine andere Abteilung.', 'Женщина по телефону отправила меня в другой отдел.', 'The woman on the phone referred me to another department.'),
      ex('Der Autor [[verweist]] auf eine Studie aus Schweden.', 'Автор ссылается на исследование из Швеции.', 'The author refers to a study from Sweden.')
    ], [['auf eine Quelle verweisen', 'ссылаться на источник', 'to refer to a source'], ['an einen Facharzt verweisen', 'направить к специалисту', 'to refer to a specialist'], ['auf die Regeln verweisen', 'сослаться на правила', 'to point to the rules']]),
    V('w9-zutreffen', 'zutreffen', ['trifft zu', 'traf zu', 'hat zugetroffen'], 'B2', 'быть верным, относиться (auf + Akk.)', 'to be true, to apply (to)', [
      ex('Kreuzen Sie an, was auf Sie [[zutrifft]].', 'Отметьте то, что к вам относится.', 'Tick what applies to you.'),
      ex('Die Beschreibung [[trifft]] genau auf ihn [[zu]].', 'Описание точно к нему подходит.', 'The description fits him exactly.')
    ], [['auf alle zutreffen', 'относиться ко всем', 'to apply to everyone'], ['nur teilweise zutreffen', 'быть верным лишь отчасти', 'to be only partly true'], ['Zutreffendes ankreuzen', 'отметить нужное', 'to tick as applicable']]),
    V('w9-gelten', 'gelten', ['gilt', 'galt', 'hat gegolten'], 'B1', 'действовать, быть действительным; считаться (als)', 'to be valid; to be considered', [
      ex('Das Ticket [[gilt]] nur am Wochenende.', 'Билет действует только в выходные.', 'The ticket is only valid at weekends.'),
      ex('Diese Regel [[gilt]] auch für Besucher.', 'Это правило действует и для посетителей.', 'This rule applies to visitors too.')
    ], [['für alle gelten', 'действовать для всех', 'to apply to everyone'], ['als schwierig gelten', 'считаться трудным', 'to be considered difficult'], ['ab sofort gelten', 'действовать с этого момента', 'to apply with immediate effect']]),
    V('w9-erscheinen', 'erscheinen', ['erscheint', 'erschien', 'ist erschienen'], 'B2', 'появляться; выходить (о книге)', 'to appear; to be published', [
      ex('Der neue Roman [[erscheint]] im Herbst.', 'Новый роман выйдет осенью.', 'The new novel is coming out in the autumn.'),
      ex('Zum Termin ist leider niemand [[erschienen]].', 'К сожалению, на встречу никто не явился.', 'Unfortunately nobody turned up for the appointment.')
    ], [['pünktlich erscheinen', 'явиться вовремя', 'to turn up on time'], ['als Taschenbuch erscheinen', 'выйти в мягкой обложке', 'to come out in paperback'], ['auf dem Bildschirm erscheinen', 'появиться на экране', 'to appear on the screen']]),
    V('w9-scheinen', 'scheinen', ['scheint', 'schien', 'hat geschienen'], 'B1', 'казаться; светить', 'to seem; to shine', [
      ex('Die Lösung [[scheint]] einfacher zu sein als gedacht.', 'Решение, кажется, проще, чем мы думали.', 'The solution seems to be simpler than we thought.'),
      ex('Er [[schien]] gar nicht überrascht zu sein.', 'Он, казалось, совсем не удивился.', 'He didn’t seem at all surprised.')
    ], [['müde zu sein scheinen', 'казаться уставшим', 'to seem to be tired'], ['wie es scheint', 'по-видимому', 'it seems'], ['die Sonne scheint', 'солнце светит', 'the sun is shining']]),
    V('w9-ermutigen', 'ermutigen', ['ermutigt', 'ermutigte', 'hat ermutigt'], 'B2', 'подбадривать, поощрять', 'to encourage', [
      ex('Mein Lehrer hat mich [[ermutigt]], Medizin zu studieren.', 'Учитель поддержал моё желание изучать медицину.', 'My teacher encouraged me to study medicine.'),
      ex('Das gute Ergebnis [[ermutigte]] uns weiterzumachen.', 'Хороший результат придал нам сил продолжать.', 'The good result encouraged us to carry on.')
    ], [['zum Sprechen ermutigen', 'побуждать говорить', 'to encourage to speak'], ['sich ermutigt fühlen', 'чувствовать поддержку', 'to feel encouraged'], ['jemanden ausdrücklich ermutigen', 'прямо призывать кого-либо к чему-либо', 'to expressly encourage someone']]),
    V('w9-motivieren', 'motivieren', ['motiviert', 'motivierte', 'hat motiviert'], 'B2', 'мотивировать', 'to motivate', [
      ex('Kleine Erfolge [[motivieren]] mehr als Druck.', 'Маленькие успехи мотивируют сильнее, чем давление.', 'Small successes motivate people more than pressure does.'),
      ex('Es fällt mir schwer, mich morgens zum Laufen zu [[motivieren]].', 'Мне трудно заставить себя бегать по утрам.', 'I find it hard to motivate myself to go running in the morning.')
    ], [['sich selbst motivieren', 'мотивировать себя', 'to motivate oneself'], ['Schüler motivieren', 'мотивировать учеников', 'to motivate pupils'], ['hoch motiviert sein', 'быть очень мотивированным', 'to be highly motivated']]),
    V('w9-begeistern', 'begeistern', ['begeistert', 'begeisterte', 'hat begeistert'], 'B2', 'воодушевлять, увлекать (für)', 'to inspire, to fill with enthusiasm', [
      ex('Die Band [[begeisterte]] das Publikum zwei Stunden lang.', 'Группа два часа держала публику в восторге.', 'The band thrilled the audience for two hours.'),
      ex('Für Mathe konnte ich mich nie [[begeistern]].', 'Математика меня никогда не увлекала.', 'I could never get excited about maths.')
    ], [['das Publikum begeistern', 'привести публику в восторг', 'to thrill the audience'], ['sich für Technik begeistern', 'увлекаться техникой', 'to be keen on technology'], ['Kinder für Musik begeistern', 'увлечь детей музыкой', 'to get children excited about music']]),
    V('w9-verwirren', 'verwirren', ['verwirrt', 'verwirrte', 'hat verwirrt'], 'B2', 'сбивать с толку, запутывать', 'to confuse', [
      ex('Die vielen Schilder [[verwirren]] die Autofahrer.', 'Обилие знаков сбивает водителей с толку.', 'All the signs confuse drivers.'),
      ex('Jetzt hast du mich komplett [[verwirrt]].', 'Теперь ты меня совсем запутал.', 'Now you’ve completely confused me.')
    ], [['jemanden völlig verwirren', 'совершенно сбить с толку', 'to confuse someone completely'], ['sich nicht verwirren lassen', 'не дать себя запутать', 'not to let oneself be confused'], ['die Leser verwirren', 'запутать читателей', 'to confuse the readers']]),
    V('w9-sich-einigen', 'sich einigen', ['einigt sich', 'einigte sich', 'hat sich geeinigt'], 'B1', 'договариваться, приходить к соглашению (auf + Akk.)', 'to agree, to come to an agreement', [
      ex('Nach langer Diskussion [[einigten]] wir uns auf einen Preis.', 'После долгого обсуждения мы договорились о цене.', 'After a long discussion we agreed on a price.'),
      ex('Könnt ihr euch bitte [[einigen]], welchen Film wir schauen?', 'Договоритесь, пожалуйста, какой фильм мы смотрим.', 'Can you two please agree on which film we’re watching?')
    ], [['sich auf einen Termin einigen', 'договориться о дате', 'to agree on a date'], ['sich außergerichtlich einigen', 'договориться без суда', 'to settle out of court'], ['sich gütlich einigen', 'договориться полюбовно', 'to reach an amicable agreement']]),
    V('w9-sich-entschliessen', 'sich entschließen', ['entschließt sich', 'entschloss sich', 'hat sich entschlossen'], 'B1', 'решиться (zu)', 'to decide, to make up one’s mind', [
      ex('Sie hat sich [[entschlossen]], das Studium abzubrechen.', 'Она решилась бросить учёбу.', 'She’s made up her mind to drop out of university.'),
      ex('Wir konnten uns nicht zum Kauf [[entschließen]].', 'Мы так и не решились на покупку.', 'We couldn’t bring ourselves to buy it.')
    ], [['sich zu einem Umzug entschließen', 'решиться на переезд', 'to decide to move'], ['sich schnell entschließen', 'быстро решиться', 'to decide quickly'], ['sich endlich entschließen', 'наконец решиться', 'to finally make up one’s mind']]),
    V('w9-sich-konzentrieren', 'sich konzentrieren', ['konzentriert sich', 'konzentrierte sich', 'hat sich konzentriert'], 'B1', 'сосредоточиться (auf + Akk.)', 'to concentrate', [
      ex('Bei dem Krach kann ich mich nicht [[konzentrieren]].', 'При таком шуме я не могу сосредоточиться.', 'I can’t concentrate with all this noise.'),
      ex('Heute [[konzentrieren]] wir uns auf die Aussprache.', 'Сегодня мы сосредоточимся на произношении.', 'Today we’re focusing on pronunciation.')
    ], [['sich auf die Arbeit konzentrieren', 'сосредоточиться на работе', 'to concentrate on work'], ['sich voll konzentrieren', 'полностью сосредоточиться', 'to concentrate fully'], ['sich auf das Wesentliche konzentrieren', 'сосредоточиться на главном', 'to focus on the essentials']]),
    V('w9-sich-auseinandersetzen', 'sich auseinandersetzen', ['setzt sich auseinander', 'setzte sich auseinander', 'hat sich auseinandergesetzt'], 'C1', 'разбираться, серьёзно заниматься (mit)', 'to deal with, to look into', [
      ex('Mit dem Thema Rente sollte man sich früh [[auseinandersetzen]].', 'В теме пенсии стоит разобраться заранее.', 'It’s worth looking into pensions early on.'),
      ex('Der Film [[setzt]] sich kritisch mit der Vergangenheit [[auseinander]].', 'Фильм критически осмысляет прошлое.', 'The film takes a critical look at the past.')
    ], [['sich mit einem Thema auseinandersetzen', 'серьёзно заниматься темой', 'to engage with a topic'], ['sich kritisch auseinandersetzen', 'критически осмыслять', 'to engage critically'], ['sich mit der Kritik auseinandersetzen', 'разбираться с критикой', 'to deal with criticism']]),
    V('w9-widerspiegeln', 'widerspiegeln', ['spiegelt wider', 'spiegelte wider', 'hat widergespiegelt'], 'C1', 'отражать', 'to reflect', [
      ex('Die Preise [[spiegeln]] die hohe Nachfrage [[wider]].', 'Цены отражают высокий спрос.', 'The prices reflect the high demand.'),
      ex('Seine Bilder sollen den Alltag der Arbeiter [[widerspiegeln]].', 'Его картины призваны отражать будни рабочих.', 'His paintings are meant to reflect the workers’ daily lives.')
    ], [['die Realität widerspiegeln', 'отражать действительность', 'to reflect reality'], ['die Stimmung widerspiegeln', 'отражать настроение', 'to reflect the mood'], ['sich in etwas widerspiegeln', 'отражаться в чём-либо', 'to be reflected in something']]),
    V('w9-anregen', 'anregen', ['regt an', 'regte an', 'hat angeregt'], 'B2', 'побуждать, стимулировать; предлагать', 'to stimulate; to suggest', [
      ex('Der Vortrag hat mich zum Nachdenken [[angeregt]].', 'Доклад заставил меня задуматься.', 'The talk gave me food for thought.'),
      ex('Ein Spaziergang [[regt]] den Appetit [[an]].', 'Прогулка возбуждает аппетит.', 'A walk gives you an appetite.')
    ], [['zum Nachdenken anregen', 'заставить задуматься', 'to make people think'], ['die Fantasie anregen', 'будить фантазию', 'to stimulate the imagination'], ['den Kreislauf anregen', 'стимулировать кровообращение', 'to get the circulation going']]),
    V('w9-verzweifeln', 'verzweifeln', ['verzweifelt', 'verzweifelte', 'ist verzweifelt'], 'B2', 'отчаиваться (an + Dat.)', 'to despair', [
      ex('An dieser Steuererklärung könnte man [[verzweifeln]].', 'Из-за этой налоговой декларации можно впасть в отчаяние.', 'This tax return is enough to make you despair.'),
      ex('Nicht [[verzweifeln]], wir finden schon eine Lösung!', 'Не отчаивайся, мы найдём решение!', 'Don’t despair, we’ll find a solution!')
    ], [['an einer Aufgabe verzweifeln', 'отчаяться, решая задачу', 'to despair over a task'], ['es ist zum Verzweifeln', 'хоть вешайся (от отчаяния)', 'it’s enough to drive you to despair'], ['fast verzweifeln', 'чуть не отчаяться', 'to be close to despair']])
  ] });

  topic({ id: 'b2_core_change', name: 'Change & Make Happen', level: 'b2', desc: 'What makes things better, worse or different: ermöglichen, erweitern, verringern, gelingen, verschwinden.', scenario: { ru: 'я рассказываю, что изменилось в моём городе за последние десять лет. Ты спрашиваешь о причинах и последствиях.', en: 'I tell you what has changed in my town over the last ten years. You ask about causes and effects.' } });
  GT.register({ tab: 'words', topic: 'b2_core_change', items: [
    V('w9-ermoeglichen', 'ermöglichen', ['ermöglicht', 'ermöglichte', 'hat ermöglicht'], 'B2', 'делать возможным, позволять', 'to make possible, to enable', [
      ex('Ein Stipendium [[ermöglichte]] ihr das Studium im Ausland.', 'Стипендия позволила ей учиться за границей.', 'A scholarship made it possible for her to study abroad.'),
      ex('Die Rampe [[ermöglicht]] Rollstuhlfahrern den Zugang.', 'Пандус даёт доступ людям на колясках.', 'The ramp gives wheelchair users access.')
    ], [['jemandem das Studium ermöglichen', 'дать кому-либо возможность учиться', 'to make it possible for someone to study'], ['den Zugang ermöglichen', 'обеспечить доступ', 'to provide access'], ['einen Vergleich ermöglichen', 'позволять сравнить', 'to allow a comparison']]),
    V('w9-erweitern', 'erweitern', ['erweitert', 'erweiterte', 'hat erweitert'], 'B2', 'расширять', 'to expand, to broaden', [
      ex('Reisen [[erweitert]] den Horizont.', 'Путешествия расширяют кругозор.', 'Travel broadens the mind.'),
      ex('Der Supermarkt [[erweitert]] sein Angebot an frischem Fisch.', 'Супермаркет расширяет ассортимент свежей рыбы.', 'The supermarket is expanding its range of fresh fish.')
    ], [['den Wortschatz erweitern', 'расширять словарный запас', 'to expand one’s vocabulary'], ['das Angebot erweitern', 'расширять ассортимент', 'to expand the range'], ['seine Kenntnisse erweitern', 'расширять свои знания', 'to broaden one’s knowledge']]),
    V('w9-erhoehen', 'erhöhen', ['erhöht', 'erhöhte', 'hat erhöht'], 'B1', 'повышать, увеличивать', 'to increase, to raise', [
      ex('Der Vermieter will die Miete um 80 Euro [[erhöhen]].', 'Арендодатель хочет поднять плату на 80 евро.', 'The landlord wants to raise the rent by 80 euros.'),
      ex('Zu viel Salz [[erhöht]] den Blutdruck.', 'Избыток соли повышает давление.', 'Too much salt raises your blood pressure.')
    ], [['die Preise erhöhen', 'повышать цены', 'to raise prices'], ['das Risiko erhöhen', 'повышать риск', 'to increase the risk'], ['deutlich erhöhen', 'заметно увеличить', 'to increase significantly']]),
    V('w9-sinken', 'sinken', ['sinkt', 'sank', 'ist gesunken'], 'B1', 'падать, снижаться', 'to fall, to drop', [
      ex('In der Nacht [[sinken]] die Temperaturen unter null.', 'Ночью температура опустится ниже нуля.', 'Temperatures will drop below zero during the night.'),
      ex('Die Zahl der Unfälle ist zum Glück [[gesunken]].', 'К счастью, число аварий снизилось.', 'Fortunately, the number of accidents has fallen.')
    ], [['stark sinken', 'сильно падать', 'to fall sharply'], ['um zehn Prozent sinken', 'упасть на десять процентов', 'to fall by ten per cent'], ['auf fünf Grad sinken', 'опуститься до пяти градусов', 'to drop to five degrees']]),
    V('w9-reduzieren', 'reduzieren', ['reduziert', 'reduzierte', 'hat reduziert'], 'B1', 'сокращать, снижать', 'to reduce', [
      ex('Sie hat ihre Arbeitszeit auf dreißig Stunden [[reduziert]].', 'Она сократила рабочую неделю до тридцати часов.', 'She’s cut her working week to thirty hours.'),
      ex('Im Januar sind Winterjacken meistens [[reduziert]].', 'В январе зимние куртки обычно продают со скидкой.', 'Winter jackets are usually reduced in January.')
    ], [['die Kosten reduzieren', 'сокращать расходы', 'to reduce costs'], ['auf ein Minimum reduzieren', 'свести к минимуму', 'to reduce to a minimum'], ['den Zuckerkonsum reduzieren', 'есть меньше сахара', 'to cut down on sugar']]),
    V('w9-verringern', 'verringern', ['verringert', 'verringerte', 'hat verringert'], 'B2', 'уменьшать, сокращать', 'to reduce, to lessen', [
      ex('Der Fahrer [[verringerte]] vor der Kurve das Tempo.', 'Перед поворотом водитель сбавил скорость.', 'The driver slowed down before the bend.'),
      ex('Regelmäßige Bewegung [[verringert]] das Risiko eines Herzinfarkts.', 'Регулярное движение снижает риск инфаркта.', 'Regular exercise lowers the risk of a heart attack.')
    ], [['den Abstand verringern', 'сократить расстояние', 'to reduce the distance'], ['das Risiko verringern', 'снизить риск', 'to reduce the risk'], ['das Tempo verringern', 'сбавить скорость', 'to slow down']]),
    V('w9-vermindern', 'vermindern', ['vermindert', 'verminderte', 'hat vermindert'], 'C1', 'уменьшать, ослаблять', 'to reduce, to diminish', [
      ex('Das Medikament [[vermindert]] die Schmerzen nur für kurze Zeit.', 'Лекарство ослабляет боль лишь ненадолго.', 'The medicine only reduces the pain for a short time.'),
      ex('Neue Fenster sollen den Lärm deutlich [[vermindern]].', 'Новые окна должны заметно уменьшить шум.', 'New windows should cut the noise considerably.')
    ], [['die Belastung vermindern', 'уменьшить нагрузку', 'to reduce the strain'], ['verminderte Leistung', 'сниженная работоспособность', 'reduced performance'], ['die Gefahr vermindern', 'уменьшить опасность', 'to reduce the danger']]),
    V('w9-verbessern', 'verbessern', ['verbessert', 'verbesserte', 'hat verbessert'], 'B1', 'улучшать; исправлять', 'to improve; to correct', [
      ex('Durch die neue Software hat sich vieles [[verbessert]].', 'Благодаря новой программе многое улучшилось.', 'A lot has improved thanks to the new software.'),
      ex('Ich möchte meine Aussprache [[verbessern]].', 'Я хочу улучшить произношение.', 'I’d like to improve my pronunciation.')
    ], [['seine Noten verbessern', 'улучшить оценки', 'to improve one’s marks'], ['die Qualität verbessern', 'улучшить качество', 'to improve the quality'], ['sich deutlich verbessern', 'заметно улучшиться', 'to improve significantly']]),
    V('w9-vereinfachen', 'vereinfachen', ['vereinfacht', 'vereinfachte', 'hat vereinfacht'], 'B2', 'упрощать', 'to simplify', [
      ex('Das neue Formular [[vereinfacht]] den Antrag sehr.', 'Новый бланк сильно упрощает подачу заявления.', 'The new form makes applying a lot simpler.'),
      ex('Etwas [[vereinfacht]] gesagt: Wir haben zu wenig Geld.', 'Говоря упрощённо, у нас слишком мало денег.', 'To put it simply, we don’t have enough money.')
    ], [['den Ablauf vereinfachen', 'упростить процедуру', 'to simplify the procedure'], ['stark vereinfacht', 'сильно упрощённо', 'greatly simplified'], ['das Leben vereinfachen', 'упрощать жизнь', 'to make life simpler']]),
    V('w9-verkuerzen', 'verkürzen', ['verkürzt', 'verkürzte', 'hat verkürzt'], 'B2', 'сокращать (время, расстояние)', 'to shorten', [
      ex('Der neue Tunnel [[verkürzt]] die Fahrt um zwanzig Minuten.', 'Новый тоннель сокращает поездку на двадцать минут.', 'The new tunnel shortens the journey by twenty minutes.'),
      ex('Wegen guter Noten konnte er die Ausbildung [[verkürzen]].', 'Благодаря хорошим оценкам он смог сократить срок обучения.', 'Thanks to good marks he was able to shorten his training.')
    ], [['die Wartezeit verkürzen', 'сократить ожидание', 'to cut the waiting time'], ['die Arbeitszeit verkürzen', 'сократить рабочее время', 'to shorten working hours'], ['den Weg verkürzen', 'сократить путь', 'to shorten the route']]),
    V('w9-verlagern', 'verlagern', ['verlagert', 'verlagerte', 'hat verlagert'], 'C1', 'переносить, перемещать', 'to shift, to relocate', [
      ex('Der Konzern [[verlagert]] die Produktion nach Polen.', 'Концерн переносит производство в Польшу.', 'The group is relocating production to Poland.'),
      ex('Viele Gespräche haben sich ins Internet [[verlagert]].', 'Многие разговоры переместились в интернет.', 'Many conversations have moved online.')
    ], [['den Schwerpunkt verlagern', 'сместить акцент', 'to shift the focus'], ['die Produktion ins Ausland verlagern', 'перенести производство за границу', 'to move production abroad'], ['das Gewicht verlagern', 'перенести вес', 'to shift one’s weight']]),
    V('w9-verwandeln', 'verwandeln', ['verwandelt', 'verwandelte', 'hat verwandelt'], 'B2', 'превращать (in + Akk.)', 'to turn into, to transform', [
      ex('Der Schnee [[verwandelte]] die Stadt in ein Märchen.', 'Снег превратил город в сказку.', 'The snow turned the city into a fairy tale.'),
      ex('Mit ein paar Pflanzen lässt sich der Balkon in einen Garten [[verwandeln]].', 'Несколько растений — и балкон превращается в сад.', 'A few plants are enough to turn a balcony into a garden.')
    ], [['sich in etwas verwandeln', 'превратиться во что-либо', 'to turn into something'], ['ein Zimmer in ein Büro verwandeln', 'превратить комнату в кабинет', 'to turn a room into an office'], ['wie verwandelt sein', 'быть словно другим человеком', 'to be a changed person']]),
    V('w9-verschwinden', 'verschwinden', ['verschwindet', 'verschwand', 'ist verschwunden'], 'B1', 'исчезать, пропадать', 'to disappear', [
      ex('Mein Regenschirm ist spurlos [[verschwunden]].', 'Мой зонт бесследно пропал.', 'My umbrella has disappeared without a trace.'),
      ex('Die Flecken [[verschwinden]] nach dem ersten Waschen.', 'Пятна исчезнут после первой стирки.', 'The stains will disappear after the first wash.')
    ], [['spurlos verschwinden', 'бесследно исчезнуть', 'to disappear without a trace'], ['im Nebel verschwinden', 'исчезнуть в тумане', 'to vanish into the fog'], ['von der Bildfläche verschwinden', 'исчезнуть из виду', 'to disappear from the scene']]),
    V('w9-verbreiten', 'verbreiten', ['verbreitet', 'verbreitete', 'hat verbreitet'], 'B2', 'распространять', 'to spread', [
      ex('Wer hat dieses Gerücht [[verbreitet]]?', 'Кто распустил этот слух?', 'Who spread this rumour?'),
      ex('Die Nachricht [[verbreitete]] sich in wenigen Minuten.', 'Новость разошлась за несколько минут.', 'The news spread within minutes.')
    ], [['Gerüchte verbreiten', 'распускать слухи', 'to spread rumours'], ['gute Laune verbreiten', 'заражать хорошим настроением', 'to spread good cheer'], ['sich schnell verbreiten', 'быстро распространяться', 'to spread quickly']]),
    V('w9-sich-ausbreiten', 'sich ausbreiten', ['breitet sich aus', 'breitete sich aus', 'hat sich ausgebreitet'], 'B2', 'распространяться, расширяться', 'to spread', [
      ex('Das Feuer [[breitete]] sich schnell [[aus]].', 'Огонь быстро распространился.', 'The fire spread quickly.'),
      ex('In der Halle [[breitete]] sich eine peinliche Stille [[aus]].', 'В зале повисло неловкое молчание.', 'An awkward silence spread through the hall.')
    ], [['sich rasant ausbreiten', 'стремительно распространяться', 'to spread rapidly'], ['eine Decke ausbreiten', 'расстелить одеяло', 'to spread out a blanket'], ['sich weltweit ausbreiten', 'распространиться по всему миру', 'to spread worldwide']]),
    V('w9-entfalten', 'entfalten', ['entfaltet', 'entfaltete', 'hat entfaltet'], 'C1', 'раскрывать, развивать', 'to unfold, to develop', [
      ex('In kleinen Gruppen können sich die Kinder besser [[entfalten]].', 'В маленьких группах дети лучше раскрываются.', 'Children can develop better in small groups.'),
      ex('Der Tee [[entfaltet]] sein Aroma erst nach fünf Minuten.', 'Чай раскрывает аромат только через пять минут.', 'The tea only develops its flavour after five minutes.')
    ], [['sich frei entfalten', 'свободно развиваться', 'to develop freely'], ['seine Wirkung entfalten', 'подействовать', 'to take effect'], ['sein Talent entfalten', 'раскрыть свой талант', 'to develop one’s talent']]),
    V('w9-erzeugen', 'erzeugen', ['erzeugt', 'erzeugte', 'hat erzeugt'], 'B2', 'производить, вызывать', 'to produce, to generate', [
      ex('Die Anlage auf dem Dach [[erzeugt]] genug Strom für vier Personen.', 'Установка на крыше вырабатывает ток для четырёх человек.', 'The system on the roof generates enough electricity for four people.'),
      ex('Zu viele Vorgaben [[erzeugen]] nur unnötigen Stress.', 'Избыток требований только создаёт лишний стресс.', 'Too many rules only create unnecessary stress.')
    ], [['Strom erzeugen', 'вырабатывать электричество', 'to generate electricity'], ['Druck erzeugen', 'создавать давление', 'to create pressure'], ['Wärme erzeugen', 'производить тепло', 'to generate heat']]),
    V('w9-erneuern', 'erneuern', ['erneuert', 'erneuerte', 'hat erneuert'], 'B2', 'обновлять, продлевать', 'to renew, to replace', [
      ex('Im Sommer werden die Wasserleitungen [[erneuert]].', 'Летом будут менять водопроводные трубы.', 'The water pipes are being replaced in the summer.'),
      ex('Sie müssen Ihren Ausweis bald [[erneuern]] lassen.', 'Вам скоро нужно будет обновить удостоверение.', 'You’ll need to renew your ID card soon.')
    ], [['den Vertrag erneuern', 'продлить договор', 'to renew the contract'], ['das Dach erneuern', 'обновить крышу', 'to replace the roof'], ['komplett erneuern', 'полностью обновить', 'to replace completely']]),
    V('w9-gestalten', 'gestalten', ['gestaltet', 'gestaltete', 'hat gestaltet'], 'B2', 'оформлять, создавать, устраивать', 'to design, to organise', [
      ex('Die Kinder durften ihr Zimmer selbst [[gestalten]].', 'Детям разрешили самим оформить комнату.', 'The children were allowed to design their own room.'),
      ex('Wie [[gestaltest]] du deine Freizeit?', 'Как ты проводишь свободное время?', 'How do you spend your free time?')
    ], [['den Garten neu gestalten', 'по-новому оформить сад', 'to redesign the garden'], ['den Unterricht spannend gestalten', 'делать уроки интересными', 'to make lessons exciting'], ['sich schwierig gestalten', 'оказаться непростым', 'to prove difficult']]),
    V('w9-staerken', 'stärken', ['stärkt', 'stärkte', 'hat gestärkt'], 'B2', 'укреплять, усиливать', 'to strengthen', [
      ex('Schwimmen [[stärkt]] den Rücken.', 'Плавание укрепляет спину.', 'Swimming strengthens your back.'),
      ex('Das Lob hat ihr Selbstvertrauen [[gestärkt]].', 'Похвала укрепила её уверенность в себе.', 'The praise boosted her confidence.')
    ], [['das Immunsystem stärken', 'укреплять иммунитет', 'to strengthen the immune system'], ['jemandem den Rücken stärken', 'поддержать кого-либо', 'to back someone up'], ['den Zusammenhalt stärken', 'укреплять сплочённость', 'to strengthen solidarity']]),
    V('w9-mildern', 'mildern', ['mildert', 'milderte', 'hat gemildert'], 'C1', 'смягчать', 'to ease, to soften', [
      ex('Kaltes Wasser [[mildert]] den Schmerz nach einem Stich.', 'Холодная вода смягчает боль после укуса.', 'Cold water eases the pain after a sting.'),
      ex('Ein Löffel Sahne [[mildert]] die Schärfe der Soße.', 'Ложка сливок смягчает остроту соуса.', 'A spoonful of cream tones down the heat of the sauce.')
    ], [['die Folgen mildern', 'смягчить последствия', 'to soften the effects'], ['Schmerzen mildern', 'облегчать боль', 'to ease pain'], ['mildernde Umstände', 'смягчающие обстоятельства', 'mitigating circumstances']]),
    V('w9-begrenzen', 'begrenzen', ['begrenzt', 'begrenzte', 'hat begrenzt'], 'B2', 'ограничивать (auf + Akk.)', 'to limit', [
      ex('Die Teilnehmerzahl ist auf zwölf [[begrenzt]].', 'Число участников ограничено двенадцатью.', 'The number of participants is limited to twelve.'),
      ex('Die Feuerwehr konnte den Schaden [[begrenzen]].', 'Пожарные сумели ограничить ущерб.', 'The fire brigade managed to limit the damage.')
    ], [['den Schaden begrenzen', 'ограничить ущерб', 'to limit the damage'], ['zeitlich begrenzen', 'ограничить по времени', 'to set a time limit on'], ['die Ausgaben begrenzen', 'ограничить расходы', 'to limit spending']]),
    V('w9-beenden', 'beenden', ['beendet', 'beendete', 'hat beendet'], 'B1', 'заканчивать, прекращать', 'to end, to finish', [
      ex('Nach vier Jahren [[beendete]] sie die Beziehung.', 'Через четыре года она разорвала отношения.', 'After four years she ended the relationship.'),
      ex('Bitte [[beenden]] Sie das Programm und starten Sie es neu.', 'Закройте программу и запустите её снова.', 'Please close the program and restart it.')
    ], [['ein Gespräch beenden', 'закончить разговор', 'to end a conversation'], ['das Studium beenden', 'закончить учёбу', 'to finish one’s studies'], ['vorzeitig beenden', 'завершить досрочно', 'to end early']]),
    V('w9-enden', 'enden', ['endet', 'endete', 'hat geendet'], 'B1', 'кончаться, завершаться', 'to end', [
      ex('Der Kurs [[endet]] mit einer kleinen Prüfung.', 'Курс завершается небольшим экзаменом.', 'The course ends with a short exam.'),
      ex('Der Streit [[endete]] vor Gericht.', 'Спор закончился в суде.', 'The dispute ended up in court.')
    ], [['tragisch enden', 'закончиться трагически', 'to end tragically'], ['mit einem Kompromiss enden', 'закончиться компромиссом', 'to end in a compromise'], ['an der Grenze enden', 'кончаться на границе', 'to end at the border']]),
    V('w9-existieren', 'existieren', ['existiert', 'existierte', 'hat existiert'], 'B2', 'существовать', 'to exist', [
      ex('Das alte Kino [[existiert]] schon lange nicht mehr.', 'Старого кинотеатра давно уже нет.', 'The old cinema has been gone for years.'),
      ex('Für dieses Gerät [[existiert]] leider keine Anleitung.', 'К сожалению, инструкции к этому прибору не существует.', 'Unfortunately there are no instructions for this device.')
    ], [['nicht mehr existieren', 'больше не существовать', 'to no longer exist'], ['nur auf dem Papier existieren', 'существовать только на бумаге', 'to exist only on paper'], ['seit Jahrhunderten existieren', 'существовать веками', 'to have existed for centuries']]),
    V('w9-stattfinden', 'stattfinden', ['findet statt', 'fand statt', 'hat stattgefunden'], 'B1', 'состояться, проходить', 'to take place', [
      ex('Das Konzert [[findet]] bei jedem Wetter [[statt]].', 'Концерт состоится в любую погоду.', 'The concert will take place whatever the weather.'),
      ex('Die Besprechung hat gestern nicht [[stattgefunden]].', 'Вчера совещание не состоялось.', 'The meeting didn’t take place yesterday.')
    ], [['im Freien stattfinden', 'проходить на открытом воздухе', 'to take place outdoors'], ['online stattfinden', 'проходить онлайн', 'to take place online'], ['wie geplant stattfinden', 'состояться по плану', 'to go ahead as planned']]),
    V('w9-funktionieren', 'funktionieren', ['funktioniert', 'funktionierte', 'hat funktioniert'], 'B1', 'работать, функционировать', 'to work, to function', [
      ex('Der Aufzug [[funktioniert]] seit gestern nicht.', 'Лифт не работает со вчерашнего дня.', 'The lift hasn’t been working since yesterday.'),
      ex('Kannst du mir erklären, wie das [[funktioniert]]?', 'Можешь объяснить, как это работает?', 'Can you explain to me how this works?')
    ], [['einwandfrei funktionieren', 'работать безупречно', 'to work perfectly'], ['nicht richtig funktionieren', 'работать неправильно', 'not to work properly'], ['reibungslos funktionieren', 'работать без сбоев', 'to run smoothly']]),
    V('w9-gelingen', 'gelingen', ['gelingt', 'gelang', 'ist gelungen'], 'B1', 'удаваться (jemandem)', 'to succeed, to manage', [
      ex('Mir ist der Kuchen diesmal wirklich [[gelungen]].', 'На этот раз пирог мне правда удался.', 'My cake really turned out well this time.'),
      ex('Es [[gelang]] ihm nicht, die Tür zu öffnen.', 'Ему не удалось открыть дверь.', 'He didn’t manage to open the door.')
    ], [['auf Anhieb gelingen', 'удаться с первого раза', 'to work first time'], ['gut gelungen sein', 'хорошо получиться', 'to have turned out well'], ['jemandem gelingt alles', 'кому-либо всё удаётся', 'someone succeeds at everything']]),
    V('w9-gelangen', 'gelangen', ['gelangt', 'gelangte', 'ist gelangt'], 'C1', 'попадать, достигать', 'to get to, to reach', [
      ex('Durch diese Tür [[gelangt]] man in den Hof.', 'Через эту дверь попадают во двор.', 'This door takes you into the courtyard.'),
      ex('Wie sind die Fotos an die Presse [[gelangt]]?', 'Как фотографии попали в прессу?', 'How did the photos get to the press?')
    ], [['ans Ziel gelangen', 'достичь цели', 'to reach one’s goal'], ['an die Öffentlichkeit gelangen', 'стать достоянием гласности', 'to become public'], ['in falsche Hände gelangen', 'попасть в чужие руки', 'to fall into the wrong hands']]),
    V('w9-erreichen', 'erreichen', ['erreicht', 'erreichte', 'hat erreicht'], 'B1', 'достигать; дозваниваться', 'to reach, to achieve', [
      ex('Ich habe dich den ganzen Tag nicht [[erreicht]].', 'Я весь день не мог до тебя дозвониться.', 'I couldn’t get hold of you all day.'),
      ex('Mit Schreien [[erreichst]] du bei ihm gar nichts.', 'Криком ты от него ничего не добьёшься.', 'Shouting won’t get you anywhere with him.')
    ], [['ein Ziel erreichen', 'достичь цели', 'to reach a goal'], ['den Zug erreichen', 'успеть на поезд', 'to catch the train'], ['telefonisch erreichen', 'связаться по телефону', 'to reach by phone']]),
    V('w9-erlangen', 'erlangen', ['erlangt', 'erlangte', 'hat erlangt'], 'C1', 'получать, обретать', 'to gain, to obtain', [
      ex('Durch das Video [[erlangte]] sie weltweite Bekanntheit.', 'Благодаря этому видео она получила мировую известность.', 'The video brought her worldwide fame.'),
      ex('Wie [[erlangt]] man die deutsche Staatsangehörigkeit?', 'Как получают немецкое гражданство?', 'How do you obtain German citizenship?')
    ], [['Berühmtheit erlangen', 'обрести известность', 'to gain fame'], ['Gewissheit erlangen', 'обрести уверенность', 'to gain certainty'], ['die Unabhängigkeit erlangen', 'получить независимость', 'to gain independence']]),
    V('w9-erfuellen', 'erfüllen', ['erfüllt', 'erfüllte', 'hat erfüllt'], 'B1', 'выполнять, исполнять', 'to fulfil, to meet', [
      ex('Mit der Reise hat er sich einen Traum [[erfüllt]].', 'Этой поездкой он осуществил свою мечту.', 'The trip was a dream come true for him.'),
      ex('Leider [[erfüllen]] Sie die Voraussetzungen nicht.', 'К сожалению, вы не соответствуете требованиям.', 'Unfortunately you don’t meet the requirements.')
    ], [['einen Wunsch erfüllen', 'исполнить желание', 'to grant a wish'], ['die Erwartungen erfüllen', 'оправдать ожидания', 'to meet expectations'], ['eine Aufgabe erfüllen', 'выполнить задачу', 'to fulfil a task']]),
    V('w9-ergaenzen', 'ergänzen', ['ergänzt', 'ergänzte', 'hat ergänzt'], 'B1', 'дополнять', 'to add, to complement', [
      ex('[[Ergänzen]] Sie bitte die fehlenden Wörter.', 'Вставьте пропущенные слова.', 'Please fill in the missing words.'),
      ex('Die beiden [[ergänzen]] sich perfekt.', 'Эти двое идеально дополняют друг друга.', 'The two of them complement each other perfectly.')
    ], [['sich gut ergänzen', 'хорошо дополнять друг друга', 'to complement each other well'], ['eine Liste ergänzen', 'дополнить список', 'to add to a list'], ['fehlende Angaben ergänzen', 'добавить недостающие данные', 'to add missing details']]),
    V('w9-hinzufuegen', 'hinzufügen', ['fügt hinzu', 'fügte hinzu', 'hat hinzugefügt'], 'B2', 'добавлять', 'to add', [
      ex('Zum Schluss etwas Salz [[hinzufügen]].', 'В конце добавить немного соли.', 'Finally, add a little salt.'),
      ex('Dem habe ich nichts [[hinzuzufügen]].', 'Мне нечего к этому добавить.', 'I have nothing to add to that.')
    ], [['eine Zutat hinzufügen', 'добавить ингредиент', 'to add an ingredient'], ['einen Kommentar hinzufügen', 'добавить комментарий', 'to add a comment'], ['nichts hinzuzufügen haben', 'нечего добавить', 'to have nothing to add']]),
    V('w9-entfernen', 'entfernen', ['entfernt', 'entfernte', 'hat entfernt'], 'B1', 'удалять, убирать', 'to remove', [
      ex('Wie [[entfernt]] man Rotwein aus dem Teppich?', 'Как вывести красное вино с ковра?', 'How do you get red wine out of a carpet?'),
      ex('Der Zahnarzt musste den Zahn [[entfernen]].', 'Зубному врачу пришлось удалить зуб.', 'The dentist had to take the tooth out.')
    ], [['einen Fleck entfernen', 'вывести пятно', 'to remove a stain'], ['operativ entfernen', 'удалить хирургически', 'to remove surgically'], ['sich vom Ziel entfernen', 'удаляться от цели', 'to move away from the goal']]),
    V('w9-entnehmen', 'entnehmen', ['entnimmt', 'entnahm', 'hat entnommen'], 'C1', 'брать (из чего-либо), узнавать', 'to take (from), to gather (from)', [
      ex('Die Öffnungszeiten [[entnehmen]] Sie bitte unserer Website.', 'Часы работы смотрите на нашем сайте.', 'Please see our website for opening times.'),
      ex('Die Ärztin [[entnahm]] ihm etwas Blut.', 'Врач взяла у него немного крови.', 'The doctor took some blood from him.')
    ], [['eine Probe entnehmen', 'взять пробу', 'to take a sample'], ['Blut entnehmen', 'брать кровь', 'to take blood'], ['einem Text Informationen entnehmen', 'извлечь информацию из текста', 'to take information from a text']]),
    V('w9-vernichten', 'vernichten', ['vernichtet', 'vernichtete', 'hat vernichtet'], 'B2', 'уничтожать', 'to destroy', [
      ex('Der Hagel hat die ganze Ernte [[vernichtet]].', 'Град уничтожил весь урожай.', 'The hail destroyed the entire harvest.'),
      ex('Alte Kontoauszüge sollte man [[vernichten]], nicht einfach wegwerfen.', 'Старые банковские выписки нужно уничтожать, а не просто выбрасывать.', 'You should shred old bank statements, not just throw them away.')
    ], [['Beweise vernichten', 'уничтожать улики', 'to destroy evidence'], ['Arbeitsplätze vernichten', 'уничтожать рабочие места', 'to destroy jobs'], ['Akten vernichten', 'уничтожать документы', 'to destroy files']]),
    V('w9-bedrohen', 'bedrohen', ['bedroht', 'bedrohte', 'hat bedroht'], 'B2', 'угрожать (кому-либо)', 'to threaten', [
      ex('Ein Mann [[bedrohte]] die Kassiererin mit einem Messer.', 'Мужчина угрожал кассиру ножом.', 'A man threatened the cashier with a knife.'),
      ex('Viele Tierarten sind vom Aussterben [[bedroht]].', 'Многим видам животных грозит вымирание.', 'Many animal species are threatened with extinction.')
    ], [['vom Aussterben bedroht', 'находящийся под угрозой вымирания', 'threatened with extinction'], ['mit einer Waffe bedrohen', 'угрожать оружием', 'to threaten with a weapon'], ['sich bedroht fühlen', 'чувствовать угрозу', 'to feel threatened']]),
    V('w9-drohen', 'drohen', ['droht', 'drohte', 'hat gedroht'], 'B2', 'грозить, угрожать (jemandem mit)', 'to threaten', [
      ex('Er [[drohte]] mit dem Anwalt.', 'Он пригрозил адвокатом.', 'He threatened to bring in his lawyer.'),
      ex('Dem Betrieb [[droht]] die Schließung.', 'Предприятию грозит закрытие.', 'The business is facing closure.')
    ], [['mit einer Klage drohen', 'грозить иском', 'to threaten legal action'], ['es droht Regen', 'вот-вот пойдёт дождь', 'it’s threatening to rain'], ['zu scheitern drohen', 'быть на грани провала', 'to be in danger of failing']]),
    V('w9-belasten', 'belasten', ['belastet', 'belastete', 'hat belastet'], 'B2', 'нагружать, обременять', 'to put a strain on, to weigh on', [
      ex('Der Streit mit ihrem Bruder [[belastet]] sie sehr.', 'Ссора с братом очень её тяготит.', 'The row with her brother is weighing on her.'),
      ex('Die vielen Autos [[belasten]] die Luft in der Innenstadt.', 'Обилие машин загрязняет воздух в центре.', 'All the cars pollute the air in the city centre.')
    ], [['die Umwelt belasten', 'вредить окружающей среде', 'to harm the environment'], ['jemanden seelisch belasten', 'тяготить кого-либо', 'to put an emotional strain on someone'], ['den Rücken belasten', 'нагружать спину', 'to put a strain on one’s back']]),
    V('w9-behindern', 'behindern', ['behindert', 'behinderte', 'hat behindert'], 'B1', 'мешать, затруднять', 'to obstruct, to hinder', [
      ex('Ein umgestürzter Baum [[behindert]] den Verkehr.', 'Упавшее дерево мешает движению.', 'A fallen tree is holding up the traffic.'),
      ex('Neugierige haben die Rettungskräfte bei der Arbeit [[behindert]].', 'Зеваки мешали спасателям работать.', 'Onlookers got in the way of the rescue workers.')
    ], [['den Verkehr behindern', 'затруднять движение', 'to obstruct traffic'], ['die Sicht behindern', 'загораживать обзор', 'to block the view'], ['die Ermittlungen behindern', 'мешать расследованию', 'to hinder the investigation']]),
    V('w9-hindern', 'hindern', ['hindert', 'hinderte', 'hat gehindert'], 'B2', 'мешать, не давать (an + Dat.)', 'to prevent, to stop', [
      ex('Niemand [[hindert]] dich daran, die Wahrheit zu sagen.', 'Никто не мешает тебе сказать правду.', 'Nobody is stopping you from telling the truth.'),
      ex('Die Angst hat mich am Sprechen [[gehindert]].', 'Страх не давал мне говорить.', 'Fear kept me from speaking.')
    ], [['jemanden an der Arbeit hindern', 'мешать кому-либо работать', 'to stop someone from working'], ['am Weitergehen hindern', 'не дать пройти дальше', 'to stop from going any further'], ['sich nicht hindern lassen', 'не дать себя остановить', 'not to let oneself be stopped']]),
    V('w9-betreffen', 'betreffen', ['betrifft', 'betraf', 'hat betroffen'], 'B2', 'касаться, затрагивать', 'to concern, to affect', [
      ex('Die Änderung [[betrifft]] nur neue Verträge.', 'Изменение касается только новых договоров.', 'The change only affects new contracts.'),
      ex('Was das Essen [[betrifft]], bin ich nicht wählerisch.', 'Что касается еды, я не привередлив.', 'As far as food is concerned, I’m not fussy.')
    ], [['was mich betrifft', 'что касается меня', 'as far as I’m concerned'], ['alle betreffen', 'касаться всех', 'to concern everyone'], ['direkt betreffen', 'касаться напрямую', 'to affect directly']]),
    V('w9-dienen', 'dienen', ['dient', 'diente', 'hat gedient'], 'B1', 'служить (als, zu)', 'to serve (as)', [
      ex('Der Keller [[dient]] uns als Werkstatt.', 'Подвал служит нам мастерской.', 'We use the cellar as a workshop.'),
      ex('Die Fragen [[dienen]] nur zur Vorbereitung.', 'Вопросы служат лишь для подготовки.', 'The questions are only there to help you prepare.')
    ], [['als Beispiel dienen', 'служить примером', 'to serve as an example'], ['der Sicherheit dienen', 'служить целям безопасности', 'to be for safety reasons'], ['einem guten Zweck dienen', 'служить благой цели', 'to serve a good cause']]),
    V('w9-genuegen', 'genügen', ['genügt', 'genügte', 'hat genügt'], 'B1', 'быть достаточным, хватать', 'to be enough', [
      ex('Für den Anfang [[genügt]] ein einfaches Wörterbuch.', 'Для начала хватит простого словаря.', 'A simple dictionary is enough to start with.'),
      ex('Ein kurzer Anruf hätte [[genügt]].', 'Хватило бы и короткого звонка.', 'A quick phone call would have been enough.')
    ], [['den Anforderungen genügen', 'соответствовать требованиям', 'to meet the requirements'], ['ein Blick genügt', 'достаточно одного взгляда', 'one look is enough'], ['vollauf genügen', 'вполне хватать', 'to be quite sufficient']]),
    V('w9-reichen', 'reichen', ['reicht', 'reichte', 'hat gereicht'], 'B1', 'хватать; передавать', 'to be enough; to pass', [
      ex('[[Reicht]] das Brot noch bis morgen?', 'Хлеба ещё хватит до завтра?', 'Will the bread last until tomorrow?'),
      ex('Mir [[reicht]] es jetzt, ich gehe!', 'С меня хватит, я ухожу!', 'I’ve had enough, I’m leaving!')
    ], [['die Zeit reicht nicht', 'времени не хватает', 'there isn’t enough time'], ['jemandem die Hand reichen', 'подать кому-либо руку', 'to hold out one’s hand to someone'], ['bis zum Boden reichen', 'доставать до пола', 'to reach the floor']]),
    V('w9-reagieren', 'reagieren', ['reagiert', 'reagierte', 'hat reagiert'], 'B1', 'реагировать (auf + Akk.)', 'to react', [
      ex('Wie hat dein Chef auf die Kündigung [[reagiert]]?', 'Как твой начальник отреагировал на увольнение?', 'How did your boss react when you handed in your notice?'),
      ex('Meine Haut [[reagiert]] empfindlich auf Sonne.', 'Моя кожа чувствительна к солнцу.', 'My skin is sensitive to the sun.')
    ], [['schnell reagieren', 'быстро реагировать', 'to react quickly'], ['auf eine Mail reagieren', 'ответить на письмо', 'to respond to an email'], ['gelassen reagieren', 'спокойно отреагировать', 'to react calmly']]),
    V('w9-regeln', 'regeln', ['regelt', 'regelte', 'hat geregelt'], 'B1', 'регулировать, улаживать', 'to settle, to regulate', [
      ex('Keine Sorge, ich [[regle]] das.', 'Не волнуйся, я это улажу.', 'Don’t worry, I’ll sort it out.'),
      ex('Der Vertrag [[regelt]] auch die Kündigungsfrist.', 'Договор регулирует и срок уведомления об увольнении.', 'The contract also covers the notice period.')
    ], [['den Verkehr regeln', 'регулировать движение', 'to direct traffic'], ['gesetzlich geregelt', 'регулируемый законом', 'regulated by law'], ['eine Angelegenheit regeln', 'уладить дело', 'to settle a matter']]),
    V('w9-zwingen', 'zwingen', ['zwingt', 'zwang', 'hat gezwungen'], 'B1', 'заставлять, вынуждать', 'to force', [
      ex('Niemand [[zwingt]] dich mitzukommen.', 'Никто не заставляет тебя идти с нами.', 'Nobody’s forcing you to come along.'),
      ex('Eine Verletzung [[zwang]] ihn zum Aufgeben.', 'Травма заставила его сдаться.', 'An injury forced him to give up.')
    ], [['zu einer Entscheidung zwingen', 'вынудить принять решение', 'to force someone to make a decision'], ['sich gezwungen sehen', 'быть вынужденным', 'to feel compelled'], ['sich zum Lernen zwingen', 'заставлять себя учиться', 'to force oneself to study']]),
    V('w9-beibehalten', 'beibehalten', ['behält bei', 'behielt bei', 'hat beibehalten'], 'C1', 'сохранять, оставлять прежним', 'to keep, to maintain', [
      ex('Wir wollen den alten Namen [[beibehalten]].', 'Мы хотим сохранить старое название.', 'We want to keep the old name.'),
      ex('Sie [[behielt]] ihre Gewohnheiten auch im Ausland [[bei]].', 'Она и за границей сохранила свои привычки.', 'She kept up her habits even when living abroad.')
    ], [['eine Tradition beibehalten', 'сохранять традицию', 'to keep up a tradition'], ['das Tempo beibehalten', 'сохранять темп', 'to keep up the pace'], ['unverändert beibehalten', 'оставить без изменений', 'to keep unchanged']])
  ] });

  topic({ id: 'b2_core_act', name: 'Act & Decide', level: 'b2', desc: 'Helping, managing, daring, giving up: unterstützen, verfügen, wagen, verzichten, zurückgreifen.', scenario: { ru: 'я руковожу небольшой командой и должен принять трудное решение. Ты — коллега и советуешь, как поступить.', en: 'I run a small team and have to make a difficult decision. You are a colleague and advise me on what to do.' } });
  GT.register({ tab: 'words', topic: 'b2_core_act', items: [
    V('w9-unterstuetzen', 'unterstützen', ['unterstützt', 'unterstützte', 'hat unterstützt'], 'B1', 'поддерживать, помогать', 'to support', [
      ex('Meine Eltern haben mich im Studium finanziell [[unterstützt]].', 'Во время учёбы родители помогали мне деньгами.', 'My parents supported me financially while I was studying.'),
      ex('Wer [[unterstützt]] diesen Vorschlag?', 'Кто поддерживает это предложение?', 'Who supports this proposal?')
    ], [['finanziell unterstützen', 'поддерживать материально', 'to support financially'], ['sich gegenseitig unterstützen', 'поддерживать друг друга', 'to support each other'], ['tatkräftig unterstützen', 'активно помогать', 'to give active support']]),
    V('w9-verteidigen', 'verteidigen', ['verteidigt', 'verteidigte', 'hat verteidigt'], 'B2', 'защищать', 'to defend', [
      ex('Sie [[verteidigte]] ihren kleinen Bruder gegen die anderen.', 'Она защищала младшего брата от остальных.', 'She defended her little brother against the others.'),
      ex('Der Anwalt [[verteidigt]] auch prominente Kunden.', 'Адвокат защищает и известных клиентов.', 'The lawyer also defends famous clients.')
    ], [['seine Meinung verteidigen', 'отстаивать своё мнение', 'to defend one’s opinion'], ['den Titel verteidigen', 'защитить титул', 'to defend the title'], ['jemanden vor Gericht verteidigen', 'защищать кого-либо в суде', 'to defend someone in court']]),
    V('w9-bekaempfen', 'bekämpfen', ['bekämpft', 'bekämpfte', 'hat bekämpft'], 'B2', 'бороться (с чем-либо)', 'to fight, to combat', [
      ex('Die Stadt will den Müll in den Parks [[bekämpfen]].', 'Город хочет бороться с мусором в парках.', 'The city wants to tackle the litter in its parks.'),
      ex('Mit Kaffee [[bekämpft]] er seine Müdigkeit.', 'Кофе он борется с усталостью.', 'He fights his tiredness with coffee.')
    ], [['die Armut bekämpfen', 'бороться с бедностью', 'to fight poverty'], ['eine Krankheit bekämpfen', 'бороться с болезнью', 'to fight a disease'], ['die Ursachen bekämpfen', 'бороться с причинами', 'to tackle the causes']]),
    V('w9-sich-wehren', 'sich wehren', ['wehrt sich', 'wehrte sich', 'hat sich gewehrt'], 'B2', 'защищаться, сопротивляться (gegen)', 'to defend oneself, to resist', [
      ex('Die Mieter [[wehren]] sich gegen die Mieterhöhung.', 'Жильцы борются против повышения квартплаты.', 'The tenants are fighting the rent increase.'),
      ex('Warum hast du dich nicht [[gewehrt]]?', 'Почему ты не дал отпор?', 'Why didn’t you stand up for yourself?')
    ], [['sich gegen Vorwürfe wehren', 'защищаться от обвинений', 'to defend oneself against accusations'], ['sich mit Händen und Füßen wehren', 'отбиваться руками и ногами', 'to fight tooth and nail'], ['sich juristisch wehren', 'защищаться через суд', 'to take legal action in response']]),
    V('w9-widerstehen', 'widerstehen', ['widersteht', 'widerstand', 'hat widerstanden'], 'C1', 'устоять (+ Dat.)', 'to resist', [
      ex('Frischem Brot kann ich einfach nicht [[widerstehen]].', 'Перед свежим хлебом я просто не могу устоять.', 'I simply can’t resist fresh bread.'),
      ex('Er [[widerstand]] der Versuchung, ihr sofort zu antworten.', 'Он устоял перед искушением ответить ей сразу.', 'He resisted the temptation to answer her at once.')
    ], [['der Versuchung widerstehen', 'устоять перед искушением', 'to resist temptation'], ['dem Druck widerstehen', 'выдержать давление', 'to withstand the pressure'], ['kaum zu widerstehen', 'трудно устоять', 'hard to resist']]),
    V('w9-beschuetzen', 'beschützen', ['beschützt', 'beschützte', 'hat beschützt'], 'B2', 'защищать, оберегать (vor + Dat.)', 'to protect', [
      ex('Der große Hund [[beschützt]] die ganze Familie.', 'Большая собака охраняет всю семью.', 'The big dog protects the whole family.'),
      ex('Eltern können ihre Kinder nicht vor allem [[beschützen]].', 'Родители не могут уберечь детей от всего.', 'Parents can’t protect their children from everything.')
    ], [['vor Gefahren beschützen', 'оберегать от опасностей', 'to protect from danger'], ['sich beschützt fühlen', 'чувствовать себя защищённым', 'to feel protected'], ['seine Familie beschützen', 'защищать свою семью', 'to protect one’s family']]),
    V('w9-befreien', 'befreien', ['befreit', 'befreite', 'hat befreit'], 'B2', 'освобождать (von, aus)', 'to free, to release', [
      ex('Die Feuerwehr [[befreite]] eine Katze aus dem Schacht.', 'Пожарные вызволили кошку из шахты.', 'The fire brigade freed a cat from the shaft.'),
      ex('Mit dem Attest ist sie vom Sport [[befreit]].', 'По справке она освобождена от физкультуры.', 'Her doctor’s note excuses her from PE.')
    ], [['von der Steuer befreit', 'освобождённый от налога', 'tax-exempt'], ['sich aus einer schwierigen Lage befreien', 'выбраться из трудного положения', 'to get out of a difficult situation'], ['Geiseln befreien', 'освободить заложников', 'to free hostages']]),
    V('w9-erlauben', 'erlauben', ['erlaubt', 'erlaubte', 'hat erlaubt'], 'B1', 'разрешать, позволять', 'to allow', [
      ex('Meine Eltern [[erlaubten]] mir nicht, so spät auszugehen.', 'Родители не разрешали мне так поздно гулять.', 'My parents didn’t allow me to go out so late.'),
      ex('Hunde sind hier nicht [[erlaubt]].', 'С собаками сюда нельзя.', 'Dogs aren’t allowed here.')
    ], [['Rauchen nicht erlaubt', 'курить запрещено', 'no smoking'], ['sich etwas erlauben können', 'мочь себе что-либо позволить', 'to be able to afford something'], ['wenn das Wetter es erlaubt', 'если позволит погода', 'weather permitting']]),
    V('w9-erteilen', 'erteilen', ['erteilt', 'erteilte', 'hat erteilt'], 'C1', 'давать, выдавать (официально)', 'to give, to grant', [
      ex('Die Behörde [[erteilte]] uns endlich die Genehmigung.', 'Ведомство наконец выдало нам разрешение.', 'The authority finally granted us the permit.'),
      ex('Auskünfte [[erteilen]] wir nur telefonisch.', 'Справки даём только по телефону.', 'We only give information by phone.')
    ], [['eine Genehmigung erteilen', 'выдать разрешение', 'to grant permission'], ['einen Auftrag erteilen', 'дать заказ', 'to place an order'], ['jemandem das Wort erteilen', 'предоставить кому-либо слово', 'to give someone the floor']]),
    V('w9-verleihen', 'verleihen', ['verleiht', 'verlieh', 'hat verliehen'], 'B2', 'давать напрокат; присуждать', 'to lend, to hire out; to award', [
      ex('Der Laden am Strand [[verleiht]] Fahrräder.', 'Магазин у пляжа даёт велосипеды напрокат.', 'The shop on the beach hires out bikes.'),
      ex('Bücher [[verleihe]] ich nur noch ungern.', 'Книги я теперь даю неохотно.', 'I don’t like lending books any more.')
    ], [['Fahrräder verleihen', 'давать велосипеды напрокат', 'to hire out bikes'], ['einen Preis verleihen', 'присудить премию', 'to award a prize'], ['Geld verleihen', 'давать деньги в долг', 'to lend money']]),
    V('w9-ernennen', 'ernennen', ['ernennt', 'ernannte', 'hat ernannt'], 'C1', 'назначать (zu)', 'to appoint', [
      ex('Der Vorstand [[ernannte]] sie zur neuen Leiterin.', 'Правление назначило её новым руководителем.', 'The board appointed her as the new head.'),
      ex('Er wurde zum Botschafter in Wien [[ernannt]].', 'Его назначили послом в Вене.', 'He was appointed ambassador in Vienna.')
    ], [['zum Nachfolger ernennen', 'назначить преемником', 'to name as successor'], ['offiziell ernennen', 'официально назначить', 'to appoint officially'], ['zum Ehrenbürger ernennen', 'сделать почётным гражданином', 'to make an honorary citizen']]),
    V('w9-verwalten', 'verwalten', ['verwaltet', 'verwaltete', 'hat verwaltet'], 'B2', 'управлять, заведовать', 'to manage, to administer', [
      ex('Eine Firma aus Köln [[verwaltet]] das Haus.', 'Домом управляет фирма из Кёльна.', 'A company from Cologne manages the building.'),
      ex('Wer [[verwaltet]] eigentlich die Vereinskasse?', 'А кто заведует кассой клуба?', 'Who looks after the club’s funds, by the way?')
    ], [['ein Budget verwalten', 'распоряжаться бюджетом', 'to manage a budget'], ['Passwörter verwalten', 'управлять паролями', 'to manage passwords'], ['ein Vermögen verwalten', 'управлять капиталом', 'to manage a fortune']]),
    V('w9-verfuegen', 'verfügen', ['verfügt', 'verfügte', 'hat verfügt'], 'C1', 'располагать, иметь (über + Akk.)', 'to have (at one’s disposal)', [
      ex('Das Hotel [[verfügt]] über einen eigenen Strand.', 'У отеля есть собственный пляж.', 'The hotel has its own beach.'),
      ex('Die Bewerberin [[verfügt]] über sehr gute Sprachkenntnisse.', 'Кандидатка отлично владеет языками.', 'The applicant has very good language skills.')
    ], [['über Erfahrung verfügen', 'иметь опыт', 'to have experience'], ['frei über sein Geld verfügen', 'свободно распоряжаться своими деньгами', 'to be free to spend one’s money as one likes'], ['über genug Zeit verfügen', 'располагать достаточным временем', 'to have enough time']]),
    V('w9-investieren', 'investieren', ['investiert', 'investierte', 'hat investiert'], 'B2', 'вкладывать, инвестировать (in + Akk.)', 'to invest', [
      ex('Die Bahn [[investiert]] Milliarden in neue Strecken.', 'Железная дорога вкладывает миллиарды в новые линии.', 'The railway is investing billions in new lines.'),
      ex('In dieses Projekt habe ich viel Zeit [[investiert]].', 'В этот проект я вложил много времени.', 'I’ve put a lot of time into this project.')
    ], [['Geld investieren', 'вкладывать деньги', 'to invest money'], ['in die Zukunft investieren', 'вкладываться в будущее', 'to invest in the future'], ['viel Mühe investieren', 'вложить много сил', 'to put in a lot of effort']]),
    V('w9-profitieren', 'profitieren', ['profitiert', 'profitierte', 'hat profitiert'], 'B2', 'извлекать пользу, выигрывать (von)', 'to benefit', [
      ex('Von der neuen Linie [[profitieren]] vor allem die Vororte.', 'От новой линии выиграют прежде всего пригороды.', 'The suburbs will benefit most from the new line.'),
      ex('Ich habe von ihrer Erfahrung sehr [[profitiert]].', 'Её опыт мне очень помог.', 'I’ve benefited a great deal from her experience.')
    ], [['von etwas profitieren', 'извлекать выгоду из чего-либо', 'to benefit from something'], ['gegenseitig profitieren', 'получать взаимную выгоду', 'to benefit mutually'], ['finanziell profitieren', 'выигрывать в деньгах', 'to benefit financially']]),
    V('w9-pruefen', 'prüfen', ['prüft', 'prüfte', 'hat geprüft'], 'B1', 'проверять', 'to check, to examine', [
      ex('Bitte [[prüfen]] Sie, ob alle Angaben stimmen.', 'Проверьте, пожалуйста, все ли данные верны.', 'Please check that all the details are correct.'),
      ex('Wir [[prüfen]] Ihren Antrag und melden uns.', 'Мы рассмотрим вашу заявку и свяжемся с вами.', 'We’ll look at your application and get back to you.')
    ], [['sorgfältig prüfen', 'тщательно проверить', 'to check carefully'], ['die Rechnung prüfen', 'проверить счёт', 'to check the bill'], ['auf Fehler prüfen', 'проверить на ошибки', 'to check for mistakes']]),
    V('w9-riskieren', 'riskieren', ['riskiert', 'riskierte', 'hat riskiert'], 'B2', 'рисковать (чем-либо)', 'to risk', [
      ex('Für ein Foto [[riskierte]] er sein Leben.', 'Ради фотографии он рисковал жизнью.', 'He risked his life for a photo.'),
      ex('Fahr langsamer, ich will keinen Strafzettel [[riskieren]].', 'Езжай медленнее, я не хочу нарваться на штраф.', 'Slow down, I don’t want to risk a ticket.')
    ], [['sein Leben riskieren', 'рисковать жизнью', 'to risk one’s life'], ['einen Blick riskieren', 'рискнуть взглянуть', 'to risk a glance'], ['nichts riskieren', 'ничем не рисковать', 'to take no risks']]),
    V('w9-wagen', 'wagen', ['wagt', 'wagte', 'hat gewagt'], 'B2', 'осмеливаться, отваживаться', 'to dare', [
      ex('Keiner [[wagte]] es, dem Chef zu widersprechen.', 'Никто не осмелился возразить начальнику.', 'Nobody dared to contradict the boss.'),
      ex('Mit fünfzig [[wagte]] sie einen Neuanfang.', 'В пятьдесят она отважилась начать всё заново.', 'At fifty she took the plunge and started afresh.')
    ], [['einen Versuch wagen', 'рискнуть попробовать', 'to have a go'], ['den Schritt wagen', 'решиться на шаг', 'to take the step'], ['wer nicht wagt, der nicht gewinnt', 'кто не рискует, тот не выигрывает', 'nothing ventured, nothing gained']]),
    V('w9-verzichten', 'verzichten', ['verzichtet', 'verzichtete', 'hat verzichtet'], 'B1', 'отказываться, обходиться без (auf + Akk.)', 'to do without, to give up', [
      ex('Seit Januar [[verzichte]] ich auf Zucker.', 'С января я не ем сахар.', 'I’ve been doing without sugar since January.'),
      ex('Auf deine Hilfe möchte ich nicht [[verzichten]].', 'Я не хотел бы остаться без твоей помощи.', 'I wouldn’t want to do without your help.')
    ], [['auf Alkohol verzichten', 'отказаться от алкоголя', 'to give up alcohol'], ['freiwillig verzichten', 'добровольно отказаться', 'to give up voluntarily'], ['auf eine Anzeige verzichten', 'не подавать заявление в полицию', 'to decide not to press charges']]),
    V('w9-widmen', 'widmen', ['widmet', 'widmete', 'hat gewidmet'], 'B2', 'посвящать', 'to dedicate, to devote', [
      ex('Sie [[widmet]] ihre Freizeit dem Tierschutz.', 'Она посвящает свободное время защите животных.', 'She devotes her free time to animal welfare.'),
      ex('Der Autor hat das Buch seiner Mutter [[gewidmet]].', 'Автор посвятил книгу матери.', 'The author dedicated the book to his mother.')
    ], [['sich einer Aufgabe widmen', 'посвятить себя задаче', 'to devote oneself to a task'], ['jemandem ein Lied widmen', 'посвятить кому-либо песню', 'to dedicate a song to someone'], ['sein Leben der Kunst widmen', 'посвятить жизнь искусству', 'to devote one’s life to art']]),
    V('w9-beschaeftigen', 'beschäftigen', ['beschäftigt', 'beschäftigte', 'hat beschäftigt'], 'B1', 'занимать, давать работу; (sich) заниматься (mit)', 'to occupy, to employ', [
      ex('Der Betrieb [[beschäftigt]] über hundert Leute.', 'На предприятии работает больше ста человек.', 'The business employs more than a hundred people.'),
      ex('Diese Frage [[beschäftigt]] mich schon lange.', 'Этот вопрос давно меня занимает.', 'This question has been on my mind for a long time.')
    ], [['sich mit einem Thema beschäftigen', 'заниматься темой', 'to look into a topic'], ['Kinder beschäftigen', 'занимать детей', 'to keep children busy'], ['Mitarbeiter beschäftigen', 'иметь в штате сотрудников', 'to employ staff']]),
    V('w9-zusammenarbeiten', 'zusammenarbeiten', ['arbeitet zusammen', 'arbeitete zusammen', 'hat zusammengearbeitet'], 'B2', 'сотрудничать, работать вместе', 'to work together', [
      ex('Wir [[arbeiten]] seit Jahren gut [[zusammen]].', 'Мы уже много лет хорошо работаем вместе.', 'We’ve worked well together for years.'),
      ex('Die Schule will enger mit den Eltern [[zusammenarbeiten]].', 'Школа хочет теснее сотрудничать с родителями.', 'The school wants to work more closely with parents.')
    ], [['eng zusammenarbeiten', 'тесно сотрудничать', 'to work closely together'], ['mit der Polizei zusammenarbeiten', 'сотрудничать с полицией', 'to cooperate with the police'], ['reibungslos zusammenarbeiten', 'слаженно работать вместе', 'to work together smoothly']]),
    V('w9-leisten', 'leisten', ['leistet', 'leistete', 'hat geleistet'], 'B1', 'совершать, выполнять; (sich) позволять себе', 'to achieve, to do; to afford', [
      ex('Die Pflegekräfte [[leisten]] jeden Tag Großartiges.', 'Медперсонал каждый день делает великое дело.', 'Nursing staff do a tremendous job every day.'),
      ex('Ein neues Auto können wir uns nicht [[leisten]].', 'Новую машину мы не можем себе позволить.', 'We can’t afford a new car.')
    ], [['Erste Hilfe leisten', 'оказать первую помощь', 'to give first aid'], ['gute Arbeit leisten', 'хорошо работать', 'to do good work'], ['jemandem Gesellschaft leisten', 'составить кому-либо компанию', 'to keep someone company']]),
    V('w9-lenken', 'lenken', ['lenkt', 'lenkte', 'hat gelenkt'], 'B2', 'управлять, направлять', 'to steer, to direct', [
      ex('Sie [[lenkte]] den Wagen vorsichtig in die Garage.', 'Она осторожно завела машину в гараж.', 'She carefully steered the car into the garage.'),
      ex('Er [[lenkte]] das Gespräch auf ein anderes Thema.', 'Он перевёл разговор на другую тему.', 'He steered the conversation to another subject.')
    ], [['ein Fahrzeug lenken', 'управлять транспортным средством', 'to steer a vehicle'], ['die Aufmerksamkeit auf etwas lenken', 'привлечь внимание к чему-либо', 'to draw attention to something'], ['das Gespräch lenken', 'направлять разговор', 'to steer the conversation']]),
    V('w9-beherrschen', 'beherrschen', ['beherrscht', 'beherrschte', 'hat beherrscht'], 'B2', 'владеть (навыком), господствовать', 'to master, to control', [
      ex('Nach zwei Jahren [[beherrscht]] er die Sprache fließend.', 'Через два года он свободно владеет языком.', 'After two years he’s fluent in the language.'),
      ex('Ich musste mich [[beherrschen]], um nicht zu lachen.', 'Мне пришлось сдерживаться, чтобы не рассмеяться.', 'I had to control myself so as not to laugh.')
    ], [['eine Sprache beherrschen', 'владеть языком', 'to have a command of a language'], ['sich beherrschen', 'сдерживаться', 'to control oneself'], ['den Markt beherrschen', 'господствовать на рынке', 'to dominate the market']]),
    V('w9-meiden', 'meiden', ['meidet', 'mied', 'hat gemieden'], 'C1', 'избегать', 'to avoid, to steer clear of', [
      ex('Seit dem Streit [[meidet]] sie das Café.', 'После ссоры она избегает этого кафе.', 'She’s steered clear of the café since the row.'),
      ex('Bei Erkältung sollte man die Sauna [[meiden]].', 'При простуде лучше не ходить в сауну.', 'You should avoid the sauna when you have a cold.')
    ], [['jemandes Blick meiden', 'избегать чьего-либо взгляда', 'to avoid someone’s eyes'], ['die Sonne meiden', 'избегать солнца', 'to stay out of the sun'], ['große Menschenmengen meiden', 'избегать толпы', 'to avoid large crowds']]),
    V('w9-sich-naehern', 'sich nähern', ['nähert sich', 'näherte sich', 'hat sich genähert'], 'B1', 'приближаться (+ Dat.)', 'to approach', [
      ex('Das Schiff [[nähert]] sich langsam dem Hafen.', 'Корабль медленно приближается к порту.', 'The ship is slowly approaching the harbour.'),
      ex('Unser Urlaub [[nähert]] sich leider dem Ende.', 'К сожалению, наш отпуск подходит к концу.', 'Sadly our holiday is drawing to a close.')
    ], [['sich dem Ende nähern', 'подходить к концу', 'to be coming to an end'], ['sich vorsichtig nähern', 'осторожно приближаться', 'to approach cautiously'], ['sich der Grenze nähern', 'приближаться к границе', 'to approach the border']]),
    V('w9-neigen', 'neigen', ['neigt', 'neigte', 'hat geneigt'], 'B2', 'быть склонным (zu); наклонять', 'to tend (to); to tilt', [
      ex('Er [[neigt]] dazu, alles zu dramatisieren.', 'Он склонен всё драматизировать.', 'He tends to make a drama out of everything.'),
      ex('Ihre Haut [[neigt]] zu Allergien.', 'Её кожа склонна к аллергии.', 'Her skin is prone to allergies.')
    ], [['zu Übertreibungen neigen', 'быть склонным к преувеличениям', 'to tend to exaggerate'], ['den Kopf neigen', 'наклонить голову', 'to tilt one’s head'], ['sich dem Ende neigen', 'близиться к концу', 'to draw to a close']]),
    V('w9-tendieren', 'tendieren', ['tendiert', 'tendierte', 'hat tendiert'], 'C1', 'склоняться, тяготеть (zu)', 'to lean towards, to tend', [
      ex('Ich [[tendiere]] eher zu der kleineren Wohnung.', 'Я скорее склоняюсь к квартире поменьше.', 'I’m leaning towards the smaller flat.'),
      ex('Die Preise [[tendieren]] nach oben.', 'Цены имеют тенденцию к росту.', 'Prices are tending upwards.')
    ], [['zu einer Lösung tendieren', 'склоняться к решению', 'to lean towards a solution'], ['dazu tendieren, etwas zu tun', 'быть склонным что-либо делать', 'to tend to do something'], ['gegen null tendieren', 'стремиться к нулю', 'to be close to zero']]),
    V('w9-stammen', 'stammen', ['stammt', 'stammte', 'hat gestammt'], 'B1', 'происходить, быть родом (aus, von)', 'to come from, to date from', [
      ex('Das Rezept [[stammt]] von meiner Großmutter.', 'Рецепт достался мне от бабушки.', 'The recipe comes from my grandmother.'),
      ex('Die Kirche [[stammt]] aus dem zwölften Jahrhundert.', 'Церковь построена в двенадцатом веке.', 'The church dates from the twelfth century.')
    ], [['aus dem Ausland stammen', 'быть родом из-за границы', 'to come from abroad'], ['aus einer Künstlerfamilie stammen', 'быть из семьи художников', 'to come from a family of artists'], ['aus dem Mittelalter stammen', 'относиться к Средневековью', 'to date from the Middle Ages']]),
    V('w9-angehoeren', 'angehören', ['gehört an', 'gehörte an', 'hat angehört'], 'C1', 'принадлежать, входить (+ Dat.)', 'to belong to', [
      ex('Sie [[gehört]] keiner Partei [[an]].', 'Она не состоит ни в какой партии.', 'She doesn’t belong to any party.'),
      ex('Dem Team [[gehören]] neun Leute [[an]].', 'В команду входят девять человек.', 'There are nine people in the team.')
    ], [['einer Partei angehören', 'состоять в партии', 'to belong to a party'], ['einer Minderheit angehören', 'принадлежать к меньшинству', 'to belong to a minority'], ['der Vergangenheit angehören', 'остаться в прошлом', 'to be a thing of the past']]),
    V('w9-achten', 'achten', ['achtet', 'achtete', 'hat geachtet'], 'B1', 'следить, обращать внимание (auf + Akk.); уважать', 'to pay attention (to); to respect', [
      ex('[[Achte]] bitte auf die Stufe!', 'Осторожно, ступенька!', 'Mind the step!'),
      ex('Er [[achtet]] sehr auf seine Ernährung.', 'Он очень следит за питанием.', 'He pays a lot of attention to what he eats.')
    ], [['auf die Kinder achten', 'присматривать за детьми', 'to keep an eye on the children'], ['auf Qualität achten', 'обращать внимание на качество', 'to look for quality'], ['auf den Verkehr achten', 'следить за движением', 'to watch the traffic']]),
    V('w9-belohnen', 'belohnen', ['belohnt', 'belohnte', 'hat belohnt'], 'B2', 'вознаграждать', 'to reward', [
      ex('Nach der Prüfung [[belohnte]] ich mich mit einem Eis.', 'После экзамена я наградил себя мороженым.', 'After the exam I rewarded myself with an ice cream.'),
      ex('Der lange Aufstieg wird mit einer tollen Aussicht [[belohnt]].', 'Долгий подъём вознаграждается прекрасным видом.', 'The long climb is rewarded with a wonderful view.')
    ], [['jemanden für seine Mühe belohnen', 'вознаградить кого-либо за старания', 'to reward someone for their efforts'], ['großzügig belohnen', 'щедро вознаградить', 'to reward generously'], ['sich selbst belohnen', 'баловать себя', 'to reward oneself']]),
    V('w9-benoetigen', 'benötigen', ['benötigt', 'benötigte', 'hat benötigt'], 'B1', 'нуждаться (в чём-либо)', 'to need, to require', [
      ex('Für den Antrag [[benötigen]] Sie zwei Fotos.', 'Для заявления вам понадобятся две фотографии.', 'You’ll need two photos for the application.'),
      ex('[[Benötigen]] Sie noch weitere Unterlagen?', 'Вам нужны ещё какие-нибудь документы?', 'Do you need any further documents?')
    ], [['dringend benötigen', 'срочно нуждаться', 'to need urgently'], ['Hilfe benötigen', 'нуждаться в помощи', 'to need help'], ['die benötigten Unterlagen', 'необходимые документы', 'the required documents']]),
    V('w9-beruehren', 'berühren', ['berührt', 'berührte', 'hat berührt'], 'B2', 'прикасаться; трогать (душу)', 'to touch', [
      ex('Bitte [[berühren]] Sie die Ausstellungsstücke nicht.', 'Просим не трогать экспонаты.', 'Please don’t touch the exhibits.'),
      ex('Ihre Geschichte hat uns alle tief [[berührt]].', 'Её история глубоко тронула всех нас.', 'Her story touched us all deeply.')
    ], [['leicht berühren', 'слегка коснуться', 'to touch lightly'], ['tief berührt sein', 'быть глубоко тронутым', 'to be deeply moved'], ['ein Thema nur kurz berühren', 'лишь вкратце затронуть тему', 'to touch on a subject only briefly']]),
    V('w9-empfangen', 'empfangen', ['empfängt', 'empfing', 'hat empfangen'], 'B1', 'принимать (гостей, сигнал)', 'to receive, to welcome', [
      ex('Die Gastgeberin [[empfing]] uns an der Tür.', 'Хозяйка встретила нас у двери.', 'Our hostess welcomed us at the door.'),
      ex('Hier im Keller [[empfange]] ich kein Signal.', 'Здесь в подвале у меня нет сигнала.', 'I don’t get a signal down here in the cellar.')
    ], [['Gäste empfangen', 'принимать гостей', 'to receive guests'], ['herzlich empfangen', 'тепло встретить', 'to give a warm welcome'], ['eine Nachricht empfangen', 'получить сообщение', 'to receive a message']]),
    V('w9-integrieren', 'integrieren', ['integriert', 'integrierte', 'hat integriert'], 'B1', 'интегрировать, включать (in + Akk.)', 'to integrate', [
      ex('Der Verein hilft, Zugewanderte zu [[integrieren]].', 'Объединение помогает приезжим интегрироваться.', 'The association helps newcomers to integrate.'),
      ex('Wie lässt sich mehr Bewegung in den Alltag [[integrieren]]?', 'Как включить больше движения в повседневную жизнь?', 'How can you fit more exercise into your daily routine?')
    ], [['sich gut integrieren', 'хорошо влиться', 'to integrate well'], ['in ein System integrieren', 'встроить в систему', 'to integrate into a system'], ['neue Kollegen integrieren', 'помочь новым коллегам влиться', 'to help new colleagues settle in']]),
    V('w9-missbrauchen', 'missbrauchen', ['missbraucht', 'missbrauchte', 'hat missbraucht'], 'C1', 'злоупотреблять', 'to abuse, to misuse', [
      ex('Er hat ihr Vertrauen [[missbraucht]].', 'Он злоупотребил её доверием.', 'He abused her trust.'),
      ex('Solche Daten können leicht [[missbraucht]] werden.', 'Такими данными легко злоупотребить.', 'Data like this can easily be misused.')
    ], [['seine Macht missbrauchen', 'злоупотреблять властью', 'to abuse one’s power'], ['jemandes Vertrauen missbrauchen', 'злоупотребить чьим-либо доверием', 'to abuse someone’s trust'], ['den Notruf missbrauchen', 'ложно вызывать экстренные службы', 'to misuse the emergency number']]),
    V('w9-opfern', 'opfern', ['opfert', 'opferte', 'hat geopfert'], 'B2', 'жертвовать', 'to sacrifice', [
      ex('Sie hat ihr halbes Wochenende für den Umzug [[geopfert]].', 'Она пожертвовала половиной выходных ради переезда.', 'She gave up half her weekend for the move.'),
      ex('Für die Karriere wollte er seine Familie nicht [[opfern]].', 'Он не хотел жертвовать семьёй ради карьеры.', 'He didn’t want to sacrifice his family for his career.')
    ], [['seine Freizeit opfern', 'жертвовать свободным временем', 'to give up one’s free time'], ['sich für andere opfern', 'жертвовать собой ради других', 'to sacrifice oneself for others'], ['viel Zeit opfern', 'отдать много времени', 'to give up a lot of time']]),
    V('w9-quaelen', 'quälen', ['quält', 'quälte', 'hat gequält'], 'B2', 'мучить', 'to torment', [
      ex('Seit Tagen [[quält]] mich ein trockener Husten.', 'Уже несколько дней меня мучает сухой кашель.', 'I’ve been plagued by a dry cough for days.'),
      ex('Wer Tiere [[quält]], macht sich strafbar.', 'Мучить животных — уголовно наказуемо.', 'Cruelty to animals is a criminal offence.')
    ], [['Tiere quälen', 'мучить животных', 'to be cruel to animals'], ['sich aus dem Bett quälen', 'с трудом вылезти из постели', 'to drag oneself out of bed'], ['eine quälende Ungewissheit', 'мучительная неизвестность', 'agonising uncertainty']]),
    V('w9-regieren', 'regieren', ['regiert', 'regierte', 'hat regiert'], 'B2', 'править, управлять (страной)', 'to govern, to rule', [
      ex('Die Partei [[regiert]] das Land seit zehn Jahren.', 'Партия правит страной десять лет.', 'The party has governed the country for ten years.'),
      ex('Ludwig XIV. [[regierte]] über siebzig Jahre.', 'Людовик XIV правил больше семидесяти лет.', 'Louis XIV reigned for over seventy years.')
    ], [['ein Land regieren', 'управлять страной', 'to govern a country'], ['allein regieren', 'править единолично', 'to govern alone'], ['die regierende Partei', 'правящая партия', 'the governing party']]),
    V('w9-reizen', 'reizen', ['reizt', 'reizte', 'hat gereizt'], 'B2', 'привлекать, манить; раздражать', 'to appeal to, to tempt; to irritate', [
      ex('Die Stelle in Wien würde mich sehr [[reizen]].', 'Работа в Вене меня бы очень заинтересовала.', 'The job in Vienna would really appeal to me.'),
      ex('Mich [[reizt]] vor allem das Unbekannte.', 'Меня манит прежде всего неизвестное.', 'It’s mainly the unknown that attracts me.')
    ], [['jemanden zum Lachen reizen', 'смешить кого-либо', 'to make someone laugh'], ['die Haut reizen', 'раздражать кожу', 'to irritate the skin'], ['es reizt mich, das zu versuchen', 'меня так и тянет это попробовать', 'I’m tempted to try it']]),
    V('w9-stuetzen', 'stützen', ['stützt', 'stützte', 'hat gestützt'], 'B2', 'подпирать, поддерживать; (sich) опираться (auf + Akk.)', 'to support; to rest on', [
      ex('Zwei Sanitäter mussten den Verletzten [[stützen]].', 'Двум санитарам пришлось поддерживать раненого.', 'Two paramedics had to support the injured man.'),
      ex('Die Theorie [[stützt]] sich auf alte Briefe.', 'Теория опирается на старые письма.', 'The theory is based on old letters.')
    ], [['sich auf Fakten stützen', 'опираться на факты', 'to be based on facts'], ['den Kopf in die Hände stützen', 'подпереть голову руками', 'to rest one’s head in one’s hands'], ['die Wirtschaft stützen', 'поддерживать экономику', 'to support the economy']]),
    V('w9-ueberschreiten', 'überschreiten', ['überschreitet', 'überschritt', 'hat überschritten'], 'C1', 'превышать, переступать', 'to exceed, to cross', [
      ex('Mit diesem Witz hast du eine Grenze [[überschritten]].', 'Этой шуткой ты перешёл границу.', 'You crossed a line with that joke.'),
      ex('Die Kosten [[überschreiten]] unser Budget.', 'Расходы превышают наш бюджет.', 'The costs exceed our budget.')
    ], [['die Grenze überschreiten', 'перейти границу', 'to cross the border'], ['das Tempolimit überschreiten', 'превысить скорость', 'to break the speed limit'], ['seine Befugnisse überschreiten', 'превысить полномочия', 'to overstep one’s authority']]),
    V('w9-uebertreffen', 'übertreffen', ['übertrifft', 'übertraf', 'hat übertroffen'], 'C1', 'превосходить', 'to exceed, to surpass', [
      ex('Der Film hat meine Erwartungen [[übertroffen]].', 'Фильм превзошёл мои ожидания.', 'The film exceeded my expectations.'),
      ex('Mit diesem Menü [[übertraf]] er sich selbst.', 'Этим ужином он превзошёл самого себя.', 'He surpassed himself with this meal.')
    ], [['alle Erwartungen übertreffen', 'превзойти все ожидания', 'to exceed all expectations'], ['sich selbst übertreffen', 'превзойти самого себя', 'to surpass oneself'], ['an Schönheit übertreffen', 'превосходить красотой', 'to surpass in beauty']]),
    V('w9-ueberwaeltigen', 'überwältigen', ['überwältigt', 'überwältigte', 'hat überwältigt'], 'C1', 'ошеломлять, захлёстывать; одолеть', 'to overwhelm', [
      ex('Die vielen Glückwünsche haben mich [[überwältigt]].', 'Столько поздравлений меня ошеломило.', 'I was overwhelmed by all the good wishes.'),
      ex('Drei Passanten [[überwältigten]] den Dieb.', 'Трое прохожих скрутили вора.', 'Three passers-by overpowered the thief.')
    ], [['von Gefühlen überwältigt', 'охваченный чувствами', 'overcome with emotion'], ['den Täter überwältigen', 'скрутить преступника', 'to overpower the offender'], ['ein überwältigender Erfolg', 'ошеломительный успех', 'an overwhelming success']]),
    V('w9-verbergen', 'verbergen', ['verbirgt', 'verbarg', 'hat verborgen'], 'B2', 'скрывать, прятать', 'to hide, to conceal', [
      ex('Sie konnte ihre Enttäuschung kaum [[verbergen]].', 'Она едва могла скрыть разочарование.', 'She could hardly hide her disappointment.'),
      ex('Hinter dem Vorhang [[verbirgt]] sich eine Tür.', 'За шторой скрывается дверь.', 'There’s a door hidden behind the curtain.')
    ], [['seine Gefühle verbergen', 'скрывать свои чувства', 'to hide one’s feelings'], ['etwas zu verbergen haben', 'иметь что скрывать', 'to have something to hide'], ['das Gesicht verbergen', 'спрятать лицо', 'to hide one’s face']]),
    V('w9-wecken', 'wecken', ['weckt', 'weckte', 'hat geweckt'], 'B1', 'будить; пробуждать', 'to wake; to arouse', [
      ex('Kannst du mich morgen um sechs [[wecken]]?', 'Можешь разбудить меня завтра в шесть?', 'Can you wake me at six tomorrow?'),
      ex('Bitte sei leise, sonst [[weckst]] du das Baby.', 'Потише, а то разбудишь малыша.', 'Please be quiet or you’ll wake the baby.')
    ], [['Erinnerungen wecken', 'пробуждать воспоминания', 'to bring back memories'], ['Interesse wecken', 'вызвать интерес', 'to arouse interest'], ['sich wecken lassen', 'попросить разбудить себя', 'to ask to be woken']]),
    V('w9-zurueckgreifen', 'zurückgreifen', ['greift zurück', 'griff zurück', 'hat zurückgegriffen'], 'C1', 'прибегать, обращаться (auf + Akk.)', 'to fall back on', [
      ex('Notfalls [[greifen]] wir auf unsere Ersparnisse [[zurück]].', 'В крайнем случае мы прибегнем к сбережениям.', 'If need be, we’ll fall back on our savings.'),
      ex('Beim Kochen [[greife]] ich gern auf alte Rezepte [[zurück]].', 'Когда готовлю, я люблю обращаться к старым рецептам.', 'When I cook, I like to go back to old recipes.')
    ], [['auf Reserven zurückgreifen', 'прибегнуть к запасам', 'to draw on reserves'], ['auf Bewährtes zurückgreifen', 'обратиться к проверенному', 'to fall back on tried and tested methods'], ['auf Erfahrungen zurückgreifen', 'опираться на опыт', 'to draw on experience']]),
    V('w9-aufweisen', 'aufweisen', ['weist auf', 'wies auf', 'hat aufgewiesen'], 'C1', 'иметь, обнаруживать (признаки)', 'to show, to have', [
      ex('Das Auto [[weist]] mehrere Kratzer [[auf]].', 'На машине есть несколько царапин.', 'The car has several scratches.'),
      ex('Beide Texte [[weisen]] erstaunliche Ähnlichkeiten [[auf]].', 'У обоих текстов поразительное сходство.', 'The two texts show astonishing similarities.')
    ], [['Mängel aufweisen', 'иметь дефекты', 'to have defects'], ['große Unterschiede aufweisen', 'сильно различаться', 'to show major differences'], ['Lücken aufweisen', 'иметь пробелы', 'to have gaps']])
  ] });
})();
