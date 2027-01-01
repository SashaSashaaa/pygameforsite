import { Container, DisplacementFilter, Graphics, Sprite, Texture, TilingSprite } from "pixi.js";
import { AMBER, clamp, CORAL, ease, glow, HEIGHT, type Point, scatter, wave, WIDTH } from "../../Story/Stage/parts";

type Oval = [x: number, y: number, rx: number, ry: number];
type Box = [x: number, y: number, width: number, height: number];

function tile(size: number, paint: (u: number, v: number) => [number, number, number, number]) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d")!;
  const image = context.createImageData(size, size);
  const turn = (Math.PI * 2) / size;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) image.data.set(paint(x * turn, y * turn), (y * size + x) * 4);
  }
  context.putImageData(image, 0, 0);
  const texture = Texture.from(canvas);
  texture.source.addressMode = "repeat";
  return texture;
}

export function makeSway(scale: number) {
  const map = new Sprite(
    tile(256, (u, v) => [128 + 60 * Math.sin(u * 2 + Math.sin(v) * 2), 128 + 60 * Math.sin(v * 3 + Math.cos(u) * 2), 128, 255]),
  );
  map.scale.set(5);
  map.renderable = false;
  return {
    map,
    filter: new DisplacementFilter({ sprite: map, scale }),
    update: (clock: number) => map.position.set(clock * 16, clock * 9),
  };
}

const CELLS = Array.from({ length: 20 }, (_, index): Point => [scatter(index, 81), scatter(index, 82)]);
const apart = (one: number, two: number) => Math.min(Math.abs(one - two), 1 - Math.abs(one - two));

function lightWeb(u: number, v: number): [number, number, number, number] {
  let nearest = 9;
  let second = 9;
  const x = (u / (Math.PI * 2) + 0.03 * Math.sin(v * 2) + 1) % 1;
  const y = (v / (Math.PI * 2) + 0.03 * Math.sin(u * 2) + 1) % 1;
  for (const [cellX, cellY] of CELLS) {
    const far = Math.hypot(apart(x, cellX), apart(y, cellY));
    if (far < nearest) {
      second = nearest;
      nearest = far;
    } else if (far < second) second = far;
  }
  return [255, 255, 255, 255 * clamp(1 - (second - nearest) / 0.11) ** 3];
}

export function makeFloor(points: Point[], bottom: number) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH / 4;
  canvas.height = HEIGHT / 4;
  const context = canvas.getContext("2d")!;
  const top = Math.min(...points.map(([, y]) => y));
  const fade = context.createLinearGradient(0, top / 4, 0, bottom / 4);
  fade.addColorStop(0, "rgba(255,255,255,0.2)");
  fade.addColorStop(0.45, "rgba(255,255,255,1)");
  fade.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = fade;
  context.filter = "blur(3px)";
  context.beginPath();
  points.forEach(([x, y]) => context.lineTo(x / 4, y / 4));
  context.fill();
  const floor = new Sprite(Texture.from(canvas));
  floor.setSize(WIDTH, HEIGHT);
  return floor;
}

export function makeCaustics(shape: Graphics | Sprite | null, [left, top, width, height]: Box, color: number, squash = 1) {
  const view = new Container();
  const web = tile(192, lightWeb);
  const layers = [2.3, 1.6].map((scale) => {
    const layer = new TilingSprite({ texture: web, width, height });
    layer.position.set(left, top);
    layer.tileScale.set(scale, scale * squash);
    layer.tint = color;
    layer.blendMode = "add";
    return layer;
  });
  view.addChild(...layers);
  if (shape) {
    view.addChild(shape);
    view.mask = shape;
  }
  return {
    view,
    update(clock: number, alpha: number) {
      view.visible = alpha > 0.01;
      layers.forEach((layer, index) => {
        const side = index ? -1 : 1;
        layer.tilePosition.set(clock * 13 * side + Math.sin(clock * 0.7) * 16, clock * 8 + Math.cos(clock * 0.5 + index) * 18);
        layer.alpha = alpha * (0.6 + 0.4 * wave(clock, 0.8, index * 2));
      });
    },
  };
}

