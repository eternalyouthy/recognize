/* English high-frequency words for B2–C1 that had no card yet: adjectives, adverbs, linking words. Every card has two examples and three collocations.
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
  function W(id, pos, t, level, ru, de, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, de, examples, colloc); }
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'b2_core_describe', name: 'Describing People & Things', level: 'b2', desc: 'What somebody or something is like: genuine, harsh, awkward, sophisticated, tricky.', scenario: { ru: 'я описываю нового коллегу и свою новую работу. Ты просишь описать подробнее.', de: 'Ich beschreibe einen neuen Kollegen und meine neue Arbeit. Du möchtest es genauer wissen.' } });
  GT.register({ tab: 'words', topic: 'b2_core_describe', items: [
    W('en:w9:awkward', 'adj', 'awkward', 'B2', 'неловкий, неудобный', 'peinlich, unbeholfen, ungünstig', [
      ex('There was an [[awkward]] silence after his question.', 'После его вопроса повисло неловкое молчание.', 'Nach seiner Frage herrschte peinliches Schweigen.'),
      ex('Friday is a bit [[awkward]] for me.', 'Пятница мне не очень удобна.', 'Freitag passt mir nicht so gut.')
    ], [['feel awkward', 'чувствовать себя неловко', 'sich unbehaglich fühlen'], ['an awkward question', 'неудобный вопрос', 'eine unangenehme Frage'], ['an awkward position', 'неловкое положение', 'eine peinliche Lage']]),
    W('en:w9:bold', 'adj', 'bold', 'B2', 'смелый; жирный (шрифт)', 'mutig, kühn; fett (Schrift)', [
      ex('Leaving a safe job was a [[bold]] move.', 'Уйти с надёжной работы было смелым шагом.', 'Einen sicheren Job aufzugeben war ein mutiger Schritt.'),
      ex('Headings should be in [[bold]] type.', 'Заголовки должны быть выделены жирным шрифтом.', 'Überschriften sollten fett gedruckt sein.')
    ], [['a bold decision', 'смелое решение', 'eine mutige Entscheidung'], ['bold colours', 'яркие цвета', 'kräftige Farben'], ['be so bold as to', 'осмелиться', 'so frei sein, etwas zu tun']]),
    W('en:w9:brief', 'adj', 'brief', 'B2', 'краткий, недолгий', 'kurz, knapp', [
      ex('We had a [[brief]] chat in the corridor.', 'Мы немного поболтали в коридоре.', 'Wir haben uns kurz im Flur unterhalten.'),
      ex('Please keep your answers [[brief]].', 'Пожалуйста, отвечайте кратко.', 'Bitte fassen Sie sich bei den Antworten kurz.')
    ], [['a brief visit', 'короткий визит', 'ein kurzer Besuch'], ['in brief', 'вкратце', 'kurz gesagt'], ['a brief summary', 'краткое изложение', 'eine kurze Zusammenfassung']]),
    W('en:w9:brilliant', 'adj', 'brilliant', 'B2', 'блестящий, замечательный', 'genial, großartig', [
      ex('What a [[brilliant]] idea!', 'Какая замечательная идея!', 'Was für eine geniale Idee!'),
      ex('She was a [[brilliant]] scientist but a terrible teacher.', 'Она была блестящим учёным, но ужасным преподавателем.', 'Sie war eine brillante Wissenschaftlerin, aber eine furchtbare Lehrerin.')
    ], [['a brilliant performance', 'блестящее выступление', 'eine glänzende Leistung'], ['brilliant at maths', 'блестяще разбирающийся в математике', 'hervorragend in Mathe'], ['brilliant sunshine', 'ослепительное солнце', 'strahlender Sonnenschein']]),
    W('en:w9:casual', 'adj', 'casual', 'B2', 'непринуждённый, повседневный', 'lässig, zwanglos', [
      ex('You can wear [[casual]] clothes to the office on Fridays.', 'По пятницам в офис можно приходить в повседневной одежде.', 'Freitags kann man im Büro Freizeitkleidung tragen.'),
      ex('He tried to sound [[casual]], but his voice shook.', 'Он старался говорить непринуждённо, но голос дрожал.', 'Er wollte lässig klingen, aber seine Stimme zitterte.')
    ], [['casual clothes', 'повседневная одежда', 'die Freizeitkleidung'], ['a casual remark', 'случайное замечание', 'eine beiläufige Bemerkung'], ['casual work', 'временная работа', 'die Gelegenheitsarbeit']]),
    W('en:w9:cautious', 'adj', 'cautious', 'B2', 'осторожный', 'vorsichtig', [
      ex('He’s a very [[cautious]] driver.', 'Он очень осторожный водитель.', 'Er ist ein sehr vorsichtiger Fahrer.'),
      ex('Scientists are [[cautious]] about the results.', 'Учёные осторожно оценивают результаты.', 'Wissenschaftler bewerten die Ergebnisse vorsichtig.')
    ], [['cautious optimism', 'сдержанный оптимизм', 'vorsichtiger Optimismus'], ['a cautious approach', 'осторожный подход', 'ein vorsichtiges Vorgehen'], ['be cautious about', 'осторожничать с', 'vorsichtig sein mit']]),
    W('en:w9:challenging', 'adj', 'challenging', 'B2', 'трудный, но интересный', 'anspruchsvoll, herausfordernd', [
      ex('The job is [[challenging]] but fun.', 'Работа непростая, но интересная.', 'Die Arbeit ist anspruchsvoll, macht aber Spaß.'),
      ex('It’s been a [[challenging]] year for all of us.', 'Это был непростой год для всех нас.', 'Es war für uns alle ein schwieriges Jahr.')
    ], [['a challenging task', 'непростая задача', 'eine anspruchsvolle Aufgabe'], ['intellectually challenging', 'интеллектуально сложный', 'geistig anspruchsvoll'], ['challenging conditions', 'трудные условия', 'schwierige Bedingungen']]),
    W('en:w9:complex', 'adj', 'complex', 'B2', 'сложный', 'komplex, vielschichtig', [
      ex('The human brain is incredibly [[complex]].', 'Человеческий мозг невероятно сложен.', 'Das menschliche Gehirn ist unglaublich komplex.'),
      ex('It’s a [[complex]] issue with no easy answer.', 'Это сложный вопрос, на который нет простого ответа.', 'Das ist eine komplexe Frage ohne einfache Antwort.')
    ], [['a complex problem', 'сложная проблема', 'ein komplexes Problem'], ['highly complex', 'очень сложный', 'hochkomplex'], ['a complex character', 'многогранный персонаж', 'ein vielschichtiger Charakter']]),
    W('en:w9:confident', 'adj', 'confident', 'B2', 'уверенный (в себе)', 'selbstbewusst, zuversichtlich', [
      ex('She looked calm and [[confident]] on stage.', 'На сцене она выглядела спокойной и уверенной.', 'Auf der Bühne wirkte sie ruhig und selbstbewusst.'),
      ex('I’m [[confident]] that we’ll find a solution.', 'Я уверен, что мы найдём решение.', 'Ich bin zuversichtlich, dass wir eine Lösung finden.')
    ], [['feel confident', 'чувствовать себя уверенно', 'sich sicher fühlen'], ['quietly confident', 'спокойно уверенный', 'im Stillen zuversichtlich'], ['confident of success', 'уверенный в успехе', 'siegessicher']]),
    W('en:w9:cruel', 'adj', 'cruel', 'B2', 'жестокий', 'grausam', [
      ex('It would be [[cruel]] to lie to her.', 'Было бы жестоко ей солгать.', 'Es wäre grausam, sie anzulügen.'),
      ex('Children can be so [[cruel]] to each other.', 'Дети бывают так жестоки друг к другу.', 'Kinder können so grausam zueinander sein.')
    ], [['a cruel joke', 'жестокая шутка', 'ein grausamer Scherz'], ['cruel to animals', 'жестокий к животным', 'grausam zu Tieren'], ['cruel fate', 'жестокая судьба', 'ein grausames Schicksal']]),
    W('en:w9:curious', 'adj', 'curious', 'B2', 'любопытный; странный', 'neugierig; merkwürdig', [
      ex('I’m [[curious]] to see what happens next.', 'Мне любопытно, что будет дальше.', 'Ich bin neugierig, was als Nächstes passiert.'),
      ex('The box was a [[curious]] shape.', 'Коробка была странной формы.', 'Die Schachtel hatte eine merkwürdige Form.')
    ], [['curious about', 'интересующийся', 'neugierig auf'], ['a curious coincidence', 'странное совпадение', 'ein merkwürdiger Zufall'], ['just curious', 'просто интересно', 'nur aus Neugier']]),
    W('en:w9:decent', 'adj', 'decent', 'B2', 'приличный, порядочный', 'anständig, ordentlich', [
      ex('Is there a [[decent]] café near here?', 'Тут поблизости есть приличное кафе?', 'Gibt es hier in der Nähe ein ordentliches Café?'),
      ex('He’s a [[decent]] man who always helps his neighbours.', 'Он порядочный человек, всегда помогает соседям.', 'Er ist ein anständiger Mann, der seinen Nachbarn immer hilft.')
    ], [['a decent salary', 'приличная зарплата', 'ein ordentliches Gehalt'], ['a decent night’s sleep', 'нормальный ночной сон', 'eine Nacht mit ausreichend Schlaf'], ['do the decent thing', 'поступить порядочно', 'anständig handeln']]),
    W('en:w9:determined', 'adj', 'determined', 'B2', 'решительный, твёрдо намеренный', 'entschlossen', [
      ex('She’s [[determined]] to finish the race.', 'Она твёрдо намерена добежать до финиша.', 'Sie ist fest entschlossen, das Rennen zu beenden.'),
      ex('He’s a very [[determined]] little boy.', 'Он очень целеустремлённый мальчуган.', 'Er ist ein sehr entschlossener kleiner Junge.')
    ], [['determined to succeed', 'полный решимости добиться успеха', 'entschlossen, Erfolg zu haben'], ['a determined effort', 'решительная попытка', 'eine entschlossene Anstrengung'], ['a determined look', 'решительный взгляд', 'ein entschlossener Blick']]),
    W('en:w9:dull', 'adj', 'dull', 'B2', 'скучный; тусклый; тупой (о боли)', 'langweilig; trüb; dumpf', [
      ex('The lecture was so [[dull]] that I fell asleep.', 'Лекция была такой скучной, что я уснул.', 'Die Vorlesung war so langweilig, dass ich eingeschlafen bin.'),
      ex('It was a [[dull]], grey November day.', 'Был пасмурный серый ноябрьский день.', 'Es war ein trüber, grauer Novembertag.')
    ], [['a dull ache', 'тупая боль', 'ein dumpfer Schmerz'], ['dull weather', 'пасмурная погода', 'trübes Wetter'], ['never a dull moment', 'скучать не приходится', 'langweilig wird es nie']]),
    W('en:w9:eager', 'adj', 'eager', 'B2', 'жаждущий, горящий желанием', 'eifrig, begierig', [
      ex('The students were [[eager]] to learn.', 'Студенты горели желанием учиться.', 'Die Studenten waren lernbegierig.'),
      ex('He’s always a bit too [[eager]] to please.', 'Он всегда слишком старается угодить.', 'Er will es immer etwas zu sehr allen recht machen.')
    ], [['eager to help', 'всегда готовый помочь', 'hilfsbereit'], ['an eager student', 'усердный студент', 'ein eifriger Schüler'], ['eager for news', 'жаждущий новостей', 'begierig auf Neuigkeiten']]),
    W('en:w9:exceptional', 'adj', 'exceptional', 'B2', 'исключительный', 'außergewöhnlich', [
      ex('The food was good, and the service was [[exceptional]].', 'Еда была хорошей, а обслуживание — исключительным.', 'Das Essen war gut und der Service außergewöhnlich.'),
      ex('We only allow this in [[exceptional]] cases.', 'Мы разрешаем это только в исключительных случаях.', 'Das erlauben wir nur in Ausnahmefällen.')
    ], [['exceptional talent', 'исключительный талант', 'ein außergewöhnliches Talent'], ['exceptional circumstances', 'исключительные обстоятельства', 'außergewöhnliche Umstände'], ['of exceptional quality', 'исключительного качества', 'von herausragender Qualität']]),
    W('en:w9:familiar', 'adj', 'familiar', 'B2', 'знакомый', 'vertraut, bekannt', [
      ex('Your face looks [[familiar]]. Have we met?', 'Ваше лицо кажется знакомым. Мы встречались?', 'Ihr Gesicht kommt mir bekannt vor. Kennen wir uns?'),
      ex('Are you [[familiar]] with this program?', 'Вы знакомы с этой программой?', 'Kennen Sie sich mit diesem Programm aus?')
    ], [['sound familiar', 'звучать знакомо', 'bekannt klingen'], ['familiar with', 'знакомый с', 'vertraut mit'], ['familiar surroundings', 'привычная обстановка', 'die vertraute Umgebung']]),
    W('en:w9:faithful', 'adj', 'faithful', 'B2', 'верный, преданный', 'treu', [
      ex('The dog was his [[faithful]] companion for years.', 'Собака много лет была его верным спутником.', 'Der Hund war jahrelang sein treuer Begleiter.'),
      ex('The film is [[faithful]] to the book.', 'Фильм верен книге.', 'Der Film hält sich eng an das Buch.')
    ], [['a faithful friend', 'верный друг', 'ein treuer Freund'], ['stay faithful to', 'оставаться верным', 'treu bleiben'], ['a faithful copy', 'точная копия', 'eine originalgetreue Kopie']]),
    W('en:w9:frank', 'adj', 'frank', 'B2', 'откровенный', 'offen, ehrlich', [
      ex('To be [[frank]], I don’t like the idea.', 'Откровенно говоря, мне не нравится эта идея.', 'Offen gesagt gefällt mir die Idee nicht.'),
      ex('We had a [[frank]] discussion about money.', 'Мы откровенно поговорили о деньгах.', 'Wir haben offen über Geld gesprochen.')
    ], [['to be frank', 'откровенно говоря', 'offen gesagt'], ['a frank discussion', 'откровенный разговор', 'ein offenes Gespräch'], ['be frank with someone', 'быть откровенным с кем-либо', 'offen zu jemandem sein']]),
    W('en:w9:furious', 'adj', 'furious', 'B2', 'разъярённый', 'wütend', [
      ex('She was [[furious]] with him for forgetting her birthday.', 'Она была в ярости, что он забыл о её дне рождения.', 'Sie war wütend auf ihn, weil er ihren Geburtstag vergessen hatte.'),
      ex('He left after a [[furious]] argument with his boss.', 'Он ушёл после яростной ссоры с начальником.', 'Nach einem heftigen Streit mit seinem Chef ging er.')
    ], [['absolutely furious', 'вне себя от ярости', 'stinkwütend'], ['a furious argument', 'яростный спор', 'ein heftiger Streit'], ['at a furious pace', 'в бешеном темпе', 'in rasendem Tempo']]),
    W('en:w9:gentle', 'adj', 'gentle', 'B2', 'мягкий, нежный', 'sanft, behutsam', [
      ex('Be [[gentle]] with the kitten.', 'Осторожнее с котёнком.', 'Sei vorsichtig mit dem Kätzchen.'),
      ex('There was a [[gentle]] breeze from the sea.', 'С моря дул лёгкий ветерок.', 'Vom Meer wehte eine sanfte Brise.')
    ], [['a gentle voice', 'мягкий голос', 'eine sanfte Stimme'], ['gentle exercise', 'лёгкая физкультура', 'leichte Bewegung'], ['over a gentle heat', 'на слабом огне', 'bei schwacher Hitze']]),
    W('en:w9:genuine', 'adj', 'genuine', 'B2', 'подлинный, искренний', 'echt, aufrichtig', [
      ex('Is this a [[genuine]] Picasso?', 'Это подлинный Пикассо?', 'Ist das ein echter Picasso?'),
      ex('She seems [[genuine]], I trust her.', 'Она кажется искренней, я ей доверяю.', 'Sie wirkt aufrichtig, ich vertraue ihr.')
    ], [['genuine leather', 'натуральная кожа', 'echtes Leder'], ['genuine interest', 'искренний интерес', 'echtes Interesse'], ['a genuine mistake', 'непреднамеренная ошибка', 'ein echtes Versehen']]),
    W('en:w9:greedy', 'adj', 'greedy', 'B2', 'жадный', 'gierig', [
      ex('Don’t be [[greedy]], leave some cake for the others.', 'Не жадничай, оставь торт другим.', 'Sei nicht so gierig, lass den anderen etwas Kuchen übrig.'),
      ex('[[Greedy]] landlords keep putting up the rent.', 'Жадные арендодатели всё поднимают плату.', 'Gierige Vermieter erhöhen ständig die Miete.')
    ], [['greedy for power', 'жаждущий власти', 'machtgierig'], ['a greedy child', 'жадный ребёнок', 'ein gieriges Kind'], ['get greedy', 'становиться жадным', 'gierig werden']]),
    W('en:w9:humble', 'adj', 'humble', 'B2', 'скромный', 'bescheiden', [
      ex('In spite of his success he has stayed [[humble]].', 'Несмотря на успех, он остался скромным.', 'Trotz seines Erfolgs ist er bescheiden geblieben.'),
      ex('She came from a [[humble]] background.', 'Она была из простой семьи.', 'Sie stammte aus einfachen Verhältnissen.')
    ], [['in my humble opinion', 'по моему скромному мнению', 'meiner bescheidenen Meinung nach'], ['a humble home', 'скромный дом', 'ein bescheidenes Heim'], ['humble beginnings', 'скромное начало', 'bescheidene Anfänge']]),
    W('en:w9:influential', 'adj', 'influential', 'B2', 'влиятельный', 'einflussreich', [
      ex('He’s one of the most [[influential]] writers of our time.', 'Он один из самых влиятельных писателей нашего времени.', 'Er ist einer der einflussreichsten Schriftsteller unserer Zeit.'),
      ex('She has some very [[influential]] friends.', 'У неё очень влиятельные друзья.', 'Sie hat sehr einflussreiche Freunde.')
    ], [['highly influential', 'весьма влиятельный', 'sehr einflussreich'], ['an influential newspaper', 'влиятельная газета', 'eine einflussreiche Zeitung'], ['an influential figure', 'влиятельная фигура', 'eine einflussreiche Persönlichkeit']]),
    W('en:w9:intense', 'adj', 'intense', 'B2', 'сильный, напряжённый', 'intensiv, heftig', [
      ex('The heat was so [[intense]] that we stayed indoors.', 'Жара была такой сильной, что мы не выходили из дома.', 'Die Hitze war so stark, dass wir drinnen blieben.'),
      ex('She can be a bit [[intense]] when she talks about politics.', 'Она бывает слишком пылкой, когда говорит о политике.', 'Sie kann etwas anstrengend sein, wenn sie über Politik redet.')
    ], [['intense pain', 'сильная боль', 'heftige Schmerzen'], ['intense pressure', 'сильное давление', 'enormer Druck'], ['an intense look', 'пристальный взгляд', 'ein intensiver Blick']]),
    W('en:w9:keen', 'adj', 'keen', 'B2', 'увлечённый; желающий', 'begeistert; scharf (auf)', [
      ex('He’s a [[keen]] gardener.', 'Он увлечённый садовод.', 'Er ist ein begeisterter Gärtner.'),
      ex('I’m not very [[keen]] on seafood.', 'Я не большой любитель морепродуктов.', 'Ich mag Meeresfrüchte nicht besonders.')
    ], [['keen on', 'увлекающийся', 'begeistert von'], ['keen to help', 'стремящийся помочь', 'gern bereit zu helfen'], ['a keen interest', 'живой интерес', 'ein lebhaftes Interesse']]),
    W('en:w9:lively', 'adj', 'lively', 'B2', 'оживлённый, живой', 'lebhaft, lebendig', [
      ex('The town is very [[lively]] in summer.', 'Летом в городе очень оживлённо.', 'Im Sommer ist in der Stadt viel los.'),
      ex('We had a [[lively]] discussion about the film.', 'Мы оживлённо обсуждали фильм.', 'Wir haben lebhaft über den Film diskutiert.')
    ], [['a lively debate', 'оживлённые дебаты', 'eine lebhafte Debatte'], ['a lively child', 'живой ребёнок', 'ein lebhaftes Kind'], ['lively music', 'бодрая музыка', 'schwungvolle Musik']]),
    W('en:w9:mature', 'adj', 'mature', 'B2', 'зрелый', 'reif', [
      ex('She’s very [[mature]] for her age.', 'Для своих лет она очень зрелая.', 'Für ihr Alter ist sie sehr reif.'),
      ex('I prefer [[mature]] cheese.', 'Я предпочитаю выдержанный сыр.', 'Ich mag lieber reifen Käse.')
    ], [['mature for your age', 'зрелый не по годам', 'reif für sein Alter'], ['a mature student', 'студент старшего возраста', 'ein älterer Student'], ['mature trees', 'взрослые деревья', 'ausgewachsene Bäume']]),
    W('en:w9:mild', 'adj', 'mild', 'B2', 'мягкий, слабый', 'mild, leicht', [
      ex('We’ve had a very [[mild]] winter.', 'Зима была очень мягкой.', 'Wir hatten einen sehr milden Winter.'),
      ex('He had a [[mild]] form of the illness.', 'У него была лёгкая форма болезни.', 'Er hatte eine leichte Form der Krankheit.')
    ], [['a mild climate', 'мягкий климат', 'ein mildes Klima'], ['a mild headache', 'лёгкая головная боль', 'leichte Kopfschmerzen'], ['to put it mildly', 'мягко говоря', 'gelinde gesagt']]),
    W('en:w9:miserable', 'adj', 'miserable', 'B2', 'несчастный, унылый', 'elend, trostlos', [
      ex('I felt [[miserable]] for weeks after we split up.', 'После расставания я чувствовал себя несчастным несколько недель.', 'Nach der Trennung fühlte ich mich wochenlang elend.'),
      ex('What [[miserable]] weather!', 'Какая мерзкая погода!', 'Was für ein scheußliches Wetter!')
    ], [['look miserable', 'выглядеть несчастным', 'elend aussehen'], ['miserable weather', 'мерзкая погода', 'scheußliches Wetter'], ['make someone’s life miserable', 'отравлять кому-либо жизнь', 'jemandem das Leben zur Hölle machen']]),
    W('en:w9:nasty', 'adj', 'nasty', 'B2', 'неприятный, злой', 'gemein, übel', [
      ex('That was a [[nasty]] thing to say.', 'Это было зло сказано.', 'Das war gemein von dir.'),
      ex('She’s got a [[nasty]] cough.', 'У неё нехороший кашель.', 'Sie hat einen üblen Husten.')
    ], [['a nasty surprise', 'неприятный сюрприз', 'eine böse Überraschung'], ['a nasty smell', 'противный запах', 'ein übler Geruch'], ['turn nasty', 'стать агрессивным', 'ungemütlich werden']]),
    W('en:w9:odd', 'adj', 'odd', 'B2', 'странный; нечётный', 'seltsam; ungerade', [
      ex('It’s [[odd]] that she hasn’t called.', 'Странно, что она не позвонила.', 'Es ist seltsam, dass sie nicht angerufen hat.'),
      ex('The houses with [[odd]] numbers are on the left.', 'Дома с нечётными номерами слева.', 'Die Häuser mit ungeraden Nummern sind links.')
    ], [['an odd feeling', 'странное чувство', 'ein seltsames Gefühl'], ['odd socks', 'разные носки', 'verschiedene Socken'], ['the odd one out', 'лишний, не такой как все', 'was nicht in die Reihe passt']]),
    W('en:w9:outgoing', 'adj', 'outgoing', 'B2', 'общительный; исходящий; уходящий (с поста)', 'kontaktfreudig; ausgehend; scheidend', [
      ex('Her brother is much more [[outgoing]] than she is.', 'Её брат намного общительнее неё.', 'Ihr Bruder ist viel kontaktfreudiger als sie.'),
      ex('All [[outgoing]] calls are recorded.', 'Все исходящие звонки записываются.', 'Alle ausgehenden Anrufe werden aufgezeichnet.')
    ], [['an outgoing personality', 'общительный характер', 'ein offenes Wesen'], ['the outgoing president', 'уходящий президент', 'der scheidende Präsident'], ['outgoing mail', 'исходящая почта', 'die ausgehende Post']]),
    W('en:w9:outrageous', 'adj', 'outrageous', 'C1', 'возмутительный', 'unverschämt, empörend', [
      ex('Ten pounds for a coffee? That’s [[outrageous]]!', 'Десять фунтов за кофе? Это возмутительно!', 'Zehn Pfund für einen Kaffee? Das ist unverschämt!'),
      ex('He told the most [[outrageous]] lies.', 'Он врал самым наглым образом.', 'Er erzählte die unverschämtesten Lügen.')
    ], [['outrageous prices', 'возмутительные цены', 'unverschämte Preise'], ['outrageous behaviour', 'возмутительное поведение', 'empörendes Benehmen'], ['an outrageous claim', 'скандальное утверждение', 'eine ungeheuerliche Behauptung']]),
    W('en:w9:persuasive', 'adj', 'persuasive', 'B2', 'убедительный', 'überzeugend', [
      ex('She can be very [[persuasive]] when she wants something.', 'Она умеет убеждать, когда ей что-то нужно.', 'Sie kann sehr überzeugend sein, wenn sie etwas will.'),
      ex('He made a [[persuasive]] case for moving.', 'Он убедительно обосновал, почему стоит переехать.', 'Er hatte überzeugende Argumente für den Umzug.')
    ], [['a persuasive argument', 'убедительный довод', 'ein überzeugendes Argument'], ['a persuasive speaker', 'убедительный оратор', 'ein überzeugender Redner'], ['highly persuasive', 'очень убедительный', 'äußerst überzeugend']]),
    W('en:w9:pessimistic', 'adj', 'pessimistic', 'B2', 'пессимистичный', 'pessimistisch', [
      ex('Don’t be so [[pessimistic]]!', 'Не будь таким пессимистом!', 'Sei doch nicht so pessimistisch!'),
      ex('Experts are [[pessimistic]] about the economy.', 'Эксперты пессимистично оценивают экономику.', 'Experten sind pessimistisch, was die Wirtschaft betrifft.')
    ], [['a pessimistic view', 'пессимистичный взгляд', 'eine pessimistische Sicht'], ['feel pessimistic about', 'пессимистично смотреть на', 'pessimistisch sein in Bezug auf'], ['overly pessimistic', 'чересчур пессимистичный', 'zu pessimistisch']]),
    W('en:w9:precious', 'adj', 'precious', 'B2', 'драгоценный, дорогой', 'kostbar, wertvoll', [
      ex('Time with your family is [[precious]].', 'Время с семьёй бесценно.', 'Zeit mit der Familie ist kostbar.'),
      ex('The ring isn’t worth much, but it’s [[precious]] to me.', 'Кольцо недорогое, но мне оно очень дорого.', 'Der Ring ist nicht viel wert, aber für mich ist er kostbar.')
    ], [['precious metals', 'драгоценные металлы', 'die Edelmetalle'], ['a precious stone', 'драгоценный камень', 'ein Edelstein'], ['precious little', 'очень мало', 'herzlich wenig']]),
    W('en:w9:repetitive', 'adj', 'repetitive', 'B2', 'однообразный, повторяющийся', 'eintönig, sich wiederholend', [
      ex('The work is [[repetitive]] but well paid.', 'Работа однообразная, но хорошо оплачивается.', 'Die Arbeit ist eintönig, aber gut bezahlt.'),
      ex('His songs get a bit [[repetitive]] after a while.', 'Через какое-то время его песни становятся однообразными.', 'Mit der Zeit klingen seine Lieder ziemlich gleich.')
    ], [['a repetitive task', 'однообразная задача', 'eine monotone Aufgabe'], ['repetitive movements', 'повторяющиеся движения', 'sich wiederholende Bewegungen'], ['become repetitive', 'становиться однообразным', 'eintönig werden']]),
    W('en:w9:ridiculous', 'adj', 'ridiculous', 'B2', 'нелепый, смешной', 'lächerlich', [
      ex('You look [[ridiculous]] in that hat.', 'Ты нелепо выглядишь в этой шляпе.', 'Mit diesem Hut siehst du lächerlich aus.'),
      ex('It’s [[ridiculous]] that we have to wait two hours.', 'Это просто смешно, что мы должны ждать два часа.', 'Es ist lächerlich, dass wir zwei Stunden warten müssen.')
    ], [['a ridiculous price', 'нелепая цена', 'ein lächerlicher Preis'], ['don’t be ridiculous!', 'не говори ерунды!', 'mach dich nicht lächerlich!'], ['absolutely ridiculous', 'совершенно нелепый', 'völlig lächerlich']]),
    W('en:w9:rough', 'adj', 'rough', 'B2', 'неровный, грубый; приблизительный', 'rau; grob, ungefähr', [
      ex('I have only a [[rough]] idea of the cost.', 'Я лишь приблизительно представляю стоимость.', 'Ich habe nur eine ungefähre Vorstellung von den Kosten.'),
      ex('The sea was too [[rough]] for swimming.', 'Море было слишком бурным, чтобы купаться.', 'Das Meer war zum Schwimmen zu rau.')
    ], [['a rough estimate', 'грубая оценка', 'eine grobe Schätzung'], ['rough skin', 'грубая кожа', 'raue Haut'], ['go through a rough patch', 'переживать трудный период', 'eine schwierige Zeit durchmachen']]),
    W('en:w9:sceptical', 'adj', 'sceptical', 'B2', 'скептический', 'skeptisch', [
      ex('I’m a bit [[sceptical]] about this diet.', 'Я немного скептически отношусь к этой диете.', 'Ich bin bei dieser Diät etwas skeptisch.'),
      ex('He gave me a [[sceptical]] look.', 'Он скептически посмотрел на меня.', 'Er sah mich skeptisch an.')
    ], [['highly sceptical', 'крайне скептический', 'äußerst skeptisch'], ['remain sceptical', 'по-прежнему сомневаться', 'skeptisch bleiben'], ['a sceptical public', 'скептически настроенная публика', 'eine skeptische Öffentlichkeit']]),
    W('en:w9:shallow', 'adj', 'shallow', 'B2', 'мелкий; поверхностный', 'flach, seicht; oberflächlich', [
      ex('The children played in the [[shallow]] water.', 'Дети играли на мелководье.', 'Die Kinder spielten im flachen Wasser.'),
      ex('I found the main character rather [[shallow]].', 'Главный герой показался мне довольно поверхностным.', 'Ich fand die Hauptfigur ziemlich oberflächlich.')
    ], [['shallow water', 'мелководье', 'flaches Wasser'], ['a shallow person', 'поверхностный человек', 'ein oberflächlicher Mensch'], ['shallow breathing', 'поверхностное дыхание', 'flache Atmung']]),
    W('en:w9:sophisticated', 'adj', 'sophisticated', 'B2', 'изысканный; сложный, передовой', 'anspruchsvoll, kultiviert; hoch entwickelt', [
      ex('The museum has a [[sophisticated]] alarm system.', 'В музее установлена сложная сигнализация.', 'Das Museum hat eine hoch entwickelte Alarmanlage.'),
      ex('She felt very [[sophisticated]] in her long black dress.', 'В длинном чёрном платье она чувствовала себя очень утончённой.', 'In ihrem langen schwarzen Kleid kam sie sich sehr elegant vor.')
    ], [['sophisticated technology', 'передовая технология', 'hoch entwickelte Technik'], ['a sophisticated taste', 'изысканный вкус', 'ein anspruchsvoller Geschmack'], ['highly sophisticated', 'чрезвычайно сложный', 'hochkomplex']]),
    W('en:w9:spectacular', 'adj', 'spectacular', 'B2', 'захватывающий, впечатляющий', 'spektakulär', [
      ex('The view from the top was [[spectacular]].', 'Вид с вершины был потрясающим.', 'Die Aussicht vom Gipfel war spektakulär.'),
      ex('The show was a [[spectacular]] failure.', 'Шоу с треском провалилось.', 'Die Show war ein spektakulärer Misserfolg.')
    ], [['a spectacular view', 'потрясающий вид', 'eine spektakuläre Aussicht'], ['spectacular success', 'потрясающий успех', 'ein spektakulärer Erfolg'], ['spectacular scenery', 'захватывающие пейзажи', 'eine atemberaubende Landschaft']]),
    W('en:w9:steady', 'adj', 'steady', 'B2', 'устойчивый, постоянный', 'stetig, ruhig, fest', [
      ex('She’s making [[steady]] progress.', 'Она делает стабильные успехи.', 'Sie macht stetige Fortschritte.'),
      ex('Hold the ladder [[steady]], please.', 'Держи лестницу крепче, пожалуйста.', 'Halt bitte die Leiter fest.')
    ], [['a steady job', 'постоянная работа', 'eine feste Arbeit'], ['a steady hand', 'твёрдая рука', 'eine ruhige Hand'], ['slow but steady', 'медленно, но верно', 'langsam, aber stetig']]),
    W('en:w9:steep', 'adj', 'steep', 'B2', 'крутой', 'steil', [
      ex('The path is too [[steep]] for a pushchair.', 'Тропа слишком крутая для коляски.', 'Der Weg ist für einen Kinderwagen zu steil.'),
      ex('There’s been a [[steep]] rise in food prices.', 'Цены на продукты резко выросли.', 'Die Lebensmittelpreise sind steil angestiegen.')
    ], [['a steep hill', 'крутой холм', 'ein steiler Hügel'], ['a steep learning curve', 'когда вначале учиться очень трудно', 'eine steile Lernkurve'], ['a steep price', 'очень высокая цена', 'ein gepfefferter Preis']]),
    W('en:w9:straightforward', 'adj', 'straightforward', 'B2', 'простой, ясный; прямой', 'einfach, unkompliziert; direkt', [
      ex('The instructions are quite [[straightforward]].', 'Инструкция довольно простая.', 'Die Anleitung ist ganz einfach.'),
      ex('I like him because he’s so [[straightforward]].', 'Он мне нравится, потому что он такой прямой.', 'Ich mag ihn, weil er so geradeheraus ist.')
    ], [['a straightforward answer', 'прямой ответ', 'eine klare Antwort'], ['fairly straightforward', 'довольно простой', 'ziemlich unkompliziert'], ['a straightforward task', 'простая задача', 'eine einfache Aufgabe']]),
    W('en:w9:tense', 'adj', 'tense', 'B2', 'напряжённый', 'angespannt', [
      ex('The atmosphere in the room was [[tense]].', 'Атмосфера в комнате была напряжённой.', 'Die Stimmung im Raum war angespannt.'),
      ex('My shoulders are always [[tense]] after work.', 'После работы у меня всегда напряжены плечи.', 'Nach der Arbeit sind meine Schultern immer verspannt.')
    ], [['a tense situation', 'напряжённая ситуация', 'eine angespannte Lage'], ['feel tense', 'чувствовать напряжение', 'angespannt sein'], ['a tense silence', 'напряжённая тишина', 'angespanntes Schweigen']]),
    W('en:w9:tricky', 'adj', 'tricky', 'B2', 'сложный, каверзный', 'knifflig, schwierig', [
      ex('That’s a [[tricky]] question.', 'Это каверзный вопрос.', 'Das ist eine knifflige Frage.'),
      ex('It’s [[tricky]] to park here with a big car.', 'С большой машиной здесь непросто припарковаться.', 'Mit einem großen Auto ist das Parken hier schwierig.')
    ], [['a tricky situation', 'сложная ситуация', 'eine heikle Situation'], ['a tricky question', 'каверзный вопрос', 'eine knifflige Frage'], ['the tricky part', 'самое сложное', 'das Knifflige daran']]),
    W('en:w9:vicious', 'adj', 'vicious', 'C1', 'злобный, жестокий', 'bösartig, brutal', [
      ex('The dog isn’t [[vicious]], just nervous.', 'Собака не злая, просто нервная.', 'Der Hund ist nicht bösartig, nur nervös.'),
      ex('He was the victim of a [[vicious]] attack.', 'Он стал жертвой жестокого нападения.', 'Er wurde Opfer eines brutalen Überfalls.')
    ], [['a vicious circle', 'порочный круг', 'ein Teufelskreis'], ['a vicious rumour', 'злостный слух', 'ein bösartiges Gerücht'], ['a vicious attack', 'жестокое нападение', 'ein brutaler Angriff']]),
    W('en:w9:weird', 'adj', 'weird', 'B2', 'странный (разг.)', 'komisch, seltsam', [
      ex('I had a [[weird]] dream last night.', 'Мне приснился странный сон.', 'Ich hatte letzte Nacht einen komischen Traum.'),
      ex('He’s a bit [[weird]], but nice.', 'Он немного странный, но приятный.', 'Er ist ein bisschen komisch, aber nett.')
    ], [['feel weird', 'чувствовать себя странно', 'sich komisch fühlen'], ['a weird noise', 'странный звук', 'ein seltsames Geräusch'], ['weird and wonderful', 'странный и удивительный', 'skurril']]),
    W('en:w9:willing', 'adj', 'willing', 'B2', 'готовый, согласный', 'bereit, gewillt', [
      ex('Are you [[willing]] to work at weekends?', 'Вы готовы работать по выходным?', 'Sind Sie bereit, am Wochenende zu arbeiten?'),
      ex('We need a few [[willing]] helpers.', 'Нам нужно несколько добровольных помощников.', 'Wir brauchen ein paar freiwillige Helfer.')
    ], [['willing to learn', 'готовый учиться', 'lernwillig'], ['perfectly willing', 'вполне готовый', 'durchaus bereit'], ['a willing helper', 'добровольный помощник', 'ein bereitwilliger Helfer']])
  ] });

  topic({ id: 'b2_core_judge', name: 'Precise Adjectives', level: 'b2', desc: 'For exact statements: crucial, consistent, evident, severe, sufficient.', scenario: { ru: 'я оцениваю два варианта, например две квартиры. Ты просишь меня говорить точнее и обосновывать.', de: 'Ich vergleiche zwei Möglichkeiten, zum Beispiel zwei Wohnungen. Du bittest mich, genauer zu sein und es zu begründen.' } });
  GT.register({ tab: 'words', topic: 'b2_core_judge', items: [
    W('en:w9:accessible', 'adj', 'accessible', 'B2', 'доступный', 'zugänglich, barrierefrei', [
      ex('The beach is easily [[accessible]] by bus.', 'До пляжа легко добраться на автобусе.', 'Der Strand ist gut mit dem Bus zu erreichen.'),
      ex('Is the building [[accessible]] to wheelchair users?', 'Здание доступно для людей на колясках?', 'Ist das Gebäude rollstuhlgerecht?')
    ], [['easily accessible', 'легкодоступный', 'leicht zugänglich'], ['accessible to everyone', 'доступный всем', 'für alle zugänglich'], ['make accessible', 'сделать доступным', 'zugänglich machen']]),
    W('en:w9:actual', 'adj', 'actual', 'B2', 'фактический, реальный', 'tatsächlich, eigentlich', [
      ex('The [[actual]] cost was twice the estimate.', 'Реальная стоимость оказалась вдвое выше сметы.', 'Die tatsächlichen Kosten waren doppelt so hoch wie geschätzt.'),
      ex('What were his [[actual]] words?', 'Что именно он сказал?', 'Was hat er genau gesagt?')
    ], [['in actual fact', 'на самом деле', 'in Wirklichkeit'], ['the actual reason', 'настоящая причина', 'der eigentliche Grund'], ['actual size', 'натуральная величина', 'die Originalgröße']]),
    W('en:w9:apparent', 'adj', 'apparent', 'B2', 'очевидный; кажущийся', 'offensichtlich; scheinbar', [
      ex('It soon became [[apparent]] that he was lying.', 'Вскоре стало ясно, что он лжёт.', 'Bald wurde offensichtlich, dass er log.'),
      ex('She left for no [[apparent]] reason.', 'Она ушла без видимой причины.', 'Sie ging ohne ersichtlichen Grund.')
    ], [['for no apparent reason', 'без видимой причины', 'ohne ersichtlichen Grund'], ['become apparent', 'становиться очевидным', 'deutlich werden'], ['an apparent contradiction', 'кажущееся противоречие', 'ein scheinbarer Widerspruch']]),
    W('en:w9:beneficial', 'adj', 'beneficial', 'B2', 'полезный, благотворный', 'vorteilhaft, wohltuend', [
      ex('Regular exercise is [[beneficial]] to your health.', 'Регулярные упражнения полезны для здоровья.', 'Regelmäßiger Sport ist gut für die Gesundheit.'),
      ex('The deal was [[beneficial]] for both sides.', 'Сделка была выгодна обеим сторонам.', 'Das Geschäft war für beide Seiten vorteilhaft.')
    ], [['mutually beneficial', 'взаимовыгодный', 'für beide Seiten vorteilhaft'], ['beneficial effects', 'благотворное действие', 'eine positive Wirkung'], ['prove beneficial', 'оказаться полезным', 'sich als nützlich erweisen']]),
    W('en:w9:certain', 'adj', 'certain', 'B2', 'уверенный, несомненный; некоторый', 'sicher; gewiss', [
      ex('I’m not [[certain]] when she’s arriving.', 'Я не уверен, когда она приедет.', 'Ich bin nicht sicher, wann sie ankommt.'),
      ex('[[Certain]] foods give me a headache.', 'От некоторых продуктов у меня болит голова.', 'Von bestimmten Lebensmitteln bekomme ich Kopfschmerzen.')
    ], [['make certain', 'убедиться', 'sich vergewissern'], ['to a certain degree', 'в известной мере', 'bis zu einem gewissen Grad'], ['almost certain', 'почти наверняка', 'so gut wie sicher']]),
    W('en:w9:common', 'adj', 'common', 'B2', 'распространённый; общий', 'häufig, verbreitet; gemeinsam', [
      ex('Smith is a very [[common]] name in England.', 'Смит — очень распространённая фамилия в Англии.', 'Smith ist in England ein sehr häufiger Name.'),
      ex('We have a lot in [[common]].', 'У нас много общего.', 'Wir haben viel gemeinsam.')
    ], [['common sense', 'здравый смысл', 'der gesunde Menschenverstand'], ['a common mistake', 'распространённая ошибка', 'ein häufiger Fehler'], ['have in common', 'иметь общее', 'gemeinsam haben']]),
    W('en:w9:compulsory', 'adj', 'compulsory', 'B2', 'обязательный', 'verpflichtend, obligatorisch', [
      ex('Maths is [[compulsory]] until the age of sixteen.', 'Математика обязательна до шестнадцати лет.', 'Mathe ist bis zum Alter von sechzehn Jahren Pflicht.'),
      ex('Is it [[compulsory]] to wear a helmet here?', 'Здесь обязательно носить шлем?', 'Besteht hier Helmpflicht?')
    ], [['compulsory education', 'обязательное образование', 'die Schulpflicht'], ['a compulsory subject', 'обязательный предмет', 'ein Pflichtfach'], ['compulsory insurance', 'обязательное страхование', 'die Pflichtversicherung']]),
    W('en:w9:consistent', 'adj', 'consistent', 'B2', 'последовательный, стабильный', 'beständig, konsequent', [
      ex('Her work is of a [[consistent]] standard.', 'Её работа всегда на одном уровне.', 'Ihre Arbeit hat ein gleichbleibendes Niveau.'),
      ex('Parents need to be [[consistent]] with rules.', 'Родители должны быть последовательны в правилах.', 'Eltern müssen bei Regeln konsequent sein.')
    ], [['consistent with', 'согласующийся с', 'vereinbar mit'], ['consistent results', 'стабильные результаты', 'gleichbleibende Ergebnisse'], ['a consistent approach', 'последовательный подход', 'ein einheitliches Vorgehen']]),
    W('en:w9:constant', 'adj', 'constant', 'B2', 'постоянный', 'ständig, konstant', [
      ex('I can’t work with this [[constant]] noise.', 'Я не могу работать при этом постоянном шуме.', 'Bei diesem ständigen Lärm kann ich nicht arbeiten.'),
      ex('Keep the oven at a [[constant]] temperature.', 'Поддерживайте в духовке постоянную температуру.', 'Halten Sie die Temperatur im Ofen konstant.')
    ], [['constant pain', 'постоянная боль', 'ständige Schmerzen'], ['a constant reminder', 'постоянное напоминание', 'eine ständige Erinnerung'], ['in constant use', 'в постоянном использовании', 'ständig in Gebrauch']]),
    W('en:w9:conventional', 'adj', 'conventional', 'B2', 'традиционный, общепринятый', 'konventionell, herkömmlich', [
      ex('He grew up in a very [[conventional]] family.', 'Он вырос в очень традиционной семье.', 'Er wuchs in einer sehr konventionellen Familie auf.'),
      ex('The cream works better than [[conventional]] medicine.', 'Крем помогает лучше обычных лекарств.', 'Die Creme wirkt besser als herkömmliche Medikamente.')
    ], [['conventional methods', 'традиционные методы', 'herkömmliche Methoden'], ['a conventional oven', 'обычная духовка', 'ein normaler Backofen'], ['conventional weapons', 'обычные вооружения', 'konventionelle Waffen']]),
    W('en:w9:current', 'adj', 'current', 'B2', 'нынешний, текущий', 'aktuell, derzeitig', [
      ex('What’s your [[current]] address?', 'Какой у вас сейчас адрес?', 'Wie lautet Ihre aktuelle Adresse?'),
      ex('She’s happy in her [[current]] job.', 'Она довольна нынешней работой.', 'Sie ist mit ihrer derzeitigen Stelle zufrieden.')
    ], [['current affairs', 'текущие события', 'das aktuelle Geschehen'], ['the current situation', 'текущая ситуация', 'die aktuelle Lage'], ['at the current rate', 'такими темпами', 'beim derzeitigen Tempo']]),
    W('en:w9:entire', 'adj', 'entire', 'B2', 'весь, целый', 'ganz, gesamt', [
      ex('I spent the [[entire]] weekend in bed.', 'Я все выходные провалялся в постели.', 'Ich habe das ganze Wochenende im Bett verbracht.'),
      ex('He ate an [[entire]] pizza on his own.', 'Он один съел целую пиццу.', 'Er hat ganz allein eine komplette Pizza gegessen.')
    ], [['the entire population', 'всё население', 'die gesamte Bevölkerung'], ['your entire life', 'вся твоя жизнь', 'dein ganzes Leben'], ['the entire process', 'весь процесс', 'der gesamte Vorgang']]),
    W('en:w9:evident', 'adj', 'evident', 'B2', 'очевидный', 'offensichtlich', [
      ex('His disappointment was [[evident]].', 'Его разочарование было очевидным.', 'Seine Enttäuschung war offensichtlich.'),
      ex('It was [[evident]] from her face that she’d been crying.', 'По её лицу было видно, что она плакала.', 'Man sah ihr an, dass sie geweint hatte.')
    ], [['clearly evident', 'совершенно очевидный', 'deutlich erkennbar'], ['it became evident that', 'стало очевидно, что', 'es wurde deutlich, dass'], ['self-evident', 'самоочевидный', 'selbstverständlich']]),
    W('en:w9:exact', 'adj', 'exact', 'B2', 'точный', 'genau', [
      ex('I don’t remember the [[exact]] date.', 'Точной даты я не помню.', 'An das genaue Datum erinnere ich mich nicht.'),
      ex('She’s forty-two, or to be [[exact]], forty-two and a half.', 'Ей сорок два, а точнее, сорок два с половиной.', 'Sie ist zweiundvierzig, oder um genau zu sein, zweiundvierzigeinhalb.')
    ], [['to be exact', 'если быть точным', 'um genau zu sein'], ['the exact opposite', 'полная противоположность', 'das genaue Gegenteil'], ['the exact same', 'точно такой же', 'genau derselbe']]),
    W('en:w9:excessive', 'adj', 'excessive', 'B2', 'чрезмерный', 'übermäßig', [
      ex('[[Excessive]] drinking damages the liver.', 'Чрезмерное употребление алкоголя вредит печени.', 'Übermäßiger Alkoholkonsum schädigt die Leber.'),
      ex('£90 for a haircut seems [[excessive]] to me.', '90 фунтов за стрижку — по-моему, это чересчур.', '90 Pfund für einen Haarschnitt finde ich übertrieben.')
    ], [['excessive speed', 'превышение скорости', 'überhöhte Geschwindigkeit'], ['excessive force', 'чрезмерная сила', 'übermäßige Gewalt'], ['excessive use', 'чрезмерное использование', 'übermäßiger Gebrauch']]),
    W('en:w9:explicit', 'adj', 'explicit', 'C1', 'чёткий, недвусмысленный; откровенный', 'ausdrücklich, deutlich; freizügig', [
      ex('She gave [[explicit]] instructions not to be disturbed.', 'Она дала чёткие указания её не беспокоить.', 'Sie hat ausdrücklich angeordnet, nicht gestört zu werden.'),
      ex('Can you be more [[explicit]] about what you want?', 'Можешь точнее сказать, чего ты хочешь?', 'Kannst du deutlicher sagen, was du willst?')
    ], [['explicit permission', 'прямое разрешение', 'die ausdrückliche Erlaubnis'], ['make explicit', 'ясно выразить', 'deutlich machen'], ['explicit language', 'нецензурная лексика', 'eine derbe Sprache']]),
    W('en:w9:extensive', 'adj', 'extensive', 'B2', 'обширный', 'umfangreich, ausgedehnt', [
      ex('The fire caused [[extensive]] damage.', 'Пожар нанёс обширный ущерб.', 'Der Brand verursachte umfangreiche Schäden.'),
      ex('The hotel has [[extensive]] gardens.', 'При отеле есть обширные сады.', 'Das Hotel hat weitläufige Gärten.')
    ], [['extensive research', 'обширные исследования', 'umfangreiche Forschung'], ['extensive experience', 'большой опыт', 'umfangreiche Erfahrung'], ['extensive repairs', 'капитальный ремонт', 'umfangreiche Reparaturen']]),
    W('en:w9:former', 'adj', 'former', 'B2', 'бывший, прежний', 'ehemalig, früher', [
      ex('The [[former]] president gave a speech.', 'С речью выступил бывший президент.', 'Der ehemalige Präsident hielt eine Rede.'),
      ex('Tea or coffee? I prefer the [[former]].', 'Чай или кофе? Я предпочитаю первое.', 'Tee oder Kaffee? Ich bevorzuge Ersteres.')
    ], [['a former colleague', 'бывший коллега', 'ein ehemaliger Kollege'], ['in former times', 'в прежние времена', 'in früheren Zeiten'], ['the former and the latter', 'первый и последний (из двух)', 'Ersterer und Letzterer']]),
    W('en:w9:frequent', 'adj', 'frequent', 'B2', 'частый', 'häufig', [
      ex('There are [[frequent]] trains to the airport.', 'До аэропорта часто ходят поезда.', 'Es fahren häufig Züge zum Flughafen.'),
      ex('He was a [[frequent]] visitor to our house.', 'Он был частым гостем в нашем доме.', 'Er war ein häufiger Gast in unserem Haus.')
    ], [['frequent headaches', 'частые головные боли', 'häufige Kopfschmerzen'], ['become more frequent', 'становиться чаще', 'häufiger werden'], ['a frequent flyer', 'часто летающий пассажир', 'ein Vielflieger']]),
    W('en:w9:immediate', 'adj', 'immediate', 'B2', 'немедленный; ближайший', 'sofortig, unmittelbar', [
      ex('We need an [[immediate]] answer.', 'Нам нужен немедленный ответ.', 'Wir brauchen eine sofortige Antwort.'),
      ex('There’s no [[immediate]] danger.', 'Непосредственной опасности нет.', 'Es besteht keine unmittelbare Gefahr.')
    ], [['with immediate effect', 'с немедленным вступлением в силу', 'mit sofortiger Wirkung'], ['your immediate family', 'ближайшие родственники', 'die engste Familie'], ['in the immediate future', 'в ближайшем будущем', 'in der nächsten Zukunft']]),
    W('en:w9:initial', 'adj', 'initial', 'B2', 'первоначальный', 'anfänglich, erste(r)', [
      ex('My [[initial]] reaction was to say no.', 'Моей первой реакцией было отказаться.', 'Meine erste Reaktion war, Nein zu sagen.'),
      ex('After some [[initial]] problems, the app now works well.', 'После некоторых проблем вначале приложение теперь работает хорошо.', 'Nach anfänglichen Problemen läuft die App jetzt gut.')
    ], [['the initial stage', 'начальный этап', 'das Anfangsstadium'], ['an initial investment', 'первоначальные вложения', 'eine Anfangsinvestition'], ['initial results', 'первые результаты', 'erste Ergebnisse']]),
    W('en:w9:likely', 'adj', 'likely', 'B2', 'вероятный', 'wahrscheinlich', [
      ex('It’s [[likely]] to rain this afternoon.', 'Днём, скорее всего, пойдёт дождь.', 'Heute Nachmittag regnet es wahrscheinlich.'),
      ex('What’s the most [[likely]] explanation?', 'Каково наиболее вероятное объяснение?', 'Was ist die wahrscheinlichste Erklärung?')
    ], [['most likely', 'скорее всего', 'höchstwahrscheinlich'], ['highly likely', 'весьма вероятно', 'sehr wahrscheinlich'], ['not likely!', 'ещё чего!', 'wohl kaum!']]),
    W('en:w9:long-term', 'adj', 'long-term', 'B2', 'долгосрочный', 'langfristig', [
      ex('We need a [[long-term]] solution.', 'Нам нужно долгосрочное решение.', 'Wir brauchen eine langfristige Lösung.'),
      ex('The [[long-term]] effects of the drug aren’t known.', 'Долгосрочные последствия приёма препарата неизвестны.', 'Die langfristigen Auswirkungen des Medikaments sind nicht bekannt.')
    ], [['long-term effects', 'долгосрочные последствия', 'die Langzeitfolgen'], ['long-term planning', 'долгосрочное планирование', 'die langfristige Planung'], ['in the long term', 'в долгосрочной перспективе', 'auf lange Sicht']]),
    W('en:w9:major', 'adj', 'major', 'B2', 'крупный, серьёзный', 'groß, bedeutend', [
      ex('There’s been a [[major]] accident on the motorway.', 'На автостраде произошла крупная авария.', 'Auf der Autobahn gab es einen schweren Unfall.'),
      ex('Money played a [[major]] part in her decision.', 'Деньги сыграли большую роль в её решении.', 'Geld spielte bei ihrer Entscheidung eine große Rolle.')
    ], [['a major role', 'важная роль', 'eine wichtige Rolle'], ['a major problem', 'серьёзная проблема', 'ein großes Problem'], ['major cities', 'крупные города', 'die Großstädte']]),
    W('en:w9:minor', 'adj', 'minor', 'B2', 'незначительный, мелкий', 'klein, geringfügig', [
      ex('He escaped with [[minor]] injuries.', 'Он отделался лёгкими травмами.', 'Er kam mit leichten Verletzungen davon.'),
      ex('We’ve made a few [[minor]] changes to the text.', 'Мы внесли в текст несколько мелких изменений.', 'Wir haben ein paar kleine Änderungen am Text vorgenommen.')
    ], [['a minor injury', 'лёгкая травма', 'eine leichte Verletzung'], ['a minor detail', 'мелкая деталь', 'eine Kleinigkeit'], ['of minor importance', 'второстепенный', 'von untergeordneter Bedeutung']]),
    W('en:w9:moderate', 'adj', 'moderate', 'B2', 'умеренный', 'mäßig, gemäßigt', [
      ex('Cook over a [[moderate]] heat for ten minutes.', 'Готовьте на среднем огне десять минут.', 'Zehn Minuten bei mittlerer Hitze kochen.'),
      ex('He has fairly [[moderate]] political views.', 'У него довольно умеренные политические взгляды.', 'Er hat ziemlich gemäßigte politische Ansichten.')
    ], [['moderate exercise', 'умеренная нагрузка', 'mäßige Bewegung'], ['of moderate size', 'среднего размера', 'von mittlerer Größe'], ['moderate success', 'умеренный успех', 'ein mäßiger Erfolg']]),
    W('en:w9:occasional', 'adj', 'occasional', 'B2', 'случающийся время от времени', 'gelegentlich', [
      ex('I have the [[occasional]] glass of wine.', 'Я иногда выпиваю бокал вина.', 'Ich trinke gelegentlich ein Glas Wein.'),
      ex('Tomorrow will be sunny with [[occasional]] showers.', 'Завтра солнечно, временами дождь.', 'Morgen wird es sonnig mit gelegentlichen Schauern.')
    ], [['occasional showers', 'временами дожди', 'gelegentliche Schauer'], ['an occasional visit', 'редкий визит', 'ein gelegentlicher Besuch'], ['the occasional mistake', 'отдельные ошибки', 'hin und wieder ein Fehler']]),
    W('en:w9:overall', 'adj', 'overall', 'B2', 'общий', 'gesamt, insgesamt', [
      ex('My [[overall]] impression was positive.', 'В целом впечатление у меня было хорошее.', 'Mein Gesamteindruck war positiv.'),
      ex('The [[overall]] cost was higher than planned.', 'Общая стоимость оказалась выше запланированной.', 'Die Gesamtkosten waren höher als geplant.')
    ], [['an overall impression', 'общее впечатление', 'ein Gesamteindruck'], ['the overall winner', 'победитель в общем зачёте', 'der Gesamtsieger'], ['overall responsibility', 'общая ответственность', 'die Gesamtverantwortung']]),
    W('en:w9:particular', 'adj', 'particular', 'B2', 'особый, определённый; привередливый', 'besondere(r), bestimmt; wählerisch', [
      ex('Is there any [[particular]] reason why you’re late?', 'Есть какая-то особая причина, почему ты опоздал?', 'Gibt es einen bestimmten Grund für deine Verspätung?'),
      ex('She’s very [[particular]] about her coffee.', 'Она очень придирчива к кофе.', 'Bei Kaffee ist sie sehr eigen.')
    ], [['in particular', 'в особенности', 'insbesondere'], ['nothing in particular', 'ничего особенного', 'nichts Besonderes'], ['of particular interest', 'представляющий особый интерес', 'von besonderem Interesse']]),
    W('en:w9:potential-a', 'adj', 'potential', 'B2', 'потенциальный, возможный', 'möglich, potenziell', [
      ex('We showed the flat to three [[potential]] buyers.', 'Мы показали квартиру трём возможным покупателям.', 'Wir haben die Wohnung drei möglichen Käufern gezeigt.'),
      ex('The [[potential]] risks are small.', 'Возможные риски невелики.', 'Die möglichen Risiken sind gering.')
    ], [['a potential customer', 'потенциальный клиент', 'ein potenzieller Kunde'], ['a potential threat', 'потенциальная угроза', 'eine mögliche Bedrohung'], ['potential benefits', 'возможные преимущества', 'mögliche Vorteile']]),
    W('en:w9:previous', 'adj', 'previous', 'B2', 'предыдущий', 'vorherig, früher', [
      ex('Do you have any [[previous]] experience?', 'У вас есть опыт работы?', 'Haben Sie bereits Erfahrung?'),
      ex('She has two children from a [[previous]] marriage.', 'У неё двое детей от предыдущего брака.', 'Sie hat zwei Kinder aus einer früheren Ehe.')
    ], [['the previous day', 'накануне', 'am Tag zuvor'], ['a previous owner', 'прежний владелец', 'ein Vorbesitzer'], ['previous knowledge', 'предварительные знания', 'die Vorkenntnisse']]),
    W('en:w9:proper', 'adj', 'proper', 'B2', 'надлежащий, настоящий', 'richtig, ordentlich', [
      ex('You need a [[proper]] breakfast before the exam.', 'Перед экзаменом нужно нормально позавтракать.', 'Vor der Prüfung brauchst du ein richtiges Frühstück.'),
      ex('Put the tools back in their [[proper]] place.', 'Положи инструменты на место.', 'Leg das Werkzeug an seinen richtigen Platz zurück.')
    ], [['a proper job', 'нормальная работа', 'eine richtige Arbeit'], ['proper equipment', 'надлежащее снаряжение', 'die richtige Ausrüstung'], ['prim and proper', 'чопорный', 'etepetete']]),
    W('en:w9:rapid', 'adj', 'rapid', 'B2', 'быстрый, стремительный', 'schnell, rasant', [
      ex('The city has seen [[rapid]] growth.', 'Город стремительно вырос.', 'Die Stadt ist rasant gewachsen.'),
      ex('He took three [[rapid]] steps back.', 'Он сделал три быстрых шага назад.', 'Er machte schnell drei Schritte zurück.')
    ], [['rapid growth', 'быстрый рост', 'rasantes Wachstum'], ['a rapid response', 'быстрая реакция', 'eine schnelle Reaktion'], ['rapid change', 'быстрые перемены', 'ein schneller Wandel']]),
    W('en:w9:rare', 'adj', 'rare', 'B2', 'редкий; с кровью (о мясе)', 'selten; blutig (Fleisch)', [
      ex('This is a very [[rare]] bird.', 'Это очень редкая птица.', 'Das ist ein sehr seltener Vogel.'),
      ex('How would you like your steak? [[Rare]], please.', 'Как вам приготовить стейк? С кровью, пожалуйста.', 'Wie möchten Sie Ihr Steak? Blutig, bitte.')
    ], [['a rare opportunity', 'редкая возможность', 'eine seltene Gelegenheit'], ['a rare disease', 'редкая болезнь', 'eine seltene Krankheit'], ['on rare occasions', 'в редких случаях', 'in seltenen Fällen']]),
    W('en:w9:relevant', 'adj', 'relevant', 'B2', 'относящийся к делу, важный', 'relevant, sachdienlich', [
      ex('Bring all the [[relevant]] documents.', 'Принесите все нужные документы.', 'Bringen Sie alle relevanten Unterlagen mit.'),
      ex('His age isn’t [[relevant]] here.', 'Его возраст здесь ни при чём.', 'Sein Alter spielt hier keine Rolle.')
    ], [['relevant to', 'относящийся к', 'relevant für'], ['relevant experience', 'релевантный опыт', 'einschlägige Erfahrung'], ['relevant information', 'относящаяся к делу информация', 'relevante Informationen']]),
    W('en:w9:severe', 'adj', 'severe', 'B2', 'сильный, тяжёлый, суровый', 'schwer, heftig, streng', [
      ex('He was in [[severe]] pain.', 'У него были сильные боли.', 'Er hatte starke Schmerzen.'),
      ex('The drought has caused [[severe]] problems for farmers.', 'Засуха создала фермерам серьёзные проблемы.', 'Die Dürre hat den Bauern schwere Probleme bereitet.')
    ], [['severe weather', 'непогода', 'das Unwetter'], ['a severe illness', 'тяжёлая болезнь', 'eine schwere Krankheit'], ['severe punishment', 'суровое наказание', 'eine strenge Strafe']]),
    W('en:w9:superior', 'adj', 'superior', 'B2', 'превосходящий; высокомерный', 'überlegen; überheblich', [
      ex('The new model is [[superior]] to the old one.', 'Новая модель лучше старой.', 'Das neue Modell ist dem alten überlegen.'),
      ex('I can’t stand his [[superior]] smile.', 'Терпеть не могу его высокомерную улыбку.', 'Ich kann sein überhebliches Lächeln nicht ausstehen.')
    ], [['superior quality', 'превосходное качество', 'hervorragende Qualität'], ['superior to', 'превосходящий', 'überlegen'], ['feel superior', 'чувствовать своё превосходство', 'sich überlegen fühlen']]),
    W('en:w9:unique', 'adj', 'unique', 'B2', 'уникальный', 'einzigartig', [
      ex('Every snowflake is [[unique]].', 'Каждая снежинка уникальна.', 'Jede Schneeflocke ist einzigartig.'),
      ex('This custom is [[unique]] to the island.', 'Этот обычай есть только на острове.', 'Diesen Brauch gibt es nur auf der Insel.')
    ], [['a unique opportunity', 'уникальная возможность', 'eine einmalige Gelegenheit'], ['unique to', 'свойственный только', 'nur zu finden in'], ['totally unique', 'совершенно уникальный', 'absolut einzigartig']]),
    W('en:w9:vast', 'adj', 'vast', 'B2', 'огромный', 'riesig, gewaltig', [
      ex('The country is [[vast]] and mostly empty.', 'Страна огромная и почти пустая.', 'Das Land ist riesig und größtenteils leer.'),
      ex('A [[vast]] crowd had gathered in the square.', 'На площади собралась огромная толпа.', 'Eine riesige Menschenmenge hatte sich auf dem Platz versammelt.')
    ], [['the vast majority', 'подавляющее большинство', 'die überwältigende Mehrheit'], ['a vast amount of', 'огромное количество', 'eine riesige Menge an'], ['vast experience', 'огромный опыт', 'ein enormer Erfahrungsschatz']]),
    W('en:w9:vital', 'adj', 'vital', 'B2', 'жизненно важный', 'lebenswichtig, entscheidend', [
      ex('It’s [[vital]] to keep the wound clean.', 'Крайне важно держать рану в чистоте.', 'Es ist äußerst wichtig, die Wunde sauber zu halten.'),
      ex('Bees play a [[vital]] role in nature.', 'Пчёлы играют в природе жизненно важную роль.', 'Bienen spielen in der Natur eine lebenswichtige Rolle.')
    ], [['of vital importance', 'жизненно важный', 'von entscheidender Bedeutung'], ['vital organs', 'жизненно важные органы', 'lebenswichtige Organe'], ['a vital clue', 'важнейшая улика', 'ein entscheidender Hinweis']])
  ] });

  topic({ id: 'b2_core_adverbs', name: 'How Much & How Sure', level: 'b2', desc: 'Adverbs of degree, manner and certainty: barely, somewhat, seemingly, ultimately, undoubtedly.', scenario: { ru: 'мы строим догадки о том, что случилось с соседом. Я говорю, насколько я в чём уверен.', de: 'Wir vermuten, was mit einem Nachbarn passiert ist. Ich sage, wie sicher ich mir jeweils bin.' } });
  GT.register({ tab: 'words', topic: 'b2_core_adverbs', items: [
    W('en:w9:absolutely', 'adv', 'absolutely', 'B2', 'совершенно, абсолютно', 'absolut, völlig', [
      ex('You’re [[absolutely]] right.', 'Ты совершенно прав.', 'Du hast völlig recht.'),
      ex('Do you agree? [[Absolutely]]!', 'Ты согласен? Безусловно!', 'Stimmst du zu? Auf jeden Fall!')
    ], [['absolutely certain', 'абсолютно уверенный', 'absolut sicher'], ['absolutely nothing', 'совершенно ничего', 'absolut nichts'], ['absolutely not!', 'ни в коем случае!', 'auf keinen Fall!']]),
    W('en:w9:approximately', 'adv', 'approximately', 'B2', 'приблизительно', 'ungefähr, etwa', [
      ex('The flight takes [[approximately]] three hours.', 'Полёт длится примерно три часа.', 'Der Flug dauert ungefähr drei Stunden.'),
      ex('[[Approximately]] half the students passed.', 'Сдала примерно половина студентов.', 'Etwa die Hälfte der Studenten hat bestanden.')
    ], [['approximately equal', 'примерно равный', 'ungefähr gleich'], ['at approximately 9 p.m.', 'примерно в девять вечера', 'gegen 21 Uhr'], ['approximately twice as many', 'примерно вдвое больше', 'etwa doppelt so viele']]),
    W('en:w9:barely', 'adv', 'barely', 'B2', 'едва, еле', 'kaum', [
      ex('I could [[barely]] hear what she was saying.', 'Я еле слышал, что она говорит.', 'Ich konnte kaum hören, was sie sagte.'),
      ex('He’s [[barely]] eighteen.', 'Ему едва исполнилось восемнадцать.', 'Er ist gerade mal achtzehn.')
    ], [['barely visible', 'едва заметный', 'kaum sichtbar'], ['barely enough', 'едва хватает', 'kaum genug'], ['barely able to', 'едва способный', 'kaum imstande']]),
    W('en:w9:basically', 'adv', 'basically', 'B2', 'в основном, по сути', 'im Grunde, grundsätzlich', [
      ex('[[Basically]], he just wants more money.', 'По сути, он просто хочет больше денег.', 'Im Grunde will er einfach mehr Geld.'),
      ex('The two phones are [[basically]] the same.', 'По сути, эти два телефона одинаковые.', 'Die beiden Handys sind im Grunde gleich.')
    ], [['basically the same', 'по сути то же самое', 'im Grunde dasselbe'], ['basically healthy', 'в целом здоровый', 'im Grunde gesund'], ['so basically', 'короче говоря', 'also im Prinzip']]),
    W('en:w9:briefly', 'adv', 'briefly', 'B2', 'кратко, ненадолго', 'kurz', [
      ex('She [[briefly]] explained the rules.', 'Она кратко объяснила правила.', 'Sie erklärte kurz die Regeln.'),
      ex('We stopped [[briefly]] for petrol.', 'Мы ненадолго остановились заправиться.', 'Wir hielten kurz zum Tanken.')
    ], [['speak briefly', 'говорить кратко', 'kurz sprechen'], ['put briefly', 'короче говоря', 'kurz gesagt'], ['mention briefly', 'вкратце упомянуть', 'kurz erwähnen']]),
    W('en:w9:closely', 'adv', 'closely', 'B2', 'внимательно; тесно', 'genau; eng', [
      ex('Look [[closely]] at the signature.', 'Присмотрись к подписи.', 'Sieh dir die Unterschrift genau an.'),
      ex('The two languages are [[closely]] related.', 'Эти два языка близкородственные.', 'Die beiden Sprachen sind eng verwandt.')
    ], [['work closely with', 'тесно сотрудничать с', 'eng zusammenarbeiten mit'], ['closely connected', 'тесно связанный', 'eng verbunden'], ['watch closely', 'внимательно следить', 'genau beobachten']]),
    W('en:w9:commonly', 'adv', 'commonly', 'B2', 'обычно, широко', 'häufig, gemeinhin', [
      ex('This plant is [[commonly]] found near rivers.', 'Это растение обычно встречается у рек.', 'Diese Pflanze kommt häufig an Flüssen vor.'),
      ex('This is the most [[commonly]] asked question.', 'Это самый частый вопрос.', 'Das ist die am häufigsten gestellte Frage.')
    ], [['commonly known as', 'широко известный как', 'gemeinhin bekannt als'], ['commonly used', 'широко используемый', 'häufig verwendet'], ['commonly believed', 'как принято считать', 'allgemein angenommen']]),
    W('en:w9:completely', 'adv', 'completely', 'B2', 'полностью, совершенно', 'völlig, ganz', [
      ex('I [[completely]] forgot about the meeting.', 'Я совершенно забыл о встрече.', 'Ich habe die Besprechung völlig vergessen.'),
      ex('The new road isn’t [[completely]] finished yet.', 'Новая дорога ещё не полностью готова.', 'Die neue Straße ist noch nicht ganz fertig.')
    ], [['completely different', 'совершенно другой', 'völlig anders'], ['completely agree', 'полностью соглашаться', 'völlig zustimmen'], ['completely mad', 'совершенно сумасшедший', 'völlig verrückt']]),
    W('en:w9:deeply', 'adv', 'deeply', 'B2', 'глубоко, очень', 'tief, zutiefst', [
      ex('She was [[deeply]] moved by the letter.', 'Письмо глубоко её тронуло.', 'Der Brief hat sie tief bewegt.'),
      ex('Breathe in [[deeply]] and relax.', 'Глубоко вдохните и расслабьтесь.', 'Atmen Sie tief ein und entspannen Sie sich.')
    ], [['deeply grateful', 'глубоко благодарный', 'zutiefst dankbar'], ['care deeply about', 'принимать близко к сердцу', 'großen Anteil nehmen an'], ['deeply rooted', 'глубоко укоренившийся', 'tief verwurzelt']]),
    W('en:w9:deliberately', 'adv', 'deliberately', 'B2', 'намеренно; обдуманно, неторопливо', 'absichtlich; bedächtig', [
      ex('He [[deliberately]] left the door open.', 'Он намеренно оставил дверь открытой.', 'Er hat die Tür absichtlich offen gelassen.'),
      ex('She spoke slowly and [[deliberately]].', 'Она говорила медленно и обдуманно.', 'Sie sprach langsam und bedächtig.')
    ], [['deliberately ignore', 'намеренно игнорировать', 'bewusst ignorieren'], ['deliberately mislead', 'намеренно вводить в заблуждение', 'absichtlich täuschen'], ['start a fire deliberately', 'намеренно устроить пожар', 'vorsätzlich einen Brand legen']]),
    W('en:w9:directly', 'adv', 'directly', 'B2', 'прямо, непосредственно', 'direkt, unmittelbar', [
      ex('Contact the hotel [[directly]].', 'Свяжитесь прямо с отелем.', 'Wenden Sie sich direkt an das Hotel.'),
      ex('Our seats were [[directly]] behind the driver.', 'Наши места были прямо за водителем.', 'Unsere Plätze waren direkt hinter dem Fahrer.')
    ], [['directly opposite', 'прямо напротив', 'direkt gegenüber'], ['directly responsible', 'непосредственно ответственный', 'direkt verantwortlich'], ['directly after', 'сразу после', 'unmittelbar nach']]),
    W('en:w9:easily', 'adv', 'easily', 'B2', 'легко; безусловно', 'leicht; mit Abstand', [
      ex('You could [[easily]] have hurt yourself.', 'Ты легко мог пораниться.', 'Du hättest dich leicht verletzen können.'),
      ex('This is [[easily]] the best pizza in town.', 'Это, без сомнения, лучшая пицца в городе.', 'Das ist mit Abstand die beste Pizza der Stadt.')
    ], [['easily confused', 'легко спутать', 'leicht zu verwechseln'], ['win easily', 'легко выиграть', 'mühelos gewinnen'], ['easily the best', 'безусловно лучший', 'mit Abstand der Beste']]),
    W('en:w9:effectively', 'adv', 'effectively', 'B2', 'эффективно; фактически', 'wirksam; praktisch', [
      ex('Learn to use your time more [[effectively]].', 'Научись эффективнее использовать время.', 'Lerne, deine Zeit effektiver zu nutzen.'),
      ex('With one player sent off, the match was [[effectively]] over.', 'После удаления игрока матч был фактически окончен.', 'Nach dem Platzverweis war das Spiel praktisch entschieden.')
    ], [['communicate effectively', 'эффективно общаться', 'effektiv kommunizieren'], ['effectively the same', 'фактически то же самое', 'praktisch dasselbe'], ['work effectively', 'работать эффективно', 'effektiv arbeiten']]),
    W('en:w9:elsewhere', 'adv', 'elsewhere', 'B2', 'в другом месте', 'anderswo, woanders', [
      ex('If you don’t like it, go [[elsewhere]].', 'Если не нравится, иди в другое место.', 'Wenn es dir nicht gefällt, geh woandershin.'),
      ex('Prices are lower here than [[elsewhere]].', 'Цены здесь ниже, чем в других местах.', 'Die Preise sind hier niedriger als anderswo.')
    ], [['look elsewhere', 'искать в другом месте', 'sich anderswo umsehen'], ['from elsewhere', 'из другого места', 'von anderswo'], ['elsewhere in Europe', 'в других странах Европы', 'anderswo in Europa']]),
    W('en:w9:entirely', 'adv', 'entirely', 'B2', 'полностью, целиком', 'völlig, ganz', [
      ex('I’m not [[entirely]] sure.', 'Я не до конца уверен.', 'Ich bin nicht ganz sicher.'),
      ex('The table is made [[entirely]] of glass.', 'Стол целиком сделан из стекла.', 'Der Tisch ist ganz aus Glas.')
    ], [['entirely different', 'совершенно иной', 'völlig anders'], ['entirely possible', 'вполне возможно', 'durchaus möglich'], ['entirely your fault', 'целиком твоя вина', 'ganz und gar deine Schuld']]),
    W('en:w9:equally', 'adv', 'equally', 'B2', 'одинаково, поровну', 'gleich, gleichermaßen', [
      ex('Both answers are [[equally]] good.', 'Оба ответа одинаково хороши.', 'Beide Antworten sind gleich gut.'),
      ex('They shared the money [[equally]].', 'Они поделили деньги поровну.', 'Sie teilten das Geld gleichmäßig auf.')
    ], [['equally important', 'одинаково важный', 'gleich wichtig'], ['divide equally', 'разделить поровну', 'gleichmäßig aufteilen'], ['treat equally', 'относиться одинаково', 'gleich behandeln']]),
    W('en:w9:fairly', 'adv', 'fairly', 'B2', 'довольно; справедливо', 'ziemlich; fair', [
      ex('The exam was [[fairly]] easy.', 'Экзамен был довольно лёгким.', 'Die Prüfung war ziemlich leicht.'),
      ex('I want everyone to be treated [[fairly]].', 'Я хочу, чтобы ко всем относились справедливо.', 'Ich möchte, dass alle fair behandelt werden.')
    ], [['fairly common', 'довольно распространённый', 'ziemlich verbreitet'], ['fairly well', 'довольно хорошо', 'ziemlich gut'], ['play fairly', 'играть честно', 'fair spielen']]),
    W('en:w9:frankly', 'adv', 'frankly', 'B2', 'откровенно говоря', 'offen gesagt', [
      ex('[[Frankly]], I don’t care what he thinks.', 'Откровенно говоря, мне всё равно, что он думает.', 'Offen gesagt ist mir egal, was er denkt.'),
      ex('She spoke [[frankly]] about her illness.', 'Она откровенно говорила о своей болезни.', 'Sie sprach offen über ihre Krankheit.')
    ], [['quite frankly', 'если совсем откровенно', 'ganz offen gesagt'], ['speak frankly', 'говорить откровенно', 'offen sprechen'], ['frankly speaking', 'откровенно говоря', 'offen gestanden']]),
    W('en:w9:fully', 'adv', 'fully', 'B2', 'полностью, вполне', 'voll, vollständig', [
      ex('I [[fully]] understand your concerns.', 'Я вполне понимаю ваше беспокойство.', 'Ich verstehe Ihre Sorgen voll und ganz.'),
      ex('The hotel is [[fully]] booked until June.', 'Отель полностью забронирован до июня.', 'Das Hotel ist bis Juni ausgebucht.')
    ], [['fully aware', 'полностью осознающий', 'sich völlig bewusst'], ['fully recovered', 'полностью выздоровевший', 'vollständig genesen'], ['fully booked', 'мест нет', 'ausgebucht']]),
    W('en:w9:genuinely', 'adv', 'genuinely', 'B2', 'искренне, действительно', 'wirklich, aufrichtig', [
      ex('He seemed [[genuinely]] surprised.', 'Он, казалось, искренне удивился.', 'Er schien wirklich überrascht zu sein.'),
      ex('I [[genuinely]] believe she can win.', 'Я искренне верю, что она может победить.', 'Ich glaube wirklich, dass sie gewinnen kann.')
    ], [['genuinely interested', 'искренне заинтересованный', 'ehrlich interessiert'], ['genuinely sorry', 'искренне сожалеющий', 'aufrichtig betrübt'], ['genuinely believe', 'искренне верить', 'wirklich glauben']]),
    W('en:w9:highly', 'adv', 'highly', 'B2', 'весьма, в высшей степени', 'höchst, äußerst', [
      ex('She’s a [[highly]] experienced surgeon.', 'Она очень опытный хирург.', 'Sie ist eine äußerst erfahrene Chirurgin.'),
      ex('My boss speaks very [[highly]] of you.', 'Мой начальник очень хорошо о вас отзывается.', 'Mein Chef spricht in den höchsten Tönen von Ihnen.')
    ], [['highly unlikely', 'весьма маловероятно', 'höchst unwahrscheinlich'], ['highly recommended', 'настоятельно рекомендуется', 'sehr zu empfehlen'], ['think highly of', 'быть высокого мнения о', 'viel halten von']]),
    W('en:w9:hopefully', 'adv', 'hopefully', 'B2', 'надеюсь; с надеждой', 'hoffentlich; hoffnungsvoll', [
      ex('[[Hopefully]] the rain will stop soon.', 'Надеюсь, дождь скоро кончится.', 'Hoffentlich hört der Regen bald auf.'),
      ex('“Is there any cake left?” he asked [[hopefully]].', '«А торт ещё остался?» — с надеждой спросил он.', '„Ist noch Kuchen da?“, fragte er hoffnungsvoll.')
    ], [['hopefully not', 'надеюсь, нет', 'hoffentlich nicht'], ['hopefully soon', 'надеюсь, скоро', 'hoffentlich bald'], ['look up hopefully', 'с надеждой поднять глаза', 'hoffnungsvoll aufblicken']]),
    W('en:w9:increasingly', 'adv', 'increasingly', 'B2', 'всё более', 'zunehmend, immer mehr', [
      ex('It’s becoming [[increasingly]] difficult to find a flat.', 'Найти квартиру становится всё труднее.', 'Es wird immer schwieriger, eine Wohnung zu finden.'),
      ex('[[Increasingly]], people shop online.', 'Люди всё чаще делают покупки в интернете.', 'Immer mehr Menschen kaufen online ein.')
    ], [['increasingly popular', 'всё более популярный', 'immer beliebter'], ['increasingly aware', 'всё лучше осознающий', 'sich zunehmend bewusst'], ['increasingly common', 'всё более распространённый', 'immer häufiger']]),
    W('en:w9:initially', 'adv', 'initially', 'B2', 'первоначально, вначале', 'anfangs, zunächst', [
      ex('[[Initially]] I didn’t like the city.', 'Вначале город мне не понравился.', 'Anfangs mochte ich die Stadt nicht.'),
      ex('The damage was worse than [[initially]] thought.', 'Ущерб оказался больше, чем думали вначале.', 'Der Schaden war größer als zunächst angenommen.')
    ], [['initially planned', 'первоначально запланированный', 'ursprünglich geplant'], ['at least initially', 'по крайней мере, вначале', 'zumindest anfangs'], ['initially refuse', 'сначала отказаться', 'zunächst ablehnen']]),
    W('en:w9:instantly', 'adv', 'instantly', 'B2', 'мгновенно', 'sofort, augenblicklich', [
      ex('I recognised her voice [[instantly]].', 'Я мгновенно узнал её голос.', 'Ich habe ihre Stimme sofort erkannt.'),
      ex('The driver was killed [[instantly]].', 'Водитель погиб мгновенно.', 'Der Fahrer war sofort tot.')
    ], [['instantly recognisable', 'мгновенно узнаваемый', 'sofort erkennbar'], ['react instantly', 'мгновенно реагировать', 'augenblicklich reagieren'], ['almost instantly', 'почти мгновенно', 'fast augenblicklich']]),
    W('en:w9:literally', 'adv', 'literally', 'B2', 'буквально', 'buchstäblich, wörtlich', [
      ex('“Kindergarten” [[literally]] means “children’s garden”.', '«Киндергартен» буквально означает «детский сад».', '„Kindergarten“ bedeutet wörtlich „Garten für Kinder“.'),
      ex('The shop is [[literally]] two minutes from here.', 'Магазин буквально в двух минутах отсюда.', 'Der Laden ist buchstäblich zwei Minuten von hier.')
    ], [['take literally', 'понимать буквально', 'wörtlich nehmen'], ['translate literally', 'перевести дословно', 'wörtlich übersetzen'], ['quite literally', 'в самом прямом смысле', 'buchstäblich']]),
    W('en:w9:originally', 'adv', 'originally', 'B2', 'первоначально, изначально', 'ursprünglich', [
      ex('I’m [[originally]] from Poland.', 'Родом я из Польши.', 'Ich komme ursprünglich aus Polen.'),
      ex('The hotel was [[originally]] a monastery.', 'Изначально отель был монастырём.', 'Das Hotel war ursprünglich ein Kloster.')
    ], [['originally planned', 'первоначально запланированный', 'ursprünglich geplant'], ['originally from', 'родом из', 'ursprünglich aus'], ['originally intended for', 'изначально предназначенный для', 'ursprünglich gedacht für']]),
    W('en:w9:partly', 'adv', 'partly', 'B2', 'отчасти', 'teilweise, zum Teil', [
      ex('It was [[partly]] my fault.', 'Отчасти это была моя вина.', 'Es war zum Teil meine Schuld.'),
      ex('The road is [[partly]] blocked by snow.', 'Дорога частично занесена снегом.', 'Die Straße ist teilweise durch Schnee blockiert.')
    ], [['partly because', 'отчасти потому что', 'zum Teil weil'], ['partly responsible', 'отчасти ответственный', 'mitverantwortlich'], ['partly true', 'отчасти верно', 'teilweise wahr']]),
    W('en:w9:precisely', 'adv', 'precisely', 'B2', 'точно, именно', 'genau, präzise', [
      ex('Meet me at ten o’clock [[precisely]].', 'Встречаемся ровно в десять.', 'Wir treffen uns um Punkt zehn.'),
      ex('That’s [[precisely]] why I called you.', 'Именно поэтому я тебе и позвонил.', 'Genau deshalb habe ich dich angerufen.')
    ], [['more precisely', 'точнее', 'genauer gesagt'], ['precisely because', 'именно потому что', 'gerade weil'], ['at precisely that moment', 'именно в этот момент', 'genau in diesem Moment']]),
    W('en:w9:promptly', 'adv', 'promptly', 'B2', 'быстро; сразу же', 'umgehend, prompt', [
      ex('She answered my email [[promptly]].', 'Она быстро ответила на моё письмо.', 'Sie hat meine E-Mail umgehend beantwortet.'),
      ex('He sat down and [[promptly]] fell asleep.', 'Он сел и тут же уснул.', 'Er setzte sich und schlief prompt ein.')
    ], [['reply promptly', 'быстро ответить', 'umgehend antworten'], ['act promptly', 'действовать без промедления', 'umgehend handeln'], ['promptly at six', 'ровно в шесть', 'pünktlich um sechs']]),
    W('en:w9:rarely', 'adv', 'rarely', 'B2', 'редко', 'selten', [
      ex('We [[rarely]] go out during the week.', 'По будням мы редко куда-то ходим.', 'Unter der Woche gehen wir selten aus.'),
      ex('[[Rarely]] have I seen such a mess.', 'Редко я видел такой беспорядок.', 'Selten habe ich so ein Chaos gesehen.')
    ], [['rarely seen', 'редко встречающийся', 'selten zu sehen'], ['only rarely', 'лишь изредка', 'nur selten'], ['rarely if ever', 'почти никогда', 'so gut wie nie']]),
    W('en:w9:reasonably', 'adv', 'reasonably', 'B2', 'достаточно; разумно', 'einigermaßen; vernünftig', [
      ex('The hotel was [[reasonably]] cheap.', 'Отель был достаточно дешёвым.', 'Das Hotel war einigermaßen günstig.'),
      ex('Let’s try to talk about this [[reasonably]].', 'Давай попробуем поговорить об этом разумно.', 'Lass uns vernünftig darüber reden.')
    ], [['reasonably priced', 'по разумной цене', 'preisgünstig'], ['reasonably well', 'вполне прилично', 'einigermaßen gut'], ['act reasonably', 'вести себя разумно', 'sich vernünftig verhalten']]),
    W('en:w9:reluctantly', 'adv', 'reluctantly', 'B2', 'неохотно', 'widerwillig, ungern', [
      ex('She [[reluctantly]] agreed to help.', 'Она неохотно согласилась помочь.', 'Widerwillig erklärte sie sich bereit zu helfen.'),
      ex('He [[reluctantly]] handed over his phone.', 'Он нехотя отдал телефон.', 'Widerstrebend gab er sein Handy her.')
    ], [['reluctantly pay', 'неохотно платить', 'widerwillig zahlen'], ['reluctantly accept', 'неохотно принять', 'widerwillig annehmen'], ['reluctantly admit', 'неохотно признать', 'ungern zugeben']]),
    W('en:w9:roughly', 'adv', 'roughly', 'B2', 'приблизительно; грубо', 'ungefähr; grob', [
      ex('There were [[roughly]] a hundred people there.', 'Там было примерно сто человек.', 'Es waren ungefähr hundert Leute da.'),
      ex('[[Roughly]] chop the onions.', 'Крупно порежьте лук.', 'Die Zwiebeln grob hacken.')
    ], [['roughly speaking', 'грубо говоря', 'grob gesagt'], ['roughly the same', 'примерно одинаковый', 'ungefähr gleich'], ['treat roughly', 'грубо обращаться', 'grob behandeln']]),
    W('en:w9:seemingly', 'adv', 'seemingly', 'C1', 'казалось бы, по-видимому', 'scheinbar', [
      ex('The queue was [[seemingly]] endless.', 'Очередь казалась бесконечной.', 'Die Schlange war scheinbar endlos.'),
      ex('A [[seemingly]] simple question can be hard to answer.', 'На, казалось бы, простой вопрос бывает трудно ответить.', 'Eine scheinbar einfache Frage kann schwer zu beantworten sein.')
    ], [['seemingly impossible', 'казалось бы, невозможный', 'scheinbar unmöglich'], ['seemingly unaware', 'по-видимому, не подозревающий', 'scheinbar ahnungslos'], ['for seemingly no reason', 'казалось бы, без причины', 'scheinbar grundlos']]),
    W('en:w9:significantly', 'adv', 'significantly', 'B2', 'значительно', 'erheblich, deutlich', [
      ex('Prices have risen [[significantly]] this year.', 'В этом году цены значительно выросли.', 'Die Preise sind dieses Jahr deutlich gestiegen.'),
      ex('This phone is [[significantly]] cheaper than the other one.', 'Этот телефон значительно дешевле того.', 'Dieses Handy ist deutlich billiger als das andere.')
    ], [['significantly higher', 'значительно выше', 'deutlich höher'], ['significantly improve', 'значительно улучшить', 'erheblich verbessern'], ['differ significantly', 'значительно отличаться', 'sich deutlich unterscheiden']]),
    W('en:w9:slightly', 'adv', 'slightly', 'B2', 'слегка, немного', 'leicht, etwas', [
      ex('I’m feeling [[slightly]] better today.', 'Сегодня мне немного лучше.', 'Heute geht es mir etwas besser.'),
      ex('The two pictures are [[slightly]] different.', 'Эти две картинки немного отличаются.', 'Die beiden Bilder unterscheiden sich leicht.')
    ], [['slightly different', 'слегка отличающийся', 'etwas anders'], ['slightly injured', 'легко раненный', 'leicht verletzt'], ['slightly nervous', 'немного нервничающий', 'leicht nervös']]),
    W('en:w9:somewhat', 'adv', 'somewhat', 'B2', 'несколько, до некоторой степени', 'etwas, einigermaßen', [
      ex('I was [[somewhat]] surprised to see him.', 'Я несколько удивился, увидев его.', 'Ich war etwas überrascht, ihn zu sehen.'),
      ex('The situation has improved [[somewhat]].', 'Ситуация несколько улучшилась.', 'Die Lage hat sich etwas gebessert.')
    ], [['somewhat different', 'несколько иной', 'etwas anders'], ['somewhat confused', 'несколько растерянный', 'etwas verwirrt'], ['somewhat to my surprise', 'к моему некоторому удивлению', 'zu meiner leichten Überraschung']]),
    W('en:w9:thoroughly', 'adv', 'thoroughly', 'B2', 'тщательно; совершенно', 'gründlich; durch und durch', [
      ex('Wash the vegetables [[thoroughly]].', 'Тщательно помойте овощи.', 'Das Gemüse gründlich waschen.'),
      ex('We [[thoroughly]] enjoyed the evening.', 'Мы получили от вечера огромное удовольствие.', 'Wir haben den Abend rundum genossen.')
    ], [['thoroughly clean', 'тщательно вычистить', 'gründlich reinigen'], ['thoroughly enjoy', 'получить огромное удовольствие', 'in vollen Zügen genießen'], ['thoroughly miserable', 'совершенно несчастный', 'zutiefst unglücklich']]),
    W('en:w9:ultimately', 'adv', 'ultimately', 'B2', 'в конечном счёте', 'letztendlich, letztlich', [
      ex('[[Ultimately]], the decision is yours.', 'В конечном счёте решать тебе.', 'Letztendlich ist es deine Entscheidung.'),
      ex('The talks [[ultimately]] failed.', 'В итоге переговоры провалились.', 'Die Verhandlungen scheiterten letztlich.')
    ], [['ultimately responsible', 'несущий конечную ответственность', 'letztlich verantwortlich'], ['ultimately lead to', 'в итоге привести к', 'letztendlich führen zu'], ['ultimately successful', 'в итоге успешный', 'letztlich erfolgreich']]),
    W('en:w9:undoubtedly', 'adv', 'undoubtedly', 'B2', 'несомненно', 'zweifellos', [
      ex('She’s [[undoubtedly]] talented.', 'Она, несомненно, талантлива.', 'Sie ist zweifellos talentiert.'),
      ex('This will [[undoubtedly]] cause problems.', 'Это, несомненно, вызовет проблемы.', 'Das wird zweifellos Probleme verursachen.')
    ], [['undoubtedly true', 'несомненно верно', 'zweifellos wahr'], ['undoubtedly the case', 'несомненно так', 'zweifellos der Fall'], ['undoubtedly one of the best', 'несомненно, один из лучших', 'zweifellos einer der Besten']]),
    W('en:w9:widely', 'adv', 'widely', 'B2', 'широко', 'weit, allgemein', [
      ex('The book is [[widely]] available.', 'Книгу легко найти в продаже.', 'Das Buch ist überall erhältlich.'),
      ex('Opinions differ [[widely]] on this.', 'Мнения об этом сильно расходятся.', 'Die Meinungen dazu gehen weit auseinander.')
    ], [['widely used', 'широко используемый', 'weit verbreitet'], ['widely accepted', 'общепринятый', 'allgemein anerkannt'], ['vary widely', 'сильно различаться', 'stark variieren']])
  ] });

  topic({ id: 'b2_core_linking', name: 'Linking Words', level: 'b2', desc: 'Connecting ideas in speech and writing: furthermore, hence, whereas, regardless of, provided that.', scenario: { ru: 'я высказываю мнение о жизни в большом городе. Ты возражаешь, а я связываю свои доводы в цельный ответ.', de: 'Ich sage meine Meinung zum Leben in der Großstadt. Du widersprichst, und ich verbinde meine Argumente zu einer klaren Antwort.' } });
  GT.register({ tab: 'words', topic: 'b2_core_linking', items: [
    W('en:w9:above-all', 'adv', 'above all', 'B2', 'прежде всего', 'vor allem', [
      ex('[[Above all]], stay calm.', 'Прежде всего сохраняйте спокойствие.', 'Bleiben Sie vor allem ruhig.'),
      ex('He was funny, clever and, [[above all]], kind.', 'Он был весёлым, умным и, что важнее всего, добрым.', 'Er war witzig, klug und vor allem freundlich.')
    ], [['but above all', 'но прежде всего', 'aber vor allem'], ['above all else', 'превыше всего', 'mehr als alles andere'], ['value above all', 'ценить превыше всего', 'über alles schätzen']]),
    W('en:w9:additionally', 'adv', 'additionally', 'B2', 'кроме того, дополнительно', 'zusätzlich, außerdem', [
      ex('The room is small. [[Additionally]], it’s very noisy.', 'Комната маленькая. Кроме того, там очень шумно.', 'Das Zimmer ist klein. Außerdem ist es sehr laut.'),
      ex('Members [[additionally]] get a free drink.', 'Члены клуба дополнительно получают бесплатный напиток.', 'Mitglieder bekommen zusätzlich ein Freigetränk.')
    ], [['additionally required', 'дополнительно требуется', 'zusätzlich erforderlich'], ['and additionally', 'и дополнительно', 'und zusätzlich'], ['additionally offer', 'дополнительно предлагать', 'zusätzlich anbieten']]),
    W('en:w9:conversely', 'adv', 'conversely', 'C1', 'наоборот, и наоборот', 'umgekehrt', [
      ex('Sugar gives you energy; [[conversely]], too much makes you tired.', 'Сахар даёт энергию, а его избыток, наоборот, утомляет.', 'Zucker gibt Energie; umgekehrt macht zu viel davon müde.'),
      ex('Adults can learn from children and, [[conversely]], children from adults.', 'Взрослые могут учиться у детей и, наоборот, дети у взрослых.', 'Erwachsene können von Kindern lernen und umgekehrt Kinder von Erwachsenen.')
    ], [['or conversely', 'или наоборот', 'oder umgekehrt'], ['and conversely', 'и наоборот', 'und umgekehrt'], ['conversely, if', 'и наоборот, если', 'umgekehrt, wenn']]),
    W('en:w9:even-so', 'adv', 'even so', 'B2', 'и всё-таки, даже при этом', 'trotzdem', [
      ex('The car is old. [[Even so]], it runs well.', 'Машина старая. И всё-таки она хорошо ездит.', 'Das Auto ist alt. Trotzdem fährt es gut.'),
      ex('I knew the answer, but [[even so]] I said nothing.', 'Я знал ответ, но всё равно промолчал.', 'Ich kannte die Antwort, sagte aber trotzdem nichts.')
    ], [['but even so', 'но всё же', 'aber trotzdem'], ['even so, it’s true', 'и всё-таки это правда', 'trotzdem stimmt es'], ['and even so', 'и даже при этом', 'und selbst dann']]),
    W('en:w9:for-instance', 'adv', 'for instance', 'B2', 'например', 'zum Beispiel', [
      ex('Some birds, [[for instance]] penguins, can’t fly.', 'Некоторые птицы, например пингвины, не умеют летать.', 'Manche Vögel, zum Beispiel Pinguine, können nicht fliegen.'),
      ex('What would you do, [[for instance]], if you lost your job?', 'Что бы ты, например, сделал, если бы потерял работу?', 'Was würdest du zum Beispiel tun, wenn du deinen Job verlieren würdest?')
    ], [['take, for instance', 'возьмём, к примеру', 'nehmen wir zum Beispiel'], ['as, for instance', 'как, например', 'wie zum Beispiel'], ['for instance, when', 'например, когда', 'zum Beispiel, wenn']]),
    W('en:w9:furthermore', 'adv', 'furthermore', 'B2', 'более того, кроме того', 'außerdem, ferner', [
      ex('The flat is cheap. [[Furthermore]], it’s close to the station.', 'Квартира дешёвая. Кроме того, она рядом со станцией.', 'Die Wohnung ist günstig. Außerdem liegt sie nah am Bahnhof.'),
      ex('He denied the theft and [[furthermore]] accused his boss.', 'Он отрицал кражу и, более того, обвинил начальника.', 'Er stritt den Diebstahl ab und beschuldigte ferner seinen Chef.')
    ], [['and furthermore', 'и более того', 'und außerdem'], ['furthermore, it is important', 'кроме того, важно', 'ferner ist es wichtig'], ['furthermore, there is', 'кроме того, есть', 'außerdem gibt es']]),
    W('en:w9:hence', 'adv', 'hence', 'C1', 'отсюда, поэтому', 'daher, folglich', [
      ex('She grew up in Rome, [[hence]] her love of good coffee.', 'Она выросла в Риме, отсюда её любовь к хорошему кофе.', 'Sie ist in Rom aufgewachsen, daher ihre Liebe zu gutem Kaffee.'),
      ex('The flight was cancelled, [[hence]] the long queue at the desk.', 'Рейс отменили, отсюда и длинная очередь у стойки.', 'Der Flug wurde gestrichen, daher die lange Schlange am Schalter.')
    ], [['hence the name', 'отсюда и название', 'daher der Name'], ['and hence', 'и поэтому', 'und daher'], ['hence the delay', 'отсюда и задержка', 'daher die Verzögerung']]),
    W('en:w9:in-addition', 'adv', 'in addition', 'B2', 'вдобавок, кроме того', 'zusätzlich, außerdem', [
      ex('[[In addition]], you will need two photos.', 'Кроме того, вам понадобятся две фотографии.', 'Außerdem benötigen Sie zwei Fotos.'),
      ex('He runs a shop and teaches [[in addition]].', 'Он держит магазин и вдобавок преподаёт.', 'Er führt einen Laden und unterrichtet zusätzlich.')
    ], [['in addition to', 'в дополнение к', 'zusätzlich zu'], ['in addition to that', 'вдобавок к этому', 'darüber hinaus'], ['in addition to work', 'помимо работы', 'neben der Arbeit']]),
    W('en:w9:in-fact', 'adv', 'in fact', 'B2', 'на самом деле, собственно', 'tatsächlich, eigentlich', [
      ex('He looks young, but [[in fact]] he’s fifty.', 'Он выглядит молодо, но на самом деле ему пятьдесят.', 'Er sieht jung aus, ist aber in Wirklichkeit fünfzig.'),
      ex('I know him well. [[In fact]], he’s my cousin.', 'Я хорошо его знаю. Собственно, он мой двоюродный брат.', 'Ich kenne ihn gut. Er ist nämlich mein Cousin.')
    ], [['but in fact', 'но на самом деле', 'aber in Wirklichkeit'], ['in actual fact', 'на самом деле', 'tatsächlich'], ['as a matter of fact', 'собственно говоря', 'eigentlich']]),
    W('en:w9:in-turn', 'adv', 'in turn', 'B2', 'в свою очередь; по очереди', 'wiederum; der Reihe nach', [
      ex('Stress leads to bad sleep, which [[in turn]] causes more stress.', 'Стресс ведёт к плохому сну, а тот, в свою очередь, усиливает стресс.', 'Stress führt zu schlechtem Schlaf, der wiederum mehr Stress verursacht.'),
      ex('She spoke to each child [[in turn]].', 'Она поговорила с каждым ребёнком по очереди.', 'Sie sprach der Reihe nach mit jedem Kind.')
    ], [['which in turn', 'что, в свою очередь', 'was wiederum'], ['each in turn', 'каждый по очереди', 'einer nach dem anderen'], ['and he in turn', 'а он, в свою очередь', 'und er wiederum']]),
    W('en:w9:likewise', 'adv', 'likewise', 'C1', 'так же, подобным образом', 'ebenso, gleichfalls', [
      ex('She smiled at him, and he did [[likewise]].', 'Она улыбнулась ему, и он ответил тем же.', 'Sie lächelte ihn an, und er tat es ihr gleich.'),
      ex('Nice to meet you. [[Likewise]]!', 'Приятно познакомиться. Взаимно!', 'Schön, Sie kennenzulernen. Gleichfalls!')
    ], [['do likewise', 'поступать так же', 'es ebenso machen'], ['and likewise', 'и точно так же', 'und ebenso'], ['likewise, if', 'точно так же, если', 'ebenso, wenn']]),
    W('en:w9:moreover', 'adv', 'moreover', 'B2', 'более того', 'außerdem, zudem', [
      ex('It’s a good car; [[moreover]], it’s cheap to run.', 'Это хорошая машина; более того, она недорога в содержании.', 'Es ist ein gutes Auto; außerdem ist es günstig im Unterhalt.'),
      ex('He was late and, [[moreover]], had forgotten the tickets.', 'Он опоздал и, более того, забыл билеты.', 'Er kam zu spät und hatte zudem die Karten vergessen.')
    ], [['and moreover', 'и более того', 'und zudem'], ['moreover, it is clear', 'более того, ясно', 'außerdem ist klar'], ['moreover, they claim', 'более того, они утверждают', 'zudem behaupten sie']]),
    W('en:w9:needless-to-say', 'adv', 'needless to say', 'B2', 'само собой разумеется', 'selbstverständlich, natürlich', [
      ex('[[Needless to say]], he forgot my birthday again.', 'Нечего и говорить, он опять забыл о моём дне рождения.', 'Natürlich hat er meinen Geburtstag wieder vergessen.'),
      ex('It rained all week and, [[needless to say]], we were bored.', 'Всю неделю лил дождь, и, само собой, мы скучали.', 'Es regnete die ganze Woche, und natürlich langweilten wir uns.')
    ], [['and needless to say', 'и само собой разумеется', 'und selbstverständlich'], ['needless to say, it failed', 'естественно, не вышло', 'natürlich ging es schief'], ['needless to say, nobody', 'разумеется, никто', 'natürlich niemand']]),
    W('en:w9:nevertheless', 'adv', 'nevertheless', 'B2', 'тем не менее', 'trotzdem, dennoch', [
      ex('It was raining. [[Nevertheless]], we had a great day.', 'Шёл дождь. Тем не менее день был чудесный.', 'Es regnete. Trotzdem hatten wir einen tollen Tag.'),
      ex('He lost, but it was a good performance [[nevertheless]].', 'Он проиграл, но выступил всё равно хорошо.', 'Er verlor, aber es war dennoch eine gute Leistung.')
    ], [['but nevertheless', 'но тем не менее', 'aber dennoch'], ['it is nevertheless true that', 'тем не менее верно, что', 'es stimmt trotzdem, dass'], ['nevertheless, it’s worth', 'тем не менее стоит', 'trotzdem lohnt es sich']]),
    W('en:w9:on-the-contrary', 'adv', 'on the contrary', 'B2', 'напротив, наоборот', 'im Gegenteil', [
      ex('I’m not angry. [[On the contrary]], I’m delighted.', 'Я не злюсь. Наоборот, я очень рад.', 'Ich bin nicht böse. Im Gegenteil, ich freue mich sehr.'),
      ex('“You must be tired.” “[[On the contrary]], I feel great!”', '«Ты, наверное, устал». — «Наоборот, я прекрасно себя чувствую!»', '„Du bist sicher müde.“ – „Im Gegenteil, mir geht es bestens!“')
    ], [['quite the contrary', 'совсем наоборот', 'ganz im Gegenteil'], ['evidence to the contrary', 'доказательства обратного', 'Beweise für das Gegenteil'], ['but, on the contrary', 'а, напротив,', 'sondern im Gegenteil']]),
    W('en:w9:on-the-whole', 'adv', 'on the whole', 'B2', 'в целом', 'im Großen und Ganzen', [
      ex('[[On the whole]], I enjoyed the course.', 'В целом курс мне понравился.', 'Im Großen und Ganzen hat mir der Kurs gefallen.'),
      ex('The weather was, [[on the whole]], quite good.', 'Погода в целом была вполне хорошей.', 'Das Wetter war im Großen und Ganzen recht gut.')
    ], [['on the whole, yes', 'в целом да', 'im Großen und Ganzen ja'], ['but on the whole', 'но в целом', 'aber im Großen und Ganzen'], ['on the whole satisfied', 'в целом доволен', 'im Großen und Ganzen zufrieden']]),
    W('en:w9:otherwise', 'adv', 'otherwise', 'B2', 'иначе; в остальном', 'sonst; ansonsten', [
      ex('Hurry up, [[otherwise]] we’ll miss the train.', 'Поторопись, иначе опоздаем на поезд.', 'Beeil dich, sonst verpassen wir den Zug.'),
      ex('The soup was salty, but [[otherwise]] the meal was lovely.', 'Суп был пересолен, но в остальном еда была чудесной.', 'Die Suppe war versalzen, aber ansonsten war das Essen wunderbar.')
    ], [['or otherwise', 'или иначе', 'oder auf andere Weise'], ['unless otherwise stated', 'если не указано иное', 'sofern nicht anders angegeben'], ['think otherwise', 'думать иначе', 'anderer Meinung sein']]),
    W('en:w9:similarly', 'adv', 'similarly', 'B2', 'аналогично, подобным образом', 'ähnlich, ebenso', [
      ex('The twins were [[similarly]] dressed.', 'Близнецы были одеты похоже.', 'Die Zwillinge waren ähnlich gekleidet.'),
      ex('Cars must stop here. [[Similarly]], cyclists have to get off.', 'Машины здесь должны останавливаться. Точно так же велосипедисты должны спешиться.', 'Autos müssen hier halten. Ebenso müssen Radfahrer absteigen.')
    ], [['similarly priced', 'в той же ценовой категории', 'ähnlich teuer'], ['react similarly', 'реагировать похожим образом', 'ähnlich reagieren'], ['similarly, if', 'аналогично, если', 'ebenso, wenn']]),
    W('en:w9:simultaneously', 'adv', 'simultaneously', 'C1', 'одновременно', 'gleichzeitig', [
      ex('The two bombs exploded [[simultaneously]].', 'Две бомбы взорвались одновременно.', 'Die beiden Bomben explodierten gleichzeitig.'),
      ex('The match is shown [[simultaneously]] on two channels.', 'Матч показывают одновременно на двух каналах.', 'Das Spiel wird gleichzeitig auf zwei Sendern gezeigt.')
    ], [['happen simultaneously', 'происходить одновременно', 'gleichzeitig passieren'], ['almost simultaneously', 'почти одновременно', 'fast gleichzeitig'], ['run simultaneously', 'идти параллельно', 'gleichzeitig laufen']]),
    W('en:w9:that-is-to-say', 'adv', 'that is to say', 'C1', 'то есть, иначе говоря', 'das heißt, mit anderen Worten', [
      ex('We meet weekly, [[that is to say]], every Monday.', 'Мы встречаемся еженедельно, то есть каждый понедельник.', 'Wir treffen uns wöchentlich, das heißt jeden Montag.'),
      ex('She’s bilingual, [[that is to say]], she grew up with two languages.', 'Она билингв, то есть выросла с двумя языками.', 'Sie ist zweisprachig, das heißt, sie ist mit zwei Sprachen aufgewachsen.')
    ], [['or that is to say', 'или, иначе говоря', 'oder mit anderen Worten'], ['that is to say, never', 'то есть никогда', 'das heißt, nie'], ['that is to say, if', 'то есть если', 'das heißt, wenn']]),
    W('en:w9:thus', 'adv', 'thus', 'B2', 'таким образом, тем самым', 'so, auf diese Weise', [
      ex('They cut costs, [[thus]] saving the company.', 'Они сократили расходы и тем самым спасли компанию.', 'Sie senkten die Kosten und retteten so die Firma.'),
      ex('There were few tourists; [[thus]], prices were low.', 'Туристов было мало, поэтому цены были низкими.', 'Es gab wenige Touristen, daher waren die Preise niedrig.')
    ], [['thus far', 'до сих пор', 'bislang'], ['and thus', 'и таким образом', 'und somit'], ['thus making it', 'тем самым делая это', 'wodurch es … wird']]),
    W('en:w9:what-is-more', 'adv', 'what is more', 'B2', 'более того', 'darüber hinaus', [
      ex('He’s clever and, [[what is more]], he works hard.', 'Он умён и, более того, много работает.', 'Er ist klug und arbeitet darüber hinaus hart.'),
      ex('The hotel was full. [[What is more]], it was dirty.', 'Отель был переполнен. Более того, он был грязный.', 'Das Hotel war voll. Darüber hinaus war es schmutzig.')
    ], [['and what is more', 'и более того', 'und darüber hinaus'], ['what is more, it’s free', 'более того, это бесплатно', 'noch dazu ist es kostenlos'], ['what’s more important', 'что ещё важнее', 'was noch wichtiger ist']]),
    W('en:w9:as-long-as', 'conjunction', 'as long as', 'B2', 'пока; при условии что', 'solange; vorausgesetzt, dass', [
      ex('You can borrow it [[as long as]] you bring it back.', 'Можешь взять, если вернёшь.', 'Du kannst es leihen, solange du es zurückbringst.'),
      ex('Stay [[as long as]] you like.', 'Оставайся сколько хочешь.', 'Bleib, solange du willst.')
    ], [['as long as possible', 'как можно дольше', 'so lange wie möglich'], ['as long as I live', 'пока я жив', 'solange ich lebe'], ['as long as necessary', 'сколько потребуется', 'so lange wie nötig']]),
    W('en:w9:even-if', 'conjunction', 'even if', 'B2', 'даже если', 'selbst wenn, auch wenn', [
      ex('I’ll go [[even if]] it rains.', 'Я пойду, даже если будет дождь.', 'Ich gehe, selbst wenn es regnet.'),
      ex('[[Even if]] he apologises, I won’t forgive him.', 'Даже если он извинится, я его не прощу.', 'Selbst wenn er sich entschuldigt, verzeihe ich ihm nicht.')
    ], [['even if only for a day', 'пусть даже всего на день', 'wenn auch nur für einen Tag'], ['even if it’s true', 'даже если это правда', 'selbst wenn es stimmt'], ['even if I wanted to', 'даже если бы я захотел', 'selbst wenn ich wollte']]),
    W('en:w9:even-though', 'conjunction', 'even though', 'B2', 'хотя, несмотря на то что', 'obwohl', [
      ex('She came to work [[even though]] she was ill.', 'Она пришла на работу, хотя была больна.', 'Sie kam zur Arbeit, obwohl sie krank war.'),
      ex('[[Even though]] I like him, I don’t trust him.', 'Хотя он мне нравится, я ему не доверяю.', 'Obwohl ich ihn mag, vertraue ich ihm nicht.')
    ], [['even though it’s late', 'хотя уже поздно', 'obwohl es spät ist'], ['even though I tried', 'хотя я старался', 'obwohl ich es versucht habe'], ['even though nobody', 'хотя никто', 'obwohl niemand']]),
    W('en:w9:provided-that', 'conjunction', 'provided that', 'B2', 'при условии что', 'vorausgesetzt, dass', [
      ex('You can go out [[provided that]] you’re back by ten.', 'Можешь пойти гулять при условии, что вернёшься к десяти.', 'Du darfst ausgehen, vorausgesetzt, du bist um zehn zurück.'),
      ex('The plant grows fast, [[provided that]] it gets enough light.', 'Растение быстро растёт, если ему хватает света.', 'Die Pflanze wächst schnell, vorausgesetzt, sie bekommt genug Licht.')
    ], [['provided that there is', 'при условии, что есть', 'vorausgesetzt, es gibt'], ['always provided that', 'всегда при условии, что', 'immer vorausgesetzt, dass'], ['provided that we agree', 'при условии, что мы согласны', 'vorausgesetzt, wir sind uns einig']]),
    W('en:w9:whereby', 'conjunction', 'whereby', 'C1', 'посредством чего, по которому', 'wodurch, wonach', [
      ex('They have a system [[whereby]] everyone cooks once a week.', 'У них система, по которой каждый готовит раз в неделю.', 'Sie haben ein System, nach dem jeder einmal pro Woche kocht.'),
      ex('There’s an agreement [[whereby]] neighbours share the garden.', 'Есть договорённость, по которой соседи пользуются садом вместе.', 'Es gibt eine Vereinbarung, nach der sich die Nachbarn den Garten teilen.')
    ], [['a system whereby', 'система, при которой', 'ein System, bei dem'], ['an agreement whereby', 'соглашение, по которому', 'eine Vereinbarung, wonach'], ['a process whereby', 'процесс, в ходе которого', 'ein Prozess, durch den']]),
    W('en:w9:no-sooner-than', 'conjunction', 'no sooner … than', 'C1', 'не успел …, как', 'kaum …, da', [
      ex('[[No sooner]] had we sat down [[than]] the phone rang.', 'Не успели мы сесть, как зазвонил телефон.', 'Kaum hatten wir uns gesetzt, da klingelte das Telefon.'),
      ex('He had [[no sooner]] left [[than]] it began to snow.', 'Не успел он уйти, как пошёл снег.', 'Kaum war er gegangen, da begann es zu schneien.')
    ], [['no sooner said than done', 'сказано — сделано', 'gesagt, getan'], ['no sooner had I arrived than', 'не успел я приехать, как', 'kaum war ich angekommen, da'], ['no sooner than Monday', 'не раньше понедельника', 'frühestens am Montag']]),
    W('en:w9:according-to', 'preposition', 'according to', 'B1', 'согласно, по словам', 'laut, nach', [
      ex('[[According to]] the map, we’re nearly there.', 'Судя по карте, мы почти на месте.', 'Laut Karte sind wir fast da.'),
      ex('Everything went [[according to]] plan.', 'Всё прошло по плану.', 'Alles lief nach Plan.')
    ], [['according to plan', 'по плану', 'planmäßig'], ['according to experts', 'по мнению экспертов', 'laut Experten'], ['according to size', 'по размеру', 'nach Größe']]),
    W('en:w9:apart-from', 'preposition', 'apart from', 'B2', 'кроме, за исключением', 'abgesehen von, außer', [
      ex('[[Apart from]] the weather, the trip was perfect.', 'Если не считать погоды, поездка была идеальной.', 'Abgesehen vom Wetter war die Reise perfekt.'),
      ex('Nobody knew [[apart from]] me.', 'Никто, кроме меня, не знал.', 'Niemand außer mir wusste davon.')
    ], [['apart from that', 'помимо этого', 'abgesehen davon'], ['apart from anything else', 'помимо всего прочего', 'abgesehen von allem anderen'], ['quite apart from', 'не говоря уже о', 'ganz abgesehen von']]),
    W('en:w9:because-of', 'preposition', 'because of', 'B1', 'из-за', 'wegen', [
      ex('The match was cancelled [[because of]] the fog.', 'Матч отменили из-за тумана.', 'Das Spiel wurde wegen Nebels abgesagt.'),
      ex('I only stayed [[because of]] you.', 'Я остался только из-за тебя.', 'Ich bin nur deinetwegen geblieben.')
    ], [['because of this', 'из-за этого', 'deswegen'], ['partly because of', 'отчасти из-за', 'teilweise wegen'], ['just because of', 'просто из-за', 'nur wegen']]),
    W('en:w9:despite', 'preposition', 'despite', 'B2', 'несмотря на', 'trotz', [
      ex('[[Despite]] the cold, she wasn’t wearing a coat.', 'Несмотря на холод, она была без пальто.', 'Trotz der Kälte trug sie keinen Mantel.'),
      ex('[[Despite]] having no experience, he got the job.', 'Несмотря на отсутствие опыта, он получил работу.', 'Obwohl er keine Erfahrung hatte, bekam er die Stelle.')
    ], [['despite the fact that', 'несмотря на то, что', 'obwohl'], ['despite everything', 'несмотря ни на что', 'trotz allem'], ['despite this', 'несмотря на это', 'trotzdem']]),
    W('en:w9:due-to', 'preposition', 'due to', 'B2', 'из-за, вследствие', 'aufgrund, wegen', [
      ex('The delay was [[due to]] bad weather.', 'Задержка была вызвана плохой погодой.', 'Die Verspätung lag am schlechten Wetter.'),
      ex('[[Due to]] illness, the concert has been cancelled.', 'Из-за болезни концерт отменён.', 'Wegen Krankheit wurde das Konzert abgesagt.')
    ], [['due to the fact that', 'из-за того, что', 'aufgrund der Tatsache, dass'], ['due to lack of time', 'из-за нехватки времени', 'aus Zeitmangel'], ['be due to do', 'должен (по плану)', 'etwas tun sollen']]),
    W('en:w9:in-favour-of', 'preposition', 'in favour of', 'B2', 'за, в пользу', 'für, zugunsten', [
      ex('Are you [[in favour of]] the new law?', 'Ты за новый закон?', 'Bist du für das neue Gesetz?'),
      ex('He gave up meat [[in favour of]] fish.', 'Он отказался от мяса в пользу рыбы.', 'Er verzichtete auf Fleisch und isst stattdessen Fisch.')
    ], [['vote in favour of', 'голосовать за', 'stimmen für'], ['arguments in favour of', 'доводы в пользу', 'Argumente für'], ['decide in favour of', 'решить в пользу', 'sich entscheiden für']]),
    W('en:w9:in-spite-of', 'preposition', 'in spite of', 'B2', 'несмотря на', 'trotz', [
      ex('[[In spite of]] his fear, he jumped.', 'Несмотря на страх, он прыгнул.', 'Trotz seiner Angst sprang er.'),
      ex('She laughed [[in spite of]] herself.', 'Она невольно рассмеялась.', 'Sie musste gegen ihren Willen lachen.')
    ], [['in spite of everything', 'несмотря ни на что', 'trotz allem'], ['in spite of the rain', 'несмотря на дождь', 'trotz des Regens'], ['in spite of oneself', 'невольно', 'wider Willen']]),
    W('en:w9:in-terms-of', 'preposition', 'in terms of', 'B2', 'с точки зрения, в отношении', 'in Bezug auf, was … betrifft', [
      ex('[[In terms of]] price, it’s the best option.', 'По цене это лучший вариант.', 'Was den Preis betrifft, ist es die beste Option.'),
      ex('The two jobs are similar [[in terms of]] pay.', 'Эти две работы похожи по зарплате.', 'Die beiden Jobs ähneln sich in Bezug auf das Gehalt.')
    ], [['in terms of quality', 'по качеству', 'was die Qualität betrifft'], ['in terms of money', 'в денежном выражении', 'finanziell gesehen'], ['think in terms of', 'мыслить категориями', 'in Kategorien von … denken']]),
    W('en:w9:instead-of', 'preposition', 'instead of', 'B1', 'вместо', 'statt, anstelle von', [
      ex('Let’s walk [[instead of]] taking the bus.', 'Давай пройдёмся пешком, а не поедем на автобусе.', 'Gehen wir zu Fuß, statt den Bus zu nehmen.'),
      ex('I’d like rice [[instead of]] chips.', 'Я бы хотел рис вместо картошки фри.', 'Ich hätte gern Reis statt Pommes.')
    ], [['instead of that', 'вместо этого', 'stattdessen'], ['instead of me', 'вместо меня', 'an meiner Stelle'], ['instead of complaining', 'вместо того чтобы жаловаться', 'statt sich zu beschweren']]),
    W('en:w9:on-account-of', 'preposition', 'on account of', 'C1', 'из-за, по причине', 'wegen, aufgrund', [
      ex('The flight was delayed [[on account of]] the storm.', 'Рейс задержали из-за шторма.', 'Der Flug hatte wegen des Sturms Verspätung.'),
      ex('She doesn’t eat cheese [[on account of]] an allergy.', 'Она не ест сыр из-за аллергии.', 'Aufgrund einer Allergie isst sie keinen Käse.')
    ], [['on account of his age', 'из-за его возраста', 'wegen seines Alters'], ['on no account', 'ни в коем случае', 'auf keinen Fall'], ['on account of this', 'по этой причине', 'aus diesem Grund']]),
    W('en:w9:prior-to', 'preposition', 'prior to', 'C1', 'до, перед', 'vor', [
      ex('Please arrive an hour [[prior to]] departure.', 'Прибывайте за час до отправления.', 'Bitte kommen Sie eine Stunde vor der Abfahrt.'),
      ex('[[Prior to]] this job, she worked in a bank.', 'До этой работы она работала в банке.', 'Vor dieser Stelle arbeitete sie in einer Bank.')
    ], [['prior to departure', 'перед отправлением', 'vor der Abreise'], ['immediately prior to', 'непосредственно перед', 'unmittelbar vor'], ['prior to that', 'до этого', 'davor']]),
    W('en:w9:regardless-of', 'preposition', 'regardless of', 'B2', 'независимо от', 'ungeachtet, unabhängig von', [
      ex('Everyone can join, [[regardless of]] age.', 'Вступить может каждый, независимо от возраста.', 'Jeder kann mitmachen, unabhängig vom Alter.'),
      ex('She says what she thinks, [[regardless of]] the consequences.', 'Она говорит, что думает, не считаясь с последствиями.', 'Sie sagt, was sie denkt, ungeachtet der Folgen.')
    ], [['regardless of cost', 'независимо от стоимости', 'ungeachtet der Kosten'], ['regardless of whether', 'независимо от того, … ли', 'egal ob'], ['regardless of the weather', 'в любую погоду', 'bei jedem Wetter']]),
    W('en:w9:thanks-to', 'preposition', 'thanks to', 'B2', 'благодаря', 'dank', [
      ex('[[Thanks to]] you, we won.', 'Благодаря тебе мы победили.', 'Dank dir haben wir gewonnen.'),
      ex('The museum survived [[thanks to]] generous donations.', 'Музей выжил благодаря щедрым пожертвованиям.', 'Das Museum überlebte dank großzügiger Spenden.')
    ], [['thanks to your help', 'благодаря твоей помощи', 'dank deiner Hilfe'], ['no thanks to', 'без всякой помощи', 'ohne jede Hilfe von'], ['largely thanks to', 'во многом благодаря', 'vor allem dank']]),
    W('en:w9:with-regard-to', 'preposition', 'with regard to', 'C1', 'относительно, в отношении', 'bezüglich, hinsichtlich', [
      ex('I’m writing [[with regard to]] your advert.', 'Пишу по поводу вашего объявления.', 'Ich schreibe Ihnen bezüglich Ihrer Anzeige.'),
      ex('[[With regard to]] safety, nothing has changed.', 'В отношении безопасности ничего не изменилось.', 'Hinsichtlich der Sicherheit hat sich nichts geändert.')
    ], [['with regard to your letter', 'касательно вашего письма', 'bezüglich Ihres Schreibens'], ['questions with regard to', 'вопросы относительно', 'Fragen bezüglich'], ['with regard to the future', 'в отношении будущего', 'im Hinblick auf die Zukunft']])
  ] });

  // Cards that already existed with one example: a second one and collocations.
  GT.enrich({
    'en:considerable:adj:main': { examples: [ex('The repairs took a [[considerable]] amount of time.', 'Ремонт занял немало времени.', 'Die Reparatur nahm beträchtliche Zeit in Anspruch.')], colloc: col([['a considerable sum', 'значительная сумма', 'eine beträchtliche Summe'], ['considerable damage', 'значительный ущерб', 'erheblicher Schaden'], ['of considerable importance', 'весьма важный', 'von erheblicher Bedeutung']]) },
    'en:m3:essential': { examples: [ex('Good shoes are [[essential]] for this hike.', 'Для этого похода обязательно нужна хорошая обувь.', 'Gute Schuhe sind für diese Wanderung unerlässlich.')], colloc: col([['essential oils', 'эфирные масла', 'ätherische Öle'], ['absolutely essential', 'абсолютно необходимый', 'absolut notwendig'], ['an essential part of', 'неотъемлемая часть', 'ein wesentlicher Teil von']]) },
    'en:x27:valid': { examples: [ex('Is your passport still [[valid]]?', 'Твой паспорт ещё действителен?', 'Ist dein Pass noch gültig?')], colloc: col([['a valid ticket', 'действительный билет', 'eine gültige Fahrkarte'], ['a valid argument', 'веский довод', 'ein stichhaltiges Argument'], ['valid for a year', 'действителен год', 'ein Jahr gültig']]) },
    'en:d23:eventually': { examples: [ex('We [[eventually]] found the hotel at midnight.', 'В конце концов мы нашли отель в полночь.', 'Um Mitternacht fanden wir schließlich das Hotel.')], colloc: col([['eventually succeed', 'в итоге добиться успеха', 'schließlich Erfolg haben'], ['eventually agree', 'в конце концов согласиться', 'schließlich zustimmen'], ['eventually die out', 'со временем вымереть', 'irgendwann aussterben']]) },
    'en:d23:gradually': { examples: [ex('[[Gradually]] add the milk to the flour.', 'Постепенно влейте молоко в муку.', 'Die Milch nach und nach zum Mehl geben.')], colloc: col([['gradually increase', 'постепенно увеличивать', 'allmählich steigern'], ['gradually disappear', 'постепенно исчезать', 'allmählich verschwinden'], ['gradually realise', 'постепенно осознать', 'allmählich begreifen']]) },
    'en:w5:largely': { examples: [ex('The plan was [[largely]] successful.', 'План в основном удался.', 'Der Plan war weitgehend erfolgreich.')], colloc: col([['largely due to', 'в основном из-за', 'größtenteils aufgrund'], ['largely responsible', 'в значительной мере ответственный', 'hauptsächlich verantwortlich'], ['largely unchanged', 'почти не изменившийся', 'weitgehend unverändert']]) },
    'en:w5:merely': { examples: [ex('I [[merely]] asked a question.', 'Я всего лишь задал вопрос.', 'Ich habe lediglich eine Frage gestellt.')], colloc: col([['not merely', 'не просто', 'nicht nur'], ['merely suggest', 'лишь предложить', 'lediglich vorschlagen'], ['merely a matter of time', 'лишь вопрос времени', 'lediglich eine Frage der Zeit']]) },
    'en:d23:mostly': { examples: [ex('My friends are [[mostly]] teachers.', 'Мои друзья в основном учителя.', 'Meine Freunde sind größtenteils Lehrer.')], colloc: col([['mostly cloudy', 'преимущественно облачно', 'überwiegend bewölkt'], ['mostly because', 'главным образом потому что', 'vor allem weil'], ['mostly harmless', 'в основном безвредный', 'größtenteils harmlos']]) },
    'en:w5:supposedly': { examples: [ex('The house is [[supposedly]] haunted.', 'В доме якобы водятся привидения.', 'In dem Haus spukt es angeblich.')], colloc: col([['supposedly safe', 'якобы безопасный', 'angeblich sicher'], ['supposedly free', 'якобы бесплатный', 'angeblich kostenlos'], ['supposedly the best', 'якобы лучший', 'angeblich das Beste']]) },
    'en:w5:virtually': { examples: [ex('It’s [[virtually]] impossible to park here.', 'Припарковаться здесь практически невозможно.', 'Es ist so gut wie unmöglich, hier zu parken.')], colloc: col([['virtually impossible', 'практически невозможно', 'praktisch unmöglich'], ['virtually identical', 'практически одинаковый', 'praktisch identisch'], ['meet virtually', 'встретиться онлайн', 'sich virtuell treffen']]) },
    'en:w5:consequently': { examples: [ex('He missed the deadline and [[consequently]] lost the contract.', 'Он пропустил срок и поэтому потерял контракт.', 'Er versäumte die Frist und verlor infolgedessen den Auftrag.')], colloc: col([['and consequently', 'и следовательно', 'und folglich'], ['or, consequently', 'или, следовательно', 'oder folglich'], ['consequently, there is', 'следовательно, есть', 'folglich gibt es']]) },
    'en:m3:meanwhile': { examples: [ex('You make the tea. [[Meanwhile]], I’ll cut the cake.', 'Ты завари чай, а я пока порежу торт.', 'Mach du den Tee. Ich schneide inzwischen den Kuchen.')], colloc: col([['meanwhile, in London', 'тем временем в Лондоне', 'währenddessen in London'], ['meanwhile, back home', 'а тем временем дома', 'währenddessen zu Hause'], ['and meanwhile', 'а тем временем', 'und inzwischen']]) },
    'en:w6:whereas': { examples: [ex('He loves the city, [[whereas]] I prefer the country.', 'Он любит город, а я предпочитаю деревню.', 'Er liebt die Stadt, während ich das Land vorziehe.')], colloc: col([['whereas in fact', 'тогда как на самом деле', 'während in Wirklichkeit'], ['whereas before', 'тогда как раньше', 'während früher'], ['whereas others', 'тогда как другие', 'während andere']]) }
  });

  // Existing cards that belong to these topics too.
  [['en:w5:fierce', 'b2_core_describe'], ['en:w5:harsh', 'b2_core_describe'], ['en:w6:adequate', 'b2_core_judge'], ['en:telc26:angemessen', 'b2_core_judge'], ['en:considerable:adj:main', 'b2_core_judge'], ['en:w5:crucial', 'b2_core_judge'], ['en:m3:essential', 'b2_core_judge'], ['en:w5:inevitable', 'b2_core_judge'], ['en-b2r-mutual', 'b2_core_judge'], ['en:w5:obvious', 'b2_core_judge'], ['en:w6:prominent', 'b2_core_judge'], ['en:w5:reluctant', 'b2_core_judge'], ['en:w5:remarkable', 'b2_core_judge'], ['en:w5:sufficient', 'b2_core_judge'], ['en:w5:suitable', 'b2_core_judge'], ['en:w5:temporary', 'b2_core_judge'], ['en:w5:thorough', 'b2_core_judge'], ['en:w5:vague', 'b2_core_judge'], ['en:x27:valid', 'b2_core_judge'], ['en:d23:eventually', 'b2_core_adverbs'], ['en:d23:gradually', 'b2_core_adverbs'], ['en:w5:largely', 'b2_core_adverbs'], ['en:w5:merely', 'b2_core_adverbs'], ['en:d23:mostly', 'b2_core_adverbs'], ['en:w5:supposedly', 'b2_core_adverbs'], ['en:w5:virtually', 'b2_core_adverbs'], ['en:w5:consequently', 'b2_core_linking'], ['en:m3:meanwhile', 'b2_core_linking'], ['en:w6:whereas', 'b2_core_linking']].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
})();
