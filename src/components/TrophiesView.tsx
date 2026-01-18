import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { PricingModal } from './PricingModal';
import { PaymentCheckout } from './PaymentCheckout';
import { TROPHIES, type TrophyReview } from '../data/trophies';
import { Lock, Crown } from 'lucide-react';
import { 
  getReceivedTrophies, 
  unlockAllTrophies, 
  countTrophiesByType,
  initializeMockReceivedTrophies,
  type ReceivedTrophy 
} from '../data/userTrophies';

type TrophiesViewProps = {
  subscriptionTier: 'free' | 'standard' | 'premium';
  onUpgrade: (tier: 'standard' | 'premium') => void;
};

export function TrophiesView({ subscriptionTier, onUpgrade }: TrophiesViewProps) {
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [showPaymentCheckout, setShowPaymentCheckout] = useState(false);
  const [selectedTier, setSelectedTier] = useState<'standard' | 'premium' | null>(null);
  const [trophies, setTrophies] = useState<ReceivedTrophy[]>([]);

  // Load trophies on mount
  useEffect(() => {
    initializeMockReceivedTrophies();
    loadTrophies();
  }, []);

  // Reload when subscription tier changes
  useEffect(() => {
    if (subscriptionTier !== 'free') {
      const unlocked = unlockAllTrophies();
      setTrophies(unlocked);
    }
  }, [subscriptionTier]);

  const loadTrophies = () => {
    setTrophies(getReceivedTrophies());
  };

  // Count trophies by type
  const trophyCounts = countTrophiesByType(trophies);

  const totalTrophies = trophies.length;

  // Function to preview first 3 words
  const getPreviewText = (message: string) => {
    const words = message.split(' ');
    return words.slice(0, 3).join(' ') + '...';
  };

  const handleUpgradeClick = () => {
    console.log('🔓 Unlock button clicked - opening pricing modal');
    setShowPricingModal(true);
  };

  const handleSelectPlan = (tier: 'standard' | 'premium') => {
    console.log('💳 Plan selected:', tier);
    setSelectedTier(tier);
    setShowPricingModal(false);
    setShowPaymentCheckout(true);
  };

  const handlePaymentComplete = (tier: 'standard' | 'premium') => {
    console.log('✅ Payment complete for tier:', tier);
    onUpgrade(tier);
    setShowPaymentCheckout(false);
    setSelectedTier(null);
  };

  const handleBackToPricing = () => {
    setShowPaymentCheckout(false);
    setShowPricingModal(true);
  };

  const isLocked = subscriptionTier === 'free';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Your Trophies</h2>
        <p className="text-white/60">
          Recognition from your constellation
        </p>
      </div>

      {/* Trophy Icons Overview - Always show all icons, hide counts when locked */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6">
        <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
          <span>🏆</span> Trophy Collection
          <span className="text-white/60 text-sm font-normal">
            ({totalTrophies} {totalTrophies === 1 ? 'review' : 'reviews'})
          </span>
        </h3>
        <div className="flex flex-wrap gap-2 justify-center">
          {Object.entries(TROPHIES).map(([id, trophy]) => {
            const count = trophyCounts[id] || 0;

            return (
              <div
                key={id}
                className="flex flex-col items-center gap-1"
                title={trophy.name}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center relative transition-all bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 border-2 border-purple-400/30">
                  {trophy.iconImage ? (
                    <img
                      src={trophy.iconImage}
                      alt={trophy.name}
                      className="w-7 h-7 object-contain"
                    />
                  ) : (
                    <span className="text-xl">{trophy.icon}</span>
                  )}
                </div>
                <span className="text-xs font-semibold text-cyan-300">
                  {isLocked ? '?' : count}
                </span>
                <span className="text-white/50 text-[9px] text-center max-w-[48px] leading-tight">
                  {trophy.name}
                </span>
              </div>
            );
          })}
        </div>
        {isLocked && totalTrophies > 0 && (
          <div className="text-center mt-6">
            <p className="text-white/60 text-sm mb-3">
              Unlock to see which trophies you've earned
            </p>
            <Button
              onClick={handleUpgradeClick}
              className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl px-6 py-2.5 font-semibold text-sm"
            >
              <Crown className="w-4 h-4 mr-2" />
              Unlock Trophy Details
            </Button>
          </div>
        )}
      </div>

      {/* Empty State - No trophies at all */}
      {totalTrophies === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center mb-6">
            <Crown className="w-12 h-12 text-purple-300" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            No trophies yet
          </h3>
          <p className="text-white/60 mb-4">
            Trophies are recognition from your constellation. Keep connecting authentically, and your community will celebrate your impact!
          </p>
          <div className="max-w-md mx-auto text-left">
            <p className="text-white/50 text-sm mb-2">💡 <span className="font-semibold">Ways to earn trophies:</span></p>
            <ul className="text-white/50 text-sm space-y-1 pl-4">
              <li>• Be supportive and empathetic in conversations</li>
              <li>• Share your authentic experiences</li>
              <li>• Help others feel understood</li>
              <li>• Build genuine connections</li>
            </ul>
          </div>
        </div>
      ) : (
        <>
          {/* Upgrade Banner (if free tier) */}
          {isLocked && (
            <div className="backdrop-blur-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-3xl p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-purple-500/30 border border-purple-500/50 flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-purple-300" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-1">
                    You have {totalTrophies} locked {totalTrophies === 1 ? 'trophy' : 'trophies'}!
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    Upgrade to unlock your trophies and read the heartfelt messages from people whose lives you've touched.
                  </p>
                  <Button
                    onClick={handleUpgradeClick}
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl px-6 py-3 font-semibold"
                  >
                    <Crown className="w-5 h-5 mr-2" />
                    Unlock Trophies
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Trophy Overview Grid */}
          <div className="grid grid-cols-2 gap-4">
            {Object.entries(TROPHIES).map(([id, trophy]) => {
              const count = trophyCounts[id] || 0;
              const hasThisTrophy = count > 0;

              return (
                <div
                  key={id}
                  className={`backdrop-blur-xl border rounded-2xl p-5 transition-all ${
                    hasThisTrophy
                      ? 'bg-white/10 border-white/20'
                      : 'bg-white/5 border-white/10 opacity-50'
                  }`}
                >
                  <div className="relative">
                    <div
                      className="text-4xl mb-3 p-3 rounded-2xl border-2 inline-block"
                      style={{
                        backgroundColor: `${trophy.color.primary}20`,
                        borderColor: `${trophy.color.primary}40`,
                      }}
                    >
                      {trophy.iconImage ? (
                        <img 
                          src={trophy.iconImage} 
                          alt={trophy.name}
                          className="w-10 h-10 object-contain"
                        />
                      ) : (
                        trophy.icon
                      )}
                      {isLocked && hasThisTrophy && (
                        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-purple-500 border-2 border-[#020617] flex items-center justify-center">
                          <Lock className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="text-white font-bold mb-1">{trophy.name}</h3>
                  <p className="text-white/60 text-xs mb-2">{trophy.description}</p>
                  {hasThisTrophy && (
                    <div className="flex items-center gap-2">
                      <div
                        className="text-xs font-semibold px-2 py-1 rounded-full"
                        style={{
                          backgroundColor: `${trophy.color.primary}30`,
                          color: trophy.color.primary,
                        }}
                      >
                        ×{count}
                      </div>
                      {isLocked && (
                        <span className="text-purple-400 text-xs">Locked</span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Trophy Reviews List */}
          {totalTrophies > 0 && (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Recent Trophies</h3>
              
              {trophies.map((review) => {
                const trophy = TROPHIES[review.trophyType];
                const shouldBlur = isLocked && review.isLocked;

                return (
                  <div
                    key={review.id}
                    className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 ${
                      shouldBlur ? 'relative overflow-hidden' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="text-3xl p-3 rounded-2xl border-2 flex-shrink-0"
                        style={{
                          backgroundColor: `${trophy.color.primary}20`,
                          borderColor: `${trophy.color.primary}40`,
                        }}
                      >
                        {trophy.iconImage ? (
                          <img 
                            src={trophy.iconImage} 
                            alt={trophy.name}
                            className="w-8 h-8 object-contain"
                          />
                        ) : (
                          trophy.icon
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h4 className="text-white font-bold">{trophy.name}</h4>
                            <p className={`text-sm ${shouldBlur ? 'text-white/40' : 'text-white/60'}`}>
                              From {shouldBlur ? 'Someone' : review.fromUserName}
                            </p>
                          </div>
                          {shouldBlur && (
                            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-purple-500/20 border border-purple-500/30">
                              <Lock className="w-3 h-3 text-purple-400" />
                              <span className="text-purple-400 text-xs font-semibold">Locked</span>
                            </div>
                          )}
                        </div>

                        <div className={shouldBlur ? 'relative' : ''}>
                          <p className={`text-sm leading-relaxed ${shouldBlur ? 'text-white/30 select-none' : 'text-white/80'}`}>
                            {shouldBlur ? (
                              <>
                                <span className="text-white/60">{getPreviewText(review.message)}</span>
                                <span className="blur-sm">{review.message.split(' ').slice(3).join(' ')}</span>
                              </>
                            ) : (
                              review.message
                            )}
                          </p>
                          {shouldBlur && (
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#020617] pointer-events-none" />
                          )}
                        </div>

                        <p className="text-white/40 text-xs mt-2">
                          {review.timestamp.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </p>
                      </div>
                    </div>

                    {shouldBlur && (
                      <div className="mt-4 pt-4 border-t border-white/10">
                        <Button
                          onClick={handleUpgradeClick}
                          size="sm"
                          className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl font-semibold"
                        >
                          Unlock to Read Full Message
                        </Button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* Pricing Modal */}
      {showPricingModal && (
        <PricingModal
          onClose={() => setShowPricingModal(false)}
          onSelectPlan={handleSelectPlan}
          currentTier={subscriptionTier}
        />
      )}

      {/* Payment Checkout */}
      {showPaymentCheckout && selectedTier && (
        <PaymentCheckout
          tier={selectedTier}
          onClose={() => setShowPaymentCheckout(false)}
          onComplete={handlePaymentComplete}
          onBack={handleBackToPricing}
        />
      )}
    </div>
  );
}