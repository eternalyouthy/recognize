/* ENGLISH verb + particle families, batch 5 (B2–C1): throw, hang, send, shut, think, drive, stay, sit, close, burn, write, roll, tear, grow, count, lead.
 * Loaded last so existing cards are reused (no duplicate headwords, permanent ids). Glosses in ru / de. */
(function () {
  'use strict';
  var P = GT.packs.en;
  if (!P) return;
  var NEW_ORDER = [];

  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function samePos(a, b) {
    if (!a || !b) return true;
    var va = a === 'verb' || a === 'phrasal verb';
    var vb = b === 'verb' || b === 'phrasal verb';
    if (va || vb) return va && vb;
    return a === b;
  }
  function existing(t, pos) {
    var k = String(t || '').trim().toLowerCase();
    for (var i = 0; i < P.items.length; i++) {
      var x = P.items[i];
      if (samePos(x.pos, pos) && String(x.t || '').trim().toLowerCase() === k) return x;
    }
    return null;
  }
  function base(verb, forms, level, ru, de, examples, note) {
    var exst = existing(verb, 'verb');
    if (exst) {
      if (!exst.rootId) exst.base = true;
      exst.core = true;
      if (!exst.forms) exst.forms = { praes: forms[0], praet: forms[1], perf: forms[2] };
      return exst;
    }
    return {
      id: 'en:vf5:' + verb, base: true, core: true, pos: 'verb', t: verb, level: level, learnable: true,
      forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, ru: ru, de: de, examples: examples,
      note: note ? { ru: note[0], de: note[1] } : null
    };
  }
  function pv(t, pfx, m, level, ru, de, examples, par, expl, opts) {
    opts = opts || {};
    var w = existing(t, 'phrasal verb');
    if (!w) {
      w = {
        id: 'en:vf5:' + t.replace(/ /g, '-'), t: t, pos: 'phrasal verb', level: level,
        ru: ru, de: de, examples: examples, learnable: true
      };
    }
    if (pfx && !w.prefix) { w.prefix = 'pv-' + pfx; w.particle = true; }
    w.core = opts.core !== false;
    if (!w.transparency) w.transparency = opts.tr || (pfx ? 'transparent' : 'figurative');
    if (par && !w.parallel) w.parallel = { ru: par[0], de: par[1] };
    if (pfx && expl && m != null && !w.prefixDrill && w.examples && w.examples.length) {
      w.prefixDrill = { ex: 0, meaning: m, explain: { ru: expl[0], de: expl[1] } };
    }
    if (opts.note && !w.note) w.note = { ru: opts.note[0], de: opts.note[1] };
    return w;
  }
  function word(id, pos, t, level, ru, de, examples, opts) {
    opts = opts || {};
    var exst = existing(t, pos);
    if (exst) {
      if (opts.base && !exst.rootId) exst.base = true;
      if (opts.core !== false) exst.core = true;
      return exst;
    }
    var o = {
      id: 'en:vf5:w:' + id, pos: pos, t: t, level: level,
      ru: ru, de: de, examples: examples, learnable: true
    };
    if (opts.base) o.base = true;
    if (opts.core !== false) o.core = true;
    if (opts.plural) o.plural = opts.plural;
    if (opts.forms) o.forms = opts.forms;
    if (opts.note) o.note = { ru: opts.note[0], de: opts.note[1] };
    return o;
  }
  function family(verb, ru, de, note, words) {
    var id = 'vf-' + verb;
    if (P.roots[id]) return;
    words = words.filter(function (w) { return w && w.examples && w.examples.length; });
    GT.registerRoot({
      id: id, verb: verb, t: verb, label: verb.toUpperCase(), ru: ru, de: de,
      note: { ru: note[0], de: note[1] }, words: words, group: 'Verbs + particles', mapVerbs: true
    });
    NEW_ORDER.push(id);
  }

  family('throw', 'бросать', 'werfen', [
    'Неправильный глагол: throw — threw — thrown. Бросают не только мяч: throw a party (закатить вечеринку), throw away (выбросить), throw up (стошнить), throw in (дать в придачу).',
    'Unregelmäßiges Verb: throw — threw — thrown. Man wirft nicht nur Bälle: throw a party (eine Party schmeißen), throw away (wegwerfen), throw up (sich übergeben), throw in (dazugeben).'
  ], [
    base('throw', ['throws', 'threw', 'thrown'], 'B1', 'бросать', 'werfen', [ex('She [[threw]] the keys to her brother.', 'Она бросила ключи брату.', 'Sie warf ihrem Bruder die Schlüssel zu.')]),
    pv('throw away', 'away', 0, 'B1', 'выбрасывать; упустить (шанс)', 'wegwerfen; (eine Chance) vertun', [ex('Don’t [[throw away]] the receipt.', 'Не выбрасывай чек.', 'Wirf den Kassenbon nicht weg.')],
      ['ВЫбросить', 'WEGwerfen'], ['away = прочь.', 'away = weg.']),
    pv('throw out', 'out', 0, 'B2', 'выбросить; выгнать', 'rauswerfen', [ex('They were [[thrown out]] of the library for singing.', 'Их выгнали из библиотеки за пение.', 'Sie wurden wegen Singens aus der Bibliothek geworfen.')],
      ['ВЫгнать', 'RAUSwerfen'], ['out = наружу.', 'out = hinaus.']),
    pv('throw in', 'in', 0, 'B2', 'дать в придачу', '(gratis) dazugeben', [ex('Buy two chairs and we’ll [[throw in]] a cushion.', 'Купите два стула, и мы дадим в придачу подушку.', 'Kaufen Sie zwei Stühle, und wir geben ein Kissen dazu.')],
      ['В придачу', 'DAZUgeben'], ['in = внутрь, в общую кучу.', 'in = mit hinein.']),
    pv('throw up', 'up', 0, 'B2', 'стошнить (разг.)', 'sich übergeben, sich erbrechen', [ex('The baby [[threw up]] on my jacket.', 'Малыша стошнило мне на пиджак.', 'Das Baby hat sich auf meine Jacke übergeben.')],
      ['вверх', 'HOCHkommen'], ['up = вверх.', 'up = hoch.']),
    pv('throw off', 'off', 1, 'C1', 'сбросить; сбить с толку', 'abwerfen; aus dem Konzept bringen', [ex('She [[threw off]] the blanket and got up.', 'Она сбросила одеяло и встала.', 'Sie warf die Decke ab und stand auf.')],
      ['Сбросить', 'ABwerfen'], ['off = долой.', 'off = ab, herunter.']),
    pv('throw together', null, null, 'C1', 'сделать наспех', 'schnell zusammenstellen, hinhauen', [ex('I [[threw together]] a salad from leftovers.', 'Я на скорую руку сделал салат из остатков.', 'Ich habe aus Resten schnell einen Salat gemacht.')]),
    word('throwaway', 'adj', 'throwaway', 'C1', 'одноразовый; брошенный вскользь', 'Wegwerf-; beiläufig', [ex('It was just a [[throwaway]] remark.', 'Это было просто замечание вскользь.', 'Es war nur eine beiläufige Bemerkung.')])
  ]);

  family('hang', 'висеть; вешать', 'hängen', [
    'Неправильный глагол: hang — hung — hung. О казни говорят hanged. Hang around (болтаться без дела), hang out (проводить время), hang up (повесить трубку), hang on (подождать).',
    'Unregelmäßiges Verb: hang — hung — hung; bei Hinrichtungen hanged. Hang around (herumhängen), hang out (Zeit verbringen), hang up (auflegen), hang on (warten).'
  ], [
    base('hang', ['hangs', 'hung', 'hung'], 'B1', 'висеть; вешать', 'hängen', [ex('A map of the world [[hung]] above the desk.', 'Над столом висела карта мира.', 'Über dem Schreibtisch hing eine Weltkarte.')]),
    pv('hang up', 'up', 3, 'B1', 'повесить трубку; повесить (одежду)', 'auflegen; aufhängen', [ex('She [[hung up]] before I could apologise.', 'Она повесила трубку, прежде чем я успел извиниться.', 'Sie legte auf, bevor ich mich entschuldigen konnte.')],
      ['закончить', 'AUFlegen'], ['up = завершение разговора.', 'up = Abschluss des Gesprächs.']),
    pv('hang on', 'on', 1, 'B1', 'подождать; держаться', 'warten; sich festhalten', [ex('[[Hang on]] a minute, I’ll get a pen.', 'Подожди минуту, я возьму ручку.', 'Warte kurz, ich hole einen Stift.')],
      ['продолжать ждать', 'DRANbleiben'], ['on = продолжать.', 'on = weiter.']),
    pv('hang out', null, null, 'B2', 'проводить время, тусоваться', 'herumhängen, Zeit verbringen', [ex('We used to [[hang out]] at the skate park.', 'Раньше мы тусовались в скейт-парке.', 'Früher haben wir im Skatepark herumgehangen.')]),
    pv('hang around', 'around', 1, 'B2', 'болтаться поблизости, слоняться', 'herumlungern, sich herumtreiben', [ex('Don’t [[hang around]] outside the school.', 'Не слоняйся возле школы.', 'Treib dich nicht vor der Schule herum.')],
      ['слоняться вокруг', 'HERUMhängen'], ['around = без определённого направления.', 'around = herum, ohne Ziel.']),
    pv('hang on to', 'on', 1, 'C1', 'сохранить, не отдавать', 'behalten, festhalten an', [ex('[[Hang on to]] your ticket until the exit.', 'Сохраняйте билет до выхода.', 'Behalten Sie Ihr Ticket bis zum Ausgang.')],
      ['держаться за', 'FESThalten an'], ['on = не отпускать.', 'on = nicht loslassen.']),
    word('hang-up', 'noun', 'hang-up', 'C1', 'комплекс, пунктик', 'Komplex, Macke', [ex('He has a [[hang-up]] about his height.', 'У него комплекс по поводу роста.', 'Er hat einen Komplex wegen seiner Größe.')], { plural: 'hang-ups' }),
    word('hanger', 'noun', 'hanger', 'B1', 'вешалка, плечики', 'Kleiderbügel', [ex('Are there any [[hangers]] in the wardrobe?', 'В шкафу есть вешалки?', 'Sind Kleiderbügel im Schrank?')], { plural: 'hangers' })
  ]);

  family('send', 'посылать, отправлять', 'schicken, senden', [
    'Неправильный глагол: send — sent — sent. Send off (отправить), send back (вернуть), send out (разослать), send for (вызвать).',
    'Unregelmäßiges Verb: send — sent — sent. Send off (abschicken), send back (zurückschicken), send out (verschicken), send for (holen lassen).'
  ], [
    base('send', ['sends', 'sent', 'sent'], 'B1', 'посылать, отправлять', 'schicken, senden', [ex('Can you [[send]] me the address?', 'Можешь прислать мне адрес?', 'Kannst du mir die Adresse schicken?')]),
    pv('send back', 'back', 0, 'B1', 'вернуть, отослать обратно', 'zurückschicken', [ex('I [[sent]] the shoes [[back]] because they were too tight.', 'Я отослал туфли обратно: они жали.', 'Ich habe die Schuhe zurückgeschickt, weil sie zu eng waren.')],
      ['отослать обратно', 'ZURÜCKschicken'], ['back = обратно.', 'back = zurück.']),
    pv('send off', 'off', 0, 'B2', 'отправить (почтой); удалить с поля', 'abschicken; vom Platz stellen', [ex('I’ve [[sent off]] my application.', 'Я отправил заявку.', 'Ich habe meine Bewerbung abgeschickt.')],
      ['ОТправить', 'ABschicken'], ['off = прочь, в путь.', 'off = weg, los.']),
    pv('send out', 'out', 3, 'B2', 'разослать; излучать', 'verschicken; aussenden', [ex('We [[sent out]] two hundred invitations.', 'Мы разослали двести приглашений.', 'Wir haben zweihundert Einladungen verschickt.')],
      ['РАЗослать', 'AUSsenden'], ['out = многим, в разные стороны.', 'out = an viele, nach außen.']),
    pv('send for', null, null, 'C1', 'вызвать, послать за', 'kommen lassen, rufen', [ex('They [[sent for]] a doctor at once.', 'Немедленно послали за врачом.', 'Sie ließen sofort einen Arzt kommen.')]),
    pv('send up', 'up', null, 'C1', 'высмеять, спародировать (брит.)', 'parodieren, durch den Kakao ziehen (brit.)', [ex('The show [[sends up]] posh families.', 'Шоу высмеивает семьи из высшего общества.', 'Die Sendung nimmt vornehme Familien auf die Schippe.')]),
    word('sender', 'noun', 'sender', 'B1', 'отправитель', 'Absender', [ex('The letter was returned to the [[sender]].', 'Письмо вернулось отправителю.', 'Der Brief ging an den Absender zurück.')], { plural: 'senders' }),
    word('send-off', 'noun', 'send-off', 'C1', 'проводы', 'Verabschiedung', [ex('Her colleagues gave her a wonderful [[send-off]].', 'Коллеги устроили ей чудесные проводы.', 'Ihre Kollegen haben ihr eine wunderbare Verabschiedung bereitet.')], { plural: 'send-offs' })
  ]);

  family('shut', 'закрывать(ся)', 'schließen, zumachen', [
    'Неправильный глагол, все формы одинаковые: shut — shut — shut. Shut down (закрыть насовсем, выключить), shut up (замолчать, грубо), shut out (не впускать), shut off (отключить).',
    'Unregelmäßiges Verb mit gleichen Formen: shut — shut — shut. Shut down (stilllegen, herunterfahren), shut up (den Mund halten, grob), shut out (aussperren), shut off (abstellen).'
  ], [
    base('shut', ['shuts', 'shut', 'shut'], 'B1', 'закрывать(ся)', 'schließen, zumachen', [ex('[[Shut]] the window, it’s freezing.', 'Закрой окно, холодно.', 'Mach das Fenster zu, es ist eiskalt.')]),
    pv('shut down', null, null, 'B2', 'закрыть (завод); выключить (компьютер)', 'stilllegen; herunterfahren', [ex('The mine was [[shut down]] in the eighties.', 'Шахту закрыли в восьмидесятые.', 'Die Zeche wurde in den Achtzigern stillgelegt.')]),
    pv('shut up', 'up', 3, 'B2', 'замолчать (грубо)', 'den Mund halten (grob)', [ex('Oh, [[shut up]] and listen!', 'Да замолчи ты и слушай!', 'Ach, halt den Mund und hör zu!')],
      ['ЗАмолчать', 'ganz ZUmachen'], ['up = совсем, до конца.', 'up = ganz und gar.']),
    pv('shut off', 'off', 1, 'B2', 'отключить, перекрыть', 'abstellen, abdrehen', [ex('[[Shut off]] the water before you change the tap.', 'Перекрой воду, прежде чем менять кран.', 'Stell das Wasser ab, bevor du den Hahn austauschst.')],
      ['ОТключить', 'ABstellen'], ['off = отключение.', 'off = aus, ab.']),
    pv('shut out', 'out', 0, 'C1', 'не впускать, отгородиться от', 'aussperren, ausschließen', [ex('Thick curtains [[shut out]] the light.', 'Плотные шторы не пропускают свет.', 'Dicke Vorhänge halten das Licht ab.')],
      ['оставить снаружи', 'AUSsperren'], ['out = снаружи.', 'out = draußen.']),
    pv('shut away', 'away', 0, 'C1', 'запереть, спрятать подальше', 'wegsperren', [ex('He [[shuts]] himself [[away]] in his studio for weeks.', 'Он неделями запирается у себя в студии.', 'Er schließt sich wochenlang in seinem Atelier ein.')],
      ['спрятать подальше', 'WEGsperren'], ['away = подальше от всех.', 'away = weg von allen.']),
    word('shutdown', 'noun', 'shutdown', 'C1', 'остановка, закрытие', 'Stilllegung, Abschaltung', [ex('The [[shutdown]] of the reactor took hours.', 'Остановка реактора заняла несколько часов.', 'Die Abschaltung des Reaktors dauerte Stunden.')], { plural: 'shutdowns' }),
    word('shutter', 'noun', 'shutter', 'C1', 'ставень; затвор (фотоаппарата)', 'Fensterladen; Verschluss (Kamera)', [ex('We closed the [[shutters]] against the heat.', 'Мы закрыли ставни от жары.', 'Wir schlossen die Fensterläden gegen die Hitze.')], { plural: 'shutters' })
  ]);

  family('think', 'думать', 'denken', [
    'Неправильный глагол: think — thought — thought. Think over (обдумать), think up (придумать), think through (продумать до конца), think back (вспоминать).',
    'Unregelmäßiges Verb: think — thought — thought. Think over (überdenken), think up (sich ausdenken), think through (durchdenken), think back (zurückdenken).'
  ], [
    base('think', ['thinks', 'thought', 'thought'], 'B1', 'думать', 'denken', [ex('What do you [[think]] of my plan?', 'Что ты думаешь о моём плане?', 'Was hältst du von meinem Plan?')]),
    pv('think over', 'over', 2, 'B2', 'обдумать', 'sich überlegen, überdenken', [ex('I need a day to [[think]] it [[over]].', 'Мне нужен день, чтобы всё обдумать.', 'Ich brauche einen Tag, um es mir zu überlegen.')],
      ['ОБдумать', 'ÜBERdenken'], ['over = рассмотреть со всех сторон.', 'over = noch einmal prüfen.']),
    pv('think through', 'through', null, 'C1', 'продумать до конца', 'durchdenken', [ex('They hadn’t [[thought]] the plan [[through]].', 'Они не продумали план до конца.', 'Sie hatten den Plan nicht durchdacht.')]),
    pv('think up', null, null, 'B2', 'придумать, выдумать', 'sich ausdenken', [ex('Who [[thought up]] this silly rule?', 'Кто придумал это глупое правило?', 'Wer hat sich diese alberne Regel ausgedacht?')]),
    pv('think back', 'back', 2, 'B2', 'вспоминать', 'zurückdenken', [ex('[[Think back]] to your first day at school.', 'Вспомни свой первый день в школе.', 'Denk an deinen ersten Schultag zurück.')],
      ['мысленно назад', 'ZURÜCKdenken'], ['back = в прошлое.', 'back = in die Vergangenheit.']),
    pv('think ahead', null, null, 'C1', 'думать наперёд', 'vorausdenken', [ex('Good drivers always [[think ahead]].', 'Хорошие водители всегда думают наперёд.', 'Gute Fahrer denken immer voraus.')]),
    word('thinker', 'noun', 'thinker', 'C1', 'мыслитель', 'Denker', [ex('She was one of the great [[thinkers]] of her time.', 'Она была одним из великих мыслителей своего времени.', 'Sie war eine der großen Denkerinnen ihrer Zeit.')], { plural: 'thinkers' }),
    word('thoughtful', 'adj', 'thoughtful', 'B2', 'внимательный, чуткий; задумчивый', 'aufmerksam, rücksichtsvoll; nachdenklich', [ex('It was [[thoughtful]] of you to call.', 'С твоей стороны было очень мило позвонить.', 'Es war aufmerksam von dir, anzurufen.')]),
    word('thoughtless', 'adj', 'thoughtless', 'B2', 'необдуманный, бездумный', 'gedankenlos, rücksichtslos', [ex('That was a [[thoughtless]] thing to say.', 'Сказать такое было необдуманно.', 'Es war gedankenlos, so etwas zu sagen.')])
  ]);

  family('drive', 'водить; гнать; побуждать', 'fahren; treiben', [
    'Неправильный глагол: drive — drove — driven. От «гнать стадо» — к машине и к мотивации: drive away (прогнать), drive out (вытеснить), drive at (клонить к), driven (целеустремлённый).',
    'Unregelmäßiges Verb: drive — drove — driven. Vom „Treiben“ einer Herde zum Auto und zur Motivation: drive away (vertreiben), drive out (verdrängen), drive at (hinauswollen auf), driven (ehrgeizig).'
  ], [
    base('drive', ['drives', 'drove', 'driven'], 'B1', 'водить; гнать; побуждать', 'fahren; treiben', [ex('Curiosity [[drives]] most scientists.', 'Большинством учёных движет любопытство.', 'Die meisten Wissenschaftler treibt die Neugier an.')]),
    pv('drive away', 'away', 0, 'B2', 'прогнать, отпугнуть', 'vertreiben', [ex('High prices are [[driving away]] tourists.', 'Высокие цены отпугивают туристов.', 'Hohe Preise vertreiben die Touristen.')],
      ['ПРОгнать', 'VERtreiben'], ['away = прочь.', 'away = weg.']),
    pv('drive out', 'out', 0, 'C1', 'вытеснить, изгнать', 'verdrängen, vertreiben', [ex('Chain stores have [[driven out]] the small shops.', 'Сетевые магазины вытеснили маленькие лавки.', 'Ketten haben die kleinen Läden verdrängt.')],
      ['ВЫтеснить', 'HINAUStreiben'], ['out = наружу.', 'out = hinaus.']),
    pv('drive off', 'off', 0, 'B2', 'уехать (на машине)', 'wegfahren, davonfahren', [ex('He got into the taxi and [[drove off]].', 'Он сел в такси и уехал.', 'Er stieg ins Taxi und fuhr davon.')],
      ['Уехать', 'LOSfahren'], ['off = отправление.', 'off = los, weg.']),
    pv('drive at', null, null, 'C1', 'клонить к (в разговоре)', 'hinauswollen auf', [ex('What exactly are you [[driving at]]?', 'К чему ты, собственно, клонишь?', 'Worauf willst du eigentlich hinaus?')]),
    pv('drive up', 'up', null, 'C1', 'взвинчивать (цены)', 'in die Höhe treiben', [ex('Speculation is [[driving up]] rents.', 'Спекуляции взвинчивают арендную плату.', 'Spekulation treibt die Mieten in die Höhe.')]),
    word('drive-n', 'noun', 'drive', 'C1', 'напористость, целеустремлённость; кампания', 'Antrieb, Tatkraft; Kampagne', [ex('She has talent but no [[drive]].', 'Талант у неё есть, а напористости нет.', 'Sie hat Talent, aber keinen Antrieb.')], { plural: 'drives' }),
    word('driven', 'adj', 'driven', 'C1', 'целеустремлённый, одержимый делом', 'ehrgeizig, getrieben', [ex('He’s the most [[driven]] person I know.', 'Он самый целеустремлённый человек из всех, кого я знаю.', 'Er ist der ehrgeizigste Mensch, den ich kenne.')])
  ]);

  family('stay', 'оставаться', 'bleiben', [
    'Правильный глагол: stayed, staying. Stay up (не ложиться), stay in (сидеть дома), stay out (не возвращаться), stay away (держаться подальше), stay on (остаться дольше).',
    'Regelmäßiges Verb: stayed, staying. Stay up (aufbleiben), stay in (zu Hause bleiben), stay out (wegbleiben), stay away (sich fernhalten), stay on (länger bleiben).'
  ], [
    base('stay', ['stays', 'stayed', 'stayed'], 'B1', 'оставаться; останавливаться (пожить)', 'bleiben; übernachten', [ex('We [[stayed]] at my aunt’s.', 'Мы останавливались у тёти.', 'Wir haben bei meiner Tante übernachtet.')]),
    pv('stay up', 'up', 0, 'B2', 'не ложиться спать', 'aufbleiben', [ex('The kids [[stayed up]] to see the fireworks.', 'Дети не ложились, чтобы посмотреть салют.', 'Die Kinder blieben auf, um das Feuerwerk zu sehen.')],
      ['быть на ногах', 'AUFbleiben'], ['up = на ногах, не в постели.', 'up = auf, nicht im Bett.']),
    pv('stay in', 'in', 0, 'B2', 'остаться дома', 'zu Hause bleiben', [ex('Let’s [[stay in]] and order a curry.', 'Давай останемся дома и закажем карри.', 'Bleiben wir zu Hause und bestellen ein Curry.')],
      ['оставаться внутри', 'DRINbleiben'], ['in = внутри, дома.', 'in = drinnen.']),
    pv('stay out', 'out', 0, 'B2', 'не возвращаться домой допоздна', 'wegbleiben, lange ausbleiben', [ex('She’s not allowed to [[stay out]] past eleven.', 'Ей нельзя гулять после одиннадцати.', 'Sie darf nicht länger als bis elf wegbleiben.')],
      ['быть вне дома', 'AUSbleiben'], ['out = вне дома.', 'out = außer Haus.']),
    pv('stay away', 'away', 0, 'B2', 'держаться подальше', 'sich fernhalten, wegbleiben', [ex('[[Stay away]] from that dog.', 'Держись подальше от этой собаки.', 'Halt dich von dem Hund fern.')],
      ['держаться подальше', 'WEGbleiben'], ['away = на расстоянии.', 'away = weg, auf Abstand.']),
    pv('stay on', 'on', 1, 'C1', 'остаться дольше (на работе, учёбе)', 'länger bleiben, weitermachen', [ex('He [[stayed on]] as chairman for another year.', 'Он остался председателем ещё на год.', 'Er blieb noch ein Jahr Vorsitzender.')],
      ['продолжать', 'DABEIbleiben'], ['on = дальше, продолжая.', 'on = weiter.']),
    pv('stay behind', null, null, 'B2', 'остаться, когда другие ушли', 'zurückbleiben, dableiben', [ex('I [[stayed behind]] to help with the chairs.', 'Я остался, чтобы помочь убрать стулья.', 'Ich blieb noch da, um mit den Stühlen zu helfen.')])
  ]);

  family('sit', 'сидеть', 'sitzen', [
    'Неправильный глагол: sit — sat — sat. Sit down (сесть), sit up (сесть прямо, не ложиться), sit back (расслабиться), sit in on (присутствовать), sit through (высидеть).',
    'Unregelmäßiges Verb: sit — sat — sat. Sit down (sich setzen), sit up (sich aufrichten, aufbleiben), sit back (sich zurücklehnen), sit in on (beiwohnen), sit through (absitzen).'
  ], [
    base('sit', ['sits', 'sat', 'sat'], 'B1', 'сидеть', 'sitzen', [ex('We [[sat]] on the steps and ate cherries.', 'Мы сидели на ступеньках и ели вишню.', 'Wir saßen auf den Stufen und aßen Kirschen.')]),
    pv('sit down', 'down', 0, 'B1', 'сесть', 'sich hinsetzen', [ex('Please [[sit down]] and tell me what happened.', 'Садитесь, пожалуйста, и расскажите, что случилось.', 'Bitte setzen Sie sich und erzählen Sie, was passiert ist.')],
      ['вниз', 'sich HINsetzen'], ['down = вниз.', 'down = nach unten.']),
    pv('sit up', 'up', 0, 'B2', 'сесть прямо; не ложиться спать', 'sich aufsetzen; aufbleiben', [ex('[[Sit up]] straight, you’ll hurt your back.', 'Сядь прямо, а то спину испортишь.', 'Setz dich gerade hin, sonst schadest du deinem Rücken.')],
      ['выпрямиться', 'sich AUFsetzen'], ['up = вверх, прямо.', 'up = nach oben, aufrecht.']),
    pv('sit back', 'back', null, 'B2', 'откинуться, расслабиться', 'sich zurücklehnen', [ex('[[Sit back]] and enjoy the show.', 'Откиньтесь и наслаждайтесь представлением.', 'Lehnen Sie sich zurück und genießen Sie die Show.')]),
    pv('sit through', 'through', null, 'C1', 'высидеть до конца', 'bis zum Ende aushalten, absitzen', [ex('I [[sat through]] a three-hour meeting.', 'Я высидел трёхчасовое совещание.', 'Ich habe eine dreistündige Besprechung abgesessen.')]),
    pv('sit in on', null, null, 'C1', 'присутствовать (как слушатель)', 'als Gast teilnehmen an, hospitieren', [ex('Can I [[sit in on]] your lecture?', 'Можно мне послушать вашу лекцию?', 'Darf ich mich in Ihre Vorlesung setzen?')]),
    word('sitting', 'noun', 'sitting', 'C1', 'присест, сеанс', 'Sitzung; Zug, in dem man etwas tut', [ex('I read the novel in one [[sitting]].', 'Я прочитал роман за один присест.', 'Ich habe den Roman in einem Zug gelesen.')], { plural: 'sittings' })
  ]);

  family('close', 'закрывать(ся)', 'schließen', [
    'Правильный глагол: closed, closing; [z] в глаголе, но [s] в прилагательном close «близкий». Close down (закрыть насовсем), close in on (окружать), close off (перекрыть).',
    'Regelmäßiges Verb: closed, closing; mit [z], das Adjektiv close „nah“ dagegen mit [s]. Close down (schließen, dichtmachen), close in on (einkreisen), close off (absperren).'
  ], [
    base('close', ['closes', 'closed', 'closed'], 'B1', 'закрывать(ся)', 'schließen', [ex('The museum [[closes]] at six.', 'Музей закрывается в шесть.', 'Das Museum schließt um sechs.')]),
    pv('close down', null, null, 'B2', 'закрыться насовсем', 'dichtmachen, schließen', [ex('The last cinema in town has [[closed down]].', 'Последний кинотеатр в городе закрылся.', 'Das letzte Kino der Stadt hat dichtgemacht.')]),
    pv('close off', 'off', null, 'C1', 'перекрыть, закрыть доступ', 'absperren', [ex('Police [[closed off]] the street.', 'Полиция перекрыла улицу.', 'Die Polizei sperrte die Straße ab.')]),
    pv('close in on', 'in', 0, 'C1', 'окружать, настигать', 'einkreisen, näher kommen', [ex('The hunters were [[closing in on]] the fox.', 'Охотники окружали лису.', 'Die Jäger kreisten den Fuchs ein.')],
      ['подойти вплотную', 'EINkreisen'], ['in = внутрь круга.', 'in = nach innen.']),
    word('closure', 'noun', 'closure', 'C1', 'закрытие; душевное завершение', 'Schließung; innerer Abschluss', [ex('The [[closure]] of the bakery upset the whole street.', 'Закрытие пекарни расстроило всю улицу.', 'Die Schließung der Bäckerei hat die ganze Straße getroffen.')], { plural: 'closures' }),
    word('disclose', 'verb', 'disclose', 'C1', 'раскрывать (сведения)', 'offenlegen, preisgeben', [ex('The minister refused to [[disclose]] his income.', 'Министр отказался раскрыть свои доходы.', 'Der Minister weigerte sich, sein Einkommen offenzulegen.')], { forms: { praes: 'discloses', praet: 'disclosed', perf: 'disclosed' } }),
    word('enclosure', 'noun', 'enclosure', 'C1', 'вольер; приложение (к письму)', 'Gehege; Anlage (zum Brief)', [ex('The tigers have a new [[enclosure]].', 'У тигров новый вольер.', 'Die Tiger haben ein neues Gehege.')], { plural: 'enclosures' })
  ]);

  family('burn', 'гореть, жечь', 'brennen, verbrennen', [
    'В британском английском обычны обе формы: burnt и burned. Burn down (сгореть дотла), burn out (выгореть), burn off (сжечь калории), burn up (сгореть полностью).',
    'Im britischen Englisch sind burnt und burned üblich. Burn down (abbrennen), burn out (ausbrennen), burn off (Kalorien verbrennen), burn up (verglühen).'
  ], [
    base('burn', ['burns', 'burnt', 'burnt'], 'B1', 'гореть, жечь', 'brennen, verbrennen', [ex('I’ve [[burnt]] the toast again.', 'Я опять сжёг тосты.', 'Ich habe schon wieder den Toast verbrannt.')]),
    pv('burn down', 'down', 0, 'B2', 'сгореть дотла', 'abbrennen, niederbrennen', [ex('The old theatre [[burned down]] in 1920.', 'Старый театр сгорел дотла в 1920 году.', 'Das alte Theater brannte 1920 ab.')],
      ['дотла', 'NIEDERbrennen'], ['down = до основания.', 'down = bis auf den Boden.']),
    pv('burn out', 'out', 2, 'B2', 'догореть; выгореть (на работе)', 'ausbrennen', [ex('Young doctors often [[burn out]].', 'Молодые врачи часто выгорают.', 'Junge Ärzte brennen oft aus.')],
      ['ВЫгореть', 'AUSbrennen'], ['out = до конца, гаснет.', 'out = zu Ende, erlischt.']),
    pv('burn off', 'off', 1, 'C1', 'сжигать (калории, энергию)', 'verbrennen (Kalorien)', [ex('Swimming [[burns off]] a lot of calories.', 'Плавание сжигает много калорий.', 'Schwimmen verbrennt viele Kalorien.')],
      ['избавиться сжиганием', 'ABbrennen'], ['off = убрать, избавиться.', 'off = weg, loswerden.']),
    pv('burn up', 'up', 3, 'C1', 'сгореть полностью', 'verglühen, vollständig verbrennen', [ex('The satellite [[burned up]] in the atmosphere.', 'Спутник сгорел в атмосфере.', 'Der Satellit verglühte in der Atmosphäre.')],
      ['Сгореть полностью', 'VERglühen'], ['up = полностью.', 'up = vollständig.']),
    word('burner', 'noun', 'burner', 'C1', 'конфорка, горелка', 'Brenner, Kochstelle', [ex('One of the [[burners]] doesn’t light.', 'Одна из конфорок не зажигается.', 'Einer der Brenner lässt sich nicht anzünden.')], { plural: 'burners' }),
    word('burning', 'adj', 'burning', 'C1', 'горящий; животрепещущий', 'brennend', [ex('This is the [[burning]] question of our time.', 'Это животрепещущий вопрос нашего времени.', 'Das ist die brennende Frage unserer Zeit.')])
  ]);

  family('write', 'писать', 'schreiben', [
    'Неправильный глагол: write — wrote — written. Write down (записать), write off (списать со счетов), write up (оформить), write in (написать в редакцию).',
    'Unregelmäßiges Verb: write — wrote — written. Write down (aufschreiben), write off (abschreiben), write up (ausformulieren), write in (einen Leserbrief schreiben).'
  ], [
    base('write', ['writes', 'wrote', 'written'], 'B1', 'писать', 'schreiben', [ex('She has [[written]] three crime novels.', 'Она написала три детектива.', 'Sie hat drei Krimis geschrieben.')]),
    pv('write down', 'down', 2, 'B1', 'записать', 'aufschreiben', [ex('[[Write down]] the number before you forget it.', 'Запиши номер, пока не забыл.', 'Schreib die Nummer auf, bevor du sie vergisst.')],
      ['ЗАписать', 'AUFschreiben'], ['down = зафиксировать на бумаге.', 'down = schriftlich festhalten.']),
    pv('write up', 'up', 3, 'C1', 'оформить (записи в текст)', 'ausformulieren, ins Reine schreiben', [ex('I still have to [[write up]] my notes.', 'Мне ещё нужно оформить заметки.', 'Ich muss meine Notizen noch ausformulieren.')],
      ['ДОписать', 'FERTIGschreiben'], ['up = до готового вида.', 'up = fertig.']),
    pv('write back', 'back', 0, 'B1', 'ответить (на письмо)', 'zurückschreiben', [ex('She never [[wrote back]].', 'Она так и не ответила.', 'Sie hat nie zurückgeschrieben.')],
      ['в ответ', 'ZURÜCKschreiben'], ['back = в ответ.', 'back = zurück.']),
    pv('write off', 'off', null, 'C1', 'списать (долг); поставить крест на', 'abschreiben', []),
    pv('write out', 'out', null, 'B2', 'выписать (чек); написать полностью', 'ausstellen; ausschreiben', [ex('[[Write out]] the number in words.', 'Напишите число прописью.', 'Schreiben Sie die Zahl in Worten aus.')]),
    word('writer', 'noun', 'writer', 'B1', 'писатель', 'Schriftsteller', [ex('He became a [[writer]] at sixty.', 'Писателем он стал в шестьдесят.', 'Mit sechzig wurde er Schriftsteller.')], { plural: 'writers' }),
    word('handwriting', 'noun', 'handwriting', 'B2', 'почерк', 'Handschrift', [ex('Nobody can read my [[handwriting]].', 'Мой почерк никто не может разобрать.', 'Niemand kann meine Handschrift lesen.')])
  ]);

  family('roll', 'катить(ся)', 'rollen', [
    'Правильный глагол: rolled, rolling. Roll out (запустить продукт), roll over (перевернуться), roll up (закатать), roll back (откатить, отменить).',
    'Regelmäßiges Verb: rolled, rolling. Roll out (einführen), roll over (sich umdrehen), roll up (hochkrempeln), roll back (zurücknehmen).'
  ], [
    base('roll', ['rolls', 'rolled', 'rolled'], 'B1', 'катить(ся)', 'rollen', [ex('The ball [[rolled]] under the sofa.', 'Мяч закатился под диван.', 'Der Ball rollte unters Sofa.')]),
    pv('roll out', 'out', 3, 'C1', 'запускать, внедрять (продукт)', 'einführen, ausrollen', []),
    pv('roll over', 'over', null, 'B2', 'перевернуться (на другой бок)', 'sich umdrehen', [ex('He [[rolled over]] and went back to sleep.', 'Он перевернулся на другой бок и снова заснул.', 'Er drehte sich um und schlief weiter.')]),
    pv('roll up', 'up', 0, 'B2', 'закатать; подъехать, явиться', 'hochkrempeln; vorfahren, auftauchen', [ex('He [[rolled up]] his sleeves and started digging.', 'Он закатал рукава и начал копать.', 'Er krempelte die Ärmel hoch und fing an zu graben.')],
      ['закатать вверх', 'HOCHkrempeln'], ['up = вверх.', 'up = hoch.']),
    pv('roll back', 'back', 0, 'C1', 'отменить, вернуть назад (закон)', 'zurücknehmen, rückgängig machen', [ex('The new government wants to [[roll back]] the reform.', 'Новое правительство хочет отменить реформу.', 'Die neue Regierung will die Reform zurücknehmen.')],
      ['ОТкатить', 'ZURÜCKrollen'], ['back = назад.', 'back = zurück.']),
    pv('roll in', 'in', 0, 'C1', 'поступать потоком (о деньгах, заявках)', 'hereinströmen, eintrudeln', [ex('Donations kept [[rolling in]].', 'Пожертвования всё поступали.', 'Die Spenden strömten nur so herein.')],
      ['ВКатываться', 'HEREINrollen'], ['in = внутрь.', 'in = herein.']),
    word('roller', 'noun', 'roller', 'C1', 'валик, ролик', 'Walze, Farbroller', [ex('Paint the wall with a [[roller]], not a brush.', 'Крась стену валиком, а не кистью.', 'Streich die Wand mit einer Rolle, nicht mit dem Pinsel.')], { plural: 'rollers' })
  ]);

  family('tear', 'рвать', 'reißen, zerreißen', [
    'Неправильный глагол: tear [teə] — tore — torn. Существительное tear [tɪə] «слеза» произносится иначе. Tear up (разорвать), tear down (снести), tear apart (разрывать на части), tear off (оторвать).',
    'Unregelmäßiges Verb: tear [teə] — tore — torn. Das Nomen tear [tɪə] „Träne“ wird anders ausgesprochen. Tear up (zerreißen), tear down (abreißen), tear apart (auseinanderreißen), tear off (abreißen).'
  ], [
    base('tear', ['tears', 'tore', 'torn'], 'B2', 'рвать', 'reißen, zerreißen', [ex('I’ve [[torn]] my best trousers.', 'Я порвал свои лучшие брюки.', 'Ich habe mir die beste Hose zerrissen.')]),
    pv('tear up', 'up', 3, 'B2', 'разорвать в клочья', 'zerreißen', [ex('She read the letter and [[tore]] it [[up]].', 'Она прочитала письмо и разорвала его.', 'Sie las den Brief und zerriss ihn.')],
      ['РАЗорвать', 'ZERreißen'], ['up = полностью, на куски.', 'up = ganz, in Stücke.']),
    pv('tear down', 'down', 0, 'B2', 'снести (здание)', 'abreißen', [ex('They’re [[tearing down]] the old stadium.', 'Старый стадион сносят.', 'Das alte Stadion wird abgerissen.')],
      ['Снести', 'NIEDERreißen'], ['down = вниз, до земли.', 'down = nieder.']),
    pv('tear off', 'off', 1, 'B2', 'оторвать; сорвать', 'abreißen', [ex('[[Tear off]] the slip and send it in.', 'Оторвите талон и пришлите его.', 'Reißen Sie den Abschnitt ab und schicken Sie ihn ein.')],
      ['ОТорвать', 'ABreißen'], ['off = отделить.', 'off = ab.']),
    pv('tear apart', null, null, 'C1', 'разрывать на части; разносить (критикой)', 'auseinanderreißen; verreißen', [ex('The war [[tore]] the family [[apart]].', 'Война разлучила семью.', 'Der Krieg riss die Familie auseinander.')]),
    pv('tear away', 'away', null, 'C1', 'оторвать (от занятия)', 'losreißen', [ex('I couldn’t [[tear]] myself [[away]] from the book.', 'Я не мог оторваться от книги.', 'Ich konnte mich nicht von dem Buch losreißen.')]),
    word('torn', 'adj', 'torn', 'C1', 'разорванный; разрывающийся (между)', 'zerrissen; hin- und hergerissen', [ex('I’m [[torn]] between staying and leaving.', 'Я разрываюсь: остаться или уйти.', 'Ich bin hin- und hergerissen, ob ich bleiben oder gehen soll.')])
  ]);

  family('grow', 'расти; выращивать', 'wachsen; anbauen', [
    'Неправильный глагол: grow — grew — grown. Grow up (вырасти, повзрослеть), grow out of (вырасти из), grow on (постепенно понравиться), grow apart (отдалиться).',
    'Unregelmäßiges Verb: grow — grew — grown. Grow up (erwachsen werden), grow out of (herauswachsen aus), grow on (ans Herz wachsen), grow apart (sich auseinanderleben).'
  ], [
    base('grow', ['grows', 'grew', 'grown'], 'B1', 'расти; выращивать', 'wachsen; anbauen', [ex('My uncle [[grows]] tomatoes on his balcony.', 'Мой дядя выращивает помидоры на балконе.', 'Mein Onkel zieht Tomaten auf dem Balkon.')]),
    pv('grow up', 'up', 0, 'B1', 'вырасти, повзрослеть', 'aufwachsen, erwachsen werden', [ex('I [[grew up]] in a small village.', 'Я вырос в маленькой деревне.', 'Ich bin in einem kleinen Dorf aufgewachsen.')],
      ['ВЫрасти', 'AUFwachsen'], ['up = вверх, до взрослого.', 'up = hoch, bis zum Erwachsenen.']),
    pv('grow out of', 'out', 0, 'B2', 'вырасти из (одежды, привычки)', 'herauswachsen aus', [ex('He’ll [[grow out of]] biting his nails.', 'Со временем он перестанет грызть ногти.', 'Das Nägelkauen legt sich, wenn er älter wird.')],
      ['ВЫрасти из', 'HERAUSwachsen'], ['out = за пределы.', 'out = hinaus.']),
    pv('grow on', 'on', null, 'C1', 'постепенно начать нравиться', 'jemandem ans Herz wachsen', [ex('I hated the song at first, but it’s [[growing on]] me.', 'Сначала песня мне не нравилась, но теперь всё больше по душе.', 'Erst mochte ich das Lied nicht, aber es gefällt mir immer besser.')]),
    pv('grow apart', null, null, 'C1', 'отдалиться друг от друга', 'sich auseinanderleben', [ex('We [[grew apart]] after university.', 'После университета мы отдалились.', 'Nach dem Studium haben wir uns auseinandergelebt.')]),
    pv('grow back', 'back', 0, 'B2', 'отрасти снова', 'nachwachsen', [ex('Don’t cry, your hair will [[grow back]].', 'Не плачь, волосы отрастут.', 'Weine nicht, die Haare wachsen nach.')],
      ['снова', 'NACHwachsen'], ['back = снова, как было.', 'back = wieder.']),
    word('grown-up', 'noun', 'grown-up', 'B2', 'взрослый', 'Erwachsener', [ex('The [[grown-ups]] talked in the kitchen.', 'Взрослые разговаривали на кухне.', 'Die Erwachsenen unterhielten sich in der Küche.')], { plural: 'grown-ups' }),
    word('outgrow', 'verb', 'outgrow', 'C1', 'перерасти, вырасти из', 'herauswachsen aus, überflügeln', [ex('The firm has [[outgrown]] its office.', 'Фирме стало тесно в офисе.', 'Die Firma ist aus ihrem Büro herausgewachsen.')], { forms: { praes: 'outgrows', praet: 'outgrew', perf: 'outgrown' } })
  ]);

  family('count', 'считать; иметь значение', 'zählen', [
    'Правильный глагол: counted, counting. Count on (рассчитывать на), count in / out (включать / не включать), count down (вести обратный отсчёт), count towards (засчитываться).',
    'Regelmäßiges Verb: counted, counting. Count on (sich verlassen auf), count in / out (mitrechnen / nicht mitrechnen), count down (herunterzählen), count towards (angerechnet werden).'
  ], [
    base('count', ['counts', 'counted', 'counted'], 'B1', 'считать; иметь значение', 'zählen', [ex('It’s the thought that [[counts]].', 'Главное — внимание.', 'Der gute Wille zählt.')]),
    pv('count on', 'on', null, 'B2', 'рассчитывать на', 'sich verlassen auf, zählen auf', [ex('You can always [[count on]] my sister.', 'На мою сестру всегда можно рассчитывать.', 'Auf meine Schwester kann man sich immer verlassen.')]),
    pv('count out', 'out', null, 'C1', 'отсчитать; не рассчитывать на (кого-то)', 'abzählen; nicht mitrechnen', [ex('Camping in November? [[Count]] me [[out]]!', 'Поход с палаткой в ноябре? Без меня!', 'Zelten im November? Ohne mich!')]),
    pv('count down', 'down', 1, 'B2', 'вести обратный отсчёт', 'herunterzählen, die Tage zählen', [ex('The kids are [[counting down]] the days to Christmas.', 'Дети считают дни до Рождества.', 'Die Kinder zählen die Tage bis Weihnachten.')]),
    pv('count towards', null, null, 'C1', 'засчитываться в счёт', 'angerechnet werden auf', [ex('Does this course [[count towards]] my degree?', 'Этот курс засчитывается для диплома?', 'Wird dieser Kurs auf mein Studium angerechnet?')]),
    word('countless', 'adj', 'countless', 'B2', 'бесчисленный', 'unzählig', [ex('We’ve had [[countless]] arguments about it.', 'Мы бесчисленное количество раз об этом спорили.', 'Wir haben uns unzählige Male darüber gestritten.')]),
    word('headcount', 'noun', 'headcount', 'C1', 'численность персонала; подсчёт людей', 'Personalbestand; Zählung der Anwesenden', [ex('The teacher did a quick [[headcount]] on the bus.', 'Учитель быстро пересчитал всех в автобусе.', 'Der Lehrer zählte im Bus schnell durch.')], { plural: 'headcounts' })
  ]);

  family('lead', 'вести, руководить', 'führen', [
    'Неправильный глагол: lead [liːd] — led — led. Не путать с lead [led] «свинец». Lead to (приводить к), lead on (водить за нос), lead up to (предшествовать), mislead (вводить в заблуждение).',
    'Unregelmäßiges Verb: lead [liːd] — led — led; nicht verwechseln mit lead [led] „Blei“. Lead to (führen zu), lead on (an der Nase herumführen), lead up to (vorausgehen), mislead (irreführen).'
  ], [
    base('lead', ['leads', 'led', 'led'], 'B1', 'вести, руководить', 'führen', [ex('She [[leads]] a team of twelve.', 'Она руководит командой из двенадцати человек.', 'Sie leitet ein zwölfköpfiges Team.')]),
    pv('lead to', null, null, 'B1', 'приводить к', 'führen zu', [ex('Stress can [[lead to]] serious illness.', 'Стресс может привести к серьёзной болезни.', 'Stress kann zu ernsten Krankheiten führen.')]),
    pv('lead up to', 'up', null, 'C1', 'предшествовать, вести к', 'vorausgehen, führen zu', [ex('The film shows the days [[leading up to]] the disaster.', 'Фильм показывает дни, предшествовавшие катастрофе.', 'Der Film zeigt die Tage vor der Katastrophe.')]),
    pv('lead on', 'on', null, 'C1', 'водить за нос, давать ложную надежду', 'jemandem falsche Hoffnungen machen', [ex('He’s just [[leading]] you [[on]].', 'Он просто водит тебя за нос.', 'Er macht dir nur falsche Hoffnungen.')]),
    pv('lead off', 'off', null, 'C1', 'начинать; ответвляться (о дороге, комнате)', 'beginnen; abgehen von', [ex('Three rooms [[lead off]] the hall.', 'Из прихожей ведут двери в три комнаты.', 'Vom Flur gehen drei Zimmer ab.')]),
    word('leader', 'noun', 'leader', 'B1', 'лидер, руководитель', 'Anführer, Leiter', [ex('The party has chosen a new [[leader]].', 'Партия выбрала нового лидера.', 'Die Partei hat eine neue Vorsitzende gewählt.')], { plural: 'leaders' }),
    word('leadership', 'noun', 'leadership', 'B2', 'руководство, лидерство', 'Führung', [ex('The club needs strong [[leadership]].', 'Клубу нужно сильное руководство.', 'Der Verein braucht eine starke Führung.')]),
    word('mislead', 'verb', 'mislead', 'C1', 'вводить в заблуждение', 'irreführen, täuschen', [ex('The photo is meant to [[mislead]] buyers.', 'Фото рассчитано на то, чтобы ввести покупателей в заблуждение.', 'Das Foto soll die Käufer täuschen.')], { forms: { praes: 'misleads', praet: 'misled', perf: 'misled' } }),
    word('misleading', 'adj', 'misleading', 'B2', 'вводящий в заблуждение', 'irreführend', [ex('The headline is [[misleading]].', 'Заголовок вводит в заблуждение.', 'Die Schlagzeile ist irreführend.')])
  ]);

  /* Sync particle pages & ROOT_PLAN order (verb families grouped first, word-building families after) */
  P.items.forEach(function (w) {
    if (!w.particle || !w.prefixDrill || !P.prefixes[w.prefix]) return;
    var m = P.prefixes[w.prefix].meanings[w.prefixDrill.meaning];
    if (!m || m.examples.some(function (e) { return e.t === w.t; })) return;
    var first = function (s) { return String(s || '').split(';')[0].trim(); };
    m.examples.push(ex(w.t, first(w.ru), first(w.de)));
  });

  P.config.ROOT_PLAN = P.config.ROOT_PLAN.filter(function (id) { return /^vf-/.test(id) && NEW_ORDER.indexOf(id) < 0; })
    .concat(NEW_ORDER.filter(function (id) { return /^vf-/.test(id); }),
      P.config.ROOT_PLAN.filter(function (id) { return !/^vf-/.test(id) && NEW_ORDER.indexOf(id) < 0; }),
      NEW_ORDER.filter(function (id) { return !/^vf-/.test(id); }));
})();
