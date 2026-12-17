import { motion } from 'framer-motion';
import { CheckCircle2, MinusCircle } from 'lucide-react';

export function CentralInsight() {
  return (
    <section id="the-idea" className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#A78BFA]">
            01 · The Central Insight
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ordinary companies deliver requested features.{' '}
            <span className="text-slate-400">
              Exceptional teams discover unexpected opportunities.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-400">
            When every competitor has access to the same AI coding assistants and UI kits, speed
            alone is no longer a moat. What remains impossible to copy is the depth of human
            inquiry applied before a single line of code is written.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            className="glass-panel-subtle rounded-2xl p-7 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Before · Conventional Delivery
              </span>
              <MinusCircle className="h-4 w-4 text-slate-500" />
            </div>
            <h3 className="mt-4 text-xl font-medium text-slate-200">
              “Tell us what you want, and we’ll build it.”
            </h3>
            <ul className="mt-6 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600" />
                <span>Treats the initial client brief as a fixed specification.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600" />
                <span>Uses AI primarily to generate boilerplate and ship faster.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600" />
                <span>Delivers functional software that looks and feels replaceable.</span>
              </li>
            </ul>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-panel relative overflow-hidden rounded-2xl border-[#A78BFA]/30 p-7 sm:p-8"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#A78BFA]/10 blur-2xl" />
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                After · Signature IQ
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#60A5FA]" />
            </div>
            <h3 className="mt-4 text-xl font-medium text-white">
              “Let’s uncover what your customers never thought to ask.”
            </h3>
            <ul className="mt-6 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]" />
                <span>Interrogates the brief to expose hidden friction and unstated needs.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" />
                <span>Uses AI to synthesize patterns—freeing humans to imagine and challenge.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E9D5FF]" />
                <span>Creates signature moments that earn trust, advocacy, and repeat business.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
