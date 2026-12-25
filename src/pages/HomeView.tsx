import { motion } from 'framer-motion';
import { ArrowRight, Calculator, Clock, Lock } from 'lucide-react';
import { KeySvg } from '../components/svg/KeySvg';
import { ModuleIconSvg } from '../components/svg/ModuleIconSvg';
import { PadlockSvg } from '../components/svg/PadlockSvg';
import { CRYPTO_MODULES } from '../modules/registry';
import type { CryptoModuleId } from '../modules/types';

interface HomeViewProps {
  onSelectModule: (id: CryptoModuleId) => void;
}

const MODULE_TAG_LABEL: Record<CryptoModuleId, string> = {
  asymmetric: 'Hangslot + klok van 33',
  symmetric: 'Gedeelde sleutel + alfabetwiel',
  hybrid: 'Combinatie + HTTPS-model',
  hashing: 'Vingerafdruk + klok van 100',
  signatures: 'Hash + klok van 33',
};

export function HomeView({ onSelectModule }: HomeViewProps) {
  const available = CRYPTO_MODULES.filter((m) => m.status === 'available');
  const upcoming = CRYPTO_MODULES.filter((m) => m.status === 'coming_soon');
  const firstModule = available[0];

  return (
    <div className="space-y-8 pb-6">
      <section className="rounded-2xl border border-slate-200 bg-white shadow-xs p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-3.5">
            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-[1.15]">
              Cryptografie, stap voor stap helder uitgelegd
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              Leer in vijf interactieve modules hoe asymmetrische, symmetrische en hybride
              versleuteling, hashing en digitale handtekeningen werken — met rustige animaties en
              eenvoudige cijfers.
            </p>
            {firstModule && (
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onSelectModule(firstModule.id)}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Begin bij module 1</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="md:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-[260px] rounded-xl border border-slate-200 stage-dot-grid px-4 py-6 flex items-center justify-between gap-2">
              <div className="flex flex-col items-center gap-1.5">
                <div className="rounded-xl bg-white border border-slate-200 p-2.5 shadow-xs">
                  <PadlockSvg variant="noor" locked={false} glowing size={44} />
                </div>
                <span className="text-[11px] font-semibold text-slate-600">Publiek slot</span>
              </div>

              <svg viewBox="0 0 48 16" className="w-10 h-4 shrink-0" aria-hidden="true">
                <motion.line
                  x1="2"
                  y1="8"
                  x2="46"
                  y2="8"
                  stroke="#94A3B8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  animate={{ strokeDashoffset: [0, -16] }}
                  transition={{ repeat: Infinity, duration: 1.6, ease: 'linear' }}
                />
              </svg>

              <div className="flex flex-col items-center gap-1.5">
                <div className="rounded-xl bg-white border border-slate-200 p-2.5 shadow-xs">
                  <KeySvg variant="gold" isSecret size={44} />
                </div>
                <span className="text-[11px] font-semibold text-slate-600">Privésleutel</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between px-0.5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Alle modules ({available.length})
          </h2>
          <span className="text-xs text-slate-400">Aanbevolen volgorde</span>
        </div>

        <div className="space-y-3">
          {available.map((mod, idx) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onSelectModule(mod.id)}
              className="group w-full text-left rounded-2xl border border-slate-200 bg-white hover:border-slate-300 shadow-xs hover:shadow-sm p-5 transition-all cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-semibold text-slate-400 w-5">
                    0{idx + 1}
                  </span>
                  <div className="w-13 h-13 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
                    <ModuleIconSvg id={mod.id} size={34} />
                  </div>
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={`rounded-md px-2 py-0.5 font-semibold border border-transparent ${mod.accent.badgeBg} ${mod.accent.badgeText}`}
                    >
                      {mod.subtitle}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {mod.durationLabel}
                    </span>
                    <span className="text-slate-300">·</span>
                    <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                      <Calculator className="w-3.5 h-3.5" />
                      {MODULE_TAG_LABEL[mod.id]}
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-900">{mod.title}</div>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{mod.tagline}</p>
                </div>

                <div className="shrink-0 flex items-center text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 transition-all">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {upcoming.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-0.5">
            Geplande modules
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {upcoming.map((mod) => (
              <div
                key={mod.id}
                className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-4 flex items-start gap-3"
              >
                <div className="shrink-0 rounded-lg bg-slate-50 border border-slate-200 p-1.5">
                  <ModuleIconSvg id={mod.id} size={30} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-slate-800">{mod.title}</h3>
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500">
                      <Lock className="w-3 h-3" />
                      Gepland
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{mod.tagline}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
