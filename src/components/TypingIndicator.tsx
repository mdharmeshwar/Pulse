import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './Avatar';
import type { TypingUser } from '@/types';

interface Props {
  users: TypingUser[];
}

export default function TypingIndicator({ users }: Props) {
  if (users.length === 0) return null;

  const label =
    users.length === 1
      ? `${users[0].username} is typing`
      : users.length === 2
        ? `${users[0].username} and ${users[1].username} are typing`
        : `${users.length} members are typing`;

  return (
    <AnimatePresence>
      <motion.div
        key="typing"
        initial={{ opacity: 0, y: 8, height: 0 }}
        animate={{ opacity: 1, y: 0, height: 'auto' }}
        exit={{ opacity: 0, y: 8, height: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="px-4 py-2"
      >
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {users.slice(0, 3).map((u) => (
              <div key={u.id} className="ring-2 ring-ink-850 rounded-2xl">
                <Avatar name={u.username} color={u.avatarColor} size="sm" avatarPersonaId={u.avatarPersonaId} />
              </div>
            ))}
          </div>
          <span className="text-sm text-slate-400">{label}</span>
          <span className="flex items-center gap-1">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-brand-400"
                animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
              />
            ))}
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
