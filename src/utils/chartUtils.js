export const generateMockChartData = (type, count = 7) => {
  const types = {
    vesselActivity: () => {
      const data = [];
      for (let i = 0; i < count; i++) {
        data.push({
          time: `${i * 4}:00`,
          vessels: Math.floor(Math.random() * 50) + 30,
          alerts: Math.floor(Math.random() * 10),
          distance: Math.floor(Math.random() * 1000) + 500
        });
      }
      return data;
    },
    
    portUtilization: () => {
      const ports = ['Singapore', 'Shanghai', 'Rotterdam', 'Dubai', 'Hamburg', 'LA', 'NYC'];
      return ports.map(port => ({
        name: port,
        utilization: Math.floor(Math.random() * 30) + 70,
        waitingTime: Math.floor(Math.random() * 24) + 12,
        arrivals: Math.floor(Math.random() * 50) + 20
      }));
    },
    
    riskMetrics: () => {
      const risks = ['Weather', 'Piracy', 'Traffic', 'Equipment', 'Compliance'];
      return risks.map(risk => ({
        name: risk,
        low: Math.floor(Math.random() * 30),
        medium: Math.floor(Math.random() * 40),
        high: Math.floor(Math.random() * 30)
      }));
    }
  };

  return types[type] ? types[type]() : [];
};

export const formatChartTooltip = (value, name, props) => {
  const units = {
    vessels: 'vessels',
    alerts: 'alerts',
    distance: 'nm',
    utilization: '%',
    waitingTime: 'hours',
    arrivals: 'vessels'
  };

  const unit = units[name] || '';
  return [`${value} ${unit}`, name];
};

export const getChartColor = (index, type = 'sequential') => {
  const sequentialColors = [
    '#3498db', '#2ecc71', '#e74c3c', '#f39c12', 
    '#9b59b6', '#1abc9c', '#34495e', '#e67e22'
  ];

  const categoricalColors = [
    '#3498db', '#2ecc71', '#e74c3c', '#f39c12',
    '#9b59b6', '#1abc9c', '#d35400', '#c0392b'
  ];

  const palette = type === 'sequential' ? sequentialColors : categoricalColors;
  return palette[index % palette.length];
};

export const calculateTrend = (data, key) => {
  if (!data || data.length < 2) return 0;
  
  const first = data[0][key];
  const last = data[data.length - 1][key];
  
  if (first === 0) return last > 0 ? 100 : 0;
  
  return ((last - first) / first) * 100;
};