import type { ContributionType, SpecialistRole } from './signature';

export type GenerationType =
  | 'project_insights'
  | 'opportunities'
  | 'wow_moments'
  | 'human_perspectives'
  | 'project_signature'
  | 'customer_reveal';

export interface ProjectInsightItem {
  id: string;
  category:
    | 'Hidden customer need'
    | 'Missing requirement'
    | 'Unasked question'
    | 'Business opportunity'
    | 'Technical risk'
    | 'Experience improvement'
    | 'Accessibility opportunity';
  title: string;
  detail: string;
  rationale: string;
}

export interface OpportunityScoreBreakdown {
  customerValue: number; // 1-10
  businessImpact: number; // 1-10
  originality: number; // 1-10
  feasibility: number; // 1-10
  risk: number; // 1-10
  effort: 'Low' | 'Medium' | 'High';
  totalScore: number; // 0-100
  formulaNote: string;
}

export interface GeneratedOpportunity {
  id: string;
  projectId: string;
  title: string;
  description: string;
  hiddenNeed: string;
  whyUnconsidered: string;
  proposedSolution: string;
  expectedCustomerValue: string;
  businessImpact: string;
  nextAction: string;
  score: OpportunityScoreBreakdown;
  perspectives: {
    role: 'Product thinker' | 'Designer' | 'Engineer' | 'Tester';
    question: string;
    insight: string;
  }[];
}

export interface GeneratedWowMoment {
  id: string;
  stageNumber: string;
  stageTitle: string;
  customerEmotion: string;
  customerProblem: string;
  proposedExperience: string;
  whyItDelights: string;
  deliveryRequirements: string;
  suggestedOwner: string;
  expectedImpact: string;
}

export interface GeneratedHumanPerspective {
  id: string;
  role: SpecialistRole;
  type: ContributionType;
  title: string;
  whatHumanThinkingAdds: string;
  suggestedMoment: string;
}

export interface GeneratedProjectSignature {
  projectId: string;
  projectName: string;
  mostValuableDiscoveries: string[];
  acceptedOpportunities: string[];
  deliveredWowMoments: string[];
  importantContributions: string[];
  recommendedNextFocus: string[];
  distinctiveHumanSignature: string;
}

export interface GeneratedCustomerReveal {
  projectId: string;
  customerName: string;
  originalGoal: string;
  whatWeDiscovered: string[];
  unconsideredOpportunities: string[];
  recommendedImprovements: string[];
  expectedBusinessValue: string;
  proposedNextSteps: string[];
}

export interface AIActivityRecord {
  id: string;
  type: GenerationType;
  projectId: string;
  projectName: string;
  summary: string;
  generatedCount: number;
  acceptedCount: number;
  rejectedCount: number;
  createdAt: string;
}
