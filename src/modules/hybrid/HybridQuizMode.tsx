import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { ModuleIconSvg } from '../../components/svg/ModuleIconSvg';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'why-hybrid',
    question: 'Waarom gebruikt HTTPS hybride encryptie in plaats van maar één soort?',
    options: [
      'Omdat het de snelheid van symmetrisch en de veilige sleuteluitwisseling van asymmetrisch combineert',
      'Omdat browsers geen gewone getallen kunnen lezen',
      'Omdat één methode maar 1 keer per dag mag worden gebruikt',
    ],
    correctIndex: 0,
    explanation: 'Zo heb je beide voordelen: veilig een sleutel delen én razendsnel grote data versleutelen.',
  },
  {
    id: 'what-asym',
    question: 'Wat wordt er bij hybride encryptie met de publieke sleutel (asymmetrisch) versleuteld?',
    options: [
      'De hele video van 500 MB',
      'Alleen de kleine, tijdelijke sessiesleutel',
      'Niets, alles gaat open over het netwerk',
    ],
    correctIndex: 1,
    explanation: 'Alleen de piepkleine sessiesleutel wordt asymmetrisch ingepakt; dat gaat razendsnel.',
  },
  {
    id: 'noor-first',
    question: 'Wat doet de ontvanger (Noor) als eerste bij het openen van een hybride pakket?',
    options: [
      'Eerst met haar privésleutel de sessiesleutel uitpakken',
      'Eerst de video openen zonder sleutel',
      'Eerst de publieke sleutel weggooien',
    ],
    correctIndex: 0,
    explanation: 'Pas zodra de sessiesleutel is uitgepakt, kan Noor het grote bestand snel openen.',
  },
  {
    id: 'session-key',
    question: 'Waarom heet de symmetrische sleutel in dit systeem een "sessiesleutel"?',
    options: [
      'Omdat hij tijdelijk voor één verbinding of gesprek wordt gebruikt',
      'Omdat hij voor altijd hetzelfde blijft voor iedereen',
      'Omdat hij op een briefje in de kluis ligt',
    ],
    correctIndex: 0,
    explanation: 'Elke nieuwe sessie krijgt zijn eigen verse sessiesleutel voor extra veiligheid.',
  },
];

export function HybridQuizMode({ onGoToStory }: { onGoToStory: () => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUESTIONS[index];
  const answered = selected !== null;
  const isCorrect = selected === current.correctIndex;

  const handleChoose = (optIndex: number) => {
    if (answered) return;
    setSelected(optIndex);
    if (optIndex === current.correctIndex) setScore((prev) => prev + 1);
  };

  const handleNext = () => {
    if (index + 1 >= QUESTIONS.length) setFinished(true);
    else {
      setIndex((prev) => prev + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="rounded-2xl bg-white border border-slate-200 shadow-xs p-6 sm:p-8 text-center space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">Eindscore</div>
        <div className="text-4xl font-bold text-slate-900 font-mono">
          {score} / {QUESTIONS.length}
        </div>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          {score === QUESTIONS.length
            ? 'Alle vragen goed. Je snapt nu precies hoe moderne internetbeveiliging (zoals HTTPS) werkt.'
            : 'Goede poging. Bekijk de uitleg nog eens om de twee stappen scherp te krijgen.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Opnieuw proberen</span>
          </button>
          <button
            type="button"
            onClick={onGoToStory}
            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold cursor-pointer"
          >
            Terug naar uitleg
          </button>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={current.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.2 }}
        className="rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-center justify-between text-xs font-medium text-slate-500">
          <span>
            Vraag <strong className="text-slate-900">{index + 1}</strong> van {QUESTIONS.length}
          </span>
          <span>
            Score: <strong className="text-slate-900">{score}</strong>
          </span>
        </div>

        <div className="flex items-center justify-center rounded-xl bg-slate-50 border border-slate-200 py-4">
          <ModuleIconSvg id="hybrid" size={44} />
        </div>

        <h2 className="text-lg sm:text-xl font-bold text-slate-900">{current.question}</h2>

        <div className="space-y-2">
          {current.options.map((opt, optIndex) => {
            const chosen = selected === optIndex;
            const correctOption = optIndex === current.correctIndex;
            let style = 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
            if (answered) {
              if (correctOption) style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              else if (chosen) style = 'border-rose-400 bg-rose-50 text-rose-950';
              else style = 'border-slate-100 bg-slate-50 text-slate-400';
            }
            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleChoose(optIndex)}
                disabled={answered}
                className={`w-full flex items-center justify-between gap-3 min-h-[48px] px-4 py-2.5 rounded-xl border text-left text-sm font-medium transition-colors cursor-pointer disabled:cursor-default ${style}`}
              >
                <span>{opt}</span>
                {answered && correctOption && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                {answered && chosen && !correctOption && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="space-y-3 pt-1">
            <div
              className={`rounded-xl px-4 py-3 text-sm font-medium border ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              <strong>{isCorrect ? 'Goed. ' : 'Niet helemaal. '}</strong>
              {current.explanation}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="h-10 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
            >
              {index + 1 >= QUESTIONS.length ? 'Bekijk resultaat' : 'Volgende vraag'}
            </button>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
