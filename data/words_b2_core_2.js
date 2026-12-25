/* German high-frequency words for B2–C1 that had no card yet: nouns. Every card has two examples and three collocations.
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
  function N(id, article, t, plural, level, ru, en, examples, colloc) {
    var o = { id: id, pos: 'noun', article: article, t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, en, examples, colloc);
  }
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'b2_core_reasons', name: 'Reasons & Ideas', level: 'b2', desc: 'Nouns every argument needs: Ziel, Grund, Konsequenz, Kriterium, Perspektive.', scenario: { ru: 'мы готовим доклад. Помоги мне назвать цель, причины, доводы и последствия и задавай уточняющие вопросы.', en: 'We are preparing a talk. Help me name the aim, the reasons, the arguments and the consequences, and ask follow-up questions.' } });
  GT.register({ tab: 'words', topic: 'b2_core_reasons', items: [
    N('w9-ziel', 'das', 'Ziel', 'die Ziele', 'B1', 'цель; место назначения', 'goal, aim; destination', [
      ex('Mein [[Ziel]] ist es, bis Sommer besser zu sprechen.', 'Моя цель — к лету говорить лучше.', 'My aim is to speak better by the summer.'),
      ex('Nach vier Stunden waren wir endlich am [[Ziel]].', 'Через четыре часа мы наконец были на месте.', 'After four hours we finally reached our destination.')
    ], [['sich ein Ziel setzen', 'поставить себе цель', 'to set oneself a goal'], ['ein Ziel verfolgen', 'преследовать цель', 'to pursue a goal'], ['das Ziel verfehlen', 'не достичь цели', 'to miss the target']]),
    N('w9-grund', 'der', 'Grund', 'die Gründe', 'B1', 'причина, основание', 'reason', [
      ex('Es gibt keinen [[Grund]] zur Sorge.', 'Нет причин для беспокойства.', 'There’s no reason to worry.'),
      ex('Aus welchem [[Grund]] hast du abgesagt?', 'По какой причине ты отказался?', 'What was your reason for cancelling?')
    ], [['aus gesundheitlichen Gründen', 'по состоянию здоровья', 'for health reasons'], ['einen Grund haben', 'иметь причину', 'to have a reason'], ['ohne Grund', 'без причины', 'for no reason']]),
    N('w9-verantwortung', 'die', 'Verantwortung', 'die Verantwortungen', 'B1', 'ответственность', 'responsibility', [
      ex('Wer trägt die [[Verantwortung]] für diesen Fehler?', 'Кто несёт ответственность за эту ошибку?', 'Who is responsible for this mistake?'),
      ex('Mit dem neuen Job kommt auch mehr [[Verantwortung]].', 'С новой работой приходит и больше ответственности.', 'The new job also brings more responsibility.')
    ], [['Verantwortung übernehmen', 'взять на себя ответственность', 'to take responsibility'], ['die Verantwortung tragen', 'нести ответственность', 'to bear the responsibility'], ['jemanden zur Verantwortung ziehen', 'привлечь кого-либо к ответственности', 'to hold someone accountable']]),
    N('w9-entscheidung', 'die', 'Entscheidung', 'die Entscheidungen', 'B1', 'решение (выбор)', 'decision', [
      ex('Die [[Entscheidung]] ist mir nicht leichtgefallen.', 'Это решение далось мне нелегко.', 'It wasn’t an easy decision for me.'),
      ex('Bis Freitag müssen wir eine [[Entscheidung]] treffen.', 'До пятницы нам нужно принять решение.', 'We have to make a decision by Friday.')
    ], [['eine Entscheidung treffen', 'принять решение', 'to make a decision'], ['eine Entscheidung bereuen', 'жалеть о решении', 'to regret a decision'], ['vor einer Entscheidung stehen', 'стоять перед выбором', 'to be faced with a decision']]),
    N('w9-entschluss', 'der', 'Entschluss', 'die Entschlüsse', 'B2', 'решение, решимость (что-то сделать)', 'decision, resolution', [
      ex('Ihr [[Entschluss]] steht fest: Sie wandert aus.', 'Её решение твёрдо: она эмигрирует.', 'Her mind is made up: she’s emigrating.'),
      ex('Nach der Krankheit fasste er den [[Entschluss]], weniger zu arbeiten.', 'После болезни он решил меньше работать.', 'After his illness he resolved to work less.')
    ], [['einen Entschluss fassen', 'принять решение', 'to make a decision'], ['zu dem Entschluss kommen', 'прийти к решению', 'to come to the decision'], ['ein mutiger Entschluss', 'смелое решение', 'a brave decision']]),
    N('w9-moeglichkeit', 'die', 'Möglichkeit', 'die Möglichkeiten', 'B1', 'возможность', 'possibility, opportunity', [
      ex('Gibt es eine [[Möglichkeit]], den Termin zu verschieben?', 'Есть ли возможность перенести встречу?', 'Is there any way of moving the appointment?'),
      ex('Wir haben zwei [[Möglichkeiten]]: warten oder zu Fuß gehen.', 'У нас два варианта: ждать или идти пешком.', 'We have two options: wait or walk.')
    ], [['die Möglichkeit haben', 'иметь возможность', 'to have the opportunity'], ['nach Möglichkeit', 'по возможности', 'if possible'], ['alle Möglichkeiten prüfen', 'рассмотреть все варианты', 'to look at all the options']]),
    N('w9-gelegenheit', 'die', 'Gelegenheit', 'die Gelegenheiten', 'B1', '(удобный) случай, возможность', 'opportunity, occasion', [
      ex('Bei [[Gelegenheit]] zeige ich dir die Fotos.', 'При случае покажу тебе фотографии.', 'I’ll show you the photos some time.'),
      ex('So eine [[Gelegenheit]] kommt nie wieder.', 'Такой случай больше не представится.', 'You’ll never get a chance like this again.')
    ], [['die Gelegenheit nutzen', 'воспользоваться случаем', 'to take the opportunity'], ['eine Gelegenheit verpassen', 'упустить случай', 'to miss an opportunity'], ['bei dieser Gelegenheit', 'пользуясь случаем', 'on this occasion']]),
    N('w9-chance', 'die', 'Chance', 'die Chancen', 'B1', 'шанс', 'chance', [
      ex('Gib ihm noch eine [[Chance]]!', 'Дай ему ещё один шанс!', 'Give him another chance!'),
      ex('Unsere [[Chancen]] stehen gar nicht schlecht.', 'Наши шансы совсем неплохи.', 'Our chances aren’t bad at all.')
    ], [['eine Chance bekommen', 'получить шанс', 'to get a chance'], ['keine Chance haben', 'не иметь шансов', 'to have no chance'], ['die Chance ergreifen', 'ухватиться за шанс', 'to seize the chance']]),
    N('w9-mittel', 'das', 'Mittel', 'die Mittel', 'B1', 'средство', 'means; remedy', [
      ex('Gegen Mücken hilft dieses [[Mittel]] am besten.', 'От комаров лучше всего помогает это средство.', 'This stuff works best against mosquitoes.'),
      ex('Dem Theater fehlen die [[Mittel]] für eine Renovierung.', 'У театра нет средств на ремонт.', 'The theatre lacks the funds for a renovation.')
    ], [['ein wirksames Mittel', 'действенное средство', 'an effective remedy'], ['mit allen Mitteln', 'всеми средствами', 'by every possible means'], ['finanzielle Mittel', 'финансовые средства', 'funds']]),
    N('w9-methode', 'die', 'Methode', 'die Methoden', 'B1', 'метод', 'method', [
      ex('Mit dieser [[Methode]] lernt man schnell viele Wörter.', 'С этим методом быстро запоминаешь много слов.', 'You can learn a lot of words quickly with this method.'),
      ex('Jede Lehrerin hat ihre eigenen [[Methoden]].', 'У каждой учительницы свои методы.', 'Every teacher has her own methods.')
    ], [['eine bewährte Methode', 'проверенный метод', 'a tried and tested method'], ['eine Methode anwenden', 'применять метод', 'to use a method'], ['verschiedene Methoden ausprobieren', 'пробовать разные методы', 'to try out different methods']]),
    N('w9-strategie', 'die', 'Strategie', 'die Strategien', 'B2', 'стратегия', 'strategy', [
      ex('Ohne klare [[Strategie]] verlieren wir nur Zeit.', 'Без чёткой стратегии мы только теряем время.', 'Without a clear strategy we’re just wasting time.'),
      ex('In der zweiten Halbzeit änderte das Team seine [[Strategie]].', 'Во втором тайме команда изменила стратегию.', 'The team changed its strategy in the second half.')
    ], [['eine Strategie entwickeln', 'разработать стратегию', 'to develop a strategy'], ['eine langfristige Strategie', 'долгосрочная стратегия', 'a long-term strategy'], ['die falsche Strategie', 'неверная стратегия', 'the wrong strategy']]),
    N('w9-prinzip', 'das', 'Prinzip', 'die Prinzipien', 'B2', 'принцип', 'principle', [
      ex('Im [[Prinzip]] hast du recht, aber es ist zu teuer.', 'В принципе ты прав, но это слишком дорого.', 'In principle you’re right, but it’s too expensive.'),
      ex('Er lügt nie, das ist für ihn ein [[Prinzip]].', 'Он никогда не лжёт, для него это принцип.', 'He never lies, it’s a matter of principle for him.')
    ], [['im Prinzip', 'в принципе', 'in principle'], ['aus Prinzip', 'из принципа', 'on principle'], ['seinen Prinzipien treu bleiben', 'оставаться верным своим принципам', 'to stick to one’s principles']]),
    N('w9-regel', 'die', 'Regel', 'die Regeln', 'B1', 'правило', 'rule', [
      ex('In dieser WG gibt es nur drei [[Regeln]].', 'В этой общей квартире всего три правила.', 'There are only three rules in this shared flat.'),
      ex('In der [[Regel]] antworten wir innerhalb eines Tages.', 'Как правило, мы отвечаем в течение дня.', 'As a rule we reply within a day.')
    ], [['in der Regel', 'как правило', 'as a rule'], ['sich an die Regeln halten', 'соблюдать правила', 'to stick to the rules'], ['gegen eine Regel verstoßen', 'нарушить правило', 'to break a rule']]),
    N('w9-kriterium', 'das', 'Kriterium', 'die Kriterien', 'B2', 'критерий', 'criterion', [
      ex('Der Preis ist nicht das einzige [[Kriterium]].', 'Цена — не единственный критерий.', 'The price isn’t the only criterion.'),
      ex('Nach welchen [[Kriterien]] wählen Sie die Bewerber aus?', 'По каким критериям вы отбираете кандидатов?', 'What criteria do you use to select applicants?')
    ], [['ein wichtiges Kriterium', 'важный критерий', 'an important criterion'], ['alle Kriterien erfüllen', 'соответствовать всем критериям', 'to meet all the criteria'], ['nach strengen Kriterien', 'по строгим критериям', 'according to strict criteria']]),
    N('w9-faktor', 'der', 'Faktor', 'die Faktoren', 'B1', 'фактор', 'factor', [
      ex('Schlaf ist ein wichtiger [[Faktor]] für die Gesundheit.', 'Сон — важный фактор здоровья.', 'Sleep is an important factor in your health.'),
      ex('Mehrere [[Faktoren]] haben zu dem Unfall geführt.', 'К аварии привело несколько факторов.', 'Several factors led to the accident.')
    ], [['ein entscheidender Faktor', 'решающий фактор', 'a decisive factor'], ['von vielen Faktoren abhängen', 'зависеть от многих факторов', 'to depend on many factors'], ['der menschliche Faktor', 'человеческий фактор', 'the human factor']]),
    N('w9-aspekt', 'der', 'Aspekt', 'die Aspekte', 'B2', 'аспект, сторона', 'aspect', [
      ex('Diesen [[Aspekt]] haben wir noch gar nicht besprochen.', 'Этот аспект мы ещё совсем не обсуждали.', 'We haven’t talked about this aspect at all yet.'),
      ex('Unter diesem [[Aspekt]] ist das Angebot interessant.', 'С этой точки зрения предложение интересное.', 'From this point of view the offer is interesting.')
    ], [['ein wichtiger Aspekt', 'важный аспект', 'an important aspect'], ['unter diesem Aspekt', 'с этой точки зрения', 'from this point of view'], ['der finanzielle Aspekt', 'финансовая сторона', 'the financial aspect']]),
    N('w9-argument', 'das', 'Argument', 'die Argumente', 'B2', 'аргумент, довод', 'argument, point', [
      ex('Das beste [[Argument]] für das Rad ist die Parkplatzsuche.', 'Лучший довод в пользу велосипеда — поиск парковки.', 'The best argument for cycling is having to look for a parking space.'),
      ex('Mir gehen langsam die [[Argumente]] aus.', 'У меня постепенно заканчиваются аргументы.', 'I’m slowly running out of arguments.')
    ], [['ein starkes Argument', 'сильный аргумент', 'a strong argument'], ['Argumente dafür und dagegen', 'доводы за и против', 'arguments for and against'], ['ein Argument entkräften', 'опровергнуть довод', 'to refute an argument']]),
    N('w9-begruendung', 'die', 'Begründung', 'die Begründungen', 'B1', 'обоснование', 'reason given, explanation', [
      ex('Der Antrag wurde ohne [[Begründung]] abgelehnt.', 'Заявку отклонили без объяснения причин.', 'The application was turned down without any explanation.'),
      ex('Seine [[Begründung]] klang wenig überzeugend.', 'Его обоснование звучало неубедительно.', 'His explanation didn’t sound very convincing.')
    ], [['mit der Begründung, dass', 'с тем обоснованием, что', 'on the grounds that'], ['eine Begründung verlangen', 'требовать обоснования', 'to demand an explanation'], ['eine schriftliche Begründung', 'письменное обоснование', 'a written explanation']]),
    N('w9-konsequenz', 'die', 'Konsequenz', 'die Konsequenzen', 'B2', 'последствие; последовательность', 'consequence; consistency', [
      ex('Wer schwarzfährt, muss mit [[Konsequenzen]] rechnen.', 'Кто ездит без билета, должен быть готов к последствиям.', 'Anyone who travels without a ticket must expect consequences.'),
      ex('Nach dem Skandal zog sie die [[Konsequenzen]] und trat zurück.', 'После скандала она сделала выводы и ушла в отставку.', 'After the scandal she faced the consequences and resigned.')
    ], [['Konsequenzen haben', 'иметь последствия', 'to have consequences'], ['die Konsequenzen ziehen', 'сделать выводы', 'to draw the necessary conclusions'], ['in letzter Konsequenz', 'в конечном счёте', 'ultimately']]),
    N('w9-effekt', 'der', 'Effekt', 'die Effekte', 'B2', 'эффект', 'effect', [
      ex('Die Creme hat bei mir keinen [[Effekt]].', 'На меня этот крем не действует.', 'The cream has no effect on me.'),
      ex('Durch Spiegel entsteht ein interessanter [[Effekt]].', 'Благодаря зеркалам возникает интересный эффект.', 'The mirrors create an interesting effect.')
    ], [['ein positiver Effekt', 'положительный эффект', 'a positive effect'], ['einen Effekt haben', 'иметь эффект', 'to have an effect'], ['ein angenehmer Nebeneffekt', 'приятный побочный эффект', 'a pleasant side effect']]),
    N('w9-reaktion', 'die', 'Reaktion', 'die Reaktionen', 'B1', 'реакция', 'reaction', [
      ex('Mit so einer heftigen [[Reaktion]] hatte ich nicht gerechnet.', 'Такой бурной реакции я не ожидал.', 'I hadn’t expected such a strong reaction.'),
      ex('Auf meinen Brief kam keine [[Reaktion]].', 'На моё письмо никто не отреагировал.', 'There was no response to my letter.')
    ], [['eine schnelle Reaktion', 'быстрая реакция', 'a quick reaction'], ['eine allergische Reaktion', 'аллергическая реакция', 'an allergic reaction'], ['die Reaktion auf die Kritik', 'реакция на критику', 'the reaction to the criticism']]),
    N('w9-notwendigkeit', 'die', 'Notwendigkeit', 'die Notwendigkeiten', 'B2', 'необходимость', 'necessity', [
      ex('Ich sehe keine [[Notwendigkeit]], sofort zu handeln.', 'Не вижу необходимости действовать немедленно.', 'I see no need to act immediately.'),
      ex('Auf dem Land ist ein Auto oft eine [[Notwendigkeit]].', 'В деревне машина — часто необходимость.', 'In the country a car is often a necessity.')
    ], [['die Notwendigkeit einsehen', 'понимать необходимость', 'to see the need'], ['eine absolute Notwendigkeit', 'абсолютная необходимость', 'an absolute necessity'], ['die Notwendigkeit betonen', 'подчёркивать необходимость', 'to stress the need']]),
    N('w9-wahrscheinlichkeit', 'die', 'Wahrscheinlichkeit', 'die Wahrscheinlichkeiten', 'B2', 'вероятность', 'probability, likelihood', [
      ex('Die [[Wahrscheinlichkeit]], im Lotto zu gewinnen, ist winzig.', 'Вероятность выиграть в лотерею ничтожна.', 'The chance of winning the lottery is tiny.'),
      ex('Mit hoher [[Wahrscheinlichkeit]] regnet es morgen.', 'Завтра с большой вероятностью будет дождь.', 'It will very probably rain tomorrow.')
    ], [['aller Wahrscheinlichkeit nach', 'по всей вероятности', 'in all probability'], ['mit hoher Wahrscheinlichkeit', 'с большой вероятностью', 'very probably'], ['eine geringe Wahrscheinlichkeit', 'малая вероятность', 'a low probability']]),
    N('w9-struktur', 'die', 'Struktur', 'die Strukturen', 'B1', 'структура', 'structure', [
      ex('Dein Aufsatz braucht eine klarere [[Struktur]].', 'Твоему сочинению нужна более чёткая структура.', 'Your essay needs a clearer structure.'),
      ex('Ein fester Tagesablauf gibt mir [[Struktur]].', 'Чёткий распорядок дня меня организует.', 'A fixed daily routine gives me structure.')
    ], [['eine klare Struktur', 'чёткая структура', 'a clear structure'], ['die Struktur eines Textes', 'структура текста', 'the structure of a text'], ['feste Strukturen schaffen', 'создать устойчивые структуры', 'to create fixed structures']]),
    N('w9-element', 'das', 'Element', 'die Elemente', 'B2', 'элемент', 'element', [
      ex('Licht ist ein wichtiges [[Element]] in diesem Raum.', 'Свет — важный элемент этого помещения.', 'Light is an important element in this room.'),
      ex('Der Tanz verbindet moderne und traditionelle [[Elemente]].', 'Танец соединяет современные и традиционные элементы.', 'The dance combines modern and traditional elements.')
    ], [['ein wesentliches Element', 'существенный элемент', 'an essential element'], ['in seinem Element sein', 'быть в своей стихии', 'to be in one’s element'], ['einzelne Elemente', 'отдельные элементы', 'individual elements']]),
    N('w9-funktion', 'die', 'Funktion', 'die Funktionen', 'B2', 'функция; должность', 'function; role', [
      ex('Welche [[Funktion]] hat dieser Knopf?', 'Какая функция у этой кнопки?', 'What does this button do?'),
      ex('In seiner [[Funktion]] als Trainer reist er viel.', 'Как тренер он много ездит.', 'In his role as coach he travels a lot.')
    ], [['eine Funktion erfüllen', 'выполнять функцию', 'to serve a function'], ['außer Funktion sein', 'не работать', 'to be out of order'], ['eine leitende Funktion', 'руководящая должность', 'a managerial role']]),
    N('w9-prozess', 'der', 'Prozess', 'die Prozesse', 'B1', 'процесс; судебный процесс', 'process; trial', [
      ex('Eine Sprache zu lernen ist ein langer [[Prozess]].', 'Изучение языка — долгий процесс.', 'Learning a language is a long process.'),
      ex('Im Herbst beginnt der [[Prozess]] gegen den Bankdirektor.', 'Осенью начнётся процесс над директором банка.', 'The trial of the bank manager begins in the autumn.')
    ], [['ein langwieriger Prozess', 'затяжной процесс', 'a lengthy process'], ['einen Prozess gewinnen', 'выиграть процесс', 'to win a case'], ['interne Prozesse', 'внутренние процессы', 'internal processes']]),
    N('w9-phase', 'die', 'Phase', 'die Phasen', 'B2', 'фаза, этап', 'phase, stage', [
      ex('Mein Sohn ist gerade in einer schwierigen [[Phase]].', 'У моего сына сейчас трудный период.', 'My son is going through a difficult phase.'),
      ex('Das Projekt geht jetzt in die letzte [[Phase]].', 'Проект вступает в последнюю фазу.', 'The project is now entering its final phase.')
    ], [['eine schwierige Phase', 'трудный период', 'a difficult phase'], ['die entscheidende Phase', 'решающий этап', 'the crucial stage'], ['in der ersten Phase', 'на первом этапе', 'in the first phase']]),
    N('w9-ebene', 'die', 'Ebene', 'die Ebenen', 'B2', 'уровень; равнина', 'level; plain', [
      ex('Darüber muss auf höherer [[Ebene]] entschieden werden.', 'Это должны решать на более высоком уровне.', 'That has to be decided at a higher level.'),
      ex('Auf der privaten [[Ebene]] verstehen wir uns gut.', 'В личном плане мы хорошо ладим.', 'On a personal level we get on well.')
    ], [['auf internationaler Ebene', 'на международном уровне', 'at international level'], ['auf politischer Ebene', 'на политическом уровне', 'at a political level'], ['auf einer Ebene liegen', 'находиться на одном уровне', 'to be on the same level']]),
    N('w9-bereich', 'der', 'Bereich', 'die Bereiche', 'B1', 'область, сфера, зона', 'area, field', [
      ex('In welchem [[Bereich]] arbeiten Sie?', 'В какой сфере вы работаете?', 'What field do you work in?'),
      ex('Dieser [[Bereich]] ist nur für Personal.', 'Эта зона только для персонала.', 'This area is for staff only.')
    ], [['im sozialen Bereich', 'в социальной сфере', 'in the social sector'], ['im Bereich des Möglichen', 'в пределах возможного', 'within the realms of possibility'], ['ein abgesperrter Bereich', 'огороженная зона', 'a cordoned-off area']]),
    N('w9-rahmen', 'der', 'Rahmen', 'die Rahmen', 'B2', 'рамка; рамки', 'frame; framework', [
      ex('Das Bild braucht einen schmalen [[Rahmen]].', 'Картине нужна узкая рамка.', 'The picture needs a narrow frame.'),
      ex('Wir feiern nur im kleinen [[Rahmen]].', 'Мы празднуем в узком кругу.', 'We’re only having a small celebration.')
    ], [['im Rahmen des Projekts', 'в рамках проекта', 'as part of the project'], ['den Rahmen sprengen', 'выйти за рамки', 'to go beyond the scope'], ['in einem festlichen Rahmen', 'в праздничной обстановке', 'in a festive setting']]),
    N('w9-kern', 'der', 'Kern', 'die Kerne', 'B2', 'ядро, суть; косточка', 'core; stone, pip', [
      ex('Im [[Kern]] geht es um Vertrauen.', 'По сути, речь идёт о доверии.', 'At its core, it’s about trust.'),
      ex('Vorsicht, in den Kirschen sind noch die [[Kerne]]!', 'Осторожно, вишни с косточками!', 'Careful, the cherries still have stones in them!')
    ], [['der Kern des Problems', 'суть проблемы', 'the heart of the problem'], ['im Kern', 'по сути', 'essentially'], ['ein wahrer Kern', 'доля правды', 'a grain of truth']]),
    N('w9-bezug', 'der', 'Bezug', 'die Bezüge', 'B2', 'отношение, связь; чехол', 'reference, connection; cover', [
      ex('In [[Bezug]] auf Pünktlichkeit ist sie sehr streng.', 'В отношении пунктуальности она очень строга.', 'She’s very strict when it comes to punctuality.'),
      ex('Zu moderner Kunst habe ich keinen [[Bezug]].', 'Современное искусство мне не близко.', 'I can’t relate to modern art.')
    ], [['in Bezug auf', 'в отношении, относительно', 'with regard to'], ['Bezug nehmen auf', 'сослаться на', 'to refer to'], ['einen persönlichen Bezug haben', 'иметь личную связь', 'to have a personal connection']]),
    N('w9-hinsicht', 'die', 'Hinsicht', 'die Hinsichten', 'B2', 'отношение (в каком-либо отношении)', 'respect, regard', [
      ex('In dieser [[Hinsicht]] sind wir uns einig.', 'В этом отношении мы едины.', 'We agree in this respect.'),
      ex('Der Urlaub war in jeder [[Hinsicht]] gelungen.', 'Отпуск удался во всех отношениях.', 'The holiday was a success in every way.')
    ], [['in dieser Hinsicht', 'в этом отношении', 'in this respect'], ['in vielerlei Hinsicht', 'во многих отношениях', 'in many respects'], ['in finanzieller Hinsicht', 'в финансовом отношении', 'from a financial point of view']]),
    N('w9-hintergrund', 'der', 'Hintergrund', 'die Hintergründe', 'B2', 'фон; предыстория', 'background', [
      ex('Im [[Hintergrund]] sieht man die Alpen.', 'На заднем плане видны Альпы.', 'You can see the Alps in the background.'),
      ex('Die [[Hintergründe]] der Tat sind noch unklar.', 'Обстоятельства преступления пока неясны.', 'The background to the crime is still unclear.')
    ], [['im Hintergrund bleiben', 'оставаться в тени', 'to stay in the background'], ['vor dem Hintergrund', 'на фоне', 'against the background'], ['die Hintergründe erklären', 'объяснить предысторию', 'to explain the background']]),
    N('w9-perspektive', 'die', 'Perspektive', 'die Perspektiven', 'B2', 'перспектива; точка зрения', 'perspective; prospect', [
      ex('Versuch mal, das aus meiner [[Perspektive]] zu sehen.', 'Попробуй посмотреть на это с моей точки зрения.', 'Try to see it from my perspective.'),
      ex('Junge Leute brauchen eine berufliche [[Perspektive]].', 'Молодым людям нужны профессиональные перспективы.', 'Young people need career prospects.')
    ], [['die Perspektive wechseln', 'посмотреть с другой стороны', 'to change one’s perspective'], ['aus der Perspektive eines Kindes', 'с точки зрения ребёнка', 'from a child’s perspective'], ['eine berufliche Perspektive', 'профессиональная перспектива', 'career prospects']]),
    N('w9-analyse', 'die', 'Analyse', 'die Analysen', 'B2', 'анализ', 'analysis', [
      ex('Die [[Analyse]] der Daten dauert noch eine Woche.', 'Анализ данных займёт ещё неделю.', 'The analysis of the data will take another week.'),
      ex('Ihre [[Analyse]] der Lage war erschreckend genau.', 'Её анализ ситуации был пугающе точным.', 'Her analysis of the situation was frighteningly accurate.')
    ], [['eine gründliche Analyse', 'тщательный анализ', 'a thorough analysis'], ['eine Analyse durchführen', 'провести анализ', 'to carry out an analysis'], ['das Ergebnis der Analyse', 'результат анализа', 'the result of the analysis']]),
    N('w9-annahme', 'die', 'Annahme', 'die Annahmen', 'B2', 'предположение; приём (посылки)', 'assumption; acceptance', [
      ex('Diese [[Annahme]] hat sich als falsch erwiesen.', 'Это предположение оказалось неверным.', 'This assumption turned out to be wrong.'),
      ex('Er kündigte in der [[Annahme]], sofort etwas Neues zu finden.', 'Он уволился, полагая, что сразу найдёт что-то новое.', 'He resigned on the assumption that he’d find something new straight away.')
    ], [['in der Annahme, dass', 'полагая, что', 'on the assumption that'], ['eine falsche Annahme', 'ошибочное предположение', 'a false assumption'], ['die Annahme verweigern', 'отказаться принять', 'to refuse to accept delivery']]),
    N('w9-theorie', 'die', 'Theorie', 'die Theorien', 'B1', 'теория', 'theory', [
      ex('In der [[Theorie]] klingt das ganz einfach.', 'В теории это звучит совсем просто.', 'In theory it sounds quite simple.'),
      ex('Für das Verschwinden der Katze hat jeder eine andere [[Theorie]].', 'Насчёт пропажи кошки у каждого своя теория.', 'Everyone has a different theory about the cat’s disappearance.')
    ], [['in der Theorie', 'в теории', 'in theory'], ['eine Theorie aufstellen', 'выдвинуть теорию', 'to put forward a theory'], ['Theorie und Praxis', 'теория и практика', 'theory and practice']]),
    N('w9-ueberlegung', 'die', 'Überlegung', 'die Überlegungen', 'B2', 'размышление, соображение', 'consideration, thought', [
      ex('Nach reiflicher [[Überlegung]] habe ich abgesagt.', 'По зрелом размышлении я отказался.', 'After careful consideration I said no.'),
      ex('Das ist eine [[Überlegung]] wert.', 'Об этом стоит подумать.', 'That’s worth considering.')
    ], [['nach reiflicher Überlegung', 'по зрелом размышлении', 'after careful consideration'], ['eine Überlegung wert sein', 'стоить того, чтобы подумать', 'to be worth considering'], ['Überlegungen anstellen', 'размышлять', 'to give some thought']]),
    N('w9-bewertung', 'die', 'Bewertung', 'die Bewertungen', 'B2', 'оценка, отзыв', 'assessment, review', [
      ex('Das Restaurant hat im Netz sehr gute [[Bewertungen]].', 'У ресторана очень хорошие отзывы в интернете.', 'The restaurant has very good reviews online.'),
      ex('Die [[Bewertung]] der Aufgaben dauert zwei Wochen.', 'Проверка заданий займёт две недели.', 'Marking the exercises will take two weeks.')
    ], [['eine schlechte Bewertung', 'плохой отзыв', 'a bad review'], ['eine Bewertung abgeben', 'оставить отзыв', 'to leave a review'], ['eine objektive Bewertung', 'объективная оценка', 'an objective assessment']]),
    N('w9-empfehlung', 'die', 'Empfehlung', 'die Empfehlungen', 'B1', 'рекомендация', 'recommendation', [
      ex('Auf [[Empfehlung]] meiner Ärztin schwimme ich zweimal pro Woche.', 'По рекомендации врача я плаваю два раза в неделю.', 'On my doctor’s recommendation I go swimming twice a week.'),
      ex('Hast du eine [[Empfehlung]] für ein gutes Buch?', 'Можешь порекомендовать хорошую книгу?', 'Can you recommend a good book?')
    ], [['auf Empfehlung', 'по рекомендации', 'on recommendation'], ['eine klare Empfehlung', 'однозначная рекомендация', 'a clear recommendation'], ['eine Empfehlung aussprechen', 'дать рекомендацию', 'to make a recommendation']]),
    N('w9-stellungnahme', 'die', 'Stellungnahme', 'die Stellungnahmen', 'C1', 'комментарий, отзыв, позиция', 'statement, comment', [
      ex('Der Minister lehnte eine [[Stellungnahme]] ab.', 'Министр отказался от комментариев.', 'The minister declined to comment.'),
      ex('Wir bitten Sie um eine schriftliche [[Stellungnahme]].', 'Просим вас письменно изложить свою позицию.', 'We would ask you for a written statement.')
    ], [['um eine Stellungnahme bitten', 'просить прокомментировать', 'to ask for a comment'], ['eine Stellungnahme abgeben', 'высказать позицию', 'to issue a statement'], ['eine offizielle Stellungnahme', 'официальный комментарий', 'an official statement']]),
    N('w9-vereinbarung', 'die', 'Vereinbarung', 'die Vereinbarungen', 'B2', 'соглашение, договорённость', 'agreement, arrangement', [
      ex('Laut [[Vereinbarung]] zahlt jeder die Hälfte.', 'По договорённости каждый платит половину.', 'Under the agreement each of us pays half.'),
      ex('Termine nur nach [[Vereinbarung]].', 'Приём только по записи.', 'By appointment only.')
    ], [['eine Vereinbarung treffen', 'заключить соглашение', 'to make an agreement'], ['nach Vereinbarung', 'по договорённости', 'by arrangement'], ['sich an die Vereinbarung halten', 'придерживаться соглашения', 'to keep to the agreement']]),
    N('w9-einigung', 'die', 'Einigung', 'die Einigungen', 'B2', 'согласие, договорённость', 'agreement, settlement', [
      ex('Im Tarifstreit gibt es noch keine [[Einigung]].', 'В споре о зарплатах соглашения пока нет.', 'There’s still no agreement in the pay dispute.'),
      ex('Nach zwei Tagen kam es zu einer [[Einigung]].', 'Через два дня удалось договориться.', 'After two days an agreement was reached.')
    ], [['eine Einigung erzielen', 'достичь соглашения', 'to reach an agreement'], ['eine gütliche Einigung', 'полюбовное соглашение', 'an amicable settlement'], ['auf eine Einigung hoffen', 'надеяться на соглашение', 'to hope for an agreement']]),
    N('w9-alternative', 'die', 'Alternative', 'die Alternativen', 'B1', 'альтернатива', 'alternative', [
      ex('Hafermilch ist eine gute [[Alternative]] zu Kuhmilch.', 'Овсяное молоко — хорошая альтернатива коровьему.', 'Oat milk is a good alternative to cow’s milk.'),
      ex('Uns bleibt keine [[Alternative]], wir müssen absagen.', 'У нас нет другого выхода, придётся отменить.', 'We have no alternative, we’ll have to cancel.')
    ], [['eine günstige Alternative', 'недорогая альтернатива', 'a cheap alternative'], ['keine Alternative haben', 'не иметь альтернативы', 'to have no alternative'], ['als Alternative vorschlagen', 'предложить как альтернативу', 'to suggest as an alternative']]),
    N('w9-ersatz', 'der', 'Ersatz', '', 'B1', 'замена', 'replacement, substitute', [
      ex('Für den kranken Pianisten fand man schnell [[Ersatz]].', 'Заболевшему пианисту быстро нашли замену.', 'They quickly found a replacement for the pianist who was ill.'),
      ex('Tabletten sind kein [[Ersatz]] für gesundes Essen.', 'Таблетки не заменяют здоровую еду.', 'Pills are no substitute for healthy food.')
    ], [['Ersatz finden', 'найти замену', 'to find a replacement'], ['als Ersatz dienen', 'служить заменой', 'to serve as a substitute'], ['ein vollwertiger Ersatz', 'полноценная замена', 'a fully adequate substitute']]),
    N('w9-verwendung', 'die', 'Verwendung', 'die Verwendungen', 'B2', 'применение, использование', 'use', [
      ex('Hast du [[Verwendung]] für diese alten Gläser?', 'Тебе пригодятся эти старые стаканы?', 'Do you have any use for these old glasses?'),
      ex('Die [[Verwendung]] von Plastik soll weiter zurückgehen.', 'Использование пластика должно и дальше сокращаться.', 'The use of plastic is meant to fall further.')
    ], [['Verwendung finden', 'находить применение', 'to be used'], ['keine Verwendung haben für', 'не иметь применения для', 'to have no use for'], ['die Verwendung von Fachbegriffen', 'использование терминов', 'the use of technical terms']]),
    N('w9-verbesserung', 'die', 'Verbesserung', 'die Verbesserungen', 'B2', 'улучшение', 'improvement', [
      ex('Die neue Buslinie ist eine echte [[Verbesserung]].', 'Новый автобусный маршрут — настоящее улучшение.', 'The new bus route is a real improvement.'),
      ex('Haben Sie Vorschläge zur [[Verbesserung]]?', 'У вас есть предложения по улучшению?', 'Do you have any suggestions for improvement?')
    ], [['eine deutliche Verbesserung', 'заметное улучшение', 'a marked improvement'], ['zur Verbesserung beitragen', 'способствовать улучшению', 'to help improve things'], ['Vorschläge zur Verbesserung', 'предложения по улучшению', 'suggestions for improvement']]),
    N('w9-einschraenkung', 'die', 'Einschränkung', 'die Einschränkungen', 'B2', 'ограничение', 'restriction, limitation', [
      ex('Wegen der Baustelle gibt es [[Einschränkungen]] im Bahnverkehr.', 'Из-за стройки движение поездов ограничено.', 'Building work is causing disruption to train services.'),
      ex('Ich kann das Hotel ohne [[Einschränkung]] empfehlen.', 'Я могу безоговорочно рекомендовать этот отель.', 'I can recommend the hotel without reservation.')
    ], [['ohne Einschränkung', 'безоговорочно', 'without reservation'], ['eine körperliche Einschränkung', 'физическое ограничение', 'a physical limitation'], ['mit einer Einschränkung', 'с одной оговоркой', 'with one qualification']])
  ] });

  topic({ id: 'b2_core_people', name: 'People & Feelings', level: 'b2', desc: 'Character, feelings and dealing with others: Eigenschaft, Neugier, Mitleid, Respekt, Vorliebe.', scenario: { ru: 'мы говорим о человеке, который сильно на меня повлиял. Спрашивай о его характере, сильных и слабых сторонах.', en: 'We talk about a person who has influenced me a lot. Ask about their character, strengths and weaknesses.' } });
  GT.register({ tab: 'words', topic: 'b2_core_people', items: [
    N('w9-ablehnung', 'die', 'Ablehnung', 'die Ablehnungen', 'B2', 'отказ, неприятие', 'rejection', [
      ex('Sein Vorschlag stieß auf [[Ablehnung]].', 'Его предложение встретили отрицательно.', 'His proposal met with rejection.'),
      ex('Nach zwanzig [[Ablehnungen]] bekam sie endlich eine Zusage.', 'После двадцати отказов она наконец получила согласие.', 'After twenty rejections she finally got an offer.')
    ], [['auf Ablehnung stoßen', 'встретить неприятие', 'to meet with rejection'], ['die Ablehnung begründen', 'обосновать отказ', 'to give reasons for the refusal'], ['offene Ablehnung', 'открытое неприятие', 'open hostility']]),
    N('w9-abneigung', 'die', 'Abneigung', 'die Abneigungen', 'C1', 'неприязнь (gegen)', 'dislike, aversion', [
      ex('Gegen Fisch hat er eine tiefe [[Abneigung]].', 'К рыбе он питает глубокую неприязнь.', 'He has a deep dislike of fish.'),
      ex('Die [[Abneigung]] zwischen den beiden ist kaum zu übersehen.', 'Взаимную неприязнь этих двоих трудно не заметить.', 'You can hardly miss the dislike between the two of them.')
    ], [['eine Abneigung gegen etwas haben', 'питать неприязнь к чему-либо', 'to have an aversion to something'], ['eine tiefe Abneigung', 'глубокая неприязнь', 'a deep dislike'], ['seine Abneigung zeigen', 'показывать неприязнь', 'to show one’s dislike']]),
    N('w9-achtung', 'die', 'Achtung', '', 'B2', 'уважение; внимание', 'respect; attention', [
      ex('Vor Menschen, die nachts arbeiten, habe ich große [[Achtung]].', 'Я очень уважаю людей, которые работают по ночам.', 'I have great respect for people who work nights.'),
      ex('[[Achtung]], die Türen schließen!', 'Осторожно, двери закрываются!', 'Attention, the doors are closing!')
    ], [['Achtung vor jemandem haben', 'уважать кого-либо', 'to have respect for someone'], ['alle Achtung!', 'снимаю шляпу!', 'well done!'], ['gegenseitige Achtung', 'взаимное уважение', 'mutual respect']]),
    N('w9-angelegenheit', 'die', 'Angelegenheit', 'die Angelegenheiten', 'B2', 'дело, вопрос', 'matter, affair', [
      ex('Misch dich nicht in meine [[Angelegenheiten]] ein!', 'Не лезь в мои дела!', 'Don’t meddle in my affairs!'),
      ex('In dieser [[Angelegenheit]] kann ich Ihnen leider nicht helfen.', 'В этом вопросе я, к сожалению, не могу вам помочь.', 'I’m afraid I can’t help you in this matter.')
    ], [['eine dringende Angelegenheit', 'срочное дело', 'an urgent matter'], ['eine private Angelegenheit', 'личное дело', 'a private matter'], ['sich um seine eigenen Angelegenheiten kümmern', 'заниматься своими делами', 'to mind one’s own business']]),
    N('w9-anstrengung', 'die', 'Anstrengung', 'die Anstrengungen', 'B2', 'усилие, напряжение', 'effort, strain', [
      ex('Mit letzter [[Anstrengung]] erreichte er den Gipfel.', 'Из последних сил он добрался до вершины.', 'With one last effort he reached the summit.'),
      ex('Nach der [[Anstrengung]] brauchte sie eine Pause.', 'После такого напряжения ей понадобился перерыв.', 'After all that effort she needed a break.')
    ], [['ohne große Anstrengung', 'без особых усилий', 'without much effort'], ['Anstrengungen unternehmen', 'прилагать усилия', 'to make efforts'], ['eine gemeinsame Anstrengung', 'совместные усилия', 'a joint effort']]),
    N('w9-anzahl', 'die', 'Anzahl', '', 'B1', 'число, количество', 'number', [
      ex('Die [[Anzahl]] der Plätze ist begrenzt.', 'Количество мест ограничено.', 'The number of places is limited.'),
      ex('Eine große [[Anzahl]] von Gästen kam zu spät.', 'Большое число гостей опоздало.', 'A large number of guests arrived late.')
    ], [['eine große Anzahl von', 'большое количество', 'a large number of'], ['die genaue Anzahl', 'точное количество', 'the exact number'], ['die Anzahl der Teilnehmer', 'число участников', 'the number of participants']]),
    N('w9-anzeichen', 'das', 'Anzeichen', 'die Anzeichen', 'B2', 'признак', 'sign', [
      ex('Fieber ist oft ein [[Anzeichen]] für eine Entzündung.', 'Температура — часто признак воспаления.', 'A temperature is often a sign of inflammation.'),
      ex('Es gibt keine [[Anzeichen]] dafür, dass jemand hier war.', 'Нет признаков того, что здесь кто-то был.', 'There’s no sign that anyone has been here.')
    ], [['erste Anzeichen', 'первые признаки', 'the first signs'], ['ein sicheres Anzeichen', 'верный признак', 'a sure sign'], ['Anzeichen erkennen', 'распознать признаки', 'to recognise the signs']]),
    N('w9-aufmerksamkeit', 'die', 'Aufmerksamkeit', 'die Aufmerksamkeiten', 'B2', 'внимание; знак внимания', 'attention; small gift', [
      ex('Kleine Kinder brauchen viel [[Aufmerksamkeit]].', 'Маленьким детям нужно много внимания.', 'Small children need a lot of attention.'),
      ex('Vielen Dank für Ihre [[Aufmerksamkeit]]!', 'Спасибо за внимание!', 'Thank you for your attention!')
    ], [['Aufmerksamkeit erregen', 'привлекать внимание', 'to attract attention'], ['jemandem Aufmerksamkeit schenken', 'уделить кому-либо внимание', 'to pay attention to someone'], ['eine kleine Aufmerksamkeit', 'маленький знак внимания', 'a small gift']]),
    N('w9-aufregung', 'die', 'Aufregung', 'die Aufregungen', 'B2', 'волнение, суматоха', 'excitement, agitation', [
      ex('Vor lauter [[Aufregung]] vergaß sie ihren Text.', 'От волнения она забыла слова.', 'She was so nervous that she forgot her lines.'),
      ex('Im Büro herrscht große [[Aufregung]] wegen des Umzugs.', 'В офисе суматоха из-за переезда.', 'The office is in turmoil because of the move.')
    ], [['vor Aufregung zittern', 'дрожать от волнения', 'to tremble with excitement'], ['für Aufregung sorgen', 'наделать шума', 'to cause a stir'], ['kein Grund zur Aufregung', 'нет причин волноваться', 'no need to get worked up']]),
    N('w9-austausch', 'der', 'Austausch', '', 'B2', 'обмен; замена', 'exchange; replacement', [
      ex('Der [[Austausch]] mit anderen Eltern tut mir gut.', 'Общение с другими родителями идёт мне на пользу.', 'Talking to other parents does me good.'),
      ex('Der [[Austausch]] der Batterie kostet 40 Euro.', 'Замена батареи стоит 40 евро.', 'Replacing the battery costs 40 euros.')
    ], [['im Austausch gegen', 'в обмен на', 'in exchange for'], ['ein reger Austausch', 'живой обмен', 'a lively exchange'], ['der Austausch von Informationen', 'обмен информацией', 'the exchange of information']]),
    N('w9-befuerchtung', 'die', 'Befürchtung', 'die Befürchtungen', 'B2', 'опасение', 'fear', [
      ex('Meine [[Befürchtungen]] haben sich zum Glück nicht bestätigt.', 'К счастью, мои опасения не подтвердились.', 'Fortunately my fears proved unfounded.'),
      ex('Sie äußerte die [[Befürchtung]], dass das Geld nicht reicht.', 'Она высказала опасение, что денег не хватит.', 'She said she was afraid the money wouldn’t be enough.')
    ], [['die schlimmsten Befürchtungen', 'самые худшие опасения', 'the worst fears'], ['Befürchtungen äußern', 'высказывать опасения', 'to express fears'], ['eine unbegründete Befürchtung', 'напрасное опасение', 'an unfounded fear']]),
    N('w9-begabung', 'die', 'Begabung', 'die Begabungen', 'B2', 'одарённость, талант', 'talent, gift', [
      ex('Ihre musikalische [[Begabung]] zeigte sich früh.', 'Её музыкальная одарённость проявилась рано.', 'Her musical talent showed early on.'),
      ex('Er hat eine [[Begabung]] dafür, andere zu beruhigen.', 'У него дар успокаивать людей.', 'He has a gift for calming people down.')
    ], [['eine besondere Begabung', 'особый талант', 'a special talent'], ['eine Begabung für Sprachen', 'способности к языкам', 'a gift for languages'], ['eine Begabung fördern', 'развивать талант', 'to encourage a talent']]),
    N('w9-begegnung', 'die', 'Begegnung', 'die Begegnungen', 'B2', 'встреча (часто случайная)', 'encounter, meeting', [
      ex('Die [[Begegnung]] mit dem alten Fischer werde ich nie vergessen.', 'Встречу со старым рыбаком я никогда не забуду.', 'I’ll never forget my encounter with the old fisherman.'),
      ex('Das Café ist ein Ort der [[Begegnung]].', 'Кафе — место, где люди встречаются.', 'The café is a place where people come together.')
    ], [['eine zufällige Begegnung', 'случайная встреча', 'a chance encounter'], ['die erste Begegnung', 'первая встреча', 'the first meeting'], ['ein Ort der Begegnung', 'место встреч', 'a meeting place']]),
    N('w9-begeisterung', 'die', 'Begeisterung', '', 'B2', 'воодушевление, восторг', 'enthusiasm', [
      ex('Voller [[Begeisterung]] erzählte er von der Reise.', 'С восторгом он рассказывал о поездке.', 'He talked about the trip full of enthusiasm.'),
      ex('Ihre [[Begeisterung]] für Vögel ist ansteckend.', 'Её увлечение птицами заразительно.', 'Her enthusiasm for birds is infectious.')
    ], [['mit Begeisterung', 'с воодушевлением', 'with enthusiasm'], ['Begeisterung auslösen', 'вызвать восторг', 'to generate enthusiasm'], ['vor Begeisterung jubeln', 'ликовать от восторга', 'to cheer with enthusiasm']]),
    N('w9-bemerkung', 'die', 'Bemerkung', 'die Bemerkungen', 'B2', 'замечание, реплика', 'remark, comment', [
      ex('Deine [[Bemerkung]] über ihr Kleid war unnötig.', 'Твоё замечание о её платье было лишним.', 'Your remark about her dress was uncalled for.'),
      ex('Erlauben Sie mir noch eine kurze [[Bemerkung]].', 'Позвольте ещё одно короткое замечание.', 'Allow me one more brief comment.')
    ], [['eine Bemerkung machen', 'сделать замечание', 'to make a remark'], ['eine spöttische Bemerkung', 'насмешливое замечание', 'a mocking remark'], ['eine beiläufige Bemerkung', 'брошенная вскользь реплика', 'a casual remark']]),
    N('w9-bemuehung', 'die', 'Bemühung', 'die Bemühungen', 'B2', 'старание, усилие', 'effort', [
      ex('Trotz aller [[Bemühungen]] blieb das Kind verschwunden.', 'Несмотря на все усилия, ребёнка не нашли.', 'Despite every effort the child was still missing.'),
      ex('Vielen Dank für Ihre [[Bemühungen]].', 'Благодарим вас за ваши старания.', 'Thank you very much for your efforts.')
    ], [['trotz aller Bemühungen', 'несмотря на все старания', 'despite every effort'], ['vergebliche Bemühungen', 'напрасные старания', 'futile efforts'], ['die Bemühungen verstärken', 'усилить старания', 'to step up efforts']]),
    N('w9-beobachtung', 'die', 'Beobachtung', 'die Beobachtungen', 'B2', 'наблюдение', 'observation', [
      ex('Er notiert seine [[Beobachtungen]] in einem Heft.', 'Он записывает наблюдения в тетрадь.', 'He writes his observations down in a notebook.'),
      ex('Zur [[Beobachtung]] musste sie eine Nacht im Krankenhaus bleiben.', 'Её оставили на ночь в больнице под наблюдением.', 'She had to stay in hospital overnight for observation.')
    ], [['unter Beobachtung stehen', 'находиться под наблюдением', 'to be under observation'], ['eine interessante Beobachtung machen', 'сделать интересное наблюдение', 'to make an interesting observation'], ['eine genaue Beobachtung', 'точное наблюдение', 'a close observation']]),
    N('w9-beschwerde', 'die', 'Beschwerde', 'die Beschwerden', 'B2', 'жалоба; (мн.) недомогание', 'complaint; (pl.) symptoms', [
      ex('Wegen des Lärms gab es viele [[Beschwerden]].', 'Из-за шума поступило много жалоб.', 'There were many complaints about the noise.'),
      ex('Welche [[Beschwerden]] haben Sie genau?', 'Что именно вас беспокоит?', 'What exactly are your symptoms?')
    ], [['eine Beschwerde einreichen', 'подать жалобу', 'to file a complaint'], ['Beschwerden beim Schlucken', 'затруднения при глотании', 'trouble swallowing'], ['eine berechtigte Beschwerde', 'обоснованная жалоба', 'a justified complaint']]),
    N('w9-beteiligung', 'die', 'Beteiligung', 'die Beteiligungen', 'B2', 'участие (an + Dat.)', 'participation, involvement', [
      ex('Die [[Beteiligung]] an der Umfrage war gering.', 'Участие в опросе было низким.', 'Participation in the survey was low.'),
      ex('Man wirft ihm die [[Beteiligung]] an einem Überfall vor.', 'Его обвиняют в участии в ограблении.', 'He is accused of involvement in a robbery.')
    ], [['eine rege Beteiligung', 'активное участие', 'lively participation'], ['die Beteiligung am Gewinn', 'участие в прибыли', 'a share in the profits'], ['unter Beteiligung von', 'при участии', 'with the participation of']]),
    N('w9-druck', 'der', 'Druck', '', 'B2', 'давление', 'pressure', [
      ex('Unter [[Druck]] arbeite ich erstaunlich gut.', 'Под давлением я работаю на удивление хорошо.', 'I work surprisingly well under pressure.'),
      ex('Der [[Druck]] in den Reifen ist zu niedrig.', 'Давление в шинах слишком низкое.', 'The pressure in the tyres is too low.')
    ], [['unter Druck stehen', 'находиться под давлением', 'to be under pressure'], ['Druck ausüben', 'оказывать давление', 'to exert pressure'], ['dem Druck standhalten', 'выдержать давление', 'to withstand the pressure']]),
    N('w9-durchschnitt', 'der', 'Durchschnitt', 'die Durchschnitte', 'B1', 'среднее, средний уровень', 'average', [
      ex('Im [[Durchschnitt]] schläft er sechs Stunden.', 'В среднем он спит шесть часов.', 'He sleeps six hours on average.'),
      ex('Ihre Noten liegen über dem [[Durchschnitt]].', 'Её оценки выше среднего.', 'Her marks are above average.')
    ], [['im Durchschnitt', 'в среднем', 'on average'], ['über dem Durchschnitt liegen', 'быть выше среднего', 'to be above average'], ['den Durchschnitt berechnen', 'вычислить среднее', 'to work out the average']]),
    N('w9-eifersucht', 'die', 'Eifersucht', '', 'B2', 'ревность', 'jealousy', [
      ex('Seine [[Eifersucht]] hat die Beziehung zerstört.', 'Его ревность разрушила отношения.', 'His jealousy destroyed the relationship.'),
      ex('Aus [[Eifersucht]] las sie seine Nachrichten.', 'Из ревности она читала его сообщения.', 'She read his messages out of jealousy.')
    ], [['aus Eifersucht', 'из ревности', 'out of jealousy'], ['krankhafte Eifersucht', 'болезненная ревность', 'pathological jealousy'], ['Eifersucht unter Geschwistern', 'ревность между братьями и сёстрами', 'sibling jealousy']]),
    N('w9-ehrlichkeit', 'die', 'Ehrlichkeit', '', 'B2', 'честность', 'honesty', [
      ex('Ich schätze deine [[Ehrlichkeit]], auch wenn sie wehtut.', 'Я ценю твою честность, даже если она ранит.', 'I appreciate your honesty, even when it hurts.'),
      ex('In aller [[Ehrlichkeit]]: Das Essen war furchtbar.', 'Честно говоря, еда была ужасной.', 'In all honesty, the food was terrible.')
    ], [['in aller Ehrlichkeit', 'со всей честностью', 'in all honesty'], ['absolute Ehrlichkeit', 'абсолютная честность', 'absolute honesty'], ['an jemandes Ehrlichkeit zweifeln', 'сомневаться в чьей-либо честности', 'to doubt someone’s honesty']]),
    N('w9-eigenschaft', 'die', 'Eigenschaft', 'die Eigenschaften', 'B2', 'свойство, качество', 'quality, characteristic', [
      ex('Geduld ist nicht seine stärkste [[Eigenschaft]].', 'Терпение — не самое сильное его качество.', 'Patience isn’t his strongest quality.'),
      ex('Das Material hat besondere [[Eigenschaften]].', 'У этого материала особые свойства.', 'The material has special properties.')
    ], [['eine gute Eigenschaft', 'хорошее качество', 'a good quality'], ['typische Eigenschaften', 'типичные свойства', 'typical characteristics'], ['in seiner Eigenschaft als', 'в качестве', 'in his capacity as']]),
    N('w9-entschlossenheit', 'die', 'Entschlossenheit', '', 'C1', 'решимость', 'determination', [
      ex('Mit großer [[Entschlossenheit]] kämpfte sie um ihr Haus.', 'С большой решимостью она боролась за свой дом.', 'She fought for her house with great determination.'),
      ex('In ihrem Blick lag [[Entschlossenheit]].', 'В её взгляде читалась решимость.', 'There was determination in her eyes.')
    ], [['Entschlossenheit zeigen', 'проявить решимость', 'to show determination'], ['mit aller Entschlossenheit', 'со всей решимостью', 'with the utmost determination'], ['es an Entschlossenheit fehlen lassen', 'не проявлять достаточной решимости', 'to be lacking in determination']]),
    N('w9-existenz', 'die', 'Existenz', 'die Existenzen', 'B2', 'существование; средства к жизни', 'existence; livelihood', [
      ex('Glaubst du an die [[Existenz]] von Außerirdischen?', 'Ты веришь в существование инопланетян?', 'Do you believe in the existence of aliens?'),
      ex('Der Brand hat ihre [[Existenz]] vernichtet.', 'Пожар лишил их средств к существованию.', 'The fire destroyed their livelihood.')
    ], [['sich eine Existenz aufbauen', 'встать на ноги', 'to build a life for oneself'], ['um seine Existenz kämpfen', 'бороться за выживание', 'to fight for survival'], ['die Existenz leugnen', 'отрицать существование', 'to deny the existence of something']]),
    N('w9-fantasie', 'die', 'Fantasie', 'die Fantasien', 'B2', 'фантазия, воображение', 'imagination', [
      ex('Kinder haben oft eine lebhafte [[Fantasie]].', 'У детей часто богатое воображение.', 'Children often have a vivid imagination.'),
      ex('Mit etwas [[Fantasie]] sieht man in der Wolke einen Hund.', 'При некоторой фантазии в облаке можно увидеть собаку.', 'With a bit of imagination you can see a dog in the cloud.')
    ], [['eine blühende Fantasie', 'буйная фантазия', 'a vivid imagination'], ['der Fantasie freien Lauf lassen', 'дать волю фантазии', 'to give free rein to one’s imagination'], ['viel Fantasie haben', 'иметь богатую фантазию', 'to have a lot of imagination']]),
    N('w9-fleiss', 'der', 'Fleiß', '', 'B2', 'прилежание, усердие', 'hard work, diligence', [
      ex('Mit [[Fleiß]] allein schafft man diese Prüfung nicht.', 'Одним усердием этот экзамен не сдать.', 'Hard work alone won’t get you through this exam.'),
      ex('Ihr [[Fleiß]] hat sich ausgezahlt.', 'Её усердие окупилось.', 'Her hard work has paid off.')
    ], [['mit viel Fleiß', 'с большим усердием', 'with a lot of hard work'], ['Fleiß belohnen', 'вознаграждать усердие', 'to reward hard work'], ['ohne Fleiß kein Preis', 'без труда не вытащишь и рыбку из пруда', 'no pain, no gain']]),
    N('w9-gedaechtnis', 'das', 'Gedächtnis', 'die Gedächtnisse', 'B2', 'память', 'memory', [
      ex('Für Namen habe ich ein schlechtes [[Gedächtnis]].', 'У меня плохая память на имена.', 'I have a bad memory for names.'),
      ex('Der Satz ist mir im [[Gedächtnis]] geblieben.', 'Эта фраза осталась у меня в памяти.', 'The sentence has stuck in my mind.')
    ], [['ein gutes Gedächtnis haben', 'иметь хорошую память', 'to have a good memory'], ['im Gedächtnis bleiben', 'остаться в памяти', 'to stick in one’s mind'], ['das Gedächtnis trainieren', 'тренировать память', 'to train one’s memory']]),
    N('w9-gegenwart', 'die', 'Gegenwart', '', 'B2', 'настоящее; присутствие', 'present; presence', [
      ex('Er lebt mehr in der Vergangenheit als in der [[Gegenwart]].', 'Он живёт больше прошлым, чем настоящим.', 'He lives more in the past than in the present.'),
      ex('In [[Gegenwart]] der Kinder sprechen wir nicht darüber.', 'В присутствии детей мы об этом не говорим.', 'We don’t talk about it in front of the children.')
    ], [['in der Gegenwart leben', 'жить настоящим', 'to live in the present'], ['in Gegenwart von', 'в присутствии', 'in the presence of'], ['die Kunst der Gegenwart', 'современное искусство', 'contemporary art']]),
    N('w9-gemeinsamkeit', 'die', 'Gemeinsamkeit', 'die Gemeinsamkeiten', 'B2', 'общая черта, общее', 'common feature, similarity', [
      ex('Wir haben mehr [[Gemeinsamkeiten]], als ich dachte.', 'У нас больше общего, чем я думал.', 'We have more in common than I thought.'),
      ex('Die einzige [[Gemeinsamkeit]] der Brüder ist ihr Lachen.', 'Единственное, что есть общего у братьев, — это смех.', 'The only thing the brothers have in common is their laugh.')
    ], [['viele Gemeinsamkeiten haben', 'иметь много общего', 'to have a lot in common'], ['Gemeinsamkeiten entdecken', 'находить общее', 'to discover things in common'], ['Gemeinsamkeiten und Unterschiede', 'сходства и различия', 'similarities and differences']]),
    N('w9-geheimnis', 'das', 'Geheimnis', 'die Geheimnisse', 'B1', 'секрет, тайна', 'secret, mystery', [
      ex('Kannst du ein [[Geheimnis]] für dich behalten?', 'Ты умеешь хранить секреты?', 'Can you keep a secret?'),
      ex('Es ist kein [[Geheimnis]], dass die beiden sich nicht mögen.', 'Не секрет, что эти двое друг друга недолюбливают.', 'It’s no secret that the two of them don’t like each other.')
    ], [['ein Geheimnis verraten', 'выдать секрет', 'to give away a secret'], ['ein offenes Geheimnis', 'секрет Полишинеля', 'an open secret'], ['ein Geheimnis lüften', 'раскрыть тайну', 'to reveal a secret']]),
    N('w9-genuss', 'der', 'Genuss', 'die Genüsse', 'B2', 'наслаждение; употребление', 'pleasure; consumption', [
      ex('Ein gutes Buch am Kamin ist für mich reiner [[Genuss]].', 'Хорошая книга у камина для меня чистое наслаждение.', 'A good book by the fire is pure pleasure for me.'),
      ex('Vom [[Genuss]] roher Bohnen ist abzuraten.', 'Употреблять сырую фасоль не рекомендуется.', 'Eating raw beans is not recommended.')
    ], [['ein wahrer Genuss', 'истинное наслаждение', 'a real treat'], ['mit Genuss essen', 'есть с удовольствием', 'to eat with relish'], ['in den Genuss von etwas kommen', 'получить что-либо (преимущество)', 'to enjoy the benefit of something']]),
    N('w9-hoffnung', 'die', 'Hoffnung', 'die Hoffnungen', 'B1', 'надежда', 'hope', [
      ex('Gib die [[Hoffnung]] nicht auf!', 'Не теряй надежды!', 'Don’t give up hope!'),
      ex('In der [[Hoffnung]] auf besseres Wetter blieben wir noch einen Tag.', 'В надежде на лучшую погоду мы остались ещё на день.', 'We stayed another day in the hope of better weather.')
    ], [['die Hoffnung aufgeben', 'потерять надежду', 'to give up hope'], ['sich Hoffnungen machen', 'питать надежды', 'to get one’s hopes up'], ['ein Funken Hoffnung', 'искра надежды', 'a glimmer of hope']]),
    N('w9-hoehepunkt', 'der', 'Höhepunkt', 'die Höhepunkte', 'B2', 'кульминация, пик', 'highlight, climax', [
      ex('Der [[Höhepunkt]] der Reise war die Nacht in der Wüste.', 'Кульминацией поездки стала ночь в пустыне.', 'The highlight of the trip was the night in the desert.'),
      ex('Die Stimmung erreichte um Mitternacht ihren [[Höhepunkt]].', 'К полуночи веселье достигло пика.', 'The atmosphere reached its peak at midnight.')
    ], [['der absolute Höhepunkt', 'абсолютная кульминация', 'the absolute highlight'], ['seinen Höhepunkt erreichen', 'достичь пика', 'to reach its peak'], ['auf dem Höhepunkt der Krise', 'в разгар кризиса', 'at the height of the crisis']]),
    N('w9-initiative', 'die', 'Initiative', 'die Initiativen', 'B2', 'инициатива', 'initiative', [
      ex('Jemand muss die [[Initiative]] ergreifen und sie anrufen.', 'Кто-то должен проявить инициативу и позвонить ей.', 'Somebody has to take the initiative and call her.'),
      ex('Eine [[Initiative]] von Anwohnern kämpft für den Erhalt des Parks.', 'Инициативная группа жителей борется за сохранение парка.', 'A residents’ group is fighting to save the park.')
    ], [['die Initiative ergreifen', 'взять инициативу в свои руки', 'to take the initiative'], ['auf eigene Initiative', 'по собственной инициативе', 'on one’s own initiative'], ['Initiative zeigen', 'проявлять инициативу', 'to show initiative']]),
    N('w9-irrtum', 'der', 'Irrtum', 'die Irrtümer', 'B2', 'заблуждение, ошибка', 'error, misunderstanding', [
      ex('Das muss ein [[Irrtum]] sein, ich habe nichts bestellt.', 'Это, должно быть, ошибка, я ничего не заказывал.', 'There must be some mistake, I haven’t ordered anything.'),
      ex('Es ist ein weitverbreiteter [[Irrtum]], dass Spinat viel Eisen enthält.', 'Распространённое заблуждение, что в шпинате много железа.', 'It’s a common misconception that spinach contains a lot of iron.')
    ], [['im Irrtum sein', 'заблуждаться', 'to be mistaken'], ['ein weitverbreiteter Irrtum', 'распространённое заблуждение', 'a common misconception'], ['einen Irrtum aufklären', 'прояснить недоразумение', 'to clear up a misunderstanding']]),
    N('w9-kampf', 'der', 'Kampf', 'die Kämpfe', 'B1', 'борьба, бой (um, gegen)', 'fight, struggle', [
      ex('Der [[Kampf]] um die besten Plätze beginnt um neun.', 'Борьба за лучшие места начнётся в девять.', 'The battle for the best seats starts at nine.'),
      ex('Sie hat den [[Kampf]] gegen den Krebs gewonnen.', 'Она победила в борьбе с раком.', 'She won her battle against cancer.')
    ], [['der Kampf gegen den Klimawandel', 'борьба с изменением климата', 'the fight against climate change'], ['den Kampf aufgeben', 'прекратить борьбу', 'to give up the fight'], ['ein harter Kampf', 'тяжёлая борьба', 'a hard fight']]),
    N('w9-langeweile', 'die', 'Langeweile', '', 'B2', 'скука', 'boredom', [
      ex('Aus reiner [[Langeweile]] habe ich den Keller aufgeräumt.', 'От нечего делать я прибрался в подвале.', 'I tidied the cellar out of sheer boredom.'),
      ex('Bei ihren Geschichten kommt nie [[Langeweile]] auf.', 'С её историями не соскучишься.', 'There’s never a dull moment with her stories.')
    ], [['aus Langeweile', 'от скуки', 'out of boredom'], ['vor Langeweile sterben', 'умирать от скуки', 'to die of boredom'], ['tödliche Langeweile', 'смертельная скука', 'deadly boredom']]),
    N('w9-macht', 'die', 'Macht', 'die Mächte', 'B2', 'власть, сила', 'power', [
      ex('Nach dem Putsch übernahm die Armee die [[Macht]].', 'После переворота власть взяла армия.', 'The army took power after the coup.'),
      ex('Unterschätze nie die [[Macht]] der Gewohnheit.', 'Никогда не недооценивай силу привычки.', 'Never underestimate the force of habit.')
    ], [['an die Macht kommen', 'прийти к власти', 'to come to power'], ['die Macht der Gewohnheit', 'сила привычки', 'the force of habit'], ['alles in seiner Macht Stehende tun', 'сделать всё, что в твоих силах', 'to do everything in one’s power']]),
    N('w9-mitleid', 'das', 'Mitleid', '', 'B2', 'сострадание, жалость (mit)', 'pity, sympathy', [
      ex('Ich habe kein [[Mitleid]] mit ihm, er ist selbst schuld.', 'Мне его не жалко, он сам виноват.', 'I don’t feel sorry for him, it’s his own fault.'),
      ex('Aus [[Mitleid]] nahm sie den Hund auf.', 'Из жалости она приютила собаку.', 'She took the dog in out of pity.')
    ], [['Mitleid haben mit', 'жалеть (кого-либо)', 'to feel sorry for'], ['Mitleid erregen', 'вызывать жалость', 'to arouse pity'], ['ohne Mitleid', 'без жалости', 'without pity']]),
    N('w9-muehe', 'die', 'Mühe', 'die Mühen', 'B1', 'труд, старание', 'effort, trouble', [
      ex('Danke, dass du dir so viel [[Mühe]] gegeben hast.', 'Спасибо, что ты так постарался.', 'Thanks for going to so much trouble.'),
      ex('Nur mit [[Mühe]] konnte er wach bleiben.', 'Он с трудом удерживался, чтобы не заснуть.', 'He could only stay awake with difficulty.')
    ], [['sich Mühe geben', 'стараться', 'to make an effort'], ['der Mühe wert sein', 'стоить усилий', 'to be worth the trouble'], ['mit Mühe und Not', 'с горем пополам', 'only just']]),
    N('w9-neid', 'der', 'Neid', '', 'B2', 'зависть (auf + Akk.)', 'envy', [
      ex('Aus [[Neid]] redet er ihren Erfolg schlecht.', 'Из зависти он принижает её успех.', 'He belittles her success out of envy.'),
      ex('Sie wurde blass vor [[Neid]].', 'Она побледнела от зависти.', 'She went green with envy.')
    ], [['blass vor Neid', 'бледный от зависти', 'green with envy'], ['aus Neid', 'из зависти', 'out of envy'], ['das muss der Neid ihm lassen', 'этого у него не отнимешь', 'you have to give him that']]),
    N('w9-neugier', 'die', 'Neugier', '', 'B2', 'любопытство', 'curiosity', [
      ex('Aus [[Neugier]] öffnete er das Paket.', 'Из любопытства он открыл посылку.', 'He opened the parcel out of curiosity.'),
      ex('Ihre [[Neugier]] war stärker als ihre Angst.', 'Любопытство пересилило её страх.', 'Her curiosity was stronger than her fear.')
    ], [['aus Neugier', 'из любопытства', 'out of curiosity'], ['die Neugier wecken', 'пробудить любопытство', 'to arouse curiosity'], ['vor Neugier platzen', 'сгорать от любопытства', 'to be bursting with curiosity']]),
    N('w9-pflicht', 'die', 'Pflicht', 'die Pflichten', 'B1', 'долг, обязанность', 'duty', [
      ex('Als Vermieter haben Sie auch [[Pflichten]].', 'У арендодателя есть и обязанности.', 'As a landlord you also have duties.'),
      ex('Im Auto ist der Gurt [[Pflicht]].', 'В машине ремень обязателен.', 'Wearing a seat belt is compulsory in a car.')
    ], [['seine Pflicht tun', 'исполнять свой долг', 'to do one’s duty'], ['Rechte und Pflichten', 'права и обязанности', 'rights and duties'], ['die Pflicht ruft', 'долг зовёт', 'duty calls']]),
    N('w9-respekt', 'der', 'Respekt', '', 'B1', 'уважение (vor + Dat.)', 'respect', [
      ex('Vor ihrer Leistung habe ich großen [[Respekt]].', 'Я очень уважаю её достижение.', 'I have great respect for what she’s achieved.'),
      ex('Bei allem [[Respekt]], das ist Unsinn.', 'При всём уважении, это ерунда.', 'With all due respect, that’s nonsense.')
    ], [['bei allem Respekt', 'при всём уважении', 'with all due respect'], ['sich Respekt verschaffen', 'заставить себя уважать', 'to gain respect'], ['jemandem mit Respekt begegnen', 'относиться к кому-либо с уважением', 'to treat someone with respect']]),
    N('w9-schutz', 'der', 'Schutz', '', 'B2', 'защита (vor, gegen)', 'protection', [
      ex('Unter dem Vordach suchten wir [[Schutz]] vor dem Regen.', 'Под навесом мы укрылись от дождя.', 'We took shelter from the rain under the porch.'),
      ex('Diese Creme bietet kaum [[Schutz]] gegen die Sonne.', 'Этот крем почти не защищает от солнца.', 'This cream offers hardly any protection against the sun.')
    ], [['Schutz suchen', 'искать защиты', 'to seek shelter'], ['Schutz bieten', 'давать защиту', 'to offer protection'], ['zum Schutz der Umwelt', 'для защиты окружающей среды', 'to protect the environment']]),
    N('w9-schwaeche', 'die', 'Schwäche', 'die Schwächen', 'B2', 'слабость', 'weakness', [
      ex('Schokolade ist meine größte [[Schwäche]].', 'Шоколад — моя главная слабость.', 'Chocolate is my biggest weakness.'),
      ex('Im Vorstellungsgespräch fragte man mich nach meinen [[Schwächen]].', 'На собеседовании меня спросили о слабых сторонах.', 'At the interview they asked me about my weaknesses.')
    ], [['Stärken und Schwächen', 'сильные и слабые стороны', 'strengths and weaknesses'], ['eine Schwäche für etwas haben', 'питать слабость к чему-либо', 'to have a soft spot for something'], ['Schwäche zeigen', 'показывать слабость', 'to show weakness']]),
    N('w9-ueberraschung', 'die', 'Überraschung', 'die Überraschungen', 'B1', 'сюрприз, неожиданность', 'surprise', [
      ex('Verrat nichts, es soll eine [[Überraschung]] sein!', 'Не проболтайся, это сюрприз!', 'Don’t give it away, it’s meant to be a surprise!'),
      ex('Zu meiner [[Überraschung]] sagte sie sofort ja.', 'К моему удивлению, она сразу согласилась.', 'To my surprise she said yes straight away.')
    ], [['eine böse Überraschung', 'неприятный сюрприз', 'a nasty surprise'], ['zu meiner Überraschung', 'к моему удивлению', 'to my surprise'], ['für eine Überraschung sorgen', 'преподнести сюрприз', 'to cause a surprise']]),
    N('w9-ueberzeugung', 'die', 'Überzeugung', 'die Überzeugungen', 'B1', 'убеждение, уверенность', 'conviction, belief', [
      ex('Aus [[Überzeugung]] isst sie kein Fleisch.', 'Она не ест мясо по убеждениям.', 'She doesn’t eat meat as a matter of principle.'),
      ex('Ich bin der festen [[Überzeugung]], dass wir gewinnen.', 'Я твёрдо убеждён, что мы победим.', 'I’m firmly convinced that we’ll win.')
    ], [['aus Überzeugung', 'по убеждению', 'out of conviction'], ['zu der Überzeugung gelangen', 'прийти к убеждению', 'to become convinced'], ['politische Überzeugungen', 'политические убеждения', 'political beliefs']]),
    N('w9-unterstuetzung', 'die', 'Unterstützung', 'die Unterstützungen', 'B1', 'поддержка, помощь', 'support', [
      ex('Ohne deine [[Unterstützung]] hätte ich das nicht geschafft.', 'Без твоей поддержки я бы не справился.', 'I couldn’t have done it without your support.'),
      ex('Die Familie bekommt finanzielle [[Unterstützung]] vom Staat.', 'Семья получает от государства материальную помощь.', 'The family gets financial support from the state.')
    ], [['um Unterstützung bitten', 'просить о поддержке', 'to ask for support'], ['moralische Unterstützung', 'моральная поддержка', 'moral support'], ['jemandem Unterstützung anbieten', 'предложить кому-либо поддержку', 'to offer someone support']]),
    N('w9-vorliebe', 'die', 'Vorliebe', 'die Vorlieben', 'B2', 'пристрастие, предпочтение (für)', 'preference, liking', [
      ex('Er hat eine [[Vorliebe]] für alte Uhren.', 'У него страсть к старым часам.', 'He has a fondness for old clocks.'),
      ex('Beim Essen haben wir ganz verschiedene [[Vorlieben]].', 'В еде у нас совсем разные вкусы.', 'We have completely different tastes in food.')
    ], [['eine Vorliebe für etwas haben', 'иметь пристрастие к чему-либо', 'to have a liking for something'], ['persönliche Vorlieben', 'личные предпочтения', 'personal preferences'], ['eine besondere Vorliebe', 'особое пристрастие', 'a particular fondness']]),
    N('w9-wahrheit', 'die', 'Wahrheit', 'die Wahrheiten', 'B1', 'правда, истина', 'truth', [
      ex('Sag mir bitte die [[Wahrheit]]!', 'Скажи мне, пожалуйста, правду!', 'Please tell me the truth!'),
      ex('In [[Wahrheit]] war er nie in Paris.', 'На самом деле он никогда не был в Париже.', 'In reality he’s never been to Paris.')
    ], [['die Wahrheit sagen', 'говорить правду', 'to tell the truth'], ['die nackte Wahrheit', 'голая правда', 'the plain truth'], ['der Wahrheit entsprechen', 'соответствовать действительности', 'to be true']]),
    N('w9-widerstand', 'der', 'Widerstand', 'die Widerstände', 'B2', 'сопротивление', 'resistance', [
      ex('Gegen die neue Straße gibt es viel [[Widerstand]].', 'Против новой дороги многие протестуют.', 'There’s a lot of opposition to the new road.'),
      ex('Der Dieb ließ sich ohne [[Widerstand]] festnehmen.', 'Вор не сопротивлялся при задержании.', 'The thief let himself be arrested without resistance.')
    ], [['Widerstand leisten', 'оказывать сопротивление', 'to put up resistance'], ['auf Widerstand stoßen', 'встретить сопротивление', 'to meet with resistance'], ['den Widerstand aufgeben', 'прекратить сопротивление', 'to give up resisting']]),
    N('w9-zeitpunkt', 'der', 'Zeitpunkt', 'die Zeitpunkte', 'B1', 'момент (времени)', 'moment, point in time', [
      ex('Das ist gerade kein guter [[Zeitpunkt]] für ein Gespräch.', 'Сейчас не лучший момент для разговора.', 'This isn’t a good time to talk.'),
      ex('Zu diesem [[Zeitpunkt]] wusste noch niemand davon.', 'На тот момент об этом ещё никто не знал.', 'At that point nobody knew about it yet.')
    ], [['zum jetzigen Zeitpunkt', 'на данный момент', 'at this point in time'], ['der richtige Zeitpunkt', 'подходящий момент', 'the right moment'], ['den Zeitpunkt verpassen', 'упустить момент', 'to miss the moment']])
  ] });
})();
