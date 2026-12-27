import { useState } from 'react';
import { motion } from 'framer-motion';
import { DEMAND_MATRIX } from '../data/presentationData';
import { playSelect } from '../utils/sound';

export default function MatrixVisualizer({ soundOn }) {
  const [selectedCell, setSelectedCell] = useState({ r: 2, c: 0 }); // Peak East row default

  const activeRow = DEMAND_MATRIX.rows[selectedCell.r];
  const activeCol = DEMAND_MATRIX.cols[selectedCell.c];
  const activeVal = activeRow.values[selectedCell.c];

  return (
    <div className="glass-card" style={{ padding: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 10, flexWrap: 'wrap' }}>
        <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: '#22d3ee', letterSpacing: '0.06em' }}>
          INTERACTIVE DEMAND MATRIX  D (4×2)
        </span>
        <span className="mono" style={{ fontSize: 10, color: '#94a3b8' }}>
          Simulated veh/hr • Click any cell
        </span>
      </div>

      {/* Column headers */}
      <div style={{ display: 'grid', gridTemplateColumns: '48px 1fr 1fr', gap: 10, marginBottom: 8 }}>
        <div />
        {DEMAND_MATRIX.cols.map((c, ci) => (
          <div
            key={c}
            className="mono"
            style={{
              textAlign: 'center',
              fontSize: 11,
              color: selectedCell.c === ci ? '#22d3ee' : '#94a3b8',
              fontWeight: selectedCell.c === ci ? 700 : 500,
            }}
          >
            {c}
          </div>
        ))}
      </div>

      {/* Matrix rows */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {DEMAND_MATRIX.rows.map((row, ri) => (
          <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '48px 1fr 1fr', gap: 10, alignItems: 'center' }}>
            <div
              className="mono"
              style={{
                textAlign: 'center',
                fontWeight: 700,
                fontSize: 13,
                color: selectedCell.r === ri ? '#22d3ee' : '#cbd5e1',
              }}
            >
              {row.label}
            </div>
            {row.values.map((val, ci) => {
              const isSelected = selectedCell.r === ri && selectedCell.c === ci;
              const isCross = selectedCell.r === ri || selectedCell.c === ci;
              return (
                <motion.button
                  key={`${ri}-${ci}`}
                  type="button"
                  className="interactive-target mono"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: isSelected ? 1.05 : 1 }}
                  transition={{ delay: 0.05 * (ri * 2 + ci), type: 'spring', stiffness: 260, damping: 20 }}
                  onClick={() => {
                    playSelect(soundOn);
                    setSelectedCell({ r: ri, c: ci });
                  }}
                  style={{
                    padding: '10px 8px',
                    borderRadius: 10,
                    fontSize: 15,
                    fontWeight: isSelected ? 700 : 500,
                    color: isSelected ? '#22d3ee' : '#f8fafc',
                    background: isSelected
                      ? 'rgba(34, 211, 238, 0.2)'
                      : isCross
                      ? 'rgba(59, 130, 246, 0.12)'
                      : 'rgba(6, 11, 22, 0.72)',
                    border: `1px solid ${isSelected ? '#22d3ee' : isCross ? 'rgba(59,130,246,0.45)' : 'rgba(148,163,184,0.16)'}`,
                    boxShadow: isSelected ? '0 0 20px rgba(34,211,238,0.28)' : 'none',
                  }}
                >
                  {val}
                </motion.button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Selected cell inspector */}
      <motion.div
        key={`${selectedCell.r}-${selectedCell.c}`}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          marginTop: 14,
          padding: '10px 14px',
          borderRadius: 12,
          background: 'rgba(6, 11, 22, 0.65)',
          border: '1px solid rgba(34, 211, 238, 0.25)',
          fontSize: 12.5,
          color: '#cbd5e1',
          lineHeight: 1.45,
        }}
      >
        <span className="mono" style={{ color: '#22d3ee', fontWeight: 700 }}>
          D[{selectedCell.r + 1},{selectedCell.c + 1}] = {activeVal} veh/hr
        </span>{' '}
        — {activeRow.name} ({activeCol}). {activeRow.note}.
      </motion.div>
    </div>
  );
}
