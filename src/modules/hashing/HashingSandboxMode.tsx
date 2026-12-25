import { useState } from 'react';
import { CheckCircle2, Lock, XCircle } from 'lucide-react';
import { HashMachineStageSvg } from './HashMachineStageSvg';
import { countHashDifferences, simpleHashHex } from './hashHelper';

export function HashingSandboxMode() {
  const [textA, setTextA] = useState('Wachtwoord123');
  const [textB, setTextB] = useState('Wachtwoord124');

  // Mini password database demo
  const [savedHash, setSavedHash] = useState<string>(() => simpleHashHex('Zomer2026!'));
  const [newPassword, setNewPassword] = useState('Zomer2026!');
  const [loginAttempt, setLoginAttempt] = useState('');
  const [loginChecked, setLoginChecked] = useState(false);

  const hashA = simpleHashHex(textA);
  const hashB = simpleHashHex(textB);
  const diffCount = countHashDifferences(hashA, hashB);
  const same = textA === textB;

  const attemptHash = simpleHashHex(loginAttempt);
  const loginOk = attemptHash === savedHash;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        <HashMachineStageSvg input={textA} compareInput={textB} labelA="TEKST A" labelB="TEKST B" />

        <div className="border-t border-slate-200 p-5 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="hash-a" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Tekst A
              </label>
              <input
                id="hash-a"
                type="text"
                value={textA}
                onChange={(e) => setTextA(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 px-3.5 text-sm font-medium text-slate-900"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="hash-b" className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                Tekst B
              </label>
              <input
                id="hash-b"
                type="text"
                value={textB}
                onChange={(e) => setTextB(e.target.value)}
                className="w-full h-10 rounded-xl border border-slate-300 px-3.5 text-sm font-medium text-slate-900"
              />
            </div>
          </div>

          <div
            className={`rounded-xl border px-4 py-3 text-sm font-medium ${
              same
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            {same ? (
              <span>Exact dezelfde invoer → 100% dezelfde hash ({hashA}).</span>
            ) : (
              <span>
                Lawine-effect: <strong className="font-mono">{diffCount} van de 8</strong> tekens
                in de hash zijn anders.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Password database demo */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-xs p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-slate-700" />
          <h3 className="text-base font-bold text-slate-900">
            Mini-test: wachtwoord opslaan als hash
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2 rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              1. Kies een wachtwoord om op te slaan
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="flex-1 h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium"
              />
              <button
                type="button"
                onClick={() => {
                  setSavedHash(simpleHashHex(newPassword));
                  setLoginChecked(false);
                }}
                className="h-10 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
              >
                Opslaan
              </button>
            </div>
            <div className="text-xs text-slate-600">
              Opgeslagen in database:{' '}
              <span className="font-mono font-semibold text-emerald-700">{savedHash}</span>
            </div>
          </div>

          <div className="space-y-2 rounded-xl bg-slate-50 border border-slate-200 p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              2. Probeer in te loggen
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={loginAttempt}
                onChange={(e) => {
                  setLoginAttempt(e.target.value);
                  setLoginChecked(false);
                }}
                placeholder="Typ wachtwoord…"
                className="flex-1 h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium"
              />
              <button
                type="button"
                onClick={() => setLoginChecked(true)}
                className="h-10 px-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
              >
                Test
              </button>
            </div>
            {loginChecked && (
              <div
                className={`flex items-center gap-1.5 text-xs font-semibold ${
                  loginOk ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {loginOk ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>
                  {loginOk
                    ? `Toegang (${attemptHash} = ${savedHash})`
                    : `Geweigerd (${attemptHash} ≠ ${savedHash})`}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
