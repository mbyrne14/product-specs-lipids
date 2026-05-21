export default function MarkerCard({ marker }) {
  const statusStyles = {
    normal: "bg-green-50 border-green-200 text-green-700",
    high: "bg-red-50 border-red-200 text-red-700",
    low: "bg-yellow-50 border-yellow-200 text-yellow-700",
    borderline: "bg-orange-50 border-orange-200 text-orange-700",
  };

  const trendIcon = {
    up: "↑",
    down: "↓",
    stable: "→",
  };

  const trendColor = {
    up: marker.id === "hdl" ? "text-green-600" : "text-red-500",
    down: marker.id === "hdl" ? "text-red-500" : "text-green-600",
    stable: "text-gray-400",
  };

  return (
    <div className={`border rounded-xl p-5 ${statusStyles[marker.status]}`}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm font-medium opacity-80">{marker.name}</span>
        <span className={`text-lg font-bold ${trendColor[marker.trend]}`}>
          {trendIcon[marker.trend]}
        </span>
      </div>
      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold">{marker.value}</span>
        <span className="text-sm opacity-70 mb-1">{marker.unit}</span>
      </div>
      <div className="mt-3 text-xs opacity-70">
        <span>
          Ref: {marker.referenceMax < 999 ? `< ${marker.referenceMax}` : `> ${marker.referenceMin}`} {marker.unit}
        </span>
        <span className="ml-3">
          Prev: {marker.previousValue} {marker.unit}
        </span>
      </div>
    </div>
  );
}
