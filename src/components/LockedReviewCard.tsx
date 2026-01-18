import { Star, Lock } from 'lucide-react';

export interface LockedReviewCardProps {
  reviewerName: string;
  reviewerAvatar: string;
  rating: number;
  previewText: string; // First 3 words
  date: string;
  onUnlock: () => void;
}

export function LockedReviewCard({
  reviewerName,
  reviewerAvatar,
  rating,
  previewText,
  date,
  onUnlock
}: LockedReviewCardProps) {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[16px] p-[16px] relative">
      {/* Reviewer Info */}
      <div className="flex items-center gap-[12px] mb-[12px]">
        <img 
          src={reviewerAvatar} 
          alt={reviewerName}
          className="w-[40px] h-[40px] rounded-full object-cover opacity-50"
        />
        <div className="flex-1">
          <p className="font-['Onest:SemiBold',sans-serif] text-[16px] text-white opacity-50">
            {reviewerName}
          </p>
          <p className="font-['Geist:Regular',sans-serif] text-[12px] text-white/60">
            {date}
          </p>
        </div>
        <Lock className="w-5 h-5 text-white/60" />
      </div>

      {/* Star Rating */}
      <div className="flex gap-[4px] mb-[12px]">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-5 h-5 ${
              star <= rating
                ? 'fill-[#FFA928] text-[#FFA928]'
                : 'text-white/20'
            } opacity-50`}
          />
        ))}
      </div>

      {/* Review Text Preview */}
      <div className="relative">
        <p className="font-['Onest:Regular',sans-serif] text-[15px] text-white mb-[12px]">
          {previewText}
          <span className="text-white/20 ml-1">
            ████████████████████████████████████████...
          </span>
        </p>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 pointer-events-none" />
      </div>

      {/* Unlock Button */}
      <button
        onClick={onUnlock}
        className="w-full backdrop-blur-[42px] bg-gradient-to-r from-[#c391f3] to-[#277fa7] h-[44px] rounded-[12px] flex items-center justify-center gap-[8px] mt-[8px]"
      >
        <Lock className="w-4 h-4 text-white" />
        <p className="font-['Geist:SemiBold',sans-serif] text-[14px] text-white">
          Unlock to Read Full Review
        </p>
      </button>
    </div>
  );
}
