import { ChevronLeft } from 'lucide-react';

interface LifeMapScreenProps {
  darkMatters: string[];
  lightMatters: string[];
  onNext: () => void;
  onBack: () => void;
}

export function LifeMapScreen({
  darkMatters,
  lightMatters,
  onNext,
  onBack,
}: LifeMapScreenProps) {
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
        
        <h1 className="mb-2 text-[28px] text-white">Your Life Map</h1>
        <p className="text-[15px] text-white/60">
          Here's your unique combination. This is what makes you, you.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="mb-8 flex gap-2">
        <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7]" />
        <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7]" />
        <div className="h-1 flex-1 rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7]" />
      </div>

      {/* Life Map Visualization */}
      <div className="mb-6 flex-1 overflow-y-auto">
        {/* Dark Matters Section */}
        <div className="mb-8">
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/20 to-purple-700/20">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#C391F3" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="text-[18px] text-white">Dark Matters</h3>
            <span className="ml-auto text-[14px] text-white/40">
              {darkMatters.length}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {darkMatters.map((matter) => (
              <div
                key={matter}
                className="rounded-full bg-gradient-to-r from-purple-500/20 to-purple-700/20 px-4 py-2 ring-1 ring-purple-500/30"
              >
                <span className="text-[14px] text-white">{matter}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="relative mb-8 flex items-center">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="mx-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#C391F3] to-[#277FA7]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 4v16m-8-8h16"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* Light Matters Section */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15 9L22 10L17 15L18 22L12 18.5L6 22L7 15L2 10L9 9L12 2Z" fill="#277FA7" />
              </svg>
            </div>
            <h3 className="text-[18px] text-white">Light Matters</h3>
            <span className="ml-auto text-[14px] text-white/40">
              {lightMatters.length}
            </span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {lightMatters.map((matter) => (
              <div
                key={matter}
                className="rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 px-4 py-2 ring-1 ring-blue-500/30"
              >
                <span className="text-[14px] text-white">{matter}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="mb-6 rounded-2xl bg-white/5 p-4 backdrop-blur-sm">
        <p className="text-center text-[13px] leading-relaxed text-white/60">
          We'll match you with people who share similar matters. You'll only see what you have in common—creating genuine connections built on shared experiences.
        </p>
      </div>

      {/* Continue Button */}
      <button
        onClick={onNext}
        className="h-[60px] w-full rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7] px-10 py-5"
      >
        <span className="text-[16px] text-white">Continue to Profile</span>
      </button>
    </div>
  );
}
