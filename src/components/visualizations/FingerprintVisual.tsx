import { motion } from 'framer-motion';

interface FingerprintVisualProps {
  compact?: boolean;
}

export function FingerprintVisual({ compact = false }: FingerprintVisualProps) {
  const sizeClass = compact ? 'w-36 h-36' : 'w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96';

  return (
    <div className={`relative flex items-center justify-center ${sizeClass}`} aria-hidden="true">
      {/* Ambient radial glow */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#A78BFA]/20 via-[#60A5FA]/15 to-transparent blur-2xl" />

      <motion.svg
        viewBox="0 0 240 240"
        fill="none"
        className="relative h-full w-full drop-shadow-[0_0_24px_rgba(167,139,250,0.22)]"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <defs>
          <linearGradient id="fp-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#A78BFA" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="fp-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Outer subtle orbital ring */}
        <motion.circle
          cx="120"
          cy="120"
          r="108"
          stroke="url(#fp-grad-2)"
          strokeWidth="0.75"
          strokeDasharray="4 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '120px 120px' }}
        />

        {/* Concentric fingerprint ridges */}
        {[
          'M120 34 C72 34 42 70 42 120 C42 162 66 196 102 206',
          'M138 37 C174 47 198 80 198 120 C198 156 178 188 148 202',
          'M120 48 C80 48 54 78 54 120 C54 154 74 184 106 194',
          'M134 51 C164 60 186 86 186 120 C186 150 168 178 140 190',
          'M120 62 C88 62 66 86 66 120 C66 148 84 172 110 180',
          'M132 65 C154 74 174 94 174 120 C174 146 158 168 134 178',
          'M120 76 C96 76 78 95 78 120 C78 142 92 160 112 168',
          'M128 79 C146 86 162 101 162 120 C162 140 148 158 128 165',
          'M120 90 C104 90 90 103 90 120 C90 135 100 148 114 154',
          'M124 92 C138 96 150 107 150 120 C150 134 140 146 124 152',
          'M120 104 C111 104 103 111 103 120 C103 129 110 137 119 139',
          'M122 105 C130 107 137 113 137 120 C137 128 131 135 123 138',
        ].map((d, idx) => (
          <motion.path
            key={idx}
            d={d}
            stroke="url(#fp-grad-1)"
            strokeWidth={idx % 2 === 0 ? '1.8' : '1.4'}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: idx > 7 ? 0.95 : 0.72 }}
            transition={{
              duration: 1.4,
              delay: idx * 0.06,
              ease: 'easeInOut',
            }}
          />
        ))}

        {/* Core human signature node */}
        <motion.circle
          cx="120"
          cy="120"
          r="5"
          fill="#E9D5FF"
          animate={{ scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 120px' }}
        />
      </motion.svg>
    </div>
  );
}
