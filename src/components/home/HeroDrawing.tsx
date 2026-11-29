"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { useLanguage } from "@/lib/language";

const COFFEE_BREAK_MS = 2600;
const coffeeTiming = {
  "--coffee-duration": `${COFFEE_BREAK_MS}ms`,
} as CSSProperties;

export default function HeroDrawing({ ready }: { ready: boolean }) {
  const [greeting, setGreeting] = useState(false);
  const [takingBreak, setTakingBreak] = useState(false);
  const { language } = useLanguage();
  const isPortuguese = language === "pt-BR";

  useEffect(() => {
    if (!ready) return;

    const show = window.setTimeout(() => setGreeting(true), 1900);
    const hide = window.setTimeout(() => setGreeting(false), 5000);

    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [ready]);

  useEffect(() => {
    if (!takingBreak) return;

    const timer = window.setTimeout(() => setTakingBreak(false), COFFEE_BREAK_MS);
    return () => window.clearTimeout(timer);
  }, [takingBreak]);

  const greetingText = isPortuguese ? "Oi! Bom te ver por aqui." : "Hi! Nice to see you here.";
  const coffeeText = isPortuguese ? "Pausa pro café!" : "Coffee break!";

  return (
    <div
      className={`hero-drawing${ready ? " hero-drawing--ready" : ""}`}
      data-coffee={takingBreak}
      style={coffeeTiming}
    >
      <div className="hero-drawing__status" role="status">
        {(greeting || takingBreak) && (
          <span className="hero-drawing__bubble">{takingBreak ? coffeeText : greetingText}</span>
        )}
      </div>
      <button
        type="button"
        className="hero-drawing__button"
        disabled={!ready}
        aria-disabled={takingBreak}
        aria-label={isPortuguese ? "Dar café ao gato" : "Give the cat coffee"}
        onClick={() => {
          if (!takingBreak) setTakingBreak(true);
        }}
      >
        <svg aria-hidden="true" viewBox="0 0 480 312" fill="none">
          <g
            className="hero-drawing__scene"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <g className="hero-drawing__headphones">
              <path
                className="hero-drawing__trace"
                pathLength="1"
                d="M144 84C159 45 204 23 257 29c51 6 91 36 94 82M158 79c15-28 53-40 92-34 44 6 81 31 88 61"
              />
              <path
                d="M141 92c-19 2-35 20-38 39-3 19 6 32 20 35l22 5 24-70Z"
                fill="var(--drawing-device)"
              />
              <path
                d="M136 96l4-11c1-2 2-3 4-2l16 4-3 12Z"
                fill="var(--drawing-device)"
              />
              <path
                d="M164 98c-13-6-25 0-34 14-9 14-14 36-14 48 0 14 9 17 18 15 13-4 26-29 30-51 3-10 3-20 0-26Z"
                fill="var(--drawing-pad)"
              />
            </g>

            <g className="hero-drawing__tail">
              <path
                className="hero-drawing__trace"
                pathLength="1"
                d="M311 273c18 2 35-1 45-11 7-7 8-15 5-22-2-5 0-9 4-9 6-1 10 7 10 15 0 23-22 39-53 38l-11-1Z"
                fill="var(--drawing-fur)"
              />
            </g>
            <path
              className="hero-drawing__trace"
              pathLength="1"
              d="M178 194c34-10 95-17 129-9 10 3 15 10 17 22 2 15 11 26 13 39 4 22-9 38-32 38H194Z"
              fill="var(--drawing-fur)"
            />

            <g className="hero-drawing__head">
              <path
                className="hero-drawing__trace"
                pathLength="1"
                d="M161 198c-27-10-26-43-2-80 4-26 13-48 24-50 11-3 25 13 35 32 14-1 26 0 39 4 12-12 31-27 42-25 12 2 18 23 18 45 16 20 20 44 9 62-8 13-22 19-39 23"
                fill="var(--drawing-fur)"
              />
              <path
                d="m218 103-12 19m27-20-11 22m27-21-12 23"
                stroke="var(--drawing-stripe)"
                strokeWidth="8"
              />
              <g fill="var(--drawing-blush)" stroke="none">
                <ellipse cx="151" cy="169" rx="9.5" ry="5.5" transform="rotate(8 151 169)" />
                <ellipse cx="292" cy="182" rx="10.5" ry="5.5" />
              </g>
              <g className="hero-drawing__eyes" fill="var(--drawing-face)" stroke="none">
                <path d="M178 163l13 2c-1 6-5 8-9 7-3-1-5-4-4-9Z" />
                <path d="M248 170h14c0 6-4 10-8 9-4-1-6-4-6-9Z" />
              </g>
              <path d="m212 176 13 1" stroke="var(--drawing-face)" />
            </g>

            <path
              d="m307 224 11-3m-8 13 12-3"
              stroke="var(--drawing-stripe)"
              strokeWidth="6"
            />
            <path
              d="M289 207c-1 5-3 8-7 11m40 37c-5-8-15-10-22-5-5 4-8 12-6 19"
              stroke="var(--drawing-inner-edge)"
              opacity=".8"
            />

            <g className="hero-drawing__headphones">
              <path
                d="m330 121 2-8c0-2 2-3 4-3l16 2c2 0 3 2 2 4l-1 11Z"
                fill="var(--drawing-device)"
              />
              <path
                d="M343 121c-14-9-28 4-37 22-8 15-11 34-8 47 3 12 12 17 22 12l18-11 18-56Z"
                fill="var(--drawing-pad)"
              />
              <ellipse
                cx="345"
                cy="165"
                rx="22"
                ry="41"
                transform="rotate(14 345 165)"
                fill="var(--drawing-device)"
              />
            </g>

            <g className="hero-drawing__laptop">
              <path
                d="M193 257h64c8 0 12 4 10 8-1 3-6 4-12 6l-39 10-19-10Z"
                fill="var(--drawing-device)"
              />
              <path
                className="hero-drawing__trace"
                pathLength="1"
                d="M69 197h116c7 0 12 4 14 11l17 76H87c-7 0-12-3-14-10l-17-64c-2-7 4-13 13-13Z"
                fill="var(--drawing-device)"
              />
              <g fill="var(--drawing-stripe)" stroke="none" transform="translate(123 236) skewX(12)">
                <rect width="7" height="7" rx="2" />
                <rect x="10" width="7" height="7" rx="2" />
                <rect y="10" width="7" height="7" rx="2" />
                <rect x="10" y="10" width="7" height="7" rx="2" />
              </g>
            </g>

            <g className="hero-drawing__stack" transform="translate(92 199)" strokeWidth="1.65">
              <g className="hero-drawing__stack-icon">
                <circle r="2" fill="currentColor" />
                <ellipse rx="12" ry="4.7" />
                <ellipse rx="12" ry="4.7" transform="rotate(60)" />
                <ellipse rx="12" ry="4.7" transform="rotate(120)" />
              </g>
              <g className="hero-drawing__stack-icon">
                <rect x="-11" y="-11" width="22" height="22" rx="3" />
                <text y="3.5" textAnchor="middle">TS</text>
              </g>
              <g className="hero-drawing__stack-icon">
                <path d="M-12-8h5l7 11 7-11h5L0 12Z" />
                <path d="M-7-8h4l3 5 3-5h4" />
              </g>
              <g className="hero-drawing__stack-icon">
                <rect x="-11" y="-11" width="22" height="22" rx="3" />
                <text y="3.5" textAnchor="middle">JS</text>
              </g>
            </g>

            <path
              className="hero-drawing__key-taps"
              d="m223 234-6-4m12-3-4-7m12 5 1-8"
              stroke="var(--drawing-stripe)"
              strokeWidth="4.5"
            />

            <g className="hero-drawing__coffee-paw">
              <g className="hero-drawing__typing-paw">
                <path
                  d="M282 218c-5 7-11 10-18 12-15 2-27 9-31 17-3 7 0 12 5 12 3 0 5-1 7-3 3 3 8 2 12-1l12-9"
                  fill="var(--drawing-fur)"
                  stroke="var(--drawing-inner-edge)"
                />
                <g className="hero-drawing__mug" stroke="var(--drawing-inner-edge)">
                  <path
                    className="hero-drawing__steam"
                    d="M218 233c-5-5 5-8 1-13m7 11c-4-4 4-7 2-11"
                    strokeWidth="1.5"
                  />
                  <path d="M212 239h22l-2 13c-1 5-4 8-9 8s-9-3-10-8Z" fill="var(--drawing-device)" />
                  <path d="M234 242h3c7 0 6 8-1 9h-3" />
                </g>
              </g>
            </g>
          </g>
        </svg>
      </button>
    </div>
  );
}
