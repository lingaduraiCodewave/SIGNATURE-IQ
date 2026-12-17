import { FingerprintVisual } from '../../components/visualizations/FingerprintVisual';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';

const SIGNATURE_DECISIONS = [
  'Replaced 14-filter sidebar with a 3-question confidence-first decision flow.',
  'Added honest “trade-off caveats” when user constraints conflicted.',
  'Built deterministic attribute matching with plain-language explanations.',
];

const ROLE_CONTRIBUTIONS = [
  { role: 'Product Thinker', contribution: 'Reframed KPI from catalog clicks to decision confidence.' },
  { role: 'Designer', contribution: 'Crafted calm 3-option comparison cards with zero visual clutter.' },
  { role: 'Engineer', contribution: 'Delivered hybrid rules + explainable reasoning under 180ms.' },
  { role: 'Tester', contribution: 'Validated 50+ ambiguous intent and contradictory budget edge cases.' },
];

export function SignaturePassport() {
  return (
    <section id="human-signature" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
            05 · Signature Passport (Illustrative Example)
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Every engagement leaves a{' '}
            <span className="text-gradient-signature">verifiable human signature.</span>
          </h2>
          <p className="mt-4 text-base text-slate-400">
            A sample project passport for <strong className="text-slate-200">Project Aurora</strong>
            , documenting the decisions, craft, and human ownership behind the release.
          </p>
        </div>

        <div className="mt-12 glass-panel rounded-3xl p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Identity Column */}
            <div className="flex flex-col justify-between border-b border-white/[0.08] pb-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-1 text-xs font-mono text-purple-200">
                  <Award className="h-3.5 w-3.5 text-[#A78BFA]" />
                  PASSPORT · AURORA-01
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">Project Aurora</h3>
                <p className="mt-1 text-sm text-slate-400">
                  Guided Commerce Decision Assistant · Retail Concept
                </p>

                <div className="mt-6 flex justify-center lg:justify-start">
                  <FingerprintVisual compact />
                </div>
              </div>

              <div className="mt-6 space-y-2 text-xs font-mono text-slate-400">
                <div>MILESTONES: Discovery → Disagreement → Craft → Launch</div>
                <div>STATUS: Illustrative Concept Artifact</div>
              </div>
            </div>

            {/* Right Details Column */}
            <div className="space-y-8 lg:col-span-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-5">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
                    Unexpected Problem Solved
                  </span>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    Buyers were abandoning carts not from lack of inventory, but from inability to
                    compare trade-offs between similar SKUs.
                  </p>
                </div>

                <div className="rounded-xl border border-[#A78BFA]/25 bg-[#A78BFA]/10 p-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-200">
                    <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
                    Customer Delight Moment
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white">
                    “It explained why Option B fit my space better than the more expensive model—I
                    actually trusted the store.”
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Three Signature Decisions
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {SIGNATURE_DECISIONS.map((decision) => (
                    <li key={decision} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Human Contributions by Role
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {ROLE_CONTRIBUTIONS.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-xl border border-white/[0.06] bg-[#10121D]/50 p-3.5"
                    >
                      <div className="text-xs font-mono text-[#60A5FA]">{item.role}</div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {item.contribution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
