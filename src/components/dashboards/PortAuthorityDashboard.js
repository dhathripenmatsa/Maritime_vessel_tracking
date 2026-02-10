import React from 'react';
import PortUtilizationChart from '../charts/PortUtilizationChart';
import VesselActivityChart from '../charts/VesselActivityChart';
import RouteDensityChart from '../charts/RouteDensityChart';
import './DashboardStyles.css';

const PortAuthorityDashboard = () => {
  const portStats = {
    totalPorts: 12,
    activeVessels: 156,
    dockOccupancy: 78,
    avgWaitTime: '4.2',
    clearedToday: 89,
    pendingClearance: 34,
    incidents: 2,
    compliance: 94
  };

  const portAlerts = [
    { 
      port: 'Singapore', 
      type: 'congestion', 
      level: 'high',
      message: 'Heavy traffic at main terminal',
      time: '1 hour ago'
    },
    { 
      port: 'Shanghai', 
      type: 'weather', 
      level: 'medium',
      message: 'Fog advisory in effect',
      time: '2 hours ago'
    },
    { 
      port: 'Rotterdam', 
      type: 'security', 
      level: 'medium',
      message: 'Enhanced security screening',
      time: '3 hours ago'
    },
    { 
      port: 'Dubai', 
      type: 'equipment', 
      level: 'low',
      message: 'Crane maintenance in progress',
      time: '4 hours ago'
    },
  ];

  const vesselArrivals = [
    { name: 'MV Ocean King', eta: '14:30', status: 'on_time', terminal: 'T1' },
    { name: 'MV Sea Explorer', eta: '15:45', status: 'delayed', terminal: 'T3' },
    { name: 'MV Global Carrier', eta: '16:20', status: 'on_time', terminal: 'T2' },
    { name: 'MV Pacific Star', eta: '17:10', status: 'early', terminal: 'T1' },
    { name: 'MV Atlantic Queen', eta: '18:30', status: 'on_time', terminal: 'T4' },
  ];

  const getAlertIcon = (type) => {
    switch(type) {
      case 'congestion': return 'fas fa-traffic-light';
      case 'weather': return 'fas fa-cloud-showers-heavy';
      case 'security': return 'fas fa-shield-alt';
      case 'equipment': return 'fas fa-cogs';
      default: return 'fas fa-exclamation-circle';
    }
  };

  const getAlertColor = (level) => {
    switch(level) {
      case 'high': return '#e74c3c';
      case 'medium': return '#f39c12';
      case 'low': return '#3498db';
      default: return '#7f8c8d';
    }
  };

  return (
    <div className="dashboard port-dashboard">
      <div className="dashboard-header">
        <h1>Port Authority Dashboard</h1>
        <div className="date-range">
          <span>Today • {new Date().toLocaleDateString()}</span>
          <i className="fas fa-calendar-alt"></i>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">
            <i className="fas fa-anchor"></i>
          </div>
          <div className="stat-content">
            <h3>Active Vessels</h3>
            <div className="stat-value">{portStats.activeVessels}</div>
            <div className="stat-change positive">+12 today</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">
            <i className="fas fa-dock"></i>
          </div>
          <div className="stat-content">
            <h3>Dock Occupancy</h3>
            <div className="stat-value">{portStats.dockOccupancy}%</div>
            <div className="stat-detail">
              <span>{portStats.clearedToday} cleared</span>
              <span>{portStats.pendingClearance} pending</span>
            </div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-content">
            <h3>Avg Wait Time</h3>
            <div className="stat-value">{portStats.avgWaitTime}</div>
            <div className="stat-unit">hours</div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="stat-content">
            <h3>Compliance Rate</h3>
            <div className="stat-value">{portStats.compliance}%</div>
            <div className="stat-detail">
              <span>{portStats.incidents} incidents</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts */}
      <div className="charts-grid">
        <div className="chart-section">
          <PortUtilizationChart type="radar" />
        </div>
        <div className="chart-section">
          <VesselActivityChart type="bar" />
        </div>
      </div>

      {/* Route Density */}
      <div className="chart-section full-width">
        <RouteDensityChart />
      </div>

      <div className="content-grid">
        {/* Active Alerts */}
        <div className="content-section">
          <h2>Active Port Alerts</h2>
          <div className="alerts-list compact">
            {portAlerts.map((alert, index) => (
              <div key={index} className="alert-item compact">
                <div 
                  className="alert-icon"
                  style={{ 
                    background: getAlertColor(alert.level) + '20',
                    color: getAlertColor(alert.level)
                  }}
                >
                  <i className={getAlertIcon(alert.type)}></i>
                </div>
                <div className="alert-content">
                  <div className="alert-header">
                    <h4>{alert.port} Port</h4>
                    <span className={`alert-level ${alert.level}`}>
                      {alert.level.toUpperCase()}
                    </span>
                  </div>
                  <p>{alert.message}</p>
                  <span className="alert-time">{alert.time}</span>
                </div>
                <button className="alert-action">View</button>
              </div>
            ))}
          </div>
        </div>

        {/* Vessel Arrivals */}
        <div className="content-section">
          <h2>Upcoming Arrivals</h2>
          <div className="arrivals-table">
            <table>
              <thead>
                <tr>
                  <th>Vessel</th>
                  <th>ETA</th>
                  <th>Status</th>
                  <th>Terminal</th>
                </tr>
              </thead>
              <tbody>
                {vesselArrivals.map((vessel, index) => (
                  <tr key={index}>
                    <td className="vessel-name">{vessel.name}</td>
                    <td>{vessel.eta}</td>
                    <td>
                      <span className={`status-badge status-${vessel.status}`}>
                        {vessel.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="terminal">{vessel.terminal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortAuthorityDashboard;