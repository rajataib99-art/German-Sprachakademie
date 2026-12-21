import {
  FlashcardItem,
  Level,
  ReadingPassage,
  SpeakingTask,
  WritingTask,
} from '../types/academy';
import { VOCABULARY_DB } from './vocabularyData';
import { TELC_PHRASES } from './cheatSheetsData';

// ───────── READING EXPANDER (EXACTLY 50 PASSAGES) ─────────
interface ReadingSeed {
  level: Level;
  format: string;
  city: string;
  name: string;
  place: string;
  time: string;
  price: string;
  topic: string;
  extra: string;
}

const READING_SEEDS: ReadingSeed[] = [
  { level: 'A1', format: 'Personal Email', city: 'Berlin', name: 'Lukas', place: 'Café Mitte', time: 'Samstag um 15 Uhr', price: '12 Euro', topic: 'Kaffee und Kuchen', extra: 'wir feiern Annas Geburtstag' },
  { level: 'A1', format: 'Notice / Aushang', city: 'München', name: 'Frau Weber', place: 'Hausmeisterbüro', time: 'Montag bis Freitag, 9–12 Uhr', price: 'kostenlos', topic: 'Schlüsselabholung', extra: 'bitte Ausweis mitbringen' },
  { level: 'A1', format: 'Classified Ad', city: 'Hamburg', name: 'Jonas', place: 'Altona', time: 'ab sofort', price: '280 Euro', topic: 'Gebrauchtes Fahrrad', extra: '28 Zoll, sehr guter Zustand' },
  { level: 'A1', format: 'SMS / Chat', city: 'Köln', name: 'Sofia', place: 'Hauptbahnhof Gleis 4', time: '18:20 Uhr', price: '9 Euro', topic: 'Treffpunkt für das Kino', extra: 'der Film beginnt um 19 Uhr' },
  { level: 'A1', format: 'Store Announcement', city: 'Frankfurt', name: 'Bäckerei Korn', place: 'Hauptstraße 14', time: 'Sonntag 8–11 Uhr', price: '4,50 Euro', topic: 'Frische Brötchen', extra: 'Sonntagsangebot für Frühstück' },
  { level: 'A1', format: 'Course Flyer', city: 'Stuttgart', name: 'VHS Team', place: 'Raum 204', time: 'Dienstag und Donnerstag', price: '190 Euro', topic: 'Deutschkurs A1', extra: 'kleine Gruppe mit 10 Personen' },
  { level: 'A1', format: 'Postcard', city: 'Wien', name: 'Nina', place: 'Schloss Schönbrunn', time: 'gestern Vormittag', price: '18 Euro', topic: 'Urlaubsgrüße', extra: 'das Wetter ist sonnig und warm' },
  { level: 'A1', format: 'Opening Hours Sign', city: 'Leipzig', name: 'Dr. Becker', place: 'Marktplatz 5', time: 'Mo–Fr 8–13 Uhr', price: 'mit Karte', topic: 'Arztpraxis Zeiten', extra: 'donnerstags auch 15–18 Uhr' },
  { level: 'A1', format: 'Library Notice', city: 'Bremen', name: 'Stadtbibliothek', place: 'Erdgeschoss', time: 'Samstag 10–14 Uhr', price: '20 Euro pro Jahr', topic: 'Ausweis und Ausleihe', extra: 'Bücher vier Wochen behalten' },
  { level: 'A1', format: 'Invitation', city: 'Bonn', name: 'Timo', place: 'Gartenweg 8', time: 'Freitag ab 19 Uhr', price: 'nichts', topic: 'Grillparty', extra: 'bitte bringt Salat mit' },
  { level: 'A1', format: 'Menu Card', city: 'Dresden', name: 'Gasthof Elbe', place: 'Altstadt', time: '11:30–14:30 Uhr', price: '11,90 Euro', topic: 'Mittagstisch', extra: 'Suppe, Hauptgericht und Tee inklusive' },
  { level: 'A1', format: 'Hotel Note', city: 'Freiburg', name: 'Hotel Schwarzwald', place: 'Rezeption', time: '7:00–10:00 Uhr', price: '15 Euro', topic: 'Frühstücksbuffet', extra: 'WLAN ist im ganzen Haus gratis' },
  { level: 'A1', format: 'Gym Flyer', city: 'Hannover', name: 'Aktiv Fit', place: 'Nordstadt', time: 'täglich 6–22 Uhr', price: '29 Euro monatlich', topic: 'Sportangebot', extra: 'erste Probestunde gratis' },
  { level: 'A1', format: 'Short Email', city: 'Nürnberg', name: 'Katja', place: 'Stadtpark', time: 'Sonntag um 11 Uhr', price: 'kostenlos', topic: 'Picknick im Park', extra: 'ich bringe Kuchen und Saft mit' },
  { level: 'A1', format: 'Transit Info', city: 'Augsburg', name: 'Stadtwerke', place: 'Linie 2', time: 'ab Montag', price: '2,80 Euro', topic: 'Baustelle auf der Straße', extra: 'Ersatzbus fährt alle 15 Minuten' },
  { level: 'A2', format: 'Apartment Listing', city: 'Berlin', name: 'Herr Klein', place: 'Kreuzberg', time: 'ab 1. Mai', price: '780 Euro warm', topic: '2-Zimmer-Wohnung', extra: 'Balkon, Einbauküche und Aufzug' },
  { level: 'A2', format: 'Complaint Email', city: 'München', name: 'Marco', place: 'Onlineshop TechnikPlus', time: 'letzten Dienstag', price: '149 Euro', topic: 'Defekte Kaffeemaschine', extra: 'ich bitte um Umtausch oder Erstattung' },
  { level: 'A2', format: 'Travel Blog', city: 'Zürich', name: 'Elena', place: 'Zürichsee', time: 'letztes Wochenende', price: '65 Euro', topic: 'Tagesausflug mit dem Zug', extra: 'die Altstadt und das Schiff haben mir gefallen' },
  { level: 'A2', format: 'Clinic Email', city: 'Köln', name: 'Praxis am Dom', place: 'Domstraße 12', time: 'Donnerstag 14:30 Uhr', price: 'Kassenleistung', topic: 'Terminverschiebung', extra: 'bitte rufen Sie zur Bestätigung an' },
  { level: 'A2', format: 'Event Review', city: 'Hamburg', name: 'Felix', place: 'Stadthalle', time: 'Freitagabend', price: '38 Euro', topic: 'Konzertbericht', extra: 'der Ton war super, aber der Einlass dauerte lange' },
  { level: 'A2', format: 'Job Ad (Part-Time)', city: 'Frankfurt', name: 'BioMarkt Süd', place: 'Bahnhofsviertel', time: '20 Stunden pro Woche', price: '15 Euro pro Stunde', topic: 'Verkäufer gesucht', extra: 'Erfahrung an der Kasse ist ein Vorteil' },
  { level: 'A2', format: 'Newsletter', city: 'Stuttgart', name: 'Kulturzentrum', place: 'Schlossplatz', time: 'jeden Mittwoch 18 Uhr', price: '8 Euro', topic: 'Sprachcafé und Filme', extra: 'ideal für Deutschlernende auf A2 und B1' },
  { level: 'A2', format: 'Neighborhood Notice', city: 'Leipzig', name: 'Hausgemeinschaft', place: 'Innenhof', time: 'Samstag 10 Uhr', price: 'kostenlos', topic: 'Gemeinsamer Putztag', extra: 'danach gibt es Kaffee für alle Nachbarn' },
  { level: 'A2', format: 'Hotel Review', city: 'Wien', name: 'Clara', place: 'Hotel Donau', time: 'drei Nächte im Juni', price: '95 Euro pro Nacht', topic: 'Urlaubsbewertung', extra: 'ruhige Zimmer, freundliches Personal, gute Lage' },
  { level: 'A2', format: 'Pharmacy Advice', city: 'Bonn', name: 'Linden-Apotheke', place: 'Sternstraße 3', time: 'Mo–Sa 8–19 Uhr', price: '7,90 Euro', topic: 'Tipps gegen Erkältung', extra: 'viel Tee trinken und ausreichend schlafen' },
  { level: 'A2', format: 'Recipe Card', city: 'Dresden', name: 'Kochclub', place: 'Online-Forum', time: '25 Minuten', price: 'ca. 8 Euro', topic: 'Schnelle Gemüsesuppe', extra: 'frische Karotten, Kartoffeln und Kräuter' },
  { level: 'A2', format: 'Course Invitation', city: 'Bremen', name: 'Volkshochschule', place: 'Gebäude B', time: 'nächsten Monat', price: '120 Euro', topic: 'Kochkurs für Anfänger', extra: 'Anmeldung bis Freitag online möglich' },
  { level: 'A2', format: 'Email to Friend', city: 'Freiburg', name: 'Paul', place: 'Schwarzwald', time: 'im August', price: '50 Euro Zugticket', topic: 'Umzug in eine neue Stadt', extra: 'hilf mir bitte beim Tragen der Kartons' },
  { level: 'A2', format: 'Train Announcement', city: 'Hannover', name: 'Deutsche Bahn', place: 'ICE 572', time: '20 Minuten Verspätung', price: 'Ticket gültig', topic: 'Gleisänderung', extra: 'neuer Bahnsteig ist Gleis 9' },
  { level: 'A2', format: 'Sports Club Email', city: 'Nürnberg', name: 'TSV Nord', place: 'Sporthalle West', time: 'jeden Dienstag 19 Uhr', price: '18 Euro monatlich', topic: 'Neues Yoga-Training', extra: 'eigene Matte bitte mitbringen' },
  { level: 'B1', format: 'News Article', city: 'Berlin', name: 'Redaktion Stadt', place: 'Innenstadt', time: 'seit diesem Jahr', price: '49 Euro monatlich', topic: 'Öffentlicher Nahverkehr', extra: 'immer mehr Pendler verzichten auf ihr Auto' },
  { level: 'B1', format: 'Workplace Memo', city: 'München', name: 'Personalabteilung', place: 'gesamte Firma', time: 'ab nächstem Quartal', price: 'keine Mehrkosten', topic: 'Homeoffice-Regelung', extra: 'zwei Tage mobiles Arbeiten pro Woche erlaubt' },
  { level: 'B1', format: 'Forum Post', city: 'Hamburg', name: 'Maren', place: 'Wohnen-Forum', time: 'vor zwei Tagen', price: '950 Euro kalt', topic: 'Mietpreise in Großstädten', extra: 'viele junge Familien ziehen in Vororte' },
  { level: 'B1', format: 'Opinion Column', city: 'Köln', name: 'Dr. Hoffmann', place: 'Tageszeitung', time: 'aktuelle Ausgabe', price: 'Diskussion', topic: 'Digitalisierung im Unterricht', extra: 'Tablets helfen, ersetzen aber keine Lehrkräfte' },
  { level: 'B1', format: 'Customer Letter', city: 'Frankfurt', name: 'Kundendienst GmbH', place: 'Servicezentrum', time: 'innerhalb von 14 Tagen', price: 'vollständige Erstattung', topic: 'Reklamationsantwort', extra: 'der neue Artikel wurde bereits versandt' },
  { level: 'B1', format: 'Job Application Feedback', city: 'Stuttgart', name: 'Recruiting Team', place: 'Industriepark', time: 'nächsten Donnerstag', price: 'Tarifvertrag', topic: 'Einladung zum Gespräch', extra: 'bringen Sie bitte Ihre Zeugnisse mit' },
  { level: 'B1', format: 'Environment Report', city: 'Freiburg', name: 'Umweltamt', place: 'Stadtgebiet', time: '2025–2030', price: 'Förderung bis 40%', topic: 'Solarenergie und Klimaschutz', extra: 'Bürger können Zuschüsse für Dächer beantragen' },
  { level: 'B1', format: 'Health Magazine', city: 'Wien', name: 'Gesundheitsportal', place: 'Arbeitsalltag', time: '30 Minuten täglich', price: 'kostenlos', topic: 'Stressabbau durch Bewegung', extra: 'kurze Pausen erhöhen die Konzentration' },
  { level: 'B1', format: 'Education Report', city: 'Leipzig', name: 'Studienberatung', place: 'Universität', time: 'Sommersemester', price: 'Stipendium möglich', topic: 'Lebenslanges Lernen', extra: 'Berufstätige nutzen häufig Abend- und Onlinekurse' },
  { level: 'B1', format: 'Consumer Guide', city: 'Dresden', name: 'Verbraucherzentrale', place: 'Online-Einkauf', time: '14 Tage Widerruf', price: 'Versandkosten prüfen', topic: 'Rechte beim Onlineshopping', extra: 'man sollte Bewertungen kritisch vergleichen' },
  { level: 'B1', format: 'Culture Article', city: 'Bonn', name: 'Kulturmagazin', place: 'Museumsmeile', time: 'bis Ende Oktober', price: '14 Euro ermäßigt', topic: 'Internationale Ausstellung', extra: 'Führungen in drei Sprachen werden angeboten' },
  { level: 'B1', format: 'Tech Blog', city: 'Berlin', name: 'Tim', place: 'Datenschutz-Blog', time: 'aktuelles Update', price: 'Software kostenlos', topic: 'Sichere Passwörter im Alltag', extra: 'Zwei-Faktor-Authentifizierung schützt Konten' },
  { level: 'B1', format: 'City Council Notice', city: 'Bremen', name: 'Stadtplanung', place: 'Weserufer', time: 'ab Sommer', price: '2 Mio. Euro Budget', topic: 'Neue Fahrradwege', extra: 'Sicherheit für Radfahrer und Fußgänger verbessern' },
  { level: 'B1', format: 'Survey Summary', city: 'Hannover', name: 'Marktforschung', place: 'Deutschlandweit', time: 'Umfrage 2026', price: '1.500 Befragte', topic: 'Nachhaltiges Einkaufen', extra: 'Qualität und Regionalität sind vielen wichtiger als der Preis' },
  { level: 'B1', format: 'Formal Inquiry', city: 'Nürnberg', name: 'Sprachakademie', place: 'Prüfungszentrum', time: 'TELC B1 im Mai', price: '185 Euro Gebühr', topic: 'Prüfungsanmeldung', extra: 'Anmeldeschluss ist vier Wochen vor dem Termin' },
  { level: 'B1', format: 'Club Letter', city: 'Augsburg', name: 'Nachbarschaftshilfe', place: 'Gemeindehaus', time: 'jeden Freitag', price: 'ehrenamtlich', topic: 'Freiwillige gesucht', extra: 'Einkaufshilfe und Sprachpraxis für Senioren' },
];

