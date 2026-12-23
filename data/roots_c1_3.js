/* German verb families for B2–C1, part three: bleiben, schlafen, trinken, essen, reden, weichen, graben, mischen, ändern, stören, blicken, sterben, streiten. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT.packs.de;
  function ex(de, ru, en) { return { de: de, ru: ru, en: en }; }
  function X(o, ru, en, e, opts) {
    o.ru = ru; o.en = en; o.examples = [e]; o.level = opts.level || 'B2';
    ['base', 'core', 'prefix', 'sep', 'stress', 'morph'].forEach(function (k) { if (opts[k]) o[k] = opts[k]; });
    if (opts.tr) o.transparency = opts.tr;
    if (opts.pd) o.prefixDrill = { ex: 0, meaning: opts.pd[0], explain: { ru: opts.pd[1], en: opts.pd[2] } };
    if (opts.note) o.note = { ru: opts.note[0], en: opts.note[1] };
    return o;
  }
  function V(id, de, forms, ru, en, e, opts) {
    return X({ id: id, pos: 'verb', de: de, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, ru, en, e, opts);
  }
  function N(id, article, de, plural, ru, en, e, opts) {
    return X({ id: id, pos: 'noun', article: article, de: de, plural: plural || undefined }, ru, en, e, opts);
  }
  function W(id, pos, de, ru, en, e, opts) { return X({ id: id, pos: pos, de: de }, ru, en, e, opts); }
  /** An existing card joins the family (same id, same progress). */
  function E(id, opts) {
    var it = P.byId[id];
    if (!it) { P.loadErrors.push('roots_c1_3: no card ' + id); return null; }
    ['core', 'prefix', 'sep', 'stress', 'morph'].forEach(function (k) { if (opts[k] && !it[k]) it[k] = opts[k]; });
    if (opts.tr && !it.transparency) it.transparency = opts.tr;
    return it;
  }
  function R(id, ru, en, note, words) {
    if (P.roots[id]) return;
    GT.registerRoot({ id: id, verb: id, t: id, ru: ru, en: en, note: { ru: note[0], en: note[1] }, words: words.filter(Boolean) });
    if (P.config.ROOT_PLAN.indexOf(id) < 0) P.config.ROOT_PLAN.push(id);
  }

  R('bleiben', 'оставаться', 'to stay, to remain',
    ['Сильный глагол: bleibt — blieb — ist geblieben (с sein!). С приставками — остаться где-то или в каком-то положении: ausbleiben (букв. «остаться снаружи», отсюда «не наступить»), übrig bleiben (остаться, не быть израсходованным), dranbleiben (не бросать).',
     'Strong verb: bleibt — blieb — ist geblieben (with sein!). With prefixes it usually means staying somewhere or in some position: ausbleiben (literally “stay out”, hence fail to happen), übrig bleiben (be left over), dranbleiben (keep at it).'], [
    V('r7-bleiben-bleiben', 'bleiben', ['bleibt', 'blieb', 'ist geblieben'], 'оставаться', 'to stay, to remain',
      ex('Wir [[sind]] nur zwei Tage [[geblieben]].', 'Мы остались всего на два дня.', 'We only stayed for two days.'), { base: true, level: 'B1' }),
    V('r7-bleiben-ausbleiben', 'ausbleiben', ['bleibt aus', 'blieb aus', 'ist ausgeblieben'], 'не наступить, не произойти', 'to fail to materialise, not to happen',
      ex('Der erhoffte Erfolg [[blieb aus]].', 'Ожидаемый успех так и не наступил.', 'The hoped-for success failed to materialise.'), { level: 'C1', core: true, tr: 'figurative', prefix: 'aus', sep: 'trennbar', stress: 'áusbleiben', morph: 'aus-bleib-en' }),
    V('r7-bleiben-dranbleiben', 'dranbleiben', ['bleibt dran', 'blieb dran', 'ist drangeblieben'], 'не бросать, продолжать; не класть трубку', 'to keep at it; to hold the line',
      ex('Wer eine Sprache lernen will, muss [[dranbleiben]].', 'Кто хочет выучить язык, не должен бросать на полпути.', 'If you want to learn a language, you have to keep at it.'), { level: 'B2', core: true, tr: 'figurative', sep: 'trennbar', stress: 'dránbleiben', morph: 'dran-bleib-en', note: ['Разговорное.', 'Informal.'] }),
    V('r7-bleiben-zurueckbleiben', 'zurückbleiben', ['bleibt zurück', 'blieb zurück', 'ist zurückgeblieben'], 'остаться позади', 'to stay behind, to lag behind',
      ex('Nach dem Umzug [[blieb]] nur ein alter Stuhl [[zurück]].', 'После переезда остался только старый стул.', 'After the move only an old chair was left behind.'), { level: 'B2', core: true, tr: 'transparent', prefix: 'zurück', sep: 'trennbar', stress: 'zurǘckbleiben', morph: 'zurück-bleib-en' }),
    V('r7-bleiben-uebrig-bleiben', 'übrig bleiben', ['bleibt übrig', 'blieb übrig', 'ist übrig geblieben'], 'оставаться (в остатке)', 'to be left over',
      ex('Vom Kuchen [[ist]] nichts [[übrig geblieben]].', 'От торта ничего не осталось.', 'There’s nothing left of the cake.'), { level: 'B2', core: true, tr: 'transparent' }),
    V('r7-bleiben-verbleiben', 'verbleiben', ['verbleibt', 'verblieb', 'ist verblieben'], 'оставаться; договориться', 'to remain; to leave it (agree)',
      ex('Wie [[sind]] wir jetzt [[verblieben]]: Rufst du mich an?', 'Так на чём мы договорились: ты мне позвонишь?', 'So how did we leave it: are you going to call me?'), { level: 'C1', tr: 'figurative', prefix: 'ver', sep: 'untrennbar', stress: 'verbléiben', morph: 'ver-bleib-en' }),
    W('r7-bleiben-bleibend', 'adj', 'bleibend', 'непреходящий, остающийся надолго', 'lasting',
      ex('Die Reise hat einen [[bleibenden]] Eindruck hinterlassen.', 'Поездка оставила неизгладимое впечатление.', 'The trip left a lasting impression.'), { level: 'B2', core: true }),
    N('r7-bleiben-verbleib', 'der', 'Verbleib', '', 'местонахождение (книжн.)', 'whereabouts',
      ex('Über den [[Verbleib]] des Gemäldes ist nichts bekannt.', 'О местонахождении картины ничего не известно.', 'Nothing is known about the whereabouts of the painting.'), { level: 'C1' })
  ]);

  R('schlafen', 'спать', 'to sleep',
    ['Сильный глагол: schläft — schlief — hat geschlafen. Но einschlafen — с sein, потому что меняется состояние: ist eingeschlafen. Ausschlafen — выспаться, verschlafen — проспать.',
     'Strong verb: schläft — schlief — hat geschlafen. Einschlafen takes sein because the state changes: ist eingeschlafen. Ausschlafen is to sleep in, verschlafen to oversleep.'], [
    V('r7-schlafen-schlafen', 'schlafen', ['schläft', 'schlief', 'hat geschlafen'], 'спать', 'to sleep',
      ex('[[Hast]] du gut [[geschlafen]]?', 'Ты хорошо спал?', 'Did you sleep well?'), { base: true, level: 'B1' }),
    V('r7-schlafen-einschlafen', 'einschlafen', ['schläft ein', 'schlief ein', 'ist eingeschlafen'], 'заснуть', 'to fall asleep',
      ex('Beim zweiten Film [[bin]] ich [[eingeschlafen]].', 'На втором фильме я заснул.', 'I fell asleep during the second film.'), { level: 'B1', core: true, tr: 'transparent', prefix: 'ein', sep: 'trennbar', stress: 'éinschlafen', morph: 'ein-schlaf-en' }),
    V('r7-schlafen-ausschlafen', 'ausschlafen', ['schläft aus', 'schlief aus', 'hat ausgeschlafen'], 'выспаться', 'to have a lie-in, to sleep in',
      ex('Am Sonntag will ich endlich mal [[ausschlafen]].', 'В воскресенье я хочу наконец выспаться.', 'On Sunday I finally want to have a lie-in.'), { level: 'B2', core: true, tr: 'transparent', pd: [2, 'aus- = до конца, досыта.', 'aus- = to the end, fully.'], prefix: 'aus', sep: 'trennbar', stress: 'áusschlafen', morph: 'aus-schlaf-en' }),
    V('r7-schlafen-verschlafen', 'verschlafen', ['verschläft', 'verschlief', 'hat verschlafen'], 'проспать', 'to oversleep; to sleep through',
      ex('Entschuldigung, ich [[habe verschlafen]].', 'Извините, я проспал.', 'Sorry, I overslept.'), { level: 'B1', core: true, tr: 'transparent', pd: [0, 'ver- = по ошибке, не так.', 'ver- = by mistake.'], prefix: 'ver', sep: 'untrennbar', stress: 'verschláfen', morph: 'ver-schlaf-en' }),
    V('r7-schlafen-ueberschlafen', 'überschlafen', ['überschläft', 'überschlief', 'hat überschlafen'], 'переспать с мыслью, отложить решение до утра', 'to sleep on (a decision)',
      ex('Das muss ich erst mal [[überschlafen]].', 'Мне нужно подумать об этом до завтра.', 'I need to sleep on it.'), { level: 'B2', core: true, tr: 'figurative', prefix: 'über', sep: 'untrennbar', stress: 'überschláfen', morph: 'über-schlaf-en' }),
    N('r7-schlafen-schlaf', 'der', 'Schlaf', '', 'сон (состояние)', 'sleep',
      ex('Ohne acht Stunden [[Schlaf]] bin ich unerträglich.', 'Без восьми часов сна я невыносим.', 'Without eight hours’ sleep I’m unbearable.'), { level: 'B1', core: true }),
    W('r7-schlafen-schlaflos', 'adj', 'schlaflos', 'бессонный', 'sleepless',
      ex('Das war schon die dritte [[schlaflose]] Nacht.', 'Это была уже третья бессонная ночь.', 'That was the third sleepless night.'), { level: 'B2' }),
    W('r7-schlafen-verschlafen-a', 'adj', 'verschlafen', 'заспанный, сонный', 'sleepy, drowsy',
      ex('Er kam [[verschlafen]] in die Küche.', 'Он вошёл на кухню заспанный.', 'He came into the kitchen half asleep.'), { level: 'B2' })
  ]);

  R('trinken', 'пить', 'to drink',
    ['Сильный глагол: trinkt — trank — hat getrunken. Austrinken — допить, betrinken (sich) — напиться. Однокоренное существительное с другим гласным: das Getränk.',
     'Strong verb: trinkt — trank — hat getrunken. Austrinken is to drink up, sich betrinken to get drunk. The noun das Getränk has a different vowel.'], [
    V('r7-trinken-trinken', 'trinken', ['trinkt', 'trank', 'hat getrunken'], 'пить', 'to drink',
      ex('Ich [[trinke]] meinen Kaffee schwarz.', 'Я пью чёрный кофе.', 'I drink my coffee black.'), { base: true, level: 'B1' }),
    V('r7-trinken-austrinken', 'austrinken', ['trinkt aus', 'trank aus', 'hat ausgetrunken'], 'допить', 'to drink up, to finish (a drink)',
      ex('[[Trink]] deinen Tee [[aus]], wir müssen los!', 'Допивай чай, нам пора!', 'Drink up your tea, we have to go!'), { level: 'B1', core: true, tr: 'transparent', pd: [2, 'aus- = до конца.', 'aus- = to the end.'], prefix: 'aus', sep: 'trennbar', stress: 'áustrinken', morph: 'aus-trink-en' }),
    V('r7-trinken-sich-betrinken', 'sich betrinken', ['betrinkt sich', 'betrank sich', 'hat sich betrunken'], 'напиться (пьяным)', 'to get drunk',
      ex('Auf der Hochzeit [[hat sich]] der Onkel [[betrunken]].', 'На свадьбе дядя напился.', 'The uncle got drunk at the wedding.'), { level: 'B2', core: true, tr: 'transparent', prefix: 'be', sep: 'untrennbar', stress: 'betrínken', morph: 'be-trink-en' }),
    V('r7-trinken-ertrinken', 'ertrinken', ['ertrinkt', 'ertrank', 'ist ertrunken'], 'утонуть', 'to drown',
      ex('Im See [[ist]] letztes Jahr ein Junge [[ertrunken]].', 'В прошлом году в озере утонул мальчик.', 'A boy drowned in the lake last year.'), { level: 'B2', core: true, tr: 'opaque', prefix: 'er', sep: 'untrennbar', stress: 'ertrínken', morph: 'er-trink-en' }),
    N('r7-trinken-getraenk', 'das', 'Getränk', 'die Getränke', 'напиток', 'drink',
      ex('Die [[Getränke]] gehen auf mich.', 'За напитки плачу я.', 'The drinks are on me.'), { level: 'B1', core: true }),
    N('r7-trinken-trinker', 'der', 'Trinker', 'die Trinker', 'пьяница, алкоголик', 'drinker, alcoholic',
      ex('Sein Vater war ein [[Trinker]].', 'Его отец был алкоголиком.', 'His father was a drinker.'), { level: 'B2' }),
    N('r7-trinken-umtrunk', 'der', 'Umtrunk', 'die Umtrünke', 'небольшая выпивка с коллегами', '(informal) drinks',
      ex('Nach der Feierstunde gibt es einen kleinen [[Umtrunk]].', 'После торжественной части будет небольшой фуршет с напитками.', 'There will be drinks after the ceremony.'), { level: 'C1' })
  ]);

  R('essen', 'есть', 'to eat',
    ['Сильный глагол: isst — aß — hat gegessen (в причастии лишнее g!). Fressen — «есть» о животных, о людях грубо. Essbar — съедобный.',
     'Strong verb: isst — aß — hat gegessen (note the extra g). Fressen is used of animals and is rude about people. Essbar means edible.'], [
    V('r7-essen-essen', 'essen', ['isst', 'aß', 'hat gegessen'], 'есть, кушать', 'to eat',
      ex('Bei uns [[wird]] um sieben [[gegessen]].', 'У нас ужинают в семь.', 'We eat at seven.'), { base: true, level: 'B1' }),
    V('r7-essen-aufessen', 'aufessen', ['isst auf', 'aß auf', 'hat aufgegessen'], 'съесть всё, доесть', 'to eat up',
      ex('Wer [[hat]] die ganze Schokolade [[aufgegessen]]?', 'Кто съел весь шоколад?', 'Who has eaten up all the chocolate?'), { level: 'B1', core: true, tr: 'transparent', pd: [3, 'auf- = полностью, без остатка.', 'auf- = completely, nothing left.'], prefix: 'auf', sep: 'trennbar', stress: 'áufessen', morph: 'auf-ess-en' }),
    V('r7-essen-sich-ueberessen', 'sich überessen', ['überisst sich', 'überaß sich', 'hat sich übergessen'], 'объесться', 'to overeat',
      ex('An Weihnachten [[haben]] wir [[uns]] wie immer [[übergessen]].', 'На Рождество мы, как всегда, объелись.', 'As always, we overate at Christmas.'), { level: 'C1', tr: 'transparent', pd: [1, 'über- = сверх меры.', 'über- = too much.'], prefix: 'über', sep: 'untrennbar', stress: 'überéssen', morph: 'über-ess-en' }),
    V('r7-essen-fressen', 'fressen', ['frisst', 'fraß', 'hat gefressen'], 'есть (о животных); жрать', 'to eat (of animals); to scoff',
      ex('Die Katze [[frisst]] nur das teure Futter.', 'Кошка ест только дорогой корм.', 'The cat only eats the expensive food.'), { level: 'B2', core: true, tr: 'transparent', note: ['О людях — грубо.', 'Rude when said of people.'] }),
    W('r7-essen-essbar', 'adj', 'essbar', 'съедобный', 'edible',
      ex('Sind diese Pilze [[essbar]]?', 'Эти грибы съедобные?', 'Are these mushrooms edible?'), { level: 'B2', core: true }),
    N('r7-essen-abendessen', 'das', 'Abendessen', 'die Abendessen', 'ужин', 'dinner, evening meal',
      ex('Zum [[Abendessen]] gibt es heute nur Brot.', 'На ужин сегодня только хлеб.', 'There’s only bread for dinner today.'), { level: 'B1', core: true }),
    N('r7-essen-esser', 'der', 'Esser', 'die Esser', 'едок', 'eater',
      ex('Mein Sohn ist ein schlechter [[Esser]].', 'Мой сын плохо ест.', 'My son is a poor eater.'), { level: 'B2' }),
    N('r7-essen-festessen', 'das', 'Festessen', 'die Festessen', 'праздничный обед, банкет', 'feast, banquet',
      ex('Zum achtzigsten Geburtstag gab es ein [[Festessen]].', 'На восьмидесятилетие устроили праздничный обед.', 'There was a feast for the eightieth birthday.'), { level: 'B2' })
  ]);

  R('reden', 'говорить, беседовать', 'to talk',
    ['Слабый глагол: redet — redete — hat geredet. Reden — говорить, болтать, в отличие от нейтрального sprechen. Ausreden — договорить или отговорить, sich herausreden — отговориться.',
     'Weak verb: redet — redete — hat geredet. Reden is to talk or chat, more colloquial than sprechen. Ausreden is to finish speaking or to talk someone out of something, sich herausreden to talk one’s way out of something.'], [
    V('r7-reden-reden', 'reden', ['redet', 'redete', 'hat geredet'], 'говорить, беседовать', 'to talk',
      ex('Wir müssen [[reden]].', 'Нам надо поговорить.', 'We need to talk.'), { base: true, level: 'B1' }),
    V('r7-reden-ausreden', 'ausreden', ['redet aus', 'redete aus', 'hat ausgeredet'], 'договорить; отговорить', 'to finish speaking; to talk out of',
      ex('Lass mich bitte [[ausreden]]!', 'Дай мне, пожалуйста, договорить!', 'Please let me finish!'), { level: 'B2', core: true, tr: 'transparent', pd: [2, 'aus- = до конца.', 'aus- = to the end.'], prefix: 'aus', sep: 'trennbar', stress: 'áusreden', morph: 'aus-red-en' }),
    V('r7-reden-anreden', 'anreden', ['redet an', 'redete an', 'hat angeredet'], 'обращаться (к кому-либо)', 'to address',
      ex('Wie soll ich Sie [[anreden]]?', 'Как мне к вам обращаться?', 'How should I address you?'), { level: 'B2', core: true, tr: 'transparent', pd: [3, 'an- = направленность на кого-то.', 'an- = directed at someone.'], prefix: 'an', sep: 'trennbar', stress: 'ánreden', morph: 'an-red-en' }),
    V('r7-reden-zureden', 'zureden', ['redet zu', 'redete zu', 'hat zugeredet'], 'уговаривать, увещевать', 'to urge, to encourage',
      ex('Sie [[redete]] dem Kind gut [[zu]], bis es ins Wasser ging.', 'Она ласково уговаривала ребёнка, пока тот не вошёл в воду.', 'She gently encouraged the child until he went into the water.'), { level: 'C1', tr: 'transparent', prefix: 'zu', sep: 'trennbar', stress: 'zúreden', morph: 'zu-red-en', note: ['С Dativ: jemandem zureden.', 'Takes the dative: jemandem zureden.'] }),
    V('r7-reden-bereden', 'bereden', ['beredet', 'beredete', 'hat beredet'], 'обсудить, обговорить', 'to talk over',
      ex('Das [[bereden]] wir heute Abend in Ruhe.', 'Мы спокойно обсудим это сегодня вечером.', 'We’ll talk it over calmly this evening.'), { level: 'B2', core: true, tr: 'transparent', prefix: 'be', sep: 'untrennbar', stress: 'beréden', morph: 'be-red-en' }),
    V('r7-reden-daherreden', 'daherreden', ['redet daher', 'redete daher', 'hat dahergeredet'], 'болтать не подумав', 'to talk without thinking',
      ex('[[Red]] doch nicht so dumm [[daher]]!', 'Не болтай глупостей!', 'Don’t talk such nonsense!'), { level: 'C1', tr: 'transparent', sep: 'trennbar', stress: 'dahérreden', morph: 'daher-red-en' }),
    N('r7-reden-rede', 'die', 'Rede', 'die Reden', 'речь', 'speech',
      ex('Bei der [[Rede]] des Brautvaters weinten alle.', 'Во время речи отца невесты все плакали.', 'Everyone cried during the speech by the bride’s father.'), { level: 'B1', core: true }),
    E('w5-sich-herausreden', { level: 'B2', tr: 'figurative', sep: 'trennbar', stress: 'hérausreden', morph: 'heraus-red-en' }),
    N('r7-reden-anrede', 'die', 'Anrede', 'die Anreden', 'обращение', 'form of address',
      ex('Welche [[Anrede]] schreibt man in einer E-Mail an die Professorin?', 'Какое обращение пишут в письме профессору?', 'Which form of address do you use in an email to a professor?'), { level: 'B2', core: true }),
    N('r7-reden-gerede', 'das', 'Gerede', '', 'болтовня, сплетни', 'gossip, talk',
      ex('Gib nichts auf das [[Gerede]] der Leute.', 'Не обращай внимания на людскую болтовню.', 'Don’t pay any attention to people’s gossip.'), { level: 'C1', core: true })
  ]);

  R('weichen', 'отступать, уступать', 'to give way, to yield',
    ['Сильный глагол: weicht — wich — ist gewichen. Идея: уйти с места или с линии. Abweichen — отклоняться, entweichen — улетучиться, zurückweichen — отпрянуть.',
     'Strong verb: weicht — wich — ist gewichen. The idea is moving off a spot or a line. Abweichen is to deviate, entweichen to escape, zurückweichen to shrink back.'], [
    V('r7-weichen-weichen', 'weichen', ['weicht', 'wich', 'ist gewichen'], 'отступать, уступать место', 'to give way, to yield',
      ex('Die alten Häuser mussten einem Parkplatz [[weichen]].', 'Старые дома уступили место парковке.', 'The old houses had to make way for a car park.'), { base: true, level: 'C1' }),
    V('r7-weichen-abweichen', 'abweichen', ['weicht ab', 'wich ab', 'ist abgewichen'], 'отклоняться, отличаться', 'to deviate, to differ',
      ex('Das Ergebnis [[weicht]] stark von der Prognose [[ab]].', 'Результат сильно отличается от прогноза.', 'The result differs greatly from the forecast.'), { level: 'C1', core: true, tr: 'transparent', pd: [0, 'ab- = прочь, в сторону.', 'ab- = away from.'], prefix: 'ab', sep: 'trennbar', stress: 'ábweichen', morph: 'ab-weich-en' }),
    V('r7-weichen-entweichen', 'entweichen', ['entweicht', 'entwich', 'ist entwichen'], 'улетучиваться, выходить (о газе)', 'to escape, to leak',
      ex('Aus dem Rohr [[entwich]] Gas.', 'Из трубы выходил газ.', 'Gas was escaping from the pipe.'), { level: 'C1', core: true, tr: 'transparent', prefix: 'ent', sep: 'untrennbar', stress: 'entwéichen', morph: 'ent-weich-en' }),
    V('r7-weichen-zurueckweichen', 'zurückweichen', ['weicht zurück', 'wich zurück', 'ist zurückgewichen'], 'отпрянуть, отступить', 'to step back, to recoil',
      ex('Erschrocken [[wich]] er einen Schritt [[zurück]].', 'Испугавшись, он отступил на шаг.', 'Startled, he took a step back.'), { level: 'C1', core: true, tr: 'transparent', prefix: 'zurück', sep: 'trennbar', stress: 'zurǘckweichen', morph: 'zurück-weich-en' }),
    N('r7-weichen-abweichung', 'die', 'Abweichung', 'die Abweichungen', 'отклонение', 'deviation',
      ex('Kleine [[Abweichungen]] sind erlaubt.', 'Небольшие отклонения допускаются.', 'Small deviations are allowed.'), { level: 'C1', core: true }),
    W('r7-weichen-unausweichlich', 'adj', 'unausweichlich', 'неизбежный', 'inevitable, unavoidable',
      ex('Ein Streit schien [[unausweichlich]].', 'Ссора казалась неизбежной.', 'A quarrel seemed inevitable.'), { level: 'C1', core: true }),
    E('b2-x27-ausweichen', { level: 'B2', core: true, tr: 'transparent', prefix: 'aus', sep: 'trennbar', stress: 'áusweichen', morph: 'aus-weich-en' })
  ]);

  R('graben', 'копать, рыть', 'to dig',
    ['Сильный глагол: gräbt — grub — hat gegraben. Отсюда das Grab (могила) и der Graben (ров). В переносном смысле: untergraben — подрывать (авторитет), begraben — похоронить (и надежды тоже).',
     'Strong verb: gräbt — grub — hat gegraben. Hence das Grab (grave) and der Graben (ditch). Figuratively: untergraben, to undermine, and begraben, to bury (also hopes).'], [
    V('r7-graben-graben', 'graben', ['gräbt', 'grub', 'hat gegraben'], 'копать, рыть', 'to dig',
      ex('Der Hund [[gräbt]] schon wieder Löcher im Garten.', 'Собака опять роет в саду ямы.', 'The dog is digging holes in the garden again.'), { base: true, level: 'B2' }),
    V('r7-graben-ausgraben', 'ausgraben', ['gräbt aus', 'grub aus', 'hat ausgegraben'], 'выкопать, раскопать', 'to dig up, to excavate',
      ex('Archäologen [[haben]] eine römische Villa [[ausgegraben]].', 'Археологи раскопали римскую виллу.', 'Archaeologists have excavated a Roman villa.'), { level: 'B2', core: true, tr: 'transparent', pd: [0, 'aus- = наружу.', 'aus- = out.'], prefix: 'aus', sep: 'trennbar', stress: 'áusgraben', morph: 'aus-grab-en' }),
    V('r7-graben-begraben', 'begraben', ['begräbt', 'begrub', 'hat begraben'], 'похоронить', 'to bury',
      ex('Er wollte neben seiner Frau [[begraben]] werden.', 'Он хотел, чтобы его похоронили рядом с женой.', 'He wanted to be buried next to his wife.'), { level: 'B2', core: true, tr: 'transparent', prefix: 'be', sep: 'untrennbar', stress: 'begráben', morph: 'be-grab-en' }),
    V('r7-graben-untergraben', 'untergraben', ['untergräbt', 'untergrub', 'hat untergraben'], 'подрывать (авторитет, доверие)', 'to undermine',
      ex('Solche Lügen [[untergraben]] das Vertrauen in die Politik.', 'Такая ложь подрывает доверие к политике.', 'Lies like these undermine trust in politics.'), { level: 'C1', core: true, tr: 'figurative', prefix: 'unter', sep: 'untrennbar', stress: 'untergráben', morph: 'unter-grab-en' }),
    N('r7-graben-grab', 'das', 'Grab', 'die Gräber', 'могила', 'grave',
      ex('Auf ihrem [[Grab]] liegen immer frische Blumen.', 'На её могиле всегда лежат свежие цветы.', 'There are always fresh flowers on her grave.'), { level: 'B1', core: true }),
    N('r7-graben-graben-n', 'der', 'Graben', 'die Gräben', 'ров, канава; пропасть (между людьми)', 'ditch; rift',
      ex('Das Auto landete im [[Graben]].', 'Машина оказалась в канаве.', 'The car ended up in the ditch.'), { level: 'B2', core: true }),
    N('r7-graben-begraebnis', 'das', 'Begräbnis', 'die Begräbnisse', 'похороны', 'funeral, burial',
      ex('Zum [[Begräbnis]] kam das ganze Dorf.', 'На похороны пришла вся деревня.', 'The whole village came to the funeral.'), { level: 'B2', core: true })
  ]);

  R('mischen', 'смешивать', 'to mix',
    ['Слабый глагол: mischt — mischte — hat gemischt. Sich einmischen — вмешиваться не в своё дело, vermischen — перемешать так, что уже не отделить.',
     'Weak verb: mischt — mischte — hat gemischt. Sich einmischen is to interfere, vermischen to mix things so that they can no longer be told apart.'], [
    E('b1-g2-mischen', { level: 'B1', base: true }),
    E('b2-bez-einmischen', { level: 'B2', core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinmischen', morph: 'ein-misch-en', tr: 'transparent' }),
    V('r7-mischen-vermischen', 'vermischen', ['vermischt', 'vermischte', 'hat vermischt'], 'смешать, перемешать', 'to mix, to blend',
      ex('[[Vermischen]] Sie das Mehl mit der Butter.', 'Смешайте муку с маслом.', 'Mix the flour with the butter.'), { level: 'B2', core: true, tr: 'transparent', pd: [3, 'ver- = соединение в одно целое.', 'ver- = joining into one.'], prefix: 'ver', sep: 'untrennbar', stress: 'vermíschen', morph: 'ver-misch-en' }),
    V('r7-mischen-mitmischen', 'mitmischen', ['mischt mit', 'mischte mit', 'hat mitgemischt'], 'участвовать, иметь своё слово', 'to be involved, to have a hand in',
      ex('In der Lokalpolitik [[mischt]] sie seit Jahren [[mit]].', 'В местной политике она участвует уже много лет.', 'She has been involved in local politics for years.'), { level: 'C1', tr: 'figurative', pd: [0, 'mit- = вместе с другими.', 'mit- = together with others.'], prefix: 'mit', sep: 'trennbar', stress: 'mítmischen', morph: 'mit-misch-en', note: ['Разговорное.', 'Informal.'] }),
    V('r7-mischen-untermischen', 'untermischen', ['mischt unter', 'mischte unter', 'hat untergemischt'], 'подмешать', 'to mix in, to fold in',
      ex('Zum Schluss die Sahne vorsichtig [[untermischen]].', 'В конце осторожно вмешайте сливки.', 'Finally, carefully fold in the cream.'), { level: 'C1', tr: 'transparent', prefix: 'unter', sep: 'trennbar', stress: 'úntermischen', morph: 'unter-misch-en' }),
    N('r7-mischen-mischung', 'die', 'Mischung', 'die Mischungen', 'смесь', 'mixture, blend',
      ex('Der Film ist eine [[Mischung]] aus Krimi und Komödie.', 'Фильм — смесь детектива и комедии.', 'The film is a mixture of crime story and comedy.'), { level: 'B2', core: true }),
    N('r7-mischen-mischling', 'der', 'Mischling', 'die Mischlinge', 'метис (о животном)', 'mongrel, crossbreed',
      ex('Unser Hund ist ein [[Mischling]] aus dem Tierheim.', 'Наша собака — дворняжка из приюта.', 'Our dog is a mongrel from the animal shelter.'), { level: 'B2', note: ['О людях слово оскорбительно.', 'Offensive when used of people.'] }),
    W('r7-mischen-gemischt', 'adj', 'gemischt', 'смешанный', 'mixed',
      ex('Die Kritiken waren [[gemischt]].', 'Отзывы были неоднозначными.', 'The reviews were mixed.'), { level: 'B2', core: true }),
    N('r7-mischen-einmischung', 'die', 'Einmischung', 'die Einmischungen', 'вмешательство', 'interference',
      ex('Diese [[Einmischung]] verbitte ich mir.', 'Я не потерплю такого вмешательства.', 'I won’t tolerate this interference.'), { level: 'C1' })
  ]);

  R('ändern', 'менять', 'to change',
    ['Слабый глагол: ändert — änderte — hat geändert. Sich ändern — измениться (о человеке или о чём-либо: Das Wetter ändert sich), verändern — изменить внешний вид или характер, abändern — внести поправки.',
     'Weak verb: ändert — änderte — hat geändert. Sich ändern means to change (of a person or thing: Das Wetter ändert sich), verändern to alter the look or character of something, abändern to amend.'], [
    V('r7-aendern-aendern', 'ändern', ['ändert', 'änderte', 'hat geändert'], 'изменить', 'to change',
      ex('An dem Plan [[wird]] nichts mehr [[geändert]].', 'План больше менять не будут.', 'The plan won’t be changed any more.'), { base: true, level: 'B1' }),
    V('r7-aendern-veraendern', 'verändern', ['verändert', 'veränderte', 'hat verändert'], 'изменить, преобразить', 'to change, to transform',
      ex('Kinder [[verändern]] das ganze Leben.', 'Дети меняют всю жизнь.', 'Children change your whole life.'), { level: 'B1', core: true, tr: 'transparent', pd: [2, 'ver- = переход в другое состояние.', 'ver- = change of state.'], prefix: 'ver', sep: 'untrennbar', stress: 'verä́ndern', morph: 'ver-änder-n' }),
    V('r7-aendern-abaendern', 'abändern', ['ändert ab', 'änderte ab', 'hat abgeändert'], 'внести изменения, поправить', 'to amend, to modify',
      ex('Der Vertrag [[wurde]] in zwei Punkten [[abgeändert]].', 'В договор внесли поправки по двум пунктам.', 'The contract was amended in two points.'), { level: 'C1', tr: 'transparent', prefix: 'ab', sep: 'trennbar', stress: 'ábändern', morph: 'ab-änder-n' }),
    V('r7-aendern-umaendern', 'umändern', ['ändert um', 'änderte um', 'hat umgeändert'], 'переделать', 'to alter',
      ex('Die Schneiderin [[hat]] das Kleid für mich [[umgeändert]].', 'Портниха переделала для меня платье.', 'The dressmaker altered the dress for me.'), { level: 'C1', tr: 'transparent', pd: [0, 'um- = по-другому, заново.', 'um- = change, differently.'], prefix: 'um', sep: 'trennbar', stress: 'úmändern', morph: 'um-änder-n' }),
    N('r7-aendern-veraenderung', 'die', 'Veränderung', 'die Veränderungen', 'изменение, перемена', 'change',
      ex('Nach zehn Jahren brauche ich eine [[Veränderung]].', 'После десяти лет мне нужны перемены.', 'After ten years I need a change.'), { level: 'B1', core: true }),
    W('r7-aendern-veraenderlich', 'adj', 'veränderlich', 'изменчивый, переменный', 'changeable, variable',
      ex('Das Wetter bleibt [[veränderlich]].', 'Погода останется переменчивой.', 'The weather will remain changeable.'), { level: 'C1' }),
    W('r7-aendern-unveraendert', 'adj', 'unverändert', 'неизменный', 'unchanged',
      ex('Der Zustand des Patienten ist [[unverändert]].', 'Состояние пациента без изменений.', 'The patient’s condition is unchanged.'), { level: 'B2', core: true })
  ]);

  R('stören', 'мешать', 'to disturb',
    ['Слабый глагол: stört — störte — hat gestört. Stören может быть и «мне не нравится»: Das stört mich. Verstört — потрясённый, ungestört — без помех.',
     'Weak verb: stört — störte — hat gestört. Stören can also mean “to bother”: Das stört mich. Verstört means distraught, ungestört undisturbed.'], [
    V('r7-stoeren-stoeren', 'stören', ['stört', 'störte', 'hat gestört'], 'мешать, беспокоить', 'to disturb, to bother',
      ex('[[Stört]] es Sie, wenn ich das Fenster aufmache?', 'Вам не помешает, если я открою окно?', 'Would it bother you if I opened the window?'), { base: true, level: 'B1' }),
    V('r7-stoeren-verstoeren', 'verstören', ['verstört', 'verstörte', 'hat verstört'], 'потрясти, выбить из колеи', 'to unsettle, to distress',
      ex('Die Bilder [[verstörten]] viele Zuschauer.', 'Эти кадры потрясли многих зрителей.', 'The pictures distressed many viewers.'), { level: 'C1', core: true, tr: 'transparent', prefix: 'ver', sep: 'untrennbar', stress: 'verstö́ren', morph: 'ver-stör-en' }),
    W('r7-stoeren-gestoert', 'adj', 'gestört', 'нарушенный, испорченный; с помехами', 'disturbed, disrupted; troubled',
      ex('Das Verhältnis zu seinem Vater ist [[gestört]].', 'У него испорчены отношения с отцом.', 'His relationship with his father is troubled.'), { level: 'B2' }),
    W('r7-stoeren-ungestoert', 'adj', 'ungestört', 'спокойный, без помех', 'undisturbed',
      ex('Hier können wir [[ungestört]] reden.', 'Здесь мы можем поговорить без помех.', 'We can talk here undisturbed.'), { level: 'B2', core: true }),
    N('r7-stoeren-stoerenfried', 'der', 'Störenfried', 'die Störenfriede', 'нарушитель спокойствия', 'troublemaker',
      ex('In jeder Klasse gibt es einen [[Störenfried]].', 'В каждом классе есть свой нарушитель спокойствия.', 'There’s a troublemaker in every class.'), { level: 'C1', core: true }),
    N('r7-stoeren-zerstoerung', 'die', 'Zerstörung', 'die Zerstörungen', 'разрушение', 'destruction',
      ex('Nach dem Sturm sah man überall [[Zerstörung]].', 'После бури повсюду были разрушения.', 'After the storm there was destruction everywhere.'), { level: 'B2', core: true })
  ]);

  R('blicken', 'смотреть, бросать взгляд', 'to look, to glance',
    ['Слабый глагол: blickt — blickte — hat geblickt. Книжнее, чем schauen. Durchblicken — разбираться, понимать, überblicken — охватить взглядом, der Einblick — представление, «взгляд внутрь».',
     'Weak verb: blickt — blickte — hat geblickt. More literary than schauen. Durchblicken is to get the picture, überblicken to survey, der Einblick an insight.'], [
    V('r7-blicken-blicken', 'blicken', ['blickt', 'blickte', 'hat geblickt'], 'смотреть, взглянуть', 'to look, to glance',
      ex('Sie [[blickte]] schweigend aus dem Fenster.', 'Она молча смотрела в окно.', 'She looked out of the window in silence.'), { base: true, level: 'B2' }),
    V('r7-blicken-durchblicken', 'durchblicken', ['blickt durch', 'blickte durch', 'hat durchgeblickt'], 'разбираться, понимать', 'to get the picture, to follow',
      ex('Bei dem Tarifsystem [[blickt]] niemand mehr [[durch]].', 'В этой системе тарифов уже никто не разбирается.', 'Nobody can make sense of the fare system any more.'), { level: 'B2', core: true, tr: 'figurative', pd: [1, 'durch- = насквозь.', 'durch- = through.'], prefix: 'durch', sep: 'trennbar', stress: 'dúrchblicken', morph: 'durch-blick-en', note: ['Разговорное.', 'Informal.'] }),
    V('r7-blicken-ueberblicken', 'überblicken', ['überblickt', 'überblickte', 'hat überblickt'], 'охватить взглядом, оценить', 'to have a view of; to assess',
      ex('Die Folgen sind noch nicht zu [[überblicken]].', 'Последствия пока трудно оценить.', 'The consequences cannot be assessed yet.'), { level: 'C1', core: true, tr: 'transparent', prefix: 'über', sep: 'untrennbar', stress: 'überblícken', morph: 'über-blick-en' }),
    V('r7-blicken-zurueckblicken', 'zurückblicken', ['blickt zurück', 'blickte zurück', 'hat zurückgeblickt'], 'оглядываться назад', 'to look back',
      ex('Er [[blickt]] auf eine lange Karriere [[zurück]].', 'За плечами у него долгая карьера.', 'He looks back on a long career.'), { level: 'B2', tr: 'transparent', prefix: 'zurück', sep: 'trennbar', stress: 'zurǘckblicken', morph: 'zurück-blick-en' }),
    N('r7-blicken-blick', 'der', 'Blick', 'die Blicke', 'взгляд; вид', 'look, glance; view',
      ex('Vom Balkon hat man einen herrlichen [[Blick]] auf den See.', 'С балкона открывается чудесный вид на озеро.', 'The balcony has a wonderful view of the lake.'), { level: 'B1', core: true }),
    N('r7-blicken-ueberblick', 'der', 'Überblick', 'die Überblicke', 'общее представление, обзор', 'overview',
      ex('Ich habe völlig den [[Überblick]] verloren.', 'Я совершенно запутался.', 'I’ve completely lost track.'), { level: 'B2', core: true }),
    N('r7-blicken-einblick', 'der', 'Einblick', 'die Einblicke', 'представление (изнутри), знакомство', 'insight',
      ex('Das Praktikum gab mir einen [[Einblick]] in den Klinikalltag.', 'Практика дала мне представление о буднях клиники.', 'The placement gave me an insight into everyday hospital life.'), { level: 'B2', core: true }),
    N('r7-blicken-anblick', 'der', 'Anblick', 'die Anblicke', 'вид, зрелище', 'sight',
      ex('Beim [[Anblick]] des Buffets vergaß sie ihre Diät.', 'При виде шведского стола она забыла о диете.', 'At the sight of the buffet she forgot her diet.'), { level: 'B2', core: true })
  ]);

  R('sterben', 'умирать', 'to die',
    ['Сильный глагол: stirbt — starb — ist gestorben. An etwas sterben — умереть от чего-либо. Absterben — отмирать, versterben — официально «скончаться».',
     'Strong verb: stirbt — starb — ist gestorben. An etwas sterben is to die of something. Absterben is said of plants and tissue, versterben is a formal word for passing away.'], [
    E('b1-health-sterben', { level: 'B1', base: true }),
    V('r7-sterben-absterben', 'absterben', ['stirbt ab', 'starb ab', 'ist abgestorben'], 'отмирать, засыхать; онеметь', 'to die off; to go numb',
      ex('Bei der Kälte [[sterben]] mir die Finger [[ab]].', 'На таком холоде у меня немеют пальцы.', 'My fingers go numb in this cold.'), { level: 'C1', core: true, tr: 'transparent', prefix: 'ab', sep: 'trennbar', stress: 'ábsterben', morph: 'ab-sterb-en' }),
    V('r7-sterben-versterben', 'versterben', ['verstirbt', 'verstarb', 'ist verstorben'], 'скончаться (офиц.)', 'to pass away',
      ex('Der Künstler [[verstarb]] nach kurzer Krankheit.', 'Художник скончался после непродолжительной болезни.', 'The artist passed away after a short illness.'), { level: 'C1', core: true, tr: 'transparent', prefix: 'ver', sep: 'untrennbar', stress: 'verstérben', morph: 'ver-sterb-en' }),
    W('r7-sterben-sterblich', 'adj', 'sterblich', 'смертный', 'mortal',
      ex('Auch Genies sind [[sterblich]].', 'Гении тоже смертны.', 'Even geniuses are mortal.'), { level: 'C1', core: true }),
    W('r7-sterben-unsterblich', 'adj', 'unsterblich', 'бессмертный', 'immortal',
      ex('Mit diesem Lied wurde er [[unsterblich]].', 'Эта песня сделала его бессмертным.', 'This song made him immortal.'), { level: 'C1' }),
    N('r7-sterben-verstorbene', 'der', 'Verstorbene', 'die Verstorbenen', 'покойный, умерший', 'the deceased',
      ex('Die Familie des [[Verstorbenen]] bat um Ruhe.', 'Семья покойного попросила не беспокоить её.', 'The family of the deceased asked for privacy.'), { level: 'C1', core: true, note: ['Склоняется как прилагательное: ein Verstorbener.', 'Declined like an adjective: ein Verstorbener.'] }),
    W('r7-sterben-sterbenskrank', 'adj', 'sterbenskrank', 'смертельно больной', 'terminally ill',
      ex('Er pflegte seine [[sterbenskranke]] Mutter bis zuletzt.', 'Он до последнего ухаживал за смертельно больной матерью.', 'He cared for his terminally ill mother to the end.'), { level: 'C1' }),
    W('r7-sterben-sterbenslangweilig', 'adj', 'sterbenslangweilig', 'смертельно скучный', 'deadly boring',
      ex('Der Vortrag war [[sterbenslangweilig]].', 'Доклад был смертельно скучным.', 'The lecture was deadly boring.'), { level: 'B2' })
  ]);

  R('streiten', 'спорить, ссориться', 'to argue, to quarrel',
    ['Сильный глагол: streitet — stritt — hat gestritten. Sich streiten — ссориться друг с другом, bestreiten — оспаривать, umstritten — спорный.',
     'Strong verb: streitet — stritt — hat gestritten. Sich streiten is to quarrel with each other, bestreiten to dispute, umstritten means controversial.'], [
    E('b1-people-streiten', { level: 'B1', base: true }),
    W('r7-streiten-strittig', 'adj', 'strittig', 'спорный, нерешённый', 'disputed, contentious',
      ex('Zwei Punkte sind noch [[strittig]].', 'Два пункта пока остаются спорными.', 'Two points are still in dispute.'), { level: 'C1', core: true }),
    W('r7-streiten-unbestritten', 'adj', 'unbestritten', 'бесспорный', 'undisputed',
      ex('Sein Talent ist [[unbestritten]].', 'Его талант бесспорен.', 'His talent is undisputed.'), { level: 'C1', core: true }),
    W('r7-streiten-streitsuechtig', 'adj', 'streitsüchtig', 'склочный, задиристый', 'quarrelsome',
      ex('Betrunken wird er [[streitsüchtig]].', 'Напившись, он становится задиристым.', 'He gets quarrelsome when he’s drunk.'), { level: 'C1' }),
    N('r7-streiten-streitigkeit', 'die', 'Streitigkeit', 'die Streitigkeiten', 'спор, разногласие', 'dispute',
      ex('Die [[Streitigkeiten]] um das Erbe dauern seit Jahren.', 'Споры о наследстве длятся годами.', 'The disputes about the inheritance have been going on for years.'), { level: 'C1', core: true, note: ['Обычно во множественном числе.', 'Usually plural.'] }),
    N('r7-streiten-streitpunkt', 'der', 'Streitpunkt', 'die Streitpunkte', 'предмет спора', 'point of contention',
      ex('Der größte [[Streitpunkt]] ist das Geld.', 'Главный предмет спора — деньги.', 'The main bone of contention is money.'), { level: 'B2' }),
    N('r7-streiten-streitkultur', 'die', 'Streitkultur', '', 'культура спора', 'culture of debate',
      ex('Eine gute [[Streitkultur]] tut jeder Beziehung gut.', 'Умение спорить полезно любым отношениям.', 'Knowing how to argue well is good for any relationship.'), { level: 'C1' }),
    E('w5-bestreiten', { level: 'C1', core: true, tr: 'transparent', prefix: 'be', sep: 'untrennbar', stress: 'bestréiten', morph: 'be-streit-en' }),
    E('w5-umstritten', { level: 'B2', core: true })
  ]);
})();
