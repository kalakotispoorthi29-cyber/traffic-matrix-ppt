import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Monitor,
  Server,
  MapPin,
  Cpu,
  Sigma,
  PlaySquare,
  BarChart3,
  ArrowRight,
  ArrowDown,
} from 'lucide-react';
import { ARCH_NODES } from '../data/presentationData';
import { playSelect } from '../utils/sound';

const ICONS = {
  user: User,
  frontend: Monitor,
  backend: Server,
  data: MapPin,
  processing: Cpu,
  math: Sigma,
  sim: PlaySquare,
  analytics: BarChart3,
};

export default function ArchitectureDiagram({ selectedId, onSelect, soundOn }) {
  const activeNode = ARCH_NODES.find((n) => n.id === selectedId) || ARCH_NODES[5];

  const handlePick = (id) => {
    playSelect(soundOn);
    onSelect(id);
  };

  const renderRow = (nodes, startDelay, arrowColor) => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr)',
        gap: 'clamp(6px, 0.8vw, 12px)',
        alignItems: 'stretch',
      }}
    >
      {nodes.map((node, idx) => {
        const Icon = ICONS[node.id];
        const active = node.id === selectedId;
        return (
          <div key={node.id} style={{ display: 'contents' }}>
            <motion.button
              type="button"
              className="glass-card interactive-target"
              onClick={() => handlePick(node.id)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, scale: active ? 1.02 : 1 }}
              transition={{ delay: startDelay + idx * 0.06, type: 'spring', stiffness: 260, damping: 22 }}
              style={{
                padding: 'clamp(10px, 1.4vh, 16px) clamp(10px, 1.1vw, 16px)',
                textAlign: 'left',
                borderColor: active ? node.color : undefined,
                boxShadow: active ? `0 0 24px ${node.color}34` : undefined,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 6,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 9.5, color: node.color, fontWeight: 700 }}>
                  LAYER {node.layer}
                </span>
                <Icon size={16} color={node.color} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 'clamp(12.5px, 1.05vw, 15px)', color: '#f8fafc' }}>
                  {node.title}
                </div>
                <div style={{ fontSize: 'clamp(10.5px, 0.82vw, 12px)', color: '#94a3b8', marginTop: 2 }}>
                  {node.sub}
                </div>
              </div>
            </motion.button>
            {idx < 3 && (
              <div style={{ display: 'flex', alignItems: 'center', color: arrowColor }}>
                <ArrowRight size={16} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(8px, 1.4vh, 14px)', width: '100%' }}>
      {renderRow(ARCH_NODES.slice(0, 4), 0.04, '#22d3ee')}

      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: '11%' }}>
        <motion.div
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ color: '#22d3ee', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <span className="mono" style={{ fontSize: 9.5, color: '#94a3b8' }}>Data Flow</span>
          <ArrowDown size={15} />
        </motion.div>
      </div>

      {renderRow(ARCH_NODES.slice(4, 8), 0.24, '#8b5cf6')}

      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="glass-card"
          style={{
            padding: 'clamp(10px, 1.3vh, 14px) 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            borderColor: `${activeNode.color}66`,
          }}
        >
          <span
            className="mono"
            style={{
              padding: '5px 10px',
              borderRadius: 9,
              fontSize: 10.5,
              fontWeight: 700,
              color: activeNode.color,
              background: `${activeNode.color}18`,
              border: `1px solid ${activeNode.color}44`,
              whiteSpace: 'nowrap',
            }}
          >
            {activeNode.layer} • {activeNode.title}
          </span>
          <span style={{ fontSize: 'clamp(11.5px, 0.95vw, 13.5px)', color: '#cbd5e1', lineHeight: 1.42 }}>
            {activeNode.role}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
