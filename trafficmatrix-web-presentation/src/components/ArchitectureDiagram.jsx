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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Row 1 (Left → Right) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto 1fr auto 1fr',
          gap: 10,
          alignItems: 'center',
        }}
      >
        {ARCH_NODES.slice(0, 4).map((node, idx) => {
          const Icon = ICONS[node.id];
          const active = node.id === selectedId;
          return (
            <div key={node.id} style={{ display: 'contents' }}>
              <motion.button
                type="button"
                className="glass-card interactive-target"
                onClick={() => handlePick(node.id)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, scale: active ? 1.03 : 1 }}
                transition={{ delay: idx * 0.08, type: 'spring', stiffness: 260, damping: 22 }}
                style={{
                  padding: '14px 14px',
                  textAlign: 'left',
                  borderColor: active ? node.color : undefined,
                  boxShadow: active ? `0 0 28px ${node.color}38` : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span className="mono" style={{ fontSize: 10, color: node.color, fontWeight: 700 }}>
                    LAYER {node.layer}
                  </span>
                  <Icon size={17} color={node.color} />
                </div>
                <div style={{ fontWeight: 700, fontSize: 14.5, color: '#f8fafc' }}>{node.title}</div>
                <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>{node.sub}</div>
              </motion.button>
              {idx < 3 && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.15 + idx * 0.08 }}
                  style={{ color: '#22d3ee', display: 'flex' }}
                >
                  <ArrowRight size={18} />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Turn-around connector on right */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingRight: '10%' }}>
        <motion.div
          animate={{ y: [0, 4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{ color: '#22d3ee', display: 'flex', alignItems: 'center', gap: 6 }}
        >
          <span className="mono" style={{ fontSize: 10, color: '#94a3b8' }}>Live Flow</span>
          <ArrowDown size={18} />
        </motion.div>
      </div>

      {/* Row 2 (Right → Left logically shown clearly left-to-right for readability) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr auto 1fr auto 1fr',
          gap: 10,
          alignItems: 'center',
        }}
      >
        {ARCH_NODES.slice(4, 8).map((node, idx) => {
          const Icon = ICONS[node.id];
          const active = node.id === selectedId;
          return (
            <div key={node.id} style={{ display: 'contents' }}>
              <motion.button
                type="button"
                className="glass-card interactive-target"
                onClick={() => handlePick(node.id)}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, scale: active ? 1.03 : 1 }}
                transition={{ delay: 0.35 + idx * 0.08, type: 'spring', stiffness: 260, damping: 22 }}
                style={{
                  padding: '14px 14px',
                  textAlign: 'left',
                  borderColor: active ? node.color : undefined,
                  boxShadow: active ? `0 0 28px ${node.color}38` : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span className="mono" style={{ fontSize: 10, color: node.color, fontWeight: 700 }}>
                    LAYER {node.layer}
                  </span>
                  <Icon size={17} color={node.color} />
                </div>
                <div style={{ fontWeight: 700, fontSize: 14.5, color: '#f8fafc' }}>{node.title}</div>
                <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>{node.sub}</div>
              </motion.button>
              {idx < 3 && (
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.45 + idx * 0.08 }}
                  style={{ color: '#8b5cf6', display: 'flex' }}
                >
                  <ArrowRight size={18} />
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Component Info Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="glass-card"
          style={{
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            borderColor: `${activeNode.color}66`,
          }}
        >
          <span
            className="mono"
            style={{
              padding: '6px 10px',
              borderRadius: 10,
              fontSize: 11,
              fontWeight: 700,
              color: activeNode.color,
              background: `${activeNode.color}18`,
              border: `1px solid ${activeNode.color}44`,
              whiteSpace: 'nowrap',
            }}
          >
            {activeNode.layer} • {activeNode.title}
          </span>
          <span style={{ fontSize: 13.5, color: '#cbd5e1', lineHeight: 1.45 }}>
            {activeNode.role}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
