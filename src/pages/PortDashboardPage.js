import React from 'react';
import { useParams } from 'react-router-dom';
import PortDashboard from '../components/ports/PortDashboard';
import AlertBell from '../components/notifications/AlertBell';
import './PortDashboardPage.css'; // Changed from '../styles/PortDashboard.css'

const PortDashboardPage = () => {
  const { portId } = useParams();

  return (
    <div className="port-dashboard-page">
      <div className="page-header">
        <div className="header-left">
          <h1 className="page-title">Maritime Port Operations Dashboard</h1>
          {portId && <p className="port-id">Port ID: {portId}</p>}
        </div>
        <div className="header-controls">
          <AlertBell />
          <button className="refresh-btn">🔄 Refresh Data</button>
        </div>
      </div>

      <div className="dashboard-container">
        <PortDashboard portId={portId} />
      </div>

      <div className="dashboard-footer">
        <div className="footer-info">
          <p>Data updates every 5 minutes. Last updated: {new Date().toLocaleTimeString()}</p>
          <p className="disclaimer">
            ⚠️ This is a demonstration system. Data shown is simulated for development purposes.
          </p>
        </div>
        <div className="footer-links">
          <a href="/vessels">View Vessels</a>
          <a href="/map">View Map</a>
          <a href="/">Dashboard Home</a>
        </div>
      </div>
    </div>
  );
};

export default PortDashboardPage;