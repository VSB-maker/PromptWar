export type ReelCategory = 
  | 'meme' 
  | 'lifestyle' 
  | 'joke' 
  | 'hardware' 
  | 'tutorial' 
  | 'hype' 
  | 'entertainment';

export interface ReelItem {
  id: string;
  title: string;
  creator: string;
  creatorHandle: string;
  duration: number; // in seconds
  category: ReelCategory;
  thumbnailGradient: string; // Tailwind gradient for crisp mock video UI
  iconName: string;
  tags: string[];
  semanticKeywords: string[];
  transcriptSnippet: string;
  educationalValue: number; // 0 to 100
  hypeScore: number;        // 0 to 100 (high = clickbait/sensational)
  isCandidateRecommendation?: boolean;
}

export interface UserInteraction {
  reelId: string;
  watchPercentage: number; // e.g. 100% watched vs 15% skipped
  liked: boolean;
  saved: boolean;
  shared: boolean;
}

export interface ContributingSignal {
  reelId: string;
  reelTitle: string;
  signalType: string;
  weight: number;
  extractedConcept: string;
}

export interface EvolutionNode {
  step: number;
  level: 'Specific Signal' | 'Sub-Category' | 'Broader Domain' | 'Engineering Field';
  label: string;
  description: string;
  icon?: string;
}

export interface AntiHypeAudit {
  passed: boolean;
  hypeFlagsDetected: string[];
  educationalRating: 'High Educational Value' | 'Moderate Value' | 'Down-Ranked Clickbait';
  rawHypeScore: number;
  actionTaken: 'Promoted for Learning' | 'Down-Ranked' | 'Filtered Out';
  reasoning: string;
}

export interface InferredInterestResult {
  primaryInterest: string;
  categoryDomain: string;
  confidenceScore: number; // percentage (0-100)
  confidenceLevel: 'High' | 'Medium' | 'Low';
  reasoning: string;
  contributingSignals: ContributingSignal[];
  evolutionPath: EvolutionNode[];
  whyInferredBroader: string;
}

export interface RecommendationOutput {
  currentReels: {
    id: string;
    title: string;
    category: string;
  }[];
  interestDetected: string;
  whyInterestDetected: string;
  recommendedTechReel: ReelItem;
  category: string;
  whyRecommendation: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  confidence: string; // e.g., "High (92%)"
  antiHypeAudit: AntiHypeAudit;
  downRankedHypeReels: {
    reel: ReelItem;
    reason: string;
  }[];
}

export interface TestPreset {
  id: string;
  testNumber: number;
  name: string;
  description: string;
  expectedInterest: string;
  activeReelIds: string[];
  notes: string;
}
