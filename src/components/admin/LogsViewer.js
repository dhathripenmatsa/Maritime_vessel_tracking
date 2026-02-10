import React, { useState, useEffect } from 'react';
import adminService from '../../services/adminService';
import LoadingSpinner from '../ui/LoadingSpinner';
import './AdminStyles.css';

const LogsViewer = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    level: 'all',
    search: '',
    page: 1,
    limit: 50
  });
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchLogs();
  }, [filters.page, filters.level]);

  const fetchLogs = async () => {
    setLoading(true);
    try {
      const data = await adminService.getLogs(
        filters.page,
        filters.limit,
        { level: filters.level === 'all' ? null : filters.level }
      );
      setLogs(data.logs || []);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchLogs();
  };

  const handleClearLogs = async () => {
    if (window.confirm('Are you sure you want to clear logs older than 30 days?')) {
      try {
        await adminService.clearLogs(30);
        fetchLogs();
        alert('Logs cleared successfully');
      } catch (error) {
        console.error('Failed to clear logs:', error);
        alert('Failed to clear logs');
      }
    }
  };

  const getLevelColor = (level) => {
    switch(level.toLowerCase()) {
      case 'error': return '#e74c3c';
      case 'warning': return '#f39c12';
      case 'info': return '#3498db';
      case 'debug': return '#2ecc71';
      default: return '#7f8c8d';
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const truncateMessage = (message, length = 100) => {
    if (message.length <= length) return message;
    return message.substring(0, length) + '...';
  };

  return (
    <div className="logs-viewer">
      <div className="viewer-header">
        <h3>System Logs Viewer</h3>
        <div className="viewer-actions">
          <button 
            onClick={fetchLogs}
            className="action-btn"
            disabled={loading}
          >
            <i className="fas fa-sync-alt"></i> Refresh
          </button>
          <button 
            onClick={handleClearLogs}
            className="action-btn danger"
          >
            <i className="fas fa-trash-alt"></i> Clear Old Logs
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="logs-filters">
        <form onSubmit={handleSearch} className="search-form">
          <div className="search-input">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search logs..."
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>
          <select
            value={filters.level}
            onChange={(e) => setFilters({...filters, level: e.target.value, page: 1})}
            className="level-select"
          >
            <option value="all">All Levels</option>
            <option value="debug">Debug</option>
            <option value="info">Info</option>
            <option value="warning">Warning</option>
            <option value="error">Error</option>
          </select>
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>
      </div>

      {/* Logs Table */}
      <div className="logs-table-container">
        {loading ? (
          <div className="loading-container">
            <LoadingSpinner size="medium" text="Loading logs..." />
          </div>
        ) : logs.length === 0 ? (
          <div className="empty-state">
            <i className="fas fa-clipboard-list"></i>
            <p>No logs found</p>
          </div>
        ) : (
          <>
            <div className="table-wrapper">
              <table className="logs-table">
                <thead>
                  <tr>
                    <th width="100">Timestamp</th>
                    <th width="80">Level</th>
                    <th width="120">Source</th>
                    <th>Message</th>
                    <th width="100">User</th>
                    <th width="80">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log, index) => (
                    <tr key={index} className={`log-row level-${log.level}`}>
                      <td className="timestamp">
                        {formatTimestamp(log.timestamp)}
                      </td>
                      <td>
                        <span 
                          className="level-badge"
                          style={{ backgroundColor: getLevelColor(log.level) }}
                        >
                          {log.level}
                        </span>
                      </td>
                      <td className="source">
                        {log.source || 'System'}
                      </td>
                      <td className="message">
                        <div className="message-content">
                          {truncateMessage(log.message, 150)}
                          {log.details && (
                            <button 
                              className="details-btn"
                              onClick={() => console.log('Show details:', log.details)}
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                          )}
                        </div>
                        {log.errorCode && (
                          <div className="error-code">
                            Code: {log.errorCode}
                          </div>
                        )}
                      </td>
                      <td className="user">
                        {log.userId || 'System'}
                      </td>
                      <td className="actions">
                        <button className="icon-btn" title="View Details">
                          <i className="fas fa-expand-alt"></i>
                        </button>
                        <button className="icon-btn" title="Copy">
                          <i className="fas fa-copy"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination">
              <button
                onClick={() => setFilters({...filters, page: filters.page - 1})}
                disabled={filters.page === 1}
                className="page-btn"
              >
                <i className="fas fa-chevron-left"></i> Previous
              </button>
              
              <div className="page-info">
                Page {filters.page} of {totalPages}
              </div>
              
              <button
                onClick={() => setFilters({...filters, page: filters.page + 1})}
                disabled={filters.page === totalPages}
                className="page-btn"
              >
                Next <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          </>
        )}
      </div>

      {/* Log Statistics */}
      <div className="log-statistics">
        <h4>Log Statistics</h4>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-label">Total Logs</div>
            <div className="stat-value">1,234</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Errors Today</div>
            <div className="stat-value error">12</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Warnings</div>
            <div className="stat-value warning">45</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Avg/Day</div>
            <div className="stat-value">247</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogsViewer;