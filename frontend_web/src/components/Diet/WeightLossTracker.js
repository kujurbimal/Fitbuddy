import React, { useState, useEffect } from "react";

function readHistory() {
  try {
    const saved = localStorage.getItem("bmiHistory");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function WeightLossTracker() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [history, setHistory] = useState(readHistory);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem("bmiHistory", JSON.stringify(history));
  }, [history]);

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);
    if (!Number.isFinite(h) || !Number.isFinite(w) || h <= 0 || w <= 0) {
      setError("Enter a valid height and weight greater than zero.");
      return;
    }
    if (h < 50 || h > 250 || w < 10 || w > 500) {
      setError("Please check your measurements (height in cm and weight in kg).");
      return;
    }
    setError("");
    const value = Number((w / ((h / 100) ** 2)).toFixed(1));
    setBmi(value);
    setHistory((current) => [
      ...current,
      { date: new Date().toLocaleDateString(), bmi: value }
    ]);
  };

  const getCategory = (value) => {
    if (value < 18.5) return "Below the usual adult range";
    if (value < 25) return "Within the usual adult range";
    if (value < 30) return "Above the usual adult range";
    return "High BMI range";
  };

  const chartPoints = history.slice(-12);
  const min = chartPoints.length ? Math.min(...chartPoints.map((item) => item.bmi), 15) : 15;
  const max = chartPoints.length ? Math.max(...chartPoints.map((item) => item.bmi), 30) : 30;
  const range = Math.max(max - min, 1);
  const points = chartPoints.map((item, index) => {
    const x = chartPoints.length === 1 ? 50 : 12 + (index * 276) / (chartPoints.length - 1);
    const y = 92 - ((item.bmi - min) / range) * 76;
    return `${x},${y}`;
  }).join(" ");

  return (
    <section className="weight-loss">
      <h2>⚖️ Weight &amp; BMI Tracker</h2>
      <p>Record your measurements and review your BMI history.</p>
      <div className="input-row">
        <input
          type="number"
          min="50"
          max="250"
          value={height}
          onChange={(event) => setHeight(event.target.value)}
          placeholder="Height (cm)"
          aria-label="Height in centimetres"
        />
        <input
          type="number"
          min="10"
          max="500"
          value={weight}
          onChange={(event) => setWeight(event.target.value)}
          placeholder="Weight (kg)"
          aria-label="Weight in kilograms"
        />
        <button onClick={calculateBMI}>Calculate BMI</button>
      </div>
      {error && <p role="alert">{error}</p>}
      {bmi !== null && (
        <div className="bmi-result" aria-live="polite">
          <h3>Your BMI: {bmi}</h3>
          <p>{getCategory(bmi)}</p>
          <small>BMI is a screening measure, not a diagnosis. Adult categories may not apply to children, teens, pregnancy or some athletes.</small>
        </div>
      )}
      {chartPoints.length > 0 && (
        <div className="bmi-history">
          <h3>BMI progress history</h3>
          <svg viewBox="0 0 300 110" role="img" aria-label="Line chart showing recorded BMI values over time" style={{width:"100%",maxWidth:600,height:"auto"}}>
            <line x1="12" y1="92" x2="288" y2="92" stroke="#cbd5d1" strokeWidth="1" />
            <line x1="12" y1="16" x2="12" y2="92" stroke="#cbd5d1" strokeWidth="1" />
            {chartPoints.length > 1 && <polyline points={points} fill="none" stroke="#16845b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
            {chartPoints.map((item, index) => {
              const x = chartPoints.length === 1 ? 50 : 12 + (index * 276) / (chartPoints.length - 1);
              const y = 92 - ((item.bmi - min) / range) * 76;
              return <circle key={`${item.date}-${index}`} cx={x} cy={y} r="3.5" fill="#16845b"><title>{item.date}: BMI {item.bmi}</title></circle>;
            })}
          </svg>
          <ul>
            {history.slice().reverse().map((item, index) => (
              <li key={`${item.date}-${index}`}>{item.date} — BMI {item.bmi}</li>
            ))}
          </ul>
        </div>
      )}
      <small>For general tracking only. Consult a qualified health professional for personal medical advice.</small>
    </section>
  );
}
