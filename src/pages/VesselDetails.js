// src/pages/VesselDetails.js
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const VesselDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleBack = () => {
    navigate('/vessels');
  };

  const handleEdit = () => {
    alert(`✏️ Edit Vessel ID: ${id || 'N/A'}\n\nEdit vessel details here.`);
  };

  const handleTrack = () => {
    alert(`📍 Track Vessel ID: ${id || 'N/A'}\n\nOpening live tracking...`);
    navigate('/vessels/tracking');
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1><i className="fas fa-ship"></i> Vessel Details</h1>
        <button className="btn btn-outline" onClick={handleBack}>
          <i className="fas fa-arrow-left"></i> Back to Vessels
        </button>
      </div>
      
      <p>Detailed vessel information and tracking for vessel ID: {id || 'N/A'}</p>
      
      <div className="vessel-details-content" style={{ marginTop: '30px' }}>
        <h3>Vessel Information</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          <div>
            <p><strong>Vessel Name:</strong> Ocean Voyager</p>
            <p><strong>IMO Number:</strong> IMO1234567</p>
            <p><strong>Type:</strong> Container Ship</p>
            <p><strong>Flag:</strong> Singapore</p>
          </div>
          <div>
            <p><strong>Status:</strong> <span style={{ color: '#4caf50' }}>At Sea</span></p>
            <p><strong>Current Speed:</strong> 18.5 knots</p>
            <p><strong>Destination:</strong> Rotterdam</p>
            <p><strong>ETA:</strong> 2024-01-25</p>
          </div>
        </div>
        
        <div style={{ marginTop: '30px' }}>
          <h3>Actions</h3>
          <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
            <button className="btn btn-primary" onClick={handleEdit}>
              <i className="fas fa-edit"></i> Edit Details
            </button>
            <button className="btn btn-outline" onClick={handleTrack}>
              <i className="fas fa-satellite"></i> Live Track
            </button>
            <button className="btn btn-outline">
              <i className="fas fa-history"></i> View History
            </button>
            <button className="btn btn-outline">
              <i className="fas fa-download"></i> Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VesselDetails;