import {
  DialogueItem,
  FlashcardItem,
  ListeningActivity,
  ReadingPassage,
  SentenceExercise,
  SpeakingTask,
  WritingTask,
} from '../types/academy';
import { VOCABULARY_DB } from './vocabularyData';
import {
  buildFlashcards2000,
  expandReadingPassages,
  expandSpeakingTasks,
  expandWritingTasks,
} from './skillsExpander';
import { expandDialogues500 } from './dialoguesExpander';
import { LISTENING_BANK_A1 } from './listeningBankA1';
import { LISTENING_BANK_A2 } from './listeningBankA2';
import { LISTENING_BANK_B1 } from './listeningBankB1';

// ───────── SENTENCE BUILDER ─────────
export const SENTENCE_EXERCISES: SentenceExercise[] = [
  {
    id: 'SB-A1-1',
    level: 'A1',
    topic: 'Time First (Inversion)',
    rule: 'When a time phrase starts the sentence (Pos 1), the conjugated verb stays at Pos 2 and the subject jumps right behind it.',
    exampleDe: 'Am Montag lerne ich Deutsch.',
    exampleEn: 'On Monday I learn German.',
    breakdown: ['Am Montag (Pos 1: Time)', 'lerne (Pos 2: Verb)', 'ich (Subject)', 'Deutsch (Object)'],
    wrongDe: 'Am Montag ich lerne Deutsch.',
    correctedDe: 'Am Montag lerne ich Deutsch.',
    errorNote: 'Never put both time AND subject before the verb in German!',
    scrambled: ['Deutsch.', 'ich', 'Am Montag', 'lerne'],
    target: 'Am Montag lerne ich Deutsch.',
    englishPrompt: 'On Monday I study German.',
  },
  {
    id: 'SB-A1-2',
    level: 'A1',
    topic: 'Separable Verbs',
    rule: 'In a main clause without a modal, the stem verb sits at Pos 2 and the prefix goes to the very END.',
    exampleDe: 'Ich stehe jeden Tag um sieben Uhr auf.',
    exampleEn: 'I get up every day at seven o’clock.',
    breakdown: ['Ich (Pos 1)', 'stehe (Pos 2: stem)', 'jeden Tag um sieben Uhr (Time)', 'auf (END: prefix)'],
    wrongDe: 'Ich aufstehe jeden Tag um sieben Uhr.',
    correctedDe: 'Ich stehe jeden Tag um sieben Uhr auf.',
    errorNote: 'Split the prefix auf- to the end of the sentence.',
    scrambled: ['auf.', 'stehe', 'jeden Tag', 'Ich', 'früh'],
    target: 'Ich stehe jeden Tag früh auf.',
    englishPrompt: 'I get up early every day.',
  },
  {
    id: 'SB-A1-3',
    level: 'A1',
    topic: 'Modal Verb Bracket',
    rule: 'Put the modal verb at Position 2 and the infinitive action verb at the very END.',
    exampleDe: 'Wir müssen morgen früh ins Büro gehen.',
    exampleEn: 'We have to go to the office early tomorrow.',
    breakdown: ['Wir (Pos 1)', 'müssen (Pos 2: modal)', 'morgen früh ins Büro', 'gehen (END: infinitive)'],
    wrongDe: 'Wir müssen gehen morgen früh ins Büro.',
    correctedDe: 'Wir müssen morgen früh ins Büro gehen.',
    errorNote: 'The second verb always closes the bracket at the end.',
    scrambled: ['gehen.', 'müssen', 'ins Büro', 'Wir', 'morgen'],
    target: 'Wir müssen morgen ins Büro gehen.',
    englishPrompt: 'We must go to the office tomorrow.',
  },
  {
    id: 'SB-A2-1',
    level: 'A2',
    topic: 'Subordinate Clause (weil)',
    rule: 'weil kicks the conjugated verb all the way to the very END of the clause after a comma.',
    exampleDe: 'Ich bleibe heute zu Hause, weil ich krank bin.',
    exampleEn: 'I am staying at home today because I am sick.',
    breakdown: ['Ich bleibe heute zu Hause,', 'weil (connector)', 'ich krank', 'bin (END: verb)'],
    wrongDe: 'Ich bleibe heute zu Hause, weil ich bin krank.',
    correctedDe: 'Ich bleibe heute zu Hause, weil ich krank bin.',
    errorNote: 'In a weil-clause, "bin" must go to the end.',
    scrambled: ['bin.', 'weil', 'müde', 'ich', 'Ich gehe früh ins Bett,'],
    target: 'Ich gehe früh ins Bett, weil ich müde bin.',
    englishPrompt: 'I am going to bed early because I am tired.',
  },
  {
    id: 'SB-A2-2',
    level: 'A2',
    topic: 'TeKaMoLo (Time-Cause-Manner-Place)',
    rule: 'In the middle of a German clause, place Time → Cause → Manner → Place in that order.',
    exampleDe: 'Er fährt morgen mit dem Zug nach München.',
    exampleEn: 'He is traveling to Munich by train tomorrow.',
    breakdown: ['Er fährt', 'morgen (T)', 'mit dem Zug (M)', 'nach München (L)'],
    wrongDe: 'Er fährt nach München morgen mit dem Zug.',
    correctedDe: 'Er fährt morgen mit dem Zug nach München.',
    errorNote: 'Put Temporal (morgen) before Modal (mit dem Zug) and Lokal (nach München).',
    scrambled: ['nach München.', 'morgen', 'Er', 'mit dem Zug', 'fährt'],
    target: 'Er fährt morgen mit dem Zug nach München.',
    englishPrompt: 'He is traveling to Munich by train tomorrow.',
  },
  {
    id: 'SB-B1-1',
    level: 'B1',
    topic: 'Verb-Comma-Verb (Leading obwohl)',
    rule: 'When a subordinate clause starts the sentence, the main clause starts immediately with its conjugated verb.',
    exampleDe: 'Obwohl es regnet, gehen wir spazieren.',
    exampleEn: 'Although it is raining, we are going for a walk.',
    breakdown: ['Obwohl es regnet, (Pos 1 clause)', 'gehen (Pos 2: verb!)', 'wir (Subject)', 'spazieren.'],
    wrongDe: 'Obwohl es regnet, wir gehen spazieren.',
    correctedDe: 'Obwohl es regnet, gehen wir spazieren.',
    errorNote: 'Remember Verb-Comma-Verb: ...regnet, gehen wir...',
    scrambled: ['spazieren.', 'Obwohl es regnet,', 'wir', 'gehen'],
    target: 'Obwohl es regnet, gehen wir spazieren.',
    englishPrompt: 'Although it is raining, we are going for a walk.',
  },
  {
    id: 'SB-B1-2',
    level: 'B1',
    topic: 'Infinitive Clause (um ... zu)',
    rule: 'When both parts have the same subject, express purpose with comma + um + ... + zu + infinitive.',
    exampleDe: 'Ich lerne täglich Deutsch, um die Prüfung zu bestehen.',
    exampleEn: 'I study German daily in order to pass the exam.',
    breakdown: ['Ich lerne täglich Deutsch,', 'um', 'die Prüfung', 'zu bestehen.'],
    wrongDe: 'Ich lerne täglich Deutsch, um zu bestehen die Prüfung.',
    correctedDe: 'Ich lerne täglich Deutsch, um die Prüfung zu bestehen.',
    errorNote: 'Keep the object inside the bracket before "zu bestehen".',
    scrambled: ['zu bestehen.', 'um', 'Ich lerne Deutsch,', 'die Prüfung'],
    target: 'Ich lerne Deutsch, um die Prüfung zu bestehen.',
    englishPrompt: 'I study German in order to pass the exam.',
  },
];

