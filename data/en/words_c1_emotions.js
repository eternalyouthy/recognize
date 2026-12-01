/* English C1 · Nuanced Feelings & Character (2026-12-01). British spelling, original examples, permanent ids.
 * Glosses: ru + de; examples { t, ru, de }. */
(function () {
  'use strict';
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function N(id, t, plural, ru, de, e) {
    var o = { id: 'en:c1emo:' + id, t: t, level: 'C1', pos: 'noun', ru: ru, de: de, examples: [e] };
    if (plural) o.plural = plural;
    return o;
  }
  function V(id, t, forms, ru, de, e) {
    return { id: 'en:c1emo:' + id, t: t, level: 'C1', pos: 'verb', forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, ru: ru, de: de, examples: [e] };
  }
  function A(id, t, ru, de, e) {
    return { id: 'en:c1emo:' + id, t: t, level: 'C1', pos: 'adj', ru: ru, de: de, examples: [e] };
  }

  GT.packs.en.config.TOPICS.words.push({
    id: 'c1_emotions',
    name: 'Nuanced Feelings & Character',
    level: 'c1',
    group: 'C1 topics · growing',
    desc: 'Fine shades of emotion and character: resentment, awe, unease, humility, composure.',
    scenario: {
      ru: 'Разговор со старым другом о самых сильных переживаниях последних лет: что радовало, что задевало и чему вы научились. Ты — друг.',
      de: 'Ein Gespräch mit einem alten Freund über die stärksten Gefühle der letzten Jahre: was dich gefreut, was dich gekränkt und was du gelernt hast. Du bist der Freund.'
    }
  });

  GT.register({ tab: 'words', topic: 'c1_emotions', items: [
    N('indignation', 'indignation', '', 'негодование, возмущение', 'die Empörung, die Entrüstung',
      ex('The decision to close the library was met with [[indignation]].', 'Решение закрыть библиотеку вызвало негодование.', 'Die Entscheidung, die Bibliothek zu schließen, stieß auf Empörung.')),
    N('apprehension', 'apprehension', '', 'тревога, опасение', 'die Beklommenheit, die Besorgnis',
      ex('She waited for the results with some [[apprehension]].', 'Она ждала результатов с некоторой тревогой.', 'Sie wartete mit einiger Beklommenheit auf die Ergebnisse.')),
    N('remorse', 'remorse', '', 'раскаяние, угрызения совести', 'die Reue',
      ex('He showed no [[remorse]] for what he had done.', 'Он не выказал никакого раскаяния за содеянное.', 'Er zeigte keinerlei Reue für seine Tat.')),
    N('elation', 'elation', '', 'ликование, восторг', 'die Hochstimmung, der Jubel',
      ex('There was a feeling of [[elation]] in the dressing room after the win.', 'После победы в раздевалке царило ликование.', 'Nach dem Sieg herrschte in der Kabine Hochstimmung.')),
    N('spite', 'spite', '', 'злоба, желание досадить', 'die Gehässigkeit, die Boshaftigkeit',
      ex('I think she said it out of [[spite]], not because it was true.', 'Думаю, она сказала это назло, а не потому, что это правда.', 'Ich glaube, sie hat das aus Gehässigkeit gesagt, nicht weil es stimmte.')),
    N('awe', 'awe', '', 'благоговение, трепет', 'die Ehrfurcht',
      ex('We stood in [[awe]] at the foot of the glacier.', 'Мы стояли в благоговейном трепете у подножия ледника.', 'Wir standen voller Ehrfurcht am Fuß des Gletschers.')),
    N('contempt', 'contempt', '', 'презрение', 'die Verachtung',
      ex('He spoke about his opponents with open [[contempt]].', 'Он говорил о своих оппонентах с открытым презрением.', 'Er sprach mit offener Verachtung über seine Gegner.')),
    N('grudge', 'grudge', 'grudges', 'затаённая обида', 'der Groll',
      ex('She still bears a [[grudge]] against her old school.', 'Она до сих пор держит обиду на свою бывшую школу.', 'Sie hegt noch immer einen Groll gegen ihre alte Schule.')),
    N('misgiving', 'misgiving', 'misgivings', 'сомнение, дурное предчувствие', 'die Bedenken (Pl.), der Zweifel',
      ex('I had serious [[misgivings]] about lending him the money.', 'У меня были серьёзные сомнения, стоит ли давать ему деньги в долг.', 'Ich hatte ernsthafte Bedenken, ihm das Geld zu leihen.')),
    N('solace', 'solace', '', 'утешение', 'der Trost',
      ex('After the divorce, he found [[solace]] in music.', 'После развода он находил утешение в музыке.', 'Nach der Scheidung fand er Trost in der Musik.')),
    V('brood', 'brood', ['broods', 'brooded', 'has brooded'], 'мрачно размышлять, терзаться (over, about)', 'grübeln, brüten',
      ex('There’s no point [[brooding]] over a mistake you can’t undo.', 'Нет смысла терзаться из-за ошибки, которую уже не исправить.', 'Es hat keinen Sinn, über einen Fehler zu grübeln, den man nicht rückgängig machen kann.')),
    V('seethe', 'seethe', ['seethes', 'seethed', 'has seethed'], 'кипеть (от злости)', 'vor Wut kochen',
      ex('He was [[seething]] after being left out of the team.', 'Он кипел от злости, когда его не взяли в команду.', 'Er kochte vor Wut, weil man ihn nicht in die Mannschaft aufgenommen hatte.')),
    V('placate', 'placate', ['placates', 'placated', 'has placated'], 'успокаивать, задабривать', 'beschwichtigen, besänftigen',
      ex('The airline offered vouchers to [[placate]] angry passengers.', 'Авиакомпания предложила ваучеры, чтобы успокоить разгневанных пассажиров.', 'Die Fluggesellschaft bot Gutscheine an, um die verärgerten Passagiere zu beschwichtigen.')),
    V('dwell', 'dwell on', ['dwells on', 'dwelt on', 'has dwelt on'], 'зацикливаться на, постоянно возвращаться мыслями к', 'nachhängen (+ Dat.), grübeln über, nicht loskommen von',
      ex('Try not to [[dwell on]] the negative comments.', 'Постарайся не зацикливаться на негативных комментариях.', 'Versuch, nicht ständig über die negativen Kommentare nachzugrübeln.')),
    A('wistful', 'wistful', 'грустный, тоскливый (с ностальгией)', 'wehmütig',
      ex('She gave a [[wistful]] smile as she looked at the old photos.', 'Глядя на старые фотографии, она грустно улыбнулась.', 'Beim Anblick der alten Fotos lächelte sie wehmütig.')),
    A('vindictive', 'vindictive', 'мстительный', 'rachsüchtig, nachtragend',
      ex('The former manager’s [[vindictive]] emails shocked the staff.', 'Мстительные письма бывшего менеджера шокировали сотрудников.', 'Die rachsüchtigen E-Mails des ehemaligen Managers schockierten die Belegschaft.')),
    A('aloof', 'aloof', 'отстранённый, холодный', 'distanziert, unnahbar',
      ex('At first he seemed [[aloof]], but he was just shy.', 'Сначала он казался отстранённым, но на самом деле просто стеснялся.', 'Anfangs wirkte er unnahbar, aber er war einfach schüchtern.')),
    A('sanguine', 'sanguine', 'оптимистичный, уверенный (несмотря на трудности)', 'zuversichtlich',
      ex('The minister remains [[sanguine]] about the economy’s prospects.', 'Министр по-прежнему оптимистично оценивает перспективы экономики.', 'Der Minister bleibt hinsichtlich der Wirtschaftsaussichten zuversichtlich.')),
    A('steadfast', 'steadfast', 'непоколебимый, стойкий', 'standhaft, unerschütterlich',
      ex('She remained [[steadfast]] in her support for the reform.', 'Она оставалась непоколебимой в поддержке реформы.', 'Sie unterstützte die Reform standhaft.')),
    A('petulant', 'petulant', 'капризный, раздражительный (как ребёнок)', 'bockig, launisch',
      ex('He gave a [[petulant]] shrug and left the room.', 'Он обиженно пожал плечами и вышел из комнаты.', 'Er zuckte bockig mit den Schultern und verließ den Raum.'))
  ] });
})();
