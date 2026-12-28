import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation, Layers } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import mapShot from '../assets/india-map.png';
import { LIVE_URL } from '../data/presentationData';
import { playSelect } from '../utils/sound';

const MARKERS = [
  { id: 'center', x: '49%', y: '78%', label: 'Junction Center • 45 Kmph', info: 'Live TomTom center segment at Silk Board (12.9168, 77.6224).' },
  { id: 'orr', x: '68%', y: '74%', label: 'Outer Ring Road • 30 Kmph', info: 'East / NE corridor overlaid with TomTom Orbis flow tiles.' },
  { id: 'flyover', x: '45%', y: '60%', label: 'Silk Board Flyover • 24 Kmph', info: 'Mapped via OpenStreetMap approach geometry (59 road elements).' },
];

export default function Slide05({ soundOn }) {
  const [activeMarker, setActiveMarker] = useState(MARKERS[0]);

  return (
    <div className="slide-inner">
      <div className="slide-header">
        <span className="slide-kicker">04 • Live India Map Explorer</span>
        <h2 className="slide-title">Explore Indian Roads in Real Time</h2>
        <div className="title-accent-bar" />
      </div>

      <div className="slide-body">
        <div className="two-col" style={{ alignItems: 'stretch' }}>
          <div className="col-stack" style={{ justifyContent: 'center' }}>
            <div className="glass-card" style={{ padding: 'clamp(14px, 1.8vh, 20px)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(9px, 1.3vh, 13px)' }}>
                <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                  <MapPin size={17} color="#22d3ee" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: 'clamp(13px, 1vw, 14.5px)' }}>India-Wide Search</strong>
                    <div style={{ fontSize: 'clamp(11.5px, 0.88vw, 13px)', color: '#94a3b8' }}>Villages, towns, cities, junctions &amp; PIN codes.</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                  <Navigation size={17} color="#10b981" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: 'clamp(13px, 1vw, 14.5px)' }}>Browser Geolocation</strong>
                    <div style={{ fontSize: 'clamp(11.5px, 0.88vw, 13px)', color: '#94a3b8' }}>Jumps to your current location when permission is granted.</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
                  <Layers size={17} color="#8b5cf6" style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <strong style={{ fontSize: 'clamp(13px, 1vw, 14.5px)' }}>OSM + TomTom Overlay</strong>
                    <div style={{ fontSize: 'clamp(11.5px, 0.88vw, 13px)', color: '#94a3b8' }}>Mapped road networks, live flow tiles &amp; incident markers.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: 'clamp(12px, 1.5vh, 16px)', borderColor: 'rgba(16,185,129,0.4)' }}>
              <div className="mono" style={{ fontSize: 10, fontWeight: 700, color: '#10b981' }}>
                VERIFIED CAPTURE • SILK BOARD, BENGALURU
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 8 }}>
                {[
                  ['59', 'OSM Roads'],
                  ['8', 'Approaches'],
                  ['45', 'Kmph Live'],
                  ['2', 'Incidents'],
                ].map(([v, l]) => (
                  <div key={l}>
                    <div className="mono" style={{ fontSize: 'clamp(16px, 1.4vw, 20px)', fontWeight: 700, color: '#22d3ee' }}>{v}</div>
                    <div style={{ fontSize: 10.5, color: '#94a3b8' }}>{l}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 8, fontSize: 11.5, color: '#cbd5e1', lineHeight: 1.4 }}>
                <strong style={{ color: '#67e8f9' }}>{activeMarker.label}:</strong> {activeMarker.info}
              </div>
            </div>

            <div>
              <MagneticButton
                className="cta-primary"
                href={`${LIVE_URL}map`}
                target="_blank"
                rel="noreferrer"
              >
                Open Live India Map <ExternalLink size={14} />
              </MagneticButton>
            </div>
          </div>

          <motion.div
            className="browser-frame"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ height: '100%' }}
          >
            <div className="browser-topbar">
              <span className="browser-dot" style={{ background: '#ef4444' }} />
              <span className="browser-dot" style={{ background: '#f59e0b' }} />
              <span className="browser-dot" style={{ background: '#10b981' }} />
              <span className="browser-url">traffic-matrix.vercel.app/map • Genuine Screenshot</span>
            </div>
            <div className="browser-viewport cover-map">
              <img src={mapShot} alt="Genuine screenshot of TrafficMatrix India Map Explorer at Silk Board Bengaluru" />

              {MARKERS.map((m) => {
                const isAct = activeMarker.id === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    aria-label={m.label}
                    className="interactive-target"
                    onMouseEnter={() => {
                      playSelect(soundOn);
                      setActiveMarker(m);
                    }}
                    onClick={() => {
                      playSelect(soundOn);
                      setActiveMarker(m);
                    }}
                    style={{
                      position: 'absolute',
                      left: m.x,
                      top: m.y,
                      transform: 'translate(-50%, -50%)',
                      width: 24,
                      height: 24,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      className={isAct ? 'pulse-ring' : ''}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        borderRadius: '50%',
                        border: `2px solid ${isAct ? '#22d3ee' : '#10b981'}`,
                      }}
                    />
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: isAct ? '#22d3ee' : '#10b981',
                        boxShadow: `0 0 12px ${isAct ? '#22d3ee' : '#10b981'}`,
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
