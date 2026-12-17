import { ArrowRight, Target, Layers } from 'lucide-react';

const VALUE_CHAIN = [
  'Unexpected insights',
  'Memorable experiences',
  'Trust',
  'Advocacy',
  'Repeat business',
];

const PROPOSED_KPIS = [
  {
    metric: 'Unasked Opportunity Adoption',
    description: 'Proposed: % of pilot projects adopting at least one reframed requirement.',
  },
  {
    metric: 'Decision Confidence & SUS',
    description: 'Proposed: Usability & confidence scores measured during Craft Reveal.',
  },
  {
    metric: 'Post-Launch Advocacy (NPS)',
    description: 'Proposed: Client willingness to recommend and expand into Phase 2.',
  },
];

const ROADMAP_STEPS = [
  'Pilot with one project',
  'Select signature moments',
  'Assign human owners',
  'Use AI to prepare discoveries',
  'Capture customer feedback',
  'Measure impact',
  'Scale successful moments',
];

export function BusinessImpact() {
  return (
    <section id="business-impact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
            07 · Business Impact & Rollout
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Compounding differentiation,{' '}
            <span className="text-gradient-signature">measured responsibly.</span>
          </h2>
        </div>

        {/* Value Chain */}
        <div className="mt-10 glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
            <Target className="h-4 w-4 text-[#60A5FA]" />
            The Signature Value Chain
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {VALUE_CHAIN.map((node, idx) => (
              <div key={node} className="flex items-center gap-3">
                <span className="rounded-xl border border-white/10 bg-[#10121D]/80 px-4 py-2.5 text-sm font-medium text-white">
                  {node}
                </span>
                {idx < VALUE_CHAIN.length - 1 && (
                  <ArrowRight className="h-4 w-4 text-[#A78BFA]" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PROPOSED_KPIS.map((kpi) => (
              <div
                key={kpi.metric}
                className="rounded-xl border border-white/[0.06] bg-[#10121D]/50 p-4"
              >
                <div className="text-sm font-semibold text-white">{kpi.metric}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{kpi.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Implementation Roadmap */}
        <div className="mt-10 glass-panel-subtle rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
            <Layers className="h-4 w-4 text-[#A78BFA]" />
            Proposed Implementation Roadmap
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
            {ROADMAP_STEPS.map((step, idx) => (
              <div
                key={step}
                className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-4"
              >
                <span className="text-xs font-mono text-[#60A5FA]">0{idx + 1}</span>
                <p className="mt-2 text-xs font-medium leading-relaxed text-slate-200">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final Statement */}
        <div className="mt-20 border-t border-white/[0.08] pt-16 text-center">
          <blockquote className="mx-auto max-w-3xl font-serif text-3xl italic leading-snug text-white sm:text-5xl">
            “Your product is what you deliver. Your signature is why they remember you.”
          </blockquote>
          <p className="mt-6 text-xs font-mono uppercase tracking-[0.2em] text-slate-500">
            SIGNATURE IQ · Proposed Innovation Concept for Codewave Technologies
          </p>
        </div>
      </div>
    </section>
  );
}
