import { flushSync } from "react-dom";

export type Move = "open" | "close" | "forward" | "backward";

const LOAD_LIMIT = 1_500;
const START_LIMIT = 500;

async function screenReady() {
  const end = performance.now() + LOAD_LIMIT;
  while (document.querySelector(".waiting") && performance.now() < end) {
    await new Promise((resolve) => window.setTimeout(resolve, 16));
  }
}

export function moveTo(move: Move, calm: boolean, update: () => void) {
  if (calm || document.hidden || !document.startViewTransition) {
    update();
    return;
  }
  const root = document.documentElement;
  root.dataset.move = move;
  const transition = document.startViewTransition(async () => {
    window.clearTimeout(stalled);
    flushSync(update);
    await screenReady();
  });
  const stalled = window.setTimeout(() => transition.skipTransition(), START_LIMIT);
  transition.ready.catch(() => undefined);
  transition.updateCallbackDone.catch(() => undefined);
  transition.finished
    .catch(() => undefined)
    .finally(() => {
      if (root.dataset.move === move) delete root.dataset.move;
    });
}
