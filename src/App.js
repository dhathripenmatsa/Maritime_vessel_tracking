import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./components/auth/Login";
import Register from "./components/auth/Register";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Vessels from "./pages/Vessels";
import VesselDetails from "./pages/VesselDetails"; // ✅ ADD THIS

import "./styles/global.css";
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Vessel Search Map */}
        <Route path="/vessels" element={<Vessels />} />

        {/* ✅ Vessel Details Page (REQUIRED) */}
        <Route path="/vessels/:id" element={<VesselDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
