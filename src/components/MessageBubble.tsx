import { motion } from 'framer-motion';
import { FileText, Download } from 'lucide-react';
import type { ChatMessage } from '@/types';
import Avatar from './Avatar';

interface Props {
  message: ChatMessage;
  isOwn: boolean;
  showAvatar: boolean;
}

function formatTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function MessageBubble({ message, isOwn, showAvatar }: Props) {
  const { file } = message;
  const isImage = file?.type.startsWith('image/');

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={`group flex gap-3 px-4 sm:px-6 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`shrink-0 ${showAvatar ? '' : 'invisible'}`}>
        <Avatar
          name={message.username}
          color={message.avatarColor}
          size="sm"
          avatarPersonaId={message.avatarPersonaId}
        />
      </div>

      <div className={`flex max-w-[75%] flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
        <div className={`mb-1 flex items-center gap-2 ${isOwn ? 'flex-row-reverse' : ''}`}>
          <span className="text-sm font-semibold" style={{ color: message.avatarColor }}>
            {isOwn ? 'You' : message.username}
          </span>
          <span className="text-[10px] text-slate-600">{formatTime(message.created_at)}</span>
        </div>

        {file && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`mb-1.5 overflow-hidden rounded-2xl ${isOwn ? 'rounded-tr-sm' : 'rounded-tl-sm'}`}
          >
            {isImage ? (
              <a href={file.url} download={file.name} target="_blank" rel="noreferrer">
                <img
                  src={file.url}
                  alt={file.name}
                  className="max-h-64 max-w-[280px] cursor-pointer rounded-2xl object-cover transition-opacity hover:opacity-90"
                />
              </a>
            ) : (
              <a
                href={file.url}
                download={file.name}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all ${
                  isOwn
                    ? 'bg-brand-600/60 hover:bg-brand-600/80'
                    : 'bg-ink-700/60 hover:bg-ink-700/80'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500/20">
                  <FileText className="h-5 w-5 text-brand-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-100">{file.name}</p>
                  <p className="text-xs text-slate-400">{formatFileSize(file.size)}</p>
                </div>
                <Download className="h-4 w-4 shrink-0 text-slate-400" />
              </a>
            )}
          </motion.div>
        )}

        {message.message && (
          <div
            className={`relative rounded-2xl px-4 py-2.5 text-sm leading-relaxed transition-all ${
              isOwn
                ? 'rounded-tr-sm bg-gradient-to-br from-brand-500 to-blue-500 text-white'
                : 'rounded-tl-sm bg-ink-700/60 text-slate-100'
            }`}
          >
            <p className="whitespace-pre-wrap break-words">{message.message}</p>
            {isOwn && (
              <div className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-brand-300 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
