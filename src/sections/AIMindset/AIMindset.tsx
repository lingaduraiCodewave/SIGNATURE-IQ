import { Cpu, Users, ShieldCheck, Lock, Eye } from 'lucide-react';

const AI_VERBS = ['Detects', 'Summarizes', 'Connects', 'Simulates', 'Proposes'];
const HUMAN_VERBS = ['Question', 'Imagine', 'Empathize', 'Judge', 'Decide', 'Create'];

export function AIMindset() {
  return (
    <section className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA]">
            06 · AI + Human Collaboration & Memory Graph
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Automation creates room for{' '}
            <span className="text-gradient-signature">human ingenuity.</span>
          </h2>
        </div>

        {/* Complementary Capabilities */}
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="glass-panel-subtle rounded-2xl p-7">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <Cpu className="h-5 w-5 text-[#60A5FA]" />
              What AI Does Best
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Handles synthesis, pattern recognition, and rapid simulation across large contexts.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {AI_VERBS.map((verb) => (
                <span
                  key={verb}
                  className="rounded-full border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-3.5 py-1 text-xs font-mono text-blue-200"
                >
                  {verb}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-2xl border-[#A78BFA]/30 p-7">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
              <Users className="h-5 w-5 text-[#A78BFA]" />
              What Humans Do Best
            </div>
            <p className="mt-2 text-sm text-slate-400">
              Applies taste, empathy, ethical judgment, and original product thinking.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {HUMAN_VERBS.map((verb) => (
                <span
                  key={verb}
                  className="rounded-full border border-[#A78BFA]/35 bg-[#A78BFA]/15 px-3.5 py-1 text-xs font-mono text-purple-100"
                >
                  {verb}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Human Signature Memory Graph */}
        <div className="mt-8 glass-panel-subtle rounded-2xl p-7 sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                Human Signature Memory Graph (Proposed)
              </span>
              <h3 className="mt-2 text-xl font-semibold text-white">
                Authorized learnings compound across future engagements.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Creative decisions, architectural trade-offs, and validated edge-case patterns are
                distilled into reusable institutional wisdom—never raw client data.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:w-auto">
              <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#10121D]/70 px-4 py-3 text-xs text-slate-300">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                <span>Explicit Client Consent</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#10121D]/70 px-4 py-3 text-xs text-slate-300">
                <Lock className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                <span>Anonymized Patterns</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-[#10121D]/70 px-4 py-3 text-xs text-slate-300">
                <Eye className="h-4 w-4 shrink-0 text-[#E9D5FF]" />
                <span>Role-Based Access</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
