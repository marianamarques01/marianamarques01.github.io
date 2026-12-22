import { mix, smooth } from "./types";

export type V3 = [number, number, number];
/** Tapered bone: from, radius, to, radius. */
export type Bone = [...V3, number, ...V3, number];

/** Bones per part; the shader loops over these same counts. */
export const TORSO = 6;
export const TAIL = 12;
export const LEG = 4;
export const BONES = TORSO + TAIL + LEG * 4;

const REACH = 0.27;
const STANCE = 0.62;
const STRIDE = (REACH * 2) / STANCE;

const bone = (a: V3, ra: number, b: V3, rb: number): Bone => [...a, ra, ...b, rb];

/** Middle joint of a two-bone limb; `side` picks which way it bends. */
function joint(a: V3, b: V3, l1: number, l2: number, side: number): V3 {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.001);
  const k = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - k * k)) * side;
  return [a[0] + (dx * k - dy * h) / d, a[1] + (dy * k + dx * h) / d, mix(a[2], b[2], 0.5)];
}

/**
 * The walk, in cat units: feet at y 0, shoulder near y 0.85, moving along +x, z towards us.
 * A foot on the ground travels back exactly as fast as the body goes forward, so it never slides.
 */
export function bodyOf(walked: number, moving: number, time: number) {
  const cycle = walked / STRIDE;
  const wave = Math.sin(cycle * Math.PI * 4) * moving;
  const bob = wave * 0.012 + Math.sin(time * 1.9) * 0.004;
  const legs: Bone[][] = [];
  const paws: V3[] = [];

  const foot = (offset: number) => {
    const p = (((cycle + offset) % 1) + 1) % 1;
    if (p < STANCE) return { x: mix(REACH, -REACH, p / STANCE) * moving, y: 0, load: 1 };
    const s = (p - STANCE) / (1 - STANCE);
    return { x: mix(-REACH, REACH, smooth(s)) * moving, y: Math.sin(s * Math.PI) * 0.12 * moving, load: 1 - Math.sin(s * Math.PI) };
  };
  const hind = (offset: number, z: number) => {
    const f = foot(offset);
    const hip: V3 = [-0.52, 0.72 + bob, z];
    const paw: V3 = [-0.6 + f.x, 0.052 + f.y, z * 0.78];
    const hock: V3 = [paw[0] - 0.12, paw[1] + 0.21, z * 0.86];
    const knee = joint(hip, hock, 0.33, 0.31, 1);
    paws.push([paw[0] + 0.04, f.y, paw[2]]);
    legs.push([
      bone(hip, 0.17, knee, 0.1),
      bone(knee, 0.1, hock, 0.048),
      bone(hock, 0.048, paw, 0.044),
      bone(paw, 0.05, [paw[0] + 0.085, paw[1] - 0.004, paw[2]], 0.046),
    ]);
  };
  const front = (offset: number, z: number) => {
    const f = foot(offset);
    const top: V3 = [0.4, 0.74 + bob, z];
    const paw: V3 = [0.46 + f.x, 0.05 + f.y, z * 0.72];
    const elbow = joint(top, paw, 0.36, 0.38, -1);
    const wrist: V3 = [paw[0] - 0.015, paw[1] + 0.1, paw[2]];
    paws.push([paw[0] + 0.03, f.y, paw[2]]);
    legs.push([
      bone(top, 0.125, elbow, 0.074),
      bone(elbow, 0.07, wrist, 0.047),
      bone(wrist, 0.047, paw, 0.046),
      bone(paw, 0.05, [paw[0] + 0.075, paw[1] - 0.003, paw[2]], 0.046),
    ]);
    return f.load;
  };
  hind(0, 0.13);
  const nearLoad = front(0.25, 0.105);
  hind(0.5, -0.13);
  const farLoad = front(0.75, -0.105);

  // The shoulder blade over a loaded leg rides up: that roll is what makes a walk feline.
  const blade = (load: number, z: number): Bone => {
    const y = 0.9 - bob + (load - 0.5) * 0.045 * moving;
    return bone([0.31, y, z], 0.085, [0.42, y + 0.015, z], 0.08);
  };
  const torso: Bone[] = [
    bone([-0.56, 0.79 + bob, 0], 0.175, [-0.22, 0.79, 0], 0.18),
    bone([-0.22, 0.79, 0], 0.18, [0.12, 0.76, 0], 0.195),
    bone([0.12, 0.76, 0], 0.195, [0.44, 0.79 - bob, 0], 0.2),
    bone([0.46, 0.86 - bob, 0], 0.17, [0.74, 1.08 + bob, 0], 0.135),
    blade(nearLoad, 0.075),
    blade(farLoad, -0.075),
  ];

  // Tail up with a hooked tip: a cat that is glad to see you.
  const at = (t: number): V3 => {
    const lag = Math.sin(time * 2.1 - t * 2.4);
    const u = 1 - t;
    const x = u * u * u * -0.68 + 3 * u * u * t * -1.08 + 3 * u * t * t * -0.92 + t * t * t * -1.3;
    const y = u * u * u * 0.86 + 3 * u * u * t * 0.8 + 3 * u * t * t * 1.62 + t * t * t * 1.6;
    return [x + lag * 0.09 * t, y + bob, Math.sin(time * 1.6 - t * 2) * 0.13 * t];
  };
  const tail = Array.from({ length: TAIL }, (_, i) =>
    bone(at(i / TAIL), mix(0.062, 0.036, i / TAIL), at((i + 1) / TAIL), mix(0.062, 0.036, (i + 1) / TAIL)),
  );
  return { bones: [...torso, ...tail, ...legs.flat()], paws, head: [0.87, 1.17 + bob * 1.4, 0] as V3 };
}

