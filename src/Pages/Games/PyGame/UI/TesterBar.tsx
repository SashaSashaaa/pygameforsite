import { use } from "react";
import { levels, loadLevel } from "../Levels";
import { useGame } from "../State/GameContext";

type Target = { level: number; step: number };
type Props = { current: Target | null; testing: boolean; onJump: (target: Target) => void; onStop: () => void };

export default function TesterBar({ current, testing, onJump, onStop }: Props) {
  const { ui, say } = useGame();
  const level = current?.level ?? levels[0].id;
  const content = use(loadLevel(level));
  const steps = [
    ...content.steps.map((step) => {
      if (step.kind === "lesson") return `${ui("testLesson")}: ${say(step.part.title)}`;
      if (step.kind === "exercise") return `${ui("exercise")}: ${say(step.exercise.title)}`;
      if (step.kind === "travel") return ui("testTravel");
      return ui(step.kind === "talk" ? "testScene" : "explore");
    }),
    ui("testSummary"),
  ];
  const index = current ? current.step : -1;
  const openLevel = (id: number) => onJump({ level: id, step: 0 });
  const openStep = (step: number) => onJump({ level, step });
  const levelIndex = levels.findIndex((item) => item.id === level);

  return (
    <div className="tester" role="group" aria-label={ui("tester")}>
      <b>{ui("tester")}</b>
      <span>
        <button type="button" aria-label={ui("testPreviousLevel")} disabled={levelIndex <= 0} onClick={() => openLevel(levels[levelIndex - 1].id)}>
          ◀
        </button>
        <select aria-label={ui("level")} value={current ? level : ""} onChange={(event) => openLevel(Number(event.target.value))}>
          {!current && <option value="">{ui("testChoose")}</option>}
          {levels.map((item) => (
            <option key={item.id} value={item.id}>
              {ui("level")} {item.id}. {say(item.title)}
            </option>
          ))}
        </select>
        <button type="button" aria-label={ui("testNextLevel")} disabled={levelIndex >= levels.length - 1} onClick={() => openLevel(levels[levelIndex + 1].id)}>
          ▶
        </button>
      </span>
      {current && (
        <span>
          <button type="button" aria-label={ui("testPreviousStep")} disabled={index <= 0} onClick={() => openStep(index - 1)}>
            ◀
          </button>
          <select aria-label={ui("testStep")} value={index} onChange={(event) => openStep(Number(event.target.value))}>
            {steps.map((name, itemIndex) => (
              <option key={itemIndex} value={itemIndex}>
                {itemIndex + 1}. {name}
              </option>
            ))}
          </select>
          <button type="button" aria-label={ui("testNextStep")} disabled={index >= steps.length - 1} onClick={() => openStep(index + 1)}>
            ▶
          </button>
        </span>
      )}
      {testing && (
        <>
          <em>{ui("testNotSaved")}</em>
          <button type="button" onClick={onStop}>
            {ui("testStop")}
          </button>
        </>
      )}
    </div>
  );
}
