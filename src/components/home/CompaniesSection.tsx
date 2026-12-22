"use client";

import { useRef } from "react";
import { useUi } from "@/lib/language";

/** `ratio` is width / height of the file; `scale` enlarges marks with small print. Without a file, the name is set in type. */
type Company = { name: string; file?: string; ratio?: number; label?: string; scale?: number };

const team: Company[] = [
  { name: "Avaliza", file: "avaliza.svg", ratio: 596 / 139 },
  { name: "Afilio", file: "afilio.svg", ratio: 154.552 / 32.745 },
  { name: "PEC TEC" },
  { name: "Vale", file: "vale.webp", ratio: 461 / 180 },
  { name: "green4T", file: "green4t.webp", ratio: 624 / 180 },
  { name: "Teknisa", file: "teknisa.svg", ratio: 1243 / 159 },
];

const clients: Company[] = [
  { name: "Projeto Desenvolve", file: "desenvolve.webp", ratio: 350 / 64, scale: 1.15 },
  { name: "SWS Segurança", file: "sws.svg", ratio: 1, label: "SWS Segurança" },
  { name: "Universidade FUMEC", file: "fumec.webp", ratio: 623 / 180 },
  { name: "LINK comunicação", file: "link.webp", ratio: 1.48 },
  { name: "Liderban", file: "liderban.webp", ratio: 306 / 40 },
  { name: "Superenge", file: "superenge.svg", ratio: 355.3 / 69.19 },
  { name: "Vinil Vivo", file: "vinilvivo.webp", ratio: 543 / 180, scale: 1.2 },
  { name: "Cineclube Méliès", file: "cineclube.webp", ratio: 323 / 180 },
];

/** The institutions behind SACHA, as credited on its own site. */
const research: Company[] = [
  { name: "IFES Campus Vitória", file: "ifes.webp", ratio: 149 / 200, label: "IFES Campus Vitória" },
  { name: "UCLouvain", file: "uclouvain.webp", ratio: 1112 / 174 },
  { name: "CONFAP", file: "confap.webp", ratio: 950 / 200, scale: 1.3 },
  { name: "Wallonie-Bruxelles International", file: "wbi.webp", ratio: 320 / 179, scale: 1.3 },
];

const REACH = 420;

function Logo({ company: { name, file, ratio = 1, label, scale = 1 } }: { company: Company }) {
  if (!file) return <span className="wall__name">{name}</span>;
  const style = {
    "--src": `url(/logos/${file})`,
    "--r": ratio,
    // same visual weight for wide and tall marks
    "--w": Math.sqrt(ratio) * scale,
  } as React.CSSProperties;
  return (
    <>
      <span className="logo" style={style} {...(label ? { "aria-hidden": true } : { role: "img", "aria-label": name })} />
      {label && <span className="wall__label">{label}</span>}
    </>
  );
}

export default function CompaniesSection() {
  const t = useUi();
  const root = useRef<HTMLElement>(null);

  /** The cursor is the lamp: it lights the grid lines, the cells and the marks around it. */
  const light = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const lit = [...(root.current?.querySelectorAll<HTMLElement>(".wall ul, .wall li") ?? [])].map((el) => {
      const box = el.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      const near = Math.max(0, 1 - Math.hypot(x - box.width / 2, y - box.height / 2) / REACH);
      return { el, x, y, near };
    });
    lit.forEach(({ el, x, y, near }) => {
      el.style.setProperty("--x", `${x.toFixed(0)}px`);
      el.style.setProperty("--y", `${y.toFixed(0)}px`);
      if (el.tagName === "LI") el.style.setProperty("--near", near.toFixed(3));
    });
    root.current?.setAttribute("data-lit", "");
  };

  return (
    <section
      ref={root}
      id="companies"
      className="section companies"
      aria-labelledby="companies-title"
      onPointerMove={light}
      onPointerLeave={() => root.current?.removeAttribute("data-lit")}
    >
      <h2 id="companies-title" className="title title--big">{t.companiesTitle}</h2>
      {[
        { label: t.companiesTeam, list: team, big: true },
        { label: t.companiesProjects, list: clients },
        { label: t.companiesResearch, note: t.companiesResearchNote, list: research },
      ].map(({ label, note, list, big }) => (
        <div key={label} className={big ? "wall wall--big" : "wall"}>
          <div className="wall__head">
            <h3 className="subtitle">{label}</h3>
            {note && <p>{note}</p>}
          </div>
          <ul>
            {list.map((company) => (
              <li key={company.name}><Logo company={company} /></li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
