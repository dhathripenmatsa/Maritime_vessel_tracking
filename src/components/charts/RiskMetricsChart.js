import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, Cell
} from 'recharts';
import './ChartStyles.css';

const RiskMetricsChart = ({ data, height = 350 }) => {
  const mockData = data || [
    { risk: 'Weather', low: 25, medium: 35, high: 40 },
    { risk: 'Piracy', low: 50, medium: 30, high: 20 },
    { risk: 'Traffic', low: 30, medium: 40, high: 30 },
    { risk: 'Equipment', low: 40, medium: 35, high: 25 },
    { risk: 'Compliance', low: 60, medium: 25, high: 15 },
    { risk: 'Security', low: 35, medium: 40, high: 25 },
  ];

  const colors = {
    low: '#2ecc71',
    medium: '#f39c12',
    high: '#e74c3c'
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <div className="tooltip-header">{label} Risk</div>
          <div className="tooltip-content">
            {payload.map((entry, index) => (
              <div key={index} className="tooltip-item">
                <div 
                  className="tooltip-color" 
                  style={{ backgroundColor: entry.color }}
                ></div>
                <span className="tooltip-label">{entry.dataKey}:</span>
                <span className="tooltip-value">{entry.value}%</span>
              </div>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3>Risk Metrics Distribution</h3>
        <div className="chart-actions">
          <button className="chart-btn">By Vessel</button>
          <button className="chart-btn active">By Route</button>
          <button className="chart-btn">By Region</button>
        </div>
      </div>
      
      <div className="chart-wrapper" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={mockData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#ecf0f1" />
            <XAxis 
              dataKey="risk" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#7f8c8d', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#7f8c8d', fontSize: 12 }}
              label={{ 
                value: 'Percentage (%)', 
                angle: -90, 
                position: 'insideLeft',
                offset: 10,
                style: { fill: '#7f8c8d', fontSize: 12 }
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              verticalAlign="top"
              height={36}
              iconType="circle"
              iconSize={10}
            />
            <Bar 
              dataKey="low" 
              name="Low Risk" 
              stackId="a" 
              fill={colors.low}
              radius={[0, 0, 0, 0]}
            />
            <Bar 
              dataKey="medium" 
              name="Medium Risk" 
              stackId="a" 
              fill={colors.medium}
              radius={[0, 0, 0, 0]}
            />
            <Bar 
              dataKey="high" 
              name="High Risk" 
              stackId="a" 
              fill={colors.high}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-footer">
        <div className="risk-summary">
          <span className="risk-level low">
            <div className="risk-indicator"></div>
            Low: <strong>41.7%</strong>
          </span>
          <span className="risk-level medium">
            <div className="risk-indicator"></div>
            Medium: <strong>34.2%</strong>
          </span>
          <span className="risk-level high">
            <div className="risk-indicator"></div>
            High: <strong>24.1%</strong>
          </span>
        </div>
      </div>
    </div>
  );
};

export default RiskMetricsChart;