// ───────── READING PASSAGES ─────────
const RAW_READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'RD-A1-1',
    level: 'A1',
    title: 'Einladung zur Geburtstagsparty',
    format: 'Informal Email',
    germanText: `Liebe Sofia,

am Samstag habe ich Geburtstag! Ich mache eine kleine Party bei mir zu Hause in der Hauptstraße 12. Wir fangen um 18:00 Uhr an. Es gibt Pizza, Salat und Kuchen. Getränke kaufe ich ein, aber bring bitte gute Laune mit!

Kannst du kommen? Schreib mir bitte bis Donnerstag eine kurze Nachricht.

Liebe Grüße
Jonas`,
    englishTranslation: `Dear Sofia,

Saturday is my birthday! I am throwing a small party at my place at Hauptstraße 12. We start at 6:00 pm. There will be pizza, salad, and cake. I am buying the drinks, but please bring a good mood!

Can you come? Please write me a short message by Thursday.

Best wishes,
Jonas`,
    vocabNotes: [
      { word: 'anfangen', meaning: 'to start (separable)' },
      { word: 'gute Laune', meaning: 'good mood' },
      { word: 'bis Donnerstag', meaning: 'by Thursday' },
    ],
    grammarHighlights: ['Separable verbs: Wir fangen ... an / kaufe ... ein / bring ... mit', 'Preposition "am" with days (am Samstag)'],
    questions: [
      { id: 'RD-A1-1-Q1', question: 'Wo findet die Party statt?', options: ['In einem Restaurant', 'Bei Jonas zu Hause', 'Im Park'], correctIndex: 1, explanation: 'Jonas writes "bei mir zu Hause in der Hauptstraße 12".' },
      { id: 'RD-A1-1-Q2', question: 'Was soll Sofia mitbringen?', options: ['Getränke', 'Kuchen', 'Gute Laune'], correctIndex: 2, explanation: 'Jonas buys the drinks and asks Sofia to bring "gute Laune".' },
    ],
  },
  {
    id: 'RD-A1-2',
    level: 'A1',
    title: 'Öffnungszeiten der Stadtbibliothek',
    format: 'Public Notice',
    germanText: `Stadtbibliothek Mitte — Informationen für Besucher

Montag: geschlossen
Dienstag bis Freitag: 10:00 – 19:00 Uhr
Samstag: 10:00 – 15:00 Uhr
Sonntag: geschlossen

Die Anmeldung ist für Kinder und Studierende kostenlos. Erwachsene zahlen 20 Euro pro Jahr. Sie können bis zu 15 Medien für vier Wochen ausleihen.`,
    englishTranslation: `City Library Mitte — Visitor Information

Monday: closed
Tuesday to Friday: 10:00 am – 7:00 pm
Saturday: 10:00 am – 3:00 pm
Sunday: closed

Registration is free for children and students. Adults pay 20 euros per year. You can borrow up to 15 items for four weeks.`,
    vocabNotes: [
      { word: 'die Anmeldung', meaning: 'registration' },
      { word: 'kostenlos', meaning: 'free of charge' },
      { word: 'ausleihen', meaning: 'to borrow' },
    ],
    grammarHighlights: ['Time ranges: "bis" and "für vier Wochen" (Akkusativ)'],
    questions: [
      { id: 'RD-A1-2-Q1', question: 'Wann ist die Bibliothek geschlossen?', options: ['Samstag und Sonntag', 'Montag und Sonntag', 'Nur am Sonntag'], correctIndex: 1, explanation: 'The notice states Monday and Sunday are closed.' },
      { id: 'RD-A1-2-Q2', question: 'Wie viel bezahlen Studierende für die Anmeldung?', options: ['20 Euro', '15 Euro', 'Nichts (kostenlos)'], correctIndex: 2, explanation: '"für Kinder und Studierende kostenlos".' },
    ],
  },
  {
    id: 'RD-A2-1',
    level: 'A2',
    title: 'Schöne Tage in den Alpen',
    format: 'Holiday Report',
    germanText: `Hallo Markus,

wir sind gestern aus unserem Urlaub im Allgäu zurückgekommen. Obwohl es am ersten Tag stark geregnet hat, war die ganze Woche wunderbar. Wir haben in einer kleinen Ferienwohnung gewohnt, die direkt neben einem ruhigen See lag. Jeden Morgen haben wir frische Brötchen beim Bäcker geholt und danach lange Wanderungen in den Bergen gemacht.

Das Beste war die Fahrt mit der Seilbahn auf den höchsten Berg. Von dort oben konnte man sogar bis nach Österreich sehen! Hast du nächste Woche Zeit für einen Kaffee? Dann zeige ich dir die Fotos.

Viele Grüße
Katrin`,
    englishTranslation: `Hi Markus,

We returned yesterday from our holiday in the Allgäu. Although it rained heavily on the first day, the whole week was wonderful. We stayed in a small holiday apartment right next to a quiet lake. Every morning we got fresh rolls at the bakery and afterwards took long hikes in the mountains.

The best part was the cable car ride up the highest mountain. From up there you could even see as far as Austria! Do you have time for a coffee next week? Then I will show you the photos.

Best regards,
Katrin`,
    vocabNotes: [
      { word: 'die Ferienwohnung', meaning: 'holiday apartment' },
      { word: 'die Wanderung', meaning: 'hike' },
      { word: 'die Seilbahn', meaning: 'cable car' },
    ],
    grammarHighlights: ['Perfekt with sein: sind zurückgekommen', 'Two-way prep Wo?: neben einem ruhigen See (Dativ)'],
    questions: [
      { id: 'RD-A2-1-Q1', question: 'Wie war das Wetter am ersten Tag?', options: ['Sehr sonnig', 'Es hat stark geregnet', 'Es hat geschneit'], correctIndex: 1, explanation: '"Obwohl es am ersten Tag stark geregnet hat..."' },
      { id: 'RD-A2-1-Q2', question: 'Warum möchte Katrin Markus treffen?', options: ['Um gemeinsam zu wandern', 'Um ihm die Urlaubsfotos zu zeigen', 'Um ein Hotel zu buchen'], correctIndex: 1, explanation: 'She says "Dann zeige ich dir die Fotos."' },
    ],
  },
  {
    id: 'RD-B1-1',
    level: 'B1',
    title: 'Homeoffice: Revolution oder Herausforderung?',
    format: 'Opinion Article',
    germanText: `Seit einigen Jahren arbeiten immer mehr Angestellte zumindest teilweise von zu Hause aus. Eine aktuelle Umfrage zeigt, dass über 70 Prozent der Befragten dieses Modell als großen Vorteil betrachten. Besonders geschätzt wird die eingesparte Pendelzeit, die sich positiv auf die Vereinbarkeit von Familie und Beruf auswirkt. Viele berichten außerdem, dass sie in ruhiger Umgebung konzentrierter arbeiten können.

Allerdings warnen Arbeitspsychologen vor den Schattenseiten. Wer selten ins Büro kommt, verliert leichter den persönlichen Kontakt zu Kolleginnen und Kollegen. Auch die Grenze zwischen Arbeit und Freizeit verschwimmt oft, weil man abends schnell noch eine E-Mail beantwortet. Daher setzen immer mehr Unternehmen auf hybride Modelle: Zwei bis drei Tage im Büro, der Rest flexibel zu Hause.`,
    englishTranslation: `For several years, more and more employees have been working at least partially from home. A current survey shows that over 70 percent of respondents view this model as a major advantage. Especially valued is the saved commuting time, which has a positive effect on balancing family and career. Many also report that they can work more concentratedly in a quiet environment.

However, workplace psychologists warn of the downsides. Those who rarely come to the office more easily lose personal contact with colleagues. The boundary between work and free time also often blurs because people quickly answer one more email in the evening. Therefore, more and more companies rely on hybrid models: two to three days in the office, the rest flexibly at home.`,
    vocabNotes: [
      { word: 'die Pendelzeit', meaning: 'commuting time' },
      { word: 'die Vereinbarkeit', meaning: 'compatibility / balance' },
      { word: 'verschwimmen', meaning: 'to blur' },
    ],
    grammarHighlights: ['Passive voice: Besonders geschätzt wird die eingesparte Pendelzeit', 'Conjunction "allerdings" and "daher" with inversion'],
    questions: [
      { id: 'RD-B1-1-Q1', question: 'Was gilt laut Umfrage als besonderer Vorteil des Homeoffice?', options: ['Höheres Gehalt', 'Eingesparte Pendelzeit', 'Weniger Meetings'], correctIndex: 1, explanation: 'The text states the saved commuting time is particularly valued.' },
      { id: 'RD-B1-1-Q2', question: 'Welche Lösung bevorzugen immer mehr Unternehmen?', options: ['Reines Homeoffice', 'Tägliche Präsenzpflicht', 'Hybride Arbeitsmodelle'], correctIndex: 2, explanation: '"Daher setzen immer mehr Unternehmen auf hybride Modelle..."' },
    ],
  },
];

