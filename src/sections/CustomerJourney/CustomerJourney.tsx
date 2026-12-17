import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { JOURNEY_STAGES } from '../../data/journey';
import { UserCheck, Cpu, FileText, Sparkles, TrendingUp, Zap, Heart } from 'lucide-react';

export function CustomerJourney() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const stage = JOURNEY_STAGES[selectedIdx];

  return (
    <section id="journey" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
            03 · The Seven-Stage Customer Journey
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Every touchpoint engineered for{' '}
            <span className="text-gradient-signature">memorable clarity.</span>
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Select a stage to inspect its operational trigger, human owner, AI contribution,
            tangible artifact, and proposed business KPI.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Stage Selector List */}
          <div
            className="flex flex-row gap-2 overflow-x-auto pb-2 lg:col-span-4 lg:flex-col lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label="Seven-stage customer journey"
          >
            {JOURNEY_STAGES.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.number}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className={`flex shrink-0 items-center gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                    active
                      ? 'border-[#A78BFA]/60 bg-[#A78BFA]/15 text-white shadow-[0_0_20px_rgba(167,139,250,0.12)]'
                      : 'border-white/[0.06] bg-[#171A29]/45 text-slate-400 hover:border-white/15 hover:text-slate-200'
                  }`}
                >
                  <span
                    className={`font-mono text-xs ${
                      active ? 'text-[#A78BFA]' : 'text-slate-500'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="text-sm font-medium whitespace-nowrap lg:whitespace-normal">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Stage Detail View */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="glass-panel rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-5">
                  <div>
                    <span className="text-xs font-mono text-[#A78BFA]">
                      STAGE {stage.number}
                    </span>
                    <h3 className="mt-1 text-2xl font-semibold text-white">{stage.title}</h3>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-3.5 py-1 text-xs font-medium text-blue-200">
                    <Heart className="h-3.5 w-3.5 text-[#60A5FA]" />
                    {stage.emotion}
                  </div>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                      <Zap className="h-3.5 w-3.5 text-[#A78BFA]" />
                      Trigger
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">{stage.trigger}</p>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                      <UserCheck className="h-3.5 w-3.5 text-[#60A5FA]" />
                      Human Owner
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {stage.humanOwner}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                      <Cpu className="h-3.5 w-3.5 text-[#A78BFA]" />
                      AI Contribution
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">
                      {stage.aiContribution}
                    </p>
                  </div>

                  <div className="rounded-xl border border-white/[0.06] bg-[#10121D]/60 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
                      <FileText className="h-3.5 w-3.5 text-[#60A5FA]" />
                      Customer-Facing Artifact
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200">{stage.artifact}</p>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-[#A78BFA]/25 bg-gradient-to-r from-[#A78BFA]/10 to-[#60A5FA]/10 p-5">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-purple-200">
                    <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" />
                    Intended WOW Moment
                  </div>
                  <p className="mt-2 text-base font-medium text-white">{stage.wowMoment}</p>
                </div>

                <div className="mt-4 flex items-center gap-2.5 text-xs font-mono text-slate-400">
                  <TrendingUp className="h-4 w-4 text-[#60A5FA]" />
                  <span>{stage.proposedKpi}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
