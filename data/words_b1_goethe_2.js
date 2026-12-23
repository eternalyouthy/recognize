/* German B1 vocabulary from the Goethe-Zertifikat B1 Wortliste, second large batch (2026-12-23). Original examples; ids are permanent. */
(function () {
  'use strict';
  function ex(t, ru, en) { return { t: t, de: t, ru: ru, en: en }; }
  function X(o, level, ru, en, e, note) {
    o.level = level; o.ru = ru; o.en = en; o.de = o.t;
    o.examples = Array.isArray(e) ? e : [e];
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

  GT.register({ tab: 'words', topic: 'everyday', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 17
    N('b1-g2-ahnung', 'die', 'Ahnung', 'die Ahnungen', 'B1', 'представление, понятие; предчувствие', 'idea, clue; hunch',
      ex('Ich habe keine [[Ahnung]], wo ich mein Handy hingelegt habe.', 'Понятия не имею, куда я положил телефон.', 'I have no idea where I put my phone.')),
    // Goethe-Zertifikat B1 Wortliste, S. 18
    N('b1-g2-aenderung', 'die', 'Änderung', 'die Änderungen', 'B1', 'изменение, поправка', 'change, amendment',
      ex('Wegen einer kurzfristigen [[Änderung]] beginnt der Kurs erst um zehn.', 'Из-за внезапного изменения занятие начнётся только в десять.', 'Because of a last-minute change, the class doesn’t start until ten.')),
    // Goethe-Zertifikat B1 Wortliste, S. 100
    N('b1-g2-zettel', 'der', 'Zettel', 'die Zettel', 'B1', 'листок бумаги, записка', 'slip of paper, note',
      ex('Auf dem [[Zettel]] am Kühlschrank steht, was wir noch einkaufen müssen.', 'На записке на холодильнике написано, что нам ещё нужно купить.', 'The note on the fridge says what we still need to buy.')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    N('b1-g2-gegenteil', 'das', 'Gegenteil', 'die Gegenteile', 'B1', 'противоположность', 'opposite',
      ex('Er sagt, er sei müde, aber genau das [[Gegenteil]] ist der Fall.', 'Он говорит, что устал, но на самом деле всё наоборот.', 'He says he’s tired, but the exact opposite is true.')),
    // Goethe-Zertifikat B1 Wortliste, S. 101
    N('b1-g2-zusammenhang', 'der', 'Zusammenhang', 'die Zusammenhänge', 'B1', 'связь, взаимосвязь; контекст', 'connection; context',
      ex('Zwischen Schlaf und Konzentration gibt es einen klaren [[Zusammenhang]].', 'Между сном и концентрацией есть явная связь.', 'There is a clear connection between sleep and concentration.')),
    // Goethe-Zertifikat B1 Wortliste, S. 102
    N('b1-g2-zweck', 'der', 'Zweck', 'die Zwecke', 'B1', 'цель, назначение', 'purpose',
      ex('Zu welchem [[Zweck]] brauchen Sie meine Telefonnummer?', 'Для какой цели вам нужен мой номер телефона?', 'For what purpose do you need my phone number?')),
    // Goethe-Zertifikat B1 Wortliste, S. 102
    N('b1-g2-zweifel', 'der', 'Zweifel', 'die Zweifel', 'B1', 'сомнение', 'doubt',
      ex('Ich habe noch [[Zweifel]], ob das wirklich die beste Lösung ist.', 'У меня ещё есть сомнения, действительно ли это лучшее решение.', 'I still have doubts about whether this is really the best solution.')),
    // Goethe-Zertifikat B1 Wortliste, S. 16
    W('b1-g2-absolut', 'adverb', 'absolut', 'B1', 'абсолютно, совершенно', 'absolutely, completely',
      ex('Das ist [[absolut]] richtig, da stimme ich dir zu.', 'Это совершенно верно, тут я с тобой согласен.', 'That’s absolutely right, I agree with you there.')),
    // Goethe-Zertifikat B1 Wortliste, S. 21
    W('b1-g2-auseinander', 'adverb', 'auseinander', 'B1', 'врозь, отдельно друг от друга', 'apart',
      ex('Die beiden Häuser liegen nur fünf Minuten [[auseinander]].', 'Эти два дома находятся всего в пяти минутах друг от друга.', 'The two houses are only five minutes apart.')),
    // Goethe-Zertifikat B1 Wortliste, S. 24
    W('b1-g2-beinahe', 'adverb', 'beinahe', 'B1', 'почти, чуть не', 'almost, nearly',
      ex('Ich hätte [[beinahe]] den letzten Bus verpasst.', 'Я чуть не опоздал на последний автобус.', 'I almost missed the last bus.')),
    // Goethe-Zertifikat B1 Wortliste, S. 25
    W('b1-g2-bereits', 'adverb', 'bereits', 'B1', 'уже', 'already',
      ex('Alle Plätze sind [[bereits]] reserviert.', 'Все места уже забронированы.', 'All the seats are already reserved.')),
    // Goethe-Zertifikat B1 Wortliste, S. 30
    W('b1-g2-deswegen', 'adverb', 'deswegen', 'B1', 'поэтому, из-за этого', 'that’s why, because of that',
      ex('Der Aufzug ist kaputt, [[deswegen]] müssen wir die Treppe nehmen.', 'Лифт сломан, поэтому нам придётся идти по лестнице.', 'The lift is broken, so we have to take the stairs.')),
    // Goethe-Zertifikat B1 Wortliste, S. 31
    W('b1-g2-diesmal', 'adverb', 'diesmal', 'B1', 'в этот раз', 'this time',
      ex('[[Diesmal]] habe ich an den Regenschirm gedacht.', 'В этот раз я не забыл про зонт.', 'This time I remembered the umbrella.')),
    // Goethe-Zertifikat B1 Wortliste, S. 32
    W('b1-g2-ebenfalls', 'adverb', 'ebenfalls', 'B1', 'также, тоже; взаимно', 'likewise, also',
      ex('„Schönes Wochenende!“ – „Danke, [[ebenfalls]]!“', '«Хороших выходных!» — «Спасибо, взаимно!»', '“Have a nice weekend!” – “Thanks, you too!”')),
    // Goethe-Zertifikat B1 Wortliste, S. 32
    W('b1-g2-ebenso', 'adverb', 'ebenso', 'B1', 'так же, точно так же', 'just as, equally',
      ex('Der zweite Film war [[ebenso]] spannend wie der erste.', 'Второй фильм был таким же захватывающим, как первый.', 'The second film was just as exciting as the first.')),
    // Goethe-Zertifikat B1 Wortliste, S. 33
    W('b1-g2-eher', 'adverb', 'eher', 'B1', 'скорее; раньше', 'rather; sooner',
      ex('Ich bin [[eher]] ein Morgenmensch und arbeite gern früh.', 'Я скорее жаворонок и люблю работать рано утром.', 'I’m more of a morning person and like to work early.')),
    // Goethe-Zertifikat B1 Wortliste, S. 33
    W('b1-g2-einerseits', 'adverb', 'einerseits', 'B1', 'с одной стороны', 'on the one hand',
      ex('[[Einerseits]] möchte ich umziehen, andererseits mag ich meine Nachbarn.', 'С одной стороны, я хочу переехать, с другой — мне нравятся мои соседи.', 'On the one hand I’d like to move, on the other hand I like my neighbours.'), ['Обычно в паре с andererseits («с другой стороны»).', 'Usually paired with andererseits (“on the other hand”).']),
    // Goethe-Zertifikat B1 Wortliste, S. 38
    W('b1-g2-eventuell', 'adverb', 'eventuell', 'B1', 'возможно, может быть', 'possibly, perhaps',
      ex('Ich komme [[eventuell]] eine halbe Stunde später.', 'Я, возможно, приду на полчаса позже.', 'I might come half an hour later.'), ['Ложный друг: английское eventually = schließlich, а не eventuell.', 'False friend: English “eventually” is schließlich, not eventuell.']),
    // Goethe-Zertifikat B1 Wortliste, S. 38
    W('b1-g2-extrem', 'adverb', 'extrem', 'B1', 'крайне, чрезвычайно', 'extremely',
      ex('Im Juli war es in der Wohnung [[extrem]] heiß.', 'В июле в квартире было крайне жарко.', 'In July it was extremely hot in the flat.')),
    // Goethe-Zertifikat B1 Wortliste, S. 47
    W('b1-g2-gruendlich', 'adj', 'gründlich', 'B1', 'тщательный, основательный', 'thorough',
      ex('Lesen Sie den Vertrag [[gründlich]], bevor Sie unterschreiben.', 'Внимательно прочитайте договор, прежде чем подписывать.', 'Read the contract thoroughly before you sign.')),
    // Goethe-Zertifikat B1 Wortliste, S. 49
    W('b1-g2-heimlich', 'adj', 'heimlich', 'B1', 'тайный, тайком', 'secret, secretly',
      ex('Die Kinder haben [[heimlich]] Schokolade gegessen.', 'Дети тайком ели шоколад.', 'The children secretly ate chocolate.')),
    // Goethe-Zertifikat B1 Wortliste, S. 50
    W('b1-g2-hinterher', 'adverb', 'hinterher', 'B1', 'потом, после; вслед', 'afterwards; behind',
      ex('Wir gehen ins Kino und [[hinterher]] noch etwas trinken.', 'Мы пойдём в кино, а потом ещё выпьем чего-нибудь.', 'We’re going to the cinema and then for a drink afterwards.')),
    // Goethe-Zertifikat B1 Wortliste, S. 52
    W('b1-g2-insgesamt', 'adverb', 'insgesamt', 'B1', 'в общей сложности, всего', 'altogether, in total',
      ex('Die Reise hat [[insgesamt]] 800 Euro gekostet.', 'Поездка стоила в общей сложности 800 евро.', 'The trip cost 800 euros in total.')),
    // Goethe-Zertifikat B1 Wortliste, S. 52
    W('b1-g2-irgendwann', 'adverb', 'irgendwann', 'B1', 'когда-нибудь; когда-то', 'sometime, at some point',
      ex('[[Irgendwann]] möchte ich einmal nach Japan reisen.', 'Когда-нибудь я хочу съездить в Японию.', 'I’d like to travel to Japan someday.')),
    // Goethe-Zertifikat B1 Wortliste, S. 53
    W('b1-g2-jedoch', 'adverb', 'jedoch', 'B1', 'однако', 'however',
      ex('Die Wohnung ist schön, [[jedoch]] ziemlich teuer.', 'Квартира красивая, однако довольно дорогая.', 'The flat is nice, but rather expensive.')),
    // Goethe-Zertifikat B1 Wortliste, S. 53
    W('b1-g2-jeweils', 'adverb', 'jeweils', 'B1', 'каждый раз; соответственно, по', 'each, in each case',
      ex('Der Kurs findet [[jeweils]] dienstags und donnerstags statt.', 'Курс проходит каждый вторник и четверг.', 'The course takes place every Tuesday and Thursday.')),
    // Goethe-Zertifikat B1 Wortliste, S. 54
    W('b1-g2-kaum', 'adverb', 'kaum', 'B1', 'едва, почти не', 'hardly, barely',
      ex('Bei dem Lärm konnte ich ihn [[kaum]] verstehen.', 'Из-за шума я его почти не слышал.', 'I could hardly understand him with all the noise.')),
    // Goethe-Zertifikat B1 Wortliste, S. 58
    W('b1-g2-kuerzlich', 'adverb', 'kürzlich', 'B1', 'недавно', 'recently',
      ex('Unsere Nachbarn haben [[kürzlich]] ein Baby bekommen.', 'У наших соседей недавно родился ребёнок.', 'Our neighbours recently had a baby.')),
    // Goethe-Zertifikat B1 Wortliste, S. 59
    W('b1-g2-laengst', 'adverb', 'längst', 'B1', 'уже давно', 'long ago, for a long time',
      ex('Das weiß ich doch [[längst]]!', 'Да я это уже давно знаю!', 'I’ve known that for ages!')),
    // Goethe-Zertifikat B1 Wortliste, S. 64
    W('b1-g2-mittlerweile', 'adverb', 'mittlerweile', 'B1', 'тем временем, к настоящему моменту', 'by now, meanwhile',
      ex('Am Anfang war es schwer, [[mittlerweile]] verstehe ich fast alles.', 'Сначала было трудно, а сейчас я понимаю почти всё.', 'It was hard at first, but by now I understand almost everything.')),
    // Goethe-Zertifikat B1 Wortliste, S. 66
    W('b1-g2-nebenbei', 'adverb', 'nebenbei', 'B1', 'между делом, попутно; в качестве подработки', 'on the side; in passing',
      ex('Sie studiert und arbeitet [[nebenbei]] in einem Café.', 'Она учится и параллельно подрабатывает в кафе.', 'She’s studying and working in a café on the side.')),
    // Goethe-Zertifikat B1 Wortliste, S. 67
    W('b1-g2-nirgends', 'adverb', 'nirgends', 'B1', 'нигде', 'nowhere, not anywhere',
      ex('Ich kann meine Brille [[nirgends]] finden.', 'Я нигде не могу найти свои очки.', 'I can’t find my glasses anywhere.')),
    // Goethe-Zertifikat B1 Wortliste, S. 68
    W('b1-g2-offenbar', 'adverb', 'offenbar', 'B1', 'очевидно, по-видимому', 'apparently, evidently',
      ex('Das Licht ist aus, [[offenbar]] ist niemand zu Hause.', 'Свет не горит, по-видимому, дома никого нет.', 'The lights are off, so apparently nobody is home.')),
    // Goethe-Zertifikat B1 Wortliste, S. 73
    W('b1-g2-rechtzeitig', 'adj', 'rechtzeitig', 'B1', 'своевременный, вовремя', 'in time, on time',
      ex('Bitte melden Sie sich [[rechtzeitig]] für die Prüfung an.', 'Пожалуйста, своевременно запишитесь на экзамен.', 'Please register for the exam in good time.')),
    // Goethe-Zertifikat B1 Wortliste, S. 77
    W('b1-g2-schliesslich', 'adverb', 'schließlich', 'B1', 'в конце концов, наконец; ведь', 'finally, in the end; after all',
      ex('Wir haben lange gesucht und [[schließlich]] ein kleines Hotel gefunden.', 'Мы долго искали и в конце концов нашли маленький отель.', 'We searched for a long time and finally found a small hotel.')),
    // Goethe-Zertifikat B1 Wortliste, S. 81
    W('b1-g2-sogar', 'adverb', 'sogar', 'B1', 'даже', 'even',
      ex('Am Sonntag hat mein Bruder [[sogar]] für alle gekocht.', 'В воскресенье мой брат даже приготовил еду на всех.', 'On Sunday my brother even cooked for everyone.')),
    // Goethe-Zertifikat B1 Wortliste, S. 81
    W('b1-g2-sonst', 'adverb', 'sonst', 'B1', 'иначе; обычно; ещё', 'otherwise; usually; else',
      ex('Zieh eine Jacke an, [[sonst]] wird dir kalt.', 'Надень куртку, иначе замёрзнешь.', 'Put on a jacket, otherwise you’ll get cold.')),
    // Goethe-Zertifikat B1 Wortliste, S. 82
    W('b1-g2-staendig', 'adj', 'ständig', 'B1', 'постоянный, постоянно', 'constant, constantly',
      ex('Mein Handy klingelt [[ständig]], ich kann nicht arbeiten.', 'Мой телефон постоянно звонит, я не могу работать.', 'My phone rings constantly, I can’t work.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    W('b1-g2-umsonst', 'adverb', 'umsonst', 'B1', 'бесплатно; напрасно', 'free of charge; in vain',
      [ex('Der Eintritt war [[umsonst]], wir mussten nichts bezahlen.', 'Вход был бесплатным, нам не пришлось ничего платить.', 'Admission was free, we didn’t have to pay anything.'),
      ex('Ich bin [[umsonst]] hingefahren, das Geschäft war geschlossen.', 'Я съездил туда напрасно: магазин был закрыт.', 'I drove there for nothing, the shop was closed.')]),
    // Goethe-Zertifikat B1 Wortliste, S. 91
    W('b1-g2-unterwegs', 'adverb', 'unterwegs', 'B1', 'в пути, по дороге', 'on the way, on the road',
      ex('Ich bin schon [[unterwegs]] und in zehn Minuten da.', 'Я уже в пути и буду через десять минут.', 'I’m already on my way and will be there in ten minutes.')),
    // Goethe-Zertifikat B1 Wortliste, S. 94
    W('b1-g2-voellig', 'adverb', 'völlig', 'B1', 'полностью, совершенно', 'completely, totally',
      ex('Das habe ich [[völlig]] vergessen, tut mir leid!', 'Я совершенно об этом забыл, извини!', 'I completely forgot about that, sorry!')),
    // Goethe-Zertifikat B1 Wortliste, S. 101
    W('b1-g2-zuletzt', 'adverb', 'zuletzt', 'B1', 'в последний раз; в конце', 'last, most recently; lastly',
      ex('Wann hast du [[zuletzt]] mit deiner Schwester gesprochen?', 'Когда ты в последний раз разговаривал со своей сестрой?', 'When did you last speak to your sister?')),
    // Goethe-Zertifikat B1 Wortliste, S. 101
    W('b1-g2-zumindest', 'adverb', 'zumindest', 'B1', 'по крайней мере', 'at least',
      ex('Er hätte [[zumindest]] anrufen können.', 'Он мог бы по крайней мере позвонить.', 'He could at least have called.')),
    // Goethe-Zertifikat B1 Wortliste, S. 101
    W('b1-g2-zurzeit', 'adverb', 'zurzeit', 'B1', 'в настоящее время, сейчас', 'at the moment, currently',
      ex('Frau Weber ist [[zurzeit]] im Urlaub.', 'Госпожа Вебер сейчас в отпуске.', 'Ms Weber is on holiday at the moment.')),
    // Goethe-Zertifikat B1 Wortliste, S. 101
    W('b1-g2-zusaetzlich', 'adj', 'zusätzlich', 'B1', 'дополнительный', 'additional',
      ex('Für das Gepäck müssen Sie [[zusätzlich]] 20 Euro bezahlen.', 'За багаж нужно дополнительно заплатить 20 евро.', 'You have to pay an additional 20 euros for the luggage.')),
    // Goethe-Zertifikat B1 Wortliste, S. 102
    W('b1-g2-zwar', 'adverb', 'zwar', 'B1', 'хотя, правда (… но)', 'admittedly, it’s true that (… but)',
      ex('Das Auto ist [[zwar]] alt, aber es fährt noch gut.', 'Машина хоть и старая, но ещё хорошо ездит.', 'The car may be old, but it still runs well.'), ['Почти всегда в паре: zwar …, aber …', 'Almost always paired: zwar …, aber …']),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    W('b1-g2-vergeblich', 'adj', 'vergeblich', 'B1', 'напрасный, безуспешный', 'futile, in vain',
      ex('Wir haben eine Stunde lang [[vergeblich]] auf ein Taxi gewartet.', 'Мы целый час напрасно ждали такси.', 'We waited in vain for a taxi for an hour.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    W('b1-g2-umgekehrt', 'adj', 'umgekehrt', 'B1', 'обратный, наоборот', 'the other way round, reverse',
      ex('Nicht ich habe ihn angerufen, es war [[umgekehrt]].', 'Не я ему позвонил, а наоборот.', 'I didn’t call him, it was the other way round.'))
  ]});

  GT.register({ tab: 'words', topic: 'people', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 91
    N('b1-g2-abschied', 'der', 'Abschied', 'die Abschiede', 'B1', 'прощание, расставание', 'farewell, goodbye',
      ex('Beim [[Abschied]] am Bahnhof haben beide geweint.', 'При прощании на вокзале оба плакали.', 'Both of them cried when they said goodbye at the station.')),
    // Goethe-Zertifikat B1 Wortliste, S. 20
    N('b1-g2-aerger', 'der', 'Ärger', '', 'B1', 'неприятности; злость, досада', 'trouble; annoyance',
      ex('Wenn du zu spät kommst, gibt es [[Ärger]] mit dem Chef.', 'Если опоздаешь, будут неприятности с начальником.', 'If you’re late, there’ll be trouble with the boss.')),
    // Goethe-Zertifikat B1 Wortliste, S. 20
    V('b1-g2-aergern', 'sich ärgern', ['ärgert sich', 'ärgerte sich', 'hat sich geärgert'], 'B1', 'злиться, досадовать', 'to be annoyed',
      ex('Ich habe mich über die unfreundliche Antwort [[geärgert]].', 'Меня разозлил нелюбезный ответ.', 'I was annoyed by the unfriendly answer.'), ['sich ärgern über + Akk.', 'sich ärgern über + accusative.']),
    // Goethe-Zertifikat B1 Wortliste, S. 24
    V('b1-g2-begegnen', 'begegnen', ['begegnet', 'begegnete', 'ist begegnet'], 'B1', 'встретить (случайно)', 'to meet, run into',
      ex('Gestern bin ich zufällig meiner alten Lehrerin [[begegnet]].', 'Вчера я случайно встретил свою бывшую учительницу.', 'Yesterday I ran into my old teacher by chance.'), ['С Dativ и с sein: Ich bin ihr begegnet.', 'Takes the dative and sein: Ich bin ihr begegnet.']),
    // Goethe-Zertifikat B1 Wortliste, S. 25
    V('b1-g2-beleidigen', 'beleidigen', ['beleidigt', 'beleidigte', 'hat beleidigt'], 'B1', 'оскорблять, обижать', 'to insult, offend',
      ex('Ich wollte dich mit dem Witz nicht [[beleidigen]].', 'Я не хотел обидеть тебя этой шуткой.', 'I didn’t mean to offend you with that joke.')),
    // Goethe-Zertifikat B1 Wortliste, S. 25
    V('b1-g2-beruhigen', 'beruhigen', ['beruhigt', 'beruhigte', 'hat beruhigt'], 'B1', 'успокаивать', 'to calm (down)',
      ex('Die Mutter konnte das weinende Kind schnell [[beruhigen]].', 'Мать быстро смогла успокоить плачущего ребёнка.', 'The mother was quickly able to calm the crying child.')),
    // Goethe-Zertifikat B1 Wortliste, S. 34
    W('b1-g2-einsam', 'adj', 'einsam', 'B1', 'одинокий', 'lonely',
      ex('Nach dem Umzug hat er sich zuerst sehr [[einsam]] gefühlt.', 'После переезда он сначала чувствовал себя очень одиноко.', 'After moving, he felt very lonely at first.')),
    // Goethe-Zertifikat B1 Wortliste, S. 36
    V('b1-g2-enttaeuschen', 'enttäuschen', ['enttäuscht', 'enttäuschte', 'hat enttäuscht'], 'B1', 'разочаровывать', 'to disappoint',
      ex('Der Film hat mich leider [[enttäuscht]].', 'Фильм меня, к сожалению, разочаровал.', 'Unfortunately the film disappointed me.')),
    // Goethe-Zertifikat B1 Wortliste, S. 37
    V('b1-g2-erinnern', 'sich erinnern', ['erinnert sich', 'erinnerte sich', 'hat sich erinnert'], 'B1', 'помнить, вспоминать', 'to remember',
      ex('[[Erinnerst]] du dich noch an unseren ersten Schultag?', 'Ты ещё помнишь наш первый школьный день?', 'Do you still remember our first day at school?'), ['sich erinnern an + Akk. Без sich: jemanden erinnern an — напоминать кому-то.', 'sich erinnern an + accusative. Without sich: jemanden erinnern an = to remind someone.']),
    // Goethe-Zertifikat B1 Wortliste, S. 37
    V('b1-g2-erschrecken', 'erschrecken', ['erschrickt', 'erschrak', 'ist erschrocken'], 'B1', 'испугаться', 'to get a fright, be startled',
      ex('Ich bin furchtbar [[erschrocken]], als die Tür zuschlug.', 'Я ужасно испугался, когда хлопнула дверь.', 'I got a terrible fright when the door slammed.'), ['«Испугать кого-то» — слабый глагол: Du hast mich erschreckt!', '“To frighten someone” is weak: Du hast mich erschreckt!']),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    W('b1-g2-frech', 'adj', 'frech', 'B1', 'дерзкий, наглый', 'cheeky, rude',
      ex('Sei nicht so [[frech]] zu deiner Oma!', 'Не дерзи бабушке!', 'Don’t be so cheeky to your grandma!')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    N('b1-g2-gefuehl', 'das', 'Gefühl', 'die Gefühle', 'B1', 'чувство, ощущение', 'feeling',
      ex('Ich habe das [[Gefühl]], dass etwas nicht stimmt.', 'У меня такое чувство, что что-то не так.', 'I have a feeling that something is wrong.')),
    // Goethe-Zertifikat B1 Wortliste, S. 45
    N('b1-g2-generation', 'die', 'Generation', 'die Generationen', 'B1', 'поколение', 'generation',
      ex('In diesem Haus leben drei [[Generationen]] zusammen.', 'В этом доме вместе живут три поколения.', 'Three generations live together in this house.')),
    // Goethe-Zertifikat B1 Wortliste, S. 53
    N('b1-g2-jugend', 'die', 'Jugend', '', 'B1', 'молодость; молодёжь', 'youth',
      ex('In meiner [[Jugend]] gab es noch kein Internet.', 'В моей молодости ещё не было интернета.', 'There was no internet in my youth.')),
    // Goethe-Zertifikat B1 Wortliste, S. 54
    N('b1-g2-kindheit', 'die', 'Kindheit', 'die Kindheiten', 'B1', 'детство', 'childhood',
      ex('Er hat seine [[Kindheit]] auf dem Land verbracht.', 'Он провёл детство в деревне.', 'He spent his childhood in the countryside.')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    W('b1-g2-klug', 'adj', 'klug', 'B1', 'умный', 'clever, smart',
      ex('Das war eine [[kluge]] Entscheidung.', 'Это было умное решение.', 'That was a clever decision.')),
    // Goethe-Zertifikat B1 Wortliste, S. 59
    N('b1-g2-laune', 'die', 'Laune', 'die Launen', 'B1', 'настроение', 'mood',
      ex('Montags hat mein Chef immer schlechte [[Laune]].', 'По понедельникам у моего начальника всегда плохое настроение.', 'My boss is always in a bad mood on Mondays.')),
    // Goethe-Zertifikat B1 Wortliste, S. 61
    V('b1-g2-luegen', 'lügen', ['lügt', 'log', 'hat gelogen'], 'B1', 'лгать, врать', 'to lie, tell lies',
      ex('Sei ehrlich, du hast doch [[gelogen]]!', 'Скажи честно, ты ведь соврал!', 'Be honest, you lied!')),
    // Goethe-Zertifikat B1 Wortliste, S. 61
    N('b1-g2-luege', 'die', 'Lüge', 'die Lügen', 'B1', 'ложь', 'lie',
      ex('Die Geschichte war von Anfang an eine [[Lüge]].', 'Эта история с самого начала была ложью.', 'The story was a lie from the start.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    N('b1-g2-mut', 'der', 'Mut', '', 'B1', 'смелость, мужество', 'courage',
      ex('Es braucht [[Mut]], vor so vielen Menschen zu sprechen.', 'Нужна смелость, чтобы говорить перед таким количеством людей.', 'It takes courage to speak in front of so many people.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    W('b1-g2-mutig', 'adj', 'mutig', 'B1', 'смелый, храбрый', 'brave, courageous',
      ex('Es war [[mutig]] von ihr, die Wahrheit zu sagen.', 'С её стороны было смело сказать правду.', 'It was brave of her to tell the truth.')),
    // Goethe-Zertifikat B1 Wortliste, S. 66
    W('b1-g2-neugierig', 'adj', 'neugierig', 'B1', 'любопытный', 'curious; nosy',
      ex('Unsere Nachbarin ist sehr [[neugierig]] und fragt nach allem.', 'Наша соседка очень любопытна и обо всём расспрашивает.', 'Our neighbour is very nosy and asks about everything.')),
    // Goethe-Zertifikat B1 Wortliste, S. 70
    W('b1-g2-peinlich', 'adj', 'peinlich', 'B1', 'неловкий, стыдный', 'embarrassing',
      ex('Es war mir [[peinlich]], dass ich seinen Namen vergessen hatte.', 'Мне было неловко, что я забыл его имя.', 'I was embarrassed that I’d forgotten his name.')),
    // Goethe-Zertifikat B1 Wortliste, S. 77
    V('b1-g2-schimpfen', 'schimpfen', ['schimpft', 'schimpfte', 'hat geschimpft'], 'B1', 'ругаться, бранить', 'to grumble, scold',
      ex('Mein Vater hat über die hohen Preise [[geschimpft]].', 'Мой отец ругался из-за высоких цен.', 'My father grumbled about the high prices.')),
    // Goethe-Zertifikat B1 Wortliste, S. 79
    V('b1-g2-schweigen', 'schweigen', ['schweigt', 'schwieg', 'hat geschwiegen'], 'B1', 'молчать', 'to be silent, say nothing',
      ex('Auf die Frage der Lehrerin haben alle [[geschwiegen]].', 'На вопрос учительницы все промолчали.', 'Everyone was silent when the teacher asked the question.')),
    // Goethe-Zertifikat B1 Wortliste, S. 81
    N('b1-g2-sorge', 'die', 'Sorge', 'die Sorgen', 'B1', 'забота, беспокойство', 'worry, concern',
      ex('Mach dir keine [[Sorgen]], wir schaffen das schon.', 'Не волнуйся, мы справимся.', 'Don’t worry, we’ll manage.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    W('b1-g2-stolz', 'adj', 'stolz', 'B1', 'гордый', 'proud',
      ex('Die Eltern sind sehr [[stolz]] auf ihre Tochter.', 'Родители очень гордятся своей дочерью.', 'The parents are very proud of their daughter.'), ['stolz auf + Akk.', 'stolz auf + accusative.']),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-streit', 'der', 'Streit', '', 'B1', 'ссора, спор', 'argument, quarrel',
      ex('Wegen des Geldes gibt es oft [[Streit]] in der Familie.', 'Из-за денег в семье часто бывают ссоры.', 'There are often arguments in the family about money.')),
    // Goethe-Zertifikat B1 Wortliste, S. 87
    N('b1-g2-traene', 'die', 'Träne', 'die Tränen', 'B1', 'слеза', 'tear',
      ex('Beim Zwiebelschneiden laufen mir immer die [[Tränen]].', 'Когда я режу лук, у меня всегда текут слёзы.', 'Tears always run down my face when I chop onions.')),
    // Goethe-Zertifikat B1 Wortliste, S. 88
    W('b1-g2-treu', 'adj', 'treu', 'B1', 'верный, преданный', 'faithful, loyal',
      ex('Er ist seinem alten Fußballverein immer [[treu]] geblieben.', 'Он всегда оставался верен своему старому футбольному клубу.', 'He has always stayed loyal to his old football club.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    V('b1-g2-ueberraschen', 'überraschen', ['überrascht', 'überraschte', 'hat überrascht'], 'B1', 'удивлять, делать сюрприз', 'to surprise',
      ex('Wir wollen Oma zum Geburtstag mit einer Reise [[überraschen]].', 'Мы хотим сделать бабушке на день рождения сюрприз — поездку.', 'We want to surprise Grandma with a trip for her birthday.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    V('b1-g2-umarmen', 'umarmen', ['umarmt', 'umarmte', 'hat umarmt'], 'B1', 'обнимать', 'to hug, embrace',
      ex('Zum Abschied hat sie mich fest [[umarmt]].', 'На прощание она крепко меня обняла.', 'She hugged me tightly when we said goodbye.')),
    // Goethe-Zertifikat B1 Wortliste, S. 94
    V('b1-g2-verzeihen', 'verzeihen', ['verzeiht', 'verzieh', 'hat verziehen'], 'B1', 'прощать', 'to forgive',
      ex('Kannst du mir noch einmal [[verzeihen]]?', 'Ты можешь простить меня ещё раз?', 'Can you forgive me one more time?'), ['С Dativ: Ich verzeihe dir.', 'Takes the dative: Ich verzeihe dir.']),
    // Goethe-Zertifikat B1 Wortliste, S. 99
    W('b1-g2-wuetend', 'adj', 'wütend', 'B1', 'разъярённый, злой', 'furious, angry',
      ex('Der Kunde war [[wütend]], weil niemand ans Telefon ging.', 'Клиент был в ярости, потому что никто не брал трубку.', 'The customer was furious because nobody answered the phone.')),
    // Goethe-Zertifikat B1 Wortliste, S. 97
    V('b1-g2-weinen', 'weinen', ['weint', 'weinte', 'hat geweint'], 'B1', 'плакать', 'to cry',
      ex('Warum [[weinst]] du? Ist etwas passiert?', 'Почему ты плачешь? Что-то случилось?', 'Why are you crying? Has something happened?')),
    // Goethe-Zertifikat B1 Wortliste, S. 93
    W('b1-g2-vernuenftig', 'adj', 'vernünftig', 'B1', 'разумный', 'sensible, reasonable',
      ex('Es ist [[vernünftig]], für den Notfall etwas Geld zu sparen.', 'Разумно откладывать немного денег на крайний случай.', 'It’s sensible to save some money for emergencies.')),
    // Goethe-Zertifikat B1 Wortliste, S. 50
    W('b1-g2-hoeflich', 'adj', 'höflich', 'B1', 'вежливый', 'polite',
      ex('Fragen Sie bitte [[höflich]], dann hilft man Ihnen gern.', 'Спрашивайте вежливо, тогда вам охотно помогут.', 'Ask politely and people will be happy to help you.')),
    // Goethe-Zertifikat B1 Wortliste, S. 35
    N('b1-g2-enkel', 'der', 'Enkel', 'die Enkel', 'B1', 'внук', 'grandson, grandchild',
      ex('Am Wochenende besuchen uns unsere [[Enkel]].', 'На выходных к нам приедут внуки.', 'Our grandchildren are visiting us at the weekend.')),
    // Goethe-Zertifikat B1 Wortliste, S. 45
    W('b1-g2-geschieden', 'adj', 'geschieden', 'B1', 'разведённый', 'divorced',
      ex('Meine Eltern sind seit zehn Jahren [[geschieden]].', 'Мои родители уже десять лет в разводе.', 'My parents have been divorced for ten years.')),
    // Goethe-Zertifikat B1 Wortliste, S. 76
    N('b1-g2-scheidung', 'die', 'Scheidung', 'die Scheidungen', 'B1', 'развод', 'divorce',
      ex('Nach der [[Scheidung]] ist er in eine kleinere Wohnung gezogen.', 'После развода он переехал в квартиру поменьше.', 'After the divorce he moved into a smaller flat.')),
    // Goethe-Zertifikat B1 Wortliste, S. 38
    N('b1-g2-erwachsene', 'der', 'Erwachsene', 'die Erwachsenen', 'B1', 'взрослый', 'adult',
      ex('Für [[Erwachsene]] kostet der Eintritt zwölf Euro.', 'Для взрослых вход стоит двенадцать евро.', 'Admission is twelve euros for adults.'), ['Склоняется как прилагательное: ein Erwachsener, die Erwachsenen.', 'Declined like an adjective: ein Erwachsener, die Erwachsenen.']),
    // Goethe-Zertifikat B1 Wortliste, S. 53
    N('b1-g2-jugendliche', 'der', 'Jugendliche', 'die Jugendlichen', 'B1', 'подросток', 'teenager, young person',
      ex('Im Park treffen sich abends viele [[Jugendliche]].', 'Вечером в парке собирается много подростков.', 'Lots of teenagers meet in the park in the evening.'), ['Склоняется как прилагательное: ein Jugendlicher, die Jugendlichen.', 'Declined like an adjective: ein Jugendlicher, die Jugendlichen.']),
    // Goethe-Zertifikat B1 Wortliste, S. 91
    N('b1-g2-verabredung', 'die', 'Verabredung', 'die Verabredungen', 'B1', 'встреча, свидание; договорённость', 'date, appointment',
      ex('Ich kann heute nicht, ich habe schon eine [[Verabredung]].', 'Сегодня я не могу, у меня уже назначена встреча.', 'I can’t today, I already have plans with someone.')),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    N('b1-g2-verhaeltnis', 'das', 'Verhältnis', 'die Verhältnisse', 'B1', 'отношение, отношения', 'relationship; relation',
      ex('Sie hat ein gutes [[Verhältnis]] zu ihren Kollegen.', 'У неё хорошие отношения с коллегами.', 'She has a good relationship with her colleagues.')),
    // Goethe-Zertifikat B1 Wortliste, S. 89
    V('b1-g2-ueberreden', 'überreden', ['überredet', 'überredete', 'hat überredet'], 'B1', 'уговаривать', 'to persuade, talk into',
      ex('Meine Freunde haben mich zu der Reise [[überredet]].', 'Друзья уговорили меня на эту поездку.', 'My friends talked me into the trip.')),
    // Goethe-Zertifikat B1 Wortliste, S. 37
    W('b1-g2-ernst', 'adj', 'ernst', 'B1', 'серьёзный', 'serious',
      ex('Das war kein Spaß, ich meine es [[ernst]].', 'Это была не шутка, я говорю серьёзно.', 'That was no joke, I mean it seriously.')),
    // Goethe-Zertifikat B1 Wortliste, S. 46
    V('b1-g2-gewoehnen', 'sich gewöhnen', ['gewöhnt sich', 'gewöhnte sich', 'hat sich gewöhnt'], 'B1', 'привыкать', 'to get used to',
      ex('An das frühe Aufstehen habe ich mich schnell [[gewöhnt]].', 'К ранним подъёмам я быстро привык.', 'I quickly got used to getting up early.'), ['sich gewöhnen an + Akk.', 'sich gewöhnen an + accusative.']),
    // Goethe-Zertifikat B1 Wortliste, S. 46
    N('b1-g2-gewohnheit', 'die', 'Gewohnheit', 'die Gewohnheiten', 'B1', 'привычка', 'habit',
      ex('Es ist eine schlechte [[Gewohnheit]], im Bett am Handy zu sein.', 'Сидеть в кровати в телефоне — плохая привычка.', 'Being on your phone in bed is a bad habit.')),
    // Goethe-Zertifikat B1 Wortliste, S. 68
    W('b1-g2-optimistisch', 'adj', 'optimistisch', 'B1', 'оптимистичный', 'optimistic',
      ex('Trotz aller Probleme bleibt sie [[optimistisch]].', 'Несмотря на все проблемы, она остаётся оптимисткой.', 'Despite all the problems, she remains optimistic.')),
    // Goethe-Zertifikat B1 Wortliste, S. 87
    W('b1-g2-tolerant', 'adj', 'tolerant', 'B1', 'терпимый, толерантный', 'tolerant',
      ex('In einer Wohngemeinschaft muss man [[tolerant]] sein.', 'В совместной квартире нужно быть терпимым.', 'You have to be tolerant in a shared flat.'))
  ]});

  GT.register({ tab: 'words', topic: 'home', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 34
    N('b1-g2-einrichtung', 'die', 'Einrichtung', 'die Einrichtungen', 'B1', 'обстановка, меблировка; учреждение', 'furnishings; institution',
      ex('Die moderne [[Einrichtung]] der Küche gefällt mir sehr.', 'Мне очень нравится современная обстановка кухни.', 'I really like the modern furnishings in the kitchen.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-stockwerk', 'das', 'Stockwerk', 'die Stockwerke', 'B1', 'этаж', 'floor, storey',
      ex('Das Haus hat fünf [[Stockwerke]], aber keinen Aufzug.', 'В доме пять этажей, но нет лифта.', 'The building has five floors but no lift.')),
    // Goethe-Zertifikat B1 Wortliste, S. 41
    N('b1-g2-flur', 'der', 'Flur', 'die Flure', 'B1', 'коридор, прихожая', 'hallway, corridor',
      ex('Die Schuhe stehen im [[Flur]] neben der Tür.', 'Обувь стоит в прихожей возле двери.', 'The shoes are in the hallway next to the door.')),
    // Goethe-Zertifikat B1 Wortliste, S. 43
    N('b1-g2-garderobe', 'die', 'Garderobe', 'die Garderoben', 'B1', 'вешалка; гардероб', 'coat rack; cloakroom',
      ex('Hängen Sie Ihren Mantel bitte an die [[Garderobe]].', 'Повесьте, пожалуйста, пальто на вешалку.', 'Please hang your coat on the coat rack.')),
    // Goethe-Zertifikat B1 Wortliste, S. 43
    N('b1-g2-gebrauchsanweisung', 'die', 'Gebrauchsanweisung', 'die Gebrauchsanweisungen', 'B1', 'инструкция по применению', 'instructions (for use)',
      ex('Lies erst die [[Gebrauchsanweisung]], bevor du das Gerät einschaltest.', 'Сначала прочитай инструкцию, а потом включай прибор.', 'Read the instructions first before you switch the device on.')),
    // Goethe-Zertifikat B1 Wortliste, S. 45
    W('b1-g2-gemuetlich', 'adj', 'gemütlich', 'B1', 'уютный', 'cosy, comfortable',
      ex('Mit den Kerzen sieht das Wohnzimmer richtig [[gemütlich]] aus.', 'Со свечами гостиная выглядит по-настоящему уютно.', 'With the candles, the living room looks really cosy.')),
    // Goethe-Zertifikat B1 Wortliste, S. 47
    N('b1-g2-grundstueck', 'das', 'Grundstück', 'die Grundstücke', 'B1', 'земельный участок', 'plot of land',
      ex('Sie haben ein [[Grundstück]] am See gekauft und wollen bauen.', 'Они купили участок у озера и хотят строиться.', 'They’ve bought a plot of land by the lake and want to build.')),
    // Goethe-Zertifikat B1 Wortliste, S. 49
    V('b1-g2-heizen', 'heizen', ['heizt', 'heizte', 'hat geheizt'], 'B1', 'топить, отапливать', 'to heat',
      ex('Im April müssen wir meistens nicht mehr [[heizen]].', 'В апреле нам обычно уже не нужно топить.', 'We usually don’t need to have the heating on in April.')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    N('b1-g2-klimaanlage', 'die', 'Klimaanlage', 'die Klimaanlagen', 'B1', 'кондиционер', 'air conditioning',
      ex('Im Büro ist die [[Klimaanlage]] schon wieder kaputt.', 'В офисе опять сломан кондиционер.', 'The air conditioning in the office is broken again.')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    V('b1-g2-kleben', 'kleben', ['klebt', 'klebte', 'hat geklebt'], 'B1', 'клеить; липнуть', 'to stick, glue',
      ex('Ich habe die Fotos in ein Album [[geklebt]].', 'Я вклеил фотографии в альбом.', 'I stuck the photos in an album.')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    V('b1-g2-klingeln', 'klingeln', ['klingelt', 'klingelte', 'hat geklingelt'], 'B1', 'звонить (в дверь, о телефоне)', 'to ring',
      ex('Hast du nicht gehört, dass es [[geklingelt]] hat?', 'Ты разве не слышал, что звонили в дверь?', 'Didn’t you hear the doorbell ring?')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    V('b1-g2-klopfen', 'klopfen', ['klopft', 'klopfte', 'hat geklopft'], 'B1', 'стучать', 'to knock',
      ex('Bitte [[klopfen]] Sie, bevor Sie eintreten.', 'Пожалуйста, стучите, прежде чем войти.', 'Please knock before you enter.')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    N('b1-g2-kiste', 'die', 'Kiste', 'die Kisten', 'B1', 'ящик, коробка', 'box, crate',
      ex('Die [[Kiste]] mit den Büchern ist viel zu schwer.', 'Коробка с книгами слишком тяжёлая.', 'The box of books is far too heavy.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-mauer', 'die', 'Mauer', 'die Mauern', 'B1', 'стена (наружная, каменная)', 'wall (of brick or stone)',
      ex('Zwischen den beiden Gärten steht eine hohe [[Mauer]].', 'Между двумя садами стоит высокая стена.', 'There’s a high wall between the two gardens.'), ['die Mauer — каменная стена снаружи; стена внутри комнаты — die Wand.', 'die Mauer is an outdoor brick or stone wall; the wall of a room is die Wand.']),
    // Goethe-Zertifikat B1 Wortliste, S. 47
    V('b1-g2-reinigen', 'reinigen', ['reinigt', 'reinigte', 'hat gereinigt'], 'B1', 'чистить', 'to clean',
      ex('Dieser Teppich muss professionell [[gereinigt]] werden.', 'Этот ковёр нужно отдать в профессиональную чистку.', 'This carpet needs to be cleaned professionally.')),
    // Goethe-Zertifikat B1 Wortliste, S. 83
    N('b1-g2-staub', 'der', 'Staub', '', 'B1', 'пыль', 'dust',
      ex('Auf dem Regal liegt schon wieder [[Staub]].', 'На полке опять лежит пыль.', 'There’s dust on the shelf again.')),
    // Goethe-Zertifikat B1 Wortliste, S. 83
    N('b1-g2-stecker', 'der', 'Stecker', 'die Stecker', 'B1', 'вилка, штекер', 'plug',
      ex('Zieh den [[Stecker]] aus der Steckdose, bevor du die Lampe reparierst.', 'Вытащи вилку из розетки, прежде чем чинить лампу.', 'Pull the plug out of the socket before you repair the lamp.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-strom', 'der', 'Strom', '', 'B1', 'электричество, ток', 'electricity',
      ex('Gestern Abend gab es zwei Stunden lang keinen [[Strom]].', 'Вчера вечером два часа не было электричества.', 'There was no electricity for two hours yesterday evening.')),
    // Goethe-Zertifikat B1 Wortliste, S. 86
    N('b1-g2-teppich', 'der', 'Teppich', 'die Teppiche', 'B1', 'ковёр', 'carpet, rug',
      ex('Der [[Teppich]] passt gut zum neuen Sofa.', 'Ковёр хорошо подходит к новому дивану.', 'The rug goes well with the new sofa.')),
    // Goethe-Zertifikat B1 Wortliste, S. 86
    N('b1-g2-terrasse', 'die', 'Terrasse', 'die Terrassen', 'B1', 'терраса', 'terrace, patio',
      ex('Im Sommer frühstücken wir auf der [[Terrasse]].', 'Летом мы завтракаем на террасе.', 'In summer we have breakfast on the terrace.')),
    // Goethe-Zertifikat B1 Wortliste, S. 97
    N('b1-g2-werkzeug', 'das', 'Werkzeug', 'die Werkzeuge', 'B1', 'инструмент', 'tool',
      ex('Ohne das richtige [[Werkzeug]] kann ich den Schrank nicht aufbauen.', 'Без нужного инструмента я не могу собрать шкаф.', 'I can’t put the wardrobe together without the right tool.')),
    // Goethe-Zertifikat B1 Wortliste, S. 48
    N('b1-g2-hammer', 'der', 'Hammer', 'die Hämmer', 'B1', 'молоток', 'hammer',
      ex('Mit [[Hammer]] und Nagel hat sie das Bild aufgehängt.', 'С помощью молотка и гвоздя она повесила картину.', 'She hung up the picture with a hammer and a nail.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    N('b1-g2-nagel', 'der', 'Nagel', 'die Nägel', 'B1', 'гвоздь; ноготь', 'nail',
      ex('Der [[Nagel]] ist zu kurz, das Bild hält nicht.', 'Гвоздь слишком короткий, картина не держится.', 'The nail is too short, the picture won’t stay up.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    N('b1-g2-nadel', 'die', 'Nadel', 'die Nadeln', 'B1', 'игла, иголка', 'needle',
      ex('Ich brauche [[Nadel]] und Faden, mein Knopf ist ab.', 'Мне нужны иголка и нитка: у меня оторвалась пуговица.', 'I need a needle and thread, my button has come off.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    V('b1-g2-naehen', 'nähen', ['näht', 'nähte', 'hat genäht'], 'B1', 'шить, зашивать', 'to sew',
      ex('Meine Tante [[näht]] ihre Kleider selbst.', 'Моя тётя сама шьёт себе платья.', 'My aunt sews her own dresses.')),
    // Goethe-Zertifikat B1 Wortliste, S. 64
    N('b1-g2-muellabfuhr', 'die', 'Müllabfuhr', '', 'B1', 'вывоз мусора', 'refuse collection',
      ex('Die [[Müllabfuhr]] kommt immer am Dienstag.', 'Мусор всегда вывозят во вторник.', 'The rubbish is always collected on Tuesdays.')),
    // Goethe-Zertifikat B1 Wortliste, S. 84
    N('b1-g2-stoerung', 'die', 'Störung', 'die Störungen', 'B1', 'неисправность, сбой; помеха', 'fault, disruption; disturbance',
      ex('Wegen einer [[Störung]] funktioniert das Internet heute nicht.', 'Из-за сбоя интернет сегодня не работает.', 'The internet isn’t working today because of a fault.')),
    // Goethe-Zertifikat B1 Wortliste, S. 82
    N('b1-g2-spiegel', 'der', 'Spiegel', 'die Spiegel', 'B1', 'зеркало', 'mirror',
      ex('Im Bad hängt ein großer [[Spiegel]].', 'В ванной висит большое зеркало.', 'There’s a big mirror in the bathroom.')),
    // Goethe-Zertifikat B1 Wortliste, S. 55
    N('b1-g2-kissen', 'das', 'Kissen', 'die Kissen', 'B1', 'подушка', 'pillow, cushion',
      ex('Ich schlafe am besten mit einem flachen [[Kissen]].', 'Лучше всего я сплю на плоской подушке.', 'I sleep best with a flat pillow.')),
    // Goethe-Zertifikat B1 Wortliste, S. 23
    V('b1-g2-basteln', 'basteln', ['bastelt', 'bastelte', 'hat gebastelt'], 'B1', 'мастерить', 'to make things by hand, do crafts',
      ex('Die Kinder [[basteln]] Sterne aus Papier.', 'Дети мастерят звёзды из бумаги.', 'The children are making stars out of paper.')),
    // Goethe-Zertifikat B1 Wortliste, S. 29
    N('b1-g2-dach', 'das', 'Dach', 'die Dächer', 'B1', 'крыша', 'roof',
      ex('Nach dem Sturm mussten wir das [[Dach]] reparieren lassen.', 'После бури нам пришлось отдать крышу в ремонт.', 'After the storm we had to have the roof repaired.')),
    // Goethe-Zertifikat B1 Wortliste, S. 79
    N('b1-g2-seife', 'die', 'Seife', 'die Seifen', 'B1', 'мыло', 'soap',
      ex('Waschen Sie sich die Hände gründlich mit [[Seife]].', 'Тщательно мойте руки с мылом.', 'Wash your hands thoroughly with soap.')),
    // Goethe-Zertifikat B1 Wortliste, S. 88
    V('b1-g2-trocknen', 'trocknen', ['trocknet', 'trocknete', 'hat / ist getrocknet'], 'B1', 'сушить; сохнуть', 'to dry',
      ex('Die Wäsche [[trocknet]] bei Sonne sehr schnell.', 'На солнце бельё сохнет очень быстро.', 'The washing dries very quickly in the sun.')),
    // Goethe-Zertifikat B1 Wortliste, S. 46
    V('b1-g2-giessen', 'gießen', ['gießt', 'goss', 'hat gegossen'], 'B1', 'поливать; лить', 'to water; to pour',
      ex('Kannst du meine Blumen [[gießen]], während ich weg bin?', 'Можешь поливать мои цветы, пока меня нет?', 'Can you water my flowers while I’m away?')),
    // Goethe-Zertifikat B1 Wortliste, S. 87
    N('b1-g2-topf', 'der', 'Topf', 'die Töpfe', 'B1', 'кастрюля; горшок', 'pot, saucepan',
      ex('Stell den [[Topf]] auf den Herd und koch das Wasser.', 'Поставь кастрюлю на плиту и вскипяти воду.', 'Put the pot on the stove and boil the water.')),
    // Goethe-Zertifikat B1 Wortliste, S. 70
    N('b1-g2-pfanne', 'die', 'Pfanne', 'die Pfannen', 'B1', 'сковорода', 'frying pan',
      ex('Das Öl muss in der [[Pfanne]] richtig heiß sein.', 'Масло на сковороде должно быть по-настоящему горячим.', 'The oil in the pan has to be really hot.')),
    // Goethe-Zertifikat B1 Wortliste, S. 54
    N('b1-g2-kerze', 'die', 'Kerze', 'die Kerzen', 'B1', 'свеча', 'candle',
      ex('Vergiss nicht, die [[Kerzen]] auszumachen.', 'Не забудь погасить свечи.', 'Don’t forget to put out the candles.')),
    // Goethe-Zertifikat B1 Wortliste, S. 73
    N('b1-g2-regal', 'das', 'Regal', 'die Regale', 'B1', 'полка, стеллаж', 'shelf, shelves',
      ex('Das [[Regal]] ist voll, ich habe keinen Platz für neue Bücher.', 'Стеллаж полон, у меня нет места для новых книг.', 'The bookcase is full, I have no room for new books.'))
  ]});

  GT.register({ tab: 'words', topic: 'food', items: [
    // Goethe-Zertifikat B1 Wortliste, S. 23
    N('b1-g2-bedarf', 'der', 'Bedarf', '', 'B1', 'потребность', 'need, requirement',
      ex('Bei [[Bedarf]] können Sie mehr Handtücher bekommen.', 'При необходимости вы можете получить дополнительные полотенца.', 'You can get more towels if needed.')),
    // Goethe-Zertifikat B1 Wortliste, S. 38
    N('b1-g2-essig', 'der', 'Essig', 'die Essige', 'B1', 'уксус', 'vinegar',
      ex('Für die Soße mische ich Öl, [[Essig]] und Senf.', 'Для соуса я смешиваю масло, уксус и горчицу.', 'For the dressing I mix oil, vinegar and mustard.')),
    // Goethe-Zertifikat B1 Wortliste, S. 40
    W('b1-g2-fett', 'adj', 'fett', 'B1', 'жирный', 'fatty, greasy',
      ex('Das Fleisch ist mir zu [[fett]].', 'Это мясо для меня слишком жирное.', 'The meat is too fatty for me.')),
    // Goethe-Zertifikat B1 Wortliste, S. 48
    W('b1-g2-haltbar', 'adj', 'haltbar', 'B1', 'нескоропортящийся, годный (до)', 'keeping well, non-perishable',
      ex('Die Milch ist noch bis Freitag [[haltbar]].', 'Молоко годно ещё до пятницы.', 'The milk will keep until Friday.')),
    // Goethe-Zertifikat B1 Wortliste, S. 61
    W('b1-g2-mager', 'adj', 'mager', 'B1', 'нежирный, постный; худой', 'lean, low-fat; thin',
      ex('Zum Braten nehme ich lieber [[mageres]] Fleisch.', 'Для жарки я предпочитаю постное мясо.', 'I prefer lean meat for frying.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-mehl', 'das', 'Mehl', '', 'B1', 'мука', 'flour',
      ex('Für den Teig brauchst du 500 Gramm [[Mehl]].', 'Для теста нужно 500 граммов муки.', 'You need 500 grams of flour for the dough.')),
    // Goethe-Zertifikat B1 Wortliste, S. 63
    V('b1-g2-mischen', 'mischen', ['mischt', 'mischte', 'hat gemischt'], 'B1', 'смешивать', 'to mix',
      ex('[[Mischen]] Sie zuerst Butter und Zucker.', 'Сначала смешайте масло и сахар.', 'First mix the butter and sugar.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    N('b1-g2-nachspeise', 'die', 'Nachspeise', 'die Nachspeisen', 'B1', 'десерт', 'dessert',
      ex('Als [[Nachspeise]] gibt es Eis mit heißen Kirschen.', 'На десерт — мороженое с горячей вишней.', 'There’s ice cream with hot cherries for dessert.')),
    // Goethe-Zertifikat B1 Wortliste, S. 70
    N('b1-g2-pilz', 'der', 'Pilz', 'die Pilze', 'B1', 'гриб', 'mushroom',
      ex('Im Herbst sammeln wir im Wald [[Pilze]].', 'Осенью мы собираем в лесу грибы.', 'In autumn we pick mushrooms in the forest.')),
    // Goethe-Zertifikat B1 Wortliste, S. 73
    W('b1-g2-reif', 'adj', 'reif', 'B1', 'зрелый, спелый', 'ripe; mature',
      ex('Die Bananen sind noch nicht [[reif]].', 'Бананы ещё не спелые.', 'The bananas aren’t ripe yet.')),
    // Goethe-Zertifikat B1 Wortliste, S. 75
    W('b1-g2-roh', 'adj', 'roh', 'B1', 'сырой (неприготовленный)', 'raw',
      ex('Karotten kann man auch [[roh]] essen.', 'Морковь можно есть и сырой.', 'You can also eat carrots raw.')),
    // Goethe-Zertifikat B1 Wortliste, S. 78
    N('b1-g2-schuessel', 'die', 'Schüssel', 'die Schüsseln', 'B1', 'миска', 'bowl',
      ex('Gib den Salat in eine große [[Schüssel]].', 'Положи салат в большую миску.', 'Put the salad in a large bowl.')),
    // Goethe-Zertifikat B1 Wortliste, S. 76
    N('b1-g2-schachtel', 'die', 'Schachtel', 'die Schachteln', 'B1', 'коробка, пачка', 'box, packet',
      ex('Er hat ihr eine [[Schachtel]] Pralinen geschenkt.', 'Он подарил ей коробку конфет.', 'He gave her a box of chocolates.')),
    // Goethe-Zertifikat B1 Wortliste, S. 88
    N('b1-g2-tuete', 'die', 'Tüte', 'die Tüten', 'B1', 'пакет, кулёк', 'bag',
      ex('Brauchen Sie eine [[Tüte]], oder haben Sie eine Tasche dabei?', 'Вам нужен пакет или у вас с собой сумка?', 'Do you need a bag, or have you brought one with you?')),
    // Goethe-Zertifikat B1 Wortliste, S. 100
    V('b1-g2-zubereiten', 'zubereiten', ['bereitet zu', 'bereitete zu', 'hat zubereitet'], 'B1', 'готовить (еду)', 'to prepare (food)',
      ex('Dieses Gericht lässt sich in zwanzig Minuten [[zubereiten]].', 'Это блюдо можно приготовить за двадцать минут.', 'This dish can be prepared in twenty minutes.')),
    // Goethe-Zertifikat B1 Wortliste, S. 60
    V('b1-g2-liefern', 'liefern', ['liefert', 'lieferte', 'hat geliefert'], 'B1', 'доставлять, поставлять', 'to deliver, supply',
      ex('Die Möbel werden nächste Woche [[geliefert]].', 'Мебель доставят на следующей неделе.', 'The furniture will be delivered next week.')),
    // Goethe-Zertifikat B1 Wortliste, S. 60
    N('b1-g2-lieferung', 'die', 'Lieferung', 'die Lieferungen', 'B1', 'доставка, поставка', 'delivery',
      ex('Die [[Lieferung]] ist ab 50 Euro kostenlos.', 'При заказе от 50 евро доставка бесплатная.', 'Delivery is free for orders over 50 euros.')),
    // Goethe-Zertifikat B1 Wortliste, S. 62
    N('b1-g2-mehrwertsteuer', 'die', 'Mehrwertsteuer', '', 'B1', 'НДС (налог на добавленную стоимость)', 'value added tax (VAT)',
      ex('Der Preis gilt inklusive [[Mehrwertsteuer]].', 'Цена указана с учётом НДС.', 'The price includes VAT.')),
    // Goethe-Zertifikat B1 Wortliste, S. 65
    N('b1-g2-muenze', 'die', 'Münze', 'die Münzen', 'B1', 'монета', 'coin',
      ex('Der Automat nimmt nur [[Münzen]], keine Scheine.', 'Автомат принимает только монеты, а не купюры.', 'The machine only takes coins, no notes.')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    N('b1-g2-geldboerse', 'die', 'Geldbörse', 'die Geldbörsen', 'B1', 'кошелёк', 'purse, wallet',
      ex('Ich habe meine [[Geldbörse]] zu Hause vergessen.', 'Я забыл кошелёк дома.', 'I left my wallet at home.')),
    // Goethe-Zertifikat B1 Wortliste, S. 57
    N('b1-g2-kredit', 'der', 'Kredit', 'die Kredite', 'B1', 'кредит', 'loan, credit',
      ex('Für das Haus haben sie einen [[Kredit]] aufgenommen.', 'На дом они взяли кредит.', 'They took out a loan for the house.')),
    // Goethe-Zertifikat B1 Wortliste, S. 57
    N('b1-g2-kreditkarte', 'die', 'Kreditkarte', 'die Kreditkarten', 'B1', 'кредитная карта', 'credit card',
      ex('Kann ich hier mit [[Kreditkarte]] bezahlen?', 'Здесь можно расплатиться кредитной картой?', 'Can I pay by credit card here?')),
    // Goethe-Zertifikat B1 Wortliste, S. 97
    N('b1-g2-werbung', 'die', 'Werbung', 'die Werbungen', 'B1', 'реклама', 'advertising, advert',
      ex('In der [[Werbung]] sieht das Essen immer besser aus.', 'В рекламе еда всегда выглядит лучше.', 'Food always looks better in advertisements.')),
    // Goethe-Zertifikat B1 Wortliste, S. 72
    N('b1-g2-prospekt', 'der', 'Prospekt', 'die Prospekte', 'B1', 'рекламная брошюра, буклет', 'brochure, leaflet',
      ex('Im [[Prospekt]] sind alle Angebote der Woche.', 'В буклете собраны все предложения недели.', 'All this week’s offers are in the leaflet.'), ['Ложный друг: по-русски «проспект» — это и широкая улица; немецкое der Prospekt — только буклет.', 'False friend: not “prospect” (die Aussicht).']),
    // Goethe-Zertifikat B1 Wortliste, S. 72
    N('b1-g2-qualitaet', 'die', 'Qualität', 'die Qualitäten', 'B1', 'качество', 'quality',
      ex('Bei Schuhen achte ich auf gute [[Qualität]].', 'Покупая обувь, я обращаю внимание на хорошее качество.', 'When buying shoes, I look for good quality.')),
    // Goethe-Zertifikat B1 Wortliste, S. 76
    N('b1-g2-schaufenster', 'das', 'Schaufenster', 'die Schaufenster', 'B1', 'витрина', 'shop window',
      ex('Das Kleid im [[Schaufenster]] ist leider schon verkauft.', 'Платье в витрине, к сожалению, уже продано.', 'The dress in the shop window has unfortunately already been sold.')),
    // Goethe-Zertifikat B1 Wortliste, S. 102
    N('b1-g2-zwiebel', 'die', 'Zwiebel', 'die Zwiebeln', 'B1', 'лук, луковица', 'onion',
      ex('Schneiden Sie die [[Zwiebeln]] in kleine Würfel.', 'Нарежьте лук мелкими кубиками.', 'Cut the onions into small cubes.')),
    // Goethe-Zertifikat B1 Wortliste, S. 85
    N('b1-g2-summe', 'die', 'Summe', 'die Summen', 'B1', 'сумма', 'sum, amount',
      ex('Die [[Summe]] steht unten auf der Rechnung.', 'Сумма указана внизу счёта.', 'The total is at the bottom of the bill.')),
    // Goethe-Zertifikat B1 Wortliste, S. 96
    N('b1-g2-ware', 'die', 'Ware', 'die Waren', 'B1', 'товар', 'goods, merchandise',
      ex('Reduzierte [[Ware]] ist vom Umtausch ausgeschlossen.', 'Уценённый товар обмену не подлежит.', 'Reduced goods cannot be exchanged.')),
    // Goethe-Zertifikat B1 Wortliste, S. 91
    W('b1-g2-vegetarisch', 'adj', 'vegetarisch', 'B1', 'вегетарианский', 'vegetarian',
      ex('Haben Sie auch [[vegetarische]] Gerichte?', 'У вас есть и вегетарианские блюда?', 'Do you also have vegetarian dishes?')),
    // Goethe-Zertifikat B1 Wortliste, S. 44
    N('b1-g2-geldautomat', 'der', 'Geldautomat', 'die Geldautomaten', 'B1', 'банкомат', 'cash machine, ATM',
      ex('Der nächste [[Geldautomat]] ist gleich um die Ecke.', 'Ближайший банкомат сразу за углом.', 'The nearest cash machine is just around the corner.'), ['n-склонение: am Geldautomaten.', 'n-declension: am Geldautomaten.']),
    // Goethe-Zertifikat B1 Wortliste, S. 76
    W('b1-g2-sauer', 'adj', 'sauer', 'B1', 'кислый; (разг.) сердитый', 'sour; (coll.) annoyed',
      [ex('Die Milch riecht schon [[sauer]].', 'Молоко уже пахнет кислым.', 'The milk already smells sour.'),
      ex('Bist du [[sauer]] auf mich?', 'Ты на меня злишься?', 'Are you angry with me?')]),
    // Goethe-Zertifikat B1 Wortliste, S. 27
    W('b1-g2-bitter', 'adj', 'bitter', 'B1', 'горький', 'bitter',
      ex('Der Kaffee ist mir zu [[bitter]].', 'Кофе для меня слишком горький.', 'The coffee is too bitter for me.')),
    // Goethe-Zertifikat B1 Wortliste, S. 22
    V('b1-g2-ausreichen', 'ausreichen', ['reicht aus', 'reichte aus', 'hat ausgereicht'], 'B1', 'хватать, быть достаточным', 'to be enough, suffice',
      ex('Glaubst du, dass das Brot für alle [[ausreicht]]?', 'Как думаешь, хлеба хватит на всех?', 'Do you think there’s enough bread for everyone?')),
    // Goethe-Zertifikat B1 Wortliste, S. 22
    V('b1-g2-auswaehlen', 'auswählen', ['wählt aus', 'wählte aus', 'hat ausgewählt'], 'B1', 'выбирать', 'to choose, select',
      ex('Sie können aus drei Menüs eines [[auswählen]].', 'Вы можете выбрать одно из трёх меню.', 'You can choose one of three set menus.')),
    // Goethe-Zertifikat B1 Wortliste, S. 22
    N('b1-g2-auswahl', 'die', 'Auswahl', '', 'B1', 'выбор, ассортимент', 'choice, selection',
      ex('Der Laden hat eine große [[Auswahl]] an Käse.', 'В магазине большой выбор сыров.', 'The shop has a large selection of cheeses.')),
    // Goethe-Zertifikat B1 Wortliste, S. 47
    W('b1-g2-gratis', 'adverb', 'gratis', 'B1', 'бесплатно', 'free (of charge)',
      ex('Zu jeder Pizza gibt es heute ein Getränk [[gratis]].', 'Сегодня к каждой пицце — напиток бесплатно.', 'Today you get a free drink with every pizza.')),
    // Goethe-Zertifikat B1 Wortliste, S. 92
    V('b1-g2-verlangen', 'verlangen', ['verlangt', 'verlangte', 'hat verlangt'], 'B1', 'требовать; просить (цену)', 'to demand; to charge',
      ex('Für die Reparatur hat er 200 Euro [[verlangt]].', 'За ремонт он запросил 200 евро.', 'He charged 200 euros for the repair.'))
  ]});
})();
