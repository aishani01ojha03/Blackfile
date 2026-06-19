import React, { useEffect, useState } from 'react';
import StoryBody from './StoryBody';
import './GoodEndingScreen.css';

export default function GoodEndingScreen({ data, onRestart, gameState }) {
  const [phase, setPhase] = useState(0);
  const isTrue = data.title?.includes('TRUE');
  const isSecret = data.title?.includes('SECRET');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 2000);
    const t3 = setTimeout(() => setPhase(3), 4000);
    const t4 = setTimeout(() => setPhase(4), 6500);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  const accentColor = isSecret ? '#6060cc' : isTrue ? '#4060cc' : '#8a6060';
  const bgColor     = isSecret ? '#020008' : isTrue ? '#020006' : '#050002';

  return (
    <div className="ge-root" style={{ background: bgColor }}>
      <div className="ge-grain" />
      <div className="ge-scanlines" />

      {/* Dawn light effect for true ending */}
      {(isTrue || isSecret) && phase >= 2 && (
        <div className="ge-dawn" style={{ opacity: Math.min((phase - 1) * 0.15, 0.4) }} />
      )}

      <div className="ge-content">
        {/* Ending type label */}
        <div className={`ge-label ${phase >= 1 ? 'visible' : ''}`}
          style={{ color: phase >= 1 ? accentColor : 'transparent' }}>
          {data.subtitle || data.title}
        </div>

        {/* Big title */}
        <div className={`ge-title ${phase >= 1 ? 'visible' : ''}`}
          style={{ color: accentColor, textShadow: `0 0 20px ${accentColor}44` }}>
          {data.title}
        </div>

        {/* Body content */}
        {phase >= 2 && data.body && (
          <div className="ge-body">
            <StoryBody body={data.body} gameState={gameState} />
          </div>
        )}

        {/* Closing note */}
        {phase >= 3 && data.closingNote && (
          <div className="ge-closing" style={{ borderColor: accentColor + '44' }}>
            {data.closingNote}
          </div>
        )}

        {/* Run stats */}
        {phase >= 3 && (
          <div className="ge-stats">
            <div className="ge-stat-row">
              <span>Scenes visited</span>
              <span>{gameState.visitedIds.length}</span>
            </div>
            <div className="ge-stat-row">
              <span>Items carried</span>
              <span>{gameState.inventory.join(', ') || 'none'}</span>
            </div>
            <div className="ge-stat-row">
              <span>Lies told</span>
              <span>{gameState.lieCount}</span>
            </div>
            {gameState.fakeName && (
              <div className="ge-stat-row">
                <span>Name used</span>
                <span>{gameState.fakeName}</span>
              </div>
            )}
          </div>
        )}

        {/* Restart */}
        {phase >= 4 && (
          <button className="ge-restart" onClick={onRestart}
            style={{ borderColor: accentColor + '66', color: accentColor }}>
            <span className="ge-restart-inner">RETURN TO THE BEGINNING</span>
            <span className="ge-restart-sub">find what you missed</span>
          </button>
        )}

        {/* True ending — missing count goes down */}
        {phase >= 4 && isTrue && (
          <div className="ge-count-wrap">
            <span className="ge-count" style={{ color: accentColor }}>147</span>
            <span className="ge-count-label">persons remembered</span>
          </div>
        )}

        {/* Secret ending extra */}
        {phase >= 4 && isSecret && (
          <div className="ge-secret-note">
            You are the first to find this path.<br />
            The creature asked to be remembered.<br />
            You said yes.
          </div>
        )}
      </div>
    </div>
  );
}
