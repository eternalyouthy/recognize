/* English words for C1: every C1 topic brought up to about 50 cards. Original examples; ids are permanent. */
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

  GT.register({ tab: 'words', topic: 'c1_argumentation', items: [
    N('en:w8:straw-man', 'straw man', 'straw men', 'C1', 'подмена тезиса, «соломенное чучело»', 'das Strohmann-Argument',
      ex('That’s a [[straw man]]: nobody said we should ban cars.', 'Это подмена тезиса: никто не предлагал запретить машины.', 'Das ist ein Strohmann-Argument: Niemand hat gesagt, dass wir Autos verbieten sollen.')),
    V('en:w8:cherry-pick', 'cherry-pick', ['cherry-picks', 'cherry-picked', 'cherry-picked'], 'C1', 'выбирать только выгодные факты', 'sich die Rosinen herauspicken',
      ex('The report [[cherry-picks]] the figures that suit it.', 'Отчёт берёт только те цифры, которые ему выгодны.', 'Der Bericht pickt sich die Zahlen heraus, die ihm passen.')),
    N('en:w8:anecdotal-evidence', 'anecdotal evidence', '', 'C1', 'данные из отдельных случаев', 'die anekdotische Evidenz, die Einzelfallberichte',
      ex('There’s plenty of [[anecdotal evidence]] but no proper study.', 'Историй «из жизни» много, а нормального исследования нет.', 'Es gibt jede Menge Einzelfallberichte, aber keine richtige Studie.')),
    V('en:w8:hold-water', 'hold water', ['holds water', 'held water', 'held water'], 'C1', 'быть логичным, выдерживать критику', 'stichhaltig sein',
      ex('His excuse just doesn’t [[hold water]].', 'Его оправдание просто не выдерживает критики.', 'Seine Ausrede ist einfach nicht stichhaltig.')),
    W('en:w8:tenuous', 'adj', 'tenuous', 'C1', 'слабый, шаткий (о связи, доводе)', 'dürftig, schwach',
      ex('The link between the two cases is [[tenuous]] at best.', 'Связь между этими делами в лучшем случае шаткая.', 'Der Zusammenhang zwischen den beiden Fällen ist bestenfalls dürftig.')),
    N('en:w8:devils-advocate', 'devil’s advocate', '', 'C1', 'адвокат дьявола', 'der Advocatus Diaboli',
      ex('Let me play [[devil’s advocate]] for a moment.', 'Позвольте мне на минуту побыть адвокатом дьявола.', 'Lassen Sie mich kurz den Advocatus Diaboli spielen.')),
    N('en:w8:foregone-conclusion', 'foregone conclusion', 'foregone conclusions', 'C1', 'предрешённый исход', 'die ausgemachte Sache',
      ex('The result was a [[foregone conclusion]].', 'Исход был предрешён.', 'Das Ergebnis stand von vornherein fest.')),
    V('en:w8:oversimplify', 'oversimplify', ['oversimplifies', 'oversimplified', 'oversimplified'], 'C1', 'чрезмерно упрощать', 'zu stark vereinfachen',
      ex('I’m [[oversimplifying]], but that’s the basic idea.', 'Я сильно упрощаю, но суть такая.', 'Ich vereinfache stark, aber das ist die Grundidee.')),
    N('en:w8:moot-point', 'moot point', 'moot points', 'C1', 'спорный вопрос', 'die strittige Frage',
      ex('Whether it would have helped is a [[moot point]].', 'Помогло ли бы это — вопрос спорный.', 'Ob es geholfen hätte, ist strittig.')),
    V('en:w8:discredit', 'discredit', ['discredits', 'discredited', 'discredited'], 'C1', 'дискредитировать, подорвать доверие', 'in Misskredit bringen, diskreditieren',
      ex('The theory was [[discredited]] decades ago.', 'Эту теорию опровергли ещё десятилетия назад.', 'Die Theorie gilt seit Jahrzehnten als widerlegt.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_society', items: [
    N('en:w8:ageing-population', 'ageing population', 'ageing populations', 'C1', 'стареющее население', 'die alternde Bevölkerung',
      ex('Japan has a rapidly [[ageing population]].', 'Население Японии быстро стареет.', 'Japan hat eine rasch alternde Bevölkerung.')),
    N('en:w8:social-fabric', 'social fabric', '', 'C1', 'общественная ткань, структура общества', 'das soziale Gefüge',
      ex('The closure of the mine tore the [[social fabric]] of the town.', 'Закрытие шахты разорвало общественные связи города.', 'Die Schließung der Zeche zerriss das soziale Gefüge der Stadt.')),
    N('en:w8:safety-net', 'safety net', 'safety nets', 'C1', 'система социальной защиты; страховка', 'das soziale Netz, das Sicherheitsnetz',
      ex('Without a [[safety net]], one illness can ruin a family.', 'Без социальной защиты одна болезнь может разорить семью.', 'Ohne soziales Netz kann eine einzige Krankheit eine Familie ruinieren.')),
    N('en:w8:ageism', 'ageism', '', 'C1', 'дискриминация по возрасту', 'die Altersdiskriminierung',
      ex('Rejecting her because she’s sixty is pure [[ageism]].', 'Отказать ей из-за того, что ей шестьдесят, — чистая дискриминация по возрасту.', 'Sie abzulehnen, weil sie sechzig ist, ist reine Altersdiskriminierung.')),
    N('en:w8:generation-gap', 'generation gap', 'generation gaps', 'C1', 'разрыв между поколениями', 'die Kluft zwischen den Generationen',
      ex('Music has never closed the [[generation gap]] in our house.', 'Музыка так и не сократила разрыв между поколениями в нашем доме.', 'Musik hat die Kluft zwischen den Generationen bei uns zu Hause nie geschlossen.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_emotions', items: [
    W('en:w8:bittersweet', 'adj', 'bittersweet', 'C1', 'горько-сладкий, радостный и грустный', 'bittersüß',
      ex('Leaving school was a [[bittersweet]] moment.', 'Окончание школы было и радостным, и грустным.', 'Der Schulabschluss war ein bittersüßer Moment.')),
    W('en:w8:apprehensive', 'adj', 'apprehensive', 'C1', 'встревоженный, полный опасений', 'besorgt, bang',
      ex('I was a little [[apprehensive]] about meeting his parents.', 'Я немного волновалась перед встречей с его родителями.', 'Mir war ein wenig bang davor, seine Eltern kennenzulernen.')),
    W('en:w8:exasperated', 'adj', 'exasperated', 'C1', 'раздражённый до предела', 'entnervt',
      ex('“For the tenth time, no!” said his [[exasperated]] mother.', '«Десятый раз говорю: нет!» — сказала его вконец раздражённая мать.', '„Zum zehnten Mal: nein!“, sagte seine entnervte Mutter.')),
    W('en:w8:mortified', 'adj', 'mortified', 'C1', 'готовый сгореть со стыда', 'zutiefst beschämt',
      ex('I was [[mortified]] when my phone rang during the funeral.', 'Я чуть не сгорел со стыда, когда на похоронах у меня зазвонил телефон.', 'Ich wäre am liebsten im Boden versunken, als bei der Beerdigung mein Handy klingelte.')),
    W('en:w8:indignant', 'adj', 'indignant', 'C1', 'возмущённый', 'empört',
      ex('He wrote an [[indignant]] letter to the council.', 'Он написал возмущённое письмо в муниципалитет.', 'Er schrieb einen empörten Brief an die Gemeinde.')),
    W('en:w8:disheartened', 'adj', 'disheartened', 'C1', 'павший духом', 'entmutigt',
      ex('Don’t be [[disheartened]] if it doesn’t work first time.', 'Не падай духом, если не получится с первого раза.', 'Lass dich nicht entmutigen, wenn es nicht auf Anhieb klappt.')),
    W('en:w8:disgruntled', 'adj', 'disgruntled', 'C1', 'недовольный, обиженный', 'verärgert, unzufrieden',
      ex('A [[disgruntled]] employee leaked the documents.', 'Документы слил недовольный сотрудник.', 'Ein verärgerter Mitarbeiter hat die Dokumente durchgestochen.')),
    W('en:w8:sheepish', 'adj', 'sheepish', 'C1', 'смущённый, виноватый', 'verlegen, betreten',
      ex('He gave me a [[sheepish]] grin and handed back the keys.', 'Он виновато улыбнулся и вернул ключи.', 'Er grinste verlegen und gab mir die Schlüssel zurück.')),
    W('en:w8:unfazed', 'adj', 'unfazed', 'C1', 'невозмутимый, не смутившийся', 'unbeeindruckt',
      ex('She seemed completely [[unfazed]] by the criticism.', 'Критика её, казалось, нисколько не смутила.', 'Die Kritik schien sie völlig unbeeindruckt zu lassen.')),
    N('en:w8:pang', 'pang', 'pangs', 'C1', 'укол (вины, ревности), щемящее чувство', 'der Stich (Gefühl)',
      ex('He felt a [[pang]] of guilt when he saw her face.', 'Увидев её лицо, он почувствовал укол вины.', 'Als er ihr Gesicht sah, versetzte ihm das schlechte Gewissen einen Stich.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_economy', items: [
    N('en:w8:fiscal-policy', 'fiscal policy', 'fiscal policies', 'C1', 'бюджетно-налоговая политика', 'die Fiskalpolitik',
      ex('Raising VAT is a question of [[fiscal policy]].', 'Повышение НДС — вопрос бюджетно-налоговой политики.', 'Eine Erhöhung der Mehrwertsteuer ist eine Frage der Fiskalpolitik.')),
    N('en:w8:national-debt', 'national debt', 'national debts', 'C1', 'государственный долг', 'die Staatsverschuldung',
      ex('The [[national debt]] has reached record levels.', 'Государственный долг достиг рекордного уровня.', 'Die Staatsverschuldung hat einen Rekordstand erreicht.')),
    N('en:w8:trade-deficit', 'trade deficit', 'trade deficits', 'C1', 'торговый дефицит', 'das Handelsdefizit',
      ex('The country’s [[trade deficit]] widened last year.', 'В прошлом году торговый дефицит страны вырос.', 'Das Handelsdefizit des Landes ist im letzten Jahr gewachsen.')),
    N('en:w8:economies-of-scale', 'economies of scale', 'economies of scale', 'C1', 'экономия от масштаба', 'die Skaleneffekte',
      ex('Thanks to [[economies of scale]], big chains can sell more cheaply.', 'Благодаря эффекту масштаба крупные сети могут продавать дешевле.', 'Dank Skaleneffekten können große Ketten billiger verkaufen.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w8:stagnation', 'stagnation', '', 'C1', 'застой, стагнация', 'die Stagnation',
      ex('After a decade of [[stagnation]], wages are rising again.', 'После десяти лет застоя зарплаты снова растут.', 'Nach einem Jahrzehnt der Stagnation steigen die Löhne wieder.')),
    N('en:w8:emerging-market', 'emerging market', 'emerging markets', 'C1', 'развивающийся рынок', 'der Schwellenmarkt, das Schwellenland',
      ex('The brand makes most of its money in [[emerging markets]].', 'Больше всего бренд зарабатывает на развивающихся рынках.', 'Das meiste Geld verdient die Marke in Schwellenländern.')),
    V('en:w8:rebound', 'rebound', ['rebounds', 'rebounded', 'rebounded'], 'C1', 'восстановиться, снова вырасти', 'sich erholen',
      ex('The housing market [[rebounded]] faster than expected.', 'Рынок жилья восстановился быстрее, чем ожидали.', 'Der Wohnungsmarkt erholte sich schneller als erwartet.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_science', items: [
    V('en:w8:pinpoint', 'pinpoint', ['pinpoints', 'pinpointed', 'pinpointed'], 'C1', 'точно определить', 'genau bestimmen',
      ex('Scientists have [[pinpointed]] the gene responsible.', 'Учёные точно определили ген, который за это отвечает.', 'Forschende haben das verantwortliche Gen genau bestimmt.')),
    W('en:w8:inherent', 'adj', 'inherent', 'C1', 'присущий, неотъемлемый', 'innewohnend, immanent',
      ex('There are risks [[inherent]] in any experiment on humans.', 'Любому эксперименту на людях присущи риски.', 'Jedes Experiment am Menschen birgt zwangsläufig Risiken.')),
    N('en:w8:serendipity', 'serendipity', '', 'C1', 'счастливая случайность', 'der glückliche Zufall',
      ex('Penicillin was discovered through [[serendipity]].', 'Пенициллин открыли благодаря счастливой случайности.', 'Penicillin wurde durch einen glücklichen Zufall entdeckt.')),
    N('en:w8:longitudinal-study', 'longitudinal study', 'longitudinal studies', 'C1', 'лонгитюдное (многолетнее) исследование', 'die Längsschnittstudie',
      ex('A [[longitudinal study]] followed the same children for thirty years.', 'В ходе многолетнего исследования за одними и теми же детьми наблюдали тридцать лет.', 'Eine Längsschnittstudie begleitete dieselben Kinder über dreißig Jahre.')),
    N('en:w8:research-grant', 'research grant', 'research grants', 'C1', 'исследовательский грант', 'das Forschungsstipendium, die Fördermittel',
      ex('Half her time goes on applying for [[research grants]].', 'Половину времени она тратит на заявки на гранты.', 'Die Hälfte ihrer Zeit verbringt sie mit Anträgen auf Fördermittel.')),
    W('en:w8:double-blind', 'adj', 'double-blind', 'C1', 'двойной слепой (об исследовании)', 'doppelblind',
      ex('A [[double-blind]] trial helps to reduce bias.', 'Двойное слепое испытание помогает снизить риск предвзятости.', 'Eine Doppelblindstudie hilft, Verzerrungen zu verringern.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_language', items: [
    N('en:w8:figure-of-speech', 'figure of speech', 'figures of speech', 'C1', 'образное выражение, фигура речи', 'die Redewendung, die Redefigur',
      ex('I’m not really starving. It’s just a [[figure of speech]].', 'Я не умираю с голоду в прямом смысле, это просто образное выражение.', 'Ich verhungere nicht wirklich, das sagt man nur so.')),
    N('en:w8:loanword', 'loanword', 'loanwords', 'C1', 'заимствованное слово', 'das Lehnwort',
      ex('“Kindergarten” is a [[loanword]] from German.', '«Kindergarten» — заимствование из немецкого.', '„Kindergarten“ ist im Englischen ein Lehnwort aus dem Deutschen.')),
    V('en:w8:mispronounce', 'mispronounce', ['mispronounces', 'mispronounced', 'mispronounced'], 'C1', 'неправильно произносить', 'falsch aussprechen',
      ex('Everyone [[mispronounces]] my surname.', 'Мою фамилию все произносят неправильно.', 'Alle sprechen meinen Nachnamen falsch aus.')),
    N('en:w8:tongue-twister', 'tongue-twister', 'tongue-twisters', 'C1', 'скороговорка', 'der Zungenbrecher',
      ex('The teacher made us repeat a [[tongue-twister]] ten times.', 'Учитель заставил нас десять раз повторить скороговорку.', 'Der Lehrer ließ uns zehnmal einen Zungenbrecher wiederholen.')),
    N('en:w8:filler-word', 'filler word', 'filler words', 'C1', 'слово-паразит', 'das Füllwort',
      ex('“Like” is her favourite [[filler word]].', '«Типа» — её любимое слово-паразит.', '„Like“ ist ihr liebstes Füllwort.')),
    W('en:w8:derogatory', 'adj', 'derogatory', 'C1', 'пренебрежительный, уничижительный', 'abwertend',
      ex('That word used to be neutral, but now it’s [[derogatory]].', 'Раньше это слово было нейтральным, а теперь оно уничижительное.', 'Früher war das Wort neutral, heute ist es abwertend.')),
    N('en:w8:rhetorical-question', 'rhetorical question', 'rhetorical questions', 'C1', 'риторический вопрос', 'die rhetorische Frage',
      ex('Don’t answer that. It was a [[rhetorical question]].', 'Не отвечай, это был риторический вопрос.', 'Antworte nicht, das war eine rhetorische Frage.')),
    N('en:w8:false-friend', 'false friend', 'false friends', 'C1', 'ложный друг переводчика', 'der falsche Freund',
      ex('“Gift” is a [[false friend]]: in German it means poison.', '«Gift» — ложный друг переводчика: по-немецки это «яд».', '„Gift“ ist ein falscher Freund: Im Deutschen bedeutet es „poison“.')),
    V('en:w8:rephrase', 'rephrase', ['rephrases', 'rephrased', 'rephrased'], 'C1', 'перефразировать', 'umformulieren',
      ex('Let me [[rephrase]] the question.', 'Позвольте мне сформулировать вопрос иначе.', 'Lassen Sie mich die Frage anders formulieren.')),
    N('en:w8:gibberish', 'gibberish', '', 'C1', 'тарабарщина', 'das Kauderwelsch',
      ex('The translation was complete [[gibberish]].', 'Перевод оказался полной тарабарщиной.', 'Die Übersetzung war völliges Kauderwelsch.')),
    W('en:w8:tongue-tied', 'adj', 'tongue-tied', 'C1', 'онемевший от смущения', 'sprachlos (vor Verlegenheit)',
      ex('He gets [[tongue-tied]] whenever she speaks to him.', 'Стоит ей с ним заговорить, как у него отнимается язык.', 'Sobald sie ihn anspricht, bringt er kein Wort heraus.')),
    W('en:w8:get-across', 'phrasal verb', 'get across', 'C1', 'донести (мысль)', 'vermitteln, verständlich machen',
      ex('I tried to [[get]] the idea [[across]] with a drawing.', 'Я попытался донести идею с помощью рисунка.', 'Ich habe versucht, die Idee mit einer Zeichnung zu vermitteln.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_verbs', items: [
    V('en:w8:hamper', 'hamper', ['hampers', 'hampered', 'hampered'], 'C1', 'мешать, затруднять', 'behindern, erschweren',
      ex('Heavy snow [[hampered]] the rescue work.', 'Сильный снег затруднял спасательные работы.', 'Starker Schneefall behinderte die Rettungsarbeiten.')),
    V('en:w8:underpin', 'underpin', ['underpins', 'underpinned', 'underpinned'], 'C1', 'лежать в основе, подкреплять', 'untermauern, zugrunde liegen',
      ex('Decades of research [[underpin]] these guidelines.', 'В основе этих рекомендаций лежат десятилетия исследований.', 'Diesen Leitlinien liegen Jahrzehnte der Forschung zugrunde.')),
    V('en:w8:hone', 'hone', ['hones', 'honed', 'honed'], 'C1', 'оттачивать', 'verfeinern, schleifen',
      ex('She [[honed]] her skills in tiny clubs.', 'Она оттачивала мастерство в крошечных клубах.', 'Ihr Können hat sie in winzigen Clubs verfeinert.')),
    V('en:w8:relinquish', 'relinquish', ['relinquishes', 'relinquished', 'relinquished'], 'C1', 'отказаться, уступить (власть, право)', 'aufgeben, abtreten',
      ex('He refused to [[relinquish]] control of the company.', 'Он отказался уступить контроль над фирмой.', 'Er weigerte sich, die Kontrolle über die Firma abzugeben.')),
    V('en:w8:reiterate', 'reiterate', ['reiterates', 'reiterated', 'reiterated'], 'C1', 'повторить ещё раз (для убедительности)', '(nachdrücklich) wiederholen',
      ex('The minister [[reiterated]] that taxes would not go up.', 'Министр ещё раз повторил, что налоги не вырастут.', 'Der Minister betonte erneut, dass die Steuern nicht steigen würden.')),
    V('en:w8:thwart', 'thwart', ['thwarts', 'thwarted', 'thwarted'], 'C1', 'сорвать, помешать (планам)', 'vereiteln',
      ex('Bad weather [[thwarted]] their plans.', 'Плохая погода сорвала их планы.', 'Schlechtes Wetter vereitelte ihre Pläne.')),
    V('en:w8:discern', 'discern', ['discerns', 'discerned', 'discerned'], 'C1', 'различать, распознавать', 'erkennen, ausmachen',
      ex('It was hard to [[discern]] any difference between the two copies.', 'Между двумя копиями трудно было разглядеть какую-либо разницу.', 'Es war schwer, zwischen den beiden Kopien einen Unterschied zu erkennen.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_mind', items: [
    N('en:w8:second-thoughts', 'second thoughts', 'second thoughts', 'C1', 'сомнения, желание передумать', 'die Bedenken, die Zweifel',
      ex('She had [[second thoughts]] and cancelled the wedding.', 'Она передумала и отменила свадьбу.', 'Ihr kamen Zweifel, und sie sagte die Hochzeit ab.'), ['Брит. «on second thoughts» — «если подумать».', 'Brit. „on second thoughts“ = „wenn ich es mir recht überlege“.']),
    V('en:w8:daydream', 'daydream', ['daydreams', 'daydreamed', 'daydreamed'], 'C1', 'мечтать, витать в облаках', '(mit offenen Augen) träumen',
      ex('Stop [[daydreaming]] and finish your homework.', 'Хватит витать в облаках, доделывай уроки.', 'Hör auf zu träumen und mach deine Hausaufgaben fertig.')),
    N('en:w8:photographic-memory', 'photographic memory', 'photographic memories', 'C1', 'фотографическая память', 'das fotografische Gedächtnis',
      ex('She must have a [[photographic memory]] for faces.', 'На лица у неё, наверное, фотографическая память.', 'Für Gesichter muss sie ein fotografisches Gedächtnis haben.')),
    W('en:w8:mull-over', 'phrasal verb', 'mull over', 'C1', 'обдумывать', 'gründlich überdenken',
      ex('Give me a few days to [[mull]] it [[over]].', 'Дай мне несколько дней всё обдумать.', 'Gib mir ein paar Tage, um darüber nachzudenken.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_politics', items: [
    N('en:w8:checks-and-balances', 'checks and balances', 'checks and balances', 'C1', 'система сдержек и противовесов', 'die gegenseitige Kontrolle der Gewalten',
      ex('The constitution contains a system of [[checks and balances]].', 'Конституция предусматривает систему сдержек и противовесов.', 'Die Verfassung sieht ein System gegenseitiger Kontrolle der Gewalten vor.'), ['Только во множественном числе.', 'Nur im Plural.']),
    N('en:w8:vote-of-no-confidence', 'vote of no confidence', 'votes of no confidence', 'C1', 'вотум недоверия', 'das Misstrauensvotum',
      ex('The government survived the [[vote of no confidence]] by three votes.', 'Правительство пережило голосование о недоверии с перевесом в три голоса.', 'Die Regierung überstand das Misstrauensvotum mit drei Stimmen Vorsprung.')),
    N('en:w8:lobbyist', 'lobbyist', 'lobbyists', 'C1', 'лоббист', 'der Lobbyist',
      ex('[[Lobbyists]] outnumber politicians in the building.', 'Лоббистов в этом здании больше, чем политиков.', 'In dem Gebäude gibt es mehr Lobbyisten als Politiker.')),
    N('en:w8:propaganda', 'propaganda', '', 'C1', 'пропаганда', 'die Propaganda',
      ex('The film was pure [[propaganda]].', 'Фильм был чистой пропагандой.', 'Der Film war reine Propaganda.')),
    W('en:w8:authoritarian', 'adj', 'authoritarian', 'C1', 'авторитарный', 'autoritär',
      ex('The country has become more [[authoritarian]] in recent years.', 'За последние годы страна стала более авторитарной.', 'Das Land ist in den letzten Jahren autoritärer geworden.')),
    N('en:w8:coup', 'coup', 'coups', 'C1', 'государственный переворот', 'der Putsch',
      ex('The army seized power in a [[coup]].', 'Армия захватила власть в результате переворота.', 'Die Armee riss durch einen Putsch die Macht an sich.')),
    N('en:w8:spin-doctor', 'spin doctor', 'spin doctors', 'C1', 'политтехнолог, пиарщик (разг.)', 'der Spindoctor, der Imageberater (ugs.)',
      ex('The [[spin doctors]] called the defeat “a learning opportunity”.', 'Политтехнологи назвали поражение «возможностью чему-то научиться».', 'Die Spindoctors nannten die Niederlage „eine Chance, daraus zu lernen“.')),
    N('en:w8:incumbent', 'incumbent', 'incumbents', 'C1', 'действующий (президент, депутат и т. п.), занимающий должность', 'der Amtsinhaber',
      ex('The [[incumbent]] lost by a narrow margin.', 'Действующий глава проиграл с небольшим отрывом.', 'Der Amtsinhaber verlor knapp.')),
    N('en:w8:snap-election', 'snap election', 'snap elections', 'C1', 'досрочные выборы', 'die vorgezogene Neuwahl',
      ex('The prime minister called a [[snap election]] for June.', 'Премьер назначил досрочные выборы на июнь.', 'Der Premierminister setzte für Juni vorgezogene Neuwahlen an.')),
    N('en:w8:exit-poll', 'exit poll', 'exit polls', 'C1', 'опрос на выходе с участка, экзитпол', 'die Wählernachbefragung',
      ex('According to the [[exit poll]], it’s too close to call.', 'По данным экзитпола, исход непредсказуем.', 'Laut Wählernachbefragung ist der Ausgang völlig offen.')),
    V('en:w8:repeal', 'repeal', ['repeals', 'repealed', 'repealed'], 'C1', 'отменить (закон)', 'aufheben (Gesetz)',
      ex('Parliament voted to [[repeal]] the law.', 'Парламент проголосовал за отмену закона.', 'Das Parlament stimmte dafür, das Gesetz aufzuheben.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_arts', items: [
    N('en:w8:rave-review', 'rave review', 'rave reviews', 'C1', 'восторженная рецензия', 'die begeisterte Kritik',
      ex('The play opened to [[rave reviews]].', 'Премьеру спектакля встретили восторженными рецензиями.', 'Das Stück erhielt nach der Premiere begeisterte Kritiken.')),
    W('en:w8:scathing', 'adj', 'scathing', 'C1', 'уничтожающий, язвительный', 'vernichtend',
      ex('One critic wrote a [[scathing]] review of the exhibition.', 'Один критик написал уничтожающую рецензию на выставку.', 'Ein Kritiker verriss die Ausstellung in einer vernichtenden Rezension.')),
    N('en:w8:subplot', 'subplot', 'subplots', 'C1', 'побочная сюжетная линия', 'die Nebenhandlung',
      ex('The love story is only a [[subplot]].', 'Любовная история — лишь побочная линия.', 'Die Liebesgeschichte ist nur eine Nebenhandlung.')),
    N('en:w8:anthology', 'anthology', 'anthologies', 'C1', 'антология, сборник', 'die Anthologie',
      ex('Two of her poems appeared in an [[anthology]].', 'Два её стихотворения вошли в антологию.', 'Zwei ihrer Gedichte erschienen in einer Anthologie.')),
    W('en:w8:underrated', 'adj', 'underrated', 'C1', 'недооценённый', 'unterschätzt',
      ex('He’s the most [[underrated]] painter of his generation.', 'Он самый недооценённый художник своего поколения.', 'Er ist der am meisten unterschätzte Maler seiner Generation.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_vivid', items: [
    V('en:w8:tiptoe', 'tiptoe', ['tiptoes', 'tiptoed', 'tiptoed'], 'C1', 'идти на цыпочках', 'auf Zehenspitzen gehen',
      ex('I [[tiptoed]] past the baby’s room.', 'Я на цыпочках прошёл мимо детской.', 'Ich schlich auf Zehenspitzen am Babyzimmer vorbei.')),
    V('en:w8:mutter', 'mutter', ['mutters', 'muttered', 'muttered'], 'C1', 'бормотать', 'murmeln, vor sich hin brummen',
      ex('He [[muttered]] something about the weather and left.', 'Он пробормотал что-то о погоде и ушёл.', 'Er murmelte etwas über das Wetter und ging.')),
    V('en:w8:chuckle', 'chuckle', ['chuckles', 'chuckled', 'chuckled'], 'C1', 'посмеиваться', 'leise lachen, in sich hineinlachen',
      ex('She [[chuckled]] to herself as she read the letter.', 'Читая письмо, она тихонько посмеивалась.', 'Beim Lesen des Briefes lachte sie leise in sich hinein.')),
    V('en:w8:sob', 'sob', ['sobs', 'sobbed', 'sobbed'], 'C1', 'рыдать, всхлипывать', 'schluchzen',
      ex('The boy was [[sobbing]] into his pillow.', 'Мальчик рыдал в подушку.', 'Der Junge schluchzte in sein Kissen.')),
    V('en:w8:trickle', 'trickle', ['trickles', 'trickled', 'trickled'], 'C1', 'струиться, стекать тонкой струйкой', 'rinnen, rieseln',
      ex('Sweat [[trickled]] down his back.', 'По его спине струился пот.', 'Schweiß rann ihm den Rücken hinunter.')),
    V('en:w8:clench', 'clench', ['clenches', 'clenched', 'clenched'], 'C1', 'сжимать, стискивать', 'zusammenpressen, ballen',
      ex('She [[clenched]] her fists and said nothing.', 'Она сжала кулаки и промолчала.', 'Sie ballte die Fäuste und schwieg.')),
    V('en:w8:hurl', 'hurl', ['hurls', 'hurled', 'hurled'], 'C1', 'швырнуть', 'schleudern',
      ex('He [[hurled]] his phone at the wall.', 'Он швырнул телефон в стену.', 'Er schleuderte sein Handy gegen die Wand.')),
    V('en:w8:slouch', 'slouch', ['slouches', 'slouched', 'slouched'], 'C1', 'сутулиться, сидеть развалясь', 'krumm dasitzen, sich hängen lassen',
      ex('Don’t [[slouch]]! Sit up straight.', 'Не сутулься! Сядь прямо.', 'Sitz nicht so krumm! Setz dich gerade hin.')),
    V('en:w8:scurry', 'scurry', ['scurries', 'scurried', 'scurried'], 'C1', 'сновать, семенить', 'huschen, trippeln',
      ex('A mouse [[scurried]] across the kitchen floor.', 'По кухонному полу шмыгнула мышь.', 'Eine Maus huschte über den Küchenboden.')),
    V('en:w8:loom', 'loom', ['looms', 'loomed', 'loomed'], 'C1', 'вырисовываться, угрожающе надвигаться', 'bedrohlich aufragen; drohend bevorstehen',
      ex('A huge ship [[loomed]] out of the fog.', 'Из тумана вырос огромный корабль.', 'Ein riesiges Schiff tauchte bedrohlich aus dem Nebel auf.')),
    W('en:w8:pitch-black', 'adj', 'pitch-black', 'C1', 'чёрный как смоль; кромешный (о тьме)', 'stockdunkel, pechschwarz',
      ex('It was [[pitch-black]] in the cellar.', 'В подвале была кромешная тьма.', 'Im Keller war es stockdunkel.')),
    V('en:w8:dangle', 'dangle', ['dangles', 'dangled', 'dangled'], 'C1', 'свисать, болтаться', 'baumeln',
      ex('His legs [[dangled]] over the edge of the wall.', 'Его ноги болтались над краем стены.', 'Seine Beine baumelten über den Rand der Mauer.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_digital', items: [
    N('en:w8:content-moderation', 'content moderation', '', 'C1', 'модерация контента', 'die Inhaltsmoderation',
      ex('[[Content moderation]] is badly paid and hard on the nerves.', 'Модерация контента плохо оплачивается и бьёт по нервам.', 'Inhaltsmoderation ist schlecht bezahlt und geht an die Nerven.')),
    N('en:w8:troll', 'troll', 'trolls', 'C1', 'интернет-тролль', 'der (Internet-)Troll',
      ex('Don’t feed the [[trolls]]: just ignore them.', 'Не кормите троллей, просто не обращайте на них внимания.', 'Nicht die Trolle füttern – einfach ignorieren.')),
    N('en:w8:e-waste', 'e-waste', '', 'C1', 'электронные отходы', 'der Elektroschrott',
      ex('Tonnes of [[e-waste]] end up abroad.', 'Тонны электронных отходов оказываются за границей.', 'Tonnenweise Elektroschrott landet im Ausland.')),
    W('en:w8:addictive', 'adj', 'addictive', 'C1', 'вызывающий зависимость', 'süchtig machend',
      ex('Short videos are designed to be [[addictive]].', 'Короткие видео специально созданы так, чтобы вызывать зависимость.', 'Kurzvideos sind so gemacht, dass sie süchtig machen.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_psych', items: [
    N('en:w8:inferiority-complex', 'inferiority complex', 'inferiority complexes', 'C1', 'комплекс неполноценности', 'der Minderwertigkeitskomplex',
      ex('Growing up with a brilliant sister gave him an [[inferiority complex]].', 'Рядом с блестящей сестрой у него развился комплекс неполноценности.', 'Neben seiner brillanten Schwester entwickelte er einen Minderwertigkeitskomplex.')),
    N('en:w8:eating-disorder', 'eating disorder', 'eating disorders', 'C1', 'расстройство пищевого поведения', 'die Essstörung',
      ex('He never spoke about his [[eating disorder]].', 'Он никогда не говорил о своём расстройстве пищевого поведения.', 'Über seine Essstörung hat er nie gesprochen.')),
    N('en:w8:self-fulfilling-prophecy', 'self-fulfilling prophecy', 'self-fulfilling prophecies', 'C1', 'самоисполняющееся пророчество', 'die selbsterfüllende Prophezeiung',
      ex('Expecting to fail can become a [[self-fulfilling prophecy]].', 'Ожидание провала может стать самоисполняющимся пророчеством.', 'Wer mit dem Scheitern rechnet, schafft leicht eine selbsterfüllende Prophezeiung.')),
    N('en:w8:hypochondriac', 'hypochondriac', 'hypochondriacs', 'C1', 'ипохондрик', 'der Hypochonder',
      ex('My uncle’s a terrible [[hypochondriac]]. He’s never actually ill.', 'Мой дядя страшный ипохондрик. На самом деле он никогда не болеет.', 'Mein Onkel ist ein schrecklicher Hypochonder. Wirklich krank ist er nie.')),
    N('en:w8:bereavement', 'bereavement', 'bereavements', 'C1', 'утрата близкого', 'der Trauerfall, der Verlust eines Angehörigen',
      ex('She took two weeks off after a [[bereavement]].', 'После смерти близкого человека она взяла две недели отпуска.', 'Nach einem Trauerfall nahm sie sich zwei Wochen frei.')),
    N('en:w8:cognitive-dissonance', 'cognitive dissonance', '', 'C1', 'когнитивный диссонанс', 'die kognitive Dissonanz',
      ex('Loving animals and eating them causes [[cognitive dissonance]] in some people.', 'Любовь к животным и привычка их есть вызывают у некоторых когнитивный диссонанс.', 'Tiere zu lieben und zu essen löst bei manchen kognitive Dissonanz aus.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_history', items: [
    N('en:w8:dynasty', 'dynasty', 'dynasties', 'C1', 'династия', 'die Dynastie',
      ex('The [[dynasty]] ruled for almost three centuries.', 'Эта династия правила почти три века.', 'Die Dynastie herrschte fast drei Jahrhunderte lang.')),
    V('en:w8:abdicate', 'abdicate', ['abdicates', 'abdicated', 'abdicated'], 'C1', 'отречься от престола', 'abdanken',
      ex('The king [[abdicated]] in favour of his son.', 'Король отрёкся от престола в пользу сына.', 'Der König dankte zugunsten seines Sohnes ab.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_ethics', items: [
    N('en:w8:moral-high-ground', 'moral high ground', '', 'C1', 'моральное превосходство', 'die moralische Überlegenheit',
      ex('He lied too, so he can’t claim the [[moral high ground]].', 'Он тоже солгал, так что не ему читать мораль.', 'Er hat auch gelogen, also kann er sich nicht moralisch überlegen geben.')),
    N('en:w8:altruism', 'altruism', '', 'C1', 'альтруизм', 'der Altruismus',
      ex('Not every donation is an act of [[altruism]].', 'Не каждое пожертвование — проявление альтруизма.', 'Nicht jede Spende ist ein Akt des Altruismus.')),
    W('en:w8:unethical', 'adj', 'unethical', 'C1', 'неэтичный', 'unethisch',
      ex('It’s [[unethical]] to test drugs on people without their consent.', 'Испытывать лекарства на людях без их согласия неэтично.', 'Es ist unethisch, Medikamente ohne Einwilligung an Menschen zu testen.')),
    N('en:w8:guilty-conscience', 'guilty conscience', 'guilty consciences', 'C1', 'нечистая совесть', 'das schlechte Gewissen',
      ex('He bought her flowers because he had a [[guilty conscience]].', 'Он купил ей цветы, потому что его мучила совесть.', 'Er kaufte ihr Blumen, weil er ein schlechtes Gewissen hatte.')),
    N('en:w8:lesser-evil', 'lesser evil', 'lesser evils', 'C1', 'меньшее зло', 'das kleinere Übel',
      ex('Many people voted for what they saw as the [[lesser evil]].', 'Многие голосовали за то, что считали меньшим злом.', 'Viele wählten das, was sie für das kleinere Übel hielten.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_city', items: [
    N('en:w8:housing-estate', 'housing estate', 'housing estates', 'C1', 'жилой массив', 'die Wohnsiedlung',
      ex('She grew up on a [[housing estate]] in Leeds.', 'Она выросла в жилом массиве в Лидсе.', 'Sie ist in einer Wohnsiedlung in Leeds aufgewachsen.')),
    N('en:w8:cul-de-sac', 'cul-de-sac', 'cul-de-sacs', 'C1', 'тупик, тупиковая улица', 'die Sackgasse',
      ex('They live in a quiet [[cul-de-sac]].', 'Они живут на тихой тупиковой улочке.', 'Sie wohnen in einer ruhigen Sackgasse.')),
    W('en:w8:boarded-up', 'adj', 'boarded-up', 'C1', 'заколоченный', 'mit Brettern vernagelt',
      ex('The high street is full of [[boarded-up]] shops.', 'На главной улице полно заколоченных магазинов.', 'In der Hauptstraße gibt es jede Menge mit Brettern vernagelte Läden.')),
    N('en:w8:town-planner', 'town planner', 'town planners', 'C1', 'градостроитель', 'der Stadtplaner',
      ex('The [[town planners]] forgot about pedestrians.', 'Градостроители забыли о пешеходах.', 'Die Stadtplaner haben die Fußgänger vergessen.')),
    N('en:w8:commuter-town', 'commuter town', 'commuter towns', 'C1', 'город-спальня', 'die Pendlerstadt',
      ex('It’s a sleepy [[commuter town]] an hour from London.', 'Это сонный городок-спальня в часе езды от Лондона.', 'Es ist eine verschlafene Pendlerstadt, eine Stunde von London entfernt.')),
    N('en:w8:alleyway', 'alleyway', 'alleyways', 'C1', 'переулок, узкий проход', 'die (enge) Gasse',
      ex('The bar is hidden down a narrow [[alleyway]].', 'Бар спрятан в узком переулке.', 'Die Bar liegt versteckt in einer engen Gasse.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_media', items: [
    N('en:w8:sensationalism', 'sensationalism', '', 'C1', 'погоня за сенсациями', 'die Sensationsmache, die Effekthascherei',
      ex('The paper is known for its [[sensationalism]].', 'Эта газета известна погоней за сенсациями.', 'Die Zeitung ist für ihre Sensationsmache bekannt.')),
    N('en:w8:front-page', 'front page', 'front pages', 'C1', 'первая полоса', 'die Titelseite',
      ex('The scandal was on every [[front page]].', 'Скандал был на первых полосах всех газет.', 'Der Skandal stand auf jeder Titelseite.')),
    N('en:w8:viewing-figures', 'viewing figures', 'viewing figures', 'C1', 'рейтинги, число зрителей', 'die Einschaltquoten',
      ex('The final episode had record [[viewing figures]].', 'У последней серии было рекордное число зрителей.', 'Die letzte Folge hatte Rekordeinschaltquoten.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w8:slander', 'slander', '', 'C1', 'клевета (устная)', 'die (mündliche) Verleumdung',
      ex('She’s suing her former boss for [[slander]].', 'Она подала на бывшего начальника в суд за клевету.', 'Sie verklagt ihren früheren Chef wegen Verleumdung.'), ['Устная клевета — slander; письменная, а также в теле- и радиоэфире — libel.', 'Mündlich: slander; schriftlich oder im Rundfunk: libel.'])
  ]});

  GT.register({ tab: 'words', topic: 'c1_climate', items: [
    N('en:w8:flash-flood', 'flash flood', 'flash floods', 'C1', 'внезапное наводнение', 'die Sturzflut',
      ex('A [[flash flood]] swept away two bridges.', 'Внезапный паводок снёс два моста.', 'Eine Sturzflut riss zwei Brücken mit.')),
    N('en:w8:hosepipe-ban', 'hosepipe ban', 'hosepipe bans', 'C1', 'запрет на полив из шланга', 'das Bewässerungsverbot (per Schlauch)',
      ex('There’s a [[hosepipe ban]] in force until September.', 'До сентября действует запрет на полив из шланга.', 'Bis September ist das Gießen mit dem Schlauch verboten.')),
    N('en:w8:coastal-erosion', 'coastal erosion', '', 'C1', 'береговая эрозия', 'die Küstenerosion',
      ex('[[Coastal erosion]] has already destroyed several houses.', 'Береговая эрозия уже разрушила несколько домов.', 'Durch Küstenerosion sind schon mehrere Häuser zerstört worden.')),
    W('en:w8:energy-efficient', 'adj', 'energy-efficient', 'C1', 'энергоэффективный', 'energieeffizient',
      ex('The new fridge is far more [[energy-efficient]].', 'Новый холодильник потребляет намного меньше энергии.', 'Der neue Kühlschrank ist viel energieeffizienter.')),
    W('en:w8:uninhabitable', 'adj', 'uninhabitable', 'C1', 'непригодный для жизни', 'unbewohnbar',
      ex('Parts of the region could become [[uninhabitable]].', 'Часть региона может стать непригодной для жизни.', 'Teile der Region könnten unbewohnbar werden.')),
    N('en:w8:crop-failure', 'crop failure', 'crop failures', 'C1', 'неурожай', 'die Missernte',
      ex('Two [[crop failures]] in a row drove up the price of bread.', 'Два неурожая подряд взвинтили цены на хлеб.', 'Zwei Missernten hintereinander trieben den Brotpreis in die Höhe.')),
    N('en:w8:carbon-tax', 'carbon tax', 'carbon taxes', 'C1', 'углеродный налог', 'die CO₂-Steuer',
      ex('A [[carbon tax]] makes flying more expensive.', 'Углеродный налог делает перелёты дороже.', 'Eine CO₂-Steuer macht das Fliegen teurer.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_migration', items: [
    N('en:w8:refugee-camp', 'refugee camp', 'refugee camps', 'C1', 'лагерь беженцев', 'das Flüchtlingslager',
      ex('He was born in a [[refugee camp]].', 'Он родился в лагере беженцев.', 'Er wurde in einem Flüchtlingslager geboren.')),
    N('en:w8:deportation', 'deportation', 'deportations', 'C1', 'депортация', 'die Abschiebung',
      ex('Neighbours protested against the family’s [[deportation]].', 'Соседи протестовали против депортации этой семьи.', 'Die Nachbarn protestierten gegen die Abschiebung der Familie.')),
    N('en:w8:xenophobia', 'xenophobia', '', 'C1', 'ксенофобия', 'die Fremdenfeindlichkeit',
      ex('Fear of losing jobs often feeds [[xenophobia]].', 'Страх потерять работу часто подпитывает ксенофобию.', 'Die Angst um den Arbeitsplatz nährt oft Fremdenfeindlichkeit.')),
    W('en:w8:stateless', 'adj', 'stateless', 'C1', 'без гражданства', 'staatenlos',
      ex('Without papers, the children are effectively [[stateless]].', 'Без документов эти дети фактически остаются без гражданства.', 'Ohne Papiere sind die Kinder praktisch staatenlos.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_money', items: [
    N('en:w8:portfolio', 'portfolio', 'portfolios', 'C1', 'инвестиционный портфель; портфолио', 'das Portfolio, das Depot',
      ex('He has a few shares in his [[portfolio]].', 'В его портфеле есть немного акций.', 'In seinem Depot liegen ein paar Aktien.')),
    N('en:w8:savings-account', 'savings account', 'savings accounts', 'C1', 'сберегательный счёт', 'das Sparkonto',
      ex('My [[savings account]] pays almost no interest.', 'На сберегательном счёте мне почти не начисляют процентов.', 'Mein Sparkonto bringt fast keine Zinsen.')),
    N('en:w8:lump-sum', 'lump sum', 'lump sums', 'C1', 'единовременная выплата', 'die Pauschalsumme, die Einmalzahlung',
      ex('You can take part of the pension as a [[lump sum]].', 'Часть пенсии можно получить единовременно.', 'Einen Teil der Rente kann man sich auf einmal auszahlen lassen.')),
    N('en:w8:loan-shark', 'loan shark', 'loan sharks', 'C1', 'ростовщик, нелегальный кредитор', 'der Kredithai',
      ex('Desperate for cash, she went to a [[loan shark]].', 'Отчаянно нуждаясь в деньгах, она пошла к ростовщику.', 'Weil sie dringend Geld brauchte, ging sie zu einem Kredithai.')),
    W('en:w8:interest-free', 'adj', 'interest-free', 'C1', 'беспроцентный', 'zinslos',
      ex('The shop offers [[interest-free]] credit for a year.', 'Магазин предлагает беспроцентный кредит на год.', 'Das Geschäft bietet einen zinslosen Kredit für ein Jahr an.')),
    N('en:w8:spendthrift', 'spendthrift', 'spendthrifts', 'C1', 'транжира', 'der Verschwender',
      ex('His father was a [[spendthrift]] who left nothing but debts.', 'Его отец был транжирой и оставил после себя одни долги.', 'Sein Vater war ein Verschwender, der nichts als Schulden hinterließ.')),
    W('en:w8:tight-fisted', 'adj', 'tight-fisted', 'C1', 'прижимистый, скупой', 'knauserig',
      ex('She’s too [[tight-fisted]] to leave a tip.', 'Она слишком прижимистая, чтобы оставлять чаевые.', 'Sie ist zu knauserig, um Trinkgeld zu geben.')),
    W('en:w8:splash-out', 'phrasal verb', 'splash out', 'C1', 'шикануть, раскошелиться (разг.)', 'viel Geld ausgeben, sich etwas gönnen (ugs.)',
      ex('We [[splashed out]] on a hotel with a sea view.', 'Мы раскошелились на отель с видом на море.', 'Wir haben uns ein Hotel mit Meerblick gegönnt.'), ['splash out on sth — потратиться на что-то.', 'splash out on sth = sich etw. leisten.']),
    N('en:w8:pension-scheme', 'pension scheme', 'pension schemes', 'C1', 'пенсионная программа', 'die Altersversorgung, der Rentenplan',
      ex('Does the company have a [[pension scheme]]?', 'У фирмы есть пенсионная программа?', 'Bietet die Firma eine betriebliche Altersversorgung?')),
    N('en:w8:insider-trading', 'insider trading', '', 'C1', 'инсайдерская торговля', 'der Insiderhandel',
      ex('He went to prison for [[insider trading]].', 'Он сел в тюрьму за инсайдерскую торговлю.', 'Er kam wegen Insiderhandels ins Gefängnis.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_crime', items: [
    N('en:w8:ransom', 'ransom', 'ransoms', 'C1', 'выкуп', 'das Lösegeld',
      ex('The kidnappers demanded a [[ransom]] of two million.', 'Похитители потребовали выкуп в два миллиона.', 'Die Entführer verlangten zwei Millionen Lösegeld.')),
    N('en:w8:pickpocket', 'pickpocket', 'pickpockets', 'C1', 'карманник', 'der Taschendieb',
      ex('Beware of [[pickpockets]] on the Underground.', 'В метро остерегайтесь карманников.', 'Achten Sie in der U-Bahn auf Taschendiebe.')),
    N('en:w8:break-in', 'break-in', 'break-ins', 'C1', 'взлом, кража со взломом', 'der Einbruch',
      ex('There have been three [[break-ins]] on our street this month.', 'В этом месяце на нашей улице было три кражи со взломом.', 'In unserer Straße gab es diesen Monat drei Einbrüche.')),
    W('en:w8:on-the-run', 'adv', 'on the run', 'C1', 'в бегах', 'auf der Flucht',
      ex('He’s been [[on the run]] since he escaped in May.', 'Он в бегах с тех пор, как сбежал в мае.', 'Seit seinem Ausbruch im Mai ist er auf der Flucht.')),
    N('en:w8:cold-case', 'cold case', 'cold cases', 'C1', 'нераскрытое старое дело', 'der ungelöste Altfall',
      ex('New DNA evidence solved the [[cold case]] after forty years.', 'Новый анализ ДНК помог раскрыть дело сорокалетней давности.', 'Eine neue DNA-Spur löste den Altfall nach vierzig Jahren.')),
    N('en:w8:solitary-confinement', 'solitary confinement', '', 'C1', 'одиночное заключение', 'die Einzelhaft',
      ex('He spent two years in [[solitary confinement]].', 'Он провёл два года в одиночной камере.', 'Er verbrachte zwei Jahre in Einzelhaft.')),
    N('en:w8:death-penalty', 'death penalty', 'death penalties', 'C1', 'смертная казнь', 'die Todesstrafe',
      ex('Britain abolished the [[death penalty]] for murder in the 1960s.', 'В Великобритании смертную казнь за убийство отменили в 1960-х годах.', 'In Großbritannien wurde die Todesstrafe für Mord in den 1960er-Jahren abgeschafft.')),
    N('en:w8:stalker', 'stalker', 'stalkers', 'C1', 'сталкер, преследователь', 'der Stalker',
      ex('She moved house to get away from a [[stalker]].', 'Она переехала, чтобы скрыться от преследователя.', 'Sie zog um, um einem Stalker zu entkommen.')),
    N('en:w8:loot', 'loot', '', 'C1', 'награбленное, добыча', 'die Beute',
      ex('The police found the [[loot]] in a garden shed.', 'Полиция нашла награбленное в садовом сарае.', 'Die Polizei fand die Beute in einem Gartenhäuschen.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_senses', items: [
    W('en:w8:parched', 'adj', 'parched', 'C1', 'пересохший; умирающий от жажды (разг.)', 'ausgetrocknet; am Verdursten (ugs.)',
      ex('Is there any water? I’m [[parched]].', 'Вода есть? Умираю от жажды.', 'Gibt es hier Wasser? Ich bin am Verdursten.')),
    W('en:w8:famished', 'adj', 'famished', 'C1', 'голодный как волк (разг.)', 'ausgehungert (ugs.)',
      ex('We were [[famished]] after the long walk.', 'После долгой прогулки мы были голодны как волки.', 'Nach dem langen Spaziergang hatten wir einen Bärenhunger.')),
    N('en:w8:pins-and-needles', 'pins and needles', '', 'C1', 'мурашки, покалывание (в затёкшей конечности)', 'das Kribbeln (eingeschlafene Glieder)',
      ex('I’ve got [[pins and needles]] in my foot.', 'У меня затекла нога, и её колет иголками.', 'Mein Fuß ist eingeschlafen und kribbelt.')),
    N('en:w8:aftertaste', 'aftertaste', 'aftertastes', 'C1', 'послевкусие', 'der Nachgeschmack',
      ex('The coffee leaves a bitter [[aftertaste]].', 'Кофе оставляет горькое послевкусие.', 'Der Kaffee hinterlässt einen bitteren Nachgeschmack.')),
    N('en:w8:earshot', 'earshot', '', 'C1', 'предел слышимости', 'die Hörweite',
      ex('Wait until the children are out of [[earshot]].', 'Подожди, пока дети не отойдут подальше и не перестанут нас слышать.', 'Warte, bis die Kinder außer Hörweite sind.')),
    W('en:w8:scorching', 'adj', 'scorching', 'C1', 'палящий, обжигающий', 'glühend heiß',
      ex('We had lunch in the [[scorching]] sun.', 'Мы обедали под палящим солнцем.', 'Wir aßen in der glühenden Sonne zu Mittag.')),
    W('en:w8:short-sighted', 'adj', 'short-sighted', 'C1', 'близорукий; недальновидный', 'kurzsichtig',
      ex('I’m so [[short-sighted]] that I can’t read the clock without glasses.', 'Я такой близорукий, что без очков не вижу, который час.', 'Ich bin so kurzsichtig, dass ich ohne Brille die Uhr nicht lesen kann.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_family', items: [
    N('en:w8:foster-child', 'foster child', 'foster children', 'C1', 'приёмный ребёнок (под опекой)', 'das Pflegekind',
      ex('Over the years they’ve looked after thirty [[foster children]].', 'За эти годы они заботились о тридцати приёмных детях.', 'Im Laufe der Jahre haben sie dreißig Pflegekinder betreut.')),
    V('en:w8:adopt', 'adopt', ['adopts', 'adopted', 'adopted'], 'B2', 'усыновить, удочерить', 'adoptieren',
      ex('They [[adopted]] a little boy from Romania.', 'Они усыновили мальчика из Румынии.', 'Sie haben einen kleinen Jungen aus Rumänien adoptiert.')),
    N('en:w8:orphan', 'orphan', 'orphans', 'C1', 'сирота', 'das Waisenkind',
      ex('The war left thousands of [[orphans]].', 'Война оставила тысячи сирот.', 'Der Krieg ließ Tausende Waisenkinder zurück.')),
    N('en:w8:christening', 'christening', 'christenings', 'C1', 'крестины', 'die Taufe',
      ex('The baby slept through her own [[christening]].', 'Малышка проспала собственные крестины.', 'Das Baby hat seine eigene Taufe verschlafen.')),
    N('en:w8:nursery', 'nursery', 'nurseries', 'C1', 'ясли, детский сад', 'die Kita, die Kinderkrippe',
      ex('[[Nursery]] costs more than our rent.', 'Детский сад обходится дороже аренды.', 'Die Kita kostet mehr als unsere Miete.')),
    N('en:w8:childminder', 'childminder', 'childminders', 'C1', 'няня, берущая детей к себе домой', 'die Tagesmutter',
      ex('The [[childminder]] looks after five children at her home.', 'Няня присматривает у себя дома за пятью детьми.', 'Die Tagesmutter betreut bei sich zu Hause fünf Kinder.')),
    N('en:w8:pram', 'pram', 'prams', 'C1', 'детская коляска (лежачая)', 'der Kinderwagen',
      ex('She pushed the [[pram]] round the park until the baby fell asleep.', 'Она катала коляску по парку, пока малыш не уснул.', 'Sie schob den Kinderwagen durch den Park, bis das Baby einschlief.')),
    N('en:w8:cot', 'cot', 'cots', 'C1', 'детская кроватка', 'das Gitterbett',
      ex('The baby’s asleep in her [[cot]].', 'Малышка спит в кроватке.', 'Das Baby schläft in seinem Gitterbett.'), ['В американском английском — crib.', 'Im amerikanischen Englisch: crib.']),
    N('en:w8:extended-family', 'extended family', 'extended families', 'C1', 'большая семья со всеми родственниками', 'die Großfamilie',
      ex('The whole [[extended family]] meets at Christmas.', 'На Рождество собирается вся большая семья.', 'An Weihnachten trifft sich die ganze Großfamilie.')),
    N('en:w8:nuclear-family', 'nuclear family', 'nuclear families', 'C1', 'нуклеарная семья (родители и дети)', 'die Kernfamilie',
      ex('The traditional [[nuclear family]] is only one model among many.', 'Традиционная семья «родители и дети» — лишь одна из многих моделей.', 'Die traditionelle Kernfamilie ist nur ein Modell unter vielen.')),
    N('en:w8:heirloom', 'heirloom', 'heirlooms', 'C1', 'семейная реликвия', 'das Erbstück',
      ex('The clock is a family [[heirloom]].', 'Эти часы — семейная реликвия.', 'Die Uhr ist ein Familienerbstück.')),
    V('en:w8:disinherit', 'disinherit', ['disinherits', 'disinherited', 'disinherited'], 'C1', 'лишить наследства', 'enterben',
      ex('He threatened to [[disinherit]] his daughter.', 'Он грозился лишить дочь наследства.', 'Er drohte, seine Tochter zu enterben.')),
    W('en:w8:take-after', 'phrasal verb', 'take after', 'C1', 'быть похожим на (родителя)', 'nach jemandem kommen, schlagen',
      ex('She [[takes after]] her grandmother.', 'Она пошла в бабушку.', 'Sie kommt nach ihrer Großmutter.')),
    V('en:w8:run-in-the-family', 'run in the family', ['runs in the family', 'ran in the family', 'run in the family'], 'C1', 'быть семейной чертой', 'in der Familie liegen',
      ex('Red hair [[runs in the family]].', 'Рыжие волосы — это у нас семейное.', 'Rote Haare liegen bei uns in der Familie.')),
    N('en:w8:boomerang-generation', 'boomerang generation', '', 'C1', 'поколение взрослых детей, вернувшихся к родителям', 'die Bumerang-Generation',
      ex('High rents have created a [[boomerang generation]].', 'Дорогая аренда породила поколение, которое возвращается к родителям.', 'Die hohen Mieten haben eine Bumerang-Generation hervorgebracht.')),
    N('en:w8:family-reunion', 'family reunion', 'family reunions', 'C1', 'встреча всей родни', 'das Familientreffen',
      ex('Sixty people came to our [[family reunion]].', 'На встречу нашей родни приехали шестьдесят человек.', 'Zu unserem Familientreffen kamen sechzig Leute.')),
    V('en:w8:misbehave', 'misbehave', ['misbehaves', 'misbehaved', 'misbehaved'], 'C1', 'плохо себя вести', 'sich danebenbenehmen',
      ex('The twins only [[misbehave]] when their father’s away.', 'Близнецы безобразничают, только когда отца нет дома.', 'Die Zwillinge benehmen sich nur daneben, wenn ihr Vater weg ist.')),
    W('en:w8:disobedient', 'adj', 'disobedient', 'C1', 'непослушный', 'ungehorsam',
      ex('In the story, a [[disobedient]] rabbit nearly gets eaten.', 'В этой сказке непослушного кролика чуть не съедают.', 'In der Geschichte wird ein ungehorsames Kaninchen beinahe gefressen.')),
    N('en:w8:parenthood', 'parenthood', '', 'C1', 'родительство', 'die Elternschaft',
      ex('Nothing prepares you for [[parenthood]].', 'К родительству ничто не может подготовить.', 'Auf die Elternschaft bereitet einen nichts vor.')),
    N('en:w8:midwife', 'midwife', 'midwives', 'C1', 'акушерка', 'die Hebamme',
      ex('The [[midwife]] arrived just in time.', 'Акушерка приехала как раз вовремя.', 'Die Hebamme kam gerade noch rechtzeitig.')),
    V('en:w8:breastfeed', 'breastfeed', ['breastfeeds', 'breastfed', 'breastfed'], 'C1', 'кормить грудью', 'stillen',
      ex('She [[breastfed]] all three of her children.', 'Она кормила грудью всех троих детей.', 'Sie hat alle drei Kinder gestillt.')),
    N('en:w8:stay-at-home-dad', 'stay-at-home dad', 'stay-at-home dads', 'C1', 'отец, который сидит дома с детьми', 'der Hausmann, der Vollzeitvater',
      ex('He gave up his job to be a [[stay-at-home dad]].', 'Он оставил работу, чтобы сидеть дома с детьми.', 'Er gab seinen Job auf, um Hausmann zu sein.')),
    W('en:w8:close-knit', 'adj', 'close-knit', 'C1', 'дружный, сплочённый', 'eng verbunden',
      ex('We’re a small but [[close-knit]] family.', 'Семья у нас маленькая, но дружная.', 'Wir sind eine kleine, aber eng verbundene Familie.')),
    N('en:w8:chore', 'chore', 'chores', 'C1', 'домашняя обязанность', 'die (lästige) Hausarbeit, die Pflicht',
      ex('The children do their [[chores]] on Saturday morning.', 'Утром в субботу дети делают свои домашние дела.', 'Am Samstagmorgen erledigen die Kinder ihre Aufgaben im Haushalt.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_religion', items: [
    N('en:w8:bishop', 'bishop', 'bishops', 'C1', 'епископ; слон (в шахматах)', 'der Bischof; der Läufer (Schach)',
      ex('The [[bishop]] visits every parish once a year.', 'Епископ раз в год объезжает все приходы.', 'Der Bischof besucht einmal im Jahr jede Gemeinde.')),
    N('en:w8:pope', 'pope', 'popes', 'C1', 'папа римский', 'der Papst',
      ex('Crowds waited for hours to see the [[Pope]].', 'Толпы часами ждали, чтобы увидеть папу римского.', 'Die Menschen warteten stundenlang, um den Papst zu sehen.')),
    N('en:w8:cathedral', 'cathedral', 'cathedrals', 'C1', 'собор', 'der Dom, die Kathedrale',
      ex('The [[cathedral]] took two hundred years to build.', 'Собор строили двести лет.', 'An der Kathedrale baute man zweihundert Jahre lang.')),
    N('en:w8:altar', 'altar', 'altars', 'C1', 'алтарь', 'der Altar',
      ex('They placed flowers on the [[altar]].', 'Они возложили на алтарь цветы.', 'Sie legten Blumen auf den Altar.')),
    N('en:w8:hymn', 'hymn', 'hymns', 'C1', 'церковный гимн', 'das Kirchenlied',
      ex('We sang three [[hymns]] and nobody knew any of the tunes.', 'Мы спели три гимна, и никто не знал ни одной мелодии.', 'Wir sangen drei Kirchenlieder, und keiner kannte auch nur eine der Melodien.')),
    V('en:w8:preach', 'preach', ['preaches', 'preached', 'preached'], 'C1', 'проповедовать', 'predigen',
      ex('He [[preaches]] patience but never waits for anyone.', 'Он проповедует терпение, а сам никого не ждёт.', 'Er predigt Geduld, wartet selbst aber auf niemanden.')),
    N('en:w8:salvation', 'salvation', '', 'C1', 'спасение', 'die Erlösung, die Rettung',
      ex('Music was his [[salvation]].', 'Музыка стала его спасением.', 'Die Musik war seine Rettung.')),
    N('en:w8:guardian-angel', 'guardian angel', 'guardian angels', 'C1', 'ангел-хранитель', 'der Schutzengel',
      ex('You must have had a [[guardian angel]] in that car.', 'Тебя в этой машине явно берёг ангел-хранитель.', 'Du musst in dem Auto einen Schutzengel gehabt haben.')),
    N('en:w8:saint', 'saint', 'saints', 'C1', 'святой', 'der Heilige',
      ex('The town is named after a local [[saint]].', 'Город назван в честь местного святого.', 'Die Stadt ist nach einem örtlichen Heiligen benannt.')),
    N('en:w8:prophet', 'prophet', 'prophets', 'C1', 'пророк', 'der Prophet',
      ex('The [[prophet]] warned the king, but he wouldn’t listen.', 'Пророк предостерегал царя, но тот не слушал.', 'Der Prophet warnte den König, doch der wollte nicht hören.')),
    N('en:w8:lent', 'Lent', '', 'C1', 'Великий пост', 'die Fastenzeit',
      ex('She gives up chocolate for [[Lent]].', 'На время Великого поста она отказывается от шоколада.', 'In der Fastenzeit verzichtet sie auf Schokolade.')),
    N('en:w8:mosque', 'mosque', 'mosques', 'C1', 'мечеть', 'die Moschee',
      ex('Please take off your shoes before entering the [[mosque]].', 'Перед входом в мечеть снимите, пожалуйста, обувь.', 'Bitte ziehen Sie die Schuhe aus, bevor Sie die Moschee betreten.')),
    N('en:w8:synagogue', 'synagogue', 'synagogues', 'C1', 'синагога', 'die Synagoge',
      ex('The old [[synagogue]] is now a museum.', 'В старой синагоге теперь музей.', 'Die alte Synagoge ist heute ein Museum.')),
    W('en:w8:kosher', 'adj', 'kosher', 'C1', 'кошерный; чистый, законный (разг.)', 'koscher',
      ex('Is this restaurant [[kosher]]?', 'Этот ресторан кошерный?', 'Ist dieses Restaurant koscher?')),
    N('en:w8:reincarnation', 'reincarnation', '', 'C1', 'реинкарнация', 'die Wiedergeburt',
      ex('Do you believe in [[reincarnation]]?', 'Ты веришь в реинкарнацию?', 'Glaubst du an Wiedergeburt?')),
    N('en:w8:heresy', 'heresy', 'heresies', 'C1', 'ересь', 'die Ketzerei',
      ex('Saying you dislike tea is [[heresy]] in this house.', 'Сказать, что не любишь чай, — в этом доме ересь.', 'Zu sagen, man möge keinen Tee, gilt in diesem Haus als Ketzerei.')),
    N('en:w8:blasphemy', 'blasphemy', '', 'C1', 'богохульство', 'die Gotteslästerung',
      ex('He was accused of [[blasphemy]] for his cartoon.', 'За карикатуру его обвинили в богохульстве.', 'Wegen seiner Karikatur warf man ihm Gotteslästerung vor.')),
    N('en:w8:funeral', 'funeral', 'funerals', 'B2', 'похороны', 'die Beerdigung',
      ex('Hundreds of people came to the [[funeral]].', 'На похороны пришли сотни людей.', 'Hunderte Menschen kamen zur Beerdigung.')),
    N('en:w8:eulogy', 'eulogy', 'eulogies', 'C1', 'речь на похоронах, панегирик', 'die Trauerrede',
      ex('Her brother gave a moving [[eulogy]].', 'Её брат произнёс трогательную прощальную речь.', 'Ihr Bruder hielt eine bewegende Trauerrede.')),
    W('en:w8:pious', 'adj', 'pious', 'C1', 'набожный', 'fromm',
      ex('My great-grandfather was a [[pious]] man who never drank.', 'Мой прадед был набожным человеком и никогда не пил.', 'Mein Urgroßvater war ein frommer Mann, der nie trank.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_war', items: [
    N('en:w8:truce', 'truce', 'truces', 'C1', 'перемирие', 'die Waffenruhe',
      ex('The two sides agreed on a three-day [[truce]].', 'Стороны договорились о трёхдневном перемирии.', 'Die beiden Seiten einigten sich auf eine dreitägige Waffenruhe.')),
    N('en:w8:peace-treaty', 'peace treaty', 'peace treaties', 'C1', 'мирный договор', 'der Friedensvertrag',
      ex('The [[peace treaty]] was signed on a ship.', 'Мирный договор подписали на корабле.', 'Der Friedensvertrag wurde auf einem Schiff unterzeichnet.')),
    N('en:w8:nuclear-weapon', 'nuclear weapon', 'nuclear weapons', 'C1', 'ядерное оружие', 'die Atomwaffe',
      ex('Only a few countries have [[nuclear weapons]].', 'Ядерное оружие есть лишь у нескольких стран.', 'Nur wenige Länder besitzen Atomwaffen.')),
    N('en:w8:landmine', 'landmine', 'landmines', 'C1', 'мина (наземная)', 'die Landmine',
      ex('Farmers still lose legs to old [[landmines]].', 'Крестьяне до сих пор подрываются на старых минах и теряют ноги.', 'Noch immer verlieren Bauern durch alte Landminen ihre Beine.')),
    N('en:w8:air-raid', 'air raid', 'air raids', 'C1', 'воздушный налёт', 'der Luftangriff',
      ex('During the [[air raids]] they slept in the Underground.', 'Во время воздушных налётов они спали на станциях метро.', 'Während der Luftangriffe schliefen sie in den U-Bahnhöfen.')),
    N('en:w8:invasion', 'invasion', 'invasions', 'C1', 'вторжение', 'die Invasion, der Einmarsch',
      ex('The [[invasion]] began before dawn.', 'Вторжение началось до рассвета.', 'Die Invasion begann vor Sonnenaufgang.')),
    N('en:w8:alliance', 'alliance', 'alliances', 'C1', 'союз, альянс', 'das Bündnis',
      ex('The two kings formed an [[alliance]] against France.', 'Два короля заключили союз против Франции.', 'Die beiden Könige schlossen ein Bündnis gegen Frankreich.')),
    N('en:w8:sanctions', 'sanctions', 'sanctions', 'C1', 'санкции', 'die Sanktionen',
      ex('The [[sanctions]] hit ordinary people hardest.', 'Санкции сильнее всего ударили по простым людям.', 'Die Sanktionen trafen die einfachen Leute am härtesten.'), ['В этом значении обычно во множественном числе.', 'In dieser Bedeutung meist im Plural.']),
    N('en:w8:death-toll', 'death toll', 'death tolls', 'C1', 'число погибших', 'die Zahl der Todesopfer',
      ex('The [[death toll]] has risen to forty.', 'Число погибших выросло до сорока.', 'Die Zahl der Todesopfer ist auf vierzig gestiegen.')),
    V('en:w8:annex', 'annex', ['annexes', 'annexed', 'annexed'], 'C1', 'аннексировать', 'annektieren',
      ex('The empire [[annexed]] the islands in 1893.', 'В 1893 году империя аннексировала острова.', '1893 annektierte das Reich die Inseln.')),
    N('en:w8:front-line', 'front line', 'front lines', 'C1', 'линия фронта; передовая', 'die Front, die vorderste Linie',
      ex('Nurses are on the [[front line]] of the crisis.', 'Медсёстры — на передовой этого кризиса.', 'Pflegekräfte stehen in dieser Krise an vorderster Front.')),
    N('en:w8:trench', 'trench', 'trenches', 'C1', 'окоп, траншея', 'der Schützengraben',
      ex('Soldiers lived for months in the [[trenches]].', 'Солдаты месяцами жили в окопах.', 'Die Soldaten lebten monatelang in den Schützengräben.')),
    N('en:w8:rubble', 'rubble', '', 'C1', 'обломки, развалины', 'die Trümmer, der Schutt',
      ex('Rescuers pulled a child from the [[rubble]].', 'Спасатели вытащили из-под обломков ребёнка.', 'Rettungskräfte zogen ein Kind aus den Trümmern.')),
    N('en:w8:proxy-war', 'proxy war', 'proxy wars', 'C1', 'опосредованная война', 'der Stellvertreterkrieg',
      ex('The conflict turned into a [[proxy war]] between two superpowers.', 'Конфликт превратился в опосредованную войну двух сверхдержав.', 'Der Konflikt wurde zum Stellvertreterkrieg zweier Supermächte.')),
    N('en:w8:summit', 'summit', 'summits', 'C1', 'саммит; вершина', 'der Gipfel, das Gipfeltreffen',
      ex('The leaders will meet at a [[summit]] in Geneva.', 'Главы государств встретятся на саммите в Женеве.', 'Die Staatschefs treffen sich zu einem Gipfel in Genf.')),
    N('en:w8:conscientious-objector', 'conscientious objector', 'conscientious objectors', 'C1', 'отказник по убеждениям', 'der Kriegsdienstverweigerer',
      ex('As a [[conscientious objector]], he drove an ambulance instead.', 'Отказавшись служить по убеждениям, он водил машину скорой помощи.', 'Als Kriegsdienstverweigerer fuhr er stattdessen einen Krankenwagen.')),
    N('en:w8:bloodshed', 'bloodshed', '', 'C1', 'кровопролитие', 'das Blutvergießen',
      ex('The talks were a last attempt to avoid [[bloodshed]].', 'Переговоры были последней попыткой избежать кровопролития.', 'Die Gespräche waren ein letzter Versuch, Blutvergießen zu vermeiden.')),
    N('en:w8:collateral-damage', 'collateral damage', '', 'C1', 'сопутствующий ущерб', 'der Kollateralschaden',
      ex('The army called the dead villagers “[[collateral damage]]”.', 'Погибших жителей деревни армия назвала «сопутствующим ущербом».', 'Die Armee nannte die toten Dorfbewohner „Kollateralschäden“.')),
    N('en:w8:humanitarian-aid', 'humanitarian aid', '', 'C1', 'гуманитарная помощь', 'die humanitäre Hilfe',
      ex('Trucks with [[humanitarian aid]] are stuck at the checkpoint.', 'Грузовики с гуманитарной помощью застряли на КПП.', 'Lastwagen mit humanitärer Hilfe hängen am Kontrollpunkt fest.')),
    N('en:w8:barracks', 'barracks', 'barracks', 'C1', 'казарма', 'die Kaserne',
      ex('The old [[barracks]] have been turned into flats.', 'Старые казармы переделали под жильё.', 'Die alte Kaserne wurde zu Wohnungen umgebaut.'), ['Форма ед. и мн. числа одинаковая.', 'Singular und Plural sind gleich.']),
    V('en:w8:retaliate', 'retaliate', ['retaliates', 'retaliated', 'retaliated'], 'C1', 'нанести ответный удар, отомстить', 'zurückschlagen, Vergeltung üben',
      ex('If attacked, they will [[retaliate]].', 'Если на них нападут, они нанесут ответный удар.', 'Im Fall eines Angriffs werden sie zurückschlagen.'))
  ]});
})();
