import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Cpu, Sliders, Play, ArrowRight } from 'lucide-react';
import InteractiveCard from '../components/InteractiveCard';
import { WORKFLOW_STAGES } from '../data/presentationData';
import { playSelect } from '../utils/sound';

const STAGE_ICONS = [Eye, Cpu, Sliders, Play];

export default function Slide03({ soundOn }) {
  const [selected, setSelected] = useState(0);
  const currentStage = WORKFLOW_STAGES[selected];

  return (
    <div className="slide-inner">
      <div className="slide-header">
        <span className="slide-kicker">02 • Our Solution</span>
        <h2 className="slide-title">
          From Traffic Data to <span className="gradient-text">Smarter Decisions</span>
        </h2>
        <div className="title-accent-bar" />
        <p className="slide-subtitle">
          Click any stage to explore how TrafficMatrix moves from raw observation to testable simulation.
        </p>
      </div>

      <div className="slide-body" style={{ gap: 'var(--gap-md)' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr)',
            gap: 'clamp(6px, 0.9vw, 12px)',
            alignItems: 'stretch',
          }}
        >
          {WORKFLOW_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx];
            const active = idx === selected;
            return (
              <div key={stage.id} style={{ display: 'contents' }}>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <InteractiveCard
                    active={active}
                    accentColor={stage.color}
                    onClick={() => {
                      playSelect(soundOn);
                      setSelected(idx);
                    }}
                    style={{
                      padding: 'clamp(14px, 2.2vh, 24px) clamp(12px, 1.3vw, 20px)',
                      height: '100%',
                      borderTop: `3px solid ${stage.color}`,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: stage.color }}>
                        {stage.num}
                      </span>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 10,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: `${stage.color}1a`,
                          border: `1px solid ${stage.color}55`,
                        }}
                      >
                        <Icon size={17} color={stage.color} />
                      </div>
                    </div>
                    <div style={{ marginTop: 'clamp(10px, 2vh, 20px)', fontFamily: 'var(--font-display)', fontSize: 'clamp(18px, 1.65vw, 23px)', fontWeight: 700 }}>
                      {stage.verb}
                    </div>
                    <div style={{ marginTop: 4, fontSize: 'clamp(11.5px, 0.95vw, 13px)', color: stage.color, fontWeight: 600 }}>
                      {stage.short}
                    </div>
                  </InteractiveCard>
                </motion.div>

                {idx < 3 && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.div
                      animate={{
                        x: idx === selected ? [0, 4, 0] : 0,
                        color: idx < selected ? '#10b981' : idx === selected ? stage.color : '#475569',
                      }}
                      transition={{ duration: 0.9, repeat: idx === selected ? Infinity : 0 }}
                    >
                      <ArrowRight size={20} />
                    </motion.div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStage.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="glass-card"
            style={{
              padding: 'clamp(14px, 2vh, 22px) clamp(16px, 2vw, 26px)',
              borderColor: `${currentStage.color}66`,
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1.45fr) minmax(0, 1fr)',
              gap: 'clamp(14px, 1.8vw, 22px)',
              alignItems: 'center',
            }}
          >
            <div>
              <div className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: currentStage.color }}>
                STAGE {currentStage.num} • {currentStage.verb}
              </div>
              <p style={{ margin: '7px 0 0', fontSize: 'clamp(13px, 1.05vw, 15px)', color: '#e2e8f0', lineHeight: 1.5 }}>
                {currentStage.detail}
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
              {currentStage.points.map((pt) => (
                <div
                  key={pt}
                  className="mono"
                  style={{
                    fontSize: 'clamp(10.5px, 0.85vw, 12px)',
                    color: '#cbd5e1',
                    padding: '6px 11px',
                    borderRadius: 9,
                    background: 'rgba(6, 11, 22, 0.65)',
                    border: `1px solid ${currentStage.color}33`,
                  }}
                >
                  ▸ {pt}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
