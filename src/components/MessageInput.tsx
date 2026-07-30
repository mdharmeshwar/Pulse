import { useState, useRef, type FormEvent, type ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Smile, Paperclip, Zap, FileText, X, Image as ImageIcon } from 'lucide-react';
import type { FileAttachment } from '@/types';
import EmojiPicker from './EmojiPicker';

interface Props {
  onSend: (text: string, file?: FileAttachment) => void;
  onTyping: () => void;
  disabled: boolean;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MessageInput({ onSend, onTyping, disabled }: Props) {
  const [text, setText] = useState('');
  const [fileAttachment, setFileAttachment] = useState<FileAttachment | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [sending, setSending] = useState(false);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = async (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = text.trim();
    if ((!trimmed && !fileAttachment) || sending || disabled) return;

    setSending(true);
    try {
      onSend(trimmed, fileAttachment ?? undefined);
      setText('');
      setFileAttachment(null);
      requestAnimationFrame(() => inputRef.current?.focus());
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    onTyping();
  };

  const handleEmoji = (emoji: string) => {
    setText((prev) => prev + emoji);
    inputRef.current?.focus();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setFileAttachment({
        name: file.name,
        size: file.size,
        type: file.type,
        url: reader.result as string,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const canSubmit = (text.trim() || fileAttachment) && !sending && !disabled;

  return (
    <div className="relative px-4 pb-4 pt-2 sm:px-6">
      <form onSubmit={handleSend} className="relative">
        <EmojiPicker open={emojiOpen} onClose={() => setEmojiOpen(false)} onPick={handleEmoji} />

        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileChange}
          className="hidden"
        />

        <motion.div
          whileFocus={{ scale: 1.005 }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
              setFileAttachment({
                name: file.name,
                size: file.size,
                type: file.type,
                url: reader.result as string,
              });
            };
            reader.readAsDataURL(file);
          }}
          className="flex flex-col rounded-2xl glass p-2 transition-all focus-within:border-brand-400/40"
        >
          <AnimatePresence>
            {fileAttachment && (
              <motion.div
                initial={{ opacity: 0, y: -6, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -6, height: 0 }}
                className="mb-2 flex items-center gap-2 rounded-xl bg-ink-800/80 px-3 py-1.5 text-xs text-slate-200"
              >
                {fileAttachment.type.startsWith('image/') ? (
                  <ImageIcon className="h-4 w-4 text-brand-400" />
                ) : (
                  <FileText className="h-4 w-4 text-brand-400" />
                )}
                <span className="truncate max-w-[200px] font-medium">{fileAttachment.name}</span>
                <span className="text-slate-500">({formatFileSize(fileAttachment.size)})</span>
                <button
                  type="button"
                  onClick={() => setFileAttachment(null)}
                  className="ml-auto rounded p-0.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  aria-label="Remove attachment"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-end gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setEmojiOpen((v) => !v)}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                emojiOpen ? 'bg-brand-500/15 text-brand-400' : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
              }`}
              aria-label="Toggle emoji picker"
            >
              <Smile className="h-5 w-5" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => fileInputRef.current?.click()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-white/5 hover:text-slate-300"
              aria-label="Attach file"
            >
              <Paperclip className="h-5 w-5" />
            </motion.button>

            <textarea
              ref={inputRef}
              value={text}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={`Message ${disabled ? '…' : ''}`}
              rows={1}
              disabled={disabled}
              className="max-h-32 min-h-[40px] flex-1 resize-none bg-transparent px-2 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none disabled:opacity-50"
              style={{ height: 'auto' }}
              onInput={(e) => {
                const el = e.currentTarget;
                el.style.height = 'auto';
                el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
              }}
            />

            <motion.button
              type="submit"
              disabled={!canSubmit}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-blue-500 text-white shadow-lg transition-all hover:shadow-brand-500/40 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              aria-label="Send message"
            >
              {sending ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                  className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white"
                />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {canSubmit && !sending && (
                <motion.span
                  key="ping"
                  initial={{ scale: 1, opacity: 0.5 }}
                  animate={{ scale: 1.8, opacity: 0 }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute inset-0 rounded-xl bg-brand-400"
                />
              )}
            </motion.button>
          </div>
        </motion.div>

        <div className="mt-1.5 flex items-center justify-between px-2">
          <span className="text-[11px] text-slate-600">
            <kbd className="rounded bg-ink-700 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">Enter</kbd> to send ·{' '}
            <kbd className="rounded bg-ink-700 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">Shift+Enter</kbd> for new line
          </span>
          <div className="hidden items-center gap-1 text-[11px] text-slate-600 sm:flex">
            <Zap className="h-3 w-3 text-brand-400" />
            <span>Live</span>
          </div>
        </div>
      </form>
    </div>
  );
}