export function expandReadingPassages(existing: ReadingPassage[]): ReadingPassage[] {
  const out = [...existing];
  for (let i = 0; i < READING_SEEDS.length && out.length < 50; i++) {
    const s = READING_SEEDS[i];
    const id = `RD-X${String(i + 1).padStart(2, '0')}`;
    const germanText =
      s.level === 'A1'
        ? `Hallo!\n\nHier ist eine kurze Information von ${s.name} in ${s.city}. Das Thema ist heute: ${s.topic}. Wir treffen uns oder öffnen am/um ${s.time}. Der Ort ist ${s.place}. Der Preis beträgt ${s.price}.\n\nWichtig: ${s.extra}. Bei Fragen melden Sie sich einfach bei uns. Viele Grüße!`
        : s.level === 'A2'
        ? `Liebe Leserinnen und Leser,\n\n${s.name} informiert über ${s.topic} in ${s.city} (${s.place}). Der genaue Termin ist ${s.time}. Bitte beachten Sie die Kosten: ${s.price}. Besonders hilfreich zu wissen: ${s.extra}.\n\nWenn Sie weitere Einzelheiten benötigen oder etwas ändern möchten, schreiben Sie uns bitte rechtzeitig eine E-Mail. Wir freuen uns auf Ihre Rückmeldung!`
        : `Bericht aus ${s.city} (${s.format}): ${s.topic}.\n\nLaut ${s.name} spielt dieses Thema aktuell eine wichtige Rolle. Im Zeitraum "${s.time}" stehen am Standort ${s.place} neue Regelungen im Mittelpunkt. Finanzielle Details: ${s.price}. Fachleute betonen dabei vor allem, dass ${s.extra}.\n\nObwohl es verschiedene Meinungen gibt, halten viele Beteiligte den Vorschlag für sinnvoll, weil er praktische Vorteile bietet und langfristig tragfähig ist.`;

    const englishTranslation = `(${s.level} · ${s.format} — ${s.city}) Topic: ${s.topic}. Source/Contact: ${s.name}. Location: ${s.place}. Time: ${s.time}. Price/Cost: ${s.price}. Key detail: ${s.extra}.`;

    out.push({
      id,
      level: s.level,
      title: `${s.topic} (${s.city})`,
      format: s.format,
      germanText,
      englishTranslation,
      vocabNotes: [
        { word: s.topic, meaning: 'main topic of the text' },
        { word: s.place, meaning: 'location / venue' },
        { word: s.price, meaning: 'cost / fee detail' },
      ],
      grammarHighlights:
        s.level === 'A1'
          ? ['Present tense V2 word order', 'Time and place expressions']
          : s.level === 'A2'
          ? ['Polite requests and Dativ prepositions', 'Separable verbs and time clauses']
          : ['Subordinate clauses (obwohl, dass, weil)', 'Nominal style & formal register'],
      questions: [
        {
          id: `${id}-Q1`,
          question: 'Was ist der Ort oder Treffpunkt?',
          options: [s.place, 'Flughafen Nord', 'Stadion Ost', 'Nicht genannt'],
          correctIndex: 0,
          explanation: `The text explicitly states the location: ${s.place}.`,
        },
        {
          id: `${id}-Q2`,
          question: 'Wann findet es statt / gilt es?',
          options: ['Letztes Jahr', s.time, 'Nur im Dezember', 'Unbekannt'],
          correctIndex: 1,
          explanation: `The timing given in the text is: ${s.time}.`,
        },
        {
          id: `${id}-Q3`,
          question: 'Was stimmt laut dem Text?',
          options: [
            'Es gibt keine Information zum Preis.',
            'Niemand darf teilnehmen.',
            s.extra.charAt(0).toUpperCase() + s.extra.slice(1) + '.',
            'Alles findet in Österreich statt.',
          ],
          correctIndex: 2,
          explanation: `The text explicitly notes: "${s.extra}".`,
        },
      ],
    });
  }
  return out.slice(0, 50);
}

