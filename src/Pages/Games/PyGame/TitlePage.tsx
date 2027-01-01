import "@fontsource-variable/commissioner";
import "@fontsource-variable/oswald";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import "./Styles/base.css";
import "./Styles/motion.css";
import "./Styles/title.css";
import station from "./assets/station.webp";
import { GameProvider, useGame } from "./State/GameContext";
import LanguageSwitch from "./UI/LanguageSwitch";
import { useCalm } from "./UI/useCalm";

const LEAVE_TIME = 640;

function Title() {
  const { ui } = useGame();
  const calm = useCalm();
  const navigate = useNavigate();
  const shade = useRef<HTMLDivElement>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (calm) return;
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const goal = { x: 0.72, y: 0.4 };
    const place = { x: 0.4, y: 0.55 };
    let touched = false;
    let frame = 0;

    const look = (event: PointerEvent) => {
      touched = true;
      goal.x = event.clientX / window.innerWidth;
      goal.y = event.clientY / window.innerHeight;
    };
    const draw = (time: number) => {
      if (!mouse || !touched) {
        goal.x = 0.68 + Math.sin(time / 2600) * 0.24;
        goal.y = 0.4 + Math.sin(time / 1900) * 0.2;
      }
      place.x += (goal.x - place.x) * 0.07;
      place.y += (goal.y - place.y) * 0.07;
      if (shade.current) {
        const x = (place.x - 0.5) * window.innerWidth;
        const y = (place.y - 0.5) * window.innerHeight;
        shade.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      frame = requestAnimationFrame(draw);
    };

    if (mouse) window.addEventListener("pointermove", look);
    frame = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener("pointermove", look);
      cancelAnimationFrame(frame);
    };
  }, [calm]);

  function enter(event: MouseEvent) {
    if (calm || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => navigate("/py-game"), LEAVE_TIME);
  }

  return (
    <main className={`py-game title${calm ? " calm" : ""}${leaving ? " title-leaving" : ""}`}>
      <div className="title-scene" aria-hidden="true">
        <div className="title-plate">
          <img src={station} alt="" />
        </div>
        <div ref={shade} className="title-shade" />
        <div className="title-voice">
          <i />
          <i />
          <i />
        </div>
        <div className="rays">
          <i />
          <i />
          <i />
        </div>
      </div>
      <header className="title-bar">
        <LanguageSwitch />
      </header>
      <section className="title-text">
        <h1>{ui("gameTitle")}</h1>
        <p>{ui("titleLead")}</p>
        <Link to="/py-game" className="button button-main" onClick={enter}>
          {ui("titleEnter")}
        </Link>
      </section>
    </main>
  );
}

export default function TitlePage() {
  return (
    <GameProvider>
      <Title />
    </GameProvider>
  );
}
