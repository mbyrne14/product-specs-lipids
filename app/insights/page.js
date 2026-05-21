import Navbar from "@/components/Navbar";
import FoodFlag from "@/components/FoodFlag";
import { foodFlags } from "@/lib/mockData";

const positiveFlags = foodFlags.filter((f) => f.effect === "positive");
const negativeFlags = foodFlags.filter((f) => f.effect === "negative");

export default function InsightsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Insights</h1>
        <p className="text-gray-500 text-sm mb-2">
          Based on your food log and blood panels from Jan–Apr 2026.
        </p>
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-xs px-3 py-1.5 rounded-full font-medium mb-8">
          🔬 Correlating 4 blood panels · 86 logged days
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center">
            <p className="text-3xl font-bold text-green-600">{positiveFlags.length}</p>
            <p className="text-sm text-gray-500 mt-1">Positive foods</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center">
            <p className="text-3xl font-bold text-red-500">{negativeFlags.length}</p>
            <p className="text-sm text-gray-500 mt-1">Foods to reduce</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-2xl p-5 text-center">
            <p className="text-3xl font-bold text-indigo-600">4</p>
            <p className="text-sm text-gray-500 mt-1">Markers tracked</p>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl px-5 py-3 text-xs text-yellow-800 mb-8">
          <strong>Note:</strong> These insights are indicative and based on correlation, not clinical diagnosis.
          Always consult your doctor before making significant dietary changes.
        </div>

        {/* Foods to eat more of */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Foods to eat more of</h2>
          <p className="text-sm text-gray-500 mb-4">
            These foods have been associated with improvements in your blood markers.
          </p>
          <div className="space-y-3">
            {positiveFlags.map((flag) => (
              <FoodFlag key={flag.id} flag={flag} />
            ))}
          </div>
        </section>

        {/* Foods to reduce */}
        <section className="mb-10">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Foods to reduce</h2>
          <p className="text-sm text-gray-500 mb-4">
            These foods have been associated with worsening trends in your blood markers.
          </p>
          <div className="space-y-3">
            {negativeFlags.map((flag) => (
              <FoodFlag key={flag.id} flag={flag} />
            ))}
          </div>
        </section>

        {/* What's next */}
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
          <h2 className="text-base font-semibold text-indigo-900 mb-2">What to do next</h2>
          <ul className="space-y-2 text-sm text-indigo-800">
            <li className="flex items-start gap-2">
              <span className="text-indigo-400 mt-0.5">→</span>
              Continue logging your meals daily to strengthen the correlation accuracy.
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-400 mt-0.5">→</span>
              Get your next blood panel around <strong>10 Jul 2026</strong> (3-month cycle recommended).
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-400 mt-0.5">→</span>
              Try reducing red meat intake for 6 weeks and compare your next LDL reading.
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}
