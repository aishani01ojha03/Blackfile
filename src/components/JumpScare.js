import React, { useEffect, useState, useCallback } from 'react';
import './JumpScare.css';

// 6 deeply unsettling SVG scenes
const SCARE_SVGS = [

  // 1. EYELESS SCREAMING FACE — fills whole screen
  `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="600" fill="#050000"/>
    <ellipse cx="400" cy="290" rx="260" ry="290" fill="#1c0a08"/>
    <ellipse cx="400" cy="270" rx="238" ry="258" fill="#160604"/>
    <ellipse cx="298" cy="210" rx="68" ry="46" fill="#0e0404"/>
    <ellipse cx="502" cy="210" rx="68" ry="46" fill="#0e0404"/>
    <ellipse cx="298" cy="210" rx="54" ry="36" fill="#000"/>
    <ellipse cx="502" cy="210" rx="54" ry="36" fill="#000"/>
    <ellipse cx="298" cy="210" rx="30" ry="20" fill="#1a0000" opacity="0.7"/>
    <ellipse cx="502" cy="210" rx="30" ry="20" fill="#1a0000" opacity="0.7"/>
    <path d="M220,345 Q280,295 400,410 Q520,295 580,345 Q548,510 400,522 Q252,510 220,345Z" fill="#000"/>
    <rect x="256" y="345" width="34" height="54" rx="3" fill="#ede5d5"/>
    <rect x="296" y="338" width="38" height="62" rx="3" fill="#f5ede0"/>
    <rect x="341" y="335" width="38" height="66" rx="3" fill="#f5ede0"/>
    <rect x="386" y="334" width="38" height="68" rx="3" fill="#f5ede0"/>
    <rect x="431" y="335" width="38" height="66" rx="3" fill="#f5ede0"/>
    <rect x="476" y="338" width="34" height="62" rx="3" fill="#ede5d5"/>
    <rect x="264" y="450" width="30" height="42" rx="3" fill="#e5ddc8"/>
    <rect x="300" y="456" width="32" height="38" rx="3" fill="#ede5d5"/>
    <rect x="338" y="458" width="32" height="36" rx="3" fill="#ede5d5"/>
    <rect x="376" y="458" width="32" height="36" rx="3" fill="#ede5d5"/>
    <rect x="414" y="456" width="32" height="38" rx="3" fill="#ede5d5"/>
    <rect x="452" y="450" width="30" height="42" rx="3" fill="#e5ddc8"/>
    <ellipse cx="400" cy="480" rx="55" ry="32" fill="#7a0f1e"/>
    <path d="M120,110 Q200,150 270,210" stroke="#3a0008" stroke-width="2.5" fill="none" opacity="0.7"/>
    <path d="M680,105 Q600,150 530,210" stroke="#3a0008" stroke-width="2.5" fill="none" opacity="0.7"/>
    <path d="M400,10 Q390,80 380,145" stroke="#3a0008" stroke-width="1.8" fill="none" opacity="0.5"/>
    <path d="M160,300 Q180,310 175,340 Q170,360 185,370" stroke="#4a0010" stroke-width="1.5" fill="none" opacity="0.5"/>
    <path d="M640,300 Q620,310 625,340 Q630,360 615,370" stroke="#4a0010" stroke-width="1.5" fill="none" opacity="0.5"/>
    <text x="400" y="42" text-anchor="middle" font-family="serif" font-size="22" fill="#220008" letter-spacing="5" opacity="0.8">DON'T TURN AROUND</text>
  </svg>`,

  // 2. THE NURSE — extreme close up, right in your face
  `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="600" fill="#020006"/>
    <ellipse cx="400" cy="270" rx="320" ry="320" fill="#180e0d"/>
    <ellipse cx="400" cy="255" rx="295" ry="295" fill="#130a09"/>
    <polygon points="90,115 710,115 655,175 145,175" fill="#cccccc" opacity="0.10"/>
    <rect x="378" y="110" width="44" height="70" fill="#cc0010" opacity="0.35"/>
    <rect x="360" y="142" width="80" height="20" fill="#cc0010" opacity="0.35"/>
    <ellipse cx="286" cy="218" rx="78" ry="54" fill="#100807"/>
    <ellipse cx="514" cy="218" rx="78" ry="54" fill="#100807"/>
    <ellipse cx="286" cy="218" rx="62" ry="42" fill="#090505"/>
    <ellipse cx="514" cy="218" rx="62" ry="42" fill="#090505"/>
    <ellipse cx="286" cy="218" rx="40" ry="28" fill="#070303"/>
    <ellipse cx="514" cy="218" rx="40" ry="28" fill="#070303"/>
    <path d="M160,340 Q230,290 400,408 Q570,290 640,340 Q610,478 400,490 Q190,478 160,340Z" fill="#000"/>
    ${Array.from({length:10},(_,i)=>`<rect x="${188+i*43}" y="${342}" width="${36}" height="${50}" rx="3" fill="#f0e8d8" opacity="0.92"/>`).join('')}
    ${Array.from({length:9},(_,i)=>`<rect x="${196+i*43}" y="${436}" width="${34}" height="${38}" rx="3" fill="#e8e0cc" opacity="0.88"/>`).join('')}
    <ellipse cx="400" cy="465" rx="58" ry="36" fill="#7a0f1e"/>
    <path d="M160,342 Q140,375 148,418 Q155,445 162,452" stroke="#880010" stroke-width="3" fill="none" opacity="0.75"/>
    <path d="M640,342 Q660,375 652,418 Q645,445 638,452" stroke="#880010" stroke-width="3" fill="none" opacity="0.75"/>
    <text x="400" y="42" text-anchor="middle" font-family="serif" font-size="20" fill="#330012" letter-spacing="4" opacity="0.9">WE FINALLY FOUND YOUR FILE</text>
    <text x="400" y="570" text-anchor="middle" font-family="monospace" font-size="13" fill="#220008" letter-spacing="3" opacity="0.7">ADMISSION DATE: THE DAY YOU WERE BORN</text>
  </svg>`,

  // 3. THE BROTHER — arms impossibly long, hovering, filling screen
  `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="600" fill="#000"/>
    <polygon points="0,0 355,235 445,235 800,0" fill="#030002"/>
    <polygon points="0,600 355,365 445,365 800,600" fill="#050003"/>
    <ellipse cx="400" cy="118" rx="105" ry="118" fill="#140a08"/>
    <rect x="312" y="230" width="176" height="290" fill="#140a08"/>
    <line x1="318" y1="255" x2="-30" y2="570" stroke="#140a08" stroke-width="44"/>
    <line x1="482" y1="255" x2="830" y2="570" stroke="#140a08" stroke-width="44"/>
    ${Array.from({length:7},(_,i)=>`<line x1="${-30+i*12}" y1="570" x2="${-44+i*12}" y2="${600}" stroke="#100806" stroke-width="9"/>`).join('')}
    ${Array.from({length:7},(_,i)=>`<line x1="${830-i*12}" y1="570" x2="${844-i*12}" y2="${600}" stroke="#100806" stroke-width="9"/>`).join('')}
    <circle cx="366" cy="100" r="22" fill="#000"/>
    <circle cx="434" cy="100" r="22" fill="#000"/>
    <circle cx="370" cy="104" r="11" fill="#660010"/>
    <circle cx="438" cy="104" r="11" fill="#660010"/>
    <circle cx="372" cy="106" r="5" fill="#000"/>
    <circle cx="440" cy="106" r="5" fill="#000"/>
    <path d="M358,158 Q400,178 442,158" stroke="#3a0808" stroke-width="2.5" fill="none"/>
    <line x1="400" y1="520" x2="400" y2="600" stroke="#000" stroke-width="80"/>
    <ellipse cx="400" cy="522" rx="130" ry="18" fill="#0a0004" opacity="0.5"/>
    <text x="400" y="32" text-anchor="middle" font-family="serif" font-size="22" fill="#4a0008" letter-spacing="4" opacity="0.9">IT LEARNED MY FACE</text>
    <text x="400" y="580" text-anchor="middle" font-family="serif" font-size="14" fill="#2a0006" letter-spacing="2" opacity="0.8">I CAME BACK FOR MY BROTHER</text>
  </svg>`,

  // 4. STATIC TV FACE — glitched corruption
  `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="600" fill="#000"/>
    <rect x="30" y="20" width="740" height="560" rx="10" fill="#060006" stroke="#330033" stroke-width="2"/>
    <rect x="48" y="36" width="704" height="528" fill="#020002"/>
    ${Array.from({length:80},(_,i)=>`<rect x="${(i*97)%704+48}" y="${(i*47)%528+36}" width="${5+i%12}" height="${4+i%7}" fill="#${i%3===0?'3a003a':i%3===1?'280028':'160016'}" opacity="${0.2+i%5*0.06}"/>`).join('')}
    <ellipse cx="400" cy="285" rx="185" ry="205" fill="#0e0008" opacity="0.92"/>
    <rect x="288" y="198" width="80" height="44" fill="#cc0030" opacity="0.95"/>
    <rect x="432" y="198" width="80" height="44" fill="#cc0030" opacity="0.95"/>
    ${Array.from({length:7},(_,i)=>`<rect x="288" y="${198+i*6}" width="80" height="2" fill="#000" opacity="${0.35+i*0.07}"/>`).join('')}
    ${Array.from({length:7},(_,i)=>`<rect x="432" y="${198+i*6}" width="80" height="2" fill="#000" opacity="${0.35+i*0.07}"/>`).join('')}
    <rect x="285" y="308" width="230" height="118" fill="#000" opacity="0.95"/>
    <rect x="285" y="308" width="230" height="6" fill="#cc0020" opacity="0.7"/>
    <rect x="285" y="420" width="230" height="6" fill="#cc0020" opacity="0.7"/>
    ${Array.from({length:9},(_,i)=>`<rect x="${292+i*25}" y="316" width="20" height="40" fill="#ede5d5" opacity="0.88"/>`).join('')}
    ${Array.from({length:8},(_,i)=>`<rect x="${297+i*25}" y="378" width="18" height="30" fill="#e5ddc8" opacity="0.85"/>`).join('')}
    ${Array.from({length:38},(_,i)=>`<rect x="48" y="${36+i*14}" width="704" height="4" fill="#000" opacity="0.22"/>`).join('')}
    <rect x="48" y="170" width="240" height="10" fill="#330033" opacity="0.55"/>
    <rect x="520" y="320" width="180" height="8" fill="#220044" opacity="0.5"/>
    <rect x="48" y="410" width="140" height="14" fill="#440022" opacity="0.45"/>
    <rect x="620" y="130" width="110" height="8" fill="#330022" opacity="0.4"/>
    <text x="90" y="72" font-family="monospace" font-size="16" fill="#440033" letter-spacing="2">CH 13 ● LIVE ●●</text>
    <text x="400" y="510" text-anchor="middle" font-family="monospace" font-size="14" fill="#440022" letter-spacing="3">DON'T LET HIM FINISH THE BOOK</text>
    <text x="400" y="542" text-anchor="middle" font-family="monospace" font-size="11" fill="#280014" letter-spacing="2">YOU ARE THE PATIENT</text>
  </svg>`,

  // 5. JUST EYES IN THE DARK — massive, ancient
  `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="600" fill="#000"/>
    <ellipse cx="220" cy="300" rx="148" ry="105" fill="#100005"/>
    <ellipse cx="220" cy="300" rx="122" ry="84" fill="#030000"/>
    <ellipse cx="228" cy="306" rx="62" ry="44" fill="#660010"/>
    <ellipse cx="232" cy="310" rx="38" ry="28" fill="#3a0008"/>
    <ellipse cx="236" cy="314" rx="18" ry="14" fill="#000"/>
    <ellipse cx="210" cy="292" rx="10" ry="8" fill="#ffffff" opacity="0.12"/>
    <ellipse cx="580" cy="300" rx="148" ry="105" fill="#100005"/>
    <ellipse cx="580" cy="300" rx="122" ry="84" fill="#030000"/>
    <ellipse cx="572" cy="306" rx="62" ry="44" fill="#660010"/>
    <ellipse cx="568" cy="310" rx="38" ry="28" fill="#3a0008"/>
    <ellipse cx="564" cy="314" rx="18" ry="14" fill="#000"/>
    <ellipse cx="590" cy="292" rx="10" ry="8" fill="#ffffff" opacity="0.12"/>
    <ellipse cx="400" cy="800" rx="600" ry="420" fill="#060002" opacity="0.5"/>
    <ellipse cx="400" cy="560" rx="180" ry="40" fill="#0c0004" opacity="0.7"/>
    <path d="M0,380 Q200,360 400,400 Q600,360 800,380" stroke="#0d0004" stroke-width="1.5" fill="none" opacity="0.5"/>
    <text x="400" y="56" text-anchor="middle" font-family="serif" font-size="18" fill="#2a0008" letter-spacing="5" opacity="0.75">I WAS BORN THE FIRST TIME</text>
    <text x="400" y="80" text-anchor="middle" font-family="serif" font-size="18" fill="#2a0008" letter-spacing="5" opacity="0.75">A HUMAN FORGOT ANOTHER HUMAN</text>
    <text x="400" y="548" text-anchor="middle" font-family="serif" font-size="14" fill="#220006" letter-spacing="3" opacity="0.6">I HAVE BEEN HUNGRY EVER SINCE</text>
  </svg>`,

  // 6. YOUR PATIENT FILE — blood-smeared, handprint
  `<svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <rect width="800" height="600" fill="#080500"/>
    <rect x="60" y="32" width="680" height="536" fill="#c8c0a0" rx="3"/>
    <rect x="60" y="32" width="680" height="536" fill="#a09878" opacity="0.25"/>
    ${Array.from({length:20},(_,i)=>`<line x1="76" y1="${100+i*22}" x2="724" y2="${100+i*22}" stroke="#988870" stroke-width="0.7" opacity="0.5"/>`).join('')}
    <rect x="60" y="32" width="680" height="52" fill="#7a6840"/>
    <text x="400" y="66" text-anchor="middle" font-family="monospace" font-size="18" fill="#f0e8d0" letter-spacing="5">SAINT DYMPHNA HOSPITAL</text>
    <text x="88" y="128" font-family="monospace" font-size="13" fill="#3a2810">PATIENT NAME:</text>
    <text x="310" y="128" font-family="monospace" font-size="15" fill="#cc0010">YOU</text>
    <text x="88" y="155" font-family="monospace" font-size="13" fill="#3a2810">ADMISSION DATE:</text>
    <text x="310" y="155" font-family="monospace" font-size="14" fill="#5a3010">THE DAY YOU WERE BORN</text>
    <text x="88" y="182" font-family="monospace" font-size="13" fill="#3a2810">DIAGNOSIS:</text>
    <text x="310" y="182" font-family="monospace" font-size="13" fill="#880010">PERSISTENT DELUSION OF EXISTING</text>
    <text x="88" y="209" font-family="monospace" font-size="13" fill="#3a2810">VISITS THIS CYCLE:</text>
    <text x="310" y="209" font-family="monospace" font-size="15" fill="#5a3010">47</text>
    <text x="88" y="236" font-family="monospace" font-size="13" fill="#3a2810">STATUS:</text>
    <text x="310" y="236" font-family="monospace" font-size="14" fill="#cc0010">UNAWARE. CHRONIC. RECURRING.</text>
    <rect x="490" y="248" width="180" height="68" rx="4" fill="none" stroke="#cc0010" stroke-width="3" transform="rotate(-12,580,282)"/>
    <text x="580" y="275" text-anchor="middle" font-family="monospace" font-size="16" fill="#cc0010" transform="rotate(-12,580,282)" letter-spacing="2">CHRONIC</text>
    <text x="580" y="296" text-anchor="middle" font-family="monospace" font-size="14" fill="#cc0010" transform="rotate(-12,580,282)">CASE #47</text>
    <ellipse cx="340" cy="378" rx="225" ry="34" fill="#880010" opacity="0.52" transform="rotate(-4,340,378)"/>
    <ellipse cx="420" cy="398" rx="160" ry="22" fill="#660008" opacity="0.42" transform="rotate(3,420,398)"/>
    <ellipse cx="280" cy="410" rx="80" ry="14" fill="#440006" opacity="0.35" transform="rotate(-6,280,410)"/>
    <path d="M130,450 Q140,430 155,425 Q148,448 160,460 Q155,440 175,435 Q165,452 178,468 Q170,448 190,445 Q182,462 196,475" stroke="#770010" stroke-width="2" fill="none" opacity="0.5"/>
    <text x="88" y="492" font-family="serif" font-size="14" fill="#3a1808" font-style="italic">Note: Patient always returns. Patient always makes</text>
    <text x="88" y="514" font-family="serif" font-size="14" fill="#3a1808" font-style="italic">the same choices. Patient always finds the hospital.</text>
    <text x="88" y="536" font-family="serif" font-size="14" fill="#3a1808" font-style="italic">Patient never escapes. Patient never—</text>
    <rect x="88" y="540" width="420" height="20" fill="#880010" opacity="0.45"/>
    <text x="400" y="572" text-anchor="middle" font-family="monospace" font-size="12" fill="#1a0800" letter-spacing="2">THIS IS YOUR 47TH VISIT</text>
  </svg>`,
];

