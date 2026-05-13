import { PromptItem } from "./types";

export function hsbToCss(h: number, s: number, b: number) {
  return `hsl(${h} ${(s / 100) * 100}% ${(b / 100) * 50 + 25}%)`;
}

export function hueDistance(a: number, b: number) {
  const d = Math.abs(a - b);
  return Math.min(d, 360 - d);
}

export function scoreColor(input: { h: number; s: number; b: number }, target: { h: number; s: number; b: number }) {
  const hErr = hueDistance(input.h, target.h) / 180;
  const sErr = Math.abs(input.s - target.s) / 100;
  const bErr = Math.abs(input.b - target.b) / 100;

  const weighted = hErr * 0.5 + sErr * 0.25 + bErr * 0.25;
  const score = Math.max(0, +(10 * (1 - weighted)).toFixed(1));

  const largest = [
    { key: "hue", value: hErr },
    { key: "saturation", value: sErr },
    { key: "brightness", value: bErr },
  ].sort((a, b) => b.value - a.value)[0].key;

  return { score, hErr: Math.round(hErr * 180), sErr: Math.round(sErr * 100), bErr: Math.round(bErr * 100), largest };
}

export function pickPrompts(prompts: PromptItem[], styleId: string, count: number) {
  const filtered = styleId === "random-mix" ? prompts : prompts.filter((p) => p.styleId === styleId);
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

export const styleNameMap: Record<string,string> = {
  "classic-cartoons": "Classic Cartoons",
  "anime-icons": "Anime Icons",
  "superhero-toons": "Superhero Toons",
  "retro-80s": "Retro 80s",
  "retro-90s": "Retro 90s",
  "mascot-characters": "Mascot Characters",
  "video-game-toons": "Video Game Toons",
  "random-mix": "Random Mix"
};
