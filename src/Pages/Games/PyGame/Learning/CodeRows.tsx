import { useGame } from "../State/GameContext";
import CodeView from "./CodeView";
import type { WalkStep } from "./slowWalk";

export default function CodeRows({ code, at }: { code: string; at: WalkStep | null }) {
  const { ui } = useGame();
  return code.split("\n").map((row, index) => {
    const here = at?.line === index;
    return (
      <span key={index} className={here ? `code-row ${at.skipped ? "code-skip" : "code-now"}` : "code-row"} data-note={here && at.skipped ? ui("skippedLine") : undefined}>
        <CodeView code={row || "\u200b"} />
      </span>
    );
  });
}
