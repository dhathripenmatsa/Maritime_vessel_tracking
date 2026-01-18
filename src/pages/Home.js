import React from 'react';
import { Link } from 'react-router-dom';
import { getUser } from '../services/authService';
import '../styles/landing.css';

const Home = () => {
  const user = getUser();
  const isLoggedIn = !!user;

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-icon">🚢</div>
          <h1>Maritime Analytics Platform</h1>
          <p>Vess</p>
          <p className="tagline">Real-time Tracking • Port Analytics • Safety Visualization</p>
          
          <div className="cta-buttons">
            <Link to="/login" className="btn btn-primary btn-lg">
              Login / Register
            </Link>
            <Link to="/admin" className="btn btn-secondary btn-lg">
              Admin Panel
            </Link>
            <Link to="/api-test" className="btn btn-secondary btn-lg">
              API Test
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚢</div>
              <h3>Live Vessel Tracking</h3>
              <p>Track vessels globally using AIS data with real-time position updates, route visualization, and detailed metadata.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Port Analytics</h3>
              <p>Analyze port wait times, arrivals/departures, and congestion levels using UNCTAD port statistics and historical data.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Safety Overlays</h3>
              <p>Visualize safety data including storms, piracy zones, accident history from NOAA and maritime safety databases.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <h3>Historical Replay</h3>
              <p>Replay historical vessel movements, analyze patterns, and generate insights from past maritime traffic data.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="capabilities">
        <div className="container">
          <div className="section-title">
            <h2>Platform Capabilities</h2>
          </div>
          <div className="capabilities-grid">
            <div className="capability-item">
              <div className="capability-number">24/7</div>
              <h3>Real-time Tracking</h3>
              <p>Continuous monitoring of global vessel positions with automatic updates every few seconds.</p>
            </div>
            
            <div className="capability-item">
              <div className="capability-number">Global</div>
              <h3>Port Coverage</h3>
              <p>Comprehensive data from major ports worldwide with detailed statistics and analytics.</p>
            </div>
            
            <div className="capability-item">
              <div className="capability-number">Multi-Role</div>
              <h3>Access Control</h3>
              <p>Role-based permissions for different user types including admins, analysts, and viewers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; 2026 Maritime Analytics Platform. All rights reserved.</p>
        <div>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="/contact">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;