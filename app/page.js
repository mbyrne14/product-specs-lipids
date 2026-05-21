import Link from "next/link";

const features = [
  {
    icon: "🥗",
    title: "Log Your Food",
    desc: "Quickly log what you eat each day. We match your entries against a comprehensive nutrition database to extract key biomarker-relevant nutrients.",
  },
  {
    icon: "🩸",
    title: "Connect Your Blood Panel",
    desc: "Sync with Apple Health, Quest Diagnostics, or LabCorp. We track your lipid markers — LDL, HDL, Triglycerides, and Total Cholesterol — over time.",
  },
  {
    icon: "🔬",
    title: "See What's Affecting You",
    desc: "Our correlation engine compares your diet in the weeks before each blood draw and flags which foods are helping or hurting your markers.",
  },
];

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with food logging.",
    features: [
      "Daily food logging",
      "Nutrition breakdown",
      "7-day history",
    ],
    cta: "Get started",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "per month",
    description: "Full correlation insights.",
    features: [
      "Everything in Free",
      "Blood panel sync",
      "Food–biomarker correlation",
      "Trend charts",
      "Unlimited history",
      "Email reports",
    ],
    cta: "Start 14-day free trial",
    highlight: true,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-indigo-600 font-bold text-xl">
            Bio<span className="text-gray-900">Track</span>
          </span>
          <div className="flex items-center gap-4">
            <Link href="/auth/signin" className="text-sm text-gray-600 hover:text-gray-900">
              Sign in
            </Link>
            <Link
              href="/auth/signup"
              className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Get started free
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm px-4 py-1.5 rounded-full mb-6 font-medium">
          🧬 Personalised nutrition — powered by your own blood data
        </div>
        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
          Know exactly which foods are{" "}
          <span className="text-indigo-600">affecting your blood markers</span>
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10">
          BioTrack connects your daily food log to your blood panel results,
          identifying what to eat more of — and what to cut — based on your own
          biology.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/auth/signup"
            className="bg-indigo-600 text-white px-8 py-3 rounded-xl text-base font-semibold hover:bg-indigo-700 transition-colors"
          >
            Start free trial
          </Link>
          <Link
            href="/dashboard"
            className="text-indigo-600 px-8 py-3 rounded-xl text-base font-semibold border border-indigo-200 hover:bg-indigo-50 transition-colors"
          >
            View demo →
          </Link>
        </div>
        <p className="text-sm text-gray-400 mt-4">14-day free trial · No credit card required</p>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            How it works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Biomarkers */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Built around your lipid panel
            </h2>
            <p className="text-gray-500 mb-6">
              v1 focuses on the four most impactful cardiovascular markers.
              More panels — glucose, inflammation, thyroid — coming soon.
            </p>
            <ul className="space-y-3">
              {["LDL Cholesterol", "HDL Cholesterol", "Triglycerides", "Total Cholesterol"].map(
                (m) => (
                  <li key={m} className="flex items-center gap-3 text-gray-700">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                    {m}
                  </li>
                )
              )}
            </ul>
          </div>
          <div className="bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="text-xs text-red-600 font-medium mb-1">NEGATIVE — LDL Cholesterol</div>
                <div className="font-semibold text-gray-900 text-sm">Red meat (ribeye, burgers)</div>
                <div className="text-xs text-gray-500 mt-1">
                  High saturated fat in the 4 weeks before your April panel correlates with your LDL increase.
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="text-xs text-green-600 font-medium mb-1">POSITIVE — HDL Cholesterol</div>
                <div className="font-semibold text-gray-900 text-sm">Oily fish (salmon, mackerel)</div>
                <div className="text-xs text-gray-500 mt-1">
                  Omega-3 intake correlated with a +2 mg/dL HDL improvement in your April panel.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Simple pricing</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-8 border ${
                  tier.highlight
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "bg-white border-gray-200 text-gray-900"
                }`}
              >
                <div className="text-sm font-medium opacity-70 mb-2">{tier.name}</div>
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="opacity-60 mb-1 text-sm">/ {tier.period}</span>
                </div>
                <p className={`text-sm mb-6 ${tier.highlight ? "text-indigo-200" : "text-gray-500"}`}>
                  {tier.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <span className={tier.highlight ? "text-indigo-300" : "text-indigo-500"}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/signup"
                  className={`block text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    tier.highlight
                      ? "bg-white text-indigo-600 hover:bg-indigo-50"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-10 text-center text-sm text-gray-400">
        <p>BioTrack is not a medical device. Results are indicative, not clinically diagnostic.</p>
        <p className="mt-1">© 2026 BioTrack. All rights reserved.</p>
      </footer>
    </div>
  );
}
