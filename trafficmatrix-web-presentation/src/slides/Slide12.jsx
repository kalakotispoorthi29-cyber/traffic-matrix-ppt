import { motion } from 'framer-motion';
import { ExternalLink, RotateCcw } from 'lucide-react';
import NetworkCanvas from '../components/NetworkCanvas';
import MagneticButton from '../components/MagneticButton';
import { LIVE_URL } from '../data/presentationData';
import { playClick } from '../utils/sound';

export default function Slide12({ onReplay, soundOn }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <NetworkCanvas intensity={1.25} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 780,
          width: '100%',
          padding: '48px 40px',
          textAlign: 'center',
          borderColor: 'rgba(34, 211, 238, 0.45)',
          boxShadow: '0 28px 70px -20px rgba(0,0,0,0.9), 0 0 60px rgba(34,211,238,0.14)',
        }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: 18,
            margin: '0 auto 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 30,
            fontWeight: 700,
            color: '#22d3ee',
            background: 'rgba(34, 211, 238, 0.12)',
            border: '1.5px solid rgba(34, 211, 238, 0.55)',
            boxShadow: '0 0 28px rgba(34, 211, 238, 0.25)',
          }}
        >
          Σ
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(40px, 5vw, 66px)',
            fontWeight: 700,
            letterSpacing: '0.02em',
          }}
        >
          THANK <span className="gradient-text">YOU</span>
        </h1>

        <div className="title-accent-bar" style={{ margin: '18px auto' }} />

        <p style={{ margin: '0 0 12px', fontSize: 'clamp(17px, 1.8vw, 23px)', color: '#67e8f9', fontStyle: 'italic' }}>
          “Transforming Traffic Data into Smarter Decisions.”
        </p>

        <p style={{ margin: '0 0 28px', fontSize: 14, color: '#cbd5e1', fontWeight: 500 }}>
          TrafficMatrix  •  Real-Time Traffic Analysis &amp; Intelligent Signal Optimization
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
          <MagneticButton
            className="cta-primary"
            href={LIVE_URL}
            target="_blank"
            rel="noreferrer"
          >
            {LIVE_URL} <ExternalLink size={15} />
          </MagneticButton>

          <MagneticButton
            className="cta-secondary"
            onClick={() => {
              playClick(soundOn);
              onReplay();
            }}
          >
            <RotateCcw size={15} /> Replay Presentation
          </MagneticButton>
        </div>

        <div className="mono" style={{ marginTop: 26, fontSize: 12, color: '#94a3b8' }}>
          Questions &amp; Discussion Welcome
        </div>
      </motion.div>
    </div>
  );
}
