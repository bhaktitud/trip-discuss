import { apiFetch } from '../../lib/api';

type AuthPayload = {
  user: {
    id: string;
    email: string;
    role?: string;
  };
  token: string;
};

export async function login(credentials: { email: string; password: string }) {
  return apiFetch<AuthPayload>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export async function register(credentials: { email: string; password: string }) {
  return apiFetch<AuthPayload>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}
