"use client";

import { useEffect, useRef } from "react";
import { RAMP } from "@/components/home/catField";

const CELLS = 22;
// Each cell ramps through the density chars over this many "steps",
// so the fill reads as a soft gradient front instead of a hard edge.
const SOFTNESS = 6;

type SplashAsciiBarProps = {
  /** ms before the fill starts */
  delay?: number;
  /** ms the fill takes */
  duration?: number;
};

function frame(progress: number) {
  const front = progress * (CELLS + SOFTNESS);
  let bar = "";
  for (let i = 0; i < CELLS; i++) {
    const t = Math.min(1, Math.max(0, (front - i) / SOFTNESS));
    bar += RAMP[Math.round(t * (RAMP.length - 1))] || " ";
  }
  const pct = String(Math.round(progress * 100)).padStart(3, "0");
  return { bar, pct };
}

export default function SplashAsciiBar({
  delay = 450,
  duration = 1400,
}: SplashAsciiBarProps) {
  const barRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let raf = 0;
    const start = performance.now() + delay;

    const tick = (now: number) => {
      const raw = Math.min(1, Math.max(0, (now - start) / duration));
      // ease-in-out so it accelerates then settles at 100
      const p = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      const { bar, pct } = frame(p);
      if (barRef.current) barRef.current.textContent = bar;
      if (pctRef.current) pctRef.current.textContent = pct;
      if (raw < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [delay, duration]);

  const initial = frame(0);

  return (
    <span className="splash-ascii">
      <span className="splash-ascii-bracket">[</span>
      <span ref={barRef} className="splash-ascii-bar">
        {initial.bar}
      </span>
      <span className="splash-ascii-bracket">]</span>
      <span ref={pctRef} className="splash-ascii-pct">
        {initial.pct}
      </span>
    </span>
  );
}
