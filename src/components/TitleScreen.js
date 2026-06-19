import React, { useState, useEffect } from 'react';
import './TitleScreen.css';

const WARNINGS = [
  'NEVER LOOK BEHIND YOU',
  'DO NOT SPEAK YOUR REAL NAME',
  'DO NOT ANSWER THE VOICES',
  'REMEMBER WHAT YOU CHOSE',
  'THE HOSPITAL REMEMBERS TOO',
];

export default function TitleScreen({ onStart }) {
  const [phase, setPhase] = useState(0); // 0=dark, 1=title, 2=warning, 3=ready
  const [warningIdx, setWarningIdx] = useState(0);
  const [showStart, setShowStart] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 2200);
    const t3 = setTimeout(() => setPhase(3), 3800);
    const t4 = setTimeout(() => setShowStart(true), 5000);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase < 2) return;
    const interval = setInterval(() => {
      setWarningIdx(i => (i + 1) % WARNINGS.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [phase]);

  return (
    <div className="title-root">
      {/* Film grain overlay */}
      <div className="title-grain" />
      {/* Scanline */}
      <div className="title-scanline" />
      {/* Vignette */}
      <div className="title-vignette" />

      {/* Background hospital SVG */}
      <div className="title-bg-wrap">
        <svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
          <defs>
            <radialGradient id="tsky" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#08000d"/>
              <stop offset="100%" stopColor="#000"/>
            </radialGradient>
          </defs>
          <rect width="900" height="500" fill="url(#tsky)"/>
          {/* Ground */}
          <rect x="0" y="380" width="900" height="120" fill="#040002"/>
          {/* Hospital */}
          <rect x="50" y="80" width="800" height="310" fill="#080005" stroke="#0f0008" strokeWidth="1"/>
          <rect x="45" y="65" width="810" height="20" fill="#060004"/>
          {/* Wings */}
          <rect x="100" y="20" width="100" height="65" fill="#060004" stroke="#0f0008" strokeWidth="1"/>
          <rect x="700" y="20" width="100" height="65" fill="#060004" stroke="#0f0008" strokeWidth="1"/>
          {/* Cross */}
          <rect x="445" y="0" width="10" height="50" fill="#0f0008"/>
          <rect x="433" y="14" width="34" height="8" fill="#0f0008"/>
          {/* Windows row 1 - some lit */}
          {[90,175,260,345,430,515,600,685,770].map((x,i) => (
            <g key={i}>
              <rect x={x} y="100" width="65" height="55" fill={i===3?"#160a00":i===6?"#0a0012":"#040002"} stroke="#0a0006" strokeWidth="0.5"/>
              {i===3 && <rect x={x} y="100" width="65" height="55" fill="none" stroke="#441500" strokeWidth="0.5" opacity="0.5"/>}
              {i===6 && <rect x={x} y="100" width="65" height="55" fill="none" stroke="#220030" strokeWidth="0.5" opacity="0.5"/>}
            </g>
          ))}
          {/* Windows row 2 */}
          {[90,175,260,345,430,515,600,685,770].map((x,i) => (
            <rect key={i} x={x} y="185" width="65" height="55" fill="#040002" stroke="#0a0006" strokeWidth="0.5"/>
          ))}
          {/* THE figure - floor 1 third window, wrong proportions */}
          <ellipse cx="312" cy="120" rx="12" ry="14" fill="#0d0007"/>
          <rect x="304" y="132" width="16" height="22" fill="#0d0007"/>
          {/* Arms too long */}
          <line x1="306" y1="140" x2="290" y2="175" stroke="#0a0005" strokeWidth="3"/>
          <line x1="320" y1="140" x2="336" y2="175" stroke="#0a0005" strokeWidth="3"/>
          {/* Entrance */}
          <rect x="380" y="310" width="140" height="80" fill="#030001" stroke="#0a0006" strokeWidth="1"/>
          <rect x="449" y="310" width="2" height="80" fill="#060003"/>
          {/* Gate posts */}
          {[-180,-140,-100,-60,-20,20,60,100,140,180].map((offset,i) => (
            <line key={i} x1={450+offset} y1="380" x2={450+offset} y2="440" stroke="#0a0006" strokeWidth="2"/>
          ))}
          <line x1="260" y1="382" x2="640" y2="382" stroke="#0a0006" strokeWidth="2"/>
          {/* Hospital name plate */}
          <rect x="310" y="355" width="280" height="20" fill="#060003" stroke="#0a0007" strokeWidth="0.5"/>
          <text x="450" y="369" textAnchor="middle" fontFamily="serif" fontSize="11" fill="#1a0010">SAINT DYMPHNA HOSPITAL — EST. 1924</text>
          {/* Stars */}
          {Array.from({length:30},(_,i)=>(
            <circle key={i} cx={Math.sin(i*137)*400+450} cy={Math.cos(i*97)*180+120} r="0.8" fill="#0d0008" opacity={0.3+i%3*0.1}/>
          ))}
          {/* Rain */}
          {Array.from({length:25},(_,i)=>(
            <line key={i} x1={i*36+Math.sin(i)*10} y1={i*8%80} x2={i*36+Math.sin(i)*10+8} y2={i*8%80+40} stroke="#080610" strokeWidth="0.6" opacity="0.3"/>
          ))}
          {/* Lightning silhouette bg */}
          <polyline points="820,0 810,60 815,60 800,140" stroke="#220c00" strokeWidth="1" fill="none" opacity="0.3"/>
        </svg>
      </div>

      <div className="title-content">
        {/* Small found text */}
        <div className={`title-found ${phase >= 1 ? 'visible' : ''}`}>
          RECOVERED FROM: SAINT DYMPHNA PSYCHIATRIC HOSPITAL · DRIVE SECTOR 4 · CORRUPTED
        </div>

        {/* Main title */}
        <div className={`title-main ${phase >= 1 ? 'visible' : ''}`}>
          <div className="title-the">THE</div>
          <div className="title-black">BLACK</div>
          <div className="title-file">FILE</div>
        </div>

        {/* Subtitle */}
        <div className={`title-subtitle ${phase >= 2 ? 'visible' : ''}`}>
          An Interactive Horror Novel
        </div>

        {/* Warning cycling */}
        <div className={`title-warning-wrap ${phase >= 2 ? 'visible' : ''}`}>
          <div className="title-warning-label">REMEMBER:</div>
          <div className="title-warning-text" key={warningIdx}>{WARNINGS[warningIdx]}</div>
        </div>

        {/* Rules brief */}
        <div className={`title-rules ${phase >= 3 ? 'visible' : ''}`}>
          <div className="title-rule">Track your items. Track your lies. Track what you looked at.</div>
          <div className="title-rule">The hospital remembers everything.</div>
          <div className="title-rule">There are dozens of bad endings. Only one true ending.</div>
        </div>

        {/* Start */}
        {showStart && (
          <button className="title-start" onClick={onStart}>
            <span className="title-start-inner">ENTER THE HOSPITAL</span>
            <span className="title-start-note">after 2:13 AM</span>
          </button>
        )}

        {/* Bottom tag */}
        <div className={`title-footer ${phase >= 3 ? 'visible' : ''}`}>
          <span className="title-footer-num flicker-slow">148</span>
          <span className="title-footer-label">persons currently missing</span>
          <span className="title-footer-num flicker-fast">149</span>
        </div>
      </div>
    </div>
  );
}
