// Mock port data
const mockPorts = [
  {
    id: 'USLAX',
    name: 'Los Angeles',
    country: 'USA',
    waitTime: '12 hours',
    arrivals: 24,
    departures: 18,
    congestion: 'High',
    alerts: ['Heavy congestion', 'Labor strike warning']
  },
  {
    id: 'CNSHA',
    name: 'Shanghai',
    country: 'China',
    waitTime: '8 hours',
    arrivals: 42,
    departures: 38,
    congestion: 'Medium',
    alerts: ['Fog advisory']
  },
  {
    id: 'SGSIN',
    name: 'Singapore',
    country: 'Singapore',
    waitTime: '6 hours',
    arrivals: 36,
    departures: 34,
    congestion: 'Low',
    alerts: []
  },
  {
    id: 'NLRTM',
    name: 'Rotterdam',
    country: 'Netherlands',
    waitTime: '10 hours',
    arrivals: 28,
    departures: 25,
    congestion: 'Medium',
    alerts: ['Storm warning']
  }
];

// Mock vessel movements
const mockVesselMovements = {
  'USLAX': [
    { id: 'v1', name: 'Ever Given', type: 'Container', eta: '2024-01-27T14:00:00', etd: '2024-01-27T20:00:00', status: 'Arriving' },
    { id: 'v2', name: 'MSC Oscar', type: 'Container', eta: '2024-01-27T16:30:00', etd: '2024-01-28T02:00:00', status: 'Departing' },
    { id: 'v3', name: 'Maersk Eindhoven', type: 'Container', eta: '2024-01-27T18:00:00', etd: null, status: 'Arriving' },
  ],
  'CNSHA': [
    { id: 'v4', name: 'Cosco Shipping', type: 'Container', eta: '2024-01-27T12:00:00', etd: '2024-01-27T22:00:00', status: 'Departing' },
    { id: 'v5', name: 'Ocean Atlas', type: 'Bulk Carrier', eta: '2024-01-27T19:00:00', etd: null, status: 'Arriving' },
  ]
};

export const fetchAllPorts = async () => {
  // Simulate API call
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(mockPorts);
    }, 500);
  });
};

export const fetchPortDetails = async (portId) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const port = mockPorts.find(p => p.id === portId);
      const movements = mockVesselMovements[portId] || [];
      resolve({ ...port, movements });
    }, 500);
  });
};

export const fetchPortWaitTimes = async (portId) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { time: '00:00', waitHours: 10 },
        { time: '06:00', waitHours: 14 },
        { time: '12:00', waitHours: 12 },
        { time: '18:00', waitHours: 8 },
      ]);
    }, 500);
  });
};