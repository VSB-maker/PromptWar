import React, { useState, useRef } from 'react';
import { Header } from './components/Header';
import { TestPresetSelector } from './components/TestPresetSelector';
import { ReelGrid } from './components/ReelGrid';
import { BeforeAnalysisEmptyState } from './components/BeforeAnalysisEmptyState';
import { AnalyzingSequence } from './components/AnalyzingSequence';
import { InterestDiscoveredHero } from './components/InterestDiscoveredHero';
import { InterestInferenceVisualizer } from './components/InterestInferenceVisualizer';
import { MainRecommendationResultCard } from './components/MainRecommendationResultCard';
import { InterestEvolutionView } from './components/InterestEvolutionView';
import { NextDiscoveryRecommendation } from './components/NextDiscoveryRecommendation';
import { AntiHypeQualityCheck } from './components/AntiHypeQualityCheck';
import { EXACT_8_REELS, TEST_PRESETS } from './data/mockReels';
import { runInferencePipeline } from './services/inferenceEngine';
import type { TestPreset, InferredInterestResult, RecommendationOutput } from './types';
import { RotateCcw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export type AnalysisState = 'idle' | 'analyzing' | 'revealed';

export const App: React.FC = () => {
  const defaultPreset = TEST_PRESETS[0];
  const [activePresetId, setActivePresetId] = useState<string | null>(defaultPreset.id);
  const [selectedReelIds, setSelectedReelIds] = useState<string[]>(defaultPreset.activeReelIds);
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const feedRef = useRef<HTMLDivElement | null>(null);

  // Pipeline Results
  const [pipelineResult, setPipelineResult] = useState<{
    inferredInterest: InferredInterestResult;
    recommendationOutput: RecommendationOutput;
  }>(() => runInferencePipeline(defaultPreset.activeReelIds));

  // Synchronization helper
  const syncMatchingPreset = (selectedIds: string[]) => {
    const sortedSelected = [...selectedIds].sort().join(',');
    const matched = TEST_PRESETS.find(preset => {
      const sortedPreset = [...preset.activeReelIds].sort().join(',');
      return sortedPreset === sortedSelected;
    });
    return matched ? matched.id : null;
  };

  // Handle Preset Selection
  const handleSelectPreset = (preset: TestPreset) => {
    if (analysisState === 'analyzing') return;
    setActivePresetId(preset.id);
    setSelectedReelIds(preset.activeReelIds);
    setAnalysisState('idle');
  };

  // Toggle individual Reel
  const handleToggleReel = (reelId: string) => {
    if (analysisState === 'analyzing') return;
    const newSelected = selectedReelIds.includes(reelId)
      ? selectedReelIds.filter(id => id !== reelId)
      : [...selectedReelIds, reelId];
    
    setSelectedReelIds(newSelected);
    setActivePresetId(syncMatchingPreset(newSelected));
    setAnalysisState('idle');
  };

  const handleSelectAll = () => {
    if (analysisState === 'analyzing') return;
    const allIds = EXACT_8_REELS.map(r => r.id);
    setSelectedReelIds(allIds);
    setActivePresetId(syncMatchingPreset(allIds));
    setAnalysisState('idle');
  };

  const handleClearAll = () => {
    if (analysisState === 'analyzing') return;
    setSelectedReelIds([]);
    setActivePresetId(TEST_PRESETS[5].id);
    setAnalysisState('idle');
  };

  // Trigger Analysis Sequence
  const startAnalysis = () => {
    if (analysisState === 'analyzing') return;
    setAnalysisState('analyzing');
  };

  // Complete Analysis
  const completeAnalysis = () => {
    const res = runInferencePipeline(selectedReelIds);
    setPipelineResult(res);
    setAnalysisState('revealed');

    if (res.inferredInterest.confidenceScore >= 70) {
      confetti({
        particleCount: 20,
        spread: 50,
        origin: { y: 0.75 },
        colors: ['#06b6d4', '#3b82f6', '#10b981']
      });
    }

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  // Start New Discovery
  const handleStartNewDiscovery = () => {
    setAnalysisState('idle');
    setTimeout(() => {
      feedRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans pb-16">
      
      {/* Navigation Header */}
      <Header />

      {/* Main Narrative Container */}
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 space-y-8 flex-1">
        
        {/* AI Recommendation Scenarios Bar */}
        <TestPresetSelector
          activePresetId={activePresetId}
          onSelectPreset={handleSelectPreset}
          onRunAnalysis={startAnalysis}
          isAnalyzing={analysisState === 'analyzing'}
          hasAnalyzed={analysisState === 'revealed'}
        />

        {/* STEP 1: Student Reel Activity Feed Grid */}
        <div ref={feedRef}>
          <ReelGrid
            selectedReelIds={selectedReelIds}
            onToggleReel={handleToggleReel}
            onSelectAll={handleSelectAll}
            onClearAll={handleClearAll}
          />
        </div>

        {/* PRE-ANALYSIS EMPTY STATE */}
        {analysisState === 'idle' && (
          <BeforeAnalysisEmptyState
            selectedCount={selectedReelIds.length}
            onAnalyze={startAnalysis}
          />
        )}

        {/* DETERMINISTIC 6-STEP ANALYSIS SEQUENCE */}
        {analysisState === 'analyzing' && (
          <AnalyzingSequence
            onComplete={completeAnalysis}
          />
        )}

        {/* POST-ANALYSIS STAGGERED REVEAL JOURNEY */}
        {analysisState === 'revealed' && (
          <div ref={resultsRef} className="space-y-8 pt-4">
            
            {/* Action Bar */}
            <div className="flex items-center justify-between bg-slate-900/80 border border-slate-800 p-4 rounded-2xl">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">
                  Analysis Complete for {selectedReelIds.length} Interest Signals
                </span>
              </div>
              <button
                onClick={() => setAnalysisState('idle')}
                className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-semibold px-3 py-1.5 rounded-xl bg-slate-950 border border-cyan-900/60 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Modify Interest Signals</span>
              </button>
            </div>

            {/* 1. INTEREST DISCOVERED HERO */}
            <div className="animate-fade-in-up animation-delay-100">
              <InterestDiscoveredHero
                inferredInterest={pipelineResult.inferredInterest}
              />
            </div>

            {/* 2. INTEREST INFERENCE COMBINATION VISUALIZER */}
            <div className="animate-fade-in-up animation-delay-200">
              <InterestInferenceVisualizer
                inferredInterest={pipelineResult.inferredInterest}
              />
            </div>

            {/* 3. MAIN RECOMMENDATION RESULT CARD (PRIMARY OUTPUT SECTION) */}
            <div className="animate-fade-in-up animation-delay-300">
              <MainRecommendationResultCard
                output={pipelineResult.recommendationOutput}
              />
            </div>

            {/* 4. INTEREST EVOLUTION (WOW Feature) */}
            <div className="animate-fade-in-up animation-delay-400">
              <InterestEvolutionView
                inferredInterest={pipelineResult.inferredInterest}
              />
            </div>

            {/* 5. WHY IT MATCHES & RECOMMENDATION DETAIL */}
            <div className="animate-fade-in-up animation-delay-500">
              <NextDiscoveryRecommendation
                output={pipelineResult.recommendationOutput}
                signals={pipelineResult.inferredInterest.contributingSignals}
              />
            </div>

            {/* 6. ANTI-HYPE QUALITY PANEL */}
            <div className="animate-fade-in-up animation-delay-600">
              <AntiHypeQualityCheck
                audit={pipelineResult.recommendationOutput.antiHypeAudit}
                downRankedCount={pipelineResult.recommendationOutput.downRankedHypeReels.length}
              />
            </div>

            {/* START NEW DISCOVERY RESET BUTTON */}
            <div className="animate-fade-in-up animation-delay-600 pt-4 flex flex-col items-center justify-center text-center space-y-3">
              <button
                onClick={handleStartNewDiscovery}
                className="flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-extrabold px-8 py-3.5 rounded-2xl text-sm shadow-xl transition-all transform hover:scale-[1.03] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 text-cyan-400" />
                <span>Start New Discovery</span>
              </button>
              <p className="text-xs text-slate-500 font-mono">
                Clears current analysis while keeping your selected Reels intact
              </p>
            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-800/80 py-8 text-center text-xs text-slate-500 max-w-6xl mx-auto w-full px-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>ReelMind AI Browser Prototype • Student Recommendation Agent</span>
          <span className="text-slate-400 font-mono">100% Deterministic Offline Inference Engine</span>
        </div>
      </footer>
    </div>
  );
};

export default App;