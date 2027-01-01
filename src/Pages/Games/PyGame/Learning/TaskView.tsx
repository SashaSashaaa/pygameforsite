import type { FormEvent } from "react";
import { useState } from "react";
import { useGame } from "../State/GameContext";
import type { ChoiceTask, CodeTask, FillTask, Task } from "../types";
import RichText from "../UI/RichText";
import { checkOutput } from "./checkOutput";
import CodeConsole from "./CodeConsole";
import CodeView from "./CodeView";

type Props<T> = { task: T; onSolved: () => void };

function Choice({ task, onSolved }: Props<ChoiceTask>) {
  const { say } = useGame();
  const [picked, setPicked] = useState<number | null>(null);
  const solved = picked !== null && Boolean(task.options[picked].correct);

  return (
    <>
      <pre className="code-block">
        <CodeView code={say(task.code)} />
      </pre>
      <ul className="options">
        {task.options.map((option, index) => (
          <li key={option.text.en}>
            <button
              type="button"
              className={picked === index ? (option.correct ? "option option-right" : "option option-wrong") : "option"}
              aria-pressed={picked === index}
              disabled={solved && picked !== index}
              onClick={() => {
                setPicked(index);
                if (option.correct) onSolved();
              }}
            >
              {say(option.text)}
            </button>
          </li>
        ))}
      </ul>
      <p className="feedback" role="status">
        {picked !== null && !solved && say(task.options[picked].reply)}
      </p>
    </>
  );
}

function Fill({ task, onSolved }: Props<FillTask>) {
  const { ui, say } = useGame();
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<"fillWrong" | "fillCase" | null>(null);
  const [solved, setSolved] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    const answer = value.trim();
    if (answer === task.answer) {
      setSolved(true);
      setMessage(null);
      onSolved();
    } else setMessage(answer.toLowerCase() === task.answer ? "fillCase" : "fillWrong");
  }

  return (
    <form onSubmit={submit}>
      <div className="code-block code-fill">
        <CodeView code={task.before} />
        <input
          aria-label={ui("fillLabel")}
          value={value}
          size={task.answer.length + 1}
          readOnly={solved}
          onChange={(event) => {
            setValue(event.target.value);
            setMessage(null);
          }}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          spellCheck={false}
        />
        <CodeView code={say(task.after)} />
      </div>
      <p className="feedback" role="status">
        {message && ui(message)}
      </p>
      {!solved && (
        <button type="submit" className="button button-main" disabled={!value.trim()}>
          {ui("check")}
        </button>
      )}
    </form>
  );
}

function Code({ task, onSolved }: Props<CodeTask>) {
  const { ui, say } = useGame();
  const [message, setMessage] = useState<ReturnType<typeof checkOutput>["message"]>();
  const expected = task.expected && say(task.expected);

  return (
    <CodeConsole
      starter={say(task.starter)}
      onEdit={() => setMessage(undefined)}
      onResult={(result) => {
        if (result.error || result.timedOut) return;
        const verdict = checkOutput(result.output, expected);
        setMessage(verdict.message);
        if (verdict.correct) onSolved();
      }}
    >
      <p className="feedback" role="status">
        {message && ui(message)}
        {message === "wrongOutput" && <code>{expected}</code>}
      </p>
    </CodeConsole>
  );
}

export default function TaskView({ task, onSolved }: Props<Task>) {
  const { say } = useGame();
  return (
    <>
      <p className="task-prompt">
        <RichText value={say(task.prompt)} />
      </p>
      {task.kind === "choice" && <Choice task={task} onSolved={onSolved} />}
      {task.kind === "fill" && <Fill task={task} onSolved={onSolved} />}
      {task.kind === "code" && <Code task={task} onSolved={onSolved} />}
    </>
  );
}
