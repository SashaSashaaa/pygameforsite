import { Assets, type Container, type Texture } from "pixi.js";
import { openCanvas } from "./openCanvas";

export type LiveState = { solved: number; done: boolean };
export type LiveTime = { clock: number; sinceSolved: number; sinceDone: number };
export type LiveScene = { view: Container; update: (state: LiveState, time: LiveTime) => void };
export type MakeLive = (picture: Texture) => LiveScene;

const LONG_AGO = 60;

export async function createLive(host: HTMLElement, image: string, make: MakeLive, first: LiveState) {
  const [canvas, picture] = await Promise.all([openCanvas(host, 1), Assets.load<Texture>(image)]);
  const { view, update } = make(picture);
  const time: LiveTime = { clock: LONG_AGO, sinceSolved: LONG_AGO, sinceDone: LONG_AGO };
  let state = first;
  canvas.stage.addChild(view);

  const player = canvas.play((step) => {
    time.clock += step;
    time.sinceSolved += step;
    time.sinceDone += step;
    update(state, time);
  });

  return {
    show(next: LiveState, calm: boolean) {
      if (calm) time.sinceSolved = time.sinceDone = LONG_AGO;
      else {
        if (next.solved > state.solved) time.sinceSolved = 0;
        if (next.done && !state.done) time.sinceDone = 0;
      }
      state = next;
      player.run(!calm);
    },
    pause: () => player.run(false),
    destroy: player.destroy,
  };
}
