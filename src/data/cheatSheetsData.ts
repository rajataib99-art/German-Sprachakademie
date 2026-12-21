import { PracticeQuestion } from '../types/academy';

export interface GenderRuleGroup {
  article: 'der' | 'die' | 'das';
  label: string;
  colorClass: string;
  bgClass: string;
  endings: { suffix: string; examples: string; note?: string }[];
  categories: { category: string; examples: string }[];
  exceptions: string[];
}

export const GENDER_RULES: GenderRuleGroup[] = [
  {
    article: 'der',
    label: 'Masculine (Maskulinum)',
    colorClass: 'text-blue-700',
    bgClass: 'bg-blue-50 border-blue-200',
    endings: [
      { suffix: '-er', examples: 'der Lehrer, der Computer, der Drucker, der Teller', note: 'Tools, agents, professions' },
      { suffix: '-ling', examples: 'der Frühling, der Lehrling, der Schmetterling' },
      { suffix: '-ig', examples: 'der Honig, der König, der Käfig' },
      { suffix: '-ich', examples: 'der Teppich, der Pfirsich, der Rettich' },
      { suffix: '-ismus', examples: 'der Tourismus, der Optimismus, der Realismus', note: '100% der' },
      { suffix: '-or', examples: 'der Motor, der Doktor, der Monitor, der Autor' },
      { suffix: '-ant / -ent', examples: 'der Student, der Praktikant, der Lieferant' },
      { suffix: '-ist', examples: 'der Tourist, der Journalist, der Polizist' },
      { suffix: '-ner', examples: 'der Rentner, der Partner, der Gärtner' },
    ],
    categories: [
      { category: 'Male persons & professions', examples: 'der Mann, der Bruder, der Arzt, der Kellner' },
      { category: 'Days, months & seasons', examples: 'der Montag, der Januar, der Sommer, der Herbst' },
      { category: 'Compass directions', examples: 'der Norden, der Süden, der Osten, der Westen' },
      { category: 'Weather & precipitation', examples: 'der Regen, der Schnee, der Wind, der Nebel, der Sturm' },
      { category: 'Car brands', examples: 'der BMW, der Audi, der Mercedes, der Volkswagen' },
      { category: 'Alcoholic drinks (except beer)', examples: 'der Wein, der Wodka, der Sekt, der Whiskey' },
      { category: 'Nouns from verbs without ending', examples: 'der Flug (fliegen), der Schlaf (schlafen), der Besuch (besuchen)' },
    ],
    exceptions: ['das Bier (neuter!)', 'die Nacht (feminine!)', 'die Mutter / die Tochter', 'das Mädchen (diminutive -chen always das!)'],
  },
  {
    article: 'die',
    label: 'Feminine (Femininum)',
    colorClass: 'text-rose-700',
    bgClass: 'bg-rose-50 border-rose-200',
    endings: [
      { suffix: '-ung', examples: 'die Wohnung, die Zeitung, die Meinung, die Übung', note: '100% die' },
      { suffix: '-heit / -keit', examples: 'die Freiheit, die Gesundheit, die Möglichkeit, die Schwierigkeit', note: '100% die' },
      { suffix: '-schaft', examples: 'die Freundschaft, die Wirtschaft, die Gesellschaft', note: '100% die' },
      { suffix: '-tion / -sion', examples: 'die Station, die Situation, die Diskussion, die Information', note: '100% die' },
      { suffix: '-tät', examples: 'die Universität, die Realität, die Qualität', note: '100% die' },
      { suffix: '-ik', examples: 'die Musik, die Politik, die Technik, die Mathematik' },
      { suffix: '-ie', examples: 'die Energie, die Therapie, die Kopie, die Familie' },
      { suffix: '-anz / -enz', examples: 'die Toleranz, die Konferenz, die Intelligenz' },
      { suffix: '-ei', examples: 'die Bäckerei, die Polizei, die Partei, die Datei' },
      { suffix: '-e', examples: 'die Lampe, die Straße, die Blume, die Sprache', note: '~90% die (watch N-Deklination males!)' },
    ],
    categories: [
      { category: 'Female persons & professions', examples: 'die Frau, die Mutter, die Ärztin, die Lehrerin (-in always die)' },
      { category: 'Numbers used as nouns', examples: 'die Eins, die Zwei, die Million, die Milliarde' },
      { category: 'Flowers, trees & most fruits', examples: 'die Rose, die Eiche, die Banane, die Erdbeere (but: der Apfel)' },
      { category: 'Most ships, planes & motorbikes', examples: 'die Titanic, die Boeing, die Ducati' },
    ],
    exceptions: ['der Junge, der Kollege, der Kunde, der Name (male/N-deklination ending in -e)', 'das Ende, das Auge, das Interesse', 'der Apfel, der Pfirsich', 'der Käse (cheese)'],
  },
  {
    article: 'das',
    label: 'Neuter (Neutrum)',
    colorClass: 'text-emerald-700',
    bgClass: 'bg-emerald-50 border-emerald-200',
    endings: [
      { suffix: '-chen / -lein', examples: 'das Mädchen, das Brötchen, das Tischlein, das Kaninchen', note: '100% das (diminutives!)' },
      { suffix: '-ment', examples: 'das Dokument, das Instrument, das Medikament, das Apartment' },
      { suffix: '-um', examples: 'das Zentrum, das Museum, das Datum, das Studium', note: '100% das' },
      { suffix: '-ma', examples: 'das Thema, das Klima, das Drama, das Schema' },
      { suffix: '-nis', examples: 'das Ergebnis, das Zeugnis, das Erlebnis', note: 'Most das (some die: die Erlaubnis)' },
      { suffix: '-tum', examples: 'das Eigentum, das Wachstum, das Christentum' },
      { suffix: '-ing (English loan)', examples: 'das Training, das Meeting, das Marketing, das Shopping' },
    ],
    categories: [
      { category: 'Nominalized infinitives (verb → noun)', examples: 'das Essen, das Lernen, das Leben, das Schwimmen, das Einkaufen' },
      { category: 'Colors as nouns', examples: 'das Rot, das Blau, das Grün, das Schwarz' },
      { category: 'Languages & letters', examples: 'das Deutsch, das Englisch, das A, das B' },
      { category: 'Metals & chemical elements', examples: 'das Gold, das Silber, das Eisen, das Kupfer' },
      { category: 'Hotels, cafés & cinemas', examples: 'das Hilton, das Café, das Kino, das Theater' },
      { category: 'Young animals / children', examples: 'das Baby, das Kind, das Kalb, das Lamm' },
    ],
    exceptions: ['die Erlaubnis, die Kenntnis, die Finsternis (die despite -nis)', 'der Reichtum, der Irrtum (der despite -tum)', 'der Moment (time), der Kommentar', 'die Firma (die despite -ma)'],
  },
];

