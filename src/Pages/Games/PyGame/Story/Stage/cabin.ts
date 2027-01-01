import { Container, Graphics, Sprite, type Texture } from "pixi.js";
import { AMBER, clamp, CORAL, ease, glow, HEIGHT, makeRain, makeVirus, type Point, wave, WIDTH } from "./parts";
import type { StageScene } from "./types";

const domes: Point[] = [[1390, 695], [1290, 660], [1180, 634], [1077, 620]];
const TRAVEL = 4.5;
const porthole = Array.from({ length: 24 }, (_, index): Point => [236 + Math.cos((index * Math.PI) / 12) * 98, 192 + Math.sin((index * Math.PI) / 12) * 112]);

export function makeCabin(room: Texture): StageScene {
  const view = new Container();
  const ship = new Container();
  const rain = makeRain([porthole, [[584, 100], [724, 88], [724, 140], [584, 190]], [[1246, 24], [1430, 10], [1430, 200], [1300, 190], [1256, 130]], [[1464, 4], [1536, 0], [1536, 290], [1464, 290]]], 110);
  const lamp = glow([964, 78], 360, AMBER);
  const desk = glow([1410, 430], 210, AMBER);
  const shine = new Graphics().ellipse(0, 0, 430, 130).fill({ color: AMBER, alpha: 0.07 });
  const lights = domes.map((dome) => glow(dome, 46, AMBER, 0));
  const virus = makeVirus(domes, 5, 30);

  shine.blendMode = "add";
  ship.addChild(new Sprite(room), rain.view, shine, ...lights, virus.view, lamp, desk);
  ship.pivot.set(WIDTH / 2, HEIGHT / 2);
  ship.position.set(WIDTH / 2, HEIGHT / 2);
  ship.scale.set(1.025);
  view.addChild(ship);

  return {
    view,
    update(mood, time, clock) {
      const swing = Math.sin(clock * 0.85);
      ship.rotation = swing * 0.006;
      rain.update(clock * 1.25);
      lamp.position.set(964 + swing * 16, 78);
      lamp.alpha = 0.36 + 0.05 * wave(clock, 2.7);
      desk.alpha = 0.24 + 0.03 * wave(clock, 1.9);
      shine.position.set(940 + swing * 110, 620);
      const share = mood === "virus" ? clamp((time - 0.6) / TRAVEL) : 0;
      virus.update(share, clock, 1);
      lights.forEach((light, index) => {
        const since = mood === "virus" ? time - 0.6 - virus.arrival(index) * TRAVEL : -1;
        light.tint = since > 0 ? CORAL : AMBER;
        light.alpha = ease(time / 1.2) * (0.5 + 0.35 * wave(clock, 1.8, index));
      });
    },
  };
}
