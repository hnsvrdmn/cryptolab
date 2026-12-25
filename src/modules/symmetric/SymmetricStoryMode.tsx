import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  FlaskConical,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { StepProgress } from '../../components/ui/StepProgress';
import { SymmetricStageSvg, type SymStageState } from './SymmetricStageSvg';
import { symmetricEncrypt } from './symmetricHelper';

interface SymmetricStoryModeProps {
  secretMessage: string;
  onChangeSecretMessage: (value: string) => void;
  onGoToNumbers: () => void;
  onGoToSandbox: () => void;
}

const PRESETS = ['HALLO NOOR', 'CODE 4829', 'TOT MORGEN'];
const SHARED_KEY = 7;

const STEPS = [
  { label: 'Dezelfde sleutel' },
  { label: 'Versleutelen' },
  { label: 'Meelezen' },
  { label: 'Openen' },
  { label: 'Het risico' },
];

export function SymmetricStoryMode({
  secretMessage,
  onChangeSecretMessage,
  onGoToNumbers,
  onGoToSandbox,
}: SymmetricStoryModeProps) {
  const [step, setStep] = useState(0);
  const [actionDone, setActionDone] = useState(false);

  const cleanMsg = secretMessage.trim() || 'HALLO NOOR';
  const cipherMsg = symmetricEncrypt(cleanMsg, SHARED_KEY);

  useEffect(() => {
    setActionDone(false);
  }, [step]);

  const goTo = (index: number) => {
    setStep(Math.max(0, Math.min(STEPS.length - 1, index)));
  };

  const getStageState = (): SymStageState => {
    switch (step) {
      case 0:
        return {
          samStatus: 'active',
          noorStatus: 'active',
          interceptorStatus: 'idle',
          statusLabel: 'Stap 1: Eén gedeelde sleutel voor beiden',
          statusTone: 'neutral',
          samHasKey: true,
          noorHasKey: true,
          keyLabel: `SLEUTEL +${SHARED_KEY}`,
          interceptorNote: 'Heeft deze sleutel niet',
        };
      case 1:
        return {
          samStatus: actionDone ? 'success' : 'active',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Bericht razendsnel versleuteld'
            : 'Stap 2: Sam gebruikt de gedeelde sleutel',
          statusTone: actionDone ? 'emerald' : 'neutral',
          samHasKey: true,
          noorHasKey: true,
          keyRotatingSam: actionDone,
          keyLabel: `SLEUTEL +${SHARED_KEY}`,
          traveler: {
            kind: 'message',
            position: 'sam',
            messageMode: actionDone ? 'locked' : 'plain',
            messageText: actionDone ? cipherMsg : cleanMsg,
          },
        };
      case 2:
        return {
          samStatus: 'idle',
          noorStatus: 'idle',
          interceptorStatus: actionDone ? 'success' : 'warning',
          statusLabel: actionDone
            ? 'Meelezer kan het bericht niet lezen'
            : 'Stap 3: Bericht onderweg langs de meelezer',
          statusTone: actionDone ? 'emerald' : 'amber',
          samHasKey: true,
          noorHasKey: true,
          keyLabel: `SLEUTEL +${SHARED_KEY}`,
          interceptorNote: actionDone ? 'Ziet alleen verschoven letters' : 'Probeert mee te lezen',
          traveler: {
            kind: 'message',
            position: 'interceptor',
            messageMode: actionDone ? 'cracking' : 'locked',
            messageText: cipherMsg,
          },
        };
      case 3:
        return {
          samStatus: 'success',
          noorStatus: actionDone ? 'success' : 'active',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Geopend met precies dezelfde sleutel'
            : 'Stap 4: Noor ontvangt het bericht',
          statusTone: actionDone ? 'emerald' : 'neutral',
          samHasKey: true,
          noorHasKey: true,
          keyRotatingNoor: actionDone,
          keyLabel: `SLEUTEL +${SHARED_KEY}`,
          traveler: {
            kind: 'message',
            position: 'noor',
            messageMode: actionDone ? 'unlocked' : 'locked',
            messageText: actionDone ? cleanMsg : cipherMsg,
          },
        };
      case 4:
      default:
        return {
          samStatus: actionDone ? 'danger' : 'active',
          noorStatus: actionDone ? 'danger' : 'idle',
          interceptorStatus: actionDone ? 'danger' : 'warning',
          statusLabel: actionDone
            ? 'Gevaar: de meelezer kopieerde de sleutel'
            : 'Stap 5: Hoe geef je de sleutel veilig door?',
          statusTone: actionDone ? 'rose' : 'amber',
          samHasKey: true,
          noorHasKey: actionDone,
          interceptorHasKey: actionDone,
          keyLabel: `SLEUTEL +${SHARED_KEY}`,
          interceptorNote: actionDone
            ? 'Kan nu elk toekomstig bericht meelezen'
            : 'Luistert mee tijdens het delen',
          traveler: actionDone
            ? {
                kind: 'key',
                position: 'interceptor',
                label: `SLEUTEL +${SHARED_KEY}`,
              }
            : undefined,
        };
    }
  };

  const content = [
    {
      title: '1. Eén sleutel voor slot én openen',
      body: 'Bij symmetrische cryptografie gebruiken Sam en Noor allebei precies dezelfde geheime sleutel. Daarmee kun je berichten op slot zetten én weer openmaken.',
      actionLabel: '',
      doneText: '',
      icon: KeyRound,
    },
    {
      title: '2. Razendsnel versleutelen',
      body: 'Kies of typ een bericht. Sam schuift elke letter op met de gedeelde sleutel (+7).',
      actionLabel: 'Versleutel met sleutel +7',
      doneText: `"${cleanMsg}" werd "${cipherMsg}". Symmetrische versleuteling is heel snel, zelfs bij grote bestanden.`,
      icon: Lock,
    },
    {
      title: '3. Veilig langs de meelezer',
      body: 'Het versleutelde bericht gaat over het netwerk langs de meelezer.',
      actionLabel: 'Controleer wat de meelezer ziet',
      doneText: 'Zonder de gedeelde sleutel blijft het bericht onleesbaar.',
      icon: ShieldAlert,
    },
    {
      title: '4. Openen met dezelfde sleutel',
      body: 'Noor heeft dezelfde sleutel en schuift alle letters gewoon weer terug (-7).',
      actionLabel: 'Open met sleutel 7',
      doneText: `Direct terug bij "${cleanMsg}".`,
      icon: CheckCircle2,
    },
    {
      title: '5. Het zwakke punt: de sleutel delen',
      body: 'Dit werkt geweldig zolang Sam en Noor de sleutel al hebben. Maar wat als ze die eerst via het internet moeten versturen?',
      actionLabel: 'Stuur sleutel over het netwerk',
      doneText:
        'De meelezer kopieert de sleutel onderweg. Dat heet het sleutel-deelprobleem — en precies daarom bestaat hybride encryptie.',
      icon: ShieldAlert,
    },
  ][step];

  const ActionIcon = content.icon;

  return (
    <div className="space-y-4">
      <StepProgress steps={STEPS} currentStep={step} onSelectStep={goTo} />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <SymmetricStageSvg state={getStageState()} />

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

            {step === 1 && (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  maxLength={16}
                  value={secretMessage}
                  onChange={(e) => {
                    onChangeSecretMessage(e.target.value.toUpperCase());
                    setActionDone(false);
                  }}
                  placeholder="Typ een kort bericht"
                  aria-label="Bericht van Sam"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-slate-900 transition-colors"
                />
                <div className="flex flex-wrap gap-1.5">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        onChangeSecretMessage(preset);
                        setActionDone(false);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        cleanMsg === preset
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {content.actionLabel && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActionDone(true)}
                    className={`inline-flex items-center gap-2 h-10 px-5 rounded-xl text-sm font-semibold text-white transition-colors cursor-pointer ${
                      step === 4 && actionDone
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
                      className="inline-flex items-center gap-1.5 h-10 px-3 rounded-xl text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {actionDone && (
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                      step === 4
                        ? 'bg-rose-50 border-rose-200 text-rose-900'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    {content.doneText}
                  </div>
                )}
              </div>
            )}

            {step === 4 && actionDone && (
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onGoToNumbers}
                  className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Bekijk met cijfers</span>
                </button>
                <button
                  type="button"
                  onClick={onGoToSandbox}
                  className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold transition-colors cursor-pointer"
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
