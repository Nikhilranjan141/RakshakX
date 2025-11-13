import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

const HomePage = () => {
  const [fraudCount, setFraudCount] = useState(250309);

  // Simulate live fraud counter
  useEffect(() => {
    const interval = setInterval(() => {
      setFraudCount((count) => count + Math.floor(Math.random() * 10));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="title">
            🛡 Rakshak<span className="highlight">X</span>
          </h1>
          <h2 className="subtitle">
            AI-Powered Fraud Detection • Behavioural Biometrics • XAI Transparency
          </h2>

          <p className="tagline">
            Securing Digital Banking with Real-Time Intelligence
          </p>

          <div className="hero-buttons">
            <Link to="/simulator">
              <button className="primary-button large">🚀 Try Simulator</button>
            </Link>
            <Link to="/dashboard">
              <button className="secondary-button large">🌐 View Dashboard</button>
            </Link>
          </div>

          <div className="live-stats">
            <p>
              <strong>{fraudCount.toLocaleString()}</strong> Fraudulent Transactions Prevented
            </p>
          </div>
        </div>

        <div className="hero-illustration">
          <div className="ai-glow"></div>
          <img
            src="/images/ai-network.png"
            alt="AI network visualization"
            className="ai-graphic"
          />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <h2 className="section-title">Core Innovations</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>🧬 Transaction DNA</h3>
            <p>
              Builds a behavioral fingerprint for every user — detecting even subtle fraud patterns.
            </p>
          </div>
          <div className="feature-card">
            <h3>☁️ Hybrid Edge + Cloud AI</h3>
            <p>
              AI runs on-device and in the cloud, ensuring detection even in low-network areas.
            </p>
          </div>
          <div className="feature-card">
            <h3>💓 Behavioural Biometrics</h3>
            <p>
              Analyzes typing speed, mouse movement & stress patterns to detect coercion or pressure.
            </p>
          </div>
          <div className="feature-card">
            <h3>🔍 Explainable AI (XAI)</h3>
            <p>
              Provides clear, human-readable reasoning for each flagged transaction.
            </p>
          </div>
          <div className="feature-card">
            <h3>🌐 Community Intelligence</h3>
            <p>
              Shares anonymized fraud patterns across institutions to stop new attacks instantly.
            </p>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY SECTION */}
      <section className="tech-section">
        <div className="tech-text">
          <h2>How RakshakX Works</h2>
          <p>
            RakshakX combines <strong>Edge AI</strong> and <strong>Behavioural Analysis</strong> to detect fraud 
            before it happens. Every device, location, and transaction contributes to a self-learning 
            network that grows smarter every minute.
          </p>
          <ul>
            <li>✅ Learns user habits for personalized risk scoring</li>
            <li>✅ Works offline in low network conditions</li>
            <li>✅ Transparent decision-making with XAI</li>
            <li>✅ Shared global fraud insights</li>
          </ul>
        </div>

        <div className="tech-image">
          <img src="/images/fraud-detection.png" alt="Hybrid AI" />
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <h2>Experience the Future of Fraud Prevention</h2>
        <p>
          Simulate live transactions and explore how our Explainable AI protects every rupee.
        </p>
        <div className="cta-buttons">
          <Link to="/simulator">
            <button className="primary-button large">🎯 Launch Simulator</button>
          </Link>
          <Link to="/dashboard">
            <button className="secondary-button large">📊 Explore Dashboard</button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
