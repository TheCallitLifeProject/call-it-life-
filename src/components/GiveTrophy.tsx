import { useState } from 'react';
import { X, HelpCircle } from 'lucide-react';
import imgHeartOfGold from "figma:asset/02ad6b5f64adfd32a080fc60032c93f64deec9c3.png";
import imgLimitBreaker from "figma:asset/eafa66efb99316dd3a5af3294dc34e39fdd1a47d.png";
import imgIdeaMachine from "figma:asset/9f2917ef8333c69953303599b75b3c8f0afc1a98.png";
import imgLaughterLegend from "figma:asset/e450832c5727c809d45f207857a6e77a0fb8c2a6.png";
import imgRisingPhoenix from "figma:asset/5b5a7bbb5043fe37a7fc37d88a6ab2fa702d475d.png";
import imgUnsungHero from "figma:asset/aab33ffe4f11b4903b3fdecf68e765be16c6ace2.png";
import imgWiseOwl from "figma:asset/f0a2b12683fb13d7d2f8af906be53f6a547708e6.png";
import imgHypeMaster from "figma:asset/ed018fccbae9c5f6fb3a41a8b3a4794b1f931ec6.png";

interface Trophy {
  id: string;
  name: string;
  icon: string;
  image: string;
  description: string;
}

const trophies: Trophy[] = [
  { 
    id: 'wise-owl' as const, 
    name: 'Wise Owl', 
    icon: 'owl',
    image: imgWiseOwl,
    description: 'For the person who consistently offers thoughtful, insightful advice or perspectives'
  },
  { 
    id: 'unsung-hero' as const, 
    name: 'Unsung Hero', 
    icon: 'hero',
    image: imgUnsungHero,
    description: 'For the person who quietly does amazing work without seeking recognition'
  },
  { 
    id: 'rising-phoenix' as const, 
    name: 'Rising Phoenix', 
    icon: 'flame',
    image: imgRisingPhoenix,
    description: 'For someone who has overcome challenges and emerged stronger'
  },
  { 
    id: 'hype-master' as const, 
    name: 'Hype Master', 
    icon: 'sparkles',
    image: imgHypeMaster,
    description: 'For the person who always cheers others on and boosts morale'
  },
  { 
    id: 'heart-of-gold' as const, 
    name: 'Heart of Gold', 
    icon: 'heart',
    image: imgHeartOfGold,
    description: 'For the person who goes above and beyond to help others'
  },
  { 
    id: 'idea-machine' as const, 
    name: 'Idea Machine', 
    icon: 'lightbulb',
    image: imgIdeaMachine,
    description: 'For the person who constantly comes up with innovative and creative ideas'
  },
  { 
    id: 'laughter-legend' as const, 
    name: 'Laughter Legend', 
    icon: 'smile',
    image: imgLaughterLegend,
    description: 'For the person who brings joy and laughter to the group'
  },
  { 
    id: 'limit-breaker' as const, 
    name: 'Limit Breaker', 
    icon: 'rocket',
    image: imgLimitBreaker,
    description: 'For someone who consistently pushes boundaries and exceeds expectations'
  },
];

interface GiveTrophyProps {
  recipientName: string;
  onClose: () => void;
  onSubmit: (trophyId: string, message?: string) => void;
}

