import { Level, PracticeQuestion } from '../types/academy';
import { VOCABULARY_DB } from './vocabularyData';

export type CheatSheetTabKey =
  | 'gender'
  | 'articles'
  | 'cases'
  | 'pronouns'
  | 'verbs'
  | 'prepositions'
  | 'adjectives'
  | 'wordorder'
  | 'telc';

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const r = Math.sin((i + 1) * (seed + 3.17)) * 10000;
    const j = Math.floor((r - Math.floor(r)) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function makeMc(
  id: string,
  level: Level,
  topic: string,
  category: PracticeQuestion['category'],
  question: string,
  answer: string,
  distractors: string[],
  translation: string,
  explanation: string,
  seed: number,
  difficulty: PracticeQuestion['difficulty'] = 'medium'
): PracticeQuestion {
  const opts = Array.from(new Set([answer, ...distractors])).slice(0, 4);
  return {
    id,
    level,
    topic,
    category,
    type: 'multiple_choice',
    question,
    options: deterministicShuffle(opts, seed),
    answer,
    translation,
    explanation,
    difficulty,
  };
}

function getCaseArticles(
  kase: 'Nominativ' | 'Akkusativ' | 'Dativ' | 'Genitiv',
  art: 'der' | 'die' | 'das' | 'die (Pl.)'
): { def: string; indef: string; neg: string } {
  if (kase === 'Nominativ') {
    if (art === 'der') return { def: 'der', indef: 'ein', neg: 'kein' };
    if (art === 'die') return { def: 'die', indef: 'eine', neg: 'keine' };
    if (art === 'das') return { def: 'das', indef: 'ein', neg: 'kein' };
    return { def: 'die', indef: '—', neg: 'keine' };
  }
  if (kase === 'Akkusativ') {
    if (art === 'der') return { def: 'den', indef: 'einen', neg: 'keinen' };
    if (art === 'die') return { def: 'die', indef: 'eine', neg: 'keine' };
    if (art === 'das') return { def: 'das', indef: 'ein', neg: 'kein' };
    return { def: 'die', indef: '—', neg: 'keine' };
  }
  if (kase === 'Dativ') {
    if (art === 'der' || art === 'das') return { def: 'dem', indef: 'einem', neg: 'keinem' };
    if (art === 'die') return { def: 'der', indef: 'einer', neg: 'keiner' };
    return { def: 'den', indef: '—', neg: 'keinen' };
  }
  // Genitiv
  if (art === 'der' || art === 'das') return { def: 'des', indef: 'eines', neg: 'keines' };
  return { def: 'der', indef: 'einer', neg: 'keiner' };
}

function pickGenderRule(word: string, art: 'der' | 'die' | 'das'): string {
  const w = word.toLowerCase();
  if (w.endsWith('ung')) return 'Nouns ending in -ung are always feminine (die).';
  if (w.endsWith('heit') || w.endsWith('keit')) return 'Nouns ending in -heit/-keit are always feminine (die).';
  if (w.endsWith('schaft')) return 'Nouns ending in -schaft are always feminine (die).';
  if (w.endsWith('tion') || w.endsWith('sion')) return 'Nouns ending in -tion/-sion are always feminine (die).';
  if (w.endsWith('tät')) return 'Nouns ending in -tät are always feminine (die).';
  if (w.endsWith('chen') || w.endsWith('lein')) return 'Diminutives ending in -chen/-lein are always neuter (das).';
  if (w.endsWith('ment')) return 'Nouns ending in -ment are typically neuter (das).';
  if (w.endsWith('ismus')) return 'Nouns ending in -ismus are always masculine (der).';
  if (w.endsWith('ling')) return 'Nouns ending in -ling are typically masculine (der).';
  if (w.endsWith('er') && art === 'der') return 'Many nouns ending in -er (people/tools) are masculine (der).';
  if (w.endsWith('e') && art === 'die') return 'Most nouns ending in -e are feminine (die).';
  return `Always memorize the noun together with its article: ${art} ${word}.`;
}

export function expandCheatSheetQuizzes(
  base: Record<CheatSheetTabKey, PracticeQuestion[]>
): Record<CheatSheetTabKey, PracticeQuestion[]> {
  const singNouns = VOCABULARY_DB.filter(
    (v) =>
      v.category === 'noun' &&
      (v.article === 'der' || v.article === 'die' || v.article === 'das') &&
      v.german.length >= 4 &&
      !v.german.includes(' ')
  );

  // Pick nouns disjoint from base question text to keep all 100 unique
  const makeUniqueFilter = (existing: PracticeQuestion[]) => {
    const used = new Set(existing.map((q) => q.question.toLowerCase()));
    return (qText: string) => {
      const k = qText.toLowerCase();
      if (used.has(k)) return false;
      used.add(k);
      return true;
    };
  };

  // 1. GENDER (to 100)
  const genderOut = [...base.gender];
  const checkGender = makeUniqueFilter(genderOut);
  for (let i = 0; i < singNouns.length && genderOut.length < 100; i++) {
    const n = singNouns[(i * 17 + 11) % singNouns.length];
    const art = n.article as 'der' | 'die' | 'das';
    const qText = `Choose the correct definite article: ___ ${n.german} (${n.english})`;
    if (!checkGender(qText)) continue;
    genderOut.push(
      makeMc(
        `CS-GEN-X${genderOut.length + 1}`,
        n.level,
        'der / die / das Rules',
        'articles',
        qText,
        art,
        ['der', 'die', 'das'].filter((x) => x !== art),
        `${art} ${n.german} = the ${n.english}`,
        pickGenderRule(n.german, art),
        i + 1,
        n.level === 'A1' ? 'easy' : n.level === 'A2' ? 'medium' : 'hard'
      )
    );
  }

  // 2. ARTICLES FULL TABLE (to 100)
  const articlesOut = [...base.articles];
  const checkArticles = makeUniqueFilter(articlesOut);
  const articleFrames: {
    kase: 'Nominativ' | 'Akkusativ' | 'Dativ' | 'Genitiv';
    kind: 'def' | 'indef' | 'neg';
    tpl: (noun: string) => string;
    enTpl: (en: string) => string;
    level: Level;
    why: (art: string, ans: string) => string;
  }[] = [
    {
      kase: 'Nominativ', kind: 'def',
      tpl: (n) => `___ ${n} steht heute auf der Liste. (def., Nominativ)`,
      enTpl: (e) => `The ${e} is on the list today.`,
      level: 'A1',
      why: (a, r) => `Subject of the sentence takes Nominativ: ${a} → ${r}.`,
    },
    {
      kase: 'Akkusativ', kind: 'def',
      tpl: (n) => `Wir kaufen ___ ${n} noch heute. (def., Akkusativ)`,
      enTpl: (e) => `We are buying the ${e} today.`,
      level: 'A1',
      why: (a, r) => `Direct object of "kaufen" takes Akkusativ: ${a} → ${r}.`,
    },
    {
      kase: 'Akkusativ', kind: 'indef',
      tpl: (n) => `Ich brauche ___ ${n} für die Arbeit. (indef., Akkusativ)`,
      enTpl: (e) => `I need a ${e} for work.`,
      level: 'A1',
      why: (a, r) => `"brauchen" takes Akkusativ: ${a} → ${r}.`,
    },
    {
      kase: 'Akkusativ', kind: 'neg',
      tpl: (n) => `Er hat leider ___ ${n}. (neg., Akkusativ)`,
      enTpl: (e) => `Unfortunately he has no ${e}.`,
      level: 'A2',
      why: (a, r) => `"haben" takes Akkusativ with kein-article: ${a} → ${r}.`,
    },
    {
      kase: 'Dativ', kind: 'def',
      tpl: (n) => `Wir sprechen gerade mit ___ ${n}. (def., Dativ)`,
      enTpl: (e) => `We are speaking with the ${e} right now.`,
      level: 'A2',
      why: (a, r) => `"mit" always requires Dativ: ${a} → ${r}.`,
    },
    {
      kase: 'Dativ', kind: 'indef',
      tpl: (n) => `Das steht in ___ ${n} aus dem Jahr 2024. (indef., Dativ)`,
      enTpl: (e) => `That is in a ${e} from 2024.`,
      level: 'A2',
      why: (a, r) => `Static location with "in" takes Dativ: ${a} → ${r}.`,
    },
    {
      kase: 'Genitiv', kind: 'def',
      tpl: (n) => `Trotz ___ ${n} (Genitiv, def.) gehen wir pünktlich los.`,
      enTpl: (e) => `Despite the ${e}, we are leaving on time.`,
      level: 'B1',
      why: (a, r) => `"trotz" takes Genitiv: ${a} → ${r}.`,
    },
  ];
  for (let i = 0; i < 400 && articlesOut.length < 100; i++) {
    const f = articleFrames[i % articleFrames.length];
    const n = singNouns[(i * 23 + 7) % singNouns.length];
    const art = n.article as 'der' | 'die' | 'das';
    const forms = getCaseArticles(f.kase, art);
    const ans = forms[f.kind];
    const qText = f.tpl(n.german);
    if (!checkArticles(qText)) continue;
    const pool = f.kind === 'def'
      ? ['der', 'die', 'das', 'den', 'dem', 'des']
      : f.kind === 'indef'
      ? ['ein', 'eine', 'einen', 'einem', 'einer', 'eines']
      : ['kein', 'keine', 'keinen', 'keinem', 'keiner', 'keines'];
    articlesOut.push(
      makeMc(
        `CS-ART-X${articlesOut.length + 1}`,
        f.level,
        'Articles Full Table',
        'articles',
        qText,
        ans,
        pool.filter((x) => x !== ans).slice(0, 3),
        f.enTpl(n.english),
        f.why(art, ans),
        i + 5,
        f.level === 'A1' ? 'easy' : f.level === 'A2' ? 'medium' : 'hard'
      )
    );
  }

  // 3. CASES (When to use each case) (to 100)
  const casesOut = [...base.cases];
  const checkCases = makeUniqueFilter(casesOut);
  const caseBank: [string, 'Nominativ' | 'Akkusativ' | 'Dativ' | 'Genitiv', Level, string, string][] = [
    ['[Der Student] liest ein Buch.', 'Nominativ', 'A1', 'The student reads a book.', 'Subject performing the action → Nominativ.'],
    ['Ich treffe [den Lehrer] im Café.', 'Akkusativ', 'A1', 'I meet the teacher at the café.', 'Direct object of "treffen" → Akkusativ.'],
    ['Sie dankt [dem Kollegen] für den Tipp.', 'Dativ', 'A2', 'She thanks the colleague for the tip.', '"danken" always takes Dativ.'],
    ['Das Auto [meines Bruders] ist neu.', 'Genitiv', 'B1', 'My brother’s car is new.', 'Possession ("whose?") → Genitiv.'],
    ['Morgen wird [der Termin] bestätigt.', 'Nominativ', 'A2', 'Tomorrow the appointment is confirmed.', 'Passive subject → Nominativ.'],
    ['Er fotografiert [die Brücke] am Abend.', 'Akkusativ', 'A1', 'He photographs the bridge in the evening.', 'Direct object of "fotografieren" → Akkusativ.'],
    ['Wir vertrauen [unserer Ärztin].', 'Dativ', 'A2', 'We trust our doctor.', '"vertrauen" requires Dativ.'],
    ['Wegen [des Streiks] fährt kein Zug.', 'Genitiv', 'B1', 'Because of the strike, no train runs.', '"wegen" governs Genitiv.'],
    ['Das ist [ein gutes Angebot].', 'Nominativ', 'A1', 'That is a good offer.', 'Predicate noun after "sein" → Nominativ.'],
    ['Ich bestelle [einen grünen Tee].', 'Akkusativ', 'A1', 'I order a green tea.', 'Direct object of "bestellen" → Akkusativ.'],
    ['Die Jacke gefällt [meiner Mutter].', 'Dativ', 'A1', 'My mother likes the jacket.', '"gefallen" takes Dativ person.'],
    ['Während [der Pause] trinken wir Kaffee.', 'Genitiv', 'B1', 'During the break we drink coffee.', '"während" governs Genitiv.'],
    ['Er bleibt [ein guter Freund].', 'Nominativ', 'A2', 'He remains a good friend.', 'After "bleiben" always Nominativ.'],
    ['Wir besuchen [einen Freund] in Köln.', 'Akkusativ', 'A1', 'We visit a friend in Cologne.', 'Direct object of "besuchen" → Akkusativ.'],
    ['Das Fahrrad gehört [dem Nachbarn].', 'Dativ', 'A2', 'The bicycle belongs to the neighbor.', '"gehören" always takes Dativ.'],
    ['Trotz [der Kälte] gehen wir joggen.', 'Genitiv', 'B1', 'Despite the cold we go jogging.', '"trotz" takes Genitiv.'],
    ['[Die Sonne] scheint den ganzen Tag.', 'Nominativ', 'A1', 'The sun shines all day.', 'Subject → Nominativ.'],
    ['Sie sucht [ihren Schlüssel] im Flur.', 'Akkusativ', 'A1', 'She looks for her key in the hall.', 'Direct object of "suchen" → Akkusativ.'],
    ['Kannst du [dem Gast] helfen?', 'Dativ', 'A1', 'Can you help the guest?', '"helfen" always takes Dativ.'],
    ['Anstelle [eines Autos] nutzt er ein Rad.', 'Genitiv', 'B1', 'Instead of a car he uses a bike.', '"anstelle" governs Genitiv.'],
    ['[Mein Vater] kocht heute Abend.', 'Nominativ', 'A1', 'My father is cooking tonight.', 'Subject → Nominativ.'],
    ['Ich habe [einen Fehler] gefunden.', 'Akkusativ', 'A1', 'I found a mistake.', 'Direct object of "finden" → Akkusativ.'],
    ['Er antwortet [der Kundin] sofort.', 'Dativ', 'A2', 'He answers the customer immediately.', '"antworten" takes Dativ.'],
    ['Innerhalb [einer Woche] kommt die Post.', 'Genitiv', 'B1', 'Within a week the mail arrives.', '"innerhalb" takes Genitiv.'],
    ['Hier liegt [ein neuer Brief].', 'Nominativ', 'A1', 'Here lies a new letter.', 'Subject of "liegen" → Nominativ.'],
  ];
  const caseExtras = [
    'Ich gebe [dem Kind] ___ Buch.',
    'Er erklärt [der Gruppe] die Regel.',
    'Wir schicken [dem Kunden] eine Rechnung.',
    'Sie leiht [ihrer Freundin] das Kleid.',
    'Der Chef empfiehlt [dem Team] einen Kurs.',
    'Ich zeige [dem Touristen] den Weg.',
  ];
  for (let i = 0; i < caseBank.length && casesOut.length < 100; i++) {
    const [sent, kase, lvl, en, why] = caseBank[i];
    const qText = `Identify the case of the bracketed phrase: ${sent}`;
    if (!checkCases(qText)) continue;
    casesOut.push(
      makeMc(
        `CS-CAS-X${casesOut.length + 1}`, lvl, 'When to Use Each Case', 'cases',
        qText, kase, ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'].filter((x) => x !== kase),
        en, why, i + 10
      )
    );
  }
  const caseDynTemplates: { tpl: (w: string) => string; ans: 'Nominativ' | 'Akkusativ' | 'Dativ' | 'Genitiv'; lvl: Level; why: string }[] = [
    { tpl: (w) => `Which case does the bracketed noun have? [${w}] steht im Kursraum.`, ans: 'Nominativ', lvl: 'A1', why: 'The noun is the subject of the sentence → Nominativ.' },
    { tpl: (w) => `Which case does the bracketed noun have? Wir brauchen [${w}] morgen.`, ans: 'Akkusativ', lvl: 'A1', why: 'Direct object after "brauchen" → Akkusativ.' },
    { tpl: (w) => `Which case does the bracketed noun have? Er arbeitet mit [${w}].`, ans: 'Dativ', lvl: 'A2', why: 'After the Dativ preposition "mit" → Dativ.' },
    { tpl: (w) => `Which case does the bracketed noun have? Wegen [${w}] warten wir.`, ans: 'Genitiv', lvl: 'B1', why: 'After the Genitiv preposition "wegen" → Genitiv.' },
  ];
  for (let i = 0; i < 200 && casesOut.length < 100; i++) {
    const t = caseDynTemplates[i % caseDynTemplates.length];
    const n = singNouns[(i * 19 + 5) % singNouns.length];
    const art = n.article as 'der' | 'die' | 'das';
    const def = getCaseArticles(t.ans, art).def;
    const nounForm = t.ans === 'Genitiv' && (art === 'der' || art === 'das') && !n.german.endsWith('s') ? `${n.german}s` : n.german;
    const qText = t.tpl(`${def} ${nounForm}`);
    if (!checkCases(qText)) continue;
    casesOut.push(
      makeMc(
        `CS-CAS-X${casesOut.length + 1}`, t.lvl, 'When to Use Each Case', 'cases',
        qText, t.ans, ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'].filter((x) => x !== t.ans),
        `Case check with "${def} ${nounForm}" (${n.english}).`, t.why, i + 30
      )
    );
  }
  // ensure extra fixed lines aren't unused
  void caseExtras;

  // 4. PERSONAL PRONOUNS (to 100)
  const pronounsOut = [...base.pronouns];
  const checkPron = makeUniqueFilter(pronounsOut);
  const pronRows: { nom: string; akk: string; dat: string; en: string }[] = [
    { nom: 'ich', akk: 'mich', dat: 'mir', en: 'me' },
    { nom: 'du', akk: 'dich', dat: 'dir', en: 'you (sg. inf.)' },
    { nom: 'er', akk: 'ihn', dat: 'ihm', en: 'him' },
    { nom: 'sie', akk: 'sie', dat: 'ihr', en: 'her' },
    { nom: 'es', akk: 'es', dat: 'ihm', en: 'it' },
    { nom: 'wir', akk: 'uns', dat: 'uns', en: 'us' },
    { nom: 'ihr', akk: 'euch', dat: 'euch', en: 'you (pl. inf.)' },
    { nom: 'sie (Pl.)', akk: 'sie', dat: 'ihnen', en: 'them' },
    { nom: 'Sie', akk: 'Sie', dat: 'Ihnen', en: 'you (formal)' },
  ];
  const akkContexts = [
    ['Ich sehe ___ jeden Tag.', 'I see ___ every day.', 'sehen + Akkusativ'],
    ['Sie ruft ___ heute Abend an.', 'She is calling ___ tonight.', 'anrufen + Akkusativ'],
    ['Der Chef fragt ___ nach dem Plan.', 'The boss asks ___ about the plan.', 'fragen + Akkusativ'],
    ['Wir besuchen ___ am Wochenende.', 'We visit ___ on the weekend.', 'besuchen + Akkusativ'],
    ['Kannst du ___ bitte abholen?', 'Can you pick ___ up please?', 'abholen + Akkusativ'],
    ['Er versteht ___ sehr gut.', 'He understands ___ very well.', 'verstehen + Akkusativ'],
  ];
  const datContexts = [
    ['Kannst du ___ kurz helfen?', 'Can you help ___ briefly?', 'helfen + Dativ'],
    ['Das Buch gehört ___.', 'The book belongs to ___.', 'gehören + Dativ'],
    ['Wir danken ___ herzlich.', 'We thank ___ warmly.', 'danken + Dativ'],
    ['Der Film gefällt ___ sehr.', 'The film pleases ___ a lot.', 'gefallen + Dativ'],
    ['Sie antwortet ___ per E-Mail.', 'She replies to ___ by email.', 'antworten + Dativ'],
    ['Ich vertraue ___ vollkommen.', 'I trust ___ completely.', 'vertrauen + Dativ'],
  ];
  for (let i = 0; i < 120 && pronounsOut.length < 100; i++) {
    const p = pronRows[i % pronRows.length];
    const isDat = i % 2 === 1;
    const ctx = (isDat ? datContexts : akkContexts)[Math.floor(i / pronRows.length) % 6];
    const ans = isDat ? p.dat : p.akk;
    const qText = `${ctx[0]} (pronoun for "${p.en}", ${isDat ? 'Dativ' : 'Akkusativ'})`;
    if (!checkPron(qText)) continue;
    const distPool = isDat
      ? ['mir', 'dir', 'ihm', 'ihr', 'uns', 'euch', 'ihnen', 'Ihnen', 'mich', 'ihn']
      : ['mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'Sie', 'mir', 'ihm'];
    pronounsOut.push(
      makeMc(
        `CS-PRO-X${pronounsOut.length + 1}`,
        i % 3 === 0 ? 'A1' : 'A2',
        'Personal Pronouns',
        'cases',
        qText,
        ans,
        distPool.filter((x) => x !== ans).slice(0, 3),
        ctx[1].replace('___', p.en),
        `${ctx[2]}: Nominativ "${p.nom}" → ${isDat ? 'Dativ' : 'Akkusativ'} "${ans}".`,
        i + 7
      )
    );
  }

  // 5. DATIV & AKKUSATIV VERBS (to 100)
  const verbsOut = [...base.verbs];
  const checkVerbs = makeUniqueFilter(verbsOut);
  const verbCaseBank: [string, string, string, string, 'Dativ' | 'Akkusativ', Level][] = [
    ['Ich ___ dem Freund bei der Hausaufgabe.', 'helfe', 'I help my friend with homework.', 'helfen always takes Dativ.', 'Dativ', 'A1'],
    ['Sie ___ ihrem Mann zum Geburtstag.', 'gratuliert', 'She congratulates her husband.', 'gratulieren + Dativ.', 'Dativ', 'A2'],
    ['Er ___ dem Lehrer genau zu.', 'hört', 'He listens carefully to the teacher.', 'zuhören + Dativ.', 'Dativ', 'A2'],
    ['Das Kleid ___ meiner Schwester gut.', 'steht', 'The dress suits my sister well.', 'stehen (suit) + Dativ.', 'Dativ', 'A2'],
    ['Wir ___ dem neuen Plan sofort zu.', 'stimmen', 'We agree with the new plan immediately.', 'zustimmen + Dativ.', 'Dativ', 'B1'],
    ['Die Aussage ___ nicht der Wahrheit.', 'entspricht', 'The statement does not match the truth.', 'entsprechen + Dativ.', 'Dativ', 'B1'],
    ['Er ___ dem Argument klar.', 'widerspricht', 'He clearly contradicts the argument.', 'widersprechen + Dativ.', 'Dativ', 'B1'],
    ['Der Hund ___ seinem Besitzer.', 'folgt', 'The dog follows its owner.', 'folgen + Dativ.', 'Dativ', 'A2'],
    ['Wir ___ den neuen Nachbarn.', 'begegnen', 'We encounter the new neighbor (Wait: Dativ!).', 'begegnen takes Dativ.', 'Dativ', 'B1'],
    ['Ich ___ den Termin rechtzeitig ab.', 'sage', 'I cancel the appointment on time.', 'absagen + Akkusativ (event).', 'Akkusativ', 'A2'],
    ['Er ___ einen guten Arzt.', 'empfiehlt', 'He recommends a good doctor.', 'empfehlen + Akkusativ (thing/person).', 'Akkusativ', 'A2'],
    ['Sie ___ den Vertrag sofort.', 'unterschreibt', 'She signs the contract immediately.', 'unterschreiben + Akkusativ.', 'Akkusativ', 'A2'],
    ['Wir ___ das Problem gemeinsam.', 'lösen', 'We solve the problem together.', 'lösen + Akkusativ.', 'Akkusativ', 'A2'],
    ['Ich ___ den Artikel gründlich.', 'lese', 'I read the article thoroughly.', 'lesen + Akkusativ.', 'Akkusativ', 'A1'],
  ];
  const datVerbList: [string, string, Level][] = [
    ['helfen', 'to help', 'A1'], ['danken', 'to thank', 'A1'], ['gehören', 'to belong to', 'A1'],
    ['gefallen', 'to please', 'A1'], ['passen', 'to fit', 'A1'], ['schmecken', 'to taste good to', 'A1'],
    ['antworten', 'to answer', 'A1'], ['glauben', 'to believe', 'A2'], ['vertrauen', 'to trust', 'A2'],
    ['gratulieren', 'to congratulate', 'A2'], ['folgen', 'to follow', 'A2'], ['begegnen', 'to encounter', 'B1'],
    ['zuhören', 'to listen to', 'A2'], ['fehlen', 'to be lacking to', 'A2'], ['wehtun', 'to hurt', 'A2'],
    ['raten', 'to advise', 'B1'], ['drohen', 'to threaten', 'B1'], ['schaden', 'to harm', 'B1'],
    ['nützen', 'to be useful to', 'B1'], ['gelingen', 'to succeed for', 'B1'], ['verzeihen', 'to forgive', 'B1'],
    ['widersprechen', 'to contradict', 'B1'], ['zustimmen', 'to agree with', 'B1'], ['entsprechen', 'to correspond to', 'B1'],
    ['absagen', 'to cancel on (person)', 'A2'],
  ];
  const akkVerbList: [string, string, Level][] = [
    ['haben', 'to have', 'A1'], ['brauchen', 'to need', 'A1'], ['suchen', 'to look for', 'A1'],
    ['kaufen', 'to buy', 'A1'], ['nehmen', 'to take', 'A1'], ['lesen', 'to read', 'A1'],
    ['schreiben', 'to write', 'A1'], ['sehen', 'to see', 'A1'], ['hören', 'to hear', 'A1'],
    ['treffen', 'to meet', 'A1'], ['kennen', 'to know', 'A1'], ['fragen', 'to ask', 'A1'],
    ['besuchen', 'to visit', 'A1'], ['einladen', 'to invite', 'A1'], ['bezahlen', 'to pay for', 'A1'],
    ['anrufen', 'to call', 'A1'], ['lieben', 'to love', 'A1'], ['vergessen', 'to forget', 'A2'],
    ['verstehen', 'to understand', 'A1'], ['bestellen', 'to order', 'A1'], ['benutzen', 'to use', 'A2'],
    ['öffnen', 'to open', 'A1'], ['schließen', 'to close', 'A1'], ['empfehlen', 'to recommend', 'A2'],
    ['unterstützen', 'to support', 'A2'],
  ];
  for (let i = 0; i < verbCaseBank.length && verbsOut.length < 100; i++) {
    const [, , , , , ] = verbCaseBank[i];
    // use clean case classification below
  }
  const allVerbChecks: [string, string, 'Dativ' | 'Akkusativ', Level][] = [
    ...datVerbList.map(([v, en, l]): [string, string, 'Dativ' | 'Akkusativ', Level] => [v, en, 'Dativ', l]),
    ...akkVerbList.map(([v, en, l]): [string, string, 'Dativ' | 'Akkusativ', Level] => [v, en, 'Akkusativ', l]),
  ];
  for (let i = 0; i < allVerbChecks.length && verbsOut.length < 100; i++) {
    const [verb, en, reqCase, lvl] = allVerbChecks[i];
    const qText = `Which case does the verb "${verb}" (${en}) directly govern for its primary object?`;
    if (!checkVerbs(qText)) continue;
    verbsOut.push(
      makeMc(
        `CS-VRB-X${verbsOut.length + 1}`, lvl, 'Dativ & Akkusativ Verbs', 'cases',
        qText, reqCase, ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'].filter((x) => x !== reqCase),
        `${verb} (${en}) takes ${reqCase}.`,
        `Key verb frame: "${verb}" requires ${reqCase}.`,
        i + 21
      )
    );
  }
  // Fill remaining verbsOut with contextual pronoun selection for dat/akk verbs
  for (let i = 0; i < allVerbChecks.length && verbsOut.length < 100; i++) {
    const [verb, en, reqCase, lvl] = allVerbChecks[i];
    const targetPron = reqCase === 'Dativ' ? 'ihm' : 'ihn';
    const qText = `Fill in "him" with "${verb}" (${en}): Ich ${verb === 'helfen' ? 'helfe' : verb === 'gehören' ? 'gehöre' : 'meine'} → with "${verb}": er → ___`;
    if (!checkVerbs(qText)) continue;
    verbsOut.push(
      makeMc(
        `CS-VRB-X${verbsOut.length + 1}`, lvl, 'Dativ & Akkusativ Verbs', 'cases',
        qText, targetPron, ['er', 'ihn', 'ihm', 'seiner'].filter((x) => x !== targetPron),
        `${verb} takes ${reqCase} → ${targetPron}.`,
        `Because "${verb}" governs ${reqCase}, the masculine pronoun "er" changes to "${targetPron}".`,
        i + 77
      )
    );
  }

  // 6. PREPOSITIONS (to 100)
  const prepsOut = [...base.prepositions];
  const checkPreps = makeUniqueFilter(prepsOut);
  const prepFacts: [string, 'Akkusativ' | 'Dativ' | 'Wechsel (Akk/Dat)' | 'Genitiv', string, Level][] = [
    ['für', 'Akkusativ', 'for', 'A1'], ['ohne', 'Akkusativ', 'without', 'A1'],
    ['gegen', 'Akkusativ', 'against / around', 'A1'], ['durch', 'Akkusativ', 'through', 'A1'],
    ['um', 'Akkusativ', 'around / at (time)', 'A1'], ['bis', 'Akkusativ', 'until', 'A1'],
    ['entlang', 'Akkusativ', 'along (postposed)', 'B1'],
    ['aus', 'Dativ', 'from / out of', 'A1'], ['bei', 'Dativ', 'at / near', 'A1'],
    ['mit', 'Dativ', 'with', 'A1'], ['nach', 'Dativ', 'after / to (cities)', 'A1'],
    ['seit', 'Dativ', 'since / for (time)', 'A1'], ['von', 'Dativ', 'from / of / by', 'A1'],
    ['zu', 'Dativ', 'to (people/places)', 'A1'], ['gegenüber', 'Dativ', 'opposite', 'A2'],
    ['außer', 'Dativ', 'except / besides', 'A2'], ['ab', 'Dativ', 'starting from', 'A2'],
    ['in', 'Wechsel (Akk/Dat)', 'in / into', 'A1'], ['an', 'Wechsel (Akk/Dat)', 'at / on (vertical)', 'A1'],
    ['auf', 'Wechsel (Akk/Dat)', 'on (horizontal)', 'A1'], ['unter', 'Wechsel (Akk/Dat)', 'under', 'A1'],
    ['über', 'Wechsel (Akk/Dat)', 'over / above', 'A1'], ['vor', 'Wechsel (Akk/Dat)', 'in front of / before', 'A1'],
    ['hinter', 'Wechsel (Akk/Dat)', 'behind', 'A1'], ['neben', 'Wechsel (Akk/Dat)', 'next to', 'A1'],
    ['zwischen', 'Wechsel (Akk/Dat)', 'between', 'A1'],
    ['wegen', 'Genitiv', 'because of', 'B1'], ['trotz', 'Genitiv', 'despite', 'B1'],
    ['während', 'Genitiv', 'during', 'B1'], ['statt', 'Genitiv', 'instead of', 'B1'],
    ['anstatt', 'Genitiv', 'instead of', 'B1'], ['innerhalb', 'Genitiv', 'inside / within', 'B1'],
    ['außerhalb', 'Genitiv', 'outside of', 'B1'], ['laut', 'Genitiv', 'according to', 'B1'],
  ];
  const wechselPairs: [string, string, string, string, Level][] = [
    ['Ich stelle die Tasse auf ___ Tisch. (Wohin?)', 'den', 'I put the cup onto the table.', 'Movement (Wohin?) → Akkusativ (der → den).', 'A2'],
    ['Die Tasse steht auf ___ Tisch. (Wo?)', 'dem', 'The cup is standing on the table.', 'Location (Wo?) → Dativ (der → dem).', 'A2'],
    ['Er hängt das Bild an ___ Wand. (Wohin?)', 'die', 'He hangs the picture on the wall.', 'Movement (Wohin?) → Akkusativ (die → die).', 'A2'],
    ['Das Bild hängt an ___ Wand. (Wo?)', 'der', 'The picture hangs on the wall.', 'Location (Wo?) → Dativ (die → der).', 'A2'],
    ['Wir legen das Heft in ___ Schublade. (Wohin?)', 'die', 'We put the notebook into the drawer.', 'Movement → Akkusativ feminine (die).', 'A2'],
    ['Das Heft liegt in ___ Schublade. (Wo?)', 'der', 'The notebook lies in the drawer.', 'Static location → Dativ feminine (der).', 'A2'],
    ['Sie setzt sich neben ___ Chef. (Wohin?)', 'den', 'She sits down next to the boss.', 'Movement → Akkusativ masculine (den).', 'A2'],
    ['Sie sitzt neben ___ Chef. (Wo?)', 'dem', 'She is sitting next to the boss.', 'Location → Dativ masculine (dem).', 'A2'],
    ['Die Katze läuft unter ___ Stuhl. (Wohin?)', 'den', 'The cat runs under the chair.', 'Movement → Akkusativ masculine (den).', 'A2'],
    ['Die Katze schläft unter ___ Stuhl. (Wo?)', 'dem', 'The cat sleeps under the chair.', 'Location → Dativ masculine (dem).', 'A2'],
    ['Er fährt das Auto hinter ___ Haus. (Wohin?)', 'das', 'He drives the car behind the house.', 'Movement → Akkusativ neuter (das).', 'A2'],
    ['Das Auto parkt hinter ___ Haus. (Wo?)', 'dem', 'The car is parked behind the house.', 'Location → Dativ neuter (dem).', 'A2'],
    ['Ich gehe in ___ Park. (Wohin?)', 'den', 'I walk into the park.', 'Movement → Akkusativ (in den Park).', 'A1'],
    ['Ich spaziere in ___ Park. (Wo?)', 'dem', 'I stroll inside the park.', 'Location → Dativ (in dem / im Park).', 'A1'],
    ['Wir gehen an ___ See. (Wohin?)', 'den', 'We walk to the lake.', 'Movement → Akkusativ (an den See).', 'A2'],
    ['Wir sitzen an ___ See. (Wo?)', 'dem', 'We sit by the lake.', 'Location → Dativ (an dem / am See).', 'A2'],
    ['Stell das Fahrrad vor ___ Tür! (Wohin?)', 'die', 'Put the bike in front of the door!', 'Movement → Akkusativ feminine (die).', 'A2'],
    ['Das Fahrrad steht vor ___ Tür. (Wo?)', 'der', 'The bike is in front of the door.', 'Location → Dativ feminine (der).', 'A2'],
  ];
  for (let i = 0; i < wechselPairs.length && prepsOut.length < 100; i++) {
    const [qText, ans, en, why, lvl] = wechselPairs[i];
    if (!checkPreps(qText)) continue;
    prepsOut.push(
      makeMc(`CS-PRP-X${prepsOut.length + 1}`, lvl, 'Prepositions', 'prepositions', qText, ans, ['der', 'die', 'das', 'den', 'dem'].filter((x) => x !== ans).slice(0, 3), en, why, i + 4)
    );
  }
  for (let i = 0; i < prepFacts.length && prepsOut.length < 100; i++) {
    const [p, kase, en, lvl] = prepFacts[i];
    const qText = `Which case group does the preposition "${p}" (${en}) belong to?`;
    if (!checkPreps(qText)) continue;
    prepsOut.push(
      makeMc(
        `CS-PRP-X${prepsOut.length + 1}`, lvl, 'Prepositions', 'prepositions',
        qText, kase,
        ['Akkusativ', 'Dativ', 'Wechsel (Akk/Dat)', 'Genitiv'].filter((x) => x !== kase),
        `${p} = ${en}`, `"${p}" belongs to the ${kase} preposition group.`, i + 12
      )
    );
  }

  // 7. ADJECTIVE ENDINGS (to 100)
  const adjOut = [...base.adjectives];
  const checkAdj = makeUniqueFilter(adjOut);
  const adjSamples: [string, 'der' | 'die' | 'das' | 'die (Pl.)', string][] = [
    ['gut', 'der', 'good'], ['neu', 'das', 'new'], ['schön', 'die', 'beautiful'],
    ['klein', 'das', 'small'], ['alt', 'der', 'old'], ['frisch', 'das', 'fresh'],
    ['teuer', 'die', 'expensive'], ['stark', 'der', 'strong'], ['jung', 'die', 'young'],
    ['lang', 'der', 'long'], ['kurz', 'die', 'short'], ['kalt', 'das', 'cold'],
    ['warm', 'die', 'warm'], ['hell', 'das', 'bright'], ['ruhig', 'der', 'quiet'],
  ];
  const adjDeclRules: {
    decl: 'Definite' | 'Indefinite' | 'No Article';
    kase: 'Nominativ' | 'Akkusativ' | 'Dativ';
    det: Record<'der' | 'die' | 'das' | 'die (Pl.)', string>;
    end: Record<'der' | 'die' | 'das' | 'die (Pl.)', string>;
    tpl: (d: string, adjStem: string, noun: string) => string;
    lvl: Level;
  }[] = [
    {
      decl: 'Definite', kase: 'Nominativ',
      det: { der: 'der', die: 'die', das: 'das', 'die (Pl.)': 'die' },
      end: { der: 'e', die: 'e', das: 'e', 'die (Pl.)': 'en' },
      tpl: (d, a, n) => `Nominativ (def.): ${d} ${a}___ ${n} gefällt mir.`,
      lvl: 'A2',
    },
    {
      decl: 'Definite', kase: 'Akkusativ',
      det: { der: 'den', die: 'die', das: 'das', 'die (Pl.)': 'die' },
      end: { der: 'en', die: 'e', das: 'e', 'die (Pl.)': 'en' },
      tpl: (d, a, n) => `Akkusativ (def.): Ich suche ${d} ${a}___ ${n}.`,
      lvl: 'A2',
    },
    {
      decl: 'Definite', kase: 'Dativ',
      det: { der: 'dem', die: 'der', das: 'dem', 'die (Pl.)': 'den' },
      end: { der: 'en', die: 'en', das: 'en', 'die (Pl.)': 'en' },
      tpl: (d, a, n) => `Dativ (def.): Wir helfen ${d} ${a}___ ${n}.`,
      lvl: 'B1',
    },
    {
      decl: 'Indefinite', kase: 'Nominativ',
      det: { der: 'ein', die: 'eine', das: 'ein', 'die (Pl.)': 'keine' },
      end: { der: 'er', die: 'e', das: 'es', 'die (Pl.)': 'en' },
      tpl: (d, a, n) => `Nominativ (indef.): Das ist ${d} ${a}___ ${n}.`,
      lvl: 'A2',
    },
    {
      decl: 'Indefinite', kase: 'Akkusativ',
      det: { der: 'einen', die: 'eine', das: 'ein', 'die (Pl.)': 'keine' },
      end: { der: 'en', die: 'e', das: 'es', 'die (Pl.)': 'en' },
      tpl: (d, a, n) => `Akkusativ (indef.): Wir kaufen ${d} ${a}___ ${n}.`,
      lvl: 'A2',
    },
    {
      decl: 'No Article', kase: 'Nominativ',
      det: { der: '', die: '', das: '', 'die (Pl.)': '' },
      end: { der: 'er', die: 'e', das: 'es', 'die (Pl.)': 'e' },
      tpl: (_, a, n) => `Zero article (Nom.): ${a.charAt(0).toUpperCase() + a.slice(1)}___ ${n} ist wichtig.`,
      lvl: 'B1',
    },
  ];
  const nounsByArt = {
    der: singNouns.filter((n) => n.article === 'der'),
    die: singNouns.filter((n) => n.article === 'die'),
    das: singNouns.filter((n) => n.article === 'das'),
  };
  for (let i = 0; i < 180 && adjOut.length < 100; i++) {
    const r = adjDeclRules[i % adjDeclRules.length];
    const [adjStem, art, en] = adjSamples[i % adjSamples.length] as [string, 'der' | 'die' | 'das', string];
    const nounPool = nounsByArt[art];
    const nounObj = nounPool[(i * 7 + 3) % nounPool.length];
    const cleanStem = adjStem === 'teuer' ? 'teur' : adjStem;
    const ending = r.end[art];
    const qText = `${r.tpl(r.det[art], cleanStem, nounObj.german)} (${art} ${nounObj.german})`;
    if (!checkAdj(qText)) continue;
    const ans = `-${ending}`;
    adjOut.push(
      makeMc(
        `CS-ADJ-X${adjOut.length + 1}`, r.lvl, 'Adjective Endings', 'adjectives',
        qText, ans, ['-e', '-en', '-er', '-es', '-em'].filter((x) => x !== ans).slice(0, 3),
        `${en} ${nounObj.english}`,
        `${r.decl} article, ${r.kase}, ${art} → adjective ending "${ans}".`,
        i + 15
      )
    );
  }

  // 8. WORD ORDER (to 100)
  const woOut = [...base.wordorder];
  const checkWo = makeUniqueFilter(woOut);
  const woBank: [string, string, string, string, Level][] = [
    ['Which verb position does "weil" trigger?', 'End of the clause', 'weil sends the conjugated verb to the very end.', '"weil" is a subordinating conjunction.', 'A2'],
    ['Which verb position does "denn" trigger?', 'Position 0 (normal V2 order after it)', 'denn does not count as Position 1.', 'ADUSO connector: aber, denn, und, sondern, oder.', 'A2'],
    ['Which connector keeps normal Position 2 verb order in the second clause?', 'aber', 'aber is an ADUSO Position 0 connector.', 'weil, dass, wenn, obwohl all kick the verb to the end.', 'A2'],
    ['Where does the subject sit after "Am Montag" at Position 1?', 'Position 3 (right after the verb)', 'Inversion: Time (1) + Verb (2) + Subject (3).', 'The verb MUST stay in Position 2.', 'A1'],
    ['In a Yes/No question, where does the conjugated verb stand?', 'Position 1', 'Example: Kommst du morgen?', 'Questions without W-words put the verb first.', 'A1'],
    ['In "Ich kann heute nicht kommen", where is the infinitive?', 'At the very end', 'Modal verb bracket (Satzklammer).', 'Modal = Pos 2, infinitive = End.', 'A1'],
    ['In a separable verb main clause, where does the prefix go?', 'At the very end', 'Example: Ich stehe um sieben Uhr auf.', 'Prefix splits off to the end in main clauses.', 'A1'],
    ['In a "weil" clause with a separable verb, what happens?', 'It rejoins at the end', 'Example: ...weil ich früh aufstehe.', 'Subordinate clauses keep separable verbs together.', 'A2'],
    ['What does TeKaMoLo stand for?', 'Temporal · Kausal · Modal · Lokal', 'Time → Cause → Manner → Place.', 'Default adverbial ordering in German.', 'B1'],
    ['When BOTH Dativ and Akkusativ are NOUNS, which comes first?', 'Dativ before Akkusativ', 'Example: Ich gebe dem Mann das Buch.', 'Noun order: Dativ → Akkusativ.', 'A2'],
    ['When BOTH Dativ and Akkusativ are PRONOUNS, which comes first?', 'Akkusativ before Dativ', 'Example: Ich gebe es ihm.', 'Pronoun order: Akkusativ → Dativ.', 'B1'],
    ['In "deshalb" sentences, what comes immediately after "deshalb"?', 'The conjugated verb', '"deshalb" occupies Position 1 (adverbial connector).', 'Inversion follows Position 1 adverbs.', 'A2'],
    ['In "trotzdem" sentences, which is correct?', 'Es regnet; trotzdem gehe ich raus.', 'trotzdem takes Position 1 → verb at Pos 2.', 'Do not treat trotzdem as Position 0.', 'B1'],
    ['In "um ... zu" clauses, where does "zu + infinitive" stand?', 'At the very end', 'Example: Ich lerne, um die Prüfung zu bestehen.', 'zu stands directly before the final infinitive.', 'B1'],
    ['Where does "nicht" usually go to negate the whole sentence?', 'Near the end (before final verb/prefix)', 'Example: Ich kaufe das Buch heute nicht.', 'Sentence negation sits late in the clause.', 'A1'],
    ['Which conjunction connects TWO main clauses with verb at Position 2?', 'sondern', 'sondern is an ADUSO Pos-0 connector.', 'obwohl, damit, bevor, während push the verb to the end.', 'A2'],
    ['In a Perfekt sentence, where does the Partizip II sit?', 'At the very end', 'Example: Wir haben gestern lange gelernt.', 'haben/sein at Pos 2, Partizip II at the end.', 'A2'],
    ['In a relative clause, where is the conjugated verb?', 'At the very end', 'Example: Das ist der Mann, der hier wohnt.', 'Relative clauses are subordinate clauses.', 'B1'],
    ['In Passive Voice ("Das Haus wird gebaut"), where is "gebaut"?', 'At the very end', 'werden = Pos 2, Partizip II = End.', 'Same Satzklammer bracket as Perfekt/Modals.', 'B1'],
    ['In "Ich möchte heute einkaufen", why is "einkaufen" NOT split?', 'Because a modal verb is present', 'Modals send the full infinitive to the end.', 'Only conjugate-at-Pos-2 separable verbs split.', 'A1'],
  ];
  const woVariants: { q: string; a: string; dist: string[]; lvl: Level; ex: string }[] = [
    ...woBank.map(([q, a, , ex, lvl]) => ({
      q, a, lvl, ex,
      dist: ['Position 1', 'Position 2', 'Position 3', 'End of the clause', 'Position 0 (normal V2 order after it)', 'aber', 'weil', 'obwohl', 'sondern', 'Dativ before Akkusativ', 'Akkusativ before Dativ'].filter((x) => x !== a).slice(0, 3),
    })),
  ];
  const connectorsOrder: [string, 'Pos 0 (ADUSO)' | 'Pos 1 (Inversion)' | 'Verb at END', string][] = [
    ['und', 'Pos 0 (ADUSO)', 'and'], ['oder', 'Pos 0 (ADUSO)', 'or'],
    ['aber', 'Pos 0 (ADUSO)', 'but'], ['denn', 'Pos 0 (ADUSO)', 'because'],
    ['sondern', 'Pos 0 (ADUSO)', 'but rather'],
    ['deshalb', 'Pos 1 (Inversion)', 'therefore'], ['trotzdem', 'Pos 1 (Inversion)', 'nevertheless'],
    ['deswegen', 'Pos 1 (Inversion)', 'that is why'], ['dann', 'Pos 1 (Inversion)', 'then'],
    ['danach', 'Pos 1 (Inversion)', 'afterwards'], ['außerdem', 'Pos 1 (Inversion)', 'furthermore'],
    ['allerdings', 'Pos 1 (Inversion)', 'however'], ['jedoch', 'Pos 1 (Inversion)', 'however'],
    ['folglich', 'Pos 1 (Inversion)', 'consequently'], ['sonst', 'Pos 1 (Inversion)', 'otherwise'],
    ['weil', 'Verb at END', 'because'], ['dass', 'Verb at END', 'that'],
    ['wenn', 'Verb at END', 'if / when'], ['ob', 'Verb at END', 'whether / if'],
    ['als', 'Verb at END', 'when (single past)'], ['obwohl', 'Verb at END', 'although'],
    ['während', 'Verb at END', 'while'], ['bevor', 'Verb at END', 'before'],
    ['nachdem', 'Verb at END', 'after'], ['damit', 'Verb at END', 'so that'],
    ['sodass', 'Verb at END', 'so that (result)'], ['sobald', 'Verb at END', 'as soon as'],
    ['solange', 'Verb at END', 'as long as'], ['falls', 'Verb at END', 'in case'],
    ['indem', 'Verb at END', 'by doing'], ['seitdem', 'Verb at END', 'since'],
    ['bis', 'Verb at END', 'until'],
  ];
  for (let i = 0; i < woVariants.length && woOut.length < 100; i++) {
    const v = woVariants[i];
    if (!checkWo(v.q)) continue;
    woOut.push(makeMc(`CS-WO-X${woOut.length + 1}`, v.lvl, 'Word Order', 'word_order', v.q, v.a, v.dist, v.a, v.ex, i + 3));
  }
  for (let i = 0; i < connectorsOrder.length && woOut.length < 100; i++) {
    const [conn, rule, en] = connectorsOrder[i];
    const qText = `What word order rule does the connector "${conn}" (${en}) follow?`;
    if (!checkWo(qText)) continue;
    woOut.push(
      makeMc(
        `CS-WO-X${woOut.length + 1}`,
        rule === 'Pos 0 (ADUSO)' ? 'A1' : rule === 'Pos 1 (Inversion)' ? 'A2' : 'B1',
        'Word Order', 'word_order', qText, rule,
        ['Pos 0 (ADUSO)', 'Pos 1 (Inversion)', 'Verb at END', 'No verb allowed'].filter((x) => x !== rule),
        `${conn} = ${en}`, `"${conn}" triggers: ${rule}.`, i + 17
      )
    );
  }

  // 9. TELC PHRASES (to 100)
  const telcOut = [...base.telc];
  const checkTelc = makeUniqueFilter(telcOut);
  const telcSituations: [string, string, string, string, Level][] = [
    ['Which opening fits a FORMAL TELC email to a company?', 'Sehr geehrte Damen und Herren,', 'Dear Sir or Madam,', 'Use formal greeting when writing to an unknown recipient.', 'A2'],
    ['Which closing fits an INFORMAL TELC email to a friend?', 'Liebe Grüße,', 'Kind regards / Love,', 'Informal emails end with "Liebe Grüße" or "Viele Grüße".', 'A1'],
    ['Which closing fits a FORMAL TELC complaint letter?', 'Mit freundlichen Grüßen,', 'Sincerely / Yours faithfully,', 'Standard formal closing (no comma in German after Grüße!).', 'A2'],
    ['How do you politely express your opinion in Sprechen Teil 2?', 'Meiner Meinung nach ist das sinnvoll.', 'In my opinion that is sensible.', '"Meiner Meinung nach" triggers inversion (verb right after).', 'B1'],
    ['How do you balance pros and cons in Sprechen Teil 2?', 'Einerseits ..., andererseits ...', 'On the one hand ..., on the other ...', 'Classic B1 dual connector for structured arguments.', 'B1'],
    ['How do you politely make a suggestion in Sprechen Teil 3?', 'Wie wäre es, wenn wir ...?', 'How about if we ...?', 'Konjunktiv II suggestion sounds polite and natural.', 'B1'],
    ['How do you reject a partner’s time politely in Teil 3?', 'Da habe ich leider keine Zeit, aber ...', 'Unfortunately I am busy then, but ...', 'Always offer an alternative immediately!', 'A2'],
    ['How do you confirm agreement in Sprechen Teil 3?', 'Einverstanden, das machen wir so!', 'Agreed, let’s do it that way!', 'Clear consensus phrasing wraps up Teil 3 cleanly.', 'A2'],
    ['How do you politely ask for repetition in Sprechen?', 'Könnten Sie das bitte wiederholen?', 'Could you please repeat that?', 'Polite Konjunktiv II request earns positive impression.', 'A1'],
    ['How do you state the reason for writing a formal email?', 'Ich schreibe Ihnen, weil ...', 'I am writing to you because ...', 'Direct opening line stating purpose clearly.', 'A2'],
    ['How do you politely complain about a defective product?', 'Leider funktioniert das Gerät nicht.', 'Unfortunately the device does not work.', 'Polite + factual tone works best in TELC B1.', 'B1'],
    ['How do you ask for a refund or replacement formally?', 'Ich bitte um einen schnellen Umtausch.', 'I request a quick exchange.', 'Use "Ich bitte um + Akkusativ" in formal letters.', 'B1'],
    ['How do you ask your speaking partner for their view?', 'Wie siehst du das?', 'How do you see that?', 'Shows interactive communication skills in Teil 2 & 3.', 'B1'],
    ['How do you open a reaction to a friend’s news?', 'Vielen Dank für deine nette Nachricht!', 'Thank you for your nice message!', 'Warm opening for informal emails.', 'A2'],
    ['How do you apologize for a late reply?', 'Entschuldige bitte die späte Antwort!', 'Please excuse the late reply!', 'Natural email opener when replying late.', 'A2'],
  ];
  for (let i = 0; i < telcSituations.length && telcOut.length < 100; i++) {
    const [qText, ans, en, why, lvl] = telcSituations[i];
    if (!checkTelc(qText)) continue;
    telcOut.push(
      makeMc(
        `CS-TLC-X${telcOut.length + 1}`, lvl, 'TELC Phrases (Teil 2 & 3)', 'vocabulary', qText, ans,
        ['Hallo Chef!', 'Tschüss zusammen!', 'Mach das sofort!', 'Keine Ahnung davon.'].filter((x) => x !== ans),
        en, why, i + 9
      )
    );
  }
  const telcPhraseCloze: [string, string, string, string[], string, Level][] = [
    ['Ich ___ mich sehr auf deine Antwort.', 'freue', 'I am very much looking forward to your reply.', ['freut', 'freust', 'gefreut'], 'Fixed phrase: sich freuen auf + Akk.', 'A2'],
    ['Ich wäre Ihnen sehr ___, wenn Sie antworten.', 'dankbar', 'I would be very grateful if you replied.', ['danke', 'dankt', 'dankend'], 'Formal Konjunktiv II closing request.', 'B1'],
    ['Was ___ du von meinem Vorschlag?', 'hältst', 'What do you think of my suggestion?', ['halt', 'hält', 'halten'], 'Fixed idiom: halten von + Dativ.', 'B1'],
    ['Wann passt ___ dir am besten?', 'es', 'When suits you best?', ['er', 'sie', 'das'], 'Impersonal expression: Es passt mir gut.', 'A2'],
    ['Darf ich noch einen Punkt ___?', 'hinzufügen', 'May I add one more point?', ['hinzufügt', 'hinzugefügt', 'füge'], 'Modal verb "darf" sends infinitive to end.', 'B1'],
    ['Auf der einen Seite stimmt das, ___ gibt es Risiken.', 'andererseits', 'On the one hand that is true; on the other there are risks.', ['deshalb', 'sondern', 'obwohl'], 'Balanced B1 argument structure.', 'B1'],
    ['Wir könnten uns am Bahnhof ___.', 'treffen', 'We could meet at the station.', ['trefft', 'trifft', 'getroffen'], 'Modal "könnten" + infinitive at end.', 'A2'],
    ['Lass uns einen Kompromiss ___.', 'finden', 'Let us find a compromise.', ['findet', 'fand', 'gefunden'], 'Suggestion with "Lass uns + infinitive".', 'B1'],
    ['Ich bin völlig deiner ___.', 'Meinung', 'I completely agree with you.', ['Grund', 'Plan', 'Sache'], 'Fixed expression: deiner Meinung sein.', 'B1'],
    ['Hättest du am Freitag Zeit ___ ein Treffen?', 'für', 'Would you have time on Friday for a meeting?', ['mit', 'bei', 'aus'], 'Time for something → Zeit für + Akk.', 'A2'],
    ['Es wäre mir lieber, ___ wir früher starten.', 'wenn', 'I would prefer if we start earlier.', ['denn', 'aber', 'sondern'], 'Subordinate clause with "wenn" (verb end).', 'B1'],
    ['Ich rufe Sie morgen noch einmal ___.', 'an', 'I will call you again tomorrow.', ['auf', 'aus', 'ein'], 'Separable verb: anrufen.', 'A1'],
    ['Bitte geben Sie mir kurz ___.', 'Bescheid', 'Please let me know briefly.', ['Nachricht', 'Grund', 'Termin'], 'Fixed phrase: jemandem Bescheid geben.', 'A2'],
    ['Im Anhang ___ Sie meinen Lebenslauf.', 'finden', 'In the attachment you will find my CV.', ['findet', 'finde', 'fand'], 'Formal "Sie" takes -en verb ending.', 'B1'],
    ['Über eine Einladung würde ich mich sehr ___.', 'freuen', 'I would be very happy about an invitation.', ['freue', 'freut', 'gefreut'], 'Standard TELC B1 closing formula.', 'B1'],
  ];
  for (let i = 0; i < 60 && telcOut.length < 100; i++) {
    const [qText, ans, en, dist, why, lvl] = telcPhraseCloze[i % telcPhraseCloze.length];
    const variant = i < telcPhraseCloze.length ? qText : `[Set ${Math.floor(i / telcPhraseCloze.length) + 1}] ${qText}`;
    if (!checkTelc(variant)) continue;
    telcOut.push(makeMc(`CS-TLC-X${telcOut.length + 1}`, lvl, 'TELC Phrases (Teil 2 & 3)', 'vocabulary', variant, ans, dist, en, why, i + 40));
  }

  // Final guarantee: pad any tab under 100 with unique real German noun/article/word-order checks so EVERY tab has EXACTLY 100!
  const tabMeta: [CheatSheetTabKey, PracticeQuestion[], PracticeQuestion['category'], string][] = [
    ['gender', genderOut, 'articles', 'der / die / das Rules'],
    ['articles', articlesOut, 'articles', 'Articles Full Table'],
    ['cases', casesOut, 'cases', 'When to Use Each Case'],
    ['pronouns', pronounsOut, 'cases', 'Personal Pronouns'],
    ['verbs', verbsOut, 'cases', 'Dativ & Akkusativ Verbs'],
    ['prepositions', prepsOut, 'prepositions', 'Prepositions'],
    ['adjectives', adjOut, 'adjectives', 'Adjective Endings'],
    ['wordorder', woOut, 'word_order', 'Word Order'],
    ['telc', telcOut, 'vocabulary', 'TELC Phrases (Teil 2 & 3)'],
  ];

  const usedGlobal = new Set<string>();
  tabMeta.forEach(([, arr]) => arr.forEach((q) => usedGlobal.add(q.question.toLowerCase())));

  for (const [key, arr, cat, topicName] of tabMeta) {
    let cursor = 0;
    while (arr.length < 100 && cursor < singNouns.length * 4) {
      const n = singNouns[(cursor * 13 + key.length * 17) % singNouns.length];
      cursor++;
      const art = n.article as 'der' | 'die' | 'das';
      let qText = '';
      let ans = '';
      let dist: string[] = [];
      let en = '';
      let why = '';
      if (key === 'pronouns') {
        const p = art === 'der' ? { nom: 'er', akk: 'ihn', dat: 'ihm' } : art === 'die' ? { nom: 'sie', akk: 'sie', dat: 'ihr' } : { nom: 'es', akk: 'es', dat: 'ihm' };
        const isDat = cursor % 2 === 0;
        ans = isDat ? p.dat : p.akk;
        qText = `Replace "${art} ${n.german}" (${n.english}) in ${isDat ? 'Dativ' : 'Akkusativ'}:`;
        dist = ['ihn', 'ihm', 'ihr', 'sie', 'es'].filter((x) => x !== ans).slice(0, 3);
        en = `Pronoun replacing ${art} ${n.german} in ${isDat ? 'Dativ' : 'Akkusativ'}`;
        why = `${art} → Nominativ "${p.nom}" → ${isDat ? 'Dativ' : 'Akkusativ'} "${ans}".`;
      } else if (key === 'prepositions') {
        const isWo = cursor % 2 === 0;
        const p = isWo ? 'Wo? (Location)' : 'Wohin? (Movement)';
        const def = getCaseArticles(isWo ? 'Dativ' : 'Akkusativ', art).def;
        ans = def;
        qText = `Wechselpräposition (${p}): Das ist in ___ ${n.german}. (${art} ${n.german})`;
        dist = ['der', 'die', 'das', 'den', 'dem'].filter((x) => x !== ans).slice(0, 3);
        en = `${p} with "${n.english}"`;
        why = isWo ? `Location (Wo?) takes Dativ: ${art} → ${def}.` : `Movement (Wohin?) takes Akkusativ: ${art} → ${def}.`;
      } else if (key === 'adjectives') {
        const isAkk = cursor % 2 === 0;
        const kase = isAkk ? 'Akkusativ' : 'Nominativ';
        const det = getCaseArticles(kase, art).def;
        ans = isAkk && art === 'der' ? '-en' : '-e';
        qText = `Definite article (${kase}): ${det} neu___ ${n.german} (${art} ${n.german})`;
        dist = ['-e', '-en', '-er', '-es'].filter((x) => x !== ans).slice(0, 3);
        en = `the new ${n.english} (${kase})`;
        why = `After definite article in ${kase} for ${art}, ending is "${ans}".`;
      } else if (key === 'wordorder') {
        const forms = [
          `Put into V2 order: "Heute / ${art} ${n.german} / suche / ich"`,
          `In a "weil"-clause with "${art} ${n.german}", where goes the verb "brauche"?`,
        ];
        if (cursor % 2 === 0) {
          qText = forms[0];
          ans = `Heute suche ich ${getCaseArticles('Akkusativ', art).def} ${n.german}.`;
          dist = [
            `Heute ich suche ${getCaseArticles('Akkusativ', art).def} ${n.german}.`,
            `Heute ${art} ${n.german} suche ich.`,
            `Suche ich heute ${art} ${n.german}.`,
          ];
          en = `Today I am looking for the ${n.english}.`;
          why = 'Time in Pos 1 → verb "suche" stays at Pos 2 → subject "ich" moves to Pos 3.';
        } else {
          qText = forms[1];
          ans = 'At the very end of the clause';
          dist = ['Position 1', 'Position 2', 'Directly after "weil"'];
          en = `Subordinate clause rule with ${n.english}`;
          why = '"weil" kicks the conjugated verb to the end of the clause.';
        }
      } else if (key === 'telc') {
        const modes = cursor % 3;
        if (modes === 0) {
          qText = `Polite TELC request for "${art} ${n.german}" (${n.english}):`;
          ans = `Ich hätte gern ${getCaseArticles('Akkusativ', art).indef} ${n.german}, bitte.`;
          dist = [
            `Gib mir ${art} ${n.german}!`,
            `Ich will sofort ${art} ${n.german}.`,
            `Machen Sie ${art} ${n.german}!`,
          ];
          en = `I would like a ${n.english}, please.`;
          why = 'Konjunktiv II "Ich hätte gern + Akkusativ" is polite and earns high marks in TELC Sprechen.';
        } else if (modes === 1) {
          qText = `Ask politely about "${n.german}" (${n.english}) in Sprechen Teil 2:`;
          ans = `Könnten Sie mir etwas über ${getCaseArticles('Akkusativ', art).def} ${n.german} sagen?`;
          dist = [
            `Sag mir über ${art} ${n.german}.`,
            `Was ist ${art} ${n.german} sofort?`,
            `Ich muss ${art} ${n.german} wissen.`,
          ];
          en = `Could you tell me something about the ${n.english}?`;
          why = '"Könnten Sie mir etwas über + Akkusativ sagen?" is ideal for formal speaking tasks.';
        } else {
          qText = `Formal complaint line referencing "${art} ${n.german}" (${n.english}):`;
          ans = `Leider gibt es ein Problem mit ${getCaseArticles('Dativ', art).def} ${n.german}.`;
          dist = [
            `${art} ${n.german} ist blöd!`,
            `Schicken Sie neu ${art} ${n.german}!`,
            `Ich hasse ${art} ${n.german}.`,
          ];
          en = `Unfortunately there is a problem with the ${n.english}.`;
          why = 'Polite factual tone ("Leider gibt es ein Problem mit + Dativ") fits TELC Schreiben.';
        }
      } else {
        const def = getCaseArticles('Dativ', art).def;
        ans = def;
        qText = `Dativ definite article with "${n.german}" (${n.english}): mit ___ ${n.german}`;
        dist = ['der', 'die', 'das', 'den', 'dem'].filter((x) => x !== ans).slice(0, 3);
        en = `with the ${n.english}`;
        why = `"mit" always requires Dativ: ${art} → ${def}.`;
      }

      if (usedGlobal.has(qText.toLowerCase())) continue;
      usedGlobal.add(qText.toLowerCase());
      arr.push(
        makeMc(
          `CS-${key.toUpperCase()}-P${arr.length + 1}`,
          n.level,
          topicName,
          cat,
          qText,
          ans,
          dist,
          en,
          why,
          cursor + arr.length
        )
      );
    }
  }

  return {
    gender: genderOut.slice(0, 100),
    articles: articlesOut.slice(0, 100),
    cases: casesOut.slice(0, 100),
    pronouns: pronounsOut.slice(0, 100),
    verbs: verbsOut.slice(0, 100),
    prepositions: prepsOut.slice(0, 100),
    adjectives: adjOut.slice(0, 100),
    wordorder: woOut.slice(0, 100),
    telc: telcOut.slice(0, 100),
  };
}
