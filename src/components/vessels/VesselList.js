import React from "react";

const VesselCard = ({ vessel, onClick, isSelected, getStatusColor }) => {
  // Ensure vessel object exists
  if (!vessel) return null;
  
  const statusColor = getStatusColor ? getStatusColor(vessel.status || 'Unknown') : '#757575';
  
  return (
    <div style={{
      cursor: "pointer",
      width: "100%"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "12px"
      }}>
        <div>
          <h4 style={{
            margin: "0 0 5px 0",
            fontSize: "16px",
            fontWeight: "600",
            color: isSelected ? "#29B6F6" : "#FFFFFF",
            display: "flex",
            alignItems: "center",
            gap: "8px"
          }}>
            <span style={{
              width: "24px",
              height: "24px",
              background: statusColor,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              boxShadow: `0 0 10px ${statusColor}40`
            }}>
              🚢
            </span>
            {vessel.name || "Unknown Vessel"}
          </h4>
          <p style={{
            margin: "0",
            fontSize: "13px",
            color: isSelected ? "#BBDEFB" : "#B0BEC5"
          }}>
            IMO: {vessel.imo || vessel.mmsi || "N/A"}
          </p>
        </div>
        
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "4px"
        }}>
          <span style={{
            padding: "4px 10px",
            background: statusColor,
            color: "white",
            borderRadius: "20px",
            fontSize: "11px",
            fontWeight: "600",
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            minWidth: "80px",
            textAlign: "center"
          }}>
            {vessel.status || "Unknown"}
          </span>
          <span style={{
            fontSize: "12px",
            color: isSelected ? "#BBDEFB" : "#B0BEC5"
          }}>
            {vessel.speed || 0} knots
          </span>
        </div>
      </div>
      
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "15px"
      }}>
        <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap"
          }}>
            <span style={{
              fontSize: "14px",
              color: isSelected ? "#BBDEFB" : "#B0BEC5"
            }}>
              📍 {vessel.type || "Cargo"}
            </span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>•</span>
            <span style={{
              fontSize: "14px",
              color: isSelected ? "#BBDEFB" : "#B0BEC5"
            }}>
              🏴‍☠️ {vessel.flag || "Unknown"}
            </span>
          </div>
          {vessel.destination && (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "13px",
              color: isSelected ? "#BBDEFB" : "#B0BEC5"
            }}>
              <span>🎯</span>
              <span>To: {vessel.destination}</span>
            </div>
          )}
        </div>
      </div>
      
      {/* PROGRESS BAR FOR ETA/STATUS */}
      <div style={{
        width: "100%",
        background: "rgba(255,255,255,0.05)",
        borderRadius: "10px",
        height: "6px",
        overflow: "hidden",
        marginTop: "15px"
      }}>
        <div style={{
          width: (vessel.status === 'Underway' ? '75%' : 
                 vessel.status === 'Moored' ? '100%' : 
                 vessel.status === 'Anchored' ? '40%' : '20%'),
          height: "100%",
          background: `linear-gradient(90deg, ${statusColor}, ${statusColor}80)`,
          borderRadius: "10px",
          transition: "width 1s ease"
        }} />
      </div>
      
      {/* DETAILS ROW */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginTop: "12px",
        fontSize: "12px",
        color: isSelected ? "#BBDEFB" : "#B0BEC5"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>📏</span>
          <span>{vessel.length || 150}m</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>⚓</span>
          <span>{vessel.draught || 8.5}m</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span>⏱️</span>
          <span>ETA: {vessel.eta || "N/A"}</span>
        </div>
      </div>
    </div>
  );
};

// Add default props
VesselCard.defaultProps = {
  vessel: {},
  isSelected: false,
  onClick: () => {},
};

export default VesselCard;