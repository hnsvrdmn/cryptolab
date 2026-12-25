import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, KeyRound, Lock, Play, RotateCcw, ShieldCheck } from 'lucide-react';
import { StepProgress } from '../../components/ui/StepProgress';
import { ClockMathSvg, type ClockTone } from './ClockMathSvg';
import {
  FRIENDLY_RSA_NUMBERS,
  TOY_RSA,
  WRONG_RSA_KEY,
  getModularPowerSteps,
  toyEncrypt,
} from './cryptoHelper';

interface NumbersModeProps {
  onGoToSandbox: () => void;
  onGoToQuiz: () => void;
}

const NUMBER_STEPS = [
  { label: 'Klokrekenen' },
  { label: 'Sleutels maken' },
  { label: 'Versleutelen' },
  { label: 'Ontsleutelen' },
  { label: 'Echte wereld' },
];

export function NumbersMode({ onGoToSandbox, onGoToQuiz }: NumbersModeProps) {
  const [step, setStep] = useState(0);

  // Step 1: Clock demo state
  const [clockTotal, setClockTotal] = useState(28);
  const [lastAdd, setLastAdd] = useState<number | null>(null);

  // Step 3 & 4: Selected secret number
  const [secretNum, setSecretNum] = useState<number>(4);

  // Step 3: Encrypt animation
  const encryptSteps = getModularPowerSteps(secretNum, TOY_RSA.e, TOY_RSA.n);
  const cipherNum = toyEncrypt(secretNum);
  const [encIndex, setEncIndex] = useState<number>(0); // 0 = not started, 1..3 = steps shown

  // Step 4: Decrypt animation (right key 7 vs wrong key 5)
  const [decryptKey, setDecryptKey] = useState<'private' | 'wrong'>('private');
  const activeDecryptExp = decryptKey === 'private' ? TOY_RSA.d : WRONG_RSA_KEY;
  const decryptSteps = getModularPowerSteps(cipherNum, activeDecryptExp, TOY_RSA.n);
  const [decIndex, setDecIndex] = useState<number>(0);

  const timersRef = useRef<number[]>([]);
  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    clearTimers();
    setEncIndex(0);
    setDecIndex(0);
  }, [step, secretNum]);

  const goTo = (index: number) => {
    setStep(Math.max(0, Math.min(NUMBER_STEPS.length - 1, index)));
  };

  const handleClockAdd = (amount: number) => {
    setLastAdd(amount);
    setClockTotal((prev) => prev + amount);
  };

  const handleClockReset = () => {
    setLastAdd(null);
    setClockTotal(28);
  };

  const runEncryptAnimation = () => {
    clearTimers();
    setEncIndex(1);
    for (let k = 2; k <= encryptSteps.length; k += 1) {
      timersRef.current.push(
        window.setTimeout(() => {
          setEncIndex(k);
        }, (k - 1) * 750),
      );
    }
  };

  const runDecryptAnimation = (mode: 'private' | 'wrong') => {
    clearTimers();
    setDecryptKey(mode);
    const totalSteps = mode === 'private' ? TOY_RSA.d : WRONG_RSA_KEY;
    setDecIndex(1);
    for (let k = 2; k <= totalSteps; k += 1) {
      timersRef.current.push(
        window.setTimeout(() => {
          setDecIndex(k);
        }, (k - 1) * 520),
      );
    }
  };

  const clockMod = clockTotal % TOY_RSA.n;
  const encCurrentVal = encIndex > 0 ? encryptSteps[encIndex - 1].remainder : secretNum;
  const encPrevVal = encIndex > 1 ? encryptSteps[encIndex - 2].remainder : secretNum;
  const encTone: ClockTone = encIndex === encryptSteps.length ? 'emerald' : 'neutral';

  const decCurrentVal = decIndex > 0 ? decryptSteps[decIndex - 1].remainder : cipherNum;
  const decPrevVal = decIndex > 1 ? decryptSteps[decIndex - 2].remainder : cipherNum;
  const decFinished = decIndex === decryptSteps.length;
  const decTone: ClockTone = !decFinished
    ? 'neutral'
    : decryptKey === 'private'
      ? 'emerald'
      : 'rose';

  return (
    <div className="space-y-4">
      <StepProgress steps={NUMBER_STEPS} currentStep={step} onSelectStep={goTo} />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {/* Visual stage area */}
        <div className="stage-dot-grid border-b border-slate-200 p-5 sm:p-7 flex flex-col items-center justify-center min-h-[270px]">
          {step === 0 && (
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
              <ClockMathSvg
                modulus={TOY_RSA.n}
                currentValue={clockMod}
                startValue={lastAdd !== null ? (clockTotal - lastAdd) % TOY_RSA.n : undefined}
                tone="neutral"
                centerLabel={String(clockMod)}
                centerSublabel={`rest bij ${TOY_RSA.n}`}
                size={224}
              />
              <div className="space-y-3 text-center sm:text-left max-w-xs">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Laatste sprong
                </div>
                <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 font-mono text-sm text-slate-800 shadow-xs">
                  {lastAdd !== null ? (
                    <>
                      <span>
                        {(clockTotal - lastAdd) % TOY_RSA.n} + {lastAdd} ={' '}
                        {((clockTotal - lastAdd) % TOY_RSA.n) + lastAdd}
                      </span>
                      <div className="text-emerald-700 font-semibold mt-1">
                        → {clockMod} op klok {TOY_RSA.n}
                      </div>
                    </>
                  ) : (
                    <span>Start op positie {clockMod}</span>
                  )}
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <button
                    type="button"
                    onClick={() => handleClockAdd(5)}
                    className="h-10 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    +5
                  </button>
                  <button
                    type="button"
                    onClick={() => handleClockAdd(10)}
                    className="h-10 px-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    +10
                  </button>
                  <button
                    type="button"
                    onClick={handleClockReset}
                    aria-label="Reset klok"
                    className="h-10 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 text-sm font-medium transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 1 && (
            <svg
              viewBox="0 0 640 220"
              className="w-full max-w-[600px] h-auto block select-none"
              role="img"
              aria-label="Schema van het aanmaken van het sleutelpaar met p=3 en q=11"
            >
              {/* Secret prime inputs */}
              <rect x="20" y="72" width="144" height="76" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.6" />
              <text x="92" y="96" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B" fontFamily="Inter, system-ui, sans-serif">
                GEHEIME GETALLEN
              </text>
              <text x="92" y="125" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0F172A" fontFamily="JetBrains Mono, monospace">
                3 × 11
              </text>

              {/* Connector */}
              <path d="M164 110 H232" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 5" />
              <path d="M226 105 L234 110 L226 115" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              {/* Clock size n=33 */}
              <rect x="236" y="72" width="150" height="76" rx="14" fill="#0F172A" />
              <text x="311" y="96" textAnchor="middle" fontSize="10" fontWeight="600" fill="#94A3B8" fontFamily="Inter, system-ui, sans-serif">
                KLOKGROOTTE
              </text>
              <text x="311" y="125" textAnchor="middle" fontSize="24" fontWeight="700" fill="#FFFFFF" fontFamily="JetBrains Mono, monospace">
                n = 33
              </text>

              {/* Split connectors */}
              <path d="M386 110 H418 V62 H446" fill="none" stroke="#059669" strokeWidth="2" />
              <path d="M440 57 L448 62 L440 67" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M386 110 H418 V158 H446" fill="none" stroke="#D97706" strokeWidth="2" />
              <path d="M440 153 L448 158 L440 163" fill="none" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

              {/* Public key */}
              <rect x="450" y="26" width="170" height="72" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
              <text x="535" y="50" textAnchor="middle" fontSize="10" fontWeight="600" fill="#047857" fontFamily="Inter, system-ui, sans-serif">
                PUBLIEKE SLEUTEL
              </text>
              <text x="535" y="76" textAnchor="middle" fontSize="20" fontWeight="700" fill="#065F46" fontFamily="JetBrains Mono, monospace">
                3 (op slot)
              </text>

              {/* Private key */}
              <rect x="450" y="122" width="170" height="72" rx="14" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
              <text x="535" y="146" textAnchor="middle" fontSize="10" fontWeight="600" fill="#B45309" fontFamily="Inter, system-ui, sans-serif">
                PRIVÉSLEUTEL
              </text>
              <text x="535" y="172" textAnchor="middle" fontSize="20" fontWeight="700" fill="#92400E" fontFamily="JetBrains Mono, monospace">
                7 (openen)
              </text>
            </svg>
          )}

          {step === 2 && (
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 w-full max-w-2xl">
              <ClockMathSvg
                modulus={TOY_RSA.n}
                currentValue={encCurrentVal}
                startValue={encIndex > 0 ? encPrevVal : undefined}
                tone={encTone}
                centerLabel={String(encCurrentVal)}
                centerSublabel={encIndex === 0 ? 'startgetal' : `stap ${encIndex} / ${TOY_RSA.e}`}
                size={224}
              />
              <div className="flex-1 w-full space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Berekening ({secretNum}^{TOY_RSA.e} mod {TOY_RSA.n})
                </div>
                {encryptSteps.map((s) => {
                  const visible = encIndex >= s.step;
                  const active = encIndex === s.step;
                  return (
                    <div
                      key={s.step}
                      className={`rounded-xl border px-3.5 py-2.5 font-mono text-xs sm:text-sm transition-all ${
                        active
                          ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                          : visible
                            ? 'bg-white border-slate-200 text-slate-700'
                            : 'bg-slate-100/70 border-dashed border-slate-200 text-slate-400'
                      }`}
                    >
                      {s.step === 1
                        ? `Stap 1: begin op ${s.base}`
                        : `Stap ${s.step}: ${s.prev} × ${s.base} = ${s.product} → rest ${s.remainder}`}
                    </div>
                  );
                })}
                {encIndex === encryptSteps.length && (
                  <div className="rounded-xl bg-slate-900 text-white px-4 py-2.5 text-sm font-medium">
                    Geheim getal <strong className="font-mono">{secretNum}</strong> wordt verzonden
                    als <strong className="font-mono text-emerald-300">{cipherNum}</strong>.
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10 w-full max-w-2xl">
              <ClockMathSvg
                modulus={TOY_RSA.n}
                currentValue={decCurrentVal}
                startValue={decIndex > 0 ? decPrevVal : undefined}
                targetValue={secretNum}
                tone={decTone}
                centerLabel={String(decCurrentVal)}
                centerSublabel={
                  decIndex === 0 ? 'ontvangen code' : `stap ${decIndex} / ${activeDecryptExp}`
                }
                size={224}
              />
              <div className="flex-1 w-full space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Start op {cipherNum} · sleutel {activeDecryptExp} (doel: {secretNum})
                </div>
                <div className="grid grid-cols-1 gap-1.5 max-h-[190px] overflow-y-auto pr-1">
                  {decryptSteps.map((s) => {
                    const visible = decIndex >= s.step;
                    const active = decIndex === s.step;
                    return (
                      <div
                        key={`${decryptKey}-${s.step}`}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                          active
                            ? decryptKey === 'private'
                              ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-semibold'
                              : 'bg-rose-50 border-rose-400 text-rose-950 font-semibold'
                            : visible
                              ? 'bg-white border-slate-200 text-slate-700'
                              : 'bg-slate-100/70 border-dashed border-slate-200 text-slate-400'
                        }`}
                      >
                        {s.step === 1
                          ? `1: begin op ${s.base}`
                          : `${s.step}: ${s.prev} × ${s.base} = ${s.product} → ${s.remainder}`}
                      </div>
                    );
                  })}
                </div>
                {decFinished && (
                  <div
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium border ${
                      decryptKey === 'private'
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                        : 'bg-rose-50 border-rose-300 text-rose-900'
                    }`}
                  >
                    {decryptKey === 'private' ? (
                      <>
                        Exact terug bij <strong className="font-mono">{secretNum}</strong>. De
                        privésleutel werkt.
                      </>
                    ) : (
                      <>
                        Uitkomst is <strong className="font-mono">{decCurrentVal}</strong> in plaats
                        van <strong className="font-mono">{secretNum}</strong>. Verkeerde sleutel.
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl">
              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  <Lock className="w-3.5 h-3.5" />
                  Makkelijk vooruit
                </div>
                <div className="font-mono text-sm bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900">
                  3 × 11 = 33
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Twee grote priemgetallen vermenigvuldigen kost een computer minder dan een
                  milliseconde.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700">
                  <KeyRound className="w-3.5 h-3.5" />
                  Bijna onmogelijk terug
                </div>
                <div className="font-mono text-sm bg-slate-900 rounded-lg px-3 py-2 text-slate-100">
                  ? × ? = 600 cijfers
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Zonder de geheime getallen duurt het terugzoeken met supercomputers miljoenen
                  jaren.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Unified explanation & controls footer */}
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
                  1. Klokrekenen: de basis
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Computers rekenen bij cryptografie niet door naar oneindig, maar op een klok met
                  een vast aantal vakjes. Op een klok van <strong>33</strong> (vakjes 0 t/m 32) tel
                  je na 32 gewoon weer verder bij 0. Klik op <strong>+5</strong> of{' '}
                  <strong>+10</strong> om dat te zien.
                </p>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  2. Twee sleutels uit één sommetje
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Noor kiest twee geheime priemgetallen (<strong>3</strong> en <strong>11</strong>)
                  en vermenigvuldigt ze: dat geeft klokgrootte <strong>33</strong>. Met een vaste
                  rekentruc rollen daaruit twee verschillende sleutels: <strong>3</strong> (mag
                  iedereen zien, om te versleutelen) en <strong>7</strong> (blijft geheim, om weer
                  te openen).
                </p>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    3. Versleutelen met publieke sleutel 3
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Kies een geheim getal en vermenigvuldig het <strong>3 keer</strong> met zichzelf
                    op klok 33. Alleen de uitkomst wordt verstuurd.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {FRIENDLY_RSA_NUMBERS.map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setSecretNum(num)}
                      className={`min-w-[40px] h-10 px-2 rounded-lg font-mono text-sm font-semibold border transition-colors cursor-pointer ${
                        secretNum === num
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={runEncryptAnimation}
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Play className="w-4 h-4" />
                    <span>Versleutel {secretNum} met sleutel 3</span>
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    4. Ontsleutelen: goede vs. verkeerde sleutel
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Onderweg ziet iedereen alleen <strong className="font-mono">{cipherNum}</strong>.
                    Vergelijk wat er gebeurt met Noors privésleutel (<strong>7</strong>) en met een
                    gegokte sleutel (<strong>5</strong>).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => runDecryptAnimation('private')}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Open met privésleutel 7</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => runDecryptAnimation('wrong')}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white hover:bg-rose-50 border border-rose-300 text-rose-800 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Probeer verkeerde sleutel 5</span>
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    5. Waarom is dit in het echt veilig?
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Klok <strong>33</strong> kun je zo uit je hoofd oplossen, omdat 3 × 11 makkelijk
                    te raden is. Daarom gebruiken echte websites een klok van ongeveer{' '}
                    <strong>600 cijfers</strong>. Hetzelfde principe als ons voorbeeld, maar veel
                    groter.
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex items-start gap-2.5 text-sm text-slate-700">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                  <span>
                    Het hangslot-verhaal en de klokrekening zijn precies hetzelfde idee: één
                    openbare sleutel om te sluiten en één geheime sleutel om te openen.
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={onGoToSandbox}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Zelf testen in het netwerk</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onGoToQuiz}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Naar de quiz</span>
                  </button>
                </div>
              </div>
            )}

            {/* Navigation footer */}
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

              {step < NUMBER_STEPS.length - 1 ? (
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
