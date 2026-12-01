import Link from "next/link";
import { openQuestions, safety } from "@/content/site";
import type { Strength } from "@/content/site";
import { Cite } from "../ui/Cite";
import { Mark } from "../ui/Mark";
import { Tag } from "../ui/Tag";

export const evidenceRows: Array<{ claim: string; about: "existing" | "square"; strength: Strength; label?: string; cite?: string[] }> = [
  { claim: "Behavioural support, digital tools and medicines help adults quit tobacco, including smokeless tobacco.", about: "existing", strength: "established", label: "WHO guideline", cite: ["who-guideline-2024"] },
  { claim: "Varenicline more than doubles six-month quit rates against placebo (risk ratio 2.32, 95% CI 2.15–2.51).", about: "existing", strength: "established", label: "high certainty", cite: ["cochrane-partial-agonists"] },
  { claim: "Cytisine improves quit rates against placebo (1.30, 1.15–1.47); studies vary a lot.", about: "existing", strength: "established", label: "moderate certainty", cite: ["cochrane-partial-agonists"] },
  { claim: "Cytisine was not shown to be as good as varenicline in a 1,452-person head-to-head trial.", about: "existing", strength: "established", label: "single trial", cite: ["courtney-2021"] },
  { claim: "For smokeless tobacco, counselling and varenicline probably help; nicotine replacement may.", about: "existing", strength: "emerging", cite: ["cochrane-slt-2025"] },
  { claim: "Counselling plus mobile messages was feasible in Indian primary care, with higher checked abstinence than usual care.", about: "existing", strength: "emerging", label: "feasibility trial", cite: ["certain-2024"] },
  { claim: "A dentist referral, reliable follow-up and a clinic-run check will help more people quit.", about: "square", strength: "concept", label: "untested" },
  { claim: "A medicine course could help people who use smokeless tobacco (SQ-02).", about: "square", strength: "hypothesis" },
];

export function Evidence() {
  return (
    <section className="section evidence" data-tone="paper" aria-labelledby="evidence-title">
      <div className="wrap">
        <Mark n="08">the evidence</Mark>
        <h2 id="evidence-title" className="evidence__title">
          What is known.
          <br />
          <span className="soft">What is not.</span>
        </h2>
        <div className="evidence__cols">
          {(["existing", "square"] as const).map((group) => (
            <div key={group}>
              <h3 className="evidence__h">{group === "existing" ? "About existing treatments" : "About square specifically"}</h3>
              <ul className="evidence__list">
                {evidenceRows
                  .filter((r) => r.about === group)
                  .map((r) => (
                    <li key={r.claim}>
                      <p>
                        {r.claim}
                        {r.cite && <Cite ids={r.cite} />}
                      </p>
                      <Tag s={r.strength}>{r.label ? `${r.strength === "established" ? "Established" : r.strength === "emerging" ? "Early evidence" : r.strength === "concept" ? "Design concept" : "Hypothesis"} · ${r.label}` : undefined}</Tag>
                    </li>
                  ))}
              </ul>
              {group === "square" && (
                <div className="evidence__status">
                  <p className="label">regulatory status</p>
                  <p>No square product is approved anywhere and nothing has been submitted to a regulator. square has run no clinical study.</p>
                  <p className="label">development stage</p>
                  <p>Validation: interviews with users and dentists, and conversations with partners. A pilot would need ethics approval first.</p>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="evidence__cols evidence__more">
          <div>
            <h3 className="evidence__h">Safety</h3>
            <ul className="plain">
              {safety.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="evidence__h">Open questions</h3>
            <ul className="plain">
              {openQuestions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link className="btn" href="/research">
          research and sources
        </Link>
      </div>
    </section>
  );
}
