import { bodyOf } from "./catBody";
import type { CatRenderer } from "./catRender";
import { cue } from "./cue";
import { clamp, mix, smooth, type View } from "./types";

const AZIMUTH = 0.42;
/** when the camera starts to back off: the greeting has been read by then */
const READ = 2.1;
const ramp = (t: number, from: number, length: number) => smooth(clamp((t - from) / length));

/** Two eyes in the dark; then the cat crosses the room and the light follows it in. */
export function catAct(v: View, cat: CatRenderer) {
  let t = 0;
  let hurried = false;
  let walked = 0;
  let hushed = false;
  let opened = false;
  let fade = 0;
  let pupil = 1;
  const gaze = { x: 0, y: 0 };

  return {
    /** Skipping does not cut the scene, it lets the room in at once. */
    hurry() {
      hurried = true;
    },
    frame(dt: number) {
      t += dt * (hurried ? 2.4 : 1);
      const { w, h } = v;
      const tall = w < 760;
      const size = Math.min(h * 0.27, w * 0.34);
      const across = size * Math.cos(AZIMUTH);

      if (!hushed && t > READ - 0.1) {
        hushed = true;
        v.hush();
      }

      const back = ramp(t, READ, 1);
      const unit = Math.exp(mix(Math.log(Math.min(w * 1.15, h * 1.2)), Math.log(size), back));
      const stride = cue.ready ? ramp(t, READ + 0.75, 0.7) : 0;
      walked += stride * (tall ? 1.5 : 2.05) * dt * (hurried ? 2 : 1);

      const body = bodyOf(walked, stride, t);
      const x = (tall ? 0.34 : 0.24) * w + (walked - 0.8) * across;
      const front = x / w;
      const floor = h * (tall ? 0.835 : 0.93);

      // It watches you first, minds its way, and looks back once from the middle of the room.
      const glance = ramp(front, 0.36, 0.1) * (1 - ramp(front, 0.66, 0.12));
      const ahead = ramp(t, READ + 0.55, 0.7) * (1 - glance * 0.85);
      const yaw = mix(AZIMUTH, 1.22, ahead) + (1 - ahead) * gaze.x * 0.16;
      const pitch = 0.06 - gaze.y * 0.07 * (1 - ahead);

      const headX = mix(w * 0.5, x + body.head[0] * across, back);
      const headY = mix(h * 0.42, floor - body.head[1] * size, back);
      const seesYou = v.pointer.seen;
      const goalX = seesYou ? clamp((v.pointer.x - headX) / (w * 0.22), -1, 1) : Math.sin(t * 1.7) * 0.45;
      const goalY = seesYou ? clamp((headY - v.pointer.y) / (h * 0.25), -1, 1) : 0;
      const chase = 1 - Math.exp(-dt * 9);
      gaze.x += (goalX * (1 - ahead) - gaze.x) * chase;
      gaze.y += (goalY * (1 - ahead) - gaze.y) * chase;
      const blink = (at: number, length: number) => 1 - smooth(clamp(1.35 - Math.abs(t - at) / (length / 2)));
      // The slow blink while looking back is how a cat says it trusts you.
      const slow = 1 - 0.85 * ramp(front, 0.47, 0.05) * (1 - ramp(front, 0.55, 0.05));
      const lid = ramp(t, 0.2, 0.45) * blink(1.25, 0.22) * blink(READ + 0.9, 0.2) * slow;

      cue.power = cue.ready ? ramp(t, READ + 0.7, 0.7) : 0;
      pupil += (mix(1, 0.12, cue.power) - pupil) * (1 - Math.exp(-dt * 3.5));
      // The light walks in right behind the tail.
      cue.lamp.x = clamp(front, 0, 1.05);
      cue.lamp.y = 0.72;
      cue.wake.x = front + 0.1;
      if (!opened && cue.ready && (front > 0.45 || hurried)) {
        opened = true;
        v.open();
      }
      const gone = x - 1.6 * size > w;
      if (gone) fade += dt;
      cue.wake.strength = 0.68 * (1 - ramp(fade, 0.2, 1.3));
      if (gone) {
        cat.clear();
        if (fade > 1.6) v.done();
        return;
      }

      cat.draw(
        {
          ...body,
          azimuth: AZIMUTH,
          ground: true,
          yaw,
          pitch,
          gaze,
          lid,
          pupil,
          seen: ramp(back, 0.25, 0.7),
          lamp: cue.power,
          time: t,
          anchor: body.head,
          x: headX,
          y: headY,
          unit,
        },
        dt,
      );
    },
  };
}
