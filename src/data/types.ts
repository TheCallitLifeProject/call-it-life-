export interface User {
  id: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  profilePhoto?: string;
  darkMatters: string[];
  lightMatters: string[];
  whyHere: string;
  connectionPreferences: {
    safeSpace: boolean;
    friends: boolean;
    networking: boolean;
    dating: boolean;
  };
  trophyReviews: TrophyReview[];
  isPremium: boolean;
  createdAt: Date;
  lastActive: Date;
}

export interface Matter {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
}

export interface Trophy {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  unlockCriteria: string;
}

export interface TrophyReview {
  id: string;
  trophyId: string;
  fromUserId: string;
  fromUserName: string;
  fromUserPhoto?: string;
  review: string;
  isLocked: boolean;
  createdAt: Date;
}

export interface Match {
  user: User;
  score: number;
  sharedDarkMatters: string[];
  sharedLightMatters: string[];
  compatibilityReasons: string[];
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text?: string;
  voiceUrl?: string;
  voiceDuration?: number;
  timestamp: Date;
  reactions?: MessageReaction[];
  read: boolean;
}

export interface MessageReaction {
  userId: string;
  emoji: string;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  lastMessage?: Message;
  unreadCount: number;
  updatedAt: Date;
}

export interface ConnectionRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  message?: string;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'trophy' | 'message' | 'connection' | 'match';
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  createdAt: Date;
}

export interface StorageMode {
  mode: 'localStorage' | 'supabase' | 'hybrid';
}

export interface AuthSession {
  userId: string;
  email: string;
  accessToken: string;
  expiresAt: number;
}
