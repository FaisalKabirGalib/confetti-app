import { useState, useRef, useEffect } from 'react';
import { listen } from '@tauri-apps/api/event';
import { ConfettiCanvas, ConfettiCanvasRef } from './components/ConfettiCanvas';
import { ControlPanel, ControlPanelSettings } from './components/ControlPanel';
import { defaultPalette } from './utils/colors';
import { useLocalStorage } from './hooks/useLocalStorage';
import './App.css';

function App() {
  const confettiRef = useRef<ConfettiCanvasRef>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Persist settings to localStorage (Raycast-style defaults)
  const [settings, setSettings] = useLocalStorage<ControlPanelSettings>('confetti-settings', {
    colorPalette: defaultPalette,
    particleCount: 300,
    spread: 1.8,
    speed: 1.2,
    gravity: 0.6,
  });

  // Listen for confetti trigger from Rust backend (global shortcut)
  useEffect(() => {
    const unlisten = listen('confetti-trigger', () => {
      handleConfettiBurst();
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  }, []);

  const handleConfettiBurst = () => {
    confettiRef.current?.burst();
  };

  const handleSettingsChange = (newSettings: Partial<ControlPanelSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <div className="app">
      <ConfettiCanvas
        ref={confettiRef}
        colorPalette={settings.colorPalette}
        particleCount={settings.particleCount}
        spread={settings.spread}
        speed={settings.speed}
        gravity={settings.gravity}
      />

      <main className="main-content">
        <div className="hero">
          <h1 className="title">Confetti</h1>
          <p className="subtitle">
            Celebrate every moment with beautiful animations
          </p>

          <button className="celebrate-button" onClick={handleConfettiBurst}>
            <span className="button-text">Celebrate!</span>
            <span className="button-icon">🎉</span>
          </button>

          <div className="info-cards">
            <div className="info-card">
              <div className="card-icon">⌨️</div>
              <div className="card-content">
                <h3>Keyboard Shortcut</h3>
                <p>
                  Press <kbd>Alt</kbd> + <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>C</kbd>
                </p>
              </div>
            </div>

            <div className="info-card">
              <div className="card-icon">🎨</div>
              <div className="card-content">
                <h3>Customizable</h3>
                <p>Choose colors, particle count, and more</p>
              </div>
            </div>

            <div className="info-card">
              <div className="card-icon">✨</div>
              <div className="card-content">
                <h3>Smooth Physics</h3>
                <p>Elegant animations with realistic motion</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <button
        className="settings-toggle"
        onClick={() => setIsPanelOpen(!isPanelOpen)}
        aria-label="Toggle settings"
      >
        ⚙️
      </button>

      <ControlPanel
        isOpen={isPanelOpen}
        settings={settings}
        onSettingsChange={handleSettingsChange}
        onClose={() => setIsPanelOpen(false)}
      />
    </div>
  );
}

export default App;
