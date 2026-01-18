import { useState } from 'react';
import { Button } from './ui/button';
import { ArrowLeft, UserPlus, Users, CheckCircle, Send } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// Mock contact data
type Contact = {
  id: string;
  name: string;
  phoneNumber: string;
  isOnPlatform: boolean;
  mutualFriends: number;
  profilePhoto?: string;
  // If on platform, additional info
  bio?: string;
};

const MOCK_CONTACTS: Contact[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    phoneNumber: '+1 (555) 123-4567',
    isOnPlatform: true,
    mutualFriends: 12,
    bio: 'Living authentically through art and vulnerability',
  },
  {
    id: '2',
    name: 'Michael Chen',
    phoneNumber: '+1 (555) 234-5678',
    isOnPlatform: true,
    mutualFriends: 8,
    bio: 'Finding light in the darkest moments',
  },
  {
    id: '3',
    name: 'Emma Williams',
    phoneNumber: '+1 (555) 345-6789',
    isOnPlatform: true,
    mutualFriends: 7,
    bio: 'Connecting through shared struggles',
  },
  {
    id: '4',
    name: 'David Martinez',
    phoneNumber: '+1 (555) 456-7890',
    isOnPlatform: false,
    mutualFriends: 5,
  },
  {
    id: '5',
    name: 'Sophia Anderson',
    phoneNumber: '+1 (555) 567-8901',
    isOnPlatform: true,
    mutualFriends: 4,
    bio: 'Embracing imperfection every day',
  },
  {
    id: '6',
    name: 'James Taylor',
    phoneNumber: '+1 (555) 678-9012',
    isOnPlatform: false,
    mutualFriends: 3,
  },
  {
    id: '7',
    name: 'Olivia Brown',
    phoneNumber: '+1 (555) 789-0123',
    isOnPlatform: false,
    mutualFriends: 2,
  },
  {
    id: '8',
    name: 'Ethan Davis',
    phoneNumber: '+1 (555) 890-1234',
    isOnPlatform: true,
    mutualFriends: 2,
    bio: 'Building connections beyond the surface',
  },
  {
    id: '9',
    name: 'Isabella Garcia',
    phoneNumber: '+1 (555) 901-2345',
    isOnPlatform: false,
    mutualFriends: 1,
  },
  {
    id: '10',
    name: 'Noah Wilson',
    phoneNumber: '+1 (555) 012-3456',
    isOnPlatform: false,
    mutualFriends: 0,
  },
];

type InviteMembersPageProps = {
  onBack: () => void;
};