// Scare types: 0-5 = face SVGs, 6+ = atmospheric (no face)
// Atmospheric types: 'static','scream','bang','flash','whisper','glitch','redflash'
const SCARE_MAP = {
  // Face scares — big moments
  'i3':           0,          // Entering hospital — eyeless face
  'i5':           2,          // Room 413 — the brother
  'i7':           1,          // The nurse scene
  'i9':           3,          // CCTV — TV glitch face
  'i12':          2,          // Faceless patients — the brother
  'i14':          4,          // Code Black — eyes in dark
  'i21':          3,          // TV screen scene
  'i26':          4,          // Revelation — eyes in dark
  'i27':          4,          // Walls speaking
  'i30':          4,          // Creature speaks — eyes
  'final_choice': 5,          // Patient file

  // Atmospheric scares — unexpected, no face
  'i2':           'bang',      // Guard speaks — sudden bang
  'i4':           'static',    // Three paths — TV static burst
  'i4_basement':  'whisper',   // Basement — close whisper
  'i6':           'scream',    // Matching footsteps — distant scream
  'i8':           'scream',    // Brother screaming
  'i10':          'bang',      // Hand covers eyes — bang
  'i11':          'flash',     // Steel door — red flash
  'i13':          'whisper',   // The questions — whisper
  'i15':          'static',    // Copies of you — static
  'i16':          'glitch',    // Narrator warning — glitch
  'i18':          'bang',      // Knocking in cabinet — loud knock
  'i19':          'whisper',   // Patient Zero — close whisper  
  'i20':          'flash',     // Children's ward — flash
  'i22':          'scream',    // Terrified nurse — short scream
  'i23':          'whisper',   // Figure at end — whisper your name
  'i24':          'bang',      // Older you — impact
  'i25':          'glitch',    // The photograph — glitch
  'i28':          'redflash',  // Iron door — deep red flash
  'i29':          'whisper',   // Archive — many whispers
};

