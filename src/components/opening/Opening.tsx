"use client";

import { useEffect, useRef } from "react";
import { useUi } from "@/lib/language";
import { catAct } from "./cat";
import { CatRenderer } from "./catRender";
import { cue } from "./cue";
import type { View } from "./types";

/**
 * The opening: a cat brings the light in. `data-splash` on <html> is set before first paint (layout.tsx):
 * "" waiting → "run" on stage → "out" the page's text comes in → removed.
 */
export default function Opening() {
  const t = useUi();
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const host = hostRef.current;
    if (!host || html.dataset.splash === undefined) return;

    // A canvas of its own per run: a released WebGL context cannot be taken up again.
    const canvas = document.createElement("canvas");
    host.prepend(canvas);
    let cat: CatRenderer;
    try {
      cat = new CatRenderer(canvas);
    } catch {
      canvas.remove();
      delete html.dataset.splash;
      return;
    }

    let raf = 0;
    let last = 0;
    const view: View = {
      w: canvas.clientWidth,
      h: canvas.clientHeight,
      pointer: { x: 0, y: 0, seen: false },
      hush: () => void (host.dataset.hush = ""),
      open() {
        html.dataset.splash = "out";
        try {
          sessionStorage.setItem("portfolio-splash", "1");
        } catch {}
      },
      done: () => stop(),
    };
    delete host.dataset.hush;
    const act = catAct(view, cat);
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
      act.frame(dt);
    };
    const onPointer = (e: PointerEvent) => {
      view.pointer.x = e.clientX;
      view.pointer.y = e.clientY;
      view.pointer.seen = true;
      if (e.type === "pointerdown") act.hurry();
    };
    const onResize = () => {
      view.w = canvas.clientWidth;
      view.h = canvas.clientHeight;
      cat.resize();
    };

    const controller = new AbortController();
    const on = { signal: controller.signal, passive: true };
    window.addEventListener("pointermove", onPointer, on);
    window.addEventListener("pointerdown", onPointer, on);
    window.addEventListener("keydown", act.hurry, on);
    window.addEventListener("wheel", act.hurry, on);
    window.addEventListener("resize", onResize, on);
    raf = requestAnimationFrame(frame);

    let halted = false;
    function halt() {
      if (halted) return;
      halted = true;
      cancelAnimationFrame(raf);
      controller.abort();
      cat.dispose();
      canvas.remove();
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
    <div ref={hostRef} className="opening" aria-hidden="true">
      <p>
        {t.openingHello}
        <br />
        <span>{t.openingFollow}</span>
      </p>
    </div>
  );
}
