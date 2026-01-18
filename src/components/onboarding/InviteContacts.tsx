import { useState } from 'react';
import { Search, UserPlus, Users } from 'lucide-react';
import { Logo } from '../Logo';
import { Button } from '../ui/button';

// Contact avatar placeholders (TODO: Replace with real contact photos if needed)
const imgEllipse7 = "https://images.unsplash.com/photo-1672462478040-a5920e2c23d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse8 = "https://images.unsplash.com/photo-1655249493799-9cee4fe983bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse9 = "https://images.unsplash.com/photo-1695485121912-25c7ea05119c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse10 = "https://images.unsplash.com/photo-1609043238951-9bb29775f27c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse11 = "https://images.unsplash.com/photo-1677901766272-8c9d7b49f07c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse12 = "https://images.unsplash.com/photo-1758611969900-70a467bac02d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";
const imgEllipse13 = "https://images.unsplash.com/photo-1600366249664-acd65e33e5d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400";

interface Contact {
  id: string;
  name: string;
  avatar: string;
  onPlatform: boolean;
  mutuals: string[]; // Names of mutual connections
  mutualsCount: number;
}

interface InviteContactsProps {
  onNext: () => void;
  onBack: () => void;
}

// Mock contacts sorted by mutuals count (highest first)
const MOCK_CONTACTS: Contact[] = [
  { id: '2', name: 'Itachi Uchiha', avatar: imgEllipse8, onPlatform: false, mutuals: ['Serena', 'Jane Cooper', 'Monkey D. Luffy', 'Ronald Richards'], mutualsCount: 4 },
  { id: '1', name: 'Serena', avatar: imgEllipse7, onPlatform: true, mutuals: ['Jane Cooper', 'Nero Crimson', 'Ronald Richards'], mutualsCount: 3 },
  { id: '6', name: 'Monkey D. Luffy', avatar: imgEllipse12, onPlatform: true, mutuals: ['Serena', 'Ronald Richards'], mutualsCount: 2 },
  { id: '4', name: 'Jane Cooper', avatar: imgEllipse10, onPlatform: false, mutuals: ['Serena', 'Ronald Richards'], mutualsCount: 2 },
  { id: '7', name: 'Ronald Richards', avatar: imgEllipse13, onPlatform: true, mutuals: ['Serena'], mutualsCount: 1 },
  { id: '5', name: 'Nero Crimson', avatar: imgEllipse11, onPlatform: false, mutuals: ['Serena'], mutualsCount: 1 },
  { id: '3', name: 'Dracul Mihawk', avatar: imgEllipse9, onPlatform: false, mutuals: [], mutualsCount: 0 },
];

export function InviteContacts({ onNext, onBack }: InviteContactsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [invitedContacts, setInvitedContacts] = useState<Set<string>>(new Set());

  const handleInvite = (contactId: string) => {
    const newInvited = new Set(invitedContacts);
    if (newInvited.has(contactId)) {
      newInvited.delete(contactId);
    } else {
      newInvited.add(contactId);
    }
    setInvitedContacts(newInvited);
  };

  const filteredContacts = MOCK_CONTACTS.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getMutualsText = (contact: Contact) => {
    if (contact.mutualsCount === 0) return 'No mutual connections';
    if (contact.mutualsCount === 1) return `Followed by ${contact.mutuals[0]}`;
    if (contact.mutualsCount === 2) return `Followed by ${contact.mutuals[0]} and ${contact.mutuals[1]}`;
    if (contact.mutualsCount === 3) return `Followed by ${contact.mutuals[0]}, ${contact.mutuals[1]}, and 1 other`;
    return `Followed by ${contact.mutuals[0]}, ${contact.mutuals[1]}, and ${contact.mutualsCount - 2} others`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0e27] via-[#151b3d] to-[#0a0e27] text-white">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/15 blur-[100px] rounded-full" />

      {/* Header with Logo */}
      <div className="relative z-10 flex justify-center pt-8 pb-4">
        <Logo size="sm" showText={false} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-md mx-auto px-6 pb-32">
        {/* Title Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Invite Your People
          </h1>
          <p className="text-white/60 text-sm">
            Contacts with mutual connections will see your request first
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search contacts..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent"
            />
          </div>
        </div>

        {/* Contacts List - Ranked by Mutuals */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto">
          {filteredContacts.map((contact, index) => (
            <div
              key={contact.id}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-white/20 transition-all"
            >
              <div className="flex items-start gap-3">
                {/* Avatar with gradient border if on platform */}
                <div className={contact.onPlatform ? "p-[2px] rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500" : ""}>
                  <img
                    src={contact.avatar}
                    alt={contact.name}
                    className="size-12 rounded-full object-cover border-2 border-[#0a0e27]"
                  />
                </div>

                {/* Contact Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white truncate">
                      {contact.name}
                    </h3>
                    {contact.onPlatform && (
                      <div className="flex-shrink-0 px-2 py-0.5 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-full">
                        <span className="text-xs font-medium bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent">
                          On Call It Life
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Mutuals Info */}
                  <div className="flex items-center gap-1.5 text-sm text-white/60 mb-2">
                    <Users className="w-4 h-4" />
                    <span>{getMutualsText(contact)}</span>
                  </div>

                  {/* Invite Button */}
                  <button
                    onClick={() => handleInvite(contact.id)}
                    className={`w-full py-2 px-4 rounded-xl font-medium text-sm transition-all ${
                      invitedContacts.has(contact.id)
                        ? 'bg-white/10 text-white/60 border border-white/20'
                        : contact.onPlatform
                        ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 text-white hover:from-purple-500/30 hover:to-cyan-500/30'
                        : 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white hover:from-purple-600 hover:to-cyan-600'
                    }`}
                  >
                    {invitedContacts.has(contact.id) ? (
                      <span className="flex items-center justify-center gap-2">
                        ✓ {contact.onPlatform ? 'Request Sent' : 'Invited'}
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <UserPlus className="w-4 h-4" />
                        {contact.onPlatform ? 'Request to Connect' : 'Send Invite'}
                      </span>
                    )}
                  </button>
                </div>
              </div>

              {/* Rank Badge for top contacts */}
              {index < 3 && contact.mutualsCount > 0 && (
                <div className="mt-2 pt-2 border-t border-white/10">
                  <div className="flex items-center gap-2 text-xs text-purple-300">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center font-bold text-white">
                      {index + 1}
                    </div>
                    <span>Most likely to connect</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="mt-6 backdrop-blur-xl bg-purple-500/10 border border-purple-500/20 rounded-2xl p-4">
          <p className="text-sm text-white/70">
            💡 <span className="font-semibold">Just like Clubhouse,</span> people with more mutual connections are shown first. They're more likely to accept your request!
          </p>
        </div>

        {/* Done Button */}
        <div className="mt-8 flex gap-3">
          <Button
            onClick={onBack}
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10"
          >
            Back
          </Button>
          <Button
            onClick={onNext}
            className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white py-6 text-lg rounded-2xl font-semibold"
          >
            {invitedContacts.size > 0 ? `Continue (${invitedContacts.size} invited)` : 'Skip for Now'}
          </Button>
        </div>
      </div>
    </div>
  );
}