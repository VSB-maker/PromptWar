import React from 'react';
import { Sparkles, Compass } from 'lucide-react';

interface BeforeAnalysisEmptyStateProps {
  selectedCount: number;
  onAnalyze: () => void;
}

export const BeforeAnalysisEmptyState: React.FC<BeforeAnalysisEmptyStateProps> = ({
  selectedCount,
  onAnalyze,
}) => {
  return (
    <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-3xl p-8 sm:p-12 text-center space-y-6 my-8 relative overflow-hidden">
      <div className="max-w-md mx-auto space-y-3">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-slate-400">
          <Compass className="w-7 h-7 text-cyan-400" />
        </div>

        <div className="space-y-1">
          <span className="text-[11px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
            INTEREST DISCOVERY
          </span>
          <h3 className="text-xl font-bold text-slate-200">
            Waiting for your feed interest signals...
          </h3>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Select or toggle Reels from your activity feed above, then click <strong className="text-white font-semibold">"Analyze My Feed"</strong> to discover the underlying technology interest connecting them.
        </p>

        <div className="pt-3">
          <button
            onClick={onAnalyze}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold px-6 py-3 rounded-2xl text-sm shadow-xl shadow-cyan-500/20 transition-all transform hover:scale-[1.03] cursor-pointer"
          >
            <Sparkles className="w-4 h-4 fill-slate-950" />
            <span>Analyze My Feed ({selectedCount} Selected)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
