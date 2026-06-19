import React, { useState } from 'react';
import { ITEM_DESCRIPTIONS } from '../data/scenes';
import './InventoryBar.css';

export default function InventoryBar({ gameState }) {
  const [tooltip, setTooltip] = useState(null);
  const { inventory, marks, notes, fakeName, lieCount, visitedIds } = gameState;

  const dangerMarks = marks.filter(m =>
    ['LOOKED_BEHIND','ANSWERED_SCREAM','SAID_REPLACE','TAUGHT_VOICE','FIGURE_KNOWS',
     'SHADOW_BURNED','TOUCHED_PAINTING','BURNED_FILE','SCREAMED_REAL'].includes(m)
  );
  const safeMarks = marks.filter(m =>
    ['OUTSMARTED_STEPS','OUTSMARTED_BROTHER','EXPOSED_FAKE','KNOWS_LIMITS',
     'HALF_TRUTH','KNOWS_TRUTH_BROTHER','NURSE_TRUSTED','PRIEST_KNOWLEDGE',
     'THIRD_WAY','SELF_AWARE','KNOWS_THREE','OUTSIDE_AWARE'].includes(m)
  );

  return (
    <div className="inv-root">
      {/* Items row */}
      <div className="inv-section">
        <span className="inv-label">CARRYING</span>
        <div className="inv-items">
          {inventory.length === 0 && <span className="inv-empty">nothing</span>}
          {inventory.map(item => (
            <div
              key={item}
              className="inv-item"
              onMouseEnter={() => setTooltip({ item, desc: ITEM_DESCRIPTIONS[item] || item })}
              onMouseLeave={() => setTooltip(null)}
            >
              {item.replace(/_/g,' ')}
            </div>
          ))}
        </div>
      </div>

      {/* Warnings row */}
      {dangerMarks.length > 0 && (
        <div className="inv-section">
          <span className="inv-label inv-label-danger">EXPOSED</span>
          <div className="inv-items">
            {dangerMarks.map(m => (
              <div key={m} className="inv-mark-danger">{m.replace(/_/g,' ')}</div>
            ))}
          </div>
        </div>
      )}

      {/* Safe knowledge */}
      {safeMarks.length > 0 && (
        <div className="inv-section">
          <span className="inv-label inv-label-safe">KNOWS</span>
          <div className="inv-items">
            {safeMarks.map(m => (
              <div key={m} className="inv-mark-safe">{m.replace(/_/g,' ')}</div>
            ))}
          </div>
        </div>
      )}

      {/* Stats row */}
      <div className="inv-stats">
        <div className="inv-stat">
          <span className="inv-stat-label">SCENES</span>
          <span className="inv-stat-val">{visitedIds.length}</span>
        </div>
        <div className="inv-stat">
          <span className="inv-stat-label">LIES</span>
          <span className="inv-stat-val" style={{ color: lieCount > 2 ? '#cc4020' : '#4a2010' }}>
            {lieCount}
          </span>
        </div>
        {fakeName && (
          <div className="inv-stat">
            <span className="inv-stat-label">FALSE NAME</span>
            <span className="inv-stat-val inv-stat-fakename">{fakeName}</span>
          </div>
        )}
        {notes.map((n, i) => (
          <div key={i} className="inv-stat">
            <span className="inv-stat-label">NOTE</span>
            <span className="inv-stat-val" style={{ color: '#cc8040' }}>{n}</span>
          </div>
        ))}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div className="inv-tooltip">
          <div className="inv-tooltip-item">{tooltip.item.replace(/_/g,' ')}</div>
          <div className="inv-tooltip-desc">{tooltip.desc}</div>
        </div>
      )}
    </div>
  );
}
