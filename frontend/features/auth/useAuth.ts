'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { login as loginApi, register as registerApi } from './auth.api';
import { useAuthStore, AuthUser } from './auth.store';

export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const setAuth = useAuthStore((state) => state.setAuth);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const router = useRouter();

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const savedToken = localStorage.getItem('tripDiscussToken');
    const savedUser = localStorage.getItem('tripDiscussUser');

    if (savedToken && savedUser && !user) {
      try {
        const parsedUser = JSON.parse(savedUser) as AuthUser;
        setAuth(parsedUser, savedToken);
      } catch {
        clearAuth();
      }
    }
  }, [clearAuth, setAuth, user]);

  const login = async (credentials: { email: string; password: string }) => {
    const payload = await loginApi(credentials);
    setAuth(payload.user, payload.token);
    return payload;
  };

  const register = async (credentials: { email: string; password: string }) => {
    const payload = await registerApi(credentials);
    setAuth(payload.user, payload.token);
    router.push('/');
    return payload;
  };

  const logout = () => {
    clearAuth();
    router.push('/');
  };

  return {
    user,
    token,
    login,
    register,
    logout,
  };
}
