import React from 'react';
import { useNotifications } from '../../hooks/useNotifications';
import NotificationCenter from './NotificationCenter';
import './Notifications.css';

const AlertBell = () => {
  const { 
    unreadCount, 
    toggleNotificationCenter, 
    showCenter,
    hasUnread 
  } = useNotifications();

  return (
    <div className="alert-bell-container">
      <button 
        className={`alert-bell ${hasUnread ? 'has-alerts' : ''}`}
        onClick={toggleNotificationCenter}
        aria-label="Notifications"
      >
        <span className="bell-icon">🔔</span>
        {unreadCount > 0 && (
          <span className="bell-badge">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {showCenter && <NotificationCenter />}
    </div>
  );
};

export default AlertBell;