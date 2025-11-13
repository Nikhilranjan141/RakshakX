import React, { useEffect, useState } from "react";
import "./CommunityDashboard.css";

const CommunityDashboard = () => {
  const [stats, setStats] = useState({
    patternsLearned: 15,
    lastUpdate: "2 min ago",
    activeBanks: 42,
    edgeUpdates: 128,
  });

  const [alerts, setAlerts] = useState([
    { id: 1, type: "Phishing Campaign", severity: "High", desc: "New phishing pattern spreading in SE Asia; cross-bank model synced." },
    { id: 2, type: "Zero-Day Malware", severity: "Critical", desc: "Malware strain flagged by Edge AI nodes. Patch distributed." },
    { id: 3, type: "Velocity Attack", severity: "Medium", desc: "Unusual transaction velocity detected in 3 financial clusters." },
    { id: 4, type: "Credential Stuffing", severity: "Low", desc: "Detected via community IP reputation system." },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        patternsLearned: prev.patternsLearned + Math.floor(Math.random() * 2),
        edgeUpdates: prev.edgeUpdates + Math.floor(Math.random() * 3),
        lastUpdate: new Date().toLocaleTimeString(),
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getSeverityClass = (s) => {
    switch (s.toLowerCase()) {
      case "critical":
        return "alert-critical";
      case "high":
        return "alert-high";
      case "medium":
        return "alert-medium";
      default:
        return "alert-low";
    }
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>🌍 Community Fraud Intelligence Network</h1>
        <p className="subtitle">
          Real-time collaboration & adaptive defense via AI-powered sharing
        </p>
      </header>

      {/* ---- STATS GRID ---- */}
      <section className="stats-section">
        <div className="stat-card pulse">
          <h3>Patterns Learned</h3>
          <p className="stat-number">{stats.patternsLearned}</p>
          <span className="muted">today</span>
        </div>
        <div className="stat-card">
          <h3>Last Update</h3>
          <p className="stat-number small">{stats.lastUpdate}</p>
          <span className="muted">AI Cloud Sync</span>
        </div>
        <div className="stat-card">
          <h3>Active Banks</h3>
          <p className="stat-number">{stats.activeBanks}</p>
          <span className="muted">network members</span>
        </div>
        <div className="stat-card">
          <h3>Edge Updates</h3>
          <p className="stat-number">{stats.edgeUpdates}</p>
          <span className="muted">last 24 hrs</span>
        </div>
      </section>

      {/* ---- MAP SIMULATION ---- */}
      <section className="map-section card">
        <h2>🧭 Global Threat Map</h2>
        <p className="muted">Simulated network activity clusters</p>
        <div className="map-grid">
          {[...Array(100)].map((_, i) => (
            <div key={i} className={`map-dot ${i % 17 === 0 ? "active" : ""}`} />
          ))}
        </div>
      </section>

      {/* ---- ALERT FEED ---- */}
      <section className="alerts-section card">
        <h2>🚨 Community Intelligence Alerts</h2>
        <ul className="alerts-list">
          {alerts.map((alert) => (
            <li key={alert.id} className={`alert-item ${getSeverityClass(alert.severity)}`}>
              <div className="alert-head">
                <strong>[{alert.severity}] {alert.type}</strong>
              </div>
              <p>{alert.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- ACTION PANEL ---- */}
      <section className="actions-section card">
        <h2>⚙️ Community Actions</h2>
        <div className="action-buttons">
          <button className="secondary-button">Share New Pattern</button>
          <button className="secondary-button">Sync Edge AI Nodes</button>
          <button className="secondary-button">View Collaboration Logs</button>
          <button className="primary-button">Generate Intelligence Report</button>
        </div>
      </section>

      {/* ---- INSIGHT BOX ---- */}
      <section className="insight-section card">
        <h2>🧠 Network AI Insight</h2>
        <p>
          “The hybrid model recently identified <b>cross-device fraud ring</b> using behavioural correlation.
          Adaptive signature propagated to all connected banks.”
        </p>
        <p className="muted">Last insight update: {stats.lastUpdate}</p>
      </section>
    </div>
  );
};

export default CommunityDashboard;
