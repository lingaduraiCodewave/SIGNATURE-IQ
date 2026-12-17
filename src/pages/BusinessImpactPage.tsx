import { ArrowRight, Target, TrendingUp } from 'lucide-react';

const VALUE_CHAIN = [
  'Unexpected insights',
  'Memorable experiences',
  'Customer trust',
  'Advocacy',
  'Repeat business',
];

const PROPOSED_KPIS = [
  {
    name: 'Customer delight feedback',
    detail: 'Proposed: Qualitative & CSAT pulse captured after Craft Reveal and Launch.',
  },
  {
    name: 'Accepted opportunity proposals',
    detail: 'Proposed: % of engagements adopting at least one Unasked Question Engine proposal.',
  },
  {
    name: 'Delivered signature moments',
    detail: 'Proposed: Number of journey stages marked as signature-delivered per project.',
  },
  {
    name: 'Customer referrals',
    detail: 'Proposed: Inbound referrals attributed to memorable project experiences.',
  },
  {
    name: 'Repeat project opportunities',
    detail: 'Proposed: Phase-2 expansions initiated from the 90-day Future Letter.',
  },
];

export function BusinessImpactPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="glass-panel rounded-2xl p-6 sm:p-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
          Conceptual Value Model · Proposed KPIs
        </span>
        <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
          How Signature IQ differentiates Codewave
        </h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          When AI makes delivery faster for everyone, competitive advantage shifts to human
          originality. These proposed metrics measure how unexpected insights compound into
          long-term client trust.
        </p>
      </div>

      {/* Value Chain */}
      <div className="glass-panel-subtle rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
          <Target className="h-4 w-4 text-[#60A5FA]" />
          Conceptual Value Chain
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {VALUE_CHAIN.map((item, idx) => (
            <div key={item} className="flex items-center gap-3">
              <span className="rounded-xl border border-white/10 bg-[#10121D]/80 px-4 py-2.5 text-sm font-medium text-white">
                {item}
              </span>
              {idx < VALUE_CHAIN.length - 1 && (
                <ArrowRight className="h-4 w-4 text-[#A78BFA]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Proposed KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PROPOSED_KPIS.map((kpi) => (
          <div key={kpi.name} className="glass-panel-subtle rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <TrendingUp className="h-4 w-4 text-[#A78BFA]" />
              {kpi.name}
            </div>
            <p className="text-xs leading-relaxed text-slate-400">{kpi.detail}</p>
          </div>
        ))}
      </div>

      <div className="border-t border-white/[0.08] pt-10 text-center">
        <blockquote className="font-serif text-2xl italic text-white sm:text-3xl">
          “Your product is what you deliver. Your signature is why they remember you.”
        </blockquote>
      </div>
    </div>
  );
}
