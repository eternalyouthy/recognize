/* English Words cards, part 3: a second example (economy, catalogue).
 * Original examples; loaded after all cards. */
(function () {
  'use strict';
  function E(t, ru, de, sense) {
    var e = { t: t, ru: ru, de: de };
    if (sense) e.sense = { ru: sense[0], de: sense[1] }; // the example shows another meaning
    return { examples: [e] };
  }

  GT.enrich({
    // economy
    'en:inflation:n:main': E('With this [[inflation]], my savings are melting away.', 'При такой инфляции мои сбережения тают.', 'Bei dieser Inflation schmelzen meine Ersparnisse dahin.'),
    'en:supplier:n:main': E('We’ve had the same coffee [[supplier]] for years.', 'У нас много лет один и тот же поставщик кофе.', 'Wir haben seit Jahren denselben Kaffeelieferanten.'),
    'en:more2:price': E('What’s the [[price]] of this lamp?', 'Сколько стоит эта лампа?', 'Was kostet diese Lampe?'),
    'en:more2:loan': E('The painting is on [[loan]] from a museum in Madrid.', 'Картину временно предоставил музей в Мадриде.', 'Das Gemälde ist eine Leihgabe eines Museums in Madrid.', ['передача во временное пользование', 'Leihgabe']),
    'en:more2:tax': E('The government wants to raise the [[tax]] on sugar.', 'Правительство хочет повысить налог на сахар.', 'Die Regierung will die Steuer auf Zucker erhöhen.'),
    'en:more2:savings': E('He keeps his [[savings]] in a biscuit tin.', 'Сбережения он хранит в жестянке из-под печенья.', 'Seine Ersparnisse bewahrt er in einer Keksdose auf.'),
    'en:more2:recession': E('Even in a [[recession]], people buy lipstick.', 'Губную помаду покупают и в кризис.', 'Selbst in einer Rezession kaufen die Leute Lippenstift.'),
    'en:m3:minimum-wage': E('She worked for the [[minimum wage]] in a hotel kitchen.', 'Она работала за минимальную зарплату на кухне отеля.', 'Sie arbeitete für den Mindestlohn in einer Hotelküche.'),
    'en:m3:cost-of-living': E('The [[cost of living]] is much lower in the country.', 'В деревне жизнь намного дешевле.', 'Auf dem Land sind die Lebenshaltungskosten viel niedriger.'),
    'en:m3:profit': E('They sold the house at a [[profit]].', 'Они продали дом с прибылью.', 'Sie haben das Haus mit Gewinn verkauft.'),
    'en:m4:sales-volume': E('Our [[sales volume]] doubles before Easter.', 'Перед Пасхой наши продажи удваиваются.', 'Vor Ostern verdoppelt sich unser Absatz.'),
    'en:m4:purchasing-power': E('A pound had more [[purchasing power]] in those days.', 'В те времена на фунт можно было купить больше.', 'Ein Pfund hatte damals mehr Kaufkraft.'),
    'en:m4:family-friendly': E('Is this film [[family-friendly]]?', 'Этот фильм можно смотреть всей семьёй?', 'Ist der Film familienfreundlich?'),
    'en:m4:wholesale-trade': E('After ten years in the [[wholesale trade]], she opened her own flower shop.', 'После десяти лет в оптовой торговле она открыла свой цветочный магазин.', 'Nach zehn Jahren im Großhandel eröffnete sie ihren eigenen Blumenladen.'),
    'en:m4:mail-order': E('My grandparents bought their first TV by [[mail order]].', 'Первый телевизор бабушка с дедушкой заказали по каталогу.', 'Meine Großeltern haben ihren ersten Fernseher beim Versandhandel bestellt.'),
    'en:m4:family-run-business': E('In a [[family-run business]], arguments continue at dinner.', 'В семейной фирме споры продолжаются за ужином.', 'In einem Familienbetrieb gehen die Diskussionen beim Abendessen weiter.'),
    'en:m4:agency-work': E('[[Agency work]] is flexible, but badly paid.', 'Работа через агентство даёт гибкость, но платят за неё мало.', 'Zeitarbeit ist flexibel, aber schlecht bezahlt.'),
    'en:m4:remuneration': E('The post is voluntary and carries no [[remuneration]].', 'Это должность на общественных началах, она не оплачивается.', 'Das Amt ist ehrenamtlich und wird nicht vergütet.'),
    'en:m4:bulk-discount': E('Is there a [[bulk discount]] on wedding cakes?', 'А на свадебные торты есть скидка за количество?', 'Gibt es Mengenrabatt auf Hochzeitstorten?'),
    'en:m4:payee': E('Write the name of the [[payee]] in capital letters.', 'Напишите имя получателя платежа печатными буквами.', 'Schreiben Sie den Namen des Zahlungsempfängers in Großbuchstaben.'),
    'en:m4:order-reference': E('Please quote your [[order reference]] when you call.', 'При звонке назовите, пожалуйста, номер заказа.', 'Bitte geben Sie bei Anrufen Ihre Bestellnummer an.'),
    'en:m4:forward-looking': E('The city needs [[forward-looking]] people, not nostalgia.', 'Городу нужны люди, которые смотрят вперёд, а не ностальгия.', 'Die Stadt braucht Leute mit Weitblick, keine Nostalgie.'),
    'en:x27:retailer': E('Small [[retailers]] can’t compete with such prices.', 'Мелкие магазины не могут тягаться с такими ценами.', 'Kleine Einzelhändler können mit solchen Preisen nicht mithalten.'),
    'en:x27:bankrupt': E('Three children and their hobbies will make us [[bankrupt]].', 'Трое детей с их увлечениями нас разорят.', 'Drei Kinder und ihre Hobbys machen uns noch bankrott.'),
    'en:w6:supply-and-demand': E('He explained [[supply and demand]] with ice cream and rain.', 'Спрос и предложение он объяснил на примере мороженого и дождя.', 'Er erklärte Angebot und Nachfrage am Beispiel von Eis und Regen.'),
    'en:w6:budget-deficit': E('The city can’t buy new buses because of its [[budget deficit]].', 'Из-за дефицита бюджета город не может купить новые автобусы.', 'Wegen ihres Haushaltsdefizits kann die Stadt keine neuen Busse kaufen.'),
    'en:w6:bargaining-power': E('Alone you have no [[bargaining power]].', 'В одиночку на переговорах ты ничего не добьёшься.', 'Allein hat man keine Verhandlungsmacht.'),
    'en:w6:cost-effective': E('Is it more [[cost-effective]] to hire a van or make ten trips?', 'Что выгоднее: арендовать фургон или съездить десять раз?', 'Ist es günstiger, einen Transporter zu mieten oder zehnmal zu fahren?'),
    'en:w6:bailout': E('The airline asked the state for a [[bailout]].', 'Авиакомпания попросила у государства денег на спасение.', 'Die Fluggesellschaft bat den Staat um ein Rettungspaket.'),
    'en:w6:venture': E('Opening a beach bar in Scotland was a risky [[venture]].', 'Открыть пляжный бар в Шотландии было рискованной затеей.', 'Eine Strandbar in Schottland zu eröffnen war ein riskantes Unternehmen.'),
    'en:w8:price-hike': E('After the [[price hike]] we started making our own bread.', 'После скачка цен мы стали печь хлеб сами.', 'Nach der Preiserhöhung haben wir angefangen, selbst Brot zu backen.'),
    'en:w8:consumer-spending': E('When people are worried, [[consumer spending]] falls.', 'Когда люди встревожены, они меньше тратят.', 'Wenn die Menschen sich Sorgen machen, sinken die Konsumausgaben.'),
    'en:w8:tax-cut': E('The party promised a [[tax cut]] and better hospitals.', 'Партия пообещала снизить налоги и улучшить больницы.', 'Die Partei versprach eine Steuersenkung und bessere Krankenhäuser.'),
    'en:w8:household-budget': E('The new puppy has ruined our [[household budget]].', 'Новый щенок пробил брешь в нашем семейном бюджете.', 'Der neue Welpe hat unser Haushaltsbudget ruiniert.'),
    'en:w8:bargain-hunter': E('As a true [[bargain hunter]], she knows every sale in town.', 'Как истинная охотница за скидками, она знает все распродажи в городе.', 'Als echte Schnäppchenjägerin kennt sie jeden Ausverkauf in der Stadt.'),
    // catalogue
    'en:approve:v:main': E('My mother doesn’t [[approve]] of my haircut.', 'Мама не одобряет мою стрижку.', 'Meine Mutter ist mit meiner Frisur nicht einverstanden.'),
    'en:arrange:v:main': E('She [[arranged]] the books by colour.', 'Она расставила книги по цветам.', 'Sie hat die Bücher nach Farben geordnet.', ['расставлять', 'anordnen']),
    'en:postpone:v:main': E('The match has been [[postponed]] until next Saturday.', 'Матч перенесли на следующую субботу.', 'Das Spiel wurde auf nächsten Samstag verschoben.'),
    'en:update:n:main': E('Give me an [[update]] as soon as you hear anything.', 'Сообщи мне новости, как только что-то узнаешь.', 'Gib mir Bescheid, sobald du etwas Neues hörst.', ['свежие новости', 'neuer Stand']),
    'en:attachment:n:main': E('Sorry, I forgot the [[attachment]]. Here it is.', 'Извините, забыл вложение. Вот оно.', 'Entschuldigung, ich habe den Anhang vergessen. Hier ist er.'),
    'en:find-out:phr:main': E('If Mum [[finds out]], we’re in trouble.', 'Если мама узнает, нам конец.', 'Wenn Mama das herausfindet, kriegen wir Ärger.'),
    'en:figure-out:phr:main': E('I can’t [[figure out]] how to open this box.', 'Никак не пойму, как открыть эту коробку.', 'Ich komme nicht dahinter, wie man diese Schachtel öffnet.'),
    'en:deal-with:phr:main': E('This chapter [[deals with]] the history of tea.', 'Эта глава посвящена истории чая.', 'Dieses Kapitel handelt von der Geschichte des Tees.', ['рассматривать (тему)', 'handeln von']),
    'en:get-back-to:phr:main': E('Can I [[get back to]] you tomorrow?', 'Можно я отвечу тебе завтра?', 'Kann ich mich morgen bei dir melden?'),
    'en:follow-up:phr:main': E('The doctor will [[follow up]] with you in two weeks.', 'Врач свяжется с вами через две недели.', 'Der Arzt meldet sich in zwei Wochen noch einmal bei Ihnen.'),
    'en:point-out:phr:main': E('He loves to [[point out]] other people’s mistakes.', 'Он обожает указывать на чужие ошибки.', 'Er weist gern auf die Fehler anderer hin.'),
    'en:make-a-decision:chunk:main': E('I can never [[make a decision]] when I’m hungry.', 'На голодный желудок я не способен ничего решить.', 'Mit leerem Magen kann ich nie eine Entscheidung treffen.'),
    'en:take-responsibility:chunk:main': E('At sixteen you should [[take responsibility]] for your own room.', 'В шестнадцать пора самому отвечать за свою комнату.', 'Mit sechzehn sollte man Verantwortung für sein Zimmer übernehmen.'),
    'en:pay-attention:chunk:main': E('Sorry, I wasn’t [[paying attention]].', 'Извини, я прослушал.', 'Entschuldige, ich habe nicht aufgepasst.'),
    'en:solve-a-problem:chunk:main': E('You can’t [[solve a problem]] by shouting at it.', 'Криком проблему не решить.', 'Man löst ein Problem nicht, indem man es anschreit.'),
    'en:reach-an-agreement:chunk:main': E('After an hour we [[reached an agreement]] about the window seat.', 'Через час мы договорились, кто сядет у окна.', 'Nach einer Stunde hatten wir uns über den Fensterplatz geeinigt.'),
    'en:conduct-an-investigation:chunk:main': E('Who ate the cake? I’ll have to [[conduct an investigation]].', 'Кто съел торт? Придётся провести расследование.', 'Wer hat den Kuchen gegessen? Ich muss eine Untersuchung durchführen.'),
    'en:as-a-result:chunk:main': E('He forgot his umbrella and, [[as a result]], caught a cold.', 'Он забыл зонт и в результате простудился.', 'Er vergaß seinen Schirm und erkältete sich infolgedessen.'),
    'en:from-now-on:chunk:main': E('[[From now on]], I’m only drinking decaf.', 'Отныне я пью только кофе без кофеина.', 'Ab jetzt trinke ich nur noch koffeinfreien Kaffee.'),
    'en:in-the-meantime:chunk:main': E('Dinner’s at eight. [[In the meantime]], have some olives.', 'Ужин в восемь. А пока угощайтесь оливками.', 'Um acht gibt es Essen. Nehmt euch in der Zwischenzeit ein paar Oliven.'),
    'en:would-you-mind:chunk:main': E('[[Would you mind]] closing the window? It’s freezing.', 'Вы не могли бы закрыть окно? Очень холодно.', 'Würde es Ihnen etwas ausmachen, das Fenster zu schließen? Es ist eiskalt.')
  });
})();