export const READING_PASSAGES: ReadingPassage[] = expandReadingPassages(RAW_READING_PASSAGES);

// ───────── LISTENING ACTIVITIES (150 total: 50 A1 + 50 A2 + 50 B1) ─────────
const RAW_LISTENING_ACTIVITIES: ListeningActivity[] = [
  {
    id: 'LS-A1-1',
    level: 'A1',
    title: 'Durchsage am Hauptbahnhof',
    situation: 'Train station announcement about a platform change',
    speakers: 'Ansage (Announcer)',
    scriptLines: [
      { speaker: 'Ansage', de: 'Achtung am Gleis 4. Der ICE 572 nach Frankfurt hat heute ungefähr fünfzehn Minuten Verspätung.', en: 'Attention on platform 4. The ICE 572 to Frankfurt is delayed by about fifteen minutes today.' },
      { speaker: 'Ansage', de: 'Bitte beachten Sie: Der Zug fährt heute ausnahmsweise von Gleis 7 ab. Ich wiederhole: Gleis 7.', en: 'Please note: Today exceptionally the train departs from platform 7. I repeat: platform 7.' },
    ],
    vocabNotes: [
      { word: 'das Gleis', meaning: 'platform / track' },
      { word: 'die Verspätung', meaning: 'delay' },
      { word: 'ausnahmsweise', meaning: 'as an exception' },
    ],
    questions: [
      { id: 'LS-A1-1-Q1', question: 'Wie viel Verspätung hat der ICE 572?', options: ['5 Minuten', '15 Minuten', '50 Minuten'], correctIndex: 1, explanation: 'The announcement says "ungefähr fünfzehn Minuten Verspätung".' },
      { id: 'LS-A1-1-Q2', question: 'Von welchem Gleis fährt der Zug heute ab?', options: ['Gleis 4', 'Gleis 5', 'Gleis 7'], correctIndex: 2, explanation: 'It changed from platform 4 to platform 7.' },
    ],
  },
  {
    id: 'LS-A2-1',
    level: 'A2',
    title: 'Termin beim Zahnarzt',
    situation: 'Phone call to reschedule a dentist appointment',
    speakers: 'Praxis · Herr Lindner',
    scriptLines: [
      { speaker: 'Praxis', de: 'Zahnarztpraxis Dr. Klein, guten Tag. Was kann ich für Sie tun?', en: 'Dr. Klein’s dental practice, good day. How can I help you?' },
      { speaker: 'Herr Lindner', de: 'Guten Tag, hier ist Lindner. Ich habe morgen um 10 Uhr einen Termin, muss ihn aber leider verschieben, weil ich geschäftlich unterwegs bin.', en: 'Good day, this is Lindner. I have an appointment tomorrow at 10 am, but unfortunately I have to reschedule because I am away on business.' },
      { speaker: 'Praxis', de: 'Kein Problem. Passt es Ihnen am Freitag um 14 Uhr 30?', en: 'No problem. Does Friday at 2:30 pm suit you?' },
      { speaker: 'Herr Lindner', de: 'Freitag um halb drei ist perfekt. Vielen Dank!', en: 'Friday at half past two is perfect. Thank you very much!' },
    ],
    vocabNotes: [
      { word: 'geschäftlich unterwegs', meaning: 'away on business' },
      { word: 'Passt es Ihnen...?', meaning: 'Does ... suit you?' },
    ],
    questions: [
      { id: 'LS-A2-1-Q1', question: 'Warum verschiebt Herr Lindner den Termin?', options: ['Er ist krank', 'Er ist geschäftlich unterwegs', 'Er hat keinen Parkplatz'], correctIndex: 1, explanation: 'He says "weil ich geschäftlich unterwegs bin".' },
      { id: 'LS-A2-1-Q2', question: 'Wann ist der neue Termin?', options: ['Freitag um 14:30 Uhr', 'Donnerstag um 10:00 Uhr', 'Freitag um 15:30 Uhr'], correctIndex: 0, explanation: '"am Freitag um 14 Uhr 30 / halb drei".' },
    ],
  },
  {
    id: 'LS-B1-1',
    level: 'B1',
    title: 'Radiointerview: Ehrenamt in der Stadt',
    situation: 'Short radio interview about volunteering',
    speakers: 'Moderatorin · Thomas',
    scriptLines: [
      { speaker: 'Moderatorin', de: 'Thomas, du engagierst dich seit zwei Jahren ehrenamtlich in einem Nachbarschaftszentrum. Wie kam es dazu?', en: 'Thomas, you have been volunteering at a neighborhood center for two years. How did that happen?' },
      { speaker: 'Thomas', de: 'Als ich neu in die Stadt zog, kannte ich kaum jemanden. Ich wollte Menschen kennenlernen und gleichzeitig etwas Sinnvolles tun. Heute gebe ich zweimal pro Woche Sprachhilfe für Geflüchtete.', en: 'When I moved to the city, I barely knew anyone. I wanted to meet people and at the same time do something meaningful. Today I give language help for refugees twice a week.' },
      { speaker: 'Moderatorin', de: 'Und was nimmst du persönlich daraus mit?', en: 'And what do you personally take away from it?' },
      { speaker: 'Thomas', de: 'Man lernt nicht nur andere Kulturen kennen, sondern merkt auch, wie sehr kleine Gesten den Alltag verändern können.', en: 'You not only get to know other cultures, but also notice how much small gestures can change everyday life.' },
    ],
    vocabNotes: [
      { word: 'sich ehrenamtlich engagieren', meaning: 'to volunteer' },
      { word: 'kaum jemanden', meaning: 'hardly anyone' },
    ],
    questions: [
      { id: 'LS-B1-1-Q1', question: 'Was macht Thomas im Nachbarschaftszentrum?', options: ['Er kocht täglich', 'Er gibt zweimal pro Woche Sprachhilfe', 'Er repariert Fahrräder'], correctIndex: 1, explanation: '"zweimal pro Woche Sprachhilfe".' },
      { id: 'LS-B1-1-Q2', question: 'Warum hat er ursprünglich angefangen?', options: ['Für eine bessere Bezahlung', 'Um Menschen kennenzulernen und etwas Sinnvolles zu tun', 'Wegen eines Praktikums'], correctIndex: 1, explanation: 'He wanted to meet people in a new city and do something meaningful.' },
    ],
  },
];

