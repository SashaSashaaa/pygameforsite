import { useState } from "react";
import { useGame } from "../../State/GameContext";
import type { CodeTask } from "../../types";
import { playSound } from "../../UI/sound";
import { checkOutput, meetsNeed } from "../checkOutput";
import CodeConsole from "../CodeConsole";

type Props = { task: CodeTask; onSolved: () => void };

const needMessage = { comment: "needsComment", newline: "needsNewline", variable: "needsVariable" } as const;

export default function Code({ task, onSolved }: Props) {
  const { ui, say } = useGame();
  const [message, setMessage] = useState<ReturnType<typeof checkOutput>["message"]>();
  const expected = task.expected && say(task.expected);

  return (
    <CodeConsole
      starter={say(task.starter)}
      onEdit={() => setMessage(undefined)}
      onResult={(result, code) => {
        if (result.error || result.timedOut) {
          playSound("wrong");
          return;
        }
        const verdict = checkOutput(result.output, expected);
        const missing = verdict.correct && task.needs && !meetsNeed(code, task.needs) ? task.needs : undefined;
        setMessage(missing ? needMessage[missing] : verdict.message);
        if (verdict.correct && !missing) onSolved();
        else playSound("wrong");
      }}
    >
      <p className="feedback" role="status">
        {message && ui(message)}
        {message === "wrongOutput" && <code className="expected">{expected}</code>}
      </p>
    </CodeConsole>
  );
}