const MIN_BETWEEN = 2; // min scenes between scares (tighter)
const MAX_SCARES  = 6; // more scares allowed — mix of types

class JumpScareEngine {
  constructor() {
    this.sceneCount      = 0;
    this.lastScareAt     = -99;
    this.scaresGiven     = 0;
    this.listeners       = [];
  }
  on(cb)  { this.listeners.push(cb); return () => { this.listeners = this.listeners.filter(l=>l!==cb); }; }
  emit(d) { this.listeners.forEach(l=>l(d)); }

  visit(sceneId) {
    this.sceneCount++;
    const scare = SCARE_MAP[sceneId];
    if (
      scare !== undefined &&
      this.scaresGiven < MAX_SCARES &&
      (this.sceneCount - this.lastScareAt) >= MIN_BETWEEN
    ) {
      this.lastScareAt = this.sceneCount;
      this.scaresGiven++;
      // Delay: 1.0–3.0s — player reads, then scare hits
      const delay = 1000 + Math.random() * 2000;
      if (typeof scare === 'number') {
        // Face scare
        setTimeout(() => this.emit({ type: 'face', svg: SCARE_SVGS[scare] }), delay);
      } else {
        // Atmospheric scare
        setTimeout(() => this.emit({ type: scare }), delay);
      }
    }
  }

