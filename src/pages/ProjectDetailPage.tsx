import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Sparkles, Compass, Award, Users } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { FingerprintVisual } from '../components/visualizations/FingerprintVisual';
import { AIGenerateButton } from '../components/ai/AIGenerateButton';
import { AILoadingState } from '../components/ai/AILoadingState';
import { generateProjectInsights } from '../ai/intelligenceEngine';
import type { ProjectInsightItem } from '../types/ai';

type TabKey = 'Overview' | 'Requirements' | 'Opportunities' | 'Journey' | 'Contributions' | 'Passport';
const TABS: TabKey[] = ['Overview', 'Requirements', 'Opportunities', 'Journey', 'Contributions', 'Passport'];

export function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const { state, getProjectById, getProjectProgress, acceptOpportunity, proposeOpportunity, recordAIActivity } =
    useWorkspace();
  const [activeTab, setActiveTab] = useState<TabKey>('Overview');
  const [insightsLoading, setInsightsLoading] = useState(false);
  const [generatedInsights, setGeneratedInsights] = useState<ProjectInsightItem[]>([]);

  const handleGenerateInsights = () => {
    if (!project) return;
    setInsightsLoading(true);
    setTimeout(() => {
      const items = generateProjectInsights(project.id);
      setGeneratedInsights(items);
      setInsightsLoading(false);
      recordAIActivity({
        type: 'project_insights',
        projectId: project.id,
        projectName: project.name,
        summary: `Generated ${items.length} project insights`,
        generatedCount: items.length,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 650);
  };

  const project = getProjectById(projectId || 'aurora');

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl py-12 text-center">
        <p className="text-slate-400">Project not found.</p>
        <Link to="/projects" className="mt-4 inline-block text-sm text-[#A78BFA] hover:underline">
          Back to Projects
        </Link>
      </div>
    );
  }

  const progress = getProjectProgress(project);
  const projectOpps = state.opportunities.filter((o) => o.projectId === project.id);
  const projectContribs = state.contributions.filter((c) => c.projectId === project.id);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/projects"
            className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-slate-300 hover:bg-white/[0.08] hover:text-white"
            aria-label="Back to projects"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-[#60A5FA]">{project.code}</span>
              <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-slate-300">
                {project.status}
              </span>
            </div>
            <h2 className="text-2xl font-semibold text-white">{project.name}</h2>
            <p className="text-xs text-slate-400">
              {project.customer} · {project.category}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-xs text-slate-400">Journey Progress</div>
            <div className="text-lg font-semibold text-white">{progress}%</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-white/[0.08] pb-2" role="tablist">
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
              activeTab === tab
                ? 'bg-[#A78BFA]/20 text-purple-100 border border-[#A78BFA]/40'
                : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'Overview' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="glass-panel rounded-2xl p-6 lg:col-span-2 space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                Customer Ambition
              </span>
              <p className="mt-2 text-base text-slate-100">“{project.ambition}”</p>
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Milestones
              </span>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {project.milestones.map((m) => (
                  <div
                    key={m.title}
                    className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#10121D]/60 px-4 py-3 text-sm"
                  >
                    <span className="text-slate-200">{m.title}</span>
                    <span className="text-xs font-mono text-[#60A5FA]">{m.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-panel-subtle rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-semibold text-white">Team Roles</h3>
            <div className="flex flex-wrap gap-2">
              {project.teamRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-lg border border-white/10 bg-[#10121D]/70 px-3 py-1 text-xs text-slate-300"
                >
                  {role}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <div className="text-xs text-slate-400">Next Milestone</div>
              <div className="mt-1 text-sm font-medium text-white">{project.nextMilestone}</div>
            </div>
            <div className="border-t border-white/[0.08] pt-4">
              <AIGenerateButton
                label="Generate Project Insights"
                onClick={handleGenerateInsights}
                loading={insightsLoading}
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'Overview' && insightsLoading && <AILoadingState label="Project Insights" />}

      {activeTab === 'Overview' && !insightsLoading && generatedInsights.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
              Generated from sample intelligence · {project.name}
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {generatedInsights.map((ins) => (
              <div key={ins.id} className="glass-panel-subtle rounded-2xl p-5 space-y-2">
                <span className="text-[11px] font-mono uppercase text-[#60A5FA]">
                  {ins.category}
                </span>
                <h4 className="text-sm font-semibold text-white">{ins.title}</h4>
                <p className="text-xs leading-relaxed text-slate-300">{ins.detail}</p>
                <p className="text-[11px] text-slate-500">{ins.rationale}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Requirements' && (
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
              Original Customer Requirement
            </span>
            <Link
              to="/opportunity-engine"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#A78BFA]/20 px-4 py-1.5 text-xs font-medium text-purple-100 hover:bg-[#A78BFA]/30"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Analyze in Opportunity Engine
            </Link>
          </div>
          <p className="text-lg font-medium text-white">“{project.ambition}”</p>
          <p className="text-sm text-slate-400">
            Use the Opportunity Engine to interrogate this requirement, uncover hidden assumptions,
            and propose a signature customer experience.
          </p>
        </div>
      )}

      {activeTab === 'Opportunities' && (
        <div className="space-y-4">
          {projectOpps.length === 0 ? (
            <div className="glass-panel-subtle rounded-2xl p-8 text-center text-sm text-slate-400">
              No opportunities recorded yet.{' '}
              <Link to="/opportunity-engine" className="text-[#A78BFA] hover:underline">
                Run discovery in Opportunity Engine
              </Link>
              .
            </div>
          ) : (
            projectOpps.map((opp) => (
              <div key={opp.id} className="glass-panel rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{opp.title}</h3>
                  <span className="rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-3 py-0.5 text-xs font-mono text-purple-200">
                    {opp.status}
                  </span>
                </div>
                <p className="text-sm text-slate-300">{opp.discoveredOpportunity}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => acceptOpportunity(opp.id)}
                    className="rounded-lg border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-3 py-1.5 text-xs font-medium text-purple-100 hover:bg-[#A78BFA]/25 cursor-pointer"
                  >
                    Accept Opportunity
                  </button>
                  <button
                    type="button"
                    onClick={() => proposeOpportunity(opp.id)}
                    className="rounded-lg border border-[#60A5FA]/40 bg-[#60A5FA]/15 px-3 py-1.5 text-xs font-medium text-blue-100 hover:bg-[#60A5FA]/25 cursor-pointer"
                  >
                    Mark Proposed to Customer
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'Journey' && (
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">7-Stage Customer Journey</h3>
            <Link
              to="/customer-journey"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:underline"
            >
              <Compass className="h-3.5 w-3.5" />
              Open full Journey Tracker
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.journey.map((stage) => (
              <div
                key={stage.number}
                className="rounded-xl border border-white/[0.07] bg-[#10121D]/60 p-4"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#60A5FA]">{stage.number}</span>
                  <span className="text-slate-400">{stage.status}</span>
                </div>
                <div className="mt-1.5 text-sm font-medium text-white">{stage.title}</div>
                {stage.signatureDelivered && (
                  <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#A78BFA]">
                    <CheckCircle2 className="h-3 w-3" /> Signature delivered
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Contributions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Human Contributions</h3>
            <Link
              to="/contributions"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A78BFA] hover:underline"
            >
              <Users className="h-3.5 w-3.5" />
              Add contribution
            </Link>
          </div>
          {projectContribs.length === 0 ? (
            <div className="glass-panel-subtle rounded-2xl p-6 text-sm text-slate-400">
              No contributions logged for this project yet.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {projectContribs.map((c) => (
                <div key={c.id} className="glass-panel-subtle rounded-xl p-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-[#A78BFA]">{c.role}</span>
                    <span className="text-slate-400">{c.type}</span>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">{c.title}</div>
                  <p className="mt-1 text-xs text-slate-400">{c.thinkingBehindIt}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'Passport' && (
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#A78BFA]">
                <Award className="h-4 w-4" />
                SIGNATURE PASSPORT · {project.code}
              </div>
              <h3 className="mt-2 text-2xl font-semibold text-white">{project.name}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {projectOpps.filter((o) => o.status === 'Accepted' || o.status === 'Proposed to customer').length}{' '}
                accepted/proposed opportunities · {projectContribs.length} human contributions
              </p>
              <Link
                to="/passport"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#A78BFA]/20 px-4 py-2 text-xs font-medium text-purple-100 hover:bg-[#A78BFA]/30"
              >
                View Full Collectible Passport
              </Link>
            </div>
            <FingerprintVisual compact />
          </div>
        </div>
      )}
    </div>
  );
}
