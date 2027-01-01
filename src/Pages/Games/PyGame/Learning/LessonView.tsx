import type { ComponentType } from "react";
import { useEffect, useRef } from "react";
import { useGame } from "../State/GameContext";
import type { DeviceState, LessonPart } from "../types";
import RichText from "../UI/RichText";
import CodeConsole from "./CodeConsole";
import DeviceFrame from "./DeviceFrame";

type Props = { part: LessonPart; Device?: ComponentType<DeviceState>; toPractice: boolean; onBack?: () => void; onNext: () => void };

export default function LessonView({ part, Device, toPractice, onBack, onNext }: Props) {
  const { game, ui, say } = useGame();
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => heading.current?.focus(), []);

  return (
    <div className="workspace level-panel">
      <section className="workspace-text">
        <h1 ref={heading} tabIndex={-1}>
          {say(part.title)}
        </h1>
        {part.body.map((paragraph) => (
          <p key={paragraph.en}>
            <RichText value={say(paragraph)} />
          </p>
        ))}
        {part.anatomy && (
          <dl className="anatomy">
            {part.anatomy.map((piece) => (
              <div key={piece.code.en}>
                <dt>{say(piece.code)}</dt>
                <dd>{say(piece.meaning)}</dd>
              </div>
            ))}
          </dl>
        )}
        {part.note && (
          <p className="lesson-note">
            <RichText value={say(part.note)} />
          </p>
        )}
      </section>
      <section className="workspace-work">
        <DeviceFrame key={game.settings.language} Device={Device}>
          <CodeConsole starter={say(part.code)} />
        </DeviceFrame>
        <div className="row workspace-next">
          {onBack && (
            <button type="button" className="button button-quiet" onClick={onBack}>
              {ui("previous")}
            </button>
          )}
          <button type="button" className="button button-next" onClick={onNext}>
            {toPractice ? ui("toPractice") : ui("next")}
          </button>
        </div>
      </section>
    </div>
  );
}
