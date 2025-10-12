import React from "react";
import CalorieTracker from "./Diet/CalorieTracker";
import WeightLossTracker from "./Diet/WeightLossTracker";

export default function Diet() {
  return (
    <div className="diet-section">
      <h1>🥗 Diet & Weight Loss</h1>
      <CalorieTracker />
      <WeightLossTracker />
    </div>
  );
}
