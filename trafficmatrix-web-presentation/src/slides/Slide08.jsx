import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import TrafficIntersection from '../components/TrafficIntersection';
import simShot from '../assets/traffic-simulator.png';
import { playClick } from '../utils/sound';

export default function Slide08({ soundOn }) {
  const [running, setRunning] = useState(true);
  const [plan, setPlan] = useState('alternative');
  const [phase, setPhase] = useState('NS');
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    if (!running) return;
    const ms = plan === 'alternative' ? 2600 : 3200;
    const id = setInterval(() => {
      setPhase((p) => (p === 'NS' ? 'EW' : 'NS'));
    }, ms);
    return () => clearInterval(id);
  }, [running, plan, cycleKey]);

  const handleReset = () => {
    playClick(soundOn);
    setPhase('NS');
    setCycleKey((k) => k + 1);
    setRunning(true);
  };

  return (
    <div className="slide-inner">
      <div className="slide-header">
        <span className="slide-kicker">07 • Traffic Simulation</span>
        <h2 className="slide-title">Test Before You Decide</h2>
        <div className="title-accent-bar" />
        <p className="slide-subtitle">
          Compare baseline equal-split (40s/40s) vs alternative plan (35s/45s) using identical seeded arrivals.
        </p>
      </div>

      <div className="slide-body">
        <div className="two-col" style={{ alignItems: 'stretch' }}>
          <div className="col-stack" style={{ justifyContent: 'space-between', gap: 'var(--gap-sm)' }}>
            <div
              className="glass-card"
              style={{
                flex: '1 1 64%',
                minHeight: 0,
                padding: 'clamp(10px, 1.2vh, 14px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div style={{ flex: '0 0 auto', display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: 5 }}>
                  {[
                    { id: 'baseline', label: 'Baseline (40/40s)' },
                    { id: 'alternative', label: 'Alt (35/45s)' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      className="interactive-target mono"
                      onClick={() => {
                        playClick(soundOn);
                        setPlan(opt.id);
                      }}
                      style={{
                        padding: '4px 10px',
                        borderRadius: 999,
                        fontSize: 10,
                        fontWeight: 600,
                        color: plan === opt.id ? '#04101d' : '#cbd5e1',
                        background: plan === opt.id ? '#22d3ee' : 'rgba(15,25,48,0.85)',
                        border: `1px solid ${plan === opt.id ? '#22d3ee' : 'rgba(148,163,184,0.22)'}`,
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 5 }}>
                  <button
                    type="button"
                    className="cta-secondary interactive-target"
                    style={{ padding: '4px 10px', fontSize: 11 }}
                    onClick={() => {
                      playClick(soundOn);
                      setRunning((r) => !r);
                    }}
                  >
                    {running ? <Pause size={12} /> : <Play size={12} />} {running ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    className="cta-secondary interactive-target"
                    style={{ padding: '4px 9px', fontSize: 11 }}
                    onClick={handleReset}
                    title="Reset simulation"
                  >
                    <RotateCcw size={12} />
                  </button>
                </div>
              </div>

              <div style={{ flex: '1 1 auto', minHeight: 0 }}>
                <TrafficIntersection
                  key={cycleKey}
                  mode="simulator"
                  plan={plan}
                  activePhase={phase}
                  running={running}
                  onTogglePhase={(p) => setPhase(p)}
                />
              </div>
            </div>

            <div
              className="glass-card"
              style={{
                flex: '0 0 auto',
                padding: 'clamp(10px, 1.3vh, 14px) 16px',
                borderColor: 'rgba(16,185,129,0.4)',
              }}
            >
              <div className="mono" style={{ fontSize: 9.5, fontWeight: 700, color: '#10b981' }}>
                SEEDED BACKEND OUTPUT (360s • SEED 42 • LOCAL FALLBACK, NOT SUMO)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 8 }}>
                {[
                  ['213', 'Vehicles'],
                  ['5.44%', 'Wait Time Δ'],
                  ['3.21%', 'Avg Queue Δ'],
                  ['3.28%', 'Total Delay Δ'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div className="mono" style={{ fontSize: 'clamp(15px, 1.35vw, 19px)', fontWeight: 700, color: '#22d3ee' }}>{v}</div>
                    <div style={{ fontSize: 10.5, color: '#94a3b8' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="browser-frame" style={{ height: '100%', alignSelf: 'stretch' }}>
            <div className="browser-topbar">
              <span className="browser-dot" style={{ background: '#ef4444' }} />
              <span className="browser-dot" style={{ background: '#f59e0b' }} />
              <span className="browser-dot" style={{ background: '#10b981' }} />
              <span className="browser-url">traffic-matrix.vercel.app/simulator • Genuine Screenshot</span>
            </div>
            <div className="browser-viewport">
              <img src={simShot} alt="Genuine screenshot of Traffic Simulator page" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
