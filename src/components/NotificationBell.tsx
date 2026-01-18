import { useState, useEffect } from 'react';
import { Bell } from 'lucide-react';
import { getUnreadCount } from '../data/notifications';
import { NotificationCenter } from './NotificationCenter';

type NotificationBellProps = {
  onNavigate?: (view: 'discover' | 'messages' | 'trophies' | 'profile', userId?: string) => void;
};

export function NotificationBell({ onNavigate }: NotificationBellProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    updateUnreadCount();
    
    // Update unread count every 30 seconds
    const interval = setInterval(updateUnreadCount, 30000);
    
    return () => clearInterval(interval);
  }, []);

  const updateUnreadCount = () => {
    setUnreadCount(getUnreadCount());
  };

  const handleOpen = () => {
    setShowNotifications(true);
  };

  const handleClose = () => {
    setShowNotifications(false);
    updateUnreadCount(); // Update count when closing
  };

  const handleNavigate = (view: 'discover' | 'messages' | 'trophies' | 'profile', userId?: string) => {
    setShowNotifications(false); // Close notification center
    updateUnreadCount(); // Update count
    if (onNavigate) {
      onNavigate(view, userId);
    }
  };

  return (
    <>
      <button
        onClick={handleOpen}
        className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors flex items-center justify-center"
      >
        <Bell className="w-5 h-5 text-white" />
        {unreadCount > 0 && (
          <>
            {/* Pulse animation */}
            <div className="absolute top-0 right-0 w-5 h-5 rounded-full bg-purple-500 animate-ping opacity-75" />
            {/* Badge */}
            <div className="absolute top-0 right-0 w-5 h-5 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 border-2 border-[#0a0e27] flex items-center justify-center">
              <span className="text-white text-xs font-bold">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            </div>
          </>
        )}
      </button>

      {showNotifications && (
        <NotificationCenter onClose={handleClose} onNavigate={handleNavigate} />
      )}
    </>
  );
}