export const ARTICLES_FULL_TABLE = {
  definite: [
    ['Nominativ (Subject)', 'der', 'die', 'das', 'die'],
    ['Akkusativ (Direct Obj.)', 'den', 'die', 'das', 'die'],
    ['Dativ (Indirect Obj.)', 'dem', 'der', 'dem', 'den + n'],
    ['Genitiv (Possession)', 'des + (e)s', 'der', 'des + (e)s', 'der'],
  ],
  indefinite: [
    ['Nominativ', 'ein', 'eine', 'ein', '— (keine)'],
    ['Akkusativ', 'einen', 'eine', 'ein', '— (keine)'],
    ['Dativ', 'einem', 'einer', 'einem', '— (keinen + n)'],
    ['Genitiv', 'eines + (e)s', 'einer', 'eines + (e)s', '— (keiner)'],
  ],
  negative: [
    ['Nominativ', 'kein', 'keine', 'kein', 'keine'],
    ['Akkusativ', 'keinen', 'keine', 'kein', 'keine'],
    ['Dativ', 'keinem', 'keiner', 'keinem', 'keinen + n'],
    ['Genitiv', 'keines + (e)s', 'keiner', 'keines + (e)s', 'keiner'],
  ],
  possessivePattern: [
    ['ich → mein (my)', 'du → dein (your)', 'er → sein (his)', 'sie → ihr (her)'],
    ['es → sein (its)', 'wir → unser (our)', 'ihr → euer (your pl.)*', 'sie/Sie → ihr/Ihr (their/Your)'],
  ],
};

export const CASE_GUIDE = [
  {
    name: 'Nominativ',
    englishRole: 'Subject (who or what does the action)',
    question: 'Wer? (who) / Was? (what)',
    whenToUse: [
      'The person or thing performing the action of the sentence.',
      'After linking verbs: sein (to be), werden (to become), bleiben (to stay), heißen (to be called).',
    ],
    signalVerbs: 'sein, werden, bleiben, heißen, scheinen',
    examples: [
      { de: 'Der Mann liest ein Buch.', en: 'The man is reading a book.' },
      { de: 'Das ist mein neuer Kollege.', en: 'That is my new colleague.' },
      { de: 'Meine Schwester wird Ärztin.', en: 'My sister is becoming a doctor.' },
    ],
    tip: 'Only one thing in a basic sentence is the subject — ask "Who is doing the verb?"',
  },
  {
    name: 'Akkusativ',
    englishRole: 'Direct Object (who or what receives the action)',
    question: 'Wen? (whom) / Was? (what)',
    whenToUse: [
      'The direct object affected by most transitive verbs (kaufen, essen, sehen, haben, suchen).',
      'After Akkusativ-only prepositions: durch, für, gegen, ohne, um, bis, entlang.',
      'After Two-Way prepositions when there is movement/direction (Wohin?).',
      'Fixed time expressions without a preposition (jeden Tag, nächsten Monat).',
    ],
    signalVerbs: 'haben, brauchen, kaufen, essen, trinken, sehen, lesen, suchen, lieben, kennen, finden',
    examples: [
      { de: 'Ich kaufe den blauen Mantel.', en: 'I am buying the blue coat.' },
      { de: 'Hast du einen Stift für mich?', en: 'Do you have a pen for me?' },
      { de: 'Er stellt die Tasse auf den Tisch.', en: 'He puts the cup onto the table. (Wohin?)' },
    ],
    tip: 'GOOD NEWS: Only MASCULINE changes in Akkusativ (der → den, ein → einen, kein → keinen)! Feminine, neuter, and plural stay identical to Nominativ.',
  },
  {
    name: 'Dativ',
    englishRole: 'Indirect Object (to/for whom the action happens)',
    question: 'Wem? (to/for whom)',
    whenToUse: [
      'The recipient / beneficiary when a verb has two objects (Ich gebe dem Freund das Buch).',
      'After pure Dativ verbs (helfen, danken, gefallen, gehören, passen, schmecken, antworten).',
      'After Dativ-only prepositions: aus, bei, mit, nach, seit, von, zu, gegenüber.',
      'After Two-Way prepositions when indicating static location (Wo?).',
    ],
    signalVerbs: 'helfen, danken, gefallen, gehören, passen, schmecken, antworten, glauben, gratulieren, folgen, wehtun',
    examples: [
      { de: 'Ich helfe der Frau mit den Taschen.', en: 'I help the woman with the bags.' },
      { de: 'Das Kleid gefällt mir sehr gut.', en: 'I really like the dress (it pleases me).' },
      { de: 'Das Buch liegt auf dem Tisch.', en: 'The book is lying on the table. (Wo?)' },
    ],
    tip: 'Memory trick for Dativ articles: "MR. MN" → dem (M), der (F), dem (N), den + -n (Pl.). Add -n to plural nouns if they do not already end in -n or -s!',
  },
  {
    name: 'Genitiv',
    englishRole: 'Possession / "of the ..." (B1+)',
    question: 'Wessen? (whose)',
    whenToUse: [
      'Showing formal ownership or relationship (das Auto des Lehrers = the teacher’s car).',
      'After Genitiv prepositions: wegen, während, trotz, statt/anstatt, innerhalb, außerhalb.',
      'In spoken German, often replaced by "von + Dativ" (das Auto von meinem Bruder).',
    ],
    signalVerbs: 'bedürfen, sich erinnern (uses an+Akk more commonly), gedenken',
    examples: [
      { de: 'Trotz des Regens gehen wir spazieren.', en: 'Despite the rain, we are going for a walk.' },
      { de: 'Während der Arbeit trinke ich keinen Kaffee.', en: 'During work I do not drink coffee.' },
      { de: 'Das Büro meines Chefs ist im dritten Stock.', en: 'My boss’s office is on the third floor.' },
    ],
    tip: 'Masculine & Neuter nouns usually add -s (1+ syllable) or -es (short/ending in -s/-z/-ß/-sch/-t): des Mannes, des Buches, des Kindes.',
  },
];

