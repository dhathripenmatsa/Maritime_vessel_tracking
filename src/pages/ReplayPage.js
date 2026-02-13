// src/pages/ReplayPage.js
import React, { useState, useRef, useEffect } from 'react';
import './ReplayPage.css';

const ReplayPage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(100); // 100 seconds total
  const [speed, setSpeed] = useState(1);
  const [selectedVessel, setSelectedVessel] = useState(null);
  const [showControls, setShowControls] = useState(true);
  const [showRoute, setShowRoute] = useState(true);
  const [showMarkers, setShowMarkers] = useState(true);
  
  const timelineRef = useRef(null);
  const playIntervalRef = useRef(null);
  
  // Mock vessels data for replay
  const vessels = [
    { id: 1, name: 'Ocean Voyager', mmsi: '123456789', type: 'Container Ship', 
      lat: 1.3521, lng: 103.8198, course: 45, speed: 12.5, timestamp: '2024-01-15 10:30:00' },
    { id: 2, name: 'Maritime Express', mmsi: '987654321', type: 'Tanker',
      lat: 1.2621, lng: 103.8198, course: 120, speed: 8.2, timestamp: '2024-01-15 10:30:00' },
    { id: 3, name: 'Blue Horizon', mmsi: '456789123', type: 'Bulk Carrier',
      lat: 1.4521, lng: 103.7198, course: 90, speed: 10.1, timestamp: '2024-01-15 10:30:00' },
  ];
  
  // Mock route points for selected vessel
  const routePoints = [
    { time: 0, lat: 1.2521, lng: 103.8198 },
    { time: 20, lat: 1.3021, lng: 103.8698 },
    { time: 40, lat: 1.3521, lng: 103.9198 },
    { time: 60, lat: 1.4021, lng: 103.9698 },
    { time: 80, lat: 1.4521, lng: 104.0198 },
    { time: 100, lat: 1.5021, lng: 104.0698 },
  ];

  useEffect(() => {
    // Clean up interval on unmount
    return () => {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    };
  }, []);

  const handlePlayPause = () => {
    if (isPlaying) {
      // Pause
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
      setIsPlaying(false);
    } else {
      // Play
      setIsPlaying(true);
      playIntervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            clearInterval(playIntervalRef.current);
            setIsPlaying(false);
            return 0;
          }
          return prev + speed;
        });
      }, 1000);
    }
  };

  const handleStop = () => {
    if (playIntervalRef.current) {
      clearInterval(playIntervalRef.current);
    }
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleTimelineClick = (e) => {
    if (timelineRef.current) {
      const rect = timelineRef.current.getBoundingClientRect();
      const clickPosition = e.clientX - rect.left;
      const newTime = (clickPosition / rect.width) * duration;
      setCurrentTime(Math.max(0, Math.min(duration, newTime)));
    }
  };

  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed);
    if (isPlaying) {
      handleStop();
      setTimeout(handlePlayPause, 100);
    }
  };

  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentPosition = () => {
    // Find position based on current time in replay
    for (let i = 0; i < routePoints.length - 1; i++) {
      if (currentTime >= routePoints[i].time && currentTime <= routePoints[i + 1].time) {
        const ratio = (currentTime - routePoints[i].time) / (routePoints[i + 1].time - routePoints[i].time);
        const lat = routePoints[i].lat + (routePoints[i + 1].lat - routePoints[i].lat) * ratio;
        const lng = routePoints[i].lng + (routePoints[i + 1].lng - routePoints[i].lng) * ratio;
        return { lat, lng };
      }
    }
    return routePoints[0];
  };

  const currentPosition = getCurrentPosition();

  return (
    <div className="replay-page">
      <div className="replay-header">
        <h1><i className="fas fa-history"></i> Route Replay</h1>
        <p>Replay historical vessel routes and analyze movements</p>
      </div>

      <div className="replay-content">
        <div className="replay-main">
          <div className="map-container">
            <div className="map-header">
              <h3><i className="fas fa-map"></i> Vessel Movement Map</h3>
              <div className="map-controls">
                <button 
                  className={`btn btn-sm ${showRoute ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setShowRoute(!showRoute)}
                >
                  <i className="fas fa-route"></i> Route
                </button>
                <button 
                  className={`btn btn-sm ${showMarkers ? 'btn-primary' : 'btn-outline'}`}
                  onClick={() => setShowMarkers(!showMarkers)}
                >
                  <i className="fas fa-map-marker-alt"></i> Markers
                </button>
              </div>
            </div>
            
            <div className="map-view">
              {/* This would be replaced with an actual map component like Leaflet or Google Maps */}
              <div className="mock-map">
                <div className="map-grid">
                  {/* Simulated map grid */}
                  {Array.from({ length: 10 }).map((_, i) => (
                    <div key={i} className="grid-row">
                      {Array.from({ length: 10 }).map((_, j) => (
                        <div key={j} className="grid-cell"></div>
                      ))}
                    </div>
                  ))}
                  
                  {/* Route line */}
                  {showRoute && (
                    <div className="route-line">
                      {routePoints.map((point, index) => (
                        <div 
                          key={index}
                          className="route-point"
                          style={{
                            left: `${(point.lng - 103.7) * 100}%`,
                            top: `${(point.lat - 1.2) * 100}%`,
                          }}
                        ></div>
                      ))}
                      <div className="route-path"></div>
                    </div>
                  )}
                  
                  {/* Current vessel position */}
                  <div 
                    className="current-position"
                    style={{
                      left: `${(currentPosition.lng - 103.7) * 100}%`,
                      top: `${(currentPosition.lat - 1.2) * 100}%`,
                    }}
                  >
                    <i className="fas fa-ship"></i>
                  </div>
                  
                  {/* Vessel markers */}
                  {showMarkers && vessels.map(vessel => (
                    <div 
                      key={vessel.id}
                      className={`vessel-marker ${selectedVessel?.id === vessel.id ? 'selected' : ''}`}
                      style={{
                        left: `${(vessel.lng - 103.7) * 100}%`,
                        top: `${(vessel.lat - 1.2) * 100}%`,
                        transform: `rotate(${vessel.course}deg)`,
                      }}
                      onClick={() => setSelectedVessel(vessel)}
                    >
                      <i className="fas fa-ship"></i>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="map-legend">
                <div className="legend-item">
                  <div className="legend-icon current"><i className="fas fa-ship"></i></div>
                  <span>Current Position</span>
                </div>
                <div className="legend-item">
                  <div className="legend-icon vessel"><i className="fas fa-ship"></i></div>
                  <span>Other Vessels</span>
                </div>
                <div className="legend-item">
                  <div className="legend-icon route"></div>
                  <span>Historical Route</span>
                </div>
              </div>
            </div>
          </div>

          <div className="timeline-section">
            <div className="timeline-header">
              <h4>Timeline</h4>
              <div className="current-time-display">
                {formatTime(currentTime)}
                <span className="total-time"> / {formatTime(duration)}</span>
              </div>
            </div>
            
            <div 
              className="timeline-track" 
              ref={timelineRef}
              onClick={handleTimelineClick}
            >
              <div 
                className="timeline-progress" 
                style={{ width: `${(currentTime / duration) * 100}%` }}
              ></div>
              
              {/* Timeline markers */}
              {routePoints.map((point, index) => (
                <div 
                  key={index}
                  className="timeline-marker"
                  style={{ left: `${(point.time / duration) * 100}%` }}
                  title={`Time: ${formatTime(point.time)}`}
                >
                  <div className="marker-dot"></div>
                  <span className="marker-label">{point.time}s</span>
                </div>
              ))}
              
              <div 
                className="timeline-handle"
                style={{ left: `${(currentTime / duration) * 100}%` }}
              ></div>
            </div>
            
            <div className="timeline-controls">
              <button className="btn btn-sm" onClick={handleStop}>
                <i className="fas fa-stop"></i> Stop
              </button>
              <button className="btn btn-primary btn-sm" onClick={handlePlayPause}>
                {isPlaying ? (
                  <>
                    <i className="fas fa-pause"></i> Pause
                  </>
                ) : (
                  <>
                    <i className="fas fa-play"></i> Play
                  </>
                )}
              </button>
              
              <div className="speed-controls">
                <span>Speed:</span>
                {[0.5, 1, 2, 4].map(s => (
                  <button
                    key={s}
                    className={`btn btn-sm ${speed === s ? 'btn-primary' : 'btn-outline'}`}
                    onClick={() => handleSpeedChange(s)}
                  >
                    {s}x
                  </button>
                ))}
              </div>
              
              <div className="time-input">
                <input
                  type="range"
                  min="0"
                  max={duration}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(parseInt(e.target.value))}
                  className="time-slider"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="replay-sidebar">
          <div className="vessels-list-section">
            <h3><i className="fas fa-ship"></i> Vessels</h3>
            <div className="vessels-list">
              {vessels.map(vessel => (
                <div 
                  key={vessel.id} 
                  className={`vessel-item ${selectedVessel?.id === vessel.id ? 'selected' : ''}`}
                  onClick={() => setSelectedVessel(vessel)}
                >
                  <div className="vessel-icon">
                    <i className="fas fa-ship"></i>
                  </div>
                  <div className="vessel-info">
                    <h4>{vessel.name}</h4>
                    <p className="vessel-type">{vessel.type}</p>
                    <p className="vessel-mmsi">MMSI: {vessel.mmsi}</p>
                  </div>
                  <div className="vessel-status">
                    <span className="speed-badge">{vessel.speed} kn</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {selectedVessel && (
            <div className="vessel-details-section">
              <h3><i className="fas fa-info-circle"></i> Vessel Details</h3>
              <div className="vessel-details">
                <div className="detail-row">
                  <label>Vessel Name</label>
                  <p>{selectedVessel.name}</p>
                </div>
                <div className="detail-row">
                  <label>MMSI</label>
                  <p>{selectedVessel.mmsi}</p>
                </div>
                <div className="detail-row">
                  <label>Type</label>
                  <p>{selectedVessel.type}</p>
                </div>
                <div className="detail-row">
                  <label>Current Speed</label>
                  <p>{selectedVessel.speed} knots</p>
                </div>
                <div className="detail-row">
                  <label>Course</label>
                  <p>{selectedVessel.course}°</p>
                </div>
                <div className="detail-row">
                  <label>Position</label>
                  <p>{currentPosition.lat.toFixed(4)}, {currentPosition.lng.toFixed(4)}</p>
                </div>
                <div className="detail-row">
                  <label>Timestamp</label>
                  <p>{selectedVessel.timestamp}</p>
                </div>
              </div>
              
              <div className="vessel-actions">
                <button className="btn btn-primary">
                  <i className="fas fa-download"></i> Export Route
                </button>
                <button className="btn btn-outline">
                  <i className="fas fa-chart-line"></i> Analyze
                </button>
              </div>
            </div>
          )}

          <div className="replay-settings">
            <h3><i className="fas fa-cog"></i> Settings</h3>
            <div className="settings-list">
              <div className="setting-item">
                <label>
                  <input 
                    type="checkbox" 
                    checked={showControls}
                    onChange={() => setShowControls(!showControls)}
                  />
                  Show Controls
                </label>
              </div>
              <div className="setting-item">
                <label>
                  <input 
                    type="checkbox" 
                    checked={showRoute}
                    onChange={() => setShowRoute(!showRoute)}
                  />
                  Show Route
                </label>
              </div>
              <div className="setting-item">
                <label>
                  <input 
                    type="checkbox" 
                    checked={showMarkers}
                    onChange={() => setShowMarkers(!showMarkers)}
                  />
                  Show Other Vessels
                </label>
              </div>
              <div className="setting-item">
                <label>Date Range</label>
                <div className="date-inputs">
                  <input type="date" defaultValue="2024-01-15" />
                  <span>to</span>
                  <input type="date" defaultValue="2024-01-16" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReplayPage;