export type Matter = {
  id: string;
  label: string;
  category: string;
};

export const DARK_MATTERS: Matter[] = [
  // Mental Health
  { id: 'dm-anxiety', label: 'Anxiety', category: 'Mental Health' },
  { id: 'dm-depression', label: 'Depression', category: 'Mental Health' },
  { id: 'dm-ptsd', label: 'PTSD', category: 'Mental Health' },
  { id: 'dm-ocd', label: 'OCD', category: 'Mental Health' },
  { id: 'dm-adhd', label: 'ADHD', category: 'Mental Health' },
  { id: 'dm-burnout', label: 'Burnout', category: 'Mental Health' },
  { id: 'dm-loneliness', label: 'Loneliness', category: 'Mental Health' },
  { id: 'dm-self-esteem', label: 'Low Self-Esteem', category: 'Mental Health' },

  // Physical Health
  { id: 'dm-chronic-pain', label: 'Chronic Pain', category: 'Physical Health' },
  { id: 'dm-chronic-illness', label: 'Chronic Illness', category: 'Physical Health' },
  { id: 'dm-disability', label: 'Disability', category: 'Physical Health' },
  { id: 'dm-insomnia', label: 'Insomnia', category: 'Physical Health' },
  { id: 'dm-eating-disorder', label: 'Eating Disorder', category: 'Physical Health' },

  // Relationships
  { id: 'dm-divorce', label: 'Divorce', category: 'Relationships' },
  { id: 'dm-breakup', label: 'Heartbreak', category: 'Relationships' },
  { id: 'dm-family-conflict', label: 'Family Conflict', category: 'Relationships' },
  { id: 'dm-toxic-relationship', label: 'Toxic Relationship', category: 'Relationships' },
  { id: 'dm-betrayal', label: 'Betrayal', category: 'Relationships' },

  // Life Challenges
  { id: 'dm-grief', label: 'Grief & Loss', category: 'Life Challenges' },
  { id: 'dm-unemployment', label: 'Unemployment', category: 'Life Challenges' },
  { id: 'dm-financial-stress', label: 'Financial Stress', category: 'Life Challenges' },
  { id: 'dm-career-crisis', label: 'Career Crisis', category: 'Life Challenges' },
  { id: 'dm-identity-crisis', label: 'Identity Crisis', category: 'Life Challenges' },
  { id: 'dm-immigration', label: 'Immigration Challenges', category: 'Life Challenges' },

  // Addiction & Recovery
  { id: 'dm-addiction', label: 'Addiction', category: 'Addiction & Recovery' },
  { id: 'dm-recovery', label: 'In Recovery', category: 'Addiction & Recovery' },

  // Trauma
  { id: 'dm-abuse', label: 'Abuse Survivor', category: 'Trauma' },
  { id: 'dm-trauma', label: 'Trauma', category: 'Trauma' },
];

