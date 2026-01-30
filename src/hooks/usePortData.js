import { useState, useEffect } from 'react';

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
  }
];

const mockWaitTimes = [
  { time: '00:00', waitHours: 10 },
  { time: '06:00', waitHours: 14 },
  { time: '12:00', waitHours: 12 },
  { time: '18:00', waitHours: 8 },
];

const mockMovements = {
  'USLAX': [
    { id: 'v1', name: 'Ever Given', type: 'Container', eta: '2024-01-27T14:00:00', etd: '2024-01-27T20:00:00', status: 'Arriving' },
    { id: 'v2', name: 'MSC Oscar', type: 'Container', eta: '2024-01-27T16:30:00', etd: '2024-01-28T02:00:00', status: 'Departing' },
  ],
  'CNSHA': [
    { id: 'v3', name: 'Cosco Shipping', type: 'Container', eta: '2024-01-27T12:00:00', etd: '2024-01-27T22:00:00', status: 'Departing' },
  ]
};

export const usePorts = () => {
  const [ports, setPorts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setPorts(mockPorts);
      setLoading(false);
    }, 500);
  }, []);

  return { ports, loading, error: null, refresh: () => {} };
};

export const usePortDetails = (portId) => {
  const [port, setPort] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (portId) {
      setTimeout(() => {
        const foundPort = mockPorts.find(p => p.id === portId);
        setPort({
          ...foundPort,
          movements: mockMovements[portId] || []
        });
        setLoading(false);
      }, 500);
    }
  }, [portId]);

  return { port, loading, error: null, refresh: () => {} };
};

export const usePortWaitTimes = (portId) => {
  const [waitTimes, setWaitTimes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (portId) {
      setTimeout(() => {
        setWaitTimes(mockWaitTimes);
        setLoading(false);
      }, 500);
    }
  }, [portId]);

  return { waitTimes, loading, refresh: () => {} };
};