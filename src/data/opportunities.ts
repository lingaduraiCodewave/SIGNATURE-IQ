export interface EngineStep {
  id: 'brief' | 'ai-discovery' | 'human-challenge' | 'opportunity' | 'reveal';
  stepNumber: string;
  label: string;
  actor: 'Customer' | 'AI Synthesis' | 'Human Craft' | 'Convergence' | 'Value Reveal';
  title: string;
  content: string;
  highlights?: {
    role: string;
    perspective: string;
  }[];
  metaTag: string;
}

export const SAMPLE_BRIEF =
  'We want to build an e-commerce website that helps customers find and purchase products.';

export const ENGINE_STEPS: EngineStep[] = [
  {
    id: 'brief',
    stepNumber: '01',
    label: 'Customer Brief',
    actor: 'Customer',
    title: 'The Stated Requirement & Hidden Assumption',
    metaTag: 'CUSTOMER ASSUMPTION',
    content:
      'More product choices and faster search filters lead to better customer experiences and higher conversion.',
  },
  {
    id: 'ai-discovery',
    stepNumber: '02',
    label: 'AI Discovery',
    actor: 'AI Synthesis',
    title: 'Pattern Detection Across Buyer Behavior',
    metaTag: 'AI DISCOVERY',
    content:
      'Customers may actually struggle with decision fatigue and product selection. High catalog depth often increases cart abandonment when buyers cannot confidently compare trade-offs.',
  },
  {
    id: 'human-challenge',
    stepNumber: '03',
    label: 'Human Challenge',
    actor: 'Human Craft',
    title: 'Four Perspectives Interrogate the Brief',
    metaTag: 'HUMAN CHALLENGE',
    content:
      'Rather than accepting the feature list, the team challenges the underlying premise from four distinct disciplines:',
    highlights: [
      {
        role: 'Product Thinker',
        perspective: 'Questions the business assumption: does catalog breadth actually serve first-time buyers?',
      },
      {
        role: 'Designer',
        perspective: 'Makes the decision-making interaction intuitive, calm, and free of visual clutter.',
      },
      {
        role: 'Engineer',
        perspective: 'Evaluates real-time comparison feasibility, latency budgets, and explainability.',
      },
      {
        role: 'Tester',
        perspective: 'Challenges edge cases, ambiguous user intents, and recommendation reliability.',
      },
    ],
  },
  {
    id: 'opportunity',
    stepNumber: '04',
    label: 'Hidden Opportunity',
    actor: 'Convergence',
    title: 'Reframing Search into Guided Confidence',
    metaTag: 'HIDDEN OPPORTUNITY',
    content:
      'Help customers make confident decisions instead of simply presenting more products. Build an intelligent shopping decision assistant that understands needs, compares relevant choices, and explains recommendations.',
  },
  {
    id: 'reveal',
    stepNumber: '05',
    label: 'Customer Reveal',
    actor: 'Value Reveal',
    title: 'The Unasked Question Answered',
    metaTag: 'CUSTOMER REVEAL',
    content:
      '“What if your store didn’t just help customers browse products, but helped them make decisions they feel confident about?”',
  },
];

export interface DisagreementPerspective {
  role: 'Designer' | 'Product Thinker' | 'Engineer' | 'Tester';
  stance: string;
  challenge: string;
  breakthrough: string;
  accent: string;
}

export const DISAGREEMENT_PERSPECTIVES: DisagreementPerspective[] = [
  {
    role: 'Product Thinker',
    stance: 'Challenges business value',
    challenge:
      '“If we just build a faster filter sidebar, we are optimizing for people who already know what they want—not the 60% who are unsure.”',
    breakthrough: 'Shifts KPI from search speed to decision confidence.',
    accent: 'from-violet-400/20 to-violet-500/5',
  },
  {
    role: 'Designer',
    stance: 'Challenges cognitive load',
    challenge:
      '“Comparison tables with 18 rows overwhelm users. People need plain-language trade-offs, not a spreadsheet.”',
    breakthrough: 'Designs a calm 3-option “Why this fits you” card.',
    accent: 'from-blue-400/20 to-blue-500/5',
  },
  {
    role: 'Engineer',
    stance: 'Challenges feasibility & trust',
    challenge:
      '“An opaque AI score will feel like a black box. We need deterministic attribute matching paired with transparent reasoning.”',
    breakthrough: 'Builds hybrid rules + explainable reasoning under 180ms.',
    accent: 'from-indigo-400/20 to-indigo-500/5',
  },
  {
    role: 'Tester',
    stance: 'Challenges edge cases',
    challenge:
      '“What happens when a user’s budget and feature needs contradict each other? The assistant must admit trade-offs honestly.”',
    breakthrough: 'Introduces graceful “closest fit + honest caveat” states.',
    accent: 'from-purple-400/20 to-purple-500/5',
  },
];
