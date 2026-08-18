import React from 'react';
import { ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';

export const AntiHypePanel: React.FC = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">
              Anti-Hype Quality Matrix & Content Filter
            </h3>
            <p className="text-xs text-slate-400">
              Down-ranks exaggerated job guarantees, clickbait listicles, and superficial prompt wrappers.
            </p>
          </div>
        </div>

        <span className="bg-amber-950 text-amber-300 border border-amber-800 text-xs font-bold px-3 py-1 rounded-lg">
          Zero-Tolerance Clickbait Filter
        </span>
      </div>

      {/* Side-by-side comparison card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        
        {/* Down-Ranked Hype Column */}
        <div className="bg-rose-950/20 border border-rose-900/40 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold uppercase tracking-wider text-xs border-b border-rose-900/50 pb-2">
            <XCircle className="w-4 h-4" />
            Down-Ranked / Filtered Out (Low-Value Hype)
          </div>
          
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold mt-0.5">•</span>
              <span><strong>Exaggerated Salary & Job Guarantees</strong> ("Make $200k in 14 days without coding")</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold mt-0.5">•</span>
              <span><strong>Superficial Listicles</strong> ("Top 10 secret AI prompt tools")</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold mt-0.5">•</span>
              <span><strong>Sensationalized Claims</strong> ("Stop learning to code, AI takes over tomorrow")</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-400 font-bold mt-0.5">•</span>
              <span><strong>Unsupported Promises & Weak Context</strong></span>
            </li>
          </ul>
        </div>

        {/* Promoted Technical Value Column */}
        <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-wider text-xs border-b border-emerald-900/50 pb-2">
            <CheckCircle2 className="w-4 h-4" />
            Promoted & Recommended (High-Value CS Content)
          </div>

          <ul className="space-y-2 text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold mt-0.5">•</span>
              <span><strong>Educational Technical Concepts</strong> (Distributed System Design, Caching, Ray Tracing)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold mt-0.5">•</span>
              <span><strong>Practical Engineering Trade-offs</strong> (PCIe Gen 5 memory bandwidth, compilation times)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold mt-0.5">•</span>
              <span><strong>Credible Career Roadmaps</strong> (Data structures, Linux networking, clean code)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-400 font-bold mt-0.5">•</span>
              <span><strong>Deep AI/ML Mechanics</strong> (Backpropagation, Tensor math, PyTorch Self-Attention)</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};
