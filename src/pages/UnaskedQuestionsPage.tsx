import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { SAMPLE_INTELLIGENCE } from '../ai/sampleIntelligence';

const PROJECT_REFRAMES: Record<
  string,
  { asked: string; discovered: string; imagined: string }
> = {
  aurora: {
    asked: 'Product search & faster catalog filters.',
    discovered: 'Shoppers suffer from decision fatigue, not lack of search speed.',
    imagined: 'Predictive, confidence-first 3-option decision assistant.',
  },
  atlas: {
    asked: 'Online specialist appointment booking.',
    discovered: 'Patients miss visits due to pre-visit anxiety and unclear preparation.',
    imagined: 'Calm pre-visit preparation companion with discreet reminders.',
  },
  nova: {
    asked: 'Transaction history & account ledger.',
    discovered: 'Cryptic merchant codes and pending holds trigger early support calls.',
    imagined: 'Plain-language transaction translator & trust-first onboarding.',
  },
  echo: {
    asked: 'Online course completion dashboard.',
    discovered: 'Rigid overdue percentage bars cause adult learner guilt and drop-off.',
    imagined: '10-minute momentum recovery sprints & offline commuter sync.',
  },
};

export function UnaskedQuestionsPage() {
  const { state, addOpportunity } = useWorkspace();
  const [selectedProjectId, setSelectedProjectId] = useState('aurora');
  const [acceptedIds, setAcceptedIds] = useState<string[]>([]);

  const project = state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0];
  const reframe = PROJECT_REFRAMES[project.id] ?? PROJECT_REFRAMES.aurora;
  const dataset = SAMPLE_INTELLIGENCE[project.id] ?? SAMPLE_INTELLIGENCE.aurora;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Feature 02 · Unasked Question Reveal
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            What the customer never imagined asking
          </h2>
        </div>

        <select
          aria-label="Select project"
          value={project.id}
          onChange={(e) => setSelectedProjectId(e.target.value)}
          className="rounded-xl border border-white/15 bg-[#10121D] px-3.5 py-2 text-sm text-white"
        >
          {state.projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.customer})
            </option>
          ))}
        </select>
      </div>

      {/* 3-Stage Reveal */}
      <div className="grid gap-4 lg:grid-cols-3">
        <motion.div
          key={`${project.id}-1`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel-subtle rounded-2xl p-6 space-y-2"
        >
          <div className="text-xs font-mono text-slate-400">01 · WHAT THE CUSTOMER ASKED FOR</div>
          <p className="text-base font-medium text-slate-200">{reframe.asked}</p>
        </motion.div>

        <motion.div
          key={`${project.id}-2`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="glass-panel-subtle rounded-2xl border-[#60A5FA]/30 p-6 space-y-2"
        >
          <div className="text-xs font-mono text-[#60A5FA]">02 · WHAT SIGNATURE IQ DISCOVERED</div>
          <p className="text-base font-medium text-white">{reframe.discovered}</p>
        </motion.div>

        <motion.div
          key={`${project.id}-3`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="glass-panel rounded-2xl border-[#A78BFA]/40 p-6 space-y-2"
        >
          <div className="flex items-center gap-1.5 text-xs font-mono text-[#A78BFA]">
            <Sparkles className="h-3.5 w-3.5" /> 03 · WHAT THEY NEVER IMAGINED
          </div>
          <p className="text-base font-semibold text-white">{reframe.imagined}</p>
        </motion.div>
      </div>

      {/* Project-Specific Unasked Opportunities */}
      <div className="space-y-3">
        <h3 className="text-base font-semibold text-white">
          Curated Unasked Opportunities for {project.name}
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {dataset.opportunities.map((opp) => {
            const isAccepted = acceptedIds.includes(opp.id);
            return (
              <div key={opp.id} className="glass-panel-subtle rounded-2xl p-5 space-y-3">
                <div className="text-sm font-semibold text-white">{opp.title}</div>
                <p className="text-xs text-slate-300">{opp.hiddenNeed}</p>
                <div className="flex items-center justify-between pt-2">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#60A5FA]">
                    <ArrowRight className="h-3 w-3" /> {opp.proposedSolution}
                  </span>
                  <button
                    type="button"
                    disabled={isAccepted}
                    onClick={() => {
                      addOpportunity({
                        projectId: project.id,
                        title: opp.title,
                        originalRequirement: project.ambition,
                        originalAssumption: opp.whyUnconsidered,
                        hiddenProblem: opp.hiddenNeed,
                        discoveredOpportunity: opp.description,
                        suggestedInnovation: opp.proposedSolution,
                        reasoning: 'Accepted from Unasked Question Reveal.',
                        status: 'Accepted',
                        perspectives: [],
                      });
                      setAcceptedIds((prev) => [...prev, opp.id]);
                    }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#A78BFA]/20 border border-[#A78BFA]/40 px-3 py-1 text-xs font-medium text-purple-100 cursor-pointer disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {isAccepted ? 'Accepted' : 'Accept'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
