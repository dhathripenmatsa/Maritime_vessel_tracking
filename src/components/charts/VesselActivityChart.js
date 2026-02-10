import React from 'react';
import { 
  LineChart, Line, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import './ChartStyles.css';

const VesselActivityChart = ({ data, type = 'line', height = 300 }) => {
  // Mock data - replace with real data
  const mockData = data || [
    { time: '00:00', vessels: 45 },
    { time: '04:00', vessels: 38 },
    { time: '08:00', vessels: 67 },
    { time: '12:00', vessels: 89 },
    { time: '16:00', vessels: 92 },
    { time: '20:00', vessels: 76 },
    { time: '23:59', vessels: 52 },
  ];

  const renderChart = () => {
    switch(type) {
      case 'bar':
        return (
          <BarChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="vessels" fill="#3498db" name="Active Vessels" />
          </BarChart>
        );
      case 'area':
        return (
          <AreaChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="vessels" 
              fill="#2ecc71" 
              stroke="#27ae60"
              name="Active Vessels"
            />
          </AreaChart>
        );
      default:
        return (
          <LineChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="vessels" 
              stroke="#3498db" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              name="Active Vessels"
            />
          </LineChart>
        );
    }
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Vessel Activity Over Time</h3>
        <div className="chart-actions">
          <button className="chart-btn">24h</button>
          <button className="chart-btn active">7d</button>
          <button className="chart-btn">30d</button>
        </div>
      </div>
      <div className="chart-wrapper" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
      <div className="chart-footer">
        <span className="stat">Peak: 92 vessels at 16:00</span>
        <span className="stat">Average: 68 vessels</span>
      </div>
    </div>
  );
};

export default VesselActivityChart;