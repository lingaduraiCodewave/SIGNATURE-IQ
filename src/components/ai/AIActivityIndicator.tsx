import { History } from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

export function AIActivityIndicator() {
  const { state } = useWorkspace();
  const history = state.aiHistory ?? [];

  if (history.length === 0) return null;

  return (
    <div className="glass-panel-subtle rounded-2xl p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
          <History className="h-3.5 w-3.5 text-[#60A5FA]" />
          AI Simulation Activity ({history.length})
        </div>
        <span className="text-[11px] text-slate-500">Persisted in localStorage</span>
      </div>

      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
        {history.slice(0, 5).map((item) => (
          <div
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.06] bg-[#10121D]/60 px-3.5 py-2 text-xs"
          >
            <div>
              <span className="font-mono text-[#A78BFA]">{item.projectName}</span>
              <span className="mx-2 text-slate-600">·</span>
              <span className="text-slate-200">{item.summary}</span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">{item.createdAt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
