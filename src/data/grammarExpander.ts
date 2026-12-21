import { Level, PracticeQuestion } from '../types/academy';
import { VOCABULARY_DB } from './vocabularyData';

function detShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const r = Math.sin((i + 1) * (seed + 5.13)) * 10000;
    const j = Math.floor((r - Math.floor(r)) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function mc(
  id: string,
  level: Level,
  topic: string,
  category: PracticeQuestion['category'],
  question: string,
  answer: string,
  distractors: string[],
  translation: string,
  explanation: string,
  seed: number
): PracticeQuestion {
  const options = detShuffle(Array.from(new Set([answer, ...distractors])).slice(0, 4), seed);
  return {
    id,
    level,
    topic,
    category,
    type: 'multiple_choice',
    question,
    options,
    answer,
    translation,
    explanation,
    difficulty: level === 'A1' ? 'easy' : level === 'A2' ? 'medium' : 'hard',
  };
}

const REG_VERBS: [string, string, string, string, string, string, string][] = [
  ['lernen', 'to learn', 'lerne', 'lernst', 'lernt', 'lernt', 'lernen'],
  ['wohnen', 'to live', 'wohne', 'wohnst', 'wohnt', 'wohnt', 'wohnen'],
  ['machen', 'to do/make', 'mache', 'machst', 'macht', 'macht', 'machen'],
  ['spielen', 'to play', 'spiele', 'spielst', 'spielt', 'spielt', 'spielen'],
  ['kaufen', 'to buy', 'kaufe', 'kaufst', 'kauft', 'kauft', 'kaufen'],
  ['kochen', 'to cook', 'koche', 'kochst', 'kocht', 'kocht', 'kochen'],
  ['hören', 'to hear', 'höre', 'hörst', 'hört', 'hört', 'hören'],
  ['fragen', 'to ask', 'frage', 'fragst', 'fragt', 'fragt', 'fragen'],
  ['suchen', 'to search', 'suche', 'suchst', 'sucht', 'sucht', 'suchen'],
  ['brauchen', 'to need', 'brauche', 'brauchst', 'braucht', 'brauchst', 'brauchen'],
  ['arbeiten', 'to work', 'arbeite', 'arbeitest', 'arbeitet', 'arbeitet', 'arbeiten'],
  ['warten', 'to wait', 'warte', 'wartest', 'wartet', 'wartet', 'warten'],
  ['reisen', 'to travel', 'reise', 'reist', 'reist', 'reist', 'reisen'],
  ['trinken', 'to drink', 'trinke', 'trinkst', 'trinkt', 'trinkt', 'trinken'],
  ['schreiben', 'to write', 'schreibe', 'schreibst', 'schreibt', 'schreibt', 'schreiben'],
  ['kommen', 'to come', 'komme', 'kommst', 'kommt', 'kommt', 'kommen'],
  ['gehen', 'to go', 'gehe', 'gehst', 'geht', 'geht', 'gehen'],
  ['bleiben', 'to stay', 'bleibe', 'bleibst', 'bleibt', 'bleibt', 'bleiben'],
  ['sein', 'to be', 'bin', 'bist', 'ist', 'seid', 'sind'],
  ['haben', 'to have', 'habe', 'hast', 'hat', 'habt', 'haben'],
  ['sprechen', 'to speak', 'spreche', 'sprichst', 'spricht', 'sprecht', 'sprechen'],
  ['lesen', 'to read', 'lese', 'liest', 'liest', 'lest', 'lesen'],
  ['essen', 'to eat', 'esse', 'isst', 'isst', 'esst', 'essen'],
  ['fahren', 'to drive', 'fahre', 'fährst', 'fährt', 'fahrt', 'fahren'],
  ['sehen', 'to see', 'sehe', 'siehst', 'sieht', 'seht', 'sehen'],
];
// fix brauchen ihr-form cleanly
REG_VERBS[9][5] = 'braucht';

const PRONOUNS: [string, number, string][] = [
  ['ich', 2, 'I'],
  ['du', 3, 'you (sg.)'],
  ['er', 4, 'he'],
  ['sie (Sg.)', 4, 'she'],
  ['wir', 6, 'we'],
  ['ihr', 5, 'you (pl.)'],
  ['sie (Pl.)', 6, 'they'],
];

const MODALS: [string, string, Record<string, string>][] = [
  ['können', 'can / able to', { ich: 'kann', du: 'kannst', er: 'kann', wir: 'können', ihr: 'könnt', Sie: 'können' }],
  ['müssen', 'must / have to', { ich: 'muss', du: 'musst', er: 'muss', wir: 'müssen', ihr: 'müsst', Sie: 'müssen' }],
  ['wollen', 'want to', { ich: 'will', du: 'willst', er: 'will', wir: 'wollen', ihr: 'wollt', Sie: 'wollen' }],
  ['dürfen', 'may / allowed to', { ich: 'darf', du: 'darfst', er: 'darf', wir: 'dürfen', ihr: 'dürft', Sie: 'dürfen' }],
  ['sollen', 'should / supposed to', { ich: 'soll', du: 'sollst', er: 'soll', wir: 'sollen', ihr: 'sollt', Sie: 'sollen' }],
  ['mögen', 'like', { ich: 'mag', du: 'magst', er: 'mag', wir: 'mögen', ihr: 'mögt', Sie: 'mögen' }],
  ['möchten', 'would like', { ich: 'möchte', du: 'möchtest', er: 'möchte', wir: 'möchten', ihr: 'möchtet', Sie: 'möchten' }],
];

const MODAL_ACTIONS = [
  ['Deutsch lernen', 'learn German'], ['früh aufstehen', 'get up early'], ['im Büro arbeiten', 'work in the office'],
  ['einen Kaffee trinken', 'drink a coffee'], ['das Buch lesen', 'read the book'], ['pünktlich kommen', 'arrive on time'],
  ['hier parken', 'park here'], ['einkaufen gehen', 'go shopping'], ['Sport machen', 'do sports'],
  ['eine Pause machen', 'take a break'], ['gut schlafen', 'sleep well'], ['das Formular ausfüllen', 'fill out the form'],
  ['den Zug nehmen', 'take the train'], ['am Kurs teilnehmen', 'attend the course'], ['lauter sprechen', 'speak louder'],
];

const SEP_VERBS: [string, string, string, string][] = [
  ['aufstehen', 'steh', 'auf', 'get up'], ['einkaufen', 'kauf', 'ein', 'shop'], ['anrufen', 'ruf', 'an', 'call'],
  ['aufmachen', 'mach', 'auf', 'open'], ['zumachen', 'mach', 'zu', 'close'], ['anmachen', 'mach', 'an', 'turn on'],
  ['ausmachen', 'mach', 'aus', 'turn off'], ['fernsehen', 'sieh', 'fern', 'watch TV'], ['abholen', 'hol', 'ab', 'pick up'],
  ['einladen', 'läd', 'ein', 'invite'], ['aufräumen', 'räum', 'auf', 'tidy up'], ['mitbringen', 'bring', 'mit', 'bring along'],
  ['mitkommen', 'komm', 'mit', 'come along'], ['mitnehmen', 'nimm', 'mit', 'take along'], ['einsteigen', 'steig', 'ein', 'board'],
  ['aussteigen', 'steig', 'aus', 'get off'], ['umsteigen', 'steig', 'um', 'transfer'], ['ankommen', 'komm', 'an', 'arrive'],
  ['abfahren', 'fähr', 'ab', 'depart'], ['ausfüllen', 'füll', 'aus', 'fill out'], ['vorbereiten', 'bereit', 'vor', 'prepare'],
  ['zurückkommen', 'komm', 'zurück', 'come back'], ['zurückgeben', 'gib', 'zurück', 'return'], ['anfangen', 'fäng', 'an', 'start'],
  ['aufhören', 'hör', 'auf', 'stop'],
];

const PERFEKT_VERBS: [string, 'haben' | 'sein', string, string][] = [
  ['machen', 'haben', 'gemacht', 'did/made'], ['lernen', 'haben', 'gelernt', 'learned'],
  ['kaufen', 'haben', 'gekauft', 'bought'], ['kochen', 'haben', 'gekocht', 'cooked'],
  ['spielen', 'haben', 'gespielt', 'played'], ['arbeiten', 'haben', 'gearbeitet', 'worked'],
  ['fragen', 'haben', 'gefragt', 'asked'], ['suchen', 'haben', 'gesucht', 'looked for'],
  ['trinken', 'haben', 'getrunken', 'drank'], ['essen', 'haben', 'gegessen', 'ate'],
  ['lesen', 'haben', 'gelesen', 'read'], ['schreiben', 'haben', 'geschrieben', 'wrote'],
  ['sprechen', 'haben', 'gesprochen', 'spoke'], ['sehen', 'haben', 'gesehen', 'saw'],
  ['nehmen', 'haben', 'genommen', 'took'], ['geben', 'haben', 'gegeben', 'gave'],
  ['finden', 'haben', 'gefunden', 'found'], ['helfen', 'haben', 'geholfen', 'helped'],
  ['schlafen', 'haben', 'geschlafen', 'slept'], ['treffen', 'haben', 'getroffen', 'met'],
  ['vergessen', 'haben', 'vergessen', 'forgot'], ['verstehen', 'haben', 'verstanden', 'understood'],
  ['besuchen', 'haben', 'besucht', 'visited'], ['bezahlen', 'haben', 'bezahlt', 'paid'],
  ['telefonieren', 'haben', 'telefoniert', 'called'], ['studieren', 'haben', 'studiert', 'studied'],
  ['gehen', 'sein', 'gegangen', 'went'], ['kommen', 'sein', 'gekommen', 'came'],
  ['fahren', 'sein', 'gefahren', 'drove/went'], ['fliegen', 'sein', 'geflogen', 'flew'],
  ['laufen', 'sein', 'gelaufen', 'ran/walked'], ['schwimmen', 'sein', 'geschwommen', 'swam'],
  ['bleiben', 'sein', 'geblieben', 'stayed'], ['aufstehen', 'sein', 'aufgestanden', 'got up'],
  ['umziehen', 'sein', 'umgezogen', 'moved house'], ['passieren', 'sein', 'passiert', 'happened'],
  ['ankommen', 'sein', 'angekommen', 'arrived'], ['abfahren', 'sein', 'abgefahren', 'departed'],
  ['einsteigen', 'sein', 'eingestiegen', 'boarded'], ['einschlafen', 'sein', 'eingeschlafen', 'fell asleep'],
];

const SUB_CLAUSES: [string, 'weil' | 'dass' | 'wenn', string, string, string][] = [
  ['Ich bleibe zu Hause', 'weil', 'ich krank bin', 'I stay home because I am sick.', 'weil kicks "bin" to the end.'],
  ['Er lernt Deutsch', 'weil', 'er in Berlin arbeitet', 'He learns German because he works in Berlin.', 'weil sends "arbeitet" to the end.'],
  ['Sie ist müde', 'weil', 'sie lange gearbeitet hat', 'She is tired because she worked long.', 'Auxiliary "hat" goes last.'],
  ['Wir nehmen den Bus', 'weil', 'es stark regnet', 'We take the bus because it rains hard.', 'weil sends "regnet" to the end.'],
  ['Ich glaube', 'dass', 'das Wetter gut wird', 'I believe that the weather will be good.', 'dass sends "wird" to the end.'],
  ['Sie sagt', 'dass', 'sie morgen Zeit hat', 'She says that she has time tomorrow.', 'dass kicks "hat" to the end.'],
  ['Wir hoffen', 'dass', 'du bald kommst', 'We hope that you come soon.', 'dass puts "kommst" last.'],
  ['Er weiß', 'dass', 'der Kurs früh beginnt', 'He knows that the course starts early.', 'dass puts "beginnt" last.'],
  ['Ich rufe dich an', 'wenn', 'ich Zeit habe', 'I will call you if/when I have time.', 'wenn puts "habe" at the end.'],
  ['Wir gehen spazieren', 'wenn', 'die Sonne scheint', 'We go for a walk when the sun shines.', 'wenn puts "scheint" at the end.'],
  ['Du wirst besser', 'wenn', 'du täglich übst', 'You get better if you practice daily.', 'wenn puts "übst" at the end.'],
  ['Sag mir Bescheid', 'wenn', 'der Zug ankommt', 'Let me know when the train arrives.', 'Separable verb rejoins at the end!'],
];

const REFL_VERBS: [string, 'Akk' | 'Dat', string][] = [
  ['sich freuen', 'Akk', 'be happy / look forward'],
  ['sich beeilen', 'Akk', 'hurry'],
  ['sich ausruhen', 'Akk', 'rest'],
  ['sich vorstellen', 'Akk', 'introduce oneself'],
  ['sich entschuldigen', 'Akk', 'apologize'],
  ['sich erinnern', 'Akk', 'remember'],
  ['sich interessieren', 'Akk', 'be interested in'],
  ['sich erkälten', 'Akk', 'catch a cold'],
  ['sich treffen', 'Akk', 'meet up'],
  ['sich unterhalten', 'Akk', 'converse'],
  ['sich bewerben', 'Akk', 'apply for'],
  ['sich beschweren', 'Akk', 'complain'],
  ['sich setzen', 'Akk', 'sit down'],
  ['sich waschen (mit Obj.)', 'Dat', 'wash one’s hands/face'],
  ['sich anziehen (mit Obj.)', 'Dat', 'put on a coat/shoes'],
  ['sich kaufen', 'Dat', 'buy for oneself'],
  ['sich merken', 'Dat', 'keep in mind'],
  ['sich wünschen', 'Dat', 'wish for oneself'],
  ['sich putzen (die Zähne)', 'Dat', 'brush one’s teeth'],
  ['sich leisten', 'Dat', 'afford for oneself'],
];

const REFL_FORMS: Record<string, { Akk: string; Dat: string }> = {
  ich: { Akk: 'mich', Dat: 'mir' },
  du: { Akk: 'dich', Dat: 'dir' },
  er: { Akk: 'sich', Dat: 'sich' },
  sie: { Akk: 'sich', Dat: 'sich' },
  wir: { Akk: 'uns', Dat: 'uns' },
  ihr: { Akk: 'euch', Dat: 'euch' },
  Sie: { Akk: 'sich', Dat: 'sich' },
};

const REL_TABLE: Record<'der' | 'die' | 'das' | 'die (Pl.)', Record<'Nom' | 'Akk' | 'Dat', string>> = {
  der: { Nom: 'der', Akk: 'den', Dat: 'dem' },
  die: { Nom: 'die', Akk: 'die', Dat: 'der' },
  das: { Nom: 'das', Akk: 'das', Dat: 'dem' },
  'die (Pl.)': { Nom: 'die', Akk: 'die', Dat: 'denen' },
};

const K2_VERBS: [string, string, Record<string, string>][] = [
  ['sein', 'would be', { ich: 'wäre', du: 'wärst', er: 'wäre', wir: 'wären', ihr: 'wärt', Sie: 'wären' }],
  ['haben', 'would have', { ich: 'hätte', du: 'hättest', er: 'hätte', wir: 'hätten', ihr: 'hättet', Sie: 'hätten' }],
  ['können', 'could', { ich: 'könnte', du: 'könntest', er: 'könnte', wir: 'könnten', ihr: 'könntet', Sie: 'könnten' }],
  ['müssen', 'would have to', { ich: 'müsste', du: 'müsstest', er: 'müsste', wir: 'müssten', ihr: 'müsstet', Sie: 'müssten' }],
  ['sollen', 'should', { ich: 'sollte', du: 'solltest', er: 'sollte', wir: 'sollten', ihr: 'solltet', Sie: 'sollten' }],
  ['werden (würde)', 'would', { ich: 'würde', du: 'würdest', er: 'würde', wir: 'würden', ihr: 'würdet', Sie: 'würden' }],
  ['dürfen', 'might / would be allowed', { ich: 'dürfte', du: 'dürftest', er: 'dürfte', wir: 'dürften', ihr: 'dürftet', Sie: 'dürften' }],
];

const PASSIVE_VERBS: [string, string, string][] = [
  ['bauen', 'gebaut', 'built'], ['prüfen', 'geprüft', 'checked'], ['unterschreiben', 'unterschrieben', 'signed'],
  ['reparieren', 'repariert', 'repaired'], ['bezahlen', 'bezahlt', 'paid'], ['öffnen', 'geöffnet', 'opened'],
  ['schließen', 'geschlossen', 'closed'], ['liefern', 'geliefert', 'delivered'], ['verkaufen', 'verkauft', 'sold'],
  ['waschen', 'gewaschen', 'washed'], ['drucken', 'gedruckt', 'printed'], ['lösen', 'gelöst', 'solved'],
  ['verbessern', 'verbessert', 'improved'], ['vorbereiten', 'vorbereitet', 'prepared'], ['diskutieren', 'diskutiert', 'discussed'],
  ['kochen', 'gekocht', 'cooked'], ['senden', 'gesendet', 'sent'], ['reinigen', 'gereinigt', 'cleaned'],
  ['lesen', 'gelesen', 'read'], ['schreiben', 'geschrieben', 'written'],
];

const INF_PATTERNS: ['um' | 'ohne' | 'statt', string, string, string][] = [
  ['um', 'Ich lerne täglich, ___ die Prüfung zu bestehen.', 'in order to pass the exam', 'Purpose → um ... zu + Infinitiv.'],
  ['um', 'Er spart Geld, ___ eine Reise zu machen.', 'in order to take a trip', 'Purpose → um ... zu + Infinitiv.'],
  ['um', 'Sie geht joggen, ___ fit zu bleiben.', 'in order to stay fit', 'Purpose → um ... zu + Infinitiv.'],
  ['um', 'Wir treffen uns, ___ das Projekt zu planen.', 'in order to plan the project', 'Purpose → um ... zu + Infinitiv.'],
  ['ohne', 'Er geht raus, ___ eine Jacke anzuziehen.', 'without putting on a jacket', 'Negative manner → ohne ... zu.'],
  ['ohne', 'Sie unterschreibt, ___ den Text zu lesen.', 'without reading the text', 'Negative manner → ohne ... zu.'],
  ['ohne', 'Wir fahren los, ___ früh zu tanken.', 'without refueling early', 'Negative manner → ohne ... zu.'],
  ['ohne', 'Er spricht schnell, ___ Pausen zu machen.', 'without making pauses', 'Negative manner → ohne ... zu.'],
  ['statt', 'Er schläft, ___ für den Test zu lernen.', 'instead of studying for the test', 'Substitution → statt ... zu.'],
  ['statt', 'Sie fährt Taxi, ___ den Bus zu nehmen.', 'instead of taking the bus', 'Substitution → statt ... zu.'],
  ['statt', 'Wir kaufen Obst, ___ Süßigkeiten zu essen.', 'instead of eating sweets', 'Substitution → statt ... zu.'],
  ['statt', 'Er redet, ___ ruhig zuzuhören.', 'instead of listening calmly', 'Substitution → statt ... zu.'],
];

export function expandGrammarPractice(
  topicId: string,
  level: Level,
  topicTitle: string,
  existing: PracticeQuestion[]
): PracticeQuestion[] {
  const out = [...existing];
  const seen = new Set(out.map((q) => q.question.toLowerCase()));
  const add = (q: PracticeQuestion) => {
    const k = q.question.toLowerCase();
    if (seen.has(k) || out.length >= 100) return;
    seen.add(k);
    out.push(q);
  };

  const singNouns = VOCABULARY_DB.filter(
    (v) => v.category === 'noun' && (v.article === 'der' || v.article === 'die' || v.article === 'das') && !v.german.includes(' ')
  );

  if (topicId === 'GR-A1-01') {
    for (let i = 0; i < REG_VERBS.length * PRONOUNS.length && out.length < 100; i++) {
      const v = REG_VERBS[i % REG_VERBS.length];
      const [pron, idx, pEn] = PRONOUNS[Math.floor(i / REG_VERBS.length) % PRONOUNS.length];
      const ans = v[idx];
      const dist = [v[2], v[3], v[4], v[5], v[6]].filter((x) => x !== ans);
      while (dist.length < 3) dist.push(`${v[0].replace(/en$/, '')}et`);
      add(mc(`GR01-X${out.length + 1}`, level, topicTitle, 'conjugation', `Conjugate "${v[0]}" (${v[1]}): ${pron} ___`, ans, dist, `${pEn} ${v[1].replace(/^to /, '')}`, `In present tense, "${pron}" + "${v[0]}" = "${ans}".`, i));
    }
  } else if (topicId === 'GR-A1-02') {
    const subs = Object.keys(MODALS[0][2]);
    for (let i = 0; i < 200 && out.length < 100; i++) {
      const [mod, en, forms] = MODALS[i % MODALS.length];
      const sub = subs[Math.floor(i / MODALS.length) % subs.length];
      const [actDe, actEn] = MODAL_ACTIONS[(i * 3) % MODAL_ACTIONS.length];
      const ans = forms[sub];
      const dist = Object.values(forms).filter((x) => x !== ans);
      add(mc(`GR02-X${out.length + 1}`, level, topicTitle, 'conjugation', `${sub} ___ heute ${actDe}. (${mod} = ${en})`, ans, dist, `${sub} ${en} ${actEn} today.`, `Modal verb "${mod}" with "${sub}" is "${ans}"; action infinitive stays at the end.`, i));
    }
  } else if (topicId === 'GR-A1-03') {
    const subs: [string, string][] = [['ich', 'e'], ['du', 'st'], ['er', 't'], ['wir', 'en'], ['ihr', 't'], ['sie', 'en']];
    for (let i = 0; i < 160 && out.length < 100; i++) {
      const [inf, stem, pref, en] = SEP_VERBS[i % SEP_VERBS.length];
      const [sub] = subs[Math.floor(i / SEP_VERBS.length) % subs.length];
      const isPrefQuiz = i % 2 === 0;
      if (isPrefQuiz) {
        add(mc(`GR03-X${out.length + 1}`, level, topicTitle, 'word_order', `Separable verb "${inf}" (${en}): ${sub} ${stem === 'läd' ? 'lädt' : stem === 'fähr' ? 'fährt' : stem === 'fäng' ? 'fängt' : stem === 'sieh' ? 'sieht' : stem === 'nimm' ? 'nimmt' : stem === 'gib' ? 'gibt' : stem + 'e'} ... ___ (end prefix)`, pref, ['auf', 'ein', 'aus', 'an', 'ab', 'zu', 'mit', 'um'].filter((x) => x !== pref).slice(0, 3), `${sub} ${en}`, `In main clauses, separable verb "${inf}" splits "${pref}" to the very end.`, i));
      } else {
        add(mc(`GR03-X${out.length + 1}`, level, topicTitle, 'grammar', `In a "weil"-clause, how do you write "${inf}" (${en}) with "ich"? ...weil ich ___`, pref + (inf.slice(pref.length).replace(/en$/, 'e')), [pref + ' ' + inf.slice(pref.length), inf.slice(pref.length) + ' ' + pref, inf], `...because I ${en}.`, `In subordinate clauses, the separable prefix rejoins the verb at the end!`, i + 5));
      }
    }
  } else if (topicId === 'GR-A1-04') {
    for (let i = 0; i < singNouns.length && out.length < 100; i++) {
      const n = singNouns[(i * 13 + 3) % singNouns.length];
      const art = n.article as 'der' | 'die' | 'das';
      const keinAkk = art === 'der' ? 'keinen' : art === 'die' ? 'keine' : 'kein';
      if (i % 2 === 0) {
        add(mc(`GR04-X${out.length + 1}`, level, topicTitle, 'grammar', `Negate the indefinite noun: Ich habe ___ ${n.german}. (${n.english})`, keinAkk, ['nicht', 'kein', 'keine', 'keinen'].filter((x) => x !== keinAkk).slice(0, 3), `I do not have a ${n.english}.`, `Use "kein-" (${keinAkk} in Akkusativ) to negate nouns without a definite article.`, i));
      } else {
        add(mc(`GR04-X${out.length + 1}`, level, topicTitle, 'grammar', `Choose kein vs. nicht: Ich kaufe ${art === 'der' ? 'den' : art} ${n.german} heute ___.`, 'nicht', ['kein', 'keine', 'keinen'], `I am not buying the ${n.english} today.`, `Use "nicht" to negate verbs, adjectives, or nouns WITH a definite article (${art === 'der' ? 'den' : art}).`, i));
      }
    }
  } else if (topicId === 'GR-A2-01') {
    for (let i = 0; i < PERFEKT_VERBS.length * 3 && out.length < 100; i++) {
      const [inf, aux, pp, en] = PERFEKT_VERBS[i % PERFEKT_VERBS.length];
      if (i < PERFEKT_VERBS.length) {
        add(mc(`GR05-X${out.length + 1}`, level, topicTitle, 'conjugation', `Perfekt auxiliary for "${inf}" (${en}): Ich ___ ${pp}.`, aux === 'haben' ? 'habe' : 'bin', [aux === 'haben' ? 'bin' : 'habe', 'hat', 'ist'], `I ${en}.`, `"${inf}" forms Perfekt with "${aux}".`, i));
      } else if (i < PERFEKT_VERBS.length * 2) {
        add(mc(`GR05-X${out.length + 1}`, level, topicTitle, 'conjugation', `Choose the Partizip II of "${inf}" (${en}):`, pp, [`ge${inf.replace(/en$/, 't')}`, `ge${inf}`, `${inf.replace(/en$/, 'te')}`].filter((x) => x !== pp).slice(0, 3), `${inf} → ${pp}`, `Partizip II of "${inf}" is "${pp}" (with ${aux}).`, i + 7));
      } else {
        add(mc(`GR05-X${out.length + 1}`, level, topicTitle, 'conjugation', `Wir ___ gestern ${pp}. (${inf})`, aux === 'haben' ? 'haben' : 'sind', [aux === 'haben' ? 'sind' : 'haben', 'habt', 'seid'], `We ${en} yesterday.`, `Plural "wir" + ${aux} = "${aux === 'haben' ? 'haben' : 'sind'}".`, i + 11));
      }
    }
  } else if (topicId === 'GR-A2-02') {
    for (let i = 0; i < 120 && out.length < 100; i++) {
      const [main, conj, sub, en, why] = SUB_CLAUSES[i % SUB_CLAUSES.length];
      const variant = Math.floor(i / SUB_CLAUSES.length);
      if (variant === 0) {
        const words = sub.split(' ');
        const verb = words[words.length - 1];
        const mid = words.slice(0, -1).join(' ');
        add(mc(`GR06-X${out.length + 1}`, level, topicTitle, 'word_order', `Complete the subordinate clause: ${main}, ${conj} ___`, `${mid} ${verb}.`, [`${verb} ${mid}.`, `${words[0]} ${verb} ${words.slice(1, -1).join(' ')}.`, `${mid}.`], en, why, i));
      } else {
        const tag = variant > 1 ? ` (Practice #${variant + 1})` : '';
        add(mc(`GR06-X${out.length + 1}`, level, topicTitle, 'word_order', `Choose the best connector${tag}: ${main}, ___ ${sub}.`, conj, ['aber', 'denn', 'sondern', 'und'].slice(0, 3), en, `${conj} sends the verb to the end (${why})`, i + variant * 3));
      }
    }
  } else if (topicId === 'GR-A2-03') {
    const subs = Object.keys(REFL_FORMS);
    for (let i = 0; i < 140 && out.length < 100; i++) {
      const [verb, kase, en] = REFL_VERBS[i % REFL_VERBS.length];
      const sub = subs[Math.floor(i / REFL_VERBS.length) % subs.length];
      const ans = REFL_FORMS[sub][kase];
      add(mc(`GR07-X${out.length + 1}`, level, topicTitle, 'cases', `Reflexive pronoun (${kase}) for "${verb}" (${en}): ${sub} (${verb}) → ___`, ans, ['mich', 'mir', 'dich', 'dir', 'sich', 'uns', 'euch'].filter((x) => x !== ans).slice(0, 3), `${sub} — ${en}`, `With "${verb}", use ${kase} reflexive pronoun "${ans}" for "${sub}".`, i));
    }
  } else if (topicId === 'GR-B1-01') {
    const relCases: ('Nom' | 'Akk' | 'Dat')[] = ['Nom', 'Akk', 'Dat'];
    for (let i = 0; i < singNouns.length && out.length < 100; i++) {
      const n = singNouns[(i * 11 + 5) % singNouns.length];
      const art = n.article as 'der' | 'die' | 'das';
      const kase = relCases[i % 3];
      const ans = REL_TABLE[art][kase];
      const clause = kase === 'Nom'
        ? `___ heute sehr wichtig ist.`
        : kase === 'Akk'
        ? `___ wir morgen kaufen.`
        : `___ ich gestern geholfen habe.`;
      add(mc(`GR08-X${out.length + 1}`, level, topicTitle, 'cases', `Relative pronoun (${kase} for ${art} ${n.german}): Das ist ${art} ${n.german}, ${clause}`, ans, ['der', 'die', 'das', 'den', 'dem', 'denen'].filter((x) => x !== ans).slice(0, 3), `That is the ${n.english} that...`, `Gender comes from "${art} ${n.german}", case (${kase}) comes from the relative clause → "${ans}".`, i));
    }
  } else if (topicId === 'GR-B1-02') {
    const subs = Object.keys(K2_VERBS[0][2]);
    for (let i = 0; i < 140 && out.length < 100; i++) {
      const [inf, en, forms] = K2_VERBS[i % K2_VERBS.length];
      const sub = subs[Math.floor(i / K2_VERBS.length) % subs.length];
      const ans = forms[sub];
      const ctx = i % 2 === 0 ? 'wenn ich mehr Zeit hätte.' : 'gerne einen Kaffee bestellen.';
      add(mc(`GR09-X${out.length + 1}`, level, topicTitle, 'conjugation', `Konjunktiv II (${inf} = ${en}): ${sub} ___ ${ctx}`, ans, Object.values(forms).filter((x) => x !== ans).slice(0, 3), `${sub} ${en}...`, `Konjunktiv II of "${inf}" for "${sub}" is "${ans}".`, i));
    }
  } else if (topicId === 'GR-B1-03') {
    for (let i = 0; i < PASSIVE_VERBS.length * 5 && out.length < 100; i++) {
      const [inf, pp, en] = PASSIVE_VERBS[i % PASSIVE_VERBS.length];
      const mode = Math.floor(i / PASSIVE_VERBS.length) % 5;
      const n = singNouns[(i * 5 + 2) % singNouns.length];
      const art = n.article as 'der' | 'die' | 'das';
      if (mode === 0) {
        add(mc(`GR10-X${out.length + 1}`, level, topicTitle, 'grammar', `Present Passive (${inf}): ${art} ${n.german} ___ heute ${pp}.`, 'wird', ['wurde', 'ist', 'hat'], `The ${n.english} is ${en} today.`, 'Präsens Vorgangspassiv = wird + Partizip II.', i));
      } else if (mode === 1) {
        add(mc(`GR10-X${out.length + 1}`, level, topicTitle, 'grammar', `Past Passive (${inf}): ${art} ${n.german} ___ gestern ${pp}.`, 'wurde', ['wird', 'war', 'hatte'], `The ${n.english} was ${en} yesterday.`, 'Präteritum Vorgangspassiv = wurde + Partizip II.', i));
      } else if (mode === 2) {
        add(mc(`GR10-X${out.length + 1}`, level, topicTitle, 'grammar', `Choose the Partizip II for passive (${inf}): Es wird ___.`, pp, [`${inf}t`, `ge${inf}`, `${inf}te`].filter((x) => x !== pp).slice(0, 3), `It is being ${en}.`, `Passive always ends with Partizip II ("${pp}").`, i));
      } else if (mode === 3) {
        add(mc(`GR10-X${out.length + 1}`, level, topicTitle, 'grammar', `Plural Present Passive: Die Dokumente ___ heute ${pp}.`, 'werden', ['wird', 'wurden', 'sind'], `The documents are being ${en} today.`, 'Plural passive uses "werden + Partizip II".', i));
      } else {
        add(mc(`GR10-X${out.length + 1}`, level, topicTitle, 'grammar', `Modal Passive: ${art} ${n.german} muss heute ${pp} ___.`, 'werden', ['wird', 'wurde', 'sein'], `The ${n.english} must be ${en} today.`, 'Modal + passive = muss + Partizip II + werden.', i));
      }
    }
  } else if (topicId === 'GR-B1-04') {
    for (let i = 0; i < 120 && out.length < 100; i++) {
      const [conj, tpl, en, why] = INF_PATTERNS[i % INF_PATTERNS.length];
      const variant = Math.floor(i / INF_PATTERNS.length);
      const q = variant === 0 ? tpl : `[Drill ${variant + 1}] ${tpl}`;
      add(mc(`GR11-X${out.length + 1}`, level, topicTitle, 'word_order', q, conj, ['um', 'ohne', 'statt', 'weil'].filter((x) => x !== conj).slice(0, 3), en, why, i));
    }
  }

  // Fallback padding if any topic is still < 100
  let p = 0;
  while (out.length < 100 && p < singNouns.length) {
    const n = singNouns[p++];
    const art = n.article as 'der' | 'die' | 'das';
    add(mc(`${topicId}-PAD${out.length + 1}`, level, topicTitle, 'grammar', `Select the correct nominative article for "${n.german}" (${n.english}):`, art, ['der', 'die', 'das'].filter((x) => x !== art), `${art} ${n.german}`, `Memorize "${art} ${n.german}".`, p));
  }

  return out.slice(0, 100);
}
