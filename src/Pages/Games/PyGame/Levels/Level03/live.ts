import { Container, Graphics } from "pixi.js";
import { AMBER, clamp, glow, type Point, TEAL, wave } from "../../Story/Stage/parts";
import type { MakeLive } from "../../UI/Live/createLive";
import { makeCaustics, makeDecay, makeDust, makeFish, makeFloor, makeSparks } from "../../UI/Live/effects";

const NEAR: Point = [1295, 112];
const FAR: Point = [1034, 241];
const glass: [number, number, number, number][] = [[127, 285, 112, 210], [427, 342, 40, 118], [551, 366, 23, 82], [628, 377, 17, 66], [688, 379, 13, 48]];
const lights: [Point, number][] = [[[768, 84], 120], [[791, 188], 70], [[827, 249], 44], [[1498, 126], 190]];
const pools: [Point, number][] = [[[786, 690], 130], [[925, 690], 84], [[1040, 790], 90]];

const make: MakeLive = () => {
  const view = new Container();
  const floor = makeCaustics(makeFloor([[150, 810], [560, 505], [790, 475], [905, 475], [1110, 690], [1240, 810]], 800), [150, 470, 1090, 340], 0x6fd8e0, 0.4);
  const water = makeCaustics(glass.reduce((shape, [x, y, rx, ry]) => shape.ellipse(x, y, rx, ry).fill(0xffffff), new Graphics()), [14, 74, 690, 422], 0xa8f4ff);
  const school = makeFish(22, [-100, 130, 860, 330], 12, 52, 0x06303c, glass);
  const big = makeFish(3, [-300, 220, 700, 160], 34, 84, 0x05242e, [glass[0]]);
  const lamps = lights.map(([point, radius]) => glow(point, radius, AMBER));
  const shine = pools.map(([point, radius]) => glow(point, radius, AMBER));
  const windows = glass.map(([x, y, , ry]) => glow([x + 20, y], ry * 1.35, 0x3fc4d8));
  const dust = makeDust(44, [260, 140, 1000, 520], 0xffe0ae, 80);
  const decay = makeDecay([[1240, 70, 112, 74], [1012, 220, 44, 38], [922, 282, 22, 20]], 9);
  const sparks = makeSparks(AMBER, 820);
  const finale = makeSparks(TEAL, 820);

  view.addChild(water.view, school.view, big.view, ...windows, floor.view, ...shine, ...lamps, dust.view, decay.view, sparks.view, finale.view);

  return {
    view,
    update({ solved, done }, { clock, sinceSolved, sinceDone }) {
      const short = Math.sin(clock * 1.7) * Math.sin(clock * 9.3) > 0.8 && !done ? 0.3 : 1;
      water.update(clock, 0.22);
      floor.update(clock, 0.2);
      school.update(clock);
      big.update(clock);
      windows.forEach((pane, index) => (pane.alpha = 0.12 + 0.1 * wave(clock, 0.7, index)));
      lamps.forEach((lamp, index) => (lamp.alpha = (index === 1 ? short : 1) * (0.34 + 0.16 * wave(clock, 1.2, index * 2))));
      shine.forEach((pool, index) => (pool.alpha = (index === 1 ? short : 1) * (0.1 + 0.1 * wave(clock, 1.7, index)) + 0.3 * (1 - clamp(sinceSolved / 1.5))));
      dust.update(clock, 0.6);
      decay.update(clock, [!done, solved <= 2, !done]);
      sparks.update(solved > 3 ? NEAR : FAR, sinceSolved, solved > 3 ? 0.9 : 0.6);
      finale.update(NEAR, sinceDone - 0.7, 1.2);
    },
  };
};

export default make;
