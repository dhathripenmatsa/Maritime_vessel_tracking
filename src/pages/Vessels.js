import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { vessels as vesselData } from "../data/vessels";
import VesselList from "../components/vessels/VesselList";
import VesselMap from "../components/map/VesselMap";

const Vessels = () => {
  const navigate = useNavigate();
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [filters, setFilters] = useState({
    search: "",
    type: "",
    flag: "",
    status: ""
  });

  const filteredVessels = vesselData.filter(v =>
    v.name.toLowerCase().includes(filters.search.toLowerCase()) &&
    (!filters.type || v.type === filters.type) &&
    (!filters.flag || v.flag === filters.flag) &&
    (!filters.status || v.status === filters.status)
  );

  // Get unique values for filters
  const vesselTypes = [...new Set(vesselData.map(v => v.type))];
  const vesselFlags = [...new Set(vesselData.map(v => v.flag))];
  const vesselStatuses = [...new Set(vesselData.map(v => v.status))];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Underway': return '#4CAF50';
      case 'Moored': return '#2196F3';
      case 'Anchored': return '#FF9800';
      case 'Drifting': return '#9C27B0';
      default: return '#757575';
    }
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      {/* LEFT PANEL - ENHANCED */}
      <div style={{
        width: "400px",
        padding: "25px",
        background: "linear-gradient(180deg, #0e3b53 0%, #0a2b3d 100%)",
        color: "white",
        boxShadow: "10px 0 30px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        position: "relative",
        zIndex: 10
      }}>
        {/* HEADER */}
        <div style={{
          marginBottom: "30px"
        }}>
          <button 
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "12px 20px",
              background: "rgba(255,255,255,0.1)",
              color: "white",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "8px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "15px",
              fontWeight: "600",
              backdropFilter: "blur(10px)",
              transition: "all 0.3s ease",
              marginBottom: "20px"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.2)";
              e.currentTarget.style.transform = "translateX(-5px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.1)";
              e.currentTarget.style.transform = "translateX(0)";
            }}
          >
            <span style={{ fontSize: "20px" }}>←</span>
            Back to Dashboard
          </button>

          <h1 style={{
            fontSize: "28px",
            fontWeight: "700",
            margin: "0 0 10px 0",
            background: "linear-gradient(45deg, #4FC3F7, #29B6F6)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block"
          }}>
            Vessel Tracking
          </h1>
          <p style={{
            color: "#B0BEC5",
            margin: "0 0 25px 0",
            fontSize: "15px"
          }}>
            Real-time monitoring of {vesselData.length} vessels worldwide
          </p>
        </div>

        {/* FILTERS SECTION */}
        <div style={{
          background: "rgba(255,255,255,0.05)",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "25px",
          border: "1px solid rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)"
        }}>
          <h3 style={{
            fontSize: "18px",
            fontWeight: "600",
            margin: "0 0 15px 0",
            color: "#E3F2FD",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            <span>🔍</span> Filters
          </h3>

          {/* SEARCH - FIXED VISIBILITY */}
          <div style={{ marginBottom: "15px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              color: "#B0BEC5"
            }}>Search Vessels</label>
            <input
              type="text"
              placeholder="Type vessel name..."
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
              style={{
                width: "100%",
                padding: "12px 15px",
                background: "rgba(0,0,0,0.3)", // Darker background
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "8px",
                color: "#FFFFFF", // White text
                fontSize: "14px",
                transition: "all 0.3s ease",
                outline: "none"
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#29B6F6";
                e.target.style.boxShadow = "0 0 0 2px rgba(41, 182, 246, 0.2)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "rgba(255,255,255,0.2)";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          {/* FILTER GRID */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "15px"
          }}>
            {/* TYPE FILTER */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                color: "#B0BEC5"
              }}>Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  background: "rgba(0,0,0,0.3)", // Darker background
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "8px",
                  color: "#FFFFFF", // White text
                  fontSize: "14px",
                  cursor: "pointer",
                  appearance: "none",
                  backgroundImage: "url('data:image/svg+xml;utf8,<svg fill=\"white\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 10px center",
                  outline: "none"
                }}
              >
                <option value="" style={{ background: "#0a2b3d", color: "white" }}>All Types</option>
                {vesselTypes.map(type => (
                  <option key={type} value={type} style={{ background: "#0a2b3d", color: "white" }}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* FLAG FILTER */}
            <div>
              <label style={{
                display: "block",
                marginBottom: "8px",
                fontSize: "14px",
                color: "#B0BEC5"
              }}>Flag</label>
              <select
                value={filters.flag}
                onChange={(e) => setFilters({...filters, flag: e.target.value})}
                style={{
                  width: "100%",
                  padding: "12px 15px",
                  background: "rgba(0,0,0,0.3)", // Darker background
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "8px",
                  color: "#FFFFFF", // White text
                  fontSize: "14px",
                  cursor: "pointer",
                  appearance: "none",
                  backgroundImage: "url('data:image/svg+xml;utf8,<svg fill=\"white\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 10px center",
                  outline: "none"
                }}
              >
                <option value="" style={{ background: "#0a2b3d", color: "white" }}>All Flags</option>
                {vesselFlags.map(flag => (
                  <option key={flag} value={flag} style={{ background: "#0a2b3d", color: "white" }}>
                    {flag}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* STATUS FILTER */}
          <div style={{ marginTop: "15px" }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              fontSize: "14px",
              color: "#B0BEC5"
            }}>Status</label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
              style={{
                width: "100%",
                padding: "12px 15px",
                background: "rgba(0,0,0,0.3)", // Darker background
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "8px",
                color: "#FFFFFF", // White text
                fontSize: "14px",
                cursor: "pointer",
                appearance: "none",
                backgroundImage: "url('data:image/svg+xml;utf8,<svg fill=\"white\" height=\"24\" viewBox=\"0 0 24 24\" width=\"24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M7 10l5 5 5-5z\"/></svg>')",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 10px center",
                outline: "none"
              }}
            >
              <option value="" style={{ background: "#0a2b3d", color: "white" }}>All Status</option>
              {vesselStatuses.map(status => (
                <option key={status} value={status} style={{ background: "#0a2b3d", color: "white" }}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* RESULTS COUNT */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "20px",
            paddingTop: "15px",
            borderTop: "1px solid rgba(255,255,255,0.1)"
          }}>
            <span style={{
              fontSize: "14px",
              color: "#B0BEC5"
            }}>
              Showing {filteredVessels.length} of {vesselData.length} vessels
            </span>
            <button
              onClick={() => setFilters({ search: "", type: "", flag: "", status: "" })}
              style={{
                padding: "8px 16px",
                background: "rgba(255,255,255,0.1)",
                color: "white",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "13px",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
              onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* VESSEL LIST */}
        <div style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column"
        }}>
          <h3 style={{
            fontSize: "18px",
            fontWeight: "600",
            margin: "0 0 15px 0",
            color: "#E3F2FD",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            <span>🚢</span> Vessels ({filteredVessels.length})
          </h3>
          
          <div style={{
            flex: 1,
            overflowY: "auto",
            paddingRight: "10px"
          }}>
            <VesselList
              vessels={filteredVessels}
              onSelect={setSelectedVessel}
              filters={filters}
              setFilters={setFilters}
              selectedVessel={selectedVessel}
              getStatusColor={getStatusColor}
            />
          </div>
        </div>

        {/* FOOTER STATS */}
        <div style={{
          marginTop: "20px",
          padding: "15px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "8px",
          border: "1px solid rgba(255,255,255,0.1)"
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
            textAlign: "center"
          }}>
            <div>
              <div style={{ fontSize: "18px", fontWeight: "700", color: "#4CAF50" }}>
                {vesselData.filter(v => v.status === 'Underway').length}
              </div>
              <div style={{ fontSize: "11px", color: "#B0BEC5" }}>Underway</div>
            </div>
            <div>
              <div style={{ fontSize: "18px", fontWeight: "700", color: "#2196F3" }}>
                {vesselData.filter(v => v.status === 'Moored').length}
              </div>
              <div style={{ fontSize: "11px", color: "#B0BEC5" }}>In Port</div>
            </div>
            <div>
              <div style={{ fontSize: "18px", fontWeight: "700", color: "#FF9800" }}>
                {vesselData.filter(v => v.status === 'Anchored').length}
              </div>
              <div style={{ fontSize: "11px", color: "#B0BEC5" }}>Anchored</div>
            </div>
          </div>
        </div>
      </div>

      {/* MAP AREA - ENHANCED */}
      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        position: "relative"
      }}>
        {/* MAP HEADER */}
        <div style={{
          padding: "20px 30px",
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid rgba(0,0,0,0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 5,
          boxShadow: "0 2px 20px rgba(0,0,0,0.1)"
        }}>
          <div>
            <h2 style={{
              fontSize: "24px",
              fontWeight: "700",
              margin: "0",
              color: "#0a2b3d"
            }}>
              Live Vessel Map
            </h2>
            <p style={{
              color: "#666",
              margin: "5px 0 0 0",
              fontSize: "14px"
            }}>
              Real-time tracking with interactive visualization
            </p>
          </div>
          
          {/* SELECTED VESSEL INFO */}
          {selectedVessel && (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "linear-gradient(45deg, #0e3b53, #0a2b3d)",
              padding: "15px 20px",
              borderRadius: "12px",
              color: "white",
              boxShadow: "0 5px 15px rgba(14, 59, 83, 0.3)",
              animation: "fadeIn 0.5s ease"
            }}>
              <div style={{
                width: "40px",
                height: "40px",
                background: getStatusColor(selectedVessel.status),
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px"
              }}>
                🚢
              </div>
              <div>
                <div style={{
                  fontSize: "16px",
                  fontWeight: "600",
                  marginBottom: "4px"
                }}>
                  {selectedVessel.name}
                </div>
                <div style={{
                  display: "flex",
                  gap: "10px",
                  fontSize: "13px",
                  color: "#B0BEC5"
                }}>
                  <span>{selectedVessel.type}</span>
                  <span>•</span>
                  <span>{selectedVessel.flag}</span>
                  <span>•</span>
                  <span style={{ color: getStatusColor(selectedVessel.status) }}>
                    {selectedVessel.status}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedVessel(null)}
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "white",
                  border: "none",
                  width: "30px",
                  height: "30px",
                  borderRadius: "50%",
                  cursor: "pointer",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
              >
                ×
              </button>
            </div>
          )}
        </div>

        {/* MAP CONTAINER */}
        <div style={{
          flex: 1,
          position: "relative",
          background: "#f0f2f5"
        }}>
          <VesselMap
            vessels={filteredVessels}
            selectedVessel={selectedVessel}
          />
          
          {/* MAP CONTROLS OVERLAY */}
          <div style={{
            position: "absolute",
            bottom: "30px",
            right: "30px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            zIndex: 10
          }}>
            <button style={{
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
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}>
              ➕
            </button>
            <button style={{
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
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease"
            }}>
              ➖
            </button>
            <button style={{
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
              boxShadow: "0 5px 15px rgba(14, 59, 83, 0.3)",
              transition: "all 0.3s ease"
            }}>
              🎯
            </button>
          </div>
        </div>
      </div>

      {/* CSS ANIMATIONS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        /* Scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.05);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.3);
        }
        
        /* Input placeholder styling */
        input::placeholder {
          color: rgba(255,255,255,0.5) !important;
        }
        
        /* Focus styles for better visibility */
        input:focus, select:focus {
          border-color: #29B6F6 !important;
          box-shadow: 0 0 0 2px rgba(41, 182, 246, 0.2) !important;
        }
        
        /* Responsive design */
        @media (max-width: 1024px) {
          div[style*="width: 400px"] {
            width: 350px;
            padding: 20px;
          }
        }
        
        @media (max-width: 768px) {
          div[style*="display: flex; height: 100vh"] {
            flex-direction: column;
          }
          
          div[style*="width: 400px"] {
            width: 100%;
            height: 50vh;
          }
          
          div[style*="flex: 1"] {
            height: 50vh;
          }
        }
        
        @media (max-width: 480px) {
          div[style*="gridTemplateColumns: repeat(3, 1fr)"] {
            grid-template-columns: repeat(3, 1fr);
          }
          
          input, select {
            font-size: 16px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Vessels;