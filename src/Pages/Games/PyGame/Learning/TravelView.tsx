import { useEffect, useEffectEvent } from "react";
import { useGame } from "../State/GameContext";

type Props = { seconds: number; onNext: () => void };

export default function TravelView({ seconds, onNext }: Props) {
  const { ui } = useGame();
  const arrive = useEffectEvent(onNext);

  useEffect(() => {
    const timer = window.setTimeout(() => arrive(), seconds * 1000);
    return () => window.clearTimeout(timer);
  }, [seconds]);

  return (
    <div className="level-bottom level-panel travel">
      <button type="button" className="button button-quiet" onClick={onNext}>
        {ui("skip")}
      </button>
    </div>
  );
}
