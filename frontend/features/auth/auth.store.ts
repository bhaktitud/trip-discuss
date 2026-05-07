import { create } from 'zustand';

export type AuthUser = {
  id: string;
  email: string;
  role?: string;
};

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  setAuth: (user: AuthUser, token: string) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  setAuth: (user, token) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('tripDiscussToken', token);
      localStorage.setItem('tripDiscussUser', JSON.stringify(user));
    }
    set({ user, token });
  },
  clearAuth: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('tripDiscussToken');
      localStorage.removeItem('tripDiscussUser');
    }
    set({ user: null, token: null });
  },
}));
