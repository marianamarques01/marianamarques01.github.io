/** What the opening tells the room to do. One opening, one room: a plain object is enough. */
export const cue = {
  /** the opening is in charge of the light */
  active: false,
  /** the room has its picture and can be lit */
  ready: false,
  /** 0..1, main power */
  power: 0,
  /** lamp position in screen fractions */
  lamp: { x: 0.5, y: 0.5 },
  /** everything left of `x` is lit with `strength` */
  wake: { x: -1, strength: 0 },
};
