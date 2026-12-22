export type View = {
  w: number;
  h: number;
  pointer: { x: number; y: number; seen: boolean };
  /** the greeting has been read */
  hush: () => void;
  /** the room is lit: let the page's text in */
  open: () => void;
  /** nothing left to draw */
  done: () => void;
};
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
