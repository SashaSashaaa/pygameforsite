import { useEffect, useRef, useState } from "react";
import { useGame } from "../State/GameContext";
import type { Exercise, Localized, Task } from "../types";
import RichText from "../UI/RichText";
import CodeView from "./CodeView";
import TaskView from "./TaskView";

function solutionOf(task: Task, say: (value: Localized) => string) {
  if (task.kind === "code") return say(task.solution);
  if (task.kind === "fill") return `${task.before}${task.answer}${say(task.after)}`;
  if (task.kind === "order") return task.items.map((item) => say(item.code)).join("\n");
  const right = task.options.find((option) => option.correct);
  return right ? say(right.text) : "";
}

type Props = { exercise: Exercise; nextLabel: string; onSolved: () => void; onNext: () => void };

export default function ExerciseView({ exercise, nextLabel, onSolved, onNext }: Props) {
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
                {ui("enableHints")}
              </button>
            )}
            {game.settings.hints && hintCount < exercise.hints.length && (
              <button type="button" className="button button-quiet" onClick={() => setHintCount(hintCount + 1)}>
                {ui("showHint")}
              </button>
            )}
            {game.settings.hints && hintCount === exercise.hints.length && !solutionShown && (
              <button type="button" className="button button-quiet" onClick={() => setSolutionShown(true)}>
                {ui("showSolution")}
              </button>
            )}
          </div>
        )}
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
          <TaskView key={`${similar}-${language}`} task={task} onSolved={solve} />
        )}
        {solved && (
          <div className="solved" role="status">
            <p>
              <b>{ui("correct")}</b> <RichText value={say(task.explanation)} />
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
