import { useState } from 'react';
import { ArrowLeft, MapPin, Sparkles, MessageCircle } from 'lucide-react';
import type { User } from '../data/mockUsers';
import { calculateSharedMatters } from '../data/mockUsers';
import { DARK_MATTERS, LIGHT_MATTERS } from '../data/matters';
import { GiveTrophy } from './GiveTrophy';

interface UserProfileProps {
  user: User;
  currentUserDarkMatters: string[];
  currentUserLightMatters: string[];
  onBack: () => void;
  onMessage: (userId: string) => void;
}

export function UserProfile({
  user,
  currentUserDarkMatters,
  currentUserLightMatters,
  onBack,
  onMessage,
}: UserProfileProps) {
  const [showGiveTrophy, setShowGiveTrophy] = useState(false);

  const sharedMatters = calculateSharedMatters(
    currentUserDarkMatters,
    currentUserLightMatters,
    user
  );

  const sharedDarkMatters = currentUserDarkMatters
    .filter(matter => user.darkMatters.includes(matter))
    .map(id => DARK_MATTERS.find(m => m.id === id))
    .filter(Boolean);

  const sharedLightMatters = currentUserLightMatters
    .filter(matter => user.lightMatters.includes(matter))
    .map(id => LIGHT_MATTERS.find(m => m.id === id))
    .filter(Boolean);

  const handleGiveTrophy = (trophyId: string, message?: string) => {
    console.log('Give trophy to', user.name, ':', trophyId, message);
    // In a real app, this would call an API
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white relative overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C391F3] opacity-20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#277FA7] opacity-15 blur-[100px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 pb-24">
        {/* Header */}
        <div className="sticky top-0 bg-[#020617]/80 backdrop-blur-xl border-b border-white/10 z-20">
          <div className="max-w-md mx-auto px-6 py-4 flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 rounded-full hover:bg-white/5 transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-white" />
            </button>
            <div className="flex-1">
              <h1 className="font-['Geist:SemiBold',sans-serif] text-xl">
                {user.name}
              </h1>
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="max-w-md mx-auto px-6 py-8 space-y-8">
          {/* Avatar & Basic Info */}
          <div className="text-center space-y-4">
            <div
              className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-[#C391F3]/30 to-[#277FA7]/30 border-2 border-white/20 flex items-center justify-center text-6xl animate-in zoom-in-95 duration-500"
            >
              {user.avatar}
            </div>

            <div>
              <h2 className="font-['Geist:Bold',sans-serif] text-2xl mb-1">
                {user.name}, {user.age}
              </h2>
              {user.distance && (
                <div className="flex items-center justify-center gap-1 text-white/60">
                  <MapPin className="w-4 h-4" />
                  <span className="font-['Geist:Regular',sans-serif] text-sm">
                    {user.distance} miles away
                  </span>
                </div>
              )}
            </div>

            {user.bio && (
              <p className="font-['Geist:Regular',sans-serif] text-white/80 max-w-sm mx-auto">
                {user.bio}
              </p>
            )}
          </div>

          {/* Compatibility Score */}
          <div
            className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-2xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100"
          >
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#C391F3]" />
              <h3 className="font-['Geist:SemiBold',sans-serif] text-lg">
                What You Share
              </h3>
            </div>
            <p className="font-['Geist:Regular',sans-serif] text-white/60 text-sm mb-4">
              You have {sharedMatters.total} matter{sharedMatters.total !== 1 ? 's' : ''} in common
            </p>

            {/* Shared Dark Matters */}
            {sharedDarkMatters.length > 0 && (
              <div className="mb-4">
                <p className="font-['Geist:Medium',sans-serif] text-sm text-white/60 mb-2">
                  🌑 Shared Dark Matters
                </p>
                <div className="flex flex-wrap gap-2">
                  {sharedDarkMatters.map((matter) => (
                    <span
                      key={matter?.id}
                      className="px-3 py-1.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-white/90 text-xs font-['Geist:Medium',sans-serif]"
                    >
                      {matter?.label}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Shared Light Matters */}
            {sharedLightMatters.length > 0 && (
              <div>
                <p className="font-['Geist:Medium',sans-serif] text-sm text-white/60 mb-2">
                  ☀️ Shared Light Matters
                </p>
                <div className="flex flex-wrap gap-2">
                  {sharedLightMatters.map((matter) => (
                    <span
                      key={matter?.id}
                      className="px-3 py-1.5 rounded-full bg-yellow-400/20 border border-yellow-400/30 text-white/90 text-xs font-['Geist:Medium',sans-serif]"
                    >
                      {matter?.label}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div
            className="flex gap-3 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200"
          >
            <button
              onClick={() => onMessage(user.id)}
              className="flex-1 h-14 bg-gradient-to-r from-[#C391F3] to-[#277FA7] rounded-full flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/20 transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-['Geist:Bold',sans-serif]">Send Message</span>
            </button>

            <button
              onClick={() => setShowGiveTrophy(true)}
              className="h-14 px-6 backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-full hover:bg-[rgba(255,255,255,0.1)] transition-all"
            >
              <span className="font-['Geist:Bold',sans-serif] text-2xl">🏆</span>
            </button>
          </div>
        </div>
      </div>

      {/* Give Trophy Modal */}
      {showGiveTrophy && (
        <GiveTrophy
          recipientName={user.name}
          onClose={() => setShowGiveTrophy(false)}
          onSubmit={handleGiveTrophy}
        />
      )}
    </div>
  );
}