export const LIGHT_MATTERS: Matter[] = [
  // Arts & Creativity
  { id: 'lm-music', label: 'Music', category: 'Arts & Creativity' },
  { id: 'lm-painting', label: 'Painting', category: 'Arts & Creativity' },
  { id: 'lm-writing', label: 'Writing', category: 'Arts & Creativity' },
  { id: 'lm-photography', label: 'Photography', category: 'Arts & Creativity' },
  { id: 'lm-dance', label: 'Dance', category: 'Arts & Creativity' },
  { id: 'lm-theater', label: 'Theater', category: 'Arts & Creativity' },
  { id: 'lm-crafts', label: 'Crafts', category: 'Arts & Creativity' },

  // Physical Activities
  { id: 'lm-yoga', label: 'Yoga', category: 'Physical Activities' },
  { id: 'lm-running', label: 'Running', category: 'Physical Activities' },
  { id: 'lm-hiking', label: 'Hiking', category: 'Physical Activities' },
  { id: 'lm-cycling', label: 'Cycling', category: 'Physical Activities' },
  { id: 'lm-swimming', label: 'Swimming', category: 'Physical Activities' },
  { id: 'lm-martial-arts', label: 'Martial Arts', category: 'Physical Activities' },
  { id: 'lm-sports', label: 'Sports', category: 'Physical Activities' },

  // Nature & Animals
  { id: 'lm-nature', label: 'Nature', category: 'Nature & Animals' },
  { id: 'lm-gardening', label: 'Gardening', category: 'Nature & Animals' },
  { id: 'lm-animals', label: 'Animals', category: 'Nature & Animals' },
  { id: 'lm-travel', label: 'Travel', category: 'Nature & Animals' },

  // Learning & Growth
  { id: 'lm-reading', label: 'Reading', category: 'Learning & Growth' },
  { id: 'lm-learning', label: 'Learning New Things', category: 'Learning & Growth' },
  { id: 'lm-meditation', label: 'Meditation', category: 'Learning & Growth' },
  { id: 'lm-spirituality', label: 'Spirituality', category: 'Learning & Growth' },
  { id: 'lm-philosophy', label: 'Philosophy', category: 'Learning & Growth' },

  // Social & Community
  { id: 'lm-volunteering', label: 'Volunteering', category: 'Social & Community' },
  { id: 'lm-cooking', label: 'Cooking', category: 'Social & Community' },
  { id: 'lm-family', label: 'Family Time', category: 'Social & Community' },
  { id: 'lm-friends', label: 'Friendship', category: 'Social & Community' },
  { id: 'lm-community', label: 'Community Building', category: 'Social & Community' },

  // Entertainment
  { id: 'lm-gaming', label: 'Gaming', category: 'Entertainment' },
  { id: 'lm-movies', label: 'Movies', category: 'Entertainment' },
  { id: 'lm-podcasts', label: 'Podcasts', category: 'Entertainment' },

  // Professional
  { id: 'lm-entrepreneurship', label: 'Entrepreneurship', category: 'Professional' },
  { id: 'lm-mentoring', label: 'Mentoring', category: 'Professional' },
  { id: 'lm-tech', label: 'Technology', category: 'Professional' },
];

// Custom matters storage (in a real app, this would be in a database)
// We'll use localStorage to persist custom matters across sessions
const STORAGE_KEY_DARK = 'callitlife_custom_dark_matters';
const STORAGE_KEY_LIGHT = 'callitlife_custom_light_matters';

// Internal storage for custom matters
let customDarkMattersCache: Matter[] | null = null;
let customLightMattersCache: Matter[] | null = null;

// Load custom matters from localStorage on init
function loadCustomMatters(storageKey: string): Matter[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// Save custom matters to localStorage
function saveCustomMatters(storageKey: string, matters: Matter[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(storageKey, JSON.stringify(matters));
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

// Get custom dark matters (lazy load)
function getCustomDarkMatters(): Matter[] {
  if (customDarkMattersCache === null) {
    customDarkMattersCache = loadCustomMatters(STORAGE_KEY_DARK);
  }
  return customDarkMattersCache;
}

// Get custom light matters (lazy load)
function getCustomLightMatters(): Matter[] {
  if (customLightMattersCache === null) {
    customLightMattersCache = loadCustomMatters(STORAGE_KEY_LIGHT);
  }
  return customLightMattersCache;
}

export function addCustomDarkMatter(label: string): Matter {
  const newMatter: Matter = {
    id: `dm-custom-${Date.now()}`,
    label,
    category: 'Custom',
  };
  const customMatters = getCustomDarkMatters();
  customMatters.push(newMatter);
  saveCustomMatters(STORAGE_KEY_DARK, customMatters);
  customDarkMattersCache = customMatters;
  return newMatter;
}

export function addCustomLightMatter(label: string): Matter {
  const newMatter: Matter = {
    id: `lm-custom-${Date.now()}`,
    label,
    category: 'Custom',
  };
  const customMatters = getCustomLightMatters();
  customMatters.push(newMatter);
  saveCustomMatters(STORAGE_KEY_LIGHT, customMatters);
  customLightMattersCache = customMatters;
  return newMatter;
}

export function getAllDarkMatters(): Matter[] {
  return [...DARK_MATTERS, ...getCustomDarkMatters()];
}

export function getAllLightMatters(): Matter[] {
  return [...LIGHT_MATTERS, ...getCustomLightMatters()];
}