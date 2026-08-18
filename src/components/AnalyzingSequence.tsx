import React, { useEffect, useState } from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Database, BrainCircuit, Search, Loader2 } from 'lucide-react';

interface AnalyzingSequenceProps {
  onComplete: () => void;
}

const ANALYSIS_STEPS = [
  { message: 'Reading Reel context', icon: Search, progress: 16 },
  { message: 'Comparing interaction signals', icon: BrainCircuit, progress: 33 },
  { message: 'Connecting related interests', icon: Database, progress: 50 },
  { message: 'Inferring broader technology interest', icon: Sparkles, progress: 66 },
  { message: 'Checking recommendation quality', icon: ShieldCheck, progress: 83 },
  { message: 'Filtering low-value / hype content', icon: CheckCircle2, progress: 100 },
];

export const AnalyzingSequence: React.FC<AnalyzingSequenceProps> = ({ onComplete }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    // 350 ms per step to satisfy 300-500 ms delay requirement
    const interval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < ANALYSIS_STEPS.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return prev;
        }
      });
    }, 380);

    return () => clearInterval(interval);
  }, [onComplete]);

  const step = ANALYSIS_STEPS[currentStepIndex];
  const Icon = step.icon;

  return (
    <div className="bg-slate-900/90 border border-cyan-500/40 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl backdrop-blur-xl relative overflow-hidden my-8 animate-fade-in-up">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 pointer-events-none" />

      <div className="inline-flex p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-2 relative">
        <Icon className="w-8 h-8 animate-pulse" />
        <Loader2 className="w-4 h-4 animate-spin absolute -top-1 -right-1 text-cyan-300" />
      </div>

      <div className="space-y-2 max-w-md mx-auto">
        <h3 className="text-xl font-bold text-white tracking-tight">
          Analyzing your feed signals...
        </h3>
        <p className="text-sm text-cyan-300 font-mono font-semibold transition-all duration-300">
          Step {currentStepIndex + 1}: {step.message}
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="max-w-md mx-auto space-y-2">
        <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
          <div 
            className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${step.progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>{currentStepIndex + 1} of 6 Completed</span>
          <span className="font-bold text-cyan-400">{step.progress}%</span>
        </div>
      </div>

      {/* 6-step checklist appearing step by step */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-w-xl mx-auto text-xs text-left pt-2">
        {ANALYSIS_STEPS.map((s, idx) => {
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          return (
            <div 
              key={idx} 
              className={`p-3 rounded-xl border transition-all duration-300 ${
                isDone 
                  ? 'bg-slate-950 border-cyan-900/60 text-cyan-400 font-medium' 
                  : isCurrent 
                  ? 'bg-cyan-950/60 border-cyan-500 text-white font-bold shadow-md shadow-cyan-950/50 scale-[1.02]'
                  : 'bg-slate-950/40 border-slate-800/40 text-slate-600 opacity-40'
              }`}
            >
              <div className="flex items-center gap-2">
                {isDone ? (
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                ) : isCurrent ? (
                  <Loader2 className="w-4 h-4 text-cyan-300 animate-spin shrink-0" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-slate-700 shrink-0" />
                )}
                <span className="truncate">{s.message}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
