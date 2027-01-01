import { use, useEffect, useState } from "react";
import { levels, loadLevel } from "../Levels";
import { useGame } from "../State/GameContext";
import type { LevelPosition, LevelStage } from "../types";
import Dialogue from "../UI/Dialogue";
import TopControls from "../UI/TopControls";
import RichText from "../UI/RichText";
import ExerciseView from "./ExerciseView";
import LessonView from "./LessonView";
import { moveTo } from "../UI/moveTo";
import { useCalm } from "../UI/useCalm";
import { startPython } from "./pythonRunner";

const start: LevelPosition = { stage: "scene", step: 0 };

const stageOrder: LevelStage[] = ["scene", "brief", "lesson", "practice", "result", "summary"];

type Props = {
  id: number;
  test: LevelPosition | null;
  onTestMove: (position: LevelPosition) => void;
  onExit: () => void;
  onPlay: (level: number) => void;
};

export default function LevelPlayer({ id, test, onTestMove, onExit, onPlay }: Props) {
  const level = use(loadLevel(id));
  const meta = levels.find((item) => item.id === id)!;
  const { game, ui, say, setPosition, completeLevel } = useGame();
  const calm = useCalm();
  const following = levels.find((item) => item.id === id + 1);
  const saved = test ?? game.positions[id] ?? start;
  const limit = { scene: 1, brief: 1, lesson: level.lesson.length, practice: level.exercises.length, result: 1, summary: 1 };
  const { stage, step } = saved.step < limit[saved.stage] ? saved : start;
  const [solvedStep, setSolvedStep] = useState(-1);
  const finished = stage === "result" || stage === "summary";
  const signal = finished ? level.exercises.length : stage === "practice" ? solvedStep === step ? step + 1 : step : 0;

  useEffect(startPython, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, step]);

  function go(nextStage: LevelStage, nextStep = 0) {
    const position = { stage: nextStage, step: nextStep };
    const forward = stageOrder.indexOf(nextStage) * 100 + nextStep > stageOrder.indexOf(stage) * 100 + step;
    moveTo(forward ? "forward" : "backward", calm, () => {
      if (test) onTestMove(position);
      else setPosition(id, position);
    });
  }

  function finish(leave: () => void) {
    if (!test) {
      completeLevel(id);
      setPosition(id, start);
    }
    leave();
  }

  return (
    <main className={`screen level level-${stage}`}>
      <level.Scene stage={stage} progress={signal / level.exercises.length} />
      <header className="level-bar">
        <button type="button" className="button button-quiet" onClick={onExit}>
          {ui("back")}
        </button>
        <span className="level-name">
          {ui("level")} {id}. {say(meta.title)}
        </span>
        <span className="signal" role="img" aria-label={`${say(level.gauge)}: ${signal} / ${level.exercises.length}`}>
          <span>{say(level.gauge)}</span>
          {level.exercises.map((exercise, index) => (
            <i key={exercise.id} className={index < signal ? "on" : ""} />
          ))}
        </span>
        <TopControls />
      </header>

      {stage === "scene" && (
        <div className="level-bottom level-panel">
          <p className="level-goal">
            <b>{ui("goal")}:</b> {say(meta.goal)}
          </p>
          <Dialogue lines={level.dialogue} doneLabel={ui("next")} onDone={() => go("brief")} />
        </div>
      )}

      {stage === "brief" && (
        <div className="brief level-panel">
          {(["happened", "todo", "why"] as const).map((card) => (
            <section key={card}>
              <h2>{ui(card)}</h2>
              <p>
                <RichText value={say(level.cards[card])} />
              </p>
            </section>
          ))}
          <button type="button" className="button button-main" onClick={() => go("lesson")}>
            {ui("toLesson")}
          </button>
        </div>
      )}

      {stage === "lesson" && (
        <LessonView
          key={step}
          part={level.lesson[step]}
          last={step === level.lesson.length - 1}
          onBack={step > 0 ? () => go("lesson", step - 1) : undefined}
          onNext={() => (step < level.lesson.length - 1 ? go("lesson", step + 1) : go("practice"))}
        />
      )}

      {stage === "practice" && (
        <ExerciseView
          key={step}
          exercise={level.exercises[step]}
          nextLabel={step === level.exercises.length - 1 ? say(level.result.action) : ui("nextExercise")}
          onSolved={() => setSolvedStep(step)}
          onNext={() => (step < level.exercises.length - 1 ? go("practice", step + 1) : go("result"))}
        />
      )}

      {stage === "result" && (
        <div className="level-bottom level-panel">
          {level.result.message && <p className="sent-message">{say(level.result.message)}</p>}
          <Dialogue lines={level.result.dialogue} doneLabel={ui("next")} onDone={() => go("summary")} />
        </div>
      )}

      {stage === "summary" && (
        <div className="brief summary level-panel">
          <section>
            <h2>{ui("summary")}</h2>
            <ul>
              {meta.summary.skills.map((skill) => (
                <li key={skill.en}>
                  <RichText value={say(skill)} />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>{ui("changed")}</h2>
            <p>{say(meta.summary.change)}</p>
          </section>
          <section>
            <h2>{ui("ahead")}</h2>
            <p>{say(meta.summary.next)}</p>
          </section>
          <div className="row brief-actions">
            {following && (
              <button type="button" className="button button-main" onClick={() => finish(() => onPlay(following.id))}>
                {ui("nextLevel")}
              </button>
            )}
            <button type="button" className={following ? "button button-quiet" : "button button-main"} onClick={() => finish(onExit)}>
              {following ? ui("back") : ui("finish")}
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