export function GiveTrophy({ recipientName, onClose, onSubmit }: GiveTrophyProps) {
  const [selectedTrophy, setSelectedTrophy] = useState<string | null>(null);
  const [showInfo, setShowInfo] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (selectedTrophy) {
      onSubmit(selectedTrophy, message || undefined);
      onClose();
    }
  };

  const handleLeaveReview = () => {
    onSubmit('', message || undefined);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-end md:items-center justify-center z-50 p-0 md:p-4">
      <div className="bg-[#0a0a0a] w-full max-w-[430px] h-full md:h-auto md:max-h-[90vh] md:rounded-[32px] relative overflow-y-auto">
        {/* Background gradient effects */}
        <div className="absolute flex h-[195.363px] items-center justify-center left-[171px] top-[200px] w-[626.238px] pointer-events-none overflow-hidden" style={{ '--transform-inner-width': '0', '--transform-inner-height': '0' } as React.CSSProperties}>
          <div className="flex-none rotate-[9.91deg]">
            <div className="h-[90px] relative w-[620px]">
              <div className="absolute inset-[-104.44%_-15.16%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 808 278">
                  <g filter="url(#filter0_f_trophy)" opacity="0.2">
                    <ellipse cx="404" cy="139" fill="#C391F3" rx="310" ry="45" />
                  </g>
                  <defs>
                    <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="278" id="filter0_f_trophy" width="808" x="0" y="0">
                      <feFlood floodOpacity="0" result="BackgroundImageFix" />
                      <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                      <feGaussianBlur result="effect1_foregroundBlur_trophy" stdDeviation="47" />
                    </filter>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 size-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors z-10"
        >
          <X className="w-5 h-5 text-white" />
        </button>

        {/* Content */}
        <div className="p-6 pt-16 pb-8 relative z-10">
          {/* Title */}
          <h2 className="font-['Geist:SemiBold',sans-serif] font-semibold text-[24px] tracking-[-0.72px] text-white text-center mb-8">
            Give a Trophie
          </h2>

          {/* Trophy Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            {trophies.map((trophy) => (
              <div key={trophy.id} className="relative">
                <button
                  onClick={() => setSelectedTrophy(trophy.id)}
                  className={`w-full backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] rounded-[16px] p-4 transition-all ${
                    selectedTrophy === trophy.id
                      ? 'border-2 border-[#C391F3] shadow-lg shadow-purple-500/20'
                      : 'border border-[rgba(255,255,255,0.2)] hover:border-[rgba(255,255,255,0.4)]'
                  }`}
                >
                  <div className="flex flex-col items-center gap-3">
                    {/* Trophy Icon with premium gradient border */}
                    <div className="relative" style={{ width: 'fit-content' }}>
                      {/* Gradient border */}
                      <div className="w-[96px] h-[96px] rounded-full p-[3px]" style={{
                        background: selectedTrophy === trophy.id
                          ? 'linear-gradient(135deg, #C391F3 0%, #5B8FD9 50%, #3FB8AF 100%)'
                          : 'rgba(255, 255, 255, 0.15)'
                      }}>
                        <div className="size-[90px] rounded-full relative overflow-hidden flex items-center justify-center">
                          {/* Radial gradient background */}
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2D4461_0%,_#0F1419_70%)]" />
                          {/* Trophy image */}
                          <img 
                            src={trophy.image} 
                            alt={trophy.name}
                            className="size-[60px] object-contain relative z-10"
                          />
                        </div>
                      </div>
                      
                      {/* Selection glow */}
                      {selectedTrophy === trophy.id && (
                        <div 
                          className="absolute inset-0 rounded-full opacity-50 blur-xl pointer-events-none"
                          style={{
                            background: 'radial-gradient(circle, #C391F3, transparent 70%)'
                          }}
                        />
                      )}
                    </div>
                    
                    <p className="font-['Onest:SemiBold',sans-serif] font-semibold text-[14px] text-white text-center leading-tight">
                      {trophy.name}
                    </p>
                  </div>
                </button>
                
                {/* Info Button */}
                <button
                  onClick={() => setShowInfo(showInfo === trophy.id ? null : trophy.id)}
                  className="absolute top-2 right-2 size-6 flex items-center justify-center"
                >
                  <HelpCircle className="w-5 h-5 text-white/60 hover:text-white transition-colors" />
                </button>

                {/* Info Tooltip */}
                {showInfo === trophy.id && (
                  <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-[#1a1a1a] border border-white/20 rounded-lg shadow-xl z-20">
                    <p className="font-['Onest:Regular',sans-serif] text-[12px] text-white/80 leading-relaxed">
                      {trophy.description}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Message Input (Optional) */}
          <div className="mb-6">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add a personal message (optional)..."
              className="w-full h-24 backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[16px] px-4 py-3 text-white font-['Onest:Regular',sans-serif] text-[14px] placeholder:text-white/40 outline-none focus:border-[#C391F3] transition-colors resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {/* Leave review without trophy */}
            <button
              onClick={handleLeaveReview}
              className="w-full h-[52px] backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[80px] flex items-center justify-center hover:bg-[rgba(255,255,255,0.1)] transition-all"
            >
              <p className="font-['Geist:Medium',sans-serif] font-medium text-[16px] text-white">
                Leave review without trophie
              </p>
            </button>

            {/* Submit Review with Trophy */}
            <button
              onClick={handleSubmit}
              disabled={!selectedTrophy}
              className={`w-full h-[60px] bg-gradient-to-r from-[#c391f3] to-[#277fa7] rounded-[80px] flex items-center justify-center transition-all ${
                !selectedTrophy ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-lg hover:shadow-purple-500/20'
              }`}
            >
              <p className="font-['Geist:Bold',sans-serif] font-bold text-[16px] text-white tracking-[-0.48px]">
                Submit Review
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}