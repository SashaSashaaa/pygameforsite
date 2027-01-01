import { useState } from "react";
import { useGame } from "../State/GameContext";
import PageFrame from "./PageFrame";

export default function SettingsScreen({ onBack }: { onBack: () => void }) {
  const { game, ui, changeSettings, resetProgress } = useGame();
  const [asking, setAsking] = useState(false);

  return (
    <PageFrame title={ui("settings")} className="settings" onBack={onBack}>
      <label className="setting">
        <input
          type="checkbox"
          checked={game.settings.hints}
          onChange={(event) => changeSettings({ hints: event.target.checked })}
        />
        <span>
          <b>{ui("hintsSetting")}</b>
          {ui("hintsAbout")}
        </span>
      </label>
      <label className="setting">
        <input
          type="checkbox"
          checked={game.settings.calm}
          onChange={(event) => changeSettings({ calm: event.target.checked })}
        />
        <span>
          <b>{ui("calmSetting")}</b>
          {ui("calmAbout")}
        </span>
      </label>
      <label className="setting">
        <input
          type="checkbox"
          checked={game.settings.music}
          onChange={(event) => changeSettings({ music: event.target.checked })}
        />
        <span>
          <b>{ui("music")}</b>
          {ui("musicAbout")}
        </span>
      </label>
      <label className="setting">
        <input
          type="checkbox"
          checked={game.settings.sounds}
          onChange={(event) => changeSettings({ sounds: event.target.checked })}
        />
        <span>
          <b>{ui("soundsSetting")}</b>
          {ui("soundsAbout")}
        </span>
      </label>
      <label className="setting setting-volume">
        <b>{ui("volume")}</b>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={game.settings.volume}
          onChange={(event) => changeSettings({ volume: Number(event.target.value) })}
        />
      </label>
      <div className="setting-reset">
        {asking ? (
          <>
            <p role="alert">{ui("resetAsk")}</p>
            <div className="row">
              <button
                type="button"
                className="button button-danger"
                onClick={() => {
                  resetProgress();
                  setAsking(false);
                }}
              >
                {ui("resetYes")}
              </button>
              <button type="button" className="button button-quiet" onClick={() => setAsking(false)}>
                {ui("cancel")}
              </button>
            </div>
          </>
        ) : (
          <button type="button" className="button button-quiet" onClick={() => setAsking(true)}>
            {ui("reset")}
          </button>
        )}
      </div>
    </PageFrame>
  );
}
