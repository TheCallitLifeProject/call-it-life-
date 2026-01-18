import { Sparkles, MessageCircle, Award, User, Users } from 'lucide-react';

type BottomNavProps = {
  currentView: 'discover' | 'connections' | 'messages' | 'trophies' | 'profile';
  onNavigate: (view: 'discover' | 'connections' | 'messages' | 'trophies' | 'profile') => void;
};

export function BottomNav({ currentView, onNavigate }: BottomNavProps) {
  const navItems = [
    { id: 'discover' as const, label: 'Discover', icon: Sparkles },
    { id: 'connections' as const, label: 'Network', icon: Users },
    { id: 'messages' as const, label: 'Messages', icon: MessageCircle },
    { id: 'trophies' as const, label: 'Trophies', icon: Award },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 backdrop-blur-xl bg-[#020617]/90 border-t border-white/10 z-40">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex items-center justify-around py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30'
                    : 'hover:bg-white/5'
                }`}
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-purple-300' : 'text-white/60'
                  }`}
                />
                <span
                  className={`text-xs transition-colors ${
                    isActive ? 'text-white font-semibold' : 'text-white/60'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}