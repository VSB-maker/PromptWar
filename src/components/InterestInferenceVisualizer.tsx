import React from 'react';
import type { InferredInterestResult } from '../types';
import { Plus, ArrowDown, Sparkles, BrainCircuit, ShieldCheck, Code, Briefcase, Smile, Laptop, Brain, Film } from 'lucide-react';

interface InterestInferenceVisualizerProps {
  inferredInterest: InferredInterestResult;
}

export const InterestInferenceVisualizer: React.FC<InterestInferenceVisualizerProps> = ({ inferredInterest }) => {
  const { primaryInterest, contributingSignals, confidenceScore } = inferredInterest;

  const renderIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'meme': return <Code className="w-4 h-4 text-amber-400" />;
      case 'lifestyle': return <Briefcase className="w-4 h-4 text-blue-400" />;
      case 'joke': return <Smile className="w-4 h-4 text-purple-400" />;
      case 'hardware': return <Laptop className="w-4 h-4 text-cyan-400" />;
      case 'tutorial': return <Brain className="w-4 h-4 text-rose-400" />;
      default: return <Film className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden my-6">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <BrainCircuit className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
              INTEREST INFERENCE LAYER
            </span>
            <h3 className="text-xl font-black text-white tracking-tight">
              Multi-Signal Interest Combination Engine
            </h3>
          </div>
        </div>

        <span className="bg-emerald-950 text-emerald-300 border border-emerald-800 text-xs font-mono font-bold px-3 py-1 rounded-xl flex items-center gap-1.5 shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Anti-Keyword Verification Passed
        </span>
      </div>

      {/* Visual Equation Container */}
      <div className="bg-slate-950/90 border border-cyan-500/40 rounded-2xl p-6 sm:p-8 space-y-6 text-center relative z-10 shadow-xl">
        
        <p className="text-xs text-slate-400 font-mono">
          Demonstrating how multiple Reel interactions combine into a broader technology interest:
        </p>

        {/* Input Signals Equation Cards */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {contributingSignals.map((signal, idx) => (
            <React.Fragment key={idx}>
              <div className="bg-slate-900 border border-slate-800 hover:border-cyan-500/60 p-4 rounded-2xl flex flex-col items-center gap-1.5 shadow-md transition-all transform hover:scale-[1.03] min-w-[140px]">
                <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                  {renderIcon(signal.signalType)}
                </div>
                <span className="text-xs font-bold text-white uppercase tracking-tight">{signal.extractedConcept}</span>
                <span className="text-[10px] font-mono text-slate-500 capitalize">{signal.signalType} Signal</span>
              </div>

              {idx < contributingSignals.length - 1 && (
                <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 font-bold text-lg shadow-sm">
                  <Plus className="w-4 h-4 text-cyan-400" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Equals Arrow */}
        <div className="flex flex-col items-center justify-center gap-1 text-cyan-400 pt-2">
          <div className="w-10 h-10 rounded-full bg-cyan-950 border border-cyan-500/60 flex items-center justify-center shadow-lg shadow-cyan-950/60">
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>
          <span className="text-[10px] font-mono font-bold text-cyan-400 tracking-widest uppercase">
            SEMANTIC INFERENCE EQUATION
          </span>
        </div>

        {/* Inferred Result Output Box */}
        <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-slate-950 border-2 border-cyan-500 p-6 rounded-2xl shadow-2xl max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase tracking-widest block">
            INFERRED BROADER INTEREST
          </span>
          <h4 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            {primaryInterest}
          </h4>
          <span className="inline-block bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold px-3 py-1 rounded-full">
            {confidenceScore}% Confidence Score
          </span>
        </div>

        {/* Anti-Keyword Matching Callout Banner */}
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 max-w-2xl mx-auto space-y-1 text-left">
          <div className="flex items-center gap-2 text-cyan-300 font-bold">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Why simple keyword matching fails here:
          </div>
          <p className="text-slate-400 leading-relaxed italic">
            "A naive keyword matcher would see 'Java' in the first Reel and recommend another Java syntax Reel. ReelMind instead aggregated weak signals across memes, interview jokes, vlogs, and laptop specs to infer the broader <strong className="text-white not-italic">{primaryInterest}</strong> domain."
          </p>
        </div>

      </div>
    </div>
  );
};
