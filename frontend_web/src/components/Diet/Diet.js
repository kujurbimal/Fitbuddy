import React, { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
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
  { name: "Chicken biryani (1 cup)", category: "Indian", calories: 350, protein: 18, carbs: 42, fat: 12 },
  { name: "Sushi (6 pieces)", category: "Japanese", calories: 250, protein: 9, carbs: 38, fat: 6 },
  { name: "Salmon nigiri (2 pieces)", category: "Japanese", calories: 120, protein: 8, carbs: 16, fat: 2 },
  { name: "Miso soup (1 bowl)", category: "Japanese", calories: 40, protein: 3, carbs: 5, fat: 1.5 },
  { name: "Ramen (1 bowl)", category: "Japanese", calories: 500, protein: 20, carbs: 65, fat: 16 },
  { name: "Edamame (1 cup)", category: "Japanese", calories: 188, protein: 18, carbs: 14, fat: 8 },
  { name: "Teriyaki chicken (1 serving)", category: "Japanese", calories: 350, protein: 30, carbs: 28, fat: 12 },
  { name: "Bibimbap (1 bowl)", category: "Korean", calories: 550, protein: 20, carbs: 75, fat: 18 },
  { name: "Kimchi (1/2 cup)", category: "Korean", calories: 15, protein: 1, carbs: 3, fat: 0 },
  { name: "Bulgogi (100 g)", category: "Korean", calories: 220, protein: 19, carbs: 8, fat: 12 },
  { name: "Japchae (1 cup)", category: "Korean", calories: 250, protein: 5, carbs: 42, fat: 7 },
  { name: "Chicken fried rice (1 cup)", category: "Chinese", calories: 330, protein: 14, carbs: 42, fat: 11 },
  { name: "Steamed dumplings (4 pieces)", category: "Chinese", calories: 220, protein: 10, carbs: 28, fat: 8 },
  { name: "Sweet and sour chicken (1 cup)", category: "Chinese", calories: 390, protein: 18, carbs: 35, fat: 15 },
  { name: "Hot and sour soup (1 bowl)", category: "Chinese", calories: 90, protein: 5, carbs: 12, fat: 3 },
  { name: "Mapo tofu (1 cup)", category: "Chinese", calories: 260, protein: 16, carbs: 10, fat: 17 },
  { name: "Pad Thai (1 plate)", category: "Thai", calories: 550, protein: 20, carbs: 70, fat: 20 },
  { name: "Tom yum soup (1 bowl)", category: "Thai", calories: 100, protein: 12, carbs: 8, fat: 3 },
  { name: "Green curry with chicken (1 cup)", category: "Thai", calories: 350, protein: 22, carbs: 12, fat: 23 },
  { name: "Mango sticky rice (1 serving)", category: "Thai", calories: 300, protein: 5, carbs: 55, fat: 8 },
  { name: "Chicken tacos (2 tacos)", category: "Mexican", calories: 350, protein: 24, carbs: 30, fat: 14 },
  { name: "Beef burrito (1 medium)", category: "Mexican", calories: 650, protein: 32, carbs: 70, fat: 25 },
  { name: "Guacamole (1/2 cup)", category: "Mexican", calories: 180, protein: 2, carbs: 10, fat: 15 },
  { name: "Black beans (1 cup)", category: "Mexican", calories: 227, protein: 15, carbs: 41, fat: 1 },
  { name: "Chicken quesadilla (1 serving)", category: "Mexican", calories: 480, protein: 30, carbs: 35, fat: 23 },
  { name: "Spaghetti with tomato sauce (1 cup)", category: "Italian", calories: 280, protein: 9, carbs: 52, fat: 5 },
  { name: "Margherita pizza (1 slice)", category: "Italian", calories: 270, protein: 12, carbs: 33, fat: 10 },
  { name: "Lasagna (1 serving)", category: "Italian", calories: 450, protein: 25, carbs: 42, fat: 20 },
  { name: "Risotto (1 cup)", category: "Italian", calories: 360, protein: 8, carbs: 55, fat: 11 },
  { name: "Caprese salad (1 serving)", category: "Italian", calories: 250, protein: 13, carbs: 8, fat: 18 },
  { name: "Croissant (1 medium)", category: "French", calories: 230, protein: 5, carbs: 26, fat: 12 },
  { name: "Ratatouille (1 cup)", category: "French", calories: 120, protein: 3, carbs: 14, fat: 6 },
  { name: "Quiche Lorraine (1 slice)", category: "French", calories: 430, protein: 15, carbs: 28, fat: 28 },
  { name: "Baguette (60 g)", category: "French", calories: 165, protein: 6, carbs: 34, fat: 1 },
  { name: "Greek salad (1 bowl)", category: "Greek", calories: 180, protein: 5, carbs: 12, fat: 13 },
  { name: "Chicken souvlaki (1 skewer)", category: "Greek", calories: 150, protein: 25, carbs: 2, fat: 5 },
  { name: "Falafel (4 pieces)", category: "Middle Eastern", calories: 330, protein: 13, carbs: 31, fat: 18 },
  { name: "Hummus (1/4 cup)", category: "Middle Eastern", calories: 160, protein: 5, carbs: 14, fat: 9 },
  { name: "Shakshuka (1 serving)", category: "Middle Eastern", calories: 220, protein: 13, carbs: 12, fat: 14 },
  { name: "Chicken shawarma wrap (1)", category: "Middle Eastern", calories: 500, protein: 30, carbs: 48, fat: 20 },
  { name: "Jollof rice (1 cup)", category: "West African", calories: 300, protein: 6, carbs: 55, fat: 7 },
  { name: "Egusi soup (1 cup)", category: "West African", calories: 350, protein: 18, carbs: 12, fat: 26 },
  { name: "Injera (1 piece)", category: "East African", calories: 150, protein: 5, carbs: 32, fat: 1 },
  { name: "Ethiopian lentil stew (1 cup)", category: "East African", calories: 230, protein: 13, carbs: 38, fat: 3 },
  { name: "Fish and chips (1 serving)", category: "British", calories: 650, protein: 25, carbs: 70, fat: 30 },
  { name: "Shepherd's pie (1 serving)", category: "British", calories: 420, protein: 22, carbs: 38, fat: 20 },
  { name: "Porridge (1 cup)", category: "British", calories: 150, protein: 5, carbs: 27, fat: 3 },
  { name: "Full English breakfast (1 plate)", category: "British", calories: 750, protein: 35, carbs: 45, fat: 45 },
  { name: "Hamburger (1 single patty)", category: "American", calories: 450, protein: 25, carbs: 40, fat: 20 },
  { name: "Grilled cheese sandwich (1)", category: "American", calories: 400, protein: 14, carbs: 36, fat: 22 },
  { name: "Pancakes (2 medium)", category: "American", calories: 280, protein: 6, carbs: 45, fat: 10 },
  { name: "Macaroni and cheese (1 cup)", category: "American", calories: 350, protein: 12, carbs: 43, fat: 15 },
  { name: "Chicken Caesar salad (1 bowl)", category: "American", calories: 420, protein: 32, carbs: 18, fat: 24 },
  { name: "Paella (1 cup)", category: "Spanish", calories: 350, protein: 18, carbs: 42, fat: 12 },
  { name: "Gazpacho (1 bowl)", category: "Spanish", calories: 90, protein: 2, carbs: 14, fat: 3 },
  { name: "Spanish tortilla (1 slice)", category: "Spanish", calories: 220, protein: 8, carbs: 18, fat: 13 },
  { name: "Beef pho (1 bowl)", category: "Vietnamese", calories: 400, protein: 25, carbs: 55, fat: 8 },
  { name: "Fresh spring rolls (2 pieces)", category: "Vietnamese", calories: 160, protein: 6, carbs: 28, fat: 3 },
  { name: "Chicken banh mi (1 sandwich)", category: "Vietnamese", calories: 450, protein: 25, carbs: 55, fat: 14 },
  { name: "Salmon poke bowl (1 bowl)", category: "Hawaiian", calories: 520, protein: 28, carbs: 62, fat: 17 },
  { name: "Acai bowl (1 bowl)", category: "Brazilian", calories: 350, protein: 5, carbs: 60, fat: 10 },
  { name: "Feijoada (1 cup)", category: "Brazilian", calories: 330, protein: 22, carbs: 28, fat: 14 },
  { name: "Cheese arepa (1 medium)", category: "Venezuelan", calories: 320, protein: 10, carbs: 38, fat: 14 },
  { name: "Beef empanada (1 piece)", category: "Latin American", calories: 280, protein: 10, carbs: 28, fat: 14 },
  { name: "Chimichurri steak (150 g)", category: "Argentinian", calories: 380, protein: 38, carbs: 2, fat: 24 },
  { name: "Peruvian chicken (1 serving)", category: "Peruvian", calories: 320, protein: 35, carbs: 5, fat: 17 }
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
  const { user, supabase } = useAuth();
  const [diary, setDiary] = useState(readDiary);
  const [cloudReady, setCloudReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState("");
  const diaryDate = new Date().toISOString().slice(0, 10);

  useEffect(() => {
    let active = true;
    setCloudReady(false);
    if (!user || !supabase) { setSyncStatus(""); return () => { active = false; }; }
    setSyncStatus("Loading cloud diary…");
    supabase.from("daily_diaries").select("entries,water,calorie_goal")
      .eq("user_id", user.id).eq("diary_date", diaryDate).maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;
        if (error) { setSyncStatus("Cloud sync unavailable: " + error.message); return; }
        const next = data
          ? { entries: Array.isArray(data.entries) ? data.entries : [], water: Number(data.water || 0), goal: Number(data.calorie_goal || 2000) }
          : { entries: [], water: 0, goal: 2000 };
        setDiary(next);
        localStorage.setItem("fitbuddy-diary-" + today, JSON.stringify(next));
        setCloudReady(true);
        setSyncStatus("Synced to your account");
      });
    return () => { active = false; };
  }, [user, supabase, diaryDate]);

  useEffect(() => {
    if (!user || !supabase || !cloudReady) return;
    let active = true;
    supabase.from("daily_diaries").upsert({
      user_id: user.id, diary_date: diaryDate, entries: diary.entries,
      water: diary.water, calorie_goal: diary.goal, updated_at: new Date().toISOString()
    }, { onConflict: "user_id,diary_date" }).then(({ error }) => {
      if (active) setSyncStatus(error ? "Sync error: " + error.message : "Synced to your account");
    });
    return () => { active = false; };
  }, [diary, user, supabase, cloudReady, diaryDate]);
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

      {user && <p className="fb-sync-status" role="status">{syncStatus || "Preparing cloud sync…"}</p>}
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
