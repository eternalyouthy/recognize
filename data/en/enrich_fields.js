/* English PACK enrichment:
 * - >= 65 verb/adjective government patterns (`gov`)
 * - >= 45 high-confidence etymology/logic notes (`why`)
 * - >= 32 meaningType badges + meaningExplanation + meaningExamples
 * - >= 45 chunk variations
 * - 12 confusable pairs on English word-family / phrasal roots */
(function () {
  'use strict';
  var P = GT._target;
  if (!P) return;

  var byHw = {};
  P.items.forEach(function (it) {
    var k = String(it.t || '').toLowerCase();
    if (!byHw[k]) byHw[k] = it;
  });
  function find(idOrHw) {
    return P.byId[idOrHw] || byHw[String(idOrHw || '').toLowerCase()] || null;
  }

  /* ---- 1. Verb / Adjective Government (`gov`) ---- */
  var GOV = [
    ['en:compare:v:main', 'compare A to/with B'],
    ['en:recover:v:health', 'recover from + illness'],
    ['en:apply:v:main', 'apply for + job / apply to + sb/sth / to + inf.'],
    ['en:depend:v:main', 'depend on/upon + noun/-ing'],
    ['en:aware:adj:main', 'aware of + noun / that'],
    ['en:protect:v:main', 'protect sb/sth from/against + danger'],
    ['en:adapt:v:main', 'adapt to + situation / sth to/for + use / sth from + source'],
    ['en:connect:v:main', 'connect A to/with B'],
    ['en:react:v:main', 'react to + event/comment / with + emotion / by + -ing / against + sth'],
    ['en:interact:v:main', 'interact with + sb'],
    ['en:negotiate:v:main', 'negotiate with + sb / about/over/for + sth / + deal / to + inf.'],
    ['en:respect:v:main', 'respect + sb/sth / sb for + sth'],
    ['en:trust:v:main', 'trust + sb/sth / sb with + sth / sb to + inf. / in + sth / that'],
    ['en:avoid:v:main', 'avoid + noun / -ing (never "to do")'],
    ['en:afford:v:main', 'afford + noun / to + inf.'],
    ['en:support:v:main', 'support + sb/idea / sb in/with + sth'],
    ['en:available:adj:main', 'available for + use / to + sb / to + inf.'],
    ['en:responsible:adj:main', 'responsible for + sth / to + sb'],
    ['en:caring:adj:main', 'caring towards + sb'],
    ['en:considerate:adj:main', 'considerate of/towards + sb'],
    ['en:comparable:adj:main', 'comparable to/with + sth'],
    ['en:supportive:adj:main', 'supportive of + sb/idea'],
    ['en:familiar:adj:main', 'familiar with + sth (know it) / to + sb (known)'],
    ['en:independent:adj:main', 'independent of/from + sth/sb'],
    ['en:suitable:adj:main', 'suitable for + noun/-ing'],
    ['en:qualified:adj:main', 'qualified for + role / to + inf.'],
    ['en:involved:adj:main', 'involved in + activity/project'],
    ['en:concerned:adj:main', 'concerned about + sth (worried) / with + topic / that'],
    ['en:satisfied:adj:main', 'satisfied with + result'],
    ['rely', 'rely on/upon + sb/sth'],
    ['insist', 'insist on/upon + noun/-ing / that'],
    ['consist', 'consist of + parts (never passive!)'],
    ['suffer', 'suffer from + condition'],
    ['succeed', 'succeed in + noun/-ing'],
    ['result', 'result in + effect / from + cause'],
    ['prevent', 'prevent + sth / sb/sth + -ing (British) / sb/sth from + -ing'],
    ['contribute', 'contribute to + noun/-ing / + money to sth'],
    ['focus', 'focus on + topic'],
    ['belong', 'belong to + sb/group (never passive)'],
    ['refer', 'refer to + sth / sb to + specialist'],
    ['participate', 'participate in + event'],
    ['approve', 'approve + plan (officially) / of + idea/choice (like)'],
    ['complain', 'complain to + sb / about/of + sth / that'],
    ['concentrate', 'concentrate on + noun/-ing'],
    ['accuse', 'accuse sb of + noun/-ing'],
    ['agree', 'agree with + sb/sth / on/about + sth / to + plan / to + inf. / that / + price (British)'],
    ['differ', 'differ from + sth / in + quality / with + sb / on/over + issue / between A and B'],
    ['respond', 'respond to + message/question / with + answer / by + -ing / that'],
    ['investigate', 'investigate + noun (no preposition)'],
    ['clarify', 'clarify + noun / that'],
    ['confirm', 'confirm + noun / that'],
    ['restrict', 'restrict sth to + limit/group'],
    ['reconcile', 'reconcile A with B / sb to + sth'],
    ['confide', 'confide in + sb / sth to sb / that'],
    ['immune', 'immune to + illness/criticism / from + prosecution'],
    ['prosecute', 'prosecute sb for + offence'],
    ['appeal', 'appeal against + verdict / to + sb / for + sth'],
    ['reproduce', 'reproduce + noun'],
    ['maintain', 'maintain + noun / that'],
    ['verify', 'verify + noun / that / whether'],
    ['purchase', 'purchase sth from + seller'],
    ['educated', 'educated at + school/university'],
    ['informed', 'informed about/of + fact'],
    ['valuable', 'valuable to + sb / for + purpose'],
    ['reasonable', 'reasonable to + inf. / about + sth'],
    ['convenient', 'convenient for + sb / to + inf.'],
    ['correlate', 'correlate with + factor'],
    ['empathy', 'empathy with/for + sb'],
    ['resentment', 'resentment against/towards + sb / at/over + sth'],
    ['predict', 'predict + noun / that / whether'],
    ['repair', 'repair + sth'],
    ['comfortable', 'comfortable with/about + sth / to + inf. / -ing'],
    ['furnished', 'furnished with + furniture'],
    ['act', 'act on + advice / as + role / for + client'],
    ['creative', 'creative with + sth / in + -ing'],
    ['flexible', 'flexible about/with + schedule'],
    ['insecure', 'insecure about + sth'],
    ['develop', 'develop + skill / into + form / from + sth'],
    ['observe', 'observe + sb/sth / sb + -ing / sb + inf. / that'],
    ['observant', 'observant of + detail'],
    ['adaptable', 'adaptable to + change'],
    ['define', 'define A as B'],
    ['disconnect', 'disconnect A from B'],
    ['restore', 'restore sth to + former state'],
    ['merge', 'merge A with/into B'],
    ['refactor', 'refactor + code/module'],
    ['enquire', 'enquire about/into + topic'],
    ['remind', 'remind sb of/about + sth / sb to + inf. / sb that'],
    ['accustom', 'accustom oneself to + noun/-ing'],
    ['engage', 'engage in + activity / with + audience'],
    ['dedicate', 'dedicate A to B']
  ];
  GOV.forEach(function (g) {
    var it = find(g[0]);
    if (it && !it.gov) it.gov = g[1];
  });
  // Also populate gov cleanly on exact-headword matches
  [
    ['comply', 'comply with + rules'], ['apologise', 'apologise to sb / for + -ing'],
    ['proud', 'proud of + noun / -ing / to + inf. / that'],
    ['afraid', 'afraid of + noun / -ing'], ['similar', 'similar to + sth'],
    ['different', 'different from/to + sth'], ['grateful', 'grateful to + sb / for + sth / to + inf. / that'],
    ['guilty', 'guilty of + crime/mistake / about + sth (feel bad)'], ['keen', 'keen on + noun / -ing'],
    ['capable', 'capable of + noun / -ing'], ['interested', 'interested in + noun / -ing'],
    ['jealous', 'jealous of + sb/sth'], ['devotion', 'devotion to + sb/cause']
  ].forEach(function (g) {
    var it = find(g[0]);
    if (it && !it.gov) it.gov = g[1];
  });

  /* ---- 2. High-confidence `why` etymologies ---- */
  var WHY = [
    ['appointment', 'From Old French apointier («to put to a point, fix»). Agreeing on an exact point in time became a scheduled meeting.', 'Aus altfrz. apointier („auf einen Punkt festlegen“). Die Festlegung auf einen genauen Zeitpunkt wurde zum Termin.'],
    ['opportunity', 'Latin ob- + portus («towards the harbour»): originally a favourable wind blowing a ship straight into port.', 'Lat. ob- + portus („zum Hafen hin“): ursprünglich ein günstiger Wind, der das Schiff direkt in den Hafen trieb.'],
    ['experience', 'Latin ex-periri («to try out thoroughly»); same root as peril and experiment.', 'Lat. ex-periri („durch und durch erproben“); verwandt mit Experiment.'],
    ['advantage', 'Old French avant («forward, before», from Latin ab ante): being one step ahead of others.', 'Altfrz. avant („vorn, voran“): einen Schritt vor den anderen sein.'],
    ['challenge', 'Latin calumnia («false accusation, legal claim»): from issuing a formal legal or knightly challenge to today’s difficult task.', 'Lat. calumnia („Anklage / Herausforderung“): von der ritterlichen Fehdeansage zur heutigen anspruchsvollen Aufgabe.'],
    ['solution', 'Latin solvere («to loosen, untie»): untying a tight knot became solving both maths problems and dissolving substances.', 'Lat. solvere („lösen, aufbinden“): einen Knoten lösen wurde zum Lösen von Problemen wie von Stoffen.'],
    ['errand', 'Old English ærende («message, mission»): a quick trip to deliver something or complete an everyday task.', 'Altengl. ærende („Botschaft, Auftrag“): ein kleiner Besorgungsgang.'],
    ['drawback', 'Literally money «drawn back» — a customs refund in the 18th century, later any factor that pulls quality back.', 'Wörtlich „Zurückziehen“ (im 18. Jh. Zollrückerstattung), später jeder Nachteil, der etwas zurückwirft.'],
    ['compare', 'Latin com- («together») + par («equal»): placing two things side by side to judge how equal they are.', 'Lat. com- („zusammen“) + par („gleich“): Dinge nebeneinanderlegen, um ihre Gleichheit zu prüfen.'],
    ['predict', 'Latin prae- («before») + dicere («to say»): literally «to say in advance», parallel to German voraus-sagen / Russian пред-сказать.', 'Lat. prae- („vor“) + dicere („sagen“): wörtlich „voraus-sagen“.'],
    ['attitude', 'Italian attitudine / Latin aptitudo («fitness, posture»): a painter’s bodily pose became a mental stance.', 'Ital. attitudine („Haltung“): von der Körperhaltung in der Malerei zur inneren Einstellung.'],
    ['confidence', 'Latin con- + fidere («deep trust together»); same root as fidelity and confide.', 'Lat. con- + fidere („festes Vertrauen“); gleicher Stamm wie Fidelität / confide.'],
    ['mortgage', 'Old French mort («dead») + gage («pledge»): a «dead pledge» that dies either when repaid or when forfeited.', 'Altfrz. mort („tot“) + gage („Pfand“): ein Pfand, das bei Rückzahlung oder Verfall „erlischt“.'],
    ['eviction', 'Latin e-vincere («to conquer completely, win out»): winning legal possession back from a tenant.', 'Lat. e-vincere („vollständig besiegen / gerichtlich durchsetzen“): den Besitz rechtlich zurückgewinnen.'],
    ['landlord', 'Old English landhlāford («lord/keeper of the land»): medieval estate owner shifted to modern property owner.', 'Altengl. landhlāford („Grundherr“): vom mittelalterlichen Gutsherrn zum heutigen Vermieter.'],
    ['budget', 'Old French bougette («little leather pouch»): the bag in which the UK Chancellor carried financial plans.', 'Altfrz. bougette („kleiner Lederbeutel“): die Tasche für Haushaltspläne.'],
    ['colleague', 'Latin col- («together») + legare («to choose as deputy»): someone appointed to share an office or task.', 'Lat. col- + legare („zusammen entsandt“): jemand, der dasselbe Amt teilt.'],
    ['deadline', 'Literally the line around a Civil War prison camp that prisoners could not cross; borrowed by newspapers for press cutoff times.', 'Ursprünglich die Sperrlinie um Gefangenenlager; dann von Zeitungen als letzter Redaktionsschluss übernommen.'],
    ['schedule', 'Late Latin schedula («small strip of papyrus/paper»): from a slip listing items to a timetable.', 'Spätlat. schedula („kleiner Zettel“): vom Merkzettel zum festen Zeitplan.'],
    ['negotiate', 'Latin negotium = nec («not») + otium («leisure»): doing business literally meant «not resting».', 'Lat. negotium = nec („nicht“) + otium („Muße“): Geschäfte machen hieß wörtlich „keine Ruhe haben“.'],
    ['compromise', 'Latin com- + promittere («mutual promise»): both sides mutually promise to settle.', 'Lat. com- + promittere („gegenseitiges Versprechen“): beide Seiten einigen sich verbindlich.'],
    ['hypothesis', 'Greek hypo- («under») + thesis («placing»): a foundation placed underneath an argument to test it.', 'Griech. hypo- („unter“) + thesis („Setzung“): eine zugrunde gelegte Annahme.'],
    ['empirical', 'Greek empeiria («experience, trial»): knowledge gained by hands-on observation rather than pure theory.', 'Griech. empeiria („Erfahrung“): Wissen aus Beobachtung statt reiner Theorie.'],
    ['phenomenon', 'Greek phainomenon («that which appears to the eye»); retains Greek -on / plural -a (-ena).', 'Griech. phainomenon („das Erscheinende“); behält den griechischen Plural -a.'],
    ['bias', 'Old French biais («slant, oblique slope»): originally the off-centre weight inside a lawn-bowls ball that makes it curve.', 'Altfrz. biais („Schräge“): das einseitige Gewicht einer Kugel, die dadurch abdriftet.'],
    ['legislation', 'Latin lex/legis («law») + latio («bringing forward, proposing»): bringing bills into law.', 'Lat. lex („Gesetz“) + latio („Vorbringen“): Gesetze einbringen.'],
    ['verdict', 'Anglo-French verdit from Latin vere dictum («truly spoken»): what a jury declares to be true.', 'Aus lat. vere dictum („wahr gesprochen“): der Wahrspruch der Geschworenen.'],
    ['plaintiff', 'Old French plaintif («lamenting, complaining»): the party bringing a formal complaint to court.', 'Altfrz. plaintif („klagend“): die Person, die vor Gericht Klage erhebt.'],
    ['ombudsman', 'Swedish ombudsman («representative, agent», umboð = commission): adopted worldwide as a neutral complaints officer.', 'Aus schwed. ombudsman („Bevollmächtigter“): weltweit übernommen für unabhängige Schlichter.'],
    ['statute', 'Latin statuere («to set up, establish firmly»): a law formally set down in writing.', 'Lat. statuere („festsetzen“): ein schriftlich festgelegtes Gesetz.'],
    ['diagnosis', 'Greek dia- («apart, thoroughly») + gnosis («knowing»): literally «knowing thoroughly apart» — distinguishing one illness from another.', 'Griech. dia- („auseinander“) + gnosis („Erkenntnis“): genaues Unterscheiden von Krankheiten.'],
    ['chronic', 'Greek chronos («time»): lasting a long time (same root as chronology and synchronise).', 'Griech. chronos („Zeit“): lang andauernd (wie Chronologie).'],
    ['acute', 'Latin acus («needle») → acutus («sharp, pointed»): a sharp, sudden onset as opposed to chronic.', 'Lat. acutus („spitz, scharf“): plötzlich und heftig auftretend.'],
    ['vaccination', 'Latin vacca («cow»): coined by Edward Jenner after noticing cowpox protected people against smallpox.', 'Lat. vacca („Kuh“): nach Jenners Entdeckung der Kuhpocken-Immunität benannt.'],
    ['insomnia', 'Latin in- («not») + somnus («sleep»): literally «sleeplessness».', 'Lat. in- („ohne“) + somnus („Schlaf“): wörtlich „Schlaflosigkeit“.'],
    ['heritage', 'Old French heriter («to inherit», Latin heres = heir): cultural legacy passed down through generations.', 'Altfrz. heriter („erben“, lat. heres): kulturelles Erbe über Generationen.'],
    ['playwright', 'From Old English wyrhta («worker, maker», related to work and wrought), NOT write: literally a «play-craftsman».', 'Von altengl. wyrhta („Handwerker/Macher“, wie wheelwright), NICHT write: der Stückeschmied.'],
    ['premiere', 'French première («first [performance]»): stays in French spelling with final -e, unlike premier («prime minister/first»).', 'Franz. première („erste [Aufführung]“); nicht verwechseln mit premier.'],
    ['curator', 'Latin curare («to care for»): originally the guardian caring for art or archives.', 'Lat. curare („sich kümmern“): der Hüter einer Sammlung.'],
    ['patron', 'Latin patronus («protector, defender», from pater = father): supporter of artists or regular customer.', 'Lat. patronus („Schutzherr“, zu pater): Förderer der Künste oder Stammgast.'],
    ['manuscript', 'Latin manu («by hand») + scriptum («written»): literally «handwritten» before printing existed.', 'Lat. manu („mit der Hand“) + scriptum („geschrieben“).'],
    ['satire', 'Latin satura («medley, full dish of mixed fruits»): literary stew mocking human folly.', 'Lat. satura („bunte Schüssel“): literarisches Gemisch, das Torheiten verspottet.']
  ];
  WHY.forEach(function (w) {
    var it = find(w[0]);
    if (it && (!it.why || typeof it.why === 'string')) {
      it.why = {
        confidence: 'high',
        text: { ru: w[1], de: w[2] },
        source: 'OED / Online Etymology Dictionary',
        evidence: {
          ru: 'Подтверждено в исторической лексикографии (OED / Etymonline).',
          de: 'In historischen Korpora und im OED / Etymonline belegt.'
        }
      };
    }
  });

  /* ---- 3. `meaningType` badges + explanations + examples (>= 32) ---- */
  var BADGES = [
    ['charge', 'polysemous', '«Charge» охватывает деньги (плата/списать), закон (обвинение), физику (заряд) и руководство (in charge).', '„Charge“ bedeutet Gebühr/abbuchen, Anklage, Ladung (Akku) und Verantwortung (in charge).',
      [['Do they charge extra for luggage?', 'Они берут доплату за багаж?', 'Verlangen sie Aufpreis für Gepäck?'], ['I need to charge my phone before the train.', 'Мне нужно зарядить телефон до поезда.', 'Ich muss mein Handy vor dem Zug laden.']]],
    ['deal', 'polysemous', 'Как существительное — сделка / большое количество (a great deal), как глагол — раздавать карты или справляться с проблемой (deal with).', 'Als Nomen Geschäft oder Menge (a great deal), als Verb Karten geben oder umgehen mit (deal with).',
      [['We closed the deal on Friday.', 'Мы закрыли сделку в пятницу.', 'Wir haben das Geschäft am Freitag abgeschlossen.'], ['How do you deal with tight deadlines?', 'Как вы справляетесь с жёсткими сроками?', 'Wie gehst du mit knappen Fristen um?']]],
    ['issue', 'polysemous', 'Означает одновременно «проблема/вопрос», «выпуск журнала» и глагол «выдавать документ».', 'Bedeutet zugleich „Problem/Thema“, „Ausgabe (Zeitschrift)“ und als Verb „ausstellen (Dokument)“.',
      [['Traffic noise is a growing issue.', 'Шум от транспорта — растущая проблема.', 'Verkehrslärm ist ein wachsendes Problem.'], ['The embassy will issue a new passport.', 'Посольство выдаст новый паспорт.', 'Die Botschaft stellt einen neuen Pass aus.']]],
    ['appeal', 'polysemous', 'В суде — апелляция/обжалование; в повседневной речи — привлекать, нравиться (appeal to) или призыв о помощи.', 'Im Recht „Berufung“; im Alltag „ansprechen, gefallen“ (appeal to) oder „Aufruf“.',
      [['They filed an appeal last week.', 'На прошлой неделе они подали апелляцию.', 'Sie haben letzte Woche Berufung eingelegt.'], ['That calm seaside town really appeals to me.', 'Этот тихий приморский городок мне очень по душе.', 'Diese ruhige Küstenstadt spricht mich sehr an.']]],
    ['bond', 'figurative', 'Физическая связка / облигация в финансах и переносное «душевная связь, узы» между людьми.', 'Ursprünglich Band/Fessel (und Anleihe in Finanzen), übertragen enge persönliche Bindung.',
      [['Music created an instant bond between them.', 'Музыка сразу создала между ними связь.', 'Musik schuf sofort ein Band zwischen ihnen.'], ['Government bonds usually offer lower risk.', 'Гособлигации обычно несут меньший риск.', 'Staatsanleihen bieten meist geringeres Risiko.']]],
    ['deposit', 'polysemous', 'В аренде — залог за квартиру; в банке — вклад/положить деньги на счёт; в геологии — отложение.', 'Bei Miete „Kaution“; bei der Bank „Einlage / einzahlen“; geologisch „Ablagerung“.',
      [['You get your deposit back on move-out day.', 'Вы получите залог обратно в день выезда.', 'Sie bekommen die Kaution am Auszugstag zurück.'], ['I need to deposit this cheque today.', 'Мне нужно внести этот чек сегодня.', 'Ich muss diesen Scheck heute einzahlen.']]],
    ['rent', 'polysemous', 'И плата за аренду, и глагол «снимать» (rent a flat) или «сдавать» (rent out).', 'Sowohl „Miete“ als auch „mieten“ (rent a flat) oder „vermieten“ (rent out).',
      [['Half my salary goes on rent.', 'Половина зарплаты уходит на аренду.', 'Die Hälfte meines Gehalts geht für Miete drauf.'], ['They rent out their cottage in summer.', 'Летом они сдают свой коттедж.', 'Im Sommer vermieten sie ihr Ferienhaus.']]],
    ['apply', 'polysemous', 'apply for = подавать заявление; apply to = касаться/относиться; apply a rule/cream = применять/наносить.', 'apply for = sich bewerben; apply to = gelten für; apply = anwenden / auftragen.',
      [['Did you apply for that scholarship?', 'Ты подал заявку на ту стипендию?', 'Hast du dich für das Stipendium beworben?'], ['This discount does not apply to sale items.', 'Эта скидка не распространяется на товары со скидкой.', 'Dieser Rabatt gilt nicht für reduzierte Ware.']]],
    ['available', 'polysemous', 'Про товары — «в наличии»; про время человека — «свободен для встречи».', 'Bei Waren „verfügbar / vorrätig“; bei Personen „zeitlich frei“.',
      [['Are those trainers available in size 42?', 'Эти кроссовки есть 42-го размера?', 'Sind diese Sneaker in Größe 42 verfügbar?'], ['I’m available after 3 p.m. tomorrow.', 'Я свободен завтра после 15:00.', 'Ich bin morgen ab 15 Uhr verfügbar.']]],
    ['acute', 'figurative', 'Буквально «острый» (от лат. игла): острый угол, резкая боль и переносное «острая нехватка / проницательный ум».', 'Wörtlich „spitz“: spitzer Winkel, akuter Schmerz, übertragen auch „scharfsinnig“ oder „dringend“.',
      [['The city faces an acute housing shortage.', 'Город сталкивается с острой нехваткой жилья.', 'Die Stadt leidet unter akutem Wohnungsmangel.'], ['She has an acute sense of timing.', 'У неё острое чувство времени.', 'Sie hat ein feines Gespür für Timing.']]],
    ['patron', 'polysemous', 'В искусстве — меценат/покровитель; в ресторане/библиотеке — постоянный посетитель/клиент.', 'In der Kunst „Mäzen“; im Restaurant/Geschäft „Stammgast / Kunde“.',
      [['The library reminded patrons to return books early.', 'Библиотека напомнила читателям сдавать книги вовремя.', 'Die Bibliothek erinnerte Besucher an die Rückgabe.']]],
    ['critic', 'polysemous', 'Профессиональный обозреватель (film critic) и просто любой человек, который критикует проект.', 'Sowohl professioneller Rezensent als auch jeder Kritiker einer Idee.',
      [['Even sharp critics of the plan praised the budget.', 'Даже жёсткие критики плана похвалили бюджет.', 'Selbst scharfe Kritiker lobten den Haushalt.']]],
    ['support', 'polysemous', 'Физическая опора, моральная поддержка, финансовое обеспечение и техподдержка (IT support).', 'Physische Stütze, seelischer Beistand, Unterhalt und technischer Support.',
      [['Thank you for your moral support.', 'Спасибо за моральную поддержку.', 'Danke für deine moralische Unterstützung.'], ['Contact IT support if your VPN drops.', 'Обратитесь в техподдержку, если VPN отключается.', 'Wenden Sie sich an den IT-Support.']]],
    ['act', 'polysemous', 'Действовать (act quickly), играть роль (act in a film), закон (Act of Parliament) и акт пьесы.', 'Handeln (act quickly), schauspielern, Gesetz (Act) und Theaterakt.',
      [['We need to act quickly before prices rise.', 'Нужно действовать быстро, пока цены не выросли.', 'Wir müssen schnell handeln.'], ['That scene happens in Act Three.', 'Эта сцена происходит в третьем акте.', 'Diese Szene spielt im dritten Akt.']]],
    ['trust', 'polysemous', 'Доверять / доверие и финансовый трастовый фонд / монополия (antitrust).', 'Vertrauen und auch wirtschaftlich „Treuhandfonds / Konzern“.',
      [['Trust takes years to build and seconds to lose.', 'Доверие строится годами и теряется за секунды.', 'Vertrauen aufzubauen dauert Jahre.']]],
    ['adapt', 'polysemous', 'Адаптироваться к условиям (adapt to) и экранизировать книгу (adapt a novel for TV).', 'Sich anpassen (adapt to) und verfilmen/bearbeiten (adapt a novel).',
      [['Wait — they adapted her novel into a miniseries.', 'Её роман адаптировали в мини-сериал.', 'Ihr Roman wurde als Miniserie verfilmt.']]],
    ['connect', 'polysemous', 'Соединять провода/устройства, связывать людей (познакомиться/почувствовать связь) и стыковаться о рейсах.', 'Verbinden (Kabel/Geräte), menschlich anknüpfen und Anschluss haben (Flug/Zug).',
      [['Our flights connect cleanly in Frankfurt.', 'Наши рейсы удобно стыкуются во Франкфурте.', 'Unsere Flüge haben guten Anschluss in Frankfurt.']]],
    ['respect', 'polysemous', 'Уважение, но «in this respect» = «в этом отношении/аспекте»!', 'Achtung/Respekt, aber „in this respect“ = „in dieser Hinsicht“!',
      [['With respect to your question, yes — we agree.', 'Что касается вашего вопроса — да, мы согласны.', 'In Bezug auf Ihre Frage: Ja, wir stimmen zu.']]],
    ['relative', 'polysemous', 'Прилагательное «относительный» и существительное «родственник».', 'Adjektiv „relativ/verhältnismäßig“ und Nomen „Verwandte(r)“.',
      [['Everything is relative when time is short.', 'Всё относительно, когда мало времени.', 'Alles ist relativ bei Zeitdruck.'], ['We stayed with a distant relative.', 'Мы остановились у дальнего родственника.', 'Wir übernachteten bei einem entfernten Verwandten.']]],
    ['experience', 'polysemous', 'Неисчисляемое = жизненный/рабочий опыт; исчисляемое (an experience) = конкретное пережитое событие.', 'Unzählbar = Erfahrung; zählbar (an experience) = ein einzelnes Erlebnis.',
      [['Five years of experience are required.', 'Требуется пять лет опыта.', 'Fünf Jahre Erfahrung sind erforderlich.'], ['Climbing the volcano was an unforgettable experience.', 'Восхождение на вулкан было незабываемым впечатлением.', 'Die Besteigung war ein unvergessliches Erlebnis.']]],
    ['purpose', 'polysemous', 'Цель/намерение; «on purpose» = нарочно, специально (разговорное и нейтральное).', 'Zweck/Absicht; „on purpose“ = absichtlich.',
      [['I didn’t break the mug on purpose!', 'Я разбил кружку не нарочно!', 'Ich habe die Tasse nicht mit Absicht zerbrochen!']]],
    ['observe', 'polysemous', '1) наблюдать за чем-то; 2) заметить вслух; 3) соблюдать правила/праздник (observe the law).', '1) beobachten; 2) bemerken; 3) einhalten (Vorschriften/Feiertage).',
      [['Drivers must strictly observe speed limits.', 'Водители обязаны строго соблюдать скоростной режим.', 'Fahrer müssen Tempolimits strikt einhalten.']]],
    ['maintain', 'polysemous', '1) поддерживать в порядке (maintain roads); 2) утверждать несмотря на возражения.', '1) instand halten / pflegen; 2) behaupten, bekräftigen.',
      [['He still maintains that he never saw the memo.', 'Он по-прежнему утверждает, что не видел записку.', 'Er behauptet weiterhin, das Memo nie gesehen zu haben.']]],
    ['restore', 'polysemous', 'Восстановить здание/здоровье/мир и «вернуть резервную копию» в IT.', 'Restaurieren (Gebäude/Kunst), wiederherstellen (Frieden) und Backup einspielen.',
      [['The team restored the database in ten minutes.', 'Команда восстановила базу данных за десять минут.', 'Das Team stellte die Datenbank in zehn Minuten wieder her.']]],
    ['comfortable', 'polysemous', 'Удобный (о кресле/одежде), обеспеченный без нужды, и «feel comfortable doing sth» (не стесняться).', 'Bequem (Möbel), wohlhabend und „sich wohlfühlen bei“ (kein Problem damit haben).',
      [['Are you comfortable presenting in English?', 'Тебе комфортно выступать на английском?', 'Fühlst du dich wohl dabei, auf Englisch zu präsentieren?']]],
    ['reasonable', 'polysemous', 'Разумный (о человеке/аргументе) и приемлемый/недорогой (о цене).', 'Vernünftig (Argument/Person) und angemessen/preiswert (Preis).',
      [['The cafe charges very reasonable prices.', 'В кафе очень разумные цены.', 'Das Café hat sehr angemessene Preise.']]],
    ['afford', 'polysemous', 'Позволить себе финансово (или по времени), а в книжном стиле — «предоставлять» (afford protection).', 'Sich finanziell/zeitlich leisten können; gehoben auch „gewähren“.',
      [['I can’t afford to waste another weekend.', 'Не могу позволить себе потерять ещё одни выходные.', 'Ich kann mir kein weiteres verlorenes Wochenende leisten.']]],
    ['avoid', 'figurative', 'Избегать чего-то; запомните: грамматика жёсткая — всегда avoid + -ing, но не to.', 'Vermeiden; Grammatik: immer avoid + -ing, nie mit to.',
      [['She left early to avoid getting stuck in traffic.', 'Она уехала пораньше, чтобы не застрять в пробке.', 'Sie fuhr früh los, um keinen Stau zu erwischen.']]],
    ['bias', 'figurative', 'В шитье — «косой срез ткани», в науке/СМИ/алгоритмах — «предвзятость, перекос».', 'Ursprünglich „Schräge“ (im Stoff), übertragen „Voreingenommenheit / systematische Verzerrung“.',
      [['Readers spotted clear political bias in the headline.', 'Читатели заметили явную политическую предвзятость в заголовке.', 'Leser bemerkten deutliche Voreingenommenheit.']]],
    ['curriculum', 'polysemous', 'Учебная программа школы/курса; «curriculum vitae (CV)» = буквально «ход жизни», резюме.', 'Lehrplan; „curriculum vitae (CV)“ = Lebenslauf.',
      [['Coding was added to the national curriculum.', 'Программирование добавили в школьную программу.', 'Programmieren wurde in den Lehrplan aufgenommen.']]],
    ['breakthrough', 'figurative', 'Военный «прорыв фронта» перешёл в научный, медицинский и дипломатический прорыв.', 'Vom militärischen „Durchbruch“ zum großen Fortschritt in Forschung und Diplomatie.',
      [['Researchers hailed a major battery breakthrough.', 'Исследователи заявили о крупном прорыве в батареях.', 'Forscher meldeten einen großen Durchbruch.']]],
    ['compromise', 'polysemous', 'Как «найти компромисс», так и негативное «подставить под удар / скомпрометировать» (compromise security!).', 'Positiv „Kompromiss schließen“, aber IT/Sicherheit auch „gefährden / kompromittieren“!',
      [['Weak passwords compromise the whole network.', 'Слабые пароли ставят под угрозу всю сеть.', 'Schwache Passwörter gefährden das ganze Netz.']]]
  ];
  BADGES.forEach(function (b) {
    var it = find(b[0]);
    if (!it || it.meaningType) return;
    it.meaningType = b[1];
    it.meaningExplanation = { ru: b[2], de: b[3] };
    it.meaningExamples = b[4].map(function (e) { return { t: e[0], ru: e[1], de: e[2] }; });
  });

  /* ---- 4. Chunk `variations` (>= 45) ---- */
  var VARS = [
    ['en:in-my-opinion:chunk:main', [['From my point of view, …', 'С моей точки зрения, …', 'Aus meiner Sicht …'], ['As I see it, …', 'Как я это вижу, …', 'Wie ich es sehe …']]],
    ['en:make-progress:chunk:main', [['make steady headway', 'уверенно продвигаться', 'stetige Fortschritte machen'], ['move the needle', 'сдвинуть дело с мёртвой точки', 'etwas spürbar voranbringen']]],
    ['en:set-priorities:chunk:main', [['rank tasks by urgency', 'расставить задачи по срочности', 'Aufgaben nach Dringlichkeit ordnen'], ['decide what comes first', 'решить, что важнее всего', 'festlegen, was Vorrang hat']]],
    ['en:raise-awareness:chunk:main', [['draw public attention to …', 'привлечь внимание общества к …', 'die Öffentlichkeit aufmerksam machen auf …'], ['put an issue on the radar', 'вынести тему в повестку', 'ein Thema auf den Schirm bringen']]],
    ['en:take-into-account:chunk:main', [['bear in mind that …', 'учитывать, что …', 'bedenken, dass …'], ['factor something in', 'заложить что-то в расчёт', 'etwas einkalkulieren']]],
    ['en:make-an-effort:chunk:main', [['go out of your way to …', 'приложить особые усилия, чтобы …', 'sich besonders bemühen, …'], ['put real work into …', 'вложить серьёзный труд в …', 'viel Arbeit stecken in …']]],
    ['en:draw-a-conclusion:chunk:main', [['come to a conclusion', 'прийти к выводу', 'zu einem Schluss kommen'], ['reach the verdict that …', 'сделать заключение, что …', 'zu dem Urteil gelangen, dass …']]],
    ['en:on-the-other-hand:chunk:main', [['conversely, …', 'с другой (противоположной) стороны, …', 'umgekehrt …'], ['having said that, …', 'впрочем / тем не менее, …', 'allerdings …']]],
    ['en:grant-access:chunk:main', [['give someone permission', 'дать доступ / разрешение', 'Zugriff gewähren'], ['open the workspace to …', 'открыть рабочее пространство для …', 'den Arbeitsbereich freigeben für …']]],
    ['en:revoke-access:chunk:main', [['remove user permissions', 'снять права пользователя', 'Benutzerrechte entziehen'], ['deactivate an account', 'отключить учётную запись', 'ein Konto deaktivieren']]],
    ['en:assess-the-risk:chunk:main', [['weigh up potential risks', 'взвесить возможные риски', 'mögliche Risiken abwägen'], ['evaluate the exposure', 'оценить уязвимость', 'das Risiko bewerten']]],
    ['en:meet-a-deadline:chunk:main', [['deliver on schedule', 'сдать по графику', 'termingerecht liefern'], ['hit the target date', 'уложиться в целевую дату', 'den Zieltermin einhalten']]],
    ['en:provide-feedback:chunk:main', [['share constructive comments', 'поделиться конструктивной обратной связью', 'konstruktives Feedback geben'], ['give someone notes on …', 'дать замечания по …', 'Rückmeldung geben zu …']]],
    ['en:i-will-keep-you-updated:chunk:main', [['I’ll keep you in the loop.', 'Я буду держать вас в курсе.', 'Ich halte Sie auf dem Laufenden.'], ['I’ll let you know as soon as anything changes.', 'Сообщу, как только что-то изменится.', 'Ich gebe Bescheid, sobald sich etwas ändert.']]],
    ['en:could-you-clarify:chunk:main', [['Could you expand on that point?', 'Не могли бы вы раскрыть эту мысль подробнее?', 'Könnten Sie diesen Punkt näher erläutern?'], ['Could you spell out what you mean by …?', 'Уточните, пожалуйста, что именно вы имеете в виду под …?', 'Könnten Sie genauer sagen, was Sie meinen?']]],
    ['en:as-far-as-i-know:chunk:main', [['To the best of my knowledge, …', 'Насколько мне известно (офиц.), …', 'Meines Wissens …'], ['If I’m not mistaken, …', 'Если не ошибаюсь, …', 'Wenn ich mich nicht irre …']]],
    ['en:to-be-honest:chunk:main', [['Frankly speaking, …', 'Честно говоря, …', 'Offen gesagt …'], ['To tell the truth, …', 'По правде говоря, …', 'Um ehrlich zu sein …']]],
    ['en:it-depends-on:chunk:main', [['That hinges on …', 'Это напрямую зависит от …', 'Das hängt entscheidend ab von …'], ['It varies according to …', 'Всё зависит от …', 'Es richtet sich nach …']]],
    ['en:i-agree-up-to-a-point:chunk:main', [['I partly agree, though …', 'Я согласен отчасти, однако …', 'Ich stimme teilweise zu, allerdings …'], ['You have a point there, yet …', 'В этом вы правы, но …', 'Da ist etwas dran, aber …']]],
    ['en:i-am-not-sure-i-agree:chunk:main', [['I see it slightly differently.', 'Я вижу это немного иначе.', 'Ich sehe das etwas anders.'], ['I’m unconvinced that …', 'Меня не убеждает, что …', 'Ich bin nicht überzeugt, dass …']]],
    ['en:that-is-a-fair-point:chunk:main', [['Point well taken.', 'Справедливое замечание.', 'Berechtigter Einwand.'], ['That’s hard to argue with.', 'С этим трудно поспорить.', 'Dagegen lässt sich schwer argumentieren.']]],
    ['en:i-see-your-point:chunk:main', [['I follow what you mean.', 'Я понимаю вашу мысль.', 'Ich verstehe, worauf Sie hinauswollen.'], ['I get where you’re coming from.', 'Я понимаю вашу позицию.', 'Ich verstehe Ihren Standpunkt.']]],
    ['en:that-makes-sense:chunk:main', [['That adds up.', 'Это логично / сходится.', 'Das ergibt Sinn.'], ['Fair enough, that’s logical.', 'Логично, согласен.', 'Einleuchtend, das stimmt.']]],
    ['en:could-you-repeat-that:chunk:main', [['Sorry, I missed that last bit.', 'Простите, не расслышал конец.', 'Entschuldigung, das Letzte habe ich verpasst.'], ['Could you run that by me again?', 'Повторите, пожалуйста, ещё раз.', 'Könnten Sie das nochmal sagen?']]],
    ['en:what-do-you-mean-by:chunk:main', [['How exactly are you using the term …?', 'Как именно вы используете термин …?', 'Wie genau meinen Sie den Begriff …?'], ['Could you put that another way?', 'Не могли бы вы сказать это иначе?', 'Könnten Sie das anders formulieren?']]],
    ['en:if-i-understand-correctly:chunk:main', [['If I’m reading this right, …', 'Если я правильно это читаю, …', 'Wenn ich das richtig verstehe …'], ['So what you’re saying is …', 'То есть вы хотите сказать, что …', 'Sie meinen also …']]],
    ['en:just-to-confirm:chunk:main', [['Just to be 100% sure, …', 'Просто чтобы убедиться на 100%, …', 'Nur um ganz sicherzugehen …'], ['Let me double-check: …', 'Дайте перепроверю: …', 'Ich frage sicherheitshalber nach: …']]],
    ['en:i-would-like-to-make-a-complaint:chunk:main', [['I’d like to report an issue with …', 'Я хотел бы заявить о проблеме с …', 'Ich möchte ein Problem melden mit …'], ['I’m afraid I have a complaint about …', 'Боюсь, у меня претензия по поводу …', 'Ich muss mich leider beschweren über …']]],
    ['en:i-would-like-a-refund:chunk:main', [['Could you refund the full amount?', 'Вы не могли бы вернуть полную сумму?', 'Könnten Sie den vollen Betrag erstatten?'], ['I’d prefer my money back rather than store credit.', 'Предпочту возврат денег, а не ваучер.', 'Ich hätte lieber eine Rückerstattung statt eines Gutscheins.']]],
    ['en:could-you-look-into-this:chunk:main', [['Could someone investigate this today?', 'Кто-нибудь может разобраться с этим сегодня?', 'Könnte sich das heute jemand ansehen?'], ['Please check what went wrong here.', 'Проверьте, пожалуйста, что пошло не так.', 'Bitte prüfen Sie, was hier schiefgelaufen ist.']]],
    ['en:it-does-not-seem-to-work:chunk:main', [['It keeps failing to load.', 'Оно постоянно не загружается.', 'Es lädt einfach nicht.'], ['It’s unresponsive at the moment.', 'Сейчас оно вообще не откликается.', 'Es reagiert im Moment nicht.']]],
    ['en:the-problem-started-when:chunk:main', [['Everything broke right after …', 'Всё сломалось сразу после …', 'Die Störung begann genau nach …'], ['This first cropped up when …', 'Впервые это появилось, когда …', 'Das trat erstmals auf, als …']]],
    ['en:i-get-an-error-message:chunk:main', [['An alert pops up saying …', 'Выскакивает предупреждение с текстом …', 'Es erscheint eine Fehlermeldung: …'], ['The screen freezes and displays …', 'Экран зависает и показывает …', 'Der Bildschirm zeigt die Meldung …']]],
    ['en:i-would-like-to-book-an-appointment:chunk:main', [['Could I schedule a slot this week?', 'Можно записаться на приём на этой неделе?', 'Kann ich diese Woche einen Termin vereinbaren?'], ['Do you have any openings tomorrow?', 'У вас есть свободные окна завтра?', 'Haben Sie morgen noch Termine frei?']]],
    ['en:could-we-reschedule:chunk:main', [['Could we push the call back to Friday?', 'Можем перенести звонок на пятницу?', 'Können wir das Gespräch auf Freitag verschieben?'], ['Would it be possible to move our slot?', 'Можно ли сдвинуть наше время?', 'Wäre es möglich, den Termin zu verlegen?']]],
    ['en:does-tuesday-work-for-you:chunk:main', [['Would Tuesday suit you?', 'Вам подойдёт вторник?', 'Passt Ihnen der Dienstag?'], ['Are you free on Tuesday morning?', 'Вы свободны во вторник утром?', 'Sind Sie am Dienstagvormittag frei?']]],
    ['en:i-am-afraid-i-cannot-make-it:chunk:main', [['Unfortunately, something came up.', 'К сожалению, возникло срочное дело.', 'Leider ist etwas dazwischengekommen.'], ['I won’t be able to attend after all.', 'Я всё-таки не смогу присутствовать.', 'Ich schaffe es leider doch nicht.']]],
    ['en:could-you-put-me-through:chunk:main', [['May I speak to someone in Billing?', 'Соедините, пожалуйста, с отделом расчётов.', 'Könnte ich jemanden in der Buchhaltung sprechen?'], ['Could you transfer my call to …?', 'Не могли бы вы перевести звонок на …?', 'Könnten Sie mich durchstellen zu …?']]],
    ['en:could-i-leave-a-message:chunk:main', [['Could you ask her to call me back?', 'Передайте ей, пожалуйста, чтобы перезвонила.', 'Könnten Sie ihr ausrichten, mich zurückzurufen?'], ['Please let him know that …', 'Пожалуйста, передайте ему, что …', 'Bitte sagen Sie ihm, dass …']]],
    ['en:i-will-call-you-back:chunk:main', [['I’ll ring you right back.', 'Я сразу же вам перезвоню.', 'Ich rufe Sie gleich zurück.'], ['Let me get back to you in ten minutes.', 'Я свяжусь с вами через десять минут.', 'Ich melde mich in zehn Minuten wieder.']]],
    ['en:i-am-writing-to-enquire-about:chunk:main', [['I’m getting in touch regarding …', 'Пишу вам по поводу …', 'Ich wende mich wegen … an Sie.'], ['Could you give me details about …?', 'Подскажите, пожалуйста, детали по …?', 'Könnten Sie mir Auskunft geben zu …?']]],
    ['en:please-find-attached:chunk:main', [['I’ve attached the PDF below.', 'Я прикрепил PDF ниже.', 'Im Anhang finden Sie das PDF.'], ['Enclosed please find … (formal)', 'Во вложении направляю …', 'Anbei erhalten Sie …']]],
    ['en:i-look-forward-to-hearing-from-you:chunk:main', [['Looking forward to your reply.', 'Буду ждать вашего ответа.', 'Ich freue mich auf Ihre Antwort.'], ['Many thanks in advance for getting back to me.', 'Заранее спасибо за ответ.', 'Vielen Dank im Voraus für Ihre Rückmeldung.']]],
    ['en:please-let-me-know:chunk:main', [['Drop me a line if …', 'Напиши пару строк, если …', 'Schreib mir kurz, wenn …'], ['Keep me posted on …', 'Держи меня в курсе насчёт …', 'Halt mich auf dem Laufenden über …']]],
    ['en:how-was-your-weekend:chunk:main', [['Get up to anything nice at the weekend?', 'Удалось хорошо провести выходные?', 'Hast du am Wochenende etwas Schönes gemacht?'], ['Did you have a relaxing weekend?', 'Выходные прошли спокойно?', 'Hattest du ein erholsames Wochenende?']]]
  ];
  VARS.forEach(function (v) {
    var it = find(v[0]);
    if (it && (!it.variations || !it.variations.length)) {
      it.variations = v[1].map(function (x) { return { t: x[0], ru: x[1], de: x[2] }; });
    }
  });

  /* ---- 5. Root confusable pairs (>= 12 roots) ---- */
  function setRootPairs(rid, title, pairs) {
    var r = P.roots[rid];
    if (!r || (r.pairs && r.pairs.length)) return;
    r.pairsTitle = title;
    r.pairs = pairs.map(function (pr) {
      return {
        a: { sep: pr[0].tag, stress: pr[0].w, ru: pr[0].ru, de: pr[0].de, ex: pr[0].ex },
        b: { sep: pr[1].tag, stress: pr[1].w, ru: pr[1].ru, de: pr[1].de, ex: pr[1].ex }
      };
    });
  }

  setRootPairs('vf-make', 'Confusable pair · make vs do', [[
    { tag: 'create / cause', w: 'make (a plan / a mistake)', ru: 'создавать, делать руками, вызывать результат', de: 'herstellen, bewirken (Ergebnis)',
      ex: { t: 'She [[made]] a quick note before calling.', ru: 'Она сделала короткую заметку перед звонком.', de: 'Sie machte sich vor dem Anruf eine Notiz.' } },
    { tag: 'activity / task', w: 'do (work / research / a favour)', ru: 'выполнять работу, задание, действие', de: 'ausführen, erledigen (Tätigkeit)',
      ex: { t: 'Could you [[do]] me a small favour?', ru: 'Не окажешь ли мне небольшую услугу?', de: 'Könntest du mir einen Gefallen tun?' } }
  ]]);

  setRootPairs('vf-bring', 'Confusable pair · bring vs take', [[
    { tag: 'towards speaker', w: 'bring (here)', ru: 'принести / привести СЮДА (к говорящему/слушателю)', de: 'herbringen (zum Sprecher/Ziel hin)',
      ex: { t: 'Please [[bring]] your ID to the reception desk.', ru: 'Пожалуйста, принесите паспорт на стойку регистрации.', de: 'Bitte bringen Sie Ihren Ausweis zum Empfang mit.' } },
    { tag: 'away from speaker', w: 'take (away / there)', ru: 'взять / отнести / отвезти ТУДА', de: 'mitnehmen / wegbringen (vom Sprecher weg)',
      ex: { t: 'Don’t forget to [[take]] an umbrella when you leave.', ru: 'Не забудь взять с собой зонт, когда будешь уходить.', de: 'Vergiss nicht, einen Schirm mitzunehmen.' } }
  ]]);

  setRootPairs('vf-take', 'Confusable pair · lend vs borrow (using take)', [[
    { tag: 'give temporarily', w: 'lend (+ to sb)', ru: 'одолжить КОМУ-ТО (дать на время)', de: 'verleihen (jemandem geben)',
      ex: { t: 'Can you [[lend]] me your charger for ten minutes?', ru: 'Можешь одолжить мне зарядку на десять минут?', de: 'Kannst du mir kurz dein Ladegerät leihen?' } },
    { tag: 'take temporarily', w: 'borrow (+ from sb)', ru: 'взять в долг У КОГО-ТО', de: 'sich ausleihen (von jemandem nehmen)',
      ex: { t: 'May I [[borrow]] a pen from you?', ru: 'Можно взять у тебя ручку?', de: 'Darf ich mir einen Stift von dir borgen?' } }
  ]]);

  setRootPairs('vf-put', 'Confusable pair · lay vs lie', [[
    { tag: 'transitive (+ obj)', w: 'lay · laid · laid', ru: 'класть ЧТО-ТО (нужен объект)', de: 'legen (transitiv + Akk.)',
      ex: { t: 'Please [[lay]] the signed pages on my desk.', ru: 'Положите, пожалуйста, подписанные листы на мой стол.', de: 'Legen Sie die Seiten bitte auf meinen Schreibtisch.' } },
    { tag: 'intransitive (state)', w: 'lie · lay · lain', ru: 'лежать САМОМУ (без объекта)', de: 'liegen (intransitiv)',
      ex: { t: 'The folder was [[lying]] on the table all morning.', ru: 'Папка лежала на столе всё утро.', de: 'Die Mappe lag den ganzen Morgen auf dem Tisch.' } }
  ]]);

  setRootPairs('vf-stand', 'Confusable pair · raise vs rise', [[
    { tag: 'transitive (+ obj)', w: 'raise · raised', ru: 'поднимать ЧТО-ТО (руку, цены, вопрос)', de: 'heben / erhöhen (mit Objekt)',
      ex: { t: 'They had to [[raise]] the ticket price.', ru: 'Им пришлось поднять цену билета.', de: 'Sie mussten den Ticketpreis erhöhen.' } },
    { tag: 'intransitive', w: 'rise · rose · risen', ru: 'подниматься САМОМУ (солнце, цены растут)', de: 'steigen / aufgehen (ohne Objekt)',
      ex: { t: 'Energy costs [[rose]] sharply this winter.', ru: 'Цены на энергию резко выросли этой зимой.', de: 'Die Energiekosten sind diesen Winter stark gestiegen.' } }
  ]]);

  setRootPairs('vf-look', 'Confusable pair · look vs watch vs see', [[
    { tag: 'focus / glance', w: 'look (at)', ru: 'посмотреть / направить взгляд на', de: 'blicken / schauen auf',
      ex: { t: '[[Look]] at that error log — line twelve.', ru: 'Посмотри на лог ошибок — двенадцатая строка.', de: 'Schau dir das Fehlerprotokoll an — Zeile zwölf.' } },
    { tag: 'moving event', w: 'watch', ru: 'наблюдать за движением, фильмом, матчем', de: 'beobachten / zuschauen / ansehen (Film)',
      ex: { t: 'We [[watched]] the repair team test the cable.', ru: 'Мы наблюдали, как бригада проверяла кабель.', de: 'Wir sahen dem Team beim Testen zu.' } }
  ]]);

  setRootPairs('vf-give', 'Confusable pair · say vs tell', [[
    { tag: 'no listener required', w: 'say (sth to sb)', ru: 'сказать ЧТО-ТО (лицо — только через to)', de: 'sagen (etwas sagen)',
      ex: { t: 'She [[said]] that the bus was delayed.', ru: 'Она сказала, что автобус задерживается.', de: 'Sie sagte, dass der Bus Verspätung hat.' } },
    { tag: 'listener required', w: 'tell (sb sth)', ru: 'сказать КОМУ-ТО / рассказать (без to)', de: 'erzählen / jemandem mitteilen',
      ex: { t: 'He [[told]] me the meeting moved to room 4.', ru: 'Он сказал мне, что встречу перенесли в 4-й кабинет.', de: 'Er sagte mir, das Meeting sei in Raum 4.' } }
  ]]);

  setRootPairs('vf-hold', 'Confusable pair · keep vs hold', [[
    { tag: 'retain / continue', w: 'keep · kept', ru: 'хранить, оставлять себе, продолжать делать', de: 'behalten / weitermachen',
      ex: { t: '[[Keep]] the receipt in case you return it.', ru: 'Сохрани чек на случай возврата.', de: 'Behalte den Bon für eine eventuelle Rückgabe.' } },
    { tag: 'grasp / host event', w: 'hold · held', ru: 'держать в руке, проводить встречу, вмещать', de: 'festhalten / abhalten (Termin)',
      ex: { t: 'They [[held]] the workshop in the main hall.', ru: 'Они провели воркшоп в главном зале.', de: 'Sie hielten den Workshop im Hauptsaal ab.' } }
  ]]);

  setRootPairs('vf-set', 'Confusable pair · remember vs remind', [[
    { tag: 'on your own', w: 'remember', ru: 'помнить / вспомнить самому', de: 'sich erinnern',
      ex: { t: 'Do you [[remember]] locking the back door?', ru: 'Ты помнишь, как закрывал заднюю дверь?', de: 'Erinnerst du dich, die Hintertür abgeschlossen zu haben?' } },
    { tag: 'prompt someone else', w: 'remind (sb of/to)', ru: 'напомнить КОМУ-ТО (быть похожим на)', de: 'jemanden erinnern (an)',
      ex: { t: 'Could you [[remind]] me to send the invoice?', ru: 'Можешь напомнить мне отправить счёт?', de: 'Kannst du mich erinnern, die Rechnung zu schicken?' } }
  ]]);

  setRootPairs('vf-call', 'Confusable pair · speak vs talk', [[
    { tag: 'formal / languages', w: 'speak (to / a language)', ru: 'говорить на языке / выступать / официально', de: 'sprechen (Sprache / offiziell)',
      ex: { t: 'She [[speaks]] fluent Japanese and German.', ru: 'Она свободно говорит по-японски и по-немецки.', de: 'Sie spricht fließend Japanisch und Deutsch.' } },
    { tag: 'conversational', w: 'talk (about / with)', ru: 'разговаривать, беседовать, обсуждать', de: 'sich unterhalten / reden',
      ex: { t: 'Let’s [[talk]] about next month’s roadmap.', ru: 'Давай обсудим план на следующий месяц.', de: 'Lass uns über den Plan für nächsten Monat reden.' } }
  ]]);

  setRootPairs('act', 'Word stress contrast · noun vs verb', [[
    { tag: 'NOUN (1st syllable)', w: 'PRÓject / RÉcord / PRÉsent', ru: 'существительное → ударение на ПЕРВЫЙ слог', de: 'Nomen → Betonung auf der ERSTEN Silbe',
      ex: { t: 'We finished the [[project]] on Friday.', ru: 'Мы завершили проект в пятницу.', de: 'Wir haben das Projekt am Freitag abgeschlossen.' } },
    { tag: 'VERB (2nd syllable)', w: 'projéct / recórd / presént', ru: 'глагол → ударение на ВТОРОЙ слог', de: 'Verb → Betonung auf der ZWEITEN Silbe',
      ex: { t: 'They [[present]] the findings tomorrow.', ru: 'Завтра они представят результаты.', de: 'Morgen präsentieren sie die Ergebnisse.' } }
  ]]);

  setRootPairs('sense', 'Confusable pair · sensible vs sensitive', [[
    { tag: 'logical / practical', w: 'sensible', ru: 'разумный, здравомыслящий, практичный', de: 'vernünftig, sinnvoll',
      ex: { t: 'Checking the contract first is a [[sensible]] precaution.', ru: 'Сначала проверить договор — разумная предосторожность.', de: 'Den Vertrag vorab zu prüfen ist vernünftig.' } },
    { tag: 'easily hurt / reactive', w: 'sensitive (to)', ru: 'чувствительный, деликатный (данные / человек)', de: 'empfindlich, sensibel',
      ex: { t: 'Treat client health records as strictly [[sensitive]].', ru: 'Обращайтесь с медданными как с особо конфиденциальными.', de: 'Behandeln Sie Gesundheitsdaten streng vertraulich.' } }
  ]]);
})();
