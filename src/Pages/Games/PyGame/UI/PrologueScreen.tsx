import { type ComponentType, type CSSProperties, lazy, Suspense, useMemo, useState } from "react";
import cabin from "../assets/cabin.webp";
import descent from "../assets/descent.webp";
import home from "../assets/home.webp";
import station from "../assets/station.webp";
import { cast } from "../Data/characters";
import { useGame } from "../State/GameContext";
import type { StageProps } from "../Story/Stage/types";
import { newsWords, prologue } from "../Story/prologue";
import RichText from "./RichText";
import TopControls from "./TopControls";
import { useCalm } from "./useCalm";

const PrologueStage = lazy<ComponentType<StageProps>>(() => import("../Story/Stage/PrologueStage").catch(() => ({ default: () => null })));
const pictures = { station, home, cabin, descent };

export default function PrologueScreen({ onDone }: { onDone: () => void }) {
  const { game, ui, say } = useGame();
  const calm = useCalm();
  const [step, setStep] = useState(0);
  const last = step === prologue.length - 1;
  const frame = prologue[step];
  const { language } = game.settings;
  const words = useMemo(
    () => ({ headline: newsWords.headline[language], ticker: newsWords.ticker[language], live: newsWords.live[language] }),
    [language],
  );
  const camera = {
    "--x": frame.view[0],
    "--y": frame.view[1],
    "--zoom": frame.view[2],
    "--phone-x": frame.phone[0],
    "--phone-y": frame.phone[1],
    "--phone-zoom": frame.phone[2],
  } as CSSProperties;

  return (
    <main className="screen prologue" style={camera}>
      <div className="backdrop" aria-hidden="true">
        <div className="backdrop-plate">
          <img src={pictures[frame.place]} alt="" />
          <Suspense fallback={null}>
            <PrologueStage place={frame.place} mood={frame.mood} words={words} calm={calm} />
          </Suspense>
          {cast.map((person) => (
            <span key={person.id} className={`pin pin-${person.id} ${last ? "pin-on" : ""}`}>
              <img src={person.portrait} alt="" />
              <b>{say(person.name)}</b>
              <span>{say(person.place)}</span>
            </span>
          ))}
        </div>
      </div>
      <header className="corner-bar">
        <button type="button" className="button button-quiet" onClick={onDone}>
          {ui("skip")}
        </button>
        <TopControls />
      </header>
      <section className="prologue-text">
        <div key={step} className="prologue-page" aria-live="polite">
          <h1>{say(frame.title)}</h1>
          <p>
            <RichText value={say(frame.text)} />
          </p>
        </div>
        <div className="row">
          {step > 0 && (
            <button type="button" className="button button-quiet" onClick={() => setStep(step - 1)}>
              {ui("previous")}
            </button>
          )}
          <button type="button" className="button button-main" onClick={() => (last ? onDone() : setStep(step + 1))}>
            {last ? ui("startDive") : frame.action ? say(frame.action) : ui("next")}
          </button>
          <span className="steps" role="img" aria-label={`${step + 1} / ${prologue.length}`}>
            {prologue.map((item, index) => (
              <i key={item.title.en} className={index <= step ? "on" : ""} />
            ))}
          </span>
        </div>
      </section>
    </main>
  );
}
