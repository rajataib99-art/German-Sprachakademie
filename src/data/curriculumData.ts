import { Lesson } from '../types/academy';
import { expandCurriculumPractice } from './curriculumExpander';

const RAW_CURRICULUM_LESSONS: Lesson[] = [
  // ───────── A1 LESSONS ─────────
  {
    id: 'L-A1-01',
    level: 'A1',
    moduleNumber: 1,
    title: 'Greetings, Introductions & Saying Where You Live',
    germanTitle: 'Begrüßen und sich vorstellen',
    durationMin: 25,
    objectives: [
      'Greet people naturally in formal (Sie) and informal (du) situations.',
      'State your name, origin, city, and profession.',
      'Ask basic W-questions (Wie, Woher, Wo, Was).',
    ],
    introduction: 'In German, the very first thing to notice is the polite boundary between du (friends, family, students) and Sie (strangers, colleagues, offices, TELC formal tasks). Both follow clear verb endings.',
    teachingPoints: [
      {
        heading: 'Core Introduction Phrases',
        explanation: 'Use these four building blocks to introduce yourself confidently in everyday life and Start Deutsch 1 Sprechen Teil 1.',
        table: {
          title: 'Informal vs. Formal Introductions',
          headers: ['Goal', 'Informal (du)', 'Formal (Sie)'],
          rows: [
            ['Greeting', 'Hallo! / Hi!', 'Guten Tag! / Guten Morgen!'],
            ['Ask name', 'Wie heißt du?', 'Wie heißen Sie?'],
            ['Ask origin', 'Woher kommst du?', 'Woher kommen Sie?'],
            ['Ask city', 'Wo wohnst du?', 'Wo wohnen Sie?'],
            ['Say goodbye', 'Tschüss! / Bis bald!', 'Auf Wiedersehen!'],
          ],
        },
        examples: [
          { de: 'Hallo, ich heiße Elena. Ich komme aus Spanien und wohne in Köln.', en: 'Hi, my name is Elena. I come from Spain and live in Cologne.' },
          { de: 'Guten Tag, mein Name ist Dr. Weber. Freut mich, Sie kennenzulernen.', en: 'Good day, my name is Dr. Weber. Nice to meet you.' },
        ],
      },
    ],
    vocabIds: ['V-A1-001', 'V-A1-002', 'V-A1-003', 'V-A1-006'],
    grammarRef: 'GR-A1-01',
    sentencePattern: {
      pattern: 'W-Word + Verb (Pos 2) + Subject + ...?',
      exampleDe: 'Wo wohnen Sie jetzt in Deutschland?',
      exampleEn: 'Where do you live in Germany now?',
      parts: ['Wo', 'wohnen', 'Sie', 'jetzt in Deutschland?'],
    },
    realLifeTip: 'Always use "Sie" with strangers, doctors, landlords, and waiters until someone explicitly offers you the "du" ("Wir können gern du sagen").',
    practice: [
      { id: 'L-A1-01-Q1', level: 'A1', topic: 'Introductions', category: 'vocabulary', type: 'multiple_choice', question: 'You meet your new German manager for the first time. How do you ask their name?', options: ['Wie heißt du?', 'Wie heißen Sie?', 'Woher kommen Sie?'], answer: 'Wie heißen Sie?', translation: 'What is your name? (formal)', explanation: 'Use formal Sie + verb ending -en with managers and strangers.', difficulty: 'easy' },
      { id: 'L-A1-01-Q2', level: 'A1', topic: 'Introductions', category: 'conjugation', type: 'multiple_choice', question: 'Ich ___ aus der Schweiz und ___ in Basel.', options: ['komme / wohne', 'kommst / wohnst', 'kommen / wohnen'], answer: 'komme / wohne', translation: 'I come from Switzerland and live in Basel.', explanation: 'With ich, regular verbs take the -e ending.', difficulty: 'easy' },
      { id: 'L-A1-01-Q3', level: 'A1', topic: 'Introductions', category: 'prepositions', type: 'multiple_choice', question: '___ kommst du? — Aus Österreich.', options: ['Wo', 'Woher', 'Wohin'], answer: 'Woher', translation: 'Where do you come from? — From Austria.', explanation: 'Woher = origin/from where; Wo = static location; Wohin = destination.', difficulty: 'easy' },
    ],
  },
  {
    id: 'L-A1-02',
    level: 'A1',
    moduleNumber: 2,
    title: 'Daily Routines, Time & Separable Verbs',
    germanTitle: 'Mein Tagesablauf',
    durationMin: 30,
    objectives: [
      'Tell the time using official (14:30) and everyday (halb drei) German.',
      'Describe your weekday schedule using separable verbs.',
      'Use time prepositions: um, am, von ... bis.',
    ],
    introduction: 'Describing a typical day is a staple of both everyday conversation and A1 exams. Time expressions normally use three exact prepositions: um (exact clock time), am (days and parts of day), and im (months and seasons).',
    teachingPoints: [
      {
        heading: 'Time Prepositions (um · am · im)',
        explanation: 'Learn this trio once and you will rarely get a time preposition wrong again.',
        table: {
          title: 'um / am / im Quick Matrix',
          headers: ['Preposition', 'Used With', 'Examples'],
          rows: [
            ['um', 'Clock times', 'um 7 Uhr, um halb neun (8:30), um Viertel nach vier (4:15)'],
            ['am', 'Days, dates, parts of day*', 'am Montag, am Wochenende, am Morgen, am 12. Mai'],
            ['im', 'Months & seasons', 'im Januar, im Sommer, im Frühling'],
          ],
        },
        examples: [
          { de: 'Ich stehe am Montag um 6:30 Uhr auf.', en: 'I get up at 6:30 on Monday.' },
          { de: 'Am Abend kaufe ich im Supermarkt ein.', en: 'In the evening I shop at the supermarket.' },
        ],
      },
    ],
    vocabIds: ['V-A1-013', 'V-A1-014', 'V-A1-015', 'V-A1-033'],
    grammarRef: 'GR-A1-03',
    sentencePattern: {
      pattern: 'Time (Pos 1) + Verb Stem (Pos 2) + Subject + Details + Prefix (END)',
      exampleDe: 'Um sieben Uhr stehe ich schnell auf.',
      exampleEn: 'At seven o’clock I quickly get up.',
      parts: ['Um sieben Uhr', 'stehe', 'ich', 'schnell', 'auf.'],
    },
    realLifeTip: 'Watch out for "halb acht"! In German, "halb" always points to the COMING hour → halb acht = 7:30 (halfway to eight), NOT 8:30!',
    practice: [
      { id: 'L-A1-02-Q1', level: 'A1', topic: 'Time', category: 'prepositions', type: 'multiple_choice', question: 'Der Deutschkurs beginnt ___ 9:00 Uhr.', options: ['am', 'um', 'im'], answer: 'um', translation: 'The German course starts at 9:00.', explanation: 'Clock times always take the preposition "um".', difficulty: 'easy' },
      { id: 'L-A1-02-Q2', level: 'A1', topic: 'Time', category: 'vocabulary', type: 'multiple_choice', question: 'What clock time is "halb vier"?', options: ['4:30', '3:30', '3:15'], answer: '3:30', translation: 'Half past three (halfway to four).', explanation: 'German "halb + hour" means 30 minutes before that hour.', difficulty: 'medium' },
      { id: 'L-A1-02-Q3', level: 'A1', topic: 'Daily Routine', category: 'word_order', type: 'multiple_choice', question: 'Am Samstag ___ wir zusammen ___.', options: ['einkaufen / —', 'kaufen / ein', 'ein / kaufen'], answer: 'kaufen / ein', translation: 'On Saturday we shop together.', explanation: 'einkaufen is separable: conjugated stem in Position 2, prefix ein at the end.', difficulty: 'easy' },
    ],
  },
  {
    id: 'L-A1-03',
    level: 'A1',
    moduleNumber: 3,
    title: 'Shopping, Restaurants & Ordering Politely',
    germanTitle: 'Einkaufen und im Restaurant',
    durationMin: 25,
    objectives: [
      'Order food and drinks politely using "Ich möchte...".',
      'Use Akkusativ correctly for masculine items (einen Kaffee, einen Salat).',
      'Ask prices and pay with cash or card.',
    ],
    introduction: 'Most things you buy, order, eat, or drink take the Akkusativ case — because they are the direct object of your action. That means masculine nouns shift from ein/der to einen/den!',
    teachingPoints: [
      {
        heading: 'Ordering & Paying Phrases',
        explanation: 'Prefer "Ich möchte..." or "Ich hätte gern..." over blunt "Ich will...".',
        examples: [
          { de: 'Ich hätte gern einen Kaffee mit Milch und ein Brötchen, bitte.', en: 'I would like a coffee with milk and a bread roll, please.' },
          { de: 'Was kostet diese Jacke? Kann ich mit Karte bezahlen?', en: 'How much does this jacket cost? Can I pay by card?' },
          { de: 'Die Rechnung, bitte! Stimmt so.', en: 'The bill, please! Keep the change.' },
        ],
      },
    ],
    vocabIds: ['V-A1-020', 'V-A1-022', 'V-A1-023', 'V-A1-024', 'V-A1-025', 'V-A1-027'],
    grammarRef: 'GR-A1-04',
    sentencePattern: {
      pattern: 'Subject + möchte + Akkusativ Object + Infinitive (optional)',
      exampleDe: 'Ich möchte eine Suppe und einen Tee bestellen.',
      exampleEn: 'I would like to order a soup and a tea.',
      parts: ['Ich', 'möchte', 'eine Suppe und einen Tee', 'bestellen.'],
    },
    realLifeTip: 'In Germany, saying "Zusammen oder getrennt?" at a restaurant means "Together or on separate bills?".',
    practice: [
      { id: 'L-A1-03-Q1', level: 'A1', topic: 'Restaurant', category: 'articles', type: 'multiple_choice', question: 'Ich nehme ___ Salat und ___ Mineralwasser.', options: ['ein / ein', 'einen / ein', 'einem / ein'], answer: 'einen / ein', translation: 'I will take a salad and a mineral water.', explanation: 'der Salat (masc. Akkusativ) → einen; das Wasser (neuter) → ein.', difficulty: 'easy' },
      { id: 'L-A1-03-Q2', level: 'A1', topic: 'Restaurant', category: 'vocabulary', type: 'multiple_choice', question: 'Waiter asks "Zusammen oder getrennt?" What does it mean?', options: ['Hot or cold?', 'Together or separate bills?', 'Cash or card?'], answer: 'Together or separate bills?', translation: 'Together or separate bills?', explanation: 'Waiters always ask if a group wants to pay together or separately.', difficulty: 'easy' },
    ],
  },
  // ───────── A2 LESSONS ─────────
  {
    id: 'L-A2-01',
    level: 'A2',
    moduleNumber: 1,
    title: 'Talking About Past Holidays & Experiences',
    germanTitle: 'Von Reisen und Erlebnissen erzählen',
    durationMin: 35,
    objectives: [
      'Tell stories about past trips using Perfekt with haben and sein.',
      'Use Präteritum for sein (war) and haben (hatte).',
      'Connect reasons naturally with weil and deshalb.',
    ],
    introduction: 'In A2 conversations and TELC Schreiben tasks, you frequently write about a holiday or past weekend. Mix Perfekt for action verbs with war/hatte for states.',
    teachingPoints: [
      {
        heading: 'Storytelling Formula: war / hatte + Perfekt',
        explanation: 'Never use "ich habe gewesen" or "ich bin gehabt" — simply say "ich war" and "ich hatte"!',
        examples: [
          { de: 'Letzten Sommer sind wir nach Italien geflogen. Das Wetter war traumhaft.', en: 'Last summer we flew to Italy. The weather was dreamy.' },
          { de: 'Wir haben viele Sehenswürdigkeiten besucht und sehr gut gegessen.', en: 'We visited many sights and ate very well.' },
        ],
      },
    ],
    vocabIds: ['V-A2-002', 'V-A2-003', 'V-A2-004', 'V-A2-025'],
    grammarRef: 'GR-A2-01',
    sentencePattern: {
      pattern: 'Time (Pos 1) + bin/habe (Pos 2) + Subject + Details + Partizip II (END)',
      exampleDe: 'Im August bin ich mit Freunden nach Österreich gefahren.',
      exampleEn: 'In August I traveled to Austria with friends.',
      parts: ['Im August', 'bin', 'ich', 'mit Freunden nach Österreich', 'gefahren.'],
    },
    realLifeTip: 'Add sequence markers ("Zuerst..., dann..., danach..., am Ende...") to immediately make your A2 stories sound fluent.',
    practice: [
      { id: 'L-A2-01-Q1', level: 'A2', topic: 'Past Holidays', category: 'conjugation', type: 'multiple_choice', question: 'Wir ___ ein kleines Hotel am Strand gebucht.', options: ['sind', 'haben', 'hatten'], answer: 'haben', translation: 'We booked a small hotel on the beach.', explanation: 'buchen is a transitive action verb → Perfekt uses haben.', difficulty: 'easy' },
      { id: 'L-A2-01-Q2', level: 'A2', topic: 'Past Holidays', category: 'conjugation', type: 'multiple_choice', question: 'Das Essen im Restaurant ___ wirklich lecker.', options: ['hat gewesen', 'war', 'ist gewesen'], answer: 'war', translation: 'The food in the restaurant was really delicious.', explanation: 'In natural German, always use Präteritum "war" instead of Perfekt for sein.', difficulty: 'easy' },
    ],
  },
  {
    id: 'L-A2-02',
    level: 'A2',
    moduleNumber: 2,
    title: 'Appointments, Problems & Customer Service',
    germanTitle: 'Termine, Probleme und Reklamationen',
    durationMin: 30,
    objectives: [
      'Cancel or reschedule appointments politely.',
      'Explain a broken product or billing issue.',
      'Use weil, dass, and wenn cleanly in emails.',
    ],
    introduction: 'A2 exams almost always test practical life skills: calling a doctor to reschedule, returning a defective product, or apologizing for being late.',
    teachingPoints: [
      {
        heading: 'Key Verbs for Appointments & Complaints',
        explanation: 'Notice the prefixes: absagen (cancel), verschieben (reschedule), umtauschen (exchange).',
        examples: [
          { de: 'Leider muss ich meinen Termin verschieben, weil ich Dienstreise habe.', en: 'Unfortunately I must reschedule my appointment because I have a business trip.' },
          { de: 'Ich möchte diese Kaffeemaschine umtauschen, weil sie nicht funktioniert.', en: 'I would like to exchange this coffee maker because it does not work.' },
        ],
      },
    ],
    vocabIds: ['V-A2-005', 'V-A2-006', 'V-A2-013', 'V-A2-014', 'V-A2-015'],
    grammarRef: 'GR-A2-02',
    sentencePattern: {
      pattern: 'Leider muss ich + Object + absagen/verschieben, weil + Subject + ... + Verb.',
      exampleDe: 'Leider muss ich unser Treffen absagen, weil ich Fieber habe.',
      exampleEn: 'Unfortunately I must cancel our meeting because I have a fever.',
      parts: ['Leider muss ich', 'unser Treffen', 'absagen,', 'weil ich Fieber habe.'],
    },
    realLifeTip: 'Always keep your Kassenbon (receipt) in Germany — shops routinely ask for it before processing an Umtausch.',
    practice: [
      { id: 'L-A2-02-Q1', level: 'A2', topic: 'Customer Service', category: 'vocabulary', type: 'multiple_choice', question: 'Which verb means "to reschedule / move an appointment"?', options: ['absagen', 'verschieben', 'umtauschen'], answer: 'verschieben', translation: 'to postpone / reschedule', explanation: 'absagen = cancel, verschieben = reschedule, umtauschen = exchange.', difficulty: 'easy' },
      { id: 'L-A2-02-Q2', level: 'A2', topic: 'Customer Service', category: 'word_order', type: 'multiple_choice', question: 'Ich bringe den Pullover zurück, weil er zu klein ___.', options: ['ist', 'warst', 'seid'], answer: 'ist', translation: 'I am returning the sweater because it is too small.', explanation: 'weil kicks the verb (ist) to the end.', difficulty: 'easy' },
    ],
  },
  // ───────── B1 LESSONS ─────────
  {
    id: 'L-B1-01',
    level: 'B1',
    moduleNumber: 1,
    title: 'Expressing Opinions, Pros & Cons',
    germanTitle: 'Meinungen, Vor- und Nachteile formulieren',
    durationMin: 40,
    objectives: [
      'Give structured opinions with balanced arguments.',
      'Link contrasting points with obwohl, trotzdem, and einerseits ... andererseits.',
      'Use relative clauses to elevate writing and speaking to B1 level.',
    ],
    introduction: 'The leap from A2 to B1 happens when you stop listing isolated facts and start evaluating ideas: weighing advantages, disadvantages, personal experience, and compromises.',
    teachingPoints: [
      {
        heading: 'Opinion & Argument Toolkit',
        explanation: 'Memorize 4–5 versatile frames to use in every TELC B1 Sprechen Teil 2 presentation and Schreiben task.',
        examples: [
          { de: 'Einerseits spart Homeoffice viel Pendelzeit, andererseits fehlt der persönliche Austausch.', en: 'On the one hand working from home saves commuting time, on the other personal exchange is missing.' },
          { de: 'Obwohl digitale Medien sehr praktisch sind, sollten wir sie bewusst nutzen.', en: 'Although digital media are very practical, we should use them consciously.' },
        ],
      },
    ],
    vocabIds: ['V-B1-005', 'V-B1-006', 'V-B1-007', 'V-B1-021', 'V-B1-024'],
    grammarRef: 'GR-B1-01',
    sentencePattern: {
      pattern: 'Einerseits + V2 Clause, andererseits + VERB + Subject + ...',
      exampleDe: 'Einerseits ist die Stadt teuer, andererseits gibt es gute Arbeitsplätze.',
      exampleEn: 'On the one hand the city is expensive, on the other there are good jobs.',
      parts: ['Einerseits', 'ist die Stadt teuer,', 'andererseits', 'gibt es gute Arbeitsplätze.'],
    },
    realLifeTip: 'In B1 Sprechen Teil 2, examiners listen for connectors beyond "und/aber/weil" — drop in "obwohl", "außerdem", "einerseits... andererseits", and "deshalb".',
    practice: [
      { id: 'L-B1-01-Q1', level: 'B1', topic: 'Opinions', category: 'grammar', type: 'multiple_choice', question: '___ es viele Vorteile gibt, bleiben manche Menschen skeptisch.', options: ['Weil', 'Obwohl', 'Trotzdem'], answer: 'Obwohl', translation: 'Although there are many advantages, some people remain skeptical.', explanation: 'Obwohl introduces a contrasting subordinate clause (verb at the end).', difficulty: 'medium' },
      { id: 'L-B1-01-Q2', level: 'B1', topic: 'Opinions', category: 'word_order', type: 'multiple_choice', question: 'Homeoffice spart Zeit, ___ viele Firmen bieten es nicht an.', options: ['obwohl', 'aber', 'damit'], answer: 'aber', translation: 'Working from home saves time, but many companies do not offer it.', explanation: 'Only ADUSO coordinating conjunctions (like aber) keep the verb in Position 2 after the subject.', difficulty: 'medium' },
    ],
  },
  {
    id: 'L-B1-02',
    level: 'B1',
    moduleNumber: 2,
    title: 'Job Applications, Interviews & Workplace Communication',
    germanTitle: 'Bewerbung und Berufswelt',
    durationMin: 40,
    objectives: [
      'Write formal cover letters and appointment emails using Konjunktiv II.',
      'Understand passive voice in workplace notices and procedures.',
      'Handle verb-preposition pairs like sich bewerben um and teilnehmen an.',
    ],
    introduction: 'German workplace communication values clarity, structured polite formulas (Konjunktiv II), and accurate prepositions after key professional verbs.',
    teachingPoints: [
      {
        heading: 'Essential B1 Workplace Verb-Preposition Pairs',
        explanation: 'Always learn these verbs WITH their fixed preposition and case.',
        table: {
          title: 'High-Frequency Workplace Collocations',
          headers: ['Verb + Preposition', 'Case', 'Meaning', 'Example'],
          rows: [
            ['sich bewerben um', 'Akkusativ', 'apply for (a job)', 'Ich bewerbe mich um die Stelle.'],
            ['teilnehmen an', 'Dativ', 'participate in', 'Ich nehme an dem Seminar teil.'],
            ['sich freuen auf', 'Akkusativ', 'look forward to', 'Ich freue mich auf ein Gespräch.'],
            ['abhängen von', 'Dativ', 'depend on', 'Das hängt vom Terminplan ab.'],
            ['verzichten auf', 'Akkusativ', 'do without', 'Wir verzichten auf Papier.'],
          ],
        },
        examples: [
          { de: 'Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen.', en: 'I would be very pleased to receive an invitation to a personal interview.' },
        ],
      },
    ],
    vocabIds: ['V-B1-001', 'V-B1-002', 'V-B1-003', 'V-B1-016', 'V-B1-017'],
    grammarRef: 'GR-B1-02',
    sentencePattern: {
      pattern: 'Ich bewerbe mich bei [Firma / Dat] um [Stelle / Akk].',
      exampleDe: 'Ich bewerbe mich bei Ihrer Firma um die Stelle als Entwickler.',
      exampleEn: 'I am applying at your company for the position as a developer.',
      parts: ['Ich bewerbe mich', 'bei Ihrer Firma', 'um die Stelle als Entwickler.'],
    },
    realLifeTip: 'Always end formal German application emails with "Über eine Einladung zu einem persönlichen Gespräch würde ich mich sehr freuen." followed by "Mit freundlichen Grüßen".',
    practice: [
      { id: 'L-B1-02-Q1', level: 'B1', topic: 'Career', category: 'prepositions', type: 'multiple_choice', question: 'Er bewirbt sich ___ eine neue Stelle in Stuttgart.', options: ['auf', 'um', 'für'], answer: 'um', translation: 'He is applying for a new position in Stuttgart.', explanation: 'The fixed German pair is "sich bewerben um + Akkusativ".', difficulty: 'medium' },
      { id: 'L-B1-02-Q2', level: 'B1', topic: 'Career', category: 'prepositions', type: 'multiple_choice', question: 'Können Sie ___ dem Meeting am Freitag teilnehmen?', options: ['in', 'an', 'bei'], answer: 'an', translation: 'Can you participate in the meeting on Friday?', explanation: 'teilnehmen always takes "an + Dativ".', difficulty: 'medium' },
    ],
  },
];

export const CURRICULUM_LESSONS: Lesson[] = RAW_CURRICULUM_LESSONS.map((lesson) => ({
  ...lesson,
  practice: expandCurriculumPractice(lesson.id, lesson.level, lesson.title, lesson.practice),
}));
