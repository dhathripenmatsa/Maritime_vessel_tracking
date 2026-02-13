import React, { useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { Icon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './VesselMap.css';

// Import Safety Layers Component
import SafetyLayers from './SafetyLayers';

// Custom vessel icon
const vesselIcon = new Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/3097/3097143.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

// Custom port icon
const portIcon = new Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/984/984172.png',
  iconSize: [35, 35],
  iconAnchor: [17, 35],
  popupAnchor: [0, -35]
});

// Helper function to check vessel safety
const checkVesselSafety = (vessel, storms, piracyZones) => {
  // Simple distance calculation (approximate: 1° ≈ 111 km)
  const isNearStorm = storms.some(storm => {
    const distance = Math.sqrt(
      Math.pow(vessel.lat - storm.lat, 2) + Math.pow(vessel.lng - storm.lng, 2)
    );
    return distance < (storm.radius / 111);
  });

  const isNearPiracy = piracyZones.some(zone => {
    const distance = Math.sqrt(
      Math.pow(vessel.lat - zone.lat, 2) + Math.pow(vessel.lng - zone.lng, 2)
    );
    return distance < (zone.radius / 111);
  });

  return !isNearStorm && !isNearPiracy;
};

const VesselMap = () => {
  const mapRef = useRef(null);
  const [activeSafetyLayers, setActiveSafetyLayers] = useState({
    storms: true,
    piracy: true,
    restricted: false,
    highRisk: false
  });

  // Sample vessel data
  const vessels = [
    { id: 1, name: 'MV Ocean King', lat: 19.0760, lng: 72.8777, speed: '18 knots', course: 'NE', status: 'moving' },
    { id: 2, name: 'MS Sea Explorer', lat: 18.5204, lng: 73.8567, speed: '12 knots', course: 'SW', status: 'anchored' },
    { id: 3, name: 'SS Cargo Master', lat: 17.6868, lng: 83.2185, speed: '22 knots', course: 'E', status: 'moving' }
  ];

  // Sample port data
  const ports = [
    { id: 1, name: 'Mumbai Port', lat: 18.9517, lng: 72.8562, country: 'India' },
    { id: 2, name: 'JNPT', lat: 18.9508, lng: 72.9524, country: 'India' },
    { id: 3, name: 'Visakhapatnam Port', lat: 17.6868, lng: 83.2185, country: 'India' }
  ];

  // Safety Layer Data
  const stormLayers = [
    { id: 1, lat: 15.0, lng: 72.0, radius: 150, intensity: 'high', name: 'Arabian Sea Storm' },
    { id: 2, lat: 20.0, lng: 85.0, radius: 100, intensity: 'medium', name: 'Bay of Bengal Cyclone' }
  ];

  const piracyZones = [
    { id: 1, lat: 12.0, lng: 45.0, radius: 180, risk: 'critical', name: 'Gulf of Aden' },
    { id: 2, lat: 5.0, lng: 50.0, radius: 120, risk: 'high', name: 'Somalia Coast' }
  ];

  const restrictedZones = [
    { id: 1, lat: 25.0, lng: 65.0, radius: 80, type: 'military', name: 'Military Zone' }
  ];

  // Function to draw safety layers
  const renderSafetyLayers = () => {
    return (
      <>
        {/* Storm Layers */}
        {activeSafetyLayers.storms && stormLayers.map(storm => (
          <Circle
            key={`storm-${storm.id}`}
            center={[storm.lat, storm.lng]}
            radius={storm.radius * 1000}
            pathOptions={{
              color: '#ff6b6b',
              fillColor: '#ff6b6b',
              fillOpacity: 0.3,
              weight: 2
            }}
          >
            <Popup>
              <div className="safety-popup">
                <h4>🌀 {storm.name}</h4>
                <p><strong>Intensity:</strong> {storm.intensity.toUpperCase()}</p>
                <p><strong>Radius:</strong> {storm.radius} km</p>
                <p><strong>Status:</strong> ACTIVE STORM</p>
                <p className="warning">Vessels advised to avoid area</p>
              </div>
            </Popup>
          </Circle>
        ))}

        {/* Piracy Zones */}
        {activeSafetyLayers.piracy && piracyZones.map(zone => (
          <Circle
            key={`piracy-${zone.id}`}
            center={[zone.lat, zone.lng]}
            radius={zone.radius * 1000}
            pathOptions={{
              color: '#ffc107',
              fillColor: '#ffc107',
              fillOpacity: 0.2,
              weight: 2,
              dashArray: '5, 5'
            }}
          >
            <Popup>
              <div className="safety-popup">
                <h4>⚠️ {zone.name}</h4>
                <p><strong>Risk Level:</strong> {zone.risk.toUpperCase()}</p>
                <p><strong>Radius:</strong> {zone.radius} km</p>
                <p><strong>Alert:</strong> High piracy activity reported</p>
                <p className="warning">Maintain heightened security</p>
              </div>
            </Popup>
          </Circle>
        ))}

        {/* Restricted Zones */}
        {activeSafetyLayers.restricted && restrictedZones.map(zone => (
          <Circle
            key={`restricted-${zone.id}`}
            center={[zone.lat, zone.lng]}
            radius={zone.radius * 1000}
            pathOptions={{
              color: '#6c757d',
              fillColor: '#6c757d',
              fillOpacity: 0.2,
              weight: 2,
              dashArray: '10, 10'
            }}
          >
            <Popup>
              <div className="safety-popup">
                <h4>🚫 {zone.name}</h4>
                <p><strong>Type:</strong> {zone.type.toUpperCase()} ZONE</p>
                <p><strong>Radius:</strong> {zone.radius} km</p>
                <p className="warning">No entry permitted without authorization</p>
              </div>
            </Popup>
          </Circle>
        ))}

        {/* High Risk Zones (combination of multiple risks) */}
        {activeSafetyLayers.highRisk && (
          <>
            {/* Example high-risk overlap area */}
            <Circle
              center={[10.0, 55.0]}
              radius={200 * 1000}
              pathOptions={{
                color: '#dc3545',
                fillColor: '#dc3545',
                fillOpacity: 0.25,
                weight: 3,
                dashArray: '3, 3'
              }}
            >
              <Popup>
                <div className="safety-popup">
                  <h4>🔥 MULTIPLE RISK ZONE</h4>
                  <p><strong>Combined Risks:</strong> Storm + Piracy</p>
                  <p><strong>Status:</strong> EXTREME DANGER</p>
                  <p className="warning">Avoid at all costs. Emergency protocols advised.</p>
                </div>
              </Popup>
            </Circle>
          </>
        )}
      </>
    );
  };

  // Update layer visibility when toggles change
  const handleLayerToggle = (layerUpdates) => {
    setActiveSafetyLayers(layerUpdates);
  };

  return (
    <div className="vessel-map-container">
      {/* Safety Layers Control Panel */}
      <div className="safety-controls-panel">
        <SafetyLayers 
          mapRef={mapRef}
          onLayerToggle={handleLayerToggle}
          activeLayers={activeSafetyLayers}
        />
      </div>

      {/* Main Map */}
      <div className="map-area">
        <MapContainer
          center={[20.0, 78.0]}
          zoom={5}
          style={{ height: '100%', width: '100%' }}
          whenCreated={map => { mapRef.current = map; }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {/* Render Safety Layers */}
          {renderSafetyLayers()}

          {/* Port Markers */}
          {ports.map(port => (
            <Marker
              key={`port-${port.id}`}
              position={[port.lat, port.lng]}
              icon={portIcon}
            >
              <Popup>
                <div className="port-popup">
                  <h4>⚓ {port.name}</h4>
                  <p><strong>Country:</strong> {port.country}</p>
                  <p><strong>Coordinates:</strong> {port.lat.toFixed(4)}, {port.lng.toFixed(4)}</p>
                  <button 
                    className="view-port-btn"
                    onClick={() => console.log(`View ${port.name} details`)}
                  >
                    View Port Details →
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Vessel Markers */}
          {vessels.map(vessel => (
            <Marker
              key={`vessel-${vessel.id}`}
              position={[vessel.lat, vessel.lng]}
              icon={vesselIcon}
            >
              <Popup>
                <div className="vessel-popup">
                  <h4>🛳️ {vessel.name}</h4>
                  <p><strong>Speed:</strong> {vessel.speed}</p>
                  <p><strong>Course:</strong> {vessel.course}</p>
                  <p><strong>Status:</strong> <span className={`status-${vessel.status}`}>{vessel.status}</span></p>
                  <div className="safety-check">
                    {checkVesselSafety(vessel, stormLayers, piracyZones) ? (
                      <p className="safe">✓ In safe zone</p>
                    ) : (
                      <p className="unsafe">⚠️ Near risk zone</p>
                    )}
                  </div>
                  <button 
                    className="track-vessel-btn"
                    onClick={() => console.log(`Track ${vessel.name}`)}
                  >
                    Track Vessel →
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};

export default VesselMap;