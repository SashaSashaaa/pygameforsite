import { useGame } from "../State/GameContext";

export default function LanguageSwitch() {
  const { game, ui, changeSettings } = useGame();
  return (
    <div className="language-switch" role="group" aria-label={ui("language")}>
      {(["ua", "en"] as const).map((language) => (
        <button
          key={language}
          type="button"
          lang={language === "ua" ? "uk" : "en"}
          aria-pressed={game.settings.language === language}
          onClick={() => changeSettings({ language })}
        >
          {language === "ua" ? "Укр" : "Eng"}
        </button>
      ))}
    </div>
  );
}
