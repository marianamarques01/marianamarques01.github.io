"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/lib/language";
import { cordAct } from "./cord";
import { cue } from "./cue";
import type { View } from "./types";

/**
 * The opening: a cord to pull in the dark. `data-splash` on <html> is set before first paint (layout.tsx):
 * "" waiting → "run" on stage → "out" the page's text comes in → removed.
 */
export default function Opening() {
  const t = useUi();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g || html.dataset.splash === undefined) return;

    let raf = 0;
    let last = 0;
    const view: View = {
      g,
      w: window.innerWidth,
      h: window.innerHeight,
      pointer: { x: 0, y: 0, down: false, seen: false },
      open() {
        html.dataset.splash = "out";
        try {
          sessionStorage.setItem("portfolio-splash", "1");
        } catch {}
      },
      done: () => stop(),
    };
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      view.w = canvas.clientWidth;
      view.h = canvas.clientHeight;
      canvas.width = view.w * dpr;
      canvas.height = view.h * dpr;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const act = cordAct(view);
    cue.active = true;
    cue.power = 0;
    cue.wake = { x: -1, strength: 0 };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      // The room gave up (no WebGL, or it took too long): leave the page alone.
      if (html.dataset.splash === undefined) return stop();
      if (cue.ready && html.dataset.splash === "") html.dataset.splash = "run";
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      g.clearRect(0, 0, view.w, view.h);
      act.frame(dt);
    };
    const onPointer = (e: PointerEvent) => {
      view.pointer.x = e.clientX;
      view.pointer.y = e.clientY;
      view.pointer.seen = true;
      if (e.type === "pointerdown") {
        view.pointer.down = true;
        act.poke("press");
      } else if (e.type !== "pointermove") view.pointer.down = false;
    };
    const onKey = () => act.poke("key");
    const onScroll = () => act.poke("scroll");

    const controller = new AbortController();
    const on = { signal: controller.signal, passive: true };
    for (const type of ["pointermove", "pointerdown", "pointerup", "pointercancel"] as const) {
      window.addEventListener(type, onPointer, on);
    }
    window.addEventListener("keydown", onKey, on);
    window.addEventListener("wheel", onScroll, on);
    window.addEventListener("resize", resize, on);
    raf = requestAnimationFrame(frame);

    function halt() {
      cancelAnimationFrame(raf);
      controller.abort();
      cue.active = false;
      cue.wake = { x: -1, strength: 0 };
    }
    function stop() {
      halt();
      delete html.dataset.splash;
    }
    return halt;
  }, []);

  return (
    <div className="opening" aria-hidden="true">
      <canvas ref={ref} />
      <p>
        {t.openingHello}
        <br />
        <span>{t.openingPull}</span>
      </p>
    </div>
  );
}
