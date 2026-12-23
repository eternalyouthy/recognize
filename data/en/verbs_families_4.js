/* ENGLISH verb + particle families, batch 4 (B2–C1): blow, draw, wear, stick, live, talk, lay, step, sort, wind, settle, kick, wipe.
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
      id: 'en:vf4:' + verb, base: true, core: true, pos: 'verb', t: verb, level: level, learnable: true,
      forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, ru: ru, de: de, examples: examples,
      note: note ? { ru: note[0], de: note[1] } : null
    };
  }
  function pv(t, pfx, m, level, ru, de, examples, par, expl, opts) {
    opts = opts || {};
    var w = existing(t, 'phrasal verb');
    if (!w) {
      w = {
        id: 'en:vf4:' + t.replace(/ /g, '-'), t: t, pos: 'phrasal verb', level: level,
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
      id: 'en:vf4:w:' + id, pos: pos, t: t, level: level,
      ru: ru, de: de, examples: examples, learnable: true
    };
    if (opts.base) o.base = true;
    if (opts.core !== false) o.core = true;
    if (opts.plural) o.plural = opts.plural;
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

  family('blow', 'дуть; взрывать', 'blasen, wehen', [
    'Неправильный глагол: blow — blew — blown. Дует ветер, взрывается бомба, рушатся планы: blow out (задуть), blow up (взорваться, выйти из себя), blow over (утихнуть), blow away (сразить наповал).',
    'Unregelmäßiges Verb: blow — blew — blown. Der Wind weht, eine Bombe explodiert: blow out (ausblasen), blow up (explodieren, ausrasten), blow over (sich legen), blow away (umhauen).'
  ], [
    base('blow', ['blows', 'blew', 'blown'], 'B1', 'дуть; взрывать', 'blasen, wehen', [ex('A cold wind was [[blowing]] from the sea.', 'С моря дул холодный ветер.', 'Vom Meer wehte ein kalter Wind.')]),
    pv('blow out', 'out', 2, 'B2', 'задувать', 'ausblasen', [ex('Make a wish and [[blow out]] the candles.', 'Загадай желание и задуй свечи.', 'Wünsch dir was und blas die Kerzen aus.')],
      ['ЗАдуть', 'AUSblasen'], ['out = огонь гаснет.', 'out = das Feuer geht aus.']),
    pv('blow up', 'up', 3, 'B2', 'взрывать(ся); выйти из себя; раздуть (фото, шар)', 'explodieren; ausrasten; vergrößern', [ex('The argument [[blew up]] out of nowhere.', 'Ссора вспыхнула на пустом месте.', 'Der Streit ist aus dem Nichts explodiert.')],
      ['взорваться', 'in die Luft fliegen'], ['up = полностью, до предела.', 'up = vollständig, bis zum Äußersten.']),
    pv('blow over', 'over', null, 'C1', 'утихнуть, улечься', 'sich legen, vorübergehen', [ex('Don’t worry, the scandal will [[blow over]].', 'Не переживай, скандал утихнет.', 'Keine Sorge, der Skandal wird sich legen.')]),
    pv('blow away', 'away', 0, 'C1', 'сдуть; сразить наповал', 'wegwehen; umhauen', [ex('Her performance [[blew]] me [[away]].', 'Её выступление сразило меня наповал.', 'Ihr Auftritt hat mich umgehauen.')],
      ['сдуть прочь', 'WEGwehen'], ['away = прочь.', 'away = weg.']),
    pv('blow off', 'off', null, 'C1', 'отменить, забить на (разг.)', 'sausen lassen, versetzen', [ex('He [[blew off]] the meeting to go surfing.', 'Он забил на встречу и поехал сёрфить.', 'Er ließ das Meeting sausen, um surfen zu gehen.')])
  ]);

  family('draw', 'рисовать; тянуть, привлекать', 'zeichnen; ziehen, anziehen', [
    'Неправильный глагол: draw — drew — drawn. Общая идея — «тянуть»: линию по бумаге, деньги со счёта, внимание к себе. draw up (составить договор), draw on (опираться на), draw out (затягивать).',
    'Unregelmäßiges Verb: draw — drew — drawn. Gemeinsame Idee „ziehen“: einen Strich, Geld vom Konto, Aufmerksamkeit. draw up (aufsetzen), draw on (zurückgreifen auf), draw out (in die Länge ziehen).'
  ], [
    base('draw', ['draws', 'drew', 'drawn'], 'B1', 'рисовать; тянуть, привлекать', 'zeichnen; ziehen, anziehen', [ex('The exhibition [[draws]] thousands of visitors.', 'Выставка привлекает тысячи посетителей.', 'Die Ausstellung zieht Tausende Besucher an.')]),
    pv('draw up', 'up', 2, 'C1', 'составлять (договор, план)', 'aufsetzen, ausarbeiten', [ex('Our lawyer is [[drawing up]] the contract.', 'Наш юрист составляет договор.', 'Unser Anwalt setzt den Vertrag auf.')],
      ['СОставить', 'AUFsetzen'], ['up = создать, подготовить.', 'up = erstellen, einrichten.']),
    pv('draw on', 'on', null, 'C1', 'опираться на, использовать', 'zurückgreifen auf', [ex('The novel [[draws on]] her own childhood.', 'Роман опирается на её собственное детство.', 'Der Roman greift auf ihre eigene Kindheit zurück.')]),
    pv('draw out', 'out', 0, 'C1', 'затягивать; разговорить; снять (деньги)', 'in die Länge ziehen; hervorlocken; abheben', [ex('She knows how to [[draw out]] shy children.', 'Она умеет разговорить застенчивых детей.', 'Sie versteht es, schüchterne Kinder aus der Reserve zu locken.')],
      ['вытянуть НАРУЖУ', 'heRAUSziehen'], ['out = наружу.', 'out = heraus.']),
    pv('draw in', 'in', 0, 'C1', 'втягивать, затягивать; сокращаться (о днях)', 'hineinziehen; kürzer werden (Tage)', [ex('They’re quarrelling again, but I refuse to be [[drawn in]].', 'Они опять ссорятся, но я не дам себя втянуть.', 'Sie streiten schon wieder, aber ich lasse mich nicht hineinziehen.')],
      ['ВТЯнуть', 'hiNEINziehen'], ['in = внутрь.', 'in = hinein.']),
    pv('draw back', 'back', 0, 'C1', 'отпрянуть, отступить', 'zurückweichen', [ex('He [[drew back]] in horror.', 'Он в ужасе отпрянул.', 'Er wich entsetzt zurück.')],
      ['отпрянуть НАЗАД', 'ZURÜCKweichen'], ['back = назад.', 'back = zurück.'])
  ]);

  family('wear', 'носить (одежду); изнашиваться', 'tragen; sich abnutzen', [
    'Неправильный глагол: wear — wore — worn. От «носить» — «изнашивать»: wear out (сноситься; вымотать), wear off (пройти, перестать действовать), wear down (сломить сопротивление).',
    'Unregelmäßiges Verb: wear — wore — worn. Vom „Tragen“ zum „Abnutzen“: wear out (verschleißen; erschöpfen), wear off (nachlassen), wear down (zermürben).'
  ], [
    base('wear', ['wears', 'wore', 'worn'], 'A2', 'носить (одежду); изнашиваться', 'tragen; sich abnutzen', [ex('She was [[wearing]] a dark green coat.', 'На ней было тёмно-зелёное пальто.', 'Sie trug einen dunkelgrünen Mantel.')]),
    pv('wear out', 'out', 2, 'B2', 'изнашивать(ся); выматывать', 'verschleißen; erschöpfen', [ex('Three toddlers would [[wear]] anyone [[out]].', 'Трое малышей вымотают кого угодно.', 'Drei Kleinkinder schaffen jeden.')],
      ['ИЗносить', '(sich) ABnutzen'], ['out = до конца, запас исчерпан.', 'out = bis nichts mehr übrig ist.']),
    pv('wear off', 'off', 1, 'B2', 'проходить, переставать действовать', 'nachlassen', [ex('The anaesthetic will [[wear off]] in an hour.', 'Наркоз отойдёт через час.', 'Die Betäubung lässt in einer Stunde nach.')],
      ['ПРОйти', 'NACHlassen'], ['off = эффект отключается.', 'off = die Wirkung verschwindet.']),
    pv('wear down', 'down', 0, 'C1', 'стачивать; сломить, измотать', 'abnutzen; zermürben', [ex('Months of negotiations [[wore]] them [[down]].', 'Месяцы переговоров их измотали.', 'Monatelange Verhandlungen zermürbten sie.')],
      ['сточить ВНИЗ', 'ABnutzen'], ['down = всё меньше и ниже.', 'down = immer weniger.']),
    pv('wear thin', null, null, 'C1', 'иссякать, приедаться', 'sich erschöpfen, langweilig werden', [ex('My patience is [[wearing thin]].', 'Моё терпение на исходе.', 'Meine Geduld ist bald am Ende.')])
  ]);

  family('stick', 'липнуть; застревать; втыкать', 'kleben; stecken bleiben; stecken', [
    'Неправильный глагол: stick — stuck — stuck. stick to (придерживаться), stick with (не бросать), stick out (выделяться, торчать), stick around (задержаться). stuck — «застрявший».',
    'Unregelmäßiges Verb: stick — stuck — stuck. stick to (festhalten an), stick with (dabeibleiben), stick out (auffallen, herausragen), stick around (noch dableiben). stuck = festgefahren.'
  ], [
    base('stick', ['sticks', 'stuck', 'stuck'], 'B1', 'липнуть; застревать; втыкать', 'kleben; stecken bleiben; stecken', [ex('The stamp won’t [[stick]] to the envelope.', 'Марка не клеится к конверту.', 'Die Briefmarke klebt nicht auf dem Umschlag.')]),
    pv('stick to', null, null, 'B2', 'придерживаться', 'sich halten an, bleiben bei', [ex('Let’s [[stick to]] the original plan.', 'Давай придерживаться изначального плана.', 'Bleiben wir beim ursprünglichen Plan.')]),
    pv('stick out', 'out', 0, 'B2', 'торчать; выделяться', 'herausragen; auffallen', [ex('His ears [[stick out]] a little.', 'У него немного торчат уши.', 'Seine Ohren stehen ein bisschen ab.')],
      ['торчать НАРУЖУ', 'heRAUSragen'], ['out = наружу.', 'out = heraus.']),
    pv('stick with', null, null, 'B2', 'не бросать, продолжать', 'dabeibleiben', [ex('It’s hard at first, but [[stick with]] it.', 'Сначала трудно, но не бросай.', 'Am Anfang ist es schwer, aber bleib dran.')]),
    pv('stick around', 'around', 1, 'B2', 'задержаться, побыть ещё (разг.)', 'noch dableiben', [ex('[[Stick around]], the band is on next.', 'Не уходи, следующей выступает группа.', 'Bleib noch, gleich spielt die Band.')],
      ['побыть ГДЕ-ТО ТУТ', 'in der Nähe bleiben'], ['around = где-то рядом, без цели.', 'around = irgendwo in der Nähe.']),
    pv('stick up for', null, null, 'C1', 'заступаться за', 'sich einsetzen für, verteidigen', [ex('She always [[sticks up for]] her little brother.', 'Она всегда заступается за младшего брата.', 'Sie verteidigt immer ihren kleinen Bruder.')]),
    pv('stick together', null, null, 'B2', 'держаться вместе', 'zusammenhalten', [ex('Families should [[stick together]].', 'Семья должна держаться вместе.', 'Familien sollten zusammenhalten.')])
  ]);

  family('live', 'жить', 'leben, wohnen', [
    'Правильный глагол. С частицами — про уровень и образ жизни: live up to (оправдать ожидания), live on (жить на сумму), live through (пережить), live with (мириться с).',
    'Regelmäßiges Verb. Mit Partikeln geht es um Lebensweise: live up to (gerecht werden), live on (leben von), live through (durchleben), live with (sich abfinden mit).'
  ], [
    base('live', ['lives', 'lived', 'lived'], 'A2', 'жить', 'leben, wohnen', [ex('They [[live]] on the third floor.', 'Они живут на четвёртом этаже.', 'Sie wohnen im dritten Stock.')]),
    pv('live up to', null, null, 'C1', 'оправдывать (ожидания)', 'gerecht werden, erfüllen', [ex('The sequel didn’t [[live up to]] expectations.', 'Продолжение не оправдало ожиданий.', 'Die Fortsetzung wurde den Erwartungen nicht gerecht.')]),
    pv('live on', null, null, 'B2', 'жить на (деньги); питаться (чем-то)', 'leben von', [ex('How can anyone [[live on]] that salary?', 'Как можно жить на такую зарплату?', 'Wie kann man von so einem Gehalt leben?')]),
    pv('live through', 'through', 0, 'C1', 'пережить', 'durchleben, miterleben', [ex('My grandparents [[lived through]] the war.', 'Мои бабушка с дедушкой пережили войну.', 'Meine Großeltern haben den Krieg miterlebt.')],
      ['ПЕРЕжить', 'DURCHleben'], ['through = от начала до конца.', 'through = von Anfang bis Ende.']),
    pv('live with', null, null, 'B2', 'мириться с', 'sich abfinden mit', [ex('It’s not perfect, but I can [[live with]] it.', 'Не идеально, но я могу с этим смириться.', 'Es ist nicht perfekt, aber damit kann ich leben.')]),
    pv('live down', null, null, 'C1', 'заставить забыть (позор)', 'vergessen machen', [ex('He’ll never [[live down]] that karaoke night.', 'Ему вечно будут припоминать то караоке.', 'Den Karaoke-Abend wird man ihm ewig vorhalten.')])
  ]);

  family('talk', 'разговаривать', 'reden, sprechen', [
    'Правильный глагол. talk into — уговорить, talk out of — отговорить, talk over — обсудить, talk down to — говорить свысока. Пара into / out of хорошо запоминается вместе.',
    'Regelmäßiges Verb. talk into — überreden, talk out of — ausreden, talk over — besprechen, talk down to — von oben herab reden. Das Paar into / out of am besten zusammen lernen.'
  ], [
    base('talk', ['talks', 'talked', 'talked'], 'A2', 'разговаривать', 'reden, sprechen', [ex('We [[talked]] until two in the morning.', 'Мы проговорили до двух ночи.', 'Wir haben bis zwei Uhr morgens geredet.')]),
    pv('talk into', null, null, 'B2', 'уговорить', 'überreden zu', [ex('She [[talked]] me [[into]] buying the red one.', 'Она уговорила меня купить красное.', 'Sie hat mich überredet, das rote zu kaufen.')]),
    pv('talk out of', null, null, 'B2', 'отговорить', 'ausreden', [ex('Nobody could [[talk]] him [[out of]] quitting.', 'Никто не смог отговорить его от увольнения.', 'Niemand konnte ihm die Kündigung ausreden.')]),
    pv('talk over', 'over', 2, 'B2', 'обсудить', 'besprechen', [ex('Let’s [[talk]] it [[over]] at dinner.', 'Давай обсудим это за ужином.', 'Lass uns das beim Abendessen besprechen.')],
      ['ОБсудить', 'BEsprechen'], ['over = рассмотреть со всех сторон.', 'over = von allen Seiten prüfen.']),
    pv('talk down to', null, null, 'C1', 'говорить свысока с', 'von oben herab reden mit', [ex('Stop [[talking down to]] me like a child.', 'Перестань говорить со мной свысока, как с ребёнком.', 'Rede nicht so von oben herab mit mir wie mit einem Kind.')])
  ]);

  family('lay', 'класть, накрывать; откладывать (яйца)', 'legen; (Eier) legen', [
    'Не путать: lay — laid — laid («класть», нужен объект) и lie — lay — lain («лежать»). lay off (уволить по сокращению), lay out (изложить, разложить), lay down (установить правило).',
    'Nicht verwechseln: lay — laid — laid („legen“, mit Objekt) und lie — lay — lain („liegen“). lay off (entlassen), lay out (darlegen, auslegen), lay down (festlegen).'
  ], [
    base('lay', ['lays', 'laid', 'laid'], 'B2', 'класть, накрывать; откладывать (яйца)', 'legen; (Eier) legen', [ex('She [[laid]] the baby gently on the bed.', 'Она осторожно положила малыша на кровать.', 'Sie legte das Baby vorsichtig aufs Bett.')]),
    pv('lay off', 'off', null, 'B2', 'увольнять по сокращению', 'entlassen (aus betrieblichen Gründen)', [ex('The factory [[laid off]] two hundred workers.', 'Завод сократил двести рабочих.', 'Die Fabrik entließ zweihundert Beschäftigte.')]),
    pv('lay out', 'out', 0, 'C1', 'изложить; разложить', 'darlegen; auslegen', [ex('The report [[lays out]] three options.', 'В отчёте изложены три варианта.', 'Der Bericht legt drei Möglichkeiten dar.')],
      ['РАЗложить', 'AUSlegen'], ['out = развернуть на виду.', 'out = offen ausbreiten.']),
    pv('lay down', 'down', null, 'C1', 'устанавливать (правила); сложить (оружие)', 'festlegen; niederlegen', [ex('The law [[lays down]] strict conditions.', 'Закон устанавливает строгие условия.', 'Das Gesetz legt strenge Bedingungen fest.')]),
    pv('lay on', 'on', null, 'C1', 'организовать, предоставить (еду, транспорт)', 'bereitstellen, organisieren', [ex('The hotel [[laid on]] a shuttle bus.', 'Отель организовал трансфер.', 'Das Hotel stellte einen Shuttlebus bereit.')])
  ]);

  family('step', 'шагать, ступать', 'treten, einen Schritt machen', [
    'Правильный глагол с удвоением: stepped, stepping. Частица показывает, куда шаг: step in (вмешаться), step down (уйти с поста), step up (усилить; взять ответственность), step back (взглянуть со стороны).',
    'Regelmäßiges Verb mit Verdopplung: stepped, stepping. Die Partikel zeigt die Richtung: step in (eingreifen), step down (zurücktreten), step up (verstärken), step back (Abstand gewinnen).'
  ], [
    base('step', ['steps', 'stepped', 'stepped'], 'B1', 'шагать, ступать', 'treten, einen Schritt machen', [ex('Careful, don’t [[step]] on the glass.', 'Осторожно, не наступи на стекло.', 'Vorsicht, tritt nicht auf das Glas.')]),
    pv('step in', 'in', 0, 'B2', 'вмешаться', 'eingreifen, einspringen', [ex('The teacher had to [[step in]].', 'Учителю пришлось вмешаться.', 'Die Lehrerin musste eingreifen.')],
      ['ВМЕшаться', 'EINgreifen'], ['in = внутрь ситуации.', 'in = in die Situation hinein.']),
    pv('step down', 'down', 0, 'C1', 'уйти с поста', 'zurücktreten', [ex('The chairman [[stepped down]] in March.', 'Председатель ушёл с поста в марте.', 'Der Vorsitzende trat im März zurück.')],
      ['СОЙти с поста', 'ZURÜCKtreten'], ['down = вниз с должности.', 'down = vom Posten herunter.']),
    pv('step up', 'up', 0, 'C1', 'усиливать; проявить себя', 'verstärken; Verantwortung übernehmen', [ex('Police have [[stepped up]] patrols.', 'Полиция усилила патрулирование.', 'Die Polizei hat die Streifen verstärkt.')],
      ['ПОВЫсить', 'verstärken'], ['up = больше, выше.', 'up = mehr, höher.']),
    pv('step back', 'back', 0, 'C1', 'отступить; взглянуть со стороны', 'zurücktreten; Abstand gewinnen', [ex('Let’s [[step back]] and look at the big picture.', 'Давайте взглянем на картину в целом.', 'Treten wir einen Schritt zurück und sehen wir das große Ganze.')],
      ['отойти НАЗАД', 'ZURÜCKtreten'], ['back = назад.', 'back = zurück.']),
    pv('step aside', null, null, 'C1', 'посторониться; уступить место', 'beiseitetreten; Platz machen', [ex('He [[stepped aside]] to let a younger colleague lead.', 'Он уступил место более молодому коллеге.', 'Er machte Platz, damit ein jüngerer Kollege übernehmen konnte.')])
  ]);

  family('sort', 'сортировать; улаживать', 'sortieren; regeln', [
    'Правильный глагол; в британской речи очень частый: sort out (уладить, разобраться), sort through (перебрать), It’s sorted! (готово, решено).',
    'Regelmäßiges Verb, im britischen Alltag sehr häufig: sort out (regeln, klären), sort through (durchsehen), It’s sorted! (erledigt).'
  ], [
    base('sort', ['sorts', 'sorted', 'sorted'], 'B1', 'сортировать; улаживать', 'sortieren; regeln', [ex('[[Sort]] the laundry by colour first.', 'Сначала рассортируй бельё по цвету.', 'Sortiere die Wäsche zuerst nach Farben.')]),
    pv('sort out', 'out', null, 'B2', 'уладить', 'regeln', []),
    pv('sort through', 'through', 0, 'C1', 'перебирать, разбирать', 'durchsehen, aussortieren', [ex('We spent the weekend [[sorting through]] old photos.', 'Мы все выходные перебирали старые фотографии.', 'Wir haben das ganze Wochenende alte Fotos durchgesehen.')],
      ['ПЕРЕбрать', 'DURCHsehen'], ['through = от начала до конца.', 'through = von Anfang bis Ende.']),
    pv('sort into', null, null, 'B2', 'распределять по', 'einteilen in', [ex('The files are [[sorted into]] three folders.', 'Файлы распределены по трём папкам.', 'Die Dateien sind in drei Ordner einsortiert.')]),
    word('sorted', 'adj', 'sorted', 'C1', 'улажено, готово (брит. разг.)', 'erledigt, geregelt (brit. ugs.)', [ex('Tickets, hotel, car: all [[sorted]]!', 'Билеты, отель, машина — всё готово!', 'Tickets, Hotel, Auto: alles erledigt!')])
  ]);

  family('wind', 'наматывать; извиваться', 'wickeln; sich schlängeln', [
    'Неправильный глагол: wind — wound — wound [waʊnd]; читается [waɪnd], в отличие от wind «ветер» [wɪnd]. wind up (завершить; оказаться; поддразнить), wind down (расслабиться).',
    'Unregelmäßiges Verb: wind — wound — wound [waʊnd]; gesprochen [waɪnd], anders als wind „Wind“ [wɪnd]. wind up (landen; aufziehen), wind down (abschalten).'
  ], [
    base('wind', ['winds', 'wound', 'wound'], 'C1', 'наматывать; извиваться', 'wickeln; sich schlängeln', [ex('The road [[winds]] through the mountains.', 'Дорога петляет через горы.', 'Die Straße schlängelt sich durch die Berge.')]),
    pv('wind up', 'up', 3, 'C1', 'оказаться в итоге; завершить; поддразнивать', 'am Ende landen; abschließen; auf den Arm nehmen', [ex('We [[wound up]] in a tiny jazz club.', 'В итоге мы оказались в крошечном джаз-клубе.', 'Am Ende sind wir in einem winzigen Jazzclub gelandet.')],
      ['ЗАвершиться', 'enden, landen'], ['up = до конца.', 'up = bis zum Ende.']),
    pv('wind down', 'down', 0, 'C1', 'расслабиться; сворачиваться', 'abschalten; auslaufen', [ex('I [[wind down]] with a book before bed.', 'Перед сном я расслабляюсь с книгой.', 'Vor dem Schlafen schalte ich mit einem Buch ab.')],
      ['сбавить обороты', 'herUNTERfahren'], ['down = темп снижается.', 'down = das Tempo sinkt.']),
    pv('wind back', 'back', 0, 'C1', 'отмотать назад', 'zurückspulen', [ex('Let’s [[wind back]] to the beginning.', 'Давайте отмотаем к началу.', 'Spulen wir zurück zum Anfang.')],
      ['отмотать НАЗАД', 'ZURÜCKspulen'], ['back = назад.', 'back = zurück.'])
  ]);

  family('settle', 'улаживать; поселиться; оседать', 'regeln; sich niederlassen', [
    'Правильный глагол. settle down (остепениться, успокоиться), settle in (освоиться), settle for (согласиться на меньшее), settle on (остановиться на), settle up (расплатиться).',
    'Regelmäßiges Verb. settle down (sesshaft werden, sich beruhigen), settle in (sich einleben), settle for (sich begnügen mit), settle on (sich entscheiden für), settle up (abrechnen).'
  ], [
    base('settle', ['settles', 'settled', 'settled'], 'B2', 'улаживать; поселиться; оседать', 'regeln; sich niederlassen', []),
    pv('settle down', 'down', null, 'B2', 'остепениться; успокоиться', 'sesshaft werden; sich beruhigen', [ex('[[Settle down]], everyone, the film’s starting.', 'Успокойтесь все, фильм начинается.', 'Beruhigt euch, der Film fängt an.')]),
    pv('settle in', 'in', 0, 'B2', 'освоиться', 'sich einleben', [ex('Have you [[settled in]] at your new job?', 'Ты уже освоился на новой работе?', 'Hast du dich im neuen Job schon eingelebt?')],
      ['ВЖИться', 'sich EINleben'], ['in = внутрь новой среды.', 'in = in die neue Umgebung hinein.']),
    pv('settle for', null, null, 'C1', 'довольствоваться', 'sich zufriedengeben mit', [ex('Don’t [[settle for]] second best.', 'Не соглашайся на меньшее.', 'Gib dich nicht mit dem Zweitbesten zufrieden.')]),
    pv('settle on', 'on', null, 'C1', 'остановиться на (выборе)', 'sich entscheiden für', [ex('We finally [[settled on]] a name.', 'Мы наконец остановились на одном имени.', 'Wir haben uns endlich auf einen Namen geeinigt.')]),
    pv('settle up', 'up', 3, 'C1', 'расплатиться', 'abrechnen', [ex('I’ll pay now and we can [[settle up]] later.', 'Я сейчас заплачу, а потом рассчитаемся.', 'Ich zahle jetzt, wir können später abrechnen.')],
      ['РАСплатиться', 'ABrechnen'], ['up = полностью, до конца.', 'up = vollständig.'])
  ]);

  family('kick', 'пинать, бить ногой', 'treten, kicken', [
    'Правильный глагол. kick off (начать, дать старт), kick in (начать действовать), kick out (выгнать), kick back (расслабиться). kick a habit — избавиться от привычки.',
    'Regelmäßiges Verb. kick off (anfangen, anstoßen), kick in (einsetzen, wirken), kick out (rauswerfen), kick back (relaxen). kick a habit — sich etwas abgewöhnen.'
  ], [
    base('kick', ['kicks', 'kicked', 'kicked'], 'B1', 'пинать, бить ногой', 'treten, kicken', [ex('He [[kicked]] the ball over the fence.', 'Он перебросил мяч ногой через забор.', 'Er schoss den Ball über den Zaun.')]),
    pv('kick off', 'off', 0, 'B2', 'начинать(ся)', 'anfangen, starten', [ex('The festival [[kicks off]] on Friday.', 'Фестиваль стартует в пятницу.', 'Das Festival startet am Freitag.')],
      ['дать СТАРТ', 'LOSgehen'], ['off = старт.', 'off = Start.']),
    pv('kick in', 'in', null, 'C1', 'начать действовать', 'einsetzen, wirken', [ex('The painkillers haven’t [[kicked in]] yet.', 'Обезболивающее ещё не подействовало.', 'Die Schmerztabletten wirken noch nicht.')]),
    pv('kick out', 'out', 0, 'B2', 'выгонять', 'rauswerfen', [ex('They were [[kicked out]] of the club.', 'Их выгнали из клуба.', 'Sie wurden aus dem Club geworfen.')],
      ['ВЫгнать', 'RAUSwerfen'], ['out = наружу.', 'out = hinaus.']),
    pv('kick back', 'back', null, 'C1', 'расслабиться (разг.)', 'sich entspannen (ugs.)', [ex('Tonight I’m just going to [[kick back]].', 'Сегодня вечером я просто расслаблюсь.', 'Heute Abend entspanne ich mich einfach.')])
  ]);

  family('wipe', 'вытирать', 'wischen', [
    'Правильный глагол: wiped, wiping. wipe off (стереть), wipe out (уничтожить), wipe down (протереть), wipe up (вытереть лужу).',
    'Regelmäßiges Verb: wiped, wiping. wipe off (abwischen), wipe out (auslöschen), wipe down (abwischen, reinigen), wipe up (aufwischen).'
  ], [
    base('wipe', ['wipes', 'wiped', 'wiped'], 'B1', 'вытирать', 'wischen', [ex('[[Wipe]] your feet before you come in.', 'Вытри ноги, прежде чем войти.', 'Tritt dir die Füße ab, bevor du reinkommst.')]),
    pv('wipe out', 'out', 2, 'C1', 'уничтожить, стереть с лица земли', 'auslöschen, vernichten', [ex('The disease [[wiped out]] half the herd.', 'Болезнь уничтожила половину стада.', 'Die Krankheit hat die halbe Herde ausgelöscht.')],
      ['УНИЧтожить', 'AUSlöschen'], ['out = полностью, конец.', 'out = bis zum Ende.']),
    pv('wipe off', 'off', 1, 'B2', 'стирать (с поверхности)', 'abwischen', [ex('[[Wipe]] that grin [[off]] your face!', 'Сотри с лица эту ухмылку!', 'Hör auf zu grinsen!')],
      ['СТЕреть', 'ABwischen'], ['off = с поверхности.', 'off = von der Oberfläche.']),
    pv('wipe down', 'down', null, 'B2', 'протирать', 'abwischen', [ex('[[Wipe down]] the tables after closing.', 'Протрите столы после закрытия.', 'Wischt nach Ladenschluss die Tische ab.')]),
    pv('wipe up', 'up', 3, 'B2', 'вытереть (пролитое)', 'aufwischen', [ex('Can you [[wipe up]] that spill?', 'Можешь вытереть эту лужу?', 'Kannst du das Verschüttete aufwischen?')],
      ['ВЫтереть', 'AUFwischen'], ['up = полностью собрать.', 'up = vollständig.'])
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
