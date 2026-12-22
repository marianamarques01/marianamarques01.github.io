"use client";

import { useEffect, useState } from "react";
import RestingCat from "@/components/home/RestingCat";
import { useContent, useUi } from "@/lib/language";

export default function ContactSection() {
  const { contact, site } = useContent();
  const t = useUi();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <footer id="contact" className="contact">
      <div className="contact__word">
        <h2>
          <a href={`mailto:${site.email}`} className="contact__line" onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
            }}>
            {t.talk}
          </a>
        </h2>
        <RestingCat pose="nap" />
      </div>
      <div className="contact__grid">
        <p className="lead">{contact.note}</p>
        <div className="contact__mail">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <div className="actions">
            <button type="button" className="btn" onClick={copy}>
              <span role="status">{copied ? t.copied : t.copyEmail}</span>
            </button>
            <a className="btn btn--quiet" href={site.cv.href} download>{site.cv.label}</a>
          </div>
        </div>
        <ul className="contact__links">
          <li><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
          <li><a href="tel:+5531984946938">{site.phone}</a></li>
        </ul>
      </div>
    </footer>
  );
}
