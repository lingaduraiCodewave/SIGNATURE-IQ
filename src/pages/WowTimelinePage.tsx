import { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { AIGenerateButton } from '../components/ai/AIGenerateButton';
import { generateWowMoments } from '../ai/intelligenceEngine';

export function WowTimelinePage() {
  const { state, markSignatureMomentDelivered, recordAIActivity } = useWorkspace();
  const [selectedProjectId, setSelectedProjectId] = useState('aurora');
  const [loading, setLoading] = useState(false);

  const project = state.projects.find((p) => p.id === selectedProjectId) ?? state.projects[0];

  const handleGenerate = () => {
    setLoading(true);
    setTimeout(() => {
      generateWowMoments(project.id);
      setLoading(false);
      recordAIActivity({
        type: 'wow_moments',
        projectId: project.id,
        projectName: project.name,
        summary: 'Refreshed WOW Timeline moments',
        generatedCount: 7,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 500);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Feature 05 · Customer WOW Timeline
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            7-Stage Memorable Experience Timeline
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Select project for WOW Timeline"
            value={project.id}
            onChange={(e) => setSelectedProjectId(e.target.value)}
            className="rounded-xl border border-white/15 bg-[#10121D] px-3.5 py-2 text-sm text-white"
          >
            {state.projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <AIGenerateButton label="Refresh WOW Moments" onClick={handleGenerate} loading={loading} />
        </div>
      </div>

      <div className="space-y-4">
        {project.journey.map((stage) => (
          <div
            key={stage.number}
            className={`glass-panel-subtle rounded-2xl p-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center ${
              stage.signatureDelivered ? 'border-[#A78BFA]/45 bg-[#A78BFA]/10' : ''
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-[#60A5FA]">{stage.number}</span>
                <span className="text-white font-semibold">{stage.title}</span>
                <span className="text-slate-400">· {stage.emotion}</span>
              </div>
              <p className="text-sm text-slate-200">{stage.wowMoment}</p>
              <div className="text-xs text-slate-400">Owner: {stage.humanOwner}</div>
            </div>

            <button
              type="button"
              onClick={() => markSignatureMomentDelivered(project.id, stage.number)}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold cursor-pointer ${
                stage.signatureDelivered
                  ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                  : 'bg-[#A78BFA]/20 text-purple-100 border border-[#A78BFA]/40 hover:bg-[#A78BFA]/30'
              }`}
            >
              {stage.signatureDelivered ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> Delivered
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" /> Mark Delivered
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
