import { Container, DisplacementFilter, Graphics, Sprite, Texture } from "pixi.js";
import { AMBER, CORAL, clamp, ease, glow, HEIGHT, makeBubbles, makeVirus, type Point, scatter, wave, WIDTH } from "./parts";
import type { StageScene } from "./types";

type Lamp = [x: number, y: number, radius: number];
const sections: { node: Point; lamps: Lamp[] }[] = [
  { node: [1364, 592], lamps: [[1310, 588, 30], [1417, 598, 36], [1310, 588, 90], [1417, 598, 110]] },
  { node: [1190, 552], lamps: [[1145, 538, 40], [1195, 552, 44], [1242, 568, 40]] },
  { node: [1135, 275], lamps: [[947, 295, 26], [1007, 283, 28], [1135, 275, 44], [1135, 275, 130], [980, 290, 90], [1040, 158, 34], [1100, 146, 34], [1160, 146, 34], [1215, 156, 30], [1325, 330, 60]] },
  { node: [840, 378], lamps: [[790, 384, 32], [840, 374, 36], [888, 364, 34]] },
  { node: [695, 372], lamps: [[650, 373, 13], [668, 372, 14], [691, 370, 15], [722, 370, 16], [690, 372, 66]] },
  { node: [808, 236], lamps: [[780, 238, 18], [808, 236, 20], [838, 234, 18], [808, 236, 62]] },
  { node: [938, 110], lamps: [[918, 118, 16], [942, 114, 18], [965, 112, 16], [938, 50, 22]] },
  { node: [935, 604], lamps: [[895, 600, 13], [920, 606, 14], [950, 608, 14], [920, 604, 56]] },
];
const SPREAD_TIME = 7.5;
const SWAY_MAP = 256;

function swayTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SWAY_MAP;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(SWAY_MAP, SWAY_MAP);
  const turn = (Math.PI * 2) / SWAY_MAP;
  for (let y = 0; y < SWAY_MAP; y++) {
    for (let x = 0; x < SWAY_MAP; x++) {
      const spot = (y * SWAY_MAP + x) * 4;
      image.data[spot] = 128 + 60 * Math.sin(x * turn * 2 + Math.sin(y * turn) * 2);
      image.data[spot + 1] = 128 + 60 * Math.sin(y * turn * 3 + Math.cos(x * turn) * 2);
      image.data[spot + 2] = 128;
      image.data[spot + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  const texture = Texture.from(canvas);
  texture.source.addressMode = "repeat";
  return texture;
}

export function makeStation(texture: Texture): StageScene {
  const view = new Container();
  const picture = new Sprite(texture);
  const sway = new Sprite(swayTexture());
  const filter = new DisplacementFilter({ sprite: sway, scale: 7 });
  const dusk = new Graphics().rect(0, 0, WIDTH, HEIGHT).fill(0x01090d);
  const fish = new Graphics();
  const bubbles = makeBubbles(34, 40, 1100);
  const virus = makeVirus(sections.map(({ node }) => node), 9, 46);
  const lamps = sections.map((section) =>
    section.lamps.map(([x, y, radius]) => ({ sprite: glow([x, y], radius, AMBER), strength: radius > 50 ? 0.34 : 0.95 })),
  );
  const alarms = sections.map(({ node }) => glow(node, 120, CORAL, 0));

  sway.scale.set(5);
  sway.renderable = false;
  picture.filters = [filter];
  view.addChild(picture, sway, dusk, fish, ...lamps.flat().map(({ sprite }) => sprite), ...alarms, bubbles.view, virus.view);

  function drawFish(clock: number, scare: number) {
    fish.clear();
    for (let index = 0; index < 16; index++) {
      const swim = (clock * (14 + scatter(index, 9) * 5) + scare * 700 + index * 9) % 1100;
      const x = 820 - swim + scatter(index, 11) * 130;
      const y = 250 + scatter(index, 12) * 120 + Math.sin(clock * 0.8 + index) * 8 + swim * 0.06;
      const beat = Math.sin(clock * 7 + index) * 3;
      fish.ellipse(x, y, 9, 3.4).poly([x + 7, y, x + 15, y - 4 + beat, x + 15, y + 4 + beat]);
    }
    fish.fill({ color: 0x0b3b45, alpha: 0.85 });
  }

  return {
    view,
    update(mood, time, clock) {
      const share = mood === "infected" ? clamp((time - 0.8) / SPREAD_TIME) : 0;
      sway.position.set(clock * 16, clock * 9);
      bubbles.update(clock);
      virus.update(share, clock, 1 - clamp((time - SPREAD_TIME - 1.6) / 1.2));
      drawFish(clock, mood === "infected" ? ease(time / 4) : 0);

      let dark = 0;
      sections.forEach((_, index) => {
        const since = mood === "infected" ? time - 0.8 - virus.arrival(index) * SPREAD_TIME : -1;
        const fade = since < 0 ? 1 : since < 0.9 ? 0.45 + 0.4 * wave(since, 9) : 1 - ease((since - 0.9) / 0.6);
        dark += 1 - fade;
        alarms[index].alpha = since < 0 ? 0 : 0.85 * ease(since / 0.3) * (1 - clamp((since - 0.9) / 1.1));
        lamps[index].forEach(({ sprite, strength }, lamp) => {
          sprite.alpha = strength * fade * (0.86 + 0.14 * wave(clock, 0.9, index * 2 + lamp));
          sprite.tint = since >= 0 ? CORAL : AMBER;
        });
      });
      dusk.alpha = (dark / sections.length) * 0.62;
    },
  };
}
