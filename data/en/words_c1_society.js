/* English C1 · Society & Change (2026-12-01). Curated C1 vocabulary for social change, inequality and cohesion.
 * British spelling, original examples, permanent ids. Glosses: ru + de; examples { t, ru, de }. */
(function () {
  'use strict';
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function N(id, t, plural, ru, de, e) {
    var o = { id: 'en:c1soc:' + id, t: t, level: 'C1', pos: 'noun', ru: ru, de: de, examples: [e] };
    if (plural) o.plural = plural;
    return o;
  }
  function V(id, t, forms, ru, de, e) {
    return { id: 'en:c1soc:' + id, t: t, level: 'C1', pos: 'verb', forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, ru: ru, de: de, examples: [e] };
  }
  function A(id, t, ru, de, e) {
    return { id: 'en:c1soc:' + id, t: t, level: 'C1', pos: 'adj', ru: ru, de: de, examples: [e] };
  }

  GT.packs.en.config.TOPICS.words.push({
    id: 'c1_society',
    name: 'Society & Change',
    level: 'c1',
    group: 'C1 topics · growing',
    desc: 'Social change, inequality, cohesion and division: describing processes and their consequences.',
    scenario: {
      ru: 'Дискуссия на городском форуме о том, как меняется наш район: дорогое жильё, новые жители, кто выигрывает и кто проигрывает. Ты — модератор.',
      de: 'Eine Diskussion auf einem Stadtforum darüber, wie sich unser Viertel verändert: teure Wohnungen, neue Bewohner, wer gewinnt und wer verliert. Du moderierst.'
    }
  });

  GT.register({ tab: 'words', topic: 'c1_society', items: [
    N('upheaval', 'upheaval', 'upheavals', 'потрясение, резкий перелом', 'der Umbruch, die Umwälzung',
      ex('The closure of the mines caused years of social [[upheaval]] in the region.', 'Закрытие шахт вызвало в регионе годы социальных потрясений.', 'Die Schließung der Bergwerke löste in der Region jahrelange soziale Umbrüche aus.')),
    N('disparity', 'disparity', 'disparities', 'неравенство, разрыв', 'das Gefälle, die Ungleichheit',
      ex('There is a striking [[disparity]] in life expectancy between rich and poor districts.', 'Между богатыми и бедными районами существует разительный разрыв в продолжительности жизни.', 'Zwischen reichen und armen Stadtteilen gibt es ein auffälliges Gefälle bei der Lebenserwartung.')),
    N('inequality', 'inequality', 'inequalities', 'неравенство', 'die Ungleichheit',
      ex('Rising housing costs have widened [[inequality]] between generations.', 'Рост стоимости жилья усилил неравенство между поколениями.', 'Steigende Wohnkosten haben die Ungleichheit zwischen den Generationen vergrößert.')),
    N('cohesion', 'cohesion', '', 'сплочённость', 'der Zusammenhalt',
      ex('Local festivals can do a lot to strengthen social [[cohesion]].', 'Местные праздники могут многое сделать для укрепления социальной сплочённости.', 'Lokale Feste können viel dazu beitragen, den gesellschaftlichen Zusammenhalt zu stärken.')),
    N('polarisation', 'polarisation', '', 'поляризация', 'die Polarisierung',
      ex('Many researchers link the growing [[polarisation]] of debate to social media algorithms.', 'Многие исследователи связывают растущую поляризацию дискуссии с алгоритмами соцсетей.', 'Viele Forscher führen die zunehmende Polarisierung der Debatte auf Algorithmen sozialer Medien zurück.')),
    N('displacement', 'displacement', '', 'вытеснение (жителей); вынужденное переселение', 'die Verdrängung',
      ex('Campaigners warn that the new luxury flats will lead to the [[displacement]] of long-term tenants.', 'Активисты предупреждают, что новые элитные квартиры приведут к вытеснению давних арендаторов.', 'Aktivisten warnen, dass die neuen Luxuswohnungen zur Verdrängung langjähriger Mieter führen werden.')),
    N('marginalisation', 'marginalisation', '', 'маргинализация, вытеснение на обочину', 'die Ausgrenzung, die Marginalisierung',
      ex('Without affordable transport, the [[marginalisation]] of rural communities will only get worse.', 'Без доступного транспорта маргинализация сельских общин будет только усиливаться.', 'Ohne bezahlbaren Nahverkehr wird die Ausgrenzung ländlicher Gemeinden nur noch schlimmer.')),
    N('inclusion', 'inclusion', '', 'включённость, инклюзия', 'die Inklusion, die Teilhabe',
      ex('The scheme promotes the digital [[inclusion]] of older people.', 'Программа способствует цифровой инклюзии пожилых людей.', 'Das Programm fördert die digitale Teilhabe älterer Menschen.')),
    N('legacy', 'legacy', 'legacies', 'наследие', 'das Erbe, das Vermächtnis',
      ex('The city is still dealing with the [[legacy]] of decades of industrial pollution.', 'Город до сих пор разбирается с наследием десятилетий промышленного загрязнения.', 'Die Stadt kämpft noch immer mit dem Erbe jahrzehntelanger Industrieverschmutzung.')),
    N('mobility', 'social mobility', '', 'социальная мобильность', 'die soziale Mobilität, der soziale Aufstieg',
      ex('Free university education was meant to increase [[social mobility]].', 'Бесплатное высшее образование должно было повысить социальную мобильность.', 'Ein kostenloses Studium sollte den sozialen Aufstieg erleichtern.')),
    V('unfold', 'unfold', ['unfolds', 'unfolded', 'has unfolded'], 'разворачиваться, происходить (о событиях)', 'sich entfalten, sich abspielen',
      ex('Nobody could predict how the crisis would [[unfold]] over the following months.', 'Никто не мог предсказать, как будет развиваться кризис в следующие месяцы.', 'Niemand konnte vorhersagen, wie sich die Krise in den folgenden Monaten entwickeln würde.')),
    V('exacerbate', 'exacerbate', ['exacerbates', 'exacerbated', 'has exacerbated'], 'обострять, усугублять', 'verschärfen, verschlimmern',
      ex('Cuts to local services have [[exacerbated]] the problems in the poorest areas.', 'Сокращение местных услуг усугубило проблемы в самых бедных районах.', 'Kürzungen bei kommunalen Leistungen haben die Probleme in den ärmsten Vierteln verschärft.')),
    V('counteract', 'counteract', ['counteracts', 'counteracted', 'has counteracted'], 'противодействовать, нейтрализовать', 'entgegenwirken',
      ex('Mentoring programmes can help [[counteract]] the effects of a difficult start in life.', 'Программы наставничества могут помочь нейтрализовать последствия трудного старта в жизни.', 'Mentoring-Programme können helfen, den Folgen eines schwierigen Starts ins Leben entgegenzuwirken.')),
    V('entrench', 'entrench', ['entrenches', 'entrenched', 'has entrenched'], 'укоренять, закреплять (обычно что-то плохое)', 'verfestigen, zementieren',
      ex('Critics argue that the new rules will [[entrench]] existing privileges.', 'Критики утверждают, что новые правила закрепят существующие привилегии.', 'Kritiker meinen, die neuen Regeln würden bestehende Privilegien zementieren.')),
    V('erode', 'erode', ['erodes', 'eroded', 'has eroded'], 'подрывать, постепенно разрушать', 'untergraben, aushöhlen',
      ex('Repeated scandals have [[eroded]] public trust in the institution.', 'Повторяющиеся скандалы подорвали общественное доверие к этому учреждению.', 'Wiederholte Skandale haben das öffentliche Vertrauen in die Institution untergraben.')),
    V('coincide', 'coincide with', ['coincides with', 'coincided with', 'has coincided with'], 'совпадать (по времени) с', 'zusammenfallen mit',
      ex('The rise in rents [[coincided with]] the opening of the new tech campus.', 'Рост арендной платы совпал с открытием нового технологического кампуса.', 'Der Anstieg der Mieten fiel mit der Eröffnung des neuen Tech-Campus zusammen.')),
    A('far_reaching', 'far-reaching', 'далеко идущий, масштабный', 'weitreichend, tiefgreifend',
      ex('The report recommends [[far-reaching]] changes to the benefits system.', 'Доклад рекомендует масштабные изменения в системе социальных пособий.', 'Der Bericht empfiehlt weitreichende Änderungen am Sozialleistungssystem.')),
    A('disadvantaged', 'disadvantaged', 'находящийся в неблагоприятном положении, социально незащищённый', 'benachteiligt',
      ex('The charity offers free tutoring to children from [[disadvantaged]] backgrounds.', 'Благотворительная организация предлагает бесплатные занятия детям из социально незащищённых семей.', 'Die Organisation bietet Kindern aus benachteiligten Verhältnissen kostenlose Nachhilfe an.')),
    A('unprecedented', 'unprecedented', 'беспрецедентный, небывалый', 'beispiellos, noch nie da gewesen',
      ex('The country saw an [[unprecedented]] wave of strikes last winter.', 'Прошлой зимой страна пережила беспрецедентную волну забастовок.', 'Das Land erlebte im letzten Winter eine beispiellose Streikwelle.')),
    A('pervasive', 'pervasive', 'повсеместный, всепроникающий', 'allgegenwärtig, weit verbreitet',
      ex('Loneliness is a [[pervasive]] problem in large cities.', 'Одиночество — повсеместная проблема в больших городах.', 'Einsamkeit ist in Großstädten ein weit verbreitetes Problem.'))
  ] });
  // "backlash" already lives in the phrasal-verb families (Roots), so it is not repeated here.
})();
