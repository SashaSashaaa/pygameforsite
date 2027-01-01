import { useGame } from "../State/GameContext";
import LanguageSwitch from "./LanguageSwitch";

export default function TopControls() {
  const { game, ui, changeSettings } = useGame();
  const { music } = game.settings;

  return (
    <div className="top-controls">
      <button
        type="button"
        className="music-button"
        aria-label={ui("music")}
        aria-pressed={music}
        title={ui(music ? "musicOff" : "musicOn")}
        onClick={() => changeSettings({ music: !music })}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V6l10-2v12" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="16.5" cy="16" r="2.5" />
          {!music && <path d="M3 3l18 18" />}
        </svg>
      </button>
      <LanguageSwitch />
    </div>
  );
}
