export default function FoodFlag({ flag }) {
  const isPositive = flag.effect === "positive";

  return (
    <div
      className={`border rounded-xl p-4 flex gap-4 items-start ${
        isPositive
          ? "bg-green-50 border-green-200"
          : "bg-red-50 border-red-200"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-lg flex-shrink-0 ${
          isPositive ? "bg-green-200" : "bg-red-200"
        }`}
      >
        {isPositive ? "✓" : "✕"}
      </div>
      <div>
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="font-semibold text-gray-900">{flag.food}</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
              isPositive
                ? "bg-green-200 text-green-800"
                : "bg-red-200 text-red-800"
            }`}
          >
            {isPositive ? "Positive" : "Negative"} — {flag.marker}
          </span>
          <span className="text-xs text-gray-400 capitalize">
            {flag.confidence} confidence
          </span>
        </div>
        <p className="text-sm text-gray-600">{flag.detail}</p>
      </div>
    </div>
  );
}