export const PERSONAL_PRONOUNS_TABLE = {
  headers: ['Person', 'Nominativ (Subject)', 'Akkusativ (Direct)', 'Dativ (Indirect)', 'Reflexiv (Akk / Dat)', 'Possessiv'],
  rows: [
    ['I', 'ich', 'mich', 'mir', 'mich / mir', 'mein(e)'],
    ['you (informal sg.)', 'du', 'dich', 'dir', 'dich / dir', 'dein(e)'],
    ['he', 'er', 'ihn', 'ihm', 'sich / sich', 'sein(e)'],
    ['she', 'sie', 'sie', 'ihr', 'sich / sich', 'ihr(e)'],
    ['it', 'es', 'es', 'ihm', 'sich / sich', 'sein(e)'],
    ['we', 'wir', 'uns', 'uns', 'uns / uns', 'unser(e)'],
    ['you (informal pl.)', 'ihr', 'euch', 'euch', 'euch / euch', 'euer (eure)'],
    ['they', 'sie', 'sie', 'ihnen', 'sich / sich', 'ihr(e)'],
    ['you (formal sg./pl.)', 'Sie', 'Sie', 'Ihnen', 'sich / sich', 'Ihr(e)'],
  ],
};

export const DATIV_VERBS = [
  { verb: 'helfen', meaning: 'to help', example: 'Kann ich Ihnen helfen?', en: 'Can I help you?' },
  { verb: 'danken', meaning: 'to thank', example: 'Ich danke dir für die Hilfe.', en: 'I thank you for the help.' },
  { verb: 'gefallen', meaning: 'to please / like', example: 'Die Wohnung gefällt mir.', en: 'I like the apartment.' },
  { verb: 'gehören', meaning: 'to belong to', example: 'Das Handy gehört meinem Bruder.', en: 'The phone belongs to my brother.' },
  { verb: 'passen', meaning: 'to fit / suit', example: 'Die Jacke passt mir gut.', en: 'The jacket fits me well.' },
  { verb: 'schmecken', meaning: 'to taste good to', example: 'Der Kuchen schmeckt den Kindern.', en: 'The kids like the taste of the cake.' },
  { verb: 'antworten', meaning: 'to answer', example: 'Bitte antworte dem Chef sofort.', en: 'Please answer the boss right away.' },
  { verb: 'glauben', meaning: 'to believe', example: 'Ich glaube dir nicht.', en: 'I don’t believe you.' },
  { verb: 'gratulieren', meaning: 'to congratulate', example: 'Wir gratulieren ihr zum Geburtstag.', en: 'We congratulate her on her birthday.' },
  { verb: 'folgen', meaning: 'to follow', example: 'Folgen Sie bitte dem Schild.', en: 'Please follow the sign.' },
  { verb: 'vertrauen', meaning: 'to trust', example: 'Ich vertraue meinem Arzt.', en: 'I trust my doctor.' },
  { verb: 'fehlen', meaning: 'to be missing / missed', example: 'Du fehlst mir sehr.', en: 'I miss you a lot.' },
  { verb: 'wehtun', meaning: 'to hurt', example: 'Mein Rücken tut mir weh.', en: 'My back hurts.' },
  { verb: 'gelingen', meaning: 'to succeed (B1)', example: 'Der Plan ist uns gelungen.', en: 'Our plan succeeded.' },
  { verb: 'passieren', meaning: 'to happen to', example: 'Was ist dir passiert?', en: 'What happened to you?' },
  { verb: 'verzeihen', meaning: 'to forgive', example: 'Bitte verzeih mir.', en: 'Please forgive me.' },
];

export const AKKUSATIV_VERBS = [
  { verb: 'haben', meaning: 'to have', example: 'Ich habe einen Hund.', en: 'I have a dog.' },
  { verb: 'brauchen', meaning: 'to need', example: 'Wir brauchen einen Termin.', en: 'We need an appointment.' },
  { verb: 'kaufen', meaning: 'to buy', example: 'Sie kauft einen neuen Tisch.', en: 'She is buying a new table.' },
  { verb: 'suchen', meaning: 'to look for', example: 'Ich suche meinen Schlüssel.', en: 'I am looking for my key.' },
  { verb: 'besuchen', meaning: 'to visit (people)', example: 'Wir besuchen unseren Onkel.', en: 'We are visiting our uncle.' },
  { verb: 'kennen', meaning: 'to know (people/places)', example: 'Kennst du diesen Film?', en: 'Do you know this movie?' },
  { verb: 'sehen', meaning: 'to see', example: 'Ich sehe den Bus dort.', en: 'I see the bus over there.' },
  { verb: 'fragen', meaning: 'to ask', example: 'Er fragt den Lehrer.', en: 'He asks the teacher.' },
  { verb: 'verstehen', meaning: 'to understand', example: 'Verstehst du den Text?', en: 'Do you understand the text?' },
  { verb: 'einladen', meaning: 'to invite', example: 'Ich lade meinen Kollegen ein.', en: 'I am inviting my colleague.' },
  { verb: 'anrufen', meaning: 'to call (phone)', example: 'Rufst du mich heute Abend an?', en: 'Are you calling me tonight?' },
  { verb: 'treffen', meaning: 'to meet', example: 'Ich treffe meine Freundin um 18 Uhr.', en: 'I am meeting my friend at 6 pm.' },
];

export const DATIV_AKKUSATIV_VERBS = [
  { verb: 'geben', meaning: 'to give', example: 'Ich gebe dem Kind einen Apfel.', en: 'I give the child an apple.' },
  { verb: 'schenken', meaning: 'to gift', example: 'Sie schenkt ihrem Mann eine Uhr.', en: 'She gifts her husband a watch.' },
  { verb: 'zeigen', meaning: 'to show', example: 'Zeigen Sie mir bitte Ihren Pass.', en: 'Please show me your passport.' },
  { verb: 'erklären', meaning: 'to explain', example: 'Der Lehrer erklärt uns die Regel.', en: 'The teacher explains the rule to us.' },
  { verb: 'schicken / senden', meaning: 'to send', example: 'Ich schicke dir die E-Mail morgen.', en: 'I will send you the email tomorrow.' },
  { verb: 'empfehlen', meaning: 'to recommend', example: 'Der Kellner empfiehlt mir den Fisch.', en: 'The waiter recommends the fish to me.' },
  { verb: 'leihen', meaning: 'to lend', example: 'Kannst du mir 20 Euro leihen?', en: 'Can you lend me 20 euros?' },
  { verb: 'bringen', meaning: 'to bring', example: 'Er bringt seiner Mutter Blumen.', en: 'He brings his mother flowers.' },
  { verb: 'erzählen', meaning: 'to tell (a story)', example: 'Erzählt mir alles über die Reise!', en: 'Tell me everything about the trip!' },
  { verb: 'wünschen', meaning: 'to wish', example: 'Ich wünsche Ihnen viel Erfolg.', en: 'I wish you much success.' },
];

