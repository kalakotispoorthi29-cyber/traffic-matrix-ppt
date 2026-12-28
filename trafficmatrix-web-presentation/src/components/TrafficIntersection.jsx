import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Interactive 4-way SVG traffic intersection with responsive centered scaling.
 * Keeps all roads, signals, vehicles, and labels crisp and never clipped.
 */
export default function TrafficIntersection({
  mode = 'problem', // 'problem' | 'optimizer' | 'simulator'
  activePhase = 'NS', // 'NS' | 'EW'
  onTogglePhase,
  running = true,
  plan = 'baseline', // 'baseline' | 'alternative'
  onHoverRoad,
}) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTick((t) => (t + 1) % 1000), 65);
    return () => clearInterval(id);
  }, [running]);

  const nsGreen = activePhase === 'NS';
  const ewGreen = activePhase === 'EW';

  const ewQueueCount =
    mode === 'problem' ? 4 : mode === 'simulator' ? (plan === 'alternative' ? 2 : 4) : ewGreen ? 1 : 3;
  const nsQueueCount =
    mode === 'problem' ? 0 : mode === 'simulator' ? (plan === 'alternative' ? 2 : 1) : nsGreen ? 0 : 2;

  const carOffset = (tick * 2.2) % 320;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 420 300"
        preserveAspectRatio="xMidYMid meet"
        style={{ width: '100%', height: '100%', maxHeight: '100%', display: 'block' }}
        role="img"
        aria-label="Interactive four-way traffic intersection"
      >
        <defs>
          <filter id="glowGreen" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowRed" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground plate */}
        <rect x="6" y="6" width="408" height="288" rx="16" fill="rgba(7,13,26,0.9)" stroke="rgba(148,163,184,0.16)" />

        {/* Horizontal Road (E-W) */}
        <rect
          x="16"
          y="106"
          width="388"
          height="88"
          fill="#1b2638"
          className="interactive-target"
          onMouseEnter={() => onHoverRoad?.('EW')}
          onMouseLeave={() => onHoverRoad?.(null)}
        />
        {/* Vertical Road (N-S) */}
        <rect
          x="166"
          y="16"
          width="88"
          height="268"
          fill="#1b2638"
          className="interactive-target"
          onMouseEnter={() => onHoverRoad?.('NS')}
          onMouseLeave={() => onHoverRoad?.(null)}
        />
        {/* Center junction box */}
        <rect x="166" y="106" width="88" height="88" fill="#223047" />

        {/* Dashed lane dividers */}
        <line x1="24" y1="150" x2="156" y2="150" stroke="#475569" strokeWidth="2.2" strokeDasharray="9 9" />
        <line x1="264" y1="150" x2="396" y2="150" stroke="#475569" strokeWidth="2.2" strokeDasharray="9 9" />
        <line x1="210" y1="24" x2="210" y2="96" stroke="#475569" strokeWidth="2.2" strokeDasharray="9 9" />
        <line x1="210" y1="204" x2="210" y2="276" stroke="#475569" strokeWidth="2.2" strokeDasharray="9 9" />

        {/* Stop bars */}
        <rect x="166" y="100" width="88" height="3.5" fill="rgba(226,232,240,0.45)" />
        <rect x="166" y="196.5" width="88" height="3.5" fill="rgba(226,232,240,0.45)" />
        <rect x="160" y="106" width="3.5" height="88" fill="rgba(226,232,240,0.45)" />
        <rect x="256.5" y="106" width="3.5" height="88" fill="rgba(226,232,240,0.45)" />

        {/* Approach Labels */}
        <text x="210" y="34" textAnchor="middle" fill={nsGreen ? '#10b981' : '#f87171'} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'N • LIGHT' : 'N • P1'}
        </text>
        <text x="210" y="274" textAnchor="middle" fill={nsGreen ? '#10b981' : '#f87171'} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'S • LIGHT' : 'S • P1'}
        </text>
        <text x="26" y="96" fill={ewGreen ? '#10b981' : '#ef4444'} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'W • HEAVY QUEUE' : 'W • P2'}
        </text>
        <text x="394" y="96" textAnchor="end" fill={ewGreen ? '#10b981' : '#ef4444'} fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'E • HEAVY QUEUE' : 'E • P2'}
        </text>

        {/* Moving N-S cars */}
        {nsGreen && (
          <>
            <motion.rect x="180" y={22 + (carOffset % 236)} width="16" height="26" rx="4.5" fill="#22d3ee" />
            <motion.rect x="224" y={252 - (carOffset % 230)} width="16" height="26" rx="4.5" fill="#10b981" />
          </>
        )}

        {/* Moving E-W cars */}
        {ewGreen && (
          <>
            <rect x={22 + (carOffset % 350)} y="162" width="26" height="16" rx="4.5" fill="#38bdf8" />
            <rect x={372 - (carOffset % 350)} y="122" width="26" height="16" rx="4.5" fill="#8b5cf6" />
          </>
        )}

        {/* Queued N-S cars */}
        {!nsGreen &&
          Array.from({ length: nsQueueCount }).map((_, idx) => (
            <g key={`nsq-${idx}`}>
              <rect x="180" y={68 - idx * 30} width="16" height="24" rx="4.5" fill="#f59e0b" />
              <rect x="224" y={208 + idx * 30} width="16" height="24" rx="4.5" fill="#22d3ee" />
            </g>
          ))}

        {/* Queued E-W cars */}
        {!ewGreen &&
          Array.from({ length: ewQueueCount }).map((_, idx) => (
            <g key={`ewq-${idx}`}>
              <rect x={122 - idx * 32} y="162" width="26" height="16" rx="4.5" fill="#ef4444" />
              <rect x={272 + idx * 32} y="122" width="26" height="16" rx="4.5" fill="#f59e0b" />
            </g>
          ))}

        {/* Clickable Traffic Signals */}
        {[
          { cx: 270, cy: 92, active: nsGreen, label: 'NS' },
          { cx: 150, cy: 208, active: ewGreen, label: 'EW' },
          { cx: 270, cy: 208, active: ewGreen, label: 'EW' },
          { cx: 150, cy: 92, active: nsGreen, label: 'NS' },
        ].map((sig, i) => (
          <g
            key={i}
            className="interactive-target"
            onClick={() => onTogglePhase?.(sig.label)}
            style={{ cursor: onTogglePhase ? 'pointer' : 'default' }}
          >
            <circle cx={sig.cx} cy={sig.cy} r="11.5" fill="#090f1d" stroke="rgba(148,163,184,0.42)" strokeWidth="1.4" />
            <circle
              cx={sig.cx}
              cy={sig.cy}
              r="6.5"
              fill={sig.active ? '#10b981' : '#ef4444'}
              filter={sig.active ? 'url(#glowGreen)' : 'url(#glowRed)'}
              className="signal-glow"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
