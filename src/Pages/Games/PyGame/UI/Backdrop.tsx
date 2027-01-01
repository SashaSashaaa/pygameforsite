import type { ReactNode } from "react";

const bubbles = [
  [4, 9, 0, 13], [9, 5, 4, 17], [14, 12, 8, 15], [21, 4, 2, 19], [33, 6, 10, 16],
  [47, 4, 6, 21], [62, 7, 1, 18], [74, 5, 12, 20], [86, 10, 5, 15], [94, 5, 9, 18],
];

type Props = { image: string; drift?: boolean; children?: ReactNode };

export default function Backdrop({ image, drift = false, children }: Props) {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className={drift ? "backdrop-plate backdrop-drift" : "backdrop-plate"}>
        <img src={image} alt="" />
        {children}
      </div>
      <div className="bubbles">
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
    </div>
  );
}
