import React, { useMemo, useState } from "react";
import WeightLossTracker from "./WeightLossTracker";

const FOOD_OPTIONS = [
  { name: "Roti (1 medium)", category: "Indian", calories: 110, protein: 3, carbs: 22, fat: 1.5 },
  { name: "Chapati (1 medium)", category: "Indian", calories: 104, protein: 3.1, carbs: 18, fat: 2.5 },
  { name: "Cooked rice (1 cup)", category: "Indian", calories: 205, protein: 4, carbs: 45, fat: 0.4 },
  { name: "Brown rice (1 cup)", category: "International", calories: 216, protein: 5, carbs: 45, fat: 1.8 },
  { name: "Dal (1 cup)", category: "Indian", calories: 180, protein: 10, carbs: 30, fat: 4 },
  { name: "Rajma (1 cup)", category: "Indian", calories: 225, protein: 13, carbs: 40, fat: 1 },
  { name: "Chole (1 cup)", category: "Indian", calories: 280, protein: 12, carbs: 40, fat: 8 },
  { name: "Paneer (100 g)", category: "Indian", calories: 265, protein: 18, carbs: 4, fat: 20 },
  { name: "Tofu (100 g)", category: "International", calories: 76, protein: 8, carbs: 1.9, fat: 4.8 },
  { name: "Plain curd (1 cup)", category: "Indian", calories: 149, protein: 8, carbs: 11, fat: 8 },
  { name: "Milk (1 cup)", category: "International", calories: 122, protein: 8, carbs: 12, fat: 5 },
  { name: "Idli (2 pieces)", category: "Indian", calories: 120, protein: 4, carbs: 24, fat: 1 },
  { name: "Dosa (1 medium)", category: "Indian", calories: 168, protein: 4, carbs: 25, fat: 6 },
  { name: "Poha (1 bowl)", category: "Indian", calories: 250, protein: 5, carbs: 41, fat: 8 },
  { name: "Upma (1 bowl)", category: "Indian", calories: 220, protein: 6, carbs: 38, fat: 5 },
  { name: "Vegetable pulao (1 cup)", category: "Indian", calories: 240, protein: 5, carbs: 42, fat: 7 },
  { name: "Samosa (1 piece)", category: "Indian", calories: 260, protein: 4, carbs: 30, fat: 14 },
  { name: "Boiled egg (1)", category: "Protein", calories: 78, protein: 6, carbs: 0.6, fat: 5 },
  { name: "Omelette (2 eggs)", category: "Protein", calories: 190, protein: 13, carbs: 1, fat: 14 },
  { name: "Chicken breast (100 g)", category: "Protein", calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: "Fish curry (1 serving)", category: "Protein", calories: 210, protein: 22, carbs: 6, fat: 10 },
  { name: "Apple (1 medium)", category: "Fruit", calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { name: "Banana (1 medium)", category: "Fruit", calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { name: "Orange (1 medium)", category: "Fruit", calories: 62, protein: 1.2, carbs: 15, fat: 0.2 },
  { name: "Mango (1 cup)", category: "Fruit", calories: 99, protein: 1.4, carbs: 25, fat: 0.6 },
  { name: "Papaya (1 cup)", category: "Fruit", calories: 62, protein: 0.7, carbs: 16, fat: 0.4 },
  { name: "Oats (40 g dry)", category: "International", calories: 152, protein: 5, carbs: 27, fat: 3 },
  { name: "Whole wheat bread (2 slices)", category: "International", calories: 160, protein: 8, carbs: 28, fat: 2 },
  { name: "Peanut butter (1 tbsp)", category: "International", calories: 94, protein: 3.5, carbs: 3.2, fat: 8 },
  { name: "Almonds (10 pieces)", category: "Snack", calories: 70, protein: 2.6, carbs: 2.6, fat: 6.1 },
  { name: "Walnuts (4 halves)", category: "Snack", calories: 105, protein: 2.4, carbs: 2.2, fat: 10.5 },
  { name: "Mixed salad (1 bowl)", category: "Vegetable", calories: 50, protein: 2, carbs: 10, fat: 0.5 },
  { name: "Boiled potato (100 g)", category: "Vegetable", calories: 87, protein: 1.9, carbs: 20, fat: 0.1 },
  { name: "Broccoli (1 cup)", category: "Vegetable", calories: 55, protein: 3.7, carbs: 11, fat: 0.6 },
  { name: "Greek yogurt (170 g)", category: "International", calories: 100, protein: 17, carbs: 6, fat: 0.7 },
  { name: "Idli sambar (1 plate)", category: "Indian", calories: 220, protein: 8, carbs: 40, fat: 4 },
  { name: "Vegetable biryani (1 cup)", category: "Indian", calories: 250, protein: 5, carbs: 40, fat: 8 },
  { name: "Chicken biryani (1 cup)", category: "Indian", calories: 350, protein: 18, carbs: 42, fat: 12 }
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
  const [foodSearch, setFoodSearch] = useState("");
  const [servings, setServings] = useState("1");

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
      setServings("1");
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
      servings: Number(servings) || 1,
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
    setFoodSearch("");
    setServings("1");
  };

  const updateServings = (value) => {
    setServings(value);
    const count = Number(value);
    const found = FOOD_OPTIONS.find((item) => item.name === selectedFood);
    if (found && Number.isFinite(count) && count > 0) {
      setCalories(String(Math.round(found.calories * count)));
      setProtein(String(Number((found.protein * count).toFixed(1))));
      setCarbs(String(Number((found.carbs * count).toFixed(1))));
      setFat(String(Number((found.fat * count).toFixed(1))));
    }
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
            <label className="fb-field fb-field-wide">Search food database
              <input value={foodSearch} onChange={(e) => setFoodSearch(e.target.value)} placeholder="Search roti, dal, fruit, chicken..." />
            </label>
            <label className="fb-field fb-field-wide">Choose food
              <select value={selectedFood} onChange={(e) => chooseFood(e.target.value)}>
                <option value="">Select a matching food</option>
                {FOOD_OPTIONS.filter((item) => (item.name + " " + item.category).toLowerCase().includes(foodSearch.toLowerCase())).map((item) => <option key={item.name} value={item.name}>{item.name} · {item.calories} kcal · {item.category}</option>)}
              </select>
            </label>
            <label className="fb-field">Servings
              <input type="number" min="0.25" max="20" step="0.25" value={servings} onChange={(e) => updateServings(e.target.value)} />
            </label>
            <p className="fb-hint fb-field-wide">Nutrition values are approximate per listed serving. Adjust servings to scale them.</p>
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
