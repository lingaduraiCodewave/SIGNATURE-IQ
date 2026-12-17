import { useState } from 'react';
import { Award, Plus, Sparkles } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import type { ContributionType, SpecialistRole } from '../types/signature';
import { AIGenerateButton } from '../components/ai/AIGenerateButton';
import { AILoadingState } from '../components/ai/AILoadingState';
import { generateHumanPerspectives } from '../ai/intelligenceEngine';
import type { GeneratedHumanPerspective } from '../types/ai';

const ROLES: SpecialistRole[] = [
  'Product thinker',
  'Designer',
  'Frontend engineer',
  'Backend engineer',
  'QA specialist',
];

const TYPES: ContributionType[] = [
  'Creative insight',
  'Engineering innovation',
  'Customer empathy',
  'Risk prevention',
  'Experience improvement',
];

export function ContributionsPage() {
  const { state, addContribution, toggleContributionRecognized, recordAIActivity } = useWorkspace();

  const [projectId, setProjectId] = useState('aurora');
  const [role, setRole] = useState<SpecialistRole>('Frontend engineer');
  const [type, setType] = useState<ContributionType>('Engineering innovation');
  const [title, setTitle] = useState('');
  const [thinkingBehindIt, setThinkingBehindIt] = useState('');
  const [signatureMoment, setSignatureMoment] = useState('04 Craft Reveal');
  const [perspLoading, setPerspLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<GeneratedHumanPerspective[]>([]);

  const handleSuggestPerspectives = () => {
    setPerspLoading(true);
    setTimeout(() => {
      const items = generateHumanPerspectives(projectId);
      setSuggestions(items);
      setPerspLoading(false);
      const proj = state.projects.find((p) => p.id === projectId);
      recordAIActivity({
        type: 'human_perspectives',
        projectId,
        projectName: proj?.name ?? projectId,
        summary: `Suggested ${items.length} human perspectives`,
        generatedCount: items.length,
        acceptedCount: 0,
        rejectedCount: 0,
      });
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !thinkingBehindIt.trim()) return;
    addContribution({
      projectId,
      role,
      type,
      title: title.trim(),
      thinkingBehindIt: thinkingBehindIt.trim(),
      signatureMoment,
      recognized: false,
    });
    setTitle('');
    setThinkingBehindIt('');
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="glass-panel flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            Human Contributions
          </span>
          <h2 className="mt-1 text-2xl font-semibold text-white">
            Don’t just track tasks. Recognize the thinking behind them.
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Role-based sample identities capturing creative insights, empathy, and engineering
            craft.
          </p>
        </div>
        <AIGenerateButton
          label="Suggest Human Perspectives"
          onClick={handleSuggestPerspectives}
          loading={perspLoading}
        />
      </div>

      {perspLoading && <AILoadingState label="Human Perspective Suggestions" />}

      {!perspLoading && suggestions.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {suggestions.map((s) => (
            <div key={s.id} className="glass-panel-subtle rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#A78BFA]">{s.role}</span>
                <span className="text-slate-400">{s.type}</span>
              </div>
              <div className="text-sm font-semibold text-white">{s.title}</div>
              <p className="text-xs text-slate-300">{s.whatHumanThinkingAdds}</p>
              <button
                type="button"
                onClick={() => {
                  addContribution({
                    projectId,
                    role: s.role,
                    type: s.type,
                    title: s.title,
                    thinkingBehindIt: s.whatHumanThinkingAdds,
                    signatureMoment: s.suggestedMoment,
                    recognized: true,
                  });
                  setSuggestions((prev) => prev.filter((item) => item.id !== s.id));
                }}
                className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#A78BFA]/20 border border-[#A78BFA]/40 px-3 py-1 text-xs font-medium text-purple-100 hover:bg-[#A78BFA]/30 cursor-pointer"
              >
                <Plus className="h-3 w-3" /> Convert to Contribution
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Add Contribution Form */}
        <form
          onSubmit={handleSubmit}
          className="glass-panel-subtle rounded-2xl p-6 space-y-4 lg:col-span-5"
        >
          <h3 className="flex items-center gap-2 text-base font-semibold text-white">
            <Plus className="h-4 w-4 text-[#A78BFA]" />
            Log a Sample Contribution
          </h3>

          <div className="space-y-3">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Project</label>
              <select
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#10121D] px-3 py-2 text-sm text-white"
              >
                {state.projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as SpecialistRole)}
                  className="w-full rounded-xl border border-white/10 bg-[#10121D] px-3 py-2 text-sm text-white"
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as ContributionType)}
                  className="w-full rounded-xl border border-white/10 bg-[#10121D] px-3 py-2 text-sm text-white"
                >
                  {TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Signature Moment</label>
              <input
                type="text"
                value={signatureMoment}
                onChange={(e) => setSignatureMoment(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#10121D] px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">Contribution Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Sub-180ms explainable recommendation engine"
                className="w-full rounded-xl border border-white/10 bg-[#10121D] px-3 py-2 text-sm text-white placeholder:text-slate-500"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-400 mb-1">The Thinking Behind It</label>
              <textarea
                required
                rows={3}
                value={thinkingBehindIt}
                onChange={(e) => setThinkingBehindIt(e.target.value)}
                placeholder="Why did this human insight matter?"
                className="w-full rounded-xl border border-white/10 bg-[#10121D] px-3 py-2 text-sm text-white placeholder:text-slate-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] py-2.5 text-sm font-semibold text-[#10121D] cursor-pointer"
          >
            Add Human Contribution
          </button>
        </form>

        {/* Contributions List */}
        <div className="space-y-4 lg:col-span-7">
          {state.contributions.map((c) => {
            const proj = state.projects.find((p) => p.id === c.projectId);
            return (
              <div key={c.id} className="glass-panel rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-2.5 py-0.5 text-xs font-mono text-purple-200">
                      {c.role}
                    </span>
                    <span className="text-xs text-slate-400">{c.type}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleContributionRecognized(c.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium cursor-pointer ${
                      c.recognized
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                        : 'border border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    <Award className="h-3.5 w-3.5" />
                    {c.recognized ? 'Recognized' : 'Recognize'}
                  </button>
                </div>

                <h4 className="text-base font-semibold text-white">{c.title}</h4>
                <p className="text-sm text-slate-300">{c.thinkingBehindIt}</p>

                <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs text-slate-400">
                  <span>Project: {proj?.name ?? c.projectId}</span>
                  <span className="inline-flex items-center gap-1 text-[#60A5FA]">
                    <Sparkles className="h-3 w-3" /> {c.signatureMoment}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
