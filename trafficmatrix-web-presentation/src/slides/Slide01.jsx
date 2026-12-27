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
      <NetworkCanvas intensity={1.15} />

      <div
        className="slide-inner"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.08fr) minmax(0, 1fr)',
          gap: 36,
          alignItems: 'center',
        }}
      >
        <div>
          <motion.span
            className="slide-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Sparkles size={13} /> B.Tech Interactive Project Presentation
          </motion.span>

          <h1
            aria-label="TrafficMatrix"
            style={{
              margin: '18px 0 12px',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 5.2vw, 72px)',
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
                initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.1 + idx * 0.035, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.5 }}
            style={{
              margin: '0 0 16px',
              fontSize: 'clamp(17px, 1.7vw, 23px)',
              color: '#67e8f9',
              fontWeight: 500,
              lineHeight: 1.35,
            }}
          >
            Real-Time Traffic Analysis &amp; Intelligent Signal Optimization
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.5 }}
            style={{
              margin: '0 0 28px',
              fontSize: 15,
              color: '#cbd5e1',
              maxWidth: 500,
              lineHeight: 1.55,
            }}
          >
            Turning live Indian road data, matrix mathematics, and constrained optimization into
            smarter, testable signal timing decisions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.86, duration: 0.45 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}
          >
            <MagneticButton
              className="cta-primary"
              onClick={() => {
                playClick(soundOn);
                onNext();
              }}
            >
              Start Presentation <ArrowRight size={17} />
            </MagneticButton>

            <MagneticButton
              className="cta-secondary"
              href={LIVE_URL}
              target="_blank"
              rel="noreferrer"
            >
              Live Website <ExternalLink size={15} />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.05 }}
            className="mono"
            style={{ marginTop: 22, fontSize: 11.5, color: '#94a3b8' }}
          >
            Move cursor to illuminate routes  •  Use ← → or Space to navigate
          </motion.div>
        </div>

        <motion.div
          className="browser-frame"
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{ aspectRatio: '16 / 10.2', maxHeight: 430 }}
        >
          <div className="browser-topbar">
            <span className="browser-dot" style={{ background: '#ef4444' }} />
            <span className="browser-dot" style={{ background: '#f59e0b' }} />
            <span className="browser-dot" style={{ background: '#10b981' }} />
            <span className="browser-url">traffic-matrix.vercel.app  •  Live Home Dashboard</span>
          </div>
          <div className="browser-viewport">
            <img src={homeShot} alt="TrafficMatrix live Home Dashboard screenshot" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
