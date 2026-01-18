import { X } from 'lucide-react';
import type { Trophy } from '../data/trophies';

interface TrophyDetailProps {
  trophy: Trophy;
  count?: number;
  isOpen: boolean;
  onClose: () => void;
  isLocked?: boolean;
}

export function TrophyDetail({ trophy, count, isOpen, onClose, isLocked = false }: TrophyDetailProps) {
  if (!isOpen) return null;
  
  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 animate-in fade-in duration-200"
      />

      {/* Modal */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-6 pointer-events-none animate-in zoom-in-95 duration-300"
      >
        <div className="bg-[#0A0F1E] border border-white/10 rounded-3xl max-w-md w-full p-8 pointer-events-auto relative overflow-hidden">
          {/* Background gradient effect */}
          <div
            className="absolute top-0 right-0 w-64 h-64 blur-[100px] opacity-30"
            style={{
              background: `radial-gradient(circle, ${trophy.color.primary}, transparent)`,
            }}
          />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
          >
            <X className="w-5 h-5 text-white/60" />
          </button>

          {/* Content */}
          <div className="relative z-10 space-y-6">
            {/* Trophy Icon */}
            <div className="flex flex-col items-center gap-4">
              {/* Premium gradient border */}
              <div className="relative" style={{ width: 'fit-content' }}>
                <div className="w-[136px] h-[136px] rounded-full p-[3px]" style={{
                  background: isLocked 
                    ? 'rgba(255, 255, 255, 0.1)' 
                    : 'linear-gradient(135deg, #C391F3 0%, #5B8FD9 50%, #3FB8AF 100%)'
                }}>
                  <div className="w-32 h-32 rounded-full relative flex items-center justify-center">
                    {/* Radial gradient background matching Figma */}
                    <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_#2D4461_0%,_#0F1419_70%)]" />

                    {isLocked ? (
                      <span className="text-6xl grayscale opacity-30 relative z-10">🔒</span>
                    ) : trophy.iconImage ? (
                      <img 
                        src={trophy.iconImage} 
                        alt={trophy.name}
                        className="w-20 h-20 object-contain relative z-10"
                      />
                    ) : (
                      <span className="text-6xl relative z-10">{trophy.icon}</span>
                    )}

                    {/* Locked overlay */}
                    {isLocked && (
                      <div className="absolute inset-0 rounded-full bg-black/40 z-10" />
                    )}

                    {/* Count Badge */}
                    {count !== undefined && count > 0 && !isLocked && (
                      <div
                        className="absolute -top-2 -right-2 w-10 h-10 rounded-full flex items-center justify-center font-['Geist:Bold',sans-serif] text-white shadow-lg z-20"
                        style={{
                          background: `linear-gradient(135deg, ${trophy.color.primary}, ${trophy.color.secondary})`,
                        }}
                      >
                        {count}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Premium glow effect */}
                {!isLocked && (
                  <div 
                    className="absolute inset-0 rounded-full opacity-50 blur-2xl pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${trophy.color.primary}, transparent 70%)`
                    }}
                  />
                )}
              </div>

              {/* Trophy Name */}
              <h2 className="text-white text-2xl font-['Onest:Bold',sans-serif] text-center">
                {trophy.name}
              </h2>
            </div>

            {/* Tagline */}
            {!isLocked && (
              <div
                className="text-center py-3 px-4 rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${trophy.color.primary}22, ${trophy.color.secondary}22)`,
                  border: `1px solid ${trophy.color.primary}44`,
                }}
              >
                <p className="text-white/90 text-sm font-['Geist:Medium',sans-serif] italic">
                  "{trophy.tagline}"
                </p>
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-white/60 text-xs font-['Geist:Bold',sans-serif] uppercase tracking-wider">
                {isLocked ? 'Locked' : 'Awarded For'}
              </h3>
              <p className="text-white/80 text-sm font-['Geist:Regular',sans-serif] leading-relaxed">
                {isLocked 
                  ? 'Upgrade to premium to see your trophies and the kind things people say about you.'
                  : trophy.description
                }
              </p>
            </div>

            {/* Stats (if not locked) */}
            {!isLocked && count !== undefined && (
              <div className="flex items-center justify-center gap-2 pt-4 border-t border-white/10">
                <span className="text-white/40 text-sm font-['Geist:Regular',sans-serif]">
                  You've received this trophy
                </span>
                <span
                  className="text-lg font-['Geist:Bold',sans-serif]"
                  style={{ color: trophy.color.primary }}
                >
                  {count} {count === 1 ? 'time' : 'times'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}