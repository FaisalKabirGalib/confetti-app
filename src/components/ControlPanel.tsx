import { ColorPaletteName, getPaletteNames, getPalette } from '../utils/colors';
import './ControlPanel.css';

export interface ControlPanelSettings {
  colorPalette: ColorPaletteName;
  particleCount: number;
  spread: number;
  speed: number;
  gravity: number;
}

export interface ControlPanelProps {
  isOpen: boolean;
  settings: ControlPanelSettings;
  onSettingsChange: (settings: Partial<ControlPanelSettings>) => void;
  onClose: () => void;
}

export function ControlPanel({
  isOpen,
  settings,
  onSettingsChange,
  onClose,
}: ControlPanelProps) {
  const paletteNames = getPaletteNames();

  return (
    <div className={`control-panel ${isOpen ? 'open' : ''}`}>
      <div className="control-panel-header">
        <h2>Customize Confetti</h2>
        <button className="close-button" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>

      <div className="control-panel-content">
        {/* Color Palette Selector */}
        <div className="control-group">
          <label htmlFor="color-palette">Color Palette</label>
          <div className="palette-grid">
            {paletteNames.map((paletteName) => {
              const palette = getPalette(paletteName);
              return (
                <button
                  key={paletteName}
                  className={`palette-option ${
                    settings.colorPalette === paletteName ? 'active' : ''
                  }`}
                  onClick={() => onSettingsChange({ colorPalette: paletteName })}
                  title={palette.description}
                >
                  <div className="palette-colors">
                    {palette.colors.slice(0, 4).map((color, idx) => (
                      <div
                        key={idx}
                        className="palette-color"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <span className="palette-name">{palette.displayName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Particle Count Slider */}
        <div className="control-group">
          <label htmlFor="particle-count">
            Particle Count: <span className="value">{settings.particleCount}</span>
          </label>
          <input
            id="particle-count"
            type="range"
            min="50"
            max="500"
            step="10"
            value={settings.particleCount}
            onChange={(e) =>
              onSettingsChange({ particleCount: parseInt(e.target.value) })
            }
          />
        </div>

        {/* Spread Slider */}
        <div className="control-group">
          <label htmlFor="spread">
            Spread: <span className="value">{settings.spread.toFixed(1)}</span>
          </label>
          <input
            id="spread"
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={settings.spread}
            onChange={(e) =>
              onSettingsChange({ spread: parseFloat(e.target.value) })
            }
          />
        </div>

        {/* Speed Slider */}
        <div className="control-group">
          <label htmlFor="speed">
            Speed: <span className="value">{settings.speed.toFixed(1)}</span>
          </label>
          <input
            id="speed"
            type="range"
            min="0.3"
            max="2"
            step="0.1"
            value={settings.speed}
            onChange={(e) =>
              onSettingsChange({ speed: parseFloat(e.target.value) })
            }
          />
        </div>

        {/* Gravity Slider */}
        <div className="control-group">
          <label htmlFor="gravity">
            Gravity: <span className="value">{settings.gravity.toFixed(1)}</span>
          </label>
          <input
            id="gravity"
            type="range"
            min="0.1"
            max="1"
            step="0.05"
            value={settings.gravity}
            onChange={(e) =>
              onSettingsChange({ gravity: parseFloat(e.target.value) })
            }
          />
        </div>

        {/* Keyboard Shortcut Info */}
        <div className="shortcut-info">
          <div className="shortcut-label">Global Shortcut:</div>
          <kbd className="shortcut-key">Alt</kbd>
          <span>+</span>
          <kbd className="shortcut-key">Ctrl</kbd>
          <span>+</span>
          <kbd className="shortcut-key">Shift</kbd>
          <span>+</span>
          <kbd className="shortcut-key">C</kbd>
        </div>
      </div>
    </div>
  );
}
