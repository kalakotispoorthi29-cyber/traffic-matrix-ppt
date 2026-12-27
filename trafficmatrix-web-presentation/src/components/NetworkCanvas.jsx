import { useEffect, useRef } from 'react';

// Futuristic animated Indian-inspired road network canvas with moving vehicle lights
// and interactive cursor route illumination.
export default function NetworkCanvas({ intensity = 1, interactive = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const pointer = { x: w * 0.5, y: h * 0.5, active: false };

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    const onMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    window.addEventListener('resize', onResize);
    if (interactive) window.addEventListener('mousemove', onMove, { passive: true });

    // Normalized nodes roughly echoing major Indian city corridors (visual metaphor)
    const rawNodes = [
      { nx: 0.28, ny: 0.24, label: 'Delhi NCR' },
      { nx: 0.19, ny: 0.36, label: 'Jaipur' },
      { nx: 0.15, ny: 0.50, label: 'Ahmedabad' },
      { nx: 0.22, ny: 0.62, label: 'Mumbai' },
      { nx: 0.29, ny: 0.72, label: 'Pune' },
      { nx: 0.42, ny: 0.74, label: 'Hyderabad' },
      { nx: 0.38, ny: 0.86, label: 'Bengaluru' },
      { nx: 0.54, ny: 0.84, label: 'Chennai' },
      { nx: 0.52, ny: 0.52, label: 'Nagpur' },
      { nx: 0.70, ny: 0.44, label: 'Kolkata' },
      { nx: 0.62, ny: 0.26, label: 'Lucknow' },
      { nx: 0.82, ny: 0.28, label: 'Guwahati' },
      { nx: 0.86, ny: 0.62, label: 'Hub' },
      { nx: 0.08, ny: 0.76, label: 'West Link' },
      { nx: 0.72, ny: 0.76, label: 'East Coast' },
    ];

    const edges = [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
      [0, 10], [10, 9], [9, 11], [1, 8], [8, 5], [8, 9], [3, 8],
      [5, 7], [7, 14], [9, 14], [9, 12], [13, 3], [13, 4], [10, 8],
    ];

    const colors = ['#22d3ee', '#38bdf8', '#818cf8', '#10b981'];
    const pulses = edges.map((e, i) => ({
      edge: e,
      t: (i * 0.17) % 1,
      speed: 0.0022 + (i % 4) * 0.0007,
      dir: i % 2 === 0 ? 1 : -1,
      color: colors[i % colors.length],
    }));

    const render = () => {
      ctx.clearRect(0, 0, w, h);

      // Draw routes
      edges.forEach(([aIdx, bIdx]) => {
        const a = rawNodes[aIdx];
        const b = rawNodes[bIdx];
        const ax = a.nx * w;
        const ay = a.ny * h;
        const bx = b.nx * w;
        const by = b.ny * h;
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2;
        const dist = pointer.active ? Math.hypot(pointer.x - mx, pointer.y - my) : 9999;
        const boost = Math.max(0, 1 - dist / 240);

        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.strokeStyle = `rgba(34, 211, 238, ${(0.09 + boost * 0.36) * intensity})`;
        ctx.lineWidth = 1 + boost * 1.8;
        ctx.stroke();
      });

      // Moving vehicle lights
      pulses.forEach((p) => {
        p.t += p.speed * p.dir;
        if (p.t > 1) p.t = 0;
        if (p.t < 0) p.t = 1;
        const a = rawNodes[p.edge[0]];
        const b = rawNodes[p.edge[1]];
        const px = (a.nx + (b.nx - a.nx) * p.t) * w;
        const py = (a.ny + (b.ny - a.ny) * p.t) * h;

        const g = ctx.createRadialGradient(px, py, 0, px, py, 10);
        g.addColorStop(0, p.color);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // Junction nodes
      rawNodes.forEach((n) => {
        const nx = n.nx * w;
        const ny = n.ny * h;
        const dist = pointer.active ? Math.hypot(pointer.x - nx, pointer.y - ny) : 9999;
        const boost = Math.max(0, 1 - dist / 190);

        ctx.beginPath();
        ctx.arc(nx, ny, 7 + boost * 9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(34, 211, 238, ${(0.1 + boost * 0.25) * intensity})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(nx, ny, 2.8 + boost * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = boost > 0.25 ? '#f8fafc' : `rgba(103, 232, 249, ${0.65 * intensity})`;
        ctx.fill();
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, [intensity, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
