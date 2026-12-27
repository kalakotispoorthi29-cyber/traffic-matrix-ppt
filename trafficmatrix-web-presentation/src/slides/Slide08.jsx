import { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import TrafficIntersection from '../components/TrafficIntersection';
import simShot from '../assets/traffic-simulator.png';
import { playClick } from '../utils/sound';

export default function Slide08({ soundOn }) {
  const [running, setRunning] = useState(true);
  const [plan, setPlan] = useState('alternative'); // 'baseline' | 'alternative'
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
      <div>
        <span className="slide-kicker">07 • Traffic Simulation</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>Test Before You Decide</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
        <p className="slide-subtitle" style={{ marginTop: 10 }}>
          Compare baseline equal-split (40s/40s) vs alternative plan (35s/45s) using identical seeded arrivals.
        </p>
      </div>

      <div className="two-col" style={{ alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="glass-card" style={{ padding: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { id: 'baseline', label: 'Baseline (40/40s)' },
                  { id: 'alternative', label: 'Alternative (35/45s)' },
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
                      padding: '5px 10px',
                      borderRadius: 999,
                      fontSize: 10.5,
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

              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="cta-secondary interactive-target"
                  style={{ padding: '5px 10px', fontSize: 11.5 }}
                  onClick={() => {
                    playClick(soundOn);
                    setRunning((r) => !r);
                  }}
                >
                  {running ? <Pause size={13} /> : <Play size={13} />} {running ? 'Pause' : 'Play'}
                </button>
                <button
                  type="button"
                  className="cta-secondary interactive-target"
                  style={{ padding: '5px 10px', fontSize: 11.5 }}
                  onClick={handleReset}
                  title="Reset simulation"
                >
                  <RotateCcw size={13} />
                </button>
              </div>
            </div>

            <TrafficIntersection
              key={cycleKey}
              mode="simulator"
              plan={plan}
              activePhase={phase}
              running={running}
              onTogglePhase={(p) => setPhase(p)}
            />
          </div>

          <div className="glass-card" style={{ padding: '14px 16px', borderColor: 'rgba(16,185,129,0.4)' }}>
            <div className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: '#10b981' }}>
              SEEDED BACKEND OUTPUT  (360s • SEED 42 • LOCAL FALLBACK, NOT SUMO)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginTop: 10 }}>
              {[
                ['213', 'Vehicles'],
                ['5.44%', 'Wait Time Δ'],
                ['3.21%', 'Avg Queue Δ'],
                ['3.28%', 'Total Delay Δ'],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="mono" style={{ fontSize: 19, fontWeight: 700, color: '#22d3ee' }}>{v}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="browser-frame" style={{ aspectRatio: '16 / 10.6', maxHeight: 455 }}>
          <div className="browser-topbar">
            <span className="browser-dot" style={{ background: '#ef4444' }} />
            <span className="browser-dot" style={{ background: '#f59e0b' }} />
            <span className="browser-dot" style={{ background: '#10b981' }} />
            <span className="browser-url">traffic-matrix.vercel.app/simulator  •  Genuine Screenshot</span>
          </div>
          <div className="browser-viewport">
            <img src={simShot} alt="Genuine screenshot of Traffic Simulator page" />
          </div>
        </div>
      </div>
    </div>
  );
}
