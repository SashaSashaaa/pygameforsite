import type { FormEvent } from "react";
import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { FillTask } from "../../types";
import RichText from "../../UI/RichText";
import { playSound } from "../../UI/sound";
import CodeView from "../CodeView";

type Props = { task: FillTask; onSolved: () => void };

export default function Fill({ task, onSolved }: Props) {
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
    } else {
      setMessage(answer.toLowerCase() === task.answer ? "fillCase" : "fillWrong");
      playSound("wrong");
    }
  }

  return (
    <form onSubmit={submit}>
      <div className="code-block code-fill">
        <CodeView code={say(task.before)} />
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
        {message === "fillWrong" && task.wrong ? <RichText value={say(task.wrong)} /> : message && ui(message)}
      </p>
      {!solved && (
        <button type="submit" className="button button-main" disabled={!value.trim()}>
          {ui("check")}
        </button>
      )}
    </form>
  );
}
