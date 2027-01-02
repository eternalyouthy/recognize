/* Long reading & listening texts with comprehension questions (German), fourth set: every B1 topic of Words that had none (11 texts, B1)
 * and five B2 texts. Same format as texts_de.js. People, places and companies are invented or generic. */
GT.registerPassages([
  {
    tab: 'words', topic: 'everyday', id: 'de-lt-rucksack', level: 'B1', kind: 'story',
    title: { de: 'Zwei schwarze Rucksäcke', ru: 'Два чёрных рюкзака', en: 'Two black backpacks' },
    sentences: [
      { t: '{{Neulich|b1-everyday-neulich}} bin ich im Zug eingeschlafen, obwohl ich nur vier Stationen fahren musste.', ru: 'На днях я уснул в поезде, хотя ехать мне было всего четыре остановки.', en: 'The other day I fell asleep on the train, although I only had four stops to go.' },
      { t: '{{Plötzlich|b1-m2-ploetzlich}} hörte ich den Namen meiner Haltestelle, nahm meinen Rucksack und sprang hinaus.', ru: 'Вдруг я услышал название своей станции, схватил рюкзак и выскочил.', en: 'Suddenly I heard the name of my stop, grabbed my backpack and jumped out.' },
      { para: true, t: 'Erst zu Hause {{bemerkte|b1-x27-bemerken}} ich, dass etwas nicht stimmte.', ru: 'Только дома я заметил, что что-то не так.', en: 'Only at home did I notice that something was wrong.' },
      { t: 'In der Tasche lagen ein Kinderbuch, eine {{Schere|b1-m3-schere}} und drei Äpfel, aber mein Laptop war weg.', ru: 'В рюкзаке лежали детская книжка, ножницы и три яблока, а моего ноутбука не было.', en: 'In the bag were a children’s book, a pair of scissors and three apples, but my laptop was gone.' },
      { t: 'Ich hatte meinen Rucksack {{verwechselt|b1-x27-verwechseln}}!', ru: 'Я перепутал рюкзак!', en: 'I had taken the wrong backpack!' },
      { t: '{{Zunächst|b1-everyday-zunaechst}} rief ich beim {{Fundbüro|b1-m3-fundbuero}} an, aber dort hatte niemand etwas abgegeben.', ru: 'Сначала я позвонил в бюро находок, но туда никто ничего не сдавал.', en: 'First I called the lost property office, but nobody had handed anything in.' },
      { t: 'Dann suchte ich {{gründlich|b1-g2-gruendlich}} in allen Fächern und fand einen {{Zettel|b1-g2-zettel}} mit einer Telefonnummer.', ru: 'Тогда я тщательно обыскал все отделения и нашёл листок с номером телефона.', en: 'Then I searched all the pockets thoroughly and found a note with a phone number.' },
      { para: true, t: 'Eine Frau meldete sich {{sofort|b1-everyday-sofort}}: „Sind Sie der Mann mit dem Laptop?“', ru: 'Женщина ответила сразу: «Это вы мужчина с ноутбуком?»', en: 'A woman answered immediately: “Are you the man with the laptop?”' },
      { t: 'Sie heißt Petra, ist Erzieherin und hatte an diesem Morgen {{beinahe|b1-g2-beinahe}} meine Präsentation im Kindergarten gezeigt.', ru: 'Её зовут Петра, она воспитательница, и тем утром она чуть не показала в детском саду мою презентацию.', en: 'Her name is Petra, she’s a nursery teacher, and that morning she had almost shown my presentation at the nursery.' },
      { t: 'Wir trafen uns eine Stunde später am Bahnhof, {{jeweils|b1-g2-jeweils}} mit dem falschen Rucksack in der Hand.', ru: 'Через час мы встретились на вокзале, каждый с чужим рюкзаком в руках.', en: 'We met at the station an hour later, each of us holding the wrong backpack.' },
      { t: '„Es war ein {{Versehen|b1-x27-versehen}}“, sagten wir beide gleichzeitig und mussten lachen.', ru: '«Это вышло случайно», — сказали мы одновременно и рассмеялись.', en: '“It was a mistake,” we both said at the same time, and had to laugh.' },
      { t: '{{Eigentlich|b1-everyday-eigentlich}} wollte ich nur schnell meine Sachen holen, aber dann haben wir zusammen einen Kaffee getrunken.', ru: 'Вообще-то я хотел просто быстро забрать вещи, но потом мы вместе выпили кофе.', en: 'I actually only wanted to get my things quickly, but then we had a coffee together.' },
      { t: 'Dabei stellte sich heraus, dass wir schon lange in derselben Straße wohnen, nur fünf Häuser auseinander.', ru: 'При этом выяснилось, что мы давно живём на одной улице, всего через пять домов друг от друга.', en: 'It turned out that we’ve been living in the same street for ages, just five houses apart.' },
      { para: true, t: '{{Inzwischen|b1-everyday-inzwischen}} hängt an meinem Rucksack ein rotes Band, damit mir das nicht noch einmal passiert.', ru: 'Теперь на моём рюкзаке висит красная лента, чтобы такого больше не случилось.', en: 'There’s now a red ribbon on my backpack so that it doesn’t happen to me again.' },
      { t: 'Petra hat ihren Rucksack {{übrigens|b1-m2-uebrigens}} {{ebenfalls|b1-g2-ebenfalls}} markiert, {{allerdings|b1-everyday-allerdings}} auch mit einem roten Band.', ru: 'Петра, кстати, тоже пометила свой рюкзак, правда, тоже красной лентой.', en: 'Petra has marked her backpack too, by the way, though also with a red ribbon.' }
    ],
    questions: [
      { q: 'Warum stieg der Mann so schnell aus?', options: ['Er wurde wach, als seine Station genannt wurde.', 'Der Zug fuhr wegen eines Problems nicht weiter.', 'Er wollte einer Frau mit ihrem Gepäck helfen.'], answer: 0, ref: 1 },
      { q: 'Woran merkte er den Fehler?', options: ['Der Rucksack war viel leichter als sonst.', 'In der Tasche waren fremde Sachen.', 'Eine Frau rief ihn zu Hause an.'], answer: 1, ref: 3 },
      { q: 'Wie fand er die Besitzerin?', options: ['über das Fundbüro am Bahnhof', 'über den Kindergarten', 'über eine Nummer im Rucksack'], answer: 2, ref: 6 },
      { q: 'Was ist am Ende lustig?', options: ['Beide haben ihre Rucksäcke gleich markiert.', 'Beide haben sich einen neuen Rucksack gekauft.', 'Petra hat den Laptop noch einmal mitgenommen.'], answer: 0, ref: 14 }
    ]
  },
  {
    tab: 'words', topic: 'people', id: 'de-lt-klassenfoto', level: 'B1', kind: 'story',
    title: { de: 'Der Junge ganz links', ru: 'Мальчик с самого края', en: 'The boy on the far left' },
    sentences: [
      { t: 'Auf meinem alten Klassenfoto steht ganz links ein Junge, der nicht lächelt.', ru: 'На моей старой школьной фотографии с самого края слева стоит мальчик, который не улыбается.', en: 'In my old class photo, on the far left, there is a boy who isn’t smiling.' },
      { t: 'Er hieß Tobias, kam mitten im Jahr zu uns und {{schwieg|b1-g2-schweigen}} fast immer.', ru: 'Его звали Тобиас, он пришёл к нам посреди года и почти всегда молчал.', en: 'His name was Tobias, he joined us in the middle of the year and hardly ever spoke.' },
      { t: 'Die anderen fanden ihn komisch, und ich war leider nicht {{mutig|b1-g2-mutig}} genug, um etwas dagegen zu sagen.', ru: 'Остальные считали его странным, а мне, к сожалению, не хватило смелости возразить.', en: 'The others thought he was strange, and unfortunately I wasn’t brave enough to speak up.' },
      { para: true, t: 'Dreißig Jahre später bin ich ihm wieder {{begegnet|b1-g2-begegnen}}, und zwar auf der {{Hochzeit|b1-people-hochzeit}} meiner Cousine.', ru: 'Тридцать лет спустя я снова встретила его, причём на свадьбе моей двоюродной сестры.', en: 'Thirty years later I came across him again, at my cousin’s wedding.' },
      { t: 'Er war der Musiker, und er hatte so viel {{Humor|b1-m3-humor}}, dass der ganze Saal lachte.', ru: 'Он был музыкантом, и у него было такое чувство юмора, что смеялся весь зал.', en: 'He was the musician, and he had such a sense of humour that the whole room was laughing.' },
      { t: 'In der Pause ging ich zu ihm und fragte, ob er sich an mich {{erinnert|b1-g2-erinnern}}.', ru: 'В перерыве я подошла к нему и спросила, помнит ли он меня.', en: 'In the break I went up to him and asked whether he remembered me.' },
      { t: '„Natürlich“, sagte er, „du hast mir einmal dein Pausenbrot gegeben.“', ru: '«Конечно, — сказал он, — ты однажды отдала мне свой бутерброд».', en: '“Of course,” he said, “you once gave me your sandwich.”' },
      { t: 'Ich hatte das völlig vergessen, und es war mir ein bisschen {{peinlich|b1-g2-peinlich}}.', ru: 'Я совершенно об этом забыла, и мне стало немного неловко.', en: 'I had completely forgotten that, and I felt a little embarrassed.' },
      { para: true, t: 'Dann erzählte er, dass seine {{Eltern|b1-people-eltern}} damals frisch {{geschieden|b1-g2-geschieden}} waren und dass er seine alten Freunde {{vermisst|b1-m2-vermissen}} hatte.', ru: 'Потом он рассказал, что его родители тогда только что развелись и что он скучал по старым друзьям.', en: 'Then he told me that his parents had just got divorced at the time and that he had missed his old friends.' },
      { t: '„Ich war nicht {{wütend|b1-g2-wuetend}} auf euch“, sagte er, „ich war einfach {{einsam|b1-g2-einsam}}.“', ru: '«Я на вас не злился, — сказал он, — мне просто было одиноко».', en: '“I wasn’t angry with you,” he said, “I was just lonely.”' },
      { t: 'Ich wollte mich entschuldigen, aber er lachte nur und spielte mein Lieblingslied.', ru: 'Я хотела извиниться, но он только рассмеялся и сыграл мою любимую песню.', en: 'I wanted to apologise, but he just laughed and played my favourite song.' },
      { para: true, t: 'Seitdem treffen wir uns einmal im Monat, und aus dem stillen Jungen ist ein {{treuer|b1-g2-treu}} Freund geworden.', ru: 'С тех пор мы встречаемся раз в месяц, и тихий мальчик стал верным другом.', en: 'We’ve met once a month ever since, and the quiet boy has become a loyal friend.' },
      { t: 'Das Foto hängt jetzt in meinem Flur.', ru: 'Фотография теперь висит у меня в коридоре.', en: 'The photo now hangs in my hall.' },
      { t: 'Meine Tochter ist {{neugierig|b1-g2-neugierig}} und fragt manchmal, wer der ernste Junge ist.', ru: 'Моя дочь любопытна и иногда спрашивает, кто этот серьёзный мальчик.', en: 'My daughter is curious and sometimes asks who the serious boy is.' },
      { t: 'Dann sage ich: „Der lustigste Mensch, den ich kenne.“', ru: 'Тогда я говорю: «Самый весёлый человек, которого я знаю».', en: 'Then I say: “The funniest person I know.”' }
    ],
    questions: [
      { q: 'Was tut der Erzählerin heute leid?', options: ['Sie hat Tobias in der Schule beleidigt.', 'Sie hat damals nichts gesagt.', 'Sie hat das Foto lange versteckt.'], answer: 1, ref: 2 },
      { q: 'Wo sahen sich die beiden wieder?', options: ['bei einem Klassentreffen', 'bei einem Konzert in der Stadt', 'bei einem Familienfest'], answer: 2, ref: 3 },
      { q: 'Woran erinnerte sich Tobias?', options: ['an etwas zu essen', 'an ein Lied aus der Schulzeit', 'an einen Streit in der Pause'], answer: 0, ref: 6 },
      { q: 'Warum war Tobias als Kind so still?', options: ['Er hatte Angst vor den Lehrern.', 'Er verstand die Sprache nicht gut.', 'Er hatte zu Hause eine schwere Zeit.'], answer: 2, ref: 8 }
    ]
  },
  {
    tab: 'words', topic: 'home', id: 'de-lt-heizung', level: 'B1', kind: 'dialogue',
    title: { de: 'Freitagabend, zwölf Grad', ru: 'Вечер пятницы, двенадцать градусов', en: 'Friday evening, twelve degrees' },
    sentences: [
      { speaker: 'Frau Berger', t: 'Guten Abend, hier ist Nadja Berger aus dem dritten {{Stockwerk|b1-g2-stockwerk}}. Entschuldigen Sie, dass ich so spät anrufe.', ru: 'Добрый вечер, это Надя Бергер с четвёртого этажа. Извините, что звоню так поздно.', en: 'Good evening, this is Nadja Berger from the third floor. Sorry for calling so late.' },
      { speaker: 'Herr Wolff', t: 'Kein Problem, dafür bin ich da. Was ist denn los?', ru: 'Ничего страшного, для этого я и есть. Что случилось?', en: 'No problem, that’s what I’m here for. What’s the matter?' },
      { speaker: 'Frau Berger', t: 'Meine {{Heizung|b1-home-heizung}} geht nicht mehr. Im Wohnzimmer sind es nur noch zwölf Grad, und ich sitze hier mit Mantel und Mütze.', ru: 'У меня перестало работать отопление. В гостиной всего двенадцать градусов, и я сижу тут в пальто и шапке.', en: 'My heating has stopped working. It’s only twelve degrees in the living room, and I’m sitting here in my coat and hat.' },
      { speaker: 'Herr Wolff', t: 'Sind alle {{Heizkörper|b1-m2-heizkoerper}} kalt oder nur einer?', ru: 'Все батареи холодные или только одна?', en: 'Are all the radiators cold or just one?' },
      { speaker: 'Frau Berger', t: 'Alle. Im Bad ist das {{Handtuch|b1-x27-handtuch}} seit gestern nicht {{getrocknet|b1-g2-trocknen}}.', ru: 'Все. В ванной полотенце со вчерашнего дня не высохло.', en: 'All of them. In the bathroom the towel hasn’t dried since yesterday.' },
      { speaker: 'Herr Wolff', t: 'Haben die Nachbarn dasselbe Problem?', ru: 'У соседей такая же проблема?', en: 'Do the neighbours have the same problem?' },
      { speaker: 'Frau Berger', t: 'Ich habe bei Familie Demir {{geklopft|b1-g2-klopfen}}. Dort ist es warm, sie haben mir sogar Tee angeboten.', ru: 'Я постучалась к семье Демир. У них тепло, они даже предложили мне чаю.', en: 'I knocked at the Demirs’. It’s warm there, they even offered me tea.' },
      { speaker: 'Herr Wolff', t: 'Dann liegt es wahrscheinlich nicht an der Anlage im {{Keller|b1-home-keller}}. Haben Sie in letzter Zeit etwas verändert?', ru: 'Тогда дело, скорее всего, не в котле в подвале. Вы в последнее время что-нибудь меняли?', en: 'Then it’s probably not the system in the cellar. Have you changed anything recently?' },
      { speaker: 'Frau Berger', t: 'Eigentlich nicht. Moment, ich habe gestern im {{Flur|b1-g2-flur}} ein {{Regal|b1-g2-regal}} aufgebaut und dort einen kleinen Hahn zugedreht, weil er im Weg war.', ru: 'Вообще-то нет. Хотя погодите, вчера я собирала в коридоре стеллаж и закрыла там маленький кран, потому что он мешал.', en: 'Not really. Wait, yesterday I put up a shelf in the hall and turned off a little tap there because it was in the way.' },
      { speaker: 'Herr Wolff', t: 'Frau Berger, das ist der Hahn für Ihre ganze {{Wohnung|b1-home-wohnung}}.', ru: 'Госпожа Бергер, это кран на всю вашу квартиру.', en: 'Ms Berger, that’s the tap for your entire flat.' },
      { speaker: 'Frau Berger', t: 'Oh nein. Und ich wollte schon dem {{Vermieter|b1-home-vermieter}} einen bösen Brief schreiben!', ru: 'О нет. А я уже хотела писать хозяину квартиры сердитое письмо!', en: 'Oh no. And I was about to write the landlord an angry letter!' },
      { speaker: 'Herr Wolff', t: 'Drehen Sie ihn langsam nach links. Hören Sie etwas?', ru: 'Медленно поверните его влево. Слышите что-нибудь?', en: 'Turn it slowly to the left. Can you hear anything?' },
      { speaker: 'Frau Berger', t: 'Ja, es rauscht in der {{Leitung|b1-m3-leitung}}. Und der erste Heizkörper wird schon warm!', ru: 'Да, в трубе зашумело. И первая батарея уже теплеет!', en: 'Yes, there’s a rushing sound in the pipe. And the first radiator is already getting warm!' },
      { speaker: 'Herr Wolff', t: 'Sehen Sie. So schnell war noch keine {{Reparatur|b1-home-reparatur}}, und ich musste nicht einmal mein {{Werkzeug|b1-g2-werkzeug}} holen.', ru: 'Вот видите. Так быстро ещё ни одного ремонта не было, и мне даже не пришлось идти за инструментами.', en: 'There you go. No repair has ever been this quick, and I didn’t even have to fetch my tools.' },
      { speaker: 'Frau Berger', t: 'Ich bringe Ihnen morgen einen Kuchen. Und das Regal stelle ich woanders hin.', ru: 'Завтра я принесу вам пирог. А стеллаж поставлю в другое место.', en: 'I’ll bring you a cake tomorrow. And I’ll put the shelf somewhere else.' }
    ],
    questions: [
      { q: 'Warum ruft Frau Berger an?', options: ['Sie friert in ihrer Wohnung.', 'Sie hat ihren Schlüssel verloren.', 'Sie hört laute Geräusche im Keller.'], answer: 0, ref: 2 },
      { q: 'Was erfährt sie bei den Nachbarn?', options: ['Dort ist auch alles kalt.', 'Dort funktioniert alles.', 'Dort ist niemand zu Hause.'], answer: 1, ref: 6 },
      { q: 'Was war der Grund für das Problem?', options: ['Die Anlage im Keller war alt.', 'Ein Heizkörper war kaputt.', 'Sie hatte selbst etwas zugedreht.'], answer: 2, ref: 8 },
      { q: 'Was hatte Frau Berger eigentlich vor?', options: ['sich beim Vermieter beschweren', 'im Keller nachsehen', 'bei den Nachbarn übernachten'], answer: 0, ref: 10 }
    ]
  },
  {
    tab: 'words', topic: 'food', id: 'de-lt-restesuppe', level: 'B1', kind: 'report',
    title: { de: 'Die Suppe, die jeden Tag anders schmeckt', ru: 'Суп, который каждый день другой на вкус', en: 'The soup that tastes different every day' },
    sentences: [
      { t: 'Wer bei „Löffel & Laib“ nach der {{Speisekarte|b1-food-speisekarte}} fragt, bekommt nur ein Lächeln.', ru: 'Кто спросит в «Löffel & Laib» меню, получит в ответ только улыбку.', en: 'Anyone who asks for the menu at “Löffel & Laib” just gets a smile.' },
      { t: 'In dem kleinen Lokal am Markt gibt es jeden Tag genau ein {{Hauptgericht|b1-m2-hauptgericht}}: Suppe.', ru: 'В маленьком заведении у рынка каждый день подают ровно одно главное блюдо — суп.', en: 'The little place by the market serves exactly one main course a day: soup.' },
      { t: 'Was hineinkommt, weiß Köchin Maren Vogt selbst erst am Morgen.', ru: 'Что в него войдёт, повар Марен Фогт и сама узнаёт только утром.', en: 'What goes into it is something the cook, Maren Vogt, only finds out herself in the morning.' },
      { para: true, t: 'Um sechs Uhr geht sie über den Markt und sammelt {{Lebensmittel|b1-food-lebensmittel}} ein, die niemand mehr kaufen will.', ru: 'В шесть утра она идёт по рынку и собирает продукты, которые никто уже не хочет покупать.', en: 'At six o’clock she walks round the market collecting food that nobody wants to buy any more.' },
      { t: 'Die Tomaten sind zu {{reif|b1-g2-reif}}, die Karotten zu krumm, und manchmal hat eine {{Zwiebel|b1-g2-zwiebel}} schon einen grünen Trieb.', ru: 'Помидоры перезрели, морковь слишком кривая, а иногда луковица уже пустила зелёный росток.', en: 'The tomatoes are too ripe, the carrots too crooked, and sometimes an onion has already sprouted.' },
      { t: '„An der {{Qualität|b1-g2-qualitaet}} ändert das nichts“, sagt Vogt, „nur am {{Schaufenster|b1-g2-schaufenster}}.“', ru: '«На качество это не влияет, — говорит Фогт, — только на витрину».', en: '“That doesn’t change the quality,” says Vogt, “only the shop window.”' },
      { t: 'Die Händler geben ihr die {{Ware|b1-g2-ware}} fast {{gratis|b1-g2-gratis}}, weil sie sie sonst wegwerfen müssten.', ru: 'Торговцы отдают ей товар почти даром, потому что иначе им пришлось бы его выбросить.', en: 'The traders give her the goods almost for free because otherwise they’d have to throw them away.' },
      { t: 'Was übrig bleibt, holt am Abend ein Bauer für seine Schweine ab.', ru: 'Что остаётся, вечером забирает фермер для своих свиней.', en: 'Whatever is left over is collected in the evening by a farmer for his pigs.' },
      { para: true, t: 'Auch beim Bezahlen ist das Lokal ungewöhnlich.', ru: 'И с оплатой здесь всё необычно.', en: 'Paying is unusual here too.' },
      { t: 'Auf dem Tisch steht eine {{Schüssel|b1-g2-schuessel}}, und jeder legt hinein, was ihm die {{Portion|b1-food-portion}} wert ist.', ru: 'На столе стоит миска, и каждый кладёт в неё столько, во сколько оценивает свою порцию.', en: 'There’s a bowl on the table, and everyone puts in what they think their portion is worth.' },
      { t: 'Studenten geben oft zwei Euro, und eine ältere Dame zahlt jeden Freitag zwanzig.', ru: 'Студенты часто дают два евро, а одна пожилая дама каждую пятницу платит двадцать.', en: 'Students often give two euros, and one elderly lady pays twenty every Friday.' },
      { t: 'Am Anfang hatte Vogt Angst, dass das Geld nicht {{ausreicht|b1-g2-ausreichen}}.', ru: 'Поначалу Фогт боялась, что денег не хватит.', en: 'At first Vogt was afraid the money wouldn’t be enough.' },
      { t: 'Heute kann sie davon die Miete und zwei Mitarbeiter bezahlen.', ru: 'Сегодня ей хватает на аренду и зарплату двум работникам.', en: 'Today it covers the rent and two employees.' },
      { para: true, t: 'Nur ein Problem hat sie noch nicht gelöst.', ru: 'Одну проблему она пока не решила.', en: 'There’s only one problem she hasn’t solved yet.' },
      { t: 'Wenn einem Gast die Suppe besonders gut {{schmeckt|b1-food-schmecken}}, fragt er nach dem Rezept, und dann muss sie sagen: „Die gibt es leider nie wieder.“', ru: 'Когда суп особенно нравится гостю, он просит рецепт, и ей приходится отвечать: «К сожалению, такого больше никогда не будет».', en: 'When a guest particularly likes the soup, they ask for the recipe, and then she has to say: “I’m afraid you’ll never get it again.”' }
    ],
    questions: [
      { q: 'Was ist in dem Lokal besonders?', options: ['Es gibt täglich nur ein Gericht.', 'Es ist nur morgens geöffnet.', 'Die Gäste kochen dort selbst.'], answer: 0, ref: 1 },
      { q: 'Woher kommen die Zutaten?', options: ['aus dem eigenen Garten', 'von einem großen Supermarkt', 'von den Ständen auf dem Markt'], answer: 2, ref: 3 },
      { q: 'Wie viel kostet eine Portion?', options: ['genau zwei Euro', 'so viel, wie der Gast geben möchte', 'für Studenten weniger als für andere'], answer: 1, ref: 9 },
      { q: 'Warum kann Maren Vogt kein Rezept geben?', options: ['Sie möchte es geheim halten.', 'Sie hat keine Zeit, es aufzuschreiben.', 'Die Suppe ist jeden Tag eine andere.'], answer: 2, ref: 14 }
    ]
  },
  {
    tab: 'words', topic: 'health', id: 'de-lt-leiter', level: 'B1', kind: 'story',
    title: { de: 'Nur kurz auf die Leiter', ru: 'Только на минутку на стремянку', en: 'Just a minute on the ladder' },
    sentences: [
      { t: 'Mein Vater ist 71 und sagt gern, dass er noch nie in einer {{Klinik|b1-health-klinik}} war.', ru: 'Моему отцу 71 год, и он любит говорить, что ни разу не лежал в больнице.', en: 'My father is 71 and likes to say that he’s never been in hospital.' },
      { t: 'Seit dem letzten Samstag stimmt das nicht mehr.', ru: 'С прошлой субботы это уже не так.', en: 'Since last Saturday that’s no longer true.' },
      { t: 'Er wollte „nur kurz“ eine Lampe wechseln, stieg auf die Leiter und {{stürzte|b1-health-stuerzen}}.', ru: 'Он хотел «на минутку» поменять лампочку, залез на стремянку и упал.', en: 'He wanted to change a bulb, “just for a minute”, climbed the ladder and fell.' },
      { para: true, t: 'Als ich ins Zimmer kam, saß er auf dem Boden und hielt sich die Hand.', ru: 'Когда я вошла в комнату, он сидел на полу и держался за руку.', en: 'When I came into the room, he was sitting on the floor holding his hand.' },
      { t: '„Gib mir ein {{Pflaster|b1-health-pflaster}}“, sagte er, „es ist nichts.“', ru: '«Дай мне пластырь, — сказал он, — ничего страшного».', en: '“Give me a plaster,” he said, “it’s nothing.”' },
      { t: 'Aber die {{Wunde|b1-health-wunde}} {{blutete|b1-health-bluten}} stark, und sein Handgelenk wurde immer dicker.', ru: 'Но рана сильно кровоточила, а запястье всё больше опухало.', en: 'But the wound was bleeding heavily, and his wrist was getting more and more swollen.' },
      { t: 'Einen {{Krankenwagen|b1-health-krankenwagen}} wollte er auf keinen Fall, also fuhr ich ihn selbst in die {{Notaufnahme|b1-health-notaufnahme}}.', ru: 'Скорую он ни в коем случае не хотел, поэтому я сама отвезла его в травмпункт.', en: 'He absolutely refused an ambulance, so I drove him to A&E myself.' },
      { para: true, t: 'Im {{Wartezimmer|b1-m2-wartezimmer}} saßen schon zwanzig Leute, und wir warteten fast drei Stunden.', ru: 'В зале ожидания уже сидело человек двадцать, и мы прождали почти три часа.', en: 'There were already twenty people in the waiting room, and we waited almost three hours.' },
      { t: 'Mein Vater schimpfte, bis ein kleines Mädchen ihm seinen Stoffhasen gab.', ru: 'Отец ворчал, пока маленькая девочка не дала ему своего плюшевого зайца.', en: 'My father grumbled until a little girl gave him her toy rabbit.' },
      { t: '„Der hilft gegen Schmerzen“, erklärte sie.', ru: '«Он помогает от боли», — объяснила она.', en: '“He helps with pain,” she explained.' },
      { t: 'Danach sagte er kein böses Wort mehr.', ru: 'После этого он больше не сказал ни одного сердитого слова.', en: 'After that he didn’t say another cross word.' },
      { para: true, t: 'Die Ärztin machte ein Röntgenbild und kam mit dem {{Ergebnis|b1-health-ergebnis}} zurück: Die Hand war gebrochen, aber er brauchte keine {{Operation|b1-health-operation}}.', ru: 'Врач сделала рентген и вернулась с результатом: рука сломана, но операция не нужна.', en: 'The doctor took an X-ray and came back with the result: the hand was broken, but he didn’t need an operation.' },
      { t: 'Er bekam einen Gips, eine {{Spritze|b1-health-spritze}} und ein {{Rezept|b1-health-rezept}} für {{Tabletten|b1-health-tablette}}.', ru: 'Ему наложили гипс, сделали укол и выписали рецепт на таблетки.', en: 'He got a plaster cast, an injection and a prescription for tablets.' },
      { t: 'Zu Hause wollte er die Lampe sofort mit der linken Hand fertig machen, aber diesmal war ich schneller und trug die Leiter weg.', ru: 'Дома он сразу хотел доделать лампу левой рукой, но на этот раз я оказалась быстрее и унесла стремянку.', en: 'Back home he wanted to finish the lamp with his left hand straight away, but this time I was quicker and carried the ladder off.' },
      { t: 'Die Leiter steht jetzt bei mir im Keller.', ru: 'Стремянка теперь стоит у меня в подвале.', en: 'The ladder is now in my cellar.' },
      { t: 'Gestern hat er angerufen und gefragt, ob ich sie ihm zurückbringe, „nur kurz“.', ru: 'Вчера он позвонил и спросил, не верну ли я её, «на минутку».', en: 'Yesterday he rang and asked whether I’d bring it back, “just for a minute”.' }
    ],
    questions: [
      { q: 'Was wollte der Vater machen?', options: ['das Fenster putzen', 'eine Lampe austauschen', 'etwas aus dem Regal holen'], answer: 1, ref: 2 },
      { q: 'Wie kamen sie ins Krankenhaus?', options: ['mit dem Auto der Tochter', 'mit dem Krankenwagen', 'mit dem Taxi'], answer: 0, ref: 6 },
      { q: 'Was veränderte die Laune des Vaters?', options: ['Die Ärztin kam früher als erwartet.', 'Er bekam endlich ein Schmerzmittel.', 'Ein Kind war nett zu ihm.'], answer: 2, ref: 8 },
      { q: 'Was stellte die Ärztin fest?', options: ['Er muss operiert werden.', 'Ein Knochen ist gebrochen.', 'Die Hand ist nur leicht verletzt.'], answer: 1, ref: 11 },
      { q: 'Was zeigt der letzte Satz?', options: ['Der Vater hat nichts daraus gelernt.', 'Der Vater braucht dringend Hilfe im Haushalt.', 'Der Vater möchte die Leiter verkaufen.'], answer: 0, ref: 15 }
    ]
  },
  {
    tab: 'words', topic: 'body', id: 'de-lt-treppe', level: 'B1', kind: 'report',
    title: { de: 'Sechs Stockwerke gegen die Müdigkeit', ru: 'Шесть этажей против усталости', en: 'Six floors against tiredness' },
    sentences: [
      { t: 'Im Bürohaus an der Hafenstraße war der Aufzug vier Wochen lang kaputt.', ru: 'В офисном здании на Хафенштрассе четыре недели не работал лифт.', en: 'In the office building on Hafenstraße the lift was broken for four weeks.' },
      { t: 'Am ersten Tag kam Jens Albrecht aus dem sechsten Stock völlig {{erschöpft|b1-health-erschoepft}} an seinen Schreibtisch.', ru: 'В первый день Йенс Альбрехт с седьмого этажа добрался до своего стола совершенно без сил.', en: 'On the first day, Jens Albrecht from the sixth floor arrived at his desk completely exhausted.' },
      { t: '„Ich habe so {{geschwitzt|b1-health-schwitzen}}, dass ich ein zweites Hemd gebraucht hätte“, erzählt er.', ru: '«Я так вспотел, что впору было менять рубашку», — рассказывает он.', en: '“I was sweating so much I could have done with a second shirt,” he says.' },
      { t: 'Seine Kollegin Aylin hatte nach drei Tagen so starken Muskelkater, dass sie rückwärts die Treppe hinunterging.', ru: 'У его коллеги Айлин через три дня так болели мышцы, что она спускалась по лестнице спиной вперёд.', en: 'After three days his colleague Aylin’s muscles were so sore that she went down the stairs backwards.' },
      { para: true, t: 'Nach zwei Wochen passierte aber etwas, womit niemand gerechnet hatte.', ru: 'Но через две недели случилось то, чего никто не ожидал.', en: 'After two weeks, however, something happened that nobody had expected.' },
      { t: 'Die meisten fühlten sich am Nachmittag {{wacher|b1-g2-wach}} und tranken weniger Kaffee.', ru: 'Большинство после обеда чувствовало себя бодрее и пило меньше кофе.', en: 'Most people felt more awake in the afternoon and drank less coffee.' },
      { t: 'Jens schlief besser, und sein {{Knie|b1-g2-knie}}, das früher oft {{wehtat|b1-g2-wehtun}}, machte keine Probleme mehr.', ru: 'Йенс стал лучше спать, а колено, которое раньше часто болело, больше его не беспокоило.', en: 'Jens slept better, and his knee, which used to hurt a lot, no longer gave him trouble.' },
      { t: 'Einige trafen auf der Treppe sogar Kollegen, mit denen sie vorher noch nie gesprochen hatten.', ru: 'Некоторые даже встречали на лестнице коллег, с которыми раньше ни разу не разговаривали.', en: 'Some even met colleagues on the stairs whom they had never spoken to before.' },
      { para: true, t: '„Der {{Körper|b1-health-koerper}} gewöhnt sich schnell an {{Bewegung|b1-g2-bewegung}}“, sagt die Betriebsärztin Dr. Roth.', ru: '«Тело быстро привыкает к движению», — говорит врач предприятия доктор Рот.', en: '“The body quickly gets used to exercise,” says the company doctor, Dr Roth.' },
      { t: 'Wer lange sitzt, belastet nach ihren Worten nicht nur den Rücken, sondern auch das {{Herz|b1-health-herz}}.', ru: 'По её словам, тот, кто долго сидит, нагружает не только спину, но и сердце.', en: 'In her words, people who sit for a long time strain not only their back but also their heart.' },
      { t: 'Sie warnt allerdings davor, es zu übertreiben: Wer {{Fieber|b1-m2-fieber}} oder eine starke {{Erkältung|b1-health-erkaeltung}} hat, soll sich {{ausruhen|b1-health-ausruhen}}.', ru: 'Однако она предостерегает от крайностей: при температуре или сильной простуде нужно отдыхать.', en: 'She does warn against overdoing it, though: anyone with a temperature or a bad cold should rest.' },
      { t: 'Und wer schlecht Luft bekommt oder wem {{schwindelig|b1-x27-schwindelig}} wird, soll eine Pause machen.', ru: 'А если трудно дышать или кружится голова, надо сделать паузу.', en: 'And anyone who has trouble breathing or feels dizzy should take a break.' },
      { para: true, t: 'Seit Montag fährt der Aufzug wieder.', ru: 'С понедельника лифт снова ездит.', en: 'The lift has been running again since Monday.' },
      { t: 'Jens hat ihn einmal benutzt, weil er eine schwere Kiste tragen musste.', ru: 'Йенс воспользовался им один раз, потому что нёс тяжёлую коробку.', en: 'Jens has used it once, because he had a heavy box to carry.' },
      { t: 'Sonst trifft man ihn weiter auf der Treppe, und dort ist es inzwischen ziemlich voll.', ru: 'А так его по-прежнему можно встретить на лестнице, и там теперь довольно тесно.', en: 'Otherwise you’ll still meet him on the stairs, and these days it’s quite crowded there.' }
    ],
    questions: [
      { q: 'Was war am Anfang das Problem?', options: ['Die Treppe war für alle sehr anstrengend.', 'Die Mitarbeiter kamen ständig zu spät.', 'Viele Kollegen wurden krank.'], answer: 0, ref: 1 },
      { q: 'Was änderte sich nach zwei Wochen?', options: ['Die Leute machten längere Pausen.', 'Die Leute waren weniger müde.', 'Die Leute arbeiteten lieber zu Hause.'], answer: 1, ref: 5 },
      { q: 'Was rät Dr. Roth?', options: ['auch mit Fieber weiter Treppen zu steigen', 'jeden Tag Sport im Büro zu machen', 'bei Krankheit eine Pause zu machen'], answer: 2, ref: 10 },
      { q: 'Was macht Jens heute?', options: ['Er nimmt meistens die Treppe.', 'Er fährt wieder jeden Tag Aufzug.', 'Er trägt Kisten für die Kollegen.'], answer: 0, ref: 14 }
    ]
  },
  {
    tab: 'words', topic: 'work', id: 'de-lt-fahrradwerkstatt', level: 'B1', kind: 'interview',
    title: { de: 'Mit 38 noch einmal Lehrling', ru: 'В 38 снова ученица', en: 'An apprentice again at 38' },
    sentences: [
      { speaker: 'Reporterin', t: 'Frau Seidel, Sie waren zwölf Jahre in der {{Verwaltung|b1-g2-verwaltung}} einer Versicherung. Heute reparieren Sie Fahrräder. Wie kam das?', ru: 'Госпожа Зайдель, вы двенадцать лет работали в администрации страховой компании. А сегодня чините велосипеды. Как так вышло?', en: 'Ms Seidel, you spent twelve years in an insurance company’s administration. Today you repair bicycles. How did that happen?' },
      { speaker: 'Frau Seidel', t: 'Durch eine kaputte Kette. Ich stand am Straßenrand, habe sie selbst wieder hingekriegt und war den ganzen Tag glücklich.', ru: 'Из-за порванной цепи. Я стояла на обочине, сама её починила и весь день была счастлива.', en: 'Because of a broken chain. I was standing at the roadside, fixed it myself and was happy all day.' },
      { speaker: 'Reporterin', t: 'Und dann haben Sie {{gekündigt|b1-work-kuendigen}}?', ru: 'И тогда вы уволились?', en: 'And then you handed in your notice?' },
      { speaker: 'Frau Seidel', t: 'Nicht sofort. Ich habe zuerst samstags als {{Aushilfe|b1-g2-aushilfe}} in einer {{Werkstatt|b1-m3-werkstatt}} gearbeitet. Nach einem halben Jahr bot mir der Chef einen {{Vertrag|b1-work-vertrag}} an.', ru: 'Не сразу. Сначала я по субботам подрабатывала в мастерской. Через полгода начальник предложил мне договор.', en: 'Not straight away. First I worked Saturdays as a temp in a workshop. After six months the boss offered me a contract.' },
      { speaker: 'Reporterin', t: 'Was haben Ihre {{Kollegen|b1-work-kollege}} im Büro gesagt?', ru: 'Что сказали ваши коллеги в офисе?', en: 'What did your colleagues at the office say?' },
      { speaker: 'Frau Seidel', t: 'Die meisten hielten es für einen Scherz. Meine Mutter hat gefragt, ob ich krank bin.', ru: 'Большинство решило, что это шутка. Мама спросила, не заболела ли я.', en: 'Most of them thought it was a joke. My mother asked whether I was ill.' },
      { speaker: 'Reporterin', t: '{{Verdienen|b1-x27-verdienen}} Sie jetzt weniger?', ru: 'Вы теперь зарабатываете меньше?', en: 'Do you earn less now?' },
      { speaker: 'Frau Seidel', t: 'Ja, ungefähr ein Drittel weniger. Ich habe vorher genau gerechnet und mein Auto verkauft. Das brauche ich sowieso nicht mehr.', ru: 'Да, примерно на треть. Я заранее всё точно посчитала и продала машину. Она мне всё равно больше не нужна.', en: 'Yes, about a third less. I did the sums carefully beforehand and sold my car. I don’t need it any more anyway.' },
      { speaker: 'Reporterin', t: 'Was war am Anfang schwierig?', ru: 'Что было трудно вначале?', en: 'What was difficult at first?' },
      { speaker: 'Frau Seidel', t: 'Dass alle {{Lehrlinge|b1-g2-lehrling}} jünger waren als ich und trotzdem mehr wussten. Ein Neunzehnjähriger hat mir gezeigt, wie man eine Bremse einstellt.', ru: 'Что все ученики были моложе меня и при этом знали больше. Девятнадцатилетний парень показывал мне, как настраивать тормоз.', en: 'That all the apprentices were younger than me and still knew more. A nineteen-year-old showed me how to adjust a brake.' },
      { speaker: 'Reporterin', t: 'Ist die Arbeit nicht sehr {{anstrengend|b1-x27-anstrengend}}?', ru: 'А работа не очень тяжёлая?', en: 'Isn’t the work very tiring?' },
      { speaker: 'Frau Seidel', t: 'Körperlich schon. Aber um sechs ist {{Feierabend|b1-work-feierabend}}, und dann denke ich nicht mehr an die Arbeit. Im Büro habe ich nachts von Tabellen geträumt.', ru: 'Физически да. Но в шесть рабочий день кончается, и больше я о работе не думаю. А когда работала в офисе, мне по ночам снились таблицы.', en: 'Physically, yes. But at six I’m done for the day, and then I stop thinking about work. When I was at the office I used to dream about spreadsheets.' },
      { speaker: 'Reporterin', t: 'Was raten Sie Leuten, die auch wechseln möchten?', ru: 'Что вы посоветуете тем, кто тоже хочет сменить профессию?', en: 'What’s your advice to people who would like to make a change too?' },
      { speaker: 'Frau Seidel', t: 'Erst ausprobieren, dann entscheiden. Und einen {{Kunden|b1-work-kunde}} finden, der sich so freut wie der Junge gestern, als sein Rad wieder fuhr.', ru: 'Сначала попробовать, потом решать. И найти клиента, который обрадуется так, как вчера мальчик, когда его велосипед снова поехал.', en: 'Try it out first, then decide. And find a customer who’s as happy as the boy was yesterday when his bike worked again.' }
    ],
    questions: [
      { q: 'Wie fing der Wechsel an?', options: ['Frau Seidel verlor ihre Stelle im Büro.', 'Frau Seidel reparierte unterwegs ihr Rad.', 'Ein Freund bot ihr eine Stelle an.'], answer: 1, ref: 1 },
      { q: 'Was machte sie, bevor sie kündigte?', options: ['Sie besuchte eine Schule.', 'Sie machte lange Urlaub.', 'Sie half am Wochenende aus.'], answer: 2, ref: 3 },
      { q: 'Wie kommt sie mit weniger Geld zurecht?', options: ['Sie hat kein Auto mehr.', 'Sie arbeitet zusätzlich im Büro.', 'Ihre Mutter unterstützt sie.'], answer: 0, ref: 7 },
      { q: 'Was gefällt ihr heute besser?', options: ['Sie hat mehr Urlaub als früher.', 'Sie kann nach der Arbeit abschalten.', 'Sie verdient am Wochenende mehr.'], answer: 1, ref: 11 }
    ]
  },
  {
    tab: 'words', topic: 'authorities', id: 'de-lt-stempel', level: 'B1', kind: 'dialogue',
    title: { de: 'Ein Stempel fehlt', ru: 'Не хватает одной печати', en: 'One stamp missing' },
    sentences: [
      { speaker: 'Herr Costa', t: 'Guten Morgen. Ich habe um halb neun einen {{Termin|b1-authorities-termin}}, mein Name ist Daniel Costa.', ru: 'Доброе утро. У меня запись на половину девятого, меня зовут Даниэль Коста.', en: 'Good morning. I have an appointment at half past eight, my name is Daniel Costa.' },
      { speaker: 'Frau Kern', t: 'Guten Morgen, Herr Costa. Sie möchten Ihren neuen {{Wohnsitz|b1-auth-wohnsitz}} anmelden, richtig?', ru: 'Доброе утро, господин Коста. Вы хотите зарегистрироваться по новому адресу, верно?', en: 'Good morning, Mr Costa. You’d like to register your new address, is that right?' },
      { speaker: 'Herr Costa', t: 'Genau. Ich bin vor zehn Tagen umgezogen. Hier sind meine {{Unterlagen|b1-authorities-unterlagen}}: der Ausweis, der Mietvertrag und das {{Formular|b1-authorities-formular}}.', ru: 'Именно. Я переехал десять дней назад. Вот мои документы: удостоверение, договор аренды и бланк.', en: 'Exactly. I moved ten days ago. Here are my documents: my ID, the rental contract and the form.' },
      { speaker: 'Frau Kern', t: 'Danke. Sie haben alles sehr ordentlich {{ausgefüllt|b1-authorities-ausfuellen}}. Und wo ist die {{Bestätigung|b1-g2-bestaetigung}} von Ihrem Vermieter?', ru: 'Спасибо. Вы всё очень аккуратно заполнили. А где подтверждение от вашего арендодателя?', en: 'Thank you. You’ve filled everything in very neatly. And where is the confirmation from your landlord?' },
      { speaker: 'Herr Costa', t: 'Ich dachte, der Mietvertrag reicht?', ru: 'Я думал, договора аренды достаточно?', en: 'I thought the rental contract was enough?' },
      { speaker: 'Frau Kern', t: 'Leider nicht. Der Vertrag zeigt nur, dass Sie dort wohnen dürfen. Der Vermieter muss {{bestätigen|b1-auth-bestaetigen}}, dass Sie auch wirklich da wohnen.', ru: 'К сожалению, нет. Договор показывает только, что вы имеете право там жить. Хозяин должен подтвердить, что вы действительно там живёте.', en: 'I’m afraid not. The contract only shows that you’re allowed to live there. The landlord has to confirm that you actually live there.' },
      { speaker: 'Herr Costa', t: 'Und wenn ich ohne dieses Papier wieder gehe? Bekomme ich dann eine {{Strafe|b1-g2-strafe}}?', ru: 'А если я уйду без этой бумаги? Мне выпишут штраф?', en: 'And if I leave without this paper? Will I get a fine?' },
      { speaker: 'Frau Kern', t: 'Sie haben nach dem Umzug zwei Wochen Zeit, also noch vier Tage. Keine Sorge.', ru: 'После переезда у вас есть две недели, то есть ещё четыре дня. Не волнуйтесь.', en: 'You have two weeks after moving, so four more days. Don’t worry.' },
      { speaker: 'Herr Costa', t: 'Mein Vermieter ist aber gerade auf einer Insel und geht nie ans Telefon.', ru: 'Но мой хозяин сейчас на каком-то острове и никогда не берёт трубку.', en: 'But my landlord is on an island at the moment and never answers the phone.' },
      { speaker: 'Frau Kern', t: 'Schreiben Sie ihm eine Mail. Ein Foto mit seiner Unterschrift genügt uns, das Original brauchen wir nicht.', ru: 'Напишите ему письмо. Нам хватит фотографии с его подписью, оригинал не нужен.', en: 'Send him an email. A photo with his signature is enough for us, we don’t need the original.' },
      { speaker: 'Herr Costa', t: 'Moment, ich habe ihm schon geschrieben, während wir reden. Er antwortet! Mit einem Foto vom Strand.', ru: 'Секунду, я написал ему, пока мы говорим. Отвечает! С фотографией пляжа.', en: 'One moment, I’ve just written to him while we were talking. He’s replying! With a photo of the beach.' },
      { speaker: 'Frau Kern', t: 'Schön, aber auf dem Foto sehe ich keine Unterschrift.', ru: 'Красиво, но подписи на фотографии я не вижу.', en: 'Lovely, but I can’t see a signature in the photo.' },
      { speaker: 'Herr Costa', t: 'Jetzt kommt das zweite Bild. Er hat auf einer Serviette unterschrieben.', ru: 'А вот и второй снимок. Он расписался на салфетке.', en: 'Here comes the second picture. He’s signed on a napkin.' },
      { speaker: 'Frau Kern', t: 'Name, Adresse, Datum, Unterschrift. Herr Costa, das ist die erste Serviette, die ich in zwanzig Jahren {{genehmige|b1-g2-genehmigen}}.', ru: 'Имя, адрес, дата, подпись. Господин Коста, это первая салфетка, которую я утверждаю за двадцать лет.', en: 'Name, address, date, signature. Mr Costa, that’s the first napkin I’ve approved in twenty years.' },
      { speaker: 'Herr Costa', t: 'Und was ist mit der {{Gebühr|b1-authorities-gebuehr}}?', ru: 'А что с оплатой?', en: 'And what about the fee?' },
      { speaker: 'Frau Kern', t: 'Die Anmeldung kostet nichts. Hier ist Ihre {{Bescheinigung|b1-auth-bescheinigung}} mit {{Stempel|b1-g2-stempel}}. Willkommen in der Stadt!', ru: 'Регистрация бесплатная. Вот ваша справка с печатью. Добро пожаловать в город!', en: 'Registration is free. Here is your certificate with the stamp. Welcome to the city!' }
    ],
    questions: [
      { q: 'Warum ist Herr Costa bei der Behörde?', options: ['Er möchte seinen Ausweis verlängern.', 'Er hat eine neue Adresse.', 'Er muss eine Strafe bezahlen.'], answer: 1, ref: 2 },
      { q: 'Was fehlt ihm?', options: ['ein Papier vom Vermieter', 'eine Kopie vom Mietvertrag', 'ein neues Formular'], answer: 0, ref: 3 },
      { q: 'Wie viel Zeit hat er noch?', options: ['zwei Wochen', 'zehn Tage', 'weniger als eine Woche'], answer: 2, ref: 7 },
      { q: 'Wie wird das Problem gelöst?', options: ['Der Vermieter kommt selbst vorbei.', 'Der Vermieter schickt ein Bild.', 'Frau Kern ruft den Vermieter an.'], answer: 1, ref: 12 },
      { q: 'Was muss Herr Costa bezahlen?', options: ['gar nichts', 'eine kleine Gebühr', 'erst später etwas'], answer: 0, ref: 15 }
    ]
  },
  {
    tab: 'words', topic: 'travel', id: 'de-lt-endstation', level: 'B1', kind: 'story',
    title: { de: 'Endstation Meer', ru: 'Конечная — море', en: 'Last stop: the sea' },
    sentences: [
      { t: 'Eigentlich wollte ich nur nach Hannover, zu einer Besprechung um zehn.', ru: 'Вообще-то мне нужно было всего лишь в Ганновер, на совещание в десять.', en: 'I was really only going to Hanover, for a meeting at ten.' },
      { t: 'Mein Wecker hatte um vier geklingelt, und im Zug war es warm und ruhig.', ru: 'Будильник прозвенел в четыре, а в поезде было тепло и тихо.', en: 'My alarm had gone off at four, and it was warm and quiet on the train.' },
      { t: 'Das Letzte, was ich hörte, war eine {{Durchsage|b1-travel-durchsage}} über zehn Minuten {{Verspätung|b1-travel-verspaetung}}.', ru: 'Последнее, что я услышала, было объявление об опоздании на десять минут.', en: 'The last thing I heard was an announcement about a ten-minute delay.' },
      { para: true, t: 'Als ich aufwachte, war der Wagen leer, und der {{Schaffner|b1-m2-schaffner}} stand vor mir.', ru: 'Когда я проснулась, вагон был пуст, а передо мной стоял проводник.', en: 'When I woke up, the carriage was empty and the conductor was standing in front of me.' },
      { t: '„Sie müssen hier aussteigen“, sagte er freundlich, „weiter geht es nur mit der {{Fähre|b1-m3-faehre}}.“', ru: '«Вам нужно здесь выходить, — сказал он приветливо, — дальше только на пароме».', en: '“You have to get off here,” he said kindly, “from here on there’s only the ferry.”' },
      { t: 'Ich war über zweihundert Kilometer zu weit gefahren und stand plötzlich an der {{Küste|b1-g2-kueste}}.', ru: 'Я проехала лишних двести с лишним километров и вдруг оказалась на побережье.', en: 'I had gone more than two hundred kilometres too far and was suddenly standing on the coast.' },
      { t: 'Zuerst war ich wütend auf mich selbst.', ru: 'Сначала я злилась на саму себя.', en: 'At first I was angry with myself.' },
      { t: 'Der nächste Zug zurück fuhr erst in drei Stunden, und mein Telefon hatte fast keinen Strom mehr.', ru: 'Следующий поезд обратно шёл только через три часа, а телефон почти разрядился.', en: 'The next train back wasn’t for three hours, and my phone was almost dead.' },
      { para: true, t: 'Ich rief meinen Chef an und sagte die Wahrheit, weil mir nichts Besseres einfiel.', ru: 'Я позвонила начальнику и сказала правду, потому что ничего лучше не придумала.', en: 'I rang my boss and told him the truth because I couldn’t think of anything better.' },
      { t: 'Er lachte so laut, dass sich am {{Bahnsteig|b1-travel-bahnsteig}} eine Frau umdrehte.', ru: 'Он так громко рассмеялся, что на платформе обернулась какая-то женщина.', en: 'He laughed so loudly that a woman on the platform turned round.' },
      { t: '„Dann machen Sie ein Foto vom {{Hafen|b1-g2-hafen}}“, sagte er, „die Besprechung verschieben wir auf morgen.“', ru: '«Тогда сфотографируйте порт, — сказал он, — совещание перенесём на завтра».', en: '“Then take a photo of the harbour,” he said, “we’ll move the meeting to tomorrow.”' },
      { t: 'Also kaufte ich ein Fischbrötchen, zog die Schuhe aus und ging am {{Ufer|b1-g2-ufer}} entlang.', ru: 'Так что я купила булочку с рыбой, сняла туфли и пошла вдоль берега.', en: 'So I bought a fish roll, took off my shoes and walked along the shore.' },
      { t: 'Es war März, das Wasser war eiskalt, und die {{Aussicht|b1-g2-aussicht}} war wunderbar.', ru: 'Был март, вода ледяная, а вид чудесный.', en: 'It was March, the water was ice-cold, and the view was wonderful.' },
      { para: true, t: 'Auf der {{Rückfahrt|b1-travel-rueckfahrt}} bin ich wach geblieben, aus Angst, sonst in den Alpen zu landen.', ru: 'На обратном пути я не спала: боялась, что иначе окажусь в Альпах.', en: 'On the way back I stayed awake, for fear of ending up in the Alps.' },
      { t: 'Seitdem fahre ich einmal im Jahr an dieselbe Stelle, aber mit {{Fahrkarte|b1-travel-fahrkarte}} und mit Absicht.', ru: 'С тех пор раз в год я езжу на то же место, но уже с билетом и нарочно.', en: 'Since then I’ve gone to the same place once a year, but with a ticket, and on purpose.' }
    ],
    questions: [
      { q: 'Warum kam die Frau nicht in Hannover an?', options: ['Sie nahm den falschen Zug.', 'Der Zug hielt dort nicht.', 'Sie schlief im Zug ein.'], answer: 2, ref: 3 },
      { q: 'Wo war sie, als sie aufwachte?', options: ['am Meer', 'in den Bergen', 'an der Grenze'], answer: 0, ref: 5 },
      { q: 'Wie reagierte ihr Chef?', options: ['Er war sehr verärgert.', 'Er fand es lustig.', 'Er glaubte ihr nicht.'], answer: 1, ref: 9 },
      { q: 'Was macht sie heute einmal im Jahr?', options: ['Sie trifft dort ihren Chef.', 'Sie erholt sich in den Alpen.', 'Sie reist absichtlich an den Ort.'], answer: 2, ref: 14 }
    ]
  },
  {
    tab: 'words', topic: 'leisure', id: 'de-lt-chor', level: 'B1', kind: 'report',
    title: { de: 'Der Chor der falschen Töne', ru: 'Хор фальшивых нот', en: 'The choir of wrong notes' },
    sentences: [
      { t: 'Jeden Mittwoch um sieben klingt es in der alten Turnhalle ziemlich schrecklich, und genau das ist der Plan.', ru: 'Каждую среду в семь в старом спортзале звучит нечто довольно ужасное, и это так и задумано.', en: 'Every Wednesday at seven it sounds pretty awful in the old gym, and that’s exactly the plan.' },
      { t: 'Hier probt der „Chor der falschen Töne“, in dem nur mitmachen darf, wer nicht singen kann.', ru: 'Здесь репетирует «Хор фальшивых нот», куда берут только тех, кто не умеет петь.', en: 'This is where the “Choir of Wrong Notes” rehearses, and only people who can’t sing may join.' },
      { t: 'Gegründet hat ihn der {{Musiker|b1-m3-musiker}} Karim Haddad vor zwei Jahren.', ru: 'Основал его два года назад музыкант Карим Хаддад.', en: 'It was founded two years ago by the musician Karim Haddad.' },
      { para: true, t: '„Viele Erwachsene haben als Kind gehört, dass sie lieber still sein sollen“, erzählt er.', ru: '«Многим взрослым в детстве говорили, что им лучше помолчать», — рассказывает он.', en: '“Many adults were told as children that they’d better keep quiet,” he says.' },
      { t: '„Die singen dann dreißig Jahre lang nicht einmal unter der Dusche.“', ru: '«И потом они тридцать лет не поют даже в душе».', en: '“And then they don’t even sing in the shower for thirty years.”' },
      { t: 'Zum ersten Treffen kamen sechs Leute, heute sind es fast fünfzig, und der {{Verein|b1-leisure-verein}} hat eine Warteliste.', ru: 'На первую встречу пришло шесть человек, сегодня их почти пятьдесят, и в объединении уже лист ожидания.', en: 'Six people came to the first meeting; today there are almost fifty, and the club has a waiting list.' },
      { t: 'Besonders {{beliebt|b1-x27-beliebt}} ist die Pause, denn dann gibt es Suppe und die peinlichsten Geschichten aus dem Schulunterricht.', ru: 'Особенно популярен перерыв: тогда едят суп и рассказывают самые неловкие школьные истории.', en: 'The break is particularly popular because that’s when there’s soup and the most embarrassing stories from school.' },
      { para: true, t: 'Im letzten Herbst gab die Gruppe ihr erstes {{Konzert|b1-leisure-konzert}}.', ru: 'Прошлой осенью группа дала свой первый концерт.', en: 'Last autumn the group gave its first concert.' },
      { t: 'Haddad hatte mit dreißig Zuschauern gerechnet, aber die {{Veranstaltung|b1-leisure-veranstaltung}} war nach einer Stunde ausverkauft.', ru: 'Хаддад рассчитывал человек на тридцать, но билеты на мероприятие раскупили за час.', en: 'Haddad had expected an audience of thirty, but the event sold out within an hour.' },
      { t: 'Die {{Stimmung|b1-g2-stimmung}} war großartig, und beim letzten Lied sang der ganze Saal mit, natürlich auch falsch.', ru: 'Настроение было прекрасное, и последнюю песню пел весь зал, конечно же, тоже фальшиво.', en: 'The atmosphere was fantastic, and everyone in the hall joined in the last song, out of tune as well, of course.' },
      { t: 'Danach gab es minutenlang Applaus und zwei Zugaben.', ru: 'После этого несколько минут аплодировали, и хор дважды пел на бис.', en: 'Afterwards there was applause for several minutes, and two encores.' },
      { t: 'Nur ein Kritiker fand den Abend „nicht besonders schön“.', ru: 'Только один критик счёл вечер «не особенно красивым».', en: 'Only one critic found the evening “not particularly beautiful”.' },
      { t: 'Der Chor hat den Satz auf seine T-Shirts drucken lassen.', ru: 'Хор заказал футболки с этой фразой.', en: 'The choir had the sentence printed on its T-shirts.' },
      { para: true, t: 'Inzwischen gibt es allerdings ein Problem, das niemand erwartet hat.', ru: 'Правда, теперь появилась проблема, которой никто не ожидал.', en: 'There is now a problem, however, that nobody expected.' },
      { t: 'Nach zwei Jahren {{Training|b1-leisure-training}} treffen einige Mitglieder die Töne, und Haddad muss überlegen, ob sie noch bleiben dürfen.', ru: 'После двух лет тренировок некоторые участники попадают в ноты, и Хаддаду приходится думать, можно ли им остаться.', en: 'After two years of practice some members are hitting the notes, and Haddad has to consider whether they can stay.' }
    ],
    questions: [
      { q: 'Wer darf in diesem Chor singen?', options: ['Leute, die schon Konzerte gegeben haben', 'Leute, die nicht gut singen', 'Leute, die ein Instrument spielen'], answer: 1, ref: 1 },
      { q: 'Warum singen viele Erwachsene laut Haddad nie?', options: ['Man hat es ihnen früher verdorben.', 'Sie haben dafür keine Zeit.', 'Sie mögen keine Musik.'], answer: 0, ref: 3 },
      { q: 'Wie lief das erste Konzert?', options: ['Es kamen weniger Leute als geplant.', 'Es musste früher enden.', 'Alle Karten waren schnell weg.'], answer: 2, ref: 8 },
      { q: 'Was machte der Chor mit der Kritik?', options: ['Er beschwerte sich bei der Zeitung.', 'Er nahm sie mit Humor.', 'Er probte danach öfter.'], answer: 1, ref: 12 },
      { q: 'Welches neue Problem gibt es?', options: ['Einige singen inzwischen zu gut.', 'Die Turnhalle wird zu klein.', 'Viele Mitglieder hören auf.'], answer: 0, ref: 14 }
    ]
  },
  {
    tab: 'words', topic: 'society', id: 'de-lt-kinderwahl', level: 'B1', kind: 'report',
    title: { de: 'Eine Stimme mehr', ru: 'Перевес в один голос', en: 'One vote more' },
    sentences: [
      { t: 'In der Gemeinde Altenbrück durften in diesem Frühjahr zum ersten Mal die Kinder entscheiden.', ru: 'В общине Альтенбрюк этой весной впервые разрешили решать детям.', en: 'This spring, for the first time, the children of Altenbrück were allowed to decide.' },
      { t: 'Es ging um ein leeres Grundstück neben der {{Grundschule|b1-x27-grundschule}} und um vierzigtausend Euro.', ru: 'Речь шла о пустом участке рядом с начальной школой и о сорока тысячах евро.', en: 'It was about an empty plot of land next to the primary school and forty thousand euros.' },
      { t: 'Die eine Gruppe wollte einen Skateplatz, die andere einen Garten mit Hühnern.', ru: 'Одна группа хотела площадку для скейтбордистов, другая — сад с курами.', en: 'One group wanted a skate park, the other a garden with chickens.' },
      { para: true, t: 'Vor der {{Wahl|b1-society-wahl}} gab es eine richtige {{Versammlung|b1-m3-versammlung}} in der Turnhalle.', ru: 'Перед голосованием в спортзале прошло настоящее собрание.', en: 'Before the vote there was a proper meeting in the gym.' },
      { t: 'Die Kinder mussten ihre Meinung {{begründen|b1-g2-begruenden}} und die {{Nachteile|b1-g2-nachteil}} der eigenen Idee nennen.', ru: 'Дети должны были обосновать своё мнение и назвать недостатки собственной идеи.', en: 'The children had to give reasons for their opinion and name the disadvantages of their own idea.' },
      { t: '„Ein Skateplatz ist laut“, gab der zehnjährige Emil zu, „aber Hühner sind am Sonntagmorgen auch nicht leise.“', ru: '«Площадка для скейта шумная, — признал десятилетний Эмиль, — но и куры воскресным утром не молчат».', en: '“A skate park is noisy,” ten-year-old Emil admitted, “but chickens aren’t quiet on a Sunday morning either.”' },
      { t: 'Auch die Nachbarn durften Fragen stellen, und die meisten wollten wissen, wer in den Ferien die Tiere füttert.', ru: 'Вопросы могли задавать и соседи, и большинство хотело знать, кто будет кормить животных на каникулах.', en: 'The neighbours were allowed to ask questions too, and most of them wanted to know who would feed the animals in the holidays.' },
      { t: 'Am Ende stimmten 86 Kinder für den Garten und 85 für den Skateplatz.', ru: 'В итоге 86 детей проголосовали за сад и 85 — за площадку.', en: 'In the end 86 children voted for the garden and 85 for the skate park.' },
      { para: true, t: 'Eine einzige Stimme machte den Unterschied, und viele waren enttäuscht.', ru: 'Всё решил один-единственный голос, и многие расстроились.', en: 'A single vote made the difference, and many were disappointed.' },
      { t: 'Einige Eltern {{protestierten|b1-g2-protestieren}} sogar und wollten die Wahl wiederholen.', ru: 'Некоторые родители даже протестовали и хотели повторить голосование.', en: 'Some parents even protested and wanted to repeat the vote.' },
      { t: 'Die Kinder fanden das unfair, auch die aus der Gruppe, die verloren hatte.', ru: 'Дети сочли это нечестным, даже те, кто был в проигравшей группе.', en: 'The children thought that was unfair, even those in the group that had lost.' },
      { t: 'Stattdessen suchten sie selbst einen {{Kompromiss|b1-g2-kompromiss}}.', ru: 'Вместо этого они сами стали искать компромисс.', en: 'Instead they looked for a compromise themselves.' },
      { t: 'Nun bekommt der Garten einen glatten Weg, auf dem man fahren darf, wenn die Hühner im Stall sind.', ru: 'Теперь в саду сделают гладкую дорожку, по которой можно кататься, когда куры в курятнике.', en: 'Now the garden is getting a smooth path where you can ride when the chickens are in their coop.' },
      { para: true, t: 'Bürgermeister Jonas Lehr ist beeindruckt: „Im Gemeinderat brauchen wir für so etwas drei {{Jahrzehnte|b1-g2-jahrzehnt}}.“', ru: 'Бургомистр Йонас Лер впечатлён: «Нам в совете на такое нужно три десятилетия».', en: 'Mayor Jonas Lehr is impressed: “On the council we need three decades for something like that.”' },
      { t: 'Im nächsten Jahr dürfen die Kinder wieder wählen, und die {{Erwachsenen|b1-g2-erwachsene}} wollen zuschauen und lernen.', ru: 'В следующем году дети снова будут голосовать, а взрослые хотят посмотреть и поучиться.', en: 'Next year the children will be allowed to vote again, and the adults want to watch and learn.' }
    ],
    questions: [
      { q: 'Worüber stimmten die Kinder ab?', options: ['wie ein freier Platz genutzt wird', 'wer Bürgermeister wird', 'wann die Schule beginnt'], answer: 0, ref: 2 },
      { q: 'Was mussten die Kinder vorher tun?', options: ['Geld für ihre Idee sammeln', 'auch Schwächen ihrer Idee nennen', 'ihre Eltern um Erlaubnis bitten'], answer: 1, ref: 4 },
      { q: 'Wer wollte eine neue Wahl?', options: ['die Kinder, die verloren hatten', 'der Bürgermeister', 'manche Mütter und Väter'], answer: 2, ref: 9 },
      { q: 'Was ist die Lösung?', options: ['Beide Ideen werden verbunden.', 'Der Garten wird später gebaut.', 'Es gibt zwei getrennte Plätze.'], answer: 0, ref: 12 }
    ]
  },
  {
    tab: 'words', topic: 'b2_psyche', id: 'de-lt-muede', level: 'B2', kind: 'interview',
    title: { de: '„Ich dachte, Müdigkeit gehört dazu“', ru: '«Я думал, что усталость — это нормально»', en: '“I thought being tired was part of it”' },
    sentences: [
      { speaker: 'Reporterin', t: 'Herr Brandt, Sie haben eine kleine Druckerei geleitet und vor drei Jahren von einem Tag auf den anderen aufgehört. Was war passiert?', ru: 'Господин Брандт, вы руководили небольшой типографией и три года назад в один день всё остановили. Что случилось?', en: 'Mr Brandt, you ran a small printing firm and three years ago you stopped from one day to the next. What had happened?' },
      { speaker: 'Herr Brandt', t: 'Nichts Dramatisches, und gerade das war so unheimlich. Ich stand im Supermarkt vor dreißig Sorten Joghurt und konnte mich nicht entscheiden. Da fing ich an zu weinen.', ru: 'Ничего драматического, и именно это было так жутко. Я стоял в супермаркете перед тридцатью видами йогурта и не мог выбрать. И тут я заплакал.', en: 'Nothing dramatic, and that was the eerie thing about it. I was standing in the supermarket in front of thirty kinds of yoghurt and couldn’t decide. That’s when I started to cry.' },
      { speaker: 'Reporterin', t: 'Gab es vorher {{Warnsignale|b2-psyche-warnsignal}}?', ru: 'Были ли до этого тревожные сигналы?', en: 'Were there any warning signs beforehand?' },
      { speaker: 'Herr Brandt', t: 'Jede Menge. Ich war ständig {{gereizt|b2-d23-gereizt}}, wachte um vier Uhr auf und begann zu {{grübeln|b2-d23-gruebeln}}. Ich dachte aber, Müdigkeit gehört dazu, wenn man selbstständig ist.', ru: 'Сколько угодно. Я был постоянно раздражён, просыпался в четыре утра и начинал прокручивать мысли. Но я думал, что усталость — это нормально, когда работаешь на себя.', en: 'Plenty. I was constantly irritable, woke up at four and started brooding. But I thought being tired was simply part of being self-employed.' },
      { speaker: 'Reporterin', t: 'Hat niemand etwas gesagt?', ru: 'И никто ничего не говорил?', en: 'Did nobody say anything?' },
      { speaker: 'Herr Brandt', t: 'Doch, meine Frau. Ich habe ihr geantwortet, dass ich nach Weihnachten kürzertrete. Das habe ich vier Jahre hintereinander gesagt.', ru: 'Говорила, жена. Я отвечал ей, что после Рождества сбавлю темп. Я говорил это четыре года подряд.', en: 'Yes, my wife did. I told her I’d slow down after Christmas. I said that four years in a row.' },
      { speaker: 'Reporterin', t: 'Wie ging es nach dem Tag im Supermarkt weiter?', ru: 'Что было после того дня в супермаркете?', en: 'What happened after that day in the supermarket?' },
      { speaker: 'Herr Brandt', t: 'Meine Ärztin sprach von {{Erschöpfung|b2-m2-erschoepfung}} und verordnete mir eine {{Auszeit|b2-psyche-auszeit}}. In den ersten Wochen habe ich fast nur geschlafen und mich dafür geschämt.', ru: 'Врач сказала, что это истощение, и прописала мне перерыв. Первые недели я почти только спал и стыдился этого.', en: 'My doctor spoke of exhaustion and prescribed a break. For the first few weeks I did almost nothing but sleep, and I was ashamed of it.' },
      { speaker: 'Reporterin', t: 'Wofür genau?', ru: 'Чего именно?', en: 'Ashamed of what exactly?' },
      { speaker: 'Herr Brandt', t: 'Dafür, dass die Firma ohne mich funktionierte. Ich hatte mich für unersetzlich gehalten. Diese {{Enttäuschung|b2-m2-enttaeuschung}} war im Nachhinein das Gesündeste, was mir passieren konnte.', ru: 'Того, что фирма работала без меня. Я считал себя незаменимым. Задним числом это разочарование оказалось самым полезным, что могло со мной случиться.', en: 'Of the fact that the company was running without me. I had considered myself irreplaceable. Looking back, that disappointment was the healthiest thing that could have happened to me.' },
      { speaker: 'Reporterin', t: 'Heute arbeiten Sie wieder. Was machen Sie anders?', ru: 'Сегодня вы снова работаете. Что вы делаете иначе?', en: 'You’re working again today. What do you do differently?' },
      { speaker: 'Herr Brandt', t: 'Ich habe gelernt, {{mich abzugrenzen|b2-psyche-abgrenzen}}. Nach achtzehn Uhr liegt das Telefon in einer Schublade, und zwar ausgeschaltet. Mir hilft auch, dass ich zweimal in der Woche koche, ohne nebenbei Mails zu lesen.', ru: 'Я научился проводить границы. После шести вечера телефон лежит в ящике, причём выключенный. Помогает и то, что два раза в неделю я готовлю, не читая при этом почту.', en: 'I’ve learnt to set boundaries. After six in the evening the phone is in a drawer, and switched off at that. It also helps that I cook twice a week without reading emails on the side.' },
      { speaker: 'Reporterin', t: 'Haben Sie Angst vor einem {{Rückschlag|b2-psyche-rueckschlag}}?', ru: 'Вы боитесь срыва?', en: 'Are you afraid of a setback?' },
      { speaker: 'Herr Brandt', t: 'Manchmal. Dann gehe ich in den Supermarkt und kaufe einen Joghurt. Solange ich nach zehn Sekunden weiß, welchen ich will, ist alles in Ordnung.', ru: 'Иногда. Тогда я иду в супермаркет и покупаю йогурт. Пока я через десять секунд знаю, какой хочу, всё в порядке.', en: 'Sometimes. Then I go to the supermarket and buy a yoghurt. As long as I know which one I want after ten seconds, everything’s fine.' }
    ],
    questions: [
      { q: 'Woran merkte Herr Brandt, dass etwas nicht stimmte?', options: ['Eine alltägliche Entscheidung überforderte ihn.', 'Seine Firma machte plötzlich große Verluste.', 'Er wurde bei der Arbeit ohnmächtig.'], answer: 0, ref: 1 },
      { q: 'Wie ging er mit den Sorgen seiner Frau um?', options: ['Er nahm sie ernst und machte Urlaub.', 'Er stritt ab, müde zu sein.', 'Er vertröstete sie immer wieder.'], answer: 2, ref: 5 },
      { q: 'Was war ihm in der Auszeit unangenehm?', options: ['dass die Kollegen über ihn redeten', 'dass er nicht gebraucht wurde', 'dass er kein Geld verdiente'], answer: 1, ref: 9 },
      { q: 'Was hat er geändert?', options: ['Er ist abends nicht erreichbar.', 'Er hat die Firma verkauft.', 'Er arbeitet nur noch von zu Hause.'], answer: 0, ref: 11 },
      { q: 'Wozu dient ihm heute der Joghurt?', options: ['als Belohnung nach der Arbeit', 'als Erinnerung an seine Ärztin', 'als kleiner Test für sich selbst'], answer: 2, ref: 13 }
    ]
  },
  {
    tab: 'words', topic: 'b2_verbs', id: 'de-lt-kuchendieb', level: 'B2', kind: 'story',
    title: { de: 'Der Kuchen, den niemand gebacken hatte', ru: 'Пирог, который никто не пёк', en: 'The cake nobody had baked' },
    sentences: [
      { t: 'Seit Februar stand jeden ersten Montag im Monat ein Kuchen in unserer Teeküche, und niemand wusste, von wem er kam.', ru: 'С февраля каждый первый понедельник месяца на нашей офисной кухне стоял пирог, и никто не знал, от кого.', en: 'Since February there had been a cake in our office kitchen on the first Monday of every month, and nobody knew who it was from.' },
      { t: 'Es gab keinen Zettel, keinen Anlass und, wie der Kollege aus der Buchhaltung bemerkte, auch keine Rechnung.', ru: 'Не было ни записки, ни повода, ни, как заметил коллега из бухгалтерии, счёта.', en: 'There was no note, no occasion and, as our colleague from accounts remarked, no invoice either.' },
      { t: 'Anfangs {{beschuldigten|w5-beschuldigen}} wir uns gegenseitig im Scherz, doch alle {{stritten|w5-abstreiten}} es {{ab|w5-abstreiten}}.', ru: 'Поначалу мы в шутку обвиняли друг друга, но все отпирались.', en: 'At first we jokingly accused one another, but everyone denied it.' },
      { para: true, t: 'Mit der Zeit wurde aus dem Spaß eine Untersuchung.', ru: 'Со временем шутка превратилась в расследование.', en: 'Over time the joke turned into an investigation.' },
      { t: 'Frau Özdemir verglich Krümel, unser Praktikant fotografierte Backformen, und der Abteilungsleiter {{bemühte sich|w5-sich-bemuehen}}, so zu tun, als hätte er Wichtigeres zu tun.', ru: 'Госпожа Оздемир сравнивала крошки, наш практикант фотографировал формы для выпечки, а начальник отдела старательно делал вид, что у него есть дела поважнее.', en: 'Ms Özdemir compared crumbs, our intern photographed baking tins, and the head of department did his best to pretend he had more important things to do.' },
      { t: 'Im Juni beschloss ich, früher zu kommen, um den Täter zu {{ertappen|w7-ertappen}}.', ru: 'В июне я решил прийти пораньше, чтобы поймать виновного с поличным.', en: 'In June I decided to come in early to catch the culprit in the act.' },
      { t: 'Um halb sechs saß ich im Dunkeln hinter dem Kopierer und kam mir ziemlich lächerlich vor.', ru: 'В половине шестого я сидел в темноте за копиром и чувствовал себя довольно нелепо.', en: 'At half past five I was sitting in the dark behind the photocopier feeling rather ridiculous.' },
      { para: true, t: 'Dann ging die Tür auf, und herein kam Herr Petrow, der nachts unsere Büros putzt.', ru: 'Потом дверь открылась, и вошёл господин Петров, который по ночам убирает наши офисы.', en: 'Then the door opened and in came Mr Petrov, who cleans our offices at night.' },
      { t: 'Als er mich sah, ließ er vor Schreck beinahe den Kuchen fallen.', ru: 'Увидев меня, он от испуга чуть не уронил пирог.', en: 'When he saw me, he nearly dropped the cake in fright.' },
      { t: 'Er {{zögerte|w5-zoegern}} einen Moment, dann setzte er sich und erzählte.', ru: 'Он помедлил, потом сел и стал рассказывать.', en: 'He hesitated for a moment, then sat down and told me.' },
      { t: 'Im Januar war seine Frau gestorben, und sie hatte am ersten Montag im Monat immer gebacken.', ru: 'В январе умерла его жена, а она всегда пекла в первый понедельник месяца.', en: 'His wife had died in January, and she had always baked on the first Monday of the month.' },
      { t: '„Ein ganzer Kuchen ist für einen allein zu viel“, sagte er, „und aufhören wollte ich auch nicht.“', ru: '«Целого пирога для одного слишком много, — сказал он, — а прекращать я тоже не хотел».', en: '“A whole cake is too much for one person,” he said, “and I didn’t want to stop either.”' },
      { para: true, t: 'Ich versprach ihm, das Geheimnis nicht {{preiszugeben|w5-preisgeben}}, und {{bereute|w7-bereuen}} es sofort, weil ich wusste, wie gern die anderen sich bedankt hätten.', ru: 'Я пообещал не выдавать тайну и тут же пожалел об этом, потому что знал, как остальным хотелось бы сказать спасибо.', en: 'I promised him not to give away the secret and regretted it immediately, because I knew how much the others would have liked to thank him.' },
      { t: 'Im Juli stand neben dem Kuchen deshalb zum ersten Mal etwas anderes: eine Kanne Kaffee, zwei Tassen und ein Zettel von mir.', ru: 'Поэтому в июле рядом с пирогом впервые стояло кое-что ещё: кофейник, две чашки и записка от меня.', en: 'So in July, for the first time, there was something else next to the cake: a pot of coffee, two cups and a note from me.' },
      { t: 'Darauf stand nur: „Montag, halb sechs, ich {{beteilige mich|w5-sich-beteiligen}}.“', ru: 'На ней было только: «Понедельник, полшестого, я в деле».', en: 'All it said was: “Monday, half past five, count me in.”' },
      { t: 'Seit August riecht es am ersten Montag im Monat nach zwei Kuchen, und die Ermittlungen laufen noch.', ru: 'С августа в первый понедельник месяца пахнет двумя пирогами, а расследование всё ещё идёт.', en: 'Since August, the first Monday of the month has smelt of two cakes, and the investigation is still ongoing.' }
    ],
    questions: [
      { q: 'Was war an den Kuchen rätselhaft?', options: ['Sie schmeckten jedes Mal anders.', 'Niemand gab zu, sie gebacken zu haben.', 'Sie verschwanden immer vor der Pause.'], answer: 1, ref: 2 },
      { q: 'Wie fand der Erzähler die Wahrheit heraus?', options: ['Er wartete heimlich im Büro.', 'Er verglich die Krümel.', 'Ein Kollege verriet es ihm.'], answer: 0, ref: 6 },
      { q: 'Warum bringt Herr Petrow die Kuchen mit?', options: ['Er möchte sich für ein Geschenk bedanken.', 'Er hofft auf eine bessere Stelle.', 'Er führt eine Gewohnheit seiner Frau weiter.'], answer: 2, ref: 10 },
      { q: 'Was fällt dem Erzähler nach dem Gespräch schwer?', options: ['das Geheimnis für sich zu behalten', 'so früh am Morgen aufzustehen', 'Herrn Petrow zu glauben'], answer: 0, ref: 12 },
      { q: 'Was bedeutet der letzte Satz?', options: ['Die Kollegen haben die Suche aufgegeben.', 'Der Erzähler backt jetzt auch.', 'Herr Petrow hat im August gekündigt.'], answer: 1, ref: 15 }
    ]
  },
  {
    tab: 'words', topic: 'b2_concepts', id: 'de-lt-viertage', level: 'B2', kind: 'opinion',
    title: { de: 'Vier Tage sind keine Zauberei', ru: 'Четыре дня — не волшебство', en: 'Four days are not magic' },
    sentences: [
      { t: 'Kaum ein {{Vorhaben|w5-vorhaben}} wird in deutschen Büros so leidenschaftlich diskutiert wie die Viertagewoche.', ru: 'Мало какие планы обсуждают в немецких офисах так страстно, как четырёхдневную неделю.', en: 'Hardly any plan is discussed as passionately in German offices as the four-day week.' },
      { t: 'Die einen halten sie für die {{Patentlösung|w8-patentloesung}} gegen Stress, die anderen für das Ende der Wirtschaft.', ru: 'Одни считают её универсальным средством от стресса, другие — концом экономики.', en: 'Some see it as the perfect cure for stress, others as the end of the economy.' },
      { t: 'Ich arbeite seit anderthalb Jahren so, und beides ist falsch.', ru: 'Я так работаю уже полтора года, и неверно ни то, ни другое.', en: 'I’ve been working like this for a year and a half, and both views are wrong.' },
      { para: true, t: 'Unsere Firma mit zwanzig Leuten hat den Freitag gestrichen, das Gehalt aber nicht gekürzt.', ru: 'Наша фирма из двадцати человек отменила пятницу, но зарплату не урезала.', en: 'Our company of twenty people scrapped Fridays but did not cut pay.' },
      { t: 'Die Bedingung war, dass am Ende dasselbe herauskommt.', ru: 'Условие было одно: результат должен остаться прежним.', en: 'The condition was that the results had to stay the same.' },
      { t: 'Das klingt nach einem Widerspruch, war aber vor allem ein {{Anreiz|w5-anreiz}}, endlich über unsere Gewohnheiten zu reden.', ru: 'Звучит как противоречие, но это прежде всего стало стимулом наконец поговорить о наших привычках.', en: 'That sounds like a contradiction, but above all it was an incentive to finally talk about our habits.' },
      { t: 'Plötzlich fragte jemand, warum zwölf Personen in einer Besprechung sitzen, in der drei reden.', ru: 'Вдруг кто-то спросил, почему на совещании сидят двенадцать человек, если говорят трое.', en: 'Suddenly someone asked why twelve people were sitting in a meeting where three did the talking.' },
      { t: 'Die Antwort war unangenehm: aus Höflichkeit.', ru: 'Ответ был неприятным: из вежливости.', en: 'The answer was uncomfortable: out of politeness.' },
      { para: true, t: 'Natürlich gibt es {{Nebeneffekte|w8-nebeneffekt}}, über die in den begeisterten Artikeln selten etwas steht.', ru: 'Конечно, есть и побочные эффекты, о которых в восторженных статьях редко пишут.', en: 'Of course there are side effects that the enthusiastic articles rarely mention.' },
      { t: 'Die vier Tage sind dichter geworden, und an der Kaffeemaschine trifft man nur noch einen {{Bruchteil|w6-bruchteil}} der Kollegen.', ru: 'Четыре дня стали плотнее, и у кофемашины встречаешь лишь малую часть коллег.', en: 'The four days have become more intense, and you meet only a fraction of your colleagues by the coffee machine.' },
      { t: 'Wer neu anfängt, hat es dadurch schwerer als früher.', ru: 'Из-за этого новичкам труднее, чем раньше.', en: 'This makes it harder for newcomers than it used to be.' },
      { t: 'Außerdem lässt sich das Modell nicht überall übertragen: Eine Pflegerin kann ihre Patienten nicht schneller waschen, nur weil Donnerstag ist.', ru: 'Кроме того, эту модель можно применить не везде: медсестра не может быстрее мыть пациентов только потому, что сегодня четверг.', en: 'What’s more, the model can’t be applied everywhere: a nurse can’t wash her patients faster just because it’s Thursday.' },
      { para: true, t: 'Genau hier liegt für mich der {{Knackpunkt|w6-knackpunkt}}.', ru: 'Именно здесь, по-моему, главная загвоздка.', en: 'For me, this is precisely the crux of the matter.' },
      { t: 'Wenn nur diejenigen einen freien Tag gewinnen, die ohnehin bequem am Schreibtisch sitzen, wird die {{Lücke|w5-luecke}} zwischen den Berufen größer.', ru: 'Если свободный день получат только те, кто и так удобно сидит за столом, разрыв между профессиями вырастет.', en: 'If only those who already sit comfortably at a desk gain a day off, the gap between professions will widen.' },
      { t: 'Trotzdem möchte ich den Freitag nicht mehr hergeben.', ru: 'И всё же отдавать пятницу обратно я не хочу.', en: 'Even so, I wouldn’t want to give Fridays back.' },
      { t: 'Die Viertagewoche hat uns nämlich weniger einen freien Tag geschenkt als die Frage, womit wir die anderen vier verbringen.', ru: 'Ведь четырёхдневная неделя подарила нам не столько выходной, сколько вопрос, на что мы тратим остальные четыре дня.', en: 'After all, the four-day week has given us not so much a day off as the question of how we spend the other four.' }
    ],
    questions: [
      { q: 'Welche Haltung hat der Autor?', options: ['Er lehnt die Viertagewoche klar ab.', 'Er sieht Vorteile und Grenzen.', 'Er hält sie für überall machbar.'], answer: 1, ref: 2 },
      { q: 'Was blieb in der Firma gleich?', options: ['die Zahl der Besprechungen', 'die Arbeitszeit pro Woche', 'das Einkommen der Mitarbeiter'], answer: 2, ref: 3 },
      { q: 'Warum saßen so viele in den Besprechungen?', options: ['Niemand wollte unhöflich sein.', 'Der Chef hatte es verlangt.', 'Alle mussten etwas vortragen.'], answer: 0, ref: 7 },
      { q: 'Wer hat Nachteile durch das neue Modell?', options: ['die älteren Kollegen', 'die neuen Kollegen', 'die Kunden der Firma'], answer: 1, ref: 10 },
      { q: 'Was ist für den Autor das größte Problem?', options: ['Nicht jeder Beruf kann davon profitieren.', 'Die Firmen verdienen damit weniger Geld.', 'Am freien Tag wird heimlich gearbeitet.'], answer: 0, ref: 13 }
    ]
  },
  {
    tab: 'chunks', topic: 'interview', id: 'de-lt-luecke', level: 'B2', kind: 'dialogue',
    title: { de: 'Acht Monate, die im Lebenslauf fehlen', ru: 'Восемь месяцев, которых нет в резюме', en: 'Eight months missing from the CV' },
    sentences: [
      { speaker: 'Herr Lang', t: 'Frau Novak, schön, dass Sie da sind. Erzählen Sie uns doch zuerst kurz etwas über sich.', ru: 'Госпожа Новак, хорошо, что вы пришли. Расскажите сначала коротко о себе.', en: 'Ms Novak, it’s good to have you here. Perhaps you could start by telling us a little about yourself.' },
      { speaker: 'Frau Novak', t: 'Sehr gern. Ich bin gelernte Logistikerin und habe zuletzt fünf Jahre lang den Versand eines Möbelhauses geleitet. Dort war ich für ein Team von neun Personen verantwortlich.', ru: 'С удовольствием. По образованию я логист и последние пять лет руководила отделом отправки в мебельном магазине. Там я отвечала за команду из девяти человек.', en: 'Gladly. I’m a trained logistician, and most recently I ran the dispatch department of a furniture store for five years. I was responsible for a team of nine there.' },
      { speaker: 'Herr Lang', t: 'Was hat Sie an dieser Stelle gereizt?', ru: 'Чем вас привлекла наша вакансия?', en: 'What appealed to you about our position?' },
      { speaker: 'Frau Novak', t: 'Sie liefern Medikamente. Wenn bei uns ein Sofa zu spät kam, hat sich jemand geärgert. Wenn bei Ihnen etwas zu spät kommt, hat das echte Folgen. Diese Verantwortung suche ich.', ru: 'Вы доставляете лекарства. Когда у нас опаздывал диван, кто-то злился. Когда что-то опаздывает у вас, это имеет настоящие последствия. Такую ответственность я и ищу.', en: 'You deliver medicines. When one of our sofas was late, somebody was annoyed. When something of yours is late, it has real consequences. That’s the responsibility I’m looking for.' },
      { speaker: 'Herr Lang', t: 'In Ihrem Lebenslauf gibt es eine Lücke von acht Monaten. Darf ich fragen, was Sie in dieser Zeit gemacht haben?', ru: 'В вашем резюме есть пробел в восемь месяцев. Можно спросить, чем вы занимались в это время?', en: 'There’s a gap of eight months in your CV. May I ask what you did during that time?' },
      { speaker: 'Frau Novak', t: 'Natürlich. Mein Vater war schwer krank, und ich habe ihn gepflegt. Ich habe überlegt, ob ich das hineinschreibe, und wollte es Ihnen lieber persönlich sagen.', ru: 'Конечно. Мой отец тяжело болел, и я за ним ухаживала. Я думала, писать ли об этом, и решила лучше сказать вам лично.', en: 'Of course. My father was seriously ill, and I looked after him. I wondered whether to put it in, and preferred to tell you in person.' },
      { speaker: 'Frau Diallo', t: 'Vielen Dank für Ihre Offenheit. Hat Ihnen diese Zeit auch beruflich etwas gebracht?', ru: 'Спасибо за откровенность. Дало ли вам это время что-то и в профессиональном плане?', en: 'Thank you for being so open. Did you get anything out of that time professionally as well?' },
      { speaker: 'Frau Novak', t: 'Mehr, als ich erwartet hätte. Ich habe Termine mit drei Ärzten, einem Pflegedienst und der Kasse koordiniert. Dagegen ist ein voller Lkw am Freitagabend fast entspannend.', ru: 'Больше, чем я ожидала. Я согласовывала встречи с тремя врачами, службой ухода и больничной кассой. По сравнению с этим полный грузовик в пятницу вечером почти отдых.', en: 'More than I would have expected. I coordinated appointments with three doctors, a care service and the health insurer. Compared with that, a full lorry on a Friday evening is almost relaxing.' },
      { speaker: 'Herr Lang', t: 'Und was würden Sie als Ihre größte Schwäche bezeichnen?', ru: 'А что вы назвали бы своей главной слабостью?', en: 'And what would you describe as your greatest weakness?' },
      { speaker: 'Frau Novak', t: 'Ich gebe Aufgaben ungern ab, wenn es schnell gehen muss. Deshalb schreibe ich mir inzwischen jeden Morgen auf, was ich an diesem Tag nicht selbst mache.', ru: 'Я неохотно передаю задачи, когда надо торопиться. Поэтому теперь я каждое утро записываю, чего в этот день сама делать не буду.', en: 'I’m reluctant to hand over tasks when things have to move fast. So these days I write down every morning what I’m not going to do myself that day.' },
      { speaker: 'Frau Diallo', t: 'Haben Sie noch Fragen an uns?', ru: 'У вас есть вопросы к нам?', en: 'Do you have any questions for us?' },
      { speaker: 'Frau Novak', t: 'Ja, zwei. Woran würden Sie nach einem halben Jahr erkennen, dass ich die Richtige bin? Und warum ist die Stelle eigentlich frei?', ru: 'Да, два. По чему вы через полгода поймёте, что я та, кто вам нужен? И почему, собственно, эта должность свободна?', en: 'Yes, two. How would you be able to tell after six months that I’m the right person? And why is the position vacant, actually?' },
      { speaker: 'Herr Lang', t: 'Die zweite Frage stellt fast niemand. Ihr Vorgänger hat gekündigt, weil er nie vor acht Uhr abends nach Hause kam. Das wollen wir ändern.', ru: 'Второй вопрос почти никто не задаёт. Ваш предшественник уволился, потому что никогда не возвращался домой раньше восьми вечера. Мы хотим это изменить.', en: 'Hardly anyone asks the second question. Your predecessor resigned because he never got home before eight in the evening. We want to change that.' },
      { speaker: 'Frau Novak', t: 'Dann hätte ich dazu schon eine Idee. Dafür bräuchte ich allerdings einen Stift.', ru: 'Тогда у меня уже есть идея. Правда, для этого мне понадобится ручка.', en: 'Then I already have an idea about that. I’d need a pen for it, though.' }
    ],
    questions: [
      { q: 'Warum interessiert sich Frau Novak für die Firma?', options: ['Die Arbeit dort ist wichtiger für andere.', 'Der Weg zur Arbeit wäre kürzer.', 'Sie möchte ein größeres Team leiten.'], answer: 0, ref: 3 },
      { q: 'Was tat sie in den acht Monaten?', options: ['Sie machte eine Weiterbildung.', 'Sie kümmerte sich um ein Familienmitglied.', 'Sie suchte erfolglos eine Stelle.'], answer: 1, ref: 5 },
      { q: 'Wie geht sie mit ihrer Schwäche um?', options: ['Sie bittet Kollegen um Kontrolle.', 'Sie vermeidet eilige Aufgaben.', 'Sie plant bewusst, was andere tun.'], answer: 2, ref: 9 },
      { q: 'Was erfährt sie über die freie Stelle?', options: ['Ihr Vorgänger arbeitete zu lange.', 'Ihr Vorgänger ging in Rente.', 'Die Stelle wurde neu geschaffen.'], answer: 0, ref: 12 }
    ]
  },
  {
    tab: 'chunks', topic: 'doctor', id: 'de-lt-husten', level: 'B2', kind: 'dialogue',
    title: { de: 'Drei Wochen Husten', ru: 'Три недели кашля', en: 'Three weeks of coughing' },
    sentences: [
      { speaker: 'Dr. Weiß', t: 'Guten Tag, Herr Farkas. Was führt Sie zu mir?', ru: 'Здравствуйте, господин Фаркаш. Что вас ко мне привело?', en: 'Hello, Mr Farkas. What brings you here?' },
      { speaker: 'Herr Farkas', t: 'Ich habe seit etwa drei Wochen einen trockenen Husten. Tagsüber geht es, aber nachts wache ich davon auf.', ru: 'Уже недели три у меня сухой кашель. Днём терпимо, но ночью я от него просыпаюсь.', en: 'I’ve had a dry cough for about three weeks. It’s all right during the day, but it wakes me up at night.' },
      { speaker: 'Dr. Weiß', t: 'Hatten Sie am Anfang Fieber oder Schnupfen?', ru: 'Вначале были температура или насморк?', en: 'Did you have a temperature or a runny nose at the beginning?' },
      { speaker: 'Herr Farkas', t: 'Nein, nichts davon. Ich fühle mich auch nicht krank, nur müde, weil ich so schlecht schlafe.', ru: 'Нет, ничего такого. Я и больным себя не чувствую, просто усталым, потому что плохо сплю.', en: 'No, neither. I don’t feel ill either, just tired because I’m sleeping so badly.' },
      { speaker: 'Dr. Weiß', t: 'Rauchen Sie, oder haben Sie Allergien?', ru: 'Вы курите? Или, может быть, у вас аллергия?', en: 'Do you smoke, or do you have any allergies?' },
      { speaker: 'Herr Farkas', t: 'Ich habe vor zehn Jahren aufgehört. Von Allergien weiß ich nichts.', ru: 'Бросил десять лет назад. Про аллергию мне ничего не известно.', en: 'I gave up ten years ago. I’m not aware of any allergies.' },
      { speaker: 'Dr. Weiß', t: 'Nehmen Sie regelmäßig Medikamente?', ru: 'Вы принимаете какие-нибудь лекарства постоянно?', en: 'Are you taking any medication regularly?' },
      { speaker: 'Herr Farkas', t: 'Nur die Tabletten gegen den hohen Blutdruck. Die hat mir Ihr Kollege verschrieben, als Sie im Urlaub waren.', ru: 'Только таблетки от высокого давления. Их выписал ваш коллега, пока вы были в отпуске.', en: 'Only the tablets for high blood pressure. Your colleague prescribed them while you were on holiday.' },
      { speaker: 'Dr. Weiß', t: 'Wann genau haben Sie damit angefangen?', ru: 'Когда именно вы начали их пить?', en: 'When exactly did you start taking them?' },
      { speaker: 'Herr Farkas', t: 'Das müsste Anfang des Monats gewesen sein. Moment, das sind ja auch ungefähr drei Wochen.', ru: 'Кажется, в начале месяца. Постойте, это ведь тоже примерно три недели назад.', en: 'It must have been at the beginning of the month. Wait, that’s about three weeks ago too.' },
      { speaker: 'Dr. Weiß', t: 'Genau darauf wollte ich hinaus. Bei manchen dieser Mittel ist trockener Husten eine bekannte Nebenwirkung. Ich höre trotzdem zuerst Ihre Lunge ab.', ru: 'Именно к этому я и веду. У некоторых таких препаратов сухой кашель — известное побочное действие. Но сначала я всё равно послушаю лёгкие.', en: 'That’s exactly what I was getting at. With some of these drugs a dry cough is a known side effect. I’ll listen to your lungs first all the same.' },
      { speaker: 'Herr Farkas', t: 'Soll ich die Tabletten dann einfach weglassen?', ru: 'Мне тогда просто перестать их пить?', en: 'Should I just stop taking the tablets, then?' },
      { speaker: 'Dr. Weiß', t: 'Auf keinen Fall ohne Ersatz, sonst steigt der Blutdruck wieder. Ich verschreibe Ihnen heute ein anderes Präparat, das diese Wirkung normalerweise nicht hat.', ru: 'Ни в коем случае без замены, иначе давление снова поднимется. Сегодня я выпишу вам другой препарат, у которого такого действия обычно нет.', en: 'Certainly not without a replacement, otherwise your blood pressure will go up again. I’ll prescribe a different drug today that doesn’t normally have this effect.' },
      { speaker: 'Herr Farkas', t: 'Und wie lange dauert es, bis der Husten weg ist?', ru: 'А через сколько пройдёт кашель?', en: 'And how long will it take for the cough to go?' },
      { speaker: 'Dr. Weiß', t: 'Das kann ein paar Wochen dauern. Wenn er danach nicht weg ist oder Sie schlecht Luft bekommen, kommen Sie bitte sofort wieder.', ru: 'На это может уйти несколько недель. Если он и после этого не пройдёт или станет трудно дышать, сразу приходите снова.', en: 'It can take a few weeks. If it hasn’t gone by then, or if you have trouble breathing, please come back immediately.' },
      { speaker: 'Herr Farkas', t: 'Das beruhigt mich. Ich hatte im Internet nachgelesen und schon mein Testament im Kopf geschrieben.', ru: 'Вы меня успокоили. Я начитался в интернете и мысленно уже писал завещание.', en: 'That’s a relief. I’d been reading up on the internet and had already written my will in my head.' },
      { speaker: 'Dr. Weiß', t: 'Dann verschreibe ich Ihnen zusätzlich zwei Wochen ohne Suchmaschine.', ru: 'Тогда дополнительно прописываю вам две недели без поисковика.', en: 'Then I’ll also prescribe two weeks without a search engine.' }
    ],
    questions: [
      { q: 'Wann ist der Husten am schlimmsten?', options: ['am frühen Morgen', 'in der Nacht', 'nach dem Essen'], answer: 1, ref: 1 },
      { q: 'Was vermutet die Ärztin als Ursache?', options: ['eine Allergie gegen Staub', 'eine alte Erkältung', 'ein Medikament'], answer: 2, ref: 10 },
      { q: 'Warum soll Herr Farkas die Tabletten nicht einfach absetzen?', options: ['Sein Blutdruck wäre dann wieder zu hoch.', 'Der Husten würde dadurch stärker.', 'Er hat sie schon für Monate bezahlt.'], answer: 0, ref: 12 },
      { q: 'Wann soll er sofort wiederkommen?', options: ['wenn er weiter schlecht schläft', 'wenn er schwer atmen kann', 'wenn die Packung leer ist'], answer: 1, ref: 14 },
      { q: 'Was meint die Ärztin mit dem letzten Satz?', options: ['Er soll weniger am Computer arbeiten.', 'Er soll ihr eine E-Mail schreiben.', 'Er soll nicht selbst nach Krankheiten suchen.'], answer: 2, ref: 16 }
    ]
  }
]);
