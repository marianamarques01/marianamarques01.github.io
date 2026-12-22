"use client";

import ExperienceList from "@/components/about/ExperienceList";
import SiteHeader from "@/components/chrome/SiteHeader";
import ContactSection from "@/components/home/ContactSection";
import { useContent, useUi } from "@/lib/language";

export default function PersonView() {
  const { about, practice, trajectory, stacks, education, certifications, site } = useContent();
  const t = useUi();

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <header className="section page-head">
          <h1 className="title title--page">{about.title}</h1>
          <div className="about__intro">
            <ul className="plain-facts">
              {t.factsList.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
            <div className="prose">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <a className="btn" href={site.cv.href} download>{site.cv.label}</a>
            </div>
          </div>
        </header>

        <section id="trajectory" className="section" aria-labelledby="trajectory-title">
          <h2 id="trajectory-title" className="title">{trajectory.title}</h2>
          <p className="lead">{trajectory.lead}</p>
          <ExperienceList />
        </section>

        <section id="practice" className="practice" aria-labelledby="practice-title">
          <h2 id="practice-title" className="title title--big">{practice.title}</h2>
          <ol className="practice__steps">
            {practice.principles.map((p) => (
              <li key={p.verb}>
                <h3>{p.verb}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="stacks" className="section" aria-labelledby="stacks-title">
          <h2 id="stacks-title" className="title">{stacks.label}</h2>
          <dl className="stack-table">
            {stacks.groups.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="education" className="section study">
          <div>
            <h2 className="title">{education.label}</h2>
            <ul>
              {education.items.map((item) => (
                <li key={item.degree}>
                  <strong>{item.degree}</strong>
                  {item.institution}, {item.location}
                  <br />
                  {item.period}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="title">{certifications.label}</h2>
            <ul>
              {certifications.items.map((item) => {
                const [name, by] = item.split(" — ");
                return (
                  <li key={item}>
                    <strong>{name}</strong>
                    {by}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>
      <ContactSection />
    </>
  );
}
