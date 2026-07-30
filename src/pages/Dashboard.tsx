import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { X } from 'lucide-react';
import { useUser } from '@/hooks/useUser';
import { useRealtimeChat } from '@/hooks/useRealtimeChat';
import { ROOMS } from '@/constants';
import type { Room } from '@/types';
import Sidebar from '@/components/Sidebar';
import ChatHeader from '@/components/ChatHeader';
import MessageList from '@/components/MessageList';
import MessageInput from '@/components/MessageInput';

export default function Dashboard() {
  const { user, logout } = useUser();
  const [activeRoomId, setActiveRoomId] = useState(ROOMS[0].id);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const room = useMemo<Room>(
    () => ROOMS.find((r) => r.id === activeRoomId) ?? ROOMS[0],
    [activeRoomId],
  );

  const {
    messages, onlineUsers, typingUsers, connectionStatus, sendMessage, emitTyping,
  } = useRealtimeChat(room.id, user);

  const roomMemberCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of ROOMS) {
      counts[r.id] = r.id === room.id ? onlineUsers.length : 0;
    }
    return counts;
  }, [onlineUsers.length, room.id]);

  const handleSelectRoom = useCallback((roomId: string) => {
    setActiveRoomId(roomId);
    setSidebarOpen(false);
    const next = ROOMS.find((r) => r.id === roomId);
    if (next) toast.success(`Joined #${next.name}`, { duration: 1500 });
  }, []);

  const handleLogout = useCallback(() => {
    logout();
    toast.success('You have left the chat');
  }, [logout]);

  if (!user) return null;

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <aside className="hidden w-72 shrink-0 border-r border-white/[0.06] bg-ink-900/40 lg:block">
        <Sidebar
          user={user}
          activeRoom={activeRoomId}
          onSelectRoom={handleSelectRoom}
          onlineCount={onlineUsers.length}
          roomMemberCounts={roomMemberCounts}
          onLogout={handleLogout}
        />
      </aside>

      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              key="mobile-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              drag="x"
              dragConstraints={{ left: -300, right: 0 }}
              dragElastic={0.1}
              onDragEnd={(_, info) => {
                if (info.offset.x < -100) setSidebarOpen(false);
              }}
              className="fixed left-0 top-0 z-40 h-full w-72 border-r border-white/[0.06] bg-ink-900/95 backdrop-blur-xl lg:hidden"
            >
              <button
                onClick={() => setSidebarOpen(false)}
                className="absolute right-3 top-4 z-50 flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-white/5"
                aria-label="Close channels"
              >
                <X className="h-4 w-4" />
              </button>
              <Sidebar
                user={user}
                activeRoom={activeRoomId}
                onSelectRoom={handleSelectRoom}
                onlineCount={onlineUsers.length}
                roomMemberCounts={roomMemberCounts}
                onLogout={handleLogout}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex min-w-0 flex-1 flex-col">
        <ChatHeader
          room={room}
          memberCount={roomMemberCounts[room.id] ?? 0}
          onlineCount={onlineUsers.length}
          status={connectionStatus}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <MessageList
          messages={messages}
          user={user}
          typingUsers={typingUsers}
          roomName={room.name}
        />

        <MessageInput
          onSend={sendMessage}
          onTyping={emitTyping}
          disabled={connectionStatus !== 'connected'}
        />
      </main>
    </div>
  );
}
