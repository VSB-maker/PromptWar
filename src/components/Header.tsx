import React, { useState } from 'react';
import { Sparkles, ShieldCheck, Info, Cpu, CheckCircle2, AlertTriangle } from 'lucide-react';

export const Header: React.FC = () => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 lg:px-8 py-3.5 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Branding & Competition Tag */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Sparkles className="w-5 h-5 text-slate-950 font-bold" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent">
                ReelMind AI
              </h1>
              <span className="bg-cyan-500/10 text-cyan-400 text-xs font-semibold px-2 py-0.5 rounded-full border border-cyan-500/30">
                Prototype MVP
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Multi-Signal Student Interest Inference & Tech Recommendation Engine
            </p>
          </div>
        </div>

        {/* Right: Status Badges & Quick Info Modal Button */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 bg-slate-800/80 border border-slate-700/80 px-3 py-1.5 rounded-lg text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-300 font-medium">100% Offline Deterministic Engine</span>
          </div>

          <div className="hidden lg:flex items-center gap-2 bg-indigo-950/60 border border-indigo-800/60 px-3 py-1.5 rounded-lg text-xs text-indigo-300">
            <Cpu className="w-4 h-4 text-indigo-400" />
            <span>Anti-Hype Quality Matrix Active</span>
          </div>

          <button
            onClick={() => setShowInfo(true)}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <Info className="w-4 h-4 text-cyan-400" />
            <span>Judge Guide</span>
          </button>
        </div>
      </div>

      {/* Judge Quick Guide Modal */}
      {showInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold text-white">Judge Evaluation Checklist</h3>
              </div>
              <button 
                onClick={() => setShowInfo(false)}
                className="text-slate-400 hover:text-white text-sm font-semibold cursor-pointer px-2 py-1"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-300">
              <div className="bg-cyan-950/40 border border-cyan-800/50 p-3.5 rounded-xl space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-cyan-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  Key Benchmark: Testing Beyond Keyword Matching (Test 1)
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Selecting <strong>Java meme + SWE lifestyle + Algo joke + Dev laptop</strong> infers <strong>Software Engineering & Systems Development</strong> (NOT just Java). It recommends <em>Distributed System Design (Redis Caching)</em> instead of repeating Java syntax content.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
                  <span className="font-semibold text-white block mb-1">1. Interest Evolution Map</span>
                  Shows step-by-step progression from micro-signals to subcategories to broader tech domains.
                </div>
                <div className="bg-slate-800/60 p-3 rounded-lg border border-slate-700/60">
                  <span className="font-semibold text-white block mb-1">2. Anti-Hype Scorecard</span>
                  Detects and down-ranks clickbait ($200k in 14 days) in favor of deep educational engineering content.
                </div>
              </div>

              <div className="bg-amber-950/30 border border-amber-800/40 p-3 rounded-lg text-xs text-amber-200 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  Use the <strong>Test Preset Buttons (Tests 1–6)</strong> at the top of the app to instantly execute pre-configured judging scenarios.
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowInfo(false)}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-2 rounded-xl text-sm transition-colors cursor-pointer"
            >
              Got it, let us evaluate!
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
