import React, { useState, useEffect, useCallback } from 'react';
import TitleScreen from './components/TitleScreen';
import GameScreen from './components/GameScreen';
import { audio } from './hooks/useAudio';
import './App.css';

export default function App() {
  const [screen, setScreen] = useState('title');

  const handleStart = useCallback(() => {
    try {
      audio.init();
      if (audio.ctx && audio.ctx.state === 'suspended') {
        audio.ctx.resume().catch(() => {});
      }
    } catch(e) { console.warn('audio init:', e); }
    setScreen('game');
  }, []);

  const handleRestart = useCallback(() => {
    try { audio.stopAmbience(); } catch(e) {}
    setScreen('title');
  }, []);

  // Resume AudioContext on ANY user interaction (required by browsers/iOS)
  useEffect(() => {
    const resume = () => {
      if (audio.ctx && audio.ctx.state === 'suspended') {
        audio.ctx.resume().catch(() => {});
      }
    };
    ['click','touchstart','keydown','touchend'].forEach(ev =>
      document.addEventListener(ev, resume, { passive: true })
    );
    return () => {
      ['click','touchstart','keydown','touchend'].forEach(ev =>
        document.removeEventListener(ev, resume)
      );
    };
  }, []);

  return (
    <div className="app-root">
      {screen === 'title' && <TitleScreen onStart={handleStart} />}
      {screen === 'game'  && <GameScreen  onRestart={handleRestart} />}
    </div>
  );
}
