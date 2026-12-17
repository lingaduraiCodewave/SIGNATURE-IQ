import { motion } from 'framer-motion';
import { DISAGREEMENT_PERSPECTIVES } from '../../data/opportunities';
import { GitMerge } from 'lucide-react';

export function BeautifulDisagreement() {
  return (
    <section className="border-b border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#60A5FA]">
            04 · Beautiful Disagreement
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Four disciplines challenge one assumption.
          </h2>
          <p className="mt-4 text-base text-slate-400">
            Instead of polite consensus, Signature IQ structures constructive friction around the
            same customer assumption: <span className="text-slate-200">“Add more filters.”</span>
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DISAGREEMENT_PERSPECTIVES.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className={`glass-panel-subtle relative flex flex-col justify-between rounded-2xl bg-gradient-to-b ${item.accent} p-6`}
            >
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                  {item.role}
                </span>
                <p className="mt-1 text-xs text-slate-400">{item.stance}</p>
                <p className="mt-4 text-sm leading-relaxed text-slate-200">{item.challenge}</p>
              </div>

              <div className="mt-6 border-t border-white/[0.08] pt-4">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#60A5FA]">
                  Breakthrough
                </span>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.breakthrough}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-xl border border-[#A78BFA]/25 bg-[#171A29]/80 px-5 py-4 text-sm text-slate-200">
          <GitMerge className="h-5 w-5 shrink-0 text-[#A78BFA]" />
          <span>
            <strong className="text-white">Converged Outcome:</strong> A guided 3-option decision
            assistant with transparent trade-offs and sub-180ms deterministic matching.
          </span>
        </div>
      </div>
    </section>
  );
}
