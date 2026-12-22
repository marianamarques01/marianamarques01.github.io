"use client";

import Link from "next/link";
import ExperienceList from "@/components/about/ExperienceList";
import BrandIcon, { type BrandName } from "@/components/home/BrandIcons";
import Portrait from "@/components/home/Portrait";
import RestingCat from "@/components/home/RestingCat";
import { useContent, useUi } from "@/lib/language";

const mainStacks: BrandName[] = ["React", "Next.js", "TypeScript", "Node.js", "LLM / RAG"];

export default function AboutSection() {
  const { about, practice, site, trajectory } = useContent();
  const t = useUi();
  // two sentences: what she doesn't do stays in the dark, what she does is lit
  const [dim, ...lit] = practice.title.split(/(?<=\.)\s+/);

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="intro">
        <h2 id="about-title" className="title intro__title">
          {lit.length > 0 && <span>{dim} </span>}
          {lit.length > 0 ? lit.join(" ") : dim}
        </h2>
        <div className="intro__me">
          <div className="intro__photo">
            <RestingCat pose="sit" />
            <Portrait />
          </div>
          <div className="intro__links">
            <a className="btn" href={site.cv.href} download>{site.cv.label}</a>
            <a className="btn btn--quiet" href={site.github} target="_blank" rel="noreferrer">
              <BrandIcon name="GitHub" /> GitHub
            </a>
            <a className="btn btn--quiet" href={site.linkedin} target="_blank" rel="noreferrer">
              <BrandIcon name="LinkedIn" /> LinkedIn
            </a>
          </div>
          <ul className="intro__facts">
            {t.factsList.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
        <div className="intro__text">
          <div className="prose">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link className="btn btn--quiet" href="/about">{t.aboutMore}</Link>
        </div>
      </div>
      <div className="mains">
        <h3 className="subtitle">{t.mainStacks}</h3>
        <ul>
          {mainStacks.map((tech) => (
            <li key={tech}><BrandIcon name={tech} />{tech}</li>
          ))}
        </ul>
      </div>
      <h3 className="subtitle">{trajectory.title}</h3>
      <ExperienceList />
    </section>
  );
}
