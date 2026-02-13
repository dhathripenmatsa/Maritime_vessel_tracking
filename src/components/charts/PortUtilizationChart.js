import React from 'react';
import {
  PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer
} from 'recharts';
import './ChartStyles.css';

const PortUtilizationChart = ({ data, type = 'pie' }) => {
  const mockPortData = data || [
    { name: 'Singapore', value: 85, color: '#3498db' },
    { name: 'Shanghai', value: 92, color: '#2ecc71' },
    { name: 'Rotterdam', value: 78, color: '#e74c3c' },
    { name: 'Dubai', value: 65, color: '#f39c12' },
    { name: 'Hamburg', value: 88, color: '#9b59b6' },
    { name: 'Los Angeles', value: 72, color: '#1abc9c' },
  ];

  const COLORS = ['#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6', '#1abc9c'];

  const renderChart = () => {
    if (type === 'radar') {
      return (
        <RadarChart data={mockPortData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="name" />
          <PolarRadiusAxis />
          <Radar
            name="Utilization"
            dataKey="value"
            stroke="#3498db"
            fill="#3498db"
            fillOpacity={0.6}
          />
        </RadarChart>
      );
    }

    return (
      <PieChart>
        <Pie
          data={mockPortData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${name}: ${value}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {mockPortData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    );
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Port Utilization Rates</h3>
        <div className="chart-type-selector">
          <button 
            className={`chart-type-btn ${type === 'pie' ? 'active' : ''}`}
            onClick={() => {/* Change type */}}
          >
            Pie
          </button>
          <button 
            className={`chart-type-btn ${type === 'radar' ? 'active' : ''}`}
            onClick={() => {/* Change type */}}
          >
            Radar
          </button>
        </div>
      </div>
      <div className="chart-wrapper" style={{ height: 350 }}>
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
      <div className="legend">
        {mockPortData.map((port, index) => (
          <div key={port.name} className="legend-item">
            <div 
              className="legend-color" 
              style={{ backgroundColor: COLORS[index] }}
            ></div>
            <span className="legend-name">{port.name}</span>
            <span className="legend-value">{port.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortUtilizationChart;