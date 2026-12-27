import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Interactive 4-way SVG traffic intersection with:
 * - Hoverable roads showing live/illustrative status
 * - Clickable traffic lights switching active phase (P1: N-S, P2: E-W)
 * - Animated vehicles moving or queuing depending on signal state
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

  // Queued car counts vary naturally in simulator mode between baseline vs alternative
  const ewQueueCount =
    mode === 'problem' ? 4 : mode === 'simulator' ? (plan === 'alternative' ? 2 : 4) : ewGreen ? 1 : 3;
  const nsQueueCount =
    mode === 'problem' ? 0 : mode === 'simulator' ? (plan === 'alternative' ? 2 : 1) : nsGreen ? 0 : 2;

  const carOffset = (tick * 2.2) % 320;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 280 }}>
      <svg
        viewBox="0 0 420 340"
        style={{ width: '100%', height: '100%', display: 'block' }}
        role="img"
        aria-label="Interactive four-way traffic intersection"
      >
        <defs>
          <filter id="glowGreen" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="glowRed" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground plate */}
        <rect x="8" y="8" width="404" height="324" rx="18" fill="rgba(7,13,26,0.9)" stroke="rgba(148,163,184,0.18)" />

        {/* Horizontal Road (E-W) */}
        <rect
          x="18"
          y="122"
          width="384"
          height="96"
          fill="#1b2638"
          className="interactive-target"
          onMouseEnter={() => onHoverRoad?.('EW')}
          onMouseLeave={() => onHoverRoad?.(null)}
        />
        {/* Vertical Road (N-S) */}
        <rect
          x="162"
          y="18"
          width="96"
          height="304"
          fill="#1b2638"
          className="interactive-target"
          onMouseEnter={() => onHoverRoad?.('NS')}
          onMouseLeave={() => onHoverRoad?.(null)}
        />
        {/* Center junction box */}
        <rect x="162" y="122" width="96" height="96" fill="#223047" />

        {/* Dashed lane dividers */}
        <line x1="26" y1="170" x2="152" y2="170" stroke="#475569" strokeWidth="2.5" strokeDasharray="10 10" />
        <line x1="268" y1="170" x2="394" y2="170" stroke="#475569" strokeWidth="2.5" strokeDasharray="10 10" />
        <line x1="210" y1="26" x2="210" y2="112" stroke="#475569" strokeWidth="2.5" strokeDasharray="10 10" />
        <line x1="210" y1="228" x2="210" y2="314" stroke="#475569" strokeWidth="2.5" strokeDasharray="10 10" />

        {/* Stop bars */}
        <rect x="162" y="116" width="96" height="4" fill="rgba(226,232,240,0.45)" />
        <rect x="162" y="220" width="96" height="4" fill="rgba(226,232,240,0.45)" />
        <rect x="156" y="122" width="4" height="96" fill="rgba(226,232,240,0.45)" />
        <rect x="260" y="122" width="4" height="96" fill="rgba(226,232,240,0.45)" />

        {/* Approach Labels */}
        <text x="210" y="38" textAnchor="middle" fill={nsGreen ? '#10b981' : '#f87171'} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'N • LIGHT FLOW' : 'N • P1'}
        </text>
        <text x="210" y="314" textAnchor="middle" fill={nsGreen ? '#10b981' : '#f87171'} fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'S • LIGHT FLOW' : 'S • P1'}
        </text>
        <text x="30" y="112" fill={ewGreen ? '#10b981' : '#ef4444'} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'W • HEAVY QUEUE' : 'W • P2'}
        </text>
        <text x="390" y="112" textAnchor="end" fill={ewGreen ? '#10b981' : '#ef4444'} fontSize="10.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          {mode === 'problem' ? 'E • HEAVY QUEUE' : 'E • P2'}
        </text>

        {/* Moving N-S cars when NS is green */}
        {nsGreen && (
          <>
            <motion.rect
              x="178"
              y={22 + (carOffset % 276)}
              width="18"
              height="30"
              rx="5"
              fill="#22d3ee"
            />
            <motion.rect
              x="224"
              y={290 - (carOffset % 268)}
              width="18"
              height="30"
              rx="5"
              fill="#10b981"
            />
          </>
        )}

        {/* Moving E-W cars when EW is green */}
        {ewGreen && (
          <>
            <rect
              x={22 + (carOffset % 350)}
              y="182"
              width="30"
              height="18"
              rx="5"
              fill="#38bdf8"
            />
            <rect
              x={368 - (carOffset % 348)}
              y="140"
              width="30"
              height="18"
              rx="5"
              fill="#8b5cf6"
            />
          </>
        )}

        {/* Queued N-S cars when NS is red */}
        {!nsGreen &&
          Array.from({ length: nsQueueCount }).map((_, idx) => (
            <g key={`nsq-${idx}`}>
              <rect x="178" y={80 - idx * 36} width="18" height="28" rx="5" fill="#f59e0b" />
              <rect x="224" y={232 + idx * 36} width="18" height="28" rx="5" fill="#22d3ee" />
            </g>
          ))}

        {/* Queued E-W cars when EW is red */}
        {!ewGreen &&
          Array.from({ length: ewQueueCount }).map((_, idx) => (
            <g key={`ewq-${idx}`}>
              <rect x={118 - idx * 34} y="182" width="28" height="18" rx="5" fill="#ef4444" />
              <rect x={274 + idx * 34} y="140" width="28" height="18" rx="5" fill="#f59e0b" />
            </g>
          ))}

        {/* Clickable Traffic Signals */}
        {[
          { cx: 274, cy: 108, active: nsGreen, label: 'NS' },
          { cx: 146, cy: 234, active: ewGreen, label: 'EW' },
          { cx: 274, cy: 234, active: ewGreen, label: 'EW' },
          { cx: 146, cy: 108, active: nsGreen, label: 'NS' },
        ].map((sig, i) => (
          <g
            key={i}
            className="interactive-target"
            onClick={() => onTogglePhase?.(sig.label)}
            style={{ cursor: onTogglePhase ? 'pointer' : 'default' }}
          >
            <circle cx={sig.cx} cy={sig.cy} r="13" fill="#090f1d" stroke="rgba(148,163,184,0.4)" strokeWidth="1.5" />
            <circle
              cx={sig.cx}
              cy={sig.cy}
              r="7.5"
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
