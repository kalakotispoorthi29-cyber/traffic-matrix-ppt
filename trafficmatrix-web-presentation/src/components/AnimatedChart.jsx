import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

function GlassTooltip({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: 'rgba(8, 14, 28, 0.94)',
        border: '1px solid rgba(34, 211, 238, 0.45)',
        borderRadius: 12,
        padding: '10px 14px',
        boxShadow: '0 12px 30px rgba(0,0,0,0.65)',
        fontSize: 12,
      }}
    >
      <div className="mono" style={{ color: '#f8fafc', fontWeight: 700, marginBottom: 4 }}>
        {label}
      </div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ color: entry.color, marginTop: 2 }}>
          {entry.name}: <strong>{entry.value}{unit}</strong>
        </div>
      ))}
    </div>
  );
}

export default function AnimatedChart({ data, xKey, title, unit = 's', colorA = '#64748b', colorB = '#22d3ee' }) {
  return (
    <div className="glass-card" style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: '#cbd5e1', marginBottom: 8, letterSpacing: '0.05em' }}>
        {title}
      </div>
      <div style={{ flex: 1, minHeight: 165 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey={xKey} stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip content={<GlassTooltip unit={unit} />} cursor={{ fill: 'rgba(34,211,238,0.06)' }} />
            <Bar dataKey="Baseline" fill={colorA} radius={[6, 6, 0, 0]} animationDuration={900} />
            <Bar dataKey="Optimized" fill={colorB} radius={[6, 6, 0, 0]} animationDuration={1100} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
