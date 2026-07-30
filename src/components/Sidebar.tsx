import { motion } from 'framer-motion';
import {
  MessageCircle, LifeBuoy, Megaphone, Sparkles, LogOut, Hash, Users,
} from 'lucide-react';
import { ROOMS } from '@/constants';
import type { User } from '@/types';
import Avatar from './Avatar';

const ICONS: Record<string, typeof MessageCircle> = {
  MessageCircle, LifeBuoy, Megaphone, Sparkles,
};

interface Props {
  user: User;
  activeRoom: string;
  onSelectRoom: (roomId: string) => void;
  onlineCount: number;
  roomMemberCounts: Record<string, number>;
  onLogout: () => void;
}

export default function Sidebar({
  user, activeRoom, onSelectRoom, onlineCount, roomMemberCounts, onLogout,
}: Props) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-5">
        <motion.div
          animate={{ rotate: [0, 6, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-blue-500 glow-brand"
        >
          <Sparkles className="h-5 w-5 text-white" />
        </motion.div>
        <div>
          <h1 className="font-display text-lg font-bold text-white">Pulse</h1>
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs text-slate-500">{onlineCount} online</span>
          </div>
        </div>
      </div>

      <div className="px-3">
        <p className="px-2 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Channels
        </p>
        <nav className="space-y-1">
          {ROOMS.map((room, i) => {
            const Icon = ICONS[room.icon] ?? Hash;
            const isActive = activeRoom === room.id;
            const count = roomMemberCounts[room.id] ?? 0;
            return (
              <motion.button
                key={room.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ x: 4 }}
                onClick={() => onSelectRoom(room.id)}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                  isActive ? 'bg-white/5 text-white' : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-room"
                    className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-gradient-to-b from-brand-400 to-blue-500"
                  />
                )}
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-brand-400' : ''}`} />
                <span className="flex-1 text-sm font-medium">{room.name}</span>
                <span className="flex items-center gap-1 text-xs text-slate-600">
                  <Users className="h-3 w-3" />
                  {count}
                </span>
              </motion.button>
            );
          })}
        </nav>
      </div>

      <div className="flex-1" />

      <div className="p-3">
        <div className="flex items-center gap-3 rounded-2xl glass p-3">
          <Avatar name={user.username} color={user.avatarColor} size="md" online avatarPersonaId={user.avatarPersonaId} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-200">{user.username}</p>
            <p className="text-xs text-emerald-400">Active now</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onLogout}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
            aria-label="Leave chat"
            title="Leave chat"
          >
            <LogOut className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
