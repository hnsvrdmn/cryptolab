import { useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { TOY_RSA } from '../asymmetric/cryptoHelper';
import { checkSignedMessage, miniHash33, signHash } from './signatureHelper';

interface SignaturesNumbersModeProps {
  onGoToSandbox: () => void;
  onGoToQuiz: () => void;
}

export function SignaturesNumbersMode({ onGoToSandbox, onGoToQuiz }: SignaturesNumbersModeProps) {
  const [originalMsg, setOriginalMsg] = useState('Betaal 50 euro');
  const [tamperEnabled, setTamperEnabled] = useState(false);
  const [receivedMsg, setReceivedMsg] = useState('Betaal 500 euro');

  const hSam = miniHash33(originalMsg);
  const signature = signHash(hSam);
  const effectiveReceived = tamperEnabled ? receivedMsg : originalMsg;
  const verification = checkSignedMessage(effectiveReceived, signature);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <div className="border-b border-slate-200 bg-slate-50/70 p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="sig-orig" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Bericht dat Sam ondertekent
          </label>
          <input
            id="sig-orig"
            type="text"
            value={originalMsg}
            onChange={(e) => setOriginalMsg(e.target.value)}
            className="w-full h-10 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-medium text-slate-900"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="sig-recv" className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Wat Noor ontvangt
            </label>
            <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700 cursor-pointer">
              <input
                type="checkbox"
                checked={tamperEnabled}
                onChange={(e) => setTamperEnabled(e.target.checked)}
                className="accent-rose-600"
              />
              Aanpassen onderweg
            </label>
          </div>
          <input
            id="sig-recv"
            type="text"
            disabled={!tamperEnabled}
            value={effectiveReceived}
            onChange={(e) => setReceivedMsg(e.target.value)}
            className={`w-full h-10 rounded-xl border px-3.5 text-sm font-medium ${
              tamperEnabled
                ? 'border-rose-300 bg-rose-50/50 text-rose-950'
                : 'border-slate-200 bg-slate-100 text-slate-500'
            }`}
          />
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-sm">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1">
            <div className="text-[10px] font-sans font-semibold uppercase text-slate-500">
              1. Hash bij Sam
            </div>
            <div className="text-2xl font-bold text-slate-900">{hSam}</div>
            <div className="text-[11px] font-sans text-slate-500">uit het origineel</div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 space-y-1">
            <div className="text-[10px] font-sans font-semibold uppercase text-amber-800">
              2. Handtekening (privé {TOY_RSA.d})
            </div>
            <div className="text-2xl font-bold text-amber-950">{signature}</div>
            <div className="text-[11px] text-amber-800">
              {hSam}^{TOY_RSA.d} mod {TOY_RSA.n}
            </div>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-1">
            <div className="text-[10px] font-sans font-semibold uppercase text-emerald-800">
              3. Uit handtekening (publiek {TOY_RSA.e})
            </div>
            <div className="text-2xl font-bold text-emerald-950">{verification.signatureHash}</div>
            <div className="text-[11px] text-emerald-800">
              {signature}^{TOY_RSA.e} mod {TOY_RSA.n}
            </div>
          </div>

          <div
            className={`rounded-xl border p-4 space-y-1 ${
              verification.valid
                ? 'border-emerald-300 bg-emerald-50'
                : 'border-rose-300 bg-rose-50'
            }`}
          >
            <div
              className={`text-[10px] font-sans font-semibold uppercase ${
                verification.valid ? 'text-emerald-800' : 'text-rose-800'
              }`}
            >
              4. Eigen hash bij Noor
            </div>
            <div
              className={`text-2xl font-bold ${
                verification.valid ? 'text-emerald-950' : 'text-rose-950'
              }`}
            >
              {verification.computedHash}
            </div>
            <div className="text-[11px] font-sans text-slate-600">
              uit ontvangen tekst
            </div>
          </div>
        </div>

        {/* Verdict banner */}
        <div
          className={`rounded-xl border px-4 py-3.5 flex items-start gap-2.5 text-sm font-medium ${
            verification.valid
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {verification.valid ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div>
            <strong>
              {verification.valid ? 'Handtekening geldig. ' : 'Handtekening ongeldig. '}
            </strong>
            {verification.valid
              ? `Beide kanten komen uit op ${verification.computedHash}. Het bericht is ongewijzigd en echt van Sam.`
              : `Noor berekent ${verification.computedHash}, maar Sams handtekening hoort bij ${verification.signatureHash}. Er is met het bericht geknoeid.`}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            type="button"
            onClick={onGoToSandbox}
            className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
          >
            <span>Zelf testen in het netwerk</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onGoToQuiz}
            className="inline-flex items-center justify-center h-10 px-5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold cursor-pointer"
          >
            Naar quiz
          </button>
        </div>
      </div>
    </div>
  );
}
