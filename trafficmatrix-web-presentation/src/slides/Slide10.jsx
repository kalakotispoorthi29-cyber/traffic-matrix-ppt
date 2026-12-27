import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InteractiveCard from '../components/InteractiveCard';
import { TECH_STACK } from '../data/presentationData';
import { playSelect } from '../utils/sound';

export default function Slide10({ soundOn }) {
  const [selected, setSelected] = useState({ name: 'SciPy', role: 'Runs SLSQP constrained optimization to compute recommended green-time splits.', color: '#8b5cf6', group: 'Mathematics' });

  return (
    <div className="slide-inner">
      <div>
        <span className="slide-kicker">09 • Technology Stack</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>Powered by Modern Technology</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
        <p className="slide-subtitle" style={{ marginTop: 10 }}>
          Click any technology badge to reveal its exact role inside TrafficMatrix.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: 14 }}>
        {TECH_STACK.map((grp, gIdx) => (
          <motion.div
            key={grp.group}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gIdx * 0.08 }}
            className="glass-card"
            style={{ padding: 16, borderTop: `3px solid ${grp.color}`, display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <div className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: grp.color, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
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
                  style={{ padding: '14px 12px', background: 'rgba(6, 11, 22, 0.72)' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 8 }}>
                    <div
                      className="mono"
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: 16,
                        color: grp.color,
                        background: `${grp.color}18`,
                        border: `1.5px solid ${grp.color}66`,
                      }}
                    >
                      {item.code}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14.5, color: '#f8fafc' }}>{item.name}</div>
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
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="glass-card"
          style={{ padding: '16px 22px', borderColor: `${selected.color}66`, display: 'flex', alignItems: 'center', gap: 16 }}
        >
          <span
            className="mono"
            style={{
              padding: '6px 12px',
              borderRadius: 10,
              fontSize: 11.5,
              fontWeight: 700,
              color: selected.color,
              background: `${selected.color}1a`,
              border: `1px solid ${selected.color}55`,
              whiteSpace: 'nowrap',
            }}
          >
            {selected.group}  •  {selected.name}
          </span>
          <span style={{ fontSize: 14, color: '#e2e8f0' }}>{selected.role}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
