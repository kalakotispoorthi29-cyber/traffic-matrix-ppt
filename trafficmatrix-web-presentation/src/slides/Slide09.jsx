import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedChart from '../components/AnimatedChart';
import InteractiveCard from '../components/InteractiveCard';
import analyticsShot from '../assets/performance-analytics.png';
import { ANALYTICS_KPIS, ANALYTICS_TIMING_DATA, ANALYTICS_DELAY_DATA } from '../data/presentationData';
import { playSelect } from '../utils/sound';

function CountUp({ target, decimals = 0, unit = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start;
    let raf;
    const dur = 950;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min(1, (ts - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return (
    <>
      {val.toFixed(decimals)}
      {unit}
    </>
  );
}

export default function Slide09({ soundOn }) {
  const [selectedId, setSelectedId] = useState('wait');
  const activeKpi = ANALYTICS_KPIS.find((k) => k.id === selectedId) || ANALYTICS_KPIS[0];

  return (
    <div className="slide-inner">
      <div>
        <span className="slide-kicker">08 • Performance Analytics</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>Measure the Difference</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
      </div>

      {/* 4 Animated clickable KPI cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 14 }}>
        {ANALYTICS_KPIS.map((k, idx) => (
          <motion.div
            key={k.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
          >
            <InteractiveCard
              active={selectedId === k.id}
              accentColor={k.color}
              onClick={() => {
                playSelect(soundOn);
                setSelectedId(k.id);
              }}
              style={{ padding: '16px 18px', borderTop: `3px solid ${k.color}` }}
            >
              <div className="mono" style={{ fontSize: 9.5, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>
                {k.label}
              </div>
              <div className="mono" style={{ fontSize: 24, fontWeight: 700, color: k.color, marginTop: 6 }}>
                <CountUp target={k.value} decimals={k.decimals} unit={k.unit} />
              </div>
              <div style={{ fontSize: 11.5, color: '#cbd5e1', marginTop: 4 }}>{k.sub}</div>
            </InteractiveCard>
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeKpi.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          style={{
            padding: '10px 16px',
            borderRadius: 12,
            background: 'rgba(13, 22, 41, 0.78)',
            border: `1px solid ${activeKpi.color}55`,
            fontSize: 12.5,
            color: '#cbd5e1',
          }}
        >
          <strong style={{ color: activeKpi.color }}>{activeKpi.label}:</strong> {activeKpi.explain}{' '}
          <span style={{ color: '#94a3b8' }}>
            (Separate from live TomTom avg speed: 27.8 Kmph, 0.0% congestion at Silk Board.)
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Interactive Recharts + Genuine screenshot */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.15fr', gap: 14, minHeight: 220 }}>
        <AnimatedChart
          data={ANALYTICS_TIMING_DATA}
          xKey="phase"
          title="SIGNAL GREEN TIMING (s)"
          unit="s"
          colorA="#64748b"
          colorB="#10b981"
        />
        <AnimatedChart
          data={ANALYTICS_DELAY_DATA}
          xKey="approach"
          title="WEBSTER MODEL DELAY (s/veh)"
          unit="s"
          colorA="#64748b"
          colorB="#22d3ee"
        />
        <div className="browser-frame" style={{ minHeight: 210 }}>
          <div className="browser-topbar">
            <span className="browser-dot" style={{ background: '#ef4444' }} />
            <span className="browser-dot" style={{ background: '#f59e0b' }} />
            <span className="browser-dot" style={{ background: '#10b981' }} />
            <span className="browser-url">traffic-matrix.vercel.app/analytics</span>
          </div>
          <div className="browser-viewport">
            <img src={analyticsShot} alt="Genuine screenshot of Performance Analytics page" />
          </div>
        </div>
      </div>
    </div>
  );
}
