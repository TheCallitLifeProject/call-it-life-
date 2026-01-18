import { Button } from '../ui/button';
import { Logo } from '../Logo';
import type { Matter } from '../../data/matters';

type LifeMapPreviewProps = {
  darkMatters: Matter[];
  lightMatters: Matter[];
  onNext: () => void;
  onBack?: () => void;
};

export function LifeMapPreview({ darkMatters, lightMatters, onNext, onBack }: LifeMapPreviewProps) {
  return (
    <div className="min-h-screen flex flex-col px-6 pt-8 pb-32 relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/15 blur-[100px] rounded-full" />
      
      <div className="max-w-md w-full mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            {/* Gradient circular border */}
            <div className="relative p-1 rounded-full" style={{
              background: 'linear-gradient(135deg, #C391F3 0%, #5B8FD9 50%, #3FB8AF 100%)'
            }}>
              {/* Inner dark background */}
              <div className="rounded-full p-3 flex items-center justify-center" style={{
                background: 'radial-gradient(circle at center, rgba(45, 68, 97, 0.8) 0%, rgba(15, 20, 25, 0.95) 70%)',
                backdropFilter: 'blur(20px)'
              }}>
                <div className="w-16 h-16 flex items-center justify-center">
                  <Logo size="md" showText={false} />
                </div>
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Your Life Map
          </h1>
          <p className="text-white/60">
            This is how you'll connect with others
          </p>
        </div>

        {/* Life Map Visualization */}
        <div className="space-y-6 mb-8">
          {/* Light Matters Section */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/30 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">☀️</div>
              <div>
                <h2 className="text-white font-bold text-lg">Your Light Matters</h2>
                <p className="text-purple-200/60 text-sm">The passions that light you up</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {lightMatters.map((matter, index) => (
                <div
                  key={matter.id}
                  className="flex items-center gap-3 backdrop-blur-xl bg-purple-500/20 border border-purple-400/30 rounded-2xl p-4"
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${index * 0.1}s backwards`
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-purple-500/30 border border-purple-400/50 flex items-center justify-center text-white font-semibold text-sm">
                    {index + 1}
                  </div>
                  <span className="text-white font-medium">{matter.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dark Matters Section */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border border-cyan-500/30 rounded-3xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="text-3xl">🌑</div>
              <div>
                <h2 className="text-white font-bold text-lg">Your Dark Matters</h2>
                <p className="text-cyan-200/60 text-sm">The challenges you're navigating</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {darkMatters.map((matter, index) => (
                <div
                  key={matter.id}
                  className="flex items-center gap-3 backdrop-blur-xl bg-cyan-500/20 border border-cyan-400/30 rounded-2xl p-4"
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${(index + lightMatters.length) * 0.1}s backwards`
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-cyan-500/30 border border-cyan-400/50 flex items-center justify-center text-white font-semibold text-sm">
                    {index + 1}
                  </div>
                  <span className="text-white font-medium">{matter.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Info Card */}
          <div className="backdrop-blur-xl bg-white/5 border border-cyan-500/30 rounded-2xl p-5">
            <div className="flex gap-3">
              <div className="text-2xl">✨</div>
              <div>
                <p className="text-white/80 text-sm leading-relaxed">
                  Your Life Map is unique to you. We'll match you with people who share your 
                  specific Dark and Light Matters, creating connections built on genuine understanding.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="flex gap-3">
          {onBack && (
            <Button
              onClick={onBack}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10"
            >
              Back
            </Button>
          )}
          <Button
            onClick={onNext}
            className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white py-6 text-lg rounded-2xl"
          >
            Continue
          </Button>
        </div>

        {/* Progress indicator */}
        <div className="mt-8 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-purple-500"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-500"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-300"></div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}