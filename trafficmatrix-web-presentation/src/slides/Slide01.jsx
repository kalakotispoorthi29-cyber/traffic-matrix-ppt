import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Sparkles } from 'lucide-react';
import NetworkCanvas from '../components/NetworkCanvas';
import MagneticButton from '../components/MagneticButton';
import homeShot from '../assets/home-dashboard.png';
import { LIVE_URL } from '../data/presentationData';
import { playClick } from '../utils/sound';

const titleLetters = 'TRAFFICMATRIX'.split('');

export default function Slide01({ onNext, soundOn }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
      <NetworkCanvas intensity={1.1} />

      <div
        className="slide-inner"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.96fr) minmax(0, 1.16fr)',
          gap: 'clamp(22px, 2.8vw, 38px)',
          alignItems: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(10px, 1.6vh, 18px)' }}>
          <motion.span
            className="slide-kicker"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Sparkles size={12} /> B.Tech Interactive Project Presentation
          </motion.span>

          <h1
            aria-label="TrafficMatrix"
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(36px, min(4.8vw, 8vh), 68px)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.02,
              display: 'flex',
              flexWrap: 'wrap',
            }}
          >
            {titleLetters.map((ch, idx) => (
              <motion.span
                key={idx}
                className={idx >= 7 ? 'gradient-text' : ''}
                initial={{ opacity: 0, y: 22, filter: 'blur(5px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.08 + idx * 0.03, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.45 }}
            style={{
              margin: 0,
              fontSize: 'clamp(16px, min(1.65vw, 2.8vh), 22px)',
              color: '#67e8f9',
              fontWeight: 500,
              lineHeight: 1.32,
            }}
          >
            Real-Time Traffic Analysis &amp; Intelligent Signal Optimization
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.64, duration: 0.45 }}
            style={{
              margin: 0,
              fontSize: 'clamp(13px, 1.05vw, 15px)',
              color: '#cbd5e1',
              maxWidth: 500,
              lineHeight: 1.5,
            }}
          >
            Turning live Indian road data, matrix mathematics, and constrained optimization into
            smarter, testable signal timing decisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.4 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 4 }}
          >
            <MagneticButton
              className="cta-primary"
              onClick={() => {
                playClick(soundOn);
                onNext();
              }}
            >
              Start Presentation <ArrowRight size={16} />
            </MagneticButton>

            <MagneticButton
              className="cta-secondary"
              href={LIVE_URL}
              target="_blank"
              rel="noreferrer"
            >
              Live Website <ExternalLink size={14} />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95 }}
            className="mono"
            style={{ fontSize: 11, color: '#94a3b8' }}
          >
            Move cursor to illuminate routes • Use ← → or Space to navigate
          </motion.div>
        </div>

        <motion.div
          className="browser-frame"
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: 'auto',
            width: '100%',
            alignSelf: 'center',
          }}
        >
          <div className="browser-topbar">
            <span className="browser-dot" style={{ background: '#ef4444' }} />
            <span className="browser-dot" style={{ background: '#f59e0b' }} />
            <span className="browser-dot" style={{ background: '#10b981' }} />
            <span className="browser-url">traffic-matrix.vercel.app • Live Home Dashboard</span>
          </div>
          <div
            className="browser-viewport"
            style={{
              flex: '0 0 auto',
              width: '100%',
              aspectRatio: '16 / 10',
            }}
          >
            <img
              src={homeShot}
              alt="TrafficMatrix live Home Dashboard screenshot"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
              }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
