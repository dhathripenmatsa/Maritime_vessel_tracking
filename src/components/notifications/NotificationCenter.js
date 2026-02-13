import React from 'react';
import { useNotifications } from '../../hooks/useNotifications';
import NotificationItem from './NotificationItem';
import './Notifications.css';

const NotificationCenter = () => {
  const { 
    notifications, 
    unreadCount, 
    markAllAsRead, 
    showCenter,
    setShowCenter 
  } = useNotifications();

  if (!showCenter) return null;

  return (
    <div className="notification-center">
      <div className="notification-header">
        <h3>Notifications</h3>
        <div className="header-actions">
          {unreadCount > 0 && (
            <button onClick={markAllAsRead} className="mark-all-read">
              Mark all as read
            </button>
          )}
          <button 
            onClick={() => setShowCenter(false)} 
            className="close-center"
          >
            ×
          </button>
        </div>
      </div>

      <div className="notification-count">
        <span className="count-badge">{unreadCount} unread</span>
        <span className="total-count">{notifications.length} total</span>
      </div>

      <div className="notifications-list">
        {notifications.length > 0 ? (
          notifications.map(notification => (
            <NotificationItem 
              key={notification.id} 
              notification={notification}
            />
          ))
        ) : (
          <div className="no-notifications">
            <p>No notifications yet</p>
            <span>You're all caught up!</span>
          </div>
        )}
      </div>

      <div className="notification-footer">
        <div className="priority-legend">
          <span className="legend-dot critical"></span> Critical
          <span className="legend-dot high"></span> High
          <span className="legend-dot medium"></span> Medium
          <span className="legend-dot low"></span> Low
        </div>
        <button className="settings-btn">Notification Settings</button>
      </div>
    </div>
  );
};

export default NotificationCenter;