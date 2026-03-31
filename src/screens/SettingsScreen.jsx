import { useAppContext } from '../context/AppContext';
import './SettingsScreen.css';

export default function SettingsScreen() {
  const { settings, setSettings } = useAppContext();

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="settings-screen">
      <h1 className="pixel-font settings-title">SETTINGS</h1>

      <hr className="dot-divider" />

      {/* Duration Settings */}
      <div className="settings-section">
        <div className="settings-section-label text-secondary">DURATIONS</div>

        <div className="setting-card card-v2">
          <div className="setting-label">Focus</div>
          <RulerSlider 
            value={settings.focusDuration} 
            onChange={(v) => updateSetting('focusDuration', v)} 
            min={5} 
            max={60} 
            step={5}
          />
        </div>

        <div className="setting-card card-v2">
          <div className="setting-label">Break</div>
          <RulerSlider 
            value={settings.breakDuration} 
            onChange={(v) => updateSetting('breakDuration', v)} 
            min={1} 
            max={15} 
            step={1}
          />
        </div>
      </div>


      {/* Toggle Settings */}
      <div className="settings-section">
        <div className="settings-section-label text-secondary">PREFERENCES</div>

        <div className="setting-item">
          <div className="setting-label">Sound</div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.sound}
              onChange={e => updateSetting('sound', e.target.checked)}
            />
            <span className="toggle-slider" />
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-label">Notifications</div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={e => updateSetting('notifications', e.target.checked)}
            />
            <span className="toggle-slider" />
          </label>
        </div>

        <div className="setting-item">
          <div className="setting-label">Pixel Animations</div>
          <label className="toggle-switch">
            <input
              type="checkbox"
              checked={settings.animations}
              onChange={e => updateSetting('animations', e.target.checked)}
            />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* About */}
      <div className="settings-about">
        <div className="text-secondary" style={{ fontSize: '0.7rem', letterSpacing: '2px', fontWeight: 600 }}>FOCUSPIXEL v2.0</div>
        <div className="text-secondary" style={{ fontSize: '0.75rem', marginTop: '4px' }}>Brutalist focus timer with pixel art</div>
      </div>
    </div>
  );
}

function RulerSlider({ value, onChange, min, max, step }) {
  const range = Array.from({ length: Math.floor((max - min) / step) + 1 }, (_, i) => min + i * step);
  return (
    <div className="ruler-slider">
      <div className="ruler-display dot-font">{value}<span> min</span></div>
      <div className="ruler-track">
        {range.map(tick => (
          <div 
            key={tick} 
            className={`ruler-tick ${value === tick ? 'active' : ''}`}
            onClick={() => onChange(tick)}
          >
            <div className="tick-line" style={{ height: tick % (step * 2) === 0 ? '12px' : '6px' }} />
          </div>
        ))}
      </div>
    </div>
  );
}
