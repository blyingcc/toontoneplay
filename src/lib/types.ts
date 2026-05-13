export type Mode = "recall" | "practice" | "flashcard";

export interface HSBColor {
  hex: string;
  h: number;
  s: number;
  b: number;
}

export interface Region {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PromptItem {
  promptId: string;
  assetId: string;
  styleId: string;
  targetPart: string;
  question: string;
  targetRegion: Region;
  targetColor: HSBColor;
}

export interface StyleItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  enabled: boolean;
}
