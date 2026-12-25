import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calculator, RotateCcw, Send } from 'lucide-react';
import { PadlockSvg, type PadlockVariant } from '../../components/svg/PadlockSvg';
import { AsymmetricStageSvg, type StageState } from './AsymmetricStageSvg';
import { lockMessage, unlockMessage } from './cryptoHelper';

type LockChoice = 'none' | 'noor' | 'other';
type JourneyPhase = 'idle' | 'sam_lock' | 'bo_intercept' | 'noor_result';

interface SandboxModeProps {
  secretMessage: string;
  onChangeSecretMessage: (value: string) => void;
  onGoToNumbers: () => void;
}

export function SandboxMode({
  secretMessage,
  onChangeSecretMessage,
  onGoToNumbers,
}: SandboxModeProps) {
  const [lockChoice, setLockChoice] = useState<LockChoice>('noor');
  const [phase, setPhase] = useState<JourneyPhase>('idle');
  const timersRef = useRef<number[]>([]);

  const cleanMsg = secretMessage.trim() || 'Code 4829';
  const encryptedMsg = lockChoice === 'none' ? cleanMsg : lockMessage(cleanMsg, lockChoice);
  const noorOutcome =
    lockChoice === 'none'
      ? { ok: true, text: cleanMsg }
      : unlockMessage(encryptedMsg, 'noor', lockChoice);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handleSend = () => {
    clearTimers();
    setPhase('sam_lock');
    timersRef.current.push(window.setTimeout(() => setPhase('bo_intercept'), 950));
    timersRef.current.push(window.setTimeout(() => setPhase('noor_result'), 2400));
  };

  const handleReset = () => {
    clearTimers();
    setPhase('idle');
  };

  const handleChangeChoice = (choice: LockChoice) => {
    clearTimers();
    setLockChoice(choice);
    setPhase('idle');
  };

  const getStageState = (): StageState => {
    const lockVariant: PadlockVariant = lockChoice;

    if (phase === 'idle') {
      return {
        samStatus: 'active',
        noorStatus: 'idle',
        interceptorStatus: 'idle',
        statusLabel: 'Kies een slot en verstuur het bericht',
        statusTone: 'neutral',
        showNoorVault: true,
        showSamPadlock: lockChoice !== 'none',
        samPadlockVariant: lockVariant,
        traveler: {
          kind: 'message',
          position: 'sam',
          messageMode: 'plain',
          messageText: cleanMsg,
        },
      };
    }

    if (phase === 'sam_lock') {
      return {
        samStatus: lockChoice === 'none' ? 'warning' : 'success',
        noorStatus: 'idle',
        interceptorStatus: 'idle',
        statusLabel:
          lockChoice === 'none'
            ? 'Sam verstuurt onversleuteld'
            : lockChoice === 'noor'
              ? 'Sam sluit met Noors hangslot'
              : 'Sam sluit met een ander hangslot',
        statusTone: lockChoice === 'none' ? 'amber' : 'neutral',
        showNoorVault: true,
        traveler: {
          kind: 'message',
          position: 'sam',
          lockVariant,
          messageMode: lockChoice === 'none' ? 'plain' : 'locked',
          messageText: encryptedMsg,
        },
      };
    }

    if (phase === 'bo_intercept') {
      return {
        samStatus: 'idle',
        noorStatus: 'idle',
        interceptorStatus: lockChoice === 'none' ? 'danger' : 'success',
        statusLabel:
          lockChoice === 'none'
            ? 'Meelezer leest het bericht'
            : 'Meelezer kan inhoud niet lezen',
        statusTone: lockChoice === 'none' ? 'rose' : 'emerald',
        interceptorNote:
          lockChoice === 'none' ? `Gelezen: "${cleanMsg}"` : 'Onleesbare code',
        showNoorVault: true,
        traveler: {
          kind: 'message',
          position: 'bo',
          lockVariant,
          messageMode: lockChoice === 'none' ? 'plain' : 'cracking',
          messageText: encryptedMsg,
        },
      };
    }

    if (lockChoice === 'none') {
      return {
        samStatus: 'danger',
        noorStatus: 'warning',
        interceptorStatus: 'danger',
        statusLabel: 'Resultaat: onveilig verzonden',
        statusTone: 'rose',
        interceptorNote: `Gelezen: "${cleanMsg}"`,
        showNoorVault: true,
        traveler: {
          kind: 'message',
          position: 'noor',
          messageMode: 'plain',
          messageText: cleanMsg,
        },
      };
    }

    if (lockChoice === 'noor') {
      return {
        samStatus: 'success',
        noorStatus: 'success',
        interceptorStatus: 'idle',
        statusLabel: 'Resultaat: veilig ontvangen en geopend',
        statusTone: 'emerald',
        interceptorNote: 'Geen toegang gehad',
        showNoorVault: true,
        keyAtLock: true,
        keyRotating: true,
        traveler: {
          kind: 'message',
          position: 'noor',
          lockVariant: 'noor',
          messageMode: 'unlocked',
          messageText: cleanMsg,
        },
      };
    }

    return {
      samStatus: 'warning',
      noorStatus: 'warning',
      interceptorStatus: 'idle',
      statusLabel: 'Resultaat: verkeerd slot, Noor kan niet openen',
      statusTone: 'amber',
      interceptorNote: 'Geen toegang gehad',
      showNoorVault: true,
      keyAtLock: true,
      keyRotating: false,
      traveler: {
        kind: 'message',
        position: 'noor',
        lockVariant: 'other',
        messageMode: 'cracking',
        messageText: encryptedMsg,
      },
    };
  };

  const lockOptions: {
    id: LockChoice;
    title: string;
    desc: string;
  }[] = [
    { id: 'none', title: 'Geen slot', desc: 'Open versturen' },
    { id: 'noor', title: 'Noors hangslot', desc: 'Hoort bij Noors sleutel' },
    { id: 'other', title: 'Ander hangslot', desc: 'Van iemand anders' },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <AsymmetricStageSvg state={getStageState()} />

        <div className="border-t border-slate-200 p-5 sm:p-6 space-y-5">
          {/* Input & send row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-8 space-y-1.5">
              <label htmlFor="sandbox-msg" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Bericht van Sam
              </label>
              <input
                id="sandbox-msg"
                type="text"
                maxLength={18}
                value={secretMessage}
                onChange={(e) => {
                  onChangeSecretMessage(e.target.value);
                  if (phase !== 'idle') handleReset();
                }}
                placeholder="Typ een kort bericht…"
                className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900 focus:border-slate-900 transition-colors"
              />
            </div>

            <div className="md:col-span-4 flex gap-2">
              <button
                type="button"
                onClick={handleSend}
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Verstuur</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset simulatie"
                className="inline-flex items-center justify-center h-11 w-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Lock choice selector */}
          <div className="space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Beveiliging kiezen
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {lockOptions.map((opt) => {
                const selected = lockChoice === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChangeChoice(opt.id)}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      selected
                        ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                        : 'border-slate-200 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <PadlockSvg variant={opt.id} locked={opt.id !== 'none'} size={34} />
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{opt.title}</div>
                      <div className="text-xs text-slate-500">{opt.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean 3-column result bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden">
            <div className="p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Verstuurd door Sam
              </div>
              <div className="mt-1 font-mono text-sm font-semibold text-slate-900 break-all">
                {cleanMsg}
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Gezien op het netwerk
              </div>
              <div
                className={`mt-1 font-mono text-sm font-semibold break-all ${
                  phase !== 'idle' && lockChoice === 'none' ? 'text-rose-700' : 'text-slate-700'
                }`}
              >
                {phase === 'idle' ? '—' : encryptedMsg}
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Gelezen door Noor
              </div>
              <div
                className={`mt-1 font-mono text-sm font-semibold break-all ${
                  phase === 'noor_result' && !noorOutcome.ok
                    ? 'text-violet-700'
                    : phase === 'noor_result'
                      ? 'text-emerald-700'
                      : 'text-slate-500'
                }`}
              >
                {phase === 'noor_result'
                  ? noorOutcome.ok
                    ? noorOutcome.text
                    : `Sleutel past niet (${encryptedMsg})`
                  : '—'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle link to dedicated Numbers tab */}
      <button
        type="button"
        onClick={onGoToNumbers}
        className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-3.5 text-left transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-slate-100 text-slate-700 p-2">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-900">
              Benieuwd hoe dit werkt met echte cijfers?
            </div>
            <div className="text-xs text-slate-500">
              Bekijk de stapsgewijze uitleg op de klok van 33.
            </div>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
      </button>
    </div>
  );
}
