import { ChevronLeft, ChevronRight, Grid, Maximize2, Minimize2, Volume2, VolumeX, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SLIDE_META } from '../data/presentationData';

export default function SlideNavigation({
  current,
  total,
  onPrev,
  onNext,
  onJump,
  isFullscreen,
  onToggleFullscreen,
  soundOn,
  onToggleSound,
  overviewOpen,
  onToggleOverview,
}) {
  return (
    <>
      <nav className="nav-dock" aria-label="Slide controls">
        <button
          className="nav-btn interactive-target"
          onClick={onPrev}
          disabled={current === 0}
          aria-label="Previous slide"
          title="Previous (←)"
        >
          <ChevronLeft size={16} />
        </button>

        <div className="nav-dots" role="tablist" aria-label="Jump to slide">
          {Array.from({ length: total }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === current}
              aria-label={`Slide ${idx + 1}: ${SLIDE_META[idx]?.label}`}
              title={`${String(idx + 1).padStart(2, '0')} — ${SLIDE_META[idx]?.label}`}
              className={`nav-dot interactive-target${idx === current ? ' active' : ''}`}
              onClick={() => onJump(idx)}
            />
          ))}
        </div>

        <button
          className="nav-btn interactive-target"
          onClick={onNext}
          disabled={current === total - 1}
          aria-label="Next slide"
          title="Next (→ / Space)"
        >
          <ChevronRight size={16} />
        </button>

        <div className="nav-divider" />

        <button
          className={`nav-btn interactive-target${overviewOpen ? ' active' : ''}`}
          onClick={onToggleOverview}
          aria-label="Slide overview"
          title="All slides"
        >
          <Grid size={15} />
        </button>

        <button
          className="nav-btn interactive-target"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          title="Fullscreen"
        >
          {isFullscreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
        </button>

        <button
          className={`nav-btn interactive-target${soundOn ? ' active' : ''}`}
          onClick={onToggleSound}
          aria-label={soundOn ? 'Mute UI sounds' : 'Enable subtle UI sounds'}
          title={soundOn ? 'Sound ON' : 'Sound OFF'}
        >
          {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>
      </nav>

      <AnimatePresence>
        {overviewOpen && (
          <motion.div
            className="overview-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onToggleOverview}
          >
            <div
              style={{ maxWidth: 1120, width: '100%', margin: '0 auto' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span className="slide-kicker">Slide Overview</span>
                  <h2 className="slide-title" style={{ marginTop: 10, fontSize: 30 }}>Jump to Any Slide</h2>
                </div>
                <button
                  className="cta-secondary interactive-target"
                  onClick={onToggleOverview}
                  style={{ padding: '10px 14px' }}
                >
                  <X size={16} /> Close
                </button>
              </div>

              <div className="overview-grid">
                {SLIDE_META.map((s, idx) => (
                  <motion.button
                    key={s.id}
                    type="button"
                    className={`overview-tile interactive-target${idx === current ? ' current' : ''}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.025 }}
                    onClick={() => {
                      onJump(idx);
                      onToggleOverview();
                    }}
                  >
                    <div className="mono" style={{ fontSize: 11, color: '#22d3ee', fontWeight: 600 }}>
                      {String(s.id).padStart(2, '0')} / 12  •  {s.kicker}
                    </div>
                    <div style={{ marginTop: 8, fontSize: 16, fontWeight: 600, color: '#f8fafc' }}>
                      {s.label}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
