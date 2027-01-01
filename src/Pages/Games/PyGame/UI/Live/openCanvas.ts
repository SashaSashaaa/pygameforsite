import { Application } from "pixi.js";
import { HEIGHT, WIDTH } from "../../Story/Stage/parts";

const MAX_STEP = 0.1;
const SLOW_FRAME = 26;
const SLOW_LIMIT = 30;
const LIGHT_SHARPNESS = 0.6;
const LIGHT_RATE = 30;

export async function openCanvas(host: HTMLElement, sharpness: number) {
  const app = new Application();
  await app.init({ backgroundAlpha: 0, antialias: true, autoDensity: true, autoStart: false, resolution: Math.min(window.devicePixelRatio, sharpness), width: 300, height: 200 });
  app.ticker.remove(app.render, app);

  return {
    stage: app.stage,
    play(draw: (step: number) => void) {
      const frame = (step: number) => {
        draw(step);
        app.render();
      };
      let slow = 0;
      const easeOff = () => {
        slow = Math.max(0, slow + (app.ticker.elapsedMS > SLOW_FRAME ? 1 : -1));
        if (slow < SLOW_LIMIT) return;
        slow = 0;
        if (app.renderer.resolution <= LIGHT_SHARPNESS) {
          app.ticker.maxFPS = LIGHT_RATE;
          return;
        }
        app.renderer.resolution = app.renderer.resolution > 1 ? 1 : LIGHT_SHARPNESS;
        app.renderer.resize(host.clientWidth, host.clientHeight);
      };
      app.ticker.add(() => {
        if (!app.ticker.maxFPS) easeOff();
        frame(Math.min(app.ticker.elapsedMS / 1000, MAX_STEP));
      });
      host.appendChild(app.canvas);
      const sizes = new ResizeObserver(() => {
        if (!host.clientWidth) return;
        app.renderer.resize(host.clientWidth, host.clientHeight);
        app.stage.scale.set(host.clientWidth / WIDTH, host.clientHeight / HEIGHT);
        frame(0);
      });
      sizes.observe(host);
      return {
        run(moving: boolean) {
          if (moving) app.ticker.start();
          else app.ticker.stop();
          frame(0);
        },
        redraw: () => frame(0),
        destroy() {
          sizes.disconnect();
          app.destroy({ removeView: true }, { children: true });
        },
      };
    },
  };
}