// ───────── WRITING EXPANDER (EXACTLY 50 TASKS) ─────────
const WRITING_TOPICS: [Level, 'informell' | 'formell', string, string, string, string[]][] = [
  ['A1', 'informell', 'Geburtstagseinladung', 'Laden Sie einen Freund zu Ihrer Geburtstagsfeier ein.', 'Invite a friend to your birthday party.', ['Wann ist die Party?', 'Wo feiern Sie?', 'Was soll der Freund mitbringen?']],
  ['A1', 'informell', 'Entschuldigung für Verspätung', 'Schreiben Sie einer Freundin, dass Sie heute später kommen.', 'Tell a friend you will arrive later today.', ['Warum kommen Sie später?', 'Wann sind Sie da?', 'Vorschlag für den Treffpunkt']],
  ['A1', 'formell', 'Hotelzimmer reservieren', 'Reservieren Sie ein Einzelzimmer für zwei Nächte.', 'Reserve a single room for two nights.', ['Anreise- und Abreisedatum', 'Frühstück gewünscht?', 'Frage nach dem Preis']],
  ['A1', 'formell', 'Sprachkurs anmelden', 'Fragen Sie nach einem Deutschkurs A1.', 'Ask about an A1 German course.', ['Wann beginnt der Kurs?', 'Wie viel kostet er?', 'Wann haben Sie Zeit?']],
  ['A1', 'informell', 'Wochenende planen', 'Planen Sie das Wochenende mit Ihrem Kollegen.', 'Plan the weekend with your colleague.', ['Was möchten Sie machen?', 'Wann treffen Sie sich?', 'Wo treffen Sie sich?']],
  ['A1', 'informell', 'Hilfe beim Umzug', 'Bitten Sie einen Freund um Hilfe beim Umzug.', 'Ask a friend for help moving.', ['Datum und Uhrzeit', 'Adresse der neuen Wohnung', 'Dank und Pizza danach']],
  ['A1', 'formell', 'Arzttermin absagen', 'Sagen Sie Ihren Termin beim Hausarzt ab.', 'Cancel your appointment with your GP.', ['Welcher Termin?', 'Grund (kurz)', 'Bitte um neuen Termin']],
  ['A1', 'informell', 'Urlaubspostkarte', 'Schreiben Sie eine kurze Nachricht aus dem Urlaub.', 'Write a short postcard from vacation.', ['Wo sind Sie?', 'Wie ist das Wetter?', 'Was machen Sie jeden Tag?']],
  ['A1', 'formell', 'Auskunft über Öffnungszeiten', 'Fragen Sie ein Museum nach den Öffnungszeiten.', 'Ask a museum about opening hours.', ['Wann geöffnet am Wochenende?', 'Eintrittspreis?', 'Gibt es Führungen?']],
  ['A1', 'informell', 'Kino-Verabredung', 'Schlagen Sie einen Kinoabend vor.', 'Suggest a movie night.', ['Welcher Film?', 'Tag und Uhrzeit', 'Treffpunkt']],
  ['A1', 'formell', 'Krankmeldung im Kurs', 'Entschuldigen Sie sich bei der Lehrerin für Ihr Fehlen.', 'Excuse yourself to your teacher for missing class.', ['Warum fehlen Sie?', 'Wann kommen Sie wieder?', 'Frage nach Hausaufgaben']],
  ['A1', 'informell', 'Danke für das Geschenk', 'Bedanken Sie sich für ein Geburtstagsgeschenk.', 'Thank a friend for a birthday gift.', ['Wie gefällt Ihnen das Geschenk?', 'Was machen Sie damit?', 'Gegeneinladung']],
  ['A1', 'formell', 'Tisch im Restaurant buchen', 'Reservieren Sie einen Tisch für vier Personen.', 'Reserve a table for four people.', ['Datum und Uhrzeit', 'Anzahl Personen', 'Wunsch: Fenster oder Garten']],
  ['A1', 'informell', 'Neuen Hund vorstellen', 'Erzählen Sie von Ihrem neuen Haustier.', 'Tell about your new pet.', ['Name und Tierart', 'Was frisst es gern?', 'Einladung zum Besuch']],
  ['A1', 'formell', 'Fundbüro Anfrage', 'Sie haben Ihren Schirm im Bus vergessen.', 'You left your umbrella on the bus.', ['Welcher Bus / Datum?', 'Wie sieht der Schirm aus?', 'Ihre Telefonnummer']],
  ['A1', 'informell', 'Rezept teilen', 'Schreiben Sie einem Freund über ein einfaches Rezept.', 'Share a simple recipe idea.', ['Wie heißt das Gericht?', 'Welche Zutaten?', 'Wann kochen wir zusammen?']],
  ['A2', 'formell', 'Wohnungsbesichtigung anfragen', 'Antworten Sie auf eine Wohnungsanzeige.', 'Respond to an apartment listing.', ['Kurz vorstellen (Beruf/Personen)', 'Frage nach Nebenkosten', 'Wunschtermin für Besichtigung']],
  ['A2', 'formell', 'Reklamation: falsche Lieferung', 'Ihr bestellter Stuhl hat eine falsche Farbe.', 'Your ordered chair arrived in the wrong color.', ['Bestellnummer und Datum', 'Problem beschreiben', 'Umtausch fordern']],
  ['A2', 'informell', 'Einladung zur Grillparty', 'Organisieren Sie eine Grillparty im Park.', 'Organize a BBQ in the park.', ['Wann und wo?', 'Wer kommt noch?', 'Was bei schlechtem Wetter?']],
  ['A2', 'formell', 'Termin bei der Bank verschieben', 'Verschieben Sie Ihren Beratungstermin.', 'Postpone your bank consultation.', ['Aktueller Termin', 'Grund der Änderung', 'Zwei Alternativvorschläge']],
  ['A2', 'informell', 'Tipps für die neue Stadt', 'Ein Freund zieht in Ihre Stadt — geben Sie Tipps.', 'Give tips to a friend moving to your city.', ['Gute Viertel / Verkehr', 'Freizeit & Cafés', 'Treffen anbieten']],
  ['A2', 'formell', 'Bestätigung einer Buchung', 'Fragen Sie nach einer fehlenden Buchungsbestätigung.', 'Ask about a missing booking confirmation.', ['Reisedatum', 'Name und Kundennummer', 'Bitte um schnelle E-Mail']],
  ['A2', 'informell', 'Erfahrung im Deutschkurs', 'Berichten Sie von Ihrem neuen Deutschkurs.', 'Report on your new German course.', ['Wie ist die Lehrerin?', 'Was lernen Sie gerade?', 'Empfehlung für den Freund']],
  ['A2', 'formell', 'Kündigung Fitnessstudio', 'Kündigen Sie Ihren Vertrag fristgerecht.', 'Cancel your gym membership on time.', ['Mitgliedsnummer', 'Datum der Kündigung', 'Bitte um schriftliche Bestätigung']],
  ['A2', 'informell', 'Konzertbericht', 'Erzählen Sie von einem tollen Konzert.', 'Write about a great concert.', ['Wo und mit wem?', 'Wie war die Stimmung?', 'Nächstes Event zusammen?']],
  ['A2', 'formell', 'Praktikumsbewerbung (kurz)', 'Bewerben Sie sich um ein zweiwöchiges Praktikum.', 'Apply for a two-week internship.', ['Wer sind Sie?', 'Warum diese Firma?', 'Möglicher Zeitraum']],
  ['A2', 'informell', 'Nachbarn informieren', 'Informieren Sie Ihre Nachbarn über eine kleine Feier.', 'Notify neighbors about a small party.', ['Datum und Uhrzeit', 'Grund der Feier', 'Hinweis auf Lautstärke']],
  ['A2', 'formell', 'Fahrrad mieten im Urlaub', 'Fragen Sie einen Verleih nach zwei Fahrrädern.', 'Ask a rental shop for two bikes.', ['Zeitraum', 'Preise & Helme?', 'Reservierung möglich?']],
  ['A2', 'informell', 'Ratschlag geben: Gesünder leben', 'Ein Freund hat viel Stress — geben Sie Tipps.', 'Advise a stressed friend on healthy habits.', ['Verständnis zeigen', '2 konkrete Tipps (Sport/Schlaf)', 'Gemeinsamer Spaziergang']],
  ['A2', 'formell', 'Nachhilfe anbieten', 'Antworten Sie auf eine Anzeige für Nachhilfe.', 'Respond to a tutoring ad.', ['Ihre Kenntnisse', 'Verfügbare Zeiten', 'Preis pro Stunde']],
  ['A2', 'informell', 'Entschuldigung nach Missverständnis', 'Entschuldigen Sie sich für ein verpasstes Treffen.', 'Apologize for a missed meeting.', ['Ehrlicher Grund', 'Bedauern ausdrücken', 'Neuer Vorschlag']],
  ['B1', 'formell', 'Beschwerde über defektes Produkt', 'Ein neuer Laptop funktioniert nach einer Woche nicht.', 'A new laptop stops working after a week.', ['Kaufdatum & Modell', 'Fehler genau schildern', 'Frist für Reparatur/Ersatz', 'Nächste Schritte']],
  ['B1', 'formell', 'Bewerbung um eine Stelle', 'Bewerben Sie sich auf eine Stellenanzeige als Projektassistent.', 'Apply for a project assistant role.', ['Wo haben Sie die Anzeige gesehen?', 'Ihre Berufserfahrung', 'Stärken (zuverlässig, flexibel)', 'Verfügbarkeit']],
  ['B1', 'informell', 'Meinung: Homeoffice vs. Büro', 'Diskutieren Sie mit einem Freund über mobiles Arbeiten.', 'Discuss remote work vs. office with a friend.', ['Eigene Erfahrung', 'Vorteile von Homeoffice', 'Nachteile von Homeoffice', 'Persönliches Fazit']],
  ['B1', 'formell', 'Anfrage: Sprachprüfung TELC B1', 'Fragen Sie ein Prüfungszentrum nach freien Plätzen.', 'Ask an exam center about open seats.', ['Gewünschter Termin', 'Gebühren & Zahlung', 'Prüfungsablauf', 'Vorbereitungsmaterial']],
  ['B1', 'informell', 'Reaktion auf Umzugsankündigung', 'Ihr Freund zieht ins Ausland — antworten Sie.', 'Reply to a friend moving abroad.', ['Überraschung / Freude', 'Fragen zur neuen Arbeit', 'Wünsche für den Neustart', 'Besuch planen']],
  ['B1', 'formell', 'Mängelanzeige an Vermieter', 'Die Heizung in Ihrer Wohnung fällt regelmäßig aus.', 'The heating keeps failing in your apartment.', ['Seit wann besteht das Problem?', 'Was haben Sie schon geprüft?', 'Bitte um Handwerkertermin', 'Erreichbarkeit']],
  ['B1', 'formell', 'Teilnahme an Konferenz absagen', 'Sagen Sie Ihre geplante Teilnahme an einer Tagung ab.', 'Cancel your scheduled conference attendance.', ['Grund der Absage', 'Kollege als Vertretung?', 'Unterlagen per E-Mail?', 'Dank für Verständnis']],
  ['B1', 'informell', 'Diskussion: Öffentliche Verkehrsmittel', 'Schreiben Sie einen Forumsbeitrag über Autofahren in der Stadt.', 'Write a forum post about cars in the city.', ['Aktuelle Situation', 'Argumente für Bus & Bahn', 'Wann ist ein Auto nötig?', 'Ihr Vorschlag']],
  ['B1', 'formell', 'Anregung an die Schulleitung', 'Schlagen Sie mehr Konversationsübungen im Kurs vor.', 'Suggest more speaking practice to school management.', ['Aktueller Unterricht (Lob)', 'Verbesserungsvorschlag', 'Nutzen für Teilnehmer', 'Bereitschaft zum Gespräch']],
  ['B1', 'informell', 'Ratgeber: Deutsch effektiv lernen', 'Erklären Sie einem Freund Ihre besten Lernmethoden.', 'Explain your best German learning methods.', ['Ihre Routine', 'Nützliche Hilfsmittel', 'Wie man Fehler nutzt', 'Motivation']],
  ['B1', 'formell', 'Bitte um Arbeitszeugnis', 'Bitten Sie Ihren früheren Arbeitgeber um ein Zeugnis.', 'Request a reference letter from a former employer.', ['Beschäftigungszeitraum', 'Wofür brauchen Sie es?', 'Wichtige Aufgaben nennen', 'Versandadresse']],
  ['B1', 'formell', 'Widerspruch gegen Rechnung', 'Eine Telefonrechnung ist deutlich zu hoch.', 'Dispute an unexpectedly high phone bill.', ['Kunden- & Rechnungsnummer', 'Abweichung erklären', 'Bitte um Prüfung', 'Frist setzen']],
  ['B1', 'informell', 'Nachhaltigkeit im Alltag', 'Berichten Sie in einem Blogbeitrag über Müllvermeidung.', 'Write a blog post about reducing waste.', ['Persönliches Ziel', 'Konkrete Maßnahmen', 'Schwierigkeiten dabei', 'Frage an die Leser']],
  ['B1', 'formell', 'Einladung an Geschäftspartner', 'Laden Sie einen Partner zur Produktpräsentation ein.', 'Invite a partner to a product launch.', ['Anlass & Ziel', 'Datum, Ort, Ablauf', 'Anmeldung erbitten', 'Kontakt für Rückfragen']],
  ['B1', 'informell', 'Gesundheit & Work-Life-Balance', 'Tauschen Sie sich über Stressabbau aus.', 'Exchange ideas on reducing stress.', ['Eigener Alltag', 'Welche Hobbys helfen?', 'Meinung zu Sport', 'Gemeinsamer Plan']],
  ['B1', 'formell', 'Anfrage: Kinderbetreuung / Kurs', 'Erkundigen Sie sich nach einem Ferienprogramm für Kinder.', 'Inquire about a children’s holiday program.', ['Alter des Kindes', 'Tagesablauf & Kosten', 'Verpflegung inklusive?', 'Anmeldefrist']],
];

