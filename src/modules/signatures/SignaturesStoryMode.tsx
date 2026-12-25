import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  FlaskConical,
  KeyRound,
  PenTool,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { StepProgress } from '../../components/ui/StepProgress';
import { SignatureStageSvg, type SignatureStageState } from './SignatureStageSvg';
import { checkSignedMessage, miniHash33, signHash } from './signatureHelper';

interface SignaturesStoryModeProps {
  onGoToNumbers: () => void;
  onGoToSandbox: () => void;
}

const ORIGINAL_MSG = 'Betaal 50 euro';
const TAMPERED_MSG = 'Betaal 500 euro';

const STEPS = [
  { label: 'Het probleem' },
  { label: 'Hash maken' },
  { label: 'Ondertekenen' },
  { label: 'Versturen' },
  { label: 'Controleren' },
  { label: 'Vervalsing' },
];

export function SignaturesStoryMode({ onGoToNumbers, onGoToSandbox }: SignaturesStoryModeProps) {
  const [step, setStep] = useState(0);
  const [actionDone, setActionDone] = useState(false);

  const hashOriginal = miniHash33(ORIGINAL_MSG);
  const sig = signHash(hashOriginal);
  const tamperedCheck = checkSignedMessage(TAMPERED_MSG, sig);

  useEffect(() => {
    setActionDone(false);
  }, [step]);

  const goTo = (index: number) => setStep(Math.max(0, Math.min(STEPS.length - 1, index)));

  const getStageState = (): SignatureStageState => {
    switch (step) {
      case 0:
        return {
          samStatus: 'active',
          noorStatus: 'warning',
          interceptorStatus: 'warning',
          statusLabel: 'Zonder handtekening kan iedereen een bericht aanpassen',
          statusTone: 'amber',
          showSamVault: false,
          showNoorPublicKey: false,
          packetPosition: 'interceptor',
          messageText: TAMPERED_MSG,
          messageTampered: true,
          interceptorNote: 'Veranderde "50" in "500" zonder dat Noor het merkt',
        };
      case 1:
        return {
          samStatus: 'active',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? `Hash van bericht: ${hashOriginal}`
            : 'Stap 1: Sam berekent de vingerafdruk (hash)',
          statusTone: actionDone ? 'emerald' : 'neutral',
          showSamVault: true,
          showNoorPublicKey: true,
          packetPosition: 'sam',
          messageText: ORIGINAL_MSG,
        };
      case 2:
        return {
          samStatus: actionDone ? 'success' : 'active',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? `Ondertekend met privésleutel 7 → sig ${sig}`
            : 'Stap 2: Sam tekent de hash met zijn privésleutel',
          statusTone: actionDone ? 'emerald' : 'neutral',
          showSamVault: true,
          showNoorPublicKey: true,
          keyRotatingSam: actionDone,
          packetPosition: 'sam',
          messageText: ORIGINAL_MSG,
          signatureValue: actionDone ? sig : undefined,
        };
      case 3:
        return {
          samStatus: 'idle',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: 'Stap 3: Bericht en handtekening reizen samen naar Noor',
          statusTone: 'neutral',
          showSamVault: true,
          showNoorPublicKey: true,
          packetPosition: actionDone ? 'noor' : 'interceptor',
          messageText: ORIGINAL_MSG,
          signatureValue: sig,
          interceptorNote: 'Kan het wel lezen, maar kan geen geldige handtekening namaken',
        };
      case 4:
        return {
          samStatus: 'success',
          noorStatus: actionDone ? 'success' : 'active',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? `Geldig! Hash (${hashOriginal}) = uit handtekening (${hashOriginal})`
            : 'Stap 4: Noor controleert met Sams publieke sleutel (3)',
          statusTone: actionDone ? 'emerald' : 'neutral',
          showSamVault: true,
          showNoorPublicKey: true,
          packetPosition: 'noor',
          messageText: ORIGINAL_MSG,
          signatureValue: sig,
          showVerificationResult: actionDone ? 'valid' : undefined,
        };
      case 5:
      default:
        return {
          samStatus: 'idle',
          noorStatus: actionDone ? 'danger' : 'warning',
          interceptorStatus: actionDone ? 'danger' : 'warning',
          statusLabel: actionDone
            ? `Vervalsing ontdekt! (${tamperedCheck.computedHash} ≠ ${tamperedCheck.signatureHash})`
            : 'Wat als de meelezer "50" in "500" verandert?',
          statusTone: actionDone ? 'rose' : 'amber',
          showSamVault: true,
          showNoorPublicKey: true,
          packetPosition: actionDone ? 'noor' : 'interceptor',
          messageText: actionDone ? TAMPERED_MSG : ORIGINAL_MSG,
          messageTampered: actionDone,
          signatureValue: sig,
          showVerificationResult: actionDone ? 'invalid' : undefined,
          interceptorNote: actionDone ? 'Nieuwe hash past niet bij Sams handtekening' : 'Probeert het bedrag te veranderen',
        };
    }
  };

  const content = [
    {
      title: '1. Het probleem: is dit bericht echt?',
      body: 'Versleuteling houdt een bericht geheim, maar hoe weet Noor zeker dat een bericht echt van Sam komt en niet onderweg is veranderd?',
      actionLabel: '',
      doneText: '',
      icon: ShieldAlert,
    },
    {
      title: '2. Eerst een korte vingerafdruk (hash)',
      body: `Sam maakt eerst een hash van "${ORIGINAL_MSG}". Dat geeft een kort getal op de klok van 33.`,
      actionLabel: 'Bereken hash',
      doneText: `De hash van "${ORIGINAL_MSG}" is ${hashOriginal}. Verandert er straks ook maar één cijfer, dan verandert de hash mee.`,
      icon: KeyRound,
    },
    {
      title: '3. Ondertekenen met Sams privésleutel',
      body: 'Nu doet Sam iets precies omgekeerds van versleutelen: hij zet de hash op slot met zijn eigen geheime privésleutel (d = 7).',
      actionLabel: 'Onderteken met privésleutel',
      doneText: `Alleen Sam heeft privésleutel 7, dus alleen Sam kan deze geldige handtekening (${sig}) maken.`,
      icon: PenTool,
    },
    {
      title: '4. Bericht + handtekening samen versturen',
      body: 'De tekst gaat gewoon leesbaar mee — met de digitale handtekening als zegel eraan vast.',
      actionLabel: 'Stuur door naar Noor',
      doneText: 'Aangekomen bij Noor. Nu kan iedereen met Sams publieke sleutel controleren of het echt is.',
      icon: ArrowRight,
    },
    {
      title: '5. Noor controleert met Sams publieke sleutel',
      body: 'Noor doet twee dingen: (1) ze berekent zelf de hash van het ontvangen bericht, en (2) ze leest de hash uit de handtekening met Sams publieke sleutel (3).',
      actionLabel: 'Controleer handtekening',
      doneText: `Beide geven precies ${hashOriginal}. Het bericht komt dus zeker van Sam en is niet gewijzigd.`,
      icon: CheckCircle2,
    },
    {
      title: '6. Wat als de meelezer iets verandert?',
      body: 'Test wat er gebeurt als de meelezer onderweg "50" verandert in "500".',
      actionLabel: 'Verander 50 in 500 onderweg',
      doneText: `Vervalsing direct ontdekt! Noor berekent hash ${tamperedCheck.computedHash}, maar in Sams handtekening staat ${tamperedCheck.signatureHash}.`,
      icon: ShieldAlert,
    },
  ][step];

  const ActionIcon = content.icon;

  return (
    <div className="space-y-4">
      <StepProgress steps={STEPS} currentStep={step} onSelectStep={goTo} />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <SignatureStageSvg state={getStageState()} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="border-t border-slate-200 p-5 sm:p-6 space-y-4"
          >
            <div className="space-y-1.5">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{content.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{content.body}</p>
            </div>

            {content.actionLabel && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActionDone(true)}
                    className={`inline-flex items-center gap-2 h-10 px-5 rounded-xl text-sm font-semibold text-white cursor-pointer ${
                      step === 5 && actionDone
                        ? 'bg-rose-700 hover:bg-rose-800'
                        : actionDone
                          ? 'bg-emerald-700 hover:bg-emerald-800'
                          : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    <ActionIcon className="w-4 h-4" />
                    <span>{actionDone ? 'Nogmaals tonen' : content.actionLabel}</span>
                  </button>
                  {actionDone && (
                    <button
                      type="button"
                      onClick={() => setActionDone(false)}
                      className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {actionDone && (
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                      step === 5
                        ? 'bg-rose-50 border-rose-200 text-rose-900'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    {content.doneText}
                  </div>
                )}
              </div>
            )}

            {step === 5 && actionDone && (
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onGoToNumbers}
                  className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Bekijk met cijfers</span>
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
    </div>
  );
}
