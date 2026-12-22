"use client";

import { useState } from "react";
import { useContent } from "@/lib/language";

export default function ExperienceList({ headingLevel = "h3" }: { headingLevel?: "h3" }) {
  const { trajectory } = useContent();
  const [open, setOpen] = useState(0);
  const Heading = headingLevel;

  return (
    <ol className="jobs">
      {trajectory.steps.map((step, i) => (
        <li key={step.org} className="job" data-open={open === i ? "" : undefined}>
          <Heading>
            <button
              type="button"
              aria-expanded={open === i}
              aria-controls={`job-${i}`}
              onClick={() => setOpen(open === i ? -1 : i)}
            >
              <span className="job__org">{step.org}</span>
              <span className="job__period">{step.period}</span>
            </button>
          </Heading>
          <div id={`job-${i}`} className="job__body" inert={open !== i}>
            <div>
              <p className="job__role">{step.role}</p>
              <p className="job__shift">{step.shift}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
