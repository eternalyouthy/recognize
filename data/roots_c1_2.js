/* German verb root families, batch 5 (B2–C1): sorgen, trauen, zählen, ordnen, liegen, sitzen, schaffen, spannen, springen, fühlen, folgen, nutzen, fragen, dringen, fließen, sichern. Existing cards join by id (E), so nothing is duplicated. Loaded after all words. */
(function () {
  'use strict';
  var P = GT.packs.de;
  function ex(de, ru, en) { return { de: de, ru: ru, en: en }; }
  function X(o, ru, en, e, opts) {
    opts = opts || {};
    o.ru = ru; o.en = en; o.examples = Array.isArray(e) ? e : [e]; o.level = opts.level || 'B2';
    ['base', 'core', 'prefix', 'sep', 'stress', 'morph'].forEach(function (k) { if (opts[k]) o[k] = opts[k]; });
    if (opts.tr) o.transparency = opts.tr;
    if (opts.pd) o.prefixDrill = opts.pd;
    if (opts.note) o.note = { ru: opts.note[0], en: opts.note[1] };
    return o;
  }
  function V(id, de, forms, ru, en, e, opts) {
    return X({ id: id, pos: 'verb', de: de, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, ru, en, e, opts);
  }
  function N(id, article, de, plural, ru, en, e, opts) {
    return X({ id: id, pos: 'noun', article: article, de: de, plural: plural || undefined }, ru, en, e, opts);
  }
  function W(id, pos, de, ru, en, e, opts) { return X({ id: id, pos: pos, de: de }, ru, en, e, opts); }
  /** An existing card joins the family (same id, same progress). */
  function E(id, opts) {
    var it = P.byId[id];
    if (!it) { P.loadErrors.push('roots_c1_2: no card ' + id); return null; }
    if (opts) {
      ['core', 'prefix', 'sep', 'stress', 'morph'].forEach(function (k) { if (opts[k] && !it[k]) it[k] = opts[k]; });
      if (opts.tr && !it.transparency) it.transparency = opts.tr;
    }
    return it;
  }
  function R(id, ru, en, note, words) {
    if (P.roots[id]) return;
    GT.registerRoot({ id: id, verb: id, t: id, ru: ru, en: en, note: { ru: note[0], en: note[1] }, words: words.filter(Boolean) });
    if (P.config.ROOT_PLAN.indexOf(id) < 0) P.config.ROOT_PLAN.push(id);
  }

  R('sorgen', 'заботиться; обеспечивать', 'to take care of; to ensure',
    ['Слабый глагол: sorgt — sorgte — hat gesorgt. Sorgen für + Akk. — заботиться о ком-то или обеспечивать что-то; sich sorgen um + Akk. — беспокоиться. Приставка уточняет, что это за забота: entsorgen (утилизировать), versorgen (снабжать), vorsorgen (позаботиться заранее).',
     'Weak verb: sorgt — sorgte — hat gesorgt. Sorgen für + acc. means to look after or to ensure; sich sorgen um + acc. means to worry about. The prefix says what kind of care it is: entsorgen (dispose of), versorgen (supply), vorsorgen (provide in advance).'], [
    V('r6-sorgen-sorgen', 'sorgen', ['sorgt', 'sorgte', 'hat gesorgt'], 'заботиться; обеспечивать', 'to take care of; to ensure',
      ex('Wer [[sorgt]] für die Kinder, wenn du arbeitest?', 'Кто заботится о детях, когда ты работаешь?', 'Who looks after the children when you’re at work?'), { base: true, level: 'B1' }),
    E('b1-x27-besorgen', { core: true, tr: 'figurative', prefix: 'be', sep: 'untrennbar', stress: 'besórgen', morph: 'be-sorg-en' }),
    E('b2-x27-entsorgen', { core: true, tr: 'transparent', prefix: 'ent', sep: 'untrennbar', stress: 'entsórgen', morph: 'ent-sorg-en' }),
    V('r6-sorgen-versorgen', 'versorgen', ['versorgt', 'versorgte', 'hat versorgt'], 'снабжать; ухаживать', 'to supply; to look after',
      ex('Ein Windpark [[versorgt]] die ganze Insel mit Strom.', 'Ветропарк снабжает электричеством весь остров.', 'A wind farm supplies the whole island with electricity.'), { core: true, tr: 'transparent', prefix: 'ver', sep: 'untrennbar', stress: 'versórgen', morph: 'ver-sorg-en', level: 'B2' }),
    E('w6-vorsorgen', { core: true, tr: 'transparent', prefix: 'vor', sep: 'trennbar', stress: 'vórsorgen', morph: 'vor-sorg-en' }),
    E('b1-g2-sorge', { core: true }),
    E('b2-x27-vorsorge', { core: true }),
    N('r6-sorgen-fuersorge', 'die', 'Fürsorge', '', 'забота, попечение', 'care, welfare',
      ex('Ohne die [[Fürsorge]] seiner Tochter wäre er im Heim.', 'Без заботы дочери он был бы в доме престарелых.', 'Without his daughter’s care he would be in a home.'), { level: 'C1' }),
    W('r6-sorgen-sorgfaeltig', 'adj', 'sorgfältig', 'тщательный', 'careful, thorough',
      ex('Lesen Sie den Vertrag [[sorgfältig]] durch.', 'Внимательно прочитайте договор.', 'Read the contract through carefully.'), { core: true, level: 'B2' }),
    W('r6-sorgen-sorglos', 'adj', 'sorglos', 'беззаботный; беспечный', 'carefree; careless',
      ex('Er geht sehr [[sorglos]] mit seinen Passwörtern um.', 'Он очень беспечно обращается со своими паролями.', 'He is very careless with his passwords.'), { core: true, level: 'B2' }),
    W('r6-sorgen-besorgt', 'adj', 'besorgt', 'обеспокоенный', 'worried, concerned',
      ex('Die Ärztin machte ein [[besorgtes]] Gesicht.', 'У врача было обеспокоенное лицо.', 'The doctor looked concerned.'), { level: 'B2' })
  ]);

  R('trauen', 'доверять; решаться; сочетать браком', 'to trust; to dare; to marry (perform the ceremony)',
    ['Слабый глагол: traut — traute — hat getraut. Кому доверяют — дательный: Ich traue ihm nicht. Sich trauen + zu-Infinitiv — решиться. В загсе trauen — «расписывать», отсюда Trauung и Trauzeuge.',
     'Weak verb: traut — traute — hat getraut. The person you trust is in the dative: Ich traue ihm nicht. Sich trauen + zu-infinitive means to dare. At a registry office trauen means to marry a couple, hence Trauung and Trauzeuge.'], [
    V('r6-trauen-trauen', 'trauen', ['traut', 'traute', 'hat getraut'], 'доверять; решаться (sich)', 'to trust; to dare (sich)',
      ex('Ich [[traue]] diesem Angebot nicht.', 'Я не доверяю этому предложению.', 'I don’t trust this offer.'), { base: true, level: 'B2' }),
    V('r6-trauen-vertrauen', 'vertrauen', ['vertraut', 'vertraute', 'hat vertraut'], 'доверять', 'to trust, to have confidence in',
      ex('Ich [[vertraue]] dir voll und ganz.', 'Я полностью тебе доверяю.', 'I trust you completely.'), { core: true, tr: 'transparent', prefix: 'ver', sep: 'untrennbar', stress: 'vertráuen', morph: 'ver-trau-en', level: 'B1' }),
    E('b2-d23-anvertrauen', { core: true }),
    V('r6-trauen-zutrauen', 'zutrauen', ['traut zu', 'traute zu', 'hat zugetraut'], 'считать способным на что-то', 'to believe someone capable of',
      ex('Das hätte ich ihm nie [[zugetraut]].', 'Я от него такого никогда не ожидал.', 'I would never have thought him capable of that.'), { core: true, tr: 'figurative', prefix: 'zu', sep: 'trennbar', stress: 'zútrauen', morph: 'zu-trau-en', level: 'C1' }),
    V('r6-trauen-misstrauen', 'misstrauen', ['misstraut', 'misstraute', 'hat misstraut'], 'не доверять', 'to distrust',
      ex('Viele Bürger [[misstrauen]] der neuen Regierung.', 'Многие граждане не доверяют новому правительству.', 'Many citizens distrust the new government.'), { core: true, tr: 'transparent', prefix: 'miss', sep: 'untrennbar', stress: 'misstráuen', morph: 'miss-trau-en', level: 'C1' }),
    E('b1-x27-vertrauen', { core: true }),
    N('r6-trauen-misstrauen-n', 'das', 'Misstrauen', '', 'недоверие', 'distrust, suspicion',
      ex('Sein [[Misstrauen]] gegenüber Ärzten sitzt tief.', 'Его недоверие к врачам очень глубокое.', 'His distrust of doctors runs deep.'), { core: true, level: 'C1' }),
    W('r6-trauen-vertraut', 'adj', 'vertraut', 'знакомый, близкий', 'familiar',
      ex('Die Stimme am Telefon klang [[vertraut]].', 'Голос в трубке звучал знакомо.', 'The voice on the phone sounded familiar.'), { core: true, level: 'B2' }),
    N('r6-trauen-trauung', 'die', 'Trauung', 'die Trauungen', 'бракосочетание', 'wedding ceremony',
      ex('Die [[Trauung]] findet im Rathaus statt.', 'Бракосочетание пройдёт в ратуше.', 'The wedding ceremony will take place at the town hall.'), { level: 'B2' }),
    N('r6-trauen-trauzeuge', 'der', 'Trauzeuge', 'die Trauzeugen', 'свидетель на свадьбе', 'best man, witness',
      ex('Mein Bruder ist mein [[Trauzeuge]].', 'Мой брат — свидетель на моей свадьбе.', 'My brother is my best man.'), { level: 'B2' })
  ]);

  R('zählen', 'считать; иметь значение', 'to count; to matter',
    ['Слабый глагол: zählt — zählte — hat gezählt. Zählen auf + Akk. — рассчитывать на кого-то, zählen zu + Dat. — относиться к чему-то. Родственно Zahl. Erzählen когда-то значило «перечислять по порядку».',
     'Weak verb: zählt — zählte — hat gezählt. Zählen auf + acc. means to count on, zählen zu + dat. to be among. It is related to Zahl. Erzählen once meant to list things in order.'], [
    V('r6-zaehlen-zaehlen', 'zählen', ['zählt', 'zählte', 'hat gezählt'], 'считать; иметь значение', 'to count; to matter',
      ex('Auf mich kannst du [[zählen]].', 'На меня ты можешь рассчитывать.', 'You can count on me.'), { base: true, level: 'B1' }),
    V('r6-zaehlen-erzaehlen', 'erzählen', ['erzählt', 'erzählte', 'hat erzählt'], 'рассказывать', 'to tell (a story)',
      ex('[[Erzähl]] mir von deiner Reise!', 'Расскажи мне о своей поездке!', 'Tell me about your trip!'), { core: true, tr: 'opaque', prefix: 'er', sep: 'untrennbar', stress: 'erzä́hlen', morph: 'er-zähl-en', level: 'B1' }),
    V('r6-zaehlen-aufzaehlen', 'aufzählen', ['zählt auf', 'zählte auf', 'hat aufgezählt'], 'перечислять', 'to list, to enumerate',
      ex('Er [[zählte]] alle Fehler einzeln [[auf]].', 'Он перечислил все ошибки по одной.', 'He listed every single mistake.'), { core: true, tr: 'figurative', prefix: 'auf', sep: 'trennbar', stress: 'áufzählen', morph: 'auf-zähl-en', level: 'B2' }),
    V('r6-zaehlen-abzaehlen', 'abzählen', ['zählt ab', 'zählte ab', 'hat abgezählt'], 'отсчитать, пересчитать', 'to count out',
      ex('Die Freunde kann ich an einer Hand [[abzählen]].', 'Друзей я могу пересчитать по пальцам одной руки.', 'I can count my friends on the fingers of one hand.'), { core: true, tr: 'transparent', prefix: 'ab', sep: 'trennbar', stress: 'ábzählen', morph: 'ab-zähl-en', level: 'B2' }),
    V('r6-zaehlen-mitzaehlen', 'mitzählen', ['zählt mit', 'zählte mit', 'hat mitgezählt'], 'посчитать тоже, учесть; считать вместе', 'to include in the count; to count along',
      ex('Hast du die Kinder [[mitgezählt]]?', 'Детей ты тоже посчитал?', 'Did you include the children in the count?'), { tr: 'transparent', prefix: 'mit', sep: 'trennbar', stress: 'mítzählen', morph: 'mit-zähl-en', level: 'B2' }),
    V('r6-zaehlen-verzaehlen', 'sich verzählen', ['verzählt sich', 'verzählte sich', 'hat sich verzählt'], 'обсчитаться', 'to miscount',
      ex('Ich habe [[mich verzählt]], es sind nur neun.', 'Я обсчитался, их только девять.', 'I’ve miscounted, there are only nine.'), { core: true, tr: 'transparent', prefix: 'ver', sep: 'untrennbar', stress: 'verzä́hlen', morph: 'ver-zähl-en', pd: { ex: 0, meaning: 0, explain: { ru: 'ver- = ошибка.', en: 'ver- = by mistake.' } }, level: 'B2' }),
    N('r6-zaehlen-erzaehlung', 'die', 'Erzählung', 'die Erzählungen', 'рассказ, повесть', 'story, tale',
      ex('Die [[Erzählung]] spielt in einem Bergdorf.', 'Действие рассказа происходит в горной деревне.', 'The story is set in a mountain village.'), { core: true, level: 'B2' }),
    N('r6-zaehlen-zaehler', 'der', 'Zähler', 'die Zähler', 'счётчик', 'meter, counter',
      ex('Der [[Zähler]] hängt im Keller.', 'Счётчик висит в подвале.', 'The meter is in the basement.'), { level: 'B2' }),
    W('r6-zaehlen-unzaehlig', 'adj', 'unzählig', 'бесчисленный', 'countless',
      ex('Wir haben [[unzählige]] Fotos gemacht.', 'Мы сделали бесчисленное множество фотографий.', 'We took countless photos.'), { core: true, level: 'B2' })
  ]);

  R('ordnen', 'упорядочивать, раскладывать', 'to put in order, to arrange',
    ['Слабый глагол: ordnet — ordnete — hat geordnet (перед -t вставляется -e-). Семья делится на «порядок» (einordnen, zuordnen, Ordnung) и «приказ» (anordnen, verordnen, Verordnung).',
     'Weak verb: ordnet — ordnete — hat geordnet, with an extra -e- before -t. The family splits into “order” as arrangement (einordnen, zuordnen, Ordnung) and as command (anordnen, verordnen, Verordnung).'], [
    V('r6-ordnen-ordnen', 'ordnen', ['ordnet', 'ordnete', 'hat geordnet'], 'упорядочивать', 'to put in order',
      ex('Ich muss endlich meine Unterlagen [[ordnen]].', 'Мне пора наконец разобрать свои документы.', 'I really must put my papers in order.'), { base: true, level: 'B2' }),
    V('r6-ordnen-anordnen', 'anordnen', ['ordnet an', 'ordnete an', 'hat angeordnet'], 'распорядиться; расположить', 'to order; to arrange',
      ex('Der Richter [[ordnete]] eine Untersuchung [[an]].', 'Судья распорядился провести экспертизу.', 'The judge ordered an examination.'), { core: true, tr: 'figurative', prefix: 'an', sep: 'trennbar', stress: 'ánordnen', morph: 'an-ordn-en', level: 'C1' }),
    E('b2-medien-einordnen', { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinordnen', morph: 'ein-ordn-en' }),
    E('w5-zuordnen', { core: true, prefix: 'zu', sep: 'trennbar', stress: 'zúordnen', morph: 'zu-ordn-en' }),
    V('r6-ordnen-verordnen', 'verordnen', ['verordnet', 'verordnete', 'hat verordnet'], 'прописать, предписать', 'to prescribe',
      ex('Der Arzt hat ihr strenge Ruhe [[verordnet]].', 'Врач прописал ей полный покой.', 'The doctor ordered her to have complete rest.'), { core: true, tr: 'figurative', prefix: 'ver', sep: 'untrennbar', stress: 'verórdnen', morph: 'ver-ordn-en', level: 'C1' }),
    V('r6-ordnen-unterordnen', 'unterordnen', ['ordnet unter', 'ordnete unter', 'hat untergeordnet'], 'подчинять', 'to subordinate',
      ex('Sie will ihre Karriere nicht der Familie [[unterordnen]].', 'Она не хочет подчинять карьеру семье.', 'She doesn’t want to put her career second to her family.'), { tr: 'transparent', prefix: 'unter', sep: 'trennbar', stress: 'únterordnen', morph: 'unter-ordn-en', level: 'C1' }),
    N('r6-ordnen-ordnung', 'die', 'Ordnung', 'die Ordnungen', 'порядок', 'order, tidiness',
      ex('In der Küche herrscht [[Ordnung]].', 'На кухне порядок.', 'Everything is tidy in the kitchen.'), { core: true, level: 'B1' }),
    N('r6-ordnen-verordnung', 'die', 'Verordnung', 'die Verordnungen', 'постановление; назначение врача', 'regulation; prescription',
      ex('Die neue [[Verordnung]] gilt ab Januar.', 'Новое постановление действует с января.', 'The new regulation applies from January.'), { core: true, level: 'C1' }),
    N('r6-ordnen-unordnung', 'die', 'Unordnung', '', 'беспорядок', 'mess, disorder',
      ex('Entschuldige die [[Unordnung]], wir ziehen gerade um.', 'Извини за беспорядок, мы как раз переезжаем.', 'Sorry about the mess, we’re in the middle of moving.'), { core: true, level: 'B1' }),
    E('b1-x27-ordentlich', { core: true })
  ]);

  R('liegen', 'лежать, находиться', 'to lie, to be situated',
    ['Сильный глагол: liegt — lag — hat gelegen (на юге ist gelegen). Легко спутать с legen: legen — класть, liegen — лежать. Es liegt an + Dat. — дело в чём-то; das liegt mir — это моё.',
     'Strong verb: liegt — lag — hat gelegen (ist gelegen in the south). Do not confuse it with legen, to lay. Es liegt an + dat. means the reason is; das liegt mir means it suits me.'], [
    V('r6-liegen-liegen', 'liegen', ['liegt', 'lag', 'hat gelegen'], 'лежать, находиться', 'to lie, to be situated',
      ex('Das Dorf [[liegt]] direkt an der Grenze.', 'Деревня находится прямо на границе.', 'The village is right on the border.'), { base: true, level: 'B1' }),
    V('r6-liegen-vorliegen', 'vorliegen', ['liegt vor', 'lag vor', 'hat vorgelegen'], 'иметься, быть представленным', 'to be available, to exist',
      ex('Uns [[liegen]] noch keine Ergebnisse [[vor]].', 'Результатов у нас пока нет.', 'We don’t have any results yet.'), { core: true, tr: 'figurative', prefix: 'vor', sep: 'trennbar', stress: 'vórliegen', morph: 'vor-lieg-en', level: 'C1' }),
    E('w5-unterliegen', { core: true, prefix: 'unter', sep: 'untrennbar', stress: 'unterlíegen', morph: 'unter-lieg-en' }),
    E('w5-erliegen', { prefix: 'er', sep: 'untrennbar', stress: 'erlíegen', morph: 'er-lieg-en' }),
    E('c1-d23-obliegen'),
    V('r6-liegen-naheliegen', 'naheliegen', ['liegt nahe', 'lag nahe', 'hat nahegelegen'], 'напрашиваться (о выводе)', 'to be obvious, to suggest itself',
      ex('Der Verdacht [[liegt nahe]], dass er lügt.', 'Напрашивается подозрение, что он лжёт.', 'There is good reason to suspect that he is lying.'), { core: true, tr: 'figurative', level: 'C1' }),
    V('r6-liegen-zurueckliegen', 'zurückliegen', ['liegt zurück', 'lag zurück', 'hat zurückgelegen'], 'быть в прошлом; отставать', 'to be in the past; to be behind',
      ex('Der Unfall [[liegt]] zwei Jahre [[zurück]].', 'Авария была два года назад.', 'The accident happened two years ago.'), { core: true, tr: 'figurative', prefix: 'zurück', sep: 'trennbar', stress: 'zurǘckliegen', morph: 'zurück-lieg-en', level: 'C1' }),
    E('w5-naheliegend', { core: true }),
    W('r6-liegen-entlegen', 'adj', 'entlegen', 'отдалённый, глухой', 'remote',
      ex('Sie wohnen in einem [[entlegenen]] Tal.', 'Они живут в отдалённой долине.', 'They live in a remote valley.'), { level: 'C1' }),
    N('r6-liegen-lage', 'die', 'Lage', 'die Lagen', 'положение, расположение', 'situation; location',
      ex('Die [[Lage]] an der Grenze ist ruhig.', 'Обстановка на границе спокойная.', 'The situation at the border is calm.'), { core: true, level: 'B1' }),
    N('r6-liegen-liege', 'die', 'Liege', 'die Liegen', 'шезлонг, кушетка', 'sunlounger, couch',
      ex('Um sieben sind schon alle [[Liegen]] am Pool belegt.', 'К семи утра все лежаки у бассейна уже заняты.', 'By seven all the sunloungers by the pool are taken.'), { level: 'B1' }),
    E('telc26-anliegen', { core: true })
  ]);

  R('sitzen', 'сидеть; хорошо сидеть (об одежде)', 'to sit; to fit',
    ['Сильный глагол: sitzt — saß — hat gesessen (на юге ist gesessen). Setzen — сажать, sitzen — сидеть. Besitzen значит «владеть», Besitz — «владение», Sitz — «место» и «штаб-квартира».',
     'Strong verb: sitzt — saß — hat gesessen (ist gesessen in the south). Setzen is to seat, sitzen to be sitting. Besitzen means to own, der Besitz possession, der Sitz a seat or headquarters.'], [
    V('r6-sitzen-sitzen', 'sitzen', ['sitzt', 'saß', 'hat gesessen'], 'сидеть; хорошо сидеть (об одежде)', 'to sit; to fit',
      ex('Der Anzug [[sitzt]] perfekt.', 'Костюм сидит идеально.', 'The suit fits perfectly.'), { base: true, level: 'B1' }),
    V('r6-sitzen-besitzen', 'besitzen', ['besitzt', 'besaß', 'hat besessen'], 'владеть, обладать', 'to own, to possess',
      ex('Sie [[besitzt]] ein Haus am See.', 'Она владеет домом у озера.', 'She owns a house by the lake.'), { core: true, tr: 'figurative', prefix: 'be', sep: 'untrennbar', stress: 'besítzen', morph: 'be-sitz-en', level: 'B1' }),
    V('r6-sitzen-absitzen', 'absitzen', ['sitzt ab', 'saß ab', 'hat abgesessen'], 'отсидеть (срок, время)', 'to serve (a sentence); to sit out',
      ex('Er hat seine Strafe [[abgesessen]].', 'Он отсидел свой срок.', 'He has served his sentence.'), { core: true, tr: 'transparent', prefix: 'ab', sep: 'trennbar', stress: 'ábsitzen', morph: 'ab-sitz-en', pd: { ex: 0, meaning: 5, explain: { ru: 'ab- = до конца.', en: 'ab- = to completion.' } }, level: 'C1' }),
    V('r6-sitzen-festsitzen', 'festsitzen', ['sitzt fest', 'saß fest', 'hat festgesessen'], 'застрять', 'to be stuck',
      ex('Wegen des Schnees [[saßen]] wir zwei Tage [[fest]].', 'Из-за снега мы застряли на два дня.', 'We were stuck for two days because of the snow.'), { core: true, tr: 'transparent', prefix: 'fest', sep: 'trennbar', stress: 'féstsitzen', morph: 'fest-sitz-en', level: 'B2' }),
    V('r6-sitzen-nachsitzen', 'nachsitzen', ['sitzt nach', 'saß nach', 'hat nachgesessen'], 'остаться после уроков (в наказание)', 'to be in detention',
      ex('Er musste zweimal [[nachsitzen]].', 'Ему дважды пришлось оставаться после уроков.', 'He was put in detention twice.'), { tr: 'transparent', prefix: 'nach', sep: 'trennbar', stress: 'náchsitzen', morph: 'nach-sitz-en', pd: { ex: 0, meaning: 2, explain: { ru: 'nach- = позже, после.', en: 'nach- = afterwards.' } }, level: 'B2' }),
    N('r6-sitzen-besitz', 'der', 'Besitz', '', 'владение, имущество', 'possession, property',
      ex('Das Schloss ist in privatem [[Besitz]].', 'Замок находится в частной собственности.', 'The castle is privately owned.'), { core: true, level: 'B2' }),
    N('r6-sitzen-besitzer', 'der', 'Besitzer', 'die Besitzer', 'владелец', 'owner',
      ex('Der [[Besitzer]] des Hundes haftet.', 'За собаку отвечает владелец.', 'The dog’s owner is liable.'), { core: true, level: 'B1' }),
    N('r6-sitzen-sitz', 'der', 'Sitz', 'die Sitze', 'сиденье; место; штаб-квартира', 'seat; headquarters',
      ex('Die Firma hat ihren [[Sitz]] in Linz.', 'Штаб-квартира фирмы в Линце.', 'The company has its headquarters in Linz.'), { core: true, level: 'B2' }),
    E('pro-x27-sitzung', { core: true }),
    N('r6-sitzen-vorsitz', 'der', 'Vorsitz', 'die Vorsitze', 'председательство', 'chair(manship)',
      ex('Wer übernimmt den [[Vorsitz]]?', 'Кто возьмёт на себя председательство?', 'Who will take the chair?'), { level: 'C1' }),
    W('r6-sitzen-besessen', 'adj', 'besessen', 'одержимый', 'obsessed',
      ex('Er ist von Sauberkeit [[besessen]].', 'Он помешан на чистоте.', 'He is obsessed with cleanliness.'), { level: 'C1' })
  ]);

  R('schaffen', 'успевать, справляться; создавать', 'to manage; to create',
    ['Две модели: слабый schaffte — geschafft «успеть, справиться» и сильный schuf — geschaffen «создать». От первой Ich habe es geschafft!, от второй Schöpfer, Geschöpf и «wie geschaffen für».',
     'Two patterns: weak schaffte — geschafft, to manage, and strong schuf — geschaffen, to create. The first gives Ich habe es geschafft!, the second Schöpfer, Geschöpf and “wie geschaffen für”.'], [
    V('r6-schaffen-schaffen', 'schaffen', ['schafft', 'schaffte / schuf', 'hat geschafft / geschaffen'], 'успевать, справляться; создавать', 'to manage; to create',
      ex('Wir haben den letzten Bus gerade noch [[geschafft]].', 'Мы едва успели на последний автобус.', 'We just managed to catch the last bus.'), { base: true, level: 'B1' }),
    V('r6-schaffen-abschaffen', 'abschaffen', ['schafft ab', 'schaffte ab', 'hat abgeschafft'], 'отменять, упразднять', 'to abolish',
      ex('Wann wurde die Wehrpflicht [[abgeschafft]]?', 'Когда отменили воинскую обязанность?', 'When was conscription abolished?'), { core: true, tr: 'figurative', prefix: 'ab', sep: 'trennbar', stress: 'ábschaffen', morph: 'ab-schaff-en', level: 'B2' }),
    V('r6-schaffen-anschaffen', 'anschaffen', ['schafft an', 'schaffte an', 'hat angeschafft'], 'приобрести (вещь надолго)', 'to buy, to acquire',
      ex('Wir haben uns eine neue Waschmaschine [[angeschafft]].', 'Мы приобрели новую стиральную машину.', 'We’ve bought a new washing machine.'), { core: true, tr: 'figurative', prefix: 'an', sep: 'trennbar', stress: 'ánschaffen', morph: 'an-schaff-en', level: 'B2' }),
    V('r6-schaffen-beschaffen', 'beschaffen', ['beschafft', 'beschaffte', 'hat beschafft'], 'достать, раздобыть', 'to procure, to obtain',
      ex('Die Schule muss neue Tische [[beschaffen]].', 'Школе нужно закупить новые парты.', 'The school has to procure new desks.'), { core: true, tr: 'figurative', prefix: 'be', sep: 'untrennbar', stress: 'bescháffen', morph: 'be-schaff-en', level: 'C1' }),
    V('r6-schaffen-verschaffen', 'verschaffen', ['verschafft', 'verschaffte', 'hat verschafft'], 'обеспечить, доставить (возможность)', 'to provide with, to gain',
      ex('Der Rundgang [[verschaffte]] uns einen guten Überblick.', 'Обход позволил нам составить хорошее представление.', 'The tour gave us a good overview.'), { core: true, tr: 'figurative', prefix: 'ver', sep: 'untrennbar', stress: 'verscháffen', morph: 'ver-schaff-en', level: 'C1' }),
    N('r6-schaffen-anschaffung', 'die', 'Anschaffung', 'die Anschaffungen', 'приобретение, покупка', 'purchase, acquisition',
      ex('Ein E-Bike ist eine teure [[Anschaffung]].', 'Электровелосипед — дорогая покупка.', 'An e-bike is an expensive purchase.'), { core: true, level: 'B2' }),
    E('w5-beschaffung'),
    N('r6-schaffen-abschaffung', 'die', 'Abschaffung', '', 'отмена, упразднение', 'abolition',
      ex('Die Partei fordert die [[Abschaffung]] der Studiengebühren.', 'Партия требует отменить плату за обучение.', 'The party is calling for the abolition of tuition fees.'), { level: 'C1' }),
    N('r6-schaffen-schoepfer', 'der', 'Schöpfer', 'die Schöpfer', 'творец, создатель', 'creator',
      ex('Der [[Schöpfer]] dieser Figur blieb unbekannt.', 'Создатель этого персонажа остался неизвестен.', 'The creator of this character remained unknown.'), { level: 'C1' }),
    V('r6-schaffen-erschaffen', 'erschaffen', ['erschafft', 'erschuf', 'hat erschaffen'], 'создать, сотворить', 'to create',
      ex('Der Autor hat eine eigene Welt [[erschaffen]].', 'Автор создал собственный мир.', 'The author has created a world of his own.'), { tr: 'transparent', prefix: 'er', sep: 'untrennbar', stress: 'erscháffen', morph: 'er-schaff-en', level: 'C1' })
  ]);

  R('spannen', 'натягивать, напрягать', 'to stretch, to tighten',
    ['Слабый глагол: spannt — spannte — hat gespannt. Всё, что натянуто: верёвка, мышцы, сюжет. Отсюда spannend (захватывающий), gespannt (в нетерпении), entspannen (расслабить) и Spannung (напряжение, в том числе электрическое).',
     'Weak verb: spannt — spannte — hat gespannt. It covers anything stretched tight: a rope, muscles, a plot. Hence spannend (exciting), gespannt (curious, eager), entspannen (relax) and Spannung (tension, also voltage).'], [
    V('r6-spannen-spannen', 'spannen', ['spannt', 'spannte', 'hat gespannt'], 'натягивать, напрягать', 'to stretch, to tighten',
      ex('Wir [[spannten]] ein Seil zwischen zwei Bäume.', 'Мы натянули верёвку между двумя деревьями.', 'We stretched a rope between two trees.'), { base: true, level: 'B2' }),
    E('b1-leisure-entspannen', { core: true }),
    V('r6-spannen-anspannen', 'anspannen', ['spannt an', 'spannte an', 'hat angespannt'], 'напрягать', 'to tense, to strain',
      ex('[[Spannen]] Sie die Bauchmuskeln [[an]].', 'Напрягите мышцы живота.', 'Tense your stomach muscles.'), { core: true, tr: 'transparent', prefix: 'an', sep: 'trennbar', stress: 'ánspannen', morph: 'an-spann-en', level: 'B2' }),
    V('r6-spannen-ausspannen', 'ausspannen', ['spannt aus', 'spannte aus', 'hat ausgespannt'], 'отдохнуть; отбить (партнёра, разг.)', 'to take a break; to steal (a partner)',
      ex('Ihr solltet ein paar Tage [[ausspannen]].', 'Вам стоило бы отдохнуть несколько дней.', 'You should take a few days’ rest.'), { core: true, tr: 'figurative', prefix: 'aus', sep: 'trennbar', stress: 'áusspannen', morph: 'aus-spann-en', level: 'C1' }),
    V('r6-spannen-ueberspannen', 'überspannen', ['überspannt', 'überspannte', 'hat überspannt'], 'перекрывать (о мосте); перегибать', 'to span; to overstretch',
      ex('Eine alte Brücke [[überspannt]] die Schlucht.', 'Через ущелье перекинут старый мост.', 'An old bridge spans the gorge.'), { tr: 'transparent', prefix: 'über', sep: 'untrennbar', stress: 'überspánnen', morph: 'über-spann-en', level: 'C1' }),
    N('r6-spannen-spannung', 'die', 'Spannung', 'die Spannungen', 'напряжение; напряжённость; интрига', 'tension; voltage; suspense',
      ex('Die [[Spannung]] zwischen den Nachbarn wächst.', 'Напряжённость между соседями растёт.', 'Tension between the neighbours is growing.'), { core: true, level: 'B2' }),
    E('b2-psyche-anspannung', { core: true }),
    N('r6-spannen-spannweite', 'die', 'Spannweite', 'die Spannweiten', 'размах (крыльев); диапазон', 'wingspan; range',
      ex('Der Adler hat eine [[Spannweite]] von über zwei Metern.', 'Размах крыльев орла больше двух метров.', 'The eagle has a wingspan of over two metres.'), { level: 'C1' }),
    W('r6-spannen-gespannt', 'adj', 'gespannt', 'в нетерпении, заинтригованный', 'curious, eager',
      ex('Ich bin [[gespannt]], wie der Film endet.', 'Мне не терпится узнать, чем закончится фильм.', 'I’m curious to see how the film ends.'), { core: true, level: 'B1' }),
    W('r6-spannen-angespannt', 'adj', 'angespannt', 'напряжённый', 'tense',
      ex('Die Stimmung im Team ist [[angespannt]].', 'Обстановка в команде напряжённая.', 'The mood in the team is tense.'), { core: true, level: 'B2' }),
    W('r6-spannen-entspannt', 'adj', 'entspannt', 'расслабленный', 'relaxed',
      ex('Nach dem Urlaub wirkte sie viel [[entspannter]].', 'После отпуска она выглядела гораздо спокойнее.', 'After the holiday she seemed much more relaxed.'), { level: 'B2' })
  ]);

  R('springen', 'прыгать; лопнуть (о стекле)', 'to jump; to crack',
    ['Сильный глагол: springt — sprang — ist gesprungen. Идея резкого движения: einspringen (подменить), Vorsprung (опережение), Ursprung (исток, «то, откуда выпрыгнуло»), Seitensprung (измена). Слабый sprengen — «взрывать», то есть заставлять разлететься.',
     'Strong verb: springt — sprang — ist gesprungen. The idea is a sudden movement: einspringen (step in), der Vorsprung (lead), der Ursprung (origin), der Seitensprung (affair). The weak verb sprengen, to blow up, means to make something burst.'], [
    V('r6-springen-springen', 'springen', ['springt', 'sprang', 'ist gesprungen'], 'прыгать; лопнуть (о стекле)', 'to jump; to crack',
      ex('Die Katze [[sprang]] vom Balkon.', 'Кошка прыгнула с балкона.', 'The cat jumped off the balcony.'), { base: true, level: 'B1' }),
    V('r6-springen-einspringen', 'einspringen', ['springt ein', 'sprang ein', 'ist eingesprungen'], 'подменить, выручить', 'to step in, to stand in',
      ex('Kannst du morgen für Paul [[einspringen]]?', 'Можешь завтра подменить Пауля?', 'Can you stand in for Paul tomorrow?'), { core: true, tr: 'figurative', prefix: 'ein', sep: 'trennbar', stress: 'éinspringen', morph: 'ein-spring-en', level: 'C1' }),
    V('r6-springen-abspringen', 'abspringen', ['springt ab', 'sprang ab', 'ist abgesprungen'], 'спрыгнуть; отказаться (от участия)', 'to jump off; to pull out',
      ex('Zwei Sponsoren sind kurzfristig [[abgesprungen]].', 'Два спонсора в последний момент отказались.', 'Two sponsors pulled out at the last minute.'), { core: true, tr: 'figurative', prefix: 'ab', sep: 'trennbar', stress: 'ábspringen', morph: 'ab-spring-en', level: 'C1' }),
    V('r6-springen-ueberspringen', 'überspringen', ['überspringt', 'übersprang', 'hat übersprungen'], 'перепрыгнуть; пропустить', 'to jump over; to skip',
      ex('Sie hat die dritte Klasse [[übersprungen]].', 'Она перескочила через третий класс.', 'She skipped the third year.'), { core: true, tr: 'transparent', prefix: 'über', sep: 'untrennbar', stress: 'überspríngen', morph: 'über-spring-en', level: 'B2' }),
    V('r6-springen-aufspringen', 'aufspringen', ['springt auf', 'sprang auf', 'ist aufgesprungen'], 'вскочить', 'to jump up',
      ex('Alle [[sprangen auf]] und jubelten.', 'Все вскочили и ликовали.', 'Everybody jumped up and cheered.'), { core: true, tr: 'transparent', prefix: 'auf', sep: 'trennbar', stress: 'áufspringen', morph: 'auf-spring-en', pd: { ex: 0, meaning: 0, explain: { ru: 'auf- = вверх.', en: 'auf- = up.' } }, level: 'B2' }),
    V('r6-springen-entspringen', 'entspringen', ['entspringt', 'entsprang', 'ist entsprungen'], 'брать начало, проистекать', 'to rise (of a river); to spring from',
      ex('Die Donau [[entspringt]] im Schwarzwald.', 'Дунай берёт начало в Шварцвальде.', 'The Danube rises in the Black Forest.'), { tr: 'transparent', prefix: 'ent', sep: 'untrennbar', stress: 'entspríngen', morph: 'ent-spring-en', pd: { ex: 0, meaning: 2, explain: { ru: 'ent- = возникновение.', en: 'ent- = emergence.' } }, level: 'C1' }),
    N('r6-springen-sprung', 'der', 'Sprung', 'die Sprünge', 'прыжок; трещина', 'jump; crack',
      ex('Die Tasse hat einen [[Sprung]].', 'На чашке трещина.', 'The cup has a crack in it.'), { core: true, level: 'B2' }),
    N('r6-springen-vorsprung', 'der', 'Vorsprung', 'die Vorsprünge', 'опережение, преимущество; выступ', 'lead, head start; ledge',
      ex('Der Läufer hat zehn Sekunden [[Vorsprung]].', 'Бегун опережает соперников на десять секунд.', 'The runner has a ten-second lead.'), { core: true, level: 'B2' }),
    N('r6-springen-ursprung', 'der', 'Ursprung', 'die Ursprünge', 'происхождение, исток', 'origin',
      ex('Der [[Ursprung]] des Brauchs ist unklar.', 'Происхождение обычая неясно.', 'The origin of the custom is unclear.'), { core: true, level: 'B2' }),
    W('r6-springen-urspruenglich', 'adj', 'ursprünglich', 'первоначальный; изначально', 'original(ly)',
      ex('[[Ursprünglich]] wollte ich Pilot werden.', 'Изначально я хотел стать пилотом.', 'Originally I wanted to be a pilot.'), { core: true, level: 'B2' }),
    E('w6-sprunghaft')
  ]);

  R('fühlen', 'чувствовать; щупать', 'to feel',
    ['Слабый глагол: fühlt — fühlte — hat gefühlt. Sich fühlen + прилагательное — «чувствовать себя». Существительные делятся на Gefühl (чувство) и Fühler (усик, датчик); sich einfühlen — поставить себя на место другого.',
     'Weak verb: fühlt — fühlte — hat gefühlt. Sich fühlen + adjective describes how you feel. The nouns split into das Gefühl (feeling) and der Fühler (feeler, sensor); sich einfühlen means to empathise.'], [
    V('r6-fuehlen-fuehlen', 'fühlen', ['fühlt', 'fühlte', 'hat gefühlt'], 'чувствовать; щупать', 'to feel',
      ex('Ich [[fühle]] keinen Schmerz mehr.', 'Я больше не чувствую боли.', 'I no longer feel any pain.'), { base: true, level: 'B1' }),
    E('b1-health-fuehlen', { core: true }),
    V('r6-fuehlen-einfuehlen', 'sich einfühlen', ['fühlt sich ein', 'fühlte sich ein', 'hat sich eingefühlt'], 'вчувствоваться, поставить себя на место другого', 'to empathise',
      ex('Gute Autoren können [[sich]] in fremde Menschen [[einfühlen]].', 'Хорошие писатели умеют поставить себя на место другого.', 'Good writers can put themselves in other people’s shoes.'), { core: true, tr: 'transparent', prefix: 'ein', sep: 'trennbar', stress: 'éinfühlen', morph: 'ein-fühl-en', pd: { ex: 0, meaning: 0, explain: { ru: 'ein- = внутрь.', en: 'ein- = into.' } }, level: 'C1' }),
    V('r6-fuehlen-nachfuehlen', 'nachfühlen', ['fühlt nach', 'fühlte nach', 'hat nachgefühlt'], 'понимать чьи-то чувства', 'to understand how someone feels',
      ex('Deine Wut kann ich gut [[nachfühlen]].', 'Твою злость я хорошо понимаю.', 'I can well understand your anger.'), { tr: 'figurative', prefix: 'nach', sep: 'trennbar', stress: 'náchfühlen', morph: 'nach-fühl-en', level: 'C1' }),
    V('r6-fuehlen-anfuehlen', 'sich anfühlen', ['fühlt sich an', 'fühlte sich an', 'hat sich angefühlt'], 'быть на ощупь; ощущаться', 'to feel (to the touch)',
      ex('Der Stoff [[fühlt sich]] weich [[an]].', 'Ткань на ощупь мягкая.', 'The fabric feels soft.'), { core: true, tr: 'transparent', prefix: 'an', sep: 'trennbar', stress: 'ánfühlen', morph: 'an-fühl-en', pd: { ex: 0, meaning: 1, explain: { ru: 'an- = контакт.', en: 'an- = contact.' } }, level: 'B2' }),
    E('b1-g2-gefuehl', { core: true }),
    N('r6-fuehlen-mitgefuehl', 'das', 'Mitgefühl', '', 'сочувствие', 'compassion, sympathy',
      ex('Sie zeigte echtes [[Mitgefühl]].', 'Она проявила искреннее сочувствие.', 'She showed genuine compassion.'), { core: true, level: 'B2' }),
    W('r6-fuehlen-gefuehllos', 'adj', 'gefühllos', 'бесчувственный; онемевший', 'insensitive; numb',
      ex('Meine Finger waren vor Kälte [[gefühllos]].', 'Пальцы у меня онемели от холода.', 'My fingers were numb with cold.'), { level: 'B2' }),
    E('b2-x27-einfuehlsam', { core: true }),
    N('r6-fuehlen-fuehler', 'der', 'Fühler', 'die Fühler', 'усик (насекомого); датчик', 'feeler, antenna; sensor',
      ex('Die Schnecke streckte ihre [[Fühler]] aus.', 'Улитка выпустила рожки.', 'The snail put out its feelers.'), { level: 'C1' })
  ]);

  R('folgen', 'следовать; слушаться', 'to follow; to obey',
    ['Слабый глагол: folgt — folgte — ist gefolgt, «слушаться» — hat gefolgt. Дополнение в дательном: Folgen Sie mir! А verfolgen и befolgen требуют винительного: преследуют кого-то, соблюдают что-то.',
     'Weak verb: folgt — folgte — ist gefolgt; in the sense “to obey” it takes haben. The object is in the dative: Folgen Sie mir! Verfolgen and befolgen take the accusative.'], [
    V('r6-folgen-folgen', 'folgen', ['folgt', 'folgte', 'ist gefolgt'], 'следовать; слушаться', 'to follow; to obey',
      ex('Bitte [[folgen]] Sie mir in den Besprechungsraum.', 'Пройдите, пожалуйста, за мной в переговорную.', 'Please follow me to the meeting room.'), { base: true, level: 'B1' }),
    V('r6-folgen-verfolgen', 'verfolgen', ['verfolgt', 'verfolgte', 'hat verfolgt'], 'преследовать; следить за', 'to pursue; to follow (news)',
      ex('Die Polizei [[verfolgte]] den Dieb bis zum Bahnhof.', 'Полиция преследовала вора до вокзала.', 'The police pursued the thief to the station.'), { core: true, tr: 'transparent', prefix: 'ver', sep: 'untrennbar', stress: 'verfólgen', morph: 'ver-folg-en', level: 'B2' }),
    V('r6-folgen-befolgen', 'befolgen', ['befolgt', 'befolgte', 'hat befolgt'], 'соблюдать, выполнять', 'to follow, to comply with',
      ex('[[Befolgen]] Sie die Anweisungen des Personals.', 'Выполняйте указания персонала.', 'Follow the staff’s instructions.'), { core: true, tr: 'transparent', prefix: 'be', sep: 'untrennbar', stress: 'befólgen', morph: 'be-folg-en', pd: { ex: 0, meaning: 0, explain: { ru: 'be- = делает глагол переходным.', en: 'be- makes the verb transitive.' } }, level: 'B2' }),
    V('r6-folgen-erfolgen', 'erfolgen', ['erfolgt', 'erfolgte', 'ist erfolgt'], 'происходить, производиться (офиц.)', 'to take place, to be made',
      ex('Die Zahlung [[erfolgt]] am Monatsende.', 'Оплата производится в конце месяца.', 'Payment is made at the end of the month.'), { core: true, tr: 'figurative', prefix: 'er', sep: 'untrennbar', stress: 'erfólgen', morph: 'er-folg-en', level: 'C1' }),
    N('r6-folgen-folge', 'die', 'Folge', 'die Folgen', 'последствие; серия', 'consequence; episode',
      ex('Der Streit hatte schlimme [[Folgen]].', 'Ссора имела тяжёлые последствия.', 'The row had serious consequences.'), { core: true, level: 'B1' }),
    E('b1-g2-erfolg', { core: true }),
    E('pro-x27-nachfolger'),
    N('r6-folgen-reihenfolge', 'die', 'Reihenfolge', 'die Reihenfolgen', 'порядок, последовательность', 'order, sequence',
      ex('Bringen Sie die Bilder in die richtige [[Reihenfolge]].', 'Расположите картинки в правильном порядке.', 'Put the pictures in the right order.'), { core: true, level: 'B1' }),
    E('w6-verfolgung'),
    W('r6-folgen-folgend', 'adj', 'folgend', 'следующий', 'following',
      ex('Beachten Sie bitte [[folgende]] Hinweise.', 'Обратите внимание на следующие указания.', 'Please note the following information.'), { core: true, level: 'B1' }),
    E('w5-folglich')
  ]);

  R('nutzen', 'использовать; приносить пользу', 'to use; to be of use',
    ['Слабый глагол: nutzt — nutzte — hat genutzt; на юге и в значении «приносить пользу» часто nützen. Кому полезно — дательный: Das nützt mir nichts. Benutzen — пользоваться вещью, nutzen — извлекать пользу из возможности.',
     'Weak verb: nutzt — nutzte — hat genutzt; nützen is common in the south and for “to be of use”. The person who benefits is in the dative: Das nützt mir nichts. Benutzen is to use a thing, nutzen to make use of an opportunity.'], [
    V('r6-nutzen-nutzen', 'nutzen', ['nutzt', 'nutzte', 'hat genutzt'], 'использовать; приносить пользу', 'to use; to be of use',
      ex('[[Nutze]] die Zeit, solange die Kinder schlafen.', 'Используй время, пока дети спят.', 'Make use of the time while the children are asleep.'), { base: true, level: 'B1' }),
    V('r6-nutzen-benutzen', 'benutzen', ['benutzt', 'benutzte', 'hat benutzt'], 'пользоваться', 'to use',
      ex('Darf ich kurz dein Ladekabel [[benutzen]]?', 'Можно мне ненадолго взять твою зарядку?', 'May I use your charger for a moment?'), { core: true, tr: 'transparent', prefix: 'be', sep: 'untrennbar', stress: 'benútzen', morph: 'be-nutz-en', pd: { ex: 0, meaning: 2, explain: { ru: 'be- = действие направлено на сам предмет.', en: 'be- = the action is applied to the thing itself.' } }, level: 'B1' }),
    E('it-sec-ausnutzen', { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áusnutzen', morph: 'aus-nutz-en' }),
    V('r6-nutzen-abnutzen', 'abnutzen', ['nutzt ab', 'nutzte ab', 'hat abgenutzt'], 'изнашивать', 'to wear out',
      ex('Die Treppe ist nach hundert Jahren stark [[abgenutzt]].', 'За сто лет лестница сильно износилась.', 'After a hundred years the stairs are badly worn.'), { core: true, tr: 'transparent', prefix: 'ab', sep: 'trennbar', stress: 'ábnutzen', morph: 'ab-nutz-en', pd: { ex: 0, meaning: 2, explain: { ru: 'ab- = убывание.', en: 'ab- = reduction.' } }, level: 'C1' }),
    E('w6-nutzen', { core: true }),
    N('r6-nutzen-nutzung', 'die', 'Nutzung', 'die Nutzungen', 'использование', 'use, utilisation',
      ex('Die private [[Nutzung]] des Firmenwagens ist erlaubt.', 'Личное использование служебной машины разрешено.', 'Private use of the company car is allowed.'), { core: true, level: 'B2' }),
    N('r6-nutzen-benutzer', 'der', 'Benutzer', 'die Benutzer', 'пользователь', 'user',
      ex('Der [[Benutzer]] muss sein Passwort ändern.', 'Пользователь должен сменить пароль.', 'The user has to change their password.'), { level: 'B1' }),
    W('r6-nutzen-nuetzlich', 'adj', 'nützlich', 'полезный', 'useful',
      ex('Danke, das war ein [[nützlicher]] Tipp.', 'Спасибо, это был полезный совет.', 'Thanks, that was a useful tip.'), { core: true, level: 'B1' }),
    W('r6-nutzen-nutzlos', 'adj', 'nutzlos', 'бесполезный', 'useless',
      ex('Ohne Akku ist das Gerät [[nutzlos]].', 'Без аккумулятора прибор бесполезен.', 'Without a battery the device is useless.'), { core: true, level: 'B2' }),
    E('w6-eigennuetzig'),
    W('r6-nutzen-gemeinnuetzig', 'adj', 'gemeinnützig', 'общественно полезный, некоммерческий', 'charitable, non-profit',
      ex('Der Verein ist als [[gemeinnützig]] anerkannt.', 'Объединение признано некоммерческим.', 'The association is recognised as a charity.'), { level: 'C1' })
  ]);

  R('fragen', 'спрашивать', 'to ask',
    ['Слабый глагол: fragt — fragte — hat gefragt. Кого спрашивают — винительный: Ich frage dich. Fragen nach + Dat. — спрашивать о чём-то. Anfragen — сделать запрос, nachfragen — переспросить, befragen — опросить, hinterfragen — подвергнуть сомнению.',
     'Weak verb: fragt — fragte — hat gefragt. The person asked is in the accusative: Ich frage dich. Fragen nach + dat. means to ask about. Anfragen is to enquire, nachfragen to follow up, befragen to interview, hinterfragen to question.'], [
    V('r6-fragen-fragen', 'fragen', ['fragt', 'fragte', 'hat gefragt'], 'спрашивать', 'to ask',
      ex('[[Frag]] doch den Hausmeister!', 'Спроси у завхоза!', 'Ask the caretaker!'), { base: true, level: 'B1' }),
    V('r6-fragen-nachfragen', 'nachfragen', ['fragt nach', 'fragte nach', 'hat nachgefragt'], 'переспросить, уточнить', 'to enquire, to follow up',
      ex('Ich habe zweimal [[nachgefragt]] und keine Antwort bekommen.', 'Я дважды уточнял и не получил ответа.', 'I followed up twice and got no answer.'), { core: true, tr: 'transparent', prefix: 'nach', sep: 'trennbar', stress: 'náchfragen', morph: 'nach-frag-en', pd: { ex: 0, meaning: 1, explain: { ru: 'nach- = проверить ещё раз.', en: 'nach- = checking again.' } }, level: 'B2' }),
    V('r6-fragen-anfragen', 'anfragen', ['fragt an', 'fragte an', 'hat angefragt'], 'сделать запрос', 'to enquire, to request',
      ex('Wir haben bei drei Hotels [[angefragt]].', 'Мы сделали запрос в три отеля.', 'We enquired at three hotels.'), { core: true, tr: 'transparent', prefix: 'an', sep: 'trennbar', stress: 'ánfragen', morph: 'an-frag-en', pd: { ex: 0, meaning: 3, explain: { ru: 'an- = обращение к кому-то.', en: 'an- = directed at somebody.' } }, level: 'B2' }),
    V('r6-fragen-befragen', 'befragen', ['befragt', 'befragte', 'hat befragt'], 'опрашивать', 'to question, to survey',
      ex('Die Forscher [[befragten]] tausend Schüler.', 'Исследователи опросили тысячу школьников.', 'The researchers surveyed a thousand pupils.'), { core: true, tr: 'transparent', prefix: 'be', sep: 'untrennbar', stress: 'befrágen', morph: 'be-frag-en', level: 'B2' }),
    E('c1-x27-hinterfragen', { core: true }),
    V('r6-fragen-abfragen', 'abfragen', ['fragt ab', 'fragte ab', 'hat abgefragt'], 'проверять (выученное); запрашивать (данные)', 'to test (someone on); to query',
      ex('Kannst du mir die Vokabeln [[abfragen]]?', 'Можешь проверить, как я выучил слова?', 'Can you test me on my vocabulary?'), { core: true, tr: 'figurative', prefix: 'ab', sep: 'trennbar', stress: 'ábfragen', morph: 'ab-frag-en', level: 'B2' }),
    N('r6-fragen-anfrage', 'die', 'Anfrage', 'die Anfragen', 'запрос', 'enquiry, request',
      ex('Vielen Dank für Ihre [[Anfrage]].', 'Благодарим за ваш запрос.', 'Thank you for your enquiry.'), { core: true, level: 'B1' }),
    E('b2-wirtschaft-nachfrage', { core: true }),
    E('b1-g2-umfrage', { core: true }),
    W('r6-fragen-fraglich', 'adj', 'fraglich', 'сомнительный, под вопросом', 'doubtful, questionable',
      ex('Ob er kommt, ist [[fraglich]].', 'Придёт ли он — под вопросом.', 'It is doubtful whether he’ll come.'), { level: 'C1' }),
    W('r6-fragen-gefragt', 'adj', 'gefragt', 'востребованный', 'in demand',
      ex('Handwerker sind sehr [[gefragt]].', 'Мастера очень востребованы.', 'Skilled tradespeople are in great demand.'), { level: 'B2' })
  ]);

  R('dringen', 'проникать; настаивать', 'to penetrate; to insist',
    ['Сильный глагол: dringt — drang — ist gedrungen; dringen auf + Akk. («настаивать») — hat gedrungen. Не путать с drängen (слабый, «теснить, торопить»). Родственные слова: dringend (срочный), Eindringling (непрошеный гость), Andrang (наплыв).',
     'Strong verb: dringt — drang — ist gedrungen; dringen auf + acc., to insist on, takes haben. Do not confuse it with the weak verb drängen, to push. Related: dringend (urgent), der Eindringling (intruder), der Andrang (rush).'], [
    V('r6-dringen-dringen', 'dringen', ['dringt', 'drang', 'ist gedrungen'], 'проникать; настаивать (auf)', 'to penetrate; to insist (auf)',
      ex('Kein Laut [[drang]] durch die Tür.', 'Через дверь не доносилось ни звука.', 'Not a sound came through the door.'), { base: true, level: 'C1' }),
    V('r6-dringen-eindringen', 'eindringen', ['dringt ein', 'drang ein', 'ist eingedrungen'], 'проникать внутрь, вторгаться', 'to get in, to intrude',
      ex('Wasser ist in den Keller [[eingedrungen]].', 'В подвал проникла вода.', 'Water has got into the basement.'), { core: true, tr: 'transparent', prefix: 'ein', sep: 'trennbar', stress: 'éindringen', morph: 'ein-dring-en', pd: { ex: 0, meaning: 0, explain: { ru: 'ein- = внутрь.', en: 'ein- = inside.' } }, level: 'B2' }),
    V('r6-dringen-durchdringen', 'durchdringen', ['durchdringt', 'durchdrang', 'hat durchdrungen'], 'пронизывать', 'to penetrate, to pervade',
      ex('Der Geruch von Rauch [[durchdrang]] das ganze Haus.', 'Запах дыма пропитал весь дом.', 'The smell of smoke pervaded the whole house.'), { core: true, tr: 'transparent', prefix: 'durch', sep: 'untrennbar', stress: 'durchdríngen', morph: 'durch-dring-en', pd: { ex: 0, meaning: 2, explain: { ru: 'durch- = насквозь, целиком.', en: 'durch- = covering the whole.' } }, level: 'C1' }),
    E('b2-d23-verdraengen', { core: true, tr: 'transparent', prefix: 'ver', sep: 'untrennbar', stress: 'verdrä́ngen', morph: 'ver-dräng-en' }),
    V('r6-dringen-draengen', 'drängen', ['drängt', 'drängte', 'hat gedrängt'], 'теснить; торопить, настаивать', 'to push; to press, to urge',
      ex('Die Zeit [[drängt]].', 'Время поджимает.', 'Time is pressing.'), { core: true, level: 'B2' }),
    V('r6-dringen-aufdraengen', 'aufdrängen', ['drängt auf', 'drängte auf', 'hat aufgedrängt'], 'навязывать', 'to force on',
      ex('Ich will dir meine Hilfe nicht [[aufdrängen]].', 'Я не хочу навязывать тебе помощь.', 'I don’t want to force my help on you.'), { tr: 'figurative', prefix: 'auf', sep: 'trennbar', stress: 'áufdrängen', morph: 'auf-dräng-en', level: 'C1' }),
    E('b1-x27-dringend', { core: true }),
    E('w5-eindringlich', { core: true }),
    E('w6-aufdringlich', { core: true }),
    N('r6-dringen-andrang', 'der', 'Andrang', '', 'наплыв, давка', 'rush, crush',
      ex('Beim Start des Vorverkaufs war der [[Andrang]] riesig.', 'В начале предпродажи наплыв был огромный.', 'There was a huge rush when advance sales began.'), { core: true, level: 'C1' }),
    N('r6-dringen-eindringling', 'der', 'Eindringling', 'die Eindringlinge', 'непрошеный гость, злоумышленник', 'intruder',
      ex('Der Hund bellte den [[Eindringling]] an.', 'Собака лаяла на непрошеного гостя.', 'The dog barked at the intruder.'), { level: 'C1' })
  ]);

  R('fließen', 'течь', 'to flow',
    ['Сильный глагол: fließt — floss — ist geflossen. Течёт вода, речь, деньги: fließend Deutsch sprechen, der Einfluss (влияние — «втекание»), überflüssig (лишний — «льющийся через край»), flüssig (жидкий; при деньгах).',
     'Strong verb: fließt — floss — ist geflossen. Water, speech and money can flow: fließend Deutsch sprechen, der Einfluss (influence, literally in-flow), überflüssig (superfluous, overflowing), flüssig (liquid; solvent).'], [
    V('r6-fliessen-fliessen', 'fließen', ['fließt', 'floss', 'ist geflossen'], 'течь', 'to flow',
      ex('Der Rhein [[fließt]] in die Nordsee.', 'Рейн впадает в Северное море.', 'The Rhine flows into the North Sea.'), { base: true, level: 'B1' }),
    V('r6-fliessen-einfliessen', 'einfließen', ['fließt ein', 'floss ein', 'ist eingeflossen'], 'вливаться; учитываться', 'to flow into; to be incorporated',
      ex('Ihre Kritik ist in den Entwurf [[eingeflossen]].', 'Её критику учли в проекте.', 'Her criticism has been incorporated into the draft.'), { core: true, tr: 'transparent', prefix: 'ein', sep: 'trennbar', stress: 'éinfließen', morph: 'ein-fließ-en', pd: { ex: 0, meaning: 0, explain: { ru: 'ein- = внутрь.', en: 'ein- = into.' } }, level: 'C1' }),
    V('r6-fliessen-zusammenfliessen', 'zusammenfließen', ['fließt zusammen', 'floss zusammen', 'ist zusammengeflossen'], 'сливаться', 'to flow together, to merge',
      ex('Hier [[fließen]] zwei Flüsse [[zusammen]].', 'Здесь сливаются две реки.', 'Two rivers merge here.'), { core: true, tr: 'transparent', prefix: 'zusammen', sep: 'trennbar', stress: 'zusámmenfließen', morph: 'zusammen-fließ-en', pd: { ex: 0, meaning: 0, explain: { ru: 'zusammen- = вместе.', en: 'zusammen- = together.' } }, level: 'C1' }),
    V('r6-fliessen-ueberfliessen', 'überfließen', ['fließt über', 'floss über', 'ist übergeflossen'], 'переливаться через край', 'to overflow',
      ex('Dreh den Hahn zu, die Wanne [[fließt über]]!', 'Закрой кран, ванна переливается!', 'Turn off the tap, the bath is overflowing!'), { tr: 'transparent', prefix: 'über', sep: 'trennbar', stress: 'ǘberfließen', morph: 'über-fließ-en', pd: { ex: 0, meaning: 3, explain: { ru: 'über- = через край.', en: 'über- = over the edge.' } }, level: 'C1' }),
    E('b1-g2-beeinflussen', { core: true }),
    N('r6-fliessen-fluss', 'der', 'Fluss', 'die Flüsse', 'река; поток', 'river; flow',
      ex('Der [[Fluss]] ist im Sommer fast trocken.', 'Летом река почти пересыхает.', 'The river is almost dry in summer.'), { core: true, level: 'B1' }),
    E('b1-g2-einfluss', { core: true }),
    E('w5-ueberfluss', { core: true }),
    W('r6-fliessen-ueberfluessig', 'adj', 'überflüssig', 'лишний, излишний', 'superfluous, unnecessary',
      ex('Der Kommentar war völlig [[überflüssig]].', 'Это замечание было совершенно лишним.', 'The comment was completely unnecessary.'), { core: true, level: 'B2' }),
    W('r6-fliessen-fluessig', 'adj', 'flüssig', 'жидкий; беглый; при деньгах', 'liquid; fluent; solvent',
      ex('Erhitzen Sie die Butter, bis sie [[flüssig]] ist.', 'Нагрейте масло, пока оно не растопится.', 'Heat the butter until it is liquid.'), { core: true, level: 'B1' }),
    W('r6-fliessen-einflussreich', 'adj', 'einflussreich', 'влиятельный', 'influential',
      ex('Er stammt aus einer [[einflussreichen]] Familie.', 'Он из влиятельной семьи.', 'He comes from an influential family.'), { level: 'B2' })
  ]);

  R('sichern', 'обеспечивать, защищать; сохранять', 'to secure, to safeguard; to save',
    ['Слабый глагол: sichert — sicherte — hat gesichert, от прилагательного sicher. Sichern — защитить или сохранить (файл), versichern — застраховать или заверить, zusichern — официально пообещать, absichern — подстраховать.',
     'Weak verb: sichert — sicherte — hat gesichert, from the adjective sicher. Sichern is to secure or save (a file), versichern to insure or assure, zusichern to guarantee formally, absichern to safeguard.'], [
    V('r6-sichern-sichern', 'sichern', ['sichert', 'sicherte', 'hat gesichert'], 'обеспечивать, защищать; сохранять', 'to secure, to safeguard; to save',
      ex('Haben Sie Ihre Daten [[gesichert]]?', 'Вы сделали резервную копию данных?', 'Have you backed up your data?'), { base: true, level: 'B2' }),
    E('b1-g2-versichern', { core: true }),
    V('r6-sichern-absichern', 'absichern', ['sichert ab', 'sicherte ab', 'hat abgesichert'], 'подстраховать, обезопасить', 'to safeguard, to protect',
      ex('Die Baustelle ist schlecht [[abgesichert]].', 'Стройплощадка плохо ограждена.', 'The building site is poorly secured.'), { core: true, tr: 'figurative', prefix: 'ab', sep: 'trennbar', stress: 'ábsichern', morph: 'ab-sicher-n', level: 'C1' }),
    E('w5-zusichern', { core: true, tr: 'figurative', prefix: 'zu', sep: 'trennbar', stress: 'zúsichern', morph: 'zu-sicher-n' }),
    V('r6-sichern-verunsichern', 'verunsichern', ['verunsichert', 'verunsicherte', 'hat verunsichert'], 'вселять неуверенность', 'to unsettle',
      ex('Die vielen Regeln [[verunsichern]] die Kunden.', 'Множество правил сбивает клиентов с толку.', 'All the rules unsettle customers.'), { core: true, level: 'C1' }),
    N('r6-sichern-sicherheit', 'die', 'Sicherheit', 'die Sicherheiten', 'безопасность; уверенность', 'safety, security; certainty',
      ex('Das kann ich nicht mit [[Sicherheit]] sagen.', 'Не могу сказать этого с уверенностью.', 'I can’t say that with certainty.'), { core: true, level: 'B1' }),
    E('b1-g2-versicherung', { core: true }),
    N('r6-sichern-sicherung', 'die', 'Sicherung', 'die Sicherungen', 'предохранитель; обеспечение, защита', 'fuse; safeguarding',
      ex('Die [[Sicherung]] ist rausgeflogen.', 'Выбило пробки.', 'The fuse has blown.'), { core: true, level: 'B2' }),
    E('b2-m3-verunsicherung')
  ]);
})();
