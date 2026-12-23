/* German verb root families, batch 4 (B2–C1): treiben, reißen, zeigen, bilden, werben, deuten, werten, gleichen, scheiden, kehren, rücken, schauen, brennen, trennen. Existing cards join by id (E), so nothing is duplicated. Loaded last. */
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
    if (!it) { P.loadErrors.push('roots_c1: no card ' + id); return null; }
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

  R('treiben', 'гнать; заниматься (чем-то); дрейфовать', 'to drive, push; to do (sport); to drift',
    ['Сильный глагол: treibt — trieb — hat getrieben; «плыть по течению» — ist getrieben. Идея «гнать, толкать» видна во всей семье: übertreiben — перегнать через край, vertreiben — прогнать, Antrieb — то, что толкает вперёд.',
     'Strong verb: treibt — trieb — hat getrieben; in the sense “to drift” it takes sein. The idea of driving or pushing runs through the family: übertreiben — push it too far, vertreiben — drive away, der Antrieb — what drives you.'], [
    V('r5-treiben-treiben', 'treiben', ['treibt', 'trieb', 'hat getrieben'], 'гнать; заниматься (чем-то); дрейфовать', 'to drive, push; to do (sport); to drift',
      ex('Der Wind [[treibt]] die Wolken nach Osten.', 'Ветер гонит облака на восток.', 'The wind is driving the clouds eastwards.'), { base: true, level: 'C1' }),
    E('w5-uebertreiben', { core: true, prefix: 'über', sep: 'untrennbar', stress: 'übertréiben', morph: 'über-treib-en', tr: 'figurative' }),
    V('r5-treiben-vertreiben', 'vertreiben', ['vertreibt', 'vertrieb', 'hat vertrieben'], 'прогонять, изгонять', 'to drive away, expel',
      ex('Der Lärm hat die Vögel [[vertrieben]].', 'Шум распугал птиц.', 'The noise drove the birds away.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'vertréiben', morph: 'ver-treib-en', tr: 'transparent', pd: { ex: 0, meaning: 4, explain: { ru: 'ver- = прочь с места.', en: 'ver- = away from a place.' } }, level: 'C1' }),
    V('r5-treiben-betreiben', 'betreiben', ['betreibt', 'betrieb', 'hat betrieben'], 'вести (дело), эксплуатировать', 'to run, operate',
      ex('Sie [[betreibt]] ein kleines Café am Hafen.', 'Она держит маленькое кафе в порту.', 'She runs a small café by the harbour.'), { core: true, prefix: 'be', sep: 'untrennbar', stress: 'betréiben', morph: 'be-treib-en', tr: 'figurative', level: 'C1' }),
    V('r5-treiben-antreiben', 'antreiben', ['treibt an', 'trieb an', 'hat angetrieben'], 'приводить в движение, подгонять', 'to drive, propel; to urge on',
      ex('Neugier [[treibt]] Forscher [[an]].', 'Учёными движет любопытство.', 'Curiosity is what drives researchers.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ántreiben', morph: 'an-treib-en', tr: 'transparent', pd: { ex: 0, meaning: 3, explain: { ru: 'an- = воздействие на кого-то.', en: 'an- = directed at somebody.' } }, level: 'C1' }),
    E('c1-d23-vorantreiben', { sep: 'trennbar', stress: 'vorántreiben', morph: 'voran-treib-en', tr: 'transparent' }),
    V('r5-treiben-auftreiben', 'auftreiben', ['treibt auf', 'trieb auf', 'hat aufgetrieben'], 'раздобыть', 'to get hold of, scrape together',
      ex('Wo soll ich so schnell so viel Geld [[auftreiben]]?', 'Где мне так быстро раздобыть столько денег?', 'Where am I supposed to get hold of that much money so quickly?'), { prefix: 'auf', sep: 'trennbar', stress: 'áuftreiben', morph: 'auf-treib-en', tr: 'figurative', level: 'C1' }),
    V('r5-treiben-abtreiben', 'abtreiben', ['treibt ab', 'trieb ab', 'hat / ist abgetrieben'], 'делать аборт; сноситься течением', 'to abort; to drift off course',
      ex('Das Boot ist im Sturm weit [[abgetrieben]].', 'Лодку в шторм отнесло далеко в сторону.', 'The boat drifted a long way off course in the storm.'), { prefix: 'ab', sep: 'trennbar', stress: 'ábtreiben', morph: 'ab-treib-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'ab- = в сторону, прочь.', en: 'ab- = away, off course.' } }, level: 'C1' }),
    E('b2-d23-antrieb', { core: true }),
    E('b1-g2-betrieb'),
    N('r5-treiben-trieb', 'der', 'Trieb', 'die Triebe', 'инстинкт, влечение; побег (растения)', 'instinct, urge; shoot (of a plant)',
      ex('Der [[Trieb]] zu überleben ist stärker als die Angst.', 'Инстинкт выживания сильнее страха.', 'The instinct to survive is stronger than fear.'), { level: 'C1' })
  ]);

  R('reißen', 'рвать(ся), дёргать', 'to tear, rip; to snap',
    ['Сильный глагол: reißt — riss — gerissen. «Порвать что-то» — hat, «порваться» — ist: Das Seil ist gerissen. В переносных значениях — всё резкое: hinreißend (восхитительный), Verriss (разгромная рецензия).',
     'Strong verb: reißt — riss — gerissen. Transitive with haben, “to snap” with sein: Das Seil ist gerissen. Figuratively it stands for anything abrupt: hinreißend (enchanting), der Verriss (scathing review).'], [
    V('r5-reissen-reissen', 'reißen', ['reißt', 'riss', 'hat gerissen'], 'рвать(ся), дёргать', 'to tear, rip; to snap',
      ex('Sie [[riss]] den Brief in kleine Stücke.', 'Она разорвала письмо на мелкие кусочки.', 'She tore the letter into small pieces.'), { base: true, level: 'B2' }),
    V('r5-reissen-zerreissen', 'zerreißen', ['zerreißt', 'zerriss', 'hat zerrissen'], 'разрывать на части', 'to tear up',
      ex('Er hat den Vertrag vor ihren Augen [[zerrissen]].', 'Он разорвал договор у неё на глазах.', 'He tore up the contract in front of her.'), { core: true, prefix: 'zer', sep: 'untrennbar', stress: 'zerréißen', morph: 'zer-reiß-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'zer- = на куски.', en: 'zer- = into pieces.' } }, level: 'B2' }),
    V('r5-reissen-abreissen', 'abreißen', ['reißt ab', 'riss ab', 'hat abgerissen'], 'отрывать; сносить (здание)', 'to tear off; to demolish',
      ex('Das alte Kino wird [[abgerissen]].', 'Старый кинотеатр сносят.', 'The old cinema is being demolished.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábreißen', morph: 'ab-reiß-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'ab- = отделение, снос.', en: 'ab- = separation, taking down.' } }, level: 'B2' }),
    V('r5-reissen-aufreissen', 'aufreißen', ['reißt auf', 'riss auf', 'hat aufgerissen'], 'разрывать, распахивать', 'to rip open; to fling open',
      ex('Er [[riss]] das Fenster [[auf]] und rief um Hilfe.', 'Он распахнул окно и позвал на помощь.', 'He flung the window open and called for help.'), { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufreißen', morph: 'auf-reiß-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'auf- = раскрытие.', en: 'auf- = opening.' } }, level: 'C1' }),
    V('r5-reissen-ausreissen', 'ausreißen', ['reißt aus', 'riss aus', 'ist ausgerissen'], 'сбежать, удрать', 'to run away',
      ex('Mit fünfzehn ist sie von zu Hause [[ausgerissen]].', 'В пятнадцать она сбежала из дома.', 'She ran away from home at fifteen.'), { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áusreißen', morph: 'aus-reiß-en', tr: 'figurative', pd: { ex: 0, meaning: 0, explain: { ru: 'aus- = наружу, вон.', en: 'aus- = outward.' } }, level: 'C1' }),
    V('r5-reissen-mitreissen', 'mitreißen', ['reißt mit', 'riss mit', 'hat mitgerissen'], 'увлекать за собой', 'to carry along, sweep along',
      ex('Ihre Begeisterung [[reißt]] alle [[mit]].', 'Её восторг увлекает всех.', 'Her enthusiasm carries everyone along.'), { core: true, prefix: 'mit', sep: 'trennbar', stress: 'mítreißen', morph: 'mit-reiß-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'mit- = вместе с собой.', en: 'mit- = along with oneself.' } }, level: 'C1' }),
    E('w5-sich-zusammenreissen', { prefix: 'zusammen', sep: 'trennbar', stress: 'zusámmenreißen', morph: 'zusammen-reiß-en', tr: 'opaque' }),
    V('r5-reissen-anreissen', 'anreißen', ['reißt an', 'riss an', 'hat angerissen'], 'затрагивать вкратце; надрывать', 'to touch on; to tear slightly',
      ex('Das Thema kann ich hier nur [[anreißen]].', 'Эту тему я могу здесь лишь затронуть.', 'I can only touch on the subject here.'), { prefix: 'an', sep: 'trennbar', stress: 'ánreißen', morph: 'an-reiß-en', tr: 'figurative', level: 'C1' }),
    N('r5-reissen-riss', 'der', 'Riss', 'die Risse', 'трещина, разрыв', 'crack, tear',
      ex('In der Wand ist ein langer [[Riss]].', 'В стене длинная трещина.', 'There’s a long crack in the wall.'), { core: true, level: 'B2' }),
    W('r5-reissen-hinreissend', 'adj', 'hinreißend', 'восхитительный, обворожительный', 'enchanting, gorgeous',
      ex('Du siehst heute Abend [[hinreißend]] aus.', 'Ты сегодня вечером выглядишь обворожительно.', 'You look gorgeous tonight.'), { level: 'C1' })
  ]);

  R('zeigen', 'показывать', 'to show',
    ['Правильный глагол. Важные производные: anzeigen (показывать на дисплее; заявить в полицию), aufzeigen (выявить), sich erkenntlich zeigen (отблагодарить). Устойчиво: jemandem die kalte Schulter zeigen.',
     'A regular verb. Key derivatives: anzeigen (to display; to report to the police), aufzeigen (to demonstrate), sich erkenntlich zeigen (to show one’s gratitude). Fixed phrase: jemandem die kalte Schulter zeigen.'], [
    V('r5-zeigen-zeigen', 'zeigen', ['zeigt', 'zeigte', 'hat gezeigt'], 'показывать', 'to show',
      ex('[[Zeigst]] du mir deine Fotos aus Portugal?', 'Покажешь мне свои фото из Португалии?', 'Will you show me your photos from Portugal?'), { base: true, level: 'B1' }),
    V('r5-zeigen-anzeigen', 'anzeigen', ['zeigt an', 'zeigte an', 'hat angezeigt'], 'показывать (на экране); заявлять в полицию', 'to display; to report (to the police)',
      ex('Sie hat ihren Nachbarn wegen Diebstahls [[angezeigt]].', 'Она заявила в полицию на соседа за кражу.', 'She reported her neighbour to the police for theft.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánzeigen', morph: 'an-zeig-en', tr: 'figurative', level: 'B2' }),
    E('c1-w2-abwaegen', { core: true, prefix: 'auf', sep: 'trennbar', stress: 'áufzeigen', morph: 'auf-zeig-en', tr: 'figurative' }),
    V('r5-zeigen-vorzeigen', 'vorzeigen', ['zeigt vor', 'zeigte vor', 'hat vorgezeigt'], 'предъявлять', 'to show, present (a document)',
      ex('Bitte [[zeigen]] Sie am Eingang Ihren Ausweis [[vor]].', 'Предъявите, пожалуйста, на входе удостоверение.', 'Please show your ID at the entrance.'), { core: true, prefix: 'vor', sep: 'trennbar', stress: 'vórzeigen', morph: 'vor-zeig-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'vor- = перед кем-то.', en: 'vor- = in front of somebody.' } }, level: 'B2' }),
    N('r5-zeigen-zeiger', 'der', 'Zeiger', 'die Zeiger', 'стрелка (часов, прибора)', 'hand (of a clock), pointer',
      ex('Der große [[Zeiger]] steht auf der Zwölf.', 'Большая стрелка стоит на двенадцати.', 'The big hand is on the twelve.'), { core: true, level: 'B2' }),
    N('r5-zeigen-zeigefinger', 'der', 'Zeigefinger', 'die Zeigefinger', 'указательный палец', 'index finger',
      ex('Er tippt nur mit dem [[Zeigefinger]].', 'Он печатает только указательным пальцем.', 'He types only with his index finger.'), { level: 'B2' }),
    E('b1-home-anzeige'),
    W('r5-zeigen-vorzeigbar', 'adj', 'vorzeigbar', 'презентабельный', 'presentable',
      ex('Endlich ist die Wohnung [[vorzeigbar]].', 'Наконец-то квартиру не стыдно показать.', 'The flat is finally presentable.'), { level: 'C1' })
  ]);

  R('bilden', 'образовывать, формировать', 'to form; to educate',
    ['Правильный глагол с двумя линиями: «формировать» (eine Schlange bilden) и «образование» (die Bildung, gebildet). Возвратно: sich bilden — образовываться; sich weiterbilden — повышать квалификацию.',
     'A regular verb with two strands: “to form” (eine Schlange bilden) and “education” (die Bildung, gebildet). Reflexive: sich bilden — to form; sich weiterbilden — to do further training.'], [
    V('r5-bilden-bilden', 'bilden', ['bildet', 'bildete', 'hat gebildet'], 'образовывать, формировать', 'to form; to educate',
      ex('Vor der Kasse [[bildete]] sich eine lange Schlange.', 'Перед кассой образовалась длинная очередь.', 'A long queue formed at the checkout.'), { base: true, level: 'B2' }),
    V('r5-bilden-ausbilden', 'ausbilden', ['bildet aus', 'bildete aus', 'hat ausgebildet'], 'обучать (профессии)', 'to train',
      ex('Der Betrieb [[bildet]] jedes Jahr drei Köche [[aus]].', 'Предприятие каждый год обучает трёх поваров.', 'The business trains three cooks every year.'), { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áusbilden', morph: 'aus-bild-en', tr: 'figurative', pd: { ex: 0, meaning: 2, explain: { ru: 'aus- = до конца, до готового специалиста.', en: 'aus- = through to the end, fully trained.' } }, level: 'B1' }),
    V('r5-bilden-weiterbilden', 'sich weiterbilden', ['bildet sich weiter', 'bildete sich weiter', 'hat sich weitergebildet'], 'повышать квалификацию', 'to do further training',
      ex('Ich möchte [[mich]] im Bereich Datenschutz [[weiterbilden]].', 'Я хочу повысить квалификацию в области защиты данных.', 'I’d like to do further training in data protection.'), { core: true, prefix: 'weiter', sep: 'trennbar', stress: 'wéiterbilden', morph: 'weiter-bild-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'weiter- = дальше, продолжая.', en: 'weiter- = further, continuing.' } }, level: 'B2' }),
    V('r5-bilden-nachbilden', 'nachbilden', ['bildet nach', 'bildete nach', 'hat nachgebildet'], 'воспроизводить, копировать', 'to reproduce, replicate',
      ex('Der Künstler hat die Stadt in Holz [[nachgebildet]].', 'Художник воспроизвёл город в дереве.', 'The artist replicated the city in wood.'), { prefix: 'nach', sep: 'trennbar', stress: 'náchbilden', morph: 'nach-bild-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'nach- = по образцу.', en: 'nach- = after a model.' } }, level: 'C1' }),
    E('pro-m4-abbilden', { prefix: 'ab', sep: 'trennbar', stress: 'ábbilden', morph: 'ab-bild-en', tr: 'figurative' }),
    E('w5-sich-einbilden', { prefix: 'ein', sep: 'trennbar', stress: 'éinbilden', morph: 'ein-bild-en', tr: 'figurative' }),
    N('r5-bilden-bildung', 'die', 'Bildung', '', 'образование', 'education',
      ex('[[Bildung]] darf nicht vom Einkommen der Eltern abhängen.', 'Образование не должно зависеть от дохода родителей.', 'Education must not depend on parents’ income.'), { core: true, level: 'B2' }),
    W('r5-bilden-eingebildet', 'adj', 'eingebildet', 'заносчивый, воображающий о себе', 'conceited; imaginary',
      ex('Er ist klug, aber furchtbar [[eingebildet]].', 'Он умён, но ужасно много о себе воображает.', 'He’s clever but terribly conceited.'), { core: true, level: 'C1' }),
    W('r5-bilden-gebildet', 'adj', 'gebildet', 'образованный', 'educated',
      ex('Sie ist sehr belesen und [[gebildet]].', 'Она очень начитанная и образованная.', 'She’s very well read and educated.'), { level: 'B2' })
  ]);

  R('werben', 'рекламировать; добиваться', 'to advertise; to woo, solicit',
    ['Сильный глагол: wirbt — warb — hat geworben. werben für + Akk. — рекламировать; werben um + Akk. — добиваться (доверия, руки). sich bewerben um + Akk. — подавать заявку.',
     'Strong verb: wirbt — warb — hat geworben. werben für + acc. — to advertise; werben um + acc. — to try to win (trust, somebody’s hand). sich bewerben um + acc. — to apply for.'], [
    V('r5-werben-werben', 'werben', ['wirbt', 'warb', 'hat geworben'], 'рекламировать; добиваться', 'to advertise; to woo, solicit',
      ex('Die Stadt [[wirbt]] um junge Familien.', 'Город стремится привлечь молодые семьи.', 'The city is trying to attract young families.'), { base: true, level: 'B2' }),
    E('b1-work-bewerben', { core: true, prefix: 'be', sep: 'untrennbar', stress: 'bewérben', morph: 'be-werb-en', tr: 'figurative' }),
    V('r5-werben-anwerben', 'anwerben', ['wirbt an', 'warb an', 'hat angeworben'], 'вербовать, набирать', 'to recruit',
      ex('Die Klinik [[wirbt]] Pflegekräfte im Ausland [[an]].', 'Клиника набирает медперсонал за границей.', 'The hospital recruits nursing staff abroad.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánwerben', morph: 'an-werb-en', tr: 'transparent', pd: { ex: 0, meaning: 3, explain: { ru: 'an- = обращение к человеку.', en: 'an- = directed at a person.' } }, level: 'C1' }),
    E('w5-abwerben', { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábwerben', morph: 'ab-werb-en', tr: 'transparent' }),
    E('w5-erwerben', { prefix: 'er', sep: 'untrennbar', stress: 'erwérben', morph: 'er-werb-en', tr: 'figurative' }),
    E('b1-g2-werbung', { core: true }),
    N('r5-werben-bewerber', 'der', 'Bewerber', 'die Bewerber', 'соискатель, кандидат', 'applicant',
      ex('Auf die Stelle kamen achtzig [[Bewerber]].', 'На место претендовали восемьдесят человек.', 'There were eighty applicants for the job.'), { core: true, level: 'B2' }),
    E('b2-wirtschaft-wettbewerb')
  ]);

  R('deuten', 'толковать; указывать', 'to interpret; to point',
    ['Правильный глагол: auf etwas deuten — указывать на что-то; einen Traum deuten — толковать сон. Отсюда bedeuten (значить), eindeutig (однозначный) и deutlich (ясный).',
     'A regular verb: auf etwas deuten — to point at; einen Traum deuten — to interpret a dream. Hence bedeuten (to mean), eindeutig (unambiguous) and deutlich (clear).'], [
    V('r5-deuten-deuten', 'deuten', ['deutet', 'deutete', 'hat gedeutet'], 'толковать; указывать', 'to interpret; to point',
      ex('Alles [[deutet]] auf einen technischen Fehler.', 'Всё указывает на техническую ошибку.', 'Everything points to a technical fault.'), { base: true, level: 'C1' }),
    V('r5-deuten-bedeuten', 'bedeuten', ['bedeutet', 'bedeutete', 'hat bedeutet'], 'значить, означать', 'to mean',
      ex('Was [[bedeutet]] dieses Schild?', 'Что означает этот знак?', 'What does this sign mean?'), { core: true, prefix: 'be', sep: 'untrennbar', stress: 'bedéuten', morph: 'be-deut-en', tr: 'figurative', level: 'B1' }),
    E('c1-d23-andeuten', { core: true, prefix: 'an', sep: 'trennbar', stress: 'ándeuten', morph: 'an-deut-en', tr: 'figurative' }),
    V('r5-deuten-missdeuten', 'missdeuten', ['missdeutet', 'missdeutete', 'hat missdeutet'], 'неверно истолковать', 'to misinterpret',
      ex('Bitte [[missdeuten]] Sie mein Schweigen nicht.', 'Пожалуйста, не истолкуйте моё молчание превратно.', 'Please don’t misinterpret my silence.'), { core: true, prefix: 'miss', sep: 'untrennbar', stress: 'missdéuten', morph: 'miss-deut-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'miss- = неверно.', en: 'miss- = wrongly.' } }, level: 'C1' }),
    V('r5-deuten-hindeuten', 'hindeuten', ['deutet hin', 'deutete hin', 'hat hingedeutet'], 'указывать на (что-то)', 'to indicate, point to',
      ex('Nichts [[deutete]] auf eine Krise [[hin]].', 'Ничто не указывало на кризис.', 'Nothing pointed to a crisis.'), { core: true, prefix: 'hin', sep: 'trennbar', stress: 'híndeuten', morph: 'hin-deut-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'hin- = направление к предмету.', en: 'hin- = direction towards something.' } }, level: 'C1' }),
    N('r5-deuten-bedeutung', 'die', 'Bedeutung', 'die Bedeutungen', 'значение', 'meaning; importance',
      ex('Das Wort hat mehrere [[Bedeutungen]].', 'У этого слова несколько значений.', 'The word has several meanings.'), { core: true, level: 'B1' }),
    W('r5-deuten-eindeutig', 'adj', 'eindeutig', 'однозначный, явный', 'clear, unambiguous',
      ex('Die Beweise sind [[eindeutig]].', 'Доказательства однозначны.', 'The evidence is clear.'), { core: true, level: 'B2' }),
    E('w5-deutlich')
  ]);

  R('werten', 'оценивать, расценивать', 'to rate, judge',
    ['Правильный глагол от der Wert («ценность»). Вся семья про оценку: bewerten — поставить оценку, auswerten — обработать данные, abwerten — обесценить, aufwerten — повысить ценность.',
     'A regular verb from der Wert (value). The whole family is about value: bewerten — to rate, auswerten — to analyse data, abwerten — to devalue, aufwerten — to upgrade.'], [
    V('r5-werten-werten', 'werten', ['wertet', 'wertete', 'hat gewertet'], 'оценивать, расценивать', 'to rate, judge',
      ex('Die Presse [[wertet]] das Treffen als Erfolg.', 'Пресса расценивает встречу как успех.', 'The press regards the meeting as a success.'), { base: true, level: 'C1' }),
    E('it-sec-bewerten', { core: true, prefix: 'be', sep: 'untrennbar', stress: 'bewérten', morph: 'be-wert-en', tr: 'transparent' }),
    E('it-sec-auswerten', { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áuswerten', morph: 'aus-wert-en', tr: 'figurative' }),
    V('r5-werten-verwerten', 'verwerten', ['verwertet', 'verwertete', 'hat verwertet'], 'использовать, утилизировать', 'to make use of, recycle',
      ex('Aus den Resten lässt sich noch etwas [[verwerten]].', 'Остатки ещё можно пустить в дело.', 'You can still make use of the leftovers.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verwérten', morph: 'ver-wert-en', tr: 'figurative', level: 'C1' }),
    V('r5-werten-abwerten', 'abwerten', ['wertet ab', 'wertete ab', 'hat abgewertet'], 'обесценивать; принижать', 'to devalue; to disparage',
      ex('Sie [[wertet]] gern die Arbeit anderer [[ab]].', 'Она любит принижать работу других.', 'She likes to disparage other people’s work.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábwerten', morph: 'ab-wert-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'ab- = вниз.', en: 'ab- = down.' } }, level: 'C1' }),
    E('w5-aufwerten', { prefix: 'auf', sep: 'trennbar', stress: 'áufwerten', morph: 'auf-wert-en', tr: 'transparent' }),
    N('r5-werten-wert', 'der', 'Wert', 'die Werte', 'ценность, стоимость', 'value',
      ex('Der [[Wert]] des Hauses hat sich verdoppelt.', 'Стоимость дома удвоилась.', 'The value of the house has doubled.'), { core: true, level: 'B1' }),
    W('r5-werten-wertvoll', 'adj', 'wertvoll', 'ценный', 'valuable',
      ex('Danke für den [[wertvollen]] Hinweis.', 'Спасибо за ценный совет.', 'Thank you for the valuable tip.'), { level: 'B1' }),
    W('r5-werten-minderwertig', 'adj', 'minderwertig', 'некачественный', 'inferior, low-quality',
      ex('Die Möbel sind aus [[minderwertigem]] Holz.', 'Мебель сделана из некачественного дерева.', 'The furniture is made of inferior wood.'), { level: 'C1' })
  ]);

  R('gleichen', 'походить на', 'to resemble',
    ['Сильный глагол с Dativ: Er gleicht seinem Vater. — glich — hat geglichen. От gleich («одинаковый»): vergleichen — сравнить, ausgleichen — уравновесить, begleichen — оплатить счёт.',
     'Strong verb with the dative: Er gleicht seinem Vater. — glich — hat geglichen. From gleich (“same”): vergleichen — to compare, ausgleichen — to balance out, begleichen — to settle a bill.'], [
    V('r5-gleichen-gleichen', 'gleichen', ['gleicht', 'glich', 'hat geglichen'], 'походить на', 'to resemble',
      ex('Die Zwillinge [[gleichen]] sich wie ein Ei dem anderen.', 'Близнецы похожи как две капли воды.', 'The twins are as alike as two peas in a pod.'), { base: true, level: 'C1' }),
    V('r5-gleichen-vergleichen', 'vergleichen', ['vergleicht', 'verglich', 'hat verglichen'], 'сравнивать', 'to compare',
      ex('[[Vergleichen]] Sie die Preise, bevor Sie buchen.', 'Сравните цены, прежде чем бронировать.', 'Compare prices before you book.'), { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'vergléichen', morph: 'ver-gleich-en', tr: 'figurative', level: 'B1' }),
    E('w5-ausgleichen', { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áusgleichen', morph: 'aus-gleich-en', tr: 'transparent' }),
    V('r5-gleichen-angleichen', 'angleichen', ['gleicht an', 'glich an', 'hat angeglichen'], 'приводить в соответствие', 'to bring into line, adjust',
      ex('Die Gehälter werden [[angeglichen]].', 'Зарплаты приводят в соответствие.', 'Salaries are being brought into line.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ángleichen', morph: 'an-gleich-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'an- = приближение.', en: 'an- = approach.' } }, level: 'C1' }),
    E('w5-abgleichen', { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábgleichen', morph: 'ab-gleich-en', tr: 'figurative' }),
    E('telc26-begleichen', { prefix: 'be', sep: 'untrennbar', stress: 'begléichen', morph: 'be-gleich-en', tr: 'figurative' }),
    E('b1-g2-vergleich', { core: true }),
    E('b2-kultur-ausgleich'),
    W('r5-gleichen-unvergleichlich', 'adj', 'unvergleichlich', 'несравненный', 'incomparable',
      ex('Der Blick vom Gipfel ist [[unvergleichlich]].', 'Вид с вершины несравненный.', 'The view from the summit is incomparable.'), { level: 'C1' })
  ]);

  R('scheiden', 'расторгать брак; отделять', 'to divorce; to separate',
    ['Сильный глагол: scheidet — schied — geschieden. sich scheiden lassen — развестись. unterscheiden — различать, entscheiden — решать (букв. «отделить» одно от другого), ausscheiden — выбыть.',
     'Strong verb: scheidet — schied — geschieden. sich scheiden lassen — to get divorced. unterscheiden — to distinguish, entscheiden — to decide, ausscheiden — to drop out.'], [
    V('r5-scheiden-scheiden', 'scheiden', ['scheidet', 'schied', 'hat geschieden'], 'расторгать брак; отделять', 'to divorce; to separate',
      ex('Ihre Eltern haben sich [[scheiden]] lassen.', 'Её родители развелись.', 'Her parents got divorced.'), { base: true, level: 'B2' }),
    V('r5-scheiden-entscheiden', 'entscheiden', ['entscheidet', 'entschied', 'hat entschieden'], 'решать', 'to decide',
      ex('Das kann nur der Chef [[entscheiden]].', 'Это может решить только начальник.', 'Only the boss can decide that.'), { core: true, prefix: 'ent', sep: 'untrennbar', stress: 'entschéiden', morph: 'ent-scheid-en', tr: 'figurative', level: 'B1' }),
    E('c1-w2-entkraeften-w2', { core: true, prefix: 'unter', sep: 'untrennbar', stress: 'unterschéiden', morph: 'unter-scheid-en', tr: 'transparent' }),
    V('r5-scheiden-ausscheiden', 'ausscheiden', ['scheidet aus', 'schied aus', 'ist ausgeschieden'], 'выбывать; уходить (с поста)', 'to drop out, be eliminated; to leave',
      ex('Das Team ist im Halbfinale [[ausgeschieden]].', 'Команда выбыла в полуфинале.', 'The team was knocked out in the semi-final.'), { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áusscheiden', morph: 'aus-scheid-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'aus- = вон, наружу.', en: 'aus- = out.' } }, level: 'C1' }),
    E('b1-g2-scheidung', { core: true }),
    N('r5-scheiden-unterschied', 'der', 'Unterschied', 'die Unterschiede', 'разница, различие', 'difference',
      ex('Ich schmecke keinen [[Unterschied]].', 'Я не чувствую разницы на вкус.', 'I can’t taste any difference.'), { core: true, level: 'B1' }),
    E('w5-entscheidend', { core: true }),
    W('r5-scheiden-unterschiedlich', 'adj', 'unterschiedlich', 'разный, различный', 'different, varying',
      ex('Wir sind sehr [[unterschiedlich]], verstehen uns aber gut.', 'Мы очень разные, но хорошо ладим.', 'We’re very different but get on well.'), { level: 'B1' }),
    E('w5-bescheiden')
  ]);

  R('kehren', 'поворачивать; мести', 'to turn; to sweep',
    ['Два омонима: kehren «поворачивать» и kehren «мести» (на юге, север — fegen). Приставочные глаголы идут от первого: zurückkehren — вернуться, umkehren — повернуть назад.',
     'Two homonyms: kehren “to turn” and kehren “to sweep” (southern; the north says fegen). The prefixed verbs come from the first: zurückkehren — to return, umkehren — to turn back.'], [
    V('r5-kehren-kehren', 'kehren', ['kehrt', 'kehrte', 'hat gekehrt'], 'поворачивать; мести', 'to turn; to sweep',
      ex('Im Herbst muss man jeden Tag den Hof [[kehren]].', 'Осенью двор приходится мести каждый день.', 'In autumn you have to sweep the yard every day.'), { base: true, level: 'C1' }),
    V('r5-kehren-zurueckkehren', 'zurückkehren', ['kehrt zurück', 'kehrte zurück', 'ist zurückgekehrt'], 'возвращаться', 'to return',
      ex('Nach zehn Jahren [[kehrte]] sie in ihre Heimat [[zurück]].', 'Через десять лет она вернулась на родину.', 'After ten years she returned to her home country.'), { core: true, prefix: 'zurück', sep: 'trennbar', stress: 'zurǘckkehren', morph: 'zurück-kehr-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'zurück- = обратно.', en: 'zurück- = back.' } }, level: 'B2' }),
    V('r5-kehren-umkehren', 'umkehren', ['kehrt um', 'kehrte um', 'ist umgekehrt'], 'поворачивать назад', 'to turn back',
      ex('Der Weg war gesperrt, wir mussten [[umkehren]].', 'Дорога была закрыта, пришлось повернуть назад.', 'The path was closed and we had to turn back.'), { core: true, prefix: 'um', sep: 'trennbar', stress: 'úmkehren', morph: 'um-kehr-en', tr: 'transparent', pd: { ex: 0, meaning: 2, explain: { ru: 'um- = разворот.', en: 'um- = turning round.' } }, level: 'B2' }),
    V('r5-kehren-einkehren', 'einkehren', ['kehrt ein', 'kehrte ein', 'ist eingekehrt'], 'заглянуть (в кафе); воцаряться', 'to stop off (at an inn); to settle in',
      ex('Nach der Wanderung [[kehrten]] wir in einer Hütte [[ein]].', 'После похода мы заглянули в горную хижину.', 'After the hike we stopped off at a mountain hut.'), { prefix: 'ein', sep: 'trennbar', stress: 'éinkehren', morph: 'ein-kehr-en', tr: 'figurative', pd: { ex: 0, meaning: 0, explain: { ru: 'ein- = внутрь.', en: 'ein- = inside.' } }, level: 'C1' }),
    E('b1-society-verkehr', { core: true }),
    W('r5-kehren-verkehrt', 'adj', 'verkehrt', 'неправильный, шиворот-навыворот', 'wrong, the wrong way round',
      ex('Du hast den Pulli [[verkehrt]] herum an.', 'Ты надел свитер наизнанку.', 'You’re wearing your jumper the wrong way round.'), { core: true, level: 'B2' }),
    E('b1-g2-rueckkehr', { core: true }),
    E('c1-w2-nebenwirkung'),
    E('b1-g2-umgekehrt')
  ]);

  R('rücken', 'двигать(ся), сдвигать(ся)', 'to move, shift',
    ['Правильный глагол для небольших сдвигов: einen Stuhl rücken; с sein — «подвинуться»: Kannst du ein Stück rücken? Не путайте с der Rücken («спина»).',
     'A regular verb for small shifts: einen Stuhl rücken; with sein, “to move up”: Kannst du ein Stück rücken? Don’t confuse it with der Rücken (back).'], [
    V('r5-ruecken-ruecken', 'rücken', ['rückt', 'rückte', 'hat gerückt'], 'двигать(ся), сдвигать(ся)', 'to move, shift',
      ex('Kannst du bitte ein Stück zur Seite [[rücken]]?', 'Можешь немного подвинуться?', 'Could you move over a bit, please?'), { base: true, level: 'B2' }),
    V('r5-ruecken-ausruecken', 'ausrücken', ['rückt aus', 'rückte aus', 'ist ausgerückt'], 'выезжать (о пожарных, полиции)', 'to be called out',
      ex('Die Feuerwehr musste dreimal [[ausrücken]].', 'Пожарным пришлось выезжать трижды.', 'The fire brigade was called out three times.'), { core: true, prefix: 'aus', sep: 'trennbar', stress: 'áusrücken', morph: 'aus-rück-en', tr: 'transparent', pd: { ex: 0, meaning: 0, explain: { ru: 'aus- = наружу.', en: 'aus- = outward.' } }, level: 'C1' }),
    V('r5-ruecken-vorruecken', 'vorrücken', ['rückt vor', 'rückte vor', 'ist vorgerückt'], 'продвигаться вперёд', 'to advance, move up',
      ex('Unsere Mannschaft ist auf Platz zwei [[vorgerückt]].', 'Наша команда поднялась на второе место.', 'Our team has moved up to second place.'), { core: true, prefix: 'vor', sep: 'trennbar', stress: 'vórrücken', morph: 'vor-rück-en', tr: 'transparent', pd: { ex: 0, meaning: 3, explain: { ru: 'vor- = вперёд.', en: 'vor- = forward.' } }, level: 'C1' }),
    V('r5-ruecken-nachruecken', 'nachrücken', ['rückt nach', 'rückte nach', 'ist nachgerückt'], 'занимать освободившееся место', 'to move up, follow on',
      ex('Für die Abgeordnete [[rückt]] ein Parteikollege [[nach]].', 'Место депутата займёт однопартиец.', 'A party colleague will take over the MP’s seat.'), { core: true, prefix: 'nach', sep: 'trennbar', stress: 'náchrücken', morph: 'nach-rück-en', tr: 'transparent', pd: { ex: 0, meaning: 3, explain: { ru: 'nach- = вслед.', en: 'nach- = following after.' } }, level: 'C1' }),
    V('r5-ruecken-verruecken', 'verrücken', ['verrückt', 'verrückte', 'hat verrückt'], 'сдвигать', 'to shift, displace',
      ex('Den Schrank kann man allein nicht [[verrücken]].', 'В одиночку этот шкаф не сдвинуть.', 'You can’t shift that wardrobe on your own.'), { prefix: 'ver', sep: 'untrennbar', stress: 'verrǘcken', morph: 'ver-rück-en', tr: 'figurative', level: 'C1' }),
    W('r5-ruecken-verrueckt', 'adj', 'verrückt', 'сумасшедший', 'crazy',
      ex('Bist du [[verrückt]] geworden?', 'Ты с ума сошёл?', 'Have you gone crazy?'), { core: true, level: 'B1' }),
    N('r5-ruecken-ruck', 'der', 'Ruck', 'die Rucke', 'рывок', 'jolt, jerk',
      ex('Mit einem [[Ruck]] fuhr der Zug an.', 'Поезд тронулся рывком.', 'The train set off with a jolt.'), { level: 'C1' })
  ]);

  R('schauen', 'смотреть, глядеть', 'to look',
    ['Правильный глагол; на юге и в Австрии заменяет sehen и gucken. zuschauen — смотреть за тем, что делают; anschauen — рассматривать; nachschauen — проверить, поискать.',
     'A regular verb; in the south and in Austria it replaces sehen and gucken. zuschauen — to watch somebody do something; anschauen — to look at; nachschauen — to check, look up.'], [
    V('r5-schauen-schauen', 'schauen', ['schaut', 'schaute', 'hat geschaut'], 'смотреть, глядеть', 'to look',
      ex('[[Schau]] mal, da drüben ist noch ein Platz frei!', 'Смотри, вон там есть свободное место!', 'Look, there’s a free seat over there!'), { base: true, level: 'B1' }),
    V('r5-schauen-anschauen', 'sich anschauen', ['schaut sich an', 'schaute sich an', 'hat sich angeschaut'], 'рассматривать, смотреть (фильм)', 'to look at, watch',
      ex('Wollen wir [[uns]] heute den neuen Film [[anschauen]]?', 'Посмотрим сегодня новый фильм?', 'Shall we watch the new film today?'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánschauen', morph: 'an-schau-en', tr: 'transparent', pd: { ex: 0, meaning: 3, explain: { ru: 'an- = взгляд направлен на объект.', en: 'an- = directed at something.' } }, level: 'B1' }),
    V('r5-schauen-nachschauen', 'nachschauen', ['schaut nach', 'schaute nach', 'hat nachgeschaut'], 'проверить, посмотреть (в словаре)', 'to check, look up',
      ex('Ich [[schaue]] kurz [[nach]], ob wir noch Eier haben.', 'Я сейчас проверю, есть ли у нас ещё яйца.', 'I’ll just check whether we still have eggs.'), { core: true, prefix: 'nach', sep: 'trennbar', stress: 'náchschauen', morph: 'nach-schau-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'nach- = проверка.', en: 'nach- = checking.' } }, level: 'B1' }),
    V('r5-schauen-zuschauen', 'zuschauen', ['schaut zu', 'schaute zu', 'hat zugeschaut'], 'смотреть (как кто-то делает)', 'to watch',
      ex('Beim Kochen [[schaut]] er mir gern [[zu]].', 'Он любит смотреть, как я готовлю.', 'He likes watching me cook.'), { core: true, prefix: 'zu', sep: 'trennbar', stress: 'zúschauen', morph: 'zu-schau-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'zu- = внимание к кому-то.', en: 'zu- = directed towards somebody.' } }, level: 'B1' }),
    V('r5-schauen-vorbeischauen', 'vorbeischauen', ['schaut vorbei', 'schaute vorbei', 'hat vorbeigeschaut'], 'заглянуть, зайти', 'to drop by',
      ex('[[Schau]] doch am Abend mal [[vorbei]]!', 'Заглядывай как-нибудь вечером!', 'Drop by one evening!'), { sep: 'trennbar', stress: 'vorbéischauen', morph: 'vorbei-schau-en', tr: 'transparent', level: 'B1' }),
    E('w5-durchschauen', { core: true, prefix: 'durch', sep: 'untrennbar', stress: 'durchscháuen', morph: 'durch-schau-en', tr: 'transparent' }),
    E('b1-leisure-zuschauer', { core: true }),
    E('pro-m4-anschaulich', { core: true }),
    N('r5-schauen-weltanschauung', 'die', 'Weltanschauung', 'die Weltanschauungen', 'мировоззрение', 'world view',
      ex('Wir haben völlig verschiedene [[Weltanschauungen]].', 'У нас совершенно разные мировоззрения.', 'We have completely different world views.'), { level: 'C1' })
  ]);

  R('brennen', 'гореть, жечь', 'to burn',
    ['Смешанный тип: brennt — brannte — hat gebrannt. Как kennen, nennen, rennen. Переносно: für etwas brennen — гореть чем-то; darauf brennen — жаждать.',
     'Mixed verb: brennt — brannte — hat gebrannt, like kennen, nennen, rennen. Figuratively: für etwas brennen — to be passionate about; darauf brennen — to be dying to.'], [
    V('r5-brennen-brennen', 'brennen', ['brennt', 'brannte', 'hat gebrannt'], 'гореть, жечь', 'to burn',
      ex('In der Küche [[brennt]] noch Licht.', 'На кухне ещё горит свет.', 'There’s still a light on in the kitchen.'), { base: true, level: 'B1' }),
    E('b1-x27-verbrennen', { core: true, prefix: 'ver', sep: 'untrennbar', stress: 'verbrénnen', morph: 'ver-brenn-en', tr: 'transparent' }),
    V('r5-brennen-anbrennen', 'anbrennen', ['brennt an', 'brannte an', 'ist angebrannt'], 'пригореть', 'to burn, stick to the pan',
      ex('Rühr um, sonst [[brennt]] die Milch [[an]].', 'Помешай, а то молоко пригорит.', 'Stir it or the milk will burn.'), { core: true, prefix: 'an', sep: 'trennbar', stress: 'ánbrennen', morph: 'an-brenn-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'an- = прилипание к поверхности.', en: 'an- = sticking to a surface.' } }, level: 'B2' }),
    V('r5-brennen-abbrennen', 'abbrennen', ['brennt ab', 'brannte ab', 'ist abgebrannt'], 'сгореть дотла', 'to burn down',
      ex('Die Scheune ist bis auf die Mauern [[abgebrannt]].', 'Сарай сгорел до самых стен.', 'The barn burnt down to its walls.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábbrennen', morph: 'ab-brenn-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'ab- = до основания.', en: 'ab- = down.' } }, level: 'C1' }),
    V('r5-brennen-niederbrennen', 'niederbrennen', ['brennt nieder', 'brannte nieder', 'ist niedergebrannt'], 'сгореть дотла', 'to burn to the ground',
      ex('Das Theater [[brannte]] 1881 [[nieder]].', 'Театр сгорел дотла в 1881 году.', 'The theatre burnt to the ground in 1881.'), { sep: 'trennbar', stress: 'níederbrennen', morph: 'nieder-brenn-en', tr: 'transparent', level: 'C1' }),
    N('r5-brennen-brand', 'der', 'Brand', 'die Brände', 'пожар', 'fire, blaze',
      ex('Der [[Brand]] war nach zwei Stunden gelöscht.', 'Пожар потушили через два часа.', 'The fire was put out after two hours.'), { core: true, level: 'B2' }),
    W('r5-brennen-brennend', 'adj', 'brennend', 'жгучий, горящий', 'burning, urgent',
      ex('Das ist eine [[brennende]] Frage unserer Zeit.', 'Это жгучий вопрос нашего времени.', 'This is a burning question of our time.'), { core: true, level: 'C1' }),
    W('r5-brennen-abgebrannt', 'adj', 'abgebrannt', 'на мели, без гроша (разг.)', 'broke, skint',
      ex('Ich bin gerade total [[abgebrannt]].', 'Я сейчас совсем на мели.', 'I’m completely broke at the moment.'), { level: 'C1' }),
    N('r5-brennen-brennstoff', 'der', 'Brennstoff', 'die Brennstoffe', 'топливо', 'fuel',
      ex('Holz ist ein nachwachsender [[Brennstoff]].', 'Древесина — возобновляемое топливо.', 'Wood is a renewable fuel.'), { level: 'B2' })
  ]);

  R('trennen', 'разделять, разлучать', 'to separate',
    ['Правильный глагол. sich trennen von + Dat. — расстаться с. Müll trennen — сортировать мусор; getrennt zahlen — платить раздельно.',
     'A regular verb. sich trennen von + dat. — to split up with, part with. Müll trennen — to sort rubbish; getrennt zahlen — to pay separately.'], [
    E('b1-people-trennen', { base: true }),
    V('r5-trennen-abtrennen', 'abtrennen', ['trennt ab', 'trennte ab', 'hat abgetrennt'], 'отделять', 'to detach, cut off',
      ex('[[Trennen]] Sie den unteren Abschnitt [[ab]].', 'Отделите нижнюю часть.', 'Detach the lower section.'), { core: true, prefix: 'ab', sep: 'trennbar', stress: 'ábtrennen', morph: 'ab-trenn-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'ab- = отделение.', en: 'ab- = separation.' } }, level: 'C1' }),
    V('r5-trennen-durchtrennen', 'durchtrennen', ['trennt durch', 'trennte durch', 'hat durchgetrennt'], 'перерезать', 'to sever, cut through',
      ex('Jemand hat das Kabel [[durchgetrennt]].', 'Кто-то перерезал кабель.', 'Somebody has severed the cable.'), { core: true, prefix: 'durch', sep: 'trennbar', stress: 'dúrchtrennen', morph: 'durch-trenn-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'durch- = насквозь.', en: 'durch- = right through.' } }, level: 'C1' }),
    V('r5-trennen-auftrennen', 'auftrennen', ['trennt auf', 'trennte auf', 'hat aufgetrennt'], 'распарывать', 'to unpick (a seam)',
      ex('Ich muss die Naht noch einmal [[auftrennen]].', 'Мне придётся ещё раз распороть шов.', 'I’ll have to unpick the seam again.'), { prefix: 'auf', sep: 'trennbar', stress: 'áuftrennen', morph: 'auf-trenn-en', tr: 'transparent', pd: { ex: 0, meaning: 1, explain: { ru: 'auf- = раскрытие.', en: 'auf- = opening.' } }, level: 'C1' }),
    E('b2-bez-trennung', { core: true }),
    W('r5-trennen-getrennt', 'adj', 'getrennt', 'раздельный', 'separate(ly)',
      ex('Zahlen Sie zusammen oder [[getrennt]]?', 'Вы платите вместе или раздельно?', 'Are you paying together or separately?'), { core: true, level: 'B1' }),
    W('r5-trennen-untrennbar', 'adj', 'untrennbar', 'неразрывный', 'inseparable',
      ex('Musik und Tanz sind hier [[untrennbar]] verbunden.', 'Музыка и танец здесь неразрывно связаны.', 'Music and dance are inseparably linked here.'), { core: true, level: 'C1' })
  ]);
})();
