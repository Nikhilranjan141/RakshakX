import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-logo">🛡 Rakshak<span className="highlight">X</span></div>
      <div className="navbar-links">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/simulator">Simulator</Link>
        <Link className="nav-link" to="/results">XAI</Link>
        <Link className="nav-link" to="/dashboard">Dashboard</Link>
        {isLoggedIn ? (
          <button className="nav-button" onClick={logout}>Logout</button>
        ) : (
          <Link className="nav-button" to="/login">Login</Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
