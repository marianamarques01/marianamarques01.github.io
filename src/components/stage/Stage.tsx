"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useContent, useUi } from "@/lib/language";
import { lineup, lineupOff, worlds, type Cut } from "@/lib/worlds";
import { cue } from "@/components/opening/cue";
import { LightRoom, type Rect, type RoomScene } from "./lightRoom";

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(REDUCED);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Scroll position → scene position, resting on each product for a while. */
function settle(p: number) {
  const base = Math.floor(p);
  return base + smooth(clamp((p - base - 0.22) / 0.6));
}

const cuts: Cut[] = [lineup, ...worlds.map((w) => w.cut)];
const OFF = cuts.length;

export default function Stage() {
  const { projects, site, about } = useContent();
  const t = useUi();
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  const [unsupported, setUnsupported] = useState(false);
  const still = reduced || unsupported;
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const scenes = worlds.map((world) => ({
    world,
    project: projects.items.find((p) => p.id === world.id)!,
  }));

  function goTo(index: number, behavior: ScrollBehavior = "smooth") {
    const root = rootRef.current;
    if (!root) return;
    if (still) {
      root.querySelectorAll("[data-panel]")[index]?.scrollIntoView();
      return;
    }
    const top = root.getBoundingClientRect().top + window.scrollY;
    const step = root.querySelector(".stage__view")!.clientHeight;
    window.scrollTo({ top: top + index * step, behavior });
  }

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas || still) return;
    const html = document.documentElement;
    const view = root.querySelector<HTMLElement>(".stage__view")!;
    const heroText = root.querySelector<HTMLElement>(".hero")!;
    const heroSide = root.querySelector<HTMLElement>(".hero__side")!;
    const panels = Array.from(root.querySelectorAll<HTMLElement>("[data-panel]"));
    const ticks = Array.from(root.querySelectorAll<HTMLElement>("[data-tick]"));

    let room: LightRoom;
    try {
      room = new LightRoom(canvas, [...cuts, lineupOff].map((c) => c.src));
    } catch {
      delete html.dataset.splash;
      const id = requestAnimationFrame(() => setUnsupported(true));
      return () => cancelAnimationFrame(id);
    }

    let raf = 0;
    let visible = true;
    let vw = 1;
    let vh = 1;
    let textEnd = 0;
    let floor = 0.8;
    let q = -1;
    let prev = 0;
    let bornAt = 0;
    let current = -1;
    const pointer = { x: 0, y: 0, at: -1e9 };
    const light = { x: 0.1, y: 0.45 };

    const layout = () => {
      vw = view.clientWidth;
      vh = view.clientHeight;
      textEnd = heroText.offsetTop + heroText.offsetHeight;
      floor = Math.min(0.8, (heroSide.offsetTop - 8) / vh);
      room.resize();
    };

    const rectOf = (i: number, zoom: number): Rect => {
      const c = cuts[i];
      const tall = vw < 760;
      let w: number;
      let x: number;
      let bottom: number;
      if (i === 0) {
        // On a phone the products fill the width, but never sit behind the text above or below.
        const room = ((vh * floor - textEnd - 16) * c.width) / c.height;
        w = tall ? clamp(room, vw * 0.98, vw * 2.1) : Math.min(vw * 0.98, (vh * 0.56 * c.width) / c.height);
        x = tall ? 0.52 : 0.5;
        bottom = tall ? floor : 0.9;
      } else {
        w = Math.min(vw * (tall ? 0.92 : 0.57), (vh * (tall ? 0.4 : 0.68) * c.width) / c.height);
        x = tall ? 0.5 : 0.66;
        bottom = tall ? 0.56 : 0.84;
      }
      const h = (w * c.height) / c.width;
      return [x, bottom - h / 2 / vh, (w * zoom) / vw, (h * zoom) / vh];
    };

    const sceneAt = (i: number, d: number, born: number): RoomScene => {
      const away = Math.abs(d);
      const lit = cue.active ? cue.power : smooth(clamp((born - 0.6) / 1.2));
      const on = smooth(clamp(1 - away * 2.4)) * (i === 0 ? lit : 1);
      const traced = i === 0 && d === 0 && !cue.active ? clamp(born / 1.3) : 1;
      const lines = clamp((d < 0 ? 0.95 - away : 0.8 - away * 1.5) * 1.6) * (cue.active ? cue.power : 1);
      return {
        texture: i,
        rect: rectOf(i, d < 0 ? 1 - away * 0.13 : 1 + away * 0.1),
        state: [on, traced, i === 0 ? 0.07 : 0.68, lines],
        glow: i === 0 ? [0.34, 0.42, 0.52] : worlds[i - 1].glow,
        off: i === 0 ? OFF : undefined,
      };
    };

    const frame = (now: number) => {
      raf = visible ? requestAnimationFrame(frame) : 0;
      const dt = prev ? Math.min(0.1, (now - prev) / 1000) : 1 / 60;
      prev = now;
      const follow = (rate: number) => 1 - (1 - rate) ** (dt * 60);

      const { top, bottom } = root.getBoundingClientRect();
      const target = settle(clamp(-top / vh, 0, worlds.length));
      q = q < 0 ? target : q + (target - q) * follow(0.13);
      if (Math.abs(target - q) < 0.0005) q = target;

      const a = Math.min(Math.floor(q), worlds.length);
      for (let i = a - 1; i <= Math.min(a + 2, worlds.length); i++) room.request(i);
      if (a === 0) room.request(OFF);
      if (!bornAt && room.has(a) && (a > 0 || room.has(OFF))) {
        bornAt = now;
        root.dataset.ready = "";
      }
      const born = bornAt ? (now - bornAt) / 1000 : 0;

      cue.ready = room.has(0) && room.has(OFF);
      // The opening already lit the room: do not trace it a second time.
      if (cue.active && bornAt) bornAt = now - 3000;

      if (bottom > 64) html.dataset.stage = bottom < vh - 1 ? "leaving" : "";
      else delete html.dataset.stage;

      // The visitor holds the lamp; left alone, it wanders over the product by itself.
      const near = Math.round(q);
      const idle = now - pointer.at > 6000;
      const focus = rectOf(near, 1);
      const goal = idle
        ? {
            x: focus[0] + Math.sin(now / 2600) * focus[2] * (near === 0 ? 0.36 : 0.26),
            y: focus[1] + Math.cos(now / 1900) * focus[3] * 0.12,
          }
        : { x: pointer.x / vw, y: pointer.y / vh };
      if (cue.active) {
        goal.x = cue.lamp.x;
        goal.y = cue.lamp.y;
      }
      const chase = cue.active ? follow(0.3) : follow(idle ? 0.035 : 0.13);
      light.x += (goal.x - light.x) * chase;
      light.y += (goal.y - light.y) * chase;

      const sceneA = sceneAt(a, q - a, born);
      const sceneB = a < worlds.length && q > a ? sceneAt(a + 1, q - a - 1, born) : null;
      const beam = Math.max(sceneA.state[0], sceneB?.state[0] ?? 0, cue.active ? 0 : 0.25);
      room.draw(now, [light.x, light.y], beam, [cue.wake.x, cue.wake.strength], sceneA, sceneB);

      if (near !== current) {
        current = near;
        panels.forEach((p, i) => p.classList.toggle("is-current", i === near));
        ticks.forEach((tick, i) => tick.toggleAttribute("data-on", i + 1 === near));
        root.dataset.scene = near === 0 ? "hero" : "project";
      }
      panels.forEach((p, i) => {
        const d = q - i;
        const show = clamp(1 - Math.abs(d) * 2.6);
        p.style.opacity = show.toFixed(3);
        p.style.transform = `translate3d(0, ${(-d * 46).toFixed(1)}px, 0)`;
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.at = performance.now();
    };
    const onLost = (e: Event) => {
      e.preventDefault();
      delete html.dataset.splash;
      setUnsupported(true);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      prev = 0;
      if (visible && !raf) raf = requestAnimationFrame(frame);
      if (!visible) delete html.dataset.stage;
    });

    layout();
    io.observe(root);
    raf = requestAnimationFrame(frame);
    const ro = new ResizeObserver(layout);
    ro.observe(view);
    ro.observe(heroText);
    ro.observe(heroSide);
    window.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("webglcontextlost", onLost);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      room.dispose();
      delete html.dataset.stage;
      window.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, [still]);

  return (
    <section
      ref={rootRef}
      className={`stage${still ? " stage--still" : ""}`}
      style={{ "--scenes": worlds.length + 1 } as React.CSSProperties}
      data-scene="hero"
      aria-label={t.projectsNav}
    >
      <div className="stage__view">
        {!still && <canvas ref={canvasRef} className="stage__room" aria-hidden="true" />}

        <div className="panel panel--hero is-current" data-panel="0">
          <div className="hero">
            <h1>{site.name}</h1>
            <p className="hero__thesis">{about.title}</p>
          </div>
          <div className="hero__side">
            <p>{t.heroPitch}</p>
            <div className="actions">
              <button type="button" className="btn" onClick={() => goTo(1)}>{t.heroSee}</button>
              <a className="btn btn--quiet" href={site.cv.href} download>{site.cv.label}</a>
            </div>
          </div>
          {still && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="panel__still" src={lineup.src} width={lineup.width} height={lineup.height} alt="" />
          )}
        </div>

        {scenes.map(({ world, project }, i) => (
          <article
            key={world.id}
            className="panel panel--project"
            data-panel={i + 1}
            onFocus={(e) => {
              if (!still && !e.currentTarget.classList.contains("is-current") && e.target.matches(":focus-visible")) {
                goTo(i + 1, "instant");
              }
            }}
          >
            {still && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="panel__still" src={world.cut.src} width={world.cut.width} height={world.cut.height} alt="" loading="lazy" />
            )}
            <div className="panel__text">
              <h2>{project.title}</h2>
              <p className="panel__fact">{t.facts[world.id]}</p>
              <p className="panel__meta">
                {project.role}
                <br />
                {project.stack.slice(0, 5).join(", ")}
              </p>
              <Link className="btn btn--quiet" href={`/work#project-${world.id}`}>
                {t.seeCase}
                <span className="sr-only">: {project.title}</span>
              </Link>
            </div>
          </article>
        ))}

        {!still && (
          <nav className="ticks" aria-label={t.projectsNav}>
            {scenes.map(({ world, project }, i) => (
              <button key={world.id} type="button" data-tick="" onClick={() => goTo(i + 1)}>
                <span>{project.title}</span>
              </button>
            ))}
            <a href="#about" className="ticks__skip">{t.skipStage}</a>
          </nav>
        )}
      </div>
    </section>
  );
}
