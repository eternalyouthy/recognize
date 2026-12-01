/* German C1 · Society & Change (2026-12-01). Curated C1 vocabulary for talking about social change,
 * inequality and cohesion. Learning content: ru = meaning, en = English gloss; examples { de, ru, en }. */
(function () {
  'use strict';
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function N(id, article, t, plural, ru, en, e) {
    var o = { id: 'c1-soc-' + id, pos: 'noun', article: article, t: t, de: t, ru: ru, en: en, level: 'C1', examples: [e] };
    if (plural) o.plural = plural;
    return o;
  }
  function V(id, t, forms, ru, en, e) {
    return { id: 'c1-soc-' + id, pos: 'verb', t: t, de: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, ru: ru, en: en, level: 'C1', examples: [e] };
  }
  function A(id, t, ru, en, e) {
    return { id: 'c1-soc-' + id, pos: 'adj', t: t, de: t, ru: ru, en: en, level: 'C1', examples: [e] };
  }

  GT.packs.de.config.TOPICS.words.push({
    id: 'c1_society',
    name: 'Society & Change',
    level: 'c1',
    group: 'C1 topics · growing',
    desc: 'Social change, inequality, cohesion and division: describing processes and their consequences.',
    scenario: 'дискуссия на городском форуме о том, как меняется наш район: дорогие квартиры, новые жители, кто выигрывает и кто проигрывает. Ты — модератор.'
  });

  GT.register({ tab: 'words', topic: 'c1_society', items: [
    N('umbruch', 'der', 'Umbruch', 'die Umbrüche', 'перелом, радикальные перемены', 'upheaval, radical change',
      ex('Die Region befindet sich seit dem Ende des Bergbaus in einem tiefen [[Umbruch]].', 'После закрытия шахт регион переживает глубокие перемены.', 'Since the end of mining, the region has been going through a deep upheaval.')),
    N('umwaelzung', 'die', 'Umwälzung', 'die Umwälzungen', 'коренной переворот, преобразование', 'radical transformation, revolution',
      ex('Die Digitalisierung hat eine [[Umwälzung]] der gesamten Arbeitswelt ausgelöst.', 'Цифровизация вызвала коренной переворот во всём мире труда.', 'Digitalisation has triggered a radical transformation of the entire world of work.')),
    N('gefaelle', 'das', 'Gefälle', 'die Gefälle', 'разрыв, перепад (в уровне жизни, доходах)', 'gap, disparity',
      ex('Das [[Gefälle]] zwischen Stadt und Land zeigt sich besonders bei der ärztlichen Versorgung.', 'Разрыв между городом и деревней особенно заметен в доступности врачей.', 'The gap between town and country is particularly visible in access to doctors.')),
    N('ungleichheit', 'die', 'Ungleichheit', 'die Ungleichheiten', 'неравенство', 'inequality',
      ex('Die Studie zeigt, dass die soziale [[Ungleichheit]] in den letzten zwanzig Jahren gewachsen ist.', 'Исследование показывает, что социальное неравенство за последние двадцать лет выросло.', 'The study shows that social inequality has grown over the last twenty years.')),
    N('spaltung', 'die', 'Spaltung', 'die Spaltungen', 'раскол', 'division, split',
      ex('Viele befürchten, dass die Debatte die [[Spaltung]] der Gesellschaft weiter vertieft.', 'Многие опасаются, что дискуссия ещё больше углубит раскол в обществе.', 'Many fear that the debate will deepen the division in society even further.')),
    N('polarisierung', 'die', 'Polarisierung', '', 'поляризация (мнений, общества)', 'polarisation',
      ex('Soziale Medien werden oft für die zunehmende [[Polarisierung]] verantwortlich gemacht.', 'Социальные сети часто называют виновниками растущей поляризации.', 'Social media is often blamed for the growing polarisation.')),
    N('verdraengung', 'die', 'Verdrängung', 'die Verdrängungen', 'вытеснение (например, жителей из района)', 'displacement, pushing out',
      ex('Steigende Mieten führen in beliebten Vierteln zur [[Verdrängung]] alteingesessener Bewohner.', 'Растущая арендная плата ведёт к вытеснению коренных жителей из популярных районов.', 'Rising rents are pushing long-established residents out of popular neighbourhoods.')),
    N('errungenschaft', 'die', 'Errungenschaft', 'die Errungenschaften', 'завоевание, достижение (добытое с трудом)', 'achievement, hard-won gain',
      ex('Der Achtstundentag gilt als eine der wichtigsten [[Errungenschaften]] der Arbeiterbewegung.', 'Восьмичасовой рабочий день считается одним из важнейших завоеваний рабочего движения.', 'The eight-hour day is considered one of the labour movement’s most important achievements.')),
    N('gepflogenheit', 'die', 'Gepflogenheit', 'die Gepflogenheiten', 'обычай, принятый порядок', 'custom, convention',
      ex('Neue Kollegen brauchen oft Zeit, um sich an die örtlichen [[Gepflogenheiten]] zu gewöhnen.', 'Новым коллегам часто нужно время, чтобы привыкнуть к местным обычаям.', 'New colleagues often need time to get used to local customs.')),
    N('tragfaehigkeit', 'die', 'Tragfähigkeit', '', 'жизнеспособность, устойчивость (решения, системы)', 'viability, sustainability',
      ex('Experten bezweifeln die langfristige [[Tragfähigkeit]] des Rentensystems.', 'Эксперты сомневаются в долгосрочной устойчивости пенсионной системы.', 'Experts doubt the long-term viability of the pension system.')),
    V('vollziehen', 'sich vollziehen', ['vollzieht sich', 'vollzog sich', 'hat sich vollzogen'], 'происходить, совершаться (о процессе)', 'to take place, to unfold',
      ex('Der Wandel [[vollzieht sich]] langsamer, als die Politik angekündigt hat.', 'Перемены происходят медленнее, чем обещали политики.', 'The change is taking place more slowly than politicians announced.')),
    V('einhergehen', 'einhergehen', ['geht einher', 'ging einher', 'ist einhergegangen'], 'сопровождаться, идти рука об руку (mit + Dat.)', 'to go hand in hand with, to be accompanied by',
      ex('Der wirtschaftliche Aufschwung [[ging]] nicht mit höheren Löhnen [[einher]].', 'Экономический подъём не сопровождался ростом зарплат.', 'The economic upturn was not accompanied by higher wages.')),
    V('abzeichnen', 'sich abzeichnen', ['zeichnet sich ab', 'zeichnete sich ab', 'hat sich abgezeichnet'], 'намечаться, вырисовываться', 'to emerge, to become apparent',
      ex('Inzwischen [[zeichnet sich]] ein Kompromiss zwischen den Parteien [[ab]].', 'Между партиями уже намечается компромисс.', 'A compromise between the parties is now emerging.')),
    V('verschaerfen', 'verschärfen', ['verschärft', 'verschärfte', 'hat verschärft'], 'обострять, ужесточать', 'to exacerbate, to tighten',
      ex('Die Inflation hat die Lage vieler Familien zusätzlich [[verschärft]].', 'Инфляция дополнительно обострила положение многих семей.', 'Inflation has made the situation of many families even worse.')),
    V('entgegenwirken', 'entgegenwirken', ['wirkt entgegen', 'wirkte entgegen', 'hat entgegengewirkt'], 'противодействовать (+ Dat.)', 'to counteract',
      ex('Mit Sprachkursen will die Stadt der Isolation von Zugewanderten [[entgegenwirken]].', 'С помощью языковых курсов город хочет противодействовать изоляции приезжих.', 'The city wants to counteract the isolation of newcomers with language courses.')),
    V('ausgrenzen', 'ausgrenzen', ['grenzt aus', 'grenzte aus', 'hat ausgegrenzt'], 'исключать, отталкивать (из группы, общества)', 'to exclude, to marginalise',
      ex('Wer kein Smartphone besitzt, wird bei vielen Angeboten faktisch [[ausgegrenzt]].', 'Тот, у кого нет смартфона, фактически отрезан от многих услуг.', 'Anyone without a smartphone is effectively excluded from many services.')),
    A('tiefgreifend', 'tiefgreifend', 'глубокий, коренной (о переменах)', 'profound, far-reaching',
      ex('Die Reform bringt [[tiefgreifende]] Veränderungen für das Gesundheitswesen mit sich.', 'Реформа влечёт за собой коренные изменения в здравоохранении.', 'The reform brings profound changes to the healthcare system.')),
    A('benachteiligt', 'benachteiligt', 'находящийся в невыгодном положении, ущемлённый', 'disadvantaged',
      ex('Das Programm richtet sich gezielt an Jugendliche aus [[benachteiligten]] Familien.', 'Программа целенаправленно обращена к подросткам из социально незащищённых семей.', 'The programme is aimed specifically at young people from disadvantaged families.')),
    A('beispiellos', 'beispiellos', 'беспрецедентный, небывалый', 'unprecedented',
      ex('Die Pandemie führte zu einem [[beispiellosen]] Einbruch des Tourismus.', 'Пандемия привела к беспрецедентному обвалу туризма.', 'The pandemic led to an unprecedented slump in tourism.'))
  ] });

  // Already a B2 card (Society & Politics): one card, shared progress.
  GT.addMember('b2-gesellschaft-chancengleichheit', 'words', 'c1_society');
})();
