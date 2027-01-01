import type { FormEvent } from "react";
import { useLayoutEffect, useRef, useState } from "react";
import { useGame } from "../State/GameContext";
import type { ChoiceTask, CodeTask, FillTask, OrderTask, Task } from "../types";
import RichText from "../UI/RichText";
import { useCalm } from "../UI/useCalm";
import { checkOutput, meetsNeed } from "./checkOutput";
import CodeConsole from "./CodeConsole";
import CodeView from "./CodeView";

type Props<T> = { task: T; onSolved: () => void };

const needMessage = { comment: "needsComment", newline: "needsNewline" } as const;

function Choice({ task, onSolved }: Props<ChoiceTask>) {
  const { say } = useGame();
  const [picked, setPicked] = useState<number | null>(null);
  const solved = picked !== null && Boolean(task.options[picked].correct);

  return (
    <>
      {task.code && (
        <pre className="code-block">
          <CodeView code={say(task.code)} />
        </pre>
      )}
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
      onResult={(result, code) => {
        if (result.error || result.timedOut) return;
        const verdict = checkOutput(result.output, expected);
        const missing = verdict.correct && task.needs && !meetsNeed(code, task.needs) ? task.needs : undefined;
        setMessage(missing ? needMessage[missing] : verdict.message);
        if (verdict.correct && !missing) onSolved();
      }}
    >
      <p className="feedback" role="status">
        {message && ui(message)}
        {message === "wrongOutput" && <code className="expected">{expected}</code>}
      </p>
    </CodeConsole>
  );
}

function Order({ task, onSolved }: Props<OrderTask>) {
  const { ui, say } = useGame();
  const calm = useCalm();
  const [order, setOrder] = useState(task.start);
  const [wrong, setWrong] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const rows = useRef(new Map<number, HTMLLIElement>());
  const tops = useRef(new Map<number, number>());

  useLayoutEffect(() => {
    rows.current.forEach((row, item) => {
      const top = row.offsetTop;
      const before = tops.current.get(item);
      if (!calm && before !== undefined && before !== top) {
        row.animate([{ transform: `translateY(${before - top}px)` }, { transform: "none" }], {
          duration: 260,
          easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        });
      }
      tops.current.set(item, top);
    });
  }, [order, calm]);

  function move(from: number, to: number) {
    const next = [...order];
    [next[from], next[to]] = [next[to], next[from]];
    setOrder(next);
    setWrong(null);
  }

  function check() {
    const mistake = order.find((item, index) => item !== index);
    if (mistake === undefined) {
      setSolved(true);
      onSolved();
    } else setWrong(mistake);
  }

  return (
    <>
      <ol className={solved ? "order order-solved" : "order"} aria-label={ui("orderLabel")}>
        {order.map((item, index) => (
          <li
            key={item}
            ref={(row) => {
              if (row) rows.current.set(item, row);
              else rows.current.delete(item);
            }}
            className={wrong === item ? "order-wrong" : ""}
            style={{ animationDelay: `${index * 160}ms` }}
          >
            <b>{index + 1}</b>
            <pre>
              <CodeView code={say(task.items[item].code)} />
            </pre>
            {!solved && (
              <span>
                <button type="button" disabled={index === 0} aria-label={`${ui("moveUp")}: ${say(task.items[item].code)}`} onClick={() => move(index, index - 1)}>
                  ▲
                </button>
                <button type="button" disabled={index === order.length - 1} aria-label={`${ui("moveDown")}: ${say(task.items[item].code)}`} onClick={() => move(index, index + 1)}>
                  ▼
                </button>
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className="feedback" role="status">
        {wrong !== null && say(task.items[wrong].early)}
      </p>
      {!solved && (
        <button type="button" className="button button-main" onClick={check}>
          {ui("check")}
        </button>
      )}
    </>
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
      {task.kind === "order" && <Order task={task} onSolved={onSolved} />}
      {task.kind === "code" && <Code task={task} onSolved={onSolved} />}
    </>
  );
}
