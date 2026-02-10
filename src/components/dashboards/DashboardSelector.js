import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DashboardSelector.css';

const DashboardSelector = ({ active }) => {
  const navigate = useNavigate();
  
  const dashboards = [
    { id: 'company', label: 'Company View', icon: 'fas fa-building', path: '/company' },
    { id: 'port', label: 'Port Authority', icon: 'fas fa-anchor', path: '/port-authority' },
    { id: 'insurer', label: 'Insurer View', icon: 'fas fa-shield-alt', path: '/insurer' },
  ];

  return (
    <div className="dashboard-selector">
      <div className="selector-header">
        <h2>Dashboard Views</h2>
        <p>Select a view based on your role and requirements</p>
      </div>
      <div className="dashboard-cards">
        {dashboards.map(dashboard => (
          <div
            key={dashboard.id}
            className={`dashboard-card ${active === dashboard.id ? 'active' : ''}`}
            onClick={() => navigate(dashboard.path)}
          >
            <div className="card-icon">
              <i className={dashboard.icon}></i>
            </div>
            <div className="card-content">
              <h3>{dashboard.label}</h3>
              <p>
                {dashboard.id === 'company' && 'Fleet management, operations, and performance metrics'}
                {dashboard.id === 'port' && 'Port operations, traffic, and safety monitoring'}
                {dashboard.id === 'insurer' && 'Risk assessment, incidents, and insurance analytics'}
              </p>
            </div>
            <div className="card-action">
              <i className="fas fa-arrow-right"></i>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardSelector;