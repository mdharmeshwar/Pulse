import { createContext, useState, type ReactNode } from 'react';
import type { User } from '@/types';
import { STORAGE_KEY } from '@/constants';

export interface UserContextValue {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

export const UserContext = createContext<UserContextValue | undefined>(undefined);

function loadUser(): User | null {
  try {
    const raw = typeof window !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(() => loadUser());

  const setUser = (next: User) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setUserState(next);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUserState(null);
  };

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
}
