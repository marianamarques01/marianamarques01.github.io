/*
 * A sitting cat described as a signed distance field, ray-marched once per character cell.
 * Output is a grid of characters picked from a long density ramp, so it reads like a
 * photo made of letters rather than a line drawing.
 */

export const RAMP = " .,:;-~=+*cxoO0#%@";

/** 0 empty · 1 fur · 2 eye · 3 pink (nose, inner ear) */
export type CatGrid = { cols: number; rows: number; ch: string[]; kind: Uint8Array };

export type CatPose = {
  yaw: number;
  pitch: number;
  headYaw: number;
  headPitch: number;
  tail: number;
  blink: boolean;
  /** light backgrounds: lit fur gets sparse glyphs instead of dense ones */
  invert?: boolean;
};

export const DEFAULT_POSE: CatPose = {
  yaw: 0.38,
  pitch: 0.06,
  headYaw: -0.12,
  headPitch: 0.04,
  tail: 0,
  blink: false,
};

const NX = 0;
const NY = 0.0;
const NZ = 0.05;

let hc = 1, hs = 0, pc = 1, ps = 0, tailSway = 0;

const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
};

function sdEll(x: number, y: number, z: number, rx: number, ry: number, rz: number) {
  const k0 = Math.hypot(x / rx, y / ry, z / rz);
  const k1 = Math.hypot(x / (rx * rx), y / (ry * ry), z / (rz * rz));
  return (k0 * (k0 - 1)) / (k1 || 1e-6);
}

function sdCap(
  px: number, py: number, pz: number,
  ax: number, ay: number, az: number,
  bx: number, by: number, bz: number,
  r1: number, r2: number,
) {
  const pax = px - ax, pay = py - ay, paz = pz - az;
  const bax = bx - ax, bay = by - ay, baz = bz - az;
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz)));
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - (r1 + (r2 - r1) * h);
}

/** world (object) point → head-local point */
let lx = 0, ly = 0, lz = 0;
function toHead(x: number, y: number, z: number) {
  const dx = x - NX, dy = y - NY, dz = z - NZ;
  const x1 = dx * hc - dz * hs;
  const z1 = dx * hs + dz * hc;
  const y2 = dy * pc - z1 * ps;
  const z2 = dy * ps + z1 * pc;
  lx = x1 + NX;
  ly = y2 + NY;
  lz = z2 + NZ;
}

function sdHead(x: number, y: number, z: number) {
  const ax = Math.abs(x);
  let d = sdEll(x, y - 0.32, z - 0.1, 0.64, 0.48, 0.47);
  // cheeks
  d = smin(d, sdEll(ax - 0.3, y - 0.17, z - 0.14, 0.3, 0.23, 0.32), 0.12);
  // ears (flattened in z)
  const ear = sdCap(ax, y, z * 1.6, 0.32, 0.6, 0.02, 0.5, 0.98, -0.04, 0.2, 0.03) / 1.6;
  d = smin(d, ear, 0.07);
  // muzzle
  d = smin(d, sdEll(x, y - 0.17, z - 0.45, 0.17, 0.11, 0.1), 0.07);
  return d;
}

function scene(x: number, y: number, z: number) {
  const ax = Math.abs(x);
  let d = sdEll(x, y + 0.62, z, 0.66, 0.74, 0.54);
  d = smin(d, sdEll(ax - 0.36, y + 1.0, z + 0.05, 0.38, 0.38, 0.42), 0.14);
  d = smin(d, sdCap(ax, y, z, 0.2, -0.4, 0.27, 0.19, -1.28, 0.34, 0.12, 0.105), 0.1);
  d = smin(d, sdEll(ax - 0.19, y + 1.33, z - 0.4, 0.14, 0.075, 0.16), 0.06);
  // tail curling round the front
  d = smin(d, sdCap(x, y, z, 0.45, -1.25, -0.25, 0.95, -1.3, 0.05, 0.1, 0.09), 0.08);
  d = Math.min(d, sdCap(x, y, z, 0.95, -1.3, 0.05, 1.0 + tailSway * 0.5, -1.27, 0.42, 0.09, 0.085));
  d = Math.min(d, sdCap(x, y, z, 1.0 + tailSway * 0.5, -1.27, 0.42, 0.72 + tailSway, -1.22 + Math.abs(tailSway) * 0.3, 0.62, 0.085, 0.07));
  toHead(x, y, z);
  return smin(d, sdHead(lx, ly, lz), 0.16);
}

