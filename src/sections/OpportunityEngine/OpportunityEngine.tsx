import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ArrowRight, Sparkles, Info } from 'lucide-react';
import { ENGINE_STEPS, SAMPLE_BRIEF } from '../../data/opportunities';

export function OpportunityEngine() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const currentStep = ENGINE_STEPS[activeIndex];
  const isLast = activeIndex === ENGINE_STEPS.length - 1;

  const handleNext = () => {
    if (!isLast) {
      setActiveIndex((prev) => prev + 1);
    }
  };

  const handleReset = () => {
    setActiveIndex(0);
  };

  return (
    <section id="opportunity-engine" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA]">
              02 · The Unasked Question Engine
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              From ordinary brief to{' '}
              <span className="text-gradient-signature">unexpected customer value.</span>
            </h2>
            <p className="mt-4 text-base text-slate-400">
              Step through how Signature IQ transforms a standard e-commerce request into a
              differentiated product experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={isLast ? handleReset : handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-5 py-2.5 text-sm font-semibold text-[#10121D] shadow-[0_0_24px_rgba(167,139,250,0.3)] transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            >
              {isLast ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  Replay discovery
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  {activeIndex === 0 ? 'Run discovery' : 'Next stage'}
                </>
              )}
            </button>

            {activeIndex > 0 && !isLast && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Sample Customer Brief Banner */}
        <div className="mt-10 rounded-xl border border-white/[0.08] bg-[#171A29]/80 p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Sample Customer Brief
            </span>
            <span className="text-xs text-slate-500">Click any stage below or use Run discovery</span>
          </div>
          <p className="mt-2 text-base font-medium text-slate-100 sm:text-lg">
            “{SAMPLE_BRIEF}”
          </p>
        </div>

        {/* Stepper Navigation */}
        <div
          className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-5"
          role="tablist"
          aria-label="Unasked Question Engine stages"
        >
          {ENGINE_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx < activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                  isActive
                    ? 'border-[#A78BFA]/60 bg-[#A78BFA]/15 shadow-[0_0_20px_rgba(167,139,250,0.15)]'
                    : isCompleted
                      ? 'border-[#60A5FA]/30 bg-[#171A29]/70 hover:border-[#60A5FA]/50'
                      : 'border-white/[0.06] bg-[#171A29]/40 hover:border-white/15'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`text-xs font-mono ${
                      isActive ? 'text-[#A78BFA]' : isCompleted ? 'text-[#60A5FA]' : 'text-slate-500'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  {idx < ENGINE_STEPS.length - 1 && (
                    <ArrowRight className="hidden h-3 w-3 text-slate-600 sm:block" />
                  )}
                </div>
                <span
                  className={`mt-1.5 text-sm font-medium ${
                    isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                  }`}
                >
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="glass-panel relative overflow-hidden rounded-2xl p-6 sm:p-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-1 text-xs font-mono tracking-wider text-purple-200">
                  <Sparkles className="h-3 w-3 text-[#A78BFA]" />
                  {currentStep.metaTag}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Actor: <strong className="text-slate-200">{currentStep.actor}</strong>
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">
                {currentStep.title}
              </h3>

              <p
                className={`mt-4 max-w-3xl leading-relaxed ${
                  currentStep.id === 'reveal'
                    ? 'font-serif text-2xl italic text-purple-100 sm:text-3xl'
                    : 'text-base text-slate-300 sm:text-lg'
                }`}
              >
                {currentStep.content}
              </p>

              {currentStep.highlights && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {currentStep.highlights.map((item) => (
                    <div
                      key={item.role}
                      className="rounded-xl border border-white/[0.07] bg-[#10121D]/70 p-4"
                    >
                      <div className="text-xs font-mono uppercase tracking-wider text-[#60A5FA]">
                        {item.role}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {item.perspective}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Required Simulation Disclaimer */}
        <div className="mt-5 flex items-center gap-2.5 text-xs text-slate-400">
          <Info className="h-4 w-4 shrink-0 text-[#60A5FA]" />
          <span>
            This is an illustrative simulation of the proposed AI-human workflow. It does not
            connect to a live AI model.
          </span>
        </div>
      </div>
    </section>
  );
}