export const PREPOSITIONS_GROUPS = [
  {
    caseName: 'Akkusativ Prepositions',
    memory: 'Mnemonic: "FUDGE-BO" (für, um, durch, gegen, entlang, bis, ohne)',
    items: [
      { prep: 'für', meaning: 'for', example: 'Das Geschenk ist für meinen Vater.' },
      { prep: 'um', meaning: 'around / at (time)', example: 'Der Kurs beginnt um 9 Uhr.' },
      { prep: 'durch', meaning: 'through', example: 'Wir gehen durch den Park.' },
      { prep: 'gegen', meaning: 'against / around', example: 'Er fährt gegen einen Baum.' },
      { prep: 'ohne', meaning: 'without', example: 'Ich trinke Kaffee ohne Zucker.' },
      { prep: 'bis', meaning: 'until / to', example: 'Bis nächsten Montag!' },
      { prep: 'entlang', meaning: 'along (placed after noun!)', example: 'Wir gehen den Fluss entlang.' },
    ],
  },
  {
    caseName: 'Dativ Prepositions',
    memory: 'Mnemonic: "Aus bei mit nach seit von zu (und gegenüber)"',
    items: [
      { prep: 'aus', meaning: 'from (origin) / out of', example: 'Ich komme aus dem Supermarkt.' },
      { prep: 'bei', meaning: 'at / near / with / working at', example: 'Ich wohne bei meinen Eltern.' },
      { prep: 'mit', meaning: 'with / by (transport)', example: 'Sie fährt mit dem Zug zur Arbeit.' },
      { prep: 'nach', meaning: 'to (cities/countries) / after', example: 'Nach der Arbeit gehe ich nach Hause.' },
      { prep: 'seit', meaning: 'since / for (time ongoing)', example: 'Ich lerne seit einem Jahr Deutsch.' },
      { prep: 'von', meaning: 'from / of / by', example: 'Das ist das Auto von meinem Freund.' },
      { prep: 'zu', meaning: 'to (people/places)', example: 'Ich gehe zum (= zu dem) Arzt / zur Bank.' },
      { prep: 'gegenüber', meaning: 'opposite / across from', example: 'Die Post ist dem Bahnhof gegenüber.' },
    ],
  },
  {
    caseName: 'Two-Way Prepositions (Wechselpräpositionen)',
    memory: 'Wo? (static location) → DATIV | Wohin? (movement/direction) → AKKUSATIV',
    items: [
      { prep: 'in', meaning: 'in / into', example: 'Wo? Im (= in dem) Büro. / Wohin? Ins (= in das) Kino.' },
      { prep: 'an', meaning: 'on (vertical) / at', example: 'Das Bild hängt an der Wand (Dat). / Ich hänge es an die Wand (Akk).' },
      { prep: 'auf', meaning: 'on (horizontal) / onto', example: 'Das Handy liegt auf dem Tisch (Dat). / Leg es auf den Tisch (Akk).' },
      { prep: 'unter', meaning: 'under / beneath', example: 'Die Katze schläft unter dem Sofa (Dat).' },
      { prep: 'über', meaning: 'over / above / about', example: 'Die Lampe hängt über dem Tisch (Dat).' },
      { prep: 'vor', meaning: 'in front of / before / ago', example: 'Ich warte vor dem Haus (Dat). / Vor einem Monat (time).' },
      { prep: 'hinter', meaning: 'behind', example: 'Der Parkplatz ist hinter dem Gebäude (Dat).' },
      { prep: 'neben', meaning: 'next to / beside', example: 'Setz dich neben mich (Akk)!' },
      { prep: 'zwischen', meaning: 'between', example: 'Die Bank liegt zwischen der Post und dem Café (Dat).' },
    ],
  },
  {
    caseName: 'Genitiv Prepositions (B1+)',
    memory: 'Used in formal writing and TELC B1 (während, wegen, trotz, statt)',
    items: [
      { prep: 'während', meaning: 'during', example: 'Während des Kurses darf man nicht telefonieren.' },
      { prep: 'wegen', meaning: 'because of', example: 'Wegen des schlechten Wetters bleiben wir zu Hause.' },
      { prep: 'trotz', meaning: 'despite / in spite of', example: 'Trotz der Müdigkeit lernt er weiter.' },
      { prep: '(an)statt', meaning: 'instead of', example: 'Statt eines Kaffees trinke ich heute Tee.' },
      { prep: 'innerhalb', meaning: 'within', example: 'Bitte zahlen Sie innerhalb einer Woche.' },
      { prep: 'außerhalb', meaning: 'outside of', example: 'Das Haus liegt außerhalb der Stadt.' },
    ],
  },
];

export const ADJECTIVE_ENDINGS = {
  weak: {
    title: '1. Weak Declension — After Definite Article (der, die, das, dieser, jeder, welcher)',
    note: 'The article already shows gender & case clearly, so adjectives only take -e or -en!',
    rows: [
      ['Nominativ', 'der alte Mann (-e)', 'die alte Frau (-e)', 'das alte Haus (-e)', 'die alten Leute (-en)'],
      ['Akkusativ', 'den alten Mann (-en)', 'die alte Frau (-e)', 'das alte Haus (-e)', 'die alten Leute (-en)'],
      ['Dativ', 'dem alten Mann (-en)', 'der alten Frau (-en)', 'dem alten Haus (-en)', 'den alten Leuten (-en)'],
      ['Genitiv', 'des alten Mannes (-en)', 'der alten Frau (-en)', 'des alten Hauses (-en)', 'der alten Leute (-en)'],
    ],
  },
  mixed: {
    title: '2. Mixed Declension — After Indefinite / Possessive (ein, kein, mein, dein, sein, ihr, unser)',
    note: 'Where "ein/mein" has NO ending (Nom M, Nom N, Akk N), the adjective borrows the der/das signal (-er, -es)!',
    rows: [
      ['Nominativ', 'ein alter Mann (-er)', 'eine alte Frau (-e)', 'ein altes Haus (-es)', 'meine alten Leute (-en)'],
      ['Akkusativ', 'einen alten Mann (-en)', 'eine alte Frau (-e)', 'ein altes Haus (-es)', 'meine alten Leute (-en)'],
      ['Dativ', 'einem alten Mann (-en)', 'einer alten Frau (-en)', 'einem alten Haus (-en)', 'meinen alten Leuten (-en)'],
      ['Genitiv', 'eines alten Mannes (-en)', 'einer alten Frau (-en)', 'eines alten Hauses (-en)', 'meiner alten Leute (-en)'],
    ],
  },
  strong: {
    title: '3. Strong Declension — NO Article Before the Adjective',
    note: 'The adjective itself copies the ending of der/die/das! (Exception: Genitiv M/N takes -en because noun has -s.)',
    rows: [
      ['Nominativ', 'alter Mann (-er)', 'alte Frau (-e)', 'altes Haus (-es)', 'alte Leute (-e)'],
      ['Akkusativ', 'alten Mann (-en)', 'alte Frau (-e)', 'altes Haus (-es)', 'alte Leute (-e)'],
      ['Dativ', 'altem Mann (-em)', 'alter Frau (-er)', 'altem Haus (-em)', 'alten Leuten (-en)'],
      ['Genitiv', 'alten Mannes (-en)', 'alter Frau (-er)', 'alten Hauses (-en)', 'alter Leute (-er)'],
    ],
  },
};

