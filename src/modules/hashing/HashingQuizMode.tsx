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
    id: 'fixed-len',
    question: 'Je hasht eerst het woord "Hoi" en daarna een boek van 400 pagina’s. Welke hash is langer?',
    options: [
      'Die van het boek is veel langer',
      'Ze zijn precies even lang',
      'Die van "Hoi" is langer',
    ],
    correctIndex: 1,
    explanation: 'Een hashfunctie geeft altijd een uitkomst van precies dezelfde vaste lengte.',
  },
  {
    id: 'one-way',
    question: 'Kun je een hash met een speciale sleutel weer terugrekenen naar de originele tekst?',
    options: [
      'Ja, met de privésleutel',
      'Nee, hashing is éénrichtingsverkeer zonder sleutel',
      'Ja, als je maar twee keer hasht',
    ],
    correctIndex: 1,
    explanation: 'Hashing is bedoeld om vingerafdrukken te maken, niet om tekst terug te halen.',
  },
  {
    id: 'avalanche',
    question: 'Wat gebeurt er met de hash als je één enkel teken in de invoer aanpast?',
    options: [
      'Alleen het laatste teken van de hash verandert',
      'De hele hash verandert compleet',
      'De hash blijft hetzelfde',
    ],
    correctIndex: 1,
    explanation: 'Door het lawine-effect levert zelfs de kleinste wijziging een totaal andere vingerafdruk op.',
  },
  {
    id: 'passwords',
    question: 'Waarom slaan websites alleen de hash van je wachtwoord op?',
    options: [
      'Zodat het wachtwoord niet direct leesbaar is als de database wordt gestolen',
      'Omdat wachtwoorden anders niet werken',
      'Zodat iedereen jouw wachtwoord kan opvragen',
    ],
    correctIndex: 0,
    explanation: 'Bij het inloggen wordt de nieuwe invoer opnieuw gehasht en vergeleken met de opgeslagen hash.',
  },
];

export function HashingQuizMode({ onGoToStory }: { onGoToStory: () => void }) {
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
            ? 'Alle vragen goed. Je beheerst het concept van hashing en digitale vingerafdrukken.'
            : 'Goede poging. Bekijk de uitleg nog eens om de laatste details op te frissen.'}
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
          <ModuleIconSvg id="hashing" size={44} />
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
