/* English B1 core words: verbs, adjectives and small words. Every new card has two examples and three collocations.
 * Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function col(list) { return list.map(function (c) { return { t: c[0], ru: c[1], de: c[2] }; }); }
  function X(o, level, ru, de, examples, colloc) {
    o.level = level; o.ru = ru; o.de = de; o.examples = examples; o.colloc = col(colloc);
    return o;
  }
  function N(id, t, plural, level, ru, de, examples, colloc) {
    var o = { id: id, pos: 'noun', t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, de, examples, colloc);
  }
  function V(id, t, forms, level, ru, de, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, de, examples, colloc);
  }
  function W(id, pos, t, level, ru, de, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, de, examples, colloc); }
  /** New Words topic: placed after the last B1 topic (Society), in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.length;
    list.forEach(function (x, i) { if (x.id === 'society' || /^b1_core_/.test(x.id)) at = i + 1; });
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b1_core_verbs', name: 'Common Verbs', level: 'b1', desc: 'What people do and what happens: annoy, prove, receive, share, threaten.', scenario: { ru: 'я поссорился с соседом. Ты общий друг: расспроси, что произошло, и посоветуй, как помириться.', de: 'Ich habe mich mit meinem Nachbarn gestritten. Du bist ein gemeinsamer Freund: Frag, was passiert ist, und rate mir, wie wir uns versöhnen.' } });
  GT.register({ tab: 'words', topic: 'b1_core_verbs', items: [
    V('en:w11:accept', 'accept', ['accepts', 'accepted', 'accepted'], 'B1', 'принимать, соглашаться на', 'annehmen, akzeptieren', [
      ex('Do you [[accept]] cards, or shall I run to the bank?', 'Вы принимаете карты или мне бежать в банк?', 'Nehmen Sie Karten, oder soll ich zur Bank laufen?'),
      ex('She [[accepted]] the job before asking about the salary.', 'Она согласилась на работу, не спросив о зарплате.', 'Sie nahm die Stelle an, bevor sie nach dem Gehalt fragte.')
    ], [['accept an apology', 'принять извинения', 'eine Entschuldigung annehmen'], ['accept a job', 'согласиться на работу', 'eine Stelle annehmen'], ['accept the fact that', 'смириться с тем, что', 'sich damit abfinden, dass']]),
    V('en:w11:add', 'add', ['adds', 'added', 'added'], 'B1', 'добавлять', 'hinzufügen, dazugeben', [
      ex('[[Add]] the salt last, and not twice.', 'Соль добавляй в конце, и не дважды.', 'Gib das Salz zuletzt dazu, und nicht zweimal.'),
      ex('“And bring the dog,” she [[added]].', '«И собаку захвати», — добавила она.', '„Und bring den Hund mit“, fügte sie hinzu.')
    ], [['add sugar', 'добавить сахар', 'Zucker dazugeben'], ['add a comment', 'добавить комментарий', 'einen Kommentar hinzufügen'], ['add up the numbers', 'сложить числа', 'die Zahlen zusammenzählen']]),
    V('en:w11:allow', 'allow', ['allows', 'allowed', 'allowed'], 'B1', 'разрешать, позволять', 'erlauben', [
      ex('My parents never [[allowed]] us to eat in front of the TV.', 'Родители никогда не разрешали нам есть перед телевизором.', 'Unsere Eltern haben uns nie erlaubt, vor dem Fernseher zu essen.'),
      ex('Dogs aren’t [[allowed]] in here, but yours looks polite.', 'С собаками сюда нельзя, но ваша с виду вежливая.', 'Hunde sind hier nicht erlaubt, aber Ihrer sieht höflich aus.')
    ], [['be allowed to', 'иметь разрешение (что-либо делать)', 'dürfen'], ['allow enough time', 'заложить достаточно времени', 'genug Zeit einplanen'], ['smoking is not allowed', 'курить запрещено', 'Rauchen ist nicht erlaubt']]),
    V('en:w11:annoy', 'annoy', ['annoys', 'annoyed', 'annoyed'], 'B1', 'раздражать', 'ärgern, nerven', [
      ex('It really [[annoys]] me when people read over my shoulder.', 'Меня ужасно раздражает, когда читают через моё плечо.', 'Es nervt mich wirklich, wenn mir jemand über die Schulter schaut.'),
      ex('He only sings to [[annoy]] his sister.', 'Он поёт только затем, чтобы позлить сестру.', 'Er singt nur, um seine Schwester zu ärgern.')
    ], [['what annoys me is', 'что меня раздражает, так это', 'was mich ärgert, ist'], ['annoy the neighbours', 'раздражать соседей', 'die Nachbarn nerven'], ['get annoyed', 'рассердиться', 'sich ärgern']]),
    V('en:w11:appear', 'appear', ['appears', 'appeared', 'appeared'], 'B1', 'появляться; казаться', 'erscheinen, auftauchen; scheinen', [
      ex('A strange man [[appeared]] at the window; it was the window cleaner.', 'В окне появился незнакомец: это был мойщик окон.', 'Ein fremder Mann erschien am Fenster, es war der Fensterputzer.'),
      ex('She [[appears]] to have forgotten our meeting.', 'Похоже, она забыла о нашей встрече.', 'Sie scheint unser Treffen vergessen zu haben.')
    ], [['appear on television', 'появиться на телевидении', 'im Fernsehen auftreten'], ['appear to be', 'казаться', 'zu sein scheinen'], ['appear out of nowhere', 'появиться ниоткуда', 'aus dem Nichts auftauchen']]),
    V('en:w11:attend', 'attend', ['attends', 'attended', 'attended'], 'B1', 'посещать, присутствовать на', 'besuchen, teilnehmen an', [
      ex('About fifty people [[attended]] the meeting, mostly for the biscuits.', 'На собрание пришло человек пятьдесят, в основном ради печенья.', 'Etwa fünfzig Leute nahmen an der Sitzung teil, die meisten wegen der Kekse.'),
      ex('All three children [[attend]] the village school.', 'Все трое детей ходят в деревенскую школу.', 'Alle drei Kinder besuchen die Dorfschule.')
    ], [['attend a meeting', 'присутствовать на собрании', 'an einer Besprechung teilnehmen'], ['attend school', 'ходить в школу', 'die Schule besuchen'], ['attend a course', 'посещать курс', 'einen Kurs besuchen']]),
    V('en:w11:bury', 'bury', ['buries', 'buried', 'buried'], 'B1', 'хоронить; закапывать', 'begraben; vergraben', [
      ex('The dog has [[buried]] my slipper somewhere in the garden.', 'Собака закопала мой тапок где-то в саду.', 'Der Hund hat meinen Hausschuh irgendwo im Garten vergraben.'),
      ex('He was [[buried]] next to his wife.', 'Его похоронили рядом с женой.', 'Er wurde neben seiner Frau begraben.')
    ], [['bury a bone', 'закопать кость', 'einen Knochen vergraben'], ['bury your face in your hands', 'закрыть лицо руками', 'das Gesicht in den Händen vergraben'], ['buried treasure', 'зарытое сокровище', 'ein vergrabener Schatz']]),
    V('en:w11:celebrate', 'celebrate', ['celebrates', 'celebrated', 'celebrated'], 'B1', 'праздновать', 'feiern', [
      ex('How do you [[celebrate]] New Year in your country?', 'Как у вас в стране празднуют Новый год?', 'Wie feiert man bei euch Neujahr?'),
      ex('We [[celebrated]] his birthday without him; he was asleep.', 'Мы отпраздновали его день рождения без него: он спал.', 'Wir haben seinen Geburtstag ohne ihn gefeiert, er schlief.')
    ], [['celebrate a birthday', 'праздновать день рождения', 'Geburtstag feiern'], ['celebrate Christmas', 'праздновать Рождество', 'Weihnachten feiern'], ['something to celebrate', 'повод для праздника', 'ein Grund zum Feiern']]),
    V('en:w11:chase', 'chase', ['chases', 'chased', 'chased'], 'B1', 'гнаться за', 'jagen, verfolgen', [
      ex('Our cat [[chases]] everything except mice.', 'Наша кошка гоняется за всем, кроме мышей.', 'Unsere Katze jagt alles außer Mäusen.'),
      ex('The police [[chased]] the car through half the city.', 'Полиция гналась за машиной через полгорода.', 'Die Polizei verfolgte das Auto durch die halbe Stadt.')
    ], [['chase a ball', 'гоняться за мячом', 'einem Ball nachjagen'], ['chase a thief', 'гнаться за вором', 'einen Dieb verfolgen'], ['chase somebody away', 'прогнать кого-либо', 'jemanden verjagen']]),
    V('en:w11:defend', 'defend', ['defends', 'defended', 'defended'], 'B1', 'защищать', 'verteidigen', [
      ex('My sister always [[defends]] me, even when I’m wrong.', 'Сестра всегда меня защищает, даже когда я неправ.', 'Meine Schwester verteidigt mich immer, auch wenn ich unrecht habe.'),
      ex('The goose [[defended]] its nest against the postman.', 'Гусыня защищала гнездо от почтальона.', 'Die Gans verteidigte ihr Nest gegen den Postboten.')
    ], [['defend yourself', 'защищаться', 'sich verteidigen'], ['defend an opinion', 'отстаивать мнение', 'eine Meinung verteidigen'], ['defend against an attack', 'защитить от нападения', 'gegen einen Angriff verteidigen']]),
    V('en:w11:disappear', 'disappear', ['disappears', 'disappeared', 'disappeared'], 'B1', 'исчезать', 'verschwinden', [
      ex('The biscuits [[disappear]] whenever he’s at home.', 'Когда он дома, печенье исчезает.', 'Die Kekse verschwinden immer dann, wenn er zu Hause ist.'),
      ex('She [[disappeared]] into the kitchen and came back with soup.', 'Она скрылась на кухне и вернулась с супом.', 'Sie verschwand in der Küche und kam mit Suppe zurück.')
    ], [['disappear without trace', 'исчезнуть без следа', 'spurlos verschwinden'], ['disappear into the crowd', 'исчезнуть в толпе', 'in der Menge verschwinden'], ['slowly disappear', 'медленно исчезать', 'langsam verschwinden']]),
    V('en:w11:discover', 'discover', ['discovers', 'discovered', 'discovered'], 'B1', 'обнаружить, открыть', 'entdecken', [
      ex('I [[discovered]] too late that the soup was a sauce.', 'Я слишком поздно обнаружил, что суп был соусом.', 'Ich habe zu spät entdeckt, dass die Suppe eine Soße war.'),
      ex('We [[discovered]] a tiny café behind the station.', 'Мы обнаружили за вокзалом крошечное кафе.', 'Wir haben hinter dem Bahnhof ein winziges Café entdeckt.')
    ], [['discover a secret', 'раскрыть секрет', 'ein Geheimnis entdecken'], ['discover the truth', 'узнать правду', 'die Wahrheit herausfinden'], ['discover a planet', 'открыть планету', 'einen Planeten entdecken']]),
    V('en:w11:disturb', 'disturb', ['disturbs', 'disturbed', 'disturbed'], 'B1', 'беспокоить, мешать', 'stören', [
      ex('Don’t [[disturb]] him, he’s pretending to work.', 'Не мешай ему, он делает вид, что работает.', 'Stör ihn nicht, er tut so, als würde er arbeiten.'),
      ex('I’m sorry to [[disturb]] you, but your car is rolling away.', 'Простите за беспокойство, но ваша машина уезжает.', 'Entschuldigen Sie die Störung, aber Ihr Auto rollt weg.')
    ], [['do not disturb', 'не беспокоить', 'bitte nicht stören'], ['disturb somebody’s sleep', 'нарушить чей-либо сон', 'jemandes Schlaf stören'], ['sorry to disturb you', 'извините за беспокойство', 'entschuldigen Sie die Störung']]),
    V('en:w11:divide', 'divide', ['divides', 'divided', 'divided'], 'B1', 'делить, разделять', 'teilen, aufteilen', [
      ex('[[Divide]] the cake into eight pieces and give me two.', 'Раздели пирог на восемь кусков и дай мне два.', 'Teil den Kuchen in acht Stücke und gib mir zwei.'),
      ex('The river [[divides]] the town into two halves.', 'Река делит город на две половины.', 'Der Fluss teilt die Stadt in zwei Hälften.')
    ], [['divide into groups', 'разделить(ся) на группы', 'in Gruppen aufteilen'], ['divide the work', 'разделить работу', 'die Arbeit aufteilen'], ['ten divided by two', 'десять разделить на два', 'zehn geteilt durch zwei']]),
    V('en:w11:drown', 'drown', ['drowns', 'drowned', 'drowned'], 'B1', 'утонуть; заглушать', 'ertrinken; übertönen', [
      ex('He nearly [[drowned]] in a pool one metre deep.', 'Он чуть не утонул в бассейне глубиной метр.', 'Er wäre fast in einem ein Meter tiefen Becken ertrunken.'),
      ex('The music [[drowned]] out every conversation.', 'Музыка заглушала любой разговор.', 'Die Musik übertönte jedes Gespräch.')
    ], [['drown in the sea', 'утонуть в море', 'im Meer ertrinken'], ['drown out the noise', 'заглушить шум', 'den Lärm übertönen'], ['drowning in work', 'по уши в работе', 'in Arbeit ertrinken']]),
    V('en:w11:earn', 'earn', ['earns', 'earned', 'earned'], 'B1', 'зарабатывать; заслужить', 'verdienen', [
      ex('She [[earns]] more than her boss and says nothing.', 'Она зарабатывает больше начальника и молчит об этом.', 'Sie verdient mehr als ihr Chef und sagt nichts.'),
      ex('You’ve [[earned]] a break.', 'Ты заслужил перерыв.', 'Du hast dir eine Pause verdient.')
    ], [['earn money', 'зарабатывать деньги', 'Geld verdienen'], ['earn a living', 'зарабатывать на жизнь', 'seinen Lebensunterhalt verdienen'], ['earn respect', 'заслужить уважение', 'sich Respekt verdienen']]),
    V('en:w11:enter', 'enter', ['enters', 'entered', 'entered'], 'B1', 'входить; вводить', 'eintreten, betreten; eingeben', [
      ex('Everybody stopped talking when she [[entered]] the room.', 'Все замолчали, когда она вошла в комнату.', 'Alle hörten auf zu reden, als sie den Raum betrat.'),
      ex('Please [[enter]] your password again.', 'Введите пароль ещё раз.', 'Bitte geben Sie Ihr Passwort noch einmal ein.')
    ], [['enter a room', 'войти в комнату', 'einen Raum betreten'], ['enter a competition', 'участвовать в конкурсе', 'an einem Wettbewerb teilnehmen'], ['enter your name', 'ввести имя', 'seinen Namen eingeben']]),
    V('en:w11:exist', 'exist', ['exists', 'existed', 'existed'], 'B1', 'существовать', 'existieren, es gibt', [
      ex('Does this address really [[exist]]?', 'Этот адрес вообще существует?', 'Existiert diese Adresse überhaupt?'),
      ex('The perfect flat doesn’t [[exist]], at least not at this price.', 'Идеальной квартиры не существует, во всяком случае за такие деньги.', 'Die perfekte Wohnung gibt es nicht, jedenfalls nicht zu diesem Preis.')
    ], [['still exist', 'всё ещё существовать', 'noch existieren'], ['no longer exist', 'больше не существовать', 'nicht mehr existieren'], ['exist only on paper', 'существовать только на бумаге', 'nur auf dem Papier existieren']]),
    V('en:w11:fasten', 'fasten', ['fastens', 'fastened', 'fastened'], 'B1', 'застегнуть, закрепить', 'zumachen, befestigen, anschnallen', [
      ex('Please [[fasten]] your seat belts.', 'Пожалуйста, пристегните ремни.', 'Bitte schnallen Sie sich an.'),
      ex('He’s eaten so much that he can’t [[fasten]] his trousers.', 'Он столько съел, что не может застегнуть брюки.', 'Er hat so viel gegessen, dass er seine Hose nicht mehr zubekommt.')
    ], [['fasten your seat belt', 'пристегнуть ремень', 'sich anschnallen'], ['fasten a button', 'застегнуть пуговицу', 'einen Knopf zumachen'], ['fasten securely', 'надёжно закрепить', 'gut befestigen']]),
    V('en:w11:fetch', 'fetch', ['fetches', 'fetched', 'fetched'], 'B1', 'сходить за, принести', 'holen', [
      ex('Could you [[fetch]] me a glass of water?', 'Принесёшь мне стакан воды?', 'Könntest du mir ein Glas Wasser holen?'),
      ex('The dog [[fetches]] the newspaper, but not always ours.', 'Собака приносит газету, но не всегда нашу.', 'Der Hund holt die Zeitung, aber nicht immer unsere.')
    ], [['fetch some water', 'принести воды', 'Wasser holen'], ['fetch the children from school', 'забрать детей из школы', 'die Kinder von der Schule abholen'], ['go and fetch', 'сходить и принести', 'holen gehen']]),
    V('en:w11:fold', 'fold', ['folds', 'folded', 'folded'], 'B1', 'складывать, сгибать', 'falten, zusammenlegen', [
      ex('[[Fold]] the letter twice and put it in the envelope.', 'Сложи письмо вдвое, ещё раз вдвое и положи в конверт.', 'Falte den Brief zweimal und steck ihn in den Umschlag.'),
      ex('Nobody can [[fold]] a fitted sheet.', 'Никто не умеет складывать простыню на резинке.', 'Niemand kann ein Spannbetttuch zusammenlegen.')
    ], [['fold your arms', 'скрестить руки', 'die Arme verschränken'], ['fold the washing', 'складывать бельё', 'die Wäsche zusammenlegen'], ['a folding chair', 'складной стул', 'ein Klappstuhl']]),
    V('en:w11:follow', 'follow', ['follows', 'followed', 'followed'], 'B1', 'следовать за; следить; понимать', 'folgen; verstehen', [
      ex('A duck [[followed]] us all the way home.', 'Утка шла за нами до самого дома.', 'Eine Ente ist uns bis nach Hause gefolgt.'),
      ex('Sorry, I don’t [[follow]] you. What pipe?', 'Прости, я тебя не понимаю. Какая труба?', 'Entschuldige, ich komme nicht mit. Welches Rohr?')
    ], [['follow the signs', 'следовать указателям', 'den Schildern folgen'], ['follow somebody’s advice', 'последовать чьему-либо совету', 'jemandes Rat befolgen'], ['as follows', 'следующим образом', 'wie folgt']]),
    V('en:w11:freeze', 'freeze', ['freezes', 'froze', 'frozen'], 'B1', 'замерзать; замораживать; застыть', 'frieren, gefrieren; einfrieren; erstarren', [
      ex('The lake [[froze]] for the first time in ten years.', 'Озеро замёрзло впервые за десять лет.', 'Der See ist zum ersten Mal seit zehn Jahren zugefroren.'),
      ex('You can [[freeze]] the rest of the soup.', 'Остаток супа можно заморозить.', 'Den Rest der Suppe kannst du einfrieren.')
    ], [['I’m freezing', 'я замерзаю', 'mir ist eiskalt'], ['freeze to death', 'замёрзнуть насмерть', 'erfrieren'], ['the screen froze', 'экран завис', 'der Bildschirm ist eingefroren']]),
    V('en:w11:frighten', 'frighten', ['frightens', 'frightened', 'frightened'], 'B1', 'пугать', 'erschrecken, Angst machen', [
      ex('You [[frightened]] me! I thought you were at work.', 'Ты меня напугал! Я думала, ты на работе.', 'Du hast mich erschreckt! Ich dachte, du bist bei der Arbeit.'),
      ex('The scarecrow [[frightens]] everyone except the birds.', 'Пугало пугает всех, кроме птиц.', 'Die Vogelscheuche macht allen Angst, nur den Vögeln nicht.')
    ], [['frighten the horses', 'напугать лошадей', 'die Pferde erschrecken'], ['frighten to death', 'напугать до смерти', 'zu Tode erschrecken'], ['frighten away', 'отпугнуть', 'verscheuchen']]),
    V('en:w11:gather', 'gather', ['gathers', 'gathered', 'gathered'], 'B1', 'собирать(ся)', '(sich) versammeln, sammeln', [
      ex('A crowd [[gathered]] to watch him park.', 'Собралась толпа посмотреть, как он паркуется.', 'Eine Menge versammelte sich, um ihm beim Einparken zuzusehen.'),
      ex('She [[gathered]] her papers and left without a word.', 'Она собрала бумаги и молча ушла.', 'Sie sammelte ihre Unterlagen ein und ging wortlos.')
    ], [['gather information', 'собирать информацию', 'Informationen sammeln'], ['gather around the table', 'собраться за столом', 'sich um den Tisch versammeln'], ['gather speed', 'набирать скорость', 'an Fahrt gewinnen']]),
    V('en:w11:guess', 'guess', ['guesses', 'guessed', 'guessed'], 'B1', 'угадать, догадаться; полагать', 'raten, erraten; annehmen', [
      ex('[[Guess]] who I met at the dentist’s!', 'Угадай, кого я встретил у зубного!', 'Rate mal, wen ich beim Zahnarzt getroffen habe!'),
      ex('I [[guess]] we’ll have to walk.', 'Наверное, придётся идти пешком.', 'Wir werden wohl laufen müssen.')
    ], [['guess the answer', 'угадать ответ', 'die Antwort erraten'], ['guess right', 'угадать верно', 'richtig raten'], ['I guess so', 'думаю, да', 'ich denke schon']]),
    V('en:w11:happen', 'happen', ['happens', 'happened', 'happened'], 'B1', 'случаться, происходить', 'passieren, geschehen', [
      ex('What [[happened]] to your hair?', 'Что случилось с твоими волосами?', 'Was ist mit deinen Haaren passiert?'),
      ex('Nothing ever [[happens]] here, that’s why we like it.', 'Здесь никогда ничего не происходит, за это мы и любим это место.', 'Hier passiert nie etwas, deshalb gefällt es uns.')
    ], [['what happened?', 'что случилось?', 'was ist passiert?'], ['happen by chance', 'произойти случайно', 'zufällig geschehen'], ['happen to know', 'случайно знать', 'zufällig wissen']]),
    V('en:w11:hide', 'hide', ['hides', 'hid', 'hidden'], 'B1', 'прятать(ся), скрывать', '(sich) verstecken, verbergen', [
      ex('He [[hides]] chocolate in the box with the tax papers.', 'Он прячет шоколад в коробке с налоговыми документами.', 'Er versteckt Schokolade in der Kiste mit den Steuerunterlagen.'),
      ex('She couldn’t [[hide]] her disappointment.', 'Она не смогла скрыть разочарования.', 'Sie konnte ihre Enttäuschung nicht verbergen.')
    ], [['hide behind the sofa', 'спрятаться за диваном', 'sich hinter dem Sofa verstecken'], ['hide the truth', 'скрывать правду', 'die Wahrheit verbergen'], ['nothing to hide', 'нечего скрывать', 'nichts zu verbergen']]),
    V('en:w11:imagine', 'imagine', ['imagines', 'imagined', 'imagined'], 'B1', 'представить себе, воображать', 'sich vorstellen', [
      ex('I can’t [[imagine]] him on a horse.', 'Не могу представить его на лошади.', 'Ich kann ihn mir nicht auf einem Pferd vorstellen.'),
      ex('[[Imagine]] waking up without an alarm every day!', 'Представь, каждый день просыпаться без будильника!', 'Stell dir vor, jeden Tag ohne Wecker aufzuwachen!')
    ], [['just imagine', 'только представь', 'stell dir nur vor'], ['hard to imagine', 'трудно представить', 'schwer vorstellbar'], ['imagine things', 'выдумывать', 'sich etwas einbilden']]),
    V('en:w11:improve', 'improve', ['improves', 'improved', 'improved'], 'B1', 'улучшать(ся)', '(sich) verbessern', [
      ex('My English [[improves]] after the second glass.', 'После второго бокала мой английский становится лучше.', 'Mein Englisch wird nach dem zweiten Glas besser.'),
      ex('They’ve [[improved]] the recipe, and now nobody likes it.', 'Рецепт улучшили, и теперь это никому не нравится.', 'Sie haben das Rezept verbessert, jetzt mag es keiner mehr.')
    ], [['improve your skills', 'совершенствовать навыки', 'seine Fähigkeiten verbessern'], ['improve a lot', 'сильно улучшиться', 'sich stark verbessern'], ['improve the quality', 'улучшить качество', 'die Qualität verbessern']]),
    V('en:w11:include', 'include', ['includes', 'included', 'included'], 'B1', 'включать (в себя)', 'enthalten, einschließen', [
      ex('Does the price [[include]] breakfast?', 'Завтрак входит в стоимость?', 'Ist das Frühstück im Preis inbegriffen?'),
      ex('Please [[include]] me in the group chat.', 'Пожалуйста, добавьте меня в общий чат.', 'Bitte nehmt mich in den Gruppenchat auf.')
    ], [['include in the price', 'включить в цену', 'im Preis einschließen'], ['service is included', 'обслуживание включено', 'die Bedienung ist inbegriffen'], ['include in the list', 'включить в список', 'in die Liste aufnehmen']]),
    V('en:w11:increase', 'increase', ['increases', 'increased', 'increased'], 'B1', 'увеличивать(ся), расти', 'steigen; erhöhen', [
      ex('The rent [[increases]] every year, the bathroom stays the same.', 'Аренда растёт каждый год, а ванная остаётся прежней.', 'Die Miete steigt jedes Jahr, das Bad bleibt dasselbe.'),
      ex('They’ve [[increased]] the number of trains.', 'Количество поездов увеличили.', 'Die Zahl der Züge wurde erhöht.')
    ], [['increase the price', 'повысить цену', 'den Preis erhöhen'], ['increase by ten per cent', 'вырасти на десять процентов', 'um zehn Prozent steigen'], ['increase the risk', 'повышать риск', 'das Risiko erhöhen']]),
    V('en:w11:injure', 'injure', ['injures', 'injured', 'injured'], 'B1', 'ранить, травмировать', 'verletzen', [
      ex('He [[injured]] his back while putting on his socks.', 'Он повредил спину, надевая носки.', 'Er verletzte sich am Rücken, als er sich die Socken anzog.'),
      ex('Three passengers were slightly [[injured]].', 'Трое пассажиров получили лёгкие травмы.', 'Drei Fahrgäste wurden leicht verletzt.')
    ], [['injure your knee', 'повредить колено', 'sich am Knie verletzen'], ['seriously injured', 'тяжело раненный', 'schwer verletzt'], ['injure yourself', 'пораниться', 'sich verletzen']]),
    V('en:w11:insult', 'insult', ['insults', 'insulted', 'insulted'], 'B1', 'оскорблять', 'beleidigen', [
      ex('He [[insulted]] the chef by asking for ketchup.', 'Он оскорбил повара, попросив кетчуп.', 'Er beleidigte den Koch, indem er um Ketchup bat.'),
      ex('I didn’t mean to [[insult]] you.', 'Я не хотел вас оскорбить.', 'Ich wollte Sie nicht beleidigen.')
    ], [['insult somebody’s intelligence', 'считать кого-либо дураком', 'jemanden für dumm verkaufen'], ['feel insulted', 'чувствовать себя оскорблённым', 'sich beleidigt fühlen'], ['insult each other', 'оскорблять друг друга', 'sich gegenseitig beleidigen']]),
    V('en:w11:intend', 'intend', ['intends', 'intended', 'intended'], 'B1', 'намереваться', 'vorhaben, beabsichtigen', [
      ex('I [[intended]] to clean the flat, but then the sun came out.', 'Я собирался убрать квартиру, но тут выглянуло солнце.', 'Ich hatte vor, die Wohnung zu putzen, aber dann kam die Sonne raus.'),
      ex('What do you [[intend]] to do with forty lemons?', 'Что ты намерена делать с сорока лимонами?', 'Was hast du mit vierzig Zitronen vor?')
    ], [['intend to stay', 'намереваться остаться', 'vorhaben zu bleiben'], ['intended for children', 'предназначенный для детей', 'für Kinder gedacht'], ['as intended', 'как задумано', 'wie beabsichtigt']]),
    V('en:w11:invent', 'invent', ['invents', 'invented', 'invented'], 'B1', 'изобретать; выдумывать', 'erfinden', [
      ex('Who [[invented]] the alarm clock, and why?', 'Кто изобрёл будильник и зачем?', 'Wer hat den Wecker erfunden, und warum?'),
      ex('He [[invents]] a new excuse every Monday.', 'Каждый понедельник он выдумывает новую отговорку.', 'Er erfindet jeden Montag eine neue Ausrede.')
    ], [['invent a machine', 'изобрести машину', 'eine Maschine erfinden'], ['invent an excuse', 'выдумать отговорку', 'eine Ausrede erfinden'], ['invent a story', 'выдумать историю', 'eine Geschichte erfinden']]),
    V('en:w11:knock', 'knock', ['knocks', 'knocked', 'knocked'], 'B1', 'стучать; сбить, толкнуть', 'klopfen; stoßen', [
      ex('Please [[knock]] before you come in.', 'Пожалуйста, стучите, прежде чем войти.', 'Bitte klopfen Sie, bevor Sie eintreten.'),
      ex('The cat [[knocked]] the vase off the table and looked at me.', 'Кошка сбросила вазу со стола и посмотрела на меня.', 'Die Katze stieß die Vase vom Tisch und sah mich an.')
    ], [['knock at the door', 'стучать в дверь', 'an die Tür klopfen'], ['knock over a glass', 'опрокинуть стакан', 'ein Glas umstoßen'], ['knock on the window', 'постучать в окно', 'ans Fenster klopfen']]),
    V('en:w11:lift', 'lift', ['lifts', 'lifted', 'lifted'], 'B1', 'поднимать', 'heben, anheben', [
      ex('Can you help me [[lift]] this box?', 'Поможешь мне поднять эту коробку?', 'Kannst du mir helfen, diese Kiste zu heben?'),
      ex('She [[lifted]] the lid, looked in and closed it again.', 'Она подняла крышку, заглянула и снова закрыла.', 'Sie hob den Deckel an, schaute hinein und machte ihn wieder zu.')
    ], [['lift weights', 'поднимать тяжести', 'Gewichte heben'], ['lift a finger', 'пошевелить пальцем', 'einen Finger rühren'], ['lift a ban', 'снять запрет', 'ein Verbot aufheben']]),
    V('en:w11:melt', 'melt', ['melts', 'melted', 'melted'], 'B1', 'таять; растапливать', 'schmelzen', [
      ex('The snowman [[melted]], and only the carrot was left.', 'Снеговик растаял, осталась только морковка.', 'Der Schneemann ist geschmolzen, nur die Karotte blieb übrig.'),
      ex('[[Melt]] the butter in a small pan.', 'Растопите масло в маленькой кастрюле.', 'Schmelzen Sie die Butter in einem kleinen Topf.')
    ], [['melt the butter', 'растопить масло', 'die Butter schmelzen'], ['melt in your mouth', 'таять во рту', 'auf der Zunge zergehen'], ['the snow is melting', 'снег тает', 'der Schnee schmilzt']]),
    V('en:w11:praise', 'praise', ['praises', 'praised', 'praised'], 'B1', 'хвалить', 'loben', [
      ex('My boss [[praised]] my report and then gave it to somebody else.', 'Начальник похвалил мой отчёт и отдал его другому.', 'Mein Chef lobte meinen Bericht und gab ihn dann jemand anderem.'),
      ex('Don’t [[praise]] him too much, he’ll cook again.', 'Не хвали его слишком, а то он опять будет готовить.', 'Lob ihn nicht zu sehr, sonst kocht er wieder.')
    ], [['praise highly', 'высоко оценить', 'sehr loben'], ['praise somebody for', 'хвалить кого-либо за', 'jemanden loben für'], ['praise the food', 'хвалить еду', 'das Essen loben']]),
    V('en:w11:prove', 'prove', ['proves', 'proved', 'proved'], 'B1', 'доказывать', 'beweisen', [
      ex('Can you [[prove]] that this is your bike?', 'Вы можете доказать, что это ваш велосипед?', 'Können Sie beweisen, dass das Ihr Fahrrad ist?'),
      ex('She climbed the tree just to [[prove]] a point.', 'Она залезла на дерево, только чтобы доказать свою правоту.', 'Sie kletterte nur auf den Baum, um recht zu behalten.')
    ], [['prove a point', 'доказать свою правоту', 'beweisen, dass man recht hat'], ['prove somebody wrong', 'доказать, что кто-либо неправ', 'jemanden widerlegen'], ['prove to be useful', 'оказаться полезным', 'sich als nützlich erweisen']]),
    V('en:w11:publish', 'publish', ['publishes', 'published', 'published'], 'B1', 'издавать, публиковать', 'veröffentlichen', [
      ex('Her first novel was [[published]] when she was seventy.', 'Её первый роман вышел, когда ей было семьдесят.', 'Ihr erster Roman wurde veröffentlicht, als sie siebzig war.'),
      ex('The results will be [[published]] online.', 'Результаты опубликуют в интернете.', 'Die Ergebnisse werden online veröffentlicht.')
    ], [['publish a book', 'издать книгу', 'ein Buch veröffentlichen'], ['publish an article', 'опубликовать статью', 'einen Artikel veröffentlichen'], ['publish the results', 'опубликовать результаты', 'die Ergebnisse veröffentlichen']]),
    V('en:w11:punish', 'punish', ['punishes', 'punished', 'punished'], 'B1', 'наказывать', 'bestrafen', [
      ex('You can’t [[punish]] the whole class for one paper plane.', 'Нельзя наказывать весь класс за один бумажный самолётик.', 'Man kann nicht die ganze Klasse für einen Papierflieger bestrafen.'),
      ex('He was [[punished]] with two hours of his uncle’s holiday photos.', 'Его наказали двумя часами дядиных фото из отпуска.', 'Er wurde mit zwei Stunden Urlaubsfotos seines Onkels bestraft.')
    ], [['punish somebody for', 'наказать кого-либо за', 'jemanden bestrafen für'], ['be punished by law', 'караться законом', 'gesetzlich bestraft werden'], ['punish severely', 'строго наказать', 'hart bestrafen']]),
    V('en:w11:quit', 'quit', ['quits', 'quit', 'quit'], 'B1', 'бросить, уволиться', 'aufhören, kündigen', [
      ex('She [[quit]] her job and bought a goat.', 'Она уволилась и купила козу.', 'Sie kündigte und kaufte eine Ziege.'),
      ex('He’s trying to [[quit]] smoking for the fifth time.', 'Он в пятый раз пытается бросить курить.', 'Er versucht zum fünften Mal, mit dem Rauchen aufzuhören.')
    ], [['quit your job', 'уволиться', 'seinen Job kündigen'], ['quit smoking', 'бросить курить', 'mit dem Rauchen aufhören'], ['quit school', 'бросить школу', 'die Schule abbrechen']]),
    V('en:w11:receive', 'receive', ['receives', 'received', 'received'], 'B1', 'получать', 'erhalten, bekommen', [
      ex('Did you [[receive]] my email, or are you just ignoring me?', 'Ты получил моё письмо или просто меня игнорируешь?', 'Hast du meine E-Mail erhalten, oder ignorierst du mich einfach?'),
      ex('Winners will [[receive]] a set of towels.', 'Победители получат набор полотенец.', 'Die Gewinner erhalten ein Handtuchset.')
    ], [['receive a letter', 'получить письмо', 'einen Brief erhalten'], ['receive a warm welcome', 'встретить тёплый приём', 'herzlich empfangen werden'], ['receive treatment', 'проходить лечение', 'behandelt werden']]),
    V('en:w11:rescue', 'rescue', ['rescues', 'rescued', 'rescued'], 'B1', 'спасать', 'retten', [
      ex('Firefighters [[rescued]] a man from his own bathroom.', 'Пожарные спасли мужчину из его собственной ванной.', 'Die Feuerwehr rettete einen Mann aus seinem eigenen Bad.'),
      ex('We [[rescued]] the cake from the dog just in time.', 'Мы вовремя спасли пирог от собаки.', 'Wir haben den Kuchen gerade noch vor dem Hund gerettet.')
    ], [['rescue from a fire', 'спасти из огня', 'aus dem Feuer retten'], ['rescue an animal', 'спасти животное', 'ein Tier retten'], ['come to the rescue', 'прийти на помощь', 'zu Hilfe kommen']]),
    V('en:w11:return', 'return', ['returns', 'returned', 'returned'], 'B1', 'возвращаться; возвращать', 'zurückkehren; zurückgeben', [
      ex('He went out for milk and [[returned]] with a bicycle.', 'Он вышел за молоком, а вернулся с велосипедом.', 'Er ging Milch holen und kam mit einem Fahrrad zurück.'),
      ex('I have to [[return]] these books by Friday.', 'Мне надо вернуть эти книги до пятницы.', 'Ich muss diese Bücher bis Freitag zurückgeben.')
    ], [['return home', 'вернуться домой', 'nach Hause zurückkehren'], ['return a call', 'перезвонить', 'zurückrufen'], ['return an item', 'вернуть товар', 'einen Artikel zurückgeben']]),
    V('en:w11:rise', 'rise', ['rises', 'rose', 'risen'], 'B1', 'подниматься, расти', 'steigen, aufgehen', [
      ex('The sun [[rises]] at five, and so does the baby.', 'Солнце встаёт в пять, и малыш тоже.', 'Die Sonne geht um fünf auf und das Baby auch.'),
      ex('Prices have [[risen]] again.', 'Цены опять выросли.', 'Die Preise sind wieder gestiegen.')
    ], [['the sun rises', 'солнце встаёт', 'die Sonne geht auf'], ['rise sharply', 'резко вырасти', 'stark steigen'], ['rise to your feet', 'встать на ноги', 'sich erheben']]),
    V('en:w11:save', 'save', ['saves', 'saved', 'saved'], 'B1', 'спасать; экономить, копить; сохранять', 'retten; sparen; speichern', [
      ex('Did you [[save]] the document before the computer crashed?', 'Ты сохранил документ до того, как компьютер завис?', 'Hast du das Dokument gespeichert, bevor der Computer abgestürzt ist?'),
      ex('We’re [[saving]] for a new roof.', 'Мы копим на новую крышу.', 'Wir sparen auf ein neues Dach.')
    ], [['save money', 'экономить деньги', 'Geld sparen'], ['save somebody’s life', 'спасти кому-либо жизнь', 'jemandem das Leben retten'], ['save a file', 'сохранить файл', 'eine Datei speichern']]),
    V('en:w11:search', 'search', ['searches', 'searched', 'searched'], 'B1', 'искать; обыскивать', 'suchen; durchsuchen', [
      ex('I’ve [[searched]] the whole flat for my phone while talking on it.', 'Я обыскал всю квартиру в поисках телефона, разговаривая по нему.', 'Ich habe die ganze Wohnung nach meinem Handy durchsucht, während ich damit telefonierte.'),
      ex('The police [[searched]] the car.', 'Полиция обыскала машину.', 'Die Polizei durchsuchte das Auto.')
    ], [['search for a job', 'искать работу', 'nach einer Stelle suchen'], ['search the internet', 'искать в интернете', 'im Internet suchen'], ['search everywhere', 'искать везде', 'überall suchen']]),
    V('en:w11:seem', 'seem', ['seems', 'seemed', 'seemed'], 'B1', 'казаться', 'scheinen', [
      ex('You [[seem]] tired today.', 'Ты сегодня выглядишь уставшим.', 'Du wirkst heute müde.'),
      ex('It [[seems]] that nobody read the message.', 'Похоже, сообщение никто не прочитал.', 'Es scheint, dass niemand die Nachricht gelesen hat.')
    ], [['seem to know', 'казаться знающим, похоже, знать', 'zu wissen scheinen'], ['it seems to me', 'мне кажется', 'es scheint mir'], ['seem strange', 'казаться странным', 'seltsam wirken']]),
    V('en:w11:shake', 'shake', ['shakes', 'shook', 'shaken'], 'B1', 'трясти(сь), дрожать', 'schütteln; zittern', [
      ex('[[Shake]] the bottle before you open it, but not if it’s cola.', 'Взболтай бутылку, прежде чем открывать, но только не колу.', 'Schüttle die Flasche vor dem Öffnen, außer es ist Cola.'),
      ex('My hands were [[shaking]] during the whole interview.', 'Всё собеседование у меня дрожали руки.', 'Meine Hände zitterten während des ganzen Gesprächs.')
    ], [['shake hands', 'пожать руки', 'sich die Hand geben'], ['shake your head', 'покачать головой', 'den Kopf schütteln'], ['shake with cold', 'дрожать от холода', 'vor Kälte zittern']]),
    V('en:w11:share', 'share', ['shares', 'shared', 'shared'], 'B1', 'делить(ся)', 'teilen', [
      ex('We [[share]] a bathroom with three students and a turtle.', 'У нас общая ванная с тремя студентами и черепахой.', 'Wir teilen uns das Bad mit drei Studenten und einer Schildkröte.'),
      ex('Shall we [[share]] a taxi?', 'Возьмём такси на двоих?', 'Wollen wir uns ein Taxi teilen?')
    ], [['share a flat', 'снимать квартиру вместе', 'sich eine Wohnung teilen'], ['share an opinion', 'разделять мнение', 'eine Meinung teilen'], ['share the costs', 'разделить расходы', 'sich die Kosten teilen']]),
    V('en:w11:shine', 'shine', ['shines', 'shone', 'shone'], 'B1', 'светить, сиять', 'scheinen, glänzen', [
      ex('The sun always [[shines]] on the day after our barbecue.', 'Солнце всегда светит на следующий день после нашего барбекю.', 'Die Sonne scheint immer am Tag nach unserem Grillfest.'),
      ex('Her eyes [[shone]] when she saw the train.', 'Её глаза засияли, когда она увидела поезд.', 'Ihre Augen leuchteten, als sie den Zug sah.')
    ], [['the sun is shining', 'светит солнце', 'die Sonne scheint'], ['shine brightly', 'ярко светить', 'hell leuchten'], ['shine a torch on', 'посветить фонариком на', 'mit der Taschenlampe leuchten auf']]),
    V('en:w11:shoot', 'shoot', ['shoots', 'shot', 'shot'], 'B1', 'стрелять; бить (по воротам); снимать (фильм)', 'schießen; drehen', [
      ex('He [[shot]] at goal and hit the referee.', 'Он ударил по воротам и попал в судью.', 'Er schoss aufs Tor und traf den Schiedsrichter.'),
      ex('The film was [[shot]] in our street in two days.', 'Фильм сняли на нашей улице за два дня.', 'Der Film wurde in zwei Tagen in unserer Straße gedreht.')
    ], [['shoot at a target', 'стрелять по мишени', 'auf eine Zielscheibe schießen'], ['shoot a film', 'снимать фильм', 'einen Film drehen'], ['shoot at goal', 'бить по воротам', 'aufs Tor schießen']]),
    V('en:w11:shout', 'shout', ['shouts', 'shouted', 'shouted'], 'B1', 'кричать', 'schreien, rufen', [
      ex('There’s no need to [[shout]], I’m not deaf.', 'Не надо кричать, я не глухой.', 'Du brauchst nicht zu schreien, ich bin nicht taub.'),
      ex('Somebody [[shouted]] my name across the platform.', 'Кто-то крикнул моё имя через всю платформу.', 'Jemand rief meinen Namen über den Bahnsteig.')
    ], [['shout at somebody', 'кричать на кого-либо', 'jemanden anschreien'], ['shout for help', 'звать на помощь', 'um Hilfe rufen'], ['shout with joy', 'кричать от радости', 'vor Freude schreien']]),
    V('en:w11:spill', 'spill', ['spills', 'spilt', 'spilt'], 'B1', 'пролить, просыпать', 'verschütten', [
      ex('I’ve [[spilt]] coffee on your essay; it looks older now.', 'Я пролил кофе на твоё сочинение, теперь оно выглядит старше.', 'Ich habe Kaffee auf deinen Aufsatz verschüttet, jetzt sieht er älter aus.'),
      ex('Carry it carefully and don’t [[spill]] anything.', 'Неси осторожно и ничего не пролей.', 'Trag es vorsichtig und verschütte nichts.')
    ], [['spill a drink', 'пролить напиток', 'ein Getränk verschütten'], ['spill coffee on', 'пролить кофе на', 'Kaffee verschütten auf'], ['spill the beans', 'проболтаться', 'alles ausplaudern']]),
    V('en:w11:spread', 'spread', ['spreads', 'spread', 'spread'], 'B1', 'распространять(ся); намазывать', '(sich) verbreiten; streichen', [
      ex('The news [[spread]] faster than the fire.', 'Новость распространилась быстрее огня.', 'Die Nachricht verbreitete sich schneller als das Feuer.'),
      ex('[[Spread]] the butter right to the edges, please.', 'Намазывай масло до самых краёв, пожалуйста.', 'Streich die Butter bitte bis an den Rand.')
    ], [['spread rumours', 'распускать слухи', 'Gerüchte verbreiten'], ['spread butter on bread', 'намазать хлеб маслом', 'Butter aufs Brot streichen'], ['spread quickly', 'быстро распространяться', 'sich schnell verbreiten']]),
    V('en:w11:stare', 'stare', ['stares', 'stared', 'stared'], 'B1', 'пристально смотреть, уставиться', 'starren', [
      ex('Why is that cow [[staring]] at me?', 'Почему эта корова на меня уставилась?', 'Warum starrt mich diese Kuh an?'),
      ex('He [[stared]] at the bill for a long time.', 'Он долго смотрел на счёт.', 'Er starrte lange auf die Rechnung.')
    ], [['stare at the screen', 'уставиться в экран', 'auf den Bildschirm starren'], ['stare into space', 'смотреть в пустоту', 'ins Leere starren'], ['it’s rude to stare', 'неприлично пялиться', 'es ist unhöflich zu starren']]),
    V('en:w11:suffer', 'suffer', ['suffers', 'suffered', 'suffered'], 'B1', 'страдать', 'leiden', [
      ex('She [[suffers]] from headaches and from her neighbour’s trumpet.', 'Она страдает от головной боли и от соседской трубы.', 'Sie leidet unter Kopfschmerzen und der Trompete ihres Nachbarn.'),
      ex('The garden [[suffered]] badly in the drought.', 'Сад сильно пострадал от засухи.', 'Der Garten hat in der Trockenheit stark gelitten.')
    ], [['suffer from an allergy', 'страдать аллергией', 'an einer Allergie leiden'], ['suffer a loss', 'понести потерю', 'einen Verlust erleiden'], ['suffer in silence', 'страдать молча', 'still leiden']]),
    V('en:w11:suggest', 'suggest', ['suggests', 'suggested', 'suggested'], 'B1', 'предлагать; наводить на мысль', 'vorschlagen; hindeuten auf', [
      ex('I [[suggest]] that we order before we starve.', 'Предлагаю сделать заказ, пока мы не умерли с голоду.', 'Ich schlage vor, dass wir bestellen, bevor wir verhungern.'),
      ex('His face [[suggested]] that he knew nothing about the party.', 'По его лицу было видно, что он ничего не знал о вечеринке.', 'Sein Gesicht deutete darauf hin, dass er nichts von der Party wusste.')
    ], [['suggest a solution', 'предложить решение', 'eine Lösung vorschlagen'], ['suggest going out', 'предложить куда-нибудь сходить', 'vorschlagen auszugehen'], ['as the name suggests', 'как видно из названия', 'wie der Name schon sagt']]),
    V('en:w11:surround', 'surround', ['surrounds', 'surrounded', 'surrounded'], 'B1', 'окружать', 'umgeben, umzingeln', [
      ex('The house is [[surrounded]] by apple trees.', 'Дом окружён яблонями.', 'Das Haus ist von Apfelbäumen umgeben.'),
      ex('We were suddenly [[surrounded]] by hungry ducks.', 'Внезапно нас окружили голодные утки.', 'Plötzlich waren wir von hungrigen Enten umzingelt.')
    ], [['surrounded by mountains', 'окружённый горами', 'von Bergen umgeben'], ['the surrounding area', 'окрестности', 'die Umgebung'], ['surround the building', 'окружить здание', 'das Gebäude umstellen']]),
    V('en:w11:swallow', 'swallow', ['swallows', 'swallowed', 'swallowed'], 'B1', 'глотать', 'schlucken', [
      ex('[[Swallow]] the tablet with plenty of water.', 'Проглоти таблетку, запив большим количеством воды.', 'Schluck die Tablette mit viel Wasser.'),
      ex('The baby has [[swallowed]] a coin; we’re waiting for change.', 'Малыш проглотил монету, ждём сдачу.', 'Das Baby hat eine Münze verschluckt, wir warten aufs Wechselgeld.')
    ], [['swallow a pill', 'проглотить таблетку', 'eine Tablette schlucken'], ['hard to swallow', 'трудно принять, поверить', 'schwer zu schlucken'], ['swallow your pride', 'поступиться гордостью', 'seinen Stolz hinunterschlucken']]),
    V('en:w11:sweep', 'sweep', ['sweeps', 'swept', 'swept'], 'B1', 'подметать; сметать', 'fegen, kehren', [
      ex('He [[swept]] the floor and hid the dirt under the carpet.', 'Он подмёл пол и спрятал мусор под ковёр.', 'Er fegte den Boden und kehrte den Schmutz unter den Teppich.'),
      ex('A wave of panic [[swept]] through the office: no coffee.', 'По офису прокатилась волна паники: нет кофе.', 'Eine Panikwelle ging durchs Büro: kein Kaffee.')
    ], [['sweep the floor', 'подметать пол', 'den Boden fegen'], ['sweep up the leaves', 'смести листья', 'das Laub zusammenkehren'], ['sweep under the carpet', 'замести под ковёр', 'unter den Teppich kehren']]),
    V('en:w11:threaten', 'threaten', ['threatens', 'threatened', 'threatened'], 'B1', 'угрожать', 'drohen, bedrohen', [
      ex('She [[threatened]] to sing if we didn’t leave.', 'Она пригрозила запеть, если мы не уйдём.', 'Sie drohte zu singen, wenn wir nicht gingen.'),
      ex('The factory is [[threatened]] with closure.', 'Заводу грозит закрытие.', 'Der Fabrik droht die Schließung.')
    ], [['threaten to leave', 'грозиться уйти', 'drohen zu gehen'], ['threaten with a knife', 'угрожать ножом', 'mit einem Messer bedrohen'], ['a threatened species', 'вид под угрозой', 'eine bedrohte Art']]),
    V('en:w11:tie', 'tie', ['ties', 'tied', 'tied'], 'B1', 'завязывать, привязывать', 'binden', [
      ex('[[Tie]] your shoelaces before you fall over.', 'Завяжи шнурки, пока не упал.', 'Bind dir die Schuhe zu, bevor du hinfällst.'),
      ex('Somebody had [[tied]] a goat to our fence.', 'Кто-то привязал к нашему забору козу.', 'Jemand hatte eine Ziege an unserem Zaun festgebunden.')
    ], [['tie a knot', 'завязать узел', 'einen Knoten machen'], ['tie back your hair', 'убрать волосы назад', 'sich die Haare zurückbinden'], ['tie to a tree', 'привязать к дереву', 'an einen Baum binden']]),
    V('en:w11:translate', 'translate', ['translates', 'translated', 'translated'], 'B1', 'переводить', 'übersetzen', [
      ex('Could you [[translate]] this menu? I think it says “shoe”.', 'Можешь перевести это меню? По-моему, тут написано «ботинок».', 'Könntest du diese Speisekarte übersetzen? Ich glaube, da steht „Schuh“.'),
      ex('Her books have been [[translated]] into thirty languages.', 'Её книги переведены на тридцать языков.', 'Ihre Bücher wurden in dreißig Sprachen übersetzt.')
    ], [['translate into German', 'перевести на немецкий', 'ins Deutsche übersetzen'], ['translate word for word', 'переводить дословно', 'wörtlich übersetzen'], ['translate from Russian', 'переводить с русского', 'aus dem Russischen übersetzen']]),
    V('en:w11:wander', 'wander', ['wanders', 'wandered', 'wandered'], 'B1', 'бродить', 'umherstreifen, bummeln', [
      ex('We [[wandered]] through the old town and got lost twice.', 'Мы бродили по старому городу и дважды заблудились.', 'Wir bummelten durch die Altstadt und verliefen uns zweimal.'),
      ex('My mind [[wandered]] during the speech.', 'Во время речи мои мысли блуждали.', 'Während der Rede schweiften meine Gedanken ab.')
    ], [['wander around the town', 'бродить по городу', 'durch die Stadt bummeln'], ['wander off', 'отбиться, забрести куда-то', 'weglaufen, sich entfernen'], ['let your mind wander', 'дать мыслям блуждать', 'die Gedanken schweifen lassen']]),
    V('en:w11:whisper', 'whisper', ['whispers', 'whispered', 'whispered'], 'B1', 'шептать', 'flüstern', [
      ex('He [[whispered]] so loudly that the whole cinema heard him.', 'Он шептал так громко, что его слышал весь кинотеатр.', 'Er flüsterte so laut, dass das ganze Kino ihn hörte.'),
      ex('What are you two [[whispering]] about?', 'О чём вы там шепчетесь?', 'Was flüstert ihr zwei da?')
    ], [['whisper in somebody’s ear', 'шептать кому-либо на ухо', 'jemandem ins Ohr flüstern'], ['whisper a name', 'прошептать имя', 'einen Namen flüstern'], ['whisper to each other', 'перешёптываться', 'miteinander flüstern']]),
    V('en:w11:wrap', 'wrap', ['wraps', 'wrapped', 'wrapped'], 'B1', 'заворачивать', 'einpacken, einwickeln', [
      ex('I always [[wrap]] presents so badly that people feel sorry for me.', 'Я так плохо заворачиваю подарки, что меня жалеют.', 'Ich packe Geschenke immer so schlecht ein, dass ich den Leuten leidtue.'),
      ex('[[Wrap]] the fish in foil and bake it for twenty minutes.', 'Заверните рыбу в фольгу и запекайте двадцать минут.', 'Wickeln Sie den Fisch in Folie und backen Sie ihn zwanzig Minuten.')
    ], [['wrap a present', 'завернуть подарок', 'ein Geschenk einpacken'], ['wrap in paper', 'завернуть в бумагу', 'in Papier einwickeln'], ['wrap up warm', 'тепло одеться', 'sich warm einpacken']])
  ] });

  topic({ id: 'b1_core_describe', name: 'Describing & Linking', level: 'b1', desc: 'Adjectives and small words for everyday situations: narrow, rude, several, while, within.', scenario: { ru: 'я вернулся из странного отпуска. Расспроси меня, каким был отель, люди и погода.', de: 'Ich komme gerade aus einem merkwürdigen Urlaub zurück. Frag mich, wie das Hotel, die Leute und das Wetter waren.' } });
  GT.register({ tab: 'words', topic: 'b1_core_describe', items: [
    W('en:w11:absent', 'adj', 'absent', 'B1', 'отсутствующий', 'abwesend', [
      ex('Two pupils were [[absent]], and the hamster was too.', 'Двух учеников не было, и хомяка тоже.', 'Zwei Schüler fehlten und der Hamster auch.'),
      ex('He’s been [[absent]] from work since Tuesday.', 'Он не появляется на работе со вторника.', 'Er fehlt seit Dienstag bei der Arbeit.')
    ], [['be absent from school', 'отсутствовать в школе', 'in der Schule fehlen'], ['an absent father', 'отец, которого нет рядом', 'ein abwesender Vater'], ['absent due to illness', 'отсутствует по болезни', 'wegen Krankheit abwesend']]),
    W('en:w11:alive', 'adj', 'alive', 'B1', 'живой, в живых', 'lebendig, am Leben', [
      ex('My grandmother’s cactus is still [[alive]].', 'Бабушкин кактус ещё жив.', 'Der Kaktus meiner Großmutter lebt noch.'),
      ex('After a cold shower you feel really [[alive]].', 'После холодного душа чувствуешь себя по-настоящему живым.', 'Nach einer kalten Dusche fühlt man sich richtig lebendig.')
    ], [['stay alive', 'остаться в живых', 'am Leben bleiben'], ['alive and well', 'жив и здоров', 'gesund und munter'], ['keep a tradition alive', 'поддерживать традицию', 'eine Tradition lebendig halten']]),
    W('en:w11:ancient', 'adj', 'ancient', 'B1', 'древний', 'uralt, antik', [
      ex('They found an [[ancient]] coin under the car park.', 'Под парковкой нашли древнюю монету.', 'Unter dem Parkplatz fand man eine antike Münze.'),
      ex('His phone is [[ancient]], it still has buttons.', 'У него древний телефон, ещё с кнопками.', 'Sein Handy ist uralt, es hat noch Tasten.')
    ], [['ancient Rome', 'Древний Рим', 'das antike Rom'], ['an ancient building', 'древнее здание', 'ein uraltes Gebäude'], ['ancient history', 'древняя история', 'die Alte Geschichte']]),
    W('en:w11:ashamed', 'adj', 'ashamed', 'B1', 'пристыженный; стыдно', 'beschämt', [
      ex('You should be [[ashamed]] of yourself, stealing from a child’s plate!', 'Как тебе не стыдно, таскать с детской тарелки!', 'Du solltest dich schämen, vom Teller eines Kindes zu klauen!'),
      ex('He was [[ashamed]] to admit that he couldn’t swim.', 'Ему было стыдно признаться, что он не умеет плавать.', 'Er schämte sich zuzugeben, dass er nicht schwimmen kann.')
    ], [['be ashamed of', 'стыдиться (чего-либо)', 'sich schämen für'], ['ashamed to ask', 'стыдно спросить', 'sich schämen zu fragen'], ['nothing to be ashamed of', 'нечего стыдиться', 'kein Grund, sich zu schämen']]),
    W('en:w11:attractive', 'adj', 'attractive', 'B1', 'привлекательный', 'attraktiv', [
      ex('It’s an [[attractive]] offer until you read page two.', 'Предложение привлекательное, пока не прочтёшь вторую страницу.', 'Das Angebot ist attraktiv, bis man Seite zwei liest.'),
      ex('She finds men who can cook very [[attractive]].', 'Ей очень нравятся мужчины, которые умеют готовить.', 'Sie findet Männer, die kochen können, sehr attraktiv.')
    ], [['an attractive offer', 'привлекательное предложение', 'ein attraktives Angebot'], ['find somebody attractive', 'считать кого-либо привлекательным', 'jemanden attraktiv finden'], ['look attractive', 'привлекательно выглядеть', 'attraktiv aussehen']]),
    W('en:w11:awake', 'adj', 'awake', 'B1', 'не спящий, бодрствующий', 'wach', [
      ex('Are you [[awake]]? Good, then you can make the tea.', 'Ты не спишь? Хорошо, тогда сделай чай.', 'Bist du wach? Gut, dann kannst du Tee kochen.'),
      ex('The storm kept us [[awake]] all night.', 'Буря не давала нам спать всю ночь.', 'Der Sturm hat uns die ganze Nacht wach gehalten.')
    ], [['wide awake', 'совершенно бодрый, без сна', 'hellwach'], ['lie awake', 'лежать без сна', 'wach liegen'], ['stay awake', 'не засыпать', 'wach bleiben']]),
    W('en:w11:awful', 'adj', 'awful', 'B1', 'ужасный', 'schrecklich, furchtbar', [
      ex('The weather was [[awful]], so we had a wonderful time indoors.', 'Погода была ужасная, поэтому мы чудесно провели время дома.', 'Das Wetter war schrecklich, also haben wir es uns drinnen richtig schön gemacht.'),
      ex('There’s an [[awful]] lot of work left.', 'Осталась ужасно много работы.', 'Es ist noch furchtbar viel Arbeit übrig.')
    ], [['feel awful', 'ужасно себя чувствовать', 'sich schrecklich fühlen'], ['an awful smell', 'ужасный запах', 'ein furchtbarer Geruch'], ['an awful lot of', 'ужасно много', 'furchtbar viel']]),
    W('en:w11:blind', 'adj', 'blind', 'B1', 'слепой', 'blind', [
      ex('Her dog is [[blind]] but finds every sausage.', 'Её собака слепая, но находит каждую сосиску.', 'Ihr Hund ist blind, findet aber jede Wurst.'),
      ex('He’s completely [[blind]] to his own mistakes.', 'Он совершенно не видит собственных ошибок.', 'Für seine eigenen Fehler ist er völlig blind.')
    ], [['go blind', 'ослепнуть', 'erblinden'], ['blind in one eye', 'слепой на один глаз', 'auf einem Auge blind'], ['blind trust', 'слепое доверие', 'blindes Vertrauen']]),
    W('en:w11:brave', 'adj', 'brave', 'B1', 'смелый, храбрый', 'mutig, tapfer', [
      ex('You were very [[brave]] at the dentist’s.', 'Ты был очень храбрым у зубного.', 'Du warst beim Zahnarzt sehr tapfer.'),
      ex('It was [[brave]] of her to tell the boss the truth.', 'Сказать начальнику правду было смело с её стороны.', 'Es war mutig von ihr, dem Chef die Wahrheit zu sagen.')
    ], [['a brave decision', 'смелое решение', 'eine mutige Entscheidung'], ['a brave attempt', 'смелая попытка', 'ein tapferer Versuch'], ['be brave', 'быть смелым', 'mutig sein']]),
    W('en:w11:bright', 'adj', 'bright', 'B1', 'яркий; смышлёный', 'hell, leuchtend; aufgeweckt', [
      ex('The kitchen is [[bright]] yellow, you’ll need sunglasses.', 'Кухня ярко-жёлтая, понадобятся солнечные очки.', 'Die Küche ist knallgelb, du wirst eine Sonnenbrille brauchen.'),
      ex('She’s a [[bright]] child and asks awkward questions.', 'Она смышлёный ребёнок и задаёт неудобные вопросы.', 'Sie ist ein aufgewecktes Kind und stellt unbequeme Fragen.')
    ], [['bright colours', 'яркие цвета', 'leuchtende Farben'], ['a bright idea', 'блестящая идея', 'eine glänzende Idee'], ['a bright future', 'светлое будущее', 'eine glänzende Zukunft']]),
    W('en:w11:calm', 'adj', 'calm', 'B1', 'спокойный', 'ruhig, gelassen', [
      ex('Stay [[calm]] and don’t move, it’s only a wasp.', 'Спокойно, не двигайся, это всего лишь оса.', 'Bleib ruhig und beweg dich nicht, es ist nur eine Wespe.'),
      ex('The sea was [[calm]], my stomach wasn’t.', 'Море было спокойным, а мой желудок нет.', 'Das Meer war ruhig, mein Magen nicht.')
    ], [['keep calm', 'сохранять спокойствие', 'ruhig bleiben'], ['a calm voice', 'спокойный голос', 'eine ruhige Stimme'], ['calm water', 'спокойная вода', 'ruhiges Wasser']]),
    W('en:w11:complicated', 'adj', 'complicated', 'B1', 'сложный', 'kompliziert', [
      ex('The coffee machine is more [[complicated]] than my car.', 'Кофемашина сложнее моей машины.', 'Die Kaffeemaschine ist komplizierter als mein Auto.'),
      ex('It’s [[complicated]]: he’s my cousin and my landlord.', 'Всё сложно: он мой двоюродный брат и хозяин квартиры.', 'Es ist kompliziert: Er ist mein Cousin und mein Vermieter.')
    ], [['a complicated question', 'сложный вопрос', 'eine komplizierte Frage'], ['sound complicated', 'звучать сложно', 'kompliziert klingen'], ['make things complicated', 'всё усложнять', 'alles kompliziert machen']]),
    W('en:w11:confused', 'adj', 'confused', 'B1', 'сбитый с толку, растерянный', 'verwirrt', [
      ex('I’m [[confused]]: is it left or right?', 'Я запутался: налево или направо?', 'Ich bin verwirrt: links oder rechts?'),
      ex('He looked so [[confused]] that three people offered to help.', 'Он выглядел таким растерянным, что трое предложили помощь.', 'Er sah so verwirrt aus, dass drei Leute ihre Hilfe anboten.')
    ], [['get confused', 'запутаться', 'durcheinanderkommen'], ['a confused look', 'растерянный взгляд', 'ein verwirrter Blick'], ['completely confused', 'совершенно сбитый с толку', 'völlig verwirrt']]),
    W('en:w11:daily', 'adj', 'daily', 'B1', 'ежедневный', 'täglich', [
      ex('My [[daily]] exercise is looking for the car.', 'Моя ежедневная зарядка — искать машину.', 'Mein tägliches Training ist die Suche nach dem Auto.'),
      ex('The [[daily]] newspaper is on the table.', 'Ежедневная газета на столе.', 'Die Tageszeitung liegt auf dem Tisch.')
    ], [['daily life', 'повседневная жизнь', 'das tägliche Leben'], ['a daily newspaper', 'ежедневная газета', 'eine Tageszeitung'], ['on a daily basis', 'ежедневно', 'täglich']]),
    W('en:w11:deaf', 'adj', 'deaf', 'B1', 'глухой', 'taub, gehörlos', [
      ex('He’s [[deaf]] in one ear and uses it at parties.', 'Он глухой на одно ухо и пользуется этим на вечеринках.', 'Er ist auf einem Ohr taub und nutzt das auf Partys.'),
      ex('The film has subtitles for [[deaf]] viewers.', 'У фильма есть субтитры для глухих зрителей.', 'Der Film hat Untertitel für gehörlose Zuschauer.')
    ], [['go deaf', 'оглохнуть', 'taub werden'], ['deaf in one ear', 'глухой на одно ухо', 'auf einem Ohr taub'], ['fall on deaf ears', 'остаться без внимания', 'auf taube Ohren stoßen']]),
    W('en:w11:delicious', 'adj', 'delicious', 'B1', 'очень вкусный', 'köstlich, sehr lecker', [
      ex('The soup is [[delicious]]. What fell into it?', 'Суп очень вкусный. Что в него упало?', 'Die Suppe ist köstlich. Was ist hineingefallen?'),
      ex('He makes a [[delicious]] apple cake without any apples.', 'Он печёт очень вкусный яблочный пирог без единого яблока.', 'Er backt einen köstlichen Apfelkuchen ganz ohne Äpfel.')
    ], [['smell delicious', 'очень вкусно пахнуть', 'köstlich riechen'], ['absolutely delicious', 'невероятно вкусно', 'absolut köstlich'], ['a delicious meal', 'вкуснейшая еда', 'ein köstliches Essen']]),
    W('en:w11:disgusting', 'adj', 'disgusting', 'B1', 'отвратительный', 'ekelhaft, widerlich', [
      ex('The fridge smells [[disgusting]].', 'Из холодильника отвратительно пахнет.', 'Der Kühlschrank riecht ekelhaft.'),
      ex('It’s [[disgusting]] how they treat their staff.', 'Отвратительно, как они обращаются с сотрудниками.', 'Es ist widerlich, wie sie ihre Angestellten behandeln.')
    ], [['taste disgusting', 'быть отвратительным на вкус', 'widerlich schmecken'], ['a disgusting smell', 'отвратительный запах', 'ein ekelhafter Geruch'], ['disgusting behaviour', 'отвратительное поведение', 'widerliches Verhalten']]),
    W('en:w11:elderly', 'adj', 'elderly', 'B1', 'пожилой', 'älter, betagt', [
      ex('An [[elderly]] man offered me his seat, and I felt terrible.', 'Пожилой мужчина уступил мне место, и мне стало ужасно неловко.', 'Ein älterer Herr bot mir seinen Platz an, und ich fühlte mich schrecklich.'),
      ex('She looks after her [[elderly]] parents.', 'Она ухаживает за пожилыми родителями.', 'Sie kümmert sich um ihre alten Eltern.')
    ], [['an elderly couple', 'пожилая пара', 'ein älteres Ehepaar'], ['elderly people', 'пожилые люди', 'ältere Menschen'], ['care for the elderly', 'уход за пожилыми', 'die Altenpflege']]),
    W('en:w11:embarrassing', 'adj', 'embarrassing', 'B1', 'неловкий, постыдный', 'peinlich', [
      ex('The most [[embarrassing]] thing was that he waved back.', 'Самым неловким было то, что он помахал в ответ.', 'Das Peinlichste war, dass er zurückwinkte.'),
      ex('My father’s dancing is [[embarrassing]].', 'За отцовские танцы неловко.', 'Der Tanzstil meines Vaters ist peinlich.')
    ], [['an embarrassing question', 'неловкий вопрос', 'eine peinliche Frage'], ['an embarrassing silence', 'неловкое молчание', 'peinliches Schweigen'], ['how embarrassing!', 'как неловко!', 'wie peinlich!']]),
    W('en:w11:enormous', 'adj', 'enormous', 'B1', 'огромный', 'riesig, enorm', [
      ex('They live in an [[enormous]] house and use two rooms.', 'Они живут в огромном доме, а пользуются двумя комнатами.', 'Sie wohnen in einem riesigen Haus und benutzen zwei Zimmer.'),
      ex('The film was an [[enormous]] success.', 'Фильм имел огромный успех.', 'Der Film war ein enormer Erfolg.')
    ], [['an enormous dog', 'огромная собака', 'ein riesiger Hund'], ['an enormous amount of', 'огромное количество', 'eine riesige Menge'], ['enormous pressure', 'огромное давление', 'enormer Druck']]),
    W('en:w11:equal', 'adj', 'equal', 'B1', 'равный', 'gleich', [
      ex('Cut it into two [[equal]] halves, and I’ll choose first.', 'Разрежь на две равные половины, а выберу первой я.', 'Schneide es in zwei gleiche Hälften, und ich wähle zuerst.'),
      ex('All people are [[equal]] before the law.', 'Все люди равны перед законом.', 'Vor dem Gesetz sind alle Menschen gleich.')
    ], [['equal rights', 'равные права', 'gleiche Rechte'], ['of equal size', 'одинакового размера', 'gleich groß'], ['equal to', 'равный (чему-либо)', 'gleich (etwas)']]),
    W('en:w11:exhausted', 'adj', 'exhausted', 'B1', 'измученный, без сил', 'erschöpft', [
      ex('I’m [[exhausted]], and it’s only Tuesday.', 'Я без сил, а сегодня только вторник.', 'Ich bin erschöpft, und es ist erst Dienstag.'),
      ex('The [[exhausted]] parents fell asleep before the baby did.', 'Измученные родители уснули раньше малыша.', 'Die erschöpften Eltern schliefen vor dem Baby ein.')
    ], [['completely exhausted', 'совершенно без сил', 'völlig erschöpft'], ['look exhausted', 'выглядеть измученным', 'erschöpft aussehen'], ['exhausted after the trip', 'измученный после поездки', 'erschöpft von der Reise']]),
    W('en:w11:fair', 'adj', 'fair', 'B1', 'справедливый; светлый (о волосах)', 'fair, gerecht; blond, hell', [
      ex('It’s not [[fair]], her piece is bigger!', 'Нечестно, у неё кусок больше!', 'Das ist nicht fair, ihr Stück ist größer!'),
      ex('Both sons have [[fair]] hair.', 'У обоих сыновей светлые волосы.', 'Beide Söhne haben helle Haare.')
    ], [['a fair price', 'справедливая цена', 'ein fairer Preis'], ['to be fair', 'справедливости ради', 'fairerweise'], ['fair hair', 'светлые волосы', 'blonde Haare']]),
    W('en:w11:false', 'adj', 'false', 'B1', 'ложный, неверный; фальшивый', 'falsch', [
      ex('He gave the police a [[false]] name, his brother’s.', 'Он назвал полиции ложное имя, имя своего брата.', 'Er nannte der Polizei einen falschen Namen, den seines Bruders.'),
      ex('Is this statement true or [[false]]?', 'Это утверждение верно или неверно?', 'Ist diese Aussage richtig oder falsch?')
    ], [['true or false', 'верно или неверно', 'richtig oder falsch'], ['false teeth', 'вставные зубы', 'die dritten Zähne'], ['a false alarm', 'ложная тревога', 'ein falscher Alarm']]),
    W('en:w11:female', 'adj', 'female', 'B1', 'женский, женского пола', 'weiblich', [
      ex('Only the [[female]] mosquito bites.', 'Кусают только самки комаров.', 'Nur die weibliche Mücke sticht.'),
      ex('The team has four [[female]] engineers.', 'В команде четыре женщины-инженера.', 'Das Team hat vier Ingenieurinnen.')
    ], [['a female voice', 'женский голос', 'eine weibliche Stimme'], ['a female colleague', 'коллега-женщина', 'eine Kollegin'], ['male and female', 'мужской и женский', 'männlich und weiblich']]),
    W('en:w11:foreign', 'adj', 'foreign', 'B1', 'иностранный, чужой', 'ausländisch, fremd', [
      ex('Learning a [[foreign]] language is a good excuse to watch series.', 'Изучение иностранного языка — хороший повод смотреть сериалы.', 'Eine Fremdsprache zu lernen, ist eine gute Ausrede, um Serien zu schauen.'),
      ex('She collects [[foreign]] coins.', 'Она собирает иностранные монеты.', 'Sie sammelt ausländische Münzen.')
    ], [['a foreign language', 'иностранный язык', 'eine Fremdsprache'], ['a foreign country', 'чужая страна', 'ein fremdes Land'], ['foreign students', 'иностранные студенты', 'ausländische Studierende']]),
    W('en:w11:general', 'adj', 'general', 'B1', 'общий', 'allgemein', [
      ex('The [[general]] opinion is that somebody else should do it.', 'Общее мнение таково: пусть это сделает кто-нибудь другой.', 'Die allgemeine Meinung ist, dass es jemand anders machen sollte.'),
      ex('In [[general]], I like dogs, but not this one.', 'В целом я люблю собак, но не эту.', 'Im Allgemeinen mag ich Hunde, aber diesen nicht.')
    ], [['in general', 'в целом', 'im Allgemeinen'], ['general knowledge', 'общие знания, эрудиция', 'Allgemeinwissen'], ['a general question', 'общий вопрос', 'eine allgemeine Frage']]),
    W('en:w11:huge', 'adj', 'huge', 'B1', 'огромный', 'riesig', [
      ex('She walked in with a [[huge]] cake and a small candle.', 'Она вошла с огромным тортом и маленькой свечкой.', 'Sie kam mit einer riesigen Torte und einer kleinen Kerze herein.'),
      ex('There’s a [[huge]] difference between hearing and listening.', 'Между «слышать» и «слушать» огромная разница.', 'Zwischen hören und zuhören ist ein riesiger Unterschied.')
    ], [['a huge success', 'огромный успех', 'ein riesiger Erfolg'], ['a huge difference', 'огромная разница', 'ein riesiger Unterschied'], ['a huge mistake', 'огромная ошибка', 'ein Riesenfehler']]),
    W('en:w11:loud', 'adj', 'loud', 'B1', 'громкий; кричащий (о цвете)', 'laut; grell', [
      ex('His shirt was [[louder]] than the band.', 'Его рубашка «кричала» громче, чем группа.', 'Sein Hemd war lauter als die Band.'),
      ex('Is the music too [[loud]] for you?', 'Музыка для вас не слишком громкая?', 'Ist Ihnen die Musik zu laut?')
    ], [['a loud voice', 'громкий голос', 'eine laute Stimme'], ['in a loud whisper', 'громким шёпотом', 'laut flüsternd'], ['loud and clear', 'громко и ясно', 'laut und deutlich']]),
    W('en:w11:mad', 'adj', 'mad', 'B1', 'сумасшедший; без ума (от); злой', 'verrückt; wütend', [
      ex('Are you [[mad]]? It’s minus ten and you’re wearing shorts!', 'Ты с ума сошёл? Минус десять, а ты в шортах!', 'Bist du verrückt? Es sind minus zehn Grad, und du trägst Shorts!'),
      ex('The whole family is [[mad]] about table tennis.', 'Вся семья без ума от настольного тенниса.', 'Die ganze Familie ist verrückt nach Tischtennis.')
    ], [['go mad', 'сойти с ума', 'verrückt werden'], ['mad about football', 'помешанный на футболе', 'verrückt nach Fußball'], ['drive somebody mad', 'сводить кого-либо с ума', 'jemanden wahnsinnig machen']]),
    W('en:w11:missing', 'adj', 'missing', 'B1', 'отсутствующий, пропавший', 'fehlend, vermisst', [
      ex('There’s a page [[missing]], and it’s the last one.', 'Не хватает одной страницы, и как раз последней.', 'Es fehlt eine Seite, und zwar die letzte.'),
      ex('The [[missing]] tourist joined the search for himself.', 'Пропавший турист присоединился к поискам самого себя.', 'Der vermisste Tourist hat sich der Suche nach sich selbst angeschlossen.')
    ], [['go missing', 'пропасть', 'verschwinden'], ['a missing person', 'пропавший без вести', 'eine vermisste Person'], ['the missing piece', 'недостающий кусочек', 'das fehlende Teil']]),
    W('en:w11:narrow', 'adj', 'narrow', 'B1', 'узкий', 'eng, schmal', [
      ex('The street is too [[narrow]] for the bus, but the bus doesn’t know that.', 'Улица слишком узкая для автобуса, но автобус об этом не знает.', 'Die Straße ist zu eng für den Bus, aber das weiß der Bus nicht.'),
      ex('We squeezed through a [[narrow]] gap in the fence.', 'Мы протиснулись через узкую щель в заборе.', 'Wir zwängten uns durch eine schmale Lücke im Zaun.')
    ], [['a narrow street', 'узкая улица', 'eine enge Straße'], ['a narrow escape', 'чудесное спасение', 'ein knappes Entkommen'], ['by a narrow majority', 'незначительным большинством', 'mit knapper Mehrheit']]),
    W('en:w11:necessary', 'adj', 'necessary', 'B1', 'необходимый', 'notwendig, nötig', [
      ex('Is it really [[necessary]] to print every email?', 'Действительно нужно распечатывать каждое письмо?', 'Ist es wirklich nötig, jede E-Mail auszudrucken?'),
      ex('Bring warm clothes and, if [[necessary]], a tent.', 'Возьмите тёплую одежду и, если нужно, палатку.', 'Bringt warme Kleidung mit und, falls nötig, ein Zelt.')
    ], [['if necessary', 'если необходимо', 'falls nötig'], ['absolutely necessary', 'совершенно необходимо', 'unbedingt notwendig'], ['the necessary documents', 'необходимые документы', 'die notwendigen Unterlagen']]),
    W('en:w11:nervous', 'adj', 'nervous', 'B1', 'нервный, взволнованный', 'nervös, aufgeregt', [
      ex('I was so [[nervous]] that I shook hands with the coat stand.', 'Я так нервничал, что пожал руку вешалке.', 'Ich war so nervös, dass ich dem Garderobenständer die Hand gab.'),
      ex('Horses make him [[nervous]].', 'От лошадей он нервничает.', 'Pferde machen ihn nervös.')
    ], [['nervous about the exam', 'волнующийся из-за экзамена', 'nervös wegen der Prüfung'], ['get nervous', 'начать нервничать', 'nervös werden'], ['a nervous laugh', 'нервный смех', 'ein nervöses Lachen']]),
    W('en:w11:ordinary', 'adj', 'ordinary', 'B1', 'обычный', 'gewöhnlich, normal', [
      ex('It was an [[ordinary]] Tuesday until the elephant arrived.', 'Это был обычный вторник, пока не появился слон.', 'Es war ein gewöhnlicher Dienstag, bis der Elefant kam.'),
      ex('[[Ordinary]] people can’t afford these flats.', 'Обычным людям эти квартиры не по карману.', 'Normale Leute können sich diese Wohnungen nicht leisten.')
    ], [['ordinary people', 'обычные люди', 'normale Leute'], ['nothing out of the ordinary', 'ничего необычного', 'nichts Ungewöhnliches'], ['an ordinary day', 'обычный день', 'ein gewöhnlicher Tag']]),
    W('en:w11:pale', 'adj', 'pale', 'B1', 'бледный', 'blass', [
      ex('You’re [[pale]]. Have you seen the bill?', 'Ты бледный. Счёт увидел?', 'Du bist blass. Hast du die Rechnung gesehen?'),
      ex('She painted the walls [[pale]] blue.', 'Она покрасила стены в бледно-голубой цвет.', 'Sie hat die Wände blassblau gestrichen.')
    ], [['turn pale', 'побледнеть', 'blass werden'], ['pale skin', 'бледная кожа', 'blasse Haut'], ['pale blue', 'бледно-голубой', 'blassblau']]),
    W('en:w11:pleasant', 'adj', 'pleasant', 'B1', 'приятный', 'angenehm, nett', [
      ex('What a [[pleasant]] surprise, you’re on time!', 'Какой приятный сюрприз, ты вовремя!', 'Was für eine angenehme Überraschung, du bist pünktlich!'),
      ex('We had a [[pleasant]] evening despite the food.', 'Мы приятно провели вечер, несмотря на еду.', 'Wir hatten trotz des Essens einen angenehmen Abend.')
    ], [['a pleasant surprise', 'приятный сюрприз', 'eine angenehme Überraschung'], ['a pleasant smell', 'приятный запах', 'ein angenehmer Geruch'], ['have a pleasant journey', 'приятной поездки', 'gute Reise']]),
    W('en:w11:popular', 'adj', 'popular', 'B1', 'популярный', 'beliebt', [
      ex('The café is so [[popular]] that nobody goes there any more.', 'Кафе такое популярное, что туда уже никто не ходит.', 'Das Café ist so beliebt, dass keiner mehr hingeht.'),
      ex('She was the most [[popular]] teacher at the school.', 'Она была самой любимой учительницей в школе.', 'Sie war die beliebteste Lehrerin der Schule.')
    ], [['popular with tourists', 'популярный у туристов', 'beliebt bei Touristen'], ['a popular name', 'популярное имя', 'ein beliebter Name'], ['increasingly popular', 'всё более популярный', 'immer beliebter']]),
    W('en:w11:powerful', 'adj', 'powerful', 'B1', 'мощный, влиятельный', 'mächtig, stark', [
      ex('The hairdryer is so [[powerful]] that the lights go out.', 'Фен такой мощный, что гаснет свет.', 'Der Föhn ist so stark, dass das Licht ausgeht.'),
      ex('She’s one of the most [[powerful]] women in the country.', 'Она одна из самых влиятельных женщин страны.', 'Sie ist eine der mächtigsten Frauen des Landes.')
    ], [['a powerful engine', 'мощный двигатель', 'ein starker Motor'], ['a powerful politician', 'влиятельный политик', 'ein mächtiger Politiker'], ['a powerful argument', 'веский аргумент', 'ein starkes Argument']]),
    W('en:w11:public', 'adj', 'public', 'B1', 'общественный, публичный', 'öffentlich', [
      ex('The results will be made [[public]] on Monday.', 'Результаты обнародуют в понедельник.', 'Die Ergebnisse werden am Montag öffentlich gemacht.'),
      ex('The [[public]] library is warmer than my flat.', 'В публичной библиотеке теплее, чем у меня в квартире.', 'In der öffentlichen Bibliothek ist es wärmer als in meiner Wohnung.')
    ], [['public opinion', 'общественное мнение', 'die öffentliche Meinung'], ['in public', 'на публике', 'in der Öffentlichkeit'], ['a public library', 'публичная библиотека', 'eine öffentliche Bibliothek']]),
    W('en:w11:recent', 'adj', 'recent', 'B1', 'недавний', 'kürzlich, neu', [
      ex('This is a [[recent]] photo, I only look younger because it’s dark.', 'Это недавнее фото, я выгляжу моложе лишь потому, что темно.', 'Das ist ein aktuelles Foto, ich sehe nur jünger aus, weil es dunkel ist.'),
      ex('A lot has changed in [[recent]] years.', 'За последние годы многое изменилось.', 'In den letzten Jahren hat sich viel verändert.')
    ], [['in recent years', 'в последние годы', 'in den letzten Jahren'], ['recent events', 'недавние события', 'die jüngsten Ereignisse'], ['a recent study', 'недавнее исследование', 'eine neuere Studie']]),
    W('en:w11:rude', 'adj', 'rude', 'B1', 'грубый, невежливый', 'unhöflich, frech', [
      ex('It’s [[rude]] to look at your phone while I’m proposing to you.', 'Невежливо смотреть в телефон, когда я делаю тебе предложение.', 'Es ist unhöflich, aufs Handy zu schauen, während ich dir einen Antrag mache.'),
      ex('The waiter was so [[rude]] that we left no tip.', 'Официант был таким грубым, что мы не оставили чаевых.', 'Der Kellner war so unhöflich, dass wir kein Trinkgeld gaben.')
    ], [['be rude to somebody', 'грубить кому-либо', 'unhöflich zu jemandem sein'], ['a rude question', 'невежливый вопрос', 'eine unhöfliche Frage'], ['a rude awakening', 'неприятное открытие', 'ein böses Erwachen']]),
    W('en:w11:scared', 'adj', 'scared', 'B1', 'испуганный', 'verängstigt', [
      ex('I’m not [[scared]] of spiders, I just prefer them outside.', 'Я не боюсь пауков, просто предпочитаю их на улице.', 'Ich habe keine Angst vor Spinnen, sie sind mir draußen nur lieber.'),
      ex('The [[scared]] kitten hid behind the washing machine.', 'Испуганный котёнок спрятался за стиральной машиной.', 'Das verängstigte Kätzchen versteckte sich hinter der Waschmaschine.')
    ], [['be scared of the dark', 'бояться темноты', 'Angst im Dunkeln haben'], ['scared to death', 'напуганный до смерти', 'zu Tode erschrocken'], ['too scared to ask', 'слишком напуган, чтобы спросить', 'zu ängstlich, um zu fragen']]),
    W('en:w11:serious', 'adj', 'serious', 'B1', 'серьёзный', 'ernst, ernsthaft; schwer', [
      ex('Are you [[serious]], or is that a joke?', 'Ты серьёзно или шутишь?', 'Meinst du das ernst, oder ist das ein Witz?'),
      ex('Fortunately, nobody had [[serious]] injuries.', 'К счастью, серьёзных травм ни у кого не было.', 'Zum Glück hatte niemand schwere Verletzungen.')
    ], [['a serious problem', 'серьёзная проблема', 'ein ernstes Problem'], ['a serious accident', 'серьёзная авария', 'ein schwerer Unfall'], ['take something seriously', 'воспринимать что-либо серьёзно', 'etwas ernst nehmen']]),
    W('en:w11:several', 'adj', 'several', 'B1', 'несколько', 'mehrere, einige', [
      ex('I’ve told you [[several]] times: that’s not a toy.', 'Я тебе несколько раз говорил: это не игрушка.', 'Ich habe es dir mehrmals gesagt: Das ist kein Spielzeug.'),
      ex('[[Several]] guests asked for the recipe, one for a doctor.', 'Несколько гостей попросили рецепт, один — врача.', 'Mehrere Gäste fragten nach dem Rezept, einer nach einem Arzt.')
    ], [['several times', 'несколько раз', 'mehrmals'], ['several people', 'несколько человек', 'mehrere Leute'], ['for several weeks', 'несколько недель', 'mehrere Wochen lang']]),
    W('en:w11:sharp', 'adj', 'sharp', 'B1', 'острый; резкий', 'scharf, spitz; heftig', [
      ex('Careful, the knife is [[sharp]] for once.', 'Осторожно, нож в кои-то веки острый.', 'Vorsicht, das Messer ist ausnahmsweise scharf.'),
      ex('There’s a [[sharp]] bend after the bridge.', 'За мостом крутой поворот.', 'Nach der Brücke kommt eine scharfe Kurve.')
    ], [['a sharp knife', 'острый нож', 'ein scharfes Messer'], ['a sharp pain', 'резкая боль', 'ein stechender Schmerz'], ['at eight o’clock sharp', 'ровно в восемь', 'Punkt acht Uhr']]),
    W('en:w11:silent', 'adj', 'silent', 'B1', 'безмолвный, молчаливый', 'still, schweigend', [
      ex('The room fell [[silent]] when he took out his guitar.', 'Все в комнате замолчали, когда он достал гитару.', 'Es wurde still im Raum, als er seine Gitarre herausholte.'),
      ex('The “k” in “knee” is [[silent]].', 'В слове «knee» буква «k» не произносится.', 'Das „k“ in „knee“ ist stumm.')
    ], [['fall silent', 'замолчать', 'verstummen'], ['a silent film', 'немой фильм', 'ein Stummfilm'], ['remain silent', 'хранить молчание', 'schweigen']]),
    W('en:w11:similar', 'adj', 'similar', 'B1', 'похожий', 'ähnlich', [
      ex('We have [[similar]] coats, and now I have his keys.', 'У нас похожие пальто, и теперь у меня его ключи.', 'Wir haben ähnliche Mäntel, und jetzt habe ich seine Schlüssel.'),
      ex('Her handwriting is [[similar]] to a doctor’s.', 'Почерк у неё как у врача.', 'Ihre Handschrift ähnelt der eines Arztes.')
    ], [['similar to', 'похожий на', 'ähnlich wie'], ['in a similar way', 'похожим образом', 'auf ähnliche Weise'], ['something similar', 'что-то похожее', 'etwas Ähnliches']]),
    W('en:w11:strange', 'adj', 'strange', 'B1', 'странный; незнакомый', 'seltsam, komisch; fremd', [
      ex('There’s a [[strange]] car outside our house.', 'Перед нашим домом стоит чужая машина.', 'Vor unserem Haus steht ein fremdes Auto.'),
      ex('It’s [[strange]] that he never talks about his job.', 'Странно, что он никогда не говорит о своей работе.', 'Es ist seltsam, dass er nie über seine Arbeit spricht.')
    ], [['a strange feeling', 'странное чувство', 'ein seltsames Gefühl'], ['strange to say', 'как ни странно', 'seltsamerweise'], ['feel strange', 'странно себя чувствовать', 'sich komisch fühlen']]),
    W('en:w11:thick', 'adj', 'thick', 'B1', 'толстый; густой', 'dick; dicht, dickflüssig', [
      ex('The soup is so [[thick]] that the spoon stands up in it.', 'Суп такой густой, что ложка стоит.', 'Die Suppe ist so dick, dass der Löffel darin steht.'),
      ex('We drove home through [[thick]] fog.', 'Мы ехали домой в густом тумане.', 'Wir fuhren durch dichten Nebel nach Hause.')
    ], [['a thick book', 'толстая книга', 'ein dickes Buch'], ['thick fog', 'густой туман', 'dichter Nebel'], ['ten centimetres thick', 'толщиной десять сантиметров', 'zehn Zentimeter dick']]),
    W('en:w11:thin', 'adj', 'thin', 'B1', 'тонкий; худой; жидкий', 'dünn', [
      ex('These walls are [[thin]]: bless you, Mrs Moore!', 'Стены тут тонкие: будьте здоровы, миссис Мур!', 'Die Wände sind dünn: Gesundheit, Frau Moore!'),
      ex('He’s tall and [[thin]] like a lamp post.', 'Он высокий и худой, как фонарный столб.', 'Er ist groß und dünn wie ein Laternenpfahl.')
    ], [['a thin slice', 'тонкий ломтик', 'eine dünne Scheibe'], ['thin air', 'разрежённый воздух', 'dünne Luft'], ['thin hair', 'редкие волосы', 'dünnes Haar']]),
    W('en:w11:tight', 'adj', 'tight', 'B1', 'тесный, тугой; плотный (о графике)', 'eng, fest; knapp', [
      ex('My trousers are [[tight]], the washing machine must be to blame.', 'Брюки стали тесными, наверняка виновата стиральная машина.', 'Meine Hose ist eng, daran muss die Waschmaschine schuld sein.'),
      ex('The schedule is [[tight]], but we’ll manage.', 'График плотный, но мы справимся.', 'Der Zeitplan ist knapp, aber wir schaffen das.')
    ], [['a tight dress', 'облегающее платье', 'ein enges Kleid'], ['hold tight', 'держаться крепко', 'sich gut festhalten'], ['a tight budget', 'скромный бюджет', 'ein knappes Budget']]),
    W('en:w11:tiny', 'adj', 'tiny', 'B1', 'крошечный', 'winzig', [
      ex('The flat is [[tiny]]: you can cook in bed.', 'Квартирка крошечная: готовить можно лёжа в кровати.', 'Die Wohnung ist winzig: Man kann im Bett kochen.'),
      ex('There’s a [[tiny]] hole in the tyre.', 'В шине крошечная дырочка.', 'Im Reifen ist ein winziges Loch.')
    ], [['a tiny village', 'крошечная деревня', 'ein winziges Dorf'], ['a tiny bit', 'самую малость', 'ein klein wenig'], ['a tiny mistake', 'крошечная ошибка', 'ein winziger Fehler']]),
    W('en:w11:typical', 'adj', 'typical', 'B1', 'типичный', 'typisch', [
      ex('It’s [[typical]] of him to forget his own party.', 'Забыть о собственной вечеринке — это на него похоже.', 'Es ist typisch für ihn, seine eigene Party zu vergessen.'),
      ex('On a [[typical]] day she gets two hundred emails.', 'В обычный день ей приходит двести писем.', 'An einem typischen Tag bekommt sie zweihundert E-Mails.')
    ], [['typical of him', 'типично для него', 'typisch für ihn'], ['a typical example', 'типичный пример', 'ein typisches Beispiel'], ['a typical day', 'обычный день', 'ein typischer Tag']]),
    W('en:w11:ugly', 'adj', 'ugly', 'B1', 'уродливый, некрасивый', 'hässlich', [
      ex('It’s the [[ugliest]] lamp I’ve ever seen, and I want it.', 'Это самая уродливая лампа, какую я видел, и я её хочу.', 'Das ist die hässlichste Lampe, die ich je gesehen habe, und ich will sie.'),
      ex('The discussion turned [[ugly]] when somebody mentioned money.', 'Разговор принял неприятный оборот, когда кто-то упомянул деньги.', 'Die Diskussion wurde hässlich, als jemand Geld erwähnte.')
    ], [['an ugly building', 'уродливое здание', 'ein hässliches Gebäude'], ['turn ugly', 'принять неприятный оборот', 'hässlich werden'], ['ugly weather', 'скверная погода', 'scheußliches Wetter']]),
    W('en:w11:unable', 'adj', 'unable', 'B1', 'не в состоянии', 'nicht in der Lage', [
      ex('He was [[unable]] to explain the parrot.', 'Он не смог объяснить, откуда взялся попугай.', 'Er war nicht in der Lage, den Papagei zu erklären.'),
      ex('I’m afraid I’m [[unable]] to come on Friday.', 'Боюсь, в пятницу я не смогу прийти.', 'Leider kann ich am Freitag nicht kommen.')
    ], [['be unable to sleep', 'быть не в состоянии уснуть', 'nicht schlafen können'], ['unable to help', 'не в состоянии помочь', 'nicht in der Lage zu helfen'], ['seem unable to', 'казаться неспособным', 'anscheinend nicht können']]),
    W('en:w11:various', 'adj', 'various', 'B1', 'различный, разный', 'verschiedene', [
      ex('He’s had [[various]] jobs, none of them for long.', 'У него были разные работы, но все ненадолго.', 'Er hatte verschiedene Jobs, keinen davon lange.'),
      ex('There are [[various]] ways to open a coconut, all of them wrong.', 'Есть разные способы открыть кокос, и все неправильные.', 'Es gibt verschiedene Arten, eine Kokosnuss zu öffnen, und alle sind falsch.')
    ], [['for various reasons', 'по разным причинам', 'aus verschiedenen Gründen'], ['in various colours', 'разных цветов', 'in verschiedenen Farben'], ['at various times', 'в разное время', 'zu verschiedenen Zeiten']]),
    W('en:w11:violent', 'adj', 'violent', 'B1', 'жестокий, насильственный; сильный', 'gewalttätig; heftig', [
      ex('The film is too [[violent]] for children.', 'Фильм слишком жестокий для детей.', 'Der Film ist zu brutal für Kinder.'),
      ex('A [[violent]] storm destroyed our tent and our holiday mood.', 'Сильная буря уничтожила палатку и отпускное настроение.', 'Ein heftiger Sturm zerstörte unser Zelt und unsere Urlaubsstimmung.')
    ], [['a violent crime', 'насильственное преступление', 'ein Gewaltverbrechen'], ['a violent storm', 'сильная буря', 'ein heftiger Sturm'], ['become violent', 'стать агрессивным', 'gewalttätig werden']]),
    W('en:w11:weak', 'adj', 'weak', 'B1', 'слабый', 'schwach', [
      ex('The coffee is so [[weak]] that I can see the bottom.', 'Кофе такой слабый, что видно дно.', 'Der Kaffee ist so schwach, dass ich den Boden sehe.'),
      ex('She still feels [[weak]] after the flu.', 'После гриппа она всё ещё чувствует слабость.', 'Sie fühlt sich nach der Grippe noch schwach.')
    ], [['a weak excuse', 'слабая отговорка', 'eine schwache Ausrede'], ['a weak point', 'слабое место', 'ein Schwachpunkt'], ['weak coffee', 'слабый кофе', 'dünner Kaffee']]),
    W('en:w11:whole', 'adj', 'whole', 'B1', 'весь, целый', 'ganz', [
      ex('He ate the [[whole]] cake and left the plate.', 'Он съел весь пирог и оставил тарелку.', 'Er aß den ganzen Kuchen und ließ den Teller übrig.'),
      ex('I’ve been waiting the [[whole]] morning.', 'Я жду всё утро.', 'Ich warte schon den ganzen Vormittag.')
    ], [['the whole day', 'весь день', 'den ganzen Tag'], ['the whole time', 'всё время', 'die ganze Zeit'], ['the whole thing', 'всё это', 'das Ganze']]),
    W('en:w11:wide', 'adj', 'wide', 'B1', 'широкий', 'breit, weit', [
      ex('The river is a hundred metres [[wide]] here.', 'Река здесь шириной сто метров.', 'Der Fluss ist hier hundert Meter breit.'),
      ex('The shop has a [[wide]] range of useless gifts.', 'В магазине широкий выбор бесполезных подарков.', 'Der Laden hat eine große Auswahl an nutzlosen Geschenken.')
    ], [['a wide road', 'широкая дорога', 'eine breite Straße'], ['a wide range of', 'широкий выбор', 'eine große Auswahl an'], ['wide open', 'широко открытый, настежь', 'weit offen']]),
    W('en:w11:wild', 'adj', 'wild', 'B1', 'дикий; бурный', 'wild', [
      ex('A [[wild]] boar was sitting at the bus stop.', 'На автобусной остановке сидел дикий кабан.', 'An der Bushaltestelle saß ein Wildschwein.'),
      ex('The party got so [[wild]] that they moved the furniture.', 'Вечеринка стала такой бурной, что двигали мебель.', 'Die Party wurde so wild, dass die Möbel gerückt wurden.')
    ], [['wild animals', 'дикие животные', 'wilde Tiere'], ['wild flowers', 'полевые цветы', 'Wildblumen'], ['make a wild guess', 'гадать наобум', 'ins Blaue hinein raten']]),
    W('en:w11:worth', 'adj', 'worth', 'B1', 'стоящий (чего-либо)', 'wert', [
      ex('This old lamp is [[worth]] more than our car.', 'Эта старая лампа стоит дороже нашей машины.', 'Diese alte Lampe ist mehr wert als unser Auto.'),
      ex('The film isn’t [[worth]] watching, but the popcorn is great.', 'Фильм не стоит смотреть, но попкорн отличный.', 'Der Film ist nicht sehenswert, aber das Popcorn ist toll.')
    ], [['worth seeing', 'стоит посмотреть', 'sehenswert'], ['be worth a fortune', 'стоить целое состояние', 'ein Vermögen wert sein'], ['it’s not worth it', 'оно того не стоит', 'es lohnt sich nicht']]),
    W('en:w11:against', 'preposition', 'against', 'B1', 'против', 'gegen', [
      ex('I’m [[against]] the idea of getting up at five.', 'Я против того, чтобы вставать в пять.', 'Ich bin gegen die Idee, um fünf aufzustehen.'),
      ex('He leaned his bike [[against]] the wall.', 'Он прислонил велосипед к стене.', 'Er lehnte sein Fahrrad an die Wand.')
    ], [['against the law', 'противозаконно', 'gegen das Gesetz'], ['play against', 'играть против', 'spielen gegen'], ['lean against the wall', 'прислониться к стене', 'sich an die Wand lehnen']]),
    W('en:w11:among', 'preposition', 'among', 'B1', 'среди', 'unter, zwischen', [
      ex('I found your letter [[among]] the pizza menus.', 'Я нашёл твоё письмо среди меню из пиццерий.', 'Ich habe deinen Brief zwischen den Pizzakarten gefunden.'),
      ex('She’s very popular [[among]] her colleagues.', 'Она пользуется большой любовью среди коллег.', 'Unter ihren Kollegen ist sie sehr beliebt.')
    ], [['among friends', 'среди друзей', 'unter Freunden'], ['among other things', 'среди прочего', 'unter anderem'], ['among themselves', 'между собой', 'untereinander']]),
    W('en:w11:beyond', 'preposition', 'beyond', 'B1', 'за, по ту сторону; сверх', 'jenseits, hinter; über … hinaus', [
      ex('The village lies [[beyond]] the forest.', 'Деревня лежит за лесом.', 'Das Dorf liegt jenseits des Waldes.'),
      ex('How he passed the exam is [[beyond]] me.', 'Как он сдал экзамен, выше моего понимания.', 'Wie er die Prüfung bestanden hat, ist mir ein Rätsel.')
    ], [['beyond the bridge', 'за мостом', 'hinter der Brücke'], ['beyond repair', 'не подлежащий ремонту', 'nicht mehr zu reparieren'], ['go beyond', 'выходить за рамки', 'hinausgehen über']]),
    W('en:w11:during', 'preposition', 'during', 'B1', 'во время, в течение', 'während', [
      ex('Please don’t talk [[during]] the film.', 'Пожалуйста, не разговаривайте во время фильма.', 'Bitte während des Films nicht reden.'),
      ex('He wakes up three times [[during]] the night.', 'За ночь он просыпается три раза.', 'Er wacht in der Nacht dreimal auf.')
    ], [['during the day', 'днём', 'tagsüber'], ['during the holidays', 'во время каникул', 'während der Ferien'], ['during the war', 'во время войны', 'während des Krieges']]),
    W('en:w11:except', 'preposition', 'except', 'B1', 'кроме, за исключением', 'außer', [
      ex('Everybody laughed [[except]] the bride’s father.', 'Смеялись все, кроме отца невесты.', 'Alle lachten außer dem Vater der Braut.'),
      ex('The museum is open every day [[except]] Monday.', 'Музей открыт ежедневно, кроме понедельника.', 'Das Museum ist täglich außer montags geöffnet.')
    ], [['everyone except me', 'все, кроме меня', 'alle außer mir'], ['except for', 'за исключением', 'bis auf'], ['every day except Sunday', 'каждый день, кроме воскресенья', 'täglich außer sonntags']]),
    W('en:w11:throughout', 'preposition', 'throughout', 'B1', 'на протяжении всего; по всему', 'während des ganzen; überall in', [
      ex('He slept [[throughout]] the concert.', 'Он проспал весь концерт.', 'Er schlief während des ganzen Konzerts.'),
      ex('The company has offices [[throughout]] Europe.', 'У компании офисы по всей Европе.', 'Die Firma hat Büros in ganz Europa.')
    ], [['throughout the year', 'круглый год', 'das ganze Jahr über'], ['throughout the country', 'по всей стране', 'im ganzen Land'], ['throughout history', 'на протяжении всей истории', 'im Laufe der Geschichte']]),
    W('en:w11:towards', 'preposition', 'towards', 'B1', 'к, по направлению к', 'auf … zu, in Richtung', [
      ex('A man with a wet dog came [[towards]] me.', 'Ко мне направлялся мужчина с мокрой собакой.', 'Ein Mann mit einem nassen Hund kam auf mich zu.'),
      ex('[[Towards]] the end of the evening nobody was dancing any more.', 'К концу вечера уже никто не танцевал.', 'Gegen Ende des Abends tanzte niemand mehr.')
    ], [['walk towards the door', 'идти к двери', 'zur Tür gehen'], ['towards evening', 'к вечеру', 'gegen Abend'], ['a step towards peace', 'шаг к миру', 'ein Schritt in Richtung Frieden']]),
    W('en:w11:within', 'preposition', 'within', 'B1', 'в течение, в пределах', 'innerhalb', [
      ex('You’ll get an answer [[within]] three working days.', 'Вы получите ответ в течение трёх рабочих дней.', 'Sie bekommen innerhalb von drei Werktagen eine Antwort.'),
      ex('Everything we need is [[within]] walking distance.', 'Всё, что нам нужно, в пешей доступности.', 'Alles, was wir brauchen, ist zu Fuß erreichbar.')
    ], [['within a week', 'в течение недели', 'innerhalb einer Woche'], ['within reach', 'в пределах досягаемости', 'in Reichweite'], ['within minutes', 'за считаные минуты', 'innerhalb von Minuten']]),
    W('en:w11:almost', 'adv', 'almost', 'B1', 'почти', 'fast, beinahe', [
      ex('I [[almost]] called you “Mum” in the meeting.', 'На совещании я чуть не назвал тебя мамой.', 'Ich hätte dich in der Besprechung fast „Mama“ genannt.'),
      ex('It’s [[almost]] midnight, and he’s hoovering.', 'Почти полночь, а он пылесосит.', 'Es ist fast Mitternacht, und er saugt Staub.')
    ], [['almost always', 'почти всегда', 'fast immer'], ['almost finished', 'почти закончено', 'fast fertig'], ['almost everyone', 'почти все', 'fast alle']]),
    W('en:w11:aloud', 'adv', 'aloud', 'B1', 'вслух', 'laut (vorlesen)', [
      ex('Read the sentence [[aloud]], please.', 'Прочитайте предложение вслух, пожалуйста.', 'Lesen Sie den Satz bitte laut vor.'),
      ex('Did I just say that [[aloud]]?', 'Я что, сказал это вслух?', 'Habe ich das gerade laut gesagt?')
    ], [['read aloud', 'читать вслух', 'laut vorlesen'], ['think aloud', 'думать вслух', 'laut denken'], ['laugh aloud', 'рассмеяться вслух', 'laut auflachen']]),
    W('en:w11:even', 'adv', 'even', 'B1', 'даже', 'sogar; noch', [
      ex('[[Even]] the dog refused to eat it.', 'Даже собака отказалась это есть.', 'Sogar der Hund wollte es nicht fressen.'),
      ex('Today is [[even]] colder than yesterday.', 'Сегодня ещё холоднее, чем вчера.', 'Heute ist es noch kälter als gestern.')
    ], [['even better', 'ещё лучше', 'noch besser'], ['not even', 'даже не', 'nicht einmal'], ['even though', 'хотя, несмотря на то что', 'obwohl']]),
    W('en:w11:extremely', 'adv', 'extremely', 'B1', 'чрезвычайно, крайне', 'äußerst, extrem', [
      ex('He was [[extremely]] polite, so I got suspicious.', 'Он был чрезвычайно вежлив, и я заподозрил неладное.', 'Er war äußerst höflich, also wurde ich misstrauisch.'),
      ex('It’s [[extremely]] important that you don’t open this door.', 'Крайне важно, чтобы вы не открывали эту дверь.', 'Es ist äußerst wichtig, dass Sie diese Tür nicht öffnen.')
    ], [['extremely difficult', 'крайне трудно', 'äußerst schwierig'], ['extremely rare', 'чрезвычайно редкий', 'extrem selten'], ['extremely well', 'чрезвычайно хорошо', 'äußerst gut']]),
    W('en:w11:forever', 'adv', 'forever', 'B1', 'навсегда; вечно', 'für immer; ewig', [
      ex('Nothing lasts [[forever]], except this meeting.', 'Ничто не вечно, кроме этого совещания.', 'Nichts dauert ewig, außer dieser Besprechung.'),
      ex('He said goodbye [[forever]] and came back for his umbrella.', 'Он попрощался навсегда и вернулся за зонтом.', 'Er verabschiedete sich für immer und kam wegen seines Schirms zurück.')
    ], [['last forever', 'длиться вечно', 'ewig dauern'], ['take forever', 'занимать целую вечность', 'ewig dauern (nervig lange)'], ['forever young', 'вечно молодой', 'für immer jung']]),
    W('en:w11:fortunately', 'adv', 'fortunately', 'B1', 'к счастью', 'zum Glück, glücklicherweise', [
      ex('[[Fortunately]], the bear was asleep.', 'К счастью, медведь спал.', 'Zum Glück schlief der Bär.'),
      ex('He fell off the roof but [[fortunately]] landed in the compost.', 'Он упал с крыши, но, к счастью, приземлился в компост.', 'Er fiel vom Dach, landete aber glücklicherweise im Kompost.')
    ], [['fortunately for us', 'к счастью для нас', 'zu unserem Glück'], ['fortunately not', 'к счастью, нет', 'zum Glück nicht'], ['fortunately, no one was hurt', 'к счастью, никто не пострадал', 'glücklicherweise wurde niemand verletzt']]),
    W('en:w11:however', 'adv', 'however', 'B1', 'однако', 'jedoch, allerdings', [
      ex('The hotel was cheap. [[However]], so were the beds.', 'Отель был дешёвым. Однако и кровати тоже.', 'Das Hotel war billig. Die Betten allerdings auch.'),
      ex('She doesn’t like opera; [[however]], she loves the interval.', 'Она не любит оперу, однако обожает антракт.', 'Sie mag keine Opern, liebt jedoch die Pause.')
    ], [['however hard I try', 'как бы я ни старался', 'wie sehr ich mich auch bemühe'], ['however, it is possible', 'однако это возможно', 'es ist jedoch möglich'], ['however long it takes', 'сколько бы времени это ни заняло', 'egal, wie lange es dauert']]),
    W('en:w11:nearly', 'adv', 'nearly', 'B1', 'почти, чуть не', 'fast, beinahe', [
      ex('We [[nearly]] missed the plane because of a sandwich.', 'Мы чуть не опоздали на самолёт из-за бутерброда.', 'Wir hätten wegen eines Sandwiches fast das Flugzeug verpasst.'),
      ex('[[Nearly]] all the tickets have been sold.', 'Проданы почти все билеты.', 'Fast alle Karten sind verkauft.')
    ], [['nearly ready', 'почти готов', 'fast fertig'], ['nearly every day', 'почти каждый день', 'fast jeden Tag'], ['not nearly enough', 'совсем недостаточно', 'längst nicht genug']]),
    W('en:w11:nowadays', 'adv', 'nowadays', 'B1', 'в наши дни', 'heutzutage', [
      ex('[[Nowadays]] even the fridge has a password.', 'В наши дни пароль есть даже у холодильника.', 'Heutzutage hat sogar der Kühlschrank ein Passwort.'),
      ex('Hardly anybody writes letters [[nowadays]].', 'В наши дни почти никто не пишет писем.', 'Heutzutage schreibt kaum noch jemand Briefe.')
    ], [['children nowadays', 'нынешние дети', 'die Kinder heutzutage'], ['nowadays it’s easy', 'в наши дни это просто', 'heutzutage ist das einfach'], ['more common nowadays', 'сейчас встречается чаще', 'heutzutage häufiger']]),
    W('en:w11:perhaps', 'adv', 'perhaps', 'B1', 'возможно, может быть', 'vielleicht', [
      ex('[[Perhaps]] it’s better if you don’t sing.', 'Пожалуй, лучше тебе не петь.', 'Vielleicht ist es besser, wenn du nicht singst.'),
      ex('There were [[perhaps]] twenty people there, and one chair.', 'Там было человек двадцать и один стул.', 'Es waren vielleicht zwanzig Leute da und ein Stuhl.')
    ], [['perhaps not', 'пожалуй, нет', 'vielleicht nicht'], ['perhaps later', 'может быть, позже', 'vielleicht später'], ['perhaps you’re right', 'возможно, ты прав', 'vielleicht hast du recht']]),
    W('en:w11:twice', 'adv', 'twice', 'B1', 'дважды; вдвое', 'zweimal; doppelt', [
      ex('Think [[twice]] before you lend him your car.', 'Подумай дважды, прежде чем давать ему машину.', 'Überleg es dir gut, bevor du ihm dein Auto leihst.'),
      ex('The new one costs [[twice]] as much and does half as much.', 'Новый стоит вдвое дороже, а умеет вдвое меньше.', 'Das neue kostet doppelt so viel und kann halb so viel.')
    ], [['twice a week', 'два раза в неделю', 'zweimal pro Woche'], ['twice as big', 'вдвое больше', 'doppelt so groß'], ['once or twice', 'раз или два', 'ein- oder zweimal']]),
    W('en:w11:while', 'conjunction', 'while', 'B1', 'пока, в то время как', 'während', [
      ex('He burnt the rice [[while]] he was reading the recipe.', 'Он сжёг рис, пока читал рецепт.', 'Er ließ den Reis anbrennen, während er das Rezept las.'),
      ex('My sister likes the mountains, [[while]] I prefer lying down.', 'Сестра любит горы, а я предпочитаю лежать.', 'Meine Schwester mag die Berge, während ich lieber liege.')
    ], [['for a while', 'некоторое время', 'eine Weile'], ['while you’re here', 'раз уж ты здесь', 'wenn du schon mal hier bist'], ['while driving', 'за рулём, во время езды', 'beim Fahren']])
  ] });
})();
