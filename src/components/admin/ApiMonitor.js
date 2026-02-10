import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import './AdminStyles.css';

const ApiMonitor = () => {
  const [apiStatus, setApiStatus] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApiData();
    const interval = setInterval(fetchApiData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const fetchApiData = async () => {
    try {
      const [status, metricsData] = await Promise.all([
        adminService.getApiStatus(),
        adminService.getApiMetrics('24h')
      ]);
      setApiStatus(status);
      setMetrics(metricsData);
    } catch (error) {
      console.error('Failed to fetch API data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (statusCode) => {
    if (statusCode >= 200 && statusCode < 300) return 'success';
    if (statusCode >= 400 && statusCode < 500) return 'warning';
    if (statusCode >= 500) return 'danger';
    return 'info';
  };

  const getResponseTimeColor = (ms) => {
    if (ms < 100) return 'success';
    if (ms < 500) return 'warning';
    return 'danger';
  };

  return (
    <div className="api-monitor">
      <div className="monitor-header">
        <h3>API Monitoring</h3>
        <div className="monitor-actions">
          <button 
            onClick={fetchApiData}
            className="refresh-btn"
            disabled={loading}
          >
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
          <select className="time-range-select">
            <option>24h</option>
            <option>7d</option>
            <option>30d</option>
          </select>
        </div>
      </div>

      {metrics && (
        <div className="metrics-summary">
          <div className="metric-card">
            <div className="metric-label">Total Requests</div>
            <div className="metric-value">{metrics.total_requests?.toLocaleString()}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Avg Response Time</div>
            <div className="metric-value">{metrics.avg_response_time?.toFixed(2)}ms</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Success Rate</div>
            <div className="metric-value">{metrics.success_rate?.toFixed(1)}%</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Active Connections</div>
            <div className="metric-value">{metrics.active_connections}</div>
          </div>
        </div>
      )}

      <div className="api-endpoints">
        <h4>API Endpoints Status</h4>
        <div className="endpoints-table">
          <table>
            <thead>
              <tr>
                <th>Endpoint</th>
                <th>Method</th>
                <th>Last Status</th>
                <th>Response Time</th>
                <th>Last Checked</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {apiStatus.map((endpoint, index) => (
                <tr key={index}>
                  <td className="endpoint-path">{endpoint.path}</td>
                  <td>
                    <span className={`method-badge method-${endpoint.method.toLowerCase()}`}>
                      {endpoint.method}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge status-${getStatusColor(endpoint.status_code)}`}>
                      {endpoint.status_code}
                    </span>
                  </td>
                  <td>
                    <span className={`response-time ${getResponseTimeColor(endpoint.response_time)}`}>
                      {endpoint.response_time}ms
                    </span>
                  </td>
                  <td className="last-checked">
                    {new Date(endpoint.last_checked).toLocaleTimeString()}
                  </td>
                  <td>
                    <button className="action-btn">
                      <i className="fas fa-redo"></i>
                    </button>
                    <button className="action-btn">
                      <i className="fas fa-chart-line"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
          <p>Loading API data...</p>
        </div>
      )}
    </div>
  );
};

export default ApiMonitor;