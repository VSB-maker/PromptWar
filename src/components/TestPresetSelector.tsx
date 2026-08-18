import React from 'react';
import { TEST_PRESETS } from '../data/mockReels';
import type { TestPreset } from '../types';
import { Sparkles, CheckCircle2, Loader2, Info, ArrowRight } from 'lucide-react';

interface TestPresetSelectorProps {
  activePresetId: string | null;
  onSelectPreset: (preset: TestPreset) => void;
  onRunAnalysis: () => void;
  isAnalyzing: boolean;
  hasAnalyzed: boolean;
}

export const TestPresetSelector: React.FC<TestPresetSelectorProps> = ({
  activePresetId,
  onSelectPreset,
  onRunAnalysis,
  isAnalyzing,
}) => {
  const activePreset = TEST_PRESETS.find(p => p.id === activePresetId);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-xl space-y-4 transition-all">
      
      {/* Header & Main CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              AI Recommendation Scenarios
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Click any scenario to automatically select required interest signals below and inspect recommendation logic.
          </p>
        </div>

        {/* Primary CTA */}
        <button
          onClick={onRunAnalysis}
          disabled={isAnalyzing}
          className={`flex items-center justify-center gap-2.5 font-black px-6 py-3 rounded-2xl text-sm shadow-xl transition-all transform shrink-0 cursor-pointer ${
            isAnalyzing 
              ? 'bg-slate-800 text-cyan-400 border border-cyan-500/50 cursor-not-allowed opacity-90' 
              : 'bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-slate-950 shadow-cyan-500/25 hover:scale-[1.03] active:scale-[0.98]'
          }`}
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Analyze My Feed</span>
            </>
          )}
        </button>
      </div>

      {/* Grid of Test Preset Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {TEST_PRESETS.map((preset) => {
          const isSelected = activePresetId === preset.id;
          return (
            <button
              key={preset.id}
              onClick={() => !isAnalyzing && onSelectPreset(preset)}
              disabled={isAnalyzing}
              className={`text-left p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                isSelected
                  ? 'bg-slate-800 border-cyan-500 ring-2 ring-cyan-500/50 shadow-lg shadow-cyan-950/60 scale-[1.01]'
                  : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/50 hover:border-slate-700'
              } ${isAnalyzing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSelected && (
                <div className="absolute top-2.5 right-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 animate-pulse" />
                </div>
              )}
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                  preset.testNumber === 1 
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' 
                    : preset.testNumber === 5 
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-slate-800 text-slate-300 border border-slate-700'
                }`}>
                  SCENARIO 0{preset.testNumber}
                </span>
                <span className="text-xs font-bold text-slate-200 truncate">
                  {preset.name.replace(`TEST ${preset.testNumber}: `, '')}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 line-clamp-1 mb-1">
                {preset.description}
              </p>
              <div className="text-[10px] text-cyan-400/90 font-mono line-clamp-1">
                Target: {preset.expectedInterest}
              </div>
            </button>
          );
        })}
      </div>

      {/* EXPLANATION PANEL displaying why interest signals are required */}
      {activePreset && (
        <div className="bg-slate-950/90 border border-cyan-800/60 rounded-2xl p-4 space-y-2 animate-fade-in-up text-xs transition-all">
          <div className="flex items-center justify-between border-b border-cyan-900/40 pb-2">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              <span className="font-bold text-white uppercase tracking-wider">
                AI Interest Analysis: {activePreset.name}
              </span>
            </div>
            <span className="bg-cyan-950 text-cyan-300 border border-cyan-800 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold">
              {activePreset.activeReelIds.length} Interest Signals Auto-Selected
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-slate-300">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase font-bold text-slate-400 block">
                Why These Interest Signals Are Required:
              </span>
              <p className="leading-relaxed text-slate-200">
                {activePreset.notes}
              </p>
            </div>
            <div className="space-y-1 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 block">
                Expected AI Discovery Outcome:
              </span>
              <div className="flex items-center gap-1.5 font-bold text-white">
                <ArrowRight className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{activePreset.expectedInterest}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};