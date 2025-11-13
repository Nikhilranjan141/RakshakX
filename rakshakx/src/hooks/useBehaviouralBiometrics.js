import { useState, useEffect, useCallback } from "react";

/**
 * Lightweight behavioural biometrics hook.
 * - Tracks typing intervals to compute hesitation/stress
 * - Tracks simple mouse activity to infer interaction style
 */
const useBehaviouralBiometrics = () => {
  const [typingIntervals, setTypingIntervals] = useState([]);
  const [lastKeyTime, setLastKeyTime] = useState(null);
  const [mouseActivity, setMouseActivity] = useState(0);

  useEffect(() => {
    const onMouseMove = () => setMouseActivity((m) => m + 1);
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  const handleKey = useCallback((e) => {
    const targetTag = e.target?.tagName;
    if (targetTag === "INPUT" || targetTag === "TEXTAREA") {
      const now = Date.now();
      if (lastKeyTime) {
        const interval = now - lastKeyTime;
        setTypingIntervals((arr) => [...arr.slice(-199), interval]); // cap 200 intervals
      }
      setLastKeyTime(now);
    }
  }, [lastKeyTime]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey, true);
    return () => window.removeEventListener("keydown", handleKey, true);
  }, [handleKey]);

  const getMetrics = () => {
    const total = typingIntervals.length;
    const avg = total ? typingIntervals.reduce((a, b) => a + b, 0) / total : 0;
    const avgRounded = Math.round(avg * 100) / 100;
    const stressIndicator = avg > 250 ? "HIGH_HESITATION" : "NORMAL"; // simple threshold
    return {
      avgTypingInterval: avgRounded,
      stressIndicator,
      mouseActivityScore: mouseActivity,
    };
  };

  const resetMetrics = () => {
    setTypingIntervals([]);
    setLastKeyTime(null);
    setMouseActivity(0);
  };

  return { getMetrics, resetMetrics };
};

export default useBehaviouralBiometrics;
