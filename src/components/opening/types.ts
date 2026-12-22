export type View = {
  g: CanvasRenderingContext2D;
  w: number;
  h: number;
  pointer: { x: number; y: number; down: boolean; seen: boolean };
  /** the room is lit: let the page's text in */
  open: () => void;
  /** nothing left to draw */
  done: () => void;
};
export type Act = {
  frame: (dt: number) => void;
  /** click, key or scroll */
  poke: (kind: "press" | "key" | "scroll") => void;
};
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
