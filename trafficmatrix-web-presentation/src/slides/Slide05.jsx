import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Navigation, Layers } from 'lucide-react';
import MagneticButton from '../components/MagneticButton';
import mapShot from '../assets/india-map.png';
import { LIVE_URL } from '../data/presentationData';
import { playSelect } from '../utils/sound';

const MARKERS = [
  { id: 'center', x: '49%', y: '75%', label: 'Junction Center • 45 Kmph', info: 'Live TomTom center segment at Silk Board (12.9168, 77.6224).' },
  { id: 'orr', x: '68%', y: '72%', label: 'Outer Ring Road • 30 Kmph', info: 'East / NE corridor overlaid with TomTom Orbis flow tiles.' },
  { id: 'flyover', x: '45%', y: '56%', label: 'Silk Board Flyover • 24 Kmph', info: 'Mapped via OpenStreetMap approach geometry (59 road elements).' },
];

export default function Slide05({ soundOn }) {
  const [activeMarker, setActiveMarker] = useState(MARKERS[0]);

  return (
    <div className="slide-inner">
      <div>
        <span className="slide-kicker">04 • Live India Map Explorer</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>Explore Indian Roads in Real Time</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
      </div>

      <div className="two-col" style={{ alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <MapPin size={18} color="#22d3ee" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: 14.5 }}>India-Wide Search</strong>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>Villages, towns, cities, junctions &amp; PIN codes.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Navigation size={18} color="#10b981" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: 14.5 }}>Browser Geolocation</strong>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>Jumps to your current location when permission is granted.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <Layers size={18} color="#8b5cf6" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: 14.5 }}>OSM + TomTom Overlay</strong>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>Mapped road networks, live flow tiles &amp; incident markers.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card" style={{ padding: 16, borderColor: 'rgba(16,185,129,0.4)' }}>
            <div className="mono" style={{ fontSize: 10.5, fontWeight: 700, color: '#10b981' }}>
              VERIFIED CAPTURE  •  SILK BOARD, BENGALURU
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, marginTop: 10 }}>
              {[
                ['59', 'OSM Roads'],
                ['8', 'Approaches'],
                ['45', 'Kmph Live'],
                ['2', 'Incidents'],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: '#22d3ee' }}>{v}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8' }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, fontSize: 12.5, color: '#cbd5e1' }}>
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
              Open Live India Map <ExternalLink size={15} />
            </MagneticButton>
          </div>
        </div>

        <motion.div
          className="browser-frame"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55 }}
          style={{ aspectRatio: '16 / 10.6', maxHeight: 455 }}
        >
          <div className="browser-topbar">
            <span className="browser-dot" style={{ background: '#ef4444' }} />
            <span className="browser-dot" style={{ background: '#f59e0b' }} />
            <span className="browser-dot" style={{ background: '#10b981' }} />
            <span className="browser-url">traffic-matrix.vercel.app/map  •  Genuine Screenshot</span>
          </div>
          <div className="browser-viewport">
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
  );
}
