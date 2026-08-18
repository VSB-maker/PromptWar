import React, { useState } from 'react';
import type { InferredInterestResult, EvolutionNode } from '../types';
import { Network, ArrowRight, ArrowDown, Lightbulb, Info, CheckCircle2 } from 'lucide-react';

interface InterestEvolutionViewProps {
  inferredInterest: InferredInterestResult;
}

export const InterestEvolutionView: React.FC<InterestEvolutionViewProps> = ({ inferredInterest }) => {
  const { evolutionPath, primaryInterest, whyInferredBroader } = inferredInterest;
  const [selectedNode, setSelectedNode] = useState<EvolutionNode | null>(null);

  if (!evolutionPath || evolutionPath.length === 0) {
    return null;
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Network className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
              INTEREST EVOLUTION WOW FEATURE
            </span>
            <h3 className="text-xl font-black text-white tracking-tight">
              Micro-Signal to Domain Progression
            </h3>
          </div>
        </div>

        {/* Central Differentiator Callout Badge */}
        <div className="bg-slate-950 border border-slate-800 px-3.5 py-1.5 rounded-xl text-xs text-slate-300">
          <span className="text-slate-400">Core Principle: </span>
          <strong className="text-cyan-300 font-semibold">
            "What the student watched" ≠ "What the student cares about"
          </strong>
        </div>
      </div>

      {/* Interactive Node Flowchart Hierarchy */}
      <div className="bg-slate-950/80 border border-slate-800/80 rounded-2xl p-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {evolutionPath.map((node, index) => {
            const isLast = index === evolutionPath.length - 1;
            const isSelected = selectedNode?.step === node.step;

            return (
              <div key={node.step} className="flex flex-col relative group">
                <div 
                  onClick={() => setSelectedNode(isSelected ? null : node)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-full relative overflow-hidden ${
                    isLast
                      ? 'bg-gradient-to-br from-cyan-950 via-slate-900 to-slate-900 border-cyan-500 shadow-xl shadow-cyan-950/60 ring-2 ring-cyan-500/50'
                      : isSelected
                      ? 'bg-slate-800 border-cyan-400 text-white'
                      : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                      LEVEL 0{node.step}
                    </span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isLast 
                        ? 'bg-cyan-500 text-slate-950 font-extrabold' 
                        : 'bg-slate-800 text-slate-300'
                    }`}>
                      {node.level}
                    </span>
                  </div>

                  <h4 className={`text-sm font-extrabold uppercase mb-1.5 ${isLast ? 'text-cyan-300 text-base' : 'text-white'}`}>
                    {node.label}
                  </h4>

                  <p className="text-xs text-slate-400 leading-normal line-clamp-2">
                    {node.description}
                  </p>

                  <div className="mt-3 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-cyan-400">
                    <span>{isSelected ? 'Active Details' : 'Click to inspect'}</span>
                    <Info className="w-3 h-3" />
                  </div>
                </div>

                {/* Connector Arrows */}
                {!isLast && (
                  <>
                    <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-cyan-400 bg-slate-900 p-1 rounded-full border border-slate-700">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                    <div className="flex md:hidden justify-center my-2 text-cyan-400">
                      <ArrowDown className="w-5 h-5" />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details Popup / Explanation Banner */}
      {selectedNode && (
        <div className="bg-slate-950 p-4 rounded-xl border border-cyan-800/80 text-xs text-slate-300 flex items-start justify-between gap-3">
          <div>
            <span className="font-bold text-cyan-300 block mb-0.5">
              Node Level {selectedNode.step}: {selectedNode.label} ({selectedNode.level})
            </span>
            <p>{selectedNode.description}</p>
          </div>
          <button 
            onClick={() => setSelectedNode(null)}
            className="text-slate-500 hover:text-white font-bold px-2 py-1"
          >
            ✕
          </button>
        </div>
      )}

      {/* Reasoning Box explaining the shift from Watch -> Care */}
      <div className="bg-cyan-950/30 border border-cyan-800/40 rounded-2xl p-4 sm:p-5 flex items-start gap-3.5">
        <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 shrink-0 mt-0.5">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div className="space-y-1 text-xs">
          <h4 className="font-bold text-cyan-200 text-sm flex items-center gap-2">
            Reasoning for Inferred Domain: "{primaryInterest}"
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </h4>
          <p className="text-slate-300 leading-relaxed">
            {whyInferredBroader}
          </p>
        </div>
      </div>
    </div>
  );
};
