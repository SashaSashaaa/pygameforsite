import { use } from "react";
import { levels, loadLevel } from "../Levels";
import { useGame } from "../State/GameContext";
import type { LevelPosition, LevelStage } from "../types";

type Target = { level: number; position: LevelPosition };
type Props = { current: Target | null; testing: boolean; onJump: (target: Target) => void; onStop: () => void };

const stageName = { scene: "testScene", brief: "testBrief", result: "testResult", summary: "testSummary" } as const;

export default function TesterBar({ current, testing, onJump, onStop }: Props) {
  const { ui, say } = useGame();
  const level = current?.level ?? levels[0].id;
  const content = use(loadLevel(level));

  const single = (stage: keyof typeof stageName) => ({ stage: stage as LevelStage, step: 0, name: ui(stageName[stage]) });
  const steps = [
    single("scene"),
    single("brief"),
    ...content.lesson.map((part, step) => ({
      stage: "lesson" as LevelStage,
      step,
      name: `${ui("testLesson")} ${step + 1}: ${say(part.title)}`,
    })),
    ...content.exercises.map((exercise, step) => ({
      stage: "practice" as LevelStage,
      step,
      name: `${ui("exercise")} ${step + 1}: ${say(exercise.title)}`,
    })),
    single("result"),
    single("summary"),
  ];
  const index = current
    ? steps.findIndex((item) => item.stage === current.position.stage && item.step === current.position.step)
    : -1;
  const openLevel = (id: number) => onJump({ level: id, position: { stage: "scene", step: 0 } });
  const openStep = (next: number) =>
    onJump({ level, position: { stage: steps[next].stage, step: steps[next].step } });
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
            {steps.map((item, itemIndex) => (
              <option key={`${item.stage}-${item.step}`} value={itemIndex}>
                {itemIndex + 1}. {item.name}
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
