import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import CustomCursor from './CustomCursor';
import ProgressIndicator from './ProgressIndicator';
import SlideNavigation from './SlideNavigation';
import { playSlide, playClick } from '../utils/sound';

import Slide01 from '../slides/Slide01';
import Slide02 from '../slides/Slide02';
import Slide03 from '../slides/Slide03';
import Slide04 from '../slides/Slide04';
import Slide05 from '../slides/Slide05';
import Slide06 from '../slides/Slide06';
import Slide07 from '../slides/Slide07';
import Slide08 from '../slides/Slide08';
import Slide09 from '../slides/Slide09';
import Slide10 from '../slides/Slide10';
import Slide11 from '../slides/Slide11';
import Slide12 from '../slides/Slide12';

const TOTAL = 12;

export default function Presentation() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundOn, setSoundOn] = useState(false); // Strictly OFF by default
  const [overviewOpen, setOverviewOpen] = useState(false);
  const touchStartX = useRef(null);

  const goTo = useCallback(
    (nextIdx) => {
      const clamped = Math.max(0, Math.min(TOTAL - 1, nextIdx));
      if (clamped === index) return;
      setDirection(clamped > index ? 1 : -1);
      setIndex(clamped);
      playSlide(soundOn);
    },
    [index, soundOn]
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  const toggleFullscreen = useCallback(() => {
    playClick(soundOn);
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, [soundOn]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Keyboard navigation: Arrows, Space, Escape, G for overview
  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.tagName === 'INPUT' || e.target?.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        if (!overviewOpen) goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (!overviewOpen) goPrev();
      } else if (e.key === 'Escape') {
        if (overviewOpen) setOverviewOpen(false);
        else if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, overviewOpen, toggleFullscreen]);

  // Mobile touch swipe navigation
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null || overviewOpen) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 55) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const slides = [
    <Slide01 key="s1" onNext={goNext} soundOn={soundOn} />,
    <Slide02 key="s2" soundOn={soundOn} />,
    <Slide03 key="s3" soundOn={soundOn} />,
    <Slide04 key="s4" soundOn={soundOn} />,
    <Slide05 key="s5" soundOn={soundOn} />,
    <Slide06 key="s6" soundOn={soundOn} />,
    <Slide07 key="s7" soundOn={soundOn} />,
    <Slide08 key="s8" soundOn={soundOn} />,
    <Slide09 key="s9" soundOn={soundOn} />,
    <Slide10 key="s10" soundOn={soundOn} />,
    <Slide11 key="s11" soundOn={soundOn} />,
    <Slide12 key="s12" onReplay={() => goTo(0)} soundOn={soundOn} />,
  ];

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 52 : -52, scale: 0.985, filter: 'blur(4px)' }),
    center: { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -52 : 52, scale: 0.985, filter: 'blur(4px)' }),
  };

  return (
    <div className="deck-shell" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <CustomCursor />
      <div className="deck-grid-bg" aria-hidden="true" />
      <div className="ambient-orb" style={{ width: 420, height: 420, top: -120, left: -120, background: 'rgba(6,182,212,0.14)' }} />
      <div className="ambient-orb" style={{ width: 460, height: 460, bottom: -160, right: -140, background: 'rgba(139,92,246,0.16)', animationDelay: '-6s' }} />

      <ProgressIndicator current={index} total={TOTAL} />

      <header className="deck-topbar">
        <div className="deck-brand">
          <span className="deck-brand-mark">Σ</span>
          TrafficMatrix
        </div>
        <div className="deck-counter">
          {String(index + 1).padStart(2, '0')} / {TOTAL}
        </div>
      </header>

      <main className="slide-stage">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: '100%', height: '100%', minHeight: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
          >
            {slides[index]}
          </motion.div>
        </AnimatePresence>
      </main>

      <SlideNavigation
        current={index}
        total={TOTAL}
        onPrev={goPrev}
        onNext={goNext}
        onJump={goTo}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((s) => !s)}
        overviewOpen={overviewOpen}
        onToggleOverview={() => {
          playClick(soundOn);
          setOverviewOpen((o) => !o);
        }}
      />
    </div>
  );
}
