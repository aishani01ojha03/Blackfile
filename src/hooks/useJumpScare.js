// ============================================================
// Jump Scare Engine — SVG faces + audio + screen flash
// Triggered randomly during scene transitions, never twice in a row
// ============================================================

import { audio } from './useAudio';

// SVG jump scare faces — each is a different horror
const SCARE_FACES = [

  // Face 1: Eyeless screaming mouth
  `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#0a0000"/>
    <ellipse cx="200" cy="140" rx="120" ry="140" fill="#1a0a08"/>
    <ellipse cx="200" cy="130" rx="110" ry="120" fill="#150806"/>
    <!-- Smooth where eyes should be -->
    <ellipse cx="158" cy="105" rx="32" ry="22" fill="#120605"/>
    <ellipse cx="242" cy="105" rx="32" ry="22" fill="#120605"/>
    <!-- Hollow eye sockets - deep black -->
    <ellipse cx="158" cy="105" rx="26" ry="18" fill="#000"/>
    <ellipse cx="242" cy="105" rx="26" ry="18" fill="#000"/>
    <!-- Screaming mouth -->
    <path d="M130,175 Q160,155 200,205 Q240,155 270,175 Q250,260 200,265 Q150,260 130,175Z" fill="#000"/>
    <!-- Teeth top -->
    <rect x="148" y="175" width="18" height="28" rx="2" fill="#e8e0d0"/>
    <rect x="170" y="172" width="20" height="32" rx="2" fill="#f0e8d8"/>
    <rect x="194" y="171" width="20" height="34" rx="2" fill="#f0e8d8"/>
    <rect x="218" y="172" width="18" height="30" rx="2" fill="#e8e0d0"/>
    <!-- Teeth bottom -->
    <rect x="155" y="230" width="16" height="22" rx="2" fill="#e0d8c8"/>
    <rect x="176" y="233" width="18" height="20" rx="2" fill="#e8e0d0"/>
    <rect x="199" y="233" width="18" height="20" rx="2" fill="#e8e0d0"/>
    <rect x="222" y="230" width="16" height="22" rx="2" fill="#e0d8c8"/>
    <!-- Tongue -->
    <ellipse cx="200" cy="235" rx="28" ry="18" fill="#8a1020"/>
    <!-- Veins / cracks on face -->
    <path d="M80,60 Q120,80 140,105" stroke="#440010" stroke-width="1.5" fill="none" opacity="0.7"/>
    <path d="M320,55 Q280,80 260,105" stroke="#440010" stroke-width="1.5" fill="none" opacity="0.7"/>
    <path d="M200,10 Q195,40 190,75" stroke="#440010" stroke-width="1" fill="none" opacity="0.5"/>
    <!-- Dark rings around sockets -->
    <ellipse cx="158" cy="105" rx="36" ry="26" fill="none" stroke="#2a0008" stroke-width="3"/>
    <ellipse cx="242" cy="105" rx="36" ry="26" fill="none" stroke="#2a0008" stroke-width="3"/>
    <!-- Red glow from eye sockets -->
    <ellipse cx="158" cy="105" rx="18" ry="12" fill="#330000" opacity="0.6"/>
    <ellipse cx="242" cy="105" rx="18" ry="12" fill="#330000" opacity="0.6"/>
  </svg>`,

  // Face 2: The Nurse — close up, no eyes, wrong smile
  `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#030008"/>
    <!-- Background static -->
    <rect x="0" y="0" width="400" height="300" fill="#050005" opacity="0.5"/>
    <!-- Head filling most of screen -->
    <ellipse cx="200" cy="135" rx="155" ry="160" fill="#1a0f0e"/>
    <ellipse cx="200" cy="125" rx="140" ry="140" fill="#160c0b"/>
    <!-- Nurse cap -->
    <polygon points="60,60 340,60 310,90 90,90" fill="#cccccc" opacity="0.12"/>
    <rect x="185" y="55" width="30" height="38" fill="#cc0010" opacity="0.4"/>
    <rect x="175" y="73" width="50" height="12" fill="#cc0010" opacity="0.4"/>
    <!-- NO eyes — smooth skin -->
    <ellipse cx="148" cy="115" rx="38" ry="26" fill="#130a09"/>
    <ellipse cx="252" cy="115" rx="38" ry="26" fill="#130a09"/>
    <!-- Slight indent where eyes were -->
    <ellipse cx="148" cy="115" rx="30" ry="20" fill="#0f0807"/>
    <ellipse cx="252" cy="115" rx="30" ry="20" fill="#0f0807"/>
    <!-- Too-wide smile -->
    <path d="M100,175 Q150,145 200,210 Q250,145 300,175" stroke="#661020" stroke-width="3" fill="none"/>
    <path d="M95,178 Q148,143 200,215 Q252,143 305,178 Q290,240 200,248 Q110,240 95,178Z" fill="#080005"/>
    <!-- Teeth — too many, too white -->
    ${Array.from({length:9},(_,i)=>`<rect x="${118+i*20}" y="${178}" width="${16}" height="${24}" rx="2" fill="#f0ece0" opacity="0.9"/>`).join('')}
    <!-- Blood from smile corners -->
    <path d="M95,178 Q85,195 90,215" stroke="#8a0010" stroke-width="2" fill="none" opacity="0.8"/>
    <path d="M305,178 Q315,195 310,215" stroke="#8a0010" stroke-width="2" fill="none" opacity="0.8"/>
    <!-- Uniform collar -->
    <rect x="60" y="260" width="280" height="40" fill="#c8c8c8" opacity="0.08"/>
    <line x1="200" y1="260" x2="200" y2="300" stroke="#aaaaaa" stroke-width="1" opacity="0.1"/>
    <!-- Blood stains on uniform -->
    <ellipse cx="155" cy="275" rx="18" ry="12" fill="#550010" opacity="0.5"/>
    <ellipse cx="240" cy="280" rx="12" ry="8" fill="#550010" opacity="0.4"/>
    <!-- Text -->
    <text x="200" y="30" text-anchor="middle" font-family="serif" font-size="14" fill="#441020" letter-spacing="3">WE FINALLY FOUND YOUR FILE</text>
  </svg>`,

  // Face 3: The Brother — wrong proportions, arms too long
  `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#000"/>
    <!-- Dark hospital corridor bg -->
    <polygon points="0,0 180,120 220,120 400,0" fill="#030002"/>
    <polygon points="0,300 180,180 220,180 400,300" fill="#050003"/>
    <!-- Figure taking up entire frame -->
    <!-- Head -->
    <ellipse cx="200" cy="60" rx="55" ry="62" fill="#100808"/>
    <!-- Body -->
    <rect x="158" y="118" width="84" height="160" fill="#100808"/>
    <!-- Arms — WAY too long, reaching past the frame -->
    <line x1="162" y1="130" x2="-20" y2="295" stroke="#100808" stroke-width="22"/>
    <line x1="238" y1="130" x2="420" y2="295" stroke="#100808" stroke-width="22"/>
    <!-- Fingers (too many) -->
    ${[-20,-8,4,16,28,40].map((o,i)=>`<line x1="${-20+o}" y1="295" x2="${-30+o}" y2="${310}" stroke="#0e0606" stroke-width="5"/>`).join('')}
    ${[-20,-8,4,16,28,40].map((o,i)=>`<line x1="${420-o}" y1="295" x2="${430-o}" y2="${310}" stroke="#0e0606" stroke-width="5"/>`).join('')}
    <!-- Eyes — slightly off, too far apart -->
    <circle cx="178" cy="52" r="12" fill="#000"/>
    <circle cx="222" cy="52" r="12" fill="#000"/>
    <!-- Iris — wrong color, slightly wrong position -->
    <circle cx="180" cy="54" r="6" fill="#550010"/>
    <circle cx="224" cy="54" r="6" fill="#550010"/>
    <circle cx="181" cy="55" r="3" fill="#000"/>
    <circle cx="225" cy="55" r="3" fill="#000"/>
    <!-- Smile — practiced, slightly off -->
    <path d="M172,82 Q200,96 228,82" stroke="#441010" stroke-width="2" fill="none"/>
    <!-- His feet don't touch floor -->
    <rect x="172" y="278" width="24" height="22" rx="3" fill="#0f0808"/>
    <rect x="204" y="278" width="24" height="22" rx="3" fill="#0f0808"/>
    <!-- Hovering gap -->
    <rect x="160" y="300" width="80" height="4" fill="#000"/>
    <!-- Caption -->
    <text x="200" y="16" text-anchor="middle" font-family="serif" font-size="13" fill="#551020" letter-spacing="2">IT LEARNED MY FACE</text>
  </svg>`,

  // Face 4: Static TV face — pixel corruption
  `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#000"/>
    <!-- TV frame -->
    <rect x="20" y="15" width="360" height="270" rx="8" fill="#080008" stroke="#220022" stroke-width="2"/>
    <rect x="30" y="25" width="340" height="250" fill="#020002"/>
    <!-- Static noise background -->
    ${Array.from({length:60},(_,i)=>`<rect x="${(i*37)%340+30}" y="${(i*23)%250+25}" width="${4+i%8}" height="${3+i%5}" fill="#${i%3===0?'330033':i%3===1?'220022':'110011'}" opacity="${0.3+i%4*0.1}"/>`).join('')}
    <!-- Face emerging from static -->
    <ellipse cx="200" cy="135" rx="90" ry="100" fill="#0d0008" opacity="0.9"/>
    <!-- Glitched eyes -->
    <rect x="148" y="100" width="36" height="20" fill="#cc0030" opacity="0.9"/>
    <rect x="216" y="100" width="36" height="20" fill="#cc0030" opacity="0.9"/>
    <!-- Eye corruption lines -->
    ${Array.from({length:5},(_,i)=>`<rect x="148" y="${100+i*4}" width="36" height="2" fill="#000" opacity="${0.4+i*0.1}"/>`).join('')}
    ${Array.from({length:5},(_,i)=>`<rect x="216" y="${100+i*4}" width="36" height="2" fill="#000" opacity="${0.4+i*0.1}"/>`).join('')}
    <!-- Screaming mouth — glitched -->
    <rect x="148" y="155" width="104" height="55" fill="#000" opacity="0.9"/>
    <rect x="148" y="155" width="104" height="4" fill="#cc0020" opacity="0.6"/>
    <rect x="148" y="206" width="104" height="4" fill="#cc0020" opacity="0.6"/>
    <!-- Teeth as pixels -->
    ${Array.from({length:8},(_,i)=>`<rect x="${152+i*13}" y="158" width="10" height="20" fill="#e8e0d0" opacity="0.85"/>`).join('')}
    ${Array.from({length:7},(_,i)=>`<rect x="${155+i*13}" y="188" width="10" height="15" fill="#d8d0c0" opacity="0.8"/>`).join('')}
    <!-- Scan lines over everything -->
    ${Array.from({length:30},(_,i)=>`<rect x="30" y="${25+i*8}" width="340" height="2" fill="#000" opacity="0.25"/>`).join('')}
    <!-- Glitch artifacts -->
    <rect x="30" y="85" width="120" height="6" fill="#330033" opacity="0.5"/>
    <rect x="250" y="160" width="80" height="4" fill="#220044" opacity="0.5"/>
    <rect x="30" y="200" width="60" height="8" fill="#440022" opacity="0.4"/>
    <!-- Channel text -->
    <text x="50" y="50" font-family="monospace" font-size="11" fill="#440033" letter-spacing="1">CH 13 ● LIVE</text>
    <text x="200" y="258" text-anchor="middle" font-family="monospace" font-size="10" fill="#440022" letter-spacing="2">DON'T LET HIM FINISH</text>
  </svg>`,

  // Face 5: Just eyes in complete darkness — the creature
  `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#000"/>
    <!-- Absolute dark — just two massive eyes -->
    <!-- Left eye -->
    <ellipse cx="120" cy="150" rx="70" ry="50" fill="#0f0005"/>
    <ellipse cx="120" cy="150" rx="58" ry="40" fill="#000"/>
    <ellipse cx="125" cy="153" rx="30" ry="22" fill="#660010"/>
    <ellipse cx="127" cy="155" rx="18" ry="14" fill="#330005"/>
    <ellipse cx="128" cy="156" rx="8" ry="7" fill="#000"/>
    <!-- Light reflection -->
    <ellipse cx="118" cy="147" rx="5" ry="4" fill="#ffffff" opacity="0.15"/>
    <!-- Right eye -->
    <ellipse cx="280" cy="150" rx="70" ry="50" fill="#0f0005"/>
    <ellipse cx="280" cy="150" rx="58" ry="40" fill="#000"/>
    <ellipse cx="275" cy="153" rx="30" ry="22" fill="#660010"/>
    <ellipse cx="273" cy="155" rx="18" ry="14" fill="#330005"/>
    <ellipse cx="272" cy="156" rx="8" ry="7" fill="#000"/>
    <!-- Light reflection -->
    <ellipse cx="282" cy="147" rx="5" ry="4" fill="#ffffff" opacity="0.15"/>
    <!-- Faint suggestion of enormous body -->
    <ellipse cx="200" cy="400" rx="300" ry="200" fill="#050002" opacity="0.4"/>
    <!-- Breathing mist -->
    <ellipse cx="200" cy="280" rx="80" ry="20" fill="#0a0003" opacity="0.6"/>
    <!-- Text appearing from dark -->
    <text x="200" y="30" text-anchor="middle" font-family="serif" font-size="12" fill="#330008" letter-spacing="3" opacity="0.8">I WAS BORN THE FIRST TIME</text>
    <text x="200" y="48" text-anchor="middle" font-family="serif" font-size="12" fill="#330008" letter-spacing="3" opacity="0.8">A HUMAN FORGOT ANOTHER HUMAN</text>
    <!-- Very faint outline of something massive -->
    <path d="M0,200 Q100,180 200,220 Q300,180 400,200" stroke="#0d0003" stroke-width="1" fill="none" opacity="0.5"/>
  </svg>`,

  // Face 6: The patient file — YOUR NAME with blood
  `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#050300"/>
    <!-- Paper texture -->
    <rect x="40" y="20" width="320" height="260" fill="#c8c0a0" rx="2"/>
    <rect x="40" y="20" width="320" height="260" fill="#a09878" opacity="0.3"/>
    <!-- Ruled lines -->
    ${Array.from({length:12},(_,i)=>`<line x1="50" y1="${55+i*17}" x2="350" y2="${55+i*17}" stroke="#988870" stroke-width="0.5" opacity="0.6"/>`).join('')}
    <!-- Header -->
    <rect x="40" y="20" width="320" height="30" fill="#8a7850"/>
    <text x="200" y="40" text-anchor="middle" font-family="monospace" font-size="13" fill="#f0e8d0" letter-spacing="3">SAINT DYMPHNA HOSPITAL</text>
    <!-- File entries -->
    <text x="55" y="75" font-family="monospace" font-size="10" fill="#3a2810">PATIENT NAME:</text>
    <text x="180" y="75" font-family="monospace" font-size="11" fill="#cc0010">YOU</text>
    <text x="55" y="92" font-family="monospace" font-size="10" fill="#3a2810">ADMISSION DATE:</text>
    <text x="180" y="92" font-family="monospace" font-size="11" fill="#5a3010">THE DAY YOU WERE BORN</text>
    <text x="55" y="109" font-family="monospace" font-size="10" fill="#3a2810">DIAGNOSIS:</text>
    <text x="180" y="109" font-family="monospace" font-size="10" fill="#880010">PERSISTENT DELUSION OF EXISTING</text>
    <text x="55" y="126" font-family="monospace" font-size="10" fill="#3a2810">VISITS:</text>
    <text x="180" y="126" font-family="monospace" font-size="11" fill="#5a3010">47</text>
    <!-- Stamps -->
    <rect x="240" y="135" width="100" height="40" rx="3" fill="none" stroke="#cc0010" stroke-width="2" transform="rotate(-12,290,155)"/>
    <text x="290" y="151" text-anchor="middle" font-family="monospace" font-size="11" fill="#cc0010" transform="rotate(-12,290,155)" letter-spacing="2">CHRONIC</text>
    <text x="290" y="166" text-anchor="middle" font-family="monospace" font-size="11" fill="#cc0010" transform="rotate(-12,290,155)" letter-spacing="1">CASE</text>
    <!-- Blood smear across page -->
    <ellipse cx="150" cy="195" rx="120" ry="18" fill="#8a0010" opacity="0.55" transform="rotate(-5,150,195)"/>
    <ellipse cx="200" cy="205" rx="80" ry="12" fill="#660008" opacity="0.4" transform="rotate(3,200,205)"/>
    <!-- Handwriting note at bottom -->
    <text x="55" y="240" font-family="serif" font-size="11" fill="#3a1808" font-style="italic">Note: Patient always returns. Patient always</text>
    <text x="55" y="256" font-family="serif" font-size="11" fill="#3a1808" font-style="italic">makes the same choices. Patient always—</text>
    <!-- Smeared out -->
    <rect x="55" y="260" width="200" height="16" fill="#8a0010" opacity="0.4"/>
  </svg>`,
];

