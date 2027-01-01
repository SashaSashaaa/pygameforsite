import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import airlock from "../assets/airlock.webp";
import { accessCode, isAccessCode } from "../State/accessCode";
import { useGame } from "../State/GameContext";
import { grantAccess } from "../State/savedGame";
import Backdrop from "./Backdrop";
import LanguageSwitch from "./LanguageSwitch";

export default function AccessScreen({ onEnter }: { onEnter: () => void }) {
  const { ui } = useGame();
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const [example, setExample] = useState(() => accessCode());

  useEffect(() => {
    const timer = window.setInterval(() => setExample(accessCode()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!isAccessCode(code)) {
      setWrong(true);
      return;
    }
    grantAccess();
    onEnter();
  }

  return (
    <main className="screen access">
      <Backdrop image={airlock} />
      <header className="corner-bar">
        <Link to="/">{ui("leaveGame")}</Link>
        <LanguageSwitch />
      </header>
      <form className="access-form" onSubmit={submit}>
        <h1>{ui("gameTitle")}</h1>
        <p id="access-prompt" className="access-prompt">
          {ui("accessPrompt")}
          <b>→ {example}</b>
        </p>
        <input
          aria-label={ui("accessLabel")}
          aria-describedby="access-prompt access-message"
          aria-invalid={wrong}
          value={code}
          onChange={(event) => {
            setCode(event.target.value.replace(/\D/g, "").slice(0, 8));
            setWrong(false);
          }}
          inputMode="numeric"
          autoComplete="off"
          placeholder="········"
          autoFocus
        />
        <p id="access-message" className="form-message" role="status">
          {wrong && ui("accessWrong")}
        </p>
        <button className="button button-main" type="submit" disabled={code.length !== 8}>
          {ui("accessEnter")}
        </button>
      </form>
    </main>
  );
}
