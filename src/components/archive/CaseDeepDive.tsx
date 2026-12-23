import type { DeepDive } from "@/data/essay-grading";

/** An engineering story told inside a project's case, with its own anchor. */
export default function CaseDeepDive({ deep }: { deep: DeepDive }) {
  const { problem, solution, flow, decisions, results } = deep;

  return (
    <section id={deep.id} className="deep" aria-labelledby={`${deep.id}-title`}>
      <h3 id={`${deep.id}-title`} className="title deep__title">{deep.title}</h3>

      <div className="deep__why">
        {[problem, solution].map((part) => (
          <div key={part.label}>
            <h4 className="subtitle">{part.label}</h4>
            <p>{part.text}</p>
          </div>
        ))}
      </div>

      <div className="flow" role="group" aria-label={flow.label}>
        {flow.lanes.map((lane) => (
          <div key={lane.name} className="flow__lane" style={{ "--steps": lane.steps.length } as React.CSSProperties}>
            <h4 className="flow__when">{lane.name}</h4>
            <ol>
              {lane.steps.map((step) => (
                <li key={step.name}>
                  <strong>{step.name}</strong>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="deep__row">
        <h4 className="subtitle">{decisions.label}</h4>
        <dl className="deep__decisions">
          {decisions.items.map((d) => (
            <div key={d.name}>
              <dt>{d.name}</dt>
              <dd>{d.text}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="deep__row">
        <div>
          <h4 className="subtitle">{results.label}</h4>
          <p className="deep__note">{results.conditions}</p>
        </div>
        <div>
          {results.bars.map(({ title, before, after }) => {
            const max = Math.max(before.amount, after.amount);
            return (
              <div key={title} className="gauge">
                <h5>{title}</h5>
                <dl>
                  {[before, after].map((bar) => (
                    <div key={bar.label} style={{ "--share": bar.amount / max } as React.CSSProperties}>
                      <dt>{bar.label}</dt>
                      <dd>{bar.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
          <ul className="case__points">
            {results.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="deep__row">
        <h4 className="subtitle">{deep.stackLabel}</h4>
        <p className="deep__stack">{deep.stack.join(", ")}</p>
      </div>
    </section>
  );
}
