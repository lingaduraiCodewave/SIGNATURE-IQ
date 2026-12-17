import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { FingerprintVisual } from '../../components/visualizations/FingerprintVisual';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3.5 py-1 text-xs font-medium tracking-wider text-purple-200 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
              Proposed Innovation Concept · Codewave Technologies
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              Make yourself{' '}
              <span className="font-serif italic font-normal text-gradient-signature">
                impossible to copy.
              </span>
            </h1>

            <p className="mt-5 text-xl font-medium text-slate-200 sm:text-2xl">
              Discover what customers never thought to ask.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              An AI-assisted, human-led approach to transforming ordinary project journeys into
              unforgettable customer experiences.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#opportunity-engine"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] px-6 py-3 text-sm font-semibold text-[#10121D] shadow-[0_0_28px_rgba(167,139,250,0.35)] transition-transform hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Experience the engine
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#journey"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/[0.07] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
              >
                <Compass className="h-4 w-4 text-[#60A5FA]" />
                Explore the journey
              </a>
            </div>

            <p className="mt-8 text-xs font-mono tracking-wide text-slate-500">
              CORE PHILOSOPHY: AI makes us faster. Human thinking makes us unforgettable.
            </p>
          </motion.div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <FingerprintVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
