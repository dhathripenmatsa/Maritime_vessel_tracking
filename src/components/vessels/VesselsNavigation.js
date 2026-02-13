// src/components/vessels/VesselsNavigation.js
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './VesselsNavigation.css';

const VesselsNavigation = () => {
  const location = useLocation();
  
  const vesselSubNavItems = [
    { path: '/vessels', label: 'All Vessels', exact: true },
    { path: '/vessels/details', label: 'Vessel Details' },
    { path: '/vessels/company-view', label: 'Company View' },
    { path: '/vessels/insurer-view', label: 'Insurer View' },
    { path: '/vessels/port-authority-view', label: 'Port Authority' },
    { path: '/vessels/tracking', label: 'Live Tracking' },
  ];

  return (
    <div className="vessels-sub-navigation">
      <div className="vessels-sub-nav-container">
        <div className="vessels-sub-nav-header">
          <h3>
            <i className="fas fa-ship"></i>
            Vessels Management
          </h3>
          <span className="vessels-sub-nav-description">
            Monitor and manage maritime vessels
          </span>
        </div>
        
        <div className="vessels-sub-nav-links">
          {vesselSubNavItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `vessels-sub-nav-link ${
                  isActive || 
                  (item.exact && location.pathname === item.path) ||
                  (!item.exact && location.pathname.startsWith(item.path))
                    ? 'active' : ''
                }`
              }
              end={item.exact}
            >
              <span>{item.label}</span>
              {item.path === '/vessels/tracking' && (
                <span className="live-badge">LIVE</span>
              )}
            </NavLink>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VesselsNavigation;