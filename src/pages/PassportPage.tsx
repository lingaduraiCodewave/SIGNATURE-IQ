import { useState } from 'react';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { FingerprintVisual } from '../components/visualizations/FingerprintVisual';
import { AIGenerateButton } from '../components/ai/AIGenerateButton';
import { AILoadingState } from '../components/ai/AILoadingState';
import { generateProjectSignature } from '../ai/intelligenceEngine';
import type { GeneratedProjectSignature } from '../types/ai';

export function PassportPage() {
  const { state, recordAIActivity } = useWorkspace();
  const [selectedProjectId, setSelectedProjectId] = useState('aurora');
  const [sigLoading, setSigLoading] = useState(false);
  const [signatureSummary, setSignatureSummary] = useState<GeneratedProjectSignature | null>(null);

  const project = state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0];

  const handleGenerateSignature = () => {
    setSigLoading(true);
    setTimeout(() => {
      const sig = generateProjectSignature(project.id, state);
      setSignatureSummary(sig);
      setSigLoading(false);
      recordAIActivity({
        type: 'project_signature',
        projectId: project.id,
        projectName: project.name,
        summary: 'Generated Project Signature summary',
        generatedCount: 1,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 600);
  };
  const acceptedOpps = state.opportunities.filter(
    (o) =>
      o.projectId === project.id &&
      (o.status === 'Accepted' || o.status === 'Proposed to customer')
  );
  const contribs = state.contributions.filter((c) => c.projectId === project.id);
  const deliveredStages = project.journey.filter((s) => s.signatureDelivered);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Dynamic Collectible Record · Illustrative Prototype
          </span>
          <h2 className="text-2xl font-semibold text-white">Signature Passport</h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Select project for passport"
            value={project.id}
            onChange={(e) => {
              setSelectedProjectId(e.target.value);
              setSignatureSummary(null);
            }}
            className="rounded-xl border border-white/15 bg-[#171A29] px-3.5 py-2 text-sm text-white focus:border-[#A78BFA] focus:outline-none"
          >
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.code})
              </option>
            ))}
          </select>
          <AIGenerateButton
            label="Generate Project Signature"
            onClick={handleGenerateSignature}
            loading={sigLoading}
          />
        </div>
      </div>

      {sigLoading && <AILoadingState label="Project Signature Synthesis" />}

      {!sigLoading && signatureSummary && (
        <div className="glass-panel rounded-2xl border-[#A78BFA]/35 p-6 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Generated Project Signature · Grounded in Workspace Data
          </div>
          <p className="text-base font-medium text-white">
            {signatureSummary.distinctiveHumanSignature}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-4">
              <div className="text-xs font-mono text-[#60A5FA]">COMPLETED ACHIEVEMENTS</div>
              <ul className="mt-2 space-y-1 text-xs text-slate-300">
                {signatureSummary.acceptedOpportunities.map((o, i) => (
                  <li key={i}>• {o}</li>
                ))}
                {signatureSummary.deliveredWowMoments.map((w, i) => (
                  <li key={`w-${i}`}>• {w}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-4">
              <div className="text-xs font-mono text-[#A78BFA]">RECOMMENDED NEXT FOCUS</div>
              <ul className="mt-2 space-y-1 text-xs text-slate-300">
                {signatureSummary.recommendedNextFocus.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="glass-panel rounded-3xl p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Identity */}
          <div className="flex flex-col justify-between border-b border-white/[0.08] pb-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-1 text-xs font-mono text-purple-200">
                <Award className="h-3.5 w-3.5 text-[#A78BFA]" />
                {project.code}
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-white">{project.name}</h3>
              <p className="text-sm text-slate-400">
                {project.customer} · {project.category}
              </p>

              <div className="mt-6 flex justify-center lg:justify-start">
                <FingerprintVisual compact />
              </div>
            </div>

            <div className="mt-6 space-y-1.5 text-xs font-mono text-slate-400">
              <div>PHASE: {project.currentPhase}</div>
              <div>SIGNATURE MOMENTS: {deliveredStages.length} / 7</div>
              <div>RECORDED CONTRIBUTIONS: {contribs.length}</div>
            </div>
          </div>

          {/* Right Dynamic Content */}
          <div className="space-y-8 lg:col-span-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
                Original Customer Ambition
              </div>
              <p className="mt-2 text-base font-medium text-white">“{project.ambition}”</p>
            </div>

            {/* Accepted Opportunities */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                Accepted & Proposed Opportunities ({acceptedOpps.length})
              </div>
              {acceptedOpps.length === 0 ? (
                <p className="mt-2 text-sm text-slate-400">
                  No opportunities accepted yet. Accept one in the Opportunity Engine to record it
                  here.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {acceptedOpps.map((opp) => (
                    <div
                      key={opp.id}
                      className="rounded-xl border border-[#A78BFA]/25 bg-[#A78BFA]/10 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{opp.title}</span>
                        <span className="text-[11px] font-mono text-purple-200">{opp.status}</span>
                      </div>
                      <p className="mt-1 text-xs text-slate-200">{opp.discoveredOpportunity}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Human Contributions */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Recorded Human Contributions ({contribs.length})
              </div>
              {contribs.length === 0 ? (
                <p className="mt-2 text-sm text-slate-400">No contributions logged yet.</p>
              ) : (
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {contribs.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-4"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono text-[#60A5FA]">{c.role}</span>
                        {c.recognized && (
                          <span className="text-[11px] text-emerald-300">Recognized</span>
                        )}
                      </div>
                      <div className="mt-1.5 text-sm font-medium text-white">{c.title}</div>
                      <p className="mt-1 text-xs text-slate-400">{c.thinkingBehindIt}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Journey Timeline */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Project Evolution Timeline
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.journey.map((stage) => (
                  <div
                    key={stage.number}
                    className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs ${
                      stage.signatureDelivered
                        ? 'border-[#A78BFA]/40 bg-[#A78BFA]/15 text-purple-100'
                        : 'border-white/[0.07] bg-[#10121D]/50 text-slate-400'
                    }`}
                  >
                    {stage.signatureDelivered ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#A78BFA]" />
                    ) : (
                      <Sparkles className="h-3 w-3 text-slate-500" />
                    )}
                    <span>
                      {stage.number} {stage.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
