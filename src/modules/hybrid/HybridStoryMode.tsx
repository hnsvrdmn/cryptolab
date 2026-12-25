import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calculator,
  CheckCircle2,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { StepProgress } from '../../components/ui/StepProgress';
import { HybridStageSvg, type HybridStageState } from './HybridStageSvg';

interface HybridStoryModeProps {
  onGoToNumbers: () => void;
  onGoToSandbox: () => void;
}

const STEPS = [
  { label: 'Het dilemma' },
  { label: 'Sessiesleutel' },
  { label: 'Data versleutelen' },
  { label: 'Sleutel inpakken' },
  { label: 'Meelezen' },
  { label: 'Openen in 2 stappen' },
];

export function HybridStoryMode({ onGoToNumbers, onGoToSandbox }: HybridStoryModeProps) {
  const [step, setStep] = useState(0);
  const [actionDone, setActionDone] = useState(false);

  useEffect(() => {
    setActionDone(false);
  }, [step]);

  const goTo = (index: number) => {
    setStep(Math.max(0, Math.min(STEPS.length - 1, index)));
  };

  const getStageState = (): HybridStageState => {
    switch (step) {
      case 0:
        return {
          samStatus: 'idle',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: 'Twee methodes combineren',
          statusTone: 'neutral',
          showNoorVault: true,
          showSamPublicLock: true,
        };
      case 1:
        return {
          samStatus: actionDone ? 'success' : 'active',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Tijdelijke sessiesleutel aangemaakt'
            : 'Stap 1: Sam maakt één eenmalige sleutel',
          statusTone: actionDone ? 'emerald' : 'neutral',
          showNoorVault: true,
          showSamPublicLock: true,
          showSamSessionKey: actionDone,
        };
      case 2:
        return {
          samStatus: actionDone ? 'success' : 'active',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Groot bestand snel versleuteld (symmetrisch)'
            : 'Stap 2: Bestand op slot met sessiesleutel',
          statusTone: actionDone ? 'emerald' : 'neutral',
          showNoorVault: true,
          showSamPublicLock: true,
          showSamSessionKey: true,
          packetPosition: 'sam',
          showDataPacket: true,
          dataEncrypted: actionDone,
          dataText: actionDone ? 'x9#A!7qP2…' : 'Foto_vakantie.jpg',
        };
      case 3:
        return {
          samStatus: actionDone ? 'success' : 'active',
          noorStatus: 'idle',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Sessiesleutel ingepakt met Noors publieke slot'
            : 'Stap 3: Alleen de kleine sleutel asymmetrisch sluiten',
          statusTone: actionDone ? 'emerald' : 'neutral',
          showNoorVault: true,
          showSamPublicLock: !actionDone,
          showSamSessionKey: true,
          packetPosition: 'sam',
          showDataPacket: true,
          dataEncrypted: true,
          dataText: 'x9#A!7qP2…',
          showWrappedKey: true,
          keyWrapped: actionDone,
        };
      case 4:
        return {
          samStatus: 'idle',
          noorStatus: 'idle',
          interceptorStatus: actionDone ? 'success' : 'warning',
          statusLabel: actionDone
            ? 'Beide lagen veilig langs de meelezer'
            : 'Stap 4: Pakket reist over het netwerk',
          statusTone: actionDone ? 'emerald' : 'amber',
          interceptorNote: actionDone
            ? 'Geen privésleutel → geen sessiesleutel → data onleesbaar'
            : 'Ziet het grote bestand én de ingepakte sleutel',
          showNoorVault: true,
          packetPosition: 'interceptor',
          showDataPacket: true,
          dataEncrypted: true,
          dataText: 'x9#A!7qP2…',
          showWrappedKey: true,
          keyWrapped: true,
        };
      case 5:
      default:
        return {
          samStatus: 'success',
          noorStatus: actionDone ? 'success' : 'active',
          interceptorStatus: 'idle',
          statusLabel: actionDone
            ? 'Geopend in 2 stappen — zo werkt HTTPS'
            : 'Stap 5: Noor ontvangt beide onderdelen',
          statusTone: actionDone ? 'emerald' : 'neutral',
          interceptorNote: actionDone ? 'Snel én veilig uitgewisseld' : undefined,
          showNoorVault: true,
          keyAtLock: actionDone,
          keyRotating: actionDone,
          showNoorSessionKey: actionDone,
          packetPosition: 'noor',
          showDataPacket: true,
          dataEncrypted: !actionDone,
          dataText: actionDone ? 'Foto_vakantie.jpg' : 'x9#A!7qP2…',
          showWrappedKey: true,
          keyWrapped: !actionDone,
          keyUnlockedAtNoor: actionDone,
        };
    }
  };

  const content = [
    {
      title: '1. Het dilemma: snel of veilig delen?',
      body: 'Asymmetrisch is veilig te delen, maar traag voor grote bestanden zoals video’s. Symmetrisch is razendsnel, maar lastig om de sleutel veilig door te geven. Hybride encryptie combineert allebei.',
      actionLabel: '',
      doneText: '',
      icon: Zap,
    },
    {
      title: '2. Sam maakt een tijdelijke sessiesleutel',
      body: 'Voor dit ene gesprek bedenkt Sam een snelle, geheime sessiesleutel (k = 5).',
      actionLabel: 'Maak sessiesleutel',
      doneText: 'Deze sleutel wordt maar één keer gebruikt en is daarna niet meer nodig.',
      icon: KeyRound,
    },
    {
      title: '3. Groot bestand snel op slot (symmetrisch)',
      body: 'Sam gebruikt de sessiesleutel om het hele bestand razendsnel symmetrisch te versleutelen.',
      actionLabel: 'Versleutel bestand',
      doneText: 'Foto_vakantie.jpg is nu onleesbaar en kostte nauwelijks rekentijd.',
      icon: Zap,
    },
    {
      title: '4. Alleen de kleine sleutel op slot (asymmetrisch)',
      body: 'In plaats van de hele foto doet Sam alleen de piepkleine sessiesleutel in een kistje met Noors publieke hangslot.',
      actionLabel: 'Sluit sessiesleutel met Noors slot',
      doneText: 'Dat ene kleine getal asymmetrisch versleutelen gaat wél supersnel.',
      icon: Lock,
    },
    {
      title: '5. Samen langs de meelezer',
      body: 'Beide pakketten reizen samen over het internet naar Noor.',
      actionLabel: 'Controleer wat de meelezer ziet',
      doneText: 'Zonder Noors privésleutel krijgt de meelezer de sessiesleutel niet te pakken — en zonder sessiesleutel blijft de foto onleesbaar.',
      icon: ShieldAlert,
    },
    {
      title: '6. Noor opent in twee stappen',
      body: 'Noor gebruikt eerst haar privésleutel om de sessiesleutel uit te pakken. Met die sessiesleutel opent ze meteen het grote bestand.',
      actionLabel: 'Open pakket in 2 stappen',
      doneText: 'Precies zo werkt het slotje (HTTPS) in je browser en moderne berichtenapps.',
      icon: CheckCircle2,
    },
  ][step];

  const ActionIcon = content.icon;

  return (
    <div className="space-y-4">
      <StepProgress steps={STEPS} currentStep={step} onSelectStep={goTo} />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {step === 0 ? (
          <div className="stage-dot-grid border-b border-slate-200 p-5 sm:p-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-700">
                  <Lock className="w-3.5 h-3.5" />
                  Asymmetrisch
                </div>
                <div className="text-sm font-bold text-slate-900">Veilig sleutels delen</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Sterk om iets kleins veilig te sturen zonder vooraf iets af te spreken. Nadeel:
                  traag bij grote bestanden.
                </p>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-sky-700">
                  <Zap className="w-3.5 h-3.5" />
                  Symmetrisch
                </div>
                <div className="text-sm font-bold text-slate-900">Razendsnel voor grote data</div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Ideaal voor foto’s, video’s en hele websites. Nadeel: lastig om de gedeelde
                  sleutel veilig af te spreken.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <HybridStageSvg state={getStageState()} />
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
                    className={`inline-flex items-center gap-2 h-10 px-5 rounded-xl text-sm font-semibold text-white transition-colors cursor-pointer ${
                      actionDone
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
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-900">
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
                  <span>Nu bekijken met cijfers</span>
                </button>
                <button
                  type="button"
                  onClick={onGoToSandbox}
                  className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold cursor-pointer"
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Vergelijk snelheid &amp; veiligheid</span>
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
