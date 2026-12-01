/* Russian pack, 2026-12-01 (batch 2): C1 Nuanced Feelings & Character; +10 B1 cards each for
 * Everyday Core, Food, Leisure and Society. Target `t` with + before the stressed vowel (never before ё,
 * none on one-syllable words); glosses en + de; examples { t, en, de }. Original examples, permanent ids. */
(function () {
  'use strict';
  function ex(t, en, de) { return { t: t, en: en, de: de }; }
  function mk(prefix, level) {
    return {
      N: function (id, t, gender, en, de, e) {
        return { id: prefix + id, t: t, level: level, pos: 'noun', gender: gender, en: en, de: de, examples: [e] };
      },
      V: function (id, t, aspect, forms, en, de, e) {
        return { id: prefix + id, t: t, level: level, pos: 'verb', aspect: aspect, forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, en: en, de: de, examples: [e] };
      },
      A: function (id, t, en, de, e) {
        return { id: prefix + id, t: t, level: level, pos: 'adj', en: en, de: de, examples: [e] };
      },
      D: function (id, t, en, de, e) {
        return { id: prefix + id, t: t, level: level, pos: 'adv', en: en, de: de, examples: [e] };
      }
    };
  }

  /* ---------- C1 · Nuanced Feelings & Character ---------- */
  GT.packs.ru.config.TOPICS.words.push({
    id: 'c1_emotions', name: 'Nuanced Feelings & Character', level: 'c1', group: 'C1 topics · growing',
    desc: 'Fine shades of emotion and character: resentment, awe, unease, humility, composure.',
    scenario: {
      en: 'A conversation with an old friend about the strongest feelings of recent years: what made you happy, what hurt and what you learned. You are the friend.',
      de: 'Ein Gespräch mit einem alten Freund über die stärksten Gefühle der letzten Jahre: was dich gefreut, was dich gekränkt und was du gelernt hast. Du bist der Freund.'
    }
  });
  var C = mk('ru-dec26b-c1-', 'C1');
  GT.register({ tab: 'words', topic: 'c1_emotions', items: [
    C.N('zloradstvo', 'злор+адство', 'n', 'gloating, schadenfreude', 'die Schadenfreude',
      ex('Он не скрыв+ал [[злор+адства]], когд+а конкур+ент провал+ился.', 'He didn’t hide his glee when his rival failed.', 'Er verbarg seine Schadenfreude nicht, als sein Konkurrent scheiterte.')),
    C.N('negodovanie', 'негодов+ание', 'n', 'indignation, outrage', 'die Empörung',
      ex('Н+овость о повыш+ении цен в+ызвала все+общее [[негодов+ание]].', 'News of the price rise caused widespread indignation.', 'Die Nachricht von der Preiserhöhung löste allgemeine Empörung aus.')),
    C.N('smyatenie', 'смят+ение', 'n', 'confusion, turmoil', 'die Verwirrung, die Fassungslosigkeit',
      ex('Неож+иданный вопр+ос привёл её в [[смят+ение]].', 'The unexpected question threw her into confusion.', 'Die unerwartete Frage brachte sie völlig aus der Fassung.')),
    C.N('umirotvorenie', 'умиротвор+ение', 'n', 'serenity, peace of mind', 'die innere Ruhe, der Seelenfrieden',
      ex('На берег+у +озера он поч+увствовал п+олное [[умиротвор+ение]].', 'On the lake shore he felt complete serenity.', 'Am Seeufer spürte er tiefen Seelenfrieden.')),
    C.N('blagogovenie', 'благогов+ение', 'n', 'awe, reverence', 'die Ehrfurcht',
      ex('Тур+исты с [[благогов+ением]] смотр+ели на др+евний храм.', 'The tourists gazed in awe at the ancient temple.', 'Die Touristen betrachteten den alten Tempel voller Ehrfurcht.')),
    C.N('dosada', 'дос+ада', 'f', 'annoyance, vexation', 'der Ärger, der Verdruss',
      ex('С [[дос+адой]] он п+онял, что заб+ыл ключ+и д+ома.', 'He realised with annoyance that he had left his keys at home.', 'Ärgerlich stellte er fest, dass er die Schlüssel zu Hause vergessen hatte.')),
    C.N('raskayanie', 'раск+аяние', 'n', 'remorse, repentance', 'die Reue',
      ex('Подсуд+имый в+ыразил +искреннее [[раск+аяние]].', 'The defendant expressed sincere remorse.', 'Der Angeklagte zeigte aufrichtige Reue.')),
    C.N('nepriyazn', 'непри+язнь', 'f', 'dislike, hostility', 'die Abneigung',
      ex('М+ежду сос+едями давн+о росл+а вза+имная [[непри+язнь]].', 'Mutual dislike had long been growing between the neighbours.', 'Zwischen den Nachbarn wuchs schon lange eine gegenseitige Abneigung.')),
    C.N('ozloblennost', 'озл+обленность', 'f', 'bitterness, embitterment', 'die Verbitterung',
      ex('П+осле увольн+ения в ег+о слов+ах ч+увствовалась [[озл+обленность]].', 'After his dismissal, there was bitterness in his words.', 'Nach seiner Entlassung lag Verbitterung in seinen Worten.')),
    C.N('samoobladanie', 'самооблад+ание', 'n', 'composure, self-control', 'die Selbstbeherrschung, die Fassung',
      ex('Пил+от сохран+ил [[самооблад+ание]] и сп+окойно посад+ил самолёт.', 'The pilot kept his composure and calmly landed the plane.', 'Der Pilot bewahrte die Fassung und landete die Maschine ruhig.')),
    C.N('opasenie', 'опас+ение', 'n', 'apprehension, concern', 'die Befürchtung, die Bedenken (Pl.)',
      ex('Эксп+ерты в+ысказали [[опас+ения]] насчёт н+ового про+екта.', 'Experts voiced concerns about the new project.', 'Experten äußerten Bedenken zu dem neuen Projekt.')),
    C.N('unynie', 'ун+ыние', 'n', 'despondency, gloom', 'die Niedergeschlagenheit, die Schwermut',
      ex('Дожд+ливая +осень навод+ила на всех [[ун+ыние]].', 'The rainy autumn put everyone in low spirits.', 'Der verregnete Herbst drückte bei allen auf die Stimmung.')),
    C.V('smiryatsya', 'смир+яться', 'impf', ['смир+яюсь, смир+яешься', 'смир+ялся', 'pf. смир+иться'], 'to resign oneself to, to accept', 'sich abfinden (mit)',
      ex('Он не х+очет [[смир+яться]] с пораж+ением.', 'He doesn’t want to resign himself to defeat.', 'Er will sich nicht mit der Niederlage abfinden.')),
    C.V('robet', 'роб+еть', 'impf', ['роб+ею, роб+еешь', 'роб+ел', 'pf. ороб+еть'], 'to be timid, to lose one’s nerve', 'schüchtern sein, sich nicht trauen',
      ex('Не [[роб+ей]], спрос+и преподав+ателя сам.', 'Don’t be shy — ask the teacher yourself.', 'Trau dich — frag den Lehrer selbst.')),
    C.V('dosazhdat', 'досажд+ать', 'impf', ['досажд+аю, досажд+аешь', 'досажд+ал', 'pf. досад+ить'], 'to annoy, to pester', 'ärgern, auf die Nerven gehen',
      ex('Сос+еди [[досажд+ают]] нам ш+умом по ноч+ам.', 'The neighbours pester us with noise at night.', 'Die Nachbarn gehen uns nachts mit ihrem Lärm auf die Nerven.')),
    C.V('unyvat', 'уныв+ать', 'impf', ['уныв+аю, уныв+аешь', 'уныв+ал', 'impf. only'], 'to lose heart, to be despondent', 'den Mut verlieren, verzagen',
      ex('Гл+авное — не [[уныв+ать]] и пр+обовать сн+ова.', 'The main thing is not to lose heart and to try again.', 'Hauptsache, man verliert nicht den Mut und versucht es noch einmal.')),
    C.A('zlopamyatnyy', 'злоп+амятный', 'unforgiving, (one who) bears grudges', 'nachtragend',
      ex('Он не [[злоп+амятный]] и б+ыстро забыв+ает об+иды.', 'He isn’t one to bear grudges and quickly forgets slights.', 'Er ist nicht nachtragend und vergisst Kränkungen schnell.')),
    C.A('nevozmutimyy', 'невозмут+имый', 'imperturbable, unflappable', 'gelassen, unerschütterlich',
      ex('Д+аже во вр+емя кр+изиса дир+ектор остав+ался [[невозмут+имым]].', 'Even during the crisis, the director remained unflappable.', 'Selbst während der Krise blieb der Direktor unerschütterlich.')),
    C.A('mnitelnyy', 'мн+ительный', 'overanxious, suspicious; hypochondriac', 'überängstlich, misstrauisch',
      ex('Мой д+ядя +очень [[мн+ительный]] и при мал+ейшем к+ашле идёт к врач+у.', 'My uncle is a real worrier and goes to the doctor at the slightest cough.', 'Mein Onkel ist ein ziemlicher Hypochonder und geht bei jedem Husten zum Arzt.')),
    C.A('tscheslavnyy', 'тщесл+авный', 'vain, status-hungry', 'eitel, ruhmsüchtig',
      ex('[[Тщесл+авный]] пол+итик д+умал т+олько о сво+ей карь+ере.', 'The vain politician thought only about his career.', 'Der eitle Politiker dachte nur an seine Karriere.'))
  ] });

  /* ---------- B1 · Everyday Core (+10) ---------- */
  var E = mk('ru-dec26b-every-', 'B1');
  GT.register({ tab: 'words', topic: 'everyday', items: [
    E.V('privykat', 'привык+ать', 'impf', ['привык+аю, привык+аешь', 'привык+ал', 'pf. прив+ыкнуть'], 'to get used to', 'sich gewöhnen (an)',
      ex('Я д+олго [[привык+ал]] к н+овому гр+афику.', 'It took me a long time to get used to the new schedule.', 'Ich habe lange gebraucht, um mich an den neuen Zeitplan zu gewöhnen.')),
    E.V('obeschat', 'обещ+ать', 'impf', ['обещ+аю, обещ+аешь', 'обещ+ал', 'pf. пообещ+ать'], 'to promise', 'versprechen',
      ex('Он [[обещ+ал]] позвон+ить, но так и не позвон+ил.', 'He promised to call but never did.', 'Er hat versprochen anzurufen, hat es aber nie getan.')),
    E.V('oshibatsya', 'ошиб+аться', 'impf', ['ошиб+аюсь, ошиб+аешься', 'ошиб+ался', 'pf. ошиб+иться'], 'to be mistaken, to make a mistake', 'sich irren',
      ex('+Если я не [[ошиб+аюсь]], магаз+ин закр+ыт по воскрес+еньям.', 'If I’m not mistaken, the shop is closed on Sundays.', 'Wenn ich mich nicht irre, ist der Laden sonntags geschlossen.')),
    E.V('napominat', 'напомин+ать', 'impf', ['напомин+аю, напомин+аешь', 'напомин+ал', 'pf. напомн+ить'], 'to remind', 'erinnern (an)',
      ex('[[Напомин+аю]], что з+автра собр+ание в д+евять.', 'Just a reminder that the meeting is tomorrow at nine.', 'Ich erinnere daran, dass die Versammlung morgen um neun ist.')),
    E.V('spravlyatsya', 'справл+яться', 'impf', ['справл+яюсь, справл+яешься', 'справл+ялся', 'pf. спр+авиться'], 'to cope, to manage', 'zurechtkommen, bewältigen',
      ex('Он+а хорош+о [[справл+яется]] с н+овой раб+отой.', 'She is coping well with her new job.', 'Sie kommt mit ihrer neuen Arbeit gut zurecht.')),
    E.V('udavatsya', 'удав+аться', 'impf', ['удаётся, уда+ются', 'удав+алось', 'pf. уд+аться'], 'to manage, to succeed (мне удаётся — I manage)', 'gelingen',
      ex('Мне р+едко [[удаётся]] в+ыспаться в б+удни.', 'I rarely manage to get enough sleep on weekdays.', 'Unter der Woche gelingt es mir selten, auszuschlafen.')),
    E.V('toropitsya', 'тороп+иться', 'impf', ['торопл+юсь, тор+опишься', 'тороп+ился', 'pf. потороп+иться'], 'to hurry', 'sich beeilen',
      ex('Не [[тороп+ись]], у нас ещё мн+ого вр+емени.', 'Don’t hurry, we still have plenty of time.', 'Beeil dich nicht, wir haben noch viel Zeit.')),
    E.D('nakonets', 'након+ец', 'finally, at last', 'endlich',
      ex('П+осле двух час+ов ожид+ания п+оезд [[након+ец]] пришёл.', 'After two hours of waiting, the train finally arrived.', 'Nach zwei Stunden Warten kam der Zug endlich.')),
    E.D('postepenno', 'постеп+енно', 'gradually', 'allmählich, nach und nach',
      ex('Я [[постеп+енно]] начин+аю поним+ать м+естных.', 'I’m gradually starting to understand the locals.', 'Ich fange allmählich an, die Einheimischen zu verstehen.')),
    E.D('vovremya', 'в+овремя', 'on time', 'pünktlich, rechtzeitig',
      ex('Авт+обус пришёл [[в+овремя]], и мы не опозд+али.', 'The bus came on time and we weren’t late.', 'Der Bus kam pünktlich, und wir waren nicht zu spät.'))
  ] });

  /* ---------- B1 · Food, Shopping & Money (+10) ---------- */
  var F = mk('ru-dec26b-food-', 'B1');
  GT.register({ tab: 'words', topic: 'food', items: [
    F.N('ingredient', 'ингреди+ент', 'm', 'ingredient', 'die Zutat',
      ex('Для +этого с+упа н+ужно всег+о пять [[ингреди+ентов]].', 'This soup needs only five ingredients.', 'Für diese Suppe braucht man nur fünf Zutaten.')),
    F.N('skovoroda', 'сковород+а', 'f', 'frying pan', 'die Pfanne',
      ex('Разогр+ейте м+асло на [[сковород+е]].', 'Heat the oil in a frying pan.', 'Erhitzen Sie das Öl in einer Pfanne.')),
    F.N('kastryulya', 'кастр+юля', 'f', 'saucepan, pot', 'der Topf',
      ex('Полож+ите карт+офель в больш+ую [[кастр+юлю]] с вод+ой.', 'Put the potatoes in a large pot of water.', 'Geben Sie die Kartoffeln in einen großen Topf mit Wasser.')),
    F.N('duhovka', 'дух+овка', 'f', 'oven', 'der Backofen',
      ex('Пир+ог печётся в [[дух+овке]] с+орок мин+ут.', 'The pie bakes in the oven for forty minutes.', 'Der Kuchen backt vierzig Minuten im Ofen.')),
    F.V('zharit', 'ж+арить', 'impf', ['ж+арю, ж+аришь', 'ж+арил', 'pf. пож+арить'], 'to fry', 'braten',
      ex('П+апа [[ж+арит]] я+ичницу на з+автрак.', 'Dad is frying eggs for breakfast.', 'Papa brät Spiegeleier zum Frühstück.')),
    F.V('varit', 'вар+ить', 'impf', ['вар+ю, в+аришь', 'вар+ил', 'pf. свар+ить'], 'to boil, to cook', 'kochen',
      ex('Б+абушка [[в+арит]] борщ по воскрес+еньям.', 'Grandma makes borscht on Sundays.', 'Oma kocht sonntags Borschtsch.')),
    F.V('probovat', 'пр+обовать', 'impf', ['пр+обую, пр+обуешь', 'пр+обовал', 'pf. попр+обовать'], 'to taste, to try', 'probieren, kosten',
      ex('Он всегд+а [[пр+обует]] н+овые блюд+а в путеш+ествиях.', 'He always tries new dishes when travelling.', 'Auf Reisen probiert er immer neue Gerichte.')),
    F.V('zakazyvat', 'зак+азывать', 'impf', ['зак+азываю, зак+азываешь', 'зак+азывал', 'pf. заказ+ать'], 'to order', 'bestellen',
      ex('Мы ч+асто [[зак+азываем]] п+иццу по п+ятницам.', 'We often order pizza on Fridays.', 'Freitags bestellen wir oft Pizza.')),
    F.N('portsiya', 'п+орция', 'f', 'portion, serving', 'die Portion',
      ex('В +этом каф+е +очень больш+ие [[п+орции]].', 'The portions in this café are very big.', 'In diesem Café sind die Portionen sehr groß.')),
    F.A('ostryy', '+острый', 'spicy, hot', 'scharf',
      ex('Я не ем сл+ишком [[+острую]] ед+у.', 'I don’t eat food that is too spicy.', 'Ich esse nichts, was zu scharf ist.'))
  ] });

  /* ---------- B1 · Leisure, Media & Culture (+10) ---------- */
  var L = mk('ru-dec26b-leis-', 'B1');
  GT.register({ tab: 'words', topic: 'leisure', items: [
    L.N('pohod', 'пох+од', 'm', 'hike, camping trip', 'die (mehrtägige) Wanderung, die Tour',
      ex('Л+етом мы х+одим в [[пох+од]] в г+оры.', 'In summer we go hiking in the mountains.', 'Im Sommer gehen wir in den Bergen wandern.')),
    L.N('rybalka', 'рыб+алка', 'f', 'fishing (as a pastime)', 'das Angeln',
      ex('П+апа уезж+ает на [[рыб+алку]] р+ано +утром.', 'Dad leaves to go fishing early in the morning.', 'Papa fährt frühmorgens zum Angeln.')),
    L.N('kruzhok', 'круж+ок', 'm', 'club, hobby group (for children)', 'die AG, der Kurs',
      ex('Д+очка х+одит в [[круж+ок]] рис+ования.', 'My daughter goes to an art club.', 'Meine Tochter geht in einen Malkurs.')),
    L.N('trenirovka', 'тренир+овка', 'f', 'training session, workout', 'das Training',
      ex('П+осле [[тренир+овки]] я всегд+а ч+увствую себ+я л+учше.', 'After a workout I always feel better.', 'Nach dem Training fühle ich mich immer besser.')),
    L.N('sorevnovanie', 'соревнов+ание', 'n', 'competition, contest', 'der Wettkampf',
      ex('Н+аша ком+анда в+ыиграла [[соревнов+ание]] по пл+аванию.', 'Our team won the swimming competition.', 'Unsere Mannschaft hat den Schwimmwettkampf gewonnen.')),
    L.N('bolelschik', 'бол+ельщик', 'm', 'fan, supporter', 'der Fan',
      ex('Стади+он был п+олон [[бол+ельщиков]].', 'The stadium was full of fans.', 'Das Stadion war voller Fans.')),
    L.V('razvlekatsya', 'развлек+аться', 'impf', ['развлек+аюсь, развлек+аешься', 'развлек+ался', 'pf. развл+ечься'], 'to have fun, to amuse oneself', 'sich amüsieren',
      ex('На выходн+ых молодёжь [[развлек+ается]] в ц+ентре г+орода.', 'At weekends young people have fun in the city centre.', 'Am Wochenende amüsieren sich die jungen Leute in der Innenstadt.')),
    L.V('fotografirovat', 'фотограф+ировать', 'impf', ['фотограф+ирую, фотограф+ируешь', 'фотограф+ировал', 'pf. сфотограф+ировать'], 'to photograph, to take pictures', 'fotografieren',
      ex('В +отпуске он+а [[фотограф+ирует]] всё подр+яд.', 'On holiday she photographs everything in sight.', 'Im Urlaub fotografiert sie einfach alles.')),
    L.V('uvlekatsya', 'увлек+аться', 'impf', ['увлек+аюсь, увлек+аешься', 'увлек+ался', 'pf. увл+ечься'], 'to be keen on, to be into', 'sich begeistern (für)',
      ex('Мой брат с д+етства [[увлек+ается]] ш+ахматами.', 'My brother has been into chess since childhood.', 'Mein Bruder begeistert sich seit seiner Kindheit für Schach.')),
    L.N('serial', 'сери+ал', 'm', 'TV series', 'die Serie',
      ex('Вчер+а я посмотр+ел весь [[сери+ал]] за од+ин в+ечер.', 'Yesterday I watched the whole series in one evening.', 'Gestern habe ich die ganze Serie an einem Abend geschaut.'))
  ] });

  /* ---------- B1 · Society, Nature & Education (+10) ---------- */
  var S = mk('ru-dec26b-soc-', 'B1');
  GT.register({ tab: 'words', topic: 'society', items: [
    S.N('deputat', 'депут+ат', 'm', 'member of parliament, deputy', 'der/die Abgeordnete',
      ex('[[Депут+аты]] обсужд+али н+овый зак+он о нал+огах.', 'The MPs discussed the new tax law.', 'Die Abgeordneten diskutierten das neue Steuergesetz.')),
    S.N('vlast', 'власть', 'f', 'power; (pl.) the authorities', 'die Macht; (Pl.) die Behörden',
      ex('М+естные [[вл+асти]] обещ+али отремонт+ировать дор+огу.', 'The local authorities promised to repair the road.', 'Die örtlichen Behörden versprachen, die Straße zu reparieren.')),
    S.N('pravitelstvo', 'прав+ительство', 'n', 'government', 'die Regierung',
      ex('[[Прав+ительство]] пов+ысило мин+имальную зарпл+ату.', 'The government raised the minimum wage.', 'Die Regierung hat den Mindestlohn erhöht.')),
    S.N('prazdnik', 'пр+аздник', 'm', 'holiday, celebration', 'der Feiertag, das Fest',
      ex('Н+овый год — с+амый люб+имый [[пр+аздник]] в Росс+ии.', 'New Year is the most popular holiday in Russia.', 'Neujahr ist das beliebteste Fest in Russland.')),
    S.N('obychay', 'об+ычай', 'm', 'custom, tradition', 'der Brauch',
      ex('По ст+арому [[об+ычаю]] гост+ей встреч+ают хл+ебом и с+олью.', 'According to an old custom, guests are welcomed with bread and salt.', 'Nach altem Brauch empfängt man Gäste mit Brot und Salz.')),
    S.N('religiya', 'рел+игия', 'f', 'religion', 'die Religion',
      ex('В шк+оле д+ети изуч+ают ист+орию мир+овых [[рел+игий]].', 'At school, children study the history of world religions.', 'In der Schule lernen die Kinder die Geschichte der Weltreligionen.')),
    S.N('naselenie', 'насел+ение', 'n', 'population', 'die Bevölkerung',
      ex('[[Насел+ение]] г+орода в+ыросло за д+есять лет.', 'The town’s population has grown over ten years.', 'Die Bevölkerung der Stadt ist in zehn Jahren gewachsen.')),
    S.N('bezrabotitsa', 'безраб+отица', 'f', 'unemployment', 'die Arbeitslosigkeit',
      ex('В реги+оне выс+окая [[безраб+отица]] сред+и молодёжи.', 'Youth unemployment in the region is high.', 'In der Region ist die Jugendarbeitslosigkeit hoch.')),
    S.N('bednost', 'б+едность', 'f', 'poverty', 'die Armut',
      ex('Прогр+амма должн+а сократ+ить [[б+едность]] в деревн+ях.', 'The programme is supposed to reduce poverty in villages.', 'Das Programm soll die Armut auf dem Land verringern.')),
    S.N('pensiya', 'п+енсия', 'f', 'pension; retirement', 'die Rente',
      ex('Мо+я б+абушка в+ышла на [[п+енсию]] в шестьдес+ят лет.', 'My grandmother retired at sixty.', 'Meine Oma ist mit sechzig in Rente gegangen.'))
  ] });
})();
