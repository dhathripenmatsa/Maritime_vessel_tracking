import React, { useState } from 'react';
import exportService from '../../services/exportService';
import adminService from '../../services/adminService';
import LoadingSpinner from '../ui/LoadingSpinner';
import './AdminStyles.css';

const ExportPanel = () => {
  const [exporting, setExporting] = useState(false);
  const [exportType, setExportType] = useState('vessels');
  const [format, setFormat] = useState('csv');
  const [dateRange, setDateRange] = useState({
    start: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });
  const [filters, setFilters] = useState({
    status: 'all',
    region: 'all',
    vesselType: 'all'
  });

  const exportTypes = [
    { value: 'vessels', label: 'Vessels Data', icon: 'fas fa-ship' },
    { value: 'ports', label: 'Ports Data', icon: 'fas fa-anchor' },
    { value: 'alerts', label: 'Alerts & Incidents', icon: 'fas fa-exclamation-triangle' },
    { value: 'routes', label: 'Route Data', icon: 'fas fa-route' },
    { value: 'users', label: 'User Activity', icon: 'fas fa-users' },
    { value: 'analytics', label: 'Analytics Data', icon: 'fas fa-chart-line' },
    { value: 'logs', label: 'System Logs', icon: 'fas fa-clipboard-list' },
  ];

  const formats = [
    { value: 'csv', label: 'CSV', icon: 'fas fa-file-csv' },
    { value: 'json', label: 'JSON', icon: 'fas fa-file-code' },
    { value: 'excel', label: 'Excel', icon: 'fas fa-file-excel' },
    { value: 'pdf', label: 'PDF Report', icon: 'fas fa-file-pdf' },
  ];

  const handleExport = async () => {
    setExporting(true);
    try {
      let result;
      const exportFilters = {
        start_date: dateRange.start,
        end_date: dateRange.end,
        ...(filters.status !== 'all' && { status: filters.status }),
        ...(filters.region !== 'all' && { region: filters.region }),
        ...(filters.vesselType !== 'all' && { vessel_type: filters.vesselType })
      };

      switch(exportType) {
        case 'vessels':
          result = await exportService.exportVessels(format, exportFilters);
          break;
        case 'ports':
          result = await exportService.exportPorts(format, exportFilters);
          break;
        case 'alerts':
          result = await exportService.exportAlerts(format, exportFilters);
          break;
        case 'analytics':
          result = await exportService.exportAnalytics('overview', format, exportFilters);
          break;
        case 'logs':
          result = await adminService.exportData('logs', format, exportFilters);
          break;
        default:
          // Generate custom report
          result = await exportService.generateReport(
            exportType,
            exportFilters,
            format
          );
      }

      alert(`Export completed: ${result}`);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setExporting(false);
    }
  };

  const handleQuickExport = (type) => {
    setExportType(type);
    setTimeout(() => handleExport(), 100);
  };

  const generateSampleReport = () => {
    const reportData = {
      generated: new Date().toISOString(),
      type: 'sample_report',
      summary: {
        totalVessels: 45,
        activeVessels: 32,
        totalDistance: '124,560 nm',
        avgSpeed: '12.4 knots'
      }
    };

    exportService.exportToFormats(reportData, 'sample_report').json();
  };

  return (
    <div className="export-panel">
      <div className="panel-header">
        <h3>Data Export Center</h3>
        <p>Export system data in various formats for analysis and reporting</p>
      </div>

      {/* Quick Export Buttons */}
      <div className="quick-export">
        <h4>Quick Export</h4>
        <div className="quick-buttons">
          {exportTypes.slice(0, 4).map((type) => (
            <button
              key={type.value}
              onClick={() => handleQuickExport(type.value)}
              className="quick-btn"
              disabled={exporting}
            >
              <i className={type.icon}></i>
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Export */}
      <div className="advanced-export">
        <h4>Advanced Export</h4>
        
        <div className="export-form">
          {/* Export Type */}
          <div className="form-group">
            <label>Export Type</label>
            <div className="type-grid">
              {exportTypes.map((type) => (
                <div
                  key={type.value}
                  className={`type-card ${exportType === type.value ? 'selected' : ''}`}
                  onClick={() => setExportType(type.value)}
                >
                  <div className="type-icon">
                    <i className={type.icon}></i>
                  </div>
                  <span className="type-label">{type.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Format Selection */}
          <div className="form-group">
            <label>Export Format</label>
            <div className="format-selector">
              {formats.map((fmt) => (
                <button
                  key={fmt.value}
                  className={`format-btn ${format === fmt.value ? 'active' : ''}`}
                  onClick={() => setFormat(fmt.value)}
                  type="button"
                >
                  <i className={fmt.icon}></i>
                  {fmt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div className="form-group">
            <label>Date Range</label>
            <div className="date-range-inputs">
              <div className="date-input">
                <label>From</label>
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                />
              </div>
              <div className="date-input">
                <label>To</label>
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                />
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="form-group">
            <label>Filters</label>
            <div className="filter-grid">
              <div className="filter-item">
                <label>Status</label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>
              <div className="filter-item">
                <label>Region</label>
                <select
                  value={filters.region}
                  onChange={(e) => setFilters({...filters, region: e.target.value})}
                >
                  <option value="all">All Regions</option>
                  <option value="pacific">Pacific</option>
                  <option value="atlantic">Atlantic</option>
                  <option value="indian">Indian Ocean</option>
                  <option value="mediterranean">Mediterranean</option>
                </select>
              </div>
              <div className="filter-item">
                <label>Vessel Type</label>
                <select
                  value={filters.vesselType}
                  onChange={(e) => setFilters({...filters, vesselType: e.target.value})}
                >
                  <option value="all">All Types</option>
                  <option value="container">Container</option>
                  <option value="tanker">Tanker</option>
                  <option value="bulk">Bulk Carrier</option>
                  <option value="passenger">Passenger</option>
                </select>
              </div>
            </div>
          </div>

          {/* Export Button */}
          <div className="export-actions">
            <button
              onClick={handleExport}
              disabled={exporting}
              className="export-btn primary"
            >
              {exporting ? (
                <>
                  <LoadingSpinner size="small" color="light" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <i className="fas fa-download"></i>
                  <span>Export Data</span>
                </>
              )}
            </button>
            
            <button
              onClick={generateSampleReport}
              className="export-btn secondary"
            >
              <i className="fas fa-file-download"></i>
              <span>Sample Report</span>
            </button>
          </div>
        </div>
      </div>

      {/* Export History */}
      <div className="export-history">
        <h4>Recent Exports</h4>
        <div className="history-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Format</th>
                <th>Size</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { date: '2024-01-15 14:30', type: 'Vessels', format: 'CSV', size: '2.4 MB', status: 'success' },
                { date: '2024-01-14 11:20', type: 'Alerts', format: 'JSON', size: '1.8 MB', status: 'success' },
                { date: '2024-01-13 16:45', type: 'Analytics', format: 'PDF', size: '3.1 MB', status: 'success' },
                { date: '2024-01-12 09:15', type: 'Routes', format: 'Excel', size: '4.2 MB', status: 'success' },
              ].map((item, index) => (
                <tr key={index}>
                  <td>{item.date}</td>
                  <td>{item.type}</td>
                  <td>
                    <span className="format-badge">{item.format}</span>
                  </td>
                  <td>{item.size}</td>
                  <td>
                    <span className={`status-badge status-${item.status}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExportPanel;