import React from 'react';
import { useNotifications } from '../../hooks/useNotifications';
import './Notifications.css';

const NotificationItem = ({ notification }) => {
  const { markAsRead } = useNotifications();

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      warning: '⚠️',
      alert: '🚨',
      info: 'ℹ️',
      success: '✅'
    };
    return icons[type] || '📢';
  };

  const handleClick = () => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
  };

  return (
    <div 
      className={`notification-item ${notification.priority} ${notification.read ? 'read' : 'unread'}`}
      onClick={handleClick}
    >
      <div className="notification-icon">
        {getTypeIcon(notification.type)}
      </div>
      
      <div className="notification-content">
        <div className="notification-header">
          <h4 className="notification-title">{notification.title}</h4>
          <span className="notification-time">{formatTime(notification.timestamp)}</span>
        </div>
        
        <p className="notification-message">{notification.message}</p>
        
        <div className="notification-meta">
          {notification.vesselId && (
            <span className="meta-tag vessel">Vessel</span>
          )}
          {notification.portId && (
            <span className="meta-tag port">Port</span>
          )}
          {notification.zoneId && (
            <span className="meta-tag safety">Safety</span>
          )}
        </div>
      </div>

      {!notification.read && (
        <div className="unread-indicator"></div>
      )}
    </div>
  );
};

export default NotificationItem;