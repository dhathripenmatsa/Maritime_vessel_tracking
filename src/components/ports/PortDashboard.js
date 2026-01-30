import React, { useState } from 'react';
import { usePorts } from '../../hooks/usePortData';
import PortWaitTimes from './PortWaitTimes';
import ArrivalsDepartures from './ArrivalsDepartures';
import PortAlerts from './PortAlerts';
import './PortDashboard.css';

const PortDashboard = ({ portId }) => {
  const { ports, loading, error } = usePorts();
  const [selectedPort, setSelectedPort] = useState(portId || '');

  if (loading) return <div className="loading">Loading port data...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  const handlePortChange = (e) => {
    setSelectedPort(e.target.value);
  };

  const currentPort = ports.find(p => p.id === selectedPort) || ports[0];

  return (
    <div className="port-dashboard">
      <div className="dashboard-header">
        <h2>Port Dashboard</h2>
        <div className="port-selector">
          <label htmlFor="port-select">Select Port: </label>
          <select 
            id="port-select" 
            value={selectedPort || currentPort.id} 
            onChange={handlePortChange}
          >
            {ports.map(port => (
              <option key={port.id} value={port.id}>
                {port.name} ({port.country})
              </option>
            ))}
          </select>
        </div>
      </div>

      {currentPort && (
        <>
          <div className="port-summary">
            <div className="summary-card">
              <h3>{currentPort.name}</h3>
              <p><strong>Country:</strong> {currentPort.country}</p>
              <p><strong>Current Wait Time:</strong> {currentPort.waitTime}</p>
              <p><strong>Congestion Level:</strong> 
                <span className={`congestion-${currentPort.congestion.toLowerCase()}`}>
                  {currentPort.congestion}
                </span>
              </p>
            </div>
            <div className="summary-stats">
              <div className="stat-card">
                <h4>Arrivals Today</h4>
                <div className="stat-value">{currentPort.arrivals}</div>
              </div>
              <div className="stat-card">
                <h4>Departures Today</h4>
                <div className="stat-value">{currentPort.departures}</div>
              </div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="grid-column">
              <PortWaitTimes portId={currentPort.id} />
              <PortAlerts portId={currentPort.id} />
            </div>
            <div className="grid-column">
              <ArrivalsDepartures portId={currentPort.id} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PortDashboard;