import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';

const EMOJIS = [
  '😀', '😄', '😁', '😆', '😅', '😂', '🤣', '😊',
  '😇', '🙂', '😉', '😍', '🥰', '😎', '🤩', '🥳',
  '🤔', '🤨', '😐', '😶', '🙄', '😏', '😴', '🤤',
  '😭', '😢', '😡', '🤬', '🥺', '😱', '😨', '😰',
  '👍', '👎', '👏', '🙌', '🤝', '🙏', '💪', '🫶',
  '❤️', '🧡', '💛', '💚', '💙', '💜', '🔥', '✨',
  '🎉', '🎊', '🚀', '💡', '⚡', '🌟', '💎', '🎯',
  '✅', '❌', '⚠️', '📢', '💬', '📨', '🔔', '🎧',
];

interface Props {
  open: boolean;
  onClose: () => void;
  onPick: (emoji: string) => void;
}

export default function EmojiPicker({ open, onClose, onPick }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 400, damping: 28 }}
          className="absolute bottom-full left-0 mb-3 w-72 rounded-2xl glass-strong p-3 shadow-2xl"
        >
          <p className="mb-2 px-1 text-xs font-medium uppercase tracking-wider text-slate-500">Emoji</p>
          <div className="grid grid-cols-8 gap-1 max-h-52 overflow-y-auto scrollbar-thin">
            {EMOJIS.map((emoji, i) => (
              <motion.button
                key={emoji}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.008 }}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onPick(emoji)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-lg transition-colors hover:bg-white/5"
                type="button"
              >
                {emoji}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
