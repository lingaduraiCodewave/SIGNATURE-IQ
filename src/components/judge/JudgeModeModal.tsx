import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Users,
  CheckCircle2,
  FileText,
  Award,
  AlertCircle,
} from 'lucide-react';
import { FingerprintVisual } from '../visualizations/FingerprintVisual';

interface JudgeModeModalProps {
  open: boolean;
  onClose: () => void;
}

const TOUR_STEPS = [
  {
    num: 1,
    title: 'THE PROBLEM',
    headline: 'Customers know what they want—rarely what they haven’t imagined.',
    body: 'Most teams treat the initial brief as a fixed checklist. When everyone uses AI to build faster, delivering only what was asked makes you replaceable.',
  },
  {
    num: 2,
    title: 'AI DISCOVERY',
    headline: 'SIGNATURE IQ surfaces hidden needs and unasked questions.',
    body: 'Our simulated intelligence scans requirements like “We need a faster checkout” to expose deeper friction—such as late delivery cost surprises and return anxiety.',
  },
  {
    num: 3,
    title: 'HUMAN INTELLIGENCE',
    headline: 'Four specialists challenge AI suggestions before code is written.',
    body: 'Product thinkers, designers, engineers, and testers interrogate assumptions from distinct angles—turning raw AI output into original product strategy.',
  },
  {
    num: 4,
    title: 'OPPORTUNITY SELECTION',
    headline: 'The team prioritizes the highest-impact signature opportunity.',
    body: 'Opportunities are evaluated transparently across customer value, business impact, originality, feasibility, and risk—so teams commit to what truly matters.',
  },
  {
    num: 5,
    title: 'CUSTOMER WOW',
    headline: 'Deliver a polished proposal revealing unexpected possibilities.',
    body: 'Instead of a generic status update, clients receive a Customer Opportunity Reveal showing what they asked for alongside what we discovered.',
  },
  {
    num: 6,
    title: 'HUMAN SIGNATURE',
    headline: 'Capture contributions, decisions, and memorable outcomes.',
    body: 'Every accepted opportunity, delivered WOW moment, and human insight is preserved in the project’s Signature Passport—making brilliance repeatable.',
  },
];

export function JudgeModeModal({ open, onClose }: JudgeModeModalProps) {
  const [step, setStep] = useState(0);
  const [selectedOpp, setSelectedOpp] = useState(0);

  if (!open) return null;

  const current = TOUR_STEPS[step];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D16]/95 p-4 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="90-Second Judge Tour"
    >
      <div className="glass-panel relative flex w-full max-w-4xl flex-col rounded-3xl border-[#A78BFA]/30 p-6 sm:p-10">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-3 py-1 text-xs font-mono text-purple-200">
              90-SECOND JUDGE TOUR · {current.num} / {TOUR_STEPS.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" /> Exit Tour
          </button>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] transition-all duration-300"
            style={{ width: `${((step + 1) / TOUR_STEPS.length) * 100}%` }}
          />
        </div>

        {/* Step Content */}
        <div className="my-8 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA]">
                  0{current.num} · {current.title}
                </div>
                <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                  {current.headline}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                  {current.body}
                </p>
              </div>

              {/* Step-Specific Interactive Visual */}
              {step === 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-4">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <AlertCircle className="h-3.5 w-3.5" /> TRADITIONAL BRIEF
                    </div>
                    <p className="mt-2 text-sm text-slate-200">
                      “We need a faster checkout experience.”
                    </p>
                  </div>
                  <div className="rounded-xl border border-[#A78BFA]/30 bg-[#A78BFA]/10 p-4">
                    <div className="text-xs font-mono text-[#A78BFA]">THE HIDDEN REALITY</div>
                    <p className="mt-2 text-sm text-white">
                      Buyers aren’t leaving because of form speed—they’re leaving because of
                      surprise shipping fees and return anxiety.
                    </p>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="rounded-xl border border-[#60A5FA]/30 bg-[#60A5FA]/10 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-blue-200">
                    <Sparkles className="h-4 w-4" /> AI SIMULATION · PROJECT AURORA
                  </div>
                  <div className="text-sm font-medium text-white">
                    Discovered: Transparent Checkout Reassurance Strip & 3-Option Decision Assistant
                  </div>
                  <p className="text-xs text-slate-300">
                    Simulated intelligence surfaces unstated friction before a single sprint begins.
                  </p>
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-3 sm:grid-cols-4">
                  {[
                    { role: 'Product thinker', note: 'Questions why users abandon' },
                    { role: 'Designer', note: 'Reveals delivery costs early' },
                    { role: 'Engineer', note: 'Simplifies payment latency' },
                    { role: 'Tester', note: 'Guards payment-failure states' },
                  ].map((r) => (
                    <div
                      key={r.role}
                      className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-3.5"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-mono text-[#A78BFA]">
                        <Users className="h-3.5 w-3.5" /> {r.role}
                      </div>
                      <p className="mt-1.5 text-xs text-slate-200">{r.note}</p>
                    </div>
                  ))}
                </div>
              )}

              {step === 3 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { title: 'Confidence-First 3-Option Assistant', score: '83/100 · Quick Win' },
                    { title: 'Transparent Checkout Reassurance Strip', score: '81/100 · Quick Win' },
                  ].map((o, idx) => (
                    <button
                      key={o.title}
                      type="button"
                      onClick={() => setSelectedOpp(idx)}
                      className={`rounded-xl border p-4 text-left cursor-pointer ${
                        selectedOpp === idx
                          ? 'border-[#A78BFA] bg-[#A78BFA]/15'
                          : 'border-white/[0.08] bg-[#10121D]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold text-white">{o.title}</span>
                        <CheckCircle2
                          className={`h-4 w-4 ${
                            selectedOpp === idx ? 'text-[#A78BFA]' : 'text-slate-600'
                          }`}
                        />
                      </div>
                      <div className="mt-1 text-xs font-mono text-[#60A5FA]">{o.score}</div>
                    </button>
                  ))}
                </div>
              )}

              {step === 4 && (
                <div className="rounded-xl border border-white/[0.08] bg-[#10121D]/70 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#A78BFA]">
                    <FileText className="h-4 w-4" /> CUSTOMER OPPORTUNITY REVEAL
                  </div>
                  <p className="text-sm text-white">
                    “You asked for a faster checkout. We discovered that upfront delivery & return
                    clarity removes the hesitation causing 60% of drop-offs.”
                  </p>
                </div>
              )}

              {step === 5 && (
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <FingerprintVisual compact />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#A78BFA]">
                      <Award className="h-4 w-4" /> PROJECT AURORA · SIGNATURE PASSPORT
                    </div>
                    <p className="text-sm text-slate-200">
                      Every accepted opportunity, human perspective, and delivered WOW moment is
                      preserved—turning individual brilliance into repeatable organizational
                      intelligence.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer Controls */}
        <div className="flex items-center justify-between border-t border-white/[0.08] pt-4">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 disabled:opacity-40 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Previous
          </button>

          {step < TOUR_STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-5 py-2 text-xs font-semibold text-[#10121D] cursor-pointer"
            >
              Next <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-5 py-2 text-xs font-semibold text-[#10121D] cursor-pointer"
            >
              Finish Tour
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