/** Sitting on the floor, tail wrapped round to the front paws, its tip restless. */
export function sittingBody(time: number) {
  const breath = Math.sin(time * 1.7) * 0.006;
  const torso: Bone[] = [
    bone([-0.25, 0.23, 0], 0.225, [-0.08, 0.42, 0], 0.215 + breath),
    bone([-0.08, 0.42, 0], 0.215 + breath, [0.09, 0.62, 0], 0.19 + breath),
    bone([0.09, 0.62, 0], 0.19 + breath, [0.18, 0.76, 0], 0.17),
    bone([0.18, 0.78, 0], 0.155, [0.32, 1.0 + breath, 0], 0.13),
    bone([0.08, 0.72, 0.07], 0.08, [0.14, 0.8, 0.07], 0.075),
    bone([0.08, 0.72, -0.07], 0.08, [0.14, 0.8, -0.07], 0.075),
  ];
  const at = (t: number): V3 => {
    const u = 1 - t;
    const flick = (Math.sin(time * 1.5) * 0.5 + 0.5) * t ** 5;
    const curve = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
    return [curve(-0.42, -0.98, -0.5, 0.2) - flick * 0.06, curve(0.08, 0.06, 0.055, 0.05) + flick * 0.12, curve(0, 0.3, 0.72, 0.42)];
  };
  const tail = Array.from({ length: TAIL }, (_, i) =>
    bone(at(i / TAIL), mix(0.06, 0.034, i / TAIL), at((i + 1) / TAIL), mix(0.06, 0.034, (i + 1) / TAIL)),
  );
  const hind = (s: number): Bone[] => [
    bone([-0.2, 0.25, 0.13 * s], 0.18, [0.08, 0.24, 0.2 * s], 0.12),
    bone([0.08, 0.22, 0.2 * s], 0.11, [-0.08, 0.06, 0.2 * s], 0.052),
    bone([-0.08, 0.055, 0.2 * s], 0.052, [0.17, 0.05, 0.2 * s], 0.05),
    bone([0.17, 0.05, 0.2 * s], 0.052, [0.22, 0.048, 0.2 * s], 0.048),
  ];
  const front = (s: number): Bone[] => [
    bone([0.17, 0.66, 0.085 * s], 0.115, [0.2, 0.42, 0.085 * s], 0.074),
    bone([0.2, 0.42, 0.085 * s], 0.07, [0.27, 0.13, 0.075 * s], 0.048),
    bone([0.27, 0.13, 0.075 * s], 0.048, [0.29, 0.05, 0.075 * s], 0.048),
    bone([0.29, 0.05, 0.075 * s], 0.052, [0.36, 0.047, 0.075 * s], 0.047),
  ];
  return {
    bones: [...torso, ...tail, ...hind(1), ...front(1), ...hind(-1), ...front(-1)],
    paws: [[0.1, 0, 0.2], [0.3, 0, 0.08], [0.1, 0, -0.2], [0.3, 0, -0.08]] as V3[],
    head: [0.4, 1.17 + breath * 1.5, 0] as V3,
  };
}

