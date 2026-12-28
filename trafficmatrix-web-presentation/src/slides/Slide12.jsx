import { motion } from 'framer-motion';
import { ExternalLink, RotateCcw } from 'lucide-react';
import NetworkCanvas from '../components/NetworkCanvas';
import MagneticButton from '../components/MagneticButton';
import { LIVE_URL } from '../data/presentationData';
import { playClick } from '../utils/sound';

export default function Slide12({ onReplay, soundOn }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <NetworkCanvas intensity={1.2} />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="glass-card"
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: 760,
          width: '100%',
          padding: 'clamp(28px, 4.5vh, 48px) clamp(24px, 3vw, 42px)',
          textAlign: 'center',
          borderColor: 'rgba(34, 211, 238, 0.42)',
          boxShadow: '0 24px 64px -20px rgba(0,0,0,0.9), 0 0 48px rgba(34,211,238,0.12)',
        }}
      >
        <div
          style={{
            width: 'clamp(50px, 6.8vh, 62px)',
            height: 'clamp(50px, 6.8vh, 62px)',
            borderRadius: 16,
            margin: '0 auto clamp(12px, 2vh, 20px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            fontWeight: 700,
            color: '#22d3ee',
            background: 'rgba(34, 211, 238, 0.12)',
            border: '1.5px solid rgba(34, 211, 238, 0.52)',
            boxShadow: '0 0 24px rgba(34, 211, 238, 0.22)',
          }}
        >
          Σ
        </div>

        <h1
          style={{
            margin: 0,
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(36px, min(4.8vw, 7.6vh), 64px)',
            fontWeight: 700,
            letterSpacing: '0.02em',
          }}
        >
          THANK <span className="gradient-text">YOU</span>
        </h1>

        <div className="title-accent-bar" style={{ margin: 'clamp(12px, 1.8vh, 18px) auto' }} />

        <p style={{ margin: '0 0 10px', fontSize: 'clamp(16px, min(1.7vw, 2.6vh), 22px)', color: '#67e8f9', fontStyle: 'italic' }}>
          “Transforming Traffic Data into Smarter Decisions.”
        </p>

        <p style={{ margin: '0 0 clamp(18px, 2.8vh, 28px)', fontSize: 'clamp(12.5px, 1vw, 14px)', color: '#cbd5e1', fontWeight: 500 }}>
          TrafficMatrix • Real-Time Traffic Analysis &amp; Intelligent Signal Optimization
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <MagneticButton
            className="cta-primary"
            href={LIVE_URL}
            target="_blank"
            rel="noreferrer"
          >
            {LIVE_URL} <ExternalLink size={14} />
          </MagneticButton>

          <MagneticButton
            className="cta-secondary"
            onClick={() => {
              playClick(soundOn);
              onReplay();
            }}
          >
            <RotateCcw size={14} /> Replay Presentation
          </MagneticButton>
        </div>

        <div className="mono" style={{ marginTop: 'clamp(16px, 2.5vh, 24px)', fontSize: 11.5, color: '#94a3b8' }}>
          Questions &amp; Discussion Welcome
        </div>
      </motion.div>
    </div>
  );
}