export function makeFish(count: number, [left, top, width, height]: Box, size: number, speed: number, color: number, windows?: Oval[]) {
  const view = new Container();
  const fish = new Graphics();
  view.addChild(fish);
  if (windows) {
    const glass = new Graphics();
    windows.forEach(([x, y, rx, ry]) => glass.ellipse(x, y, rx, ry).fill(0xffffff));
    view.addChild(glass);
    fish.mask = glass;
  }
  return {
    view,
    update(clock: number, scare = 0) {
      fish.clear();
      for (let index = 0; index < count; index++) {
        const way = index % 5 === 0 ? 1 : -1;
        const long = width + 160;
        const swim = (scatter(index, 21) * long * 0.45 + clock * speed * (0.8 + scatter(index, 22) * 0.4) + scare * 300) % long;
        const x = way > 0 ? left - 80 + swim : left + width + 80 - swim;
        const y = top + scatter(index, 23) * height + Math.sin(clock * 0.7 + index) * 10;
        const body = size * (0.7 + scatter(index, 24) * 0.7);
        const beat = Math.sin(clock * 8 + index) * body * 0.4;
        fish.ellipse(x, y, body, body * 0.38).poly([x - way * body * 0.75, y, x - way * body * 1.6, y - body * 0.45 + beat, x - way * body * 1.6, y + body * 0.45 + beat]);
      }
      fish.fill({ color, alpha: 0.85 });
    },
  };
}

export function makeDust(count: number, [left, top, width, height]: Box, color: number, lift: number) {
  const view = new Container();
  const motes = Array.from({ length: count }, (_, index) => glow([0, 0], 2.5 + scatter(index, 31) * 4, color));
  view.addChild(...motes);
  return {
    view,
    update(clock: number, alpha = 1) {
      motes.forEach((mote, index) => {
        const age = (scatter(index, 32) + clock * (0.03 + scatter(index, 33) * 0.04)) % 1;
        mote.position.set(left + scatter(index, 34) * width + Math.sin(clock * 0.5 + index) * 26, top + scatter(index, 35) * height - age * lift);
        mote.alpha = alpha * Math.sin(age * Math.PI) * (0.5 + 0.5 * wave(clock, 1.4, index));
      });
    },
  };
}

export function makeSteam(points: Point[], count: number) {
  const view = new Container();
  const puffs = points.map((point) => Array.from({ length: count }, () => glow(point, 10, 0xb9d8d6, 0)));
  view.addChild(...puffs.flat());
  return {
    view,
    update(clock: number, alpha: number) {
      puffs.forEach((jet, place) => {
        const [x, y] = points[place];
        const breath = clamp(Math.sin(clock * 0.9 + place * 2.1) * 1.6 + 0.5);
        jet.forEach((puff, index) => {
          const age = (index / count + clock * 0.42) % 1;
          puff.position.set(x + Math.sin(index * 2.4 + clock) * 20 * age + age * 34, y - age * 170);
          puff.setSize(30 + age * 130);
          puff.alpha = alpha * breath * 0.3 * Math.sin(age * Math.PI);
        });
      });
    },
  };
}

export function makeDrips(points: [x: number, top: number, floor: number][]) {
  const view = new Graphics();
  return {
    view,
    update(clock: number, alpha: number) {
      view.clear();
      if (alpha <= 0) return;
      points.forEach(([x, top, floor], index) => {
        const turn = (clock * (0.45 + scatter(index, 41) * 0.3) + scatter(index, 42)) % 1;
        const fall = turn / 0.45;
        if (fall < 1) {
          const y = top + (floor - top) * fall * fall;
          view.ellipse(x, y, 2.2, 5 + fall * 7).fill({ color: 0xcfeff0, alpha: 0.75 * alpha });
        } else {
          const spread = (turn - 0.45) / 0.55;
          view.ellipse(x, floor, 6 + spread * 46, 2 + spread * 12).stroke({ width: 2, color: 0xcfeff0, alpha: 0.55 * alpha * (1 - spread) });
          for (let drop = -2; drop <= 2; drop++) {
            const hop = spread * 2.4;
            if (hop < 1) view.circle(x + drop * 11 * hop, floor - Math.sin(hop * Math.PI) * (20 - Math.abs(drop) * 5), 1.8).fill({ color: 0xcfeff0, alpha: 0.7 * alpha });
          }
        }
      });
    },
  };
}

