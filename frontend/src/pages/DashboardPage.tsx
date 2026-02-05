import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { useRouterStore } from '../store/routerStore';
import { useTorchSocket } from '../hooks/useTorchSocket';
import { TrafficChart } from '../components/TrafficChart';

export function DashboardPage() {
  const { routers, selectedRouterId, fetchRouters, selectRouter } = useRouterStore();
  const points = useTorchSocket(selectedRouterId);
  const [stats, setStats] = useState<any>({ aggregate: [] });

  useEffect(() => {
    fetchRouters();
  }, [fetchRouters]);

  useEffect(() => {
    if (!selectedRouterId) return;
    api.get(`/analytics/${selectedRouterId}/dashboard?range=weekly`).then((r) => setStats(r.data));
  }, [selectedRouterId]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {routers.map((r) => (
          <button key={r._id} className={`px-3 py-1 rounded ${selectedRouterId === r._id ? 'bg-blue-600' : 'bg-slate-700'}`} onClick={() => selectRouter(r._id)}>
            {r.name} ({r.status})
          </button>
        ))}
      </div>

      <TrafficChart data={points} />

      <section className="bg-slate-800 p-4 rounded">
        <h3 className="font-semibold mb-2">Weekly Aggregate</h3>
        <pre className="text-xs text-slate-300">{JSON.stringify(stats.aggregate, null, 2)}</pre>
      </section>
    </div>
  );
}
