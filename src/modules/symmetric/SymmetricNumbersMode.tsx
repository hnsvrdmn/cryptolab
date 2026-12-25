import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { StepProgress } from '../../components/ui/StepProgress';
import { AlphabetWheelSvg } from './AlphabetWheelSvg';
import { ALPHABET, caesarShift, letterToNumber, symmetricDecrypt } from './symmetricHelper';

interface SymmetricNumbersModeProps {
  onGoToSandbox: () => void;
  onGoToQuiz: () => void;
}

const STEPS = [
  { label: 'Letters = cijfers' },
  { label: 'Versleutelen (+k)' },
  { label: 'Ontsleutelen (-k)' },
  { label: 'In het echt (AES)' },
];

export function SymmetricNumbersMode({ onGoToSandbox, onGoToQuiz }: SymmetricNumbersModeProps) {
  const [step, setStep] = useState(0);
  const [pickedLetterIdx, setPickedLetterIdx] = useState(7); // H
  const [shiftKey, setShiftKey] = useState(7);
  const [word, setWord] = useState('HALLO');
  const [activeCharIdx, setActiveCharIdx] = useState(0);
  const [showShiftResult, setShowShiftResult] = useState(false);
  const [decryptMode, setDecryptMode] = useState<'right' | 'wrong'>('right');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    clearTimers();
    setActiveCharIdx(0);
    setShowShiftResult(false);
  }, [step, word, shiftKey]);

  const cleanWord = (word.toUpperCase().replace(/[^A-Z]/g, '') || 'HALLO').slice(0, 8);
  const cipherWord = caesarShift(cleanWord, shiftKey);
  const wrongKey = shiftKey === 4 ? 9 : 4;
  const decKey = decryptMode === 'right' ? shiftKey : wrongKey;
  const decryptResult = symmetricDecrypt(cipherWord, decKey, shiftKey);

  const encCurrentChar = cleanWord[activeCharIdx] ?? 'H';
  const encStartIndex = (letterToNumber(encCurrentChar) ?? 1) - 1;

  const decCurrentChar = cipherWord[activeCharIdx] ?? 'O';
  const decStartIndex = (letterToNumber(decCurrentChar) ?? 1) - 1;

  const animateLetters = (mode: 'encrypt' | 'decrypt-right' | 'decrypt-wrong') => {
    clearTimers();
    if (mode === 'decrypt-right') setDecryptMode('right');
    if (mode === 'decrypt-wrong') setDecryptMode('wrong');
    setActiveCharIdx(0);
    setShowShiftResult(true);

    for (let i = 1; i < cleanWord.length; i += 1) {
      timersRef.current.push(window.setTimeout(() => setActiveCharIdx(i), i * 620));
    }
  };

  const goTo = (index: number) => {
    setStep(Math.max(0, Math.min(STEPS.length - 1, index)));
  };

  return (
    <div className="space-y-4">
      <StepProgress steps={STEPS} currentStep={step} onSelectStep={goTo} />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {/* Visual stage */}
        <div className="stage-dot-grid border-b border-slate-200 p-5 sm:p-7 flex flex-col items-center justify-center min-h-[268px]">
          {step === 0 && (
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 w-full max-w-2xl">
              <AlphabetWheelSvg
                startIndex={pickedLetterIdx}
                tone="sky"
                size={224}
              />
              <div className="flex-1 space-y-3 w-full">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Klik een letter aan
                </div>
                <div className="grid grid-cols-7 sm:grid-cols-9 gap-1.5">
                  {ALPHABET.map((l, idx) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => setPickedLetterIdx(idx)}
                      className={`h-8 rounded-md font-mono text-xs font-semibold border transition-colors cursor-pointer ${
                        pickedLetterIdx === idx
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <div className="rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-sm text-slate-700 font-mono">
                  {ALPHABET[pickedLetterIdx]} = nummer <strong>{pickedLetterIdx + 1}</strong>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 w-full max-w-2xl">
              <AlphabetWheelSvg
                startIndex={encStartIndex}
                shift={shiftKey}
                showResult={showShiftResult}
                tone="emerald"
                size={224}
              />
              <div className="flex-1 space-y-3 w-full">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Letter voor letter (+{shiftKey})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cleanWord.split('').map((ch, idx) => {
                    const out = cipherWord[idx];
                    const active = activeCharIdx === idx && showShiftResult;
                    return (
                      <button
                        key={`${ch}-${idx}`}
                        type="button"
                        onClick={() => {
                          clearTimers();
                          setActiveCharIdx(idx);
                          setShowShiftResult(true);
                        }}
                        className={`rounded-lg border px-2.5 py-2 font-mono text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div>{ch}</div>
                        <div className="text-[10px] text-emerald-700 mt-0.5">→ {out}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="rounded-xl bg-slate-900 text-white px-4 py-2.5 font-mono text-sm">
                  {cleanWord} <span className="text-slate-400">(+{shiftKey})</span> →{' '}
                  <span className="text-emerald-300 font-semibold">{cipherWord}</span>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-8 w-full max-w-2xl">
              <AlphabetWheelSvg
                startIndex={decStartIndex}
                shift={-decKey}
                showResult={showShiftResult}
                tone={decryptMode === 'right' ? 'emerald' : 'rose'}
                size={224}
              />
              <div className="flex-1 space-y-3 w-full">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Ontsleutelen met -{decKey}
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3.5 font-mono text-sm space-y-1.5">
                  <div className="text-slate-500 text-xs">Ontvangen code: {cipherWord}</div>
                  <div
                    className={`font-semibold text-base ${
                      decryptMode === 'right' ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    → {decryptResult.text}
                  </div>
                </div>
                {showShiftResult && (
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                      decryptMode === 'right'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    {decryptMode === 'right'
                      ? `Klopt precies: −${shiftKey} zet elke letter terug naar ${cleanWord}.`
                      : `Verkeerde sleutel (−${wrongKey}): de letters komen verkeerd uit.`}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                  Ons voorbeeld (Caesar)
                </div>
                <div className="font-mono text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900">
                  1 sleutelgetal (1–25)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Makkelijk met de hand te volgen, maar een computer raadt alle 25 opties in een
                  milliseconde.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  Echte apps (AES-256)
                </div>
                <div className="font-mono text-sm bg-slate-900 rounded-lg px-3 py-2 text-emerald-300">
                  256 bits · vele rondes
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Hetzelfde principe (één gedeelde sleutel), maar dan met miljarden miljarden
                  combinaties en razendsnel voor video&apos;s en bestanden.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom explanation & controls */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="p-5 sm:p-6 space-y-4"
          >
            {step === 0 && (
              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  1. Elke letter is een getal
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Voor een computer is elke letter gewoon een nummer (A = 1, B = 2, ..., Z = 26).
                  Op een wiel met 26 vakjes ga je na Z gewoon weer verder bij A.
                </p>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    2. Versleutelen door op te tellen
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Kies een woord en een sleutelgetal. Elke letter schuift precies dat aantal
                    vakjes vooruit.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    maxLength={8}
                    value={word}
                    onChange={(e) => setWord(e.target.value.toUpperCase())}
                    placeholder="Kort woord (A-Z)"
                    aria-label="Woord om te versleutelen"
                    className="h-10 rounded-xl border border-slate-300 px-3.5 text-sm font-mono font-semibold text-slate-900"
                  />
                  <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
                    <span className="shrink-0 font-mono text-xs font-semibold">
                      Sleutel: +{shiftKey}
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={25}
                      value={shiftKey}
                      onChange={(e) => setShiftKey(Number(e.target.value))}
                      className="w-full accent-slate-900 cursor-pointer"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => animateLetters('encrypt')}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Play className="w-4 h-4" />
                  <span>Versleutel stap voor stap</span>
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    3. Ontsleutelen door af te trekken
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Noor gebruikt precies hetzelfde sleutelgetal, maar dan de andere kant op (−
                    {shiftKey}). Vergelijk dat met een verkeerde sleutel (−{wrongKey}).
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => animateLetters('decrypt-right')}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Open met juiste sleutel (−{shiftKey})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => animateLetters('decrypt-wrong')}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white hover:bg-rose-50 border border-rose-300 text-rose-800 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Probeer verkeerde sleutel (−{wrongKey})</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    4. Van simpel wiel naar echte beveiliging
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Symmetrische versleuteling zoals AES is zo snel dat je smartphone er hele
                    video&apos;s en schijven live mee kan versleutelen.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5 text-sm text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>
                    Enige uitdaging blijft: hoe krijgen twee computers diezelfde geheime sleutel
                    veilig aan elkaar? Dat lost de volgende module <strong>Hybride encryptie</strong>{' '}
                    op.
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={onGoToSandbox}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Zelf testen</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onGoToQuiz}
                    className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Naar de quiz
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 gap-3">
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Vorige</span>
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goTo(step + 1)}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span>Volgende</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goTo(0)}
                  className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Opnieuw</span>
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
