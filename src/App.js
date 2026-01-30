// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Vessels from './pages/Vessels';
import VesselDetails from './pages/VesselDetails';
import PortDashboardPage from './pages/PortDashboardPage';
import AlertBell from './components/notifications/AlertBell';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navigation Header */}
        <header className="app-header">
          <div className="header-content">
            {/* Logo/Brand */}
            <div className="header-brand">
              <Link to="/" className="brand-link">
                <span className="brand-icon">🚢</span>
                <span className="brand-text">Maritime Vessel Tracking</span>
                <span className="brand-beta">BETA</span>
              </Link>
            </div>

            {/* Main Navigation */}
            <nav className="main-nav">
              <Link to="/" className="nav-link">
                <span className="nav-icon">🏠</span>
                <span className="nav-text">Home</span>
              </Link>
              
              <Link to="/dashboard" className="nav-link">
                <span className="nav-icon">📊</span>
                <span className="nav-text">Dashboard</span>
              </Link>
              
              <Link to="/vessels" className="nav-link">
                <span className="nav-icon">🚢</span>
                <span className="nav-text">Vessels</span>
              </Link>
              
              {/* Note: If you have a Map page, uncomment this */}
              {/* <Link to="/map" className="nav-link">
                <span className="nav-icon">🗺️</span>
                <span className="nav-text">Map</span>
              </Link> */}
              
              {/* NEW: Port Dashboard Link */}
              <Link to="/ports" className="nav-link port-link">
                <span className="nav-icon">🏛️</span>
                <span className="nav-text">Port Dashboard</span>
              </Link>
            </nav>

            {/* Right-side Actions */}
            <div className="header-actions">
              <AlertBell />
              <div className="user-menu">
                <button className="user-btn">
                  <span className="user-icon">👤</span>
                  <span className="user-name">User</span>
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vessels" element={<Vessels />} />
            <Route path="/vessels/:id" element={<VesselDetails />} />
            <Route path="/ports" element={<PortDashboardPage />} />
            <Route path="/ports/:portId" element={<PortDashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="app-footer">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Maritime Vessel Tracking</h4>
              <p>Real-time vessel monitoring and port operations dashboard</p>
              <p className="footer-version">Version: DEC-25 BETA</p>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/vessels" className="footer-link">Vessel List</Link>
              <Link to="/ports" className="footer-link">Port Dashboard</Link>
              <Link to="/dashboard" className="footer-link">System Dashboard</Link>
            </div>
            
            <div className="footer-section">
              <h4>Development</h4>
              <p>Milestone 3: Port Operations & Safety</p>
              <p className="footer-disclaimer">
                ⚠️ This is a demonstration system. Data shown is simulated.
              </p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2024 Maritime Vessel Tracking System. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;