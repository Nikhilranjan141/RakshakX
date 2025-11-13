import React from "react";

const Dashboard = () => {
  return (
    <div className="page-center">
      <h1 className="title">Community Fraud Intelligence</h1>
      <p className="muted">Aggregate, anonymized insights shared across partner institutions.</p>

      <div className="stats-grid">
        <div className="stat-card"><div className="stat-number">99.2%</div><div>Detection Accuracy</div></div>
        <div className="stat-card"><div className="stat-number">420+</div><div>Partner Nodes</div></div>
        <div className="stat-card"><div className="stat-number">1.6s</div><div>Avg Response Time</div></div>
      </div>
    </div>
  );
};

export default Dashboard;
