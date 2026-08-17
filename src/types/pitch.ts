export interface PitchSection {
  id: string;
  key: 'problem' | 'targetUsers' | 'valueProposition' | 'businessModel' | 'whyNow' | 'traction' | 'theAsk';
  title: string;
  content: string;
  bulletPoints: string[];
  keyMetric?: string;
  iconName?: string;
}

export interface PitchSlide {
  id: string;
  slideNumber: number;
  title: string;
  subtitle: string;
  bulletPoints: string[];
  highlightText?: string;
  speakerNotes: string;
  category: 'cover' | 'problem' | 'solution' | 'market' | 'business' | 'whynow' | 'ask';
}

export interface InvestorScoreCategory {
  name: string;
  score: number; // 0 - 100
  feedback: string;
  improvementTip: string;
}

export interface InvestorReadinessAnalysis {
  overallScore: number; // 0 - 100
  verdict: 'Investor Ready' | 'Promising with Tweaks' | 'Needs Refinement' | 'Early Concept';
  summary: string;
  categories: InvestorScoreCategory[];
  keyStrengths: string[];
  criticalGaps: string[];
  actionPlan: string[];
}

export interface SpeechScript {
  duration30s: {
    title: string;
    script: string;
    wordCount: number;
    keyHook: string;
  };
  duration60s: {
    title: string;
    script: string;
    wordCount: number;
    talkingPoints: string[];
  };
  duration3min: {
    title: string;
    script: string;
    sections: { heading: string; body: string; timingSeconds: number }[];
  };
}

export interface GeneratedPitchData {
  title: string;
  tagline: string;
  problem: string;
  targetUsers: string;
  valueProposition: string;
  businessModel: string;
  whyNow: string;
  tractionStrategy: string;
  theAsk: string;
  pitchSections: PitchSection[];
  slides: PitchSlide[];
  scoreAnalysis?: InvestorReadinessAnalysis;
  speechScript?: SpeechScript;
}

export interface PitchDraft {
  id: string;
  userId: string;
  title: string;
  rawIdea: string;
  pitchData: GeneratedPitchData;
  createdAt: string;
  updatedAt: string;
  tags?: string[];
  isFavorite?: boolean;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  isAnonymous: boolean;
}
