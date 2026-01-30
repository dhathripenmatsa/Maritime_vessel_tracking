import React from 'react';
import { usePortWaitTimes } from '../../hooks/usePortData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './PortDashboard.css';

const PortWaitTimes = ({ portId }) => {
  const { waitTimes, loading } = usePortWaitTimes(portId);

  if (loading) return <div className="loading">Loading wait times...</div>;

  return (
    <div className="chart-card">
      <h3>Port Wait Times (Last 24 Hours)</h3>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={waitTimes}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <Tooltip 
              formatter={(value) => [`${value} hours`, 'Wait Time']}
              labelFormatter={(label) => `Time: ${label}`}
            />
            <Line 
              type="monotone" 
              dataKey="waitHours" 
              stroke="#8884d8" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="wait-time-summary">
        <p>
          <strong>Average Wait:</strong> 
          {(waitTimes.reduce((sum, wt) => sum + wt.waitHours, 0) / waitTimes.length).toFixed(1)} hours
        </p>
        <p>
          <strong>Peak Wait:</strong> 
          {Math.max(...waitTimes.map(wt => wt.waitHours))} hours
        </p>
      </div>
    </div>
  );
};

export default PortWaitTimes;