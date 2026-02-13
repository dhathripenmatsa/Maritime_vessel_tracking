export const ports = [
  {
    id: 'USLAX',
    name: 'Port of Los Angeles',
    country: 'United States',
    coordinates: [33.7167, -118.2667],
    waitTime: '12 hours',
    arrivals: 24,
    departures: 18,
    congestion: 'High',
    alerts: ['Heavy congestion - 40+ vessels waiting', 'Labor strike warning - possible delays'],
    contact: '+1-310-732-3500',
    website: 'www.portoflosangeles.org'
  },
  {
    id: 'CNSHA',
    name: 'Port of Shanghai',
    country: 'China',
    coordinates: [31.2333, 121.4667],
    waitTime: '8 hours',
    arrivals: 42,
    departures: 38,
    congestion: 'Medium',
    alerts: ['Fog advisory - reduced visibility expected'],
    contact: '+86-21-6888-1234',
    website: 'www.portshanghai.com.cn'
  },
  {
    id: 'SGSIN',
    name: 'Port of Singapore',
    country: 'Singapore',
    coordinates: [1.2667, 103.8333],
    waitTime: '6 hours',
    arrivals: 36,
    departures: 34,
    congestion: 'Low',
    alerts: [],
    contact: '+65-6270-8888',
    website: 'www.singaporepsa.com'
  },
  {
    id: 'NLRTM',
    name: 'Port of Rotterdam',
    country: 'Netherlands',
    coordinates: [51.9167, 4.4167],
    waitTime: '10 hours',
    arrivals: 28,
    departures: 25,
    congestion: 'Medium',
    alerts: ['Storm warning - gale force winds expected', 'Maintenance work - Berth 5 closed'],
    contact: '+31-10-252-1010',
    website: 'www.portofrotterdam.com'
  },
  {
    id: 'AEJEA',
    name: 'Port of Jebel Ali',
    country: 'UAE',
    coordinates: [25.0167, 55.0500],
    waitTime: '7 hours',
    arrivals: 32,
    departures: 30,
    congestion: 'Low',
    alerts: [],
    contact: '+971-4-881-5000',
    website: 'www.dpworld.ae'
  }
];

export const portActivities = {
  'USLAX': [
    { type: 'arrival', vessel: 'Ever Given', time: '14:00', terminal: 'WBCT' },
    { type: 'departure', vessel: 'MSC Oscar', time: '20:00', terminal: 'Trapac' },
    { type: 'arrival', vessel: 'Maersk Eindhoven', time: '18:00', terminal: 'APM' },
    { type: 'departure', vessel: 'CMA CGM Brazil', time: '22:00', terminal: 'Fenix' },
  ],
  'CNSHA': [
    { type: 'arrival', vessel: 'Cosco Shipping Universe', time: '12:00', terminal: 'Yangshan' },
    { type: 'departure', vessel: 'OOCL Hong Kong', time: '16:00', terminal: 'Waigaogiao' },
  ]
};