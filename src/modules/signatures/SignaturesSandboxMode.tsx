import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Send } from 'lucide-react';
import { SignatureStageSvg, type SignatureStageState } from './SignatureStageSvg';
import { checkSignedMessage, miniHash33, signHash } from './signatureHelper';

type ScenarioId = 'valid' | 'tampered' | 'forged';
type Phase = 'idle' | 'transit' | 'checked';

export function SignaturesSandboxMode() {
  const [message, setMessage] = useState('Betaal 50 euro');
  const [scenario, setScenario] = useState<ScenarioId>('valid');
  const [phase, setPhase] = useState<Phase>('idle');
  const timersRef = useRef<number[]>([]);

  const cleanMsg = message.trim() || 'Betaal 50 euro';
  const samHash = miniHash33(cleanMsg);
  const realSig = signHash(samHash);

  const receivedText = scenario === 'tampered' ? `${cleanMsg}!` : cleanMsg;
  const sentSig = scenario === 'forged' ? ((realSig + 7) % 31) + 1 : realSig;
  const check = checkSignedMessage(receivedText, sentSig);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handleSend = () => {
    clearTimers();
    setPhase('transit');
    timersRef.current.push(window.setTimeout(() => setPhase('checked'), 1200));
  };

  const handleReset = () => {
    clearTimers();
    setPhase('idle');
  };

  const getStageState = (): SignatureStageState => {
    if (phase === 'idle') {
      return {
        samStatus: 'active',
        noorStatus: 'idle',
        interceptorStatus: 'idle',
        statusLabel: 'Kies een scenario en verstuur het bericht',
        statusTone: 'neutral',
        showSamVault: true,
        showNoorPublicKey: true,
        packetPosition: 'sam',
        messageText: cleanMsg,
        signatureValue: scenario === 'forged' ? sentSig : realSig,
        signatureForged: scenario === 'forged',
      };
    }

    if (phase === 'transit') {
      return {
        samStatus: 'idle',
        noorStatus: 'idle',
        interceptorStatus: scenario === 'valid' ? 'idle' : 'danger',
        statusLabel:
          scenario === 'valid'
            ? 'Onderweg zonder wijzigingen'
            : scenario === 'tampered'
              ? 'Meelezer past een teken aan'
              : 'Meelezer voegt een nep-handtekening toe',
        statusTone: scenario === 'valid' ? 'neutral' : 'rose',
        showSamVault: true,
        showNoorPublicKey: true,
        packetPosition: 'interceptor',
        messageText: receivedText,
        messageTampered: scenario === 'tampered',
        signatureValue: sentSig,
        signatureForged: scenario === 'forged',
      };
    }

    return {
      samStatus: check.valid ? 'success' : 'idle',
      noorStatus: check.valid ? 'success' : 'danger',
      interceptorStatus: check.valid ? 'idle' : 'danger',
      statusLabel: check.valid
        ? 'Controle geslaagd: bericht is echt en ongewijzigd'
        : `Controle mislukt: ${check.computedHash} ≠ ${check.signatureHash}`,
      statusTone: check.valid ? 'emerald' : 'rose',
      showSamVault: true,
      showNoorPublicKey: true,
      packetPosition: 'noor',
      messageText: receivedText,
      messageTampered: scenario === 'tampered',
      signatureValue: sentSig,
      signatureForged: scenario === 'forged',
      showVerificationResult: check.valid ? 'valid' : 'invalid',
      interceptorNote: check.valid ? 'Geen wijziging gedetecteerd' : 'Manipulatie betrapt door controle',
    };
  };

  const scenarios: { id: ScenarioId; title: string; desc: string }[] = [
    { id: 'valid', title: 'Ongewijzigd', desc: 'Echte handtekening van Sam' },
    { id: 'tampered', title: 'Bericht aangepast', desc: 'Er wordt een teken veranderd' },
    { id: 'forged', title: 'Nep-handtekening', desc: 'Ondertekend met verkeerde sleutel' },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <SignatureStageSvg state={getStageState()} />

      <div className="border-t border-slate-200 p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-8 space-y-1.5">
            <label htmlFor="sig-sand-msg" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
              Bericht van Sam
            </label>
            <input
              id="sig-sand-msg"
              type="text"
              maxLength={20}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (phase !== 'idle') handleReset();
              }}
              className="w-full h-11 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900"
            />
          </div>
          <div className="md:col-span-4 flex gap-2">
            <button
              type="button"
              onClick={handleSend}
              className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Verstuur &amp; check</span>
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
          {scenarios.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                clearTimers();
                setScenario(s.id);
                setPhase('idle');
              }}
              className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                scenario === s.id
                  ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div className="text-sm font-semibold text-slate-900">{s.title}</div>
              <div className="text-xs text-slate-500 mt-0.5">{s.desc}</div>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden">
          <div className="p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Hash bij Sam
            </div>
            <div className="mt-1 font-mono text-sm font-semibold text-slate-900">{samHash}</div>
          </div>
          <div className="p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Hash bij Noor
            </div>
            <div
              className={`mt-1 font-mono text-sm font-semibold ${
                phase === 'checked' ? (check.valid ? 'text-emerald-700' : 'text-rose-700') : 'text-slate-600'
              }`}
            >
              {phase === 'checked' ? check.computedHash : '—'}
            </div>
          </div>
          <div className="p-3.5">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
              Uitkomst handtekening
            </div>
            <div
              className={`mt-1 font-mono text-sm font-semibold ${
                phase === 'checked' ? (check.valid ? 'text-emerald-700' : 'text-rose-700') : 'text-slate-600'
              }`}
            >
              {phase === 'checked' ? `${check.signatureHash} (${check.valid ? 'Geldig' : 'Ongeldig'})` : '—'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
