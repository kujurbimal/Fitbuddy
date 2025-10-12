import React, { useState, useEffect } from "react";

export default function CalorieTracker() {
  const [food, setFood] = useState("");
  const [calories, setCalories] = useState("");
  const [meals, setMeals] = useState(() => {
    const saved = localStorage.getItem("meals");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("meals", JSON.stringify(meals));
  }, [meals]);

  const addMeal = () => {
    if (!food || !calories) return;
    setMeals([...meals, { food, calories: parseInt(calories) }]);
    setFood("");
    setCalories("");
  };

  const clearMeals = () => setMeals([]);

  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  const suggestion =
    totalCalories > 2200
      ? "⚠️ Over target! Try lighter meals tomorrow."
      : totalCalories > 1500
      ? "✅ Doing great! Stay balanced."
      : "💪 You can eat a bit more — stay energized.";

  return (
    <div className="tracker">
      <h2>🍽 Diet Calorie Tracker</h2>
      <div className="input-row">
        <input
          value={food}
          onChange={(e) => setFood(e.target.value)}
          placeholder="Food item"
        />
        <input
          type="number"
          value={calories}
          onChange={(e) => setCalories(e.target.value)}
          placeholder="Calories"
        />
        <button onClick={addMeal}>Add</button>
        <button onClick={clearMeals}>Clear</button>
      </div>

      <ul>
        {meals.map((m, i) => (
          <li key={i}>
            {m.food} — {m.calories} kcal
          </li>
        ))}
      </ul>

      <h4>Total: {totalCalories} kcal</h4>
      <p>{suggestion}</p>
    </div>
  );
}
