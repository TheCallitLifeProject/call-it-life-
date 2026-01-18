import { useState, useMemo } from 'react';
import { MOCK_USERS, type User } from '../data/mockUsers';
import { getUserConnections } from '../data/connections';
import { isUserBlocked } from '../data/blockedUsers';
import { Users, Search, X, MessageCircle, Bitcoin } from 'lucide-react';
import { Button } from './ui/button';

type ConnectionsViewProps = {
  onViewProfile: (user: User) => void;
  onMessageUser: (user: User) => void;
};

export function ConnectionsView({ onViewProfile, onMessageUser }: ConnectionsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  // Get all connected users
  const connections = useMemo(() => {
    const userConnections = getUserConnections();
    
    return userConnections
      .map(conn => {
        const user = MOCK_USERS.find(u => u.id === conn.userId);
        if (!user || isUserBlocked(user.id)) return null;
        
        return {
          user,
          connectedAt: conn.connectedAt,
        };
      })
      .filter((conn): conn is { user: User; connectedAt: Date } => conn !== null)
      .sort((a, b) => b.connectedAt.getTime() - a.connectedAt.getTime());
  }, []);

  // Filter connections by search query
  const filteredConnections = useMemo(() => {
    if (!searchQuery) return connections;
    
    const query = searchQuery.toLowerCase();
    return connections.filter(conn =>
      conn.user.name.toLowerCase().includes(query) ||
      conn.user.location.toLowerCase().includes(query)
    );
  }, [connections, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white mb-2">Your Connections</h2>
        <p className="text-white/60">
          {connections.length} {connections.length === 1 ? 'person' : 'people'} in your network
        </p>
      </div>

      {/* Search */}
      {connections.length > 0 && (
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search connections..."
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
      )}

      {/* Empty State */}
      {connections.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center mb-6">
            <Users className="w-12 h-12 text-purple-300" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            No connections yet
          </h3>
          <p className="text-white/60 mb-4">
            Start connecting with people in your constellation to build your network
          </p>
        </div>
      ) : filteredConnections.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
          <h3 className="text-xl font-semibold text-white mb-2">
            No matches found
          </h3>
          <p className="text-white/60">
            Try adjusting your search query
          </p>
        </div>
      ) : (
        /* Connections Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredConnections.map(({ user, connectedAt }) => (
            <div
              key={user.id}
              className="backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-500/50 rounded-3xl p-5 transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                />
                
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-white truncate mb-1">
                    {user.name}
                  </h3>
                  <p className="text-white/60 text-sm mb-1">
                    {user.age} - {user.gender} - {user.location}
                  </p>
                  <p className="text-white/40 text-xs">
                    Connected {connectedAt.toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>

              {user.bio && (
                <p className="text-white/70 text-sm italic mb-4">
                  "{user.bio}"
                </p>
              )}

              {/* Quick Stats */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-1 text-xs text-white/60">
                  <span className="text-purple-400">{user.darkMatters.length}</span>
                  <span>🌑</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-white/60">
                  <span className="text-cyan-400">{user.lightMatters.length}</span>
                  <span>☀️</span>
                </div>
                {user.trophyReviews && user.trophyReviews.length > 0 && (
                  <div className="flex items-center gap-1 text-xs text-white/60">
                    <span className="text-amber-400">{user.trophyReviews.length}</span>
                    <span>🏆</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  onClick={() => onMessageUser(user)}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-sm"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Message
                </Button>
                {user.bitcoinAddress && (
                  <Button
                    onClick={() => onViewProfile(user)}
                    className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl text-sm px-4"
                    title="Tip Bitcoin"
                  >
                    <Bitcoin className="w-4 h-4" />
                  </Button>
                )}
                <Button
                  onClick={() => onViewProfile(user)}
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl text-sm px-6"
                >
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}