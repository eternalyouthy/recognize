/* English WORD FORMATION · more prefixes, suffixes and classical roots (2026-12-23). Explanations ru + de inline.
 * Etymology only at OED / Etymonline level. */
(function () {
  'use strict';
  var P = GT._target;
  function e(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function affix(kind, o) {
    var x = o.ex, ref = {
      id: o.id, label: o.label, kind: kind, ru: o.ru.gl, de: o.de.gl, posChange: o.ru.pos, pattern: o.ru.pattern, spelling: o.ru.spelling,
      exceptions: o.ru.exceptions, limitations: o.ru.limitations, productivity: o.ru.productivity, examples: o.examples,
      i18n: { de: { posChange: o.de.pos, pattern: o.de.pattern, spelling: o.de.spelling, exceptions: o.de.exceptions, limitations: o.de.limitations, productivity: o.de.productivity } }
    };
    if (x) ref.exercise = { question: x.ru[0], answer: x.ru[1], options: [x.ru[1]].concat(x.ru[2]), explain: x.ru[3],
      i18n: { de: { question: x.de[0], answer: x.de[1], options: [x.de[1]].concat(x.de[2]), explain: x.de[3] } } };
    if (kind === 'suffix') { GT.registerSuffix(ref); return; }
    GT.registerPrefix(ref);
    var plan = P.config.PREFIX_PLAN, at = plan.indexOf('pv-in');
    if (plan.indexOf(o.id) < 0) plan.splice(at < 0 ? plan.length : at, 0, o.id);
  }

  /* ---------- suffixes ---------- */
  affix('suffix', { id: 'ship', label: '-ship',
    ru: { gl: 'состояние, статус, отношения; умение', pos: 'noun → noun', pattern: 'существительное + -ship', spelling: 'Основа не меняется: friend → friendship.', exceptions: 'worship («поклонение») исторически от worth + ship, сегодня цельное слово.', limitations: 'Обычно абстрактные слова; с людьми и ролями: member → membership.', productivity: 'Умеренно продуктивен: leadership, internship.' },
    de: { gl: 'Zustand, Status, Beziehung; Fähigkeit (verwandt mit -schaft)', pos: 'noun → noun', pattern: 'Nomen + -ship', spelling: 'Der Stamm bleibt gleich: friend → friendship.', exceptions: 'worship („Anbetung“) kommt von worth + ship und gilt heute als ein Wort.', limitations: 'Meist abstrakt, zu Personen und Rollen: member → membership.', productivity: 'Mäßig produktiv: leadership, internship.' },
    examples: [e('friendship', 'дружба', 'die Freundschaft'), e('leadership', 'руководство, лидерство', 'die Führung'), e('membership', 'членство', 'die Mitgliedschaft'), e('internship', 'стажировка', 'das Praktikum')],
    ex: { ru: ['Что значит ownership?', 'владение, право собственности', ['владелец', 'собственный корабль', 'продажа'], 'owner (владелец) + -ship = состояние «быть владельцем».'], de: ['Was bedeutet ownership?', 'Eigentum, Besitz', ['Eigentümer', 'eigenes Schiff', 'Verkauf'], 'owner (Eigentümer) + -ship = Zustand, Eigentümer zu sein.'] } });
  affix('suffix', { id: 'hood', label: '-hood',
    ru: { gl: 'период жизни, состояние, общность', pos: 'noun → noun', pattern: 'существительное + -hood', spelling: 'Без изменений: child → childhood; likely → likelihood (y → i).', exceptions: 'likelihood — от прилагательного likely.', limitations: 'Не путайте с hood («капюшон»).', productivity: 'Малопродуктивен.' },
    de: { gl: 'Lebensphase, Zustand, Gemeinschaft (verwandt mit -heit)', pos: 'noun → noun', pattern: 'Nomen + -hood', spelling: 'Ohne Änderung: child → childhood; likely → likelihood (y → i).', exceptions: 'likelihood kommt vom Adjektiv likely.', limitations: 'Nicht mit hood („Kapuze“) verwechseln.', productivity: 'Wenig produktiv.' },
    examples: [e('childhood', 'детство', 'die Kindheit'), e('neighbourhood', 'район, окрестности', 'die Nachbarschaft, das Viertel'), e('parenthood', 'родительство', 'die Elternschaft'), e('likelihood', 'вероятность', 'die Wahrscheinlichkeit')],
    ex: { ru: ['Как сказать «детство»?', 'childhood', ['childship', 'childness', 'childdom'], '-hood называет период жизни.'], de: ['Wie heißt „Kindheit“?', 'childhood', ['childship', 'childness', 'childdom'], '-hood bezeichnet eine Lebensphase.'] } });
  affix('suffix', { id: 'dom', label: '-dom',
    ru: { gl: 'состояние; владения, сфера', pos: 'noun / adjective → noun', pattern: 'основа + -dom', spelling: 'wise → wisdom (выпадает e), free → freedom.', exceptions: 'random, seldom, condom сюда не относятся.', limitations: 'Группа небольшая: freedom, wisdom, boredom, kingdom, stardom.', productivity: 'Почти непродуктивен, но бывает в шутливых словах: fandom.' },
    de: { gl: 'Zustand; Bereich (verwandt mit -tum)', pos: 'noun / adjective → noun', pattern: 'Stamm + -dom', spelling: 'wise → wisdom (e fällt weg), free → freedom.', exceptions: 'random, seldom, condom gehören nicht dazu.', limitations: 'Kleine Gruppe: freedom, wisdom, boredom, kingdom, stardom.', productivity: 'Kaum produktiv, aber in lockeren Wörtern: fandom.' },
    examples: [e('freedom', 'свобода', 'die Freiheit'), e('wisdom', 'мудрость', 'die Weisheit'), e('boredom', 'скука', 'die Langeweile'), e('kingdom', 'королевство', 'das Königreich')],
    ex: { ru: ['bored → ?', 'boredom', ['boredness', 'boredhood', 'boredship'], 'boredom — «скука», устойчивое слово.'], de: ['bored → ?', 'boredom', ['boredness', 'boredhood', 'boredship'], 'boredom = Langeweile, feste Bildung.'] } });
  affix('suffix', { id: 'en-verb', label: '-en',
    ru: { gl: 'делать(ся) каким-то', pos: 'adjective / noun → verb', pattern: 'короткое прилагательное + -en', spelling: 'wide → widen; удвоение: sad → sadden, flat → flatten. От существительных: strength → strengthen, length → lengthen.', exceptions: 'Не путайте с wooden, golden («из дерева, из золота») — это прилагательные.', limitations: 'Не со всеми: long → lengthen, strong → strengthen, а не longen / strongen; big, small, cold — без -en.', productivity: 'Непродуктивен: учите готовые глаголы.' },
    de: { gl: '… machen, … werden', pos: 'adjective / noun → verb', pattern: 'kurzes Adjektiv + -en', spelling: 'wide → widen; Verdopplung: sad → sadden, flat → flatten. Von Nomen: strength → strengthen, length → lengthen.', exceptions: 'Nicht mit wooden, golden („aus Holz, golden“) verwechseln — das sind Adjektive.', limitations: 'Nicht bei allen: long → lengthen, strong → strengthen; big, small, cold bilden kein -en-Verb.', productivity: 'Nicht produktiv: fertige Verben lernen.' },
    examples: [e('widen', 'расширять(ся)', 'verbreitern, sich weiten'), e('shorten', 'укорачивать', 'kürzen'), e('strengthen', 'усиливать, укреплять', 'stärken'), e('threaten', 'угрожать (от threat)', 'drohen (von threat)')],
    ex: { ru: ['Как образовать глагол от strong?', 'strengthen', ['strongen', 'enstrong', 'strongise'], 'Глагол строится от существительного strength.'], de: ['Wie bildet man das Verb zu strong?', 'strengthen', ['strongen', 'enstrong', 'strongise'], 'Das Verb kommt vom Nomen strength.'] } });
  affix('suffix', { id: 'ic', label: '-ic / -ical',
    ru: { gl: 'относящийся к, характерный для', pos: 'noun → adjective', pattern: 'основа + -ic или -ical', spelling: 'Ударение на слог перед -ic: eCOnomy → ecoNOmic, PHOtograph → photoGRAphic.', exceptions: 'Пары с разным смыслом: economic («экономический») — economical («экономный»), historic («исторически важный») — historical («исторический»).', limitations: 'Наречие — на -ically: basically, automatically (но publicly).', productivity: 'Продуктивен в науке.' },
    de: { gl: 'betreffend, typisch für (-isch)', pos: 'noun → adjective', pattern: 'Stamm + -ic oder -ical', spelling: 'Betonung auf der Silbe vor -ic: eCOnomy → ecoNOmic, PHOtograph → photoGRAphic.', exceptions: 'Paare mit anderer Bedeutung: economic (wirtschaftlich) — economical (sparsam), historic (historisch bedeutsam) — historical (geschichtlich).', limitations: 'Das Adverb endet auf -ically: basically, automatically (aber publicly).', productivity: 'In der Wissenschaft produktiv.' },
    examples: [e('economic', 'экономический', 'wirtschaftlich'), e('economical', 'экономный', 'sparsam'), e('historic', 'исторически важный', 'historisch bedeutsam'), e('typical', 'типичный', 'typisch')],
    ex: { ru: ['«Экономная машина» — это…', 'an economical car', ['an economic car', 'an economy car price', 'an economics car'], 'economical — «экономный», economic — «относящийся к экономике».'], de: ['„Ein sparsames Auto“ heißt …', 'an economical car', ['an economic car', 'an economy car price', 'an economics car'], 'economical = sparsam, economic = die Wirtschaft betreffend.'] } });
  affix('suffix', { id: 'ward', label: '-ward(s)',
    ru: { gl: 'в направлении', pos: 'noun / adverb → adverb / adjective', pattern: 'основа + -ward(s)', spelling: 'Наречие в британском чаще с -s: backwards; прилагательное всегда без -s: a backward step.', exceptions: 'steward, reward — другие слова; awkward исторически сюда относится (устар. awk «не в ту сторону» + -ward), но сегодня это цельное слово.', limitations: 'forward в значении «вперёд» — без -s: look forward.', productivity: 'Ограниченно продуктивен: homeward, skyward.' },
    de: { gl: 'in Richtung (-wärts)', pos: 'noun / adverb → adverb / adjective', pattern: 'Stamm + -ward(s)', spelling: 'Das Adverb im Britischen meist mit -s: backwards; das Adjektiv immer ohne: a backward step.', exceptions: 'steward, reward gehören nicht dazu; awkward gehört historisch dazu (veraltet awk „verkehrt“ + -ward), gilt heute aber als ein Wort.', limitations: 'forward („vorwärts“) ohne -s: look forward.', productivity: 'Begrenzt produktiv: homeward, skyward.' },
    examples: [e('backwards', 'назад', 'rückwärts'), e('towards', 'по направлению к', 'in Richtung, auf … zu'), e('upwards', 'вверх', 'aufwärts'), e('inward', 'внутренний, внутрь', 'nach innen gerichtet')],
    ex: { ru: ['Что значит homeward?', 'в сторону дома', ['домашний', 'из дома', 'бездомный'], '-ward указывает направление.'], de: ['Was heißt homeward?', 'heimwärts', ['häuslich', 'von zu Hause weg', 'obdachlos'], '-ward gibt die Richtung an.'] } });
  affix('suffix', { id: 'ish', label: '-ish',
    ru: { gl: 'примерно, слегка; похожий на; национальность', pos: 'adjective / noun / number → adjective', pattern: 'слово + -ish', spelling: 'Удвоение: red → reddish; Spain → Spanish.', exceptions: 'finish, publish, punish — глаголы, это другой суффикс.', limitations: 'childish — «ребячливый» (упрёк), childlike — «детский, непосредственный» (похвала).', productivity: 'В разговоре очень продуктивен: sixish («около шести»), greenish.' },
    de: { gl: 'ungefähr, leicht; wie; Nationalität (-lich, -isch)', pos: 'adjective / noun / number → adjective', pattern: 'Wort + -ish', spelling: 'Verdopplung: red → reddish; Spain → Spanish.', exceptions: 'finish, publish, punish sind Verben mit einer anderen Endung.', limitations: 'childish = kindisch (Vorwurf), childlike = kindlich (positiv).', productivity: 'Umgangssprachlich sehr produktiv: sixish (gegen sechs), greenish.' },
    examples: [e('greenish', 'зеленоватый', 'grünlich'), e('childish', 'ребячливый', 'kindisch'), e('foolish', 'глупый', 'töricht'), e('selfish', 'эгоистичный', 'egoistisch')],
    ex: { ru: ['“Let’s meet at sevenish.” Когда?', 'около семи', ['ровно в семь', 'через семь часов', 'в семь утра'], '-ish с числом = «примерно».'], de: ['“Let’s meet at sevenish.” Wann?', 'gegen sieben', ['genau um sieben', 'in sieben Stunden', 'um sieben Uhr morgens'], '-ish bei Zahlen = ungefähr.'] } });

  /* ---------- prefixes ---------- */
  affix('prefix', { id: 'fore', label: 'fore-',
    ru: { gl: 'перед, заранее', pos: 'verb / noun → verb / noun', pattern: 'fore- + слово', spelling: 'Не for-: foresee, но forget, forbid (другая приставка).', exceptions: 'foreign и forest не отсюда.', limitations: 'Немногочисленная группа: foresee, forecast, foreground, forehead.', productivity: 'Почти непродуктивна.' },
    de: { gl: 'vor-, voraus-', pos: 'verb / noun → verb / noun', pattern: 'fore- + Wort', spelling: 'Nicht for-: foresee, aber forget, forbid (andere Vorsilbe).', exceptions: 'foreign und forest gehören nicht dazu.', limitations: 'Kleine Gruppe: foresee, forecast, foreground, forehead.', productivity: 'Kaum produktiv.' },
    examples: [e('foresee', 'предвидеть', 'voraussehen'), e('forecast', 'прогноз', 'die Vorhersage'), e('foreground', 'передний план', 'der Vordergrund'), e('forehead', 'лоб', 'die Stirn')] });
  affix('prefix', { id: 'self', label: 'self-',
    ru: { gl: 'само-', pos: 'noun / adjective → noun / adjective', pattern: 'self- + слово (через дефис)', spelling: 'Почти всегда с дефисом: self-employed; без него — selfish, selfless.', exceptions: '—', limitations: 'self-conscious — «стеснительный», а не «самосознательный»; self-confident — «уверенный в себе».', productivity: 'Очень продуктивна.' },
    de: { gl: 'selbst-', pos: 'noun / adjective → noun / adjective', pattern: 'self- + Wort (mit Bindestrich)', spelling: 'Fast immer mit Bindestrich: self-employed; ohne: selfish, selfless.', exceptions: '—', limitations: 'Falscher Freund: self-conscious = gehemmt, unsicher; „selbstbewusst“ = self-confident.', productivity: 'Sehr produktiv.' },
    examples: [e('self-employed', 'работающий на себя', 'selbstständig'), e('self-confident', 'уверенный в себе', 'selbstbewusst'), e('self-conscious', 'стеснительный, неловкий', 'gehemmt'), e('self-service', 'самообслуживание', 'die Selbstbedienung')] });
  affix('prefix', { id: 'semi', label: 'semi-',
    ru: { gl: 'полу-, наполовину', pos: 'adjective / noun → adjective / noun', pattern: 'semi- + слово', spelling: 'Брит. часто через дефис: semi-final, semi-detached.', exceptions: '—', limitations: 'a semi (брит.) — половина дома на две семьи.', productivity: 'Продуктивна.' },
    de: { gl: 'halb-', pos: 'adjective / noun → adjective / noun', pattern: 'semi- + Wort', spelling: 'Britisch oft mit Bindestrich: semi-final, semi-detached.', exceptions: '—', limitations: 'a semi (brit.) = eine Doppelhaushälfte.', productivity: 'Produktiv.' },
    examples: [e('semi-final', 'полуфинал', 'das Halbfinale'), e('semi-detached', 'дом на две семьи (половина)', 'Doppelhaushälfte'), e('semicircle', 'полукруг', 'der Halbkreis')] });
  affix('prefix', { id: 'en', label: 'en- / em-',
    ru: { gl: 'делать каким-то; помещать в', pos: 'adjective / noun → verb', pattern: 'en- + слово; перед b, p → em-', spelling: 'rich → enrich, able → enable, power → empower.', exceptions: 'enemy, enter, engine — не сюда.', limitations: 'Не путайте с суффиксом -en: widen, но enlarge.', productivity: 'Малопродуктивна.' },
    de: { gl: '… machen; hinein- (oft be-, er-)', pos: 'adjective / noun → verb', pattern: 'en- + Wort; vor b, p → em-', spelling: 'rich → enrich, able → enable, power → empower.', exceptions: 'enemy, enter, engine gehören nicht dazu.', limitations: 'Nicht mit der Endung -en verwechseln: widen, aber enlarge.', productivity: 'Wenig produktiv.' },
    examples: [e('enable', 'давать возможность', 'ermöglichen'), e('encourage', 'поощрять, ободрять', 'ermutigen'), e('enlarge', 'увеличивать', 'vergrößern'), e('empower', 'расширять возможности', 'stärken, befähigen')] });
  affix('prefix', { id: 'ex', label: 'ex-',
    ru: { gl: 'бывший', pos: 'noun → noun', pattern: 'ex- + человек, роль (через дефис)', spelling: 'Всегда с дефисом: ex-wife, ex-colleague.', exceptions: 'В explain, export, exit это латинское ex- «из», а не «бывший».', limitations: 'my ex — «мой бывший / моя бывшая». Официально чаще former: the former president.', productivity: 'Продуктивна с людьми и ролями.' },
    de: { gl: 'Ex-, ehemalig', pos: 'noun → noun', pattern: 'ex- + Person, Rolle (mit Bindestrich)', spelling: 'Immer mit Bindestrich: ex-wife, ex-colleague.', exceptions: 'In explain, export, exit steckt lateinisch ex- „aus“, nicht „ehemalig“.', limitations: 'my ex = mein Ex / meine Ex. Formell eher former: the former president.', productivity: 'Produktiv bei Personen und Rollen.' },
    examples: [e('ex-husband', 'бывший муж', 'der Exmann'), e('ex-colleague', 'бывший коллега', 'der Ex-Kollege'), e('ex-soldier', 'бывший солдат', 'der ehemalige Soldat')] });
  affix('prefix', { id: 'up', label: 'up-',
    ru: { gl: 'вверх; улучшение', pos: 'verb / noun → verb / noun', pattern: 'up- + слово', spelling: 'Слитно: update, upgrade, uphill.', exceptions: 'upset — «расстроенный», смысл не выводится.', limitations: 'У глагола и существительного разное ударение: to upDATE — an UPdate.', productivity: 'Умеренно продуктивна.' },
    de: { gl: 'hoch-, auf-; Verbesserung', pos: 'verb / noun → verb / noun', pattern: 'up- + Wort', spelling: 'Zusammengeschrieben: update, upgrade, uphill.', exceptions: 'upset = verärgert, traurig; nicht ableitbar.', limitations: 'Verb und Nomen werden anders betont: to upDATE — an UPdate.', productivity: 'Mäßig produktiv.' },
    examples: [e('upgrade', 'улучшать, повышать класс', 'aufwerten, aufrüsten'), e('upbringing', 'воспитание', 'die Erziehung'), e('upstairs', 'наверху, наверх', 'oben, nach oben'), e('uphill', 'в гору', 'bergauf')] });

  /* ---------- classical roots ---------- */
  function classical(id, label, origin, gl, history, limitations, examples) {
    GT.registerClassical({ id: id, label: label, origin: origin, ru: gl[0], de: gl[1], history: history[0], limitations: limitations[0], examples: examples,
      source: 'Oxford English Dictionary; Online Etymology Dictionary', i18n: { de: { history: history[1], limitations: limitations[1] } } });
  }
  classical('tract', 'tract', 'Latin', ['тянуть (лат. trahere, tractum)', 'ziehen (lat. trahere, tractum)'],
    ['От латинского trahere («тянуть»): attract — «притягивать», extract — «вытягивать», contract — «стягивать», отсюда и «договор».', 'Von lateinisch trahere („ziehen“): attract = anziehen, extract = herausziehen, contract = zusammenziehen, daher auch „Vertrag“.'],
    ['Ударение в парах: a CONtract (договор) — to conTRACT (сжиматься; заключать договор).', 'Betonung in Paaren: a CONtract (Vertrag) — to conTRACT (sich zusammenziehen; vertraglich vereinbaren).'],
    [e('attract', 'привлекать', 'anziehen'), e('contract', 'договор, контракт', 'der Vertrag'), e('distract', 'отвлекать', 'ablenken')]);
  classical('ject', 'ject', 'Latin', ['бросать (лат. iacere, -iectum)', 'werfen (lat. iacere, -iectum)'],
    ['От латинского iacere («бросать»): reject — «отбросить», inject — «вбросить», project — «бросить вперёд».', 'Von lateinisch iacere („werfen“): reject = zurückwerfen, inject = hineinwerfen, project = nach vorn werfen.'],
    ['Ударение: a PROject — to proJECT, a REject — to reJECT.', 'Betonung: a PROject — to proJECT, a REject — to reJECT.'],
    [e('reject', 'отвергать', 'ablehnen'), e('inject', 'делать укол, вводить', 'spritzen, injizieren'), e('object', 'предмет; возражать', 'der Gegenstand; einwenden')]);
  classical('vert', 'vert / vers', 'Latin', ['поворачивать (лат. vertere, versum)', 'drehen, wenden (lat. vertere, versum)'],
    ['От латинского vertere («поворачивать»): convert — «превращать», reverse — «разворачивать», version — «поворот, вариант».', 'Von lateinisch vertere („wenden“): convert = umwandeln, reverse = umdrehen, version = Wendung, Fassung.'],
    ['Не всё на vert отсюда: covert («тайный») связано с cover.', 'Nicht jedes vert gehört dazu: covert („verdeckt“) gehört zu cover.'],
    [e('convert', 'превращать', 'umwandeln'), e('reverse', 'обратный; давать задний ход', 'umgekehrt; rückwärtsfahren'), e('controversial', 'спорный', 'umstritten')]);
  classical('mit', 'mit / miss', 'Latin', ['посылать (лат. mittere, missum)', 'schicken (lat. mittere, missum)'],
    ['От латинского mittere («посылать»): transmit — «передавать», submit — «подавать», mission — «поручение, посланное дело».', 'Von lateinisch mittere („schicken“): transmit = übertragen, submit = einreichen, mission = Auftrag, Sendung.'],
    ['Существительные — на -mission: permit → permission, admit → admission. Приставка mis- («неверно») сюда не относится: mistake.', 'Die Nomen enden auf -mission: permit → permission, admit → admission. Die Vorsilbe mis- („falsch“) gehört nicht dazu: mistake.'],
    [e('submit', 'подавать, отправлять', 'einreichen'), e('permission', 'разрешение', 'die Erlaubnis'), e('admit', 'признавать; впускать', 'zugeben; hereinlassen')]);
  classical('duc', 'duc / duct', 'Latin', ['вести (лат. ducere, ductum)', 'führen (lat. ducere, ductum)'],
    ['От латинского ducere («вести»): introduce — «вводить», reduce — «отводить назад, уменьшать», educate — от educare, родственного слова.', 'Von lateinisch ducere („führen“): introduce = einführen, reduce = zurückführen, verringern; educate kommt vom verwandten educare.'],
    ['Глагол -duce, существительное -duction: produce → production, reduce → reduction.', 'Verb auf -duce, Nomen auf -duction: produce → production, reduce → reduction.'],
    [e('introduce', 'представлять, вводить', 'vorstellen, einführen'), e('reduce', 'сокращать', 'verringern'), e('conduct', 'проводить; поведение', 'durchführen; das Verhalten')]);
  classical('vis', 'vis / vid', 'Latin', ['видеть (лат. vidēre, visum)', 'sehen (lat. vidēre, visum)'],
    ['От латинского vidēre («видеть»): visible, vision, evidence («то, что видно», доказательства), video («я вижу»).', 'Von lateinisch vidēre („sehen“): visible, vision, evidence („was sichtbar ist“), video („ich sehe“).'],
    ['provide («обеспечивать») тоже отсюда — буквально «предвидеть», но сегодня связь не ощущается.', 'Auch provide („bereitstellen“) gehört dazu, wörtlich „vorhersehen“; heute spürt man das nicht mehr.'],
    [e('visible', 'видимый', 'sichtbar'), e('evidence', 'доказательства', 'die Beweise'), e('supervise', 'руководить, присматривать', 'beaufsichtigen')]);
  classical('aud', 'aud', 'Latin', ['слышать (лат. audīre)', 'hören (lat. audīre)'],
    ['От латинского audīre («слышать»): audience — «слушатели», audition — «прослушивание».', 'Von lateinisch audīre („hören“): audience = Zuhörer, audition = Vorsprechen, Vorsingen.'],
    ['audit («аудит, проверка») тоже отсюда: отчёты когда-то зачитывали вслух.', 'Auch audit („Prüfung“) gehört dazu: Rechnungen wurden früher laut vorgelesen.'],
    [e('audience', 'публика', 'das Publikum'), e('audible', 'слышимый', 'hörbar'), e('audition', 'прослушивание', 'das Vorsprechen')]);
  classical('tele', 'tele', 'Greek', ['далеко (греч. tēle)', 'fern (griech. tēle)'],
    ['От греческого tēle («далеко»): telephone — «звук издалека», television — греческое tele + латинское vision.', 'Von griechisch tēle („fern“): telephone = Ton aus der Ferne, television = griechisch tele + lateinisch vision.'],
    ['Связанный элемент: сам по себе не употребляется. The telly — разг. «телик».', 'Gebundenes Element, kommt nicht allein vor. The telly (ugs.) = die Glotze, der Fernseher.'],
    [e('telephone', 'телефон', 'das Telefon'), e('telescope', 'телескоп', 'das Teleskop'), e('television', 'телевидение, телевизор', 'das Fernsehen, der Fernseher')]);
  classical('bio', 'bio', 'Greek', ['жизнь (греч. bíos)', 'Leben (griech. bíos)'],
    ['От греческого bíos («жизнь»): biology, biography («описание жизни»), antibiotic.', 'Von griechisch bíos („Leben“): biology, biography („Lebensbeschreibung“), antibiotic.'],
    ['«Биопродукты» по-английски — organic food, а не bio food.', '„Bio-Lebensmittel“ heißen organic food, nicht bio food.'],
    [e('biology', 'биология', 'die Biologie'), e('biography', 'биография', 'die Biografie'), e('biodiversity', 'биоразнообразие', 'die Artenvielfalt')]);
  classical('geo', 'geo', 'Greek', ['земля (греч. gē)', 'Erde (griech. gē)'],
    ['От греческого gē («земля»): geography — «описание земли», geometry — «измерение земли».', 'Von griechisch gē („Erde“): geography = Erdbeschreibung, geometry = Erdmessung.'],
    ['В сложных словах ударение на третьем слоге от конца: geOGraphy, geOLogy.', 'Betont wird die drittletzte Silbe: geOGraphy, geOLogy.'],
    [e('geography', 'география', 'die Geografie, die Erdkunde'), e('geology', 'геология', 'die Geologie'), e('geometry', 'геометрия', 'die Geometrie')]);
  classical('psych', 'psych', 'Greek', ['душа, психика (греч. psychḗ)', 'Seele, Psyche (griech. psychḗ)'],
    ['От греческого psychḗ («душа»). Слово psychology известно с XVII века.', 'Von griechisch psychḗ („Seele“). Das Wort psychology ist seit dem 17. Jahrhundert belegt.'],
    ['p не произносится: psychology [saɪˈkɒlədʒi]. Так же в pneumonia, pseudonym.', 'Das p ist stumm: psychology [saɪˈkɒlədʒi]. Ebenso in pneumonia, pseudonym.'],
    [e('psychology', 'психология', 'die Psychologie'), e('psychiatrist', 'психиатр', 'der Psychiater, die Psychiaterin'), e('psychological', 'психологический', 'psychologisch')]);
  classical('chron', 'chron', 'Greek', ['время (греч. chrónos)', 'Zeit (griech. chrónos)'],
    ['От греческого chrónos («время»): chronic — «длительный», chronological — «по порядку времени».', 'Von griechisch chrónos („Zeit“): chronic = lang andauernd, chronological = in zeitlicher Reihenfolge.'],
    ['ch = [k]: chronic, chronicle. Разг. брит. chronic — ещё и «ужасный».', 'ch = [k]: chronic, chronicle. Britisch ugs. heißt chronic auch „furchtbar schlecht“.'],
    [e('chronic', 'хронический', 'chronisch'), e('chronological', 'хронологический', 'chronologisch'), e('synchronise', 'синхронизировать', 'synchronisieren')]);
})();
