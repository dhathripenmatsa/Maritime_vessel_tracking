// src/pages/InsurerView.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './InsurerView.css';

const InsurerView = () => {
  const [insuredVessels, setInsuredVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [claims, setClaims] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Mock data for insured vessels
    const mockInsuredVessels = [
      { id: 1, name: 'Ocean Voyager', imo: 'IMO1234567', policyNumber: 'POL-001', 
        premium: 250000, coverage: 50000000, status: 'Active', expiry: '2024-12-31',
        riskScore: 32, lastClaim: '2023-05-15' },
      { id: 2, name: 'Maritime Express', imo: 'IMO7654321', policyNumber: 'POL-002',
        premium: 180000, coverage: 35000000, status: 'Active', expiry: '2024-09-30',
        riskScore: 45, lastClaim: '2023-08-22' },
      { id: 3, name: 'Blue Horizon', imo: 'IMO9876543', policyNumber: 'POL-003',
        premium: 320000, coverage: 75000000, status: 'Pending', expiry: '2024-11-15',
        riskScore: 28, lastClaim: null },
      { id: 4, name: 'Pacific Star', imo: 'IMO4567890', policyNumber: 'POL-004',
        premium: 420000, coverage: 90000000, status: 'Active', expiry: '2024-10-20',
        riskScore: 51, lastClaim: '2023-11-30' },
      { id: 5, name: 'Atlantic Trader', imo: 'IMO2345678', policyNumber: 'POL-005',
        premium: 150000, coverage: 28000000, status: 'Expired', expiry: '2023-12-15',
        riskScore: 67, lastClaim: '2023-12-05' },
    ];

    const mockClaims = [
      { id: 1, vesselId: 1, vesselName: 'Ocean Voyager', claimNumber: 'CLM-001',
        date: '2023-05-15', amount: 1250000, status: 'Paid', type: 'Damage' },
      { id: 2, vesselId: 2, vesselName: 'Maritime Express', claimNumber: 'CLM-002',
        date: '2023-08-22', amount: 850000, status: 'Processing', type: 'Theft' },
      { id: 3, vesselId: 4, vesselName: 'Pacific Star', claimNumber: 'CLM-003',
        date: '2023-11-30', amount: 2250000, status: 'Paid', type: 'Accident' },
      { id: 4, vesselId: 5, vesselName: 'Atlantic Trader', claimNumber: 'CLM-004',
        date: '2023-12-05', amount: 3500000, status: 'Under Review', type: 'Total Loss' },
    ];

    setLoading(true);
    setTimeout(() => {
      setInsuredVessels(mockInsuredVessels);
      setClaims(mockClaims);
      setSelectedVessel(mockInsuredVessels[0]);
      setLoading(false);
    }, 1000);
  }, []);

  // Button Handlers
  const handleViewClaim = (claimId) => {
    const claim = claims.find(c => c.id === claimId);
    if (claim) {
      alert(`🔍 Viewing Claim Details\n\n📋 Claim Number: ${claim.claimNumber}\n🚢 Vessel: ${claim.vesselName}\n📅 Date: ${claim.date}\n💰 Amount: $${claim.amount.toLocaleString()}\n📝 Type: ${claim.type}\n📊 Status: ${claim.status}`);
    }
  };

  const handleProcessClaim = (claimId) => {
    const claim = claims.find(c => c.id === claimId);
    if (claim) {
      const newStatus = prompt(`🔄 Process Claim\n\nClaim: ${claim.claimNumber}\nVessel: ${claim.vesselName}\n\nEnter new status:\n1. Paid\n2. Processing\n3. Under Review\n4. Rejected`, claim.status);
      if (newStatus) {
        setClaims(prev => prev.map(c => 
          c.id === claimId ? { ...c, status: newStatus } : c
        ));
        alert(`✅ Claim ${claim.claimNumber} status updated to: ${newStatus}`);
      }
    }
  };

  const handleRejectClaim = (claimId) => {
    const claim = claims.find(c => c.id === claimId);
    if (claim && window.confirm(`❌ Reject Claim\n\nAre you sure you want to reject claim ${claim.claimNumber} for ${claim.vesselName}?\n\nThis action cannot be undone.`)) {
      setClaims(prev => prev.map(c => 
        c.id === claimId ? { ...c, status: 'Rejected' } : c
      ));
      alert(`❌ Claim ${claim.claimNumber} has been rejected.`);
    }
  };

  const handleViewPolicy = () => {
    if (selectedVessel) {
      alert(`📄 Viewing Policy Document\n\nPolicy: ${selectedVessel.policyNumber}\nVessel: ${selectedVessel.name}\nCoverage: $${selectedVessel.coverage.toLocaleString()}\nPremium: $${selectedVessel.premium.toLocaleString()}/year\nExpiry: ${selectedVessel.expiry}`);
    }
  };

  const handleRenewPolicy = () => {
    if (selectedVessel) {
      const confirmRenewal = window.confirm(`🔄 Renew Policy\n\nRenew policy ${selectedVessel.policyNumber} for ${selectedVessel.name}?\n\nNew expiry: 2025-12-31\nNew premium: $${(selectedVessel.premium * 1.05).toLocaleString()}`);
      if (confirmRenewal) {
        setInsuredVessels(prev => prev.map(v => 
          v.id === selectedVessel.id ? { 
            ...v, 
            status: 'Active', 
            expiry: '2025-12-31',
            premium: Math.round(v.premium * 1.05)
          } : v
        ));
        setSelectedVessel(prev => ({ 
          ...prev, 
          status: 'Active', 
          expiry: '2025-12-31',
          premium: Math.round(prev.premium * 1.05)
        }));
        alert(`✅ Policy ${selectedVessel.policyNumber} renewed successfully!\n\nNew expiry: 2025-12-31`);
      }
    }
  };

  const handleFileClaim = () => {
    if (selectedVessel) {
      const claimType = prompt(`📝 File New Claim\n\nVessel: ${selectedVessel.name}\nPolicy: ${selectedVessel.policyNumber}\n\nEnter claim type:`, 'Damage');
      if (claimType) {
        const claimAmount = prompt('Enter claim amount ($):', '100000');
        if (claimAmount) {
          const newClaim = {
            id: claims.length + 1,
            vesselId: selectedVessel.id,
            vesselName: selectedVessel.name,
            claimNumber: `CLM-${(claims.length + 1).toString().padStart(3, '0')}`,
            date: new Date().toISOString().split('T')[0],
            amount: parseInt(claimAmount),
            status: 'Under Review',
            type: claimType
          };
          setClaims(prev => [...prev, newClaim]);
          alert(`✅ New claim filed successfully!\n\nClaim: ${newClaim.claimNumber}\nVessel: ${selectedVessel.name}\nAmount: $${parseInt(claimAmount).toLocaleString()}\nStatus: Under Review`);
        }
      }
    }
  };

  const getRiskColor = (score) => {
    if (score <= 30) return '#4caf50'; // Low risk - Green
    if (score <= 50) return '#ff9800'; // Medium risk - Orange
    return '#f44336'; // High risk - Red
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return '#4caf50';
      case 'Pending': return '#ff9800';
      case 'Expired': return '#f44336';
      default: return '#9e9e9e';
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <i className="fas fa-spinner fa-spin"></i>
        <p>Loading insurer data...</p>
      </div>
    );
  }

  return (
    <div className="insurer-view">
      <div className="insurer-header">
        <h1><i className="fas fa-shield-alt"></i> Insurer Dashboard</h1>
        <p>Vessel insurance management and risk assessment</p>
      </div>

      <div className="insurer-stats-grid">
        <div className="stat-card">
          <h4>Total Insured</h4>
          <p className="stat-number">{insuredVessels.length}</p>
          <p className="stat-label">Vessels</p>
        </div>
        <div className="stat-card">
          <h4>Active Policies</h4>
          <p className="stat-number">{insuredVessels.filter(v => v.status === 'Active').length}</p>
          <p className="stat-label">Policies</p>
        </div>
        <div className="stat-card">
          <h4>Total Coverage</h4>
          <p className="stat-number">${insuredVessels.reduce((sum, v) => sum + v.coverage, 0).toLocaleString()}</p>
          <p className="stat-label">Value</p>
        </div>
        <div className="stat-card">
          <h4>Open Claims</h4>
          <p className="stat-number">{claims.filter(c => c.status !== 'Paid').length}</p>
          <p className="stat-label">Claims</p>
        </div>
      </div>

      <div className="insurer-content-grid">
        <div className="vessels-list-section">
          <h3><i className="fas fa-ship"></i> Insured Vessels</h3>
          <div className="table-container">
            <table className="vessels-table">
              <thead>
                <tr>
                  <th>Vessel Name</th>
                  <th>Policy #</th>
                  <th>Coverage</th>
                  <th>Risk Score</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {insuredVessels.map(vessel => (
                  <tr 
                    key={vessel.id}
                    className={selectedVessel?.id === vessel.id ? 'selected' : ''}
                    onClick={() => setSelectedVessel(vessel)}
                  >
                    <td>
                      <div className="vessel-name-cell">
                        <i className="fas fa-ship"></i>
                        <span>{vessel.name}</span>
                      </div>
                    </td>
                    <td>{vessel.policyNumber}</td>
                    <td>${vessel.coverage.toLocaleString()}</td>
                    <td>
                      <div className="risk-score">
                        <span className="score-circle" style={{ backgroundColor: getRiskColor(vessel.riskScore) }}>
                          {vessel.riskScore}
                        </span>
                        <span className="risk-label">
                          {vessel.riskScore <= 30 ? 'Low' : vessel.riskScore <= 50 ? 'Medium' : 'High'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <span className="status-badge" style={{ backgroundColor: getStatusColor(vessel.status) }}>
                        {vessel.status}
                      </span>
                    </td>
                    <td>
                      <button 
                        className="btn btn-sm btn-outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedVessel(vessel);
                        }}
                      >
                        <i className="fas fa-eye"></i> View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="vessel-details-section">
          <h3><i className="fas fa-info-circle"></i> Policy Details</h3>
          {selectedVessel ? (
            <div className="policy-details">
              <div className="policy-header">
                <h4>{selectedVessel.name}</h4>
                <span className="policy-number">{selectedVessel.policyNumber}</span>
              </div>
              
              <div className="policy-info-grid">
                <div className="info-item">
                  <label>IMO Number</label>
                  <p>{selectedVessel.imo}</p>
                </div>
                <div className="info-item">
                  <label>Annual Premium</label>
                  <p>${selectedVessel.premium.toLocaleString()}</p>
                </div>
                <div className="info-item">
                  <label>Coverage Amount</label>
                  <p>${selectedVessel.coverage.toLocaleString()}</p>
                </div>
                <div className="info-item">
                  <label>Policy Status</label>
                  <p>
                    <span className="status-badge" style={{ backgroundColor: getStatusColor(selectedVessel.status) }}>
                      {selectedVessel.status}
                    </span>
                  </p>
                </div>
                <div className="info-item">
                  <label>Expiry Date</label>
                  <p>{selectedVessel.expiry}</p>
                </div>
                <div className="info-item">
                  <label>Risk Assessment</label>
                  <p>
                    <span className="risk-score-display">
                      <span className="score" style={{ color: getRiskColor(selectedVessel.riskScore) }}>
                        {selectedVessel.riskScore}/100
                      </span>
                      <span className="risk-level">
                        {selectedVessel.riskScore <= 30 ? 'Low Risk' : 
                         selectedVessel.riskScore <= 50 ? 'Medium Risk' : 'High Risk'}
                      </span>
                    </span>
                  </p>
                </div>
              </div>

              <div className="policy-actions">
                <button 
                  className="btn btn-primary"
                  onClick={handleViewPolicy}
                >
                  <i className="fas fa-file-invoice"></i> View Policy
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={handleRenewPolicy}
                >
                  <i className="fas fa-redo"></i> Renew Policy
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={handleFileClaim}
                >
                  <i className="fas fa-plus"></i> File Claim
                </button>
              </div>
            </div>
          ) : (
            <p>Select a vessel to view details</p>
          )}
        </div>
      </div>

      <div className="claims-section">
        <h3><i className="fas fa-file-medical"></i> Recent Claims</h3>
        <div className="claims-list">
          {claims.map(claim => (
            <div key={claim.id} className="claim-card">
              <div className="claim-header">
                <div className="claim-info">
                  <h4>{claim.vesselName}</h4>
                  <span className="claim-number">{claim.claimNumber}</span>
                </div>
                <span className={`claim-status ${claim.status.toLowerCase().replace(' ', '-')}`}>
                  {claim.status}
                </span>
              </div>
              <div className="claim-details">
                <p><strong>Date:</strong> {claim.date}</p>
                <p><strong>Amount:</strong> ${claim.amount.toLocaleString()}</p>
                <p><strong>Type:</strong> {claim.type}</p>
              </div>
              <div className="claim-actions">
                <button 
                  className="btn btn-sm btn-outline"
                  onClick={() => handleViewClaim(claim.id)}
                >
                  <i className="fas fa-eye"></i> View Details
                </button>
                <button 
                  className="btn btn-sm btn-primary"
                  onClick={() => handleProcessClaim(claim.id)}
                >
                  <i className="fas fa-edit"></i> Process
                </button>
                {claim.status === 'Under Review' && (
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => handleRejectClaim(claim.id)}
                  >
                    <i className="fas fa-times"></i> Reject
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsurerView;