import { useEffect, useState } from "react";
import { characters } from "../Data/characters";
import { useGame } from "../State/GameContext";
import type { DialogueLine } from "../types";
import RichText, { plainLength, plainText } from "./RichText";
import { useCalm } from "./useCalm";

type Props = { lines: DialogueLine[]; onDone: () => void; doneLabel: string };

export default function Dialogue({ lines, onDone, doneLabel }: Props) {
  const { ui, say } = useGame();
  const calm = useCalm();
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(0);
  const line = lines[index];
  const value = say(line.text);
  const length = plainLength(value);
  const last = index === lines.length - 1;
  const typing = !calm && shown < length;
  const character = characters[line.speaker];

  useEffect(() => setShown(0), [value]);

  useEffect(() => {
    if (!typing) return;
    const timer = window.setTimeout(() => setShown((count) => count + 1), 22);
    return () => window.clearTimeout(timer);
  }, [typing, shown]);

  function advance() {
    if (typing) setShown(length);
    else if (last) onDone();
    else {
      setShown(0);
      setIndex(index + 1);
    }
  }

  return (
    <section className={`dialogue dialogue-${line.speaker}`}>
      {character.portrait ? (
        <img key={line.speaker} className="dialogue-portrait" src={character.portrait} alt="" />
      ) : (
        <span className="dialogue-portrait dialogue-screen" aria-hidden="true">_</span>
      )}
      <div className="dialogue-body">
        <h2>{say(character.name)}</h2>
        <p className="dialogue-text">
          <span className="sr-only" aria-live="polite">{plainText(value)}</span>
          <span aria-hidden="true">
            <RichText value={value} limit={typing ? shown : Infinity} />
          </span>
        </p>
        <div className="row">
          <button type="button" className="button button-main" onClick={advance}>
            {last && !typing ? doneLabel : ui("next")}
          </button>
          {!last && (
            <button type="button" className="button button-quiet" onClick={onDone}>
              {ui("skip")}
            </button>
          )}
          <span className="count">
            {index + 1} / {lines.length}
          </span>
        </div>
      </div>
    </section>
  );
}
