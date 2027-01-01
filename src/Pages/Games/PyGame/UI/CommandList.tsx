import CodeView from "../Learning/CodeView";
import { useGame } from "../State/GameContext";
import type { LevelMeta } from "../types";
import RichText from "./RichText";

export default function CommandList({ levels }: { levels: LevelMeta[] }) {
  const { say } = useGame();
  return (
    <dl className="commands">
      {levels.flatMap((level) =>
        level.summary.commands.map((command) => (
          <div key={command.code.en}>
            <dt>
              <CodeView code={say(command.code)} />
            </dt>
            <dd>
              <RichText value={say(command.meaning)} />
            </dd>
          </div>
        )),
      )}
    </dl>
  );
}
