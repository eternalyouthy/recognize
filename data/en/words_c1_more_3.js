/* English words for B2–C1: every B2 topic brought up to about 50 cards. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(o, level, ru, de, e, note) {
    o.level = level; o.ru = ru; o.de = de; o.examples = [e];
    if (note) o.note = { ru: note[0], de: note[1] };
    return o;
  }
  function N(id, t, plural, level, ru, de, e, note) {
    var o = { id: id, pos: 'noun', t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, de, e, note);
  }
  function V(id, t, forms, level, ru, de, e, note) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, de, e, note);
  }
  function W(id, pos, t, level, ru, de, e, note) { return X({ id: id, pos: pos, t: t }, level, ru, de, e, note); }

  GT.register({ tab: 'words', topic: 'wellbeing', items: [
    N('en:w8:self-doubt', 'self-doubt', '', 'B2', 'неуверенность в себе', 'der Selbstzweifel',
      ex('Even famous actors suffer from [[self-doubt]].', 'Даже знаменитые актёры страдают от неуверенности в себе.', 'Selbst berühmte Schauspieler leiden unter Selbstzweifeln.')),
    N('en:w8:emotional-baggage', 'emotional baggage', '', 'B2', 'эмоциональный груз прошлого', 'die seelischen Altlasten',
      ex('He brought a lot of [[emotional baggage]] into the marriage.', 'Он принёс в брак немалый эмоциональный груз.', 'Er brachte viele seelische Altlasten in die Ehe mit.')),
    W('en:w8:on-edge', 'adj', 'on edge', 'B2', 'на взводе, на нервах', 'nervös, angespannt',
      ex('She’s been [[on edge]] all week because of the interview.', 'Из-за собеседования она всю неделю на взводе.', 'Wegen des Vorstellungsgesprächs ist sie schon die ganze Woche angespannt.')),
    W('en:w8:pent-up', 'adj', 'pent-up', 'B2', 'накопившийся, сдерживаемый', 'aufgestaut',
      ex('Boxing helps him get rid of his [[pent-up]] anger.', 'Бокс помогает ему выплеснуть накопившуюся злость.', 'Beim Boxen baut er seine aufgestaute Wut ab.')),
    N('en:w8:me-time', 'me time', '', 'B2', 'время для себя (разг.)', 'die Zeit für sich selbst (ugs.)',
      ex('A hot bath and a book: that’s my [[me time]].', 'Горячая ванна и книга — вот моё время для себя.', 'Ein heißes Bad und ein Buch – das ist meine Zeit für mich.'))
  ]});

  GT.register({ tab: 'words', topic: 'digital-life', items: [
    V('en:w8:unsubscribe', 'unsubscribe', ['unsubscribes', 'unsubscribed', 'unsubscribed'], 'B2', 'отписаться', 'abbestellen, sich abmelden',
      ex('I’ve [[unsubscribed]] from at least twenty newsletters.', 'Я отписался минимум от двадцати рассылок.', 'Ich habe mindestens zwanzig Newsletter abbestellt.')),
    N('en:w8:group-chat', 'group chat', 'group chats', 'B2', 'групповой чат', 'der Gruppenchat',
      ex('The family [[group chat]] is full of cat videos.', 'Семейный чат забит видео с котами.', 'Der Familien-Gruppenchat ist voller Katzenvideos.')),
    V('en:w8:mute', 'mute', ['mutes', 'muted', 'muted'], 'B2', 'отключить звук', 'stummschalten',
      ex('Could you [[mute]] yourself while you’re not talking?', 'Отключи, пожалуйста, микрофон, пока не говоришь.', 'Kannst du dich bitte stummschalten, wenn du nicht redest?')),
    V('en:w8:swipe', 'swipe', ['swipes', 'swiped', 'swiped'], 'B2', 'проводить пальцем по экрану', 'wischen',
      ex('[[Swipe]] left to delete the message.', 'Проведи влево, чтобы удалить сообщение.', 'Wisch nach links, um die Nachricht zu löschen.')),
    N('en:w8:subscription', 'subscription', 'subscriptions', 'B2', 'подписка', 'das Abonnement',
      ex('I forgot to cancel my [[subscription]] after the free trial.', 'Я забыл отменить подписку после пробного периода.', 'Ich habe vergessen, das Abo nach dem kostenlosen Probezeitraum zu kündigen.')),
    N('en:w8:doomscrolling', 'doomscrolling', '', 'B2', 'бесконечное чтение плохих новостей', 'das endlose Lesen schlechter Nachrichten, Doomscrolling',
      ex('Too much [[doomscrolling]] before bed ruins my sleep.', 'Если перед сном долго листать плохие новости, я плохо сплю.', 'Zu viel Doomscrolling vor dem Einschlafen raubt mir den Schlaf.')),
    N('en:w8:power-bank', 'power bank', 'power banks', 'B2', 'внешний аккумулятор', 'die Powerbank',
      ex('Take a [[power bank]] if you’re going to be out all day.', 'Возьми внешний аккумулятор, если уходишь на весь день.', 'Nimm eine Powerbank mit, wenn du den ganzen Tag unterwegs bist.'))
  ]});

  GT.register({ tab: 'words', topic: 'environment', items: [
    N('en:w8:food-waste', 'food waste', '', 'B2', 'пищевые отходы, выбрасывание еды', 'die Lebensmittelverschwendung',
      ex('Planning your meals cuts down on [[food waste]].', 'Если планировать меню, еды выбрасываешь меньше.', 'Wer seine Mahlzeiten plant, wirft weniger Lebensmittel weg.')),
    N('en:w8:endangered-species', 'endangered species', 'endangered species', 'B2', 'вымирающий вид', 'die bedrohte Art',
      ex('The red squirrel is now an [[endangered species]] in parts of Britain.', 'Рыжая белка теперь в некоторых районах Британии — вымирающий вид.', 'Das Rote Eichhörnchen ist in Teilen Großbritanniens inzwischen eine bedrohte Art.')),
    N('en:w8:rainforest', 'rainforest', 'rainforests', 'B2', 'тропический лес', 'der Regenwald',
      ex('An area of [[rainforest]] the size of a city was cleared.', 'Вырубили участок тропического леса размером с город.', 'Eine Regenwaldfläche von der Größe einer Stadt wurde gerodet.')),
    N('en:w8:recycling-bin', 'recycling bin', 'recycling bins', 'B2', 'контейнер для вторсырья', 'die Wertstofftonne',
      ex('The [[recycling bins]] are emptied every other Tuesday.', 'Контейнеры для вторсырья опорожняют раз в две недели по вторникам.', 'Die Wertstofftonnen werden jeden zweiten Dienstag geleert.')),
    N('en:w8:smog', 'smog', '', 'B2', 'смог', 'der Smog',
      ex('The [[smog]] was so thick that schools stayed closed.', 'Смог был таким густым, что школы не открылись.', 'Der Smog war so dicht, dass die Schulen geschlossen blieben.')),
    N('en:w8:conservationist', 'conservationist', 'conservationists', 'B2', 'защитник природы', 'der Naturschützer',
      ex('[[Conservationists]] are bringing beavers back to the river.', 'Защитники природы возвращают в реку бобров.', 'Naturschützer siedeln am Fluss wieder Biber an.')),
    N('en:w8:water-shortage', 'water shortage', 'water shortages', 'B2', 'нехватка воды', 'die Wasserknappheit',
      ex('A dry winter led to a [[water shortage]] in July.', 'Сухая зима привела к нехватке воды в июле.', 'Ein trockener Winter führte im Juli zu Wasserknappheit.')),
    W('en:w8:plastic-free', 'adj', 'plastic-free', 'B2', 'без пластика', 'plastikfrei',
      ex('The shop sells [[plastic-free]] toothbrushes.', 'В магазине продаются зубные щётки без пластика.', 'Der Laden verkauft plastikfreie Zahnbürsten.'))
  ]});

  GT.register({ tab: 'words', topic: 'economy', items: [
    N('en:w8:price-hike', 'price hike', 'price hikes', 'B2', 'резкое повышение цен', 'die (starke) Preiserhöhung',
      ex('Passengers are angry about the latest [[price hike]].', 'Пассажиры возмущены последним подорожанием.', 'Die Fahrgäste ärgern sich über die jüngste Preiserhöhung.')),
    N('en:w8:consumer-spending', 'consumer spending', '', 'B2', 'потребительские расходы', 'die Konsumausgaben',
      ex('[[Consumer spending]] always rises before Christmas.', 'Перед Рождеством потребительские расходы всегда растут.', 'Vor Weihnachten steigen die Konsumausgaben immer.')),
    N('en:w8:tax-cut', 'tax cut', 'tax cuts', 'B2', 'снижение налогов', 'die Steuersenkung',
      ex('The [[tax cut]] mainly helped people who were already rich.', 'От снижения налогов выиграли в основном те, кто и так богат.', 'Von der Steuersenkung profitierten vor allem die, die ohnehin schon reich waren.')),
    N('en:w8:household-budget', 'household budget', 'household budgets', 'B2', 'семейный бюджет', 'das Haushaltsbudget',
      ex('Heating takes up a third of our [[household budget]].', 'Отопление съедает треть нашего семейного бюджета.', 'Das Heizen verschlingt ein Drittel unseres Haushaltsbudgets.')),
    N('en:w8:bargain-hunter', 'bargain hunter', 'bargain hunters', 'B2', 'охотник за скидками', 'der Schnäppchenjäger',
      ex('[[Bargain hunters]] were queuing outside before dawn.', 'Охотники за скидками стояли в очереди ещё до рассвета.', 'Schnäppchenjäger standen schon vor Sonnenaufgang Schlange.'))
  ]});

  GT.register({ tab: 'words', topic: 'society-politics', items: [
    N('en:w8:polling-station', 'polling station', 'polling stations', 'B2', 'избирательный участок', 'das Wahllokal',
      ex('The primary school is used as a [[polling station]].', 'Начальную школу используют как избирательный участок.', 'Die Grundschule dient als Wahllokal.')),
    N('en:w8:voluntary-work', 'voluntary work', '', 'B2', 'волонтёрская работа', 'die ehrenamtliche Arbeit',
      ex('She does [[voluntary work]] at an animal shelter.', 'Она волонтёрит в приюте для животных.', 'Sie arbeitet ehrenamtlich in einem Tierheim.')),
    N('en:w8:public-outcry', 'public outcry', 'public outcries', 'B2', 'общественное возмущение', 'der öffentliche Aufschrei',
      ex('The plan was dropped after a [[public outcry]].', 'После волны возмущения от плана отказались.', 'Nach einem öffentlichen Aufschrei wurde der Plan fallen gelassen.')),
    N('en:w8:coalition-government', 'coalition government', 'coalition governments', 'B2', 'коалиционное правительство', 'die Koalitionsregierung',
      ex('A [[coalition government]] has to live with compromises.', 'Коалиционному правительству приходится жить компромиссами.', 'Eine Koalitionsregierung muss mit Kompromissen leben.')),
    N('en:w8:backbencher', 'backbencher', 'backbenchers', 'B2', 'рядовой депутат (в Британии)', 'der Hinterbänkler',
      ex('A handful of [[backbenchers]] voted against their own party.', 'Несколько рядовых депутатов проголосовали против собственной партии.', 'Eine Handvoll Hinterbänkler stimmte gegen die eigene Partei.')),
    N('en:w8:swing-voter', 'swing voter', 'swing voters', 'B2', 'колеблющийся избиратель', 'der Wechselwähler',
      ex('Both parties are fighting for the same few [[swing voters]].', 'Обе партии борются за одних и тех же немногих колеблющихся избирателей.', 'Beide Parteien kämpfen um dieselben wenigen Wechselwähler.'), ['В британском английском чаще говорят floating voter.', 'Im britischen Englisch häufiger: floating voter.'])
  ]});

  GT.register({ tab: 'words', topic: 'education', items: [
    N('en:w8:tuition-fees', 'tuition fees', 'tuition fees', 'B2', 'плата за обучение', 'die Studiengebühren',
      ex('[[Tuition fees]] have trebled since her brother went to university.', 'С тех пор как её брат поступил в университет, плата за обучение выросла втрое.', 'Seit ihr Bruder zu studieren begann, haben sich die Studiengebühren verdreifacht.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w8:coursework', 'coursework', '', 'B2', 'письменные работы в течение курса', 'die schriftlichen Arbeiten während des Kurses',
      ex('Forty per cent of the mark comes from [[coursework]].', 'Сорок процентов оценки дают работы в течение года.', 'Vierzig Prozent der Note ergeben sich aus den Arbeiten während des Schuljahres.')),
    N('en:w8:mock-exam', 'mock exam', 'mock exams', 'B2', 'пробный экзамен', 'die Probeprüfung',
      ex('I failed the [[mock exam]] but passed the real one.', 'Пробный экзамен я завалил, а настоящий сдал.', 'Bei der Probeprüfung bin ich durchgefallen, die echte habe ich bestanden.')),
    N('en:w8:detention', 'detention', 'detentions', 'B2', 'оставление после уроков (наказание)', 'das Nachsitzen',
      ex('He got a [[detention]] for texting in class.', 'За переписку на уроке его оставили после занятий.', 'Weil er im Unterricht getextet hat, musste er nachsitzen.')),
    N('en:w8:boarding-school', 'boarding school', 'boarding schools', 'B2', 'школа-интернат', 'das Internat',
      ex('She was sent to [[boarding school]] at the age of eleven.', 'В одиннадцать лет её отправили в школу-интернат.', 'Mit elf Jahren kam sie aufs Internat.')),
    N('en:w8:student-loan', 'student loan', 'student loans', 'B2', 'студенческий кредит', 'das Studiendarlehen',
      ex('He’ll be paying off his [[student loan]] until he’s fifty.', 'Он будет выплачивать студенческий кредит до пятидесяти лет.', 'Er wird sein Studiendarlehen abbezahlen, bis er fünfzig ist.')),
    N('en:w8:late-bloomer', 'late bloomer', 'late bloomers', 'B2', 'тот, кто раскрылся поздно', 'der Spätzünder',
      ex('Don’t worry about his marks. He’s a [[late bloomer]].', 'Не переживай из-за его оценок. Он раскроется позже.', 'Mach dir wegen seiner Noten keine Sorgen. Er ist ein Spätzünder.')),
    N('en:w8:supply-teacher', 'supply teacher', 'supply teachers', 'B2', 'учитель на замене', 'die Vertretungslehrkraft',
      ex('We had a different [[supply teacher]] every week.', 'Каждую неделю у нас был новый учитель на замене.', 'Jede Woche hatten wir eine andere Vertretungslehrkraft.')),
    N('en:w8:vocational-training', 'vocational training', '', 'B2', 'профессиональное обучение', 'die Berufsausbildung',
      ex('[[Vocational training]] often leads straight to a job.', 'Профессиональное обучение часто сразу даёт работу.', 'Eine Berufsausbildung führt oft direkt zu einem Arbeitsplatz.')),
    N('en:w8:undergraduate', 'undergraduate', 'undergraduates', 'B2', 'студент бакалавриата', 'der Bachelorstudent',
      ex('As an [[undergraduate]] he lived on beans on toast.', 'Студентом он питался тостами с фасолью.', 'Als Bachelorstudent lebte er von Bohnen auf Toast.')),
    N('en:w8:catchment-area', 'catchment area', 'catchment areas', 'B2', 'район, приписанный к школе', 'das Einzugsgebiet',
      ex('They moved to be in the [[catchment area]] of a better school.', 'Они переехали, чтобы попасть в район школы получше.', 'Sie sind umgezogen, um im Einzugsgebiet einer besseren Schule zu wohnen.')),
    V('en:w8:skive', 'skive', ['skives', 'skived', 'skived'], 'B2', 'прогуливать (разг., брит.)', 'schwänzen (ugs., brit.)',
      ex('We used to [[skive]] PE and go to the park.', 'Мы прогуливали физкультуру и ходили в парк.', 'Wir haben früher Sport geschwänzt und sind in den Park gegangen.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_housing', items: [
    N('en:w8:letting-agent', 'letting agent', 'letting agents', 'B2', 'агент по аренде', 'der Mietmakler',
      ex('The [[letting agent]] wants five weeks’ rent as a deposit.', 'Агент по аренде требует залог в размере арендной платы за пять недель.', 'Der Mietmakler verlangt fünf Wochenmieten Kaution.')),
    N('en:w8:spare-room', 'spare room', 'spare rooms', 'B2', 'гостевая, свободная комната', 'das Gästezimmer',
      ex('You can always stay in our [[spare room]].', 'Ты всегда можешь остановиться у нас в гостевой.', 'Du kannst jederzeit in unserem Gästezimmer übernachten.')),
    N('en:w8:housewarming', 'housewarming', 'housewarmings', 'B2', 'новоселье', 'die Einweihungsparty',
      ex('We’re having a [[housewarming]] on Saturday. Bring a chair!', 'В субботу у нас новоселье. Стул приноси с собой!', 'Am Samstag feiern wir Einweihung. Bring einen Stuhl mit!')),
    N('en:w8:storage-space', 'storage space', '', 'B2', 'место для хранения вещей', 'der Stauraum',
      ex('The flat is lovely, but there’s no [[storage space]].', 'Квартира чудесная, но вещи хранить негде.', 'Die Wohnung ist schön, aber es gibt keinen Stauraum.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_relationships', items: [
    N('en:w8:long-distance-relationship', 'long-distance relationship', 'long-distance relationships', 'B2', 'отношения на расстоянии', 'die Fernbeziehung',
      ex('Their [[long-distance relationship]] survived three years and two time zones.', 'Их отношения на расстоянии выдержали три года и разницу часовых поясов.', 'Ihre Fernbeziehung überstand drei Jahre und zwei Zeitzonen.')),
    N('en:w8:blind-date', 'blind date', 'blind dates', 'B2', 'свидание вслепую', 'das Blind Date',
      ex('They met on a [[blind date]] arranged by his sister.', 'Они познакомились на свидании вслепую, которое устроила его сестра.', 'Sie lernten sich bei einem Blind Date kennen, das seine Schwester eingefädelt hatte.')),
    N('en:w8:best-man', 'best man', 'best men', 'B2', 'шафер, свидетель жениха', 'der Trauzeuge (des Bräutigams)',
      ex('The [[best man]] lost the rings on the way to church.', 'По дороге в церковь шафер потерял кольца.', 'Der Trauzeuge verlor auf dem Weg zur Kirche die Ringe.')),
    N('en:w8:bridesmaid', 'bridesmaid', 'bridesmaids', 'B2', 'подружка невесты', 'die Brautjungfer',
      ex('All three [[bridesmaids]] were wearing yellow.', 'Все три подружки невесты были в жёлтом.', 'Alle drei Brautjungfern trugen Gelb.')),
    N('en:w8:mutual-friend', 'mutual friend', 'mutual friends', 'B2', 'общий друг', 'der gemeinsame Freund',
      ex('We found each other again through a [[mutual friend]].', 'Мы снова нашли друг друга через общего друга.', 'Über einen gemeinsamen Freund haben wir uns wiedergefunden.')),
    N('en:w8:heart-to-heart', 'heart-to-heart', 'heart-to-hearts', 'B2', 'разговор по душам', 'das Gespräch von Herz zu Herz',
      ex('Mum and I had a long [[heart-to-heart]] last night.', 'Вчера вечером мы с мамой долго говорили по душам.', 'Gestern Abend hatten Mama und ich ein langes Gespräch von Herz zu Herz.')),
    N('en:w8:silent-treatment', 'silent treatment', '', 'B2', 'игнорирование, демонстративное молчание', 'das demonstrative Anschweigen',
      ex('He’s been giving me the [[silent treatment]] since Sunday.', 'С воскресенья он со мной демонстративно не разговаривает.', 'Seit Sonntag schweigt er mich demonstrativ an.')),
    N('en:w8:newlyweds', 'newlyweds', 'newlyweds', 'B2', 'молодожёны', 'die Frischvermählten',
      ex('The [[newlyweds]] left for Greece the next morning.', 'На следующее утро молодожёны уехали в Грецию.', 'Die Frischvermählten reisten am nächsten Morgen nach Griechenland ab.')),
    N('en:w8:crush', 'crush', 'crushes', 'B2', 'влюблённость, увлечение кем-то (разг.)', 'die Schwärmerei, der Schwarm (ugs.)',
      ex('I had a huge [[crush]] on my French teacher.', 'Я был по уши влюблён в учительницу французского.', 'Ich war total in meine Französischlehrerin verknallt.')),
    V('en:w8:flirt', 'flirt', ['flirts', 'flirted', 'flirted'], 'B2', 'флиртовать', 'flirten',
      ex('He [[flirts]] with every waitress he meets.', 'Он флиртует с каждой официанткой.', 'Er flirtet mit jeder Kellnerin.')),
    W('en:w8:affectionate', 'adj', 'affectionate', 'B2', 'ласковый, нежный', 'liebevoll, zärtlich',
      ex('She’s not very [[affectionate]], but she’s always there for you.', 'Она не слишком ласковая, но на неё всегда можно положиться.', 'Sie ist nicht besonders zärtlich, aber immer für einen da.')),
    N('en:w8:quality-time', 'quality time', '', 'B2', 'время, целиком посвящённое близким', 'die bewusst gemeinsam verbrachte Zeit',
      ex('On Sundays we turn off our phones and spend [[quality time]] together.', 'По воскресеньям мы отключаем телефоны и проводим время друг с другом.', 'Sonntags schalten wir die Handys aus und nehmen uns bewusst Zeit füreinander.')),
    V('en:w8:tie-the-knot', 'tie the knot', ['ties the knot', 'tied the knot', 'tied the knot'], 'B2', 'пожениться (разг.)', 'heiraten, sich trauen lassen (ugs.)',
      ex('After ten years together they finally [[tied the knot]].', 'Прожив вместе десять лет, они наконец поженились.', 'Nach zehn gemeinsamen Jahren haben sie endlich geheiratet.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_science', items: [
    N('en:w8:magnet', 'magnet', 'magnets', 'B2', 'магнит', 'der Magnet',
      ex('The [[magnet]] is strong enough to lift a car.', 'Этот магнит может поднять автомобиль.', 'Der Magnet ist stark genug, um ein Auto zu heben.')),
    N('en:w8:test-tube', 'test tube', 'test tubes', 'B2', 'пробирка', 'das Reagenzglas',
      ex('She held the [[test tube]] up to the light.', 'Она поднесла пробирку к свету.', 'Sie hielt das Reagenzglas gegen das Licht.')),
    W('en:w8:state-of-the-art', 'adj', 'state-of-the-art', 'B2', 'новейший, по последнему слову техники', 'hochmodern',
      ex('The hospital has a [[state-of-the-art]] scanner.', 'В больнице стоит новейший сканер.', 'Das Krankenhaus hat einen hochmodernen Scanner.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_rights', items: [
    V('en:w8:expire', 'expire', ['expires', 'expired', 'expired'], 'B2', 'истекать (о сроке)', 'ablaufen',
      ex('My passport [[expires]] in March.', 'Срок действия моего паспорта истекает в марте.', 'Mein Pass läuft im März ab.')),
    N('en:w8:burden-of-proof', 'burden of proof', '', 'B2', 'бремя доказывания', 'die Beweislast',
      ex('The [[burden of proof]] lies with the prosecution.', 'Бремя доказывания лежит на обвинении.', 'Die Beweislast liegt bei der Anklage.')),
    N('en:w8:parental-consent', 'parental consent', '', 'B2', 'согласие родителей', 'die Einwilligung der Eltern',
      ex('Under-16s need [[parental consent]] to take part.', 'Тем, кому нет шестнадцати, для участия нужно согласие родителей.', 'Unter 16 braucht man zur Teilnahme die Einwilligung der Eltern.')),
    W('en:w8:statutory', 'adj', 'statutory', 'B2', 'установленный законом', 'gesetzlich (vorgeschrieben)',
      ex('If the goods are faulty, you have a [[statutory]] right to a refund.', 'Если товар бракованный, по закону у вас есть право на возврат денег.', 'Bei fehlerhafter Ware haben Sie einen gesetzlichen Anspruch auf Rückerstattung.')),
    W('en:w8:under-oath', 'adv', 'under oath', 'B2', 'под присягой', 'unter Eid',
      ex('She repeated the statement [[under oath]].', 'Она повторила показания под присягой.', 'Sie wiederholte die Aussage unter Eid.')),
    N('en:w8:waiver', 'waiver', 'waivers', 'B2', 'отказ от претензий (документ)', 'die Verzichtserklärung',
      ex('Everyone has to sign a [[waiver]] before the jump.', 'Перед прыжком все подписывают отказ от претензий.', 'Vor dem Sprung müssen alle eine Verzichtserklärung unterschreiben.')),
    N('en:w8:eviction-notice', 'eviction notice', 'eviction notices', 'B2', 'уведомление о выселении', 'der Räumungsbescheid',
      ex('The [[eviction notice]] gave them two weeks to leave.', 'Согласно уведомлению о выселении, на выезд им дали две недели.', 'Laut Räumungsbescheid hatten sie zwei Wochen Zeit, um auszuziehen.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_health', items: [
    W('en:w8:dehydrated', 'adj', 'dehydrated', 'B2', 'обезвоженный', 'dehydriert',
      ex('Drink something! You’re probably [[dehydrated]].', 'Попей чего-нибудь! У тебя, наверное, обезвоживание.', 'Trink etwas! Du bist wahrscheinlich dehydriert.')),
    W('en:w8:lightheaded', 'adj', 'lightheaded', 'B2', 'с лёгким головокружением', 'benommen, schwindelig',
      ex('I stood up too quickly and felt [[lightheaded]].', 'Я слишком резко встал, и у меня закружилась голова.', 'Ich bin zu schnell aufgestanden und mir wurde schwindelig.')),
    N('en:w8:runny-nose', 'runny nose', 'runny noses', 'B2', 'насморк', 'die laufende Nase',
      ex('It’s only a [[runny nose]], not the flu.', 'Это просто насморк, а не грипп.', 'Das ist nur eine laufende Nase, keine Grippe.')),
    N('en:w8:flare-up', 'flare-up', 'flare-ups', 'B2', 'обострение', 'der (Krankheits-)Schub',
      ex('Stress can cause a [[flare-up]] of eczema.', 'Стресс может вызвать обострение экземы.', 'Stress kann einen Ekzemschub auslösen.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_culture', items: [
    N('en:w8:guided-tour', 'guided tour', 'guided tours', 'B2', 'экскурсия с гидом', 'die Führung',
      ex('The [[guided tour]] of the castle takes an hour.', 'Экскурсия по замку длится час.', 'Die Führung durch das Schloss dauert eine Stunde.')),
    N('en:w8:opening-night', 'opening night', 'opening nights', 'B2', 'премьера, вечер премьеры', 'der Premierenabend',
      ex('The lead actor forgot his lines on [[opening night]].', 'На премьере исполнитель главной роли забыл текст.', 'Am Premierenabend vergaß der Hauptdarsteller seinen Text.')),
    N('en:w8:pub-quiz', 'pub quiz', 'pub quizzes', 'B2', 'викторина в пабе', 'das Kneipenquiz',
      ex('Our team came last in the [[pub quiz]] again.', 'Наша команда опять заняла последнее место в викторине.', 'Unser Team wurde beim Kneipenquiz mal wieder Letzter.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_concepts', items: [
    N('en:w8:knock-on-effect', 'knock-on effect', 'knock-on effects', 'B2', 'цепной эффект, косвенное последствие', 'die Folgewirkung',
      ex('The strike had a [[knock-on effect]] on the whole region.', 'Забастовка косвенно ударила по всему региону.', 'Der Streik hatte Folgewirkungen für die ganze Region.')),
    N('en:w8:stumbling-block', 'stumbling block', 'stumbling blocks', 'B2', 'камень преткновения', 'der Stolperstein, das Hindernis',
      ex('Money is still the main [[stumbling block]].', 'Главный камень преткновения — по-прежнему деньги.', 'Geld ist nach wie vor das größte Hindernis.')),
    N('en:w8:driving-force', 'driving force', 'driving forces', 'B2', 'движущая сила', 'die treibende Kraft',
      ex('She’s the [[driving force]] behind the project.', 'Она — движущая сила проекта.', 'Sie ist die treibende Kraft hinter dem Projekt.')),
    N('en:w8:worst-case-scenario', 'worst-case scenario', 'worst-case scenarios', 'B2', 'наихудший вариант', 'der schlimmste Fall',
      ex('In the [[worst-case scenario]], we lose a week.', 'В худшем случае мы потеряем неделю.', 'Im schlimmsten Fall verlieren wir eine Woche.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_sport', items: [
    N('en:w8:penalty-shoot-out', 'penalty shoot-out', 'penalty shoot-outs', 'B2', 'серия пенальти', 'das Elfmeterschießen',
      ex('I can’t watch [[penalty shoot-outs]]. My nerves won’t take it.', 'Серии пенальти я смотреть не могу, нервы не выдерживают.', 'Elfmeterschießen kann ich nicht anschauen, das halten meine Nerven nicht aus.')),
    N('en:w8:extra-time', 'extra time', '', 'B2', 'дополнительное время', 'die Verlängerung',
      ex('The winning goal came in [[extra time]].', 'Победный гол забили в дополнительное время.', 'Das Siegtor fiel in der Verlängerung.')),
    N('en:w8:half-time', 'half-time', '', 'B2', 'перерыв между таймами', 'die Halbzeitpause',
      ex('At [[half-time]] we were three goals down.', 'К перерыву мы проигрывали три гола.', 'Zur Halbzeit lagen wir drei Tore zurück.')),
    N('en:w8:own-goal', 'own goal', 'own goals', 'B2', 'автогол', 'das Eigentor',
      ex('The defender scored an unlucky [[own goal]].', 'Защитник забил обидный автогол.', 'Dem Verteidiger unterlief ein unglückliches Eigentor.')),
    N('en:w8:league-table', 'league table', 'league tables', 'B2', 'турнирная таблица', 'die (Liga-)Tabelle',
      ex('We’re second from bottom in the [[league table]].', 'В турнирной таблице мы предпоследние.', 'In der Tabelle sind wir Vorletzter.')),
    N('en:w8:trophy', 'trophy', 'trophies', 'B2', 'трофей, кубок', 'die Trophäe, der Pokal',
      ex('The [[trophy]] stands on top of his fridge.', 'Кубок стоит у него на холодильнике.', 'Der Pokal steht bei ihm auf dem Kühlschrank.')),
    N('en:w8:medal', 'medal', 'medals', 'B1', 'медаль', 'die Medaille',
      ex('She missed the bronze [[medal]] by a tenth of a second.', 'До бронзовой медали ей не хватило одной десятой секунды.', 'Sie verpasste die Bronzemedaille um eine Zehntelsekunde.')),
    N('en:w8:striker', 'striker', 'strikers', 'B2', 'нападающий', 'der Stürmer',
      ex('The new [[striker]] hasn’t scored since August.', 'Новый нападающий не забивал с августа.', 'Der neue Stürmer hat seit August nicht mehr getroffen.')),
    N('en:w8:defender', 'defender', 'defenders', 'B2', 'защитник', 'der Verteidiger',
      ex('He ran past two [[defenders]] and shot.', 'Он обошёл двух защитников и пробил.', 'Er ließ zwei Verteidiger stehen und schoss.')),
    W('en:w8:offside', 'adj', 'offside', 'B2', 'в офсайде', 'im Abseits',
      ex('The goal didn’t count because he was [[offside]].', 'Гол не засчитали, потому что он был в офсайде.', 'Das Tor zählte nicht, weil er im Abseits stand.')),
    N('en:w8:runner-up', 'runner-up', 'runners-up', 'B2', 'занявший второе место', 'der Zweitplatzierte',
      ex('The [[runner-up]] gets five hundred pounds.', 'Занявший второе место получает пятьсот фунтов.', 'Der Zweitplatzierte bekommt fünfhundert Pfund.')),
    N('en:w8:quarter-final', 'quarter-final', 'quarter-finals', 'B2', 'четвертьфинал', 'das Viertelfinale',
      ex('They were knocked out in the [[quarter-final]].', 'Они вылетели в четвертьфинале.', 'Sie sind im Viertelfinale ausgeschieden.')),
    N('en:w8:dressing-room', 'dressing room', 'dressing rooms', 'B2', 'раздевалка (команды)', 'die Umkleidekabine',
      ex('There was total silence in the [[dressing room]] after the match.', 'После матча в раздевалке стояла полная тишина.', 'Nach dem Spiel herrschte in der Kabine absolute Stille.')),
    N('en:w8:team-spirit', 'team spirit', '', 'B2', 'командный дух', 'der Teamgeist',
      ex('What we lack in talent we make up for in [[team spirit]].', 'Нехватку таланта мы восполняем командным духом.', 'Was uns an Talent fehlt, machen wir durch Teamgeist wett.')),
    N('en:w8:opponent', 'opponent', 'opponents', 'B2', 'соперник', 'der Gegner',
      ex('Never underestimate your [[opponent]].', 'Никогда не недооценивай соперника.', 'Unterschätze nie deinen Gegner.')),
    N('en:w8:comeback', 'comeback', 'comebacks', 'B2', 'возвращение; камбэк', 'das Comeback',
      ex('After two years out she made a brilliant [[comeback]].', 'После двухлетнего перерыва она блестяще вернулась.', 'Nach zwei Jahren Pause gelang ihr ein glänzendes Comeback.')),
    N('en:w8:cramp', 'cramp', 'cramps', 'B2', 'судорога', 'der Krampf',
      ex('I got [[cramp]] in my leg halfway across the lake.', 'На середине озера мне свело ногу.', 'Mitten auf dem See bekam ich einen Krampf im Bein.'), ['В британском английском часто без артикля: get cramp.', 'Im britischen Englisch oft ohne Artikel: get cramp.']),
    N('en:w8:lap', 'lap', 'laps', 'B2', 'круг (дистанции)', 'die Runde',
      ex('He fell on the last [[lap]].', 'Он упал на последнем круге.', 'Er stürzte in der letzten Runde.')),
    N('en:w8:false-start', 'false start', 'false starts', 'B2', 'фальстарт', 'der Fehlstart',
      ex('One more [[false start]] and you’re out.', 'Ещё один фальстарт — и ты дисквалифицирован.', 'Noch ein Fehlstart und du bist raus.')),
    N('en:w8:breaststroke', 'breaststroke', '', 'B2', 'брасс', 'das Brustschwimmen',
      ex('I can only do [[breaststroke]].', 'Я умею плавать только брассом.', 'Ich kann nur Brustschwimmen.')),
    N('en:w8:lifeguard', 'lifeguard', 'lifeguards', 'B2', 'спасатель (на воде)', 'der Rettungsschwimmer',
      ex('The [[lifeguard]] blew his whistle at the boys.', 'Спасатель засвистел мальчишкам.', 'Der Rettungsschwimmer pfiff die Jungen zurück.')),
    N('en:w8:season-ticket', 'season ticket', 'season tickets', 'B2', 'абонемент; сезонный билет', 'die Dauerkarte',
      ex('My dad’s had a [[season ticket]] for forty years.', 'У моего отца абонемент уже сорок лет.', 'Mein Vater hat seit vierzig Jahren eine Dauerkarte.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_cooking', items: [
    N('en:w8:sieve', 'sieve', 'sieves', 'B2', 'сито', 'das Sieb',
      ex('Put the flour through a [[sieve]] first.', 'Сначала просейте муку через сито.', 'Geben Sie das Mehl zuerst durch ein Sieb.')),
    N('en:w8:grater', 'grater', 'graters', 'B2', 'тёрка', 'die Reibe',
      ex('I cut my thumb on the cheese [[grater]].', 'Я порезал большой палец о тёрку для сыра.', 'Ich habe mir an der Käsereibe den Daumen aufgeschnitten.')),
    N('en:w8:rolling-pin', 'rolling pin', 'rolling pins', 'B2', 'скалка', 'das Nudelholz',
      ex('If you haven’t got a [[rolling pin]], use a bottle.', 'Если скалки нет, возьми бутылку.', 'Wenn du kein Nudelholz hast, nimm eine Flasche.')),
    N('en:w8:tin-opener', 'tin opener', 'tin openers', 'B2', 'консервный нож', 'der Dosenöffner',
      ex('We had six tins of beans and no [[tin opener]].', 'У нас было шесть банок фасоли и ни одного консервного ножа.', 'Wir hatten sechs Dosen Bohnen und keinen Dosenöffner.')),
    V('en:w8:bring-to-the-boil', 'bring to the boil', ['brings to the boil', 'brought to the boil', 'brought to the boil'], 'B2', 'довести до кипения', 'zum Kochen bringen',
      ex('[[Bring]] the soup [[to the boil]], then turn down the heat.', 'Доведите суп до кипения и убавьте огонь.', 'Die Suppe zum Kochen bringen, dann die Hitze reduzieren.')),
    V('en:w8:deep-fry', 'deep-fry', ['deep-fries', 'deep-fried', 'deep-fried'], 'B2', 'жарить во фритюре', 'frittieren',
      ex('In Scotland people even [[deep-fry]] chocolate bars.', 'В Шотландии во фритюре жарят даже шоколадные батончики.', 'In Schottland frittiert man sogar Schokoriegel.')),
    N('en:w8:tablespoon', 'tablespoon', 'tablespoons', 'B2', 'столовая ложка', 'der Esslöffel',
      ex('Add two [[tablespoons]] of honey.', 'Добавьте две столовые ложки мёда.', 'Zwei Esslöffel Honig dazugeben.')),
    N('en:w8:baking-powder', 'baking powder', '', 'B2', 'разрыхлитель', 'das Backpulver',
      ex('I forgot the [[baking powder]], so the cake is flat.', 'Я забыл разрыхлитель, поэтому пирог не поднялся.', 'Ich habe das Backpulver vergessen, deshalb ist der Kuchen flach.')),
    W('en:w8:crunchy', 'adj', 'crunchy', 'B2', 'хрустящий (морковь, гранола)', 'knackig, knusprig',
      ex('I like my vegetables [[crunchy]].', 'Я люблю, когда овощи хрустят.', 'Ich mag mein Gemüse knackig.')),
    W('en:w8:soggy', 'adj', 'soggy', 'B2', 'размокший, раскисший', 'matschig, durchgeweicht',
      ex('Nobody likes a [[soggy]] sandwich.', 'Никто не любит размокшие бутерброды.', 'Niemand mag durchgeweichte Sandwiches.')),
    W('en:w8:tough', 'adj', 'tough', 'B2', 'жёсткий (о мясе)', 'zäh',
      ex('The steak was as [[tough]] as old boots.', 'Стейк был жёсткий, как подошва.', 'Das Steak war zäh wie eine Schuhsohle.')),
    W('en:w8:stale', 'adj', 'stale', 'B2', 'чёрствый, несвежий', 'altbacken',
      ex('You can make a great pudding from [[stale]] bread.', 'Из чёрствого хлеба получается отличный пудинг.', 'Aus altbackenem Brot lässt sich ein toller Auflauf machen.')),
    W('en:w8:from-scratch', 'adv', 'from scratch', 'B2', 'с нуля, без полуфабрикатов', 'von Grund auf, selbst (gemacht)',
      ex('She makes her pasta [[from scratch]].', 'Макароны она делает сама с нуля.', 'Sie macht ihre Nudeln komplett selbst.')),
    N('en:w8:ready-meal', 'ready meal', 'ready meals', 'B2', 'готовая еда, полуфабрикат', 'das Fertiggericht',
      ex('On late shifts I live on [[ready meals]].', 'Когда у меня поздние смены, я питаюсь готовой едой.', 'Wenn ich Spätschicht habe, lebe ich von Fertiggerichten.')),
    N('en:w8:filling', 'filling', 'fillings', 'B2', 'начинка', 'die Füllung',
      ex('What’s the [[filling]] in these dumplings?', 'Какая начинка в этих пельменях?', 'Womit sind diese Teigtaschen gefüllt?')),
    N('en:w8:tin-foil', 'tin foil', '', 'B2', 'фольга', 'die Alufolie',
      ex('Wrap the potatoes in [[tin foil]].', 'Заверните картофель в фольгу.', 'Wickeln Sie die Kartoffeln in Alufolie.')),
    N('en:w8:sweet-tooth', 'sweet tooth', '', 'B2', 'любовь к сладкому', 'die Vorliebe für Süßes',
      ex('I’ve got a terrible [[sweet tooth]].', 'Я ужасный сладкоежка.', 'Ich bin ein furchtbares Leckermaul.'), ['Почти всегда: have (got) a sweet tooth.', 'Fast immer: have (got) a sweet tooth.']),
    N('en:w8:fussy-eater', 'fussy eater', 'fussy eaters', 'B2', 'привереда в еде', 'der wählerische Esser',
      ex('My son’s a [[fussy eater]]: only white food.', 'Мой сын привередлив в еде: ест только белое.', 'Mein Sohn ist ein wählerischer Esser: Er isst nur Weißes.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_nature', items: [
    N('en:w8:woodpecker', 'woodpecker', 'woodpeckers', 'B2', 'дятел', 'der Specht',
      ex('There’s a [[woodpecker]] at work in the old oak.', 'В старом дубе трудится дятел.', 'In der alten Eiche ist ein Specht am Werk.')),
    N('en:w8:seagull', 'seagull', 'seagulls', 'B2', 'чайка', 'die Möwe',
      ex('A [[seagull]] stole my chips.', 'Чайка утащила у меня картошку.', 'Eine Möwe hat mir meine Pommes geklaut.')),
    N('en:w8:bumblebee', 'bumblebee', 'bumblebees', 'B2', 'шмель', 'die Hummel',
      ex('[[Bumblebees]] fly even when it’s cold.', 'Шмели летают даже в холод.', 'Hummeln fliegen sogar bei Kälte.')),
    N('en:w8:ladybird', 'ladybird', 'ladybirds', 'B2', 'божья коровка', 'der Marienkäfer',
      ex('A [[ladybird]] landed on her sleeve.', 'Ей на рукав села божья коровка.', 'Ein Marienkäfer landete auf ihrem Ärmel.')),
    N('en:w8:caterpillar', 'caterpillar', 'caterpillars', 'B2', 'гусеница', 'die Raupe',
      ex('The [[caterpillars]] have eaten all the cabbage.', 'Гусеницы съели всю капусту.', 'Die Raupen haben den ganzen Kohl gefressen.')),
    N('en:w8:moth', 'moth', 'moths', 'B2', 'мотылёк; моль', 'der Nachtfalter, die Motte',
      ex('There’s a [[moth]] flying round the lamp.', 'Вокруг лампы летает мотылёк.', 'Um die Lampe schwirrt ein Nachtfalter.')),
    N('en:w8:slug', 'slug', 'slugs', 'B2', 'слизень', 'die Nacktschnecke',
      ex('[[Slugs]] come out after the rain.', 'После дождя выползают слизни.', 'Nach dem Regen kommen die Nacktschnecken heraus.')),
    N('en:w8:nettle', 'nettle', 'nettles', 'B2', 'крапива', 'die Brennnessel',
      ex('I fell off my bike straight into the [[nettles]].', 'Я упал с велосипеда прямо в крапиву.', 'Ich bin vom Rad direkt in die Brennnesseln gefallen.')),
    N('en:w8:dandelion', 'dandelion', 'dandelions', 'B2', 'одуванчик', 'der Löwenzahn',
      ex('The lawn is yellow with [[dandelions]].', 'Газон весь жёлтый от одуванчиков.', 'Der Rasen ist gelb vor Löwenzahn.')),
    N('en:w8:weed', 'weed', 'weeds', 'B2', 'сорняк', 'das Unkraut',
      ex('I spent all morning pulling up [[weeds]].', 'Я всё утро полол сорняки.', 'Ich habe den ganzen Vormittag Unkraut gejätet.')),
    N('en:w8:hedge', 'hedge', 'hedges', 'B2', 'живая изгородь', 'die Hecke',
      ex('A family of sparrows lives in our [[hedge]].', 'В нашей живой изгороди живёт семья воробьёв.', 'In unserer Hecke lebt eine Spatzenfamilie.')),
    N('en:w8:pond', 'pond', 'ponds', 'B2', 'пруд', 'der Teich',
      ex('The [[pond]] was frozen solid.', 'Пруд промёрз насквозь.', 'Der Teich war durchgefroren.')),
    N('en:w8:cliff', 'cliff', 'cliffs', 'B2', 'утёс, обрыв', 'die Klippe',
      ex('Keep the dog away from the edge of the [[cliff]].', 'Не подпускай собаку к краю обрыва.', 'Halt den Hund vom Rand der Klippe fern.')),
    N('en:w8:seed', 'seed', 'seeds', 'B1', 'семя, семечко', 'der Samen, das Saatgut',
      ex('Sow the [[seeds]] in rows in early April.', 'Посейте семена рядами в начале апреля.', 'Säen Sie die Samen Anfang April in Reihen.')),
    N('en:w8:bud', 'bud', 'buds', 'B2', 'почка, бутон', 'die Knospe',
      ex('The first [[buds]] have appeared on the cherry tree.', 'На вишне появились первые почки.', 'Am Kirschbaum zeigen sich die ersten Knospen.')),
    W('en:w8:stray', 'adj', 'stray', 'B2', 'бездомный, бродячий', 'streunend',
      ex('We took in a [[stray]] cat last winter.', 'Прошлой зимой мы приютили бездомную кошку.', 'Letzten Winter haben wir eine streunende Katze aufgenommen.')),
    W('en:w8:nocturnal', 'adj', 'nocturnal', 'B2', 'ночной (о животных)', 'nachtaktiv',
      ex('Hedgehogs are [[nocturnal]], so you rarely see them.', 'Ежи — ночные животные, поэтому их редко увидишь.', 'Igel sind nachtaktiv, deshalb sieht man sie selten.')),
    V('en:w8:feed', 'feed', ['feeds', 'fed', 'fed'], 'B1', 'кормить', 'füttern',
      ex('Please don’t [[feed]] the ducks bread.', 'Пожалуйста, не кормите уток хлебом.', 'Bitte füttern Sie die Enten nicht mit Brot.')),
    N('en:w8:nature-reserve', 'nature reserve', 'nature reserves', 'B2', 'заповедник', 'das Naturschutzgebiet',
      ex('Dogs must be kept on a lead in the [[nature reserve]].', 'В заповеднике собак нужно держать на поводке.', 'Im Naturschutzgebiet müssen Hunde an der Leine bleiben.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_fashion', items: [
    N('en:w8:seam', 'seam', 'seams', 'B2', 'шов', 'die Naht',
      ex('My trousers split along the [[seam]].', 'У меня брюки лопнули по шву.', 'Meine Hose ist an der Naht gerissen.')),
    N('en:w8:lining', 'lining', 'linings', 'B2', 'подкладка', 'das (Innen-)Futter',
      ex('There’s a hole in the [[lining]] of my coat.', 'В подкладке моего пальто дырка.', 'Im Futter meines Mantels ist ein Loch.')),
    N('en:w8:belt', 'belt', 'belts', 'B1', 'ремень, пояс', 'der Gürtel',
      ex('These jeans fall down without a [[belt]].', 'Без ремня эти джинсы спадают.', 'Ohne Gürtel rutscht mir diese Jeans herunter.')),
    N('en:w8:trainers', 'trainers', 'trainers', 'B2', 'кроссовки', 'die Turnschuhe',
      ex('You can’t wear [[trainers]] to a wedding!', 'На свадьбу в кроссовках нельзя!', 'Zu einer Hochzeit kann man doch keine Turnschuhe tragen!'), ['Брит.; в американском английском — sneakers.', 'Brit.; im amerikanischen Englisch: sneakers.']),
    N('en:w8:tights', 'tights', 'tights', 'B2', 'колготки', 'die Strumpfhose',
      ex('I’ve got a hole in my [[tights]] again.', 'У меня опять дырка на колготках.', 'Ich habe schon wieder ein Loch in der Strumpfhose.'), ['Только во множественном числе.', 'Nur im Plural.']),
    N('en:w8:jumper', 'jumper', 'jumpers', 'B2', 'свитер, джемпер', 'der Pullover',
      ex('Put a [[jumper]] on if you’re cold.', 'Надень свитер, если замёрз.', 'Zieh dir einen Pullover über, wenn dir kalt ist.'), ['Брит.; в американском английском — sweater.', 'Brit.; im amerikanischen Englisch: sweater.']),
    N('en:w8:waistcoat', 'waistcoat', 'waistcoats', 'B2', 'жилет (костюма)', 'die Weste',
      ex('He turned up in a tweed [[waistcoat]].', 'Он явился в твидовом жилете.', 'Er erschien in einer Tweedweste.')),
    N('en:w8:dressing-gown', 'dressing gown', 'dressing gowns', 'B2', 'халат', 'der Morgenmantel',
      ex('She opened the door in her [[dressing gown]].', 'Она открыла дверь в халате.', 'Sie öffnete die Tür im Morgenmantel.')),
    N('en:w8:linen', 'linen', '', 'B2', 'лён (ткань)', 'das Leinen',
      ex('[[Linen]] is perfect for hot weather.', 'Лён идеален для жары.', 'Leinen ist ideal bei Hitze.')),
    N('en:w8:velvet', 'velvet', '', 'B2', 'бархат', 'der Samt',
      ex('The curtains are made of dark red [[velvet]].', 'Шторы сшиты из тёмно-красного бархата.', 'Die Vorhänge sind aus dunkelrotem Samt.')),
    W('en:w8:checked', 'adj', 'checked', 'B2', 'клетчатый', 'kariert',
      ex('He always wears [[checked]] shirts.', 'Он всегда носит клетчатые рубашки.', 'Er trägt immer karierte Hemden.')),
    W('en:w8:floral', 'adj', 'floral', 'B2', 'цветочный, в цветочек', 'geblümt, mit Blumenmuster',
      ex('She was wearing a [[floral]] dress and big sunglasses.', 'На ней было платье в цветочек и большие солнечные очки.', 'Sie trug ein geblümtes Kleid und eine große Sonnenbrille.')),
    W('en:w8:plain', 'adj', 'plain', 'B2', 'однотонный, простой', 'einfarbig, schlicht',
      ex('I’d go for a [[plain]] tie with that shirt.', 'К этой рубашке я бы взял однотонный галстук.', 'Zu dem Hemd würde ich eine einfarbige Krawatte nehmen.')),
    W('en:w8:overdressed', 'adj', 'overdressed', 'B2', 'одетый слишком нарядно', 'zu fein angezogen, overdressed',
      ex('I felt completely [[overdressed]] at the barbecue.', 'На барбекю я чувствовал себя слишком нарядным.', 'Beim Grillen kam ich mir völlig overdressed vor.')),
    N('en:w8:fitting-room', 'fitting room', 'fitting rooms', 'B2', 'примерочная', 'die Umkleidekabine',
      ex('The [[fitting rooms]] are at the back on the left.', 'Примерочные сзади слева.', 'Die Umkleidekabinen sind hinten links.')),
    N('en:w8:charity-shop', 'charity shop', 'charity shops', 'B2', 'благотворительный магазин подержанных вещей', 'der Secondhandladen (für wohltätige Zwecke)',
      ex('I found this coat in a [[charity shop]] for a fiver.', 'Это пальто я нашла в благотворительном магазине за пять фунтов.', 'Den Mantel habe ich für fünf Pfund im Charity-Shop gefunden.')),
    N('en:w8:catwalk', 'catwalk', 'catwalks', 'B2', 'подиум', 'der Laufsteg',
      ex('Nobody dresses like that off the [[catwalk]].', 'За пределами подиума так никто не одевается.', 'Abseits des Laufstegs zieht sich niemand so an.')),
    V('en:w8:clash', 'clash', ['clashes', 'clashed', 'clashed'], 'B2', 'не сочетаться (о цветах)', 'sich beißen (Farben)',
      ex('That pink [[clashes]] with your hair.', 'Этот розовый не сочетается с твоими волосами.', 'Das Rosa beißt sich mit deiner Haarfarbe.')),
    W('en:w8:flattering', 'adj', 'flattering', 'B2', 'который идёт, выгодно подчёркивает', 'vorteilhaft',
      ex('It’s not the most [[flattering]] cut for me.', 'Этот покрой мне не очень идёт.', 'Der Schnitt ist für mich nicht gerade vorteilhaft.')),
    V('en:w8:darn', 'darn', ['darns', 'darned', 'darned'], 'B2', 'штопать', 'stopfen',
      ex('Nobody [[darns]] socks any more.', 'Носки больше никто не штопает.', 'Socken stopft heute niemand mehr.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_traffic', items: [
    N('en:w8:roadworks', 'roadworks', 'roadworks', 'B2', 'дорожные работы', 'die Straßenbauarbeiten, die Baustelle',
      ex('There are [[roadworks]] on the A40 until May.', 'На трассе A40 до мая идут дорожные работы.', 'Auf der A40 ist bis Mai eine Baustelle.'), ['Только во множественном числе.', 'Nur im Plural.']),
    N('en:w8:hard-shoulder', 'hard shoulder', '', 'B2', 'обочина автострады', 'der Standstreifen',
      ex('We broke down and pulled over onto the [[hard shoulder]].', 'Мы сломались и съехали на обочину автострады.', 'Wir hatten eine Panne und hielten auf dem Standstreifen an.')),
    V('en:w8:tailgate', 'tailgate', ['tailgates', 'tailgated', 'tailgated'], 'B2', 'ехать вплотную сзади', 'dicht auffahren, drängeln',
      ex('The van behind us has been [[tailgating]] us for miles.', 'Фургон сзади уже давно едет к нам впритык.', 'Der Lieferwagen hinter uns fährt schon ewig viel zu dicht auf.')),
    V('en:w8:give-way', 'give way', ['gives way', 'gave way', 'given way'], 'B2', 'уступать дорогу', 'Vorfahrt gewähren',
      ex('You have to [[give way]] to traffic from the right.', 'Нужно уступить дорогу машинам справа.', 'Man muss dem Verkehr von rechts Vorfahrt gewähren.')),
    N('en:w8:right-of-way', 'right of way', '', 'B2', 'преимущество проезда', 'die Vorfahrt',
      ex('Who has [[right of way]] at this junction?', 'У кого преимущество на этом перекрёстке?', 'Wer hat an dieser Kreuzung Vorfahrt?')),
    N('en:w8:kerb', 'kerb', 'kerbs', 'B2', 'бордюр', 'der Bordstein',
      ex('I scraped the wheel on the [[kerb]].', 'Я чиркнул колесом о бордюр.', 'Ich bin mit der Felge am Bordstein entlanggeschrammt.')),
    N('en:w8:cycle-lane', 'cycle lane', 'cycle lanes', 'B2', 'велосипедная полоса', 'der Fahrradstreifen',
      ex('Someone’s parked in the [[cycle lane]] again.', 'Опять кто-то припарковался на велосипедной полосе.', 'Da parkt schon wieder jemand auf dem Fahrradstreifen.')),
    N('en:w8:slip-road', 'slip road', 'slip roads', 'B2', 'съезд с автострады, въезд на неё', 'die Auf- bzw. Ausfahrt',
      ex('Take the next [[slip road]] on the left.', 'Сверните на следующий съезд слева.', 'Nehmen Sie die nächste Ausfahrt links.')),
    N('en:w8:service-station', 'service station', 'service stations', 'B2', 'заправка с кафе и магазином на трассе', 'die Raststätte',
      ex('Let’s stop at the next [[service station]] for coffee.', 'Давай остановимся выпить кофе на ближайшей заправке.', 'Halten wir an der nächsten Raststätte für einen Kaffee.')),
    N('en:w8:charging-point', 'charging point', 'charging points', 'B2', 'зарядная станция', 'die Ladestation',
      ex('Our village still has no [[charging point]].', 'В нашей деревне до сих пор нет зарядной станции.', 'In unserem Dorf gibt es noch immer keine Ladestation.')),
    N('en:w8:mileage', 'mileage', '', 'B2', 'пробег', 'der Kilometerstand',
      ex('It’s a good price for a car with such low [[mileage]].', 'Для машины с таким небольшим пробегом цена хорошая.', 'Für ein Auto mit so niedrigem Kilometerstand ist das ein guter Preis.')),
    N('en:w8:accelerator', 'accelerator', 'accelerators', 'B2', 'педаль газа', 'das Gaspedal',
      ex('Take your foot off the [[accelerator]]!', 'Убери ногу с газа!', 'Nimm den Fuß vom Gas!')),
    N('en:w8:indicator', 'indicator', 'indicators', 'B2', 'поворотник', 'der Blinker',
      ex('Nobody round here uses their [[indicators]].', 'Здесь никто не включает поворотники.', 'Hier benutzt keiner den Blinker.')),
    N('en:w8:windscreen-wiper', 'windscreen wiper', 'windscreen wipers', 'B2', 'дворник (автомобиля)', 'der Scheibenwischer',
      ex('One of the [[windscreen wipers]] is broken.', 'Один из дворников сломан.', 'Einer der Scheibenwischer ist kaputt.')),
    N('en:w8:bumper', 'bumper', 'bumpers', 'B2', 'бампер', 'die Stoßstange',
      ex('It’s only a scratch on the [[bumper]].', 'Это просто царапина на бампере.', 'Das ist nur ein Kratzer an der Stoßstange.')),
    N('en:w8:puncture', 'puncture', 'punctures', 'B2', 'прокол шины', 'die Reifenpanne, der Platten',
      ex('I got a [[puncture]] on the way to work.', 'По дороге на работу я проколол шину.', 'Auf dem Weg zur Arbeit hatte ich einen Platten.')),
    N('en:w8:dent', 'dent', 'dents', 'B2', 'вмятина', 'die Beule',
      ex('Who put that [[dent]] in the door?', 'Кто сделал эту вмятину на двери?', 'Wer hat die Beule in die Tür gemacht?')),
    N('en:w8:pile-up', 'pile-up', 'pile-ups', 'B2', 'массовое ДТП', 'die Massenkarambolage',
      ex('Fog caused a [[pile-up]] involving thirty cars.', 'Из-за тумана столкнулись тридцать машин.', 'Bei Nebel kam es zu einer Massenkarambolage mit dreißig Autos.')),
    N('en:w8:learner-driver', 'learner driver', 'learner drivers', 'B2', 'ученик за рулём, учащийся автошколы', 'der Fahrschüler',
      ex('Be patient, it’s a [[learner driver]].', 'Имей терпение, это ученик за рулём.', 'Hab Geduld, das ist ein Fahrschüler.')),
    N('en:w8:road-rage', 'road rage', '', 'B2', 'агрессия за рулём', 'die Aggression am Steuer',
      ex('He was arrested after a case of [[road rage]].', 'Его задержали за агрессию на дороге.', 'Nach einem Wutausbruch im Straßenverkehr wurde er festgenommen.'))
  ]});
})();