export const LISTENING_ACTIVITIES: ListeningActivity[] = [
  RAW_LISTENING_ACTIVITIES[0],
  ...LISTENING_BANK_A1,
  RAW_LISTENING_ACTIVITIES[1],
  ...LISTENING_BANK_A2,
  RAW_LISTENING_ACTIVITIES[2],
  ...LISTENING_BANK_B1,
];

// ───────── WRITING TASKS ─────────
const RAW_WRITING_TASKS: WritingTask[] = [
  {
    id: 'WR-A1-1',
    level: 'A1',
    title: 'Einladung zu einem gemeinsamen Abendessen',
    register: 'informell',
    germanPrompt: 'Schreiben Sie eine kurze E-Mail an Ihren Freund Lukas. Laden Sie ihn zum Abendessen ein.',
    englishInstructions: 'Write a short informal email (35–50 words) covering all 3 content points below.',
    contentPoints: [
      'Warum schreiben Sie? (Einladung zum Abendessen)',
      'Wann und wo? (Tag, Uhrzeit, Adresse)',
      'Was soll Lukas mitbringen?',
    ],
    minWords: 30,
    structure: ['Greeting (Lieber Lukas,)', 'Reason for writing', 'Day, time & place', 'Question about bringing something', 'Warm closing + your name'],
    usefulPhrases: ['Hast du am Samstag Zeit?', 'Ich möchte dich herzlich einladen.', 'Wir treffen uns um 19 Uhr bei mir.', 'Kannst du bitte ... mitbringen?'],
    sentenceStarters: ['Lieber Lukas, ich schreibe dir, weil ...', 'Hast du am ... Zeit?', 'Schreib mir bitte bald!'],
    modelAnswer: `Lieber Lukas,

hast du am Samstag Zeit? Ich möchte dich herzlich zum Abendessen einladen. Wir treffen uns um 19:00 Uhr bei mir zu Hause in der Goethestraße 5. Ich koche Pasta. Kannst du bitte eine Flasche Saft mitbringen?

Gib mir bitte bis Freitag Bescheid.

Liebe Grüße
Alex`,
    modelTranslation: `Dear Lukas, do you have time on Saturday? I would warmly like to invite you to dinner. We meet at 7:00 pm at my place at Goethestraße 5. I am cooking pasta. Could you please bring a bottle of juice? Please let me know by Friday. Best wishes, Alex`,
    commonMistakes: ['Forgetting lowercase after comma in greeting: "Lieber Lukas, hast du..."', 'Using "Sie" instead of "du" with a friend.'],
  },
  {
    id: 'WR-A2-1',
    level: 'A2',
    title: 'Sprachkurs-Termin absagen',
    register: 'formell',
    germanPrompt: 'Sie können nächste Woche nicht zum Deutschkurs kommen. Schreiben Sie eine E-Mail an Ihre Lehrerin, Frau Becker.',
    englishInstructions: 'Write a polite formal email (50–70 words) to your teacher covering all required points.',
    contentPoints: [
      'Entschuldigen Sie sich und nennen Sie den Grund.',
      'Fragen Sie nach den Hausaufgaben.',
      'Sagen Sie, wann Sie wieder kommen.',
    ],
    minWords: 45,
    structure: ['Sehr geehrte Frau Becker,', 'Apology + reason with weil', 'Question about homework', 'Return date', 'Mit freundlichen Grüßen + Full name'],
    usefulPhrases: ['leider kann ich ... nicht am Unterricht teilnehmen', 'Könnten Sie mir bitte die Hausaufgaben schicken?', 'Ab nächsten Montag bin ich wieder da.'],
    sentenceStarters: ['Sehr geehrte Frau Becker, leider muss ich Ihnen mitteilen, dass ...'],
    modelAnswer: `Sehr geehrte Frau Becker,

leider kann ich diese Woche am Mittwoch und Donnerstag nicht zum Deutschkurs kommen, weil ich eine wichtige Dienstreise nach Wien habe. Es tut mir sehr leid.

Könnten Sie mir bitte kurz schreiben, welche Hausaufgaben wir für nächste Woche machen sollen? Ich möchte sie zu Hause nachholen. Am kommenden Montag bin ich wieder pünktlich im Unterricht.

Vielen Dank im Voraus und mit freundlichen Grüßen
Alex Kumar`,
    modelTranslation: `Dear Ms. Becker, unfortunately I cannot come to German class this Wednesday and Thursday because I have an important business trip to Vienna. I am very sorry. Could you please briefly write which homework we should do for next week? I would like to catch up at home. Next Monday I will be back in class on time. Thank you in advance and kind regards, Alex Kumar`,
    commonMistakes: ['Mixing "du" and "Sie" in the same email.', 'Putting the verb right after "weil" instead of at the end.'],
  },
  {
    id: 'WR-B1-1',
    level: 'B1',
    title: 'Reklamation über ein defektes Produkt',
    register: 'formell',
    germanPrompt: 'Sie haben online einen neuen Laptop bestellt, aber der Bildschirm ist defekt. Schreiben Sie eine Beschwerde-E-Mail an den Kundenservice.',
    englishInstructions: 'Write a formal complaint email (90–120 words) addressing every point clearly and politely.',
    contentPoints: [
      'Bestelldatum und Produkt nennen.',
      'Das Problem genau beschreiben.',
      'Eine klare Lösung fordern (Umtausch oder Geld zurück).',
      'Eine Frist setzen.',
    ],
    minWords: 80,
    structure: ['Sehr geehrte Damen und Herren,', 'Reference order number & date', 'Describe the defect factually', 'Request replacement or refund + deadline', 'Formal closing'],
    usefulPhrases: ['Ich beziehe mich auf meine Bestellung vom ...', 'Zu meiner großen Enttäuschung musste ich feststellen, dass ...', 'Ich bitte Sie, das Gerät innerhalb von zehn Tagen umzutauschen.'],
    sentenceStarters: ['Sehr geehrte Damen und Herren, am ... habe ich in Ihrem Online-Shop ... bestellt.'],
    modelAnswer: `Sehr geehrte Damen und Herren,

am 4. Mai habe ich in Ihrem Online-Shop den Laptop „NovaBook Pro“ (Bestellnummer 48291) bestellt. Das Paket kam gestern pünktlich an, jedoch musste ich zu meiner Enttäuschung feststellen, dass der Bildschirm einen großen Riss hat und das Gerät nicht startet.

Da ich den Laptop dringend für meine Arbeit benötige, bitte ich Sie, mir umgehend ein einwandfreies Ersatzgerät zuzuschicken oder mir den vollen Kaufpreis zu erstatten. Bitte senden Sie mir dazu innerhalb von fünf Werktagen einen kostenlosen Rücksendeschein per E-Mail zu.

Sollte ich bis zum 15. Mai nichts von Ihnen hören, werde ich den Vertrag widerrufen.

Vielen Dank für Ihre schnelle Unterstützung.

Mit freundlichen Grüßen
Alex Kumar`,
    modelTranslation: `Dear Sir or Madam, on May 4 I ordered the laptop "NovaBook Pro" (order #48291) from your online shop. The package arrived on time yesterday; however, to my disappointment I noticed that the screen has a large crack and the device does not start. Because I urgently need the laptop for work, I ask you to send me a faultless replacement immediately or refund the full purchase price. Please email me a free return label within five business days. Thank you for your prompt support. Yours sincerely, Alex Kumar`,
    commonMistakes: ['Being rude instead of firm and polite.', 'Omitting the concrete deadline (Frist) requested in the prompt.'],
  },
];

