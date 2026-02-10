// src/pages/CompanyView.js
import React from 'react';

const CompanyView = () => {
  const handleViewReports = () => {
    alert('📊 Viewing Company Reports\n\nAvailable reports:\n• Fleet performance\n• Operational costs\n• Compliance status\n• Risk assessment\n• Revenue analysis');
  };

  const handleManageFleet = () => {
    alert('🚢 Managing Company Fleet\n\nAvailable actions:\n• Add/remove vessels\n• Assign captains\n• Schedule maintenance\n• Update insurance\n• Review contracts');
  };

  return (
    <div className="card">
      <h1><i className="fas fa-building"></i> Company View</h1>
      <p>Company vessel management and analytics</p>
      
      <div style={{ marginTop: '30px' }}>
        <h3>Company Dashboard</h3>
        <p>Manage your fleet, analyze performance, and generate reports.</p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
          <div className="stat-card">
            <h4>Total Vessels</h4>
            <p className="stat-number">12</p>
            <p className="stat-label">In fleet</p>
          </div>
          <div className="stat-card">
            <h4>Active Vessels</h4>
            <p className="stat-number">8</p>
            <p className="stat-label">Currently operating</p>
          </div>
          <div className="stat-card">
            <h4>Monthly Revenue</h4>
            <p className="stat-number">$2.5M</p>
            <p className="stat-label">Estimated</p>
          </div>
          <div className="stat-card">
            <h4>Compliance</h4>
            <p className="stat-number">95%</p>
            <p className="stat-label">Status</p>
          </div>
        </div>
        
        <div style={{ marginTop: '30px' }}>
          <h3>Quick Actions</h3>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={handleManageFleet}>
              <i className="fas fa-ship"></i> Manage Fleet
            </button>
            <button className="btn btn-outline" onClick={handleViewReports}>
              <i className="fas fa-chart-bar"></i> View Reports
            </button>
            <button className="btn btn-outline">
              <i className="fas fa-file-invoice"></i> Generate Invoice
            </button>
            <button className="btn btn-outline">
              <i className="fas fa-cog"></i> Company Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyView;