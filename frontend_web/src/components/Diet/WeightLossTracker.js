import React, { useState, useEffect } from "react";
import Plot from "react-plotly.js";

export default function WeightLossTracker() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("bmiHistory");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("bmiHistory", JSON.stringify(history));
  }, [history]);

  const calculateBMI = () => {
    if (!height || !weight) return;
    const hMeters = height / 100;
    const bmiVal = (weight / (hMeters * hMeters)).toFixed(2);
    setBmi(bmiVal);
    setHistory([...history, { date: new Date().toLocaleDateString(), bmi: bmiVal }]);
  };

  const getCategory = (b) => {
    if (b < 18.5) return "Underweight";
    if (b < 25) return "Normal";
    if (b < 30) return "Overweight";
    return "Obese";
  };

  return (
    <div className="weight-loss">
      <h2>⚖️ Weight & BMI Tracker</h2>
      <div className="input-row">
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          placeholder="Height (cm)"
        />
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Weight (kg)"
        />
        <button onClick={calculateBMI}>Calculate BMI</button>
      </div>

      {bmi && (
        <div>
          <h3>Your BMI: {bmi}</h3>
          <p>Status: {getCategory(bmi)}</p>
          {bmi >= 25 ? (
            <p>💡 Suggestion: Reduce calorie intake & add cardio.</p>
          ) : bmi < 18.5 ? (
            <p>💡 Suggestion: Increase healthy calorie intake.</p>
          ) : (
            <p>✅ Great! Maintain your healthy lifestyle.</p>
          )}
        </div>
      )}

      {history.length > 0 && (
        <Plot
          data={[
            {
              x: history.map((h) => h.date),
              y: history.map((h) => h.bmi),
              type: "scatter",
              mode: "lines+markers",
              marker: { size: 8 },
              line: { shape: "spline" },
            },
          ]}
          layout={{ title: "BMI Progress Over Time", xaxis: { title: "Date" }, yaxis: { title: "BMI" } }}
          style={{ width: "100%", height: "400px" }}
        />
      )}
    </div>
  );
}
