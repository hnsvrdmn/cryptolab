import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Play, ShieldAlert, Zap } from 'lucide-react';

type FileSizeId = 'small' | 'photo' | 'video';
type MethodId = 'asymmetric' | 'symmetric' | 'hybrid';

const FILE_OPTIONS: { id: FileSizeId; label: string; size: string }[] = [
  { id: 'small', label: 'Kort bericht', size: '1 KB' },
  { id: 'photo', label: 'Vakantiefoto', size: '5 MB' },
  { id: 'video', label: 'Korte video', size: '500 MB' },
];

const METHOD_OPTIONS: { id: MethodId; label: string; desc: string }[] = [
  { id: 'asymmetric', label: 'Alleen asymmetrisch', desc: 'Veilig delen, maar traag bij veel data' },
  { id: 'symmetric', label: 'Alleen symmetrisch', desc: 'Snel, maar sleutel lastig veilig delen' },
  { id: 'hybrid', label: 'Hybride (HTTPS)', desc: 'Beide gecombineerd' },
];

const METRICS: Record<
  MethodId,
  Record<FileSizeId, { percentSpeed: number; speedLabel: string; safeKey: boolean; note: string }>
> = {
  asymmetric: {
    small: {
      percentSpeed: 72,
      speedLabel: 'Prima (~5 ms)',
      safeKey: true,
      note: 'Voor een piepklein bericht is alleen asymmetrisch nog goed te doen.',
    },
    photo: {
      percentSpeed: 28,
      speedLabel: 'Merkbaar traag (~2 sec)',
      safeKey: true,
      note: 'Grote rekensommen voor elke megabyte maken dit snel traag.',
    },
    video: {
      percentSpeed: 8,
      speedLabel: 'Veel te traag (minuten)',
      safeKey: true,
      note: 'Een hele video met grote priemgetallen versleutelen kost enorm veel rekenkracht.',
    },
  },
  symmetric: {
    small: {
      percentSpeed: 98,
      speedLabel: 'Direct (< 1 ms)',
      safeKey: false,
      note: 'Heel snel, maar zonder veilige manier om de sleutel vooraf te delen is dit risicovol.',
    },
    photo: {
      percentSpeed: 95,
      speedLabel: 'Direct (~10 ms)',
      safeKey: false,
      note: 'De foto is zo versleuteld, maar hoe komt de sleutel veilig bij Noor?',
    },
    video: {
      percentSpeed: 90,
      speedLabel: 'Heel snel (~0,4 sec)',
      safeKey: false,
      note: 'Razendsnel, maar een meelezer kan de sleutel onderscheppen tijdens het delen.',
    },
  },
  hybrid: {
    small: {
      percentSpeed: 94,
      speedLabel: 'Direct (~5 ms)',
      safeKey: true,
      note: 'Beste keuze: sleutel veilig gedeeld én bericht direct versleuteld.',
    },
    photo: {
      percentSpeed: 92,
      speedLabel: 'Snel (~15 ms)',
      safeKey: true,
      note: 'Sleutel asymmetrisch ingepakt, foto razendsnel symmetrisch versleuteld.',
    },
    video: {
      percentSpeed: 88,
      speedLabel: 'Snel (~0,45 sec)',
      safeKey: true,
      note: 'Slechts één kleine sleutel gaat asymmetrisch; de 500 MB video gaat razendsnel symmetrisch.',
    },
  },
};

export function HybridSandboxMode() {
  const [fileSize, setFileSize] = useState<FileSizeId>('video');
  const [method, setMethod] = useState<MethodId>('hybrid');
  const [runId, setRunId] = useState(1);

  const metric = METRICS[method][fileSize];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-xs overflow-hidden">
      <div className="p-5 sm:p-6 space-y-5">
        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            1. Kies de bestandsgrootte
          </div>
          <div className="grid grid-cols-3 gap-2">
            {FILE_OPTIONS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFileSize(f.id);
                  setRunId((n) => n + 1);
                }}
                className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                  fileSize === f.id
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs sm:text-sm font-semibold">{f.label}</div>
                <div className={`text-[11px] font-mono ${fileSize === f.id ? 'text-slate-300' : 'text-slate-500'}`}>
                  {f.size}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            2. Kies de versleutelingsmethode
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {METHOD_OPTIONS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMethod(m.id);
                  setRunId((n) => n + 1);
                }}
                className={`rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                  method === m.id
                    ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-semibold text-slate-900">{m.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{m.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Comparison readout */}
        <div className="rounded-xl border border-slate-200 stage-dot-grid p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm font-bold text-slate-900">Resultaat van de simulatie</div>
            <button
              type="button"
              onClick={() => setRunId((n) => n + 1)}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Opnieuw</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <Zap className="w-3.5 h-3.5" />
                Snelheid (relatief)
              </span>
              <span className="font-mono text-slate-900">{metric.speedLabel}</span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-200 overflow-hidden">
              <motion.div
                key={`${runId}-${method}-${fileSize}`}
                initial={{ width: 0 }}
                animate={{ width: `${metric.percentSpeed}%` }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className={`h-full rounded-full ${
                  metric.percentSpeed >= 80
                    ? 'bg-emerald-600'
                    : metric.percentSpeed >= 40
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              className={`rounded-xl border p-3.5 flex items-center gap-2.5 text-sm font-semibold ${
                metric.safeKey
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-rose-50 border-rose-200 text-rose-900'
              }`}
            >
              {metric.safeKey ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <ShieldAlert className="w-4 h-4 shrink-0" />
              )}
              <span>
                {metric.safeKey
                  ? 'Sleutel veilig uit te wisselen'
                  : 'Sleutel-uitwisseling niet veilig'}
              </span>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
              {metric.note}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
