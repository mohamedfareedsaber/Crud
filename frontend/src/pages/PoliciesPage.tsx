import { FormEvent, useState } from 'react';
import { api } from '../api/client';
import { useRouterStore } from '../store/routerStore';

export function PoliciesPage() {
  const { selectedRouterId } = useRouterStore();
  const [domain, setDomain] = useState('example.com');

  const apply = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedRouterId) return;
    await api.post('/web-filter', {
      routerId: selectedRouterId,
      blockedDomains: [domain],
      blockedSni: [domain],
      blockedCategories: ['gambling'],
    });
  };

  return (
    <form className="bg-slate-800 p-4 rounded space-y-2" onSubmit={apply}>
      <h3 className="font-semibold">Web Filtering</h3>
      <input className="w-full p-2 rounded bg-slate-700" value={domain} onChange={(e) => setDomain(e.target.value)} />
      <button className="px-3 py-1 rounded bg-indigo-600">Apply Policy</button>
    </form>
  );
}
