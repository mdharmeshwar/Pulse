import { motion } from 'framer-motion';
import { Hash, Users, Menu, AtSign } from 'lucide-react';
import type { Room } from '@/types';
import ConnectionStatus from './ConnectionStatus';
import type { ConnectionStatus as Status } from '@/types';

interface Props {
  room: Room;
  memberCount: number;
  onlineCount: number;
  status: Status;
  onOpenSidebar: () => void;
}

export default function ChatHeader({ room, memberCount, onlineCount, status, onOpenSidebar }: Props) {
  return (
    <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3.5 sm:px-6">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenSidebar}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5 lg:hidden"
        aria-label="Open channels"
      >
        <Menu className="h-5 w-5" />
      </motion.button>

      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500/20 to-blue-500/20">
          <Hash className="h-5 w-5 text-brand-400" />
        </div>
        <div className="min-w-0">
          <h2 className="truncate font-display text-base font-semibold text-white">{room.name}</h2>
          <p className="truncate text-xs text-slate-500">{room.description}</p>
        </div>
      </div>

      <div className="hidden items-center gap-2 rounded-full bg-ink-800/60 px-3 py-1.5 sm:flex">
        <Users className="h-3.5 w-3.5 text-slate-500" />
        <span className="text-xs font-medium text-slate-300">{memberCount}</span>
        <span className="text-xs text-slate-600">members</span>
      </div>

      <div className="hidden items-center gap-2 rounded-full bg-ink-800/60 px-3 py-1.5 sm:flex">
        <AtSign className="h-3.5 w-3.5 text-emerald-400" />
        <span className="text-xs font-medium text-slate-300">{onlineCount}</span>
        <span className="text-xs text-slate-600">online</span>
      </div>

      <ConnectionStatus status={status} />
    </div>
  );
}
