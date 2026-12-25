import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { KeySvg } from '../../components/svg/KeySvg';
import { PadlockSvg } from '../../components/svg/PadlockSvg';

interface QuizQuestion {
  id: string;
  question: string;
  illustration: 'duo' | 'share' | 'locked' | 'real' | 'numbers';
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'who-gets-key',
    question: 'Welk onderdeel houdt Noor altijd geheim?',
    illustration: 'duo',
    options: [
      'Haar privésleutel',
      'Haar open hangslot (publieke sleutel)',
      'De naam van de afzender',
    ],
    correctIndex: 0,
    explanation:
      'Het open hangslot mag iedereen gebruiken, maar alleen Noor bewaart de privésleutel om berichten te openen.',
  },
  {
    id: 'share-padlock',
    question: 'Is het erg als een meelezer onderweg Noors open hangslot ziet?',
    illustration: 'share',
    options: [
      'Ja, dan kan de meelezer alle berichten lezen',
      'Nee, met een open slot kun je alleen sluiten en niet openen',
      'Ja, dan kan Sam het slot niet meer gebruiken',
    ],
    correctIndex: 1,
    explanation:
      'De publieke sleutel is juist bedoeld om te delen. Alleen de bijbehorende privésleutel kan het slot weer openen.',
  },
  {
    id: 'sam-locked',
    question: 'Sam sluit een bericht af met Noors hangslot. Wie kan het daarna nog lezen?',
    illustration: 'locked',
    options: [
      'Sam, Noor en de meelezer',
      'Alleen Sam en Noor',
      'Alleen Noor',
    ],
    correctIndex: 2,
    explanation:
      'Zodra het bericht is versleuteld met Noors publieke sleutel, kan zelfs Sam het niet meer teruglezen.',
  },
  {
    id: 'real-word',
    question: 'Hoe noemen we het open hangslot in de cryptografie?',
    illustration: 'real',
    options: ['Publieke sleutel', 'Privésleutel', 'Wachtwoord'],
    correctIndex: 0,
    explanation:
      'Publiek betekent openbaar: iedereen mag deze sleutel hebben om veilig iets naar jou te versturen.',
  },
  {
    id: 'big-numbers',
    question: 'Waarom gebruiken echte websites enorme getallen in plaats van 3 × 11 = 33?',
    illustration: 'numbers',
    options: [
      'Omdat kleine getallen sneller stukgaan',
      'Omdat 3 × 11 makkelijk te raden is, maar enorme factoren bijna niet terug te vinden zijn',
      'Omdat browsers alleen met grote getallen kunnen werken',
    ],
    correctIndex: 1,
    explanation:
      'Vermenigvuldigen is altijd makkelijk, maar een getal van 600 cijfers terug splitsen in twee priemgetallen kost extreem veel rekentijd.',
  },
];

function QuizIllustration({ kind }: { kind: QuizQuestion['illustration'] }) {
  return (
    <div className="flex items-center justify-center gap-4 rounded-xl bg-slate-50 border border-slate-200 py-4 px-4">
      {kind === 'duo' && (
        <>
          <PadlockSvg variant="noor" locked={false} size={46} />
          <span className="text-slate-300 font-semibold">+</span>
          <KeySvg variant="gold" isSecret size={46} />
        </>
      )}
      {kind === 'share' && <PadlockSvg variant="noor" locked={false} glowing size={50} />}
      {kind === 'locked' && (
        <>
          <PadlockSvg variant="noor" locked size={48} />
          <KeySvg variant="broken" size={44} />
        </>
      )}
      {kind === 'real' && (
        <>
          <PadlockSvg variant="noor" locked={false} size={48} />
          <span className="text-slate-400 font-semibold">=</span>
          <span className="font-mono text-sm font-semibold text-slate-600 bg-white border border-slate-200 px-3 py-1.5 rounded-lg">
            ?
          </span>
        </>
      )}
      {kind === 'numbers' && (
        <div className="flex items-center gap-3 font-mono text-sm">
          <span className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-slate-800">
            3 × 11 = 33
          </span>
          <span className="text-slate-400">→</span>
          <span className="bg-slate-900 text-emerald-300 rounded-lg px-3 py-1.5">
            600 cijfers
          </span>
        </div>
      )}
    </div>
  );
}

export function QuizMode({ onGoToStory }: { onGoToStory: () => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = QUIZ_QUESTIONS[index];
  const answered = selected !== null;
  const isCorrect = selected === current.correctIndex;

  const handleChoose = (optIndex: number) => {
    if (answered) return;
    setSelected(optIndex);
    if (optIndex === current.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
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
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-white border border-slate-200 shadow-xs p-6 sm:p-8 text-center space-y-4"
      >
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Eindscore
        </div>
        <div className="text-4xl font-bold text-slate-900 font-mono">
          {score} / {QUIZ_QUESTIONS.length}
        </div>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          {score === QUIZ_QUESTIONS.length
            ? 'Alle vragen goed. Je begrijpt zowel het hangslot-principe als het idee achter de cijfers.'
            : 'Goede poging. Bekijk gerust de uitleg nog eens om de laatste details op te frissen.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Opnieuw proberen</span>
          </button>
          <button
            type="button"
            onClick={onGoToStory}
            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
          >
            Terug naar uitleg
          </button>
        </div>
      </motion.div>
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
            Vraag <strong className="text-slate-900">{index + 1}</strong> van{' '}
            {QUIZ_QUESTIONS.length}
          </span>
          <span>
            Score: <strong className="text-slate-900">{score}</strong>
          </span>
        </div>

        <QuizIllustration kind={current.illustration} />

        <h2 className="text-lg sm:text-xl font-bold text-slate-900">{current.question}</h2>

        <div className="space-y-2">
          {current.options.map((opt, optIndex) => {
            const chosen = selected === optIndex;
            const correctOption = optIndex === current.correctIndex;
            let style =
              'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-300';
            if (answered) {
              if (correctOption) {
                style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
              } else if (chosen) {
                style = 'border-rose-400 bg-rose-50 text-rose-950';
              } else {
                style = 'border-slate-100 bg-slate-50 text-slate-400';
              }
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
                {answered && correctOption && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                {answered && chosen && !correctOption && (
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                )}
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
              className="h-10 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {index + 1 >= QUIZ_QUESTIONS.length ? 'Bekijk resultaat' : 'Volgende vraag'}
            </button>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
