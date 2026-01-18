export type BlockedUser = {
  id: string;
  userId: string;
  userName: string;
  blockedAt: Date;
  reason?: string;
};

export type UserReport = {
  id: string;
  reportedUserId: string;
  reportedUserName: string;
  reporterId: string;
  category: ReportCategory;
  description: string;
  timestamp: Date;
  status: 'pending' | 'reviewed' | 'resolved';
};

export type ReportCategory = 
  | 'harassment'
  | 'spam'
  | 'inappropriate-content'
  | 'fake-profile'
  | 'other';

const BLOCKED_USERS_KEY = 'callitlife_blocked_users';
const REPORTS_KEY = 'callitlife_user_reports';

// === Blocked Users ===

export function loadBlockedUsers(): BlockedUser[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(BLOCKED_USERS_KEY);
    if (!stored) return [];
    
    const parsed = JSON.parse(stored);
    return parsed.map((b: any) => ({
      ...b,
      blockedAt: new Date(b.blockedAt),
    }));
  } catch {
    return [];
  }
}

function saveBlockedUsers(blocked: BlockedUser[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(BLOCKED_USERS_KEY, JSON.stringify(blocked));
  } catch {
    // Silently fail
  }
}

export function blockUser(userId: string, userName: string, reason?: string): BlockedUser {
  const blocked = loadBlockedUsers();
  
  // Check if already blocked
  const existing = blocked.find(b => b.userId === userId);
  if (existing) return existing;

  const newBlock: BlockedUser = {
    id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    userId,
    userName,
    blockedAt: new Date(),
    reason,
  };

  blocked.push(newBlock);
  saveBlockedUsers(blocked);

  return newBlock;
}

export function unblockUser(userId: string): BlockedUser[] {
  const blocked = loadBlockedUsers();
  const filtered = blocked.filter(b => b.userId !== userId);
  saveBlockedUsers(filtered);
  return filtered;
}

export function isUserBlocked(userId: string): boolean {
  return loadBlockedUsers().some(b => b.userId === userId);
}

// === User Reports ===

export function loadReports(): UserReport[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(REPORTS_KEY);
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

function saveReports(reports: UserReport[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(REPORTS_KEY, JSON.stringify(reports));
  } catch {
    // Silently fail
  }
}

export function reportUser(
  reportedUserId: string,
  reportedUserName: string,
  reporterId: string,
  category: ReportCategory,
  description: string
): UserReport {
  const reports = loadReports();

  const newReport: UserReport = {
    id: `report-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    reportedUserId,
    reportedUserName,
    reporterId,
    category,
    description,
    timestamp: new Date(),
    status: 'pending',
  };

  reports.push(newReport);
  saveReports(reports);

  return newReport;
}

export function hasReportedUser(reportedUserId: string, reporterId: string): boolean {
  return loadReports().some(
    r => r.reportedUserId === reportedUserId && r.reporterId === reporterId
  );
}

// Report category labels
export const REPORT_CATEGORIES: Record<ReportCategory, { label: string; description: string }> = {
  harassment: {
    label: 'Harassment or Bullying',
    description: 'Threatening, intimidating, or abusive behavior',
  },
  spam: {
    label: 'Spam or Scam',
    description: 'Unwanted promotional content or fraudulent activity',
  },
  'inappropriate-content': {
    label: 'Inappropriate Content',
    description: 'Offensive, explicit, or disturbing material',
  },
  'fake-profile': {
    label: 'Fake or Impersonation',
    description: 'Profile appears to be fake or impersonating someone',
  },
  other: {
    label: 'Other',
    description: 'Other concerns not listed above',
  },
};