  reset() {
    this.sceneCount = 0; this.lastScareAt = -99; this.scaresGiven = 0;
  }
}

export const jumpScare = new JumpScareEngine();

// ── ATMOSPHERIC SCARE COMPONENTS ──────────────────────────────

// StaticScare: TV static burst filling the screen
function StaticScare({ onDone }) {
  const [phase, setPhase] = React.useState('in');
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'), 60);
    const t2 = setTimeout(() => setPhase('out'), 1200);
    const t3 = setTimeout(onDone, 1450);
    return () => [t1,t2,t3].forEach(clearTimeout);
  }, [onDone]);
  return (
    <div className={`atm-root atm-${phase}`} onClick={() => { setPhase('out'); setTimeout(onDone, 200); }}>
      <div className="atm-static-noise" />
      <div className="atm-static-scanlines" />
      <div className="atm-static-text">NO SIGNAL</div>
    </div>
  );
}

// ScreamScare: pure black screen, text, then silence
function ScreamScare({ onDone }) {
  const [phase, setPhase] = React.useState('black');
  const [showText, setShowText] = React.useState(false);
  React.useEffect(() => {
    const t1 = setTimeout(() => { setPhase('active'); setShowText(true); }, 50);
    const t2 = setTimeout(() => setShowText(false), 900);
    const t3 = setTimeout(() => setPhase('out'), 1100);
    const t4 = setTimeout(onDone, 1350);
    return () => [t1,t2,t3,t4].forEach(clearTimeout);
  }, [onDone]);
  return (
    <div className={`atm-root atm-scream atm-${phase}`} onClick={() => { setPhase('out'); setTimeout(onDone, 180); }}>
      {showText && <div className="atm-scream-text">HELP ME</div>}
      <div className="atm-scream-lines" />
    </div>
  );
}

