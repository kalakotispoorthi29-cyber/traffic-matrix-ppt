import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const trailsRef = useRef([]);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    const trailPts = Array.from({ length: 6 }, () => ({ x: pos.x, y: pos.y }));
    let rafId;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${pos.x}px`;
        dotRef.current.style.top = `${pos.y}px`;
      }
      if (glowRef.current) {
        glowRef.current.style.left = `${pos.x}px`;
        glowRef.current.style.top = `${pos.y}px`;
      }
      const target = e.target;
      const isInteractive = Boolean(
        target?.closest?.('button, a, [role="button"], .interactive-target')
      );
      setHovered(isInteractive);
    };

    const animate = () => {
      ring.x += (pos.x - ring.x) * 0.16;
      ring.y += (pos.y - ring.y) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.left = `${ring.x}px`;
        ringRef.current.style.top = `${ring.y}px`;
      }

      let prevX = pos.x;
      let prevY = pos.y;
      trailPts.forEach((pt, idx) => {
        pt.x += (prevX - pt.x) * 0.28;
        pt.y += (prevY - pt.y) * 0.28;
        const el = trailsRef.current[idx];
        if (el) {
          el.style.left = `${pt.x}px`;
          el.style.top = `${pt.y}px`;
          el.style.opacity = String(Math.max(0, 0.34 - idx * 0.05));
          el.style.transform = `translate(-50%, -50%) scale(${1 - idx * 0.12})`;
        }
        prevX = pt.x;
        prevY = pt.y;
      });
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(animate);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          ref={(el) => { trailsRef.current[idx] = el; }}
          className="cursor-trail"
          aria-hidden="true"
        />
      ))}
      <div ref={ringRef} className={`cursor-ring${hovered ? ' hovered' : ''}`} aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
