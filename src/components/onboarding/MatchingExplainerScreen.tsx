import { Button } from '../ui/button';

type MatchingExplainerScreenProps = {
  onComplete: () => void;
};

export function MatchingExplainerScreen({ onComplete }: MatchingExplainerScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/15 blur-[100px] rounded-full" />
      
      <div className="max-w-md w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-3">
            How Matching Works
          </h1>
          <p className="text-white/70 text-lg">
            Connection through shared experience
          </p>
        </div>

        {/* Explanation Cards */}
        <div className="space-y-5 mb-10">
          {/* Only Similarities */}
          <div className="backdrop-blur-xl bg-white/5 border border-cyan-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4 mb-3">
              <div className="text-3xl">👁️</div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">See Only What You Share</h3>
                <p className="text-cyan-200/70 text-sm mb-3">Never the differences</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              When you view someone's profile, you'll only see the Dark and Light Matters you 
              have in common. This creates a foundation of mutual understanding without judgment.
            </p>
            
            {/* Visual example */}
            <div className="mt-4 pt-4 border-t border-white/10">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-purple-400"></div>
                  <span className="text-white/60">Shared: Anxiety, Burnout</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                  <span className="text-white/60">Shared: Yoga, Nature, Writing</span>
                </div>
              </div>
            </div>
          </div>

          {/* Match Percentage */}
          <div className="backdrop-blur-xl bg-white/5 border border-purple-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4 mb-3">
              <div>
                <h3 className="text-white font-bold text-lg mb-1">Your Constellation</h3>
                <p className="text-purple-200/70 text-sm mb-3">Discover your matches</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              We'll show you people with high match percentages based on shared matters. 
              The more you have in common, the stronger the connection potential.
            </p>
          </div>

          {/* Privacy & Safety */}
          <div className="backdrop-blur-xl bg-white/5 border border-yellow-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4 mb-3">
              <div className="text-3xl">🔒</div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">Safe & Authentic</h3>
                <p className="text-yellow-200/70 text-sm mb-3">Protected vulnerability</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Your matters are only shared with matched connections. Everyone here is seeking 
              genuine connection, not perfection. Be yourself, be kind, and be real.
            </p>
          </div>

          {/* Trophy System Preview */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4 mb-3">
              <div className="text-3xl">🏆</div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">Earn Trophies</h3>
                <p className="text-yellow-200/70 text-sm mb-3">Kindness is recognized</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              When you help others, they can award you trophies. Each trophy represents a different 
              kind of impact - from being a wise guide to bringing joy. Unlock Premium to see your trophies!
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <Button
          onClick={onComplete}
          className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white py-6 text-lg rounded-2xl font-semibold"
        >
          Enter Your Constellation ✨
        </Button>

        {/* Progress indicator */}
        <div className="mt-8 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-300"></div>
        </div>
      </div>
    </div>
  );
}