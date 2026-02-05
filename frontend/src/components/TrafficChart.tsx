import { LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Line, ResponsiveContainer } from 'recharts';

export function TrafficChart({ data }: { data: { timestamp: string; rxMbps: number; txMbps: number }[] }) {
  return (
    <div className="bg-slate-800 rounded p-3 h-72">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="timestamp" tick={{ fill: '#cbd5e1', fontSize: 10 }} />
          <YAxis tick={{ fill: '#cbd5e1' }} />
          <Tooltip />
          <Line dataKey="rxMbps" stroke="#38bdf8" />
          <Line dataKey="txMbps" stroke="#4ade80" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
