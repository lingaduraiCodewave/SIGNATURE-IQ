import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import type { ProjectStatus } from '../types/signature';

const STATUS_FILTERS: ('All' | ProjectStatus)[] = [
  'All',
  'In progress',
  'Planning',
  'Launch preparation',
];

export function ProjectsPage() {
  const { state, getProjectProgress } = useWorkspace();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ProjectStatus>('All');

  const filtered = state.projects.filter((p) => {
    const matchesQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.customer.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-white">Sample Project Workspaces</h2>
          <p className="text-sm text-slate-400">
            Fictional sample engagements demonstrating Signature IQ workflows.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or customers..."
            className="w-full rounded-xl border border-white/10 bg-[#171A29] py-2 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-[#A78BFA] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              statusFilter === status
                ? 'bg-[#A78BFA]/20 text-purple-100 border border-[#A78BFA]/50'
                : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((project) => {
          const progress = getProjectProgress(project);
          const oppCount = state.opportunities.filter((o) => o.projectId === project.id).length;

          return (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="glass-panel group flex flex-col justify-between rounded-2xl p-6 transition-all hover:border-[#A78BFA]/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#60A5FA]">{project.code}</span>
                  <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-xs text-slate-300">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-semibold text-white group-hover:text-[#E9D5FF]">
                  {project.name}
                </h3>
                <p className="text-sm text-slate-400">
                  {project.customer} · {project.category}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.teamRoles.map((role) => (
                    <span
                      key={role}
                      className="rounded-md border border-white/[0.07] bg-[#10121D]/70 px-2 py-0.5 text-[11px] text-slate-300"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Next: {project.nextMilestone}</span>
                  <span className="font-mono text-slate-200">{progress}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    {oppCount} discovered {oppCount === 1 ? 'opportunity' : 'opportunities'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#A78BFA]">
                    Open workspace <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
