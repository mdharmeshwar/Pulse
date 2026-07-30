import { useEffect, useRef, useState, useCallback } from 'react';
import { socket } from '@/lib/socket';
import type { ChatMessage, User, ConnectionStatus, TypingUser, FileAttachment } from '@/types';
import { TYPING_TIMEOUT } from '@/constants';
import { playMessageSound } from '@/lib/sound';

interface RealtimeChat {
  messages: ChatMessage[];
  onlineUsers: User[];
  typingUsers: TypingUser[];
  connectionStatus: ConnectionStatus;
  sendMessage: (text: string, file?: FileAttachment) => void;
  emitTyping: () => void;
}

export function useRealtimeChat(room: string, user: User | null): RealtimeChat {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<User[]>([]);
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('connecting');

  const userRef = useRef(user);
  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const isTypingRef = useRef(false);
  const typingStopTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const typingRemovalTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const addTypingUser = useCallback((typingUser: TypingUser) => {
    const existing = typingRemovalTimers.current.get(typingUser.id);
    if (existing) clearTimeout(existing);

    setTypingUsers((prev) => {
      if (prev.some((t) => t.id === typingUser.id)) return prev;
      return [...prev, typingUser];
    });

    const timer = setTimeout(() => {
      setTypingUsers((prev) => prev.filter((t) => t.id !== typingUser.id));
      typingRemovalTimers.current.delete(typingUser.id);
    }, TYPING_TIMEOUT);

    typingRemovalTimers.current.set(typingUser.id, timer);
  }, []);

  const removeTypingUser = useCallback((userId: string) => {
    const existing = typingRemovalTimers.current.get(userId);
    if (existing) {
      clearTimeout(existing);
      typingRemovalTimers.current.delete(userId);
    }
    setTypingUsers((prev) => prev.filter((t) => t.id !== userId));
  }, []);

  useEffect(() => {
    if (!user) return;

    setMessages([]);
    setTypingUsers([]);
    setOnlineUsers([]);
    setConnectionStatus('connecting');

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit('join_room', { room, user });

    const onConnect = () => {
      setConnectionStatus('connected');
      socket.emit('join_room', { room, user: userRef.current });
    };

    const onDisconnect = () => {
      setConnectionStatus('disconnected');
    };

    const onConnectError = () => {
      setConnectionStatus('disconnected');
    };

    const onMessage = (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
      const me = userRef.current;
      if (me && msg.username !== me.username) {
        playMessageSound();
      }
    };

    const onTypingStart = ({ user: typingUser }: { user: TypingUser }) => {
      const me = userRef.current;
      if (!me || typingUser.id === me.id) return;
      addTypingUser(typingUser);
    };

    const onTypingStop = ({ user: typingUser }: { user: TypingUser }) => {
      removeTypingUser(typingUser.id);
    };

    const onRoomUsers = (users: User[]) => {
      setOnlineUsers(users);
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('connect_error', onConnectError);
    socket.on('message', onMessage);
    socket.on('typing_start', onTypingStart);
    socket.on('typing_stop', onTypingStop);
    socket.on('room_users', onRoomUsers);

    if (socket.connected) {
      setConnectionStatus('connected');
    }

    const currentTimers = typingRemovalTimers.current;

    return () => {
      socket.emit('leave_room', { room });

      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('connect_error', onConnectError);
      socket.off('message', onMessage);
      socket.off('typing_start', onTypingStart);
      socket.off('typing_stop', onTypingStop);
      socket.off('room_users', onRoomUsers);

      currentTimers.forEach((t) => clearTimeout(t));
      currentTimers.clear();

      if (typingStopTimerRef.current) clearTimeout(typingStopTimerRef.current);
      isTypingRef.current = false;
    };
  }, [room, user, addTypingUser, removeTypingUser]);

  const sendMessage = useCallback(
    (text: string, file?: FileAttachment) => {
      const me = userRef.current;
      if (!me || (!text.trim() && !file) || !socket.connected) return;
      socket.emit('send_message', {
        room,
        user: me,
        message: text.trim(),
        file,
      });
    },
    [room],
  );

  const emitTyping = useCallback(() => {
    const me = userRef.current;
    if (!me || !socket.connected) return;

    if (!isTypingRef.current) {
      isTypingRef.current = true;
      socket.emit('typing_start', { room, user: me });
    }

    if (typingStopTimerRef.current) clearTimeout(typingStopTimerRef.current);
    typingStopTimerRef.current = setTimeout(() => {
      isTypingRef.current = false;
      socket.emit('typing_stop', { room, user: me });
    }, TYPING_TIMEOUT);
  }, [room]);

  return { messages, onlineUsers, typingUsers, connectionStatus, sendMessage, emitTyping };
}
