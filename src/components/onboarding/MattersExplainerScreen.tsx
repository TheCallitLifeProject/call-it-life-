import { Button } from '../ui/button';

type MattersExplainerScreenProps = {
  onContinue: () => void;
};

export function MattersExplainerScreen({ onContinue }: MattersExplainerScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/15 blur-[100px] rounded-full" />
      
      <div className="max-w-md w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-5xl mb-4">🗺️</div>
          <h1 className="text-3xl font-bold text-white mb-3">
            Create Your Life Map
          </h1>
          <p className="text-white/70 text-lg">
            The key to authentic connection
          </p>
        </div>

        {/* Explanation Cards */}
        <div className="space-y-6 mb-12">
          {/* Dark Matters */}
          <div className="backdrop-blur-xl bg-white/5 border border-purple-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4 mb-3">
              <div className="text-3xl">🌑</div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">Dark Matters</h3>
                <p className="text-purple-300/80 text-sm">Your struggles and challenges</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              These are the hard parts of life you're navigating - anxiety, grief, career struggles, 
              health challenges, and more. Sharing your Dark Matters helps you find others who truly 
              understand your journey.
            </p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-white/50 text-xs italic">
                Choose 3-5 Dark Matters that resonate with you
              </p>
            </div>
          </div>

          {/* Light Matters */}
          <div className="backdrop-blur-xl bg-white/5 border border-yellow-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4 mb-3">
              <div className="text-3xl">☀️</div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">Light Matters</h3>
                <p className="text-yellow-300/80 text-sm">Your passions and joys</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              These are the things that light you up - hobbies, interests, activities that bring you 
              peace or excitement. Your Light Matters show what helps you thrive and what you'd love 
              to share with others.
            </p>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-white/50 text-xs italic">
                Choose 3-5 Light Matters that bring you joy
              </p>
            </div>
          </div>

          {/* Why it matters */}
          <div className="backdrop-blur-xl bg-white/5 border border-cyan-500/30 rounded-3xl p-6">
            <div className="flex items-start gap-4 mb-3">
              <div className="text-3xl">✨</div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">The Magic</h3>
                <p className="text-cyan-300/80 text-sm">Connection through authenticity</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              We match you with people who share your specific Dark and Light Matters. You'll only 
              see what you have in common - never the differences. This creates a foundation of 
              genuine understanding and shared experience.
            </p>
          </div>
        </div>

        {/* Continue Button */}
        <Button
          onClick={onContinue}
          className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white py-6 text-lg rounded-2xl"
        >
          I'm Ready to Create My Map
        </Button>

        {/* Progress indicator */}
        <div className="mt-8 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
        </div>
      </div>
    </div>
  );
}