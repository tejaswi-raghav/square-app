import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Tag } from "@/components/ui/Tag";
import { milestones, openQuestions, pipeline, strengthLabel, type Strength } from "@/content/site";
import { sources } from "@/content/sources";
import { evidenceRows } from "@/components/sections/Evidence";
import { Cite } from "@/components/ui/Cite";

export const metadata: Metadata = {
  title: "Research",
  description: "Development status, evidence, open questions and the full source registry behind square.",
};

const kindLabel = { review: "systematic review", trial: "trial", guideline: "guideline", government: "government", science: "scientific review", report: "report" } as const;

export default function ResearchPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="rx" kicker="research" lines={["Show the work."]} lede="Where square is, what the evidence says, what we don't know, and every source we cite." />
      <section className="section" data-tone="paper" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="split block" id="status">
            <div><h2>Development status</h2></div>
            <div>
              <ol className="timeline">
                {milestones.map((m) => (
                  <li key={m.title} data-done={m.done}>
                    <span className="label">{m.date}</span>
                    <span className="timeline__sq" aria-label={m.done ? "done" : "not done"} />
                    <div>
                      <h3>{m.title}</h3>
                      <p>{m.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="split block">
            <div><h2>Pipeline</h2></div>
            <div className="pipeline">
              {pipeline.map((p) => (
                <article key={p.code} data-s={p.strength}>
                  <p className="mark"><b>{p.code}</b> {p.name}</p>
                  <p>{p.what}</p>
                  <p className="label">{p.stage}</p>
                  <Tag s={p.strength} />
                </article>
              ))}
            </div>
          </div>
          <div className="split block">
            <div><h2>How we label evidence</h2></div>
            <div>
              <ul className="plain">
                {(Object.keys(strengthLabel) as Strength[]).map((s) => (
                  <li key={s} style={{ paddingLeft: 0 }}>
                    <Tag s={s} />{" "}
                    {s === "established" && "Shown in systematic reviews or guidelines, for existing treatments."}
                    {s === "emerging" && "Supported by early or limited studies."}
                    {s === "hypothesis" && "square's idea. Not tested."}
                    {s === "concept" && "A design proposal. Not built or tested."}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="split block">
            <div><h2>Evidence summary</h2></div>
            <div style={{ overflowX: "auto" }}>
              <table className="table">
                <thead><tr><th scope="col">Claim</th><th scope="col">About</th><th scope="col">Strength</th></tr></thead>
                <tbody>
                  {evidenceRows.map((r) => (
                    <tr key={r.claim}>
                      <td>{r.claim}{r.cite && <Cite ids={r.cite} />}</td>
                      <td>{r.about === "square" ? "square" : "existing treatments"}</td>
                      <td><Tag s={r.strength} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="split block">
            <div><h2>Open questions</h2></div>
            <ul className="plain">{openQuestions.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
          <div className="split block" id="sources">
            <div><h2>Source registry</h2></div>
            <div>
              <p className="soft measure">Numbers match the citations across the site. Titles marked as a description are our summary of the document. Verify figures in the original before quoting them.</p>
              <ol className="sources">
                {sources.map((s, i) => (
                  <li key={s.id} id={`src-${s.id}`}>
                    <span className="n">[{i + 1}]</span>
                    <div>
                      <p>
                        <a href={s.url} rel="noopener noreferrer" target="_blank">{s.title}</a>
                        {s.descriptive && <span className="label"> (description)</span>}
                      </p>
                      <p className="label">{s.publisher} · {s.year} · {kindLabel[s.kind]}</p>
                      <p className="soft">{s.supports}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
