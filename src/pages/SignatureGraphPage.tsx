import { useState } from 'react';
import { GitBranch } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import type { ContributionType } from '../types/signature';

const TYPES: ('All' | ContributionType)[] = [
  'All',
  'Creative insight',
  'Engineering innovation',
  'Customer empathy',
  'Risk prevention',
  'Experience improvement',
];

export function SignatureGraphPage() {
  const { state } = useWorkspace();
  const [projectId, setProjectId] = useState('all');
  const [typeFilter, setTypeFilter] = useState<'All' | ContributionType>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = state.contributions.filter((c) => {
    const matchProj = projectId === 'all' || c.projectId === projectId;
    const matchType = typeFilter === 'All' || c.type === typeFilter;
    return matchProj && matchType;
  });

  const selected = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Feature 04 · Human Signature Graph
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            How human thinking connects to customer outcomes
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Filter graph by project"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#10121D] px-3 py-2 text-xs text-white"
          >
            <option value="all">All Projects</option>
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter graph by contribution type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'All' | ContributionType)}
            className="rounded-xl border border-white/15 bg-[#10121D] px-3 py-2 text-xs text-white"
          >
            {TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Interactive Relationship Chains */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono uppercase text-slate-400">
          <GitBranch className="h-4 w-4 text-[#60A5FA]" />
          Role → Contribution → Signature Moment (Click any chain to inspect)
        </div>

        {filtered.length === 0 ? (
          <p className="text-sm text-slate-400">No contributions match the current filter.</p>
        ) : (
          <div className="space-y-3">
            {filtered.map((c) => {
              const isSelected = selected?.id === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedId(c.id)}
                  className={`w-full flex flex-wrap items-center gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#A78BFA] bg-[#A78BFA]/15'
                      : 'border-white/[0.08] bg-[#10121D]/60 hover:border-white/20'
                  }`}
                >
                  <span className="rounded-lg bg-[#60A5FA]/15 border border-[#60A5FA]/30 px-2.5 py-1 text-xs font-mono text-blue-200">
                    {c.role}
                  </span>
                  <span className="text-slate-500">→</span>
                  <span className="text-sm font-medium text-white flex-1">{c.title}</span>
                  <span className="text-slate-500">→</span>
                  <span className="rounded-lg bg-[#A78BFA]/15 border border-[#A78BFA]/30 px-2.5 py-1 text-xs font-mono text-purple-200">
                    {c.signatureMoment}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {selected && (
        <div className="glass-panel-subtle rounded-2xl p-6 space-y-2">
          <div className="text-xs font-mono text-[#A78BFA]">
            INSPECTING RECORD · {selected.role.toUpperCase()} · {selected.type.toUpperCase()}
          </div>
          <h3 className="text-lg font-semibold text-white">{selected.title}</h3>
          <p className="text-sm text-slate-300">{selected.thinkingBehindIt}</p>
        </div>
      )}
    </div>
  );
}
