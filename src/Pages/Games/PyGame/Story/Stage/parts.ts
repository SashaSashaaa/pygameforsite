import { Container, Graphics, Sprite, Texture } from "pixi.js";

export const WIDTH = 1536;
export const HEIGHT = 1024;
export const AMBER = 0xffb35c;
export const CORAL = 0xff6a55;
export const TEAL = 0x7fe0dc;

export type Point = [number, number];

let glowTexture: Texture | null = null;

function softCircle() {
  if (glowTexture && !glowTexture.destroyed) return glowTexture;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.45)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  glowTexture = Texture.from(canvas);
  return glowTexture;
}

export function glow([x, y]: Point, radius: number, color: number, alpha = 1) {
  const sprite = new Sprite(softCircle());
  sprite.anchor.set(0.5);
  sprite.position.set(x, y);
  sprite.setSize(radius * 2);
  sprite.tint = color;
  sprite.alpha = alpha;
  sprite.blendMode = "add";
  return sprite;
}

export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const ease = (value: number) => 1 - (1 - clamp(value)) ** 3;
export const wave = (clock: number, speed: number, shift = 0) => (Math.sin(clock * speed + shift) + 1) / 2;

export function scatter(index: number, salt = 1) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function makeRain(shapes: Point[][], count: number) {
  const view = new Container();
  const drops = new Graphics();
  const mask = new Graphics();
  shapes.forEach((shape) => mask.poly(shape.flat()).fill(0xffffff));
  view.addChild(drops, mask);
  drops.mask = mask;
  const xs = shapes.flat().map(([x]) => x);
  const ys = shapes.flat().map(([, y]) => y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const wide = Math.max(...xs) - left;
  const tall = Math.max(...ys) - top;

  function update(clock: number) {
    drops.clear();
    for (let index = 0; index < count; index++) {
      const fall = (scatter(index, 2) + clock * (0.9 + scatter(index, 3) * 0.7)) % 1;
      const x = left + scatter(index, 4) * (wide + 60) - fall * 50;
      const y = top - 30 + fall * (tall + 60);
      drops.moveTo(x, y).lineTo(x - 5, y + 24);
    }
    drops.stroke({ width: 1.6, color: 0xbfe3ef, alpha: 0.42 });
  }

  return { view, update };
}

export function makeBubbles(count: number, left: number, right: number) {
  const view = new Graphics();

  function update(clock: number) {
    view.clear();
    for (let index = 0; index < count; index++) {
      const rise = (scatter(index, 5) + clock * (0.03 + scatter(index, 6) * 0.05)) % 1;
      const x = left + scatter(index, 7) * (right - left) + Math.sin(clock * 1.4 + index) * 9;
      const radius = 2 + scatter(index, 8) * 5;
      view.circle(x, HEIGHT + 10 - rise * (HEIGHT + 20), radius);
    }
    view.stroke({ width: 1.5, color: 0xcff5f2, alpha: 0.5 });
  }

  return { view, update };
}

export function makeVirus(path: Point[], size: number, tail: number) {
  const view = new Graphics();
  const legs = path.slice(1).map(([x, y], index) => Math.hypot(x - path[index][0], y - path[index][1]));
  const total = legs.reduce((sum, leg) => sum + leg, 0);

  function at(share: number): Point {
    let rest = clamp(share) * total;
    for (let index = 0; index < legs.length; index++) {
      if (rest <= legs[index] || index === legs.length - 1) {
        const part = legs[index] ? rest / legs[index] : 0;
        const [x, y] = path[index];
        const [nextX, nextY] = path[index + 1];
        return [x + (nextX - x) * part, y + (nextY - y) * part];
      }
      rest -= legs[index];
    }
    return path[0];
  }

  function arrival(index: number) {
    return legs.slice(0, index).reduce((sum, leg) => sum + leg, 0) / total;
  }

  function update(share: number, clock: number, alpha = 1) {
    view.clear();
    if (share <= 0 || alpha <= 0) return;
    for (let index = 0; index < tail; index++) {
      const back = share - (index / tail) * 0.22;
      if (back <= 0) break;
      const [x, y] = at(back);
      const step = Math.floor(clock * 5 + index * 0.7);
      const spread = size * (0.6 + index / tail) * 2.2;
      const side = size * (1.1 - (index / tail) * 0.75);
      const px = Math.round((x + (scatter(step, index) - 0.5) * spread) / size) * size;
      const py = Math.round((y + (scatter(step, index + 50) - 0.5) * spread) / size) * size;
      view.rect(px, py, side, side).fill({ color: index % 4 ? CORAL : 0xffd0a8, alpha: alpha * (1 - (index / tail) * 0.75) });
    }
  }

  return { view, update, arrival };
}
