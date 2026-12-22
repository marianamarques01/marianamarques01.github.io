import { cue } from "./cue";
import { clamp, smooth, type Act, type View } from "./types";

const LINKS = 16;
const PULL_ALONE_AFTER = 3.4;

/** A cord in the dark. Pull it and the room comes on, like an old lamp would. */
export function cordAct(v: View): Act {
  const rest = () => Math.min(v.h * 0.42, 420);
  const step = () => rest() / (LINKS - 1);
  const anchorX = () => v.w * 0.5;
  const pts = Array.from({ length: LINKS }, (_, i) => {
    const x = anchorX() + Math.sin(i / 5) * 14;
    return { x, y: i * step(), px: x - i * 0.12, py: i * step() };
  });
  const knob = pts[LINKS - 1];
  let t = 0;
  let held = false;
  let tugAt = 0;
  let litAt = 0;
  let lift = 0;
  let opened = false;

  const light = () => {
    if (!litAt && cue.ready) litAt = t;
  };

  function simulate(dt: number) {
    const k = dt * 60;
    for (const p of pts) {
      const vx = (p.x - p.px) * 0.988;
      const vy = (p.y - p.py) * 0.988;
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + 0.55 * k * k;
    }
    // A hand passing by moves it.
    const dx = knob.x - v.pointer.x;
    const dy = knob.y - v.pointer.y;
    const near = Math.hypot(dx, dy);
    if (!held && v.pointer.seen && near < 46) knob.x += (dx / (near || 1)) * (46 - near) * 0.12;
    const tug = tugAt ? (t - tugAt) / 0.3 : 2;
    for (let n = 0; n < 14; n++) {
      pts[0].x = anchorX();
      pts[0].y = -lift;
      if (held) {
        knob.x = v.pointer.x;
        knob.y = Math.min(v.pointer.y, rest() + 90);
      } else if (tug < 1) {
        knob.y = rest() + 58 * Math.sin(tug * Math.PI);
      }
      for (let i = 1; i < LINKS; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const ex = b.x - a.x;
        const ey = b.y - a.y;
        const len = Math.hypot(ex, ey) || 1;
        const off = ((len - step()) / len) * 0.5;
        if (i > 1) {
          a.x += ex * off;
          a.y += ey * off;
        }
        b.x -= ex * off * (i > 1 ? 1 : 2);
        b.y -= ey * off * (i > 1 ? 1 : 2);
      }
    }
    if (held && knob.y > rest() + 34) light();
    if (tugAt && tug > 0.5) light();
  }

  function draw() {
    const { g } = v;
    const lit = litAt ? 1 : 0;
    const show = smooth(clamp((t - 0.15) / 0.7));
    g.globalAlpha = show;
    // Just enough light to find it.
    if (!lit) {
      const pulse = 0.85 + 0.15 * Math.sin(t * 2.6);
      const halo = g.createRadialGradient(knob.x, knob.y, 0, knob.x, knob.y, 190);
      halo.addColorStop(0, `rgba(190,205,230,${0.2 * pulse})`);
      halo.addColorStop(1, "rgba(190,205,230,0)");
      g.fillStyle = halo;
      g.fillRect(knob.x - 190, knob.y - 190, 380, 380);
    }
    const line = g.createLinearGradient(0, 0, 0, rest());
    line.addColorStop(0, "rgba(150,162,182,0.12)");
    line.addColorStop(1, "rgba(225,232,244,0.95)");
    g.strokeStyle = line;
    g.lineWidth = 2;
    g.lineCap = g.lineJoin = "round";
    g.beginPath();
    g.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < LINKS - 1; i++) {
      g.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[i + 1].x) / 2, (pts[i].y + pts[i + 1].y) / 2);
    }
    g.lineTo(knob.x, knob.y);
    g.stroke();
    // The pull: a small turned bell.
    const p = pts[LINKS - 2];
    g.save();
    g.translate(knob.x, knob.y);
    g.rotate(Math.atan2(knob.y - p.y, knob.x - p.x) - Math.PI / 2);
    const metal = g.createLinearGradient(-10, 0, 10, 0);
    metal.addColorStop(0, "#8b95a6");
    metal.addColorStop(0.35, "#f4f7fc");
    metal.addColorStop(1, "#5d6676");
    g.fillStyle = metal;
    g.beginPath();
    g.moveTo(-3, -4);
    g.bezierCurveTo(-4, 8, -10, 12, -10, 23);
    g.quadraticCurveTo(0, 29, 10, 23);
    g.bezierCurveTo(10, 12, 4, 8, 3, -4);
    g.closePath();
    g.fill();
    g.restore();
    g.globalAlpha = 1;
  }

  return {
    poke(kind) {
      if (litAt) return;
      if (kind === "press" && Math.hypot(knob.x - v.pointer.x, knob.y - v.pointer.y) < 60) held = true;
      else if (!tugAt) tugAt = t;
    },
    frame(dt) {
      t += dt;
      if (held && !v.pointer.down) {
        held = false;
        // A plain click on the pull counts as pulling it.
        if (!litAt && !tugAt) tugAt = t;
      }
      if (!litAt && !held && !tugAt && t > PULL_ALONE_AFTER && cue.ready) tugAt = t;
      if (tugAt && !litAt && t - tugAt > 0.3) light();

      const on = litAt ? t - litAt : -1;
      cue.lamp.x = 0.5;
      cue.lamp.y = 0.55;
      if (on >= 0) {
        // Catches, fails, catches: then stays.
        cue.power = on < 0.07 ? 0.75 : on < 0.17 ? 0.06 : on < 0.24 ? 0.9 : on < 0.38 ? 0.15 : 0.15 + 0.85 * smooth(clamp((on - 0.38) / 0.3));
        cue.wake.x = 9;
        cue.wake.strength = 0.72 * (1 - smooth(clamp((on - 1.7) / 1.4)));
        if (on > 0.4 && !opened) {
          opened = true;
          v.open();
        }
        if (on > 0.9) lift = v.h * 0.62 * smooth(clamp((on - 0.9) / 0.9)) ** 1.4;
        if (on > 3.2) v.done();
      }
      simulate(Math.min(dt, 1 / 40));
      draw();
    },
  };
}
