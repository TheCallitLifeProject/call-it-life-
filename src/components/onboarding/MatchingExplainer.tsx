interface MatchingExplainerProps {
  onFinish: () => void;
  onBack: () => void;
}

export function MatchingExplainer({ onFinish, onBack }: MatchingExplainerProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="max-w-lg w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-[#C391F3] to-[#277FA7] flex items-center justify-center text-3xl">
            🤝
          </div>
          <h2 className="text-3xl font-bold text-white text-center font-['Onest:Bold',sans-serif]">
            How Matching Works
          </h2>
          <p className="text-white/60 text-base font-['Geist:Regular',sans-serif] max-w-md mx-auto">
            the Call It Life project is different. Here's what makes us special.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="space-y-4">
          <FeatureCard
            emoji="👀"
            title="Only See Common Ground"
            description="You'll only see the matters you share with others. No full profiles, no comparisons, just connection points."
          />
          
          <FeatureCard
            emoji="🏆"
            title="Earn Trophies for Kindness"
            description="Be an awesome human and others will give you accolades. Collect trophies like 'Wise Owl' or 'Heart of Gold.'"
          />
          
          <FeatureCard
            emoji="🔒"
            title="Your Trophies Are Locked"
            description="You can't see your own trophies or reviews... unless you unlock the premium experience. Stay humble, stay real."
            highlight
          />
        </div>

        {/* Privacy note */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
          <p className="text-white/60 text-xs font-['Geist:Regular',sans-serif] leading-relaxed">
            💡 <span className="text-white/80">Pro tip:</span> The more authentic you are, 
            the better your matches. This isn't about being perfect—it's about being real.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4">
          <button
            onClick={onFinish}
            className="w-full py-4 px-8 rounded-full bg-gradient-to-r from-[#C391F3] to-[#277FA7] text-white font-['Geist:Bold',sans-serif] text-lg tracking-tight shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
          >
            Start Connecting
          </button>
          <button
            onClick={onBack}
            className="text-white/50 text-sm font-['Geist:Regular',sans-serif] hover:text-white/70 transition-colors"
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  emoji: string;
  title: string;
  description: string;
  highlight?: boolean;
}

function FeatureCard({ emoji, title, description, highlight }: FeatureCardProps) {
  return (
    <div
      className={`p-5 rounded-2xl border backdrop-blur-sm ${
        highlight 
          ? 'bg-gradient-to-br from-[#C391F3]/10 to-[#277FA7]/10 border-[#C391F3]/30' 
          : 'bg-white/5 border-white/10'
      }`}
    >
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-2xl shrink-0">
          {emoji}
        </div>
        <div className="space-y-1">
          <h3 className="text-white text-base font-['Onest:SemiBold',sans-serif]">
            {title}
          </h3>
          <p className="text-white/60 text-sm font-['Geist:Regular',sans-serif] leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}