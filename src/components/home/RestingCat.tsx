"use client";

import { useEffect, useRef } from "react";
import { nappingBody, sittingBody } from "@/components/opening/catBody";
import { CatRenderer } from "@/components/opening/catRender";
import { clamp, smooth } from "@/components/opening/types";

/** `tall` is the canvas height in cat units and matches .cat--sit / .cat--nap in globals.css; `x`, `y` place the anchor in it. */
const poses = {
  sit: { azimuth: 0.78, tall: 2.4, x: 0.64, y: 0.6 },
  nap: { azimuth: 0.5, tall: 2, x: 0.371, y: 1.15 },
};

/**
 * The cat from the opening again. Sitting, it watches the cursor and a click gets a slow blink;
 * napping, it wakes when you come near.
 */
export default function RestingCat({ pose }: { pose: keyof typeof poses }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.createElement("canvas");
    let cat: CatRenderer | null = null;
    let raf = 0;
    let last = 0;
    let t = 0;
    let petted = -9;
    let pupil = 0.35;
    let wake = 0;
    const place = poses[pose];
    const nap = pose === "nap";
    const pointer = { x: 0, y: 0, at: -1e9 };
    const look = { x: 0, y: 0 };

    const draw = (dt: number) => {
      if (!cat) return;
      t += dt;
      const box = canvas.getBoundingClientRect();
      const unit = box.height / place.tall;
      const x = box.width * place.x;
      const y = unit * place.y;
      const awake = performance.now() - pointer.at < 5000;
      const dx = pointer.x - box.left - x;
      const dy = pointer.y - box.top - y;
      const close = Math.hypot(dx, dy) < unit * 2 || t - petted < 4;
      wake += ((nap && awake && close ? 1 : 0) - wake) * (1 - Math.exp(-dt * 2.6));
      const goalX = awake ? clamp(dx / 420, -1, 1) : nap ? 0 : Math.sin(t * 0.5) * 0.5;
      const goalY = awake ? clamp(-dy / 380, -1, 1) : -0.1;
      const chase = 1 - Math.exp(-dt * 5);
      look.x += (goalX - look.x) * chase;
      look.y += (goalY - look.y) * chase;
      // Something close by is worth wide pupils.
      const near = awake ? 1 - clamp(Math.hypot(dx, dy) / 260) : 0;
      pupil += (0.25 + near * 0.75 - pupil) * chase;
      const beat = t % 4.7;
      const blink = 1 - smooth(clamp(1.3 - Math.abs(beat - 4.3) / 0.11));
      const purr = t - petted;
      const slow = 1 - 0.92 * smooth(clamp(purr / 0.35)) * (1 - smooth(clamp((purr - 1.1) / 0.5)));
      const body = nap ? nappingBody(t, wake) : sittingBody(t);
      const turn = nap ? wake : 1;
      const open = nap ? smooth(clamp(wake * 1.6 - 0.3)) : still ? 1 : smooth(clamp((t - 0.15) / 0.4));
      cat.draw(
        {
          ...body,
          azimuth: place.azimuth,
          ground: true,
          yaw: place.azimuth + look.x * 0.75 * turn,
          pitch: 0.08 + (nap ? (1 - wake) * 0.1 : 0) - look.y * 0.32 * turn,
          gaze: { x: look.x * 0.6, y: look.y * 0.6 },
          lid: open * (still ? 1 : blink * (nap ? 1 : slow)),
          pupil,
          seen: still ? 1 : smooth(clamp((t - 0.6) / 0.9)),
          // The footer is dark in both themes.
          lamp: nap || document.documentElement.dataset.theme === "dark" ? 0.8 : 0.35,
          time: t,
          anchor: nap ? [0, 0, 0] : body.head,
          x,
          y,
          unit,
        },
        dt,
      );
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      draw(dt);
    };

    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (!entry.isIntersecting) return;
      if (!cat) {
        host.append(canvas);
        try {
          cat = new CatRenderer(canvas, 2);
        } catch {
          io.disconnect();
          canvas.remove();
          return;
        }
      }
      if (still) draw(0);
      else raf = requestAnimationFrame(frame);
    });
    io.observe(host);
    const ro = new ResizeObserver(() => {
      cat?.resize();
      draw(0);
    });
    ro.observe(host);

    const controller = new AbortController();
    const on = { signal: controller.signal, passive: true };
    if (!still) {
      window.addEventListener(
        "pointermove",
        (e) => {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.at = performance.now();
        },
        on,
      );
      window.addEventListener(
        "pointerdown",
        (e) => {
          const box = host.getBoundingClientRect();
          if (e.clientX > box.left && e.clientX < box.right && e.clientY > box.top && e.clientY < box.bottom) petted = t;
        },
        on,
      );
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      controller.abort();
      cat?.dispose();
      canvas.remove();
    };
  }, [pose]);

  return <div ref={hostRef} className={`cat cat--${pose}`} aria-hidden="true" />;
}
