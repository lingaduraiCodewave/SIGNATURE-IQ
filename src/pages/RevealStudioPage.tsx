import { useState } from 'react';
import { Presentation, Eye, Edit3 } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { generateCustomerReveal } from '../ai/intelligenceEngine';

export function RevealStudioPage() {
  const { state } = useWorkspace();
  const [selectedProjectId, setSelectedProjectId] = useState('aurora');
  const [presentationMode, setPresentationMode] = useState(false);

  const project = state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0];
  const baseReveal = generateCustomerReveal(project.id, state);

  const [customGoal, setCustomGoal] = useState(baseReveal.originalGoal);
  const [customValue, setCustomValue] = useState(baseReveal.expectedBusinessValue);

  const handleProjectChange = (id: string) => {
    setSelectedProjectId(id);
    const next = generateCustomerReveal(id, state);
    setCustomGoal(next.originalGoal);
    setCustomValue(next.expectedBusinessValue);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
            Feature 03 · Customer Reveal Studio
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Executive Proposal & Presentation Mode
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Select project for Reveal Studio"
            value={project.id}
            onChange={(e) => handleProjectChange(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#10121D] px-3.5 py-2 text-sm text-white"
          >
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.customer})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setPresentationMode((p) => !p)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-4 py-2 text-xs font-semibold text-[#10121D] cursor-pointer"
          >
            {presentationMode ? (
              <>
                <Edit3 className="h-3.5 w-3.5" /> Edit Mode
              </>
            ) : (
              <>
                <Presentation className="h-3.5 w-3.5" /> Presentation Mode
              </>
            )}
          </button>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6 sm:p-10 space-y-8">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
          <div>
            <div className="text-xs font-mono text-[#A78BFA]">
              PREPARED FOR {project.customer.toUpperCase()} · {project.name.toUpperCase()}
            </div>
            <h3 className="mt-1 text-2xl font-semibold text-white">
              Discovering What Your Customers Never Thought to Ask
            </h3>
          </div>
          <Eye className="h-5 w-5 text-[#60A5FA]" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono uppercase text-slate-400">
            Original Business Requirement
          </div>
          {presentationMode ? (
            <p className="text-lg font-medium text-white">“{customGoal}”</p>
          ) : (
            <textarea
              rows={2}
              value={customGoal}
              onChange={(e) => setCustomGoal(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#10121D] px-4 py-2.5 text-sm text-white"
            />
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#10121D]/60 p-5 space-y-2">
            <div className="text-xs font-mono text-[#60A5FA]">HIDDEN OPPORTUNITIES DISCOVERED</div>
            <ul className="space-y-2 text-sm text-slate-200">
              {baseReveal.unconsideredOpportunities.map((u, i) => (
                <li key={i}>• {u}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 p-5 space-y-2">
            <div className="text-xs font-mono text-[#A78BFA]">RECOMMENDED SOLUTIONS</div>
            <ul className="space-y-2 text-sm text-white">
              {baseReveal.recommendedImprovements.map((r, i) => (
                <li key={i}>• {r}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono uppercase text-slate-400">
            Expected Business Value (Proposed)
          </div>
          {presentationMode ? (
            <p className="text-sm text-slate-200">{customValue}</p>
          ) : (
            <input
              type="text"
              value={customValue}
              onChange={(e) => setCustomValue(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#10121D] px-4 py-2 text-sm text-white"
            />
          )}
        </div>

        <div className="border-t border-white/[0.08] pt-5">
          <div className="text-xs font-mono uppercase text-slate-400">Proposed Next Steps</div>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
            {baseReveal.proposedNextSteps.map((s, i) => (
              <li key={i}>
                {i + 1}. {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
