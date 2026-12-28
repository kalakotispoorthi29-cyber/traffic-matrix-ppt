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
    const dur = 900;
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
      <div className="slide-header">
        <span className="slide-kicker">08 • Performance Analytics</span>
        <h2 className="slide-title">Measure the Difference</h2>
        <div className="title-accent-bar" />
      </div>

      <div className="slide-body" style={{ gap: 'var(--gap-sm)' }}>
        {/* 4 Animated KPI cards */}
        <div style={{ flex: '0 0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 'var(--gap-sm)' }}>
          {ANALYTICS_KPIS.map((k, idx) => (
            <motion.div
              key={k.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
            >
              <InteractiveCard
                active={selectedId === k.id}
                accentColor={k.color}
                onClick={() => {
                  playSelect(soundOn);
                  setSelectedId(k.id);
                }}
                style={{ padding: 'clamp(10px, 1.4vh, 16px) 15px', borderTop: `3px solid ${k.color}` }}
              >
                <div className="mono" style={{ fontSize: 9, color: '#94a3b8', fontWeight: 700, textTransform: 'uppercase' }}>
                  {k.label}
                </div>
                <div className="mono" style={{ fontSize: 'clamp(18px, 1.8vw, 24px)', fontWeight: 700, color: k.color, marginTop: 4 }}>
                  <CountUp target={k.value} decimals={k.decimals} unit={k.unit} />
                </div>
                <div style={{ fontSize: 'clamp(10px, 0.8vw, 11.5px)', color: '#cbd5e1', marginTop: 2 }}>{k.sub}</div>
              </InteractiveCard>
            </motion.div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeKpi.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            className="info-banner"
            style={{
              background: 'rgba(13, 22, 41, 0.8)',
              border: `1px solid ${activeKpi.color}55`,
              color: '#cbd5e1',
            }}
          >
            <span>
              <strong style={{ color: activeKpi.color }}>{activeKpi.label}:</strong> {activeKpi.explain}{' '}
              <span style={{ color: '#94a3b8' }}>
                (Separate from live TomTom avg speed: 27.8 Kmph, 0.0% congestion at Silk Board.)
              </span>
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Bottom charts + genuine screenshot row */}
        <div
          style={{
            flex: '1 1 auto',
            minHeight: 0,
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.15fr)',
            gap: 'var(--gap-sm)',
            alignItems: 'stretch',
          }}
        >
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
          <div className="browser-frame" style={{ height: '100%', alignSelf: 'stretch' }}>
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
    </div>
  );
}
