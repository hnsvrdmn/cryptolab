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
  Send,
  ShieldAlert,
} from 'lucide-react';
import { KeySvg } from '../../components/svg/KeySvg';
import { PadlockSvg } from '../../components/svg/PadlockSvg';
import { StepProgress } from '../../components/ui/StepProgress';
import { AsymmetricStageSvg, type StageState } from './AsymmetricStageSvg';
import { lockMessage } from './cryptoHelper';

interface StoryModeProps {
  secretMessage: string;
  onChangeSecretMessage: (value: string) => void;
  onGoToNumbers: () => void;
  onGoToSandbox: () => void;
}

const PRESET_MESSAGES = ['Code 4829', 'Geheim plan', 'Wachtwoord'];

const STORY_STEPS = [
  { label: 'Het probleem' },
  { label: 'Twee sleutels' },
  { label: 'Slot delen' },
  { label: 'Op slot zetten' },
  { label: 'Meelezen' },
  { label: 'Openen' },
  { label: 'In de praktijk' },
];

export function StoryMode({
  secretMessage,
  onChangeSecretMessage,
  onGoToNumbers,
  onGoToSandbox,
}: StoryModeProps) {
  const [step, setStep] = useState(0);
  const [actionDone, setActionDone] = useState(false);

  const cleanMsg = secretMessage.trim() || 'Code 4829';
  const cipherMsg = lockMessage(cleanMsg, 'noor');

  useEffect(() => {
    setActionDone(false);
  }, [step]);

  const goTo = (index: number) => {
    setStep(Math.max(0, Math.min(STORY_STEPS.length - 1, index)));
  };

  const getStageState = (): StageState => {
    switch (step) {
      case 0:
        return {
          samStatus: actionDone ? 'danger' : 'active',
          noorStatus: actionDone ? 'warning' : 'idle',
          interceptorStatus: actionDone ? 'danger' : 'active',
          statusLabel: actionDone ? 'Onbeveiligd: bericht is gelezen' : 'Stap 1: Bericht zonder slot',
          statusTone: actionDone ? 'rose' : 'neutral',
          interceptorNote: actionDone ? `Gelezen: "${cleanMsg}"` : 'Luistert mee op het netwerk',
          showNoorVault: false,
          traveler: {
            kind: 'message',
            position: actionDone ? 'bo' : 'sam',
            messageMode: 'plain',
            messageText: cleanMsg,
          },
        };

      case 1:
        return {
          samStatus: 'idle',
          noorStatus: actionDone ? 'success' : 'active',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Open hangslot + privésleutel klaar'
            : 'Stap 2: Noor maakt een sleutelpaar',
          statusTone: actionDone ? 'emerald' : 'neutral',
          interceptorNote: 'Ziet Noors kluis niet',
          showNoorVault: actionDone,
          showNoorOpenPadlock: actionDone,
        };

      case 2:
        return {
          samStatus: actionDone ? 'success' : 'idle',
          noorStatus: 'active',
          interceptorStatus: 'warning',
          statusLabel: actionDone
            ? 'Open hangslot ontvangen door Sam'
            : 'Stap 3: Noor stuurt het open slot',
          statusTone: actionDone ? 'emerald' : 'neutral',
          interceptorNote: actionDone ? 'Ziet alleen een open slot' : undefined,
          showNoorVault: true,
          showSamPadlock: actionDone,
          samPadlockVariant: 'noor',
          traveler: {
            kind: 'padlock',
            position: actionDone ? 'sam' : 'noor',
            lockVariant: 'noor',
            padlockLocked: false,
            label: 'Open hangslot',
          },
        };

      case 3:
        return {
          samStatus: actionDone ? 'success' : 'active',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Bericht is versleuteld'
            : 'Stap 4: Klik het hangslot dicht',
          statusTone: actionDone ? 'emerald' : 'neutral',
          showNoorVault: true,
          showSamPadlock: !actionDone,
          samPadlockVariant: 'noor',
          traveler: {
            kind: 'message',
            position: 'sam',
            lockVariant: 'noor',
            messageMode: actionDone ? 'locked' : 'plain',
            messageText: actionDone ? cipherMsg : cleanMsg,
          },
        };

      case 4:
        return {
          samStatus: 'idle',
          noorStatus: 'idle',
          interceptorStatus: actionDone ? 'success' : 'warning',
          statusLabel: actionDone
            ? 'Meelezer kan niets openen'
            : 'Stap 5: Bericht onderweg langs meelezer',
          statusTone: actionDone ? 'emerald' : 'amber',
          interceptorNote: actionDone ? 'Onleesbare code, geen passende sleutel' : 'Probeert mee te lezen',
          showNoorVault: true,
          traveler: {
            kind: 'message',
            position: 'bo',
            lockVariant: 'noor',
            messageMode: actionDone ? 'cracking' : 'locked',
            messageText: cipherMsg,
          },
        };

      case 5:
        return {
          samStatus: 'success',
          noorStatus: actionDone ? 'success' : 'active',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Geopend met Noors privésleutel'
            : 'Stap 6: Bericht komt aan bij Noor',
          statusTone: actionDone ? 'emerald' : 'neutral',
          interceptorNote: actionDone ? 'Geheim is veilig gebleven' : undefined,
          showNoorVault: true,
          keyAtLock: actionDone,
          keyRotating: actionDone,
          traveler: {
            kind: 'message',
            position: 'noor',
            lockVariant: 'noor',
            messageMode: actionDone ? 'unlocked' : 'locked',
            messageText: actionDone ? cleanMsg : cipherMsg,
          },
        };

      case 6:
      default:
        return {
          samStatus: 'success',
          noorStatus: 'success',
          interceptorStatus: 'idle',
          statusLabel: 'Samenvatting: veilig uitwisselen zonder gedeelde sleutel',
          statusTone: 'emerald',
          interceptorNote: 'Kan het bericht niet lezen',
          showNoorVault: true,
          showSamPadlock: true,
          samPadlockVariant: 'noor',
          tapActive: false,
        };
    }
  };

  const stepContent = [
    {
      title: '1. Het probleem: meelezen op het netwerk',
      body: `Sam wil "${cleanMsg}" naar Noor sturen. Als het bericht niet is beveiligd, kan iedereen die meeluistert op het netwerk het gewoon lezen.`,
      actionLabel: 'Verstuur zonder slot',
      doneText: `De meelezer kon "${cleanMsg}" direct lezen. We hebben een manier nodig om het bericht af te sluiten.`,
      icon: Send,
    },
    {
      title: '2. Een open hangslot en een privésleutel',
      body: 'Noor maakt twee dingen die bij elkaar horen: een open hangslot (dat mag iedereen gebruiken) en een sleutel (die blijft altijd bij Noor).',
      actionLabel: 'Maak slot en sleutel',
      doneText: 'Iedereen kan het hangslot dichtklikken, maar alleen Noors sleutel kan het weer openen.',
      icon: KeyRound,
    },
    {
      title: '3. Het open hangslot delen',
      body: 'Noor stuurt haar open hangslot naar Sam. De meelezer ziet het voorbijkomen, maar dat is geen probleem.',
      actionLabel: 'Stuur open slot naar Sam',
      doneText: 'Met alleen een open hangslot kan de meelezer later geen berichten openmaken.',
      icon: ArrowLeft,
    },
    {
      title: '4. Het bericht op slot zetten',
      body: 'Kies of typ een kort bericht. Sam doet Noors hangslot erop dicht.',
      actionLabel: 'Klik hangslot dicht',
      doneText: `"${cleanMsg}" verandert in "${cipherMsg}". Zelfs Sam kan het bericht nu niet meer openen.`,
      icon: Lock,
    },
    {
      title: '5. De meelezer kan niets lezen',
      body: 'Het versleutelde bericht reist langs de meelezer op weg naar Noor.',
      actionLabel: 'Controleer wat de meelezer ziet',
      doneText: 'De meelezer ziet alleen onleesbare tekens. Zonder Noors sleutel blijft de inhoud verborgen.',
      icon: ShieldAlert,
    },
    {
      title: '6. Noor opent het bericht',
      body: 'Het bericht komt aan bij Noor. Zij gebruikt haar geheime sleutel om het hangslot te openen.',
      actionLabel: 'Open met privésleutel',
      doneText: `Het slot springt open en "${cleanMsg}" is weer leesbaar. Dat is asymmetrische cryptografie.`,
      icon: CheckCircle2,
    },
    {
      title: '7. Van voorbeeld naar de praktijk',
      body: 'Op het echte internet gebruiken computers geen ijzeren hangsloten, maar twee wiskundige sleutels. Dit werkt precies op dezelfde manier.',
      actionLabel: '',
      doneText: '',
      icon: CheckCircle2,
    },
  ][step];

  const ActionIcon = stepContent.icon;

  return (
    <div className="space-y-4">
      <StepProgress steps={STORY_STEPS} currentStep={step} onSelectStep={goTo} />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <AsymmetricStageSvg state={getStageState()} />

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
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">{stepContent.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {stepContent.body}
              </p>
            </div>

            {step === 3 && (
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="text"
                  maxLength={16}
                  value={secretMessage}
                  onChange={(e) => {
                    onChangeSecretMessage(e.target.value);
                    setActionDone(false);
                  }}
                  placeholder="Typ een bericht (max 16 tekens)"
                  aria-label="Bericht van Sam"
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-slate-900 transition-colors"
                />
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_MESSAGES.map((preset) => (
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

            {step === 6 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex items-start gap-3.5 rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <div className="shrink-0 rounded-lg bg-white border border-slate-200 p-1.5">
                      <PadlockSvg variant="noor" locked={false} size={36} />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        Open hangslot
                      </div>
                      <div className="font-bold text-slate-900">Publieke sleutel</div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Mag iedereen hebben om een bericht voor jou te versleutelen.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <div className="shrink-0 rounded-lg bg-white border border-slate-200 p-1.5">
                      <KeySvg variant="gold" isSecret size={36} />
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                        Geheime sleutel
                      </div>
                      <div className="font-bold text-slate-900">Privésleutel</div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Blijft altijd geheim bij de ontvanger om het bericht te openen.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span className="font-semibold text-slate-500">Gebruikt bij:</span>
                  {['Beveiligde websites (HTTPS)', 'Berichtenapps (zoals Signal/WhatsApp)', 'Veilig inloggen'].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-md bg-slate-100 px-2.5 py-1 font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={onGoToNumbers}
                    className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>Nu bekijken met cijfers</span>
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
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActionDone(true)}
                    className={`inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl text-sm font-semibold text-white transition-colors cursor-pointer ${
                      actionDone
                        ? 'bg-emerald-700 hover:bg-emerald-800'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    <ActionIcon className="w-4 h-4" />
                    <span>{actionDone ? 'Nogmaals tonen' : stepContent.actionLabel}</span>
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
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-xl border px-3.5 py-2.5 text-sm font-medium ${
                      step === 0
                        ? 'bg-rose-50 border-rose-200 text-rose-900'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    {stepContent.doneText}
                  </motion.div>
                )}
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

              {step < STORY_STEPS.length - 1 ? (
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
