import { GrammarTopic } from '../types/academy';
import { expandGrammarPractice } from './grammarExpander';

const RAW_GRAMMAR_TOPICS: GrammarTopic[] = [
  // ───────────────── A1 GRAMMAR ─────────────────
  {
    id: 'GR-A1-01',
    level: 'A1',
    number: 1,
    title: 'Present Tense Conjugation (Regular, sein & haben)',
    germanTerm: 'Präsens',
    summary: 'How German verbs change endings to match the subject (ich, du, er/sie/es, wir, ihr, sie/Sie).',
    whenToUse: 'Use Präsens for current actions, habits, general truths, and near-future plans with a time word (Morgen fahre ich nach Berlin).',
    formationRules: [
      'Take the infinitive (e.g. wohnen), drop -en to get the stem (wohn-).',
      'Add endings: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en.',
      'If the stem ends in -t, -d, -chn, -ffn (arbeiten, finden), insert -e- before -st and -t (du arbeitest, er arbeitet).',
      'Memorize sein (to be) and haben (to have) completely — they are irregular and used everywhere.',
    ],
    tables: [
      {
        title: 'Regular Verb "wohnen" vs. "sein" & "haben"',
        headers: ['Pronoun', 'Ending', 'wohnen', 'arbeiten', 'sein (to be)', 'haben (to have)'],
        rows: [
          ['ich', '-e', 'wohne', 'arbeite', 'bin', 'habe'],
          ['du', '-st', 'wohnst', 'arbeitest', 'bist', 'hast'],
          ['er / sie / es', '-t', 'wohnt', 'arbeitet', 'ist', 'hat'],
          ['wir', '-en', 'wohnen', 'arbeiten', 'sind', 'haben'],
          ['ihr', '-t', 'wohnt', 'arbeitet', 'seid', 'habt'],
          ['sie / Sie', '-en', 'wohnen', 'arbeiten', 'sind', 'haben'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Ich wohne seit zwei Monaten in Hamburg.', en: 'I have lived in Hamburg for two months.', breakdown: 'Ich (subj) + wohne (V2) + seit zwei Monaten (time) + in Hamburg (place).' },
      { type: 'negative', de: 'Er arbeitet am Sonntag nicht.', en: 'He does not work on Sunday.', breakdown: 'Er + arbeitet (stem arbeit- + -et) + am Sonntag + nicht.' },
      { type: 'question', de: 'Habt ihr heute Nachmittag Zeit?', en: 'Do you (all) have time this afternoon?', breakdown: 'Verb first (Habt) + subject (ihr) + time + object.' },
    ],
    commonMistakes: [
      { wrong: 'Er habst ein Auto.', right: 'Er hat ein Auto.', why: 'haben loses the "b" for du (hast) and er/sie/es (hat).' },
      { wrong: 'Du arbeitst viel.', right: 'Du arbeitest viel.', why: 'Stems ending in -t need an extra -e- before -st.' },
    ],
    exceptions: ['Verbs ending in -s, -ß, -z (heißen, tanzen) drop the extra s with du: du heißt, du tanzt.'],
    practice: [
      { id: 'GR-A1-01-Q1', level: 'A1', topic: 'Präsens', category: 'conjugation', grammarRef: 'GR-A1-01', type: 'multiple_choice', question: 'Ich ___ aus Indien und wohne in Berlin.', options: ['komme', 'kommst', 'kommt', 'kommen'], answer: 'komme', translation: 'I come from India and live in Berlin.', explanation: 'With "ich", regular verbs take the ending -e.', difficulty: 'easy' },
      { id: 'GR-A1-01-Q2', level: 'A1', topic: 'Präsens', category: 'conjugation', grammarRef: 'GR-A1-01', type: 'multiple_choice', question: 'Wo ___ ihr heute Abend?', options: ['bist', 'seid', 'sind', 'ist'], answer: 'seid', translation: 'Where are you all tonight?', explanation: 'The conjugation of sein for "ihr" is seid.', difficulty: 'easy' },
      { id: 'GR-A1-01-Q3', level: 'A1', topic: 'Präsens', category: 'conjugation', grammarRef: 'GR-A1-01', type: 'multiple_choice', question: 'Anna ___ zwei Katzen und einen Hund.', options: ['habt', 'hast', 'hat', 'haben'], answer: 'hat', translation: 'Anna has two cats and a dog.', explanation: 'Third person singular (sie/Anna) of haben is hat.', difficulty: 'easy' },
      { id: 'GR-A1-01-Q4', level: 'A1', topic: 'Präsens', category: 'conjugation', grammarRef: 'GR-A1-01', type: 'multiple_choice', question: 'Er ___ bei einer großen Firma.', options: ['arbeitt', 'arbeitst', 'arbeitet', 'arbeite'], answer: 'arbeitet', translation: 'He works at a large company.', explanation: 'Because the stem "arbeit-" ends in -t, we insert -e- → arbeitet.', difficulty: 'easy' },
      { id: 'GR-A1-01-Q5', level: 'A1', topic: 'Präsens', category: 'conjugation', grammarRef: 'GR-A1-01', type: 'fill_blank', question: 'Wie ___ (heißen) du?', answer: 'heißt', alternatives: ['heisst'], translation: 'What is your name?', explanation: 'Because "heiß-" ends in -ß, we only add -t for du.', difficulty: 'medium' },
    ],
  },
  {
    id: 'GR-A1-02',
    level: 'A1',
    number: 2,
    title: 'Modal Verbs & Verb Bracket',
    germanTerm: 'Modalverben',
    summary: 'Express ability, obligation, permission, and wishes using können, müssen, dürfen, wollen, sollen, and möchten.',
    whenToUse: 'Whenever a second verb describes the action (I can swim, You must study). The modal sits in Position 2 and the main verb moves to the END in infinitive form.',
    formationRules: [
      'Singular ich and er/sie/es forms are ALWAYS identical and have NO ending (ich kann, er kann).',
      'Plural forms (wir, ihr, sie/Sie) keep the normal vowel from the infinitive.',
      'Put the second verb in infinitive form at the very END of the clause (Satzklammer).',
    ],
    tables: [
      {
        title: 'All 6 Essential Modal Verbs in Präsens',
        headers: ['Pronoun', 'können (can)', 'müssen (must)', 'dürfen (may)', 'wollen (want)', 'sollen (should)', 'möchten (would like)'],
        rows: [
          ['ich', 'kann', 'muss', 'darf', 'will', 'soll', 'möchte'],
          ['du', 'kannst', 'musst', 'darfst', 'willst', 'sollst', 'möchtest'],
          ['er/sie/es', 'kann', 'muss', 'darf', 'will', 'soll', 'möchte'],
          ['wir', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'möchten'],
          ['ihr', 'könnt', 'müsst', 'dürft', 'wollt', 'sollt', 'möchtet'],
          ['sie/Sie', 'können', 'müssen', 'dürfen', 'wollen', 'sollen', 'möchten'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Ich muss morgen früh aufstehen.', en: 'I have to get up early tomorrow.', breakdown: 'Modal (muss) at Pos 2 ... main verb (aufstehen) at END.' },
      { type: 'negative', de: 'Hier darf man nicht rauchen.', en: 'One is not allowed to smoke here.', breakdown: 'nicht dürfen = must not / prohibited (NOT nicht müssen!).' },
      { type: 'question', de: 'Können Sie mir bitte helfen?', en: 'Can you please help me?', breakdown: 'Modal (Können) at Pos 1 ... infinitive (helfen) at END.' },
    ],
    commonMistakes: [
      { wrong: 'Du musst nicht rauchen (meaning prohibited).', right: 'Du darfst nicht rauchen.', why: 'nicht müssen means "do not have to" (optional). nicht dürfen means "must not" (forbidden)!' },
      { wrong: 'Ich kann sprechen Deutsch.', right: 'Ich kann Deutsch sprechen.', why: 'The infinitive verb MUST go to the very end of the sentence.' },
    ],
    practice: [
      { id: 'GR-A1-02-Q1', level: 'A1', topic: 'Modal Verbs', category: 'conjugation', grammarRef: 'GR-A1-02', type: 'multiple_choice', question: 'Hier ist Parkverbot. Man ___ hier nicht parken.', options: ['muss', 'darf', 'will', 'kannst'], answer: 'darf', translation: 'Parking is prohibited here. You must not park here.', explanation: 'Prohibition always uses nicht dürfen.', difficulty: 'easy' },
      { id: 'GR-A1-02-Q2', level: 'A1', topic: 'Modal Verbs', category: 'word_order', grammarRef: 'GR-A1-02', type: 'multiple_choice', question: 'Wir ___ am Wochenende unsere Eltern besuchen.', options: ['will', 'wollt', 'wollen', 'willst'], answer: 'wollen', translation: 'We want to visit our parents on the weekend.', explanation: 'With wir, modal verbs keep the infinitive ending -en.', difficulty: 'easy' },
      { id: 'GR-A1-02-Q3', level: 'A1', topic: 'Modal Verbs', category: 'conjugation', grammarRef: 'GR-A1-02', type: 'multiple_choice', question: 'Ich ___ morgen einen Termin beim Arzt machen.', options: ['möchte', 'möchtest', 'möchten', 'möchtet'], answer: 'möchte', translation: 'I would like to make a doctor appointment tomorrow.', explanation: 'With ich, möchten conjugates as möchte.', difficulty: 'easy' },
      { id: 'GR-A1-02-Q4', level: 'A1', topic: 'Modal Verbs', category: 'word_order', grammarRef: 'GR-A1-02', type: 'multiple_choice', question: 'Choose the correct word order:', options: ['Kannst du helfen mir?', 'Kannst du mir helfen?', 'Du kannst helfen mir?'], answer: 'Kannst du mir helfen?', translation: 'Can you help me?', explanation: 'In yes/no questions with a modal, the infinitive goes to the end.', difficulty: 'easy' },
    ],
  },
  {
    id: 'GR-A1-03',
    level: 'A1',
    number: 3,
    title: 'Separable Verbs (Trennbare Verben)',
    germanTerm: 'Trennbare Verben',
    summary: 'Verbs with stressed prefixes (auf-, an-, ein-, mit-, ab-, aus-, vor-, zurück-) split in normal sentences.',
    whenToUse: 'Everyday verbs like aufstehen, einkaufen, anrufen, anfangen, mitkommen, abfahren, zurückkommen.',
    formationRules: [
      'Conjugate the main stem verb and keep it at Position 2.',
      'Kick the prefix all the way to the VERY END of the sentence.',
      'When used with a modal verb, the separable verb stays TOGETHER at the end (Ich muss um 7 Uhr aufstehen).',
      'In Perfekt, put "ge" BETWEEN the prefix and stem: auf-ge-standen, ein-ge-kauft, an-ge-rufen.',
    ],
    tables: [
      {
        title: 'Common Separable Prefixes',
        headers: ['Prefix', 'Verb', 'Meaning', 'Example Sentence'],
        rows: [
          ['auf-', 'aufstehen', 'to get up', 'Ich stehe um 6 Uhr auf.'],
          ['ein-', 'einkaufen', 'to shop', 'Er kauft im Supermarkt ein.'],
          ['an-', 'anrufen', 'to call', 'Ich rufe dich morgen an.'],
          ['ab-', 'abfahren', 'to depart', 'Der Zug fährt um 9:10 Uhr ab.'],
          ['mit-', 'mitkommen', 'to come along', 'Kommst du ins Kino mit?'],
          ['vor-', 'vorstellen', 'to introduce', 'Ich stelle mich kurz vor.'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Der Kurs fängt am Montag um 9 Uhr an.', en: 'The course starts on Monday at 9 am.', breakdown: 'fängt (Pos 2) ... an (prefix at END).' },
      { type: 'positive', de: 'Ich habe gestern im Zentrum eingekauft.', en: 'I shopped in the center yesterday.', breakdown: 'Perfekt: ein + ge + kauft at the END.' },
    ],
    commonMistakes: [
      { wrong: 'Ich aufstehe um 7 Uhr.', right: 'Ich stehe um 7 Uhr auf.', why: 'In a main clause without a modal, separable prefixes MUST split to the end.' },
    ],
    exceptions: ['Inseparable prefixes (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) NEVER split and NEVER take "ge-" in Perfekt!'],
    practice: [
      { id: 'GR-A1-03-Q1', level: 'A1', topic: 'Separable Verbs', category: 'word_order', grammarRef: 'GR-A1-03', type: 'multiple_choice', question: 'Ich rufe meine Mutter heute Abend ___.', options: ['auf', 'an', 'ein', 'ab'], answer: 'an', translation: 'I am calling my mother tonight.', explanation: 'The verb "to call" is anrufen → prefix an goes to the end.', difficulty: 'easy' },
      { id: 'GR-A1-03-Q2', level: 'A1', topic: 'Separable Verbs', category: 'word_order', grammarRef: 'GR-A1-03', type: 'multiple_choice', question: 'Wann ___ der Zug in Köln ___?', options: ['kommt ... ab', 'kommt ... an', 'fährt ... an'], answer: 'kommt ... an', translation: 'When does the train arrive in Cologne?', explanation: 'ankommen = to arrive (kommt ... an). abfahren = to depart.', difficulty: 'easy' },
      { id: 'GR-A1-03-Q3', level: 'A1', topic: 'Separable Verbs', category: 'conjugation', grammarRef: 'GR-A1-03', type: 'multiple_choice', question: 'Er hat gestern lange ___ (fernsehen).', options: ['geferngesehen', 'ferngesehen', 'fernsehen'], answer: 'ferngesehen', translation: 'He watched TV for a long time yesterday.', explanation: 'In separable verbs, "ge" goes between the prefix and stem: fern + ge + sehen.', difficulty: 'medium' },
    ],
  },
  {
    id: 'GR-A1-04',
    level: 'A1',
    number: 4,
    title: 'Negation: kein vs. nicht',
    germanTerm: 'Negation',
    summary: 'Know instantly when to negate a sentence with kein (no / not a) vs. nicht (not).',
    whenToUse: 'Use kein for nouns without an article or with ein/eine. Use nicht for verbs, adjectives, adverbs, definite articles (der/die/das), possessives (mein), and proper nouns.',
    formationRules: [
      'ein / no article + noun → kein / keine / keinen (same endings as ein!).',
      'Verb, adjective, name, possessive, or der/die/das → nicht.',
      'nicht goes at the end to negate a whole clause, or right BEFORE the adjective/place/preposition you want to negate.',
    ],
    tables: [
      {
        title: 'Quick Decision Rule: kein vs. nicht',
        headers: ['Target', 'Use', 'Positive', 'Negative'],
        rows: [
          ['Indefinite noun (ein)', 'kein', 'Ich habe ein Auto.', 'Ich habe kein Auto.'],
          ['Uncountable / Plural noun', 'kein', 'Ich trinke Kaffee.', 'Ich trinke keinen Kaffee.'],
          ['Verb / Whole action', 'nicht', 'Ich komme heute.', 'Ich komme heute nicht.'],
          ['Adjective', 'nicht', 'Das Zimmer ist groß.', 'Das Zimmer ist nicht groß.'],
          ['Definite / Possessive noun', 'nicht', 'Das ist mein Stift.', 'Das ist nicht mein Stift.'],
        ],
      },
    ],
    examples: [
      { type: 'negative', de: 'Ich habe keine Zeit.', en: 'I have no time.', breakdown: 'die Zeit (no article) → keine Zeit.' },
      { type: 'negative', de: 'Er wohnt nicht in München.', en: 'He does not live in Munich.', breakdown: 'Negates a place phrase → nicht before in München.' },
    ],
    commonMistakes: [
      { wrong: 'Ich habe nicht Zeit.', right: 'Ich habe keine Zeit.', why: 'Negating a noun without an article requires kein (here feminine: keine).' },
    ],
    practice: [
      { id: 'GR-A1-04-Q1', level: 'A1', topic: 'Negation', category: 'grammar', grammarRef: 'GR-A1-04', type: 'multiple_choice', question: 'Ich habe ___ Geschwister.', options: ['nicht', 'kein', 'keine', 'keinen'], answer: 'keine', translation: 'I do not have any siblings.', explanation: 'Plural noun without article → keine.', difficulty: 'easy' },
      { id: 'GR-A1-04-Q2', level: 'A1', topic: 'Negation', category: 'grammar', grammarRef: 'GR-A1-04', type: 'multiple_choice', question: 'Der Film war ___ sehr interessant.', options: ['kein', 'keine', 'nicht'], answer: 'nicht', translation: 'The movie was not very interesting.', explanation: 'Adjectives are negated with nicht.', difficulty: 'easy' },
      { id: 'GR-A1-04-Q3', level: 'A1', topic: 'Negation', category: 'grammar', grammarRef: 'GR-A1-04', type: 'multiple_choice', question: 'Er isst ___ Fisch (der Fisch).', options: ['nicht', 'kein', 'keinen', 'keine'], answer: 'keinen', translation: 'He does not eat fish.', explanation: 'Masculine noun in Akkusativ with no article → keinen.', difficulty: 'medium' },
    ],
  },
  // ───────────────── A2 GRAMMAR ─────────────────
  {
    id: 'GR-A2-01',
    level: 'A2',
    number: 5,
    title: 'Perfekt (Conversational Past Tense)',
    germanTerm: 'Das Perfekt',
    summary: 'The primary past tense in spoken German and personal emails: haben/sein + Partizip II at the end.',
    whenToUse: 'Use Perfekt for almost all past events when speaking or writing informal emails (Ich habe gestern gekocht, Ich bin nach Wien gefahren).',
    formationRules: [
      'Conjugate haben or sein at Position 2.',
      'Place Partizip II at the very END of the clause.',
      'Use SEIN with: (1) movement from A to B (gehen, fahren, fliegen, kommen, reisen), (2) change of state (aufstehen, einschlafen, sterben), (3) sein, bleiben, passieren, werden.',
      'Use HABEN for almost all other verbs (and ALL reflexive verbs!).',
    ],
    tables: [
      {
        title: 'Partizip II Formation Patterns',
        headers: ['Verb Type', 'Rule', 'Examples'],
        rows: [
          ['Regular (weak)', 'ge- + stem + -t', 'machen → gemacht, wohnen → gewohnt, kaufen → gekauft'],
          ['Irregular (strong)', 'ge- + changed stem + -en', 'essen → gegessen, trinken → getrunken, gehen → gegangen'],
          ['Separable', 'prefix + ge- + stem + -t/-en', 'einkaufen → eingekauft, aufstehen → aufgestanden'],
          ['Inseparable / -ieren', 'NO ge-!', 'besuchen → besucht, verstehen → verstanden, studieren → studiert'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Am Wochenende bin ich mit dem Zug nach Prag gefahren.', en: 'On the weekend I traveled to Prague by train.', breakdown: 'Movement A→B → sein (bin) ... gefahren.' },
      { type: 'positive', de: 'Wir haben zusammen Pizza bestellt und einen Film gesehen.', en: 'We ordered pizza together and watched a movie.', breakdown: 'bestellen (inseparable, no ge-) → bestellt; sehen → gesehen.' },
    ],
    commonMistakes: [
      { wrong: 'Ich habe nach Berlin gefahren.', right: 'Ich bin nach Berlin gefahren.', why: 'fahren denotes movement from A to B, so it requires sein.' },
      { wrong: 'Ich habe meinen Freund gebesucht.', right: 'Ich habe meinen Freund besucht.', why: 'Inseparable prefix be- never takes ge-.' },
    ],
    practice: [
      { id: 'GR-A2-01-Q1', level: 'A2', topic: 'Perfekt', category: 'conjugation', grammarRef: 'GR-A2-01', type: 'multiple_choice', question: 'Wir ___ gestern um 22 Uhr nach Hause gekommen.', options: ['haben', 'sind', 'seid', 'war'], answer: 'sind', translation: 'We came home at 10 pm yesterday.', explanation: 'kommen expresses movement to a destination → uses sein.', difficulty: 'easy' },
      { id: 'GR-A2-01-Q2', level: 'A2', topic: 'Perfekt', category: 'conjugation', grammarRef: 'GR-A2-01', type: 'multiple_choice', question: 'Hast du den Brief schon ___ (schreiben)?', options: ['geschreibt', 'geschrieben', 'schreiben', 'beschrieben'], answer: 'geschrieben', translation: 'Have you already written the letter?', explanation: 'schreiben is strong/irregular → geschrieben.', difficulty: 'easy' },
      { id: 'GR-A2-01-Q3', level: 'A2', topic: 'Perfekt', category: 'conjugation', grammarRef: 'GR-A2-01', type: 'multiple_choice', question: 'Ich habe drei Jahre in Bonn ___ (studieren).', options: ['gestudiert', 'studiert', 'studierte'], answer: 'studiert', translation: 'I studied in Bonn for three years.', explanation: 'Verbs ending in -ieren NEVER take ge-.', difficulty: 'medium' },
      { id: 'GR-A2-01-Q4', level: 'A2', topic: 'Perfekt', category: 'conjugation', grammarRef: 'GR-A2-01', type: 'multiple_choice', question: 'Am Samstag ___ er lange im Bett geblieben.', options: ['hat', 'ist', 'war'], answer: 'ist', translation: 'On Saturday he stayed in bed a long time.', explanation: 'bleiben is a classic SEIN verb even though there is no movement!', difficulty: 'medium' },
    ],
  },
  {
    id: 'GR-A2-02',
    level: 'A2',
    number: 6,
    title: 'Subordinate Clauses: weil, dass, wenn',
    germanTerm: 'Nebensätze',
    summary: 'Connecting two ideas with a comma and sending the conjugated verb to the very END.',
    whenToUse: 'weil = because (reasons), dass = that (opinions/facts), wenn = if/when (conditions or repeated past events).',
    formationRules: [
      'Always place a comma before weil, dass, or wenn.',
      'Send the conjugated verb of the Nebensatz to the VERY END.',
      'Separable verbs rejoin at the end: ..., weil ich früh aufstehe.',
      'If the Nebensatz comes FIRST, the main clause starts immediately with its VERB (Verb-Comma-Verb rule!).',
    ],
    tables: [
      {
        title: 'Nebensatz Order Patterns',
        headers: ['Pattern', 'Example'],
        rows: [
          ['Main + , + weil/dass/wenn + ... + VERB', 'Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.'],
          ['Wenn + ... + VERB + , + VERB + Subject', 'Wenn es morgen regnet, bleiben wir zu Hause.'],
          ['dass (opinion/reported thought)', 'Ich denke, dass der Kurs sehr nützlich ist.'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Ich komme nicht, weil ich krank bin.', en: 'I am not coming because I am sick.', breakdown: 'weil kicks "bin" to the final position.' },
      { type: 'positive', de: 'Wenn ich Zeit habe, gehe ich joggen.', en: 'When/if I have time, I go jogging.', breakdown: 'Verb-Comma-Verb: ...habe, gehe ich...' },
    ],
    commonMistakes: [
      { wrong: 'Ich bleibe zu Hause, weil ich bin müde.', right: 'Ich bleibe zu Hause, weil ich müde bin.', why: 'weil is a subordinating conjunction — the verb must go to the end!' },
      { wrong: 'Wenn es regnet, ich nehme einen Schirm.', right: 'Wenn es regnet, nehme ich einen Schirm.', why: 'The entire wenn-clause occupies Position 1, so the main clause verb MUST come next (Position 2).' },
    ],
    practice: [
      { id: 'GR-A2-02-Q1', level: 'A2', topic: 'Nebensätze', category: 'word_order', grammarRef: 'GR-A2-02', type: 'multiple_choice', question: 'Ich bin müde, weil ich gestern wenig ___.', options: ['habe geschlafen', 'geschlafen habe', 'schlafe'], answer: 'geschlafen habe', translation: 'I am tired because I slept little yesterday.', explanation: 'In a weil-clause, the conjugated auxiliary verb (habe) goes to the very end.', difficulty: 'easy' },
      { id: 'GR-A2-02-Q2', level: 'A2', topic: 'Nebensätze', category: 'word_order', grammarRef: 'GR-A2-02', type: 'multiple_choice', question: 'Wenn du Hilfe brauchst, ___ mich einfach an!', options: ['du rufst', 'ruf', 'anrufst'], answer: 'ruf', translation: 'If you need help, just call me!', explanation: 'After a leading Nebensatz, the main clause starts immediately with the verb (Verb-Comma-Verb).', difficulty: 'medium' },
      { id: 'GR-A2-02-Q3', level: 'A2', topic: 'Nebensätze', category: 'grammar', grammarRef: 'GR-A2-02', type: 'multiple_choice', question: 'Er sagt, ___ er morgen später kommt.', options: ['weil', 'dass', 'denn'], answer: 'dass', translation: 'He says that he is coming later tomorrow.', explanation: 'dass introduces a factual/reported clause ("that").', difficulty: 'easy' },
    ],
  },
  {
    id: 'GR-A2-03',
    level: 'A2',
    number: 7,
    title: 'Reflexive Verbs (Akkusativ & Dativ)',
    germanTerm: 'Reflexive Verben',
    summary: 'Daily routine and emotional verbs where the subject acts on itself (sich freuen, sich beeilen, sich treffen).',
    whenToUse: 'Use reflexive pronouns (mich/dich/sich/uns/euch/sich) with verbs like sich duschen, sich vorstellen, sich freuen, sich beschweren, sich erinnern.',
    formationRules: [
      'Only ich and du change between Akkusativ (mich/dich) and Dativ (mir/dir). All other persons use sich / uns / euch!',
      'Use Dativ (mir/dir) when there is ALREADY another direct object (e.g. Ich putze mir die Zähne — "die Zähne" is Akkusativ).',
    ],
    tables: [
      {
        title: 'Reflexive Verbs to Master for A2/B1',
        headers: ['Verb', 'Meaning', 'Preposition + Case', 'Example'],
        rows: [
          ['sich freuen', 'look forward / be happy', 'auf + Akk / über + Akk', 'Ich freue mich auf den Urlaub.'],
          ['sich ärgern', 'get annoyed', 'über + Akk', 'Er ärgert sich über den Stau.'],
          ['sich interessieren', 'be interested', 'für + Akk', 'Wir interessieren uns für Kunst.'],
          ['sich bewerben', 'apply for', 'um + Akk', 'Sie bewirbt sich um die Stelle.'],
          ['sich beschweren', 'complain', 'über + Akk / bei + Dat', 'Ich beschwere mich über den Lärm.'],
          ['sich die Hände waschen', 'wash one’s hands', 'Dativ reflexive!', 'Ich wasche mir die Hände.'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Ich wasche mir morgens das Gesicht.', en: 'I wash my face in the morning.', breakdown: 'das Gesicht = Akkusativ object → reflexive pronoun becomes Dativ (mir).' },
    ],
    commonMistakes: [
      { wrong: 'Ich freue sich auf die Party.', right: 'Ich freue mich auf die Party.', why: 'sich is only for er/sie/es/sie/Sie. With ich, always use mich (or mir).' },
    ],
    practice: [
      { id: 'GR-A2-03-Q1', level: 'A2', topic: 'Reflexive Verbs', category: 'cases', grammarRef: 'GR-A2-03', type: 'multiple_choice', question: 'Ich interessiere ___ sehr für deutsche Musik.', options: ['sich', 'mich', 'mir', 'dich'], answer: 'mich', translation: 'I am very interested in German music.', explanation: 'No separate body-part/direct object → Akkusativ reflexive for ich is mich.', difficulty: 'easy' },
      { id: 'GR-A2-03-Q2', level: 'A2', topic: 'Reflexive Verbs', category: 'cases', grammarRef: 'GR-A2-03', type: 'multiple_choice', question: 'Er putzt ___ die Zähne.', options: ['mich', 'ihm', 'sich'], answer: 'sich', translation: 'He brushes his teeth.', explanation: 'For er/sie/es, the reflexive pronoun is always sich.', difficulty: 'easy' },
      { id: 'GR-A2-03-Q3', level: 'A2', topic: 'Reflexive Verbs', category: 'cases', grammarRef: 'GR-A2-03', type: 'multiple_choice', question: 'Ich kaufe ___ heute ein neues Fahrrad.', options: ['mich', 'mir', 'sich'], answer: 'mir', translation: 'I am buying myself a new bike today.', explanation: '"ein neues Fahrrad" is already the Akkusativ object, so the reflexive beneficiary takes Dativ (mir).', difficulty: 'medium' },
    ],
  },
  // ───────────────── B1 GRAMMAR ─────────────────
  {
    id: 'GR-B1-01',
    level: 'B1',
    number: 8,
    title: 'Relative Clauses (Relativsätze)',
    germanTerm: 'Relativsätze',
    summary: 'Describe nouns cleanly in one sentence ("The man who helped me...", "The book that I read...").',
    whenToUse: 'Essential for B1 writing and speaking to connect ideas smoothly instead of using only short sentences.',
    formationRules: [
      'The relative pronoun’s GENDER & NUMBER come from the noun it refers back to (in the main clause).',
      'The relative pronoun’s CASE comes from its role inside the relative clause.',
      'Relative pronouns match der/die/das EXCEPT in Dativ Plural (denen) and Genitiv (dessen, deren, dessen, deren).',
      'Always enclose the relative clause in commas and put the verb at the END.',
    ],
    tables: [
      {
        title: 'Relative Pronouns Table',
        headers: ['Case', 'Masculine', 'Feminine', 'Neuter', 'Plural'],
        rows: [
          ['Nominativ', 'der', 'die', 'das', 'die'],
          ['Akkusativ', 'den', 'die', 'das', 'die'],
          ['Dativ', 'dem', 'der', 'dem', 'denen'],
          ['Genitiv', 'dessen', 'deren', 'dessen', 'deren'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Das ist der Kollege, der mir gestern geholfen hat.', en: 'That is the colleague who helped me yesterday.', breakdown: 'der Kollege (masc.) + subject inside relative clause (Nom) → der.' },
      { type: 'positive', de: 'Die Stadt, in der ich wohne, ist sehr grün.', en: 'The city in which I live is very green.', breakdown: 'die Stadt (fem.) + in (Wo? → Dativ) → in der.' },
      { type: 'positive', de: 'Die Freunde, mit denen wir verreisen, kommen aus Köln.', en: 'The friends with whom we travel come from Cologne.', breakdown: 'die Freunde (Pl.) + mit (Dativ) → mit denen.' },
    ],
    commonMistakes: [
      { wrong: 'Die Leute, mit den ich arbeite...', right: 'Die Leute, mit denen ich arbeite...', why: 'Plural Dativ relative pronoun is denen (not den!).' },
    ],
    practice: [
      { id: 'GR-B1-01-Q1', level: 'B1', topic: 'Relative Clauses', category: 'cases', grammarRef: 'GR-B1-01', type: 'multiple_choice', question: 'Das ist der Film, ___ wir gestern gesehen haben.', options: ['der', 'den', 'dem'], answer: 'den', translation: 'That is the movie that we saw yesterday.', explanation: 'der Film is masculine; inside the clause it is the direct object of sehen (Akk) → den.', difficulty: 'medium' },
      { id: 'GR-B1-01-Q2', level: 'B1', topic: 'Relative Clauses', category: 'cases', grammarRef: 'GR-B1-01', type: 'multiple_choice', question: 'Die Nachbarn, ___ wir geholfen haben, waren sehr dankbar.', options: ['die', 'den', 'denen'], answer: 'denen', translation: 'The neighbors whom we helped were very grateful.', explanation: 'Plural + helfen (Dativ) → denen.', difficulty: 'hard' },
      { id: 'GR-B1-01-Q3', level: 'B1', topic: 'Relative Clauses', category: 'cases', grammarRef: 'GR-B1-01', type: 'multiple_choice', question: 'Das Hotel, in ___ wir übernachtet haben, liegt direkt am See.', options: ['das', 'dem', 'den'], answer: 'dem', translation: 'The hotel in which we stayed is right by the lake.', explanation: 'das Hotel (neuter) + übernachten in (Wo? → Dativ) → dem.', difficulty: 'medium' },
    ],
  },
  {
    id: 'GR-B1-02',
    level: 'B1',
    number: 9,
    title: 'Konjunktiv II (Polite Requests & Hypotheticals)',
    germanTerm: 'Konjunktiv II',
    summary: 'Express wishes, dreams, advice (solltest), and polite requests (Könnten Sie... / Ich hätte gern...).',
    whenToUse: 'Use in TELC B1 formal emails, job interviews, polite requests, and discussing hypothetical situations (Wenn ich mehr Zeit hätte, würde ich...).',
    formationRules: [
      'Use direct forms for: sein (wäre), haben (hätte), werden (würde), können (könnte), müssen (müsste), sollen (sollte), dürfen (dürfte).',
      'For almost all other verbs, use würde + Infinitiv at the end (Ich würde gern reisen).',
      'Use "an deiner Stelle würde ich..." or "du solltest..." to give friendly advice.',
    ],
    tables: [
      {
        title: 'Key Konjunktiv II Forms',
        headers: ['Pronoun', 'wäre (would be)', 'hätte (would have)', 'würde (would)', 'könnte (could)', 'sollte (should)'],
        rows: [
          ['ich', 'wäre', 'hätte', 'würde', 'könnte', 'sollte'],
          ['du', 'wärest', 'hättest', 'würdest', 'könntest', 'solltest'],
          ['er/sie/es', 'wäre', 'hätte', 'würde', 'könnte', 'sollte'],
          ['wir', 'wären', 'hätten', 'würden', 'könnten', 'sollten'],
          ['ihr', 'wäret', 'hättet', 'würdet', 'könntet', 'solltet'],
          ['sie/Sie', 'wären', 'hätten', 'würden', 'könnten', 'sollten'],
        ],
      },
    ],
    examples: [
      { type: 'question', de: 'Könnten Sie mir bitte das Fenster schließen?', en: 'Could you please close the window for me?', breakdown: 'Konjunktiv II makes requests much more polite.' },
      { type: 'positive', de: 'Wenn ich mehr Geld hätte, würde ich eine Weltreise machen.', en: 'If I had more money, I would take a trip around the world.', breakdown: 'hätte in the condition + würde + infinitive in the result.' },
    ],
    commonMistakes: [
      { wrong: 'Ich würde mehr Geld haben.', right: 'Ich hätte mehr Geld.', why: 'Always prefer hätte / wäre / könnte over würde haben / würde sein / würde können.' },
    ],
    practice: [
      { id: 'GR-B1-02-Q1', level: 'B1', topic: 'Konjunktiv II', category: 'conjugation', grammarRef: 'GR-B1-02', type: 'multiple_choice', question: 'Wenn ich du ___, würde ich die Stelle annehmen.', options: ['bin', 'war', 'wäre', 'würde'], answer: 'wäre', translation: 'If I were you, I would accept the position.', explanation: 'Hypothetical condition with sein → wäre.', difficulty: 'medium' },
      { id: 'GR-B1-02-Q2', level: 'B1', topic: 'Konjunktiv II', category: 'conjugation', grammarRef: 'GR-B1-02', type: 'multiple_choice', question: '___ Sie mir bitte die Unterlagen schicken?', options: ['Können', 'Könnten', 'Würde'], answer: 'Könnten', translation: 'Could you please send me the documents?', explanation: 'Polite formal request uses Könnten Sie.', difficulty: 'easy' },
      { id: 'GR-B1-02-Q3', level: 'B1', topic: 'Konjunktiv II', category: 'conjugation', grammarRef: 'GR-B1-02', type: 'multiple_choice', question: 'Du siehst müde aus. Du ___ mehr schlafen.', options: ['hättest', 'solltest', 'wärst'], answer: 'solltest', translation: 'You look tired. You should sleep more.', explanation: 'Giving advice uses sollten in Konjunktiv II (du solltest).', difficulty: 'easy' },
    ],
  },
  {
    id: 'GR-B1-03',
    level: 'B1',
    number: 10,
    title: 'Passive Voice (Vorgangspassiv)',
    germanTerm: 'Passiv',
    summary: 'Focus on the action itself instead of who performs it ("The bridge is being built / was built").',
    whenToUse: 'Frequent in B1 newspaper texts, workplace procedures, instructions, and formal writing.',
    formationRules: [
      'Präsens Passiv: werden (conjugated) + Partizip II at the end.',
      'Präteritum Passiv: wurden (conjugated) + Partizip II at the end.',
      'To mention the doer/agent, use "von + Dativ" (for people/organizations) or "durch + Akkusativ" (for causes/means).',
    ],
    tables: [
      {
        title: 'Active vs. Passive Comparison',
        headers: ['Tense', 'Active', 'Passive'],
        rows: [
          ['Präsens', 'Der Mechaniker repariert das Auto.', 'Das Auto wird (vom Mechaniker) repariert.'],
          ['Präteritum', 'Man baute das Haus 1995.', 'Das Haus wurde 1995 gebaut.'],
          ['Modal + Passiv', 'Man muss die Rechnung bezahlen.', 'Die Rechnung muss bezahlt werden.'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Hier wird Deutsch gesprochen.', en: 'German is spoken here.', breakdown: 'wird + Partizip II (gesprochen).' },
      { type: 'positive', de: 'Der Vertrag wurde gestern unterschrieben.', en: 'The contract was signed yesterday.', breakdown: 'Präteritum passive: wurde + unterschrieben.' },
    ],
    commonMistakes: [
      { wrong: 'Das Auto ist repariert (when describing an ongoing action).', right: 'Das Auto wird repariert.', why: 'Vorgangspassiv (action happening) uses werden, NOT sein!' },
    ],
    practice: [
      { id: 'GR-B1-03-Q1', level: 'B1', topic: 'Passive Voice', category: 'conjugation', grammarRef: 'GR-B1-03', type: 'multiple_choice', question: 'Die E-Mails ___ jeden Morgen beantwortet.', options: ['sind', 'werden', 'wurde'], answer: 'werden', translation: 'The emails are answered every morning.', explanation: 'Plural Präsens Passiv uses werden.', difficulty: 'medium' },
      { id: 'GR-B1-03-Q2', level: 'B1', topic: 'Passive Voice', category: 'conjugation', grammarRef: 'GR-B1-03', type: 'multiple_choice', question: 'Das Museum ___ im Jahr 2010 eröffnet.', options: ['wird', 'wurde', 'worden'], answer: 'wurde', translation: 'The museum was opened in 2010.', explanation: 'Past tense event in Präteritum Passiv → wurde.', difficulty: 'medium' },
      { id: 'GR-B1-03-Q3', level: 'B1', topic: 'Passive Voice', category: 'word_order', grammarRef: 'GR-B1-03', type: 'multiple_choice', question: 'Das Zimmer muss heute noch ___.', options: ['aufräumen', 'aufgeräumt werden', 'wird aufgeräumt'], answer: 'aufgeräumt werden', translation: 'The room still has to be tidied up today.', explanation: 'Modal + Passive ends with Partizip II + werden.', difficulty: 'hard' },
    ],
  },
  {
    id: 'GR-B1-04',
    level: 'B1',
    number: 11,
    title: 'Infinitive Clauses: um ... zu, ohne ... zu, statt ... zu',
    germanTerm: 'Infinitivsätze mit zu',
    summary: 'Compact B1 sentence structures when both clauses share the exact same subject.',
    whenToUse: 'um ... zu = in order to (purpose), ohne ... zu = without doing, statt ... zu = instead of doing.',
    formationRules: [
      'Use um/ohne/statt ... zu ONLY when the subject is the SAME in both parts of the sentence!',
      'If the subjects are DIFFERENT, use damit (purpose) or ohne dass / statt dass.',
      'For separable verbs, put "zu" INSIDE: aufzustehen, einzukaufen, anzurufen.',
    ],
    tables: [
      {
        title: 'Infinitive Connectors',
        headers: ['Connector', 'Meaning', 'Example'],
        rows: [
          ['um ... zu', 'in order to', 'Ich lerne Deutsch, um in München zu arbeiten.'],
          ['ohne ... zu', 'without -ing', 'Er ging weg, ohne sich zu verabschieden.'],
          ['(an)statt ... zu', 'instead of -ing', 'Statt fernzusehen, liest sie ein Buch.'],
        ],
      },
    ],
    examples: [
      { type: 'positive', de: 'Ich spare Geld, um im Sommer zu reisen.', en: 'I save money in order to travel in summer.', breakdown: 'Same subject (ich) → um ... zu + infinitive.' },
    ],
    commonMistakes: [
      { wrong: 'Ich lerne, um meinen Chef ist zufrieden.', right: 'Ich lerne, damit mein Chef zufrieden ist.', why: 'Different subjects (ich vs. mein Chef) require damit, NOT um ... zu!' },
    ],
    practice: [
      { id: 'GR-B1-04-Q1', level: 'B1', topic: 'Infinitive Clauses', category: 'grammar', grammarRef: 'GR-B1-04', type: 'multiple_choice', question: 'Er geht zur Arbeit, ___ einen Regenschirm mitzunehmen.', options: ['um', 'ohne', 'damit'], answer: 'ohne', translation: 'He goes to work without taking an umbrella.', explanation: '"without doing something" → ohne ... zu.', difficulty: 'easy' },
      { id: 'GR-B1-04-Q2', level: 'B1', topic: 'Infinitive Clauses', category: 'grammar', grammarRef: 'GR-B1-04', type: 'multiple_choice', question: 'Ich erkläre es langsam, ___ alle es verstehen.', options: ['um', 'damit', 'statt'], answer: 'damit', translation: 'I explain it slowly so that everyone understands it.', explanation: 'Different subjects (ich vs. alle) → must use damit!', difficulty: 'medium' },
      { id: 'GR-B1-04-Q3', level: 'B1', topic: 'Infinitive Clauses', category: 'grammar', grammarRef: 'GR-B1-04', type: 'multiple_choice', question: '___ zu Hause zu bleiben, sollten wir spazieren gehen.', options: ['Ohne', 'Um', 'Statt'], answer: 'Statt', translation: 'Instead of staying at home, we should go for a walk.', explanation: 'Contrast / alternative action → (an)statt ... zu.', difficulty: 'medium' },
    ],
  },
];

export const GRAMMAR_TOPICS: GrammarTopic[] = RAW_GRAMMAR_TOPICS.map((topic) => ({
  ...topic,
  practice: expandGrammarPractice(topic.id, topic.level, topic.title, topic.practice),
}));
