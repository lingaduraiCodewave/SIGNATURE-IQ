import { useState } from 'react';
import { Grid } from 'lucide-react';
import { SAMPLE_INTELLIGENCE } from '../ai/sampleIntelligence';
import { useWorkspace } from '../context/WorkspaceContext';

type Quadrant = 'Quick Wins' | 'Strategic Opportunities' | 'Experimental Ideas' | 'Low Priority';

function getQuadrant(value: number, feasibility: number, originality: number): Quadrant {
  if (value >= 8 && feasibility >= 8) return 'Quick Wins';
  if (value >= 8 && feasibility < 8) return 'Strategic Opportunities';
  if (originality >= 8) return 'Experimental Ideas';
  return 'Low Priority';
}

export function PrioritizationMatrixPage() {
  const { state } = useWorkspace();
  const [projectId, setProjectId] = useState('aurora');
  const [quadrantFilter, setQuadrantFilter] = useState<'All' | Quadrant>('All');

  const dataset = SAMPLE_INTELLIGENCE[projectId] ?? SAMPLE_INTELLIGENCE.aurora;

  const items = dataset.opportunities
    .map((o) => {
      const score = Math.round(
        (o.customerValue * 0.3 +
          o.businessImpactScore * 0.25 +
          o.originality * 0.25 +
          o.feasibility * 0.2) *
          10 -
          o.risk * 1.2
      );
      const quadrant = getQuadrant(o.customerValue, o.feasibility, o.originality);
      return { ...o, score, quadrant };
    })
    .filter((i) => quadrantFilter === 'All' || i.quadrant === quadrantFilter)
    .sort((a, b) => b.score - a.score);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
            Feature 06 · Opportunity Prioritization Matrix
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Transparent Prototype Prioritization
          </h2>
          <p className="text-xs text-slate-400">
            Scores are illustrative prototype estimates, not validated business predictions.
          </p>
        </div>

        <select
          aria-label="Select project for matrix"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className="rounded-xl border border-white/15 bg-[#10121D] px-3.5 py-2 text-sm text-white"
        >
          {state.projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['All', 'Quick Wins', 'Strategic Opportunities', 'Experimental Ideas', 'Low Priority'] as const).map(
          (q) => (
            <button
              key={q}
              type="button"
              onClick={() => setQuadrantFilter(q)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer ${
                quadrantFilter === q
                  ? 'bg-[#A78BFA]/20 text-purple-100 border border-[#A78BFA]/50'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              {q}
            </button>
          )
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.id} className="glass-panel-subtle rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#A78BFA]">
                  <Grid className="h-3 w-3" /> {item.quadrant}
                </span>
                <h3 className="mt-1 text-base font-semibold text-white">{item.title}</h3>
              </div>
              <span className="rounded-full border border-[#60A5FA]/40 bg-[#60A5FA]/15 px-3 py-1 text-xs font-mono text-blue-200">
                {item.score}/100
              </span>
            </div>
            <p className="text-xs text-slate-300">{item.description}</p>
            <div className="grid grid-cols-3 gap-2 pt-2 text-[11px] font-mono text-slate-400">
              <div>Value: {item.customerValue}/10</div>
              <div>Feasibility: {item.feasibility}/10</div>
              <div>Effort: {item.effort}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
