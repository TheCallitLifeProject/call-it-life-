import type { TrophyType, TrophyReview } from './trophies';
import { addNotification } from './notifications';

// Storage for trophies given by the current user
export type GivenTrophy = {
  id: string;
  recipientId: string;
  recipientName: string;
  trophyType: TrophyType;
  message: string;
  timestamp: Date;
};

// Storage for trophies received by the current user
export type ReceivedTrophy = {
  id: string;
  fromUserId: string;
  fromUserName: string;
  trophyType: TrophyType;
  message: string;
  timestamp: Date;
  isLocked: boolean;
};

const STORAGE_KEY_GIVEN = 'callitlife_given_trophies';
const STORAGE_KEY_RECEIVED = 'callitlife_received_trophies';

// Load trophies from localStorage
function loadTrophies<T>(storageKey: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    // Convert timestamp strings back to Date objects
    return parsed.map((trophy: any) => ({
      ...trophy,
      timestamp: new Date(trophy.timestamp),
    }));
  } catch {
    return [];
  }
}

// Save trophies to localStorage
function saveTrophies<T>(storageKey: string, trophies: T[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(trophies));
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

// Get all trophies given by current user
export function getGivenTrophies(): GivenTrophy[] {
  return loadTrophies<GivenTrophy>(STORAGE_KEY_GIVEN);
}

// Get all trophies received by current user
export function getReceivedTrophies(): ReceivedTrophy[] {
  return loadTrophies<ReceivedTrophy>(STORAGE_KEY_RECEIVED);
}

// Give a trophy to someone
export function giveTrophy(
  recipientId: string,
  recipientName: string,
  trophyType: TrophyType,
  message: string
): GivenTrophy {
  const newTrophy: GivenTrophy = {
    id: `given-${Date.now()}`,
    recipientId,
    recipientName,
    trophyType,
    message,
    timestamp: new Date(),
  };
  
  const trophies = getGivenTrophies();
  trophies.push(newTrophy);
  saveTrophies(STORAGE_KEY_GIVEN, trophies);
  
  return newTrophy;
}

// Simulate receiving a trophy (for demo purposes)
export function receiveTrophy(
  fromUserId: string,
  fromUserName: string,
  trophyType: TrophyType,
  message: string,
  isLocked: boolean = true
): ReceivedTrophy {
  const newTrophy: ReceivedTrophy = {
    id: `received-${Date.now()}`,
    fromUserId,
    fromUserName,
    trophyType,
    message,
    timestamp: new Date(),
    isLocked,
  };
  
  const trophies = getReceivedTrophies();
  trophies.push(newTrophy);
  saveTrophies(STORAGE_KEY_RECEIVED, trophies);
  
  return newTrophy;
}

// Unlock all trophies (when user upgrades to paid tier)
export function unlockAllTrophies() {
  const trophies = getReceivedTrophies();
  const unlockedTrophies = trophies.map(trophy => ({
    ...trophy,
    isLocked: false,
  }));
  saveTrophies(STORAGE_KEY_RECEIVED, unlockedTrophies);
  return unlockedTrophies;
}

// Count trophies by type
export function countTrophiesByType(trophies: ReceivedTrophy[]): Record<TrophyType, number> {
  return trophies.reduce((acc, trophy) => {
    acc[trophy.trophyType] = (acc[trophy.trophyType] || 0) + 1;
    return acc;
  }, {} as Record<TrophyType, number>);
}

// Initialize with mock received trophies for demo
export function initializeMockReceivedTrophies() {
  const existing = getReceivedTrophies();
  if (existing.length === 0) {
    const mockTrophies: ReceivedTrophy[] = [
      {
        id: 'mock-1',
        fromUserId: 'user-1',
        fromUserName: 'Sarah Mitchell',
        trophyType: 'wise-owl',
        message: 'Your advice about managing work-life balance was incredibly insightful. You helped me see things from a completely different perspective and I\'m so grateful.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
        isLocked: true,
      },
      {
        id: 'mock-2',
        fromUserId: 'user-3',
        fromUserName: 'Emma Rodriguez',
        trophyType: 'heart-of-gold',
        message: 'Thank you for being there when I was going through my divorce. Your kindness and empathy meant the world to me during that difficult time.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5), // 5 days ago
        isLocked: true,
      },
      {
        id: 'mock-3',
        fromUserId: 'user-4',
        fromUserName: 'David Kim',
        trophyType: 'unsung-hero',
        message: 'Your story of overcoming anxiety inspired me to keep fighting. You gave me hope when I needed it most.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 7 days ago
        isLocked: true,
      },
      {
        id: 'mock-4',
        fromUserId: 'user-7',
        fromUserName: 'Alex Rivera',
        trophyType: 'rising-phoenix',
        message: 'Watching your transformation has been incredible. You\'ve shown me that real change is possible.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10), // 10 days ago
        isLocked: true,
      },
      {
        id: 'mock-5',
        fromUserId: 'user-2',
        fromUserName: 'James Parker',
        trophyType: 'laughter-legend',
        message: 'You always know how to make me smile, even on the hardest days.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12), // 12 days ago
        isLocked: true,
      },
    ];
    
    saveTrophies(STORAGE_KEY_RECEIVED, mockTrophies);
  }
}