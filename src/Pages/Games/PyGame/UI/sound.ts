import airlock from "../assets/sounds/airlock.m4a";
import bubbles from "../assets/sounds/bubbles.m4a";
import call from "../assets/sounds/call.m4a";
import current from "../assets/sounds/current.m4a";
import drain from "../assets/sounds/drain.m4a";
import drop from "../assets/sounds/drop.m4a";
import finish from "../assets/sounds/finish.m4a";
import fit from "../assets/sounds/fit.m4a";
import next from "../assets/sounds/next.m4a";
import press from "../assets/sounds/press.m4a";
import right from "../assets/sounds/right.m4a";
import sea from "../assets/sounds/sea.m4a";
import signal from "../assets/sounds/signal.m4a";
import station from "../assets/sounds/station.m4a";
import steam from "../assets/sounds/steam.m4a";
import wrong from "../assets/sounds/wrong.m4a";

const files = { airlock, bubbles, call, current, drain, drop, finish, fit, next, press, right, sea, signal, station, steam, wrong };
const LOUDNESS = 1.6;
const SEAM = 0.8;
const LOOP_FADE = 1.2;

export type SoundName = keyof typeof files;

let context: AudioContext | null = null;
let master: GainNode | null = null;
let level = 0;
let wanted: SoundName | null = null;
let loop: { name: SoundName; gain: GainNode; source: AudioBufferSourceNode } | null = null;
const buffers = new Map<SoundName, Promise<AudioBuffer>>();

function load(name: SoundName, audio: AudioContext) {
  const ready = buffers.get(name);
  if (ready) return ready;
  const loading = fetch(files[name])
    .then((response) => response.arrayBuffer())
    .then((data) => audio.decodeAudioData(data));
  loading.catch(() => buffers.delete(name));
  buffers.set(name, loading);
  return loading;
}

function seamless(sound: AudioBuffer, audio: AudioContext) {
  const seam = Math.floor(SEAM * sound.sampleRate);
  const length = sound.length - seam;
  const ring = audio.createBuffer(sound.numberOfChannels, length, sound.sampleRate);
  for (let channel = 0; channel < sound.numberOfChannels; channel++) {
    const from = sound.getChannelData(channel);
    const to = ring.getChannelData(channel);
    to.set(from.subarray(0, length));
    for (let index = 0; index < seam; index++) {
      const turn = ((index / seam) * Math.PI) / 2;
      to[index] = from[index] * Math.sin(turn) + from[length + index] * Math.cos(turn);
    }
  }
  return ring;
}

function stopLoop() {
  if (!loop || !context) return;
  loop.gain.gain.setTargetAtTime(0, context.currentTime, LOOP_FADE / 3);
  loop.source.stop(context.currentTime + LOOP_FADE * 2);
  loop = null;
}

async function startLoop() {
  const audio = context;
  const name = wanted;
  if (!audio || !master || loop?.name === name) return;
  stopLoop();
  if (!name) return;
  const sound = await load(name, audio);
  if (audio !== context || wanted !== name || loop) return;
  const source = audio.createBufferSource();
  const gain = audio.createGain();
  source.buffer = seamless(sound, audio);
  source.loop = true;
  gain.gain.setValueAtTime(0, audio.currentTime);
  gain.gain.setTargetAtTime(1, audio.currentTime, LOOP_FADE / 3);
  source.connect(gain).connect(master);
  source.start();
  loop = { name, gain, source };
}

export function wakeSound() {
  if (!context) {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = level;
    master.connect(context.destination);
    (Object.keys(files) as SoundName[]).forEach((name) => load(name, context!).catch(() => undefined));
    startLoop().catch(() => undefined);
  }
  if (context.state === "suspended" && !document.hidden) context.resume().catch(() => undefined);
}

export function pauseSound() {
  context?.suspend().catch(() => undefined);
}

export function closeSound() {
  context?.close().catch(() => undefined);
  context = master = loop = null;
  buffers.clear();
}

export function setSoundLevel(volume: number) {
  level = (volume / 100) * LOUDNESS;
  if (context && master) master.gain.setTargetAtTime(level, context.currentTime, 0.05);
}

export function setLoop(name: SoundName | null) {
  wanted = name;
  startLoop().catch(() => undefined);
}

export function playSound(name: SoundName) {
  const audio = context;
  if (!audio || !level || audio.state !== "running") return;
  load(name, audio)
    .then((sound) => {
      if (audio !== context || !master) return;
      const source = audio.createBufferSource();
      source.buffer = sound;
      source.connect(master);
      source.start();
    })
    .catch(() => undefined);
}
