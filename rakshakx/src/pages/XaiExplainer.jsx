import React, { useEffect, useState } from "react";
import { getLastFraudResult } from "../api/fraudApi";
import "./XaiExplainer.css";

const RiskBadge = ({ status }) => {
  if (status === "BLOCKED") return <span className="badge blocked">BLOCKED</span>;
  if (status === "FLAGGED" || status === "REVIEW") return <span className="badge flagged">FLAGGED</span>;
  return <span className="badge approved">APPROVED</span>;
};

const formatTime = (ts) => {
  try {
    const d = new Date(ts);
    return d.toLocaleString();
  } catch {
    return ts;
  }
};

const XaiExplainer = ({ result: incomingResult = null, isStandalone = true }) => {
  // If used as a standalone page, fetch last result from global API storage
  const [displayResult, setDisplayResult] = useState(incomingResult || (isStandalone ? getLastFraudResult() : null));
  const [expanded, setExpanded] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isStandalone && !incomingResult) {
      setDisplayResult(getLastFraudResult());
    } else if (incomingResult) {
      setDisplayResult(incomingResult);
    }
  }, [incomingResult, isStandalone]);

  if (!displayResult) {
    return (
      <div className="page-center">
        <div className="card large-card no-result">
          <h2>No XAI result available</h2>
          <p>Run a transaction simulation (Simulator) to produce an explainable AI result.</p>
        </div>
      </div>
    );
  }

  const { status, risk_score, reasons = [], timestamp, transactionId } = displayResult;

  // Create synthetic feature importance from reasons length and keyword weighting for demo
  // This is purely for UI (replace with real feature importance values from your model)
  const computeFeatureImportances = () => {
    const mapping = {};
    const keywords = {
      amount: ["amount", "higher", "large"],
      location: ["foreign", "location", "geo"],
      device: ["device", "new device"],
      behavioural: ["typing", "latency", "hesitation", "stress"],
      community: ["community", "intelligence", "global"],
      default: []
    };

    reasons.forEach((r, idx) => {
      const text = r.toLowerCase();
      let matched = false;
      Object.keys(keywords).forEach((k) => {
        keywords[k].forEach((kw) => {
          if (text.includes(kw)) {
            mapping[k] = (mapping[k] || 0) + (5 - (idx % 5)); // weight by order
            matched = true;
          }
        });
      });
      if (!matched) {
        mapping.default = (mapping.default || 0) + 2;
      }
    });

    // normalize to percentages
    const total = Object.values(mapping).reduce((a, b) => a + b, 0) || 1;
    return Object.entries(mapping)
      .map(([k, v]) => ({ key: k, value: Math.round((v / total) * 100) }))
      .sort((a, b) => b.value - a.value);
  };

  const featureImportances = computeFeatureImportances();

  const toggleExpand = (i) => {
    setExpanded((s) => ({ ...s, [i]: !s[i] }));
  };

  const downloadReport = () => {
    const blob = new Blob([JSON.stringify(displayResult, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${transactionId || "xai-report"}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const copySummary = async () => {
    const summary = {
      transactionId,
      status,
      risk_score,
      timestamp,
      reasons
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(summary, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  // Generate a simple timeline from reasons for demo
  const timeline = [
    { time: timestamp, title: "Transaction analyzed", desc: `Risk score computed: ${risk_score}%` },
    ...reasons.map((r, i) => ({ time: `${i + 1} step`, title: `Rule/Signal ${i + 1}`, desc: r }))
  ];

  const colorClass =
    status === "BLOCKED" ? "status-blocked" : (status === "FLAGGED" || status === "REVIEW") ? "status-flagged" : "status-approved";

  return (
    <div className="xai-page">
      <div className="xai-header card">
        <div className="header-left">
          <h2>{isStandalone ? "XAI Explanation" : "Transaction Decision"}</h2>
          <p className="muted">Transparent explanation of AI decision & signals</p>
        </div>

        <div className="header-right">
          <p className="muted small">Transaction ID</p>
          <div className="tx-id">{transactionId}</div>

          <p className="muted small">Time</p>
          <div className="tx-time">{formatTime(timestamp)}</div>

          <div className="status-row">
            <RiskBadge status={status} />
            <div className="risk-score">
              <div className="risk-number">{risk_score}%</div>
              <div className={`risk-pill ${colorClass}`}>{status}</div>
            </div>
          </div>

          <div className="xai-actions">
            <button className="secondary-button small" onClick={copySummary}>{copied ? "Copied" : "Copy Summary"}</button>
            <button className="primary-button small" onClick={downloadReport}>Download Report</button>
          </div>
        </div>
      </div>

      <div className="xai-body">
        {/* LEFT: Explanation & Feature Importance */}
        <div className="xai-column">
          <div className="card section-card">
            <h3>Top contributing signals</h3>
            <p className="muted">Estimated influence (demo visualization)</p>

            <div className="feature-bars">
              {featureImportances.map((f, i) => (
                <div key={f.key} className="feature-row">
                  <div className="feature-name">{f.key.replace("_", " ").toUpperCase()}</div>
                  <div className="feature-bar">
                    <div className="feature-fill" style={{ width: `${f.value}%` }} />
                  </div>
                  <div className="feature-value">{f.value}%</div>
                </div>
              ))}
              {featureImportances.length === 0 && <p className="muted">No signal breakdown available.</p>}
            </div>
          </div>

          <div className="card section-card">
            <h3>Reasons and human-readable explanation</h3>
            <p className="muted">Each signal the model used to arrive at the decision</p>

            <ul className="reasons-list xai-reasons">
              {reasons.map((r, i) => (
                <li key={i} className="reason-item">
                  <div className="reason-head">
                    <div className="reason-index">#{i + 1}</div>
                    <div className="reason-text">{r}</div>
                    <button className="small toggle" onClick={() => toggleExpand(i)}>
                      {expanded[i] ? "Hide" : "Details"}
                    </button>
                  </div>

                  <div className={`reason-details ${expanded[i] ? "open" : ""}`}>
                    <p className="muted">Suggested remediation / notes (demo)</p>
                    <ul>
                      <li>Check device history and recent logins.</li>
                      <li>Verify recipient identity and transaction purpose.</li>
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT: Timeline + Quick Actions */}
        <div className="xai-column right-col">
          <div className="card section-card">
            <h3>Decision Timeline</h3>
            <div className="timeline">
              {timeline.map((t, idx) => (
                <div key={idx} className="timeline-item">
                  <div className="timeline-time muted">{t.time}</div>
                  <div className="timeline-body">
                    <div className="timeline-title">{t.title}</div>
                    <div className="muted timeline-desc">{t.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card section-card">
            <h3>Quick actions</h3>
            <p className="muted">Use these during incident response (demo buttons)</p>
            <div className="actions-grid">
              <button className="secondary-button">Flag Account</button>
              <button className="secondary-button">Suspend Device</button>
              <button className="secondary-button">Request OTP</button>
              <button className="primary-button">Open Case</button>
            </div>
          </div>

          <div className="card small-card">
            <h4>Model Info</h4>
            <p className="muted">Model: TX-DNA-v2 • Updated: 5 minutes ago</p>
            <p className="muted">Confidence: <strong>{risk_score}%</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default XaiExplainer;
