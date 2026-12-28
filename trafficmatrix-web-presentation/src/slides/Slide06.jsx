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
      <div className="slide-header">
        <span className="slide-kicker">05 • Module 3 Mathematics</span>
        <h2 className="slide-title">Mathematics Behind TrafficMatrix</h2>
        <div className="title-accent-bar" />
      </div>

      <div className="slide-body">
        <div className="two-col" style={{ alignItems: 'stretch' }}>
          <div className="col-stack" style={{ justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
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
                      padding: 'clamp(6px, 0.85vh, 8px) clamp(9px, 0.9vw, 12px)',
                      borderRadius: 10,
                      fontSize: 'clamp(10.5px, 0.85vw, 12px)',
                      fontWeight: 600,
                      color: active ? '#04101d' : '#e2e8f0',
                      background: active ? c.color : 'rgba(13, 22, 41, 0.78)',
                      border: `1px solid ${active ? c.color : 'rgba(148,163,184,0.2)'}`,
                      boxShadow: active ? `0 0 16px ${c.color}48` : 'none',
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
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="glass-card"
                style={{ padding: 'clamp(11px, 1.4vh, 16px) 16px', borderColor: `${activeConcept.color}66` }}
              >
                <div className="mono" style={{ fontSize: 10, fontWeight: 700, color: activeConcept.color }}>
                  {activeConcept.name.toUpperCase()}
                </div>
                <div className="mono" style={{ marginTop: 4, fontSize: 'clamp(15px, 1.35vw, 19px)', fontWeight: 700, color: '#f8fafc' }}>
                  {activeConcept.formula}
                </div>
                <p style={{ margin: '5px 0 0', fontSize: 'clamp(11.5px, 0.9vw, 13px)', color: '#cbd5e1', lineHeight: 1.42 }}>
                  {activeConcept.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            <MatrixVisualizer soundOn={soundOn} />
          </div>

          <div className="col-stack" style={{ justifyContent: 'center' }}>
            <div className="browser-frame" style={{ flex: '1 1 auto', minHeight: 0 }}>
              <div className="browser-topbar">
                <span className="browser-dot" style={{ background: '#ef4444' }} />
                <span className="browser-dot" style={{ background: '#f59e0b' }} />
                <span className="browser-dot" style={{ background: '#10b981' }} />
                <span className="browser-url">traffic-matrix.vercel.app/matrix-lab • NumPy Verified</span>
              </div>
              <div className="browser-viewport">
                <img src={matrixShot} alt="Genuine screenshot of Matrix Computation Lab" />
              </div>
            </div>

            <div
              className="info-banner"
              style={{
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px solid rgba(139, 92, 246, 0.38)',
                color: '#e2e8f0',
              }}
            >
              <span>
                <strong style={{ color: '#c4b5fd' }}>Important Distinction:</strong> The Matrix Computation Lab
                demonstrates Module 3 operations for learning &amp; NumPy verification. The live signal optimizer uses{' '}
                <strong>SciPy SLSQP</strong>.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
