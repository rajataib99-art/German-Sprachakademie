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

const A1_LISTENING_SEEDS: ListeningTuple[] = [
  ['Im Café bestellen', 'Ordering coffee and cake at a café', 'Kellner · Gast', [
    ['Kellner', 'Guten Tag! Was möchten Sie bestellen?', 'Good day! What would you like to order?'],
    ['Gast', 'Einen Cappuccino und ein Stück Apfelkuchen, bitte.', 'One cappuccino and a piece of apple cake, please.'],
    ['Kellner', 'Gern. Das macht zusammen sieben Euro zwanzig.', 'Gladly. That comes to seven euros twenty altogether.'],
  ], [['bestellen', 'to order'], ['das Stück', 'piece']],
    ['Was bestellt der Gast?', ['Tee und Brot', 'Cappuccino und Apfelkuchen', 'Wasser und Pizza'], 1, 'The guest asks for „Einen Cappuccino und ein Stück Apfelkuchen“.'],
    ['Wie viel kostet alles zusammen?', ['5,20 €', '7,20 €', '9,20 €'], 1, 'The waiter states „sieben Euro zwanzig“.']],

  ['Durchsage im Supermarkt', 'Closing announcement inside a supermarket', 'Ansage', [
    ['Ansage', 'Liebe Kundinnen und Kunden, unser Supermarkt schließt in zehn Minuten um zwanzig Uhr.', 'Dear customers, our supermarket closes in ten minutes at 8 pm.'],
    ['Ansage', 'Bitte kommen Sie zur Kasse. Morgen öffnen wir wieder um sieben Uhr dreißig.', 'Please come to the checkout. Tomorrow we open again at 7:30 am.'],
  ], [['schließen', 'to close'], ['die Kasse', 'checkout']],
    ['Wann schließt der Supermarkt heute?', ['Um 19:00 Uhr', 'Um 20:00 Uhr', 'Um 21:00 Uhr'], 1, 'It closes „um zwanzig Uhr“ (20:00).'],
    ['Wann öffnet er morgen?', ['Um 07:30 Uhr', 'Um 08:00 Uhr', 'Um 08:30 Uhr'], 0, 'It opens „um sieben Uhr dreißig“ (07:30).']],

  ['Nachricht auf der Mailbox: Kino', 'Friend leaving a voicemail about cinema plans', 'Lukas (Mailbox)', [
    ['Lukas', 'Hallo Anna, hier ist Lukas. Der Film heute Abend beginnt schon um neunzehn Uhr fünfzehn, nicht um zwanzig Uhr.', 'Hi Anna, this is Lukas. The movie tonight starts already at 7:15 pm, not 8 pm.'],
    ['Lukas', 'Wir treffen uns um achtzehn Uhr vierzig vor dem Kino. Ruf mich kurz zurück!', 'Let us meet at 6:40 pm in front of the cinema. Call me back briefly!'],
  ], [['beginnen', 'to begin'], ['zurückrufen', 'to call back']],
    ['Wann beginnt der Film?', ['19:15 Uhr', '20:00 Uhr', '18:40 Uhr'], 0, 'Lukas corrects the start time to 19:15 Uhr.'],
    ['Wo treffen sich Anna und Lukas?', ['Im Café', 'Vor dem Kino', 'Am Bahnhof'], 1, 'They meet „vor dem Kino“.']],

  ['Weg zum Bahnhof', 'Asking a passerby for directions to the station', 'Touristin · Passant', [
    ['Touristin', 'Entschuldigung, wie komme ich zum Hauptbahnhof?', 'Excuse me, how do I get to the main station?'],
    ['Passant', 'Gehen Sie hier geradeaus und an der Ampel links. Nach zweihundert Metern sehen Sie den Bahnhof rechts.', 'Go straight ahead here and left at the traffic light. After 200 meters you see the station on the right.'],
  ], [['geradeaus', 'straight ahead'], ['die Ampel', 'traffic light']],
    ['Wo soll die Touristin links abbiegen?', ['Am Marktplatz', 'An der Ampel', 'Hinter der Kirche'], 1, 'He says „an der Ampel links“.'],
    ['Wie weit ist der Bahnhof?', ['Etwa 50 Meter', 'Etwa 200 Meter', 'Etwa 1 Kilometer'], 1, 'He specifies „Nach zweihundert Metern“.']],

  ['In der Bäckerei', 'Buying bread rolls at a bakery', 'Verkäuferin · Kunde', [
    ['Verkäuferin', 'Guten Morgen! Was darf es sein?', 'Good morning! What can I get you?'],
    ['Kunde', 'Vier normale Brötchen und ein kleines Vollkornbrot, bitte.', 'Four regular rolls and a small whole-grain loaf, please.'],
    ['Verkäuferin', 'Das kostet vier Euro fünfzig. Möchten Sie eine Tüte?', 'That costs four euros fifty. Would you like a bag?'],
    ['Kunde', 'Nein danke, ich habe einen Rucksack.', 'No thanks, I have a backpack.'],
  ], [['das Vollkornbrot', 'whole-grain bread'], ['die Tüte', 'bag']],
    ['Wie viele Brötchen kauft der Kunde?', ['Zwei', 'Vier', 'Sechs'], 1, 'He asks for „Vier normale Brötchen“.'],
    ['Warum nimmt er keine Tüte?', ['Sie ist zu teuer', 'Er hat einen Rucksack', 'Er kauft nur ein Brot'], 1, 'He says „ich habe einen Rucksack“.']],

  ['Öffnungszeiten Arztpraxis', 'Recorded greeting at a doctor office', 'Anrufbeantworter', [
    ['Ansage', 'Sie sind verbunden mit der Praxis Dr. Hoffmann. Wir sind Montag bis Freitag von acht bis zwölf Uhr für Sie da.', 'You have reached Dr. Hoffmann’s practice. We are here for you Monday to Friday from 8 am to 12 pm.'],
    ['Ansage', 'Am Dienstag und Donnerstag haben wir zusätzlich von fünfzehn bis achtzehn Uhr geöffnet.', 'On Tuesday and Thursday we are additionally open from 3 pm to 6 pm.'],
  ], [['zusätzlich', 'additionally'], ['geöffnet', 'open']],
    ['An welchen Tagen ist die Praxis auch nachmittags offen?', ['Montag und Mittwoch', 'Dienstag und Donnerstag', 'Nur am Freitag'], 1, 'Afternoon hours are Tuesday and Thursday (15–18 Uhr).'],
    ['Wann öffnet die Praxis morgens?', ['Um 7 Uhr', 'Um 8 Uhr', 'Um 9 Uhr'], 1, 'Morning hours start at 8:00 Uhr.']],

  ['Im Schuhgeschäft', 'Buying shoes in a department store', 'Kunde · Verkäufer', [
    ['Kunde', 'Haben Sie diese schwarzen Schuhe in Größe zweiundvierzig?', 'Do you have these black shoes in size 42?'],
    ['Verkäufer', 'Einen Moment bitte... Ja, hier sind sie! Sie kosten neunundfünfzig Euro neunzig.', 'One moment please... Yes, here they are! They cost 59.90 euros.'],
    ['Kunde', 'Super, ich probiere sie gern an.', 'Great, I will gladly try them on.'],
  ], [['die Größe', 'size'], ['anprobieren', 'to try on']],
    ['Welche Schuhgröße sucht der Kunde?', ['40', '42', '44'], 1, 'He requests „Größe zweiundvierzig“ (42).'],
    ['Wie viel kosten die Schuhe?', ['49,90 €', '59,90 €', '69,90 €'], 1, 'They cost „neunundfünfzig Euro neunzig“.']],

  ['An der Hotelrezeption', 'Checking into a hotel room', 'Rezeption · Gast', [
    ['Rezeption', 'Willkommen im Hotel Sonne! Wie ist Ihr Nachname?', 'Welcome to Hotel Sonne! What is your surname?'],
    ['Gast', 'Mein Name ist Berger, Paul Berger. Ich habe ein Einzelzimmer für zwei Nächte gebucht.', 'My name is Berger, Paul Berger. I booked a single room for two nights.'],
    ['Rezeption', 'Hier ist Ihre Karte für Zimmer dreihundertacht im dritten Stock. Frühstück gibt es von sieben bis zehn Uhr.', 'Here is your key card for room 308 on the third floor. Breakfast is from 7 to 10 am.'],
  ], [['das Einzelzimmer', 'single room'], ['buchen', 'to book']],
    ['Welche Zimmernummer bekommt Herr Berger?', ['208', '308', '318'], 1, 'Room number is „dreihundertacht“ (308).'],
    ['Wann gibt es Frühstück?', ['6 bis 9 Uhr', '7 bis 10 Uhr', '8 bis 11 Uhr'], 1, 'Breakfast is „von sieben bis zehn Uhr“.']],

  ['Telefonnummer notieren', 'Giving a phone number clearly on the phone', 'Kollegin · Kollege', [
    ['Kollegin', 'Wie ist deine neue Handynummer?', 'What is your new mobile number?'],
    ['Kollege', 'Schreib auf: null eins sieben sechs, drei vier zwei, fünf eins acht null.', 'Write down: 0176 342 5180.'],
    ['Kollegin', 'Danke, ich schicke dir gleich eine Nachricht.', 'Thanks, I will send you a message right away.'],
  ], [['aufschreiben', 'to write down'], ['die Nachricht', 'message']],
    ['Wie beginnt die Handynummer?', ['0151', '0162', '0176'], 2, 'The first digits are „null eins sieben sechs“ (0176).'],
    ['Was macht die Kollegin danach?', ['Sie ruft die Polizei', 'Sie schickt eine Nachricht', 'Sie geht nach Hause'], 1, 'She says „ich schicke dir gleich eine Nachricht“.']],

  ['Am Flughafen Gate-Durchsage', 'Boarding call at the airport', 'Ansage', [
    ['Ansage', 'Achtung, letzter Aufruf für den Flug LH 408 nach Wien. Die Passagiere werden gebeten, sofort zum Gate B12 zu gehen.', 'Attention, final call for flight LH 408 to Vienna. Passengers are asked to go immediately to Gate B12.'],
    ['Ansage', 'Das Gate schließt in fünf Minuten.', 'The gate closes in five minutes.'],
  ], [['der Aufruf', 'call / boarding call'], ['sofort', 'immediately']],
    ['Wohin fliegt der Flug LH 408?', ['Nach Zürich', 'Nach Wien', 'Nach Prag'], 1, 'The destination is Wien (Vienna).'],
    ['Zu welchem Gate sollen die Passagiere gehen?', ['A12', 'B12', 'C21'], 1, 'They must go to „Gate B12“.']],

  ['Einkauf auf dem Markt', 'Buying vegetables at an outdoor market', 'Händler · Kundin', [
    ['Kundin', 'Wie viel kostet ein Kilo Tomaten?', 'How much is a kilo of tomatoes?'],
    ['Händler', 'Ein Kilo kostet drei Euro achtzig. Und die Gurken sind heute im Angebot: nur ein Euro zwanzig!', 'One kilo costs 3.80 euros. And the cucumbers are on sale today: only 1.20 euros!'],
    ['Kundin', 'Dann nehme ich ein Kilo Tomaten und zwei Gurken.', 'Then I will take one kilo of tomatoes and two cucumbers.'],
  ], [['die Gurke', 'cucumber'], ['im Angebot', 'on sale']],
    ['Was ist heute im Angebot?', ['Tomaten', 'Gurken', 'Kartoffeln'], 1, '„die Gurken sind heute im Angebot“.'],
    ['Wie viele Gurken kauft die Kundin?', ['Eine', 'Zwei', 'Drei'], 1, 'She takes „zwei Gurken“.']],

  ['Im Deutschkurs: Hausaufgabe', 'Teacher assigning homework at end of class', 'Lehrerin', [
    ['Lehrerin', 'Für morgen machen Sie bitte im Arbeitsbuch die Übungen vier und fünf auf Seite achtundzwanzig.', 'For tomorrow please do exercises 4 and 5 on page 28 in the workbook.'],
    ['Lehrerin', 'Lernen Sie außerdem die neuen Wörter zum Thema „Wohnen“. Morgen beginnen wir um neun Uhr.', 'Also learn the new words on the topic “Living”. Tomorrow we start at 9 am.'],
  ], [['das Arbeitsbuch', 'workbook'], ['außerdem', 'besides / also']],
    ['Auf welcher Seite sind die Übungen?', ['Seite 18', 'Seite 28', 'Seite 38'], 1, '„auf Seite achtundzwanzig“ (28).'],
    ['Wann beginnt der Kurs morgen?', ['Um 8 Uhr', 'Um 9 Uhr', 'Um 10 Uhr'], 1, 'Class starts „um neun Uhr“.']],

  ['Wetterbericht für morgen', 'Simple short radio weather forecast', 'Sprecher', [
    ['Sprecher', 'Und hier das Wetter für morgen: Im Norden regnet es am Vormittag bei elf Grad.', 'And here is tomorrow’s weather: In the north it rains in the morning at 11 degrees.'],
    ['Sprecher', 'Im Süden scheint die Sonne und es wird warm mit zweiundzwanzig Grad.', 'In the south the sun shines and it becomes warm with 22 degrees.'],
  ], [['scheinen', 'to shine'], ['das Grad', 'degree']],
    ['Wie ist das Wetter im Süden?', ['Es schneit', 'Es regnet', 'Die Sonne scheint'], 2, 'In the south „scheint die Sonne“.'],
    ['Wie warm wird es im Norden?', ['11 Grad', '18 Grad', '22 Grad'], 0, 'In the north it is „bei elf Grad“.']],

  ['Bus-Durchsage Pause', 'Driver announcing a rest stop on a tour bus', 'Busfahrer', [
    ['Busfahrer', 'Liebe Fahrgäste, wir machen jetzt eine Pause von dreißig Minuten an dieser Raststätte.', 'Dear passengers, we are taking a 30-minute break at this rest stop now.'],
    ['Busfahrer', 'Es ist jetzt zwölf Uhr. Wir fahren pünktlich um zwölf Uhr dreißig weiter.', 'It is 12:00 now. We continue punctually at 12:30.'],
  ], [['die Raststätte', 'highway rest stop'], ['pünktlich', 'on time']],
    ['Wie lange dauert die Pause?', ['15 Minuten', '30 Minuten', '60 Minuten'], 1, 'A break of „dreißig Minuten“.'],
    ['Wann fährt der Bus weiter?', ['12:15 Uhr', '12:30 Uhr', '13:00 Uhr'], 1, 'Departure is „um zwölf Uhr dreißig“.']],

  ['Name buchstabieren', 'Receptionist taking a caller’s name', 'Mitarbeiter · Gast', [
    ['Mitarbeiter', 'Wie heißen Sie bitte? Können Sie Ihren Nachnamen buchstabieren?', 'What is your name please? Can you spell your last name?'],
    ['Gast', 'Ja, gern: Meyer. Ich buchstabiere: M – E – Y – E – R.', 'Yes, gladly: Meyer. I spell: M-E-Y-E-R.'],
    ['Mitarbeiter', 'Vielen Dank, Herr Meyer!', 'Thank you very much, Mr. Meyer!'],
  ], [['buchstabieren', 'to spell'], ['der Nachname', 'surname']],
    ['Wie schreibt man den Nachnamen?', ['Meier', 'Maier', 'Meyer'], 2, 'Spelled clearly as M-E-Y-E-R.'],
    ['Wie reagiert der Mitarbeiter?', ['Er bittet nochmal', 'Er bedankt sich', 'Er legt auf'], 1, 'He says „Vielen Dank, Herr Meyer!“.']],

  ['In der Apotheke', 'Buying medicine for a headache', 'Apotheker · Kundin', [
    ['Kundin', 'Guten Tag, ich habe starke Kopfschmerzen. Was können Sie mir geben?', 'Good day, I have a bad headache. What can you give me?'],
    ['Apotheker', 'Diese Tabletten helfen gut. Nehmen Sie eine Tablette mit viel Wasser, maximal drei am Tag.', 'These tablets help well. Take one tablet with plenty of water, maximum three per day.'],
  ], [['Kopfschmerzen', 'headache'], ['maximal', 'at most']],
    ['Was hat die Kundin?', ['Zahnschmerzen', 'Kopfschmerzen', 'Bauchschmerzen'], 1, 'She mentions „starke Kopfschmerzen“.'],
    ['Wie viele Tabletten darf sie pro Tag nehmen?', ['Maximal eine', 'Maximal zwei', 'Maximal drei'], 2, 'The pharmacist says „maximal drei am Tag“.']],

  ['Freizeit und Sport', 'Two coworkers talking about hobbies', 'Mia · David', [
    ['Mia', 'Was machst du gern am Wochenende, David?', 'What do you like to do on the weekend, David?'],
    ['David', 'Ich spiele jeden Samstag Fußball und am Sonntag schwimme ich im Hallenbad.', 'I play football every Saturday and on Sunday I swim in the indoor pool.'],
    ['Mia', 'Toll! Ich gehe lieber spazieren oder lese ein Buch.', 'Great! I prefer going for a walk or reading a book.'],
  ], [['das Hallenbad', 'indoor pool'], ['lieber', 'rather / prefer']],
    ['Wann spielt David Fußball?', ['Jeden Freitag', 'Jeden Samstag', 'Jeden Sonntag'], 1, 'David plays „jeden Samstag Fußball“.'],
    ['Was macht Mia gern?', ['Schwimmen', 'Spazieren gehen und lesen', 'Tennis spielen'], 1, 'Mia says „spazieren oder lese ein Buch“.']],

  ['Am Fahrkartenautomat / Schalter', 'Buying a train ticket to Hamburg', 'Reisender · Schalter', [
    ['Reisender', 'Eine Fahrkarte nach Hamburg, bitte. Einfach oder hin und zurück?', 'A ticket to Hamburg, please. One-way or round-trip?'],
    ['Schalter', 'Hin und zurück kostet achtundvierzig Euro. Der nächste Zug fährt um zehn Uhr zwanzig auf Gleis drei.', 'Round-trip costs 48 euros. The next train leaves at 10:20 on platform 3.'],
  ], [['einfach', 'one-way'], ['hin und zurück', 'round-trip']],
    ['Wie viel kostet die Hin- und Rückfahrt?', ['24 Euro', '48 Euro', '58 Euro'], 1, '„achtundvierzig Euro“ (48 €).'],
    ['Von welchem Gleis fährt der Zug?', ['Gleis 2', 'Gleis 3', 'Gleis 8'], 1, 'It departs „auf Gleis drei“.']],

  ['Auf dem Postamt', 'Sending a package abroad', 'Kundin · Mitarbeiter', [
    ['Kundin', 'Ich möchte dieses Paket nach Italien schicken. Wie viel kostet das?', 'I would like to send this parcel to Italy. How much is that?'],
    ['Mitarbeiter', 'Das Paket wiegt zwei Kilo. Das kostet zwölf Euro neunzig und dauert drei bis vier Tage.', 'The parcel weighs 2 kg. That costs 12.90 euros and takes 3 to 4 days.'],
  ], [['das Paket', 'parcel'], ['wiegen', 'to weigh']],
    ['Wie schwer ist das Paket?', ['Ein Kilo', 'Zwei Kilo', 'Fünf Kilo'], 1, 'It weighs „zwei Kilo“.'],
    ['Wie lange dauert die Lieferung?', ['1 Tag', '3 bis 4 Tage', '2 Wochen'], 1, 'Delivery takes „drei bis vier Tage“.']],

  ['Tischreservierung', 'Short call to reserve a restaurant table', 'Restaurant · Gast', [
    ['Restaurant', 'Ristorante Bella, guten Abend!', 'Ristorante Bella, good evening!'],
    ['Gast', 'Guten Abend, ich möchte für heute Abend um zwanzig Uhr einen Tisch für vier Personen reservieren. Auf den Namen Weber.', 'Good evening, I would like to reserve a table for four for tonight at 8 pm under the name Weber.'],
    ['Restaurant', 'Sehr gern, Herr Weber! Bis heute Abend!', 'Very gladly, Mr. Weber! See you tonight!'],
  ], [['reservieren', 'to reserve'], ['auf den Namen', 'under the name']],
    ['Für wie viele Personen ist der Tisch?', ['Zwei', 'Vier', 'Sechs'], 1, '„einen Tisch für vier Personen“.'],
    ['Um wie viel Uhr?', ['19:00 Uhr', '20:00 Uhr', '21:00 Uhr'], 1, 'Reserved for „zwanzig Uhr“ (20:00).']],

  ['Wohnungssuche Telefonat', 'Quick question about a rented flat', 'Mieterin · Vermieter', [
    ['Mieterin', 'Guten Tag, ich rufe wegen der Wohnung in der Parkstraße an. Wie hoch ist die Miete?', 'Good day, I am calling about the apartment on Parkstraße. How high is the rent?'],
    ['Vermieter', 'Die Warmmiete beträgt sechshundertfünfzig Euro. Die Wohnung hat zwei Zimmer und einen kleinen Balkon.', 'Warm rent is 650 euros. The apartment has two rooms and a small balcony.'],
  ], [['die Warmmiete', 'rent incl. utilities'], ['der Balkon', 'balcony']],
    ['Wie hoch ist die Warmmiete?', ['560 €', '650 €', '750 €'], 1, '„sechshundertfünfzig Euro“ (650 €).'],
    ['Wie viele Zimmer hat die Wohnung?', ['Ein Zimmer', 'Zwei Zimmer', 'Drei Zimmer'], 1, 'It has „zwei Zimmer“.']],

  ['Nach der Uhrzeit fragen', 'Two strangers checking the time', 'Mann · Frau', [
    ['Mann', 'Entschuldigung, wie spät ist es bitte?', 'Excuse me, what time is it please?'],
    ['Frau', 'Es ist gleich Viertel nach drei — also fünfzehn Uhr vierzehn.', 'It is almost quarter past three — so 3:14 pm.'],
    ['Mann', 'Oh, dann fährt mein Bus in sechs Minuten! Vielen Dank!', 'Oh, then my bus leaves in six minutes! Thank you!'],
  ], [['Viertel nach', 'quarter past'], ['gleich', 'shortly / almost']],
    ['Wie spät ist es?', ['15:14 Uhr', '15:30 Uhr', '15:45 Uhr'], 0, 'She says „fünfzehn Uhr vierzehn“.'],
    ['Wann fährt der Bus des Mannes?', ['Um 15:20 Uhr', 'Um 15:30 Uhr', 'Um 16:00 Uhr'], 0, '15:14 + 6 minutes = 15:20 Uhr.']],

  ['Einladung zum Abendessen', 'Voicemail inviting a neighbor', 'Sarah (Mailbox)', [
    ['Sarah', 'Hallo Ben, hier ist Sarah aus dem zweiten Stock. Hast du am Freitagabend Zeit?', 'Hi Ben, this is Sarah from the second floor. Do you have time Friday evening?'],
    ['Sarah', 'Ich koche Lasagne um neunzehn Uhr. Bring vielleicht eine Flasche Apfelsaft mit!', 'I am cooking lasagna at 7 pm. Maybe bring a bottle of apple juice!'],
  ], [['der Stock', 'floor'], ['mitbringen', 'to bring along']],
    ['In welchem Stock wohnt Sarah?', ['Im ersten Stock', 'Im zweiten Stock', 'Im dritten Stock'], 1, 'She lives „aus dem zweiten Stock“.'],
    ['Was soll Ben mitbringen?', ['Wein', 'Salat', 'Apfelsaft'], 2, 'She asks for „eine Flasche Apfelsaft“.']],

  ['Bibliothek Ausleihe', 'Borrowing books at the front desk', 'Bibliothekarin · Student', [
    ['Student', 'Kann ich diese drei Bücher ausleihen?', 'Can I borrow these three books?'],
    ['Bibliothekarin', 'Ja, natürlich. Bitte geben Sie die Bücher in vier Wochen zurück — also am achten Mai.', 'Yes, of course. Please return the books in four weeks — so on May 8th.'],
  ], [['ausleihen', 'to borrow'], ['zurückgeben', 'to return']],
    ['Wie viele Bücher leiht der Student aus?', ['Zwei', 'Drei', 'Vier'], 1, 'He borrows „drei Bücher“.'],
    ['Wann muss er sie zurückgeben?', ['Am 8. April', 'Am 8. Mai', 'Am 18. Mai'], 1, 'Due date is „am achten Mai“.']],

  ['Im Kleidungsladen', 'Looking for a jacket in a store', 'Kundin · Verkäuferin', [
    ['Kundin', 'Ich suche eine blaue Jacke für den Herbst.', 'I am looking for a blue jacket for autumn.'],
    ['Verkäuferin', 'Die blauen Jacken hängen hinten links neben den Umkleidekabinen. Alle kosten heute neununddreißig Euro.', 'The blue jackets hang at the back left next to the fitting rooms. All cost 39 euros today.'],
  ], [['die Umkleidekabine', 'fitting room'], ['hängen', 'to hang']],
    ['Wo hängen die blauen Jacken?', ['Am Eingang', 'Hinten links neben den Kabinen', 'Im zweiten Stock'], 1, 'They are „hinten links neben den Umkleidekabinen“.'],
    ['Was kostet eine Jacke heute?', ['29 €', '39 €', '49 €'], 1, '„neununddreißig Euro“.']],

  ['Krankmeldung bei der Arbeit', 'Calling in sick at the office', 'Büro · Herr Kemal', [
    ['Büro', 'Firma Meier, guten Morgen!', 'Meier Company, good morning!'],
    ['Herr Kemal', 'Guten Morgen, hier spricht Kemal. Ich bin leider krank und habe Fieber. Ich kann heute und morgen nicht kommen.', 'Good morning, Kemal speaking. Unfortunately I am sick and have a fever. I cannot come today or tomorrow.'],
    ['Büro', 'Gute Besserung! Schicken Sie uns bitte ein Attest vom Arzt.', 'Get well soon! Please send us a doctor’s note.'],
  ], [['das Fieber', 'fever'], ['das Attest', 'doctor’s note']],
    ['Wie lange fehlt Herr Kemal?', ['Nur heute', 'Heute und morgen', 'Die ganze Woche'], 1, 'He cannot come „heute und morgen“.'],
    ['Was soll er schicken?', ['Eine Rechnung', 'Ein Attest vom Arzt', 'Einen Brief an den Chef'], 1, 'The office asks for „ein Attest vom Arzt“.']],

  ['Taxifahrt zum Zentrum', 'Taking a taxi to the city center', 'Fahrgast · Fahrer', [
    ['Fahrgast', 'Zum Rathausplatz, bitte! Wie lange dauert die Fahrt?', 'To Rathausplatz, please! How long does the ride take?'],
    ['Fahrer', 'Ohne Stau ungefähr zwölf Minuten. Das kostet etwa sechzehn Euro.', 'Without traffic around 12 minutes. That costs about 16 euros.'],
  ], [['der Stau', 'traffic jam'], ['ungefähr', 'approximately']],
    ['Wohin fährt der Fahrgast?', ['Zum Flughafen', 'Zum Rathausplatz', 'Zum Stadion'], 1, 'Destination: „Zum Rathausplatz“.'],
    ['Wie lange dauert die Fahrt ohne Stau?', ['12 Minuten', '20 Minuten', '30 Minuten'], 0, 'Approximately „zwölf Minuten“.']],

  ['Frühstück im Familienalltag', 'Family deciding on breakfast', 'Mutter · Kind', [
    ['Mutter', 'Was möchtest du heute frühstücken — Müsli oder Brot mit Marmelade?', 'What would you like for breakfast — cereal or bread with jam?'],
    ['Kind', 'Müsli mit Banane und Milch, bitte! Und ein Glas Orangensaft.', 'Cereal with banana and milk, please! And a glass of orange juice.'],
  ], [['frühstücken', 'to eat breakfast'], ['die Marmelade', 'jam']],
    ['Was isst das Kind zum Frühstück?', ['Brot mit Käse', 'Müsli mit Banane und Milch', 'Eier und Speck'], 1, 'The child picks „Müsli mit Banane und Milch“.'],
    ['Was möchte es trinken?', ['Tee', 'Kakao', 'Orangensaft'], 2, '„ein Glas Orangensaft“.']],

  ['Zugziel Kontrolle', 'Conductor checking a ticket on a regional train', 'Schaffner · Reisende', [
    ['Schaffner', 'Die Fahrkarten, bitte!', 'Tickets, please!'],
    ['Reisende', 'Hier ist mein Ticket nach Köln. Muss ich umsteigen?', 'Here is my ticket to Cologne. Do I have to change trains?'],
    ['Schaffner', 'Nein, dieser Zug fährt direkt nach Köln. Ankunft ist um vierzehn Uhr acht.', 'No, this train goes directly to Cologne. Arrival is at 2:08 pm.'],
  ], [['umsteigen', 'to transfer/change'], ['die Ankunft', 'arrival']],
    ['Muss die Reisende umsteigen?', ['Ja, einmal', 'Ja, zweimal', 'Nein, direkter Zug'], 2, 'The conductor says „dieser Zug fährt direkt nach Köln“.'],
    ['Wann kommt der Zug in Köln an?', ['14:08 Uhr', '14:18 Uhr', '14:40 Uhr'], 0, 'Arrival is „um vierzehn Uhr acht“.']],

  ['Sportkurs im Fitnessstudio', 'Asking about yoga classes at a gym', 'Trainerin · Mitglied', [
    ['Mitglied', 'Wann gibt es hier einen Yoga-Kurs für Anfänger?', 'When is there a yoga class for beginners here?'],
    ['Trainerin', 'Immer mittwochs um achtzehn Uhr dreißig in Raum B. Eine Probestunde ist kostenlos.', 'Always on Wednesdays at 6:30 pm in Room B. A trial lesson is free.'],
  ], [['der Anfänger', 'beginner'], ['die Probestunde', 'trial lesson']],
    ['Wann ist der Anfänger-Kurs?', ['Montags um 18:00', 'Mittwochs um 18:30', 'Freitags um 19:00'], 1, '„mittwochs um achtzehn Uhr dreißig“.'],
    ['Was kostet die erste Stunde?', ['Nichts (kostenlos)', '10 Euro', '15 Euro'], 0, 'The trial lesson is „kostenlos“.']],

  ['Im Restaurant bezahlen', 'Asking for the bill after dinner', 'Gast · Kellnerin', [
    ['Gast', 'Entschuldigung, wir möchten bitte zahlen!', 'Excuse me, we would like to pay please!'],
    ['Kellnerin', 'Zusammen oder getrennt?', 'Together or separately?'],
    ['Gast', 'Zusammen, bitte. Kann ich mit Karte bezahlen?', 'Together, please. Can I pay by card?'],
    ['Kellnerin', 'Ja, selbstverständlich! Das macht vierunddreißig Euro.', 'Yes, of course! That is 34 euros.'],
  ], [['getrennt', 'separately'], ['mit Karte', 'by card']],
    ['Wie möchten die Gäste zahlen?', ['Getrennt in bar', 'Zusammen mit Karte', 'Gar nicht heute'], 1, '„Zusammen, bitte. Kann ich mit Karte bezahlen?“'],
    ['Wie hoch ist die Rechnung?', ['24 €', '34 €', '43 €'], 1, 'Total is „vierunddreißig Euro“.']],

  ['Durchsage im Kaufhaus', 'Lost child announcement in a mall', 'Ansage', [
    ['Ansage', 'Eine Durchsage für die Eltern des kleinen Tim, fünf Jahre alt. Tim wartet an der Information im Erdgeschoss.', 'An announcement for the parents of little Tim, 5 years old. Tim is waiting at the info desk on the ground floor.'],
    ['Ansage', 'Bitte holen Sie Ihren Sohn dort ab.', 'Please pick up your son there.'],
  ], [['das Erdgeschoss', 'ground floor'], ['abholen', 'to pick up']],
    ['Wie alt ist Tim?', ['3 Jahre', '5 Jahre', '7 Jahre'], 1, 'Tim is „fünf Jahre alt“.'],
    ['Wo wartet Tim?', ['An der Information im Erdgeschoss', 'Vor dem Supermarkt', 'Im dritten Stock'], 0, 'He waits „an der Information im Erdgeschoss“.']],

  ['Wohnzimmer möblieren', 'Couple discussing a new sofa', 'Julia · Tom', [
    ['Julia', 'Wie findest du dieses graue Sofa?', 'What do you think of this grey sofa?'],
    ['Tom', 'Sehr schön und bequem! Aber ist es nicht zu teuer — achthundertneunzig Euro?', 'Very nice and comfortable! But is it not too expensive — 890 euros?'],
    ['Julia', 'Nein, heute gibt es zwanzig Prozent Rabatt. Dann passt es super.', 'No, today there is a 20% discount. Then it fits great.'],
  ], [['bequem', 'comfortable'], ['der Rabatt', 'discount']],
    ['Welche Farbe hat das Sofa?', ['Blau', 'Grau', 'Braun'], 1, 'It is „dieses graue Sofa“.'],
    ['Wie hoch ist der Rabatt heute?', ['10 Prozent', '20 Prozent', '30 Prozent'], 1, 'There is „zwanzig Prozent Rabatt“.']],

  ['Nachbarn und Paket', 'Neighbor saying a parcel arrived', 'Nachbar (Mailbox)', [
    ['Nachbar', 'Hallo, hier ist Herr Braun aus Wohnung vier. Ich habe heute ein Paket für Sie angenommen.', 'Hello, this is Mr. Braun from apartment 4. I accepted a parcel for you today.'],
    ['Nachbar', 'Ich bin ab siebzehn Uhr zu Hause. Klingeln Sie einfach!', 'I am home from 5 pm onwards. Just ring the bell!'],
  ], [['annehmen', 'to accept'], ['klingeln', 'to ring the doorbell']],
    ['In welcher Wohnung wohnt Herr Braun?', ['Wohnung 2', 'Wohnung 4', 'Wohnung 14'], 1, '„aus Wohnung vier“.'],
    ['Ab wann ist er zu Hause?', ['Ab 15 Uhr', 'Ab 17 Uhr', 'Ab 19 Uhr'], 1, '„ab siebzehn Uhr“.']],

  ['Geburtstagsgeschenk kaufen', 'Deciding on a gift for a sister', 'Bruder · Schwester', [
    ['Bruder', 'Was schenken wir Mama zum Geburtstag?', 'What should we give Mom for her birthday?'],
    ['Schwester', 'Sie liest gern Krimis. Wie wäre es mit einem neuen Buch und roten Rosen?', 'She likes reading crime novels. How about a new book and red roses?'],
    ['Bruder', 'Super Idee! Ich kaufe die Blumen und du das Buch.', 'Great idea! I buy the flowers and you the book.'],
  ], [['schenken', 'to gift'], ['der Krimi', 'crime novel']],
    ['Was liest Mama gern?', ['Reisebücher', 'Krimis', 'Zeitungen'], 1, '„Sie liest gern Krimis“.'],
    ['Was kauft der Bruder?', ['Das Buch', 'Die Blumen', 'Den Kuchen'], 1, 'He says „Ich kaufe die Blumen“.']],

  ['Fahrradladen Reparatur', 'Leaving a bike for repair', 'Kunde · Mechaniker', [
    ['Kunde', 'Mein Hinterreifen hat keine Luft mehr. Können Sie das heute reparieren?', 'My rear tire has no air left. Can you repair it today?'],
    ['Mechaniker', 'Kein Problem, um sechzehn Uhr dreißig ist das Fahrrad fertig. Das kostet fünfzehn Euro.', 'No problem, at 4:30 pm the bike is ready. That costs 15 euros.'],
  ], [['der Reifen', 'tire'], ['fertig', 'ready / finished']],
    ['Was ist kaputt am Fahrrad?', ['Die Lampe', 'Der Hinterreifen', 'Der Sattel'], 1, '„Mein Hinterreifen hat keine Luft mehr“.'],
    ['Wann kann er es abholen?', ['Um 15:30 Uhr', 'Um 16:30 Uhr', 'Morgen früh'], 1, 'Ready at „sechzehn Uhr dreißig“.']],

  ['Tagesablauf erzählen', 'Student explaining a weekday routine', 'Studentin', [
    ['Studentin', 'Ich stehe um sechs Uhr dreißig auf und dusche. Um acht Uhr beginne ich in der Universität.', 'I get up at 6:30 and shower. At 8 am I start at the university.'],
    ['Studentin', 'Abends koche ich um neunzehn Uhr und gehe um dreiundzwanzig Uhr schlafen.', 'In the evening I cook at 7 pm and go to sleep at 11 pm.'],
  ], [['aufstehen', 'to get up'], ['schlafen gehen', 'to go to sleep']],
    ['Wann steht sie auf?', ['06:30 Uhr', '07:30 Uhr', '08:00 Uhr'], 0, 'She gets up „um sechs Uhr dreißig“.'],
    ['Wann geht sie schlafen?', ['22:00 Uhr', '23:00 Uhr', '24:00 Uhr'], 1, 'Bedtime is „um dreiundzwanzig Uhr“.']],

  ['Auf der Bank Konto eröffnen', 'Asking about opening a bank account', 'Kunde · Beraterin', [
    ['Kunde', 'Ich möchte ein Girokonto eröffnen. Was brauche ich dafür?', 'I would like to open a checking account. What do I need for that?'],
    ['Beraterin', 'Bitte bringen Sie Ihren Reisepass und die Meldebescheinigung mit. Ein Termin ist am Donnerstag um elf Uhr frei.', 'Please bring your passport and registration certificate. An appointment is free on Thursday at 11 am.'],
  ], [['das Girokonto', 'checking account'], ['der Reisepass', 'passport']],
    ['Was muss der Kunde mitbringen?', ['Nur Geld', 'Reisepass und Meldebescheinigung', 'Einen Arbeitsvertrag'], 1, 'Passport + registration certificate.'],
    ['Wann ist ein Termin frei?', ['Donnerstag 11 Uhr', 'Freitag 10 Uhr', 'Montag 9 Uhr'], 0, '„am Donnerstag um elf Uhr“.']],

  ['Im Schwimmbad Eintritt', 'Paying admission at a public pool', 'Kasse · Besucher', [
    ['Besucher', 'Eine Tageskarte für Erwachsene, bitte.', 'One day ticket for adults, please.'],
    ['Kasse', 'Das kostet sechs Euro fünfzig. Die Schließfächer finden Sie gleich hinter der Tür rechts.', 'That costs 6.50 euros. You find the lockers right behind the door on the right.'],
  ], [['die Tageskarte', 'day ticket'], ['das Schließfach', 'locker']],
    ['Wie viel kostet die Tageskarte?', ['4,50 €', '6,50 €', '8,50 €'], 1, '„sechs Euro fünfzig“.'],
    ['Wo sind die Schließfächer?', ['Im Keller', 'Hinter der Tür rechts', 'Am Ausgang links'], 1, '„gleich hinter der Tür rechts“.']],

  ['Geburtstag und Datum', 'Asking when a friend’s birthday is', 'Tim · Lena', [
    ['Tim', 'Wann hast du eigentlich Geburtstag, Lena?', 'When is your birthday actually, Lena?'],
    ['Lena', 'Am vierzehnten Oktober. Und du?', 'On October 14th. And you?'],
    ['Tim', 'Mein Geburtstag ist schon am dritten März!', 'My birthday is already on March 3rd!'],
  ], [['eigentlich', 'actually'], ['der Oktober', 'October']],
    ['Wann hat Lena Geburtstag?', ['Am 4. Oktober', 'Am 14. Oktober', 'Am 24. Oktober'], 1, '„Am vierzehnten Oktober“.'],
    ['In welchem Monat hat Tim Geburtstag?', ['Februar', 'März', 'April'], 1, '„am dritten März“.']],

  ['Parkhaus Durchsage', 'Reminder inside a parking garage', 'Ansage', [
    ['Ansage', 'Bitte denken Sie daran: Das Parkticket muss vor dem Ausfahren am Automaten bezahlt werden.', 'Please remember: The parking ticket must be paid at the machine before driving out.'],
    ['Ansage', 'Die ersten dreißig Minuten sind kostenlos. Danach kostet jede Stunde zwei Euro.', 'The first 30 minutes are free. After that every hour costs 2 euros.'],
  ], [['ausfahren', 'to drive out'], ['kostenlos', 'free']],
    ['Wie lange darf man kostenlos parken?', ['15 Minuten', '30 Minuten', '60 Minuten'], 1, '„Die ersten dreißig Minuten sind kostenlos“.'],
    ['Was kostet eine Stunde danach?', ['1 Euro', '2 Euro', '3 Euro'], 1, 'Every hour costs „zwei Euro“.']],

  ['Deutsch lernen Tipps', 'Classmates comparing how they study', 'Ali · Marta', [
    ['Ali', 'Wie lernst du neue Wörter, Marta?', 'How do you learn new words, Marta?'],
    ['Marta', 'Ich schreibe jeden Tag zehn Wörter auf Karten mit Artikel. Morgens im Bus wiederhole ich sie.', 'I write ten words with articles on cards every day. In the morning on the bus I review them.'],
  ], [['wiederholen', 'to review'], ['der Artikel', 'article']],
    ['Wie viele Wörter schreibt Marta pro Tag?', ['Fünf', 'Zehn', 'Zwanzig'], 1, 'She writes „zehn Wörter“.'],
    ['Wo wiederholt sie die Karten?', ['Im Park', 'Morgens im Bus', 'Abends im Bett'], 1, 'She reviews them „Morgens im Bus“.']],

  ['Tierarzttermin', 'Calling a vet for a cat checkup', 'Praxis · Frau Berg', [
    ['Praxis', 'Tierarztpraxis Müller, guten Tag!', 'Müller vet practice, good day!'],
    ['Frau Berg', 'Hallo, meine Katze frisst heute nicht. Kann ich heute Nachmittag kommen?', 'Hello, my cat is not eating today. Can I come this afternoon?'],
    ['Praxis', 'Kommen Sie bitte um sechzehn Uhr vorbei. Bringen Sie den Impfpass mit.', 'Please drop by at 4 pm. Bring the vaccination card along.'],
  ], [['fressen', 'to eat (animals)'], ['der Impfpass', 'vaccination record']],
    ['Welches Tier hat Frau Berg?', ['Einen Hund', 'Eine Katze', 'Einen Vogel'], 1, 'She says „meine Katze“.'],
    ['Was soll sie mitbringen?', ['Den Impfpass', 'Ein Foto', 'Futter'], 0, '„Bringen Sie den Impfpass mit“.']],

  ['Wäscherei Abholung', 'Picking up dry cleaning', 'Mitarbeiter · Kunde', [
    ['Kunde', 'Guten Tag, ich möchte meinen blauen Anzug abholen. Die Nummer ist siebenundvierzig.', 'Good day, I would like to pick up my blue suit. The number is 47.'],
    ['Mitarbeiter', 'Hier ist Ihr Anzug! Die Reinigung kostet vierzehn Euro fünfzig.', 'Here is your suit! The dry cleaning costs 14.50 euros.'],
  ], [['der Anzug', 'suit'], ['die Reinigung', 'dry cleaning']],
    ['Welche Farbe hat der Anzug?', ['Schwarz', 'Grau', 'Blau'], 2, '„meinen blauen Anzug“.'],
    ['Wie viel kostet die Reinigung?', ['14,50 €', '15,40 €', '24,50 €'], 0, '„vierzehn Euro fünfzig“.']],

  ['Im Zug Bistro', 'Buying a snack on an ICE train', 'Kellner · Reisende', [
    ['Kellner', 'Hallo im Bordbistro! Was darf es sein?', 'Hello in the board bistro! What can I get you?'],
    ['Reisende', 'Ein Mineralwasser und eine Brezel, bitte.', 'One mineral water and a pretzel, please.'],
    ['Kellner', 'Das macht fünf Euro zehn. Wir sind gleich in Stuttgart.', 'That is 5.10 euros. We will be in Stuttgart shortly.'],
  ], [['die Brezel', 'pretzel'], ['gleich', 'shortly']],
    ['Was kauft die Reisende?', ['Kaffee und Kuchen', 'Mineralwasser und Brezel', 'Saft und Suppe'], 1, '„Ein Mineralwasser und eine Brezel“.'],
    ['Wo kommt der Zug gleich an?', ['In München', 'In Stuttgart', 'In Berlin'], 1, '„Wir sind gleich in Stuttgart“.']],

  ['Hausordnung Erinnerung', 'Simple building notice read aloud', 'Hausmeister', [
    ['Hausmeister', 'Bitte schließen Sie ab zweiundzwanzig Uhr die Haustür ab. Fahrräder gehören in den Fahrradkeller, nicht in den Flur.', 'Please lock the front door from 10 pm onwards. Bicycles belong in the bike cellar, not in the hallway.'],
  ], [['abschließen', 'to lock'], ['der Flur', 'hallway']],
    ['Ab wann muss die Haustür abgeschlossen werden?', ['Ab 20 Uhr', 'Ab 21 Uhr', 'Ab 22 Uhr'], 2, '„ab zweiundzwanzig Uhr“ (22:00).'],
    ['Wo sollen die Fahrräder stehen?', ['Im Flur', 'Im Fahrradkeller', 'Auf dem Balkon'], 1, '„in den Fahrradkeller“.']],

  ['Sommerurlaub Gespräch', 'Friends talking about summer plans', 'Jan · Sophie', [
    ['Jan', 'Wohin fährst du im Juli?', 'Where are you going in July?'],
    ['Sophie', 'Ich fahre zwei Wochen nach Spanien ans Meer. Ich will viel schwimmen und mich ausruhen!', 'I am going to Spain by the sea for two weeks. I want to swim a lot and rest!'],
  ], [['ans Meer', 'to the sea'], ['sich ausruhen', 'to rest']],
    ['Wann fährt Sophie in Urlaub?', ['Im Juni', 'Im Juli', 'Im August'], 1, '„im Juli“.'],
    ['Wie lange bleibt sie in Spanien?', ['Eine Woche', 'Zwei Wochen', 'Drei Wochen'], 1, '„zwei Wochen“.']],

  ['Familienfoto beschreiben', 'Describing siblings and parents', 'Karim', [
    ['Karim', 'Das ist meine Familie. Meine Mutter ist Lehrerin und mein Vater ist Arzt. Ich habe eine Schwester und zwei Brüder.', 'This is my family. My mother is a teacher and my father is a doctor. I have one sister and two brothers.'],
    ['Karim', 'Meine Schwester wohnt in Berlin und studiert Musik.', 'My sister lives in Berlin and studies music.'],
  ], [['studieren', 'to study at university'], ['der Bruder', 'brother']],
    ['Was ist Karims Vater von Beruf?', ['Lehrer', 'Arzt', 'Ingenieur'], 1, '„mein Vater ist Arzt“.'],
    ['Wo wohnt Karims Schwester?', ['In Köln', 'In Berlin', 'In Hamburg'], 1, '„Meine Schwester wohnt in Berlin“.']],

  ['Abschied am Freitag', 'Wishing coworkers a nice weekend', 'Kollegin · Kollege', [
    ['Kollegin', 'Schönes Wochenende, Thomas! Was machst du morgen?', 'Have a nice weekend, Thomas! What are you doing tomorrow?'],
    ['Kollege', 'Danke, dir auch! Morgen besuche ich meine Eltern in Nürnberg. Am Montag bin ich wieder um acht Uhr hier.', 'Thanks, you too! Tomorrow I visit my parents in Nuremberg. On Monday I am back here at 8 am.'],
  ], [['besuchen', 'to visit'], ['das Wochenende', 'weekend']],
    ['Wen besucht Thomas morgen?', ['Seinen Chef', 'Seine Eltern', 'Einen Freund'], 1, '„meine Eltern in Nürnberg“.'],
    ['Wann ist er am Montag wieder da?', ['Um 8 Uhr', 'Um 9 Uhr', 'Um 10 Uhr'], 0, '„am Montag bin ich wieder um acht Uhr hier“.']],
];

export const LISTENING_BANK_A1: ListeningActivity[] = A1_LISTENING_SEEDS.map(
  ([title, situation, speakers, lines, vocab, q1, q2], idx) => {
    const id = `LS-A1-B${String(idx + 1).padStart(2, '0')}`;
    return {
      id,
      level: 'A1',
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
