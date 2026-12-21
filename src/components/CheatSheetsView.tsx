import React, { useState } from 'react';
import { Printer } from 'lucide-react';
import {
  ADJECTIVE_ENDINGS,
  AKKUSATIV_VERBS,
  ARTICLES_FULL_TABLE,
  CASE_GUIDE,
  DATIV_AKKUSATIV_VERBS,
  DATIV_VERBS,
  GENDER_RULES,
  PERSONAL_PRONOUNS_TABLE,
  PREPOSITIONS_GROUPS,
  TELC_PHRASES,
  WORD_ORDER_CHEAT,
} from '../data/cheatSheetsData';
import { CHEAT_SHEET_QUIZZES_50 } from '../data/cheatSheetQuizzes';
import { PracticeQuestion } from '../types/academy';
import { AudioButton } from './AudioButton';
import { PracticeRunner } from './PracticeRunner';

type CheatTab =
  | 'gender'
  | 'articles'
  | 'cases'
  | 'pronouns'
  | 'verbs'
  | 'prepositions'
  | 'adjectives'
  | 'wordorder'
  | 'telc';

const TABS: { id: CheatTab; label: string }[] = [
  { id: 'gender', label: 'der / die / das Rules' },
  { id: 'articles', label: 'Articles Full Table' },
  { id: 'cases', label: 'When to Use Each Case' },
  { id: 'pronouns', label: 'Personal Pronouns' },
  { id: 'verbs', label: 'Dativ & Akkusativ Verbs' },
  { id: 'prepositions', label: 'Prepositions' },
  { id: 'adjectives', label: 'Adjective Endings' },
  { id: 'wordorder', label: 'Word Order' },
  { id: 'telc', label: 'TELC Phrases (Teil 2 & 3)' },
];

interface CheatSheetsViewProps {
  speechRate: number;
  onAnswer: (q: PracticeQuestion, answer: string, isCorrect: boolean) => void;
}

