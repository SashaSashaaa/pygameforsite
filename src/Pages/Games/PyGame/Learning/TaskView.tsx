import { useGame } from "../State/GameContext";
import type { Task } from "../types";
import RichText from "../UI/RichText";
import Bug from "./Tasks/Bug";
import Build from "./Tasks/Build";
import Choice from "./Tasks/Choice";
import Code from "./Tasks/Code";
import Fill from "./Tasks/Fill";
import Match from "./Tasks/Match";
import Mount from "./Tasks/Mount";
import Order from "./Tasks/Order";
import Repair from "./Tasks/Repair";

const icons = { choice: "🔎", fill: "✏️", code: "⌨️", order: "↕️", build: "🧩", match: "🔗", bug: "🐞", mount: "🧩", repair: "🔧" } as const;
const names = {
  choice: "kindChoice",
  fill: "kindFill",
  code: "kindCode",
  order: "kindOrder",
  build: "kindBuild",
  match: "kindMatch",
  bug: "kindBug",
  mount: "kindMount",
  repair: "kindRepair",
} as const;

export default function TaskView({ task, onSolved }: { task: Task; onSolved: () => void }) {
  const { ui, say } = useGame();
  return (
    <>
      <p className="task-kind">
        <span aria-hidden="true">{icons[task.kind]}</span> {ui(names[task.kind])}
      </p>
      <p className="task-prompt">
        <RichText value={say(task.prompt)} />
      </p>
      {task.kind === "choice" && <Choice task={task} onSolved={onSolved} />}
      {task.kind === "fill" && <Fill task={task} onSolved={onSolved} />}
      {task.kind === "order" && <Order task={task} onSolved={onSolved} />}
      {task.kind === "code" && <Code task={task} onSolved={onSolved} />}
      {task.kind === "build" && <Build task={task} onSolved={onSolved} />}
      {task.kind === "match" && <Match task={task} onSolved={onSolved} />}
      {task.kind === "bug" && <Bug task={task} onSolved={onSolved} />}
      {task.kind === "mount" && <Mount task={task} onSolved={onSolved} />}
      {task.kind === "repair" && <Repair task={task} onSolved={onSolved} />}
    </>
  );
}
