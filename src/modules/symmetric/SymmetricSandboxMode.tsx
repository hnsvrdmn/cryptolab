import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calculator, RotateCcw, Send } from 'lucide-react';
import { SymmetricStageSvg, type SymStageState } from './SymmetricStageSvg';
import { symmetricDecrypt, symmetricEncrypt } from './symmetricHelper';

type ScenarioId = 'shared' | 'wrong_key' | 'sent_online';
type Phase = 'idle' | 'intercept' | 'done';

interface SymmetricSandboxModeProps {
  secretMessage: string;
  onChangeSecretMessage: (value: string) => void;
  onGoToNumbers: () => void;
}

export function SymmetricSandboxMode({
  secretMessage,
  onChangeSecretMessage,
  onGoToNumbers,
}: SymmetricSandboxModeProps) {
  const [shiftKey, setShiftKey] = useState(7);
  const [scenario, setScenario] = useState<ScenarioId>('shared');
  const [phase, setPhase] = useState<Phase>('idle');
  const timersRef = useRef<number[]>([]);

  const cleanMsg = secretMessage.trim() || 'HALLO NOOR';
  const cipherMsg = symmetricEncrypt(cleanMsg, shiftKey);
  const noorKey = scenario === 'wrong_key' ? ((shiftKey + 3) % 25) + 1 : shiftKey;
  const noorOutcome = symmetricDecrypt(cipherMsg, noorKey, shiftKey);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handleSend = () => {
    clearTimers();
    setPhase('intercept');
    timersRef.current.push(window.setTimeout(() => setPhase('done'), 1400));
  };

  const handleReset = () => {
    clearTimers();
    setPhase('idle');
  };

  const getStageState = (): SymStageState => {
    const keyLabel = `SLEUTEL +${shiftKey}`;
    if (phase === 'idle') {
      return {
        samStatus: 'active',
        noorStatus: scenario === 'sent_online' ? 'idle' : 'active',
        interceptorStatus: 'idle',
        statusLabel: 'Kies een situatie en verstuur het bericht',
        statusTone: 'neutral',
        samHasKey: true,
        noorHasKey: scenario !== 'sent_online',
        keyLabel,
        traveler: {
          kind: 'message',
          position: 'sam',
          messageMode: 'plain',
          messageText: cleanMsg,
        },
      };
    }

    if (phase === 'intercept') {
      const compromised = scenario === 'sent_online';
      return {
        samStatus: 'idle',
        noorStatus: 'idle',
        interceptorStatus: compromised ? 'danger' : 'success',
        statusLabel: compromised
          ? 'Meelezer heeft de sleutel onderschept'
          : 'Meelezer ziet alleen verschoven letters',
        statusTone: compromised ? 'rose' : 'emerald',
        interceptorNote: compromised ? `Gelezen: "${cleanMsg}"` : 'Onleesbare code',
        samHasKey: true,
        noorHasKey: scenario !== 'sent_online',
        interceptorHasKey: compromised,
        keyLabel,
        traveler: {
          kind: 'message',
          position: 'interceptor',
          messageMode: compromised ? 'plain' : 'cracking',
          messageText: compromised ? cleanMsg : cipherMsg,
        },
      };
    }

    if (scenario === 'sent_online') {
      return {
        samStatus: 'danger',
        noorStatus: 'warning',
        interceptorStatus: 'danger',
        statusLabel: 'Resultaat: niet veilig (sleutel is gekopieerd)',
        statusTone: 'rose',
        interceptorNote: `Gelezen: "${cleanMsg}"`,
        samHasKey: true,
        noorHasKey: true,
        interceptorHasKey: true,
        keyLabel,
        traveler: {
          kind: 'message',
          position: 'noor',
          messageMode: 'plain',
          messageText: cleanMsg,
        },
      };
    }

    if (scenario === 'wrong_key') {
      return {
        samStatus: 'warning',
        noorStatus: 'warning',
        interceptorStatus: 'idle',
        statusLabel: 'Resultaat: Noor heeft een verkeerde sleutel',
        statusTone: 'amber',
        interceptorNote: 'Geen toegang gehad',
        samHasKey: true,
        noorHasKey: true,
        keyLabel: `SAM +${shiftKey}`,
        traveler: {
          kind: 'message',
          position: 'noor',
          messageMode: 'cracking',
          messageText: noorOutcome.text,
        },
      };
    }

    return {
      samStatus: 'success',
      noorStatus: 'success',
      interceptorStatus: 'idle',
      statusLabel: 'Resultaat: veilig ontvangen en geopend',
      statusTone: 'emerald',
      interceptorNote: 'Geen toegang gehad',
      samHasKey: true,
      noorHasKey: true,
      keyRotatingNoor: true,
      keyLabel,
      traveler: {
        kind: 'message',
        position: 'noor',
        messageMode: 'unlocked',
        messageText: cleanMsg,
      },
    };
  };

  const scenarios: { id: ScenarioId; title: string; desc: string }[] = [
    { id: 'shared', title: 'Dezelfde sleutel', desc: 'Vooraf veilig afgesproken' },
    { id: 'wrong_key', title: 'Verkeerde sleutel', desc: `Noor gebruikt sleutel +${((shiftKey + 3) % 25) + 1}` },
    { id: 'sent_online', title: 'Sleutel online gestuurd', desc: 'Meelezer kopieert de sleutel' },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <SymmetricStageSvg state={getStageState()} />

        <div className="border-t border-slate-200 p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            <div className="md:col-span-5 space-y-1.5">
              <label htmlFor="sym-msg" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Bericht van Sam
              </label>
              <input
                id="sym-msg"
                type="text"
                maxLength={16}
                value={secretMessage}
                onChange={(e) => {
                  onChangeSecretMessage(e.target.value.toUpperCase());
                  if (phase !== 'idle') handleReset();
                }}
                className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900"
              />
            </div>

            <div className="md:col-span-3 space-y-1.5">
              <label htmlFor="sym-key" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Sleutel: +{shiftKey}
              </label>
              <input
                id="sym-key"
                type="range"
                min={1}
                max={25}
                value={shiftKey}
                onChange={(e) => {
                  setShiftKey(Number(e.target.value));
                  if (phase !== 'idle') handleReset();
                }}
                className="w-full h-11 accent-slate-900 cursor-pointer"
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
                className="inline-flex items-center justify-center h-11 w-11 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {scenarios.map((s) => {
              const active = scenario === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    clearTimers();
                    setScenario(s.id);
                    setPhase('idle');
                  }}
                  className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                    active
                      ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="text-sm font-semibold text-slate-900">{s.title}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{s.desc}</div>
                </button>
              );
            })}
          </div>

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
                Gezien door meelezer
              </div>
              <div
                className={`mt-1 font-mono text-sm font-semibold break-all ${
                  phase !== 'idle' && scenario === 'sent_online' ? 'text-rose-700' : 'text-slate-700'
                }`}
              >
                {phase === 'idle' ? '—' : scenario === 'sent_online' ? cleanMsg : cipherMsg}
              </div>
            </div>
            <div className="p-3.5">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Gelezen door Noor
              </div>
              <div
                className={`mt-1 font-mono text-sm font-semibold break-all ${
                  phase === 'done'
                    ? noorOutcome.ok
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                    : 'text-slate-500'
                }`}
              >
                {phase === 'done' ? noorOutcome.text : '—'}
              </div>
            </div>
          </div>
        </div>
      </div>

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
              Bekijk de berekening op het alfabetwiel
            </div>
            <div className="text-xs text-slate-500">
              Zie precies hoe elke letter met +{shiftKey} verschuift.
            </div>
          </div>
        </div>
        <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
      </button>
    </div>
  );
}
