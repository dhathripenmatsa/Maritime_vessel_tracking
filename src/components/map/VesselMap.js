import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useNavigate } from "react-router-dom";
import { divIcon } from "leaflet";
import "leaflet/dist/leaflet.css";

// Custom marker icons
const createVesselIcon = (status, isSelected = false) => {
  const statusColors = {
    'Underway': '#4CAF50',
    'Moored': '#2196F3',
    'Anchored': '#FF9800',
    'Drifting': '#9C27B0',
    'default': '#757575'
  };

  const color = statusColors[status] || statusColors.default;
  const size = isSelected ? 30 : 24;
  const borderWidth = isSelected ? 3 : 2;

  return divIcon({
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border: ${borderWidth}px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3), 0 0 0 ${isSelected ? '6px' : '0'} ${color}40;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: translate(-50%, -50%);
        transition: all 0.3s ease;
        position: relative;
        cursor: pointer;
      ">
        <div style="
          font-size: ${isSelected ? '14px' : '12px'};
          color: white;
        ">
          🚢
        </div>
        ${isSelected ? `
          <div style="
            position: absolute;
            top: -5px;
            right: -5px;
            width: 12px;
            height: 12px;
            background: #29B6F6;
            border: 2px solid white;
            border-radius: 50%;
            animation: pulse 1.5s infinite;
          "></div>
        ` : ''}
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2]
  });
};

// Map controller for auto-centering on selected vessel
const MapController = ({ selectedVessel }) => {
  const map = useMap();
  
  React.useEffect(() => {
    if (selectedVessel) {
      map.flyTo([selectedVessel.lat, selectedVessel.lng], 8, {
        duration: 1.5
      });
    }
  }, [selectedVessel, map]);
  
  return null;
};