/** Lying on the floor, chin on its paws, tail curled round. `wake` lifts the head. */
export function nappingBody(time: number, wake: number) {
  const breath = Math.sin(time * 1.25) * 0.012;
  const lift = 0.36 * wake;
  const torso: Bone[] = [
    bone([-0.5, 0.21, 0], 0.205, [-0.2, 0.25, 0], 0.215 + breath),
    bone([-0.2, 0.25, 0], 0.215 + breath, [0.12, 0.24, 0], 0.21 + breath),
    bone([0.12, 0.24, 0], 0.21 + breath, [0.36, 0.23, 0], 0.18),
    bone([0.34, 0.25 + lift * 0.2, 0], 0.165, [0.6, 0.27 + lift * 0.85, 0], 0.13),
    bone([0.2, 0.36, 0.08], 0.075, [0.3, 0.35, 0.08], 0.07),
    bone([0.2, 0.36, -0.08], 0.075, [0.3, 0.35, -0.08], 0.07),
  ];
  const at = (t: number): V3 => {
    const u = 1 - t;
    const curve = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
    const flick = (Math.sin(time * 1.5) * 0.5 + 0.5) * t ** 5 * (0.25 + wake);
    return [curve(-0.64, -1.12, -0.7, 0.05) - flick * 0.06, curve(0.13, 0.06, 0.055, 0.05) + flick * 0.12, curve(0, 0.3, 0.74, 0.5)];
  };
  const tail = Array.from({ length: TAIL }, (_, i) =>
    bone(at(i / TAIL), mix(0.06, 0.034, i / TAIL), at((i + 1) / TAIL), mix(0.06, 0.034, (i + 1) / TAIL)),
  );
  const hind = (s: number): Bone[] => [
    bone([-0.44, 0.22, 0.12 * s], 0.175, [-0.16, 0.16, 0.2 * s], 0.115),
    bone([-0.16, 0.15, 0.2 * s], 0.1, [-0.34, 0.06, 0.22 * s], 0.052),
    bone([-0.34, 0.055, 0.22 * s], 0.05, [-0.08, 0.05, 0.23 * s], 0.05),
    bone([-0.08, 0.05, 0.23 * s], 0.052, [-0.02, 0.048, 0.23 * s], 0.048),
  ];
  const front = (s: number): Bone[] => [
    bone([0.32, 0.2, 0.09 * s], 0.11, [0.38, 0.07, 0.12 * s], 0.066),
    bone([0.38, 0.065, 0.12 * s], 0.06, [0.72, 0.052, 0.085 * s], 0.05),
    bone([0.72, 0.052, 0.085 * s], 0.05, [0.86, 0.05, 0.08 * s], 0.05),
    bone([0.86, 0.05, 0.08 * s], 0.053, [0.92, 0.048, 0.08 * s], 0.048),
  ];
  return {
    bones: [...torso, ...tail, ...hind(1), ...front(1), ...hind(-1), ...front(-1)],
    paws: [[-0.2, 0, 0.2], [0.6, 0, 0.09], [-0.2, 0, -0.2], [0.6, 0, -0.09]] as V3[],
    head: [0.73, 0.3 + breath * 0.5 + lift, 0] as V3,
  };
}
