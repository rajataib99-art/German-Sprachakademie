import { Level, NavSection } from '../types/academy';

export interface PlannerDay {
  day: number;
  week: number;
  level: Level | 'Consolidation';
  theme: string;
  tasks: { id: string; label: string; section: NavSection; minutes: number }[];
}

const A1_THEMES = [
  'Pronunciation & Alphabet', 'Greetings & du/Sie', 'Introducing Yourself', 'Countries & Languages',
  'Numbers & Prices', 'Days, Months & Time', 'Week 1 Revision & Mini-Check',
  'Family & Possessives', 'Daily Routines & Separable Verbs', 'Food & Drinks', 'Restaurants & Ordering',
  'Shopping & Akkusativ Articles', 'Clothing & Colors', 'Week 2 Revision & Mini-Check',
  'Home & Furniture', 'Professions & Workplaces', 'Hobbies & Modal Verbs', 'Transport & Directions',
  'Weather & Seasons', 'Body & Health', 'Week 3 Revision & Mini-Check',
  'Appointments & Phone Calls', 'Negation: kein vs. nicht', 'W-Questions & Word Order', 'Reading & Listening Drill',
  'Email Writing Practice', 'Speaking Teil 1–3 Prep', 'A1 Dynamic TELC Mock Exam',
];

const A2_THEMES = [
  'Dativ Case & der/die/das Shift', 'Dativ Verbs & Personal Pronouns', 'Two-Way Prepositions (Wo/Wohin)', 'Perfekt with haben',
  'Perfekt with sein', 'Irregular Partizip II', 'Week 5 Revision & Mini-Check',
  'Präteritum: war, hatte, konnte', 'Subordinate Clauses: weil', 'Subordinate Clauses: dass & wenn', 'Work & Rescheduling',
  'Travel & Holiday Stories', 'Housing & Neighbors', 'Week 6 Revision & Mini-Check',
  'Customer Service & Returns', 'Reflexive Verbs', 'Comparative & Superlative', 'Health & Pharmacy',
  'Invitations & Responses', 'Technology & Messages', 'Week 7 Revision & Mini-Check',
  'TeKaMoLo Word Order', 'Email Writing (A2 Format)', 'Reading Comprehension Sprint', 'Listening Comprehension Sprint',
  'Speaking Teil 2 & 3 Practice', 'Mistakes Targeted Cleanup', 'A2 Dynamic TELC Mock Exam',
];

const B1_THEMES = [
  'Adjective Endings: Weak (der/die/das)', 'Adjective Endings: Mixed (ein/kein/mein)', 'Adjective Endings: Strong (no article)', 'Relative Clauses (Nom/Akk)',
  'Relative Clauses (Dativ & Pl.)', 'Subordinate: obwohl & während', 'Week 9 Revision & Mini-Check',
  'Konjunktiv II: Polite Requests', 'Konjunktiv II: Hypotheticals', 'Passive Voice (Präsens)', 'Passive Voice (Präteritum)',
  'Infinitive Clauses: um/ohne/statt ... zu', 'Genitiv & Formal Prepositions', 'Week 10 Revision & Mini-Check',
  'Job Applications & CVs', 'Workplace Discussions', 'Environment & Sustainability', 'Digitalization & Media',
  'Expressing Opinions (B1 Phrases)', 'Pros & Cons Arguments', 'Week 11 Revision & Mini-Check',
  'Formal Complaint Emails', 'Sprachbausteine Speed Drill', 'B1 Reading Strategies', 'B1 Listening Strategies',
  'Sprechen Teil 2 Presentation', 'Sprechen Teil 3 Negotiation', 'B1 Dynamic TELC Mock Exam',
];

const CONSOL_THEMES = [
  'Full Gender Rules Sprint', 'Articles & Cases Full Audit', 'Dativ vs. Akkusativ Verbs Drill', 'All Prepositions Speed Test',
  'Adjective Endings Mastery Day', 'Word Order & Connectors Drill', 'Week 13 Consolidation Check',
  'Weak-Area Mistake Review A1', 'Weak-Area Mistake Review A2', 'Weak-Area Mistake Review B1', 'Timed Reading Set #1',
  'Timed Listening Set #1', 'Timed Writing: Informal & Formal', 'Full Mock Exam (A1 / A2 / B1)',
  'Speaking Teil 2 Fluency Day', 'Speaking Teil 3 Partner Planning', 'Flashcard Marathon (Due Cards)', 'Dialogue Role-Play Day',
  'Translation & Sentence Builder', 'Timed Reading Set #2', 'Full Mock Exam #2',
  'Review Mock Exam #2 Mistakes', 'Quick Cheat Sheets Polish', 'AI Tutor Weak-Point Clinic', 'Timed Writing Exam Simulation',
  'Oral Exam Full Simulation', 'Final Light Revision', 'Final Exam Readiness Mock',
];

export const STUDY_PLAN_112: PlannerDay[] = Array.from({ length: 112 }, (_, idx) => {
  const day = idx + 1;
  const week = Math.floor(idx / 7) + 1;
  let level: Level | 'Consolidation' = 'A1';
  let theme = '';

  if (day <= 28) {
    level = 'A1';
    theme = A1_THEMES[idx];
  } else if (day <= 56) {
    level = 'A2';
    theme = A2_THEMES[idx - 28];
  } else if (day <= 84) {
    level = 'B1';
    theme = B1_THEMES[idx - 56];
  } else {
    level = 'Consolidation';
    theme = CONSOL_THEMES[idx - 84];
  }

  return {
    day,
    week,
    level,
    theme,
    tasks: [
      { id: `P-${day}-1`, label: day % 7 === 0 ? 'Review Cheat Sheets & Weak Rules' : `Concept / Grammar Focus: ${theme}`, section: day > 84 && idx % 3 === 0 ? 'cheatsheets' : 'grammar', minutes: 15 },
      { id: `P-${day}-2`, label: 'Vocabulary & Flashcards (SM-2 Due Cards)', section: 'flashcards', minutes: 10 },
      { id: `P-${day}-3`, label: day % 2 === 0 ? 'Reading & Listening Practice' : 'Sentence Builder & Translation', section: day % 2 === 0 ? 'reading' : 'sentences', minutes: 10 },
      { id: `P-${day}-4`, label: day % 7 === 0 ? 'Run Fresh Dynamic TELC Mock Exam' : day % 3 === 0 ? 'Speaking / Writing Practice' : 'Mistakes & Quick Revision', section: day % 7 === 0 ? 'telc' : day % 3 === 0 ? 'speaking' : 'mistakes', minutes: 10 },
    ],
  };
});
