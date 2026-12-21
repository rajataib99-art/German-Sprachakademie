import { Level, VocabItem, WordCategory } from '../types/academy';

export type CompactVocab = [
  string, // german
  string, // english
  string, // topic
  WordCategory,
  ('der' | 'die' | 'das' | 'die (Pl.)')?,
  string? // plural for nouns or principal parts for verbs
];

function akkDefinite(article?: 'der' | 'die' | 'das' | 'die (Pl.)'): string {
  if (article === 'der') return 'den';
  if (article === 'die' || article === 'die (Pl.)') return 'die';
  if (article === 'das') return 'das';
  return '';
}

function akkIndefinite(article?: 'der' | 'die' | 'das' | 'die (Pl.)'): string {
  if (article === 'der') return 'einen';
  if (article === 'die') return 'eine';
  if (article === 'das') return 'ein';
  return '';
}

function datDefinite(article?: 'der' | 'die' | 'das' | 'die (Pl.)'): string {
  if (article === 'der' || article === 'das') return 'dem';
  if (article === 'die') return 'der';
  if (article === 'die (Pl.)') return 'den';
  return '';
}

function buildExample(
  level: Level,
  german: string,
  english: string,
  category: WordCategory,
  article?: 'der' | 'die' | 'das' | 'die (Pl.)',
  idx = 0
): { exampleDe: string; exampleEn: string } {
  const shortEn = english.split('/')[0].split(',')[0].replace(/^to\s+/i, '').trim();

  if (category === 'noun' && article) {
    const defArt = article === 'die (Pl.)' ? 'die' : article;
    const akkDef = akkDefinite(article);
    const akkInd = akkIndefinite(article);
    const datDef = datDefinite(article);
    const mode = idx % 6;

    if (article === 'die (Pl.)') {
      return mode % 2 === 0
        ? {
            exampleDe: `Die ${german} sind heute sehr wichtig.`,
            exampleEn: `The ${shortEn} are very important today.`,
          }
        : {
            exampleDe: `Ich habe ${german} auf dem Tisch gesehen.`,
            exampleEn: `I saw ${shortEn} on the table.`,
          };
    }

    switch (mode) {
      case 0:
        return {
          exampleDe: `Wo ist ${defArt} ${german}?`,
          exampleEn: `Where is the ${shortEn}?`,
        };
      case 1:
        return {
          exampleDe: `Ich suche ${akkDef} ${german}.`,
          exampleEn: `I am looking for the ${shortEn}.`,
        };
      case 2:
        return {
          exampleDe: `Wir brauchen heute ${akkInd} ${german}.`,
          exampleEn: `We need a ${shortEn} today.`,
        };
      case 3:
        return {
          exampleDe: level === 'B1'
            ? `Im Kurs sprechen wir oft über ${akkDef} ${german}.`
            : `Er nimmt ${akkDef} ${german} mit.`,
          exampleEn: level === 'B1'
            ? `In the course we often talk about the ${shortEn}.`
            : `He takes the ${shortEn} along.`,
        };
      case 4:
        return {
          exampleDe: `Gibt es hier ${akkInd} ${german}?`,
          exampleEn: `Is there a ${shortEn} here?`,
        };
      default:
        return {
          exampleDe: `Das Problem mit ${datDef} ${german} ist jetzt gelöst.`,
          exampleEn: `The problem with the ${shortEn} is now solved.`,
        };
    }
  }

  if (category === 'verb') {
    const cleanInf = german.replace(/^sich\s+/, '');
    const isRefl = german.startsWith('sich ');
    const mode = idx % 5;
    if (isRefl) {
      return mode % 2 === 0
        ? {
            exampleDe: `Ich möchte mich bald ${cleanInf}.`,
            exampleEn: `I would like to ${shortEn} soon.`,
          }
        : {
            exampleDe: `Man sollte sich regelmäßig ${cleanInf}.`,
            exampleEn: `One should ${shortEn} regularly.`,
          };
    }
    switch (mode) {
      case 0:
        return {
          exampleDe: `Kannst du mir helfen, das zu ${cleanInf}?`,
          exampleEn: `Can you help me ${shortEn} that?`,
        };
      case 1:
        return {
          exampleDe: `Wir müssen heute noch ${cleanInf}.`,
          exampleEn: `We still have to ${shortEn} today.`,
        };
      case 2:
        return {
          exampleDe: `Ich versuche, jeden Tag zu ${cleanInf}.`,
          exampleEn: `I try to ${shortEn} every day.`,
        };
      case 3:
        return {
          exampleDe: `Wann möchtest du damit ${cleanInf}?`,
          exampleEn: `When would you like to ${shortEn} with it?`,
        };
      default:
        return {
          exampleDe: `Es ist wichtig, rechtzeitig zu ${cleanInf}.`,
          exampleEn: `It is important to ${shortEn} on time.`,
        };
    }
  }

  if (category === 'adjective') {
    const mode = idx % 4;
    switch (mode) {
      case 0:
        return {
          exampleDe: `Das ist heute wirklich ${german}.`,
          exampleEn: `That is really ${shortEn} today.`,
        };
      case 1:
        return {
          exampleDe: `Diese Aufgabe finde ich sehr ${german}.`,
          exampleEn: `I find this task very ${shortEn}.`,
        };
      case 2:
        return {
          exampleDe: `Die Situation ist nicht immer ${german}.`,
          exampleEn: `The situation is not always ${shortEn}.`,
        };
      default:
        return {
          exampleDe: `Für mich ist es besonders ${german}.`,
          exampleEn: `For me it is especially ${shortEn}.`,
        };
    }
  }

  if (category === 'adverb') {
    return idx % 2 === 0
      ? {
          exampleDe: `Wir treffen uns ${german} am Bahnhof.`,
          exampleEn: `We meet ${shortEn} at the station.`,
        }
      : {
          exampleDe: `Er hat das ${german} gut gemacht.`,
          exampleEn: `He did that ${shortEn} well.`,
        };
  }

  if (category === 'preposition') {
    return {
      exampleDe: `Achte im Satz immer auf die Präposition „${german}“.`,
      exampleEn: `Always pay attention to the preposition "${shortEn}" in the sentence.`,
    };
  }

  if (category === 'connector') {
    return {
      exampleDe: `Verbinde zwei Sätze richtig mit „${german}“.`,
      exampleEn: `Connect two sentences correctly using "${shortEn}".`,
    };
  }

  return {
    exampleDe: `Im Alltag sagt man oft: „${german}“.`,
    exampleEn: `In everyday life people often say: "${shortEn}".`,
  };
}

export function expandCompactVocab(
  level: Level,
  entries: CompactVocab[],
  existingGermanLower: Set<string>,
  targetNewCount: number,
  startIndex: number
): VocabItem[] {
  const result: VocabItem[] = [];
  const seen = new Set<string>(existingGermanLower);

  for (let i = 0; i < entries.length && result.length < targetNewCount; i++) {
    const [german, english, topic, category, article, forms] = entries[i];
    const key = german.trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);

    const num = startIndex + result.length + 1;
    const { exampleDe, exampleEn } = buildExample(level, german, english, category, article, i);
    result.push({
      id: `V-${level}-${String(num).padStart(4, '0')}`,
      german,
      english,
      level,
      topic,
      category,
      article: category === 'noun' ? article : undefined,
      plural: category === 'noun' ? (forms || '—') : undefined,
      verbForms: category === 'verb' ? forms : undefined,
      exampleDe,
      exampleEn,
    });
  }

  return result;
}
