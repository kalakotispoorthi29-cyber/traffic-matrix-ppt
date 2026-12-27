// Subtle synthesized UI audio feedback (strictly OFF by default)
let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

export function playTone(enabled, freq = 520, duration = 0.06, gainVal = 0.03) {
  if (!enabled) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, ctx.currentTime + duration);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Audio silently unavailable
  }
}

export const playClick = (enabled) => playTone(enabled, 580, 0.045, 0.025);
export const playSlide = (enabled) => playTone(enabled, 380, 0.09, 0.028);
export const playSelect = (enabled) => playTone(enabled, 680, 0.055, 0.025);
