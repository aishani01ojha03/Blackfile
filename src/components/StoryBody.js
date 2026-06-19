// ============================================================
// StoryBody — renders body content blocks
// ============================================================
import React, { useEffect, useRef } from 'react';
import './StoryBody.css';

export default function StoryBody({ body, gameState, onQuote, onEmphasis, onSpeaker }) {
  const didMount = useRef(false);

  useEffect(() => {
    didMount.current = true;
    return () => { didMount.current = false; };
  }, []);

  if (!body || !body.length) return null;

  return (
    <div className="sb-root">
      {body.map((block, i) => {
        if (typeof block === 'string') {
          return <p key={i} className="sb-para" style={{ animationDelay: `${i * 0.06}s` }}>{block}</p>;
        }

        switch (block.type) {
          case 'quote':
            return (
              <div key={i} className="sb-quote" style={{ animationDelay: `${i * 0.06}s` }}>
                <span className="sb-quote-mark">"</span>
                <span className="sb-quote-text">{block.text}</span>
                <span className="sb-quote-mark">"</span>
              </div>
            );

          case 'emphasis':
            return (
              <div key={i} className="sb-emphasis" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.text}
              </div>
            );

          case 'note':
            return (
              <div key={i} className="sb-note" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="sb-note-corner-tl" />
                <div className="sb-note-corner-tr" />
                {block.lines.map((line, j) =>
                  line === '' ? <br key={j} /> : <div key={j} className="sb-note-line">{line}</div>
                )}
                <div className="sb-note-corner-bl" />
                <div className="sb-note-corner-br" />
              </div>
            );

          case 'speaker':
            return (
              <div key={i} className="sb-speaker" style={{ animationDelay: `${i * 0.06}s` }}>
                <span className="sb-speaker-icon">◈</span>
                <span className="sb-speaker-text">{block.text}</span>
              </div>
            );

          case 'message':
            return (
              <div key={i} className="sb-message" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="sb-message-from">FROM: <strong>{block.from}</strong></div>
                <div className="sb-message-time">Sent: {block.time}</div>
                <div className="sb-message-body">
                  {block.lines.map((l, j) => <div key={j}>{l}</div>)}
                </div>
              </div>
            );

          case 'data':
            return (
              <div key={i} className="sb-data" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.rows.map(([k, v], j) => (
                  <div key={j} className="sb-data-row">
                    <span className="sb-data-key">{k}</span>
                    <span className="sb-data-val">{v}</span>
                  </div>
                ))}
              </div>
            );

          case 'file_card':
            return (
              <div key={i} className="sb-file-card" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="sb-file-card-header">PATIENT FILE</div>
                {block.rows.map(([k, v], j) => (
                  <div key={j} className="sb-file-row">
                    <span className="sb-file-key">{k}:</span>
                    <span className={`sb-file-val ${k === 'Diagnosis' ? 'sb-file-diagnosis' : ''}`}>{v}</span>
                  </div>
                ))}
              </div>
            );

          case 'file_log':
            return (
              <div key={i} className="sb-file-log" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.entries.map((e, j) => (
                  <div key={j} className={`sb-log-entry ${j >= block.entries.length - 3 ? 'sb-log-disturbing' : ''}`}>
                    {e}
                  </div>
                ))}
              </div>
            );

          case 'file_pages':
            return (
              <div key={i} className="sb-file-pages" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.pages.map((p, j) => (
                  <div key={j} className="sb-file-page">
                    <span className="sb-file-page-num">{p.num} —</span>
                    <span className="sb-file-page-text">{p.text}</span>
                  </div>
                ))}
              </div>
            );

          case 'voice_block':
            return (
              <div key={i} className="sb-voice" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.lines.map((l, j) => (
                  <div key={j} className="sb-voice-line">{l}</div>
                ))}
              </div>
            );

          case 'sign':
            return (
              <div key={i} className="sb-sign" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.text}
              </div>
            );

          case 'tag_display':
            return (
              <div key={i} className="sb-tag-display" style={{ animationDelay: `${i * 0.06}s` }}>
                <div className="sb-tag-inner">
                  <div className="sb-tag-label">PATIENT</div>
                  <div className="sb-tag-value">{block.text}</div>
                </div>
              </div>
            );

          case 'painting_sequence':
            return (
              <div key={i} className="sb-paintings" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.floors.map((f, j) => (
                  <div key={j} className="sb-painting-row">
                    <span className="sb-painting-floor">{f.floor} —</span>
                    <span className="sb-painting-desc">{f.desc}</span>
                  </div>
                ))}
              </div>
            );

          case 'monitor_grid':
            return (
              <div key={i} className="sb-monitors" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.screens.map((s, j) => (
                  <div key={j} className={`sb-monitor ${j === 3 ? 'sb-monitor-live' : ''}`}>
                    <div className="sb-monitor-label">{s.label}</div>
                    <div className="sb-monitor-screen">
                      <div className="sb-monitor-desc">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            );

          case 'buttons_display':
            return (
              <div key={i} className="sb-elevator-panel" style={{ animationDelay: `${i * 0.06}s` }}>
                {block.buttons.map((b, j) => (
                  <div key={j} className={`sb-elevator-btn ${b === '13' ? 'sb-elevator-13' : ''}`}>
                    {b}
                  </div>
                ))}
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
