import { useState, useEffect } from 'react';
import { 
  Bell, 
  X, 
  Check, 
  CheckCheck, 
  Trash2,
  Award,
  MessageCircle,
  Users,
  Eye,
  Sparkles,
  Info
} from 'lucide-react';
import { Button } from './ui/button';
import {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  clearAllNotifications,
  getRelativeTime,
  type Notification,
  type NotificationType,
} from '../data/notifications';

type NotificationCenterProps = {
  onClose: () => void;
  onNavigate?: (view: 'discover' | 'messages' | 'trophies' | 'profile', userId?: string) => void;
};

const notificationIcons: Record<NotificationType, React.ReactNode> = {
  new_match: <Users className="w-5 h-5 text-purple-400" />,
  new_message: <MessageCircle className="w-5 h-5 text-cyan-400" />,
  trophy_received: <Award className="w-5 h-5 text-cyan-400" />,
  profile_view: <Eye className="w-5 h-5 text-blue-400" />,
  connection_request: <Sparkles className="w-5 h-5 text-purple-400" />,
  system: <Info className="w-5 h-5 text-white/60" />,
};

const notificationColors: Record<NotificationType, string> = {
  new_match: 'from-purple-500/20 to-purple-500/10',
  new_message: 'from-cyan-500/20 to-cyan-500/10',
  trophy_received: 'from-cyan-500/20 to-blue-500/10',
  profile_view: 'from-blue-500/20 to-blue-500/10',
  connection_request: 'from-purple-500/20 to-cyan-500/10',
  system: 'from-white/10 to-white/5',
};

export function NotificationCenter({ onClose, onNavigate }: NotificationCenterProps) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    setNotifications(getNotifications());
  };

  const handleMarkAsRead = (notificationId: string) => {
    markNotificationAsRead(notificationId);
    loadNotifications();
  };

  const handleMarkAllAsRead = () => {
    markAllNotificationsAsRead();
    loadNotifications();
  };

  const handleDelete = (notificationId: string) => {
    deleteNotification(notificationId);
    loadNotifications();
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all notifications?')) {
      clearAllNotifications();
      loadNotifications();
    }
  };

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read)
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl h-[80vh] backdrop-blur-xl bg-gradient-to-b from-[#1a1a2e]/95 to-[#0a0a14]/95 border border-white/20 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Notifications</h2>
                {unreadCount > 0 && (
                  <p className="text-white/60 text-sm">
                    {unreadCount} unread
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              All ({notifications.length})
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === 'unread'
                  ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              Unread ({unreadCount})
            </button>
          </div>
        </div>

        {/* Actions Bar */}
        {notifications.length > 0 && (
          <div className="px-6 py-3 bg-white/5 border-b border-white/10 flex justify-between items-center">
            <button
              onClick={handleMarkAllAsRead}
              disabled={unreadCount === 0}
              className="text-purple-400 hover:text-purple-300 text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all as read
            </button>
            <button
              onClick={handleClearAll}
              className="text-red-400 hover:text-red-300 text-sm font-medium transition-colors flex items-center gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Clear all
            </button>
          </div>
        )}

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto">
          {filteredNotifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full p-12 text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <Bell className="w-10 h-10 text-white/40" />
              </div>
              <h3 className="text-white font-semibold text-lg mb-2">
                {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
              </h3>
              <p className="text-white/60 text-sm">
                {filter === 'unread' 
                  ? 'You\'re all caught up!' 
                  : 'When you get notifications, they\'ll show up here'}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {filteredNotifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={handleMarkAsRead}
                  onDelete={handleDelete}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NotificationItem({
  notification,
  onMarkAsRead,
  onDelete,
  onNavigate,
}: {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  onNavigate?: (view: 'discover' | 'messages' | 'trophies' | 'profile', userId?: string) => void;
}) {
  const handleNotificationClick = () => {
    // Mark as read if unread
    if (!notification.read) {
      onMarkAsRead(notification.id);
    }

    // Navigate based on notification type
    if (onNavigate) {
      switch (notification.type) {
        case 'new_match':
          onNavigate('discover', notification.metadata?.userId);
          break;
        case 'new_message':
          onNavigate('messages', notification.metadata?.userId);
          break;
        case 'trophy_received':
          onNavigate('trophies');
          break;
        case 'profile_view':
          onNavigate('discover', notification.metadata?.userId);
          break;
        case 'connection_request':
          onNavigate('discover', notification.metadata?.userId);
          break;
        case 'system':
          onNavigate('profile');
          break;
      }
    }
  };

  return (
    <div
      className={`group p-4 hover:bg-white/5 transition-all cursor-pointer ${
        !notification.read ? 'bg-white/5' : ''
      }`}
      onClick={handleNotificationClick}
    >
      <div className="flex gap-4">
        {/* Icon */}
        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${notificationColors[notification.type]} border border-white/10 flex items-center justify-center flex-shrink-0`}>
          {notificationIcons[notification.type]}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-white font-semibold text-sm">
              {notification.title}
            </h4>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-white/40 text-xs whitespace-nowrap">
                {getRelativeTime(notification.timestamp)}
              </span>
              {!notification.read && (
                <div className="w-2 h-2 rounded-full bg-purple-500" />
              )}
            </div>
          </div>

          <p className="text-white/70 text-sm mb-2">
            {notification.message}
          </p>

          {/* Metadata (if available) */}
          {notification.metadata && (
            <div className="flex items-center gap-2">
              {notification.metadata.matchScore && (
                <span className="px-2 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                  {notification.metadata.matchScore}% Match
                </span>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
          {!notification.read && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMarkAsRead(notification.id);
              }}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              title="Mark as read"
            >
              <Check className="w-4 h-4 text-white" />
            </button>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(notification.id);
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-red-500/20 flex items-center justify-center transition-colors"
            title="Delete"
          >
            <Trash2 className="w-4 h-4 text-white hover:text-red-400" />
          </button>
        </div>
      </div>
    </div>
  );
}