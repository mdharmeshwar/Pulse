import { motion } from 'framer-motion';
import { MessagesSquare } from 'lucide-react';

interface Props {
  roomName: string;
}

export default function EmptyState({ roomName }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex h-full flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative mb-6"
      >
        <div className="absolute inset-0 rounded-3xl bg-brand-500/20 blur-2xl" />
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl glass-strong glow-brand">
          <MessagesSquare className="h-12 w-12 text-brand-400" />
        </div>
      </motion.div>

      <motion.h3
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="font-display text-xl font-semibold text-slate-100"
      >
        No messages yet in #{roomName}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-2 max-w-sm text-sm text-slate-400"
      >
        Be the first to spark the conversation. Your message will appear here instantly for everyone in this room.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.35 }}
        className="mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-brand-400 to-blue-500"
      />
    </motion.div>
  );
}
