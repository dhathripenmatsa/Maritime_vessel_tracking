import React, { useRef } from 'react';
import {
  ScatterChart, Scatter, XAxis, YAxis, ZAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ReferenceLine, ReferenceArea
} from 'recharts';
import './ChartStyles.css';

const RouteDensityChart = ({ data, height = 400 }) => {
  const containerRef = useRef(null);

  const mockData = data || [
    { x: 10, y: 30, z: 100, route: 'Pacific Route', vessels: 45 },
    { x: 40, y: 10, z: 200, route: 'Atlantic Route', vessels: 89 },
    { x: 30, y: 40, z: 150, route: 'Indian Ocean', vessels: 67 },
    { x: 20, y: 20, z: 80, route: 'Mediterranean', vessels: 34 },
    { x: 50, y: 50, z: 250, route: 'Suez Canal', vessels: 120 },
    { x: 60, y: 25, z: 180, route: 'Panama Canal', vessels: 95 },
    { x: 35, y: 60, z: 120, route: 'Arctic Route', vessels: 23 },
    { x: 45, y: 35, z: 160, route: 'SE Asia Routes', vessels: 78 },
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="custom-tooltip">
          <div className="tooltip-header">{data.route}</div>
          <div className="tooltip-content">
            <div className="tooltip-item">
              <span className="tooltip-label">Vessel Density:</span>
              <span className="tooltip-value">{data.vessels} vessels</span>
            </div>
            <div className="tooltip-item">
              <span className="tooltip-label">Position:</span>
              <span className="tooltip-value">({data.x}, {data.y})</span>
            </div>
            <div className="tooltip-item">
              <span className="tooltip-label">Traffic Level:</span>
              <span className={`tooltip-value ${data.z > 180 ? 'high' : data.z > 120 ? 'medium' : 'low'}`}>
                {data.z > 180 ? 'High' : data.z > 120 ? 'Medium' : 'Low'}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const getBubbleColor = (z) => {
    if (z > 180) return '#e74c3c'; // High density - red
    if (z > 120) return '#f39c12'; // Medium density - orange
    return '#2ecc71'; // Low density - green
  };

  return (
    <div className="chart-container" ref={containerRef}>
      <div className="chart-header">
        <h3>Route Density & Traffic Analysis</h3>
        <div className="chart-actions">
          <button className="chart-btn">Current</button>
          <button className="chart-btn active">24h Avg</button>
          <button className="chart-btn">7d Trend</button>
        </div>
      </div>
      
      <div className="chart-wrapper" style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#ecf0f1" 
              verticalPoints={[10, 30, 50, 70]}
              horizontalPoints={[10, 30, 50, 70]}
            />
            
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Longitude"
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#7f8c8d', fontSize: 11 }}
              label={{ 
                value: 'Longitude Position', 
                position: 'insideBottom', 
                offset: -10,
                style: { fill: '#7f8c8d', fontSize: 12 }
              }}
            />
            
            <YAxis 
              type="number" 
              dataKey="y" 
              name="Latitude"
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#7f8c8d', fontSize: 11 }}
              label={{ 
                value: 'Latitude Position', 
                angle: -90, 
                position: 'insideLeft',
                offset: 10,
                style: { fill: '#7f8c8d', fontSize: 12 }
              }}
            />
            
            <ZAxis 
              type="number" 
              dataKey="z" 
              range={[50, 400]} 
              name="Density"
            />
            
            <Tooltip 
              cursor={{ strokeDasharray: '3 3' }}
              content={<CustomTooltip />}
            />
            
            <Legend 
              verticalAlign="top"
              height={36}
              formatter={(value) => (
                <span style={{ color: '#2c3e50', fontSize: '12px' }}>
                  {value}
                </span>
              )}
            />
            
            {/* Reference areas for different density zones */}
            <ReferenceArea 
              x1={60} 
              x2={100} 
              y1={60} 
              y2={100} 
              fill="#fdeded" 
              fillOpacity={0.3}
              stroke="none"
            />
            <ReferenceArea 
              x1={30} 
              x2={60} 
              y1={30} 
              y2={60} 
              fill="#fef5e7" 
              fillOpacity={0.3}
              stroke="none"
            />
            
            <ReferenceLine 
              x={50} 
              stroke="#bdc3c7" 
              strokeDasharray="3 3"
              strokeWidth={1}
            />
            <ReferenceLine 
              y={50} 
              stroke="#bdc3c7" 
              strokeDasharray="3 3"
              strokeWidth={1}
            />
            
            <Scatter
              name="Route Density"
              data={mockData}
              fill="#3498db"
              shape={(props) => {
                const { cx, cy, payload } = props;
                const color = getBubbleColor(payload.z);
                const radius = Math.sqrt(payload.z) / 2;
                
                return (
                  <g>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={radius}
                      fill={color}
                      fillOpacity={0.7}
                      stroke="white"
                      strokeWidth={2}
                    />
                    <text
                      x={cx}
                      y={cy}
                      textAnchor="middle"
                      dy=".3em"
                      fill="white"
                      fontSize={Math.max(10, radius / 2)}
                      fontWeight="bold"
                    >
                      {payload.vessels}
                    </text>
                  </g>
                );
              }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-footer">
        <div className="density-legend">
          <div className="legend-item">
            <div className="legend-bubble low"></div>
            <span>Low Density (&lt; 120)</span>
          </div>
          <div className="legend-item">
            <div className="legend-bubble medium"></div>
            <span>Medium Density (120-180)</span>
          </div>
          <div className="legend-item">
            <div className="legend-bubble high"></div>
            <span>High Density (&gt; 180)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteDensityChart;