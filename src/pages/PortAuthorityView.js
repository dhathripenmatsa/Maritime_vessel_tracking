// src/pages/PortAuthorityView.js
import React, { useState, useEffect } from 'react';
import './PortAuthorityView.css';

const PortAuthorityView = () => {
  const [ports, setPorts] = useState([]);
  const [vesselsInPort, setVesselsInPort] = useState([]);
  const [pendingClearances, setPendingClearances] = useState([]);
  const [selectedPort, setSelectedPort] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for ports
    const mockPorts = [
      { id: 1, name: 'Singapore Port', code: 'SGP', country: 'Singapore', 
        capacity: 150, currentVessels: 42, occupancy: '28%', status: 'Normal' },
      { id: 2, name: 'Rotterdam Port', code: 'RTM', country: 'Netherlands',
        capacity: 120, currentVessels: 38, occupancy: '32%', status: 'Normal' },
      { id: 3, name: 'Shanghai Port', code: 'SHA', country: 'China',
        capacity: 200, currentVessels: 68, occupancy: '34%', status: 'Busy' },
      { id: 4, name: 'Dubai Port', code: 'DXB', country: 'UAE',
        capacity: 100, currentVessels: 25, occupancy: '25%', status: 'Normal' },
      { id: 5, name: 'Los Angeles Port', code: 'LAX', country: 'USA',
        capacity: 180, currentVessels: 75, occupancy: '42%', status: 'Congested' },
    ];

    // Mock data for vessels in port
    const mockVessels = [
      { id: 1, name: 'Ocean Voyager', portId: 1, arrival: '2024-01-15 08:30', 
        departure: '2024-01-17 14:00', berth: 'A12', status: 'Docked', clearance: 'Cleared' },
      { id: 2, name: 'Maritime Express', portId: 1, arrival: '2024-01-16 10:15',
        departure: '2024-01-18 09:00', berth: 'B07', status: 'Docked', clearance: 'Pending' },
      { id: 3, name: 'Blue Horizon', portId: 2, arrival: '2024-01-14 16:45',
        departure: '2024-01-16 18:30', berth: 'C03', status: 'Docked', clearance: 'Cleared' },
      { id: 4, name: 'Pacific Star', portId: 3, arrival: '2024-01-15 12:00',
        departure: '2024-01-19 08:00', berth: 'D15', status: 'Anchored', clearance: 'Under Inspection' },
      { id: 5, name: 'Atlantic Trader', portId: 5, arrival: '2024-01-13 20:30',
        departure: '2024-01-15 22:00', berth: 'E09', status: 'Loading', clearance: 'Cleared' },
    ];

    // Mock data for pending clearances
    const mockClearances = [
      { id: 1, vesselId: 2, vesselName: 'Maritime Express', portId: 1,
        submitted: '2024-01-16 10:30', type: 'Arrival', status: 'Pending Review' },
      { id: 2, vesselId: 4, vesselName: 'Pacific Star', portId: 3,
        submitted: '2024-01-15 12:15', type: 'Departure', status: 'Customs Inspection' },
      { id: 3, vesselId: 6, vesselName: 'Asian Glory', portId: 1,
        submitted: '2024-01-16 09:45', type: 'Arrival', status: 'Documentation' },
      { id: 4, vesselId: 7, vesselName: 'Mediterranean Queen', portId: 2,
        submitted: '2024-01-16 08:20', type: 'Departure', status: 'Pending Review' },
    ];

    setLoading(true);
    setTimeout(() => {
      setPorts(mockPorts);
      setVesselsInPort(mockVessels);
      setPendingClearances(mockClearances);
      setSelectedPort(mockPorts[0]);
      setLoading(false);
    }, 1000);
  }, []);

  // Button Handlers
  const handleApproveClearance = (clearanceId) => {
    const clearance = pendingClearances.find(c => c.id === clearanceId);
    if (clearance && window.confirm(`✅ Approve Clearance\n\nVessel: ${clearance.vesselName}\nType: ${clearance.type}\nPort: ${ports.find(p => p.id === clearance.portId)?.name}\n\nApprove this clearance?`)) {
      setPendingClearances(prev => prev.filter(c => c.id !== clearanceId));
      
      // Update vessel clearance status
      setVesselsInPort(prev => prev.map(v => 
        v.id === clearance.vesselId ? { ...v, clearance: 'Cleared' } : v
      ));
      
      alert(`✅ ${clearance.vesselName} clearance approved!\n\nVessel can now proceed with ${clearance.type.toLowerCase()}.`);
    }
  };

  const handleReviewClearance = (clearanceId) => {
    const clearance = pendingClearances.find(c => c.id === clearanceId);
    if (clearance) {
      alert(`🔍 Reviewing Clearance\n\n📋 Vessel: ${clearance.vesselName}\n📍 Port: ${ports.find(p => p.id === clearance.portId)?.name}\n📝 Type: ${clearance.type}\n⏰ Submitted: ${clearance.submitted}\n📊 Status: ${clearance.status}\n\nClick OK to mark as 'Under Review'`);
      
      // Change status to 'Under Review'
      setPendingClearances(prev => prev.map(c => 
        c.id === clearanceId ? { ...c, status: 'Under Review' } : c
      ));
    }
  };

  const handleRejectClearance = (clearanceId) => {
    const clearance = pendingClearances.find(c => c.id === clearanceId);
    if (clearance && window.confirm(`❌ Reject Clearance\n\nVessel: ${clearance.vesselName}\nType: ${clearance.type}\n\nReject this clearance request?\n\nVessel will need to reapply.`)) {
      setPendingClearances(prev => prev.map(c => 
        c.id === clearanceId ? { ...c, status: 'Rejected' } : c
      ));
      alert(`❌ ${clearance.vesselName} clearance rejected.\n\nReason: Documentation incomplete.`);
    }
  };

  const handleAddNewPort = () => {
    const portName = prompt('🏗️ Add New Port\n\nEnter new port name:', 'New Port');
    if (portName) {
      const portCode = prompt('Enter port code (3 letters):', 'NEW').toUpperCase();
      const country = prompt('Enter country:', 'Country');
      const capacity = prompt('Enter port capacity (number of vessels):', '100');
      
      if (portCode && country && capacity) {
        const newPort = {
          id: ports.length + 1,
          name: portName,
          code: portCode,
          country: country,
          capacity: parseInt(capacity),
          currentVessels: 0,
          occupancy: '0%',
          status: 'Normal'
        };
        
        setPorts(prev => [...prev, newPort]);
        alert(`✅ New port "${portName}" added successfully!\n\nCode: ${portCode}\nCountry: ${country}\nCapacity: ${capacity} vessels`);
      }
    }
  };

  const handleGenerateReport = () => {
    alert('📊 Generating Port Authority Report...\n\nReport includes:\n• Port occupancy statistics\n• Vessel clearance status\n• Pending approvals\n• Port activity summary\n• Revenue analysis\n\nReport will be downloaded as PDF.');
  };

  const handleSendNotifications = () => {
    const message = prompt('🔔 Send Notifications\n\nEnter notification message to send to all port authorities:', 'Important: New port regulations effective next week.');
    if (message) {
      alert(`✅ Notification sent to all port authorities!\n\nMessage: "${message}"`);
    }
  };

  const handlePortSettings = () => {
    alert('⚙️ Port Settings\n\nSettings include:\n• Notification preferences\n• Report generation schedule\n• User permissions\n• Integration settings\n• Security settings\n• Backup configuration');
  };

  const handleManagePort = (portId) => {
    const port = ports.find(p => p.id === portId);
    if (port) {
      alert(`🛠️ Manage Port: ${port.name}\n\nAvailable actions:\n1. Update port information\n2. Adjust capacity\n3. View port logs\n4. Manage berths\n5. Configure port fees\n\nSelect action in full management interface.`);
    }
  };

  const handlePortAnalytics = (portId) => {
    const port = ports.find(p => p.id === portId);
    if (port) {
      alert(`📈 Port Analytics: ${port.name}\n\nStatistics:\n• Occupancy: ${port.occupancy}\n• Vessels: ${port.currentVessels}/${port.capacity}\n• Monthly throughput: ${Math.round(port.currentVessels * 30)}\n• Revenue estimate: $${(port.currentVessels * 5000).toLocaleString()}\n• Efficiency rating: ${Math.round((parseInt(port.occupancy) / 100) * 5)}/5`);
    }
  };

  const getPortStatusColor = (status) => {
    switch(status) {
      case 'Normal': return '#4caf50';
      case 'Busy': return '#ff9800';
      case 'Congested': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  const getClearanceColor = (status) => {
    switch(status) {
      case 'Cleared': return '#4caf50';
      case 'Pending': return '#ff9800';
      case 'Under Inspection': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <i className="fas fa-spinner fa-spin"></i>
        <p>Loading port authority data...</p>
      </div>
    );
  }

  const filteredVessels = selectedPort 
    ? vesselsInPort.filter(vessel => vessel.portId === selectedPort.id)
    : [];

  return (
    <div className="port-authority-view">
      <div className="port-authority-header">
        <h1><i className="fas fa-anchor"></i> Port Authority Dashboard</h1>
        <p>Port management, vessel clearance, and port operations</p>
      </div>

      <div className="port-stats-grid">
        <div className="stat-card">
          <h4>Total Ports</h4>
          <p className="stat-number">{ports.length}</p>
          <p className="stat-label">Managed Ports</p>
        </div>
        <div className="stat-card">
          <h4>Vessels in Port</h4>
          <p className="stat-number">{vesselsInPort.length}</p>
          <p className="stat-label">Current Vessels</p>
        </div>
        <div className="stat-card">
          <h4>Pending Clearances</h4>
          <p className="stat-number">{pendingClearances.length}</p>
          <p className="stat-label">Awaiting Approval</p>
        </div>
        <div className="stat-card">
          <h4>Port Capacity</h4>
          <p className="stat-number">
            {Math.round(vesselsInPort.length / ports.reduce((sum, p) => sum + p.capacity, 0) * 100)}%
          </p>
          <p className="stat-label">Average Occupancy</p>
        </div>
      </div>

      <div className="port-content-grid">
        <div className="ports-list-section">
          <h3><i className="fas fa-map-marked-alt"></i> Managed Ports</h3>
          <div className="ports-list">
            {ports.map(port => (
              <div 
                key={port.id} 
                className={`port-card ${selectedPort?.id === port.id ? 'selected' : ''}`}
                onClick={() => setSelectedPort(port)}
              >
                <div className="port-card-header">
                  <div className="port-name">
                    <h4>{port.name}</h4>
                    <span className="port-code">{port.code}</span>
                  </div>
                  <span className="port-status" style={{ backgroundColor: getPortStatusColor(port.status) }}>
                    {port.status}
                  </span>
                </div>
                <div className="port-card-body">
                  <p><i className="fas fa-flag"></i> {port.country}</p>
                  <p><i className="fas fa-ship"></i> {port.currentVessels} / {port.capacity} vessels</p>
                  <p><i className="fas fa-chart-pie"></i> {port.occupancy} occupancy</p>
                </div>
                <div className="port-card-footer">
                  <span className="vessels-count">
                    {vesselsInPort.filter(v => v.portId === port.id).length} vessels currently
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="port-details-section">
          <h3><i className="fas fa-info-circle"></i> Port Details</h3>
          {selectedPort ? (
            <div className="port-details">
              <div className="port-details-header">
                <h4>{selectedPort.name}</h4>
                <div className="port-actions">
                  <button 
                    className="btn btn-sm btn-primary"
                    onClick={() => handleManagePort(selectedPort.id)}
                  >
                    <i className="fas fa-edit"></i> Manage
                  </button>
                  <button 
                    className="btn btn-sm btn-outline"
                    onClick={() => handlePortAnalytics(selectedPort.id)}
                  >
                    <i className="fas fa-chart-bar"></i> Analytics
                  </button>
                </div>
              </div>

              <div className="port-info-grid">
                <div className="info-item">
                  <label>Port Code</label>
                  <p>{selectedPort.code}</p>
                </div>
                <div className="info-item">
                  <label>Country</label>
                  <p>{selectedPort.country}</p>
                </div>
                <div className="info-item">
                  <label>Capacity</label>
                  <p>{selectedPort.capacity} vessels</p>
                </div>
                <div className="info-item">
                  <label>Current Vessels</label>
                  <p>{selectedPort.currentVessels}</p>
                </div>
                <div className="info-item">
                  <label>Occupancy Rate</label>
                  <p>{selectedPort.occupancy}</p>
                </div>
                <div className="info-item">
                  <label>Status</label>
                  <p>
                    <span className="status-badge" style={{ backgroundColor: getPortStatusColor(selectedPort.status) }}>
                      {selectedPort.status}
                    </span>
                  </p>
                </div>
              </div>

              <div className="port-metrics">
                <h5>Port Occupancy</h5>
                <div className="occupancy-bar">
                  <div 
                    className="occupancy-fill" 
                    style={{ width: selectedPort.occupancy }}
                  >
                    <span>{selectedPort.occupancy}</span>
                  </div>
                </div>
                <div className="metric-labels">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          ) : (
            <p>Select a port to view details</p>
          )}
        </div>
      </div>

      <div className="vessels-clearance-grid">
        <div className="vessels-in-port">
          <h3><i className="fas fa-ship"></i> Vessels in {selectedPort?.name || 'Selected Port'}</h3>
          <div className="table-container">
            <table className="vessels-table">
              <thead>
                <tr>
                  <th>Vessel Name</th>
                  <th>Berth</th>
                  <th>Arrival</th>
                  <th>Departure</th>
                  <th>Status</th>
                  <th>Clearance</th>
                </tr>
              </thead>
              <tbody>
                {filteredVessels.map(vessel => (
                  <tr key={vessel.id}>
                    <td>
                      <div className="vessel-name-cell">
                        <i className="fas fa-ship"></i>
                        <span>{vessel.name}</span>
                      </div>
                    </td>
                    <td>{vessel.berth}</td>
                    <td>{vessel.arrival}</td>
                    <td>{vessel.departure}</td>
                    <td>
                      <span className="status-badge" style={{ 
                        backgroundColor: vessel.status === 'Docked' ? '#4caf50' : 
                                       vessel.status === 'Loading' ? '#ff9800' : '#2196f3'
                      }}>
                        {vessel.status}
                      </span>
                    </td>
                    <td>
                      <span className="clearance-status" style={{ color: getClearanceColor(vessel.clearance) }}>
                        {vessel.clearance}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="pending-clearances">
          <h3><i className="fas fa-clipboard-check"></i> Pending Clearances</h3>
          <div className="clearances-list">
            {pendingClearances.map(clearance => (
              <div key={clearance.id} className="clearance-card">
                <div className="clearance-header">
                  <div className="clearance-info">
                    <h4>{clearance.vesselName}</h4>
                    <span className="clearance-type">{clearance.type}</span>
                  </div>
                  <span className="clearance-status-badge">
                    {clearance.status}
                  </span>
                </div>
                <div className="clearance-details">
                  <p><strong>Port:</strong> {ports.find(p => p.id === clearance.portId)?.name || 'N/A'}</p>
                  <p><strong>Submitted:</strong> {clearance.submitted}</p>
                </div>
                <div className="clearance-actions">
                  <button 
                    className="btn btn-sm btn-primary"
                    onClick={() => handleApproveClearance(clearance.id)}
                  >
                    <i className="fas fa-check"></i> Approve
                  </button>
                  <button 
                    className="btn btn-sm btn-outline"
                    onClick={() => handleReviewClearance(clearance.id)}
                  >
                    <i className="fas fa-eye"></i> Review
                  </button>
                  <button 
                    className="btn btn-sm btn-outline"
                    onClick={() => handleRejectClearance(clearance.id)}
                  >
                    <i className="fas fa-times"></i> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3><i className="fas fa-bolt"></i> Quick Actions</h3>
        <div className="action-buttons">
          <button 
            className="btn btn-primary"
            onClick={handleAddNewPort}
          >
            <i className="fas fa-plus"></i> Add New Port
          </button>
          <button 
            className="btn btn-outline"
            onClick={handleGenerateReport}
          >
            <i className="fas fa-file-export"></i> Generate Report
          </button>
          <button 
            className="btn btn-outline"
            onClick={handleSendNotifications}
          >
            <i className="fas fa-bell"></i> Send Notifications
          </button>
          <button 
            className="btn btn-outline"
            onClick={handlePortSettings}
          >
            <i className="fas fa-cog"></i> Port Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default PortAuthorityView;