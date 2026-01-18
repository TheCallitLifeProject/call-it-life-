import { useState, useEffect } from 'react';
import { ConstellationView } from './ConstellationView';
import { ConnectionsView } from './ConnectionsView';
import { MessagesView } from './MessagesView';
import { TrophiesView } from './TrophiesView';
import { UserProfileView } from './UserProfileView';
import { ProfileView } from './ProfileView';
import { InviteMembersPage } from './InviteMembersPage';
import { WhyAreYouHerePage, type WhyAreYouHereData } from './WhyAreYouHerePage';
import { BottomNav } from './BottomNav';
import { NotificationBell } from './NotificationBell';
import type { UserData } from '../App';
import type { User } from '../data/mockUsers';

type MainAppProps = {
  userData: UserData;
  onLogout?: () => void;
  onShowSupabaseSetup?: () => void;
};

type View = 'discover' | 'connections' | 'messages' | 'trophies' | 'profile';

export function MainApp({ userData: initialUserData, onLogout, onShowSupabaseSetup }: MainAppProps) {
  const [currentView, setCurrentView] = useState<View>('discover');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showInviteMembers, setShowInviteMembers] = useState(false);
  const [showWhyAreYouHere, setShowWhyAreYouHere] = useState(false);
  const [subscriptionTier, setSubscriptionTier] = useState<'free' | 'standard' | 'premium'>('free');
  const [userData, setUserData] = useState(initialUserData);
  const [whyAreYouHereData, setWhyAreYouHereData] = useState<WhyAreYouHereData | null>(null);

  // Sync WhyAreYouHere data with userData on mount
  useEffect(() => {
    const whyAreYouHereStorage = localStorage.getItem('whyAreYouHere');
    if (whyAreYouHereStorage) {
      try {
        const parsed = JSON.parse(whyAreYouHereStorage);
        // If there's a photo in whyAreYouHere but not in userData, update userData
        if (parsed.profilePhoto && !userData.profilePhoto) {
          handleUpdateUserData({ profilePhoto: parsed.profilePhoto });
        }
      } catch (error) {
        console.error('Failed to sync whyAreYouHere data:', error);
      }
    }
  }, []);

  // Handle updating user data with localStorage persistence
  const handleUpdateUserData = (updates: Partial<UserData>) => {
    const updatedData = { ...userData, ...updates };
    setUserData(updatedData);
    // Save to localStorage
    localStorage.setItem('userData', JSON.stringify(updatedData));
  };

  // Handle viewing a user profile
  const handleViewProfile = (user: User) => {
    setSelectedUser(user);
  };

  // Handle going back from profile
  const handleBackFromProfile = () => {
    setSelectedUser(null);
  };

  // If showing invite members page
  if (showInviteMembers) {
    return (
      <InviteMembersPage
        onBack={() => setShowInviteMembers(false)}
      />
    );
  }

  // If showing why are you here page
  if (showWhyAreYouHere) {
    return (
      <WhyAreYouHerePage
        onBack={() => setShowWhyAreYouHere(false)}
        onSave={(data) => {
          // Update userData with whyAreYouHere data
          handleUpdateUserData({
            name: data.name,
            age: data.age,
            gender: data.sex,
            location: data.location,
            profilePhoto: data.profilePhoto,
          });
          setShowWhyAreYouHere(false);
        }}
      />
    );
  }

  // If viewing a user profile
  if (selectedUser) {
    return (
      <UserProfileView
        user={selectedUser}
        currentUserId={userData.id}
        onClose={handleBackFromProfile}
        onSendMessage={(userId) => {
          setSelectedUser(null);
          setCurrentView('messages');
        }}
        onBlock={(userId) => {
          // Handle blocking
          console.log('Block user:', userId);
          setSelectedUser(null);
        }}
        onReport={(userId) => {
          // Handle reporting
          console.log('Report user:', userId);
          setSelectedUser(null);
        }}
      />
    );
  }

  // Main app with bottom navigation
  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-24">
        {/* Header */}
        <div className="sticky top-0 backdrop-blur-xl bg-black/80 border-b border-white/10 z-20 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="w-10" />
            <h1 className="text-xl font-bold uppercase tracking-tight text-white" style={{ 
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.01em'
            }}>
              the CALL IT LIFE project
            </h1>
            <NotificationBell 
              onNavigate={(view) => {
                setCurrentView(view);
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto px-6 py-6">
          {currentView === 'discover' && (
            <ConstellationView
              userData={userData}
              onViewProfile={handleViewProfile}
            />
          )}

          {currentView === 'connections' && (
            <ConnectionsView
              onViewProfile={handleViewProfile}
              onMessageUser={(user) => {
                setCurrentView('messages');
              }}
            />
          )}

          {currentView === 'messages' && (
            <MessagesView />
          )}

          {currentView === 'trophies' && (
            <TrophiesView
              subscriptionTier={subscriptionTier}
              onUpgrade={(tier) => setSubscriptionTier(tier)}
            />
          )}

          {currentView === 'profile' && (
            <ProfileView
              userData={userData}
              onUpdateUserData={handleUpdateUserData}
              subscriptionTier={subscriptionTier}
              onUpgrade={(tier) => setSubscriptionTier(tier)}
              onLogout={onLogout}
              onNavigateToInvite={() => setShowInviteMembers(true)}
              onNavigateToWhyAreYouHere={() => setShowWhyAreYouHere(true)}
              onShowSupabaseSetup={onShowSupabaseSetup}
            />
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentView={currentView} onNavigate={setCurrentView} />
    </div>
  );
}