// Scare timings — which interaction numbers can trigger a scare
// Carefully chosen NOT to spam, max 1 per session per scare
const SCARE_ELIGIBLE_SCENES = new Set([
  'i3', 'i4_stairs', 'i5', 'i6', 'i7', 'i8',
  'i9', 'i12', 'i14', 'i16', 'i19', 'i21',
  'i22', 'i25', 'i26', 'i27', 'i29', 'i30',
  'final_choice',
]);

const MIN_SCENES_BETWEEN_SCARES = 4;
const MAX_SCARES_PER_SESSION    = 4;
const SCARE_CHANCE              = 0.30; // 30% chance on eligible scene

class JumpScareEngine {
  constructor() {
    this.lastScareAtScene = -99;
    this.scaresThisSession = 0;
    this.usedFaces = new Set();
    this.sceneCount = 0;
    this.pendingScare = null;
    this._listeners = [];
  }

  onScare(cb) { this._listeners.push(cb); return () => { this._listeners = this._listeners.filter(l => l !== cb); }; }
  _emit(data) { this._listeners.forEach(l => l(data)); }

  visit(sceneId) {
    this.sceneCount++;
    if (
      SCARE_ELIGIBLE_SCENES.has(sceneId) &&
      this.scaresThisSession < MAX_SCARES_PER_SESSION &&
      (this.sceneCount - this.lastScareAtScene) >= MIN_SCENES_BETWEEN_SCARES &&
      Math.random() < SCARE_CHANCE
    ) {
      // Pick an unused face
      const available = SCARE_FACES.map((_,i)=>i).filter(i => !this.usedFaces.has(i));
      if (available.length === 0) this.usedFaces.clear();
      const faceIdx = available.length > 0
        ? available[Math.floor(Math.random() * available.length)]
        : Math.floor(Math.random() * SCARE_FACES.length);

      this.usedFaces.add(faceIdx);
      this.lastScareAtScene = this.sceneCount;
      this.scaresThisSession++;

      // Delay scare by 0.8–2.5s after scene loads (more unsettling than immediate)
      const delay = 800 + Math.random() * 1700;
      setTimeout(() => {
        this._triggerScare(faceIdx);
      }, delay);
    }
  }

  _triggerScare(faceIdx) {
    // Play scare audio
    try { audio.playJumpScare(); } catch(e) {}
    // Emit to React
    this._emit({ svg: SCARE_FACES[faceIdx], faceIdx });
  }

  reset() {
    this.lastScareAtScene = -99;
    this.scaresThisSession = 0;
    this.usedFaces.clear();
    this.sceneCount = 0;
  }
}

export const jumpScare = new JumpScareEngine();
export { SCARE_FACES };
