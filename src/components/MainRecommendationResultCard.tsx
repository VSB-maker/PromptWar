import React, { useState } from 'react';
import type { RecommendationOutput } from '../types';
import { 
  Sparkles, 
  BrainCircuit,
  Copy,
  CheckCircle2,
  Film,
  Compass,
  Tag,
  ShieldCheck
} from 'lucide-react';

interface MainRecommendationResultCardProps {
  output: RecommendationOutput;
}

export const MainRecommendationResultCard: React.FC<MainRecommendationResultCardProps> = ({ output }) => {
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

  const currentReelsText = currentReels.map(r => r.title).join(' + ');

  const formattedText = `CURRENT REEL: ${currentReelsText}
INTEREST DETECTED: ${interestDetected}
WHY: ${whyInterestDetected}
RECOMMENDED TECH REEL: ${recommendedTechReel.title} (${recommendedTechReel.creatorHandle})
CATEGORY: ${category}
WHY THIS RECOMMENDATION: ${whyRecommendation}
DIFFICULTY: ${difficulty}
CONFIDENCE: ${confidence}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/80 border-2 border-cyan-500/60 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden my-6">
      
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyan-900/50 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500 text-slate-950 font-black shadow-lg shadow-cyan-500/30">
            <Sparkles className="w-6 h-6 fill-slate-950" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
              MAIN OUTPUT SECTION
            </span>
            <h2 className="text-2xl font-black text-white tracking-tight">
              FINAL AI RECOMMENDATION RESULT
            </h2>
          </div>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center gap-2 bg-slate-950 hover:bg-slate-800 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold px-4 py-2 rounded-xl transition-all shadow-md cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-cyan-400" />
              <span>Copy Required Schema</span>
            </>
          )}
        </button>
      </div>

      {/* Clean AI Explanation Card (Exact 8-Field Output Schema) */}
      <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5 text-sm shadow-xl relative z-10">
        
        {/* 1. CURRENT REEL */}
        <div className="space-y-1.5 pb-4 border-b border-slate-900">
          <div className="flex items-center gap-2 text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
            <Film className="w-4 h-4" />
            CURRENT REEL:
          </div>
          <p className="text-white font-semibold text-sm leading-relaxed bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            {currentReelsText}
          </p>
        </div>

        {/* 2. INTEREST DETECTED */}
        <div className="space-y-1.5 pb-4 border-b border-slate-900">
          <div className="flex items-center gap-2 text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
            <BrainCircuit className="w-4 h-4 text-cyan-400" />
            INTEREST DETECTED:
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xl sm:text-2xl font-black text-white bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
              {interestDetected}
            </span>
          </div>
        </div>

        {/* 3. WHY */}
        <div className="space-y-1.5 pb-4 border-b border-slate-900">
          <div className="flex items-center gap-2 text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
            <Sparkles className="w-4 h-4" />
            WHY:
          </div>
          <p className="text-slate-300 italic leading-relaxed bg-cyan-950/30 p-3.5 rounded-xl border border-cyan-900/40">
            "{whyInterestDetected}"
          </p>
        </div>

        {/* 4. RECOMMENDED TECH REEL */}
        <div className="space-y-1.5 pb-4 border-b border-slate-900">
          <div className="flex items-center gap-2 text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
            <Compass className="w-4 h-4" />
            RECOMMENDED TECH REEL:
          </div>
          <div className="bg-slate-900 p-4 rounded-xl border border-cyan-500/40 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-base font-extrabold text-white">{recommendedTechReel.title}</span>
              <span className="text-xs font-mono font-bold text-cyan-400">{recommendedTechReel.creatorHandle}</span>
            </div>
            <p className="text-xs text-slate-400 italic">"{recommendedTechReel.transcriptSnippet}"</p>
          </div>
        </div>

        {/* 5. CATEGORY */}
        <div className="space-y-1.5 pb-4 border-b border-slate-900">
          <div className="flex items-center gap-2 text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
            <Tag className="w-4 h-4" />
            CATEGORY:
          </div>
          <div>
            <span className="bg-cyan-950 text-cyan-300 border border-cyan-800 text-xs font-mono font-extrabold px-3 py-1 rounded-lg inline-block">
              {category}
            </span>
          </div>
        </div>

        {/* 6. WHY THIS RECOMMENDATION */}
        <div className="space-y-1.5 pb-4 border-b border-slate-900">
          <div className="flex items-center gap-2 text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            WHY THIS RECOMMENDATION:
          </div>
          <p className="text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
            {whyRecommendation}
          </p>
        </div>

        {/* 7. DIFFICULTY & 8. CONFIDENCE */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <div className="text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
              DIFFICULTY:
            </div>
            <div className="text-base font-extrabold text-indigo-300">
              {difficulty}
            </div>
          </div>

          <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-800 space-y-1">
            <div className="text-cyan-400 font-mono font-extrabold text-xs tracking-wider">
              CONFIDENCE:
            </div>
            <div className="text-base font-extrabold text-emerald-400">
              {confidence}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
