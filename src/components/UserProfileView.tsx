import { useState } from 'react';
import { Button } from './ui/button';
import { GiveTrophyModal } from './GiveTrophyModal';
import { BitcoinTipModal } from './BitcoinTipModal';
import { getSharedMatters } from '../data/mockUsers';
import { getAllDarkMatters, getAllLightMatters } from '../data/matters';
import { TROPHIES } from '../data/trophies';
import { REASON_LABELS } from './WhyAreYouHerePage';
import type { User } from '../data/mockUsers';
import type { UserData } from '../App';
import { ArrowLeft, MessageCircle, Award, Bitcoin } from 'lucide-react';
import { upsertConversation, getConversation, type Conversation } from '../data/conversations';
import { giveTrophy, receiveTrophy } from '../data/userTrophies';
import { toast } from 'sonner@2.0.3';
import { addNotification } from '../data/notifications';

type UserProfileViewProps = {
  user: User;
  currentUserId: string;
  onClose: () => void;
  onSendMessage: (userId: string) => void;
  onBlock: (userId: string) => void;
  onReport: (userId: string) => void;
};

export function UserProfileView({ user, currentUserId, onClose, onSendMessage, onBlock, onReport }: UserProfileViewProps) {
  const [showGiveTrophy, setShowGiveTrophy] = useState(false);
  const [showBitcoinTip, setShowBitcoinTip] = useState(false);
  const [selectedTrophyFilter, setSelectedTrophyFilter] = useState<string | null>(null);
  const [expandedReviewId, setExpandedReviewId] = useState<string | null>(null);

  // Get all matters for lookup
  const allDarkMatters = getAllDarkMatters();
  const allLightMatters = getAllLightMatters();

  // Get shared matters
  const userDarkIds = currentUserId ? currentUserId.split(',').map(id => parseInt(id)) : [];
  const userLightIds = currentUserId ? currentUserId.split(',').map(id => parseInt(id)) : [];
  
  const shared = getSharedMatters(
    userDarkIds,
    userLightIds,
    user.darkMatters,
    user.lightMatters
  );

  const sharedDarkLabels = shared.sharedDark.map(id => 
    allDarkMatters.find(m => m.id === id)?.label || id
  );
  const sharedLightLabels = shared.sharedLight.map(id => 
    allLightMatters.find(m => m.id === id)?.label || id
  );

  const handleSendMessage = () => {
    // Check if conversation already exists
    const existingConv = getConversation(user.id);
    
    if (!existingConv) {
      // Create a new empty conversation
      const newConv: Conversation = {
        userId: user.id,
        lastMessage: 'Start a conversation...',
        lastMessageType: 'text',
        timestamp: new Date(),
        unreadCount: 0,
        messages: [],
      };
      upsertConversation(newConv);
      toast.success(`Conversation with ${user.name} started! Go to Messages to send your first message.`);
    } else {
      toast.success(`Conversation with ${user.name} already exists! Go to Messages to continue.`);
    }
    
    // Navigate to messages if callback provided
    onSendMessage(user.id);
  };

  // Count trophies by type for this user
  const trophyReviews = user.trophyReviews || [];
  const trophyCounts = trophyReviews.reduce((acc, review) => {
    acc[review.trophyType] = (acc[review.trophyType] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#020617] via-[#0a0f1e] to-[#020617] relative overflow-hidden pb-32">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] rounded-full" />

      {/* Header with back button */}
      <div className="sticky top-0 backdrop-blur-xl bg-[#020617]/80 border-b border-white/10 z-30">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <button
            onClick={onClose}
            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Constellation</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-8 space-y-6">
        {/* Profile Card */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8">
          {/* Avatar and Basic Info */}
          <div className="text-center mb-6">
            <div className="w-28 h-28 mx-auto rounded-full border-2 border-white/20 mb-4 overflow-hidden">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {user.name}
            </h1>
            <p className="text-white/60 mb-3">
              {user.age} • {user.gender} • {user.location}
            </p>
            {user.bio && (
              <p className="text-white/80 italic text-lg">
                "{user.bio}"
              </p>
            )}
          </div>

          {/* Why Are You Here Section */}
          {user.whyAreYouHere && (
            <div className="mb-6 backdrop-blur-xl bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border border-purple-500/20 rounded-2xl p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  💭 Why {user.name.split(' ')[0]} is Here
                </h3>
                <p className="text-white/80 text-sm leading-relaxed italic">
                  "{user.whyAreYouHere.response}"
                </p>
              </div>

              {/* Rankings */}
              <div>
                <h4 className="text-sm font-semibold text-white/60 mb-3 uppercase tracking-wide">
                  Their Intentions (ranked)
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {user.whyAreYouHere.rankings.map((reason, index) => (
                    <div
                      key={reason}
                      className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/10"
                    >
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                        <span className="text-xs font-bold text-white">
                          {index + 1}
                        </span>
                      </div>
                      <span className="text-sm text-white/90 font-medium">
                        {REASON_LABELS[reason]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <Button
              onClick={handleSendMessage}
              className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Send Message
            </Button>
            <Button
              onClick={() => setShowGiveTrophy(true)}
              className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 font-semibold"
            >
              <Award className="w-5 h-5 mr-2" />
              Give Trophy
            </Button>
            {user.bitcoinAddress && (
              <Button
                onClick={() => setShowBitcoinTip(true)}
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-2xl py-6 font-semibold"
              >
                <Bitcoin className="w-5 h-5 mr-2" />
                Tip
              </Button>
            )}
          </div>

          {/* Shared Matters */}
          <div className="space-y-5">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white mb-1">
                What You Share
              </h2>
              <p className="text-white/60 text-sm">
                Your connection is built on these shared experiences
              </p>
            </div>

            {sharedDarkLabels.length > 0 && (
              <div className="backdrop-blur-xl bg-purple-500/10 border border-purple-500/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">🌑</span>
                  <h3 className="text-white font-semibold">
                    Shared Dark Matters ({sharedDarkLabels.length})
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sharedDarkLabels.map((label, i) => (
                    <span
                      key={i}
                      className="px-3 py-2 rounded-full bg-purple-500/30 border border-purple-400/50 text-white text-sm"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {sharedLightLabels.length > 0 && (
              <div className="backdrop-blur-xl bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">☀️</span>
                  <h3 className="text-white font-semibold">
                    Shared Light Matters ({sharedLightLabels.length})
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {sharedLightLabels.map((label, i) => (
                    <span
                      key={i}
                      className="px-3 py-2 rounded-full bg-cyan-500/30 border border-cyan-400/50 text-white text-sm"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Reminder about what they DON'T see */}
            <div className="backdrop-blur-xl bg-white/5 border border-cyan-500/30 rounded-2xl p-4">
              <div className="flex gap-3">
                <span className="text-2xl">👁️</span>
                <div>
                  <p className="text-white/70 text-sm leading-relaxed">
                    Remember: You're only seeing what you have in common with {user.name}. 
                    Their other matters remain private, creating a judgment-free space for connection.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Trophy Reviews */}
          {trophyReviews.length > 0 && (
            <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
              <div className="text-center mb-6">
                <h2 className="text-xl font-semibold text-white mb-1 flex items-center justify-center gap-2">
                  <Award className="w-6 h-6 text-yellow-400" />
                  Trophies Received
                </h2>
                <p className="text-white/60 text-sm">
                  {user.name} has received {trophyReviews.length} {trophyReviews.length === 1 ? 'trophy' : 'trophies'} from the community
                </p>
              </div>

              {/* Trophy Grid Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {Object.entries(trophyCounts).map(([trophyType, count]) => {
                  const trophy = TROPHIES[trophyType as keyof typeof TROPHIES];
                  if (!trophy) return null;
                  
                  const isSelected = selectedTrophyFilter === trophyType;
                  
                  return (
                    <button
                      key={trophyType}
                      onClick={() => {
                        // Toggle filter - if already selected, deselect; otherwise select this trophy
                        setSelectedTrophyFilter(isSelected ? null : trophyType);
                      }}
                      className={`backdrop-blur-xl border rounded-2xl p-4 text-center transition-all ${
                        isSelected 
                          ? 'bg-white/15 border-white/30 scale-105 shadow-lg' 
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <div
                        className={`text-3xl mb-2 p-2 rounded-xl inline-block transition-transform ${isSelected ? 'scale-110' : ''}`}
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
                      <div className="text-white text-xs font-semibold mb-1">{trophy.name}</div>
                      <div
                        className="text-xs font-bold px-2 py-0.5 rounded-full inline-block"
                        style={{
                          backgroundColor: `${trophy.color.primary}30`,
                          color: trophy.color.primary,
                        }}
                      >
                        ×{count}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Trophy Reviews List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-white font-semibold text-lg">
                    {selectedTrophyFilter 
                      ? `${TROPHIES[selectedTrophyFilter as keyof typeof TROPHIES]?.name} Reviews` 
                      : 'Recent Trophies'
                    }
                  </h3>
                  {selectedTrophyFilter && (
                    <button
                      onClick={() => setSelectedTrophyFilter(null)}
                      className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      Show All
                    </button>
                  )}
                </div>
                {trophyReviews
                  .filter(review => !selectedTrophyFilter || review.trophyType === selectedTrophyFilter)
                  .map(review => {
                  const trophy = TROPHIES[review.trophyType as keyof typeof TROPHIES];
                  if (!trophy) return null;
                  
                  return (
                    <div
                      key={review.id}
                      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5"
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
                              <p className="text-sm text-white/60">
                                From {review.fromUserName}
                              </p>
                            </div>
                          </div>

                          <p className="text-sm text-white/80 leading-relaxed">
                            {review.message}
                          </p>

                          <p className="text-white/40 text-xs mt-2">
                            {review.timestamp.toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Give Trophy Modal */}
      {showGiveTrophy && (
        <GiveTrophyModal
          recipientName={user.name}
          onClose={() => setShowGiveTrophy(false)}
          onSubmit={(trophyType, message) => {
            giveTrophy(user.id, user.name, trophyType, message);
            receiveTrophy(user.id, user.name, trophyType, message);
            
            // Create notification
            const trophy = TROPHIES[trophyType as keyof typeof TROPHIES];
            addNotification({
              type: 'trophy_received',
              title: 'Trophy Received!',
              message: `You gave ${user.name} a ${trophy?.name || 'trophy'}!`,
              metadata: {
                userId: user.id,
                userName: user.name,
                userAvatar: user.avatar,
                trophyType: trophyType,
              },
            });
            
            setShowGiveTrophy(false);
            toast.success(`Trophy sent to ${user.name}! 🏆`);
          }}
        />
      )}

      {/* Bitcoin Tip Modal */}
      {showBitcoinTip && user.bitcoinAddress && (
        <BitcoinTipModal
          userName={user.name}
          bitcoinAddress={user.bitcoinAddress}
          onClose={() => setShowBitcoinTip(false)}
        />
      )}
    </div>
  );
}