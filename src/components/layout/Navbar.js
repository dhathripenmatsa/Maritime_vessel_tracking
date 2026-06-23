// // components/Navbar.js
// import React from 'react';
// import { Link } from 'react-router-dom';
// import AlertBell from '../notifications/AlertBell'; // Optional: Add notifications
// import './Navbar.css';

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       <div className="navbar-container">
//         {/* Logo/Brand */}
//         <div className="navbar-brand">
//           <Link to="/" className="brand-link">
//             <span className="brand-icon">🚢</span>
//             <span className="brand-text">Maritime Vessel Tracking</span>
//           </Link>
//         </div>

//         {/* Navigation Links */}
//         <div className="navbar-links">
//           <Link to="/" className="nav-link">
//             <span className="nav-icon">🏠</span>
//             <span className="nav-text">Home</span>
//           </Link>
          
//           <Link to="/dashboard" className="nav-link">
//             <span className="nav-icon">📊</span>
//             <span className="nav-text">Dashboard</span>
//           </Link>
          
//           <Link to="/vessels" className="nav-link">
//             <span className="nav-icon">🚢</span>
//             <span className="nav-text">Vessels</span>
//           </Link>
          
//           <Link to="/map" className="nav-link">
//             <span className="nav-icon">🗺️</span>
//             <span className="nav-text">Map</span>
//           </Link>
          
//           {/* NEW PORT DASHBOARD LINK */}
//           <Link to="/ports" className="nav-link port-dashboard-link">
//             <span className="nav-icon">🏛️</span>
//             <span className="nav-text">Port Dashboard</span>
//           </Link>
//         </div>

//         {/* Right-side items (Notifications, User) */}
//         <div className="navbar-right">
//           <AlertBell /> {/* Add the notification bell */}
//           <div className="user-menu">
//             <span className="user-avatar">👤</span>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// components/layout/Navbar.js 
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AlertBell from '../notifications/AlertBell';
import './Navbar.css';

const Navbar = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    setLoggedIn(!!user);
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            <span className="brand-icon">🚢</span>
            <span className="brand-text">Maritime Vessel Tracking</span>
          </Link>
        </div>

        <div className="navbar-links">

          <Link to="/" className="nav-link">
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Home</span>
          </Link>

          {loggedIn && (
            <Link to="/profile" className="nav-link">
              <span className="nav-icon">👤</span>
              <span className="nav-text">Profile</span>
            </Link>
          )}

          <Link to="/dashboard" className="nav-link">
            <span className="nav-icon">📊</span>
            <span className="nav-text">Dashboard</span>
          </Link>

          <Link to="/vessels" className="nav-link">
            <span className="nav-icon">🚢</span>
            <span className="nav-text">Vessels</span>
          </Link>

          <Link to="/map" className="nav-link">
            <span className="nav-icon">🗺️</span>
            <span className="nav-text">Map</span>
          </Link>

          <Link to="/ports" className="nav-link port-dashboard-link">
            <span className="nav-icon">🏛️</span>
            <span className="nav-text">Port Dashboard</span>
          </Link>

        </div>

        <div className="navbar-right">
          <AlertBell />
          <div className="user-menu">
            <span className="user-avatar">👤</span>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
