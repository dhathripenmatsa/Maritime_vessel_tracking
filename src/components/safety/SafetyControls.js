import React from 'react';
import { useSafetyData } from '../../hooks/useSafetyData';
import './SafetyLayers.css';

const SafetyControls = () => {
  const { activeLayers, toggleLayer, alerts, checkAlertsForCoordinates } = useSafetyData();

  const handleQuickCheck = () => {
    // Example coordinates (North Atlantic)
    checkAlertsForCoordinates([[40, -40], [45, -35]]);
  };

  return (
    <div className="safety-controls-panel">
      <div className="safety-header">
        <h3>Marine Safety Monitor</h3>
        <button onClick={handleQuickCheck} className="check-button">
          Check Current Area
        </button>
      </div>

      <div className="layer-controls">
        <h4>Active Safety Layers</h4>
        {Object.entries(activeLayers).map(([layer, isActive]) => (
          <div key={layer} className="layer-control">
            <label className="control-label">
              <input
                type="checkbox"
                checked={isActive}
                onChange={() => toggleLayer(layer)}
                className="control-checkbox"
              />
              <span className="control-text">
                {layer.charAt(0).toUpperCase() + layer.slice(1)}
              </span>
              {isActive && <span className="control-status active">ON</span>}
            </label>
          </div>
        ))}
      </div>

      {alerts.length > 0 && (
        <div className="safety-alerts">
          <h4>Active Safety Alerts</h4>
          <div className="alerts-list">
            {alerts.map(alert => (
              <div key={alert.id} className={`alert-item ${alert.severity}`}>
                <span className="alert-icon">
                  {alert.type === 'storm' ? '⛈️' : '⚔️'}
                </span>
                <div className="alert-content">
                  <p className="alert-message">{alert.message}</p>
                  <span className="alert-severity">{alert.severity}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="safety-info">
        <p className="info-text">
          <span className="info-icon">ℹ️</span>
          Safety layers update every 15 minutes. Click on areas for details.
        </p>
      </div>
    </div>
  );
};

export default SafetyControls;