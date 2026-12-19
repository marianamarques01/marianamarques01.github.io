"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Reveal from "@/components/Reveal";
import SiteHeader from "@/components/chrome/SiteHeader";
import { useContent } from "@/lib/language";
import { detailShots, heroShot } from "@/lib/projects";
import type { Project, ProjectShot, ProjectVideo } from "@/data/content";

type WorkCopy = ReturnType<typeof useContent>["work"];
type TabId = "featured" | "more";

const MORE_HASH = "mais";

function CaseShots({
  shots,
  priority = false,
}: {
  shots: ProjectShot[];
  priority?: boolean;
}) {
  if (shots.length === 0) return null;

  const layout =
    shots.length === 1 ? "single" : shots.length === 2 ? "duo" : "multi";

  return (
    <div className={`case__shots case__shots--${layout}`}>
      {shots.map((shot, index) => (
        <figure key={shot.src} className="case-shot">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 900px) 24vw, 50vw"
            priority={priority && index === 0}
          />
        </figure>
      ))}
    </div>
  );
}

function CaseVideo({ video }: { video: ProjectVideo }) {
  const reduced = useReducedMotion();

  return (
    <figure className="case-video" style={{ aspectRatio: `${video.width} / ${video.height}` }}>
      <video
        key={reduced ? "static" : "autoplay"}
        src={video.src}
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={video.label}
        muted
        loop
        playsInline
        autoPlay={!reduced}
        controls={!!reduced}
        preload={reduced ? "none" : "metadata"}
      />
    </figure>
  );
}

function FeaturedCase({
  project,
  work,
  priority = false,
  index = 0,
}: {
  project: Project;
  work: WorkCopy;
  priority?: boolean;
  index?: number;
}) {
  const shots = detailShots(project);
  const evidenceList = (
    <ul className="case__points">
      {project.evidence.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );

  return (
    <article id={`project-${project.id}`} className="case">
      <Reveal delay={index * 100}>
        <CaseShots shots={shots} priority={priority} />

        <div className="case__grid">
          <div className="case__main">
            <p className="case__meta">
              {[project.domain, project.year].filter(Boolean).join(" · ")}
            </p>
            <h2 className="case__title">{project.title}</h2>
            <p className="case__lead">{project.thesis}</p>
            {project.description.split("\n\n").map((paragraph) => (
              <p key={paragraph} className="case__body">
                {paragraph}
              </p>
            ))}

            {project.video && <CaseVideo video={project.video} />}

            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer" className="dvd-more-link">
                {project.id === "miniconsole" ? work.videoLabel : work.visitLabel} ↗
              </a>
            )}

            {!project.evidenceLabel && evidenceList}
          </div>

          <aside className="case__aside" aria-label={project.title}>
            <dl className="case__facts">
              {project.role && (
                <div>
                  <dt>{work.roleLabel}</dt>
                  <dd>{project.role}</dd>
                </div>
              )}
              {project.stack.length > 0 && (
                <div>
                  <dt>{work.stackLabel}</dt>
                  <dd>{project.stack.join(", ")}</dd>
                </div>
              )}
              {project.evidenceLabel && (
                <div>
                  <dt>{project.evidenceLabel}</dt>
                  <dd>{evidenceList}</dd>
                </div>
              )}
            </dl>

            {project.metric && (
              <p className="case__stat">
                <span>{project.metric.value}</span>
                {project.metric.label}
              </p>
            )}
          </aside>
        </div>
      </Reveal>
    </article>
  );
}

function CompactProjectRow({ project, index }: { project: Project; index: number }) {
  const shot = heroShot(project);

  return (
    <Reveal delay={index * 70} variant="scale">
      <article id={`project-${project.id}`} className="compact-row">
      <p className="compact-row-year">{project.year}</p>

      <div className="compact-row-main">
        <h3>{project.title}</h3>
        <p className="compact-row-meta">{project.domain}</p>
        <p className="compact-row-thesis">{project.thesis}</p>
      </div>

      {shot && (
        <figure className="compact-row__thumb">
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="7.5rem"
            className="compact-row__thumb-img"
          />
        </figure>
      )}
    </article>
    </Reveal>
  );
}

export default function WorkArchive() {
  const { projects, work, home } = useContent();
  const visible = projects.items.filter((project) => !project.hidden);
  const featured = visible.filter((project) => project.featured);
  const compact = visible.filter((project) => !project.featured);
  const [activeTab, setActiveTab] = useState<TabId>("featured");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const compactIds = compact.map((project) => project.id).join(",");

  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "featured", label: work.tabFeatured, count: featured.length },
    ...(compact.length > 0
      ? [{ id: "more" as const, label: work.tabMore, count: compact.length }]
      : []),
  ];

  // Deep links: #mais, or #project-<id> of a project that lives in the second tab.
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.slice(1);
      if (!hash) return;
      const inMore =
        hash === MORE_HASH ||
        compactIds.split(",").some((id) => `project-${id}` === hash);
      setActiveTab(inMore ? "more" : "featured");
      if (hash.startsWith("project-")) {
        requestAnimationFrame(() =>
          document.getElementById(hash)?.scrollIntoView({ block: "start" }),
        );
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [compactIds]);

  function selectTab(id: TabId) {
    setActiveTab(id);
    const url = id === "more" ? `#${MORE_HASH}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <>
      <SiteHeader />
      <main id="main" className="container work-page" tabIndex={-1}>
        <header className="work-page-hero">
          <Reveal variant="left">
            <div className="work-page-hero__content">
              <h1 className="work-page-title">{home.archiveLabel}</h1>
              <p className="work-page-intro">{projects.intro}</p>
            </div>
          </Reveal>
          <Reveal delay={120} variant="scale">
            <figure className="work-page-hero__mark" aria-hidden="true">
              <img src="/work/pinguim.gif" alt="" decoding="async" />
            </figure>
          </Reveal>
        </header>

        <div className="work-tabs" role="tablist" aria-label={work.tabsLabel}>
          {tabs.map((tab, index) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`work-tab-${tab.id}`}
              aria-controls={`work-panel-${tab.id}`}
              aria-selected={activeTab === tab.id}
              tabIndex={activeTab === tab.id ? 0 : -1}
              className="work-tab"
              onClick={() => selectTab(tab.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
            >
              <span>{tab.label}</span>
              <span className="work-tab__count">{String(tab.count).padStart(2, "0")}</span>
            </button>
          ))}
        </div>

        <section
          className="case-list"
          role="tabpanel"
          id="work-panel-featured"
          aria-labelledby="work-tab-featured"
          hidden={activeTab !== "featured"}
        >
          {activeTab === "featured" &&
            featured.map((project, index) => (
              <FeaturedCase
                key={project.id}
                project={project}
                work={work}
                priority={index === 0}
                index={index}
              />
            ))}
        </section>

        {compact.length > 0 && (
          <section
            className="compact-section"
            role="tabpanel"
            id="work-panel-more"
            aria-labelledby="work-tab-more"
            hidden={activeTab !== "more"}
          >
            <p className="compact-section-kicker">{work.landingKicker}</p>
            {activeTab === "more" && (
              <div className="compact-list">
                {compact.map((project, index) => (
                  <CompactProjectRow key={project.id} project={project} index={index} />
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </>
  );
}
