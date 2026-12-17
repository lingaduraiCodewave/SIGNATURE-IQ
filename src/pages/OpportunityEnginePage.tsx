import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Send,
  Sparkles,
  ThumbsUp,
  MessageSquarePlus,
  Info,
} from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { AIGenerateButton } from '../components/ai/AIGenerateButton';
import { AILoadingState } from '../components/ai/AILoadingState';
import { AIActivityIndicator } from '../components/ai/AIActivityIndicator';
import { generateCustomerReveal, generateOpportunities } from '../ai/intelligenceEngine';
import type { GeneratedCustomerReveal, GeneratedOpportunity } from '../types/ai';

const STEPS = [
  { number: '01', label: 'Review Requirements' },
  { number: '02', label: 'Explore Assumptions' },
  { number: '03', label: 'Reveal Opportunity' },
  { number: '04', label: 'Human Challenge' },
  { number: '05', label: 'Customer Proposal' },
];

export function OpportunityEnginePage() {
  const {
    state,
    acceptOpportunity,
    rejectOpportunity,
    proposeOpportunity,
    addOpportunity,
    togglePerspectiveValuable,
    addPerspectiveComment,
    saveCombinedRecommendation,
    recordAIActivity,
  } = useWorkspace();

  const [selectedProjectId, setSelectedProjectId] = useState('aurora');
  const [stepIndex, setStepIndex] = useState(0);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [combinedDraft, setCombinedDraft] = useState('');

  const [discoverLoading, setDiscoverLoading] = useState(false);
  const [generatedOpps, setGeneratedOpps] = useState<GeneratedOpportunity[]>([]);
  const [revealLoading, setRevealLoading] = useState(false);
  const [customerReveal, setCustomerReveal] = useState<GeneratedCustomerReveal | null>(null);

  const project = state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0];

  const handleDiscoverOpportunities = () => {
    setDiscoverLoading(true);
    setTimeout(() => {
      const prevTitles = generatedOpps.map((o) => o.title);
      const items = generateOpportunities(selectedProjectId, state, prevTitles);
      setGeneratedOpps(items);
      setDiscoverLoading(false);
      recordAIActivity({
        type: 'opportunities',
        projectId: selectedProjectId,
        projectName: project.name,
        summary: `Discovered ${items.length} new opportunities`,
        generatedCount: items.length,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 650);
  };

  const handleAcceptGenerated = (gen: GeneratedOpportunity) => {
    addOpportunity({
      projectId: gen.projectId,
      title: gen.title,
      originalRequirement: project.ambition,
      originalAssumption: gen.whyUnconsidered,
      hiddenProblem: gen.hiddenNeed,
      discoveredOpportunity: gen.description,
      suggestedInnovation: gen.proposedSolution,
      reasoning: `AI Simulation (Score ${gen.score.totalScore}/100): ${gen.expectedCustomerValue}`,
      status: 'Accepted',
      perspectives: gen.perspectives.map((p, idx) => ({
        id: `${gen.id}-p-${idx}`,
        role: p.role,
        question: p.question,
        insight: p.insight,
        valuable: false,
        comments: [],
      })),
    });
    setGeneratedOpps((prev) => prev.filter((o) => o.id !== gen.id));
  };

  const handleRejectGenerated = (gen: GeneratedOpportunity) => {
    addOpportunity({
      projectId: gen.projectId,
      title: gen.title,
      originalRequirement: project.ambition,
      originalAssumption: gen.whyUnconsidered,
      hiddenProblem: gen.hiddenNeed,
      discoveredOpportunity: gen.description,
      suggestedInnovation: gen.proposedSolution,
      reasoning: 'Rejected during AI Simulation review.',
      status: 'Rejected',
      perspectives: [],
    });
    setGeneratedOpps((prev) => prev.filter((o) => o.id !== gen.id));
  };

  const handleGenerateReveal = () => {
    setRevealLoading(true);
    setTimeout(() => {
      const reveal = generateCustomerReveal(selectedProjectId, state);
      setCustomerReveal(reveal);
      setRevealLoading(false);
      recordAIActivity({
        type: 'customer_reveal',
        projectId: selectedProjectId,
        projectName: project.name,
        summary: 'Generated Customer Opportunity Reveal proposal',
        generatedCount: 1,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 600);
  };

  const projectOpps = state.opportunities.filter((o) => o.projectId === selectedProjectId);
  const activeOpp = projectOpps[0] ?? state.opportunities[0];

  const handleNext = () => {
    if (stepIndex < STEPS.length - 1) setStepIndex((p) => p + 1);
  };

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Top Controls */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
                Simulated Discovery · Curated Sample Insight
              </span>
            </div>
            <h2 className="mt-1 text-2xl font-semibold text-white">The Unasked Question Engine</h2>
            <p className="mt-1 text-sm text-slate-400">
              Select a sample project, run the 5-step simulated discovery, and challenge assumptions
              with four specialist perspectives.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Select sample project"
              value={selectedProjectId}
              onChange={(e) => {
                setSelectedProjectId(e.target.value);
                setStepIndex(0);
              }}
              className="rounded-xl border border-white/15 bg-[#10121D] px-3.5 py-2 text-sm text-white focus:border-[#A78BFA] focus:outline-none"
            >
              {state.projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.customer})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={stepIndex === STEPS.length - 1 ? () => setStepIndex(0) : handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-5 py-2 text-sm font-semibold text-[#10121D] cursor-pointer"
            >
              {stepIndex === STEPS.length - 1 ? (
                <>
                  <RotateCcw className="h-4 w-4" /> Replay
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  {stepIndex === 0 ? 'Run Simulated Discovery' : 'Next Step'}
                </>
              )}
            </button>
          </div>
        </div>

        {/* 5-Step Stepper */}
        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5" role="tablist">
          {STEPS.map((s, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={s.number}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStepIndex(idx)}
                className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#A78BFA]/60 bg-[#A78BFA]/15 text-white'
                    : idx < stepIndex
                      ? 'border-[#60A5FA]/30 bg-[#10121D]/60 text-slate-300'
                      : 'border-white/[0.06] bg-[#10121D]/30 text-slate-500'
                }`}
              >
                <div className="text-[11px] font-mono text-[#A78BFA]">{s.number}</div>
                <div className="mt-0.5 text-xs font-medium">{s.label}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Detail */}
      {activeOpp && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeOpp.id}-${stepIndex}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-1 text-xs font-mono text-purple-200">
                <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
                STEP {STEPS[stepIndex].number} · {STEPS[stepIndex].label.toUpperCase()}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-mono text-slate-300">
                Status: {activeOpp.status}
              </span>
            </div>

            {stepIndex === 0 && (
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Original Customer Requirement
                </div>
                <p className="text-xl font-medium text-white">“{activeOpp.originalRequirement}”</p>
                <p className="text-sm text-slate-400">
                  Click <strong className="text-slate-200">Run Simulated Discovery</strong> to
                  surface hidden assumptions and unasked customer needs.
                </p>
              </div>
            )}

            {stepIndex === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-5">
                  <div className="text-xs font-mono uppercase text-slate-400">
                    Original Assumption
                  </div>
                  <p className="mt-2 text-base font-medium text-white">
                    {activeOpp.originalAssumption}
                  </p>
                </div>
                <div className="rounded-xl border border-[#60A5FA]/30 bg-[#60A5FA]/10 p-5">
                  <div className="text-xs font-mono uppercase text-blue-200">
                    Identified Hidden Problem
                  </div>
                  <p className="mt-2 text-base font-medium text-white">{activeOpp.hiddenProblem}</p>
                </div>
              </div>
            )}

            {stepIndex === 2 && (
              <div className="space-y-4">
                <div className="rounded-xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 p-5">
                  <div className="text-xs font-mono uppercase text-purple-200">
                    Discovered Opportunity (Curated Sample Insight)
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    {activeOpp.discoveredOpportunity}
                  </h3>
                  <p className="mt-2 text-sm text-slate-200">
                    Suggested Innovation: <strong>{activeOpp.suggestedInnovation}</strong>
                  </p>
                </div>
                <p className="text-sm text-slate-300">{activeOpp.reasoning}</p>
              </div>
            )}

            {stepIndex === 3 && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    Beautiful Disagreement · Four Specialist Perspectives
                  </h3>
                  <p className="text-sm text-slate-400">
                    Mark valuable insights, add comments, or synthesize a combined team
                    recommendation.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {activeOpp.perspectives.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono uppercase text-[#A78BFA]">{p.role}</span>
                        <button
                          type="button"
                          onClick={() => togglePerspectiveValuable(activeOpp.id, p.id)}
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] cursor-pointer ${
                            p.valuable
                              ? 'bg-[#A78BFA]/25 text-purple-100 border border-[#A78BFA]/50'
                              : 'bg-white/5 text-slate-400 border border-white/10'
                          }`}
                        >
                          <ThumbsUp className="h-3 w-3" />
                          {p.valuable ? 'Valuable' : 'Mark valuable'}
                        </button>
                      </div>
                      <p className="text-sm font-medium text-white">“{p.question}”</p>
                      <p className="text-xs text-slate-300">{p.insight}</p>

                      {p.comments.length > 0 && (
                        <div className="space-y-1 border-t border-white/[0.06] pt-2">
                          {p.comments.map((c, i) => (
                            <div key={i} className="text-xs text-blue-200">
                              • {c}
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex gap-2 pt-1">
                        <input
                          type="text"
                          value={commentInputs[p.id] || ''}
                          onChange={(e) =>
                            setCommentInputs((prev) => ({ ...prev, [p.id]: e.target.value }))
                          }
                          placeholder="Add sample comment..."
                          className="flex-1 rounded-lg border border-white/10 bg-[#171A29] px-2.5 py-1 text-xs text-white placeholder:text-slate-500 focus:border-[#A78BFA] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            addPerspectiveComment(activeOpp.id, p.id, commentInputs[p.id] || '');
                            setCommentInputs((prev) => ({ ...prev, [p.id]: '' }));
                          }}
                          className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-200 hover:bg-white/10 cursor-pointer"
                          aria-label={`Add comment for ${p.role}`}
                        >
                          <MessageSquarePlus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/60 p-4 space-y-2">
                  <label className="text-xs font-mono uppercase text-[#60A5FA]">
                    Combined Team Recommendation
                  </label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="text"
                      value={combinedDraft || activeOpp.combinedRecommendation || ''}
                      onChange={(e) => setCombinedDraft(e.target.value)}
                      placeholder="Synthesize the 4 perspectives into a refined proposal..."
                      className="flex-1 rounded-lg border border-white/10 bg-[#171A29] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#A78BFA] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        saveCombinedRecommendation(
                          activeOpp.id,
                          combinedDraft ||
                            'Guided 3-option decision assistant with transparent trade-offs.'
                        )
                      }
                      className="rounded-lg bg-[#A78BFA]/20 border border-[#A78BFA]/40 px-4 py-2 text-xs font-medium text-purple-100 hover:bg-[#A78BFA]/30 cursor-pointer"
                    >
                      Save Recommendation
                    </button>
                  </div>
                </div>
              </div>
            )}

            {stepIndex === 4 && (
              <div className="space-y-5">
                <div>
                  <div className="text-xs font-mono uppercase text-[#A78BFA]">
                    Customer-Facing Proposal
                  </div>
                  <h3 className="mt-1 text-xl font-semibold text-white">{activeOpp.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{activeOpp.discoveredOpportunity}</p>
                  {activeOpp.combinedRecommendation && (
                    <p className="mt-2 text-sm text-blue-200">
                      Team Recommendation: {activeOpp.combinedRecommendation}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => acceptOpportunity(activeOpp.id)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#A78BFA] px-5 py-2 text-sm font-semibold text-[#10121D] cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Accept Opportunity
                  </button>
                  <button
                    type="button"
                    onClick={() => proposeOpportunity(activeOpp.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/40 bg-[#60A5FA]/15 px-5 py-2 text-sm font-medium text-blue-100 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Mark Proposed to Customer
                  </button>
                  <button
                    type="button"
                    onClick={() => rejectOpportunity(activeOpp.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-sm font-medium text-slate-300 cursor-pointer"
                  >
                    <XCircle className="h-4 w-4" />
                    Reject
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Info className="h-4 w-4 text-[#60A5FA]" />
          <span>
            Illustrative simulation using curated sample insights. No live AI model is connected.
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <AIGenerateButton
            label="Discover New Opportunities"
            onClick={handleDiscoverOpportunities}
            loading={discoverLoading}
          />
          <AIGenerateButton
            label="Generate Customer Reveal"
            onClick={handleGenerateReveal}
            loading={revealLoading}
            variant="secondary"
          />
        </div>
      </div>

      {discoverLoading && <AILoadingState label="Opportunity Discovery" />}

      {!discoverLoading && generatedOpps.length > 0 && (
        <div className="space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Generated from sample intelligence · {generatedOpps.length} New Opportunities
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {generatedOpps.map((gen) => (
              <div key={gen.id} className="glass-panel rounded-2xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-base font-semibold text-white">{gen.title}</h4>
                  <span
                    className="shrink-0 rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-2.5 py-0.5 text-xs font-mono text-purple-200"
                    title={gen.score.formulaNote}
                  >
                    Score: {gen.score.totalScore}/100 · {gen.score.effort}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">{gen.description}</p>
                <div className="rounded-lg border border-white/[0.06] bg-[#10121D]/60 p-3 text-xs text-slate-300">
                  <strong className="text-[#60A5FA]">Hidden Need:</strong> {gen.hiddenNeed}
                </div>
                <div className="text-[11px] text-slate-500">{gen.score.formulaNote}</div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleAcceptGenerated(gen)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#A78BFA] px-3.5 py-1.5 text-xs font-semibold text-[#10121D] cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" /> Accept to Project
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRejectGenerated(gen)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300 cursor-pointer"
                  >
                    <XCircle className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {revealLoading && <AILoadingState label="Customer Opportunity Reveal" />}

      {!revealLoading && customerReveal && (
        <div className="glass-panel rounded-2xl border-[#60A5FA]/35 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
              Customer Opportunity Reveal · Proposal Preview
            </span>
            <span className="text-xs text-slate-400">For {customerReveal.customerName}</span>
          </div>
          <div>
            <div className="text-xs text-slate-400">Original Goal</div>
            <p className="text-sm font-medium text-white">“{customerReveal.originalGoal}”</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-4">
              <div className="text-xs font-mono text-[#A78BFA]">WHAT WE DISCOVERED</div>
              <ul className="mt-2 space-y-1 text-xs text-slate-300">
                {customerReveal.whatWeDiscovered.map((d, i) => (
                  <li key={i}>• {d}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-4">
              <div className="text-xs font-mono text-[#60A5FA]">RECOMMENDED IMPROVEMENTS</div>
              <ul className="mt-2 space-y-1 text-xs text-slate-300">
                {customerReveal.recommendedImprovements.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-xs text-slate-300">{customerReveal.expectedBusinessValue}</div>
        </div>
      )}

      <AIActivityIndicator />
    </div>
  );
}