export interface TelcPhraseGroup {
  section: 'Schreiben' | 'Sprechen Teil 2' | 'Sprechen Teil 3';
  levelTag: string;
  category: string;
  phrases: { de: string; en: string; register?: string }[];
}

export const TELC_PHRASES: TelcPhraseGroup[] = [
  // SCHREIBEN
  {
    section: 'Schreiben',
    levelTag: 'A1 / A2 / B1',
    category: 'Greetings & Closings (Informal vs. Formal)',
    phrases: [
      { de: 'Liebe Anna, / Lieber Paul,', en: 'Dear Anna, / Dear Paul,', register: 'Informell' },
      { de: 'Hallo Julia,', en: 'Hi Julia,', register: 'Informell' },
      { de: 'Sehr geehrte Damen und Herren,', en: 'Dear Sir or Madam,', register: 'Formell' },
      { de: 'Sehr geehrte Frau Müller, / Sehr geehrter Herr Weber,', en: 'Dear Ms. Müller, / Dear Mr. Weber,', register: 'Formell' },
      { de: 'Liebe Grüße / Viele Grüße, [Vorname]', en: 'Best wishes / Kind regards, [First name]', register: 'Informell' },
      { de: 'Mit freundlichen Grüßen, [Vorname Nachname]', en: 'Yours sincerely, [Full name]', register: 'Formell' },
    ],
  },
  {
    section: 'Schreiben',
    levelTag: 'A1 / A2 / B1',
    category: 'Opening Reasons (Why you are writing)',
    phrases: [
      { de: 'vielen Dank für deine/Ihre E-Mail. Ich habe mich sehr gefreut.', en: 'Thank you very much for your email. I was very happy to get it.' },
      { de: 'ich schreibe dir/Ihnen, weil ich eine wichtige Frage habe.', en: 'I am writing to you because I have an important question.' },
      { de: 'leider muss ich unseren Termin am Montag absagen.', en: 'Unfortunately I have to cancel our appointment on Monday.' },
      { de: 'ich möchte mich herzlich für die Einladung bedanken.', en: 'I would like to thank you warmly for the invitation.' },
      { de: 'ich beziehe mich auf Ihre Anzeige im Internet / in der Zeitung.', en: 'I am referring to your advertisement online / in the newspaper.', register: 'B1 Formell' },
      { de: 'leider bin ich mit Ihrem Service / dem Produkt nicht zufrieden.', en: 'Unfortunately I am not satisfied with your service / the product.', register: 'B1 Formell' },
    ],
  },
  {
    section: 'Schreiben',
    levelTag: 'A2 / B1',
    category: 'Making Requests, Apologies & Proposals',
    phrases: [
      { de: 'Könnten Sie mir bitte mitteilen, wann ...?', en: 'Could you please let me know when ...?', register: 'Formell' },
      { de: 'Ich möchte gern einen neuen Termin vereinbaren. Passt es Ihnen am ...?', en: 'I would like to arrange a new appointment. Does ... suit you?', register: 'Formell' },
      { de: 'Es tut mir sehr leid, dass ich nicht kommen kann.', en: 'I am very sorry that I cannot come.' },
      { de: 'Hast du am Wochenende Zeit? Wir könnten zusammen ...', en: 'Do you have time this weekend? We could ... together.', register: 'Informell' },
      { de: 'Bitte geben Sie mir bis Freitag Bescheid.', en: 'Please let me know by Friday.', register: 'Formell' },
      { de: 'Ich bitte Sie um Ihr Verständnis und eine schnelle Antwort.', en: 'Thank you for your understanding and a prompt reply.', register: 'B1 Formell' },
      { de: 'Ich würde mich über eine baldige Rückmeldung sehr freuen.', en: 'I would look forward to hearing from you soon.', register: 'B1 Formell' },
    ],
  },
  // SPRECHEN TEIL 2
  {
    section: 'Sprechen Teil 2',
    levelTag: 'A1 / A2',
    category: 'Asking & Answering Questions / Describing Your Everyday Life',
    phrases: [
      { de: 'Mein Thema heute ist ...', en: 'My topic today is ...' },
      { de: 'Ich möchte dir/Ihnen kurz erzählen, wie ich das mache.', en: 'I would like to briefly tell you how I do this.' },
      { de: 'Auf dem Bild / In dem Text sehe ich ...', en: 'In the picture / text I see ...' },
      { de: 'Ich denke, das ist sehr wichtig, weil ...', en: 'I think that is very important because ...' },
      { de: 'Wie machst du das normalerweise?', en: 'How do you normally do that?' },
      { de: 'Könnten Sie die Frage bitte noch einmal wiederholen?', en: 'Could you please repeat the question once more?' },
    ],
  },
  {
    section: 'Sprechen Teil 2',
    levelTag: 'B1 (Thema präsentieren)',
    category: 'Full B1 Presentation Structure (Über ein Thema sprechen)',
    phrases: [
      { de: 'In meiner Präsentation geht es um das Thema „...“.', en: 'My presentation is about the topic "..." .' },
      { de: 'Zuerst spreche ich über meine persönlichen Erfahrungen.', en: 'First, I will talk about my personal experiences.' },
      { de: 'Aus eigener Erfahrung kann ich sagen, dass ...', en: 'From my own experience I can say that ...' },
      { de: 'In meinem Heimatland ist die Situation so, dass ...', en: 'In my home country, the situation is such that ...' },
      { de: 'Einerseits bietet das den Vorteil, dass ... Andererseits gibt es den Nachteil, dass ...', en: 'On the one hand it offers the advantage that ... On the other hand there is the disadvantage that ...' },
      { de: 'Meiner Meinung nach ... / Ich bin der Meinung, dass ...', en: 'In my opinion ... / I am of the opinion that ...' },
      { de: 'Zusammenfassend lässt sich sagen, dass ...', en: 'In summary, it can be said that ...' },
      { de: 'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?', en: 'Thank you for your attention! Do you have any questions?' },
    ],
  },
  {
    section: 'Sprechen Teil 2',
    levelTag: 'B1 (Auf den Partner reagieren)',
    category: 'Reacting to Your Partner’s Presentation',
    phrases: [
      { de: 'Ich fand deine Präsentation sehr interessant, besonders den Punkt über ...', en: 'I found your presentation very interesting, especially the point about ...' },
      { de: 'Ich sehe das genauso wie du, weil ...', en: 'I see it the same way as you because ...' },
      { de: 'Ich habe eine kurze Frage dazu: Wie findest du ...?', en: 'I have a quick question about that: What do you think about ...?' },
      { de: 'Das stimmt zwar, aber ich finde auch, dass ...', en: 'That is true, but I also think that ...' },
    ],
  },
  // SPRECHEN TEIL 3
  {
    section: 'Sprechen Teil 3',
    levelTag: 'A1 / A2 / B1',
    category: 'Making Suggestions (Vorschläge machen)',
    phrases: [
      { de: 'Wollen wir zusammen ... organisieren / machen?', en: 'Shall we organize / do ... together?' },
      { de: 'Ich habe eine gute Idee: Wir könnten ...', en: 'I have a good idea: We could ...' },
      { de: 'Wie wäre es, wenn wir am Samstag ...?', en: 'How would it be if we ... on Saturday?' },
      { de: 'Was hältst du davon, wenn wir ...?', en: 'What do you think about us ...?' },
      { de: 'Ich schlage vor, dass wir ...', en: 'I suggest that we ...', register: 'B1' },
    ],
  },
  {
    section: 'Sprechen Teil 3',
    levelTag: 'A1 / A2 / B1',
    category: 'Agreeing, Disagreeing & Counter-Proposals',
    phrases: [
      { de: 'Das ist eine super Idee! Ich bin einverstanden.', en: 'That is a great idea! I agree.' },
      { de: 'Ja, das passt mir gut. / Am Samstag habe ich Zeit.', en: 'Yes, that suits me well. / I have time on Saturday.' },
      { de: 'Da bin ich ganz deiner Meinung.', en: 'I completely agree with your opinion.', register: 'B1' },
      { de: 'Das finde ich nicht so gut, weil ich am Sonntag arbeiten muss.', en: 'I do not think that is so good because I have to work on Sunday.' },
      { de: 'Ehrlich gesagt wäre mir ... lieber.', en: 'Honestly, I would prefer ...', register: 'A2 / B1' },
      { de: 'Statt ins Kino zu gehen, könnten wir lieber ...', en: 'Instead of going to the cinema, we could rather ...', register: 'B1' },
    ],
  },
  {
    section: 'Sprechen Teil 3',
    levelTag: 'A1 / A2 / B1',
    category: 'Dividing Tasks & Closing the Plan',
    phrases: [
      { de: 'Ich kann die Getränke besorgen. Und was übernimmst du?', en: 'I can get the drinks. And what will you take care of?' },
      { de: 'Wann und wo genau treffen wir uns?', en: 'When and where exactly shall we meet?' },
      { de: 'Wie viel Geld sollen wir dafür einplanen?', en: 'How much money should we budget for it?' },
      { de: 'Gut, dann machen wir das so! Ich schicke dir noch eine Nachricht.', en: 'Good, let’s do it that way! I’ll send you a message too.' },
      { de: 'Also fassen wir kurz zusammen: Wir treffen uns um ... bei ...', en: 'So let’s briefly summarize: We are meeting at ... at ...', register: 'B1' },
    ],
  },
];