export function expandWritingTasks(existing: WritingTask[]): WritingTask[] {
  const out = [...existing];
  for (let i = 0; i < WRITING_TOPICS.length && out.length < 50; i++) {
    const [level, register, title, germanPrompt, englishInstructions, contentPoints] = WRITING_TOPICS[i];
    const id = `WR-X${String(i + 1).padStart(2, '0')}`;
    const minWords = level === 'A1' ? 35 : level === 'A2' ? 60 : 110;
    const greeting = register === 'formell' ? 'Sehr geehrte Damen und Herren,' : 'Liebe/r Alex,';
    const closing = register === 'formell' ? 'Mit freundlichen Grüßen\n[Dein Name]' : 'Viele Grüße\n[Dein Name]';
    const modelAnswer =
      register === 'formell'
        ? `${greeting}\n\nich schreibe Ihnen wegen des Themas „${title}“. ${germanPrompt}\n\nZu den wichtigsten Punkten: ${contentPoints.map((c, idx) => `(${idx + 1}) ${c} – ich gebe Ihnen dazu gerne alle nötigen Details bekannt.`).join(' ')}\n\nVielen Dank im Voraus für Ihre schnelle Rückmeldung.\n\n${closing}`
        : `${greeting}\n\nwie geht es dir? Ich möchte dir kurz wegen „${title}“ schreiben. ${germanPrompt}\n\n${contentPoints.map((c) => `• ${c} – lass uns das bald genau besprechen!`).join('\n')}\n\nIch freue mich schon auf deine Antwort!\n\n${closing}`;

    out.push({
      id,
      level,
      title,
      register,
      germanPrompt,
      englishInstructions,
      contentPoints,
      minWords,
      structure:
        register === 'formell'
          ? ['Formal greeting + Betreff (subject)', 'Clear reason for writing', 'Cover every content point politely', 'Closing request + Mit freundlichen Grüßen']
          : ['Friendly greeting', 'Warm opening line', 'Address all bullet points naturally', 'Sign-off (Liebe Grüße / Viele Grüße)'],
      usefulPhrases:
        register === 'formell'
          ? ['Ich schreibe Ihnen, weil ...', 'Könnten Sie mir bitte mitteilen, ...?', 'Ich wäre Ihnen sehr dankbar für ...', 'Mit freundlichen Grüßen']
          : ['Vielen Dank für deine Nachricht!', 'Hast du Lust, ...?', 'Sag mir bitte kurz Bescheid!', 'Ich freue mich auf deine Antwort!'],
      sentenceStarters:
        register === 'formell'
          ? ['Sehr geehrte Damen und Herren,', 'Bezüglich Ihres Angebots ...', 'Ich bitte Sie um ...']
          : ['Liebe Grüße aus ...', 'Ich wollte dir sagen, dass ...', 'Wie wäre es, wenn wir ...?'],
      modelAnswer,
      modelTranslation: `Model ${register} ${level} email covering all required content points for "${title}".`,
      commonMistakes: [
        register === 'formell' ? 'Never mix "Sie" and "du" in the same formal email.' : 'Remember verb goes to the end after "weil", "dass", and "wenn".',
        'Do not skip even a single content bullet point — examiners grade completeness!',
      ],
    });
  }
  return out.slice(0, 50);
}

