"use client";
import { useState } from "react";
import { pipeline } from "@/content/site";

type Status = "done" | "pending" | "unresolved";
/** Honest status only: two pieces of desk work are done; nothing experimental has started. */
const STEPS: Array<{ t: string; s: Status; d: string; stop?: string }> = [
  { t: "Evidence review", s: "done", d: "Existing medicines and delivery formats compared, with sources. Varenicline, cytisine and combination nicotine replacement scored within two points." },
  { t: "Design concept", s: "done", d: "The industrial design concept shown on this site. A model, not a prototype." },
  { t: "Scientific feasibility", s: "pending", d: "Expert review of whether any inhaled form of varenicline is worth testing at all.", stop: "Stops if experts judge the route unsound." },
  { t: "Regulatory consultation", s: "pending", d: "Advice from regulators in India and the UAE on whether a lawful route exists for a medicine-and-device combination.", stop: "Stops if there is no lawful route." },
  { t: "Formulation research", s: "unresolved", d: "Licensed laboratories test whether varenicline can be made into a stable, inhalable form, with impurity control.", stop: "Stops if no stable form exists." },
  { t: "Inhalation safety", s: "unresolved", d: "Inhalation toxicology before any person is exposed.", stop: "Stops on any lung-safety signal." },
  { t: "Ethics and clinical studies", s: "pending", d: "Small studies with ethics committee clearance, to learn whether any dose is tolerable." },
  { t: "Comparative effectiveness", s: "pending", d: "Randomised trials against an approved treatment such as varenicline tablets, with quitting confirmed by tests." },
  { t: "Regulatory approval", s: "pending", d: "A full submission to regulators. Only after approval could anyone use it." },
];
const label: Record<Status, string> = { done: "Complete", pending: "Not started", unresolved: "Unresolved" };

/** 07 · The research roadmap, as an interactive timeline. */
export function Roadmap() {
  const [i, setI] = useState(2);
  const cur = STEPS[i];
  return (
    <div className="road">
      <ol className="road__line" role="tablist" aria-label="Research roadmap">
        {STEPS.map((s, j) => (
          <li key={s.t} data-s={s.s}>
            <button type="button" role="tab" aria-selected={i === j} onClick={() => setI(j)}>
              <i aria-hidden />
              <span className="road__n">{String(j + 1).padStart(2, "0")}</span>
              <span className="road__t">{s.t}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="road__panel" role="tabpanel" aria-live="polite">
        <p className="road__status" data-s={cur.s}>
          {label[cur.s]}
        </p>
        <h3>{cur.t}</h3>
        <p>{cur.d}</p>
        {cur.stop && <p className="road__stop">{cur.stop}</p>}
      </div>
      <div className="road__alt">
        <h3>If the inhaled route fails</h3>
        <p>square exists to help people stop needing nicotine, not to defend one design. These routes rest on evidence that already exists:</p>
        <ul>
          {pipeline
            .filter((p) => p.code !== "SQ-01")
            .map((p) => (
              <li key={p.code}>
                <b>{p.name}.</b> {p.what}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}
