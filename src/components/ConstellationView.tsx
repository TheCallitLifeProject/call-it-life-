import { useMemo, useState } from 'react';
import { MOCK_USERS, getSharedMatters, type User } from '../data/mockUsers';
import { getAllDarkMatters, getAllLightMatters } from '../data/matters';
import { isUserBlocked } from '../data/blockedUsers';
import type { UserData } from '../App';
import { Sparkles, Search, Filter, X, SlidersHorizontal, TrendingUp, Heart, Users, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from './ui/button';
import { calculateEnhancedMatchScore, generateCompatibilityInsights, getMatchTier } from '../data/matchingAlgorithm';
import { TROPHIES } from '../data/trophies';

type ConstellationViewProps = {
  userData: UserData;
  onViewProfile: (user: User) => void;
};

type SortOption = 'match-score' | 'name' | 'age' | 'recent';
type FilterOption = {
  minMatchScore: number;
  minSharedDark: number;
  minSharedLight: number;
  ageRange: { min: number; max: number };
};

export function ConstellationView({ userData, onViewProfile }: ConstellationViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('match-score');
  const [showFilters, setShowFilters] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<FilterOption>({
    minMatchScore: 0,
    minSharedDark: 0,
    minSharedLight: 0,
    ageRange: { min: 18, max: 100 },
  });

  // Get all matters for lookup
  const allDarkMatters = getAllDarkMatters();
  const allLightMatters = getAllLightMatters();

  // Calculate matches with scores
  const matches = useMemo(() => {
    const userDarkIds = userData.darkMatters.map(m => m.id);
    const userLightIds = userData.lightMatters.map(m => m.id);

    return MOCK_USERS
      .filter(user => !isUserBlocked(user.id)) // Filter out blocked users
      .map(user => {
        // Use enhanced matching algorithm
        const enhancedScore = calculateEnhancedMatchScore(
          {
            darkMatters: userDarkIds,
            lightMatters: userLightIds,
            age: userData.age,
            location: userData.location,
            whyAreYouHere: { rankings: [] }, // TODO: Add this to user data
          },
          user
        );

        const shared = getSharedMatters(
          userDarkIds,
          userLightIds,
          user.darkMatters,
          user.lightMatters
        );

        return {
          user,
          score: enhancedScore.overall,
          enhancedScore,
          sharedDarkCount: shared.sharedDark.length,
          sharedLightCount: shared.sharedLight.length,
          sharedDark: shared.sharedDark.map(id => 
            allDarkMatters.find(m => m.id === id)?.label || id
          ),
          sharedLight: shared.sharedLight.map(id => 
            allLightMatters.find(m => m.id === id)?.label || id
          ),
        };
      })
      .filter(match => match.score > 0) // Only show matches with at least one shared matter
      .sort((a, b) => {
        if (sortBy === 'match-score') return b.score - a.score;
        if (sortBy === 'name') return a.user.name.localeCompare(b.user.name);
        if (sortBy === 'age') return a.user.age - b.user.age;
        if (sortBy === 'recent') {
          const aDate = a.user.joined ? new Date(a.user.joined).getTime() : 0;
          const bDate = b.user.joined ? new Date(b.user.joined).getTime() : 0;
          return bDate - aDate;
        }
        return 0;
      })
      .filter(match => {
        const nameMatch = match.user.name.toLowerCase().includes(searchQuery.toLowerCase());
        const scoreMatch = match.score >= filters.minMatchScore;
        const darkMatch = match.sharedDarkCount >= filters.minSharedDark;
        const lightMatch = match.sharedLightCount >= filters.minSharedLight;
        const ageMatch = match.user.age >= filters.ageRange.min && match.user.age <= filters.ageRange.max;
        return nameMatch && scoreMatch && darkMatch && lightMatch && ageMatch;
      });
  }, [userData, allDarkMatters, allLightMatters, searchQuery, sortBy, filters]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Your Constellation</h2>
        <p className="text-white/60">
          {matches.length} {matches.length === 1 ? 'person shares' : 'people share'} your journey
        </p>
      </div>

      {/* Search and Filter */}
      <div className="space-y-4">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <Button
            onClick={() => setShowFilters(!showFilters)}
            variant="outline"
            className={`border-white/20 text-white hover:bg-white/10 rounded-2xl px-4 ${showFilters ? 'bg-white/10' : ''}`}
          >
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* Sort Options */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { value: 'match-score', label: 'Best Match' },
            { value: 'name', label: 'Name' },
            { value: 'age', label: 'Age' },
            { value: 'recent', label: 'Recently Joined' },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setSortBy(option.value as SortOption)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                sortBy === option.value
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-white font-semibold text-lg">Filter Matches</h3>
            <button
              onClick={() => {
                setFilters({
                  minMatchScore: 0,
                  minSharedDark: 0,
                  minSharedLight: 0,
                  ageRange: { min: 18, max: 100 },
                });
              }}
              className="text-purple-400 text-sm hover:text-purple-300 transition-colors"
            >
              Reset All
            </button>
          </div>

          {/* Min Match Score */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-white/80 text-sm font-medium">Minimum Match Score</label>
              <span className="text-purple-400 font-semibold">{filters.minMatchScore}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={filters.minMatchScore}
              onChange={(e) => setFilters({ ...filters, minMatchScore: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-purple-500 [&::-webkit-slider-thumb]:to-cyan-500"
            />
          </div>

          {/* Min Shared Dark Matters */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-white/80 text-sm font-medium">🌑 Min Shared Dark Matters</label>
              <span className="text-purple-400 font-semibold">{filters.minSharedDark}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={filters.minSharedDark}
              onChange={(e) => setFilters({ ...filters, minSharedDark: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-purple-500 [&::-webkit-slider-thumb]:to-cyan-500"
            />
          </div>

          {/* Min Shared Light Matters */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-white/80 text-sm font-medium">☀️ Min Shared Light Matters</label>
              <span className="text-cyan-400 font-semibold">{filters.minSharedLight}</span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              value={filters.minSharedLight}
              onChange={(e) => setFilters({ ...filters, minSharedLight: parseInt(e.target.value) })}
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-gradient-to-r [&::-webkit-slider-thumb]:from-purple-500 [&::-webkit-slider-thumb]:to-cyan-500"
            />
          </div>

          {/* Age Range */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-white/80 text-sm font-medium">Age Range</label>
              <span className="text-cyan-400 font-semibold">{filters.ageRange.min} - {filters.ageRange.max}</span>
            </div>
            <div className="flex gap-4 items-center">
              <input
                type="number"
                min="18"
                max="100"
                value={filters.ageRange.min}
                onChange={(e) => setFilters({ ...filters, ageRange: { ...filters.ageRange, min: Math.max(18, Math.min(parseInt(e.target.value) || 18, filters.ageRange.max)) } })}
                className="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-center focus:outline-none focus:border-purple-500/50"
              />
              <div className="flex-1 h-2 bg-white/10 rounded-full relative">
                <div
                  className="absolute h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full"
                  style={{
                    left: `${((filters.ageRange.min - 18) / 82) * 100}%`,
                    right: `${100 - ((filters.ageRange.max - 18) / 82) * 100}%`,
                  }}
                />
              </div>
              <input
                type="number"
                min="18"
                max="100"
                value={filters.ageRange.max}
                onChange={(e) => setFilters({ ...filters, ageRange: { ...filters.ageRange, max: Math.max(filters.ageRange.min, Math.min(100, parseInt(e.target.value) || 100)) } })}
                className="w-20 px-3 py-2 bg-white/5 border border-white/10 rounded-xl text-white text-center focus:outline-none focus:border-cyan-500/50"
              />
            </div>
          </div>
        </div>
      )}

      {/* Matches Grid */}
      {matches.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
          <h3 className="text-xl font-semibold text-white mb-2">
            No matches yet
          </h3>
          <p className="text-white/60 text-sm">
            Check back soon as more people join your constellation
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {matches.map((match, index) => {
            const isExpanded = expandedCards.has(match.user.id);
            const trophyCount = match.user.trophyReviews?.length || 0;
            const topRanking = match.user.whyAreYouHere?.rankings?.[0];
            const rankingLabels: Record<string, string> = {
              safeSpace: '🛡️ Safe Space',
              friends: '🤝 Friends',
              networking: '💼 Networking',
              dating: '💕 Dating',
            };

            // Count trophies by type
            const trophyCounts: Record<string, number> = {};
            const allTrophyTypes = Object.keys(TROPHIES);
            
            // Initialize all trophy types with 0
            allTrophyTypes.forEach(type => {
              trophyCounts[type] = 0;
            });
            
            // Count actual trophies
            match.user.trophyReviews?.forEach(trophy => {
              trophyCounts[trophy.trophyType] = (trophyCounts[trophy.trophyType] || 0) + 1;
            });

            return (
              <div
                key={match.user.id}
                className="backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-500/50 rounded-3xl transition-all"
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s backwards`
                }}
              >
                <div className="p-6">
                  {/* User Info */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative w-16 h-16 flex-shrink-0">
                      <img
                        src={match.user.avatar}
                        alt={match.user.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white truncate">
                          {match.user.name}
                        </h3>
                        <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gradient-to-r from-purple-500/30 to-cyan-500/30 border border-purple-400/30">
                          <Sparkles className="w-3 h-3 text-cyan-300" />
                          <span className="text-cyan-300 font-semibold text-xs">
                            {match.score}%
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-white/60 text-sm mb-2">
                        {match.user.age} • {match.user.gender} • {match.user.location}
                      </p>

                      {match.user.bio && (
                        <p className="text-white/70 text-sm italic">
                          "{match.user.bio}"
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Quick Info Pills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {topRanking && (
                      <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-purple-500/20 border border-purple-500/30">
                        <span className="text-purple-200 text-xs font-medium">{rankingLabels[topRanking] || topRanking}</span>
                      </div>
                    )}
                  </div>

                  {/* Shared Matters */}
                  <div className="space-y-3">
                    {(match.sharedDarkCount > 0 || match.sharedLightCount > 0) && (
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-white/60 text-xs font-semibold uppercase tracking-wide">
                            {match.sharedDarkCount + match.sharedLightCount} Shared {match.sharedDarkCount + match.sharedLightCount === 1 ? 'Matter' : 'Matters'}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {match.sharedDark.map((label, i) => (
                            <span
                              key={`dark-${i}`}
                              className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-200 text-xs"
                            >
                              {label}
                            </span>
                          ))}
                          {match.sharedLight.map((label, i) => (
                            <span
                              key={`light-${i}`}
                              className="px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-200 text-xs"
                            >
                              {label}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Expandable Details */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-white/10 space-y-4">
                      {/* Why Are You Here */}
                      {match.user.whyAreYouHere?.response && (
                        <div>
                          <h4 className="text-white/80 font-semibold text-sm mb-2 flex items-center gap-2">
                            <span>💭</span> Why I'm Here
                          </h4>
                          <p className="text-white/70 text-sm leading-relaxed">
                            {match.user.whyAreYouHere.response}
                          </p>
                        </div>
                      )}

                      {/* Preferences */}
                      {match.user.whyAreYouHere?.rankings && match.user.whyAreYouHere.rankings.length > 0 && (
                        <div>
                          <h4 className="text-white/80 font-semibold text-sm mb-2 flex items-center gap-2">
                            <span>🎯</span> Connection Preferences
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {match.user.whyAreYouHere.rankings.map((ranking, idx) => (
                              <div
                                key={ranking}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
                                  idx === 0
                                    ? 'bg-gradient-to-r from-purple-500/30 to-cyan-500/30 border border-purple-400/40'
                                    : 'bg-white/5 border border-white/10'
                                }`}
                              >
                                <span className="text-white/80 text-xs font-medium">
                                  {idx + 1}. {rankingLabels[ranking] || ranking}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Trophies */}
                      {match.user.trophyReviews && match.user.trophyReviews.length > 0 && (
                        <div>
                          <h4 className="text-white/80 font-semibold text-sm mb-3 flex items-center gap-2">
                            <span>🏆</span> Trophies ({match.user.trophyReviews.length})
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {allTrophyTypes.map((trophyType) => {
                              const trophyDetails = TROPHIES[trophyType];
                              const count = trophyCounts[trophyType] || 0;
                              if (!trophyDetails) return null;
                              
                              return (
                                <div
                                  key={trophyType}
                                  className="flex flex-col items-center gap-0.5"
                                  title={`${trophyDetails.name}: ${count}`}
                                >
                                  <div className={`w-10 h-10 rounded-full flex items-center justify-center relative ${
                                    count > 0
                                      ? 'bg-gradient-to-br from-amber-500/30 to-yellow-500/30 border-2 border-amber-400/40'
                                      : 'bg-white/5 border border-white/10 opacity-40'
                                  }`}>
                                    <img
                                      src={trophyDetails.iconImage}
                                      alt={trophyDetails.name}
                                      className="w-6 h-6"
                                    />
                                  </div>
                                  <span className={`text-[10px] font-semibold ${
                                    count > 0 ? 'text-amber-300' : 'text-white/30'
                                  }`}>
                                    {count}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="px-6 pb-6 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const newExpanded = new Set(expandedCards);
                      if (isExpanded) {
                        newExpanded.delete(match.user.id);
                      } else {
                        newExpanded.add(match.user.id);
                      }
                      setExpandedCards(newExpanded);
                    }}
                    className="flex-1 py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/80 text-sm font-medium transition-all flex items-center justify-center gap-2"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        Show Less
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        Show More
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => onViewProfile(match.user)}
                    className="flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white text-sm font-medium transition-all"
                  >
                    View Profile →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}