export const WORD_ORDER_CHEAT = [
  {
    name: 'Normal Main Clause (V2 Rule)',
    formula: 'Position 1 (Subject) + POSITION 2 (Conjugated Verb) + Rest',
    example: 'Ich lerne jeden Tag Deutsch.',
    note: 'The conjugated verb MUST always stand in Position 2 (not necessarily the 2nd word — a phrase like "Am Montag" counts as Position 1!).',
  },
  {
    name: 'Inversion (Time/Place First)',
    formula: 'Position 1 (Time/Place) + POSITION 2 (Verb) + Subject + Rest',
    example: 'Morgen gehe ich ins Büro.',
    note: 'NOT "Morgen ich gehe..." — the subject jumps directly behind the verb!',
  },
  {
    name: 'TeKaMoLo (Middle Field Order)',
    formula: 'Temporal (when?) → Kausal (why?) → Modal (how?) → Lokal (where?)',
    example: 'Ich fahre heute (T) wegen des Regens (K) mit dem Bus (M) in die Stadt (L).',
    note: 'Default neutral order in German when combining multiple details.',
  },
  {
    name: 'Satzklammer (Verb Bracket)',
    formula: 'Pos 2 (Modal / Hilfsverb / Prefix Verb) + Middle + End (Infinitiv / Partizip II / Prefix)',
    example: 'Ich muss morgen früh aufstehen. / Ich habe gestern einen Film gesehen.',
    note: 'Separable prefixes, infinitives after modals, and Partizip II always go to the very END.',
  },
  {
    name: 'ADUSO Connectors (Position 0)',
    formula: 'Main clause + , + aber / denn / und / sondern / oder + Subject + Verb',
    example: 'Ich bleibe zu Hause, denn ich bin krank.',
    note: 'These 5 words do NOT change word order — verb stays in Position 2.',
  },
  {
    name: 'Subordinating Connectors (Verb-Final)',
    formula: 'Main clause + , + weil / dass / wenn / obwohl / damit / während / bevor + Subject + ... + VERB',
    example: 'Ich bleibe zu Hause, weil ich krank bin.',
    note: 'Always insert a comma before the connector and send the conjugated verb to the END!',
  },
];

