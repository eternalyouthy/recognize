/* English words for B2–C1: more cards for topics that were still thin. Original examples; ids are permanent. */
(function () {
  'use strict';
  var P = GT._target;
  function ex(t, ru, de) { return { t: t, ru: ru, de: de }; }
  function X(o, level, ru, de, e, note) {
    o.level = level; o.ru = ru; o.de = de; o.examples = [e];
    if (note) o.note = { ru: note[0], de: note[1] };
    return o;
  }
  function N(id, t, plural, level, ru, de, e, note) {
    var o = { id: id, pos: 'noun', t: t };
    if (plural) o.plural = plural;
    return X(o, level, ru, de, e, note);
  }
  function V(id, t, forms, level, ru, de, e, note) {
    return X({ id: id, pos: 'verb', t: t, forms: { praes: forms[0], praet: forms[1], perf: forms[2] } }, level, ru, de, e, note);
  }
  function W(id, pos, t, level, ru, de, e, note) { return X({ id: id, pos: pos, t: t }, level, ru, de, e, note); }

  GT.register({ tab: 'words', topic: 'wellbeing', items: [
    V('en:w7:overthink', 'overthink', ['overthinks', 'overthought', 'overthought'], 'B2', 'слишком много думать, накручивать себя', 'zu viel nachdenken, zerdenken',
      ex('Stop [[overthinking]] it and just call her.', 'Хватит себя накручивать, просто позвони ей.', 'Zerdenk es nicht und ruf sie einfach an.')),
    N('en:w7:willpower', 'willpower', '', 'B2', 'сила воли', 'die Willenskraft',
      ex('It takes real [[willpower]] to give up sugar.', 'Чтобы отказаться от сахара, нужна настоящая сила воли.', 'Es braucht echte Willenskraft, auf Zucker zu verzichten.')),
    V('en:w7:procrastinate', 'procrastinate', ['procrastinates', 'procrastinated', 'procrastinated'], 'B2', 'откладывать дела на потом', 'Dinge aufschieben, prokrastinieren',
      ex('I [[procrastinate]] by cleaning the oven.', 'Когда мне надо работать, я иду чистить духовку.', 'Statt zu arbeiten, putze ich den Backofen.')),
    N('en:w7:comfort-zone', 'comfort zone', 'comfort zones', 'B2', 'зона комфорта', 'die Komfortzone',
      ex('Travelling alone took me out of my [[comfort zone]].', 'Поездка в одиночку вывела меня из зоны комфорта.', 'Allein zu reisen holte mich aus meiner Komfortzone.')),
    N('en:w7:lie-in', 'lie-in', 'lie-ins', 'B2', 'возможность поваляться утром подольше', 'das Ausschlafen',
      ex('On Sundays I treat myself to a [[lie-in]].', 'По воскресеньям я позволяю себе поваляться подольше.', 'Sonntags gönne ich mir das Ausschlafen.')),
    N('en:w7:gratitude', 'gratitude', '', 'B2', 'благодарность', 'die Dankbarkeit',
      ex('She wrote a letter to express her [[gratitude]].', 'Она написала письмо, чтобы выразить благодарность.', 'Sie schrieb einen Brief, um ihre Dankbarkeit auszudrücken.')),
    W('en:w7:irritable', 'adj', 'irritable', 'B2', 'раздражительный', 'gereizt, reizbar',
      ex('I get [[irritable]] when I’m hungry.', 'Когда я голоден, я становлюсь раздражительным.', 'Wenn ich Hunger habe, werde ich gereizt.')),
    W('en:w7:restless', 'adj', 'restless', 'B2', 'беспокойный', 'unruhig, rastlos',
      ex('I had a [[restless]] night.', 'Ночь у меня была беспокойная.', 'Ich hatte eine unruhige Nacht.')),
    W('en:w7:fed-up', 'adj', 'fed up', 'B2', 'сытый по горло', 'etw. satthaben, die Nase voll haben',
      ex('I’m [[fed up]] with this weather.', 'Я сыт по горло этой погодой.', 'Ich habe dieses Wetter satt.')),
    N('en:w7:loneliness', 'loneliness', '', 'B2', 'одиночество', 'die Einsamkeit',
      ex('[[Loneliness]] can be as harmful as smoking.', 'Одиночество может быть не менее вредным, чем курение.', 'Einsamkeit kann so schädlich sein wie Rauchen.')),
    V('en:w7:meditate', 'meditate', ['meditates', 'meditated', 'meditated'], 'B2', 'медитировать', 'meditieren',
      ex('He [[meditates]] for ten minutes every morning.', 'Каждое утро он медитирует десять минут.', 'Er meditiert jeden Morgen zehn Minuten.'))
  ]});

  GT.register({ tab: 'words', topic: 'digital-life', items: [
    N('en:w7:notification', 'notification', 'notifications', 'B2', 'уведомление', 'die Benachrichtigung',
      ex('I’ve turned off all [[notifications]].', 'Я отключил все уведомления.', 'Ich habe alle Benachrichtigungen ausgeschaltet.')),
    V('en:w7:scroll', 'scroll', ['scrolls', 'scrolled', 'scrolled'], 'B2', 'прокручивать, листать', 'scrollen',
      ex('He [[scrolled]] through his phone during the whole meal.', 'Весь ужин он листал ленту в телефоне.', 'Er scrollte das ganze Essen über auf seinem Handy.')),
    V('en:w7:post', 'post', ['posts', 'posted', 'posted'], 'B2', 'опубликовать (в сети); отправить по почте', 'posten; (per Post) schicken',
      ex('She [[posted]] a photo of her lunch.', 'Она выложила фото своего обеда.', 'Sie postete ein Foto von ihrem Mittagessen.')),
    V('en:w7:delete', 'delete', ['deletes', 'deleted', 'deleted'], 'B2', 'удалить', 'löschen',
      ex('I [[deleted]] the message without reading it.', 'Я удалил сообщение, не прочитав.', 'Ich habe die Nachricht ungelesen gelöscht.')),
    N('en:w7:search-engine', 'search engine', 'search engines', 'B2', 'поисковая система', 'die Suchmaschine',
      ex('Type it into a [[search engine]].', 'Вбей это в поисковик.', 'Gib es in eine Suchmaschine ein.')),
    N('en:w7:hate-speech', 'hate speech', '', 'B2', 'язык вражды', 'die Hassrede',
      ex('The platform removes [[hate speech]].', 'Платформа удаляет высказывания, разжигающие ненависть.', 'Die Plattform löscht Hassrede.')),
    W('en:w7:log-out', 'phrasal verb', 'log out', 'B2', 'выйти из системы', 'sich abmelden, sich ausloggen',
      ex('Remember to [[log out]] on shared computers.', 'Не забывай выходить из системы на общих компьютерах.', 'Denk an gemeinsam genutzten Computern daran, dich abzumelden.')),
    V('en:w7:crash', 'crash', ['crashes', 'crashed', 'crashed'], 'B2', 'зависнуть, вылететь (о программе)', 'abstürzen',
      ex('My laptop [[crashed]] just before the deadline.', 'Мой ноутбук завис прямо перед сдачей.', 'Mein Laptop stürzte kurz vor der Abgabe ab.')),
    N('en:w7:screenshot', 'screenshot', 'screenshots', 'B2', 'снимок экрана', 'der Screenshot, das Bildschirmfoto',
      ex('Send me a [[screenshot]] of the error.', 'Пришли мне снимок экрана с ошибкой.', 'Schick mir einen Screenshot von der Fehlermeldung.')),
    N('en:w7:reception', 'reception', '', 'B2', 'приём сигнала, связь', 'der Empfang',
      ex('There’s no [[reception]] in the tunnel.', 'В туннеле нет связи.', 'Im Tunnel hat man keinen Empfang.')),
    N('en:w7:voice-message', 'voice message', 'voice messages', 'B2', 'голосовое сообщение', 'die Sprachnachricht',
      ex('Your [[voice messages]] are like podcasts.', 'Твои голосовые как подкасты.', 'Deine Sprachnachrichten sind wie Podcasts.')),
    N('en:w7:autocorrect', 'autocorrect', '', 'B2', 'автозамена', 'die Autokorrektur',
      ex('[[Autocorrect]] changed “meeting” to “melting”.', 'Автозамена исправила meeting на melting.', 'Die Autokorrektur machte aus „meeting“ ein „melting“.')),
    N('en:w7:username', 'username', 'usernames', 'B2', 'имя пользователя', 'der Benutzername',
      ex('Someone has already taken that [[username]].', 'Это имя пользователя уже занято.', 'Diesen Benutzernamen gibt es schon.')),
    N('en:w7:paywall', 'paywall', 'paywalls', 'B2', 'платный доступ', 'die Bezahlschranke',
      ex('The article is behind a [[paywall]].', 'Статья доступна только по подписке.', 'Der Artikel steht hinter einer Bezahlschranke.')),
    N('en:w7:identity-theft', 'identity theft', '', 'B2', 'кража личных данных', 'der Identitätsdiebstahl',
      ex('She became a victim of [[identity theft]].', 'Она стала жертвой кражи личных данных.', 'Sie wurde Opfer eines Identitätsdiebstahls.')),
    V('en:w7:browse', 'browse', ['browses', 'browsed', 'browsed'], 'B2', 'просматривать, рассматривать без цели', 'surfen, stöbern',
      ex('I was just [[browsing]] and bought a tent.', 'Я просто листал сайт — и купил палатку.', 'Ich habe nur gestöbert und ein Zelt gekauft.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_housing', items: [
    N('en:w7:semi-detached-house', 'semi-detached house', 'semi-detached houses', 'B2', 'дом на две семьи', 'die Doppelhaushälfte',
      ex('They live in a [[semi-detached house]] and hear every argument next door.', 'Они живут в доме на две семьи и слышат каждую ссору соседей.', 'Sie wohnen in einer Doppelhaushälfte und hören jeden Streit nebenan.')),
    W('en:w7:unfurnished', 'adj', 'unfurnished', 'B2', 'без мебели', 'unmöbliert',
      ex('We rented an [[unfurnished]] flat.', 'Мы сняли квартиру без мебели.', 'Wir mieteten eine unmöblierte Wohnung.')),
    V('en:w7:renovate', 'renovate', ['renovates', 'renovated', 'renovated'], 'B2', 'ремонтировать, обновлять', 'renovieren',
      ex('They’ve been [[renovating]] that house for years.', 'Они ремонтируют этот дом уже много лет.', 'Sie renovieren das Haus schon seit Jahren.')),
    N('en:w7:boiler', 'boiler', 'boilers', 'B2', 'котёл, водонагреватель', 'der Heizkessel, der Boiler',
      ex('The [[boiler]] broke down on Christmas Eve.', 'Котёл сломался в сочельник.', 'An Heiligabend ging der Heizkessel kaputt.')),
    W('en:w7:cosy', 'adj', 'cosy', 'B2', 'уютный', 'gemütlich',
      ex('It’s tiny but [[cosy]].', 'Она крошечная, но уютная.', 'Sie ist winzig, aber gemütlich.')),
    N('en:w7:wallpaper', 'wallpaper', 'wallpapers', 'B2', 'обои', 'die Tapete',
      ex('Who chose this [[wallpaper]]?', 'Кто выбрал эти обои?', 'Wer hat diese Tapete ausgesucht?')),
    N('en:w7:floorboard', 'floorboard', 'floorboards', 'B2', 'половица', 'die Diele, das Dielenbrett',
      ex('The [[floorboards]] creak at night.', 'По ночам скрипят половицы.', 'Nachts knarren die Dielen.')),
    N('en:w7:removal-van', 'removal van', 'removal vans', 'B2', 'фургон для переезда', 'der Umzugswagen',
      ex('The [[removal van]] is blocking the street.', 'Фургон для переезда перегородил улицу.', 'Der Umzugswagen versperrt die Straße.')),
    N('en:w7:first-time-buyer', 'first-time buyer', 'first-time buyers', 'B2', 'тот, кто покупает жильё впервые', 'der Erstkäufer (einer Immobilie)',
      ex('[[First-time buyers]] can’t afford London.', 'Тем, кто покупает жильё впервые, Лондон не по карману.', 'Erstkäufer können sich London nicht leisten.')),
    N('en:w7:housing-shortage', 'housing shortage', 'housing shortages', 'B2', 'нехватка жилья', 'die Wohnungsnot',
      ex('The city has a serious [[housing shortage]].', 'В городе острая нехватка жилья.', 'In der Stadt herrscht große Wohnungsnot.')),
    N('en:w7:diy', 'DIY', '', 'B2', 'ремонт своими руками', 'das Heimwerken',
      ex('I’m hopeless at [[DIY]].', 'Мастер из меня никакой.', 'Beim Heimwerken bin ich eine Niete.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_science', items: [
    V('en:w7:conduct', 'conduct', ['conducts', 'conducted', 'conducted'], 'B2', 'проводить (исследование)', 'durchführen',
      ex('They [[conducted]] the survey in five countries.', 'Опрос провели в пяти странах.', 'Sie führten die Umfrage in fünf Ländern durch.')),
    N('en:w7:researcher', 'researcher', 'researchers', 'B2', 'исследователь', 'der Forscher',
      ex('[[Researchers]] followed the children for twenty years.', 'Исследователи наблюдали за детьми двадцать лет.', 'Forscher begleiteten die Kinder zwanzig Jahre lang.')),
    N('en:w7:cell', 'cell', 'cells', 'B2', 'клетка; камера', 'die Zelle',
      ex('The [[cells]] divide every few hours.', 'Клетки делятся каждые несколько часов.', 'Die Zellen teilen sich alle paar Stunden.')),
    N('en:w7:molecule', 'molecule', 'molecules', 'B2', 'молекула', 'das Molekül',
      ex('A water [[molecule]] has three atoms.', 'Молекула воды состоит из трёх атомов.', 'Ein Wassermolekül besteht aus drei Atomen.')),
    N('en:w7:orbit', 'orbit', 'orbits', 'B2', 'орбита', 'die Umlaufbahn',
      ex('The telescope is in [[orbit]] around the sun.', 'Телескоп находится на орбите вокруг Солнца.', 'Das Teleskop kreist auf einer Umlaufbahn um die Sonne.')),
    N('en:w7:spacecraft', 'spacecraft', 'spacecraft', 'B2', 'космический аппарат, космический корабль', 'das Raumschiff, das Raumfahrzeug',
      ex('The [[spacecraft]] landed on the far side of the moon.', 'Аппарат сел на обратной стороне Луны.', 'Das Raumfahrzeug landete auf der Rückseite des Mondes.')),
    N('en:w7:radiation', 'radiation', '', 'B2', 'излучение, радиация', 'die Strahlung',
      ex('Lead protects you from [[radiation]].', 'Свинец защищает от излучения.', 'Blei schützt vor Strahlung.')),
    N('en:w7:species', 'species', 'species', 'B2', 'вид (биологический)', 'die Art, die Spezies',
      ex('A new [[species]] of frog was found in Peru.', 'В Перу нашли новый вид лягушек.', 'In Peru wurde eine neue Froschart entdeckt.')),
    W('en:w7:extinct', 'adj', 'extinct', 'B2', 'вымерший', 'ausgestorben',
      ex('Wolves have been [[extinct]] in Britain for centuries.', 'В Британии волки вымерли много веков назад.', 'In Großbritannien sind Wölfe seit Jahrhunderten ausgestorben.')),
    N('en:w7:fossil', 'fossil', 'fossils', 'B2', 'окаменелость', 'das Fossil',
      ex('We found a [[fossil]] on the beach.', 'На пляже мы нашли окаменелость.', 'Wir fanden am Strand ein Fossil.')),
    W('en:w7:accurate', 'adj', 'accurate', 'B2', 'точный', 'genau, präzise',
      ex('The scales aren’t very [[accurate]].', 'Эти весы не очень точные.', 'Die Waage ist nicht sehr genau.')),
    N('en:w7:measurement', 'measurement', 'measurements', 'B2', 'измерение, размер', 'die Messung, das Maß',
      ex('Take the [[measurements]] twice.', 'Проведи измерения дважды.', 'Führ die Messungen zweimal durch.')),
    V('en:w7:evaporate', 'evaporate', ['evaporates', 'evaporated', 'evaporated'], 'B2', 'испаряться', 'verdunsten',
      ex('The water [[evaporated]] within an hour.', 'Вода испарилась за час.', 'Das Wasser verdunstete innerhalb einer Stunde.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_rights', items: [
    W('en:w7:lawful', 'adj', 'lawful', 'B2', 'законный', 'rechtmäßig',
      ex('Was the arrest [[lawful]]?', 'Был ли арест законным?', 'War die Festnahme rechtmäßig?')),
    N('en:w7:legal-advice', 'legal advice', '', 'B2', 'юридическая консультация', 'die Rechtsberatung',
      ex('Get [[legal advice]] before you sign.', 'Проконсультируйся с юристом, прежде чем подписывать.', 'Hol dir rechtlichen Rat, bevor du unterschreibst.')),
    N('en:w7:terms-and-conditions', 'terms and conditions', 'terms and conditions', 'B2', 'условия договора', 'die Allgemeinen Geschäftsbedingungen',
      ex('Nobody reads the [[terms and conditions]].', 'Условия никто не читает.', 'Die Geschäftsbedingungen liest niemand.'), ['Только во множественном числе.', 'Nur im Plural.']),
    N('en:w7:data-protection', 'data protection', '', 'B2', 'защита данных', 'der Datenschutz',
      ex('I can’t tell you that for [[data protection]] reasons.', 'Из-за правил защиты данных я не могу вам этого сказать.', 'Aus Datenschutzgründen darf ich Ihnen das nicht sagen.')),
    N('en:w7:consumer-rights', 'consumer rights', 'consumer rights', 'B2', 'права потребителя', 'die Verbraucherrechte',
      ex('Know your [[consumer rights]].', 'Знай свои права потребителя.', 'Kenne deine Rechte als Verbraucher.'), ['Только во множественном числе.', 'Nur im Plural.']),
    W('en:w7:on-behalf-of', 'phrase', 'on behalf of', 'B2', 'от имени', 'im Namen von, im Auftrag von',
      ex('I’m writing [[on behalf of]] my mother.', 'Я пишу от имени своей матери.', 'Ich schreibe im Namen meiner Mutter.')),
    N('en:w7:precedent', 'precedent', 'precedents', 'B2', 'прецедент', 'der Präzedenzfall',
      ex('The judgment set a [[precedent]].', 'Это решение создало прецедент.', 'Das Urteil schuf einen Präzedenzfall.')),
    N('en:w7:civil-liberties', 'civil liberties', 'civil liberties', 'B2', 'гражданские свободы', 'die bürgerlichen Freiheiten',
      ex('The new law threatens our [[civil liberties]].', 'Новый закон угрожает нашим гражданским свободам.', 'Das neue Gesetz bedroht unsere bürgerlichen Freiheiten.'), ['Только во множественном числе.', 'Nur im Plural.']),
    N('en:w7:proof-of-identity', 'proof of identity', '', 'B2', 'документ, удостоверяющий личность', 'der Identitätsnachweis',
      ex('Bring some [[proof of identity]] with you.', 'Возьмите с собой удостоверение личности.', 'Bringen Sie einen Identitätsnachweis mit.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_health', items: [
    N('en:w7:plaster', 'plaster', 'plasters', 'B2', 'пластырь; гипс', 'das Pflaster; der Gips',
      ex('Put a [[plaster]] on it and you’ll be fine.', 'Наклей пластырь, и всё пройдёт.', 'Kleb ein Pflaster drauf, dann wird das wieder.')),
    N('en:w7:stitches', 'stitches', 'stitches', 'B2', 'швы (на ране)', 'die (Wund-)Nähte, die Stiche',
      ex('The cut needed six [[stitches]].', 'На порез наложили шесть швов.', 'Der Schnitt musste mit sechs Stichen genäht werden.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w7:crutches', 'crutches', 'crutches', 'B2', 'костыли', 'die Krücken',
      ex('He was on [[crutches]] for six weeks.', 'Он шесть недель ходил на костылях.', 'Er ging sechs Wochen an Krücken.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w7:physiotherapy', 'physiotherapy', '', 'B2', 'физиотерапия, лечебная гимнастика', 'die Physiotherapie, die Krankengymnastik',
      ex('[[Physiotherapy]] helped my back a lot.', 'Физиотерапия очень помогла моей спине.', 'Die Physiotherapie hat meinem Rücken sehr geholfen.')),
    N('en:w7:jab', 'jab', 'jabs', 'B2', 'укол, прививка', 'die Spritze, die Impfung',
      ex('Have you had your flu [[jab]] yet?', 'Ты уже сделал прививку от гриппа?', 'Hast du schon deine Grippeimpfung bekommen?'), ['Британское, разговорное.', 'Britisch, umgangssprachlich.']),
    N('en:w7:hay-fever', 'hay fever', '', 'B2', 'сенная лихорадка', 'der Heuschnupfen',
      ex('My [[hay fever]] is terrible in May.', 'В мае меня страшно мучает аллергия на пыльцу.', 'Im Mai ist mein Heuschnupfen furchtbar.')),
    N('en:w7:food-poisoning', 'food poisoning', '', 'B2', 'пищевое отравление', 'die Lebensmittelvergiftung',
      ex('Half the guests got [[food poisoning]].', 'Половина гостей отравилась.', 'Die Hälfte der Gäste bekam eine Lebensmittelvergiftung.')),
    W('en:w7:itchy', 'adj', 'itchy', 'B2', 'зудящий', 'juckend',
      ex('My eyes are [[itchy]].', 'У меня чешутся глаза.', 'Mir jucken die Augen.')),
    N('en:w7:blister', 'blister', 'blisters', 'B2', 'волдырь, мозоль', 'die Blase',
      ex('These boots gave me [[blisters]].', 'Эти ботинки натёрли мне мозоли.', 'Von diesen Stiefeln habe ich Blasen bekommen.')),
    W('en:w7:come-down-with', 'phrasal verb', 'come down with', 'B2', 'заболеть чем-либо', '(an etwas) erkranken, etwas bekommen',
      ex('I think I’m [[coming down with]] a cold.', 'Кажется, я простужаюсь.', 'Ich glaube, ich bekomme eine Erkältung.')),
    N('en:w7:care-home', 'care home', 'care homes', 'B2', 'дом престарелых', 'das Pflegeheim',
      ex('Her father moved into a [[care home]].', 'Её отец переехал в дом престарелых.', 'Ihr Vater ist in ein Pflegeheim gezogen.'))
  ]});

  GT.register({ tab: 'words', topic: 'b2_culture', items: [
    N('en:w7:applause', 'applause', '', 'B2', 'аплодисменты', 'der Applaus',
      ex('The [[applause]] went on for ten minutes.', 'Аплодисменты длились десять минут.', 'Der Applaus dauerte zehn Minuten.')),
    N('en:w7:novelist', 'novelist', 'novelists', 'B2', 'романист', 'der Romanautor',
      ex('She’s a [[novelist]] and a doctor.', 'Она писательница и врач.', 'Sie ist Romanautorin und Ärztin.')),
    N('en:w7:villain', 'villain', 'villains', 'B2', 'злодей', 'der Bösewicht',
      ex('The [[villain]] is the best part of the film.', 'Злодей — лучшее, что есть в фильме.', 'Der Bösewicht ist das Beste am Film.')),
    N('en:w7:lyrics', 'lyrics', 'lyrics', 'B2', 'текст песни', 'der Liedtext',
      ex('I love the tune but the [[lyrics]] are awful.', 'Мелодия мне нравится, а вот текст ужасный.', 'Die Melodie mag ich, aber der Text ist furchtbar.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w7:subtitle', 'subtitle', 'subtitles', 'B2', 'субтитр', 'der Untertitel',
      ex('I watch everything with [[subtitles]].', 'Я всё смотрю с субтитрами.', 'Ich schaue alles mit Untertiteln.')),
    W('en:w7:dubbed', 'adj', 'dubbed', 'B2', 'дублированный', 'synchronisiert',
      ex('I can’t stand [[dubbed]] films.', 'Терпеть не могу дублированные фильмы.', 'Synchronisierte Filme kann ich nicht ausstehen.')),
    N('en:w7:interval', 'interval', 'intervals', 'B2', 'антракт; промежуток', 'die Pause (im Theater); der Abstand',
      ex('Shall we get a drink in the [[interval]]?', 'Возьмём что-нибудь выпить в антракте?', 'Holen wir uns in der Pause etwas zu trinken?')),
    N('en:w7:pottery', 'pottery', '', 'B2', 'керамика, гончарное дело', 'die Keramik, die Töpferei',
      ex('She does [[pottery]] on Thursday evenings.', 'По четвергам вечером она занимается керамикой.', 'Donnerstagabends töpfert sie.')),
    W('en:w7:award-winning', 'adj', 'award-winning', 'B2', 'удостоенный наград', 'preisgekrönt',
      ex('He’s an [[award-winning]] photographer.', 'Он фотограф, удостоенный многих наград.', 'Er ist ein preisgekrönter Fotograf.')),
    N('en:w7:spoiler', 'spoiler', 'spoilers', 'B2', 'спойлер', 'der Spoiler',
      ex('No [[spoilers]], please!', 'Только без спойлеров!', 'Bitte keine Spoiler!'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_society', items: [
    N('en:w7:grievance', 'grievance', 'grievances', 'B2', 'обида, повод для недовольства', 'der Missstand, die Beschwerde',
      ex('The strike grew out of old [[grievances]].', 'Забастовка выросла из старых обид.', 'Der Streik entstand aus alten Missständen.')),
    N('en:w7:outcast', 'outcast', 'outcasts', 'B2', 'изгой', 'der/die Ausgestoßene',
      ex('After the scandal he was treated like an [[outcast]].', 'После скандала с ним обращались как с изгоем.', 'Nach dem Skandal wurde er wie ein Ausgestoßener behandelt.')),
    N('en:w7:empowerment', 'empowerment', '', 'C1', 'расширение прав и возможностей', 'die Selbstbestimmung, die Stärkung',
      ex('The project is about the [[empowerment]] of young women.', 'Цель проекта — придать молодым женщинам сил и уверенности.', 'Das Projekt soll junge Frauen stärken.')),
    N('en:w7:bystander', 'bystander', 'bystanders', 'B2', 'случайный свидетель', 'der/die Umstehende, der Zuschauer',
      ex('A [[bystander]] filmed the whole thing.', 'Случайный прохожий всё снял на видео.', 'Ein Umstehender filmte alles.')),
    W('en:w7:entrenched', 'adj', 'entrenched', 'C1', 'укоренившийся', 'festgefahren, tief verwurzelt',
      ex('It’s hard to change such [[entrenched]] habits.', 'Трудно изменить столь укоренившиеся привычки.', 'So festgefahrene Gewohnheiten lassen sich schwer ändern.')),
    N('en:w7:working-class', 'working class', 'working classes', 'B2', 'рабочий класс', 'die Arbeiterklasse',
      ex('The party has lost the support of the [[working class]].', 'Партия лишилась поддержки рабочего класса.', 'Die Partei hat den Rückhalt der Arbeiterklasse verloren.')),
    N('en:w7:conformity', 'conformity', '', 'C1', 'конформизм; соответствие', 'die Konformität, die Anpassung',
      ex('School uniforms are said to encourage [[conformity]].', 'Говорят, школьная форма приучает быть как все.', 'Schuluniformen sollen die Anpassung fördern.')),
    N('en:w7:deprivation', 'deprivation', '', 'C1', 'лишения, нужда', 'die Entbehrung, die Armut',
      ex('The area has suffered decades of [[deprivation]].', 'Этот район уже десятилетиями живёт в нужде.', 'Die Gegend leidet seit Jahrzehnten unter Armut.')),
    N('en:w7:community-spirit', 'community spirit', '', 'B2', 'чувство общности', 'der Gemeinschaftssinn',
      ex('The flood brought out the [[community spirit]].', 'Наводнение сплотило жителей.', 'Das Hochwasser weckte den Gemeinschaftssinn.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_economy', items: [
    N('en:w7:boom', 'boom', 'booms', 'B2', 'бум, подъём', 'der Boom, der Aufschwung',
      ex('The town grew rich during the wool [[boom]].', 'Город разбогател во время шерстяного бума.', 'Die Stadt wurde im Wollboom reich.')),
    N('en:w7:shortage', 'shortage', 'shortages', 'B2', 'нехватка, дефицит', 'der Mangel, die Knappheit',
      ex('There’s a [[shortage]] of plumbers.', 'Сантехников не хватает.', 'Es herrscht Mangel an Klempnern.')),
    V('en:w7:skyrocket', 'skyrocket', ['skyrockets', 'skyrocketed', 'skyrocketed'], 'C1', 'взлететь (о ценах)', 'in die Höhe schießen',
      ex('Energy prices have [[skyrocketed]].', 'Цены на энергию взлетели.', 'Die Energiepreise sind in die Höhe geschossen.')),
    V('en:w7:dwindle', 'dwindle', ['dwindles', 'dwindled', 'dwindled'], 'C1', 'сокращаться, таять', 'schwinden',
      ex('Their savings are [[dwindling]] fast.', 'Их сбережения быстро тают.', 'Ihre Ersparnisse schwinden schnell.')),
    N('en:w7:exchange-rate', 'exchange rate', 'exchange rates', 'C1', 'обменный курс', 'der Wechselkurs',
      ex('The [[exchange rate]] is awful at the airport.', 'В аэропорту ужасный курс.', 'Am Flughafen ist der Wechselkurs miserabel.')),
    N('en:w7:raw-material', 'raw material', 'raw materials', 'C1', 'сырьё', 'der Rohstoff',
      ex('The country exports [[raw materials]] and imports machines.', 'Страна вывозит сырьё и ввозит машины.', 'Das Land exportiert Rohstoffe und importiert Maschinen.')),
    N('en:w7:trade-war', 'trade war', 'trade wars', 'C1', 'торговая война', 'der Handelskrieg',
      ex('Nobody wins a [[trade war]].', 'В торговой войне победителей нет.', 'Einen Handelskrieg gewinnt niemand.')),
    N('en:w7:labour-market', 'labour market', 'labour markets', 'C1', 'рынок труда', 'der Arbeitsmarkt',
      ex('The [[labour market]] is changing rapidly.', 'Рынок труда быстро меняется.', 'Der Arbeitsmarkt verändert sich rasant.')),
    N('en:w7:black-market', 'black market', 'black markets', 'C1', 'чёрный рынок', 'der Schwarzmarkt',
      ex('Tickets were going for £500 on the [[black market]].', 'На чёрном рынке билеты шли по пятьсот фунтов.', 'Auf dem Schwarzmarkt gingen die Karten für 500 Pfund weg.')),
    N('en:w7:public-debt', 'public debt', '', 'C1', 'государственный долг', 'die Staatsverschuldung',
      ex('[[Public debt]] has reached a record level.', 'Государственный долг достиг рекордного уровня.', 'Die Staatsverschuldung ist auf Rekordniveau.')),
    N('en:w7:venture-capital', 'venture capital', '', 'C1', 'венчурный капитал', 'das Risikokapital, das Wagniskapital',
      ex('The start-up lives on [[venture capital]].', 'Стартап живёт на венчурный капитал.', 'Das Start-up lebt von Risikokapital.')),
    V('en:w7:stimulate', 'stimulate', ['stimulates', 'stimulated', 'stimulated'], 'C1', 'стимулировать', 'ankurbeln, anregen',
      ex('Tax cuts are meant to [[stimulate]] the economy.', 'Снижение налогов должно стимулировать экономику.', 'Steuersenkungen sollen die Wirtschaft ankurbeln.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_science', items: [
    V('en:w7:cite', 'cite', ['cites', 'cited', 'cited'], 'C1', 'цитировать, ссылаться', 'zitieren, anführen',
      ex('The paper has been [[cited]] four hundred times.', 'На статью сослались четыреста раз.', 'Der Artikel wurde vierhundertmal zitiert.')),
    N('en:w7:citation', 'citation', 'citations', 'B2', 'ссылка на источник; цитата', 'die Quellenangabe, das Zitat',
      ex('You’re missing a [[citation]] here.', 'Здесь не хватает ссылки на источник.', 'Hier fehlt eine Quellenangabe.')),
    N('en:w7:fieldwork', 'fieldwork', '', 'C1', 'полевые исследования', 'die Feldforschung',
      ex('She did her [[fieldwork]] in a fishing village.', 'Полевые исследования она проводила в рыбацкой деревне.', 'Ihre Feldforschung machte sie in einem Fischerdorf.')),
    N('en:w7:guinea-pig', 'guinea pig', 'guinea pigs', 'B2', 'подопытный кролик; морская свинка', 'das Versuchskaninchen; das Meerschweinchen',
      ex('Can I use you as a [[guinea pig]] for my curry?', 'Можно испытать на тебе моё карри?', 'Darf ich dich als Versuchskaninchen für mein Curry benutzen?')),
    N('en:w7:antibody', 'antibody', 'antibodies', 'B2', 'антитело', 'der Antikörper',
      ex('The body needs time to produce [[antibodies]].', 'Организму нужно время, чтобы выработать антитела.', 'Der Körper braucht Zeit, um Antikörper zu bilden.')),
    N('en:w7:stem-cell', 'stem cell', 'stem cells', 'B2', 'стволовая клетка', 'die Stammzelle',
      ex('[[Stem cells]] can turn into almost any tissue.', 'Стволовые клетки могут превратиться почти в любую ткань.', 'Stammzellen können fast jedes Gewebe bilden.')),
    W('en:w7:quantitative', 'adj', 'quantitative', 'C1', 'количественный', 'quantitativ',
      ex('The study combines interviews with [[quantitative]] data.', 'В исследовании интервью дополнены количественными данными.', 'Die Studie verbindet Interviews mit quantitativen Daten.')),
    N('en:w7:academia', 'academia', '', 'C1', 'научный мир, академическая среда', 'der Wissenschaftsbetrieb, die akademische Welt',
      ex('She left [[academia]] and opened a bakery.', 'Она ушла из науки и открыла пекарню.', 'Sie verließ den Wissenschaftsbetrieb und eröffnete eine Bäckerei.')),
    N('en:w7:sceptic', 'sceptic', 'sceptics', 'B2', 'скептик', 'der Skeptiker',
      ex('The results convinced even the [[sceptics]].', 'Результаты убедили даже скептиков.', 'Die Ergebnisse überzeugten sogar die Skeptiker.')),
    N('en:w7:pseudoscience', 'pseudoscience', 'pseudosciences', 'C1', 'псевдонаука', 'die Pseudowissenschaft',
      ex('Astrology is [[pseudoscience]], but it’s fun.', 'Астрология — псевдонаука, но забавная.', 'Astrologie ist Pseudowissenschaft, macht aber Spaß.')),
    N('en:w7:catalyst', 'catalyst', 'catalysts', 'C1', 'катализатор', 'der Katalysator',
      ex('The scandal was the [[catalyst]] for change.', 'Скандал стал катализатором перемен.', 'Der Skandal war der Auslöser für Veränderungen.')),
    N('en:w7:pathogen', 'pathogen', 'pathogens', 'C1', 'возбудитель болезни', 'der Krankheitserreger',
      ex('The [[pathogen]] spreads through water.', 'Возбудитель распространяется через воду.', 'Der Erreger verbreitet sich über das Wasser.')),
    N('en:w7:rigour', 'rigour', '', 'C1', 'строгость, тщательность', 'die Strenge, die Gründlichkeit',
      ex('The research lacks academic [[rigour]].', 'Исследованию не хватает научной строгости.', 'Der Forschung fehlt es an wissenschaftlicher Strenge.')),
    N('en:w7:big-bang', 'Big Bang', '', 'B2', 'Большой взрыв', 'der Urknall',
      ex('What was there before the [[Big Bang]]?', 'Что было до Большого взрыва?', 'Was war vor dem Urknall?'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_arts', items: [
    W('en:w7:vivid', 'adj', 'vivid', 'C1', 'яркий, живой', 'lebhaft, anschaulich',
      ex('She has a [[vivid]] memory of that summer.', 'Она живо помнит то лето.', 'Sie erinnert sich lebhaft an jenen Sommer.')),
    N('en:w7:cliche', 'cliché', 'clichés', 'B2', 'клише, штамп', 'das Klischee',
      ex('The ending is a complete [[cliché]].', 'Концовка — сплошное клише.', 'Das Ende ist ein einziges Klischee.')),
    N('en:w7:metaphor', 'metaphor', 'metaphors', 'B2', 'метафора', 'die Metapher',
      ex('The storm is a [[metaphor]] for their marriage.', 'Буря — метафора их брака.', 'Der Sturm ist eine Metapher für ihre Ehe.')),
    N('en:w7:irony', 'irony', 'ironies', 'B2', 'ирония', 'die Ironie',
      ex('The [[irony]] is that the punctuality trainer is always late.', 'Ирония в том, что тренер по пунктуальности вечно опаздывает.', 'Die Ironie ist, dass der Pünktlichkeitstrainer immer zu spät kommt.')),
    N('en:w7:biography', 'biography', 'biographies', 'B2', 'биография', 'die Biografie',
      ex('I’m reading a [[biography]] of Marie Curie.', 'Я читаю биографию Марии Кюри.', 'Ich lese eine Biografie von Marie Curie.')),
    N('en:w7:coming-of-age-novel', 'coming-of-age novel', 'coming-of-age novels', 'C1', 'роман взросления', 'der Coming-of-Age-Roman, der Entwicklungsroman',
      ex('It’s a [[coming-of-age novel]] set in Dublin.', 'Это роман взросления, действие происходит в Дублине.', 'Es ist ein Entwicklungsroman, der in Dublin spielt.')),
    N('en:w7:rhyme', 'rhyme', 'rhymes', 'B2', 'рифма', 'der Reim',
      ex('Not every poem needs a [[rhyme]].', 'Не каждому стихотворению нужна рифма.', 'Nicht jedes Gedicht braucht einen Reim.')),
    N('en:w7:rendition', 'rendition', 'renditions', 'C1', 'исполнение, интерпретация', 'die Interpretation, die Darbietung',
      ex('Her [[rendition]] of the anthem moved everyone.', 'Её исполнение гимна тронуло всех.', 'Ihre Interpretation der Hymne rührte alle.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_psych', items: [
    N('en:w7:phobia', 'phobia', 'phobias', 'B2', 'фобия', 'die Phobie',
      ex('He has a [[phobia]] of lifts.', 'Он панически боится лифтов.', 'Er hat eine Phobie vor Aufzügen.')),
    N('en:w7:therapist', 'therapist', 'therapists', 'B2', 'психотерапевт', 'der Therapeut',
      ex('My [[therapist]] says I should keep a diary.', 'Мой психотерапевт советует вести дневник.', 'Meine Therapeutin sagt, ich soll Tagebuch führen.')),
    W('en:w7:depressed', 'adj', 'depressed', 'B2', 'подавленный, в депрессии', 'depressiv, niedergeschlagen',
      ex('He was [[depressed]] for months after losing his job.', 'Потеряв работу, он несколько месяцев был в депрессии.', 'Nach dem Jobverlust war er monatelang depressiv.')),
    N('en:w7:self-awareness', 'self-awareness', '', 'C1', 'самосознание, понимание себя', 'die Selbstwahrnehmung, die Selbsterkenntnis',
      ex('A little [[self-awareness]] wouldn’t hurt him.', 'Ему не помешало бы взглянуть на себя со стороны.', 'Ein bisschen Selbsterkenntnis würde ihm nicht schaden.')),
    W('en:w7:passive-aggressive', 'adj', 'passive-aggressive', 'C1', 'пассивно-агрессивный', 'passiv-aggressiv',
      ex('She left a [[passive-aggressive]] note on the fridge.', 'Она оставила на холодильнике пассивно-агрессивную записку.', 'Sie hinterließ einen passiv-aggressiven Zettel am Kühlschrank.')),
    N('en:w7:introvert', 'introvert', 'introverts', 'B2', 'интроверт', 'der/die Introvertierte',
      ex('As an [[introvert]], I need time alone after parties.', 'Я интроверт, и после вечеринок мне нужно побыть одному.', 'Ich bin introvertiert und brauche nach Partys Zeit für mich.')),
    N('en:w7:guilt', 'guilt', '', 'B2', 'вина, чувство вины', 'die Schuld, die Schuldgefühle',
      ex('He was eaten up with [[guilt]].', 'Его съедало чувство вины.', 'Er wurde von Schuldgefühlen zerfressen.')),
    N('en:w7:shame', 'shame', '', 'B2', 'стыд', 'die Scham',
      ex('There’s no [[shame]] in asking for help.', 'Нет ничего стыдного в том, чтобы попросить о помощи.', 'Um Hilfe zu bitten ist keine Schande.')),
    N('en:w7:mental-block', 'mental block', 'mental blocks', 'C1', 'психологический барьер, ступор', 'die Blockade, die mentale Sperre',
      ex('I have a [[mental block]] about maths.', 'С математикой у меня ступор.', 'Bei Mathe habe ich eine Blockade.')),
    N('en:w7:gaslighting', 'gaslighting', '', 'C1', 'газлайтинг', 'das Gaslighting',
      ex('Telling her she imagined it is [[gaslighting]].', 'Убеждать её, что ей всё померещилось, — это газлайтинг.', 'Ihr einzureden, sie habe sich das eingebildet, ist Gaslighting.')),
    N('en:w7:perception', 'perception', 'perceptions', 'C1', 'восприятие', 'die Wahrnehmung',
      ex('Our [[perception]] of time changes with age.', 'С возрастом меняется наше восприятие времени.', 'Mit dem Alter verändert sich unsere Wahrnehmung der Zeit.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_history', items: [
    N('en:w7:emperor', 'emperor', 'emperors', 'B2', 'император', 'der Kaiser',
      ex('The [[emperor]] died without an heir.', 'Император умер, не оставив наследника.', 'Der Kaiser starb ohne Erben.')),
    N('en:w7:civil-war', 'civil war', 'civil wars', 'B2', 'гражданская война', 'der Bürgerkrieg',
      ex('The [[civil war]] divided whole families.', 'Гражданская война разделила целые семьи.', 'Der Bürgerkrieg entzweite ganze Familien.')),
    V('en:w7:conquer', 'conquer', ['conquers', 'conquered', 'conquered'], 'C1', 'завоевать', 'erobern',
      ex('The Normans [[conquered]] England in 1066.', 'Норманны завоевали Англию в 1066 году.', 'Die Normannen eroberten England im Jahr 1066.')),
    N('en:w7:ruins', 'ruins', 'ruins', 'B2', 'руины', 'die Ruinen',
      ex('We had a picnic among the [[ruins]].', 'Мы устроили пикник среди руин.', 'Wir picknickten zwischen den Ruinen.'), ['Обычно во множественном числе.', 'Meist im Plural.']),
    N('en:w7:historian', 'historian', 'historians', 'B2', 'историк', 'der Historiker',
      ex('[[Historians]] still argue about the causes.', 'Историки до сих пор спорят о причинах.', 'Historiker streiten noch immer über die Ursachen.')),
    N('en:w7:turning-point', 'turning point', 'turning points', 'C1', 'поворотный момент', 'der Wendepunkt',
      ex('The battle was a [[turning point]] in the war.', 'Эта битва стала поворотным моментом в войне.', 'Die Schlacht war ein Wendepunkt im Krieg.')),
    W('en:w7:date-back-to', 'phrasal verb', 'date back to', 'C1', 'относиться к (времени)', 'zurückgehen auf, stammen aus',
      ex('The church [[dates back to]] the twelfth century.', 'Церковь построена в двенадцатом веке.', 'Die Kirche stammt aus dem zwölften Jahrhundert.')),
    N('en:w7:dictatorship', 'dictatorship', 'dictatorships', 'B2', 'диктатура', 'die Diktatur',
      ex('She grew up under a [[dictatorship]].', 'Она выросла при диктатуре.', 'Sie wuchs in einer Diktatur auf.')),
    N('en:w7:archaeologist', 'archaeologist', 'archaeologists', 'B2', 'археолог', 'der Archäologe, die Archäologin',
      ex('[[Archaeologists]] found a Roman spoon.', 'Археологи нашли римскую ложку.', 'Archäologen fanden einen römischen Löffel.')),
    V('en:w7:unearth', 'unearth', ['unearths', 'unearthed', 'unearthed'], 'C1', 'откопать, раскопать', 'ausgraben, zutage fördern',
      ex('A farmer [[unearthed]] the coins with his plough.', 'Фермер выкопал монеты плугом.', 'Ein Bauer förderte die Münzen mit dem Pflug zutage.')),
    N('en:w7:plague', 'plague', 'plagues', 'C1', 'чума; напасть', 'die Pest; die Plage',
      ex('The [[plague]] killed a third of the population.', 'Чума унесла треть населения.', 'Die Pest tötete ein Drittel der Bevölkerung.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_ethics', items: [
    N('en:w7:hypocrite', 'hypocrite', 'hypocrites', 'B2', 'лицемер', 'der Heuchler',
      ex('You smoke yourself, you [[hypocrite]]!', 'Ты же сам куришь, лицемер!', 'Du rauchst doch selbst, du Heuchler!')),
    W('en:w7:immoral', 'adj', 'immoral', 'B2', 'аморальный', 'unmoralisch',
      ex('It may be legal, but it’s still [[immoral]].', 'Может, это и законно, но всё равно аморально.', 'Es mag legal sein, aber unmoralisch ist es trotzdem.')),
    W('en:w7:principled', 'adj', 'principled', 'C1', 'принципиальный', 'prinzipientreu',
      ex('She took a [[principled]] stand and resigned.', 'Она заняла принципиальную позицию и ушла в отставку.', 'Sie blieb ihren Grundsätzen treu und trat zurück.')),
    V('en:w7:bribe', 'bribe', ['bribes', 'bribed', 'bribed'], 'B2', 'подкупать', 'bestechen',
      ex('He [[bribed]] the children with ice cream.', 'Он подкупил детей мороженым.', 'Er bestach die Kinder mit Eis.')),
    W('en:w7:corrupt', 'adj', 'corrupt', 'B2', 'коррумпированный', 'korrupt',
      ex('Half the police force was [[corrupt]].', 'Половина полиции была коррумпирована.', 'Die halbe Polizei war korrupt.')),
    N('en:w7:animal-testing', 'animal testing', '', 'B2', 'испытания на животных', 'die Tierversuche',
      ex('This brand is strictly against [[animal testing]].', 'Эта марка категорически против испытаний на животных.', 'Diese Marke ist strikt gegen Tierversuche.')),
    N('en:w7:forgiveness', 'forgiveness', '', 'B2', 'прощение', 'die Vergebung',
      ex('[[Forgiveness]] takes time.', 'Чтобы простить, нужно время.', 'Vergebung braucht Zeit.')),
    W('en:w7:unscrupulous', 'adj', 'unscrupulous', 'C1', 'беспринципный', 'skrupellos',
      ex('[[Unscrupulous]] landlords charge a fortune.', 'Беспринципные арендодатели дерут втридорога.', 'Skrupellose Vermieter verlangen ein Vermögen.')),
    N('en:w7:the-greater-good', 'the greater good', '', 'C1', 'общее благо', 'das Gemeinwohl, das höhere Wohl',
      ex('They claimed it was for [[the greater good]].', 'Они утверждали, что всё это ради общего блага.', 'Sie behaupteten, es diene dem höheren Wohl.')),
    N('en:w7:assisted-dying', 'assisted dying', '', 'B2', 'помощь в добровольном уходе из жизни', 'die Sterbehilfe',
      ex('Parliament is debating [[assisted dying]].', 'Парламент обсуждает закон о помощи в добровольном уходе из жизни.', 'Das Parlament debattiert über Sterbehilfe.')),
    N('en:w7:paradox', 'paradox', 'paradoxes', 'B2', 'парадокс', 'das Paradox',
      ex('It’s a [[paradox]]: the more choice, the less joy.', 'Парадокс: чем больше выбор, тем меньше радости.', 'Es ist paradox: je mehr Auswahl, desto weniger Freude.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_city', items: [
    N('en:w7:skyscraper', 'skyscraper', 'skyscrapers', 'B2', 'небоскрёб', 'der Wolkenkratzer',
      ex('From the [[skyscraper]] you can see the sea.', 'С небоскрёба видно море.', 'Vom Wolkenkratzer aus sieht man das Meer.')),
    N('en:w7:high-street', 'high street', 'high streets', 'B2', 'главная торговая улица', 'die Haupteinkaufsstraße',
      ex('Half the shops on the [[high street]] are empty.', 'Половина магазинов на главной улице пустует.', 'Die Hälfte der Läden in der Haupteinkaufsstraße steht leer.')),
    W('en:w7:densely-populated', 'adj', 'densely populated', 'B2', 'густонаселённый', 'dicht besiedelt',
      ex('It’s the most [[densely populated]] part of the city.', 'Это самая густонаселённая часть города.', 'Das ist der am dichtesten besiedelte Teil der Stadt.')),
    N('en:w7:noise-pollution', 'noise pollution', '', 'B2', 'шумовое загрязнение', 'die Lärmbelastung',
      ex('Residents complain about [[noise pollution]].', 'Жители жалуются на шум.', 'Die Anwohner klagen über Lärmbelastung.')),
    N('en:w7:allotment', 'allotment', 'allotments', 'C1', 'огородный участок в аренду', 'der Schrebergarten',
      ex('He grows potatoes on his [[allotment]].', 'На своём участке он выращивает картошку.', 'In seinem Schrebergarten baut er Kartoffeln an.')),
    N('en:w7:social-housing', 'social housing', '', 'B2', 'социальное жильё', 'der soziale Wohnungsbau, die Sozialwohnungen',
      ex('The waiting list for [[social housing]] is ten years long.', 'Очередь на социальное жильё растянулась на десять лет.', 'Auf eine Sozialwohnung wartet man zehn Jahre.')),
    W('en:w7:soulless', 'adj', 'soulless', 'C1', 'бездушный', 'seelenlos',
      ex('The new district feels [[soulless]].', 'Новый район кажется бездушным.', 'Das neue Viertel wirkt seelenlos.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_media', items: [
    N('en:w7:source', 'source', 'sources', 'B2', 'источник', 'die Quelle',
      ex('Always check the [[source]].', 'Всегда проверяй источник.', 'Prüf immer die Quelle.')),
    W('en:w7:unbiased', 'adj', 'unbiased', 'C1', 'беспристрастный', 'unvoreingenommen',
      ex('There’s no such thing as an [[unbiased]] report.', 'Совершенно беспристрастных репортажей не бывает.', 'Einen völlig unvoreingenommenen Bericht gibt es nicht.')),
    V('en:w7:downplay', 'downplay', ['downplays', 'downplayed', 'downplayed'], 'C1', 'преуменьшать', 'herunterspielen',
      ex('The minister [[downplayed]] the risks.', 'Министр преуменьшил риски.', 'Der Minister spielte die Risiken herunter.')),
    N('en:w7:breaking-news', 'breaking news', '', 'B2', 'экстренные новости', 'die Eilmeldung',
      ex('We interrupt this programme for some [[breaking news]].', 'Мы прерываем передачу ради экстренных новостей.', 'Wir unterbrechen das Programm für eine Eilmeldung.')),
    N('en:w7:press-conference', 'press conference', 'press conferences', 'B2', 'пресс-конференция', 'die Pressekonferenz',
      ex('She walked out of the [[press conference]].', 'Она демонстративно ушла с пресс-конференции.', 'Sie verließ die Pressekonferenz unter Protest.')),
    N('en:w7:scaremongering', 'scaremongering', '', 'C1', 'нагнетание страха', 'die Panikmache',
      ex('That’s just [[scaremongering]].', 'Это просто запугивание.', 'Das ist reine Panikmache.')),
    N('en:w7:hidden-agenda', 'hidden agenda', 'hidden agendas', 'C1', 'скрытые мотивы', 'die versteckte Absicht',
      ex('I suspect he has a [[hidden agenda]].', 'Подозреваю, что у него есть скрытые мотивы.', 'Ich vermute, er verfolgt eine versteckte Absicht.')),
    N('en:w7:public-opinion', 'public opinion', '', 'B2', 'общественное мнение', 'die öffentliche Meinung',
      ex('[[Public opinion]] has shifted.', 'Общественное мнение изменилось.', 'Die öffentliche Meinung hat sich gewandelt.')),
    V('en:w7:sway', 'sway', ['sways', 'swayed', 'swayed'], 'C1', 'склонить, повлиять; качаться', 'umstimmen, beeinflussen; schwanken',
      ex('Nothing could [[sway]] the jury.', 'Ничто не могло повлиять на присяжных.', 'Nichts konnte die Geschworenen umstimmen.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_climate', items: [
    N('en:w7:global-warming', 'global warming', '', 'B2', 'глобальное потепление', 'die Erderwärmung',
      ex('[[Global warming]] is melting the glaciers.', 'Из-за глобального потепления тают ледники.', 'Die Erderwärmung lässt die Gletscher schmelzen.')),
    N('en:w7:nuclear-power', 'nuclear power', '', 'B2', 'атомная энергия', 'die Atomkraft',
      ex('The country is phasing out [[nuclear power]].', 'Страна отказывается от атомной энергии.', 'Das Land steigt aus der Atomkraft aus.')),
    N('en:w7:greenwashing', 'greenwashing', '', 'C1', 'гринвошинг, показная экологичность', 'das Greenwashing',
      ex('A green logo isn’t enough, that’s [[greenwashing]].', 'Зелёного логотипа мало, это показуха.', 'Ein grünes Logo reicht nicht, das ist Greenwashing.')),
    N('en:w7:fertiliser', 'fertiliser', 'fertilisers', 'B2', 'удобрение', 'der Dünger',
      ex('Too much [[fertiliser]] ends up in the river.', 'Слишком много удобрений попадает в реку.', 'Zu viel Dünger landet im Fluss.')),
    N('en:w7:compost', 'compost', '', 'B2', 'компост', 'der Kompost',
      ex('Tea leaves go on the [[compost]].', 'Чайная заварка идёт в компост.', 'Teeblätter kommen auf den Kompost.')),
    N('en:w7:circular-economy', 'circular economy', 'circular economies', 'C1', 'циркулярная экономика', 'die Kreislaufwirtschaft',
      ex('In a [[circular economy]] nothing is wasted.', 'В циркулярной экономике ничего не выбрасывают.', 'In einer Kreislaufwirtschaft wird nichts verschwendet.')),
    W('en:w7:plant-based', 'adj', 'plant-based', 'C1', 'растительный (о пище)', 'pflanzlich',
      ex('They eat a mostly [[plant-based]] diet.', 'Они едят в основном растительную пищу.', 'Sie ernähren sich überwiegend pflanzlich.'))
  ]});

  GT.register({ tab: 'words', topic: 'c1_migration', items: [
    N('en:w7:asylum-seeker', 'asylum seeker', 'asylum seekers', 'B2', 'проситель убежища', 'der Asylbewerber',
      ex('[[Asylum seekers]] aren’t allowed to work for months.', 'Просителям убежища месяцами нельзя работать.', 'Asylbewerber dürfen monatelang nicht arbeiten.')),
    N('en:w7:homesickness', 'homesickness', '', 'B2', 'тоска по дому', 'das Heimweh',
      ex('[[Homesickness]] comes in waves.', 'Тоска по дому накатывает волнами.', 'Heimweh kommt in Wellen.')),
    N('en:w7:language-barrier', 'language barrier', 'language barriers', 'B2', 'языковой барьер', 'die Sprachbarriere',
      ex('We laughed our way through the [[language barrier]].', 'Языковой барьер мы преодолевали смехом.', 'Über die Sprachbarriere half uns das Lachen hinweg.')),
    N('en:w7:roots', 'roots', 'roots', 'B2', 'корни, происхождение', 'die Wurzeln, die Herkunft',
      ex('She went to Ghana to find her [[roots]].', 'Она поехала в Гану искать свои корни.', 'Sie reiste nach Ghana, um ihre Wurzeln zu suchen.'), ['В этом значении только во множественном числе.', 'In dieser Bedeutung nur im Plural.']),
    N('en:w7:belonging', 'belonging', '', 'C1', 'принадлежность', 'die Zugehörigkeit',
      ex('The choir gave him a sense of [[belonging]].', 'Хор дал ему чувство причастности.', 'Der Chor gab ihm ein Gefühl von Zugehörigkeit.')),
    N('en:w7:expat', 'expat', 'expats', 'C1', 'экспат', 'der Expat, der/die im Ausland Lebende',
      ex('The [[expats]] have their own pub.', 'У экспатов есть свой паб.', 'Die Expats haben ihren eigenen Pub.')),
    N('en:w7:border-control', 'border control', 'border controls', 'B2', 'пограничный контроль', 'die Grenzkontrolle',
      ex('There was a long queue at [[border control]].', 'На пограничном контроле была длинная очередь.', 'An der Grenzkontrolle war eine lange Schlange.')),
    N('en:w7:racism', 'racism', '', 'B2', 'расизм', 'der Rassismus',
      ex('He has experienced [[racism]] all his life.', 'Он всю жизнь сталкивается с расизмом.', 'Er erlebt sein ganzes Leben lang Rassismus.')),
    N('en:w7:people-trafficking', 'people trafficking', '', 'C1', 'торговля людьми', 'der Menschenhandel',
      ex('The gang was jailed for [[people trafficking]].', 'Банду посадили за торговлю людьми.', 'Die Bande kam wegen Menschenhandels ins Gefängnis.'))
  ]});
})();
