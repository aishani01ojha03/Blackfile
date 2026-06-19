// ============================================================
// SVG Scene Illustrations
// ============================================================

export const SCENE_SVGS = {

  static: (w, h) => `
    <rect width="${w}" height="${h}" fill="#000"/>
    ${Array.from({length:80},(_,i)=>`<rect x="${Math.sin(i*37)*w/2+w/2}" y="${Math.cos(i*53)*h/2+h/2}" width="1" height="1" fill="#1a0008" opacity="${Math.random()}"/>`).join('')}
  `,

  hospital_exterior: (w, h) => `
    <defs>
      <radialGradient id="sky" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#0a0005"/>
        <stop offset="100%" stop-color="#000"/>
      </radialGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#sky)"/>
    <!-- Ground -->
    <rect x="0" y="${h*0.72}" width="${w}" height="${h*0.28}" fill="#050002"/>
    <rect x="0" y="${h*0.70}" width="${w}" height="3" fill="#0a0005"/>
    <!-- Hospital main body -->
    <rect x="${w*0.05}" y="${h*0.12}" width="${w*0.9}" height="${h*0.6}" fill="#0d0008" stroke="#1a000f" stroke-width="1"/>
    <!-- Roof line details -->
    <rect x="${w*0.04}" y="${h*0.10}" width="${w*0.92}" height="${h*0.04}" fill="#0a0006"/>
    <rect x="${w*0.15}" y="${h*0.05}" width="${w*0.12}" height="${h*0.07}" fill="#0a0006" stroke="#1a000f" stroke-width="1"/>
    <rect x="${w*0.73}" y="${h*0.05}" width="${w*0.12}" height="${h*0.07}" fill="#0a0006" stroke="#1a000f" stroke-width="1"/>
    <!-- Cross on top -->
    <rect x="${w*0.49}" y="${h*0.00}" width="${w*0.02}" height="${h*0.08}" fill="#1a0010"/>
    <rect x="${w*0.46}" y="${h*0.02}" width="${w*0.08}" height="${h*0.015}" fill="#1a0010"/>
    <!-- Windows grid row 1 -->
    ${[0.12,0.23,0.34,0.45,0.56,0.67,0.78].map((x,i)=>`
      <rect x="${w*x}" y="${h*0.18}" width="${w*0.08}" height="${h*0.10}" fill="${i===2?'#1a0a00':'#060003'}" stroke="#0f0008" stroke-width="0.5"/>
      ${i===2?`<rect x="${w*x}" y="${h*0.18}" width="${w*0.08}" height="${h*0.10}" fill="none" stroke="#cc5500" stroke-width="0.5" opacity="0.3"/>
      <line x1="${w*(x+0.04)}" y1="${h*0.18}" x2="${w*(x+0.04)}" y2="${h*0.28}" stroke="#cc5500" stroke-width="0.3" opacity="0.4"/>
      <line x1="${w*x}" y1="${h*0.23}" x2="${w*(x+0.08)}" y2="${h*0.23}" stroke="#cc5500" stroke-width="0.3" opacity="0.4"/>`:``}
    `).join('')}
    <!-- Windows row 2 -->
    ${[0.12,0.23,0.34,0.45,0.56,0.67,0.78].map((x)=>`
      <rect x="${w*x}" y="${h*0.33}" width="${w*0.08}" height="${h*0.10}" fill="#060003" stroke="#0f0008" stroke-width="0.5"/>
    `).join('')}
    <!-- Windows row 3 -->
    ${[0.12,0.23,0.34,0.45,0.56,0.67,0.78].map((x)=>`
      <rect x="${w*x}" y="${h*0.48}" width="${w*0.08}" height="${h*0.10}" fill="#060003" stroke="#0f0008" stroke-width="0.5"/>
    `).join('')}
    <!-- Lit window floor 3 - THE FIGURE -->
    <rect x="${w*0.34}" y="${h*0.33}" width="${w*0.08}" height="${h*0.10}" fill="#1a0800" stroke="#cc4400" stroke-width="0.5"/>
    <ellipse cx="${w*0.375}" cy="${h*0.38}" rx="${w*0.02}" ry="${h*0.04}" fill="#0d0400" stroke="#882200" stroke-width="0.5"/>
    <!-- Arms too long -->
    <line x1="${w*0.355}" y1="${h*0.40}" x2="${w*0.33}" y2="${h*0.52}" stroke="#441000" stroke-width="1.5"/>
    <line x1="${w*0.395}" y1="${h*0.40}" x2="${w*0.42}" y2="${h*0.52}" stroke="#441000" stroke-width="1.5"/>
    <!-- Entrance -->
    <rect x="${w*0.40}" y="${h*0.56}" width="${w*0.20}" height="${h*0.16}" fill="#030002" stroke="#1a000f" stroke-width="1"/>
    <rect x="${w*0.49}" y="${h*0.56}" width="1" height="${h*0.16}" fill="#080005"/>
    <!-- Gate -->
    ${[-0.3,-0.2,-0.1,0,0.1,0.2,0.3,0.35,0.4].map((o)=>`<line x1="${w*(0.5+o)}" y1="${h*0.70}" x2="${w*(0.5+o)}" y2="${h*0.85}" stroke="#0d0008" stroke-width="2"/>`).join('')}
    <line x1="${w*0.18}" y1="${h*0.72}" x2="${w*0.82}" y2="${h*0.72}" stroke="#0d0008" stroke-width="2"/>
    <!-- Lightning hint -->
    <polyline points="${w*0.85},${h*0.0} ${w*0.82},${h*0.08} ${w*0.84},${h*0.08} ${w*0.80},${h*0.18}" stroke="#aa6600" stroke-width="1" fill="none" opacity="0.3"/>
    <!-- Sign -->
    <rect x="${w*0.30}" y="${h*0.63}" width="${w*0.40}" height="${h*0.05}" fill="#080005" stroke="#1a000f" stroke-width="0.5"/>
    <text x="${w*0.50}" y="${h*0.668}" text-anchor="middle" font-family="serif" font-size="${h*0.022}" fill="#2a0010">SAINT DYMPHNA HOSPITAL</text>
    <!-- Rain streaks -->
    ${Array.from({length:30},(_,i)=>`<line x1="${w*(i/30)}" y1="${h*(i%3)*0.3}" x2="${w*(i/30+0.01)}" y2="${h*(i%3)*0.3+h*0.12}" stroke="#0d0a20" stroke-width="0.5" opacity="0.3"/>`).join('')}
  `,

  booth: (w, h) => `
    <rect width="${w}" height="${h}" fill="#030002"/>
    <!-- Floor -->
    <rect x="0" y="${h*0.75}" width="${w}" height="${h*0.25}" fill="#060003"/>
    <!-- Booth structure -->
    <rect x="${w*0.15}" y="${h*0.10}" width="${w*0.70}" height="${h*0.68}" fill="#0a0005" stroke="#1a0008" stroke-width="1.5"/>
    <!-- Window -->
    <rect x="${w*0.22}" y="${h*0.18}" width="${w*0.56}" height="${h*0.30}" fill="#080004" stroke="#150008" stroke-width="1"/>
    <!-- Old guard silhouette -->
    <ellipse cx="${w*0.50}" cy="${h*0.32}" rx="${w*0.08}" ry="${h*0.07}" fill="#0d0008"/>
    <rect x="${w*0.42}" y="${h*0.38}" width="${w*0.16}" height="${h*0.16}" fill="#0d0008"/>
    <!-- Head drooped -->
    <ellipse cx="${w*0.50}" cy="${h*0.29}" rx="${w*0.07}" ry="${h*0.065}" fill="#100008" transform="rotate(15,${w*0.50},${h*0.29})"/>
    <!-- Desk through window -->
    <rect x="${w*0.22}" y="${h*0.44}" width="${w*0.56}" height="3" fill="#150008"/>
    <!-- Objects on desk -->
    <!-- Flashlight -->
    <rect x="${w*0.27}" y="${h*0.47}" width="${w*0.12}" height="${h*0.04}" rx="2" fill="#1a0a00" stroke="#331500" stroke-width="0.5"/>
    <rect x="${w*0.27}" y="${h*0.47}" width="${w*0.03}" height="${h*0.04}" rx="1" fill="#553300"/>
    <!-- Key -->
    <circle cx="${w*0.50}" cy="${h*0.49}" r="${w*0.025}" fill="none" stroke="#666640" stroke-width="1.5"/>
    <rect x="${w*0.525}" y="${h*0.485}" width="${w*0.05}" height="${h*0.012}" fill="#666640"/>
    <rect x="${w*0.545}" y="${h*0.473}" width="${w*0.01}" height="${h*0.012}" fill="#666640"/>
    <!-- Journal -->
    <rect x="${w*0.62}" y="${h*0.455}" width="${w*0.09}" height="${h*0.055}" rx="1" fill="#2a1500" stroke="#3a1800" stroke-width="0.5"/>
    <line x1="${w*0.66}" y1="${h*0.455}" x2="${w*0.66}" y2="${h*0.510}" stroke="#1a0800" stroke-width="0.5"/>
    <!-- Atmospheric fog -->
    <rect x="0" y="0" width="${w}" height="${h}" fill="url(#fog)" opacity="0.2"/>
    <defs><radialGradient id="fog" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#0a0005" stop-opacity="0"/><stop offset="100%" stop-color="#0a0005" stop-opacity="0.5"/></radialGradient></defs>
  `,

  guard: (w, h) => `
    <rect width="${w}" height="${h}" fill="#030002"/>
    <rect x="0" y="${h*0.75}" width="${w}" height="${h*0.25}" fill="#060003"/>
    <!-- Booth window closer view -->
    <rect x="${w*0.10}" y="${h*0.05}" width="${w*0.80}" height="${h*0.72}" fill="#0a0005" stroke="#1a0008" stroke-width="1.5"/>
    <!-- Guard - close up, eyes still closed -->
    <rect x="${w*0.35}" y="${h*0.25}" width="${w*0.30}" height="${h*0.40}" fill="#0d0008"/>
    <ellipse cx="${w*0.50}" cy="${h*0.22}" rx="${w*0.12}" ry="${h*0.10}" fill="#151010"/>
    <!-- Eyes: closed lines -->
    <line x1="${w*0.43}" y1="${h*0.215}" x2="${w*0.46}" y2="${h*0.218}" stroke="#2a1010" stroke-width="1.5"/>
    <line x1="${w*0.54}" y1="${h*0.215}" x2="${w*0.57}" y2="${h*0.218}" stroke="#2a1010" stroke-width="1.5"/>
    <!-- Mouth slightly open -->
    <path d="M${w*0.46},${h*0.26} Q${w*0.50},${h*0.265} ${w*0.54},${h*0.26}" stroke="#1a0808" stroke-width="1" fill="none"/>
    <!-- Cap -->
    <ellipse cx="${w*0.50}" cy="${h*0.135}" rx="${w*0.15}" ry="${h*0.04}" fill="#0d0008"/>
    <rect x="${w*0.36}" y="${h*0.10}" width="${w*0.28}" height="${h*0.04}" fill="#0d0008"/>
    <!-- Phone on desk -->
    <rect x="${w*0.20}" y="${h*0.58}" width="${w*0.18}" height="${h*0.10}" rx="2" fill="#080005" stroke="#151008" stroke-width="0.5"/>
    <!-- Dust motes -->
    ${Array.from({length:20},(_,i)=>`<circle cx="${w*(0.2+i*0.03)}" cy="${h*(0.3+Math.sin(i)*0.2)}" r="1" fill="#1a1008" opacity="0.4"/>`).join('')}
  `,

  lobby: (w, h) => `
    <defs><linearGradient id="lobbyfloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#060003"/><stop offset="100%" stop-color="#030001"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="#040002"/>
    <!-- Floor tiles -->
    ${Array.from({length:8},(_,row)=>Array.from({length:10},(_,col)=>`<rect x="${w*col*0.10}" y="${h*(0.65+row*0.05)}" width="${w*0.10}" height="${h*0.05}" fill="${(row+col)%2===0?'#050003':'#040002'}" stroke="#030001" stroke-width="0.3"/>`).join('')).join('')}
    <!-- Reception desk -->
    <rect x="${w*0.15}" y="${h*0.45}" width="${w*0.70}" height="${h*0.20}" fill="#080005" stroke="#150008" stroke-width="1"/>
    <rect x="${w*0.15}" y="${h*0.42}" width="${w*0.70}" height="${h*0.05}" fill="#0a0006" stroke="#150008" stroke-width="1"/>
    <!-- Register book on desk -->
    <rect x="${w*0.38}" y="${h*0.33}" width="${w*0.24}" height="${h*0.10}" rx="1" fill="#0f0008" stroke="#200010" stroke-width="1"/>
    <line x1="${w*0.50}" y1="${h*0.33}" x2="${w*0.50}" y2="${h*0.43}" stroke="#1a000e" stroke-width="0.5"/>
    <!-- Lines of names in book -->
    ${Array.from({length:5},(_,i)=>`<line x1="${w*0.40}" y1="${h*(0.355+i*0.014)}" x2="${w*0.60}" y2="${h*(0.355+i*0.014)}" stroke="#2a1015" stroke-width="0.5"/>`).join('')}
    <!-- Last entry highlighted -->
    <rect x="${w*0.39}" y="${h*0.395}" width="${w*0.22}" height="${h*0.015}" fill="#1a0008" opacity="0.5"/>
    <!-- Dust on desk -->
    <rect x="${w*0.15}" y="${h*0.42}" width="${w*0.70}" height="1" fill="#0d0006" opacity="0.5"/>
    <!-- Walls -->
    <rect x="0" y="0" width="${w*0.10}" height="${h*0.65}" fill="#050003"/>
    <rect x="${w*0.90}" y="0" width="${w*0.10}" height="${h*0.65}" fill="#050003"/>
    <!-- Ceiling light (dim) -->
    <ellipse cx="${w*0.50}" cy="${h*0.08}" rx="${w*0.20}" ry="${h*0.03}" fill="#0d0008"/>
    <ellipse cx="${w*0.50}" cy="${h*0.08}" rx="${w*0.08}" ry="${h*0.015}" fill="#1a000a" opacity="0.5"/>
    <!-- Vignette -->
    <radialGradient id="vig" cx="50%" cy="50%" r="70%"><stop offset="50%" stop-color="transparent"/><stop offset="100%" stop-color="#000" stop-opacity="0.7"/></radialGradient>
    <rect width="${w}" height="${h}" fill="url(#vig)"/>
  `,

  lobby_lit: (w, h) => `
    <defs><linearGradient id="llit" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#120005"/><stop offset="100%" stop-color="#040001"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#llit)"/>
    ${Array.from({length:8},(_,row)=>Array.from({length:10},(_,col)=>`<rect x="${w*col*0.10}" y="${h*(0.65+row*0.05)}" width="${w*0.10}" height="${h*0.05}" fill="${(row+col)%2===0?'#080004':'#050002'}" stroke="#040001" stroke-width="0.3"/>`).join('')).join('')}
    <!-- Three paths: elevator, stairs, basement door -->
    <!-- Elevator -->
    <rect x="${w*0.05}" y="${h*0.15}" width="${w*0.25}" height="${h*0.52}" fill="#0a0006" stroke="#200010" stroke-width="1.5"/>
    <rect x="${w*0.05}" y="${h*0.15}" width="${w*0.125}" height="${h*0.52}" fill="#0a0005"/>
    <text x="${w*0.175}" y="${h*0.85}" text-anchor="middle" font-family="serif" font-size="${h*0.025}" fill="#2a0010">ELEVATOR</text>
    <rect x="${w*0.155}" y="${h*0.38}" width="${w*0.04}" height="${h*0.08}" fill="#150008"/>
    <!-- Elevator display -->
    <rect x="${w*0.13}" y="${h*0.18}" width="${w*0.09}" height="${h*0.05}" fill="#0d0005" stroke="#1a0008" stroke-width="0.5"/>
    <text x="${w*0.175}" y="${h*0.215}" text-anchor="middle" font-family="monospace" font-size="${h*0.03}" fill="#cc0018">13</text>
    <!-- Stairs -->
    <rect x="${w*0.375}" y="${h*0.15}" width="${w*0.25}" height="${h*0.52}" fill="#080004" stroke="#150008" stroke-width="1.5"/>
    <text x="${w*0.50}" y="${h*0.85}" text-anchor="middle" font-family="serif" font-size="${h*0.025}" fill="#2a0010">STAIRCASE</text>
    ${Array.from({length:6},(_,i)=>`<line x1="${w*0.375}" y1="${h*(0.65-i*0.07)}" x2="${w*0.625}" y2="${h*(0.65-i*0.07)}" stroke="#150008" stroke-width="1"/>`).join('')}
    <!-- Basement door -->
    <rect x="${w*0.70}" y="${h*0.15}" width="${w*0.25}" height="${h*0.52}" fill="#060003" stroke="#100006" stroke-width="1.5"/>
    <text x="${w*0.825}" y="${h*0.85}" text-anchor="middle" font-family="serif" font-size="${h*0.025}" fill="#2a0010">BASEMENT</text>
    <!-- Basement door creak effect -->
    <rect x="${w*0.70}" y="${h*0.15}" width="${w*0.04}" height="${h*0.52}" fill="#080004"/>
    <text x="${w*0.825}" y="${h*0.50}" text-anchor="middle" font-family="serif" font-size="${h*0.05}" fill="#1a0008">↓</text>
    <!-- Overhead light flicker -->
    <ellipse cx="${w*0.50}" cy="${h*0.08}" rx="${w*0.30}" ry="${h*0.05}" fill="#1a0008" opacity="0.3"/>
  `,

  elevator: (w, h) => `
    <rect width="${w}" height="${h}" fill="#030002"/>
    <!-- Elevator walls -->
    <rect x="${w*0.10}" y="0" width="${w*0.80}" height="${h}" fill="#060004" stroke="#150008" stroke-width="2"/>
    <!-- Panel -->
    <rect x="${w*0.38}" y="${h*0.20}" width="${w*0.24}" height="${h*0.50}" rx="3" fill="#080005" stroke="#1a0008" stroke-width="1"/>
    <!-- Buttons -->
    ${['1','2','3','4','13'].map((n,i)=>`
      <rect x="${w*0.43}" y="${h*(0.25+i*0.08)}" width="${w*0.14}" height="${h*0.055}" rx="2" fill="${n==='13'?'#1a0005':'#0d0007'}" stroke="${n==='13'?'#cc0018':'#2a0010'}" stroke-width="0.5"/>
      <text x="${w*0.50}" y="${h*(0.283+i*0.08)}" text-anchor="middle" font-family="monospace" font-size="${h*0.028}" fill="${n==='13'?'#cc0018':'#3a1020'}">${n}</text>
    `).join('')}
    <!-- Floor display -->
    <rect x="${w*0.37}" y="${h*0.10}" width="${w*0.26}" height="${h*0.06}" fill="#040002" stroke="#200010" stroke-width="1"/>
    <text x="${w*0.50}" y="${h*0.145}" text-anchor="middle" font-family="monospace" font-size="${h*0.04}" fill="#cc0018">_</text>
    <!-- Mirror walls of elevator -->
    <rect x="${w*0.10}" y="0" width="${w*0.08}" height="${h}" fill="#080006" opacity="0.5"/>
    <rect x="${w*0.82}" y="0" width="${w*0.08}" height="${h}" fill="#080006" opacity="0.5"/>
    <!-- Reflection hints -->
    <line x1="${w*0.14}" y1="0" x2="${w*0.14}" y2="${h}" stroke="#0f0008" stroke-width="0.5"/>
    <line x1="${w*0.86}" y1="0" x2="${w*0.86}" y2="${h}" stroke="#0f0008" stroke-width="0.5"/>
  `,

  staircase: (w, h) => `
    <defs><linearGradient id="stairfog" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#030002"/><stop offset="100%" stop-color="#0a0005"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#stairfog)"/>
    <!-- Perspective stairs -->
    ${Array.from({length:7},(_,i)=>{
      const y = h*(0.55-i*0.08); const x = w*(0.05+i*0.05); const sw = w*(0.90-i*0.10);
      return `<rect x="${x}" y="${y}" width="${sw}" height="${h*0.07}" fill="#060003" stroke="#0f0006" stroke-width="1"/>
      <rect x="${x}" y="${y}" width="${sw}" height="3" fill="#0d0006"/>`;
    }).join('')}
    <!-- Paintings on left wall -->
    ${Array.from({length:4},(_,i)=>`
      <rect x="${w*0.02}" y="${h*(0.10+i*0.16)}" width="${w*0.18}" height="${h*0.12}" fill="#080004" stroke="#1a0008" stroke-width="1"/>
      <text x="${w*0.11}" y="${h*(0.163+i*0.16)}" text-anchor="middle" font-family="serif" font-size="${h*0.018}" fill="#2a0010">Floor ${i+1}</text>
    `).join('')}
    <!-- Family in painting 1 - 4 silhouettes -->
    ${[0.04,0.08,0.12,0.16].map((x,i)=>`
      <ellipse cx="${w*x}" cy="${h*0.15}" rx="${w*0.015}" ry="${h*0.02}" fill="#0f0008"/>
      <rect x="${w*(x-0.01)}" y="${h*0.165}" width="${w*0.02}" height="${h*0.05}" fill="#0f0008"/>
    `).join('')}
    <!-- Warning text on floor 4 painting -->
    <text x="${w*0.11}" y="${h*0.62}" text-anchor="middle" font-family="monospace" font-size="${h*0.015}" fill="#cc0018">WAITING FOR YOU</text>
    <!-- Handrail -->
    <line x1="${w*0.78}" y1="${h*0.10}" x2="${w*0.92}" y2="${h*0.62}" stroke="#150008" stroke-width="2"/>
    ${Array.from({length:6},(_,i)=>`<line x1="${w*(0.79+i*0.02)}" y1="${h*(0.15+i*0.08)}" x2="${w*(0.79+i*0.02)}" y2="${h*(0.28+i*0.08)}" stroke="#0f0006" stroke-width="1"/>`).join('')}
    <!-- Foggy top -->
    <rect x="0" y="0" width="${w}" height="${h*0.12}" fill="#0a0005" opacity="0.8"/>
  `,

  basement: (w, h) => `
    <rect width="${w}" height="${h}" fill="#020001"/>
    <!-- Floor -->
    <rect x="0" y="${h*0.78}" width="${w}" height="${h*0.22}" fill="#040002"/>
    <!-- Ceiling pipes -->
    ${Array.from({length:5},(_,i)=>`<rect x="${w*(0.1+i*0.18)}" y="0" width="${w*0.04}" height="${h*0.15}" fill="#0a0005"/>
    <ellipse cx="${w*(0.12+i*0.18)}" cy="${h*0.15}" rx="${w*0.03}" ry="${h*0.02}" fill="#080004"/>`).join('')}
    <!-- Wheelchair rows -->
    ${Array.from({length:4},(_,row)=>Array.from({length:5},(_,col)=>`
      <rect x="${w*(0.05+col*0.19)}" y="${h*(0.35+row*0.11)}" width="${w*0.12}" height="${h*0.08}" rx="2" fill="#060003" stroke="#0f0006" stroke-width="0.5"/>
      <line x1="${w*(0.05+col*0.19)}" y1="${h*(0.43+row*0.11)}" x2="${w*(0.17+col*0.19)}" y2="${h*(0.43+row*0.11)}" stroke="#080004" stroke-width="1"/>
    `).join('')).join('')}
    <!-- No wheels note -->
    <!-- Child at end -->
    <ellipse cx="${w*0.85}" cy="${h*0.50}" rx="${w*0.04}" ry="${h*0.05}" fill="#0d0008"/>
    <rect x="${w*0.82}" y="${h*0.54}" width="${w*0.06}" height="${h*0.16}" fill="#0d0008"/>
    <!-- Child facing wall -->
    <rect x="${w*0.89}" y="${h*0.35}" width="${w*0.06}" height="${h*0.45}" fill="#050003"/>
    <!-- Drip marks on wall -->
    ${Array.from({length:8},(_,i)=>`<line x1="${w*(0.92+i*0.01)}" y1="0" x2="${w*(0.93+i*0.01)}" y2="${h*0.4}" stroke="#0a0005" stroke-width="1" opacity="0.6"/>`).join('')}
    <!-- Fog layer low -->
    <rect x="0" y="${h*0.72}" width="${w}" height="${h*0.08}" fill="#080005" opacity="0.4"/>
  `,

  corridor: (w, h) => `
    <defs><linearGradient id="corrfade" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#050002"/><stop offset="40%" stop-color="#030001"/><stop offset="60%" stop-color="#030001"/><stop offset="100%" stop-color="#050002"/></linearGradient>
    <linearGradient id="corrfloorfade" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#080004"/><stop offset="100%" stop-color="#040002"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#corrfade)"/>
    <!-- Perspective corridor -->
    <polygon points="${w*0.0},${h*0.0} ${w*0.35},${h*0.3} ${w*0.65},${h*0.3} ${w*1.0},${h*0.0}" fill="#040002"/>
    <polygon points="${w*0.0},${h} ${w*0.35},${h*0.7} ${w*0.65},${h*0.7} ${w*1.0},${h}" fill="url(#corrfloorfade)"/>
    <!-- Floor tiles perspective -->
    ${Array.from({length:5},(_,i)=>`<line x1="${w*0}" y1="${h*(0.75-i*0.05)}" x2="${w*1}" y2="${h*(0.75-i*0.05)}" stroke="#060003" stroke-width="0.5"/>`).join('')}
    <!-- Room doors perspective -->
    ${Array.from({length:5},(_,i)=>{
      const scale = 1-i*0.15; const cx = w*0.5; const dy = h*(0.35+i*0.06);
      const dw = w*0.12*scale; const dh = h*0.30*scale;
      const dx = cx - dw*2.5 + i*dw*0.1;
      return `<rect x="${dx}" y="${dy}" width="${dw}" height="${dh}" fill="#060004" stroke="#100006" stroke-width="${scale}"/>
      <text x="${dx+dw*0.5}" y="${dy+dh*0.5}" text-anchor="middle" font-family="monospace" font-size="${h*0.02*scale}" fill="#200010">${413-i*10}</text>`;
    }).join('')}
    <!-- Scratched door highlight -->
    <rect x="${w*0.25}" y="${h*0.35}" width="${w*0.12}" height="${h*0.30}" fill="#080004" stroke="#cc0018" stroke-width="0.8" opacity="0.6"/>
    <!-- Scratch marks -->
    ${Array.from({length:5},(_,i)=>`<line x1="${w*(0.27+i*0.01)}" y1="${h*0.35}" x2="${w*(0.26+i*0.01)}" y2="${h*0.48}" stroke="#440010" stroke-width="0.5"/>`).join('')}
    <!-- Far end vanishing point glow -->
    <ellipse cx="${w*0.50}" cy="${h*0.50}" rx="${w*0.08}" ry="${h*0.06}" fill="#0d0006" opacity="0.5"/>
    <!-- Backwards numbers note on wall -->
    <text x="${w*0.08}" y="${h*0.52}" font-family="monospace" font-size="${h*0.018}" fill="#1a0008" transform="scale(-1,1) translate(-${w*0.16},0)">413</text>
  `,

  mirror_room: (w, h) => `
    <rect width="${w}" height="${h}" fill="#04000a"/>
    <!-- Mirror surfaces everywhere -->
    <rect x="${w*0.05}" y="${h*0.05}" width="${w*0.90}" height="${h*0.90}" fill="#080010" stroke="#200030" stroke-width="1"/>
    <!-- Reflections on floor -->
    ${Array.from({length:8},(_,i)=>`<line x1="${w*(i*0.125)}" y1="0" x2="${w*(i*0.125)}" y2="${h}" stroke="#0f0018" stroke-width="0.5"/>`).join('')}
    ${Array.from({length:6},(_,i)=>`<line x1="0" y1="${h*(i*0.167)}" x2="${w}" y2="${h*(i*0.167)}" stroke="#0f0018" stroke-width="0.5"/>`).join('')}
    <!-- Central figure - you -->
    <ellipse cx="${w*0.50}" cy="${h*0.40}" rx="${w*0.06}" ry="${h*0.09}" fill="#0d0010"/>
    <rect x="${w*0.44}" y="${h*0.50}" width="${w*0.12}" height="${h*0.20}" fill="#0d0010"/>
    <!-- Wrong reflection -->
    <ellipse cx="${w*0.50}" cy="${h*0.40}" rx="${w*0.065}" ry="${h*0.095}" fill="none" stroke="#330030" stroke-width="0.5"/>
    <!-- Eyes slightly off placement -->
    <circle cx="${w*0.47}" cy="${h*0.37}" r="${w*0.008}" fill="#cc0030"/>
    <circle cx="${w*0.54}" cy="${h*0.375}" r="${w*0.008}" fill="#cc0030"/>
    <!-- Multiple reflections in mirrors -->
    ${Array.from({length:5},(_,i)=>{
      const scale = 0.6-i*0.08; const x = w*(0.50-scale*0.06); const y = h*(0.30+i*0.05);
      return `<ellipse cx="${w*0.50}" cy="${y}" rx="${w*0.06*scale}" ry="${h*0.09*scale}" fill="#0a0010" opacity="${0.8-i*0.1}"/>`;
    }).join('')}
    <!-- Glass shards scattered -->
    ${Array.from({length:12},(_,i)=>`<polygon points="${w*(0.1+i*0.07)},${h*0.75} ${w*(0.13+i*0.07)},${h*0.70} ${w*(0.16+i*0.07)},${h*0.76}" fill="#080010" stroke="#150025" stroke-width="0.5"/>`).join('')}
  `,

  dark_corridor: (w, h) => `
    <rect width="${w}" height="${h}" fill="#010001"/>
    <!-- Barely visible corridor -->
    <polygon points="${w*0.0},${h*0.0} ${w*0.40},${h*0.35} ${w*0.60},${h*0.35} ${w*1.0},${h*0.0}" fill="#020001"/>
    <polygon points="${w*0.0},${h} ${w*0.40},${h*0.65} ${w*0.60},${h*0.65} ${w*1.0},${h}" fill="#030002"/>
    <!-- Emergency exit sign far end -->
    <rect x="${w*0.44}" y="${h*0.44}" width="${w*0.12}" height="${h*0.04}" fill="#0a0005" stroke="#1a0010" stroke-width="0.5"/>
    <text x="${w*0.50}" y="${h*0.466}" text-anchor="middle" font-family="monospace" font-size="${h*0.02}" fill="#440010">EXIT</text>
    <!-- Single flickering wall sconce -->
    <rect x="${w*0.08}" y="${h*0.40}" width="${w*0.04}" height="${h*0.06}" fill="#0a0005"/>
    <ellipse cx="${w*0.10}" cy="${h*0.40}" rx="${w*0.02}" ry="${h*0.04}" fill="#0f0005" opacity="0.4"/>
    <!-- Shadow matching footsteps - two sets -->
    <ellipse cx="${w*0.45}" cy="${h*0.66}" rx="${w*0.03}" ry="${h*0.01}" fill="#0d0008" opacity="0.6"/>
    <ellipse cx="${w*0.55}" cy="${h*0.68}" rx="${w*0.03}" ry="${h*0.01}" fill="#0d0008" opacity="0.6"/>
    <!-- Mysterious shadows from nothing -->
    <ellipse cx="${w*0.46}" cy="${h*0.66}" rx="${w*0.03}" ry="${h*0.01}" fill="#150008" opacity="0.4"/>
    <ellipse cx="${w*0.54}" cy="${h*0.68}" rx="${w*0.03}" ry="${h*0.01}" fill="#150008" opacity="0.4"/>
  `,

  nurse: (w, h) => `
    <rect width="${w}" height="${h}" fill="#030002"/>
    <!-- Hospital corridor bg -->
    <rect x="0" y="${h*0.70}" width="${w}" height="${h*0.30}" fill="#050003"/>
    <rect x="0" y="0" width="${w*0.08}" height="${h*0.70}" fill="#040002"/>
    <rect x="${w*0.92}" y="0" width="${w*0.08}" height="${h*0.70}" fill="#040002"/>
    <!-- Nurse figure center -->
    <rect x="${w*0.35}" y="${h*0.25}" width="${w*0.30}" height="${h*0.46}" fill="#d0d0d0" opacity="0.12"/>
    <!-- Uniform details -->
    <rect x="${w*0.37}" y="${h*0.25}" width="${w*0.26}" height="${h*0.46}" fill="#c0b8b8" opacity="0.1"/>
    <!-- Head - no eyes -->
    <ellipse cx="${w*0.50}" cy="${h*0.18}" rx="${w*0.09}" ry="${h*0.09}" fill="#c8b0a0" opacity="0.15"/>
    <!-- Smooth skin where eyes should be -->
    <ellipse cx="${w*0.44}" cy="${h*0.175}" rx="${w*0.03}" ry="${h*0.02}" fill="#b0a090" opacity="0.12"/>
    <ellipse cx="${w*0.56}" cy="${h*0.175}" rx="${w*0.03}" ry="${h*0.02}" fill="#b0a090" opacity="0.12"/>
    <!-- Blood stains on uniform -->
    <ellipse cx="${w*0.46}" cy="${h*0.38}" rx="${w*0.04}" ry="${h*0.03}" fill="#440010" opacity="0.4"/>
    <ellipse cx="${w*0.54}" cy="${h*0.52}" rx="${w*0.02}" ry="${h*0.02}" fill="#440010" opacity="0.3"/>
    <ellipse cx="${w*0.42}" cy="${h*0.44}" rx="${w*0.015}" ry="${h*0.015}" fill="#440010" opacity="0.4"/>
    <!-- Nurse cap -->
    <polygon points="${w*0.43},${h*0.10} ${w*0.57},${h*0.10} ${w*0.55},${h*0.14} ${w*0.45},${h*0.14}" fill="#c0c0c0" opacity="0.12"/>
    <!-- Red cross on cap -->
    <rect x="${w*0.485}" y="${h*0.10}" width="${w*0.03}" height="${h*0.04}" fill="#cc0010" opacity="0.4"/>
    <rect x="${w*0.475}" y="${h*0.115}" width="${w*0.05}" height="${h*0.012}" fill="#cc0010" opacity="0.4"/>
    <!-- File in hand -->
    <rect x="${w*0.62}" y="${h*0.40}" width="${w*0.10}" height="${h*0.14}" rx="1" fill="#c8b8a0" opacity="0.15" stroke="#a09880" stroke-width="0.5" stroke-opacity="0.2"/>
    <!-- Smile -->
    <path d="M${w*0.45},${h*0.22} Q${w*0.50},${h*0.26} ${w*0.55},${h*0.22}" stroke="#6a2020" stroke-width="1" fill="none" opacity="0.5"/>
    <!-- Atmospheric red tint from below -->
    <rect x="0" y="${h*0.65}" width="${w}" height="${h*0.35}" fill="#1a0005" opacity="0.3"/>
  `,

  corridor_patients: (w, h) => `
    <rect width="${w}" height="${h}" fill="#020001"/>
    <!-- Long corridor -->
    <polygon points="0,0 ${w*0.38},${h*0.32} ${w*0.62},${h*0.32} ${w},0" fill="#030002"/>
    <polygon points="0,${h} ${w*0.38},${h*0.68} ${w*0.62},${h*0.68} ${w},${h}" fill="#050003"/>
    <!-- Faceless patients in the hall -->
    ${Array.from({length:8},(_,i)=>{
      const side = i%2===0?-1:1; const dist = 0.8-i*0.07;
      const x = w*(0.5+side*0.15*dist); const y = h*(0.4+i*0.03);
      const sc = dist*0.8;
      return `<ellipse cx="${x}" cy="${y-h*0.08*sc}" rx="${w*0.04*sc}" ry="${h*0.06*sc}" fill="#0d0008"/>
      <rect x="${x-w*0.03*sc}" y="${y-h*0.02*sc}" width="${w*0.06*sc}" height="${h*0.15*sc}" fill="#0d0008"/>
      <!-- Smooth face -->
      <ellipse cx="${x}" cy="${y-h*0.07*sc}" rx="${w*0.038*sc}" ry="${h*0.055*sc}" fill="#0f0008"/>`;
    }).join('')}
    <!-- Your brother at end - has a face, feet off ground -->
    <ellipse cx="${w*0.50}" cy="${h*0.34}" rx="${w*0.05}" ry="${h*0.07}" fill="#1a0a08"/>
    <rect x="${w*0.45}" y="${h*0.40}" width="${w*0.10}" height="${h*0.18}" fill="#1a0a08"/>
    <!-- Small gap between feet and floor -->
    <line x1="${w*0.47}" y1="${h*0.575}" x2="${w*0.53}" y2="${h*0.575}" stroke="#0d0006" stroke-width="1"/>
    <!-- Face features (unlike the others) -->
    <circle cx="${w*0.48}" cy="${h*0.33}" r="${w*0.008}" fill="#330a0a"/>
    <circle cx="${w*0.52}" cy="${h*0.33}" r="${w*0.008}" fill="#330a0a"/>
    <path d="M${w*0.47},${h*0.36} Q${w*0.50},${h*0.38} ${w*0.53},${h*0.36}" stroke="#2a0808" stroke-width="0.8" fill="none"/>
    <!-- Hovering glow -->
    <ellipse cx="${w*0.50}" cy="${h*0.585}" rx="${w*0.06}" ry="${h*0.01}" fill="#0f0008" opacity="0.3"/>
  `,

  shaking_corridor: (w, h) => `
    <defs><filter id="shake"><feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="3"/></filter></defs>
    <rect width="${w}" height="${h}" fill="#030001"/>
    <g filter="url(#shake)">
    <polygon points="0,0 ${w*0.38},${h*0.32} ${w*0.62},${h*0.32} ${w},0" fill="#040002"/>
    <polygon points="0,${h} ${w*0.38},${h*0.68} ${w*0.62},${h*0.68} ${w},${h}" fill="#060003"/>
    <!-- Cracks in wall -->
    <polyline points="${w*0.1},0 ${w*0.12},${h*0.2} ${w*0.10},${h*0.4} ${w*0.13},${h*0.6}" stroke="#0f0006" stroke-width="1" fill="none"/>
    <polyline points="${w*0.85},0 ${w*0.83},${h*0.15} ${w*0.86},${h*0.35} ${w*0.82},${h*0.55}" stroke="#0f0006" stroke-width="1" fill="none"/>
    <!-- Falling plaster -->
    ${Array.from({length:10},(_,i)=>`<rect x="${w*(0.1+i*0.08)}" y="${h*(0.1+i%4*0.15)}" width="${w*0.02}" height="${h*0.01}" fill="#0d0006" transform="rotate(${i*15},${w*(0.12+i*0.08)},${h*(0.105+i%4*0.15)})"/>`).join('')}
    <!-- Emergency lights -->
    <ellipse cx="${w*0.15}" cy="${h*0.12}" rx="${w*0.04}" ry="${h*0.025}" fill="#cc2200" opacity="0.3"/>
    <ellipse cx="${w*0.85}" cy="${h*0.12}" rx="${w*0.04}" ry="${h*0.025}" fill="#cc2200" opacity="0.3"/>
    <!-- Massive shadow coming from below -->
    <ellipse cx="${w*0.50}" cy="${h*0.95}" rx="${w*0.40}" ry="${h*0.15}" fill="#0a0005" opacity="0.8"/>
    </g>
  `,

  cctv_room: (w, h) => `
    <rect width="${w}" height="${h}" fill="#020002"/>
    <!-- Monitor bank -->
    <!-- 4 monitors in 2x2 grid -->
    ${[{x:0.05,y:0.08,label:'LOBBY'},{x:0.52,y:0.08,label:'BASEMENT'},{x:0.05,y:0.52,label:'FLOOR 3'},{x:0.52,y:0.52,label:'YOUR ROOM'}].map((m,i)=>`
      <rect x="${w*m.x}" y="${h*m.y}" width="${w*0.43}" height="${h*0.38}" fill="#040003" stroke="#150010" stroke-width="1" rx="2"/>
      <rect x="${w*(m.x+0.02)}" y="${h*(m.y+0.04)}" width="${w*0.39}" height="${h*0.28}" fill="#030002"/>
      <text x="${w*(m.x+0.215)}" y="${h*(m.y+0.37)}" text-anchor="middle" font-family="monospace" font-size="${h*0.02}" fill="#1a0010">● ${m.label}</text>
      ${i===3?`
        <!-- Your bedroom - figure sitting up -->
        <rect x="${w*(m.x+0.04)}" y="${h*(m.y+0.14)}" width="${w*0.35}" height="${h*0.16}" fill="#040003"/>
        <rect x="${w*(m.x+0.08)}" y="${h*(m.y+0.10)}" width="${w*0.28}" height="${h*0.04}" rx="1" fill="#080006"/>
        <ellipse cx="${w*(m.x+0.215)}" cy="${h*(m.y+0.12)}" rx="${w*0.05}" ry="${h*0.04}" fill="#0d0008"/>
        <rect x="${w*(m.x+0.165)}" y="${h*(m.y+0.16)}" width="${w*0.10}" height="${h*0.10}" fill="#0d0008"/>
        <!-- Static overlay -->
        <rect x="${w*m.x}" y="${h*(m.y+0.04)}" width="${w*0.43}" height="${h*0.28}" fill="#0a0008" opacity="0.2"/>
        <text x="${w*(m.x+0.215)}" y="${h*(m.y+0.19)}" text-anchor="middle" font-family="serif" font-size="${h*0.025}" fill="#cc0018">LIVE</text>
      `:`<!-- static noise --><rect x="${w*(m.x+0.02)}" y="${h*(m.y+0.04)}" width="${w*0.39}" height="${h*0.28}" fill="#030002"/>${Array.from({length:20},(_,j)=>`<rect x="${w*(m.x+0.02+j*0.02)}" y="${h*(m.y+0.04+(j%5)*0.055)}" width="1" height="${h*0.01}" fill="#0a0008"/>`).join('')}`}
    `).join('')}
    <!-- Status lights -->
    <circle cx="${w*0.95}" cy="${h*0.96}" r="4" fill="#cc0000"/>
    <circle cx="${w*0.90}" cy="${h*0.96}" r="4" fill="#004400"/>
    <text x="${w*0.50}" y="${h*0.97}" text-anchor="middle" font-family="monospace" font-size="${h*0.018}" fill="#1a0010">REC ● LIVE FEED</text>
  `,

  chapel: (w, h) => `
    <defs><radialGradient id="candlelight" cx="50%" cy="60%" r="50%"><stop offset="0%" stop-color="#150a00"/><stop offset="100%" stop-color="#020001"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#candlelight)"/>
    <!-- Vaulted ceiling suggestion -->
    <path d="M0,${h*0.3} Q${w*0.25},0 ${w*0.5},${h*0.25} Q${w*0.75},0 ${w},${h*0.3}" stroke="#0d0006" stroke-width="1" fill="#030002"/>
    <!-- Pews -->
    ${Array.from({length:4},(_,i)=>`
      <rect x="${w*0.05}" y="${h*(0.52+i*0.10)}" width="${w*0.38}" height="${h*0.07}" fill="#050003" stroke="#0d0006" stroke-width="0.5"/>
      <rect x="${w*0.57}" y="${h*(0.52+i*0.10)}" width="${w*0.38}" height="${h*0.07}" fill="#050003" stroke="#0d0006" stroke-width="0.5"/>
    `).join('')}
    <!-- Altar -->
    <rect x="${w*0.30}" y="${h*0.30}" width="${w*0.40}" height="${h*0.22}" fill="#060003" stroke="#100006" stroke-width="1"/>
    <!-- Candles - many small ones -->
    ${Array.from({length:20},(_,i)=>{
      const x = w*(0.10+i*0.04); const y = h*(0.32+Math.sin(i)*0.04);
      const bright = i===8||i===14;
      return `<rect x="${x}" y="${y}" width="4" height="${h*0.08}" fill="${bright?'#cc4400':'#553300'}"/>
      <ellipse cx="${x+2}" cy="${y}" rx="3" ry="${h*0.02}" fill="${bright?'#ff6600':'#884400'}" opacity="${bright?0.8:0.4}"/>
      <ellipse cx="${x+2}" cy="${y-h*0.01}" rx="2" ry="${h*0.015}" fill="${bright?'#ffaa00':'#663300'}" opacity="${bright?0.6:0.3}"/>`;
    }).join('')}
    <!-- Two special candles -->
    <!-- Brother's (dim) -->
    <rect x="${w*0.38}" y="${h*0.28}" width="6" height="${h*0.06}" fill="#441000"/>
    <ellipse cx="${w*0.38+3}" cy="${h*0.28}" rx="4" ry="${h*0.025}" fill="#882200" opacity="0.5"/>
    <text x="${w*0.38}" y="${h*0.38}" font-family="serif" font-size="${h*0.016}" fill="#2a0010">[BROTHER]</text>
    <!-- Yours (just lit) -->
    <rect x="${w*0.60}" y="${h*0.28}" width="6" height="${h*0.08}" fill="#cc4400"/>
    <ellipse cx="${w*0.60+3}" cy="${h*0.28}" rx="5" ry="${h*0.03}" fill="#ff8800" opacity="0.8"/>
    <text x="${w*0.60}" y="${h*0.38}" font-family="serif" font-size="${h*0.016}" fill="#441000">[YOU]</text>
    <!-- Priest shadow -->
    <rect x="${w*0.44}" y="${h*0.05}" width="${w*0.12}" height="${h*0.25}" fill="#040002" opacity="0.8"/>
    <ellipse cx="${w*0.50}" cy="${h*0.05}" rx="${w*0.07}" ry="${h*0.06}" fill="#040002" opacity="0.8"/>
    <!-- Stained glass suggestion at top -->
    <rect x="${w*0.35}" y="0" width="${w*0.30}" height="${h*0.12}" fill="#060004" stroke="#0f0008" stroke-width="1"/>
    <circle cx="${w*0.50}" cy="${h*0.06}" r="${w*0.08}" fill="none" stroke="#1a0010" stroke-width="0.5"/>
  `,

  operating_theatre: (w, h) => `
    <rect width="${w}" height="${h}" fill="#030004"/>
    <!-- Surgical lights overhead (off) -->
    <circle cx="${w*0.35}" cy="${h*0.08}" r="${w*0.12}" fill="#060006" stroke="#100010" stroke-width="1"/>
    <circle cx="${w*0.65}" cy="${h*0.08}" r="${w*0.12}" fill="#060006" stroke="#100010" stroke-width="1"/>
    <circle cx="${w*0.35}" cy="${h*0.08}" r="${w*0.06}" fill="#080008"/>
    <circle cx="${w*0.65}" cy="${h*0.08}" r="${w*0.06}" fill="#080008"/>
    <!-- Operating table -->
    <rect x="${w*0.15}" y="${h*0.40}" width="${w*0.70}" height="${h*0.12}" rx="2" fill="#0a0008" stroke="#1a0010" stroke-width="1.5"/>
    <rect x="${w*0.15}" y="${h*0.38}" width="${w*0.70}" height="${h*0.04}" rx="1" fill="#0d000a" stroke="#150010" stroke-width="0.5"/>
    <!-- Body outline under sheet -->
    <ellipse cx="${w*0.50}" cy="${h*0.42}" rx="${w*0.30}" ry="${h*0.04}" fill="#0f000c"/>
    <!-- Head shape -->
    <ellipse cx="${w*0.28}" cy="${h*0.43}" rx="${w*0.06}" ry="${h*0.05}" fill="#100008"/>
    <!-- Sheet folds -->
    ${Array.from({length:5},(_,i)=>`<line x1="${w*(0.25+i*0.10)}" y1="${h*0.40}" x2="${w*(0.22+i*0.10)}" y2="${h*0.52}" stroke="#0d0008" stroke-width="0.5"/>`).join('')}
    <!-- Tag on body -->
    <rect x="${w*0.62}" y="${h*0.44}" width="${w*0.10}" height="${h*0.05}" rx="1" fill="#c8b890" opacity="0.15" stroke="#6a5840" stroke-width="0.5" stroke-opacity="0.2"/>
    <line x1="${w*0.72}" y1="${h*0.465}" x2="${w*0.76}" y2="${h*0.50}" stroke="#5a4830" stroke-width="0.5" opacity="0.3"/>
    <!-- Eyes opening on body -->
    <ellipse cx="${w*0.28}" cy="${h*0.43}" rx="${w*0.025}" ry="${h*0.012}" fill="#cc0020" opacity="0.4"/>
    <!-- Medical equipment shadows -->
    <rect x="${w*0.04}" y="${h*0.30}" width="${w*0.08}" height="${h*0.40}" fill="#040003" stroke="#0a0008" stroke-width="0.5"/>
    <rect x="${w*0.88}" y="${h*0.30}" width="${w*0.08}" height="${h*0.40}" fill="#040003" stroke="#0a0008" stroke-width="0.5"/>
    <!-- Floor drain (dark) -->
    <ellipse cx="${w*0.50}" cy="${h*0.88}" rx="${w*0.04}" ry="${h*0.02}" fill="#020001"/>
    <!-- Observation window -->
    <rect x="${w*0.35}" y="${h*0.02}" width="${w*0.30}" height="${h*0.10}" fill="#030002" stroke="#0a0008" stroke-width="1"/>
    <!-- Shadowy figures watching -->
    ${Array.from({length:3},(_,i)=>`<ellipse cx="${w*(0.42+i*0.08)}" cy="${h*0.07}" rx="${w*0.025}" ry="${h*0.04}" fill="#050003"/>`).join('')}
  `,

  records_room: (w, h) => `
    <rect width="${w}" height="${h}" fill="#030002"/>
    <!-- Filing cabinets wall to wall -->
    ${Array.from({length:8},(_,i)=>`
      <rect x="${w*(i*0.125)}" y="${h*0.10}" width="${w*0.115}" height="${h*0.65}" fill="#080006" stroke="#100008" stroke-width="0.5"/>
      <!-- Drawer handles -->
      ${Array.from({length:4},(_,j)=>`<rect x="${w*(i*0.125+0.045)}" y="${h*(0.20+j*0.14)}" width="${w*0.025}" height="${h*0.02}" rx="1" fill="#0d0008" stroke="#1a000c" stroke-width="0.3"/>`).join('')}
      <!-- Labels -->
      <rect x="${w*(i*0.125+0.01)}" y="${h*0.12}" width="${w*0.095}" height="${h*0.04}" fill="#060004"/>
      <text x="${w*(i*0.125+0.0575)}" y="${h*0.147}" text-anchor="middle" font-family="monospace" font-size="${h*0.018}" fill="#1a0010">${String.fromCharCode(65+i)}-${String.fromCharCode(65+i+2)}</text>
    `).join('')}
    <!-- Your file glowing faintly -->
    <rect x="${w*0.38}" y="${h*0.30}" width="${w*0.24}" height="${h*0.16}" fill="#100008" stroke="#cc0018" stroke-width="0.8" opacity="0.8"/>
    <text x="${w*0.50}" y="${h*0.395}" text-anchor="middle" font-family="serif" font-size="${h*0.022}" fill="#cc0018">[YOUR NAME]</text>
    <!-- Floor -->
    <rect x="0" y="${h*0.75}" width="${w}" height="${h*0.25}" fill="#050003"/>
    ${Array.from({length:8},(_,i)=>`<line x1="${w*(i*0.125)}" y1="${h*0.75}" x2="${w*(i*0.125)}" y2="${h}" stroke="#060003" stroke-width="0.5"/>`).join('')}
    <!-- Dusty atmosphere -->
    ${Array.from({length:15},(_,i)=>`<circle cx="${w*(0.05+i*0.065)}" cy="${h*(0.20+Math.sin(i*41)*0.30)}" r="1.5" fill="#0a0006" opacity="0.4"/>`).join('')}
    <!-- Knocking cabinet highlight -->
    <rect x="${w*0.625}" y="${h*0.10}" width="${w*0.115}" height="${h*0.65}" fill="#0a0006" stroke="#330018" stroke-width="0.8" opacity="0.7"/>
  `,

  ward: (w, h) => `
    <defs><linearGradient id="wardfog" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#060003"/><stop offset="100%" stop-color="#030001"/></linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#wardfog)"/>
    <!-- Beds in rows -->
    ${Array.from({length:6},(_,i)=>{
      const row = Math.floor(i/3); const col = i%3;
      const x = w*(0.05+col*0.32); const y = h*(0.20+row*0.38);
      return `<rect x="${x}" y="${y}" width="${w*0.26}" height="${h*0.28}" rx="2" fill="#060004" stroke="#0f0007" stroke-width="0.5"/>
      <rect x="${x}" y="${y}" width="${w*0.26}" height="${h*0.06}" rx="2" fill="#080005"/>
      <!-- Child silhouette in bed - all with your face -->
      <ellipse cx="${x+w*0.13}" cy="${y+h*0.06}" rx="${w*0.05}" ry="${h*0.05}" fill="#0d0008"/>
      <rect x="${x+w*0.08}" y="${y+h*0.11}" width="${w*0.10}" height="${h*0.12}" fill="#0d0008"/>
      <!-- All same face -->
      <circle cx="${x+w*0.11}" cy="${y+h*0.055}" r="${w*0.008}" fill="#1a0008"/>
      <circle cx="${x+w*0.15}" cy="${y+h*0.055}" r="${w*0.008}" fill="#1a0008"/>`;
    }).join('')}
    <!-- One child with open eyes -->
    <ellipse cx="${w*0.18}" cy="${h*0.26}" rx="${w*0.05}" ry="${h*0.05}" fill="#0f0009"/>
    <circle cx="${w*0.16}" cy="${h*0.255}" r="${w*0.009}" fill="#cc0018"/>
    <circle cx="${w*0.20}" cy="${h*0.255}" r="${w*0.009}" fill="#cc0018"/>
    <!-- Small TV in corner -->
    <rect x="${w*0.82}" y="${h*0.60}" width="${w*0.12}" height="${h*0.10}" rx="1" fill="#040003" stroke="#0d0007" stroke-width="0.5"/>
    <rect x="${w*0.83}" y="${h*0.61}" width="${w*0.10}" height="${h*0.08}" fill="#030002"/>
    <!-- Faint glow from TV -->
    <ellipse cx="${w*0.88}" cy="${h*0.65}" rx="${w*0.05}" ry="${h*0.04}" fill="#060008" opacity="0.4"/>
  `,

  tv_screen: (w, h) => `
    <rect width="${w}" height="${h}" fill="#020003"/>
    <!-- TV physical -->
    <rect x="${w*0.10}" y="${h*0.10}" width="${w*0.80}" height="${h*0.70}" rx="4" fill="#040004" stroke="#0d0010" stroke-width="2"/>
    <rect x="${w*0.13}" y="${h*0.13}" width="${w*0.74}" height="${h*0.60}" fill="#030003"/>
    <!-- Screen content: you reading -->
    <rect x="${w*0.15}" y="${h*0.15}" width="${w*0.70}" height="${h*0.56}" fill="#050008"/>
    <!-- Room scene - your home -->
    <rect x="${w*0.15}" y="${h*0.45}" width="${w*0.70}" height="${h*0.26}" fill="#040006"/>
    <!-- Figure at desk -->
    <rect x="${w*0.42}" y="${h*0.30}" width="${w*0.20}" height="${h*0.20}" fill="#040006"/>
    <ellipse cx="${w*0.52}" cy="${h*0.27}" rx="${w*0.06}" ry="${h*0.07}" fill="#080009"/>
    <!-- Screen glow from reading -->
    <rect x="${w*0.44}" y="${h*0.34}" width="${w*0.16}" height="${h*0.10}" fill="#0a000f" opacity="0.8"/>
    <ellipse cx="${w*0.52}" cy="${h*0.37}" rx="${w*0.08}" ry="${h*0.05}" fill="#0d0018" opacity="0.4"/>
    <!-- Person looking AT us - breaking 4th wall -->
    <circle cx="${w*0.50}" cy="${h*0.26}" r="${w*0.02}" fill="#cc0030"/>
    <circle cx="${w*0.54}" cy="${h*0.26}" r="${w*0.02}" fill="#cc0030"/>
    <!-- Subtitle bar -->
    <rect x="${w*0.15}" y="${h*0.62}" width="${w*0.70}" height="${h*0.08}" fill="#000" opacity="0.8"/>
    <text x="${w*0.50}" y="${h*0.675}" text-anchor="middle" font-family="monospace" font-size="${h*0.025}" fill="#cc0018">DON'T LET HIM FINISH</text>
    <!-- Static on edges -->
    ${Array.from({length:8},(_,i)=>`<rect x="${w*(0.13+i*0.09)}" y="${h*0.13}" width="${w*0.03}" height="2" fill="#0d000d" opacity="0.5"/>`).join('')}
    <!-- TV stand -->
    <rect x="${w*0.46}" y="${h*0.80}" width="${w*0.08}" height="${h*0.06}" fill="#030003"/>
    <rect x="${w*0.38}" y="${h*0.85}" width="${w*0.24}" height="${h*0.03}" fill="#040004"/>
  `,

  nurse_scared: (w, h) => `
    <rect width="${w}" height="${h}" fill="#030002"/>
    <rect x="0" y="${h*0.72}" width="${w}" height="${h*0.28}" fill="#050003"/>
    <!-- Scared nurse - this one has a face -->
    <rect x="${w*0.35}" y="${h*0.25}" width="${w*0.30}" height="${h*0.48}" fill="#c8c0c0" opacity="0.10"/>
    <ellipse cx="${w*0.50}" cy="${h*0.17}" rx="${w*0.10}" ry="${h*0.10}" fill="#c8b0a0" opacity="0.12"/>
    <!-- Eyes - wide, terrified -->
    <ellipse cx="${w*0.45}" cy="${h*0.165}" rx="${w*0.025}" ry="${h*0.028}" fill="white" opacity="0.15"/>
    <circle cx="${w*0.45}" cy="${h*0.168}" r="${w*0.012}" fill="#330010" opacity="0.8"/>
    <ellipse cx="${w*0.55}" cy="${h*0.165}" rx="${w*0.025}" ry="${h*0.028}" fill="white" opacity="0.15"/>
    <circle cx="${w*0.55}" cy="${h*0.168}" r="${w*0.012}" fill="#330010" opacity="0.8"/>
    <!-- Tears on face -->
    <line x1="${w*0.45}" y1="${h*0.19}" x2="${w*0.44}" y2="${h*0.24}" stroke="#8080c0" stroke-width="1" opacity="0.3"/>
    <line x1="${w*0.55}" y1="${h*0.19}" x2="${w*0.54}" y2="${h*0.23}" stroke="#8080c0" stroke-width="1" opacity="0.3"/>
    <!-- Grabbing motion - hands outstretched -->
    <rect x="${w*0.30}" y="${h*0.36}" width="${w*0.08}" height="${h*0.04}" rx="2" fill="#c8b0a0" opacity="0.10" transform="rotate(-15,${w*0.34},${h*0.38})"/>
    <rect x="${w*0.62}" y="${h*0.36}" width="${w*0.08}" height="${h*0.04}" rx="2" fill="#c8b0a0" opacity="0.10" transform="rotate(15,${w*0.66},${h*0.38})"/>
    <!-- Cap -->
    <polygon points="${w*0.43},${h*0.08} ${w*0.57},${h*0.08} ${w*0.55},${h*0.12} ${w*0.45},${h*0.12}" fill="#c8c8c8" opacity="0.10"/>
    <!-- Red cross small -->
    <rect x="${w*0.485}" y="${h*0.08}" width="${w*0.03}" height="${h*0.04}" fill="#cc0010" opacity="0.3"/>
    <rect x="${w*0.475}" y="${h*0.093}" width="${w*0.05}" height="${h*0.012}" fill="#cc0010" opacity="0.3"/>
  `,

  long_corridor: (w, h) => `
    <rect width="${w}" height="${h}" fill="#010001"/>
    <polygon points="0,0 ${w*0.40},${h*0.30} ${w*0.60},${h*0.30} ${w},0" fill="#020001"/>
    <polygon points="0,${h} ${w*0.40},${h*0.70} ${w*0.60},${h*0.70} ${w},${h}" fill="#040002"/>
    <!-- Very long - perspective extreme -->
    ${Array.from({length:8},(_,i)=>`<line x1="${w*(0.40-i*0.04)}" y1="${h*(0.30+i*0.05)}" x2="${w*(0.60+i*0.04)}" y2="${h*(0.30+i*0.05)}" stroke="#060003" stroke-width="${8-i}"/>`).join('')}
    <!-- Figure at far end -->
    <ellipse cx="${w*0.50}" cy="${h*0.34}" rx="${w*0.03}" ry="${h*0.04}" fill="#0d0008"/>
    <rect x="${w*0.47}" y="${h*0.38}" width="${w*0.06}" height="${h*0.14}" fill="#0d0008"/>
    <!-- Holding item (flashlight glow) -->
    <ellipse cx="${w*0.53}" cy="${h*0.44}" rx="${w*0.02}" ry="${h*0.01}" fill="#331500" opacity="0.5"/>
    <!-- White hair hint -->
    <ellipse cx="${w*0.50}" cy="${h*0.32}" rx="${w*0.025}" ry="${h*0.018}" fill="#c0c0b8" opacity="0.08"/>
    <!-- Scars hint -->
    <line x1="${w*0.47}" y1="${h*0.36}" x2="${w*0.49}" y2="${h*0.38}" stroke="#441010" stroke-width="0.5" opacity="0.4"/>
    <!-- Atmosphere very dark -->
    <rect x="0" y="0" width="${w}" height="${h}" fill="#000" opacity="0.4"/>
  `,

  revelation: (w, h) => `
    <defs><radialGradient id="revglow" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#0a0005"/><stop offset="100%" stop-color="#010001"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="#010001"/>
    <!-- Walls speaking - cracks glowing red -->
    ${Array.from({length:12},(_,i)=>{
      const x1=w*(Math.random()); const y1=h*(Math.random()*0.8);
      return `<line x1="${x1}" y1="${y1}" x2="${x1+w*0.08}" y2="${y1+h*0.15}" stroke="#3a0010" stroke-width="0.5" opacity="0.6"/>`;
    }).join('')}
    <!-- Thousands of voices - text fragments -->
    ${['EATING','FORGETTING','ERASING','WE ARE','YOU FED US','MISSING','HUNGRY','REMEMBER'].map((t,i)=>`<text x="${w*(0.05+i*0.12)}" y="${h*(0.20+i*0.08)}" font-family="monospace" font-size="${h*0.015}" fill="#1a0008" opacity="${0.3+i*0.05}" transform="rotate(${-5+i*2},${w*(0.05+i*0.12)},${h*(0.20+i*0.08)})">${t}</text>`).join('')}
    <!-- Central tear in reality -->
    <ellipse cx="${w*0.50}" cy="${h*0.50}" rx="${w*0.20}" ry="${h*0.30}" fill="#000" stroke="#330010" stroke-width="1"/>
    <ellipse cx="${w*0.50}" cy="${h*0.50}" rx="${w*0.10}" ry="${h*0.20}" fill="#000" stroke="#550018" stroke-width="0.5"/>
    <!-- Voices emanating -->
    ${Array.from({length:8},(_,i)=>`<ellipse cx="${w*0.50}" cy="${h*0.50}" rx="${w*(0.10+i*0.04)}" ry="${h*(0.20+i*0.03)}" fill="none" stroke="#1a0008" stroke-width="0.3" opacity="${0.8-i*0.08}"/>`).join('')}
    <!-- Red mist -->
    <rect x="0" y="0" width="${w}" height="${h}" fill="#0a0002" opacity="0.3"/>
  `,

  iron_door: (w, h) => `
    <rect width="${w}" height="${h}" fill="#020002"/>
    <!-- Floor -->
    <rect x="0" y="${h*0.75}" width="${w}" height="${h*0.25}" fill="#030002"/>
    <!-- Massive iron door -->
    <rect x="${w*0.15}" y="${h*0.05}" width="${w*0.70}" height="${h*0.72}" fill="#0a0a0a" stroke="#333" stroke-width="3"/>
    <rect x="${w*0.17}" y="${h*0.07}" width="${w*0.66}" height="${h*0.68}" fill="#080808"/>
    <!-- Iron texture -->
    ${Array.from({length:4},(_,i)=>Array.from({length:3},(_,j)=>`<rect x="${w*(0.19+j*0.22)}" y="${h*(0.10+i*0.16)}" width="${w*0.18}" height="${h*0.12}" fill="#0a0a0a" stroke="#222" stroke-width="0.5" rx="1"/>`).join('')).join('')}
    <!-- Rivets -->
    ${Array.from({length:6},(_,i)=>Array.from({length:4},(_,j)=>`<circle cx="${w*(0.20+i*0.12)}" cy="${h*(0.12+j*0.18)}" r="3" fill="#222"/>`).join('')).join('')}
    <!-- Handle -->
    <rect x="${w*0.77}" y="${h*0.42}" width="${w*0.05}" height="${h*0.08}" rx="2" fill="#333" stroke="#444" stroke-width="0.5"/>
    <!-- Lock -->
    <rect x="${w*0.74}" y="${h*0.45}" width="${w*0.04}" height="${h*0.05}" rx="1" fill="#222" stroke="#333" stroke-width="0.5"/>
    <circle cx="${w*0.76}" cy="${h*0.47}" r="${w*0.008}" fill="#111"/>
    <!-- Glow from behind (the forgotten) -->
    <rect x="${w*0.15}" y="${h*0.05}" width="${w*0.70}" height="${h*0.72}" fill="#0a0005" opacity="0.2"/>
    <line x1="${w*0.50}" y1="${h*0.05}" x2="${w*0.50}" y2="${h*0.77}" stroke="#1a0008" stroke-width="0.5" opacity="0.3"/>
    <!-- Sign above -->
    <rect x="${w*0.25}" y="${h*0.00}" width="${w*0.50}" height="${h*0.07}" fill="#060004" stroke="#0f0008" stroke-width="0.5"/>
    <text x="${w*0.50}" y="${h*0.048}" text-anchor="middle" font-family="serif" font-size="${h*0.024}" fill="#2a0010">ARCHIVE OF THE FORGOTTEN</text>
  `,

  archive: (w, h) => `
    <defs><radialGradient id="archglow" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="#050008"/><stop offset="100%" stop-color="#010001"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#archglow)"/>
    <!-- Infinite rows of chairs -->
    ${Array.from({length:12},(_,row)=>Array.from({length:8},(_,col)=>{
      const scale = 1-row*0.06; const x = w*(0.05+col*0.115)*scale + w*0.5*(1-scale);
      const y = h*(0.45+row*0.04);
      return `<rect x="${x}" y="${y}" width="${w*0.08*scale}" height="${h*0.10*scale}" rx="1" fill="#060005" stroke="#0a0008" stroke-width="${scale*0.5}"/>
      <rect x="${x}" y="${y-h*0.06*scale}" width="${w*0.08*scale}" height="${h*0.06*scale}" rx="1" fill="#050004" stroke="#0a0008" stroke-width="${scale*0.5}"/>
      <!-- Person in chair (forgotten) -->
      <ellipse cx="${x+w*0.04*scale}" cy="${y-h*0.09*scale}" rx="${w*0.025*scale}" ry="${h*0.03*scale}" fill="#080007"/>`;
    }).join('')).join('')}
    <!-- Central child -->
    <ellipse cx="${w*0.50}" cy="${h*0.30}" rx="${w*0.04}" ry="${h*0.05}" fill="#0f000c"/>
    <rect x="${w*0.46}" y="${h*0.35}" width="${w*0.08}" height="${h*0.12}" fill="#0f000c"/>
    <!-- Child's smile -->
    <path d="M${w*0.47},${h*0.325} Q${w*0.50},${h*0.34} ${w*0.53},${h*0.325}" stroke="#331528" stroke-width="1" fill="none"/>
    <!-- Ethereal light on child -->
    <ellipse cx="${w*0.50}" cy="${h*0.30}" rx="${w*0.08}" ry="${h*0.10}" fill="#0d000a" opacity="0.5"/>
    <!-- Forgotten turning heads -->
    ${Array.from({length:5},(_,i)=>`<line x1="${w*(0.15+i*0.175)}" y1="${h*0.47}" x2="${w*0.50}" y2="${h*0.40}" stroke="#0a0008" stroke-width="0.3" opacity="0.3"/>`).join('')}
    <!-- Atmosphere -->
    <rect x="0" y="${h*0.80}" width="${w}" height="${h*0.20}" fill="#030002" opacity="0.7"/>
  `,

  archive_dark: (w, h) => `
    <rect width="${w}" height="${h}" fill="#000"/>
    <!-- Almost total dark - just breathing -->
    ${Array.from({length:5},(_,i)=>`<ellipse cx="${w*0.50}" cy="${h*0.50}" rx="${w*(0.30+i*0.05)}" ry="${h*(0.40+i*0.03)}" fill="none" stroke="#050002" stroke-width="${3-i*0.4}" opacity="${0.6-i*0.1}"/>`).join('')}
    <!-- Brother's presence - very faint outline right beside you -->
    <ellipse cx="${w*0.65}" cy="${h*0.45}" rx="${w*0.04}" ry="${h*0.06}" fill="#040003" opacity="0.4"/>
    <rect x="${w*0.61}" y="${h*0.51}" width="${w*0.08}" height="${h*0.16}" fill="#040003" opacity="0.4"/>
    <!-- The creature - massive, suggested -->
    <ellipse cx="${w*0.50}" cy="${h*0.80}" rx="${w*0.60}" ry="${h*0.30}" fill="#020001" opacity="0.8"/>
    <!-- Breathing ripples from creature -->
    ${Array.from({length:3},(_,i)=>`<ellipse cx="${w*0.50}" cy="${h*0.80}" rx="${w*(0.60+i*0.05)}" ry="${h*(0.30+i*0.02)}" fill="none" stroke="#030002" stroke-width="1" opacity="${0.5-i*0.1}"/>`).join('')}
    <!-- Forgotten child crying - tiny light -->
    <ellipse cx="${w*0.22}" cy="${h*0.35}" rx="${w*0.015}" ry="${h*0.02}" fill="#080005" opacity="0.6"/>
    <!-- Vignette -->
    <radialGradient id="archdarkvign" cx="50%" cy="50%" r="50%"><stop offset="40%" stop-color="transparent"/><stop offset="100%" stop-color="#000" stop-opacity="0.9"/></radialGradient>
    <rect width="${w}" height="${h}" fill="url(#archdarkvign)"/>
  `,

  archive_light: (w, h) => `
    <defs><radialGradient id="archlight" cx="50%" cy="40%" r="70%"><stop offset="0%" stop-color="#050008"/><stop offset="60%" stop-color="#020003"/><stop offset="100%" stop-color="#010001"/></radialGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#archlight)"/>
    <!-- Gentle morning light seeping in -->
    <rect x="0" y="0" width="${w}" height="${h*0.15}" fill="#080008" opacity="0.5"/>
    <!-- Forgotten rising from chairs -->
    ${Array.from({length:8},(_,i)=>{
      const x=w*(0.05+i*0.12); const y=h*(0.40-i%3*0.05);
      return `<ellipse cx="${x}" cy="${y-h*0.06}" rx="${w*0.025}" ry="${h*0.04}" fill="#0a0008"/>
      <rect x="${x-w*0.02}" y="${y-h*0.02}" width="${w*0.04}" height="${h*0.12}" fill="#0a0008"/>`;
    }).join('')}
    <!-- Brother - whole, present -->
    <ellipse cx="${w*0.65}" cy="${h*0.35}" rx="${w*0.06}" ry="${h*0.08}" fill="#100a08"/>
    <rect x="${w*0.59}" y="${h*0.43}" width="${w*0.12}" height="${h*0.22}" fill="#100a08"/>
    <!-- Child holding hand -->
    <ellipse cx="${w*0.40}" cy="${h*0.40}" rx="${w*0.04}" ry="${h*0.05}" fill="#0d0008"/>
    <rect x="${w*0.37}" y="${h*0.45}" width="${w*0.06}" height="${h*0.10}" fill="#0d0008"/>
    <line x1="${w*0.43}" y1="${h*0.48}" x2="${w*0.50}" y2="${h*0.48}" stroke="#0d0008" stroke-width="2"/>
    <!-- The creature shrinking -->
    <ellipse cx="${w*0.50}" cy="${h*0.88}" rx="${w*0.15}" ry="${h*0.05}" fill="#020001" opacity="0.5"/>
    <!-- Soft blue tint from dawn -->
    <rect x="0" y="0" width="${w}" height="${h}" fill="#000008" opacity="0.2"/>
  `,

  pure_dark: (w, h) => `
    <rect width="${w}" height="${h}" fill="#000"/>
    <!-- Absolutely nothing. Just one detail -->
    <ellipse cx="${w*0.50}" cy="${h*0.50}" rx="${w*0.01}" ry="${h*0.01}" fill="#050002"/>
    <!-- Breathing visualization - just barely -->
    <ellipse cx="${w*0.50}" cy="${h*0.50}" rx="${w*0.20}" ry="${h*0.30}" fill="none" stroke="#030002" stroke-width="0.5"/>
  `,
};

export function getSVG(key, w = 560, h = 300) {
  const fn = SCENE_SVGS[key] || SCENE_SVGS['static'];
  return fn(w, h);
}
