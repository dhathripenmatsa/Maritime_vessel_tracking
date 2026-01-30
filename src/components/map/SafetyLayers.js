import React from 'react';
import './SafetyLayers.css';

const SafetyLayers = ({ mapRef, onLayerToggle, activeLayers = {} }) => {
  // Default activeLayers if not provided
  const layers = activeLayers || {
    storms: true,
    piracy: true,
    restricted: false,
    highRisk: false
  };

  // Sample storm data (would come from API in real app)
  const stormLayers = [
    { id: 1, lat: 15.0, lng: 60.0, radius: 200, intensity: 'high', name: 'Cyclone Biparjoy' },
    { id: 2, lat: 10.5, lng: 75.0, radius: 150, intensity: 'medium', name: 'Storm Alert' },
    { id: 3, lat: 20.0, lng: 85.0, radius: 100, intensity: 'low', name: 'Tropical Depression' }
  ];

  // Sample piracy zones (would come from API)
  const piracyZones = [
    { id: 1, lat: 12.0, lng: 45.0, radius: 180, risk: 'high', name: 'Gulf of Aden' },
    { id: 2, lat: 5.0, lng: 50.0, radius: 120, risk: 'critical', name: 'Somalia Coast' },
    { id: 3, lat: 15.0, lng: 70.0, radius: 80, risk: 'medium', name: 'Strait of Malacca' }
  ];

  // Sample restricted zones
  const restrictedZones = [
    { id: 1, lat: 25.0, lng: 55.0, radius: 100, type: 'military', name: 'Military Exercise Zone' },
    { id: 2, lat: 30.0, lng: 40.0, radius: 150, type: 'environmental', name: 'Marine Protected Area' }
  ];

  const toggleLayer = (layerName) => {
    const updatedLayers = {
      ...layers,
      [layerName]: !layers[layerName]
    };
    
    // Call parent callback if provided
    if (onLayerToggle) {
      onLayerToggle(updatedLayers);
    } else {
      console.warn('onLayerToggle callback not provided to SafetyLayers');
    }
  };

  // Function to draw layers on map (Leaflet example)
  const drawLayersOnMap = () => {
    if (!mapRef || !mapRef.current) return;

    // This would use Leaflet to draw circles/polygons on the map
    console.log('Active safety layers:', layers);
    
    // In real implementation, you would draw on the mapRef here
    // For example:
    // if (layers.storms) {
    //   stormLayers.forEach(storm => {
    //     L.circle([storm.lat, storm.lng], {
    //       radius: storm.radius * 1000,
    //       color: '#ff6b6b',
    //       fillColor: '#ff6b6b',
    //       fillOpacity: 0.3
    //     }).addTo(mapRef.current);
    //   });
    // }
  };

  // Call draw function when layers change
  React.useEffect(() => {
    drawLayersOnMap();
  }, [layers, mapRef]);

  // Calculate active layer count
  const activeCount = Object.values(layers).filter(Boolean).length;
  const totalLayers = Object.keys(layers).length;

  return (
    <div className="safety-layers-container">
      <div className="layers-header">
        <h3>🌍 Safety Layers</h3>
        <div className="header-subtitle">
          <p className="subtitle">Toggle safety/risk zones on map</p>
          <div className="active-counter">
            <span className="active-count">{activeCount}</span>
            <span className="total-count">/{totalLayers} active</span>
          </div>
        </div>
      </div>

      <div className="layers-controls">
        {/* Storm Layers Toggle */}
        <div className={`layer-toggle ${layers.storms ? 'active' : ''}`}>
          <div className="toggle-header">
            <div className="toggle-left">
              <span className="layer-icon">🌀</span>
              <div className="layer-info">
                <span className="layer-name">Storm Zones</span>
                <span className="layer-desc">Active weather systems</span>
              </div>
            </div>
            <div className="toggle-right">
              <span className="layer-count">{stormLayers.length} storms</span>
            </div>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={layers.storms}
              onChange={() => toggleLayer('storms')}
            />
            <span className="slider"></span>
          </label>
        </div>

        {/* Piracy Zones Toggle */}
        <div className={`layer-toggle ${layers.piracy ? 'active' : ''}`}>
          <div className="toggle-header">
            <div className="toggle-left">
              <span className="layer-icon">⚠️</span>
              <div className="layer-info">
                <span className="layer-name">Piracy Risk Zones</span>
                <span className="layer-desc">High-risk maritime areas</span>
              </div>
            </div>
            <div className="toggle-right">
              <span className="layer-count">{piracyZones.length} zones</span>
            </div>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={layers.piracy}
              onChange={() => toggleLayer('piracy')}
            />
            <span className="slider"></span>
          </label>
        </div>

        {/* Restricted Areas Toggle */}
        <div className={`layer-toggle ${layers.restricted ? 'active' : ''}`}>
          <div className="toggle-header">
            <div className="toggle-left">
              <span className="layer-icon">🚫</span>
              <div className="layer-info">
                <span className="layer-name">Restricted Areas</span>
                <span className="layer-desc">No-entry zones</span>
              </div>
            </div>
            <div className="toggle-right">
              <span className="layer-count">{restrictedZones.length} areas</span>
            </div>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={layers.restricted}
              onChange={() => toggleLayer('restricted')}
            />
            <span className="slider"></span>
          </label>
        </div>

        {/* High Risk Zones Toggle */}
        <div className={`layer-toggle ${layers.highRisk ? 'active' : ''}`}>
          <div className="toggle-header">
            <div className="toggle-left">
              <span className="layer-icon">🔥</span>
              <div className="layer-info">
                <span className="layer-name">High Risk Zones</span>
                <span className="layer-desc">Combined multiple risks</span>
              </div>
            </div>
            <div className="toggle-right">
              <span className="layer-count">Critical areas</span>
            </div>
          </div>
          <label className="switch">
            <input 
              type="checkbox" 
              checked={layers.highRisk}
              onChange={() => toggleLayer('highRisk')}
            />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* Layer Details Panel */}
      <div className="layer-details">
        <h4>📋 Active Layer Details</h4>
        <div className="details-grid">
          {layers.storms && (
            <div className="detail-item storm">
              <div className="detail-icon">🌀</div>
              <div className="detail-content">
                <strong>Storm Zones:</strong> {stormLayers.length} active weather systems detected
              </div>
            </div>
          )}
          
          {layers.piracy && (
            <div className="detail-item piracy">
              <div className="detail-icon">⚠️</div>
              <div className="detail-content">
                <strong>Piracy Zones:</strong> {piracyZones.length} high-risk areas monitored
              </div>
            </div>
          )}
          
          {layers.restricted && (
            <div className="detail-item restricted">
              <div className="detail-icon">🚫</div>
              <div className="detail-content">
                <strong>Restricted Areas:</strong> {restrictedZones.length} no-entry zones
              </div>
            </div>
          )}
          
          {layers.highRisk && (
            <div className="detail-item high-risk">
              <div className="detail-icon">🔥</div>
              <div className="detail-content">
                <strong>High Risk:</strong> Areas with combined storm & piracy risks
              </div>
            </div>
          )}
          
          {activeCount === 0 && (
            <div className="detail-item inactive">
              <div className="detail-icon">👁️</div>
              <div className="detail-content">
                <strong>No layers active:</strong> Toggle switches above to show safety zones
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Layer Legends */}
      <div className="layer-legends">
        <h4>🎨 Map Legend</h4>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color storm"></div>
            <div className="legend-text">
              <span className="legend-title">Storm Zone</span>
              <span className="legend-desc">Active weather systems</span>
            </div>
          </div>
          <div className="legend-item">
            <div className="legend-color piracy"></div>
            <div className="legend-text">
              <span className="legend-title">Piracy Risk</span>
              <span className="legend-desc">High-risk maritime areas</span>
            </div>
          </div>
          <div className="legend-item">
            <div className="legend-color restricted"></div>
            <div className="legend-text">
              <span className="legend-title">Restricted Area</span>
              <span className="legend-desc">No-entry prohibited zones</span>
            </div>
          </div>
          <div className="legend-item">
            <div className="legend-color high-risk"></div>
            <div className="legend-text">
              <span className="legend-title">High Risk</span>
              <span className="legend-desc">Combined multiple dangers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button 
          className="action-btn select-all"
          onClick={() => {
            const allActive = {
              storms: true,
              piracy: true,
              restricted: true,
              highRisk: true
            };
            if (onLayerToggle) onLayerToggle(allActive);
          }}
        >
          👁️ Select All Layers
        </button>
        <button 
          className="action-btn clear-all"
          onClick={() => {
            const noneActive = {
              storms: false,
              piracy: false,
              restricted: false,
              highRisk: false
            };
            if (onLayerToggle) onLayerToggle(noneActive);
          }}
        >
          👁️ Clear All Layers
        </button>
      </div>
    </div>
  );
};

// Default props
SafetyLayers.defaultProps = {
  activeLayers: {
    storms: true,
    piracy: true,
    restricted: false,
    highRisk: false
  },
  onLayerToggle: () => {
    console.log('Layer toggled - no callback provided');
  }
};

export default SafetyLayers;