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
      <div>
        <span className="slide-kicker">02 • Our Solution</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>
          From Traffic Data to <span className="gradient-text">Smarter Decisions</span>
        </h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
        <p className="slide-subtitle" style={{ marginTop: 10 }}>
          Click any stage to explore how TrafficMatrix moves from raw observation to testable simulation.
        </p>
      </div>

      {/* Four interactive workflow stages */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto 1fr auto 1fr',
          gap: 10,
          alignItems: 'stretch',
          marginTop: 10,
        }}
      >
        {WORKFLOW_STAGES.map((stage, idx) => {
          const Icon = STAGE_ICONS[idx];
          const active = idx === selected;
          return (
            <div key={stage.id} style={{ display: 'contents' }}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.09 }}
              >
                <InteractiveCard
                  active={active}
                  accentColor={stage.color}
                  onClick={() => {
                    playSelect(soundOn);
                    setSelected(idx);
                  }}
                  style={{
                    padding: '22px 18px',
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
                        width: 36,
                        height: 36,
                        borderRadius: 10,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `${stage.color}1a`,
                        border: `1px solid ${stage.color}55`,
                      }}
                    >
                      <Icon size={18} color={stage.color} />
                    </div>
                  </div>
                  <div style={{ marginTop: 18, fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700 }}>
                    {stage.verb}
                  </div>
                  <div style={{ marginTop: 4, fontSize: 13, color: stage.color, fontWeight: 600 }}>
                    {stage.short}
                  </div>
                </InteractiveCard>
              </motion.div>

              {idx < 3 && (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <motion.div
                    animate={{
                      x: idx === selected ? [0, 5, 0] : 0,
                      color: idx < selected ? '#10b981' : idx === selected ? stage.color : '#475569',
                    }}
                    transition={{ duration: 0.9, repeat: idx === selected ? Infinity : 0 }}
                  >
                    <ArrowRight size={22} />
                  </motion.div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Expandable detail banner */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStage.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="glass-card"
          style={{
            padding: '20px 24px',
            borderColor: `${currentStage.color}66`,
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
            gap: 20,
            alignItems: 'center',
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: 11, fontWeight: 700, color: currentStage.color }}>
              STAGE {currentStage.num}  •  {currentStage.verb}
            </div>
            <p style={{ margin: '8px 0 0', fontSize: 15, color: '#e2e8f0', lineHeight: 1.55 }}>
              {currentStage.detail}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {currentStage.points.map((pt) => (
              <div
                key={pt}
                className="mono"
                style={{
                  fontSize: 12,
                  color: '#cbd5e1',
                  padding: '7px 12px',
                  borderRadius: 10,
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
  );
}
