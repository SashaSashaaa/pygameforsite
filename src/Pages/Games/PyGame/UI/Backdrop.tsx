import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { useCalm } from "./useCalm";

const bubbles = [
  [4, 9, 0, 13], [9, 5, 4, 17], [14, 12, 8, 15], [21, 4, 2, 19], [33, 6, 10, 16],
  [47, 4, 6, 21], [62, 7, 1, 18], [74, 5, 12, 20], [86, 10, 5, 15], [94, 5, 9, 18],
];
const SWAY = 14;

type Props = { image: string; drift?: boolean; water?: boolean; focus?: number; children?: ReactNode };

export default function Backdrop({ image, drift = false, water = true, focus = 50, children }: Props) {
  const calm = useCalm();
  const far = useRef<HTMLDivElement>(null);
  const near = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (calm || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const goal = { x: 0, y: 0 };
    const place = { x: 0, y: 0 };
    let frame = 0;

    const draw = () => {
      place.x += (goal.x - place.x) * 0.06;
      place.y += (goal.y - place.y) * 0.06;
      if (far.current) far.current.style.transform = `translate3d(${place.x * -SWAY}px, ${place.y * -SWAY}px, 0) scale(1.03)`;
      if (near.current) near.current.style.transform = `translate3d(${place.x * -SWAY * 2.6}px, ${place.y * -SWAY * 2.6}px, 0)`;
      const settled = Math.abs(goal.x - place.x) + Math.abs(goal.y - place.y) < 0.002;
      frame = settled ? 0 : requestAnimationFrame(draw);
    };
    const look = (event: PointerEvent) => {
      goal.x = (event.clientX / window.innerWidth) * 2 - 1;
      goal.y = (event.clientY / window.innerHeight) * 2 - 1;
      if (!frame) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", look);
    return () => {
      window.removeEventListener("pointermove", look);
      cancelAnimationFrame(frame);
      far.current?.style.removeProperty("transform");
      near.current?.style.removeProperty("transform");
    };
  }, [calm]);

  return (
    <div className="backdrop" aria-hidden="true">
      <div ref={far} className="backdrop-layer">
        <div
          className={drift ? "backdrop-plate backdrop-drift" : "backdrop-plate"}
          style={{ "--focus": `-${focus}%` } as CSSProperties}
        >
          <img src={image} alt="" />
          {children}
        </div>
      </div>
      {water && (
        <>
          <div className="rays">
            <i />
            <i />
            <i />
          </div>
          <div ref={near} className="bubbles">
            {bubbles.map(([left, size, delay, duration]) => (
              <i
                key={left}
                style={{
                  left: `${left}%`,
                  width: size,
                  height: size,
                  animationDelay: `-${delay}s`,
                  animationDuration: `${duration}s`,
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
