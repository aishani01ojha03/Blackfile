import React, { useEffect, useState } from 'react';
import './ChapterBreak.css';

export default function ChapterBreak({ data, onContinue }) {
  const [phase, setPhase] = useState(0);
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1500);
    const t3 = setTimeout(() => setPhase(3), 2800);
    const t4 = setTimeout(() => setShowContinue(true), 4500);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  return (
    <div className={`cb-root phase-${phase}`}>
      <div className="cb-grain" />

      <div className="cb-content">
        {/* Horizontal rule */}
        <div className={`cb-rule ${phase >= 1 ? 'visible' : ''}`} />

        {/* Part number */}
        <div className={`cb-part ${phase >= 1 ? 'visible' : ''}`}>
          {data.title}
        </div>

        {/* Subtitle */}
        <div className={`cb-subtitle ${phase >= 2 ? 'visible' : ''}`}>
          {data.subtitle}
        </div>

        {/* Body text */}
        {phase >= 2 && data.body && (
          <div className="cb-body">
            {data.body.map((block, i) => {
              if (typeof block === 'string') {
                return <p key={i} className="cb-para">{block}</p>;
              }
              if (block.type === 'emphasis') {
                return <p key={i} className="cb-emph">{block.text}</p>;
              }
              if (block.type === 'note') {
                return (
                  <div key={i} className="cb-note">
                    {block.lines.filter(l => l !== '').map((l, j) => (
                      <div key={j} className="cb-note-line">{l}</div>
                    ))}
                  </div>
                );
              }
              return null;
            })}
          </div>
        )}

        {/* Rule bottom */}
        <div className={`cb-rule ${phase >= 3 ? 'visible' : ''}`} />

        {/* Continue */}
        {showContinue && (
          <button className="cb-continue" onClick={onContinue}>
            <span className="cb-continue-inner">CONTINUE INTO THE DARK</span>
            <span className="cb-continue-blink">▼</span>
          </button>
        )}
      </div>
    </div>
  );
}
