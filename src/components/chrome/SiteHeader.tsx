"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import LanguageToggle from "@/components/chrome/LanguageToggle";
import ThemeToggle from "@/components/chrome/ThemeToggle";
import { useContent, useUi } from "@/lib/language";

export default function SiteHeader() {
  const { nav, site } = useContent();
  const t = useUi();
  const [open, setOpen] = useState(false);
  const pathname = usePathname().replace(/(.)\/$/, "$1");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-head" data-open={open ? "" : undefined}>
      <Link href="/" className="site-head__name">{site.name}</Link>
      <nav id="site-menu" aria-label="Site">
        <ul>
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="site-head__tools">
        <ThemeToggle />
        <LanguageToggle />
        <a className="site-head__cv" href={site.cv.href} download>{site.cv.label}</a>
        <button
          type="button"
          className="site-head__menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? t.close : t.menu}
        </button>
      </div>
    </header>
  );
}
