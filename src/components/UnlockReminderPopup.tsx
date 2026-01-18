import { Trophy, MessageSquare, Lock, X, Sparkles } from 'lucide-react';

export interface UnlockReminderPopupProps {
  trophyCount: number;
  reviewCount: number;
  onUnlock: () => void;
  onDismiss: () => void;
  onMaybeLater: () => void;
}

export function UnlockReminderPopup({
  trophyCount,
  reviewCount,
  onUnlock,
  onDismiss,
  onMaybeLater
}: UnlockReminderPopupProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-[16px] bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="backdrop-blur-[84px] bg-[rgba(20,20,20,0.95)] border border-[rgba(255,255,255,0.2)] rounded-[24px] p-[24px] max-w-[400px] w-full relative animate-in slide-in-from-bottom-4 duration-300 sm:slide-in-from-bottom-0">
        {/* Close Button */}
        <button
          onClick={onDismiss}
          className="absolute top-[16px] right-[16px] size-[32px] flex items-center justify-center rounded-full backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-white/10"
        >
          <X className="w-5 h-5 text-white/80" />
        </button>

        {/* Sparkle Icon */}
        <div className="flex justify-center mb-[16px]">
          <div className="relative">
            <div className="backdrop-blur-[84px] bg-gradient-to-br from-[#c391f3] to-[#277fa7] rounded-full p-[20px]">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            {/* Pulse Animation */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#c391f3] to-[#277fa7] opacity-30 animate-ping" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-[20px]">
          <p className="font-['Geist:Bold',sans-serif] font-bold text-[24px] text-white mb-[8px] tracking-[-0.72px]">
            You're Missing Out!
          </p>
          <p className="font-['Geist:Regular',sans-serif] text-[16px] text-white/80">
            See what others are saying about you
          </p>
        </div>

        {/* Stats Cards */}
        <div className="flex gap-[12px] mb-[24px]">
          {/* Trophies */}
          <div className="flex-1 backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[16px] p-[16px] relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10">
              <Trophy className="w-20 h-20 text-white transform rotate-12" />
            </div>
            <div className="relative z-10">
              <Trophy className="w-6 h-6 text-[#FFA928] mb-[8px]" />
              <p className="font-['Geist:Bold',sans-serif] font-bold text-[32px] text-white mb-[4px]">
                {trophyCount}
              </p>
              <p className="font-['Geist:Regular',sans-serif] text-[14px] text-white/70">
                {trophyCount === 1 ? 'Trophy' : 'Trophies'}
                <br />Locked
              </p>
            </div>
          </div>

          {/* Reviews */}
          <div className="flex-1 backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[16px] p-[16px] relative overflow-hidden">
            <div className="absolute top-0 right-0 opacity-10">
              <MessageSquare className="w-20 h-20 text-white transform rotate-12" />
            </div>
            <div className="relative z-10">
              <MessageSquare className="w-6 h-6 text-[#c391f3] mb-[8px]" />
              <p className="font-['Geist:Bold',sans-serif] font-bold text-[32px] text-white mb-[4px]">
                {reviewCount}
              </p>
              <p className="font-['Geist:Regular',sans-serif] text-[14px] text-white/70">
                {reviewCount === 1 ? 'Review' : 'Reviews'}
                <br />Hidden
              </p>
            </div>
          </div>
        </div>

        {/* Unlock Features List */}
        <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.1)] rounded-[12px] p-[16px] mb-[20px]">
          <p className="font-['Geist:SemiBold',sans-serif] text-[14px] text-white/90 mb-[12px]">
            Unlock to see:
          </p>
          <div className="space-y-[8px]">
            <div className="flex items-center gap-[8px]">
              <div className="w-[20px] h-[20px] rounded-full bg-gradient-to-r from-[#c391f3] to-[#277fa7] flex items-center justify-center shrink-0">
                <div className="w-[8px] h-[8px] rounded-full bg-white" />
              </div>
              <p className="font-['Onest:Regular',sans-serif] text-[14px] text-white/80">
                All trophies earned with full messages
              </p>
            </div>
            <div className="flex items-center gap-[8px]">
              <div className="w-[20px] h-[20px] rounded-full bg-gradient-to-r from-[#c391f3] to-[#277fa7] flex items-center justify-center shrink-0">
                <div className="w-[8px] h-[8px] rounded-full bg-white" />
              </div>
              <p className="font-['Onest:Regular',sans-serif] text-[14px] text-white/80">
                Complete reviews from your matches
              </p>
            </div>
            <div className="flex items-center gap-[8px]">
              <div className="w-[20px] h-[20px] rounded-full bg-gradient-to-r from-[#c391f3] to-[#277fa7] flex items-center justify-center shrink-0">
                <div className="w-[8px] h-[8px] rounded-full bg-white" />
              </div>
              <p className="font-['Onest:Regular',sans-serif] text-[14px] text-white/80">
                Unlimited messaging & premium features
              </p>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="space-y-[12px]">
          <button
            onClick={onUnlock}
            className="w-full h-[56px] bg-gradient-to-r from-[#c391f3] to-[#277fa7] rounded-[16px] flex items-center justify-center gap-[8px]"
          >
            <Lock className="w-5 h-5 text-white" />
            <p className="font-['Geist:Bold',sans-serif] font-bold text-[16px] text-white tracking-[-0.48px]">
              Unlock Now
            </p>
          </button>

          <button
            onClick={onMaybeLater}
            className="w-full h-[48px] backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[16px] flex items-center justify-center"
          >
            <p className="font-['Geist:SemiBold',sans-serif] text-[15px] text-white/80">
              Maybe Later
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
