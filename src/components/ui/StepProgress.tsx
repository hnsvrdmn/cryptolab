import { Check } from 'lucide-react';

interface StepProgressProps {
  steps: { label: string }[];
  currentStep: number;
  onSelectStep: (index: number) => void;
}

export function StepProgress({ steps, currentStep, onSelectStep }: StepProgressProps) {
  const progressPercent = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="w-full space-y-2.5">
      {/* Slim continuous progress bar */}
      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
        <span>
          Stap <strong className="text-slate-900">{currentStep + 1}</strong> van {steps.length}
        </span>
        <span className="text-slate-700 font-semibold">{steps[currentStep]?.label}</span>
      </div>
      <div className="h-1 w-full rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full rounded-full bg-slate-900 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Compact step buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
        {steps.map((step, index) => {
          const active = index === currentStep;
          const done = index < currentStep;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => onSelectStep(index)}
              aria-label={`Stap ${index + 1}: ${step.label}`}
              className={`shrink-0 inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                active
                  ? 'bg-slate-900 text-white border-slate-900'
                  : done
                    ? 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    : 'bg-transparent text-slate-500 border-transparent hover:bg-slate-100 hover:text-slate-700'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-semibold ${
                  active
                    ? 'bg-white text-slate-900'
                    : done
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-slate-200 text-slate-600'
                }`}
              >
                {done ? <Check className="w-2.5 h-2.5 stroke-[2.75]" /> : index + 1}
              </span>
              <span className="hidden sm:inline">{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
