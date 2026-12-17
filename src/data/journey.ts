export interface JourneyStage {
  number: string;
  title: string;
  shortTitle: string;
  emotion: string;
  trigger: string;
  humanOwner: string;
  aiContribution: string;
  artifact: string;
  wowMoment: string;
  proposedKpi: string;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    number: '01',
    title: 'Opportunity Reveal',
    shortTitle: 'Opportunity Reveal',
    emotion: 'Curious → Surprised',
    trigger: 'Initial client brief or discovery workshop transcript is ingested.',
    humanOwner: 'Product Thinker',
    aiContribution:
      'Scans requirements for unstated assumptions, industry blind spots, and adjacent user friction.',
    artifact: 'Unasked Question Brief (1-page strategic reframe)',
    wowMoment:
      'Client realizes the team uncovered a core customer pain point they never put in the RFP.',
    proposedKpi: 'Proposed: % of engagements adopting at least one reframed requirement.',
  },
  {
    number: '02',
    title: 'Beautiful Disagreement',
    shortTitle: 'Beautiful Disagreement',
    emotion: 'Challenged → Energized',
    trigger: 'A high-stakes product assumption is flagged for multi-disciplinary review.',
    humanOwner: 'Design, Product, Engineering & QA Leads',
    aiContribution:
      'Synthesizes opposing constraints and surfaces historical edge cases from past learnings.',
    artifact: '4-Perspective Tension Map & Resolution Record',
    wowMoment:
      'Client witnesses constructive friction between disciplines produce a sharper, simpler solution.',
    proposedKpi: 'Proposed: Reduction in late-stage scope rework during build.',
  },
  {
    number: '03',
    title: 'Two Futures',
    shortTitle: 'Two Futures',
    emotion: 'Contemplative → Convinced',
    trigger: 'Architecture and UX direction are ready for executive sign-off.',
    humanOwner: 'Design & Product Strategist',
    aiContribution:
      'Generates comparative journey simulations: “What you asked for” vs. “What your users need.”',
    artifact: 'Interactive Side-by-Side Future Prototype',
    wowMoment:
      'Seeing the ordinary path next to the signature path makes the value of originality undeniable.',
    proposedKpi: 'Proposed: Stakeholder alignment speed & concept approval rate.',
  },
  {
    number: '04',
    title: 'Craft Reveal',
    shortTitle: 'Craft Reveal',
    emotion: 'Expectant → Delighted',
    trigger: 'First functional vertical slice reaches internal quality review.',
    humanOwner: 'Lead Designer & Frontend Engineer',
    aiContribution:
      'Audits micro-interaction timing, accessibility contrast, and responsive edge states.',
    artifact: 'Polished Signature Interaction Slice',
    wowMoment:
      'The product feels tactile, intentional, and unmistakably crafted—not assembled from templates.',
    proposedKpi: 'Proposed: System Usability Scale (SUS) & perceived craft score.',
  },
  {
    number: '05',
    title: 'What-If Lab',
    shortTitle: 'What-If Lab',
    emotion: 'Experimental → Confident',
    trigger: 'Core flows are stable and ready for stress-testing against real-world ambiguity.',
    humanOwner: 'QA Lead & Systems Engineer',
    aiContribution:
      'Simulates 50+ edge-case personas, network degradations, and contradictory user intents.',
    artifact: 'Resilience & Edge-Case Readiness Report',
    wowMoment:
      'The system handles messy human behavior gracefully instead of failing silently.',
    proposedKpi: 'Proposed: Edge-case defect escape rate post-launch.',
  },
  {
    number: '06',
    title: 'Launch Experience',
    shortTitle: 'Launch Experience',
    emotion: 'Proud → Celebrated',
    trigger: 'Production release readiness checklist is verified.',
    humanOwner: 'Delivery Lead & Product Owner',
    aiContribution:
      'Compiles the Signature Passport: every decision, trade-off, and human contribution.',
    artifact: 'Project Signature Passport & Launch Briefing',
    wowMoment:
      'Launch feels like a milestone of shared authorship, not just a code handoff.',
    proposedKpi: 'Proposed: Client Net Promoter Score (NPS) at launch.',
  },
  {
    number: '07',
    title: 'Future Letter',
    shortTitle: 'Future Letter',
    emotion: 'Reflective → Inspired',
    trigger: '30 days post-launch, after initial user behavior data is observed.',
    humanOwner: 'Account Strategist & Product Thinker',
    aiContribution:
      'Identifies emerging post-launch patterns and drafts next-horizon opportunities.',
    artifact: '“Letter from the Future” — 90-Day Evolution Brief',
    wowMoment:
      'The team proactively returns with the next unasked question before the client has to ask.',
    proposedKpi: 'Proposed: Repeat engagement & Phase-2 expansion rate.',
  },
];