// ───────── SPEAKING EXPANDER (EXACTLY 50 TASKS) ─────────
const SPEAKING_SEEDS: [Level, string, string, string, string][] = [
  ['A1', 'Teil 1', 'Sich vorstellen', 'Stellen Sie sich vor: Name, Land, Wohnort, Sprachen, Beruf, Hobbys.', 'Introduce yourself clearly in 6–7 short sentences.'],
  ['A1', 'Teil 2', 'Thema: Einkaufen', 'Fragen Sie Ihren Partner nach Supermarkt, Brot, Preisen und Lieblingsobst.', 'Form simple W- and Yes/No questions from topic cards.'],
  ['A1', 'Teil 2', 'Thema: Alltag & Zeit', 'Fragen Sie nach Aufstehzeit, Frühstück, Arbeit und Feierabend.', 'Use separable verbs like aufstehen and einkaufen.'],
  ['A1', 'Teil 3', 'Bitte um einen Stift', 'Bitten Sie Ihren Partner höflich um einen Kugelschreiber.', 'Use "Bitte" and "Vielen Dank".'],
  ['A1', 'Teil 3', 'Fenster schließen', 'Es ist kalt — bitten Sie darum, das Fenster zu schließen.', 'Use a polite modal request (Können Sie ...?).'],
  ['A1', 'Teil 2', 'Thema: Familie', 'Stellen Sie Fragen zu Geschwistern, Eltern und Kindern.', 'Keep questions short and clear.'],
  ['A1', 'Teil 3', 'Nach dem Weg fragen', 'Fragen Sie höflich nach dem Weg zum Bahnhof.', 'Remember "Entschuldigung, wo ist ...?".'],
  ['A1', 'Teil 2', 'Thema: Essen & Trinken', 'Fragen Sie nach Lieblingsessen, Kaffee/Tee und Restaurant.', 'React briefly to your partner’s answer.'],
  ['A1', 'Teil 3', 'Foto machen', 'Bitten Sie jemanden, ein Foto von Ihnen zu machen.', 'Polite request with "bitte".'],
  ['A1', 'Teil 2', 'Thema: Freizeit', 'Fragen Sie nach Sport, Musik, Kino und Wochenende.', 'Use "gern" to talk about likes.'],
  ['A1', 'Teil 3', 'Langsamer sprechen', 'Bitten Sie Ihren Partner, langsamer zu sprechen.', 'Essential exam survival phrase!'],
  ['A1', 'Teil 2', 'Thema: Wohnung', 'Fragen Sie nach Zimmerzahl, Balkon, Küche und Miete.', 'Use correct articles (der Balkon, die Küche).'],
  ['A1', 'Teil 3', 'Platz frei?', 'Fragen Sie im Café, ob der Stuhl noch frei ist.', 'Polite everyday German.'],
  ['A1', 'Teil 2', 'Thema: Reisen', 'Fragen Sie nach Urlaub, Zug, Hotel und Wetter.', 'Practice simple past ("war") if comfortable.'],
  ['A1', 'Teil 3', 'Rechnung zahlen', 'Bitten Sie den Kellner um die Rechnung.', 'Say "Die Rechnung, bitte!" or "Zahlen, bitte!".'],
  ['A1', 'Teil 2', 'Thema: Lernen', 'Fragen Sie nach Deutschkurs, Buch, Hausaufgaben und Lehrer.', 'Form clean V2 answers.'],
  ['A2', 'Teil 1', 'Über die eigene Arbeit sprechen', 'Beschreiben Sie Ihren Beruf, Aufgaben und Arbeitszeiten.', 'Use A2 connectors like "und", "aber", "weil".'],
  ['A2', 'Teil 2', 'Mein letzter Urlaub', 'Erzählen Sie im Perfekt von Ihrer letzten Reise.', 'Use haben/sein + Partizip II accurately.'],
  ['A2', 'Teil 3', 'Geburtstag für einen Kollegen planen', 'Planen Sie gemeinsam ein Geschenk und eine kleine Feier.', 'Make suggestions AND respond to your partner.'],
  ['A2', 'Teil 2', 'Einkaufen: online oder im Laden?', 'Sprechen Sie über Ihre Gewohnheiten und Erfahrungen.', 'Compare two simple options.'],
  ['A2', 'Teil 3', 'Wochenendausflug organisieren', 'Wählen Sie Ziel, Verkehrsmittel, Uhrzeit und Verpflegung.', 'Find agreement on all 4 points.'],
  ['A2', 'Teil 2', 'Gesundheit & Sport', 'Wie bleiben Sie fit? Was machen Sie bei Erkältung?', 'Give simple reasons with "weil".'],
  ['A2', 'Teil 3', 'Gemeinsam kochen', 'Entscheiden Sie, was Sie kochen und wer einkauft.', 'Use "Ich kann ... mitbringen".'],
  ['A2', 'Teil 2', 'Medien im Alltag', 'Wie nutzen Sie Handy, Fernsehen und Nachrichten?', 'State frequency (oft, manchmal, selten).'],
  ['A2', 'Teil 3', 'Termin beim Arzt / Sport vereinbaren', 'Suchen Sie einen freien Tag und eine Uhrzeit.', 'Reject politely once, then agree!'],
  ['A2', 'Teil 2', 'Wohnen in Stadt oder Dorf', 'Wo wohnen Sie lieber und warum?', 'Give 2 pros and 1 con.'],
  ['A2', 'Teil 3', 'Wohnung zusammen aufräumen', 'Verteilen Sie die Aufgaben für Samstag.', 'Use "Du kannst ..., ich mache ...".'],
  ['A2', 'Teil 2', 'Öffentliche Verkehrsmittel', 'Wie fahren Sie zur Arbeit oder zum Kurs?', 'Include time expressions (am Morgen, mit dem Bus).'],
  ['A2', 'Teil 3', 'Abschiedsparty vorbereiten', 'Planen Sie Musik, Essen und Einladungen.', 'Wrap up with "Einverstanden!".'],
  ['A2', 'Teil 2', 'Kleidung & Mode', 'Was tragen Sie im Büro und in der Freizeit?', 'Practice adjective endings.'],
  ['A2', 'Teil 3', 'Kino- oder Konzertbesuch planen', 'Vergleichen Sie zwei Veranstaltungen und entscheiden Sie.', 'Use "lieber" to state preference.'],
  ['B1', 'Teil 2', 'Kurzvortrag: Homeoffice', 'Sprechen Sie über Vorteile, Nachteile und Ihre Meinung.', 'Use "Einerseits ..., andererseits ...".'],
  ['B1', 'Teil 3', 'Kursfest organisieren', 'Planen Sie ein Abschiedsfest für den gesamten Deutschkurs.', 'Negotiate budget, location, food, and program.'],
  ['B1', 'Teil 2', 'Diskussion: Brauchen wir ein eigenes Auto?', 'Vertreten Sie Ihre Meinung mit Beispielen.', 'Use "Meiner Meinung nach" + "obwohl".'],
  ['B1', 'Teil 3', 'Nachbarschaftshilfe gründen', 'Planen Sie ein Hilfsprojekt für ältere Nachbarn.', 'Agree on schedule, roles, and advertising.'],
  ['B1', 'Teil 2', 'Digitales Lernen vs. Präsenzkurs', 'Vergleichen Sie beide Lernformen.', 'Add personal experience and a clear conclusion.'],
  ['B1', 'Teil 3', 'Tagesausflug mit Besuchern', 'Planen Sie ein Programm für Gäste aus dem Ausland.', 'Suggest sights, food, transport, and costs.'],
  ['B1', 'Teil 2', 'Social Media im Alltag', 'Chance oder Risiko für junge Menschen?', 'Balance both perspectives objectively.'],
  ['B1', 'Teil 3', 'Umzug eines Freundes koordinieren', 'Verteilen Sie Transporter, Kartons, Helfer und Pausen.', 'Use Konjunktiv II ("Wir könnten ...").'],
  ['B1', 'Teil 2', 'Fremdsprachen lernen', 'Warum ist Mehrsprachigkeit im Beruf wichtig?', 'Support with 2 clear arguments.'],
  ['B1', 'Teil 3', 'Betriebsausflug planen', 'Organisieren Sie einen Team-Tag für 15 Kollegen.', 'Consider weather alternatives!'],
  ['B1', 'Teil 2', 'Nachhaltigkeit & Konsum', 'Wie können wir im Alltag Müll reduzieren?', 'Give concrete, realistic examples.'],
  ['B1', 'Teil 3', 'Wohngemeinschaft suchen', 'Legen Sie Regeln für eine gemeinsame WG fest.', 'Discuss rent, cleaning schedule, and quiet hours.'],
  ['B1', 'Teil 2', 'Arbeit & Freizeit (Work-Life-Balance)', 'Wie trennen Sie Beruf und Privatleben?', 'Use "damit" and "um ... zu".'],
  ['B1', 'Teil 3', 'Sprachcafé eröffnen', 'Planen Sie Ort, Zeit, Themen und Werbung.', 'React actively to your partner’s ideas.'],
  ['B1', 'Teil 2', 'Tourismus in Großstädten', 'Welche Folgen hat Massentourismus?', 'Explain cause and effect clearly.'],
  ['B1', 'Teil 3', 'Gemeinsames Geschenk für Lehrerin', 'Wählen Sie eine Idee und planen Sie das Budget.', 'Reach a polite consensus.'],
];

