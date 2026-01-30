// Mock storm data
const mockStorms = [
  {
    id: 's1',
    name: 'Storm Adrian',
    type: 'hurricane',
    coordinates: [[30, -70], [35, -65], [40, -60]],
    severity: 'high',
    radius: 300,
    speed: 25,
    direction: 'NE'
  },
  {
    id: 's2',
    name: 'Low Pressure System',
    type: 'storm',
    coordinates: [[45, -10], [50, -5], [55, 0]],
    severity: 'medium',
    radius: 150,
    speed: 15,
    direction: 'E'
  }
];

// Mock piracy zones
const mockPiracyZones = [
  {
    id: 'p1',
    name: 'Gulf of Aden',
    coordinates: [[12, 45], [15, 50], [18, 55]],
    riskLevel: 'high',
    lastIncident: '2024-01-20',
    alerts: ['Recent attack reported']
  },
  {
    id: 'p2',
    name: 'Strait of Malacca',
    coordinates: [[2, 100], [5, 103], [8, 106]],
    riskLevel: 'medium',
    lastIncident: '2024-01-15',
    alerts: ['Increased patrols']
  },
  {
    id: 'p3',
    name: 'Gulf of Guinea',
    coordinates: [[3, 5], [6, 8], [9, 11]],
    riskLevel: 'high',
    lastIncident: '2024-01-25',
    alerts: ['Multiple incidents']
  }
];

// Mock restricted areas
const mockRestrictedAreas = [
  {
    id: 'r1',
    name: 'Military Zone',
    coordinates: [[25, -80], [30, -75], [35, -70]],
    type: 'military',
    reason: 'Naval exercises'
  },
  {
    id: 'r2',
    name: 'Environmental Protected Area',
    coordinates: [[-10, -40], [-5, -35], [0, -30]],
    type: 'environmental',
    reason: 'Marine sanctuary'
  }
];

export const fetchStormData = async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockStorms);
    }, 500);
  });
};

export const fetchPiracyZones = async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockPiracyZones);
    }, 500);
  });
};

export const fetchRestrictedAreas = async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockRestrictedAreas);
    }, 500);
  });
};

export const fetchSafetyAlerts = async (coordinates) => {
  return new Promise(resolve => {
    setTimeout(() => {
      // Simulate checking for alerts in area
      const alerts = [
        { id: 'a1', type: 'storm', message: 'Storm Adrian approaching your route', severity: 'high' },
        { id: 'a2', type: 'piracy', message: 'High piracy risk in current area', severity: 'critical' },
      ];
      resolve(alerts);
    }, 500);
  });
};