export function InviteMembersPage({ onBack }: InviteMembersPageProps) {
  const [hasRequestedPermission, setHasRequestedPermission] = useState(false);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [invitedContacts, setInvitedContacts] = useState<Set<string>>(new Set());

  // Sort contacts by mutual friends (descending)
  const sortedContacts = [...MOCK_CONTACTS].sort((a, b) => b.mutualFriends - a.mutualFriends);

  const onPlatformContacts = sortedContacts.filter(c => c.isOnPlatform);
  const notOnPlatformContacts = sortedContacts.filter(c => !c.isOnPlatform);

  const handleRequestPermission = () => {
    setHasRequestedPermission(true);
    // Simulate permission grant
    setTimeout(() => {
      setPermissionGranted(true);
      toast.success('Contact access granted');
    }, 500);
  };

  const handleConnect = (contactId: string) => {
    toast.success('Connection request sent!');
  };

  const handleInvite = (contactId: string) => {
    setInvitedContacts(prev => new Set([...prev, contactId]));
    toast.success('Invitation sent!');
  };

  // Permission request screen
  if (!hasRequestedPermission) {
    return (
      <div className="min-h-screen bg-black text-white pb-24">
        {/* Header */}
        <div className="sticky top-0 backdrop-blur-xl bg-black/80 border-b border-white/10 z-20 px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              onClick={onBack}
              variant="ghost"
              className="w-10 h-10 p-0 rounded-full bg-white/5 hover:bg-white/10 border border-white/10"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </Button>
            <div>
              <h2 className="text-xl font-bold text-white">Invite Members</h2>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-2xl mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-[60vh]">
          {/* Icon */}
          <div className="w-24 h-24 rounded-full mb-6 flex items-center justify-center relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 blur-xl"></div>
            <div className="relative w-full h-full rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center">
              <Users className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-white text-center mb-3">
            Find Friends on Call It Life
          </h2>

          {/* Description */}
          <p className="text-white/70 text-center mb-8 max-w-md leading-relaxed">
            We'll scan your contacts to show you who's already here and help you invite others. Your contacts are never stored or shared.
          </p>

          {/* Permission Button */}
          <Button
            onClick={handleRequestPermission}
            className="w-full max-w-sm h-14 bg-gradient-to-r from-[#c391f3] to-[#277fa7] hover:opacity-90 rounded-2xl flex items-center justify-center gap-2"
          >
            <Users className="w-5 h-5" />
            <span className="font-semibold">Access Contacts</span>
          </Button>

          {/* Skip */}
          <button
            onClick={onBack}
            className="mt-4 text-white/60 hover:text-white/80 text-sm"
          >
            Skip for now
          </button>
        </div>
      </div>
    );
  }

  // Main contacts list
  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Header */}
      <div className="sticky top-0 backdrop-blur-xl bg-black/80 border-b border-white/10 z-20 px-6 py-4">
        <div className="flex items-center gap-4">
          <Button
            onClick={onBack}
            variant="ghost"
            className="w-10 h-10 p-0 rounded-full bg-white/5 hover:bg-white/10 border border-white/10"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </Button>
          <div>
            <h2 className="text-xl font-bold text-white">Invite Members</h2>
            <p className="text-white/60 text-sm">
              {onPlatformContacts.length} contacts on Call It Life
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-6 py-6 space-y-8">
        {/* On Platform Section */}
        {onPlatformContacts.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-white/10 flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-cyan-400" />
              </div>
              <h3 className="text-lg font-bold text-white">
                On Call It Life ({onPlatformContacts.length})
              </h3>
            </div>

            <div className="space-y-3">
              {onPlatformContacts.map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onAction={() => handleConnect(contact.id)}
                  actionLabel="Connect"
                  actionIcon={<UserPlus className="w-4 h-4" />}
                />
              ))}
            </div>
          </div>
        )}

        {/* Not On Platform Section */}
        {notOnPlatformContacts.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-white/5 to-white/10 border border-white/10 flex items-center justify-center">
                <Send className="w-4 h-4 text-white/60" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Invite to Call It Life ({notOnPlatformContacts.length})
              </h3>
            </div>

            <div className="space-y-3">
              {notOnPlatformContacts.map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onAction={() => handleInvite(contact.id)}
                  actionLabel={invitedContacts.has(contact.id) ? "Invited" : "Invite"}
                  actionIcon={<Send className="w-4 h-4" />}
                  actionDisabled={invitedContacts.has(contact.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Contact Card Component
function ContactCard({
  contact,
  onAction,
  actionLabel,
  actionIcon,
  actionDisabled = false,
}: {
  contact: Contact;
  onAction: () => void;
  actionLabel: string;
  actionIcon: React.ReactNode;
  actionDisabled?: boolean;
}) {
  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="w-14 h-14 rounded-full flex-shrink-0 relative">
          {contact.isOnPlatform ? (
            <>
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 blur-sm opacity-50"></div>
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg">
                {contact.name.charAt(0)}
              </div>
            </>
          ) : (
            <div className="w-full h-full rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/60 font-bold text-lg">
              {contact.name.charAt(0)}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-semibold">{contact.name}</h4>
              
              {/* Mutual Friends */}
              {contact.mutualFriends > 0 && (
                <div className="flex items-center gap-1.5 mt-1">
                  <Users className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-cyan-400 text-xs font-medium">
                    {contact.mutualFriends} mutual {contact.mutualFriends === 1 ? 'friend' : 'friends'}
                  </span>
                </div>
              )}

              {/* Bio (if on platform) */}
              {contact.bio && (
                <p className="text-white/60 text-sm mt-1.5 line-clamp-1">
                  {contact.bio}
                </p>
              )}
            </div>

            {/* Action Button */}
            <Button
              onClick={onAction}
              disabled={actionDisabled}
              className={`flex-shrink-0 h-9 px-4 rounded-xl flex items-center gap-2 text-sm font-medium ${
                actionDisabled
                  ? 'bg-white/10 text-white/40 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#c391f3] to-[#277fa7] hover:opacity-90 text-white'
              }`}
            >
              {actionIcon}
              {actionLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
