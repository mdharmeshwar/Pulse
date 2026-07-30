export interface User {
  id: string;
  username: string;
  avatarColor: string;
  avatarPersonaId?: string;
}

export interface FileAttachment {
  name: string;
  size: number;
  type: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  username: string;
  avatarColor: string;
  avatarPersonaId?: string;
  room: string;
  message: string;
  created_at: string;
  file?: FileAttachment;
}

export interface Room {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface TypingUser {
  id: string;
  username: string;
  avatarColor: string;
  avatarPersonaId?: string;
}

export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected';

export interface AvatarPersona {
  id: string;
  label: string;
  gender: 'female' | 'male';
  color: string;
  skinTone: string;
  hairColor: string;
  style: string;
}