export const WRITING_TASKS: WritingTask[] = expandWritingTasks(RAW_WRITING_TASKS);

// ───────── SPEAKING TASKS ─────────
const RAW_SPEAKING_TASKS: SpeakingTask[] = [
  {
    id: 'SP-A1-1',
    level: 'A1',
    part: 'Teil 1',
    title: 'Sich vorstellen (Introducing Yourself)',
    prompt: 'Stellen Sie sich kurz vor: Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.',
    englishGuidance: 'Speak 6–8 clear short sentences at a calm pace. Be ready to spell your surname or give your phone number.',
    usefulPhrases: ['Ich heiße ...', 'Ich komme aus ...', 'Ich wohne in ...', 'Ich spreche ...', 'Meine Hobbys sind ...'],
    sampleAnswer: 'Guten Tag! Ich heiße Rajat und bin 28 Jahre alt. Ich komme aus Indien, aber ich wohne jetzt in Frankfurt. Ich spreche Hindi, Englisch und ein bisschen Deutsch. Von Beruf bin ich Ingenieur. In meiner Freizeit spiele ich gern Fußball und koche indisches Essen.',
    sampleTranslation: 'Good day! My name is Rajat and I am 28 years old. I come from India, but I live in Frankfurt now. I speak Hindi, English, and a little German. I am an engineer by profession. In my free time I like playing football and cooking Indian food.',
    followUpQuestions: [
      { q: 'Können Sie Ihren Nachnamen bitte buchstabieren?', sampleA: 'Ja, natürlich: S - H - A - R - M - A.' },
      { q: 'Wie ist Ihre Telefonnummer?', sampleA: 'Meine Nummer ist null-eins-sieben-drei ...' },
    ],
    pronunciationTip: 'Pronounce German "ch" in "ich" softly (air over the middle of the tongue, like the h in "huge").',
  },
  {
    id: 'SP-A2-1',
    level: 'A2',
    part: 'Teil 3',
    title: 'Gemeinsam ein Picknick planen',
    prompt: 'Es ist schönes Wetter. Planen Sie mit Ihrem Partner ein Picknick am Samstag.',
    englishGuidance: 'Suggest a time, location, food/drinks, and divide tasks clearly.',
    usefulPhrases: ['Wollen wir am Samstag ...?', 'Wo treffen wir uns?', 'Ich kann ... mitbringen.', 'Gute Idee! / Leider habe ich erst ab ... Zeit.'],
    sampleAnswer: 'Hallo! Hast du am Samstag Zeit? Ich habe eine Idee: Wir könnten im Stadtpark ein Picknick machen. Passt es dir um 13 Uhr? Ich bringe Getränke und eine Decke mit. Könntest du vielleicht Obst und Brötchen besorgen?',
    sampleTranslation: 'Hi! Do you have time on Saturday? I have an idea: we could have a picnic in the city park. Does 1 pm suit you? I will bring drinks and a blanket. Could you maybe get fruit and rolls?',
    followUpQuestions: [
      { q: 'Was machen wir, wenn es regnet?', sampleA: 'Wenn es regnet, treffen wir uns einfach bei mir zu Hause und bestellen Pizza.' },
    ],
    pronunciationTip: 'Stress the first part of compound nouns: STADTparks, PICknick, WOchenende.',
  },
  {
    id: 'SP-B1-1',
    level: 'B1',
    part: 'Teil 2 (Thema präsentieren)',
    title: 'Brauchen Kinder heute schon ein eigenes Smartphone?',
    prompt: 'Halten Sie eine kurze Präsentation (ca. 2–3 Minuten): persönliche Erfahrung, Situation im Heimatland, Vor- und Nachteile, Ihre Meinung.',
    englishGuidance: 'Follow the exact 5-step TELC B1 Teil 2 structure: Intro → Own experience → Home country → Pros & Cons → Conclusion.',
    usefulPhrases: ['In meiner Präsentation geht es um das Thema ...', 'Einerseits ... andererseits ...', 'Meiner Meinung nach ...', 'Vielen Dank für Ihre Aufmerksamkeit!'],
    sampleAnswer: 'In meiner Präsentation geht es um das Thema „Smartphones für Kinder“. Aus eigener Erfahrung weiß ich, dass Eltern sich oft sicherer fühlen, wenn sie ihre Kinder jederzeit erreichen können. In meinem Heimatland bekommen viele Kinder ihr erstes Handy etwa mit elf Jahren. Einerseits lernen sie früh den Umgang mit Technik, andererseits besteht die Gefahr, dass sie zu viel Zeit vor dem Bildschirm verbringen. Meiner Meinung nach sollten Kinder erst ab etwa zwölf Jahren ein eigenes Smartphone haben – mit klaren Zeitregeln. Vielen Dank für Ihre Aufmerksamkeit!',
    sampleTranslation: 'My presentation is about "smartphones for children". From personal experience I know parents often feel safer when they can reach their kids anytime. In my home country many kids get their first phone around age 11. On the one hand they learn technology early, on the other there is a risk of too much screen time. In my opinion children should get a smartphone around age 12 with clear time rules. Thank you for your attention!',
    followUpQuestions: [
      { q: 'Wie sollte man die Bildschirmzeit zu Hause regeln?', sampleA: 'Am besten vereinbart die Familie gemeinsam klare Zeiten, zum Beispiel keine Handys beim Essen oder vor dem Schlafen.' },
    ],
    pronunciationTip: 'Pause briefly after connectors like "Einerseits," and "Meiner Meinung nach" to sound calm and confident.',
  },
];

