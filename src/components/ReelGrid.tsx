import React, { useState } from 'react';
import { EXACT_8_REELS } from '../data/mockReels';
import type { ReelItem } from '../types';
import { 
  Square, 
  Film, 
  Info, 
  Clock, 
  AlertTriangle,
  Code,
  Briefcase,
  Smile,
  Laptop,
  Cpu,
  Brain,
  Zap,
  CheckCircle2
} from 'lucide-react';

interface ReelGridProps {
  selectedReelIds: string[];
  onToggleReel: (reelId: string) => void;
  onSelectAll: () => void;
  onClearAll: () => void;
}

export const ReelGrid: React.FC<ReelGridProps> = ({
  selectedReelIds,
  onToggleReel,
  onSelectAll,
  onClearAll,
}) => {
  const [activePreviewReel, setActivePreviewReel] = useState<ReelItem | null>(null);

  const renderCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return <Code className="w-3.5 h-3.5" />;
      case 'Briefcase': return <Briefcase className="w-3.5 h-3.5" />;
      case 'Smile': return <Smile className="w-3.5 h-3.5" />;
      case 'Laptop': return <Laptop className="w-3.5 h-3.5" />;
      case 'Cpu': return <Cpu className="w-3.5 h-3.5" />;
      case 'Brain': return <Brain className="w-3.5 h-3.5" />;
      case 'Zap': return <Zap className="w-3.5 h-3.5" />;
      default: return <Film className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-5">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <span className="text-[11px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
            STEP 1 — YOUR ACTIVITY FEED
          </span>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Your feed says more than you think.
          </h2>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            Select the Reels you've interacted with, then let ReelMind discover the technology interest connecting them.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs shrink-0">
          <button
            onClick={onSelectAll}
            className="text-cyan-400 hover:text-cyan-300 font-semibold px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Select All
          </button>
          <button
            onClick={onClearAll}
            className="text-slate-400 hover:text-slate-200 font-semibold px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Clear
          </button>
          <span className="bg-cyan-950 text-cyan-400 border border-cyan-800 px-3 py-1.5 rounded-xl font-bold">
            {selectedReelIds.length} / {EXACT_8_REELS.length} Active Interest Signals
          </span>
        </div>
      </div>

      {/* Grid of 8 Curated Reels with smooth activation animations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {EXACT_8_REELS.map((reel) => {
          const isSelected = selectedReelIds.includes(reel.id);
          const isHype = reel.category === 'hype';

          return (
            <div
              key={reel.id}
              onClick={() => onToggleReel(reel.id)}
              className={`group relative rounded-2xl border p-4 transition-all duration-300 ease-out cursor-pointer flex flex-col justify-between overflow-hidden transform ${
                isSelected
                  ? 'bg-slate-800/95 border-cyan-400 shadow-xl shadow-cyan-950/60 ring-2 ring-cyan-500/50 scale-[1.02] translate-y-[-2px]'
                  : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-900 hover:border-slate-700 opacity-60 hover:opacity-100 scale-100'
              }`}
            >
              {/* Active Glow Badge Overlay when selected */}
              {isSelected && (
                <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500" />
              )}

              {/* Thumbnail Top Frame */}
              <div className={`h-28 rounded-xl bg-gradient-to-br ${reel.thumbnailGradient} p-3 flex flex-col justify-between relative shadow-inner mb-3 transition-transform duration-300 group-hover:scale-[1.01]`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full flex items-center gap-1 backdrop-blur-md ${
                    isHype 
                      ? 'bg-amber-500/90 text-slate-950' 
                      : 'bg-slate-950/70 text-slate-100 border border-white/20'
                  }`}>
                    {renderCategoryIcon(reel.iconName)}
                    {reel.category.toUpperCase()}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePreviewReel(reel);
                    }}
                    className="p-1.5 rounded-lg bg-slate-950/60 text-slate-300 hover:text-white hover:bg-slate-950 transition-colors"
                    title="Inspect Transcript & Interest Signals"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-end justify-between">
                  <span className="text-[11px] font-medium text-white/90 drop-shadow flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {reel.duration}s
                  </span>
                  <div className={`flex items-center gap-1.5 backdrop-blur-md px-2.5 py-0.5 rounded-lg text-[10px] font-bold text-white transition-all ${
                    isSelected ? 'bg-cyan-950 border border-cyan-500/60 text-cyan-300' : 'bg-slate-950/80 text-slate-400'
                  }`}>
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 fill-cyan-950 animate-pulse" />
                        <span className="text-cyan-300 font-extrabold font-mono">ACTIVATED</span>
                      </>
                    ) : (
                      <>
                        <Square className="w-3.5 h-3.5 text-slate-400" />
                        <span className="text-slate-400 font-mono">SKIPPED</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Title & Creator */}
              <div className="space-y-1.5">
                <h4 className={`text-xs font-bold transition-colors line-clamp-2 leading-snug ${
                  isSelected ? 'text-white' : 'text-slate-300 group-hover:text-cyan-300'
                }`}>
                  {reel.title}
                </h4>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>{reel.creatorHandle}</span>
                  {isHype && (
                    <span className="text-[10px] font-bold text-amber-400 flex items-center gap-1 bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-800/50">
                      <AlertTriangle className="w-3 h-3" /> Hype {reel.hypeScore}
                    </span>
                  )}
                </div>
              </div>

              {/* Tags / Micro Interest Signals */}
              <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap gap-1">
                {reel.tags.slice(0, 3).map((tag, idx) => (
                  <span key={idx} className={`text-[10px] font-mono px-1.5 py-0.5 rounded border transition-colors ${
                    isSelected 
                      ? 'text-cyan-300 bg-cyan-950/80 border-cyan-800/80' 
                      : 'text-slate-400 bg-slate-950 border-slate-800'
                  }`}>
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Reel Transcript & Micro-Signal Inspector Modal */}
      {activePreviewReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-fade-in-up">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Info className="w-5 h-5 text-cyan-400" />
                <h4 className="text-base font-bold text-white">Reel Interest Signal Inspector</h4>
              </div>
              <button 
                onClick={() => setActivePreviewReel(null)}
                className="text-slate-400 hover:text-white text-sm font-semibold cursor-pointer"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold">Title</span>
                <p className="text-sm font-bold text-white">{activePreviewReel.title}</p>
                <p className="text-xs text-cyan-400">{activePreviewReel.creatorHandle}</p>
              </div>

              <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-xs text-slate-300 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-semibold block">Transcript Snippet</span>
                <p className="italic">"{activePreviewReel.transcriptSnippet}"</p>
              </div>

              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold block mb-1">Extracted Semantic Keywords</span>
                <div className="flex flex-wrap gap-1.5">
                  {activePreviewReel.semanticKeywords.map((kw, i) => (
                    <span key={i} className="text-xs font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded-md">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