export function expandSpeakingTasks(existing: SpeakingTask[]): SpeakingTask[] {
  const out = [...existing];
  for (let i = 0; i < SPEAKING_SEEDS.length && out.length < 50; i++) {
    const [level, part, title, prompt, englishGuidance] = SPEAKING_SEEDS[i];
    const id = `SP-X${String(i + 1).padStart(2, '0')}`;
    const usefulPhrases =
      level === 'A1'
        ? ['Entschuldigung, ...', 'Können Sie bitte ...?', 'Ich hätte gern ...', 'Vielen Dank!']
        : level === 'A2'
        ? ['Ich möchte gern ..., weil ...', 'Wie findest du ...?', 'Da habe ich leider keine Zeit, aber ...', 'Einverstanden!']
        : ['Meiner Meinung nach ...', 'Einerseits ..., andererseits ...', 'Wie wäre es, wenn wir ...?', 'Lass uns einen Kompromiss finden.'];
    const sampleAnswer =
      level === 'A1'
        ? `Hallo! Zu diesem Thema (${title}): ${prompt} Entschuldigung, können wir das einfach und klar machen? Ich habe morgen Zeit. Vielen Dank!`
        : level === 'A2'
        ? `Hallo, ich finde das Thema „${title}“ sehr interessant. Normalerweise mache ich das gern mit Freunden, weil es mehr Spaß macht. Am Samstag hätte ich Zeit — passt dir das auch?`
        : `Meiner Meinung nach ist das Thema „${title}“ heute sehr wichtig. Einerseits bietet es viele Vorteile im Alltag, andererseits müssen wir auch mögliche Nachteile berücksichtigen. Wie siehst du das? Ich schlage vor, dass wir eine praktische Lösung suchen.`;

    out.push({
      id,
      level,
      part,
      title,
      prompt,
      englishGuidance,
      usefulPhrases,
      sampleAnswer,
      sampleTranslation: `Model ${level} ${part} spoken response addressing "${title}".`,
      followUpQuestions: [
        { q: 'Können Sie ein konkretes Beispiel nennen?', sampleA: 'Ja, zum Beispiel in meinem eigenen Alltag letzte Woche ...' },
        { q: 'Was würden Sie anders machen?', sampleA: 'Ich würde früher anfangen und alles besser planen.' },
      ],
      pronunciationTip: 'Pause briefly before subordinating conjunctions (weil, dass, obwohl) and emphasize the verb at the end.',
    });
  }
  return out.slice(0, 50);
}