// BangScare: black screen with a single massive flash + shockwave
function BangScare({ onDone }) {
  const [phase, setPhase] = React.useState('black');
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('bang'), 40);
    const t2 = setTimeout(() => setPhase('ring'), 180);
    const t3 = setTimeout(() => setPhase('fade'), 500);
    const t4 = setTimeout(() => setPhase('out'), 700);
    const t5 = setTimeout(onDone, 900);
    return () => [t1,t2,t3,t4,t5].forEach(clearTimeout);
  }, [onDone]);
  return (
    <div className={`atm-root atm-bang atm-bang-${phase}`} onClick={() => { setPhase('out'); setTimeout(onDone, 150); }}>
      <div className="atm-bang-flash" />
      <div className="atm-bang-ring" />
      <div className="atm-bang-ring atm-bang-ring2" />
    </div>
  );
}

// FlashScare: white flash, then dark
function FlashScare({ onDone }) {
  const [phase, setPhase] = React.useState('black');
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('flash'), 30);
    const t2 = setTimeout(() => setPhase('afterimage'), 140);
    const t3 = setTimeout(() => setPhase('out'), 600);
    const t4 = setTimeout(onDone, 800);
    return () => [t1,t2,t3,t4].forEach(clearTimeout);
  }, [onDone]);
  return (
    <div className={`atm-root atm-flash atm-flash-${phase}`} onClick={() => { setPhase('out'); setTimeout(onDone, 150); }}>
      <div className="atm-flash-core" />
      <div className="atm-flash-bloom" />
    </div>
  );
}

