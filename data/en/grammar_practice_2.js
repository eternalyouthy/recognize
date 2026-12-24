/* More typed and word-order practice for existing English B2–C1 lessons: every such lesson has at least 12 drills.
 * gap(id, question, answer, [explanation ru, de], accepted) · ord(id, tokens, [meaning ru, de], [explanation ru, de], other valid orders)
 * Drill ids are permanent; every other correct answer is listed in `accepted`. */
(function () {
  'use strict';
  var pack = GT._target, topic = '';
  function pair(a) { return { ru: a[0], de: a[1] }; }
  function add(d, accepted) {
    if (accepted) d.accepted = accepted;
    GT.registerDrill(d, 'grammar', topic);
    pack.grammar[topic].drills.push(d);
  }
  function gap(id, q, answer, x, accepted) { add({ id: id, kind: 'gap', q: typeof q === 'string' ? q : pair(q), answer: answer, explain: pair(x) }, accepted); }
  function ord(id, tokens, q, x, accepted) {
    add({ id: id, kind: 'reorder', q: pair(['Соберите: «' + q[0] + '»', 'Bilde den Satz: „' + q[1] + '“']), tokens: tokens, answer: tokens.join(' '), explain: pair(x) }, accepted);
  }

  topic = 'deduction';
  gap('en-g2-deduction-1', 'Her coat’s gone, so she must ___ left already.', 'have', ['Вывод о прошлом: must have + третья форма.', 'Schlussfolgerung über die Vergangenheit: must have + Partizip.']);
  gap('en-g2-deduction-2', 'You’ve been driving all day. You ___ be exhausted! (I’m sure; begins with “m”)', 'must', ['Уверенный вывод о настоящем: must + инфинитив без to.', 'Sichere Schlussfolgerung über die Gegenwart: must + Infinitiv ohne to.']);
  ord('en-g2-deduction-3', ['They', 'can’t', 'have', 'heard', 'the bell.'], ['Они наверняка не слышали звонка.', 'Sie können die Klingel nicht gehört haben.'], ['Уверенность, что чего-то не было: can’t have + третья форма.', 'Sicher, dass etwas nicht passiert ist: can’t have + Partizip.']);

  topic = 'hedging';
  gap('en-g2-hedging-1', 'Prices are ___ to rise again next year. (probable; adjective ending in “-ly”)', 'likely', ['be likely to + инфинитив: «вероятно».', 'be likely to + Infinitiv: „wahrscheinlich“.']);
  ord('en-g2-hedging-2', ['The figures', 'appear', 'to be', 'slightly', 'out of date.'], ['Данные, судя по всему, немного устарели.', 'Die Zahlen scheinen etwas veraltet zu sein.'], ['appear to + инфинитив смягчает утверждение.', 'appear to + Infinitiv schwächt eine Aussage ab.']);
  ord('en-g2-hedging-3', ['It seems', 'that', 'few people', 'read', 'the instructions.'], ['Похоже, инструкцию читают немногие.', 'Es scheint, dass nur wenige die Anleitung lesen.'], ['It seems that + предложение: осторожный вывод вместо категоричного.', 'It seems that + Satz: vorsichtiger Schluss statt fester Behauptung.']);

  topic = 'future-perfect';
  gap('en-g2-future-perfect-1', 'By midnight I ___ (drive) for ten hours without a break. (Future Perfect Continuous)', 'will have been driving', ['Длительность к моменту в будущем: will have been + -ing.', 'Dauer bis zu einem Zeitpunkt in der Zukunft: will have been + -ing.'], ['will’ve been driving', '’ll have been driving', 'shall have been driving']);
  gap('en-g2-future-perfect-2', 'Don’t ring between two and three: I ___ (teach) then. (Future Continuous)', 'will be teaching', ['Действие в процессе в определённый момент будущего: will be + -ing.', 'Handlung, die zu einem Zeitpunkt in der Zukunft gerade läuft: will be + -ing.'], ['’ll be teaching', 'shall be teaching']);
  ord('en-g2-future-perfect-3', ['They', 'will have', 'left', 'by the time', 'we arrive.'], ['К нашему приезду они уже уедут.', 'Wenn wir ankommen, werden sie schon weg sein.'], ['После by the time стоит Present Simple, а не will.', 'Nach by the time steht das Present Simple, nicht will.'], ['By the time we arrive, they will have left.']);

  topic = 'third-conditional';
  gap('en-g2-third-conditional-1', 'If you had read the contract, you ___ (not / sign) it.', 'wouldn’t have signed', ['Результат в нереальном прошлом: would(n’t) have + третья форма.', 'Folge in der irrealen Vergangenheit: would(n’t) have + Partizip.'], ['would not have signed', 'would never have signed', 'might not have signed', 'mightn’t have signed']);
  gap('en-g2-third-conditional-2', 'I’d be less tired now if I ___ (go) to bed earlier last night.', 'had gone', ['Смешанный тип: условие в прошлом (Past Perfect), результат сейчас (would be).', 'Gemischter Typ: Bedingung in der Vergangenheit (Past Perfect), Folge jetzt (would be).'], ['’d gone', 'I’d gone']);
  ord('en-g2-third-conditional-3', ['We', 'might', 'have missed', 'the turning', 'without the map.'], ['Без карты мы могли бы пропустить поворот.', 'Ohne Karte hätten wir die Abzweigung vielleicht verpasst.'], ['might have + третья форма: возможный, но не случившийся результат.', 'might have + Partizip: eine mögliche Folge, die nicht eingetreten ist.'], ['Without the map, we might have missed the turning.']);

  topic = 'wish';
  gap('en-g2-wish-1', 'I wish I ___ (can) sing like you.', 'could', ['Сожаление о настоящем: wish + прошедшая форма, can → could.', 'Bedauern über die Gegenwart: wish + Vergangenheitsform, can → could.']);
  ord('en-g2-wish-2', ['If only', 'we', 'lived', 'closer', 'to the sea!'], ['Вот бы мы жили поближе к морю!', 'Wenn wir doch nur näher am Meer wohnen würden!'], ['If only + Past Simple: сильное желание, чтобы сейчас было иначе.', 'If only + Past Simple: der starke Wunsch, dass es jetzt anders wäre.']);
  ord('en-g2-wish-3', ['She', 'wishes', 'she', 'had', 'studied', 'law.'], ['Она жалеет, что не выучилась на юриста.', 'Sie bereut, dass sie nicht Jura studiert hat.'], ['Сожаление о прошлом: wish + Past Perfect.', 'Bedauern über die Vergangenheit: wish + Past Perfect.']);

  topic = 'reported-questions';
  gap('en-g2-reported-questions-1', '“Have you eaten?” → He wanted to know whether I ___ (eat).', 'had eaten', ['Present Perfect сдвигается в Past Perfect, порядок слов прямой.', 'Aus dem Present Perfect wird das Past Perfect, die Wortstellung ist die eines Aussagesatzes.'], ['’d eaten', 'I’d eaten']);
  ord('en-g2-reported-questions-2', ['Could you', 'tell me', 'where', 'the station', 'is?'], ['Не подскажете, где вокзал?', 'Können Sie mir sagen, wo der Bahnhof ist?'], ['В косвенном вопросе глагол стоит после подлежащего: where the station is.', 'In der indirekten Frage steht das Verb nach dem Subjekt: where the station is.']);
  ord('en-g2-reported-questions-3', ['I', 'wonder', 'who', 'left', 'this umbrella here.'], ['Интересно, кто оставил здесь этот зонт.', 'Ich frage mich, wer diesen Schirm hier vergessen hat.'], ['who — подлежащее, поэтому порядок слов не меняется и did не нужен.', 'who ist hier Subjekt, deshalb bleibt die Wortstellung gleich und did entfällt.'], ['Who left this umbrella here, I wonder.']);

  topic = 'relative-nondefining';
  gap('en-g2-relative-nondefining-1', 'Our neighbours, ___ dog barks all night, are moving out.', 'whose', ['whose показывает принадлежность: собака соседей.', 'whose zeigt Besitz an: der Hund der Nachbarn.']);
  gap('en-g2-relative-nondefining-2', 'She has two brothers, both of ___ play the piano.', 'whom', ['После of о людях: whom, а не them и не who.', 'Nach of steht bei Personen whom, nicht them oder who.']);
  ord('en-g2-relative-nondefining-3', ['The film,', 'which', 'lasted', 'three hours,', 'was', 'rather dull.'], ['Фильм, который шёл три часа, был довольно скучным.', 'Der Film, der drei Stunden dauerte, war ziemlich langweilig.'], ['Дополнительная информация выделяется запятыми с обеих сторон; that здесь невозможно.', 'Die Zusatzinformation steht zwischen zwei Kommas; that ist hier nicht möglich.']);

  topic = 'contrast';
  gap('en-g2-contrast-1', 'They won the match ___ the fact that two players were injured. (one word)', 'despite', ['despite the fact that + предложение.', 'despite the fact that + Satz.'], ['notwithstanding']);
  gap('en-g2-contrast-2', 'He went to work in spite of ___ (feel) ill.', 'feeling', ['После предлога of стоит форма на -ing.', 'Nach der Präposition of steht die -ing-Form.']);
  ord('en-g2-contrast-3', ['Although', 'it was', 'expensive,', 'we', 'bought', 'it.'], ['Хотя это было дорого, мы это купили.', 'Obwohl es teuer war, haben wir es gekauft.'], ['although + предложение с подлежащим и сказуемым; but во второй части не ставится.', 'although + Satz mit Subjekt und Verb; im zweiten Teil steht kein but.'], ['We bought it although it was expensive.']);

  topic = 'causative-have';
  gap('en-g2-causative-have-1', 'I need to get my passport ___ (renew) before the summer.', 'renewed', ['get + предмет + третья форма: то же, что have something done.', 'get + Sache + Partizip: dasselbe wie have something done.']);
  gap('en-g2-causative-have-2', 'She’s having her kitchen ___ (paint) at the moment.', 'painted', ['Время меняется в глаголе have, третья форма остаётся.', 'Die Zeitform steckt in have, das Partizip bleibt gleich.']);
  ord('en-g2-causative-have-3', ['Where', 'did', 'you', 'have', 'your hair', 'done?'], ['Где тебе делали причёску?', 'Wo hast du dir die Haare machen lassen?'], ['have здесь обычный глагол, поэтому вопрос строится с did.', 'have ist hier ein Vollverb, deshalb wird die Frage mit did gebildet.']);

  topic = 'modified-comparatives';
  gap('en-g2-modified-comparatives-1', 'Today’s test was ___ less difficult than last week’s. Only a tiny bit! (begins with “s”)', 'slightly', ['slightly — «чуть-чуть»: небольшая разница.', 'slightly = „etwas, ein kleines bisschen“: ein geringer Unterschied.'], ['somewhat']);
  gap('en-g2-modified-comparatives-2', 'This sofa costs twice as much ___ the other one.', 'as', ['twice as … as: «в два раза … чем».', 'twice as … as: „doppelt so … wie“.']);
  ord('en-g2-modified-comparatives-3', ['The new model', 'is', 'by far', 'the quietest.'], ['Новая модель намного тише всех остальных.', 'Das neue Modell ist mit Abstand das leiseste.'], ['С превосходной степенью: by far the quietest.', 'Beim Superlativ: by far the quietest.'], ['By far the quietest is the new model.', 'The new model is the quietest by far.', 'The quietest by far is the new model.']);

  topic = 'past-habitual';
  gap('en-g2-past-habitual-1', 'I ___ to hate olives, but now I love them.', 'used', ['used to о прошлом состоянии: раньше было так, теперь иначе.', 'used to für einen früheren Zustand: Früher war es so, heute nicht mehr.']);
  gap('en-g2-past-habitual-2', 'It took me months to get used to ___ (drive) on the left.', 'driving', ['get used to «привыкнуть»: to — предлог, после него -ing.', 'get used to „sich gewöhnen an“: to ist hier eine Präposition, danach steht -ing.']);
  ord('en-g2-past-habitual-3', ['We', 'didn’t', 'use to', 'lock', 'our front door.'], ['Раньше мы не запирали входную дверь.', 'Früher haben wir die Haustür nicht abgeschlossen.'], ['Отрицание: didn’t use to, без -d.', 'Verneinung: didn’t use to, ohne -d.']);

  topic = 'ing-to-meaning';
  gap('en-g2-ing-to-meaning-1', 'He ignored the noise and went on ___ (read) until midnight.', 'reading', ['went on reading — «продолжил читать»; went on to read — «затем перешёл к чтению».', 'went on reading = „las weiter“; went on to read = „ging dann dazu über zu lesen“.']);
  gap('en-g2-ing-to-meaning-2', 'I meant ___ (ring) you yesterday, but I completely forgot.', 'to ring', ['mean to do — «намереваться»; mean doing — «означать, влечь за собой».', 'mean to do = „vorhaben“; mean doing = „bedeuten, mit sich bringen“.']);

  topic = 'reporting-passive';
  gap('en-g2-reporting-passive-1', 'He is reported ___ (be) in hospital at the moment.', 'to be', ['Одновременное действие: is reported + простой инфинитив.', 'Gleichzeitig: is reported + einfacher Infinitiv.']);
  gap('en-g2-reporting-passive-2', 'It ___ (believe) that the fire started in the kitchen. (Present Simple Passive)', 'is believed', ['Безличный вариант: It is believed that + предложение.', 'Unpersönliche Form: It is believed that + Satz.']);
  ord('en-g2-reporting-passive-3', ['She', 'is said', 'to speak', 'seven languages.'], ['Говорят, она владеет семью языками.', 'Sie soll sieben Sprachen sprechen.'], ['is said to + инфинитив: «говорят, что она…».', 'is said to + Infinitiv entspricht dem deutschen „sollen“.']);

  topic = 'past-modals';
  gap('en-g2-past-modals-1', 'You ___ (should / not / tell) him. It was a secret!', 'shouldn’t have told', ['Упрёк о прошлом: shouldn’t have + третья форма.', 'Vorwurf über Vergangenes: shouldn’t have + Partizip.'], ['should not have told']);
  gap('en-g2-past-modals-2', 'She ran across the road without looking. She could have ___ killed!', 'been', ['Пассив: could have been + третья форма.', 'Passiv: could have been + Partizip.'], ['got']);
  ord('en-g2-past-modals-3', ['We', 'needn’t', 'have', 'booked', 'a table.'], ['Мы зря забронировали столик.', 'Wir hätten keinen Tisch zu reservieren brauchen.'], ['needn’t have + третья форма: сделали, но это оказалось не нужно.', 'needn’t have + Partizip: Man hat es getan, aber es war unnötig.']);

  topic = 'linking-b2';
  gap('en-g2-linking-b2-1', 'The flight was cancelled due ___ fog.', 'to', ['due to + существительное: «из-за».', 'due to + Nomen: „wegen“.']);
  gap('en-g2-linking-b2-2', 'I’ll take my laptop in ___ there’s time to work on the train.', 'case', ['in case + Present Simple: «на случай, если».', 'in case + Present Simple: „für den Fall, dass“.']);
  ord('en-g2-linking-b2-3', ['You can', 'go out', 'as long as', 'you’re back', 'by ten.'], ['Можешь пойти гулять, если вернёшься к десяти.', 'Du darfst ausgehen, solange du bis zehn zurück bist.'], ['as long as вводит условие; после него Present Simple, а не will.', 'as long as nennt eine Bedingung; danach steht das Present Simple, nicht will.'], ['As long as you’re back by ten, you can go out.']);

  topic = 'rather-better-time';
  gap('en-g2-rather-better-time-1', 'It’s time ___ (go) to bed, children. (infinitive)', 'to go', ['It’s time + to-инфинитив: «пора что-то сделать».', 'It’s time + to-Infinitiv: „Es ist Zeit, etwas zu tun“.']);
  gap('en-g2-rather-better-time-2', 'I’d rather ___ (not / talk) about it, if you don’t mind.', 'not talk', ['would rather not + инфинитив без to.', 'would rather not + Infinitiv ohne to.']);
  ord('en-g2-rather-better-time-3', ['We’d better', 'take', 'an umbrella,', 'hadn’t we?'], ['Нам лучше взять зонт, правда?', 'Wir nehmen besser einen Schirm mit, oder?'], ['’d better = had better, поэтому хвостик — hadn’t we.', '’d better = had better, daher das Frageanhängsel hadn’t we.']);

  topic = 'inversion';
  gap('en-g2-inversion-1', 'No sooner ___ we sat down than the lights went out.', 'had', ['No sooner had … than: инверсия с Past Perfect.', 'No sooner had … than: Inversion mit dem Past Perfect.']);

  topic = 'cleft';
  gap('en-g2-cleft-1', 'It’s not the money ___ worries me, it’s the time.', 'that', ['It is … that: выделяем, что именно беспокоит.', 'It is … that: Man hebt hervor, was genau Sorgen macht.'], ['which']);
  gap('en-g2-cleft-2', 'What I like about her ___ her sense of humour. (be, present)', 'is', ['What-предложение как подлежащее → глагол is.', 'Der What-Satz ist das Subjekt → is.']);
  ord('en-g2-cleft-3', ['It was', 'my grandmother', 'who', 'taught me', 'to swim.'], ['Именно бабушка научила меня плавать.', 'Es war meine Großmutter, die mir das Schwimmen beigebracht hat.'], ['It was + человек + who: выделяем, кто это сделал.', 'It was + Person + who: Man hebt hervor, wer es getan hat.']);

  topic = 'participle-clauses';
  gap('en-g2-participle-clauses-1', '___ (hear; one word) a strange noise, she turned on the light.', 'Hearing', ['Два действия подряд, подлежащее одно → форма на -ing.', 'Zwei Handlungen kurz nacheinander, dasselbe Subjekt → -ing-Form.']);
  gap('en-g2-participle-clauses-2', 'The books ___ (steal) from the library were found in a skip.', 'stolen', ['Пассивное значение («украденные») → третья форма.', 'Passive Bedeutung („gestohlen“) → Partizip Perfekt.']);
  ord('en-g2-participle-clauses-3', ['Having', 'lived abroad,', 'he', 'knew', 'the problem.'], ['Пожив за границей, он знал эту проблему.', 'Da er im Ausland gelebt hatte, kannte er das Problem.'], ['Having + третья форма: это было раньше основного действия.', 'Having + Partizip: Das geschah vor der Haupthandlung.'], ['He knew the problem, having lived abroad.', 'He, having lived abroad, knew the problem.']);

  topic = 'subjunctive';
  gap('en-g2-subjunctive-1', 'It is vital that every patient ___ (receive) the same care. (subjunctive, one word)', 'receive', ['Сослагательное наклонение: форма без -s даже в 3-м лице.', 'Subjunctive: Form ohne -s, auch in der 3. Person.']);
  gap('en-g2-subjunctive-2', 'They proposed that the meeting should ___ (postpone).', 'be postponed', ['Британский вариант: should + инфинитив; здесь пассив.', 'Britische Variante: should + Infinitiv, hier im Passiv.']);
  ord('en-g2-subjunctive-3', ['Her lawyer', 'suggested', 'that', 'she', 'say', 'nothing.'], ['Адвокат посоветовал ей ничего не говорить.', 'Ihr Anwalt riet ihr, nichts zu sagen.'], ['suggest that + лицо + инфинитив без to и без -s: she say.', 'suggest that + Person + Infinitiv ohne to und ohne -s: she say.']);

  topic = 'if-alternatives';
  gap('en-g2-if-alternatives-1', 'Take a map, ___ you’ll get lost. (= if you don’t)', 'or', ['or / otherwise: «иначе».', 'or / otherwise: „sonst“.'], ['otherwise', 'or else']);
  gap('en-g2-if-alternatives-2', 'You can borrow my car on ___ that you fill it up. (one word)', 'condition', ['on condition that: «при условии, что».', 'on condition that: „unter der Bedingung, dass“.']);
  ord('en-g2-if-alternatives-3', ['Suppose', 'you', 'lost', 'your job,', 'what', 'would you do?'], ['Предположим, ты потерял работу. Что бы ты сделал?', 'Angenommen, du würdest deine Stelle verlieren, was würdest du tun?'], ['Suppose заменяет if; дальше обычное условное предложение второго типа.', 'Suppose ersetzt if; danach folgt ein normaler Bedingungssatz Typ 2.']);

  topic = 'ellipsis-substitution';
  gap('en-g2-ellipsis-substitution-1', '“I haven’t seen the film.” “Neither ___ I.”', 'have', ['Повторяем вспомогательный глагол из первой фразы: have.', 'Man wiederholt das Hilfsverb aus dem ersten Satz: have.']);
  ord('en-g2-ellipsis-substitution-2', ['Take', 'the blue cups,', 'not', 'the green ones.'], ['Возьми синие чашки, а не зелёные.', 'Nimm die blauen Tassen, nicht die grünen.'], ['ones заменяет существительное во множественном числе (cups).', 'ones ersetzt ein Nomen im Plural (cups).']);

  topic = 'fronting-emphasis';
  gap('en-g2-fronting-emphasis-1', 'Strange ___ it may seem, I enjoy ironing.', 'as', ['Прилагательное + as + подлежащее + may: «как ни странно».', 'Adjektiv + as + Subjekt + may: „so seltsam es klingt“.'], ['though']);
  gap('en-g2-fronting-emphasis-2', 'On the hill ___ (stand) an old windmill. (Past Simple)', 'stood', ['Обстоятельство места впереди: глагол стоит перед подлежащим, без did.', 'Ortsangabe am Anfang: Das Verb steht vor dem Subjekt, ohne did.']);
  ord('en-g2-fronting-emphasis-3', ['All', 'I', 'want', 'is', 'a quiet evening.'], ['Всё, чего я хочу, — это спокойный вечер.', 'Alles, was ich will, ist ein ruhiger Abend.'], ['All I want is …: выделение, all здесь = «единственное, что».', 'All I want is …: Hervorhebung, all bedeutet hier „das Einzige, was“.'], ['A quiet evening is all I want.']);

  topic = 'discourse-markers-c1';
  gap('en-g2-discourse-markers-c1-1', 'The hotel was noisy. On the ___ hand, it was very central.', 'other', ['on the other hand: «с другой стороны».', 'on the other hand: „andererseits“.']);
  gap('en-g2-discourse-markers-c1-2', 'It’s a small flat, and an expensive one ___ that. (= in addition; one word)', 'at', ['at that: «к тому же», усиливает сказанное.', 'at that: „noch dazu“, verstärkt das Gesagte.']);
  ord('en-g2-discourse-markers-c1-3', ['As far as', 'the price', 'is concerned,', 'we', 'can’t complain.'], ['Что касается цены, жаловаться нам не на что.', 'Was den Preis betrifft, können wir uns nicht beklagen.'], ['as far as … is concerned: «что касается».', 'as far as … is concerned: „was … betrifft“.'], ['We can’t complain as far as the price is concerned.']);

  topic = 'advanced-modality';
  gap('en-g2-advanced-modality-1', 'The train is due ___ (arrive) at 9.15.', 'to arrive', ['be due to + инфинитив: по расписанию.', 'be due to + Infinitiv: laut Fahrplan oder Plan.']);
  gap('en-g2-advanced-modality-2', 'You’re ___ to need a visa, so check before you book. (probable; ends in “-ly”)', 'likely', ['be likely to: «скорее всего».', 'be likely to: „wahrscheinlich“.']);
  gap('en-g2-advanced-modality-3', 'We were ___ to be there at six, but the bus was late. (that was the plan; begins with “su”)', 'supposed', ['be supposed to: «должен был» по договорённости.', 'be supposed to: „sollen“ nach Plan oder Absprache.']);
  ord('en-g2-advanced-modality-4', ['You', 'may as well', 'tell', 'her', 'the truth.'], ['Можешь с тем же успехом сказать ей правду.', 'Du kannst ihr ebenso gut die Wahrheit sagen.'], ['may as well: «ничто не мешает, почему бы и нет».', 'may as well: „ebenso gut können“, es spricht nichts dagegen.']);

  topic = 'complex-passive-c1';
  gap('en-g2-complex-passive-c1-1', 'I don’t like ___ (tell) what to do.', 'being told', ['Пассив после like: being + третья форма (или to be told).', 'Passiv nach like: being + Partizip (oder to be told).'], ['to be told']);
  gap('en-g2-complex-passive-c1-2', 'The report must ___ (finish) last night — it’s on her desk this morning. (deduction about the past, passive)', 'have been finished', ['Вывод о прошлом в пассиве: must have been + третья форма.', 'Schlussfolgerung über die Vergangenheit im Passiv: must have been + Partizip.']);
  gap('en-g2-complex-passive-c1-3', 'She hopes ___ (choose) for the team. (passive infinitive)', 'to be chosen', ['Пассивный инфинитив: to be + третья форма.', 'Infinitiv Passiv: to be + Partizip.'], ['to get chosen', 'to have been chosen']);
  ord('en-g2-complex-passive-c1-4', ['He', 'remembers', 'being', 'taken', 'to the circus.'], ['Он помнит, как его водили в цирк.', 'Er erinnert sich daran, dass man ihn in den Zirkus mitgenommen hat.'], ['remember + being + третья форма: воспоминание в пассиве.', 'remember + being + Partizip: eine Erinnerung im Passiv.']);

  topic = 'future-in-the-past';
  gap('en-g2-future-in-the-past-1', 'We were just ___ to leave when it started to rain. (begins with “a”)', 'about', ['be about to: «вот-вот собирались».', 'be about to: „gerade im Begriff sein“.']);
  gap('en-g2-future-in-the-past-2', 'He promised that he ___ (will) write, but he never did.', 'would', ['Будущее, увиденное из прошлого: will → would.', 'Zukunft aus der Sicht der Vergangenheit: will → would.'], ['he’d', '’d']);
  ord('en-g2-future-in-the-past-3', ['She', 'was going to', 'phone,', 'but', 'she forgot.'], ['Она собиралась позвонить, но забыла.', 'Sie wollte anrufen, aber sie hat es vergessen.'], ['was going to: намерение, которое не осуществилось.', 'was going to: eine Absicht, aus der nichts wurde.']);

  topic = 'so-neither';
  gap('en-g2-so-neither-1', '“I couldn’t sleep last night.” “Neither ___ I.”', 'could', ['После neither повторяем тот же вспомогательный глагол без отрицания.', 'Nach neither steht dasselbe Hilfsverb ohne Verneinung.']);
  gap('en-g2-so-neither-2', '“I went by train.” “So ___ we.”', 'did', ['Past Simple → вспомогательный did.', 'Past Simple → Hilfsverb did.']);
  gap('en-g2-so-neither-3', 'I’ve tried both shops, but ___ of them had my size, so I came home empty-handed.', 'neither', ['both → neither: «ни один из двух».', 'both → neither: „keiner von beiden“.']);
  ord('en-g2-so-neither-4', ['You can', 'pay', 'either', 'by card', 'or', 'in cash.'], ['Можно оплатить либо картой, либо наличными.', 'Sie können entweder mit Karte oder bar bezahlen.'], ['either … or: «или … или».', 'either … or: „entweder … oder“.'], ['You can either pay by card or in cash.', 'You can pay either in cash or by card.', 'You can either pay in cash or by card.']);

  topic = 'adjective-order';
  gap('en-g2-adjective-order-1', 'Put the words in the right order: (black / old / heavy) She was carrying a ___ suitcase.', 'heavy old black', ['Вес или размер → возраст → цвет.', 'Gewicht oder Größe → Alter → Farbe.']);
  gap('en-g2-adjective-order-2', 'Put the words in the right order: (wooden / lovely / small) He made me a ___ box.', 'lovely small wooden', ['Мнение → размер → материал.', 'Meinung → Größe → Material.']);
  ord('en-g2-adjective-order-3', ['They', 'live in', 'a', 'tiny', 'white', 'stone', 'cottage.'], ['Они живут в крошечном белом каменном домике.', 'Sie wohnen in einem winzigen weißen Steinhäuschen.'], ['Размер → цвет → материал.', 'Größe → Farbe → Material.']);
  ord('en-g2-adjective-order-4', ['I', 'bought', 'two', 'nice', 'round', 'French', 'cheeses.'], ['Я купил два хороших круглых французских сыра.', 'Ich habe zwei schöne runde französische Käse gekauft.'], ['Число → мнение → форма → происхождение.', 'Zahl → Meinung → Form → Herkunft.']);

  topic = 'wh-ever';
  gap('en-g2-wh-ever-1', '___ told you that was lying. (any person; one word)', 'Whoever', ['whoever: «кто бы ни».', 'whoever: „wer auch immer“.']);
  gap('en-g2-wh-ever-2', '___ many times I explain it, he doesn’t understand. (one word)', 'However', ['however + прилагательное или many / much: «сколько бы ни».', 'however + Adjektiv oder many / much: „wie … auch immer“.']);
  gap('en-g2-wh-ever-3', 'Come and see us ___ you’re in town. (= every time; one word ending in “-ever”)', 'whenever', ['whenever: «всякий раз, когда».', 'whenever: „immer wenn“.']);
  ord('en-g2-wh-ever-4', ['Whichever', 'bus', 'you take,', 'you’ll', 'be late.'], ['На каком бы автобусе ты ни поехал, ты опоздаешь.', 'Egal, welchen Bus du nimmst, du kommst zu spät.'], ['whichever + существительное: выбор из известных вариантов.', 'whichever + Nomen: Auswahl aus bekannten Möglichkeiten.'], ['You’ll be late whichever bus you take.']);

  topic = 'relative-quantifiers';
  gap('en-g2-relative-quantifiers-1', 'He told me three stories, all of ___ were untrue.', 'which', ['О вещах: all of which.', 'Bei Sachen: all of which.']);
  gap('en-g2-relative-quantifiers-2', 'I invited ten colleagues, ___ of whom turned up. I waited alone all evening.', 'none', ['none of whom: «ни один из которых».', 'none of whom: „von denen keiner“.'], ['not one', 'not a single one']);
  gap('en-g2-relative-quantifiers-3', 'The company has 200 employees, a third of ___ work from home.', 'whom', ['О людях после of: whom.', 'Bei Personen nach of: whom.']);
  ord('en-g2-relative-quantifiers-4', ['We', 'tried', 'two hotels,', 'both of which', 'were full.'], ['Мы обратились в две гостиницы, и обе были заняты.', 'Wir haben es in zwei Hotels versucht, die beide voll waren.'], ['both of which вводит дополнительную информацию после запятой.', 'both of which leitet nach dem Komma eine Zusatzinformation ein.']);

  topic = 'nominalisation';
  gap('en-g2-nominalisation-1', 'They failed to reply. → Their ___ to reply annoyed us.', 'failure', ['fail → failure; to + инфинитив остаётся.', 'fail → failure; to + Infinitiv bleibt.']);
  gap('en-g2-nominalisation-2', 'The bridge was built quickly. → The quick ___ of the bridge … (noun from “construct”)', 'construction', ['construct → construction + of + объект.', 'construct → construction + of + Objekt.']);
  gap('en-g2-nominalisation-3', 'The two groups differ in age. → There is a ___ in age between the two groups.', 'difference', ['Глагол differ → существительное difference.', 'Verb differ → Nomen difference.']);
  ord('en-g2-nominalisation-4', ['The', 'discovery', 'of', 'the ship', 'caused', 'great excitement.'], ['Обнаружение корабля вызвало большое волнение.', 'Die Entdeckung des Schiffes löste große Aufregung aus.'], ['discover → the discovery of: глагол превращается в существительное.', 'discover → the discovery of: Aus dem Verb wird ein Nomen.']);

  topic = 'concession-c1';
  gap('en-g2-concession-c1-1', '___ though the evidence is weak, many people believe the story.', 'Even', ['even though: «хотя, даже несмотря на то что».', 'even though: „obwohl“.']);
  gap('en-g2-concession-c1-2', 'Rich ___ he is, he never pays for lunch.', 'as', ['Прилагательное + as / though + подлежащее: «как бы ни был богат».', 'Adjektiv + as / though + Subjekt: „so reich er auch ist“.'], ['though']);
  gap('en-g2-concession-c1-3', 'I’ll finish this tonight, no ___ how long it takes.', 'matter', ['no matter how: «как бы … ни».', 'no matter how: „egal wie“.']);
  ord('en-g2-concession-c1-4', ['It’s', 'a small,', 'if', 'rather expensive,', 'restaurant.'], ['Это маленький, хотя и довольно дорогой ресторан.', 'Es ist ein kleines, wenn auch ziemlich teures Restaurant.'], ['if здесь значит «хотя и», оборот выделен запятыми.', 'if bedeutet hier „wenn auch“ und steht zwischen Kommas.'], ['It’s a small restaurant, if rather expensive.']);

  topic = 'make-let-get';
  gap('en-g2-make-let-get-1', 'My parents never let me ___ (stay) up late.', 'stay', ['let + человек + инфинитив без to.', 'let + Person + Infinitiv ohne to.']);
  gap('en-g2-make-let-get-2', 'The film was so sad that it made everyone ___ (cry).', 'cry', ['make + человек + инфинитив без to.', 'make + Person + Infinitiv ohne to.']);
  ord('en-g2-make-let-get-3', ['How', 'did', 'you', 'get', 'him', 'to agree?'], ['Как тебе удалось его уговорить?', 'Wie hast du ihn dazu gebracht zuzustimmen?'], ['get + человек + to-инфинитив: «уговорить, добиться».', 'get + Person + to-Infinitiv: „dazu bringen“.']);

  topic = 'as-if';
  gap('en-g2-as-if-1', 'They looked at us as ___ we came from another planet. (not “if”)', 'though', ['as though значит то же, что as if.', 'as though bedeutet dasselbe wie as if.']);
  gap('en-g2-as-if-2', 'She orders everyone about as if she ___ (be) the boss, but she’s only a trainee.', 'were', ['Нереальное сравнение: were (в разговорной речи и was).', 'Irrealer Vergleich: were (umgangssprachlich auch was).'], ['was']);
  gap('en-g2-as-if-3', 'It smells as if something ___ (burn). Check the oven! (Present Continuous)', 'is burning', ['Реальная догадка → обычное настоящее время.', 'Reale Vermutung → normale Gegenwartsform.'], ['’s burning']);
  ord('en-g2-as-if-4', ['You', 'look', 'as if', 'you’ve', 'seen', 'a ghost.'], ['У тебя такой вид, будто ты увидел привидение.', 'Du siehst aus, als hättest du ein Gespenst gesehen.'], ['look as if + предложение: «выглядеть так, будто».', 'look as if + Satz: „aussehen, als ob“.']);

  topic = 'dependent-prepositions';
  gap('en-g2-dependent-prepositions-1', 'It depends ___ how much time we have.', 'on', ['depend on: «зависеть от».', 'depend on: „abhängen von“.'], ['upon']);
  gap('en-g2-dependent-prepositions-2', 'She succeeded ___ passing the test at the third attempt.', 'in', ['succeed in + -ing: «суметь, добиться».', 'succeed in + -ing: „es schaffen, etwas zu tun“.']);
  gap('en-g2-dependent-prepositions-3', 'I’m not very keen ___ horror films.', 'on', ['keen on: «увлекаться, любить».', 'keen on: „begeistert von“.']);

  topic = 'the-places';
  gap('en-g2-the-places-1', 'He crossed ___ Atlantic in a rowing boat.', 'the', ['Моря и океаны — с the.', 'Meere und Ozeane stehen mit the.']);
  gap('en-g2-the-places-2', 'My brother is in hospital. I’m going to ___ hospital this evening to visit him.', 'the', ['Больной — in hospital; посетитель идёт в здание — to the hospital.', 'Als Patient: in hospital; als Besucher geht man ins Gebäude: to the hospital.']);
  ord('en-g2-the-places-3', ['Mount Etna', 'is', 'the highest active volcano', 'in Europe.'], ['Этна — самый высокий действующий вулкан Европы.', 'Der Ätna ist der höchste aktive Vulkan Europas.'], ['Отдельные горы и континенты — без артикля.', 'Einzelne Berge und Kontinente stehen ohne Artikel.'], ['The highest active volcano in Europe is Mount Etna.']);

  topic = 'extreme-adjectives';
  gap('en-g2-extreme-adjectives-1', 'very cold = ___ (begins with “f”, ends in “-ing”)', 'freezing', ['freezing = very cold; усиливается словом absolutely.', 'freezing = very cold; wird mit absolutely verstärkt.']);
  gap('en-g2-extreme-adjectives-2', 'very tired = ___ (begins with “e”)', 'exhausted', ['exhausted = very tired; very exhausted не говорят.', 'exhausted = very tired; very exhausted sagt man nicht.']);
  ord('en-g2-extreme-adjectives-3', ['It was', 'an', 'absolutely', 'enormous', 'spider.'], ['Это был просто огромный паук.', 'Es war eine absolut riesige Spinne.'], ['С крайними прилагательными: absolutely, а не very.', 'Bei extremen Adjektiven steht absolutely, nicht very.']);

  topic = 'emphatic-do';
  gap('en-g2-emphatic-do-1', 'You’re wrong, she ___ (emphatic) live here. I saw her this morning.', 'does', ['Усиление в Present Simple, 3-е лицо: does + инфинитив.', 'Verstärkung im Present Simple, 3. Person: does + Infinitiv.']);
  gap('en-g2-emphatic-do-2', 'I didn’t see Tom, but I did ___ (see) his sister.', 'see', ['После did — начальная форма.', 'Nach did steht die Grundform.']);
  gap('en-g2-emphatic-do-3', '___ be careful on those stairs! (emphatic; auxiliary verb, not “please”)', 'Do', ['Do + повелительное наклонение: настоятельная или вежливая просьба.', 'Do + Imperativ: eindringliche oder höfliche Bitte.']);
  ord('en-g2-emphatic-do-4', ['We', 'do', 'appreciate', 'all', 'your help.'], ['Мы правда очень ценим всю вашу помощь.', 'Wir wissen all Ihre Hilfe wirklich zu schätzen.'], ['do перед глаголом усиливает утверждение.', 'do vor dem Verb verstärkt die Aussage.']);

  topic = 'agreement-c1';
  gap('en-g2-agreement-c1-1', 'The news ___ worse than we expected. (be, past)', 'was', ['news — единственное число, несмотря на -s.', 'news ist trotz -s Singular.']);
  gap('en-g2-agreement-c1-2', 'Ten kilometres ___ a long way to walk in these shoes. (be, present)', 'is', ['Расстояние как одно целое → единственное число.', 'Eine Entfernung als Ganzes → Singular.']);
  gap('en-g2-agreement-c1-3', 'Every man and woman in the village ___ (know) her. (Present Simple)', 'knows', ['every + существительное → единственное число, даже с and.', 'every + Nomen → Singular, auch mit and.']);
  ord('en-g2-agreement-c1-4', ['None', 'of the', 'shops', 'were', 'open.'], ['Ни один из магазинов не был открыт.', 'Keines der Geschäfte war geöffnet.'], ['none of + множественное число: were или, более формально, was.', 'none of + Plural: were oder, förmlicher, was.']);

  topic = 'reduced-clauses';
  gap('en-g2-reduced-clauses-1', 'If ___ (ask, one word), say that you don’t know.', 'asked', ['if (you are) asked: подлежащее и be опущены.', 'if (you are) asked: Subjekt und be fallen weg.']);
  gap('en-g2-reduced-clauses-2', 'She always listens to the radio while ___ (cook, one word).', 'cooking', ['while (she is) cooking: одно и то же подлежащее.', 'while (she is) cooking: dasselbe Subjekt.']);
  gap('en-g2-reduced-clauses-3', 'Please return the form as soon as ___. (possible / possibly)', 'possible', ['as soon as (it is) possible: it is опущено.', 'as soon as (it is) possible: it is fällt weg.']);
  ord('en-g2-reduced-clauses-4', ['Though', 'tired,', 'she', 'went on', 'working.'], ['Хотя она устала, она продолжала работать.', 'Obwohl sie müde war, arbeitete sie weiter.'], ['though (she was) tired: сокращённое придаточное.', 'though (she was) tired: verkürzter Nebensatz.'], ['She went on working, though tired.', 'She, though tired, went on working.']);

  topic = 'compound-adjectives';
  gap('en-g2-compound-adjectives-1', 'a man with blue eyes = a ___ man', 'blue-eyed', ['Прилагательное + существительное + -ed: blue-eyed.', 'Adjektiv + Nomen + -ed: blue-eyed.'], ['blue eyed']);
  gap('en-g2-compound-adjectives-2', 'a film that lasts three hours = a ___ film', 'three-hour', ['Число + существительное в единственном числе, через дефис.', 'Zahl + Nomen im Singular, mit Bindestrich.'], ['three hour', 'three-hour-long', 'three hour long', '3-hour', '3 hour', '3-hour-long', '3 hour long']);
  gap('en-g2-compound-adjectives-3', 'a dog that looks strange = a strange-___ dog', 'looking', ['Прилагательное + -ing: strange-looking.', 'Adjektiv + -ing: strange-looking.']);
  ord('en-g2-compound-adjectives-4', ['He', 'wrote', 'a', 'two-thousand-word', 'essay.'], ['Он написал сочинение в две тысячи слов.', 'Er hat einen Aufsatz von zweitausend Wörtern geschrieben.'], ['В составном прилагательном word стоит в единственном числе.', 'Im zusammengesetzten Adjektiv steht word im Singular.']);

  topic = 'noun-genitive-compounds';
  gap('en-g2-noun-genitive-compounds-1', 'the toys of the children = the ___ toys', 'children’s', ['Множественное число без -s: children + ’s.', 'Plural ohne -s: children + ’s.']);
  gap('en-g2-noun-genitive-compounds-2', 'a holiday that lasts two weeks = two ___ holiday (use week)', 'weeks’', ['Время с апострофом: two weeks’ holiday.', 'Zeitangabe mit Apostroph: two weeks’ holiday.']);
  gap('en-g2-noun-genitive-compounds-3', 'a table made for the kitchen = a ___', 'kitchen table', ['Существительное + существительное: первое описывает тип предмета.', 'Nomen + Nomen: Das erste beschreibt die Art.']);
  ord('en-g2-noun-genitive-compounds-4', ['She’s', 'a', 'friend', 'of', 'my sister’s.'], ['Она подруга моей сестры.', 'Sie ist eine Freundin meiner Schwester.'], ['a friend of + ’s: «одна из подруг».', 'a friend of + ’s: „eine der Freundinnen“.']);

  topic = 'dummy-it';
  gap('en-g2-dummy-it-1', 'He finds it easy ___ (make) friends.', 'to make', ['find it + прилагательное + to-инфинитив.', 'find it + Adjektiv + to-Infinitiv.'], ['making']);
  gap('en-g2-dummy-it-2', 'I took it for ___ that you had a key.', 'granted', ['take it for granted that: «считать само собой разумеющимся».', 'take it for granted that: „als selbstverständlich ansehen“.']);
  gap('en-g2-dummy-it-3', '___ is no use complaining; nobody listens. (not “there”)', 'It', ['It is no use + -ing: «бесполезно».', 'It is no use + -ing: „es hat keinen Sinn“.']);
  ord('en-g2-dummy-it-4', ['She', 'made', 'it', 'clear', 'that', 'she disagreed.'], ['Она ясно дала понять, что не согласна.', 'Sie machte deutlich, dass sie nicht einverstanden war.'], ['it занимает место дополнения, само содержание стоит после that.', 'it hält den Platz des Objekts, der Inhalt folgt nach that.']);

  topic = 'noun-complements';
  gap('en-g2-noun-complements-1', 'Is there any chance ___ getting a refund?', 'of', ['chance of + -ing: «шанс на что-то».', 'chance of + -ing: „Aussicht auf etwas“.']);
  gap('en-g2-noun-complements-2', 'Her refusal ___ (answer) made everyone suspicious.', 'to answer', ['refusal + to-инфинитив, как у глагола refuse.', 'refusal + to-Infinitiv, wie beim Verb refuse.']);
  gap('en-g2-noun-complements-3', 'I had the feeling ___ someone was watching me.', 'that', ['feeling that + предложение.', 'feeling that + Satz.']);
  ord('en-g2-noun-complements-4', ['There’s', 'no need', 'to shout', 'at me.'], ['Не нужно на меня кричать.', 'Du brauchst mich nicht anzuschreien.'], ['no need + to-инфинитив.', 'no need + to-Infinitiv.']);

  topic = 'sentence-adverbs';
  gap('en-g2-sentence-adverbs-1', 'Not ___, he was tired after the marathon. (surprise)', 'surprisingly', ['not surprisingly: «неудивительно, что».', 'not surprisingly: „wie nicht anders zu erwarten“.']);
  gap('en-g2-sentence-adverbs-2', '___, I left my keys in the door. How silly of me! (fool, one word)', 'Foolishly', ['foolishly в начале: оценка всего действия.', 'foolishly am Satzanfang: Es bewertet die ganze Handlung.']);
  ord('en-g2-sentence-adverbs-3', ['Frankly,', 'I', 'don’t', 'care', 'what', 'he thinks.'], ['Честно говоря, мне всё равно, что он думает.', 'Ehrlich gesagt ist mir egal, was er denkt.'], ['frankly относится ко всему предложению.', 'frankly bezieht sich auf den ganzen Satz.'], ['I don’t care what he thinks, frankly.', 'I frankly don’t care what he thinks.', 'I don’t frankly care what he thinks.', 'I don’t care, frankly, what he thinks.']);
  ord('en-g2-sentence-adverbs-4', ['Presumably', 'they', 'have', 'already', 'eaten.'], ['Надо полагать, они уже поели.', 'Vermutlich haben sie schon gegessen.'], ['presumably: «надо полагать», комментарий говорящего.', 'presumably: „vermutlich“, ein Kommentar des Sprechers.'], ['They have presumably already eaten.', 'They have already eaten, presumably.', 'They presumably have already eaten.', 'Presumably they have eaten already.', 'They have presumably eaten already.', 'They presumably have eaten already.', 'They have eaten already, presumably.']);

  topic = 'will-would-nuances';
  gap('en-g2-will-would-nuances-1', 'He ___ keep interrupting me, it drives me mad! (annoying habit now; not “does”)', 'will', ['will с ударением: раздражающая привычка в настоящем.', 'betontes will: eine nervige Angewohnheit in der Gegenwart.']);
  gap('en-g2-will-would-nuances-2', 'I asked him politely, but he ___ not move his car. (refusal, past)', 'would', ['would not: отказ в прошлом.', 'would not: Weigerung in der Vergangenheit.']);
  gap('en-g2-will-would-nuances-3', '“There’s someone at the door.” “That ___ be Sue. She said she’d come at five.” (confident guess)', 'will', ['will для уверенной догадки о настоящем.', 'will für eine sichere Vermutung über die Gegenwart.'], ['’ll', 'must', 'has to', '’s got to', 'has got to']);
  ord('en-g2-will-would-nuances-4', ['My grandad', 'would', 'sit', 'there', 'for hours.'], ['Дедушка, бывало, часами сидел там.', 'Mein Opa saß immer stundenlang dort.'], ['would: повторявшееся действие в прошлом.', 'would: wiederholte Handlung in der Vergangenheit.'], ['For hours my grandad would sit there.', 'There my grandad would sit for hours.']);

  topic = 'negation-c1';
  gap('en-g2-negation-c1-1', 'She can ___ believe it. (= almost not; begins with “h”)', 'hardly', ['hardly уже отрицательное слово, ещё одно not лишнее.', 'hardly ist schon verneinend, ein zweites not entfällt.']);
  gap('en-g2-negation-c1-2', 'There are ___ or no jobs in the village. (begins with “f”)', 'few', ['few or no: «почти никаких».', 'few or no: „kaum oder gar keine“.']);
  gap('en-g2-negation-c1-3', 'I don’t like him, and I don’t trust him ___. (too / also / either)', 'either', ['После отрицания: either, а не too.', 'Nach einer Verneinung steht either, nicht too.']);
  ord('en-g2-negation-c1-4', ['I', 'don’t', 'think', 'it’s', 'going to', 'rain.'], ['Думаю, дождя не будет.', 'Ich glaube, es wird nicht regnen.'], ['Отрицание переносится к think: I don’t think …', 'Die Verneinung wandert zu think: I don’t think …']);

  topic = 'purpose-c1';
  gap('en-g2-purpose-c1-1', 'We spoke quietly so as ___ to disturb anyone.', 'not', ['Отрицательная цель: so as not to.', 'Verneinter Zweck: so as not to.']);
  gap('en-g2-purpose-c1-2', 'She wrote it down so that she ___ forget. (would / not)', 'wouldn’t', ['so that + would(n’t) о прошлом.', 'so that + would(n’t) in der Vergangenheit.'], ['would not']);
  gap('en-g2-purpose-c1-3', 'This knife is for ___ (cut) bread.', 'cutting', ['Назначение предмета: for + -ing.', 'Verwendungszweck eines Gegenstands: for + -ing.']);
  ord('en-g2-purpose-c1-4', ['They', 'stood back', 'in order for', 'us', 'to pass.'], ['Они отошли, чтобы мы могли пройти.', 'Sie traten zurück, damit wir vorbeikonnten.'], ['in order for + лицо + to-инфинитив: разные подлежащие.', 'in order for + Person + to-Infinitiv: verschiedene Subjekte.'], ['In order for us to pass, they stood back.']);

  topic = 'two-objects';
  gap('en-g2-two-objects-1', 'Can you lend this umbrella ___ my sister?', 'to', ['lend something to someone: после вещи человек стоит с to.', 'lend something to someone: Nach der Sache steht die Person mit to.']);
  gap('en-g2-two-objects-2', 'I’ll buy you a coffee. = I’ll buy a coffee ___ you.', 'for', ['buy something for someone: for, а не to.', 'buy something for someone: for, nicht to.']);
  gap('en-g2-two-objects-3', 'Can you describe the pain ___ the doctor? (not “for”)', 'to', ['describe something to someone: перед человеком нужен предлог to (не describe me the pain).', 'describe something to someone: vor der Person steht to (nicht: describe me the pain).']);
  ord('en-g2-two-objects-4', ['She', 'told', 'the children', 'a funny story.'], ['Она рассказала детям смешную историю.', 'Sie erzählte den Kindern eine lustige Geschichte.'], ['tell + человек + что: без to.', 'tell + Person + Sache: ohne to.']);

  topic = 'the-more-the';
  gap('en-g2-the-more-the-1', 'The ___ (old) he gets, the more he talks about the past.', 'older', ['the + сравнительная степень в обеих частях.', 'the + Komparativ in beiden Teilen.']);
  gap('en-g2-the-more-the-2', 'The more you practise, ___ fewer mistakes you make.', 'the', ['Вторая часть тоже начинается с the.', 'Auch der zweite Teil beginnt mit the.']);
  gap('en-g2-the-more-the-3', '“When shall I come?” “The sooner, ___ better.”', 'the', ['Краткая форма без глагола: the sooner, the better.', 'Kurzform ohne Verb: the sooner, the better.']);
  ord('en-g2-the-more-the-4', ['The less', 'you sleep,', 'the harder', 'it is', 'to concentrate.'], ['Чем меньше спишь, тем труднее сосредоточиться.', 'Je weniger man schläft, desto schwerer ist es, sich zu konzentrieren.'], ['Порядок слов прямой в обеих частях.', 'In beiden Teilen steht das Subjekt vor dem Verb.']);

  topic = 'like-as';
  gap('en-g2-like-as-1', 'She got a summer job ___ a lifeguard. (like / as)', 'as', ['Роль, работа: as + существительное (она и есть спасатель).', 'Rolle, Beruf: as + Nomen (sie ist wirklich Rettungsschwimmerin).']);
  gap('en-g2-like-as-2', '___ I said, the shop closes at six. (formal written English)', 'As', ['as + предложение: as I said.', 'as + Satz: as I said.']);
  gap('en-g2-like-as-3', 'He’s fifty, but he still behaves ___ a child.', 'like', ['Сравнение: like + существительное (он не ребёнок).', 'Vergleich: like + Nomen (er ist kein Kind).']);
  ord('en-g2-like-as-4', ['It', 'sounded', 'like', 'someone', 'crying.'], ['Это звучало так, будто кто-то плачет.', 'Es klang, als würde jemand weinen.'], ['sound like + существительное / местоимение + -ing.', 'sound like + Nomen / Pronomen + -ing.']);

  topic = 'too-enough';
  gap('en-g2-too-enough-1', 'There weren’t enough chairs ___ everyone.', 'for', ['enough + существительное + for: «достаточно для».', 'enough + Nomen + for: „genug für“.']);
  gap('en-g2-too-enough-2', 'He speaks ___ fast for me to understand.', 'too', ['too + наречие + for me to: «слишком … чтобы я».', 'too + Adverb + for me to: „zu … als dass ich“.']);
  gap('en-g2-too-enough-3', 'There are too ___ cars in the city centre. (much / many)', 'many', ['cars — исчисляемое: too many.', 'cars ist zählbar: too many.']);
  ord('en-g2-too-enough-4', ['Is', 'the water', 'warm', 'enough', 'to swim in?'], ['Вода достаточно тёплая, чтобы купаться?', 'Ist das Wasser warm genug zum Schwimmen?'], ['Прилагательное + enough + to-инфинитив.', 'Adjektiv + enough + to-Infinitiv.']);

  topic = 'object-infinitive';
  gap('en-g2-object-infinitive-1', 'The doctor advised her ___ (rest) for a week.', 'to rest', ['advise + человек + to-инфинитив.', 'advise + Person + to-Infinitiv.']);
  gap('en-g2-object-infinitive-2', 'They warned us ___ (not / touch) the wires.', 'not to touch', ['Отрицание: not перед to.', 'Verneinung: not steht vor to.']);
  gap('en-g2-object-infinitive-3', 'My boss made me ___ (work) on Sunday.', 'work', ['make — исключение: инфинитив без to.', 'make ist eine Ausnahme: Infinitiv ohne to.']);
  ord('en-g2-object-infinitive-4', ['What', 'do', 'you', 'want', 'me', 'to do?'], ['Что ты хочешь, чтобы я сделал?', 'Was soll ich tun?'], ['want + человек + to-инфинитив, без that.', 'want + Person + to-Infinitiv, ohne that.']);

  topic = 'each-every-all';
  gap('en-g2-each-every-all-1', 'The twins took one bag ___. (= one bag for every twin)', 'each', ['each в конце: «каждый по одному».', 'each am Ende: „jeder eine(n)“.'], ['apiece']);
  gap('en-g2-each-every-all-2', 'Nearly ___ student passed. Only two failed.', 'every', ['После nearly, almost — every, а не each.', 'Nach nearly oder almost steht every, nicht each.']);
  gap('en-g2-each-every-all-3', 'We walked along the beach ___ day long, from breakfast to sunset. (one word)', 'all', ['all day long: «весь день напролёт», без артикля.', 'all day long: „den ganzen Tag lang“, ohne Artikel.']);
  ord('en-g2-each-every-all-4', ['All of', 'my friends', 'speak', 'at least', 'two languages.'], ['Все мои друзья говорят как минимум на двух языках.', 'Alle meine Freunde sprechen mindestens zwei Sprachen.'], ['all (of) + множественное число → глагол во множественном числе.', 'all (of) + Plural → Verb im Plural.']);

  topic = 'reporting-verbs';
  gap('en-g2-reporting-verbs-1', 'She reminded me ___ (lock) the back door.', 'to lock', ['remind + человек + to-инфинитив.', 'remind + Person + to-Infinitiv.']);
  gap('en-g2-reporting-verbs-2', 'They blamed the driver ___ the accident.', 'for', ['blame someone for something: «винить кого-либо в чём-либо».', 'blame someone for something: „jemandem die Schuld an etwas geben“.']);
  gap('en-g2-reporting-verbs-3', 'He admitted ___ (break, one word) the window.', 'breaking', ['admit + -ing: «признаться, что сделал».', 'admit + -ing: „zugeben, etwas getan zu haben“.'], ['having broken', 'to breaking', 'to having broken']);
  ord('en-g2-reporting-verbs-4', ['He', 'promised', 'not', 'to be', 'late', 'again.'], ['Он обещал больше не опаздывать.', 'Er versprach, nicht wieder zu spät zu kommen.'], ['promise + (not) to-инфинитив.', 'promise + (not) to-Infinitiv.']);

  topic = 'get-passive';
  gap('en-g2-get-passive-1', 'Be careful with that glass, or it’ll ___ broken. (one word, not “be”)', 'get', ['get + третья форма: разговорный пассив.', 'get + Partizip: umgangssprachliches Passiv.']);
  gap('en-g2-get-passive-2', 'Our car got ___ (hit) by a lorry.', 'hit', ['hit — hit — hit: третья форма не меняется.', 'hit – hit – hit: Das Partizip bleibt gleich.']);
  gap('en-g2-get-passive-3', 'How much do you get ___ (pay) per hour?', 'paid', ['get paid: «получать зарплату».', 'get paid: „bezahlt werden“.']);
  ord('en-g2-get-passive-4', ['Did', 'your letter', 'ever', 'get', 'answered?'], ['На твоё письмо хоть когда-нибудь ответили?', 'Wurde dein Brief jemals beantwortet?'], ['Вопрос с get строится через did.', 'Fragen mit get bildet man mit did.']);

  topic = 'quite-rather';
  gap('en-g2-quite-rather-1', 'That was quite ___ surprise!', 'a', ['quite a + существительное: «настоящий, немалый».', 'quite a + Nomen: „eine ganz schöne …“.'], ['the', 'some']);
  gap('en-g2-quite-rather-2', '“Are you certain?” “Yes, I’m quite ___.” (begins with “s”)', 'sure', ['quite с абсолютными по смыслу словами = «совершенно».', 'quite bei absoluten Wörtern = „völlig“.']);
  gap('en-g2-quite-rather-3', 'It’s ___ more expensive than I thought. (rather / fairly / quite)', 'rather', ['Со сравнительной степенью из этих слов сочетается только rather.', 'Vor einem Komparativ steht von diesen Wörtern nur rather.']);
  ord('en-g2-quite-rather-4', ['The exam', 'was', 'pretty', 'difficult,', 'wasn’t it?'], ['Экзамен был довольно трудный, правда?', 'Die Prüfung war ziemlich schwer, oder?'], ['pretty: разговорное «довольно».', 'pretty: umgangssprachlich für „ziemlich“.']);

  topic = 'vague-language';
  gap('en-g2-vague-language-1', 'We need paper, pens and ___ on. (one word)', 'so', ['and so on: «и так далее».', 'and so on: „und so weiter“.']);
  gap('en-g2-vague-language-2', 'He’s about my age, forty-___. (= roughly forty; suffix)', 'ish', ['-ish добавляется к числу или прилагательному: «около, примерно».', '-ish hängt man an Zahlen oder Adjektive: „ungefähr“.'], ['-ish']);
  gap('en-g2-vague-language-3', 'I’ve got loads ___ work this week.', 'of', ['loads of: разговорное «куча».', 'loads of: umgangssprachlich „jede Menge“.']);
  ord('en-g2-vague-language-4', ['There were', 'a hundred people', 'or so', 'at the party.'], ['На вечеринке было человек сто.', 'Auf der Party waren so um die hundert Leute.'], ['or so стоит после числа или, как здесь, после всей группы: «примерно».', 'or so steht nach der Zahl oder, wie hier, nach der ganzen Gruppe: „ungefähr“.'], ['At the party there were a hundred people or so.']);
})();