// ───────── FLASHCARDS BUILDER (EXACTLY 2,000 VARIANTS) ─────────
export function buildFlashcards2000(baseCards: FlashcardItem[]): FlashcardItem[] {
  const out: FlashcardItem[] = [];
  const seenFront = new Set<string>();

  const pushCard = (c: FlashcardItem) => {
    if (out.length >= 2000) return;
    const k = `${c.deck}|${c.front.toLowerCase()}`;
    if (seenFront.has(k)) return;
    seenFront.add(k);
    out.push(c);
  };

  // 1. All TELC Schreiben & Sprechen phrases from cheatSheetsData + base telc/preposition cards
  baseCards
    .filter((c) => c.deck === 'TELC Schreiben & Sprechen' || c.deck === 'Prepositions & Cases')
    .forEach(pushCard);

  TELC_PHRASES.forEach((group, gi) => {
    group.phrases.forEach((item, ii) => {
      pushCard({
        id: `FC-TELC-${gi}-${ii}`,
        deck: 'TELC Schreiben & Sprechen',
        level: group.levelTag.includes('B1') ? 'B1' : group.levelTag.includes('A2') ? 'A2' : 'A1',
        front: item.de,
        back: item.en,
        hint: `${group.section} · ${group.category}${item.register ? ` (${item.register})` : ''}`,
      });
    });
  });

  // 2. Balanced Article Gender Drill (der/die/das nouns across A1, A2, B1)
  (['A1', 'A2', 'B1'] as const).forEach((lvl) => {
    const nouns = VOCABULARY_DB.filter(
      (v) => v.level === lvl && v.category === 'noun' && (v.article === 'der' || v.article === 'die' || v.article === 'das')
    ).slice(0, 140);
    nouns.forEach((n) => {
      pushCard({
        id: `FC-ART-${n.id}`,
        deck: 'der / die / das Gender Drill',
        level: n.level,
        front: `___ ${n.german}`,
        back: `${n.article} ${n.german} — ${n.english}${n.plural && n.plural !== '—' ? ` (Pl.: ${n.plural})` : ''}`,
        hint: n.topic,
        example: n.exampleDe,
      });
    });
  });

  // 3. Balanced Verb & Principal-Parts Cards across A1, A2, B1
  (['A1', 'A2', 'B1'] as const).forEach((lvl) => {
    const verbs = VOCABULARY_DB.filter((v) => v.level === lvl && v.category === 'verb').slice(0, 90);
    verbs.forEach((v) => {
      pushCard({
        id: `FC-VRB-${v.id}`,
        deck: 'Verbs & Past Forms',
        level: v.level,
        front: v.german,
        back: `${v.english}${v.verbForms ? ` · ${v.verbForms}` : ''}`,
        hint: v.preposition ? `Preposition: ${v.preposition}` : v.topic,
        example: v.exampleDe,
      });
    });
  });

  // 4. Balanced A1, A2, B1 Essential Vocabulary cards up to exact 2,000
  const byLevel = {
    A1: VOCABULARY_DB.filter((v) => v.level === 'A1'),
    A2: VOCABULARY_DB.filter((v) => v.level === 'A2'),
    B1: VOCABULARY_DB.filter((v) => v.level === 'B1'),
  };
  let idx = 0;
  while (out.length < 2000 && idx < 1000) {
    (['A1', 'A2', 'B1'] as const).forEach((lvl) => {
      const v = byLevel[lvl][idx];
      if (!v || out.length >= 2000) return;
      pushCard({
        id: `FC-VOC-${v.id}`,
        deck: `${v.level} Essential Vocabulary`,
        level: v.level,
        front: `${v.article ? `${v.article} ` : ''}${v.german}`,
        back: `${v.english}${v.plural && v.plural !== '—' ? ` (Pl.: ${v.plural})` : ''}`,
        hint: v.category === 'noun' ? `Noun · ${v.topic}` : v.preposition ? `Prep: ${v.preposition}` : v.topic,
        example: `${v.exampleDe} (${v.exampleEn})`,
      });
    });
    idx++;
  }

  return out.slice(0, 2000);
}
