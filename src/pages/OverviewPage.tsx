import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Compass, Users, FolderKanban, Play } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { JudgeModeModal } from '../components/judge/JudgeModeModal';

export function OverviewPage() {
  const { state, getProjectProgress } = useWorkspace();
  const [judgeOpen, setJudgeOpen] = useState(false);

  const activeProjectsCount = state.projects.length;
  const discoveredOpportunitiesCount = state.opportunities.length;
  const deliveredSignatureMoments = state.projects.reduce(
    (acc, p) => acc + p.journey.filter((s) => s.signatureDelivered).length,
    0
  );
  const wowHighlights = state.opportunities.filter(
    (o) => o.status === 'Accepted' || o.status === 'Proposed to customer'
  ).length;

  const stats = [
    { label: 'Active Projects (Sample)', value: activeProjectsCount, icon: FolderKanban, accent: 'text-[#A78BFA]' },
    { label: 'Discovered Opportunities', value: discoveredOpportunitiesCount, icon: Sparkles, accent: 'text-[#60A5FA]' },
    { label: 'Signature Moments Delivered', value: deliveredSignatureMoments, icon: Compass, accent: 'text-purple-300' },
    { label: 'Customer WOW Proposals', value: wowHighlights, icon: Users, accent: 'text-blue-300' },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel rounded-2xl p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
              Illustrative Prototype · Internal Innovation Workspace
            </span>
            <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              Discover what customers never thought to ask.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              AI makes us faster. Human thinking makes us unforgettable. Use this workspace to
              uncover hidden opportunities, align multidisciplinary perspectives, and record
              signature human contributions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setJudgeOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-5 py-2.5 text-sm font-semibold text-[#10121D] transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              Experience SIGNATURE IQ — 90 seconds
            </button>
            <Link
              to="/signature-experience"
              className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-5 py-2.5 text-sm font-medium text-purple-100 hover:bg-[#A78BFA]/25"
            >
              Start Signature Experience
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-panel-subtle rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{stat.label}</span>
                <Icon className={`h-4 w-4 ${stat.accent}`} />
              </div>
              <div className="mt-3 text-3xl font-semibold text-white">{stat.value}</div>
            </div>
          );
        })}
      </div>

      {/* Active Projects + Recent Contributions */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Active Sample Projects</h3>
            <Link to="/projects" className="text-xs font-medium text-[#A78BFA] hover:underline">
              View all projects
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {state.projects.map((project) => {
              const progress = getProjectProgress(project);
              const oppCount = state.opportunities.filter((o) => o.projectId === project.id).length;
              return (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="glass-panel-subtle group rounded-2xl p-5 transition-all hover:border-[#A78BFA]/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#60A5FA]">{project.code}</span>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300">
                      {project.status}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-lg font-semibold text-white group-hover:text-[#E9D5FF]">
                    {project.name}
                  </h4>
                  <p className="text-xs text-slate-400">{project.customer}</p>
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Phase: {project.currentPhase}</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA]"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-3 text-[11px] text-slate-400">
                    {oppCount} discovered {oppCount === 1 ? 'opportunity' : 'opportunities'}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Where Human Thinking Creates Value</h3>
            <Link to="/contributions" className="text-xs font-medium text-[#60A5FA] hover:underline">
              All contributions
            </Link>
          </div>
          <div className="space-y-3">
            {state.contributions.slice(0, 3).map((c) => (
              <div key={c.id} className="glass-panel-subtle rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#A78BFA]">{c.role}</span>
                  <span className="text-[11px] text-slate-400">{c.type}</span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-white">{c.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400 line-clamp-2">
                  {c.thinkingBehindIt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Traditional vs SIGNATURE IQ + Collaboration Diagram */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass-panel-subtle rounded-2xl p-6 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Traditional vs SIGNATURE IQ
          </div>
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-3.5">
              <div className="font-mono text-slate-400">TRADITIONAL</div>
              <div className="mt-1 text-slate-200">
                Customer requirements → Development → Delivery
              </div>
            </div>
            <div className="rounded-xl border border-[#A78BFA]/35 bg-[#A78BFA]/10 p-3.5">
              <div className="font-mono text-[#A78BFA]">SIGNATURE IQ</div>
              <div className="mt-1 font-medium text-white">
                Customer requirements → AI discovery → Human challenge → Opportunity selection →
                Customer WOW
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel-subtle rounded-2xl p-6 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
            AI + Human Collaboration
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white">
            <span className="rounded-lg border border-white/10 bg-[#10121D]/70 px-3 py-1.5">
              Customer
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#60A5FA]" />
            <span className="rounded-lg border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-3 py-1.5 text-blue-100">
              AI Intelligence
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" />
            <span className="rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/15 px-3 py-1.5 text-purple-100">
              Human Specialists
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" />
            <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5">
              Customer WOW
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 sm:grid-cols-4">
            <div className="rounded-lg bg-[#10121D]/60 p-2">Product: Challenges value</div>
            <div className="rounded-lg bg-[#10121D]/60 p-2">Designer: Shapes clarity</div>
            <div className="rounded-lg bg-[#10121D]/60 p-2">Engineer: Ensures speed</div>
            <div className="rounded-lg bg-[#10121D]/60 p-2">Tester: Guards edge cases</div>
          </div>
        </div>
      </div>

      {/* Proposed Business Outcomes */}
      <div className="glass-panel-subtle rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Proposed Business Outcomes (Illustrative)
          </span>
          <Link to="/business-impact" className="text-xs text-[#60A5FA] hover:underline">
            View Business Impact
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Stronger customer trust',
            'Greater differentiation',
            'Repeat business & referrals',
            'Reusable organizational intelligence',
          ].map((outcome) => (
            <div
              key={outcome}
              className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 px-4 py-3 text-xs font-medium text-slate-200"
            >
              {outcome}
            </div>
          ))}
        </div>
      </div>

      <JudgeModeModal open={judgeOpen} onClose={() => setJudgeOpen(false)} />
    </div>
  );
}
