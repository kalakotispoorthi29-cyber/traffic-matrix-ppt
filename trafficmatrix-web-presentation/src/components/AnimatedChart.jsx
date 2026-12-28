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
        background: 'rgba(8, 14, 28, 0.96)',
        border: '1px solid rgba(34, 211, 238, 0.45)',
        borderRadius: 10,
        padding: '8px 12px',
        boxShadow: '0 10px 26px rgba(0,0,0,0.7)',
        fontSize: 11.5,
      }}
    >
      <div className="mono" style={{ color: '#f8fafc', fontWeight: 700, marginBottom: 3 }}>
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
    <div
      className="glass-card"
      style={{
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        minHeight: 0,
      }}
    >
      <div
        className="mono"
        style={{
          flex: '0 0 auto',
          fontSize: 10,
          fontWeight: 700,
          color: '#cbd5e1',
          marginBottom: 6,
          letterSpacing: '0.05em',
        }}
      >
        {title}
      </div>
      <div style={{ flex: '1 1 auto', minHeight: 0, width: '100%' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 6, left: -20, bottom: 0 }}>
            <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey={xKey} stroke="#94a3b8" fontSize={10.5} tickLine={false} axisLine={false} />
            <YAxis stroke="#94a3b8" fontSize={10.5} tickLine={false} axisLine={false} />
            <Tooltip content={<GlassTooltip unit={unit} />} cursor={{ fill: 'rgba(34,211,238,0.06)' }} />
            <Bar dataKey="Baseline" fill={colorA} radius={[5, 5, 0, 0]} animationDuration={850} />
            <Bar dataKey="Optimized" fill={colorB} radius={[5, 5, 0, 0]} animationDuration={1050} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
