/* Russian pack, 2026-12-01: B2 Environment & Sustainability, B2 Rights & Paperwork, C1 Society & Change.
 * Target `t` with + before the stressed vowel (never before ё, none on one-syllable words); glosses en + de;
 * examples { t, en, de }. Original examples, permanent ids. */
(function () {
  'use strict';
  function ex(t, en, de) { return { t: t, en: en, de: de }; }
  function mk(prefix, level) {
    return {
      N: function (id, t, gender, en, de, e) {
        return { id: prefix + id, t: t, level: level, pos: 'noun', gender: gender, en: en, de: de, examples: [e] };
      },
      V: function (id, t, aspect, forms, en, de, e) {
        return { id: prefix + id, t: t, level: level, pos: 'verb', aspect: aspect, forms: { praes: forms[0], praet: forms[1], perf: forms[2] }, en: en, de: de, examples: [e] };
      },
      A: function (id, t, en, de, e) {
        return { id: prefix + id, t: t, level: level, pos: 'adj', en: en, de: de, examples: [e] };
      }
    };
  }
  var topics = GT.packs.ru.config.TOPICS.words;

  /* ---------- B2 · Environment & Sustainability ---------- */
  topics.push({
    id: 'b2_environment', name: 'Environment & Sustainability', level: 'b2', group: 'B2 topics',
    desc: 'Pollution, waste and recycling, climate, energy saving and protecting nature.',
    scenario: {
      en: 'A residents’ meeting about a planned waste-sorting station in our district. You are the head of the residents’ council.',
      de: 'Eine Anwohnerversammlung zu einer geplanten Mülltrennungsanlage in unserem Viertel. Du leitest den Anwohnerrat.'
    }
  });
  var E = mk('ru-dec26-env-', 'B2');
  GT.register({ tab: 'words', topic: 'b2_environment', items: [
    E.N('vybrosy', 'в+ыбросы', 'pl', 'emissions', 'die Emissionen',
      ex('Зав+од об+язан сокращ+ать [[в+ыбросы]] в атмосф+еру.', 'The plant is obliged to reduce its emissions into the atmosphere.', 'Das Werk ist verpflichtet, seine Emissionen in die Atmosphäre zu senken.')),
    E.N('zagryaznenie', 'загрязн+ение', 'n', 'pollution', 'die Verschmutzung',
      ex('[[Загрязн+ение]] рек+и зам+етили ж+ители с+оседней дер+евни.', 'The residents of the neighbouring village noticed the river pollution.', 'Die Bewohner des Nachbardorfs bemerkten die Verschmutzung des Flusses.')),
    E.N('utilizatsiya', 'утилиз+ация', 'f', 'disposal (of waste, old equipment)', 'die Entsorgung',
      ex('Предпри+ятие пл+атит за [[утилиз+ацию]] ст+арой т+ехники.', 'The company pays for the disposal of old equipment.', 'Das Unternehmen zahlt für die Entsorgung alter Geräte.')),
    E.N('svalka', 'св+алка', 'f', 'landfill, rubbish dump', 'die Mülldeponie',
      ex('За г+ородом в+ыросла огр+омная [[св+алка]].', 'A huge landfill has grown up outside the town.', 'Vor der Stadt ist eine riesige Mülldeponie entstanden.')),
    E.A('vozobnovlyaemyy', 'возобновл+яемый', 'renewable', 'erneuerbar',
      ex('Стран+а х+очет получ+ать б+ольше эн+ергии из [[возобновл+яемых]] ист+очников.', 'The country wants to get more energy from renewable sources.', 'Das Land will mehr Energie aus erneuerbaren Quellen gewinnen.')),
    E.N('energosberezhenie', 'энергосбереж+ение', 'n', 'energy saving', 'das Energiesparen',
      ex('Светоди+одные л+ампы — прост+ой сп+особ [[энергосбереж+ения]].', 'LED bulbs are a simple way to save energy.', 'LED-Lampen sind ein einfacher Weg, Energie zu sparen.')),
    E.N('zasuha', 'з+асуха', 'f', 'drought', 'die Dürre',
      ex('Из-за [[з+асухи]] урож+ай в +этом год+у +очень плох+ой.', 'Because of the drought, the harvest this year is very poor.', 'Wegen der Dürre ist die Ernte dieses Jahr sehr schlecht.')),
    E.N('navodnenie', 'наводн+ение', 'n', 'flood', 'das Hochwasser, die Überschwemmung',
      ex('П+осле [[наводн+ения]] мн+огие дом+а ост+ались без св+ета.', 'After the flood, many houses were left without electricity.', 'Nach dem Hochwasser blieben viele Häuser ohne Strom.')),
    E.N('vymiranie', 'вымир+ание', 'n', 'extinction (of species)', 'das Aussterben',
      ex('Мн+огие в+иды насек+омых нах+одятся под угр+озой [[вымир+ания]].', 'Many insect species are threatened with extinction.', 'Viele Insektenarten sind vom Aussterben bedroht.')),
    E.N('vyrubka', 'в+ырубка', 'f', 'felling, clearing (of trees)', 'die Abholzung',
      ex('Ж+ители протест+уют пр+отив [[в+ырубки]] городск+ого п+арка.', 'Residents are protesting against the felling of trees in the city park.', 'Die Anwohner protestieren gegen die Abholzung des Stadtparks.')),
    E.N('poteplenie', 'потепл+ение', 'n', 'warming', 'die Erwärmung',
      ex('Глоб+альное [[потепл+ение]] мен+яет кл+имат во всём м+ире.', 'Global warming is changing the climate all over the world.', 'Die globale Erwärmung verändert das Klima auf der ganzen Welt.')),
    E.N('uglerodnyy-sled', 'углер+одный след', 'm', 'carbon footprint', 'der CO₂-Fußabdruck',
      ex('Авиаперелёты зам+етно увел+ичивают [[углер+одный след]].', 'Air travel noticeably increases your carbon footprint.', 'Flugreisen vergrößern den CO₂-Fußabdruck deutlich.')),
    E.V('sortirovat', 'сортиров+ать', 'impf', ['сортир+ую, сортир+уешь', 'сортиров+ал', 'pf. рассортиров+ать'], 'to sort (waste)', '(Müll) trennen, sortieren',
      ex('Мы уж+е два г+ода [[сортир+уем]] м+усор д+ома.', 'We have been sorting our rubbish at home for two years.', 'Wir trennen seit zwei Jahren zu Hause den Müll.')),
    E.V('zagryaznyat', 'загрязн+ять', 'impf', ['загрязн+яю, загрязн+яешь', 'загрязн+ял', 'pf. загрязн+ить'], 'to pollute', 'verschmutzen',
      ex('Ст+арые авт+обусы с+ильно [[загрязн+яют]] в+оздух в ц+ентре.', 'Old buses badly pollute the air in the city centre.', 'Alte Busse verschmutzen die Luft in der Innenstadt stark.')),
    E.V('berech', 'бер+ечь', 'impf', ['берег+у, бережёшь', 'берёг', 'pf. сбер+ечь'], 'to look after, to save (resources)', 'schonen, sparsam umgehen mit',
      ex('Н+ужно [[бер+ечь]] в+оду, д+аже +если её мн+ого.', 'We need to save water, even if there is plenty of it.', 'Man muss sparsam mit Wasser umgehen, auch wenn es viel davon gibt.')),
    E.V('istoschat', 'истощ+ать', 'impf', ['истощ+аю, истощ+аешь', 'истощ+ал', 'pf. истощ+ить'], 'to deplete, to exhaust', 'erschöpfen, auslaugen',
      ex('Интенс+ивное землед+елие [[истощ+ает]] п+очву.', 'Intensive farming depletes the soil.', 'Intensive Landwirtschaft laugt den Boden aus.')),
    E.A('ekologichnyy', 'эколог+ичный', 'eco-friendly', 'umweltfreundlich',
      ex('Велосип+ед — с+амый [[эколог+ичный]] вид тр+анспорта в г+ороде.', 'The bicycle is the most eco-friendly form of transport in the city.', 'Das Fahrrad ist das umweltfreundlichste Verkehrsmittel in der Stadt.')),
    E.A('odnorazovyy', 'однор+азовый', 'disposable, single-use', 'Einweg-',
      ex('В каф+е б+ольше не да+ют [[однор+азовую]] пос+уду.', 'The café no longer gives out disposable tableware.', 'Im Café gibt es kein Einweggeschirr mehr.')),
    E.N('ustoychivoe-razvitie', 'уст+ойчивое разв+итие', 'n', 'sustainable development', 'die nachhaltige Entwicklung',
      ex('Г+ород пр+инял прогр+амму [[уст+ойчивого разв+ития]] до 2035 г+ода.', 'The city has adopted a sustainable development programme up to 2035.', 'Die Stadt hat ein Programm für nachhaltige Entwicklung bis 2035 verabschiedet.'))
  ] });

  /* ---------- B2 · Rights & Paperwork ---------- */
  topics.push({
    id: 'b2_rights', name: 'Rights & Paperwork', level: 'b2', group: 'B2 topics',
    desc: 'Complaints, claims and court, documents, fees, deadlines, compensation and residence.',
    scenario: {
      en: 'A free consultation with a lawyer: my landlord won’t return my deposit. You are the lawyer.',
      de: 'Eine kostenlose Rechtsberatung: Mein Vermieter zahlt die Kaution nicht zurück. Du bist die Anwältin.'
    }
  });
  var R = mk('ru-dec26-rights-', 'B2');
  GT.register({ tab: 'words', topic: 'b2_rights', items: [
    R.N('pretenziya', 'прет+ензия', 'f', 'complaint, claim', 'die Reklamation, die Beschwerde',
      ex('Я напис+ал [[прет+ензию]] в магаз+ин из-за брак+ованного тов+ара.', 'I wrote a complaint to the shop about a faulty product.', 'Ich habe beim Geschäft eine Reklamation wegen eines fehlerhaften Produkts eingereicht.')),
    R.N('isk', 'иск', 'm', 'lawsuit, legal claim', 'die Klage',
      ex('Ж+ители п+одали [[иск]] пр+отив застр+ойщика.', 'The residents filed a lawsuit against the developer.', 'Die Anwohner reichten Klage gegen den Bauträger ein.')),
    R.N('istets', 'ист+ец', 'm', 'plaintiff, claimant', 'der Kläger',
      ex('Суд п+олностью удовлетвор+ил тр+ебования [[истц+а]].', 'The court fully granted the plaintiff’s claims.', 'Das Gericht gab den Forderungen des Klägers vollständig statt.')),
    R.N('otvetchik', 'отв+етчик', 'm', 'defendant', 'der Beklagte',
      ex('[[Отв+етчик]] не яв+ился на засед+ание.', 'The defendant did not appear at the hearing.', 'Der Beklagte erschien nicht zur Verhandlung.')),
    R.N('notarius', 'нот+ариус', 'm', 'notary', 'der Notar',
      ex('Догов+ор к+упли-прод+ажи н+адо завер+ить у [[нот+ариуса]].', 'The purchase contract has to be certified by a notary.', 'Der Kaufvertrag muss notariell beglaubigt werden.')),
    R.N('lgota', 'льг+ота', 'f', 'concession, benefit', 'die Vergünstigung, die Ermäßigung',
      ex('Студ+енты и пенсион+еры им+еют пр+аво на [[льг+оты]] при пр+оезде.', 'Students and pensioners are entitled to discounts on public transport.', 'Studierende und Rentner haben Anspruch auf Fahrpreisermäßigungen.')),
    R.V('podtverzhdat', 'подтвержд+ать', 'impf', ['подтвержд+аю, подтвержд+аешь', 'подтвержд+ал', 'pf. подтверд+ить'], 'to confirm, to prove', 'bestätigen, nachweisen',
      ex('Спр+авка [[подтвержд+ает]], что вы раб+отаете в +этой комп+ании.', 'The certificate confirms that you work for this company.', 'Die Bescheinigung bestätigt, dass Sie bei dieser Firma arbeiten.')),
    R.V('narushat', 'наруш+ать', 'impf', ['наруш+аю, наруш+аешь', 'наруш+ал', 'pf. нар+ушить'], 'to violate, to break (a rule, law)', 'verletzen, verstoßen gegen',
      ex('Работод+атель [[наруш+ает]] прав+а сотр+удников.', 'The employer is violating the employees’ rights.', 'Der Arbeitgeber verletzt die Rechte der Beschäftigten.')),
    R.V('vozmeschat', 'возмещ+ать', 'impf', ['возмещ+аю, возмещ+аешь', 'возмещ+ал', 'pf. возмест+ить'], 'to reimburse, to compensate for', 'erstatten, ersetzen',
      ex('Ф+ирма [[возмещ+ает]] сотр+удникам расх+оды на дор+огу.', 'The company reimburses employees’ travel expenses.', 'Die Firma erstattet den Mitarbeitern die Fahrtkosten.')),
    R.A('yuridicheskiy', 'юрид+ический', 'legal', 'juristisch, Rechts-',
      ex('Ей нужн+а беспл+атная [[юрид+ическая]] п+омощь.', 'She needs free legal aid.', 'Sie braucht kostenlose Rechtshilfe.')),
    R.A('pravomernyy', 'правом+ерный', 'lawful, legitimate', 'rechtmäßig',
      ex('Суд призн+ал увольн+ение [[правом+ерным]].', 'The court ruled that the dismissal was lawful.', 'Das Gericht erklärte die Kündigung für rechtmäßig.'))
  ] });

  /* ---------- C1 · Society & Change ---------- */
  topics.push({
    id: 'c1_society', name: 'Society & Change', level: 'c1', group: 'C1 topics · growing',
    desc: 'Social change, inequality, cohesion and division: describing processes and their consequences.',
    scenario: {
      en: 'A discussion at a city forum about how our neighbourhood is changing: expensive flats, new residents, who wins and who loses. You are the moderator.',
      de: 'Eine Diskussion auf einem Stadtforum darüber, wie sich unser Viertel verändert: teure Wohnungen, neue Bewohner, wer gewinnt und wer verliert. Du moderierst.'
    }
  });
  var C = mk('ru-dec26-c1-', 'C1');
  GT.register({ tab: 'words', topic: 'c1_society', items: [
    C.N('perelom', 'перел+ом', 'm', 'turning point, watershed', 'der Wendepunkt, der Umbruch',
      ex('Девян+остые г+оды ст+али [[перел+омом]] в ж+изни мн+огих сем+ей.', 'The nineties were a turning point in the lives of many families.', 'Die Neunzigerjahre waren für viele Familien ein Wendepunkt.')),
    C.N('rassloenie', 'рассло+ение', 'n', 'stratification, widening divide', 'die soziale Schichtung, die Spaltung',
      ex('Иссл+едователи фикс+ируют раст+ущее [[рассло+ение]] +общества по дох+одам.', 'Researchers are recording a growing income divide in society.', 'Forscher stellen eine wachsende Spaltung der Gesellschaft nach Einkommen fest.')),
    C.N('splochennost', 'сплочённость', 'f', 'cohesion, solidarity', 'der Zusammenhalt',
      ex('Наводн+ение показ+ало удив+ительную [[сплочённость]] ж+ителей.', 'The flood revealed the remarkable solidarity of the residents.', 'Das Hochwasser zeigte den erstaunlichen Zusammenhalt der Bewohner.')),
    C.N('raskol', 'раск+ол', 'm', 'split, division', 'die Spaltung',
      ex('Спор о реф+орме в+ызвал [[раск+ол]] в п+артии.', 'The dispute over the reform caused a split in the party.', 'Der Streit über die Reform führte zur Spaltung der Partei.')),
    C.N('vytesnenie', 'вытесн+ение', 'n', 'displacement, pushing out', 'die Verdrängung',
      ex('Рост цен прив+одит к [[вытесн+ению]] старож+илов из ц+ентра.', 'Rising prices are pushing long-time residents out of the centre.', 'Steigende Preise führen zur Verdrängung alteingesessener Bewohner aus dem Zentrum.')),
    C.N('zavoevanie', 'завоев+ание', 'n', 'hard-won gain, achievement', 'die Errungenschaft',
      ex('Беспл+атная медиц+ина — в+ажное соци+альное [[завоев+ание]].', 'Free healthcare is an important social achievement.', 'Kostenlose Gesundheitsversorgung ist eine wichtige soziale Errungenschaft.')),
    C.N('uklad', 'укл+ад', 'm', 'way of life, established order', 'die Lebensweise, die Ordnung',
      ex('Интерн+ет п+олностью измен+ил [[укл+ад]] ж+изни в дер+евне.', 'The internet completely changed the way of life in the village.', 'Das Internet hat die Lebensweise im Dorf völlig verändert.')),
    C.N('protivostoyanie', 'противосто+яние', 'n', 'confrontation, stand-off', 'die Konfrontation, der Konflikt',
      ex('[[Противосто+яние]] м+ежду покол+ениями ч+асто преувел+ичивают.', 'The confrontation between generations is often exaggerated.', 'Der Konflikt zwischen den Generationen wird oft übertrieben.')),
    C.N('ustoi', 'уст+ои', 'pl', 'foundations, core values', 'die Grundwerte, die Grundfesten',
      ex('Реф+орма затр+агивает традици+онные [[уст+ои]] +общества.', 'The reform affects the traditional foundations of society.', 'Die Reform berührt die traditionellen Grundwerte der Gesellschaft.')),
    C.V('obostryat', 'обостр+ять', 'impf', ['обостр+яю, обостр+яешь', 'обостр+ял', 'pf. обостр+ить'], 'to exacerbate, to aggravate', 'verschärfen',
      ex('Кр+изис т+олько [[обостр+яет]] существ+ующие пробл+емы.', 'The crisis only exacerbates existing problems.', 'Die Krise verschärft nur die bestehenden Probleme.')),
    C.V('namechatsya', 'намеч+аться', 'impf', ['намеч+ается, намеч+аются', 'намеч+ался', 'pf. нам+етиться'], 'to emerge, to take shape', 'sich abzeichnen',
      ex('В перегов+орах [[намеч+ается]] компром+исс.', 'A compromise is emerging in the negotiations.', 'In den Verhandlungen zeichnet sich ein Kompromiss ab.')),
    C.V('iskorenyat', 'искорен+ять', 'impf', ['искорен+яю, искорен+яешь', 'искорен+ял', 'pf. искорен+ить'], 'to eradicate, to root out', 'ausrotten, beseitigen',
      ex('Вл+асти обещ+ают реш+ительно [[искорен+ять]] корр+упцию.', 'The authorities promise to root out corruption decisively.', 'Die Behörden versprechen, die Korruption entschlossen auszumerzen.')),
    C.V('splachivat', 'спл+ачивать', 'impf', ['спл+ачиваю, спл+ачиваешь', 'спл+ачивал', 'pf. сплот+ить'], 'to unite, to bring together', 'zusammenschweißen, vereinen',
      ex('+Общие тр+удности [[спл+ачивают]] люд+ей.', 'Shared difficulties bring people together.', 'Gemeinsame Schwierigkeiten schweißen Menschen zusammen.')),
    C.V('uschemlyat', 'ущемл+ять', 'impf', ['ущемл+яю, ущемл+яешь', 'ущемл+ял', 'pf. ущем+ить'], 'to infringe, to restrict (rights)', 'beschneiden, benachteiligen',
      ex('Н+овый зак+он [[ущемл+яет]] прав+а арендат+оров.', 'The new law infringes tenants’ rights.', 'Das neue Gesetz beschneidet die Rechte der Mieter.')),
    C.A('korennoy', 'коренн+ой', 'fundamental, radical', 'grundlegend, tiefgreifend',
      ex('Стран+е нужн+ы [[коренн+ые]] перем+ены в образов+ании.', 'The country needs fundamental changes in education.', 'Das Land braucht grundlegende Veränderungen im Bildungswesen.')),
    C.A('uyazvimyy', 'уязв+имый', 'vulnerable', 'verletzlich, gefährdet',
      ex('Пожил+ые л+юди — с+амая [[уязв+имая]] гр+уппа во вр+емя жар+ы.', 'Elderly people are the most vulnerable group during a heatwave.', 'Ältere Menschen sind bei Hitze die am stärksten gefährdete Gruppe.')),
    C.A('povsemestnyy', 'повсем+естный', 'widespread, ubiquitous', 'flächendeckend, allgegenwärtig',
      ex('[[Повсем+естное]] внедр+ение цифров+ых усл+уг заним+ает вр+емя.', 'The widespread introduction of digital services takes time.', 'Die flächendeckende Einführung digitaler Dienste braucht Zeit.')),
    C.A('besprecedentnyy', 'беспрецед+ентный', 'unprecedented', 'beispiellos',
      ex('Г+ород пережив+ает [[беспрецед+ентный]] рост цен на жильё.', 'The city is experiencing an unprecedented rise in housing prices.', 'Die Stadt erlebt einen beispiellosen Anstieg der Wohnpreise.'))
  ] });
})();
