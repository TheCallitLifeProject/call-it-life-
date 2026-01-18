import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, MapPin, User, Sparkles, X } from 'lucide-react';
import { MOCK_USERS, calculateMatchScore, getSharedMatters, User as UserType } from '../data/mockUsers';
import { getConnectionStatus, sendConnectionRequest, getPendingRequest, acceptConnectionRequest, rejectConnectionRequest } from '../data/connectionRequests';
import { ALL_DARK_MATTERS, ALL_LIGHT_MATTERS } from '../data/matters';
import { Button } from './ui/button';

type DiscoverViewProps = {
  currentUser: {
    darkMatters: string[];
    lightMatters: string[];
    age: number;
    location: string;
  };
  onViewProfile: (userId: string) => void;
};

type FilterOptions = {
  ageMin: number;
  ageMax: number;
  distance: number;
  gender: string;
  darkMatters: string[];
  lightMatters: string[];
};

export function DiscoverView({ currentUser, onViewProfile }: DiscoverViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [view, setView] = useState<'suggested' | 'all'>('suggested');
  const [filters, setFilters] = useState<FilterOptions>({
    ageMin: 18,
    ageMax: 99,
    distance: 100, // miles
    gender: 'all',
    darkMatters: [],
    lightMatters: [],
  });
  const [refreshKey, setRefreshKey] = useState(0);

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    let users = MOCK_USERS.filter(user => {
      const status = getConnectionStatus(user.id);
      // Don't show already connected users
      if (status === 'connected') return false;

      // Age filter
      if (user.age < filters.ageMin || user.age > filters.ageMax) return false;

      // Gender filter
      if (filters.gender !== 'all' && user.gender.toLowerCase() !== filters.gender.toLowerCase()) return false;

      // Dark matters filter
      if (filters.darkMatters.length > 0) {
        const hasMatch = filters.darkMatters.some(matter => user.darkMatters.includes(matter));
        if (!hasMatch) return false;
      }

      // Light matters filter
      if (filters.lightMatters.length > 0) {
        const hasMatch = filters.lightMatters.some(matter => user.lightMatters.includes(matter));
        if (!hasMatch) return false;
      }

      // Search query
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const nameMatch = user.name.toLowerCase().includes(query);
        const locationMatch = user.location.toLowerCase().includes(query);
        const bioMatch = user.bio?.toLowerCase().includes(query);
        if (!nameMatch && !locationMatch && !bioMatch) return false;
      }

      return true;
    });

    // Calculate match scores
    const usersWithScores = users.map(user => ({
      ...user,
      matchScore: calculateMatchScore(
        currentUser.darkMatters,
        currentUser.lightMatters,
        user.darkMatters,
        user.lightMatters
      ),
    }));

    // Sort by match score
    usersWithScores.sort((a, b) => b.matchScore - a.matchScore);

    // In suggested view, only show users with at least 30% match
    if (view === 'suggested') {
      return usersWithScores.filter(user => user.matchScore >= 30);
    }

    return usersWithScores;
  }, [currentUser, filters, searchQuery, view, refreshKey]);

  const handleSendRequest = (userId: string) => {
    sendConnectionRequest(userId, 'Hey! Would love to connect and share our journeys.');
    setRefreshKey(k => k + 1);
  };

  const handleAcceptRequest = (userId: string) => {
    const request = getPendingRequest(userId);
    if (request) {
      acceptConnectionRequest(request.id);
      setRefreshKey(k => k + 1);
    }
  };

  const handleRejectRequest = (userId: string) => {
    const request = getPendingRequest(userId);
    if (request) {
      rejectConnectionRequest(request.id);
      setRefreshKey(k => k + 1);
    }
  };

  const resetFilters = () => {
    setFilters({
      ageMin: 18,
      ageMax: 99,
      distance: 100,
      gender: 'all',
      darkMatters: [],
      lightMatters: [],
    });
  };

  const hasActiveFilters = filters.ageMin !== 18 || filters.ageMax !== 99 || 
                           filters.gender !== 'all' || filters.darkMatters.length > 0 || 
                           filters.lightMatters.length > 0;

  return (
    <div className="min-h-screen bg-[#020617] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 backdrop-blur-xl bg-[#020617]/95 border-b border-white/10">
        <div className="p-6 space-y-4">
          <h1 className="text-3xl font-bold text-white">Discover</h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search by name, location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50"
            />
          </div>

          {/* View Toggle & Filters */}
          <div className="flex items-center gap-3">
            <div className="flex-1 flex gap-2 p-1 bg-white/5 rounded-xl">
              <button
                onClick={() => setView('suggested')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                  view === 'suggested'
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4 inline-block mr-2" />
                Suggested
              </button>
              <button
                onClick={() => setView('all')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                  view === 'all'
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                All Users
              </button>
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-3 rounded-xl border transition-all relative ${
                hasActiveFilters
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 border-transparent text-white'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              {hasActiveFilters && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full" />
              )}
            </button>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 space-y-4">
              {/* Age Range */}
              <div>
                <label className="text-white/80 text-sm font-medium mb-2 block">
                  Age Range: {filters.ageMin} - {filters.ageMax}
                </label>
                <div className="flex gap-3">
                  <input
                    type="range"
                    min="18"
                    max="99"
                    value={filters.ageMin}
                    onChange={(e) => setFilters(f => ({ ...f, ageMin: parseInt(e.target.value) }))}
                    className="flex-1"
                  />
                  <input
                    type="range"
                    min="18"
                    max="99"
                    value={filters.ageMax}
                    onChange={(e) => setFilters(f => ({ ...f, ageMax: parseInt(e.target.value) }))}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Gender */}
              <div>
                <label className="text-white/80 text-sm font-medium mb-2 block">Gender</label>
                <select
                  value={filters.gender}
                  onChange={(e) => setFilters(f => ({ ...f, gender: e.target.value }))}
                  className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-purple-500/50"
                >
                  <option value="all">All</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="non-binary">Non-binary</option>
                </select>
              </div>

              {/* Dark Matters */}
              <div>
                <label className="text-white/80 text-sm font-medium mb-2 block">
                  Dark Matters ({filters.darkMatters.length} selected)
                </label>
                <div className="max-h-32 overflow-y-auto space-y-1">
                  {ALL_DARK_MATTERS.map(matter => (
                    <label key={matter.id} className="flex items-center gap-2 text-white/70 text-sm cursor-pointer hover:text-white">
                      <input
                        type="checkbox"
                        checked={filters.darkMatters.includes(matter.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters(f => ({ ...f, darkMatters: [...f.darkMatters, matter.id] }));
                          } else {
                            setFilters(f => ({ ...f, darkMatters: f.darkMatters.filter(id => id !== matter.id) }));
                          }
                        }}
                        className="rounded"
                      />
                      {matter.label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Light Matters */}
              <div>
                <label className="text-white/80 text-sm font-medium mb-2 block">
                  Light Matters ({filters.lightMatters.length} selected)
                </label>
                <div className="max-h-32 overflow-y-auto space-y-1">
                  {ALL_LIGHT_MATTERS.map(matter => (
                    <label key={matter.id} className="flex items-center gap-2 text-white/70 text-sm cursor-pointer hover:text-white">
                      <input
                        type="checkbox"
                        checked={filters.lightMatters.includes(matter.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters(f => ({ ...f, lightMatters: [...f.lightMatters, matter.id] }));
                          } else {
                            setFilters(f => ({ ...f, lightMatters: f.lightMatters.filter(id => id !== matter.id) }));
                          }
                        }}
                        className="rounded"
                      />
                      {matter.label}
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Button */}
              {hasActiveFilters && (
                <Button
                  onClick={resetFilters}
                  variant="outline"
                  className="w-full border-white/10 text-white/70 hover:text-white"
                >
                  Reset Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* User Grid */}
      <div className="p-6 space-y-4">
        {filteredUsers.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
              <Search className="w-10 h-10 text-white/20" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No users found</h3>
            <p className="text-white/60">Try adjusting your filters or search terms</p>
          </div>
        ) : (
          filteredUsers.map((user) => {
            const status = getConnectionStatus(user.id);
            const pendingRequest = getPendingRequest(user.id);
            const { sharedDark, sharedLight } = getSharedMatters(
              currentUser.darkMatters,
              currentUser.lightMatters,
              user.darkMatters,
              user.lightMatters
            );

            return (
              <div
                key={user.id}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex gap-4">
                  {/* Avatar */}
                  <div
                    onClick={() => onViewProfile(user.id)}
                    className="cursor-pointer relative flex-shrink-0"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 p-0.5">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    {/* Match Badge */}
                    <div className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 text-white text-xs font-bold">
                      {user.matchScore}%
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div
                      onClick={() => onViewProfile(user.id)}
                      className="cursor-pointer"
                    >
                      <h3 className="text-lg font-semibold text-white mb-1">{user.name}</h3>
                      <div className="flex items-center gap-3 text-white/60 text-sm mb-2">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {user.age}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {user.location}
                        </span>
                      </div>
                      {user.bio && (
                        <p className="text-white/70 text-sm mb-3 line-clamp-2">{user.bio}</p>
                      )}
                    </div>

                    {/* Shared Matters */}
                    {(sharedDark.length > 0 || sharedLight.length > 0) && (
                      <div className="mb-3">
                        <p className="text-white/60 text-xs mb-1">
                          {sharedDark.length + sharedLight.length} shared matter{sharedDark.length + sharedLight.length !== 1 ? 's' : ''}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {[...sharedDark.slice(0, 3), ...sharedLight.slice(0, 3)].map((matterId, idx) => {
                            const matter = [...ALL_DARK_MATTERS, ...ALL_LIGHT_MATTERS].find(m => m.id === matterId);
                            return matter ? (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-white/10 border border-white/20 rounded-full text-white/80 text-xs"
                              >
                                {matter.label}
                              </span>
                            ) : null;
                          })}
                          {sharedDark.length + sharedLight.length > 6 && (
                            <span className="px-2 py-0.5 text-white/60 text-xs">
                              +{sharedDark.length + sharedLight.length - 6} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    {status === 'none' && (
                      <Button
                        onClick={() => handleSendRequest(user.id)}
                        className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl"
                      >
                        Send Request
                      </Button>
                    )}

                    {status === 'pending-sent' && (
                      <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-center">
                        <p className="text-white/60 text-sm">Request Sent</p>
                      </div>
                    )}

                    {status === 'pending-received' && pendingRequest && (
                      <div className="space-y-2">
                        {pendingRequest.message && (
                          <div className="px-3 py-2 bg-white/5 border border-white/10 rounded-xl">
                            <p className="text-white/80 text-sm italic">"{pendingRequest.message}"</p>
                          </div>
                        )}
                        <div className="flex gap-2">
                          <Button
                            onClick={() => handleAcceptRequest(user.id)}
                            className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl"
                          >
                            Accept
                          </Button>
                          <Button
                            onClick={() => handleRejectRequest(user.id)}
                            variant="outline"
                            className="flex-1 border-white/10 text-white/70 hover:text-white rounded-xl"
                          >
                            Decline
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