export function renderCat(cols: number, rows: number, pose: CatPose): CatGrid {
  hc = Math.cos(pose.headYaw);
  hs = Math.sin(pose.headYaw);
  pc = Math.cos(pose.headPitch);
  ps = Math.sin(pose.headPitch);
  tailSway = pose.tail;
  const cy = Math.cos(pose.yaw), sy = Math.sin(pose.yaw);
  const cp = Math.cos(pose.pitch), sp = Math.sin(pose.pitch);
  const toObj = (x: number, y: number, z: number): [number, number, number] => {
    const y1 = y * cp + z * sp;
    const z1 = -y * sp + z * cp;
    return [x * cy - z1 * sy, y1, x * sy + z1 * cy];
  };

  const H = 2.95;
  const W = (H * cols) / (rows * 2);
  const [dx, dy, dz] = toObj(0, 0, -1);
  const [vx, vy, vz] = toObj(0, 0, 1);
  const ll = Math.hypot(-0.55, 0.6, 0.75);
  const [Lx, Ly, Lz] = toObj(-0.55 / ll, 0.6 / ll, 0.75 / ll);

  const ch: string[] = new Array(cols * rows).fill(" ");
  const kind = new Uint8Array(cols * rows);
  const e = 0.004;

  for (let r = 0; r < rows; r++) {
    const wy = (0.5 - (r + 0.5) / rows) * H - 0.12;
    for (let c = 0; c < cols; c++) {
      const wx = ((c + 0.5) / cols - 0.5) * W + 0.1;
      if (Math.hypot(wx, wy + 0.2) > 1.85) continue;
      const [ox, oy, oz] = toObj(wx, wy, 4);
      let t = 2;
      let hit = false;
      let px = 0, py = 0, pz = 0;
      for (let i = 0; i < 72; i++) {
        px = ox + dx * t;
        py = oy + dy * t;
        pz = oz + dz * t;
        const d = scene(px, py, pz);
        if (d < 0.002) {
          hit = true;
          break;
        }
        t += d * 0.85;
        if (t > 6.2) break;
      }
      if (!hit) continue;

      // tetrahedral normal
      const a = scene(px + e, py - e, pz - e);
      const b = scene(px - e, py - e, pz + e);
      const cc = scene(px - e, py + e, pz - e);
      const dd = scene(px + e, py + e, pz + e);
      let nx = a - b - cc + dd, ny = -a - b + cc + dd, nz = -a + b - cc + dd;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;

      const diff = Math.max(0, nx * Lx + ny * Ly + nz * Lz);
      const facing = Math.max(0, nx * vx + ny * vy + nz * vz);
      const ao = Math.min(1, Math.max(0, scene(px + nx * 0.09, py + ny * 0.09, pz + nz * 0.09) / 0.09));
      let lum = (0.16 + 0.7 * diff) * (0.6 + 0.4 * ao) + 0.22 * (1 - facing) ** 3;

      const k = r * cols + c;
      kind[k] = 1;

      // materials in head space
      toHead(px, py, pz);
      const hx = Math.abs(lx) - 0.23, hy = ly - 0.38, hz = lz - 0.5;
      const eyeD = Math.hypot(hx / 0.125, hy / 0.1, hz / 0.14);
      if (lz > 0.3 && eyeD < 1) {
        if (pose.blink) {
          lum = Math.abs(hy) < 0.02 ? 0.95 : 0.04;
        } else if (Math.abs(hx) < 0.022) {
          ch[k] = " ";
          kind[k] = 0;
          continue;
        } else {
          kind[k] = 2;
          lum = 0.55 + 0.45 * diff;
        }
      } else if (Math.hypot(lx, (ly - 0.24) * 1.3, lz - 0.54) < 0.055) {
        kind[k] = 3;
        lum = 0.7;
      } else if (Math.abs(lx) > 0.28 && ly > 0.68 && lz > 0.02 && facing > 0.35) {
        kind[k] = 3;
        lum *= 0.8;
      }

      if (pose.invert && kind[k] === 1) lum = 1 - lum * 0.92;
      const idx = 1 + Math.floor(Math.min(1, Math.max(0, lum)) * (RAMP.length - 2));
      ch[k] = RAMP[idx];
    }
  }
  return { cols, rows, ch, kind };
}

export const CAT_COLORS = ["", "#e9e5dc", "#d9c766", "#e7a1a8"];
