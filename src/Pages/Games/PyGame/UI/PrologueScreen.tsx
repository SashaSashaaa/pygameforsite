import { useState } from "react";
import descent from "../assets/descent.webp";
import { useGame } from "../State/GameContext";
import { prologue } from "../Story/prologue";
import Backdrop from "./Backdrop";
import LanguageSwitch from "./LanguageSwitch";

export default function PrologueScreen({ onDone }: { onDone: () => void }) {
  const { ui, say } = useGame();
  const [step, setStep] = useState(0);
  const last = step === prologue.length - 1;

  return (
    <main className={`screen prologue prologue-${step}`}>
      <Backdrop image={descent} drift />
      <header className="corner-bar">
        <button type="button" className="button button-quiet" onClick={onDone}>
          {ui("skip")}
        </button>
        <LanguageSwitch />
      </header>
      <section className="prologue-text">
        <p key={step} aria-live="polite">{say(prologue[step])}</p>
        <div className="row">
          <button type="button" className="button button-main" onClick={() => (last ? onDone() : setStep(step + 1))}>
            {last ? ui("startDive") : ui("next")}
          </button>
          <span className="steps" aria-label={`${step + 1} / ${prologue.length}`}>
            {prologue.map((_, index) => (
              <i key={index} className={index <= step ? "on" : ""} />
            ))}
          </span>
        </div>
      </section>
    </main>
  );
}
