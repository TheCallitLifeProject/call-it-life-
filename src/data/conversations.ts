import type { User } from './mockUsers';

export type Message = {
  id: string;
  type: 'voice' | 'text' | 'image';
  content: string;
  duration?: string;
  timestamp: string;
  sender: 'me' | 'them';
  isRead?: boolean;
};

export type Conversation = {
  userId: string;
  lastMessage: string;
  lastMessageType: 'voice' | 'text' | 'image';
  timestamp: Date;
  unreadCount: number;
  messages: Message[];
};

const STORAGE_KEY = 'callitlife_conversations';

// Load conversations from localStorage
export function loadConversations(): Conversation[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    // Convert timestamp strings back to Date objects
    return parsed.map((conv: any) => ({
      ...conv,
      timestamp: new Date(conv.timestamp),
    }));
  } catch {
    return [];
  }
}

// Save conversations to localStorage
export function saveConversations(conversations: Conversation[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

// Get conversation with a specific user
export function getConversation(userId: string): Conversation | undefined {
  const conversations = loadConversations();
  return conversations.find(conv => conv.userId === userId);
}

// Create or update a conversation
export function upsertConversation(conversation: Conversation) {
  const conversations = loadConversations();
  const existingIndex = conversations.findIndex(c => c.userId === conversation.userId);
  
  if (existingIndex >= 0) {
    conversations[existingIndex] = conversation;
  } else {
    conversations.push(conversation);
  }
  
  saveConversations(conversations);
}

// Add a message to a conversation
export function addMessage(
  userId: string,
  message: Message,
  user: User
): Conversation {
  const conversations = loadConversations();
  const existingConv = conversations.find(c => c.userId === userId);
  
  const lastMessagePreview = 
    message.type === 'voice' 
      ? `🎤 Voice message (${message.duration})` 
      : message.type === 'text'
      ? message.content
      : '📷 Image';
  
  const updatedConv: Conversation = existingConv
    ? {
        ...existingConv,
        messages: [...existingConv.messages, message],
        lastMessage: lastMessagePreview,
        lastMessageType: message.type,
        timestamp: new Date(),
        unreadCount: message.sender === 'them' ? existingConv.unreadCount + 1 : existingConv.unreadCount,
      }
    : {
        userId,
        messages: [message],
        lastMessage: lastMessagePreview,
        lastMessageType: message.type,
        timestamp: new Date(),
        unreadCount: message.sender === 'them' ? 1 : 0,
      };
  
  upsertConversation(updatedConv);
  return updatedConv;
}

// Mark conversation as read
export function markConversationAsRead(userId: string) {
  const conversations = loadConversations();
  const conv = conversations.find(c => c.userId === userId);
  
  if (conv) {
    conv.unreadCount = 0;
    conv.messages = conv.messages.map(m => ({ ...m, isRead: true }));
    saveConversations(conversations);
  }
}

// Delete a conversation
export function deleteConversation(userId: string) {
  const conversations = loadConversations().filter(c => c.userId !== userId);
  saveConversations(conversations);
}

// Get all conversations sorted by most recent
export function getAllConversations(): Conversation[] {
  return loadConversations().sort((a, b) => 
    b.timestamp.getTime() - a.timestamp.getTime()
  );
}

// Create initial mock conversations for demo purposes
export function createMockConversations() {
  const mockConversations: Conversation[] = [
    {
      userId: 'user-1',
      lastMessage: '🎤 Voice message (02:35)',
      lastMessageType: 'voice',
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
      unreadCount: 1,
      messages: [
        {
          id: 'm1',
          type: 'voice',
          content: 'voice-1',
          duration: '01:20',
          timestamp: '2:30 PM',
          sender: 'them',
          isRead: false,
        },
        {
          id: 'm2',
          type: 'voice',
          content: 'voice-2',
          duration: '02:10',
          timestamp: '2:45 PM',
          sender: 'me',
          isRead: true,
        },
        {
          id: 'm3',
          type: 'voice',
          content: 'voice-3',
          duration: '02:35',
          timestamp: '3:00 PM',
          sender: 'them',
          isRead: false,
        },
      ],
    },
    {
      userId: 'user-2',
      lastMessage: 'Thanks for sharing that with me! 😊',
      lastMessageType: 'text',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      unreadCount: 0,
      messages: [
        {
          id: 'm4',
          type: 'voice',
          content: 'voice-4',
          duration: '01:45',
          timestamp: '12:30 PM',
          sender: 'me',
          isRead: true,
        },
        {
          id: 'm5',
          type: 'text',
          content: 'Thanks for sharing that with me! 😊',
          timestamp: '12:45 PM',
          sender: 'them',
          isRead: true,
        },
      ],
    },
    {
      userId: 'user-4',
      lastMessage: '🎤 Voice message (03:15)',
      lastMessageType: 'voice',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      unreadCount: 0,
      messages: [
        {
          id: 'm6',
          type: 'voice',
          content: 'voice-5',
          duration: '03:15',
          timestamp: 'Yesterday',
          sender: 'me',
          isRead: true,
        },
      ],
    },
  ];
  
  // Only create if there are no conversations
  const existing = loadConversations();
  if (existing.length === 0) {
    saveConversations(mockConversations);
  }
}
