import { useState } from 'react';
import { Star, X } from 'lucide-react';

export interface RateMatchModalProps {
  matchName: string;
  matchAvatar: string;
  onSubmit: (rating: number, review: string) => void;
  onClose: () => void;
}

export function RateMatchModal({ matchName, matchAvatar, onSubmit, onClose }: RateMatchModalProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmit = () => {
    if (rating > 0) {
      onSubmit(rating, review);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="backdrop-blur-[84px] bg-[rgba(30,30,30,0.98)] border-t border-white/20 sm:border sm:rounded-[24px] w-full sm:max-w-[440px] p-[24px] relative animate-in slide-in-from-bottom-4 duration-300 sm:slide-in-from-bottom-0">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-[16px] right-[16px] size-[32px] flex items-center justify-center rounded-full backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-white/10"
        >
          <X className="w-5 h-5 text-white/80" />
        </button>

        {/* Match Info */}
        <div className="flex items-center gap-[12px] mb-[24px]">
          <img 
            src={matchAvatar} 
            alt={matchName}
            className="w-[48px] h-[48px] rounded-full object-cover"
          />
          <div>
            <p className="font-['Onest:SemiBold',sans-serif] text-[18px] text-white">
              {matchName}
            </p>
            <p className="font-['Geist:Regular',sans-serif] text-[14px] text-white/60">
              Rate your connection
            </p>
          </div>
        </div>

        {/* Title */}
        <p className="font-['Geist:Bold',sans-serif] font-bold text-[24px] text-center text-white mb-[24px]">
          Rate Your Match
        </p>

        {/* Star Rating */}
        <div className="flex justify-center gap-[8px] mb-[24px]">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="transition-transform hover:scale-110 active:scale-95"
            >
              <Star
                className={`w-12 h-12 transition-colors ${
                  star <= (hoverRating || rating)
                    ? 'fill-[#FFA928] text-[#FFA928]'
                    : 'text-white/20'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Review Text Area */}
        <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.2)] rounded-[16px] p-[16px] mb-[24px]">
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            placeholder="Write your review here..."
            className="w-full h-[160px] bg-transparent font-['Onest:Regular',sans-serif] text-[16px] text-white placeholder:text-white/40 outline-none resize-none"
            maxLength={500}
          />
          <p className="font-['Geist:Regular',sans-serif] text-[12px] text-white/40 text-right mt-[8px]">
            {review.length}/500
          </p>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0}
          className={`w-full h-[60px] bg-gradient-to-r from-[#c391f3] to-[#277fa7] rounded-[80px] flex items-center justify-center transition-opacity ${
            rating === 0 ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <p className="font-['Geist:Bold',sans-serif] font-bold text-[16px] text-white">
            Next
          </p>
        </button>
      </div>
    </div>
  );
}
