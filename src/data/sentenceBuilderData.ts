import { Level } from '../types/academy';
import { expandSentenceTopic } from './sentenceBuilderExpander';

export interface SentenceIteration {
  id: string;
  englishPrompt: string;
  scrambled: string[];
  target: string;
  breakdown: string[];
  hint: string;
}

export interface SentenceTopicGroup {
  id: string;
  level: Level;
  topic: string;
  shortTitle: string;
  rule: string;
  exampleDe: string;
  exampleEn: string;
  wrongDe: string;
  correctedDe: string;
  errorNote: string;
  iterations: SentenceIteration[];
}

const RAW_SENTENCE_TOPIC_GROUPS: SentenceTopicGroup[] = [
  // 1. BASIC V2 (S + V + O)
  {
    id: 'SB-T01',
    level: 'A1',
    topic: 'Basic V2 Word Order (Subject + Verb + Object)',
    shortTitle: 'Basic V2 (S-V-O)',
    rule: 'In a standard German statement, the subject sits in Position 1 and the conjugated verb MUST stand in Position 2.',
    exampleDe: 'Ich lerne jeden Tag Deutsch.',
    exampleEn: 'I learn German every day.',
    wrongDe: 'Ich jeden Tag lerne Deutsch.',
    correctedDe: 'Ich lerne jeden Tag Deutsch.',
    errorNote: 'Never push the verb to Position 3 in a main clause.',
    iterations: [
      { id: 'SB-01-1', englishPrompt: 'I drink a coffee in the morning.', scrambled: ['am Morgen', 'einen Kaffee.', 'Ich', 'trinke'], target: 'Ich trinke am Morgen einen Kaffee.', breakdown: ['Ich (Pos 1)', 'trinke (Pos 2: Verb)', 'am Morgen (Time)', 'einen Kaffee. (Akk)'], hint: 'Start with "Ich", verb "trinke" second.' },
      { id: 'SB-01-2', englishPrompt: 'My sister lives in Munich.', scrambled: ['in München.', 'wohnt', 'Meine Schwester'], target: 'Meine Schwester wohnt in München.', breakdown: ['Meine Schwester (Pos 1)', 'wohnt (Pos 2: Verb)', 'in München. (Place)'], hint: '"Meine Schwester" counts as one unit (Position 1).' },
      { id: 'SB-01-3', englishPrompt: 'We are buying fresh bread at the bakery.', scrambled: ['beim Bäcker.', 'frisches Brot', 'kaufen', 'Wir'], target: 'Wir kaufen frisches Brot beim Bäcker.', breakdown: ['Wir (Pos 1)', 'kaufen (Pos 2: Verb)', 'frisches Brot (Akk)', 'beim Bäcker. (Place)'], hint: 'Verb "kaufen" goes right after "Wir".' },
      { id: 'SB-01-4', englishPrompt: 'The children are playing football in the park.', scrambled: ['im Park.', 'Fußball', 'spielen', 'Die Kinder'], target: 'Die Kinder spielen Fußball im Park.', breakdown: ['Die Kinder (Pos 1)', 'spielen (Pos 2: Verb)', 'Fußball (Obj)', 'im Park. (Place)'], hint: 'Subject "Die Kinder" first, verb "spielen" second.' },
    ],
  },
  // 2. INVERSION (Time/Place First)
  {
    id: 'SB-T02',
    level: 'A1',
    topic: 'Inversion (Time or Place First)',
    shortTitle: 'Inversion (Time First)',
    rule: 'When a time or place expression takes Position 1, the verb stays locked at Position 2 and the SUBJECT jumps right behind it.',
    exampleDe: 'Am Montag lerne ich Deutsch.',
    exampleEn: 'On Monday I learn German.',
    wrongDe: 'Am Montag ich lerne Deutsch.',
    correctedDe: 'Am Montag lerne ich Deutsch.',
    errorNote: 'Never place both time AND subject before the conjugated verb!',
    iterations: [
      { id: 'SB-02-1', englishPrompt: 'On Monday I study German.', scrambled: ['Deutsch.', 'ich', 'Am Montag', 'lerne'], target: 'Am Montag lerne ich Deutsch.', breakdown: ['Am Montag (Pos 1: Time)', 'lerne (Pos 2: Verb)', 'ich (Subject)', 'Deutsch.'], hint: 'Put "lerne" immediately after "Am Montag".' },
      { id: 'SB-02-2', englishPrompt: 'Tomorrow we are going to the cinema.', scrambled: ['ins Kino.', 'gehen', 'Morgen', 'wir'], target: 'Morgen gehen wir ins Kino.', breakdown: ['Morgen (Pos 1)', 'gehen (Pos 2: Verb)', 'wir (Subject)', 'ins Kino.'], hint: 'Invert "wir" behind "gehen".' },
      { id: 'SB-02-3', englishPrompt: 'In Hamburg it rains very often.', scrambled: ['sehr oft.', 'es', 'In Hamburg', 'regnet'], target: 'In Hamburg regnet es sehr oft.', breakdown: ['In Hamburg (Pos 1: Place)', 'regnet (Pos 2: Verb)', 'es (Subject)', 'sehr oft.'], hint: 'Place first → verb "regnet" in Pos 2!' },
      { id: 'SB-02-4', englishPrompt: 'On the weekend she visits her parents.', scrambled: ['ihre Eltern.', 'sie', 'besucht', 'Am Wochenende'], target: 'Am Wochenende besucht sie ihre Eltern.', breakdown: ['Am Wochenende (Pos 1)', 'besucht (Pos 2: Verb)', 'sie (Subject)', 'ihre Eltern.'], hint: 'Verb "besucht" comes before "sie".' },
    ],
  },
  // 3. W-QUESTIONS & YES/NO QUESTIONS
  {
    id: 'SB-T03',
    level: 'A1',
    topic: 'W-Questions & Yes/No Questions',
    shortTitle: 'Questions (W & Yes/No)',
    rule: 'W-Questions: W-word (Pos 1) + Verb (Pos 2) + Subject. Yes/No Questions: Conjugated Verb (Pos 1) + Subject + Rest.',
    exampleDe: 'Wo wohnen Sie jetzt?',
    exampleEn: 'Where do you live now?',
    wrongDe: 'Wo Sie wohnen jetzt?',
    correctedDe: 'Wo wohnen Sie jetzt?',
    errorNote: 'Keep the conjugated verb immediately after the W-word.',
    iterations: [
      { id: 'SB-03-1', englishPrompt: 'Where do you come from?', scrambled: ['du?', 'kommst', 'Woher'], target: 'Woher kommst du?', breakdown: ['Woher (W-word)', 'kommst (Verb Pos 2)', 'du? (Subject)'], hint: 'Use "Woher" for origin.' },
      { id: 'SB-03-2', englishPrompt: 'When does the train arrive in Frankfurt?', scrambled: ['in Frankfurt', 'an?', 'kommt', 'der Zug', 'Wann'], target: 'Wann kommt der Zug in Frankfurt an?', breakdown: ['Wann', 'kommt (Pos 2)', 'der Zug', 'in Frankfurt', 'an? (END)'], hint: 'Separable prefix "an?" goes to the very end.' },
      { id: 'SB-03-3', englishPrompt: 'Do you have time tomorrow?', scrambled: ['morgen', 'Zeit?', 'du', 'Hast'], target: 'Hast du morgen Zeit?', breakdown: ['Hast (Verb Pos 1)', 'du', 'morgen', 'Zeit?'], hint: 'Yes/No questions start directly with the verb.' },
      { id: 'SB-03-4', englishPrompt: 'Can you help me today?', scrambled: ['mir', 'heute', 'helfen?', 'du', 'Kannst'], target: 'Kannst du mir heute helfen?', breakdown: ['Kannst (Modal Pos 1)', 'du', 'mir (Dativ)', 'heute', 'helfen? (END)'], hint: 'Modal first, infinitive "helfen?" last.' },
    ],
  },
  // 4. NEGATION (nicht & kein)
  {
    id: 'SB-T04',
    level: 'A1',
    topic: 'Negation Order (nicht & kein)',
    shortTitle: 'Negation (nicht/kein)',
    rule: 'kein sits directly before the noun. nicht goes at the end to negate a whole clause, or right before the specific adjective/place/preposition negated.',
    exampleDe: 'Ich komme heute Abend nicht.',
    exampleEn: 'I am not coming tonight.',
    wrongDe: 'Ich nicht komme heute Abend.',
    correctedDe: 'Ich komme heute Abend nicht.',
    errorNote: 'Never put "nicht" directly before the main conjugated verb!',
    iterations: [
      { id: 'SB-04-1', englishPrompt: 'I do not have any time today.', scrambled: ['heute', 'Zeit.', 'keine', 'habe', 'Ich'], target: 'Ich habe heute keine Zeit.', breakdown: ['Ich', 'habe', 'heute', 'keine Zeit.'], hint: '"keine" stays right before "Zeit".' },
      { id: 'SB-04-2', englishPrompt: 'He does not live in Berlin.', scrambled: ['in Berlin.', 'nicht', 'wohnt', 'Er'], target: 'Er wohnt nicht in Berlin.', breakdown: ['Er', 'wohnt', 'nicht', 'in Berlin.'], hint: 'Place "nicht" right before "in Berlin".' },
      { id: 'SB-04-3', englishPrompt: 'The room is not very quiet.', scrambled: ['sehr ruhig.', 'nicht', 'ist', 'Das Zimmer'], target: 'Das Zimmer ist nicht sehr ruhig.', breakdown: ['Das Zimmer', 'ist', 'nicht', 'sehr ruhig.'], hint: 'Negate the adjective phrase with "nicht".' },
      { id: 'SB-04-4', englishPrompt: 'I do not eat meat.', scrambled: ['Fleisch.', 'esse', 'Ich', 'kein'], target: 'Ich esse kein Fleisch.', breakdown: ['Ich', 'esse', 'kein Fleisch.'], hint: 'das Fleisch with no article negates with "kein".' },
    ],
  },
  // 5. MODAL VERBS (Satzklammer)
  {
    id: 'SB-T05',
    level: 'A1',
    topic: 'Modal Verb Bracket (Satzklammer)',
    shortTitle: 'Modal Verb Bracket',
    rule: 'Put the conjugated modal verb (kann, muss, darf, will, soll, möchte) in Position 2 and the second verb in infinitive form at the VERY END.',
    exampleDe: 'Wir müssen morgen früh ins Büro gehen.',
    exampleEn: 'We must go to the office early tomorrow.',
    wrongDe: 'Wir müssen gehen morgen früh ins Büro.',
    correctedDe: 'Wir müssen morgen früh ins Büro gehen.',
    errorNote: 'The second verb ALWAYS closes the bracket at the very end.',
    iterations: [
      { id: 'SB-05-1', englishPrompt: 'We must go to the office tomorrow.', scrambled: ['gehen.', 'müssen', 'ins Büro', 'Wir', 'morgen'], target: 'Wir müssen morgen ins Büro gehen.', breakdown: ['Wir', 'müssen (Pos 2)', 'morgen', 'ins Büro', 'gehen. (END)'], hint: 'End with "gehen.".' },
      { id: 'SB-05-2', englishPrompt: 'You are not allowed to smoke here.', scrambled: ['rauchen.', 'nicht', 'hier', 'darf', 'Man'], target: 'Man darf hier nicht rauchen.', breakdown: ['Man', 'darf (Pos 2)', 'hier', 'nicht', 'rauchen. (END)'], hint: 'Prohibition uses "darf ... nicht".' },
      { id: 'SB-05-3', englishPrompt: 'I would like to order a tea.', scrambled: ['bestellen.', 'einen Tee', 'möchte', 'Ich'], target: 'Ich möchte einen Tee bestellen.', breakdown: ['Ich', 'möchte (Pos 2)', 'einen Tee (Akk)', 'bestellen. (END)'], hint: 'End with "bestellen.".' },
      { id: 'SB-05-4', englishPrompt: 'She can speak German very well.', scrambled: ['sprechen.', 'sehr gut', 'Deutsch', 'kann', 'Sie'], target: 'Sie kann sehr gut Deutsch sprechen.', breakdown: ['Sie', 'kann (Pos 2)', 'sehr gut', 'Deutsch', 'sprechen. (END)'], hint: 'Put "Deutsch" right before "sprechen.".' },
    ],
  },
  // 6. SEPARABLE VERBS
  {
    id: 'SB-T06',
    level: 'A1',
    topic: 'Separable Verbs (Trennbare Verben)',
    shortTitle: 'Separable Verbs',
    rule: 'In a main clause without a modal, keep the stem verb at Position 2 and kick the stressed prefix (auf-, an-, ein-, ab-, mit-, vor-) to the very END.',
    exampleDe: 'Ich stehe jeden Tag um sieben Uhr auf.',
    exampleEn: 'I get up every day at seven o’clock.',
    wrongDe: 'Ich aufstehe jeden Tag um sieben Uhr.',
    correctedDe: 'Ich stehe jeden Tag um sieben Uhr auf.',
    errorNote: 'Split the prefix to the very end of the clause.',
    iterations: [
      { id: 'SB-06-1', englishPrompt: 'I get up early every day.', scrambled: ['auf.', 'stehe', 'jeden Tag', 'Ich', 'früh'], target: 'Ich stehe jeden Tag früh auf.', breakdown: ['Ich', 'stehe (stem Pos 2)', 'jeden Tag', 'früh', 'auf. (prefix END)'], hint: 'Kick "auf." to the end.' },
      { id: 'SB-06-2', englishPrompt: 'I am calling my mother tonight.', scrambled: ['an.', 'heute Abend', 'meine Mutter', 'rufe', 'Ich'], target: 'Ich rufe heute Abend meine Mutter an.', breakdown: ['Ich', 'rufe (Pos 2)', 'heute Abend', 'meine Mutter', 'an. (END)'], hint: 'anrufen → rufe ... an.' },
      { id: 'SB-06-3', englishPrompt: 'The train departs at 8:15.', scrambled: ['ab.', 'um 8:15 Uhr', 'fährt', 'Der Zug'], target: 'Der Zug fährt um 8:15 Uhr ab.', breakdown: ['Der Zug', 'fährt (Pos 2)', 'um 8:15 Uhr', 'ab. (END)'], hint: 'abfahren → fährt ... ab.' },
      { id: 'SB-06-4', englishPrompt: 'On Saturday we shop at the supermarket.', scrambled: ['ein.', 'im Supermarkt', 'wir', 'kaufen', 'Am Samstag'], target: 'Am Samstag kaufen wir im Supermarkt ein.', breakdown: ['Am Samstag (Pos 1)', 'kaufen (Pos 2)', 'wir (inversion)', 'im Supermarkt', 'ein. (END)'], hint: 'Combines inversion AND separable verb!' },
    ],
  },
  // 7. PERFEKT (Past Tense)
  {
    id: 'SB-T07',
    level: 'A2',
    topic: 'Perfekt Past Tense (haben/sein + Partizip II)',
    shortTitle: 'Perfekt Past Tense',
    rule: 'Put the conjugated auxiliary (haben or sein) in Position 2 and the Partizip II at the VERY END. Movement A→B uses sein!',
    exampleDe: 'Gestern bin ich nach Köln gefahren.',
    exampleEn: 'Yesterday I traveled to Cologne.',
    wrongDe: 'Gestern habe ich gefahren nach Köln.',
    correctedDe: 'Gestern bin ich nach Köln gefahren.',
    errorNote: 'Use sein for movement verbs and put Partizip II at the end.',
    iterations: [
      { id: 'SB-07-1', englishPrompt: 'Yesterday I ate pizza.', scrambled: ['gegessen.', 'Pizza', 'ich', 'habe', 'Gestern'], target: 'Gestern habe ich Pizza gegessen.', breakdown: ['Gestern (Pos 1)', 'habe (Pos 2)', 'ich', 'Pizza', 'gegessen. (END)'], hint: 'Partizip II "gegessen." closes the sentence.' },
      { id: 'SB-07-2', englishPrompt: 'On Sunday we flew to Spain.', scrambled: ['geflogen.', 'nach Spanien', 'wir', 'sind', 'Am Sonntag'], target: 'Am Sonntag sind wir nach Spanien geflogen.', breakdown: ['Am Sonntag', 'sind (sein!)', 'wir', 'nach Spanien', 'geflogen. (END)'], hint: 'Movement A→B uses "sind".' },
      { id: 'SB-07-3', englishPrompt: 'Have you already written the email?', scrambled: ['geschrieben?', 'schon', 'die E-Mail', 'du', 'Hast'], target: 'Hast du die E-Mail schon geschrieben?', breakdown: ['Hast (Pos 1)', 'du', 'die E-Mail', 'schon', 'geschrieben? (END)'], hint: 'Question starts with "Hast".' },
      { id: 'SB-07-4', englishPrompt: 'I shopped in the city center.', scrambled: ['eingekauft.', 'im Zentrum', 'habe', 'Ich'], target: 'Ich habe im Zentrum eingekauft.', breakdown: ['Ich', 'habe', 'im Zentrum', 'eingekauft. (END)'], hint: 'Separable Partizip II puts -ge- inside: eingekauft.' },
    ],
  },
  // 8. DATIV & AKKUSATIV OBJECTS
  {
    id: 'SB-T08',
    level: 'A2',
    topic: 'Dativ + Akkusativ & Pronoun Order',
    shortTitle: 'Dativ + Akkusativ Order',
    rule: 'Two nouns: Dativ (person) comes BEFORE Akkusativ (thing). Two pronouns: Akkusativ (es/sie/ihn) comes BEFORE Dativ (mir/dir/ihm)!',
    exampleDe: 'Ich gebe dem Freund das Buch. / Ich gebe es ihm.',
    exampleEn: 'I give the friend the book. / I give it to him.',
    wrongDe: 'Ich gebe ihm es.',
    correctedDe: 'Ich gebe es ihm.',
    errorNote: 'When both objects are pronouns, flip to Akkusativ first!',
    iterations: [
      { id: 'SB-08-1', englishPrompt: 'I give the child an apple.', scrambled: ['einen Apfel.', 'dem Kind', 'gebe', 'Ich'], target: 'Ich gebe dem Kind einen Apfel.', breakdown: ['Ich', 'gebe', 'dem Kind (Dativ)', 'einen Apfel. (Akkusativ)'], hint: 'Person (dem Kind) before thing (einen Apfel).' },
      { id: 'SB-08-2', englishPrompt: 'I give it to him.', scrambled: ['ihm.', 'es', 'gebe', 'Ich'], target: 'Ich gebe es ihm.', breakdown: ['Ich', 'gebe', 'es (Akk pronoun)', 'ihm. (Dat pronoun)'], hint: 'Two pronouns: Akkusativ (es) BEFORE Dativ (ihm)!' },
      { id: 'SB-08-3', englishPrompt: 'She explains the rule to us.', scrambled: ['die Regel.', 'uns', 'erklärt', 'Sie'], target: 'Sie erklärt uns die Regel.', breakdown: ['Sie', 'erklärt', 'uns (Dat pronoun)', 'die Regel. (Akk noun)'], hint: 'Pronoun "uns" comes before noun "die Regel".' },
      { id: 'SB-08-4', englishPrompt: 'Can you show it to me?', scrambled: ['zeigen?', 'mir', 'es', 'du', 'Kannst'], target: 'Kannst du es mir zeigen?', breakdown: ['Kannst', 'du', 'es (Akk)', 'mir (Dat)', 'zeigen? (END)'], hint: 'Remember: es BEFORE mir!' },
    ],
  },
  // 9. TeKaMoLo
  {
    id: 'SB-T09',
    level: 'A2',
    topic: 'TeKaMoLo (Time – Cause – Manner – Place)',
    shortTitle: 'TeKaMoLo Order',
    rule: 'When stacking multiple adverbials in the middle field, follow: Temporal (when?) → Kausal (why?) → Modal (how?) → Lokal (where?).',
    exampleDe: 'Er fährt morgen wegen des Regens mit dem Bus zur Arbeit.',
    exampleEn: 'He goes tomorrow because of the rain by bus to work.',
    wrongDe: 'Er fährt nach München morgen mit dem Zug.',
    correctedDe: 'Er fährt morgen mit dem Zug nach München.',
    errorNote: 'Place (nach München) almost always comes last in TeKaMoLo!',
    iterations: [
      { id: 'SB-09-1', englishPrompt: 'He travels to Munich by train tomorrow.', scrambled: ['nach München.', 'morgen', 'Er', 'mit dem Zug', 'fährt'], target: 'Er fährt morgen mit dem Zug nach München.', breakdown: ['Er fährt', 'morgen (T)', 'mit dem Zug (M)', 'nach München. (L)'], hint: 'Order: Time → Manner → Place.' },
      { id: 'SB-09-2', englishPrompt: 'We meet happily at the café today.', scrambled: ['im Café.', 'heute', 'gern', 'Wir', 'treffen uns'], target: 'Wir treffen uns heute gern im Café.', breakdown: ['Wir treffen uns', 'heute (T)', 'gern (M)', 'im Café. (L)'], hint: 'Place (im Café) goes last.' },
      { id: 'SB-09-3', englishPrompt: 'She goes home by taxi because of the snow.', scrambled: ['nach Hause.', 'wegen des Schnees', 'mit dem Taxi', 'fährt', 'Sie'], target: 'Sie fährt wegen des Schnees mit dem Taxi nach Hause.', breakdown: ['Sie fährt', 'wegen des Schnees (K)', 'mit dem Taxi (M)', 'nach Hause. (L)'], hint: 'Cause → Manner → Place.' },
      { id: 'SB-09-4', englishPrompt: 'I study German quietly at home every evening.', scrambled: ['zu Hause', 'jeden Abend', 'in Ruhe', 'lerne', 'Deutsch.', 'Ich'], target: 'Ich lerne jeden Abend in Ruhe zu Hause Deutsch.', breakdown: ['Ich lerne', 'jeden Abend (T)', 'in Ruhe (M)', 'zu Hause (L)', 'Deutsch.'], hint: 'Start with "Ich lerne jeden Abend".' },
    ],
  },
  // 10. ADUSO (Position 0 Connectors)
  {
    id: 'SB-T10',
    level: 'A2',
    topic: 'ADUSO Connectors (aber, denn, und, sondern, oder)',
    shortTitle: 'ADUSO (Position 0)',
    rule: 'ADUSO connectors occupy Position 0 — they do NOT change the word order of the second clause (Subject + Verb stays normal).',
    exampleDe: 'Ich bleibe zu Hause, denn ich bin krank.',
    exampleEn: 'I stay at home because I am sick.',
    wrongDe: 'Ich bleibe zu Hause, denn ich krank bin.',
    correctedDe: 'Ich bleibe zu Hause, denn ich bin krank.',
    errorNote: 'Unlike weil, "denn" keeps the verb in Position 2!',
    iterations: [
      { id: 'SB-10-1', englishPrompt: 'I stay home because I am sick (denn).', scrambled: ['krank.', 'bin', 'denn ich', 'Ich bleibe zu Hause,'], target: 'Ich bleibe zu Hause, denn ich bin krank.', breakdown: ['Ich bleibe zu Hause,', 'denn (Pos 0)', 'ich (Pos 1)', 'bin (Pos 2)', 'krank.'], hint: 'Verb "bin" stays RIGHT after "ich".' },
      { id: 'SB-10-2', englishPrompt: 'He is tired, but he continues working.', scrambled: ['weiter.', 'arbeitet', 'aber er', 'Er ist müde,'], target: 'Er ist müde, aber er arbeitet weiter.', breakdown: ['Er ist müde,', 'aber (Pos 0)', 'er (Pos 1)', 'arbeitet (Pos 2)', 'weiter.'], hint: 'Separate prefix "weiter." to the end.' },
      { id: 'SB-10-3', englishPrompt: 'I do not drink tea, rather I drink coffee.', scrambled: ['Kaffee.', 'trinke', 'sondern ich', 'Ich trinke keinen Tee,'], target: 'Ich trinke keinen Tee, sondern ich trinke Kaffee.', breakdown: ['Ich trinke keinen Tee,', 'sondern (Pos 0)', 'ich (Pos 1)', 'trinke (Pos 2)', 'Kaffee.'], hint: 'sondern is Position 0 → normal order "ich trinke".' },
      { id: 'SB-10-4', englishPrompt: 'We go to the park and we play tennis.', scrambled: ['Tennis.', 'spielen', 'und wir', 'Wir gehen in den Park'], target: 'Wir gehen in den Park und wir spielen Tennis.', breakdown: ['Wir gehen in den Park', 'und (Pos 0)', 'wir (Pos 1)', 'spielen (Pos 2)', 'Tennis.'], hint: 'Normal V2 order after "und".' },
    ],
  },
  // 11. SUBORDINATE CLAUSES (weil, dass, wenn)
  {
    id: 'SB-T11',
    level: 'A2',
    topic: 'Subordinate Clauses (weil, dass, wenn)',
    shortTitle: 'weil / dass / wenn',
    rule: 'weil, dass, and wenn kick the conjugated verb to the VERY END of the clause after a comma.',
    exampleDe: 'Ich gehe früh ins Bett, weil ich müde bin.',
    exampleEn: 'I go to bed early because I am tired.',
    wrongDe: 'Ich gehe früh ins Bett, weil ich bin müde.',
    correctedDe: 'Ich gehe früh ins Bett, weil ich müde bin.',
    errorNote: 'Put the conjugated verb "bin" at the very end!',
    iterations: [
      { id: 'SB-11-1', englishPrompt: 'I am going to bed early because I am tired.', scrambled: ['bin.', 'weil', 'müde', 'ich', 'Ich gehe früh ins Bett,'], target: 'Ich gehe früh ins Bett, weil ich müde bin.', breakdown: ['Ich gehe früh ins Bett,', 'weil', 'ich müde', 'bin. (END)'], hint: 'End with "bin.".' },
      { id: 'SB-11-2', englishPrompt: 'She says that she is coming tomorrow.', scrambled: ['kommt.', 'morgen', 'sie', 'dass', 'Sie sagt,'], target: 'Sie sagt, dass sie morgen kommt.', breakdown: ['Sie sagt,', 'dass', 'sie morgen', 'kommt. (END)'], hint: 'Verb "kommt." goes last.' },
      { id: 'SB-11-3', englishPrompt: 'If it rains, we stay at home.', scrambled: ['zu Hause.', 'wir', 'bleiben', 'Wenn es regnet,'], target: 'Wenn es regnet, bleiben wir zu Hause.', breakdown: ['Wenn es regnet, (Pos 1)', 'bleiben (Pos 2)', 'wir', 'zu Hause.'], hint: 'Verb-Comma-Verb: "...regnet, bleiben wir..."' },
      { id: 'SB-11-4', englishPrompt: 'I cannot come because I must work.', scrambled: ['muss.', 'arbeiten', 'ich', 'weil', 'Ich kann nicht kommen,'], target: 'Ich kann nicht kommen, weil ich arbeiten muss.', breakdown: ['Ich kann nicht kommen,', 'weil', 'ich arbeiten', 'muss. (END)'], hint: 'Conjugated modal "muss." goes very LAST.' },
    ],
  },
  // 12. RELATIVE CLAUSES
  {
    id: 'SB-T12',
    level: 'B1',
    topic: 'Relative Clauses (Relativsätze)',
    shortTitle: 'Relative Clauses',
    rule: 'Relative pronouns take gender/number from the noun and CASE from inside the clause. The verb moves to the END before the comma.',
    exampleDe: 'Das ist der Mann, der mir gestern geholfen hat.',
    exampleEn: 'That is the man who helped me yesterday.',
    wrongDe: 'Das ist der Mann, der hat mir geholfen.',
    correctedDe: 'Das ist der Mann, der mir geholfen hat.',
    errorNote: 'Relative clauses are verb-final subordinate clauses!',
    iterations: [
      { id: 'SB-12-1', englishPrompt: 'That is the movie that we saw yesterday.', scrambled: ['gesehen haben.', 'gestern', 'wir', 'den', 'Das ist der Film,'], target: 'Das ist der Film, den wir gestern gesehen haben.', breakdown: ['Das ist der Film,', 'den (Akk masc)', 'wir gestern', 'gesehen haben. (END)'], hint: 'Finish with "gesehen haben.".' },
      { id: 'SB-12-2', englishPrompt: 'The woman who lives here is nice.', scrambled: ['ist nett.', 'wohnt,', 'hier', 'die', 'Die Frau,'], target: 'Die Frau, die hier wohnt, ist nett.', breakdown: ['Die Frau,', 'die hier wohnt,', 'ist nett.'], hint: 'Insert the entire relative clause right after "Die Frau,".' },
      { id: 'SB-12-3', englishPrompt: 'The city in which I live is green.', scrambled: ['ist grün.', 'wohne,', 'ich', 'in der', 'Die Stadt,'], target: 'Die Stadt, in der ich wohne, ist grün.', breakdown: ['Die Stadt,', 'in der ich wohne,', 'ist grün.'], hint: 'die Stadt + Wo? Dativ → "in der".' },
      { id: 'SB-12-4', englishPrompt: 'The friends whom we helped are thankful.', scrambled: ['sind dankbar.', 'geholfen haben,', 'wir', 'denen', 'Die Freunde,'], target: 'Die Freunde, denen wir geholfen haben, sind dankbar.', breakdown: ['Die Freunde,', 'denen (Dativ Pl.)', 'wir geholfen haben,', 'sind dankbar.'], hint: 'Plural Dativ relative pronoun is "denen".' },
    ],
  },
  // 13. ADVANCED CONNECTORS (obwohl, während, damit, bevor, nachdem)
  {
    id: 'SB-T13',
    level: 'B1',
    topic: 'B1 Subordinating Clauses (obwohl, damit, während, bevor)',
    shortTitle: 'obwohl / damit / während',
    rule: 'All B1 subordinating connectors send the verb to the end. If the subordinate clause comes FIRST, trigger Verb-Comma-Verb!',
    exampleDe: 'Obwohl es regnet, gehen wir spazieren.',
    exampleEn: 'Although it rains, we go for a walk.',
    wrongDe: 'Obwohl es regnet, wir gehen spazieren.',
    correctedDe: 'Obwohl es regnet, gehen wir spazieren.',
    errorNote: 'Remember Verb-Comma-Verb: ...regnet, gehen wir!',
    iterations: [
      { id: 'SB-13-1', englishPrompt: 'Although it is raining, we are going for a walk.', scrambled: ['spazieren.', 'Obwohl es regnet,', 'wir', 'gehen'], target: 'Obwohl es regnet, gehen wir spazieren.', breakdown: ['Obwohl es regnet,', 'gehen (Pos 2)', 'wir', 'spazieren.'], hint: 'Verb "gehen" right after the comma!' },
      { id: 'SB-13-2', englishPrompt: 'I speak slowly so that everyone understands.', scrambled: ['verstehen.', 'alle es', 'damit', 'Ich spreche langsam,'], target: 'Ich spreche langsam, damit alle es verstehen.', breakdown: ['Ich spreche langsam,', 'damit', 'alle es', 'verstehen. (END)'], hint: 'Verb "verstehen." goes last.' },
      { id: 'SB-13-3', englishPrompt: 'While I cook, he sets the table.', scrambled: ['den Tisch.', 'er', 'deckt', 'Während ich koche,'], target: 'Während ich koche, deckt er den Tisch.', breakdown: ['Während ich koche,', 'deckt (Pos 2)', 'er', 'den Tisch.'], hint: 'Verb-Comma-Verb: "...koche, deckt er..."' },
      { id: 'SB-13-4', englishPrompt: 'Before I leave, I close the window.', scrambled: ['das Fenster.', 'ich', 'schließe', 'Bevor ich gehe,'], target: 'Bevor ich gehe, schließe ich das Fenster.', breakdown: ['Bevor ich gehe,', 'schließe (Pos 2)', 'ich', 'das Fenster.'], hint: 'Put "schließe" immediately after the comma.' },
    ],
  },
  // 14. INFINITIVE CLAUSES (um ... zu, ohne ... zu, statt ... zu)
  {
    id: 'SB-T14',
    level: 'B1',
    topic: 'Infinitive Clauses (um/ohne/statt ... zu)',
    shortTitle: 'um / ohne / statt ... zu',
    rule: 'Used when both halves share the SAME subject. Keep objects inside the bracket right before "zu + infinitive". For separable verbs, tuck "zu" INSIDE (aufzustehen).',
    exampleDe: 'Ich lerne Deutsch, um die Prüfung zu bestehen.',
    exampleEn: 'I study German in order to pass the exam.',
    wrongDe: 'Ich lerne Deutsch, um zu bestehen die Prüfung.',
    correctedDe: 'Ich lerne Deutsch, um die Prüfung zu bestehen.',
    errorNote: 'Put "die Prüfung" BEFORE "zu bestehen"!',
    iterations: [
      { id: 'SB-14-1', englishPrompt: 'I study German in order to pass the exam.', scrambled: ['zu bestehen.', 'um', 'Ich lerne Deutsch,', 'die Prüfung'], target: 'Ich lerne Deutsch, um die Prüfung zu bestehen.', breakdown: ['Ich lerne Deutsch,', 'um', 'die Prüfung', 'zu bestehen.'], hint: 'End with "zu bestehen.".' },
      { id: 'SB-14-2', englishPrompt: 'He leaves without saying goodbye.', scrambled: ['zu verabschieden.', 'sich', 'ohne', 'Er geht,'], target: 'Er geht, ohne sich zu verabschieden.', breakdown: ['Er geht,', 'ohne', 'sich', 'zu verabschieden.'], hint: 'Reflexive "sich" precedes "zu verabschieden.".' },
      { id: 'SB-14-3', englishPrompt: 'Instead of watching TV, she reads a book.', scrambled: ['liest sie ein Buch.', 'Statt', 'fernzusehen,'], target: 'Statt fernzusehen, liest sie ein Buch.', breakdown: ['Statt fernzusehen,', 'liest (Pos 2)', 'sie', 'ein Buch.'], hint: 'Notice "zu" tucked INSIDE fern-zu-sehen!' },
      { id: 'SB-14-4', englishPrompt: 'I save money in order to travel in summer.', scrambled: ['zu reisen.', 'im Sommer', 'um', 'Ich spare Geld,'], target: 'Ich spare Geld, um im Sommer zu reisen.', breakdown: ['Ich spare Geld,', 'um', 'im Sommer', 'zu reisen.'], hint: 'End with "zu reisen.".' },
    ],
  },
  // 15. KONJUNKTIV II (Hypotheticals & Polite Requests)
  {
    id: 'SB-T15',
    level: 'B1',
    topic: 'Konjunktiv II (wäre, hätte, würde, könnte)',
    shortTitle: 'Konjunktiv II',
    rule: 'Prefer direct forms (wäre, hätte, könnte, sollte) and use würde + infinitive for regular verbs.',
    exampleDe: 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.',
    exampleEn: 'If I had more time, I would read more.',
    wrongDe: 'Wenn ich mehr Zeit hätte, ich würde mehr lesen.',
    correctedDe: 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.',
    errorNote: 'Trigger Verb-Comma-Verb: ...hätte, würde ich...!',
    iterations: [
      { id: 'SB-15-1', englishPrompt: 'If I had more time, I would travel.', scrambled: ['reisen.', 'ich', 'würde', 'Wenn ich mehr Zeit hätte,'], target: 'Wenn ich mehr Zeit hätte, würde ich reisen.', breakdown: ['Wenn ich mehr Zeit hätte,', 'würde (Pos 2)', 'ich', 'reisen. (END)'], hint: 'Verb "würde" directly after comma!' },
      { id: 'SB-15-2', englishPrompt: 'Could you please send me the email?', scrambled: ['schicken?', 'die E-Mail', 'mir', 'bitte', 'Sie', 'Könnten'], target: 'Könnten Sie mir bitte die E-Mail schicken?', breakdown: ['Könnten', 'Sie', 'mir (Dat)', 'bitte', 'die E-Mail (Akk)', 'schicken? (END)'], hint: 'Polite request starts with "Könnten".' },
      { id: 'SB-15-3', englishPrompt: 'If I were you, I would take the job.', scrambled: ['annehmen.', 'die Stelle', 'ich', 'würde', 'Wenn ich du wäre,'], target: 'Wenn ich du wäre, würde ich die Stelle annehmen.', breakdown: ['Wenn ich du wäre,', 'würde', 'ich', 'die Stelle', 'annehmen. (END)'], hint: 'End with "annehmen.".' },
      { id: 'SB-15-4', englishPrompt: 'You should sleep more.', scrambled: ['schlafen.', 'mehr', 'solltest', 'Du'], target: 'Du solltest mehr schlafen.', breakdown: ['Du', 'solltest', 'mehr', 'schlafen. (END)'], hint: 'Advice uses Konjunktiv II "solltest".' },
    ],
  },
  // 16. PASSIVE VOICE
  {
    id: 'SB-T16',
    level: 'B1',
    topic: 'Passive Voice (Vorgangspassiv)',
    shortTitle: 'Passive Voice',
    rule: 'Form Vorgangspassiv with werden/wurden at Position 2 and Partizip II at the very END. With a modal: Modal (Pos 2) ... Partizip II + werden (END).',
    exampleDe: 'Die E-Mails werden jeden Morgen beantwortet.',
    exampleEn: 'The emails are answered every morning.',
    wrongDe: 'Die E-Mails werden beantwortet jeden Morgen.',
    correctedDe: 'Die E-Mails werden jeden Morgen beantwortet.',
    errorNote: 'Keep Partizip II locked at the very end!',
    iterations: [
      { id: 'SB-16-1', englishPrompt: 'The car is being repaired today.', scrambled: ['repariert.', 'heute', 'wird', 'Das Auto'], target: 'Das Auto wird heute repariert.', breakdown: ['Das Auto', 'wird (Pos 2)', 'heute', 'repariert. (END)'], hint: 'End with "repariert.".' },
      { id: 'SB-16-2', englishPrompt: 'The contract was signed yesterday.', scrambled: ['unterschrieben.', 'gestern', 'wurde', 'Der Vertrag'], target: 'Der Vertrag wurde gestern unterschrieben.', breakdown: ['Der Vertrag', 'wurde (Prät. Passiv)', 'gestern', 'unterschrieben. (END)'], hint: 'Past passive uses "wurde".' },
      { id: 'SB-16-3', englishPrompt: 'German is spoken here.', scrambled: ['gesprochen.', 'Deutsch', 'wird', 'Hier'], target: 'Hier wird Deutsch gesprochen.', breakdown: ['Hier (Pos 1)', 'wird (Pos 2)', 'Deutsch', 'gesprochen. (END)'], hint: 'Start with "Hier wird".' },
      { id: 'SB-16-4', englishPrompt: 'The invoice must be paid immediately.', scrambled: ['werden.', 'bezahlt', 'sofort', 'muss', 'Die Rechnung'], target: 'Die Rechnung muss sofort bezahlt werden.', breakdown: ['Die Rechnung', 'muss', 'sofort', 'bezahlt werden. (END)'], hint: 'Modal + Passive ends with "bezahlt werden.".' },
    ],
  },
];

export const SENTENCE_TOPIC_GROUPS: SentenceTopicGroup[] = RAW_SENTENCE_TOPIC_GROUPS.map((group) => ({
  ...group,
  iterations: expandSentenceTopic(group.id, group.iterations),
}));
