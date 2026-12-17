import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Users,
  Award,
  FileText,
} from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { AIGenerateButton } from '../components/ai/AIGenerateButton';
import { AILoadingState } from '../components/ai/AILoadingState';
import {
  generateCustomerReveal,
  generateOpportunities,
  generateProjectSignature,
} from '../ai/intelligenceEngine';
import type { GeneratedOpportunity } from '../types/ai';

const STEPS = [
  { num: 1, label: 'Customer Requirement' },
  { num: 2, label: 'AI Discovery' },
  { num: 3, label: 'Human Challenge' },
  { num: 4, label: 'Opportunity Selection' },
  { num: 5, label: 'Customer Reveal' },
  { num: 6, label: 'Signature Capture' },
];

export function SignatureExperiencePage() {
  const { state, addOpportunity, recordAIActivity } = useWorkspace();
  const [selectedProjectId, setSelectedProjectId] = useState('aurora');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [discovered, setDiscovered] = useState<GeneratedOpportunity[]>([]);
  const [selectedOpp, setSelectedOpp] = useState<GeneratedOpportunity | null>(null);
  const [humanNote, setHumanNote] = useState('');
  const [accepted, setAccepted] = useState(false);

  const project = state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0];

  const handleRunDiscovery = () => {
    setLoading(true);
    setTimeout(() => {
      const items = generateOpportunities(project.id, state);
      setDiscovered(items);
      setSelectedOpp(items[0] ?? null);
      setLoading(false);
      recordAIActivity({
        type: 'opportunities',
        projectId: project.id,
        projectName: project.name,
        summary: `Flagship Experience: Discovered ${items.length} opportunities`,
        generatedCount: items.length,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 600);
  };

  const handleAcceptSelected = () => {
    if (!selectedOpp || accepted) return;
    addOpportunity({
      projectId: project.id,
      title: selectedOpp.title,
      originalRequirement: project.ambition,
      originalAssumption: selectedOpp.whyUnconsidered,
      hiddenProblem: selectedOpp.hiddenNeed,
      discoveredOpportunity: selectedOpp.description,
      suggestedInnovation: selectedOpp.proposedSolution,
      reasoning: humanNote
        ? `Human-refined: ${humanNote}`
        : `Selected in Signature Experience (Score ${selectedOpp.score.totalScore}/100)`,
      status: 'Accepted',
      perspectives: selectedOpp.perspectives.map((p, i) => ({
        id: `${selectedOpp.id}-sig-${i}`,
        role: p.role,
        question: p.question,
        insight: p.insight,
        valuable: true,
        comments: [],
      })),
    });
    setAccepted(true);
  };

  const reveal = generateCustomerReveal(project.id, state);
  const signature = generateProjectSignature(project.id, state);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Flagship Guided Walkthrough · AI Simulation
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-white">The Signature Experience</h2>
        </div>

        <select
          aria-label="Select project for Signature Experience"
          value={project.id}
          onChange={(e) => {
            setSelectedProjectId(e.target.value);
            setStep(1);
            setDiscovered([]);
            setSelectedOpp(null);
            setAccepted(false);
          }}
          className="rounded-xl border border-white/15 bg-[#10121D] px-3.5 py-2 text-sm text-white"
        >
          {state.projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} ({p.customer})
            </option>
          ))}
        </select>
      </div>

      {/* Progress Stepper */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-6">
        {STEPS.map((s) => {
          const active = s.num === step;
          const done = s.num < step;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#A78BFA]/60 bg-[#A78BFA]/15 text-white'
                  : done
                    ? 'border-[#60A5FA]/35 bg-[#171A29]/80 text-slate-300'
                    : 'border-white/[0.06] bg-[#171A29]/40 text-slate-500'
              }`}
            >
              <div className="text-[11px] font-mono text-[#A78BFA]">STEP 0{s.num}</div>
              <div className="mt-0.5 text-xs font-medium">{s.label}</div>
            </button>
          );
        })}
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${project.id}-${step}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="glass-panel rounded-2xl p-6 sm:p-8 space-y-6"
        >
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase text-[#60A5FA]">
                Step 1 · Customer Requirement
              </div>
              <h3 className="text-xl font-semibold text-white">
                {project.name} — {project.customer}
              </h3>
              <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-5">
                <div className="text-xs text-slate-400">Original Customer Ambition</div>
                <p className="mt-2 text-lg font-medium text-white">“{project.ambition}”</p>
              </div>
              <p className="text-sm text-slate-400">
                Category: {project.category} · Current Phase: {project.currentPhase}
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-mono uppercase text-[#A78BFA]">
                    Step 2 · AI Discovery (Simulated)
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    Uncover hidden needs & unasked questions
                  </h3>
                </div>
                <AIGenerateButton
                  label={discovered.length > 0 ? 'Regenerate Discovery' : 'Run AI Discovery'}
                  onClick={handleRunDiscovery}
                  loading={loading}
                />
              </div>

              {loading && <AILoadingState label="AI Discovery" />}

              {!loading && discovered.length === 0 && (
                <p className="text-sm text-slate-400">
                  Click <strong className="text-white">Run AI Discovery</strong> to generate
                  contextual opportunities for {project.name}.
                </p>
              )}

              {!loading && discovered.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {discovered.map((d) => (
                    <div
                      key={d.id}
                      className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-4 space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{d.title}</span>
                        <span className="text-xs font-mono text-[#A78BFA]">
                          {d.score.totalScore}/100
                        </span>
                      </div>
                      <p className="text-xs text-slate-300">{d.hiddenNeed}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase text-[#60A5FA]">
                Step 3 · Human Challenge
              </div>
              <h3 className="text-xl font-semibold text-white">
                Four specialist perspectives refine the AI output
              </h3>
              {selectedOpp ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {selectedOpp.perspectives.map((p) => (
                    <div
                      key={p.role}
                      className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-4 space-y-1"
                    >
                      <div className="text-xs font-mono text-[#A78BFA]">{p.role}</div>
                      <div className="text-sm font-medium text-white">“{p.question}”</div>
                      <p className="text-xs text-slate-300">{p.insight}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400">
                  Run AI Discovery in Step 2 first, or proceed to select an opportunity.
                </p>
              )}
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Add your human refinement note (optional)
                </label>
                <input
                  type="text"
                  value={humanNote}
                  onChange={(e) => setHumanNote(e.target.value)}
                  placeholder="e.g., Ensure plain-language caveats are shown when constraints conflict"
                  className="w-full rounded-xl border border-white/10 bg-[#10121D] px-3.5 py-2 text-sm text-white placeholder:text-slate-500"
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="text-xs font-mono uppercase text-[#A78BFA]">
                Step 4 · Opportunity Selection
              </div>
              <h3 className="text-xl font-semibold text-white">
                Select the strongest opportunity to commit to {project.name}
              </h3>

              {discovered.length > 0 ? (
                <div className="space-y-3">
                  {discovered.map((d) => {
                    const isSel = selectedOpp?.id === d.id;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedOpp(d)}
                        className={`w-full rounded-xl border p-4 text-left transition-all cursor-pointer ${
                          isSel
                            ? 'border-[#A78BFA] bg-[#A78BFA]/15'
                            : 'border-white/[0.08] bg-[#10121D]/60 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-white">{d.title}</span>
                          <span className="text-xs font-mono text-[#60A5FA]">
                            Score {d.score.totalScore}/100
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-300">{d.description}</p>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={handleAcceptSelected}
                    disabled={!selectedOpp || accepted}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-5 py-2 text-sm font-semibold text-[#10121D] cursor-pointer disabled:opacity-60"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    {accepted ? 'Accepted & Saved to Workspace' : 'Accept Selected Opportunity'}
                  </button>
                </div>
              ) : (
                <p className="text-sm text-slate-400">
                  Go back to Step 2 and run AI Discovery to generate selectable opportunities.
                </p>
              )}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#60A5FA]">
                <FileText className="h-4 w-4" /> Step 5 · Customer Reveal
              </div>
              <h3 className="text-xl font-semibold text-white">
                Customer-Facing Proposal for {reveal.customerName}
              </h3>
              <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-5 space-y-3">
                <div className="text-xs text-slate-400">Original Goal</div>
                <p className="text-sm font-medium text-white">“{reveal.originalGoal}”</p>
                <div className="text-xs text-[#A78BFA] pt-2">Recommended Improvements</div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {reveal.recommendedImprovements.map((r, i) => (
                    <li key={i}>• {r}</li>
                  ))}
                </ul>
                <div className="text-xs text-slate-400 pt-2">{reveal.expectedBusinessValue}</div>
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase text-[#A78BFA]">
                <Award className="h-4 w-4" /> Step 6 · Signature Capture
              </div>
              <h3 className="text-xl font-semibold text-white">
                {project.name} — Signature Summary
              </h3>
              <p className="text-sm text-slate-200">{signature.distinctiveHumanSignature}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#60A5FA]">
                    <Sparkles className="h-3.5 w-3.5" /> ACCEPTED OPPORTUNITIES
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    {signature.acceptedOpportunities.map((o, i) => (
                      <li key={i}>• {o}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#A78BFA]">
                    <Users className="h-3.5 w-3.5" /> HUMAN CONTRIBUTIONS
                  </div>
                  <ul className="mt-2 space-y-1 text-xs text-slate-300">
                    {signature.importantContributions.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          disabled={step === 1}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Previous
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => Math.min(6, s + 1))}
          disabled={step === 6}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-5 py-2 text-xs font-semibold text-[#10121D] disabled:opacity-40 cursor-pointer"
        >
          Next Step <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
