/* Russian WORDS · core vocabulary A2–B1, part 3 (health, travel, work, leisure, society, authorities).
 * Two original examples per card; stress marked with + before the vowel. Ids ru-w5-*. */
(function () {
  'use strict';

  GT.register({ tab: 'words', topic: 'health', items: [
    { id: 'ru-w5-golova', pos: 'noun', level: 'A2', t: 'голов+а', gender: 'f', plural: 'г+оловы', en: 'head', de: 'der Kopf',
      examples: [
        { t: 'У мен+я [[голов+а]] не раб+отает до п+ервой ч+ашки к+офе.', en: 'My head doesn’t work until the first cup of coffee.', de: 'Mein Kopf funktioniert erst nach der ersten Tasse Kaffee.' },
        { t: 'Он уд+арился [[голов+ой]] о п+олку, кот+орую сам пов+есил.', en: 'He banged his head on the shelf he’d put up himself.', de: 'Er hat sich den Kopf an dem Regal gestoßen, das er selbst angebracht hat.' }
      ] },
    { id: 'ru-w5-glaz', pos: 'noun', level: 'A2', t: 'глаз', gender: 'm', plural: 'глаз+а', en: 'eye', de: 'das Auge',
      examples: [
        { t: 'Од+ин [[глаз]] см+отрит сери+ал, друг+ой уж+е спит.', en: 'One eye’s watching the series, the other’s already asleep.', de: 'Ein Auge schaut die Serie, das andere schläft schon.' },
        { t: 'У неё зелёные [[глаз+а]].', en: 'She has green eyes.', de: 'Sie hat grüne Augen.' }
      ] },
    { id: 'ru-w5-uho', pos: 'noun', level: 'A2', t: '+ухо', gender: 'n', plural: '+уши', en: 'ear', de: 'das Ohr',
      examples: [
        { t: 'Соб+ака подним+ает одн+о [[+ухо]], когд+а сл+ышит сл+ово «сыр».', en: 'The dog pricks up one ear when he hears the word “cheese”.', de: 'Der Hund stellt ein Ohr auf, wenn er das Wort „Käse“ hört.' },
        { t: 'Над+ень ш+апку, [[+уши]] замёрзнут.', en: 'Put your hat on or your ears will freeze.', de: 'Setz die Mütze auf, sonst frieren dir die Ohren.' }
      ] },
    { id: 'ru-w5-nos', pos: 'noun', level: 'A2', t: 'нос', gender: 'm', plural: 'нос+ы', en: 'nose', de: 'die Nase',
      examples: [
        { t: 'У снеговик+а [[нос]] из морк+ови, и з+аяц +это зн+ает.', en: 'The snowman’s nose is a carrot, and the hare knows it.', de: 'Der Schneemann hat eine Karottennase, und der Hase weiß das.' },
        { t: 'У мен+я не д+ышит [[нос]].', en: 'My nose is blocked.', de: 'Meine Nase ist zu.' }
      ] },
    { id: 'ru-w5-rot', pos: 'noun', level: 'A2', t: 'рот', gender: 'm', plural: 'рты', en: 'mouth', de: 'der Mund',
      examples: [
        { t: 'Не разгов+аривай с п+олным [[ртом]]!', en: 'Don’t talk with your mouth full!', de: 'Sprich nicht mit vollem Mund!' },
        { t: 'Откр+ойте [[рот]] и скаж+ите «а».', en: 'Open your mouth and say “ah”.', de: 'Öffnen Sie den Mund und sagen Sie „A“.' }
      ] },
    { id: 'ru-w5-zub', pos: 'noun', level: 'A2', t: 'зуб', gender: 'm', plural: 'з+убы', en: 'tooth', de: 'der Zahn',
      examples: [
        { t: 'У б+абушки все [[з+убы]] сво+и, а у д+едушки счёт от зубн+ого.', en: 'Grandma has all her own teeth, and Grandpa has a bill from the dentist.', de: 'Oma hat noch alle eigenen Zähne, und Opa hat eine Rechnung vom Zahnarzt.' },
        { t: 'У мен+я с+ильно бол+ит [[зуб]].', en: 'I’ve got terrible toothache.', de: 'Ich habe starke Zahnschmerzen.' }
      ] },
    { id: 'ru-w5-ruka', pos: 'noun', level: 'A2', t: 'рук+а', gender: 'f', plural: 'р+уки', en: 'hand; arm', de: 'die Hand; der Arm',
      examples: [
        { t: 'Д+айте мне втор+ую [[р+уку]], у мен+я тут три пак+ета.', en: 'I need another hand, I’ve got three bags here.', de: 'Ich brauche noch eine Hand, ich habe hier drei Tüten.' },
        { t: 'Он слом+ал [[р+уку]] на катк+е.', en: 'He broke his arm at the ice rink.', de: 'Er hat sich auf der Eisbahn den Arm gebrochen.' }
      ] },
    { id: 'ru-w5-noga', pos: 'noun', level: 'A2', t: 'ног+а', gender: 'f', plural: 'н+оги', en: 'leg; foot', de: 'das Bein; der Fuß',
      examples: [
        { t: 'Л+евая [[ног+а]] х+очет танцев+ать, а пр+авая не сл+ышит м+узыку.', en: 'My left leg wants to dance, but the right one can’t hear the music.', de: 'Das linke Bein will tanzen, aber das rechte hört die Musik nicht.' },
        { t: 'Кто-то наступ+ил мне на [[н+огу]].', en: 'Someone stepped on my foot.', de: 'Jemand ist mir auf den Fuß getreten.' }
      ] },
    { id: 'ru-w5-spina', pos: 'noun', level: 'A2', t: 'спин+а', gender: 'f', plural: 'сп+ины', en: 'back', de: 'der Rücken',
      examples: [
        { t: '[[Спин+а]] бол+ит, зат+о карт+ошка пос+ажена.', en: 'My back hurts, but at least the potatoes are planted.', de: 'Der Rücken tut weh, aber dafür sind die Kartoffeln gepflanzt.' },
        { t: 'Ребёнок усн+ул у п+апы на [[спин+е]].', en: 'The child fell asleep on Dad’s back.', de: 'Das Kind ist auf Papas Rücken eingeschlafen.' }
      ] },
    { id: 'ru-w5-zhivot', pos: 'noun', level: 'A2', t: 'жив+от', gender: 'm', plural: 'живот+ы', en: 'stomach, belly', de: 'der Bauch',
      examples: [
        { t: 'Кот леж+ит [[живот+ом]] вверх, но тр+огать ег+о нельз+я.', en: 'The cat’s lying belly up, but you mustn’t touch it.', de: 'Der Kater liegt auf dem Rücken, den Bauch nach oben, aber anfassen darf man ihn nicht.' },
        { t: 'П+осле восьм+ого блин+а у нег+о забол+ел [[жив+от]].', en: 'After the eighth pancake he got a stomach ache.', de: 'Nach dem achten Pfannkuchen bekam er Bauchschmerzen.' }
      ] },
    { id: 'ru-w5-serdtse', pos: 'noun', level: 'A2', t: 'с+ердце', gender: 'n', plural: 'сердц+а', en: 'heart', de: 'das Herz',
      examples: [
        { t: '[[С+ердце]] бьётся, как п+еред экз+аменом.', en: 'My heart’s pounding as if before an exam.', de: 'Das Herz klopft wie vor einer Prüfung.' },
        { t: 'У неё д+оброе [[с+ердце]] и гр+омкий г+олос.', en: 'She has a kind heart and a loud voice.', de: 'Sie hat ein gutes Herz und eine laute Stimme.' }
      ] },
    { id: 'ru-w5-gorlo', pos: 'noun', level: 'A2', t: 'г+орло', gender: 'n', en: 'throat', de: 'der Hals, die Kehle',
      examples: [
        { t: 'П+осле конц+ерта у всех бол+ело [[г+орло]].', en: 'After the concert everyone had a sore throat.', de: 'Nach dem Konzert hatten alle Halsschmerzen.' },
        { t: 'Чай с мёдом хор+ош для [[г+орла]].', en: 'Tea with honey is good for your throat.', de: 'Tee mit Honig ist gut für den Hals.' }
      ] },
    { id: 'ru-w5-litso', pos: 'noun', level: 'A2', t: 'лиц+о', gender: 'n', plural: 'л+ица', en: 'face', de: 'das Gesicht',
      examples: [
        { t: 'Он сд+елал серьёзное [[лиц+о]] и уп+ал со ст+ула.', en: 'He put on a serious face and fell off his chair.', de: 'Er machte ein ernstes Gesicht und fiel vom Stuhl.' },
        { t: 'У неё +очень знак+омое [[лиц+о]].', en: 'Her face is very familiar.', de: 'Ihr Gesicht kommt mir sehr bekannt vor.' }
      ] },
    { id: 'ru-w5-palets', pos: 'noun', level: 'A2', t: 'п+алец', gender: 'm', plural: 'п+альцы', en: 'finger; toe', de: 'der Finger; der Zeh',
      examples: [
        { t: 'Он пор+езал [[п+алец]], когд+а открыв+ал пл+астырь.', en: 'He cut his finger opening a plaster.', de: 'Er hat sich in den Finger geschnitten, als er ein Pflaster aufmachte.' },
        { t: 'Не показ+ывай [[п+альцем]] на люд+ей.', en: 'Don’t point at people.', de: 'Zeig nicht mit dem Finger auf Leute.' }
      ] },
    { id: 'ru-w5-volosy', pos: 'noun', level: 'A2', t: 'в+олосы', gender: 'pl', en: 'hair', de: 'die Haare',
      examples: [
        { t: 'Он+а покр+асила [[в+олосы]] в с+иний, и пасп+ортный контр+оль зад+умался.', en: 'She dyed her hair blue, and passport control had to think about it.', de: 'Sie färbte sich die Haare blau, und die Passkontrolle kam ins Grübeln.' },
        { t: 'У моег+о бр+ата дл+инные [[в+олосы]].', en: 'My brother has long hair.', de: 'Mein Bruder hat lange Haare.' }
      ] },
    { id: 'ru-w5-zdorove', pos: 'noun', level: 'A2', t: 'здор+овье', gender: 'n', en: 'health', de: 'die Gesundheit',
      examples: [
        { t: '[[Здор+овье]] врач+а нас т+оже беспок+оит: он к+ашляет.', en: 'We’re worried about the doctor’s health too: he’s coughing.', de: 'Auch die Gesundheit des Arztes macht uns Sorgen: Er hustet.' },
        { t: 'Куп+аться в пр+оруби пол+езно для [[здор+овья]], говор+ит он и дрож+ит.', en: 'Swimming in an ice hole is good for your health, he says, shivering.', de: 'Eisbaden ist gut für die Gesundheit, sagt er und zittert.' }
      ] },
    { id: 'ru-w5-zdorovyy', pos: 'adj', level: 'A2', t: 'здор+овый', en: 'healthy', de: 'gesund',
      examples: [
        { t: 'Он ест [[здор+овую]] ед+у днём, а торт н+очью.', en: 'He eats healthy food by day and cake by night.', de: 'Tagsüber isst er gesund, nachts Torte.' },
        { t: 'Врач сказ+ал, что я совс+ем [[здор+ов]].', en: 'The doctor said I’m perfectly healthy.', de: 'Der Arzt sagte, ich sei völlig gesund.' }
      ] },
    { id: 'ru-w5-bol', pos: 'noun', level: 'A2', t: 'боль', gender: 'f', plural: 'б+оли', en: 'pain, ache', de: 'der Schmerz',
      examples: [
        { t: 'П+осле тренир+овки у нег+о [[б+оли]] в м+ышцах, о кот+орых он не знал.', en: 'After training he had pain in muscles he didn’t know about.', de: 'Nach dem Training hatte er Schmerzen in Muskeln, von denen er nichts wusste.' },
        { t: '[[Боль]] прошл+а ч+ерез час.', en: 'The pain went away after an hour.', de: 'Der Schmerz war nach einer Stunde weg.' }
      ] },
    { id: 'ru-w5-bolnitsa', pos: 'noun', level: 'A2', t: 'больн+ица', gender: 'f', plural: 'больн+ицы', en: 'hospital', de: 'das Krankenhaus',
      examples: [
        { t: 'В [[больн+ице]] он познак+омился со всем этаж+ом.', en: 'In hospital he got to know the whole floor.', de: 'Im Krankenhaus hat er die ganze Station kennengelernt.' },
        { t: 'Её полож+или в [[больн+ицу]] на три дня.', en: 'She was admitted to hospital for three days.', de: 'Sie wurde für drei Tage ins Krankenhaus aufgenommen.' }
      ] },
    { id: 'ru-w5-zubnoy-vrach', pos: 'noun', level: 'A2', t: 'зубн+ой врач', gender: 'm', plural: 'зубн+ые врач+и', en: 'dentist', de: 'der Zahnarzt',
      examples: [
        { t: '[[Зубн+ой врач]] задаёт вопр+осы т+олько тогд+а, когд+а я не мог+у отв+етить.', en: 'The dentist only asks questions when I can’t answer.', de: 'Der Zahnarzt stellt nur dann Fragen, wenn ich nicht antworten kann.' },
        { t: 'Я запис+ался к [[зубн+ому врач+у]] на ср+еду.', en: 'I’ve made an appointment with the dentist for Wednesday.', de: 'Ich habe am Mittwoch einen Termin beim Zahnarzt.' }
      ] },
    { id: 'ru-w5-kashlyat', pos: 'verb', level: 'A2', t: 'к+ашлять', aspect: 'impf', forms: { praes: 'к+ашляю, к+ашляешь', praet: 'к+ашлял' }, en: 'to cough', de: 'husten',
      examples: [
        { t: 'В те+атре никт+о не [[к+ашляет]] до с+амой т+ихой сц+ены.', en: 'At the theatre nobody coughs until the quietest scene.', de: 'Im Theater hustet niemand, bis die leiseste Szene kommt.' },
        { t: 'Он [[к+ашляет]] уж+е втор+ую нед+елю.', en: 'He’s been coughing for over a week.', de: 'Er hustet schon die zweite Woche.' }
      ] },
    { id: 'ru-w5-ustavat', pos: 'verb', level: 'A2', t: 'устав+ать', aspect: 'impf', forms: { praes: 'уста+ю, устаёшь', praet: 'устав+ал', perf: 'pf. уст+ать (уст+ану, уст+анешь)' }, en: 'to get tired', de: 'müde werden', gov: 'от + Род. (от ш+ума)',
      examples: [
        { t: 'Я [[уста+ю]] от +отдыха б+ольше, чем от раб+оты.', en: 'Holidays tire me out more than work does.', de: 'Urlaub macht mich müder als die Arbeit.' },
        { t: 'Мы так [[уст+али]], что усн+ули в кин+о.', en: 'We were so tired we fell asleep at the cinema.', de: 'Wir waren so müde, dass wir im Kino eingeschlafen sind.' }
      ] },
    { id: 'ru-w5-kurit', pos: 'verb', level: 'A2', t: 'кур+ить', aspect: 'impf', forms: { praes: 'кур+ю, к+уришь', praet: 'кур+ил' }, en: 'to smoke', de: 'rauchen',
      examples: [
        { t: 'Здесь нельз+я [[кур+ить]], д+аже +если +очень гр+устно.', en: 'You can’t smoke here, even if you’re very sad.', de: 'Hier darf man nicht rauchen, auch wenn man sehr traurig ist.' },
        { t: 'Он не [[к+урит]] уж+е два г+ода.', en: 'He hasn’t smoked for two years.', de: 'Er raucht seit zwei Jahren nicht mehr.' }
      ] },
    { id: 'ru-w5-krov', pos: 'noun', level: 'B1', t: 'кровь', gender: 'f', en: 'blood', de: 'das Blut',
      examples: [
        { t: 'Он ув+идел к+аплю [[кр+ови]] и лёг на пол.', en: 'He saw a drop of blood and lay down on the floor.', de: 'Er sah einen Tropfen Blut und legte sich auf den Boden.' },
        { t: 'З+автра утр+ом мне сдав+ать [[кровь]].', en: 'I’m having a blood test tomorrow morning.', de: 'Morgen früh wird mir Blut abgenommen.' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'travel', items: [
    { id: 'ru-w5-samolyot', pos: 'noun', level: 'A2', t: 'самолёт', gender: 'm', plural: 'самолёты', en: 'plane', de: 'das Flugzeug',
      examples: [
        { t: 'В [[самолёте]] ребёнок позад+и мен+я три час+а игр+ал на бараб+ане.', en: 'On the plane the child behind me played the drum for three hours.', de: 'Im Flugzeug spielte das Kind hinter mir drei Stunden lang Trommel.' },
        { t: '[[Самолёт]] прилет+ает в п+олночь.', en: 'The plane arrives at midnight.', de: 'Das Flugzeug kommt um Mitternacht an.' }
      ] },
    { id: 'ru-w5-avtobus', pos: 'noun', level: 'A2', t: 'авт+обус', gender: 'm', plural: 'авт+обусы', en: 'bus', de: 'der Bus',
      examples: [
        { t: '[[Авт+обус]] при+ехал ср+азу, как т+олько я заказ+ал такс+и.', en: 'The bus came the moment I ordered a taxi.', de: 'Der Bus kam genau in dem Moment, als ich ein Taxi bestellte.' },
        { t: 'Мы +едем на [[авт+обусе]] до кон+ечной.', en: 'We’re taking the bus to the last stop.', de: 'Wir fahren mit dem Bus bis zur Endstation.' }
      ] },
    { id: 'ru-w5-metro', pos: 'noun', level: 'A2', t: 'метр+о', gender: 'n', en: 'underground, metro', de: 'die U-Bahn',
      examples: [
        { t: 'В [[метр+о]] он чит+ает чуж+ие кн+иги ч+ерез плеч+о.', en: 'On the metro he reads other people’s books over their shoulders.', de: 'In der U-Bahn liest er fremde Bücher über die Schulter mit.' },
        { t: 'На [[метр+о]] быстр+ее, чем на маш+ине.', en: 'The metro is faster than the car.', de: 'Mit der U-Bahn geht es schneller als mit dem Auto.' }
      ] },
    { id: 'ru-w5-mashina', pos: 'noun', level: 'A2', t: 'маш+ина', gender: 'f', plural: 'маш+ины', en: 'car; machine', de: 'das Auto; die Maschine',
      examples: [
        { t: 'Ег+о [[маш+ина]] зав+одится т+олько п+осле комплим+ента.', en: 'His car only starts after a compliment.', de: 'Sein Auto springt nur nach einem Kompliment an.' },
        { t: 'Ост+авь [[маш+ину]] во двор+е.', en: 'Leave the car in the courtyard.', de: 'Lass das Auto im Hof stehen.' }
      ] },
    { id: 'ru-w5-velosiped', pos: 'noun', level: 'A2', t: 'велосип+ед', gender: 'm', plural: 'велосип+еды', en: 'bicycle, bike', de: 'das Fahrrad',
      examples: [
        { t: 'Он +ездит на [[велосип+еде]] д+аже в б+улочную напр+отив.', en: 'He cycles even to the bakery across the road.', de: 'Er fährt sogar zum Bäcker gegenüber mit dem Fahrrad.' },
        { t: 'У мен+я укр+али [[велосип+ед]], но ост+авили зам+ок.', en: 'They stole my bike but left the lock.', de: 'Mein Fahrrad wurde gestohlen, aber das Schloss haben sie dagelassen.' }
      ] },
    { id: 'ru-w5-chemodan', pos: 'noun', level: 'A2', t: 'чемод+ан', gender: 'm', plural: 'чемод+аны', en: 'suitcase', de: 'der Koffer',
      examples: [
        { t: 'Он+а взял+а [[чемод+ан]] +обуви на два дня.', en: 'She took a suitcase full of shoes for two days.', de: 'Sie nahm für zwei Tage einen Koffer voller Schuhe mit.' },
        { t: 'Мой [[чемод+ан]] улет+ел в Рим без мен+я.', en: 'My suitcase flew to Rome without me.', de: 'Mein Koffer ist ohne mich nach Rom geflogen.' }
      ] },
    { id: 'ru-w5-more', pos: 'noun', level: 'A2', t: 'м+оре', gender: 'n', plural: 'мор+я', en: 'sea', de: 'das Meer',
      examples: [
        { t: 'Он всю з+иму мечт+ал о [[м+оре]], а пот+ом сид+ел в т+ени.', en: 'He dreamt of the sea all winter and then sat in the shade.', de: 'Er träumte den ganzen Winter vom Meer und saß dann im Schatten.' },
        { t: 'Мы к+аждое л+ето +ездим на [[м+оре]].', en: 'We go to the seaside every summer.', de: 'Wir fahren jeden Sommer ans Meer.' }
      ] },
    { id: 'ru-w5-karta', pos: 'noun', level: 'A2', t: 'к+арта', gender: 'f', plural: 'к+арты', en: 'map; card', de: 'die Karte',
      examples: [
        { t: 'П+апа не пов+ерил навиг+атору и дост+ал [[к+арту]] 1995 г+ода.', en: 'Dad didn’t trust the satnav and got out a map from 1995.', de: 'Papa traute dem Navi nicht und holte eine Karte von 1995 heraus.' },
        { t: 'М+ожно оплат+ить [[к+артой]]?', en: 'Can I pay by card?', de: 'Kann ich mit Karte zahlen?' }
      ] },
    { id: 'ru-w5-gid', pos: 'noun', level: 'A2', t: 'гид', gender: 'm', plural: 'г+иды', en: '(tour) guide', de: 'der Reiseführer (Person)',
      examples: [
        { t: '[[Гид]] говор+ил так т+ихо, что мы узн+али т+олько цвет ег+о зонт+а.', en: 'The guide spoke so quietly that all we learnt was the colour of his umbrella.', de: 'Der Reiseführer sprach so leise, dass wir nur die Farbe seines Regenschirms erfuhren.' },
        { t: 'Наш [[гид]] говор+ит по-нем+ецки и по-р+усски.', en: 'Our guide speaks German and Russian.', de: 'Unser Reiseführer spricht Deutsch und Russisch.' }
      ] },
    { id: 'ru-w5-puteshestvie', pos: 'noun', level: 'A2', t: 'путеш+ествие', gender: 'n', plural: 'путеш+ествия', en: 'journey, trip', de: 'die Reise',
      examples: [
        { t: 'С+амое дл+инное [[путеш+ествие]] начин+ается с в+опроса: «А ут+юг в+ыключили?»', en: 'The longest journey begins with the question “Did we turn off the iron?”', de: 'Die längste Reise beginnt mit der Frage: „Haben wir das Bügeleisen ausgemacht?“' },
        { t: 'Он+и верн+улись из [[путеш+ествия]] по Сиб+ири.', en: 'They’ve come back from a trip around Siberia.', de: 'Sie sind von einer Reise durch Sibirien zurück.' }
      ] },
    { id: 'ru-w5-puteshestvovat', pos: 'verb', level: 'A2', t: 'путеш+ествовать', aspect: 'impf', forms: { praes: 'путеш+ествую, путеш+ествуешь', praet: 'путеш+ествовал' }, en: 'to travel', de: 'reisen',
      examples: [
        { t: 'Он+а [[путеш+ествует]] одн+а, но с трем+я чемод+анами.', en: 'She travels alone but with three suitcases.', de: 'Sie reist allein, aber mit drei Koffern.' },
        { t: 'Мы л+юбим [[путеш+ествовать]] на п+оезде.', en: 'We like travelling by train.', de: 'Wir reisen gern mit dem Zug.' }
      ] },
    { id: 'ru-w5-leto', pos: 'noun', level: 'A2', t: 'л+ето', gender: 'n', en: 'summer', de: 'der Sommer',
      examples: [
        { t: '[[Л+ето]] в +этом год+у б+ыло в ср+еду.', en: 'This year summer was on Wednesday.', de: 'Der Sommer war dieses Jahr am Mittwoch.' },
        { t: 'Мы провел+и всё [[л+ето]] на д+аче.', en: 'We spent the whole summer at the dacha.', de: 'Wir haben den ganzen Sommer auf der Datscha verbracht.' }
      ] },
    { id: 'ru-w5-palatka', pos: 'noun', level: 'B1', t: 'пал+атка', gender: 'f', plural: 'пал+атки', en: 'tent', de: 'das Zelt',
      examples: [
        { t: 'Мы ст+авили [[пал+атку]] два час+а, а комар+ы нам не помог+али.', en: 'It took us two hours to put up the tent, and the mosquitoes were no help.', de: 'Wir brauchten zwei Stunden für das Zelt, und die Mücken halfen nicht.' },
        { t: 'Н+очью [[пал+атка]] нам+окла.', en: 'The tent got soaked in the night.', de: 'In der Nacht wurde das Zelt nass.' }
      ] },
    { id: 'ru-w5-voditelskie-prava', pos: 'noun', level: 'B1', t: 'вод+ительские прав+а', gender: 'pl', en: 'driving licence', de: 'der Führerschein',
      examples: [
        { t: 'Он получ+ил [[вод+ительские прав+а]] с седьм+ой поп+ытки.', en: 'He got his driving licence at the seventh attempt.', de: 'Er hat den Führerschein beim siebten Versuch bekommen.' },
        { t: 'Покаж+ите, пож+алуйста, [[вод+ительские прав+а]].', en: 'Your driving licence, please.', de: 'Zeigen Sie bitte Ihren Führerschein.' }
      ] },
    { id: 'ru-w5-zapravka', pos: 'noun', level: 'B1', t: 'запр+авка', gender: 'f', plural: 'запр+авки', en: 'petrol station', de: 'die Tankstelle',
      examples: [
        { t: 'На [[запр+авке]] он куп+ил т+олько сос+иску, а бенз+ин заб+ыл.', en: 'At the petrol station he only bought a hot dog and forgot the petrol.', de: 'An der Tankstelle kaufte er nur ein Würstchen und vergaß das Benzin.' },
        { t: 'До бл+ижайшей [[запр+авки]] дв+адцать килом+етров.', en: 'It’s twenty kilometres to the nearest petrol station.', de: 'Bis zur nächsten Tankstelle sind es zwanzig Kilometer.' }
      ] },
    { id: 'ru-w5-probka', pos: 'noun', level: 'B1', t: 'пр+обка', gender: 'f', plural: 'пр+обки', en: 'traffic jam; cork', de: 'der Stau; der Korken',
      examples: [
        { t: 'Мы сто+яли в [[пр+обке]] так д+олго, что познак+омились с вод+ителем сл+ева.', en: 'We were stuck in traffic for so long that we made friends with the driver on our left.', de: 'Wir standen so lange im Stau, dass wir den Fahrer links neben uns kennenlernten.' },
        { t: '[[Пр+обка]] от шамп+анского поп+ала в л+юстру.', en: 'The champagne cork hit the chandelier.', de: 'Der Sektkorken traf den Kronleuchter.' }
      ] },
    { id: 'ru-w5-granitsa', pos: 'noun', level: 'B1', t: 'гран+ица', gender: 'f', plural: 'гран+ицы', en: 'border', de: 'die Grenze',
      examples: [
        { t: 'На [[гран+ице]] соб+ака ув+идела мой бутербр+од и всё понял+а.', en: 'At the border the dog saw my sandwich and understood everything.', de: 'An der Grenze sah der Hund mein Butterbrot und verstand alles.' },
        { t: 'Мы пересекл+и [[гран+ицу]] н+очью.', en: 'We crossed the border at night.', de: 'Wir haben die Grenze nachts überquert.' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'work', items: [
    { id: 'ru-w5-rabota', pos: 'noun', level: 'A2', t: 'раб+ота', gender: 'f', plural: 'раб+оты', en: 'work, job', de: 'die Arbeit',
      examples: [
        { t: '[[Раб+ота]] не волк, в лес не убеж+ит.', en: 'Work isn’t a wolf: it won’t run off into the forest (= it can wait).', de: 'Die Arbeit ist kein Wolf, sie läuft nicht in den Wald davon (= sie kann warten).' },
        { t: 'Он нашёл [[раб+оту]] р+ядом с д+омом и всё равн+о оп+аздывает.', en: 'He found a job next to his house and is still late.', de: 'Er hat Arbeit gleich neben seinem Haus gefunden und kommt trotzdem zu spät.' }
      ] },
    { id: 'ru-w5-ofis', pos: 'noun', level: 'A2', t: '+офис', gender: 'm', plural: '+офисы', en: 'office', de: 'das Büro',
      examples: [
        { t: 'В н+ашем [[+офисе]] есть кот, он отвеч+ает за настро+ение.', en: 'There’s a cat in our office; he’s in charge of morale.', de: 'In unserem Büro gibt es einen Kater, er ist für die Stimmung zuständig.' },
        { t: 'Сег+одня я раб+отаю не в [[+офисе]], а на к+ухне.', en: 'Today I’m working not at the office but in the kitchen.', de: 'Heute arbeite ich nicht im Büro, sondern in der Küche.' }
      ] },
    { id: 'ru-w5-professiya', pos: 'noun', level: 'A2', t: 'проф+ессия', gender: 'f', plural: 'проф+ессии', en: 'occupation, profession', de: 'der Beruf',
      examples: [
        { t: 'По [[проф+ессии]] он п+овар, по+этому д+ома ест бутербр+оды.', en: 'He’s a cook by profession, so at home he eats sandwiches.', de: 'Er ist Koch von Beruf, deshalb isst er zu Hause belegte Brote.' },
        { t: 'Как+ую [[проф+ессию]] ты в+ыбрал?', en: 'What profession have you chosen?', de: 'Welchen Beruf hast du gewählt?' }
      ] },
    { id: 'ru-w5-kompyuter', pos: 'noun', level: 'A2', t: 'компь+ютер', gender: 'm', plural: 'компь+ютеры', en: 'computer', de: 'der Computer',
      examples: [
        { t: '[[Компь+ютер]] обновл+яется, а я пью четвёртый чай.', en: 'The computer is updating, and I’m on my fourth cup of tea.', de: 'Der Computer macht ein Update, und ich trinke den vierten Tee.' },
        { t: 'В+ыключи [[компь+ютер]] п+еред ух+одом.', en: 'Switch off the computer before you leave.', de: 'Schalte den Computer aus, bevor du gehst.' }
      ] },
    { id: 'ru-w5-vstrecha', pos: 'noun', level: 'A2', t: 'встр+еча', gender: 'f', plural: 'встр+ечи', en: 'meeting', de: 'das Treffen',
      examples: [
        { t: 'Он назн+ачил [[встр+ечу]] на семь утр+а и сам просп+ал.', en: 'He set the meeting for seven in the morning and overslept himself.', de: 'Er setzte das Treffen für sieben Uhr morgens an und verschlief selbst.' },
        { t: 'У мен+я сег+одня [[встр+еча]] с кли+ентом.', en: 'I’ve got a meeting with a client today.', de: 'Ich habe heute ein Treffen mit einem Kunden.' }
      ] },
    { id: 'ru-w5-zarabatyvat', pos: 'verb', level: 'B1', t: 'зараб+атывать', aspect: 'impf', forms: { praes: 'зараб+атываю, зараб+атываешь', praet: 'зараб+атывал', perf: 'pf. зараб+отать' }, en: 'to earn', de: 'verdienen',
      examples: [
        { t: 'Кот ничег+о не [[зараб+атывает]], но ест л+учше всех.', en: 'The cat earns nothing but eats better than anyone.', de: 'Der Kater verdient nichts, isst aber am besten von allen.' },
        { t: 'Ск+олько он+а [[зараб+атывает]] в м+есяц?', en: 'How much does she earn a month?', de: 'Wie viel verdient sie im Monat?' }
      ] },
    { id: 'ru-w5-nanimat', pos: 'verb', level: 'B1', t: 'наним+ать', aspect: 'impf', forms: { praes: 'наним+аю, наним+аешь', praet: 'наним+ал', perf: 'pf. нан+ять (найм+у, наймёшь)' }, en: 'to hire', de: 'einstellen, anheuern',
      examples: [
        { t: 'Мы [[н+аняли]] клоун+а, а пришёл бухг+алтер.', en: 'We hired a clown, and an accountant turned up.', de: 'Wir haben einen Clown engagiert, und es kam ein Buchhalter.' },
        { t: 'Ф+ирма [[наним+ает]] н+овых вод+ителей.', en: 'The company is hiring new drivers.', de: 'Die Firma stellt neue Fahrer ein.' }
      ] },
    { id: 'ru-w5-povar', pos: 'noun', level: 'A2', t: 'п+овар', gender: 'm', plural: 'повар+а', en: 'cook, chef', de: 'der Koch',
      examples: [
        { t: '[[П+овар]] сам не ест свой суп. +Это плох+ой знак.', en: 'The cook won’t eat his own soup. That’s a bad sign.', de: 'Der Koch isst seine eigene Suppe nicht. Das ist ein schlechtes Zeichen.' },
        { t: 'Мой брат раб+отает [[п+оваром]] в гост+инице.', en: 'My brother works as a cook in a hotel.', de: 'Mein Bruder arbeitet als Koch in einem Hotel.' }
      ] },
    { id: 'ru-w5-stroitel', pos: 'noun', level: 'B1', t: 'стро+итель', gender: 'm', plural: 'стро+ители', en: 'builder, construction worker', de: 'der Bauarbeiter',
      examples: [
        { t: '[[Стро+ители]] начин+ают сверл+ить р+овно в семь утр+а.', en: 'The builders start drilling at seven on the dot.', de: 'Die Bauarbeiter fangen Punkt sieben Uhr morgens an zu bohren.' },
        { t: 'Мой дед был [[стро+ителем]].', en: 'My grandfather was a builder.', de: 'Mein Großvater war Bauarbeiter.' }
      ] },
    { id: 'ru-w5-prodavets', pos: 'noun', level: 'A2', t: 'продав+ец', gender: 'm', plural: 'продавц+ы', en: 'shop assistant, seller', de: 'der Verkäufer',
      examples: [
        { t: '[[Продав+ец]] сказ+ал, что бр+юки мне ид+ут. +Это б+ыли шт+оры.', en: 'The shop assistant said the trousers suited me. They were curtains.', de: 'Der Verkäufer sagte, die Hose stehe mir. Es waren Vorhänge.' },
        { t: 'Спрос+и у [[продавц+а]], где мол+очный отд+ел.', en: 'Ask the shop assistant where the dairy section is.', de: 'Frag den Verkäufer, wo die Milchabteilung ist.' }
      ] },
    { id: 'ru-w5-uspeh', pos: 'noun', level: 'B1', t: 'усп+ех', gender: 'm', plural: 'усп+ехи', en: 'success', de: 'der Erfolg',
      examples: [
        { t: 'Мой торт им+ел [[усп+ех]]: соб+ака попрос+ила доб+авки.', en: 'My cake was a success: the dog asked for more.', de: 'Meine Torte war ein Erfolg: Der Hund wollte Nachschlag.' },
        { t: 'Жел+аю вам [[усп+ехов]] на н+овом м+есте!', en: 'I wish you every success in your new job!', de: 'Ich wünsche Ihnen viel Erfolg an der neuen Stelle!' }
      ] },
    { id: 'ru-w5-pereryv', pos: 'noun', level: 'A2', t: 'перер+ыв', gender: 'm', plural: 'перер+ывы', en: 'break', de: 'die Pause',
      examples: [
        { t: '[[Перер+ыв]] на к+офе дл+ится у нас от об+еда до +ужина.', en: 'Our coffee break lasts from lunch to dinner.', de: 'Unsere Kaffeepause dauert vom Mittag- bis zum Abendessen.' },
        { t: 'Дав+айте сд+елаем [[перер+ыв]] на д+есять мин+ут.', en: 'Let’s take a ten-minute break.', de: 'Machen wir zehn Minuten Pause.' }
      ] },
    { id: 'ru-w5-opytnyy', pos: 'adj', level: 'B1', t: '+опытный', en: 'experienced', de: 'erfahren',
      examples: [
        { t: 'Он [[+опытный]] вод+итель: зн+ает, где прода+ют л+учшие пирожк+и.', en: 'He’s an experienced driver: he knows where they sell the best pies.', de: 'Er ist ein erfahrener Fahrer: Er weiß, wo es die besten Piroggen gibt.' },
        { t: 'Нам н+ужен б+олее [[+опытный]] сотр+удник.', en: 'We need a more experienced employee.', de: 'Wir brauchen einen erfahreneren Mitarbeiter.' }
      ] },
    { id: 'ru-w5-zanyatyy', pos: 'adj', level: 'A2', t: 'з+анятый', en: 'busy; occupied', de: 'beschäftigt; besetzt',
      examples: [
        { t: 'Не меш+айте д+едушке, он [[з+анят]]: сп+орит с телев+изором.', en: 'Don’t disturb Grandpa, he’s busy: he’s arguing with the TV.', de: 'Stört Opa nicht, er ist beschäftigt: Er streitet mit dem Fernseher.' },
        { t: '+Это м+есто [[з+анято]]?', en: 'Is this seat taken?', de: 'Ist dieser Platz besetzt?' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'leisure', items: [
    { id: 'ru-w5-kniga', pos: 'noun', level: 'A2', t: 'кн+ига', gender: 'f', plural: 'кн+иги', en: 'book', de: 'das Buch',
      examples: [
        { t: 'Он чит+ает [[кн+игу]] о том, как в+ажно м+ало чит+ать.', en: 'He’s reading a book about how important it is to read very little.', de: 'Er liest ein Buch darüber, wie wichtig es ist, wenig zu lesen.' },
        { t: 'Верн+и мне мо+ю [[кн+игу]]!', en: 'Give me my book back!', de: 'Gib mir mein Buch zurück!' }
      ] },
    { id: 'ru-w5-film', pos: 'noun', level: 'A2', t: 'фильм', gender: 'm', plural: 'ф+ильмы', en: 'film, movie', de: 'der Film',
      examples: [
        { t: 'Мы час выбир+али [[фильм]], а пот+ом легл+и спать.', en: 'We spent an hour choosing a film and then went to bed.', de: 'Wir suchten eine Stunde lang einen Film aus und gingen dann schlafen.' },
        { t: '+Этот [[фильм]] л+учше смотр+еть с друзь+ями.', en: 'This film is better watched with friends.', de: 'Diesen Film schaut man am besten mit Freunden.' }
      ] },
    { id: 'ru-w5-muzyka', pos: 'noun', level: 'A2', t: 'м+узыка', gender: 'f', en: 'music', de: 'die Musik',
      examples: [
        { t: 'Сос+ед л+юбит [[м+узыку]], а мы теп+ерь л+юбим бер+уши.', en: 'Our neighbour loves music, and now we love earplugs.', de: 'Unser Nachbar liebt Musik, und wir lieben jetzt Ohrstöpsel.' },
        { t: 'Под +эту [[м+узыку]] хорош+о раб+отать.', en: 'This is good music to work to.', de: 'Bei dieser Musik kann man gut arbeiten.' }
      ] },
    { id: 'ru-w5-pesnya', pos: 'noun', level: 'A2', t: 'п+есня', gender: 'f', plural: 'п+есни', en: 'song', de: 'das Lied',
      examples: [
        { t: '+Эта [[п+есня]] весь день сид+ит у мен+я в голов+е и не пл+атит за жильё.', en: 'This song has been stuck in my head all day and isn’t paying rent.', de: 'Dieses Lied sitzt mir den ganzen Tag im Kopf und zahlt keine Miete.' },
        { t: 'Он+и п+ели ст+арые [[п+есни]] у костр+а.', en: 'They sang old songs round the campfire.', de: 'Sie sangen am Lagerfeuer alte Lieder.' }
      ] },
    { id: 'ru-w5-igra', pos: 'noun', level: 'A2', t: 'игр+а', gender: 'f', plural: '+игры', en: 'game', de: 'das Spiel',
      examples: [
        { t: 'Д+едушка проигр+ал и сказ+ал, что +это гл+упая [[игр+а]].', en: 'Grandpa lost and said it was a stupid game.', de: 'Opa verlor und sagte, das sei ein dummes Spiel.' },
        { t: 'Во вр+емя [[игр+ы]] пошёл дождь.', en: 'It started raining during the game.', de: 'Während des Spiels fing es an zu regnen.' }
      ] },
    { id: 'ru-w5-igrat', pos: 'verb', level: 'A2', t: 'игр+ать', aspect: 'impf', forms: { praes: 'игр+аю, игр+аешь', praet: 'игр+ал', perf: 'pf. сыгр+ать' }, en: 'to play', de: 'spielen', gov: 'в + Вин. (в ш+ахматы); на + Пр. (на гит+аре)',
      examples: [
        { t: 'Он [[игр+ает]] на скр+ипке, а соб+ака ем+у подпев+ает.', en: 'He plays the violin, and the dog sings along.', de: 'Er spielt Geige, und der Hund singt mit.' },
        { t: 'Д+ети [[игр+ают]] в ф+утбол во двор+е.', en: 'The children are playing football in the yard.', de: 'Die Kinder spielen im Hof Fußball.' }
      ] },
    { id: 'ru-w5-tantsevat', pos: 'verb', level: 'A2', t: 'танцев+ать', aspect: 'impf', forms: { praes: 'танц+ую, танц+уешь', praet: 'танцев+ал', perf: 'pf. станцев+ать' }, en: 'to dance', de: 'tanzen',
      examples: [
        { t: 'Он [[танц+ует]] т+олько на к+ухне и т+олько с холод+ильником.', en: 'He only dances in the kitchen, and only with the fridge.', de: 'Er tanzt nur in der Küche und nur mit dem Kühlschrank.' },
        { t: 'На св+адьбе [[танцев+али]] д+аже оф+ицианты.', en: 'Even the waiters danced at the wedding.', de: 'Auf der Hochzeit tanzten sogar die Kellner.' }
      ] },
    { id: 'ru-w5-risovat', pos: 'verb', level: 'A2', t: 'рисов+ать', aspect: 'impf', forms: { praes: 'рис+ую, рис+уешь', praet: 'рисов+ал', perf: 'pf. нарисов+ать' }, en: 'to draw', de: 'zeichnen, malen',
      examples: [
        { t: 'Д+очка [[нарисов+ала]] мен+я. Я пох+ож на карт+ошку.', en: 'My daughter drew me. I look like a potato.', de: 'Meine Tochter hat mich gemalt. Ich sehe aus wie eine Kartoffel.' },
        { t: 'Я не ум+ею [[рисов+ать]] р+уки, по+этому у всех карм+аны.', en: 'I can’t draw hands, so everyone has pockets.', de: 'Ich kann keine Hände zeichnen, deshalb haben alle Hosentaschen.' }
      ] },
    { id: 'ru-w5-plavat', pos: 'verb', level: 'A2', t: 'пл+авать', aspect: 'impf', forms: { praes: 'пл+аваю, пл+аваешь', praet: 'пл+авал' }, en: 'to swim; to float', de: 'schwimmen',
      examples: [
        { t: 'Он [[пл+авает]] т+олько там, где м+ожно сто+ять.', en: 'He only swims where he can stand.', de: 'Er schwimmt nur dort, wo er stehen kann.' },
        { t: 'Д+очка науч+илась [[пл+авать]] в пять лет.', en: 'My daughter learnt to swim at five.', de: 'Meine Tochter hat mit fünf schwimmen gelernt.' }
      ] },
    { id: 'ru-w5-myach', pos: 'noun', level: 'A2', t: 'мяч', gender: 'm', plural: 'мяч+и', en: 'ball', de: 'der Ball',
      examples: [
        { t: '[[Мяч]] улет+ел к злом+у сос+еду, и игр+а зак+ончилась.', en: 'The ball flew into the grumpy neighbour’s garden, and the game was over.', de: 'Der Ball flog zum bösen Nachbarn, und das Spiel war aus.' },
        { t: 'Брось мне [[мяч]]!', en: 'Throw me the ball!', de: 'Wirf mir den Ball zu!' }
      ] },
    { id: 'ru-w5-podarok', pos: 'noun', level: 'A2', t: 'под+арок', gender: 'm', plural: 'под+арки', en: 'present, gift', de: 'das Geschenk',
      examples: [
        { t: 'Л+учший [[под+арок]] для кот+а — +это кор+обка от под+арка.', en: 'The best present for a cat is the box the present came in.', de: 'Das beste Geschenk für eine Katze ist die Schachtel vom Geschenk.' },
        { t: 'Мы ещё не куп+или [[под+арок]] м+аме.', en: 'We haven’t bought Mum a present yet.', de: 'Wir haben noch kein Geschenk für Mama gekauft.' }
      ] },
    { id: 'ru-w5-shutka', pos: 'noun', level: 'A2', t: 'ш+утка', gender: 'f', plural: 'ш+утки', en: 'joke', de: 'der Witz, der Scherz',
      examples: [
        { t: 'Он объясн+ял +эту [[ш+утку]] пять мин+ут. Смешн+ее не ст+ало.', en: 'He spent five minutes explaining the joke. It didn’t get any funnier.', de: 'Er erklärte den Witz fünf Minuten lang. Lustiger wurde er nicht.' },
        { t: '+Это был+а т+олько [[ш+утка]], верн+и мой стул.', en: 'It was only a joke, give me my chair back.', de: 'Das war nur ein Scherz, gib mir meinen Stuhl zurück.' }
      ] },
    { id: 'ru-w5-gulyat', pos: 'verb', level: 'A2', t: 'гул+ять', aspect: 'impf', forms: { praes: 'гул+яю, гул+яешь', praet: 'гул+ял', perf: 'pf. погул+ять' }, en: 'to go for a walk', de: 'spazieren gehen',
      examples: [
        { t: 'Соб+ака х+очет [[гул+ять]], дождь х+очет идт+и, а я хоч+у спать.', en: 'The dog wants a walk, the rain wants to fall, and I want to sleep.', de: 'Der Hund will raus, der Regen will fallen, und ich will schlafen.' },
        { t: 'Мы [[гул+яли]] по н+абережной до темнот+ы.', en: 'We strolled along the embankment until dark.', de: 'Wir gingen bis zum Einbruch der Dunkelheit am Ufer spazieren.' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'society', items: [
    { id: 'ru-w5-strana', pos: 'noun', level: 'A2', t: 'стран+а', gender: 'f', plural: 'стр+аны', en: 'country', de: 'das Land',
      examples: [
        { t: 'Он был в тридцат+и [[стр+анах]], а в сос+еднем п+арке — никогд+а.', en: 'He’s been to thirty countries but never to the park next door.', de: 'Er war in dreißig Ländern, aber noch nie im Park nebenan.' },
        { t: 'Из как+ой вы [[стран+ы]]?', en: 'What country are you from?', de: 'Aus welchem Land kommen Sie?' }
      ] },
    { id: 'ru-w5-voyna', pos: 'noun', level: 'A2', t: 'войн+а', gender: 'f', plural: 'в+ойны', en: 'war', de: 'der Krieg',
      examples: [
        { t: 'Мой дед не люб+ил говор+ить о [[войн+е]].', en: 'My grandfather didn’t like talking about the war.', de: 'Mein Großvater sprach nicht gern über den Krieg.' },
        { t: 'У нас с сос+едом [[войн+а]] из-за парк+овки.', en: 'My neighbour and I are at war over a parking space.', de: 'Zwischen meinem Nachbarn und mir herrscht Krieg um einen Parkplatz.' }
      ] },
    { id: 'ru-w5-yazyk', pos: 'noun', level: 'A2', t: 'яз+ык', gender: 'm', plural: 'язык+и', en: 'language; tongue', de: 'die Sprache; die Zunge',
      examples: [
        { t: 'Он говор+ит на пят+и [[язык+ах]], и на всех сл+ишком мн+ого.', en: 'He speaks five languages, and too much in all of them.', de: 'Er spricht fünf Sprachen, und in allen zu viel.' },
        { t: 'Покаж+ите врач+у [[яз+ык]].', en: 'Show the doctor your tongue.', de: 'Zeigen Sie dem Arzt die Zunge.' }
      ] },
    { id: 'ru-w5-istoriya', pos: 'noun', level: 'A2', t: 'ист+ория', gender: 'f', plural: 'ист+ории', en: 'history; story', de: 'die Geschichte',
      examples: [
        { t: 'Уч+итель [[ист+ории]] п+омнит все д+аты, кр+оме дня рожд+ения жен+ы.', en: 'The history teacher remembers every date except his wife’s birthday.', de: 'Der Geschichtslehrer kennt alle Daten außer dem Geburtstag seiner Frau.' },
        { t: '+Это д+олгая [[ист+ория]], налив+ай чай.', en: 'It’s a long story, pour the tea.', de: 'Das ist eine lange Geschichte, schenk Tee ein.' }
      ] },
    { id: 'ru-w5-shkola', pos: 'noun', level: 'A2', t: 'шк+ола', gender: 'f', plural: 'шк+олы', en: 'school', de: 'die Schule',
      examples: [
        { t: 'В [[шк+оле]] сын в+ыучил два сл+ова: «перем+ена» и «кан+икулы».', en: 'At school my son has learnt two words: “break” and “holidays”.', de: 'In der Schule hat mein Sohn zwei Wörter gelernt: „Pause“ und „Ferien“.' },
        { t: 'Мы вм+есте уч+ились в [[шк+оле]].', en: 'We went to school together.', de: 'Wir sind zusammen zur Schule gegangen.' }
      ] },
    { id: 'ru-w5-universitet', pos: 'noun', level: 'A2', t: 'университ+ет', gender: 'm', plural: 'университ+еты', en: 'university', de: 'die Universität',
      examples: [
        { t: 'Он уч+ится в [[университ+ете]] дес+ятый год и зн+ает всех вахтёров.', en: 'He’s in his tenth year at university and knows all the porters.', de: 'Er studiert im zehnten Jahr und kennt alle Pförtner der Universität.' },
        { t: '[[Университ+ет]] нах+одится в ц+ентре г+орода.', en: 'The university is in the city centre.', de: 'Die Universität liegt im Stadtzentrum.' }
      ] },
    { id: 'ru-w5-politsiya', pos: 'noun', level: 'A2', t: 'пол+иция', gender: 'f', en: 'police', de: 'die Polizei',
      examples: [
        { t: '[[Пол+иция]] при+ехала на шум и ост+алась на торт.', en: 'The police came because of the noise and stayed for the cake.', de: 'Die Polizei kam wegen des Lärms und blieb zur Torte.' },
        { t: 'Н+адо в+ызвать [[пол+ицию]].', en: 'We need to call the police.', de: 'Wir müssen die Polizei rufen.' }
      ] },
    { id: 'ru-w5-prazdnovat', pos: 'verb', level: 'B1', t: 'пр+аздновать', aspect: 'impf', forms: { praes: 'пр+аздную, пр+азднуешь', praet: 'пр+аздновал', perf: 'pf. отпр+аздновать' }, en: 'to celebrate', de: 'feiern',
      examples: [
        { t: 'Мы [[пр+азднуем]] Н+овый год два р+аза: в январ+е и ещё раз в январ+е.', en: 'We celebrate New Year twice: in January and then again in January.', de: 'Wir feiern Neujahr zweimal: im Januar und noch einmal im Januar.' },
        { t: 'Как ты б+удешь [[пр+аздновать]] день рожд+ения?', en: 'How are you going to celebrate your birthday?', de: 'Wie wirst du deinen Geburtstag feiern?' }
      ] },
    { id: 'ru-w5-pomosch', pos: 'noun', level: 'A2', t: 'п+омощь', gender: 'f', en: 'help, assistance', de: 'die Hilfe',
      examples: [
        { t: 'Он предлож+ил [[п+омощь]], когд+а мы уж+е всё в+ымыли.', en: 'He offered to help when we’d already finished the washing-up.', de: 'Er bot seine Hilfe an, als wir schon alles abgewaschen hatten.' },
        { t: 'Без тво+ей [[п+омощи]] я бы не спр+авилась.', en: 'I wouldn’t have managed without your help.', de: 'Ohne deine Hilfe hätte ich es nicht geschafft.' }
      ] },
    { id: 'ru-w5-gazeta', pos: 'noun', level: 'A2', t: 'газ+ета', gender: 'f', plural: 'газ+еты', en: 'newspaper', de: 'die Zeitung',
      examples: [
        { t: 'Д+едушка чит+ает [[газ+ету]] вслух, чт+обы мы т+оже волнов+ались.', en: 'Grandpa reads the newspaper aloud so that we worry too.', de: 'Opa liest die Zeitung laut vor, damit wir uns auch Sorgen machen.' },
        { t: 'Об +этом напис+али в м+естной [[газ+ете]].', en: 'It was in the local paper.', de: 'Darüber stand etwas in der Lokalzeitung.' }
      ] }
  ] });

  GT.register({ tab: 'words', topic: 'authorities', items: [
    { id: 'ru-w5-adres', pos: 'noun', level: 'A2', t: '+адрес', gender: 'm', plural: 'адрес+а', en: 'address', de: 'die Adresse',
      examples: [
        { t: 'Курь+ер нашёл наш [[+адрес]] с тр+етьего р+аза и по з+апаху п+иццы.', en: 'The courier found our address at the third attempt, by the smell of pizza.', de: 'Der Kurier fand unsere Adresse beim dritten Versuch, dem Pizzageruch nach.' },
        { t: 'Напиш+ите [[+адрес]] печ+атными б+уквами.', en: 'Write the address in block capitals.', de: 'Schreiben Sie die Adresse in Druckbuchstaben.' }
      ] },
    { id: 'ru-w5-zapolnyat', pos: 'verb', level: 'B1', t: 'заполн+ять', aspect: 'impf', forms: { praes: 'заполн+яю, заполн+яешь', praet: 'заполн+ял', perf: 'pf. зап+олнить (зап+олню, зап+олнишь)' }, en: 'to fill in (a form)', de: 'ausfüllen',
      examples: [
        { t: 'Он [[зап+олнил]] анк+ету кр+асной р+учкой и н+ачал снач+ала.', en: 'He filled in the form in red pen and had to start again.', de: 'Er füllte das Formular mit rotem Stift aus und musste von vorn anfangen.' },
        { t: '[[Заполн+яйте]] т+олько в+ерхнюю часть.', en: 'Fill in the top part only.', de: 'Füllen Sie nur den oberen Teil aus.' }
      ] },
    { id: 'ru-w5-bank', pos: 'noun', level: 'A2', t: 'банк', gender: 'm', plural: 'б+анки', en: 'bank', de: 'die Bank',
      examples: [
        { t: 'Р+учка в [[б+анке]] прив+язана, а д+еньги почем+у-то нет.', en: 'The pen at the bank is tied down, but for some reason the money isn’t.', de: 'In der Bank ist der Kugelschreiber angebunden, das Geld aber irgendwie nicht.' },
        { t: '[[Банк]] закрыв+ается в шесть.', en: 'The bank closes at six.', de: 'Die Bank schließt um sechs.' }
      ] },
    { id: 'ru-w5-bankomat', pos: 'noun', level: 'A2', t: 'банком+ат', gender: 'm', plural: 'банком+аты', en: 'cash machine, ATM', de: 'der Geldautomat',
      examples: [
        { t: '[[Банком+ат]] съел мо+ю к+арту и пожел+ал хор+ошего дня.', en: 'The cash machine ate my card and wished me a nice day.', de: 'Der Geldautomat hat meine Karte geschluckt und mir einen schönen Tag gewünscht.' },
        { t: 'Где здесь бл+ижайший [[банком+ат]]?', en: 'Where’s the nearest cash machine?', de: 'Wo ist hier der nächste Geldautomat?' }
      ] },
    { id: 'ru-w5-pochta', pos: 'noun', level: 'A2', t: 'п+очта', gender: 'f', en: 'post office; mail', de: 'die Post',
      examples: [
        { t: 'На [[п+очте]] две +очереди: одн+а дл+инная и одн+а ещё длинн+ее.', en: 'There are two queues at the post office: a long one and an even longer one.', de: 'In der Post gibt es zwei Schlangen: eine lange und eine noch längere.' },
        { t: 'Мне пришл+о письм+о по [[п+очте]].', en: 'A letter came for me in the post.', de: 'Ich habe einen Brief mit der Post bekommen.' }
      ] },
    { id: 'ru-w5-posylka', pos: 'noun', level: 'A2', t: 'пос+ылка', gender: 'f', plural: 'пос+ылки', en: 'parcel', de: 'das Paket',
      examples: [
        { t: '[[Пос+ылка]] от б+абушки в+есит д+есять килогр+аммов и п+ахнет пирожк+ами.', en: 'Grandma’s parcel weighs ten kilos and smells of pies.', de: 'Omas Paket wiegt zehn Kilo und duftet nach Piroggen.' },
        { t: 'Я пришёл за [[пос+ылкой]], вот мой п+аспорт.', en: 'I’ve come to collect a parcel, here’s my passport.', de: 'Ich möchte ein Paket abholen, hier ist mein Pass.' }
      ] },
    { id: 'ru-w5-nomer', pos: 'noun', level: 'A2', t: 'н+омер', gender: 'm', plural: 'номер+а', en: 'number; hotel room', de: 'die Nummer; das Hotelzimmer',
      examples: [
        { t: 'У мен+я [[н+омер]] сто семь, а сейч+ас идёт тр+етий.', en: 'I’m number a hundred and seven, and they’re now serving number three.', de: 'Ich habe Nummer hundertsieben, und gerade ist Nummer drei dran.' },
        { t: 'Мы заброн+ировали [[н+омер]] с в+идом на м+оре и на стр+ойку.', en: 'We booked a room with a view of the sea and a building site.', de: 'Wir haben ein Zimmer mit Blick aufs Meer und auf eine Baustelle gebucht.' }
      ] }
  ] });
})();
