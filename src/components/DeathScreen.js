import React, { useEffect, useState } from 'react';
import StoryBody from './StoryBody';
import './DeathScreen.css';

export default function DeathScreen({ data, onRestart, gameState }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 1200);
    const t3 = setTimeout(() => setPhase(3), 2800);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <div className={`death-root phase-${phase}`}>
      <div className="death-noise" />
      <div className="death-scanlines" />

      <div className="death-content">
        {/* Red flash */}
        <div className="death-flash" />

        {/* Label */}
        {data.label && (
          <div className={`death-label ${phase >= 1 ? 'visible' : ''}`}>
            {data.label}
          </div>
        )}

        {/* Big death title */}
        <div className={`death-title ${phase >= 1 ? 'visible' : ''}`}>
          {data.title}
        </div>

        {/* Story body if exists */}
        {data.body && phase >= 2 && (
          <div className="death-body">
            <StoryBody body={data.body} gameState={gameState} />
          </div>
        )}

        {/* Death message */}
        {data.message && (
          <div className={`death-message ${phase >= 2 ? 'visible' : ''}`}>
            {data.message}
          </div>
        )}

        {/* Stats of this run */}
        {phase >= 3 && (
          <div className="death-stats">
            <div className="death-stat">
              <span>Scenes explored</span>
              <span>{gameState.visitedIds.length}</span>
            </div>
            <div className="death-stat">
              <span>Items carried</span>
              <span>{gameState.inventory.length}</span>
            </div>
            <div className="death-stat">
              <span>Lies told</span>
              <span>{gameState.lieCount}</span>
            </div>
            {gameState.fakeName && (
              <div className="death-stat">
                <span>False name used</span>
                <span>{gameState.fakeName}</span>
              </div>
            )}
          </div>
        )}

        {/* Restart */}
        {phase >= 3 && (
          <div className="death-actions">
            <button className="death-restart-btn" onClick={onRestart}>
              <span className="death-restart-inner">BEGIN AGAIN</span>
              <span className="death-restart-sub">the hospital has many rooms</span>
            </button>
          </div>
        )}

        {/* Missing count update */}
        {phase >= 3 && (
          <div className="death-missing">
            <span className="death-missing-num death-count-anim">
              {149 + (gameState.visitedIds.length % 5)}
            </span>
            <span className="death-missing-label">persons currently missing</span>
          </div>
        )}
      </div>
    </div>
  );
}
