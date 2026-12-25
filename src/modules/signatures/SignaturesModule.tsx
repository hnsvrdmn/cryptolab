import { useState } from 'react';
import { Calculator, CheckSquare, FlaskConical, PenTool } from 'lucide-react';
import type { CryptoModuleProps } from '../types';
import { SignaturesStoryMode } from './SignaturesStoryMode';
import { SignaturesNumbersMode } from './SignaturesNumbersMode';
import { SignaturesSandboxMode } from './SignaturesSandboxMode';
import { SignaturesQuizMode } from './SignaturesQuizMode';

type TabId = 'story' | 'numbers' | 'sandbox' | 'quiz';

const TABS: { id: TabId; label: string; shortLabel: string; icon: typeof PenTool }[] = [
  { id: 'story', label: '1. Uitleg', shortLabel: 'Uitleg', icon: PenTool },
  { id: 'numbers', label: '2. Met cijfers', shortLabel: 'Cijfers', icon: Calculator },
  { id: 'sandbox', label: '3. Zelf testen', shortLabel: 'Testen', icon: FlaskConical },
  { id: 'quiz', label: '4. Quiz', shortLabel: 'Quiz', icon: CheckSquare },
];

export function SignaturesModule(_props: CryptoModuleProps) {
  const [activeTab, setActiveTab] = useState<TabId>('story');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-1 rounded-xl bg-slate-200/70 p-1 border border-slate-200">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center justify-center gap-1.5 h-10 px-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                active ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="hidden sm:inline truncate">{tab.label}</span>
              <span className="sm:hidden truncate">{tab.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {activeTab === 'story' && (
        <SignaturesStoryMode
          onGoToNumbers={() => setActiveTab('numbers')}
          onGoToSandbox={() => setActiveTab('sandbox')}
        />
      )}

      {activeTab === 'numbers' && (
        <SignaturesNumbersMode
          onGoToSandbox={() => setActiveTab('sandbox')}
          onGoToQuiz={() => setActiveTab('quiz')}
        />
      )}

      {activeTab === 'sandbox' && <SignaturesSandboxMode />}

      {activeTab === 'quiz' && <SignaturesQuizMode onGoToStory={() => setActiveTab('story')} />}
    </div>
  );
}

export default SignaturesModule;
