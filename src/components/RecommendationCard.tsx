import React, { useState } from 'react';
import type { RecommendationOutput, ContributingSignal } from '../types';
import { 
  Sparkles, 
  Compass, 
  BrainCircuit,
  Copy,
  CheckCircle2
} from 'lucide-react';

interface RecommendationCardProps {
  output: RecommendationOutput;
  signals: ContributingSignal[];
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ output, signals }) => {
  const [copied, setCopied] = useState(false);

  const {
    currentReels,
    interestDetected,
    whyInterestDetected,
    recommendedTechReel,
    category,
    whyRecommendation,
    difficulty,
    confidence
  } = output;

  // Format exact plain text output string matching the problem statement specification
  const formattedTextOutput = `CURRENT REEL: ${currentReels.map(r => r.title).join(' | ')}
INTEREST DETECTED: ${interestDetected}
WHY: ${whyInterestDetected}
RECOMMENDED TECH REEL: ${recommendedTechReel.title} (${recommendedTechReel.creatorHandle})
CATEGORY: ${category}
WHY THIS RECOMMENDATION: ${whyRecommendation}
DIFFICULTY: ${difficulty}
CONFIDENCE: ${confidence}`;

  const handleCopyText = () => {
    navigator.clipboard.writeText(formattedTextOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 shadow-md">
            <Compass className="w-6 h-6 font-bold" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
              EXPLAINABLE AI RECOMMENDATION ENGINE
            </span>
            <h3 className="text-xl font-black text-white tracking-tight">
              Competition Output & AI Reasoning
            </h3>
          </div>
        </div>

        <button
          onClick={handleCopyText}
          className="flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 border border-cyan-900/60 text-cyan-300 text-xs font-mono font-bold px-3 py-1.5 rounded-xl transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Output Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-cyan-400" />
              <span>Copy Required Output Format</span>
            </>
          )}
        </button>
      </div>

      {/* EXACT REQUIRED OUTPUT FORMAT BOX (Clean Monospace Competition Block) */}
      <div className="bg-slate-950 border border-cyan-500/50 rounded-2xl p-5 font-mono text-xs text-slate-200 space-y-2.5 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-900 pb-2 text-[11px]">
          <span className="text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            REQUIRED OUTPUT FORMAT (PROBLEM STATEMENT SCHEMA)
          </span>
          <span className="text-slate-500">Structured Text Audit</span>
        </div>

        <div className="space-y-2 text-slate-300 leading-relaxed pt-1">
          <div>
            <span className="text-cyan-400 font-bold">CURRENT REEL:</span>{' '}
            <span className="text-white">{currentReels.map(r => r.title).join(' + ')}</span>
          </div>

          <div>
            <span className="text-cyan-400 font-bold">INTEREST DETECTED:</span>{' '}
            <span className="text-white font-extrabold underline decoration-cyan-500 decoration-2">{interestDetected}</span>
          </div>

          <div>
            <span className="text-cyan-400 font-bold">WHY:</span>{' '}
            <span className="text-slate-300 italic">{whyInterestDetected}</span>
          </div>

          <div>
            <span className="text-cyan-400 font-bold">RECOMMENDED TECH REEL:</span>{' '}
            <span className="text-white font-bold">{recommendedTechReel.title}</span> ({recommendedTechReel.creatorHandle})
          </div>

          <div>
            <span className="text-cyan-400 font-bold">CATEGORY:</span>{' '}
            <span className="bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded text-[11px] font-bold">{category}</span>
          </div>

          <div>
            <span className="text-cyan-400 font-bold">WHY THIS RECOMMENDATION:</span>{' '}
            <span className="text-slate-300">{whyRecommendation}</span>
          </div>

          <div className="flex flex-wrap gap-4 pt-1 border-t border-slate-900">
            <div>
              <span className="text-cyan-400 font-bold">DIFFICULTY:</span>{' '}
              <span className="text-indigo-300 font-bold">{difficulty}</span>
            </div>
            <div>
              <span className="text-cyan-400 font-bold">CONFIDENCE:</span>{' '}
              <span className="text-emerald-400 font-bold">{confidence}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Extracted Evidence Signal Weights Breakdown */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-400 border-b border-slate-900 pb-2">
          <span className="flex items-center gap-1.5 text-cyan-400">
            <BrainCircuit className="w-4 h-4" />
            EXTRACTED REEL EVIDENCE & SIGNAL WEIGHTS
          </span>
          <span>{signals.length} Micro-Signals Analyzed</span>
        </div>
        
        <div className="flex flex-wrap gap-2 pt-1">
          {signals.map((sig, i) => (
            <div key={i} className="text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300 flex items-center gap-2">
              <span className="text-cyan-400 font-bold">{sig.extractedConcept}</span>
              <span className="text-slate-500">•</span>
              <span className="text-slate-400">{sig.reelTitle}</span>
              <span className="text-slate-400 font-bold bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                {sig.weight}x
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
