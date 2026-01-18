export type NotificationSettings = {
  newMatches: boolean;
  newMessages: boolean;
  trophiesReceived: boolean;
  weeklyDigest: boolean;
  communityUpdates: boolean;
};

export type PrivacySettings = {
  showOnlineStatus: boolean;
  allowMessageRequests: boolean;
  profileVisibility: 'everyone' | 'matches-only' | 'private';
  showTrophyCount: boolean;
  shareActivity: boolean;
};

export type AppPreferences = {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  autoPlayVoiceMessages: boolean;
  dataUsage: 'standard' | 'low' | 'high';
};

export type UserSettings = {
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  preferences: AppPreferences;
};

const STORAGE_KEY = 'callitlife_settings';

// Default settings
const DEFAULT_SETTINGS: UserSettings = {
  notifications: {
    newMatches: true,
    newMessages: true,
    trophiesReceived: true,
    weeklyDigest: true,
    communityUpdates: false,
  },
  privacy: {
    showOnlineStatus: true,
    allowMessageRequests: true,
    profileVisibility: 'matches-only',
    showTrophyCount: true,
    shareActivity: true,
  },
  preferences: {
    soundEnabled: true,
    vibrationEnabled: true,
    autoPlayVoiceMessages: false,
    dataUsage: 'standard',
  },
};

// Load settings from localStorage
export function loadSettings(): UserSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_SETTINGS;
    
    const parsed = JSON.parse(stored);
    // Merge with defaults to ensure new settings exist
    return {
      notifications: { ...DEFAULT_SETTINGS.notifications, ...parsed.notifications },
      privacy: { ...DEFAULT_SETTINGS.privacy, ...parsed.privacy },
      preferences: { ...DEFAULT_SETTINGS.preferences, ...parsed.preferences },
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

// Save settings to localStorage
export function saveSettings(settings: UserSettings) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Silently fail if localStorage is unavailable
  }
}

// Update specific setting category
export function updateNotificationSettings(updates: Partial<NotificationSettings>) {
  const settings = loadSettings();
  settings.notifications = { ...settings.notifications, ...updates };
  saveSettings(settings);
  return settings;
}

export function updatePrivacySettings(updates: Partial<PrivacySettings>) {
  const settings = loadSettings();
  settings.privacy = { ...settings.privacy, ...updates };
  saveSettings(settings);
  return settings;
}

export function updateAppPreferences(updates: Partial<AppPreferences>) {
  const settings = loadSettings();
  settings.preferences = { ...settings.preferences, ...updates };
  saveSettings(settings);
  return settings;
}

// Reset to defaults
export function resetSettings(): UserSettings {
  saveSettings(DEFAULT_SETTINGS);
  return DEFAULT_SETTINGS;
}
