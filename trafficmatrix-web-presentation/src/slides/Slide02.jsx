import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TrafficIntersection from '../components/TrafficIntersection';
import InteractiveCard from '../components/InteractiveCard';
import { PROBLEMS } from '../data/presentationData';
import { playSelect } from '../utils/sound';

export default function Slide02({ soundOn }) {
  const [hoverRoad, setHoverRoad] = useState(null);
  const [activeId, setActiveId] = useState('unbalanced');

  const roadLabel =
    hoverRoad === 'EW'
      ? 'East–West: Heavy red-light queue (fixed timer holds cars).'
      : hoverRoad === 'NS'
      ? 'North–South: Light flow moving freely on green.'
      : 'Hover a road or click a signal to inspect traffic state.';

  return (
    <div className="slide-inner">
      <div>
        <span className="slide-kicker">01 • The Problem</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>Why Traffic Gets Stuck</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
        <p className="slide-subtitle" style={{ marginTop: 10 }}>
          Fixed equal-split signal timers cannot adapt when traffic demand changes direction.
        </p>
      </div>

      <div className="two-col" style={{ marginTop: 6, alignItems: 'center' }}>
        <div className="glass-card" style={{ padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: '#f59e0b' }}>
              ILLUSTRATIVE 4-WAY INTERSECTION
            </span>
            <span className="mono" style={{ fontSize: 10, color: '#94a3b8' }}>Fixed Timer</span>
          </div>

          <TrafficIntersection mode="problem" activePhase="NS" onHoverRoad={setHoverRoad} />

          <AnimatePresence mode="wait">
            <motion.div
              key={hoverRoad || 'default'}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="mono"
              style={{
                marginTop: 8,
                padding: '8px 12px',
                borderRadius: 10,
                background: 'rgba(6, 11, 22, 0.72)',
                border: '1px solid rgba(148,163,184,0.16)',
                fontSize: 11.5,
                color: hoverRoad === 'EW' ? '#f87171' : hoverRoad === 'NS' ? '#34d399' : '#94a3b8',
              }}
            >
              {roadLabel}
            </motion.div>
          </AnimatePresence>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {PROBLEMS.map((prob, idx) => {
            const isActive = activeId === prob.id;
            return (
              <motion.div
                key={prob.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.08 }}
              >
                <InteractiveCard
                  active={isActive}
                  accentColor={prob.color}
                  onClick={() => {
                    playSelect(soundOn);
                    setActiveId(prob.id);
                  }}
                  style={{ padding: '16px 18px', borderLeft: `3px solid ${prob.color}` }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, fontSize: 16, color: '#f8fafc' }}>{prob.title}</span>
                    <span className="mono" style={{ fontSize: 11, color: prob.color, fontWeight: 700 }}>
                      0{idx + 1}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 8 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        style={{ margin: 0, fontSize: 13.5, color: '#cbd5e1', lineHeight: 1.5, overflow: 'hidden' }}
                      >
                        {prob.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </InteractiveCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
