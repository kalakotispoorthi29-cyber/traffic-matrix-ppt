import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MatrixVisualizer from '../components/MatrixVisualizer';
import matrixShot from '../assets/matrix-lab.png';
import { MATH_CONCEPTS } from '../data/presentationData';
import { playSelect } from '../utils/sound';

export default function Slide06({ soundOn }) {
  const [activeId, setActiveId] = useState('matrices');
  const activeConcept = MATH_CONCEPTS.find((c) => c.id === activeId) || MATH_CONCEPTS[0];

  return (
    <div className="slide-inner">
      <div>
        <span className="slide-kicker">05 • Module 3 Mathematics</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>Mathematics Behind TrafficMatrix</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
      </div>

      <div className="two-col" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {MATH_CONCEPTS.map((c) => {
              const active = c.id === activeId;
              return (
                <motion.button
                  key={c.id}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  className="interactive-target"
                  onClick={() => {
                    playSelect(soundOn);
                    setActiveId(c.id);
                  }}
                  style={{
                    padding: '9px 14px',
                    borderRadius: 12,
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: active ? '#04101d' : '#e2e8f0',
                    background: active ? c.color : 'rgba(13, 22, 41, 0.78)',
                    border: `1px solid ${active ? c.color : 'rgba(148,163,184,0.2)'}`,
                    boxShadow: active ? `0 0 20px ${c.color}55` : 'none',
                  }}
                >
                  {c.name}
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeConcept.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="glass-card"
              style={{ padding: 18, borderColor: `${activeConcept.color}66` }}
            >
              <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: activeConcept.color }}>
                {activeConcept.name.toUpperCase()}
              </div>
              <div className="mono" style={{ marginTop: 8, fontSize: 20, fontWeight: 700, color: '#f8fafc' }}>
                {activeConcept.formula}
              </div>
              <p style={{ margin: '8px 0 0', fontSize: 13.5, color: '#cbd5e1', lineHeight: 1.5 }}>
                {activeConcept.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <MatrixVisualizer soundOn={soundOn} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="browser-frame" style={{ aspectRatio: '16 / 10' }}>
            <div className="browser-topbar">
              <span className="browser-dot" style={{ background: '#ef4444' }} />
              <span className="browser-dot" style={{ background: '#f59e0b' }} />
              <span className="browser-dot" style={{ background: '#10b981' }} />
              <span className="browser-url">traffic-matrix.vercel.app/matrix-lab  •  NumPy Verified</span>
            </div>
            <div className="browser-viewport">
              <img src={matrixShot} alt="Genuine screenshot of Matrix Computation Lab" />
            </div>
          </div>

          <div
            style={{
              padding: '12px 16px',
              borderRadius: 12,
              background: 'rgba(139, 92, 246, 0.1)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              fontSize: 12.5,
              color: '#e2e8f0',
              lineHeight: 1.45,
            }}
          >
            <strong style={{ color: '#c4b5fd' }}>Important Distinction:</strong> The Matrix Computation Lab demonstrates
            Module 3 operations for learning and NumPy verification. The live signal optimizer solves constrained green-time
            splits using <strong>SciPy SLSQP</strong>.
          </div>
        </div>
      </div>
    </div>
  );
}
