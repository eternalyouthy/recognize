/* German B1 core words: adjectives, adverbs and prepositions. Every new card has two examples and three collocations.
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
  function V(id, t, forms, level, ru, en, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, en, examples, colloc);
  }
  function W(id, pos, t, level, ru, en, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, en, examples, colloc); }
  /** New Words topic: placed after the last B1 topic (Society), in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.length;
    list.forEach(function (x, i) { if (x.id === 'society' || /^b1_core_/.test(x.id)) at = i + 1; });
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b1_core_describe', name: 'Describing & Linking', level: 'b1', desc: 'Adjectives and small words for everyday situations: ähnlich, knapp, schief, während, zufrieden.', scenario: { ru: 'я ищу квартиру и только что посмотрел одну. Расспроси меня, какая она, и помоги решить, стоит ли её брать.', en: 'I am looking for a flat and have just viewed one. Ask me what it is like and help me decide whether to take it.' } });
  GT.register({ tab: 'words', topic: 'b1_core_describe', items: [
    W('w11-abwesend', 'adj', 'abwesend', 'B1', 'отсутствующий', 'absent', [
      ex('Der Chef ist bis Montag [[abwesend]], und die Stimmung ist gut.', 'Начальника не будет до понедельника, и настроение хорошее.', 'The boss is away until Monday and the mood is good.'),
      ex('Wer oft [[abwesend]] ist, muss den Stoff allein nachholen.', 'Кто часто отсутствует, навёрстывает материал сам.', 'Anyone who is often absent has to catch up on their own.')
    ], [['geistig abwesend', 'мысленно далеко', 'miles away'], ['abwesend sein', 'отсутствовать', 'to be absent'], ['wegen Krankheit abwesend', 'отсутствующий по болезни', 'absent due to illness']]),
    W('w11-aehnlich', 'adj', 'ähnlich', 'B1', 'похожий', 'similar', [
      ex('Die Schwestern sehen sich so [[ähnlich]], dass sogar der Lehrer sie verwechselt.', 'Сёстры так похожи, что их путает даже учитель.', 'The sisters look so similar that even the teacher mixes them up.'),
      ex('Mir ist etwas [[Ähnliches]] passiert.', 'Со мной случилось что-то похожее.', 'Something similar happened to me.')
    ], [['sich ähnlich sehen', 'быть похожими внешне', 'to look alike'], ['in einer ähnlichen Situation', 'в похожей ситуации', 'in a similar situation'], ['das sieht dir ähnlich', 'это на тебя похоже', 'that’s just like you']]),
    W('w11-aktiv', 'adj', 'aktiv', 'B1', 'активный', 'active', [
      ex('Mit achtzig ist sie [[aktiver]] als ich mit dreißig.', 'В восемьдесят она активнее, чем я в тридцать.', 'At eighty she’s more active than I am at thirty.'),
      ex('Er ist seit Jahren im Verein [[aktiv]].', 'Он уже много лет активно участвует в клубе.', 'He’s been active in the club for years.')
    ], [['aktiv bleiben', 'оставаться активным', 'to stay active'], ['aktives Mitglied', 'активный член', 'an active member'], ['politisch aktiv', 'политически активный', 'politically active']]),
    W('w11-anwesend', 'adj', 'anwesend', 'B1', 'присутствующий', 'present', [
      ex('Bei der Sitzung waren nur drei Personen [[anwesend]].', 'На заседании присутствовали только три человека.', 'Only three people were present at the meeting.'),
      ex('Alle [[anwesenden]] Gäste bekamen ein Stück Kuchen.', 'Все присутствовавшие гости получили по куску пирога.', 'All the guests present got a piece of cake.')
    ], [['anwesend sein', 'присутствовать', 'to be present'], ['die anwesenden Personen', 'присутствующие', 'those present'], ['ständig anwesend', 'постоянно присутствующий', 'constantly present']]),
    W('w11-aufwaerts', 'adv', 'aufwärts', 'B1', 'вверх', 'up, upwards', [
      ex('Von hier geht es drei Kilometer nur [[aufwärts]].', 'Отсюда три километра только вверх.', 'From here it’s uphill all the way for three kilometres.'),
      ex('Mit dem Umsatz geht es wieder [[aufwärts]].', 'Оборот снова растёт.', 'Sales are picking up again.')
    ], [['es geht aufwärts', 'дела идут в гору', 'things are looking up'], ['den Fluss aufwärts', 'вверх по реке', 'up the river'], ['von zehn Euro aufwärts', 'от десяти евро и выше', 'from ten euros upwards']]),
    W('w11-abwaerts', 'adv', 'abwärts', 'B1', 'вниз', 'down, downwards', [
      ex('Der Weg führt steil [[abwärts]] zum See.', 'Дорога круто спускается к озеру.', 'The path leads steeply down to the lake.'),
      ex('Seit dem Trainerwechsel geht es mit der Mannschaft [[abwärts]].', 'После смены тренера дела у команды идут всё хуже.', 'Since the change of coach the team has been going downhill.')
    ], [['es geht abwärts', 'дела идут всё хуже', 'things are going downhill'], ['den Berg abwärts', 'вниз с горы', 'down the mountain'], ['vom Knie abwärts', 'от колена и ниже', 'from the knee down']]),
    W('w11-ausgezeichnet', 'adj', 'ausgezeichnet', 'B1', 'отличный, превосходный', 'excellent', [
      ex('Das Essen war [[ausgezeichnet]], die Musik weniger.', 'Еда была отличной, музыка не очень.', 'The food was excellent, the music less so.'),
      ex('Sie spricht [[ausgezeichnet]] Polnisch.', 'Она превосходно говорит по-польски.', 'She speaks excellent Polish.')
    ], [['ausgezeichnet schmecken', 'быть очень вкусным', 'to taste excellent'], ['eine ausgezeichnete Idee', 'отличная идея', 'an excellent idea'], ['ausgezeichnete Noten', 'отличные оценки', 'excellent marks']]),
    W('w11-ausser', 'preposition', 'außer', 'B1', 'кроме (+ Dat.)', 'except (for), apart from', [
      ex('[[Außer]] mir hat niemand den Witz verstanden.', 'Кроме меня, шутку никто не понял.', 'Nobody got the joke except me.'),
      ex('Der Laden ist täglich [[außer]] montags geöffnet.', 'Магазин открыт ежедневно, кроме понедельника.', 'The shop is open daily except Mondays.')
    ], [['alle außer mir', 'все, кроме меня', 'everyone except me'], ['außer Betrieb', 'не работает', 'out of order'], ['außer Haus', 'вне дома', 'out, not in']]),
    W('w11-boese', 'adj', 'böse', 'B1', 'злой; сердитый', 'evil; angry', [
      ex('Bist du mir noch [[böse]] wegen gestern?', 'Ты всё ещё сердишься на меня за вчерашнее?', 'Are you still angry with me about yesterday?'),
      ex('Im Märchen verliert der [[böse]] Wolf am Ende immer.', 'В сказке злой волк в конце всегда проигрывает.', 'In fairy tales the big bad wolf always loses in the end.')
    ], [['jemandem böse sein', 'сердиться на кого-либо', 'to be angry with somebody'], ['böse werden', 'рассердиться', 'to get angry'], ['nicht böse gemeint', 'сказано не со зла', 'no offence meant']]),
    W('w11-breit', 'adj', 'breit', 'B1', 'широкий', 'wide, broad', [
      ex('Das Sofa ist zwei Meter [[breit]], die Tür leider nur achtzig Zentimeter.', 'Диван шириной два метра, а дверь, увы, всего восемьдесят сантиметров.', 'The sofa is two metres wide; the door, unfortunately, only eighty centimetres.'),
      ex('Er kam mit einem [[breiten]] Grinsen ins Zimmer.', 'Он вошёл в комнату с широкой ухмылкой.', 'He came into the room with a broad grin.')
    ], [['eine breite Straße', 'широкая улица', 'a wide street'], ['zwei Meter breit', 'шириной два метра', 'two metres wide'], ['breite Schultern', 'широкие плечи', 'broad shoulders']]),
    W('w11-dagegen', 'adv', 'dagegen', 'B1', 'против (этого); напротив, зато', 'against it; on the other hand', [
      ex('Ich bin [[dagegen]], dass wir schon um fünf losfahren.', 'Я против того, чтобы выезжать уже в пять.', 'I’m against leaving as early as five.'),
      ex('Hast du etwas [[dagegen]], wenn ich das Fenster öffne?', 'Ты не против, если я открою окно?', 'Do you mind if I open the window?')
    ], [['dagegen sein', 'быть против', 'to be against it'], ['nichts dagegen haben', 'не возражать', 'to have no objection'], ['etwas dagegen tun', 'что-то с этим сделать', 'to do something about it']]),
    W('w11-dauernd', 'adj', 'dauernd', 'B1', 'постоянный; постоянно', 'constant; constantly', [
      ex('Er unterbricht mich [[dauernd]].', 'Он постоянно меня перебивает.', 'He constantly interrupts me.'),
      ex('Das [[dauernde]] Piepen macht mich verrückt.', 'Это постоянное пиканье сводит меня с ума.', 'That constant beeping is driving me mad.')
    ], [['dauernd fragen', 'постоянно спрашивать', 'to keep asking'], ['dauernd zu spät kommen', 'вечно опаздывать', 'to be late all the time'], ['der dauernde Lärm', 'постоянный шум', 'the constant noise']]),
    W('w11-doppelt', 'adj', 'doppelt', 'B1', 'двойной; вдвое', 'double; twice', [
      ex('Bitte einen [[doppelten]] Espresso, es war eine kurze Nacht.', 'Двойной эспрессо, пожалуйста, ночь была короткой.', 'A double espresso, please, it was a short night.'),
      ex('Die neue Wohnung ist [[doppelt]] so teuer wie die alte.', 'Новая квартира вдвое дороже старой.', 'The new flat is twice as expensive as the old one.')
    ], [['doppelt so groß', 'вдвое больше', 'twice as big'], ['die doppelte Menge', 'двойное количество', 'double the amount'], ['doppelt bezahlen', 'заплатить дважды', 'to pay twice']]),
    W('w11-dumm', 'adj', 'dumm', 'B1', 'глупый', 'stupid', [
      ex('Es gibt keine [[dummen]] Fragen, nur ungeduldige Lehrer.', 'Глупых вопросов не бывает, бывают нетерпеливые учителя.', 'There are no stupid questions, only impatient teachers.'),
      ex('So etwas [[Dummes]], jetzt habe ich den Schlüssel im Auto gelassen!', 'Вот глупость, я оставил ключ в машине!', 'How stupid, now I’ve left the key in the car!')
    ], [['ein dummer Fehler', 'глупая ошибка', 'a stupid mistake'], ['sich dumm stellen', 'прикидываться дурачком', 'to play dumb'], ['dumm gelaufen', 'не повезло', 'that’s bad luck']]),
    W('w11-duenn', 'adj', 'dünn', 'B1', 'тонкий; худой', 'thin', [
      ex('Die Wände sind so [[dünn]], dass ich den Wecker des Nachbarn höre.', 'Стены такие тонкие, что я слышу соседский будильник.', 'The walls are so thin that I can hear my neighbour’s alarm clock.'),
      ex('Nach der Krankheit war sie sehr [[dünn]].', 'После болезни она была очень худой.', 'She was very thin after her illness.')
    ], [['eine dünne Scheibe', 'тонкий ломтик', 'a thin slice'], ['dünnes Papier', 'тонкая бумага', 'thin paper'], ['zu dünn angezogen', 'слишком легко одетый', 'not dressed warmly enough']]),
    W('w11-einverstanden', 'adj', 'einverstanden', 'B1', 'согласен', 'in agreement', [
      ex('Bist du damit [[einverstanden]], dass wir zu Fuß gehen?', 'Ты согласна пойти пешком?', 'Are you all right with us walking?'),
      ex('Mit dem Vertrag bin ich nicht [[einverstanden]].', 'С договором я не согласен.', 'I don’t agree with the contract.')
    ], [['mit etwas einverstanden sein', 'быть согласным с чем-либо', 'to agree with something'], ['einverstanden!', 'договорились!', 'agreed!'], ['sich einverstanden erklären', 'дать согласие', 'to give one’s consent']]),
    W('w11-endlich', 'adv', 'endlich', 'B1', 'наконец(-то)', 'finally, at last', [
      ex('[[Endlich]] Freitag!', 'Наконец-то пятница!', 'Friday at last!'),
      ex('Nach zwei Stunden kam [[endlich]] jemand ans Telefon.', 'Через два часа кто-то наконец подошёл к телефону.', 'After two hours someone finally answered the phone.')
    ], [['na endlich!', 'ну наконец-то!', 'at last!'], ['endlich fertig sein', 'наконец закончить', 'to be finished at last'], ['endlich Ruhe haben', 'наконец обрести покой', 'to have some peace at last']]),
    W('w11-ewig', 'adj', 'ewig', 'B1', 'вечный; целую вечность', 'eternal; for ages', [
      ex('Wir haben uns ja [[ewig]] nicht gesehen!', 'Мы не виделись целую вечность!', 'We haven’t seen each other for ages!'),
      ex('Nichts hält [[ewig]], schon gar nicht dieser Regenschirm.', 'Ничто не вечно, а уж этот зонт тем более.', 'Nothing lasts for ever, least of all this umbrella.')
    ], [['ewig dauern', 'длиться целую вечность', 'to take for ever'], ['ewige Liebe', 'вечная любовь', 'eternal love'], ['auf ewig', 'навечно', 'for ever']]),
    W('w11-fair', 'adj', 'fair', 'B1', 'честный, справедливый', 'fair', [
      ex('Das ist nicht [[fair]], er hatte zwei Versuche.', 'Это нечестно, у него было две попытки.', 'That’s not fair, he had two tries.'),
      ex('Wir haben einen [[fairen]] Preis gefunden.', 'Мы сошлись на справедливой цене.', 'We found a fair price.')
    ], [['fair spielen', 'играть честно', 'to play fair'], ['ein fairer Preis', 'справедливая цена', 'a fair price'], ['jemanden fair behandeln', 'поступать с кем-либо по справедливости', 'to treat somebody fairly']]),
    W('w11-faul', 'adj', 'faul', 'B1', 'ленивый; гнилой', 'lazy; rotten', [
      ex('Heute bin ich [[faul]] und stehe nur zum Essen auf.', 'Сегодня я ленюсь и встаю только поесть.', 'I’m being lazy today and only getting up to eat.'),
      ex('Wirf den Apfel weg, er ist [[faul]].', 'Выбрось яблоко, оно гнилое.', 'Throw that apple away, it’s rotten.')
    ], [['ein fauler Schüler', 'ленивый ученик', 'a lazy pupil'], ['faule Eier', 'тухлые яйца', 'rotten eggs'], ['eine faule Ausrede', 'жалкая отговорка', 'a lame excuse']]),
    W('w11-feucht', 'adj', 'feucht', 'B1', 'влажный, сырой', 'damp, moist', [
      ex('Die Handtücher sind noch [[feucht]].', 'Полотенца ещё влажные.', 'The towels are still damp.'),
      ex('Wischen Sie den Tisch mit einem [[feuchten]] Tuch ab.', 'Протрите стол влажной тряпкой.', 'Wipe the table with a damp cloth.')
    ], [['feuchte Wände', 'сырые стены', 'damp walls'], ['ein feuchtes Tuch', 'влажная тряпка', 'a damp cloth'], ['feuchte Luft', 'влажный воздух', 'humid air']]),
    W('w11-flach', 'adj', 'flach', 'B1', 'плоский; мелкий', 'flat; shallow', [
      ex('Norddeutschland ist so [[flach]], dass man sieht, wer morgen zu Besuch kommt.', 'Северная Германия такая плоская, что видно, кто завтра придёт в гости.', 'Northern Germany is so flat that you can see who’s coming to visit tomorrow.'),
      ex('Hier ist das Wasser [[flach]], hier können die Kinder baden.', 'Здесь мелко, дети могут купаться.', 'The water is shallow here, so the children can go in.')
    ], [['flache Schuhe', 'обувь без каблука', 'flat shoes'], ['ein flacher Teller', 'мелкая тарелка', 'a dinner plate'], ['das flache Land', 'равнина', 'the flat countryside']]),
    W('w11-furchtbar', 'adj', 'furchtbar', 'B1', 'ужасный; ужасно', 'terrible; terribly', [
      ex('Das tut mir [[furchtbar]] leid.', 'Мне ужасно жаль.', 'I’m terribly sorry.'),
      ex('Wir hatten [[furchtbares]] Wetter und trotzdem Spaß.', 'Погода была ужасная, но нам всё равно было весело.', 'We had terrible weather and still had fun.')
    ], [['furchtbar müde', 'ужасно уставший', 'terribly tired'], ['ein furchtbarer Unfall', 'ужасная авария', 'a terrible accident'], ['furchtbar aufgeregt', 'страшно взволнованный', 'terribly excited']]),
    W('w11-gegenueber', 'preposition', 'gegenüber', 'B1', 'напротив; по отношению к (+ Dat.)', 'opposite; towards', [
      ex('Die Apotheke liegt direkt [[gegenüber]] dem Bahnhof.', 'Аптека прямо напротив вокзала.', 'The chemist’s is directly opposite the station.'),
      ex('Mir [[gegenüber]] war er immer höflich.', 'По отношению ко мне он всегда был вежлив.', 'He was always polite towards me.')
    ], [['gegenüber dem Rathaus', 'напротив ратуши', 'opposite the town hall'], ['schräg gegenüber', 'наискосок', 'diagonally opposite'], ['Fremden gegenüber', 'по отношению к незнакомым', 'towards strangers']]),
    W('w11-geheim', 'adj', 'geheim', 'B1', 'тайный, секретный', 'secret', [
      ex('Das Rezept ist [[geheim]], und das ist auch besser so.', 'Рецепт секретный, и это к лучшему.', 'The recipe is secret, and it’s better that way.'),
      ex('Sie trafen sich an einem [[geheimen]] Ort.', 'Они встречались в тайном месте.', 'They met in a secret place.')
    ], [['geheim halten', 'держать в секрете', 'to keep secret'], ['eine geheime Wahl', 'тайное голосование', 'a secret ballot'], ['ein geheimer Plan', 'тайный план', 'a secret plan']]),
    W('w11-genauso', 'adv', 'genauso', 'B1', 'точно так же, такой же', 'just as, just the same', [
      ex('Mein Bruder ist [[genauso]] stur wie ich.', 'Мой брат такой же упрямый, как я.', 'My brother is just as stubborn as I am.'),
      ex('Mach es [[genauso]] wie beim letzten Mal.', 'Сделай точно так же, как в прошлый раз.', 'Do it exactly as you did last time.')
    ], [['genauso gut', 'так же хорошо', 'just as well'], ['genauso viel', 'столько же', 'just as much'], ['mir geht es genauso', 'со мной то же самое', 'it’s the same with me']]),
    W('w11-glatt', 'adj', 'glatt', 'B1', 'гладкий; скользкий; прямой (о волосах)', 'smooth; slippery; straight (hair)', [
      ex('Vorsicht, der Gehweg ist [[glatt]]!', 'Осторожно, на тротуаре скользко!', 'Careful, the pavement is slippery!'),
      ex('Sie hat [[glatte]] schwarze Haare.', 'У неё прямые чёрные волосы.', 'She has straight black hair.')
    ], [['glatte Haut', 'гладкая кожа', 'smooth skin'], ['glatte Straßen', 'скользкие дороги', 'icy roads'], ['alles lief glatt', 'всё прошло гладко', 'everything went smoothly']]),
    W('w11-haesslich', 'adj', 'hässlich', 'B1', 'некрасивый, уродливый', 'ugly', [
      ex('Der Pullover ist [[hässlich]], aber von Oma, also trage ich ihn.', 'Свитер страшненький, но от бабушки, поэтому я его ношу.', 'The jumper is ugly, but it’s from Grandma, so I wear it.'),
      ex('Hinter dem [[hässlichen]] Tor liegt ein wunderschöner Garten.', 'За уродливыми воротами чудесный сад.', 'Behind the ugly gate there’s a beautiful garden.')
    ], [['ein hässliches Gebäude', 'уродливое здание', 'an ugly building'], ['hässliche Worte', 'гадкие слова', 'nasty words'], ['hässlich aussehen', 'выглядеть некрасиво', 'to look ugly']]),
    W('w11-heutig', 'adj', 'heutig', 'B1', 'сегодняшний; нынешний', 'today’s; present-day', [
      ex('Die [[heutige]] Sitzung fällt aus.', 'Сегодняшнее заседание отменяется.', 'Today’s meeting is cancelled.'),
      ex('Die [[heutigen]] Jugendlichen telefonieren kaum noch.', 'Нынешние подростки почти не говорят по телефону.', 'Today’s teenagers hardly ever make phone calls.')
    ], [['die heutige Zeitung', 'сегодняшняя газета', 'today’s paper'], ['in der heutigen Zeit', 'в наше время', 'nowadays'], ['bis zum heutigen Tag', 'по сей день', 'to this day']]),
    W('w11-hoffentlich', 'adv', 'hoffentlich', 'B1', 'надеюсь', 'hopefully', [
      ex('[[Hoffentlich]] hat er die Torte nicht wieder selbst gebacken.', 'Надеюсь, он не стал снова печь торт сам.', 'Hopefully he hasn’t baked the cake himself again.'),
      ex('[[Hoffentlich]] kommt der Bus bald.', 'Надеюсь, автобус скоро придёт.', 'I hope the bus comes soon.')
    ], [['hoffentlich nicht', 'надеюсь, нет', 'I hope not'], ['hoffentlich bald', 'надеюсь, скоро', 'soon, I hope'], ['hoffentlich geht alles gut', 'надеюсь, всё пройдёт хорошо', 'let’s hope it all goes well']]),
    W('w11-ideal', 'adj', 'ideal', 'B1', 'идеальный', 'ideal, perfect', [
      ex('Das Wetter ist [[ideal]], um nichts zu tun.', 'Погода идеальна, чтобы ничего не делать.', 'It’s the ideal weather for doing nothing.'),
      ex('Für eine Familie ist die Wohnung nicht [[ideal]].', 'Для семьи квартира не идеальна.', 'The flat isn’t ideal for a family.')
    ], [['ideal für Anfänger', 'идеально для начинающих', 'ideal for beginners'], ['die ideale Lösung', 'идеальное решение', 'the ideal solution'], ['ideale Bedingungen', 'идеальные условия', 'ideal conditions']]),
    W('w11-jaehrlich', 'adj', 'jährlich', 'B1', 'ежегодный; ежегодно', 'annual; every year', [
      ex('Das Fest findet [[jährlich]] im August statt.', 'Праздник проходит ежегодно в августе.', 'The festival takes place every August.'),
      ex('Der [[jährliche]] Beitrag beträgt achtzig Euro.', 'Годовой взнос составляет восемьдесят евро.', 'The annual fee is eighty euros.')
    ], [['einmal jährlich', 'раз в год', 'once a year'], ['jährlich steigen', 'расти каждый год', 'to rise every year'], ['das jährliche Treffen', 'ежегодная встреча', 'the annual meeting']]),
    W('w11-jemals', 'adv', 'jemals', 'B1', 'когда-либо', 'ever', [
      ex('Hast du [[jemals]] einen Handwerker pünktlich kommen sehen?', 'Ты когда-нибудь видел, чтобы мастер пришёл вовремя?', 'Have you ever seen a tradesman arrive on time?'),
      ex('Das ist der beste Käse, den ich [[jemals]] gegessen habe.', 'Это лучший сыр, который я когда-либо ел.', 'It’s the best cheese I’ve ever eaten.')
    ], [['besser als jemals zuvor', 'лучше, чем когда-либо прежде', 'better than ever before'], ['ohne jemals zu fragen', 'ни разу не спросив', 'without ever asking'], ['wer hätte das jemals gedacht', 'кто бы мог подумать', 'who would ever have thought it']]),
    W('w11-knapp', 'adj', 'knapp', 'B1', 'едва достаточный; чуть меньше', 'scarce, tight; just under', [
      ex('Das Geld ist diesen Monat [[knapp]].', 'В этом месяце с деньгами туго.', 'Money is tight this month.'),
      ex('Die Fahrt dauert eine [[knappe]] Stunde.', 'Поездка занимает чуть меньше часа.', 'The journey takes just under an hour.')
    ], [['knapp bei Kasse sein', 'быть на мели', 'to be short of money'], ['knapp verlieren', 'проиграть с минимальным разрывом', 'to lose narrowly'], ['das war knapp', 'это было на волоске', 'that was close']]),
    W('w11-komisch', 'adj', 'komisch', 'B1', 'странный; смешной', 'strange; funny', [
      ex('Hier riecht es [[komisch]], hast du gekocht?', 'Здесь странно пахнет, ты готовил?', 'It smells funny in here; have you been cooking?'),
      ex('Ich finde es [[komisch]], dass sie nicht angerufen hat.', 'Мне кажется странным, что она не позвонила.', 'I find it strange that she hasn’t rung.')
    ], [['ein komisches Gefühl', 'странное чувство', 'a funny feeling'], ['komisch aussehen', 'странно выглядеть', 'to look strange'], ['etwas komisch finden', 'считать что-либо странным', 'to find something odd']]),
    W('w11-komplett', 'adj', 'komplett', 'B1', 'полный; полностью', 'complete; completely', [
      ex('Ich habe den Termin [[komplett]] vergessen.', 'Я совсем забыл о встрече.', 'I completely forgot the appointment.'),
      ex('Jetzt sind wir [[komplett]], wir können anfangen.', 'Теперь мы в полном составе, можно начинать.', 'Now we’re all here, we can start.')
    ], [['komplett neu', 'совершенно новый', 'completely new'], ['die komplette Familie', 'вся семья', 'the whole family'], ['komplett ausverkauft', 'полностью распродано', 'completely sold out']]),
    W('w11-kuenstlich', 'adj', 'künstlich', 'B1', 'искусственный', 'artificial', [
      ex('Die Blumen sind [[künstlich]], ich gieße sie trotzdem.', 'Цветы искусственные, но я их всё равно поливаю.', 'The flowers are artificial, but I water them anyway.'),
      ex('Der See wurde [[künstlich]] angelegt.', 'Озеро создали искусственно.', 'The lake was created artificially.')
    ], [['künstliches Licht', 'искусственный свет', 'artificial light'], ['künstliche Farbstoffe', 'искусственные красители', 'artificial colouring'], ['künstlich lachen', 'неестественно смеяться', 'to give a forced laugh']]),
    W('w11-leise', 'adj', 'leise', 'B1', 'тихий; тихо', 'quiet; quietly', [
      ex('Kannst du das Radio [[leiser]] machen?', 'Можешь сделать радио потише?', 'Can you turn the radio down?'),
      ex('Er sprach so [[leise]], dass alle ganz still wurden.', 'Он говорил так тихо, что все замолчали.', 'He spoke so quietly that everybody fell silent.')
    ], [['leise sprechen', 'говорить тихо', 'to speak quietly'], ['eine leise Stimme', 'тихий голос', 'a quiet voice'], ['keine leise Ahnung haben', 'не иметь ни малейшего понятия', 'to not have the faintest idea']]),
    W('w11-mild', 'adj', 'mild', 'B1', 'мягкий; неострый', 'mild', [
      ex('Der Winter war so [[mild]], dass die Skier im Keller blieben.', 'Зима была такой мягкой, что лыжи остались в подвале.', 'The winter was so mild that the skis stayed in the cellar.'),
      ex('Möchten Sie den Käse [[mild]] oder kräftig?', 'Вам сыр мягкого вкуса или острый?', 'Would you like a mild or a strong cheese?')
    ], [['mildes Wetter', 'мягкая погода', 'mild weather'], ['eine milde Strafe', 'мягкое наказание', 'a lenient punishment'], ['mild gewürzt', 'неостро приправленный', 'mildly seasoned']]),
    W('w11-miteinander', 'adv', 'miteinander', 'B1', 'друг с другом, вместе', 'with each other, together', [
      ex('Die beiden reden seit Weihnachten nicht mehr [[miteinander]].', 'Эти двое не разговаривают друг с другом с Рождества.', 'The two of them haven’t spoken to each other since Christmas.'),
      ex('Hier leben Katze und Maus friedlich [[miteinander]].', 'Здесь кошка и мышь мирно живут вместе.', 'Cat and mouse live peacefully together here.')
    ], [['gut miteinander auskommen', 'хорошо ладить', 'to get on well'], ['miteinander reden', 'разговаривать друг с другом', 'to talk to each other'], ['miteinander verwandt sein', 'быть родственниками', 'to be related']]),
    W('w11-mitten', 'adv', 'mitten', 'B1', 'посреди, в самой середине', 'in the middle (of)', [
      ex('Das Telefon klingelte [[mitten]] in der Nacht.', 'Телефон зазвонил посреди ночи.', 'The phone rang in the middle of the night.'),
      ex('Der Hund lag [[mitten]] auf der Straße und schlief.', 'Собака лежала прямо посреди улицы и спала.', 'The dog was lying asleep in the middle of the road.')
    ], [['mitten in der Stadt', 'в самом центре города', 'right in the centre of town'], ['mitten im Satz', 'на полуслове', 'in mid-sentence'], ['mitten im Winter', 'посреди зимы', 'in the middle of winter']]),
    W('w11-nachher', 'adv', 'nachher', 'B1', 'потом, позже', 'afterwards, later', [
      ex('Das machen wir [[nachher]], jetzt gibt es Kaffee.', 'Это сделаем потом, а сейчас кофе.', 'We’ll do that later; now it’s coffee time.'),
      ex('Vorher war er nervös, [[nachher]] nur noch müde.', 'До этого он нервничал, а после был просто уставшим.', 'He was nervous beforehand and just tired afterwards.')
    ], [['bis nachher!', 'до скорого!', 'see you later!'], ['erst nachher', 'только потом', 'only afterwards'], ['vorher und nachher', 'до и после', 'before and after']]),
    W('w11-nass', 'adj', 'nass', 'B1', 'мокрый', 'wet', [
      ex('Meine Schuhe sind [[nass]] bis zu den Socken.', 'У меня ботинки промокли до самых носков.', 'My shoes are wet right through to the socks.'),
      ex('Bei [[nasser]] Straße bremst man früher.', 'На мокрой дороге тормозят раньше.', 'You brake earlier on a wet road.')
    ], [['nass werden', 'промокнуть', 'to get wet'], ['nasse Haare', 'мокрые волосы', 'wet hair'], ['durch und durch nass', 'насквозь мокрый', 'soaked through']]),
    W('w11-negativ', 'adj', 'negativ', 'B1', 'отрицательный, негативный', 'negative', [
      ex('Der Test war zum Glück [[negativ]].', 'Тест, к счастью, отрицательный.', 'Fortunately the test was negative.'),
      ex('Sie sieht immer nur das [[Negative]].', 'Она всегда видит только плохое.', 'She only ever sees the negative side.')
    ], [['negative Folgen', 'негативные последствия', 'negative consequences'], ['negativ denken', 'мыслить негативно', 'to think negatively'], ['ein negatives Ergebnis', 'отрицательный результат', 'a negative result']]),
    W('w11-niedrig', 'adj', 'niedrig', 'B1', 'низкий', 'low', [
      ex('Die Decke ist so [[niedrig]], dass er nur gebückt stehen kann.', 'Потолок такой низкий, что он может стоять, только пригнувшись.', 'The ceiling is so low that he can only stand bent over.'),
      ex('Bei [[niedrigen]] Temperaturen springt das Auto nicht an.', 'При низких температурах машина не заводится.', 'The car won’t start at low temperatures.')
    ], [['niedrige Preise', 'низкие цены', 'low prices'], ['ein niedriges Einkommen', 'низкий доход', 'a low income'], ['niedriger Blutdruck', 'низкое давление', 'low blood pressure']]),
    W('w11-noetig', 'adj', 'nötig', 'B1', 'нужный, необходимый', 'necessary', [
      ex('Danke, das ist wirklich nicht [[nötig]].', 'Спасибо, это правда не нужно.', 'Thank you, that’s really not necessary.'),
      ex('Sie hat eine Pause dringend [[nötig]].', 'Ей срочно нужен отдых.', 'She badly needs a break.')
    ], [['falls nötig', 'при необходимости', 'if necessary'], ['etwas nötig haben', 'нуждаться в чём-либо', 'to need something'], ['die nötige Zeit', 'необходимое время', 'the necessary time']]),
    W('w11-offiziell', 'adj', 'offiziell', 'B1', 'официальный', 'official', [
      ex('[[Offiziell]] ist er krank, inoffiziell sitzt er am See.', 'Официально он болен, а неофициально сидит у озера.', 'Officially he’s ill; unofficially he’s sitting by the lake.'),
      ex('Auf die [[offizielle]] Antwort warten wir noch.', 'Официального ответа мы ещё ждём.', 'We’re still waiting for the official reply.')
    ], [['die offizielle Webseite', 'официальный сайт', 'the official website'], ['offiziell bestätigen', 'официально подтвердить', 'to confirm officially'], ['ein offizieller Brief', 'официальное письмо', 'an official letter']]),
    W('w11-positiv', 'adj', 'positiv', 'B1', 'положительный, позитивный', 'positive', [
      ex('Auf meine Bewerbung kam eine [[positive]] Antwort.', 'На моё заявление пришёл положительный ответ.', 'I got a positive reply to my application.'),
      ex('Sehen wir es [[positiv]]: Wenigstens haben wir jetzt Zeit.', 'Посмотрим на это с хорошей стороны: теперь у нас хотя бы есть время.', 'Let’s look on the bright side: at least we’ve got time now.')
    ], [['positiv denken', 'мыслить позитивно', 'to think positively'], ['ein positives Beispiel', 'положительный пример', 'a positive example'], ['positiv überrascht', 'приятно удивлённый', 'pleasantly surprised']]),
    W('w11-privat', 'adj', 'privat', 'B1', 'частный, личный', 'private, personal', [
      ex('Über [[private]] Dinge spricht er im Büro nie.', 'О личном он в офисе никогда не говорит.', 'He never talks about private matters in the office.'),
      ex('Ich habe das Rad [[privat]] verkauft.', 'Я продал велосипед частным образом.', 'I sold the bike privately.')
    ], [['privat versichert', 'с частной страховкой', 'privately insured'], ['eine private Frage', 'личный вопрос', 'a personal question'], ['das private Leben', 'личная жизнь', 'one’s private life']]),
    W('w11-puenktlich', 'adj', 'pünktlich', 'B1', 'пунктуальный; вовремя', 'punctual; on time', [
      ex('Ausgerechnet heute war der Zug [[pünktlich]], und ich war es nicht.', 'Именно сегодня поезд пришёл вовремя, а я нет.', 'Today of all days the train was on time, and I wasn’t.'),
      ex('Bitte geben Sie die Hausarbeit [[pünktlich]] ab.', 'Пожалуйста, сдайте курсовую вовремя.', 'Please hand in your term paper on time.')
    ], [['pünktlich kommen', 'приходить вовремя', 'to arrive on time'], ['pünktlich um acht', 'ровно в восемь', 'at eight sharp'], ['pünktlich zahlen', 'платить вовремя', 'to pay on time']]),
    W('w11-regelmaessig', 'adj', 'regelmäßig', 'B1', 'регулярный; регулярно', 'regular; regularly', [
      ex('Er geht [[regelmäßig]] zum Sport, nämlich jeden Januar.', 'Он занимается спортом регулярно: каждый январь.', 'He goes to the gym regularly: every January.'),
      ex('Zu einem guten Schlaf gehören [[regelmäßige]] Zeiten.', 'Для хорошего сна нужен постоянный режим.', 'Regular times are part of good sleep.')
    ], [['regelmäßig üben', 'регулярно упражняться', 'to practise regularly'], ['in regelmäßigen Abständen', 'через равные промежутки', 'at regular intervals'], ['ein regelmäßiges Einkommen', 'постоянный доход', 'a regular income']]),
    W('w11-riesig', 'adj', 'riesig', 'B1', 'огромный', 'huge, enormous', [
      ex('Die Portionen sind [[riesig]], nehmt lieber eine für zwei.', 'Порции огромные, лучше берите одну на двоих.', 'The portions are huge; you’d better share one between two.'),
      ex('Ich habe mich [[riesig]] über deine Karte gefreut.', 'Я ужасно обрадовался твоей открытке.', 'I was hugely pleased with your card.')
    ], [['ein riesiger Hund', 'огромная собака', 'a huge dog'], ['riesigen Hunger haben', 'ужасно проголодаться', 'to be starving'], ['ein riesiges Problem', 'огромная проблема', 'a huge problem']]),
    W('w11-schief', 'adj', 'schief', 'B1', 'кривой, наклонный', 'crooked, sloping', [
      ex('Das Bild hängt [[schief]], und nur mich stört es.', 'Картина висит криво, и это мешает только мне.', 'The picture is hanging crooked and I’m the only one it bothers.'),
      ex('Der [[schiefe]] Turm steht seit achthundert Jahren.', 'Наклонная башня стоит восемьсот лет.', 'The leaning tower has been standing for eight hundred years.')
    ], [['schief hängen', 'висеть криво', 'to hang crooked'], ['etwas geht schief', 'что-то идёт не так', 'something goes wrong'], ['jemanden schief ansehen', 'косо смотреть на кого-либо', 'to look askance at somebody']]),
    W('w11-schmal', 'adj', 'schmal', 'B1', 'узкий', 'narrow', [
      ex('Die Straße ist so [[schmal]], dass man dem Nachbarn die Hand geben kann.', 'Улица такая узкая, что можно пожать соседу руку.', 'The street is so narrow that you can shake hands with your neighbour.'),
      ex('Für den Flur brauchen wir ein [[schmales]] Regal.', 'Для коридора нам нужна узкая полка.', 'We need a narrow shelf for the hall.')
    ], [['ein schmaler Weg', 'узкая тропа', 'a narrow path'], ['ein schmales Gesicht', 'узкое лицо', 'a thin face'], ['schmal gebaut', 'узкий в кости', 'slightly built']]),
    W('w11-sichtbar', 'adj', 'sichtbar', 'B1', 'видимый, заметный', 'visible', [
      ex('Bei klarem Himmel sind die Alpen von hier aus [[sichtbar]].', 'При ясном небе отсюда видны Альпы.', 'When the sky is clear, the Alps are visible from here.'),
      ex('Er war [[sichtbar]] erleichtert.', 'Он испытал явное облегчение.', 'He was visibly relieved.')
    ], [['gut sichtbar', 'хорошо заметный', 'clearly visible'], ['sichtbar werden', 'становиться видимым', 'to become visible'], ['sichtbare Fortschritte', 'заметный прогресс', 'visible progress']]),
    W('w11-spitz', 'adj', 'spitz', 'B1', 'острый, заострённый', 'pointed, sharp', [
      ex('Pass auf, die Schere ist [[spitz]].', 'Осторожно, ножницы острые.', 'Be careful, the scissors are pointed.'),
      ex('Mit einem [[spitzen]] Bleistift schreibt es sich besser.', 'Острым карандашом писать удобнее.', 'It’s easier to write with a sharp pencil.')
    ], [['ein spitzer Stein', 'острый камень', 'a sharp stone'], ['eine spitze Nase', 'острый нос', 'a pointed nose'], ['eine spitze Bemerkung', 'колкое замечание', 'a cutting remark']]),
    W('w11-steil', 'adj', 'steil', 'B1', 'крутой (о склоне)', 'steep', [
      ex('Die Treppe ist so [[steil]], dass der Hund sich weigert.', 'Лестница такая крутая, что собака отказывается идти.', 'The stairs are so steep that the dog refuses.'),
      ex('Der Weg zum Gipfel wird am Ende richtig [[steil]].', 'В конце дорога к вершине становится по-настоящему крутой.', 'The path to the summit gets really steep at the end.')
    ], [['ein steiler Weg', 'крутая тропа', 'a steep path'], ['steil ansteigen', 'круто подниматься', 'to rise steeply'], ['eine steile Karriere', 'стремительная карьера', 'a meteoric career']]),
    W('w11-still', 'adj', 'still', 'B1', 'тихий, спокойный; неподвижный', 'quiet, silent; still', [
      ex('Es wurde so [[still]], dass man den Kühlschrank hörte.', 'Стало так тихо, что был слышен холодильник.', 'It went so quiet that you could hear the fridge.'),
      ex('Bleib mal kurz [[still]], da sitzt eine Biene auf dir.', 'Не шевелись секунду, на тебе сидит пчела.', 'Keep still for a second, there’s a bee on you.')
    ], [['still sitzen', 'сидеть спокойно', 'to sit still'], ['ein stilles Kind', 'тихий ребёнок', 'a quiet child'], ['ein stilles Wasser, bitte', 'воду без газа, пожалуйста', 'a still water, please']]),
    W('w11-tief', 'adj', 'tief', 'B1', 'глубокий; низкий', 'deep; low', [
      ex('Atmen Sie [[tief]] ein, und halten Sie die Luft an.', 'Глубоко вдохните и задержите дыхание.', 'Breathe in deeply and hold your breath.'),
      ex('Der See ist an dieser Stelle zwanzig Meter [[tief]].', 'Глубина озера в этом месте — двадцать метров.', 'The lake is twenty metres deep at this point.')
    ], [['tief schlafen', 'крепко спать', 'to be fast asleep'], ['tiefe Temperaturen', 'низкие температуры', 'low temperatures'], ['eine tiefe Stimme', 'низкий голос', 'a deep voice']]),
    W('w11-total', 'adj', 'total', 'B1', 'полный; совершенно', 'total; totally', [
      ex('Nach dem Umzug waren alle [[total]] erschöpft.', 'После переезда все были совершенно без сил.', 'Everyone was totally exhausted after the move.'),
      ex('Auf meinem Schreibtisch herrscht [[totales]] Chaos.', 'У меня на столе полный хаос.', 'My desk is in total chaos.')
    ], [['total verrückt', 'совершенно сумасшедший', 'totally crazy'], ['total nett', 'ужасно милый', 'really nice'], ['ein totaler Erfolg', 'полный успех', 'a complete success']]),
    W('w11-ueberall', 'adv', 'überall', 'B1', 'везде, повсюду', 'everywhere', [
      ex('Ich habe [[überall]] gesucht, die Brille war auf meiner Nase.', 'Я искал везде, а очки были у меня на носу.', 'I looked everywhere; my glasses were on my nose.'),
      ex('[[Überall]] in der Stadt hängen Plakate.', 'По всему городу висят плакаты.', 'There are posters up all over the city.')
    ], [['überall auf der Welt', 'во всём мире', 'all over the world'], ['überall gleich', 'везде одинаково', 'the same everywhere'], ['fast überall', 'почти везде', 'almost everywhere']]),
    W('w11-uebrig', 'adj', 'übrig', 'B1', 'оставшийся, лишний', 'left (over), remaining', [
      ex('Ist noch etwas Suppe [[übrig]]?', 'Супа ещё немного осталось?', 'Is there any soup left?'),
      ex('Die [[übrigen]] Gäste nahmen ein Taxi.', 'Остальные гости взяли такси.', 'The other guests took a taxi.')
    ], [['übrig haben', 'иметь в остатке', 'to have left'], ['die übrigen Tage', 'оставшиеся дни', 'the remaining days'], ['alles Übrige', 'всё остальное', 'everything else']]),
    W('w11-ungewoehnlich', 'adj', 'ungewöhnlich', 'B1', 'необычный', 'unusual', [
      ex('Für April ist es [[ungewöhnlich]] warm.', 'Для апреля необычно тепло.', 'It’s unusually warm for April.'),
      ex('Sie hat einen [[ungewöhnlichen]] Beruf: Sie testet Rutschen.', 'У неё необычная профессия: она испытывает горки.', 'She has an unusual job: she tests slides.')
    ], [['ein ungewöhnlicher Name', 'необычное имя', 'an unusual name'], ['ungewöhnlich ruhig', 'необычно тихо', 'unusually quiet'], ['etwas Ungewöhnliches', 'что-то необычное', 'something unusual']]),
    W('w11-unglaublich', 'adj', 'unglaublich', 'B1', 'невероятный', 'incredible, unbelievable', [
      ex('Es ist [[unglaublich]], wie viel in diesen Koffer passt.', 'Невероятно, сколько влезает в этот чемодан.', 'It’s incredible how much fits into this suitcase.'),
      ex('Er hat mir eine [[unglaubliche]] Geschichte erzählt.', 'Он рассказал мне невероятную историю.', 'He told me an incredible story.')
    ], [['unglaublich schnell', 'невероятно быстро', 'incredibly fast'], ['eine unglaubliche Geschichte', 'невероятная история', 'an incredible story'], ['unglaublich, aber wahr', 'невероятно, но факт', 'incredible but true']]),
    W('w11-verschieden', 'adj', 'verschieden', 'B1', 'разный, различный', 'different, various', [
      ex('Wir sind sehr [[verschieden]], deshalb streiten wir nie über das letzte Stück Kuchen.', 'Мы очень разные, поэтому никогда не спорим из-за последнего куска пирога.', 'We’re very different, so we never argue over the last piece of cake.'),
      ex('Dafür gibt es [[verschiedene]] Gründe.', 'Для этого есть разные причины.', 'There are various reasons for that.')
    ], [['verschiedene Meinungen', 'разные мнения', 'different opinions'], ['völlig verschieden', 'совершенно разные', 'completely different'], ['auf verschiedene Weise', 'разными способами', 'in different ways']]),
    W('w11-verstaendlich', 'adj', 'verständlich', 'B1', 'понятный', 'understandable, clear', [
      ex('Die Anleitung ist erstaunlich [[verständlich]].', 'Инструкция на удивление понятная.', 'The instructions are surprisingly clear.'),
      ex('Dass sie wütend war, ist [[verständlich]].', 'То, что она разозлилась, понятно.', 'It’s understandable that she was furious.')
    ], [['leicht verständlich', 'легко понятный', 'easy to understand'], ['sich verständlich machen', 'объясниться', 'to make oneself understood'], ['eine verständliche Reaktion', 'понятная реакция', 'an understandable reaction']]),
    W('w11-waehrend', 'preposition', 'während', 'B1', 'во время (+ Gen.); в то время как', 'during; while', [
      ex('[[Während]] des Films hat mein Nachbar geschnarcht.', 'Во время фильма мой сосед храпел.', 'My neighbour snored during the film.'),
      ex('[[Während]] ich koche, kannst du den Tisch decken.', 'Пока я готовлю, ты можешь накрыть на стол.', 'While I’m cooking, you can lay the table.')
    ], [['während der Arbeit', 'во время работы', 'during work'], ['während des Essens', 'во время еды', 'during the meal'], ['während der Ferien', 'во время каникул', 'during the holidays']]),
    W('w11-wahnsinnig', 'adj', 'wahnsinnig', 'B1', 'безумный; безумно', 'mad; madly, incredibly', [
      ex('Bei dem Lärm wird man ja [[wahnsinnig]].', 'От этого шума с ума сойдёшь.', 'That noise is enough to drive you mad.'),
      ex('Die Karten waren [[wahnsinnig]] teuer.', 'Билеты были безумно дорогими.', 'The tickets were incredibly expensive.')
    ], [['wahnsinnig werden', 'сходить с ума', 'to go mad'], ['wahnsinnig viel', 'безумно много', 'an incredible amount'], ['wahnsinnige Angst haben', 'безумно бояться', 'to be terrified']]),
    W('w11-weich', 'adj', 'weich', 'B1', 'мягкий', 'soft', [
      ex('Im Hotel war das Bett so [[weich]], dass ich nicht mehr herauskam.', 'Кровать в отеле была такой мягкой, что я не мог из неё выбраться.', 'The hotel bed was so soft that I couldn’t get out of it.'),
      ex('Die Butter muss [[weich]] sein, bevor man sie rührt.', 'Масло должно размякнуть, прежде чем его взбивать.', 'The butter has to be soft before you beat it.')
    ], [['ein weiches Ei', 'яйцо всмятку', 'a soft-boiled egg'], ['weiche Haut', 'мягкая кожа', 'soft skin'], ['weich landen', 'мягко приземлиться', 'to have a soft landing']]),
    W('w11-zentral', 'adj', 'zentral', 'B1', 'центральный; в центре', 'central', [
      ex('Das Hotel liegt [[zentral]], aber leider über einer Disco.', 'Отель расположен в центре, но, увы, над дискотекой.', 'The hotel is central, but unfortunately above a club.'),
      ex('Das ist die [[zentrale]] Frage des Buches.', 'Это главный вопрос книги.', 'That’s the central question of the book.')
    ], [['zentral gelegen', 'расположенный в центре', 'centrally located'], ['die zentrale Frage', 'главный вопрос', 'the central question'], ['zentral wohnen', 'жить в центре', 'to live centrally']]),
    W('w11-zufrieden', 'adj', 'zufrieden', 'B1', 'довольный (mit + Dat.)', 'satisfied, happy (with)', [
      ex('Die Kunden sind [[zufrieden]], nur der Papagei beschwert sich.', 'Клиенты довольны, жалуется только попугай.', 'The customers are satisfied; only the parrot complains.'),
      ex('Mit meiner Note bin ich nicht [[zufrieden]].', 'Своей оценкой я недоволен.', 'I’m not happy with my mark.')
    ], [['mit dem Ergebnis zufrieden', 'доволен результатом', 'satisfied with the result'], ['ein zufriedener Kunde', 'довольный клиент', 'a satisfied customer'], ['zufrieden aussehen', 'выглядеть довольным', 'to look satisfied']]),
    W('w11-zukuenftig', 'adj', 'zukünftig', 'B1', 'будущий; в будущем', 'future; in future', [
      ex('Er stellte uns seine [[zukünftige]] Schwiegermutter vor.', 'Он познакомил нас со своей будущей тёщей.', 'He introduced us to his future mother-in-law.'),
      ex('[[Zukünftig]] schicken Sie Ihre Anträge bitte per E-Mail.', 'В будущем отправляйте заявления, пожалуйста, по электронной почте.', 'In future, please send your applications by email.')
    ], [['der zukünftige Chef', 'будущий начальник', 'the future boss'], ['zukünftige Projekte', 'будущие проекты', 'future projects'], ['zukünftige Generationen', 'будущие поколения', 'future generations']])
  ] });
})();
