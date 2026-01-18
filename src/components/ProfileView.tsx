import { useState, useEffect } from 'react';
import { getGivenTrophies, getReceivedTrophies, countTrophiesByType } from '../data/userTrophies';
import { loadConversations } from '../data/conversations';
import { MOCK_USERS } from '../data/mockUsers';
import { toast } from 'sonner@2.0.3';
import { Button } from './ui/button';
import { 
  Edit2, 
  Settings as SettingsIcon, 
  Users, 
  MessageCircle, 
  Award, 
  TrendingUp, 
  Crown, 
  Sparkles,
  Map,
  Camera,
  UserPlus,
  HelpCircle
} from 'lucide-react';
import { SettingsView } from './SettingsView';
import { LifeMapEditor } from './onboarding/LifeMapEditor';
import { PricingModal } from './PricingModal';
import { ProfileEditModal } from './ProfileEditModal';
import { TROPHIES } from '../data/trophies';
import type { UserData, Matter } from '../data/types';

type ProfileViewProps = {
  userData: UserData;
  onUpdateUserData: (data: Partial<UserData>) => void;
  subscriptionTier: 'free' | 'standard' | 'premium';
  onUpgrade: (tier: 'standard' | 'premium') => void;
  onLogout?: () => void;
  onNavigateToInvite?: () => void;
  onNavigateToWhyAreYouHere?: () => void;
  onShowSupabaseSetup?: () => void;
};

type Tab = 'overview' | 'trophies-given' | 'trophies-received';

