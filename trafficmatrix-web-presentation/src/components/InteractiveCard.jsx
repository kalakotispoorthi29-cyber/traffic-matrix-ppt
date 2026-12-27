import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function InteractiveCard({
  children,
  className = '',
  style = {},
  onClick,
  tiltMax = 5,
  active = false,
  accentColor = '#22d3ee',
}) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * tiltMax * 2,
      ry: (px - 0.5) * tiltMax * 2,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(e); } } : undefined}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        scale: active ? 1.02 : 1,
      }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className={`glass-card ${onClick ? 'interactive-target' : ''} ${className}`}
      style={{
        transformPerspective: 900,
        borderColor: active ? accentColor : undefined,
        boxShadow: active ? `0 0 32px ${accentColor}33, 0 20px 44px -18px rgba(0,0,0,0.85)` : undefined,
        overflow: 'hidden',
        ...style,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, ${accentColor}1c, transparent 70%)`,
          transition: 'opacity 0.2s ease',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>{children}</div>
    </motion.div>
  );
}
