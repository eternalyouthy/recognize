/* German WORD FORMATION · more prefixes, suffixes and classical elements (2026-12-23).
 * Explanations ru + en inline (no separate overlay). Etymology only at DWDS / Pfeifer level. */
(function () {
  'use strict';
  function e(de, ru, en) { return { de: de, ru: ru, en: en }; }
  function m(ru, en, ruPrefix, examples) { return { ru: ru, en: en, ruPrefix: ruPrefix, examples: examples }; }

  /* ---------- prefixes ---------- */
  function prefix(id, label, sep, stress, gloss, meanings, match, grammar) {
    GT.registerPrefix({
      id: id, label: label, sep: sep, stress: stress[0], ru: gloss[0], en: gloss[1], meanings: meanings, match: match[0], grammar: grammar[0],
      i18n: { en: { stress: stress[1], matchTitle: 'English & Russian parallels / pitfalls', match: match[1], grammar: grammar[1] } }
    });
    if (GT.PREFIX_PLAN.indexOf(id) < 0) GT.PREFIX_PLAN.push(id);
  }
  prefix('los', 'los-', 'trennbar', ['ударная: LÓSgehen', 'stressed: LÓSgehen'],
    ['начало движения или действия; освобождение от чего-то', 'setting off, starting; getting free of something'],
    [
      m('начало, старт', 'start, departure', 'ПО-, ВЫ-', [e('losgehen', 'отправляться; начинаться', 'to set off; to start'), e('losfahren', 'выезжать, трогаться', 'to drive off, to set off'), e('loslaufen', 'побежать', 'to start running'), e('loslegen', 'взяться за дело', 'to get going')]),
      m('освобождение, избавление', 'letting go, getting rid of', 'ОТ-, ИЗ-', [e('loslassen', 'отпускать', 'to let go'), e('loswerden', 'избавляться от', 'to get rid of')])
    ],
    ['<p><b>Похоже на русское по-:</b> <em>losfahren</em> — «поехать», <em>loslaufen</em> — «побежать». Важен момент старта, а не путь.</p><p><b>Не путать</b> с суффиксом <em>-los</em> («без»): <em>arbeitslos</em> — «безработный».</p>',
      '<p><b>Close to English off:</b> <em>losfahren</em> — to drive off. The focus is on the moment of starting.</p><p><b>Do not confuse</b> with the suffix <em>-los</em> (“-less”): <em>arbeitslos</em> — unemployed.</p>'],
    ['<p><b>Отделяемая:</b> <em>Wir fahren um sieben los.</em></p><p><b>Perfekt:</b> <em>los·ge·fahren</em> (ist), <em>los·ge·lassen</em> (hat).</p><p><b>Разговорное:</b> <em>Was ist los?</em> — «Что случилось?», <em>Los!</em> — «Давай!»</p>',
      '<p><b>Separable:</b> <em>Wir fahren um sieben los.</em></p><p><b>Perfekt:</b> <em>los·ge·fahren</em> (ist), <em>los·ge·lassen</em> (hat).</p><p><b>Colloquial:</b> <em>Was ist los?</em> — What’s going on? <em>Los!</em> — Go on!</p>']);
  prefix('weg', 'weg-', 'trennbar', ['ударная: WÉGwerfen', 'stressed: WÉGwerfen'],
    ['прочь, долой; исчезновение', 'away, off; disappearance'],
    [
      m('прочь от места', 'away from a place', 'У-', [e('weggehen', 'уходить', 'to go away, to leave'), e('wegfahren', 'уезжать', 'to go away, to drive off'), e('weglaufen', 'убегать', 'to run away')]),
      m('убрать, избавиться', 'remove, dispose of', 'ВЫ-, У-', [e('wegwerfen', 'выбрасывать', 'to throw away'), e('wegnehmen', 'отнимать', 'to take away'), e('weglassen', 'пропускать, опускать', 'to leave out')])
    ],
    ['<p><b>Совпадает:</b> weg- ≈ <em>у-</em> с глаголами движения (<em>weglaufen</em> — «убежать»).</p><p><b>Произношение:</b> приставка и наречие <em>weg</em> — с кратким [ɛ]: [vɛk]; существительное <em>der Weg</em> — с долгим [eː]: [veːk].</p>',
      '<p><b>Matches English away:</b> <em>weglaufen</em> — to run away, <em>wegwerfen</em> — to throw away.</p><p><b>Pronunciation:</b> the prefix and adverb <em>weg</em> have a short vowel [vɛk]; the noun <em>der Weg</em> (way) has a long one [veːk].</p>'],
    ['<p><b>Отделяемая:</b> <em>Wirf das bitte nicht weg!</em></p><p><b>Perfekt:</b> <em>weg·ge·worfen</em>, <em>weg·ge·gangen</em> (ist).</p>',
      '<p><b>Separable:</b> <em>Wirf das bitte nicht weg!</em></p><p><b>Perfekt:</b> <em>weg·ge·worfen</em>, <em>weg·ge·gangen</em> (ist).</p>']);
  prefix('zurück', 'zurück-', 'trennbar', ['ударение на втором слоге: zuRÜCKkommen', 'stress on the second syllable: zuRÜCKkommen'],
    ['назад, обратно; в ответ', 'back; in return'],
    [
      m('назад, в исходное место', 'back to the starting point', 'ВОЗ-', [e('zurückkommen', 'возвращаться', 'to come back'), e('zurückgeben', 'возвращать', 'to give back'), e('zurückfahren', 'ехать обратно', 'to drive back')]),
      m('в ответ', 'in return', 'ПЕРЕ-, ОТ-', [e('zurückrufen', 'перезванивать', 'to call back'), e('zurückschreiben', 'отвечать письменно', 'to write back')]),
      m('отступление, сдержанность (переносно)', 'withdrawal, restraint (figurative)', 'ОТ-, С-', [e('zurücktreten', 'уйти в отставку', 'to resign'), e('zurückhalten', 'сдерживать', 'to hold back')])
    ],
    ['<p><b>Прозрачная приставка:</b> почти всегда «назад / обратно / в ответ».</p><p><b>Не путать</b> с <em>wieder-</em> («снова»): <em>zurückkommen</em> — вернуться, <em>wiederkommen</em> — прийти ещё раз.</p>',
      '<p><b>Transparent:</b> almost always English <em>back</em>.</p><p><b>Do not confuse</b> with <em>wieder-</em> (“again”): <em>zurückkommen</em> — to come back, <em>wiederkommen</em> — to come again.</p>'],
    ['<p><b>Отделяемая:</b> <em>Ich rufe dich später zurück.</em></p><p><b>Perfekt:</b> <em>zurück·ge·rufen</em>, <em>zurück·ge·kommen</em> (ist).</p><p><b>zu-инфинитив:</b> <em>zurückzukommen</em>.</p>',
      '<p><b>Separable:</b> <em>Ich rufe dich später zurück.</em></p><p><b>Perfekt:</b> <em>zurück·ge·rufen</em>, <em>zurück·ge·kommen</em> (ist).</p><p><b>zu-infinitive:</b> <em>zurückzukommen</em>.</p>']);
  prefix('zusammen', 'zusammen-', 'trennbar', ['ударение на втором слоге: zuSÁMmenfassen', 'stress on the second syllable: zuSÁMmenfassen'],
    ['вместе, воедино; разрушение, обвал', 'together, into one; collapse'],
    [
      m('вместе, соединить', 'together, join', 'С-, СО-', [e('zusammenarbeiten', 'сотрудничать', 'to work together'), e('zusammenfassen', 'обобщать, резюмировать', 'to summarise'), e('zusammenwohnen', 'жить вместе', 'to live together'), e('zusammenhängen', 'быть связанным', 'to be connected')]),
      m('обвал; столкновение', 'collapse; collision', 'ОБ-, С-', [e('zusammenbrechen', 'рухнуть; упасть без сил', 'to collapse'), e('zusammenstoßen', 'столкнуться', 'to collide')])
    ],
    ['<p><b>Совпадает:</b> ≈ <em>со-</em> (<em>zusammenarbeiten</em> — «сотрудничать»).</p><p><b>Слитно или раздельно?</b> <em>zusammenarbeiten</em> (сотрудничать) — слитно; <em>zusammen singen</em> (петь вместе, одновременно) — раздельно.</p>',
      '<p><b>Similar to co- / together:</b> <em>zusammenarbeiten</em> — to cooperate.</p><p><b>One word or two?</b> <em>zusammenarbeiten</em> (cooperate) is one word; <em>zusammen singen</em> (sing at the same time) is two.</p>'],
    ['<p><b>Отделяемая:</b> <em>Wir arbeiten seit Jahren zusammen.</em></p><p><b>Perfekt:</b> <em>zusammen·ge·arbeitet</em>.</p><p><b>Существительные:</b> <em>die Zusammenarbeit, die Zusammenfassung, der Zusammenhang</em>.</p>',
      '<p><b>Separable:</b> <em>Wir arbeiten seit Jahren zusammen.</em></p><p><b>Perfekt:</b> <em>zusammen·ge·arbeitet</em>.</p><p><b>Nouns:</b> <em>die Zusammenarbeit, die Zusammenfassung, der Zusammenhang</em>.</p>']);
  prefix('unter', 'unter-', 'trennbar / untrennbar', ['чаще безударная неотд. unterSCHRÉIben · ударная отд. ÚNtergehen', 'usually unstressed, inseparable: unterSCHRÉIben · stressed, separable: ÚNtergehen'],
    ['под-; прерывание; различие; недостаточно', 'under-, sub-; interruption; distinction; too little'],
    [
      m('под чем-то, поддержка (часто переносно)', 'under, support (often figurative)', 'ПОД-', [e('unterschreiben', 'подписывать', 'to sign'), e('unterstützen', 'поддерживать', 'to support'), e('unterstreichen', 'подчёркивать', 'to underline')]),
      m('прерывание, пресечение', 'interruption', 'ПРЕ-, ПЕРЕ-', [e('unterbrechen', 'прерывать, перебивать', 'to interrupt'), e('unterlassen', 'не делать, воздерживаться', 'to refrain from')]),
      m('между, различие, общение', 'between, distinction, exchange', 'РАЗ-', [e('unterscheiden', 'различать', 'to distinguish'), e('sich unterhalten', 'беседовать', 'to talk, to chat')]),
      m('отделяемая: вниз, под', 'separable: down, below', 'ЗА-, ПОД-', [e('untergehen', 'тонуть; заходить (о солнце)', 'to sink; to set (of the sun)'), e('unterbringen', 'размещать', 'to accommodate')])
    ],
    ['<p><b>Совпадает с под-:</b> <em>unterschreiben</em> — «подписать», <em>unterstreichen</em> — «подчеркнуть», <em>unterdrücken</em> — «подавлять».</p><p><b>Не совпадает:</b> <em>unternehmen</em> — «предпринимать», <em>unterrichten</em> — «преподавать».</p>',
      '<p><b>Sometimes matches under-:</b> <em>unterstreichen</em> — to underline, <em>unterschätzen</em> — to underestimate.</p><p><b>No match:</b> <em>unternehmen</em> is “to undertake, do something”; <em>unterrichten</em> — to teach.</p>'],
    ['<p><b>Чаще неотделяемая:</b> Perfekt без ge-: <em>unterschrieben, unterbrochen, unterstützt</em>. <em>Bitte unterschreiben Sie hier.</em></p><p><b>Отделяемая в прямом значении:</b> <em>Die Sonne geht unter.</em> — <em>ist untergegangen</em>.</p>',
      '<p><b>Usually inseparable:</b> Perfekt without ge-: <em>unterschrieben, unterbrochen, unterstützt</em>. <em>Bitte unterschreiben Sie hier.</em></p><p><b>Separable in the literal sense:</b> <em>Die Sonne geht unter.</em> — <em>ist untergegangen</em>.</p>']);
  prefix('wieder', 'wieder-', 'trennbar (wiederholen: untrennbar)', ['ударная: WÍEdersehen · но wiederHÓlen (повторять)', 'stressed: WÍEdersehen · but wiederHÓlen (to repeat)'],
    ['снова, опять; возврат к прежнему состоянию', 'again; back to the former state'],
    [
      m('снова, ещё раз', 'again', 'ПЕРЕ-, С-', [e('wiedersehen', 'увидеться снова', 'to see again'), e('wiederkommen', 'прийти ещё раз', 'to come again'), e('wiederholen', 'повторять (неотд.)', 'to repeat (insep.)')]),
      m('восстановление', 'restoring', 'ВОС-', [e('wiederherstellen', 'восстанавливать', 'to restore'), e('wiedergeben', 'воспроизводить, передавать', 'to reproduce, to convey'), e('wiederverwenden', 'использовать повторно', 'to reuse')])
    ],
    ['<p><b>wieder ≠ wider:</b> <em>wieder</em> — «снова», <em>wider</em> — «против»: <em>wiederholen</em> (повторять), но <em>widersprechen</em> (возражать). Звучат одинаково.</p>',
      '<p><b>Like English re-:</b> <em>wiederverwenden</em> — to reuse. <b>wieder ≠ wider:</b> <em>wieder</em> — again, <em>wider</em> — against: <em>wiederholen</em> (repeat) but <em>widersprechen</em> (contradict). They sound the same.</p>'],
    ['<p><b>Обычно отделяемая:</b> <em>Wann sehen wir uns wieder?</em> — <em>wieder·ge·sehen</em>.</p><p><b>Важное исключение:</b> <em>wiederHÓlen</em> неотделяемый: <em>Ich wiederhole die Frage. Ich habe sie wiederholt.</em></p>',
      '<p><b>Usually separable:</b> <em>Wann sehen wir uns wieder?</em> — <em>wieder·ge·sehen</em>.</p><p><b>Key exception:</b> <em>wiederHÓlen</em> is inseparable: <em>Ich wiederhole die Frage. Ich habe sie wiederholt.</em></p>']);
  prefix('hin', 'hin-', 'trennbar', ['ударная: HÍNfahren', 'stressed: HÍNfahren'],
    ['туда, от говорящего к цели', 'there, away from the speaker towards a goal'],
    [
      m('движение туда', 'movement towards a place', 'ТУДА', [e('hinfahren', 'ехать туда', 'to go there, to drive there'), e('hingehen', 'идти туда', 'to go there'), e('hinfallen', 'упасть', 'to fall down')]),
      m('положить, поставить, указать', 'put down, point to', 'ПО-, У-', [e('hinlegen', 'положить', 'to lay down'), e('sich hinsetzen', 'сесть', 'to sit down'), e('hinweisen', 'указывать (auf + Akk.)', 'to point out (auf + acc.)')])
    ],
    ['<p>В русском направление «сюда / туда» часто не выражено, поэтому hin- и her- легко забыть. <b>hin</b> — от меня, <b>her</b> — ко мне.</p><p>Билет туда и обратно: <em>hin und zurück</em>; ходить взад-вперёд: <em>hin und her</em>.</p>',
      '<p>English usually leaves the direction out (“go in”). <b>hin</b> — away from me, <b>her</b> — towards me.</p><p>A return ticket: <em>hin und zurück</em>; back and forth: <em>hin und her</em>.</p>'],
    ['<p><b>Отделяемая:</b> <em>Ich gehe morgen hin.</em></p><p><b>С предлогом:</b> <em>hinein, hinaus, hinauf, hinunter, hinüber</em>; в разговоре всё сводится к <em>r-</em>: <em>rein, raus, rauf, runter, rüber</em>.</p>',
      '<p><b>Separable:</b> <em>Ich gehe morgen hin.</em></p><p><b>With a preposition:</b> <em>hinein, hinaus, hinauf, hinunter, hinüber</em>; in speech all become <em>r-</em>: <em>rein, raus, rauf, runter, rüber</em>.</p>']);
  prefix('her', 'her-', 'trennbar', ['ударная: HÉRkommen', 'stressed: HÉRkommen'],
    ['сюда, к говорящему; происхождение, изготовление', 'here, towards the speaker; origin, making'],
    [
      m('движение сюда', 'movement towards the speaker', 'СЮДА, ПОДО-', [e('herkommen', 'подойти сюда; быть родом', 'to come here; to come from'), e('hergeben', 'отдать, дать сюда', 'to hand over'), e('herbringen', 'принести сюда', 'to bring here')]),
      m('изготовление, происхождение', 'making, deriving', 'ИЗ-, ВЫ-', [e('herstellen', 'производить', 'to manufacture'), e('herleiten', 'выводить (из чего-либо)', 'to derive')])
    ],
    ['<p><em>Woher kommst du?</em> = <em>Wo kommst du her?</em> — «Откуда ты?»</p><p><em>die Herkunft</em> (происхождение), <em>der Hersteller</em> (производитель) хранят ту же приставку.</p>',
      '<p><em>Woher kommst du?</em> = <em>Wo kommst du her?</em> — Where are you from?</p><p><em>die Herkunft</em> (origin) and <em>der Hersteller</em> (manufacturer) contain the same prefix.</p>'],
    ['<p><b>Отделяемая:</b> <em>Komm bitte mal her!</em></p><p><b>С предлогом:</b> <em>herein, heraus, herauf, herunter</em>: <em>Herein!</em> — «Войдите!»</p><p><b>О времени:</b> <em>Das ist lange her.</em> — «Это было давно».</p>',
      '<p><b>Separable:</b> <em>Komm bitte mal her!</em></p><p><b>With a preposition:</b> <em>herein, heraus, herauf, herunter</em>: <em>Herein!</em> — Come in!</p><p><b>About time:</b> <em>Das ist lange her.</em> — That was a long time ago.</p>']);
  prefix('fest', 'fest-', 'trennbar', ['ударная: FÉSTstellen', 'stressed: FÉSTstellen'],
    ['крепко, неподвижно; окончательно установить', 'firmly, in place; establish for good'],
    [
      m('закрепить, удержать', 'fix, hold on', 'ЗА-, У-', [e('festhalten', 'держать; зафиксировать', 'to hold on to; to record'), e('festnehmen', 'задержать, арестовать', 'to arrest'), e('feststecken', 'застрять', 'to be stuck')]),
      m('установить, определить', 'establish, determine', 'У-, ОПРЕ-', [e('feststellen', 'установить, заметить', 'to notice, to establish'), e('festlegen', 'определить, закрепить (правила)', 'to set, to lay down'), e('feststehen', 'быть решённым', 'to be settled')])
    ],
    ['<p>Исходное слово — прилагательное <em>fest</em> («крепкий, твёрдый»). Не путать с существительным <em>das Fest</em> («праздник»).</p>',
      '<p>The source is the adjective <em>fest</em> (firm, solid) — related to English <em>fast</em> in <em>hold fast</em>. Not to be confused with <em>das Fest</em> (celebration).</p>'],
    ['<p><b>Отделяемая:</b> <em>Ich stelle fest, dass …</em></p><p><b>Perfekt:</b> <em>fest·ge·stellt</em>, <em>fest·ge·halten</em>.</p>',
      '<p><b>Separable:</b> <em>Ich stelle fest, dass …</em></p><p><b>Perfekt:</b> <em>fest·ge·stellt</em>, <em>fest·ge·halten</em>.</p>']);
  prefix('weiter', 'weiter-', 'trennbar', ['ударная: WÉIterarbeiten', 'stressed: WÉIterarbeiten'],
    ['продолжать; передавать дальше', 'to go on; to pass on'],
    [
      m('продолжать делать', 'continue doing', 'ПРОДОЛЖАТЬ', [e('weiterarbeiten', 'продолжать работать', 'to keep working'), e('weitermachen', 'продолжать', 'to carry on'), e('weiterlesen', 'читать дальше', 'to read on')]),
      m('передать следующему', 'pass on', 'ПЕРЕ-', [e('weitergeben', 'передавать', 'to pass on'), e('weiterleiten', 'пересылать (письмо)', 'to forward')])
    ],
    ['<p>Очень продуктивна: почти к любому глаголу действия можно приставить <em>weiter-</em>. По-русски — «продолжать + глагол».</p>',
      '<p>Very productive: added to almost any action verb. English: <em>keep doing</em>, <em>go on doing</em>.</p>'],
    ['<p><b>Отделяемая:</b> <em>Sie arbeitet trotz der Schmerzen weiter.</em></p><p><b>Не путать:</b> <em>weiter gehen</em> (идти дальше, чем кто-то) — раздельно, <em>weitergehen</em> (продолжать идти) — слитно.</p>',
      '<p><b>Separable:</b> <em>Sie arbeitet trotz der Schmerzen weiter.</em></p><p><b>Careful:</b> <em>weiter gehen</em> (go further than someone) is two words, <em>weitergehen</em> (go on walking) is one.</p>']);
  prefix('bei', 'bei-', 'trennbar', ['ударная: BÉItragen', 'stressed: BÉItragen'],
    ['добавление, присоединение, помощь', 'adding, joining, helping'],
    [
      m('внести, присоединиться', 'contribute, join', 'В-, ПРИ-', [e('beitragen', 'вносить вклад (zu)', 'to contribute (to)'), e('beitreten', 'вступать (в клуб; Dat.)', 'to join (a club; dat.)'), e('beifügen', 'прилагать (документ)', 'to enclose')]),
      m('помочь, научить', 'help, teach', 'НА-, ПО-', [e('beibringen', 'научить (кого — Dat.)', 'to teach (sb — dat.)'), e('beistehen', 'поддержать, помочь (Dat.)', 'to stand by (dat.)')])
    ],
    ['<p>Часто ≈ <em>при-</em>: <em>beifügen</em> — «приложить», <em>beitreten</em> — «присоединиться».</p>',
      '<p>Related to English <em>by</em>: <em>beistehen</em> — to stand by someone.</p>'],
    ['<p><b>Отделяемая:</b> <em>Jeder kann etwas beitragen. — Er trägt viel dazu bei.</em></p><p>Многие глаголы требуют <b>Dativ</b>: <em>einem Verein beitreten, einem Freund beistehen</em>.</p>',
      '<p><b>Separable:</b> <em>Jeder kann etwas beitragen. — Er trägt viel dazu bei.</em></p><p>Many take the <b>dative</b>: <em>einem Verein beitreten, einem Freund beistehen</em>.</p>']);
  prefix('un', 'un-', 'Adjektive / Nomen', ['обычно ударная: ÚNgesund', 'usually stressed: ÚNgesund'],
    ['не-, без-: отрицание прилагательных и существительных', 'un-, in-, non-: negates adjectives and nouns'],
    [
      m('отрицание прилагательного', 'negates an adjective', 'НЕ-', [e('unsicher', 'неуверенный; небезопасный', 'unsure; unsafe'), e('unmöglich', 'невозможный', 'impossible'), e('ungesund', 'вредный для здоровья', 'unhealthy'), e('unbekannt', 'неизвестный', 'unknown')]),
      m('противоположность или плохое (существительные)', 'the opposite or something bad (nouns)', 'НЕ-, БЕЗ-', [e('das Unglück', 'несчастье', 'misfortune, accident'), e('die Ungeduld', 'нетерпение', 'impatience'), e('der Unfall', 'несчастный случай, авария', 'accident'), e('der Unsinn', 'чепуха, бессмыслица', 'nonsense')])
    ],
    ['<p><b>Совпадает с не-:</b> <em>unbekannt</em> — «неизвестный».</p><p><b>Не выводится:</b> <em>der Unfall</em> — «авария», а не «не-случай»; <em>unheimlich</em> — «жуткий» или «ужасно, очень».</p>',
      '<p><b>Same origin and meaning as English un-:</b> <em>unbekannt</em> — unknown. But where English has in-/im-, German often has un-: <em>unmöglich</em> — impossible.</p><p><b>Not predictable:</b> <em>der Unfall</em> — accident; <em>unheimlich</em> — eerie, or colloquially “incredibly”.</p>'],
    ['<p><b>С глаголами не работает:</b> их отрицают через <em>nicht</em>: <em>Ich verstehe das nicht.</em></p><p><b>Не у каждого слова:</b> у <em>schnell, alt, groß</em> есть свои антонимы, un- к ним не ставят. Заимствования часто берут <em>in-, a-, ir-</em>: <em>inaktiv, atypisch, irreal</em>.</p>',
      '<p><b>Not used with verbs:</b> they take <em>nicht</em>: <em>Ich verstehe das nicht.</em></p><p><b>Not with every word:</b> <em>schnell, alt, groß</em> have their own opposites. Loanwords often take <em>in-, a-, ir-</em>: <em>inaktiv, atypisch, irreal</em>.</p>']);

  /* ---------- suffixes ---------- */
  function suffix(o) {
    var en = o.en, x = o.ex;
    GT.registerSuffix({
      id: o.id, label: o.label, gender: o.gender, posChange: o.ru.pos, ru: o.ru.gl, en: en.gl,
      pattern: o.ru.pattern, spelling: o.ru.spelling, exceptions: o.ru.exceptions, limitations: o.ru.limitations, productivity: o.ru.productivity,
      examples: o.examples,
      exercise: { question: x.ru[0], answer: x.ru[1], options: [x.ru[1]].concat(x.ru[2]), explain: x.ru[3],
        i18n: { en: { question: x.en[0], answer: x.en[1], options: [x.en[1]].concat(x.en[2]), explain: x.en[3] } } },
      i18n: { en: { gender: o.gender, posChange: en.pos, pattern: en.pattern, spelling: en.spelling, exceptions: en.exceptions, limitations: en.limitations, productivity: en.productivity } }
    });
  }
  suffix({ id: 'sam', label: '-sam', gender: '—',
    ru: { gl: 'склонный к чему-то, обладающий свойством', pos: 'глагол / существительное → прилагательное', pattern: 'основа + -sam', spelling: 'Основа обычно не меняется: wirken → wirksam, Rat → ratsam.', exceptions: 'langsam («медленный») и gemeinsam («общий, вместе») сегодня воспринимаются как цельные слова.', limitations: 'Не путайте с -bar: heilbar — «излечимый» (что можно сделать), heilsam — «целебный» (что действует).', productivity: 'Малопродуктивен: новых слов почти нет, учите готовые.' },
    en: { gl: 'tending to, having a quality (cognate with English -some)', pos: 'verb / noun → adjective', pattern: 'stem + -sam', spelling: 'The stem usually stays the same: wirken → wirksam, Rat → ratsam.', exceptions: 'langsam (slow) and gemeinsam (joint, together) are felt as whole words today.', limitations: 'Do not confuse with -bar: heilbar — curable (can be done), heilsam — healing (has an effect).', productivity: 'Hardly productive: learn the existing words.' },
    examples: [e('wirksam', 'действенный, эффективный (от wirken)', 'effective (from wirken)'), e('einsam', 'одинокий', 'lonely'), e('sparsam', 'экономный (от sparen)', 'thrifty (from sparen)'), e('aufmerksam', 'внимательный (от aufmerken)', 'attentive (from aufmerken)')],
    ex: { ru: ['Чем heilsam отличается от heilbar?', 'heilsam — целебный, heilbar — излечимый', ['это полные синонимы', 'heilsam — больной, heilbar — здоровый', 'heilsam — излечимый, heilbar — целебный'], '-bar = «можно сделать» (излечить), -sam = «обладает свойством» (лечит).'],
      en: ['How does heilsam differ from heilbar?', 'heilsam — healing, heilbar — curable', ['they are full synonyms', 'heilsam — ill, heilbar — healthy', 'heilsam — curable, heilbar — healing'], '-bar = “can be done” (cured), -sam = “has the quality” (heals).'] } });
  suffix({ id: 'haft', label: '-haft', gender: '—',
    ru: { gl: 'похожий на, имеющий признак', pos: 'существительное → прилагательное', pattern: 'существительное + -haft', spelling: 'Обычно без соединительного звука: der Fehler → fehlerhaft, das Gewissen → gewissenhaft. Но: der Held → heldenhaft.', exceptions: 'Не путайте с die Haft («арест, заключение»): die Untersuchungshaft — «следственный арест».', limitations: 'Близко к -lich, но сильнее подчёркивает сходство: kindlich — «детский, непосредственный», kindhaft — «как у ребёнка» (редко).', productivity: 'Умеренно продуктивен; существительные к нему — на -igkeit: die Gewissenhaftigkeit.' },
    en: { gl: '-like, having the feature of', pos: 'noun → adjective', pattern: 'noun + -haft', spelling: 'Usually no linking sound: der Fehler → fehlerhaft, das Gewissen → gewissenhaft. But: der Held → heldenhaft.', exceptions: 'Do not confuse with die Haft (custody): die Untersuchungshaft — pre-trial detention.', limitations: 'Close to -lich, but stresses similarity: kindlich — childlike, kindhaft — like a child’s (rare).', productivity: 'Moderately productive; its nouns end in -igkeit: die Gewissenhaftigkeit.' },
    examples: [e('fehlerhaft', 'ошибочный, с дефектом', 'faulty'), e('gewissenhaft', 'добросовестный', 'conscientious'), e('dauerhaft', 'длительный, постоянный', 'lasting, permanent'), e('lebhaft', 'оживлённый', 'lively')],
    ex: { ru: ['Что значит fehlerhaft?', 'с ошибками, дефектный', ['безошибочный', 'боящийся ошибок', 'исправимый'], '-haft указывает на наличие признака: Fehler + haft = «с ошибками». «Без ошибок» — fehlerfrei / fehlerlos.'],
      en: ['What does fehlerhaft mean?', 'faulty, containing errors', ['flawless', 'afraid of mistakes', 'correctable'], '-haft shows that the feature is present: Fehler + haft = with errors. “Without errors” — fehlerfrei / fehlerlos.'] } });
  suffix({ id: 'voll', label: '-voll', gender: '—',
    ru: { gl: 'полный чего-то', pos: 'существительное → прилагательное', pattern: 'существительное (+ -s- / -en-) + -voll', spelling: 'Часто с соединительным -s-: eindruck-s-voll. В verständnisvoll и liebevoll его нет: -s и -e принадлежат основе (Verständnis, Liebe).', exceptions: 'Образное: geschmackvoll — «со вкусом», а не «вкусный» (это lecker, schmackhaft).', limitations: 'Антоним часто на -los: sinnvoll — sinnlos, humorvoll — humorlos.', productivity: 'Продуктивен в письменной речи и в отзывах.' },
    en: { gl: 'full of (like English -ful)', pos: 'noun → adjective', pattern: 'noun (+ -s- / -en-) + -voll', spelling: 'Often with a linking -s-: eindruck-s-voll; liebevoll has none (the -e belongs to Liebe).', exceptions: 'Figurative: geschmackvoll — tasteful, not “tasty” (that is lecker, schmackhaft).', limitations: 'The opposite is often in -los: sinnvoll — sinnlos, humorvoll — humorlos.', productivity: 'Productive in written style and reviews.' },
    examples: [e('sinnvoll', 'разумный, имеющий смысл', 'sensible, meaningful'), e('verständnisvoll', 'понимающий', 'understanding'), e('liebevoll', 'любящий, заботливый', 'loving, caring'), e('eindrucksvoll', 'впечатляющий', 'impressive')],
    ex: { ru: ['Антоним к sinnvoll:', 'sinnlos', ['sinnbar', 'sinnhaft', 'unsinnvoll'], 'Пара -voll / -los: «со смыслом» — «без смысла».'],
      en: ['The opposite of sinnvoll:', 'sinnlos', ['sinnbar', 'sinnhaft', 'unsinnvoll'], 'The pair -voll / -los: “with sense” — “without sense”.'] } });
  suffix({ id: 'frei', label: '-frei', gender: '—',
    ru: { gl: 'без чего-то (нежелательного), свободный от', pos: 'существительное → прилагательное', pattern: 'существительное (+ -s- / -en-) + -frei', spelling: 'alkoholfrei, zuckerfrei; с соединительным: vorurteilsfrei.', exceptions: 'gebührenfrei и kostenfrei = «бесплатно».', limitations: '-los часто просто констатирует отсутствие (arbeitslos), -frei подчёркивает, что это хорошо (fehlerfrei, schmerzfrei).', productivity: 'Очень продуктивен, особенно на упаковках и в рекламе.' },
    en: { gl: '-free: without something (unwanted)', pos: 'noun → adjective', pattern: 'noun (+ -s- / -en-) + -frei', spelling: 'alkoholfrei, zuckerfrei; with a linking sound: vorurteilsfrei.', exceptions: 'gebührenfrei and kostenfrei both mean “free of charge”.', limitations: '-los often just states absence (arbeitslos), -frei presents it as a good thing (fehlerfrei, schmerzfrei).', productivity: 'Very productive, especially on packaging and in advertising.' },
    examples: [e('alkoholfrei', 'безалкогольный', 'alcohol-free'), e('barrierefrei', 'безбарьерный, доступный', 'accessible, step-free'), e('kostenfrei', 'бесплатный', 'free of charge'), e('schmerzfrei', 'безболезненный, без боли', 'pain-free')],
    ex: { ru: ['Какое слово звучит положительно?', 'fehlerfrei', ['arbeitslos', 'hoffnungslos', 'ratlos'], '-frei подчёркивает: хорошо, что этого нет.'],
      en: ['Which word sounds positive?', 'fehlerfrei', ['arbeitslos', 'hoffnungslos', 'ratlos'], '-frei suggests that the absence is welcome.'] } });
  suffix({ id: 'tum', label: '-tum', gender: 'das',
    ru: { gl: 'состояние, институт, общность', pos: 'существительное / прилагательное → существительное (обычно das)', pattern: 'основа + -tum (мн. ч.: -tümer)', spelling: 'Во множественном — умляут: das Eigentum (без мн. ч.), der Reichtum → die Reichtümer.', exceptions: 'Два слова мужского рода: der Reichtum и der Irrtum.', limitations: 'Не путайте das Altertum (древность, эпоха) и das Alter (возраст).', productivity: 'Малопродуктивен; часто о религиях и эпохах: das Christentum, das Judentum.' },
    en: { gl: 'state, institution, community (cognate with -dom)', pos: 'noun / adjective → noun (usually das)', pattern: 'stem + -tum (plural: -tümer)', spelling: 'The plural takes an umlaut: der Reichtum → die Reichtümer.', exceptions: 'Two masculine words: der Reichtum and der Irrtum.', limitations: 'Do not confuse das Altertum (antiquity) with das Alter (age).', productivity: 'Hardly productive; common for religions and eras: das Christentum, das Judentum.' },
    examples: [e('das Eigentum', 'собственность', 'property'), e('das Wachstum', 'рост', 'growth'), e('der Irrtum', 'заблуждение, ошибка', 'error, mistake'), e('der Reichtum', 'богатство', 'wealth')],
    ex: { ru: ['Какие слова на -tum мужского рода?', 'der Reichtum, der Irrtum', ['das Eigentum, das Wachstum', 'все слова на -tum', 'только названия религий'], 'Почти все на -tum — das, но der Reichtum и der Irrtum — исключения.'],
      en: ['Which -tum nouns are masculine?', 'der Reichtum, der Irrtum', ['das Eigentum, das Wachstum', 'all -tum nouns', 'only names of religions'], 'Almost all -tum nouns are das; der Reichtum and der Irrtum are the exceptions.'] } });
  suffix({ id: 'ling', label: '-ling', gender: 'der',
    ru: { gl: 'человек (часто по признаку или роли)', pos: 'глагол / прилагательное → существительное (всегда der)', pattern: 'основа + -ling (мн. ч.: -linge)', spelling: 'Часто с умляутом: die Flucht → der Flüchtling, das Haupt → der Häuptling.', exceptions: 'Не о людях: der Schmetterling («бабочка»), der Frühling («весна»), der Pfifferling («лисичка»).', limitations: 'Оттенок может быть уничижительным (der Feigling — «трус»). Вместо der Lehrling официально — der / die Auszubildende, вместо der Flüchtling часто — der / die Geflüchtete.', productivity: 'Малопродуктивен.' },
    en: { gl: 'a person (often by a feature or role)', pos: 'verb / adjective → noun (always der)', pattern: 'stem + -ling (plural: -linge)', spelling: 'Often with an umlaut: die Flucht → der Flüchtling, das Haupt → der Häuptling.', exceptions: 'Not people: der Schmetterling (butterfly), der Frühling (spring), der Pfifferling (chanterelle).', limitations: 'It can sound belittling (der Feigling — coward). Officially der / die Auszubildende replaces der Lehrling, and many prefer der / die Geflüchtete to der Flüchtling.', productivity: 'Hardly productive.' },
    examples: [e('der Lehrling', 'ученик (на производстве)', 'apprentice'), e('der Flüchtling', 'беженец', 'refugee'), e('der Zwilling', 'близнец', 'twin'), e('der Feigling', 'трус', 'coward')],
    ex: { ru: ['Какой артикль у слов на -ling?', 'всегда der', ['всегда das', 'всегда die', 'зависит от пола человека'], 'Все слова на -ling мужского рода, даже если речь о женщине: Sie ist der neue Lehrling.'],
      en: ['Which article do -ling nouns take?', 'always der', ['always das', 'always die', 'it depends on the person’s sex'], 'All -ling nouns are masculine, even for a woman: Sie ist der neue Lehrling.'] } });
  suffix({ id: 'in', label: '-in', gender: 'die',
    ru: { gl: 'женский род профессий и ролей', pos: 'существительное (м. р.) → существительное (всегда die)', pattern: 'слово на der + -in (мн. ч.: -innen)', spelling: 'Удвоение n во мн. ч.: die Lehrerin → die Lehrerinnen. Часто умляут: der Arzt → die Ärztin, der Koch → die Köchin. Конечное -e выпадает: der Kollege → die Kollegin.', exceptions: 'Слова на -in из латыни и техники — не сюда: das Benzin, der Termin, das Vitamin.', limitations: 'У субстантивированных прилагательных -in нет: die Angestellte, die Bekannte.', productivity: 'Продуктивен всегда. В объявлениях пишут die Lehrer*innen, Lehrer:innen или Lehrerinnen und Lehrer.' },
    en: { gl: 'the feminine form for jobs and roles', pos: 'masculine noun → noun (always die)', pattern: 'der-noun + -in (plural: -innen)', spelling: 'Double n in the plural: die Lehrerin → die Lehrerinnen. Often an umlaut: der Arzt → die Ärztin, der Koch → die Köchin. A final -e drops out: der Kollege → die Kollegin.', exceptions: 'Latin or technical words in -in do not belong here: das Benzin, der Termin, das Vitamin.', limitations: 'Nominalised adjectives take no -in: die Angestellte, die Bekannte.', productivity: 'Always productive. Job adverts write Lehrer*innen, Lehrer:innen or Lehrerinnen und Lehrer.' },
    examples: [e('die Lehrerin', 'учительница', '(female) teacher'), e('die Ärztin', 'врач (женщина)', '(female) doctor'), e('die Kollegin', 'коллега (женщина)', '(female) colleague'), e('die Freundin', 'подруга', '(female) friend, girlfriend')],
    ex: { ru: ['Множественное число от die Kollegin:', 'die Kolleginnen', ['die Kolleginen', 'die Kollegins', 'die Kollegen'], '-in → -innen, с двойным n.'],
      en: ['The plural of die Kollegin:', 'die Kolleginnen', ['die Kolleginen', 'die Kollegins', 'die Kollegen'], '-in → -innen, with a double n.'] } });
  suffix({ id: 'erei', label: '-erei / -ei', gender: 'die',
    ru: { gl: 'мастерская, отрасль; надоедливое повторение', pos: 'глагол / существительное → существительное (всегда die)', pattern: 'основа + -(er)ei (мн. ч.: -eien)', spelling: 'Ударение на последнем слоге: die BäckeRÉI, die PolizÉI.', exceptions: 'die Polizei, die Partei, die Türkei — тоже die, но это не мастерские и не действия.', limitations: 'От глаголов часто с раздражением: die Fragerei — «вечные расспросы», die Warterei — «бесконечное ожидание».', productivity: 'В разговорной речи очень продуктивен для жалоб.' },
    en: { gl: 'workshop, trade; annoying repetition', pos: 'verb / noun → noun (always die)', pattern: 'stem + -(er)ei (plural: -eien)', spelling: 'Stress on the last syllable: die BäckeRÉI, die PolizÉI.', exceptions: 'die Polizei, die Partei, die Türkei are also die, but they name neither a workshop nor an activity.', limitations: 'From verbs it often sounds annoyed: die Fragerei — constant questions, die Warterei — endless waiting.', productivity: 'Very productive in everyday speech for complaints.' },
    examples: [e('die Bäckerei', 'пекарня', 'bakery'), e('die Bücherei', 'библиотека', '(public) library'), e('die Schlägerei', 'драка', 'brawl'), e('die Warterei', 'бесконечное ожидание', 'endless waiting')],
    ex: { ru: ['Какой оттенок у „diese ewige Fragerei“?', 'раздражение от повторения', ['похвала любознательности', 'название профессии', 'уменьшительное значение'], '-erei от глагола часто выражает: «опять и опять, надоело».'],
      en: ['What is the tone of “diese ewige Fragerei”?', 'annoyance at repetition', ['praise for curiosity', 'the name of a profession', 'a diminutive'], '-erei from a verb often means “over and over again, I’ve had enough”.'] } });
  suffix({ id: 'weise', label: '-weise', gender: '—',
    ru: { gl: 'как, каким образом; оценка', pos: 'прилагательное / существительное → наречие', pattern: 'прилагательное + -er- + -weise; существительное + -weise', spelling: 'После прилагательных — -erweise: glücklich → glücklicherweise. После существительных — без -er-: der Schritt → schrittweise.', exceptions: 'die Weise — «способ»: auf diese Weise — «таким образом».', limitations: 'Слова на -erweise оценивают всю фразу и не стоят перед существительным. А schrittweise, teilweise бывают и прилагательными: eine schrittweise Lösung.', productivity: 'Очень продуктивен, особенно в текстах уровня B2–C1.' },
    en: { gl: 'in what way; comment on the whole sentence (-ly, -wise)', pos: 'adjective / noun → adverb', pattern: 'adjective + -er- + -weise; noun + -weise', spelling: 'After adjectives -erweise: glücklich → glücklicherweise. After nouns no -er-: der Schritt → schrittweise.', exceptions: 'die Weise — way, manner: auf diese Weise — in this way.', limitations: 'Words in -erweise comment on the whole sentence and cannot stand before a noun. schrittweise and teilweise can also be adjectives: eine schrittweise Lösung.', productivity: 'Very productive, especially in B2–C1 texts.' },
    examples: [e('glücklicherweise', 'к счастью', 'fortunately'), e('normalerweise', 'обычно', 'normally'), e('schrittweise', 'постепенно, шаг за шагом', 'step by step'), e('beispielsweise', 'например', 'for example')],
    ex: { ru: ['«К сожалению / по глупости» от dumm:', 'dummerweise', ['dummweise', 'dummerhaft', 'dummweisen'], 'Прилагательное + -er- + -weise.'],
      en: ['“Stupidly, unfortunately” from dumm:', 'dummerweise', ['dummweise', 'dummerhaft', 'dummweisen'], 'Adjective + -er- + -weise.'] } });
  suffix({ id: 'ment', label: '-ment', gender: 'das',
    ru: { gl: 'результат или средство (заимствованные слова)', pos: 'заимствованные существительные (всегда das)', pattern: 'латинская / французская основа + -ment (мн. ч.: -mente или -ments)', spelling: 'Латинские — мн. ч. -mente (die Dokumente), французские с носовым звуком — -ments (die Abonnements, die Engagements).', exceptions: 'der Moment («мгновение») — мужского рода; но das Moment — «фактор, момент силы».', limitations: 'Только в заимствованиях: к немецким глаголам не приставляется.', productivity: 'Непродуктивен в исконных словах.' },
    en: { gl: 'result or means (loanwords)', pos: 'loan nouns (always das)', pattern: 'Latin / French stem + -ment (plural: -mente or -ments)', spelling: 'Latin words take -mente (die Dokumente), French ones with a nasal vowel -ments (die Abonnements, die Engagements).', exceptions: 'der Moment (moment in time) is masculine; das Moment means “factor; torque”.', limitations: 'Only in loanwords: never added to German verbs.', productivity: 'Not productive with native words.' },
    examples: [e('das Dokument', 'документ', 'document'), e('das Medikament', 'лекарство', 'medicine'), e('das Experiment', 'эксперимент', 'experiment'), e('das Argument', 'аргумент', 'argument')],
    ex: { ru: ['Какой артикль: ___ Medikament?', 'das', ['der', 'die', 'den'], 'Слова на -ment — das (кроме der Moment, der Zement).'],
      en: ['Which article: ___ Medikament?', 'das', ['der', 'die', 'den'], 'Nouns in -ment are das (except der Moment, der Zement).'] } });
  suffix({ id: 'ist', label: '-ist', gender: 'der',
    ru: { gl: 'человек: профессия, взгляды, инструмент', pos: 'заимствованные существительные (der, n-склонение)', pattern: 'основа + -ist (все падежи и мн. ч.: -isten)', spelling: 'Ударение на -íst: der Journalíst, der Touríst. Женская форма: -istin.', exceptions: 'Не всё на -ist сюда: die Frist («срок»), der Mist («навоз, ерунда»).', limitations: 'n-склонение: Ich kenne den Journalisten (не „den Journalist“).', productivity: 'Продуктивен вместе с -ismus: der Tourismus — der Tourist, der Kapitalismus — der Kapitalist.' },
    en: { gl: 'a person: profession, beliefs, instrument (like English -ist)', pos: 'loan nouns (der, n-declension)', pattern: 'stem + -ist (all other cases and plural: -isten)', spelling: 'Stress on -íst: der Journalíst, der Touríst. Feminine: -istin.', exceptions: 'Not everything in -ist belongs here: die Frist (deadline), der Mist (dung; rubbish).', limitations: 'n-declension: Ich kenne den Journalisten (not “den Journalist”).', productivity: 'Productive together with -ismus: der Tourismus — der Tourist, der Kapitalismus — der Kapitalist.' },
    examples: [e('der Journalist', 'журналист', 'journalist'), e('der Polizist', 'полицейский', 'police officer'), e('der Tourist', 'турист', 'tourist'), e('der Spezialist', 'специалист', 'specialist')],
    ex: { ru: ['Как правильно?', 'Ich spreche mit dem Journalisten.', ['Ich spreche mit dem Journalist.', 'Ich spreche mit den Journalist.', 'Ich spreche mit dem Journalistes.'], 'Слова на -ist склоняются по n-склонению: dem / den Journalisten.'],
      en: ['Which is correct?', 'Ich spreche mit dem Journalisten.', ['Ich spreche mit dem Journalist.', 'Ich spreche mit den Journalist.', 'Ich spreche mit dem Journalistes.'], '-ist nouns follow the n-declension: dem / den Journalisten.'] } });
  suffix({ id: 'ismus', label: '-ismus', gender: 'der',
    ru: { gl: 'учение, направление, явление', pos: 'заимствованные существительные (всегда der)', pattern: 'основа + -ismus (мн. ч., если есть: -ismen)', spelling: 'Ударение на -ís-: der Tourísmus, der Realísmus.', exceptions: 'Не всё идеология: der Tourismus, der Mechanismus, der Organismus.', limitations: 'Обычно только ед. число; der Mechanismus → die Mechanismen.', productivity: 'Очень продуктивен в политике, науке и искусстве.' },
    en: { gl: 'doctrine, movement, phenomenon (-ism)', pos: 'loan nouns (always der)', pattern: 'stem + -ismus (plural, if any: -ismen)', spelling: 'Stress on -ís-: der Tourísmus, der Realísmus.', exceptions: 'Not always an ideology: der Tourismus, der Mechanismus, der Organismus.', limitations: 'Usually singular only; der Mechanismus → die Mechanismen.', productivity: 'Very productive in politics, science and art.' },
    examples: [e('der Tourismus', 'туризм', 'tourism'), e('der Kapitalismus', 'капитализм', 'capitalism'), e('der Rassismus', 'расизм', 'racism'), e('der Mechanismus', 'механизм', 'mechanism')],
    ex: { ru: ['Множественное число от der Mechanismus:', 'die Mechanismen', ['die Mechanismusse', 'die Mechanismus', 'die Mechanisms'], '-ismus → -ismen.'],
      en: ['The plural of der Mechanismus:', 'die Mechanismen', ['die Mechanismusse', 'die Mechanismus', 'die Mechanisms'], '-ismus → -ismen.'] } });

  /* ---------- classical elements ---------- */
  function classical(id, label, origin, gl, history, limitations, examples) {
    GT.registerClassical({ id: id, label: label, origin: origin, ru: gl[0], en: gl[1], history: history[0], limitations: limitations[0], examples: examples,
      source: 'DWDS (Pfeifer), Duden Fremdwörterbuch', i18n: { en: { history: history[1], limitations: limitations[1] } } });
  }
  classical('geo', 'geo-', 'Greek', ['земля (греч. gē)', 'earth (Greek gē)'],
    ['От греческого gē («земля»). Самые старые слова — Geografie («описание земли») и Geometrie («измерение земли»).', 'From Greek gē (“earth”). The oldest words are Geografie (“describing the earth”) and Geometrie (“measuring the earth”).'],
    ['Исконное немецкое слово — die Erde: Erdkunde — школьное название географии.', 'The native word is die Erde: Erdkunde is the school name for geography.'],
    [e('die Geografie', 'география', 'geography'), e('die Geologie', 'геология', 'geology'), e('geopolitisch', 'геополитический', 'geopolitical')]);
  classical('hydro', 'hydro- / -hydr-', 'Greek', ['вода (греч. hýdōr)', 'water (Greek hýdōr)'],
    ['От греческого hýdōr («вода»). Работает в химии, медицине и энергетике: Hydrant, dehydriert («обезвоженный»).', 'From Greek hýdōr (“water”). Used in chemistry, medicine and energy: Hydrant, dehydriert (“dehydrated”).'],
    ['В быту — немецкое Wasser-: das Wasserkraftwerk («гидроэлектростанция»), der Wasserstoff («водород»).', 'Everyday German uses Wasser-: das Wasserkraftwerk (hydroelectric plant), der Wasserstoff (hydrogen).'],
    [e('der Hydrant', 'гидрант', 'hydrant'), e('dehydriert', 'обезвоженный', 'dehydrated'), e('die Hydraulik', 'гидравлика', 'hydraulics')]);
  classical('therm', 'therm- / thermo-', 'Greek', ['тепло (греч. thermós «тёплый»)', 'heat (Greek thermós “warm”)'],
    ['От греческого thermós («тёплый»). Слово Therme («термальный источник, купальни») живёт в названиях немецких бань и спа.', 'From Greek thermós (“warm”). Therme (“thermal bath”) is common in the names of German spas.'],
    ['«Тёплый» по-немецки — warm; thermo- только в терминах и названиях приборов.', 'The ordinary word is warm; thermo- appears only in terms and names of devices.'],
    [e('das Thermometer', 'термометр, градусник', 'thermometer'), e('die Therme', 'термы, термальные ванны', 'thermal baths'), e('die Thermoskanne', 'термос', 'vacuum flask')]);
  classical('psych', 'psych-', 'Greek', ['душа, психика (греч. psychḗ)', 'soul, mind (Greek psychḗ)'],
    ['От греческого psychḗ («дыхание, душа»). С XIX века — основа слов о психике.', 'From Greek psychḗ (“breath, soul”). Since the 19th century the basis for words about the mind.'],
    ['Различайте psychisch («психический, душевный») и psychologisch («психологический, относящийся к науке»). В начале слова произносится [psy-].', 'Distinguish psychisch (mental) from psychologisch (psychological, to do with the science). The initial ps- is pronounced.'],
    [e('die Psychologie', 'психология', 'psychology'), e('psychisch', 'психический, душевный', 'mental'), e('die Psychotherapie', 'психотерапия', 'psychotherapy')]);
  classical('phil', 'phil- / -phil', 'Greek', ['любить, склонность (греч. phílos)', 'loving, fond of (Greek phílos)'],
    ['От греческого phílos («друг, любящий»). Philosophie буквально — «любовь к мудрости».', 'From Greek phílos (“friend, loving”). Philosophie literally means “love of wisdom”.'],
    ['Антоним — -phob: frankophil («любящий Францию») — xenophob («враждебный к чужим»).', 'The opposite is -phob: frankophil (fond of France) — xenophob (hostile to foreigners).'],
    [e('die Philosophie', 'философия', 'philosophy'), e('die Philharmonie', 'филармония', 'philharmonic hall / orchestra'), e('bibliophil', 'любящий книги', 'book-loving')]);
  classical('chron', 'chron-', 'Greek', ['время (греч. chrónos)', 'time (Greek chrónos)'],
    ['От греческого chrónos («время»): chronisch — «длящийся долго», synchron — «одновременно».', 'From Greek chrónos (“time”): chronisch — lasting a long time, synchron — at the same time.'],
    ['ch здесь читается как [k]: [ˈkroːnɪʃ]. Но в China, Chemie — [ç] (на юге тоже [k]).', 'ch is pronounced [k] here: [ˈkroːnɪʃ]; in China, Chemie it is [ç] (in the south also [k]).'],
    [e('chronisch', 'хронический', 'chronic'), e('die Chronik', 'хроника', 'chronicle'), e('synchronisieren', 'дублировать (фильм); синхронизировать', 'to dub; to synchronise')]);
  classical('demo', 'demo- / -demie', 'Greek', ['народ (греч. dḗmos)', 'people (Greek dḗmos)'],
    ['От греческого dḗmos («народ»). Demokratie — «власть народа», Epidemie — «то, что распространено среди народа».', 'From Greek dḗmos (“people”). Demokratie — rule by the people; Epidemie — something spread among the people.'],
    ['Разговорное die Demo — сокращение от die Demonstration: это латинское demonstrare («показывать»), не dḗmos.', 'Colloquial die Demo is short for die Demonstration, from Latin demonstrare (“to show”), not from dḗmos.'],
    [e('die Demokratie', 'демократия', 'democracy'), e('die Demografie', 'демография', 'demography'), e('die Epidemie', 'эпидемия', 'epidemic')]);
  classical('mikro', 'mikro- / makro-', 'Greek', ['малый / большой (греч. mikrós / makrós)', 'small / large (Greek mikrós / makrós)'],
    ['От греческих mikrós («малый») и makrós («длинный, большой»). Работают парой: Mikroökonomie — Makroökonomie.', 'From Greek mikrós (“small”) and makrós (“long, large”). They work as a pair: Mikroökonomie — Makroökonomie.'],
    ['das Mikro в разговоре — «микрофон». Пишется слитно: Mikroplastik.', 'In speech das Mikro means “microphone”. Written as one word: Mikroplastik.'],
    [e('das Mikroskop', 'микроскоп', 'microscope'), e('die Mikrowelle', 'микроволновка', 'microwave'), e('die Makroökonomie', 'макроэкономика', 'macroeconomics')]);
  classical('poly', 'poly- / mono-', 'Greek', ['много / один (греч. polýs / mónos)', 'many / one (Greek polýs / mónos)'],
    ['От греческих polýs («многий») и mónos («один, единственный»): polyglott — monoton.', 'From Greek polýs (“many”) and mónos (“single, alone”): polyglott — monoton.'],
    ['Латинские двойники — multi- и uni-: multikulturell, uniform. Немецкие — viel- и ein-: vielsprachig, einfarbig.', 'The Latin counterparts are multi- and uni-: multikulturell, uniform. The German ones are viel- and ein-: vielsprachig, einfarbig.'],
    [e('polyglott', 'владеющий многими языками', 'polyglot'), e('das Monopol', 'монополия', 'monopoly'), e('monoton', 'монотонный', 'monotonous')]);
  classical('spekt', 'spekt / spiz', 'Latin', ['смотреть (лат. specere, spectare)', 'to look (Latin specere, spectare)'],
    ['От латинского specere / spectare («смотреть»): der Aspekt — «взгляд, сторона», die Perspektive — «видеть насквозь».', 'From Latin specere / spectare (“to look”): der Aspekt — “view, side”, die Perspektive — “seeing through”.'],
    ['Значение часто переносное: der Respekt — «уважение», а не «повторный взгляд».', 'The meaning is often figurative: der Respekt is “respect”, not “a second look”.'],
    [e('der Aspekt', 'аспект', 'aspect'), e('die Perspektive', 'перспектива; точка зрения', 'perspective; prospect'), e('inspizieren', 'осматривать, инспектировать', 'to inspect')]);
  classical('duz', 'duz- / dukt', 'Latin', ['вести (лат. ducere)', 'to lead (Latin ducere)'],
    ['От латинского ducere («вести»). Глаголы — на -duzieren, существительные — на -duktion: produzieren → die Produktion.', 'From Latin ducere (“to lead”). Verbs end in -duzieren, nouns in -duktion: produzieren → die Produktion.'],
    ['Глаголы на -ieren без ge- в Perfekt: hat produziert, hat reduziert.', 'Verbs in -ieren take no ge- in the Perfekt: hat produziert, hat reduziert.'],
    [e('produzieren', 'производить', 'to produce'), e('reduzieren', 'сокращать, уменьшать', 'to reduce'), e('das Produkt', 'продукт, изделие', 'product')]);
  classical('miss', 'mitt- / miss', 'Latin', ['посылать (лат. mittere, missum)', 'to send (Latin mittere, missum)'],
    ['От латинского mittere («посылать»): die Emission — «выпуск, выброс», der Kompromiss — от compromittere («обещать друг другу»).', 'From Latin mittere (“to send”): die Emission — release, der Kompromiss — from compromittere (“to promise mutually”).'],
    ['Не путать с немецкой приставкой miss- («неверно»): das Missverständnis сюда не относится.', 'Do not confuse with the German prefix miss- (“wrongly”): das Missverständnis does not belong here.'],
    [e('die Emission', 'выброс, эмиссия', 'emission'), e('die Kommission', 'комиссия', 'commission, committee'), e('der Kompromiss', 'компромисс', 'compromise')]);
})();