export function ProfileView({ userData, onUpdateUserData, subscriptionTier, onUpgrade, onLogout, onNavigateToInvite, onNavigateToWhyAreYouHere, onShowSupabaseSetup }: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [showSettings, setShowSettings] = useState(false);
  const [showLifeMapEditor, setShowLifeMapEditor] = useState(false);
  const [showProfileEditModal, setShowProfileEditModal] = useState(false);
  const [showPricingModal, setShowPricingModal] = useState(false);

  // Load stats
  const [stats, setStats] = useState({
    matches: 0,
    conversations: 0,
    trophiesGiven: 0,
    trophiesReceived: 0,
  });

  useEffect(() => {
    // Calculate stats
    const givenTrophies = getGivenTrophies();
    const receivedTrophies = getReceivedTrophies();
    const conversations = loadConversations();
    
    setStats({
      matches: MOCK_USERS.length,
      conversations: conversations.length,
      trophiesGiven: givenTrophies.length,
      trophiesReceived: receivedTrophies.length,
    });
  }, []);

  const givenTrophies = getGivenTrophies();
  const receivedTrophies = getReceivedTrophies();

  // Handle Life Map save
  const handleLifeMapSave = (lightMatters: Matter[], darkMatters: Matter[]) => {
    onUpdateUserData({
      lightMatters,
      darkMatters,
    });
    setShowLifeMapEditor(false);
    toast.success('Life Map updated! Your constellation may change.');
  };

  // Handle profile edit save
  const handleProfileEditSave = (data: { bio: string; age: number; location: string; profilePhoto?: string }) => {
    onUpdateUserData(data);
    
    // Also update whyAreYouHere localStorage to keep them in sync
    const whyAreYouHereData = localStorage.getItem('whyAreYouHere');
    if (whyAreYouHereData) {
      try {
        const parsed = JSON.parse(whyAreYouHereData);
        const updated = {
          ...parsed,
          age: data.age,
          location: data.location,
          profilePhoto: data.profilePhoto,
        };
        localStorage.setItem('whyAreYouHere', JSON.stringify(updated));
      } catch (error) {
        console.error('Failed to sync whyAreYouHere data:', error);
      }
    }
    
    setShowProfileEditModal(false);
    toast.success('Profile updated successfully!');
  };

  // If showing settings, render settings view instead
  if (showSettings) {
    return (
      <SettingsView
        onBack={() => setShowSettings(false)}
        onLogout={onLogout || (() => {})}
        subscriptionTier={subscriptionTier}
        onShowSupabaseSetup={onShowSupabaseSetup}
      />
    );
  }

  // If showing life map editor, render it instead
  if (showLifeMapEditor) {
    return (
      <LifeMapEditor
        currentLightMatters={userData.lightMatters}
        currentDarkMatters={userData.darkMatters}
        onSave={handleLifeMapSave}
        onCancel={() => setShowLifeMapEditor(false)}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Your Profile</h2>
          <p className="text-white/60 text-sm mt-1">
            How you appear to your constellation
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowSettings(true)}
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 rounded-2xl"
          >
            <SettingsIcon className="w-4 h-4" />
          </Button>
          <Button
            onClick={() => setShowProfileEditModal(true)}
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 rounded-2xl"
          >
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Button>
        </div>
      </div>

      {/* Profile Card */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6">
        <div className="text-center mb-6">
          {/* Profile Photo */}
          <div className="relative w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-purple-500/30 to-cyan-500/30 border-2 border-white/20 flex items-center justify-center overflow-hidden mb-4">
            {userData.profilePhoto ? (
              <img
                src={userData.profilePhoto}
                alt={userData.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <Camera className="w-12 h-12 text-white/60" />
            )}
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-2">
            {userData.name}
          </h3>
          
          <p className="text-white/60 mb-3">
            {userData.age} • {userData.gender} • {userData.location}
          </p>

          {/* Bio */}
          {userData.bio && (
            <p className="text-white/80 text-sm max-w-md mx-auto leading-relaxed">
              {userData.bio}
            </p>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-2 rounded-full bg-purple-500/20 border border-purple-500/30">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stats.matches}</div>
            <div className="text-white/60 text-xs">Matches</div>
          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-2 rounded-full bg-cyan-500/20 border border-cyan-500/30">
              <MessageCircle className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stats.conversations}</div>
            <div className="text-white/60 text-xs">Conversations</div>
          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-2 rounded-full bg-cyan-500/20 border border-cyan-500/30">
              <Award className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stats.trophiesGiven}</div>
            <div className="text-white/60 text-xs">Given</div>
          </div>

          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
            <div className="flex items-center justify-center w-10 h-10 mx-auto mb-2 rounded-full bg-green-500/20 border border-green-500/30">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stats.trophiesReceived}</div>
            <div className="text-white/60 text-xs">Received</div>
          </div>
        </div>

        {/* Subscription Status */}
        <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                {subscriptionTier === 'free' && <Sparkles className="w-6 h-6 text-white/60" />}
                {subscriptionTier === 'standard' && <Crown className="w-6 h-6 text-purple-400" />}
                {subscriptionTier === 'premium' && <Crown className="w-6 h-6 text-cyan-400" />}
              </div>
              <div>
                <p className="text-white font-semibold capitalize">{subscriptionTier} Plan</p>
                <p className="text-white/60 text-sm">
                  {subscriptionTier === 'free' && 'Unlock trophies with an upgrade'}
                  {subscriptionTier === 'standard' && 'All trophy messages unlocked'}
                  {subscriptionTier === 'premium' && 'Premium features enabled'}
                </p>
              </div>
            </div>
            {subscriptionTier === 'free' && (
              <Button
                onClick={() => setShowPricingModal(true)}
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl px-6"
              >
                Upgrade
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Invite Friends Section */}
      {onNavigateToInvite && (
        <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border border-purple-500/20 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/30 to-cyan-500/30 blur-md"></div>
                <UserPlus className="w-7 h-7 text-white relative z-10" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  Invite Friends
                </h3>
                <p className="text-white/60 text-sm">
                  Connect with friends from your contacts
                </p>
              </div>
            </div>
            <Button
              onClick={onNavigateToInvite}
              className="bg-gradient-to-r from-[#c391f3] to-[#277fa7] hover:opacity-90 text-white rounded-2xl px-6 h-11"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Invite
            </Button>
          </div>
        </div>
      )}

      {/* Why Are You Here Section */}
      {onNavigateToWhyAreYouHere && (
        <div className="backdrop-blur-xl bg-gradient-to-br from-purple-500/10 via-blue-500/10 to-cyan-500/10 border border-purple-500/20 rounded-3xl p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center relative">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/30 to-cyan-500/30 blur-md"></div>
                <HelpCircle className="w-7 h-7 text-white relative z-10" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  Why Are You Here?
                </h3>
                <p className="text-white/60 text-sm">
                  Share your intentions with your constellation
                </p>
              </div>
            </div>
            <Button
              onClick={onNavigateToWhyAreYouHere}
              className="bg-gradient-to-r from-[#c391f3] to-[#277fa7] hover:opacity-90 text-white rounded-2xl px-6 h-11"
            >
              <Edit2 className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </div>
        </div>
      )}

      {/* Your Matters */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">Your Matters</h3>
            <p className="text-white/60 text-sm">
              The experiences that define your journey
            </p>
          </div>
          <Button
            onClick={() => setShowLifeMapEditor(true)}
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10 rounded-2xl"
          >
            <Map className="w-4 h-4 mr-2" />
            Edit Life Map
          </Button>
        </div>

        {/* Light Matters */}
        <div className="backdrop-blur-xl bg-purple-500/10 border border-purple-500/30 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">☀️</span>
            <h4 className="text-white font-semibold">Your Light Matters</h4>
            <span className="text-white/60 text-sm">({userData.lightMatters.length})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {userData.lightMatters.map((matter) => (
              <span
                key={matter.id}
                className="px-3 py-2 rounded-full bg-purple-500/30 border border-purple-400/50 text-white text-sm inline-flex items-center gap-2"
              >
                {matter.label}
                {matter.category === 'Custom' && (
                  <Sparkles className="w-3 h-3 text-purple-300" />
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Dark Matters */}
        <div className="backdrop-blur-xl bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🌑</span>
            <h4 className="text-white font-semibold">Your Dark Matters</h4>
            <span className="text-white/60 text-sm">({userData.darkMatters.length})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {userData.darkMatters.map((matter) => (
              <span
                key={matter.id}
                className="px-3 py-2 rounded-full bg-cyan-500/30 border border-cyan-400/50 text-white text-sm inline-flex items-center gap-2"
              >
                {matter.label}
                {matter.category === 'Custom' && (
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Trophies Tabs */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
        {/* Tab Headers */}
        <div className="flex border-b border-white/10">
          <button
            onClick={() => setActiveTab('trophies-received')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'trophies-received'
                ? 'bg-white/10 text-white border-b-2 border-purple-500'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Trophies Received ({stats.trophiesReceived})
          </button>
          <button
            onClick={() => setActiveTab('trophies-given')}
            className={`flex-1 px-6 py-4 font-semibold transition-colors ${
              activeTab === 'trophies-given'
                ? 'bg-white/10 text-white border-b-2 border-cyan-500'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Trophies Given ({stats.trophiesGiven})
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'trophies-received' && (
            <div className="space-y-4">
              {receivedTrophies.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🏆</div>
                  <p className="text-white/60">
                    No trophies received yet. Keep being awesome!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Trophy counts summary */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {Object.entries(countTrophiesByType(receivedTrophies)).map(([trophyType, count]) => {
                      const trophy = TROPHIES[trophyType as keyof typeof TROPHIES];
                      if (!trophy) return null;

                      return (
                        <div
                          key={trophyType}
                          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 text-center"
                        >
                          <div
                            className="text-3xl mb-2 p-2 rounded-xl inline-block"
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
                        </div>
                      );
                    })}
                  </div>

                  {/* Individual trophies */}
                  {receivedTrophies
                    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                    .map((trophy) => {
                      const trophyData = TROPHIES[trophy.trophyType];

                      return (
                        <div
                          key={trophy.id}
                          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5"
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className="text-3xl p-3 rounded-2xl border-2 flex-shrink-0"
                              style={{
                                backgroundColor: `${trophyData.color.primary}20`,
                                borderColor: `${trophyData.color.primary}40`,
                              }}
                            >
                              {trophyData.iconImage ? (
                                <img
                                  src={trophyData.iconImage}
                                  alt={trophyData.name}
                                  className="w-8 h-8 object-contain"
                                />
                              ) : (
                                trophyData.icon
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div>
                                  <h4 className="text-white font-bold">{trophyData.name}</h4>
                                  <p className="text-sm text-white/60">From {trophy.fromUserName}</p>
                                </div>
                                {trophy.isLocked && (
                                  <div className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center gap-1">
                                    <Crown className="w-3 h-3 text-purple-400" />
                                    <span className="text-purple-200 text-xs font-semibold">Locked</span>
                                  </div>
                                )}
                              </div>

                              <p className="text-sm text-white/80 leading-relaxed">
                                {trophy.isLocked
                                  ? trophy.message.split(' ').slice(0, 3).join(' ') + '...'
                                  : trophy.message}
                              </p>

                              <p className="text-white/40 text-xs mt-2">
                                {trophy.timestamp.toLocaleDateString('en-US', {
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
              )}
            </div>
          )}

          {activeTab === 'trophies-given' && (
            <div className="space-y-4">
              {givenTrophies.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">💝</div>
                  <p className="text-white/60 mb-2">
                    You haven't given any trophies yet
                  </p>
                  <p className="text-white/40 text-sm">
                    Recognize someone's kindness by giving them a trophy!
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {givenTrophies
                    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                    .map((trophy) => {
                      const trophyData = TROPHIES[trophy.trophyType];

                      return (
                        <div
                          key={trophy.id}
                          className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5"
                        >
                          <div className="flex items-start gap-4">
                            <div
                              className="text-3xl p-3 rounded-2xl border-2 flex-shrink-0"
                              style={{
                                backgroundColor: `${trophyData.color.primary}20`,
                                borderColor: `${trophyData.color.primary}40`,
                              }}
                            >
                              {trophyData.iconImage ? (
                                <img
                                  src={trophyData.iconImage}
                                  alt={trophyData.name}
                                  className="w-8 h-8 object-contain"
                                />
                              ) : (
                                trophyData.icon
                              )}
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <div>
                                  <h4 className="text-white font-bold">{trophyData.name}</h4>
                                  <p className="text-sm text-white/60">To {trophy.recipientName}</p>
                                </div>
                              </div>

                              <p className="text-sm text-white/80 leading-relaxed">
                                {trophy.message}
                              </p>

                              <p className="text-white/40 text-xs mt-2">
                                {trophy.timestamp.toLocaleDateString('en-US', {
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
              )}
            </div>
          )}
        </div>
      </div>

      {/* Pricing Modal */}
      {showPricingModal && (
        <PricingModal
          onClose={() => setShowPricingModal(false)}
          onSelectPlan={(tier) => {
            onUpgrade(tier);
            setShowPricingModal(false);
          }}
          currentTier={subscriptionTier}
        />
      )}

      {/* Profile Edit Modal */}
      {showProfileEditModal && (
        <ProfileEditModal
          currentData={{
            bio: userData.bio || '',
            age: userData.age,
            location: userData.location,
            profilePhoto: userData.profilePhoto,
          }}
          onSave={handleProfileEditSave}
          onCancel={() => setShowProfileEditModal(false)}
        />
      )}
    </div>
  );
}