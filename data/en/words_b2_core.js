/* English high-frequency words for B2–C1 that had no card yet: verbs. Every card has two examples and three collocations.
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
  function V(id, t, forms, level, ru, de, examples, colloc) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, de, examples, colloc);
  }
  /** New Words topic: placed after the last topic of the same level, in the same sidebar group. */
  function topic(t) {
    var list = P.config.TOPICS.words, at = -1;
    list.forEach(function (x, i) { if (x.level === t.level && !x.hidden) at = i; });
    t.group = at >= 0 ? list[at].group : 'Topics';
    list.splice(at < 0 ? list.length : at + 1, 0, t);
  }

  topic({ id: 'b2_core_change', name: 'Change & Make Happen', level: 'b2', desc: 'What makes things better, worse or different: enable, boost, amend, provoke, vanish.', scenario: { ru: 'я рассказываю, что изменилось в моём городе за последние десять лет. Ты спрашиваешь о причинах и последствиях.', de: 'Ich erzähle, was sich in meiner Stadt in den letzten zehn Jahren verändert hat. Du fragst nach Ursachen und Folgen.' } });
  GT.register({ tab: 'words', topic: 'b2_core_change', items: [
    V('en:w9:affect', 'affect', ['affects', 'affected', 'affected'], 'B2', 'влиять, затрагивать', 'beeinflussen, sich auswirken auf', [
      ex('Lack of sleep [[affects]] your memory.', 'Недосып влияет на память.', 'Schlafmangel wirkt sich auf das Gedächtnis aus.'),
      ex('Which areas were worst [[affected]] by the flood?', 'Какие районы сильнее всего пострадали от наводнения?', 'Welche Gebiete waren vom Hochwasser am stärksten betroffen?')
    ], [['badly affected', 'сильно пострадавший', 'schwer betroffen'], ['affect the outcome', 'повлиять на исход', 'das Ergebnis beeinflussen'], ['directly affect', 'непосредственно влиять', 'direkt betreffen']]),
    V('en:w9:alter', 'alter', ['alters', 'altered', 'altered'], 'B2', 'изменять, меняться', 'ändern, verändern', [
      ex('I had the trousers [[altered]] because they were too long.', 'Я отдал брюки подшить, потому что они были слишком длинные.', 'Ich habe die Hose ändern lassen, weil sie zu lang war.'),
      ex('Nothing you say will [[alter]] the facts.', 'Что бы ты ни сказал, фактов это не изменит.', 'Nichts, was du sagst, wird etwas an den Tatsachen ändern.')
    ], [['alter a plan', 'изменить план', 'einen Plan ändern'], ['alter the course of history', 'изменить ход истории', 'den Lauf der Geschichte verändern'], ['radically alter', 'радикально изменить', 'grundlegend verändern']]),
    V('en:w9:enable', 'enable', ['enables', 'enabled', 'enabled'], 'B2', 'давать возможность, позволять; включать (функцию)', 'ermöglichen, befähigen; aktivieren', [
      ex('The grant [[enabled]] her to finish her research.', 'Грант позволил ей закончить исследование.', 'Das Stipendium ermöglichte es ihr, ihre Forschung abzuschließen.'),
      ex('You need to [[enable]] location services first.', 'Сначала нужно включить геолокацию.', 'Sie müssen zuerst die Ortungsdienste aktivieren.')
    ], [['enable someone to do something', 'дать кому-либо возможность что-либо сделать', 'jemandem ermöglichen, etwas zu tun'], ['enable cookies', 'разрешить файлы cookie', 'Cookies zulassen'], ['enable access', 'обеспечить доступ', 'den Zugang ermöglichen']]),
    V('en:w9:ensure', 'ensure', ['ensures', 'ensured', 'ensured'], 'B2', 'обеспечивать, гарантировать', 'sicherstellen, gewährleisten', [
      ex('Please [[ensure]] that all windows are closed.', 'Пожалуйста, убедитесь, что все окна закрыты.', 'Bitte stellen Sie sicher, dass alle Fenster geschlossen sind.'),
      ex('A good map will [[ensure]] you don’t get lost.', 'С хорошей картой вы точно не заблудитесь.', 'Mit einer guten Karte verlaufen Sie sich garantiert nicht.')
    ], [['ensure safety', 'обеспечить безопасность', 'die Sicherheit gewährleisten'], ['ensure success', 'обеспечить успех', 'den Erfolg sichern'], ['ensure that', 'позаботиться о том, чтобы', 'dafür sorgen, dass']]),
    V('en:w9:achieve', 'achieve', ['achieves', 'achieved', 'achieved'], 'B2', 'достигать, добиваться', 'erreichen, erzielen', [
      ex('She [[achieved]] top marks in every subject.', 'Она получила высшие оценки по всем предметам.', 'Sie erreichte in jedem Fach Bestnoten.'),
      ex('What are you hoping to [[achieve]] by shouting?', 'Чего ты хочешь добиться криком?', 'Was willst du mit deinem Geschrei erreichen?')
    ], [['achieve a goal', 'достичь цели', 'ein Ziel erreichen'], ['achieve success', 'добиться успеха', 'Erfolg haben'], ['achieve good results', 'добиться хороших результатов', 'gute Ergebnisse erzielen']]),
    V('en:w9:boost', 'boost', ['boosts', 'boosted', 'boosted'], 'B2', 'повышать, стимулировать', 'steigern, ankurbeln', [
      ex('Winning the match [[boosted]] their confidence.', 'Победа в матче прибавила им уверенности.', 'Der Sieg stärkte ihr Selbstvertrauen.'),
      ex('The festival should [[boost]] local shops.', 'Фестиваль должен поддержать местные магазины.', 'Das Festival dürfte den Läden vor Ort Auftrieb geben.')
    ], [['boost sales', 'повысить продажи', 'den Umsatz steigern'], ['boost someone’s confidence', 'придать кому-либо уверенности', 'jemandes Selbstvertrauen stärken'], ['boost the economy', 'оживить экономику', 'die Wirtschaft ankurbeln']]),
    V('en:w9:broaden', 'broaden', ['broadens', 'broadened', 'broadened'], 'B2', 'расширять', 'erweitern, verbreitern', [
      ex('Living abroad [[broadened]] his outlook on life.', 'Жизнь за границей расширила его кругозор.', 'Das Leben im Ausland hat seinen Horizont erweitert.'),
      ex('The company wants to [[broaden]] its range of products.', 'Компания хочет расширить ассортимент.', 'Die Firma will ihr Sortiment erweitern.')
    ], [['broaden your horizons', 'расширить кругозор', 'seinen Horizont erweitern'], ['broaden the appeal', 'привлечь более широкую аудиторию', 'ein breiteres Publikum ansprechen'], ['broaden the search', 'расширить поиск', 'die Suche ausweiten']]),
    V('en:w9:enrich', 'enrich', ['enriches', 'enriched', 'enriched'], 'B2', 'обогащать', 'bereichern', [
      ex('Reading aloud to children [[enriches]] their vocabulary.', 'Чтение вслух обогащает словарный запас детей.', 'Vorlesen bereichert den Wortschatz von Kindern.'),
      ex('The flour is [[enriched]] with vitamins.', 'Мука обогащена витаминами.', 'Das Mehl ist mit Vitaminen angereichert.')
    ], [['enrich your life', 'обогатить жизнь', 'sein Leben bereichern'], ['enriched with iron', 'обогащённый железом', 'mit Eisen angereichert'], ['an enriching experience', 'обогащающий опыт', 'eine bereichernde Erfahrung']]),
    V('en:w9:expand', 'expand', ['expands', 'expanded', 'expanded'], 'B2', 'расширять(ся)', 'erweitern, (sich) ausdehnen', [
      ex('Metal [[expands]] when it gets hot.', 'При нагревании металл расширяется.', 'Metall dehnt sich aus, wenn es heiß wird.'),
      ex('They’re [[expanding]] into the Asian market.', 'Они выходят на азиатский рынок.', 'Sie expandieren auf den asiatischen Markt.')
    ], [['expand a business', 'расширить бизнес', 'ein Geschäft ausbauen'], ['expand rapidly', 'быстро расширяться', 'schnell wachsen'], ['expand on an idea', 'развить мысль', 'einen Gedanken weiter ausführen']]),
    V('en:w9:extend', 'extend', ['extends', 'extended', 'extended'], 'B2', 'продлевать, расширять; простираться', 'verlängern, ausdehnen; sich erstrecken', [
      ex('Could you [[extend]] the deadline by a week?', 'Не могли бы вы продлить срок на неделю?', 'Könnten Sie die Frist um eine Woche verlängern?'),
      ex('The forest [[extends]] as far as the river.', 'Лес тянется до самой реки.', 'Der Wald reicht bis zum Fluss.')
    ], [['extend a visa', 'продлить визу', 'ein Visum verlängern'], ['extend the kitchen', 'расширить кухню', 'die Küche vergrößern'], ['extend an invitation', 'направить приглашение (офиц.)', 'eine Einladung aussprechen']]),
    V('en:w9:widen', 'widen', ['widens', 'widened', 'widened'], 'B2', 'расширять(ся)', 'verbreitern, (sich) weiten', [
      ex('The road is being [[widened]] to add a cycle lane.', 'Дорогу расширяют, чтобы добавить велополосу.', 'Die Straße wird für einen Radweg verbreitert.'),
      ex('Her eyes [[widened]] in surprise.', 'Её глаза расширились от удивления.', 'Ihre Augen weiteten sich vor Überraschung.')
    ], [['widen the gap', 'увеличить разрыв', 'die Kluft vergrößern'], ['widen the road', 'расширить дорогу', 'die Straße verbreitern'], ['widen the choice', 'расширить выбор', 'die Auswahl vergrößern']]),
    V('en:w9:strengthen', 'strengthen', ['strengthens', 'strengthened', 'strengthened'], 'B2', 'укреплять, усиливать', 'stärken, verstärken', [
      ex('These exercises [[strengthen]] your back.', 'Эти упражнения укрепляют спину.', 'Diese Übungen stärken den Rücken.'),
      ex('The scandal only [[strengthened]] her determination to leave.', 'Скандал лишь укрепил её решимость уйти.', 'Der Skandal bestärkte sie nur in ihrem Entschluss zu gehen.')
    ], [['strengthen ties', 'укрепить связи', 'die Beziehungen stärken'], ['strengthen the muscles', 'укреплять мышцы', 'die Muskeln stärken'], ['strengthen an argument', 'усилить аргумент', 'ein Argument untermauern']]),
    V('en:w9:weaken', 'weaken', ['weakens', 'weakened', 'weakened'], 'B2', 'ослаблять, слабеть', 'schwächen, nachlassen', [
      ex('The illness had [[weakened]] his heart.', 'Болезнь ослабила его сердце.', 'Die Krankheit hatte sein Herz geschwächt.'),
      ex('The storm [[weakened]] as it moved inland.', 'Продвигаясь вглубь суши, шторм ослабел.', 'Der Sturm schwächte sich ab, als er ins Landesinnere zog.')
    ], [['weaken the economy', 'ослабить экономику', 'die Wirtschaft schwächen'], ['severely weakened', 'сильно ослабленный', 'stark geschwächt'], ['weaken someone’s position', 'ослабить чью-либо позицию', 'jemandes Position schwächen']]),
    V('en:w9:worsen', 'worsen', ['worsens', 'worsened', 'worsened'], 'B2', 'ухудшать(ся)', '(sich) verschlechtern, verschlimmern', [
      ex('The weather [[worsened]] during the night.', 'Ночью погода ухудшилась.', 'In der Nacht wurde das Wetter schlechter.'),
      ex('Scratching will only [[worsen]] the rash.', 'Если чесать, сыпь станет только хуже.', 'Durch Kratzen wird der Ausschlag nur schlimmer.')
    ], [['steadily worsen', 'неуклонно ухудшаться', 'sich stetig verschlechtern'], ['a worsening situation', 'ухудшающаяся ситуация', 'eine sich verschlechternde Lage'], ['worsen the problem', 'усугубить проблему', 'das Problem verschlimmern']]),
    V('en:w9:decline', 'decline', ['declines', 'declined', 'declined'], 'B2', 'снижаться; (вежливо) отклонять', 'zurückgehen; (höflich) ablehnen', [
      ex('The number of smokers has [[declined]] steadily.', 'Число курильщиков неуклонно снижается.', 'Die Zahl der Raucher ist stetig zurückgegangen.'),
      ex('She politely [[declined]] the offer.', 'Она вежливо отклонила предложение.', 'Sie lehnte das Angebot höflich ab.')
    ], [['decline sharply', 'резко снизиться', 'stark zurückgehen'], ['decline an invitation', 'отклонить приглашение', 'eine Einladung ablehnen'], ['decline to comment', 'отказаться от комментариев', 'keinen Kommentar abgeben']]),
    V('en:w9:decrease', 'decrease', ['decreases', 'decreased', 'decreased'], 'B2', 'уменьшать(ся), снижать(ся)', 'abnehmen, verringern', [
      ex('The population of the village is [[decreasing]].', 'Население деревни сокращается.', 'Die Einwohnerzahl des Dorfes nimmt ab.'),
      ex('A daily walk [[decreases]] the risk of heart disease.', 'Ежедневная прогулка снижает риск болезней сердца.', 'Ein täglicher Spaziergang verringert das Risiko von Herzkrankheiten.')
    ], [['decrease by half', 'сократиться вдвое', 'um die Hälfte abnehmen'], ['decrease in value', 'падать в цене', 'an Wert verlieren'], ['gradually decrease', 'постепенно уменьшаться', 'allmählich abnehmen']]),
    V('en:w9:reduce', 'reduce', ['reduces', 'reduced', 'reduced'], 'B2', 'сокращать, снижать', 'reduzieren, verringern', [
      ex('You should [[reduce]] your speed in the rain.', 'В дождь нужно снижать скорость.', 'Bei Regen sollte man langsamer fahren.'),
      ex('The coat was [[reduced]] from £120 to £70.', 'Пальто уценили со 120 до 70 фунтов.', 'Der Mantel war von 120 auf 70 Pfund reduziert.')
    ], [['reduce costs', 'сократить расходы', 'die Kosten senken'], ['reduce waste', 'сократить количество отходов', 'Abfall reduzieren'], ['reduce someone to tears', 'довести кого-либо до слёз', 'jemanden zum Weinen bringen']]),
    V('en:w9:lessen', 'lessen', ['lessens', 'lessened', 'lessened'], 'C1', 'уменьшать(ся), ослаблять', 'verringern, nachlassen', [
      ex('Nothing could [[lessen]] the shock of the news.', 'Ничто не могло смягчить шок от этой новости.', 'Nichts konnte den Schock dieser Nachricht mildern.'),
      ex('The pain [[lessened]] after a few hours.', 'Через несколько часов боль ослабла.', 'Nach einigen Stunden ließ der Schmerz nach.')
    ], [['lessen the impact', 'смягчить последствия', 'die Auswirkungen abmildern'], ['lessen the risk', 'снизить риск', 'das Risiko verringern'], ['lessen the burden', 'облегчить бремя', 'die Last verringern']]),
    V('en:w9:minimise', 'minimise', ['minimises', 'minimised', 'minimised'], 'B2', 'сводить к минимуму', 'minimieren, auf ein Minimum beschränken', [
      ex('We’ve booked early to [[minimise]] costs.', 'Мы забронировали заранее, чтобы свести расходы к минимуму.', 'Wir haben früh gebucht, um die Kosten gering zu halten.'),
      ex('Wear a helmet to [[minimise]] the risk of injury.', 'Надевайте шлем, чтобы свести к минимуму риск травмы.', 'Tragen Sie einen Helm, um das Verletzungsrisiko zu minimieren.')
    ], [['minimise the risk', 'свести риск к минимуму', 'das Risiko minimieren'], ['minimise the damage', 'минимизировать ущерб', 'den Schaden gering halten'], ['minimise a window', 'свернуть окно', 'ein Fenster minimieren']]),
    V('en:w9:limit', 'limit', ['limits', 'limited', 'limited'], 'B2', 'ограничивать', 'begrenzen, einschränken', [
      ex('I try to [[limit]] myself to two coffees a day.', 'Я стараюсь ограничиваться двумя чашками кофе в день.', 'Ich versuche, mich auf zwei Kaffee am Tag zu beschränken.'),
      ex('High walls [[limited]] our view of the garden.', 'Высокие стены ограничивали нам вид на сад.', 'Hohe Mauern schränkten den Blick auf den Garten ein.')
    ], [['limit the damage', 'ограничить ущерб', 'den Schaden begrenzen'], ['limit your intake', 'ограничить потребление', 'seinen Verbrauch einschränken'], ['be limited to', 'ограничиваться', 'beschränkt sein auf']]),
    V('en:w9:modify', 'modify', ['modifies', 'modified', 'modified'], 'B2', '(слегка) изменять, модифицировать', 'abändern, anpassen', [
      ex('He [[modified]] the recipe to make it less sweet.', 'Он немного изменил рецепт, чтобы было не так сладко.', 'Er wandelte das Rezept ab, damit es weniger süß wird.'),
      ex('The car has been [[modified]] for a disabled driver.', 'Машину переоборудовали для водителя с инвалидностью.', 'Das Auto wurde für einen behinderten Fahrer umgebaut.')
    ], [['genetically modified', 'генетически модифицированный', 'gentechnisch verändert'], ['modify your behaviour', 'изменить своё поведение', 'sein Verhalten anpassen'], ['slightly modified', 'слегка изменённый', 'leicht abgeändert']]),
    V('en:w9:amend', 'amend', ['amends', 'amended', 'amended'], 'C1', 'вносить поправки', '(ab)ändern, ergänzen', [
      ex('The contract was [[amended]] at the last minute.', 'В договор внесли поправки в последний момент.', 'Der Vertrag wurde in letzter Minute geändert.'),
      ex('Please [[amend]] the date on page two.', 'Пожалуйста, исправьте дату на второй странице.', 'Bitte korrigieren Sie das Datum auf Seite zwei.')
    ], [['amend the law', 'внести поправки в закон', 'das Gesetz ändern'], ['amend a document', 'внести правки в документ', 'ein Dokument ändern'], ['an amended version', 'исправленная версия', 'eine geänderte Fassung']]),
    V('en:w9:replace', 'replace', ['replaces', 'replaced', 'replaced'], 'B2', 'заменять', 'ersetzen, austauschen', [
      ex('The old boiler needs to be [[replaced]].', 'Старый котёл нужно заменить.', 'Der alte Heizkessel muss ausgetauscht werden.'),
      ex('No machine can [[replace]] a good nurse.', 'Никакая машина не заменит хорошую медсестру.', 'Keine Maschine kann eine gute Pflegekraft ersetzen.')
    ], [['replace the battery', 'заменить батарейку', 'die Batterie austauschen'], ['replace A with B', 'заменить А на Б', 'A durch B ersetzen'], ['hard to replace', 'трудно заменить', 'schwer zu ersetzen']]),
    V('en:w9:cause', 'cause', ['causes', 'caused', 'caused'], 'B2', 'вызывать, быть причиной', 'verursachen, auslösen', [
      ex('What [[caused]] the fire?', 'Что стало причиной пожара?', 'Was hat den Brand verursacht?'),
      ex('I’m sorry to [[cause]] you so much trouble.', 'Извините, что доставляю вам столько хлопот.', 'Tut mir leid, dass ich Ihnen so viel Mühe mache.')
    ], [['cause damage', 'причинить ущерб', 'Schaden anrichten'], ['cause problems', 'вызывать проблемы', 'Probleme verursachen'], ['cause concern', 'вызывать беспокойство', 'Anlass zur Sorge geben']]),
    V('en:w9:provoke', 'provoke', ['provokes', 'provoked', 'provoked'], 'B2', 'провоцировать, вызывать', 'provozieren, hervorrufen', [
      ex('His article [[provoked]] an angry reaction.', 'Его статья вызвала гневную реакцию.', 'Sein Artikel rief wütende Reaktionen hervor.'),
      ex('The dog won’t bite unless it’s [[provoked]].', 'Собака не укусит, если её не дразнить.', 'Der Hund beißt nicht, solange man ihn nicht reizt.')
    ], [['provoke a reaction', 'вызвать реакцию', 'eine Reaktion hervorrufen'], ['provoke an argument', 'спровоцировать ссору', 'einen Streit provozieren'], ['easily provoked', 'легко выходящий из себя', 'leicht reizbar']]),
    V('en:w9:arouse', 'arouse', ['arouses', 'aroused', 'aroused'], 'C1', 'пробуждать, вызывать (чувство)', 'wecken, erregen', [
      ex('His strange behaviour [[aroused]] suspicion.', 'Его странное поведение вызвало подозрения.', 'Sein seltsames Verhalten erregte Verdacht.'),
      ex('The title was chosen to [[arouse]] curiosity.', 'Название выбрали, чтобы пробудить любопытство.', 'Der Titel sollte Neugier wecken.')
    ], [['arouse interest', 'вызвать интерес', 'Interesse wecken'], ['arouse suspicion', 'вызвать подозрение', 'Verdacht erregen'], ['arouse sympathy', 'вызвать сочувствие', 'Mitgefühl wecken']]),
    V('en:w9:contribute', 'contribute', ['contributes', 'contributed', 'contributed'], 'B2', 'вносить вклад, способствовать (to)', 'beitragen (zu)', [
      ex('Everyone [[contributed]] five pounds towards the present.', 'Все скинулись на подарок по пять фунтов.', 'Jeder hat fünf Pfund zum Geschenk beigesteuert.'),
      ex('Stress may have [[contributed]] to his illness.', 'Возможно, его болезни способствовал стресс.', 'Stress könnte zu seiner Krankheit beigetragen haben.')
    ], [['contribute to a discussion', 'участвовать в обсуждении', 'sich an einer Diskussion beteiligen'], ['contribute money', 'внести деньги', 'Geld beisteuern'], ['a contributing factor', 'способствующий фактор', 'ein mitverantwortlicher Faktor']]),
    V('en:w9:influence', 'influence', ['influences', 'influenced', 'influenced'], 'B2', 'влиять', 'beeinflussen', [
      ex('Don’t let him [[influence]] your decision.', 'Не давай ему повлиять на твоё решение.', 'Lass dich von ihm nicht in deiner Entscheidung beeinflussen.'),
      ex('Her music was strongly [[influenced]] by jazz.', 'На её музыку сильно повлиял джаз.', 'Ihre Musik war stark vom Jazz beeinflusst.')
    ], [['strongly influence', 'сильно влиять', 'stark beeinflussen'], ['easily influenced', 'легко поддающийся влиянию', 'leicht beeinflussbar'], ['influence the result', 'повлиять на результат', 'das Ergebnis beeinflussen']]),
    V('en:w9:promote', 'promote', ['promotes', 'promoted', 'promoted'], 'B2', 'продвигать; повышать (в должности)', 'fördern, werben für; befördern', [
      ex('She was [[promoted]] to head of department.', 'Её повысили до начальника отдела.', 'Sie wurde zur Abteilungsleiterin befördert.'),
      ex('The city wants to [[promote]] cycling.', 'Город хочет популяризировать велосипед.', 'Die Stadt will das Radfahren fördern.')
    ], [['promote a product', 'рекламировать продукт', 'für ein Produkt werben'], ['promote healthy eating', 'пропагандировать здоровое питание', 'gesunde Ernährung fördern'], ['get promoted', 'получить повышение', 'befördert werden']]),
    V('en:w9:encourage', 'encourage', ['encourages', 'encouraged', 'encouraged'], 'B2', 'ободрять, побуждать', 'ermutigen, fördern', [
      ex('My aunt [[encouraged]] me to write.', 'Тётя поддерживала моё желание писать.', 'Meine Tante ermutigte mich zum Schreiben.'),
      ex('Warm, wet weather [[encourages]] mould.', 'Тёплая сырая погода способствует появлению плесени.', 'Warmes, feuchtes Wetter begünstigt Schimmel.')
    ], [['encourage someone to try', 'побуждать кого-либо попробовать', 'jemanden ermutigen, es zu versuchen'], ['be encouraged by', 'быть воодушевлённым', 'sich ermutigt fühlen durch'], ['actively encourage', 'активно поощрять', 'aktiv fördern']]),
    V('en:w9:eliminate', 'eliminate', ['eliminates', 'eliminated', 'eliminated'], 'B2', 'устранять, исключать', 'beseitigen, ausschließen', [
      ex('You can’t completely [[eliminate]] risk.', 'Полностью исключить риск невозможно.', 'Man kann Risiken nicht völlig ausschließen.'),
      ex('They were [[eliminated]] in the quarter-final.', 'Они выбыли в четвертьфинале.', 'Sie schieden im Viertelfinale aus.')
    ], [['eliminate errors', 'устранить ошибки', 'Fehler beseitigen'], ['eliminate a suspect', 'исключить подозреваемого', 'einen Verdächtigen ausschließen'], ['eliminate the need for', 'избавить от необходимости', 'überflüssig machen']]),
    V('en:w9:remove', 'remove', ['removes', 'removed', 'removed'], 'B2', 'удалять, убирать, снимать', 'entfernen, ausziehen', [
      ex('Please [[remove]] your shoes at the door.', 'Пожалуйста, снимайте обувь у двери.', 'Bitte ziehen Sie an der Tür die Schuhe aus.'),
      ex('This spray [[removes]] even old stains.', 'Этот спрей удаляет даже старые пятна.', 'Dieses Spray entfernt sogar alte Flecken.')
    ], [['remove a stain', 'вывести пятно', 'einen Fleck entfernen'], ['remove an obstacle', 'устранить препятствие', 'ein Hindernis beseitigen'], ['surgically removed', 'удалённый хирургически', 'operativ entfernt']]),
    V('en:w9:destroy', 'destroy', ['destroys', 'destroyed', 'destroyed'], 'B2', 'разрушать, уничтожать', 'zerstören, vernichten', [
      ex('The fire [[destroyed]] half the village.', 'Пожар уничтожил половину деревни.', 'Das Feuer zerstörte das halbe Dorf.'),
      ex('One lie can [[destroy]] years of trust.', 'Одна ложь может разрушить доверие, которое строили годами.', 'Eine einzige Lüge kann jahrelanges Vertrauen zerstören.')
    ], [['completely destroy', 'полностью разрушить', 'völlig zerstören'], ['destroy the evidence', 'уничтожить улики', 'die Beweise vernichten'], ['destroy someone’s hopes', 'разрушить чьи-либо надежды', 'jemandes Hoffnungen zunichtemachen']]),
    V('en:w9:harm', 'harm', ['harms', 'harmed', 'harmed'], 'B2', 'вредить, причинять вред', 'schaden, verletzen', [
      ex('The fish are caught without [[harming]] dolphins.', 'Рыбу ловят, не причиняя вреда дельфинам.', 'Die Fische werden gefangen, ohne Delfinen zu schaden.'),
      ex('The scandal [[harmed]] the club’s reputation.', 'Скандал повредил репутации клуба.', 'Der Skandal schadete dem Ruf des Vereins.')
    ], [['harm the environment', 'вредить окружающей среде', 'der Umwelt schaden'], ['seriously harm', 'серьёзно навредить', 'ernsthaft schaden'], ['harm someone’s chances', 'уменьшить чьи-либо шансы', 'jemandes Chancen schmälern']]),
    V('en:w9:spoil', 'spoil', ['spoils', 'spoilt', 'spoilt'], 'B2', 'портить; баловать', 'verderben; verwöhnen', [
      ex('Don’t tell me the ending, you’ll [[spoil]] it!', 'Не рассказывай, чем кончится, испортишь впечатление!', 'Verrat mir nicht das Ende, sonst verdirbst du mir den Spaß!'),
      ex('Grandparents love to [[spoil]] their grandchildren.', 'Бабушки и дедушки любят баловать внуков.', 'Großeltern verwöhnen ihre Enkel gern.')
    ], [['spoil the fun', 'испортить удовольствие', 'den Spaß verderben'], ['spoil your appetite', 'испортить аппетит', 'sich den Appetit verderben'], ['a spoilt child', 'избалованный ребёнок', 'ein verwöhntes Kind']]),
    V('en:w9:ruin', 'ruin', ['ruins', 'ruined', 'ruined'], 'B2', 'губить, портить', 'ruinieren, verderben', [
      ex('Rain [[ruined]] our picnic.', 'Дождь испортил нам пикник.', 'Der Regen hat unser Picknick verdorben.'),
      ex('The divorce nearly [[ruined]] him financially.', 'Развод чуть не разорил его.', 'Die Scheidung hätte ihn fast finanziell ruiniert.')
    ], [['ruin a surprise', 'испортить сюрприз', 'eine Überraschung verderben'], ['ruin your eyesight', 'испортить зрение', 'sich die Augen verderben'], ['ruin someone’s life', 'сломать кому-либо жизнь', 'jemandes Leben ruinieren']]),
    V('en:w9:collapse', 'collapse', ['collapses', 'collapsed', 'collapsed'], 'B2', 'рушиться, падать без сил', 'einstürzen, zusammenbrechen', [
      ex('The roof [[collapsed]] under the weight of the snow.', 'Крыша обрушилась под тяжестью снега.', 'Das Dach stürzte unter der Schneelast ein.'),
      ex('He [[collapsed]] on the sofa after work.', 'После работы он рухнул на диван.', 'Nach der Arbeit ließ er sich erschöpft aufs Sofa fallen.')
    ], [['collapse with exhaustion', 'свалиться от усталости', 'vor Erschöpfung zusammenbrechen'], ['the talks collapsed', 'переговоры сорвались', 'die Verhandlungen scheiterten'], ['suddenly collapse', 'внезапно рухнуть', 'plötzlich zusammenbrechen']]),
    V('en:w9:vanish', 'vanish', ['vanishes', 'vanished', 'vanished'], 'B2', 'исчезать', 'verschwinden', [
      ex('The last biscuit has mysteriously [[vanished]].', 'Последнее печенье таинственным образом исчезло.', 'Der letzte Keks ist auf rätselhafte Weise verschwunden.'),
      ex('The magician [[vanished]] in a cloud of smoke.', 'Фокусник исчез в облаке дыма.', 'Der Zauberer verschwand in einer Rauchwolke.')
    ], [['vanish without trace', 'бесследно исчезнуть', 'spurlos verschwinden'], ['vanish into thin air', 'раствориться в воздухе', 'sich in Luft auflösen'], ['vanish from sight', 'исчезнуть из виду', 'aus dem Blickfeld verschwinden']]),
    V('en:w9:fade', 'fade', ['fades', 'faded', 'faded'], 'B2', 'выцветать, угасать', 'verblassen, nachlassen', [
      ex('The curtains have [[faded]] in the sun.', 'Шторы выгорели на солнце.', 'Die Vorhänge sind in der Sonne ausgeblichen.'),
      ex('Hopes of finding survivors are [[fading]].', 'Надежды найти выживших тают.', 'Die Hoffnung, Überlebende zu finden, schwindet.')
    ], [['fade away', 'постепенно исчезнуть', 'langsam verschwinden'], ['faded jeans', 'выцветшие джинсы', 'verwaschene Jeans'], ['memories fade', 'воспоминания тускнеют', 'Erinnerungen verblassen']]),
    V('en:w9:occur', 'occur', ['occurs', 'occurred', 'occurred'], 'B2', 'происходить; приходить в голову (to)', 'sich ereignen; einfallen', [
      ex('The accident [[occurred]] just after midnight.', 'Авария произошла сразу после полуночи.', 'Der Unfall ereignete sich kurz nach Mitternacht.'),
      ex('It never [[occurred]] to me to ask.', 'Мне и в голову не пришло спросить.', 'Ich bin nie auf die Idee gekommen zu fragen.')
    ], [['occur naturally', 'встречаться в природе', 'natürlich vorkommen'], ['it occurred to me that', 'мне пришло в голову, что', 'mir fiel ein, dass'], ['occur frequently', 'часто случаться', 'häufig vorkommen']]),
    V('en:w9:remain', 'remain', ['remains', 'remained', 'remained'], 'B2', 'оставаться', 'bleiben', [
      ex('Please [[remain]] seated until the plane has stopped.', 'Пожалуйста, оставайтесь на местах до полной остановки самолёта.', 'Bitte bleiben Sie sitzen, bis das Flugzeug steht.'),
      ex('The cause of the crash [[remains]] unknown.', 'Причина катастрофы остаётся неизвестной.', 'Die Unfallursache ist weiterhin unbekannt.')
    ], [['remain silent', 'хранить молчание', 'schweigen'], ['remain calm', 'сохранять спокойствие', 'ruhig bleiben'], ['it remains to be seen', 'ещё посмотрим', 'das bleibt abzuwarten']]),
    V('en:w9:proceed', 'proceed', ['proceeds', 'proceeded', 'proceeded'], 'B2', 'продолжать, приступать; следовать', 'fortfahren, weitergehen', [
      ex('Passengers should [[proceed]] to gate 12.', 'Пассажирам следует пройти к выходу 12.', 'Die Passagiere werden gebeten, sich zu Gate 12 zu begeben.'),
      ex('She sat down and [[proceeded]] to tell us everything.', 'Она села и принялась всё нам рассказывать.', 'Sie setzte sich und begann, uns alles zu erzählen.')
    ], [['proceed with caution', 'действовать осторожно', 'vorsichtig vorgehen'], ['proceed to checkout', 'перейти к оплате', 'zur Kasse gehen'], ['decide how to proceed', 'решить, как действовать дальше', 'über das weitere Vorgehen entscheiden']]),
    V('en:w9:launch', 'launch', ['launches', 'launched', 'launched'], 'B2', 'запускать, начинать', 'starten, auf den Markt bringen', [
      ex('The company is [[launching]] a new app in May.', 'В мае компания запускает новое приложение.', 'Die Firma bringt im Mai eine neue App heraus.'),
      ex('Police have [[launched]] an investigation.', 'Полиция начала расследование.', 'Die Polizei hat Ermittlungen aufgenommen.')
    ], [['launch a product', 'выпустить продукт', 'ein Produkt auf den Markt bringen'], ['launch a campaign', 'начать кампанию', 'eine Kampagne starten'], ['launch a rocket', 'запустить ракету', 'eine Rakete starten']]),
    V('en:w9:establish', 'establish', ['establishes', 'established', 'established'], 'B2', 'основывать, устанавливать', 'gründen, feststellen', [
      ex('The school was [[established]] in 1870.', 'Школа была основана в 1870 году.', 'Die Schule wurde 1870 gegründet.'),
      ex('Doctors couldn’t [[establish]] the cause of death.', 'Врачи не смогли установить причину смерти.', 'Die Ärzte konnten die Todesursache nicht feststellen.')
    ], [['establish contact', 'установить контакт', 'Kontakt herstellen'], ['establish the facts', 'установить факты', 'die Tatsachen feststellen'], ['a well-established company', 'солидная компания', 'ein etabliertes Unternehmen']]),
    V('en:w9:introduce', 'introduce', ['introduces', 'introduced', 'introduced'], 'B2', 'вводить; представлять', 'einführen; vorstellen', [
      ex('The school has [[introduced]] a ban on phones.', 'В школе ввели запрет на телефоны.', 'Die Schule hat ein Handyverbot eingeführt.'),
      ex('Let me [[introduce]] you to my parents.', 'Позволь познакомить тебя с моими родителями.', 'Ich möchte dich meinen Eltern vorstellen.')
    ], [['introduce a rule', 'ввести правило', 'eine Regel einführen'], ['introduce yourself', 'представиться', 'sich vorstellen'], ['introduce changes', 'вносить изменения', 'Änderungen einführen']]),
    V('en:w9:speed-up', 'speed up', ['speeds up', 'sped up', 'sped up'], 'B2', 'ускорять(ся)', 'beschleunigen, schneller werden', [
      ex('Can’t we [[speed]] things [[up]] a bit?', 'Нельзя ли немного ускориться?', 'Können wir das nicht etwas beschleunigen?'),
      ex('The driver [[sped up]] when the light turned amber.', 'Водитель прибавил скорость, когда загорелся жёлтый.', 'Der Fahrer gab Gas, als die Ampel gelb wurde.')
    ], [['speed up the process', 'ускорить процесс', 'den Vorgang beschleunigen'], ['speed up delivery', 'ускорить доставку', 'die Lieferung beschleunigen'], ['speed up on the motorway', 'разогнаться на автостраде', 'auf der Autobahn beschleunigen']]),
    V('en:w9:intensify', 'intensify', ['intensifies', 'intensified', 'intensified'], 'C1', 'усиливать(ся)', '(sich) verstärken, intensivieren', [
      ex('The search [[intensified]] as darkness fell.', 'С наступлением темноты поиски активизировались.', 'Bei Einbruch der Dunkelheit wurde die Suche intensiviert.'),
      ex('Roasting [[intensifies]] the flavour of the peppers.', 'Запекание усиливает вкус перца.', 'Durch das Rösten wird der Geschmack der Paprika intensiver.')
    ], [['intensify efforts', 'усилить старания', 'die Anstrengungen verstärken'], ['the pain intensified', 'боль усилилась', 'der Schmerz wurde stärker'], ['intensify pressure', 'усилить давление', 'den Druck erhöhen']]),
    V('en:w9:prolong', 'prolong', ['prolongs', 'prolonged', 'prolonged'], 'C1', 'продлевать, затягивать', 'verlängern, in die Länge ziehen', [
      ex('There’s no point in [[prolonging]] this argument.', 'Нет смысла затягивать этот спор.', 'Es hat keinen Sinn, diesen Streit in die Länge zu ziehen.'),
      ex('The drug can [[prolong]] patients’ lives by years.', 'Лекарство может продлить жизнь пациентов на годы.', 'Das Medikament kann das Leben der Patienten um Jahre verlängern.')
    ], [['prolong life', 'продлить жизнь', 'das Leben verlängern'], ['prolong the agony', 'продлевать мучения', 'die Qual verlängern'], ['a prolonged absence', 'длительное отсутствие', 'eine längere Abwesenheit']])
  ] });

  topic({ id: 'b2_core_think', name: 'Say, Think & Judge', level: 'b2', desc: 'Verbs for opinions, doubts and claims: assume, anticipate, indicate, urge, convince.', scenario: { ru: 'мы обсуждаем спорную идею. Ты сомневаешься и задаёшь вопросы, а я объясняю своё мнение и убеждаю тебя.', de: 'Wir diskutieren über eine umstrittene Idee. Du zweifelst und stellst Fragen, ich erkläre meine Meinung und will dich überzeugen.' } });
  GT.register({ tab: 'words', topic: 'b2_core_think', items: [
    V('en:w9:assume', 'assume', ['assumes', 'assumed', 'assumed'], 'B2', 'предполагать, исходить из того', 'annehmen, davon ausgehen', [
      ex('I [[assumed]] you knew each other.', 'Я думал, что вы знакомы.', 'Ich bin davon ausgegangen, dass ihr euch kennt.'),
      ex('Let’s [[assume]] for a moment that he’s telling the truth.', 'Предположим на минуту, что он говорит правду.', 'Nehmen wir einmal an, dass er die Wahrheit sagt.')
    ], [['safely assume', 'смело предполагать', 'getrost annehmen'], ['assume responsibility', 'взять на себя ответственность', 'die Verantwortung übernehmen'], ['assume the worst', 'предполагать худшее', 'vom Schlimmsten ausgehen']]),
    V('en:w9:presume', 'presume', ['presumes', 'presumed', 'presumed'], 'C1', 'полагать, предполагать', 'vermuten, annehmen', [
      ex('I [[presume]] you’ve already eaten?', 'Полагаю, вы уже поели?', 'Ich nehme an, Sie haben schon gegessen?'),
      ex('Three sailors are missing, [[presumed]] dead.', 'Трое моряков пропали без вести, предположительно погибли.', 'Drei Seeleute werden vermisst und sind vermutlich tot.')
    ], [['presumed innocent', 'считается невиновным', 'als unschuldig geltend'], ['I presume so', 'полагаю, что да', 'das nehme ich an'], ['wrongly presume', 'ошибочно полагать', 'fälschlicherweise annehmen']]),
    V('en:w9:anticipate', 'anticipate', ['anticipates', 'anticipated', 'anticipated'], 'B2', 'ожидать, предвидеть', 'erwarten, vorhersehen', [
      ex('We don’t [[anticipate]] any problems.', 'Мы не ожидаем никаких проблем.', 'Wir rechnen nicht mit Problemen.'),
      ex('A good waiter [[anticipates]] what guests need.', 'Хороший официант предугадывает желания гостей.', 'Ein guter Kellner ahnt voraus, was die Gäste brauchen.')
    ], [['as anticipated', 'как и ожидалось', 'wie erwartet'], ['eagerly anticipated', 'долгожданный', 'mit Spannung erwartet'], ['anticipate a problem', 'предвидеть проблему', 'ein Problem vorhersehen']]),
    V('en:w9:expect', 'expect', ['expects', 'expected', 'expected'], 'B1', 'ожидать', 'erwarten', [
      ex('We’re [[expecting]] guests this evening.', 'Сегодня вечером мы ждём гостей.', 'Wir erwarten heute Abend Gäste.'),
      ex('You can’t [[expect]] a child to sit still for hours.', 'Нельзя ожидать, что ребёнок часами будет сидеть спокойно.', 'Man kann nicht erwarten, dass ein Kind stundenlang still sitzt.')
    ], [['be expecting a baby', 'ждать ребёнка', 'ein Baby erwarten'], ['as expected', 'как и ожидалось', 'wie erwartet'], ['expect too much', 'ожидать слишком многого', 'zu viel erwarten']]),
    V('en:w9:reckon', 'reckon', ['reckons', 'reckoned', 'reckoned'], 'B2', 'считать, полагать (разг.)', 'meinen, schätzen', [
      ex('I [[reckon]] it’ll take about an hour.', 'Думаю, это займёт около часа.', 'Ich schätze, das dauert ungefähr eine Stunde.'),
      ex('What do you [[reckon]]? Shall we go?', 'Как думаешь? Пойдём?', 'Was meinst du? Sollen wir gehen?')
    ], [['what do you reckon?', 'как думаешь?', 'was meinst du?'], ['reckon with', 'считаться с', 'rechnen mit'], ['I reckon so', 'думаю, да', 'ich denke schon']]),
    V('en:w9:suppose', 'suppose', ['supposes', 'supposed', 'supposed'], 'B1', 'полагать, предполагать', 'annehmen, vermuten', [
      ex('I [[suppose]] you’re right.', 'Пожалуй, ты прав.', 'Du hast wohl recht.'),
      ex('[[Suppose]] you won a million. What would you do?', 'Предположим, ты выиграл миллион. Что бы ты сделал?', 'Angenommen, du gewinnst eine Million. Was würdest du tun?')
    ], [['I suppose so', 'наверное, да', 'ich glaube schon'], ['be supposed to', '(кто-либо) должен (по плану, по правилам)', 'sollen'], ['I don’t suppose you could …?', 'вы случайно не могли бы …?', 'Sie könnten nicht zufällig …?']]),
    V('en:w9:regard', 'regard', ['regards', 'regarded', 'regarded'], 'B2', 'рассматривать, считать (as)', 'betrachten (als)', [
      ex('He’s widely [[regarded]] as a genius.', 'Многие считают его гением.', 'Er gilt weithin als Genie.'),
      ex('She [[regarded]] me with suspicion.', 'Она смотрела на меня с подозрением.', 'Sie betrachtete mich misstrauisch.')
    ], [['highly regarded', 'высоко ценимый', 'hoch angesehen'], ['regard as a friend', 'считать другом', 'als Freund betrachten'], ['as regards', 'что касается', 'was … betrifft']]),
    V('en:w9:recognise', 'recognise', ['recognises', 'recognised', 'recognised'], 'B2', 'узнавать; признавать', 'erkennen; anerkennen', [
      ex('I hardly [[recognised]] you with short hair.', 'Я с трудом узнал тебя с короткой стрижкой.', 'Mit den kurzen Haaren hätte ich dich fast nicht erkannt.'),
      ex('Is your diploma [[recognised]] here?', 'Твой диплом здесь признаётся?', 'Wird dein Abschluss hier anerkannt?')
    ], [['recognise a face', 'узнать лицо', 'ein Gesicht erkennen'], ['widely recognised', 'общепризнанный', 'allgemein anerkannt'], ['recognise the need', 'признать необходимость', 'die Notwendigkeit erkennen']]),
    V('en:w9:identify', 'identify', ['identifies', 'identified', 'identified'], 'B2', 'определять, опознавать', 'identifizieren, erkennen', [
      ex('The victim hasn’t been [[identified]] yet.', 'Жертву ещё не опознали.', 'Das Opfer wurde noch nicht identifiziert.'),
      ex('We need to [[identify]] what went wrong.', 'Нам нужно определить, что пошло не так.', 'Wir müssen herausfinden, was schiefgelaufen ist.')
    ], [['identify a problem', 'выявить проблему', 'ein Problem erkennen'], ['identify with a character', 'отождествлять себя с героем', 'sich mit einer Figur identifizieren'], ['identify the cause', 'установить причину', 'die Ursache feststellen']]),
    V('en:w9:interpret', 'interpret', ['interprets', 'interpreted', 'interpreted'], 'B2', 'толковать; переводить устно', 'interpretieren; dolmetschen', [
      ex('I [[interpreted]] his silence as a no.', 'Я истолковал его молчание как отказ.', 'Ich deutete sein Schweigen als Nein.'),
      ex('She [[interprets]] for the police.', 'Она работает устным переводчиком в полиции.', 'Sie dolmetscht für die Polizei.')
    ], [['interpret the data', 'интерпретировать данные', 'die Daten auswerten'], ['interpret a dream', 'истолковать сон', 'einen Traum deuten'], ['be open to interpretation', 'допускать разные толкования', 'Interpretationssache sein']]),
    V('en:w9:determine', 'determine', ['determines', 'determined', 'determined'], 'B2', 'определять, устанавливать', 'bestimmen, ermitteln', [
      ex('Your diet [[determines]] how you feel.', 'От питания зависит, как ты себя чувствуешь.', 'Die Ernährung bestimmt, wie man sich fühlt.'),
      ex('Tests will [[determine]] whether the water is safe.', 'Анализы покажут, безопасна ли вода.', 'Tests werden zeigen, ob das Wasser unbedenklich ist.')
    ], [['determine the cause', 'определить причину', 'die Ursache ermitteln'], ['genetically determined', 'генетически обусловленный', 'genetisch bedingt'], ['determine the price', 'определять цену', 'den Preis bestimmen']]),
    V('en:w9:calculate', 'calculate', ['calculates', 'calculated', 'calculated'], 'B2', 'вычислять, рассчитывать', 'berechnen, ausrechnen', [
      ex('The app [[calculates]] how many calories you burn.', 'Приложение считает, сколько калорий вы сжигаете.', 'Die App berechnet, wie viele Kalorien man verbrennt.'),
      ex('We [[calculated]] that the trip would cost £300.', 'Мы подсчитали, что поездка обойдётся в 300 фунтов.', 'Wir haben ausgerechnet, dass die Reise 300 Pfund kosten würde.')
    ], [['calculate the cost', 'рассчитать стоимость', 'die Kosten berechnen'], ['a calculated risk', 'обдуманный риск', 'ein kalkuliertes Risiko'], ['roughly calculate', 'примерно подсчитать', 'grob überschlagen']]),
    V('en:w9:examine', 'examine', ['examines', 'examined', 'examined'], 'B2', 'осматривать, изучать', 'untersuchen, prüfen', [
      ex('The doctor [[examined]] his knee.', 'Врач осмотрел его колено.', 'Die Ärztin untersuchte sein Knie.'),
      ex('The book [[examines]] the causes of the war.', 'Книга исследует причины войны.', 'Das Buch untersucht die Ursachen des Krieges.')
    ], [['examine closely', 'внимательно изучить', 'genau untersuchen'], ['examine a patient', 'осмотреть пациента', 'einen Patienten untersuchen'], ['examine the evidence', 'изучить доказательства', 'die Beweise prüfen']]),
    V('en:w9:explore', 'explore', ['explores', 'explored', 'explored'], 'B2', 'исследовать, изучать', 'erkunden, erforschen', [
      ex('We spent the day [[exploring]] the old town.', 'Мы целый день осматривали старый город.', 'Wir haben den ganzen Tag die Altstadt erkundet.'),
      ex('Let’s [[explore]] all the options before deciding.', 'Давай рассмотрим все варианты, прежде чем решать.', 'Lass uns alle Möglichkeiten prüfen, bevor wir entscheiden.')
    ], [['explore a cave', 'исследовать пещеру', 'eine Höhle erkunden'], ['explore the possibilities', 'изучить возможности', 'die Möglichkeiten ausloten'], ['explore an idea', 'развить идею', 'einer Idee nachgehen']]),
    V('en:w9:reflect', 'reflect', ['reflects', 'reflected', 'reflected'], 'B2', 'отражать; размышлять (on)', 'widerspiegeln; nachdenken (über)', [
      ex('The lake [[reflected]] the mountains.', 'В озере отражались горы.', 'Im See spiegelten sich die Berge.'),
      ex('Take some time to [[reflect]] on what you’ve learnt.', 'Найди время подумать над тем, чему ты научился.', 'Nimm dir Zeit, über das Gelernte nachzudenken.')
    ], [['reflect reality', 'отражать реальность', 'die Wirklichkeit widerspiegeln'], ['reflect badly on', 'бросать тень на', 'ein schlechtes Licht werfen auf'], ['time to reflect', 'время на размышления', 'Zeit zum Nachdenken']]),
    V('en:w9:recall', 'recall', ['recalls', 'recalled', 'recalled'], 'B2', 'вспоминать; отзывать (товар)', 'sich erinnern an; zurückrufen', [
      ex('I can’t [[recall]] his exact words.', 'Не могу вспомнить его точных слов.', 'An seine genauen Worte kann ich mich nicht erinnern.'),
      ex('Thousands of cars were [[recalled]] because of faulty brakes.', 'Тысячи машин отозвали из-за неисправных тормозов.', 'Tausende Autos wurden wegen defekter Bremsen zurückgerufen.')
    ], [['as far as I recall', 'насколько я помню', 'soweit ich mich erinnere'], ['vaguely recall', 'смутно припоминать', 'sich vage erinnern'], ['recall a product', 'отозвать товар', 'ein Produkt zurückrufen']]),
    V('en:w9:remind', 'remind', ['reminds', 'reminded', 'reminded'], 'B1', 'напоминать', 'erinnern', [
      ex('[[Remind]] me to call the dentist.', 'Напомни мне позвонить стоматологу.', 'Erinnere mich daran, den Zahnarzt anzurufen.'),
      ex('This song [[reminds]] me of last summer.', 'Эта песня напоминает мне о прошлом лете.', 'Dieses Lied erinnert mich an den letzten Sommer.')
    ], [['remind someone about', 'напомнить кому-либо о', 'jemanden erinnern an'], ['remind someone of', 'напоминать кому-либо (о чём-либо)', 'jemanden denken lassen an'], ['that reminds me', 'кстати, вспомнил', 'da fällt mir ein']]),
    V('en:w9:admit', 'admit', ['admits', 'admitted', 'admitted'], 'B2', 'признавать(ся); впускать', 'zugeben; hereinlassen', [
      ex('He [[admitted]] breaking the window.', 'Он признался, что разбил окно.', 'Er gab zu, das Fenster zerbrochen zu haben.'),
      ex('She was [[admitted]] to hospital last night.', 'Вчера вечером её положили в больницу.', 'Sie wurde gestern Abend ins Krankenhaus eingeliefert.')
    ], [['admit defeat', 'признать поражение', 'sich geschlagen geben'], ['I must admit', 'должен признаться', 'ich muss zugeben'], ['admit a mistake', 'признать ошибку', 'einen Fehler eingestehen']]),
    V('en:w9:argue', 'argue', ['argues', 'argued', 'argued'], 'B1', 'спорить, ссориться; утверждать', '(sich) streiten; argumentieren', [
      ex('My brothers [[argue]] about everything.', 'Мои братья спорят обо всём.', 'Meine Brüder streiten sich über alles.'),
      ex('Critics [[argue]] that the law goes too far.', 'Критики утверждают, что закон заходит слишком далеко.', 'Kritiker argumentieren, dass das Gesetz zu weit geht.')
    ], [['argue about money', 'ссориться из-за денег', 'sich um Geld streiten'], ['argue in favour of', 'выступать за', 'sich aussprechen für'], ['argue that', 'утверждать, что', 'argumentieren, dass']]),
    V('en:w9:indicate', 'indicate', ['indicates', 'indicated', 'indicated'], 'B2', 'указывать, показывать; включать поворотник', 'anzeigen, darauf hindeuten; blinken', [
      ex('Studies [[indicate]] that naps improve memory.', 'Исследования показывают, что дневной сон улучшает память.', 'Studien deuten darauf hin, dass ein Mittagsschlaf das Gedächtnis verbessert.'),
      ex('He turned left without [[indicating]].', 'Он повернул налево, не включив поворотник.', 'Er bog links ab, ohne zu blinken.')
    ], [['clearly indicate', 'ясно указывать', 'deutlich zeigen'], ['indicate a problem', 'указывать на проблему', 'auf ein Problem hinweisen'], ['as indicated below', 'как указано ниже', 'wie unten angegeben']]),
    V('en:w9:announce', 'announce', ['announces', 'announced', 'announced'], 'B2', 'объявлять', 'ankündigen, bekannt geben', [
      ex('They [[announced]] their engagement last week.', 'На прошлой неделе они объявили о помолвке.', 'Letzte Woche gaben sie ihre Verlobung bekannt.'),
      ex('The pilot [[announced]] a two-hour delay.', 'Пилот объявил о двухчасовой задержке.', 'Der Pilot kündigte zwei Stunden Verspätung an.')
    ], [['announce the results', 'объявить результаты', 'die Ergebnisse bekannt geben'], ['officially announce', 'официально объявить', 'offiziell verkünden'], ['announce plans', 'объявить о планах', 'Pläne ankündigen']]),
    V('en:w9:declare', 'declare', ['declares', 'declared', 'declared'], 'B2', 'объявлять, заявлять; декларировать', 'erklären; verzollen, angeben', [
      ex('She [[declared]] that she would never eat meat again.', 'Она заявила, что больше никогда не будет есть мясо.', 'Sie erklärte, nie wieder Fleisch zu essen.'),
      ex('Do you have anything to [[declare]]?', 'У вас есть что декларировать?', 'Haben Sie etwas zu verzollen?')
    ], [['declare war', 'объявить войну', 'den Krieg erklären'], ['declare your income', 'декларировать доход', 'sein Einkommen angeben'], ['declare a state of emergency', 'объявить чрезвычайное положение', 'den Notstand ausrufen']]),
    V('en:w9:describe', 'describe', ['describes', 'described', 'described'], 'B1', 'описывать', 'beschreiben', [
      ex('Can you [[describe]] the man you saw?', 'Можете описать мужчину, которого вы видели?', 'Können Sie den Mann beschreiben, den Sie gesehen haben?'),
      ex('Friends [[describe]] her as funny and direct.', 'Друзья говорят, что она остроумная и прямолинейная.', 'Freunde beschreiben sie als witzig und direkt.')
    ], [['describe in detail', 'подробно описать', 'ausführlich beschreiben'], ['hard to describe', 'трудно описать', 'schwer zu beschreiben'], ['describe as', 'называть, характеризовать как', 'bezeichnen als']]),
    V('en:w9:refer', 'refer', ['refers', 'referred', 'referred'], 'B2', 'ссылаться, относиться (to); направлять', 'sich beziehen (auf); überweisen', [
      ex('The doctor [[referred]] me to a specialist.', 'Врач направил меня к специалисту.', 'Der Arzt überwies mich an einen Spezialisten.'),
      ex('Which letter are you [[referring]] to?', 'О каком письме вы говорите?', 'Auf welchen Brief beziehen Sie sich?')
    ], [['refer to a dictionary', 'обратиться к словарю', 'in einem Wörterbuch nachschlagen'], ['refer to someone as', 'называть кого-либо', 'jemanden bezeichnen als'], ['refer back to', 'вернуться к', 'zurückkommen auf']]),
    V('en:w9:comment', 'comment', ['comments', 'commented', 'commented'], 'B2', 'комментировать, высказываться (on)', 'kommentieren, sich äußern (zu)', [
      ex('Nobody [[commented]] on my new haircut.', 'Никто ничего не сказал о моей новой стрижке.', 'Niemand hat etwas zu meiner neuen Frisur gesagt.'),
      ex('The minister refused to [[comment]].', 'Министр отказался от комментариев.', 'Der Minister wollte sich nicht äußern.')
    ], [['comment on a post', 'прокомментировать пост', 'einen Beitrag kommentieren'], ['decline to comment', 'отказаться от комментариев', 'keine Stellungnahme abgeben'], ['comment briefly', 'коротко прокомментировать', 'sich kurz äußern']]),
    V('en:w9:criticise', 'criticise', ['criticises', 'criticised', 'criticised'], 'B2', 'критиковать', 'kritisieren', [
      ex('He can’t stand being [[criticised]].', 'Он терпеть не может, когда его критикуют.', 'Er verträgt keine Kritik.'),
      ex('The report [[criticises]] the police for acting too slowly.', 'Отчёт критикует полицию за медлительность.', 'Der Bericht kritisiert die Polizei, weil sie zu langsam gehandelt hat.')
    ], [['sharply criticise', 'резко критиковать', 'scharf kritisieren'], ['criticise someone for', 'критиковать кого-либо за', 'jemanden kritisieren für'], ['publicly criticise', 'публично критиковать', 'öffentlich kritisieren']]),
    V('en:w9:complain', 'complain', ['complains', 'complained', 'complained'], 'B1', 'жаловаться', 'sich beschweren, klagen', [
      ex('If the soup’s cold, [[complain]]!', 'Если суп холодный, пожалуйся!', 'Wenn die Suppe kalt ist, beschwer dich!'),
      ex('She’s been [[complaining]] of headaches all week.', 'Она всю неделю жалуется на головную боль.', 'Sie klagt schon die ganze Woche über Kopfschmerzen.')
    ], [['complain about the noise', 'жаловаться на шум', 'sich über den Lärm beschweren'], ['complain to the manager', 'пожаловаться управляющему', 'sich beim Chef beschweren'], ['can’t complain', 'грех жаловаться', 'kann nicht klagen']]),
    V('en:w9:convince', 'convince', ['convinces', 'convinced', 'convinced'], 'B2', 'убеждать', 'überzeugen', [
      ex('You’ll never [[convince]] her that she’s wrong.', 'Ты никогда не убедишь её, что она неправа.', 'Du wirst sie nie davon überzeugen, dass sie sich irrt.'),
      ex('I’m not [[convinced]] this is the best route.', 'Я не уверен, что это лучший маршрут.', 'Ich bin nicht überzeugt, dass das der beste Weg ist.')
    ], [['firmly convinced', 'твёрдо убеждённый', 'fest überzeugt'], ['convince someone to stay', 'уговорить кого-либо остаться', 'jemanden überreden zu bleiben'], ['a convincing argument', 'убедительный довод', 'ein überzeugendes Argument']]),
    V('en:w9:assure', 'assure', ['assures', 'assured', 'assured'], 'B2', 'заверять, уверять', 'versichern, zusichern', [
      ex('I can [[assure]] you that it’s perfectly safe.', 'Уверяю вас, это совершенно безопасно.', 'Ich kann Ihnen versichern, dass es völlig ungefährlich ist.'),
      ex('She [[assured]] me she’d be there on time.', 'Она заверила меня, что придёт вовремя.', 'Sie versicherte mir, dass sie pünktlich da sein würde.')
    ], [['rest assured', 'не сомневайтесь', 'seien Sie versichert'], ['assure someone of', 'заверить кого-либо в', 'jemandem etwas zusichern'], ['let me assure you', 'позвольте вас заверить', 'ich versichere Ihnen']]),
    V('en:w9:warn', 'warn', ['warns', 'warned', 'warned'], 'B1', 'предупреждать', 'warnen', [
      ex('I [[warned]] you not to touch it!', 'Я же предупреждал тебя не трогать!', 'Ich habe dich davor gewarnt, es anzufassen!'),
      ex('Signs [[warn]] drivers about deer.', 'Знаки предупреждают водителей об оленях.', 'Schilder warnen Autofahrer vor Rehen.')
    ], [['warn against', 'предостерегать от', 'warnen vor'], ['warn in advance', 'предупредить заранее', 'vorher warnen'], ['be warned', 'имейте в виду', 'seien Sie gewarnt']]),
    V('en:w9:urge', 'urge', ['urges', 'urged', 'urged'], 'B2', 'настоятельно советовать, призывать', 'drängen, eindringlich bitten', [
      ex('Her friends [[urged]] her to see a doctor.', 'Друзья настоятельно советовали ей пойти к врачу.', 'Ihre Freunde drängten sie, zum Arzt zu gehen.'),
      ex('Police are [[urging]] witnesses to come forward.', 'Полиция призывает свидетелей откликнуться.', 'Die Polizei bittet Zeugen dringend, sich zu melden.')
    ], [['urge caution', 'призывать к осторожности', 'zur Vorsicht mahnen'], ['strongly urge', 'настоятельно призывать', 'dringend raten'], ['urge someone to act', 'призывать кого-либо действовать', 'jemanden zum Handeln drängen']]),
    V('en:w9:recommend', 'recommend', ['recommends', 'recommended', 'recommended'], 'B1', 'рекомендовать', 'empfehlen', [
      ex('Can you [[recommend]] a good dentist?', 'Можешь порекомендовать хорошего стоматолога?', 'Kannst du einen guten Zahnarzt empfehlen?'),
      ex('I’d [[recommend]] booking a table.', 'Я бы рекомендовал забронировать столик.', 'Ich würde empfehlen, einen Tisch zu reservieren.')
    ], [['highly recommend', 'настоятельно рекомендовать', 'wärmstens empfehlen'], ['recommend doing something', 'рекомендовать что-либо сделать', 'empfehlen, etwas zu tun'], ['the recommended dose', 'рекомендуемая доза', 'die empfohlene Dosis']]),
    V('en:w9:appreciate', 'appreciate', ['appreciates', 'appreciated', 'appreciated'], 'B2', 'ценить, быть благодарным', 'schätzen, zu schätzen wissen', [
      ex('I really [[appreciate]] your help.', 'Я очень ценю твою помощь.', 'Ich weiß deine Hilfe wirklich zu schätzen.'),
      ex('I’d [[appreciate]] it if you didn’t smoke here.', 'Буду признателен, если вы не будете здесь курить.', 'Ich wäre Ihnen dankbar, wenn Sie hier nicht rauchen würden.')
    ], [['much appreciated', 'большое спасибо', 'vielen Dank dafür'], ['fully appreciate', 'вполне понимать', 'voll und ganz verstehen'], ['appreciate good food', 'ценить хорошую еду', 'gutes Essen zu schätzen wissen']]),
    V('en:w9:envy', 'envy', ['envies', 'envied', 'envied'], 'B2', 'завидовать', 'beneiden', [
      ex('I [[envy]] you your long holidays.', 'Завидую твоим долгим каникулам.', 'Ich beneide dich um deinen langen Urlaub.'),
      ex('I don’t [[envy]] him that job.', 'Не завидую я его работе.', 'Um diesen Job beneide ich ihn nicht.')
    ], [['envy someone’s success', 'завидовать чьему-либо успеху', 'jemanden um seinen Erfolg beneiden'], ['secretly envy', 'тайно завидовать', 'heimlich beneiden'], ['I don’t envy you', 'не завидую тебе', 'ich beneide dich nicht']]),
    V('en:w9:despise', 'despise', ['despises', 'despised', 'despised'], 'C1', 'презирать', 'verachten', [
      ex('She [[despises]] people who are cruel to animals.', 'Она презирает тех, кто жесток к животным.', 'Sie verachtet Menschen, die Tiere quälen.'),
      ex('He grew up [[despising]] everything about his home town.', 'Он вырос, презирая всё в своём родном городе.', 'Schon als Jugendlicher verachtete er alles an seiner Heimatstadt.')
    ], [['utterly despise', 'глубоко презирать', 'zutiefst verachten'], ['despise cowardice', 'презирать трусость', 'Feigheit verachten'], ['despise oneself for', 'презирать себя за', 'sich selbst verachten für']]),
    V('en:w9:regret', 'regret', ['regrets', 'regretted', 'regretted'], 'B2', 'сожалеть', 'bereuen, bedauern', [
      ex('I [[regret]] not learning the piano.', 'Жалею, что не научился играть на пианино.', 'Ich bereue es, nicht Klavier gelernt zu haben.'),
      ex('We [[regret]] to inform you that the position has been filled.', 'С сожалением сообщаем, что вакансия закрыта.', 'Wir bedauern, Ihnen mitteilen zu müssen, dass die Stelle besetzt ist.')
    ], [['bitterly regret', 'горько сожалеть', 'bitter bereuen'], ['live to regret', 'ещё пожалеть', 'es noch bereuen'], ['regret a decision', 'жалеть о решении', 'eine Entscheidung bereuen']]),
    V('en:w9:doubt', 'doubt', ['doubts', 'doubted', 'doubted'], 'B2', 'сомневаться', 'bezweifeln', [
      ex('I [[doubt]] we’ll get there before dark.', 'Сомневаюсь, что мы доберёмся до темноты.', 'Ich bezweifle, dass wir vor Einbruch der Dunkelheit ankommen.'),
      ex('Nobody [[doubted]] her honesty.', 'Никто не сомневался в её честности.', 'Niemand zweifelte an ihrer Ehrlichkeit.')
    ], [['seriously doubt', 'сильно сомневаться', 'ernsthaft bezweifeln'], ['I doubt it', 'сомневаюсь', 'das bezweifle ich'], ['doubt someone’s motives', 'сомневаться в чьих-либо мотивах', 'an jemandes Motiven zweifeln']]),
    V('en:w9:tolerate', 'tolerate', ['tolerates', 'tolerated', 'tolerated'], 'B2', 'терпеть, допускать', 'tolerieren, dulden', [
      ex('I won’t [[tolerate]] that kind of language.', 'Я не потерплю таких выражений.', 'Solche Ausdrücke dulde ich nicht.'),
      ex('Cacti [[tolerate]] long dry periods.', 'Кактусы переносят длительную засуху.', 'Kakteen vertragen lange Trockenzeiten.')
    ], [['tolerate no nonsense', 'не терпеть глупостей', 'keinen Unsinn dulden'], ['barely tolerate', 'едва терпеть', 'kaum ertragen'], ['tolerate heat', 'переносить жару', 'Hitze vertragen']]),
    V('en:w9:comprehend', 'comprehend', ['comprehends', 'comprehended', 'comprehended'], 'C1', 'постигать, понимать', 'begreifen, verstehen', [
      ex('I still can’t [[comprehend]] why he did it.', 'Я до сих пор не могу понять, почему он это сделал.', 'Ich kann immer noch nicht begreifen, warum er das getan hat.'),
      ex('The numbers are too large to [[comprehend]].', 'Эти числа слишком велики, чтобы их осмыслить.', 'Die Zahlen sind so groß, dass man sie kaum begreifen kann.')
    ], [['fully comprehend', 'полностью осознать', 'voll und ganz begreifen'], ['fail to comprehend', 'не понимать', 'nicht begreifen können'], ['hard to comprehend', 'трудно постичь', 'schwer zu begreifen']])
  ] });

  topic({ id: 'b2_core_act', name: 'Act & Decide', level: 'b2', desc: 'Helping, managing, trying, giving up: abandon, accomplish, rely, struggle, implement.', scenario: { ru: 'я руковожу небольшой командой и должен принять трудное решение. Ты — коллега и советуешь, как поступить.', de: 'Ich leite ein kleines Team und muss eine schwierige Entscheidung treffen. Du bist ein Kollege und berätst mich.' } });
  GT.register({ tab: 'words', topic: 'b2_core_act', items: [
    V('en:w9:abandon', 'abandon', ['abandons', 'abandoned', 'abandoned'], 'B2', 'бросать, покидать, отказываться', 'verlassen, aufgeben', [
      ex('They had to [[abandon]] the car in the snow.', 'Им пришлось бросить машину в снегу.', 'Sie mussten das Auto im Schnee stehen lassen.'),
      ex('The plan was [[abandoned]] because it cost too much.', 'От плана отказались, потому что он был слишком дорогим.', 'Der Plan wurde aufgegeben, weil er zu teuer war.')
    ], [['abandon hope', 'оставить надежду', 'die Hoffnung aufgeben'], ['abandon ship', 'покинуть корабль', 'das Schiff verlassen'], ['an abandoned house', 'заброшенный дом', 'ein verlassenes Haus']]),
    V('en:w9:accompany', 'accompany', ['accompanies', 'accompanied', 'accompanied'], 'B2', 'сопровождать', 'begleiten', [
      ex('Children must be [[accompanied]] by an adult.', 'Дети допускаются только в сопровождении взрослых.', 'Kinder müssen von einem Erwachsenen begleitet werden.'),
      ex('She sang and he [[accompanied]] her on the piano.', 'Она пела, а он аккомпанировал ей на пианино.', 'Sie sang, und er begleitete sie am Klavier.')
    ], [['accompany someone home', 'проводить кого-либо домой', 'jemanden nach Hause begleiten'], ['accompanied by', 'в сопровождении', 'begleitet von'], ['accompany on the guitar', 'аккомпанировать на гитаре', 'auf der Gitarre begleiten']]),
    V('en:w9:accomplish', 'accomplish', ['accomplishes', 'accomplished', 'accomplished'], 'B2', 'выполнять, достигать', 'schaffen, vollbringen', [
      ex('You’ve [[accomplished]] a lot in one year.', 'Ты многого добился за один год.', 'Du hast in einem Jahr viel geschafft.'),
      ex('What do you want to [[accomplish]] today?', 'Что ты хочешь сегодня успеть?', 'Was möchtest du heute schaffen?')
    ], [['accomplish a task', 'выполнить задачу', 'eine Aufgabe bewältigen'], ['mission accomplished', 'задание выполнено', 'Auftrag ausgeführt'], ['an accomplished pianist', 'искусный пианист', 'ein versierter Pianist']]),
    V('en:w9:address', 'address', ['addresses', 'addressed', 'addressed'], 'B2', 'обращаться; браться за (проблему)', 'sich wenden an; angehen', [
      ex('We need to [[address]] this problem now.', 'Нам нужно заняться этой проблемой сейчас.', 'Wir müssen dieses Problem jetzt angehen.'),
      ex('How should I [[address]] your grandmother?', 'Как мне обращаться к твоей бабушке?', 'Wie soll ich deine Großmutter anreden?')
    ], [['address an issue', 'заняться вопросом', 'ein Problem angehen'], ['address the audience', 'обратиться к публике', 'zum Publikum sprechen'], ['address a letter to', 'адресовать письмо', 'einen Brief adressieren an']]),
    V('en:w9:appoint', 'appoint', ['appoints', 'appointed', 'appointed'], 'B2', 'назначать (на должность)', 'ernennen', [
      ex('She has been [[appointed]] head teacher.', 'Её назначили директором школы.', 'Sie wurde zur Schulleiterin ernannt.'),
      ex('The court [[appointed]] a lawyer for him.', 'Суд назначил ему адвоката.', 'Das Gericht bestellte ihm einen Anwalt.')
    ], [['appoint a successor', 'назначить преемника', 'einen Nachfolger ernennen'], ['newly appointed', 'недавно назначенный', 'neu ernannt'], ['at the appointed time', 'в назначенное время', 'zur vereinbarten Zeit']]),
    V('en:w9:assist', 'assist', ['assists', 'assisted', 'assisted'], 'B2', 'помогать, содействовать', 'helfen, unterstützen', [
      ex('A nurse [[assisted]] the surgeon.', 'Хирургу ассистировала медсестра.', 'Eine Krankenschwester assistierte dem Chirurgen.'),
      ex('Our staff will be happy to [[assist]] you.', 'Наши сотрудники с радостью вам помогут.', 'Unser Personal hilft Ihnen gern.')
    ], [['assist with the move', 'помочь с переездом', 'beim Umzug helfen'], ['assist customers', 'помогать покупателям', 'Kunden behilflich sein'], ['assist the police', 'содействовать полиции', 'die Polizei unterstützen']]),
    V('en:w9:attempt', 'attempt', ['attempts', 'attempted', 'attempted'], 'B2', 'пытаться', 'versuchen', [
      ex('The prisoners [[attempted]] to escape.', 'Заключённые попытались бежать.', 'Die Häftlinge versuchten zu fliehen.'),
      ex('Don’t [[attempt]] this at home!', 'Не пытайтесь повторить это дома!', 'Bitte nicht zu Hause nachmachen!')
    ], [['attempt to explain', 'попытаться объяснить', 'versuchen zu erklären'], ['an attempted robbery', 'попытка ограбления', 'ein versuchter Raub'], ['attempt the impossible', 'пытаться сделать невозможное', 'das Unmögliche versuchen']]),
    V('en:w9:attract', 'attract', ['attracts', 'attracted', 'attracted'], 'B2', 'привлекать', 'anziehen, anlocken', [
      ex('The festival [[attracts]] thousands of visitors.', 'Фестиваль привлекает тысячи посетителей.', 'Das Festival zieht Tausende Besucher an.'),
      ex('Don’t leave any food out – it [[attracts]] wasps.', 'Не оставляй еду на столе, она привлекает ос.', 'Lass kein Essen stehen, das lockt Wespen an.')
    ], [['attract attention', 'привлечь внимание', 'Aufmerksamkeit erregen'], ['attract customers', 'привлекать клиентов', 'Kunden anlocken'], ['feel attracted to', 'чувствовать влечение к', 'sich hingezogen fühlen zu']]),
    V('en:w9:behave', 'behave', ['behaves', 'behaved', 'behaved'], 'B1', 'вести себя', 'sich benehmen, sich verhalten', [
      ex('The children [[behaved]] very well at the restaurant.', 'В ресторане дети вели себя очень хорошо.', 'Die Kinder haben sich im Restaurant sehr gut benommen.'),
      ex('He’s been [[behaving]] strangely lately.', 'Он в последнее время странно себя ведёт.', 'Er verhält sich in letzter Zeit seltsam.')
    ], [['behave yourself!', 'веди себя прилично!', 'benimm dich!'], ['behave badly', 'плохо себя вести', 'sich schlecht benehmen'], ['well behaved', 'воспитанный', 'gut erzogen']]),
    V('en:w9:benefit', 'benefit', ['benefits', 'benefited', 'benefited'], 'B2', 'извлекать пользу; приносить пользу', 'profitieren (von); nützen', [
      ex('Who [[benefits]] from the new law?', 'Кому выгоден новый закон?', 'Wer profitiert von dem neuen Gesetz?'),
      ex('The course [[benefited]] me a lot.', 'Курс дал мне очень много.', 'Der Kurs hat mir sehr viel gebracht.')
    ], [['benefit from experience', 'извлечь пользу из опыта', 'von der Erfahrung profitieren'], ['benefit everyone', 'приносить пользу всем', 'allen zugutekommen'], ['benefit greatly', 'извлечь большую пользу', 'sehr profitieren']]),
    V('en:w9:cheat', 'cheat', ['cheats', 'cheated', 'cheated'], 'B2', 'жульничать, обманывать', 'schummeln, betrügen', [
      ex('He was caught [[cheating]] in the exam.', 'Его поймали на списывании на экзамене.', 'Er wurde beim Schummeln in der Prüfung erwischt.'),
      ex('She found out her husband was [[cheating]] on her.', 'Она узнала, что муж ей изменяет.', 'Sie fand heraus, dass ihr Mann sie betrog.')
    ], [['cheat at cards', 'жульничать в карты', 'beim Kartenspielen schummeln'], ['cheat on someone', 'изменять кому-либо', 'jemanden betrügen'], ['feel cheated', 'чувствовать себя обманутым', 'sich betrogen fühlen']]),
    V('en:w9:collaborate', 'collaborate', ['collaborates', 'collaborated', 'collaborated'], 'B2', 'сотрудничать', 'zusammenarbeiten', [
      ex('Two universities [[collaborated]] on the study.', 'Над исследованием совместно работали два университета.', 'Zwei Universitäten arbeiteten bei der Studie zusammen.'),
      ex('She often [[collaborates]] with other artists.', 'Она часто сотрудничает с другими художниками.', 'Sie arbeitet oft mit anderen Künstlern zusammen.')
    ], [['collaborate closely', 'тесно сотрудничать', 'eng zusammenarbeiten'], ['collaborate on a project', 'вместе работать над проектом', 'gemeinsam an einem Projekt arbeiten'], ['collaborate with the enemy', 'сотрудничать с врагом', 'mit dem Feind kollaborieren']]),
    V('en:w9:combine', 'combine', ['combines', 'combined', 'combined'], 'B2', 'сочетать, объединять', 'kombinieren, verbinden', [
      ex('It’s hard to [[combine]] work and family.', 'Трудно совмещать работу и семью.', 'Es ist schwer, Beruf und Familie zu verbinden.'),
      ex('[[Combine]] the flour and butter in a bowl.', 'Смешайте муку и масло в миске.', 'Mehl und Butter in einer Schüssel vermengen.')
    ], [['combine business with pleasure', 'сочетать приятное с полезным', 'das Angenehme mit dem Nützlichen verbinden'], ['combined efforts', 'совместные усилия', 'gemeinsame Anstrengungen'], ['combine well', 'хорошо сочетаться', 'sich gut kombinieren lassen']]),
    V('en:w9:compel', 'compel', ['compels', 'compelled', 'compelled'], 'C1', 'вынуждать, заставлять', 'zwingen', [
      ex('Illness [[compelled]] him to resign.', 'Болезнь вынудила его уйти в отставку.', 'Eine Krankheit zwang ihn zum Rücktritt.'),
      ex('I felt [[compelled]] to say something.', 'Я чувствовал, что обязан что-то сказать.', 'Ich fühlte mich gezwungen, etwas zu sagen.')
    ], [['feel compelled to', 'чувствовать себя обязанным', 'sich gezwungen fühlen zu'], ['legally compelled', 'обязанный по закону', 'gesetzlich verpflichtet'], ['a compelling reason', 'веская причина', 'ein zwingender Grund']]),
    V('en:w9:compete', 'compete', ['competes', 'competed', 'competed'], 'B2', 'соревноваться, конкурировать', 'konkurrieren, antreten', [
      ex('Small shops can’t [[compete]] with supermarkets.', 'Маленькие магазины не могут конкурировать с супермаркетами.', 'Kleine Läden können nicht mit Supermärkten konkurrieren.'),
      ex('Twelve teams are [[competing]] for the cup.', 'За кубок борются двенадцать команд.', 'Zwölf Mannschaften kämpfen um den Pokal.')
    ], [['compete against', 'соревноваться с', 'antreten gegen'], ['compete for attention', 'бороться за внимание', 'um Aufmerksamkeit konkurrieren'], ['compete on price', 'конкурировать ценой', 'über den Preis konkurrieren']]),
    V('en:w9:comply', 'comply', ['complies', 'complied', 'complied'], 'C1', 'соблюдать, подчиняться (with)', 'einhalten, befolgen', [
      ex('All toys must [[comply]] with safety rules.', 'Все игрушки должны соответствовать нормам безопасности.', 'Alle Spielzeuge müssen den Sicherheitsvorschriften entsprechen.'),
      ex('He refused to [[comply]] with the order.', 'Он отказался выполнить приказ.', 'Er weigerte sich, den Befehl zu befolgen.')
    ], [['comply with the law', 'соблюдать закон', 'das Gesetz einhalten'], ['fail to comply', 'не выполнить требование', 'einer Vorschrift nicht nachkommen'], ['fully comply', 'полностью соответствовать', 'vollständig entsprechen']]),
    V('en:w9:concentrate', 'concentrate', ['concentrates', 'concentrated', 'concentrated'], 'B1', 'сосредоточиться (on); сосредоточивать', 'sich konzentrieren (on); konzentrieren', [
      ex('I can’t [[concentrate]] with the TV on.', 'Не могу сосредоточиться, когда работает телевизор.', 'Ich kann mich nicht konzentrieren, wenn der Fernseher läuft.'),
      ex('Industry is [[concentrated]] in the north.', 'Промышленность сосредоточена на севере.', 'Die Industrie konzentriert sich im Norden.')
    ], [['concentrate on a task', 'сосредоточиться на задаче', 'sich auf eine Aufgabe konzentrieren'], ['concentrate hard', 'сильно сосредоточиться', 'sich stark konzentrieren'], ['concentrated juice', 'концентрированный сок', 'konzentrierter Saft']]),
    V('en:w9:confront', 'confront', ['confronts', 'confronted', 'confronted'], 'B2', 'противостоять, вступать в открытый разговор', 'konfrontieren, zur Rede stellen', [
      ex('She [[confronted]] him about the missing money.', 'Она прямо спросила его о пропавших деньгах.', 'Sie stellte ihn wegen des fehlenden Geldes zur Rede.'),
      ex('Sooner or later you’ll have to [[confront]] your fears.', 'Рано или поздно придётся взглянуть своим страхам в лицо.', 'Früher oder später musst du dich deinen Ängsten stellen.')
    ], [['confront a problem', 'взяться за проблему', 'sich einem Problem stellen'], ['be confronted with', 'столкнуться с', 'konfrontiert sein mit'], ['confront someone directly', 'прямо поговорить с кем-либо', 'jemanden direkt zur Rede stellen']]),
    V('en:w9:consist', 'consist', ['consists', 'consisted', 'consisted'], 'B2', 'состоять (of)', 'bestehen (aus)', [
      ex('The course [[consists]] of ten lessons.', 'Курс состоит из десяти уроков.', 'Der Kurs besteht aus zehn Lektionen.'),
      ex('Their diet [[consisted]] mainly of rice and fish.', 'Их питание состояло в основном из риса и рыбы.', 'Ihre Nahrung bestand hauptsächlich aus Reis und Fisch.')
    ], [['consist of three parts', 'состоять из трёх частей', 'aus drei Teilen bestehen'], ['consist mainly of', 'состоять главным образом из', 'hauptsächlich bestehen aus'], ['consist entirely of', 'состоять целиком из', 'ganz bestehen aus']]),
    V('en:w9:consult', 'consult', ['consults', 'consulted', 'consulted'], 'B2', 'консультироваться, справляться', 'um Rat fragen, nachschlagen', [
      ex('If the pain continues, [[consult]] your doctor.', 'Если боль не проходит, обратитесь к врачу.', 'Falls die Schmerzen anhalten, fragen Sie Ihren Arzt.'),
      ex('You should have [[consulted]] me first.', 'Нужно было сначала посоветоваться со мной.', 'Du hättest mich zuerst fragen sollen.')
    ], [['consult a lawyer', 'проконсультироваться с юристом', 'einen Anwalt konsultieren'], ['consult a map', 'посмотреть на карту', 'auf die Karte schauen'], ['without consulting anyone', 'ни с кем не советуясь', 'ohne jemanden zu fragen']]),
    V('en:w9:deliver', 'deliver', ['delivers', 'delivered', 'delivered'], 'B2', 'доставлять; произносить (речь)', 'liefern; halten (Rede)', [
      ex('The sofa will be [[delivered]] on Friday.', 'Диван доставят в пятницу.', 'Das Sofa wird am Freitag geliefert.'),
      ex('She [[delivered]] a moving speech.', 'Она произнесла трогательную речь.', 'Sie hielt eine bewegende Rede.')
    ], [['deliver a parcel', 'доставить посылку', 'ein Paket zustellen'], ['deliver a speech', 'произнести речь', 'eine Rede halten'], ['deliver results', 'давать результаты', 'Ergebnisse liefern']]),
    V('en:w9:demonstrate', 'demonstrate', ['demonstrates', 'demonstrated', 'demonstrated'], 'B2', 'показывать, демонстрировать; участвовать в демонстрации', 'zeigen, vorführen, demonstrieren', [
      ex('Let me [[demonstrate]] how it works.', 'Давайте я покажу, как это работает.', 'Ich führe Ihnen vor, wie es funktioniert.'),
      ex('Thousands [[demonstrated]] against the war.', 'Тысячи людей вышли на демонстрацию против войны.', 'Tausende demonstrierten gegen den Krieg.')
    ], [['clearly demonstrate', 'ясно показывать', 'deutlich zeigen'], ['demonstrate a skill', 'продемонстрировать умение', 'eine Fähigkeit unter Beweis stellen'], ['demonstrate against', 'протестовать против', 'demonstrieren gegen']]),
    V('en:w9:deserve', 'deserve', ['deserves', 'deserved', 'deserved'], 'B2', 'заслуживать', 'verdienen', [
      ex('You [[deserve]] a holiday.', 'Ты заслужил отпуск.', 'Du hast dir einen Urlaub verdient.'),
      ex('Nobody [[deserves]] to be treated like that.', 'Никто не заслуживает такого обращения.', 'Niemand hat es verdient, so behandelt zu werden.')
    ], [['deserve a chance', 'заслужить шанс', 'eine Chance verdienen'], ['get what you deserve', 'получить по заслугам', 'bekommen, was man verdient'], ['richly deserve', 'вполне заслужить', 'redlich verdienen']]),
    V('en:w9:dedicate', 'dedicate', ['dedicates', 'dedicated', 'dedicated'], 'B2', 'посвящать', 'widmen', [
      ex('She [[dedicated]] her life to teaching.', 'Она посвятила жизнь преподаванию.', 'Sie widmete ihr Leben dem Unterrichten.'),
      ex('This song is [[dedicated]] to my dad.', 'Эта песня посвящается моему папе.', 'Dieses Lied ist meinem Vater gewidmet.')
    ], [['dedicate a book to', 'посвятить книгу', 'ein Buch widmen'], ['dedicate time to', 'уделять время', 'Zeit widmen'], ['dedicate yourself to', 'посвятить себя', 'sich widmen']]),
    V('en:w9:engage', 'engage', ['engages', 'engaged', 'engaged'], 'C1', 'заниматься (in); вовлекать', 'sich beschäftigen (mit); einbinden', [
      ex('He refuses to [[engage]] in politics.', 'Он отказывается заниматься политикой.', 'Er weigert sich, sich politisch zu engagieren.'),
      ex('A good teacher knows how to [[engage]] the class.', 'Хороший учитель умеет увлечь класс.', 'Eine gute Lehrkraft weiß, wie man die Klasse einbindet.')
    ], [['engage in conversation', 'вступить в разговор', 'ein Gespräch führen'], ['engage someone’s interest', 'вызвать чей-либо интерес', 'jemandes Interesse wecken'], ['get engaged', 'обручиться', 'sich verloben']]),
    V('en:w9:escape', 'escape', ['escapes', 'escaped', 'escaped'], 'B2', 'сбегать, спасаться; вылететь из головы', 'fliehen, entkommen; entfallen', [
      ex('Two tigers have [[escaped]] from the zoo.', 'Из зоопарка сбежали два тигра.', 'Zwei Tiger sind aus dem Zoo ausgebrochen.'),
      ex('Her name [[escapes]] me at the moment.', 'Её имя сейчас вылетело у меня из головы.', 'Ihr Name fällt mir gerade nicht ein.')
    ], [['escape from prison', 'сбежать из тюрьмы', 'aus dem Gefängnis fliehen'], ['narrowly escape', 'едва спастись', 'knapp entkommen'], ['escape punishment', 'избежать наказания', 'der Strafe entgehen']]),
    V('en:w9:exchange', 'exchange', ['exchanges', 'exchanged', 'exchanged'], 'B2', 'обменивать(ся)', '(aus)tauschen, umtauschen', [
      ex('We [[exchanged]] phone numbers.', 'Мы обменялись номерами телефонов.', 'Wir haben Telefonnummern ausgetauscht.'),
      ex('Can I [[exchange]] this shirt for a larger size?', 'Можно обменять эту рубашку на больший размер?', 'Kann ich dieses Hemd gegen eine größere Größe umtauschen?')
    ], [['exchange glances', 'обменяться взглядами', 'Blicke wechseln'], ['exchange money', 'обменять деньги', 'Geld wechseln'], ['exchange ideas', 'обмениваться идеями', 'Ideen austauschen']]),
    V('en:w9:focus', 'focus', ['focuses', 'focused', 'focused'], 'B2', 'сосредоточиться (on)', 'sich konzentrieren (auf)', [
      ex('Let’s [[focus]] on the positive.', 'Давай сосредоточимся на хорошем.', 'Konzentrieren wir uns auf das Positive.'),
      ex('The film [[focuses]] on two sisters.', 'В центре фильма — две сестры.', 'Im Mittelpunkt des Films stehen zwei Schwestern.')
    ], [['focus on the essentials', 'сосредоточиться на главном', 'sich auf das Wesentliche konzentrieren'], ['stay focused', 'не отвлекаться', 'konzentriert bleiben'], ['focus attention on', 'сосредоточить внимание на', 'die Aufmerksamkeit richten auf']]),
    V('en:w9:fulfil', 'fulfil', ['fulfils', 'fulfilled', 'fulfilled'], 'B2', 'выполнять, осуществлять', 'erfüllen', [
      ex('She finally [[fulfilled]] her dream of flying a plane.', 'Она наконец осуществила мечту управлять самолётом.', 'Sie erfüllte sich endlich den Traum, ein Flugzeug zu fliegen.'),
      ex('You must [[fulfil]] all the entry requirements.', 'Вы должны выполнить все условия приёма.', 'Sie müssen alle Aufnahmebedingungen erfüllen.')
    ], [['fulfil a promise', 'выполнить обещание', 'ein Versprechen erfüllen'], ['fulfil your potential', 'раскрыть свой потенциал', 'sein Potenzial ausschöpfen'], ['a fulfilling job', 'работа, приносящая удовлетворение', 'ein erfüllender Beruf']]),
    V('en:w9:gain', 'gain', ['gains', 'gained', 'gained'], 'B2', 'получать, приобретать', 'gewinnen, erlangen', [
      ex('You’ll [[gain]] valuable experience here.', 'Здесь ты получишь ценный опыт.', 'Hier kannst du wertvolle Erfahrungen sammeln.'),
      ex('He’s [[gained]] a few kilos since Christmas.', 'Он набрал несколько килограммов с Рождества.', 'Er hat seit Weihnachten ein paar Kilo zugenommen.')
    ], [['gain weight', 'набрать вес', 'zunehmen'], ['gain access', 'получить доступ', 'Zugang erhalten'], ['gain confidence', 'обрести уверенность', 'Selbstvertrauen gewinnen']]),
    V('en:w9:handle', 'handle', ['handles', 'handled', 'handled'], 'B2', 'справляться, обращаться (с чем-либо)', 'umgehen mit, bewältigen', [
      ex('She [[handled]] the situation brilliantly.', 'Она блестяще справилась с ситуацией.', 'Sie hat die Situation hervorragend gemeistert.'),
      ex('[[Handle]] with care: glass!', 'Осторожно, стекло!', 'Vorsicht, Glas!')
    ], [['handle a complaint', 'рассмотреть жалобу', 'eine Beschwerde bearbeiten'], ['handle the pressure', 'выдерживать давление', 'mit dem Druck umgehen'], ['easy to handle', 'удобный в обращении', 'leicht zu handhaben']]),
    V('en:w9:implement', 'implement', ['implements', 'implemented', 'implemented'], 'C1', 'внедрять, осуществлять', 'umsetzen, einführen', [
      ex('The new rules will be [[implemented]] next month.', 'Новые правила введут в следующем месяце.', 'Die neuen Regeln werden nächsten Monat umgesetzt.'),
      ex('It’s a good idea but hard to [[implement]].', 'Идея хорошая, но её трудно осуществить.', 'Die Idee ist gut, aber schwer umzusetzen.')
    ], [['implement a plan', 'осуществить план', 'einen Plan umsetzen'], ['implement changes', 'внедрить изменения', 'Änderungen umsetzen'], ['fully implement', 'полностью внедрить', 'vollständig umsetzen']]),
    V('en:w9:incorporate', 'incorporate', ['incorporates', 'incorporated', 'incorporated'], 'C1', 'включать, встраивать', 'einbeziehen, integrieren', [
      ex('Try to [[incorporate]] more vegetables into your meals.', 'Старайтесь добавлять в еду больше овощей.', 'Versuchen Sie, mehr Gemüse in Ihre Mahlzeiten einzubauen.'),
      ex('The new design [[incorporates]] suggestions from users.', 'Новый дизайн учитывает предложения пользователей.', 'Das neue Design berücksichtigt Vorschläge der Nutzer.')
    ], [['incorporate feedback', 'учесть отзывы', 'Rückmeldungen einarbeiten'], ['incorporate into a routine', 'включить в распорядок', 'in den Alltag integrieren'], ['incorporate elements of', 'включать элементы', 'Elemente von etwas enthalten']]),
    V('en:w9:involve', 'involve', ['involves', 'involved', 'involved'], 'B2', 'включать в себя; вовлекать', 'beinhalten; einbeziehen', [
      ex('The job [[involves]] a lot of travelling.', 'Работа предполагает много поездок.', 'Der Job ist mit vielen Reisen verbunden.'),
      ex('Don’t [[involve]] me in your arguments.', 'Не втягивай меня в ваши ссоры.', 'Zieh mich nicht in eure Streitereien hinein.')
    ], [['get involved in', 'участвовать в, ввязаться в', 'sich beteiligen an'], ['involve parents', 'привлекать родителей', 'Eltern einbeziehen'], ['involve a risk', 'быть связанным с риском', 'ein Risiko bergen']]),
    V('en:w9:isolate', 'isolate', ['isolates', 'isolated', 'isolated'], 'B2', 'изолировать', 'isolieren', [
      ex('Heavy snow [[isolated]] the village for a week.', 'Сильный снег отрезал деревню от мира на неделю.', 'Starker Schneefall schnitt das Dorf eine Woche lang von der Außenwelt ab.'),
      ex('Patients with the virus are [[isolated]] from others.', 'Больных с этим вирусом изолируют от остальных.', 'Patienten mit dem Virus werden von anderen isoliert.')
    ], [['feel isolated', 'чувствовать себя изолированным', 'sich isoliert fühlen'], ['isolate a patient', 'изолировать пациента', 'einen Patienten isolieren'], ['isolate the cause', 'выделить причину', 'die Ursache eingrenzen']]),
    V('en:w9:obey', 'obey', ['obeys', 'obeyed', 'obeyed'], 'B2', 'слушаться, подчиняться', 'gehorchen, befolgen', [
      ex('The dog [[obeys]] only my sister.', 'Собака слушается только мою сестру.', 'Der Hund gehorcht nur meiner Schwester.'),
      ex('Drivers must [[obey]] the speed limit.', 'Водители должны соблюдать скоростной режим.', 'Autofahrer müssen das Tempolimit einhalten.')
    ], [['obey an order', 'выполнить приказ', 'einen Befehl befolgen'], ['obey the rules', 'соблюдать правила', 'die Regeln befolgen'], ['refuse to obey', 'отказаться подчиняться', 'den Gehorsam verweigern']]),
    V('en:w9:oppose', 'oppose', ['opposes', 'opposed', 'opposed'], 'B2', 'выступать против', 'ablehnen, sich widersetzen', [
      ex('Most residents [[oppose]] the new airport.', 'Большинство жителей против нового аэропорта.', 'Die meisten Anwohner sind gegen den neuen Flughafen.'),
      ex('I’m not [[opposed]] to the idea in principle.', 'В принципе, я не против этой идеи.', 'Grundsätzlich bin ich nicht gegen die Idee.')
    ], [['strongly oppose', 'решительно выступать против', 'entschieden ablehnen'], ['oppose a plan', 'выступать против плана', 'einen Plan ablehnen'], ['as opposed to', 'в отличие от', 'im Gegensatz zu']]),
    V('en:w9:possess', 'possess', ['possesses', 'possessed', 'possessed'], 'B2', 'обладать', 'besitzen', [
      ex('She [[possesses]] an extraordinary memory.', 'Она обладает необыкновенной памятью.', 'Sie besitzt ein außergewöhnliches Gedächtnis.'),
      ex('He lost everything he [[possessed]] in the fire.', 'В пожаре он потерял всё, что имел.', 'Er verlor bei dem Brand alles, was er besaß.')
    ], [['possess a skill', 'обладать умением', 'eine Fähigkeit besitzen'], ['illegally possess', 'незаконно владеть', 'illegal besitzen'], ['what possessed you to …?', 'что на тебя нашло …?', 'was ist in dich gefahren …?']]),
    V('en:w9:rely', 'rely', ['relies', 'relied', 'relied'], 'B2', 'полагаться, рассчитывать (on)', 'sich verlassen (auf)', [
      ex('You can always [[rely]] on Kate.', 'На Кейт всегда можно положиться.', 'Auf Kate kann man sich immer verlassen.'),
      ex('The island [[relies]] heavily on tourism.', 'Остров сильно зависит от туризма.', 'Die Insel ist stark vom Tourismus abhängig.')
    ], [['rely heavily on', 'сильно зависеть от', 'stark angewiesen sein auf'], ['rely on public transport', 'зависеть от общественного транспорта', 'auf öffentliche Verkehrsmittel angewiesen sein'], ['someone to rely on', 'тот, на кого можно положиться', 'jemand, auf den man sich verlassen kann']]),
    V('en:w9:represent', 'represent', ['represents', 'represented', 'represented'], 'B2', 'представлять', 'vertreten, darstellen', [
      ex('She [[represented]] her country at the Olympics.', 'Она представляла свою страну на Олимпиаде.', 'Sie vertrat ihr Land bei den Olympischen Spielen.'),
      ex('What does this symbol [[represent]]?', 'Что означает этот символ?', 'Wofür steht dieses Symbol?')
    ], [['represent a client', 'представлять клиента', 'einen Mandanten vertreten'], ['represent a threat', 'представлять угрозу', 'eine Bedrohung darstellen'], ['be well represented', 'быть широко представленным', 'gut vertreten sein']]),
    V('en:w9:require', 'require', ['requires', 'required', 'required'], 'B2', 'требовать, нуждаться', 'erfordern, benötigen', [
      ex('Learning a language [[requires]] patience.', 'Изучение языка требует терпения.', 'Eine Sprache zu lernen erfordert Geduld.'),
      ex('No experience is [[required]] for this job.', 'Для этой работы опыт не требуется.', 'Für diese Stelle ist keine Erfahrung erforderlich.')
    ], [['if required', 'при необходимости', 'falls erforderlich'], ['require attention', 'требовать внимания', 'Aufmerksamkeit erfordern'], ['required by law', 'требуется по закону', 'gesetzlich vorgeschrieben']]),
    V('en:w9:resemble', 'resemble', ['resembles', 'resembled', 'resembled'], 'B2', 'быть похожим', 'ähneln', [
      ex('The clouds [[resembled]] a flock of sheep.', 'Облака напоминали стадо овец.', 'Die Wolken sahen aus wie eine Schafherde.'),
      ex('She doesn’t [[resemble]] her mother at all.', 'Она совсем не похожа на мать.', 'Sie sieht ihrer Mutter überhaupt nicht ähnlich.')
    ], [['closely resemble', 'быть очень похожим', 'stark ähneln'], ['vaguely resemble', 'отдалённо напоминать', 'entfernt ähneln'], ['resemble each other', 'быть похожими друг на друга', 'sich ähneln']]),
    V('en:w9:resist', 'resist', ['resists', 'resisted', 'resisted'], 'B2', 'сопротивляться, устоять', 'widerstehen, sich wehren', [
      ex('I couldn’t [[resist]] buying these shoes.', 'Я не удержался и купил эти туфли.', 'Ich konnte nicht widerstehen und habe diese Schuhe gekauft.'),
      ex('He was arrested for [[resisting]] the police.', 'Его задержали за сопротивление полиции.', 'Er wurde festgenommen, weil er sich der Polizei widersetzt hatte.')
    ], [['resist temptation', 'устоять перед искушением', 'der Versuchung widerstehen'], ['hard to resist', 'трудно устоять', 'schwer zu widerstehen'], ['resist change', 'противиться переменам', 'sich gegen Veränderungen sträuben']]),
    V('en:w9:risk', 'risk', ['risks', 'risked', 'risked'], 'B2', 'рисковать', 'riskieren', [
      ex('She [[risked]] her life to save the child.', 'Она рисковала жизнью, чтобы спасти ребёнка.', 'Sie riskierte ihr Leben, um das Kind zu retten.'),
      ex('Take an umbrella, don’t [[risk]] getting wet.', 'Возьми зонт, не рискуй промокнуть.', 'Nimm einen Schirm mit, sonst riskierst du, nass zu werden.')
    ], [['risk everything', 'рискнуть всем', 'alles aufs Spiel setzen'], ['risk losing', 'рисковать потерять', 'riskieren zu verlieren'], ['risk it', 'рискнуть', 'es riskieren']]),
    V('en:w9:select', 'select', ['selects', 'selected', 'selected'], 'B2', 'выбирать, отбирать', 'auswählen', [
      ex('[[Select]] your language from the menu.', 'Выберите язык в меню.', 'Wählen Sie Ihre Sprache im Menü aus.'),
      ex('Only ten applicants were [[selected]] for interview.', 'На собеседование отобрали только десять кандидатов.', 'Nur zehn Bewerber wurden zum Gespräch ausgewählt.')
    ], [['carefully select', 'тщательно отбирать', 'sorgfältig auswählen'], ['select a candidate', 'выбрать кандидата', 'einen Kandidaten auswählen'], ['randomly selected', 'выбранный случайно', 'zufällig ausgewählt']]),
    V('en:w9:separate', 'separate', ['separates', 'separated', 'separated'], 'B2', 'отделять(ся), разделять', 'trennen, sich trennen', [
      ex('A fence [[separates]] the two gardens.', 'Два сада разделяет забор.', 'Ein Zaun trennt die beiden Gärten.'),
      ex('His parents [[separated]] when he was six.', 'Его родители разошлись, когда ему было шесть.', 'Seine Eltern trennten sich, als er sechs war.')
    ], [['separate waste', 'сортировать мусор', 'Müll trennen'], ['separate the yolk', 'отделить желток', 'das Eigelb trennen'], ['separate work from home life', 'отделять работу от личной жизни', 'Beruf und Privates trennen']]),
    V('en:w9:struggle', 'struggle', ['struggles', 'struggled', 'struggled'], 'B2', 'бороться, испытывать трудности', 'kämpfen, sich schwertun', [
      ex('I [[struggled]] to understand his accent.', 'Я с трудом понимал его акцент.', 'Ich hatte Mühe, seinen Akzent zu verstehen.'),
      ex('Many families are [[struggling]] with rising bills.', 'Многие семьи с трудом справляются с растущими счетами.', 'Viele Familien kämpfen mit steigenden Rechnungen.')
    ], [['struggle to cope', 'с трудом справляться', 'kaum zurechtkommen'], ['struggle for survival', 'бороться за выживание', 'ums Überleben kämpfen'], ['struggle with maths', 'с трудом осваивать математику', 'sich mit Mathe schwertun']]),
    V('en:w9:supply', 'supply', ['supplies', 'supplied', 'supplied'], 'B2', 'снабжать, поставлять', 'liefern, versorgen', [
      ex('The farm [[supplies]] local restaurants with vegetables.', 'Ферма поставляет овощи местным ресторанам.', 'Der Hof beliefert die Restaurants der Umgebung mit Gemüse.'),
      ex('Batteries are not [[supplied]].', 'Батарейки в комплект не входят.', 'Batterien sind nicht im Lieferumfang enthalten.')
    ], [['supply information', 'предоставить информацию', 'Informationen bereitstellen'], ['supply with electricity', 'снабжать электричеством', 'mit Strom versorgen'], ['kindly supplied by', 'любезно предоставлено', 'freundlicherweise zur Verfügung gestellt von']]),
    V('en:w9:survive', 'survive', ['survives', 'survived', 'survived'], 'B2', 'выживать, переживать', 'überleben', [
      ex('Only two people [[survived]] the crash.', 'В катастрофе выжили только два человека.', 'Nur zwei Menschen überlebten den Absturz.'),
      ex('I can’t [[survive]] without coffee in the morning.', 'Утром я не могу без кофе.', 'Ohne Kaffee überlebe ich den Morgen nicht.')
    ], [['survive an accident', 'выжить в аварии', 'einen Unfall überleben'], ['survive on a small income', 'жить на маленький доход', 'mit einem kleinen Einkommen auskommen'], ['barely survive', 'едва выжить', 'gerade so überleben']]),
    V('en:w9:tend', 'tend', ['tends', 'tended', 'tended'], 'B2', 'иметь склонность', 'neigen (zu), tendieren', [
      ex('She [[tends]] to be late.', 'Она обычно опаздывает.', 'Sie kommt meistens zu spät.'),
      ex('Prices [[tend]] to rise in summer.', 'Летом цены обычно растут.', 'Im Sommer steigen die Preise in der Regel.')
    ], [['tend to forget', 'часто забывать', 'dazu neigen, zu vergessen'], ['tend towards', 'склоняться к', 'tendieren zu'], ['tend to agree', 'скорее соглашаться', 'eher zustimmen']]),
    V('en:w9:treat', 'treat', ['treats', 'treated', 'treated'], 'B2', 'обращаться; лечить; угощать', 'behandeln; einladen', [
      ex('Stop [[treating]] me like a child!', 'Перестань обращаться со мной как с ребёнком!', 'Hör auf, mich wie ein Kind zu behandeln!'),
      ex('Put your wallet away, I’m [[treating]] you today.', 'Убери кошелёк, сегодня угощаю я.', 'Steck dein Portemonnaie weg, heute lade ich dich ein.')
    ], [['treat with respect', 'относиться с уважением', 'mit Respekt behandeln'], ['treat a disease', 'лечить болезнь', 'eine Krankheit behandeln'], ['treat yourself to', 'побаловать себя', 'sich etwas gönnen']]),
    V('en:w9:vary', 'vary', ['varies', 'varied', 'varied'], 'B2', 'различаться, варьироваться', 'variieren, unterschiedlich sein', [
      ex('Prices [[vary]] from shop to shop.', 'Цены в магазинах различаются.', 'Die Preise sind von Laden zu Laden unterschiedlich.'),
      ex('Try to [[vary]] your exercises.', 'Старайся разнообразить упражнения.', 'Versuche, deine Übungen zu variieren.')
    ], [['vary widely', 'сильно различаться', 'stark variieren'], ['it varies', 'по-разному', 'das ist unterschiedlich'], ['vary in size', 'различаться по размеру', 'in der Größe variieren']])
  ] });

  // Cards that already existed with one example: a second one and collocations.
  GT.enrich({
    'en:transform:v:main': { examples: [ex('A coat of paint [[transformed]] the room.', 'Слой краски преобразил комнату.', 'Ein neuer Anstrich hat das Zimmer völlig verwandelt.')], colloc: col([['completely transform', 'полностью преобразить', 'völlig verwandeln'], ['transform someone’s life', 'изменить чью-либо жизнь', 'jemandes Leben verändern'], ['transform into', 'превратить в', 'umwandeln in']]) },
    'en:restrict:v:main': { examples: [ex('Parking is [[restricted]] to residents.', 'Парковка только для жильцов.', 'Das Parken ist auf Anwohner beschränkt.')], colloc: col([['restrict access', 'ограничить доступ', 'den Zugang beschränken'], ['restrict freedom', 'ограничить свободу', 'die Freiheit einschränken'], ['be restricted to', 'ограничиваться', 'beschränkt sein auf']]) },
    'en:consider:v:main': { examples: [ex('Have you ever [[considered]] moving abroad?', 'Ты когда-нибудь думал о переезде за границу?', 'Hast du schon mal überlegt, ins Ausland zu ziehen?')], colloc: col([['seriously consider', 'всерьёз обдумывать', 'ernsthaft erwägen'], ['all things considered', 'с учётом всего', 'alles in allem'], ['consider the options', 'рассмотреть варианты', 'die Möglichkeiten abwägen']]) },
    'en:compare:v:main': { examples: [ex('[[Compare]] prices before you buy anything.', 'Сравни цены, прежде чем что-то покупать.', 'Vergleich die Preise, bevor du etwas kaufst.')], colloc: col([['compare notes', 'обменяться впечатлениями', 'sich austauschen'], ['compared to last year', 'по сравнению с прошлым годом', 'im Vergleich zum Vorjahr'], ['compare favourably with', 'выгодно отличаться от', 'im Vergleich gut abschneiden']]) },
    'en:d23:admire': { examples: [ex('I [[admire]] people who can say no.', 'Я восхищаюсь людьми, которые умеют говорить «нет».', 'Ich bewundere Menschen, die Nein sagen können.')], colloc: col([['greatly admire', 'очень восхищаться', 'sehr bewundern'], ['admire someone for', 'восхищаться кем-либо за что-либо', 'jemanden bewundern für'], ['admire from afar', 'восхищаться издалека', 'aus der Ferne bewundern']]) },
    'en:investigate:v:main': { examples: [ex('Police are [[investigating]] the burglary.', 'Полиция расследует кражу со взломом.', 'Die Polizei ermittelt wegen des Einbruchs.')], colloc: col([['investigate a crime', 'расследовать преступление', 'ein Verbrechen untersuchen'], ['investigate the cause', 'выяснять причину', 'die Ursache untersuchen'], ['thoroughly investigate', 'тщательно расследовать', 'gründlich untersuchen']]) }
  });

  // Existing cards that belong to these topics too.
  [['en:transform:v:main', 'b2_core_change'], ['en:w5:emerge', 'b2_core_change'], ['en:restrict:v:main', 'b2_core_change'], ['en:consider:v:main', 'b2_core_think'], ['en:compare:v:main', 'b2_core_think'], ['en:w5:distinguish', 'b2_core_think'], ['en:w5:deny', 'b2_core_think'], ['en:w5:claim', 'b2_core_think'], ['en:d23:emphasise', 'b2_core_think'], ['en:d23:imply', 'b2_core_think'], ['en:d23:admire', 'b2_core_think'], ['en:w5:speculate', 'b2_core_think'], ['en:investigate:v:main', 'b2_core_act'], ['en:w5:neglect', 'b2_core_act'], ['en:w6:pursue', 'b2_core_act'], ['en:w5:refuse', 'b2_core_act'], ['en:w6:undergo', 'b2_core_act']].forEach(function (m) { GT.addMember(m[0], 'words', m[1]); });
})();
