// In-memory notifications store
let notifications = [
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

// Notification event emitter
const listeners = new Set();

export const notificationService = {
  getNotifications: () => [...notifications].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),

  getUnreadCount: () => notifications.filter(n => !n.read).length,

  markAsRead: (id) => {
    notifications = notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    );
    notificationService.notifyListeners();
  },

  markAllAsRead: () => {
    notifications = notifications.map(n => ({ ...n, read: true }));
    notificationService.notifyListeners();
  },

  addNotification: (notification) => {
    const newNotification = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      read: false,
      ...notification
    };
    notifications = [newNotification, ...notifications];
    notificationService.notifyListeners();
    return newNotification;
  },

  // Simulate real-time alerts
  simulateAlert: () => {
    const alerts = [
      'Storm detected in North Atlantic',
      'Port congestion in Singapore',
      'Piracy warning: Gulf of Guinea',
      'Vessel deviation alert'
    ];
    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    
    notificationService.addNotification({
      title: 'System Alert',
      message: randomAlert,
      type: 'warning',
      priority: 'medium'
    });
  },

  // Event listener system
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  notifyListeners: () => {
    listeners.forEach(listener => listener());
  }
};

// Start simulation interval (for demo)
setInterval(() => {
  if (Math.random() > 0.7) { // 30% chance every 30 seconds
    notificationService.simulateAlert();
  }
}, 30000);