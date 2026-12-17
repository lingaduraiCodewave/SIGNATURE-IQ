export type ProjectStatus = 'In progress' | 'Planning' | 'Launch preparation';

export type SpecialistRole =
  | 'Product thinker'
  | 'Designer'
  | 'Frontend engineer'
  | 'Backend engineer'
  | 'QA specialist';

export type ContributionType =
  | 'Creative insight'
  | 'Engineering innovation'
  | 'Customer empathy'
  | 'Risk prevention'
  | 'Experience improvement';

export type OpportunityStatus =
  | 'Discovered'
  | 'Accepted'
  | 'Rejected'
  | 'Proposed to customer';

export type JourneyStageStatus = 'Pending' | 'In progress' | 'Delivered';

export interface SpecialistPerspective {
  id: string;
  role: 'Designer' | 'Product thinker' | 'Engineer' | 'Tester';
  question: string;
  insight: string;
  valuable: boolean;
  comments: string[];
}

export interface Opportunity {
  id: string;
  projectId: string;
  title: string;
  originalRequirement: string;
  originalAssumption: string;
  hiddenProblem: string;
  discoveredOpportunity: string;
  suggestedInnovation: string;
  reasoning: string;
  status: OpportunityStatus;
  perspectives: SpecialistPerspective[];
  combinedRecommendation?: string;
  createdAt: string;
}

export interface JourneyStage {
  number: string;
  title: string;
  description: string;
  trigger: string;
  emotion: string;
  humanOwner: string;
  aiContribution: string;
  artifact: string;
  wowMoment: string;
  proposedMetric: string;
  status: JourneyStageStatus;
  signatureDelivered: boolean;
  notes: string[];
}

export interface Contribution {
  id: string;
  projectId: string;
  role: SpecialistRole;
  type: ContributionType;
  title: string;
  thinkingBehindIt: string;
  signatureMoment: string;
  recognized: boolean;
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  category: string;
  customer: string;
  ambition: string;
  status: ProjectStatus;
  currentPhase: string;
  teamRoles: string[];
  nextMilestone: string;
  milestones: { title: string; status: 'Done' | 'Current' | 'Upcoming' }[];
  journey: JourneyStage[];
}

export interface WorkspaceState {
  projects: Project[];
  opportunities: Opportunity[];
  contributions: Contribution[];
  aiHistory?: import('./ai').AIActivityRecord[];
}
