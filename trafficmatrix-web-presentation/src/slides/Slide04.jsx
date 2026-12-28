import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import ArchitectureDiagram from '../components/ArchitectureDiagram';

export default function Slide04({ soundOn }) {
  const [selectedId, setSelectedId] = useState('math');

  return (
    <div className="slide-inner">
      <div className="slide-header">
        <span className="slide-kicker">03 • System Architecture</span>
        <h2 className="slide-title">How TrafficMatrix Works</h2>
        <div className="title-accent-bar" />
        <p className="slide-subtitle">
          Click any component to inspect its role in the software pipeline.
        </p>
      </div>

      <div className="slide-body" style={{ gap: 'var(--gap-sm)' }}>
        <ArchitectureDiagram
          selectedId={selectedId}
          onSelect={setSelectedId}
          soundOn={soundOn}
        />

        <div
          className="info-banner"
          style={{
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.36)',
            color: '#fbbf24',
          }}
        >
          <ShieldAlert size={15} style={{ flexShrink: 0 }} />
          <span>
            <strong>Prototype Scope:</strong> TrafficMatrix is a software-based analysis and decision-support prototype.
            It does <strong>not</strong> directly control real-world traffic lights.
          </span>
        </div>
      </div>
    </div>
  );
}
