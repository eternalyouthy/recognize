/* More typed and word-order practice for existing German B2–C1 lessons: every such lesson has at least 12 drills.
 * gap(id, question, answer, [explanation ru, en], accepted) · ord(id, tokens, [meaning ru, en], [explanation ru, en], other valid orders)
 * Drill ids are permanent; every other correct answer is listed in `accepted`. */
(function () {
  'use strict';
  var pack = GT._target, topic = '';
  function pair(a) { return { ru: a[0], en: a[1] }; }
  function add(d, accepted) {
    if (accepted) d.accepted = accepted;
    GT.registerDrill(d, 'grammar', topic);
    pack.grammar[topic].drills.push(d);
  }
  function gap(id, q, answer, x, accepted) { add({ id: id, kind: 'gap', q: typeof q === 'string' ? q : pair(q), answer: answer, explain: pair(x) }, accepted); }
  function ord(id, tokens, q, x, accepted) {
    add({ id: id, kind: 'reorder', q: pair(['Соберите фразу. «' + q[0] + '»', 'Build the sentence. “' + q[1] + '”']), tokens: tokens, answer: tokens.join(' '), explain: pair(x) }, accepted);
  }

  topic = 'konjunktiv1';
  gap('de-g2-konjunktiv1-1', '„Ich weiß nichts davon.“ → Er sagt, er ___ nichts davon. (wissen, Konjunktiv I)', 'wisse', ['Konjunktiv I образуется от основы инфинитива: wiss- + e', 'The Konjunktiv I is formed from the infinitive stem: wiss- + e.']);
  ord('de-g2-konjunktiv1-2', ['Sie sagt,', 'sie', 'komme', 'etwas', 'später.'], ['Она говорит, что придёт чуть позже.', 'She says she’ll come a little later.'], ['Косвенная речь без dass: порядок слов обычного предложения, глагол на втором месте.', 'Reported speech without dass keeps main-clause word order: the verb comes second.'], ['Sie sagt, etwas später komme sie.']);

  topic = 'passiversatz';
  gap('de-g2-passiversatz-1', 'Man kann das Auto nicht mehr reparieren. = Das Auto lässt ___ nicht mehr reparieren.', 'sich', ['Замена пассива: sich lassen + инфинитив без zu.', 'A substitute for the passive: sich lassen + infinitive without zu.']);
  ord('de-g2-passiversatz-2', ['Der Schlüssel', 'ist', 'beim Hausmeister', 'abzuholen.'], ['Ключ нужно забрать у коменданта.', 'The key is to be collected from the caretaker.'], ['sein + zu + инфинитив: «нужно / можно сделать». У отделяемых глаголов zu стоит внутри: abzuholen.', 'sein + zu + infinitive: “has to / can be done”. With separable verbs zu goes inside: abzuholen.'], ['Beim Hausmeister ist der Schlüssel abzuholen.', 'Abzuholen ist der Schlüssel beim Hausmeister.']);

  topic = 'konnektoren_b2';
  gap('de-g2-konnektoren-b2-1', 'Er ging vorbei, ohne mich ___. (grüßen)', 'zu grüßen', ['ohne … zu + инфинитив: подлежащее то же самое, поэтому придаточное не нужно.', 'ohne … zu + infinitive: the subject is the same, so no full clause is needed.']);
  ord('de-g2-konnektoren-b2-2', ['Es war', 'so kalt,', 'dass', 'der See', 'zufror.'], ['Было так холодно, что озеро замёрзло.', 'It was so cold that the lake froze over.'], ['so …, dass вводит следствие: глагол стоит в конце.', 'so …, dass introduces a result: the verb goes to the end.']);

  topic = 'vermutung';
  gap('de-g2-vermutung-1', 'Ich bin mir fast sicher, dass sie schläft. = Sie ___ schon schlafen. (müssen)', 'muss', ['müssen выражает почти полную уверенность: «она наверняка уже спит».', 'müssen expresses near certainty: “she must be asleep”.'], ['müsste']);
  ord('de-g2-vermutung-2', ['Er', 'muss', 'den Termin', 'vergessen', 'haben.'], ['Он, должно быть, забыл о встрече.', 'He must have forgotten the appointment.'], ['Предположение о прошлом: модальный глагол + Partizip II + haben.', 'A guess about the past: modal verb + past participle + haben.'], ['Den Termin muss er vergessen haben.', 'Vergessen haben muss er den Termin.']);

  topic = 'nominalstil';
  gap('de-g2-nominalstil-1', '„Weil er krank ist, …“ → Wegen seiner ___ … (Nomen zu „krank“)', 'Krankheit', ['Прилагательное krank превращается в существительное die Krankheit.', 'The adjective krank becomes the noun die Krankheit.'], ['Erkrankung']);
  gap('de-g2-nominalstil-2', 'Darf ich Ihnen kurz eine Frage ___? (Nomen-Verb-Verbindung)', 'stellen', ['По-немецки вопрос «ставят»: eine Frage stellen.', 'In German you “put” a question: eine Frage stellen.']);

  topic = 'genitivpraep';
  gap('de-g2-genitivpraep-1', 'Trotz ___ Regens fand das Fest statt. (der starke Regen)', 'des starken', ['trotz + Genitiv. Мужской род: des, у прилагательного -en.', 'trotz + genitive. Masculine: des, adjective ending -en.']);
  gap('de-g2-genitivpraep-2', 'Während ___ Nacht hat es geschneit. (die Nacht)', 'der', ['während + Genitiv: женский род die → der.', 'während + genitive: feminine die → der.']);

  topic = 'konj2_vergangenheit';
  gap('de-g2-konj2-vergangenheit-1', 'Wenn ich das gewusst hätte, ___ ich nicht gekommen. (haben oder sein?)', 'wäre', ['kommen образует Perfekt с sein, поэтому в нереальном прошлом стоит wäre.', 'kommen forms its perfect with sein, so the unreal past uses wäre.']);
  ord('de-g2-konj2-vergangenheit-2', ['Das', 'hätte', 'ich', 'nicht', 'gedacht.'], ['Я бы этого не подумал.', 'I wouldn’t have thought that.'], ['Нереальное прошлое: hätte + Partizip II в конце.', 'The unreal past: hätte + past participle at the end.'], ['Ich hätte das nicht gedacht.', 'Gedacht hätte ich das nicht.', 'Nicht gedacht hätte ich das.']);

  topic = 'partizip_adj';
  gap('de-g2-partizip-adj-1', 'Er trinkt nur frisch ___ Kaffee. (kochen, Partizip II)', 'gekochten', ['Кофе уже сварен → Partizip II. Akkusativ мужского рода без артикля: -en.', 'The coffee has already been made → past participle. Masculine accusative without an article: -en.']);

  topic = 'partizipattribut';
  gap('de-g2-partizipattribut-1', 'der Zug, der gerade ankommt → der gerade ___ Zug (ankommen)', 'ankommende', ['Действие идёт сейчас → Partizip I: ankommend + окончание -e.', 'The action is going on now → present participle: ankommend + ending -e.']);
  gap('de-g2-partizipattribut-2', 'die Briefe, die gestern geschrieben wurden → die gestern ___ Briefe (schreiben)', 'geschriebenen', ['Действие завершено, значение пассивное → Partizip II. После die во множественном числе: -en.', 'Completed and passive → past participle. After plural die: -en.']);

  topic = 'modalpartikeln';
  ord('de-g2-modalpartikeln-1', ['Setzen Sie', 'sich', 'doch', 'bitte!'], ['Да садитесь же, пожалуйста!', 'Do sit down, please!'], ['doch смягчает просьбу и делает её дружеским приглашением.', 'doch softens the request and turns it into a friendly invitation.'], ['Bitte setzen Sie sich doch!']);
  ord('de-g2-modalpartikeln-2', ['Das', 'ist', 'ja', 'eine Überraschung!'], ['Вот это сюрприз!', 'What a surprise!'], ['ja выражает удивление и стоит после глагола.', 'ja expresses surprise and comes after the verb.'], ['Eine Überraschung ist das ja!']);

  topic = 'mittelfeld';
  gap('de-g2-mittelfeld-1', 'Hast du dem Chef die Liste gegeben? – Ja, ich habe ___ gestern gegeben. (zwei Pronomen)', 'sie ihm', ['Два местоимения: сначала Akkusativ (sie), потом Dativ (ihm).', 'Two pronouns: accusative first (sie), then dative (ihm).']);
  ord('de-g2-mittelfeld-2', ['Sie', 'hat', 'ihm', 'das Fahrrad', 'geschenkt.'], ['Она подарила ему велосипед.', 'She gave him the bicycle as a present.'], ['Местоимение (ihm) стоит перед существительным (das Fahrrad).', 'The pronoun (ihm) comes before the noun (das Fahrrad).'], ['Ihm hat sie das Fahrrad geschenkt.', 'Das Fahrrad hat sie ihm geschenkt.', 'Geschenkt hat sie ihm das Fahrrad.']);

  topic = 'uneingeleitete_saetze';
  gap('de-g2-uneingeleitete-saetze-1', '___ ich an deiner Stelle, würde ich das Angebot annehmen. (sein, Konjunktiv II)', 'Wäre', ['Условие без wenn: глагол переходит на первое место.', 'A condition without wenn: the verb moves to first position.']);

  topic = 'korrelate_c1';
  gap('de-g2-korrelate-c1-1', 'Er hat mich ___ erinnert, die Tür abzuschließen.', 'daran', ['erinnern an + Akk.: перед инфинитивом an превращается в daran.', 'erinnern an + acc.: before an infinitive clause, an becomes daran.']);

  topic = 'passiv_feinheiten';
  gap('de-g2-passiv-feinheiten-1', 'Man half den Kindern sofort. = Den Kindern ___ sofort geholfen.', 'wurde', ['helfen требует Dativ, и он сохраняется в пассиве. Подлежащего нет, поэтому глагол в 3-м лице единственного числа: wurde.', 'helfen takes the dative, which stays in the passive. There is no subject, so the verb is third person singular: wurde.']);

  topic = 'irreale_vergleiche';
  ord('de-g2-irreale-vergleiche-1', ['Er', 'tut so,', 'als ob', 'er', 'nichts', 'wüsste.'], ['Он делает вид, что ничего не знает.', 'He’s acting as if he knew nothing.'], ['После als ob глагол в Konjunktiv II стоит в конце.', 'After als ob the Konjunktiv II verb goes to the end.']);

  topic = 'praefix_doppel';
  gap('de-g2-praefix-doppel-1', 'Dank der Karte haben wir den Stau ___. (umfahren = außen herum fahren)', 'umfahren', ['umFAHren «объехать» — приставка неотделяемая, поэтому без ge-.', 'umFAHren “drive round” is inseparable, so there is no ge-.']);
  gap('de-g2-praefix-doppel-2', 'Er hat sich den Ball vom Nachbarn ___. (wiederholen = zurückholen)', 'wiedergeholt', ['WIEderholen «забрать обратно» — отделяемая приставка: wieder + ge + holt.', 'WIEderholen “fetch back” is separable: wieder + ge + holt.']);
  gap('de-g2-praefix-doppel-3', 'Es regnete, also haben wir uns unter einem Baum ___. (unterstellen = Schutz suchen)', 'untergestellt', ['sich UNterstellen «укрыться» — отделяемый глагол: untergestellt. Неотделяемый unterSTELlen значит «приписывать».', 'sich UNterstellen “take shelter” is separable: untergestellt. Inseparable unterSTELlen means “accuse someone of”.']);
  gap('de-g2-praefix-doppel-4', 'Dein Vorschlag hat mich nicht ___. (überzeugen)', 'überzeugt', ['überZEUgen — неотделяемый глагол, Partizip II без ge-.', 'überZEUgen is inseparable, so the past participle has no ge-.']);

  topic = 'doppelinfinitiv';
  gap('de-g2-doppelinfinitiv-1', 'Sie hat den Arzt kommen ___. (lassen)', 'lassen', ['С другим инфинитивом lassen стоит в Perfekt в форме инфинитива, а не gelassen.', 'With another infinitive, lassen stays in the infinitive in the perfect, not gelassen.']);
  gap('de-g2-doppelinfinitiv-2', 'Ich weiß, dass er am Sonntag ___ arbeiten müssen. (haben, Perfekt)', 'hat', ['В придаточном с двойным инфинитивом haben стоит перед обоими инфинитивами.', 'In a subordinate clause with a double infinitive, haben comes before both infinitives.']);
  gap('de-g2-doppelinfinitiv-3', 'Wir haben die Nachbarn streiten ___. (hören)', 'hören', ['После hören с инфинитивом обычно стоит инфинитив: streiten hören. Форма gehört тоже допустима.', 'hören with another infinitive usually stays in the infinitive: streiten hören. The form gehört is also possible.'], ['gehört']);
  ord('de-g2-doppelinfinitiv-4', ['Er', 'hat', 'das Auto', 'reparieren', 'lassen.'], ['Он отдал машину в ремонт.', 'He had the car repaired.'], ['Порядок в конце: сначала смысловой глагол, потом lassen.', 'Order at the end: main verb first, then lassen.'], ['Das Auto hat er reparieren lassen.', 'Reparieren lassen hat er das Auto.']);

  topic = 'auch_immer';
  gap('de-g2-auch-immer-1', '___ auch immer du bist, ruf mich an! (an welchem Ort)', 'Wo', ['wo auch immer — «где бы ни».', 'wo auch immer means “wherever”.']);
  gap('de-g2-auch-immer-2', 'Wann ___ immer du kommst, du bist willkommen.', 'auch', ['Устойчивая связка: вопросительное слово + auch immer.', 'A fixed pattern: question word + auch immer.']);
  gap('de-g2-auch-immer-3', 'Wie dem auch ___, wir müssen weitermachen. (sein)', 'sei', ['Застывшая форма в Konjunktiv I: wie dem auch sei — «как бы то ни было».', 'A fixed phrase in the Konjunktiv I: wie dem auch sei — “be that as it may”.']);
  ord('de-g2-auch-immer-4', ['Egal,', 'was', 'er', 'sagt,', 'ich', 'bleibe.'], ['Что бы он ни говорил, я остаюсь.', 'Whatever he says, I’m staying.'], ['После egal + придаточное главное предложение сохраняет обычный порядок: ich bleibe, а не bleibe ich.', 'After egal + clause the main clause keeps its normal order: ich bleibe, not bleibe ich.'], ['Ich bleibe, egal, was er sagt.']);

  topic = 'modalitaetsverben';
  gap('de-g2-modalitaetsverben-1', 'Keine Sorge, er weiß sich immer ___ helfen.', 'zu', ['wissen + zu + инфинитив: «уметь, справляться».', 'wissen + zu + infinitive: “know how to, manage to”.']);
  gap('de-g2-modalitaetsverben-2', 'Mein Großvater ___ nach dem Essen eine Stunde zu schlafen. (pflegen, Präteritum)', 'pflegte', ['pflegen + zu + инфинитив: «иметь обыкновение».', 'pflegen + zu + infinitive: “to be in the habit of”.']);
  gap('de-g2-modalitaetsverben-3', 'Vorsicht, die alte Mauer droht ___. (einstürzen)', 'einzustürzen', ['drohen + zu + инфинитив: «вот-вот рухнет». У отделяемого глагола zu стоит внутри.', 'drohen + zu + infinitive: “is about to collapse”. With a separable verb zu goes inside.']);
  ord('de-g2-modalitaetsverben-4', ['Niemand', 'scheint', 'zu Hause', 'zu sein.'], ['Похоже, никого нет дома.', 'Nobody seems to be at home.'], ['scheinen + zu + инфинитив, инфинитив стоит в конце.', 'scheinen + zu + infinitive, with the infinitive at the end.'], ['Zu Hause scheint niemand zu sein.', 'Zu Hause zu sein scheint niemand.']);

  topic = 'nominalisierte_adjektive';
  gap('de-g2-nominalisierte-adjektive-1', 'Eine ___ hat mir den Weg gezeigt. (fremd)', 'Fremde', ['Субстантивированное прилагательное пишется с большой буквы и склоняется как прилагательное: eine Fremde.', 'A nominalised adjective takes a capital letter and adjective endings: eine Fremde.']);
  gap('de-g2-nominalisierte-adjektive-2', 'Der ___ wurde sofort operiert. (verletzt)', 'Verletzte', ['После der в именительном падеже: -e.', 'After der in the nominative: -e.']);
  gap('de-g2-nominalisierte-adjektive-3', 'Wir haben im Urlaub viel ___ erlebt. (schön)', 'Schönes', ['После viel, etwas, nichts: средний род, -es, с большой буквы.', 'After viel, etwas, nichts: neuter, -es, capital letter.']);
  gap('de-g2-nominalisierte-adjektive-4', 'Mit ___ sollte man nicht diskutieren. (betrunken, Plural)', 'Betrunkenen', ['mit + Dativ множественного числа: -en.', 'mit + dative plural: -en.']);

  topic = 'das_dass_komma';
  gap('de-g2-das-dass-komma-1', 'Es stört mich, ___ er immer zu spät kommt. (das oder dass?)', 'dass', ['Нельзя заменить на dieses или welches → союз dass.', 'It cannot be replaced by dieses or welches → the conjunction dass.']);
  gap('de-g2-das-dass-komma-2', 'Das Brot, ___ auf dem Tisch liegt, ist von gestern.', 'das', ['Можно заменить на welches → относительное das.', 'It can be replaced by welches → the relative pronoun das.'], ['welches']);
  gap('de-g2-das-dass-komma-3', 'Ich hoffe, ___ das Paket heute kommt.', 'dass', ['После hoffen союз dass; следующее das — уже артикль.', 'After hoffen you need the conjunction dass; the das that follows is the article.']);
  ord('de-g2-das-dass-komma-4', ['Das,', 'was', 'du', 'sagst,', 'stimmt.'], ['То, что ты говоришь, верно.', 'What you’re saying is right.'], ['Придаточное с was выделяется запятыми с обеих сторон.', 'The clause with was has a comma on both sides.'], ['Was du sagst, das stimmt.', 'Das stimmt, was du sagst.']);

  topic = 'brauchen_haben_sein_zu';
  gap('de-g2-brauchen-haben-sein-zu-1', 'Die Schuhe sind vor der Tür ___. (ausziehen)', 'auszuziehen', ['sein + zu + инфинитив: «нужно сделать». zu стоит внутри отделяемого глагола.', 'sein + zu + infinitive: “must be done”. zu goes inside the separable verb.']);
  gap('de-g2-brauchen-haben-sein-zu-2', 'Du brauchst keine Angst ___. (haben)', 'zu haben', ['nicht / kein + brauchen + zu + инфинитив: «не нужно».', 'nicht / kein + brauchen + zu + infinitive: “there’s no need to”.']);
  gap('de-g2-brauchen-haben-sein-zu-3', 'Alle Besucher ___ sich am Empfang anzumelden. (Pflicht: haben oder sein? Präsens)', 'haben', ['Активное значение, люди сами обязаны что-то сделать → haben + zu.', 'Active meaning, people must do something themselves → haben + zu.']);
  ord('de-g2-brauchen-haben-sein-zu-4', ['Das', 'ist', 'kaum', 'zu glauben.'], ['В это трудно поверить.', 'It’s hard to believe.'], ['sein + zu + инфинитив со значением возможности: «едва ли можно».', 'sein + zu + infinitive expressing possibility: “can hardly be”.'], ['Kaum zu glauben ist das.', 'Zu glauben ist das kaum.']);

  topic = 'apposition';
  gap('de-g2-apposition-1', 'Ich habe mit Frau Klein, ___ Ärztin meiner Mutter, gesprochen. (die)', 'der', ['Приложение стоит в том же падеже, что и слово: mit Frau Klein → Dativ, der Ärztin.', 'An apposition takes the case of its noun: mit Frau Klein → dative, der Ärztin.']);
  gap('de-g2-apposition-2', 'Das ist das Auto von Paul, ___ Bruder. (mein)', 'meinem', ['von + Dativ, приложение тоже в Dativ: meinem Bruder.', 'von + dative, so the apposition is dative too: meinem Bruder.']);
  gap('de-g2-apposition-3', 'Kennst du meinen Kollegen, ___ Lehmann? (der Herr)', 'Herrn', ['Akkusativ: der Herr → Herrn (n-склонение).', 'Accusative: der Herr → Herrn (n-declension).'], ['den Herrn']);
  ord('de-g2-apposition-4', ['Herr Lang,', 'unser Lehrer,', 'kommt', 'aus Bern.'], ['Господин Ланг, наш учитель, из Берна.', 'Mr Lang, our teacher, is from Bern.'], ['Приложение стоит сразу после слова и выделяется запятыми.', 'The apposition follows its noun directly, between commas.'], ['Unser Lehrer, Herr Lang, kommt aus Bern.', 'Aus Bern kommt Herr Lang, unser Lehrer.', 'Aus Bern kommt unser Lehrer, Herr Lang.']);

  topic = 'verbal_nominal';
  gap('de-g2-verbal-nominal-1', 'Nachdem wir gegessen hatten, … = Nach ___ Essen … (das Essen)', 'dem', ['nachdem + предложение → nach + Dativ: nach dem Essen.', 'nachdem + clause → nach + dative: nach dem Essen.']);
  gap('de-g2-verbal-nominal-2', 'Während es regnete, … = Während ___ Regens …', 'des', ['Предлог während требует Genitiv: des Regens.', 'The preposition während takes the genitive: des Regens.']);
  gap('de-g2-verbal-nominal-3', 'Obwohl es kalt war, … = Trotz ___ Kälte …', 'der', ['obwohl + предложение → trotz + Genitiv: trotz der Kälte.', 'obwohl + clause → trotz + genitive: trotz der Kälte.']);
  gap('de-g2-verbal-nominal-4', 'Weil sie mir geholfen hat, … = ___ ihrer Hilfe … (positiver Grund)', 'Dank', ['Причина с хорошим результатом: dank + Genitiv.', 'A cause with a good result: dank + genitive.']);

  topic = 'genitivverben';
  gap('de-g2-genitivverben-1', 'Der Kranke bedarf ___ Ruhe. (absolut)', 'absoluter', ['Глагол bedürfen требует Genitiv: die absolute Ruhe → absoluter Ruhe.', 'bedürfen + genitive: die absolute Ruhe → absoluter Ruhe.']);
  gap('de-g2-genitivverben-2', 'Sie ist sich ___ Fehlers bewusst. (ihr)', 'ihres', ['sich bewusst sein + Genitiv («осознавать»): ihres Fehlers.', 'sich bewusst sein + genitive: ihres Fehlers.']);
  gap('de-g2-genitivverben-3', 'Wir gedenken heute ___ Toten beider Kriege. (die Toten)', 'der', ['gedenken + Genitiv. Множественное число: die → der.', 'gedenken + genitive. Plural: die → der.']);
  gap('de-g2-genitivverben-4', 'Er wird ___ Diebstahls beschuldigt. (der Diebstahl)', 'des', ['beschuldigen: человек в Akkusativ, вина в Genitiv.', 'beschuldigen: the person in the accusative, the offence in the genitive.']);

  topic = 'nachfeld';
  gap('de-g2-nachfeld-1', 'Heute habe ich viel besser geschlafen ___ gestern.', 'als', ['Сравнительная степень → als; сравнение стоит после Partizip II.', 'Comparative → als; the comparison follows the past participle.']);
  gap('de-g2-nachfeld-2', 'Sie ist gestern genauso müde gewesen ___ ich.', 'wie', ['genauso … wie; сравнение стоит после Partizip II.', 'genauso … wie; the comparison follows the past participle.']);
  ord('de-g2-nachfeld-3', ['Er', 'hat', 'mehr', 'gegessen', 'als ich.'], ['Он съел больше, чем я.', 'He ate more than I did.'], ['Сравнение с als обычно стоит после Partizip II, в конце предложения.', 'A comparison with als usually follows the past participle, at the end of the sentence.'], ['Er hat mehr als ich gegessen.', 'Mehr gegessen hat er als ich.', 'Mehr hat er gegessen als ich.', 'Mehr als ich hat er gegessen.']);
  ord('de-g2-nachfeld-4', ['Es', 'ist', 'kälter', 'geworden,', 'als', 'ich', 'dachte.'], ['Стало холоднее, чем я думал.', 'It has got colder than I thought.'], ['Придаточное сравнения выносится за глагол.', 'The comparative clause goes behind the verb.'], ['Kälter ist es geworden, als ich dachte.', 'Kälter, als ich dachte, ist es geworden.']);

  topic = 'partizipialsaetze';
  gap('de-g2-partizipialsaetze-1', 'Kurz ___: Wir haben verloren. (sagen)', 'gesagt', ['Устойчивый оборот с Partizip II: kurz gesagt.', 'A fixed phrase with the past participle: kurz gesagt.']);
  gap('de-g2-partizipialsaetze-2', 'Vom Regen völlig ___, kamen wir nach Hause. (durchnässen)', 'durchnässt', ['Пассивное значение («промоченные») → Partizip II без ge-, приставка неотделяемая.', 'Passive meaning (“soaked”) → past participle without ge-, as the prefix is inseparable.']);
  gap('de-g2-partizipialsaetze-3', 'Auf dem Sofa ___, las sie die Zeitung. (liegen)', 'liegend', ['Одновременное действие → Partizip I: liegend.', 'An action at the same time → present participle: liegend.']);
  gap('de-g2-partizipialsaetze-4', 'Im Grunde ___ hat sie recht. (nehmen)', 'genommen', ['im Grunde genommen — «в сущности».', 'im Grunde genommen means “basically, when it comes down to it”.']);

  topic = 'als_dass';
  gap('de-g2-als-dass-1', 'Das Kleid ist zu teuer, als dass ich es kaufen ___. (können)', 'könnte', ['После zu … als dass обычно стоит Konjunktiv II: könnte.', 'zu … als dass is usually followed by the Konjunktiv II: könnte.'], ['kann']);
  gap('de-g2-als-dass-2', 'Mein Sohn ist noch ___ jung, um Auto zu fahren.', 'zu', ['zu + прилагательное … um … zu: «слишком … чтобы». Подлежащее одно и то же.', 'zu + adjective … um … zu: “too … to”. The subject is the same in both parts.'], ['viel zu']);
  gap('de-g2-als-dass-3', 'Sie sprach so leise, ___ niemand sie verstand.', 'dass', ['so + прилагательное … dass: следствие.', 'so + adjective … dass: a result.']);
  ord('de-g2-als-dass-4', ['Sie', 'ging,', 'ohne', 'sich', 'zu verabschieden.'], ['Она ушла не попрощавшись.', 'She left without saying goodbye.'], ['Подлежащее то же самое → ohne … zu, а не ohne dass.', 'The subject is the same → ohne … zu rather than ohne dass.'], ['Ohne sich zu verabschieden, ging sie.']);

  topic = 'bedingung_c1';
  gap('de-g2-bedingung-c1-1', 'Ich helfe dir unter ___ Bedingung, dass du mir auch hilfst. (die)', 'der', ['unter der Bedingung, dass … — «при условии, что». Dativ женского рода.', 'unter der Bedingung, dass … — “on condition that”. Feminine dative.']);
  gap('de-g2-bedingung-c1-2', '___ Regen findet das Konzert in der Halle statt. (= wenn es regnet)', 'Bei', ['bei + Dativ заменяет условие с wenn.', 'bei + dative replaces a condition with wenn.']);
  gap('de-g2-bedingung-c1-3', 'Nimm einen Schirm mit, ___ wirst du nass. (= wenn nicht)', 'sonst', ['sonst — «иначе», после него сразу глагол.', 'sonst means “or else”; the verb follows at once.'], ['andernfalls', 'anderenfalls', 'ansonsten']);
  ord('de-g2-bedingung-c1-4', ['Wir', 'fahren,', 'sofern', 'es', 'nicht', 'schneit.'], ['Мы поедем, если не будет снега.', 'We’ll go provided it doesn’t snow.'], ['sofern вводит придаточное: глагол в конце.', 'sofern introduces a subordinate clause: the verb goes to the end.'], ['Sofern es nicht schneit, fahren wir.']);

  topic = 'freier_dativ';
  gap('de-g2-freier-dativ-1', 'Wasch ___ bitte die Hände! (du)', 'dir', ['Есть прямое дополнение (die Hände), поэтому человек стоит в Dativ: dir.', 'There is a direct object (die Hände), so the person is in the dative: dir.']);
  gap('de-g2-freier-dativ-2', 'Er hat ___ beim Skifahren den Arm gebrochen. (er selbst)', 'sich', ['Свою руку «ломают себе»: sich (Dativ) den Arm brechen.', 'You break your own arm “to yourself”: sich (dative) den Arm brechen.']);
  gap('de-g2-freier-dativ-3', 'Meiner Oma ___ die Brille heruntergefallen. (Perfekt: haben oder sein?)', 'ist', ['fallen образует Perfekt с sein. Meiner Oma — Dativ пострадавшего.', 'fallen forms its perfect with sein. Meiner Oma is the dative of the person affected.']);
  ord('de-g2-freier-dativ-4', ['Mir', 'ist', 'das Glas', 'aus der Hand', 'gefallen.'], ['У меня стакан выпал из руки.', 'The glass slipped out of my hand.'], ['Dativ (mir) показывает, с кем это случилось; притяжательное meiner не нужно.', 'The dative (mir) shows who it happened to; the possessive meiner is not needed.'], ['Das Glas ist mir aus der Hand gefallen.', 'Aus der Hand ist mir das Glas gefallen.', 'Aus der Hand gefallen ist mir das Glas.']);

  topic = 'kongruenz';
  gap('de-g2-kongruenz-1', 'Die Mehrheit der Mitglieder ___ dafür. (sein, Präsens)', 'ist', ['Главное слово die Mehrheit в единственном числе → ist. По смыслу допустимо и sind.', 'The head noun die Mehrheit is singular → ist. The plural sind is also accepted.'], ['sind']);
  gap('de-g2-kongruenz-2', 'Weder er noch sie ___ heute Zeit. (haben, Präsens)', 'hat', ['Оба подлежащих в единственном числе: hat, но встречается и haben.', 'Both subjects are singular: hat, though haben is also found.'], ['haben']);
  gap('de-g2-kongruenz-3', 'Die Polizei ___ den Fall noch. (untersuchen, Präsens)', 'untersucht', ['Polizei — единственное число, в отличие от английского police.', 'Polizei is singular, unlike English “police”.']);
  gap('de-g2-kongruenz-4', 'Eine Gruppe Touristen ___ vor dem Dom. (warten, Präsens)', 'wartet', ['Главное слово eine Gruppe → единственное число; допустимо и согласование по смыслу: warten.', 'The head noun eine Gruppe → singular; agreement by meaning is possible too: warten.'], ['warten']);

  topic = 'doppelformen_verben';
  gap('de-g2-doppelformen-verben-1', 'Der Vater hat das Baby in den Schlaf ___. (wiegen = schaukeln)', 'gewiegt', ['wiegen «качать» — слабый глагол: wiegte, gewiegt. wiegen «весить, взвешивать»: wog, gewogen.', 'wiegen “rock” is weak: wiegte, gewiegt. wiegen “weigh” is strong: wog, gewogen.']);
  gap('de-g2-doppelformen-verben-2', 'Er hat sich den ganzen Tag kaum ___. (bewegen)', 'bewegt', ['sich bewegen «двигаться» — слабый: bewegt. Сильная форма bewogen значит «побудил».', 'sich bewegen “move” is weak: bewegt. The strong form bewogen means “induced”.']);
  gap('de-g2-doppelformen-verben-3', 'Der Mantel hat den ganzen Winter im Schrank ___. (hängen)', 'gehangen', ['Где? Состояние → сильная форма: hing, gehangen.', 'Where? A state → strong form: hing, gehangen.']);
  gap('de-g2-doppelformen-verben-4', 'Warum hast du das Bild so hoch ___? (hängen)', 'gehängt', ['Куда? Действие с дополнением → слабая форма: hängte, gehängt.', 'Where to? An action with an object → weak form: hängte, gehängt.']);

  topic = 'negation_c1';
  gap('de-g2-negation-c1-1', ['Er hat nicht ___ Danke gesagt. (даже не)', 'Er hat nicht ___ Danke gesagt. (not even)'], 'einmal', ['nicht einmal — «даже не».', 'nicht einmal means “not even”.'], ['mal']);
  gap('de-g2-negation-c1-2', 'Er kann ___ lesen noch schreiben. (beides nicht)', 'weder', ['weder … noch — «ни … ни».', 'weder … noch means “neither … nor”.']);
  gap('de-g2-negation-c1-3', 'Es war völlig dunkel, ich habe ___ gesehen. (Gegenteil von „alles“)', 'nichts', ['alles → nichts, второе отрицание не нужно.', 'alles → nichts, with no second negative.'], ['gar nichts', 'überhaupt nichts']);
  ord('de-g2-negation-c1-4', ['Das', 'ist', 'keineswegs', 'selbstverständlich.'], ['Это вовсе не само собой разумеется.', 'That can by no means be taken for granted.'], ['keineswegs — усиленное nicht, стоит на его месте.', 'keineswegs is a strong nicht and takes the same position.'], ['Selbstverständlich ist das keineswegs.', 'Keineswegs ist das selbstverständlich.', 'Keineswegs selbstverständlich ist das.']);

  topic = 'praepositionen_c1';
  gap('de-g2-praepositionen-c1-1', 'Meiner Meinung ___ ist das falsch.', 'nach', ['meiner Meinung nach: nach стоит после существительного в Dativ.', 'meiner Meinung nach: nach follows the noun, which is in the dative.']);
  gap('de-g2-praepositionen-c1-2', 'Laut ___ Zeitung wird es wärmer. (die Zeitung)', 'der', ['laut + Dativ или Genitiv; в женском роде форма одна: der.', 'laut + dative or genitive; in the feminine both are der.']);
  gap('de-g2-praepositionen-c1-3', ['Seinem Bruder ___ hat er mit dem Rauchen aufgehört. (ради брата)', 'Seinem Bruder ___ hat er mit dem Rauchen aufgehört. (for his brother’s sake)'], 'zuliebe', ['zuliebe стоит после слова в Dativ: «ради кого-то».', 'zuliebe follows a noun in the dative: “for someone’s sake”.']);
  ord('de-g2-praepositionen-c1-4', ['Dem Wetterbericht', 'zufolge', 'bleibt', 'es', 'trocken.'], ['Согласно прогнозу погоды, дождя не будет.', 'According to the weather forecast, it will stay dry.'], ['zufolge стоит после существительного в Dativ; вся группа занимает первое место.', 'zufolge follows the noun in the dative; the whole phrase fills the first position.'], ['Es bleibt dem Wetterbericht zufolge trocken.', 'Es bleibt trocken, dem Wetterbericht zufolge.', 'Trocken bleibt es dem Wetterbericht zufolge.']);

  topic = 'indirekte_rede_c1';
  gap('de-g2-indirekte-rede-c1-1', '„Ich habe keine Zeit.“ → Er sagt, er ___ keine Zeit. (haben, Konjunktiv I)', 'habe', ['Konjunktiv I, 3-е лицо: er habe.', 'Konjunktiv I, third person: er habe.']);
  gap('de-g2-indirekte-rede-c1-2', '„Kannst du mir helfen?“ → Sie fragte mich, ob ich ihr helfen ___. (können)', 'könne', ['Вопрос без вопросительного слова → ob. Konjunktiv I: ich könne.', 'A question without a question word → ob. Konjunktiv I: ich könne.'], ['könnte', 'kann']);
  gap('de-g2-indirekte-rede-c1-3', '„Ich bin gestern angekommen.“ → Er sagte, er ___ am Tag davor angekommen. (sein, Konjunktiv I)', 'sei', ['Прошедшее время в косвенной речи: sei / habe + Partizip II.', 'The past in reported speech: sei / habe + past participle.']);
  ord('de-g2-indirekte-rede-c1-4', ['Er', 'fragte,', 'wann', 'der Zug', 'abfahre.'], ['Он спросил, когда отправляется поезд.', 'He asked when the train left.'], ['Косвенный вопрос — придаточное: глагол в конце.', 'An indirect question is a subordinate clause: the verb goes to the end.'], ['Wann der Zug abfahre, fragte er.']);

  topic = 'fugenelemente';
  gap('de-g2-fugenelemente-1', 'die Arbeit + der Platz = der ___', 'Arbeitsplatz', ['После Arbeit- в сложных словах обычно стоит -s-.', 'Arbeit- usually takes a linking -s- in compounds.']);
  gap('de-g2-fugenelemente-2', 'das Kind + der Garten = der ___', 'Kindergarten', ['Соединительный элемент -er-: Kind-er-garten.', 'The linking element is -er-: Kind-er-garten.']);
  gap('de-g2-fugenelemente-3', 'die Liebe + der Brief = der ___', 'Liebesbrief', ['Liebe- получает -s-, хотя слово женского рода.', 'Liebe- takes -s-, although the noun is feminine.']);
  gap('de-g2-fugenelemente-4', 'die Tasche + die Lampe = die ___', 'Taschenlampe', ['Женский род на -e чаще всего получает -n-.', 'Feminine nouns in -e mostly take -n-.']);

  topic = 'passiv_modal';
  gap('de-g2-passiv-modal-1', 'Man kann das Problem lösen. = Das Problem ___ gelöst werden.', 'kann', ['Модальный глагол остаётся: kann. Дополнение становится подлежащим, а инфинитив — пассивным: gelöst werden.', 'The modal verb stays: kann. The object becomes the subject and the infinitive becomes passive: gelöst werden.']);
  gap('de-g2-passiv-modal-2', 'Die Blumen müssen jeden Tag ___ werden. (gießen)', 'gegossen', ['Модальный глагол + Partizip II + werden.', 'Modal verb + past participle + werden.']);
  gap('de-g2-passiv-modal-3', 'Gestern konnte der Fehler endlich gefunden ___.', 'werden', ['После модального глагола стоит инфинитив пассива: gefunden werden.', 'The modal verb is followed by the passive infinitive: gefunden werden.']);
  ord('de-g2-passiv-modal-4', ['Hier', 'darf', 'nicht', 'gegrillt', 'werden.'], ['Здесь нельзя жарить на гриле.', 'Barbecues aren’t allowed here.'], ['Пассив без подлежащего с модальным глаголом: Partizip II + werden в конце.', 'A passive without a subject after a modal verb: past participle + werden at the end.'], ['Gegrillt werden darf hier nicht.']);

  topic = 'nullartikel';
  gap('de-g2-nullartikel-1', 'Das Regal ist aus dunkl___ Holz. (Endung)', 'em', ['Без артикля прилагательное берёт окончание артикля: dem → dunklem.', 'Without an article the adjective takes the article’s ending: dem → dunklem.']);
  gap('de-g2-nullartikel-2', 'Er hat groß___ Hunger. (Endung)', 'en', ['Akkusativ мужского рода: den → großen.', 'Masculine accusative: den → großen.']);
  gap('de-g2-nullartikel-3', 'Frisch___ Brot schmeckt am besten. (Endung)', 'es', ['Средний род, Nominativ: das → frisches.', 'Neuter nominative: das → frisches.']);
  ord('de-g2-nullartikel-4', ['Mein Bruder', 'ist', 'Koch', 'von Beruf.'], ['Мой брат по профессии повар.', 'My brother is a chef by profession.'], ['Профессия после sein стоит без артикля.', 'A profession after sein has no article.'], ['Von Beruf ist mein Bruder Koch.', 'Mein Bruder ist von Beruf Koch.', 'Koch ist mein Bruder von Beruf.']);

  topic = 'relativ_dessen';
  gap('de-g2-relativ-dessen-1', 'Das ist der Autor, ___ Bücher ich alle gelesen habe.', 'dessen', ['Смотрим на слово перед запятой: der Autor → dessen. Род слова Bücher не важен.', 'Look at the word before the comma: der Autor → dessen. The gender of Bücher does not matter.']);
  gap('de-g2-relativ-dessen-2', 'Die Frau, ___ Koffer gestohlen wurde, rief die Polizei.', 'deren', ['die Frau → deren, хотя der Koffer мужского рода.', 'die Frau → deren, although der Koffer is masculine.']);
  gap('de-g2-relativ-dessen-3', 'Der Kollege, mit ___ Auto wir gefahren sind, ist krank.', 'dessen', ['Предлог не меняет форму: der Kollege → mit dessen Auto.', 'The preposition does not change the form: der Kollege → mit dessen Auto.']);
  gap('de-g2-relativ-dessen-4', 'Das Kind, ___ Eltern wir suchen, heißt Mia.', 'dessen', ['das Kind → dessen, даже если речь о девочке.', 'das Kind → dessen, even if the child is a girl.']);

  topic = 'zeitpraep';
  gap('de-g2-zeitpraep-1', 'Unsere Tochter ist jetzt drei, sie wurde also ___ drei Jahren geboren.', 'vor', ['vor + Dativ — «… назад».', 'vor + dative means “ago”.']);
  gap('de-g2-zeitpraep-2', 'Ich bin gleich fertig, nur noch die Mail. ___ zehn Minuten können wir gehen.', 'In', ['in + Dativ — «через» какое-то время в будущем.', 'in + dative: “in ten minutes’ time”.']);
  gap('de-g2-zeitpraep-3', 'Außerhalb ___ Öffnungszeiten ist niemand da. (die Öffnungszeiten)', 'der', ['außerhalb + Genitiv, множественное число: der.', 'außerhalb + genitive, plural: der.']);
  ord('de-g2-zeitpraep-4', ['Wir', 'bleiben', 'bis nächste Woche', 'in Rom.'], ['Мы останемся в Риме до следующей недели.', 'We’re staying in Rome until next week.'], ['Перед словами вроде nächste Woche bis стоит без второго предлога и артикля. Время обычно идёт перед местом.', 'Before phrases like nächste Woche, bis needs no second preposition and no article. Time usually comes before place.'], ['Bis nächste Woche bleiben wir in Rom.', 'In Rom bleiben wir bis nächste Woche.', 'Wir bleiben in Rom bis nächste Woche.']);

  topic = 'werden_rollen';
  gap('de-g2-werden-rollen-1', ['Meine Tochter möchte später Pilotin ___. (стать)', 'Meine Tochter möchte später Pilotin ___. (become)'], 'werden', ['werden как самостоятельный глагол: «стать».', 'werden as a full verb: “become”.']);
  gap('de-g2-werden-rollen-2', 'Das Haus ist 1900 gebaut ___.', 'worden', ['Пассив в Perfekt: worden без ge-.', 'The passive in the perfect: worden without ge-.']);
  gap('de-g2-werden-rollen-3', 'Seit gestern ist es viel kälter ___. (werden)', 'geworden', ['Самостоятельный глагол werden: Partizip II — geworden.', 'werden as a full verb: its past participle is geworden.']);
  ord('de-g2-werden-rollen-4', ['Nächstes Jahr', 'wird', 'hier', 'eine Schule', 'gebaut.'], ['В следующем году здесь построят школу.', 'A school will be built here next year.'], ['werden + Partizip II в конце = пассив. О будущем говорит nächstes Jahr.', 'werden + past participle at the end = passive. The future is clear from nächstes Jahr.'], ['Hier wird nächstes Jahr eine Schule gebaut.', 'Eine Schule wird hier nächstes Jahr gebaut.', 'Eine Schule wird nächstes Jahr hier gebaut.', 'Nächstes Jahr wird eine Schule hier gebaut.', 'Gebaut wird hier nächstes Jahr eine Schule.', 'Gebaut wird nächstes Jahr hier eine Schule.']);

  topic = 'fokuspartikeln';
  gap('de-g2-fokuspartikeln-1', 'Er ist vierzig und wohnt immer ___ bei seinen Eltern.', 'noch', ['immer noch — «всё ещё»: ситуация продолжается.', 'immer noch means “still”: the situation continues.']);
  gap('de-g2-fokuspartikeln-2', ['Was, es ist ___ elf? Dann müssen wir los! (позже, чем думали)', 'Was, es ist ___ elf? Dann müssen wir los! (later than expected)'], 'schon', ['schon: времени больше, чем ожидалось.', 'schon: it is later than expected.'], ['bereits']);
  gap('de-g2-fokuspartikeln-3', 'Sie hat leider ___ gestern davon erfahren. Da war es schon zu spät.', 'erst', ['erst: позже, чем можно было ожидать. Только до точки во времени nur не подходит.', 'erst: later than one might expect. nur does not work with a point in time.']);
  ord('de-g2-fokuspartikeln-4', ['Ich', 'habe', 'nur', 'zehn Euro', 'dabei.'], ['У меня с собой только десять евро.', 'I’ve only got ten euros on me.'], ['nur обычно стоит прямо перед словом, к которому относится.', 'nur normally comes directly before the word it refers to.'], ['Nur zehn Euro habe ich dabei.', 'Dabei habe ich nur zehn Euro.', 'Zehn Euro habe ich nur dabei.']);

  topic = 'vergleich_b2';
  gap('de-g2-vergleich-b2-1', 'Ich brauche zwei Stunden, er nur eine. Er braucht nur ___ so lange wie ich.', 'halb', ['halb so … wie — «вдвое меньше».', 'halb so … wie means “half as … as”.']);
  gap('de-g2-vergleich-b2-2', 'Je früher wir losfahren, ___ besser.', 'desto', ['je … desto / umso + сравнительная степень.', 'je … desto / umso + comparative.'], ['umso']);
  gap('de-g2-vergleich-b2-3', 'Die Miete ist ___ hundert Euro gestiegen: von 600 auf 700.', 'um', ['um показывает разницу, auf — результат.', 'um gives the difference, auf the result.']);
  ord('de-g2-vergleich-b2-4', ['Sie', 'verdient', 'viel', 'mehr', 'als er.'], ['Она зарабатывает намного больше, чем он.', 'She earns a lot more than he does.'], ['Усилить сравнительную степень помогает viel, а не sehr.', 'Use viel, not sehr, to strengthen a comparative.'], ['Viel mehr verdient sie als er.', 'Viel mehr als er verdient sie.']);

  topic = 'vorfeld';
  gap('de-g2-vorfeld-1', '„Es tut mir leid.“ – „___ glaube ich dir nicht.“ (es)', 'Das', ['es в Akkusativ не ставят на первое место, вместо него das.', 'Accusative es cannot take the first position; use das instead.']);
  gap('de-g2-vorfeld-2', '___ Kollegin habe ich schon geantwortet. (diese)', 'Dieser', ['На первом месте дополнение в Dativ: antworten + Dativ → dieser Kollegin.', 'The first position holds a dative object: antworten + dative → dieser Kollegin.']);
  gap('de-g2-vorfeld-3', '___ Kaffee trinke ich nie. (kalt)', 'Kalten', ['Кофе — дополнение в Akkusativ, хотя стоит первым: kalten.', 'The coffee is an accusative object, although it comes first: kalten.']);
  ord('de-g2-vorfeld-4', ['Im Sommer', 'arbeitet', 'er', 'auf einem Schiff.'], ['Летом он работает на корабле.', 'In summer he works on a ship.'], ['На первом месте может стоять любой член предложения, глагол всегда второй.', 'Any part of the sentence can come first; the verb is always second.'], ['Er arbeitet im Sommer auf einem Schiff.', 'Auf einem Schiff arbeitet er im Sommer.']);

  topic = 'auslassung';
  gap('de-g2-auslassung-1', 'Herbstmode und Wintermode → ___ und Wintermode', 'Herbst-', ['Общая часть слова заменяется дефисом.', 'The shared part of the word is replaced by a hyphen.']);
  gap('de-g2-auslassung-2', 'Vorsicht beim Einsteigen und Aussteigen! → Vorsicht beim Ein- und ___!', 'Aussteigen', ['Общая часть опускается только один раз, последнее слово полное.', 'The shared part is left out only once; the last word is complete.']);
  gap('de-g2-auslassung-3', 'Er kommt aus Wien und sie kommt aus Graz. → Er kommt aus Wien und ___ aus Graz.', 'sie', ['Одинаковый глагол можно не повторять.', 'The same verb need not be repeated.']);
  ord('de-g2-auslassung-4', ['Ich', 'trinke', 'Tee', 'und', 'sie', 'Kaffee.'], ['Я пью чай, а она кофе.', 'I drink tea and she drinks coffee.'], ['Второй глагол опущен: und sie (trinkt) Kaffee.', 'The second verb is left out: und sie (trinkt) Kaffee.'], ['Tee trinke ich und Kaffee sie.']);
})();
