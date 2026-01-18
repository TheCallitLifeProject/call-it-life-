import { useState } from 'react';
import { X, Plus, ChevronLeft } from 'lucide-react';

interface SelectDarkMattersScreenProps {
  selectedMatters: string[];
  onUpdate: (matters: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const SUGGESTED_DARK_MATTERS = [
  'Anxiety',
  'Depression',
  'Loneliness',
  'Grief & Loss',
  'Financial Stress',
  'Career Uncertainty',
  'Relationship Issues',
  'Health Challenges',
  'Addiction Recovery',
  'Self-Doubt',
  'Burnout',
  'Family Conflict',
  'Identity Struggles',
  'Trauma',
  'Chronic Pain',
  'Social Anxiety',
];

export function SelectDarkMattersScreen({
  selectedMatters,
  onUpdate,
  onNext,
  onBack,
}: SelectDarkMattersScreenProps) {
  const [customMatter, setCustomMatter] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  const toggleMatter = (matter: string) => {
    if (selectedMatters.includes(matter)) {
      onUpdate(selectedMatters.filter((m) => m !== matter));
    } else {
      onUpdate([...selectedMatters, matter]);
    }
  };

  const addCustomMatter = () => {
    if (customMatter.trim() && !selectedMatters.includes(customMatter.trim())) {
      onUpdate([...selectedMatters, customMatter.trim()]);
      setCustomMatter('');
      setShowCustomInput(false);
    }
  };

  return (
    <div className="flex h-full w-full flex-col px-5 pb-6 pt-16">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={onBack}
          className="mb-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/5"
        >
          <ChevronLeft className="h-5 w-5 text-white" />
        </button>
        
        <div className="mb-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/20 to-purple-700/20">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" stroke="#C391F3" strokeWidth="2" />
            </svg>
          </div>
          <h1 className="text-[28px] text-white">Dark Matters</h1>
        </div>
        
        <p className="text-[15px] text-white/60">
          Select the struggles you're facing. It's okay to choose multiple—most of us do.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="mb-6 flex gap-2">
        <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7]" />
        <div className="h-1 flex-1 rounded-full bg-white/10" />
        <div className="h-1 flex-1 rounded-full bg-white/10" />
      </div>

      {/* Selected Count */}
      {selectedMatters.length > 0 && (
        <div className="mb-4 text-center">
          <span className="text-[14px] text-white/60">
            {selectedMatters.length} selected
          </span>
        </div>
      )}

      {/* Matters Grid - Scrollable */}
      <div className="mb-6 flex-1 overflow-y-auto">
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_DARK_MATTERS.map((matter) => (
            <button
              key={matter}
              onClick={() => toggleMatter(matter)}
              className={`relative overflow-hidden rounded-full px-5 py-3 transition-all animate-in fade-in zoom-in-95 duration-300 ${
                selectedMatters.includes(matter)
                  ? 'bg-gradient-to-r from-purple-500/30 to-purple-700/30 ring-1 ring-purple-500/50'
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              <span className="text-[14px] text-white">{matter}</span>
            </button>
          ))}
          
          {/* Custom Matters */}
          {selectedMatters
            .filter((m) => !SUGGESTED_DARK_MATTERS.includes(m))
            .map((matter) => (
              <div
                key={matter}
                className="relative flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-purple-500/30 to-purple-700/30 px-5 py-3 ring-1 ring-purple-500/50 animate-in fade-in zoom-in-95 duration-300"
              >
                <span className="text-[14px] text-white">{matter}</span>
                <button
                  onClick={() => toggleMatter(matter)}
                  className="flex h-4 w-4 items-center justify-center rounded-full bg-white/20"
                >
                  <X className="h-3 w-3 text-white" />
                </button>
              </div>
            ))}

          {/* Add Custom Button */}
          {!showCustomInput && (
            <button
              onClick={() => setShowCustomInput(true)}
              className="flex items-center gap-2 rounded-full bg-white/5 px-5 py-3 hover:bg-white/10"
            >
              <Plus className="h-4 w-4 text-white/60" />
              <span className="text-[14px] text-white/60">Add your own</span>
            </button>
          )}
        </div>

        {/* Custom Input */}
        {showCustomInput && (
          <div
            className="mt-4 animate-in fade-in slide-in-from-top-2 duration-300"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={customMatter}
                onChange={(e) => setCustomMatter(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addCustomMatter()}
                placeholder="Type your own..."
                className="flex-1 rounded-full bg-white/5 px-5 py-3 text-[14px] text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-purple-500/50"
                autoFocus
              />
              <button
                onClick={addCustomMatter}
                disabled={!customMatter.trim()}
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7] disabled:opacity-40"
              >
                <Plus className="h-5 w-5 text-white" />
              </button>
              <button
                onClick={() => {
                  setShowCustomInput(false);
                  setCustomMatter('');
                }}
                className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-white/5"
              >
                <X className="h-5 w-5 text-white" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Continue Button */}
      <button
        onClick={onNext}
        disabled={selectedMatters.length === 0}
        className="h-[60px] w-full rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7] px-10 py-5 disabled:opacity-40"
      >
        <span className="text-[16px] text-white">Continue</span>
      </button>
    </div>
  );
}