export function makeDecay(boxes: Box[], size: number) {
  const view = new Graphics();
  return {
    view,
    update(clock: number, broken: boolean[]) {
      view.clear();
      boxes.forEach(([left, top, width, height], place) => {
        if (!broken[place]) return;
        for (let index = 0; index < 15; index++) {
          const age = (scatter(index, 51 + place) + clock * (0.22 + scatter(index, 52) * 0.2)) % 1;
          const round = Math.floor(scatter(index, 51 + place) + clock * (0.22 + scatter(index, 52) * 0.2));
          const x = left + scatter(index + round * 7, 53) * width + Math.sin(age * 7 + index) * 9;
          const y = top + scatter(index + round * 5, 54) * height - age * 74;
          const side = size * (1.1 - age * 0.7);
          view.rect(Math.round(x / 3) * 3, Math.round(y / 3) * 3, side, side).fill({ color: index % 3 ? AMBER : CORAL, alpha: 0.9 * (1 - age) });
        }
      });
    },
  };
}

export function makeSparks(color: number, floor: number) {
  const view = new Container();
  const flash = glow([0, 0], 150, color, 0);
  const rays = new Graphics();
  rays.blendMode = "add";
  view.addChild(flash, rays);
  return {
    view,
    update([x, y]: Point, age: number, power = 1) {
      rays.clear();
      view.visible = age >= 0 && age < 2.2;
      if (!view.visible) return;
      flash.position.set(x, y);
      flash.setSize((180 + 340 * ease(age / 0.5)) * power);
      flash.alpha = 0.9 * (1 - ease(age / 1.1));
      for (let index = 0; index < 46 * power; index++) {
        const life = 0.9 + scatter(index, 61) * 1.2;
        const spent = age / life;
        if (spent >= 1) continue;
        const angle = scatter(index, 62) * Math.PI * 2;
        const push = (90 + scatter(index, 63) * 300) * power;
        const path = (time: number): Point => [
          x + Math.cos(angle) * push * (1 - Math.exp(-2.4 * time)),
          Math.min(floor, y + Math.sin(angle) * push * (1 - Math.exp(-2.4 * time)) + 120 * time * time),
        ];
        rays.moveTo(...path(Math.max(0, age - 0.05))).lineTo(...path(age));
        rays.stroke({ width: 3.2 * (1 - spent) + 0.6, color: index % 4 ? color : 0xfff3d6, alpha: 1 - spent, cap: "round" });
      }
    },
  };
}

export function makeCurrent(path: Point[], color: number) {
  const view = new Container();
  const heads = Array.from({ length: 12 }, (_, index) => glow([0, 0], 26 - index * 1.6, index ? color : 0xffffff));
  const legs = path.slice(1).map(([x, y], index) => Math.hypot(x - path[index][0], y - path[index][1]));
  const total = legs.reduce((sum, leg) => sum + leg, 0);
  view.addChild(...heads);

  function at(share: number): Point {
    let rest = clamp(share) * total;
    const leg = legs.findIndex((long) => {
      if (rest <= long + 0.01) return true;
      rest -= long;
      return false;
    });
    const [x, y] = path[leg];
    const [nextX, nextY] = path[leg + 1];
    return [x + ((nextX - x) * rest) / legs[leg], y + ((nextY - y) * rest) / legs[leg]];
  }

  return {
    view,
    update(share: number) {
      view.visible = share > 0 && share < 1.25;
      heads.forEach((head, index) => {
        const spot = share - index * 0.022;
        head.position.set(...at(spot));
        head.alpha = spot > 0 && spot < 1 ? 1 - index / heads.length : 0;
      });
    },
  };
}
