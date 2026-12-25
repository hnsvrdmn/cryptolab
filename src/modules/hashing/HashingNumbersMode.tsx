import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { computeMiniHashSteps } from './hashHelper';

interface HashingNumbersModeProps {
  onGoToSandbox: () => void;
  onGoToQuiz: () => void;
}

export function HashingNumbersMode({ onGoToSandbox, onGoToQuiz }: HashingNumbersModeProps) {
  const [wordA, setWordA] = useState('KAT');
  const [wordB, setWordB] = useState('KAS');

  const resA = computeMiniHashSteps(wordA);
  const resB = computeMiniHashSteps(wordB);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50/70 p-5 sm:p-6 space-y-2">
        <h2 className="text-lg font-bold text-slate-900">
          Een simpele 2-cijferige hash (op de klok van 100)
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          We nemen elke letter als getal (A = 1, B = 2, ..., Z = 26). Bij elke stap doen we{' '}
          <code className="font-mono text-xs bg-white border border-slate-200 rounded px-1.5 py-0.5">
            (vorige × 7 + letter) mod 100
          </code>{' '}
          en op het eind één extra husselstap.
        </p>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: 'Woord A', value: wordA, onChange: setWordA, res: resA, accent: 'border-slate-200' },
            { label: 'Woord B (vergelijk)', value: wordB, onChange: setWordB, res: resB, accent: 'border-sky-200' },
          ].map((panel) => (
            <div key={panel.label} className={`rounded-xl border ${panel.accent} bg-white p-4 space-y-3`}>
              <div className="flex items-center justify-between gap-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {panel.label}
                </label>
                <span className="font-mono text-xs font-semibold bg-slate-900 text-emerald-300 rounded-md px-2 py-0.5">
                  hash = {panel.res.finalHash}
                </span>
              </div>
              <input
                type="text"
                maxLength={8}
                value={panel.value}
                onChange={(e) => panel.onChange(e.target.value.toUpperCase())}
                className="w-full h-10 rounded-lg border border-slate-300 px-3 font-mono text-sm font-semibold text-slate-900"
              />
              <div className="space-y-1.5">
                {panel.res.steps.map((s, idx) => (
                  <div
                    key={`${s.letter}-${idx}`}
                    className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-1.5 font-mono text-xs text-slate-700"
                  >
                    {s.letter} ({s.letterNum}): {s.prev} × 7 + {s.letterNum} = {s.raw} → rest{' '}
                    <strong className="text-slate-900">{s.remainder}</strong>
                  </div>
                ))}
                <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 font-mono text-xs text-emerald-950 font-semibold">
                  Mix: {panel.res.steps[panel.res.steps.length - 1]?.remainder ?? 0} × 31 + 13 ={' '}
                  {panel.res.rawFinalBeforeMod} → <strong>{panel.res.finalHash}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700 leading-relaxed">
          <strong>Waarom kun je dit niet terugdraaien?</strong> Op de klok van 100 bestaan er maar
          100 mogelijke hashes (<span className="font-mono">00</span> t/m{' '}
          <span className="font-mono">99</span>), maar er zijn miljoenen verschillende woorden. Heel
          veel verschillende woorden komen dus op hetzelfde eindgetal uit — alleen aan{' '}
          <span className="font-mono font-semibold">{resA.finalHash}</span> zie je nooit welk
          woord het was.
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onGoToSandbox}
            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
          >
            <span>Zelf testen</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onGoToQuiz}
            className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold cursor-pointer"
          >
            Naar quiz
          </button>
        </div>
      </div>
    </div>
  );
}