// WhisperScare: almost nothing — just text that appears close up in darkness
function WhisperScare({ onDone }) {
  const [phase, setPhase] = React.useState('hidden');
  const whispers = ["don't look behind you", "i see you", "come back", "don't turn around", "i learned your name", "please don't forget me", "you've been here before"];
  const text = React.useRef(whispers[Math.floor(Math.random() * whispers.length)]);
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('fade-in'), 200);
    const t2 = setTimeout(() => setPhase('hold'), 800);
    const t3 = setTimeout(() => setPhase('fade-out'), 2200);
    const t4 = setTimeout(onDone, 2700);
    return () => [t1,t2,t3,t4].forEach(clearTimeout);
  }, [onDone]);
  return (
    <div className={`atm-root atm-whisper atm-whisper-${phase}`} onClick={() => { setPhase('fade-out'); setTimeout(onDone, 300); }}>
      <div className="atm-whisper-text">{text.current}</div>
      <div className="atm-whisper-vignette" />
    </div>
  );
}

// GlitchScare: screen tears apart in digital corruption
function GlitchScare({ onDone }) {
  const [phase, setPhase] = React.useState('in');
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('active'), 50);
    const t2 = setTimeout(() => setPhase('out'), 900);
    const t3 = setTimeout(onDone, 1100);
    return () => [t1,t2,t3].forEach(clearTimeout);
  }, [onDone]);
  return (
    <div className={`atm-root atm-glitch atm-glitch-${phase}`} onClick={() => { setPhase('out'); setTimeout(onDone, 180); }}>
      <div className="atm-glitch-bar atm-gb1" />
      <div className="atm-glitch-bar atm-gb2" />
      <div className="atm-glitch-bar atm-gb3" />
      <div className="atm-glitch-bar atm-gb4" />
      <div className="atm-glitch-noise" />
      <div className="atm-glitch-text">ERROR</div>
    </div>
  );
}

