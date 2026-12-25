/* German B2 everyday topics: home repairs, insurance. Every new card has two examples and three collocations.
 * Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function col(list) { return list.map(function (c) { return { t: c[0], ru: c[1], en: c[2] }; }); }
  function X(o, level, ru, en, examples, colloc) {
    o.level = level; o.ru = ru; o.en = en; o.de = o.t; o.examples = examples; o.colloc = col(colloc);
    return o;
  }
  function N(id, article, t, plural, level, ru, en, examples, colloc) {
    var o = { id: id, pos: 'noun', article: article, t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, en, examples, colloc);
  }
  function V(id, t, forms, level, ru, en, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, en, examples, colloc);
  }
  function W(id, pos, t, level, ru, en, examples, colloc) { return X({ id: id, pos: pos, t: t }, level, ru, en, examples, colloc); }
  /** New Words topic: placed before the core-words topics, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = list.findIndex(function (x) { return /^b2_core_/.test(x.id); });
    if (at < 0) at = list.length;
    t.group = at > 0 ? list[at - 1].group : 'Topics';
    list.splice(at, 0, t);
  }

  topic({ id: 'b2_diy', name: 'Tools & Home Repairs', level: 'b2', desc: 'Mending, drilling and calling the plumber: Schraube, Dübel, undicht, bohren, Klempner.', scenario: { ru: 'у меня на кухне течёт кран. Ты сантехник: спрашиваешь по телефону, что случилось, и говоришь, что делать до твоего приезда.', en: 'My kitchen tap is leaking. You are the plumber: ask me on the phone what has happened and tell me what to do until you arrive.' } });
  GT.register({ tab: 'words', topic: 'b2_diy', items: [
    N('w10-schraube', 'die', 'Schraube', 'die Schrauben', 'B2', 'винт, шуруп', 'screw', [
      ex('Am Ende bleiben immer zwei [[Schrauben]] übrig.', 'В конце всегда остаются два лишних винта.', 'There are always two screws left over at the end.'),
      ex('Die [[Schraube]] sitzt so fest, dass ich sie nicht herausbekomme.', 'Шуруп сидит так крепко, что я не могу его вытащить.', 'The screw is so tight that I can’t get it out.')
    ], [['eine Schraube anziehen', 'затянуть винт', 'to tighten a screw'], ['eine Schraube lösen', 'ослабить винт', 'to loosen a screw'], ['eine lockere Schraube', 'разболтавшийся винт', 'a loose screw']]),
    N('w10-schraubenzieher', 'der', 'Schraubenzieher', 'die Schraubenzieher', 'B2', 'отвёртка', 'screwdriver', [
      ex('Mit dem falschen [[Schraubenzieher]] machst du die Schraube kaputt.', 'Не той отвёрткой ты сорвёшь винт.', 'You’ll ruin the screw with the wrong screwdriver.'),
      ex('Hat jemand den kleinen [[Schraubenzieher]] gesehen?', 'Кто-нибудь видел маленькую отвёртку?', 'Has anyone seen the little screwdriver?')
    ], [['ein passender Schraubenzieher', 'подходящая отвёртка', 'a screwdriver that fits'], ['mit dem Schraubenzieher festdrehen', 'затянуть отвёрткой', 'to tighten with a screwdriver'], ['ein Satz Schraubenzieher', 'набор отвёрток', 'a set of screwdrivers']]),
    N('w10-zange', 'die', 'Zange', 'die Zangen', 'B1', 'клещи, плоскогубцы', 'pliers', [
      ex('Halt den Nagel mit der [[Zange]], dann triffst du deinen Finger nicht.', 'Держи гвоздь плоскогубцами, тогда не попадёшь по пальцу.', 'Hold the nail with the pliers, then you won’t hit your finger.'),
      ex('Den krummen Nagel zieht man am besten mit einer [[Zange]] heraus.', 'Кривой гвоздь лучше всего вытащить клещами.', 'The best way to pull out the bent nail is with pliers.')
    ], [['mit der Zange greifen', 'ухватить плоскогубцами', 'to grip with pliers'], ['jemanden in die Zange nehmen', 'взять кого-либо в оборот', 'to put the squeeze on somebody'], ['den Draht mit der Zange biegen', 'согнуть проволоку плоскогубцами', 'to bend the wire with pliers']]),
    N('w10-saege', 'die', 'Säge', 'die Sägen', 'B2', 'пила', 'saw', [
      ex('Die [[Säge]] ist stumpf, damit schaffst du höchstens Butter.', 'Пила тупая, ею разве что масло резать.', 'The saw is blunt; you’ll get through butter with it at most.'),
      ex('Der Nachbar hat sonntags um acht die elektrische [[Säge]] angeworfen.', 'В воскресенье в восемь утра сосед включил электропилу.', 'The neighbour started up his electric saw at eight on a Sunday.')
    ], [['eine scharfe Säge', 'острая пила', 'a sharp saw'], ['zur Säge greifen', 'взяться за пилу', 'to reach for the saw'], ['eine elektrische Säge', 'электропила', 'an electric saw']]),
    V('w10-saegen', 'sägen', ['sägt', 'sägte', 'hat gesägt'], 'B2', 'пилить', 'to saw', [
      ex('Miss zweimal, bevor du [[sägst]].', 'Дважды отмерь, прежде чем пилить.', 'Measure twice before you saw.'),
      ex('Wir haben den alten Schrank in kleine Stücke [[gesägt]].', 'Мы распилили старый шкаф на мелкие части.', 'We sawed the old wardrobe into small pieces.')
    ], [['ein Brett in der Mitte durchsägen', 'распилить доску посередине', 'to saw a plank in half'], ['Holz sägen', 'пилить дрова', 'to saw wood'], ['an jemandes Stuhl sägen', 'подсиживать кого-либо', 'to try to take somebody’s job']]),
    V('w10-bohren', 'bohren', ['bohrt', 'bohrte', 'hat gebohrt'], 'B2', 'сверлить', 'to drill', [
      ex('Vorsicht, hier darfst du nicht [[bohren]], da läuft eine Leitung.', 'Осторожно, здесь сверлить нельзя: там проходит провод.', 'Careful, you mustn’t drill here, there’s a cable behind it.'),
      ex('Seit acht Uhr wird über mir [[gebohrt]].', 'С восьми часов надо мной сверлят.', 'They’ve been drilling above me since eight o’clock.')
    ], [['ein Loch bohren', 'просверлить отверстие', 'to drill a hole'], ['in der Nase bohren', 'ковырять в носу', 'to pick one’s nose'], ['nach Öl bohren', 'бурить в поисках нефти', 'to drill for oil']]),
    N('w10-akkuschrauber', 'der', 'Akkuschrauber', 'die Akkuschrauber', 'B2', 'шуруповёрт', 'cordless screwdriver, cordless drill', [
      ex('Mit dem [[Akkuschrauber]] steht das Regal in zehn Minuten.', 'С шуруповёртом стеллаж соберётся за десять минут.', 'With a cordless screwdriver the shelves will be up in ten minutes.'),
      ex('Bevor wir anfangen: Ist der [[Akkuschrauber]] geladen?', 'Прежде чем начнём: шуруповёрт заряжен?', 'Before we start: is the cordless drill charged?')
    ], [['den Akkuschrauber aufladen', 'зарядить шуруповёрт', 'to charge the cordless drill'], ['sich einen Akkuschrauber leihen', 'одолжить шуруповёрт', 'to borrow a cordless drill'], ['mit dem Akkuschrauber arbeiten', 'работать шуруповёртом', 'to work with a cordless drill']]),
    N('w10-duebel', 'der', 'Dübel', 'die Dübel', 'B2', 'дюбель', 'wall plug', [
      ex('Ohne [[Dübel]] fällt dir das Regal auf den Kopf.', 'Без дюбелей полка упадёт тебе на голову.', 'Without wall plugs the shelf will fall on your head.'),
      ex('Für Gipskartonwände brauchst du besondere [[Dübel]].', 'Для гипсокартонных стен нужны специальные дюбели.', 'You need special wall plugs for plasterboard.')
    ], [['einen Dübel in die Wand stecken', 'вставить дюбель в стену', 'to put a plug in the wall'], ['der passende Dübel', 'подходящий дюбель', 'the right wall plug'], ['der Dübel hält nicht', 'дюбель не держится', 'the wall plug doesn’t hold']]),
    N('w10-schraubenschluessel', 'der', 'Schraubenschlüssel', 'die Schraubenschlüssel', 'B2', 'гаечный ключ', 'spanner, wrench', [
      ex('Mit diesem [[Schraubenschlüssel]] kommst du nicht an die Mutter ran.', 'Этим ключом ты до гайки не доберёшься.', 'You can’t get at the nut with this spanner.'),
      ex('Im Kofferraum liegt immer ein [[Schraubenschlüssel]].', 'В багажнике всегда лежит гаечный ключ.', 'There’s always a spanner in the boot.')
    ], [['ein verstellbarer Schraubenschlüssel', 'разводной ключ', 'an adjustable spanner'], ['mit dem Schraubenschlüssel lösen', 'открутить гаечным ключом', 'to undo with a spanner'], ['der passende Schraubenschlüssel', 'подходящий гаечный ключ', 'the right spanner']]),
    N('w10-zollstock', 'der', 'Zollstock', 'die Zollstöcke', 'B2', 'складной метр', 'folding rule', [
      ex('Ohne [[Zollstock]] gehe ich in kein Möbelhaus.', 'Без складного метра я в мебельный не хожу.', 'I never go to a furniture shop without a folding rule.'),
      ex('Er klappte den [[Zollstock]] auf und schüttelte den Kopf.', 'Он разложил складной метр и покачал головой.', 'He unfolded the rule and shook his head.')
    ], [['mit dem Zollstock messen', 'измерить складным метром', 'to measure with a folding rule'], ['den Zollstock aufklappen', 'разложить складной метр', 'to unfold the rule'], ['den Zollstock anlegen', 'приложить складной метр', 'to hold the rule against something']]),
    N('w10-pinsel', 'der', 'Pinsel', 'die Pinsel', 'B2', 'кисть', 'brush, paintbrush', [
      ex('Die Ecken streicht man mit einem dünnen [[Pinsel]].', 'Углы красят тонкой кистью.', 'You paint the corners with a thin brush.'),
      ex('Wasch den [[Pinsel]] sofort aus, sonst kannst du ihn wegwerfen.', 'Сразу промой кисть, иначе её можно выбрасывать.', 'Wash the brush out straight away or you can throw it away.')
    ], [['den Pinsel auswaschen', 'промыть кисть', 'to wash out the brush'], ['ein feiner Pinsel', 'тонкая кисть', 'a fine brush'], ['die Farbe mit dem Pinsel auftragen', 'наносить краску кистью', 'to apply the paint with a brush']]),
    N('w10-lack', 'der', 'Lack', 'die Lacke', 'B2', 'лак; эмаль, краска (на машине)', 'varnish, gloss paint; paintwork', [
      ex('Der [[Lack]] muss über Nacht trocknen.', 'Лак должен сохнуть до утра.', 'The varnish has to dry overnight.'),
      ex('Der Ast hat einen Kratzer im [[Lack]] hinterlassen.', 'Ветка оставила царапину на краске.', 'The branch left a scratch in the paintwork.')
    ], [['den Lack auftragen', 'нанести лак', 'to apply the varnish'], ['ein Kratzer im Lack', 'царапина на краске', 'a scratch in the paintwork'], ['der Lack ist ab', 'блеск уже не тот (перен.)', 'its best days are over (figurative)']]),
    V('w10-abschleifen', 'abschleifen', ['schleift ab', 'schliff ab', 'hat abgeschliffen'], 'B2', 'зашкурить, отшлифовать', 'to sand down', [
      ex('Bevor du den Tisch lackierst, musst du ihn [[abschleifen]].', 'Прежде чем лакировать стол, его надо зашкурить.', 'Before you varnish the table you have to sand it down.'),
      ex('Wir haben die alten Dielen selbst [[abgeschliffen]] und geölt.', 'Мы сами отшлифовали и промаслили старые половицы.', 'We sanded down and oiled the old floorboards ourselves.')
    ], [['den Boden abschleifen', 'отциклевать пол', 'to sand the floor'], ['die alte Farbe abschleifen', 'снять старую краску шкуркой', 'to sand off the old paint'], ['leicht abschleifen', 'слегка зашкурить', 'to sand lightly']]),
    N('w10-gips', 'der', 'Gips', 'die Gipse', 'B2', 'гипс', 'plaster; plaster cast', [
      ex('Die Löcher habe ich mit [[Gips]] gefüllt und überstrichen.', 'Дырки я заделал гипсом и закрасил.', 'I filled the holes with plaster and painted over them.'),
      ex('Sie hat den Arm sechs Wochen im [[Gips]].', 'Ей шесть недель ходить с рукой в гипсе.', 'She’ll have her arm in plaster for six weeks.')
    ], [['den Gips anrühren', 'развести гипс', 'to mix the plaster'], ['ein Loch mit Gips füllen', 'заделать дыру гипсом', 'to fill a hole with plaster'], ['ein Bein in Gips', 'нога в гипсе', 'a leg in plaster']]),
    N('w10-tapete', 'die', 'Tapete', 'die Tapeten', 'B2', 'обои', 'wallpaper', [
      ex('Unter der [[Tapete]] kam noch eine [[Tapete]] zum Vorschein.', 'Под обоями обнаружились ещё одни обои.', 'Under the wallpaper there was yet more wallpaper.'),
      ex('Die gestreifte [[Tapete]] macht das Zimmer höher.', 'Полосатые обои делают комнату выше.', 'The striped wallpaper makes the room look higher.')
    ], [['die alte Tapete abreißen', 'ободрать старые обои', 'to tear off the old wallpaper'], ['eine Rolle Tapete', 'рулон обоев', 'a roll of wallpaper'], ['ein Muster auf der Tapete', 'узор на обоях', 'a pattern on the wallpaper']]),
    V('w10-tapezieren', 'tapezieren', ['tapeziert', 'tapezierte', 'hat tapeziert'], 'B2', 'клеить обои', 'to wallpaper', [
      ex('Zu zweit [[tapeziert]] man schneller, streitet aber auch mehr.', 'Вдвоём клеить обои быстрее, но и ссор больше.', 'Two people wallpaper faster but also argue more.'),
      ex('Den Flur müssen wir neu [[tapezieren]].', 'Коридор надо переклеить.', 'We need to repaper the hall.')
    ], [['die Wände tapezieren', 'оклеить стены обоями', 'to wallpaper the walls'], ['neu tapezieren', 'заново оклеить обоями', 'to repaper'], ['das Schlafzimmer tapezieren', 'клеить обои в спальне', 'to wallpaper the bedroom']]),
    N('w10-kleber', 'der', 'Kleber', 'die Kleber', 'B2', 'клей', 'glue, adhesive', [
      ex('Dieser [[Kleber]] hält alles, auch meine Finger.', 'Этот клей держит всё, включая мои пальцы.', 'This glue sticks everything, including my fingers.'),
      ex('Der [[Kleber]] braucht zwölf Stunden, bis er fest ist.', 'Клею нужно двенадцать часов, чтобы схватиться.', 'The glue needs twelve hours to set.')
    ], [['den Kleber auftragen', 'нанести клей', 'to apply the glue'], ['eine Tube Kleber', 'тюбик клея', 'a tube of glue'], ['den Kleber trocknen lassen', 'дать клею высохнуть', 'to let the glue dry']]),
    N('w10-klebeband', 'das', 'Klebeband', 'die Klebebänder', 'B2', 'клейкая лента, скотч', 'adhesive tape', [
      ex('Vor dem Streichen kleben wir die Ränder mit [[Klebeband]] ab.', 'Перед покраской мы заклеим края лентой.', 'Before painting we’ll mask the edges with tape.'),
      ex('Sein Auto wird nur noch von [[Klebeband]] zusammengehalten.', 'Его машина держится уже только на скотче.', 'His car is held together by nothing but tape.')
    ], [['mit Klebeband befestigen', 'закрепить скотчем', 'to fasten with tape'], ['eine Rolle Klebeband', 'рулон скотча', 'a roll of tape'], ['das Klebeband abziehen', 'снять клейкую ленту', 'to peel off the tape']]),
    N('w10-brett', 'das', 'Brett', 'die Bretter', 'B2', 'доска, полка', 'board, plank, shelf', [
      ex('Ein [[Brett]] und zwei Haken, fertig ist die Garderobe.', 'Доска и два крючка — вот и вешалка.', 'A board and two hooks, and there’s your coat rack.'),
      ex('Das [[Brett]] ist zwei Zentimeter zu lang.', 'Доска на два сантиметра длиннее, чем нужно.', 'The board is two centimetres too long.')
    ], [['ein Brett zersägen', 'распилить доску', 'to saw up a board'], ['ein Brett vor dem Kopf haben', 'не соображать (разг.)', 'to be slow on the uptake'], ['das Schwarze Brett', 'доска объявлений', 'the noticeboard']]),
    N('w10-fliese', 'die', 'Fliese', 'die Fliesen', 'B2', 'плитка', 'tile', [
      ex('Eine [[Fliese]] im Bad hat einen Riss.', 'Одна плитка в ванной треснула.', 'One tile in the bathroom has a crack in it.'),
      ex('Auf nassen [[Fliesen]] rutscht man leicht aus.', 'На мокрой плитке легко поскользнуться.', 'It’s easy to slip on wet tiles.')
    ], [['Fliesen verlegen', 'класть плитку', 'to lay tiles'], ['eine Fliese austauschen', 'заменить плитку', 'to replace a tile'], ['kalte Fliesen', 'холодная плитка', 'cold tiles']]),
    N('w10-fuge', 'die', 'Fuge', 'die Fugen', 'B2', 'шов (между плитками); фуга', 'joint, gap (between tiles); fugue', [
      ex('Der Schimmel sitzt in den [[Fugen]] der Dusche.', 'Плесень сидит в швах между плиткой в душе.', 'The mould is in the joints between the shower tiles.'),
      ex('Die [[Fugen]] putzt man am besten mit einer alten Zahnbürste.', 'Швы лучше всего чистить старой зубной щёткой.', 'The best way to clean the grouting is with an old toothbrush.')
    ], [['die Fugen abdichten', 'заделать швы', 'to seal the joints'], ['aus den Fugen geraten', 'пойти вразнос', 'to come apart at the seams'], ['eine Fuge von Bach', 'фуга Баха', 'a fugue by Bach']]),
    N('w10-dichtung', 'die', 'Dichtung', 'die Dichtungen', 'B2', 'прокладка, уплотнитель; поэзия', 'seal, washer; poetry', [
      ex('Der Hahn tropft, weil die [[Dichtung]] porös ist.', 'Кран капает, потому что прокладка износилась.', 'The tap is dripping because the washer has perished.'),
      ex('Eine neue [[Dichtung]] kostet fünfzig Cent, der Klempner achtzig Euro.', 'Новая прокладка стоит пятьдесят центов, а сантехник — восемьдесят евро.', 'A new washer costs fifty cents, the plumber eighty euros.')
    ], [['die Dichtung wechseln', 'сменить прокладку', 'to change the washer'], ['eine poröse Dichtung', 'износившаяся прокладка', 'a perished seal'], ['die deutsche Dichtung', 'немецкая поэзия', 'German poetry']]),
    W('w10-undicht', 'adj', 'undicht', 'B2', 'негерметичный, протекающий', 'leaky, not tight', [
      ex('Das Dach ist [[undicht]], bei Regen stellen wir Eimer auf.', 'Крыша течёт, в дождь мы расставляем вёдра.', 'The roof leaks; when it rains we put out buckets.'),
      ex('Durch die [[undichten]] Fenster zieht es im Winter.', 'Зимой из неплотных окон дует.', 'In winter there’s a draught from the windows that don’t close tightly.')
    ], [['ein undichtes Rohr', 'протекающая труба', 'a leaky pipe'], ['eine undichte Stelle', 'место протечки', 'a leak'], ['undicht werden', 'начать протекать', 'to start to leak']]),
    N('w10-wasserhahn', 'der', 'Wasserhahn', 'die Wasserhähne', 'B2', 'водопроводный кран', 'tap', [
      ex('Der [[Wasserhahn]] tropft die ganze Nacht.', 'Кран капает всю ночь.', 'The tap drips all night.'),
      ex('Dreh den [[Wasserhahn]] zu, während du dir die Zähne putzt.', 'Закрывай кран, пока чистишь зубы.', 'Turn off the tap while you’re brushing your teeth.')
    ], [['den Wasserhahn aufdrehen', 'открыть кран', 'to turn on the tap'], ['den Wasserhahn zudrehen', 'закрыть кран', 'to turn off the tap'], ['ein tropfender Wasserhahn', 'капающий кран', 'a dripping tap']]),
    N('w10-rohr', 'das', 'Rohr', 'die Rohre', 'B2', 'труба', 'pipe', [
      ex('Die [[Rohre]] im Haus sind älter als meine Oma.', 'Трубы в доме старше моей бабушки.', 'The pipes in the house are older than my grandma.'),
      ex('In der kalten Nacht ist ein [[Rohr]] geplatzt.', 'В холодную ночь лопнула труба.', 'A pipe burst during the cold night.')
    ], [['ein verstopftes Rohr', 'забитая труба', 'a blocked pipe'], ['ein Rohr platzt', 'труба лопается', 'a pipe bursts'], ['Rohre verlegen', 'прокладывать трубы', 'to lay pipes']]),
    N('w10-abfluss', 'der', 'Abfluss', 'die Abflüsse', 'B2', 'слив, сток', 'drain, plughole', [
      ex('Der [[Abfluss]] in der Dusche ist schon wieder verstopft.', 'Слив в душе опять забился.', 'The shower drain is blocked again.'),
      ex('Mein Ring ist in den [[Abfluss]] gefallen!', 'Моё кольцо упало в слив!', 'My ring has fallen down the plughole!')
    ], [['den Abfluss reinigen', 'прочистить слив', 'to clean the drain'], ['ein verstopfter Abfluss', 'забитый слив', 'a blocked drain'], ['in den Abfluss gießen', 'вылить в раковину', 'to pour down the drain']]),
    V('w10-entlueften', 'entlüften', ['entlüftet', 'entlüftete', 'hat entlüftet'], 'B2', 'спускать воздух, проветривать', 'to bleed; to ventilate', [
      ex('Wenn die Heizung gluckert, muss man sie [[entlüften]].', 'Если батарея булькает, из неё надо спустить воздух.', 'If the radiator gurgles, it needs bleeding.'),
      ex('Das Bad hat kein Fenster und wird elektrisch [[entlüftet]].', 'В ванной нет окна, она проветривается вентилятором.', 'The bathroom has no window and is ventilated by an extractor fan.')
    ], [['die Heizung entlüften', 'спустить воздух из системы отопления', 'to bleed the heating system'], ['den Heizkörper entlüften', 'спустить воздух из радиатора', 'to bleed the radiator'], ['die Bremsen entlüften', 'прокачать тормоза', 'to bleed the brakes']]),
    N('w10-kabel', 'das', 'Kabel', 'die Kabel', 'B1', 'кабель, провод', 'cable, wire', [
      ex('Hinter dem Schreibtisch herrscht ein Chaos aus [[Kabeln]].', 'За столом хаос из проводов.', 'There’s a tangle of cables behind the desk.'),
      ex('Fass das [[Kabel]] nicht an, da ist Strom drauf!', 'Не трогай провод, он под напряжением!', 'Don’t touch the cable, it’s live!')
    ], [['ein Kabel verlegen', 'проложить кабель', 'to lay a cable'], ['über ein Kabel stolpern', 'споткнуться о провод', 'to trip over a cable'], ['ein defektes Kabel', 'неисправный кабель', 'a faulty cable']]),
    N('w10-verlaengerungskabel', 'das', 'Verlängerungskabel', 'die Verlängerungskabel', 'B2', 'удлинитель', 'extension lead', [
      ex('Die Steckdose ist zu weit weg, wir brauchen ein [[Verlängerungskabel]].', 'Розетка слишком далеко, нужен удлинитель.', 'The socket is too far away; we need an extension lead.'),
      ex('Stolper nicht über das [[Verlängerungskabel]]!', 'Не споткнись об удлинитель!', 'Don’t trip over the extension lead!')
    ], [['ein Verlängerungskabel anschließen', 'подключить удлинитель', 'to plug in an extension lead'], ['ein langes Verlängerungskabel', 'длинный удлинитель', 'a long extension lead'], ['das Verlängerungskabel aufrollen', 'смотать удлинитель', 'to roll up the extension lead']]),
    N('w10-kurzschluss', 'der', 'Kurzschluss', 'die Kurzschlüsse', 'B2', 'короткое замыкание', 'short circuit', [
      ex('Der alte Toaster hat einen [[Kurzschluss]] verursacht.', 'Старый тостер вызвал короткое замыкание.', 'The old toaster caused a short circuit.'),
      ex('Nach dem [[Kurzschluss]] war es im ganzen Haus dunkel.', 'После короткого замыкания во всём доме стало темно.', 'After the short circuit the whole house was dark.')
    ], [['einen Kurzschluss verursachen', 'вызвать короткое замыкание', 'to cause a short circuit'], ['ein Kurzschluss in der Leitung', 'короткое замыкание в проводке', 'a short circuit in the wiring'], ['ein Brand durch Kurzschluss', 'пожар из-за короткого замыкания', 'a fire caused by a short circuit']]),
    N('w10-gluehbirne', 'die', 'Glühbirne', 'die Glühbirnen', 'B2', 'лампочка', 'light bulb', [
      ex('Wie viele Leute braucht man, um eine [[Glühbirne]] zu wechseln?', 'Сколько человек нужно, чтобы поменять лампочку?', 'How many people does it take to change a light bulb?'),
      ex('Die [[Glühbirne]] im Keller ist durchgebrannt.', 'Лампочка в подвале перегорела.', 'The bulb in the cellar has blown.')
    ], [['eine Glühbirne einschrauben', 'вкрутить лампочку', 'to screw in a light bulb'], ['eine durchgebrannte Glühbirne', 'перегоревшая лампочка', 'a blown bulb'], ['eine nackte Glühbirne', 'голая лампочка', 'a bare light bulb']]),
    N('w10-klempner', 'der', 'Klempner', 'die Klempner', 'B2', 'сантехник', 'plumber', [
      ex('Der [[Klempner]] kommt irgendwann zwischen acht und sechzehn Uhr.', 'Сантехник придёт где-то между восемью и шестнадцатью часами.', 'The plumber will come some time between eight and four.'),
      ex('Ohne [[Klempner]] wird das nichts, hier steht alles unter Wasser.', 'Без сантехника не справиться, тут всё залито.', 'We can’t do this without a plumber; everything’s under water here.')
    ], [['den Klempner rufen', 'вызвать сантехника', 'to call the plumber'], ['auf den Klempner warten', 'ждать сантехника', 'to wait for the plumber'], ['die Rechnung vom Klempner', 'счёт от сантехника', 'the plumber’s bill']]),
    N('w10-elektriker', 'der', 'Elektriker', 'die Elektriker', 'B2', 'электрик', 'electrician', [
      ex('An die Leitungen lasse ich nur einen [[Elektriker]].', 'К проводке я подпускаю только электрика.', 'I only let an electrician touch the wiring.'),
      ex('Der [[Elektriker]] hat den Fehler in fünf Minuten gefunden.', 'Электрик нашёл неисправность за пять минут.', 'The electrician found the fault in five minutes.')
    ], [['den Elektriker kommen lassen', 'вызвать электрика', 'to have the electrician come'], ['ein gelernter Elektriker', 'дипломированный электрик', 'a qualified electrician'], ['als Elektriker arbeiten', 'работать электриком', 'to work as an electrician']]),
    N('w10-tischler', 'der', 'Tischler', 'die Tischler', 'B2', 'столяр', 'joiner, carpenter', [
      ex('Den Tisch hat uns ein [[Tischler]] aus dem Dorf gebaut.', 'Стол нам сделал столяр из деревни.', 'A joiner from the village built the table for us.'),
      ex('Ein guter [[Tischler]] erkennt das Holz am Geruch.', 'Хороший столяр узнаёт дерево по запаху.', 'A good joiner can tell the wood by its smell.')
    ], [['eine Lehre als Tischler', 'обучение на столяра', 'an apprenticeship as a joiner'], ['Möbel vom Tischler', 'мебель от столяра', 'furniture made by a joiner'], ['etwas beim Tischler bestellen', 'заказать что-либо у столяра', 'to order something from a joiner']]),
    N('w10-ersatzteil', 'das', 'Ersatzteil', 'die Ersatzteile', 'B2', 'запчасть', 'spare part', [
      ex('Für diese Waschmaschine gibt es keine [[Ersatzteile]] mehr.', 'Для этой стиральной машины запчастей больше нет.', 'There are no more spare parts for this washing machine.'),
      ex('Das [[Ersatzteil]] kostet mehr als ein neues Gerät.', 'Запчасть стоит дороже нового прибора.', 'The spare part costs more than a new machine.')
    ], [['ein Ersatzteil bestellen', 'заказать запчасть', 'to order a spare part'], ['auf ein Ersatzteil warten', 'ждать запчасть', 'to wait for a spare part'], ['Ersatzteile auf Lager haben', 'иметь запчасти на складе', 'to have spare parts in stock']]),
    V('w10-montieren', 'montieren', ['montiert', 'montierte', 'hat montiert'], 'B2', 'устанавливать, собирать', 'to install, to fit', [
      ex('Die Lampe ist gekauft, aber noch nicht [[montiert]].', 'Лампа куплена, но ещё не установлена.', 'The lamp has been bought but not fitted yet.'),
      ex('Zwei Männer haben die Küche an einem Tag [[montiert]].', 'Двое мужчин собрали кухню за день.', 'Two men installed the kitchen in a day.')
    ], [['ein Regal montieren', 'повесить полку', 'to put up a shelf'], ['an der Wand montieren', 'закрепить на стене', 'to mount on the wall'], ['fertig montiert', 'в собранном виде', 'fully assembled']]),
    V('w10-festschrauben', 'festschrauben', ['schraubt fest', 'schraubte fest', 'hat festgeschraubt'], 'B2', 'привинтить, прикрутить', 'to screw tight, to screw down', [
      ex('Der Schrank muss an der Wand [[festgeschraubt]] werden.', 'Шкаф нужно прикрутить к стене.', 'The cupboard has to be screwed to the wall.'),
      ex('[[Schraub]] die Beine erst am Schluss richtig [[fest]].', 'Ножки затяни как следует только в конце.', 'Don’t screw the legs on tight until the end.')
    ], [['die Räder festschrauben', 'прикрутить колёса', 'to screw the wheels on tight'], ['an der Wand festschrauben', 'прикрутить к стене', 'to screw to the wall'], ['den Griff festschrauben', 'прикрутить ручку', 'to screw on the handle']]),
    V('w10-wackeln', 'wackeln', ['wackelt', 'wackelte', 'hat gewackelt'], 'B2', 'шататься, качаться', 'to wobble', [
      ex('Der Tisch [[wackelt]], leg mal einen Bierdeckel unter.', 'Стол шатается, подложи подставку под ножку.', 'The table’s wobbling; put a beer mat under it.'),
      ex('Bei mir [[wackelt]] ein Zahn.', 'У меня шатается зуб.', 'I’ve got a loose tooth.')
    ], [['der Stuhl wackelt', 'стул шатается', 'the chair wobbles'], ['mit den Ohren wackeln', 'шевелить ушами', 'to wiggle one’s ears'], ['mit dem Kopf wackeln', 'качать головой', 'to waggle one’s head']]),
    V('w10-klemmen', 'klemmen', ['klemmt', 'klemmte', 'hat geklemmt'], 'B2', 'заедать; зажать', 'to jam, to be stuck; to wedge', [
      ex('Die Schublade [[klemmt]], du musst sie etwas anheben.', 'Ящик заедает, его надо чуть приподнять.', 'The drawer is stuck; you have to lift it a little.'),
      ex('Er [[klemmte]] sich die Zeitung unter den Arm und ging.', 'Он сунул газету под мышку и ушёл.', 'He tucked the newspaper under his arm and left.')
    ], [['die Tür klemmt', 'дверь заедает', 'the door is jammed'], ['sich den Finger klemmen', 'прищемить палец', 'to trap one’s finger'], ['unter den Arm klemmen', 'зажать под мышкой', 'to tuck under one’s arm']]),
    V('w10-quietschen', 'quietschen', ['quietscht', 'quietschte', 'hat gequietscht'], 'B2', 'скрипеть, визжать', 'to squeak, to squeal', [
      ex('Die Tür [[quietscht]] so laut, dass man nie heimlich nach Hause kommt.', 'Дверь скрипит так громко, что незаметно домой не вернёшься.', 'The door squeaks so loudly that you can never sneak home.'),
      ex('Mit [[quietschenden]] Reifen fuhr er los.', 'Взвизгнув шинами, он рванул с места.', 'He drove off with screeching tyres.')
    ], [['die Bremsen quietschen', 'тормоза визжат', 'the brakes are squealing'], ['ein quietschendes Bett', 'скрипучая кровать', 'a squeaky bed'], ['vor Vergnügen quietschen', 'визжать от удовольствия', 'to squeal with delight']]),
    V('w10-oelen', 'ölen', ['ölt', 'ölte', 'hat geölt'], 'B2', 'смазывать маслом', 'to oil', [
      ex('[[Öl]] mal die Kette, dann fährt sich das Rad viel leichter.', 'Смажь цепь, и велосипед поедет намного легче.', 'Oil the chain, and the bike will be much easier to ride.'),
      ex('Seit ich das Scharnier [[geölt]] habe, ist Ruhe.', 'С тех пор как я смазал петлю, стало тихо.', 'Since I oiled the hinge there’s been peace and quiet.')
    ], [['die Kette ölen', 'смазать цепь', 'to oil the chain'], ['wie geölt laufen', 'идти как по маслу', 'to go like clockwork'], ['das Schloss ölen', 'смазать замок', 'to oil the lock']]),
    W('w10-rostig', 'adj', 'rostig', 'B2', 'ржавый', 'rusty', [
      ex('An einem [[rostigen]] Nagel kann man sich böse verletzen.', 'О ржавый гвоздь можно серьёзно пораниться.', 'You can hurt yourself badly on a rusty nail.'),
      ex('Das Fahrrad stand den Winter über draußen und ist ganz [[rostig]].', 'Велосипед всю зиму простоял на улице и весь заржавел.', 'The bike was outside all winter and is completely rusty.')
    ], [['ein rostiger Nagel', 'ржавый гвоздь', 'a rusty nail'], ['rostig werden', 'ржаветь', 'to go rusty'], ['eine rostige Stimme', 'скрипучий голос', 'a rusty voice']]),
    N('w10-haken', 'der', 'Haken', 'die Haken', 'B2', 'крючок; загвоздка', 'hook; catch', [
      ex('Häng den Mantel einfach an den [[Haken]].', 'Просто повесь пальто на крючок.', 'Just hang the coat on the hook.'),
      ex('Das Angebot ist gut, aber wo ist der [[Haken]]?', 'Предложение хорошее, но в чём подвох?', 'It’s a good offer, but what’s the catch?')
    ], [['ein Haken an der Wand', 'крючок на стене', 'a hook on the wall'], ['die Sache hat einen Haken', 'тут есть подвох', 'there’s a catch'], ['an den Haken hängen', 'повесить на крючок', 'to hang on the hook']]),
    N('w10-heimwerker', 'der', 'Heimwerker', 'die Heimwerker', 'B2', 'домашний мастер', 'DIY enthusiast', [
      ex('Mein Vater ist ein begeisterter, aber gefährlicher [[Heimwerker]].', 'Мой отец — увлечённый, но опасный домашний мастер.', 'My father is a keen but dangerous DIY enthusiast.'),
      ex('Der Kurs richtet sich an [[Heimwerker]] ohne Erfahrung.', 'Курс рассчитан на домашних мастеров без опыта.', 'The course is aimed at DIY beginners.')
    ], [['ein geschickter Heimwerker', 'умелый домашний мастер', 'a skilled DIYer'], ['Tipps für Heimwerker', 'советы для домашних мастеров', 'tips for DIYers'], ['ein leidenschaftlicher Heimwerker', 'страстный любитель мастерить', 'a passionate DIYer']]),
    N('w10-baumarkt', 'der', 'Baumarkt', 'die Baumärkte', 'B2', 'строительный магазин', 'DIY store', [
      ex('Ich wollte nur eine Schraube kaufen und war zwei Stunden im [[Baumarkt]].', 'Я хотел купить один винт и провёл в строительном два часа.', 'I only wanted to buy a screw and spent two hours in the DIY store.'),
      ex('Der [[Baumarkt]] verleiht auch Werkzeug.', 'Строительный магазин и инструменты даёт напрокат.', 'The DIY store also hires out tools.')
    ], [['zum Baumarkt fahren', 'съездить в строительный магазин', 'to drive to the DIY store'], ['im Baumarkt kaufen', 'купить в строительном магазине', 'to buy at the DIY store'], ['ein Regal aus dem Baumarkt', 'стеллаж из строительного магазина', 'a shelf unit from the DIY store']]),
    V('w10-reparieren', 'reparieren', ['repariert', 'reparierte', 'hat repariert'], 'B1', 'чинить, ремонтировать', 'to repair', [
      ex('Lohnt es sich, den Drucker noch zu [[reparieren]]?', 'Есть ли ещё смысл чинить принтер?', 'Is it still worth repairing the printer?'),
      ex('Er hat die Uhr so gründlich [[repariert]], dass sie jetzt rückwärts geht.', 'Он так основательно починил часы, что теперь они идут назад.', 'He repaired the clock so thoroughly that it now runs backwards.')
    ], [['ein Fahrrad reparieren', 'чинить велосипед', 'to repair a bike'], ['etwas reparieren lassen', 'отдать что-либо в ремонт', 'to have something repaired'], ['notdürftig reparieren', 'починить на скорую руку', 'to patch up']]),
    V('w10-austauschen', 'austauschen', ['tauscht aus', 'tauschte aus', 'hat ausgetauscht'], 'B2', 'заменить; обмениваться', 'to replace; to exchange', [
      ex('Die Batterie lässt sich leider nicht [[austauschen]].', 'Батарейку, к сожалению, не заменить.', 'Unfortunately the battery can’t be replaced.'),
      ex('Wir haben unsere Nummern [[ausgetauscht]].', 'Мы обменялись номерами.', 'We exchanged numbers.')
    ], [['ein kaputtes Teil austauschen', 'заменить сломанную деталь', 'to replace a broken part'], ['Erfahrungen austauschen', 'обмениваться опытом', 'to exchange experiences'], ['das Schloss austauschen', 'сменить замок', 'to change the lock']]),
    V('w10-ausbessern', 'ausbessern', ['bessert aus', 'besserte aus', 'hat ausgebessert'], 'B2', 'подправить, починить (мелкое)', 'to touch up, to mend', [
      ex('Vor der Übergabe müssen wir noch ein paar Stellen an der Wand [[ausbessern]].', 'До сдачи квартиры надо ещё подправить пару мест на стене.', 'Before we hand over the flat we have to touch up a few spots on the wall.'),
      ex('Der Zaun wurde immer wieder [[ausgebessert]], nie ersetzt.', 'Забор всё время подлатывали, но так и не заменили.', 'The fence was mended again and again but never replaced.')
    ], [['kleine Schäden ausbessern', 'устранить мелкие повреждения', 'to repair minor damage'], ['den Putz ausbessern', 'подправить штукатурку', 'to patch the plaster'], ['die Straße ausbessern', 'латать дорогу', 'to patch the road']]),
    N('w10-eimer', 'der', 'Eimer', 'die Eimer', 'B2', 'ведро', 'bucket', [
      ex('Stell schnell einen [[Eimer]] unter das Loch!', 'Быстро подставь ведро под дыру!', 'Quick, put a bucket under the hole!'),
      ex('Der neue Fernseher ist schon wieder im [[Eimer]].', 'Новый телевизор опять накрылся.', 'The new telly is bust again.')
    ], [['ein Eimer Wasser', 'ведро воды', 'a bucket of water'], ['ein Eimer Farbe', 'ведро краски', 'a bucket of paint'], ['im Eimer sein', 'накрыться (разг.)', 'to be bust (informal)']]),
    N('w10-pfusch', 'der', 'Pfusch', '', 'B2', 'халтура', 'botched job, shoddy work', [
      ex('Das ist kein Handwerk, das ist [[Pfusch]].', 'Это не работа мастера, а халтура.', 'That’s not craftsmanship, that’s a botched job.'),
      ex('Den [[Pfusch]] am Bau hat man erst nach Jahren bemerkt.', 'Строительную халтуру заметили только спустя годы.', 'The shoddy building work wasn’t noticed until years later.')
    ], [['Pfusch am Bau', 'халтура на стройке', 'shoddy building work'], ['reiner Pfusch', 'чистая халтура', 'a complete botch'], ['für Pfusch bezahlen', 'платить за халтуру', 'to pay for shoddy work']])
  ] });

  topic({ id: 'b2_insurance', name: 'Insurance & Claims', level: 'b2', desc: 'Policies, damage and who pays: Police, Selbstbeteiligung, erstatten, Wasserschaden, Gutachten.', scenario: { ru: 'у меня дома залило комнату. Ты сотрудник страховой: выясняешь, что случилось, и объясняешь, что покроет страховка.', en: 'My room has been flooded. You work for the insurance company: find out what happened and explain what is covered.' } });
  GT.register({ tab: 'words', topic: 'b2_insurance', items: [
    N('w10-police', 'die', 'Police', 'die Policen', 'B2', 'страховой полис', 'insurance policy', [
      ex('Die [[Police]] liegt irgendwo zwischen den alten Rechnungen.', 'Полис лежит где-то среди старых счетов.', 'The policy is somewhere among the old bills.'),
      ex('Lesen Sie Ihre [[Police]], bevor etwas passiert.', 'Прочтите свой полис до того, как что-нибудь случится.', 'Read your policy before something happens.')
    ], [['eine Police abschließen', 'оформить полис', 'to take out a policy'], ['laut Police', 'согласно полису', 'according to the policy'], ['die Nummer der Police', 'номер полиса', 'the policy number']]),
    N('w10-versicherungsnehmer', 'der', 'Versicherungsnehmer', 'die Versicherungsnehmer', 'B2', 'страхователь', 'policyholder', [
      ex('Der [[Versicherungsnehmer]] muss jeden Umzug melden.', 'Страхователь обязан сообщать о каждом переезде.', 'The policyholder must report every change of address.'),
      ex('Als [[Versicherungsnehmerin]] ist meine Frau eingetragen.', 'Страхователем записана моя жена.', 'My wife is listed as the policyholder.')
    ], [['die Pflichten des Versicherungsnehmers', 'обязанности страхователя', 'the policyholder’s duties'], ['als Versicherungsnehmer eingetragen', 'записан страхователем', 'registered as the policyholder'], ['der Tod des Versicherungsnehmers', 'смерть страхователя', 'the policyholder’s death']]),
    N('w10-versicherungsschutz', 'der', 'Versicherungsschutz', '', 'B2', 'страховая защита', 'insurance cover', [
      ex('Ohne Helm verlieren Sie unter Umständen den [[Versicherungsschutz]].', 'Без шлема вы можете лишиться страховой защиты.', 'Without a helmet you may lose your insurance cover.'),
      ex('Der [[Versicherungsschutz]] beginnt erst nach drei Monaten.', 'Страховка начинает действовать только через три месяца.', 'The cover doesn’t start until after three months.')
    ], [['vollen Versicherungsschutz genießen', 'иметь полную страховую защиту', 'to enjoy full insurance cover'], ['den Versicherungsschutz verlieren', 'лишиться страховой защиты', 'to lose one’s insurance cover'], ['der weltweite Versicherungsschutz', 'страховая защита по всему миру', 'worldwide insurance cover']]),
    N('w10-hausratversicherung', 'die', 'Hausratversicherung', 'die Hausratversicherungen', 'B2', 'страхование домашнего имущества', 'contents insurance', [
      ex('Zahlt die [[Hausratversicherung]] auch für ein gestohlenes Fahrrad?', 'Страховка имущества покрывает и украденный велосипед?', 'Does contents insurance also pay for a stolen bike?'),
      ex('Nach dem Brand war sie froh über ihre [[Hausratversicherung]].', 'После пожара она была рада, что у неё застраховано имущество.', 'After the fire she was glad to have contents insurance.')
    ], [['eine Hausratversicherung abschließen', 'застраховать домашнее имущество', 'to take out contents insurance'], ['die Hausratversicherung zahlt', 'страховка имущества платит', 'the contents insurance pays'], ['die Hausratversicherung kündigen', 'расторгнуть страховку имущества', 'to cancel the contents insurance']]),
    N('w10-unfallversicherung', 'die', 'Unfallversicherung', 'die Unfallversicherungen', 'B2', 'страхование от несчастных случаев', 'accident insurance', [
      ex('Auf dem Weg zur Arbeit greift die gesetzliche [[Unfallversicherung]].', 'По дороге на работу действует обязательное страхование от несчастных случаев.', 'On the way to work the statutory accident insurance applies.'),
      ex('Für den Skiurlaub hat er eine private [[Unfallversicherung]].', 'Для лыжного отпуска у него есть частная страховка от несчастных случаев.', 'He has private accident insurance for his skiing holiday.')
    ], [['die gesetzliche Unfallversicherung', 'обязательное страхование от несчастных случаев', 'statutory accident insurance'], ['eine private Unfallversicherung', 'частная страховка от несчастных случаев', 'private accident insurance'], ['etwas der Unfallversicherung melden', 'сообщить о чём-либо в страховую', 'to report something to the accident insurer']]),
    N('w10-lebensversicherung', 'die', 'Lebensversicherung', 'die Lebensversicherungen', 'B2', 'страхование жизни', 'life insurance', [
      ex('Die [[Lebensversicherung]] wird nächstes Jahr ausgezahlt.', 'Страховку жизни выплатят в следующем году.', 'The life insurance will be paid out next year.'),
      ex('Im Krimi war natürlich die [[Lebensversicherung]] das Motiv.', 'В детективе мотивом, конечно, была страховка жизни.', 'In the crime novel the life insurance was, of course, the motive.')
    ], [['eine Lebensversicherung abschließen', 'застраховать жизнь', 'to take out life insurance'], ['die Lebensversicherung auszahlen', 'выплатить страховку жизни', 'to pay out the life insurance'], ['eine Lebensversicherung über 50 000 Euro', 'страховка жизни на 50 000 евро', 'life insurance worth 50,000 euros']]),
    N('w10-berufsunfaehigkeitsversicherung', 'die', 'Berufsunfähigkeitsversicherung', 'die Berufsunfähigkeitsversicherungen', 'B2', 'страхование на случай утраты профессиональной трудоспособности', 'occupational disability insurance', [
      ex('Eine [[Berufsunfähigkeitsversicherung]] ist in jungen Jahren viel billiger.', 'В молодости страховка от потери трудоспособности намного дешевле.', 'Disability insurance is much cheaper when you’re young.'),
      ex('Wer mit dem Rücken Probleme hat, bekommt schwer eine [[Berufsunfähigkeitsversicherung]].', 'С больной спиной трудно получить страховку на случай потери трудоспособности.', 'People with back problems find it hard to get disability insurance.')
    ], [['eine private Berufsunfähigkeitsversicherung', 'частная страховка от потери трудоспособности', 'private disability insurance'], ['die Berufsunfähigkeitsversicherung vergleichen', 'сравнить страховки от потери трудоспособности', 'to compare disability insurance'], ['Leistungen aus der Berufsunfähigkeitsversicherung', 'выплаты по страховке от потери трудоспособности', 'disability insurance benefits']]),
    N('w10-kfz-versicherung', 'die', 'Kfz-Versicherung', 'die Kfz-Versicherungen', 'B2', 'автостраховка', 'car insurance', [
      ex('Bis Ende November kann man die [[Kfz-Versicherung]] wechseln.', 'До конца ноября можно сменить автостраховку.', 'You can switch car insurance until the end of November.'),
      ex('Ohne [[Kfz-Versicherung]] wird kein Auto zugelassen.', 'Без автостраховки машину не зарегистрируют.', 'No car can be registered without insurance.')
    ], [['die Kfz-Versicherung wechseln', 'сменить автостраховку', 'to switch car insurance'], ['eine günstige Kfz-Versicherung', 'недорогая автостраховка', 'cheap car insurance'], ['der Beitrag für die Kfz-Versicherung', 'взнос за автостраховку', 'the car insurance premium']]),
    N('w10-vollkasko', 'die', 'Vollkasko', '', 'B2', 'полное каско', 'fully comprehensive cover', [
      ex('Für ein zwölf Jahre altes Auto lohnt sich [[Vollkasko]] nicht mehr.', 'Для двенадцатилетней машины полное каско уже не имеет смысла.', 'Fully comprehensive cover is no longer worth it for a twelve-year-old car.'),
      ex('Den Kratzer habe ich selbst gemacht, das zahlt nur die [[Vollkasko]].', 'Царапину я сделал сам, это оплатит только полное каско.', 'I made the scratch myself; only comprehensive cover pays for that.')
    ], [['Vollkasko versichert sein', 'иметь полное каско', 'to be fully comprehensively insured'], ['ein Mietwagen mit Vollkasko', 'прокатная машина с полным каско', 'a hire car with comprehensive cover'], ['die Vollkasko in Anspruch nehmen', 'воспользоваться полным каско', 'to claim on one’s comprehensive policy']]),
    N('w10-teilkasko', 'die', 'Teilkasko', '', 'B2', 'частичное каско', 'partial comprehensive cover', [
      ex('Hagel und Diebstahl sind in der [[Teilkasko]] enthalten.', 'Град и угон входят в частичное каско.', 'Hail and theft are included in the partial cover.'),
      ex('Bei einem alten Wagen reicht die [[Teilkasko]].', 'Для старой машины достаточно частичного каско.', 'For an old car, partial cover is enough.')
    ], [['die Teilkasko zahlt', 'частичное каско покрывает', 'the partial cover pays'], ['nur Teilkasko haben', 'иметь только частичное каско', 'to have partial cover only'], ['ein Fall für die Teilkasko', 'случай по частичному каско', 'a case for one’s partial cover']]),
    N('w10-reiseruecktrittsversicherung', 'die', 'Reiserücktrittsversicherung', 'die Reiserücktrittsversicherungen', 'B2', 'страховка от отмены поездки', 'travel cancellation insurance', [
      ex('Zum Glück hatten wir eine [[Reiserücktrittsversicherung]], als Mia krank wurde.', 'К счастью, когда Мия заболела, у нас была страховка от отмены поездки.', 'Luckily we had cancellation insurance when Mia fell ill.'),
      ex('Angst vor dem Wetter ist kein Fall für die [[Reiserücktrittsversicherung]].', 'Боязнь плохой погоды — не повод обращаться по страховке от отмены поездки.', 'Being afraid of the weather isn’t a case for cancellation insurance.')
    ], [['eine Reiserücktrittsversicherung buchen', 'оформить страховку от отмены поездки', 'to book cancellation insurance'], ['die Reiserücktrittsversicherung greift', 'страховка от отмены поездки срабатывает', 'the cancellation insurance applies'], ['ohne Reiserücktrittsversicherung verreisen', 'путешествовать без страховки от отмены', 'to travel without cancellation insurance']]),
    N('w10-zusatzversicherung', 'die', 'Zusatzversicherung', 'die Zusatzversicherungen', 'B2', 'дополнительная страховка', 'supplementary insurance', [
      ex('Für die Zähne habe ich eine [[Zusatzversicherung]].', 'На зубы у меня дополнительная страховка.', 'I have supplementary insurance for my teeth.'),
      ex('An der Kasse wollte man mir noch eine [[Zusatzversicherung]] verkaufen.', 'На кассе мне хотели продать ещё и дополнительную страховку.', 'At the till they wanted to sell me supplementary insurance as well.')
    ], [['eine private Zusatzversicherung', 'частная дополнительная страховка', 'private supplementary insurance'], ['eine Zusatzversicherung für die Zähne', 'дополнительная страховка на зубы', 'supplementary dental insurance'], ['eine überflüssige Zusatzversicherung', 'лишняя дополнительная страховка', 'unnecessary supplementary insurance']]),
    N('w10-pflichtversicherung', 'die', 'Pflichtversicherung', 'die Pflichtversicherungen', 'B2', 'обязательное страхование', 'compulsory insurance', [
      ex('Die Haftpflicht fürs Auto ist eine [[Pflichtversicherung]].', 'Автогражданка — это обязательная страховка.', 'Third-party car insurance is compulsory.'),
      ex('Politiker streiten über eine [[Pflichtversicherung]] gegen Hochwasser.', 'Политики спорят об обязательном страховании от наводнений.', 'Politicians are arguing about compulsory flood insurance.')
    ], [['eine Pflichtversicherung einführen', 'ввести обязательное страхование', 'to introduce compulsory insurance'], ['eine Pflichtversicherung für Hunde', 'обязательная страховка для собак', 'compulsory insurance for dogs'], ['unter die Pflichtversicherung fallen', 'подлежать обязательному страхованию', 'to be subject to compulsory insurance']]),
    N('w10-selbstbeteiligung', 'die', 'Selbstbeteiligung', 'die Selbstbeteiligungen', 'B2', 'франшиза, собственное участие', 'excess, deductible', [
      ex('Bei 300 Euro [[Selbstbeteiligung]] lohnt es sich nicht, die Beule zu melden.', 'При франшизе в 300 евро нет смысла заявлять о вмятине.', 'With a 300-euro excess it isn’t worth reporting the dent.'),
      ex('Mit [[Selbstbeteiligung]] ist der Beitrag deutlich niedriger.', 'С франшизой взнос заметно ниже.', 'The premium is much lower if you have an excess.')
    ], [['eine hohe Selbstbeteiligung', 'высокая франшиза', 'a high excess'], ['ohne Selbstbeteiligung', 'без франшизы', 'with no excess'], ['die Selbstbeteiligung senken', 'снизить франшизу', 'to lower the excess']]),
    N('w10-schadensfall', 'der', 'Schadensfall', 'die Schadensfälle', 'B2', 'страховой случай', 'claim, case of damage', [
      ex('Im [[Schadensfall]] rufen Sie bitte sofort diese Nummer an.', 'При страховом случае сразу звоните по этому номеру.', 'In the event of damage please call this number immediately.'),
      ex('Es war ihr dritter [[Schadensfall]] in einem Jahr.', 'Это был её третий страховой случай за год.', 'It was her third claim in a year.')
    ], [['im Schadensfall', 'при страховом случае', 'in the event of a claim'], ['einen Schadensfall bearbeiten', 'рассматривать страховой случай', 'to handle a claim'], ['ein Schadensfall tritt ein', 'наступает страховой случай', 'damage occurs']]),
    N('w10-schadensmeldung', 'die', 'Schadensmeldung', 'die Schadensmeldungen', 'B2', 'заявление об ущербе', 'claim report, notification of damage', [
      ex('Die [[Schadensmeldung]] muss innerhalb einer Woche raus.', 'Заявление об ущербе нужно отправить в течение недели.', 'The damage report has to go out within a week.'),
      ex('In der [[Schadensmeldung]] stand: „Der Baum kam plötzlich auf mich zu.“', 'В заявлении об ущербе было написано: «Дерево внезапно двинулось на меня».', 'The claim report said: “The tree suddenly came towards me.”')
    ], [['eine Schadensmeldung ausfüllen', 'заполнить заявление об ущербе', 'to fill in a claim form'], ['die Schadensmeldung einreichen', 'подать заявление об ущербе', 'to submit the claim report'], ['Fotos zur Schadensmeldung legen', 'приложить фото к заявлению об ущербе', 'to enclose photos with the claim report']]),
    V('w10-erstatten', 'erstatten', ['erstattet', 'erstattete', 'hat erstattet'], 'B2', 'возмещать, возвращать (деньги)', 'to reimburse, to refund', [
      ex('Die Kasse [[erstattet]] nur einen Teil der Kosten.', 'Страховая касса возмещает лишь часть расходов.', 'The health insurance only reimburses part of the costs.'),
      ex('Man hat mir den Flug vollständig [[erstattet]].', 'Мне полностью вернули деньги за билет.', 'My flight was refunded in full.')
    ], [['die Kosten erstatten', 'возместить расходы', 'to reimburse the costs'], ['das Geld erstatten', 'вернуть деньги', 'to refund the money'], ['Anzeige erstatten', 'подать заявление в полицию', 'to report to the police']]),
    V('w10-entschaedigen', 'entschädigen', ['entschädigt', 'entschädigte', 'hat entschädigt'], 'B2', 'компенсировать, возмещать ущерб', 'to compensate', [
      ex('Die Opfer wurden erst nach Jahren [[entschädigt]].', 'Пострадавшие получили компенсацию лишь через годы.', 'The victims weren’t compensated until years later.'),
      ex('Der Blick vom Balkon [[entschädigt]] uns für das kleine Zimmer.', 'Вид с балкона искупает тесноту номера.', 'The view from the balcony makes up for the small room.')
    ], [['die Opfer entschädigen', 'выплатить компенсацию пострадавшим', 'to compensate the victims'], ['jemanden für den Verlust entschädigen', 'компенсировать кому-либо потерю', 'to compensate somebody for the loss'], ['finanziell entschädigen', 'компенсировать деньгами', 'to compensate financially']]),
    N('w10-gutachten', 'das', 'Gutachten', 'die Gutachten', 'B2', 'экспертное заключение', 'expert report, assessment', [
      ex('Laut [[Gutachten]] lag es nicht am Fahrer, sondern an den Bremsen.', 'Согласно экспертизе, дело было не в водителе, а в тормозах.', 'According to the expert report it wasn’t the driver but the brakes.'),
      ex('Wer zahlt eigentlich das [[Gutachten]]?', 'А кто, собственно, платит за экспертизу?', 'Who actually pays for the assessment?')
    ], [['ein Gutachten erstellen', 'составить экспертное заключение', 'to draw up a report'], ['ein ärztliches Gutachten', 'медицинское заключение', 'a medical report'], ['ein unabhängiges Gutachten', 'независимая экспертиза', 'an independent assessment']]),
    V('w10-begutachten', 'begutachten', ['begutachtet', 'begutachtete', 'hat begutachtet'], 'B2', 'проводить экспертизу, осматривать', 'to assess, to examine', [
      ex('Morgen kommt jemand, um den Schaden zu [[begutachten]].', 'Завтра придёт человек, чтобы оценить ущерб.', 'Somebody is coming tomorrow to assess the damage.'),
      ex('Stolz ließ er sein neues Fahrrad von allen [[begutachten]].', 'Он с гордостью показывал всем свой новый велосипед.', 'He proudly let everyone inspect his new bike.')
    ], [['den Schaden begutachten', 'оценить ущерб', 'to assess the damage'], ['kritisch begutachten', 'придирчиво осмотреть', 'to examine critically'], ['von einem Experten begutachten lassen', 'отдать на экспертизу', 'to have assessed by an expert']]),
    N('w10-deckungssumme', 'die', 'Deckungssumme', 'die Deckungssummen', 'B2', 'страховая сумма', 'sum insured', [
      ex('Bei der Haftpflicht sollte die [[Deckungssumme]] mindestens zehn Millionen betragen.', 'Для страхования ответственности сумма покрытия должна быть не меньше десяти миллионов.', 'For liability insurance the sum insured should be at least ten million.'),
      ex('Der Schaden lag weit über der [[Deckungssumme]].', 'Ущерб намного превысил страховую сумму.', 'The damage was far above the sum insured.')
    ], [['eine hohe Deckungssumme', 'высокая страховая сумма', 'a high sum insured'], ['die Deckungssumme erhöhen', 'увеличить страховую сумму', 'to increase the sum insured'], ['eine Deckungssumme von zehn Millionen', 'страховая сумма в десять миллионов', 'a sum insured of ten million']]),
    N('w10-ausschluss', 'der', 'Ausschluss', 'die Ausschlüsse', 'B2', 'исключение (из договора, группы)', 'exclusion', [
      ex('Lies vor allem die [[Ausschlüsse]], dort steht, was nicht bezahlt wird.', 'Читай прежде всего исключения: там написано, за что не платят.', 'Read the exclusions above all; they tell you what isn’t paid for.'),
      ex('Der Prozess fand unter [[Ausschluss]] der Öffentlichkeit statt.', 'Процесс проходил в закрытом режиме.', 'The trial was held behind closed doors.')
    ], [['unter Ausschluss der Öffentlichkeit', 'в закрытом заседании', 'behind closed doors'], ['der Ausschluss aus dem Verein', 'исключение из клуба', 'expulsion from the club'], ['ein Ausschluss im Vertrag', 'исключение в договоре', 'an exclusion in the contract']]),
    N('w10-schadenfreiheitsklasse', 'die', 'Schadenfreiheitsklasse', 'die Schadenfreiheitsklassen', 'B2', 'класс безаварийности', 'no-claims class', [
      ex('Nach dem Unfall rutschte er drei [[Schadenfreiheitsklassen]] zurück.', 'После аварии он опустился на три класса безаварийности.', 'After the accident he dropped three no-claims classes.'),
      ex('Meine Oma fuhr dreißig Jahre ohne Unfall und hatte die beste [[Schadenfreiheitsklasse]].', 'Бабушка тридцать лет ездила без аварий, и у неё был лучший класс безаварийности.', 'My grandma drove for thirty years without an accident and had the best no-claims class.')
    ], [['in eine bessere Schadenfreiheitsklasse kommen', 'перейти в лучший класс безаварийности', 'to move up to a better no-claims class'], ['die Schadenfreiheitsklasse verlieren', 'потерять класс безаварийности', 'to lose one’s no-claims class'], ['die Schadenfreiheitsklasse übertragen', 'передать класс безаварийности', 'to transfer the no-claims class']]),
    V('w10-einstufen', 'einstufen', ['stuft ein', 'stufte ein', 'hat eingestuft'], 'B2', 'относить к категории, классифицировать', 'to classify, to rate', [
      ex('Als Fahranfänger wird man leider teuer [[eingestuft]].', 'Начинающих водителей, к сожалению, относят к дорогой категории.', 'Unfortunately, new drivers are put in an expensive category.'),
      ex('Nach dem Test wurde sie in den B2-Kurs [[eingestuft]].', 'После теста её определили в группу B2.', 'After the test she was placed in the B2 course.')
    ], [['als gefährlich einstufen', 'признать опасным', 'to classify as dangerous'], ['neu einstufen', 'пересмотреть категорию', 'to reclassify'], ['zu niedrig einstufen', 'занизить категорию', 'to rate too low']]),
    W('w10-unterversichert', 'adj', 'unterversichert', 'B2', 'застрахованный на недостаточную сумму', 'underinsured', [
      ex('Wer nach dem Umzug nichts meldet, ist schnell [[unterversichert]].', 'Кто после переезда ничего не сообщает, легко оказывается недострахованным.', 'If you don’t report anything after moving, you’ll soon be underinsured.'),
      ex('Viele merken erst nach dem Brand, dass sie [[unterversichert]] sind.', 'Многие только после пожара замечают, что застрахованы на слишком малую сумму.', 'Many people only notice after a fire that they’re underinsured.')
    ], [['deutlich unterversichert', 'сильно недострахованный', 'considerably underinsured'], ['unterversichert sein', 'быть недострахованным', 'to be underinsured'], ['ein unterversichertes Haus', 'недострахованный дом', 'an underinsured house']]),
    N('w10-neuwert', 'der', 'Neuwert', 'die Neuwerte', 'B2', 'стоимость нового', 'replacement value, value when new', [
      ex('Die Versicherung ersetzt den [[Neuwert]], nicht den Preis vom Flohmarkt.', 'Страховая возмещает стоимость новой вещи, а не цену с барахолки.', 'The insurance pays the replacement value, not the flea-market price.'),
      ex('Das Rad hatte einen [[Neuwert]] von tausend Euro.', 'Новый велосипед стоил тысячу евро.', 'The bike cost a thousand euros when new.')
    ], [['zum Neuwert versichert', 'застрахован по стоимости нового', 'insured at replacement value'], ['den Neuwert ersetzen', 'возместить стоимость нового', 'to pay the replacement value'], ['ein Neuwert von 800 Euro', 'стоимость нового 800 евро', 'a value of 800 euros when new']]),
    N('w10-zeitwert', 'der', 'Zeitwert', 'die Zeitwerte', 'B2', 'остаточная, текущая стоимость', 'current value', [
      ex('Für den fünf Jahre alten Laptop gab es nur den [[Zeitwert]], also fast nichts.', 'За пятилетний ноутбук выплатили лишь остаточную стоимость, то есть почти ничего.', 'For the five-year-old laptop they only paid the current value, so next to nothing.'),
      ex('Der [[Zeitwert]] sinkt mit jedem Jahr.', 'Остаточная стоимость падает с каждым годом.', 'The current value falls every year.')
    ], [['den Zeitwert berechnen', 'рассчитать остаточную стоимость', 'to calculate the current value'], ['nur den Zeitwert erstatten', 'возместить только остаточную стоимость', 'to reimburse only the current value'], ['der Zeitwert des Autos', 'текущая стоимость машины', 'the current value of the car']]),
    N('w10-wertsachen', 'die', 'Wertsachen', 'die Wertsachen', 'B2', 'ценные вещи', 'valuables', [
      ex('Lassen Sie keine [[Wertsachen]] im Auto liegen.', 'Не оставляйте в машине ценные вещи.', 'Don’t leave any valuables in the car.'),
      ex('Die [[Wertsachen]] hat sie im Gefrierfach versteckt, zwischen den Erbsen.', 'Ценности она спрятала в морозилке, среди горошка.', 'She hid the valuables in the freezer, among the peas.')
    ], [['Wertsachen einschließen', 'запереть ценные вещи', 'to lock away valuables'], ['für Wertsachen haften', 'отвечать за ценные вещи', 'to be liable for valuables'], ['die Wertsachen fotografieren', 'сфотографировать ценные вещи', 'to photograph the valuables']]),
    N('w10-wildunfall', 'der', 'Wildunfall', 'die Wildunfälle', 'B2', 'ДТП с диким животным', 'collision with a wild animal', [
      ex('Nach einem [[Wildunfall]] muss man sofort die Polizei rufen.', 'После столкновения с диким животным нужно сразу вызвать полицию.', 'After a collision with a wild animal you must call the police immediately.'),
      ex('Im Herbst gibt es auf dieser Straße viele [[Wildunfälle]].', 'Осенью на этой дороге много столкновений с дикими животными.', 'In autumn there are many collisions with animals on this road.')
    ], [['einen Wildunfall melden', 'сообщить о столкновении с животным', 'to report a collision with an animal'], ['ein Wildunfall mit einem Reh', 'столкновение с косулей', 'a collision with a deer'], ['vor Wildunfällen warnen', 'предупреждать о животных на дороге', 'to warn of collisions with animals']]),
    N('w10-unfallgegner', 'der', 'Unfallgegner', 'die Unfallgegner', 'B2', 'другой участник ДТП', 'other party (in an accident)', [
      ex('Der [[Unfallgegner]] behauptet, meine Ampel sei rot gewesen.', 'Второй участник ДТП утверждает, что мне горел красный.', 'The other driver claims that my light was red.'),
      ex('Notieren Sie das Kennzeichen des [[Unfallgegners]].', 'Запишите номер машины второго участника.', 'Write down the other driver’s registration number.')
    ], [['die Versicherung des Unfallgegners', 'страховая второго участника ДТП', 'the other party’s insurance'], ['sich mit dem Unfallgegner einigen', 'договориться со вторым участником ДТП', 'to come to an agreement with the other driver'], ['ein uneinsichtiger Unfallgegner', 'второй водитель, не признающий вину', 'an uncooperative other driver']]),
    N('w10-versicherungsbetrug', 'der', 'Versicherungsbetrug', '', 'B2', 'страховое мошенничество', 'insurance fraud', [
      ex('Drei gestohlene Laptops in einem Jahr, das riecht nach [[Versicherungsbetrug]].', 'Три украденных ноутбука за год — попахивает страховым мошенничеством.', 'Three stolen laptops in one year smells of insurance fraud.'),
      ex('Für [[Versicherungsbetrug]] kann man ins Gefängnis kommen.', 'За страховое мошенничество можно попасть в тюрьму.', 'You can go to prison for insurance fraud.')
    ], [['Versicherungsbetrug begehen', 'совершить страховое мошенничество', 'to commit insurance fraud'], ['der Verdacht auf Versicherungsbetrug', 'подозрение в страховом мошенничестве', 'suspicion of insurance fraud'], ['wegen Versicherungsbetrugs angeklagt', 'обвиняемый в страховом мошенничестве', 'charged with insurance fraud']]),
    W('w10-mitversichert', 'adj', 'mitversichert', 'B2', 'застрахованный вместе с кем-либо', 'also covered, co-insured', [
      ex('Die Kinder sind bei mir kostenlos [[mitversichert]].', 'Дети бесплатно застрахованы вместе со мной.', 'The children are covered on my insurance free of charge.'),
      ex('Ist das Fahrrad im Keller [[mitversichert]]?', 'Велосипед в подвале тоже застрахован?', 'Is the bike in the cellar covered too?')
    ], [['kostenlos mitversichert', 'бесплатно включён в страховку', 'covered free of charge'], ['über die Eltern mitversichert', 'застрахован по страховке родителей', 'covered by one’s parents’ insurance'], ['automatisch mitversichert', 'автоматически включён в страховку', 'automatically covered']]),
    N('w10-hagel', 'der', 'Hagel', '', 'B2', 'град', 'hail', [
      ex('Der [[Hagel]] hat das Gewächshaus in fünf Minuten zerstört.', 'Град за пять минут разрушил теплицу.', 'The hail destroyed the greenhouse in five minutes.'),
      ex('Nach dem [[Hagel]] sah das Autodach aus wie ein Golfball.', 'После града крыша машины была похожа на мяч для гольфа.', 'After the hail the car roof looked like a golf ball.')
    ], [['Schäden durch Hagel', 'ущерб от града', 'hail damage'], ['ein Hagel von Fragen', 'град вопросов', 'a hail of questions'], ['Regen und Hagel', 'дождь и град', 'rain and hail']]),
    N('w10-sturmschaden', 'der', 'Sturmschaden', 'die Sturmschäden', 'B2', 'ущерб от бури', 'storm damage', [
      ex('Ab Windstärke acht zahlt die Versicherung [[Sturmschäden]].', 'При ветре от восьми баллов страховая покрывает ущерб от бури.', 'The insurance pays for storm damage from force eight upwards.'),
      ex('Der umgefallene Baum gilt als [[Sturmschaden]].', 'Упавшее дерево считается ущербом от бури.', 'The fallen tree counts as storm damage.')
    ], [['einen Sturmschaden melden', 'заявить об ущербе от бури', 'to report storm damage'], ['Sturmschäden am Dach', 'повреждения крыши от бури', 'storm damage to the roof'], ['gegen Sturmschäden versichert', 'застрахован от ущерба от бури', 'insured against storm damage']]),
    N('w10-wasserschaden', 'der', 'Wasserschaden', 'die Wasserschäden', 'B2', 'ущерб от воды, залив', 'water damage', [
      ex('Der [[Wasserschaden]] kam aus der Wohnung über uns.', 'Нас залили из квартиры сверху.', 'The water damage came from the flat above us.'),
      ex('Nach dem [[Wasserschaden]] lief drei Wochen lang der Bautrockner.', 'После залива три недели работала сушильная установка.', 'After the water damage the dehumidifier ran for three weeks.')
    ], [['einen Wasserschaden haben', 'пострадать от залива', 'to have water damage'], ['ein Wasserschaden in der Küche', 'залив на кухне', 'water damage in the kitchen'], ['den Wasserschaden beseitigen', 'устранить последствия залива', 'to repair the water damage']]),
    N('w10-vergleichsportal', 'das', 'Vergleichsportal', 'die Vergleichsportale', 'B2', 'сайт сравнения цен', 'comparison website', [
      ex('Das [[Vergleichsportal]] zeigt nicht alle Anbieter.', 'Сайт сравнения показывает не всех поставщиков.', 'The comparison site doesn’t show every provider.'),
      ex('Auf dem [[Vergleichsportal]] war derselbe Tarif hundert Euro billiger.', 'На сайте сравнения тот же тариф был на сто евро дешевле.', 'On the comparison site the same plan was a hundred euros cheaper.')
    ], [['auf einem Vergleichsportal suchen', 'искать на сайте сравнения', 'to search on a comparison site'], ['ein unabhängiges Vergleichsportal', 'независимый сайт сравнения', 'an independent comparison site'], ['Vergleichsportale im Internet', 'сайты сравнения в интернете', 'comparison sites on the internet']]),
    N('w10-tarif', 'der', 'Tarif', 'die Tarife', 'B2', 'тариф', 'rate, tariff, plan', [
      ex('In diesem [[Tarif]] sind Brillen nicht enthalten.', 'В этот тариф очки не входят.', 'This plan doesn’t include glasses.'),
      ex('Bei uns wird nach [[Tarif]] bezahlt.', 'У нас платят по тарифной сетке.', 'We’re paid according to the collective agreement.')
    ], [['in einen anderen Tarif wechseln', 'перейти на другой тариф', 'to switch to another plan'], ['ein günstiger Tarif', 'выгодный тариф', 'a cheap rate'], ['nach Tarif bezahlt werden', 'получать зарплату по тарифу', 'to be paid the agreed rate']]),
    N('w10-vorerkrankung', 'die', 'Vorerkrankung', 'die Vorerkrankungen', 'B2', 'ранее перенесённое, хроническое заболевание', 'pre-existing condition', [
      ex('Verschweigen Sie keine [[Vorerkrankung]], sonst zahlt am Ende niemand.', 'Не скрывайте прошлых заболеваний, иначе в итоге никто не заплатит.', 'Don’t hide any pre-existing conditions, or nobody will pay in the end.'),
      ex('Haben Sie [[Vorerkrankungen]] oder Allergien?', 'Есть ли у вас хронические заболевания или аллергии?', 'Do you have any pre-existing conditions or allergies?')
    ], [['eine Vorerkrankung angeben', 'указать имеющееся заболевание', 'to declare a pre-existing condition'], ['Patienten mit Vorerkrankungen', 'пациенты с сопутствующими заболеваниями', 'patients with pre-existing conditions'], ['trotz Vorerkrankung', 'несмотря на имеющееся заболевание', 'despite a pre-existing condition']]),
    N('w10-sachschaden', 'der', 'Sachschaden', 'die Sachschäden', 'B2', 'материальный ущерб', 'damage to property', [
      ex('Verletzt wurde niemand, es entstand nur [[Sachschaden]].', 'Никто не пострадал, есть только материальный ущерб.', 'Nobody was hurt; there was only damage to property.'),
      ex('Der [[Sachschaden]] wird auf 20 000 Euro geschätzt.', 'Материальный ущерб оценивают в 20 000 евро.', 'The damage is estimated at 20,000 euros.')
    ], [['ein hoher Sachschaden', 'большой материальный ущерб', 'extensive damage to property'], ['es entstand Sachschaden', 'был нанесён материальный ущерб', 'property was damaged'], ['ein Unfall mit Sachschaden', 'авария с материальным ущербом', 'an accident involving damage to property']]),
    N('w10-personenschaden', 'der', 'Personenschaden', 'die Personenschäden', 'B2', 'вред здоровью людей', 'personal injury', [
      ex('Bei [[Personenschäden]] kann es um Millionen gehen.', 'При вреде здоровью речь может идти о миллионах.', 'With personal injuries, millions can be at stake.'),
      ex('Wegen eines [[Personenschadens]] ist die Strecke gesperrt.', 'Из-за происшествия с пострадавшим участок пути закрыт.', 'The line is closed because of an incident involving a person.')
    ], [['ein Unfall mit Personenschaden', 'авария с пострадавшими', 'an accident involving injuries'], ['für Personenschäden haften', 'отвечать за вред здоровью', 'to be liable for personal injury'], ['ohne Personenschaden', 'без пострадавших', 'without any injuries']]),
    N('w10-pannendienst', 'der', 'Pannendienst', 'die Pannendienste', 'B2', 'служба помощи на дороге', 'breakdown service', [
      ex('Der [[Pannendienst]] war nach vierzig Minuten da.', 'Аварийная служба приехала через сорок минут.', 'The breakdown service was there after forty minutes.'),
      ex('Der Mann vom [[Pannendienst]] stellte fest, dass der Tank leer war.', 'Сотрудник аварийной службы установил, что бак пуст.', 'The man from the breakdown service discovered that the tank was empty.')
    ], [['den Pannendienst rufen', 'вызвать помощь на дороге', 'to call the breakdown service'], ['auf den Pannendienst warten', 'ждать аварийную службу', 'to wait for the breakdown service'], ['der Pannendienst schleppt das Auto ab', 'аварийная служба эвакуирует машину', 'the breakdown service tows the car away']]),
    N('w10-kostenuebernahme', 'die', 'Kostenübernahme', 'die Kostenübernahmen', 'B2', 'покрытие расходов', 'agreement to cover the costs', [
      ex('Vor der Operation brauchen Sie die [[Kostenübernahme]] der Kasse.', 'До операции нужно согласие кассы на оплату.', 'Before the operation you need the insurer’s agreement to cover the costs.'),
      ex('Die [[Kostenübernahme]] wurde ohne Begründung abgelehnt.', 'В покрытии расходов отказали без объяснений.', 'The request to cover the costs was turned down without any reason.')
    ], [['die Kostenübernahme beantragen', 'подать заявку на покрытие расходов', 'to apply for the costs to be covered'], ['die Kostenübernahme ablehnen', 'отказать в покрытии расходов', 'to refuse to cover the costs'], ['eine schriftliche Kostenübernahme', 'письменное согласие на оплату', 'a written agreement to cover the costs']]),
    N('w10-eigenanteil', 'der', 'Eigenanteil', 'die Eigenanteile', 'B2', 'собственная доля (расходов)', 'one’s own contribution', [
      ex('Der [[Eigenanteil]] für die Krone liegt bei 400 Euro.', 'За коронку из своего кармана придётся доплатить 400 евро.', 'You have to pay 400 euros of the crown yourself.'),
      ex('Ohne [[Eigenanteil]] gibt es keine Förderung.', 'Без собственного взноса субсидию не дадут.', 'There’s no funding without a contribution of your own.')
    ], [['einen Eigenanteil zahlen', 'оплатить свою долю', 'to pay one’s own share'], ['ein geringer Eigenanteil', 'небольшая собственная доля', 'a small contribution'], ['der Eigenanteil beim Zahnersatz', 'доплата пациента за протезирование', 'the patient’s share of the cost of dentures']]),
    N('w10-beitragserhoehung', 'die', 'Beitragserhöhung', 'die Beitragserhöhungen', 'B2', 'повышение взносов', 'increase in premiums', [
      ex('Bei einer [[Beitragserhöhung]] haben Sie ein Sonderkündigungsrecht.', 'При повышении взноса у вас есть право досрочно расторгнуть договор.', 'If the premium goes up, you have a special right to cancel early.'),
      ex('Die dritte [[Beitragserhöhung]] in drei Jahren kam per Post, ohne Entschuldigung.', 'Третье за три года повышение взноса пришло по почте, без извинений.', 'The third premium increase in three years came by post, without an apology.')
    ], [['eine Beitragserhöhung ankündigen', 'объявить о повышении взносов', 'to announce an increase in premiums'], ['wegen der Beitragserhöhung kündigen', 'расторгнуть договор из-за повышения взносов', 'to cancel because of the increase'], ['eine Beitragserhöhung um acht Prozent', 'повышение взносов на восемь процентов', 'an eight per cent increase in premiums']]),
    N('w10-absicherung', 'die', 'Absicherung', 'die Absicherungen', 'B2', 'защита, обеспечение (на случай чего-либо)', 'protection, security', [
      ex('Als Selbstständige muss sie sich um ihre [[Absicherung]] selbst kümmern.', 'Как самозанятая, она сама должна заботиться о своей защите.', 'Being self-employed, she has to take care of her own financial security.'),
      ex('Die [[Absicherung]] der Baustelle war mangelhaft.', 'Стройплощадка была плохо ограждена.', 'The building site was poorly secured.')
    ], [['die finanzielle Absicherung', 'финансовая защищённость', 'financial security'], ['die Absicherung im Alter', 'обеспечение в старости', 'financial security in old age'], ['die Absicherung der Familie', 'финансовая защита семьи', 'protection for one’s family']])
  ] });

  // Existing cards that belong to these topics too.
  [
    ['b1-g2-werkzeug', 'b2_diy'],
    ['b1-g2-hammer', 'b2_diy'],
    ['b1-g2-nagel', 'b2_diy'],
    ['w8-bohrmaschine', 'b2_diy'],
    ['w8-wasserwaage', 'b2_diy'],
    ['b1-g2-kleben', 'b2_diy'],
    ['w5-abdichten', 'b2_diy'],
    ['b2-d23-rohrbruch', 'b2_diy'],
    ['w8-verstopft', 'b2_diy'],
    ['b1-m2-heizkoerper', 'b2_diy'],
    ['b1-home-steckdose', 'b2_diy'],
    ['b1-g2-stecker', 'b2_diy'],
    ['b1-m3-handwerker', 'b2_diy'],
    ['b1-g2-gebrauchsanweisung', 'b2_diy'],
    ['b1-g2-basteln', 'b2_diy'],
    ['pro-new-kostenvoranschlag', 'b2_diy'],
    ['b2-recht-haftpflichtversicherung', 'b2_insurance'],
    ['w8-rechtsschutzversicherung', 'b2_insurance'],
    ['b2-recht-haften', 'b2_insurance'],
    ['b1-health-schaden', 'b2_insurance'],
    ['w7-totalschaden', 'b2_insurance'],
    ['b2-m2-schadensersatz', 'b2_insurance'],
    ['b2-beruf-kuendigungsfrist', 'b2_insurance'],
    ['w6-fahrlaessig', 'b2_insurance'],
    ['pro-b6-kulanz', 'b2_insurance'],
    ['w5-kleingedruckte', 'b2_insurance']
  ].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
})();
