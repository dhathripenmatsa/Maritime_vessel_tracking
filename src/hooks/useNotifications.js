import { useState, useEffect, useCallback } from 'react';

// Mock notifications data
const mockNotifications = [
  {
    id: 1,
    title: 'Storm Warning',
    message: 'Storm Adrian detected on route to Rotterdam',
    type: 'warning',
    timestamp: '2024-01-27T10:30:00',
    read: false,
    vesselId: 'v1',
    priority: 'high'
  },
  {
    id: 2,
    title: 'Port Delay',
    message: 'Los Angeles port experiencing 12-hour delays',
    type: 'info',
    timestamp: '2024-01-27T09:15:00',
    read: false,
    portId: 'USLAX',
    priority: 'medium'
  },
  {
    id: 3,
    title: 'Piracy Alert',
    message: 'Increased piracy activity in Gulf of Aden',
    type: 'alert',
    timestamp: '2024-01-27T08:45:00',
    read: true,
    zoneId: 'p1',
    priority: 'critical'
  },
  {
    id: 4,
    title: 'Vessel Subscribed',
    message: 'You are now tracking vessel "Ever Given"',
    type: 'success',
    timestamp: '2024-01-27T07:20:00',
    read: true,
    vesselId: 'v1',
    priority: 'low'
  }
];

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showCenter, setShowCenter] = useState(false);

  useEffect(() => {
    // Load initial notifications
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.read).length);
  }, []);

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
    setUnreadCount(prev => prev - 1);
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const addNotification = (notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      read: false,
      ...notification
    };
    setNotifications(prev => [newNotification, ...prev]);
    setUnreadCount(prev => prev + 1);
    return newNotification;
  };

  const toggleNotificationCenter = () => {
    setShowCenter(prev => !prev);
  };

  return {
    notifications,
    unreadCount,
    showCenter,
    setShowCenter,
    markAsRead,
    markAllAsRead,
    addNotification,
    toggleNotificationCenter,
    hasUnread: unreadCount > 0
  };
};