export const CHEAT_SHEET_QUIZZES: Record<string, PracticeQuestion[]> = {
  gender: [
    { id: 'CS-G-1', level: 'A1', topic: 'Gender Rules', category: 'articles', type: 'multiple_choice', question: '___ Freiheit ist sehr wichtig.', options: ['der', 'die', 'das'], answer: 'die', translation: 'Freedom is very important.', explanation: 'All nouns ending in -heit or -keit are 100% feminine (die).', difficulty: 'easy' },
    { id: 'CS-G-2', level: 'A1', topic: 'Gender Rules', category: 'articles', type: 'multiple_choice', question: '___ Mädchen spielt im Garten.', options: ['der', 'die', 'das'], answer: 'das', translation: 'The girl is playing in the garden.', explanation: 'All diminutives ending in -chen or -lein are 100% neuter (das), even for female persons!', difficulty: 'easy' },
    { id: 'CS-G-3', level: 'A1', topic: 'Gender Rules', category: 'articles', type: 'multiple_choice', question: '___ Frühling beginnt im März.', options: ['der', 'die', 'das'], answer: 'der', translation: 'Spring begins in March.', explanation: 'Seasons and nouns ending in -ling are masculine (der).', difficulty: 'easy' },
    { id: 'CS-G-4', level: 'A2', topic: 'Gender Rules', category: 'articles', type: 'multiple_choice', question: '___ Museum öffnet um 10 Uhr.', options: ['der', 'die', 'das'], answer: 'das', translation: 'The museum opens at 10 o’clock.', explanation: 'Nouns ending in -um are 100% neuter (das).', difficulty: 'easy' },
    { id: 'CS-G-5', level: 'A2', topic: 'Gender Rules', category: 'articles', type: 'multiple_choice', question: '___ Zeitung liegt auf dem Tisch.', options: ['der', 'die', 'das'], answer: 'die', translation: 'The newspaper is on the table.', explanation: 'All nouns ending in -ung are 100% feminine (die).', difficulty: 'easy' },
    { id: 'CS-G-6', level: 'B1', topic: 'Gender Rules', category: 'articles', type: 'multiple_choice', question: '___ Tourismus wächst in dieser Stadt.', options: ['der', 'die', 'das'], answer: 'der', translation: 'Tourism is growing in this city.', explanation: 'All nouns ending in -ismus are 100% masculine (der).', difficulty: 'medium' },
  ],
  articles: [
    { id: 'CS-A-1', level: 'A1', topic: 'Articles Table', category: 'articles', type: 'multiple_choice', question: 'Ich suche ___ Schlüssel (der Schlüssel).', options: ['der', 'den', 'dem'], answer: 'den', translation: 'I am looking for the key.', explanation: 'suchen takes Akkusativ. Masculine der → den.', difficulty: 'easy' },
    { id: 'CS-A-2', level: 'A2', topic: 'Articles Table', category: 'articles', type: 'multiple_choice', question: 'Er hilft ___ Frau (die Frau) beim Umzug.', options: ['die', 'der', 'dem'], answer: 'der', translation: 'He helps the woman with the move.', explanation: 'helfen takes Dativ. Feminine die → der.', difficulty: 'easy' },
    { id: 'CS-A-3', level: 'A2', topic: 'Articles Table', category: 'articles', type: 'multiple_choice', question: 'Wir geben ___ Kindern (die Kinder) Bücher.', options: ['die', 'dem', 'den'], answer: 'den', translation: 'We give books to the children.', explanation: 'Plural Dativ is den + -n on the noun (Kindern).', difficulty: 'medium' },
    { id: 'CS-A-4', level: 'A1', topic: 'Articles Table', category: 'articles', type: 'multiple_choice', question: 'Hast du ___ Bruder? (ein Bruder)', options: ['ein', 'einen', 'einem'], answer: 'einen', translation: 'Do you have a brother?', explanation: 'haben takes Akkusativ. Masculine ein → einen.', difficulty: 'easy' },
    { id: 'CS-A-5', level: 'B1', topic: 'Articles Table', category: 'cases', type: 'multiple_choice', question: 'Das ist die Tasche ___ Mannes (der Mann).', options: ['der', 'den', 'des'], answer: 'des', translation: 'That is the man’s bag.', explanation: 'Masculine Genitiv uses des + noun ending -(e)s.', difficulty: 'medium' },
  ],
  cases: [
    { id: 'CS-C-1', level: 'A1', topic: 'Cases', category: 'cases', type: 'multiple_choice', question: 'In "Ich kaufe einen Tisch", which case is "einen Tisch"?', options: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'], answer: 'Akkusativ', translation: 'I buy a table.', explanation: 'It is the direct object answering "Was kaufe ich?" → Akkusativ.', difficulty: 'easy' },
    { id: 'CS-C-2', level: 'A2', topic: 'Cases', category: 'cases', type: 'multiple_choice', question: 'In "Die Jacke passt meinem Vater", which case is "meinem Vater"?', options: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'], answer: 'Dativ', translation: 'The jacket fits my father.', explanation: 'passen is a pure Dativ verb (answering "Wem passt die Jacke?").', difficulty: 'easy' },
    { id: 'CS-C-3', level: 'A1', topic: 'Cases', category: 'cases', type: 'multiple_choice', question: 'In "Das ist mein neuer Lehrer", which case is "mein neuer Lehrer"?', options: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'], answer: 'Nominativ', translation: 'That is my new teacher.', explanation: 'After sein, werden, and bleiben, we always use Nominativ.', difficulty: 'easy' },
    { id: 'CS-C-4', level: 'B1', topic: 'Cases', category: 'cases', type: 'multiple_choice', question: 'In "Trotz des Regens fahren wir los", which case is "des Regens"?', options: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'], answer: 'Genitiv', translation: 'Despite the rain we are setting off.', explanation: 'trotz is a Genitiv preposition.', difficulty: 'medium' },
  ],
  pronouns: [
    { id: 'CS-P-1', level: 'A1', topic: 'Personal Pronouns', category: 'cases', type: 'multiple_choice', question: 'Kennst du ___? (he / er)', options: ['er', 'ihn', 'ihm'], answer: 'ihn', translation: 'Do you know him?', explanation: 'kennen takes Akkusativ. er → ihn.', difficulty: 'easy' },
    { id: 'CS-P-2', level: 'A2', topic: 'Personal Pronouns', category: 'cases', type: 'multiple_choice', question: 'Kannst du ___ bitte helfen? (me / ich)', options: ['ich', 'mich', 'mir'], answer: 'mir', translation: 'Can you please help me?', explanation: 'helfen takes Dativ. ich → mir.', difficulty: 'easy' },
    { id: 'CS-P-3', level: 'A2', topic: 'Personal Pronouns', category: 'cases', type: 'multiple_choice', question: 'Ich danke ___ für die Einladung! (you formal / Sie)', options: ['Sie', 'Ihnen', 'ihr'], answer: 'Ihnen', translation: 'I thank you for the invitation!', explanation: 'danken takes Dativ. Formal Sie → Ihnen (capital I).', difficulty: 'medium' },
    { id: 'CS-P-4', level: 'A2', topic: 'Personal Pronouns', category: 'cases', type: 'multiple_choice', question: 'Wie gefällt ___ die neue Wohnung? (they / sie pl.)', options: ['sie', 'ihr', 'ihnen'], answer: 'ihnen', translation: 'How do they like the new apartment?', explanation: 'gefallen takes Dativ. Plural sie → ihnen (lowercase).', difficulty: 'medium' },
  ],
  verbs: [
    { id: 'CS-V-1', level: 'A2', topic: 'Dativ & Akkusativ Verbs', category: 'cases', type: 'multiple_choice', question: 'Das Buch gehört ___ (my sister / meine Schwester).', options: ['meine Schwester', 'meiner Schwester', 'meinen Schwester'], answer: 'meiner Schwester', translation: 'The book belongs to my sister.', explanation: 'gehören requires Dativ (die → der / meine → meiner).', difficulty: 'easy' },
    { id: 'CS-V-2', level: 'A2', topic: 'Dativ & Akkusativ Verbs', category: 'cases', type: 'multiple_choice', question: 'Ich besuche ___ (my uncle / mein Onkel).', options: ['mein Onkel', 'meinen Onkel', 'meinem Onkel'], answer: 'meinen Onkel', translation: 'I am visiting my uncle.', explanation: 'besuchen is a pure Akkusativ verb (der → den / mein → meinen).', difficulty: 'easy' },
    { id: 'CS-V-3', level: 'A2', topic: 'Dativ & Akkusativ Verbs', category: 'cases', type: 'multiple_choice', question: 'Er schickt ___ (the customer / der Kunde) eine Rechnung.', options: ['der Kunde', 'den Kunden', 'dem Kunden'], answer: 'dem Kunden', translation: 'He sends the customer an invoice.', explanation: 'schicken takes Dativ for the person (recipient) + Akkusativ for the thing (eine Rechnung). Kunde also follows N-Deklination!', difficulty: 'hard' },
    { id: 'CS-V-4', level: 'A2', topic: 'Dativ & Akkusativ Verbs', category: 'cases', type: 'multiple_choice', question: 'Wir gratulieren ___ (our friend / unser Freund) zur Hochzeit.', options: ['unseren Freund', 'unserem Freund', 'unser Freund'], answer: 'unserem Freund', translation: 'We congratulate our friend on the wedding.', explanation: 'gratulieren ALWAYS takes Dativ (unser → unserem).', difficulty: 'medium' },
  ],
  prepositions: [
    { id: 'CS-PR-1', level: 'A1', topic: 'Prepositions', category: 'prepositions', type: 'multiple_choice', question: 'Das Geschenk ist für ___ (mein Bruder).', options: ['mein Bruder', 'meinen Bruder', 'meinem Bruder'], answer: 'meinen Bruder', translation: 'The gift is for my brother.', explanation: 'für ALWAYS takes Akkusativ.', difficulty: 'easy' },
    { id: 'CS-PR-2', level: 'A2', topic: 'Prepositions', category: 'prepositions', type: 'multiple_choice', question: 'Sie fährt jeden Morgen mit ___ Bus.', options: ['der', 'den', 'dem'], answer: 'dem', translation: 'She goes by bus every morning.', explanation: 'mit ALWAYS takes Dativ (der Bus → dem Bus).', difficulty: 'easy' },
    { id: 'CS-PR-3', level: 'A2', topic: 'Prepositions', category: 'prepositions', type: 'multiple_choice', question: 'Wo? Die Tasche steht neben ___ Stuhl.', options: ['der', 'den', 'dem'], answer: 'dem', translation: 'Where? The bag is standing next to the chair.', explanation: 'Static position (Wo?) with two-way preposition neben → Dativ.', difficulty: 'medium' },
    { id: 'CS-PR-4', level: 'A2', topic: 'Prepositions', category: 'prepositions', type: 'multiple_choice', question: 'Wohin? Ich lege das Handy auf ___ Tisch.', options: ['der', 'den', 'dem'], answer: 'den', translation: 'Where to? I put the phone onto the table.', explanation: 'Movement/direction (Wohin?) with two-way preposition auf → Akkusativ.', difficulty: 'medium' },
    { id: 'CS-PR-5', level: 'B1', topic: 'Prepositions', category: 'prepositions', type: 'multiple_choice', question: 'Wegen ___ Staus (der Stau) komme ich später.', options: ['dem', 'den', 'des'], answer: 'des', translation: 'Because of the traffic jam I am arriving later.', explanation: 'wegen takes Genitiv in standard written German (der Stau → des Staus).', difficulty: 'hard' },
  ],
  adjectives: [
    { id: 'CS-ADJ-1', level: 'A2', topic: 'Adjective Endings', category: 'adjectives', type: 'multiple_choice', question: 'Ich kaufe den ___ Pullover (rot).', options: ['rote', 'roten', 'roter'], answer: 'roten', translation: 'I am buying the red sweater.', explanation: 'Weak declension (definite article) + masculine Akkusativ (den) → -en.', difficulty: 'easy' },
    { id: 'CS-ADJ-2', level: 'A2', topic: 'Adjective Endings', category: 'adjectives', type: 'multiple_choice', question: 'Das ist ein ___ Auto (neu).', options: ['neue', 'neues', 'neuen'], answer: 'neues', translation: 'That is a new car.', explanation: 'Mixed declension after "ein" (no ending) + neuter Nominativ → borrow -es from das!', difficulty: 'easy' },
    { id: 'CS-ADJ-3', level: 'B1', topic: 'Adjective Endings', category: 'adjectives', type: 'multiple_choice', question: 'Er trinkt morgens gern ___ Kaffee (heiß).', options: ['heißer', 'heißen', 'heiße'], answer: 'heißen', translation: 'He likes to drink hot coffee in the morning.', explanation: 'Strong declension (no article) + masculine Akkusativ → copy "den" ending → -en.', difficulty: 'medium' },
    { id: 'CS-ADJ-4', level: 'B1', topic: 'Adjective Endings', category: 'adjectives', type: 'multiple_choice', question: 'Wir wohnen in einer ___ Wohnung (ruhig).', options: ['ruhige', 'ruhigen', 'ruhiger'], answer: 'ruhigen', translation: 'We live in a quiet apartment.', explanation: 'After "in einer" (feminine Dativ), ALL adjectives after an article end in -en!', difficulty: 'medium' },
  ],
};
