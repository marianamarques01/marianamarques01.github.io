import type { Project } from "@/data/content";

export type Cut = { src: string; width: number; height: number };

export type World = {
  id: Project["id"];
  cut: Cut;
  /** light the product's own screen throws into the room, 0..1 rgb */
  glow: [number, number, number];
};

const cut = (id: string, width: number, height: number): Cut => ({ src: `/work/cut/${id}.webp`, width, height });

export const lineup = cut("lineup", 2616, 892);
/** the same picture with every screen switched off */
export const lineupOff = cut("lineup-off", 2616, 892);

export const worlds: World[] = [
  { id: "avaliza", cut: cut("avaliza", 1800, 1051), glow: [0.62, 0.78, 0.7] },
  { id: "miniconsole", cut: cut("miniconsole", 985, 1480), glow: [0.16, 0.5, 0.85] },
  { id: "speak", cut: cut("speak", 1706, 1114), glow: [0.72, 0.32, 0.32] },
  { id: "broto", cut: cut("broto", 1800, 1009), glow: [0.1, 0.55, 0.4] },
  { id: "fazenda", cut: cut("fazenda", 1800, 1009), glow: [0.62, 0.52, 0.22] },
  { id: "sws-prospeccao", cut: cut("sws-prospeccao", 1800, 1085), glow: [0.5, 0.68, 0.74] },
  { id: "desenvolve", cut: cut("desenvolve", 1800, 980), glow: [0.42, 0.22, 0.8] },
  { id: "reppub", cut: cut("reppub", 1706, 1082), glow: [0.12, 0.5, 0.58] },
  { id: "collectycard", cut: cut("collectycard", 1192, 1163), glow: [0.8, 0.42, 0.5] },
];

export const worldOf = (id: string) => worlds.find((w) => w.id === id);

export const glowCss = (w: World) => `rgb(${w.glow.map((c) => Math.round(c * 255)).join(" ")})`;
