import { SAMPLE_INTELLIGENCE } from './sampleIntelligence';
import type {
  GeneratedCustomerReveal,
  GeneratedHumanPerspective,
  GeneratedOpportunity,
  GeneratedProjectSignature,
  GeneratedWowMoment,
  OpportunityScoreBreakdown,
  ProjectInsightItem,
} from '../types/ai';
import type { WorkspaceState } from '../types/signature';

function computeOpportunityScore(
  customerValue: number,
  businessImpact: number,
  originality: number,
  feasibility: number,
  risk: number,
  effort: 'Low' | 'Medium' | 'High'
): OpportunityScoreBreakdown {
  // Weighted prototype prioritization estimate (0-100)
  const raw =
    (customerValue * 0.3 +
      businessImpact * 0.25 +
      originality * 0.25 +
      feasibility * 0.2) *
      10 -
    risk * 1.2;

  const totalScore = Math.max(0, Math.min(100, Math.round(raw)));

  return {
    customerValue,
    businessImpact,
    originality,
    feasibility,
    risk,
    effort,
    totalScore,
    formulaNote:
      'Prototype estimate: (Value×30% + Impact×25% + Originality×25% + Feasibility×20%) − Risk penalty.',
  };
}

function shuffleWithSeed<T>(items: T[], seedOffset = 0): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 7 + seedOffset + Math.floor(Math.random() * (i + 1))) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateProjectInsights(projectId: string): ProjectInsightItem[] {
  const dataset = SAMPLE_INTELLIGENCE[projectId] ?? SAMPLE_INTELLIGENCE.aurora;
  return shuffleWithSeed(dataset.insights, Date.now() % 5);
}

export function generateOpportunities(
  projectId: string,
  state: WorkspaceState,
  previouslyGeneratedTitles: string[] = []
): GeneratedOpportunity[] {
  const dataset = SAMPLE_INTELLIGENCE[projectId] ?? SAMPLE_INTELLIGENCE.aurora;
  const rejectedTitles = new Set(
    state.opportunities
      .filter((o) => o.projectId === projectId && o.status === 'Rejected')
      .map((o) => o.title.toLowerCase())
  );
  const prevSet = new Set(previouslyGeneratedTitles.map((t) => t.toLowerCase()));

  // Filter out rejected opportunities first
  let candidates = dataset.opportunities.filter(
    (item) => !rejectedTitles.has(item.title.toLowerCase())
  );

  // Prefer items not immediately shown in the last generation
  const fresh = candidates.filter((item) => !prevSet.has(item.title.toLowerCase()));
  if (fresh.length >= 3) {
    candidates = fresh;
  }

  const selected = shuffleWithSeed(candidates, Date.now() % 11).slice(0, 4);

  return selected.map((item) => ({
    id: `${item.id}-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    projectId,
    title: item.title,
    description: item.description,
    hiddenNeed: item.hiddenNeed,
    whyUnconsidered: item.whyUnconsidered,
    proposedSolution: item.proposedSolution,
    expectedCustomerValue: item.expectedCustomerValue,
    businessImpact: item.businessImpact,
    nextAction: item.nextAction,
    score: computeOpportunityScore(
      item.customerValue,
      item.businessImpactScore,
      item.originality,
      item.feasibility,
      item.risk,
      item.effort
    ),
    perspectives: item.perspectives,
  }));
}

export function generateWowMoments(projectId: string): GeneratedWowMoment[] {
  const dataset = SAMPLE_INTELLIGENCE[projectId] ?? SAMPLE_INTELLIGENCE.aurora;
  return dataset.wowMoments;
}

export function generateHumanPerspectives(projectId: string): GeneratedHumanPerspective[] {
  const dataset = SAMPLE_INTELLIGENCE[projectId] ?? SAMPLE_INTELLIGENCE.aurora;
  return shuffleWithSeed(dataset.humanPerspectives, Date.now() % 7);
}

export function generateProjectSignature(
  projectId: string,
  state: WorkspaceState
): GeneratedProjectSignature {
  const project = state.projects.find((p) => p.id === projectId) ?? state.projects[0];
  const acceptedOpps = state.opportunities.filter(
    (o) =>
      o.projectId === project.id &&
      (o.status === 'Accepted' || o.status === 'Proposed to customer')
  );
  const deliveredStages = project.journey.filter((s) => s.signatureDelivered);
  const contribs = state.contributions.filter((c) => c.projectId === project.id);

  return {
    projectId: project.id,
    projectName: project.name,
    mostValuableDiscoveries:
      acceptedOpps.length > 0
        ? acceptedOpps.map((o) => o.discoveredOpportunity)
        : ['No accepted discoveries recorded yet — accept an opportunity in the Opportunity Engine.'],
    acceptedOpportunities: acceptedOpps.map((o) => `${o.title} (${o.status})`),
    deliveredWowMoments: deliveredStages.map((s) => `${s.number} ${s.title}: ${s.wowMoment}`),
    importantContributions: contribs.map((c) => `${c.role}: ${c.title}`),
    recommendedNextFocus: [
      `Next milestone: ${project.nextMilestone}`,
      deliveredStages.length < 7
        ? 'Continue delivering remaining journey stages to complete the Signature Passport.'
        : 'All 7 signature stages delivered — prepare 90-day Future Letter.',
    ],
    distinctiveHumanSignature:
      contribs.length > 0
        ? `${project.name} combines ${contribs.length} recorded human insights with ${acceptedOpps.length} accepted opportunities for ${project.customer}.`
        : `${project.name} is ready for human-led discovery and signature contributions.`,
  };
}

export function generateCustomerReveal(
  projectId: string,
  state: WorkspaceState
): GeneratedCustomerReveal {
  const project = state.projects.find((p) => p.id === projectId) ?? state.projects[0];
  const relevantOpps = state.opportunities.filter(
    (o) =>
      o.projectId === project.id &&
      (o.status === 'Accepted' || o.status === 'Proposed to customer')
  );
  const fallbackOpps =
    relevantOpps.length > 0
      ? relevantOpps
      : state.opportunities.filter((o) => o.projectId === project.id).slice(0, 2);

  return {
    projectId: project.id,
    customerName: project.customer,
    originalGoal: project.ambition,
    whatWeDiscovered: fallbackOpps.map((o) => o.hiddenProblem),
    unconsideredOpportunities: fallbackOpps.map((o) => o.discoveredOpportunity),
    recommendedImprovements: fallbackOpps.map((o) => o.suggestedInnovation),
    expectedBusinessValue:
      'Proposed value: Higher customer confidence, reduced friction, and stronger repeat engagement.',
    proposedNextSteps: [
      'Review and prioritize the recommended signature moments together.',
      `Validate the next milestone: ${project.nextMilestone}.`,
      'Measure customer delight feedback after Craft Reveal.',
    ],
  };
}
