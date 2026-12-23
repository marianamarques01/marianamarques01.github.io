"use client";

import { useEffect, useRef } from "react";
import CaseDeepDive from "@/components/archive/CaseDeepDive";
import SiteHeader from "@/components/chrome/SiteHeader";
import ContactSection from "@/components/home/ContactSection";
import type { Project, ProjectVideo } from "@/data/content";
import { useContent, useUi } from "@/lib/language";
import { heroShot } from "@/lib/projects";
import { glowCss, worldOf } from "@/lib/worlds";

function CaseVideo({ video }: { video: ProjectVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  const t = useUi();

  // Plays only while it is on screen, so an 11 MB file never loads for nothing.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let paused = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) el.play().catch(() => {});
      else if (!entry.isIntersecting && !el.paused) el.pause();
    }, { threshold: 0.3 });
    const onClick = () => {
      paused = !el.paused;
      if (paused) el.pause();
      else el.play().catch(() => {});
    };
    const button = el.parentElement!;
    button.addEventListener("click", onClick);
    io.observe(el);
    return () => {
      io.disconnect();
      button.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <button type="button" className="case__video" aria-label={`${t.recording}. ${video.label}`}>
      <video ref={ref} src={video.src} poster={video.poster} width={video.width} height={video.height} muted loop playsInline preload="none" />
    </button>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { work } = useContent();
  const t = useUi();
  if (!project.url && !project.repo) return null;
  return (
    <div className="actions">
      {project.url && (
        <a className="btn" href={project.url} target="_blank" rel="noreferrer">
          {project.id === "miniconsole" ? work.videoLabel : work.visitLabel}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
      {project.deep && (
        <a className="btn btn--quiet" href={`#${project.deep.id}`}>{project.deep.link}</a>
      )}
      {project.repo && (
        <a className="btn btn--quiet" href={project.repo} target="_blank" rel="noreferrer">
          {t.source}
          <span className="sr-only">: {project.title}</span>
        </a>
      )}
    </div>
  );
}

function Case({ project, priority }: { project: Project; priority: boolean }) {
  const { work } = useContent();
  const world = worldOf(project.id)!;
  const details = project.shots?.filter((s) => s.kind === "detail") ?? [];

  return (
    <article
      id={`project-${project.id}`}
      className="case"
      style={{ "--glow": glowCss(world) } as React.CSSProperties}
    >
      <h2 className="case__title">{project.title}</h2>

      <div className="case__open">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="case__cut"
          src={world.cut.src}
          width={world.cut.width}
          height={world.cut.height}
          alt={heroShot(project)?.alt ?? ""}
          loading={priority ? "eager" : "lazy"}
        />
        <div className="case__lead">
          <p className="case__thesis">{project.thesis}</p>
          <dl>
            <dt>{work.roleLabel}</dt>
            <dd>{project.role}</dd>
            <dt>{work.stackLabel}</dt>
            <dd>{project.stack.join(", ")}</dd>
            {project.year && (
              <>
                <dt>{work.yearLabel}</dt>
                <dd>{project.year}</dd>
              </>
            )}
          </dl>
          <ProjectLinks project={project} />
        </div>
      </div>

      <div className="case__text">
        <div className="prose">
          {project.description.split("\n\n").map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div>
          <h3 className="subtitle">{project.evidenceLabel}</h3>
          <ul className="case__points">
            {project.evidence.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {(project.video || details.length > 0) && (
        <div className="case__shots">
          {project.video && <CaseVideo video={project.video} />}
          {details.map((shot) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={shot.src} src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
          ))}
        </div>
      )}

      {project.deep && <CaseDeepDive deep={project.deep} />}
    </article>
  );
}

export default function WorkArchive() {
  const { projects, home } = useContent();
  const t = useUi();
  const visible = projects.items.filter((p) => !p.hidden);
  const featured = visible.filter((p) => p.featured);
  const others = visible.filter((p) => !p.featured);

  // Fonts settle after the first paint and move the anchors: land on them again.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    let alive = true;
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (alive) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }),
    );
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <header className="section page-head">
          <h1 className="title title--page">{home.workLabel}</h1>
          <div className="page-head__row">
            <p className="lead">{projects.intro}</p>
            <ul className="jump">
              {featured.map((p) => (
                <li key={p.id}><a href={`#project-${p.id}`}>{p.title}</a></li>
              ))}
              <li><a href="#mais">{t.others}</a></li>
            </ul>
          </div>
        </header>

        {featured.map((p, i) => (
          <Case key={p.id} project={p} priority={i === 0} />
        ))}

        <section id="mais" className="section" aria-labelledby="others-title">
          <h2 id="others-title" className="title">{t.others}</h2>
          <div className="others">
            {others.map((p) => {
              const shot = heroShot(p);
              return (
                <article key={p.id} id={`project-${p.id}`} className="other">
                  {shot && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} loading="lazy" />
                  )}
                  <h3>{p.title}</h3>
                  <p>{p.thesis}</p>
                  <p className="other__meta">
                    {[p.role, p.year].filter(Boolean).join(", ")}
                    {p.stack.length > 0 && <br />}
                    {p.stack.join(", ")}
                  </p>
                  <ProjectLinks project={p} />
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <ContactSection />
    </>
  );
}
