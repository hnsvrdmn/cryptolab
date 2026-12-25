import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  FileCheck2,
  FlaskConical,
  KeyRound,
  RotateCcw,
} from 'lucide-react';
import { StepProgress } from '../../components/ui/StepProgress';
import { HashMachineStageSvg } from './HashMachineStageSvg';
import { countHashDifferences, simpleHashHex } from './hashHelper';

interface HashingStoryModeProps {
  onGoToNumbers: () => void;
  onGoToSandbox: () => void;
}

const STEPS = [
  { label: 'Vaste lengte' },
  { label: 'Eénrichtingsverkeer' },
  { label: 'Lawine-effect' },
  { label: 'Wachtwoorden' },
  { label: 'Bestandscheck' },
];

const SHORT_SAMPLE = 'Hoi';
const LONG_SAMPLE = 'Dit is een veel langere zin met veel meer woorden';

export function HashingStoryMode({ onGoToNumbers, onGoToSandbox }: HashingStoryModeProps) {
  const [step, setStep] = useState(0);
  const [useLong, setUseLong] = useState(false);

  const goTo = (index: number) => setStep(Math.max(0, Math.min(STEPS.length - 1, index)));

  const katHash = simpleHashHex('Kat');
  const kasHash = simpleHashHex('Kas');
  const katKasDiff = countHashDifferences(katHash, kasHash);

  return (
    <div className="space-y-4">
      <StepProgress steps={STEPS} currentStep={step} onSelectStep={goTo} />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {step === 0 && (
          <HashMachineStageSvg input={useLong ? LONG_SAMPLE : SHORT_SAMPLE} labelA="INVOER" />
        )}
        {step === 1 && (
          <HashMachineStageSvg input="Appel + Banaan" showOneWay labelA="INVOER" />
        )}
        {step === 2 && (
          <HashMachineStageSvg input="Kat" compareInput="Kas" labelA="ORIGINEEL" labelB="1 LETTER ANDERS" />
        )}
        {step === 3 && (
          <div className="stage-dot-grid p-5 sm:p-6">
            <div className="max-w-xl mx-auto rounded-xl border border-slate-200 bg-white overflow-hidden">
              <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                <span>Gebruiker</span>
                <span>Wachtwoord</span>
                <span>In database</span>
              </div>
              {[
                { name: 'Sam', hash: simpleHashHex('Zomer2026!') },
                { name: 'Noor', hash: simpleHashHex('Fiets#99') },
              ].map((row) => (
                <div
                  key={row.name}
                  className="grid grid-cols-3 items-center px-4 py-3 border-b last:border-b-0 border-slate-100 text-sm"
                >
                  <span className="font-semibold text-slate-900">{row.name}</span>
                  <span className="text-slate-400 text-xs">Niet bewaard</span>
                  <span className="font-mono font-semibold text-emerald-700">{row.hash}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        {step === 4 && (
          <HashMachineStageSvg
            input="App-v1.0.zip"
            compareInput="App-v1.0.zip (aangepast)"
            labelA="ORIGINEEL"
            labelB="VERVALST"
          />
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-200 p-5 sm:p-6 space-y-4"
          >
            {step === 0 && (
              <>
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    1. Altijd dezelfde vaste lengte
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Een <strong>hash</strong> is een digitale vingerafdruk. Of je nu één woord of
                    een heel boek invoert: de uitkomst is altijd precies even lang (in ons voorbeeld
                    8 tekens).
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setUseLong(false)}
                    className={`h-10 px-4 rounded-xl text-sm font-semibold border cursor-pointer ${
                      !useLong
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Korte tekst ({SHORT_SAMPLE.length} tekens)
                  </button>
                  <button
                    type="button"
                    onClick={() => setUseLong(true)}
                    className={`h-10 px-4 rounded-xl text-sm font-semibold border cursor-pointer ${
                      useLong
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    Lange zin ({LONG_SAMPLE.length} tekens)
                  </button>
                </div>
              </>
            )}

            {step === 1 && (
              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  2. Eénrichtingsverkeer (geen sleutel)
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Hashing is geen versleuteling: er is geen sleutel om het terug te draaien. Net als
                  bij een smoothie kun je van fruit makkelijk een smoothie maken, maar nooit van de
                  smoothie weer losse stukken fruit.
                </p>
              </div>
            )}

            {step === 2 && (
              <>
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    3. Het lawine-effect
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Verander je maar één letter (<strong>Kat</strong> → <strong>Kas</strong>), dan
                    verandert de hele vingerafdruk. Hier zijn{' '}
                    <strong className="font-mono">{katKasDiff} van de 8</strong> tekens totaal
                    anders.
                  </p>
                </div>
              </>
            )}

            {step === 3 && (
              <div className="space-y-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  4. Wachtwoorden veilig opslaan
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Goede websites bewaren nooit jouw echte wachtwoord, maar alleen de hash. Als je
                  inlogt, hasht de website wat je intypt en kijkt of de twee vingerafdrukken gelijk
                  zijn.
                </p>
                <div className="inline-flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs text-slate-600">
                  <KeyRound className="w-3.5 h-3.5 text-slate-500" />
                  Zelfs bij een datalek zijn de echte wachtwoorden niet direct leesbaar.
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    5. Controleren of iets echt is
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Met een hash zie je meteen of een bestand of bericht stiekem is aangepast. Dat
                    is ook precies de basis voor de laatste module: <strong>Digitale handtekeningen</strong>.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={onGoToNumbers}
                    className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>Bekijk hoe je het berekent</span>
                  </button>
                  <button
                    type="button"
                    onClick={onGoToSandbox}
                    className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold cursor-pointer"
                  >
                    <FlaskConical className="w-4 h-4" />
                    <span>Zelf testen</span>
                  </button>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-slate-100 gap-3">
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 0}
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Vorige</span>
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goTo(step + 1)}
                  className="inline-flex items-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 cursor-pointer"
                >
                  <span>Volgende</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goTo(0)}
                  className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Opnieuw</span>
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle note about real algorithms */}
      <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 flex items-center gap-2.5 text-xs text-slate-600">
        <FileCheck2 className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          In het echt gebruiken computers vaak <strong>SHA-256</strong>: dat levert altijd een
          vingerafdruk van 64 hex-tekens op.
        </span>
      </div>
    </div>
  );
}
