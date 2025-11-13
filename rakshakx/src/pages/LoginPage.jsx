import React, { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import "./LoginPage.css";

const LoginPage = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (!success) {
      setError("⚠️ Invalid credentials. Please try admin / admin");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1 className="login-title">🛡 RakshakX Console</h1>
        <p className="login-subtitle">
          Authenticate to access AI-driven fraud detection modules
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="text"
              id="username"
              placeholder=" "
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <label htmlFor="username">Username</label>
          </div>

          <div className="input-group">
            <input
              type="password"
              id="password"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <label htmlFor="password">Password</label>
          </div>

          {error && <p className="error-msg">{error}</p>}

          <button type="submit" className="primary-button large glow-btn">
            Access System
          </button>
        </form>

        <p className="login-note">
          Hint: Use <strong>admin / admin</strong> for demo access
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
