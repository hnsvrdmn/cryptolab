import { useState } from 'react';
import { ArrowRight, CheckCircle2, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { TOY_RSA, toyDecrypt, toyEncrypt } from '../asymmetric/cryptoHelper';
import { caesarShift, caesarUnshift } from '../symmetric/symmetricHelper';

const SESSION_KEY_OPTIONS = [2, 4, 5, 7, 8, 13] as const;

interface HybridNumbersModeProps {
  onGoToSandbox: () => void;
  onGoToQuiz: () => void;
}

export function HybridNumbersMode({ onGoToSandbox, onGoToQuiz }: HybridNumbersModeProps) {
  const [message, setMessage] = useState('HALLO WERELD');
  const [sessionKey, setSessionKey] = useState<number>(5);
  const [activePhase, setActivePhase] = useState(0);

  const cleanMsg = message.trim().toUpperCase() || 'HALLO WERELD';
  const encryptedText = caesarShift(cleanMsg, sessionKey);
  const encryptedKey = toyEncrypt(sessionKey);
  const recoveredKey = toyDecrypt(encryptedKey);
  const decryptedText = caesarUnshift(encryptedText, recoveredKey);

  const phases = [
    {
      title: '1. Symmetrisch versleutelen',
      subtitle: `Hele tekst verschuiven (+${sessionKey})`,
      icon: Lock,
      badge: 'Snel',
      color: 'border-sky-300 bg-sky-50 text-sky-900',
    },
    {
      title: '2. Asymmetrisch inpakken',
      subtitle: `Alleen sleutel ${sessionKey} → ${encryptedKey}`,
      icon: KeyRound,
      badge: 'Veilig delen',
      color: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    },
    {
      title: '3. Samen op het netwerk',
      subtitle: 'Wat een meelezer ziet',
      icon: ShieldCheck,
      badge: 'Onleesbaar',
      color: 'border-slate-300 bg-slate-100 text-slate-900',
    },
    {
      title: '4. Noor opent in 2 stappen',
      subtitle: `${encryptedKey} → ${recoveredKey} → ${decryptedText}`,
      icon: CheckCircle2,
      badge: 'Opgelost',
      color: 'border-amber-300 bg-amber-50 text-amber-900',
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      {/* Top interactive input controls */}
      <div className="border-b border-slate-200 bg-slate-50/70 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-6 space-y-1.5">
          <label htmlFor="hybrid-msg" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Bericht (symmetrische laag)
          </label>
          <input
            id="hybrid-msg"
            type="text"
            maxLength={16}
            value={message}
            onChange={(e) => setMessage(e.target.value.toUpperCase())}
            className="w-full h-10 rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm font-semibold text-slate-900"
          />
        </div>

        <div className="md:col-span-6 space-y-1.5">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Sessiesleutel k (asymmetrisch ingepakt)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SESSION_KEY_OPTIONS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSessionKey(k)}
                className={`min-w-[42px] h-10 px-2.5 rounded-xl font-mono text-sm font-semibold border transition-colors cursor-pointer ${
                  sessionKey === k
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 4-stage pipeline */}
      <div className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {phases.map((phase, idx) => {
            const Icon = phase.icon;
            const active = activePhase === idx;
            return (
              <button
                key={phase.title}
                type="button"
                onClick={() => setActivePhase(idx)}
                className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-slate-900 bg-white ring-1 ring-slate-900 shadow-xs'
                    : 'border-slate-200 bg-slate-50/50 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <Icon className="w-4 h-4 text-slate-700" />
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                    {phase.badge}
                  </span>
                </div>
                <div className="text-xs font-bold text-slate-900">{phase.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 truncate font-mono">
                  {phase.subtitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed readout for active phase */}
        <div className="rounded-xl border border-slate-200 stage-dot-grid p-5 space-y-4">
          {activePhase === 0 && (
            <div className="space-y-3">
              <div className="text-sm font-bold text-slate-900">
                Stap 1: Sam versleutelt het hele bericht met sessiesleutel k = {sessionKey}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center font-mono text-sm">
                <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-center">
                  <div className="text-[10px] font-sans font-semibold uppercase text-slate-500">Origineel</div>
                  <div className="font-semibold text-slate-900 mt-1 break-all">{cleanMsg}</div>
                </div>
                <div className="text-center text-xs font-semibold text-sky-700">
                  elke letter +{sessionKey} →
                </div>
                <div className="rounded-xl bg-slate-900 p-3.5 text-center text-sky-300">
                  <div className="text-[10px] font-sans font-semibold uppercase text-slate-400">Versleutelde data</div>
                  <div className="font-semibold mt-1 break-all">{encryptedText}</div>
                </div>
              </div>
            </div>
          )}

          {activePhase === 1 && (
            <div className="space-y-3">
              <div className="text-sm font-bold text-slate-900">
                Stap 2: Sam verpakt alleen het getal {sessionKey} met Noors publieke sleutel ({TOY_RSA.e}, klok {TOY_RSA.n})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center font-mono text-sm">
                <div className="rounded-xl bg-sky-50 border border-sky-200 p-3.5 text-center">
                  <div className="text-[10px] font-sans font-semibold uppercase text-sky-700">Sessiesleutel</div>
                  <div className="text-xl font-bold text-sky-900 mt-1">{sessionKey}</div>
                </div>
                <div className="text-center text-xs font-semibold text-emerald-700">
                  {sessionKey}^{TOY_RSA.e} mod {TOY_RSA.n} →
                </div>
                <div className="rounded-xl bg-slate-900 p-3.5 text-center text-emerald-300">
                  <div className="text-[10px] font-sans font-semibold uppercase text-slate-400">Ingepakte sleutel</div>
                  <div className="text-xl font-bold mt-1">{encryptedKey}</div>
                </div>
              </div>
            </div>
          )}

          {activePhase === 2 && (
            <div className="space-y-3">
              <div className="text-sm font-bold text-slate-900">
                Stap 3: Dit is het enige dat over het netwerk reist
              </div>
              <div className="rounded-xl bg-slate-900 p-4 font-mono text-sm text-slate-100 space-y-1.5">
                <div className="text-slate-400 text-xs">// Pakket zichtbaar voor meelezer</div>
                <div>
                  data: <span className="text-sky-300">&quot;{encryptedText}&quot;</span>
                </div>
                <div>
                  sleutel: <span className="text-emerald-300">{encryptedKey}</span>
                </div>
              </div>
              <p className="text-xs text-slate-600">
                De meelezer weet niet dat {encryptedKey} eigenlijk sleutel {sessionKey} is, omdat
                hij Noors privésleutel ({TOY_RSA.d}) niet heeft.
              </p>
            </div>
          )}

          {activePhase === 3 && (
            <div className="space-y-3">
              <div className="text-sm font-bold text-slate-900">
                Stap 4: Noor pakt eerst de sleutel uit en opent daarna de tekst
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-sm">
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-1">
                  <div className="text-[10px] font-sans font-semibold uppercase text-amber-800">
                    1. Asymmetrisch (privésleutel {TOY_RSA.d})
                  </div>
                  <div className="text-amber-950 font-semibold">
                    {encryptedKey}^{TOY_RSA.d} mod {TOY_RSA.n} = <strong>{recoveredKey}</strong>
                  </div>
                </div>
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-1">
                  <div className="text-[10px] font-sans font-semibold uppercase text-emerald-800">
                    2. Symmetrisch (−{recoveredKey})
                  </div>
                  <div className="text-emerald-950 font-semibold break-all">
                    {encryptedText} → <strong>{decryptedText}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActivePhase((p) => (p + 1) % phases.length)}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
            >
              <span>{activePhase < 3 ? 'Volgende stap' : 'Opnieuw bekijken'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onGoToSandbox}
              className="h-10 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer"
            >
              Vergelijk snelheid
            </button>
            <button
              type="button"
              onClick={onGoToQuiz}
              className="h-10 px-4 rounded-xl border border-slate-200 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold cursor-pointer"
            >
              Naar quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
