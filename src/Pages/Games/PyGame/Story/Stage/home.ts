import { Container, Graphics, Sprite, Text, type Texture } from "pixi.js";
import { AMBER, clamp, CORAL, ease, glow, makeRain, type Point, scatter, TEAL, wave } from "./parts";
import type { StageScene } from "./types";

const screen: Point[] = [[321, 38], [754, 66], [754, 315], [321, 316]];
const phone: Point[] = [[848, 843], [948, 809], [1018, 827], [926, 861]];
const LEFT = 321;
const TOP = 38;
const WIDE = 433;
const TALL = 278;
const GAP = "   •   ";
const PHONE_CENTER: Point = [934, 835];

export function makeHome(room: Texture, station: Texture): StageScene {
  const view = new Container();
  const rain = makeRain([[[974, 0], [1178, 0], [1178, 96], [974, 124]], [[1200, 0], [1476, 0], [1476, 50], [1200, 88]], [[1300, 210], [1476, 190], [1476, 380], [1300, 400]]], 70);
  const lamps = [glow([873, 138], 190, AMBER), glow([70, 128], 170, AMBER)];

  const tv = new Container();
  const mask = new Graphics().poly(screen.flat()).fill(0xffffff);
  const base = new Graphics().rect(LEFT, TOP, WIDE, TALL).fill(0x06262d);
  const photo = new Sprite(station);
  const shade = new Graphics().rect(LEFT, TOP, WIDE, TALL).fill({ color: 0x031419, alpha: 0.35 });
  const waves = new Graphics();
  const noise = new Graphics();
  const bar = new Graphics().rect(LEFT, 208, WIDE, 74).fill(0xb83a2b).rect(LEFT, 282, WIDE, 36).fill(0xf6ead6);
  const headline = new Text({ text: "", style: { fontFamily: "Oswald Variable", fontSize: 25, fontWeight: "600", fill: 0xffffff, wordWrap: true, wordWrapWidth: WIDE - 30, lineHeight: 30 } });
  const ticker = new Text({ text: "", style: { fontFamily: "Commissioner Variable", fontSize: 19, fontWeight: "600", fill: 0x2b0701 } });
  const live = new Text({ text: "", style: { fontFamily: "Oswald Variable", fontSize: 17, fontWeight: "600", fill: 0xffffff } });
  const dot = new Graphics().circle(0, 0, 6).fill(CORAL);
  const news = new Container();

  const light = glow([1000, 360], 480, TEAL);
  const screenLight = new Graphics().poly(phone.flat()).fill(0xffffff);
  const halo = glow(PHONE_CENTER, 150, TEAL);
  const rings = new Graphics();

  photo.setSize(WIDE * 1.35, WIDE * 0.9);
  photo.position.set(LEFT - 110, TOP - 30);
  headline.resolution = ticker.resolution = live.resolution = 2;
  headline.position.set(LEFT + 15, 213);
  ticker.y = 287;
  live.position.set(LEFT + 36, 178);
  dot.position.set(LEFT + 24, 191);
  news.addChild(photo, shade, bar, headline, ticker, live, dot);
  tv.addChild(base, waves, news, noise, mask);
  tv.mask = mask;
  view.addChild(new Sprite(room), rain.view, tv, ...lamps, light, halo, screenLight, rings);

  return {
    view,
    setWords(words) {
      headline.text = words.headline;
      ticker.text = `${words.ticker}${GAP}${words.ticker}${GAP}`;
      live.text = words.live;
    },
    update(mood, time, clock) {
      const quiet = mood === "quiet";
      const call = mood === "calling";
      const silent = mood === "silent";
      rain.update(clock);
      lamps.forEach((lamp, index) => {
        lamp.alpha = 0.26 + 0.05 * wave(clock, 2.1, index * 3) + 0.03 * wave(clock, 5.3, index);
      });

      news.visible = !quiet;
      waves.clear();
      if (quiet) {
        for (let index = 0; index < 5; index++) {
          const y = 130 + index * 34;
          waves.moveTo(LEFT, y + Math.sin(clock + index) * 8);
          for (let x = 0; x <= WIDE; x += 24) waves.lineTo(LEFT + x, y + Math.sin(x / 50 + clock * 1.1 + index) * 9);
        }
        waves.stroke({ width: 5, color: TEAL, alpha: 0.35 });
      }

      const since = mood === "news" ? time : 9;
      const stretch = Math.max(ticker.width / 2, 1);
      ticker.x = LEFT + 12 - ((clock * 46) % stretch) + (mood === "news" ? WIDE * (1 - ease(time / 3)) : 0);
      photo.x = LEFT - 110 + Math.sin(clock * 0.25) * 20;
      dot.alpha = 0.35 + 0.65 * wave(clock, 3.4);
      noise.clear();
      for (let y = TOP; y < TOP + TALL; y += 6) noise.rect(LEFT, y, WIDE, 2);
      noise.fill({ color: 0x000000, alpha: 0.16 });
      const storm = quiet ? 0 : 1 - clamp(since / 0.7);
      const step = Math.floor(clock * 7);
      for (let index = 0; index < 60 * storm; index++) {
        noise.rect(LEFT + scatter(step, index) * WIDE, TOP + scatter(step, index + 90) * TALL, 50, 5).fill({ color: 0xcfe9e6, alpha: 0.45 * storm });
      }
      const jump = clock % 4.3;
      if (!quiet && jump < 0.24) noise.rect(LEFT, TOP + 40 + jump * 600, WIDE, 9).fill({ color: CORAL, alpha: 0.5 });

      light.alpha = quiet ? 0.05 : 0.11 + 0.03 * wave(clock, 1.7);
      const beat = (time % 2.4) / 2.4;
      screenLight.alpha = call ? 0.72 : silent ? 0.6 * (1 - clamp((time - 6) / 2) * 0.6) : 0;
      screenLight.tint = silent ? CORAL : TEAL;
      halo.tint = silent ? CORAL : TEAL;
      halo.alpha = call ? 0.35 + 0.35 * wave(time, 2.6) : silent ? 0.4 * (1 - clamp((time - 1) / 4) * 0.7) : 0;
      rings.clear();
      if (call) {
        for (let index = 0; index < 3; index++) {
          const grow = (beat + index / 3) % 1;
          rings.ellipse(PHONE_CENTER[0], PHONE_CENTER[1], 70 + grow * 210, 26 + grow * 78).stroke({ width: 4, color: TEAL, alpha: 0.75 * (1 - grow) });
        }
      }
      if (silent) {
        const [x, y] = PHONE_CENTER;
        rings.moveTo(x - 17, y - 9).lineTo(x + 17, y + 9).moveTo(x + 17, y - 9).lineTo(x - 17, y + 9).stroke({ width: 6, color: 0x2b0701, alpha: 0.9, cap: "round" });
      }
    },
  };
}
