// Simulated backend logic that represents Edge + Cloud + Community intelligence.
// Provides checkFraudDetection(), getLastFraudResult(), setLastFraudResult()

let lastFraudResult = null;

export const setLastFraudResult = (r) => {
  lastFraudResult = r;
};

export const getLastFraudResult = () => lastFraudResult;

/**
 * checkFraudDetection simulates a hybrid detection:
 * - Edge quick check (low delay)
 * - Cloud scoring adds more context (simulated)
 * - Community intelligence contributes explanation text
 */
export const checkFraudDetection = (transactionData, behaviouralMetrics) => {
  const edgeDelay = 80; // ms - edge is fast
  const cloudDelay = 600; // ms - cloud adds deeper score

  return new Promise(async (resolve) => {
    // --- Edge pass (fast) ---
    await new Promise((r) => setTimeout(r, edgeDelay));
    let risk_score = 5;
    const reasons = [];

    // Transaction DNA (simple heuristics for demo)
    if (transactionData.amount > 15000) {
      risk_score += 40;
      reasons.push(
        "Transaction DNA deviation: amount significantly higher than user's baseline."
      );
    }

    // Unusual location with known device
    if (
      transactionData.location === "Foreign" &&
      transactionData.device_id === "Device_A123"
    ) {
      risk_score += 30;
      reasons.push(
        "Edge flag: unusual geographic origin for this device (possible account takeover)."
      );
    }

    // Behavioural stress indicator
    if (behaviouralMetrics?.stressIndicator === "HIGH_HESITATION") {
      risk_score += 25;
      reasons.push(
        "Behavioural biometrics: high typing hesitation suggests possible coercion/stress."
      );
    }

    // Simulate cloud enrichment
    await new Promise((r) => setTimeout(r, cloudDelay));
    reasons.push(
      "Community intelligence: model updated minutes ago from cross-institution alerts."
    );

    // Final decision thresholds
    let status = "APPROVED";
    if (risk_score >= 80) status = "BLOCKED";
    else if (risk_score >= 50) status = "FLAGGED";

    const result = {
      transactionId: `TXN-${Math.floor(Math.random() * 100000)}`,
      timestamp: new Date().toISOString(),
      status,
      risk_score: Math.min(99, Math.round(risk_score)),
      reasons: reasons.length ? reasons : ["No anomalies detected"],
    };

    lastFraudResult = result;
    resolve(result);
  });
};
