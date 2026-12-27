import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Rocket } from 'lucide-react';
import { CURRENT_CAPABILITIES, FUTURE_SCOPE } from '../data/presentationData';
import { playSelect } from '../utils/sound';

export default function Slide11({ soundOn }) {
  const [openCur, setOpenCur] = useState(0);
  const [openFut, setOpenFut] = useState(0);

  return (
    <div className="slide-inner">
      <div>
        <span className="slide-kicker">10 • Impact &amp; Future Scope</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>
          What We Built. <span className="gradient-text">What Comes Next.</span>
        </h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
      </div>

      <div className="two-col-equal">
        {/* Implemented Today */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          style={{ padding: 20, borderTop: '3px solid #10b981' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <CheckCircle2 size={20} color="#10b981" />
            <div>
              <div className="mono" style={{ fontSize: 10, color: '#10b981', fontWeight: 700 }}>IMPLEMENTED TODAY</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Current Capabilities</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CURRENT_CAPABILITIES.map((item, idx) => {
              const open = openCur === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  className="interactive-target"
                  onClick={() => {
                    playSelect(soundOn);
                    setOpenCur(open ? -1 : idx);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: open ? 'rgba(16,185,129,0.14)' : 'rgba(6,11,22,0.58)',
                    border: `1px solid ${open ? '#10b981' : 'rgba(148,163,184,0.14)'}`,
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: '#f8fafc' }}>✓ {item.title}</div>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ fontSize: 12, color: '#cbd5e1', marginTop: 4, overflow: 'hidden', lineHeight: 1.45 }}
                      >
                        {item.desc}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Future Possibilities */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          style={{ padding: 20, borderTop: '3px solid #8b5cf6' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <Rocket size={20} color="#a78bfa" />
            <div>
              <div className="mono" style={{ fontSize: 10, color: '#a78bfa', fontWeight: 700 }}>PLANNED ROADMAP</div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>Future Possibilities</div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {FUTURE_SCOPE.map((item, idx) => {
              const open = openFut === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  className="interactive-target"
                  onClick={() => {
                    playSelect(soundOn);
                    setOpenFut(open ? -1 : idx);
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: open ? 'rgba(139,92,246,0.16)' : 'rgba(6,11,22,0.58)',
                    border: `1px solid ${open ? '#a78bfa' : 'rgba(148,163,184,0.14)'}`,
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: 13.5, color: '#f8fafc' }}>→ {item.title}</div>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        style={{ fontSize: 12, color: '#cbd5e1', marginTop: 4, overflow: 'hidden', lineHeight: 1.45 }}
                      >
                        {item.desc}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
