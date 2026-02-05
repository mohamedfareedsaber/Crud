import { ReactNode } from 'react';
import { useAuthStore } from '../store/authStore';

export function Layout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <header className="border-b border-slate-700 p-4 flex justify-between">
        <h1 className="font-semibold">Winbox Web Console</h1>
        <div className="flex gap-3 items-center">
          <span className="text-sm text-slate-300">{user?.email}</span>
          <button onClick={logout} className="px-3 py-1 rounded bg-red-600 text-sm">Logout</button>
        </div>
      </header>
      <main className="p-4">{children}</main>
    </div>
  );
}
