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
      : 'Hover over roads to inspect traffic condition.';

  return (
    <div className="slide-inner">
      <div className="slide-header">
        <span className="slide-kicker">01 • The Problem</span>
        <h2 className="slide-title">Why Traffic Gets Stuck</h2>
        <div className="title-accent-bar" />
        <p className="slide-subtitle">
          Fixed equal-split signal timers cannot adapt when traffic demand changes direction.
        </p>
      </div>

      <div className="slide-body">
        <div className="two-col" style={{ alignItems: 'stretch' }}>
          <div
            className="glass-card"
            style={{
              padding: 'var(--card-pad)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              height: '100%',
            }}
          >
            <div style={{ flex: '0 0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: 10, fontWeight: 700, color: '#f59e0b' }}>
                ILLUSTRATIVE 4-WAY INTERSECTION
              </span>
              <span className="mono" style={{ fontSize: 9.5, color: '#94a3b8' }}>Fixed Timer</span>
            </div>

            <div style={{ flex: '1 1 auto', minHeight: 0 }}>
              <TrafficIntersection mode="problem" activePhase="NS" onHoverRoad={setHoverRoad} />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={hoverRoad || 'default'}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                className="mono"
                style={{
                  flex: '0 0 auto',
                  padding: '7px 11px',
                  borderRadius: 9,
                  background: 'rgba(6, 11, 22, 0.72)',
                  border: '1px solid rgba(148,163,184,0.16)',
                  fontSize: 11,
                  color: hoverRoad === 'EW' ? '#f87171' : hoverRoad === 'NS' ? '#34d399' : '#94a3b8',
                }}
              >
                {roadLabel}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="col-stack" style={{ justifyContent: 'center', gap: 'var(--gap-sm)' }}>
            {PROBLEMS.map((prob, idx) => {
              const isActive = activeId === prob.id;
              return (
                <motion.div
                  key={prob.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.06 }}
                >
                  <InteractiveCard
                    active={isActive}
                    accentColor={prob.color}
                    onClick={() => {
                      playSelect(soundOn);
                      setActiveId(prob.id);
                    }}
                    style={{ padding: 'clamp(12px, 1.6vh, 17px) 18px', borderLeft: `3px solid ${prob.color}` }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontWeight: 700, fontSize: 'clamp(14px, 1.15vw, 16px)', color: '#f8fafc' }}>
                        {prob.title}
                      </span>
                      <span className="mono" style={{ fontSize: 11, color: prob.color, fontWeight: 700 }}>
                        0{idx + 1}
                      </span>
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          style={{ margin: 0, fontSize: 'clamp(12px, 0.95vw, 13.5px)', color: '#cbd5e1', lineHeight: 1.45, overflow: 'hidden' }}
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
    </div>
  );
}
