import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import ArchitectureDiagram from '../components/ArchitectureDiagram';

export default function Slide04({ soundOn }) {
  const [selectedId, setSelectedId] = useState('math');

  return (
    <div className="slide-inner">
      <div>
        <span className="slide-kicker">03 • System Architecture</span>
        <h2 className="slide-title" style={{ marginTop: 10 }}>How TrafficMatrix Works</h2>
        <div className="title-accent-bar" style={{ marginTop: 10 }} />
        <p className="slide-subtitle" style={{ marginTop: 10 }}>
          Click any component to inspect its role in the software pipeline.
        </p>
      </div>

      <ArchitectureDiagram
        selectedId={selectedId}
        onSelect={setSelectedId}
        soundOn={soundOn}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '10px 16px',
          borderRadius: 12,
          background: 'rgba(245, 158, 11, 0.08)',
          border: '1px solid rgba(245, 158, 11, 0.38)',
          color: '#fbbf24',
          fontSize: 12.5,
          fontWeight: 500,
        }}
      >
        <ShieldAlert size={16} style={{ flexShrink: 0 }} />
        <span>
          <strong>Prototype Scope:</strong> TrafficMatrix is a software-based analysis and decision-support prototype.
          It does <strong>not</strong> directly control real-world traffic lights.
        </span>
      </div>
    </div>
  );
}
