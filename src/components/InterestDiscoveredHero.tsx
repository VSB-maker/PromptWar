import React from 'react';
import type { InferredInterestResult } from '../types';
import { Sparkles, BrainCircuit, ArrowDown, Plus } from 'lucide-react';

interface InterestDiscoveredHeroProps {
  inferredInterest: InferredInterestResult;
}

export const InterestDiscoveredHero: React.FC<InterestDiscoveredHeroProps> = ({ inferredInterest }) => {
  const { primaryInterest, confidenceScore, confidenceLevel, contributingSignals } = inferredInterest;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden space-y-8 my-6">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Label */}
      <div className="space-y-2 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold tracking-widest uppercase">
          <Sparkles className="w-3.5 h-3.5" />
          INTEREST DISCOVERED
        </div>

        {/* HERO TITLE */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase max-w-4xl mx-auto leading-tight pt-2">
          {primaryInterest}
        </h2>

        <div className="flex items-center justify-center gap-3 pt-2">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${
            confidenceLevel === 'High' 
              ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700'
              : confidenceLevel === 'Medium'
              ? 'bg-cyan-950/80 text-cyan-300 border-cyan-700'
              : 'bg-amber-950/80 text-amber-300 border-amber-700'
          }`}>
            {confidenceScore}% Confidence ({confidenceLevel})
          </span>
          <span className="text-xs text-slate-400 font-medium italic">
            "Your feed points beyond a single topic."
          </span>
        </div>
      </div>

      {/* Evidence Signals Equation */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 sm:p-6 max-w-3xl mx-auto space-y-4 relative z-10 text-left">
        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-400 border-b border-slate-900 pb-2">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <BrainCircuit className="w-4 h-4" />
            EVIDENCE SIGNAL AGGREGATION
          </span>
          <span>{contributingSignals.length} Input Interactions</span>
        </div>

        {/* Equation Grid */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-2 text-xs">
          {contributingSignals.map((signal, idx) => (
            <React.Fragment key={idx}>
              <div className="bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl flex flex-col text-slate-200 shadow-sm">
                <span className="font-bold text-cyan-300">{signal.extractedConcept}</span>
                <span className="text-[10px] text-slate-500 truncate max-w-[140px]">{signal.reelTitle}</span>
              </div>
              {idx < contributingSignals.length - 1 && (
                <Plus className="w-4 h-4 text-slate-600 shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Arrow Down to Output */}
        <div className="flex justify-center text-cyan-400 pt-1">
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </div>

        {/* Inferred Result Box */}
        <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-slate-950 border border-cyan-500/60 p-4 rounded-xl text-center">
          <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block mb-1">
            Aggregated Domain Result
          </span>
          <span className="text-base font-extrabold text-white">
            {primaryInterest}
          </span>
        </div>
      </div>
    </div>
  );
};
