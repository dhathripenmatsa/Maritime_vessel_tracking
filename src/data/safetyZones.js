export const stormData = [
  {
    id: 'storm1',
    name: 'Hurricane Adrian',
    category: 3,
    coordinates: [[25, -75], [30, -70], [35, -65]],
    windSpeed: 120,
    direction: 'NNE',
    movement: 15,
    forecast: [
      { time: '12:00', position: [30, -70] },
      { time: '18:00', position: [35, -65] },
      { time: '00:00', position: [40, -60] }
    ]
  }
];

export const piracyHotspots = [
  {
    region: 'Gulf of Aden',
    risk: 'High',
    incidents: 15,
    lastIncident: '2024-01-20',
    coordinates: [[12, 45], [15, 50], [18, 55]]
  }
];