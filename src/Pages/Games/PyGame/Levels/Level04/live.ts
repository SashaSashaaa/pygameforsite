import { Container, Graphics, Rectangle, Sprite, Texture } from "pixi.js";
import { AMBER, clamp, ease, glow, type Point, TEAL, wave } from "../../Story/Stage/parts";
import type { MakeLive } from "../../UI/Live/createLive";
import { makeCaustics, makeCurrent, makeDecay, makeDust, makeFish, makeSparks, makeSteam } from "../../UI/Live/effects";

const SCREEN: Point = [913, 396];
const gauges: Point[] = [[618, 395], [711, 395], [805, 395]];
const glass: [number, number, number, number] = [912, 218, 108, 108];
const valves: [number, number, number, number][] = [[128, 193, 41, 48], [437, 225, 32, 35], [1410, 223, 31, 41]];

const make: MakeLive = (picture) => {
  const view = new Container();
  const water = makeCaustics(new Graphics().ellipse(...glass).fill(0xffffff), [804, 110, 216, 216], 0x9ff2f4);
  const fish = makeFish(10, [780, 150, 270, 130], 10, 38, 0x06303a, [glass]);
  const big = makeFish(2, [500, 200, 800, 50], 34, 58, 0x05252f, [glass]);
  const pane = glow([912, 218], 190, 0x3fc4d8);
  const lamp = glow([303, 133], 230, AMBER);
  const dust = makeDust(44, [120, 160, 1300, 480], 0xffe0ae, 90);
  const steam = makeSteam([[209, 160], [470, 340], [1186, 420], [1330, 120]], 10);
  const decay = makeDecay(gauges.map(([x, y]) => [x - 24, y - 24, 48, 40]), 8);
  const lit = gauges.map((point) => glow(point, 80, AMBER, 0));
  const screen = glow(SCREEN, 110, AMBER);
  const flows = gauges.map((point) => makeCurrent([SCREEN, [SCREEN[0], 330], [point[0], 330], point], AMBER));
  const sparks = makeSparks(AMBER, 640);
  const finale = makeSparks(TEAL, 640);
  const wheels = valves.map(([x, y, rx, ry]) => {
    const turn = new Container();
    const wheel = new Sprite(new Texture({ source: picture.source, frame: new Rectangle(x - rx, y - ry, rx * 2, ry * 2) }));
    const rim = new Graphics().circle(0, 0, ry).fill(0xffffff);
    const frame = new Container();
    wheel.anchor.set(0.5);
    wheel.setSize(ry * 2);
    turn.addChild(wheel);
    frame.addChild(turn, rim);
    frame.mask = rim;
    frame.position.set(x, y);
    frame.scale.set(rx / ry, 1);
    return { frame, turn };
  });

  view.addChild(...wheels.map(({ frame }) => frame), water.view, fish.view, big.view, pane, lamp, dust.view, steam.view, screen, ...lit, decay.view, ...flows.map((flow) => flow.view), sparks.view, finale.view);

  return {
    view,
    update({ solved, done }, { clock, sinceSolved, sinceDone }) {
      const kept = [solved > 0, solved > 2, done];
      const fresh = done ? 2 : solved === 1 ? 0 : solved === 3 ? 1 : -1;
      const since = done ? sinceDone : sinceSolved;
      water.update(clock, 0.24);
      fish.update(clock);
      big.update(clock);
      pane.alpha = 0.14 + 0.12 * wave(clock, 0.7);
      lamp.alpha = 0.34 + 0.16 * wave(clock, 1.1) * wave(clock, 5.3, 1);
      dust.update(clock, 0.6);
      steam.update(clock, 0.9);
      decay.update(clock, kept.map((safe) => !safe));
      lit.forEach((light, index) => (light.alpha = kept[index] ? (0.28 + 0.14 * wave(clock, 1.5, index)) * (index === fresh ? ease((since - 0.9) / 0.5) : 1) : 0));
      screen.alpha = 0.25 + 0.12 * wave(clock, 3.2) + 0.6 * (1 - clamp(sinceSolved));
      flows.forEach((flow, index) => flow.update(index === fresh ? since / 1.1 : 2));
      sparks.update(fresh < 0 ? SCREEN : gauges[fresh], fresh < 0 ? sinceSolved : since - 1, 0.6);
      finale.update(SCREEN, sinceDone - 1.6, 1.2);
      wheels.forEach(({ turn }, index) => {
        const way = index % 2 ? -1 : 1;
        turn.rotation = way * (solved - 1 + ease((sinceSolved - index * 0.15) / 1.8)) * Math.PI;
      });
    },
  };
};

export default make;
