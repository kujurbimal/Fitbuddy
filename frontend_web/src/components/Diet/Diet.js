import React, { useMemo, useState } from "react";
import WeightLossTracker from "./WeightLossTracker";

const FOOD_OPTIONS = [
  { name: "Roti (1 medium)", calories: 110, protein: 3, carbs: 22, fat: 1.5 },
  { name: "Cooked rice (1 cup)", calories: 205, protein: 4, carbs: 45, fat: 0.4 },
  { name: "Dal (1 cup)", calories: 180, protein: 10, carbs: 30, fat: 4 },
  { name: "Paneer (100 g)", calories: 265, protein: 18, carbs: 4, fat: 20 },
  { name: "Idli (2 pieces)", calories: 120, protein: 4, carbs: 24, fat: 1 },
  { name: "Dosa (1 medium)", calories: 168, protein: 4, carbs: 25, fat: 6 },
  { name: "Poha (1 bowl)", calories: 250, protein: 5, carbs: 41, fat: 8 },
  { name: "Banana (1 medium)", calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { name: "Boiled egg (1)", calories: 78, protein: 6, carbs: 0.6, fat: 5 },
  { name: "Oats (40 g dry)", calories: 152, protein: 5, carbs: 27, fat: 3 },
  { name: "Chicken breast (100 g)", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: "Apple (1 medium)", calories: 95, protein: 0.5, carbs: 25, fat: 0.3 }
];

const MEALS = ["Breakfast", "Lunch", "Dinner", "Snacks"];
const today = new Date().toLocaleDateString();

function readDiary() {
  try {
    const saved = localStorage.getItem("fitbuddy-diary-" + today);
    return saved ? JSON.parse(saved) : { entries: [], water: 0, goal: 2000 };
  } catch {
    return { entries: [], water: 0, goal: 2000 };
  }
}

function Metric({ label, value, unit, tone }) {
  return (
    <div className="fb-metric">
      <span className="fb-muted">{label}</span>
      <strong className={tone || ""}>{value}<small> {unit}</small></strong>
    </div>
  );
}

export default function Diet() {
  const [diary, setDiary] = useState(readDiary);
  const [foodName, setFoodName] = useState("");
  const [meal, setMeal] = useState("Breakfast");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");
  const [selectedFood, setSelectedFood] = useState("");

  const totals = useMemo(() => diary.entries.reduce((sum, item) => ({
    calories: sum.calories + Number(item.calories || 0),
    protein: sum.protein + Number(item.protein || 0),
    carbs: sum.carbs + Number(item.carbs || 0),
    fat: sum.fat + Number(item.fat || 0)
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 }), [diary.entries]);

  const persist = (next) => {
    setDiary(next);
    localStorage.setItem("fitbuddy-diary-" + today, JSON.stringify(next));
  };

  const chooseFood = (name) => {
    setSelectedFood(name);
    const found = FOOD_OPTIONS.find((item) => item.name === name);
    if (found) {
      setFoodName(found.name);
      setCalories(String(found.calories));
      setProtein(String(found.protein));
      setCarbs(String(found.carbs));
      setFat(String(found.fat));
    }
  };

  const addEntry = (event) => {
    event.preventDefault();
    const kcal = Number(calories);
    if (!foodName.trim() || !Number.isFinite(kcal) || kcal <= 0) return;
    const entry = {
      id: Date.now(),
      name: foodName.trim(),
      meal,
      calories: kcal,
      protein: Math.max(0, Number(protein) || 0),
      carbs: Math.max(0, Number(carbs) || 0),
      fat: Math.max(0, Number(fat) || 0)
    };
    persist({ ...diary, entries: [...diary.entries, entry] });
    setFoodName("");
    setCalories("");
    setProtein("");
    setCarbs("");
    setFat("");
    setSelectedFood("");
  };

  const removeEntry = (id) => persist({ ...diary, entries: diary.entries.filter((item) => item.id !== id) });
  const progress = Math.min(100, Math.round((totals.calories / Math.max(1, diary.goal)) * 100));
  const remaining = Math.max(0, diary.goal - totals.calories);

  return (
    <div className="fitbuddy-dashboard">
      <section className="fb-welcome">
        <div>
          <p className="fb-eyebrow">YOUR DAILY WELLNESS SNAPSHOT</p>
          <h1>Good things start with small steps.</h1>
          <p>Track what you eat, stay hydrated and build healthy habits — one day at a time.</p>
        </div>
        <div className="fb-date">{today}</div>
      </section>

      <section className="fb-summary-grid" aria-label="Daily nutrition summary">
        <article className="fb-card fb-calorie-card">
          <div className="fb-card-heading"><span>Calories today</span><span className="fb-icon">✦</span></div>
          <div className="fb-calorie-number">{Math.round(totals.calories)} <small>kcal</small></div>
          <div className="fb-progress-track"><div className="fb-progress-fill" style={{ width: progress + "%" }} /></div>
          <div className="fb-progress-label"><span>{remaining} kcal remaining</span><span>Goal {diary.goal}</span></div>
          <label className="fb-goal-label">Daily calorie goal
            <input aria-label="Daily calorie goal" type="number" min="500" max="10000" value={diary.goal} onChange={(e) => persist({ ...diary, goal: Math.max(500, Number(e.target.value) || 500) })} />
          </label>
        </article>
        <article className="fb-card fb-macro-card">
          <div className="fb-card-heading"><span>Macronutrients</span><span className="fb-muted">Today's intake</span></div>
          <div className="fb-macro-grid">
            <Metric label="Protein" value={totals.protein.toFixed(1)} unit="g" tone="fb-protein" />
            <Metric label="Carbs" value={totals.carbs.toFixed(1)} unit="g" tone="fb-carbs" />
            <Metric label="Fat" value={totals.fat.toFixed(1)} unit="g" tone="fb-fat" />
          </div>
          <p className="fb-hint">Values are estimates based on the food details you enter.</p>
        </article>
        <article className="fb-card fb-water-card">
          <div className="fb-card-heading"><span>Water tracker</span><span className="fb-water-drop">💧</span></div>
          <div className="fb-water-number">{diary.water}<small> / 8 glasses</small></div>
          <div className="fb-water-glasses">{Array.from({ length: 8 }, (_, i) => <span key={i} className={i < diary.water ? "filled" : ""}>●</span>)}</div>
          <div className="fb-water-actions">
            <button type="button" onClick={() => persist({ ...diary, water: Math.max(0, diary.water - 1) })} aria-label="Remove one glass">−</button>
            <button type="button" onClick={() => persist({ ...diary, water: Math.min(20, diary.water + 1) })}>Add a glass +</button>
          </div>
        </article>
      </section>

      <section className="fb-card fb-diary-card">
        <div className="fb-section-heading">
          <div><p className="fb-eyebrow">NUTRITION JOURNAL</p><h2>Food diary</h2></div>
          <span className="fb-entry-count">{diary.entries.length} entries</span>
        </div>
        <form className="fb-food-form" onSubmit={addEntry}>
          <div className="fb-form-title">Add food to your day</div>
          <div className="fb-form-grid">
            <label className="fb-field fb-field-wide">Choose a common food
              <select value={selectedFood} onChange={(e) => chooseFood(e.target.value)}>
                <option value="">Select food or enter it below</option>
                {FOOD_OPTIONS.map((item) => <option key={item.name} value={item.name}>{item.name} · {item.calories} kcal</option>)}
              </select>
            </label>
            <label className="fb-field">Food name
              <input value={foodName} onChange={(e) => setFoodName(e.target.value)} placeholder="e.g. Vegetable pulao" required />
            </label>
            <label className="fb-field">Meal
              <select value={meal} onChange={(e) => setMeal(e.target.value)}>{MEALS.map((item) => <option key={item}>{item}</option>)}</select>
            </label>
            <label className="fb-field">Calories (kcal)
              <input type="number" min="1" value={calories} onChange={(e) => setCalories(e.target.value)} placeholder="250" required />
            </label>
            <label className="fb-field">Protein (g)
              <input type="number" min="0" step="0.1" value={protein} onChange={(e) => setProtein(e.target.value)} placeholder="10" />
            </label>
            <label className="fb-field">Carbs (g)
              <input type="number" min="0" step="0.1" value={carbs} onChange={(e) => setCarbs(e.target.value)} placeholder="30" />
            </label>
            <label className="fb-field">Fat (g)
              <input type="number" min="0" step="0.1" value={fat} onChange={(e) => setFat(e.target.value)} placeholder="8" />
            </label>
          </div>
          <button className="fb-primary-button" type="submit">＋ Add to food diary</button>
        </form>

        <div className="fb-meal-list">
          {MEALS.map((mealName) => {
            const items = diary.entries.filter((item) => item.meal === mealName);
            const subtotal = items.reduce((sum, item) => sum + Number(item.calories), 0);
            return (
              <section className="fb-meal-section" key={mealName}>
                <div className="fb-meal-heading"><h3>{mealName}</h3><span>{Math.round(subtotal)} kcal</span></div>
                {items.length === 0 ? <p className="fb-empty-meal">No foods added yet.</p> : items.map((item) => (
                  <div className="fb-food-entry" key={item.id}>
                    <div><strong>{item.name}</strong><small>{item.protein}g protein · {item.carbs}g carbs · {item.fat}g fat</small></div>
                    <strong className="fb-entry-kcal">{item.calories} kcal</strong>
                    <button type="button" className="fb-remove-button" onClick={() => removeEntry(item.id)} aria-label={"Remove " + item.name}>×</button>
                  </div>
                ))}
              </section>
            );
          })}
        </div>
      </section>

      <WeightLossTracker />
      <p className="fb-disclaimer">Fitbuddy is a wellness tracking tool. Food values are approximate; BMI and nutrition information are not a medical diagnosis or a substitute for professional advice.</p>
    </div>
  );
}
