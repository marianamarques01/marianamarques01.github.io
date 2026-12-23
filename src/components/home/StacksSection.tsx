"use client";

import Link from "next/link";
import { useState } from "react";
import { useContent, useUi } from "@/lib/language";

type GroupId = "front" | "back" | "data" | "ai";

/** `techs` all have a place they were used; `also` is what she knows beyond that. */
const groups: { id: GroupId; techs: string[]; also: string[] }[] = [
  {
    id: "front",
    techs: ["React", "Next.js", "TypeScript", "Vue.js", "Angular", "React Native", "Expo", "Tailwind CSS", "Quasar", "RxJS", "NgRx", "Zustand", "Three.js", "Electron"],
    also: ["Redux", "Sass", "Figma"],
  },
  {
    id: "back",
    techs: ["Node.js", "Python", "Django", "FastAPI", "PHP", "Deno"],
    also: ["NestJS", "Express", "Java (Spring Boot)"],
  },
  {
    id: "data",
    techs: ["PostgreSQL", "Supabase", "Prisma", "RabbitMQ", "Redis", "Docker", "GitHub Actions", "Sentry", "Vercel"],
    also: ["Kubernetes", "MySQL", "MongoDB", "Jest", "Playwright", "Vitest"],
  },
  { id: "ai", techs: ["OpenAI", "Claude API", "RAG"], also: ["AWS Bedrock", "Embeddings"] },
];

/** Names that differ from the projects' own stack lists. */
const alias: Record<string, string> = { Django: "Django REST Framework" };

/** Used on the job, so not in any project's stack list. */
const onTheJob: Record<string, string[]> = {
  "Vue.js": ["Afilio", "Teknisa"],
  Quasar: ["Afilio"],
  PHP: ["Teknisa"],
  RAG: ["Broto"],
};

export default function StacksSection() {
  const { projects } = useContent();
  const t = useUi();
  const [active, setActive] = useState<string | null>(null);

  const usedIn = (tech: string) => [
    ...projects.items
      .filter((p) => !p.hidden && [...p.stack, ...(p.deep?.stack ?? [])].includes(alias[tech] ?? tech))
      .map((p) => p.title),
    ...(onTheJob[tech] ?? []),
  ];

  return (
    <section id="stacks" className="section kit" aria-labelledby="stacks-title">
      <div className="kit__head">
        <h2 id="stacks-title" className="title title--big">{t.stacksTitle}</h2>
        <p className="lead">{t.stacksLead}</p>
      </div>
      {groups.map(({ id, techs, also }) => {
        const on = active && techs.includes(active) ? active : null;
        return (
          <div key={id} className="kit__row">
            <div>
              <h3 className="subtitle">{t.stackGroups[id].name}</h3>
              <p className="kit__say" aria-live="polite">
                {on ? (
                  <>
                    <strong>{on}.</strong> {t.stacksUsed} {usedIn(on).join(" / ")}.
                  </>
                ) : (
                  t.stackGroups[id].say
                )}
              </p>
            </div>
            <div>
              <div className="kit__techs" data-on={on ? "" : undefined} onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}>
                {techs.map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    aria-pressed={on === tech}
                    data-on={on === tech ? "" : undefined}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setActive(tech)}
                    onFocus={() => setActive(tech)}
                    onClick={() => setActive(tech)}
                  >
                    {tech}
                  </button>
                ))}
              </div>
              <p className="kit__also">{t.stacksAlso}: {also.join(", ")}.</p>
            </div>
          </div>
        );
      })}
      <Link className="btn btn--quiet" href="/about#stacks">{t.stacksAll}</Link>
    </section>
  );
}
