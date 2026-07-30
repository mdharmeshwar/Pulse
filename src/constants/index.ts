import type { Room, AvatarPersona } from '@/types';

export const ROOMS: Room[] = [
  { id: 'general', name: 'General', description: 'Open discussion for everyone', icon: 'MessageCircle' },
  { id: 'tech-support', name: 'Tech Support', description: 'Get help with your code', icon: 'LifeBuoy' },
  { id: 'announcements', name: 'Announcements', description: 'Important updates and news', icon: 'Megaphone' },
  { id: 'random', name: 'Random', description: 'Off-topic and fun chatter', icon: 'Sparkles' },
];

export const AVATAR_PERSONAS: AvatarPersona[] = [
  { id: 'f1', label: 'Luna',   gender: 'female', color: '#ec4899', skinTone: '#fddcb5', hairColor: '#2c1503', style: 'f-long' },
  { id: 'f2', label: 'Zara',   gender: 'female', color: '#a855f7', skinTone: '#c8804a', hairColor: '#1a0800', style: 'f-curly' },
  { id: 'f3', label: 'Nova',   gender: 'female', color: '#06b6d4', skinTone: '#f5c5a3', hairColor: '#b8860b', style: 'f-bun' },
  { id: 'f4', label: 'Aria',   gender: 'female', color: '#f97316', skinTone: '#8b4513', hairColor: '#1a0800', style: 'f-bob' },
  { id: 'f5', label: 'Isla',   gender: 'female', color: '#8b5cf6', skinTone: '#fde8d8', hairColor: '#6b1a8b', style: 'f-long' },
  { id: 'f6', label: 'Maya',   gender: 'female', color: '#10b981', skinTone: '#a05030', hairColor: '#1a0800', style: 'f-curly' },
  { id: 'm1', label: 'Axel',   gender: 'male',   color: '#3b82f6', skinTone: '#fddcb5', hairColor: '#2c1503', style: 'm-crew' },
  { id: 'm2', label: 'Kai',    gender: 'male',   color: '#0ea5e9', skinTone: '#5c3317', hairColor: '#1a0800', style: 'm-spiky' },
  { id: 'm3', label: 'Rex',    gender: 'male',   color: '#f59e0b', skinTone: '#f5c5a3', hairColor: '#b8860b', style: 'm-spiky' },
  { id: 'm4', label: 'Omar',   gender: 'male',   color: '#ef4444', skinTone: '#c8804a', hairColor: '#1a0800', style: 'm-beard' },
  { id: 'm5', label: 'Ravi',   gender: 'male',   color: '#22c55e', skinTone: '#8b4513', hairColor: '#1a0800', style: 'm-crew' },
  { id: 'm6', label: 'Leo',    gender: 'male',   color: '#6366f1', skinTone: '#fde8d8', hairColor: '#5c3317', style: 'm-bald' },
];

export const STORAGE_KEY = 'chat-user';

export const TYPING_TIMEOUT = 3000;

export const MESSAGE_LIMIT = 50;
