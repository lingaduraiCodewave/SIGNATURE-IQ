import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  Compass,
  Users,
  Award,
  TrendingUp,
  Menu,
  X,
  RotateCcw,
  GitBranch,
  Grid,
  Presentation,
  HelpCircle,
  Swords,
  PlayCircle,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';

const NAV_ITEMS = [
  { label: 'Overview', to: '/', icon: LayoutDashboard },
  { label: 'Signature Experience', to: '/signature-experience', icon: PlayCircle },
  { label: 'Projects', to: '/projects', icon: FolderKanban },
  { label: 'Opportunity Engine', to: '/opportunity-engine', icon: Sparkles },
  { label: 'Human vs AI', to: '/human-vs-ai', icon: Swords },
  { label: 'Unasked Questions', to: '/unasked-questions', icon: HelpCircle },
  { label: 'Reveal Studio', to: '/reveal-studio', icon: Presentation },
  { label: 'Customer Journey', to: '/customer-journey', icon: Compass },
  { label: 'WOW Timeline', to: '/wow-timeline', icon: Sparkles },
  { label: 'Prioritization Matrix', to: '/prioritization-matrix', icon: Grid },
  { label: 'Human Contributions', to: '/contributions', icon: Users },
  { label: 'Signature Graph', to: '/signature-graph', icon: GitBranch },
  { label: 'Signature Passport', to: '/passport', icon: Award },
  { label: 'Business Impact', to: '/business-impact', icon: TrendingUp },
];

function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'Overview';
  if (pathname.startsWith('/projects/')) return 'Project Workspace';
  if (pathname === '/projects') return 'Projects';
  if (pathname === '/opportunity-engine') return 'Opportunity Engine';
  if (pathname === '/customer-journey') return 'Customer Journey';
  if (pathname === '/contributions') return 'Human Contributions';
  if (pathname === '/passport') return 'Signature Passport';
  if (pathname === '/business-impact') return 'Business Impact';
  return 'SIGNATURE IQ';
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { resetDemoData } = useWorkspace();
  const pageTitle = getPageTitle(location.pathname);

  return (
    <div className="flex min-h-screen bg-[#10121D] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/[0.07] bg-[#131624] lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-white/[0.07] px-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A78BFA]/40 bg-[#A78BFA]/15 text-[#A78BFA]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <div className="text-sm font-semibold tracking-[0.16em] text-white">SIGNATURE IQ</div>
            <div className="text-[10px] font-mono text-slate-400">Codewave Innovation Concept</div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'border border-[#A78BFA]/40 bg-[#A78BFA]/15 text-white shadow-[0_0_18px_rgba(167,139,250,0.12)]'
                      : 'border border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-white/[0.07] p-4">
          <p className="text-[11px] leading-relaxed text-slate-400">
            “AI makes us faster. Human thinking makes us unforgettable.”
          </p>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 flex-col border-r border-white/[0.08] bg-[#131624]">
            <div className="flex h-16 items-center justify-between border-b border-white/[0.07] px-5">
              <span className="text-sm font-semibold tracking-[0.16em] text-white">SIGNATURE IQ</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-3">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                        isActive
                          ? 'border border-[#A78BFA]/40 bg-[#A78BFA]/15 text-white'
                          : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#A78BFA]" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.07] bg-[#10121D]/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-base font-semibold text-white sm:text-lg">{pageTitle}</h1>
            <span className="hidden rounded-full border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-2.5 py-0.5 text-[11px] font-mono text-blue-200 sm:inline-flex">
              Illustrative Prototype
            </span>
          </div>

          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white cursor-pointer"
            title="Reset all sample data to initial state"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#A78BFA]" />
            <span>Reset Demo Data</span>
          </button>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
