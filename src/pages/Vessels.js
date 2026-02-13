// src/pages/Vessels.js (UPDATED WITH WORKING BUTTONS)
import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Outlet, Link, useNavigate } from 'react-router-dom';
import VesselsNavigation from '../components/vessels/VesselsNavigation';
import VesselDetails from './VesselDetails';
import CompanyView from './CompanyView';
import InsurerView from './InsurerView';
import PortAuthorityView from './PortAuthorityView';
import './Vessels.css';

// Live Tracking Component
const LiveTracking = () => {
  const [vessels, setVessels] = useState([]);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [isLive, setIsLive] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Mock live vessels data
    const mockVessels = [
      { id: 1, name: 'Ocean Voyager', lat: 1.3521, lng: 103.8198, speed: 12.5, course: 45, status: 'Underway' },
      { id: 2, name: 'Maritime Express', lat: 1.2621, lng: 103.8198, speed: 8.2, course: 120, status: 'Anchored' },
      { id: 3, name: 'Blue Horizon', lat: 1.4521, lng: 103.7198, speed: 10.1, course: 90, status: 'Moored' },
      { id: 4, name: 'Pacific Star', lat: 1.5021, lng: 103.9198, speed: 0, course: 0, status: 'Docked' },
      { id: 5, name: 'Atlantic Trader', lat: 1.3021, lng: 104.0198, speed: 15.2, course: 320, status: 'Underway' },
    ];
    
    setVessels(mockVessels);
    setSelectedVessel(mockVessels[0]);
    
    // Simulate live updates
    if (isLive) {
      const interval = setInterval(() => {
        setVessels(prev => prev.map(vessel => ({
          ...vessel,
          lat: vessel.lat + (Math.random() - 0.5) * 0.001,
          lng: vessel.lng + (Math.random() - 0.5) * 0.001,
          speed: vessel.status === 'Underway' ? vessel.speed + (Math.random() - 0.5) * 0.5 : vessel.speed
        })));
      }, 3000);
      
      return () => clearInterval(interval);
    }
  }, [isLive]);

  // Button Handlers
  const handlePlayPause = () => {
    setIsLive(!isLive);
    alert(isLive ? '⏸️ Live tracking paused' : '▶️ Live tracking resumed');
  };

  const handleViewHistory = () => {
    if (selectedVessel) {
      alert(`📜 Viewing History\n\nVessel: ${selectedVessel.name}\n\nWould navigate to vessel history page showing:\n• Past routes\n• Port calls\n• Speed patterns\n• Maintenance records`);
    } else {
      alert('Please select a vessel first');
    }
  };

  const handleSetAlert = () => {
    if (selectedVessel) {
      const alertType = prompt(`🔔 Set Alert for ${selectedVessel.name}\n\nSelect alert type:\n1. Speed Alert\n2. Proximity Alert\n3. Zone Entry Alert\n4. Maintenance Alert`, 'Speed Alert');
      if (alertType) {
        alert(`✅ Alert set for ${selectedVessel.name}!\n\nType: ${alertType}\n\nYou will be notified when triggered.`);
      }
    } else {
      alert('Please select a vessel first');
    }
  };

  const handleExportTrack = () => {
    if (selectedVessel) {
      const format = prompt(`📤 Export Track for ${selectedVessel.name}\n\nSelect format:\n1. CSV\n2. JSON\n3. GPX\n4. KML`, 'CSV');
      if (format) {
        alert(`✅ Track exported for ${selectedVessel.name}!\n\nFormat: ${format}\n\nFile download started.`);
      }
    } else {
      alert('Please select a vessel first');
    }
  };

  return (
    <div className="live-tracking">
      <div className="tracking-header">
        <h1><i className="fas fa-satellite"></i> Live Vessel Tracking</h1>
        <div className="tracking-controls">
          <button 
            className={`btn ${isLive ? 'btn-danger' : 'btn-success'}`}
            onClick={handlePlayPause}
          >
            <i className={`fas ${isLive ? 'fa-pause' : 'fa-play'}`}></i>
            {isLive ? ' Pause Live' : ' Start Live'}
          </button>
          <span className="live-indicator">
            <span className={`pulse ${isLive ? 'active' : ''}`}></span>
            {isLive ? 'LIVE' : 'PAUSED'}
          </span>
        </div>
      </div>

      <div className="tracking-content">
        <div className="map-container">
          <div className="map-header">
            <h3>Real-time Vessel Positions</h3>
            <p>Last updated: {new Date().toLocaleTimeString()}</p>
          </div>
          
          {/* Mock map visualization */}
          <div className="mock-map">
            <div className="map-grid">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="grid-row">
                  {Array.from({ length: 10 }).map((_, j) => (
                    <div key={j} className="grid-cell"></div>
                  ))}
                </div>
              ))}
              
              {/* Vessel markers */}
              {vessels.map(vessel => (
                <div 
                  key={vessel.id}
                  className={`vessel-marker ${selectedVessel?.id === vessel.id ? 'selected' : ''}`}
                  style={{
                    left: `${((vessel.lng - 103.7) / 0.5) * 100}%`,
                    top: `${((vessel.lat - 1.2) / 0.5) * 100}%`,
                    transform: `rotate(${vessel.course}deg)`,
                  }}
                  onClick={() => setSelectedVessel(vessel)}
                  title={`${vessel.name} - ${vessel.speed} knots`}
                >
                  <i className="fas fa-ship"></i>
                  <span className="speed-badge">{vessel.speed.toFixed(1)}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="map-legend">
            <div className="legend-item">
              <div className="legend-icon underway"><i className="fas fa-ship"></i></div>
              <span>Underway</span>
            </div>
            <div className="legend-item">
              <div className="legend-icon docked"><i className="fas fa-ship"></i></div>
              <span>Docked/Anchored</span>
            </div>
            <div className="legend-item">
              <div className="legend-circle"></div>
              <span>Selected Vessel</span>
            </div>
          </div>
        </div>

        <div className="vessels-sidebar">
          <div className="vessels-list">
            <h3><i className="fas fa-list"></i> Active Vessels</h3>
            <div className="vessels-table">
              <table>
                <thead>
                  <tr>
                    <th>Vessel</th>
                    <th>Speed</th>
                    <th>Status</th>
                    <th>Position</th>
                  </tr>
                </thead>
                <tbody>
                  {vessels.map(vessel => (
                    <tr 
                      key={vessel.id}
                      className={selectedVessel?.id === vessel.id ? 'selected' : ''}
                      onClick={() => setSelectedVessel(vessel)}
                    >
                      <td>
                        <div className="vessel-name">
                          <i className="fas fa-ship"></i>
                          {vessel.name}
                        </div>
                      </td>
                      <td>{vessel.speed.toFixed(1)} kn</td>
                      <td>
                        <span className={`status-badge status-${vessel.status.toLowerCase()}`}>
                          {vessel.status}
                        </span>
                      </td>
                      <td>
                        {vessel.lat.toFixed(4)}, {vessel.lng.toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {selectedVessel && (
            <div className="vessel-details">
              <h3><i className="fas fa-info-circle"></i> Selected Vessel</h3>
              <div className="details-grid">
                <div className="detail-item">
                  <label>Vessel Name</label>
                  <p>{selectedVessel.name}</p>
                </div>
                <div className="detail-item">
                  <label>Current Speed</label>
                  <p>{selectedVessel.speed.toFixed(1)} knots</p>
                </div>
                <div className="detail-item">
                  <label>Course</label>
                  <p>{selectedVessel.course}°</p>
                </div>
                <div className="detail-item">
                  <label>Status</label>
                  <p>
                    <span className={`status-badge status-${selectedVessel.status.toLowerCase()}`}>
                      {selectedVessel.status}
                    </span>
                  </p>
                </div>
                <div className="detail-item">
                  <label>Position</label>
                  <p>{selectedVessel.lat.toFixed(4)}, {selectedVessel.lng.toFixed(4)}</p>
                </div>
                <div className="detail-item">
                  <label>Last Update</label>
                  <p>{new Date().toLocaleTimeString()}</p>
                </div>
              </div>
              
              <div className="vessel-actions">
                <button 
                  className="btn btn-primary"
                  onClick={handleViewHistory}
                >
                  <i className="fas fa-history"></i> View History
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={handleSetAlert}
                >
                  <i className="fas fa-bell"></i> Set Alert
                </button>
                <button 
                  className="btn btn-outline"
                  onClick={handleExportTrack}
                >
                  <i className="fas fa-download"></i> Export Track
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="tracking-stats">
        <div className="stat-card">
          <h4>Active Vessels</h4>
          <p className="stat-number">{vessels.length}</p>
        </div>
        <div className="stat-card">
          <h4>Underway</h4>
          <p className="stat-number">{vessels.filter(v => v.status === 'Underway').length}</p>
        </div>
        <div className="stat-card">
          <h4>Avg Speed</h4>
          <p className="stat-number">
            {(vessels.reduce((sum, v) => sum + v.speed, 0) / vessels.length).toFixed(1)} kn
          </p>
        </div>
        <div className="stat-card">
          <h4>Update Frequency</h4>
          <p className="stat-number">3 sec</p>
        </div>
      </div>
    </div>
  );
};

// Default Vessels List Component
const VesselsHome = () => {
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  
  useEffect(() => {
    // Mock data - replace with API call
    setTimeout(() => {
      const mockVessels = [
        { id: 1, name: 'Ocean Voyager', type: 'Container Ship', status: 'At Sea', imo: 'IMO1234567', 
          flag: 'Singapore', destination: 'Rotterdam', eta: '2024-01-25' },
        { id: 2, name: 'Maritime Express', type: 'Tanker', status: 'Docked', imo: 'IMO7654321',
          flag: 'Panama', destination: 'Singapore', eta: '2024-01-20' },
        { id: 3, name: 'Blue Horizon', type: 'Bulk Carrier', status: 'In Port', imo: 'IMO9876543',
          flag: 'Liberia', destination: 'Shanghai', eta: '2024-01-22' },
        { id: 4, name: 'Pacific Star', type: 'Cruise Ship', status: 'At Sea', imo: 'IMO4567890',
          flag: 'Bahamas', destination: 'Sydney', eta: '2024-01-30' },
        { id: 5, name: 'Atlantic Trader', type: 'Container Ship', status: 'Anchored', imo: 'IMO2345678',
          flag: 'Marshall Islands', destination: 'Los Angeles', eta: '2024-01-18' },
      ];
      setVessels(mockVessels);
      setLoading(false);
    }, 1000);
  }, []);
  
  // Button Handlers
  const handleAddVessel = () => {
    const vesselName = prompt('🚢 Add New Vessel\n\nEnter vessel name:', 'New Vessel');
    if (vesselName) {
      const vesselType = prompt('Enter vessel type:', 'Container Ship');
      const imoNumber = prompt('Enter IMO number:', 'IMO' + Math.floor(Math.random() * 10000000));
      
      if (vesselType && imoNumber) {
        const newVessel = {
          id: vessels.length + 1,
          name: vesselName,
          type: vesselType,
          status: 'At Sea',
          imo: imoNumber,
          flag: 'Unknown',
          destination: 'To be determined',
          eta: 'N/A'
        };
        
        setVessels(prev => [...prev, newVessel]);
        alert(`✅ New vessel "${vesselName}" added successfully!`);
      }
    }
  };

  const handleFilterVessels = () => {
    const filterType = prompt('🔍 Filter Vessels\n\nFilter by:\n1. Type\n2. Status\n3. Flag\n4. Destination', 'Type');
    if (filterType) {
      const filterValue = prompt(`Enter ${filterType.toLowerCase()} to filter by:`, 'Container');
      if (filterValue) {
        alert(`✅ Filter applied: ${filterType} = ${filterValue}\n\nShowing ${vessels.filter(v => 
          filterType === 'Type' ? v.type.includes(filterValue) :
          filterType === 'Status' ? v.status.includes(filterValue) :
          filterType === 'Flag' ? v.flag.includes(filterValue) :
          v.destination.includes(filterValue)
        ).length} matching vessels`);
      }
    }
  };

  const handleExportVessels = () => {
    const format = prompt('📤 Export Vessels\n\nSelect format:\n1. CSV\n2. JSON\n3. Excel\n4. PDF', 'CSV');
    if (format) {
      alert(`✅ Vessels exported successfully!\n\nFormat: ${format}\nTotal vessels: ${vessels.length}\n\nFile download started.`);
    }
  };

  const handleViewDetails = (vesselId, e) => {
    if (e) e.stopPropagation();
    const vessel = vessels.find(v => v.id === vesselId);
    if (vessel) {
      alert(`🔍 Viewing Vessel Details\n\n🚢 Name: ${vessel.name}\n📋 Type: ${vessel.type}\n🚩 Flag: ${vessel.flag}\n📊 Status: ${vessel.status}\n🎯 Destination: ${vessel.destination}\n📅 ETA: ${vessel.eta}\n\nClick OK to navigate to full details page.`);
      navigate(`/vessels/details/${vesselId}`);
    }
  };

  const handleTrackVessel = (vesselId, e) => {
    if (e) e.stopPropagation();
    const vessel = vessels.find(v => v.id === vesselId);
    if (vessel) {
      alert(`📍 Tracking Vessel: ${vessel.name}\n\nOpening live tracking for this vessel...`);
      navigate('/vessels/tracking');
    }
  };

  const handleEditVessel = (vesselId, e) => {
    if (e) e.stopPropagation();
    const vessel = vessels.find(v => v.id === vesselId);
    if (vessel) {
      const newName = prompt(`✏️ Edit Vessel: ${vessel.name}\n\nEnter new name:`, vessel.name);
      if (newName) {
        setVessels(prev => prev.map(v => 
          v.id === vesselId ? { ...v, name: newName } : v
        ));
        alert(`✅ Vessel updated to: ${newName}`);
      }
    }
  };
  
  const filteredVessels = vessels.filter(vessel =>
    vessel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vessel.imo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vessel.type.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const getStatusColor = (status) => {
    switch(status) {
      case 'At Sea': return '#4caf50';
      case 'Docked': return '#2196f3';
      case 'In Port': return '#ff9800';
      case 'Anchored': return '#9c27b0';
      default: return '#9e9e9e';
    }
  };

  return (
    <div className="vessels-home">
      <div className="vessels-header">
        <h1>Vessels Management</h1>
        <p>Monitor and manage all maritime vessels in the system</p>
      </div>
      
      <div className="vessels-controls">
        <div className="search-box">
          <i className="fas fa-search"></i>
          <input
            type="text"
            placeholder="Search vessels by name, IMO, or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => setSearchTerm('')}
              title="Clear search"
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>
        
        <div className="action-buttons">
          <button 
            className="btn btn-primary"
            onClick={handleAddVessel}
          >
            <i className="fas fa-plus"></i> Add Vessel
          </button>
          <button 
            className="btn btn-outline"
            onClick={handleFilterVessels}
          >
            <i className="fas fa-filter"></i> Filter
          </button>
          <button 
            className="btn btn-outline"
            onClick={handleExportVessels}
          >
            <i className="fas fa-download"></i> Export
          </button>
        </div>
      </div>
      
      {loading ? (
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading vessels...</p>
        </div>
      ) : (
        <>
          <div className="vessels-table-container">
            <table className="vessels-main-table">
              <thead>
                <tr>
                  <th>Vessel Name</th>
                  <th>Type</th>
                  <th>IMO</th>
                  <th>Flag</th>
                  <th>Status</th>
                  <th>Destination</th>
                  <th>ETA</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVessels.map(vessel => (
                  <tr key={vessel.id}>
                    <td>
                      <div className="vessel-name-cell">
                        <i className="fas fa-ship"></i>
                        <div className="vessel-name-info">
                          <strong>{vessel.name}</strong>
                          <small>ID: {vessel.id}</small>
                        </div>
                      </div>
                    </td>
                    <td>{vessel.type}</td>
                    <td>{vessel.imo}</td>
                    <td>
                      <span className="flag-badge">
                        <i className="fas fa-flag"></i> {vessel.flag}
                      </span>
                    </td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(vessel.status) }}
                      >
                        {vessel.status}
                      </span>
                    </td>
                    <td>{vessel.destination}</td>
                    <td>{vessel.eta}</td>
                    <td>
                      <div className="action-buttons-small">
                        <button 
                          className="btn btn-sm btn-outline"
                          onClick={(e) => handleViewDetails(vessel.id, e)}
                        >
                          <i className="fas fa-eye"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline"
                          onClick={(e) => handleTrackVessel(vessel.id, e)}
                        >
                          <i className="fas fa-satellite"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-outline"
                          onClick={(e) => handleEditVessel(vessel.id, e)}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredVessels.length === 0 && (
            <div className="no-results">
              <i className="fas fa-ship fa-3x"></i>
              <h3>No vessels found</h3>
              <p>Try adjusting your search terms</p>
              <button 
                className="btn btn-outline"
                onClick={() => setSearchTerm('')}
              >
                Clear Search
              </button>
            </div>
          )}
        </>
      )}
      
      <div className="vessels-stats">
        <div className="stat-card">
          <h4>Total Vessels</h4>
          <p className="stat-number">{vessels.length}</p>
          <p className="stat-label">Registered</p>
        </div>
        <div className="stat-card">
          <h4>At Sea</h4>
          <p className="stat-number">{vessels.filter(v => v.status === 'At Sea').length}</p>
          <p className="stat-label">Currently sailing</p>
        </div>
        <div className="stat-card">
          <h4>In Port</h4>
          <p className="stat-number">{vessels.filter(v => v.status === 'In Port' || v.status === 'Docked').length}</p>
          <p className="stat-label">In port operations</p>
        </div>
        <div className="stat-card">
          <h4>Countries</h4>
          <p className="stat-number">{new Set(vessels.map(v => v.flag)).size}</p>
          <p className="stat-label">Different flags</p>
        </div>
      </div>
    </div>
  );
};

// Map View Component
const VesselMap = () => {
  const handleViewMap = () => {
    alert('🗺️ Opening Interactive Map\n\nFeatures:\n• Real-time vessel positions\n• Port locations\n• Shipping routes\n• Weather overlay\n• Zone monitoring');
  };

  const handleLegend = () => {
    alert('📋 Map Legend\n\n🚢 Blue ship = Underway vessels\n⚓ Gray ship = Docked vessels\n⚠️ Red ship = Alert/Issue\n📍 Green dot = Ports\n🟡 Yellow zone = Restricted areas');
  };

  const handleLayers = () => {
    alert('🎛️ Map Layers\n\nAvailable layers:\n• Vessel positions\n• Port boundaries\n• Shipping lanes\n• Weather radar\n• Sea temperature\n• Wind patterns\n• Currents');
  };

  return (
    <div className="card">
      <h1><i className="fas fa-map-marked-alt"></i> Vessel Map View</h1>
      <p>Interactive map showing vessel positions worldwide</p>
      <div style={{textAlign: 'center', padding: '50px'}}>
        <i className="fas fa-globe-americas fa-3x" style={{color: '#2196f3', marginBottom: '20px'}}></i>
        <h3>Interactive Map</h3>
        <p>This would display an interactive map with vessel positions, routes, and port information.</p>
        <div className="map-controls" style={{marginTop: '30px', display: 'flex', gap: '10px', justifyContent: 'center'}}>
          <button className="btn btn-primary" onClick={handleViewMap}>
            <i className="fas fa-map"></i> View Full Map
          </button>
          <button className="btn btn-outline" onClick={handleLegend}>
            <i className="fas fa-list"></i> Show Legend
          </button>
          <button className="btn btn-outline" onClick={handleLayers}>
            <i className="fas fa-layer-group"></i> Layers
          </button>
        </div>
        <div className="map-legend" style={{marginTop: '30px'}}>
          <div className="legend-item"><div className="legend-dot underway"></div> Underway</div>
          <div className="legend-item"><div className="legend-dot docked"></div> Docked</div>
          <div className="legend-item"><div className="legend-dot port"></div> Port</div>
        </div>
      </div>
    </div>
  );
};

// Vessels Layout Component
const VesselsLayout = () => {
  const location = useLocation();
  
  return (
    <div className="vessels-container">
      <VesselsNavigation />
      <div className="vessels-content">
        <Outlet />
      </div>
      
      {/* Show breadcrumb */}
      <div className="vessels-breadcrumb">
        <Link to="/vessels">Vessels</Link>
        {location.pathname !== '/vessels' && location.pathname !== '/vessels/' && (
          <>
            <i className="fas fa-chevron-right"></i>
            <span>
              {location.pathname.includes('details') && 'Details'}
              {location.pathname.includes('company') && 'Company View'}
              {location.pathname.includes('insurer') && 'Insurer View'}
              {location.pathname.includes('port-authority') && 'Port Authority'}
              {location.pathname.includes('map') && 'Map View'}
              {location.pathname.includes('tracking') && 'Live Tracking'}
              {location.pathname.includes('list') && 'List View'}
            </span>
          </>
        )}
      </div>
    </div>
  );
};

// Main Vessels Component with Routes
const Vessels = () => {
  return (
    <Routes>
      <Route path="/" element={<VesselsLayout />}>
        <Route index element={<VesselsHome />} />
        <Route path="list" element={<VesselsHome />} />
        <Route path="details" element={<VesselDetails />} />
        <Route path="details/:id" element={<VesselDetails />} />
        <Route path="company-view" element={<CompanyView />} />
        <Route path="insurer-view" element={<InsurerView />} />
        <Route path="port-authority-view" element={<PortAuthorityView />} />
        <Route path="map" element={<VesselMap />} />
        <Route path="tracking" element={<LiveTracking />} />
      </Route>
    </Routes>
  );
};

export default Vessels;