import React from 'react';
import './SafetyLayers.css';

const SafetyLayers = ({ mapRef }) => {
  return (
    <div className="safety-layers">
      <div className="safety-controls">
        <h4>Safety Layers</h4>
        
        <div className="layer-toggle">
          <label>
            <input type="checkbox" defaultChecked />
            <span className="toggle-label">Storms & Weather</span>
            <span className="toggle-badge high">⚠️</span>
          </label>
        </div>

        <div className="layer-toggle">
          <label>
            <input type="checkbox" defaultChecked />
            <span className="toggle-label">Piracy Zones</span>
            <span className="toggle-badge critical">⚔️</span>
          </label>
        </div>

        <div className="layer-toggle">
          <label>
            <input type="checkbox" />
            <span className="toggle-label">Restricted Areas</span>
            <span className="toggle-badge medium">🚫</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default SafetyLayers;