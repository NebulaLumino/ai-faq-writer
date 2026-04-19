"use client";

import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [category, setCategory] = useState("Product");
  const [audience, setAudience] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setResult("");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, category, audience }),
    });
    const data = await res.json();
    setResult(data.result || data.error || "Something went wrong.");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <header className="border-b border-teal-500/20 py-6 px-8">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-xl">✦</div>
          <div>
            <h1 className="text-xl font-bold text-teal-400">AI FAQ & Knowledge Base Writer</h1>
            <p className="text-xs text-gray-400">Generate comprehensive FAQ articles instantly</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-8 py-10 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Topic / Product *</label>
            <input value={topic} onChange={e => setTopic(e.target.value)}
              placeholder="e.g. Project management features"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition">
              {["Product","Technical Support","Billing","Onboarding","General","Troubleshooting"].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-300 mb-2">Target Audience</label>
            <input value={audience} onChange={e => setAudience(e.target.value)}
              placeholder="e.g. New users, Enterprise customers"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-teal-500 transition" />
          </div>
        </div>

        <button
          onClick={generate}
          disabled={loading || !topic.trim()}
          className="w-full bg-teal-600 hover:bg-teal-500 disabled:bg-teal-800 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2"
        >
          {loading ? <><span className="animate-spin">◌</span> Generating...</> : <>✦ Generate FAQ Articles</>}
        </button>

        {result && (
          <div className="mt-8 bg-gray-800/40 border border-teal-500/30 rounded-2xl p-6">
            <h3 className="text-teal-400 font-semibold mb-4">FAQ Articles</h3>
            <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed">{result}</pre>
          </div>
        )}
      </main>
    </div>
  );
}