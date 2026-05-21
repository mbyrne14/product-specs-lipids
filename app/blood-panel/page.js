"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import { bloodMarkers, markerTrend } from "@/lib/mockData";

const statusLabel = {
  normal: { label: "In Range", cls: "bg-green-100 text-green-700" },
  high: { label: "High", cls: "bg-red-100 text-red-700" },
  borderline: { label: "Borderline", cls: "bg-orange-100 text-orange-700" },
  low: { label: "Low", cls: "bg-yellow-100 text-yellow-700" },
};

const labOptions = ["Apple Health", "Quest Diagnostics", "LabCorp", "Enter manually"];

export default function BloodPanelPage() {
  const [activeTab, setActiveTab] = useState("results");
  const [selectedLab, setSelectedLab] = useState(null);
  const [connected, setConnected] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Blood Panel</h1>
        <p className="text-gray-500 text-sm mb-6">
          Connect your lab account or enter results manually. We track your lipid markers over time.
        </p>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 rounded-xl p-1 mb-8 w-fit">
          {["results", "connect"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                activeTab === tab
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab === "results" ? "My Results" : "Connect Lab"}
            </button>
          ))}
        </div>

        {activeTab === "results" && (
          <>
            {/* Latest panel */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-semibold text-gray-800">Latest Panel — 10 Apr 2026</h2>
                <button className="text-sm text-indigo-600 hover:underline">+ Add new results</button>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {bloodMarkers.map((marker) => {
                  const st = statusLabel[marker.status];
                  const pct = Math.min(
                    100,
                    marker.referenceMax < 999
                      ? (marker.value / marker.referenceMax) * 100
                      : 70
                  );
                  return (
                    <div key={marker.id} className="bg-white rounded-2xl border border-gray-200 p-5">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium text-gray-700">{marker.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${st.cls}`}>
                          {st.label}
                        </span>
                      </div>
                      <div className="flex items-end gap-2 mb-3">
                        <span className="text-3xl font-bold text-gray-900">{marker.value}</span>
                        <span className="text-sm text-gray-400 mb-1">{marker.unit}</span>
                      </div>
                      {/* Progress bar */}
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                        <div
                          className={`h-full rounded-full ${
                            marker.status === "normal"
                              ? "bg-green-400"
                              : marker.status === "borderline"
                              ? "bg-orange-400"
                              : "bg-red-400"
                          }`}
                          style={{ width: `${Math.min(pct, 100)}%` }}
                        />
                      </div>
                      <div className="flex justify-between text-xs text-gray-400">
                        <span>
                          Reference:{" "}
                          {marker.referenceMax < 999
                            ? `< ${marker.referenceMax}`
                            : `> ${marker.referenceMin}`}{" "}
                          {marker.unit}
                        </span>
                        <span>
                          Prev: {marker.previousValue} {marker.unit}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Trend table */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-100">
                <h2 className="text-base font-semibold text-gray-800">Historical Trend</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Panel Date</th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">LDL</th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">HDL</th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Triglycerides</th>
                      <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Total Chol.</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {markerTrend.map((row, i) => (
                      <tr key={i} className={i === markerTrend.length - 1 ? "bg-indigo-50" : ""}>
                        <td className="px-5 py-3 font-medium text-gray-800">
                          {row.date}
                          {i === markerTrend.length - 1 && (
                            <span className="ml-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">Latest</span>
                          )}
                        </td>
                        <td className={`px-5 py-3 text-right font-medium ${row.ldl > 100 ? "text-red-600" : "text-gray-700"}`}>
                          {row.ldl}
                        </td>
                        <td className={`px-5 py-3 text-right font-medium ${row.hdl >= 40 ? "text-green-600" : "text-red-600"}`}>
                          {row.hdl}
                        </td>
                        <td className={`px-5 py-3 text-right font-medium ${row.triglycerides > 150 ? "text-red-600" : "text-gray-700"}`}>
                          {row.triglycerides}
                        </td>
                        <td className={`px-5 py-3 text-right font-medium ${row.totalCholesterol > 200 ? "text-orange-600" : "text-gray-700"}`}>
                          {row.totalCholesterol}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {activeTab === "connect" && (
          <div className="max-w-lg">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Connect a lab account</h2>
            <div className="space-y-3">
              {labOptions.map((lab) => (
                <button
                  key={lab}
                  onClick={() => setSelectedLab(lab)}
                  className={`w-full flex items-center justify-between px-5 py-4 rounded-xl border text-sm font-medium transition-colors ${
                    selectedLab === lab
                      ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                      : "border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {lab}
                  {selectedLab === lab && <span>✓</span>}
                </button>
              ))}
            </div>
            {selectedLab && (
              <button
                onClick={() => { setConnected(true); }}
                className="mt-5 w-full bg-indigo-600 text-white py-3 rounded-xl text-sm font-semibold hover:bg-indigo-700 transition-colors"
              >
                {connected ? "✓ Connected to " + selectedLab : "Connect to " + selectedLab}
              </button>
            )}
            {connected && (
              <p className="text-green-600 text-sm font-medium mt-3 text-center">
                Successfully connected! Your results will sync shortly.
              </p>
            )}
            <p className="text-xs text-gray-400 mt-4 text-center">
              BioTrack only reads lab values. We never write to your health accounts.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
