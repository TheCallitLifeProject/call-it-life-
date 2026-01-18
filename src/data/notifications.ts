export type NotificationType = 
  | 'new_match' 
  | 'new_message' 
  | 'trophy_received' 
  | 'profile_view'
  | 'connection_request'
  | 'system';

export type Notification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
  metadata?: {
    userId?: string;
    userName?: string;
    userAvatar?: string;
    trophyType?: string;
    matchScore?: number;
  };
};

const NOTIFICATION_STORAGE_KEY = 'callit_notifications';

// Get all notifications
export function getNotifications(): Notification[] {
  const stored = localStorage.getItem(NOTIFICATION_STORAGE_KEY);
  if (!stored) return generateMockNotifications();
  
  const parsed = JSON.parse(stored);
  return parsed.map((n: any) => ({
    ...n,
    timestamp: new Date(n.timestamp),
  }));
}

// Mark notification as read
export function markNotificationAsRead(notificationId: string): void {
  const notifications = getNotifications();
  const updated = notifications.map(n => 
    n.id === notificationId ? { ...n, read: true } : n
  );
  
  localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(updated));
}

// Mark all notifications as read
export function markAllNotificationsAsRead(): void {
  const notifications = getNotifications();
  const updated = notifications.map(n => ({ ...n, read: true }));
  
  localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(updated));
}

// Get unread count
export function getUnreadCount(): number {
  return getNotifications().filter(n => !n.read).length;
}

// Add a new notification
export function addNotification(notification: Omit<Notification, 'id' | 'timestamp' | 'read'>): void {
  const notifications = getNotifications();
  const newNotification: Notification = {
    ...notification,
    id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date(),
    read: false,
  };
  
  notifications.unshift(newNotification);
  
  // Keep only last 100 notifications
  const trimmed = notifications.slice(0, 100);
  
  localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(trimmed));
}

// Delete a notification
export function deleteNotification(notificationId: string): void {
  const notifications = getNotifications();
  const filtered = notifications.filter(n => n.id !== notificationId);
  
  localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(filtered));
}

// Clear all notifications
export function clearAllNotifications(): void {
  localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify([]));
}

// Generate mock notifications for demo
function generateMockNotifications(): Notification[] {
  return [
    {
      id: 'notif-1',
      type: 'new_match',
      title: 'New Match!',
      message: 'You have a 92% match with Sarah Mitchell',
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      read: false,
      metadata: {
        userId: 'user-1',
        userName: 'Sarah Mitchell',
        matchScore: 92,
      },
    },
    {
      id: 'notif-2',
      type: 'trophy_received',
      title: 'Trophy Received 🏆',
      message: 'James Parker gave you the "Wise Owl" trophy',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      read: false,
      metadata: {
        userId: 'user-2',
        userName: 'James Parker',
        trophyType: 'wise-owl',
      },
    },
    {
      id: 'notif-3',
      type: 'new_message',
      title: 'New Message',
      message: 'Emma Rodriguez sent you a message',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4), // 4 hours ago
      read: true,
      metadata: {
        userId: 'user-3',
        userName: 'Emma Rodriguez',
      },
    },
    {
      id: 'notif-4',
      type: 'profile_view',
      title: 'Profile View',
      message: 'David Kim viewed your profile',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 8), // 8 hours ago
      read: true,
      metadata: {
        userId: 'user-4',
        userName: 'David Kim',
      },
    },
    {
      id: 'notif-5',
      type: 'system',
      title: 'Welcome to Call It Life! 🌟',
      message: 'Complete your profile to start connecting with your constellation',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      read: true,
    },
    {
      id: 'notif-6',
      type: 'trophy_received',
      title: 'Trophy Received 🏆',
      message: 'Michael Chen gave you the "Heart of Gold" trophy',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
      read: true,
      metadata: {
        userId: 'user-5',
        userName: 'Michael Chen',
        trophyType: 'heart-of-gold',
      },
    },
    {
      id: 'notif-7',
      type: 'new_match',
      title: 'New Match!',
      message: 'You have an 85% match with Lisa Thompson',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3), // 3 days ago
      read: true,
      metadata: {
        userId: 'user-6',
        userName: 'Lisa Thompson',
        matchScore: 85,
      },
    },
  ];
}

// Helper to format relative time
export function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffInMs = now.getTime() - date.getTime();
  const diffInMins = Math.floor(diffInMs / (1000 * 60));
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInMins < 1) return 'Just now';
  if (diffInMins < 60) return `${diffInMins}m ago`;
  if (diffInHours < 24) return `${diffInHours}h ago`;
  if (diffInDays < 7) return `${diffInDays}d ago`;
  
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
