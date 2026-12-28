import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InteractiveCard from '../components/InteractiveCard';
import { TECH_STACK } from '../data/presentationData';
import { playSelect } from '../utils/sound';

export default function Slide10({ soundOn }) {
  const [selected, setSelected] = useState({
    name: 'SciPy',
    role: 'Runs SLSQP constrained optimization to compute recommended green-time splits.',
    color: '#8b5cf6',
    group: 'Mathematics',
  });

  return (
    <div className="slide-inner">
      <div className="slide-header">
        <span className="slide-kicker">09 • Technology Stack</span>
        <h2 className="slide-title">Powered by Modern Technology</h2>
        <div className="title-accent-bar" />
        <p className="slide-subtitle">
          Click any technology badge to reveal its exact role inside TrafficMatrix.
        </p>
      </div>

      <div className="slide-body" style={{ gap: 'var(--gap-md)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 'var(--gap-sm)', alignItems: 'stretch' }}>
          {TECH_STACK.map((grp, gIdx) => (
            <motion.div
              key={grp.group}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gIdx * 0.06 }}
              className="glass-card"
              style={{
                padding: 'clamp(12px, 1.6vh, 18px) clamp(10px, 1vw, 15px)',
                borderTop: `3px solid ${grp.color}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--gap-sm)',
              }}
            >
              <div className="mono" style={{ fontSize: 10, fontWeight: 700, color: grp.color, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                {grp.group}
              </div>
              {grp.items.map((item) => {
                const active = selected.name === item.name;
                return (
                  <InteractiveCard
                    key={item.name}
                    active={active}
                    accentColor={grp.color}
                    onClick={() => {
                      playSelect(soundOn);
                      setSelected({ ...item, color: grp.color, group: grp.group });
                    }}
                    style={{ padding: 'clamp(10px, 1.4vh, 15px) 10px', background: 'rgba(6, 11, 22, 0.72)' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 7 }}>
                      <div
                        className="mono"
                        style={{
                          width: 'clamp(38px, 5.2vh, 48px)',
                          height: 'clamp(38px, 5.2vh, 48px)',
                          borderRadius: 12,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 700,
                          fontSize: 15,
                          color: grp.color,
                          background: `${grp.color}18`,
                          border: `1.5px solid ${grp.color}66`,
                        }}
                      >
                        {item.code}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 'clamp(12.5px, 1vw, 14.5px)', color: '#f8fafc' }}>
                        {item.name}
                      </div>
                    </div>
                  </InteractiveCard>
                );
              })}
            </motion.div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.name}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className="glass-card"
            style={{
              padding: 'clamp(12px, 1.5vh, 16px) 20px',
              borderColor: `${selected.color}66`,
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <span
              className="mono"
              style={{
                padding: '5px 11px',
                borderRadius: 9,
                fontSize: 11,
                fontWeight: 700,
                color: selected.color,
                background: `${selected.color}1a`,
                border: `1px solid ${selected.color}55`,
                whiteSpace: 'nowrap',
              }}
            >
              {selected.group} • {selected.name}
            </span>
            <span style={{ fontSize: 'clamp(12px, 0.98vw, 14px)', color: '#e2e8f0' }}>{selected.role}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
