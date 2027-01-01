import type { CSSProperties } from "react";
import wall from "../assets/airlock.webp";
import { useGame } from "../State/GameContext";
import type { DeviceState } from "../types";
import "./station-console.css";

const LAMPS = [1, 2, 3];

export default function StationConsole({ power, lines, failed, turn }: DeviceState) {
  const { ui } = useGame();
  const awake = power === 1;
  const waiting = !failed && lines.length === 0;

  return (
    <div className={`station${awake ? " station-awake" : ""}${failed ? " station-failed" : ""}`} style={{ "--power": power, backgroundImage: `url(${wall})` } as CSSProperties}>
      {turn > 0 && <i key={`signal-${turn}`} className="station-signal" />}
      <div key={turn} className="station-screen" role="status" aria-label={ui("terminal")}>
        {waiting && <p className="station-wait">{ui(awake ? "deviceReady" : "deviceSleeps")}</p>}
        {lines.map((line, index) => (
          <p key={index} style={{ animationDelay: `${420 + Math.min(index, 8) * 320}ms` }}>
            {line || "\u00a0"}
          </p>
        ))}
        {failed && (
          <p className="station-lost" style={{ animationDelay: `${420 + Math.min(lines.length, 8) * 320}ms` }}>
            ? {ui("deviceFailed")}
          </p>
        )}
      </div>
      <div key={`lamps-${turn}`} className="station-lamps" aria-hidden="true">
        {LAMPS.map((lamp, index) => {
          const state = index < lines.length ? "station-lit" : failed && index === lines.length ? "station-bad" : "";
          return <i key={lamp} className={state} style={{ animationDelay: `${420 + index * 320}ms` }} />;
        })}
      </div>
    </div>
  );
}
