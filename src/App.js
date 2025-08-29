import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Components/Navbar.css";

// Import your components
import LoginPage from "./Components/Login";
import AddPage from "./Components/Add";
import HomePage from "./Components/HomePage";
import Home from "./Components/Home";
import RegisterPage from "./Components/RegisterPage";
import ManagePage from "./Components/Mange"; // Fixed: Using correct file name


const App = () => {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{
        background: 'rgba(22, 28, 36, 0.95)',
        backdropFilter: 'blur(8px)',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
      }}>
        <div className="container">
          <Link className="navbar-brand d-flex align-items-center" to="/" style={{ gap: '8px' }}>
            <img 
              src="/camera-icon.png" 
              alt="LensRent" 
              style={{ 
                width: '32px', 
                height: '32px',
                filter: 'brightness(0) invert(1)'
              }} 
            />
            <span className="fw-bold fs-4" style={{ color: '#fff', letterSpacing: '0.5px' }}>
              ITS_CAPTURED
            </span>
          </Link>
          
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            style={{ border: 'none' }}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto" style={{ gap: '8px' }}>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/" style={{ color: '#fff', fontWeight: '500' }}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/dashboard" style={{ color: '#fff', fontWeight: '500' }}>
                  Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/add" style={{ color: '#fff', fontWeight: '500' }}>
                  Add Camera
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link px-3" to="/manage" style={{ color: '#fff', fontWeight: '500' }}>
                  Manage
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className="nav-link px-3" 
                  to="/login"
                  style={{ 
                    color: '#fff',
                    fontWeight: '500',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '8px',
                    marginLeft: '8px'
                  }}
                >
                  Login
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className="nav-link px-3" 
                  to="/register"
                  style={{ 
                    color: '#fff',
                    fontWeight: '500',
                    background: 'rgba(99, 102, 241, 0.9)',
                    borderRadius: '8px',
                    marginLeft: '4px'
                  }}
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<HomePage />} />
        <Route path="/add" element={<AddPage />} />
        <Route path="/manage" element={<ManagePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </Router>
  );
};

export default App;
