import { Suspense, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CRYPTO_MODULES } from './modules/registry';
import type { CryptoModuleId } from './modules/types';
import { HomeView } from './pages/HomeView';

export function App() {
  const [activeModuleId, setActiveModuleId] = useState<CryptoModuleId | null>(null);

  const activeModule = activeModuleId
    ? CRYPTO_MODULES.find((m) => m.id === activeModuleId && m.component)
    : undefined;

  const ActiveComponent = activeModule?.component;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {activeModule ? (
            <button
              type="button"
              onClick={() => setActiveModuleId(null)}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Overzicht</span>
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="CryptoLab" className="w-7 h-7 rounded-lg" />
              <span className="font-semibold text-base tracking-tight text-slate-900">
                CryptoLab
              </span>
            </div>
          )}

          {activeModule ? (
            <div className="text-right truncate">
              <div className="text-sm font-semibold text-slate-900 truncate">
                {activeModule.title}
              </div>
              <div className="hidden sm:block text-[11px] text-slate-500">
                {activeModule.subtitle}
              </div>
            </div>
          ) : (
            <span className="text-xs font-medium text-slate-500">
              5 modules · Mobiel &amp; desktop
            </span>
          )}
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-4xl px-4 sm:px-6 py-6 sm:py-8">
        {activeModule && ActiveComponent ? (
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
                Module laden…
              </div>
            }
          >
            <ActiveComponent onBack={() => setActiveModuleId(null)} />
          </Suspense>
        ) : (
          <HomeView onSelectModule={setActiveModuleId} />
        )}
      </main>

      <footer className="border-t border-slate-200/80 py-4 text-center text-xs text-slate-400 px-4">
        CryptoLab — Modulaire leerapp over cryptografie.
      </footer>
    </div>
  );
}

export default App;