const VesselMap = ({ vessels, selectedVessel }) => {
  const navigate = useNavigate();

  // Custom tile layer with better visuals
  const customTileLayer = "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
  // Alternative: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

  return (
    <div style={{ position: "relative", height: "100%", width: "100%" }}>
      <MapContainer 
        center={[20, 80]} 
        zoom={4} 
        style={{ height: "100%", width: "100%" }}
        className="vessel-map-container"
        zoomControl={false}
      >
        {/* Enhanced Tile Layer */}
        <TileLayer
          url={customTileLayer}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          opacity={0.9}
        />

        {/* Optional: Add ocean basemap layer */}
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Ocean_Basemap/MapServer/tile/{z}/{y}/{x}"
          attribution="Tiles &copy; Esri"
          opacity={0.3}
        />

        {/* Custom Markers */}
        {vessels.map(v => (
          <Marker 
            key={v.id} 
            position={[v.lat, v.lng]}
            icon={createVesselIcon(v.status, selectedVessel?.id === v.id)}
          >
            <Popup 
              className="vessel-popup"
              closeButton={true}
              autoClose={false}
              closeOnEscapeKey={true}
            >
              <div style={{
                padding: "5px",
                minWidth: "200px"
              }}>
                {/* Popup Header */}
                <div style={{
                  background: "linear-gradient(45deg, #0e3b53, #0a2b3d)",
                  color: "white",
                  padding: "15px",
                  borderRadius: "8px 8px 0 0",
                  margin: "-10px -10px 10px -10px"
                }}>
                  <h4 style={{
                    margin: "0 0 5px 0",
                    fontSize: "16px",
                    fontWeight: "600"
                  }}>
                    {v.name}
                  </h4>
                  <div style={{
                    display: "flex",
                    gap: "10px",
                    fontSize: "12px",
                    color: "#B0BEC5"
                  }}>
                    <span>{v.type}</span>
                    <span>•</span>
                    <span>{v.flag}</span>
                  </div>
                </div>

                {/* Vessel Info */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                  marginBottom: "15px"
                }}>
                  <div>
                    <div style={{ fontSize: "11px", color: "#666", marginBottom: "2px" }}>STATUS</div>
                    <div style={{
                      padding: "4px 8px",
                      background: (() => {
                        switch(v.status) {
                          case 'Underway': return '#E8F5E9';
                          case 'Moored': return '#E3F2FD';
                          case 'Anchored': return '#FFF3E0';
                          default: return '#F5F5F5';
                        }
                      })(),
                      color: (() => {
                        switch(v.status) {
                          case 'Underway': return '#2E7D32';
                          case 'Moored': return '#1565C0';
                          case 'Anchored': return '#EF6C00';
                          default: return '#616161';
                        }
                      })(),
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: "600",
                      display: "inline-block"
                    }}>
                      {v.status}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", color: "#666", marginBottom: "2px" }}>SPEED</div>
                    <div style={{ fontSize: "14px", fontWeight: "600" }}>
                      {v.speed || 0} knots
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", color: "#666", marginBottom: "2px" }}>COURSE</div>
                    <div style={{ fontSize: "14px", fontWeight: "600" }}>
                      {v.course || "N/A"}°
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: "11px", color: "#666", marginBottom: "2px" }}>DESTINATION</div>
                    <div style={{ fontSize: "12px", color: "#1976d2" }}>
                      {v.destination || "Unknown"}
                    </div>
                  </div>
                </div>

                {/* Coordinates */}
                <div style={{
                  background: "#f5f5f5",
                  padding: "8px",
                  borderRadius: "4px",
                  fontSize: "11px",
                  color: "#666",
                  marginBottom: "15px",
                  fontFamily: "monospace"
                }}>
                  Lat: {v.lat.toFixed(4)}, Lng: {v.lng.toFixed(4)}
                </div>

                {/* Action Buttons */}
                <div style={{
                  display: "flex",
                  gap: "10px"
                }}>
                  <button
                    onClick={() => navigate(`/vessels/${v.id}`)}
                    style={{
                      flex: 1,
                      padding: "10px",
                      background: "linear-gradient(45deg, #1976d2, #2196F3)",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "8px"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-2px)";
                      e.currentTarget.style.boxShadow = "0 4px 12px rgba(33, 150, 243, 0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    <span>📋</span>
                    View Details
                  </button>
                  <button
                    onClick={() => {
                      // Center map on this vessel
                      const mapElement = document.querySelector('.leaflet-container');
                      if (mapElement) {
                        mapElement.dispatchEvent(new CustomEvent('centerOnVessel', {
                          detail: { lat: v.lat, lng: v.lng }
                        }));
                      }
                    }}
                    style={{
                      padding: "10px 15px",
                      background: "white",
                      color: "#1976d2",
                      border: "1px solid #1976d2",
                      borderRadius: "6px",
                      cursor: "pointer",
                      fontSize: "20px",
                      transition: "all 0.3s ease"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "#f0f7ff"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "white"}
                  >
                    🎯
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Map Controller for auto-centering */}
        <MapController selectedVessel={selectedVessel} />
      </MapContainer>

      {/* Custom Map Controls */}
      <div style={{
        position: "absolute",
        top: "20px",
        right: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 1000
      }}>
        <button
          onClick={() => {
            const map = document.querySelector('.leaflet-container');
            if (map) {
              map.dispatchEvent(new Event('zoomIn'));
            }
          }}
          style={{
            width: "45px",
            height: "45px",
            background: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
          }}
        >
          ➕
        </button>
        <button
          onClick={() => {
            const map = document.querySelector('.leaflet-container');
            if (map) {
              map.dispatchEvent(new Event('zoomOut'));
            }
          }}
          style={{
            width: "45px",
            height: "45px",
            background: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
          }}
        >
          ➖
        </button>
        <button
          onClick={() => {
            // Fit bounds to show all vessels
            const bounds = vessels.map(v => [v.lat, v.lng]);
            if (bounds.length > 0) {
              const mapElement = document.querySelector('.leaflet-container');
              if (mapElement) {
                mapElement.dispatchEvent(new CustomEvent('fitBounds', {
                  detail: { bounds }
                }));
              }
            }
          }}
          style={{
            width: "45px",
            height: "45px",
            background: "#0e3b53",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            boxShadow: "0 4px 15px rgba(14, 59, 83, 0.3)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(14, 59, 83, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(14, 59, 83, 0.3)";
          }}
        >
          🌍
        </button>
      </div>

      {/* Vessel Count Display */}
      <div style={{
        position: "absolute",
        bottom: "20px",
        left: "20px",
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(10px)",
        padding: "12px 20px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        gap: "15px"
      }}>
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}>
          <div style={{
            fontSize: "20px",
            fontWeight: "700",
            color: "#4CAF50"
          }}>
            {vessels.filter(v => v.status === 'Underway').length}
          </div>
          <div style={{
            fontSize: "11px",
            color: "#666"
          }}>
            Underway
          </div>
        </div>
        <div style={{ width: "1px", height: "30px", background: "#e0e0e0" }} />
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}>
          <div style={{
            fontSize: "20px",
            fontWeight: "700",
            color: "#2196F3"
          }}>
            {vessels.filter(v => v.status === 'Moored').length}
          </div>
          <div style={{
            fontSize: "11px",
            color: "#666"
          }}>
            In Port
          </div>
        </div>
        <div style={{ width: "1px", height: "30px", background: "#e0e0e0" }} />
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center"
        }}>
          <div style={{
            fontSize: "20px",
            fontWeight: "700",
            color: "#FF9800"
          }}>
            {vessels.filter(v => v.status === 'Anchored').length}
          </div>
          <div style={{
            fontSize: "11px",
            color: "#666"
          }}>
            Anchored
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{
        position: "absolute",
        top: "20px",
        left: "20px",
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(10px)",
        padding: "15px",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
        zIndex: 1000,
        minWidth: "180px"
      }}>
        <h5 style={{
          margin: "0 0 12px 0",
          fontSize: "14px",
          color: "#333",
          fontWeight: "600"
        }}>
          🚢 Vessel Status
        </h5>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {[
            { color: "#4CAF50", label: "Underway", icon: "▶️" },
            { color: "#2196F3", label: "Moored", icon: "⚓" },
            { color: "#FF9800", label: "Anchored", icon: "⏸️" },
            { color: "#9C27B0", label: "Drifting", icon: "🌊" }
          ].map((item, index) => (
            <div key={index} style={{
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <div style={{
                width: "12px",
                height: "12px",
                background: item.color,
                borderRadius: "50%",
                boxShadow: `0 0 0 2px ${item.color}40`
              }} />
              <span style={{ fontSize: "13px", color: "#666" }}>
                {item.icon} {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CSS Styles */}
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
          100% { opacity: 0.6; transform: scale(1); }
        }
        
        .vessel-map-container .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 0;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        
        .vessel-map-container .leaflet-popup-content {
          margin: 0;
          padding: 0;
        }
        
        .vessel-map-container .leaflet-popup-tip {
          box-shadow: 0 3px 14px rgba(0,0,0,0.1);
        }
        
        .vessel-map-container .leaflet-control-zoom {
          display: none;
        }
        
        /* Dark theme for map */
        .vessel-map-container {
          filter: brightness(0.95) contrast(1.1);
        }
        
        /* Custom scrollbar for popup if needed */
        .vessel-popup .leaflet-popup-content {
          max-height: 300px;
          overflow-y: auto;
        }
        
        .vessel-popup .leaflet-popup-content::-webkit-scrollbar {
          width: 6px;
        }
        
        .vessel-popup .leaflet-popup-content::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 3px;
        }
        
        .vessel-popup .leaflet-popup-content::-webkit-scrollbar-thumb {
          background: #888;
          border-radius: 3px;
        }
        
        .vessel-popup .leaflet-popup-content::-webkit-scrollbar-thumb:hover {
          background: #555;
        }
      `}</style>
    </div>
  );
};

export default VesselMap;