// RedFlashScare: deep blood red fills everything
function RedFlashScare({ onDone }) {
  const [phase, setPhase] = React.useState('black');
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('red'), 40);
    const t2 = setTimeout(() => setPhase('dark-red'), 300);
    const t3 = setTimeout(() => setPhase('out'), 900);
    const t4 = setTimeout(onDone, 1100);
    return () => [t1,t2,t3,t4].forEach(clearTimeout);
  }, [onDone]);
  return (
    <div className={`atm-root atm-redflash atm-redflash-${phase}`} onClick={() => { setPhase('out'); setTimeout(onDone, 150); }}>
      <div className="atm-redflash-core" />
      <div className="atm-redflash-drip" />
    </div>
  );
}

// ── MAIN JUMPSCARE COMPONENT ──────────────────────────────
export default function JumpScare({ svg, scaretype, onDone }) {
  // Atmospheric scare routing
  if (scaretype === 'static')   return <StaticScare   onDone={onDone} />;
  if (scaretype === 'scream')   return <ScreamScare   onDone={onDone} />;
  if (scaretype === 'bang')     return <BangScare     onDone={onDone} />;
  if (scaretype === 'flash')    return <FlashScare    onDone={onDone} />;
  if (scaretype === 'whisper')  return <WhisperScare  onDone={onDone} />;
  if (scaretype === 'glitch')   return <GlitchScare   onDone={onDone} />;
  if (scaretype === 'redflash') return <RedFlashScare onDone={onDone} />;


  // Face scare — original
  const [phase, setPhase] = React.useState('black');

  const dismiss = React.useCallback(() => {
    setPhase('out');
    setTimeout(onDone, 220);
  }, [onDone]);

  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase('flash'),  80);
    const t2 = setTimeout(() => setPhase('face'),   180);
    const t3 = setTimeout(() => setPhase('hold'),   380);
    const t4 = setTimeout(() => setPhase('out'),    2200);
    const t5 = setTimeout(() => onDone(),           2450);
    return () => [t1,t2,t3,t4,t5].forEach(clearTimeout);
  }, [onDone]);

  return (
    <div
      className={`js-root js-${phase}`}
      onClick={dismiss}
      onTouchEnd={dismiss}
    >
      <div className="js-flash-layer" />
      <div className="js-face" dangerouslySetInnerHTML={{ __html: svg }} />
      <div className="js-glitch-r" />
      <div className="js-glitch-b" />
      <div className="js-scanlines" />
      <div className="js-noise" />
      <div className="js-vignette" />
      <div className="js-hint">tap to continue</div>
    </div>
  );
}
