import React, { useState } from 'react';
import ApiMonitor from './ApiMonitor';
import LogsViewer from './LogsViewer';
import ExportPanel from './ExportPanel';
import './AdminStyles.css';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('api');
  const [systemInfo, setSystemInfo] = useState({
    version: '1.4.2',
    uptime: '15 days, 4 hours',
    memory: '2.4 GB / 8 GB',
    cpu: '24%',
    database: 'Healthy',
    lastBackup: '2024-01-14 02:00'
  });

  const tabs = [
    { id: 'api', label: 'API Monitoring', icon: 'fas fa-chart-line' },
    { id: 'logs', label: 'Logs Viewer', icon: 'fas fa-clipboard-list' },
    { id: 'export', label: 'Data Export', icon: 'fas fa-download' },
    { id: 'users', label: 'User Management', icon: 'fas fa-users' },
    { id: 'settings', label: 'System Settings', icon: 'fas fa-cog' },
  ];

  const handleSystemAction = (action) => {
    switch(action) {
      case 'clear_cache':
        if (window.confirm('Clear all cache? This may temporarily affect performance.')) {
          // Implement cache clearing
          alert('Cache cleared successfully');
        }
        break;
      case 'restart':
        if (window.confirm('Restart system services? This may cause temporary downtime.')) {
          // Implement restart
          alert('Services restarting...');
        }
        break;
      case 'backup':
        // Implement backup
        alert('Backup initiated. You will be notified when complete.');
        break;
    }
  };

  return (
    <div className="admin-panel">
      <div className="panel-header">
        <div className="header-content">
          <h1>System Administration</h1>
          <p>Monitor, manage, and configure system settings</p>
        </div>
        <div className="system-status">
          <div className="status-item">
            <span className="status-label">System Status:</span>
            <span className="status-value healthy">Healthy</span>
          </div>
          <div className="status-item">
            <span className="status-label">Uptime:</span>
            <span className="status-value">{systemInfo.uptime}</span>
          </div>
        </div>
      </div>

      {/* System Overview */}
      <div className="system-overview">
        <h3>System Overview</h3>
        <div className="overview-grid">
          <div className="overview-card">
            <div className="card-header">
              <i className="fas fa-server"></i>
              <span>System Health</span>
            </div>
            <div className="card-body">
              <div className="health-metrics">
                <div className="metric">
                  <span className="label">CPU Usage</span>
                  <div className="value-bar">
                    <div 
                      className="bar-fill" 
                      style={{ width: `${parseInt(systemInfo.cpu)}%` }}
                    ></div>
                    <span className="bar-value">{systemInfo.cpu}</span>
                  </div>
                </div>
                <div className="metric">
                  <span className="label">Memory</span>
                  <div className="value-bar">
                    <div 
                      className="bar-fill memory" 
                      style={{ width: '30%' }} // 2.4/8 = 30%
                    ></div>
                    <span className="bar-value">{systemInfo.memory}</span>
                  </div>
                </div>
                <div className="metric">
                  <span className="label">Database</span>
                  <span className="status healthy">{systemInfo.database}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="overview-card">
            <div className="card-header">
              <i className="fas fa-history"></i>
              <span>Recent Activity</span>
            </div>
            <div className="card-body">
              <div className="activity-list">
                <div className="activity-item">
                  <i className="fas fa-user-check success"></i>
                  <div className="activity-content">
                    <span>User login: admin</span>
                    <small>2 minutes ago</small>
                  </div>
                </div>
                <div className="activity-item">
                  <i className="fas fa-database info"></i>
                  <div className="activity-content">
                    <span>Database backup completed</span>
                    <small>{systemInfo.lastBackup}</small>
                  </div>
                </div>
                <div className="activity-item">
                  <i className="fas fa-exclamation-triangle warning"></i>
                  <div className="activity-content">
                    <span>API rate limit warning</span>
                    <small>1 hour ago</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="overview-card">
            <div className="card-header">
              <i className="fas fa-tools"></i>
              <span>Quick Actions</span>
            </div>
            <div className="card-body">
              <div className="quick-actions">
                <button 
                  onClick={() => handleSystemAction('clear_cache')}
                  className="action-btn primary"
                >
                  <i className="fas fa-broom"></i>
                  Clear Cache
                </button>
                <button 
                  onClick={() => handleSystemAction('backup')}
                  className="action-btn secondary"
                >
                  <i className="fas fa-save"></i>
                  Backup Now
                </button>
                <button 
                  onClick={() => handleSystemAction('restart')}
                  className="action-btn warning"
                >
                  <i className="fas fa-redo"></i>
                  Restart Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <div className="main-content">
        <div className="content-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={tab.icon}></i>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          {activeTab === 'api' && <ApiMonitor />}
          {activeTab === 'logs' && <LogsViewer />}
          {activeTab === 'export' && <ExportPanel />}
          {activeTab === 'users' && (
            <div className="placeholder-content">
              <i className="fas fa-users"></i>
              <h3>User Management</h3>
              <p>Manage user accounts, permissions, and roles</p>
            </div>
          )}
          {activeTab === 'settings' && (
            <div className="placeholder-content">
              <i className="fas fa-cog"></i>
              <h3>System Settings</h3>
              <p>Configure system preferences and options</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;