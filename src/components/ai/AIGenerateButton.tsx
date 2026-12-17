import { Sparkles } from 'lucide-react';

interface AIGenerateButtonProps {
  label: string;
  onClick: () => void;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
}

export function AIGenerateButton({
  label,
  onClick,
  loading = false,
  variant = 'primary',
}: AIGenerateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
        variant === 'primary'
          ? 'bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] text-[#10121D] hover:scale-[1.02]'
          : 'border border-[#A78BFA]/40 bg-[#A78BFA]/15 text-purple-100 hover:bg-[#A78BFA]/25'
      }`}
    >
      <Sparkles className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
      <span>{loading ? 'Simulating AI...' : label}</span>
    </button>
  );
}
