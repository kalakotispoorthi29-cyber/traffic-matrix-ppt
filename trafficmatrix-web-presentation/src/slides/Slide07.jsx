import { useState } from 'react';
import { motion } from 'framer-motion';
import TrafficIntersection from '../components/TrafficIntersection';
import optShot from '../assets/signal-optimization.png';
import { playClick } from '../utils/sound';

export default function Slide07({ soundOn }) {
  const [phase, setPhase] = useState('EW');

  const toggle = (next) => {
    playClick(soundOn);
    setPhase(next || (phase === 'NS' ? 'EW' : 'NS'));
  };

  return (
    <div className="slide-inner">
      <div className="slide-header">
        <span className="slide-kicker">06 • Signal Optimization</span>
        <h2 className="slide-title">Smarter Signal Timing</h2>
        <div className="title-accent-bar" />
        <p className="slide-subtitle">
          Click any traffic signal to toggle between Phase P1 (North–South) and Phase P2 (East–West).
        </p>
      </div>

      <div className="slide-body">
        <div className="two-col" style={{ alignItems: 'stretch' }}>
          {/* LEFT COLUMN: Intersection + Baseline vs Optimized (guaranteed completely visible!) */}
          <div className="col-stack" style={{ justifyContent: 'space-between', gap: 'var(--gap-sm)' }}>
            <div
              className="glass-card"
              style={{
                flex: '1 1 56%',
                minHeight: 0,
                padding: 'clamp(10px, 1.2vh, 14px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <span className="mono" style={{ fontSize: 'clamp(9.5px, 0.78vw, 10.5px)', fontWeight: 700, color: '#22d3ee' }}>
                  ACTIVE: {phase === 'NS' ? 'P1 (N–S GREEN)' : 'P2 (E–W GREEN)'}
                </span>
                <button
                  type="button"
                  className="cta-secondary interactive-target"
                  onClick={() => toggle()}
                  style={{ padding: '4px 12px', fontSize: 11 }}
                >
                  Switch Phase
                </button>
              </div>

              <div style={{ flex: '1 1 auto', minHeight: 0 }}>
                <TrafficIntersection
                  mode="optimizer"
                  activePhase={phase}
                  onTogglePhase={(p) => toggle(p)}
                />
              </div>
            </div>

            <div
              className="glass-card"
              style={{
                flex: '0 0 auto',
                padding: 'clamp(10px, 1.4vh, 16px) clamp(12px, 1.3vw, 18px)',
                borderColor: 'rgba(139,92,246,0.42)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(6px, 0.9vh, 10px)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="mono" style={{ fontSize: 'clamp(9.5px, 0.75vw, 10.5px)', fontWeight: 700, color: '#c4b5fd' }}>
                  BASELINE vs OPTIMIZED (90s CYCLE • 80s EFF.)
                </span>
                <span className="mono" style={{ fontSize: 9.5, color: '#f59e0b', fontWeight: 600 }}>
                  Simulated inputs
                </span>
              </div>

              {[
                { label: 'P1 (N–S)', base: 40, opt: 38.2, color: '#22d3ee', dem: '540 / 480 veh/hr' },
                { label: 'P2 (E–W)', base: 40, opt: 41.8, color: '#10b981', dem: '660 / 390 veh/hr' },
              ].map((row) => (
                <div key={row.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'clamp(11px, 0.88vw, 12.5px)', marginBottom: 4 }}>
                    <strong style={{ color: '#f8fafc' }}>{row.label}</strong>
                    <span className="mono" style={{ color: row.color }}>
                      {row.base}s → {row.opt}s <span style={{ color: '#94a3b8' }}>({row.dem})</span>
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <div style={{ height: 5, borderRadius: 99, background: 'rgba(148,163,184,0.16)', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(row.base / 60) * 100}%` }}
                        transition={{ duration: 0.7 }}
                        style={{ height: '100%', background: '#64748b' }}
                      />
                    </div>
                    <div style={{ height: 7, borderRadius: 99, background: 'rgba(148,163,184,0.16)', overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(row.opt / 60) * 100}%` }}
                        transition={{ duration: 0.9, delay: 0.12 }}
                        style={{ height: '100%', background: row.color, boxShadow: `0 0 10px ${row.color}88` }}
                      />
                    </div>
                  </div>
                </div>
              ))}

              <div style={{ fontSize: 'clamp(10px, 0.78vw, 11.5px)', color: '#94a3b8', lineHeight: 1.35 }}>
                Solved with <strong style={{ color: '#e2e8f0' }}>SciPy SLSQP</strong> respecting min/max green,
                3s yellow &amp; 2s all-red clearance. Demand values are simulated, not live vehicle counts.
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Genuine Signal Optimization screenshot — zero crop, centered vertically */}
          <div className="browser-frame" style={{ height: '100%', alignSelf: 'stretch' }}>
            <div className="browser-topbar">
              <span className="browser-dot" style={{ background: '#ef4444' }} />
              <span className="browser-dot" style={{ background: '#f59e0b' }} />
              <span className="browser-dot" style={{ background: '#10b981' }} />
              <span className="browser-url">traffic-matrix.vercel.app/optimization • SLSQP Optimal Output</span>
            </div>
            <div className="browser-viewport">
              <img src={optShot} alt="Genuine screenshot of Signal Optimization page" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
