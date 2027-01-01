import type { RefObject } from "react";
import { useEffect, useRef } from "react";
import { useCalm } from "../UI/useCalm";

const REACH = 0.17;
const FOLLOW = 0.14;

type Props = { plate: RefObject<HTMLDivElement | null>; picked: number | null; off: boolean };

export default function Torch({ plate, picked, off }: Props) {
  const calm = useCalm();
  const light = useRef<HTMLDivElement>(null);
  const aim = useRef<(x: number, y: number) => void>(() => undefined);

  useEffect(() => {
    const goal = { x: window.innerWidth * 0.3, y: window.innerHeight * 0.5 };
    const place = { ...goal };
    let frame = 0;

    const draw = () => {
      const pace = calm ? 1 : FOLLOW;
      place.x += (goal.x - place.x) * pace;
      place.y += (goal.y - place.y) * pace;
      if (light.current) light.current.style.transform = `translate3d(${place.x}px, ${place.y}px, 0) translate(-50%, -50%)`;
      const reach = Math.max(window.innerWidth, window.innerHeight) * REACH;
      plate.current?.querySelectorAll<HTMLElement>(".spot").forEach((spot) => {
        const box = spot.getBoundingClientRect();
        const near = Math.hypot(box.x + box.width / 2 - place.x, box.y + box.height / 2 - place.y) < reach;
        spot.classList.toggle("spot-lit", near);
      });
      frame = Math.abs(goal.x - place.x) + Math.abs(goal.y - place.y) < 0.5 ? 0 : requestAnimationFrame(draw);
    };
    aim.current = (x, y) => {
      goal.x = x;
      goal.y = y;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const follow = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest(".level-bottom, .level-bar, .tester")) return;
      aim.current(event.clientX, event.clientY);
    };

    draw();
    window.addEventListener("pointermove", follow);
    window.addEventListener("pointerdown", follow);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      cancelAnimationFrame(frame);
    };
  }, [calm, plate]);

  useEffect(() => {
    const spot = picked === null ? null : plate.current?.querySelectorAll(".spot")[picked];
    if (!spot) return;
    const box = spot.getBoundingClientRect();
    aim.current(box.x + box.width / 2, box.y + box.height / 2);
  }, [picked, plate]);

  return (
    <div className={off ? "torch torch-off" : "torch"}>
      <div ref={light} />
    </div>
  );
}
