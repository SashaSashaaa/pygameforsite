import { Container, Graphics } from "pixi.js";
import { AMBER, clamp, ease, glow, HEIGHT, makeBubbles, type Point, scatter, TEAL, wave, WIDTH } from "../../Story/Stage/parts";
import type { MakeLive } from "../../UI/Live/createLive";
import { makeCaustics, makeCurrent, makeDrips, makeDust, makeFish, makeSparks, makeSteam } from "../../UI/Live/effects";

const LAMP: Point = [771, 54];
const RADAR: Point = [1379, 381];
const WHEEL: Point = [768, 457];
const DRAIN: Point = [771, 850];

const make: MakeLive = () => {
  const view = new Container();
  const caustics = makeCaustics(null, [0, 0, WIDTH, HEIGHT], 0x8ff0ea);
  const fish = makeFish(7, [0, 230, WIDTH, 260], 13, 46, 0x0a3a44);
  const lamp = glow(LAMP, 250, AMBER);
  const shine = glow([771, 760], 190, AMBER);
  const radar = new Graphics();
  const halo = glow(RADAR, 92, AMBER);
  const dust = makeDust(36, [480, 120, 620, 460], 0xffe2b0, 60);
  const bubbles = makeBubbles(30, 60, 560);
  const drips = makeDrips([[426, 142, 770], [280, 300, 800], [1040, 210, 760], [620, 190, 730], [1180, 120, 800]]);
  const steam = makeSteam([[345, 380], [520, 330], [1090, 200]], 9);
  const whirl = new Graphics();
  const current = makeCurrent([RADAR, [1260, 380], [1180, 330], [1060, 300], WHEEL], AMBER);
  const sparks = makeSparks(AMBER, 800);
  const finale = makeSparks(TEAL, 800);

  radar.blendMode = "add";
  view.addChild(lamp, shine, caustics.view, fish.view, halo, radar, dust.view, drips.view, steam.view, bubbles.view, whirl, current.view, sparks.view, finale.view);

  function drawRadar(clock: number) {
    const [x, y] = RADAR;
    radar.clear();
    for (let index = 0; index < 9; index++) {
      const angle = clock * 2 - index * 0.11;
      radar.moveTo(x, y).lineTo(x + Math.cos(angle) * 38, y + Math.sin(angle) * 40).stroke({ width: 3, color: 0xffd08a, alpha: 0.75 * (1 - index / 9) });
    }
    const ping = (clock * 0.5) % 1;
    radar.ellipse(x, y, 38 * ping, 40 * ping).stroke({ width: 2, color: 0xffd08a, alpha: 0.7 * (1 - ping) });
  }

  function drawWhirl(age: number) {
    whirl.clear();
    if (age < 0 || age > 4.6) return;
    const strength = ease(age / 0.6) * (1 - clamp((age - 3.4) / 1.2));
    for (let index = 0; index < 90; index++) {
      const fall = (scatter(index, 71) + age * 0.75) % 1;
      const angle = scatter(index, 72) * 7 + fall * 9;
      const reach = (1 - fall) * (150 + scatter(index, 73) * 330);
      whirl.circle(DRAIN[0] + Math.cos(angle) * reach, DRAIN[1] - (1 - fall) * 520 + Math.sin(angle) * reach * 0.22, 2 + scatter(index, 74) * 4);
    }
    whirl.fill({ color: 0xd6f6f4, alpha: 0.65 * strength });
  }

  return {
    view,
    update({ solved, done }, { clock, sinceSolved, sinceDone }) {
      const dry = done ? ease((sinceDone - 1.5) / 3) : 0;
      const level = solved > 4 ? 0.5 : solved > 3 ? 0.75 : 1;
      const flicker = !done && Math.sin(clock * 2.7) * Math.sin(clock * 7.1) > 0.86 ? 0.35 : 1;
      caustics.update(clock, 0.2 * level * (1 - dry));
      fish.update(clock, done ? ease(sinceDone) : 0);
      fish.view.alpha = solved > 3 ? 1 - ease(solved > 4 || done ? 1 : sinceSolved / 2) : 1;
      lamp.alpha = flicker * (0.5 + 0.1 * wave(clock, 1.3) + 0.25 * dry);
      shine.alpha = flicker * (0.1 + 0.06 * wave(clock, 2.1) + 0.12 * dry);
      halo.alpha = 0.3 + 0.2 * wave(clock, 4) + 0.6 * (1 - clamp(sinceSolved));
      drawRadar(clock);
      dust.update(clock, 0.25 + 0.5 * dry);
      bubbles.update(clock);
      bubbles.view.alpha = 1 - dry;
      drips.update(clock, dry);
      steam.update(clock, dry);
      drawWhirl(sinceDone);
      current.update(sinceSolved / 1.3);
      sparks.update(RADAR, sinceSolved, 0.55);
      finale.update(WHEEL, sinceDone - 4.6, 1.3);
    },
  };
};

export default make;
