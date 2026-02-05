import { FormEvent, useState } from 'react';
import { api } from '../api/client';
import { useAuthStore } from '../store/authStore';

export function LoginPage() {
  const setAuth = useAuthStore((s) => s.setAuth);
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('Admin@1234');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const { data } = await api.post('/auth/login', { email, password });
    setAuth(data.token, data.user);
  };

  return (
    <div className="min-h-screen grid place-items-center bg-slate-950">
      <form onSubmit={submit} className="w-full max-w-sm bg-slate-800 p-6 rounded space-y-3">
        <h2 className="text-xl font-bold">Login</h2>
        <input className="w-full p-2 rounded bg-slate-700" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="w-full p-2 rounded bg-slate-700" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="w-full p-2 rounded bg-blue-600">Sign In</button>
      </form>
    </div>
  );
}
