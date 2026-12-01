/* German C1 · Nuanced Feelings & Character (2026-12-01). Fine shades of emotion and character for C1 speakers.
 * Learning content: ru = meaning, en = English gloss; examples { de, ru, en }. */
(function () {
  'use strict';
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function N(id, article, t, plural, ru, en, e) {
    var o = { id: 'c1-emo-' + id, pos: 'noun', article: article, t: t, de: t, ru: ru, en: en, level: 'C1', examples: [e] };
    if (plural) o.plural = plural;
    return o;
  }
  function V(id, t, forms, ru, en, e) {
    return { id: 'c1-emo-' + id, pos: 'verb', t: t, de: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, ru: ru, en: en, level: 'C1', examples: [e] };
  }
  function A(id, t, ru, en, e) {
    return { id: 'c1-emo-' + id, pos: 'adj', t: t, de: t, ru: ru, en: en, level: 'C1', examples: [e] };
  }

  GT.packs.de.config.TOPICS.words.push({
    id: 'c1_emotions',
    name: 'Nuanced Feelings & Character',
    level: 'c1',
    group: 'C1 topics · growing',
    desc: 'Fine shades of emotion and character: resentment, awe, unease, humility, composure.',
    scenario: 'разговор со старым другом о самых сильных переживаниях последних лет: что радовало, что задевало и чему вы научились. Ты — друг.'
  });

  GT.register({ tab: 'words', topic: 'c1_emotions', items: [
    N('wehmut', 'die', 'Wehmut', '', 'светлая грусть, ностальгия', 'wistful melancholy, nostalgia',
      ex('Mit [[Wehmut]] dachte sie an die Sommer ihrer Kindheit zurück.', 'С грустью она вспоминала лето своего детства.', 'She thought back wistfully to the summers of her childhood.')),
    N('genugtuung', 'die', 'Genugtuung', '', 'удовлетворение (от восстановленной справедливости)', 'satisfaction, vindication',
      ex('Mit [[Genugtuung]] stellte er fest, dass man ihm endlich recht gab.', 'Он с удовлетворением отметил, что за ним наконец признали правоту.', 'He noted with satisfaction that people were finally admitting he was right.')),
    N('missgunst', 'die', 'Missgunst', '', 'зависть, недоброжелательность', 'envy, resentment (of others’ success)',
      ex('Ihr schneller Aufstieg weckte bei manchen Kollegen [[Missgunst]].', 'Её быстрый карьерный рост вызвал у некоторых коллег зависть.', 'Her rapid rise aroused envy among some colleagues.')),
    N('befangenheit', 'die', 'Befangenheit', '', 'скованность, смущение; (юр.) предвзятость', 'self-consciousness; (law) bias',
      ex('Vor großem Publikum verlor er nach und nach seine [[Befangenheit]].', 'Перед большой аудиторией он постепенно избавился от скованности.', 'In front of a large audience, he gradually lost his self-consciousness.')),
    N('beklommenheit', 'die', 'Beklommenheit', '', 'тревожное стеснение в груди, гнетущее чувство', 'unease, apprehension',
      ex('Mit leichter [[Beklommenheit]] öffnete sie den Brief vom Gericht.', 'С лёгкой тревогой она открыла письмо из суда.', 'With slight unease, she opened the letter from the court.')),
    N('ehrfurcht', 'die', 'Ehrfurcht', '', 'благоговение, глубокое почтение', 'awe, reverence',
      ex('Die Besucher standen voller [[Ehrfurcht]] vor dem jahrhundertealten Dom.', 'Посетители с благоговением стояли перед многовековым собором.', 'The visitors stood in awe before the centuries-old cathedral.')),
    N('haeme', 'die', 'Häme', '', 'злорадство, ехидство', 'malicious glee, gloating',
      ex('Die [[Häme]] in den Kommentaren zu seinem Rücktritt war kaum zu übersehen.', 'Злорадство в комментариях к его отставке трудно было не заметить.', 'The gloating in the comments on his resignation was hard to miss.')),
    N('groll', 'der', 'Groll', '', 'затаённая обида, злоба', 'grudge, resentment',
      ex('Auch Jahre später hegte er noch [[Groll]] gegen seinen früheren Chef.', 'Даже спустя годы он всё ещё держал обиду на бывшего начальника.', 'Even years later, he still bore a grudge against his former boss.')),
    N('verbitterung', 'die', 'Verbitterung', '', 'горечь, озлобленность', 'bitterness, embitterment',
      ex('Nach der Kündigung sprach aus jedem seiner Sätze tiefe [[Verbitterung]].', 'После увольнения в каждой его фразе звучала глубокая горечь.', 'After his dismissal, every sentence he spoke was full of deep bitterness.')),
    N('demut', 'die', 'Demut', '', 'смирение, скромность', 'humility',
      ex('Der Preisträger nahm die Auszeichnung mit großer [[Demut]] entgegen.', 'Лауреат принял награду с большим смирением.', 'The winner accepted the award with great humility.')),
    N('zuversicht', 'die', 'Zuversicht', '', 'уверенность в хорошем исходе, оптимизм', 'confidence, optimism',
      ex('Trotz der Rückschläge blickt das Team mit [[Zuversicht]] auf die nächste Saison.', 'Несмотря на неудачи, команда с оптимизмом смотрит на следующий сезон.', 'Despite the setbacks, the team looks ahead to next season with confidence.')),
    V('hadern', 'hadern', ['hadert', 'haderte', 'hat gehadert'], 'не мочь смириться, роптать (mit + Dat.)', 'to struggle to come to terms with',
      ex('Er [[hadert]] noch immer damit, das Studium abgebrochen zu haben.', 'Он до сих пор не может смириться с тем, что бросил учёбу.', 'He is still struggling to come to terms with having dropped out of university.')),
    V('verzagen', 'verzagen', ['verzagt', 'verzagte', 'hat verzagt'], 'падать духом, отчаиваться', 'to lose heart, to despair',
      ex('Nach der dritten Absage drohte sie zu [[verzagen]].', 'После третьего отказа она была близка к тому, чтобы пасть духом.', 'After the third rejection, she was close to losing heart.')),
    V('ereifern', 'sich ereifern', ['ereifert sich', 'ereiferte sich', 'hat sich ereifert'], 'горячиться, распаляться', 'to get worked up',
      ex('Bei politischen Themen [[ereifert sich]] mein Onkel jedes Mal.', 'Когда речь заходит о политике, мой дядя каждый раз горячится.', 'My uncle gets worked up every time politics comes up.')),
    V('beschwichtigen', 'beschwichtigen', ['beschwichtigt', 'beschwichtigte', 'hat beschwichtigt'], 'успокаивать, умиротворять (недовольных)', 'to placate, to appease',
      ex('Der Sprecher versuchte, die aufgebrachten Anwohner zu [[beschwichtigen]].', 'Пресс-секретарь пытался успокоить возмущённых жителей.', 'The spokesperson tried to placate the angry residents.')),
    A('nachtragend', 'nachtragend', 'злопамятный', 'unforgiving, resentful',
      ex('Zum Glück ist sie nicht [[nachtragend]] und hat mir den Fehler längst verziehen.', 'К счастью, она не злопамятна и давно простила мне эту ошибку.', 'Luckily she doesn’t bear grudges and forgave me for the mistake long ago.')),
    A('besonnen', 'besonnen', 'рассудительный, хладнокровный', 'level-headed, prudent',
      ex('In der Krise reagierte die Ärztin ruhig und [[besonnen]].', 'В кризисной ситуации врач отреагировала спокойно и рассудительно.', 'In the crisis, the doctor stayed calm and level-headed.')),
    A('unbeirrt', 'unbeirrt', 'непоколебимый; непоколебимо, не сбиваясь', 'unwavering(ly), undeterred',
      ex('Trotz aller Kritik verfolgte er [[unbeirrt]] sein Ziel.', 'Несмотря на всю критику, он непоколебимо шёл к своей цели.', 'Despite all the criticism, he pursued his goal undeterred.')),
    A('verbissen', 'verbissen', 'упорный, ожесточённый', 'dogged, grim',
      ex('Die Spieler kämpften [[verbissen]] um jeden Ball.', 'Игроки ожесточённо боролись за каждый мяч.', 'The players fought doggedly for every ball.')),
    A('schadenfroh', 'schadenfroh', 'злорадный', 'gloating, malicious',
      ex('Mit einem [[schadenfrohen]] Grinsen sah er zu, wie sein Bruder ins Wasser fiel.', 'Со злорадной ухмылкой он смотрел, как брат падает в воду.', 'With a gloating grin, he watched his brother fall into the water.'))
  ] });
})();
