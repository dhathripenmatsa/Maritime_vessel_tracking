import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [subscriptions, setSubscriptions] = useState([]);
  const [activeTab, setActiveTab] = useState("dashboard");

  const user = JSON.parse(localStorage.getItem("user")) || {
    email: "user@email.com",
    role: "OPERATOR"
  };

  // Load subscriptions from localStorage
  useEffect(() => {
    const loadSubscriptions = () => {
      const subs = JSON.parse(localStorage.getItem("subs") || "[]");
      // Sample vessel data - replace with your actual vessel data
      const vesselData = [
        { id: 1, name: "Maersk Singapore", type: "Container", flag: "Singapore", status: "Underway", speed: 18.5 },
        { id: 2, name: "Evergreen Ever", type: "Container", flag: "Panama", status: "Moored", speed: 0 },
        { id: 3, name: "MSC Diana", type: "Container", flag: "Liberia", status: "Underway", speed: 22.3 },
        { id: 4, name: "CMA CGM Argentina", type: "Container", flag: "France", status: "Anchored", speed: 0 },
        { id: 5, name: "Hapag-Lloyd Express", type: "Container", flag: "Germany", status: "Drifting", speed: 1.2 },
      ];
      
      const subscribedVessels = vesselData.filter(v => subs.includes(v.id));
      setSubscriptions(subscribedVessels);
    };

    loadSubscriptions();
    
    // Listen for subscription changes
    const handleStorageChange = () => {
      loadSubscriptions();
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const unsubscribeVessel = (vesselId) => {
    let subs = JSON.parse(localStorage.getItem("subs") || "[]");
    subs = subs.filter(id => id !== vesselId);
    localStorage.setItem("subs", JSON.stringify(subs));
    setSubscriptions(subscriptions.filter(v => v.id !== vesselId));
    
    // Trigger custom event for other components
    window.dispatchEvent(new Event('subscriptionChange'));
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Underway': return '#4CAF50';
      case 'Moored': return '#2196F3';
      case 'Anchored': return '#FF9800';
      case 'Drifting': return '#9C27B0';
      default: return '#757575';
    }
  };

  const subscribeToRandomVessel = () => {
    const vesselIds = [1, 2, 3, 4, 5];
    const randomVesselId = vesselIds[Math.floor(Math.random() * vesselIds.length)];
    
    let subs = JSON.parse(localStorage.getItem("subs") || "[]");
    if (!subs.includes(randomVesselId)) {
      subs = [...subs, randomVesselId];
      localStorage.setItem("subs", JSON.stringify(subs));
      
      // Reload subscriptions
      const vesselData = [
        { id: 1, name: "Maersk Singapore", type: "Container", flag: "Singapore", status: "Underway", speed: 18.5 },
        { id: 2, name: "Evergreen Ever", type: "Container", flag: "Panama", status: "Moored", speed: 0 },
        { id: 3, name: "MSC Diana", type: "Container", flag: "Liberia", status: "Underway", speed: 22.3 },
        { id: 4, name: "CMA CGM Argentina", type: "Container", flag: "France", status: "Anchored", speed: 0 },
        { id: 5, name: "Hapag-Lloyd Express", type: "Container", flag: "Germany", status: "Drifting", speed: 1.2 },
      ];
      
      const subscribedVessels = vesselData.filter(v => subs.includes(v.id));
      setSubscriptions(subscribedVessels);
      
      window.dispatchEvent(new Event('subscriptionChange'));
    }
  };

  return (
    <div style={{ padding: "30px", minHeight: "100vh", background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      
      {/* ===== TOP WELCOME CARD ===== */}
      <div
        style={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          padding: "30px",
          borderRadius: "16px",
          marginBottom: "30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          color: "white",
          transition: "transform 0.3s ease",
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
        onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
      >
        <div>
          <h2 style={{ margin: "0 0 10px 0", fontSize: "28px", fontWeight: "600" }}>
            Welcome back, <span style={{ color: "#FFD700" }}>{user.role}</span>!
          </h2>
          <p style={{ margin: "0", opacity: "0.9", fontSize: "16px" }}>
            <span style={{ fontWeight: "500" }}>Role:</span> {user.role} | 
            <span style={{ fontWeight: "500", marginLeft: "15px" }}>Email:</span> {user.email}
          </p>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/login");
          }}
          style={{
            padding: "12px 24px",
            background: "rgba(255,255,255,0.2)",
            color: "#ffffff",
            border: "2px solid rgba(255,255,255,0.3)",
            borderRadius: "50px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "600",
            backdropFilter: "blur(10px)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.3)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.2)"}
        >
          LOGOUT
        </button>
      </div>

      {/* ===== DASHBOARD TABS ===== */}
      <div style={{
        background: "white",
        padding: "15px",
        borderRadius: "16px",
        marginBottom: "30px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.08)",
        display: "flex",
        gap: "10px",
        flexWrap: "wrap"
      }}>
        <button
          onClick={() => setActiveTab("dashboard")}
          style={{
            padding: "12px 24px",
            background: activeTab === "dashboard" ? "linear-gradient(45deg, #1976d2, #21CBF3)" : "transparent",
            color: activeTab === "dashboard" ? "white" : "#666",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "600",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          📊 Dashboard
        </button>
        <button
          onClick={() => setActiveTab("subscriptions")}
          style={{
            padding: "12px 24px",
            background: activeTab === "subscriptions" ? "linear-gradient(45deg, #FF9800, #FFB74D)" : "transparent",
            color: activeTab === "subscriptions" ? "white" : "#666",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "600",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            position: "relative"
          }}
        >
          ⭐ Subscriptions
          {subscriptions.length > 0 && (
            <span style={{
              position: "absolute",
              top: "-8px",
              right: "-8px",
              background: "#FF5252",
              color: "white",
              borderRadius: "50%",
              width: "24px",
              height: "24px",
              fontSize: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "700"
            }}>
              {subscriptions.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab("alerts")}
          style={{
            padding: "12px 24px",
            background: activeTab === "alerts" ? "linear-gradient(45deg, #4CAF50, #81C784)" : "transparent",
            color: activeTab === "alerts" ? "white" : "#666",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "15px",
            fontWeight: "600",
            transition: "all 0.3s ease",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            position: "relative"
          }}
        >
          🔔 Alerts
          <span style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            background: "#FF9800",
            color: "white",
            borderRadius: "50%",
            width: "24px",
            height: "24px",
            fontSize: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: "700"
          }}>
            3
          </span>
        </button>
      </div>

      {/* ===== DASHBOARD TAB CONTENT ===== */}
      {activeTab === "dashboard" && (
        <>
          {/* ===== DASHBOARD TITLE ===== */}
          <div style={{
            background: "white",
            padding: "20px 25px",
            borderRadius: "16px",
            marginBottom: "30px",
            boxShadow: "0 5px 20px rgba(0,0,0,0.08)"
          }}>
            <h2 style={{
              margin: "0",
              fontSize: "26px",
              fontWeight: "700",
              background: "linear-gradient(45deg, #1976d2, #21CBF3)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block"
            }}>
              Maritime Platform Dashboard
            </h2>
            <p style={{ color: "#666", marginTop: "8px", fontSize: "15px" }}>
              Real-time monitoring and analytics for maritime operations
            </p>
          </div>

          {/* ===== FEATURE CARDS ===== */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "25px",
              marginBottom: "40px"
            }}
          >
            {[
              { title: "Live Vessel Tracking", desc: "Real-time tracking of vessels worldwide", status: "Active", color: "#4CAF50", icon: "🚢" },
              { title: "Port Analytics", desc: "Analyze port congestion and wait times", status: "Coming Soon", color: "#1976d2", icon: "📊" },
              { title: "Safety Overlays", desc: "Weather, piracy, and accident zones", status: "Coming Soon", color: "#FF9800", icon: "⚠️" },
              { title: "Historical Replay", desc: "Replay past voyages and audits", status: "Coming Soon", color: "#9C27B0", icon: "⏪" }
            ].map((feature, index) => (
              <div
                key={index}
                className="dashboard-card"
                style={{
                  background: "white",
                  padding: "25px",
                  borderRadius: "16px",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                  transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  borderLeft: `5px solid ${feature.color}`,
                  cursor: "pointer",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-10px)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(0,0,0,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)";
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                    <span style={{ fontSize: "28px", marginRight: "15px" }}>{feature.icon}</span>
                    <h3 style={{ margin: "0", fontSize: "20px", fontWeight: "600", color: "#333" }}>
                      {feature.title}
                    </h3>
                  </div>
                  <p style={{ color: "#666", marginBottom: "20px", lineHeight: "1.6", fontSize: "15px" }}>
                    {feature.desc}
                  </p>
                </div>
                <div style={{
                  padding: "8px 16px",
                  background: feature.status === "Active" ? "#E8F5E9" : "#E3F2FD",
                  borderRadius: "50px",
                  display: "inline-flex",
                  alignItems: "center",
                  width: "fit-content"
                }}>
                  <div style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: feature.status === "Active" ? "#4CAF50" : "#1976d2",
                    marginRight: "8px",
                    animation: feature.status === "Active" ? "pulse 2s infinite" : "none"
                  }} />
                  <span style={{
                    color: feature.status === "Active" ? "#2E7D32" : "#1565C0",
                    fontWeight: "600",
                    fontSize: "14px"
                  }}>
                    {feature.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* ===== QUICK ACTION BUTTONS ===== */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            marginBottom: "40px",
            flexWrap: "wrap"
          }}>
            <button
              onClick={() => navigate("/vessels")}
              style={{
                padding: "16px 32px",
                background: "linear-gradient(45deg, #1976d2, #21CBF3)",
                color: "#ffffff",
                border: "none",
                borderRadius: "50px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                boxShadow: "0 6px 20px rgba(25, 118, 210, 0.3)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "12px"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(25, 118, 210, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(25, 118, 210, 0.3)";
              }}
            >
              <span style={{ fontSize: "20px" }}>🗺️</span>
              Go to Vessel Search Map
            </button>
            
            <button
              onClick={subscribeToRandomVessel}
              style={{
                padding: "16px 32px",
                background: "linear-gradient(45deg, #FF9800, #FFB74D)",
                color: "white",
                border: "none",
                borderRadius: "50px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "600",
                boxShadow: "0 6px 20px rgba(255, 152, 0, 0.3)",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
                gap: "12px"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(255, 152, 0, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 6px 20px rgba(255, 152, 0, 0.3)";
              }}
            >
              <span style={{ fontSize: "20px" }}>⭐</span>
              Subscribe to Random Vessel
            </button>
          </div>

          {/* ===== LIVE MAP PLACEHOLDER ===== */}
          <div style={{
            background: "white",
            padding: "25px",
            borderRadius: "16px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
            marginBottom: "30px"
          }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px"
            }}>
              <h3 style={{
                margin: "0",
                fontSize: "22px",
                fontWeight: "600",
                color: "#333"
              }}>
                Live Vessel Map
              </h3>
              <span style={{
                padding: "6px 15px",
                background: "#FF5252",
                color: "white",
                borderRadius: "50px",
                fontSize: "14px",
                fontWeight: "600"
              }}>
                LIVE
              </span>
            </div>
            
            <div
              style={{
                height: "300px",
                background: "linear-gradient(45deg, #e0f7fa, #bbdefb)",
                borderRadius: "12px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                border: "2px dashed #90caf9",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <div style={{
                position: "absolute",
                width: "100%",
                height: "100%",
                background: "radial-gradient(circle at 20% 50%, rgba(33, 150, 243, 0.1) 0%, transparent 50%)"
              }} />
              <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                color: "#1976d2",
                fontSize: "18px",
                fontWeight: "600"
              }}>
                <span style={{ fontSize: "48px", marginBottom: "10px" }}>⚓</span>
                <p style={{ margin: "0" }}>Interactive Map Loading...</p>
                <p style={{ margin: "5px 0 0 0", fontSize: "14px", fontWeight: "normal", opacity: "0.7" }}>
                  Real-time vessel positions will appear here
                </p>
              </div>
              
              {/* Animated map dots */}
              <div style={{
                position: "absolute",
                width: "10px",
                height: "10px",
                background: "#4CAF50",
                borderRadius: "50%",
                top: "30%",
                left: "40%",
                animation: "pulse 2s infinite",
                boxShadow: "0 0 20px #4CAF50"
              }} />
              <div style={{
                position: "absolute",
                width: "8px",
                height: "8px",
                background: "#FF9800",
                borderRadius: "50%",
                top: "50%",
                left: "60%",
                animation: "pulse 2s infinite 0.5s",
                boxShadow: "0 0 15px #FF9800"
              }} />
              <div style={{
                position: "absolute",
                width: "8px",
                height: "8px",
                background: "#2196F3",
                borderRadius: "50%",
                top: "70%",
                left: "30%",
                animation: "pulse 2s infinite 1s",
                boxShadow: "0 0 15px #2196F3"
              }} />
            </div>
            
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "20px",
              fontSize: "14px",
              color: "#666"
            }}>
              <div>
                <span style={{ fontWeight: "600" }}>🟢 Active Vessels:</span> 1,247
              </div>
              <div>
                <span style={{ fontWeight: "600" }}>🟡 In Port:</span> 328
              </div>
              <div>
                <span style={{ fontWeight: "600" }}>🔴 Delayed:</span> 42
              </div>
            </div>
          </div>
        </>
      )}

      {/* ===== SUBSCRIPTIONS TAB CONTENT ===== */}
      {activeTab === "subscriptions" && (
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "30px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
          marginBottom: "30px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "30px",
            flexWrap: "wrap",
            gap: "20px"
          }}>
            <div>
              <h2 style={{
                margin: "0 0 10px 0",
                fontSize: "26px",
                fontWeight: "700",
                background: "linear-gradient(45deg, #FF9800, #FFB74D)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block"
              }}>
                ⭐ My Subscriptions
              </h2>
              <p style={{ color: "#666", fontSize: "15px" }}>
                Manage your vessel subscriptions and alerts. Subscriptions Active: {subscriptions.length}
              </p>
            </div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "#FFF3E0",
              padding: "15px 20px",
              borderRadius: "12px"
            }}>
              <span style={{ fontSize: "24px" }}>📊</span>
              <div>
                <div style={{ fontSize: "12px", color: "#666" }}>Subscriptions Active</div>
                <div style={{ fontSize: "28px", fontWeight: "700", color: "#FF9800" }}>
                  {subscriptions.length}
                </div>
              </div>
            </div>
          </div>

          {subscriptions.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "60px 30px",
              background: "#f8f9fa",
              borderRadius: "12px",
              border: "2px dashed #e0e0e0"
            }}>
              <div style={{ fontSize: "60px", marginBottom: "20px", opacity: "0.5" }}>
                ⭐
              </div>
              <h3 style={{
                fontSize: "22px",
                fontWeight: "600",
                margin: "0 0 15px 0",
                color: "#333"
              }}>
                No Subscriptions Yet
              </h3>
              <p style={{
                color: "#666",
                fontSize: "16px",
                marginBottom: "30px",
                maxWidth: "400px",
                marginLeft: "auto",
                marginRight: "auto"
              }}>
                You haven't subscribed to any vessels yet. Go to the vessel map to start tracking!
              </p>
              <div style={{ display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  onClick={() => navigate("/vessels")}
                  style={{
                    padding: "14px 28px",
                    background: "linear-gradient(45deg, #1976d2, #2196F3)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    fontSize: "15px",
                    fontWeight: "600",
                    boxShadow: "0 6px 20px rgba(33, 150, 243, 0.3)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(33, 150, 243, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 6px 20px rgba(33, 150, 243, 0.3)";
                  }}
                >
                  🗺️ Browse Vessels
                </button>
                <button
                  onClick={subscribeToRandomVessel}
                  style={{
                    padding: "14px 28px",
                    background: "linear-gradient(45deg, #FF9800, #FFB74D)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    cursor: "pointer",
                    fontSize: "15px",
                    fontWeight: "600",
                    boxShadow: "0 6px 20px rgba(255, 152, 0, 0.3)",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "0 10px 25px rgba(255, 152, 0, 0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 6px 20px rgba(255, 152, 0, 0.3)";
                  }}
                >
                  ⭐ Subscribe to Random Vessel
                </button>
              </div>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "25px"
            }}>
              {subscriptions.map(vessel => (
                <div
                  key={vessel.id}
                  style={{
                    background: "white",
                    borderRadius: "12px",
                    padding: "20px",
                    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
                    borderLeft: `4px solid ${getStatusColor(vessel.status)}`,
                    position: "relative",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-5px)";
                    e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.08)";
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "15px"
                  }}>
                    <div>
                      <h4 style={{
                        margin: "0 0 5px 0",
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "#333",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px"
                      }}>
                        <span style={{
                          width: "32px",
                          height: "32px",
                          background: `linear-gradient(135deg, ${getStatusColor(vessel.status)}, ${getStatusColor(vessel.status)}80)`,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: "16px",
                          color: "white"
                        }}>
                          🚢
                        </span>
                        {vessel.name}
                      </h4>
                      <p style={{ margin: "0", fontSize: "14px", color: "#666" }}>
                        {vessel.type} • {vessel.flag}
                      </p>
                    </div>
                    <button
                      onClick={() => unsubscribeVessel(vessel.id)}
                      style={{
                        background: "#FFEBEE",
                        color: "#FF5252",
                        border: "none",
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        cursor: "pointer",
                        fontSize: "20px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.3s ease"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#FF5252";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#FFEBEE";
                        e.currentTarget.style.color = "#FF5252";
                      }}
                    >
                      ×
                    </button>
                  </div>

                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "15px"
                  }}>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "15px"
                    }}>
                      <span style={{
                        padding: "4px 12px",
                        background: getStatusColor(vessel.status),
                        color: "white",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "600"
                      }}>
                        {vessel.status}
                      </span>
                      <span style={{ fontSize: "14px", color: "#666" }}>
                        {vessel.speed} knots
                      </span>
                    </div>
                    <span style={{
                      fontSize: "12px",
                      color: "#666",
                      background: "#F5F5F5",
                      padding: "4px 10px",
                      borderRadius: "4px"
                    }}>
                      Subscribed
                    </span>
                  </div>

                  <div style={{
                    display: "flex",
                    gap: "15px",
                    marginTop: "20px"
                  }}>
                    <button
                      onClick={() => navigate(`/vessels/${vessel.id}`)}
                      style={{
                        flex: 1,
                        padding: "10px",
                        background: "#E3F2FD",
                        color: "#1976d2",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: "600",
                        transition: "all 0.3s ease",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#1976d2";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#E3F2FD";
                        e.currentTarget.style.color = "#1976d2";
                      }}
                    >
                      📋 View Details
                    </button>
                    <button
                      onClick={() => navigate("/vessels")}
                      style={{
                        flex: 1,
                        padding: "10px",
                        background: "#E8F5E9",
                        color: "#4CAF50",
                        border: "none",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: "600",
                        transition: "all 0.3s ease",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#4CAF50";
                        e.currentTarget.style.color = "white";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "#E8F5E9";
                        e.currentTarget.style.color = "#4CAF50";
                      }}
                    >
                      🗺️ View on Map
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ===== ALERTS TAB CONTENT ===== */}
      {activeTab === "alerts" && (
        <div style={{
          background: "white",
          borderRadius: "16px",
          padding: "30px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
          marginBottom: "30px"
        }}>
          <div style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "30px",
            flexWrap: "wrap",
            gap: "20px"
          }}>
            <div>
              <h2 style={{
                margin: "0 0 10px 0",
                fontSize: "26px",
                fontWeight: "700",
                background: "linear-gradient(45deg, #4CAF50, #81C784)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block"
              }}>
                🔔 Vessel Alerts
              </h2>
              <p style={{ color: "#666", fontSize: "15px" }}>
                Recent notifications from your subscribed vessels
              </p>
            </div>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "15px",
              background: "#E8F5E9",
              padding: "15px 20px",
              borderRadius: "12px"
            }}>
              <span style={{ fontSize: "24px" }}>🔔</span>
              <div>
                <div style={{ fontSize: "12px", color: "#666" }}>Active Alerts</div>
                <div style={{ fontSize: "28px", fontWeight: "700", color: "#4CAF50" }}>
                  3
                </div>
              </div>
            </div>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px"
          }}>
            {[
              { id: 1, vessel: "Maersk Singapore", type: "status_change", message: "Changed status from Moored to Underway", time: "10 minutes ago", priority: "high" },
              { id: 2, vessel: "Evergreen Ever", type: "eta_update", message: "ETA updated to 14:30 UTC", time: "2 hours ago", priority: "medium" },
              { id: 3, vessel: "MSC Diana", type: "speed_alert", message: "Speed reduced below 5 knots", time: "5 hours ago", priority: "low" },
            ].map(alert => (
              <div
                key={alert.id}
                style={{
                  background: alert.priority === "high" ? "#FFEBEE" : 
                             alert.priority === "medium" ? "#FFF3E0" : "#F5F5F5",
                  padding: "20px",
                  borderRadius: "12px",
                  borderLeft: `4px solid ${
                    alert.priority === "high" ? "#FF5252" : 
                    alert.priority === "medium" ? "#FF9800" : "#9E9E9E"
                  }`,
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(5px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div style={{
                  width: "50px",
                  height: "50px",
                  background: "white",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "24px",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                }}>
                  {alert.type === "status_change" ? "🔄" : 
                   alert.type === "eta_update" ? "⏱️" : "📡"}
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{
                    margin: "0 0 5px 0",
                    fontSize: "16px",
                    fontWeight: "600",
                    color: "#333"
                  }}>
                    {alert.vessel}
                  </h4>
                  <p style={{
                    margin: "0 0 8px 0",
                    fontSize: "14px",
                    color: "#666"
                  }}>
                    {alert.message}
                  </p>
                  <span style={{
                    fontSize: "12px",
                    color: "#999"
                  }}>
                    {alert.time}
                  </span>
                </div>
                <button
                  style={{
                    background: "white",
                    color: "#666",
                    border: "1px solid #e0e0e0",
                    padding: "8px 16px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "13px",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#1976d2";
                    e.currentTarget.style.color = "white";
                    e.currentTarget.style.borderColor = "#1976d2";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "white";
                    e.currentTarget.style.color = "#666";
                    e.currentTarget.style.borderColor = "#e0e0e0";
                  }}
                >
                  Dismiss
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add CSS animations */}
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.7; }
          100% { transform: scale(1); opacity: 1; }
        }
        
        @media (max-width: 768px) {
          .dashboard-card {
            margin-bottom: 15px;
          }
          button {
            width: 100%;
            justify-content: center;
          }
        }
        
        @media (max-width: 480px) {
          div[style*="padding: 30px"] {
            padding: 15px;
          }
          .dashboard-card {
            padding: 20px;
          }
          div[style*="gridTemplateColumns: repeat(auto-fill, minmax(350px, 1fr))"] {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;