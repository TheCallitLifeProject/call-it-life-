
interface ExplainMattersScreenProps {
  onNext: () => void;
}

export function ExplainMattersScreen({ onNext }: ExplainMattersScreenProps) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-between px-5 pb-12 pt-20">
      {/* Header */}
      <div
        className="w-full max-w-[388px] animate-in fade-in slide-in-from-top-4 duration-500"
      >
        <h1 className="text-[32px] leading-tight text-white">
          Your Life Map
        </h1>
        <p className="mt-3 text-[16px] text-white/60">
          Everyone has struggles and passions. Sharing both is what makes us human.
        </p>
      </div>

      {/* Content Cards */}
      <div className="flex w-full max-w-[388px] flex-col gap-6">
        {/* Dark Matters Card */}
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl animate-in fade-in slide-in-from-left-4 duration-500 delay-200"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-purple-500/20 to-purple-700/20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#C391F3" strokeWidth="2" />
                <path d="M12 7v6m0 4h.01" stroke="#C391F3" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <h3 className="text-[20px] text-white">Dark Matters</h3>
          </div>
          <p className="text-[15px] leading-relaxed text-white/70">
            The challenges you're facing. The battles you're fighting. The parts of life that feel heavy. You're not alone in them.
          </p>
        </div>

        {/* Light Matters Card */}
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl animate-in fade-in slide-in-from-right-4 duration-500 delay-300"
        >
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-500/20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L15 9L22 10L17 15L18 22L12 18.5L6 22L7 15L2 10L9 9L12 2Z" fill="#277FA7" />
              </svg>
            </div>
            <h3 className="text-[20px] text-white">Light Matters</h3>
          </div>
          <p className="text-[15px] leading-relaxed text-white/70">
            What lights you up. What you're passionate about. The things that make life worth living. Share what makes you, you.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div
        className="w-full max-w-[388px] animate-in fade-in slide-in-from-bottom-4 duration-500 delay-500"
      >
        <button
          onClick={onNext}
          className="h-[60px] w-full rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7] px-10 py-5"
        >
          <span className="text-[16px] text-white">
            Create My Life Map
          </span>
        </button>
        <p className="mt-4 text-center text-[13px] text-white/40">
          You can always change these later
        </p>
      </div>
    </div>
  );
}
