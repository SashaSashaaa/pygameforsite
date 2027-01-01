import { useEffect, useRef, useState } from "react";
import { useGame } from "../State/GameContext";
import type { ComponentType } from "react";
import type { DeviceState, Exercise, LevelMeta, Localized, Task } from "../types";
import CommandList from "../UI/CommandList";
import RichText from "../UI/RichText";
import { playSound } from "../UI/sound";
import CodeView from "./CodeView";
import DeviceFrame from "./DeviceFrame";
import TaskView from "./TaskView";

function solutionOf(task: Task, say: (value: Localized) => string) {
  if (task.kind === "code") return say(task.solution);
  if (task.kind === "fill") return `${say(task.before)}${task.answer}${say(task.after)}`;
  if (task.kind === "order") return task.items.map((item) => say(item.code)).join("\n");
  if (task.kind === "repair") return say(task.fixed);
  if (task.kind === "build" || task.kind === "mount") return task.pieces.map(say).join("");
  if (task.kind === "match") return task.pairs.map((pair) => `${say(pair.left)}  →  ${say(pair.right)}`).join("\n");
  if (task.kind === "bug") return say(task.lines[task.wrong].code);
  const right = task.options.find((option) => option.correct);
  return right ? say(right.text) : "";
}

type Props = { exercise: Exercise; Device?: ComponentType<DeviceState>; guide: LevelMeta[]; nextLabel: string; onSolved: () => void; onNext: () => void };

export default function ExerciseView({ exercise, Device, guide, nextLabel, onSolved, onNext }: Props) {
  const { game, ui, say, changeSettings } = useGame();
  const [hintCount, setHintCount] = useState(0);
  const [solutionShown, setSolutionShown] = useState(false);
  const [similar, setSimilar] = useState(false);
  const [solved, setSolved] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const task = similar ? exercise.similar : exercise.task;
  const language = game.settings.language;

  useEffect(() => heading.current?.focus(), [similar]);

  function solve() {
    setSolved(true);
    playSound("right");
    onSolved();
  }

  return (
    <div className="workspace level-panel">
      <section className="workspace-text">
        <h1 ref={heading} tabIndex={-1}>
          {similar ? ui("similar") : say(exercise.title)}
        </h1>
        {!solved && !similar && (
          <div className="hints">
            {hintCount > 0 && (
              <ol>
                {exercise.hints.slice(0, hintCount).map((hint) => (
                  <li key={hint.en}>
                    <RichText value={say(hint)} />
                  </li>
                ))}
              </ol>
            )}
            {!game.settings.hints && (
              <button type="button" className="button button-quiet" onClick={() => changeSettings({ hints: true })}>
                💡 {ui("enableHints")}
              </button>
            )}
            {game.settings.hints && hintCount < exercise.hints.length && (
              <button type="button" className="button button-quiet" onClick={() => setHintCount(hintCount + 1)}>
                💡 {ui("showHint")}
              </button>
            )}
            {game.settings.hints && hintCount === exercise.hints.length && !solutionShown && (
              <button type="button" className="button button-quiet" onClick={() => setSolutionShown(true)}>
                {ui("showSolution")}
              </button>
            )}
          </div>
        )}
        <details className="guide">
          <summary>📖 {ui("guide")}</summary>
          <CommandList levels={guide} />
        </details>
        {solutionShown && (
          <div className="solution">
            <h2>{ui("solution")}</h2>
            <pre className="code-block">
              <CodeView code={solutionOf(exercise.task, say)} />
            </pre>
            <p>
              <RichText value={say(exercise.task.explanation)} />
            </p>
            {!similar && (
              <button type="button" className="button button-main" onClick={() => setSimilar(true)}>
                {ui("trySimilar")}
              </button>
            )}
          </div>
        )}
      </section>
      <section className="workspace-work">
        {(!solutionShown || similar) && (
          <DeviceFrame key={`${similar}-${language}`} Device={Device} asleep={task.kind === "mount"}>
            <TaskView task={task} onSolved={solve} />
          </DeviceFrame>
        )}
        {solved && (
          <div className="solved" role="status">
            <p>
              <b>✅ {ui("correct")}</b> <RichText value={say(task.explanation)} />
            </p>
            <button type="button" className="button button-main" onClick={onNext}>
              {nextLabel}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
