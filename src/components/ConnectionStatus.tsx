import { motion, AnimatePresence } from 'framer-motion';
import type { ConnectionStatus as Status } from '@/types';

interface Props {
  status: Status;
}

const CONFIG: Record<Status, { label: string; dot: string; ring: string; pulse: boolean }> = {
  connected: { label: 'Connected', dot: 'bg-emerald-400', ring: 'shadow-[0_0_8px_rgba(52,211,153,0.6)]', pulse: false },
  connecting: { label: 'Connecting', dot: 'bg-amber-400', ring: 'shadow-[0_0_8px_rgba(251,191,36,0.6)]', pulse: true },
  disconnected: { label: 'Disconnected', dot: 'bg-rose-400', ring: 'shadow-[0_0_8px_rgba(251,113,133,0.6)]', pulse: false },
};

export default function ConnectionStatus({ status }: Props) {
  const cfg = CONFIG[status];

  return (
    <div className="flex items-center gap-2 rounded-full bg-ink-800/60 px-3 py-1.5">
      <span className="relative flex h-2 w-2">
        {cfg.pulse && <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${cfg.dot} opacity-75`} />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${cfg.dot} ${cfg.ring}`} />
      </span>
      <AnimatePresence mode="wait">
        <motion.span
          key={status}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="text-xs font-medium text-slate-300"
        >
          {cfg.label}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
