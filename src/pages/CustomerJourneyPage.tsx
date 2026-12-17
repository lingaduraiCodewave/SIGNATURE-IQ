import { useState } from 'react';
import { CheckCircle2, Sparkles, UserCheck, Cpu, FileText, Zap, Heart, TrendingUp } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import type { JourneyStageStatus } from '../types/signature';
import { AIGenerateButton } from '../components/ai/AIGenerateButton';
import { AILoadingState } from '../components/ai/AILoadingState';
import { generateWowMoments } from '../ai/intelligenceEngine';
import type { GeneratedWowMoment } from '../types/ai';

const STATUS_OPTIONS: JourneyStageStatus[] = ['Pending', 'In progress', 'Delivered'];

export function CustomerJourneyPage() {
  const {
    state,
    getProjectProgress,
    updateJourneyStageStatus,
    addJourneyStageNote,
    markSignatureMomentDelivered,
    recordAIActivity,
  } = useWorkspace();

  const [selectedProjectId, setSelectedProjectId] = useState('aurora');
  const [selectedStageNum, setSelectedStageNum] = useState('01');
  const [noteInput, setNoteInput] = useState('');
  const [wowLoading, setWowLoading] = useState(false);
  const [generatedWows, setGeneratedWows] = useState<GeneratedWowMoment[]>([]);

  const handleGenerateWows = () => {
    setWowLoading(true);
    setTimeout(() => {
      const items = generateWowMoments(project.id);
      setGeneratedWows(items);
      setWowLoading(false);
      recordAIActivity({
        type: 'wow_moments',
        projectId: project.id,
        projectName: project.name,
        summary: `Generated ${items.length} stage-specific WOW moments`,
        generatedCount: items.length,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 600);
  };

  const project = state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0];
  const stage = project.journey.find((s) => s.number === selectedStageNum) ?? project.journey[0];
  const progress = getProjectProgress(project);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold text-white">7-Stage Customer Journey Tracker</h2>
          <p className="text-sm text-slate-400">
            Update stage statuses, add notes, and mark signature moments as delivered.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <select
            aria-label="Select project for journey"
            value={project.id}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#10121D] px-3.5 py-2 text-sm text-white focus:border-[#A78BFA] focus:outline-none"
          >
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({getProjectProgress(p)}%)
              </option>
            ))}
          </select>
          <div className="text-right">
            <div className="text-[11px] font-mono text-slate-400">PROGRESS</div>
            <div className="text-lg font-semibold text-[#A78BFA]">{progress}%</div>
          </div>
          <AIGenerateButton
            label="Generate WOW Moments"
            onClick={handleGenerateWows}
            loading={wowLoading}
          />
        </div>
      </div>

      {wowLoading && <AILoadingState label="WOW Moment Generator" />}

      {!wowLoading && generatedWows.length > 0 && (
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Generated WOW Moments · {project.name}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {generatedWows.map((w) => (
              <div key={w.id} className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#60A5FA]">{w.stageNumber} {w.stageTitle}</span>
                  <span className="text-slate-400">{w.suggestedOwner}</span>
                </div>
                <div className="text-sm font-medium text-white">{w.proposedExperience}</div>
                <p className="text-xs text-slate-400">{w.whyItDelights}</p>
                <button
                  type="button"
                  onClick={() => markSignatureMomentDelivered(project.id, w.stageNumber)}
                  className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#A78BFA]/20 border border-[#A78BFA]/40 px-3 py-1 text-[11px] font-medium text-purple-100 hover:bg-[#A78BFA]/30 cursor-pointer"
                >
                  <CheckCircle2 className="h-3 w-3" /> Mark Stage Delivered
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Stage List */}
        <div className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible">
          {project.journey.map((item) => {
            const active = item.number === stage.number;
            return (
              <button
                key={item.number}
                type="button"
                onClick={() => setSelectedStageNum(item.number)}
                className={`flex shrink-0 items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-[#A78BFA]/60 bg-[#A78BFA]/15 text-white'
                    : 'border-white/[0.06] bg-[#171A29]/50 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#60A5FA]">{item.number}</span>
                  <span className="text-sm font-medium whitespace-nowrap">{item.title}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{item.status}</span>
              </button>
            );
          })}
        </div>

        {/* Stage Detail */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div>
              <span className="text-xs font-mono text-[#A78BFA]">STAGE {stage.number}</span>
              <h3 className="text-2xl font-semibold text-white">{stage.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{stage.description}</p>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-3 py-1 text-xs text-blue-200">
              <Heart className="h-3.5 w-3.5" />
              {stage.emotion}
            </div>
          </div>

          {/* Status & Signature Action */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Status:</span>
              {STATUS_OPTIONS.map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => updateJourneyStageStatus(project.id, stage.number, status)}
                  className={`rounded-lg px-3 py-1 text-xs font-medium cursor-pointer ${
                    stage.status === status
                      ? 'bg-[#A78BFA]/25 text-purple-100 border border-[#A78BFA]/50'
                      : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => markSignatureMomentDelivered(project.id, stage.number)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold cursor-pointer ${
                stage.signatureDelivered
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                  : 'bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] text-[#10121D]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {stage.signatureDelivered ? 'Signature Moment Delivered' : 'Mark Signature Delivered'}
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Zap className="h-3.5 w-3.5 text-[#A78BFA]" /> TRIGGER
              </div>
              <p className="mt-1.5 text-sm text-slate-200">{stage.trigger}</p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <UserCheck className="h-3.5 w-3.5 text-[#60A5FA]" /> HUMAN OWNER
              </div>
              <p className="mt-1.5 text-sm text-slate-200">{stage.humanOwner}</p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <Cpu className="h-3.5 w-3.5 text-[#A78BFA]" /> AI CONTRIBUTION
              </div>
              <p className="mt-1.5 text-sm text-slate-200">{stage.aiContribution}</p>
            </div>
            <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                <FileText className="h-3.5 w-3.5 text-[#60A5FA]" /> ARTIFACT
              </div>
              <p className="mt-1.5 text-sm text-slate-200">{stage.artifact}</p>
            </div>
          </div>

          <div className="rounded-xl border border-[#A78BFA]/25 bg-[#A78BFA]/10 p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-purple-200">
              <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" /> INTENDED WOW MOMENT
            </div>
            <p className="mt-1.5 text-sm font-medium text-white">{stage.wowMoment}</p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <TrendingUp className="h-4 w-4 text-[#60A5FA]" />
            <span>{stage.proposedMetric}</span>
          </div>

          {/* Stage Notes */}
          <div className="border-t border-white/[0.08] pt-4 space-y-3">
            <div className="text-xs font-mono uppercase text-slate-400">Stage Notes</div>
            {stage.notes.length > 0 && (
              <ul className="space-y-1.5 text-xs text-slate-300">
                {stage.notes.map((n, i) => (
                  <li key={i} className="rounded-lg bg-[#10121D]/60 px-3 py-2">
                    {n}
                  </li>
                ))}
              </ul>
            )}
            <div className="flex gap-2">
              <input
                type="text"
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add a sample note for this stage..."
                className="flex-1 rounded-xl border border-white/10 bg-[#10121D] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#A78BFA] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  addJourneyStageNote(project.id, stage.number, noteInput);
                  setNoteInput('');
                }}
                className="rounded-xl bg-[#A78BFA]/20 border border-[#A78BFA]/40 px-4 py-2 text-xs font-medium text-purple-100 hover:bg-[#A78BFA]/30 cursor-pointer"
              >
                Add Note
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
