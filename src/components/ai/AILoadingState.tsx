import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const STAGES = [
  'Understanding project context...',
  'Exploring hidden customer needs...',
  'Evaluating possibilities...',
  'Preparing recommendations...',
];

export function AILoadingState({ label = 'AI Simulation' }: { label?: string }) {
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStageIdx((prev) => (prev + 1) % STAGES.length);
    }, 260);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel rounded-2xl border-[#A78BFA]/30 p-5"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#A78BFA]/15 text-[#A78BFA]">
          <Sparkles className="h-4 w-4 animate-pulse" />
        </div>
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
            {label} · Demo Intelligence
          </div>
          <div className="mt-0.5 text-sm font-medium text-white">{STAGES[stageIdx]}</div>
        </div>
      </div>
    </motion.div>
  );
}
