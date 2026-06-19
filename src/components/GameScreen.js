import React, { useState, useEffect, useCallback } from 'react';
import { SCENES } from '../data/scenes';
import { getSVG } from '../data/svgScenes';
import { audio } from '../hooks/useAudio';
import StoryBody from './StoryBody';
import InventoryBar from './InventoryBar';
import DeathScreen from './DeathScreen';
import GoodEndingScreen from './GoodEndingScreen';
import ChapterBreak from './ChapterBreak';
import JumpScare, { jumpScare } from './JumpScare';
import './GameScreen.css';

const INITIAL_STATE = {
  inventory: [], marks: [], notes: [],
  fakeName: '', visitedIds: [], lieCount: 0,
};

export default function GameScreen({ onRestart }) {
  const [sceneId, setSceneId]           = useState('prologue');
  const [gameState, setGameState]       = useState(INITIAL_STATE);
  const [transitioning, setTransitioning] = useState(false);
  const [overlay, setOverlay]           = useState(null);
  const [svgContent, setSvgContent]     = useState('');
  const [audioMuted, setAudioMuted]     = useState(false);
  const [showFakeName, setShowFakeName] = useState(false);
  const [fakeNameInput, setFakeNameInput] = useState('');
  const [pendingGoto, setPendingGoto]   = useState(null);
  const [showHint, setShowHint]         = useState(false);
  const [scareData, setScareData]       = useState(null); // { type, svg? }

  const scene = SCENES[sceneId];

  // SVG + jump scare trigger
  useEffect(() => {
    if (!scene) return;
    setSvgContent(getSVG(scene.bgType || 'static', 800, 280));
    jumpScare.visit(sceneId);
  }, [sceneId]);

  // Audio ambience
  useEffect(() => {
    if (!scene) return;
    try { audio.playAmbience(scene.bgType || 'static'); } catch(e) {}
    if (sceneId === 'prologue') {
      setTimeout(() => { try { audio.playPhoneRing(); } catch(e) {} }, 1400);
    }
  }, [sceneId]);

  // Subscribe to jump scare events
  useEffect(() => {
    const unsub = jumpScare.on((data) => {
      setScareData(data);
      // Play appropriate audio for scare type
      try {
        if (data.type === 'face')      audio.playJumpScare();
        else if (data.type === 'bang')     audio.playBang();
        else if (data.type === 'scream')   audio.playScream();
        else if (data.type === 'static')   audio.playStatic();
        else if (data.type === 'flash')    audio.playFlash();
        else if (data.type === 'whisper')  audio.playWhisperSting();
        else if (data.type === 'glitch')   audio.playGlitch();
        else if (data.type === 'redflash') audio.playRedFlash();
      } catch(e) {}
    });
    return unsub;
  }, []);

  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [sceneId]);

  // ── EXECUTE CHOICE ────────────────────────────────────────
  const executeChoice = useCallback((choice, extraData = {}) => {
    setTransitioning(true);
    setGameState(prev => {
      const next = { ...prev };
      if (choice.tag && !next.inventory.includes(choice.tag)) {
        next.inventory = [...next.inventory, choice.tag];
        setTimeout(() => { try { audio.playItemPickup(); } catch(e) {} }, 200);
      }
      if (choice.addItem && !next.inventory.includes(choice.addItem))
        next.inventory = [...next.inventory, choice.addItem];
      if (choice.mark && !next.marks.includes(choice.mark))
        next.marks = [...next.marks, choice.mark];
      if (choice.addNote && !next.notes.includes(choice.addNote)) {
        next.notes = [...next.notes, choice.addNote];
        setTimeout(() => { try { audio.playWarningReveal(); } catch(e) {} }, 300);
      }
      if (extraData.fakeName) { next.fakeName = extraData.fakeName; next.lieCount++; }
      if (choice.mark === 'FAKE_NAME') next.lieCount++;
      if (!next.visitedIds.includes(choice.goto))
        next.visitedIds = [...next.visitedIds, choice.goto];
      return next;
    });

    setTimeout(() => {
      const goto = choice.goto;
      if (goto === 'death' || SCENES[goto]?.type === 'death') {
        try { audio.playDeath(); } catch(e) {}
        const ds = SCENES[goto];
        setOverlay({ type: 'death', data: {
          title:   choice.deathTitle || ds?.title   || 'THE END',
          message: choice.deathText  || ds?.deathMessage || '',
          body:    ds?.body || null,
          label:   ds?.deathLabel || '',
        }});
        setTransitioning(false); return;
      }
      if (goto === 'good_end' || SCENES[goto]?.type === 'good_ending') {
        try { audio.playGoodEnding(); } catch(e) {}
        const es = SCENES[goto];
        setOverlay({ type: 'good', data: {
          title: es?.title || 'ENDING', subtitle: es?.subtitle || '',
          body: es?.body || [], closingNote: es?.closingNote || '',
        }});
        setTransitioning(false); return;
      }
      if (SCENES[goto]?.type === 'chapter_break') {
        try { audio.playTransition(); } catch(e) {}
        setOverlay({ type: 'chapter', data: SCENES[goto], nextId: goto });
        setTransitioning(false); return;
      }
      try { audio.playTransition(); } catch(e) {}
      setSceneId(goto);
      setTransitioning(false);
    }, 280);
  }, []);

  const handleChoice = useCallback((choice) => {
    if (transitioning) return;
    try { audio.playPageTurn(); } catch(e) {}
    if (choice.promptFakeName) { setPendingGoto(choice); setShowFakeName(true); return; }
    executeChoice(choice);
  }, [transitioning, executeChoice]);

  const handleFakeNameSubmit = () => {
    const name = fakeNameInput.trim() || 'UNKNOWN';
    setShowFakeName(false); setFakeNameInput('');
    if (pendingGoto) { executeChoice(pendingGoto, { fakeName: name }); setPendingGoto(null); }
  };

  const handleRestart = () => {
    try { audio.stopAmbience(); } catch(e) {}
    jumpScare.reset();
    setOverlay(null); setScareData(null);
    setSceneId('prologue'); setGameState(INITIAL_STATE);
    onRestart();
  };

  const toggleMute = () => {
    if (audioMuted) { try { audio.unmute(); } catch(e) {} }
    else { try { audio.mute(); } catch(e) {} }
    setAudioMuted(!audioMuted);
  };

  if (!scene) return null;
  const progressPct = Math.min(100, Math.round((gameState.visitedIds.length / 30) * 100));

  return (
    <div className={`gs-root${transitioning ? ' gs-transitioning' : ''}`}>
      <div className="gs-grain" />
      <div className="gs-scanline-bar" />

      {/* Overlays */}
      {overlay?.type === 'death'   && <DeathScreen       data={overlay.data} onRestart={handleRestart} gameState={gameState} />}
      {overlay?.type === 'good'    && <GoodEndingScreen  data={overlay.data} onRestart={handleRestart} gameState={gameState} />}
      {overlay?.type === 'chapter' && <ChapterBreak      data={overlay.data} onContinue={() => { setOverlay(null); setSceneId(overlay.nextId); }} />}

      {/* Jump scare */}
      {scareData && (
        <JumpScare
          svg={scareData.svg}
          scaretype={scareData.type !== 'face' ? scareData.type : undefined}
          onDone={() => setScareData(null)}
        />
      )}

      {/* Fake name modal */}
      {showFakeName && (
        <div className="gs-fakename-overlay">
          <div className="gs-fakename-modal">
            <div className="gs-fakename-title">WRITE A FAKE NAME</div>
            <div className="gs-fakename-sub">The hospital will use this name. Remember it.</div>
            <input
              className="gs-fakename-input"
              value={fakeNameInput}
              onChange={e => setFakeNameInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleFakeNameSubmit()}
              placeholder="Type a false name..."
              autoFocus maxLength={32}
            />
            <button className="gs-fakename-btn" onClick={handleFakeNameSubmit}>
              WRITE IT IN THE REGISTER
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="gs-header">
        <div className="gs-header-left">
          <span className="gs-header-logo">BLACK FILE</span>
          <span className="gs-header-divider">·</span>
          <span className="gs-header-scene">{scene.label || scene.title}</span>
        </div>
        <div className="gs-header-right">
          <div className="gs-progress-wrap" title={`${progressPct}% explored`}>
            <div className="gs-progress-label">DEPTH</div>
            <div className="gs-progress-track">
              <div className="gs-progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
          <button className="gs-mute-btn" onClick={toggleMute}>{audioMuted ? '🔇' : '🔊'}</button>
        </div>
      </div>

      {/* Main body — THIS scrolls */}
      <div className="gs-body">
        <div className="gs-layout">

          {/* LEFT: scene image + story */}
          <div className="gs-left">
            <div className="gs-scene-img-wrap">
              <div className="gs-scene-svg" dangerouslySetInnerHTML={{ __html: svgContent }} />
              <div className="gs-scene-img-label">{scene.label || ''}</div>
              <div className="gs-scene-img-vignette" />
            </div>
            <div className="gs-story-box">
              <div className="gs-interaction-num">{scene.interactionNum || ''}</div>
              <div className="gs-scene-title">{scene.title}</div>
              <StoryBody
                body={scene.body || []}
                gameState={gameState}
                onQuote={()   => { try { audio.playQuoteReveal();    } catch(e){} }}
                onEmphasis={()=> { try { audio.playEmphasisStinger(); } catch(e){} }}
                onSpeaker={()=> { try { audio.playSpeakerCrackle();  } catch(e){} }}
              />
              {scene.note && <div className="gs-scene-note">{scene.note}</div>}
            </div>
          </div>

          {/* RIGHT: choices */}
          <div className="gs-right">
            <div className="gs-choices-sticky">
            <div className="gs-choices-header">What do you do?</div>
            <div className="gs-choices-list">
              {(scene.choices || []).map((choice, idx) => {
                const locked = choice.requireItem && !gameState.inventory.includes(choice.requireItem);
                return (
                  <button
                    key={idx}
                    className={`gs-choice-btn${locked ? ' gs-choice-locked' : ''}`}
                    onClick={() => !locked && handleChoice(choice)}
                    disabled={locked}
                    title={locked ? `Requires: ${choice.requireItem}` : ''}
                  >
                    <span className="gs-choice-letter">{choice.letter}</span>
                    <div className="gs-choice-body">
                      <span className="gs-choice-text">{choice.text}</span>
                      {choice.tag && <span className="gs-choice-tag">+{choice.tag}</span>}
                    </div>
                    {locked && <span className="gs-choice-locked-label">Need {choice.requireItem}</span>}
                  </button>
                );
              })}
            </div>

            {scene.hint && (
              <div className="gs-hint-wrap">
                <button className="gs-hint-toggle" onClick={() => setShowHint(h => !h)}>
                  {showHint ? '▲ hide note' : '▼ show note'}
                </button>
                {showHint && <div className="gs-hint-text">{scene.hint}</div>}
              </div>
            )}

            {gameState.fakeName && (
              <div className="gs-fakename-display">
                <span className="gs-fakename-display-label">YOUR FALSE NAME:</span>
                <span className="gs-fakename-display-val">{gameState.fakeName}</span>
              </div>
            )}
            </div>{/* end gs-choices-sticky */}
          </div>

        </div>
      </div>

      {/* Inventory footer */}
      <InventoryBar gameState={gameState} />
    </div>
  );
}
