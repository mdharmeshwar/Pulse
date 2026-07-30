import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { ChatMessage, User } from '@/types';
import MessageBubble from './MessageBubble';
import EmptyState from './EmptyState';
import TypingIndicator from './TypingIndicator';
import type { TypingUser } from '@/types';

interface Props {
  messages: ChatMessage[];
  user: User;
  typingUsers: TypingUser[];
  roomName: string;
}

export default function MessageList({ messages, user, typingUsers, roomName }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    setAtBottom(distance < 120);
  };

  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative flex-1 overflow-hidden">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto scrollbar-thin"
      >
        {messages.length === 0 ? (
          <EmptyState roomName={roomName} />
        ) : (
          <div className="space-y-3 py-4">
            {messages.map((msg, i) => {
              const prev = messages[i - 1];
              const showAvatar = !prev || prev.username !== msg.username;
              return (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  isOwn={msg.username === user.username}
                  showAvatar={showAvatar}
                />
              );
            })}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <AnimatePresence>
        {!atBottom && messages.length > 0 && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToBottom}
            className="absolute bottom-4 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full glass-strong text-brand-400 shadow-xl"
            aria-label="Scroll to latest"
          >
            <ChevronDown className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="pointer-events-auto">
          <TypingIndicator users={typingUsers} />
        </div>
      </div>
    </div>
  );
}
