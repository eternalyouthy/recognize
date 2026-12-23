/* English C1: Behaviour & Attitude, Mind & Decisions, Power & Politics, Arts & Criticism. British spelling, original examples, permanent ids. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(o, level, ru, de, e, note) {
    o.level = level; o.ru = ru; o.de = de;
    o.examples = Array.isArray(e) ? e : [e];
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
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'c1_behaviour', name: 'Behaviour & Attitude', level: 'c1', desc: 'Sharp portraits of people: condescending, cunning, complacent, a grudge.', scenario: { ru: 'мы обсуждаем героев сериала или коллег из прошлого: кто хитрил, кто подлизывался, кто держался достойно. Ты — собеседник, который любит точные характеристики.', de: 'wir sprechen über Serienfiguren oder frühere Kollegen: wer intrigiert, wer sich eingeschleimt, wer Haltung bewahrt hat. Du liebst treffende Beschreibungen.' } });

  GT.register({ tab: 'words', topic: 'c1_behaviour', items: [
    W('en:w5:arrogant', 'adj', 'arrogant', 'C1', 'высокомерный, заносчивый', 'überheblich',
      ex('His [[arrogant]] smile annoyed everyone.', 'Его высокомерная улыбка всех разозлила.', 'Sein überhebliches Lächeln hat alle geärgert.')),
    W('en:w5:condescending', 'adj', 'condescending', 'C1', 'снисходительно-пренебрежительный', 'herablassend',
      ex('She replied in a [[condescending]] tone.', 'Она ответила снисходительным тоном.', 'Sie antwortete in herablassendem Ton.')),
    W('en:w5:complacent', 'adj', 'complacent', 'C1', 'самодовольный', 'selbstgefällig',
      ex('After three wins the team became [[complacent]].', 'После трёх побед команда расслабилась и возгордилась.', 'Nach drei Siegen wurde das Team selbstgefällig.')),
    W('en:w5:cunning', 'adj', 'cunning', 'C1', 'хитрый, пронырливый', 'gerissen',
      ex('The con man was more [[cunning]] than we thought.', 'Мошенник оказался хитрее, чем мы думали.', 'Der Betrüger war gerissener, als wir dachten.')),
    W('en:w5:devious', 'adj', 'devious', 'C1', 'коварный, подлый', 'hinterhältig',
      ex('That was a [[devious]] trick.', 'Это был коварный трюк.', 'Das war ein hinterhältiger Trick.')),
    W('en:w5:hypocritical', 'adj', 'hypocritical', 'C1', 'лицемерный', 'heuchlerisch',
      ex('It’s [[hypocritical]] to preach restraint and fly by private jet.', 'Лицемерно проповедовать скромность и летать на частном самолёте.', 'Es ist heuchlerisch, Verzicht zu predigen und Privatjet zu fliegen.')),
    W('en:w5:headstrong', 'adj', 'headstrong', 'C1', 'своенравный', 'eigensinnig',
      ex('She was [[headstrong]] even as a child.', 'Она с детства была своенравной.', 'Schon als Kind war sie eigensinnig.')),
    W('en:w5:composed', 'adj', 'composed', 'C1', 'невозмутимый, спокойный', 'gelassen',
      ex('He was remarkably [[composed]] in the face of criticism.', 'Он воспринял критику на удивление невозмутимо.', 'Er nahm die Kritik erstaunlich gelassen.')),
    W('en:w5:undeterred', 'adj', 'undeterred', 'C1', 'непоколебимый', 'unbeirrt',
      ex('She pursued her goal, [[undeterred]].', 'Она непоколебимо шла к своей цели.', 'Sie verfolgte ihr Ziel unbeirrt weiter.')),
    W('en:w5:obliging', 'adj', 'obliging', 'C1', 'предупредительный, любезный', 'zuvorkommend',
      ex('The staff were extremely [[obliging]].', 'Персонал был чрезвычайно любезен.', 'Das Personal war äußerst zuvorkommend.')),
    W('en:w5:fickle', 'adj', 'fickle', 'C1', 'переменчивый, непостоянный', 'wankelmütig',
      ex('The public is [[fickle]]: cheers today, boos tomorrow.', 'Публика переменчива: сегодня овации, завтра свист.', 'Das Publikum ist wankelmütig: heute Jubel, morgen Pfiffe.')),
    W('en:w5:meticulous', 'adj', 'meticulous', 'C1', 'скрупулёзный', 'akribisch',
      ex('He kept [[meticulous]] records of every expense.', 'Он скрупулёзно записывал каждую трату.', 'Er hat jede Ausgabe akribisch notiert.')),
    W('en:w5:resentful', 'adj', 'resentful', 'C1', 'обиженный, таящий обиду', 'voller Groll, verbittert',
      ex('She is still [[resentful]] about losing the job.', 'Она до сих пор таит обиду из-за потери работы.', 'Sie ist immer noch verbittert, weil sie die Stelle verloren hat.')),
    W('en:w5:hardened', 'adj', 'hardened', 'C1', 'чёрствый, прожжённый', 'abgebrüht',
      ex('Even [[hardened]] reporters were shocked.', 'Даже видавшие виды репортёры были потрясены.', 'Selbst abgebrühte Reporter waren schockiert.')),
    W('en:w5:shrewd', 'adj', 'shrewd', 'C1', 'ловкий, смекалистый', 'gewieft',
      ex('She is a [[shrewd]] negotiator.', 'Она ловкая переговорщица.', 'Sie ist eine gewiefte Verhandlerin.')),
    V('en:w5:ingratiate-oneself', 'ingratiate oneself', ['ingratiates oneself', 'ingratiated oneself', 'ingratiated oneself'], 'C1', 'заискивать, подлизываться', 'sich anbiedern',
      ex('He [[ingratiates himself]] with every new boss.', 'Он заискивает перед каждым новым начальником.', 'Er biedert sich bei jedem neuen Chef an.')),
    V('en:w5:snub', 'snub', ['snubs', 'snubbed', 'snubbed'], 'C1', 'оскорбить пренебрежением', 'brüskieren',
      ex('He [[snubbed]] his hosts by cancelling.', 'Своим отказом он оскорбил хозяев.', 'Mit der Absage hat er die Gastgeber brüskiert.')),
    V('en:w5:patronise', 'patronise', ['patronises', 'patronised', 'patronised'], 'C1', 'относиться свысока, опекать как маленького', 'bevormunden, herablassend behandeln',
      ex('Grown-up children don’t want to be [[patronised]].', 'Взрослые дети не хотят, чтобы за них всё решали.', 'Erwachsene Kinder wollen nicht bevormundet werden.')),
    V('en:w5:harass', 'harass', ['harasses', 'harassed', 'harassed'], 'C1', 'изводить, притеснять', 'schikanieren',
      ex('The landlord [[harassed]] the tenants for months.', 'Арендодатель месяцами изводил жильцов.', 'Der Vermieter schikanierte die Mieter monatelang.')),
    V('en:w5:show-off', 'show off', ['shows off', 'showed off', 'shown off'], 'C1', 'выпендриваться, хвастаться', 'angeben',
      ex('Stop [[showing off]]!', 'Хватит выпендриваться!', 'Hör auf anzugeben!')),
    V('en:w5:intimidate', 'intimidate', ['intimidates', 'intimidated', 'intimidated'], 'C1', 'запугивать', 'einschüchtern',
      ex('Don’t let his title [[intimidate]] you.', 'Пусть тебя не пугает его титул.', 'Lass dich von seinem Titel nicht einschüchtern.')),
    V('en:w5:talk-ones-way-out', 'talk one’s way out', ['talks one’s way out', 'talked one’s way out', 'talked one’s way out'], 'C1', 'отговариваться, выкручиваться', 'sich herausreden',
      ex('He always tries to [[talk his way out]] of it.', 'Он вечно пытается выкрутиться.', 'Er versucht immer, sich herauszureden.')),
    V('en:w5:empathise', 'empathise', ['empathises', 'empathised', 'empathised'], 'C1', 'прочувствовать, сопереживать', 'nachempfinden',
      ex('I can [[empathise]] with your anger.', 'Я хорошо понимаю твою злость.', 'Ich kann deinen Ärger gut nachempfinden.')),
    V('en:w5:repress', 'repress', ['represses', 'repressed', 'repressed'], 'C1', 'вытеснять (из сознания)', 'verdrängen',
      ex('He [[repressed]] the memory of the accident for years.', 'Он годами вытеснял из памяти ту аварию.', 'Er hat den Unfall jahrelang verdrängt.')),
    V('en:w5:pull-oneself-together', 'pull oneself together', ['pulls oneself together', 'pulled oneself together', 'pulled oneself together'], 'C1', 'взять себя в руки', 'sich zusammenreißen',
      ex('[[Pull yourself together]], the guests will be here any minute.', 'Возьми себя в руки, сейчас придут гости.', 'Reiß dich zusammen, gleich kommen die Gäste.')),
    N('en:w5:moral-courage', 'moral courage', '', 'C1', 'гражданское мужество', 'die Zivilcourage',
      ex('It takes [[moral courage]] to step in on the underground.', 'Чтобы вмешаться в метро, нужна гражданская смелость.', 'Es braucht Zivilcourage, um in der U-Bahn einzugreifen.')),
    N('en:w5:stance', 'stance', 'stances', 'C1', 'позиция (по вопросу); стойка', 'die Haltung',
      ex('The party has changed its [[stance]].', 'Партия изменила позицию.', 'Die Partei hat ihre Haltung geändert.')),
    N('en:w5:tact', 'tact', '', 'C1', 'чуткость, такт', 'das Fingerspitzengefühl',
      ex('Conversations like these require a lot of [[tact]].', 'Такие разговоры требуют большого такта.', 'Solche Gespräche verlangen viel Fingerspitzengefühl.')),
    N('en:w5:know-all', 'know-all', 'know-alls', 'C1', 'всезнайка', 'der Besserwisser',
      ex('Nobody likes a [[know-all]].', 'Всезнаек никто не любит.', 'Niemand mag Besserwisser.'))
  ]});

  topic({ id: 'c1_mind', name: 'Mind, Memory & Decisions', level: 'c1', desc: 'Thinking about thinking: to weigh up, a fallacy, hindsight, gut feeling.', scenario: { ru: 'разговор о трудном решении (переезд, смена профессии): что подсказывает интуиция, где мы себя обманываем. Ты — собеседник, который проверяет мои доводы.', de: 'ein Gespräch über eine schwere Entscheidung (Umzug, Berufswechsel): was das Bauchgefühl sagt und wo wir uns selbst täuschen. Du prüfst meine Argumente.' } });

  GT.register({ tab: 'words', topic: 'c1_mind', items: [
    V('en:w5:weigh-up', 'weigh up', ['weighs up', 'weighed up', 'weighed up'], 'C1', 'взвешивать (за и против)', 'abwägen',
      ex('We need to [[weigh up]] the costs and benefits carefully.', 'Нам нужно тщательно взвесить затраты и пользу.', 'Wir müssen Kosten und Nutzen sorgfältig abwägen.')),
    V('en:w5:ruminate', 'ruminate', ['ruminates', 'ruminated', 'ruminated'], 'C1', 'терзаться мыслями', 'grübeln',
      ex('She often [[ruminates]] about decisions at night.', 'По ночам она часто терзается мыслями о решениях.', 'Nachts grübelt sie oft über Entscheidungen.')),
    V('en:w5:recollect', 'recollect', ['recollects', 'recollected', 'recollected'], 'C1', 'припоминать', 'sich entsinnen',
      ex('As far as I [[recollect]], that was in May.', 'Насколько я припоминаю, это было в мае.', 'Soweit ich mich entsinne, war das im Mai.')),
    V('en:w5:speculate', 'speculate', ['speculates', 'speculated', 'speculated'], 'C1', 'строить догадки', 'mutmaßen',
      ex('We can only [[speculate]] about the reasons.', 'О причинах можно только догадываться.', 'Über die Gründe kann man nur mutmaßen.')),
    V('en:w5:fathom', 'fathom', ['fathoms', 'fathomed', 'fathomed'], 'C1', 'докапываться до сути', 'ergründen',
      ex('No one could [[fathom]] his motives.', 'Никто не мог понять его мотивов.', 'Niemand konnte seine Motive ergründen.')),
    V('en:w5:see-through', 'see through', ['sees through', 'saw through', 'seen through'], 'C1', 'видеть насквозь, раскусить', 'durchschauen',
      ex('She [[saw through]] his excuses at once.', 'Она сразу раскусила его отговорки.', 'Sie hat seine Ausreden sofort durchschaut.')),
    V('en:w5:question', 'question', ['questions', 'questioned', 'questioned'], 'C1', 'подвергать сомнению, критически осмысливать', 'hinterfragen',
      ex('You should always [[question]] statistics.', 'Статистику всегда стоит критически проверять.', 'Man sollte Statistiken immer hinterfragen.')),
    V('en:w5:commit-oneself', 'commit oneself', ['commits oneself', 'committed oneself', 'committed oneself'], 'C1', 'определиться, связать себя решением', 'sich festlegen',
      ex('I don’t want to [[commit myself]] yet.', 'Я пока не хочу принимать окончательное решение.', 'Ich möchte mich noch nicht festlegen.')),
    V('en:w5:waver', 'waver', ['wavers', 'wavered', 'wavered'], 'C1', 'колебаться', 'schwanken',
      ex('I’m still [[wavering]] between two offers.', 'Я всё ещё колеблюсь между двумя предложениями.', 'Ich schwanke noch zwischen zwei Angeboten.')),
    N('en:w5:gut-feeling', 'gut feeling', 'gut feelings', 'C1', 'интуиция, чутьё', 'das Bauchgefühl',
      ex('My [[gut feeling]] tells me something’s wrong.', 'Интуиция подсказывает мне: что-то не так.', 'Mein Bauchgefühl sagt mir, dass etwas nicht stimmt.')),
    N('en:w5:hunch', 'hunch', 'hunches', 'C1', 'предчувствие, догадка', 'die Ahnung',
      ex('I had a [[hunch]] you’d come.', 'У меня было предчувствие, что ты придёшь.', 'Ich hatte so eine Ahnung, dass du kommst.')),
    N('en:w5:intellect', 'intellect', '', 'C1', 'рассудок, ум', 'der Verstand',
      ex('She has a sharp [[intellect]].', 'У неё острый ум.', 'Sie hat einen scharfen Verstand.')),
    N('en:w5:reason', 'reason', '', 'C1', 'разум', 'die Vernunft',
      ex('In the end [[reason]] prevailed.', 'В конце концов победил разум.', 'Am Ende siegte die Vernunft.')),
    N('en:w5:insight', 'insight', 'insights', 'C1', 'понимание, прозрение', 'die Einsicht',
      ex('Her book offers surprising [[insights]].', 'В её книге есть неожиданные прозрения.', 'Ihr Buch bietet überraschende Einsichten.')),
    N('en:w5:dilemma', 'dilemma', 'dilemmas', 'C1', 'дилемма', 'das Dilemma',
      ex('He is caught in a moral [[dilemma]].', 'Он столкнулся с моральной дилеммой.', 'Er steckt in einem moralischen Dilemma.')),
    N('en:w5:inner-conflict', 'inner conflict', 'inner conflicts', 'C1', 'внутренний разлад', 'der Zwiespalt',
      ex('I have an [[inner conflict]] over whether to accept.', 'Я разрываюсь: соглашаться или нет.', 'Ich bin im Zwiespalt, ob ich zusagen soll.')),
    N('en:w5:sense-of-proportion', 'sense of proportion', '', 'C1', 'чувство меры', 'das Augenmaß',
      ex('Politics needs passion and a [[sense of proportion]].', 'Политике нужны страсть и чувство меры.', 'Politik braucht Leidenschaft und Augenmaß.')),
    N('en:w5:blind-spot', 'blind spot', 'blind spots', 'C1', 'слепое пятно', 'der blinde Fleck',
      ex('Everyone has their [[blind spots]].', 'У каждого есть свои слепые пятна.', 'Jeder Mensch hat seine blinden Flecken.')),
    N('en:w5:thought-experiment', 'thought experiment', 'thought experiments', 'C1', 'мысленный эксперимент', 'das Gedankenspiel',
      ex('Let’s do a little [[thought experiment]].', 'Давайте проведём небольшой мысленный эксперимент.', 'Machen wir ein kleines Gedankenspiel.')),
    N('en:w5:arbitrariness', 'arbitrariness', '', 'C1', 'произвол', 'die Willkür',
      ex('The selection was pure [[arbitrariness]].', 'Отбор был чистым произволом.', 'Die Auswahl war reine Willkür.')),
    N('en:w5:foresight', 'foresight', '', 'C1', 'дальновидность', 'die Weitsicht',
      ex('With a little more [[foresight]] this wouldn’t have happened.', 'Будь мы дальновиднее, этого бы не случилось.', 'Mit etwas mehr Weitsicht wäre das nicht passiert.')),
    N('en:w5:hindsight', 'hindsight', '', 'C1', 'взгляд назад, ретроспектива', 'die Rückschau',
      ex('In [[hindsight]] everything seems logical.', 'Задним числом всё кажется логичным.', 'In der Rückschau erscheint alles logisch.')),
    W('en:w5:subconscious', 'adj', 'subconscious', 'C1', 'бессознательный', 'unbewusst',
      ex('Many of our decisions are [[subconscious]].', 'Многие решения мы принимаем бессознательно.', 'Viele Entscheidungen treffen wir unbewusst.')),
    W('en:w5:astute', 'adj', 'astute', 'C1', 'проницательный', 'scharfsinnig',
      ex('That was an [[astute]] observation.', 'Это было проницательное наблюдение.', 'Das war eine scharfsinnige Beobachtung.')),
    W('en:w5:conclusive', 'adj', 'conclusive', 'C1', 'неоспоримый, окончательный (о доказательствах)', 'schlüssig, eindeutig',
      ex('The theory is coherent, but the evidence isn’t [[conclusive]].', 'Теория логична, но доказательства не окончательны.', 'Die Theorie ist in sich stimmig, aber die Beweise sind nicht schlüssig.')),
    W('en:w5:far-fetched', 'adj', 'far-fetched', 'C1', 'нелепый, притянутый за уши', 'abwegig',
      ex('The idea isn’t so [[far-fetched]].', 'Идея не такая уж нелепая.', 'Die Idee ist gar nicht so abwegig.')),
    W('en:w5:ingrained', 'adj', 'ingrained', 'C1', 'укоренившийся, застарелый', 'eingefahren',
      ex('It’s hard to change [[ingrained]] patterns of thought.', 'Трудно изменить укоренившиеся шаблоны мышления.', 'Es ist schwer, eingefahrene Denkmuster zu ändern.'))
  ]});

  topic({ id: 'c1_politics', name: 'Power, Politics & Justice', level: 'c1', desc: 'The language of the front page: to backpedal, a loophole, a landslide, to water down.', scenario: { ru: 'разговор о новости с первой полосы: кто чего добивается, кому это выгодно, к чему приведёт. Ты — внимательный читатель газет с другой точкой зрения.', de: 'ein Gespräch über eine Schlagzeile: wer was erreichen will, wem es nützt und wohin es führt. Du liest viel Zeitung und siehst die Sache anders.' } });

  GT.register({ tab: 'words', topic: 'c1_politics', items: [
    N('en:w5:loophole', 'loophole', 'loopholes', 'C1', 'лазейка', 'das Schlupfloch',
      ex('Corporations use every [[loophole]] in tax law.', 'Корпорации используют каждую лазейку в налоговом праве.', 'Konzerne nutzen jedes Schlupfloch im Steuerrecht.')),
    N('en:w5:u-turn', 'U-turn', 'U-turns', 'C1', 'резкий разворот (политики)', 'die Kehrtwende',
      ex('The government performed a [[U-turn]].', 'Правительство резко сменило курс.', 'Die Regierung vollzog eine Kehrtwende.')),
    N('en:w5:landslide-victory', 'landslide victory', 'landslide victories', 'C1', 'сокрушительная победа', 'der Erdrutschsieg',
      ex('The opposition won a [[landslide victory]].', 'Оппозиция одержала сокрушительную победу.', 'Die Opposition errang einen Erdrutschsieg.')),
    N('en:w5:concession', 'concession', 'concessions', 'C1', 'уступка', 'das Zugeständnis',
      ex('Both sides have to make [[concessions]].', 'Обе стороны должны пойти на уступки.', 'Beide Seiten müssen Zugeständnisse machen.')),
    N('en:w5:stalemate', 'stalemate', 'stalemates', 'C1', 'патовая ситуация', 'die Pattsituation',
      ex('There was a [[stalemate]] after the election.', 'После выборов сложилась патовая ситуация.', 'Nach der Wahl herrschte eine Pattsituation.')),
    N('en:w5:bribery', 'bribery', '', 'C1', 'взяточничество, подкуп', 'die Bestechung',
      ex('He is accused of [[bribery]].', 'Его обвиняют во взяточничестве.', 'Ihm wird Bestechung vorgeworfen.')),
    N('en:w5:nepotism', 'nepotism', '', 'C1', 'кумовство', 'die Vetternwirtschaft',
      ex('The press accuses him of [[nepotism]].', 'Пресса обвиняет его в кумовстве.', 'Die Presse wirft ihm Vetternwirtschaft vor.')),
    N('en:w5:mouthpiece', 'mouthpiece', 'mouthpieces', 'C1', 'рупор', 'das Sprachrohr',
      ex('The channel is regarded as a [[mouthpiece]] of the government.', 'Канал считают рупором правительства.', 'Der Sender gilt als Sprachrohr der Regierung.')),
    N('en:w5:uprising', 'uprising', 'uprisings', 'C1', 'восстание', 'der Aufstand',
      ex('The [[uprising]] was brutally put down.', 'Восстание было жестоко подавлено.', 'Der Aufstand wurde blutig niedergeschlagen.')),
    N('en:w5:ceasefire', 'ceasefire', 'ceasefires', 'C1', 'перемирие', 'der Waffenstillstand',
      ex('The [[ceasefire]] lasted only two days.', 'Перемирие продержалось всего два дня.', 'Der Waffenstillstand hielt nur zwei Tage.')),
    N('en:w5:closing-of-ranks', 'closing of ranks', '', 'C1', 'сплочение, единый фронт', 'der Schulterschluss',
      ex('After the attack there was a [[closing of ranks]] among the parties.', 'После теракта партии стремились сплотиться.', 'Nach dem Anschlag suchten die Parteien den Schulterschluss.')),
    N('en:w5:tug-of-war', 'tug-of-war', 'tugs-of-war', 'C1', 'перетягивание каната', 'das Tauziehen',
      ex('The [[tug-of-war]] over the budget goes on.', 'Перетягивание каната вокруг бюджета продолжается.', 'Das Tauziehen um den Haushalt geht weiter.')),
    N('en:w5:leeway', 'leeway', '', 'C1', 'свобода действий, простор', 'der Spielraum',
      ex('Local authorities have hardly any financial [[leeway]].', 'У муниципалитетов почти нет финансовой свободы.', 'Die Kommunen haben kaum finanziellen Spielraum.')),
    V('en:w5:backpedal', 'backpedal', ['backpedals', 'backpedalled', 'backpedalled'], 'C1', 'идти на попятную', 'zurückrudern',
      ex('After massive criticism the minister [[backpedalled]].', 'После шквала критики министр пошла на попятную.', 'Nach massiver Kritik ruderte die Ministerin zurück.')),
    V('en:w5:water-down', 'water down', ['waters down', 'watered down', 'watered down'], 'C1', 'размывать, выхолащивать', 'verwässern',
      ex('The bill was [[watered down]] beyond recognition.', 'Законопроект размыли до неузнаваемости.', 'Der Entwurf wurde bis zur Unkenntlichkeit verwässert.')),
    V('en:w5:infiltrate', 'infiltrate', ['infiltrates', 'infiltrated', 'infiltrated'], 'C1', 'внедряться, проникать изнутри', 'unterwandern',
      ex('Extremists tried to [[infiltrate]] the club.', 'Экстремисты пытались внедриться в объединение.', 'Extremisten versuchten, den Verein zu unterwandern.')),
    V('en:w5:outlaw', 'outlaw', ['outlaws', 'outlawed', 'outlawed'], 'C1', 'объявить вне закона, запретить', 'ächten',
      ex('Chemical weapons are [[outlawed]] internationally.', 'Химическое оружие запрещено во всём мире.', 'Chemische Waffen sind international geächtet.')),
    V('en:w5:cover-up', 'cover up', ['covers up', 'covered up', 'covered up'], 'C1', 'замять, скрыть следы', 'vertuschen',
      ex('The authority tried to [[cover up]] the mistake.', 'Ведомство пыталось замять ошибку.', 'Die Behörde versuchte, den Fehler zu vertuschen.')),
    V('en:w5:exploit', 'exploit', ['exploits', 'exploited', 'exploited'], 'C1', 'использовать в своих целях', 'instrumentalisieren',
      ex('The victims’ suffering is being [[exploited]] for political ends.', 'Страдания жертв используют в политических целях.', 'Das Leid der Opfer wird politisch instrumentalisiert.')),
    V('en:w5:rebel', 'rebel', ['rebels', 'rebelled', 'rebelled'], 'C1', 'восставать, бунтовать', 'aufbegehren',
      ex('Young people are [[rebelling]] against old rules.', 'Молодёжь бунтует против старых правил.', 'Die Jugend begehrt gegen alte Regeln auf.')),
    W('en:w5:unlawful', 'adj', 'unlawful', 'C1', 'противоправный', 'rechtswidrig',
      ex('The court declared the measure [[unlawful]].', 'Суд признал эту меру противоправной.', 'Das Gericht erklärte die Maßnahme für rechtswidrig.')),
    W('en:w5:capable-of-winning-a-majority', 'adj', 'capable of winning a majority', 'C1', 'способный получить большинство', 'mehrheitsfähig',
      ex('The compromise isn’t [[capable of winning a majority]].', 'Этот компромисс не наберёт большинства.', 'Der Kompromiss ist nicht mehrheitsfähig.')),
    W('en:w5:cross-party', 'adj', 'cross-party', 'C1', 'межпартийный', 'parteiübergreifend',
      ex('There is [[cross-party]] support.', 'Есть поддержка всех партий.', 'Es gibt parteiübergreifende Zustimmung.'))
  ]});

  topic({ id: 'c1_arts', name: 'Arts, Books & Criticism', level: 'c1', desc: 'Reviewing books, films and exhibitions: gripping, haunting, contrived, overrated.', scenario: { ru: 'мы только что вышли из кино или с выставки и спорим о впечатлениях. Ты — придирчивый критик.', de: 'wir kommen gerade aus dem Kino oder einer Ausstellung und streiten über unsere Eindrücke. Du bist ein strenger Kritiker.' } });

  GT.register({ tab: 'words', topic: 'c1_arts', items: [
    N('en:w5:scathing-review', 'scathing review', 'scathing reviews', 'C1', 'разгромная рецензия', 'der Verriss',
      ex('The film was a success despite several [[scathing reviews]].', 'Несмотря на разгромные рецензии, фильм имел успех.', 'Trotz mehrerer Verrisse war der Film ein Erfolg.')),
    N('en:w5:zeitgeist', 'zeitgeist', '', 'C1', 'дух времени', 'der Zeitgeist',
      ex('The series captures the [[zeitgeist]] perfectly.', 'Сериал точно передаёт дух времени.', 'Die Serie trifft genau den Zeitgeist.')),
    N('en:w5:narrative-thread', 'narrative thread', 'narrative threads', 'C1', 'сюжетная линия', 'der Erzählstrang',
      ex('In the end all the [[narrative threads]] come together.', 'В конце все сюжетные линии сходятся.', 'Am Ende laufen alle Erzählstränge zusammen.')),
    V('en:w5:captivate', 'captivate', ['captivates', 'captivated', 'captivated'], 'C1', 'захватывать, увлекать', 'fesseln',
      ex('The book [[captivated]] me from the first page.', 'Книга захватила меня с первой страницы.', 'Das Buch hat mich von der ersten Seite an gefesselt.')),
    V('en:w5:embody', 'embody', ['embodies', 'embodied', 'embodied'], 'C1', 'воплощать, олицетворять', 'verkörpern',
      ex('She [[embodies]] everything the party stands for.', 'Она олицетворяет всё, за что выступает партия.', 'Sie verkörpert alles, wofür die Partei steht.')),
    V('en:w5:depict', 'depict', ['depicts', 'depicted', 'depicted'], 'C1', 'описывать, изображать', 'schildern',
      ex('The author [[depicts]] life in the country.', 'Автор описывает жизнь в деревне.', 'Der Autor schildert das Leben auf dem Land.')),
    V('en:w5:caricature', 'caricature', ['caricatures', 'caricatured', 'caricatured'], 'C1', 'изображать карикатурно', 'karikieren',
      ex('The novel [[caricatures]] the middle classes.', 'Роман карикатурно изображает буржуазию.', 'Der Roman karikiert das Bürgertum.')),
    V('en:w5:abridge', 'abridge', ['abridges', 'abridged', 'abridged'], 'C1', 'сокращать', 'kürzen',
      ex('The text was [[abridged]] for the audiobook.', 'Для аудиокниги текст сократили.', 'Für das Hörbuch wurde der Text gekürzt.')),
    W('en:w5:multifaceted', 'adj', 'multifaceted', 'C1', 'многогранный, многослойный', 'vielschichtig',
      ex('It’s a [[multifaceted]] character.', 'Это многогранный персонаж.', 'Es ist eine vielschichtige Figur.')),
    W('en:w5:haunting', 'adj', 'haunting', 'C1', 'проникновенный, пронзительный', 'eindringlich',
      ex('The photo has a [[haunting]] beauty.', 'В этой фотографии пронзительная красота.', 'Das Foto ist von eindringlicher Schönheit.')),
    W('en:w5:kitschy', 'adj', 'kitschy', 'C1', 'китчевый, слащавый', 'kitschig',
      ex('The ending was too [[kitschy]] for me.', 'Конец показался мне слишком слащавым.', 'Das Ende war mir zu kitschig.')),
    W('en:w5:long-drawn-out', 'adj', 'long-drawn-out', 'C1', 'затянутый', 'langatmig',
      ex('The middle section is a bit [[long-drawn-out]].', 'Средняя часть немного затянута.', 'Der Mittelteil ist etwas langatmig.')),
    W('en:w5:subtle', 'adj', 'subtle', 'C1', 'с подтекстом, тонкий', 'hintergründig',
      ex('Her [[subtle]] humour isn’t to everyone’s taste.', 'Её тонкий юмор нравится не каждому.', 'Ihr hintergründiger Humor gefällt nicht jedem.')),
    W('en:w5:pioneering', 'adj', 'pioneering', 'C1', 'новаторский', 'bahnbrechend',
      ex('The building was [[pioneering]] for its time.', 'Для своего времени это здание было новаторским.', 'Für seine Zeit war das Gebäude bahnbrechend.')),
    W('en:w5:timeless', 'adj', 'timeless', 'C1', 'вневременной', 'zeitlos',
      ex('The design is simple and [[timeless]].', 'Дизайн простой и вне времени.', 'Das Design ist schlicht und zeitlos.')),
    W('en:w5:unmistakable', 'adj', 'unmistakable', 'C1', 'неповторимый, узнаваемый', 'unverwechselbar',
      ex('His voice is [[unmistakable]].', 'Его голос ни с чем не спутаешь.', 'Seine Stimme ist unverwechselbar.')),
    W('en:w5:bleak', 'adj', 'bleak', 'C1', 'безотрадный, унылый', 'trostlos',
      ex('The novel paints a [[bleak]] picture of the future.', 'Роман рисует безотрадную картину будущего.', 'Der Roman zeichnet ein trostloses Bild der Zukunft.')),
    W('en:w5:flawless', 'adj', 'flawless', 'C1', 'безупречный', 'makellos',
      ex('Her technique is [[flawless]].', 'Её техника безупречна.', 'Ihre Technik ist makellos.')),
    W('en:w5:contrived', 'adj', 'contrived', 'C1', 'надуманный, вымученный', 'gekünstelt',
      ex('The dialogue feels [[contrived]].', 'Диалоги кажутся вымученными.', 'Die Dialoge wirken gekünstelt.'))
  ]});
})();
