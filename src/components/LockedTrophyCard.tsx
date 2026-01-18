import { Lock } from 'lucide-react';

export interface LockedTrophyCardProps {
  trophyType: string;
  trophyIcon: string;
  trophyIconImage?: string; // New: gradient icon image
  previewText: string; // First 3 words of the message
  giverName: string;
  onUnlock: () => void;
}

export function LockedTrophyCard({ 
  trophyType, 
  trophyIcon,
  trophyIconImage, 
  previewText, 
  giverName,
  onUnlock 
}: LockedTrophyCardProps) {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[16px] p-[20px] relative overflow-hidden">
      {/* Locked Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm z-10 rounded-[16px]" />
      
      {/* Lock Icon */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="backdrop-blur-[84px] bg-[rgba(255,255,255,0.12)] border border-white/20 rounded-full p-[16px]">
          <Lock className="w-8 h-8 text-white" />
        </div>
      </div>

      {/* Trophy Content (Blurred) */}
      <div className="flex gap-[16px] items-start relative">
        {/* Trophy Icon with premium gradient border */}
        <div className="shrink-0 opacity-50">
          <div className="relative" style={{ width: 'fit-content' }}>
            {/* Gradient border */}
            <div className="w-[66px] h-[66px] rounded-full p-[3px]" style={{
              background: 'rgba(255, 255, 255, 0.15)'
            }}>
              <div className="size-[60px] rounded-full relative overflow-hidden flex items-center justify-center">
                {/* Radial gradient background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2D4461_0%,_#0F1419_70%)]" />
                {/* Trophy image */}
                {trophyIconImage ? (
                  <img 
                    src={trophyIconImage} 
                    alt={trophyType}
                    className="w-10 h-10 object-contain relative z-10"
                  />
                ) : (
                  <span className="text-[32px] leading-none relative z-10">{trophyIcon}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Trophy Details */}
        <div className="flex-1 space-y-[8px]">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-['Geist:SemiBold',sans-serif] font-semibold text-[18px] text-white opacity-50">
                {trophyType}
              </p>
              <p className="font-['Geist:Regular',sans-serif] text-[14px] text-white/60 opacity-50">
                from {giverName}
              </p>
            </div>
          </div>

          {/* Preview Text (First 3 Words) + Blurred */}
          <div className="space-y-[4px]">
            <p className="font-['Onest:Regular',sans-serif] text-[15px] text-white">
              {previewText}
              <span className="text-white/30 ml-1">
                ████████████████████████...
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Unlock Button */}
      <button
        onClick={onUnlock}
        className="absolute bottom-[16px] right-[16px] z-20 backdrop-blur-[42px] bg-gradient-to-r from-[#c391f3] to-[#277fa7] px-[16px] py-[8px] rounded-[20px] border border-white/20"
      >
        <p className="font-['Geist:SemiBold',sans-serif] text-[14px] text-white">
          Unlock
        </p>
      </button>
    </div>
  );
}