import React, { useState } from "react";

const VesselCard = ({ vessel, onClick, isSelected, getStatusColor }) => {
  const [subscribed, setSubscribed] = useState(
    JSON.parse(localStorage.getItem("subs") || "[]").includes(vessel.id)
  );

  const toggleSubscribe = (e) => {
    e.stopPropagation(); // Prevent triggering the card click
    let subs = JSON.parse(localStorage.getItem("subs") || "[]");
    subs = subscribed
      ? subs.filter(id => id !== vessel.id)
      : [...subs, vessel.id];
    localStorage.setItem("subs", JSON.stringify(subs));
    setSubscribed(!subscribed);
    
    // Add a small animation effect
    const button = e.currentTarget;
    button.style.transform = "scale(0.95)";
    setTimeout(() => {
      button.style.transform = "scale(1)";
    }, 150);
    
    // Dispatch event for dashboard to update
    window.dispatchEvent(new Event('subscriptionChange'));
  };

  // Default status color function if not provided
  const statusColor = getStatusColor ? getStatusColor(vessel.status) : 
    (() => {
      switch(vessel.status) {
        case 'Underway': return '#4CAF50';
        case 'Moored': return '#2196F3';
        case 'Anchored': return '#FF9800';
        case 'Drifting': return '#9C27B0';
        default: return '#757575';
      }
    })();

  return (
    <div onClick={onClick} style={{ 
      cursor: "pointer",
      width: "100%",
      position: "relative"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "12px"
      }}>
        <div style={{ flex: 1 }}>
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
              boxShadow: `0 0 10px ${statusColor}40`,
              animation: subscribed ? "pulse 2s infinite" : "none"
            }}>
              {subscribed ? "⭐" : "🚢"}
            </span>
            {vessel.name}
          </h4>
          <p style={{
            margin: "0",
            fontSize: "13px",
            color: isSelected ? "#BBDEFB" : "#B0BEC5"
          }}>
            IMO: {vessel.imo || "N/A"} | MMSI: {vessel.mmsi || "N/A"}
          </p>
        </div>
        
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "8px"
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
            {vessel.status}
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
          gap: "8px",
          flex: 1
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap"
          }}>
            <span style={{
              fontSize: "14px",
              color: isSelected ? "#BBDEFB" : "#B0BEC5",
              display: "flex",
              alignItems: "center",
              gap: "5px"
            }}>
              <span style={{ fontSize: "16px" }}>📍</span>
              {vessel.type}
            </span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>•</span>
            <span style={{
              fontSize: "14px",
              color: isSelected ? "#BBDEFB" : "#B0BEC5",
              display: "flex",
              alignItems: "center",
              gap: "5px"
            }}>
              <span style={{ fontSize: "16px" }}>🏴‍☠️</span>
              {vessel.flag}
            </span>
          </div>
          
          {vessel.destination && (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "13px",
              color: isSelected ? "#BBDEFB" : "#B0BEC5",
              background: "rgba(255,255,255,0.05)",
              padding: "6px 10px",
              borderRadius: "6px",
              width: "fit-content"
            }}>
              <span style={{ fontSize: "14px" }}>🎯</span>
              <span>Destination: <strong>{vessel.destination}</strong></span>
            </div>
          )}
        </div>
      </div>
      
      {/* SUBSCRIBE BUTTON */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "15px",
        paddingTop: "15px",
        borderTop: "1px solid rgba(255,255,255,0.1)"
      }}>
        <div style={{
          display: "flex",
          gap: "12px",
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
            <span>{vessel.eta || "ETA: N/A"}</span>
          </div>
        </div>
        
        <button
          onClick={toggleSubscribe}
          style={{
            padding: "8px 16px",
            background: subscribed 
              ? "linear-gradient(45deg, #FFD700, #FFA000)" 
              : "linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
            color: subscribed ? "#000" : "#FFFFFF",
            border: subscribed 
              ? "1px solid #FFA000" 
              : "1px solid rgba(255,255,255,0.2)",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "600",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "all 0.3s ease",
            minWidth: "120px",
            justifyContent: "center"
          }}
          onMouseEnter={(e) => {
            if (subscribed) {
              e.currentTarget.style.background = "linear-gradient(45deg, #FF6B6B, #FF5252)";
              e.currentTarget.style.color = "#FFFFFF";
            } else {
              e.currentTarget.style.background = "linear-gradient(45deg, rgba(41, 182, 246, 0.3), rgba(33, 150, 243, 0.2))";
              e.currentTarget.style.borderColor = "#29B6F6";
            }
          }}
          onMouseLeave={(e) => {
            if (subscribed) {
              e.currentTarget.style.background = "linear-gradient(45deg, #FFD700, #FFA000)";
              e.currentTarget.style.color = "#000";
            } else {
              e.currentTarget.style.background = "linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
            }
          }}
        >
          {subscribed ? (
            <>
              <span>⭐</span>
              Subscribed
            </>
          ) : (
            <>
              <span>🔔</span>
              Subscribe
            </>
          )}
        </button>
      </div>
      
      {/* PROGRESS BAR FOR STATUS */}
      <div style={{
        width: "100%",
        background: "rgba(255,255,255,0.05)",
        borderRadius: "10px",
        height: "4px",
        overflow: "hidden",
        marginTop: "12px"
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
      
      {/* SUBSCRIPTION INDICATOR BADGE */}
      {subscribed && (
        <div style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          width: "8px",
          height: "8px",
          background: "#FFD700",
          borderRadius: "50%",
          boxShadow: "0 0 10px #FFD700",
          animation: "pulse 1.5s infinite"
        }} />
      )}

      {/* CSS ANIMATIONS */}
      <style>{`
        @keyframes pulse {
          0% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
          100% { opacity: 0.6; transform: scale(1); }
        }
        
        /* Smooth transition for hover effects */
        button {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
      `}</style>
    </div>
  );
};

// Add default props for safety
VesselCard.defaultProps = {
  vessel: {
    id: 0,
    name: "Unknown Vessel",
    type: "Cargo",
    flag: "Unknown",
    status: "Unknown",
    imo: "N/A",
    mmsi: "N/A",
    speed: 0,
    destination: "",
    length: 150,
    draught: 8.5,
    eta: "N/A"
  },
  onClick: () => {},
  isSelected: false,
  getStatusColor: null
};

export default VesselCard;