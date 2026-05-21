import Navbar from "@/components/Navbar";
import MarkerCard from "@/components/MarkerCard";
import FoodFlag from "@/components/FoodFlag";
import Link from "next/link";
import { bloodMarkers, foodFlags, foodLog } from "@/lib/mockData";

export default function DashboardPage() {
  const todayLog = foodLog.filter((e) => e.date === "2026-05-21");
  const topFlags = foodFlags.slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome bar */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Good morning, Michael 👋</h1>
            <p className="text-gray-500 text-sm mt-1">
              Last blood panel: <span className="font-medium text-gray-700">10 Apr 2026</span> · Next recommended: <span className="font-medium text-gray-700">10 Jul 2026</span>
            </p>
          </div>
          <Link
            href="/log"
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
          >
            + Log today's food
          </Link>
        </div>

        {/* Streak banner */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-6 py-4 flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔥</span>
            <div>
              <p className="font-semibold text-indigo-900">12-day logging streak</p>
              <p className="text-sm text-indigo-600">Keep it up — 2 more weeks and your next insight will be ready.</p>
            </div>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${i < 12 ? "bg-indigo-500" : "bg-indigo-200"}`}
              />
            ))}
          </div>
        </div>

        {/* Blood markers */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Blood Markers</h2>
            <Link href="/blood-panel" className="text-sm text-indigo-600 hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {bloodMarkers.map((marker) => (
              <MarkerCard key={marker.id} marker={marker} />
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Food flags */}
          <section className="md:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Your Food Flags</h2>
              <Link href="/insights" className="text-sm text-indigo-600 hover:underline">
                See all insights →
              </Link>
            </div>
            <div className="space-y-3">
              {topFlags.map((flag) => (
                <FoodFlag key={flag.id} flag={flag} />
              ))}
            </div>
          </section>

          {/* Today's log summary */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">Today&apos;s Log</h2>
              <Link href="/log" className="text-sm text-indigo-600 hover:underline">
                Add entry →
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3">
              {todayLog.length === 0 ? (
                <p className="text-sm text-gray-400 text-center py-4">Nothing logged yet today.</p>
              ) : (
                todayLog.map((entry) => (
                  <div key={entry.id} className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{entry.food}</p>
                      <p className="text-xs text-gray-400">{entry.meal}</p>
                    </div>
                    <span className="text-xs text-gray-500 whitespace-nowrap">{entry.calories} kcal</span>
                  </div>
                ))
              )}
              <div className="border-t border-gray-100 pt-3">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Total calories</span>
                  <span className="font-semibold text-gray-800">
                    {todayLog.reduce((sum, e) => sum + e.calories, 0)} kcal
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Saturated fat</span>
                  <span className="font-semibold text-gray-800">
                    {todayLog.reduce((sum, e) => sum + e.saturatedFat, 0)}g
                  </span>
                </div>
              </div>
            </div>

            {/* Next action */}
            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
              <p className="text-xs font-semibold text-yellow-800 mb-1">Recommended action</p>
              <p className="text-sm text-yellow-700">
                Log dinner to complete today&apos;s record and improve your next insight.
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
