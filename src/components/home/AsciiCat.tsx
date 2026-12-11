"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/language";
import { DEFAULT_POSE, renderCat } from "./catField";
import "./ascii-cat.css";

const COLS = 84;
const ROWS = 46;
const REVEAL_S = 1.2;

/** Hero cat: shaded ASCII, head follows the cursor. */
export default function AsciiCat({ ready }: { ready: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blinkUntil = useRef(0);
  const [greeting, setGreeting] = useState(false);
  const [meow, setMeow] = useState(false);
  const { language } = useLanguage();
  const pt = language === "pt-BR";

  useEffect(() => {
    if (!ready) return;
    const show = window.setTimeout(() => setGreeting(true), 1900);
    const hide = window.setTimeout(() => setGreeting(false), 5000);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [ready]);

  useEffect(() => {
    if (!meow) return;
    const t = window.setTimeout(() => setMeow(false), 1600);
    return () => window.clearTimeout(t);
  }, [meow]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || !ready) return;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family = getComputedStyle(canvas).fontFamily || "monospace";
    const seeds = Float32Array.from({ length: COLS * ROWS }, () => Math.random());
    const target = { x: 0, y: 0 };
    const head = { x: 0, y: 0 };
    let cw = 0;
    let lh = 0;
    let raf = 0;
    let prev = 0;
    let visible = true;
    let start = -1;

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = canvas.clientWidth;
      cw = w / COLS;
      lh = cw * 2;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(lh * ROWS * dpr);
      canvas.style.height = `${lh * ROWS}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      prev = 0;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const cy = r.top + r.height * 0.3;
      target.x = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      target.y = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.5)));
    };
    window.addEventListener("pointermove", onMove);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (start < 0) start = now;
      if (!visible || now - prev < 60) return;
      prev = now;
      const t = (now - start) / 1000;
      head.x += (target.x - head.x) * 0.18;
      head.y += (target.y - head.y) * 0.18;
      const light = document.documentElement.dataset.theme !== "dark";
      const grid = renderCat(COLS, ROWS, {
        ...DEFAULT_POSE,
        yaw: DEFAULT_POSE.yaw + (reduce ? 0 : Math.sin(t * 0.35) * 0.08),
        headYaw: -0.12 - head.x * 0.75,
        headPitch: 0.04 + head.y * 0.32,
        tail: reduce ? 0 : Math.sin(t * 1.6) * 0.22,
        blink: now < blinkUntil.current || (!reduce && t % 4.4 > 4.25),
        invert: light,
      });

      const css = getComputedStyle(wrap);
      const colors = [
        "",
        css.color,
        css.getPropertyValue("--cat-eye").trim(),
        css.getPropertyValue("--cat-pink").trim(),
      ];
      const reveal = reduce ? 2 : t / REVEAL_S;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${(cw / 0.6).toFixed(2)}px ${family}`;
      ctx.textBaseline = "top";
      for (let kind = 1; kind <= 3; kind++) {
        ctx.fillStyle = colors[kind];
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const k = r * COLS + c;
            if (grid.kind[k] !== kind || grid.ch[k] === " ") continue;
            // reveal sweeps from the bottom up, with a little noise
            const s = ((ROWS - r) / ROWS) * 0.7 + seeds[k] * 0.3;
            if (s > reveal) continue;
            const glyph = reveal - s < 0.06 ? "01+*:"[(seeds[k] * 5) | 0] : grid.ch[k];
            ctx.fillText(glyph, c * cw, r * lh + lh * 0.2);
          }
        }
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [ready]);

  const bubble = meow
    ? pt
      ? "Miau!"
      : "Meow!"
    : greeting
      ? pt
        ? "Oi! Bom te ver por aqui."
        : "Hi! Nice to see you here."
      : null;

  return (
    <div ref={wrapRef} className={`ascii-cat${ready ? " ascii-cat--ready" : ""}`}>
      <div className="ascii-cat__status" role="status">
        {bubble && <span className="ascii-cat__bubble">{bubble}</span>}
      </div>
      <button
        type="button"
        className="ascii-cat__button"
        disabled={!ready}
        aria-label={pt ? "Fazer carinho no gato" : "Pet the cat"}
        onClick={() => {
          blinkUntil.current = performance.now() + 900;
          setMeow(true);
        }}
      >
        <canvas ref={canvasRef} aria-hidden="true" />
      </button>
    </div>
  );
}
