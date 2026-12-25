import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { KeySvg } from '../../components/svg/KeySvg';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 'one-key',
    question: 'Hoeveel verschillende sleutels gebruiken Sam en Noor bij symmetrische cryptografie?',
    options: [
      'Twee verschillende (een publieke en een privésleutel)',
      'Eén gedeelde sleutel (allebei dezelfde)',
      'Geen sleutels',
    ],
    correctIndex: 1,
    explanation: 'Bij symmetrische versleuteling is de sleutel om te sluiten en om te openen precies hetzelfde.',
  },
  {
    id: 'reverse',
    question: 'Een woord is versleuteld door elke letter +5 te verschuiven. Hoe open je het?',
    options: [
      'Door elke letter −5 terug te verschuiven',
      'Door elke letter nog eens +5 te verschuiven',
      'Dat kan nooit worden teruggedraaid',
    ],
    correctIndex: 0,
    explanation: 'Je doet precies het omgekeerde van de sleutel: 5 vakjes terug op het alfabetwiel.',
  },
  {
    id: 'advantage',
    question: 'Wat is het grote voordeel van symmetrische cryptografie (zoals AES)?',
    options: [
      'Je mag de sleutel gerust openbaar op internet zetten',
      'Het is extreem snel, ook bij grote foto’s en video’s',
      'Je hebt geen internetverbinding nodig',
    ],
    correctIndex: 1,
    explanation: 'Symmetrische algoritmen zijn razendsnel en ideaal voor grote hoeveelheden data.',
  },
  {
    id: 'problem',
    question: 'Wat is het lastigste probleem bij symmetrische cryptografie?',
    options: [
      'De gedeelde sleutel veilig bij de ontvanger krijgen',
      'De letters onthouden',
      'De sleutel te kort maken',
    ],
    correctIndex: 0,
    explanation: 'Als je de sleutel zomaar over het internet stuurt, kan een meelezer hem kopiëren.',
  },
];

export function SymmetricQuizMode({ onGoToStory }: { onGoToStory: () => void }) {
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
            ? 'Alle vragen goed. Je kent het principe én het zwakke punt van symmetrische encryptie.'
            : 'Goede poging. Loop de uitleg gerust nog even door.'}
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

        <div className="flex items-center justify-center gap-3 rounded-xl bg-slate-50 border border-slate-200 py-4">
          <KeySvg variant="silver" size={44} />
          <span className="text-slate-400 font-semibold">=</span>
          <KeySvg variant="silver" size={44} />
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
