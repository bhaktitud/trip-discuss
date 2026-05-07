'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../features/auth/auth.store';

export function NavBar() {
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const router = useRouter();

  const handleLogout = () => {
    clearAuth();
    router.push('/');
  };

  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          Trip Discuss
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm text-slate-600 hover:text-slate-900">
            Trips
          </Link>
          {user ? (
            <>
              <span className="text-sm text-slate-700">{user.email}</span>
              <button onClick={handleLogout} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-900 hover:bg-slate-200">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700">
                Login
              </Link>
              <Link href="/register" className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
