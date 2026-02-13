import React from 'react';
import { usePortDetails } from '../../hooks/usePortData';
import './PortDashboard.css';

const ArrivalsDepartures = ({ portId }) => {
  const { port, loading } = usePortDetails(portId);

  if (loading) return <div className="loading">Loading vessel movements...</div>;
  if (!port || !port.movements) return null;

  const arrivals = port.movements.filter(v => v.status === 'Arriving');
  const departures = port.movements.filter(v => v.status === 'Departing');

  const formatTime = (timeString) => {
    if (!timeString) return 'TBD';
    return new Date(timeString).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="movements-card">
      <h3>Vessel Movements</h3>
      
      <div className="movements-section">
        <h4>Arrivals ({arrivals.length})</h4>
        {arrivals.length > 0 ? (
          <div className="vessel-list">
            {arrivals.map(vessel => (
              <div key={vessel.id} className="vessel-item arrival">
                <div className="vessel-info">
                  <strong>{vessel.name}</strong>
                  <span className="vessel-type">{vessel.type}</span>
                </div>
                <div className="vessel-time">
                  ETA: {formatTime(vessel.eta)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data">No arrivals scheduled</p>
        )}
      </div>

      <div className="movements-section">
        <h4>Departures ({departures.length})</h4>
        {departures.length > 0 ? (
          <div className="vessel-list">
            {departures.map(vessel => (
              <div key={vessel.id} className="vessel-item departure">
                <div className="vessel-info">
                  <strong>{vessel.name}</strong>
                  <span className="vessel-type">{vessel.type}</span>
                </div>
                <div className="vessel-time">
                  ETD: {formatTime(vessel.etd)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-data">No departures scheduled</p>
        )}
      </div>
    </div>
  );
};

export default ArrivalsDepartures;