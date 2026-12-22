import type { Metadata } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "@/lib/language";
import { ThemeProvider } from "@/lib/theme";
import "./globals.css";

// Mona Sans (SIL Open Font License), kept here so publishing never depends on Google Fonts answering.
const mona = localFont({
  src: "./fonts/mona-sans-latin.woff2",
  variable: "--font-mona",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

export const metadata: Metadata = {
  title: "Mariana Marques — Product Engineer",
  description:
    "Product engineer with full-stack execution and a frontend focus. Builds intelligent products at the intersection of design and code — React, TypeScript, Next.js, REST APIs, and LLM-powered systems.",
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t!=="light"){document.documentElement.setAttribute("data-theme","dark");}}catch(e){}})();`;

// The opening plays once per visit, on the home only (?splash replays it), and never outlives a failed load.
const splashInitScript = `(function(){try{var q=/[?&]splash/.exec(location.search);if(location.pathname!=="/"||location.hash||(!q&&sessionStorage.getItem("portfolio-splash"))||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var h=document.documentElement;h.setAttribute("data-splash","");setTimeout(function(){if(h.getAttribute("data-splash")==="")h.removeAttribute("data-splash")},3000)}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${mona.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: splashInitScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
