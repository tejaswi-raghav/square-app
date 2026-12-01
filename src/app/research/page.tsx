import type { Metadata } from "next";
import { PageHead } from "@/components/flagship/PageHead";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Tag } from "@/components/ui/Tag";
import { milestones, openQuestions, pipeline, strengthLabel, type Strength } from "@/content/site";
import { sources } from "@/content/sources";
import { evidenceRows } from "@/components/sections/Evidence";
import { Cite } from "@/components/ui/Cite";
import { approaches, heatedVape, reportScores, reportWeights } from "@/content/report";
import { testedRegimens } from "@/content/trials";

export const metadata: Metadata = {
  title: "Research",
  description: "Development status, evidence, open questions and the full source registry behind square.",
};

const kindLabel = { review: "systematic review", trial: "trial", guideline: "guideline", government: "government", science: "scientific review", report: "report" } as const;

export default function ResearchPage() {
  return (
    <>
      <ToneDirector />
      <PageHead plate="CL" title="Show the work." lede="Where square is, what the evidence says, what we don't know, and every source we cite." />
      <section className="section" data-tone="paper" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ul className="toc" aria-label="On this page">
            {[["status", "Status"], ["pipeline", "Pipeline"], ["evidence", "Evidence"], ["inhaled", "Inhaled varenicline"], ["report", "Report"], ["safety", "Safety"], ["questions", "Open questions"], ["sources", "Sources"]].map(([id, l]) => (
              <li key={id}>
                <a href={`#${id}`}>{l}</a>
              </li>
            ))}
          </ul>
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
          <div className="split block" id="pipeline">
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
          <div className="split block" id="evidence">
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
          <div className="split block" id="inhaled">
            <div><h2>Why not simply put varenicline in a vape</h2></div>
            <div>
              <ul className="plain">
                {heatedVape.map((h) => (
                  <li key={h.t}>
                    <b>{h.t}.</b> {h.d}
                    <Cite ids={h.cite} />
                  </li>
                ))}
              </ul>
              <table className="table" style={{ marginTop: 32 }}>
                <caption className="sr-only">Approaches compared</caption>
                <thead>
                  <tr><th scope="col">approach</th><th scope="col">how</th><th scope="col">evidence in people</th><th scope="col">main risks</th></tr>
                </thead>
                <tbody>
                  {approaches.map((a) => (
                    <tr key={a.name}>
                      <th scope="row">{a.name}</th>
                      <td>{a.how}</td>
                      <td>{a.evidence}</td>
                      <td>{a.risk}{a.cite && <Cite ids={a.cite} />}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="split block" id="report">
            <div><h2>From our research report</h2></div>
            <div>
              <p className="soft measure">
                We scored existing medicines and delivery formats on weighted criteria (
                {reportWeights.map((w) => `${w.k.toLowerCase()} ${w.w}%`).join(", ")}). Scores out of 10 are judgements from
                the evidence, not measurements. The inhaler was not scored: there is no human evidence to score it on.
              </p>
              <div style={{ overflowX: "auto" }}>
                <table className="table">
                  <thead><tr><th scope="col">Option</th><th scope="col">Score</th><th scope="col">Why</th></tr></thead>
                  <tbody>
                    {reportScores.map((r) => (
                      <tr key={r.option}>
                        <td>{r.option}</td>
                        <td>{r.score.toFixed(2)}</td>
                        <td>{r.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="soft measure" style={{ marginTop: 20 }}>
                The report recommended a swallowed tablet for a first product. We are pursuing the inhaler as a longer-term
                concept, knowing it starts further from the evidence.
              </p>
            </div>
          </div>
          <div className="split block">
            <div><h2>Regimens tested in trials</h2></div>
            <div>
              <p className="soft measure">What published trials gave participants, under medical supervision. These are facts about studies, not instructions, and not square&rsquo;s dosing. square has no dose.</p>
              <div style={{ overflowX: "auto" }}>
                <table className="table">
                  <thead><tr><th scope="col">Trial</th><th scope="col">Medicine</th><th scope="col">Regimen tested</th></tr></thead>
                  <tbody>
                    {testedRegimens.map((t) => (
                      <tr key={t.trial}>
                        <td>{t.trial}<Cite ids={t.cite} /></td>
                        <td>{t.drug}</td>
                        <td>{t.regimen}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div className="split block" id="safety">
            <div><h2>Safety signals we are watching</h2></div>
            <ul className="plain">
              <li>Varenicline caused nausea in 28.1% of people in its landmark trial.<Cite ids={["jorenby-2006"]} /></li>
              <li>In the ORCA-3 trial, four participants died, all in cytisinicline groups; the authors judged all four unrelated or unlikely to be related to the drug, and no serious adverse event was judged treatment-related.<Cite ids={["orca-3-2025"]} /></li>
              <li>Varenicline batches were recalled in 2021 over a nitrosamine impurity.<Cite ids={["fda-nnv"]} /></li>
              <li>Nothing is known about the lung safety of inhaled varenicline for quitting.</li>
            </ul>
          </div>
          <div className="split block" id="questions">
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
