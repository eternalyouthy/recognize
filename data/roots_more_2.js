/* German verb root families, batch 3 (2026-12-23): 24 everyday verbs that had no family yet. Loaded after memberships.js; existing cards join by id (E), so nothing is duplicated. */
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
    if (!it) { P.loadErrors.push('roots_more_2: no card ' + id); return null; }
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

  R('bringen', 'приносить, привозить', 'to bring, take',
    ['Неправильный глагол смешанного типа: bringt — brachte — hat gebracht. Главная тройка: mitbringen (принести с собой), beibringen (научить), verbringen (провести время). Устойчиво: etwas auf den Punkt bringen — сказать самую суть.',
     'Mixed irregular verb: bringt — brachte — hat gebracht. The key three: mitbringen (bring along), beibringen (teach), verbringen (spend time). Fixed phrase: etwas auf den Punkt bringen — to put it in a nutshell.'], [
    V('r4-bringen-bringen', 'bringen', ['bringt', 'brachte', 'hat gebracht'], 'приносить, привозить; отводить', 'to bring; to take (somewhere)',
      ex('Kannst du mir bitte ein Glas Wasser [[bringen]]?', 'Можешь, пожалуйста, принести мне стакан воды?', 'Could you bring me a glass of water, please?'), { base: true, level: 'B1' }),
    V('r4-bringen-mitbringen', 'mitbringen', ['bringt mit', 'brachte mit', 'hat mitgebracht'], 'приносить, привозить с собой', 'to bring along',
      ex('Soll ich zur Party etwas zu essen [[mitbringen]]?', 'Мне принести на вечеринку что-нибудь поесть?', 'Should I bring something to eat to the party?'), { core: true, prefix: 'mit', sep: 'trennbar', stress: 'mítbringen', morph: 'mit-bring-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 1, explain: { ru: 'mit- = с собой: принести вместе с собой.', en: 'mit- = with oneself: to bring along.' } } }),
    E('b2-x27-beibringen', { core: true, tr: 'figurative', level: 'B1' }),
    V('r4-bringen-verbringen', 'verbringen', ['verbringt', 'verbrachte', 'hat verbracht'], 'проводить (время)', 'to spend (time)',
      ex('Wir haben das Wochenende bei Freunden in Köln [[verbracht]].', 'Мы провели выходные у друзей в Кёльне.', 'We spent the weekend with friends in Cologne.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verbríngen', morph: 'ver-bring-en', tr: 'figurative', level: 'B1', pd: { ex: 0, meaning: 1, explain: { ru: 'ver- = про-: время проходит, расходуется.', en: 'ver- = time passing, being used up.' } } }),
    V('r4-bringen-unterbringen', 'unterbringen', ['bringt unter', 'brachte unter', 'hat untergebracht'], 'размещать, устраивать (на ночлег)', 'to accommodate, put up',
      ex('Die Gäste sind in einem Hotel am See [[untergebracht]].', 'Гостей разместили в отеле у озера.', 'The guests are staying in a hotel by the lake.'), { core: true, sep: 'trennbar', stress: 'únterbringen', morph: 'unter-bring-en', tr: 'figurative', level: 'B2' }),
    V('r4-bringen-anbringen', 'anbringen', ['bringt an', 'brachte an', 'hat angebracht'], 'прикреплять, вешать', 'to attach, put up',
      ex('Der Hausmeister hat neben der Tür ein Schild [[angebracht]].', 'Завхоз повесил рядом с дверью табличку.', 'The caretaker has put up a sign next to the door.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánbringen', morph: 'an-bring-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'an- = контакт с поверхностью: прикрепить.', en: 'an- = contact with a surface: to attach.' } } }),
    V('r4-bringen-umbringen', 'umbringen', ['bringt um', 'brachte um', 'hat umgebracht'], 'убивать', 'to kill',
      ex('In dem Krimi wird gleich am Anfang ein Anwalt [[umgebracht]].', 'В этом детективе в самом начале убивают адвоката.', 'A lawyer is killed right at the start of the crime novel.'), { prefix: 'um', sep: 'trennbar', stress: 'úmbringen', morph: 'um-bring-en', tr: 'opaque', level: 'B2' }),
    V('r4-bringen-durchbringen', 'durchbringen', ['bringt durch', 'brachte durch', 'hat durchgebracht'], 'прокормить; спасти (больного); провести (закон)', 'to support, pull through; to get through',
      ex('Sie musste die Kinder allein [[durchbringen]].', 'Ей пришлось одной поднимать детей.', 'She had to support the children on her own.'), { prefix: 'durch', sep: 'trennbar', stress: 'dúrchbringen', morph: 'durch-bring-en', tr: 'figurative', level: 'C1' })
  ]);

  R('bieten', 'предлагать, предоставлять', 'to offer',
    ['Сильный глагол: bietet — bot — hat geboten. Не путайте с bitten (просить: bat — gebeten) и beten (молиться). anbieten — предложить что-то человеку; bieten — предоставлять возможность; verbieten — запрещать.',
     'Strong verb: bietet — bot — hat geboten. Don’t confuse it with bitten (to ask: bat — gebeten) or beten (to pray). anbieten — to offer something to a person; bieten — to provide; verbieten — to forbid.'], [
    V('r4-bieten-bieten', 'bieten', ['bietet', 'bot', 'hat geboten'], 'предлагать, предоставлять; давать цену', 'to offer, provide; to bid',
      ex('Die Stadt [[bietet]] viele Möglichkeiten für Familien.', 'Город предлагает много возможностей для семей.', 'The city offers many opportunities for families.'), { base: true, level: 'B1' }),
    V('r4-bieten-anbieten', 'anbieten', ['bietet an', 'bot an', 'hat angeboten'], 'предлагать (кому-то)', 'to offer',
      ex('Darf ich Ihnen einen Kaffee [[anbieten]]?', 'Можно предложить вам кофе?', 'May I offer you a coffee?'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánbieten', morph: 'an-biet-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 3, explain: { ru: 'an- = направленность на человека: предложить кому-то.', en: 'an- = directed at a person: offer to someone.' } } }),
    V('r4-bieten-verbieten', 'verbieten', ['verbietet', 'verbot', 'hat verboten'], 'запрещать', 'to forbid, ban',
      ex('Mein Arzt hat mir den Kaffee [[verboten]].', 'Врач запретил мне кофе.', 'My doctor has forbidden me to drink coffee.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verbíeten', morph: 'ver-biet-en', tr: 'figurative', level: 'B1' }),
    V('r4-bieten-ueberbieten', 'überbieten', ['überbietet', 'überbot', 'hat überboten'], 'превзойти, перебить цену', 'to outbid, surpass',
      ex('Bei der Auktion wurde sie in letzter Sekunde [[überboten]].', 'На аукционе её цену перебили в последнюю секунду.', 'She was outbid at the auction at the last second.'), { core: true, prefix: 'über', sep: 'untrennbar', stress: 'überbíeten', morph: 'über-biet-en', tr: 'transparent', level: 'C1', pd: { ex: 0, meaning: 1, explain: { ru: 'über- = превышение: дать больше, чем другой.', en: 'über- = exceeding: offer more than someone else.' } } }),
    N('r4-bieten-anbieter', 'der', 'Anbieter', 'die Anbieter', 'поставщик услуг, провайдер', 'provider, supplier',
      ex('Ich habe den [[Anbieter]] gewechselt und zahle jetzt weniger für Strom.', 'Я сменил поставщика и теперь плачу за электричество меньше.', 'I switched provider and now pay less for electricity.'), { core: true, level: 'B1' }),
    N('r4-bieten-gebiet', 'das', 'Gebiet', 'die Gebiete', 'область, территория; сфера', 'area, region; field',
      ex('Auf diesem [[Gebiet]] kennt sie sich hervorragend aus.', 'В этой области она прекрасно разбирается.', 'She knows a great deal about this field.'), { core: true, level: 'B1' }),
    N('r4-bieten-gebot', 'das', 'Gebot', 'die Gebote', 'заповедь; ставка (на аукционе); требование', 'commandment; bid; requirement',
      ex('Das höchste [[Gebot]] lag bei 5.000 Euro.', 'Самая высокая ставка составила 5000 евро.', 'The highest bid was 5,000 euros.'), { level: 'C1' })
  ]);

  R('lesen', 'читать', 'to read',
    ['Сильный глагол: liest — las — hat gelesen. Исходное значение — «собирать» (сравните Weinlese — сбор винограда), отсюда auslesen и verlesen. Повседневное: vorlesen (читать вслух), durchlesen (прочитать целиком), nachlesen (посмотреть в книге).',
     'Strong verb: liest — las — hat gelesen. Its older meaning is “to gather” (cf. Weinlese — grape harvest). Everyday verbs: vorlesen (read aloud), durchlesen (read through), nachlesen (look up in a text).'], [
    V('r4-lesen-lesen', 'lesen', ['liest', 'las', 'hat gelesen'], 'читать', 'to read',
      ex('Im Urlaub [[lese]] ich am liebsten Krimis.', 'В отпуске я больше всего люблю читать детективы.', 'On holiday I like reading crime novels best.'), { base: true, level: 'B1' }),
    V('r4-lesen-vorlesen', 'vorlesen', ['liest vor', 'las vor', 'hat vorgelesen'], 'читать вслух', 'to read aloud',
      ex('Kannst du mir die Nachricht bitte [[vorlesen]]?', 'Можешь прочитать мне сообщение вслух?', 'Could you read the message to me, please?'), { core: true, prefix: 'vor', sep: 'trennbar', stress: 'vórlesen', morph: 'vor-les-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 2, explain: { ru: 'vor- = показать вслух, перед слушателем.', en: 'vor- = perform in front of a listener.' } } }),
    V('r4-lesen-durchlesen', 'durchlesen', ['liest durch', 'las durch', 'hat durchgelesen'], 'прочитать целиком', 'to read through',
      ex('Bitte [[lesen]] Sie den Text zuerst ganz [[durch]].', 'Пожалуйста, сначала прочитайте текст целиком.', 'Please read the text all the way through first.'), { core: true, prefix: 'durch', sep: 'trennbar', stress: 'dúrchlesen', morph: 'durch-les-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 0, explain: { ru: 'durch- = от начала до конца.', en: 'durch- = from beginning to end.' } } }),
    V('r4-lesen-nachlesen', 'nachlesen', ['liest nach', 'las nach', 'hat nachgelesen'], 'посмотреть, проверить (в тексте)', 'to look up, read up on',
      ex('Die genauen Regeln kannst du auf der Website [[nachlesen]].', 'Точные правила можно посмотреть на сайте.', 'You can look up the exact rules on the website.'), { core: true, prefix: 'nach', sep: 'trennbar', stress: 'náchlesen', morph: 'nach-les-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'nach- = проверить, уточнить по источнику.', en: 'nach- = check by going back to a source.' } } }),
    V('r4-lesen-ablesen', 'ablesen', ['liest ab', 'las ab', 'hat abgelesen'], 'считывать (показания); читать по бумажке', 'to read off, read (a meter)',
      ex('Morgen kommt jemand, um den Zähler [[abzulesen]].', 'Завтра придут снять показания счётчика.', 'Someone is coming to read the meter tomorrow.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'áblesen', morph: 'ab-les-en', tr: 'transparent', level: 'B2' }),
    V('r4-lesen-einlesen', 'einlesen', ['liest ein', 'las ein', 'hat eingelesen'], 'считывать (данные); (sich) вчитаться', 'to read in, scan; (sich) to get into (a topic)',
      ex('Das Programm [[liest]] die Tabelle automatisch [[ein]].', 'Программа автоматически считывает таблицу.', 'The program reads in the table automatically.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinlesen', morph: 'ein-les-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'ein- = ввод внутрь системы.', en: 'ein- = input into a system.' } } }),
    V('r4-lesen-verlesen', 'sich verlesen', ['verliest sich', 'verlas sich', 'hat sich verlesen'], 'ошибиться при чтении', 'to misread',
      ex('Entschuldigung, ich habe mich [[verlesen]] – es sind 50, nicht 15 Euro.', 'Простите, я неправильно прочитал — 50, а не 15 евро.', 'Sorry, I misread it – it’s 50 euros, not 15.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verlésen', morph: 'ver-les-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'sich ver- = сделать ошибку.', en: 'sich ver- = to make a mistake.' } } }),
    N('r4-lesen-leser', 'der', 'Leser', 'die Leser', 'читатель', 'reader',
      ex('Viele [[Leser]] haben sich über den Artikel beschwert.', 'Многие читатели пожаловались на статью.', 'Many readers complained about the article.'), { core: true, level: 'B1' }),
    W('r4-lesen-lesbar', 'adj', 'lesbar', 'читаемый, разборчивый', 'legible, readable',
      ex('Seine Handschrift ist kaum [[lesbar]].', 'Его почерк почти неразборчив.', 'His handwriting is barely legible.'), { level: 'B2' })
  ]);

  R('spielen', 'играть', 'to play',
    ['Слабый глагол: spielt — spielte — hat gespielt. Играют «во что-то» и «на чём-то» без предлога: Fußball spielen, Klavier spielen. Устойчиво: eine Rolle spielen — играть роль, иметь значение.',
     'Weak verb: spielt — spielte — hat gespielt. No preposition for games or instruments: Fußball spielen, Klavier spielen. Fixed phrase: eine Rolle spielen — to matter.'], [
    V('r4-spielen-spielen', 'spielen', ['spielt', 'spielte', 'hat gespielt'], 'играть', 'to play',
      ex('Meine Tochter [[spielt]] seit drei Jahren Geige.', 'Моя дочь уже три года играет на скрипке.', 'My daughter has been playing the violin for three years.'), { base: true, level: 'B1' }),
    V('r4-spielen-mitspielen', 'mitspielen', ['spielt mit', 'spielte mit', 'hat mitgespielt'], 'играть вместе, участвовать; подыгрывать', 'to join in, play along',
      ex('Dürfen wir auch [[mitspielen]]?', 'Можно нам тоже с вами поиграть?', 'Can we join in too?'), { core: true, prefix: 'mit', sep: 'trennbar', stress: 'mítspielen', morph: 'mit-spiel-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 0, explain: { ru: 'mit- = вместе с другими.', en: 'mit- = together with others.' } } }),
    V('r4-spielen-abspielen', 'abspielen', ['spielt ab', 'spielte ab', 'hat abgespielt'], 'проигрывать (запись); (sich) происходить', 'to play (a recording); (sich) to take place',
      ex('Mein Laptop kann das Video nicht [[abspielen]].', 'Мой ноутбук не может воспроизвести это видео.', 'My laptop can’t play the video.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábspielen', morph: 'ab-spiel-en', tr: 'figurative', level: 'B2' }),
    V('r4-spielen-anspielen', 'anspielen', ['spielt an', 'spielte an', 'hat angespielt'], 'намекать (на что-то)', 'to allude (to)',
      ex('Worauf willst du damit [[anspielen]]?', 'На что ты этим намекаешь?', 'What are you alluding to?'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánspielen', morph: 'an-spiel-en', tr: 'figurative', level: 'C1', note: ['auf + Akk.', 'auf + Akk.'] }),
    V('r4-spielen-verspielen', 'verspielen', ['verspielt', 'verspielte', 'hat verspielt'], 'проиграть (деньги); лишиться (доверия)', 'to gamble away; to squander',
      ex('Mit dieser Lüge hat er unser Vertrauen [[verspielt]].', 'Этой ложью он лишился нашего доверия.', 'He lost our trust with that lie.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verspíelen', morph: 'ver-spiel-en', tr: 'figurative', level: 'C1', pd: { ex: 0, meaning: 1, explain: { ru: 'ver- = израсходовать, лишиться в игре.', en: 'ver- = use up, lose by playing.' } } }),
    V('r4-spielen-durchspielen', 'durchspielen', ['spielt durch', 'spielte durch', 'hat durchgespielt'], 'проиграть (сценарии), пройти игру целиком', 'to run through; to complete (a game)',
      ex('Wir haben alle Möglichkeiten im Kopf [[durchgespielt]].', 'Мы мысленно проиграли все варианты.', 'We ran through all the possibilities in our heads.'), { prefix: 'durch', sep: 'trennbar', stress: 'dúrchspielen', morph: 'durch-spiel-en', tr: 'transparent', level: 'C1', pd: { ex: 0, meaning: 0, explain: { ru: 'durch- = от начала до конца.', en: 'durch- = from start to finish.' } } }),
    N('r4-spielen-spiel', 'das', 'Spiel', 'die Spiele', 'игра; матч', 'game; match',
      ex('Das [[Spiel]] endete unentschieden.', 'Матч закончился вничью.', 'The match ended in a draw.'), { core: true, level: 'B1' }),
    N('r4-spielen-spieler', 'der', 'Spieler', 'die Spieler', 'игрок', 'player',
      ex('Der beste [[Spieler]] ist leider verletzt.', 'Лучший игрок, к сожалению, травмирован.', 'Unfortunately the best player is injured.'), { core: true, level: 'B1' }),
    N('r4-spielen-beispiel', 'das', 'Beispiel', 'die Beispiele', 'пример', 'example',
      ex('Können Sie mir ein [[Beispiel]] nennen?', 'Можете привести мне пример?', 'Can you give me an example?'), { core: true, tr: 'opaque', level: 'B1', note: ['Исторически не от spielen: ср.-в.-нем. bīspel, где spel — «рассказ»; с Spiel сближено позже.', 'Not historically from spielen: Middle High German bīspel, where spel meant “tale”; it was associated with Spiel later.'] }),
    N('r4-spielen-spielzeug', 'das', 'Spielzeug', 'die Spielzeuge', 'игрушка', 'toy',
      ex('Überall im Wohnzimmer liegt [[Spielzeug]].', 'По всей гостиной валяются игрушки.', 'There are toys all over the living room.'), { level: 'B1' })
  ]);

  R('leiten', 'руководить; проводить, направлять', 'to lead, manage; to conduct',
    ['Слабый глагол: leitet — leitete — hat geleitet. Общий смысл — направлять: людей (eine Abteilung leiten), воду и ток (Leitung), мысль (ableiten, herleiten), письмо (weiterleiten).',
     'Weak verb: leitet — leitete — hat geleitet. Core idea — to direct: people (eine Abteilung leiten), water and current (Leitung), a thought (ableiten, herleiten), an email (weiterleiten).'], [
    V('r4-leiten-leiten', 'leiten', ['leitet', 'leitete', 'hat geleitet'], 'руководить; проводить (ток)', 'to manage, lead; to conduct (electricity)',
      ex('Frau Yılmaz [[leitet]] die Abteilung seit zwei Jahren.', 'Госпожа Йылмаз руководит отделом уже два года.', 'Ms Yılmaz has been managing the department for two years.'), { base: true, level: 'B1' }),
    V('r4-leiten-ableiten', 'ableiten', ['leitet ab', 'leitete ab', 'hat abgeleitet'], 'выводить (следствие, слово); отводить', 'to derive, deduce; to divert',
      ex('Aus den Zahlen lässt sich kein Trend [[ableiten]].', 'Из этих цифр нельзя вывести тенденцию.', 'No trend can be derived from the figures.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábleiten', morph: 'ab-leit-en', tr: 'transparent', level: 'C1', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = отвести от источника, вывести из него.', en: 'ab- = lead away from a source.' } } }),
    V('r4-leiten-einleiten', 'einleiten', ['leitet ein', 'leitete ein', 'hat eingeleitet'], 'начинать, вводить; возбуждать (дело)', 'to introduce, initiate',
      ex('Die Behörde hat ein Verfahren gegen die Firma [[eingeleitet]].', 'Ведомство возбудило дело против фирмы.', 'The authority has initiated proceedings against the company.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinleiten', morph: 'ein-leit-en', tr: 'figurative', level: 'B2', pd: { ex: 0, meaning: 2, explain: { ru: 'ein- = ввести в действие, запустить.', en: 'ein- = set in motion.' } } }),
    V('r4-leiten-anleiten', 'anleiten', ['leitet an', 'leitete an', 'hat angeleitet'], 'наставлять, обучать на практике', 'to guide, instruct',
      ex('Erfahrene Kollegen [[leiten]] die Azubis [[an]].', 'Опытные коллеги обучают учеников.', 'Experienced colleagues instruct the trainees.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánleiten', morph: 'an-leit-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 3, explain: { ru: 'an- = направить кого-то: показать, как делать.', en: 'an- = directed at someone: show how it’s done.' } } }),
    V('r4-leiten-verleiten', 'verleiten', ['verleitet', 'verleitete', 'hat verleitet'], 'соблазнять, подбивать', 'to tempt, lead astray',
      ex('Rabatte [[verleiten]] uns dazu, Unnötiges zu kaufen.', 'Скидки соблазняют нас покупать ненужное.', 'Discounts tempt us into buying unnecessary things.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verléiten', morph: 'ver-leit-en', tr: 'figurative', level: 'C1' }),
    E('pro-m4-weiterleiten', { core: true, tr: 'transparent', level: 'B2' }),
    E('pro-m4-umleiten', { core: true, prefix: 'um', sep: 'trennbar', stress: 'úmleiten', morph: 'um-leit-en', tr: 'transparent', level: 'B2' }),
    N('r4-leiten-leiter', 'der', 'Leiter', 'die Leiter', 'руководитель', 'head, manager',
      ex('Der [[Leiter]] der Schule begrüßt die neuen Schüler.', 'Директор школы приветствует новых учеников.', 'The head of the school welcomes the new pupils.'), { core: true, level: 'B1', note: ['Не путать: die Leiter — «лестница (стремянка)».', 'Don’t confuse with die Leiter — “ladder”.'] }),
    N('r4-leiten-anleitung', 'die', 'Anleitung', 'die Anleitungen', 'инструкция, руководство', 'instructions, guide',
      ex('Ohne [[Anleitung]] kann ich das Regal nicht aufbauen.', 'Без инструкции я не соберу этот стеллаж.', 'I can’t put the shelf together without instructions.'), { core: true, level: 'B1' }),
    N('r4-leiten-einleitung', 'die', 'Einleitung', 'die Einleitungen', 'введение, вступление', 'introduction',
      ex('Die [[Einleitung]] sollte höchstens eine Seite lang sein.', 'Введение должно занимать не больше страницы.', 'The introduction should be no more than one page long.'), { level: 'B2' })
  ]);

  R('holen', '(с)ходить и принести, забирать', 'to fetch, get',
    ['Слабый глагол: holt — holte — hat geholt. holen = «сходить и принести» в одном слове: Ich hole Brot. abholen — забрать человека или посылку; nachholen — наверстать; wiederholen (неотделяемый!) — повторить.',
     'Weak verb: holt — holte — hat geholt. holen = go and get: Ich hole Brot. abholen — pick up a person or parcel; nachholen — catch up on; wiederholen (inseparable!) — repeat.'], [
    V('r4-holen-holen', 'holen', ['holt', 'holte', 'hat geholt'], 'сходить и принести, взять; вызвать', 'to fetch, get',
      ex('Ich [[hole]] schnell Brötchen vom Bäcker.', 'Я быстро схожу за булочками в пекарню.', 'I’ll just get some rolls from the baker’s.'), { base: true, level: 'B1' }),
    V('r4-holen-abholen', 'abholen', ['holt ab', 'holte ab', 'hat abgeholt'], 'забирать; встречать', 'to pick up, collect',
      ex('Kannst du mich um acht am Bahnhof [[abholen]]?', 'Можешь забрать меня в восемь с вокзала?', 'Can you pick me up from the station at eight?'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábholen', morph: 'ab-hol-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = забрать оттуда, отделить от места.', en: 'ab- = take away from a place.' } } }),
    V('r4-holen-nachholen', 'nachholen', ['holt nach', 'holte nach', 'hat nachgeholt'], 'наверстать, сделать позже', 'to catch up on, make up for',
      ex('Die verpasste Prüfung kann ich im Herbst [[nachholen]].', 'Пропущенный экзамен я могу сдать осенью.', 'I can make up the missed exam in autumn.'), { core: true, prefix: 'nach', sep: 'trennbar', stress: 'náchholen', morph: 'nach-hol-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 2, explain: { ru: 'nach- = сделать позже, догнать.', en: 'nach- = do later, catch up.' } } }),
    V('r4-holen-einholen', 'einholen', ['holt ein', 'holte ein', 'hat eingeholt'], 'догнать; запросить (разрешение, предложения)', 'to catch up with; to obtain (permission, quotes)',
      ex('Vor dem Umbau müssen wir drei Angebote [[einholen]].', 'Перед перестройкой нам нужно запросить три сметы.', 'We have to obtain three quotes before the renovation.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinholen', morph: 'ein-hol-en', tr: 'figurative', level: 'B2' }),
    V('r4-holen-wiederholen', 'wiederholen', ['wiederholt', 'wiederholte', 'hat wiederholt'], 'повторять', 'to repeat, revise',
      ex('Könnten Sie die Frage bitte [[wiederholen]]?', 'Не могли бы вы повторить вопрос?', 'Could you repeat the question, please?'), { core: true, sep: 'untrennbar', stress: 'wiederhólen', morph: 'wieder-hol-en', tr: 'figurative', level: 'B1' }),
    V('r4-holen-herausholen', 'herausholen', ['holt heraus', 'holte heraus', 'hat herausgeholt'], 'доставать, извлекать; выжать максимум', 'to get out, extract; to get the most out of',
      ex('Wir müssen aus dem kleinen Budget das Beste [[herausholen]].', 'Нам нужно выжать максимум из маленького бюджета.', 'We have to get the most out of the small budget.'), { sep: 'trennbar', stress: 'heráusholen', morph: 'heraus-hol-en', tr: 'transparent', level: 'B2' }),
    N('r4-holen-wiederholung', 'die', 'Wiederholung', 'die Wiederholungen', 'повторение', 'repetition, revision',
      ex('Ohne regelmäßige [[Wiederholung]] vergisst man die Wörter schnell.', 'Без регулярного повторения слова быстро забываются.', 'Without regular revision you soon forget the words.'), { core: true, level: 'B1' })
  ]);

  R('wirken', 'действовать; казаться', 'to have an effect; to seem',
    ['Слабый глагол: wirkt — wirkte — hat gewirkt. Два главных смысла: «оказывать действие» (Die Tablette wirkt) и «производить впечатление» (Er wirkt müde). Отсюда Wirkung, wirklich, verwirklichen.',
     'Weak verb: wirkt — wirkte — hat gewirkt. Two main meanings: “to take effect” (Die Tablette wirkt) and “to come across as” (Er wirkt müde). Hence Wirkung, wirklich, verwirklichen.'], [
    V('r4-wirken-wirken', 'wirken', ['wirkt', 'wirkte', 'hat gewirkt'], 'действовать (о лекарстве); казаться, производить впечатление', 'to take effect; to seem, come across',
      [ex('Die Tablette [[wirkt]] nach etwa zwanzig Minuten.', 'Таблетка начинает действовать примерно через двадцать минут.', 'The tablet takes effect after about twenty minutes.'),
       ex('Auf mich [[wirkt]] er sehr ruhig.', 'Мне он кажется очень спокойным.', 'He seems very calm to me.')], { base: true, level: 'B1' }),
    V('r4-wirken-mitwirken', 'mitwirken', ['wirkt mit', 'wirkte mit', 'hat mitgewirkt'], 'участвовать, содействовать', 'to take part, contribute',
      ex('An dem Film haben über hundert Personen [[mitgewirkt]].', 'В создании фильма участвовало более ста человек.', 'Over a hundred people contributed to the film.'), { core: true, prefix: 'mit', sep: 'trennbar', stress: 'mítwirken', morph: 'mit-wirk-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'mit- = действовать вместе с другими.', en: 'mit- = act together with others.' } } }),
    V('r4-wirken-auswirken', 'sich auswirken', ['wirkt sich aus', 'wirkte sich aus', 'hat sich ausgewirkt'], 'сказываться, влиять', 'to affect, have an impact',
      ex('Schlafmangel [[wirkt]] sich negativ auf die Leistung [[aus]].', 'Недосып негативно сказывается на работоспособности.', 'Lack of sleep has a negative effect on performance.'), { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áuswirken', morph: 'aus-wirk-en', tr: 'transparent', level: 'B2', note: ['sich auswirken auf + Akk.', 'sich auswirken auf + Akk.'] }),
    V('r4-wirken-einwirken', 'einwirken', ['wirkt ein', 'wirkte ein', 'hat eingewirkt'], 'воздействовать; впитываться', 'to act on; to soak in',
      ex('Lassen Sie das Mittel zehn Minuten [[einwirken]].', 'Дайте средству подействовать десять минут.', 'Leave the product to work for ten minutes.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinwirken', morph: 'ein-wirk-en', tr: 'transparent', level: 'C1', pd: { ex: 0, meaning: 0, explain: { ru: 'ein- = внутрь: действовать на что-то вглубь.', en: 'ein- = into: act on something from outside.' } } }),
    V('r4-wirken-verwirklichen', 'verwirklichen', ['verwirklicht', 'verwirklichte', 'hat verwirklicht'], 'осуществлять, воплощать', 'to realise, make come true',
      ex('Mit dem Café hat sie ihren Traum [[verwirklicht]].', 'Открыв кафе, она осуществила свою мечту.', 'With the café she made her dream come true.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verwírklichen', morph: 'ver-wirklich-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 2, explain: { ru: 'ver- + прилагательное: сделать действительным (wirklich).', en: 'ver- + adjective: make real (wirklich).' } } }),
    W('r4-wirken-wirklich', 'adverb', 'wirklich', 'действительно, правда', 'really',
      ex('Hast du das [[wirklich]] gesagt?', 'Ты правда это сказал?', 'Did you really say that?'), { core: true, level: 'B1' }),
    N('r4-wirken-wirklichkeit', 'die', 'Wirklichkeit', '', 'действительность', 'reality',
      ex('In [[Wirklichkeit]] war alles viel komplizierter.', 'В действительности всё было гораздо сложнее.', 'In reality everything was much more complicated.'), { core: true, level: 'B1' }),
    W('r4-wirken-wirksam', 'adj', 'wirksam', 'действенный, эффективный', 'effective',
      ex('Gegen dieses Virus gibt es noch kein [[wirksames]] Medikament.', 'Против этого вируса ещё нет эффективного лекарства.', 'There is no effective drug against this virus yet.'), { core: true, level: 'B2' })
  ]);

  R('steigen', 'подниматься, расти', 'to climb, rise',
    ['Сильный глагол с sein: steigt — stieg — ist gestiegen. Транспорт: einsteigen, aussteigen, umsteigen. Цифры: Die Preise steigen. steigern (слабый) — повышать самому.',
     'Strong verb with sein: steigt — stieg — ist gestiegen. Transport: einsteigen, aussteigen, umsteigen. Figures: Die Preise steigen. steigern (weak) — to increase something.'], [
    V('r4-steigen-steigen', 'steigen', ['steigt', 'stieg', 'ist gestiegen'], 'подниматься; расти (о ценах)', 'to climb; to rise',
      ex('Die Preise für Lebensmittel sind stark [[gestiegen]].', 'Цены на продукты сильно выросли.', 'Food prices have risen sharply.'), { base: true, level: 'B1' }),
    E('b1-travel-einsteigen', { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinsteigen', morph: 'ein-steig-en', tr: 'transparent', level: 'B1' }),
    E('b1-travel-aussteigen', { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áussteigen', morph: 'aus-steig-en', tr: 'transparent', level: 'B1' }),
    E('b1-travel-umsteigen', { core: true, prefix: 'um', sep: 'trennbar', stress: 'úmsteigen', morph: 'um-steig-en', tr: 'transparent', level: 'B1' }),
    V('r4-steigen-aufsteigen', 'aufsteigen', ['steigt auf', 'stieg auf', 'ist aufgestiegen'], 'подниматься; продвигаться по службе', 'to rise; to be promoted',
      ex('Sie ist in nur drei Jahren zur Teamleiterin [[aufgestiegen]].', 'Всего за три года она выросла до руководителя группы.', 'She rose to team leader in just three years.'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufsteigen', morph: 'auf-steig-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'auf- = вверх: по лестнице или по службе.', en: 'auf- = upwards: on a ladder or in a career.' } } }),
    V('r4-steigen-absteigen', 'absteigen', ['steigt ab', 'stieg ab', 'ist abgestiegen'], 'спускаться, слезать; вылететь (из лиги)', 'to get off, descend; to be relegated',
      ex('An der steilen Stelle musste ich vom Rad [[absteigen]].', 'На крутом участке мне пришлось слезть с велосипеда.', 'I had to get off my bike on the steep section.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábsteigen', morph: 'ab-steig-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'ab- = вниз, с поверхности.', en: 'ab- = down, off a surface.' } } }),
    V('r4-steigen-uebersteigen', 'übersteigen', ['übersteigt', 'überstieg', 'hat überstiegen'], 'превышать', 'to exceed',
      ex('Die Kosten [[übersteigen]] unser Budget bei Weitem.', 'Расходы намного превышают наш бюджет.', 'The costs far exceed our budget.'), { core: true, prefix: 'über', sep: 'untrennbar', stress: 'überstéigen', morph: 'über-steig-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'über- = сверх предела.', en: 'über- = beyond a limit.' } } }),
    V('r4-steigen-steigern', 'steigern', ['steigert', 'steigerte', 'hat gesteigert'], 'повышать, усиливать', 'to increase, boost',
      ex('Durch die neue Maschine konnten wir die Produktion [[steigern]].', 'Благодаря новому станку нам удалось увеличить производство.', 'The new machine enabled us to increase production.'), { core: true, level: 'B2' }),
    N('r4-steigen-steigerung', 'die', 'Steigerung', 'die Steigerungen', 'повышение, рост', 'increase',
      ex('Eine [[Steigerung]] von zehn Prozent ist realistisch.', 'Рост на десять процентов реалистичен.', 'An increase of ten per cent is realistic.'), { level: 'B2' }),
    N('r4-steigen-anstieg', 'der', 'Anstieg', 'die Anstiege', 'рост, подъём', 'rise, increase',
      ex('Der [[Anstieg]] der Temperaturen ist deutlich messbar.', 'Рост температур чётко измерим.', 'The rise in temperatures is clearly measurable.'), { level: 'B2' })
  ]);

  R('leben', 'жить', 'to live',
    ['Слабый глагол: lebt — lebte — hat gelebt. leben — «жить» вообще, wohnen — «проживать» по адресу. erleben — пережить, испытать; überleben — выжить.',
     'Weak verb: lebt — lebte — hat gelebt. leben = be alive / live in general, wohnen = reside at an address. erleben — to experience; überleben — to survive.'], [
    V('r4-leben-leben', 'leben', ['lebt', 'lebte', 'hat gelebt'], 'жить', 'to live',
      ex('Meine Großeltern [[leben]] seit vierzig Jahren in Bremen.', 'Мои бабушка и дедушка сорок лет живут в Бремене.', 'My grandparents have lived in Bremen for forty years.'), { base: true, level: 'B1' }),
    V('r4-leben-erleben', 'erleben', ['erlebt', 'erlebte', 'hat erlebt'], 'переживать, испытать', 'to experience',
      ex('So einen heißen Sommer habe ich noch nie [[erlebt]].', 'Такого жаркого лета у меня ещё никогда не было.', 'I’ve never experienced such a hot summer.'), { core: true, prefix: 'er', sep: 'untrennbar', stress: 'erlében', morph: 'er-leb-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 1, explain: { ru: 'er- = получить в результате: приобрести опыт.', en: 'er- = gain as a result: acquire an experience.' } } }),
    V('r4-leben-ueberleben', 'überleben', ['überlebt', 'überlebte', 'hat überlebt'], 'выжить, пережить', 'to survive',
      ex('Zum Glück haben alle Insassen den Unfall [[überlebt]].', 'К счастью, все пассажиры выжили в аварии.', 'Fortunately all the passengers survived the accident.'), { core: true, prefix: 'über', sep: 'untrennbar', stress: 'überlében', morph: 'über-leb-en', tr: 'transparent', level: 'B2' }),
    V('r4-leben-einleben', 'sich einleben', ['lebt sich ein', 'lebte sich ein', 'hat sich eingelebt'], 'обжиться, освоиться', 'to settle in',
      ex('Nach einem halben Jahr hatte ich mich gut [[eingelebt]].', 'Через полгода я хорошо освоился.', 'After six months I had settled in well.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinleben', morph: 'ein-leb-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 3, explain: { ru: 'ein- = привыкание, вход в новое состояние.', en: 'ein- = getting used to something.' } } }),
    V('r4-leben-aufleben', 'aufleben', ['lebt auf', 'lebte auf', 'ist aufgelebt'], 'оживать, воспрянуть духом', 'to revive, liven up',
      ex('Seit sie wieder arbeitet, ist sie richtig [[aufgelebt]].', 'С тех пор как она снова работает, она просто ожила.', 'She’s really come alive since she went back to work.'), { prefix: 'auf', sep: 'trennbar', stress: 'áufleben', morph: 'auf-leb-en', tr: 'figurative', level: 'C1' }),
    N('r4-leben-das-leben', 'das', 'Leben', 'die Leben', 'жизнь', 'life',
      ex('Das [[Leben]] auf dem Land ist ruhiger.', 'Жизнь в деревне спокойнее.', 'Life in the country is quieter.'), { core: true, level: 'B1' }),
    W('r4-leben-lebendig', 'adj', 'lebendig', 'живой, оживлённый', 'alive; lively',
      ex('Sie erzählt so [[lebendig]], dass man alles vor sich sieht.', 'Она рассказывает так живо, что всё представляешь.', 'She tells stories so vividly that you can picture everything.'), { core: true, level: 'B1' }),
    E('b1-leisure-erlebnis', { core: true, level: 'B1' })
  ]);

  R('lernen', 'учиться, учить', 'to learn',
    ['Слабый глагол: lernt — lernte — hat gelernt. lernen — учить самому, lehren / beibringen — учить других, studieren — учиться в вузе. kennenlernen — познакомиться.',
     'Weak verb: lernt — lernte — hat gelernt. lernen — to learn, lehren / beibringen — to teach, studieren — to study at university. kennenlernen — to get to know.'], [
    V('r4-lernen-lernen', 'lernen', ['lernt', 'lernte', 'hat gelernt'], 'учить(ся)', 'to learn, study',
      ex('Ich [[lerne]] jeden Tag zehn neue Wörter.', 'Я каждый день учу десять новых слов.', 'I learn ten new words every day.'), { base: true, level: 'B1' }),
    V('r4-lernen-kennenlernen', 'kennenlernen', ['lernt kennen', 'lernte kennen', 'hat kennengelernt'], 'познакомиться', 'to meet, get to know',
      ex('Wo habt ihr euch [[kennengelernt]]?', 'Где вы познакомились?', 'Where did you two meet?'), { core: true, tr: 'transparent', level: 'B1' }),
    V('r4-lernen-verlernen', 'verlernen', ['verlernt', 'verlernte', 'hat verlernt'], 'разучиться', 'to forget how to',
      ex('Radfahren [[verlernt]] man nicht.', 'Ездить на велосипеде не разучишься.', 'You never forget how to ride a bike.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verlérnen', morph: 'ver-lern-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'ver- = исчезновение: навык пропал.', en: 'ver- = disappearance: the skill is gone.' } } }),
    V('r4-lernen-erlernen', 'erlernen', ['erlernt', 'erlernte', 'hat erlernt'], 'освоить (профессию, язык)', 'to learn, master',
      ex('Sie hat den Beruf ihrer Mutter [[erlernt]].', 'Она освоила профессию своей матери.', 'She learned her mother’s trade.'), { core: true, prefix: 'er', sep: 'untrennbar', stress: 'erlérnen', morph: 'er-lern-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'er- = довести до результата: овладеть.', en: 'er- = reach the result: master.' } } }),
    V('r4-lernen-umlernen', 'umlernen', ['lernt um', 'lernte um', 'hat umgelernt'], 'переучиваться', 'to retrain, relearn',
      ex('Mit fünfzig musste er noch einmal ganz [[umlernen]].', 'В пятьдесят ему пришлось полностью переучиваться.', 'At fifty he had to retrain completely.'), { core: true, prefix: 'um', sep: 'trennbar', stress: 'úmlernen', morph: 'um-lern-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'um- = переделка, смена: пере-.', en: 'um- = change: re-.' } } }),
    V('r4-lernen-dazulernen', 'dazulernen', ['lernt dazu', 'lernte dazu', 'hat dazugelernt'], 'узнавать новое, учиться дополнительно', 'to learn something new',
      ex('Man kann immer etwas [[dazulernen]].', 'Всегда можно научиться чему-то новому.', 'You can always learn something new.'), { sep: 'trennbar', stress: 'dazúlernen', morph: 'dazu-lern-en', tr: 'transparent', level: 'B2' }),
    N('r4-lernen-lernmaterial', 'das', 'Lernmaterial', 'die Lernmaterialien', 'учебный материал', 'learning material',
      ex('Das [[Lernmaterial]] steht online zur Verfügung.', 'Учебные материалы доступны онлайн.', 'The learning material is available online.'), { level: 'B2' })
  ]);

  R('messen', 'мерить, измерять', 'to measure',
    ['Сильный глагол: misst — maß — hat gemessen. Родня: das Maß (мера), mäßig (умеренный), die Messung. sich messen mit — меряться силами. Не путать с die Messe — ярмарка, месса.',
     'Strong verb: misst — maß — hat gemessen. Related: das Maß (measure), mäßig (moderate), die Messung. sich messen mit — to compete with. Unrelated: die Messe — trade fair, mass.'], [
    V('r4-messen-messen', 'messen', ['misst', 'maß', 'hat gemessen'], 'измерять', 'to measure',
      ex('Haben Sie schon Fieber [[gemessen]]?', 'Вы уже измерили температуру?', 'Have you taken your temperature yet?'), { base: true, level: 'B1' }),
    V('r4-messen-abmessen', 'abmessen', ['misst ab', 'maß ab', 'hat abgemessen'], 'отмерять', 'to measure out',
      ex('Bitte [[messen]] Sie genau 200 Milliliter Milch [[ab]].', 'Отмерьте, пожалуйста, ровно 200 миллилитров молока.', 'Please measure out exactly 200 millilitres of milk.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábmessen', morph: 'ab-mess-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = отделить нужную часть: от-мерить.', en: 'ab- = separate off the right amount.' } } }),
    V('r4-messen-ausmessen', 'ausmessen', ['misst aus', 'maß aus', 'hat ausgemessen'], 'обмерять (комнату)', 'to measure up',
      ex('Vor dem Möbelkauf sollten wir das Zimmer [[ausmessen]].', 'Перед покупкой мебели нам стоит обмерить комнату.', 'We should measure up the room before buying furniture.'), { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áusmessen', morph: 'aus-mess-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 2, explain: { ru: 'aus- = полностью, со всех сторон.', en: 'aus- = completely, all the dimensions.' } } }),
    V('r4-messen-vermessen', 'sich vermessen', ['vermisst sich', 'vermaß sich', 'hat sich vermessen'], 'ошибиться в замере', 'to measure wrongly',
      ex('Der Schrank passt nicht, ich habe mich [[vermessen]].', 'Шкаф не влезает, я ошибся в замерах.', 'The wardrobe doesn’t fit, I measured it wrong.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verméssen', morph: 'ver-mess-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'sich ver- = ошибка при действии.', en: 'sich ver- = make a mistake.' } } }),
    V('r4-messen-bemessen', 'bemessen', ['bemisst', 'bemaß', 'hat bemessen'], 'рассчитывать, определять размер', 'to calculate, assess',
      ex('Die Strafe wird nach dem Einkommen [[bemessen]].', 'Размер штрафа рассчитывают исходя из дохода.', 'The fine is calculated according to income.'), { prefix: 'be', sep: 'untrennbar', stress: 'beméssen', morph: 'be-mess-en', tr: 'transparent', level: 'C1' }),
    N('r4-messen-mass', 'das', 'Maß', 'die Maße', 'мера; размер', 'measure; dimension',
      ex('Für die Küche brauchen wir die genauen [[Maße]].', 'Для кухни нам нужны точные размеры.', 'We need the exact dimensions for the kitchen.'), { core: true, level: 'B2' }),
    W('r4-messen-maessig', 'adj', 'mäßig', 'умеренный; посредственный', 'moderate; mediocre',
      ex('Der Arzt empfiehlt [[mäßige]] Bewegung.', 'Врач рекомендует умеренную нагрузку.', 'The doctor recommends moderate exercise.'), { core: true, level: 'B2' })
  ]);

  R('schieben', 'двигать, толкать', 'to push, slide',
    ['Сильный глагол: schiebt — schob — hat geschoben. verschieben — перенести срок, самое нужное слово; aufschieben — откладывать «на потом» (прокрастинация — Aufschieberitis, шутливо).',
     'Strong verb: schiebt — schob — hat geschoben. verschieben — to postpone, the one you need most; aufschieben — to put off (jokingly: Aufschieberitis = procrastination).'], [
    V('r4-schieben-schieben', 'schieben', ['schiebt', 'schob', 'hat geschoben'], 'толкать, двигать, катить', 'to push, slide',
      ex('Das Fahrrad war kaputt, ich musste es nach Hause [[schieben]].', 'Велосипед сломался, мне пришлось катить его домой.', 'The bike was broken, I had to push it home.'), { base: true, level: 'B1' }),
    V('r4-schieben-verschieben', 'verschieben', ['verschiebt', 'verschob', 'hat verschoben'], 'переносить (срок); передвигать', 'to postpone; to move',
      ex('Können wir den Termin auf Freitag [[verschieben]]?', 'Можем ли мы перенести встречу на пятницу?', 'Can we move the appointment to Friday?'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verschíeben', morph: 'ver-schieb-en', tr: 'figurative', level: 'B1', pd: { ex: 0, meaning: 4, explain: { ru: 'ver- = переместить в другое место — и во времени.', en: 'ver- = shift to another place — or time.' } } }),
    V('r4-schieben-aufschieben', 'aufschieben', ['schiebt auf', 'schob auf', 'hat aufgeschoben'], 'откладывать', 'to put off',
      ex('Ich habe den Zahnarztbesuch zu lange [[aufgeschoben]].', 'Я слишком долго откладывал визит к стоматологу.', 'I’ve put off going to the dentist for too long.'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufschieben', morph: 'auf-schieb-en', tr: 'figurative', level: 'B2' }),
    V('r4-schieben-hinausschieben', 'hinausschieben', ['schiebt hinaus', 'schob hinaus', 'hat hinausgeschoben'], 'оттягивать (срок)', 'to put off, delay',
      ex('Sie [[schieben]] die Entscheidung immer weiter [[hinaus]].', 'Они всё дальше оттягивают решение.', 'They keep putting off the decision.'), { sep: 'trennbar', stress: 'hináusschieben', morph: 'hinaus-schieb-en', tr: 'figurative', level: 'C1' }),
    V('r4-schieben-abschieben', 'abschieben', ['schiebt ab', 'schob ab', 'hat abgeschoben'], 'депортировать; спихивать (вину)', 'to deport; to shift (blame)',
      ex('Er versucht, die Verantwortung auf andere [[abzuschieben]].', 'Он пытается спихнуть ответственность на других.', 'He’s trying to shift the responsibility onto others.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábschieben', morph: 'ab-schieb-en', tr: 'figurative', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = прочь от себя.', en: 'ab- = away from oneself.' } } }),
    V('r4-schieben-zuschieben', 'zuschieben', ['schiebt zu', 'schob zu', 'hat zugeschoben'], 'задвигать; сваливать (вину)', 'to push shut; to put (the blame) on',
      ex('Bitte [[schieben]] Sie die Tür leise [[zu]].', 'Пожалуйста, тихо задвиньте дверь.', 'Please slide the door shut quietly.'), { core: true, prefix: 'zu', sep: 'trennbar', stress: 'zúschieben', morph: 'zu-schieb-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'zu- = закрыть.', en: 'zu- = shut.' } } }),
    N('r4-schieben-verschiebung', 'die', 'Verschiebung', 'die Verschiebungen', 'перенос; сдвиг', 'postponement; shift',
      ex('Wir bitten um Verständnis für die [[Verschiebung]] des Konzerts.', 'Просим отнестись с пониманием к переносу концерта.', 'We ask for your understanding regarding the postponement of the concert.'), { core: true, level: 'B2' })
  ]);

  R('stoßen', 'толкать, ударять', 'to push, bump',
    ['Сильный глагол: stößt — stieß — hat / ist gestoßen. auf etwas stoßen (ist) — наткнуться; auf Kritik stoßen — встретить критику; anstoßen — чокнуться; verstoßen gegen — нарушить.',
     'Strong verb: stößt — stieß — hat / ist gestoßen. auf etwas stoßen (ist) — to come across; auf Kritik stoßen — to meet with criticism; anstoßen — to clink glasses; verstoßen gegen — to violate.'], [
    V('r4-stossen-stossen', 'stoßen', ['stößt', 'stieß', 'hat gestoßen'], 'толкать, ударять(ся); (ist) наткнуться', 'to push, bump; (ist) to come across',
      [ex('Ich habe mir den Kopf am Regal [[gestoßen]].', 'Я ударился головой о полку.', 'I bumped my head on the shelf.'),
       ex('Beim Aufräumen bin ich auf alte Briefe [[gestoßen]].', 'Во время уборки я наткнулся на старые письма.', 'I came across some old letters while tidying up.')], { base: true, level: 'B1' }),
    V('r4-stossen-anstossen', 'anstoßen', ['stößt an', 'stieß an', 'hat angestoßen'], 'чокаться; дать толчок', 'to clink glasses; to initiate',
      ex('Lasst uns auf das neue Jahr [[anstoßen]]!', 'Давайте чокнемся за Новый год!', 'Let’s drink to the new year!'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánstoßen', morph: 'an-stoß-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'an- = контакт: бокал касается бокала.', en: 'an- = contact: glass touches glass.' } } }),
    V('r4-stossen-abstossen', 'abstoßen', ['stößt ab', 'stieß ab', 'hat abgestoßen'], 'отталкивать; вызывать отвращение', 'to repel; to disgust',
      ex('Seine arrogante Art [[stößt]] viele [[ab]].', 'Его высокомерие многих отталкивает.', 'His arrogant manner puts many people off.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábstoßen', morph: 'ab-stoß-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = прочь: от-талкивать.', en: 'ab- = away: re-pel.' } } }),
    V('r4-stossen-umstossen', 'umstoßen', ['stößt um', 'stieß um', 'hat umgestoßen'], 'опрокидывать', 'to knock over',
      ex('Die Katze hat die Vase [[umgestoßen]].', 'Кошка опрокинула вазу.', 'The cat knocked over the vase.'), { core: true, prefix: 'um', sep: 'trennbar', stress: 'úmstoßen', morph: 'um-stoß-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'um- = опрокинуть.', en: 'um- = knock over.' } } }),
    V('r4-stossen-zusammenstossen', 'zusammenstoßen', ['stößt zusammen', 'stieß zusammen', 'ist zusammengestoßen'], 'столкнуться', 'to collide',
      ex('An der Kreuzung sind zwei Autos [[zusammengestoßen]].', 'На перекрёстке столкнулись две машины.', 'Two cars collided at the junction.'), { core: true, sep: 'trennbar', stress: 'zusámmenstoßen', morph: 'zusammen-stoß-en', tr: 'transparent', level: 'B2' }),
    E('b2-x27-verstossen', { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verstóßen', morph: 'ver-stoß-en', tr: 'figurative', level: 'B2' }),
    N('r4-stossen-zusammenstoss', 'der', 'Zusammenstoß', 'die Zusammenstöße', 'столкновение', 'collision, clash',
      ex('Bei dem [[Zusammenstoß]] wurde niemand verletzt.', 'При столкновении никто не пострадал.', 'Nobody was injured in the collision.'), { level: 'B2' }),
    N('r4-stossen-anstoss', 'der', 'Anstoß', 'die Anstöße', 'толчок, импульс', 'impetus, impulse',
      ex('Ein Zeitungsartikel gab den [[Anstoß]] zu dem Projekt.', 'Толчок проекту дала газетная статья.', 'A newspaper article provided the impetus for the project.'), { level: 'C1' })
  ]);

  R('stecken', 'вставлять, засовывать; торчать', 'to put, stick; to be stuck',
    ['Слабый глагол: steckt — steckte — hat gesteckt. Два смысла: «засунуть» (in die Tasche stecken) и «находиться внутри» (Der Schlüssel steckt). im Stau stecken — застрять в пробке.',
     'Weak verb: steckt — steckte — hat gesteckt. Two meanings: “to put into” (in die Tasche stecken) and “to be inside” (Der Schlüssel steckt). im Stau stecken — to be stuck in traffic.'], [
    V('r4-stecken-stecken', 'stecken', ['steckt', 'steckte', 'hat gesteckt'], 'засовывать; торчать, находиться', 'to put, stick; to be (inside), be stuck',
      [ex('Er hat den Brief in die Tasche [[gesteckt]].', 'Он засунул письмо в карман.', 'He put the letter in his pocket.'),
       ex('Der Schlüssel [[steckt]] noch im Schloss.', 'Ключ ещё торчит в замке.', 'The key is still in the lock.')], { base: true, level: 'B1' }),
    V('r4-stecken-einstecken', 'einstecken', ['steckt ein', 'steckte ein', 'hat eingesteckt'], 'взять с собой, положить в карман; снести (критику)', 'to pocket, take along; to take (criticism)',
      ex('Vergiss nicht, deinen Ausweis [[einzustecken]].', 'Не забудь взять с собой удостоверение.', 'Don’t forget to take your ID with you.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinstecken', morph: 'ein-steck-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'ein- = внутрь: в карман.', en: 'ein- = into: into your pocket.' } } }),
    V('r4-stecken-verstecken', 'verstecken', ['versteckt', 'versteckte', 'hat versteckt'], 'прятать', 'to hide',
      ex('Zu Ostern [[verstecken]] wir Eier im Garten.', 'На Пасху мы прячем яйца в саду.', 'At Easter we hide eggs in the garden.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verstécken', morph: 'ver-steck-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 4, explain: { ru: 'ver- = убрать прочь с глаз.', en: 'ver- = put away, out of sight.' } } }),
    E('b2-d23-anstecken', { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánstecken', morph: 'an-steck-en', tr: 'figurative', level: 'B2' }),
    V('r4-stecken-feststecken', 'feststecken', ['steckt fest', 'steckte fest', 'hat festgesteckt'], 'застрять', 'to be stuck',
      ex('Wir [[stecken]] seit einer Stunde im Schnee [[fest]].', 'Мы уже час как застряли в снегу.', 'We’ve been stuck in the snow for an hour.'), { core: true, sep: 'trennbar', stress: 'féststecken', morph: 'fest-steck-en', tr: 'transparent', level: 'B2' }),
    V('r4-stecken-zustecken', 'zustecken', ['steckt zu', 'steckte zu', 'hat zugesteckt'], 'сунуть (кому-то тайком)', 'to slip (someone something)',
      ex('Oma hat mir heimlich zwanzig Euro [[zugesteckt]].', 'Бабушка тайком сунула мне двадцать евро.', 'Grandma secretly slipped me twenty euros.'), { prefix: 'zu', sep: 'trennbar', stress: 'zústecken', morph: 'zu-steck-en', tr: 'transparent', level: 'C1', pd: { ex: 0, meaning: 1, explain: { ru: 'zu- = направить к кому-то.', en: 'zu- = towards someone.' } } }),
    N('r4-stecken-versteck', 'das', 'Versteck', 'die Verstecke', 'тайник, укрытие', 'hiding place',
      ex('Der Schlüssel liegt in seinem üblichen [[Versteck]].', 'Ключ лежит в своём обычном тайнике.', 'The key is in its usual hiding place.'), { level: 'B2' })
  ]);

  R('streichen', 'красить; вычёркивать; гладить', 'to paint; to delete; to stroke',
    ['Сильный глагол: streicht — strich — hat gestrichen. Одно движение рукой по поверхности даёт три смысла: красить стену, намазывать масло, вычёркивать строку. На табличке: Frisch gestrichen! — «Окрашено!»',
     'Strong verb: streicht — strich — hat gestrichen. One movement of the hand along a surface gives three meanings: paint a wall, spread butter, cross out a line. On signs: Frisch gestrichen! — “Wet paint!”'], [
    V('r4-streichen-streichen', 'streichen', ['streicht', 'strich', 'hat gestrichen'], 'красить; намазывать; вычёркивать, отменять', 'to paint; to spread; to delete, cancel',
      [ex('Am Wochenende [[streichen]] wir das Schlafzimmer.', 'На выходных мы красим спальню.', 'We’re painting the bedroom at the weekend.'),
       ex('Der Flug wurde wegen des Sturms [[gestrichen]].', 'Рейс отменили из-за бури.', 'The flight was cancelled because of the storm.')], { base: true, level: 'B1' }),
    V('r4-streichen-unterstreichen', 'unterstreichen', ['unterstreicht', 'unterstrich', 'hat unterstrichen'], 'подчёркивать', 'to underline, emphasise',
      ex('[[Unterstreichen]] Sie bitte alle Verben im Text.', 'Подчеркните, пожалуйста, все глаголы в тексте.', 'Please underline all the verbs in the text.'), { core: true, sep: 'untrennbar', stress: 'unterstréichen', morph: 'unter-streich-en', tr: 'transparent', level: 'B1' }),
    V('r4-streichen-durchstreichen', 'durchstreichen', ['streicht durch', 'strich durch', 'hat durchgestrichen'], 'зачёркивать', 'to cross out',
      ex('Den falschen Namen habe ich [[durchgestrichen]].', 'Неправильное имя я зачеркнул.', 'I crossed out the wrong name.'), { core: true, prefix: 'durch', sep: 'trennbar', stress: 'dúrchstreichen', morph: 'durch-streich-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'durch- = сквозь, поперёк слова.', en: 'durch- = through the word.' } } }),
    V('r4-streichen-anstreichen', 'anstreichen', ['streicht an', 'strich an', 'hat angestrichen'], 'красить (забор, стену); отмечать', 'to paint; to mark',
      ex('Der Zaun muss dringend neu [[angestrichen]] werden.', 'Забор срочно нужно перекрасить.', 'The fence urgently needs repainting.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánstreichen', morph: 'an-streich-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'an- = нанести на поверхность.', en: 'an- = apply to a surface.' } } }),
    V('r4-streichen-bestreichen', 'bestreichen', ['bestreicht', 'bestrich', 'hat bestrichen'], 'намазывать (что-то чем-то)', 'to spread (with)',
      ex('[[Bestreichen]] Sie das Brot dünn mit Butter.', 'Тонко намажьте хлеб маслом.', 'Spread the bread thinly with butter.'), { core: true, prefix: 'be', sep: 'untrennbar', stress: 'bestréichen', morph: 'be-streich-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'be- = покрыть поверхность целиком.', en: 'be- = cover the whole surface.' } } }),
    V('r4-streichen-verstreichen', 'verstreichen', ['verstreicht', 'verstrich', 'ist verstrichen'], 'истекать (о сроке), проходить', 'to elapse, pass',
      ex('Die Frist ist gestern [[verstrichen]].', 'Срок истёк вчера.', 'The deadline passed yesterday.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verstréichen', morph: 'ver-streich-en', tr: 'figurative', level: 'C1', pd: { ex: 0, meaning: 1, explain: { ru: 'ver- = время прошло, исчезло.', en: 'ver- = time has gone by.' } } }),
    N('r4-streichen-strich', 'der', 'Strich', 'die Striche', 'черта, штрих', 'line, stroke',
      ex('Ziehen Sie unter die Tabelle einen [[Strich]].', 'Проведите под таблицей черту.', 'Draw a line under the table.'), { core: true, level: 'B2' })
  ]);

  R('heben', 'поднимать', 'to lift, raise',
    ['Сильный глагол: hebt — hob — hat gehoben. aufheben — чемпион по многозначности: поднять с пола, сохранить на потом и отменить (закон).',
     'Strong verb: hebt — hob — hat gehoben. aufheben is famously ambiguous: to pick up, to keep for later and to abolish (a law).'], [
    V('r4-heben-heben', 'heben', ['hebt', 'hob', 'hat gehoben'], 'поднимать', 'to lift, raise',
      ex('Wer mitkommen möchte, [[hebt]] bitte die Hand.', 'Кто хочет пойти с нами, поднимите, пожалуйста, руку.', 'If you’d like to come along, please raise your hand.'), { base: true, level: 'B1' }),
    V('r4-heben-aufheben', 'aufheben', ['hebt auf', 'hob auf', 'hat aufgehoben'], 'поднимать (с пола); хранить; отменять', 'to pick up; to keep; to abolish',
      [ex('[[Heb]] bitte das Papier vom Boden [[auf]].', 'Подними, пожалуйста, бумагу с пола.', 'Please pick the paper up off the floor.'),
       ex('Den Kassenzettel solltest du [[aufheben]].', 'Чек тебе стоит сохранить.', 'You should keep the receipt.')], { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufheben', morph: 'auf-heb-en', tr: 'figurative', level: 'B1' }),
    V('r4-heben-abheben', 'abheben', ['hebt ab', 'hob ab', 'hat abgehoben'], 'снимать (деньги, трубку); взлетать', 'to withdraw (money); to answer (the phone); to take off',
      ex('Ich muss noch Geld am Automaten [[abheben]].', 'Мне ещё нужно снять деньги в банкомате.', 'I still have to withdraw some money from the cash machine.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábheben', morph: 'ab-heb-en', tr: 'figurative', level: 'B1', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = отделить: снять со счёта, оторваться от земли.', en: 'ab- = separate: from the account, from the ground.' } } }),
    V('r4-heben-anheben', 'anheben', ['hebt an', 'hob an', 'hat angehoben'], 'приподнимать; повышать (цену, налог)', 'to lift; to raise (prices)',
      ex('Der Vermieter will die Miete um fünf Prozent [[anheben]].', 'Арендодатель хочет поднять плату на пять процентов.', 'The landlord wants to raise the rent by five per cent.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánheben', morph: 'an-heb-en', tr: 'transparent', level: 'B2' }),
    E('pro-m4-hervorheben', { core: true, tr: 'figurative', level: 'B2' }),
    V('r4-heben-erheben', 'erheben', ['erhebt', 'erhob', 'hat erhoben'], 'поднимать (голос); взимать; собирать (данные); (sich) вставать', 'to raise; to levy; to collect (data); (sich) to rise',
      ex('Für die Nutzung wird eine Gebühr [[erhoben]].', 'За пользование взимается сбор.', 'A fee is charged for use.'), { core: true, prefix: 'er', sep: 'untrennbar', stress: 'erhében', morph: 'er-heb-en', tr: 'figurative', level: 'C1' }),
    W('r4-heben-erheblich', 'adj', 'erheblich', 'значительный', 'considerable',
      ex('Der Umbau war mit [[erheblichen]] Kosten verbunden.', 'Перестройка была связана со значительными расходами.', 'The conversion involved considerable costs.'), { core: true, tr: 'figurative', level: 'B2' })
  ]);

  R('hängen', 'висеть; вешать', 'to hang',
    ['Два глагола в одном: сильный «висеть» (hängt — hing — hat gehangen) и слабый «вешать» (hängt — hängte — hat gehängt). Das Bild hing an der Wand, aber: Ich habe es an die Wand gehängt.',
     'Two verbs in one: strong “to be hanging” (hängt — hing — hat gehangen) and weak “to hang something up” (hängt — hängte — hat gehängt). Das Bild hing an der Wand, but: Ich habe es an die Wand gehängt.'], [
    V('r4-haengen-haengen', 'hängen', ['hängt', 'hing', 'hat gehangen'], 'висеть; (слаб.: hängte, gehängt) вешать', 'to hang, be hanging; (weak) to hang up',
      [ex('Über dem Sofa [[hängt]] ein altes Foto.', 'Над диваном висит старая фотография.', 'An old photo hangs above the sofa.'),
       ex('Hast du die Jacke in den Schrank [[gehängt]]?', 'Ты повесил куртку в шкаф?', 'Did you hang the jacket in the wardrobe?')], { base: true, level: 'B1' }),
    E('exp-slang-abhaengen', { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábhängen', morph: 'ab-häng-en', tr: 'figurative', level: 'B1' }),
    V('r4-haengen-aufhaengen', 'aufhängen', ['hängt auf', 'hängte auf', 'hat aufgehängt'], 'развешивать, вешать', 'to hang up',
      ex('Kannst du bitte die Wäsche [[aufhängen]]?', 'Можешь, пожалуйста, развесить бельё?', 'Can you hang up the washing, please?'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufhängen', morph: 'auf-häng-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 2, explain: { ru: 'auf- = наверх, на поверхность.', en: 'auf- = up onto.' } } }),
    V('r4-haengen-anhaengen', 'anhängen', ['hängt an', 'hängte an', 'hat angehängt'], 'прикреплять (файл); прицеплять', 'to attach (a file)',
      ex('Ich habe den Lebenslauf als PDF [[angehängt]].', 'Я прикрепил резюме в формате PDF.', 'I’ve attached my CV as a PDF.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánhängen', morph: 'an-häng-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'an- = прикрепление: файл «висит» на письме.', en: 'an- = attachment: the file “hangs” on the email.' } } }),
    V('r4-haengen-zusammenhaengen', 'zusammenhängen', ['hängt zusammen', 'hing zusammen', 'hat zusammengehangen'], 'быть связанным', 'to be connected',
      ex('Die beiden Probleme [[hängen]] eng [[zusammen]].', 'Эти две проблемы тесно связаны.', 'The two problems are closely connected.'), { core: true, sep: 'trennbar', stress: 'zusámmenhängen', morph: 'zusammen-häng-en', tr: 'transparent', level: 'B2' }),
    V('r4-haengen-durchhaengen', 'durchhängen', ['hängt durch', 'hing durch', 'hat durchgehangen'], 'провисать; быть в упадке сил (разг.)', 'to sag; to be low (coll.)',
      ex('Nach der Prüfungszeit [[hing]] ich eine Woche total [[durch]].', 'После экзаменов я неделю был совсем без сил.', 'I was completely drained for a week after the exams.'), { prefix: 'durch', sep: 'trennbar', stress: 'dúrchhängen', morph: 'durch-häng-en', tr: 'figurative', level: 'C1' }),
    E('it-sec-anhang', { core: true, level: 'B2' }),
    N('r4-haengen-vorhang', 'der', 'Vorhang', 'die Vorhänge', 'занавеска; занавес', 'curtain',
      ex('Mach bitte den [[Vorhang]] zu, die Sonne blendet.', 'Задёрни, пожалуйста, занавеску, солнце слепит.', 'Please close the curtain, the sun is dazzling.'), { core: true, level: 'B1' })
  ]);

  R('wählen', 'выбирать; набирать номер', 'to choose; to vote; to dial',
    ['Слабый глагол: wählt — wählte — hat gewählt. Три бытовых смысла: выбрать (Haben Sie schon gewählt?), голосовать и набрать номер. die Wahl — и «выбор», и «выборы».',
     'Weak verb: wählt — wählte — hat gewählt. Three everyday meanings: choose (Haben Sie schon gewählt?), vote and dial. die Wahl — both “choice” and “election”.'], [
    V('r4-waehlen-waehlen', 'wählen', ['wählt', 'wählte', 'hat gewählt'], 'выбирать; голосовать; набирать номер', 'to choose; to vote; to dial',
      ex('Haben Sie schon [[gewählt]] oder brauchen Sie noch einen Moment?', 'Вы уже выбрали или вам нужна ещё минутка?', 'Have you decided or do you need another moment?'), { base: true, level: 'B1' }),
    E('b1-g2-auswaehlen', { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áuswählen', morph: 'aus-wähl-en', tr: 'transparent', level: 'B1' }),
    V('r4-waehlen-abwaehlen', 'abwählen', ['wählt ab', 'wählte ab', 'hat abgewählt'], 'не переизбрать; отказаться от предмета', 'to vote out; to drop (a subject)',
      ex('Der Bürgermeister wurde nach nur zwei Jahren [[abgewählt]].', 'Бургомистра сместили голосованием всего через два года.', 'The mayor was voted out after only two years.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábwählen', morph: 'ab-wähl-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 3, explain: { ru: 'ab- = отмена: снять с должности голосованием.', en: 'ab- = cancel: remove by vote.' } } }),
    V('r4-waehlen-verwaehlen', 'sich verwählen', ['verwählt sich', 'verwählte sich', 'hat sich verwählt'], 'ошибиться номером', 'to dial the wrong number',
      ex('Entschuldigung, ich habe mich [[verwählt]].', 'Извините, я ошибся номером.', 'Sorry, I’ve dialled the wrong number.'), { core: true, prefix: 'ver', sep: 'untrennbar', morph: 'ver-wähl-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 0, explain: { ru: 'sich ver- = ошибка: не тот номер.', en: 'sich ver- = mistake: wrong number.' } } }),
    V('r4-waehlen-einwaehlen', 'einwählen', ['wählt ein', 'wählte ein', 'hat eingewählt'], '(sich) подключаться (к звонку, сети)', '(sich) to dial in',
      ex('Bitte [[wählen]] Sie sich fünf Minuten vorher [[ein]].', 'Пожалуйста, подключитесь за пять минут до начала.', 'Please dial in five minutes beforehand.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinwählen', morph: 'ein-wähl-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'ein- = войти внутрь: в конференцию, сеть.', en: 'ein- = get into a call or network.' } } }),
    N('r4-waehlen-waehler', 'der', 'Wähler', 'die Wähler', 'избиратель', 'voter',
      ex('Viele [[Wähler]] haben sich noch nicht entschieden.', 'Многие избиратели ещё не определились.', 'Many voters are still undecided.'), { core: true, level: 'B2' }),
    W('r4-waehlen-waehlerisch', 'adj', 'wählerisch', 'разборчивый, привередливый', 'picky, choosy',
      ex('Beim Essen ist mein Sohn sehr [[wählerisch]].', 'В еде мой сын очень привередлив.', 'My son is a very picky eater.'), { level: 'B2' })
  ]);

  R('raten', 'советовать; угадывать', 'to advise; to guess',
    ['Сильный глагол: rät — riet — hat geraten. Два смысла: советовать (jemandem zu etwas raten) и угадывать (Rate mal!). Отсюда beraten, verraten, erraten, der Ratschlag и das Rätsel.',
     'Strong verb: rät — riet — hat geraten. Two meanings: to advise (jemandem zu etwas raten) and to guess (Rate mal!). Hence beraten, verraten, erraten, der Ratschlag and das Rätsel.'], [
    V('r4-raten-raten', 'raten', ['rät', 'riet', 'hat geraten'], 'советовать; угадывать', 'to advise; to guess',
      [ex('Der Arzt hat mir zu mehr Bewegung [[geraten]].', 'Врач посоветовал мне больше двигаться.', 'The doctor advised me to get more exercise.'),
       ex('[[Rate]] mal, wen ich heute getroffen habe!', 'Угадай, кого я сегодня встретил!', 'Guess who I met today!')], { base: true, level: 'B1' }),
    V('r4-raten-beraten', 'beraten', ['berät', 'beriet', 'hat beraten'], 'консультировать; совещаться', 'to advise; to confer',
      ex('Lassen Sie sich vor dem Kauf gut [[beraten]].', 'Перед покупкой хорошо проконсультируйтесь.', 'Get good advice before you buy.'), { core: true, prefix: 'be', sep: 'untrennbar', stress: 'beráten', morph: 'be-rat-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 0, explain: { ru: 'be- делает глагол переходным: jemanden beraten.', en: 'be- makes the verb transitive: jemanden beraten.' } } }),
    V('r4-raten-verraten', 'verraten', ['verrät', 'verriet', 'hat verraten'], 'выдавать (тайну); предавать', 'to give away, reveal; to betray',
      ex('Ich habe es niemandem [[verraten]], versprochen!', 'Я никому не рассказал, честное слово!', 'I haven’t told anyone, I promise!'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verráten', morph: 'ver-rat-en', tr: 'figurative', level: 'B1' }),
    V('r4-raten-erraten', 'erraten', ['errät', 'erriet', 'hat erraten'], 'угадать', 'to guess (correctly)',
      ex('Du hast sofort [[erraten]], was in dem Paket ist.', 'Ты сразу угадал, что в посылке.', 'You guessed straight away what’s in the parcel.'), { core: true, prefix: 'er', sep: 'untrennbar', stress: 'erráten', morph: 'er-rat-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'er- = с результатом: отгадать.', en: 'er- = with a result: guess right.' } } }),
    V('r4-raten-abraten', 'abraten', ['rät ab', 'riet ab', 'hat abgeraten'], 'отговаривать, не советовать', 'to advise against',
      ex('Von diesem Anbieter kann ich nur [[abraten]].', 'Этого поставщика я никому не советую.', 'I can only advise against this provider.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábraten', morph: 'ab-rat-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = прочь: советовать держаться подальше.', en: 'ab- = away: advise to stay away from.' } }, note: ['abraten von + Dat.', 'abraten von + Dat.'] }),
    V('r4-raten-geraten', 'geraten', ['gerät', 'geriet', 'ist geraten'], 'попадать, оказаться (в ситуации)', 'to get into (a situation)',
      ex('Durch die Krise ist die Firma in Schwierigkeiten [[geraten]].', 'Из-за кризиса фирма оказалась в трудном положении.', 'The company has got into difficulties because of the crisis.'), { core: true, prefix: 'ge', sep: 'untrennbar', stress: 'geráten', morph: 'ge-rat-en', tr: 'opaque', level: 'B2' }),
    N('r4-raten-rat', 'der', 'Rat', '', 'совет', 'advice; council',
      ex('Darf ich dich um [[Rat]] fragen?', 'Можно попросить у тебя совета?', 'May I ask you for advice?'), { core: true, level: 'B1' })
  ]);

  R('wachsen', 'расти', 'to grow',
    ['Сильный глагол с sein: wächst — wuchs — ist gewachsen. Взрослый — буквально «выросший»: erwachsen. Не путать со слабым wachsen (wachste) — натирать воском.',
     'Strong verb with sein: wächst — wuchs — ist gewachsen. An adult is literally “grown-up”: erwachsen. Don’t confuse with weak wachsen (wachste) — to wax.'], [
    V('r4-wachsen-wachsen', 'wachsen', ['wächst', 'wuchs', 'ist gewachsen'], 'расти', 'to grow',
      ex('Die Tomaten [[wachsen]] dieses Jahr besonders gut.', 'Помидоры в этом году растут особенно хорошо.', 'The tomatoes are growing particularly well this year.'), { base: true, level: 'B1' }),
    V('r4-wachsen-aufwachsen', 'aufwachsen', ['wächst auf', 'wuchs auf', 'ist aufgewachsen'], 'вырасти (провести детство)', 'to grow up',
      ex('Ich bin in einem kleinen Dorf [[aufgewachsen]].', 'Я вырос в маленькой деревне.', 'I grew up in a small village.'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufwachsen', morph: 'auf-wachs-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 0, explain: { ru: 'auf- = вверх: подрасти.', en: 'auf- = up: grow up.' } } }),
    V('r4-wachsen-zusammenwachsen', 'zusammenwachsen', ['wächst zusammen', 'wuchs zusammen', 'ist zusammengewachsen'], 'срастаться; сплотиться', 'to grow together',
      ex('Nach der Krise ist das Team enger [[zusammengewachsen]].', 'После кризиса команда сплотилась ещё крепче.', 'The team grew closer together after the crisis.'), { core: true, sep: 'trennbar', stress: 'zusámmenwachsen', morph: 'zusammen-wachs-en', tr: 'transparent', level: 'B2' }),
    V('r4-wachsen-nachwachsen', 'nachwachsen', ['wächst nach', 'wuchs nach', 'ist nachgewachsen'], 'отрастать, возобновляться', 'to grow back',
      ex('Keine Sorge, die Haare [[wachsen]] wieder [[nach]].', 'Не переживай, волосы отрастут.', 'Don’t worry, your hair will grow back.'), { core: true, prefix: 'nach', sep: 'trennbar', stress: 'náchwachsen', morph: 'nach-wachs-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 2, explain: { ru: 'nach- = позже, снова на том же месте.', en: 'nach- = later, again in the same place.' } } }),
    N('r4-wachsen-wachstum', 'das', 'Wachstum', '', 'рост', 'growth',
      ex('Das wirtschaftliche [[Wachstum]] hat sich verlangsamt.', 'Экономический рост замедлился.', 'Economic growth has slowed down.'), { core: true, level: 'B2' }),
    W('r4-wachsen-erwachsen', 'adj', 'erwachsen', 'взрослый', 'grown-up, adult',
      ex('Meine Kinder sind inzwischen [[erwachsen]].', 'Мои дети уже взрослые.', 'My children are grown up now.'), { core: true, tr: 'figurative', level: 'B1' }),
    N('r4-wachsen-nachwuchs', 'der', 'Nachwuchs', '', 'молодое поколение, смена; потомство', 'young talent; offspring',
      ex('In vielen Handwerksberufen fehlt der [[Nachwuchs]].', 'Во многих ремёслах не хватает молодых кадров.', 'Many trades lack young talent.'), { level: 'B2' })
  ]);

  R('warten', 'ждать; обслуживать (технику)', 'to wait; to service',
    ['Слабый глагол: wartet — wartete — hat gewartet. warten auf + Akk. — ждать; eine Maschine warten — проводить техобслуживание (отсюда die Wartung). erwarten — ожидать, рассчитывать.',
     'Weak verb: wartet — wartete — hat gewartet. warten auf + accusative — to wait for; eine Maschine warten — to service a machine (hence die Wartung). erwarten — to expect.'], [
    V('r4-warten-warten', 'warten', ['wartet', 'wartete', 'hat gewartet'], 'ждать; обслуживать (технику)', 'to wait; to service',
      ex('Ich [[warte]] seit einer halben Stunde auf den Bus.', 'Я уже полчаса жду автобус.', 'I’ve been waiting for the bus for half an hour.'), { base: true, level: 'B1' }),
    V('r4-warten-erwarten', 'erwarten', ['erwartet', 'erwartete', 'hat erwartet'], 'ожидать', 'to expect',
      ex('Damit hatte niemand gerechnet, das habe ich nicht [[erwartet]].', 'Никто на это не рассчитывал, я этого не ожидал.', 'Nobody had reckoned with that, I didn’t expect it.'), { core: true, prefix: 'er', sep: 'untrennbar', stress: 'erwárten', morph: 'er-wart-en', tr: 'figurative', level: 'B1' }),
    V('r4-warten-abwarten', 'abwarten', ['wartet ab', 'wartete ab', 'hat abgewartet'], 'выжидать, дождаться', 'to wait and see',
      ex('Lass uns erst einmal das Ergebnis [[abwarten]].', 'Давай сначала дождёмся результата.', 'Let’s wait for the result first.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábwarten', morph: 'ab-wart-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 5, explain: { ru: 'ab- = до конца: дождаться.', en: 'ab- = to the end: wait it out.' } } }),
    N('r4-warten-erwartung', 'die', 'Erwartung', 'die Erwartungen', 'ожидание', 'expectation',
      ex('Das Konzert hat meine [[Erwartungen]] übertroffen.', 'Концерт превзошёл мои ожидания.', 'The concert exceeded my expectations.'), { core: true, level: 'B2' }),
    W('r4-warten-unerwartet', 'adj', 'unerwartet', 'неожиданный', 'unexpected',
      ex('Wir bekamen [[unerwarteten]] Besuch aus Kanada.', 'К нам неожиданно приехали гости из Канады.', 'We had unexpected visitors from Canada.'), { core: true, level: 'B2' }),
    E('it-infra-wartung', { level: 'B2' })
  ]);

  R('lösen', 'решать; отделять, растворять', 'to solve; to loosen, dissolve',
    ['Слабый глагол: löst — löste — hat gelöst. Исходный смысл — «освобождать, развязывать»: решить задачу, растворить таблетку, купить билет (ein Ticket lösen). Близкий родственник суффикса -los («без»).',
     'Weak verb: löst — löste — hat gelöst. Core idea — “to loosen, free”: solve a problem, dissolve a tablet, buy a ticket (ein Ticket lösen). Related to the suffix -los (“without”).'], [
    V('r4-loesen-loesen', 'lösen', ['löst', 'löste', 'hat gelöst'], 'решать; отделять; растворять; покупать (билет)', 'to solve; to detach; to dissolve; to buy (a ticket)',
      ex('Gemeinsam haben wir das Problem [[gelöst]].', 'Вместе мы решили проблему.', 'We solved the problem together.'), { base: true, level: 'B1' }),
    V('r4-loesen-aufloesen', 'auflösen', ['löst auf', 'löste auf', 'hat aufgelöst'], 'растворять; распускать; расторгать', 'to dissolve; to break up',
      ex('[[Lösen]] Sie die Tablette in einem Glas Wasser [[auf]].', 'Растворите таблетку в стакане воды.', 'Dissolve the tablet in a glass of water.'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áuflösen', morph: 'auf-lös-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 3, explain: { ru: 'auf- = полностью, без остатка.', en: 'auf- = completely.' } } }),
    E('c1-d23-ausloesen', { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áuslösen', morph: 'aus-lös-en', tr: 'figurative', level: 'B2' }),
    V('r4-loesen-abloesen', 'ablösen', ['löst ab', 'löste ab', 'hat abgelöst'], 'сменять (на посту); отделять', 'to take over from, relieve; to detach',
      ex('Um sechs Uhr [[löst]] mich die Kollegin von der Nachtschicht [[ab]].', 'В шесть часов меня сменяет коллега из ночной смены.', 'My colleague on the night shift takes over from me at six.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'áblösen', morph: 'ab-lös-en', tr: 'figurative', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = отделить: снять с поста.', en: 'ab- = detach: relieve of duty.' } } }),
    V('r4-loesen-einloesen', 'einlösen', ['löst ein', 'löste ein', 'hat eingelöst'], 'использовать (купон), обналичить; сдержать (обещание)', 'to redeem, cash in; to keep (a promise)',
      ex('Den Gutschein können Sie bis Ende März [[einlösen]].', 'Купон можно использовать до конца марта.', 'You can redeem the voucher until the end of March.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éinlösen', morph: 'ein-lös-en', tr: 'figurative', level: 'B2' }),
    N('r4-loesen-loesung', 'die', 'Lösung', 'die Lösungen', 'решение; раствор', 'solution',
      ex('Für jedes Problem gibt es eine [[Lösung]].', 'Для каждой проблемы есть решение.', 'There is a solution to every problem.'), { core: true, level: 'B1' }),
    N('r4-loesen-aufloesung', 'die', 'Auflösung', 'die Auflösungen', 'разрешение (экрана); роспуск; разгадка', 'resolution (screen); dissolution; answer',
      ex('Das Foto hat eine zu geringe [[Auflösung]].', 'У фотографии слишком низкое разрешение.', 'The photo’s resolution is too low.'), { level: 'B2' })
  ]);

  R('decken', 'накрывать, покрывать', 'to cover',
    ['Слабый глагол: deckt — deckte — hat gedeckt. den Tisch decken — накрыть на стол; die Kosten decken — покрыть расходы; entdecken — буквально «снять покров», то есть открыть. Родня: Dach, Decke.',
     'Weak verb: deckt — deckte — hat gedeckt. den Tisch decken — to set the table; die Kosten decken — to cover the costs; entdecken — literally “to un-cover”, discover. Related: Dach, Decke.'], [
    V('r4-decken-decken', 'decken', ['deckt', 'deckte', 'hat gedeckt'], 'накрывать (на стол); покрывать', 'to set (the table); to cover',
      ex('Kannst du schon mal den Tisch [[decken]]?', 'Можешь пока накрыть на стол?', 'Can you set the table already?'), { base: true, level: 'B1' }),
    E('b1-g2-entdecken', { core: true, prefix: 'ent', sep: 'untrennbar', stress: 'entdécken', morph: 'ent-deck-en', tr: 'transparent', level: 'B1' }),
    V('r4-decken-aufdecken', 'aufdecken', ['deckt auf', 'deckte auf', 'hat aufgedeckt'], 'раскрывать, разоблачать', 'to uncover, expose',
      ex('Journalisten haben den Skandal [[aufgedeckt]].', 'Журналисты раскрыли этот скандал.', 'Journalists uncovered the scandal.'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufdecken', morph: 'auf-deck-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'auf- = открыть: снять покров.', en: 'auf- = open: take the cover off.' } } }),
    V('r4-decken-abdecken', 'abdecken', ['deckt ab', 'deckte ab', 'hat abgedeckt'], 'накрывать, закрывать; охватывать (риск)', 'to cover (up)',
      ex('Vor dem Streichen müssen wir die Möbel [[abdecken]].', 'Перед покраской нужно накрыть мебель.', 'We have to cover the furniture before painting.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábdecken', morph: 'ab-deck-en', tr: 'figurative', level: 'B2' }),
    V('r4-decken-zudecken', 'zudecken', ['deckt zu', 'deckte zu', 'hat zugedeckt'], 'укрывать, накрывать', 'to cover up, tuck in',
      ex('Sie hat das schlafende Kind [[zugedeckt]].', 'Она укрыла спящего ребёнка.', 'She covered the sleeping child.'), { core: true, prefix: 'zu', sep: 'trennbar', stress: 'zúdecken', morph: 'zu-deck-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'zu- = закрыть полностью.', en: 'zu- = cover completely.' } } }),
    V('r4-decken-eindecken', 'sich eindecken', ['deckt sich ein', 'deckte sich ein', 'hat sich eingedeckt'], 'запастись', 'to stock up (on)',
      ex('Vor den Feiertagen [[decken]] sich alle mit Lebensmitteln [[ein]].', 'Перед праздниками все запасаются продуктами.', 'Everyone stocks up on food before the holidays.'), { core: true, prefix: 'ein', sep: 'trennbar', stress: 'éindecken', morph: 'ein-deck-en', tr: 'figurative', level: 'C1', note: ['sich eindecken mit + Dat.', 'sich eindecken mit + Dat.'] }),
    N('r4-decken-decke', 'die', 'Decke', 'die Decken', 'одеяло; потолок; скатерть', 'blanket; ceiling',
      ex('Mir ist kalt, gib mir bitte die [[Decke]].', 'Мне холодно, дай, пожалуйста, одеяло.', 'I’m cold, please give me the blanket.'), { core: true, level: 'B1' }),
    N('r4-decken-deckel', 'der', 'Deckel', 'die Deckel', 'крышка', 'lid',
      ex('Der [[Deckel]] passt nicht auf diesen Topf.', 'Крышка не подходит к этой кастрюле.', 'The lid doesn’t fit this pot.'), { core: true, level: 'B2' })
  ]);

  R('drehen', 'крутить, поворачивать; снимать (фильм)', 'to turn; to shoot (a film)',
    ['Слабый глагол: dreht — drehte — hat gedreht. einen Film drehen — снимать фильм (раньше ручку камеры крутили). Es dreht sich um … — речь идёт о …',
     'Weak verb: dreht — drehte — hat gedreht. einen Film drehen — to shoot a film (cameras used to be cranked). Es dreht sich um … — it’s about …'], [
    V('r4-drehen-drehen', 'drehen', ['dreht', 'drehte', 'hat gedreht'], 'крутить, поворачивать; снимать (фильм)', 'to turn; to shoot (a film)',
      [ex('[[Drehen]] Sie den Schlüssel zweimal nach links.', 'Поверните ключ два раза влево.', 'Turn the key twice to the left.'),
       ex('Der Film wurde in Prag [[gedreht]].', 'Фильм снимали в Праге.', 'The film was shot in Prague.')], { base: true, level: 'B1' }),
    V('r4-drehen-umdrehen', 'umdrehen', ['dreht um', 'drehte um', 'hat umgedreht'], 'переворачивать; (sich) обернуться', 'to turn over; (sich) to turn round',
      ex('Bitte [[drehen]] Sie das Blatt [[um]].', 'Переверните, пожалуйста, лист.', 'Please turn the sheet over.'), { core: true, prefix: 'um', sep: 'trennbar', stress: 'úmdrehen', morph: 'um-dreh-en', tr: 'transparent', level: 'B1', pd: { ex: 0, meaning: 2, explain: { ru: 'um- = поворот назад, на другую сторону.', en: 'um- = turn round, to the other side.' } } }),
    V('r4-drehen-aufdrehen', 'aufdrehen', ['dreht auf', 'drehte auf', 'hat aufgedreht'], 'открывать (кран); делать громче; разойтись', 'to turn on, turn up',
      ex('[[Dreh]] die Heizung nicht so weit [[auf]].', 'Не включай отопление так сильно.', 'Don’t turn the heating up so high.'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufdrehen', morph: 'auf-dreh-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 1, explain: { ru: 'auf- = открыть (кран, крышку).', en: 'auf- = open (a tap, a lid).' } } }),
    V('r4-drehen-zudrehen', 'zudrehen', ['dreht zu', 'drehte zu', 'hat zugedreht'], 'закручивать, закрывать (кран)', 'to turn off (a tap)',
      ex('Hast du den Wasserhahn [[zugedreht]]?', 'Ты закрыл кран?', 'Did you turn off the tap?'), { core: true, prefix: 'zu', sep: 'trennbar', stress: 'zúdrehen', morph: 'zu-dreh-en', tr: 'transparent', level: 'B2', pd: { ex: 0, meaning: 0, explain: { ru: 'zu- = закрыть.', en: 'zu- = shut.' } } }),
    V('r4-drehen-verdrehen', 'verdrehen', ['verdreht', 'verdrehte', 'hat verdreht'], 'искажать (факты); закатывать (глаза)', 'to twist, distort; to roll (one’s eyes)',
      ex('Sie [[verdreht]] mir ständig die Worte im Mund.', 'Она постоянно переворачивает мои слова.', 'She’s always twisting my words.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verdréhen', morph: 'ver-dreh-en', tr: 'figurative', level: 'C1' }),
    V('r4-drehen-durchdrehen', 'durchdrehen', ['dreht durch', 'drehte durch', 'ist durchgedreht'], 'сойти с ума, сорваться (разг.)', 'to crack up, go crazy (coll.)',
      ex('Bei dem Lärm [[drehe]] ich noch [[durch]]!', 'От этого шума я скоро сойду с ума!', 'This noise is driving me mad!'), { core: true, prefix: 'durch', sep: 'trennbar', stress: 'dúrchdrehen', morph: 'durch-dreh-en', tr: 'figurative', level: 'B2' }),
    N('r4-drehen-drehung', 'die', 'Drehung', 'die Drehungen', 'поворот, вращение', 'turn, rotation',
      ex('Nach einer halben [[Drehung]] öffnet sich das Schloss.', 'После пол-оборота замок открывается.', 'The lock opens after half a turn.'), { level: 'B2' })
  ]);
})();
