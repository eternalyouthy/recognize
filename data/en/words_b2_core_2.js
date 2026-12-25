/* English high-frequency words for B2–C1 that had no card yet: nouns. Every card has two examples and three collocations.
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
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'b2_core_ideas', name: 'Reasons & Ideas', level: 'b2', desc: 'Nouns every argument needs: aspect, consequence, impact, outcome, perspective.', scenario: { ru: 'мы готовим доклад. Помоги мне назвать цель, причины, доводы и последствия и задавай уточняющие вопросы.', de: 'Wir bereiten einen Vortrag vor. Hilf mir, Ziel, Gründe, Argumente und Folgen zu nennen, und stell Rückfragen.' } });
  GT.register({ tab: 'words', topic: 'b2_core_ideas', items: [
    N('en:w9:achievement', 'achievement', 'achievements', 'B2', 'достижение', 'die Leistung, die Errungenschaft', [
      ex('Running a marathon at seventy is quite an [[achievement]].', 'Пробежать марафон в семьдесят — это достижение.', 'Mit siebzig einen Marathon zu laufen ist eine echte Leistung.'),
      ex('The bridge is one of the greatest [[achievements]] of its time.', 'Мост — одно из величайших достижений своего времени.', 'Die Brücke ist eine der größten Errungenschaften ihrer Zeit.')
    ], [['a remarkable achievement', 'выдающееся достижение', 'eine bemerkenswerte Leistung'], ['a sense of achievement', 'чувство удовлетворения от сделанного', 'ein Erfolgserlebnis'], ['academic achievement', 'успеваемость', 'die schulische Leistung']]),
    N('en:w9:aspect', 'aspect', 'aspects', 'B2', 'аспект, сторона', 'der Aspekt', [
      ex('The food was the best [[aspect]] of the trip.', 'Еда была лучшим в этой поездке.', 'Das Essen war das Beste an der Reise.'),
      ex('We discussed every [[aspect]] of the plan.', 'Мы обсудили все стороны плана.', 'Wir haben jeden Aspekt des Plans besprochen.')
    ], [['an important aspect', 'важный аспект', 'ein wichtiger Aspekt'], ['every aspect of life', 'все стороны жизни', 'alle Lebensbereiche'], ['the financial aspect', 'финансовая сторона', 'der finanzielle Aspekt']]),
    N('en:w9:barrier', 'barrier', 'barriers', 'B2', 'барьер, препятствие', 'die Barriere, das Hindernis', [
      ex('The [[barrier]] went up and we drove into the car park.', 'Шлагбаум поднялся, и мы въехали на парковку.', 'Die Schranke ging hoch, und wir fuhren auf den Parkplatz.'),
      ex('Age is no [[barrier]] to learning.', 'Возраст учёбе не помеха.', 'Das Alter ist kein Hindernis fürs Lernen.')
    ], [['a language barrier', 'языковой барьер', 'eine Sprachbarriere'], ['break down barriers', 'разрушать барьеры', 'Barrieren abbauen'], ['a barrier to progress', 'препятствие на пути прогресса', 'ein Hindernis für den Fortschritt']]),
    N('en:w9:basis', 'basis', 'bases', 'B2', 'основа', 'die Grundlage, die Basis', [
      ex('Trust is the [[basis]] of any friendship.', 'Доверие — основа любой дружбы.', 'Vertrauen ist die Grundlage jeder Freundschaft.'),
      ex('She works there on a voluntary [[basis]].', 'Она работает там на добровольных началах.', 'Sie arbeitet dort ehrenamtlich.')
    ], [['on a daily basis', 'ежедневно', 'täglich'], ['on the basis of', 'на основании', 'auf der Grundlage von'], ['form the basis of', 'составлять основу', 'die Grundlage bilden für']]),
    N('en:w9:benefit-n', 'benefit', 'benefits', 'B2', 'польза, преимущество; пособие', 'der Nutzen, der Vorteil; die Sozialleistung', [
      ex('One [[benefit]] of working from home is no commute.', 'Один из плюсов работы из дома — не нужно ездить.', 'Ein Vorteil des Homeoffice ist, dass man nicht pendeln muss.'),
      ex('He’s been on [[benefits]] since he lost his job.', 'Он живёт на пособие с тех пор, как потерял работу.', 'Seit er seine Stelle verloren hat, lebt er von Sozialleistungen.')
    ], [['health benefits', 'польза для здоровья', 'der gesundheitliche Nutzen'], ['for the benefit of', 'на благо', 'zum Nutzen von'], ['the benefit of the doubt', 'презумпция доверия', 'der Vertrauensvorschuss']]),
    N('en:w9:concept', 'concept', 'concepts', 'B2', 'понятие, концепция', 'der Begriff, das Konzept', [
      ex('He has no [[concept]] of time.', 'У него нет чувства времени.', 'Er hat überhaupt kein Zeitgefühl.'),
      ex('The basic [[concept]] behind the game is simple.', 'Основная идея игры проста.', 'Das Grundkonzept des Spiels ist einfach.')
    ], [['the concept of freedom', 'понятие свободы', 'der Begriff der Freiheit'], ['a new concept', 'новая концепция', 'ein neues Konzept'], ['grasp a concept', 'усвоить понятие', 'ein Konzept erfassen']]),
    N('en:w9:conclusion', 'conclusion', 'conclusions', 'B2', 'вывод; заключение', 'die Schlussfolgerung; der Schluss', [
      ex('I’ve come to the [[conclusion]] that he’s right.', 'Я пришёл к выводу, что он прав.', 'Ich bin zu dem Schluss gekommen, dass er recht hat.'),
      ex('The [[conclusion]] of your essay is too short.', 'Заключение в твоём сочинении слишком короткое.', 'Der Schluss deines Aufsatzes ist zu kurz.')
    ], [['draw a conclusion', 'сделать вывод', 'einen Schluss ziehen'], ['jump to conclusions', 'делать поспешные выводы', 'voreilige Schlüsse ziehen'], ['in conclusion', 'в заключение', 'abschließend']]),
    N('en:w9:condition', 'condition', 'conditions', 'B2', 'состояние; условие', 'der Zustand; die Bedingung', [
      ex('The bike is old but in good [[condition]].', 'Велосипед старый, но в хорошем состоянии.', 'Das Rad ist alt, aber in gutem Zustand.'),
      ex('You can borrow it on one [[condition]]: bring it back tomorrow.', 'Можешь взять при одном условии: вернёшь завтра.', 'Du kannst es unter einer Bedingung leihen: Bring es morgen zurück.')
    ], [['on condition that', 'при условии, что', 'unter der Bedingung, dass'], ['working conditions', 'условия труда', 'die Arbeitsbedingungen'], ['a heart condition', 'болезнь сердца', 'ein Herzleiden']]),
    N('en:w9:consequence', 'consequence', 'consequences', 'B2', 'последствие', 'die Folge, die Konsequenz', [
      ex('Think about the [[consequences]] before you act.', 'Подумай о последствиях, прежде чем действовать.', 'Denk über die Folgen nach, bevor du handelst.'),
      ex('He lost his job as a [[consequence]] of the scandal.', 'Из-за скандала он потерял работу.', 'Infolge des Skandals verlor er seine Stelle.')
    ], [['face the consequences', 'отвечать за последствия', 'die Konsequenzen tragen'], ['serious consequences', 'серьёзные последствия', 'schwerwiegende Folgen'], ['as a consequence', 'вследствие этого', 'infolgedessen']]),
    N('en:w9:context', 'context', 'contexts', 'B2', 'контекст', 'der Kontext, der Zusammenhang', [
      ex('You can guess the word from the [[context]].', 'Слово можно угадать из контекста.', 'Man kann das Wort aus dem Kontext erschließen.'),
      ex('My words were taken out of [[context]].', 'Мои слова вырвали из контекста.', 'Meine Worte wurden aus dem Zusammenhang gerissen.')
    ], [['out of context', 'вне контекста', 'aus dem Zusammenhang gerissen'], ['in a historical context', 'в историческом контексте', 'im historischen Kontext'], ['put something in context', 'показать что-либо в контексте', 'etwas in einen Zusammenhang stellen']]),
    N('en:w9:dimension', 'dimension', 'dimensions', 'C1', 'измерение; (мн.) размеры', 'die Dimension; (Pl.) die Maße', [
      ex('Check the [[dimensions]] of the sofa before you order it.', 'Проверь размеры дивана перед заказом.', 'Prüf die Maße des Sofas, bevor du es bestellst.'),
      ex('His illness gave the story a new [[dimension]].', 'Его болезнь придала истории новое измерение.', 'Seine Krankheit gab der Geschichte eine neue Dimension.')
    ], [['add a new dimension', 'придать новое измерение', 'eine neue Dimension verleihen'], ['in three dimensions', 'в трёх измерениях', 'dreidimensional'], ['the social dimension', 'социальный аспект', 'die soziale Dimension']]),
    N('en:w9:effect', 'effect', 'effects', 'B2', 'воздействие, эффект', 'die Wirkung, die Auswirkung', [
      ex('The tablets had no [[effect]] at all.', 'Таблетки совсем не подействовали.', 'Die Tabletten hatten überhaupt keine Wirkung.'),
      ex('The new rules come into [[effect]] on Monday.', 'Новые правила вступают в силу в понедельник.', 'Die neuen Regeln treten am Montag in Kraft.')
    ], [['have an effect on', 'влиять на', 'sich auswirken auf'], ['side effects', 'побочные эффекты', 'die Nebenwirkungen'], ['take effect', 'подействовать', 'wirken']]),
    N('en:w9:element', 'element', 'elements', 'B2', 'элемент, составляющая', 'das Element', [
      ex('Surprise is a key [[element]] of any good joke.', 'Неожиданность — ключевой элемент любой хорошей шутки.', 'Überraschung ist ein wesentliches Element jedes guten Witzes.'),
      ex('There’s an [[element]] of truth in what she says.', 'В её словах есть доля правды.', 'An dem, was sie sagt, ist etwas Wahres.')
    ], [['a key element', 'ключевой элемент', 'ein Schlüsselelement'], ['an element of risk', 'доля риска', 'ein gewisses Risiko'], ['in your element', 'в своей стихии', 'in seinem Element']]),
    N('en:w9:expectation', 'expectation', 'expectations', 'B2', 'ожидание', 'die Erwartung', [
      ex('The hotel didn’t live up to our [[expectations]].', 'Отель не оправдал наших ожиданий.', 'Das Hotel hat unsere Erwartungen nicht erfüllt.'),
      ex('There’s little [[expectation]] of a quick solution.', 'На быстрое решение мало кто рассчитывает.', 'Man rechnet kaum mit einer schnellen Lösung.')
    ], [['meet expectations', 'оправдать ожидания', 'die Erwartungen erfüllen'], ['contrary to expectations', 'вопреки ожиданиям', 'entgegen allen Erwartungen'], ['high expectations', 'высокие ожидания', 'hohe Erwartungen']]),
    N('en:w9:factor', 'factor', 'factors', 'B2', 'фактор', 'der Faktor', [
      ex('Price was the deciding [[factor]].', 'Решающим фактором была цена.', 'Der Preis war der entscheidende Faktor.'),
      ex('Several [[factors]] led to the crisis.', 'К кризису привело несколько факторов.', 'Mehrere Faktoren führten zur Krise.')
    ], [['a key factor', 'ключевой фактор', 'ein Schlüsselfaktor'], ['a risk factor', 'фактор риска', 'ein Risikofaktor'], ['take a factor into account', 'учесть фактор', 'einen Faktor berücksichtigen']]),
    N('en:w9:failure', 'failure', 'failures', 'B2', 'неудача, провал; отказ', 'das Scheitern, der Misserfolg; das Versagen', [
      ex('The plan was doomed to [[failure]] from the start.', 'План был с самого начала обречён на провал.', 'Der Plan war von Anfang an zum Scheitern verurteilt.'),
      ex('A power [[failure]] left the town in darkness.', 'Из-за аварии электросети город остался без света.', 'Durch einen Stromausfall lag die Stadt im Dunkeln.')
    ], [['end in failure', 'закончиться провалом', 'mit einem Misserfolg enden'], ['heart failure', 'сердечная недостаточность', 'die Herzschwäche'], ['a total failure', 'полный провал', 'ein völliger Fehlschlag']]),
    N('en:w9:goal', 'goal', 'goals', 'B1', 'цель; гол', 'das Ziel; das Tor', [
      ex('My [[goal]] is to read one book a month.', 'Моя цель — читать по книге в месяц.', 'Mein Ziel ist es, ein Buch pro Monat zu lesen.'),
      ex('She scored the winning [[goal]] in the last minute.', 'Она забила победный гол на последней минуте.', 'Sie schoss in der letzten Minute das Siegtor.')
    ], [['set a goal', 'поставить цель', 'sich ein Ziel setzen'], ['a long-term goal', 'долгосрочная цель', 'ein langfristiges Ziel'], ['score a goal', 'забить гол', 'ein Tor schießen']]),
    N('en:w9:hint', 'hint', 'hints', 'B2', 'намёк, подсказка', 'der Hinweis, die Andeutung', [
      ex('Give me a [[hint]]: does it start with a B?', 'Дай подсказку: начинается на «Б»?', 'Gib mir einen Tipp: Fängt es mit B an?'),
      ex('There was a [[hint]] of garlic in the sauce.', 'В соусе чувствовалась нотка чеснока.', 'In der Soße war ein Hauch Knoblauch.')
    ], [['drop a hint', 'намекнуть', 'eine Andeutung machen'], ['take the hint', 'понять намёк', 'den Wink verstehen'], ['helpful hints', 'полезные советы', 'nützliche Hinweise']]),
    N('en:w9:impact', 'impact', 'impacts', 'B2', 'влияние, воздействие; удар', 'die Auswirkung, der Einfluss; der Aufprall', [
      ex('Tourism has had a huge [[impact]] on the island.', 'Туризм сильно повлиял на остров.', 'Der Tourismus hat die Insel enorm verändert.'),
      ex('The [[impact]] threw him out of his seat.', 'От удара его выбросило из кресла.', 'Der Aufprall schleuderte ihn aus dem Sitz.')
    ], [['have an impact on', 'оказывать влияние на', 'sich auswirken auf'], ['environmental impact', 'воздействие на окружающую среду', 'die Umweltauswirkungen'], ['on impact', 'при ударе', 'beim Aufprall']]),
    N('en:w9:improvement', 'improvement', 'improvements', 'B2', 'улучшение', 'die Verbesserung', [
      ex('There’s been a big [[improvement]] in her English.', 'Её английский сильно улучшился.', 'Ihr Englisch hat sich stark verbessert.'),
      ex('We’re making some [[improvements]] to the kitchen.', 'Мы кое-что улучшаем на кухне.', 'Wir nehmen ein paar Verbesserungen an der Küche vor.')
    ], [['room for improvement', 'есть что улучшать', 'Verbesserungsbedarf'], ['show improvement', 'показывать улучшение', 'sich verbessern'], ['home improvements', 'ремонт дома', 'Renovierungsarbeiten']]),
    N('en:w9:instance', 'instance', 'instances', 'B2', 'пример, случай', 'das Beispiel, der Fall', [
      ex('In this [[instance]], I think you should apologise.', 'В данном случае, думаю, тебе стоит извиниться.', 'In diesem Fall solltest du dich, glaube ich, entschuldigen.'),
      ex('There have been several [[instances]] of theft.', 'Было несколько случаев кражи.', 'Es gab mehrere Fälle von Diebstahl.')
    ], [['for instance', 'например', 'zum Beispiel'], ['in the first instance', 'для начала, на первом этапе', 'zunächst'], ['in most instances', 'в большинстве случаев', 'in den meisten Fällen']]),
    N('en:w9:means', 'means', 'means', 'B2', 'средство, способ', 'das Mittel', [
      ex('A bike is the cheapest [[means]] of transport.', 'Велосипед — самое дешёвое средство передвижения.', 'Das Fahrrad ist das billigste Verkehrsmittel.'),
      ex('They live beyond their [[means]].', 'Они живут не по средствам.', 'Sie leben über ihre Verhältnisse.')
    ], [['by means of', 'посредством', 'mittels'], ['by all means', 'конечно, пожалуйста', 'aber natürlich'], ['a means to an end', 'средство для достижения цели', 'ein Mittel zum Zweck']]),
    N('en:w9:method', 'method', 'methods', 'B2', 'метод', 'die Methode', [
      ex('What [[method]] do you use to learn new words?', 'Каким методом ты учишь новые слова?', 'Mit welcher Methode lernst du neue Wörter?'),
      ex('Their teaching [[methods]] are rather old-fashioned.', 'Их методы преподавания довольно старомодны.', 'Ihre Lehrmethoden sind ziemlich altmodisch.')
    ], [['a reliable method', 'надёжный метод', 'eine zuverlässige Methode'], ['payment methods', 'способы оплаты', 'die Zahlungsarten'], ['try a different method', 'попробовать другой метод', 'eine andere Methode ausprobieren']]),
    N('en:w9:necessity', 'necessity', 'necessities', 'B2', 'необходимость', 'die Notwendigkeit', [
      ex('A car is a luxury here, not a [[necessity]].', 'Машина здесь — роскошь, а не необходимость.', 'Ein Auto ist hier Luxus, keine Notwendigkeit.'),
      ex('We took only the bare [[necessities]].', 'Мы взяли только самое необходимое.', 'Wir haben nur das Allernötigste mitgenommen.')
    ], [['out of necessity', 'по необходимости', 'aus der Not heraus'], ['the bare necessities', 'самое необходимое', 'das Allernötigste'], ['the necessity of doing', 'необходимость сделать', 'die Notwendigkeit, etwas zu tun']]),
    N('en:w9:objective', 'objective', 'objectives', 'B2', 'цель, задача', 'das Ziel', [
      ex('The main [[objective]] of the course is to improve your speaking.', 'Главная цель курса — улучшить разговорную речь.', 'Hauptziel des Kurses ist es, das Sprechen zu verbessern.'),
      ex('The army achieved all its [[objectives]].', 'Армия достигла всех своих целей.', 'Die Armee erreichte alle ihre Ziele.')
    ], [['the main objective', 'главная цель', 'das Hauptziel'], ['meet an objective', 'выполнить задачу', 'ein Ziel erreichen'], ['clear objectives', 'чёткие цели', 'klare Ziele']]),
    N('en:w9:occasion', 'occasion', 'occasions', 'B2', 'случай, повод; событие', 'die Gelegenheit, der Anlass', [
      ex('I’m saving this wine for a special [[occasion]].', 'Я берегу это вино для особого случая.', 'Diesen Wein hebe ich für einen besonderen Anlass auf.'),
      ex('We’ve met on several [[occasions]].', 'Мы встречались несколько раз.', 'Wir sind uns mehrmals begegnet.')
    ], [['a special occasion', 'особый случай', 'ein besonderer Anlass'], ['on occasion', 'иногда', 'gelegentlich'], ['rise to the occasion', 'оказаться на высоте', 'der Lage gewachsen sein']]),
    N('en:w9:option', 'option', 'options', 'B1', 'вариант, выбор', 'die Möglichkeit, die Option', [
      ex('We have two [[options]]: stay or leave now.', 'У нас два варианта: остаться или уйти сейчас.', 'Wir haben zwei Möglichkeiten: bleiben oder jetzt gehen.'),
      ex('I had no [[option]] but to tell her.', 'Мне ничего не оставалось, кроме как сказать ей.', 'Mir blieb nichts anderes übrig, als es ihr zu sagen.')
    ], [['have no option', 'не иметь выбора', 'keine Wahl haben'], ['keep your options open', 'оставить себе свободу выбора', 'sich alle Möglichkeiten offenhalten'], ['a cheaper option', 'вариант подешевле', 'eine günstigere Möglichkeit']]),
    N('en:w9:origin', 'origin', 'origins', 'B2', 'происхождение, источник', 'der Ursprung, die Herkunft', [
      ex('The word is of Greek [[origin]].', 'Слово греческого происхождения.', 'Das Wort ist griechischen Ursprungs.'),
      ex('Nobody knows the [[origins]] of this tradition.', 'Никто не знает, откуда пошла эта традиция.', 'Niemand kennt die Ursprünge dieser Tradition.')
    ], [['country of origin', 'страна происхождения', 'das Herkunftsland'], ['of unknown origin', 'неизвестного происхождения', 'unbekannter Herkunft'], ['the origin of life', 'происхождение жизни', 'der Ursprung des Lebens']]),
    N('en:w9:pattern', 'pattern', 'patterns', 'B2', 'узор; закономерность, модель', 'das Muster', [
      ex('The curtains have a flower [[pattern]].', 'На шторах цветочный узор.', 'Die Vorhänge haben ein Blumenmuster.'),
      ex('Do you see a [[pattern]] in these numbers?', 'Видишь закономерность в этих числах?', 'Erkennst du in diesen Zahlen ein Muster?')
    ], [['a behaviour pattern', 'модель поведения', 'ein Verhaltensmuster'], ['sleep patterns', 'режим сна', 'die Schlafgewohnheiten'], ['follow a pattern', 'следовать схеме', 'einem Muster folgen']]),
    N('en:w9:perspective', 'perspective', 'perspectives', 'B2', 'точка зрения, перспектива', 'die Perspektive, die Sicht', [
      ex('Try to see things from her [[perspective]].', 'Попробуй взглянуть на всё с её точки зрения.', 'Versuch, die Dinge aus ihrer Sicht zu sehen.'),
      ex('Travelling helps you keep things in [[perspective]].', 'Путешествия помогают трезво смотреть на вещи.', 'Reisen hilft, die Dinge im richtigen Verhältnis zu sehen.')
    ], [['a different perspective', 'другой взгляд', 'eine andere Sichtweise'], ['keep in perspective', 'трезво оценивать', 'nüchtern betrachten'], ['from a historical perspective', 'с исторической точки зрения', 'aus historischer Sicht']]),
    N('en:w9:potential', 'potential', '', 'B2', 'потенциал', 'das Potenzial', [
      ex('She has the [[potential]] to become a great pianist.', 'У неё есть задатки великой пианистки.', 'Sie hat das Zeug zu einer großen Pianistin.'),
      ex('The old factory has a lot of [[potential]].', 'У старой фабрики большой потенциал.', 'Die alte Fabrik hat viel Potenzial.')
    ], [['reach your full potential', 'полностью раскрыть свой потенциал', 'sein volles Potenzial ausschöpfen'], ['untapped potential', 'нераскрытый потенциал', 'ungenutztes Potenzial'], ['see the potential', 'видеть потенциал', 'das Potenzial erkennen']]),
    N('en:w9:prospect', 'prospect', 'prospects', 'B2', 'перспектива, шанс', 'die Aussicht', [
      ex('The [[prospect]] of another exam makes me nervous.', 'Перспектива ещё одного экзамена меня пугает.', 'Die Aussicht auf noch eine Prüfung macht mich nervös.'),
      ex('His job [[prospects]] are excellent.', 'У него отличные перспективы найти работу.', 'Seine Berufsaussichten sind ausgezeichnet.')
    ], [['career prospects', 'карьерные перспективы', 'die Karriereaussichten'], ['little prospect of', 'мало шансов на', 'wenig Aussicht auf'], ['face the prospect of', 'стоять перед перспективой', 'vor der Aussicht stehen']]),
    N('en:w9:range', 'range', 'ranges', 'B2', 'диапазон, ассортимент', 'die Auswahl, die Bandbreite', [
      ex('The shop has a wide [[range]] of teas.', 'В магазине большой выбор чая.', 'Der Laden hat eine große Auswahl an Tees.'),
      ex('The house is out of our price [[range]].', 'Этот дом нам не по карману.', 'Das Haus liegt außerhalb unserer Preisklasse.')
    ], [['a wide range of', 'широкий выбор', 'eine große Auswahl an'], ['age range', 'возрастной диапазон', 'die Altersgruppe'], ['at close range', 'с близкого расстояния', 'aus nächster Nähe']]),
    N('en:w9:reference', 'reference', 'references', 'B2', 'ссылка, упоминание; рекомендация (с работы)', 'der Bezug, die Erwähnung; das Arbeitszeugnis', [
      ex('Her speech made no [[reference]] to the accident.', 'В речи она не упомянула об аварии.', 'In ihrer Rede erwähnte sie den Unfall nicht.'),
      ex('My old boss gave me a good [[reference]].', 'Бывший начальник дал мне хорошую рекомендацию.', 'Mein alter Chef hat mir ein gutes Zeugnis ausgestellt.')
    ], [['with reference to', 'ссылаясь на', 'mit Bezug auf'], ['a reference book', 'справочник', 'ein Nachschlagewerk'], ['for future reference', 'на будущее', 'für die Zukunft']]),
    N('en:w9:resource', 'resource', 'resources', 'B2', 'ресурс', 'die Ressource, das Mittel', [
      ex('Water is our most precious [[resource]].', 'Вода — наш самый ценный ресурс.', 'Wasser ist unsere kostbarste Ressource.'),
      ex('The school lacks the [[resources]] for small classes.', 'У школы не хватает средств на маленькие классы.', 'Der Schule fehlen die Mittel für kleine Klassen.')
    ], [['natural resources', 'природные ресурсы', 'die natürlichen Ressourcen'], ['limited resources', 'ограниченные ресурсы', 'begrenzte Mittel'], ['online resources', 'онлайн-материалы', 'Online-Materialien']]),
    N('en:w9:restriction', 'restriction', 'restrictions', 'B2', 'ограничение', 'die Einschränkung, die Beschränkung', [
      ex('There are parking [[restrictions]] in the centre.', 'В центре действуют ограничения на парковку.', 'In der Innenstadt gelten Parkbeschränkungen.'),
      ex('The new visa comes without any [[restrictions]].', 'Новая виза не имеет никаких ограничений.', 'Das neue Visum gilt ohne Einschränkungen.')
    ], [['lift restrictions', 'снять ограничения', 'Beschränkungen aufheben'], ['impose restrictions', 'ввести ограничения', 'Beschränkungen einführen'], ['age restriction', 'возрастное ограничение', 'die Altersbeschränkung']]),
    N('en:w9:scale', 'scale', 'scales', 'B2', 'масштаб; шкала', 'das Ausmaß, der Maßstab; die Skala', [
      ex('Nobody expected a disaster on this [[scale]].', 'Никто не ожидал катастрофы такого масштаба.', 'Niemand hatte mit einer Katastrophe dieses Ausmaßes gerechnet.'),
      ex('On a [[scale]] of one to ten, how bad is the pain?', 'Насколько сильна боль по шкале от одного до десяти?', 'Wie stark sind die Schmerzen auf einer Skala von eins bis zehn?')
    ], [['on a large scale', 'в большом масштабе', 'in großem Umfang'], ['the scale of the problem', 'масштаб проблемы', 'das Ausmaß des Problems'], ['to scale', 'в масштабе', 'maßstabsgetreu']]),
    N('en:w9:structure', 'structure', 'structures', 'B2', 'структура; сооружение', 'die Struktur; das Bauwerk', [
      ex('Your essay needs a clearer [[structure]].', 'Твоему сочинению нужна более чёткая структура.', 'Dein Aufsatz braucht eine klarere Struktur.'),
      ex('The tower is the tallest [[structure]] in the city.', 'Эта башня — самое высокое сооружение в городе.', 'Der Turm ist das höchste Bauwerk der Stadt.')
    ], [['sentence structure', 'структура предложения', 'der Satzbau'], ['a clear structure', 'чёткая структура', 'eine klare Struktur'], ['a wooden structure', 'деревянное сооружение', 'eine Holzkonstruktion']])
  ] });

  topic({ id: 'b2_core_people', name: 'People & Feelings', level: 'b2', desc: 'Character, feelings and dealing with others: ambition, courage, reluctance, generosity, pride.', scenario: { ru: 'мы говорим о человеке, который сильно на меня повлиял. Спрашивай о его характере, сильных и слабых сторонах.', de: 'Wir sprechen über einen Menschen, der mich stark beeinflusst hat. Frag nach Charakter, Stärken und Schwächen.' } });
  GT.register({ tab: 'words', topic: 'b2_core_people', items: [
    N('en:w9:admiration', 'admiration', '', 'B2', 'восхищение', 'die Bewunderung', [
      ex('I’m full of [[admiration]] for the nurses.', 'Я восхищаюсь медсёстрами.', 'Ich bin voller Bewunderung für die Pflegekräfte.'),
      ex('She gazed at the painting in [[admiration]].', 'Она с восхищением смотрела на картину.', 'Voller Bewunderung betrachtete sie das Gemälde.')
    ], [['win admiration', 'вызвать восхищение', 'Bewunderung ernten'], ['deep admiration', 'глубокое восхищение', 'tiefe Bewunderung'], ['in admiration', 'с восхищением', 'voller Bewunderung']]),
    N('en:w9:ambition', 'ambition', 'ambitions', 'B2', 'честолюбие; мечта, цель', 'der Ehrgeiz; das Ziel', [
      ex('His [[ambition]] is to open his own restaurant.', 'Его мечта — открыть свой ресторан.', 'Sein großes Ziel ist ein eigenes Restaurant.'),
      ex('She’s talented but lacks [[ambition]].', 'Она талантлива, но ей не хватает честолюбия.', 'Sie ist talentiert, aber es fehlt ihr an Ehrgeiz.')
    ], [['a lifelong ambition', 'мечта всей жизни', 'ein Lebenstraum'], ['fulfil an ambition', 'осуществить мечту', 'ein Ziel verwirklichen'], ['lack of ambition', 'отсутствие честолюбия', 'mangelnder Ehrgeiz']]),
    N('en:w9:anger', 'anger', '', 'B2', 'гнев, злость', 'die Wut, der Zorn', [
      ex('He slammed the door in [[anger]].', 'Он в гневе хлопнул дверью.', 'Wütend knallte er die Tür zu.'),
      ex('Her [[anger]] soon turned into sadness.', 'Её злость вскоре сменилась грустью.', 'Ihre Wut verwandelte sich bald in Traurigkeit.')
    ], [['control your anger', 'сдерживать гнев', 'seine Wut beherrschen'], ['a fit of anger', 'приступ гнева', 'ein Wutanfall'], ['in anger', 'в гневе', 'im Zorn']]),
    N('en:w9:apology', 'apology', 'apologies', 'B2', 'извинение', 'die Entschuldigung', [
      ex('I think you owe me an [[apology]].', 'Думаю, ты должен передо мной извиниться.', 'Ich finde, du schuldest mir eine Entschuldigung.'),
      ex('Please accept my [[apologies]] for the delay.', 'Примите мои извинения за задержку.', 'Ich bitte um Entschuldigung für die Verspätung.')
    ], [['make an apology', 'извиниться', 'sich entschuldigen'], ['a public apology', 'публичное извинение', 'eine öffentliche Entschuldigung'], ['accept an apology', 'принять извинения', 'eine Entschuldigung annehmen']]),
    N('en:w9:appearance', 'appearance', 'appearances', 'B2', 'внешность; появление', 'das Aussehen; der Auftritt', [
      ex('You shouldn’t judge people by their [[appearance]].', 'Не стоит судить о людях по внешности.', 'Man sollte Menschen nicht nach ihrem Aussehen beurteilen.'),
      ex('The singer made a surprise [[appearance]] at the party.', 'Певец неожиданно появился на вечеринке.', 'Der Sänger hatte auf der Party einen Überraschungsauftritt.')
    ], [['physical appearance', 'внешний вид', 'das äußere Erscheinungsbild'], ['keep up appearances', 'соблюдать приличия', 'den Schein wahren'], ['make an appearance', 'появиться', 'sich blicken lassen']]),
    N('en:w9:approval', 'approval', 'approvals', 'B2', 'одобрение', 'die Zustimmung, die Genehmigung', [
      ex('He nodded in [[approval]].', 'Он одобрительно кивнул.', 'Er nickte zustimmend.'),
      ex('The plan still needs the council’s [[approval]].', 'План ещё должен одобрить совет.', 'Der Plan braucht noch die Genehmigung des Stadtrats.')
    ], [['seek approval', 'искать одобрения', 'nach Anerkennung suchen'], ['give your approval', 'дать одобрение', 'seine Zustimmung geben'], ['subject to approval', 'при условии одобрения', 'vorbehaltlich der Genehmigung']]),
    N('en:w9:attempt-n', 'attempt', 'attempts', 'B2', 'попытка', 'der Versuch', [
      ex('She passed her driving test at the third [[attempt]].', 'Она сдала на права с третьей попытки.', 'Sie bestand die Fahrprüfung beim dritten Versuch.'),
      ex('He made no [[attempt]] to hide his boredom.', 'Он даже не пытался скрыть скуку.', 'Er versuchte gar nicht erst, seine Langeweile zu verbergen.')
    ], [['a failed attempt', 'неудачная попытка', 'ein gescheiterter Versuch'], ['in an attempt to', 'в попытке', 'bei dem Versuch zu'], ['make an attempt', 'сделать попытку', 'einen Versuch machen']]),
    N('en:w9:authority', 'authority', 'authorities', 'B2', 'власть, полномочия; (мн.) власти', 'die Autorität, die Befugnis; (Pl.) die Behörden', [
      ex('I don’t have the [[authority]] to decide that.', 'У меня нет полномочий это решать.', 'Ich bin nicht befugt, das zu entscheiden.'),
      ex('The [[authorities]] closed the beach.', 'Власти закрыли пляж.', 'Die Behörden haben den Strand gesperrt.')
    ], [['local authorities', 'местные власти', 'die örtlichen Behörden'], ['have authority over', 'иметь власть над', 'weisungsbefugt sein gegenüber'], ['challenge authority', 'бросать вызов авторитетам', 'Autoritäten infrage stellen']]),
    N('en:w9:caution', 'caution', '', 'B2', 'осторожность', 'die Vorsicht', [
      ex('The road is icy, so drive with [[caution]].', 'Дорога обледенела, езжайте осторожно.', 'Die Straße ist glatt, fahren Sie also vorsichtig.'),
      ex('His promises should be treated with [[caution]].', 'К его обещаниям стоит относиться с осторожностью.', 'Seine Versprechen sollte man mit Vorsicht genießen.')
    ], [['with extreme caution', 'с крайней осторожностью', 'mit äußerster Vorsicht'], ['exercise caution', 'проявлять осторожность', 'Vorsicht walten lassen'], ['throw caution to the wind', 'отбросить осторожность', 'alle Vorsicht fahren lassen']]),
    N('en:w9:courage', 'courage', '', 'B2', 'смелость, мужество', 'der Mut', [
      ex('It took a lot of [[courage]] to tell the truth.', 'Чтобы сказать правду, понадобилось много смелости.', 'Es brauchte viel Mut, die Wahrheit zu sagen.'),
      ex('He finally plucked up the [[courage]] to call her.', 'Он наконец набрался смелости ей позвонить.', 'Er fasste sich endlich ein Herz und rief sie an.')
    ], [['pluck up the courage', 'набраться смелости', 'all seinen Mut zusammennehmen'], ['show courage', 'проявить мужество', 'Mut beweisen'], ['lose courage', 'потерять мужество', 'den Mut verlieren']]),
    N('en:w9:criticism', 'criticism', 'criticisms', 'B2', 'критика', 'die Kritik', [
      ex('She doesn’t take [[criticism]] well.', 'Она плохо воспринимает критику.', 'Sie kann schlecht mit Kritik umgehen.'),
      ex('My only [[criticism]] is that the film is too long.', 'Единственное, к чему могу придраться, — фильм слишком длинный.', 'Mein einziger Kritikpunkt ist, dass der Film zu lang ist.')
    ], [['constructive criticism', 'конструктивная критика', 'konstruktive Kritik'], ['come in for criticism', 'подвергнуться критике', 'in die Kritik geraten'], ['harsh criticism', 'жёсткая критика', 'scharfe Kritik']]),
    N('en:w9:curiosity', 'curiosity', 'curiosities', 'B2', 'любопытство', 'die Neugier', [
      ex('Out of [[curiosity]], how much did it cost?', 'Просто из любопытства: сколько это стоило?', 'Nur aus Neugier: Wie viel hat das gekostet?'),
      ex('Children learn through [[curiosity]] and play.', 'Дети учатся через любопытство и игру.', 'Kinder lernen durch Neugier und Spiel.')
    ], [['satisfy your curiosity', 'удовлетворить любопытство', 'seine Neugier befriedigen'], ['arouse curiosity', 'вызвать любопытство', 'Neugier wecken'], ['out of curiosity', 'из любопытства', 'aus Neugier']]),
    N('en:w9:desire', 'desire', 'desires', 'B2', 'желание, стремление', 'der Wunsch, das Verlangen', [
      ex('He has no [[desire]] to move back to the city.', 'У него нет желания возвращаться в город.', 'Er hat kein Verlangen, wieder in die Stadt zu ziehen.'),
      ex('Her greatest [[desire]] was to be independent.', 'Больше всего на свете она хотела быть независимой.', 'Ihr größter Wunsch war es, unabhängig zu sein.')
    ], [['a strong desire', 'сильное желание', 'ein starker Wunsch'], ['a burning desire', 'жгучее желание', 'ein brennendes Verlangen'], ['have no desire to', 'не иметь желания', 'kein Verlangen haben zu']]),
    N('en:w9:despair', 'despair', '', 'B2', 'отчаяние', 'die Verzweiflung', [
      ex('In [[despair]], she called her sister at midnight.', 'В отчаянии она позвонила сестре в полночь.', 'In ihrer Verzweiflung rief sie um Mitternacht ihre Schwester an.'),
      ex('The defeat drove the fans to [[despair]].', 'Поражение привело болельщиков в отчаяние.', 'Die Niederlage trieb die Fans zur Verzweiflung.')
    ], [['in despair', 'в отчаянии', 'verzweifelt'], ['drive someone to despair', 'довести кого-либо до отчаяния', 'jemanden zur Verzweiflung treiben'], ['a feeling of despair', 'чувство отчаяния', 'ein Gefühl der Verzweiflung']]),
    N('en:w9:determination', 'determination', '', 'B2', 'решимость, целеустремлённость', 'die Entschlossenheit', [
      ex('With hard work and [[determination]], she got into university.', 'Благодаря труду и целеустремлённости она поступила в университет.', 'Mit Fleiß und Entschlossenheit schaffte sie es an die Uni.'),
      ex('His [[determination]] to win is impressive.', 'Его решимость победить впечатляет.', 'Seine Entschlossenheit zu gewinnen ist beeindruckend.')
    ], [['sheer determination', 'чистая решимость', 'reine Entschlossenheit'], ['show determination', 'проявить решимость', 'Entschlossenheit zeigen'], ['a look of determination', 'решительный взгляд', 'ein entschlossener Blick']]),
    N('en:w9:enthusiasm', 'enthusiasm', '', 'B2', 'энтузиазм, увлечённость', 'die Begeisterung', [
      ex('The children sang with great [[enthusiasm]].', 'Дети пели с большим воодушевлением.', 'Die Kinder sangen mit großer Begeisterung.'),
      ex('His [[enthusiasm]] for the project soon faded.', 'Его энтузиазм по поводу проекта быстро угас.', 'Seine Begeisterung für das Projekt ließ bald nach.')
    ], [['with enthusiasm', 'с энтузиазмом', 'mit Begeisterung'], ['share someone’s enthusiasm', 'разделять чей-либо энтузиазм', 'jemandes Begeisterung teilen'], ['lack of enthusiasm', 'отсутствие энтузиазма', 'mangelnde Begeisterung']]),
    N('en:w9:excitement', 'excitement', '', 'B2', 'волнение, восторг', 'die Aufregung, die Begeisterung', [
      ex('The kids couldn’t sleep for [[excitement]].', 'Дети не могли заснуть от волнения.', 'Die Kinder konnten vor Aufregung nicht schlafen.'),
      ex('You could feel the [[excitement]] in the stadium.', 'На стадионе чувствовалось возбуждение.', 'Man konnte die Aufregung im Stadion spüren.')
    ], [['jump with excitement', 'прыгать от радости', 'vor Freude hüpfen'], ['cause excitement', 'вызвать волнение', 'für Aufregung sorgen'], ['in all the excitement', 'в суматохе', 'in der ganzen Aufregung']]),
    N('en:w9:excuse', 'excuse', 'excuses', 'B1', 'отговорка, оправдание', 'die Ausrede, die Entschuldigung', [
      ex('He always has some [[excuse]] for being late.', 'У него всегда есть отговорка, почему он опоздал.', 'Er hat immer eine Ausrede, wenn er zu spät kommt.'),
      ex('There’s no [[excuse]] for that kind of behaviour.', 'Такому поведению нет оправдания.', 'Für so ein Verhalten gibt es keine Entschuldigung.')
    ], [['make excuses', 'оправдываться', 'Ausreden erfinden'], ['a poor excuse', 'слабая отговорка', 'eine schwache Ausrede'], ['a good excuse', 'уважительная причина', 'eine gute Entschuldigung']]),
    N('en:w9:exposure', 'exposure', 'exposures', 'C1', 'воздействие, контакт (to)', 'der Kontakt, die Einwirkung', [
      ex('Long [[exposure]] to the sun damages your skin.', 'Долгое пребывание на солнце вредит коже.', 'Langes Sonnenbaden schadet der Haut.'),
      ex('Children need early [[exposure]] to books.', 'Детям нужно рано знакомиться с книгами.', 'Kinder sollten früh mit Büchern in Kontakt kommen.')
    ], [['exposure to noise', 'воздействие шума', 'die Lärmbelastung'], ['media exposure', 'внимание СМИ', 'die Medienpräsenz'], ['die of exposure', 'умереть от переохлаждения', 'erfrieren']]),
    N('en:w9:fear', 'fear', 'fears', 'B1', 'страх', 'die Angst', [
      ex('She has a [[fear]] of flying.', 'Она боится летать.', 'Sie hat Flugangst.'),
      ex('He didn’t say anything for [[fear]] of hurting her.', 'Он ничего не сказал, боясь её обидеть.', 'Er sagte nichts, aus Angst, sie zu verletzen.')
    ], [['overcome a fear', 'преодолеть страх', 'eine Angst überwinden'], ['for fear of', 'из страха', 'aus Angst vor'], ['fear of heights', 'боязнь высоты', 'die Höhenangst']]),
    N('en:w9:generosity', 'generosity', '', 'B2', 'щедрость', 'die Großzügigkeit', [
      ex('Thank you for your [[generosity]].', 'Спасибо за вашу щедрость.', 'Vielen Dank für Ihre Großzügigkeit.'),
      ex('The hospital was built thanks to the [[generosity]] of local people.', 'Больницу построили благодаря щедрости местных жителей.', 'Das Krankenhaus entstand dank der Großzügigkeit der Einheimischen.')
    ], [['an act of generosity', 'щедрый поступок', 'eine großzügige Geste'], ['take advantage of someone’s generosity', 'пользоваться чьей-либо щедростью', 'jemandes Großzügigkeit ausnutzen'], ['show generosity', 'проявить щедрость', 'sich großzügig zeigen']]),
    N('en:w9:guidance', 'guidance', '', 'B2', 'руководство, наставление', 'die Anleitung, die Beratung', [
      ex('New staff need clear [[guidance]].', 'Новым сотрудникам нужны чёткие указания.', 'Neue Mitarbeiter brauchen klare Anleitung.'),
      ex('The school offers careers [[guidance]].', 'Школа помогает с выбором профессии.', 'Die Schule bietet Berufsberatung an.')
    ], [['under the guidance of', 'под руководством', 'unter der Anleitung von'], ['seek guidance', 'искать совета', 'Rat suchen'], ['parental guidance', 'родительский контроль', 'die elterliche Aufsicht']]),
    N('en:w9:hesitation', 'hesitation', 'hesitations', 'B2', 'колебание, нерешительность', 'das Zögern', [
      ex('Without [[hesitation]], he jumped into the water.', 'Не раздумывая, он прыгнул в воду.', 'Ohne zu zögern sprang er ins Wasser.'),
      ex('After some [[hesitation]] she agreed.', 'После некоторых колебаний она согласилась.', 'Nach einigem Zögern stimmte sie zu.')
    ], [['without hesitation', 'без колебаний', 'ohne zu zögern'], ['a moment’s hesitation', 'минутное колебание', 'ein kurzes Zögern'], ['have no hesitation in doing something', 'сделать что-либо не колеблясь', 'nicht zögern, etwas zu tun']]),
    N('en:w9:honesty', 'honesty', '', 'B2', 'честность', 'die Ehrlichkeit', [
      ex('I appreciate your [[honesty]].', 'Я ценю твою честность.', 'Ich weiß deine Ehrlichkeit zu schätzen.'),
      ex('In all [[honesty]], I didn’t like the present.', 'Честно говоря, подарок мне не понравился.', 'Ehrlich gesagt hat mir das Geschenk nicht gefallen.')
    ], [['in all honesty', 'честно говоря', 'ganz ehrlich'], ['honesty is the best policy', 'честность — лучшая политика', 'ehrlich währt am längsten'], ['complete honesty', 'полная честность', 'absolute Ehrlichkeit']]),
    N('en:w9:ignorance', 'ignorance', '', 'B2', 'невежество, неведение', 'die Unwissenheit, die Ignoranz', [
      ex('Racism often comes from [[ignorance]].', 'Расизм часто идёт от невежества.', 'Rassismus entsteht oft aus Unwissenheit.'),
      ex('I had to admit my [[ignorance]] of the subject.', 'Мне пришлось признать, что я ничего не знаю об этом предмете.', 'Ich musste zugeben, dass ich mich auf dem Gebiet nicht auskenne.')
    ], [['ignorance is bliss', 'меньше знаешь — крепче спишь', 'was ich nicht weiß, macht mich nicht heiß'], ['in blissful ignorance', 'в блаженном неведении', 'in seliger Unwissenheit'], ['out of ignorance', 'по незнанию', 'aus Unwissenheit']]),
    N('en:w9:imagination', 'imagination', 'imaginations', 'B2', 'воображение', 'die Fantasie, die Vorstellungskraft', [
      ex('Use your [[imagination]]!', 'Включи воображение!', 'Lass deine Fantasie spielen!'),
      ex('Is it my [[imagination]], or is it getting colder?', 'Мне кажется или становится холоднее?', 'Bilde ich mir das ein, oder wird es kälter?')
    ], [['a vivid imagination', 'живое воображение', 'eine lebhafte Fantasie'], ['leave nothing to the imagination', 'не оставлять места воображению', 'nichts der Fantasie überlassen'], ['capture the imagination', 'захватить воображение', 'die Fantasie anregen']]),
    N('en:w9:judgement', 'judgement', 'judgements', 'B2', 'суждение, здравый смысл', 'das Urteil(svermögen)', [
      ex('I trust your [[judgement]].', 'Я доверяю твоему суждению.', 'Ich vertraue deinem Urteil.'),
      ex('Alcohol affects your [[judgement]].', 'Алкоголь мешает трезво оценивать ситуацию.', 'Alkohol beeinträchtigt das Urteilsvermögen.')
    ], [['pass judgement on', 'судить', 'ein Urteil fällen über'], ['against my better judgement', 'вопреки здравому смыслу', 'wider besseres Wissen'], ['an error of judgement', 'ошибка в оценке', 'eine Fehleinschätzung']]),
    N('en:w9:kindness', 'kindness', 'kindnesses', 'B2', 'доброта', 'die Freundlichkeit, die Güte', [
      ex('I’ll never forget her [[kindness]].', 'Я никогда не забуду её доброту.', 'Ihre Güte werde ich nie vergessen.'),
      ex('Small acts of [[kindness]] can change someone’s day.', 'Небольшие добрые поступки могут изменить чей-то день.', 'Kleine freundliche Gesten können jemandem den Tag verschönern.')
    ], [['an act of kindness', 'добрый поступок', 'eine gute Tat'], ['treat with kindness', 'относиться по-доброму', 'freundlich behandeln'], ['out of kindness', 'по доброте душевной', 'aus Güte']]),
    N('en:w9:loss', 'loss', 'losses', 'B2', 'потеря, убыток', 'der Verlust', [
      ex('The [[loss]] of his job came as a shock.', 'Потеря работы стала для него шоком.', 'Der Verlust seiner Arbeit war ein Schock.'),
      ex('I’m at a [[loss]] for words.', 'У меня нет слов.', 'Mir fehlen die Worte.')
    ], [['weight loss', 'потеря веса', 'die Gewichtsabnahme'], ['make a loss', 'терпеть убытки', 'Verlust machen'], ['at a loss', 'в растерянности', 'ratlos']]),
    N('en:w9:luxury', 'luxury', 'luxuries', 'B2', 'роскошь', 'der Luxus', [
      ex('Eating out is a [[luxury]] for us at the moment.', 'Сейчас поход в ресторан для нас — роскошь.', 'Essen zu gehen ist für uns gerade ein Luxus.'),
      ex('They stayed in a [[luxury]] hotel.', 'Они жили в роскошном отеле.', 'Sie wohnten in einem Luxushotel.')
    ], [['live in luxury', 'жить в роскоши', 'im Luxus leben'], ['a luxury item', 'предмет роскоши', 'ein Luxusartikel'], ['can’t afford the luxury of', 'не мочь позволить себе роскошь', 'sich den Luxus nicht leisten können']]),
    N('en:w9:memory', 'memory', 'memories', 'B1', 'память; воспоминание', 'das Gedächtnis; die Erinnerung', [
      ex('My grandmother has an amazing [[memory]] for faces.', 'У моей бабушки удивительная память на лица.', 'Meine Großmutter hat ein erstaunliches Gedächtnis für Gesichter.'),
      ex('I have happy [[memories]] of that summer.', 'У меня остались счастливые воспоминания о том лете.', 'An diesen Sommer habe ich schöne Erinnerungen.')
    ], [['a childhood memory', 'детское воспоминание', 'eine Kindheitserinnerung'], ['from memory', 'по памяти', 'aus dem Gedächtnis'], ['bring back memories', 'вызывать воспоминания', 'Erinnerungen wecken']]),
    N('en:w9:misunderstanding', 'misunderstanding', 'misunderstandings', 'B2', 'недоразумение', 'das Missverständnis', [
      ex('There must be some [[misunderstanding]], I didn’t order this.', 'Тут какое-то недоразумение, я этого не заказывал.', 'Da muss ein Missverständnis vorliegen, das habe ich nicht bestellt.'),
      ex('Emails easily lead to [[misunderstandings]].', 'Электронные письма легко приводят к недоразумениям.', 'E-Mails führen leicht zu Missverständnissen.')
    ], [['clear up a misunderstanding', 'уладить недоразумение', 'ein Missverständnis klären'], ['a simple misunderstanding', 'простое недоразумение', 'ein einfaches Missverständnis'], ['avoid misunderstandings', 'избегать недоразумений', 'Missverständnisse vermeiden']]),
    N('en:w9:mood', 'mood', 'moods', 'B1', 'настроение', 'die Laune, die Stimmung', [
      ex('Don’t ask him now, he’s in a bad [[mood]].', 'Не спрашивай его сейчас, он не в духе.', 'Frag ihn jetzt nicht, er hat schlechte Laune.'),
      ex('I’m not in the [[mood]] for a party.', 'Мне не хочется на вечеринку.', 'Mir ist nicht nach Party.')
    ], [['in a good mood', 'в хорошем настроении', 'gut gelaunt'], ['mood swings', 'перепады настроения', 'die Stimmungsschwankungen'], ['be in the mood for', 'быть настроенным на', 'Lust haben auf']]),
    N('en:w9:passion', 'passion', 'passions', 'B2', 'страсть', 'die Leidenschaft', [
      ex('Cooking is her great [[passion]].', 'Готовить — её большая страсть.', 'Kochen ist ihre große Leidenschaft.'),
      ex('He spoke with [[passion]] about his work.', 'Он со страстью говорил о своей работе.', 'Er sprach mit Leidenschaft über seine Arbeit.')
    ], [['a passion for', 'страсть к', 'eine Leidenschaft für'], ['a crime of passion', 'преступление на почве страсти', 'ein Verbrechen aus Leidenschaft'], ['with passion', 'страстно', 'leidenschaftlich']]),
    N('en:w9:pity', 'pity', '', 'B2', 'жалость; (a pity) жаль', 'das Mitleid; (a pity) schade', [
      ex('What a [[pity]] you can’t come!', 'Как жаль, что ты не сможешь прийти!', 'Wie schade, dass du nicht kommen kannst!'),
      ex('I don’t need your [[pity]].', 'Мне не нужна твоя жалость.', 'Ich brauche dein Mitleid nicht.')
    ], [['feel pity for', 'чувствовать жалость к', 'Mitleid haben mit'], ['take pity on', 'сжалиться над', 'sich erbarmen'], ['out of pity', 'из жалости', 'aus Mitleid']]),
    N('en:w9:preference', 'preference', 'preferences', 'B2', 'предпочтение', 'die Vorliebe, die Präferenz', [
      ex('Tea or coffee? I have no [[preference]].', 'Чай или кофе? Мне всё равно.', 'Tee oder Kaffee? Das ist mir egal.'),
      ex('We try to respect guests’ [[preferences]].', 'Мы стараемся учитывать предпочтения гостей.', 'Wir versuchen, auf die Wünsche der Gäste einzugehen.')
    ], [['a matter of preference', 'дело вкуса', 'Geschmackssache'], ['give preference to', 'отдавать предпочтение', 'bevorzugen'], ['personal preference', 'личное предпочтение', 'die persönliche Vorliebe']]),
    N('en:w9:presence', 'presence', '', 'B2', 'присутствие, наличие', 'die Anwesenheit, die Gegenwart', [
      ex('Your [[presence]] is required at the meeting.', 'Ваше присутствие на собрании обязательно.', 'Ihre Anwesenheit bei der Sitzung ist erforderlich.'),
      ex('He never swears in the [[presence]] of children.', 'Он никогда не ругается при детях.', 'In Gegenwart von Kindern flucht er nie.')
    ], [['in the presence of', 'в присутствии', 'in Gegenwart von'], ['make your presence felt', 'дать о себе знать', 'sich bemerkbar machen'], ['stage presence', 'сценическое обаяние', 'die Bühnenpräsenz']]),
    N('en:w9:pride', 'pride', '', 'B2', 'гордость', 'der Stolz', [
      ex('She takes great [[pride]] in her garden.', 'Она очень гордится своим садом.', 'Sie ist sehr stolz auf ihren Garten.'),
      ex('His [[pride]] won’t let him ask for help.', 'Гордость не позволяет ему попросить о помощи.', 'Sein Stolz lässt es nicht zu, dass er um Hilfe bittet.')
    ], [['take pride in', 'гордиться', 'stolz sein auf'], ['swallow your pride', 'переступить через гордость', 'seinen Stolz überwinden'], ['hurt someone’s pride', 'задеть чью-либо гордость', 'jemandes Stolz verletzen']]),
    N('en:w9:reluctance', 'reluctance', '', 'C1', 'нежелание, неохота', 'der Widerwille, das Widerstreben', [
      ex('He agreed, but with great [[reluctance]].', 'Он согласился, но с большой неохотой.', 'Er stimmte zu, aber nur mit großem Widerwillen.'),
      ex('I understand your [[reluctance]] to talk about it.', 'Понимаю, что тебе не хочется об этом говорить.', 'Ich verstehe, dass du nicht gern darüber sprichst.')
    ], [['with reluctance', 'неохотно', 'widerwillig'], ['show reluctance', 'проявлять нежелание', 'Widerwillen zeigen'], ['a natural reluctance', 'естественное нежелание', 'eine natürliche Zurückhaltung']]),
    N('en:w9:satisfaction', 'satisfaction', '', 'B2', 'удовлетворение', 'die Zufriedenheit, die Befriedigung', [
      ex('He looked at the clean kitchen with [[satisfaction]].', 'Он с удовлетворением посмотрел на чистую кухню.', 'Zufrieden betrachtete er die saubere Küche.'),
      ex('Customer [[satisfaction]] is important to us.', 'Для нас важно, чтобы клиенты были довольны.', 'Die Zufriedenheit unserer Kunden ist uns wichtig.')
    ], [['job satisfaction', 'удовлетворённость работой', 'die Arbeitszufriedenheit'], ['get satisfaction from', 'получать удовлетворение от', 'Befriedigung finden in'], ['to everyone’s satisfaction', 'ко всеобщему удовлетворению', 'zur allgemeinen Zufriedenheit']]),
    N('en:w9:secret', 'secret', 'secrets', 'B1', 'секрет', 'das Geheimnis', [
      ex('Can you keep a [[secret]]?', 'Ты умеешь хранить секреты?', 'Kannst du ein Geheimnis für dich behalten?'),
      ex('The [[secret]] of good bread is time.', 'Секрет хорошего хлеба — время.', 'Das Geheimnis guten Brotes ist Zeit.')
    ], [['keep a secret', 'хранить секрет', 'ein Geheimnis bewahren'], ['in secret', 'тайно', 'heimlich'], ['an open secret', 'секрет Полишинеля', 'ein offenes Geheimnis']]),
    N('en:w9:strength', 'strength', 'strengths', 'B2', 'сила; сильная сторона', 'die Kraft, die Stärke', [
      ex('I don’t have the [[strength]] to carry it.', 'У меня нет сил это нести.', 'Ich habe nicht die Kraft, das zu tragen.'),
      ex('Patience is one of her greatest [[strengths]].', 'Терпение — одна из самых сильных её сторон.', 'Geduld ist eine ihrer größten Stärken.')
    ], [['strengths and weaknesses', 'сильные и слабые стороны', 'Stärken und Schwächen'], ['gather your strength', 'собраться с силами', 'Kraft sammeln'], ['inner strength', 'внутренняя сила', 'innere Stärke']]),
    N('en:w9:surprise', 'surprise', 'surprises', 'B1', 'сюрприз, удивление', 'die Überraschung', [
      ex('Don’t tell her, it’s a [[surprise]]!', 'Не говори ей, это сюрприз!', 'Sag ihr nichts, es ist eine Überraschung!'),
      ex('To my [[surprise]], the shop was open.', 'К моему удивлению, магазин был открыт.', 'Zu meiner Überraschung hatte der Laden geöffnet.')
    ], [['come as a surprise', 'стать неожиданностью', 'überraschend kommen'], ['take by surprise', 'застать врасплох', 'überrumpeln'], ['in surprise', 'удивлённо', 'überrascht']]),
    N('en:w9:variety', 'variety', 'varieties', 'B2', 'разнообразие; сорт', 'die Vielfalt; die Sorte', [
      ex('I want more [[variety]] in my job.', 'Мне хочется больше разнообразия на работе.', 'Ich wünsche mir mehr Abwechslung im Job.'),
      ex('They grow fifteen [[varieties]] of apple.', 'Они выращивают пятнадцать сортов яблок.', 'Sie bauen fünfzehn Apfelsorten an.')
    ], [['a wide variety of', 'большое разнообразие', 'eine große Vielfalt an'], ['for the sake of variety', 'для разнообразия', 'zur Abwechslung'], ['a rare variety', 'редкий сорт', 'eine seltene Sorte']]),
    N('en:w9:warning', 'warning', 'warnings', 'B2', 'предупреждение', 'die Warnung', [
      ex('The storm hit without [[warning]].', 'Буря налетела без предупреждения.', 'Der Sturm brach ohne Vorwarnung los.'),
      ex('The referee gave him a [[warning]].', 'Судья сделал ему предупреждение.', 'Der Schiedsrichter verwarnte ihn.')
    ], [['a warning sign', 'тревожный признак', 'ein Warnzeichen'], ['ignore a warning', 'проигнорировать предупреждение', 'eine Warnung missachten'], ['a final warning', 'последнее предупреждение', 'eine letzte Warnung']]),
    N('en:w9:weakness', 'weakness', 'weaknesses', 'B2', 'слабость', 'die Schwäche', [
      ex('Chocolate is my [[weakness]].', 'Шоколад — моя слабость.', 'Schokolade ist meine Schwäche.'),
      ex('The report points out several [[weaknesses]] in the system.', 'Отчёт указывает на несколько слабых мест в системе.', 'Der Bericht zeigt mehrere Schwachstellen im System auf.')
    ], [['a sign of weakness', 'признак слабости', 'ein Zeichen von Schwäche'], ['have a weakness for', 'питать слабость к', 'eine Schwäche haben für'], ['exploit a weakness', 'воспользоваться слабостью', 'eine Schwäche ausnutzen']]),
    N('en:w9:wisdom', 'wisdom', '', 'B2', 'мудрость', 'die Weisheit', [
      ex('She shared her [[wisdom]] with us over a cup of tea.', 'За чашкой чая она делилась с нами своей мудростью.', 'Bei einer Tasse Tee teilte sie ihre Lebensweisheit mit uns.'),
      ex('I question the [[wisdom]] of swimming in this weather.', 'Сомневаюсь, что купаться в такую погоду разумно.', 'Ich bezweifle, dass es klug ist, bei diesem Wetter zu schwimmen.')
    ], [['words of wisdom', 'мудрые слова', 'weise Worte'], ['conventional wisdom', 'общепринятое мнение', 'die landläufige Meinung'], ['a wisdom tooth', 'зуб мудрости', 'ein Weisheitszahn']])
  ] });

  // Cards that already existed with one example: a second one and collocations.
  GT.enrich({
    'en:issue:n:main': { examples: [ex('Money isn’t the [[issue]] here.', 'Дело тут не в деньгах.', 'Es geht hier nicht ums Geld.')], colloc: col([['raise an issue', 'поднять вопрос', 'ein Thema ansprechen'], ['a sensitive issue', 'деликатный вопрос', 'ein heikles Thema'], ['take issue with', 'не согласиться с', 'nicht einverstanden sein mit']]) },
    'en:outcome:n:main': { examples: [ex('We’re still waiting for the [[outcome]] of the trial.', 'Мы всё ещё ждём исхода процесса.', 'Wir warten noch auf den Ausgang des Prozesses.')], colloc: col([['a positive outcome', 'положительный результат', 'ein positives Ergebnis'], ['the likely outcome', 'вероятный исход', 'der wahrscheinliche Ausgang'], ['predict the outcome', 'предсказать исход', 'den Ausgang vorhersagen']]) },
    'en:priority:n:main': { examples: [ex('Safety is our top [[priority]].', 'Безопасность для нас прежде всего.', 'Sicherheit hat für uns oberste Priorität.')], colloc: col([['a top priority', 'первоочередная задача', 'oberste Priorität'], ['take priority over', 'иметь приоритет перед', 'Vorrang haben vor'], ['set priorities', 'расставить приоритеты', 'Prioritäten setzen']]) },
    'en:purpose:n:main': { examples: [ex('What’s the [[purpose]] of your visit?', 'Какова цель вашего визита?', 'Was ist der Zweck Ihres Besuchs?')], colloc: col([['on purpose', 'нарочно', 'absichtlich'], ['serve a purpose', 'служить цели', 'einen Zweck erfüllen'], ['for this purpose', 'с этой целью', 'zu diesem Zweck']]) },
    'en:x27:fam:significance': { examples: [ex('Few people understood the [[significance]] of the discovery.', 'Мало кто понимал значение этого открытия.', 'Nur wenige verstanden die Bedeutung der Entdeckung.')], colloc: col([['of great significance', 'большой важности', 'von großer Bedeutung'], ['historical significance', 'историческое значение', 'die historische Bedeutung'], ['attach significance to', 'придавать значение', 'Bedeutung beimessen']]) },
    'en:solution:n:main': { examples: [ex('There’s no easy [[solution]] to this problem.', 'У этой проблемы нет простого решения.', 'Für dieses Problem gibt es keine einfache Lösung.')], colloc: col([['find a solution', 'найти решение', 'eine Lösung finden'], ['a practical solution', 'практичное решение', 'eine praktische Lösung'], ['a long-term solution', 'долгосрочное решение', 'eine langfristige Lösung']]) },
    'en:w6:anxiety': { examples: [ex('Exams cause a lot of [[anxiety]].', 'Экзамены вызывают сильную тревогу.', 'Prüfungen lösen viel Angst aus.')], colloc: col([['suffer from anxiety', 'страдать тревожностью', 'unter Angstzuständen leiden'], ['cause anxiety', 'вызывать тревогу', 'Angst auslösen'], ['social anxiety', 'социальная тревожность', 'die soziale Angst']]) },
    'en:attitude:n:main': { examples: [ex('I like her positive [[attitude]] to life.', 'Мне нравится её позитивное отношение к жизни.', 'Mir gefällt ihre positive Lebenseinstellung.')], colloc: col([['a positive attitude', 'позитивный настрой', 'eine positive Einstellung'], ['have an attitude problem', 'вести себя вызывающе', 'eine problematische Einstellung haben'], ['change your attitude', 'изменить своё отношение', 'seine Einstellung ändern']]) },
    'en:challenge:n:main': { examples: [ex('Finding a flat here is a real [[challenge]].', 'Найти здесь квартиру — настоящее испытание.', 'Hier eine Wohnung zu finden ist eine echte Herausforderung.')], colloc: col([['face a challenge', 'столкнуться с трудной задачей', 'vor einer Herausforderung stehen'], ['rise to the challenge', 'справиться с вызовом', 'sich der Herausforderung stellen'], ['a major challenge', 'серьёзное испытание', 'eine große Herausforderung']]) },
    'en:disagreement:n:main': { examples: [ex('We had a [[disagreement]] about money.', 'У нас возникли разногласия из-за денег.', 'Wir hatten eine Meinungsverschiedenheit wegen Geld.')], colloc: col([['settle a disagreement', 'уладить разногласие', 'eine Meinungsverschiedenheit beilegen'], ['a minor disagreement', 'небольшое разногласие', 'eine kleine Unstimmigkeit'], ['be in disagreement', 'не соглашаться', 'uneins sein']]) }
  });

  // Existing cards that belong to these topics too.
  [['en:content26:c1-assumption', 'b2_core_ideas'], ['en:w5:circumstance', 'b2_core_ideas'], ['en:evidence:n:main', 'b2_core_ideas'], ['en:w5:extent', 'b2_core_ideas'], ['en:issue:n:main', 'b2_core_ideas'], ['en:outcome:n:main', 'b2_core_ideas'], ['en:priority:n:main', 'b2_core_ideas'], ['en:purpose:n:main', 'b2_core_ideas'], ['en:x27:fam:significance', 'b2_core_ideas'], ['en:solution:n:main', 'b2_core_ideas'], ['en:w7:source', 'b2_core_ideas'], ['en:w5:tendency', 'b2_core_ideas'], ['en:w6:anxiety', 'b2_core_people'], ['en:attitude:n:main', 'b2_core_people'], ['en:challenge:n:main', 'b2_core_people'], ['en:concern:n:main', 'b2_core_people'], ['en:disagreement:n:main', 'b2_core_people'], ['en:w6:occupation', 'b2_core_people']].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
})();
