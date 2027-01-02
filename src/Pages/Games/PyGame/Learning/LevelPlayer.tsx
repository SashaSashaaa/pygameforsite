import { use, useEffect, useState } from "react";
import { levels, loadLevel } from "../Levels";
import { useGame } from "../State/GameContext";
import Dialogue from "../UI/Dialogue";
import TopControls from "../UI/TopControls";
import RichText from "../UI/RichText";
import ExploreView from "./ExploreView";
import ExerciseView from "./ExerciseView";
import LessonView from "./LessonView";
import TravelView from "./TravelView";
import { moveTo } from "../UI/moveTo";
import { playSound } from "../UI/sound";
import { useCalm } from "../UI/useCalm";
import { startPython } from "./pythonRunner";

type Props = {
  id: number;
  test: number | null;
  onTestMove: (step: number) => void;
  onExit: () => void;
  onPlay: (level: number) => void;
};

export default function LevelPlayer({ id, test, onTestMove, onExit, onPlay }: Props) {
  const { Scene, Device, slow, gauge, steps } = use(loadLevel(id));
  const meta = levels.find((item) => item.id === id)!;
  const { game, ui, say, setPosition, solveExercise, completeLevel } = useGame();
  const calm = useCalm();
  const following = levels.find((item) => item.id === id + 1);
  const saved = test ?? game.positions[id] ?? 0;
  const step = saved <= steps.length ? saved : 0;
  const current = step < steps.length ? steps[step] : null;
  const [solvedStep, setSolvedStep] = useState(-1);
  const exercises = steps.flatMap((item, index) => (item.kind === "exercise" ? [{ id: item.exercise.id, index }] : []));
  const signal = exercises.filter(({ index }) => index < step || (index === step && solvedStep === step)).length;
  const unsolved = exercises.find((item) => !game.solved[id]?.includes(item.id));
  const summary = current === null;
  const place = steps.filter((item, index) => item.kind === "travel" && index <= step).length;
  const device = { View: Device, slow, place };
  const search = steps.findIndex((item) => item.kind === "explore" && item.explore.dark);
  const arrived = summary || (place > 0 && place === steps.filter((item) => item.kind === "travel").length);
  const counted = game.completed.includes(id) || !unsolved;

  useEffect(startPython, []);
  useEffect(() => {
    if (summary && counted) playSound("finish");
  }, [summary, counted]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);
  useEffect(() => {
    if (summary && counted) completeLevel(id);
  }, [summary, counted, completeLevel, id]);

  function go(next: number) {
    moveTo(next > step ? "forward" : "backward", calm, () => {
      if (test === null) setPosition(id, next);
      else onTestMove(next);
    });
  }

  const onNext = () => go(step + 1);

  function finish(leave: () => void) {
    if (test === null) setPosition(id, 0);
    leave();
  }

  return (
    <main className={`screen level level-${current?.kind ?? "summary"}${step < search ? " level-dark" : ""}`}>
      <Scene solved={signal} done={step > exercises[exercises.length - 1].index} arrived={arrived} place={place} />
      <header className="level-bar">
        <button type="button" className="button button-quiet" onClick={summary ? () => finish(onExit) : onExit}>
          {ui("back")}
        </button>
        <span className="level-name">
          {ui("level")} {id}. {say(meta.title)}
        </span>
        <span className="signal" role="img" aria-label={`${say(gauge)}: ${signal} / ${exercises.length}`}>
          <span>{say(gauge)}</span>
          {exercises.map((exercise, index) => (
            <i key={exercise.id} className={index < signal ? "on" : ""} />
          ))}
        </span>
        <TopControls />
      </header>

      {current?.kind === "talk" && (
        <div className="level-bottom level-panel">
          {step === 0 && (
            <p className="level-goal">
              <b>🎯 {ui("goal")}:</b> <RichText value={say(meta.goal)} />
            </p>
          )}
          {current.message && <p className="sent-message">{say(current.message)}</p>}
          <Dialogue key={step} lines={current.lines} doneLabel={ui("next")} onDone={onNext} />
        </div>
      )}

      {current?.kind === "explore" && <ExploreView key={step} explore={current.explore} onNext={onNext} />}

      {current?.kind === "travel" && <TravelView key={step} seconds={calm ? 0 : current.seconds} onNext={onNext} />}

      {current?.kind === "lesson" && (
        <LessonView
          key={step}
          part={current.part}
          device={device}
          toPractice={steps[step + 1]?.kind === "exercise"}
          onBack={step > 0 ? () => go(step - 1) : undefined}
          onNext={onNext}
        />
      )}

      {current?.kind === "exercise" && (
        <ExerciseView
          key={step}
          exercise={current.exercise}
          device={device}
          guide={levels.filter((item) => item.id <= id)}
          nextLabel={current.action ? say(current.action) : ui("next")}
          onSolved={() => {
            setSolvedStep(step);
            solveExercise(id, current.exercise.id);
          }}
          onNext={onNext}
        />
      )}

      {summary && (
        <div className="brief summary level-panel">
          {!counted && unsolved && (
            <p className="not-counted" role="status">
              <span>{ui("notCounted")}</span>
              <button type="button" className="button button-main" onClick={() => go(unsolved.index)}>
                {ui("toUnsolved")}
              </button>
            </p>
          )}
          <section>
            <h2>🏅 {ui("summary")}</h2>
            <ul>
              {meta.summary.skills.map((skill) => (
                <li key={skill.en}>
                  <RichText value={say(skill)} />
                </li>
              ))}
            </ul>
          </section>
          <section>
            <h2>🔧 {ui("changed")}</h2>
            <p>
              <RichText value={say(meta.summary.change)} />
            </p>
          </section>
          <section>
            <h2>🧭 {ui("ahead")}</h2>
            <p>
              <RichText value={say(meta.summary.next)} />
            </p>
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
