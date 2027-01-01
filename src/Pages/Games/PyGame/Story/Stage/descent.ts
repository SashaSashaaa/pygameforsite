import { Container, Sprite, type Texture } from "pixi.js";
import { AMBER, CORAL, ease, glow, makeBubbles, type Point, wave } from "./parts";
import type { StageScene } from "./types";

const headlights: Point[] = [[491, 556], [584, 553]];
const station: Point[] = [[1055, 815], [1120, 740], [1180, 800]];

export function makeDescent(texture: Texture): StageScene {
  const view = new Container();
  const bubbles = makeBubbles(46, 300, 1250);
  const beams = headlights.map((lamp) => glow(lamp, 74, AMBER));
  const signals = station.map((spot) => glow(spot, 30, CORAL));
  view.addChild(new Sprite(texture), ...beams, ...signals, bubbles.view);

  return {
    view,
    update(_, time, clock) {
      bubbles.update(clock);
      beams.forEach((beam, index) => {
        beam.alpha = ease(time / 1.5) * (0.62 + 0.14 * wave(clock, 1.6, index));
      });
      signals.forEach((signal, index) => {
        signal.alpha = ease((time - 1) / 2) * 0.7 * wave(clock, 1.3, index * 2.1);
      });
    },
  };
}
