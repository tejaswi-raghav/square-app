import Link from "next/link";
import { evidenceRows } from "../sections/Evidence";
import { approaches, heatedVape, inhalerHurdles, roadmap } from "@/content/report";
import { Cite } from "../ui/Cite";
import { Tag } from "../ui/Tag";
import { Band } from "./Band";

/** Chapter 05. What is established about varenicline, and what is only a hypothesis about वि. */
export function Research() {
  const known = evidenceRows.filter((r) => r.about === "existing");
  const ours = evidenceRows.filter((r) => r.about === "square");
  return (
    <section className="research" data-tone="shadow" aria-labelledby="research-title">
      <Band img="materials" kicker="05 · the research" id="research-title">
        What is known.
        <br />
        <em>What is not.</em>
      </Band>
      <div className="wrap chapter chapter--banded">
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
        <h3 className="research__h research__h--gap">Why not simply put varenicline in a vape</h3>
        <ul className="hurdles">
          {heatedVape.map((h) => (
            <li key={h.t}>
              <h4>{h.t}</h4>
              <p>
                {h.d}
                <Cite ids={h.cite} />
              </p>
            </li>
          ))}
        </ul>
        <div className="research__table">
          <table className="table">
            <caption className="sr-only">Approaches compared</caption>
            <thead>
              <tr>
                <th scope="col">approach</th>
                <th scope="col">how</th>
                <th scope="col">evidence in people</th>
                <th scope="col">main risks</th>
              </tr>
            </thead>
            <tbody>
              {approaches.map((a) => (
                <tr key={a.name}>
                  <th scope="row">{a.name}</th>
                  <td>{a.how}</td>
                  <td>{a.evidence}</td>
                  <td>
                    {a.risk}
                    {a.cite && <Cite ids={a.cite} />}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="research__now">
          That is why वि is drawn around a sealed, unheated research module, and why our first product route remains a swallowed tablet course. Whether any
          inhaled form is possible is the first question to answer, not an assumption.
        </p>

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
