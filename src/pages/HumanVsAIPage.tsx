import { useState } from 'react';
import { Cpu, Users, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';

const AI_SUGGESTIONS = [
  'Reduce checkout steps from 5 to 2.',
  'Introduce express 1-click guest checkout.',
  'Improve inline form validation speed.',
];

const HUMAN_CHALLENGES = [
  {
    role: 'Product thinker',
    question: 'Why are customers abandoning checkout in the first place?',
    reframe: 'Surprise shipping fees and return uncertainty—not form length—drive drop-off.',
  },
  {
    role: 'Designer',
    question: 'Are delivery costs and return policies revealed too late?',
    reframe: 'Surface exact delivery window & 1-click return guarantee inside the cart drawer.',
  },
  {
    role: 'Engineer',
    question: 'Can we simplify the payment architecture without sacrificing resilience?',
    reframe: 'Pre-validate shipping rates asynchronously before the user reaches payment.',
  },
  {
    role: 'Tester',
    question: 'What happens when a payment fails or times out?',
    reframe: 'Preserve cart & address state and offer instant retry or alternate method.',
  },
];

export function HumanVsAIPage() {
  const { addOpportunity } = useWorkspace();
  const [requirement, setRequirement] = useState('We need a faster checkout experience.');
  const [combined, setCombined] = useState(
    'Combine express checkout with upfront delivery/return transparency and resilient payment-failure recovery.'
  );
  const [status, setStatus] = useState<'Pending' | 'Accepted' | 'Rejected'>('Pending');

  const handleAccept = () => {
    addOpportunity({
      projectId: 'aurora',
      title: 'Transparent & Resilient Express Checkout',
      originalRequirement: requirement,
      originalAssumption: 'Checkout abandonment is caused purely by too many form steps.',
      hiddenProblem: 'Late delivery cost surprises and fragile payment-failure states.',
      discoveredOpportunity: combined,
      suggestedInnovation: 'Upfront reassurance strip + resilient 2-step express checkout.',
      reasoning: 'Human vs AI Challenge synthesis.',
      status: 'Accepted',
      perspectives: HUMAN_CHALLENGES.map((h, i) => ({
        id: `hvai-${i}`,
        role: h.role as 'Product thinker' | 'Designer' | 'Engineer' | 'Tester',
        question: h.question,
        insight: h.reframe,
        valuable: true,
        comments: [],
      })),
    });
    setStatus('Accepted');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="glass-panel rounded-2xl p-6 space-y-3">
        <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
          Feature 01 · Human vs AI Challenge
        </span>
        <h2 className="text-2xl font-semibold text-white">
          AI optimizes the obvious. Humans question the premise.
        </h2>
        <div className="pt-2">
          <label className="block text-xs text-slate-400 mb-1">Customer Requirement</label>
          <input
            type="text"
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#10121D] px-4 py-2.5 text-sm text-white"
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* AI Initial Analysis */}
        <div className="glass-panel-subtle rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Cpu className="h-4 w-4 text-[#60A5FA]" />
            AI Initial Analysis (Simulated)
          </div>
          <p className="text-xs text-slate-400">
            Focuses on speed and surface-level friction reduction:
          </p>
          <ul className="space-y-2.5">
            {AI_SUGGESTIONS.map((s) => (
              <li
                key={s}
                className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 px-4 py-3 text-sm text-slate-200"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Human Specialist Challenge */}
        <div className="glass-panel rounded-2xl border-[#A78BFA]/30 p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Users className="h-4 w-4 text-[#A78BFA]" />
            Human Specialist Challenge
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {HUMAN_CHALLENGES.map((h) => (
              <div
                key={h.role}
                className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-3.5 space-y-1"
              >
                <div className="text-[11px] font-mono text-[#A78BFA]">{h.role}</div>
                <div className="text-xs font-medium text-white">“{h.question}”</div>
                <p className="text-xs text-slate-300">{h.reframe}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Combined Recommendation */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#60A5FA]">
          <Sparkles className="h-4 w-4" /> Combined Recommendation
        </div>
        <textarea
          rows={2}
          value={combined}
          onChange={(e) => setCombined(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-[#10121D] px-4 py-2.5 text-sm text-white"
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-400">
            Status: <strong className="text-white">{status}</strong>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleAccept}
              disabled={status === 'Accepted'}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#A78BFA] px-4 py-2 text-xs font-semibold text-[#10121D] cursor-pointer disabled:opacity-60"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {status === 'Accepted' ? 'Accepted to Aurora' : 'Accept Recommendation'}
            </button>
            <button
              type="button"
              onClick={() => setStatus('Rejected')}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-slate-300 cursor-pointer"
            >
              <XCircle className="h-3.5 w-3.5" /> Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
