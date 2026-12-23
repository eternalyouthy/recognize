/* German words for B2–C1: more cards for psychology, media, verbs, argumentation, society, science and adverbs. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function X(o, level, ru, en, e, note) {
    o.level = level; o.ru = ru; o.en = en; o.de = o.t; o.examples = [e];
    if (note) o.note = { ru: note[0], en: note[1] };
    return o;
  }
  function N(id, article, t, plural, level, ru, en, e, note) {
    var o = { id: id, pos: 'noun', article: article, t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, en, e, note);
  }
  function V(id, t, forms, level, ru, en, e, note) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, en, e, note);
  }
  function W(id, pos, t, level, ru, en, e, note) { return X({ id: id, pos: pos, t: t }, level, ru, en, e, note); }

  GT.register({ tab: 'words', topic: 'b2_psyche', items: [
    V('w7-loslassen', 'loslassen', ['lässt los', 'ließ los', 'hat losgelassen'], 'B2', 'отпустить', 'to let go',
      ex('Man muss auch [[loslassen]] können.', 'Нужно уметь и отпускать.', 'You also have to be able to let go.')),
    W('w7-reizbar', 'adj', 'reizbar', 'B2', 'раздражительный', 'irritable',
      ex('Wenn er schlecht schläft, ist er sehr [[reizbar]].', 'Когда он плохо спит, он очень раздражителен.', 'He’s very irritable when he sleeps badly.')),
    N('w7-selbstvertrauen', 'das', 'Selbstvertrauen', '', 'B2', 'уверенность в себе', 'self-confidence',
      ex('Der erste Erfolg stärkte ihr [[Selbstvertrauen]].', 'Первый успех укрепил её уверенность в себе.', 'Her first success boosted her self-confidence.')),
    W('w7-ueberfordert', 'adj', 'überfordert', 'B2', 'перегруженный, не справляющийся', 'overwhelmed',
      ex('Mit drei Kindern und zwei Jobs war sie völlig [[überfordert]].', 'С тремя детьми и двумя работами она совершенно не справлялась.', 'With three children and two jobs she was completely overwhelmed.')),
    V('w7-durchatmen', 'durchatmen', ['atmet durch', 'atmete durch', 'hat durchgeatmet'], 'B2', 'глубоко вздохнуть, перевести дух', 'to take a deep breath',
      ex('[[Atme]] erst mal tief [[durch]]!', 'Сначала сделай глубокий вдох!', 'Take a deep breath first!')),
    W('w7-ausgebrannt', 'adj', 'ausgebrannt', 'B2', 'выгоревший', 'burnt out',
      ex('Nach zehn Jahren in der Klinik fühlte er sich [[ausgebrannt]].', 'После десяти лет в клинике он чувствовал себя выгоревшим.', 'After ten years at the hospital he felt burnt out.')),
    V('w7-sich-abgewoehnen', 'sich abgewöhnen', ['gewöhnt sich ab', 'gewöhnte sich ab', 'hat sich abgewöhnt'], 'B2', 'отучиться, бросить (привычку)', 'to give up (a habit)',
      ex('Ich [[habe mir]] das Rauchen [[abgewöhnt]].', 'Я бросил курить.', 'I’ve given up smoking.'), ['С Dativ: ich gewöhne mir etwas ab.', 'With the dative: ich gewöhne mir etwas ab.']),
    V('w7-vereinsamen', 'vereinsamen', ['vereinsamt', 'vereinsamte', 'ist vereinsamt'], 'B2', 'становиться одиноким', 'to become isolated',
      ex('In der Großstadt [[vereinsamen]] viele ältere Menschen.', 'В большом городе многие пожилые люди остаются в одиночестве.', 'Many older people become isolated in big cities.')),
    N('w7-dankbarkeit', 'die', 'Dankbarkeit', '', 'B2', 'благодарность', 'gratitude',
      ex('Aus [[Dankbarkeit]] schickte sie den Pflegern Blumen.', 'Из благодарности она послала медперсоналу цветы.', 'Out of gratitude she sent the nurses flowers.')),
    V('w7-verkraften', 'verkraften', ['verkraftet', 'verkraftete', 'hat verkraftet'], 'B2', 'перенести, вынести', 'to cope with',
      ex('Den Tod seines Hundes [[hat]] er lange nicht [[verkraftet]].', 'Он долго не мог пережить смерть своей собаки.', 'It took him a long time to cope with the death of his dog.')),
    V('w7-aufmuntern', 'aufmuntern', ['muntert auf', 'munterte auf', 'hat aufgemuntert'], 'B2', 'подбодрить', 'to cheer up',
      ex('Mit einem Eis konnte ich sie ein bisschen [[aufmuntern]].', 'Мороженым я смог её немного подбодрить.', 'I managed to cheer her up a bit with an ice cream.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_medien', items: [
    V('w7-posten', 'posten', ['postet', 'postete', 'hat gepostet'], 'B2', 'опубликовать (в соцсети)', 'to post',
      ex('Sie [[postet]] jeden Tag ein Foto von ihrer Katze.', 'Она каждый день выкладывает фото своей кошки.', 'She posts a photo of her cat every day.')),
    N('w7-benachrichtigung', 'die', 'Benachrichtigung', 'die Benachrichtigungen', 'B2', 'уведомление', 'notification',
      ex('Schalte die [[Benachrichtigungen]] beim Lernen aus.', 'Отключай уведомления, когда учишься.', 'Turn off notifications while you’re studying.')),
    V('w7-loeschen', 'löschen', ['löscht', 'löschte', 'hat gelöscht'], 'B2', 'удалить; потушить', 'to delete; to put out',
      ex('Der Kommentar [[wurde]] nach fünf Minuten [[gelöscht]].', 'Комментарий удалили через пять минут.', 'The comment was deleted after five minutes.')),
    V('w7-streamen', 'streamen', ['streamt', 'streamte', 'hat gestreamt'], 'B2', 'смотреть/транслировать онлайн', 'to stream',
      ex('Abends [[streamen]] wir meistens eine Serie.', 'По вечерам мы обычно смотрим онлайн сериал.', 'We usually stream a series in the evening.')),
    N('w7-mediathek', 'die', 'Mediathek', 'die Mediatheken', 'B2', 'онлайн-архив телеканала', 'catch-up service, media library',
      ex('Die Sendung kannst du noch in der [[Mediathek]] sehen.', 'Передачу ещё можно посмотреть в онлайн-архиве канала.', 'You can still watch the programme on the catch-up service.')),
    N('w7-hassrede', 'die', 'Hassrede', 'die Hassreden', 'B2', 'язык вражды', 'hate speech',
      ex('Plattformen müssen [[Hassrede]] schneller entfernen.', 'Платформы должны быстрее удалять высказывания, разжигающие ненависть.', 'Platforms have to remove hate speech faster.')),
    N('w7-suchmaschine', 'die', 'Suchmaschine', 'die Suchmaschinen', 'B2', 'поисковая система', 'search engine',
      ex('Ohne [[Suchmaschine]] wäre ich verloren.', 'Без поисковика я бы пропал.', 'I’d be lost without a search engine.')),
    N('w7-privatsphaere', 'die', 'Privatsphäre', 'die Privatsphären', 'B2', 'частная жизнь', 'privacy',
      ex('Prominente haben kaum [[Privatsphäre]].', 'У знаменитостей почти нет частной жизни.', 'Celebrities have hardly any privacy.')),
    V('w7-ausstrahlen', 'ausstrahlen', ['strahlt aus', 'strahlte aus', 'hat ausgestrahlt'], 'B2', 'передавать в эфир; излучать', 'to broadcast; to radiate',
      ex('Das Interview [[wird]] am Sonntag [[ausgestrahlt]].', 'Интервью выйдет в эфир в воскресенье.', 'The interview will be broadcast on Sunday.')),
    N('w7-redaktion', 'die', 'Redaktion', 'die Redaktionen', 'B2', 'редакция', 'editorial team, newsroom',
      ex('Die [[Redaktion]] erhielt Hunderte von Leserbriefen.', 'Редакция получила сотни писем от читателей.', 'The editorial team received hundreds of readers’ letters.')),
    W('w7-serioes', 'adj', 'seriös', 'B2', 'серьёзный, надёжный', 'reputable, serious',
      ex('Prüf, ob die Quelle [[seriös]] ist.', 'Проверь, надёжный ли это источник.', 'Check whether the source is reputable.')),
    N('w7-funkloch', 'das', 'Funkloch', 'die Funklöcher', 'B2', 'зона без сигнала', 'dead spot',
      ex('Im Tal ist man ständig im [[Funkloch]].', 'В долине вечно нет связи.', 'There’s hardly any reception in the valley.')),
    N('w7-sprachnachricht', 'die', 'Sprachnachricht', 'die Sprachnachrichten', 'B2', 'голосовое сообщение', 'voice message',
      ex('Seine [[Sprachnachrichten]] dauern nie unter fünf Minuten.', 'Его голосовые никогда не бывают короче пяти минут.', 'His voice messages are never shorter than five minutes.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_verbs', items: [
    V('w7-erleichtern', 'erleichtern', ['erleichtert', 'erleichterte', 'hat erleichtert'], 'B2', 'облегчить', 'to make easier',
      ex('Eine gute App kann das Lernen [[erleichtern]].', 'Хорошее приложение может облегчить учёбу.', 'A good app can make learning easier.')),
    V('w7-erschweren', 'erschweren', ['erschwert', 'erschwerte', 'hat erschwert'], 'B2', 'затруднить', 'to make more difficult',
      ex('Der Nebel [[erschwerte]] die Suche.', 'Туман затруднял поиски.', 'The fog made the search more difficult.')),
    V('w7-beschleunigen', 'beschleunigen', ['beschleunigt', 'beschleunigte', 'hat beschleunigt'], 'B2', 'ускорить(ся)', 'to speed up, to accelerate',
      ex('Wir müssen das Verfahren [[beschleunigen]].', 'Нам нужно ускорить процедуру.', 'We have to speed up the procedure.')),
    V('w7-verzoegern', 'verzögern', ['verzögert', 'verzögerte', 'hat verzögert'], 'B2', 'задержать', 'to delay',
      ex('Schlechtes Wetter [[verzögerte]] den Start um zwei Stunden.', 'Плохая погода задержала старт на два часа.', 'Bad weather delayed the start by two hours.')),
    V('w7-misslingen', 'misslingen', ['misslingt', 'misslang', 'ist misslungen'], 'B2', 'не удаться', 'to fail, to go wrong',
      ex('Der erste Versuch [[ist]] mir gründlich [[misslungen]].', 'Первая попытка мне совершенно не удалась.', 'My first attempt failed completely.')),
    V('w7-scheitern', 'scheitern', ['scheitert', 'scheiterte', 'ist gescheitert'], 'B2', 'потерпеть неудачу', 'to fail',
      ex('Das Projekt [[scheiterte]] am Geld.', 'Проект провалился из-за денег.', 'The project failed because of money.'), ['Управление: scheitern an + Dativ.', 'Construction: scheitern an + dative.']),
    V('w7-beseitigen', 'beseitigen', ['beseitigt', 'beseitigte', 'hat beseitigt'], 'B2', 'устранить', 'to remove, to eliminate',
      ex('Die Handwerker [[haben]] den Schaden schnell [[beseitigt]].', 'Мастера быстро устранили повреждение.', 'The workmen quickly repaired the damage.')),
    V('w7-anstreben', 'anstreben', ['strebt an', 'strebte an', 'hat angestrebt'], 'B2', 'стремиться к', 'to aim for',
      ex('Sie [[strebt]] eine Karriere in der Politik [[an]].', 'Она стремится к карьере в политике.', 'She’s aiming for a career in politics.')),
    V('w7-erzielen', 'erzielen', ['erzielt', 'erzielte', 'hat erzielt'], 'B2', 'достичь, добиться', 'to achieve; to score',
      ex('Bei den Gesprächen [[wurden]] kaum Fortschritte [[erzielt]].', 'На переговорах почти не удалось продвинуться.', 'Hardly any progress was made in the talks.')),
    V('w7-bereuen', 'bereuen', ['bereut', 'bereute', 'hat bereut'], 'B2', 'сожалеть, раскаиваться', 'to regret',
      ex('Ich [[bereue]] nichts.', 'Я ни о чём не жалею.', 'I regret nothing.')),
    V('w7-ertappen', 'ertappen', ['ertappt', 'ertappte', 'hat ertappt'], 'B2', 'застать врасплох, поймать', 'to catch (in the act)',
      ex('Der Lehrer [[ertappte]] ihn beim Abschreiben.', 'Учитель поймал его на списывании.', 'The teacher caught him copying.')),
    V('w7-sich-eignen', 'sich eignen', ['eignet sich', 'eignete sich', 'hat sich geeignet'], 'B2', 'подходить, годиться', 'to be suitable',
      ex('Das Zimmer [[eignet sich]] gut als Büro.', 'Комната хорошо подходит для кабинета.', 'The room is well suited as an office.')),
    V('w7-sich-beschraenken', 'sich beschränken', ['beschränkt sich', 'beschränkte sich', 'hat sich beschränkt'], 'B2', 'ограничиться', 'to confine oneself, to be limited to',
      ex('Ich [[beschränke mich]] auf das Wichtigste.', 'Я ограничусь самым важным.', 'I’ll confine myself to the most important points.')),
    V('w7-ahnen', 'ahnen', ['ahnt', 'ahnte', 'hat geahnt'], 'B2', 'догадываться, предчувствовать', 'to suspect, to sense',
      ex('Niemand [[ahnte]], wie krank er war.', 'Никто не догадывался, насколько он болен.', 'Nobody suspected how ill he was.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_argumentation', items: [
    N('w7-verallgemeinerung', 'die', 'Verallgemeinerung', 'die Verallgemeinerungen', 'C1', 'обобщение', 'generalisation',
      ex('Mit solchen [[Verallgemeinerungen]] kommen wir nicht weiter.', 'С такими обобщениями мы далеко не продвинемся.', 'Generalisations like that won’t get us anywhere.')),
    N('w7-behauptung', 'die', 'Behauptung', 'die Behauptungen', 'B2', 'утверждение', 'claim, assertion',
      ex('Für diese [[Behauptung]] gibt es keinen Beweis.', 'Для этого утверждения нет доказательств.', 'There is no proof for this claim.')),
    N('w7-these', 'die', 'These', 'die Thesen', 'B2', 'тезис', 'thesis, proposition',
      ex('Zunächst stellt der Autor eine gewagte [[These]] auf.', 'Сначала автор выдвигает смелый тезис.', 'The author begins by putting forward a daring thesis.')),
    W('w7-unhaltbar', 'adj', 'unhaltbar', 'C1', 'несостоятельный, нетерпимый', 'untenable',
      ex('Der Vorwurf erwies sich als [[unhaltbar]].', 'Обвинение оказалось несостоятельным.', 'The accusation proved untenable.')),
    W('w7-nachvollziehbar', 'adj', 'nachvollziehbar', 'C1', 'понятный, обоснованный', 'comprehensible, understandable',
      ex('Ihre Entscheidung ist durchaus [[nachvollziehbar]].', 'Её решение вполне можно понять.', 'Her decision is perfectly understandable.')),
    V('w7-folgern', 'folgern', ['folgert', 'folgerte', 'hat gefolgert'], 'C1', 'заключить, сделать вывод', 'to conclude, to infer',
      ex('Daraus [[folgern]] die Forscher, dass Tiere träumen.', 'Из этого исследователи делают вывод, что животные видят сны.', 'From this the researchers conclude that animals dream.')),
    W('w7-pauschal', 'adj', 'pauschal', 'C1', 'огульный; единый, общий', 'sweeping; flat-rate',
      ex('So [[pauschal]] kann man das nicht sagen.', 'Так огульно утверждать нельзя.', 'You can’t say that in such sweeping terms.')),
    W('w7-unstrittig', 'adj', 'unstrittig', 'C1', 'бесспорный', 'undisputed',
      ex('[[Unstrittig]] ist, dass die Mieten zu hoch sind.', 'Бесспорно то, что аренда слишком дорогая.', 'It is undisputed that rents are too high.')),
    N('w7-standpunkt', 'der', 'Standpunkt', 'die Standpunkte', 'B2', 'точка зрения', 'point of view, position',
      ex('Vom rechtlichen [[Standpunkt]] aus ist das erlaubt.', 'С юридической точки зрения это разрешено.', 'From a legal point of view it’s allowed.')),
    V('w7-implizieren', 'implizieren', ['impliziert', 'implizierte', 'hat impliziert'], 'C1', 'подразумевать', 'to imply',
      ex('Ihre Frage [[impliziert]], dass ich etwas falsch gemacht habe.', 'Ваш вопрос подразумевает, что я сделал что-то не так.', 'Your question implies that I did something wrong.')),
    W('w7-mehrdeutig', 'adj', 'mehrdeutig', 'C1', 'многозначный, двусмысленный', 'ambiguous',
      ex('Der letzte Satz ist bewusst [[mehrdeutig]] formuliert.', 'Последняя фраза намеренно двусмысленна.', 'The last sentence is deliberately ambiguous.')),
    N('w7-grauzone', 'die', 'Grauzone', 'die Grauzonen', 'C1', 'серая зона', 'grey area',
      ex('Rechtlich bewegen wir uns hier in einer [[Grauzone]].', 'С юридической точки зрения мы здесь в серой зоне.', 'Legally we’re in a grey area here.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_society', items: [
    N('w7-randgruppe', 'die', 'Randgruppe', 'die Randgruppen', 'C1', 'маргинальная группа', 'marginalised group',
      ex('Der Film gibt einer [[Randgruppe]] eine Stimme.', 'Фильм даёт слово маргинальной группе.', 'The film gives a voice to a marginalised group.')),
    N('w7-diskriminierung', 'die', 'Diskriminierung', 'die Diskriminierungen', 'B2', 'дискриминация', 'discrimination',
      ex('Das Gesetz schützt vor [[Diskriminierung]] am Arbeitsplatz.', 'Закон защищает от дискриминации на работе.', 'The law protects against discrimination in the workplace.')),
    N('w7-konsens', 'der', 'Konsens', 'die Konsense', 'C1', 'согласие, консенсус', 'consensus',
      ex('In dieser Frage herrscht breiter [[Konsens]].', 'По этому вопросу царит широкое согласие.', 'There is broad consensus on this question.')),
    N('w7-verstaedterung', 'die', 'Verstädterung', '', 'C1', 'урбанизация', 'urbanisation',
      ex('Die [[Verstädterung]] schreitet weltweit voran.', 'Урбанизация идёт по всему миру.', 'Urbanisation is advancing all over the world.')),
    N('w7-leistungsgesellschaft', 'die', 'Leistungsgesellschaft', 'die Leistungsgesellschaften', 'C1', 'общество достижений', 'achievement-oriented society',
      ex('In einer [[Leistungsgesellschaft]] gilt Müßiggang als Sünde.', 'В обществе достижений праздность считается грехом.', 'In an achievement-oriented society idleness is seen as a sin.')),
    N('w7-ellenbogengesellschaft', 'die', 'Ellenbogengesellschaft', 'die Ellenbogengesellschaften', 'C1', 'общество, где пробиваются локтями', 'dog-eat-dog society',
      ex('Viele fühlen sich in der [[Ellenbogengesellschaft]] nicht wohl.', 'Многим неуютно в обществе, где пробиваются локтями.', 'Many people feel uneasy in a dog-eat-dog society.')),
    N('w7-tabu', 'das', 'Tabu', 'die Tabus', 'B2', 'табу', 'taboo',
      ex('Über Geld zu reden, ist hier immer noch ein [[Tabu]].', 'Говорить о деньгах здесь до сих пор табу.', 'Talking about money is still taboo here.')),
    N('w7-rollenbild', 'das', 'Rollenbild', 'die Rollenbilder', 'C1', 'представление о (гендерной) роли', 'idea of (gender) roles',
      ex('Alte [[Rollenbilder]] halten sich hartnäckig.', 'Старые представления о ролях очень живучи.', 'Old ideas about gender roles are hard to shift.')),
    N('w7-obdachlosigkeit', 'die', 'Obdachlosigkeit', '', 'B2', 'бездомность', 'homelessness',
      ex('Die Stadt will [[Obdachlosigkeit]] bis 2030 abschaffen.', 'Город хочет покончить с бездомностью к 2030 году.', 'The city wants to end homelessness by 2030.')),
    W('w7-privilegiert', 'adj', 'privilegiert', 'C1', 'привилегированный', 'privileged',
      ex('Mir ist bewusst, wie [[privilegiert]] ich bin.', 'Я понимаю, насколько я привилегирован.', 'I’m aware of how privileged I am.')),
    N('w7-entfremdung', 'die', 'Entfremdung', '', 'C1', 'отчуждение', 'alienation, estrangement',
      ex('Nach Jahren der [[Entfremdung]] sprechen die Brüder wieder miteinander.', 'После долгих лет отчуждения братья снова разговаривают.', 'After years of estrangement the brothers are talking again.')),
    N('w7-inklusion', 'die', 'Inklusion', '', 'C1', 'инклюзия', 'inclusion',
      ex('[[Inklusion]] beginnt mit einer Rampe am Eingang.', 'Инклюзия начинается с пандуса у входа.', 'Inclusion starts with a ramp at the entrance.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_science', items: [
    N('w7-kontrollgruppe', 'die', 'Kontrollgruppe', 'die Kontrollgruppen', 'C1', 'контрольная группа', 'control group',
      ex('Die [[Kontrollgruppe]] erhielt nur ein Placebo.', 'Контрольная группа получала только плацебо.', 'The control group received only a placebo.')),
    W('w7-signifikant', 'adj', 'signifikant', 'C1', 'статистически значимый, существенный', 'significant',
      ex('Der Unterschied ist statistisch nicht [[signifikant]].', 'Разница статистически незначима.', 'The difference is not statistically significant.')),
    N('w7-forschungsstand', 'der', 'Forschungsstand', 'die Forschungsstände', 'C1', 'состояние исследований', 'current state of research',
      ex('Nach heutigem [[Forschungsstand]] ist das ausgeschlossen.', 'По современным научным данным это исключено.', 'According to current research this is impossible.')),
    N('w7-gutachter', 'der', 'Gutachter', 'die Gutachter', 'C1', 'эксперт, рецензент', 'expert, reviewer',
      ex('Zwei anonyme [[Gutachter]] prüfen den Artikel.', 'Статью проверяют два анонимных рецензента.', 'Two anonymous reviewers check the article.')),
    N('w7-messfehler', 'der', 'Messfehler', 'die Messfehler', 'C1', 'погрешность измерения', 'measurement error',
      ex('Die Abweichung ist vermutlich ein [[Messfehler]].', 'Отклонение, скорее всего, вызвано погрешностью измерения.', 'The deviation is probably a measurement error.')),
    N('w7-erbgut', 'das', 'Erbgut', '', 'C1', 'генетический материал, геном', 'genetic material, genome',
      ex('Das [[Erbgut]] des Menschen ist fast vollständig entschlüsselt.', 'Геном человека почти полностью расшифрован.', 'The human genome has been almost completely decoded.')),
    N('w7-schwerkraft', 'die', 'Schwerkraft', '', 'B2', 'сила тяжести', 'gravity',
      ex('Auf dem Mond ist die [[Schwerkraft]] viel geringer.', 'На Луне сила тяжести намного меньше.', 'Gravity is much weaker on the moon.')),
    N('w7-umlaufbahn', 'die', 'Umlaufbahn', 'die Umlaufbahnen', 'C1', 'орбита', 'orbit',
      ex('Der Satellit hat seine [[Umlaufbahn]] erreicht.', 'Спутник вышел на орбиту.', 'The satellite has reached its orbit.')),
    N('w7-urknall', 'der', 'Urknall', '', 'C1', 'Большой взрыв', 'Big Bang',
      ex('Was vor dem [[Urknall]] war, weiß niemand.', 'Что было до Большого взрыва, не знает никто.', 'Nobody knows what there was before the Big Bang.')),
    N('w7-wirkstoff', 'der', 'Wirkstoff', 'die Wirkstoffe', 'C1', 'действующее вещество', 'active ingredient',
      ex('Beide Tabletten enthalten denselben [[Wirkstoff]].', 'В обеих таблетках одно и то же действующее вещество.', 'Both tablets contain the same active ingredient.')),
    N('w7-erreger', 'der', 'Erreger', 'die Erreger', 'C1', 'возбудитель (болезни)', 'pathogen',
      ex('Der [[Erreger]] wird durch Mücken übertragen.', 'Возбудителя переносят комары.', 'The pathogen is transmitted by mosquitoes.')),
    N('w7-mikroskop', 'das', 'Mikroskop', 'die Mikroskope', 'B2', 'микроскоп', 'microscope',
      ex('Unter dem [[Mikroskop]] sieht ein Salzkorn wie ein Würfel aus.', 'Под микроскопом крупинка соли похожа на кубик.', 'Under the microscope a grain of salt looks like a cube.')),
    N('w7-versuchskaninchen', 'das', 'Versuchskaninchen', 'die Versuchskaninchen', 'C1', 'подопытный кролик', 'guinea pig',
      ex('Ich habe keine Lust, dein [[Versuchskaninchen]] zu sein.', 'Не хочу быть твоим подопытным кроликом.', 'I don’t want to be your guinea pig.')),
    N('w7-fragestellung', 'die', 'Fragestellung', 'die Fragestellungen', 'C1', 'постановка вопроса', 'research question',
      ex('Die [[Fragestellung]] muss am Anfang der Arbeit stehen.', 'Постановка вопроса должна быть в начале работы.', 'The research question must come at the beginning of the paper.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_adverbs', items: [
    W('w7-zudem', 'adv', 'zudem', 'C1', 'кроме того', 'in addition, moreover',
      ex('Das Hotel ist teuer und [[zudem]] laut.', 'Отель дорогой и к тому же шумный.', 'The hotel is expensive and noisy as well.')),
    W('w7-gleichwohl', 'adv', 'gleichwohl', 'C1', 'тем не менее', 'nevertheless',
      ex('Die Reise war anstrengend, [[gleichwohl]] bereue ich sie nicht.', 'Поездка была утомительной, тем не менее я о ней не жалею.', 'The journey was exhausting; nevertheless I don’t regret it.')),
    W('w7-infolgedessen', 'adv', 'infolgedessen', 'C1', 'вследствие этого', 'as a result',
      ex('Der Fluss trat über die Ufer, [[infolgedessen]] wurde die Straße gesperrt.', 'Река вышла из берегов, вследствие чего дорогу перекрыли.', 'The river burst its banks; as a result the road was closed.')),
    W('w7-letztlich', 'adv', 'letztlich', 'C1', 'в конечном счёте', 'ultimately, in the end',
      ex('[[Letztlich]] musst du das selbst entscheiden.', 'В конечном счёте решать тебе.', 'Ultimately you have to decide for yourself.')),
    W('w7-gegebenenfalls', 'adv', 'gegebenenfalls', 'C1', 'при необходимости', 'if necessary, where applicable',
      ex('Bringen Sie [[gegebenenfalls]] einen Dolmetscher mit.', 'При необходимости приведите переводчика.', 'Bring an interpreter if necessary.')),
    W('w7-immerhin', 'adv', 'immerhin', 'B2', 'всё-таки, как-никак', 'at least, after all',
      ex('Er hat verloren, aber [[immerhin]] hat er es versucht.', 'Он проиграл, но всё-таки попытался.', 'He lost, but at least he tried.')),
    W('w7-buchstaeblich', 'adv', 'buchstäblich', 'C1', 'буквально', 'literally',
      ex('Er stand [[buchstäblich]] in letzter Sekunde vor der Tür.', 'Он появился у двери буквально в последнюю секунду.', 'He turned up at the door at literally the last second.')),
    W('w7-ausgerechnet', 'adv', 'ausgerechnet', 'B2', 'именно, как назло', 'of all things/people/times',
      ex('[[Ausgerechnet]] am Hochzeitstag war er krank.', 'Как назло, именно в день свадьбы он заболел.', 'He was ill on his wedding day, of all days.')),
    W('w7-bislang', 'adv', 'bislang', 'B2', 'до сих пор', 'so far, up to now',
      ex('[[Bislang]] hat sich niemand gemeldet.', 'До сих пор никто не откликнулся.', 'Nobody has got in touch so far.')),
    W('w7-unverzueglich', 'adv', 'unverzüglich', 'C1', 'незамедлительно', 'immediately, without delay',
      ex('Melden Sie den Verlust [[unverzüglich]] der Bank.', 'Незамедлительно сообщите банку о потере.', 'Report the loss to the bank immediately.')),
    W('w7-im-nachhinein', 'phrase', 'im Nachhinein', 'C1', 'задним числом', 'in hindsight',
      ex('[[Im Nachhinein]] ist man immer klüger.', 'Задним умом все крепки.', 'It’s easy to be wise in hindsight.')),
    W('w7-geschweige-denn', 'phrase', 'geschweige denn', 'C1', 'не говоря уже о', 'let alone',
      ex('Er kann kaum gehen, [[geschweige denn]] tanzen.', 'Он едва ходит, не говоря уже о танцах.', 'He can hardly walk, let alone dance.')),
    W('w7-groesstenteils', 'adv', 'größtenteils', 'C1', 'большей частью', 'for the most part',
      ex('Das Publikum bestand [[größtenteils]] aus Studenten.', 'Публика большей частью состояла из студентов.', 'The audience consisted for the most part of students.')),
    W('w7-versehentlich', 'adv', 'versehentlich', 'C1', 'по ошибке, нечаянно', 'by mistake',
      ex('Ich habe [[versehentlich]] deine Jacke mitgenommen.', 'Я по ошибке взял твою куртку.', 'I took your jacket by mistake.')),
    W('w7-insgeheim', 'adv', 'insgeheim', 'C1', 'втайне', 'secretly',
      ex('[[Insgeheim]] hoffte sie auf ein Wiedersehen.', 'Втайне она надеялась на новую встречу.', 'Secretly she hoped they would meet again.')),
    W('w7-vollends', 'adv', 'vollends', 'C1', 'окончательно, полностью', 'completely',
      ex('Nach der dritten Absage verlor er [[vollends]] den Mut.', 'После третьего отказа он окончательно пал духом.', 'After the third rejection he lost heart completely.'))
  ]});
})();
