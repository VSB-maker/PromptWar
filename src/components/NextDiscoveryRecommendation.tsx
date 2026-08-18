import React from 'react';
import type { RecommendationOutput, ContributingSignal } from '../types';
import { Sparkles, Compass, CheckCircle2, AlertCircle } from 'lucide-react';

interface NextDiscoveryRecommendationProps {
  output: RecommendationOutput;
  signals: ContributingSignal[];
}

export const NextDiscoveryRecommendation: React.FC<NextDiscoveryRecommendationProps> = ({ output, signals }) => {
  const {
    recommendedTechReel,
    category,
    difficulty,
    interestDetected
  } = output;

  // Build 4 distinct connection bullet points based on extracted signals
  const connections = [
    `Coding/interview signals (${signals.map(s => s.extractedConcept).slice(0, 2).join(', ')}) indicate software development interest.`,
    `Lifestyle & dev workflow content indicates interest in real-world engineering environments.`,
    `Hardware & system benchmarks reinforce interest in building performant technology.`,
    `This recommendation expands your knowledge into ${recommendedTechReel.title} rather than repeating shallow surface memes.`
  ];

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
              RECOMMENDATION REVEAL
            </span>
            <h3 className="text-2xl font-black text-white tracking-tight">
              NEXT DISCOVERY
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold bg-cyan-950 text-cyan-300 border border-cyan-800 px-3 py-1 rounded-xl">
            CATEGORY: {category}
          </span>
          <span className="text-xs font-mono font-bold bg-indigo-950 text-indigo-300 border border-indigo-800 px-3 py-1 rounded-xl">
            DIFFICULTY: {difficulty}
          </span>
        </div>
      </div>

      {/* Main Recommended Reel Hero Banner */}
      <div className="bg-slate-950 border border-cyan-500/50 rounded-2xl p-6 relative overflow-hidden space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            Curated High-Value Educational Content
          </span>
          <span className="text-xs font-bold text-emerald-400 bg-emerald-950 px-3 py-1 rounded-full border border-emerald-800">
            Educational Rating: {recommendedTechReel.educationalValue}/100
          </span>
        </div>

        <div className={`p-5 rounded-2xl bg-gradient-to-r ${recommendedTechReel.thumbnailGradient} text-white space-y-2 shadow-lg`}>
          <span className="text-xs font-semibold opacity-90">{recommendedTechReel.creatorHandle}</span>
          <h4 className="text-lg sm:text-xl font-black leading-snug">
            {recommendedTechReel.title}
          </h4>
          <p className="text-xs italic text-slate-200/90 leading-relaxed">
            "{recommendedTechReel.transcriptSnippet}"
          </p>
        </div>

        {/* Connections & Reasoning */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
            WHY THIS MATCHES YOU (4 Signal Connections)
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {connections.map((conn, idx) => (
              <div key={idx} className="bg-slate-900/80 p-3 rounded-xl border border-slate-800/80 flex items-start gap-2 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{conn}</span>
              </div>
            ))}
          </div>
        </div>

        {/* DEMO HIGHLIGHT: "WHY NOT ANOTHER JAVA REEL?" */}
        <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-950 border border-amber-800/60 p-4 rounded-xl space-y-1.5 text-xs">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
            <AlertCircle className="w-4 h-4 text-amber-400" />
            Why not recommend another Java Reel?
          </div>
          <p className="text-slate-300 leading-relaxed italic">
            "Because your interactions across memes, vlogs, algorithm jokes, and hardware reviews suggest a broader <strong className="text-white not-italic">{interestDetected}</strong> interest rather than Java-specific interest. The goal is active learning elevation, not endless topic loops."
          </p>
        </div>

      </div>
    </div>
  );
};
