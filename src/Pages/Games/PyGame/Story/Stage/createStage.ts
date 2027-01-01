import { Assets, type Texture } from "pixi.js";
import cabin from "../../assets/cabin.webp";
import descent from "../../assets/descent.webp";
import home from "../../assets/home.webp";
import station from "../../assets/station.webp";
import { openCanvas } from "../../UI/Live/openCanvas";
import { makeCabin } from "./cabin";
import { makeDescent } from "./descent";
import { makeHome } from "./home";
import { clamp } from "./parts";
import { makeStation } from "./station";
import type { Mood, Place, StageScene, StageWords } from "./types";

const FADE = 0.7;
const SETTLED = 60;

export async function createStage(host: HTMLElement, onReady: () => void) {
  const pictures = [station, home, cabin, descent];
  const [canvas] = await Promise.all([
    openCanvas(host, 1.5),
    document.fonts.load('600 20px "Oswald Variable"', "АA"),
    document.fonts.load('600 20px "Commissioner Variable"', "АA"),
  ]);
  const [stationPicture, homePicture, cabinPicture, descentPicture] = await Promise.all(pictures.map((url) => Assets.load<Texture>(url)));
  const scenes: Record<Place, StageScene> = {
    station: makeStation(stationPicture),
    home: makeHome(homePicture, stationPicture),
    cabin: makeCabin(cabinPicture),
    descent: makeDescent(descentPicture),
  };
  let place: Place | null = null;
  let mood: Mood = "alive";
  let time = 0;
  let clock = 0;
  let calm = false;

  Object.values(scenes).forEach(({ view }) => {
    view.alpha = 0;
    view.visible = false;
    canvas.stage.addChild(view);
  });

  const player = canvas.play((step) => {
    time += step;
    clock += step;
    for (const [name, { view, update }] of Object.entries(scenes)) {
      const active = name === place;
      view.alpha = calm ? Number(active) : clamp(view.alpha + (active ? step : -step) / FADE);
      view.visible = view.alpha > 0;
      if (active) update(mood, calm ? SETTLED : time, clock);
    }
  });

  return {
    show(nextPlace: Place, nextMood: Mood, still: boolean) {
      if (place === null) {
        scenes[nextPlace].view.alpha = 1;
        onReady();
      }
      if (nextPlace !== place || nextMood !== mood) time = 0;
      place = nextPlace;
      mood = nextMood;
      calm = still;
      player.run(!calm);
    },
    setWords(words: StageWords) {
      Object.values(scenes).forEach((scene) => scene.setWords?.(words));
      player.redraw();
    },
    destroy: player.destroy,
  };
}
