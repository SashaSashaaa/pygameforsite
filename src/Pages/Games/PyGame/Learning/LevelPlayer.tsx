import { use, useEffect, useState } from "react";
import { levels, loadLevel } from "../Levels";
import { useGame } from "../State/GameContext";
import type { LevelPosition, LevelStage } from "../types";
import Dialogue from "../UI/Dialogue";
import LanguageSwitch from "../UI/LanguageSwitch";
import RichText from "../UI/RichText";
import ExerciseView from "./ExerciseView";
import LessonView from "./LessonView";
import { startPython } from "./pythonRunner";

const start: LevelPosition = { stage: "scene", step: 0 };

export default function LevelPlayer({ id, onExit }: { id: number; onExit: () => void }) {
  const level = use(loadLevel(id));
  const meta = levels.find((item) => item.id === id)!;
  const { game, ui, say, setPosition, completeLevel } = useGame();
  const saved = game.positions[id] ?? start;
  const limit = { scene: 1, brief: 1, lesson: level.lesson.length, practice: level.exercises.length, result: 1, summary: 1 };
  const { stage, step } = saved.step < limit[saved.stage] ? saved : start;
  const [solvedStep, setSolvedStep] = useState(-1);
  const lit = stage === "result" || stage === "summary";
  const signal = lit ? level.exercises.length : stage === "practice" ? Math.max(step, solvedStep + 1) : 0;

  useEffect(startPython, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stage, step]);

  const go = (nextStage: LevelStage, nextStep = 0) => setPosition(id, { stage: nextStage, step: nextStep });

  return (
    <main className={`screen level level-${stage}`}>
      <level.Scene lit={lit} />
      <header className="level-bar">
        <button type="button" className="button button-quiet" onClick={onExit}>
          {ui("back")}
        </button>
        <span className="level-name">
          {ui("level")} {id}. {say(meta.title)}
        </span>
        <span className="signal" role="img" aria-label={`${ui("signal")}: ${signal} / ${level.exercises.length}`}>
          <span>{ui("signal")}</span>
          {level.exercises.map((exercise, index) => (
            <i key={exercise.id} className={index < signal ? "on" : ""} />
          ))}
        </span>
        <LanguageSwitch />
      </header>

      {stage === "scene" && (
        <div className="level-bottom">
          <p className="level-goal">
            <b>{ui("goal")}:</b> {say(meta.goal)}
          </p>
          <Dialogue lines={level.dialogue} doneLabel={ui("next")} onDone={() => go("brief")} />
        </div>
      )}

      {stage === "brief" && (
        <div className="brief">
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
          nextLabel={step === level.exercises.length - 1 ? ui("sendSignal") : ui("nextExercise")}
          onSolved={() => setSolvedStep(step)}
          onNext={() => (step < level.exercises.length - 1 ? go("practice", step + 1) : go("result"))}
        />
      )}

      {stage === "result" && (
        <div className="level-bottom">
          <p className="sent-message">{level.result.message}</p>
          <Dialogue lines={level.result.dialogue} doneLabel={ui("next")} onDone={() => go("summary")} />
        </div>
      )}

      {stage === "summary" && (
        <div className="brief summary">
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
          <button
            type="button"
            className="button button-main"
            onClick={() => {
              completeLevel(id);
              setPosition(id, start);
              onExit();
            }}
          >
            {ui("finish")}
          </button>
        </div>
      )}
    </main>
  );
}
