export type MessageReaction = {
  id: string;
  messageId: string;
  userId: string;
  emoji: string;
  timestamp: Date;
};

const STORAGE_KEY = 'callitlife_message_reactions';

// Load reactions from localStorage
export function loadReactions(): MessageReaction[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    return parsed.map((r: any) => ({
      ...r,
      timestamp: new Date(r.timestamp),
    }));
  } catch {
    return [];
  }
}

// Save reactions to localStorage
function saveReactions(reactions: MessageReaction[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reactions));
  } catch {
    // Silently fail
  }
}

// Add or toggle a reaction
export function toggleReaction(messageId: string, userId: string, emoji: string): MessageReaction | null {
  const reactions = loadReactions();
  
  // Check if user already reacted with this emoji
  const existingIndex = reactions.findIndex(
    r => r.messageId === messageId && r.userId === userId && r.emoji === emoji
  );

  if (existingIndex !== -1) {
    // Remove reaction
    reactions.splice(existingIndex, 1);
    saveReactions(reactions);
    return null;
  } else {
    // Add reaction
    const newReaction: MessageReaction = {
      id: `reaction-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      messageId,
      userId,
      emoji,
      timestamp: new Date(),
    };
    reactions.push(newReaction);
    saveReactions(reactions);
    return newReaction;
  }
}

// Get reactions for a message
export function getReactionsForMessage(messageId: string): MessageReaction[] {
  return loadReactions().filter(r => r.messageId === messageId);
}

// Group reactions by emoji with counts
export function groupReactionsByEmoji(messageId: string): { emoji: string; count: number; userIds: string[] }[] {
  const reactions = getReactionsForMessage(messageId);
  const grouped: Record<string, { count: number; userIds: string[] }> = {};

  reactions.forEach(r => {
    if (!grouped[r.emoji]) {
      grouped[r.emoji] = { count: 0, userIds: [] };
    }
    grouped[r.emoji].count++;
    grouped[r.emoji].userIds.push(r.userId);
  });

  return Object.entries(grouped).map(([emoji, data]) => ({
    emoji,
    count: data.count,
    userIds: data.userIds,
  }));
}

// Popular reaction emojis
export const REACTION_EMOJIS = ['❤️', '👍', '😂', '🙏', '💪', '✨', '🔥', '🌟'];
