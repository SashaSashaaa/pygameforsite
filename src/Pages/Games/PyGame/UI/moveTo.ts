import { flushSync } from "react-dom";

export type Move = "open" | "close" | "forward" | "backward";

const LOAD_LIMIT = 1_500;
const START_LIMIT = 500;
let latest = 0;

async function screenReady() {
  const end = performance.now() + LOAD_LIMIT;
  while (document.querySelector(".waiting") && performance.now() < end) {
    await new Promise((resolve) => window.setTimeout(resolve, 16));
  }
}

export function moveTo(move: Move, calm: boolean, update: () => void) {
  const turn = ++latest;
  if (calm || document.hidden || !document.startViewTransition) {
    update();
    return;
  }
  const root = document.documentElement;
  root.dataset.move = move;
  delete root.dataset.arrived;
  const transition = document.startViewTransition(async () => {
    window.clearTimeout(stalled);
    flushSync(update);
    await screenReady();
    if (turn === latest) root.dataset.arrived = "";
  });
  const stalled = window.setTimeout(() => transition.skipTransition(), START_LIMIT);
  transition.ready.catch(() => undefined);
  transition.updateCallbackDone.catch(() => undefined);
  transition.finished
    .catch(() => undefined)
    .finally(() => {
      if (turn !== latest) return;
      delete root.dataset.move;
      delete root.dataset.arrived;
    });
}
