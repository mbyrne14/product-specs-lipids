"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { foodLog } from "@/lib/mockData";

const meals = ["Breakfast", "Lunch", "Dinner", "Snack"];

const groupByDate = (entries) =>
  entries.reduce((acc, e) => {
    if (!acc[e.date]) acc[e.date] = [];
    acc[e.date].push(e);
    return acc;
  }, {});

export default function LogPage() {
  const [food, setFood] = useState("");
  const [meal, setMeal] = useState("Breakfast");
  const [submitted, setSubmitted] = useState(false);
  const [entries, setEntries] = useState(foodLog);

  const grouped = groupByDate(entries);
  const dates = Object.keys(grouped).sort((a, b) => (a > b ? -1 : 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!food.trim()) return;
    const newEntry = {
      id: Date.now(),
      date: "2026-05-21",
      meal,
      food,
      calories: Math.floor(Math.random() * 400 + 150),
      fat: Math.floor(Math.random() * 20 + 2),
      saturatedFat: Math.floor(Math.random() * 8 + 1),
      cholesterol: Math.floor(Math.random() * 100),
    };
    setEntries([newEntry, ...entries]);
    setFood("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Food Log</h1>
        <p className="text-gray-500 text-sm mb-8">
          Log what you eat each day. The more complete your log, the more accurate your insights.
        </p>

        {/* Log form */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Add an entry</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex gap-3">
              {meals.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMeal(m)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                    meal === m
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                What did you eat?
              </label>
              <input
                type="text"
                value={food}
                onChange={(e) => setFood(e.target.value)}
                placeholder="e.g. Grilled salmon with steamed broccoli"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
            >
              Add entry
            </button>
            {submitted && (
              <p className="text-green-600 text-sm font-medium">Entry logged successfully!</p>
            )}
          </form>
        </div>

        {/* History */}
        <div className="space-y-6">
          {dates.map((date) => (
            <div key={date}>
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                {date === "2026-05-21" ? "Today — " : ""}{date}
              </h3>
              <div className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-100">
                {grouped[date].map((entry) => (
                  <div key={entry.id} className="px-5 py-4 flex items-center gap-4">
                    <div className="w-20 flex-shrink-0">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md font-medium">
                        {entry.meal}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{entry.food}</p>
                    </div>
                    <div className="text-right flex-shrink-0 space-y-0.5">
                      <p className="text-sm font-semibold text-gray-800">{entry.calories} kcal</p>
                      <p className="text-xs text-gray-400">
                        {entry.fat}g fat · {entry.saturatedFat}g sat fat
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
