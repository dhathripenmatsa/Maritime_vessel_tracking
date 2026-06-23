// // src/App.js
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import './App.css';

// // Pages
// import Login from "./components/auth/Login";
// import Register from "./components/auth/Register";
// import Profile from "./components/Profile";
// import Home from './pages/Home';
// import Dashboard from './pages/Dashboard';
// import Vessels from './pages/Vessels';
// import VesselDetails from './pages/VesselDetails';
// import CompanyView from './pages/CompanyView';
// import InsurerView from './pages/InsurerView';
// import PortAuthorityView from './pages/PortAuthorityView';
// import AdminPanelPage from './pages/AdminPanelPage';
// import ReplayPage from './pages/ReplayPage';
// import PortDashboardPage from './pages/PortDashboardPage';

// // Components - Check if Navigation exists, if not create simple one
// // Since your structure doesn't show a main Navigation component, let's create one

// const Navigation = () => {
//   return (
//     <nav className="app-navigation">
//       <div className="nav-container">
//         <div className="nav-brand">
//           <i className="fas fa-ship"></i>
//           <span>Maritime Tracker</span>
//         </div>
//         <div className="nav-links">
//           <a href="/" className="nav-link">
//             <i className="fas fa-home"></i>
//             <span>Home</span>
//           </a>
//           <a href="/dashboard" className="nav-link">
//             <i className="fas fa-tachometer-alt"></i>
//             <span>Dashboard</span>
//           </a>
//           <a href="/vessels" className="nav-link">
//             <i className="fas fa-ship"></i>
//             <span>Vessels</span>
//           </a>
//           <a href="/replay" className="nav-link">
//             <i className="fas fa-history"></i>
//             <span>Replay</span>
//           </a>
//           <a href="/admin" className="nav-link">
//             <i className="fas fa-cog"></i>
//             <span>Admin</span>
//           </a>
//         </div>
//         <div className="nav-user">
//           <div className="user-avatar">A</div>
//           <span>Admin</span>
//         </div>
//       </div>
//     </nav>
//   );
// };

// function App() {
//   return (
//     <Router>
//       <div className="App">
//         <Navigation />
        
//         <main className="main-content">
//           <Routes>
//             {/* Redirect root to home */}
//             <Route path="/" element={<Navigate to="/home" replace />} />
            
//             {/* Main Pages */}
//             <Route path="/" element={<Login />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/register" element={<Register />} />
//             <Route path="/profile" element={<Profile />} />
//             <Route path="/home" element={<Home />} />
//             <Route path="/dashboard" element={<Dashboard />} />
//             <Route path="/replay" element={<ReplayPage />} />
//             <Route path="/admin" element={<AdminPanelPage />} />
//             <Route path="/port-dashboard" element={<PortDashboardPage />} />
            
//             {/* Vessels Section with nested routes */}
//             <Route path="/vessels/*" element={<Vessels />} />
            
//             {/* Direct routes for individual pages */}
//             <Route path="/vessel-details/:id?" element={<VesselDetails />} />
//             <Route path="/company-view" element={<CompanyView />} />
//             <Route path="/insurer-view" element={<InsurerView />} />
//             <Route path="/port-authority-view" element={<PortAuthorityView />} />
            
//             {/* 404 Page - Redirect to Home */}
//             <Route path="*" element={<Navigate to="/home" replace />} />
//           </Routes>
//         </main>
        
//         <footer className="app-footer">
//           <div className="footer-content">
//             <p>Maritime Vessel Tracking System © {new Date().getFullYear()}</p>
//             <div className="footer-links">
//               <span>Version: Beta 1.0</span>
//               <span> | </span>
//               <a href="/privacy">Privacy</a>
//               <span> | </span>
//               <a href="/terms">Terms</a>
//               <span> | </span>
//               <a href="/contact">Contact</a>
//             </div>
//           </div>
//         </footer>
//       </div>
//     </Router>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import './App.css';

// Pages
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Profile from "./components/Profile";
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Vessels from './pages/Vessels';
import VesselDetails from './pages/VesselDetails';
import CompanyView from './pages/CompanyView';
import InsurerView from './pages/InsurerView';
import PortAuthorityView from './pages/PortAuthorityView';
import AdminPanelPage from './pages/AdminPanelPage';
import ReplayPage from './pages/ReplayPage';
import PortDashboardPage from './pages/PortDashboardPage';

import { isAuthenticated, logout } from "./services/authService";

// Navigation Component
const Navigation = () => {

  const loggedIn = isAuthenticated();

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  return (
    <nav className="app-navigation">
      <div className="nav-container">

        <div className="nav-brand">
          🚢 Maritime Tracker
        </div>

        <div className="nav-links">

          <Link to="/home" className="nav-link">Home</Link>

          {loggedIn && (
            <>
              <Link to="/profile" className="nav-link">Profile</Link>
              <Link to="/dashboard" className="nav-link">Dashboard</Link>
              <Link to="/vessels" className="nav-link">Vessels</Link>
              <Link to="/replay" className="nav-link">Replay</Link>
              <Link to="/admin" className="nav-link">Admin</Link>
            </>
          )}

          {!loggedIn && (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </>
          )}

        </div>

        {loggedIn && (
          <div className="nav-user">
            <div className="user-avatar">👤</div>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}

      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="App">

        <Navigation />

        <main className="main-content">
          <Routes>

            <Route path="/" element={<Navigate to="/home" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/profile" element={<Profile />} />
            <Route path="/home" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/replay" element={<ReplayPage />} />
            <Route path="/admin" element={<AdminPanelPage />} />
            <Route path="/port-dashboard" element={<PortDashboardPage />} />

            <Route path="/vessels/*" element={<Vessels />} />
            <Route path="/vessel-details/:id?" element={<VesselDetails />} />
            <Route path="/company-view" element={<CompanyView />} />
            <Route path="/insurer-view" element={<InsurerView />} />
            <Route path="/port-authority-view" element={<PortAuthorityView />} />

            <Route path="*" element={<Navigate to="/home" replace />} />

          </Routes>
        </main>

        <footer className="app-footer">
          <div className="footer-content">
            <p>Maritime Vessel Tracking System © {new Date().getFullYear()}</p>
          </div>
        </footer>

      </div>
    </Router>
  );
}

export default App;
