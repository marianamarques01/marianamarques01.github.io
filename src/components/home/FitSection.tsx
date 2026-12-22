"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useContent, useUi } from "@/lib/language";
import { glowCss, worlds } from "@/lib/worlds";

const SKIP = new Set(["Wi-Fi", "Bluetooth"]);

/** The visitor writes the job opening; the projects that match light up. */
export default function FitSection() {
  const { projects, site } = useContent();
  const t = useUi();
  const [picked, setPicked] = useState<string[]>(["React", "TypeScript"]);

  const featured = useMemo(
    () => worlds.map((world) => ({ world, project: projects.items.find((p) => p.id === world.id)! })),
    [projects],
  );
  const techs = useMemo(() => {
    const count = new Map<string, number>();
    featured.forEach(({ project }) => project.stack.forEach((s) => count.set(s, (count.get(s) ?? 0) + 1)));
    return [...count].filter(([s]) => !SKIP.has(s)).sort((a, b) => b[1] - a[1]).map(([s]) => s);
  }, [featured]);

  const rows = featured.map((f) => ({ ...f, hits: picked.filter((s) => f.project.stack.includes(s)) }));
  const full = picked.length ? rows.filter((r) => r.hits.length === picked.length).length : 0;
  const status = !picked.length ? t.fitNone : full ? t.fitAll(full, picked.length === 1) : t.fitSome;

  const toggle = (s: string) =>
    setPicked((now) => (now.includes(s) ? now.filter((x) => x !== s) : [...now, s]));

  const mail = `mailto:${site.email}?subject=${encodeURIComponent(
    picked.length ? `${t.fitSubject}: ${picked.join(", ")}` : t.fitSubject,
  )}`;

  return (
    <section id="fit" className="section fit" aria-labelledby="fit-title">
      <div className="fit__head">
        <h2 id="fit-title" className="title">{t.fitTitle}</h2>
        <p className="lead">{t.fitLead}</p>
      </div>

      <div className="techs" role="group" aria-label={t.fitLead}>
        {techs.map((s) => (
          <button key={s} type="button" aria-pressed={picked.includes(s)} onClick={() => toggle(s)}>
            {s}
          </button>
        ))}
      </div>

      <div className="lamps">
        {rows.map(({ world, project, hits }) => (
          <Link
            key={world.id}
            href={`/work#project-${world.id}`}
            className="lamp"
            data-lit={!hits.length ? undefined : hits.length === picked.length ? "full" : "part"}
            style={{ "--glow": glowCss(world) } as React.CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={world.cut.src} width={world.cut.width} height={world.cut.height} alt="" loading="lazy" />
            <span className="lamp__name">{project.title}</span>
            <span className="lamp__hits">{hits.join(", ")}</span>
          </Link>
        ))}
      </div>

      <div className="fit__foot">
        <p role="status">{status}</p>
        <div className="actions">
          {picked.length > 0 && (
            <button type="button" className="btn btn--quiet" onClick={() => setPicked([])}>
              {t.fitClear}
            </button>
          )}
          <a className="btn" href={mail}>{t.fitMail}</a>
        </div>
      </div>
    </section>
  );
}
