import React from 'react';
import VesselActivityChart from '../charts/VesselActivityChart';
import RiskMetricsChart from '../charts/RiskMetricsChart';
import './DashboardStyles.css';

const CompanyDashboard = () => {
  // Mock company data
  const companyStats = {
    totalVessels: 45,
    activeVessels: 32,
    atPort: 8,
    inTransit: 24,
    totalDistance: '124,560',
    fuelConsumption: '2,450',
    co2Saved: '12.4'
  };

  const vesselStatus = [
    { status: 'On Schedule', count: 28, color: '#2ecc71' },
    { status: 'Delayed', count: 4, color: '#f39c12' },
    { status: 'Diverted', count: 2, color: '#e74c3c' },
    { status: 'Maintenance', count: 6, color: '#3498db' },
  ];

  return (
    <div className="dashboard company-dashboard">
      <div className="dashboard-header">
        <h1>Company Dashboard</h1>
        <div className="date-range">
          <span>Last 7 days</span>
          <i className="fas fa-calendar-alt"></i>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">
            <i className="fas fa-ship"></i>
          </div>
          <div className="stat-content">
            <h3>Total Vessels</h3>
            <div className="stat-value">{companyStats.totalVessels}</div>
            <div className="stat-change positive">+2 this month</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">
            <i className="fas fa-play-circle"></i>
          </div>
          <div className="stat-content">
            <h3>Active Vessels</h3>
            <div className="stat-value">{companyStats.activeVessels}</div>
            <div className="stat-detail">
              <span>{companyStats.atPort} at port</span>
              <span>{companyStats.inTransit} in transit</span>
            </div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            <i className="fas fa-road"></i>
          </div>
          <div className="stat-content">
            <h3>Total Distance</h3>
            <div className="stat-value">{companyStats.totalDistance}</div>
            <div className="stat-unit">nautical miles</div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">
            <i className="fas fa-gas-pump"></i>
          </div>
          <div className="stat-content">
            <h3>Fuel Consumption</h3>
            <div className="stat-value">{companyStats.fuelConsumption}</div>
            <div className="stat-unit">tons</div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        <div className="chart-section">
          <VesselActivityChart type="area" />
        </div>
        <div className="chart-section">
          <RiskMetricsChart />
        </div>
      </div>

      {/* Vessel Status */}
      <div className="status-section">
        <h2>Vessel Status Overview</h2>
        <div className="status-grid">
          {vesselStatus.map((item, index) => (
            <div key={index} className="status-item">
              <div 
                className="status-color" 
                style={{ backgroundColor: item.color }}
              ></div>
              <div className="status-info">
                <span className="status-name">{item.status}</span>
                <span className="status-count">{item.count} vessels</span>
              </div>
              <div className="status-percentage">
                {Math.round((item.count / companyStats.totalVessels) * 100)}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="alerts-section">
        <h2>Recent Alerts</h2>
        <div className="alerts-list">
          {[1, 2, 3].map(i => (
            <div key={i} className="alert-item">
              <div className="alert-icon warning">
                <i className="fas fa-exclamation-triangle"></i>
              </div>
              <div className="alert-content">
                <h4>Vessel MV-{i} delayed due to weather</h4>
                <p>Estimated delay: {i * 4} hours • Route: Shanghai to Singapore</p>
                <span className="alert-time">2 hours ago</span>
              </div>
              <button className="alert-action">View Details</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;