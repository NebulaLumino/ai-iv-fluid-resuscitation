"use client";

import { useState } from "react";

export default function Home() {
  const [inputs, setInputs] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!inputs.trim()) return;
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputs }),
      });
      const data = await res.json();
      setResult(data.result || "No result returned.");
    } catch (e) {
      setResult("Error: " + String(e));
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8 gap-8">
      <div className="max-w-3xl w-full flex flex-col gap-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent mb-2">
            💉 IV Fluid Resuscitation Advisor
          </h1>
          <p className="text-gray-400 text-lg">
            Input patient weight, vital signs, labs (Na, K, Hgb), and indication to receive crystalloid/colloid recommendation with rate and volume targets.
          </p>
        </div>

        <div className="bg-gray-800/50 border border-pink-500/20 rounded-2xl p-6 flex flex-col gap-4">
          <label className="text-sm font-semibold text-pink-300 uppercase tracking-wide">
            Patient / Lab Inputs
          </label>
          <textarea
            className="w-full bg-gray-900/80 border border-pink-500/30 rounded-xl p-4 text-white placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-pink-500/50"
            rows={10}
            placeholder={`Example:\nWeight: 70 kg\nVitals: HR 110, BP 85/55, MAP 65, SpO2 94%\nLabs: Na 138, K 3.8, Hgb 10.2, Hct 30%\nIndication: septic shock, resuscitation phase\nUOP: 0.3 mL/kg/hr\nCurrent IVF: NS running at 100 mL/hr\n\nPaste patient data here...`}
            value={inputs}
            onChange={(e) => setInputs(e.target.value)}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !inputs.trim()}
            className="bg-pink-600 hover:bg-pink-500 disabled:bg-pink-800 disabled:text-gray-500 text-white font-semibold py-3 px-6 rounded-xl transition-colors self-end"
          >
            {loading ? "Calculating..." : "Generate IV Fluid Recommendation"}
          </button>
        </div>

        {result && (
          <div className="bg-gray-800/50 border border-pink-500/20 rounded-2xl p-6">
            <h2 className="text-sm font-semibold text-pink-300 uppercase tracking-wide mb-4">IV Fluid Recommendation</h2>
            <div className="prose prose-invert prose-pink max-w-none text-gray-200 whitespace-pre-wrap text-sm leading-relaxed">
              {result}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
