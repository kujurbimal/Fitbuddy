import React from "react";
import CalorieTracker from "./CalorieTracker";
import WeightLossTracker from "./WeightLossTracker";

export default function Diet() {
  return (
    <div className="diet-section">
      <h1>🥗 Diet & Weight Loss</h1>
      <CalorieTracker />
      <WeightLossTracker />
    </div>
  );
}
