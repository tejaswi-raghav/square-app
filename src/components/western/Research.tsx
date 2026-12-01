import Link from "next/link";
import { evidenceRows } from "../sections/Evidence";
import { inhalerHurdles, roadmap } from "@/content/report";
import { Cite } from "../ui/Cite";
import { Tag } from "../ui/Tag";

/** Chapter 05. What is established about varenicline, and what is only a hypothesis about वि. */
export function Research() {
  const known = evidenceRows.filter((r) => r.about === "existing");
  const ours = evidenceRows.filter((r) => r.about === "square");
  return (
    <section className="chapter research" data-tone="shadow" aria-labelledby="research-title">
      <div className="wrap">
        <p className="kicker">05 · the research</p>
        <h2 id="research-title" className="chapter__title">
          What is known.
          <br />
          <em>What is not.</em>
        </h2>
        <div className="research__cols">
          <div>
            <h3 className="research__h">Established: varenicline as a tablet</h3>
            <ul className="research__list">
              {known.map((r) => (
                <li key={r.claim}>
                  <p>
                    {r.claim}
                    {r.cite && <Cite ids={r.cite} />}
                  </p>
                  <Tag s={r.strength}>{r.label}</Tag>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="research__h">Investigational: the वि concept</h3>
            <ul className="research__list">
              {ours.map((r) => (
                <li key={r.claim}>
                  <p>{r.claim}</p>
                  <Tag s={r.strength}>{r.label}</Tag>
                </li>
              ))}
            </ul>
            <div className="research__status">
              <p className="kicker">status</p>
              <p>
                Design concept only. No formulation, no prototype, no dose, no study in people, no regulatory approval. Not for sale and not for human use.
              </p>
            </div>
          </div>
        </div>
        <h3 className="research__h research__h--gap">Open scientific questions</h3>
        <ul className="hurdles">
          {inhalerHurdles.map((h) => (
            <li key={h.t}>
              <h4>{h.t}</h4>
              <p>
                {h.d}
                {h.cite && <Cite ids={h.cite} />}
              </p>
            </li>
          ))}
        </ul>
        <h3 className="research__h research__h--gap">Validation roadmap</h3>
        <ol className="roadmap">
          {roadmap.map((r, i) => (
            <li key={r.stage} data-now={i === 0}>
              <span className="roadmap__sq" />
              <h4>{r.stage}</h4>
              <p>{r.what}</p>
            </li>
          ))}
        </ol>
        <p className="label research__now">We are before stage 1. Each stage can end the project.</p>
        <Link className="btn" href="/research">
          sources and full research
        </Link>
      </div>
    </section>
  );
}
