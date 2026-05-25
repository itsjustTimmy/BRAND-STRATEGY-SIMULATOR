export interface TimelineEvent {
  year: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CompanyCaseStudy {
  id: string;
  name: string;
  field: string; // Industry e.g. "Tech", "Conglomerate", "Fashion"
  logo: string; // Emoji
  bg: string; // gradient preset class
  accentColor: string; // electric blue etc
  founded: string;
  origin: string;
  valuation: string;
  employees: string;
  yearsActive: string;
  
  // High storytelling content
  story: string; // Origin story
  turningPoint: string;
  keyStrategies: string[];
  marketingTactics: string[];
  revenueMilestones: TimelineEvent[];
  challenges: string[];
  lessonsLearned: string[];
  takeaways: string[];
  
  // Interactive mini lesson
  lessonTitle: string;
  lessonContent: string;
  quiz: QuizQuestion;
}

export interface CustomSimulationStats {
  brandScore: number;
  personScore: number;
  moneyScore: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface BrandState {
  name: string;
  industry: string;
  founderDescription: string;
  brandDescription: string;
  moneyDescription: string;
  brandScore: number;
  personScore: number;
  moneyScore: number;
  brandAnalysis: string;
  personAnalysis: string;
  moneyAnalysis: string;
  alignmentVerdict: string;
  coreSloganRecommendation: string;
  keyRisks: string[];
  actionSteps: string[];
  isCustom?: boolean;
}

export interface SimulationResult {
  brandScoreDelta: number;
  personScoreDelta: number;
  moneyScoreDelta: number;
  eventNarrative: string;
  tacticalPivotAdvice: string;
}

export interface Scenario {
  id: string;
  name: string;
  category: string;
  iconName: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  name: string;
  industry: string;
  logoText: string;
  themeColor: string;
  founderDescription: string;
  brandDescription: string;
  brandScore: number;
  personScore: number;
  moneyScore: number;
  moneyDescription: string;
  brandAnalysis: string;
  personAnalysis: string;
  moneyAnalysis: string;
  alignmentVerdict: string;
  coreSloganRecommendation: string;
  keyRisks: string[];
  actionSteps: string[];
}

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
      on?: (event: string, callback: (...args: any[]) => void) => void;
      removeListener?: (event: string, callback: (...args: any[]) => void) => void;
    };
  }
}

