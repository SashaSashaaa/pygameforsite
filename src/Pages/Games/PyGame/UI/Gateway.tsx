import type { CSSProperties, ReactNode } from "react";
import { useEffect, useState } from "react";
import { useCalm } from "./useCalm";
import "./gateway.css";

const ENTRY_TIME = 4_600;

export function usePassed(entered: boolean) {
  const calm = useCalm();
  const [passed, setPassed] = useState(entered);

  useEffect(() => {
    const timer = window.setTimeout(setPassed, entered && !calm ? ENTRY_TIME : 0, entered);
    return () => window.clearTimeout(timer);
  }, [entered, calm]);

  return passed;
}

export type Hole = { x: number; y: number; width: number; height: number; zoom: number };

type Props = { image: string; hole: Hole; ready: boolean; entered: boolean; door?: ReactNode; children?: ReactNode };

export default function Gateway({ image, hole, ready, entered, door, children }: Props) {
  const shape = {
    "--x": `${hole.x}%`,
    "--y": `${hole.y}%`,
    "--rx": `${hole.width / 2}%`,
    "--ry": `${hole.height / 2}%`,
    "--zoom": hole.zoom,
  } as CSSProperties;

  return (
    <div className={`gateway${ready || entered ? " gateway-ready" : ""}${entered ? " gateway-entered" : ""}`} style={shape}>
      <img src={image} alt="" className="gateway-wall" />
      <i className="gateway-depth" />
      <div className="gateway-door" style={{ backgroundImage: `url(${image})` }}>
        {door}
      </div>
      {children}
    </div>
  );
}
