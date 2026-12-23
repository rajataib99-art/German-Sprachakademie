import { ListeningActivity } from '../types/academy';

type ListeningTuple = [
  title: string,
  situation: string,
  speakers: string,
  lines: [speaker: string, de: string, en: string][],
  vocab: [word: string, meaning: string][],
  q1: [question: string, options: string[], correctIndex: number, explanation: string],
  q2: [question: string, options: string[], correctIndex: number, explanation: string],
];

const A2_LISTENING_SEEDS: ListeningTuple[] = [
  ['Wohnungsbesichtigung vereinbaren', 'Calling a landlord to arrange a flat viewing', 'Mieterin · Vermieter', [
    ['Mieterin', 'Guten Tag, ich habe Ihre Anzeige für die Zweizimmerwohnung in Altona gesehen. Ist sie noch frei?', 'Good day, I saw your ad for the two-room flat in Altona. Is it still available?'],
    ['Vermieter', 'Ja, noch ist sie frei. Möchten Sie am Samstag um elf Uhr zur Besichtigung kommen? Bringen Sie bitte eine Einkommensbescheinigung mit.', 'Yes, it is still free. Would you like to come for a viewing on Saturday at 11 am? Please bring proof of income.'],
  ], [['die Besichtigung', 'viewing'], ['die Einkommensbescheinigung', 'proof of income']],
    ['Wann findet die Besichtigung statt?', ['Freitag 11 Uhr', 'Samstag 11 Uhr', 'Sonntag 14 Uhr'], 1, 'He invites her „am Samstag um elf Uhr“.'],
    ['Was soll die Mieterin mitbringen?', ['Einen Reisepass', 'Eine Einkommensbescheinigung', 'Einen Vertrag'], 1, 'He requests proof of income.']],

  ['Reklamation im Elektrogeschäft', 'Returning a defective coffee machine', 'Kunde · Service', [
    ['Kunde', 'Ich habe diese Kaffeemaschine letzte Woche hier gekauft, aber sie heizt das Wasser nicht mehr auf.', 'I bought this coffee machine here last week, but it no longer heats the water.'],
    ['Service', 'Das tut mir leid! Haben Sie den Kassenbon dabei? Dann tauschen wir das Gerät sofort um oder geben Ihnen das Geld zurück.', 'I am sorry! Do you have the receipt with you? Then we exchange the device immediately or refund you.'],
  ], [['der Kassenbon', 'receipt'], ['umtauschen', 'to exchange']],
    ['Was funktioniert bei der Kaffeemaschine nicht?', ['Der Deckel', 'Sie heizt das Wasser nicht auf', 'Das Kabel fehlt'], 1, '„sie heizt das Wasser nicht mehr auf“.'],
    ['Was braucht der Service für den Umtausch?', ['Die Verpackung', 'Den Kassenbon', 'Den Personalausweis'], 1, 'He asks „Haben Sie den Kassenbon dabei?“.']],

  ['Verkehrsmeldungen im Radio', 'Short regional radio traffic report', 'Radiosprecher', [
    ['Radiosprecher', 'Hier ist der aktuelle Verkehrsservice. Auf der A8 Richtung Stuttgart gibt es wegen einer Baustelle acht Kilometer Stau.', 'Here is the latest traffic report. On the A8 toward Stuttgart there is an 8 km jam due to roadworks.'],
    ['Radiosprecher', 'Außerdem ist die Landstraße nach Augsburg wegen eines Unfalls gesperrt. Bitte fahren Sie vorsichtig.', 'Additionally the country road to Augsburg is closed due to an accident. Please drive carefully.'],
  ], [['die Baustelle', 'roadworks'], ['gesperrt', 'closed']],
    ['Wie lang ist der Stau auf der A8?', ['3 Kilometer', '8 Kilometer', '18 Kilometer'], 1, '„acht Kilometer Stau“.'],
    ['Warum ist die Landstraße gesperrt?', ['Wegen Schnees', 'Wegen eines Unfalls', 'Wegen eines Festes'], 1, '„wegen eines Unfalls gesperrt“.']],

  ['Zugverbindung und Umsteigen', 'Asking DB info desk for a train connection', 'Reisende · Auskunft', [
    ['Reisende', 'Ich muss um achtzehn Uhr in Bonn sein. Welchen Zug soll ich nehmen?', 'I have to be in Bonn at 6 pm. Which train should I take?'],
    ['Auskunft', 'Nehmen Sie den RE um fünfzehn Uhr zwanzig. In Köln müssen Sie einmal umsteigen und haben zwölf Minuten Zeit bis zum Anschlusszug.', 'Take the RE at 3:20 pm. In Cologne you have to transfer once and have 12 minutes until the connecting train.'],
  ], [['der Anschlusszug', 'connecting train'], ['umsteigen', 'to change trains']],
    ['Wo muss die Reisende umsteigen?', ['In Düsseldorf', 'In Köln', 'In Mainz'], 1, 'She transfers „In Köln“.'],
    ['Wie viel Zeit hat sie zum Umsteigen?', ['6 Minuten', '12 Minuten', '22 Minuten'], 1, '„zwölf Minuten Zeit“.']],

  ['Urlaubsbericht aus Österreich', 'Friend sharing how a mountain holiday went', 'Nina · Tobias', [
    ['Nina', 'Wie war dein Skiurlaub in Tirol?', 'How was your ski holiday in Tyrol?'],
    ['Tobias', 'Die ersten drei Tage war herrliches Wetter und super Schnee. Leider habe ich mir am vierten Tag das Knie leicht verletzt und musste pausieren.', 'The first three days had wonderful weather and great snow. Sadly on day four I slightly injured my knee and had to pause.'],
  ], [['sich verletzen', 'to injure oneself'], ['pausieren', 'to take a break']],
    ['Wie war das Wetter zu Beginn?', ['Regnerisch', 'Herrlich mit super Schnee', 'Stürmisch'], 1, 'First three days had wonderful weather and snow.'],
    ['Was passierte am vierten Tag?', ['Er verlor die Ski', 'Er verletzte sich das Knie', 'Er fuhr nach Hause'], 1, 'He slightly injured his knee.']],

  ['Paketlieferung verpasst', 'Phone call with courier customer service', 'Kunde · Hotline', [
    ['Kunde', 'Ich war heute Vormittag einkaufen und habe mein Paket verpasst. Wo kann ich es abholen?', 'I was shopping this morning and missed my parcel. Where can I pick it up?'],
    ['Hotline', 'Der Fahrer hat es in der Postfiliale in der Schillerstraße abgegeben. Dort liegt es sieben Tage ab morgen früh zehn Uhr bereit.', 'The driver dropped it off at the post office on Schillerstraße. It stays ready there for 7 days from tomorrow 10 am.'],
  ], [['verpassen', 'to miss'], ['abgeben', 'to drop off']],
    ['Wo liegt das Paket jetzt?', ['Beim Nachbarn', 'In der Postfiliale Schillerstraße', 'Im Lager'], 1, 'Dropped off at „der Postfiliale in der Schillerstraße“.'],
    ['Wie lange kann der Kunde es abholen?', ['Drei Tage', 'Sieben Tage', 'Zwei Wochen'], 1, 'It stays ready „sieben Tage“.']],

  ['Vorstellungsgespräch Termin', 'HR assistant scheduling a phone interview', 'HR · Bewerber', [
    ['HR', 'Guten Tag, Herr König! Wir fanden Ihre Bewerbung sehr interessant und möchten Sie gern kennenlernen.', 'Good day, Mr. König! We found your application very interesting and would like to get to know you.'],
    ['Bewerber', 'Das freut mich sehr! Wann würde es Ihnen passen?', 'I am very happy to hear that! When would suit you?'],
    ['HR', 'Passt Ihnen nächster Dienstag um zehn Uhr dreißig für ein Video-Gespräch?', 'Does next Tuesday at 10:30 am suit you for a video interview?'],
  ], [['die Bewerbung', 'application'], ['kennenlernen', 'to get to know']],
    ['Was für ein Gespräch ist geplant?', ['Vor Ort im Büro', 'Ein Video-Gespräch', 'Nur schriftlich'], 1, 'She suggests „ein Video-Gespräch“.'],
    ['Wann findet es statt?', ['Dienstag 10:30 Uhr', 'Mittwoch 11:00 Uhr', 'Freitag 10:30 Uhr'], 0, '„nächster Dienstag um zehn Uhr dreißig“.']],

  ['Gesundheitstipps vom Hausarzt', 'Doctor advising a patient with back pain', 'Ärztin · Patient', [
    ['Patient', 'Seit ich im Büro viel sitze, habe ich ständig Rückenschmerzen.', 'Since I sit a lot in the office, I constantly have back pain.'],
    ['Ärztin', 'Stehen Sie jede Stunde kurz auf und bewegen Sie sich. Ich empfehle außerdem zweimal pro Woche Schwimmen oder Rückengymnastik.', 'Stand up briefly every hour and move around. I also recommend swimming or back exercises twice a week.'],
  ], [['Rückenschmerzen', 'back pain'], ['empfehlen', 'to recommend']],
    ['Warum hat der Patient Rückenschmerzen?', ['Wegen Sports', 'Weil er viel im Büro sitzt', 'Wegen schweren Tragens'], 1, 'Because he sits a lot at the office.'],
    ['Wie oft empfiehlt die Ärztin Sport?', ['Einmal pro Monat', 'Zweimal pro Woche', 'Jeden Tag 3 Stunden'], 1, '„zweimal pro Woche“.']],

  ['Wetterwechsel am Wochenende', 'Local forecast comparing Saturday & Sunday', 'Moderator', [
    ['Moderator', 'Am Samstag bleibt es noch freundlich und trocken bei neunzehn Grad — ideal für einen Ausflug!', 'On Saturday it stays pleasant and dry at 19 degrees — ideal for a trip!'],
    ['Moderator', 'Ab Sonntagmittag ziehen jedoch starke Gewitter auf und die Temperaturen fallen auf zwölf Grad.', 'From Sunday noon however strong thunderstorms move in and temperatures drop to 12 degrees.'],
  ], [['der Ausflug', 'excursion'], ['das Gewitter', 'thunderstorm']],
    ['Welcher Tag ist besser für einen Ausflug?', ['Samstag', 'Sonntag', 'Beide gleich'], 0, 'Saturday is pleasant and dry (19°C).'],
    ['Was passiert ab Sonntagmittag?', ['Es wird sonniger', 'Es ziehen Gewitter auf', 'Es schneit'], 1, '„starke Gewitter“ arrive Sunday noon.']],

  ['Mitgliedschaft kündigen', 'Calling a fitness studio about cancellation', 'Mitglied · Studio', [
    ['Mitglied', 'Ich ziehe nächsten Monat nach Berlin und möchte meinen Vertrag kündigen.', 'I am moving to Berlin next month and want to cancel my contract.'],
    ['Studio', 'Kein Problem. Schicken Sie uns bitte eine schriftliche Kündigung per E-Mail mit Ihrer Umzugsbestätigung, dann endet der Vertrag sofort zum Monatsende.', 'No problem. Please send a written cancellation by email with your move confirmation, then it ends at month end.'],
  ], [['kündigen', 'to cancel'], ['schriftlich', 'in writing']],
    ['Warum kündigt das Mitglied?', ['Zu teuer', 'Umzug nach Berlin', 'Keine Zeit'], 1, 'Moving to Berlin next month.'],
    ['Was muss es per E-Mail senden?', ['Nur die Adresse', 'Kündigung und Umzugsbestätigung', 'Eine Karte'], 1, 'Written cancellation + moving confirmation.']],

  ['Autowerkstatt Kostenvoranschlag', 'Mechanic calling with repair quote', 'Werkstatt · Fahrerin', [
    ['Werkstatt', 'Guten Tag, wir haben Ihr Auto überprüft. Die Bremsen müssen erneuert werden.', 'Good day, we checked your car. The brakes need to be replaced.'],
    ['Fahrerin', 'Wie viel würde das ungefähr kosten und wann ist das Auto fertig?', 'Roughly how much would that cost and when is the car ready?'],
    ['Werkstatt', 'Etwa dreihundertachtzig Euro inklusive Arbeit. Morgen Nachmittag ab sechzehn Uhr können Sie es abholen.', 'Around 380 euros including labor. Tomorrow afternoon from 4 pm you can pick it up.'],
  ], [['überprüfen', 'to check'], ['erneuern', 'to replace']],
    ['Was muss repariert werden?', ['Der Motor', 'Die Bremsen', 'Die Reifen'], 1, '„Die Bremsen müssen erneuert werden“.'],
    ['Wie hoch sind die Kosten?', ['Etwa 280 €', 'Etwa 380 €', 'Etwa 480 €'], 1, '„Etwa dreihundertachtzig Euro“.']],

  ['Wochenende auf dem Flohmarkt', 'Friends talking about a flea market find', 'Eva · Max', [
    ['Eva', 'Stell dir vor, ich habe gestern auf dem Flohmarkt eine alte Holzkamera für nur zwanzig Euro gefunden!', 'Imagine, yesterday at the flea market I found an old wooden camera for just 20 euros!'],
    ['Max', 'Echt? Funktioniert sie denn noch?', 'Really? Does it still work?'],
    ['Eva', 'Ja, der Verkäufer hat sie getestet. Nächsten Sonntag gehe ich noch einmal hin!', 'Yes, the seller tested it. Next Sunday I am going again!'],
  ], [['der Flohmarkt', 'flea market'], ['funktionieren', 'to work']],
    ['Was hat Eva gekauft?', ['Ein altes Fahrrad', 'Eine alte Kamera', 'Einen Tisch'], 1, '„eine alte Holzkamera“.'],
    ['Wie viel hat sie bezahlt?', ['10 Euro', '20 Euro', '50 Euro'], 1, 'She paid „nur zwanzig Euro“.']],

  ['Museum Führung buchen', 'Calling a museum about guided tours', 'Besucherin · Kasse', [
    ['Besucherin', 'Gibt es am Sonntag Führungen auf Englisch für unsere Gäste?', 'Are there guided tours in English on Sunday for our guests?'],
    ['Kasse', 'Ja, jeweils um zwölf und um fünfzehn Uhr. Sie dauern eine Stunde und kosten fünf Euro zusätzlich zum Eintritt.', 'Yes, at 12 and 3 pm respectively. They last one hour and cost 5 euros in addition to admission.'],
  ], [['die Führung', 'guided tour'], ['jeweils', 'respectively']],
    ['Wie lange dauert die Führung?', ['30 Minuten', 'Eine Stunde', 'Zwei Stunden'], 1, '„Sie dauern eine Stunde“.'],
    ['Was kostet die Führung extra?', ['Nichts', '5 Euro', '10 Euro'], 1, '„fünf Euro zusätzlich zum Eintritt“.']],

  ['Kochkurs Empfehlung', 'Colleagues recommending an evening course', 'Samira · Jonas', [
    ['Samira', 'Ich will endlich besser kochen lernen. Kennst du einen guten Kurs?', 'I finally want to learn to cook better. Do you know a good course?'],
    ['Jonas', 'Bei der Volkshochschule gibt es donnerstags einen Kurs für vegetarische Küche. Man zahlt nur achtzig Euro für sechs Abende inklusive Zutaten.', 'At the adult education center there is a vegetarian cooking course on Thursdays. It is only 80 euros for six evenings including ingredients.'],
  ], [['die Zutaten', 'ingredients'], ['vegetarisch', 'vegetarian']],
    ['An welchem Tag findet der Kurs statt?', ['Dienstags', 'Donnerstags', 'Samstags'], 1, '„donnerstags“.'],
    ['Was ist im Preis von 80 Euro enthalten?', ['Ein Kochbuch', 'Die Zutaten', 'Ein Messer'], 1, '„inklusive Zutaten“.']],

  ['Fahrradverleih am See', 'Renting two e-bikes for an afternoon', 'Urlauber · Verleih', [
    ['Urlauber', 'Wir möchten zwei E-Bikes für den ganzen Nachmittag mieten. Was kostet das?', 'We want to rent two e-bikes for the whole afternoon. How much is that?'],
    ['Verleih', 'Ein Rad kostet achtzehn Euro für vier Stunden, inklusive Helm und Schloss. Bitte geben Sie sie vor neunzehn Uhr zurück.', 'One bike costs 18 euros for four hours, including helmet and lock. Please return them before 7 pm.'],
  ], [['mieten', 'to rent'], ['das Schloss', 'lock']],
    ['Was kostet EIN E-Bike für vier Stunden?', ['18 Euro', '36 Euro', '20 Euro'], 0, '„Ein Rad kostet achtzehn Euro“.'],
    ['Bis wann müssen sie zurückgegeben werden?', ['Vor 18 Uhr', 'Vor 19 Uhr', 'Vor 20 Uhr'], 1, '„vor neunzehn Uhr“.']],

  ['Elternabend in der Schule', 'Voicemail from a school teacher', 'Lehrerin', [
    ['Lehrerin', 'Guten Tag, liebe Eltern! Unser nächster Elternabend findet nicht am Montag, sondern am Mittwoch um neunzehn Uhr in Raum zwölf statt.', 'Good day, dear parents! Our next parents’ evening takes place not on Monday, but on Wednesday at 7 pm in Room 12.'],
    ['Lehrerin', 'Wir sprechen über den geplanten Klassenausflug in den Schwarzwald im Juni.', 'We will discuss the planned class trip to the Black Forest in June.'],
  ], [['der Elternabend', 'parents’ meeting'], ['stattfinden', 'to take place']],
    ['Wann ist der Elternabend?', ['Montag 19 Uhr', 'Mittwoch 19 Uhr', 'Donnerstag 18 Uhr'], 1, 'Moved to „Mittwoch um neunzehn Uhr“.'],
    ['Was ist das Thema?', ['Sommerferien', 'Klassenausflug in den Schwarzwald', 'Neue Bücher'], 1, 'Discussing the class trip to the Black Forest.']],

  ['Internetstörung melden', 'Calling an ISP about slow Wi-Fi', 'Kundin · Techniker', [
    ['Kundin', 'Seit gestern Abend blinkt mein Router rot und ich habe gar kein Internet mehr.', 'Since last night my router has been blinking red and I have no internet at all.'],
    ['Techniker', 'In Ihrem Stadtteil gibt es leider eine kleine Störung. Unsere Kollegen beheben das Problem voraussichtlich bis fünfzehn Uhr heute.', 'In your district there is unfortunately a small outage. Our colleagues expect to fix it by 3 pm today.'],
  ], [['die Störung', 'outage / fault'], ['voraussichtlich', 'expectedly']],
    ['Seit wann hat die Kundin kein Internet?', ['Seit letzter Woche', 'Seit gestern Abend', 'Seit heute Morgen'], 1, '„Seit gestern Abend“.'],
    ['Bis wann soll das Problem gelöst sein?', ['Bis 15 Uhr', 'Bis 18 Uhr', 'Erst morgen'], 0, '„voraussichtlich bis fünfzehn Uhr heute“.']],

  ['Stadtführung Treffpunkt', 'Tour guide explaining the afternoon route', 'Reiseführer', [
    ['Reiseführer', 'Herzlich willkommen! Wir beginnen am Rathaus und gehen dann zu Fuß zur alten Brücke. Danach haben Sie eine Stunde Freizeit für Fotos oder einen Kaffee.', 'Welcome! We start at the town hall and then walk to the old bridge. After that you have one hour of free time for photos or coffee.'],
  ], [['zu Fuß', 'on foot'], ['die Freizeit', 'free time']],
    ['Wie geht die Gruppe zur Brücke?', ['Mit dem Bus', 'Zu Fuß', 'Mit dem Boot'], 1, '„zu Fuß zur alten Brücke“.'],
    ['Wie viel Freizeit gibt es danach?', ['30 Minuten', 'Eine Stunde', 'Zwei Stunden'], 1, '„eine Stunde Freizeit“.']],

  ['Zimmer umbuchen im Hotel', 'Extending a hotel stay by one night', 'Gast · Rezeption', [
    ['Gast', 'Mein Flug wurde umgebucht. Kann ich eine Nacht länger bleiben?', 'My flight was rebooked. Can I stay one night longer?'],
    ['Rezeption', 'Gern, das gleiche Zimmer ist noch frei. Mit Frühstück zahlen Sie fünfundneunzig Euro für die zusätzliche Nacht.', 'Gladly, the same room is still free. With breakfast you pay 95 euros for the extra night.'],
  ], [['umbuchen', 'to rebook'], ['zusätzlich', 'additional']],
    ['Warum bleibt der Gast länger?', ['Wegen des Wetters', 'Sein Flug wurde umgebucht', 'Er mag das Essen'], 1, 'His flight was rescheduled.'],
    ['Wie viel kostet die extra Nacht?', ['85 Euro', '95 Euro', '105 Euro'], 1, '„fünfundneunzig Euro“.']],

  ['Umzugshilfe organisieren', 'Two friends planning moving day', 'Lena · Karim', [
    ['Lena', 'Kommst du am Samstag um neun Uhr mit deinem Auto? Wir haben etwa zwanzig Kartons.', 'Are you coming on Saturday at 9 am with your car? We have about 20 boxes.'],
    ['Karim', 'Na klar! Ich bringe noch einen zweiten Freund mit, dann sind wir schneller fertig.', 'Of course! I am bringing a second friend along, then we finish faster.'],
  ], [['der Karton', 'cardboard box'], ['fertig sein', 'to be finished']],
    ['Wie viele Kartons müssen getragen werden?', ['Etwa 10', 'Etwa 20', 'Etwa 40'], 1, '„etwa zwanzig Kartons“.'],
    ['Wen bringt Karim noch mit?', ['Seinen Bruder', 'Einen zweiten Freund', 'Niemanden'], 1, 'He brings „einen zweiten Freund“.']],

  ['Apotheke Rezept einlösen', 'Asking how to take prescribed drops', 'Apothekerin · Kunde', [
    ['Apothekerin', 'Hier sind Ihre Augentropfen. Nehmen Sie morgens und abends je zwei Tropfen in jedes Auge.', 'Here are your eye drops. Take two drops in each eye every morning and evening.'],
    ['Apothekerin', 'Lagern Sie die Flasche bitte kühl, aber nicht im Gefrierfach.', 'Please store the bottle in a cool place, but not in the freezer.'],
  ], [['die Augentropfen', 'eye drops'], ['lagern', 'to store']],
    ['Wie oft nimmt man die Tropfen?', ['Einmal pro Tag', 'Morgens und abends', 'Nur bei Schmerzen'], 1, '„morgens und abends“.'],
    ['Wo soll man sie NICHT lagern?', ['Im Schrank', 'Im Gefrierfach', 'In der Küche'], 1, '„nicht im Gefrierfach“.']],

  ['Sprachcafé Einladung', 'Volunteering organizer introducing a language café', 'Organisator', [
    ['Organisator', 'Jeden Mittwoch von siebzehn bis neunzehn Uhr öffnen wir unser Sprachcafé. Man kann kostenlos Deutsch üben und bei Tee neue Freunde finden.', 'Every Wednesday from 5 to 7 pm we open our language café. You can practice German for free and make new friends over tea.'],
  ], [['üben', 'to practice'], ['das Sprachcafé', 'language café']],
    ['Wann findet das Sprachcafé statt?', ['Mittwochs 17–19 Uhr', 'Freitags 16–18 Uhr', 'Samstags 10–12 Uhr'], 0, 'Every Wednesday 17–19 Uhr.'],
    ['Was kostet die Teilnahme?', ['5 Euro', 'Kostenlos', '10 Euro'], 1, '„kostenlos Deutsch üben“.']],

  ['Bewerbungsfoto beim Fotografen', 'Getting job application photos taken', 'Fotograf · Kundin', [
    ['Kundin', 'Ich brauche professionelle Bewerbungsfotos für eine Stelle im Büro.', 'I need professional application photos for an office job.'],
    ['Fotograf', 'Wir machen verschiedene Aufnahmen und Sie wählen Ihr Lieblingsbild aus. Vier Ausdrucke und die digitale Datei kosten neunundzwanzig Euro.', 'We take various shots and you choose your favorite. Four prints and the digital file cost 29 euros.'],
  ], [['die Aufnahme', 'shot / photo'], ['der Ausdruck', 'printout']],
    ['Wofür braucht die Kundin Fotos?', ['Für den Pass', 'Für eine Bewerbung', 'Für die Familie'], 1, 'For an office job application.'],
    ['Was bekommt sie für 29 Euro?', ['Nur die Datei', 'Vier Ausdrucke + Datei', 'Zehn Ausdrucke'], 1, 'Four prints plus digital file.']],

  ['Nachbarschaftsfest planen', 'Neighbors dividing tasks for a courtyard party', 'Herr Wolf · Frau Sari', [
    ['Herr Wolf', 'Wenn wir am Samstag im Hof grillen, kann ich Getränke und Bänke besorgen.', 'If we grill in the courtyard on Saturday, I can get drinks and benches.'],
    ['Frau Sari', 'Prima! Ich sage allen Nachbarn Bescheid und mache zwei große Salate.', 'Great! I will notify all neighbors and make two big salads.'],
  ], [['besorgen', 'to fetch / get'], ['Bescheid sagen', 'to inform']],
    ['Was besorgt Herr Wolf?', ['Salate', 'Getränke und Bänke', 'Musik'], 1, 'Drinks and benches.'],
    ['Was macht Frau Sari?', ['Sie bringt Fleisch', 'Sie informiert Nachbarn und macht Salate', 'Sie putzt'], 1, 'Notifies neighbors and makes two salads.']],

  ['Bahn-Ticket online umtauschen', 'Asking if a discount train ticket is refundable', 'Kunde · Beraterin', [
    ['Kunde', 'Kann ich meinen Sparpreis für Freitag noch stornieren?', 'Can I still cancel my saver fare ticket for Friday?'],
    ['Beraterin', 'Ein Super-Sparpreis ist leider nicht stornierbar. Beim normalen Sparpreis bekommen Sie gegen zehn Euro Gebühr einen Gutschein.', 'A super saver fare is unfortunately non-cancellable. With a normal saver fare you get a voucher minus a 10-euro fee.'],
  ], [['stornieren', 'to cancel'], ['der Gutschein', 'voucher']],
    ['Was gilt beim Super-Sparpreis?', ['Kostenlos stornierbar', 'Nicht stornierbar', '100% Bargeld'], 1, '„nicht stornierbar“.'],
    ['Wie hoch ist die Gebühr beim normalen Sparpreis?', ['5 Euro', '10 Euro', '20 Euro'], 1, '„gegen zehn Euro Gebühr“.']],

  ['Kino-Programm Ansage', 'Cinema info line describing evening movies', 'Ansage', [
    ['Ansage', 'Im Saal eins läuft um zwanzig Uhr der neue deutsche Film „Sommerregen“ mit Untertiteln auf Englisch.', 'In Hall 1 at 8 pm plays the new German film “Sommerregen” with English subtitles.'],
    ['Ansage', 'Tickets können Sie online ohne Wartezeit buchen.', 'You can book tickets online without waiting.'],
  ], [['der Untertitel', 'subtitle'], ['die Wartezeit', 'waiting time']],
    ['In welchem Saal läuft „Sommerregen“?', ['Saal 1', 'Saal 2', 'Saal 3'], 0, '„Im Saal eins“.'],
    ['Welche Besonderheit hat die Vorstellung?', ['3D', 'Englische Untertitel', 'Gratis Popcorn'], 1, 'With English subtitles.']],

  ['Friseurtermin verschieben', 'Short call changing a haircut time', 'Kunde · Salon', [
    ['Kunde', 'Mein Bus hat Verspätung — ich schaffe es leider nicht bis vierzehn Uhr.', 'My bus is delayed — sadly I cannot make it by 2 pm.'],
    ['Salon', 'Kein Problem, dann schieben wir Ihren Termin auf vierzehn Uhr dreißig. Passt das?', 'No problem, then we push your appointment to 2:30 pm. Does that work?'],
  ], [['es schaffen', 'to make it in time'], ['schieben auf', 'to push to']],
    ['Warum kommt der Kunde zu spät?', ['Er hat verschlafen', 'Sein Bus hat Verspätung', 'Stau'], 1, 'His bus is delayed.'],
    ['Wann ist der neue Termin?', ['14:15 Uhr', '14:30 Uhr', '15:00 Uhr'], 1, '„auf vierzehn Uhr dreißig“.']],

  ['Handy-Vertrag überprüfen', 'Checking monthly roaming fees', 'Kundin · Shop', [
    ['Kundin', 'Wenn ich im Urlaub in Spanien bin, muss ich dann extra für das Internet bezahlen?', 'When I am on holiday in Spain, do I have to pay extra for internet?'],
    ['Shop', 'Innerhalb der EU nutzen Sie Ihr Datenvolumen ohne Aufpreis. Nur in der Schweiz fallen zusätzliche Gebühren an.', 'Within the EU you use your data allowance without surcharge. Only in Switzerland do extra fees apply.'],
  ], [['der Aufpreis', 'surcharge'], ['das Datenvolumen', 'data allowance']],
    ['Kostet Internet in Spanien extra?', ['Ja, immer', 'Nein, innerhalb der EU nicht', 'Nur abends'], 1, 'No extra charge within the EU.'],
    ['Wo fallen zusätzliche Gebühren an?', ['In Italien', 'In Spanien', 'In der Schweiz'], 2, '„Nur in der Schweiz“.']],

  ['Fahrradtour Wetter & Plan', 'Planning a Saturday bike route', 'Timo · Nora', [
    ['Timo', 'Wollen wir am Samstag am Fluss entlang radeln? Etwa dreißig Kilometer hin und zurück.', 'Shall we cycle along the river on Saturday? Around 30 km round-trip.'],
    ['Nora', 'Gute Idee! Dann machen wir auf der Hälfte eine Pause im Biergarten und essen etwas.', 'Good idea! Then we take a break halfway at the beer garden and eat something.'],
  ], [['entlang radeln', 'to cycle along'], ['auf der Hälfte', 'halfway']],
    ['Wie lang ist die ganze Tour?', ['15 km', '30 km', '50 km'], 1, '„dreißig Kilometer hin und zurück“.'],
    ['Wo wollen sie Pause machen?', ['Am Bahnhof', 'Im Biergarten', 'Im Wald'], 1, 'Halfway „im Biergarten“.']],

  ['Kulturfestival Tipp', 'Local radio tip about a weekend street festival', 'Radio', [
    ['Radio', 'Am Wochenende verwandelt sich die Altstadt in ein buntes Musikfestival. Es gibt drei Bühnen mit Jazz, Pop und klassischer Musik.', 'This weekend the old town turns into a colorful music festival. There are three stages with jazz, pop, and classical music.'],
    ['Radio', 'Der Eintritt ist frei, und für Essen aus fünfzehn Ländern ist gesorgt.', 'Admission is free, and food from 15 countries is provided.'],
  ], [['die Bühne', 'stage'], ['der Eintritt', 'admission']],
    ['Wie viele Bühnen gibt es?', ['Zwei', 'Drei', 'Fünf'], 1, '„drei Bühnen“.'],
    ['Wie viel kostet der Eintritt?', ['Frei (0 €)', '10 €', '15 €'], 0, '„Der Eintritt ist frei“.']],

  ['Bewerbung Rückfrage Sprache', 'Asking a candidate about German level', 'Interviewer · Bewerberin', [
    ['Interviewer', 'Wie schätzen Sie Ihre Deutschkenntnisse ein?', 'How do you rate your German skills?'],
    ['Bewerberin', 'Ich habe letztes Jahr das A2-Zertifikat bestanden und bereite mich gerade auf B1 vor. Am Telefon spreche ich schon sicher.', 'I passed the A2 certificate last year and am preparing for B1 now. On the phone I already speak confidently.'],
  ], [['bestehen', 'to pass'], ['einschätzen', 'to assess']],
    ['Welches Zertifikat hat sie schon?', ['A1', 'A2', 'B2'], 1, 'She passed „das A2-Zertifikat“.'],
    ['Auf welches Niveau bereitet sie sich vor?', ['A2', 'B1', 'C1'], 1, 'Preparing for B1.']],

  ['Hotelbeschwerde Heizung', 'Reporting a cold room at hotel reception', 'Gast · Rezeption', [
    ['Gast', 'In meinem Zimmer dreihundertzwölf funktioniert die Heizung nicht, es ist ziemlich kalt.', 'In my room 312 the heating does not work, it is quite cold.'],
    ['Rezeption', 'Es tut uns sehr leid! Unser Techniker schaut es sofort an, oder Sie bekommen ein größeres Zimmer im vierten Stock.', 'We are very sorry! Our technician will check it immediately, or you get a bigger room on the fourth floor.'],
  ], [['die Heizung', 'heating'], ['ziemlich', 'quite']],
    ['Was ist das Problem in Zimmer 312?', ['Kein Wasser', 'Die Heizung geht nicht', 'Zu laut'], 1, 'The heating is broken.'],
    ['Welche Alternative bietet die Rezeption?', ['Rabatt', 'Ein größeres Zimmer im 4. Stock', 'Gratis Abendessen'], 1, 'A bigger room on the 4th floor.']],

  ['Supermarkt Rabattkarte', 'Cashier explaining a loyalty app', 'Kassiererin · Kunde', [
    ['Kassiererin', 'Haben Sie schon unsere Kundenkarte? Damit sparen Sie jede Woche bei Obst und Gemüse zehn Prozent.', 'Do you already have our loyalty card? With it you save 10% on fruit and vegetables every week.'],
    ['Kunde', 'Klingt praktisch! Kann ich die App einfach gratis herunterladen?', 'Sounds practical! Can I just download the app for free?'],
  ], [['sparen', 'to save'], ['herunterladen', 'to download']],
    ['Worauf spart man mit der Karte?', ['Auf Kleidung', 'Auf Obst und Gemüse', 'Auf Getränke'], 1, 'Fruit and vegetables.'],
    ['Wie viel Prozent Rabatt gibt es?', ['5%', '10%', '20%'], 1, '„zehn Prozent“.']],

  ['Gebrauchtwagen kaufen', 'Asking about mileage on a used car', 'Käufer · Verkäufer', [
    ['Käufer', 'Wie viele Kilometer hat der Wagen schon gefahren und wann war der letzte TÜV?', 'How many kilometers has the car driven and when was the last inspection?'],
    ['Verkäufer', 'Er hat achtzigtausend Kilometer und neuen TÜV seit diesem Monat. Außerdem ist er unfallfrei.', 'It has 80,000 km and a new inspection from this month. It is also accident-free.'],
  ], [['unfallfrei', 'accident-free'], ['der TÜV', 'safety inspection']],
    ['Wie hoch ist der Kilometerstand?', ['50.000 km', '80.000 km', '120.000 km'], 1, '„achtzigtausend Kilometer“.'],
    ['Hatte der Wagen einen Unfall?', ['Ja, einmal', 'Nein, er ist unfallfrei', 'Unbekannt'], 1, '„er ist unfallfrei“.']],

  ['Gartenarbeit Tipp', 'Neighbors talking about watering plants', 'Nachbarin · Nachbar', [
    ['Nachbarin', 'Kannst du nächste Woche meine Balkonpflanzen gießen, während ich in Italien bin?', 'Can you water my balcony plants next week while I am in Italy?'],
    ['Nachbar', 'Natürlich, sehr gern! Soll ich sie jeden Abend gießen?', 'Of course, gladly! Should I water them every evening?'],
    ['Nachbarin', 'Alle zwei Tage reicht völlig aus. Den Schlüssel gebe ich dir morgen.', 'Every two days is completely enough. I will give you the key tomorrow.'],
  ], [['gießen', 'to water'], ['ausreichen', 'to be sufficient']],
    ['Wohin fährt die Nachbarin?', ['Nach Frankreich', 'Nach Italien', 'Nach Spanien'], 1, '„in Italien“.'],
    ['Wie oft soll er gießen?', ['Zweimal täglich', 'Alle zwei Tage', 'Nur einmal'], 1, '„Alle zwei Tage reicht völlig aus“.']],

  ['Bibliothek Computerkurs', 'Notice about free tablet help for seniors', 'Ansage', [
    ['Ansage', 'In der Stadtbibliothek bieten wir freitags von vierzehn bis sechzehn Uhr eine kostenlose Smartphone-Sprechstunde an.', 'At the city library we offer a free smartphone help session Fridays from 2 to 4 pm.'],
    ['Ansage', 'Eine Anmeldung ist nicht nötig — kommen Sie einfach in den Lesesaal!', 'Registration is not required — just come to the reading room!'],
  ], [['die Sprechstunde', 'drop-in help hour'], ['nötig', 'necessary']],
    ['Wann findet das Angebot statt?', ['Dienstags 14–16 Uhr', 'Freitags 14–16 Uhr', 'Samstags 10–12 Uhr'], 1, 'Fridays 14–16 Uhr.'],
    ['Muss man sich vorher anmelden?', ['Ja, online', 'Nein, nicht nötig', 'Ja, telefonisch'], 1, '„Eine Anmeldung ist nicht nötig“.']],

  ['Rechnung prüfen Restaurant', 'Politely pointing out a billing mistake', 'Gast · Kellner', [
    ['Gast', 'Entschuldigung, auf der Rechnung stehen zwei Suppen, aber wir hatten nur eine.', 'Excuse me, on the bill there are two soups, but we only had one.'],
    ['Kellner', 'Oh, das tut mir leid, mein Fehler! Ich ziehe sechs Euro fünfzig sofort ab und bringe eine neue Rechnung.', 'Oh, sorry, my mistake! I deduct 6.50 euros immediately and bring a new bill.'],
  ], [['die Rechnung', 'bill'], ['abziehen', 'to deduct']],
    ['Was war der Fehler auf der Rechnung?', ['Falscher Wein', 'Zwei Suppen statt einer', 'Trinkgeld zu hoch'], 1, 'Two soups listed instead of one.'],
    ['Wie viel wird abgezogen?', ['4,50 €', '6,50 €', '8,50 €'], 1, '„sechs Euro fünfzig“.']],

  ['Wohnung putzen Plan', 'Flatmates splitting weekly chores', 'Mila · Ben', [
    ['Mila', 'Wer putzt diese Woche die Küche und das Bad?', 'Who is cleaning the kitchen and bathroom this week?'],
    ['Ben', 'Ich übernehme die Küche und den Flur. Wenn du das Bad machst, gehe ich noch schnell einkaufen.', 'I will take the kitchen and hallway. If you do the bathroom, I will quickly go shopping too.'],
  ], [['übernehmen', 'to take over'], ['der Flur', 'hallway']],
    ['Was putzt Ben?', ['Bad und Küche', 'Küche und Flur', 'Nur das Bad'], 1, 'Kitchen and hallway.'],
    ['Was macht Ben zusätzlich?', ['Er kocht', 'Er geht einkaufen', 'Er wäscht Wäsche'], 1, 'He also goes shopping.']],

  ['Erinnerung Zahnreinigung', 'Automated call from dentist office', 'Ansage', [
    ['Ansage', 'Hier ist die Praxis Dr. Lang. Wir erinnern Sie an Ihre professionelle Zahnreinigung am Donnerstag um neun Uhr fünfzehn.', 'Here is Dr. Lang’s practice. We remind you of your professional teeth cleaning on Thursday at 9:15 am.'],
    ['Ansage', 'Falls Sie verhindert sind, sagen Sie bitte mindestens vierundzwanzig Stunden vorher ab.', 'If you cannot make it, please cancel at least 24 hours in advance.'],
  ], [['erinnern an', 'to remind of'], ['verhindert sein', 'to be unable to attend']],
    ['Wann ist der Termin?', ['Donnerstag 09:15', 'Freitag 09:15', 'Donnerstag 10:15'], 0, 'Thursday at 9:15 am.'],
    ['Wann muss man spätestens absagen?', ['2 Stunden vorher', '24 Stunden vorher', '1 Woche vorher'], 1, 'At least 24 hours in advance.']],

  ['Reisegepäck verloren', 'Reporting a missing suitcase at the airport', 'Passagier · Schalter', [
    ['Passagier', 'Mein schwarzer Koffer ist nicht auf dem Gepäckband angekommen.', 'My black suitcase did not arrive on the baggage belt.'],
    ['Schalter', 'Geben Sie mir bitte Ihren Gepäckabschnitt und die Hoteladresse. Sobald der Koffer gefunden wird, liefern wir ihn kostenlos dorthin.', 'Give me your baggage tag and hotel address please. As soon as the suitcase is found, we deliver it there free of charge.'],
  ], [['das Gepäckband', 'baggage belt'], ['kostenlos liefern', 'deliver free']],
    ['Was fehlt dem Passagier?', ['Sein Rucksack', 'Sein schwarzer Koffer', 'Sein Pass'], 1, 'His black suitcase.'],
    ['Was passiert, wenn der Koffer gefunden wird?', ['Er muss abholen', 'Er wird gratis ins Hotel geliefert', 'Er zahlt 50 €'], 1, 'Delivered free to his hotel.']],

  ['Geburtstagsparty Absage', 'Friend texting/calling to explain being late', 'Tom (Mailbox)', [
    ['Tom', 'Hey Marie, unser Zug nach Berlin hat dreißig Minuten Verspätung. Wir kommen erst gegen zwanzig Uhr dreißig an.', 'Hey Marie, our train to Berlin is 30 minutes late. We only arrive around 8:30 pm.'],
    ['Tom', 'Fangt bitte ruhig schon ohne uns an — wir bringen Nachtisch mit!', 'Please go ahead and start without us — we are bringing dessert!'],
  ], [['der Nachtisch', 'dessert'], ['gegen', 'around (time)']],
    ['Wann kommt Tom ungefähr an?', ['19:30 Uhr', '20:00 Uhr', '20:30 Uhr'], 2, 'Around „zwanzig Uhr dreißig“.'],
    ['Was bringt er mit?', ['Getränke', 'Nachtisch', 'Salat'], 1, 'He brings dessert.']],

  ['Arbeitszeiten im Sommer', 'Manager announcing flexible summer hours', 'Chef', [
    ['Chef', 'Im Juli und August darf das Team bereits um sieben Uhr beginnen, damit alle früher Feierabend machen können.', 'In July and August the team may start as early as 7 am so everyone can finish work earlier.'],
    ['Chef', 'Die Kernzeit zwischen zehn und fünfzehn Uhr bleibt aber unverändert.', 'Core hours between 10 am and 3 pm stay unchanged, however.'],
  ], [['Feierabend machen', 'finish work'], ['die Kernzeit', 'core hours']],
    ['Ab wann darf man im Sommer anfangen?', ['Ab 6 Uhr', 'Ab 7 Uhr', 'Ab 8 Uhr'], 1, 'As early as 7 am.'],
    ['Wann ist die Kernzeit?', ['9 bis 14 Uhr', '10 bis 15 Uhr', '11 bis 16 Uhr'], 1, 'Core hours: 10–15 Uhr.']],

  ['Bäcker Sonderbestellung', 'Ordering a birthday cake at a bakery', 'Kundin · Bäcker', [
    ['Kundin', 'Ich möchte für Samstag eine Erdbeertorte für zwölf Personen bestellen.', 'I would like to order a strawberry cake for 12 people for Saturday.'],
    ['Bäcker', 'Gern! Mit Schokoladenschrift? Das kostet insgesamt sechsunddreißig Euro, und Sie können sie Samstag ab neun Uhr abholen.', 'Gladly! With chocolate lettering? That costs 36 euros total, and you can pick it up Saturday from 9 am.'],
  ], [['die Erdbeertorte', 'strawberry cake'], ['insgesamt', 'in total']],
    ['Für wie viele Personen ist die Torte?', ['8', '12', '16'], 1, '„für zwölf Personen“.'],
    ['Ab wann ist sie abholbereit?', ['Freitag 16 Uhr', 'Samstag 9 Uhr', 'Sonntag 10 Uhr'], 1, 'Saturday from 9 am.']],

  ['Umweltprojekt in der Schule', 'News snippet about recycling at school', 'Sprecherin', [
    ['Sprecherin', 'Eine Realschule in Freiburg sammelt seit einem Jahr gemeinsam mit Eltern alte Handys zum Recycling.', 'A secondary school in Freiburg has been collecting old phones with parents for recycling for a year.'],
    ['Sprecherin', 'Schon über fünfhundert Geräte wurden abgegeben und fachgerecht verwertet.', 'Already over 500 devices were handed in and properly recycled.'],
  ], [['fachgerecht', 'properly'], ['verwerten', 'to recycle/utilize']],
    ['Was sammelt die Schule?', ['Alte Bücher', 'Alte Handys', 'Plastikflaschen'], 1, 'Old mobile phones.'],
    ['Wie viele Geräte kamen zusammen?', ['Über 100', 'Über 300', 'Über 500'], 2, '„über fünfhundert Geräte“.']],

  ['Nachhilfestunde planen', 'Arranging a math tutoring lesson', 'Lehrer · Schüler', [
    ['Lehrer', 'Nächste Woche ist deine Klassenarbeit. Sollen wir am Dienstag um sechzehn Uhr üben?', 'Next week is your class test. Shall we practice on Tuesday at 4 pm?'],
    ['Schüler', 'Dienstag habe ich Training bis siebzehn Uhr. Geht es auch am Mittwoch um fünfzehn Uhr dreißig?', 'Tuesday I have training until 5 pm. Does Wednesday at 3:30 pm also work?'],
    ['Lehrer', 'Ja, Mittwoch um halb vier passt mir sehr gut!', 'Yes, Wednesday at 3:30 pm suits me very well!'],
  ], [['die Klassenarbeit', 'class exam'], ['das Training', 'sports practice']],
    ['Warum geht Dienstag nicht?', ['Arzttermin', 'Sporttraining bis 17 Uhr', 'Familienfeier'], 1, 'Training until 5 pm.'],
    ['Wann treffen sie sich?', ['Mittwoch 15:30', 'Mittwoch 16:30', 'Donnerstag 15:30'], 0, 'Wednesday at 15:30 (halb vier).']],

  ['Lärmbeschwerde freundlich klären', 'Talking politely to a neighbor about music', 'Nachbar · Mieter', [
    ['Nachbar', 'Entschuldigung, die Musik war gestern Abend nach dreiundzwanzig Uhr ziemlich laut. Ich musste früh aufstehen.', 'Excuse me, the music was quite loud after 11 pm last night. I had to get up early.'],
    ['Mieter', 'Oh, das tut mir wirklich leid! Wir haben einen Geburtstag gefeiert und nicht auf die Uhr geschaut. Nächstes Mal sagen wir vorher Bescheid.', 'Oh, I am really sorry! We celebrated a birthday and did not check the clock. Next time we will notify you beforehand.'],
  ], [['ziemlich laut', 'pretty loud'], ['auf die Uhr schauen', 'check the time']],
    ['Warum war die Musik ein Problem?', ['Sie war kaputt', 'Es war nach 23 Uhr laut', 'Tagsüber verboten'], 1, 'Too loud after 11 pm.'],
    ['Wie reagiert der Mieter?', ['Er wird wütend', 'Er entschuldigt sich freundlich', 'Er zieht aus'], 1, 'He apologizes politely.']],

  ['Online-Kurs Anmeldung', 'Asking about recording access for a webinar', 'Teilnehmerin · Support', [
    ['Teilnehmerin', 'Ich kann am Dienstag nicht live beim Webinar dabei sein. Gibt es eine Aufzeichnung?', 'I cannot attend the webinar live on Tuesday. Is there a recording?'],
    ['Support', 'Ja, alle angemeldeten Personen erhalten am nächsten Tag einen Link. Das Video bleibt dreißig Tage verfügbar.', 'Yes, all registered people receive a link the next day. The video stays available for 30 days.'],
  ], [['die Aufzeichnung', 'recording'], ['verfügbar', 'available']],
    ['Wann kommt der Link zur Aufzeichnung?', ['Sofort danach', 'Am nächsten Tag', 'Nach einer Woche'], 1, '„am nächsten Tag“.'],
    ['Wie lange ist das Video verfügbar?', ['7 Tage', '14 Tage', '30 Tage'], 2, '„dreißig Tage verfügbar“.']],

  ['Sturmwarnung für Bahnfahrt', 'Regional train advisory about strong wind', 'Ansage', [
    ['Ansage', 'Wegen starker Windböen fahren die Regionalzüge heute langsamer als gewohnt. Bitte rechnen Sie mit zehn bis fünfzehn Minuten längeren Fahrzeiten.', 'Due to strong gusts of wind regional trains run slower than usual today. Please expect 10 to 15 minutes longer travel times.'],
  ], [['die Windböe', 'gust of wind'], ['rechnen mit', 'to expect']],
    ['Warum fahren die Züge langsamer?', ['Bauarbeiten', 'Starke Windböen', 'Schnee'], 1, 'Strong wind gusts.'],
    ['Wie viel länger dauert die Fahrt?', ['5 Min.', '10–15 Min.', '45 Min.'], 1, '10 to 15 minutes longer.']],

  ['Wochenende-Trip nach Dresden', 'Recapping a short city break', 'Hannah · Leo', [
    ['Hannah', 'Wir waren zwei Tage in Dresden und haben die Frauenkirche und das Elbufer besichtigt.', 'We spent two days in Dresden and visited the Frauenkirche and Elbe riverfront.'],
    ['Leo', 'Und wie war euer Hotel?', 'And how was your hotel?'],
    ['Hannah', 'Sehr zentral und modern, nur das Frühstück hätte etwas abwechslungsreicher sein können.', 'Very central and modern, only breakfast could have been a bit more varied.'],
  ], [['besichtigen', 'to tour/visit'], ['abwechslungsreich', 'varied']],
    ['Was hat Hannah besonders gefallen?', ['Nur das Essen', 'Lage und Modernität des Hotels', 'Das Parkhaus'], 1, 'Central and modern hotel.'],
    ['Was fand sie verbesserungsfähig?', ['Die Betten', 'Das Frühstück', 'Der Preis'], 1, 'Breakfast could have been more varied.']],
];

export const LISTENING_BANK_A2: ListeningActivity[] = A2_LISTENING_SEEDS.map(
  ([title, situation, speakers, lines, vocab, q1, q2], idx) => {
    const id = `LS-A2-B${String(idx + 1).padStart(2, '0')}`;
    return {
      id,
      level: 'A2',
      title,
      situation,
      speakers,
      scriptLines: lines.map(([speaker, de, en]) => ({ speaker, de, en })),
      vocabNotes: vocab.map(([word, meaning]) => ({ word, meaning })),
      questions: [
        { id: `${id}-Q1`, question: q1[0], options: q1[1], correctIndex: q1[2], explanation: q1[3] },
        { id: `${id}-Q2`, question: q2[0], options: q2[1], correctIndex: q2[2], explanation: q2[3] },
      ],
    };
  }
);
