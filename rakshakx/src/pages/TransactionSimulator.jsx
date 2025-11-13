import React, { useState } from "react";
import useBehaviouralBiometrics from "../hooks/useBehaviouralBiometrics";
import { checkFraudDetection } from "../api/fraudApi";
import XaiExplainer from "./XaiExplainer";
import "./TransactionSimulator.css";

const TransactionSimulator = () => {
  const [formData, setFormData] = useState({
    amount: 5000,
    recipient: "XYZ123456",
    location: "Delhi",
    device_id: "Device_A123",
  });
  const [edgeMode, setEdgeMode] = useState(true);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const { getMetrics, resetMetrics } = useBehaviouralBiometrics();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleToggle = () => {
    setEdgeMode(!edgeMode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null);

    // Collect Behavioural Data (Feature 3)
    const behaviouralMetrics = getMetrics();
    console.log("Behavioural Data:", behaviouralMetrics);

    // Call AI Logic (Feature 1,2,4)
    const fraudResult = await checkFraudDetection(formData, behaviouralMetrics);

    setResult(fraudResult);
    setIsLoading(false);
    resetMetrics();
  };

  const behavioural = getMetrics();

  return (
    <div className="simulator-page">
      <div className="simulator-header">
        <h1>🧠 Transaction Simulator</h1>
        <p>
          Demo the <strong>Transaction DNA</strong> & <strong>Edge AI</strong> capabilities.
        </p>
      </div>

      <div className="ai-mode-toggle card">
        <p>
          <strong>AI Mode:</strong>{" "}
          <span className={edgeMode ? "mode-online" : "mode-offline"}>
            {edgeMode ? "Edge + Cloud Hybrid Active" : "Offline Edge AI"}
          </span>
        </p>
        <button className="secondary-button small" onClick={handleToggle}>
          Toggle Mode
        </button>
      </div>

      <div className="card dna-section">
        <h2>🧬 Generate Transaction DNA</h2>
        <p className="muted">
          Enter transaction details. The AI engine builds a unique digital fingerprint.
        </p>

        <form onSubmit={handleSubmit} className="dna-form">
          <label>Amount (₹)</label>
          <input
            type="number"
            id="amount"
            value={formData.amount}
            onChange={handleChange}
            required
          />

          <label>Recipient ID</label>
          <input
            type="text"
            id="recipient"
            value={formData.recipient}
            onChange={handleChange}
            required
          />

          <label>Location</label>
          <select id="location" value={formData.location} onChange={handleChange}>
            <option value="Delhi">Delhi (Usual)</option>
            <option value="Foreign">Foreign (Unusual)</option>
          </select>

          <div className="form-actions">
            <button type="submit" className="primary-button large" disabled={isLoading}>
              {isLoading ? "Analyzing..." : "Process Transaction"}
            </button>
          </div>
        </form>
      </div>

      <div className="card behaviour-section">
        <h2>💓 Behavioural Biometrics Live Monitor</h2>
        <p className="muted">Tracks typing rhythm & mouse activity in real-time</p>

        <div className="behaviour-meter">
          <div
            className={`stress-indicator ${
              behavioural.stressIndicator === "HIGH_HESITATION" ? "high" : "normal"
            }`}
          ></div>
          <div className="behaviour-details">
            <p>
              Typing Speed: <strong>{behavioural.avgTypingInterval} ms</strong>
            </p>
            <p>
              Mouse Activity: <strong>{behavioural.mouseActivityScore}</strong>
            </p>
            <p>
              Stress Level:{" "}
              <strong>
                {behavioural.stressIndicator === "HIGH_HESITATION"
                  ? "High (Under Pressure)"
                  : "Normal"}
              </strong>
            </p>
          </div>
        </div>
      </div>

      {result && (
        <div className="xai-container">
          <XaiExplainer result={result} isStandalone={false} />
        </div>
      )}
    </div>
  );
};

export default TransactionSimulator;
