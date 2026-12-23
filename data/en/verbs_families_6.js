/* English verb families for B2–C1, part six: see, tell, speak, know, read, buy, build, meet, show, feel, start, walk, eat. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT.packs.en;
  if (!P) return;
  var NEW_ORDER = [];
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(o, ru, de, e, opts) {
    o.ru = ru; o.de = de; o.examples = [e]; o.level = opts.level || 'B2'; o.learnable = true;
    if (opts.base) o.base = true;
    if (opts.core) o.core = true;
    if (opts.pfx) { o.prefix = 'pv-' + opts.pfx; o.particle = true; }
    if (opts.tr) o.transparency = opts.tr;
    if (opts.pd) o.prefixDrill = { ex: 0, meaning: opts.pd[0], explain: { ru: opts.pd[1], de: opts.pd[2] } };
    if (opts.note) o.note = { ru: opts.note[0], de: opts.note[1] };
    return o;
  }
  function V(id, pos, t, forms, ru, de, e, opts) {
    var o = { id: id, pos: pos, t: t };
    if (forms) o.forms = { praes: forms[0], praet: forms[1], perf: forms[2] };
    return X(o, ru, de, e, opts);
  }
  function N(id, t, plural, ru, de, e, opts) { return X({ id: id, pos: 'noun', t: t, plural: plural || undefined }, ru, de, e, opts); }
  function W(id, pos, t, ru, de, e, opts) { return X({ id: id, pos: pos, t: t }, ru, de, e, opts); }
  /** An existing card joins the family (same id, same progress). */
  function E(id, opts) {
    var it = P.byId[id];
    if (!it) { P.loadErrors.push('verbs_families_6: no card ' + id); return null; }
    if (opts.base && !it.rootId) it.base = true;
    if (opts.core) it.core = true;
    if (opts.forms && !it.forms) it.forms = { praes: opts.forms[0], praet: opts.forms[1], perf: opts.forms[2] };
    if (opts.pfx && !it.prefix) { it.prefix = 'pv-' + opts.pfx; it.particle = true; }
    if (opts.tr && !it.transparency) it.transparency = opts.tr;
    return it;
  }
  function family(verb, ru, de, note, words) {
    var id = 'vf-' + verb;
    if (P.roots[id]) return;
    GT.registerRoot({
      id: id, verb: verb, t: verb, label: verb.toUpperCase(), ru: ru, de: de,
      note: { ru: note[0], de: note[1] }, words: words.filter(Boolean), group: 'Verbs + particles', mapVerbs: true
    });
    NEW_ORDER.push(id);
  }

  family('see', 'видеть', 'sehen',
    ['Неправильный глагол: see — saw — seen. See off (проводить), see to (позаботиться о чём-то), see out (проводить до двери; дотянуть до конца). Существительное — sight.',
     'Unregelmäßiges Verb: see — saw — seen. See off (verabschieden), see to (sich kümmern um), see out (hinausbegleiten; bis zum Ende durchhalten). Das Nomen ist sight.'], [
    V('en:vf6:see', 'verb', 'see', ['sees', 'saw', 'seen'], 'видеть', 'sehen',
      ex('Have you [[seen]] my keys?', 'Ты не видел мои ключи?', 'Hast du meine Schlüssel gesehen?'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:see-off', 'phrasal verb', 'see off', ['sees off', 'saw off', 'seen off'], 'проводить (уезжающего)', 'verabschieden, zum Zug bringen',
      ex('We [[saw]] her [[off]] at the airport.', 'Мы проводили её в аэропорту.', 'Wir haben sie am Flughafen verabschiedet.'), { level: 'B2', core: true, pd: [0, 'off = отъезд, в путь.', 'off = Aufbruch, weg.'], pfx: 'off', tr: 'transparent' }),
    V('en:vf6:see-to', 'phrasal verb', 'see to', ['sees to', 'saw to', 'seen to'], 'позаботиться о чём-либо', 'sich kümmern um',
      ex('Leave the bill, I’ll [[see to]] it.', 'Оставь счёт, я об этом позабочусь.', 'Lass die Rechnung, ich kümmere mich darum.'), { level: 'B2', core: true, tr: 'figurative' }),
    V('en:vf6:see-out', 'phrasal verb', 'see out', ['sees out', 'saw out', 'seen out'], 'проводить до двери; продержаться до конца', 'hinausbegleiten; bis zum Ende durchhalten',
      ex('My secretary will [[see]] you [[out]].', 'Мой секретарь проводит вас.', 'Meine Sekretärin begleitet Sie hinaus.'), { level: 'C1', pd: [0, 'out = наружу.', 'out = hinaus.'], pfx: 'out', tr: 'transparent' }),
    N('en:vf6:sight', 'sight', 'sights', 'зрение; зрелище; достопримечательность', 'Sehkraft; Anblick; Sehenswürdigkeit',
      ex('The bride was a beautiful [[sight]].', 'Невеста была прекрасным зрелищем.', 'Die Braut war ein schöner Anblick.'), { level: 'B2', core: true }),
    N('en:vf6:eyesight', 'eyesight', '', 'зрение', 'Sehvermögen, Augen',
      ex('My [[eyesight]] is getting worse.', 'Моё зрение ухудшается.', 'Meine Augen werden schlechter.'), { level: 'B2' }),
    N('en:vf6:oversight', 'oversight', 'oversights', 'недосмотр', 'Versehen',
      ex('Your name was left out through an [[oversight]].', 'Ваше имя пропустили по недосмотру.', 'Ihr Name fehlte aus Versehen.'), { level: 'C1', core: true }),
    W('en:vf6:unforeseen', 'adj', 'unforeseen', 'непредвиденный', 'unvorhergesehen',
      ex('The flight was cancelled due to [[unforeseen]] circumstances.', 'Рейс отменили из-за непредвиденных обстоятельств.', 'Der Flug wurde wegen unvorhergesehener Umstände gestrichen.'), { level: 'C1' })
  ]);

  family('tell', 'рассказывать, говорить', 'erzählen, sagen',
    ['Неправильный глагол: tell — told — told. После tell обычно стоит адресат: tell me (но: tell a lie, tell the truth). Tell off (отругать), tell apart (различать), tell on (наябедничать).',
     'Unregelmäßiges Verb: tell — told — told. Nach tell steht meist die Person: tell me (aber: tell a lie, tell the truth). Tell off (ausschimpfen), tell apart (unterscheiden), tell on (verpetzen).'], [
    V('en:vf6:tell', 'verb', 'tell', ['tells', 'told', 'told'], 'рассказать, сказать', 'erzählen, sagen',
      ex('[[Tell]] me the truth.', 'Скажи мне правду.', 'Sag mir die Wahrheit.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:tell-off', 'phrasal verb', 'tell off', ['tells off', 'told off', 'told off'], 'отругать', 'ausschimpfen',
      ex('I got [[told off]] for laughing in class.', 'Меня отругали за смех на уроке.', 'Ich wurde ausgeschimpft, weil ich im Unterricht gelacht habe.'), { level: 'B2', core: true, tr: 'opaque', pfx: 'off' }),
    V('en:vf6:tell-apart', 'phrasal verb', 'tell apart', ['tells apart', 'told apart', 'told apart'], 'различать', 'auseinanderhalten',
      ex('Nobody can [[tell]] the twins [[apart]].', 'Близнецов никто не может различить.', 'Niemand kann die Zwillinge auseinanderhalten.'), { level: 'B2', core: true, tr: 'transparent' }),
    V('en:vf6:tell-on', 'phrasal verb', 'tell on', ['tells on', 'told on', 'told on'], 'наябедничать на', 'verpetzen',
      ex('If you hit me again, I’ll [[tell on]] you!', 'Ещё раз ударишь — я на тебя пожалуюсь!', 'Wenn du mich noch mal haust, verpetze ich dich!'), { level: 'B2', tr: 'opaque' }),
    W('en:vf6:telling', 'adj', 'telling', 'показательный, красноречивый', 'aufschlussreich, vielsagend',
      ex('Her silence was very [[telling]].', 'Её молчание было весьма красноречивым.', 'Ihr Schweigen war sehr aufschlussreich.'), { level: 'C1', core: true }),
    V('en:vf6:retell', 'verb', 'retell', ['retells', 'retold', 'retold'], 'пересказать', 'nacherzählen',
      ex('[[Retell]] the story in your own words.', 'Перескажи историю своими словами.', 'Erzähl die Geschichte mit eigenen Worten nach.'), { level: 'B2' }),
    V('en:vf6:foretell', 'verb', 'foretell', ['foretells', 'foretold', 'foretold'], 'предсказать', 'vorhersagen, prophezeien',
      ex('Nobody could have [[foretold]] such an ending.', 'Такого конца никто не мог предсказать.', 'Ein solches Ende hätte niemand vorhersagen können.'), { level: 'C1' })
  ]);

  family('speak', 'говорить', 'sprechen',
    ['Неправильный глагол: speak — spoke — spoken. Speak up (громче), speak out (открыто высказаться), speak for (говорить от имени). Существительное — speech.',
     'Unregelmäßiges Verb: speak — spoke — spoken. Speak up (lauter sprechen), speak out (offen Stellung nehmen), speak for (im Namen von … sprechen). Das Nomen ist speech.'], [
    V('en:vf6:speak', 'verb', 'speak', ['speaks', 'spoke', 'spoken'], 'говорить', 'sprechen',
      ex('She [[speaks]] three languages.', 'Она говорит на трёх языках.', 'Sie spricht drei Sprachen.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:speak-up', 'phrasal verb', 'speak up', ['speaks up', 'spoke up', 'spoken up'], 'говорить громче; высказаться', 'lauter sprechen; den Mund aufmachen',
      ex('Could you [[speak up]]? The line’s bad.', 'Можете говорить громче? Плохо слышно.', 'Könnten Sie lauter sprechen? Die Verbindung ist schlecht.'), { level: 'B2', core: true, tr: 'transparent', pd: [0, 'up = выше, громче.', 'up = höher, lauter.'], pfx: 'up' }),
    V('en:vf6:speak-out', 'phrasal verb', 'speak out', ['speaks out', 'spoke out', 'spoken out'], 'открыто выступить', 'offen Stellung nehmen',
      ex('Few people dared to [[speak out]] against him.', 'Мало кто решался открыто выступить против него.', 'Nur wenige wagten es, offen gegen ihn aufzutreten.'), { level: 'C1', core: true, tr: 'figurative', pd: [1, 'out = вслух, для всех.', 'out = öffentlich, für alle hörbar.'], pfx: 'out' }),
    V('en:vf6:speak-for', 'phrasal verb', 'speak for', ['speaks for', 'spoke for', 'spoken for'], 'говорить от имени', 'sprechen für',
      ex('[[Speak for]] yourself!', 'Говори за себя!', 'Sprich bitte nur für dich!'), { level: 'B2', tr: 'transparent' }),
    N('en:vf6:speech', 'speech', 'speeches', 'речь', 'Rede; Sprache',
      ex('The best man’s [[speech]] was far too long.', 'Речь шафера была слишком длинной.', 'Die Rede des Trauzeugen war viel zu lang.'), { level: 'B1', core: true }),
    W('en:vf6:speechless', 'adj', 'speechless', 'лишившийся дара речи', 'sprachlos',
      ex('I was [[speechless]] with anger.', 'От злости я потерял дар речи.', 'Ich war sprachlos vor Wut.'), { level: 'B2', core: true }),
    W('en:vf6:unspoken', 'adj', 'unspoken', 'невысказанный, негласный', 'unausgesprochen',
      ex('There’s an [[unspoken]] rule that nobody sits in Dad’s chair.', 'Есть негласное правило: в папино кресло никто не садится.', 'Es gilt die unausgesprochene Regel, dass niemand in Papas Sessel sitzt.'), { level: 'C1' }),
    W('en:vf6:soft-spoken', 'adj', 'soft-spoken', 'с тихим, мягким голосом', 'leise und sanft sprechend',
      ex('The surgeon was a [[soft-spoken]] man.', 'Хирург был человеком с тихим, мягким голосом.', 'Der Chirurg war ein Mann mit leiser, sanfter Stimme.'), { level: 'C1' })
  ]);

  family('know', 'знать', 'wissen, kennen',
    ['Неправильный глагол: know — knew — known. По-немецки различают wissen (факт) и kennen (человека, место), в английском — одно know. Knowledge — без множественного числа.',
     'Unregelmäßiges Verb: know — knew — known. Deutsch trennt wissen und kennen, Englisch hat nur know. Knowledge steht nie im Plural.'], [
    V('en:vf6:know', 'verb', 'know', ['knows', 'knew', 'known'], 'знать', 'wissen, kennen',
      ex('I’ve [[known]] him since school.', 'Я знаю его со школы.', 'Ich kenne ihn seit der Schule.'), { base: true, core: true, level: 'B1' }),
    N('en:vf6:knowledge', 'knowledge', '', 'знания', 'Wissen, Kenntnisse',
      ex('My [[knowledge]] of physics is very limited.', 'Мои познания в физике очень ограниченны.', 'Meine Physikkenntnisse sind sehr begrenzt.'), { level: 'B1', core: true }),
    W('en:vf6:well-known', 'adj', 'well-known', 'известный', 'bekannt',
      ex('It’s a [[well-known]] fact that cats sleep a lot.', 'Общеизвестно, что кошки много спят.', 'Es ist allgemein bekannt, dass Katzen viel schlafen.'), { level: 'B1', core: true }),
    W('en:vf6:unknown', 'adj', 'unknown', 'неизвестный', 'unbekannt',
      ex('The letter came from an [[unknown]] sender.', 'Письмо пришло от неизвестного отправителя.', 'Der Brief kam von einem unbekannten Absender.'), { level: 'B2' }),
    W('en:vf6:knowledgeable', 'adj', 'knowledgeable', 'знающий, осведомлённый', 'kenntnisreich, sachkundig',
      ex('The guide was friendly and [[knowledgeable]].', 'Гид был приветливым и знающим.', 'Der Reiseführer war freundlich und sachkundig.'), { level: 'C1', core: true }),
    W('en:vf6:knowingly', 'adv', 'knowingly', 'сознательно; понимающе', 'wissentlich; wissend',
      ex('He never [[knowingly]] told a lie.', 'Он никогда сознательно не лгал.', 'Er hat nie wissentlich gelogen.'), { level: 'C1' }),
    N('en:vf6:know-how', 'know-how', '', 'практические знания, ноу-хау', 'Know-how, Fachwissen',
      ex('We have the money but not the [[know-how]].', 'Деньги у нас есть, а умения нет.', 'Wir haben das Geld, aber nicht das Know-how.'), { level: 'B2', core: true })
  ]);

  family('read', 'читать', 'lesen',
    ['Неправильный глагол: read — read — read; прошедшее время пишется так же, но произносится [red]. Read out (прочитать вслух), read up on (почитать по теме), read into (вычитать лишнее).',
     'Unregelmäßiges Verb: read — read — read; Vergangenheit gleich geschrieben, aber [red] gesprochen. Read out (vorlesen), read up on (sich einlesen), read into (hineininterpretieren).'], [
    V('en:vf6:read', 'verb', 'read', ['reads', 'read', 'read'], 'читать', 'lesen',
      ex('I [[read]] the whole book in one night.', 'Я прочитал всю книгу за одну ночь.', 'Ich habe das ganze Buch in einer Nacht gelesen.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:read-out', 'phrasal verb', 'read out', ['reads out', 'read out', 'read out'], 'прочитать вслух', 'vorlesen',
      ex('The teacher [[read out]] the names.', 'Учитель зачитал фамилии.', 'Der Lehrer las die Namen vor.'), { level: 'B2', core: true, tr: 'transparent', pd: [1, 'out = вслух, для всех.', 'out = laut, für alle.'], pfx: 'out' }),
    V('en:vf6:read-up-on', 'phrasal verb', 'read up on', ['reads up on', 'read up on', 'read up on'], 'почитать по теме', 'sich einlesen in',
      ex('I need to [[read up on]] the subject before the meeting.', 'До встречи мне нужно почитать об этом.', 'Ich muss mich vor dem Treffen in das Thema einlesen.'), { level: 'B2', core: true, tr: 'transparent' }),
    V('en:vf6:read-into', 'phrasal verb', 'read into', ['reads into', 'read into', 'read into'], 'вычитать лишнее, видеть скрытый смысл', 'hineininterpretieren',
      ex('Don’t [[read]] too much [[into]] his email.', 'Не ищи в его письме скрытого смысла.', 'Interpretier nicht zu viel in seine Mail hinein.'), { level: 'C1', core: true, tr: 'figurative' }),
    V('en:vf6:read-through', 'phrasal verb', 'read through', ['reads through', 'read through', 'read through'], 'прочитать от начала до конца', 'durchlesen',
      ex('[[Read through]] the text before you answer.', 'Прочитай текст до конца, прежде чем отвечать.', 'Lies den Text durch, bevor du antwortest.'), { level: 'B1', tr: 'transparent', pd: [0, 'through = от начала до конца.', 'through = von Anfang bis Ende.'], pfx: 'through' }),
    V('en:vf6:misread', 'verb', 'misread', ['misreads', 'misread', 'misread'], 'прочитать неправильно; неверно истолковать', 'falsch lesen; falsch deuten',
      ex('I [[misread]] the timetable and missed the bus.', 'Я неправильно прочитал расписание и опоздал на автобус.', 'Ich habe den Fahrplan falsch gelesen und den Bus verpasst.'), { level: 'B2' }),
    W('en:vf6:well-read', 'adj', 'well-read', 'начитанный', 'belesen',
      ex('He’s [[well-read]] but never shows off.', 'Он начитан, но никогда этим не хвастается.', 'Er ist belesen, gibt aber nie damit an.'), { level: 'C1', core: true }),
    W('en:vf6:unreadable', 'adj', 'unreadable', 'нечитаемый; непроницаемый', 'unlesbar; undurchdringlich',
      ex('His face was [[unreadable]].', 'Лицо его было непроницаемым.', 'Seine Miene war undurchdringlich.'), { level: 'C1' })
  ]);

  family('buy', 'покупать', 'kaufen',
    ['Неправильный глагол: buy — bought — bought. Buy up (скупить), buy out (выкупить долю), buy into (поверить в идею), buy off (откупиться).',
     'Unregelmäßiges Verb: buy — bought — bought. Buy up (aufkaufen), buy out (auszahlen), buy into (an etwas glauben), buy off (sich jemanden kaufen).'], [
    V('en:vf6:buy', 'verb', 'buy', ['buys', 'bought', 'bought'], 'покупать', 'kaufen',
      ex('She [[bought]] the car without a test drive.', 'Она купила машину без пробной поездки.', 'Sie hat das Auto ohne Probefahrt gekauft.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:buy-up', 'phrasal verb', 'buy up', ['buys up', 'bought up', 'bought up'], 'скупить', 'aufkaufen',
      ex('Investors are [[buying up]] whole streets.', 'Инвесторы скупают целые улицы.', 'Investoren kaufen ganze Straßenzüge auf.'), { level: 'B2', core: true, tr: 'transparent', pd: [3, 'up = всё, без остатка.', 'up = alles, restlos.'], pfx: 'up' }),
    V('en:vf6:buy-out', 'phrasal verb', 'buy out', ['buys out', 'bought out', 'bought out'], 'выкупить долю', 'auszahlen, herauskaufen',
      ex('She [[bought]] her partner [[out]].', 'Она выкупила долю партнёра.', 'Sie hat ihren Geschäftspartner ausgezahlt.'), { level: 'C1', core: true, tr: 'transparent' }),
    V('en:vf6:buy-into', 'phrasal verb', 'buy into', ['buys into', 'bought into', 'bought into'], 'поверить (в идею), принять', 'glauben an, etwas abnehmen',
      ex('I don’t [[buy into]] all that detox nonsense.', 'Я не верю во всю эту чушь про детокс.', 'Ich glaube nicht an diesen ganzen Detox-Unsinn.'), { level: 'C1', core: true, tr: 'figurative' }),
    V('en:vf6:buy-off', 'phrasal verb', 'buy off', ['buys off', 'bought off', 'bought off'], 'откупиться от, подкупить', 'sich jemanden kaufen, bestechen',
      ex('They tried to [[buy off]] the witness.', 'Они пытались подкупить свидетеля.', 'Sie versuchten, den Zeugen zu bestechen.'), { level: 'C1', tr: 'figurative' }),
    N('en:vf6:buyer', 'buyer', 'buyers', 'покупатель', 'Käufer',
      ex('We’ve finally found a [[buyer]] for the house.', 'Мы наконец нашли покупателя на дом.', 'Wir haben endlich einen Käufer für das Haus gefunden.'), { level: 'B1', core: true }),
    N('en:vf6:buyout', 'buyout', 'buyouts', 'выкуп компании', 'Übernahme, Firmenaufkauf',
      ex('The staff saved the firm with a [[buyout]].', 'Сотрудники спасли фирму, выкупив её.', 'Die Belegschaft rettete die Firma, indem sie sie aufkaufte.'), { level: 'C1' })
  ]);

  family('build', 'строить', 'bauen',
    ['Неправильный глагол: build — built — built. Build up (накопить, нарастить), build on (опираться на достигнутое), build in (встроить).',
     'Unregelmäßiges Verb: build — built — built. Build up (aufbauen, zunehmen), build on (aufbauen auf), build in (einbauen).'], [
    V('en:vf6:build', 'verb', 'build', ['builds', 'built', 'built'], 'строить', 'bauen',
      ex('They’re [[building]] a school on the hill.', 'На холме строят школу.', 'Auf dem Hügel wird eine Schule gebaut.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:build-up', 'phrasal verb', 'build up', ['builds up', 'built up', 'built up'], 'нарастить, накопить(ся)', 'aufbauen; sich ansammeln',
      ex('He [[built up]] the business from nothing.', 'Он создал это дело с нуля.', 'Er hat das Geschäft aus dem Nichts aufgebaut.'), { level: 'B2', core: true, tr: 'transparent', pd: [0, 'up = рост.', 'up = Wachstum.'], pfx: 'up' }),
    V('en:vf6:build-on', 'phrasal verb', 'build on', ['builds on', 'built on', 'built on'], 'развивать (достигнутое)', 'aufbauen auf',
      ex('We want to [[build on]] last year’s success.', 'Мы хотим развить прошлогодний успех.', 'Wir wollen auf dem Erfolg des letzten Jahres aufbauen.'), { level: 'C1', core: true, tr: 'figurative' }),
    N('en:vf6:builder', 'builder', 'builders', 'строитель', 'Bauarbeiter, Bauunternehmer',
      ex('The [[builders]] start at seven every morning.', 'Строители начинают каждое утро в семь.', 'Die Bauarbeiter fangen jeden Morgen um sieben an.'), { level: 'B1', core: true }),
    V('en:vf6:rebuild', 'verb', 'rebuild', ['rebuilds', 'rebuilt', 'rebuilt'], 'восстановить, построить заново', 'wiederaufbauen',
      ex('It took years to [[rebuild]] trust.', 'Чтобы восстановить доверие, понадобились годы.', 'Es dauerte Jahre, das Vertrauen wiederaufzubauen.'), { level: 'B2', core: true }),
    W('en:vf6:built-in', 'adj', 'built-in', 'встроенный', 'eingebaut, Einbau-',
      ex('The kitchen has a [[built-in]] dishwasher.', 'На кухне есть встроенная посудомойка.', 'Die Küche hat eine eingebaute Spülmaschine.'), { level: 'B2', core: true }),
    N('en:vf6:build-up-n', 'build-up', 'build-ups', 'нарастание, накопление', 'Ansammlung, Zunahme',
      ex('The headache is caused by a [[build-up]] of pressure.', 'Головная боль вызвана нарастающим давлением.', 'Der Kopfschmerz entsteht durch steigenden Druck.'), { level: 'C1' }),
    W('en:vf6:purpose-built', 'adj', 'purpose-built', 'специально построенный', 'eigens gebaut, Zweckbau-',
      ex('They train in a [[purpose-built]] hall.', 'Они тренируются в специально построенном зале.', 'Sie trainieren in einer eigens dafür gebauten Halle.'), { level: 'C1' })
  ]);

  family('meet', 'встречать(ся)', 'treffen, begegnen',
    ['Неправильный глагол: meet — met — met. Meet up (встретиться, договорившись), meet with (столкнуться с, вызвать). С целями и сроками meet значит «выполнить, соблюсти».',
     'Unregelmäßiges Verb: meet — met — met. Meet up (sich verabreden und treffen), meet with (stoßen auf). Mit Zielen und Fristen heißt meet „erfüllen, einhalten“.'], [
    V('en:vf6:meet', 'verb', 'meet', ['meets', 'met', 'met'], 'встречать(ся); познакомиться', 'treffen; kennenlernen',
      ex('We [[met]] at a friend’s wedding.', 'Мы познакомились на свадьбе у друга.', 'Wir haben uns auf der Hochzeit eines Freundes kennengelernt.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:meet-up', 'phrasal verb', 'meet up', ['meets up', 'met up', 'met up'], 'встретиться (договорившись)', 'sich treffen',
      ex('Let’s [[meet up]] for a coffee next week.', 'Давай встретимся за кофе на следующей неделе.', 'Lass uns nächste Woche auf einen Kaffee treffen.'), { level: 'B1', core: true, tr: 'transparent' }),
    V('en:vf6:meet-with', 'phrasal verb', 'meet with', ['meets with', 'met with', 'met with'], 'вызвать, натолкнуться на', 'stoßen auf',
      ex('The plan [[met with]] strong opposition.', 'План натолкнулся на сильное сопротивление.', 'Der Plan stieß auf heftigen Widerstand.'), { level: 'C1', core: true, tr: 'figurative' }),
    W('en:vf6:meet-halfway', 'phrase', 'meet halfway', 'пойти навстречу, найти компромисс', 'jemandem entgegenkommen',
      ex('If you drop the price a little, I’ll [[meet]] you [[halfway]].', 'Если вы немного снизите цену, я пойду вам навстречу.', 'Wenn Sie etwas nachlassen, komme ich Ihnen entgegen.'), { level: 'C1', core: true }),
    N('en:vf6:meeting', 'meeting', 'meetings', 'встреча, совещание', 'Besprechung, Treffen',
      ex('The [[meeting]] could have been an email.', 'Вместо этого совещания хватило бы письма.', 'Statt dieser Besprechung hätte eine E-Mail gereicht.'), { level: 'B1', core: true }),
    N('en:vf6:meeting-point', 'meeting point', 'meeting points', 'место встречи', 'Treffpunkt',
      ex('The fountain is our [[meeting point]].', 'Наше место встречи — у фонтана.', 'Der Brunnen ist unser Treffpunkt.'), { level: 'B2' })
  ]);

  family('show', 'показывать', 'zeigen',
    ['Глагол с двумя причастиями: show — showed — shown (реже showed). Show up (появиться), show around (показать город, дом), show through (просвечивать).',
     'Verb mit zwei Partizipien: show — showed — shown (seltener showed). Show up (auftauchen), show around (herumführen), show through (durchscheinen).'], [
    V('en:vf6:show', 'verb', 'show', ['shows', 'showed', 'shown'], 'показывать', 'zeigen',
      ex('He [[showed]] me his collection of teapots.', 'Он показал мне свою коллекцию чайников.', 'Er zeigte mir seine Teekannensammlung.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:show-up', 'phrasal verb', 'show up', ['shows up', 'showed up', 'shown up'], 'появиться, прийти', 'auftauchen, erscheinen',
      ex('Half the class didn’t [[show up]].', 'Половина класса не пришла.', 'Die halbe Klasse ist nicht aufgetaucht.'), { level: 'B2', core: true, tr: 'figurative', pd: [1, 'up = появление.', 'up = Auftauchen.'], pfx: 'up' }),
    V('en:vf6:show-around', 'phrasal verb', 'show around', ['shows around', 'showed around', 'shown around'], 'показать (город, дом), провести экскурсию', 'herumführen',
      ex('She [[showed]] us [[around]] her new office.', 'Она показала нам свой новый офис.', 'Sie führte uns durch ihr neues Büro.'), { level: 'B2', core: true, tr: 'transparent', pd: [1, 'around = по разным местам, туда-сюда.', 'around = umher, von Ort zu Ort.'], pfx: 'around' }),
    V('en:vf6:show-through', 'phrasal verb', 'show through', ['shows through', 'showed through', 'shown through'], 'просвечивать, проступать', 'durchscheinen',
      ex('The old paint is [[showing through]].', 'Старая краска просвечивает.', 'Die alte Farbe scheint durch.'), { level: 'C1', tr: 'transparent' }),
    N('en:vf6:showdown', 'showdown', 'showdowns', 'решающая схватка, выяснение отношений', 'Machtprobe, Kraftprobe',
      ex('There was a [[showdown]] between the two managers.', 'Между двумя начальниками дошло до открытого выяснения отношений.', 'Zwischen den beiden Chefs kam es zur Machtprobe.'), { level: 'C1', core: true }),
    V('en:vf6:showcase', 'verb', 'showcase', ['showcases', 'showcased', 'showcased'], 'представить с лучшей стороны', 'präsentieren, zur Schau stellen',
      ex('The festival [[showcases]] young talent.', 'Фестиваль представляет молодые таланты.', 'Das Festival präsentiert junge Talente.'), { level: 'C1', core: true }),
    N('en:vf6:showroom', 'showroom', 'showrooms', 'выставочный зал', 'Ausstellungsraum',
      ex('The sofa looked bigger in the [[showroom]].', 'В салоне диван казался больше.', 'Im Ausstellungsraum wirkte das Sofa größer.'), { level: 'B2' }),
    W('en:vf6:showy', 'adj', 'showy', 'показной, броский', 'protzig, auffällig',
      ex('He finds sports cars too [[showy]].', 'Спортивные машины кажутся ему слишком броскими.', 'Sportwagen findet er zu protzig.'), { level: 'C1' })
  ]);

  family('feel', 'чувствовать', 'fühlen',
    ['Неправильный глагол: feel — felt — felt. После feel — прилагательное: feel bad. Feel like (хотеться), feel up to (быть в силах), feel for (сочувствовать).',
     'Unregelmäßiges Verb: feel — felt — felt. Nach feel steht ein Adjektiv: feel bad. Feel like (Lust haben), feel up to (sich fähig fühlen), feel for (mitfühlen mit).'], [
    V('en:vf6:feel', 'verb', 'feel', ['feels', 'felt', 'felt'], 'чувствовать (себя)', '(sich) fühlen',
      ex('I [[feel]] much better today.', 'Сегодня я чувствую себя намного лучше.', 'Heute fühle ich mich viel besser.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:feel-like', 'phrasal verb', 'feel like', ['feels like', 'felt like', 'felt like'], 'хотеться', 'Lust haben auf',
      ex('I don’t [[feel like]] cooking tonight.', 'Мне сегодня не хочется готовить.', 'Ich habe heute keine Lust zu kochen.'), { level: 'B1', core: true, tr: 'figurative' }),
    V('en:vf6:feel-up-to', 'phrasal verb', 'feel up to', ['feels up to', 'felt up to', 'felt up to'], 'быть в силах', 'sich fähig fühlen zu',
      ex('Do you [[feel up to]] a walk?', 'У тебя есть силы на прогулку?', 'Fühlst du dich fit genug für einen Spaziergang?'), { level: 'B2', core: true, tr: 'figurative' }),
    V('en:vf6:feel-for', 'phrasal verb', 'feel for', ['feels for', 'felt for', 'felt for'], 'сочувствовать', 'mitfühlen mit',
      ex('I really [[feel for]] the parents.', 'Я очень сочувствую родителям.', 'Die Eltern tun mir wirklich leid.'), { level: 'C1', tr: 'figurative' }),
    N('en:vf6:feeling', 'feeling', 'feelings', 'чувство', 'Gefühl',
      ex('I have a [[feeling]] we’ve met before.', 'У меня такое чувство, что мы уже встречались.', 'Ich habe das Gefühl, dass wir uns schon kennen.'), { level: 'B1', core: true }),
    W('en:vf6:heartfelt', 'adj', 'heartfelt', 'искренний, сердечный', 'aufrichtig, von Herzen kommend',
      ex('Please accept my [[heartfelt]] apologies.', 'Примите мои искренние извинения.', 'Ich bitte aufrichtig um Entschuldigung.'), { level: 'C1', core: true }),
    W('en:vf6:unfeeling', 'adj', 'unfeeling', 'бесчувственный', 'gefühllos',
      ex('It was an [[unfeeling]] thing to say.', 'Говорить такое было бессердечно.', 'Es war gefühllos, so etwas zu sagen.'), { level: 'C1' })
  ]);

  family('start', 'начинать(ся)', 'anfangen, beginnen',
    ['Правильный глагол. Start out (начинать путь, карьеру), start over (начать заново), start up (запустить). Существительные: start-up, head start, non-starter.',
     'Regelmäßiges Verb. Start out (anfangen, seinen Weg beginnen), start over (neu anfangen), start up (starten, gründen). Nomen: start-up, head start, non-starter.'], [
    V('en:vf6:start', 'verb', 'start', ['starts', 'started', 'started'], 'начинать(ся)', 'anfangen, beginnen',
      ex('It’s [[starting]] to rain.', 'Начинается дождь.', 'Es fängt an zu regnen.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:start-up', 'phrasal verb', 'start up', ['starts up', 'started up', 'started up'], 'запустить, завести(сь)', 'anspringen, hochfahren; gründen',
      ex('The computer takes ages to [[start up]].', 'Компьютер запускается целую вечность.', 'Der Computer braucht ewig zum Hochfahren.'), { level: 'B2', core: true, tr: 'transparent', pd: [2, 'up = приведение в действие.', 'up = in Gang setzen.'], pfx: 'up' }),
    V('en:vf6:start-out', 'phrasal verb', 'start out', ['starts out', 'started out', 'started out'], 'начинать (карьеру, путь)', 'anfangen',
      ex('She [[started out]] as a waitress.', 'Она начинала официанткой.', 'Sie fing als Kellnerin an.'), { level: 'B2', core: true, tr: 'figurative' }),
    V('en:vf6:start-over', 'phrasal verb', 'start over', ['starts over', 'started over', 'started over'], 'начать заново', 'von vorn anfangen',
      ex('I lost the file and had to [[start over]].', 'Файл пропал, и пришлось начать заново.', 'Die Datei war weg, und ich musste von vorn anfangen.'), { level: 'B2', core: true, tr: 'figurative', note: ['Чаще в американском английском; в британском — start again.', 'Eher amerikanisch; britisch sagt man start again.'] }),
    V('en:vf6:start-off', 'phrasal verb', 'start off', ['starts off', 'started off', 'started off'], 'начать (с чего-либо)', 'anfangen (mit)',
      ex('Let’s [[start off]] with an easy question.', 'Начнём с лёгкого вопроса.', 'Fangen wir mit einer leichten Frage an.'), { level: 'B2', tr: 'transparent' }),
    V('en:vf6:restart', 'verb', 'restart', ['restarts', 'restarted', 'restarted'], 'перезапустить', 'neu starten',
      ex('Have you tried [[restarting]] it?', 'Вы пробовали перезагрузить?', 'Haben Sie es mit einem Neustart versucht?'), { level: 'B1', core: true }),
    N('en:vf6:start-up-n', 'start-up', 'start-ups', 'стартап', 'Start-up, junges Unternehmen',
      ex('Most [[start-ups]] fail within five years.', 'Большинство стартапов прогорает в первые пять лет.', 'Die meisten Start-ups scheitern in den ersten fünf Jahren.'), { level: 'B2', core: true }),
    N('en:vf6:head-start', 'head start', 'head starts', 'фора', 'Vorsprung',
      ex('I’ll give you a ten-second [[head start]].', 'Я дам тебе фору в десять секунд.', 'Ich gebe dir zehn Sekunden Vorsprung.'), { level: 'B2', core: true }),
    N('en:vf6:non-starter', 'non-starter', 'non-starters', 'заведомо безнадёжная идея', 'aussichtsloser Vorschlag',
      ex('Without parking the idea is a [[non-starter]].', 'Без парковки эта идея обречена.', 'Ohne Parkplätze ist die Idee aussichtslos.'), { level: 'C1' })
  ]);

  family('walk', 'ходить пешком', 'gehen, laufen',
    ['Правильный глагол. Walk out (уйти в знак протеста), walk away (уйти, отделаться), walk into (угодить во что-то). С дополнением: walk the dog, walk somebody home.',
     'Regelmäßiges Verb. Walk out (aus Protest gehen), walk away (weggehen, davonkommen), walk into (hineingeraten). Mit Objekt: walk the dog, walk somebody home.'], [
    V('en:vf6:walk', 'verb', 'walk', ['walks', 'walked', 'walked'], 'ходить пешком', 'gehen, laufen',
      ex('I [[walk]] to work when it’s dry.', 'В сухую погоду я хожу на работу пешком.', 'Bei trockenem Wetter gehe ich zu Fuß zur Arbeit.'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:walk-out', 'phrasal verb', 'walk out', ['walks out', 'walked out', 'walked out'], 'уйти в знак протеста, бросить', 'hinausgehen (aus Protest), verlassen',
      ex('Several people [[walked out]] during the film.', 'Несколько человек ушли посреди фильма.', 'Mehrere Leute verließen den Film vorzeitig.'), { level: 'B2', core: true, tr: 'transparent', pd: [0, 'out = наружу.', 'out = hinaus.'], pfx: 'out' }),
    V('en:vf6:walk-away', 'phrasal verb', 'walk away', ['walks away', 'walked away', 'walked away'], 'уйти; отделаться', 'weggehen; davonkommen',
      ex('He [[walked away]] from the crash without a scratch.', 'После аварии он отделался без единой царапины.', 'Er überstand den Unfall ohne einen Kratzer.'), { level: 'B2', core: true, tr: 'transparent', pd: [0, 'away = прочь.', 'away = weg.'], pfx: 'away' }),
    V('en:vf6:walk-into', 'phrasal verb', 'walk into', ['walks into', 'walked into', 'walked into'], 'натолкнуться на; угодить в', 'laufen gegen; hineingeraten',
      ex('I [[walked into]] a glass door.', 'Я врезался в стеклянную дверь.', 'Ich bin gegen eine Glastür gelaufen.'), { level: 'B2', tr: 'transparent' }),
    N('en:vf6:walkout', 'walkout', 'walkouts', 'забастовка, демонстративный уход', 'Arbeitsniederlegung',
      ex('The [[walkout]] lasted three hours.', 'Забастовка длилась три часа.', 'Die Arbeitsniederlegung dauerte drei Stunden.'), { level: 'C1' }),
    V('en:vf6:sleepwalk', 'verb', 'sleepwalk', ['sleepwalks', 'sleepwalked', 'sleepwalked'], 'ходить во сне', 'schlafwandeln',
      ex('He [[sleepwalked]] into the garden.', 'Во сне он вышел в сад.', 'Er schlafwandelte in den Garten.'), { level: 'C1', core: true }),
    W('en:vf6:walk-of-life', 'phrase', 'walk of life', 'социальный слой, профессия', 'Gesellschaftsschicht, Lebensbereich',
      ex('Volunteers come from every [[walk of life]].', 'Волонтёры — люди самых разных профессий.', 'Die Freiwilligen kommen aus allen Gesellschaftsschichten.'), { level: 'C1', core: true })
  ]);

  family('eat', 'есть', 'essen',
    ['Неправильный глагол: eat — ate — eaten. Eat out (есть в ресторане), eat up (доесть), eat into (съедать часть времени или денег). Edible — съедобный.',
     'Unregelmäßiges Verb: eat — ate — eaten. Eat out (essen gehen), eat up (aufessen), eat into (Zeit oder Geld auffressen). Edible heißt essbar.'], [
    V('en:vf6:eat', 'verb', 'eat', ['eats', 'ate', 'eaten'], 'есть', 'essen',
      ex('Have you [[eaten]] yet?', 'Ты уже ел?', 'Hast du schon gegessen?'), { base: true, core: true, level: 'B1' }),
    V('en:vf6:eat-out', 'phrasal verb', 'eat out', ['eats out', 'ate out', 'eaten out'], 'есть вне дома', 'essen gehen',
      ex('We [[eat out]] about once a month.', 'Примерно раз в месяц мы едим в ресторане.', 'Wir gehen etwa einmal im Monat essen.'), { level: 'B1', core: true, tr: 'transparent', pd: [0, 'out = вне дома.', 'out = außer Haus.'], pfx: 'out' }),
    V('en:vf6:eat-up', 'phrasal verb', 'eat up', ['eats up', 'ate up', 'eaten up'], 'доесть; поглощать', 'aufessen; auffressen',
      ex('[[Eat up]], your soup’s getting cold.', 'Доедай, суп стынет.', 'Iss auf, deine Suppe wird kalt.'), { level: 'B2', core: true, tr: 'transparent', pd: [3, 'up = до конца.', 'up = ganz, bis zum Ende.'], pfx: 'up' }),
    V('en:vf6:eat-into', 'phrasal verb', 'eat into', ['eats into', 'ate into', 'eaten into'], 'съедать (время, сбережения)', 'auffressen, aufzehren',
      ex('The repairs have [[eaten into]] our savings.', 'Ремонт съел часть наших сбережений.', 'Die Reparaturen haben an unseren Ersparnissen gezehrt.'), { level: 'C1', core: true, tr: 'figurative' }),
    V('en:vf6:overeat', 'verb', 'overeat', ['overeats', 'overate', 'overeaten'], 'переедать', 'sich überessen, zu viel essen',
      ex('Everyone [[overeats]] at Christmas.', 'На Рождество все переедают.', 'An Weihnachten isst jeder zu viel.'), { level: 'B2', core: true }),
    W('en:vf6:edible', 'adj', 'edible', 'съедобный', 'essbar',
      ex('Are these flowers [[edible]]?', 'Эти цветы съедобны?', 'Sind diese Blüten essbar?'), { level: 'B2', core: true }),
    N('en:vf6:eater', 'eater', 'eaters', 'едок', 'Esser',
      ex('My son is a fussy [[eater]].', 'Мой сын привередлив в еде.', 'Mein Sohn ist ein wählerischer Esser.'), { level: 'B2' }),
    W('en:vf6:uneaten', 'adj', 'uneaten', 'несъеденный', 'nicht aufgegessen',
      ex('The sandwiches lay [[uneaten]] on the table.', 'Бутерброды так и лежали нетронутыми на столе.', 'Die Brote lagen unberührt auf dem Tisch.'), { level: 'C1' })
  ]);


  /* Particle pages list the new verbs; ROOT_PLAN keeps verb families together. */
  P.items.forEach(function (w) {
    if (!w.particle || !w.prefixDrill || !P.prefixes[w.prefix]) return;
    var m = P.prefixes[w.prefix].meanings[w.prefixDrill.meaning];
    if (!m || m.examples.some(function (e) { return e.t === w.t; })) return;
    var first = function (s) { return String(s || '').split(';')[0].trim(); };
    m.examples.push(ex(w.t, first(w.ru), first(w.de)));
  });
  P.config.ROOT_PLAN = P.config.ROOT_PLAN.filter(function (id) { return /^vf-/.test(id) && NEW_ORDER.indexOf(id) < 0; })
    .concat(NEW_ORDER, P.config.ROOT_PLAN.filter(function (id) { return !/^vf-/.test(id); }));
})();