export const CheatSheetsView: React.FC<CheatSheetsViewProps> = ({ speechRate, onAnswer }) => {
  const [activeTab, setActiveTab] = useState<CheatTab>('gender');
  const [phraseFilter, setPhraseFilter] = useState<'All' | 'Schreiben' | 'Sprechen Teil 2' | 'Sprechen Teil 3'>('All');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">German Cheat Sheets & Quick Reference</h1>
          <p className="mt-1 text-sm text-slate-600">
            Printable grammar & TELC exam phrase reference sheets — every sheet ends with an interactive mastery drill.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Print Sheet
        </button>
      </div>

      {/* Interactive Tabs */}
      <div className="no-print flex flex-wrap gap-1.5 p-1.5 bg-slate-200/70 rounded-xl">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id)}
            className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === t.id
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* 1. DER / DIE / DAS & NOUN GENDER RULES */}
      {activeTab === 'gender' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-base font-semibold text-slate-900">The Golden Compound Noun Rule</h2>
            <p className="mt-1 text-sm text-slate-600">
              In any German compound noun, the <span className="font-semibold text-slate-900">LAST noun</span> ALWAYS determines the gender (der/die/das) and plural:
              <span className="font-mono text-xs ml-2 text-slate-800">der Kaffee + die Maschine = <strong>die</strong> Kaffeemaschine</span> ·
              <span className="font-mono text-xs ml-2 text-slate-800">die Arbeit + das Zimmer = <strong>das</strong> Arbeitszimmer</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
            {GENDER_RULES.map((group) => (
              <div key={group.article} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col">
                <div className={`inline-flex items-baseline gap-2 pb-3 border-b border-slate-200 ${group.colorClass}`}>
                  <span className="text-2xl font-bold">{group.article}</span>
                  <span className="text-sm font-medium">{group.label}</span>
                </div>

                <h3 className="mt-4 text-xs font-semibold text-slate-500">Noun Endings (Suffixes)</h3>
                <div className="mt-2 divide-y divide-slate-100">
                  {group.endings.map((e) => (
                    <div key={e.suffix} className="py-2 text-sm">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className={`font-mono font-semibold ${group.colorClass}`}>{e.suffix}</span>
                        {e.note && <span className="text-xs text-slate-500">{e.note}</span>}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">{e.examples}</div>
                    </div>
                  ))}
                </div>

                <h3 className="mt-5 text-xs font-semibold text-slate-500">Meaning Categories</h3>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-700">
                  {group.categories.map((c) => (
                    <li key={c.category}>
                      <span className="font-semibold text-slate-900">{c.category}:</span> {c.examples}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <h4 className="text-xs font-semibold text-slate-500">Watch Out (Common Exceptions)</h4>
                  <p className="mt-1 text-xs text-slate-600">{group.exceptions.join(' · ')}</p>
                </div>
              </div>
            ))}
          </div>

          <PracticeRunner
            title="Practice: der, die, das Gender Rules (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.gender}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 2. FULL ARTICLES TABLE */}
      {activeTab === 'articles' && (
        <div className="space-y-6">
          {[
            { title: 'Definite Articles (the — der / die / das / die)', rows: ARTICLES_FULL_TABLE.definite },
            { title: 'Indefinite Articles (a / an — ein / eine / ein)', rows: ARTICLES_FULL_TABLE.indefinite },
            { title: 'Negative Articles (no / not a — kein / keine / kein)', rows: ARTICLES_FULL_TABLE.negative },
          ].map((tbl) => (
            <div key={tbl.title} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200">
                <h2 className="text-base font-semibold text-slate-900">{tbl.title}</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-xs text-slate-600">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Case</th>
                      <th className="px-5 py-3 font-semibold text-blue-700">Masculine (der)</th>
                      <th className="px-5 py-3 font-semibold text-rose-700">Feminine (die)</th>
                      <th className="px-5 py-3 font-semibold text-emerald-700">Neuter (das)</th>
                      <th className="px-5 py-3 font-semibold text-violet-700">Plural (die)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tbl.rows.map((row) => (
                      <tr key={row[0]}>
                        <td className="px-5 py-3 font-medium text-slate-900">{row[0]}</td>
                        <td className="px-5 py-3 font-mono font-semibold text-blue-700">{row[1]}</td>
                        <td className="px-5 py-3 font-mono font-semibold text-rose-700">{row[2]}</td>
                        <td className="px-5 py-3 font-mono font-semibold text-emerald-700">{row[3]}</td>
                        <td className="px-5 py-3 font-mono font-semibold text-violet-700">{row[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-base font-semibold text-slate-900">Possessive Articles (Same Endings as kein!)</h2>
            <p className="mt-1 text-xs text-slate-500">
              *Watch out: euer drops the second "e" when an ending is added → eure, euren, eurem, eurer!
            </p>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 text-sm font-mono">
              {ARTICLES_FULL_TABLE.possessivePattern.flat().map((p) => (
                <div key={p} className="p-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-800">
                  {p}
                </div>
              ))}
            </div>
          </div>

          <PracticeRunner
            title="Practice: Articles Full Table (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.articles}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 3. WHEN TO USE EACH CASE */}
      {activeTab === 'cases' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {CASE_GUIDE.map((c) => (
              <div key={c.name} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900">{c.name}</h2>
                    <div className="text-xs text-slate-500">{c.englishRole}</div>
                  </div>
                  <div className="text-xs font-mono font-semibold text-blue-700">{c.question}</div>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-5">
                  {c.whenToUse.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <div className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">Signal verbs:</span> {c.signalVerbs}
                </div>
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  {c.examples.map((ex) => (
                    <div key={ex.de} className="flex items-start justify-between gap-2 text-sm">
                      <div>
                        <div className="font-medium text-slate-900">{ex.de}</div>
                        <div className="text-xs text-slate-500">{ex.en}</div>
                      </div>
                      <AudioButton text={ex.de} rate={speechRate} />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-lg">{c.tip}</p>
              </div>
            ))}
          </div>

          <PracticeRunner
            title="Practice: Choosing the Right Case (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.cases}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 4. PERSONAL PRONOUNS */}
      {activeTab === 'pronouns' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200">
              <h2 className="text-base font-semibold text-slate-900">Personal, Reflexive & Possessive Pronouns</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Pronoun Word Order Rule: When BOTH objects are pronouns, Akkusativ comes BEFORE Dativ (Ich gebe es ihm). When one is a noun, Dativ comes first (Ich gebe dem Mann ein Buch).
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs text-slate-600">
                  <tr>
                    {PERSONAL_PRONOUNS_TABLE.headers.map((h) => (
                      <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PERSONAL_PRONOUNS_TABLE.rows.map((r) => (
                    <tr key={r[0]}>
                      <td className="px-4 py-3 text-slate-600">{r[0]}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-slate-900">{r[1]}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-blue-700">{r[2]}</td>
                      <td className="px-4 py-3 font-mono font-semibold text-rose-700">{r[3]}</td>
                      <td className="px-4 py-3 font-mono text-slate-700">{r[4]}</td>
                      <td className="px-4 py-3 font-mono text-emerald-700">{r[5]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <PracticeRunner
            title="Practice: Personal Pronouns — Nom / Akk / Dat / Reflexiv (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.pronouns}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 5. DATIV & AKKUSATIV VERBS */}
      {activeTab === 'verbs' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200">
                <h2 className="text-base font-semibold text-rose-700">Pure Dativ Verbs (Always Wem?)</h2>
                <p className="text-xs text-slate-500">Memorize these — even though English uses a direct object!</p>
              </div>
              <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto">
                {DATIV_VERBS.map((v) => (
                  <div key={v.verb} className="px-5 py-3 flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        {v.verb} <span className="font-normal text-slate-500">· {v.meaning}</span>
                      </div>
                      <div className="text-xs text-slate-700 mt-0.5">{v.example}</div>
                      <div className="text-xs text-slate-400">{v.en}</div>
                    </div>
                    <AudioButton text={v.example} rate={speechRate} />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200">
                  <h2 className="text-base font-semibold text-blue-700">Pure Akkusativ Verbs (Always Wen/Was?)</h2>
                </div>
                <div className="divide-y divide-slate-100 max-h-[260px] overflow-y-auto">
                  {AKKUSATIV_VERBS.map((v) => (
                    <div key={v.verb} className="px-5 py-2.5 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {v.verb} <span className="font-normal text-slate-500">· {v.meaning}</span>
                        </div>
                        <div className="text-xs text-slate-600">{v.example}</div>
                      </div>
                      <AudioButton text={v.example} rate={speechRate} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200">
                  <h2 className="text-base font-semibold text-slate-900">Dativ + Akkusativ Verbs (Give/Show/Send)</h2>
                  <p className="text-xs text-slate-500">Person = Dativ (recipient) · Thing = Akkusativ (item)</p>
                </div>
                <div className="divide-y divide-slate-100 max-h-[260px] overflow-y-auto">
                  {DATIV_AKKUSATIV_VERBS.map((v) => (
                    <div key={v.verb} className="px-5 py-2.5 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {v.verb} <span className="font-normal text-slate-500">· {v.meaning}</span>
                        </div>
                        <div className="text-xs text-slate-600">{v.example}</div>
                      </div>
                      <AudioButton text={v.example} rate={speechRate} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <PracticeRunner
            title="Practice: Dativ & Akkusativ Verbs (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.verbs}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 6. PREPOSITIONS */}
      {activeTab === 'prepositions' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-slate-900">Essential Contractions (Preposition + Article)</h2>
            <p className="mt-1 text-xs font-mono text-slate-700 leading-relaxed">
              in + dem = <strong>im</strong> · in + das = <strong>ins</strong> · an + dem = <strong>am</strong> · an + das = <strong>ans</strong> · auf + das = <strong>aufs</strong> · zu + dem = <strong>zum</strong> · zu + der = <strong>zur</strong> · bei + dem = <strong>beim</strong> · von + dem = <strong>vom</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {PREPOSITIONS_GROUPS.map((g) => (
              <div key={g.caseName} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200">
                  <h2 className="text-base font-semibold text-slate-900">{g.caseName}</h2>
                  <p className="text-xs text-blue-700 mt-0.5">{g.memory}</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {g.items.map((item) => (
                    <div key={item.prep} className="px-5 py-3 flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm">
                          <span className="font-mono font-semibold text-slate-900">{item.prep}</span>
                          <span className="text-slate-500"> · {item.meaning}</span>
                        </div>
                        <div className="text-xs text-slate-600 mt-0.5">{item.example}</div>
                      </div>
                      <AudioButton text={item.example} rate={speechRate} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <PracticeRunner
            title="Practice: Prepositions & Cases (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.prepositions}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 7. ADJECTIVE ENDINGS */}
      {activeTab === 'adjectives' && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-base font-semibold text-slate-900">The 3-Step Adjective Ending Shortcut</h2>
            <ol className="mt-2 list-decimal pl-5 text-sm text-slate-700 space-y-1">
              <li>Look BEFORE the adjective: Is there <strong>no article</strong>? → Copy the ending of der/die/das (<strong>Strong</strong>).</li>
              <li>Is it <strong>der/die/das/dieser/jeder</strong>? → Only <strong>-e</strong> (Nom all sg. + Akk F/N) or <strong>-en</strong> (everywhere else!) (<strong>Weak</strong>).</li>
              <li>Is it <strong>ein/kein/mein</strong>? → Where the article has NO ending (Nom M, Nom N, Akk N), borrow <strong>-er / -es</strong>; everywhere else follows Weak (<strong>Mixed</strong>).</li>
            </ol>
          </div>

          {[ADJECTIVE_ENDINGS.weak, ADJECTIVE_ENDINGS.mixed, ADJECTIVE_ENDINGS.strong].map((tbl) => (
            <div key={tbl.title} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200">
                <h2 className="text-base font-semibold text-slate-900">{tbl.title}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{tbl.note}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-xs text-slate-600">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Case</th>
                      <th className="px-4 py-3 font-semibold text-blue-700">Masculine</th>
                      <th className="px-4 py-3 font-semibold text-rose-700">Feminine</th>
                      <th className="px-4 py-3 font-semibold text-emerald-700">Neuter</th>
                      <th className="px-4 py-3 font-semibold text-violet-700">Plural</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono text-xs md:text-sm">
                    {tbl.rows.map((r) => (
                      <tr key={r[0]}>
                        <td className="px-4 py-3 font-sans font-medium text-slate-900">{r[0]}</td>
                        <td className="px-4 py-3 text-blue-800">{r[1]}</td>
                        <td className="px-4 py-3 text-rose-800">{r[2]}</td>
                        <td className="px-4 py-3 text-emerald-800">{r[3]}</td>
                        <td className="px-4 py-3 text-violet-800">{r[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          <PracticeRunner
            title="Practice: Adjective Endings — Weak, Mixed & Strong (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.adjectives}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 8. WORD ORDER */}
      {activeTab === 'wordorder' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WORD_ORDER_CHEAT.map((w) => (
              <div key={w.name} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <h2 className="text-base font-semibold text-slate-900">{w.name}</h2>
                <div className="text-xs font-mono bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800">
                  {w.formula}
                </div>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-blue-800">{w.example}</p>
                  <AudioButton text={w.example} rate={speechRate} />
                </div>
                <p className="text-xs text-slate-600">{w.note}</p>
              </div>
            ))}
          </div>

          <PracticeRunner
            title="Practice: Word Order & Connectors (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.wordorder}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}

      {/* 9. TELC PHRASES: SCHREIBEN & SPRECHEN TEIL 2 / TEIL 3 */}
      {activeTab === 'telc' && (
        <div className="space-y-5">
          <div className="no-print flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg w-fit">
            {(['All', 'Schreiben', 'Sprechen Teil 2', 'Sprechen Teil 3'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setPhraseFilter(f)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  phraseFilter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {TELC_PHRASES.filter((g) => phraseFilter === 'All' || g.section === phraseFilter).map((group) => (
              <div key={`${group.section}-${group.category}`} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <div className="text-xs text-blue-700 font-medium">{group.section} · {group.levelTag}</div>
                    <h2 className="text-base font-semibold text-slate-900">{group.category}</h2>
                  </div>
                </div>
                <div className="divide-y divide-slate-100">
                  {group.phrases.map((ph) => (
                    <div key={ph.de} className="px-5 py-3.5 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-medium text-slate-900">{ph.de}</div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          {ph.en}
                          {ph.register ? ` · ${ph.register}` : ''}
                        </div>
                      </div>
                      <AudioButton text={ph.de} rate={speechRate} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <PracticeRunner
            title="Practice: TELC Schreiben & Sprechen Teil 2 & 3 Phrases (100 Variations)"
            questions={CHEAT_SHEET_QUIZZES_50.telc}
            speechRate={speechRate}
            onAnswer={onAnswer}
          />
        </div>
      )}
    </div>
  );
};
