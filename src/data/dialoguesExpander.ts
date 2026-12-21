import { DialogueItem, Level } from '../types/academy';

interface ScenarioDef {
  key: string;
  title: string;
  level: Level;
  roleA: string;
  roleB: string;
  situation: string;
  greetingA: string;
  greetingAEn: string;
  items: [string, string, string, string][]; // [itemDe, itemEn, price, extraNote]
  askTemplate: (item: string) => [string, string];
  replyTemplate: (item: string, price: string, note: string) => [string, string];
  closeB: string;
  closeBEn: string;
  grammarNote: string;
}

const SCENARIOS: ScenarioDef[] = [
  {
    key: 'bakery', title: 'Bäckerei (Bakery)', level: 'A1', roleA: 'Bäcker', roleB: 'Kunde',
    situation: 'Buying fresh bread, pastries, or coffee at a bakery.',
    greetingA: 'Guten Morgen! Was darf es sein?', greetingAEn: 'Good morning! What would you like?',
    items: [['zwei Brötchen', 'two rolls', '1,20 €', 'frisch'], ['ein Schwarzbrot', 'a dark bread', '3,80 €', 'geschnitten'], ['ein Stück Apfelkuchen', 'a piece of apple cake', '2,90 €', 'lecker'], ['einen Cappuccino', 'a cappuccino', '3,20 €', 'zum Mitnehmen'], ['eine Brezel', 'a pretzel', '1,10 €', 'warm']],
    askTemplate: (i) => [`Ich hätte gern ${i}, bitte.`, `I would like ${i}, please.`],
    replyTemplate: (i, p, n) => [`Gerne! ${i} (${n}) kostet zusammen ${p}.`, `Gladly! ${i} (${n}) comes to ${p}.`],
    closeB: 'Hier sind genau das Geld. Schönen Tag noch!', closeBEn: 'Here is the exact amount. Have a nice day!',
    grammarNote: 'Use Konjunktiv II "Ich hätte gern + Akkusativ" for polite ordering.',
  },
  {
    key: 'cafe', title: 'Café & Bistro', level: 'A1', roleA: 'Kellner', roleB: 'Gast',
    situation: 'Ordering drinks and snacks at a German café.',
    greetingA: 'Hallo! Möchten Sie schon bestellen?', greetingAEn: 'Hello! Would you like to order yet?',
    items: [['einen Espresso', 'an espresso', '2,50 €', 'ohne Zucker'], ['einen Kräutertee', 'a herbal tea', '3,10 €', 'mit Zitrone'], ['ein Glas Apfelschorle', 'a glass of apple spritzer', '3,40 €', 'kalt'], ['einen Käsekuchen', 'a cheesecake', '3,90 €', 'mit Sahne'], ['ein Mineralwasser', 'a sparkling water', '2,80 €', 'groß']],
    askTemplate: (i) => [`Ja bitte, ich nehme ${i}.`, `Yes please, I will take ${i}.`],
    replyTemplate: (i, p, n) => [`Sehr gern, ${i} (${n}) macht ${p}.`, `Very well, ${i} (${n}) is ${p}.`],
    closeB: 'Danke, kann ich bitte mit Karte zahlen?', closeBEn: 'Thanks, may I pay by card please?',
    grammarNote: '"nehmen" + Akkusativ: Ich nehme einen Kaffee / ein Wasser.',
  },
  {
    key: 'restaurant', title: 'Restaurant', level: 'A2', roleA: 'Kellnerin', roleB: 'Gast',
    situation: 'Ordering a meal, asking about ingredients, and requesting the bill.',
    greetingA: 'Guten Abend! Haben Sie reserviert?', greetingAEn: 'Good evening! Do you have a reservation?',
    items: [['die Tomatensuppe', 'tomato soup', '6,50 €', 'vegetarisch'], ['das Wiener Schnitzel', 'Wiener schnitzel', '16,90 €', 'mit Salat'], ['die Nudeln mit Pesto', 'pasta with pesto', '13,50 €', 'frisch'], ['den Lachs mit Reis', 'salmon with rice', '19,20 €', 'glutenfrei'], ['den Kartoffelsalat', 'potato salad', '7,80 €', 'hausgemacht']],
    askTemplate: (i) => [`Ja, auf meinen Namen. Ich bestelle ${i}.`, `Yes, under my name. I will order ${i}.`],
    replyTemplate: (i, p, n) => [`Ausgezeichnet! ${i} (${n}) liegt bei ${p}.`, `Excellent! ${i} (${n}) is ${p}.`],
    closeB: 'Es hat sehr gut geschmeckt. Die Rechnung, bitte!', closeBEn: 'It tasted very good. The bill, please!',
    grammarNote: 'Use "schmecken" in Perfekt with "haben": Es hat mir geschmeckt.',
  },
  {
    key: 'supermarket', title: 'Supermarkt', level: 'A1', roleA: 'Verkäufer', roleB: 'Kunde',
    situation: 'Finding products and paying at the checkout.',
    greetingA: 'Kann ich Ihnen helfen?', greetingAEn: 'Can I help you?',
    items: [['die Hafermilch', 'oat milk', '2,29 €', 'Gang 3'], ['das Olivenöl', 'olive oil', '6,99 €', 'oben links'], ['die Äpfel', 'apples', '2,49 €', 'Obstabteilung'], ['den Reis', 'rice', '1,89 €', 'neben den Nudeln'], ['das Waschmittel', 'detergent', '5,49 €', 'ganz hinten']],
    askTemplate: (i) => [`Entschuldigung, wo finde ich ${i}?`, `Excuse me, where do I find ${i}?`],
    replyTemplate: (i, p, n) => [`${i} finden Sie ${n} für ${p}.`, `You will find ${i} ${n} for ${p}.`],
    closeB: 'Super, vielen Dank! Brauche ich eine Tüte?', closeBEn: 'Great, thank you! Do I need a bag?',
    grammarNote: 'Asking for location uses "Wo?" + Dativ (neben den Nudeln).',
  },
  {
    key: 'pharmacy', title: 'Apotheke (Pharmacy)', level: 'A2', roleA: 'Apothekerin', roleB: 'Kunde',
    situation: 'Buying medicine and asking for dosage instructions.',
    greetingA: 'Guten Tag, was fehlt Ihnen?', greetingAEn: 'Good day, what seems to be the matter?',
    items: [['Hustensaft', 'cough syrup', '8,90 €', 'dreimal täglich'], ['Schmerztabletten', 'painkillers', '5,50 €', 'nach dem Essen'], ['Nasenspray', 'nasal spray', '4,80 €', 'abends'], ['Halstabletten', 'throat lozenges', '6,20 €', 'alle 3 Stunden'], ['eine Heilsalbe', 'a healing ointment', '9,40 €', 'dünn auftragen']],
    askTemplate: (i) => [`Ich brauche bitte ${i}.`, `I need ${i}, please.`],
    replyTemplate: (i, p, n) => [`Hier ist ${i} (${p}). Bitte ${n} nehmen.`, `Here is ${i} (${p}). Please take ${n}.`],
    closeB: 'Vielen Dank für die gute Beratung!', closeBEn: 'Thank you for the helpful advice!',
    grammarNote: '"fehlen" takes Dativ: Was fehlt Ihnen? Mir fehlt...',
  },
  {
    key: 'doctor', title: 'Arztpraxis (Doctor)', level: 'A2', roleA: 'Arzt', roleB: 'Patient',
    situation: 'Describing symptoms and getting a sick note or prescription.',
    greetingA: 'Guten Tag! Welche Beschwerden haben Sie?', greetingAEn: 'Hello! What symptoms do you have?',
    items: [['Kopfschmerzen', 'headaches', '3 Tage', 'viel trinken'], ['Halsschmerzen', 'a sore throat', '2 Tage', 'warmen Tee trinken'], ['Rückenschmerzen', 'back pain', '1 Woche', 'Wärme und Ruhe'], ['starkes Fieber', 'a high fever', 'seit gestern', 'im Bett bleiben'], ['einen Husten', 'a cough', 'seit Montag', 'Rezept abholen']],
    askTemplate: (i) => [`Ich habe ${i} und fühle mich schwach.`, `I have ${i} and feel weak.`],
    replyTemplate: (i, p, n) => [`Verstanden, ${i} seit ${p}. Empfehlung: ${n}.`, `Understood, ${i} for ${p}. Advice: ${n}.`],
    closeB: 'Können Sie mir bitte eine Krankschreibung geben?', closeBEn: 'Could you please give me a sick note?',
    grammarNote: 'Use "seit" + Dativ for ongoing symptoms starting in the past.',
  },
  {
    key: 'station', title: 'Bahnhof (Train Station)', level: 'A1', roleA: 'Schaffner', roleB: 'Reisender',
    situation: 'Buying tickets and asking about platforms and transfers.',
    greetingA: 'Guten Tag, wohin möchten Sie fahren?', greetingAEn: 'Good day, where would you like to go?',
    items: [['nach München', 'to Munich', '49 €', 'Gleis 7'], ['nach Hamburg', 'to Hamburg', '39 €', 'Gleis 3'], ['nach Berlin', 'to Berlin', '59 €', 'Gleis 12'], ['nach Köln', 'to Cologne', '29 €', 'Gleis 5'], ['nach Frankfurt', 'to Frankfurt', '34 €', 'Gleis 9']],
    askTemplate: (i) => [`Eine Fahrkarte ${i}, bitte.`, `One ticket ${i}, please.`],
    replyTemplate: (i, p, n) => [`Der Zug ${i} kostet ${p} und fährt ab ${n}.`, `The train ${i} costs ${p} and leaves from ${n}.`],
    closeB: 'Muss ich unterwegs umsteigen?', closeBEn: 'Do I have to transfer on the way?',
    grammarNote: 'Cities and countries without articles use "nach": nach München.',
  },
  {
    key: 'airport', title: 'Flughafen (Airport)', level: 'A2', roleA: 'Mitarbeiterin', roleB: 'Passagier',
    situation: 'Checking in luggage and verifying boarding gate.',
    greetingA: 'Guten Tag! Ihren Reisepass und Ihr Ticket, bitte.', greetingAEn: 'Hello! Your passport and ticket, please.',
    items: [['einen Fensterplatz', 'a window seat', 'Gate B12', 'Boarding 10:15'], ['einen Gangplatz', 'an aisle seat', 'Gate A08', 'Boarding 14:30'], ['ein Handgepäckstück', 'one carry-on', 'Gate C04', 'Boarding 16:00'], ['einen Koffer (20 kg)', 'one suitcase (20 kg)', 'Gate D19', 'Boarding 08:45'], ['die Bordkarte', 'the boarding pass', 'Gate B03', 'Boarding 19:10']],
    askTemplate: (i) => [`Hier bitte. Hätte ich gern ${i}.`, `Here you go. I would like ${i}.`],
    replyTemplate: (i, p, n) => [`Kein Problem! ${i}. Bitte zu ${p} (${n}).`, `No problem! ${i}. Please go to ${p} (${n}).`],
    closeB: 'Vielen Dank! Wo ist die Sicherheitskontrolle?', closeBEn: 'Thank you! Where is the security check?',
    grammarNote: 'Time of boarding uses "um + Uhrzeit".',
  },
  {
    key: 'hotel', title: 'Hotel Rezeption', level: 'A2', roleA: 'Rezeptionist', roleB: 'Gast',
    situation: 'Checking in, asking about breakfast and Wi-Fi.',
    greetingA: 'Herzlich willkommen! Wie kann ich helfen?', greetingAEn: 'Welcome! How can I help?',
    items: [['ein Einzelzimmer', 'a single room', '85 € / Nacht', 'mit Frühstück'], ['ein Doppelzimmer', 'a double room', '125 € / Nacht', 'ruhige Lage'], ['eine Suite', 'a suite', '190 € / Nacht', 'mit Balkon'], ['ein Familienzimmer', 'a family room', '155 € / Nacht', '3. Stock'], ['eine Verlängerungsnacht', 'an extra night', '90 €', 'bis 11 Uhr Check-out']],
    askTemplate: (i) => [`Ich habe ${i} reserviert.`, `I reserved ${i}.`],
    replyTemplate: (i, p, n) => [`Perfekt, ${i} (${p}, ${n}) ist bereit.`, `Perfect, ${i} (${p}, ${n}) is ready.`],
    closeB: 'Super! Wie ist das WLAN-Passwort?', closeBEn: 'Great! What is the Wi-Fi password?',
    grammarNote: 'Asking for availability: "Haben Sie noch ein Zimmer frei?"',
  },
  {
    key: 'apartment', title: 'Wohnungsbesichtigung', level: 'B1', roleA: 'Vermieterin', roleB: 'Interessent',
    situation: 'Viewing an apartment and discussing rent and deposit.',
    greetingA: 'Schön, dass Sie da sind! Schauen Sie sich ruhig um.', greetingAEn: 'Nice that you are here! Feel free to look around.',
    items: [['die Nebenkosten', 'utility costs', '180 €', 'inkl. Heizung'], ['die Kaution', 'security deposit', '1.800 €', 'drei Kaltmieten'], ['der Balkon', 'the balcony', 'Südseite', 'sehr ruhig'], ['die Einbauküche', 'fitted kitchen', 'inklusive', 'neues Gerät'], ['der Mietvertrag', 'rental contract', 'ab 1. Juni', 'unbefristet']],
    askTemplate: (i) => [`Die Wohnung gefällt mir. Wie ist es mit: ${i}?`, `I like the apartment. What about: ${i}?`],
    replyTemplate: (i, p, n) => [`Bei „${i}“ gilt: ${p} (${n}).`, `For "${i}": ${p} (${n}).`],
    closeB: 'Wann kann ich Ihnen meine Unterlagen schicken?', closeBEn: 'When can I send you my documents?',
    grammarNote: '"gefallen" + Dativ: Die Wohnung gefällt mir sehr gut.',
  },
  {
    key: 'bank', title: 'Bank & Konto', level: 'B1', roleA: 'Bankberater', roleB: 'Kunde',
    situation: 'Opening an account, transfers, or replacing a card.',
    greetingA: 'Guten Tag! Wobei darf ich Sie unterstützen?', greetingAEn: 'Good day! How may I assist you?',
    items: [['ein Girokonto', 'a checking account', '0 € Gebühr', 'online nutzbar'], ['eine EC-Karte', 'a debit card', 'per Post', 'in 5 Tagen'], ['eine Überweisung', 'a bank transfer', 'sofort', 'mit IBAN'], ['ein Sparkonto', 'a savings account', '2,5 % Zins', 'flexibel'], ['eine Kreditkarte', 'a credit card', '39 € / Jahr', 'weltweit']],
    askTemplate: (i) => [`Ich möchte mich über ${i} informieren.`, `I would like to inquire about ${i}.`],
    replyTemplate: (i, p, n) => [`Gerne! Für ${i} gilt: ${p} (${n}).`, `Gladly! For ${i}: ${p} (${n}).`],
    closeB: 'Welche Dokumente muss ich dafür mitbringen?', closeBEn: 'Which documents must I bring for that?',
    grammarNote: '"sich informieren über + Akkusativ".',
  },
  {
    key: 'post', title: 'Postfiliale', level: 'A1', roleA: 'Angestellte', roleB: 'Kunde',
    situation: 'Sending letters, parcels, and buying stamps.',
    greetingA: 'Nächster bitte! Was möchten Sie verschicken?', greetingAEn: 'Next please! What would you like to send?',
    items: [['ein Paket nach Berlin', 'a parcel to Berlin', '6,99 €', 'versichert'], ['ein Päckchen nach Wien', 'a small parcel to Vienna', '10,49 €', '3–5 Tage'], ['einen Brief', 'a letter', '0,95 €', 'Standard'], ['eine Postkarte', 'a postcard', '0,95 €', 'mit Marke'], ['ein Einschreiben', 'registered mail', '3,95 €', 'mit Unterschrift']],
    askTemplate: (i) => [`Ich möchte ${i} aufgeben, bitte.`, `I would like to send ${i}, please.`],
    replyTemplate: (i, p, n) => [`Das macht ${p} (${n}).`, `That comes to ${p} (${n}).`],
    closeB: 'Danke, bekomme ich eine Quittung?', closeBEn: 'Thanks, do I get a receipt?',
    grammarNote: '"aufgeben" (mail a parcel) is a separable verb.',
  },
  {
    key: 'office_meeting', title: 'Büro & Meeting', level: 'B1', roleA: 'Teamleiterin', roleB: 'Mitarbeiter',
    situation: 'Discussing deadlines, tasks, and project updates at work.',
    greetingA: 'Guten Morgen! Hast du ein kurzes Update?', greetingAEn: 'Good morning! Do you have a quick update?',
    items: [['der Projektbericht', 'project report', 'Freitag', 'fast fertig'], ['die Präsentation', 'presentation', 'Montag', 'Folien geprüft'], ['das Kundenmeeting', 'client meeting', '14 Uhr', 'Raum B'], ['der Zeitplan', 'schedule', 'im Plan', 'keine Verzögerung'], ['das Budget', 'budget', 'geprüft', 'genehmigt']],
    askTemplate: (i) => [`Ja, beim Thema „${i}“ sieht alles gut aus.`, `Yes, regarding "${i}" everything looks good.`],
    replyTemplate: (i, p, n) => [`Gut zu hören! Termin für „${i}“: ${p} (${n}).`, `Good to hear! Deadline for "${i}": ${p} (${n}).`],
    closeB: 'Soll ich die Unterlagen heute noch verschicken?', closeBEn: 'Should I send the documents today?',
    grammarNote: 'Use "im Plan liegen" and polite questions with "Soll ich...?".',
  },
  {
    key: 'job_interview', title: 'Vorstellungsgespräch', level: 'B1', roleA: 'Personaler', roleB: 'Bewerber',
    situation: 'Answering interview questions confidently and professionally.',
    greetingA: 'Danke für Ihr Kommen! Erzählen Sie kurz über sich.', greetingAEn: 'Thanks for coming! Tell us briefly about yourself.',
    items: [['Projektmanagement', 'project management', '3 Jahre', 'im Team'], ['Kundenberatung', 'client consulting', '2 Jahre', 'international'], ['Softwareentwicklung', 'software development', '4 Jahre', 'agil'], ['Sprachunterricht', 'language teaching', '2 Jahre', 'online'], ['Qualitätskontrolle', 'quality assurance', '3 Jahre', 'präzise']],
    askTemplate: (i) => [`Ich habe Erfahrung im Bereich ${i}.`, `I have experience in ${i}.`],
    replyTemplate: (i, p, n) => [`Interessant! ${i} (${p}, ${n}) passt gut zu uns.`, `Interesting! ${i} (${p}, ${n}) fits us well.`],
    closeB: 'Wie sehen die nächsten Schritte aus?', closeBEn: 'What are the next steps?',
    grammarNote: 'Use formal "Sie" and strong nouns (Erfahrung im Bereich + ...).',
  },
  {
    key: 'phone_call', title: 'Telefonat (Termin ändern)', level: 'A2', roleA: 'Empfang', roleB: 'Anrufer',
    situation: 'Calling to confirm or reschedule an appointment.',
    greetingA: 'Praxis Zentrum, guten Tag. Was kann ich tun?', greetingAEn: 'Center clinic, hello. What can I do for you?',
    items: [['Donnerstag 10 Uhr', 'Thursday 10 AM', 'frei', 'bestätigt'], ['Freitag 15 Uhr', 'Friday 3 PM', 'möglich', 'notiert'], ['Montag 9 Uhr', 'Monday 9 AM', 'leider voll', 'Dienstag frei'], ['Mittwoch 11 Uhr', 'Wednesday 11 AM', 'frei', 'passt gut'], ['Dienstag 16 Uhr', 'Tuesday 4 PM', 'möglich', 'eingetragen']],
    askTemplate: (i) => [`Ich möchte meinen Termin auf ${i} verschieben.`, `I would like to move my appointment to ${i}.`],
    replyTemplate: (i, p, n) => [`Moment... ${i} ist ${p} (${n}).`, `One moment... ${i} is ${p} (${n}).`],
    closeB: 'Vielen Dank! Auf Wiederhören!', closeBEn: 'Thank you! Goodbye!',
    grammarNote: 'On the phone always close with "Auf Wiederhören!".',
  },
  {
    key: 'clothing_store', title: 'Modegeschäft', level: 'A1', roleA: 'Verkäuferin', roleB: 'Kunde',
    situation: 'Trying on clothes and asking for another size or color.',
    greetingA: 'Hallo! Suchen Sie etwas Bestimmtes?', greetingAEn: 'Hello! Are you looking for something specific?',
    items: [['eine blaue Jacke', 'a blue jacket', '59 €', 'Größe M'], ['einen schwarzen Pullover', 'a black sweater', '39 €', 'Größe L'], ['eine graue Hose', 'gray pants', '49 €', 'Größe 38'], ['ein weißes Hemd', 'a white shirt', '35 €', 'Größe S'], ['braune Schuhe', 'brown shoes', '79 €', 'Größe 42']],
    askTemplate: (i) => [`Ja, ich suche ${i}.`, `Yes, I am looking for ${i}.`],
    replyTemplate: (i, p, n) => [`Hier ist ${i} (${n}) für ${p}.`, `Here is ${i} (${n}) for ${p}.`],
    closeB: 'Wo ist bitte die Umkleidekabine?', closeBEn: 'Where is the fitting room please?',
    grammarNote: 'Adjective endings match Akkusativ: eine blaue Jacke, einen schwarzen Pullover.',
  },
  {
    key: 'electronics', title: 'Elektronik & Reklamation', level: 'B1', roleA: 'Kundendienst', roleB: 'Kunde',
    situation: 'Reporting a defective gadget and requesting warranty repair.',
    greetingA: 'Guten Tag beim Service! Wie kann ich helfen?', greetingAEn: 'Hello at service! How can I help?',
    items: [['der Laptop', 'the laptop', 'Garantie 2 Jahre', 'lädt nicht'], ['der Kopfhörer', 'the headphones', 'Kassenbon dabei', 'kein Ton links'], ['der Drucker', 'the printer', 'gekauft im März', 'zieht kein Papier'], ['das Tablet', 'the tablet', 'Rechnung dabei', 'Bildschirm flackert'], ['der Akku', 'the battery', 'Neuware', 'entlädt zu schnell']],
    askTemplate: (i) => [`Leider ist ${i} schon nach kurzer Zeit defekt.`, `Unfortunately ${i} is defective after a short time.`],
    replyTemplate: (i, p, n) => [`Das tut uns leid (${i}: ${n}). Dank „${p}“ tauschen wir es um.`, `Sorry (${i}: ${n}). Thanks to "${p}" we will replace it.`],
    closeB: 'Wie lange dauert die Bearbeitung ungefähr?', closeBEn: 'About how long will processing take?',
    grammarNote: 'Polite complaint phrasing: "Leider ist ... defekt" + "umtauschen".',
  },
  {
    key: 'buergeramt', title: 'Bürgeramt (City Hall)', level: 'B1', roleA: 'Sachbearbeiter', roleB: 'Bürger',
    situation: 'Registering your address or renewing an ID document.',
    greetingA: 'Bitte nehmen Sie Platz. Haben Sie Ihren Terminschein?', greetingAEn: 'Please have a seat. Do you have your appointment slip?',
    items: [['die Anmeldung', 'address registration', 'kostenlos', 'Wohnungsgeberbestätigung'], ['der Personalausweis', 'ID card', '37 €', 'Biometriefoto'], ['der Reisepass', 'passport', '70 €', '4–6 Wochen'], ['die Meldebescheinigung', 'registration certificate', '10 €', 'sofort'], ['die Adressänderung', 'address change', 'kostenlos', 'Ausweis mitbringen']],
    askTemplate: (i) => [`Ja, ich bin hier für: ${i}.`, `Yes, I am here for: ${i}.`],
    replyTemplate: (i, p, n) => [`Für ${i} (${p}) brauche ich: ${n}.`, `For ${i} (${p}) I need: ${n}.`],
    closeB: 'Wo muss ich die Gebühr bezahlen?', closeBEn: 'Where do I need to pay the fee?',
    grammarNote: 'Official compound nouns are common in German bureaucracy.',
  },
  {
    key: 'neighbor', title: 'Nachbarschaft (Neighbors)', level: 'A2', roleA: 'Nachbar', roleB: 'Du',
    situation: 'Friendly everyday conversation about parcels, keys, or noise.',
    greetingA: 'Hallo! Schön dich im Hausflur zu sehen!', greetingAEn: 'Hi! Nice to see you in the hallway!',
    items: [['dein Paket', 'your parcel', 'gestern', 'liegt in meiner Wohnung'], ['der Müllkalender', 'trash schedule', 'Freitag', 'steht am Brett'], ['meine Pflanzen', 'my plants', 'im Urlaub', 'zweimal gießen'], ['die kleine Feier', 'small party', 'Samstag', 'bis 22 Uhr'], ['der Hausmeister', 'janitor', 'Montag 8 Uhr', 'Heizung prüfen']],
    askTemplate: (i) => [`Danke! Hast du kurz Zeit wegen: ${i}?`, `Thanks! Do you have a minute regarding: ${i}?`],
    replyTemplate: (i, p, n) => [`Klar! Zu „${i}“ (${p}): ${n}.`, `Sure! About "${i}" (${p}): ${n}.`],
    closeB: 'Das ist wirklich lieb von dir, danke!', closeBEn: 'That is really kind of you, thanks!',
    grammarNote: 'Informal "du" register with friendly particles like "doch", "mal", "schön".',
  },
  {
    key: 'gym', title: 'Fitnessstudio (Gym)', level: 'A2', roleA: 'Trainer', roleB: 'Mitglied',
    situation: 'Asking about classes, membership fees, and trial workouts.',
    greetingA: 'Hi! Trainierst du heute zum ersten Mal bei uns?', greetingAEn: 'Hi! Are you working out with us for the first time?',
    items: [['ein Probetraining', 'a trial session', 'kostenlos', 'Dienstag 18 Uhr'], ['der Yogakurs', 'yoga class', 'inklusive', 'Matte mitbringen'], ['der Monatsvertrag', 'monthly plan', '39 €', 'monatlich kündbar'], ['das Rückentraining', 'back workout', 'Empfehlung', 'mit Trainer'], ['die Umkleide', 'locker room', 'Erdgeschoss', 'Schloss nötig']],
    askTemplate: (i) => [`Ja, mich interessiert besonders: ${i}.`, `Yes, I am especially interested in: ${i}.`],
    replyTemplate: (i, p, n) => [`Super! ${i} ist ${p} (${n}).`, `Great! ${i} is ${p} (${n}).`],
    closeB: 'Kann ich mich direkt hier anmelden?', closeBEn: 'Can I sign up right here?',
    grammarNote: 'Reflexive verb "sich anmelden" = register oneself.',
  },
  {
    key: 'mechanic', title: 'Werkstatt (Car/Bike Repair)', level: 'B1', roleA: 'Mechaniker', roleB: 'Kunde',
    situation: 'Getting a bicycle or car inspected and asking for a quote.',
    greetingA: 'Guten Tag! Was genau ist mit dem Fahrzeug los?', greetingAEn: 'Hello! What exactly is wrong with the vehicle?',
    items: [['die Bremse', 'the brake', '45 €', 'morgen fertig'], ['der Reifen', 'the tire', '30 €', 'geplatzt'], ['das Licht', 'the headlight', '25 €', 'Wackelkontakt'], ['die Inspektion', 'the inspection', '120 €', 'nächste Woche'], ['der Akku', 'e-bike battery', '85 €', 'prüfen lassen']],
    askTemplate: (i) => [`Leider funktioniert ${i} nicht mehr richtig.`, `Unfortunately ${i} is not working properly anymore.`],
    replyTemplate: (i, p, n) => [`Wir prüfen ${i}. Geschätzte Kosten: ${p} (${n}).`, `We will inspect ${i}. Estimated cost: ${p} (${n}).`],
    closeB: 'Rufen Sie mich bitte an, bevor es teurer wird!', closeBEn: 'Please call me before it gets more expensive!',
    grammarNote: '"bevor" sends the verb to the end of the clause.',
  },
  {
    key: 'hairdresser', title: 'Friseur (Hairdresser)', level: 'A1', roleA: 'Friseurin', roleB: 'Kunde',
    situation: 'Booking and describing a haircut.',
    greetingA: 'Hallo! Was darf ich heute für Sie tun?', greetingAEn: 'Hello! What may I do for you today?',
    items: [['nur die Spitzen', 'just a trim', '25 €', 'ohne Föhnen'], ['kurz schneiden', 'cut short', '28 €', 'mit Waschen'], ['einen Pony', 'bangs / fringe', '18 €', 'seitlich'], ['Haare färben', 'hair coloring', '65 €', 'natürlicher Ton'], ['Bart schneiden', 'beard trim', '15 €', 'saubere Kontur']],
    askTemplate: (i) => [`Bitte ${i}, nicht zu kurz.`, `Please ${i}, not too short.`],
    replyTemplate: (i, p, n) => [`Gerne! ${i} (${n}) kostet ${p}.`, `Gladly! ${i} (${n}) costs ${p}.`],
    closeB: 'Das gefällt mir sehr gut, vielen Dank!', closeBEn: 'I like that very much, thank you!',
    grammarNote: '"gefallen" + Dativ: Der Schnitt gefällt mir.',
  },
  {
    key: 'university', title: 'Universität & Mensa', level: 'B1', roleA: 'Kommilitonin', roleB: 'Student',
    situation: 'Discussing lectures, exams, and group projects.',
    greetingA: 'Hey! Gehst du gleich zur Vorlesung?', greetingAEn: 'Hey! Are you heading to the lecture right away?',
    items: [['die Hausarbeit', 'term paper', 'Abgabe Freitag', '10 Seiten'], ['die Prüfung', 'exam', 'nächsten Monat', 'in Raum 302'], ['die Gruppenarbeit', 'group project', 'Präsentation', 'gemeinsam üben'], ['das Seminar', 'seminar', 'Dienstag 14 Uhr', 'Lesetext vorher'], ['die Bibliothek', 'library', 'bis 21 Uhr', 'ruhig lernen']],
    askTemplate: (i) => [`Ja! Hast du schon für „${i}“ gelernt?`, `Yes! Have you studied for "${i}" yet?`],
    replyTemplate: (i, p, n) => [`Teilweise — bei „${i}“ gilt: ${p} (${n}).`, `Partly — for "${i}": ${p} (${n}).`],
    closeB: 'Wollen wir nachher zusammen in die Mensa gehen?', closeBEn: 'Want to go to the cafeteria together afterwards?',
    grammarNote: 'Use "Wollen wir...?" for casual student suggestions.',
  },
  {
    key: 'directions', title: 'Wegbeschreibung (Directions)', level: 'A1', roleA: 'Passantin', roleB: 'Tourist',
    situation: 'Asking politely for directions inside a German city.',
    greetingA: 'Ja bitte, wie kann ich Ihnen helfen?', greetingAEn: 'Yes please, how can I help you?',
    items: [['der Hauptbahnhof', 'main station', '5 Min.', 'immer geradeaus'], ['die nächste U-Bahn', 'nearest subway', '2 Min.', 'zweite Straße links'], ['das Rathaus', 'town hall', '10 Min.', 'hinter dem Markt'], ['die Apotheke', 'pharmacy', '3 Min.', 'neben der Bank'], ['das Museum', 'museum', '8 Min.', 'über die Brücke']],
    askTemplate: (i) => [`Entschuldigung, wie komme ich zu: ${i}?`, `Excuse me, how do I get to: ${i}?`],
    replyTemplate: (i, p, n) => [`${i}: gehen Sie ${n} (etwa ${p}).`, `${i}: go ${n} (about ${p}).`],
    closeB: 'Perfekt, vielen herzlichen Dank!', closeBEn: 'Perfect, thank you so very much!',
    grammarNote: 'Use formal imperative: Gehen Sie geradeaus / biegen Sie links ab.',
  },
  {
    key: 'emergency', title: 'Hilfe & Notfall (Urgent Help)', level: 'A2', roleA: 'Helfer', roleB: 'Reisender',
    situation: 'Reporting a lost wallet, broken bike, or minor emergency calmly.',
    greetingA: 'Alles in Ordnung? Kann ich irgendwie helfen?', greetingAEn: 'Is everything okay? Can I help somehow?',
    items: [['meinen Ausweis verloren', 'lost my ID', 'Polizei', 'Bahnhofstraße'], ['mein Handy vergessen', 'forgot my phone', 'Fundbüro', 'Linie 4'], ['einen Platten', 'a flat tire', 'Werkstatt', 'nächste Ecke'], ['den letzten Zug verpasst', 'missed the last train', 'Hotel', 'am Platz'], ['leichte Schmerzen', 'mild pain', 'Apotheke', 'gleich offen']],
    askTemplate: (i) => [`Danke! Ich habe leider ${i}.`, `Thanks! Unfortunately I have ${i}.`],
    replyTemplate: (i, p, n) => [`Keine Sorge wegen „${i}“. Gehen Sie zu ${p} (${n}).`, `No worry about "${i}". Go to ${p} (${n}).`],
    closeB: 'Das hilft mir sehr, tausend Dank!', closeBEn: 'That helps me a lot, a thousand thanks!',
    grammarNote: 'Perfekt tense reports recent mishaps clearly: Ich habe ... verloren.',
  },
];

