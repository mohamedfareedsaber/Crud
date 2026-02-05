import { FormEvent, useState } from 'react';
import { api } from '../api/client';
import { useRouterStore } from '../store/routerStore';

export function RoutersPage() {
  const { routers, fetchRouters } = useRouterStore();
  const [form, setForm] = useState({ name: '', host: '', username: '', password: '' });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    await api.post('/routers', form);
    setForm({ name: '', host: '', username: '', password: '' });
    fetchRouters();
  };

  return (
    <div className="grid md:grid-cols-2 gap-4">
      <form onSubmit={submit} className="bg-slate-800 p-4 rounded space-y-2">
        <h3 className="font-semibold">Add Router</h3>
        {Object.entries(form).map(([k, v]) => (
          <input key={k} placeholder={k} value={v} type={k === 'password' ? 'password' : 'text'} onChange={(e) => setForm((p) => ({ ...p, [k]: e.target.value }))} className="w-full p-2 rounded bg-slate-700" />
        ))}
        <button className="px-3 py-1 rounded bg-blue-600">Save</button>
      </form>

      <div className="bg-slate-800 p-4 rounded">
        <h3 className="font-semibold mb-2">Routers</h3>
        <ul className="space-y-2">
          {routers.map((r) => (
            <li key={r._id} className="border border-slate-700 rounded p-2 flex justify-between">
              <span>{r.name} - {r.host}</span>
              <button className="text-xs bg-green-700 px-2 rounded" onClick={() => api.post(`/routers/${r._id}/test`).then(fetchRouters)}>Test</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
