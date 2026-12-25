/* English B2 everyday topics: home repairs, insurance. Every new card has two examples and three collocations.
 * Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function col(list) { return list.map(function (c) { return { t: c[0], ru: c[1], de: c[2] }; }); }
  function X(o, level, ru, de, examples, colloc) {
    o.level = level; o.ru = ru; o.de = de; o.examples = examples; o.colloc = col(colloc);
    return o;
  }
  function N(id, t, plural, level, ru, de, examples, colloc) {
    var o = { id: id, pos: 'noun', t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, de, examples, colloc);
  }
  function V(id, t, forms, level, ru, de, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, de, examples, colloc);
  }
  function W(id, pos, t, level, ru, de, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, de, examples, colloc); }
  /** New Words topic: placed before the core-words topics, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.findIndex(function (x) { return /^b2_core_/.test(x.id); });
    if (at < 0) at = list.length;
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b2_diy', name: 'Tools & Home Repairs', level: 'b2', desc: 'Mending, drilling and calling the plumber: screw, wall plug, leaky, tighten, call-out fee.', scenario: { ru: 'у меня на кухне течёт кран. Ты сантехник: спрашиваешь по телефону, что случилось, и говоришь, что делать до твоего приезда.', de: 'Mein Wasserhahn in der Küche tropft. Du bist Klempner, fragst mich am Telefon, was passiert ist, und sagst mir, was ich bis zu deiner Ankunft tun soll.' } });
  GT.register({ tab: 'words', topic: 'b2_diy', items: [
    N('en:w10:hammer', 'hammer', 'hammers', 'B1', 'молоток', 'der Hammer', [
      ex('He used his shoe because he couldn’t find the [[hammer]].', 'Он забивал ботинком, потому что не нашёл молоток.', 'Er nahm seinen Schuh, weil er den Hammer nicht fand.'),
      ex('One tap with the [[hammer]] was enough.', 'Хватило одного удара молотком.', 'Ein leichter Schlag mit dem Hammer reichte.')
    ], [['a hammer and nails', 'молоток и гвозди', 'Hammer und Nägel'], ['hit it with a hammer', 'ударить молотком', 'mit dem Hammer draufschlagen'], ['go under the hammer', 'уйти с молотка', 'unter den Hammer kommen']]),
    N('en:w10:nail', 'nail', 'nails', 'B1', 'гвоздь; ноготь', 'der Nagel', [
      ex('There’s a [[nail]] sticking out of the floor.', 'Из пола торчит гвоздь.', 'Aus dem Boden ragt ein Nagel.'),
      ex('I broke a [[nail]] opening the paint tin.', 'Я сломала ноготь, открывая банку с краской.', 'Ich habe mir beim Öffnen der Farbdose einen Nagel abgebrochen.')
    ], [['a rusty nail', 'ржавый гвоздь', 'ein rostiger Nagel'], ['hit the nail on the head', 'попасть в точку', 'den Nagel auf den Kopf treffen'], ['hammer in a nail', 'забить гвоздь', 'einen Nagel einschlagen']]),
    N('en:w10:screw', 'screw', 'screws', 'B2', 'винт, шуруп', 'die Schraube', [
      ex('There’s always one [[screw]] missing.', 'Вечно не хватает одного винта.', 'Eine Schraube fehlt immer.'),
      ex('The [[screws]] are so old that they won’t turn.', 'Шурупы такие старые, что не проворачиваются.', 'Die Schrauben sind so alt, dass sie sich nicht mehr drehen lassen.')
    ], [['tighten a screw', 'затянуть винт', 'eine Schraube anziehen'], ['have a screw loose', 'быть не в своём уме', 'eine Schraube locker haben'], ['undo the screws', 'открутить винты', 'die Schrauben lösen']]),
    N('en:w10:screwdriver', 'screwdriver', 'screwdrivers', 'B2', 'отвёртка', 'der Schraubenzieher', [
      ex('I put the whole bed together with a single [[screwdriver]].', 'Я собрал всю кровать одной отвёрткой.', 'Ich habe das ganze Bett mit einem einzigen Schraubenzieher aufgebaut.'),
      ex('That [[screwdriver]] is too big for these tiny screws.', 'Эта отвёртка слишком велика для таких крошечных винтов.', 'Dieser Schraubenzieher ist zu groß für die winzigen Schrauben.')
    ], [['a cordless screwdriver', 'шуруповёрт', 'ein Akkuschrauber'], ['a set of screwdrivers', 'набор отвёрток', 'ein Satz Schraubenzieher'], ['a flat screwdriver', 'плоская отвёртка', 'ein Schlitzschraubenzieher']]),
    N('en:w10:pliers', 'pliers', 'pliers', 'B2', 'плоскогубцы', 'die Zange', [
      ex('Hold the nail with the [[pliers]] and keep your fingers out of the way.', 'Держи гвоздь плоскогубцами и убери пальцы.', 'Halt den Nagel mit der Zange und nimm die Finger weg.'),
      ex('These [[pliers]] belonged to my grandfather.', 'Эти плоскогубцы принадлежали моему деду.', 'Diese Zange gehörte meinem Großvater.')
    ], [['a pair of pliers', 'плоскогубцы', 'eine Zange'], ['grip with pliers', 'ухватить плоскогубцами', 'mit der Zange greifen'], ['pull out with pliers', 'вытащить плоскогубцами', 'mit der Zange herausziehen']]),
    N('en:w10:saw', 'saw', 'saws', 'B2', 'пила', 'die Säge', [
      ex('This [[saw]] couldn’t cut butter.', 'Этой пилой и масло не разрежешь.', 'Mit dieser Säge kann man nicht mal Butter schneiden.'),
      ex('Never lend your [[saw]] to a neighbour who gets up early.', 'Никогда не одалживай пилу соседу, который рано встаёт.', 'Leih deine Säge nie einem Nachbarn, der früh aufsteht.')
    ], [['an electric saw', 'электропила', 'eine elektrische Säge'], ['cut with a saw', 'распилить пилой', 'mit der Säge schneiden'], ['a blunt saw', 'тупая пила', 'eine stumpfe Säge']]),
    N('en:w10:wall-plug', 'wall plug', 'wall plugs', 'B2', 'дюбель', 'der Dübel', [
      ex('Without a [[wall plug]] the screw just falls out again.', 'Без дюбеля шуруп просто вывалится.', 'Ohne Dübel fällt die Schraube einfach wieder heraus.'),
      ex('You need special [[wall plugs]] for plasterboard.', 'Для гипсокартона нужны специальные дюбели.', 'Für Gipskarton braucht man spezielle Dübel.')
    ], [['push in a wall plug', 'вставить дюбель', 'einen Dübel in die Wand stecken'], ['the right size of wall plug', 'дюбель нужного размера', 'ein Dübel in der richtigen Größe'], ['screws and wall plugs', 'шурупы и дюбели', 'Schrauben und Dübel']]),
    N('en:w10:nut', 'nut', 'nuts', 'B2', 'гайка; орех', 'die Mutter; die Nuss', [
      ex('The [[nut]] is stuck, pass me the big spanner.', 'Гайка не идёт, дай мне большой ключ.', 'Die Mutter sitzt fest, gib mir mal den großen Schraubenschlüssel.'),
      ex('Does this cake contain [[nuts]]?', 'В этом торте есть орехи?', 'Enthält dieser Kuchen Nüsse?')
    ], [['the nuts and bolts', 'самая суть, практические детали', 'die praktischen Einzelheiten'], ['loosen a nut', 'ослабить гайку', 'eine Mutter lösen'], ['a tough nut to crack', 'крепкий орешек', 'eine harte Nuss']]),
    N('en:w10:bolt', 'bolt', 'bolts', 'B2', 'болт; засов', 'der Bolzen, die Schraube; der Riegel', [
      ex('Two [[bolts]] hold the whole swing together.', 'Все качели держатся на двух болтах.', 'Die ganze Schaukel wird von zwei Schrauben gehalten.'),
      ex('She slid back the [[bolt]] and opened the door.', 'Она отодвинула засов и открыла дверь.', 'Sie schob den Riegel zurück und öffnete die Tür.')
    ], [['tighten the bolts', 'затянуть болты', 'die Schrauben anziehen'], ['a bolt on the door', 'засов на двери', 'ein Riegel an der Tür'], ['a bolt from the blue', 'гром среди ясного неба', 'ein Blitz aus heiterem Himmel']]),
    N('en:w10:tape-measure', 'tape measure', 'tape measures', 'B2', 'рулетка', 'das Maßband', [
      ex('I never go to a furniture shop without a [[tape measure]].', 'Я не хожу в мебельный без рулетки.', 'Ich gehe nie ohne Maßband ins Möbelhaus.'),
      ex('According to the [[tape measure]], the sofa is four centimetres too wide.', 'Если верить рулетке, диван на четыре сантиметра шире, чем нужно.', 'Laut Maßband ist das Sofa vier Zentimeter zu breit.')
    ], [['use a tape measure', 'измерить рулеткой', 'mit dem Maßband messen'], ['a steel tape measure', 'стальная рулетка', 'ein Stahlmaßband'], ['get out the tape measure', 'достать рулетку', 'das Maßband herausholen']]),
    N('en:w10:stepladder', 'stepladder', 'stepladders', 'B2', 'стремянка', 'die Trittleiter, die Stehleiter', [
      ex('Fetch the [[stepladder]] before you climb on that chair.', 'Принеси стремянку, не лезь на этот стул.', 'Hol die Trittleiter, bevor du auf den Stuhl steigst.'),
      ex('The cat won’t come down from the [[stepladder]].', 'Кошка не хочет слезать со стремянки.', 'Die Katze will nicht von der Trittleiter herunter.')
    ], [['stand on a stepladder', 'стоять на стремянке', 'auf einer Trittleiter stehen'], ['fold up the stepladder', 'сложить стремянку', 'die Trittleiter zusammenklappen'], ['a wobbly stepladder', 'шаткая стремянка', 'eine wackelige Trittleiter']]),
    N('en:w10:paintbrush', 'paintbrush', 'paintbrushes', 'B2', 'кисть (малярная)', 'der Pinsel', [
      ex('Wash the [[paintbrush]] now or throw it away tomorrow.', 'Помой кисть сейчас, или завтра выбросишь.', 'Wasch den Pinsel jetzt aus oder wirf ihn morgen weg.'),
      ex('I need a thin [[paintbrush]] for the edges.', 'Для краёв мне нужна тонкая кисть.', 'Für die Ränder brauche ich einen dünnen Pinsel.')
    ], [['a clean paintbrush', 'чистая кисть', 'ein sauberer Pinsel'], ['rinse a paintbrush', 'промыть кисть', 'einen Pinsel auswaschen'], ['a wide paintbrush', 'широкая кисть', 'ein breiter Pinsel']]),
    N('en:w10:varnish', 'varnish', 'varnishes', 'B2', 'лак', 'der Lack', [
      ex('The [[varnish]] needs a whole night to dry.', 'Лаку нужна целая ночь, чтобы высохнуть.', 'Der Lack braucht eine ganze Nacht zum Trocknen.'),
      ex('There’s a fly stuck in the [[varnish]].', 'В лаке застряла муха.', 'Im Lack klebt eine Fliege.')
    ], [['a coat of varnish', 'слой лака', 'eine Schicht Lack'], ['clear varnish', 'бесцветный лак', 'farbloser Lack'], ['nail varnish', 'лак для ногтей', 'der Nagellack']]),
    N('en:w10:sandpaper', 'sandpaper', '', 'B2', 'наждачная бумага', 'das Schleifpapier', [
      ex('Start with coarse [[sandpaper]] and finish with fine.', 'Начни с грубой наждачки, а закончи мелкой.', 'Fang mit grobem Schleifpapier an und hör mit feinem auf.'),
      ex('His hands felt like [[sandpaper]].', 'Руки у него были как наждак.', 'Seine Hände fühlten sich an wie Schleifpapier.')
    ], [['a sheet of sandpaper', 'лист наждачной бумаги', 'ein Blatt Schleifpapier'], ['fine sandpaper', 'мелкая наждачка', 'feines Schleifpapier'], ['rub with sandpaper', 'потереть наждачкой', 'mit Schleifpapier abreiben']]),
    V('en:w10:sand-down', 'sand down', ['sands down', 'sanded down', 'sanded down'], 'B2', 'зашкурить, отшлифовать', 'abschleifen', [
      ex('You have to [[sand down]] the table before you varnish it.', 'Прежде чем лакировать стол, его нужно зашкурить.', 'Man muss den Tisch abschleifen, bevor man ihn lackiert.'),
      ex('We [[sanded]] the floor [[down]] ourselves and sneezed for a week.', 'Мы сами отциклевали пол и неделю чихали.', 'Wir haben den Boden selbst abgeschliffen und eine Woche lang geniest.')
    ], [['sand down a door', 'зашкурить дверь', 'eine Tür abschleifen'], ['sand down the edges', 'зашлифовать края', 'die Kanten abschleifen'], ['sand it down to the wood', 'зашкурить до дерева', 'bis aufs Holz abschleifen']]),
    N('en:w10:glue', 'glue', 'glues', 'B1', 'клей', 'der Kleber', [
      ex('The [[glue]] sticks to everything except the vase.', 'Клей прилипает ко всему, кроме вазы.', 'Der Kleber hält überall, nur nicht an der Vase.'),
      ex('Leave the [[glue]] to dry overnight.', 'Оставь клей сохнуть на ночь.', 'Lass den Kleber über Nacht trocknen.')
    ], [['a tube of glue', 'тюбик клея', 'eine Tube Kleber'], ['wood glue', 'клей для дерева', 'der Holzleim'], ['stick together with glue', 'склеить', 'mit Kleber zusammenkleben']]),
    N('en:w10:masking-tape', 'masking tape', '', 'B2', 'малярный скотч', 'das Malerkrepp, das Kreppband', [
      ex('Put [[masking tape]] around the window before you start painting.', 'Прежде чем красить, обклей окно малярным скотчем.', 'Kleb das Fenster mit Malerkrepp ab, bevor du streichst.'),
      ex('Pull off the [[masking tape]] while the paint is still wet.', 'Снимай малярный скотч, пока краска ещё сырая.', 'Zieh das Kreppband ab, solange die Farbe noch feucht ist.')
    ], [['a roll of masking tape', 'рулон малярного скотча', 'eine Rolle Malerkrepp'], ['peel off the masking tape', 'снять малярный скотч', 'das Kreppband abziehen'], ['cover with masking tape', 'заклеить малярным скотчем', 'mit Malerkrepp abkleben']]),
    N('en:w10:plank', 'plank', 'planks', 'B2', 'доска', 'das Brett, die Planke', [
      ex('He made a desk out of two [[planks]] and four boxes.', 'Он соорудил стол из двух досок и четырёх ящиков.', 'Er baute aus zwei Brettern und vier Kisten einen Schreibtisch.'),
      ex('A [[plank]] across the stream was the only bridge.', 'Единственным мостом была доска через ручей.', 'Ein Brett über dem Bach war die einzige Brücke.')
    ], [['a wooden plank', 'деревянная доска', 'ein Holzbrett'], ['saw a plank in half', 'распилить доску пополам', 'ein Brett durchsägen'], ['as thick as two short planks', 'глуп как пробка', 'dumm wie Brot']]),
    N('en:w10:tile', 'tile', 'tiles', 'B2', 'плитка; черепица', 'die Fliese; der Dachziegel', [
      ex('One [[tile]] behind the sink has cracked.', 'Одна плитка за раковиной треснула.', 'Eine Fliese hinter der Spüle hat einen Riss.'),
      ex('The storm blew several [[tiles]] off the roof.', 'Буря сорвала с крыши несколько черепиц.', 'Der Sturm hat mehrere Ziegel vom Dach geweht.')
    ], [['bathroom tiles', 'плитка для ванной', 'die Badezimmerfliesen'], ['lay tiles', 'класть плитку', 'Fliesen legen'], ['a loose tile', 'отошедшая плитка', 'eine lose Fliese']]),
    N('en:w10:washer', 'washer', 'washers', 'B2', 'прокладка, шайба', 'die Dichtung, die Unterlegscheibe', [
      ex('The tap’s dripping because the [[washer]] is worn.', 'Кран капает, потому что прокладка износилась.', 'Der Hahn tropft, weil die Dichtung verschlissen ist.'),
      ex('A new [[washer]] costs pennies, calling a plumber costs a fortune.', 'Новая прокладка стоит копейки, вызов сантехника — целое состояние.', 'Eine neue Dichtung kostet Pfennige, der Klempner ein Vermögen.')
    ], [['replace a washer', 'заменить прокладку', 'eine Dichtung austauschen'], ['a rubber washer', 'резиновая прокладка', 'eine Gummidichtung'], ['a worn washer', 'изношенная прокладка', 'eine verschlissene Dichtung']]),
    W('en:w10:leaky', 'adj', 'leaky', 'B2', 'протекающий, дырявый', 'undicht', [
      ex('We lived for a year with a [[leaky]] roof and three buckets.', 'Мы год жили с дырявой крышей и тремя вёдрами.', 'Wir lebten ein Jahr mit einem undichten Dach und drei Eimern.'),
      ex('My boots are [[leaky]], so I avoid puddles.', 'У меня промокают сапоги, поэтому я обхожу лужи.', 'Meine Stiefel sind undicht, deshalb meide ich Pfützen.')
    ], [['a leaky roof', 'протекающая крыша', 'ein undichtes Dach'], ['a leaky tap', 'подтекающий кран', 'ein tropfender Hahn'], ['a leaky boat', 'дырявая лодка', 'ein leckes Boot']]),
    W('en:w10:blocked', 'adj', 'blocked', 'B2', 'забитый, засорившийся', 'verstopft', [
      ex('The sink is [[blocked]] again, and nobody knows anything about it.', 'Раковина опять засорилась, и никто ничего не знает.', 'Das Waschbecken ist wieder verstopft, und keiner will es gewesen sein.'),
      ex('I can’t smell anything, my nose is [[blocked]].', 'Я не чувствую запахов, у меня заложен нос.', 'Ich rieche nichts, meine Nase ist zu.')
    ], [['a blocked drain', 'засорившийся сток', 'ein verstopfter Abfluss'], ['a blocked nose', 'заложенный нос', 'eine verstopfte Nase'], ['completely blocked', 'полностью забит', 'völlig verstopft']]),
    V('en:w10:unblock', 'unblock', ['unblocks', 'unblocked', 'unblocked'], 'B2', 'прочистить; разблокировать', 'frei machen; entsperren', [
      ex('I [[unblocked]] the sink with a coat hanger.', 'Я прочистил раковину вешалкой.', 'Ich habe das Waschbecken mit einem Kleiderbügel frei gemacht.'),
      ex('You’ll have to call the bank to [[unblock]] your card.', 'Чтобы разблокировать карту, придётся звонить в банк.', 'Um Ihre Karte zu entsperren, müssen Sie die Bank anrufen.')
    ], [['unblock the drain', 'прочистить слив', 'den Abfluss frei machen'], ['unblock a toilet', 'прочистить унитаз', 'eine Toilette frei machen'], ['unblock a card', 'разблокировать карту', 'eine Karte entsperren']]),
    N('en:w10:switch', 'switch', 'switches', 'B1', 'выключатель', 'der Schalter', [
      ex('The [[switch]] is behind the wardrobe, for some reason.', 'Выключатель почему-то за шкафом.', 'Der Schalter ist aus irgendeinem Grund hinter dem Schrank.'),
      ex('I still haven’t found out what this [[switch]] does.', 'Я до сих пор не выяснил, для чего этот выключатель.', 'Ich habe immer noch nicht herausgefunden, wofür dieser Schalter ist.')
    ], [['a light switch', 'выключатель света', 'ein Lichtschalter'], ['flick a switch', 'щёлкнуть выключателем', 'einen Schalter betätigen'], ['the on/off switch', 'кнопка включения', 'der Ein-/Ausschalter']]),
    N('en:w10:fuse', 'fuse', 'fuses', 'B2', 'предохранитель, пробка', 'die Sicherung', [
      ex('The kettle and the oven together blow the [[fuse]].', 'Если включить чайник вместе с духовкой, выбивает пробки.', 'Wasserkocher und Ofen zusammen, und die Sicherung fliegt raus.'),
      ex('He’s got a short [[fuse]], so choose your words.', 'Он легко взрывается, так что выбирай слова.', 'Bei ihm brennt schnell die Sicherung durch, also pass auf, was du sagst.')
    ], [['blow a fuse', 'вспылить, взорваться', 'an die Decke gehen'], ['change a fuse', 'заменить предохранитель', 'eine Sicherung auswechseln'], ['have a short fuse', 'быть вспыльчивым', 'leicht aufbrausen']]),
    N('en:w10:wire', 'wire', 'wires', 'B2', 'провод; проволока', 'das Kabel, der Draht', [
      ex('Don’t touch that [[wire]], it’s live.', 'Не трогай этот провод, он под напряжением.', 'Fass den Draht nicht an, da ist Strom drauf.'),
      ex('The gate was held shut with a piece of [[wire]].', 'Калитка держалась на куске проволоки.', 'Das Tor wurde mit einem Stück Draht zugehalten.')
    ], [['a loose wire', 'отошедший провод', 'ein loses Kabel'], ['barbed wire', 'колючая проволока', 'der Stacheldraht'], ['a live wire', 'провод под напряжением', 'ein stromführendes Kabel']]),
    N('en:w10:extension-lead', 'extension lead', 'extension leads', 'B2', 'удлинитель', 'das Verlängerungskabel', [
      ex('The only socket is in the hall, so we need an [[extension lead]].', 'Единственная розетка в коридоре, так что нужен удлинитель.', 'Die einzige Steckdose ist im Flur, also brauchen wir ein Verlängerungskabel.'),
      ex('Mind the [[extension lead]], Grandma tripped over it yesterday.', 'Осторожно, удлинитель: бабушка вчера об него споткнулась.', 'Pass auf das Verlängerungskabel auf, Oma ist gestern darüber gestolpert.')
    ], [['plug into an extension lead', 'подключить к удлинителю', 'an ein Verlängerungskabel anschließen'], ['trip over an extension lead', 'споткнуться об удлинитель', 'über ein Verlängerungskabel stolpern'], ['an outdoor extension lead', 'удлинитель для улицы', 'ein Verlängerungskabel für draußen']]),
    N('en:w10:light-bulb', 'light bulb', 'light bulbs', 'B1', 'лампочка', 'die Glühbirne', [
      ex('The [[light bulb]] in the hall has gone again.', 'Лампочка в коридоре опять перегорела.', 'Die Glühbirne im Flur ist schon wieder kaputt.'),
      ex('It took three engineers to change one [[light bulb]].', 'Чтобы поменять одну лампочку, понадобилось три инженера.', 'Um eine Glühbirne zu wechseln, brauchte es drei Ingenieure.')
    ], [['change a light bulb', 'поменять лампочку', 'eine Glühbirne wechseln'], ['a bare light bulb', 'голая лампочка', 'eine nackte Glühbirne'], ['a light-bulb moment', 'момент озарения', 'ein Aha-Erlebnis']]),
    V('en:w10:plug-in', 'plug in', ['plugs in', 'plugged in', 'plugged in'], 'B1', 'включить в розетку', 'einstecken, anschließen', [
      ex('Have you tried [[plugging]] it [[in]]?', 'А в розетку ты его включал?', 'Hast du schon versucht, es einzustecken?'),
      ex('I [[plugged in]] my phone and forgot to switch on the socket.', 'Я поставил телефон на зарядку и забыл включить розетку.', 'Ich habe mein Handy eingesteckt und vergessen, die Steckdose einzuschalten.')
    ], [['plug in the kettle', 'включить чайник в розетку', 'den Wasserkocher einstecken'], ['plug in a charger', 'подключить зарядку', 'ein Ladegerät einstecken'], ['leave it plugged in', 'оставить включённым в розетку', 'es eingesteckt lassen']]),
    V('en:w10:unplug', 'unplug', ['unplugs', 'unplugged', 'unplugged'], 'B2', 'вынуть из розетки, отключить', 'ausstecken, den Stecker ziehen', [
      ex('[[Unplug]] the toaster before you clean it.', 'Прежде чем чистить тостер, выключи его из розетки.', 'Zieh den Stecker, bevor du den Toaster sauber machst.'),
      ex('Somebody [[unplugged]] the freezer to charge a phone.', 'Кто-то отключил морозилку, чтобы зарядить телефон.', 'Jemand hat den Gefrierschrank ausgesteckt, um ein Handy zu laden.')
    ], [['unplug the router', 'отключить роутер', 'den Router ausstecken'], ['unplug at night', 'отключать на ночь', 'nachts ausstecken'], ['unplug for a weekend', 'отключиться от всего на выходные', 'ein Wochenende lang abschalten']]),
    N('en:w10:electrician', 'electrician', 'electricians', 'B2', 'электрик', 'der Elektriker', [
      ex('I can paint, but for the wiring we need an [[electrician]].', 'Красить я умею, но для проводки нужен электрик.', 'Streichen kann ich, aber für die Leitungen brauchen wir einen Elektriker.'),
      ex('The [[electrician]] looked at my work and went very quiet.', 'Электрик посмотрел на мою работу и как-то притих.', 'Der Elektriker sah sich meine Arbeit an und wurde sehr still.')
    ], [['call an electrician', 'вызвать электрика', 'einen Elektriker rufen'], ['a qualified electrician', 'дипломированный электрик', 'ein gelernter Elektriker'], ['an emergency electrician', 'аварийный электрик', 'ein Elektriker-Notdienst']]),
    N('en:w10:handyman', 'handyman', 'handymen', 'B2', 'мастер на все руки', 'der Handwerker, der Heimwerker', [
      ex('Our [[handyman]] mends everything except his own fence.', 'Наш мастер чинит всё, кроме собственного забора.', 'Unser Handwerker repariert alles außer seinem eigenen Zaun.'),
      ex('She’s a better [[handyman]] than anyone in the family.', 'По части ремонта она даст фору любому в семье.', 'Sie ist handwerklich geschickter als alle anderen in der Familie.')
    ], [['the local handyman', 'местный мастер на все руки', 'der Handwerker aus dem Ort'], ['hire a handyman', 'нанять мастера', 'einen Handwerker beauftragen'], ['a retired handyman', 'мастер на пенсии', 'ein Handwerker im Ruhestand']]),
    V('en:w10:assemble', 'assemble', ['assembles', 'assembled', 'assembled'], 'B2', 'собирать; собираться', 'zusammenbauen; sich versammeln', [
      ex('The bookcase took ten minutes to buy and a day to [[assemble]].', 'Шкаф мы купили за десять минут, а собирали целый день.', 'Das Regal zu kaufen dauerte zehn Minuten, es zusammenzubauen einen Tag.'),
      ex('In case of fire, [[assemble]] in the car park.', 'В случае пожара собирайтесь на парковке.', 'Versammeln Sie sich bei Feuer auf dem Parkplatz.')
    ], [['assemble furniture', 'собирать мебель', 'Möbel zusammenbauen'], ['easy to assemble', 'простой в сборке', 'leicht zusammenzubauen'], ['assemble a team', 'собрать команду', 'ein Team zusammenstellen']]),
    V('en:w10:take-apart', 'take apart', ['takes apart', 'took apart', 'taken apart'], 'B2', 'разобрать (на части)', 'auseinandernehmen', [
      ex('He [[took]] the clock [[apart]] and never found out how it went together again.', 'Он разобрал часы и так и не понял, как собрать их обратно.', 'Er nahm die Uhr auseinander und fand nie heraus, wie sie wieder zusammengehört.'),
      ex('The wardrobe has to be [[taken apart]] before we move.', 'Перед переездом шкаф надо разобрать.', 'Vor dem Umzug muss der Schrank auseinandergenommen werden.')
    ], [['take an engine apart', 'разобрать двигатель', 'einen Motor auseinandernehmen'], ['take an argument apart', 'разнести довод в пух и прах', 'ein Argument zerpflücken'], ['easy to take apart', 'легко разбирается', 'leicht auseinanderzunehmen']]),
    V('en:w10:tighten', 'tighten', ['tightens', 'tightened', 'tightened'], 'B2', 'затянуть, подтянуть; ужесточить', 'festziehen, anziehen; verschärfen', [
      ex('[[Tighten]] the screws a little at a time.', 'Затягивай винты понемногу.', 'Zieh die Schrauben nach und nach fest.'),
      ex('The government wants to [[tighten]] the rules on noise.', 'Правительство хочет ужесточить правила о шуме.', 'Die Regierung will die Lärmvorschriften verschärfen.')
    ], [['tighten a bolt', 'затянуть болт', 'eine Schraube festziehen'], ['tighten one’s belt', 'затянуть пояс', 'den Gürtel enger schnallen'], ['tighten the rules', 'ужесточить правила', 'die Regeln verschärfen']]),
    V('en:w10:loosen', 'loosen', ['loosens', 'loosened', 'loosened'], 'B2', 'ослабить', 'lockern, lösen', [
      ex('A drop of oil will [[loosen]] the screw.', 'Капля масла поможет открутить шуруп.', 'Ein Tropfen Öl löst die Schraube.'),
      ex('After dinner he [[loosened]] his belt and smiled.', 'После ужина он ослабил ремень и улыбнулся.', 'Nach dem Essen lockerte er den Gürtel und lächelte.')
    ], [['loosen a screw', 'ослабить винт', 'eine Schraube lockern'], ['loosen one’s grip', 'ослабить хватку', 'den Griff lockern'], ['loosen the soil', 'рыхлить землю', 'den Boden lockern']]),
    W('en:w10:loose', 'adj', 'loose', 'B2', 'незакреплённый, шаткий; свободный', 'lose, locker; weit', [
      ex('The door handle is [[loose]] again.', 'Дверная ручка опять разболталась.', 'Der Türgriff ist schon wieder locker.'),
      ex('She wears [[loose]] clothes when she paints.', 'Когда она красит, она надевает свободную одежду.', 'Beim Streichen trägt sie weite Kleidung.')
    ], [['a loose screw', 'разболтавшийся винт', 'eine lockere Schraube'], ['loose change', 'мелочь', 'das Kleingeld'], ['a loose tooth', 'шатающийся зуб', 'ein lockerer Zahn']]),
    W('en:w10:wobbly', 'adj', 'wobbly', 'B2', 'шаткий', 'wackelig', [
      ex('The table’s [[wobbly]], so don’t fill your glass right up.', 'Стол шатается, так что не наливай до краёв.', 'Der Tisch ist wackelig, also mach dein Glas nicht ganz voll.'),
      ex('After the flu my legs were still [[wobbly]].', 'После гриппа ноги у меня всё ещё подкашивались.', 'Nach der Grippe war ich noch wackelig auf den Beinen.')
    ], [['a wobbly chair', 'шаткий стул', 'ein wackeliger Stuhl'], ['wobbly legs', 'ватные ноги', 'wackelige Beine'], ['a wobbly start', 'неуверенное начало', 'ein holpriger Start']]),
    W('en:w10:jammed', 'adj', 'jammed', 'B2', 'заклинивший, застрявший', 'verklemmt, blockiert', [
      ex('The drawer is [[jammed]], and my passport’s in it.', 'Ящик заклинило, а в нём мой паспорт.', 'Die Schublade klemmt, und mein Pass ist drin.'),
      ex('The printer’s [[jammed]] again, five minutes before the meeting.', 'В принтере опять застряла бумага, за пять минут до совещания.', 'Der Drucker hat schon wieder einen Papierstau, fünf Minuten vor der Besprechung.')
    ], [['a jammed door', 'заклинившая дверь', 'eine klemmende Tür'], ['jammed with traffic', 'забитый машинами', 'vom Verkehr verstopft'], ['completely jammed', 'намертво заклинило', 'völlig blockiert']]),
    W('en:w10:squeaky', 'adj', 'squeaky', 'B2', 'скрипучий, писклявый', 'quietschend', [
      ex('The third stair is [[squeaky]], so step over it.', 'Третья ступенька скрипит, перешагни её.', 'Die dritte Stufe quietscht, steig drüber.'),
      ex('He spoke in a [[squeaky]] voice to make the baby laugh.', 'Он говорил писклявым голосом, чтобы рассмешить малыша.', 'Er sprach mit quietschiger Stimme, um das Baby zum Lachen zu bringen.')
    ], [['a squeaky door', 'скрипучая дверь', 'eine quietschende Tür'], ['squeaky clean', 'чистый до скрипа, безупречный', 'blitzsauber'], ['a squeaky toy', 'игрушка-пищалка', 'ein Quietschspielzeug']]),
    W('en:w10:rusty', 'adj', 'rusty', 'B2', 'ржавый; подзабытый (о навыке)', 'rostig; eingerostet', [
      ex('The gate is so [[rusty]] that it sings.', 'Калитка такая ржавая, что поёт.', 'Das Tor ist so rostig, dass es singt.'),
      ex('My French is a bit [[rusty]].', 'Я немного подзабыл французский.', 'Mein Französisch ist etwas eingerostet.')
    ], [['a rusty nail', 'ржавый гвоздь', 'ein rostiger Nagel'], ['go rusty', 'ржаветь', 'rosten'], ['a little rusty', 'немного подзабытый', 'ein bisschen eingerostet']]),
    N('en:w10:crack', 'crack', 'cracks', 'B2', 'трещина, щель', 'der Riss, der Spalt', [
      ex('The [[crack]] in the ceiling is getting longer.', 'Трещина на потолке растёт.', 'Der Riss in der Decke wird länger.'),
      ex('She watched them through a [[crack]] in the door.', 'Она смотрела на них через щель в двери.', 'Sie beobachtete sie durch einen Spalt in der Tür.')
    ], [['a crack in the wall', 'трещина в стене', 'ein Riss in der Wand'], ['fill a crack', 'заделать трещину', 'einen Riss füllen'], ['at the crack of dawn', 'ни свет ни заря', 'in aller Herrgottsfrühe']]),
    N('en:w10:hinge', 'hinge', 'hinges', 'B2', 'дверная петля', 'das Scharnier, die Angel', [
      ex('Oil the [[hinges]] and the ghost will disappear.', 'Смажь петли, и привидение исчезнет.', 'Öl die Scharniere, und das Gespenst ist weg.'),
      ex('The door was hanging from a single [[hinge]].', 'Дверь держалась на одной петле.', 'Die Tür hing nur noch an einem Scharnier.')
    ], [['a rusty hinge', 'ржавая петля', 'ein rostiges Scharnier'], ['oil the hinges', 'смазать петли', 'die Scharniere ölen'], ['come off its hinges', 'слететь с петель', 'aus den Angeln gehen']]),
    N('en:w10:hook', 'hook', 'hooks', 'B2', 'крючок', 'der Haken', [
      ex('Two [[hooks]] and a string, and the picture’s up.', 'Два крючка и верёвочка — и картина висит.', 'Zwei Haken und eine Schnur, und das Bild hängt.'),
      ex('She took her coat off the [[hook]] and left without a word.', 'Она сняла пальто с крючка и молча ушла.', 'Sie nahm ihren Mantel vom Haken und ging wortlos.')
    ], [['hang on a hook', 'повесить на крючок', 'an einen Haken hängen'], ['let somebody off the hook', 'дать кому-либо легко отделаться', 'jemanden davonkommen lassen'], ['a hook on the wall', 'крючок на стене', 'ein Haken an der Wand']]),
    W('en:w10:flat-pack', 'adj', 'flat-pack', 'B2', 'для самостоятельной сборки', 'zum Selbstaufbau', [
      ex('Our relationship has survived three [[flat-pack]] wardrobes.', 'Наши отношения пережили сборку трёх шкафов.', 'Unsere Beziehung hat drei Schränke zum Selbstaufbau überstanden.'),
      ex('[[Flat-pack]] furniture is cheap if you don’t count your time.', 'Мебель для самостоятельной сборки дешёвая, если не считать собственного времени.', 'Möbel zum Selbstaufbau sind billig, wenn man die eigene Zeit nicht mitrechnet.')
    ], [['flat-pack furniture', 'мебель для самостоятельной сборки', 'Möbel zum Selbstaufbau'], ['a flat-pack shed', 'сборный сарайчик', 'ein Gartenhaus zum Selbstaufbau'], ['a flat-pack kitchen', 'кухня для самостоятельной сборки', 'eine Küche zum Selbstaufbau']]),
    N('en:w10:skirting-board', 'skirting board', 'skirting boards', 'B2', 'плинтус', 'die Fußleiste', [
      ex('The mouse lives somewhere behind the [[skirting board]].', 'Мышь живёт где-то за плинтусом.', 'Die Maus wohnt irgendwo hinter der Fußleiste.'),
      ex('Nobody ever dusts the [[skirting boards]].', 'Плинтусы никто никогда не протирает.', 'Die Fußleisten wischt nie jemand ab.')
    ], [['paint the skirting boards', 'красить плинтусы', 'die Fußleisten streichen'], ['behind the skirting board', 'за плинтусом', 'hinter der Fußleiste'], ['wooden skirting boards', 'деревянные плинтусы', 'Fußleisten aus Holz']]),
    N('en:w10:gutter', 'gutter', 'gutters', 'B2', 'водосток, жёлоб', 'die Regenrinne', [
      ex('The [[gutter]] is full of leaves, so the rain runs down the wall.', 'Водосток забит листьями, и дождь стекает по стене.', 'Die Regenrinne ist voller Laub, deshalb läuft der Regen die Wand hinunter.'),
      ex('He lost three footballs in that [[gutter]].', 'Он загнал в этот водосток три мяча.', 'In dieser Regenrinne sind drei seiner Fußbälle verschwunden.')
    ], [['clean the gutters', 'чистить водостоки', 'die Regenrinne reinigen'], ['a blocked gutter', 'забитый водосток', 'eine verstopfte Regenrinne'], ['the gutter press', 'бульварная пресса', 'die Boulevardpresse']]),
    N('en:w10:stopcock', 'stopcock', 'stopcocks', 'B2', 'запорный кран, вентиль', 'der Haupthahn, der Absperrhahn', [
      ex('Find out where the [[stopcock]] is before you need it.', 'Выясни, где запорный кран, до того, как он понадобится.', 'Finde heraus, wo der Haupthahn ist, bevor du ihn brauchst.'),
      ex('The [[stopcock]] hadn’t been turned for twenty years.', 'Запорный кран не трогали двадцать лет.', 'Der Haupthahn war zwanzig Jahre nicht mehr bewegt worden.')
    ], [['turn off the stopcock', 'перекрыть запорный кран', 'den Haupthahn zudrehen'], ['the main stopcock', 'главный запорный кран', 'der Haupthahn'], ['a stiff stopcock', 'тугой запорный кран', 'ein schwergängiger Absperrhahn']]),
    V('en:w10:fix', 'fix', ['fixes', 'fixed', 'fixed'], 'B1', 'чинить; прикреплять', 'reparieren; befestigen', [
      ex('I [[fixed]] the tap, and now the shower doesn’t work.', 'Я починил кран, и теперь не работает душ.', 'Ich habe den Hahn repariert, und jetzt geht die Dusche nicht.'),
      ex('The shelf must be [[fixed]] to the wall.', 'Полку нужно прикрепить к стене.', 'Das Regal muss an der Wand befestigt werden.')
    ], [['fix a leak', 'устранить протечку', 'ein Leck abdichten'], ['fix to the wall', 'прикрепить к стене', 'an der Wand befestigen'], ['a quick fix', 'быстрое временное решение', 'eine schnelle Lösung']]),
    V('en:w10:mend', 'mend', ['mends', 'mended', 'mended'], 'B2', 'чинить, штопать', 'reparieren, flicken', [
      ex('He can [[mend]] anything with tape and patience.', 'С помощью скотча и терпения он починит что угодно.', 'Mit Klebeband und Geduld kann er alles reparieren.'),
      ex('She [[mended]] the fence before the sheep noticed the hole.', 'Она починила забор, пока овцы не заметили дыру.', 'Sie flickte den Zaun, bevor die Schafe das Loch bemerkten.')
    ], [['mend a fence', 'починить забор', 'einen Zaun reparieren'], ['mend one’s ways', 'исправиться', 'sich bessern'], ['on the mend', 'на пути к выздоровлению', 'auf dem Weg der Besserung']]),
    W('en:w10:fiddly', 'adj', 'fiddly', 'B2', 'кропотливый, требующий возни', 'fummelig', [
      ex('Changing the battery is a [[fiddly]] job.', 'Замена батарейки — кропотливое дело.', 'Die Batterie zu wechseln ist eine fummelige Arbeit.'),
      ex('The buttons are small and [[fiddly]].', 'Кнопки мелкие, с ними приходится возиться.', 'Die Knöpfe sind klein und fummelig.')
    ], [['a fiddly job', 'кропотливая работа', 'eine fummelige Arbeit'], ['small and fiddly', 'мелкий и неудобный', 'klein und fummelig'], ['too fiddly for me', 'слишком много возни для меня', 'mir zu fummelig']]),
    W('en:w10:flimsy', 'adj', 'flimsy', 'B2', 'хлипкий, непрочный; неубедительный', 'dünn, instabil; fadenscheinig', [
      ex('Don’t sit on that chair, it’s far too [[flimsy]].', 'Не садись на этот стул, он слишком хлипкий.', 'Setz dich nicht auf den Stuhl, der ist viel zu instabil.'),
      ex('“The dog was tired” is a [[flimsy]] excuse for being late.', '«Собака устала» — слабая отговорка для опоздания.', '„Der Hund war müde“ ist eine fadenscheinige Ausrede fürs Zuspätkommen.')
    ], [['a flimsy shelf', 'хлипкая полка', 'ein instabiles Regal'], ['a flimsy excuse', 'неубедительная отговорка', 'eine fadenscheinige Ausrede'], ['flimsy evidence', 'слабые доказательства', 'dürftige Beweise']]),
    W('en:w10:out-of-order', 'phrase', 'out of order', 'B2', 'не работает, неисправен; недопустимый (о поведении)', 'außer Betrieb, defekt; daneben, unangebracht', [
      ex('The lift is [[out of order]], and I live on the ninth floor.', 'Лифт не работает, а я живу на десятом этаже.', 'Der Aufzug ist außer Betrieb, und ich wohne im neunten Stock.'),
      ex('That remark was [[out of order]].', 'Это замечание было недопустимым.', 'Diese Bemerkung ging zu weit.')
    ], [['temporarily out of order', 'временно не работает', 'vorübergehend außer Betrieb'], ['an out-of-order sign', 'табличка «Не работает»', 'ein Schild „Außer Betrieb“'], ['totally out of order', 'совершенно недопустимо', 'völlig daneben']]),
    N('en:w10:toolbox', 'toolbox', 'toolboxes', 'B2', 'ящик с инструментами', 'der Werkzeugkasten', [
      ex('Her [[toolbox]] is tidier than my desk.', 'Её ящик с инструментами аккуратнее моего стола.', 'Ihr Werkzeugkasten ist ordentlicher als mein Schreibtisch.'),
      ex('Check the [[toolbox]], the spanner should be in there.', 'Посмотри в ящике с инструментами, ключ должен быть там.', 'Schau im Werkzeugkasten nach, da müsste der Schraubenschlüssel sein.')
    ], [['a well-stocked toolbox', 'хорошо укомплектованный ящик с инструментами', 'ein gut gefüllter Werkzeugkasten'], ['keep a toolbox in the car', 'возить в машине ящик с инструментами', 'einen Werkzeugkasten im Auto haben'], ['get out the toolbox', 'достать ящик с инструментами', 'den Werkzeugkasten herausholen']]),
    N('en:w10:coat-of-paint', 'coat of paint', 'coats of paint', 'B2', 'слой краски', 'der Anstrich', [
      ex('All this room needs is a [[coat of paint]].', 'Этой комнате нужен только слой краски.', 'Dieses Zimmer braucht nur einen neuen Anstrich.'),
      ex('After three [[coats of paint]] you could still see the red.', 'Даже после трёх слоёв краски просвечивал красный.', 'Selbst nach drei Anstrichen schimmerte das Rot noch durch.')
    ], [['a fresh coat of paint', 'свежий слой краски', 'ein frischer Anstrich'], ['a second coat of paint', 'второй слой краски', 'ein zweiter Anstrich'], ['apply a coat of paint', 'нанести слой краски', 'eine Schicht Farbe auftragen']]),
    N('en:w10:call-out-fee', 'call-out fee', 'call-out fees', 'B2', 'плата за вызов мастера', 'die Anfahrtspauschale', [
      ex('The [[call-out fee]] was eighty pounds, and the repair took two minutes.', 'За вызов взяли восемьдесят фунтов, а ремонт занял две минуты.', 'Die Anfahrt kostete achtzig Pfund, und die Reparatur dauerte zwei Minuten.'),
      ex('Ask about the [[call-out fee]] before you say yes.', 'Прежде чем соглашаться, спроси, сколько стоит вызов.', 'Frag nach der Anfahrtspauschale, bevor du zusagst.')
    ], [['charge a call-out fee', 'брать плату за вызов', 'eine Anfahrtspauschale berechnen'], ['no call-out fee', 'без платы за вызов', 'keine Anfahrtskosten'], ['a high call-out fee', 'высокая плата за вызов', 'eine hohe Anfahrtspauschale']]),
    N('en:w10:knack', 'knack', '', 'B2', 'сноровка, умение', 'der Dreh, das Talent', [
      ex('There’s a [[knack]] to opening this window.', 'Чтобы открыть это окно, нужна сноровка.', 'Um dieses Fenster zu öffnen, muss man den Dreh raushaben.'),
      ex('He has a [[knack]] for breaking things that were working fine.', 'У него талант ломать то, что отлично работало.', 'Er hat ein Talent dafür, Dinge kaputt zu machen, die wunderbar funktionierten.')
    ], [['get the knack of it', 'наловчиться', 'den Dreh herausbekommen'], ['have a knack for languages', 'иметь способности к языкам', 'ein Talent für Sprachen haben'], ['a knack for timing', 'чутьё на нужный момент', 'ein Gespür für den richtigen Moment']])
  ] });

  topic({ id: 'b2_insurance', name: 'Insurance & Claims', level: 'b2', desc: 'Policies, damage and who pays: premium, excess, make a claim, water damage, liable.', scenario: { ru: 'у меня дома залило комнату. Ты сотрудник страховой: выясняешь, что случилось, и объясняешь, что покроет страховка.', de: 'Bei mir steht ein Zimmer unter Wasser. Du arbeitest bei der Versicherung, findest heraus, was passiert ist, und erklärst, was gezahlt wird.' } });
  GT.register({ tab: 'words', topic: 'b2_insurance', items: [
    V('en:w10:insure', 'insure', ['insures', 'insured', 'insured'], 'B2', 'страховать', 'versichern', [
      ex('Is the bike [[insured]] against theft?', 'Велосипед застрахован от кражи?', 'Ist das Fahrrad gegen Diebstahl versichert?'),
      ex('She [[insured]] her hands for a million pounds.', 'Она застраховала свои руки на миллион фунтов.', 'Sie hat ihre Hände für eine Million Pfund versichert.')
    ], [['insure against theft', 'застраховать от кражи', 'gegen Diebstahl versichern'], ['insure a car', 'застраховать машину', 'ein Auto versichern'], ['fully insured', 'полностью застрахован', 'vollständig versichert']]),
    N('en:w10:insurer', 'insurer', 'insurers', 'B2', 'страховщик, страховая компания', 'der Versicherer, die Versicherung', [
      ex('Tell your [[insurer]] when you move house.', 'Сообщите страховой, когда переедете.', 'Informieren Sie Ihre Versicherung, wenn Sie umziehen.'),
      ex('The [[insurer]] refused to pay because the door wasn’t locked.', 'Страховая отказалась платить, потому что дверь не была заперта.', 'Die Versicherung wollte nicht zahlen, weil die Tür nicht abgeschlossen war.')
    ], [['contact your insurer', 'связаться со страховой', 'sich an die Versicherung wenden'], ['switch insurers', 'сменить страховую', 'die Versicherung wechseln'], ['a private insurer', 'частная страховая компания', 'ein privater Versicherer']]),
    N('en:w10:policyholder', 'policyholder', 'policyholders', 'B2', 'страхователь, владелец полиса', 'der Versicherungsnehmer', [
      ex('Only the [[policyholder]] can make changes to the contract.', 'Вносить изменения в договор может только страхователь.', 'Nur der Versicherungsnehmer kann den Vertrag ändern.'),
      ex('Every [[policyholder]] received the same letter.', 'Все владельцы полисов получили одинаковое письмо.', 'Alle Versicherungsnehmer bekamen denselben Brief.')
    ], [['the policyholder’s signature', 'подпись страхователя', 'die Unterschrift des Versicherungsnehmers'], ['an existing policyholder', 'действующий клиент страховой', 'ein Bestandskunde'], ['inform the policyholder', 'уведомить страхователя', 'den Versicherungsnehmer informieren']]),
    N('en:w10:premium', 'premium', 'premiums', 'B2', 'страховой взнос', 'der (Versicherungs-)Beitrag, die Prämie', [
      ex('My [[premium]] went up although I’d never had an accident.', 'Мой взнос вырос, хотя аварий у меня ни разу не было.', 'Mein Beitrag ist gestiegen, obwohl ich nie einen Unfall hatte.'),
      ex('The older the driver, the lower the [[premium]], up to a point.', 'Чем старше водитель, тем ниже взнос, но до известного предела.', 'Je älter der Fahrer, desto niedriger der Beitrag, bis zu einem gewissen Punkt.')
    ], [['a monthly premium', 'ежемесячный взнос', 'ein monatlicher Beitrag'], ['pay the premium', 'платить взнос', 'den Beitrag zahlen'], ['put up the premiums', 'повысить взносы', 'die Beiträge erhöhen']]),
    N('en:w10:cover', 'cover', '', 'B2', 'страховое покрытие; укрытие', 'der Versicherungsschutz; der Schutz', [
      ex('Check whether your [[cover]] includes water sports.', 'Проверь, входит ли в твою страховку водный спорт.', 'Prüf, ob dein Versicherungsschutz auch Wassersport umfasst.'),
      ex('When the hail started, everyone ran for [[cover]].', 'Когда пошёл град, все побежали в укрытие.', 'Als der Hagel anfing, suchten alle Schutz.')
    ], [['full cover', 'полное покрытие', 'voller Versicherungsschutz'], ['take cover', 'укрыться', 'in Deckung gehen'], ['additional cover', 'дополнительное покрытие', 'zusätzlicher Schutz']]),
    N('en:w10:contents-insurance', 'contents insurance', '', 'B2', 'страхование домашнего имущества', 'die Hausratversicherung', [
      ex('[[Contents insurance]] covers what would fall out if you turned the house upside down.', 'Страховка имущества покрывает всё, что выпало бы, если перевернуть дом.', 'Die Hausratversicherung deckt alles ab, was herausfiele, wenn man das Haus auf den Kopf stellte.'),
      ex('As a student I had no [[contents insurance]] and no contents.', 'В студенчестве у меня не было ни страховки имущества, ни имущества.', 'Als Student hatte ich keine Hausratversicherung und keinen Hausrat.')
    ], [['take out contents insurance', 'застраховать имущество', 'eine Hausratversicherung abschließen'], ['cheap contents insurance', 'недорогая страховка имущества', 'eine günstige Hausratversicherung'], ['contents insurance for tenants', 'страховка имущества для съёмщиков', 'eine Hausratversicherung für Mieter']]),
    N('en:w10:buildings-insurance', 'buildings insurance', '', 'B2', 'страхование здания', 'die Gebäudeversicherung', [
      ex('The bank wants to see your [[buildings insurance]] before it lends you money.', 'Прежде чем дать кредит, банк хочет увидеть страховку дома.', 'Die Bank will die Gebäudeversicherung sehen, bevor sie Ihnen Geld leiht.'),
      ex('[[Buildings insurance]] pays for the roof but not for the sofa under it.', 'Страховка здания покрывает крышу, но не диван под ней.', 'Die Gebäudeversicherung zahlt das Dach, aber nicht das Sofa darunter.')
    ], [['have buildings insurance', 'иметь страховку здания', 'eine Gebäudeversicherung haben'], ['compulsory buildings insurance', 'обязательное страхование здания', 'eine verpflichtende Gebäudeversicherung'], ['claim on the buildings insurance', 'обратиться по страховке здания', 'die Gebäudeversicherung in Anspruch nehmen']]),
    N('en:w10:car-insurance', 'car insurance', '', 'B2', 'автостраховка', 'die Kfz-Versicherung', [
      ex('His first [[car insurance]] cost more than the car.', 'Его первая автостраховка стоила дороже машины.', 'Seine erste Kfz-Versicherung war teurer als das Auto.'),
      ex('Driving without [[car insurance]] is illegal.', 'Ездить без автостраховки незаконно.', 'Ohne Kfz-Versicherung zu fahren ist verboten.')
    ], [['renew one’s car insurance', 'продлить автостраховку', 'die Kfz-Versicherung verlängern'], ['car insurance for young drivers', 'автостраховка для молодых водителей', 'die Kfz-Versicherung für junge Fahrer'], ['the cost of car insurance', 'стоимость автостраховки', 'die Kosten der Kfz-Versicherung']]),
    N('en:w10:life-insurance', 'life insurance', '', 'B2', 'страхование жизни', 'die Lebensversicherung', [
      ex('They took out [[life insurance]] when the twins were born.', 'Они застраховали жизнь, когда родились близнецы.', 'Sie schlossen eine Lebensversicherung ab, als die Zwillinge kamen.'),
      ex('In films [[life insurance]] is always a motive.', 'В кино страховка жизни — всегда мотив.', 'Im Film ist die Lebensversicherung immer ein Motiv.')
    ], [['take out life insurance', 'застраховать жизнь', 'eine Lebensversicherung abschließen'], ['life insurance for parents', 'страхование жизни для родителей', 'eine Lebensversicherung für Eltern'], ['a life insurance policy', 'полис страхования жизни', 'eine Lebensversicherungspolice']]),
    N('en:w10:travel-insurance', 'travel insurance', '', 'B2', 'туристическая страховка', 'die Reiseversicherung', [
      ex('Without [[travel insurance]] the broken leg would have cost a house.', 'Без туристической страховки сломанная нога обошлась бы в стоимость дома.', 'Ohne Reiseversicherung hätte das gebrochene Bein so viel gekostet wie ein Haus.'),
      ex('Does your [[travel insurance]] cover skiing?', 'Твоя туристическая страховка покрывает катание на лыжах?', 'Ist Skifahren in deiner Reiseversicherung enthalten?')
    ], [['buy travel insurance', 'купить туристическую страховку', 'eine Reiseversicherung abschließen'], ['annual travel insurance', 'годовая туристическая страховка', 'eine Jahresreiseversicherung'], ['travel insurance for the family', 'туристическая страховка на семью', 'eine Reiseversicherung für die Familie']]),
    N('en:w10:pet-insurance', 'pet insurance', '', 'B2', 'страхование домашних животных', 'die Tierversicherung', [
      ex('We thought [[pet insurance]] was silly until the dog ate a sock.', 'Мы считали страховку для животных глупостью, пока собака не съела носок.', 'Wir hielten eine Tierversicherung für albern, bis der Hund eine Socke fraß.'),
      ex('[[Pet insurance]] gets dearer as the animal gets older.', 'Чем старше животное, тем дороже его страховка.', 'Je älter das Tier, desto teurer die Tierversicherung.')
    ], [['pet insurance for a puppy', 'страховка для щенка', 'eine Tierversicherung für einen Welpen'], ['compare pet insurance', 'сравнить страховки для животных', 'Tierversicherungen vergleichen'], ['lifetime pet insurance', 'пожизненная страховка для животного', 'eine lebenslange Tierversicherung']]),
    N('en:w10:third-party-insurance', 'third-party insurance', '', 'B2', 'страхование ответственности (перед третьими лицами)', 'die Haftpflichtversicherung', [
      ex('[[Third-party insurance]] pays for the other car, not for yours.', 'Страхование ответственности оплачивает чужую машину, а не вашу.', 'Die Haftpflichtversicherung zahlt das andere Auto, nicht Ihres.'),
      ex('By law you need at least [[third-party insurance]].', 'По закону нужна как минимум страховка ответственности.', 'Gesetzlich braucht man mindestens eine Haftpflichtversicherung.')
    ], [['basic third-party insurance', 'базовая страховка ответственности', 'eine einfache Haftpflichtversicherung'], ['compulsory third-party insurance', 'обязательное страхование ответственности', 'die Pflichthaftpflicht'], ['only have third-party insurance', 'иметь только страховку ответственности', 'nur haftpflichtversichert sein']]),
    W('en:w10:fully-comprehensive', 'adj', 'fully comprehensive', 'B2', 'с полным покрытием (каско)', 'Vollkasko-', [
      ex('Is the insurance on the hire car [[fully comprehensive]]?', 'Прокатная машина застрахована по полному каско?', 'Ist der Mietwagen vollkaskoversichert?'),
      ex('Luckily my policy was [[fully comprehensive]], because the tree was my fault.', 'К счастью, у меня было полное каско: дерево я зацепил сам.', 'Zum Glück hatte ich Vollkasko, denn am Baum war ich selbst schuld.')
    ], [['a fully comprehensive policy', 'полис полного каско', 'eine Vollkaskoversicherung'], ['fully comprehensive cover', 'полное каско', 'der Vollkaskoschutz'], ['go fully comprehensive', 'оформить полное каско', 'auf Vollkasko umsteigen']]),
    N('en:w10:excess', 'excess', 'excesses', 'B2', 'франшиза; избыток', 'die Selbstbeteiligung; das Übermaß', [
      ex('The [[excess]] is £250, so a £200 repair is on you.', 'Франшиза 250 фунтов, так что ремонт за 200 фунтов — за ваш счёт.', 'Die Selbstbeteiligung beträgt 250 Pfund, eine Reparatur für 200 zahlen Sie also selbst.'),
      ex('An [[excess]] of sun can be as bad as none at all.', 'Избыток солнца бывает не лучше его отсутствия.', 'Zu viel Sonne kann genauso schlecht sein wie gar keine.')
    ], [['a high excess', 'высокая франшиза', 'eine hohe Selbstbeteiligung'], ['pay the excess', 'оплатить франшизу', 'die Selbstbeteiligung zahlen'], ['in excess of', 'сверх', 'mehr als']]),
    W('en:w10:make-a-claim', 'phrase', 'make a claim', 'B2', 'подать заявление на страховую выплату', 'einen Schaden melden', [
      ex('I’ve paid for twelve years and never [[made a claim]].', 'Я плачу двенадцать лет и ни разу не обращался за выплатой.', 'Ich zahle seit zwölf Jahren und habe noch nie einen Schaden gemeldet.'),
      ex('You have thirty days to [[make a claim]].', 'У вас есть тридцать дней, чтобы подать заявление.', 'Sie haben dreißig Tage Zeit, den Schaden zu melden.')
    ], [['make a claim online', 'подать заявление онлайн', 'einen Schaden online melden'], ['make a claim for damage', 'заявить об ущербе', 'einen Schaden geltend machen'], ['make a false claim', 'подать ложное заявление', 'falsche Angaben zum Schaden machen']]),
    N('en:w10:no-claims-bonus', 'no-claims bonus', 'no-claims bonuses', 'B2', 'скидка за безаварийность', 'der Schadenfreiheitsrabatt', [
      ex('He paid for the scratch himself to keep his [[no-claims bonus]].', 'Он сам оплатил царапину, чтобы сохранить скидку за безаварийность.', 'Er zahlte den Kratzer selbst, um seinen Schadenfreiheitsrabatt zu behalten.'),
      ex('After ten years my [[no-claims bonus]] is worth more than my car.', 'За десять лет моя скидка за безаварийность стала ценнее машины.', 'Nach zehn Jahren ist mein Schadenfreiheitsrabatt mehr wert als mein Auto.')
    ], [['lose one’s no-claims bonus', 'лишиться скидки за безаварийность', 'den Schadenfreiheitsrabatt verlieren'], ['protect a no-claims bonus', 'защитить скидку за безаварийность', 'den Rabatt schützen'], ['build up a no-claims bonus', 'накопить скидку за безаварийность', 'einen Schadenfreiheitsrabatt aufbauen']]),
    N('en:w10:claims-handler', 'claims handler', 'claims handlers', 'B2', 'специалист по страховым выплатам', 'der Schadensbearbeiter', [
      ex('The [[claims handler]] asked for a photo of the sock.', 'Специалист по выплатам попросил фотографию носка.', 'Der Schadensbearbeiter wollte ein Foto von der Socke.'),
      ex('I’ve now explained everything to a fifth [[claims handler]].', 'Я всё объяснил уже пятому специалисту по выплатам.', 'Ich habe jetzt alles dem fünften Schadensbearbeiter erklärt.')
    ], [['speak to a claims handler', 'поговорить со специалистом по выплатам', 'mit einem Schadensbearbeiter sprechen'], ['an experienced claims handler', 'опытный специалист по выплатам', 'ein erfahrener Schadensbearbeiter'], ['work as a claims handler', 'работать в отделе выплат', 'in der Schadensabteilung arbeiten']]),
    N('en:w10:loss-adjuster', 'loss adjuster', 'loss adjusters', 'B2', 'оценщик ущерба', 'der Schadensregulierer, der Gutachter', [
      ex('The [[loss adjuster]] took photos and didn’t smile once.', 'Оценщик ущерба фотографировал и ни разу не улыбнулся.', 'Der Gutachter machte Fotos und lächelte kein einziges Mal.'),
      ex('Don’t throw anything away until the [[loss adjuster]] has been.', 'Ничего не выбрасывайте, пока не придёт оценщик.', 'Werfen Sie nichts weg, bevor der Gutachter da war.')
    ], [['send a loss adjuster', 'прислать оценщика ущерба', 'einen Gutachter schicken'], ['the loss adjuster’s report', 'отчёт оценщика', 'der Bericht des Gutachters'], ['wait for the loss adjuster', 'ждать оценщика', 'auf den Gutachter warten']]),
    N('en:w10:exclusion', 'exclusion', 'exclusions', 'B2', 'исключение (из покрытия)', 'der Ausschluss', [
      ex('Read the list of [[exclusions]], it’s longer than the rest of the policy.', 'Прочти список исключений, он длиннее всего остального полиса.', 'Lies die Liste der Ausschlüsse, sie ist länger als der Rest der Police.'),
      ex('The [[exclusion]] of small clubs led to protests.', 'Исключение маленьких клубов вызвало протесты.', 'Der Ausschluss kleiner Vereine führte zu Protesten.')
    ], [['a policy exclusion', 'исключение из полиса', 'ein Leistungsausschluss'], ['social exclusion', 'социальная изоляция', 'die soziale Ausgrenzung'], ['to the exclusion of everything else', 'забыв обо всём остальном', 'unter Vernachlässigung alles anderen']]),
    V('en:w10:cancel', 'cancel', ['cancels', 'cancelled', 'cancelled'], 'B1', 'отменить, расторгнуть', 'kündigen, stornieren, absagen', [
      ex('You can [[cancel]] within fourteen days without giving a reason.', 'В течение четырнадцати дней договор можно расторгнуть без объяснения причин.', 'Sie können innerhalb von vierzehn Tagen ohne Angabe von Gründen kündigen.'),
      ex('They [[cancelled]] the picnic, and then the sun came out.', 'Пикник отменили, а потом вышло солнце.', 'Sie sagten das Picknick ab, und dann kam die Sonne heraus.')
    ], [['cancel a policy', 'расторгнуть страховой договор', 'eine Versicherung kündigen'], ['cancel a booking', 'отменить бронь', 'eine Buchung stornieren'], ['cancel at short notice', 'отменить в последний момент', 'kurzfristig absagen']]),
    N('en:w10:broker', 'broker', 'brokers', 'B2', 'брокер, посредник', 'der Makler', [
      ex('The [[broker]] found a policy that actually covers the piano.', 'Брокер нашёл полис, который действительно покрывает пианино.', 'Der Makler hat eine Police gefunden, die das Klavier tatsächlich abdeckt.'),
      ex('A [[broker]] earns more if you buy more, so keep asking questions.', 'Чем больше вы купите, тем больше заработает брокер, так что задавайте вопросы.', 'Ein Makler verdient mehr, wenn Sie mehr kaufen, also fragen Sie nach.')
    ], [['an insurance broker', 'страховой брокер', 'ein Versicherungsmakler'], ['go through a broker', 'действовать через брокера', 'über einen Makler gehen'], ['an independent broker', 'независимый брокер', 'ein unabhängiger Makler']]),
    W('en:w10:underinsured', 'adj', 'underinsured', 'B2', 'застрахованный на недостаточную сумму', 'unterversichert', [
      ex('Many people only find out after a fire that they’re [[underinsured]].', 'Многие лишь после пожара узнают, что застрахованы на слишком малую сумму.', 'Viele merken erst nach einem Brand, dass sie unterversichert sind.'),
      ex('If you’ve bought new furniture, you may be [[underinsured]].', 'Если вы купили новую мебель, страховой суммы может не хватить.', 'Wenn Sie neue Möbel gekauft haben, sind Sie vielleicht unterversichert.')
    ], [['badly underinsured', 'сильно недострахован', 'stark unterversichert'], ['an underinsured house', 'недострахованный дом', 'ein unterversichertes Haus'], ['find oneself underinsured', 'оказаться недострахованным', 'feststellen, dass man unterversichert ist']]),
    N('en:w10:valuables', 'valuables', 'valuables', 'B2', 'ценные вещи', 'die Wertsachen', [
      ex('Don’t leave [[valuables]] in the changing room.', 'Не оставляйте в раздевалке ценные вещи.', 'Lassen Sie keine Wertsachen in der Umkleide.'),
      ex('She keeps her [[valuables]] in a box marked “Old cables”.', 'Она хранит ценности в коробке с надписью «Старые провода».', 'Sie bewahrt ihre Wertsachen in einer Kiste mit der Aufschrift „Alte Kabel“ auf.')
    ], [['lock away valuables', 'запереть ценные вещи', 'Wertsachen einschließen'], ['a list of valuables', 'список ценных вещей', 'eine Liste der Wertsachen'], ['leave valuables at home', 'оставить ценные вещи дома', 'Wertsachen zu Hause lassen']]),
    N('en:w10:write-off', 'write-off', 'write-offs', 'B2', 'машина, не подлежащая восстановлению; пропащее дело', 'der Totalschaden; der Reinfall', [
      ex('The car was a [[write-off]], but nobody was hurt.', 'Машина восстановлению не подлежит, но никто не пострадал.', 'Das Auto war ein Totalschaden, aber niemand wurde verletzt.'),
      ex('With this headache the whole day is a [[write-off]].', 'С такой головной болью день можно списать со счетов.', 'Mit diesen Kopfschmerzen kann ich den Tag vergessen.')
    ], [['a complete write-off', 'полный тотал', 'ein kompletter Totalschaden'], ['declare a car a write-off', 'признать машину не подлежащей ремонту', 'ein Auto zum Totalschaden erklären'], ['an insurance write-off', 'машина, списанная страховой', 'ein wirtschaftlicher Totalschaden']]),
    N('en:w10:collision', 'collision', 'collisions', 'B2', 'столкновение', 'der Zusammenstoß', [
      ex('The [[collision]] happened at walking pace, but the noise was terrible.', 'Столкновение произошло на скорости пешехода, но грохот был ужасный.', 'Der Zusammenstoß passierte im Schritttempo, aber der Krach war furchtbar.'),
      ex('A deer was involved in the [[collision]].', 'В столкновении участвовал олень.', 'An dem Zusammenstoß war ein Hirsch beteiligt.')
    ], [['a head-on collision', 'лобовое столкновение', 'ein Frontalzusammenstoß'], ['avoid a collision', 'избежать столкновения', 'einen Zusammenstoß vermeiden'], ['a collision with a lorry', 'столкновение с грузовиком', 'ein Zusammenstoß mit einem Lkw']]),
    N('en:w10:insurance-fraud', 'insurance fraud', '', 'B2', 'страховое мошенничество', 'der Versicherungsbetrug', [
      ex('His third stolen phone in a year looked like [[insurance fraud]].', 'Третий украденный за год телефон был похож на страховое мошенничество.', 'Sein drittes gestohlenes Handy in einem Jahr sah nach Versicherungsbetrug aus.'),
      ex('She lost her job because of [[insurance fraud]].', 'Она потеряла работу из-за страхового мошенничества.', 'Sie verlor wegen Versicherungsbetrugs ihre Stelle.')
    ], [['commit insurance fraud', 'совершить страховое мошенничество', 'Versicherungsbetrug begehen'], ['suspected insurance fraud', 'подозрение в страховом мошенничестве', 'der Verdacht auf Versicherungsbetrug'], ['be convicted of insurance fraud', 'быть осуждённым за страховое мошенничество', 'wegen Versicherungsbetrugs verurteilt werden']]),
    W('en:w10:liable', 'adj', 'liable', 'B2', 'несущий ответственность; склонный', 'haftbar; geneigt', [
      ex('You’re [[liable]] for anything your dog breaks.', 'Вы отвечаете за всё, что сломает ваша собака.', 'Sie haften für alles, was Ihr Hund kaputt macht.'),
      ex('The pipe is [[liable]] to burst in cold weather.', 'В мороз труба может лопнуть.', 'Bei Kälte platzt das Rohr leicht.')
    ], [['liable for damage', 'несущий ответственность за ущерб', 'für Schäden haftbar'], ['legally liable', 'ответственный по закону', 'gesetzlich haftbar'], ['hold somebody liable', 'привлечь кого-либо к ответственности', 'jemanden haftbar machen']]),
    W('en:w10:negligent', 'adj', 'negligent', 'B2', 'небрежный, халатный', 'fahrlässig', [
      ex('Leaving the window open was [[negligent]], according to the insurer.', 'По мнению страховой, оставить окно открытым было халатностью.', 'Das Fenster offen zu lassen war laut Versicherung fahrlässig.'),
      ex('The company was found [[negligent]] and had to pay.', 'Компанию признали виновной в халатности, и ей пришлось заплатить.', 'Die Firma wurde der Fahrlässigkeit für schuldig befunden und musste zahlen.')
    ], [['grossly negligent', 'грубо неосторожный', 'grob fahrlässig'], ['negligent driving', 'неосторожное вождение', 'fahrlässiges Fahren'], ['a negligent employer', 'халатный работодатель', 'ein fahrlässiger Arbeitgeber']]),
    N('en:w10:pre-existing-condition', 'pre-existing condition', 'pre-existing conditions', 'B2', 'уже имеющееся заболевание', 'die Vorerkrankung', [
      ex('Always mention a [[pre-existing condition]], even if it seems harmless.', 'Всегда сообщайте об имеющемся заболевании, даже если оно кажется безобидным.', 'Geben Sie eine Vorerkrankung immer an, auch wenn sie harmlos wirkt.'),
      ex('The policy doesn’t cover [[pre-existing conditions]].', 'Полис не покрывает уже имеющиеся заболевания.', 'Die Police deckt Vorerkrankungen nicht ab.')
    ], [['declare a pre-existing condition', 'указать имеющееся заболевание', 'eine Vorerkrankung angeben'], ['with no pre-existing conditions', 'без имеющихся заболеваний', 'ohne Vorerkrankungen'], ['a serious pre-existing condition', 'серьёзное имеющееся заболевание', 'eine schwere Vorerkrankung']]),
    N('en:w10:hail', 'hail', '', 'B2', 'град', 'der Hagel', [
      ex('The [[hail]] was as big as golf balls.', 'Град был размером с мячи для гольфа.', 'Die Hagelkörner waren so groß wie Golfbälle.'),
      ex('He left the stage in a [[hail]] of tomatoes.', 'Он ушёл со сцены под градом помидоров.', 'Er verließ die Bühne in einem Hagel von Tomaten.')
    ], [['hail damage', 'ущерб от града', 'der Hagelschaden'], ['a hail of criticism', 'град критики', 'ein Hagel von Kritik'], ['rain and hail', 'дождь и град', 'Regen und Hagel']]),
    N('en:w10:storm-damage', 'storm damage', '', 'B2', 'ущерб от бури', 'der Sturmschaden', [
      ex('Take photos of the [[storm damage]] before you clear up.', 'Сфотографируйте ущерб от бури, прежде чем убирать.', 'Fotografieren Sie den Sturmschaden, bevor Sie aufräumen.'),
      ex('The roofers are busy with [[storm damage]] until March.', 'Кровельщики до марта заняты последствиями бури.', 'Die Dachdecker sind bis März mit Sturmschäden beschäftigt.')
    ], [['report storm damage', 'заявить об ущербе от бури', 'einen Sturmschaden melden'], ['repair storm damage', 'устранить последствия бури', 'Sturmschäden beseitigen'], ['severe storm damage', 'серьёзный ущерб от бури', 'schwere Sturmschäden']]),
    N('en:w10:water-damage', 'water damage', '', 'B2', 'ущерб от воды', 'der Wasserschaden', [
      ex('The [[water damage]] came from the flat upstairs, of course.', 'Залили нас, конечно, из квартиры сверху.', 'Der Wasserschaden kam natürlich aus der Wohnung oben.'),
      ex('There’s [[water damage]] behind the wallpaper.', 'За обоями следы залива.', 'Hinter der Tapete ist ein Wasserschaden.')
    ], [['cause water damage', 'вызвать залив', 'einen Wasserschaden verursachen'], ['signs of water damage', 'следы залива', 'Anzeichen eines Wasserschadens'], ['insure against water damage', 'застраховать от залива', 'gegen Wasserschäden versichern']]),
    N('en:w10:burst-pipe', 'burst pipe', 'burst pipes', 'B2', 'прорыв трубы', 'der Rohrbruch', [
      ex('A [[burst pipe]] turned the cellar into a swimming pool.', 'Из-за прорыва трубы подвал превратился в бассейн.', 'Ein Rohrbruch hat den Keller in ein Schwimmbad verwandelt.'),
      ex('January is the season for [[burst pipes]].', 'Январь — сезон лопнувших труб.', 'Januar ist die Zeit der Rohrbrüche.')
    ], [['repair a burst pipe', 'устранить прорыв трубы', 'einen Rohrbruch reparieren'], ['a flood caused by a burst pipe', 'затопление из-за прорыва трубы', 'eine Überschwemmung durch einen Rohrbruch'], ['deal with a burst pipe', 'разобраться с прорывом трубы', 'sich um einen Rohrbruch kümmern']]),
    N('en:w10:accidental-damage', 'accidental damage', '', 'B2', 'случайное повреждение', 'der unbeabsichtigte Schaden', [
      ex('Red wine on the carpet counts as [[accidental damage]].', 'Красное вино на ковре считается случайным повреждением.', 'Rotwein auf dem Teppich gilt als unbeabsichtigter Schaden.'),
      ex('With two small boys we need cover for [[accidental damage]].', 'С двумя мальчишками нам нужна страховка от случайных повреждений.', 'Mit zwei kleinen Jungen brauchen wir Schutz bei versehentlichen Schäden.')
    ], [['cover accidental damage', 'покрывать случайные повреждения', 'versehentliche Schäden abdecken'], ['protection against accidental damage', 'защита от случайных повреждений', 'der Schutz bei versehentlichen Schäden'], ['accidental damage to a phone', 'случайное повреждение телефона', 'ein versehentlicher Handyschaden']]),
    N('en:w10:comparison-site', 'comparison site', 'comparison sites', 'B2', 'сайт сравнения цен', 'das Vergleichsportal', [
      ex('The [[comparison site]] showed sixty offers and one I understood.', 'Сайт сравнения выдал шестьдесят предложений, и одно я понял.', 'Das Vergleichsportal zeigte sechzig Angebote und eines, das ich verstand.'),
      ex('Not every insurer is on the [[comparison sites]].', 'На сайтах сравнения есть не все страховые.', 'Nicht jede Versicherung ist auf den Vergleichsportalen vertreten.')
    ], [['use a comparison site', 'пользоваться сайтом сравнения', 'ein Vergleichsportal benutzen'], ['a price comparison site', 'сайт сравнения цен', 'ein Preisvergleichsportal'], ['search on a comparison site', 'искать на сайте сравнения', 'auf einem Vergleichsportal suchen']]),
    V('en:w10:shop-around', 'shop around', ['shops around', 'shopped around', 'shopped around'], 'B2', 'сравнивать цены, искать, где выгоднее', 'Preise vergleichen, sich umsehen', [
      ex('If you [[shop around]], you can save a few hundred pounds a year.', 'Если поискать, где дешевле, можно сэкономить несколько сотен фунтов в год.', 'Wer Preise vergleicht, kann ein paar hundert Pfund im Jahr sparen.'),
      ex('We [[shopped around]] for weeks and went back to the first offer.', 'Мы неделями сравнивали цены и вернулись к первому предложению.', 'Wir haben wochenlang verglichen und sind zum ersten Angebot zurückgekehrt.')
    ], [['shop around for a better deal', 'искать предложение выгоднее', 'nach einem besseren Angebot suchen'], ['take time to shop around', 'не спеша сравнить цены', 'sich Zeit für den Vergleich nehmen'], ['shop around online', 'сравнивать цены в интернете', 'im Internet Preise vergleichen']]),
    V('en:w10:lapse', 'lapse', ['lapses', 'lapsed', 'lapsed'], 'B2', 'истекать, прекращаться; погружаться (в)', 'ablaufen; verfallen (in)', [
      ex('The policy [[lapsed]] in May, and the pipe burst in June.', 'Полис истёк в мае, а трубу прорвало в июне.', 'Die Police lief im Mai ab, und das Rohr platzte im Juni.'),
      ex('She [[lapsed]] into silence and looked out of the window.', 'Она умолкла и стала смотреть в окно.', 'Sie verfiel in Schweigen und sah aus dem Fenster.')
    ], [['let a policy lapse', 'не продлить полис', 'eine Versicherung auslaufen lassen'], ['lapse into silence', 'погрузиться в молчание', 'in Schweigen verfallen'], ['a lapsed membership', 'истёкшее членство', 'eine abgelaufene Mitgliedschaft']]),
    N('en:w10:beneficiary', 'beneficiary', 'beneficiaries', 'B2', 'выгодоприобретатель, получатель', 'der Begünstigte', [
      ex('He had named his cat as the [[beneficiary]].', 'Выгодоприобретателем он указал свою кошку.', 'Als Begünstigte hatte er seine Katze eingetragen.'),
      ex('Small firms are the main [[beneficiaries]] of the new law.', 'От нового закона больше всего выиграют небольшие фирмы.', 'Vom neuen Gesetz profitieren vor allem kleine Firmen.')
    ], [['name a beneficiary', 'указать выгодоприобретателя', 'einen Begünstigten benennen'], ['the sole beneficiary', 'единственный получатель', 'der einzige Begünstigte'], ['the main beneficiaries', 'те, кто выигрывает больше всего', 'die Hauptnutznießer']]),
    N('en:w10:dependant', 'dependant', 'dependants', 'B2', 'иждивенец', 'der (unterhaltsberechtigte) Angehörige', [
      ex('Do you have any [[dependants]]?', 'Есть ли у вас иждивенцы?', 'Haben Sie unterhaltsberechtigte Angehörige?'),
      ex('With three [[dependants]] he thinks twice before changing jobs.', 'С тремя иждивенцами он дважды подумает, прежде чем сменить работу.', 'Mit drei Angehörigen, die er versorgen muss, überlegt er sich einen Jobwechsel zweimal.')
    ], [['provide for one’s dependants', 'обеспечивать иждивенцев', 'für seine Angehörigen sorgen'], ['have no dependants', 'не иметь иждивенцев', 'niemanden versorgen müssen'], ['a tax allowance for dependants', 'налоговый вычет на иждивенцев', 'ein Steuerfreibetrag für Angehörige']]),
    N('en:w10:hazard', 'hazard', 'hazards', 'B2', 'опасность, источник опасности', 'die Gefahr, die Gefahrenquelle', [
      ex('That loose carpet is a [[hazard]].', 'Этот отстающий ковёр опасен.', 'Der lose Teppich ist eine Gefahrenquelle.'),
      ex('Old wiring is a fire [[hazard]].', 'Старая проводка — угроза пожара.', 'Alte Leitungen sind eine Brandgefahr.')
    ], [['a fire hazard', 'угроза пожара', 'eine Brandgefahr'], ['a health hazard', 'угроза здоровью', 'eine Gesundheitsgefahr'], ['an occupational hazard', 'профессиональный риск', 'ein Berufsrisiko']]),
    N('en:w10:breakdown-cover', 'breakdown cover', '', 'B2', 'страховка на случай поломки машины', 'der Pannenschutz, der Schutzbrief', [
      ex('My [[breakdown cover]] ended the day before I broke down.', 'Моя страховка на случай поломки кончилась за день до поломки.', 'Mein Schutzbrief lief einen Tag vor der Panne ab.'),
      ex('With a car this old, [[breakdown cover]] is worth every penny.', 'С такой старой машиной страховка от поломок окупается с лихвой.', 'Bei einem so alten Auto ist der Pannenschutz jeden Cent wert.')
    ], [['have breakdown cover', 'иметь страховку на случай поломки', 'einen Schutzbrief haben'], ['breakdown cover for Europe', 'страховка от поломок по Европе', 'ein Schutzbrief für Europa'], ['cheap breakdown cover', 'недорогая страховка от поломок', 'ein günstiger Pannenschutz']]),
    N('en:w10:courtesy-car', 'courtesy car', 'courtesy cars', 'B2', 'подменная машина', 'der Ersatzwagen', [
      ex('While mine is being repaired I’ve got a [[courtesy car]].', 'Пока мою чинят, у меня подменная машина.', 'Während meiner repariert wird, habe ich einen Ersatzwagen.'),
      ex('The [[courtesy car]] is nicer than my own.', 'Подменная машина лучше моей собственной.', 'Der Ersatzwagen ist schöner als mein eigener.')
    ], [['provide a courtesy car', 'предоставить подменную машину', 'einen Ersatzwagen stellen'], ['ask for a courtesy car', 'попросить подменную машину', 'nach einem Ersatzwagen fragen'], ['return the courtesy car', 'вернуть подменную машину', 'den Ersatzwagen zurückgeben']]),
    N('en:w10:dashcam', 'dashcam', 'dashcams', 'B2', 'видеорегистратор', 'die Dashcam', [
      ex('The [[dashcam]] shows clearly that the light was green.', 'На видеорегистраторе ясно видно, что горел зелёный.', 'Auf der Dashcam sieht man deutlich, dass die Ampel grün war.'),
      ex('Since he bought a [[dashcam]], he drives more politely.', 'С тех пор как он купил видеорегистратор, он ездит вежливее.', 'Seit er eine Dashcam hat, fährt er höflicher.')
    ], [['fit a dashcam', 'установить видеорегистратор', 'eine Dashcam einbauen'], ['dashcam footage', 'запись с видеорегистратора', 'die Dashcam-Aufnahme'], ['record on a dashcam', 'записать на видеорегистратор', 'mit der Dashcam aufnehmen']]),
    V('en:w10:invalidate', 'invalidate', ['invalidates', 'invalidated', 'invalidated'], 'B2', 'делать недействительным', 'ungültig machen, hinfällig machen', [
      ex('Not telling them about the engine could [[invalidate]] your insurance.', 'Если не сообщить о двигателе, страховка может стать недействительной.', 'Wenn Sie den Motor verschweigen, kann das Ihren Versicherungsschutz kosten.'),
      ex('One mistake [[invalidated]] the whole experiment.', 'Одна ошибка сделала весь эксперимент недействительным.', 'Ein einziger Fehler machte das ganze Experiment wertlos.')
    ], [['invalidate a policy', 'сделать полис недействительным', 'eine Police ungültig machen'], ['invalidate the warranty', 'лишить гарантии', 'die Garantie erlöschen lassen'], ['invalidate the result', 'аннулировать результат', 'das Ergebnis hinfällig machen']]),
    W('en:w10:uninsured', 'adj', 'uninsured', 'B2', 'незастрахованный', 'nicht versichert', [
      ex('The other driver turned out to be [[uninsured]].', 'Оказалось, что второй водитель не застрахован.', 'Es stellte sich heraus, dass der andere Fahrer nicht versichert war.'),
      ex('An [[uninsured]] loss of this size could ruin a family.', 'Такой ущерб без страховки может разорить семью.', 'Ein nicht versicherter Schaden dieser Größe kann eine Familie ruinieren.')
    ], [['an uninsured driver', 'незастрахованный водитель', 'ein nicht versicherter Fahrer'], ['drive uninsured', 'ездить без страховки', 'ohne Versicherung fahren'], ['leave somebody uninsured', 'оставить кого-либо без страховки', 'jemanden ohne Versicherungsschutz lassen']]),
    W('en:w10:at-fault', 'phrase', 'at fault', 'B2', 'виновный, виноват', 'schuld, im Unrecht', [
      ex('Both drivers were [[at fault]], so nobody got the full amount.', 'Виноваты были оба водителя, поэтому полную сумму не получил никто.', 'Beide Fahrer waren schuld, deshalb bekam niemand die volle Summe.'),
      ex('Don’t say you’re [[at fault]] before you’ve called your insurer.', 'Не говорите, что виноваты вы, пока не позвоните в страховую.', 'Sagen Sie nicht, dass Sie schuld sind, bevor Sie Ihre Versicherung angerufen haben.')
    ], [['be at fault', 'быть виноватым', 'schuld sein'], ['the driver at fault', 'виновный водитель', 'der schuldige Fahrer'], ['partly at fault', 'частично виновен', 'teilweise schuld']]),
    N('en:w10:smoke-alarm', 'smoke alarm', 'smoke alarms', 'B2', 'датчик дыма', 'der Rauchmelder', [
      ex('Our [[smoke alarm]] goes off every time my husband cooks.', 'Наш датчик дыма срабатывает каждый раз, когда готовит муж.', 'Unser Rauchmelder geht jedes Mal los, wenn mein Mann kocht.'),
      ex('Test your [[smoke alarm]] once a month.', 'Проверяйте датчик дыма раз в месяц.', 'Testen Sie Ihren Rauchmelder einmal im Monat.')
    ], [['fit a smoke alarm', 'установить датчик дыма', 'einen Rauchmelder anbringen'], ['the smoke alarm goes off', 'срабатывает датчик дыма', 'der Rauchmelder geht los'], ['test the smoke alarm', 'проверить датчик дыма', 'den Rauchmelder testen']]),
    N('en:w10:optional-extra', 'optional extra', 'optional extras', 'B2', 'дополнительная опция (за плату)', 'das Extra, die Zusatzleistung', [
      ex('Cover for bikes is an [[optional extra]].', 'Страховка велосипедов — дополнительная опция.', 'Der Schutz für Fahrräder ist eine Zusatzleistung.'),
      ex('By the time I’d added all the [[optional extras]], the price had doubled.', 'Когда я добавил все дополнительные опции, цена удвоилась.', 'Als ich alle Extras hinzugefügt hatte, war der Preis doppelt so hoch.')
    ], [['pay for optional extras', 'платить за дополнительные опции', 'für Extras bezahlen'], ['available as an optional extra', 'доступно как опция за доплату', 'gegen Aufpreis erhältlich'], ['unnecessary optional extras', 'лишние дополнительные опции', 'unnötige Extras']])
  ] });

  // Existing cards that belong to these topics too.
  [
    ['en:d23:tool', 'b2_diy'],
    ['en:w8:drill', 'b2_diy'],
    ['en:w8:spanner', 'b2_diy'],
    ['en:w8:spirit-level', 'b2_diy'],
    ['en:d23:ladder', 'b2_diy'],
    ['en:w7:wallpaper', 'b2_diy'],
    ['en:d23:shelf', 'b2_diy'],
    ['en:leak:n:main', 'b2_diy'],
    ['en:d23:tap', 'b2_diy'],
    ['en:m4:pipe', 'b2_diy'],
    ['en:m3:radiator', 'b2_diy'],
    ['en:d23:socket', 'b2_diy'],
    ['en:w2:circuit-breaker', 'b2_diy'],
    ['en:d23:plug', 'b2_diy'],
    ['en:d23:plumber', 'b2_diy'],
    ['en:repair:v:main', 'b2_diy'],
    ['en:w7:diy', 'b2_diy'],
    ['en:w8:spare-part', 'b2_diy'],
    ['en:w8:cowboy-builder', 'b2_diy'],
    ['en:insurance:n:main', 'b2_insurance'],
    ['en:policy:n:main', 'b2_insurance'],
    ['en:w5:claim', 'b2_insurance'],
    ['en:w7:reimburse', 'b2_insurance'],
    ['en:m3:renew', 'b2_insurance'],
    ['en:it3:renewal', 'b2_insurance'],
    ['en:w5:small-print', 'b2_insurance'],
    ['en:w5:compensate', 'b2_insurance'],
    ['en:it3:liability', 'b2_insurance'],
    ['en:w5:assess', 'b2_insurance'],
    ['en:refund:n:main', 'b2_insurance']
  ].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
})();
