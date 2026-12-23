import { GeneratedTelcExam } from '../types/academy';
import type { ExactA1Exam } from '../data/telcOfficialExams';

/**
 * Unbiased Fisher-Yates shuffle using Math.random().
 * Always returns a brand-new array without mutating the input.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffles multiple-choice options while preserving the exact index of the correct option.
 */
export function shuffleOptionsWithCorrectIndex(
  options: readonly string[],
  correctIndex: number
): { options: string[]; correctIndex: number } {
  const tagged = options.map((opt, idx) => ({ opt, isCorrect: idx === correctIndex }));
  const shuffled = shuffleArray(tagged);
  const nextIndex = shuffled.findIndex((t) => t.isCorrect);
  return {
    options: shuffled.map((t) => t.opt),
    correctIndex: nextIndex >= 0 ? nextIndex : 0,
  };
}

/**
 * Randomizes question order and answer option order inside any GeneratedTelcExam
 * (both AI-generated and offline mock simulations).
 */
export function randomizeGeneratedExam(exam: GeneratedTelcExam): GeneratedTelcExam {
  return {
    ...exam,
    reading: exam.reading.map((part) => ({
      ...part,
      questions: shuffleArray(part.questions).map((q) => {
        const shuffled = shuffleOptionsWithCorrectIndex(q.options, q.correctIndex);
        return { ...q, options: shuffled.options, correctIndex: shuffled.correctIndex };
      }),
    })),
    listening: exam.listening.map((part) => ({
      ...part,
      questions: shuffleArray(part.questions).map((q) => {
        const shuffled = shuffleOptionsWithCorrectIndex(q.options, q.correctIndex);
        return { ...q, options: shuffled.options, correctIndex: shuffled.correctIndex };
      }),
    })),
    grammar: shuffleArray(exam.grammar).map((q) => {
      const shuffled = shuffleOptionsWithCorrectIndex(q.options, q.correctIndex);
      return { ...q, options: shuffled.options, correctIndex: shuffled.correctIndex };
    }),
    speaking: shuffleArray(exam.speaking),
  };
}

/**
 * Randomizes answer-choice order, matching headline/response letters, ad pairs,
 * and speaking card deals inside Exact-Format A1 exams while preserving exact
 * Antwortbogen S30 numbering (1–40) and official grading keys.
 */
export function randomizeExactA1Exam(exam: ExactA1Exam): ExactA1Exam {
  const letterPool = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'] as const;

  // 1. Sprachbausteine: flip a/b option order randomly per gap
  const remappedEmails = exam.sprachbausteine.emails.map((email) => ({
    ...email,
    items: email.items.map((item) => {
      if (Math.random() < 0.5 || item.options.length !== 2) return item;
      const [opt0, opt1] = item.options;
      return {
        ...item,
        options: [
          { key: 'a' as const, text: opt1.text },
          { key: 'b' as const, text: opt0.text },
        ],
        correct: (item.correct === 'a' ? 'b' : 'a') as 'a' | 'b',
      };
    }),
  }));

  // 2. Hören Teil B: shuffle multiple-choice options while remapping correct letter
  const remappedHoerenBItems = exam.hoeren.teilB.items.map((item) => {
    const keys = (['a', 'b', 'c'] as const).slice(0, item.options.length);
    const shuffled = shuffleArray(item.options);
    const nextCorrectIdx = shuffled.findIndex((o) => o.key === item.correct);
    return {
      ...item,
      options: shuffled.map((o, idx) => ({ key: keys[idx], text: o.text })),
      correct: keys[nextCorrectIdx >= 0 ? nextCorrectIdx : 0],
    };
  });

  // 3. Hören und antworten Teil A (a–d)
  const haAShuffled = shuffleArray(exam.hoerenAntworten.teilA.options);
  const haAMap = new Map<string, string>();
  const remappedHaAOpts = haAShuffled.map((o, idx) => {
    const nextKey = letterPool[idx];
    haAMap.set(o.key, nextKey);
    return { ...o, key: nextKey };
  });

  // 4. Hören und antworten Teil B (e–i)
  const haBShuffled = shuffleArray(exam.hoerenAntworten.teilB.options);
  const haBMap = new Map<string, string>();
  const remappedHaBOpts = haBShuffled.map((o, idx) => {
    const nextKey = letterPool[idx + 4];
    haBMap.set(o.key, nextKey);
    return { ...o, key: nextKey };
  });

  // 5. Lesen Teil A headlines (a–d)
  const shuffledHeadlines = shuffleArray(exam.lesen.teilA.headlines);
  const headlineMap = new Map<string, string>();
  const remappedHeadlines = shuffledHeadlines.map((h, idx) => {
    const nextKey = letterPool[idx];
    headlineMap.set(h.key, nextKey);
    return { ...h, key: nextKey };
  });

  // 6. Lesen Teil C ad pairs (a vs b)
  const remappedTeilCItems = exam.lesen.teilC.items.map((item) => {
    if (Math.random() < 0.5 || item.ads.length !== 2) return item;
    const [ad0, ad1] = item.ads;
    return {
      ...item,
      ads: [
        { ...ad1, key: 'a' as const },
        { ...ad0, key: 'b' as const },
      ],
      correct: (item.correct === 'a' ? 'b' : 'a') as 'a' | 'b',
    };
  });

  return {
    ...exam,
    sprachbausteine: {
      ...exam.sprachbausteine,
      emails: remappedEmails,
    },
    hoeren: {
      ...exam.hoeren,
      teilB: {
        ...exam.hoeren.teilB,
        items: remappedHoerenBItems,
      },
    },
    hoerenAntworten: {
      ...exam.hoerenAntworten,
      teilA: {
        ...exam.hoerenAntworten.teilA,
        options: remappedHaAOpts,
        items: exam.hoerenAntworten.teilA.items.map((it) => ({
          ...it,
          correct: haAMap.get(it.correct) || it.correct,
        })),
      },
      teilB: {
        ...exam.hoerenAntworten.teilB,
        options: remappedHaBOpts,
        items: exam.hoerenAntworten.teilB.items.map((it) => ({
          ...it,
          correct: haBMap.get(it.correct) || it.correct,
        })),
      },
    },
    lesen: {
      ...exam.lesen,
      teilA: {
        ...exam.lesen.teilA,
        headlines: remappedHeadlines,
        items: exam.lesen.teilA.items.map((it) => ({
          ...it,
          correct: headlineMap.get(it.correct) || it.correct,
        })),
      },
      teilC: {
        ...exam.lesen.teilC,
        items: remappedTeilCItems,
      },
    },
    sprechen: {
      ...exam.sprechen,
      teilB: {
        ...exam.sprechen.teilB,
        themes: exam.sprechen.teilB.themes.map((theme) => ({
          ...theme,
          cards: shuffleArray(theme.cards),
        })),
      },
      teilC: {
        ...exam.sprechen.teilC,
        cards: shuffleArray(exam.sprechen.teilC.cards),
      },
    },
  };
}