export const SPEAKING_TASKS: SpeakingTask[] = expandSpeakingTasks(RAW_SPEAKING_TASKS);

// ───────── EVERYDAY DIALOGUES ─────────
const RAW_DIALOGUES_DB: DialogueItem[] = [
  {
    id: 'DL-A1-1',
    level: 'A1',
    title: 'Im Café bestellen',
    situation: 'Ordering drinks and cake in a German café',
    lines: [
      { speaker: 'A', name: 'Kellner', de: 'Guten Tag! Was möchten Sie bestellen?', en: 'Good day! What would you like to order?' },
      { speaker: 'B', name: 'Sie', de: 'Guten Tag! Ich hätte gern einen Cappuccino und ein Stück Apfelkuchen.', en: 'Good day! I would like a cappuccino and a piece of apple cake.', alt: 'Einmal Cappuccino und Apfelkuchen, bitte.' },
      { speaker: 'A', name: 'Kellner', de: 'Gern. Sonst noch etwas?', en: 'Gladly. Anything else?' },
      { speaker: 'B', name: 'Sie', de: 'Ja, ein Glas Wasser noch, bitte. Kann ich später mit Karte zahlen?', en: 'Yes, one glass of water too, please. Can I pay by card later?' },
      { speaker: 'A', name: 'Kellner', de: 'Ja, kein Problem. Kommt sofort!', en: 'Yes, no problem. Coming right away!' },
    ],
    vocabNotes: [{ word: 'ein Stück Kuchen', meaning: 'a slice of cake' }, { word: 'Sonst noch etwas?', meaning: 'Anything else?' }],
    grammarNote: 'Notice Akkusativ: "einen Cappuccino" (der Cappuccino → einen), "ein Stück" (das Stück stays ein).',
    missingWordQuiz: {
      lineIndex: 1,
      maskedDe: 'Ich hätte gern ___ Cappuccino und ein Stück Apfelkuchen.',
      answer: 'einen',
      options: ['ein', 'einen', 'einem'],
      explanation: 'Cappuccino is masculine (der) and the direct object (Akkusativ) → einen.',
    },
  },
  {
    id: 'DL-A2-1',
    level: 'A2',
    title: 'Kleidung im Geschäft umtauschen',
    situation: 'Exchanging a jacket that is too small',
    lines: [
      { speaker: 'A', name: 'Verkäuferin', de: 'Guten Tag, kann ich Ihnen helfen?', en: 'Good day, can I help you?' },
      { speaker: 'B', name: 'Sie', de: 'Ja, ich habe diese Jacke gestern gekauft, aber sie ist mir leider zu klein.', en: 'Yes, I bought this jacket yesterday, but unfortunately it is too small for me.' },
      { speaker: 'A', name: 'Verkäuferin', de: 'Haben Sie den Kassenbon dabei? Wir können sie in Größe L umtauschen.', en: 'Do you have the receipt with you? We can exchange it for size L.' },
      { speaker: 'B', name: 'Sie', de: 'Ja, hier bitte. Größe L wäre super!', en: 'Yes, here you go. Size L would be great!' },
    ],
    vocabNotes: [{ word: 'die Größe', meaning: 'size' }, { word: 'umtauschen', meaning: 'to exchange' }],
    grammarNote: '"sie ist mir zu klein" — notice the Dativ pronoun "mir" (to me)!',
    missingWordQuiz: {
      lineIndex: 1,
      maskedDe: 'Sie ist ___ leider zu klein.',
      answer: 'mir',
      options: ['ich', 'mich', 'mir'],
      explanation: 'Expressions like "ist mir zu klein / passt mir gut" always take Dativ (mir).',
    },
  },
  {
    id: 'DL-B1-1',
    level: 'B1',
    title: 'Im Teammeeting einen Vorschlag machen',
    situation: 'Suggesting a compromise about project deadlines',
    lines: [
      { speaker: 'A', name: 'Kollegin', de: 'Ich befürchte, dass wir die Präsentation bis Dienstag nicht fertig bekommen.', en: 'I am afraid we will not finish the presentation by Tuesday.' },
      { speaker: 'B', name: 'Sie', de: 'Das sehe ich ähnlich. Ich schlage vor, dass wir die Aufgaben noch einmal neu verteilen.', en: 'I see it similarly. I suggest we redistribute the tasks once more.' },
      { speaker: 'A', name: 'Kollegin', de: 'Gute Idee! Ich könnte die Grafiken übernehmen, wenn du den Text kürzt.', en: 'Good idea! I could take over the graphics if you shorten the text.' },
      { speaker: 'B', name: 'Sie', de: 'Einverstanden! Dann treffen wir uns morgen um 10 Uhr für ein kurzes Update.', en: 'Agreed! Then we meet tomorrow at 10 am for a quick update.' },
    ],
    vocabNotes: [{ word: 'befürchten', meaning: 'to fear / be afraid' }, { word: 'die Aufgaben verteilen', meaning: 'to distribute tasks' }],
    grammarNote: '"wenn du den Text kürzt" puts the verb "kürzt" at the end; "Ich schlage vor, dass..." sends "verteilen" to the end.',
    missingWordQuiz: {
      lineIndex: 1,
      maskedDe: 'Ich schlage vor, ___ wir die Aufgaben neu verteilen.',
      answer: 'dass',
      options: ['weil', 'dass', 'obwohl'],
      explanation: '"vorschlagen, dass..." introduces the proposed content ("that we...").',
    },
  },
];

