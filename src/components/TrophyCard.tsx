import type { Trophy } from '../data/trophies';

interface TrophyCardProps {
  trophy: Trophy;
  count?: number;
  isLocked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function TrophyCard({ trophy, count, isLocked = false, size = 'md', onClick }: TrophyCardProps) {
  const sizes = {
    sm: {
      container: 'w-20 h-20',
      icon: 'w-10 h-10',
      badge: 'w-5 h-5 text-xs',
    },
    md: {
      container: 'w-24 h-24',
      icon: 'w-12 h-12',
      badge: 'w-6 h-6 text-sm',
    },
    lg: {
      container: 'w-32 h-32',
      icon: 'w-16 h-16',
      badge: 'w-8 h-8 text-base',
    },
  };

  const { container, icon, badge } = sizes[size];

  return (
    <button
      onClick={onClick}
      disabled={isLocked}
      className="group relative hover:scale-105 active:scale-95 transition-transform duration-200"
    >
      {/* Trophy Circle with premium gradient border */}
      <div className="relative" style={{ width: 'fit-content' }}>
        {/* Gradient border */}
        <div className={`${container.replace('w-', 'w-[calc(').replace('h-', 'h-[calc(').replace(' ', '+6px)] ').replace(' ', '+6px)] ')} rounded-full p-[3px]`} style={{
          background: isLocked 
            ? 'rgba(255, 255, 255, 0.1)' 
            : 'linear-gradient(135deg, #C391F3 0%, #5B8FD9 50%, #3FB8AF 100%)'
        }}>
          {/* Trophy Circle */}
          <div className={`${container} rounded-full relative flex items-center justify-center transition-all duration-300`}>
            {/* Radial gradient background matching Figma */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_#2D4461_0%,_#0F1419_70%)]" />

            {/* Icon */}
            {isLocked ? (
              <span className="text-3xl grayscale opacity-30 relative z-10">🔒</span>
            ) : trophy.iconImage ? (
              <img 
                src={trophy.iconImage} 
                alt={trophy.name}
                className={`${icon} object-contain relative z-10`}
              />
            ) : (
              <span className={`${icon.replace('w-', 'text-').replace('h-', '')} relative z-10`}>
                {trophy.icon}
              </span>
            )}

            {/* Count Badge */}
            {count !== undefined && count > 0 && !isLocked && (
              <div
                className={`absolute -top-1 -right-1 ${badge} rounded-full flex items-center justify-center font-['Geist:Bold',sans-serif] text-white shadow-lg z-20`}
                style={{
                  background: `linear-gradient(135deg, ${trophy.color.primary}, ${trophy.color.secondary})`,
                }}
              >
                {count}
              </div>
            )}

            {/* Locked overlay */}
            {isLocked && (
              <div className="absolute inset-0 rounded-full bg-black/40 z-10" />
            )}
          </div>
        </div>

        {/* Hover effect - glow */}
        {!isLocked && (
          <div
            className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
            style={{
              background: `radial-gradient(circle, ${trophy.color.primary}44, transparent)`,
            }}
          />
        )}
      </div>
    </button>
  );
}