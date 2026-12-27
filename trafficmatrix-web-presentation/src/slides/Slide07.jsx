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
      <div>
        <span className="slide-kicker">06 • Signal Optimization</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>Smarter Signal Timing</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
        <p className="slide-subtitle" style={{ marginTop: 10 }}>
          Click any traffic signal below to toggle between Phase P1 (North–South) and Phase P2 (East–West).
        </p>
      </div>

      <div className="two-col" style={{ alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="glass-card" style={{ padding: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: '#22d3ee' }}>
                ACTIVE: {phase === 'NS' ? 'P1 (NORTH–SOUTH GREEN)' : 'P2 (EAST–WEST GREEN)'}
              </span>
              <button
                type="button"
                className="cta-secondary interactive-target"
                onClick={() => toggle()}
                style={{ padding: '4px 12px', fontSize: 11.5 }}
              >
                Switch Phase
              </button>
            </div>
            <TrafficIntersection
              mode="optimizer"
              activePhase={phase}
              onTogglePhase={(p) => toggle(p)}
            />
          </div>

          <div className="glass-card" style={{ padding: '14px 16px', borderColor: 'rgba(139,92,246,0.4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: '#c4b5fd' }}>
                BASELINE vs OPTIMIZED (90s CYCLE • 80s EFF.)
              </span>
              <span className="mono" style={{ fontSize: 9.5, color: '#f59e0b' }}>
                Simulated inputs
              </span>
            </div>

            {[
              { label: 'P1 (N–S)', base: 40, opt: 38.2, color: '#22d3ee', dem: '540 / 480 veh/hr' },
              { label: 'P2 (E–W)', base: 40, opt: 41.8, color: '#10b981', dem: '660 / 390 veh/hr' },
            ].map((row) => (
              <div key={row.label} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                  <strong style={{ color: '#f8fafc' }}>{row.label}</strong>
                  <span className="mono" style={{ color: row.color }}>
                    {row.base}s → {row.opt}s <span style={{ color: '#94a3b8' }}>({row.dem})</span>
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ height: 6, borderRadius: 99, background: 'rgba(148,163,184,0.16)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(row.base / 60) * 100}%` }}
                      transition={{ duration: 0.7 }}
                      style={{ height: '100%', background: '#64748b' }}
                    />
                  </div>
                  <div style={{ height: 8, borderRadius: 99, background: 'rgba(148,163,184,0.16)', overflow: 'hidden' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(row.opt / 60) * 100}%` }}
                      transition={{ duration: 0.9, delay: 0.12 }}
                      style={{ height: '100%', background: row.color, boxShadow: `0 0 12px ${row.color}88` }}
                    />
                  </div>
                </div>
              </div>
            ))}

            <div style={{ fontSize: 11.5, color: '#94a3b8' }}>
              Solved with <strong style={{ color: '#cbd5e1' }}>SciPy SLSQP</strong> respecting min/max green,
              3s yellow &amp; 2s all-red clearance. Demand values are simulated, not live vehicle counts.
            </div>
          </div>
        </div>

        <div className="browser-frame" style={{ aspectRatio: '16 / 10.6', maxHeight: 455 }}>
          <div className="browser-topbar">
            <span className="browser-dot" style={{ background: '#ef4444' }} />
            <span className="browser-dot" style={{ background: '#f59e0b' }} />
            <span className="browser-dot" style={{ background: '#10b981' }} />
            <span className="browser-url">traffic-matrix.vercel.app/optimization  •  SLSQP Optimal Output</span>
          </div>
          <div className="browser-viewport">
            <img src={optShot} alt="Genuine screenshot of Signal Optimization page" />
          </div>
        </div>
      </div>
    </div>
  );
}
