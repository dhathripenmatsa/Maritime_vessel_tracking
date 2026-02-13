import React from 'react';
import { usePortDetails } from '../../hooks/usePortData';
import './PortDashboard.css';

const PortAlerts = ({ portId }) => {
  const { port, loading } = usePortDetails(portId);

  if (loading) return <div className="loading">Loading alerts...</div>;

  const alerts = port?.alerts || [];

  const getAlertIcon = (alertText) => {
    if (alertText.toLowerCase().includes('storm')) return '⛈️';
    if (alertText.toLowerCase().includes('strike')) return '⚒️';
    if (alertText.toLowerCase().includes('congestion')) return '🚧';
    if (alertText.toLowerCase().includes('fog')) return '🌫️';
    return '⚠️';
  };

  return (
    <div className="alerts-card">
      <h3>Port Alerts & Notices</h3>
      
      {alerts.length > 0 ? (
        <div className="alerts-list">
          {alerts.map((alert, index) => (
            <div key={index} className="alert-item">
              <span className="alert-icon">{getAlertIcon(alert)}</span>
              <div className="alert-content">
                <p className="alert-text">{alert}</p>
                <span className="alert-time">Updated: Today 08:00</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="no-alerts">
          <p>No active alerts for this port</p>
          <span className="status-good">✓ All operations normal</span>
        </div>
      )}

      <div className="alert-legend">
        <div className="legend-item">
          <span className="legend-dot high"></span>
          <span>High Priority</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot medium"></span>
          <span>Medium Priority</span>
        </div>
        <div className="legend-item">
          <span className="legend-dot low"></span>
          <span>Low Priority</span>
        </div>
      </div>
    </div>
  );
};

export default PortAlerts;