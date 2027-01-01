import { Container, Sprite } from "pixi.js";
import { AMBER, clamp, ease, glow, HEIGHT, makeBubbles, type Point, TEAL, wave, WIDTH } from "../../Story/Stage/parts";
import type { MakeLive } from "../../UI/Live/createLive";
import { makeCurrent, makeDust, makeFish, makeSparks, makeSway } from "../../UI/Live/effects";

const PANEL: Point = [1177, 419];
const WHEEL: Point = [826, 431];
const LAMP_START = 0.9;
const LAMP_GAP = 0.38;
const lampline: Point[] = [[588, 345], [556, 205], [700, 150], [860, 112], [1098, 165], [1200, 258]];
const flowers: [Point, number, number][] = [
  [[1354, 123], 84, 0xff8fa3], [[1452, 248], 74, 0xf0a0c8], [[1379, 402], 84, 0xff8a6a], [[1365, 468], 66, 0xffa98a],
  [[1487, 498], 62, 0xbfe0ff], [[405, 228], 66, 0xff8a80], [[426, 458], 62, 0xff7f9a], [[709, 95], 56, 0xff9ab0], [[1008, 698], 60, 0xff8a80],
];
const lights: [Point, number][] = [[[278, 682], 74], [[250, 778], 86]];

const make: MakeLive = (picture) => {
  const view = new Container();
  const sea = new Sprite(picture);
  const sway = makeSway(11);
  const farFish = makeFish(16, [-60, 90, 420, 300], 8, 24, 0x0d4f60);
  const nearFish = makeFish(7, [0, 130, WIDTH, 420], 19, 62, 0x0a2b35);
  const plankton = makeDust(46, [230, 560, 560, 260], 0xfff1c4, 70);
  const snow = makeDust(34, [0, 120, WIDTH, 760], 0x9fe6e2, 120);
  const bubbles = makeBubbles(18, 30, 260);
  const petals = flowers.map(([point, radius, color]) => glow(point, radius, color, 0));
  const lamps = lights.map(([point, radius]) => glow(point, radius, 0xffe9b0));
  const beams = [300, 420, 560].map((reach, index) => glow([300 + reach / 2, 690 + index * 8], reach / 2, 0xffe2a0, 0.1));
  const screen = glow(PANEL, 92, AMBER);
  const current = makeCurrent([[278, 682], [520, 650], [760, 640], [980, 560], PANEL], AMBER);
  const bulbs = lampline.map((point) => ({ halo: glow(point, 120, AMBER, 0), core: glow(point, 26, 0xfff3d6, 0) }));
  const sparks = makeSparks(AMBER, HEIGHT);
  const finale = makeSparks(TEAL, HEIGHT);

  sea.filters = [sway.filter];
  view.addChild(sea, sway.map, farFish.view, ...beams, ...petals, screen, snow.view, plankton.view, ...lamps, bubbles.view, ...bulbs.flatMap(({ halo, core }) => [halo, core]), current.view, sparks.view, finale.view, nearFish.view);

  return {
    view,
    update({ solved, done }, { clock, sinceSolved, sinceDone }) {
      sway.update(clock);
      farFish.update(clock, ease(sinceSolved / 2));
      nearFish.update(clock);
      plankton.update(clock);
      snow.update(clock, 0.55);
      bubbles.update(clock);
      petals.forEach((petal, index) => {
        petal.alpha = (0.1 + 0.05 * solved) * (0.35 + 0.65 * wave(clock, 1.1, index * 1.7)) + 0.5 * (1 - ease(sinceSolved / 1.8));
      });
      const blink = Math.sin(clock * 1.9) > 0.985 ? 0.55 : 1;
      lamps.forEach((lamp, index) => (lamp.alpha = blink * (0.72 + 0.12 * wave(clock, 2.3, index))));
      beams.forEach((beam, index) => (beam.alpha = blink * (0.08 + 0.05 * wave(clock, 0.6, index))));
      screen.alpha = (done ? 0.7 : 0.25) + 0.15 * wave(clock, 3) + 0.6 * (1 - clamp(sinceSolved));
      current.update(sinceSolved / 1.3);
      sparks.update(PANEL, sinceSolved - 1.2, 0.6);
      bulbs.forEach(({ halo, core }, index) => {
        const age = done ? sinceDone - LAMP_START - index * LAMP_GAP : -1;
        const lit = ease(age / 0.25);
        halo.alpha = lit * (0.55 + 0.08 * wave(clock, 1.6, index) + 0.45 * (1 - ease(age / 0.9)));
        core.alpha = lit;
      });
      finale.update(WHEEL, sinceDone - LAMP_START - lampline.length * LAMP_GAP, 1.5);
    },
  };
};

export default make;