// 25 scenarios × 20 realistic variations = EXACTLY 500 unique dialogues!
const TIME_CONTEXTS = [
  ['am Morgen', 'in the morning'],
  ['am Mittag', 'at noon'],
  ['am Nachmittag', 'in the afternoon'],
  ['am Abend', 'in the evening'],
];

export function expandDialogues500(existing: DialogueItem[]): DialogueItem[] {
  const out: DialogueItem[] = [...existing];
  let count = 0;

  for (let sIdx = 0; sIdx < SCENARIOS.length && out.length < 500; sIdx++) {
    const s = SCENARIOS[sIdx];
    for (let iIdx = 0; iIdx < s.items.length && out.length < 500; iIdx++) {
      const [itemDe, itemEn, price, note] = s.items[iIdx];
      for (let tIdx = 0; tIdx < TIME_CONTEXTS.length && out.length < 500; tIdx++) {
        const [tDe, tEn] = TIME_CONTEXTS[tIdx];
        count++;
        const id = `DL-X${String(count).padStart(3, '0')}`;
        const [askDe, askEn] = s.askTemplate(itemDe);
        const [repDe, repEn] = s.replyTemplate(itemDe, price, note);

        // Create missing-word quiz on line 1 (speaker B's key phrase)
        const words = askDe.replace(/[.,!?]/g, '').split(' ').filter((w) => w.length >= 4);
        const quizWord = words[Math.min(1, words.length - 1)] || 'bitte';
        const masked = askDe.replace(quizWord, '___');

        out.push({
          id,
          level: s.level,
          title: `${s.title} — ${itemDe} (${tDe})`,
          situation: `${s.situation} (${tEn})`,
          lines: [
            { speaker: 'A', name: s.roleA, de: s.greetingA, en: s.greetingAEn },
            { speaker: 'B', name: s.roleB, de: askDe, en: askEn, alt: `Könnten Sie mir heute ${tDe} weiterhelfen?` },
            { speaker: 'A', name: s.roleA, de: repDe, en: repEn },
            { speaker: 'B', name: s.roleB, de: s.closeB, en: s.closeBEn },
          ],
          vocabNotes: [
            { word: itemDe, meaning: itemEn },
            { word: note, meaning: `context detail (${price})` },
          ],
          grammarNote: s.grammarNote,
          missingWordQuiz: {
            lineIndex: 1,
            maskedDe: masked,
            answer: quizWord,
            options: Array.from(new Set([quizWord, 'nicht', 'heute', 'morgen', 'immer'])).slice(0, 4),
            explanation: `In this dialogue line, "${quizWord}" fits the exact phrase: ${askDe}`,
          },
        });
      }
    }
  }

  return out.slice(0, 500);
}