export const DIALOGUES_DB: DialogueItem[] = expandDialogues500(RAW_DIALOGUES_DB);

// ───────── FLASHCARD DECKS (combining vocab + articles + prepositions + TELC phrases) ─────────
export function buildFlashcards(): FlashcardItem[] {
  const vocabCards: FlashcardItem[] = VOCABULARY_DB.map((v) => ({
    id: `FC-${v.id}`,
    deck: `${v.level} Essential Vocabulary`,
    level: v.level,
    front: v.article ? `${v.german}` : v.german,
    back: `${v.article ? `${v.article} ` : ''}${v.german} — ${v.english}${v.plural && v.plural !== '—' ? ` (Pl: ${v.plural})` : ''}`,
    hint: v.category === 'noun' ? 'Say the article (der/die/das) too!' : v.preposition ? `Preposition: ${v.preposition}` : v.topic,
    example: `${v.exampleDe} (${v.exampleEn})`,
  }));

  const genderCards: FlashcardItem[] = VOCABULARY_DB.filter((v) => v.article && v.article !== 'die (Pl.)').slice(0, 30).map((v) => ({
    id: `FC-GEN-${v.id}`,
    deck: 'der / die / das Gender Drill',
    level: v.level,
    front: `___ ${v.german}`,
    back: `${v.article} ${v.german} (${v.english})`,
    hint: v.plural ? `Plural: ${v.plural}` : undefined,
    example: v.exampleDe,
  }));

  const telcCards: FlashcardItem[] = [
    { id: 'FC-T-1', deck: 'TELC Schreiben & Sprechen', level: 'B1', front: 'On the one hand ..., on the other hand ...', back: 'Einerseits ... andererseits ...', example: 'Einerseits ist es günstig, andererseits weit weg.' },
    { id: 'FC-T-2', deck: 'TELC Schreiben & Sprechen', level: 'B1', front: 'In my opinion ...', back: 'Meiner Meinung nach ... / Ich bin der Meinung, dass ...' },
    { id: 'FC-T-3', deck: 'TELC Schreiben & Sprechen', level: 'A2', front: 'Unfortunately I must cancel the appointment.', back: 'Leider muss ich den Termin absagen.' },
    { id: 'FC-T-4', deck: 'TELC Schreiben & Sprechen', level: 'B1', front: 'I suggest that we ... (Teil 3)', back: 'Ich schlage vor, dass wir ...' },
    { id: 'FC-T-5', deck: 'TELC Schreiben & Sprechen', level: 'B1', front: 'I would look forward to a prompt reply.', back: 'Ich würde mich über eine baldige Rückmeldung sehr freuen.' },
    { id: 'FC-T-6', deck: 'TELC Schreiben & Sprechen', level: 'B1', front: 'Thank you for your attention! (Teil 2)', back: 'Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen?' },
    { id: 'FC-T-7', deck: 'TELC Schreiben & Sprechen', level: 'A2', front: 'Does Friday at 3 pm suit you?', back: 'Passt es Ihnen am Freitag um 15 Uhr?' },
    { id: 'FC-T-8', deck: 'TELC Schreiben & Sprechen', level: 'B1', front: 'What do you think if we ...? (Teil 3)', back: 'Was hältst du davon, wenn wir ...?' },
    { id: 'FC-P-1', deck: 'Prepositions & Cases', level: 'A1', front: 'für, um, durch, gegen, ohne, bis, entlang', back: 'Always AKKUSATIV (FUDGE-BO)' },
    { id: 'FC-P-2', deck: 'Prepositions & Cases', level: 'A2', front: 'aus, bei, mit, nach, seit, von, zu, gegenüber', back: 'Always DATIV' },
    { id: 'FC-P-3', deck: 'Prepositions & Cases', level: 'A2', front: 'an, auf, hinter, in, neben, über, unter, vor, zwischen', back: 'TWO-WAY: Wo? → Dativ | Wohin? → Akkusativ' },
    { id: 'FC-P-4', deck: 'Prepositions & Cases', level: 'B1', front: 'während, wegen, trotz, (an)statt', back: 'Always GENITIV (in formal/written German)' },
  ];

  return buildFlashcards2000([...vocabCards, ...genderCards, ...telcCards]);
}

export const ALL_FLASHCARDS = buildFlashcards();
export const FLASHCARD_DECKS = Array.from(new Set(ALL_FLASHCARDS.map((c) => c.deck)));
