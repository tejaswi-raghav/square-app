import Link from "next/link";
import { openQuestions, safety } from "@/content/site";
import type { Strength } from "@/content/site";
import { Cite } from "../ui/Cite";
import { Mark } from "../ui/Mark";
import { Tag } from "../ui/Tag";

export const evidenceRows: Array<{ claim: string; about: "existing" | "square"; strength: Strength; label?: string; cite?: string[] }> = [
  { claim: "Behavioural support, digital tools and medicines help adults quit tobacco, including smokeless tobacco.", about: "existing", strength: "established", label: "WHO guideline", cite: ["who-guideline-2024"] },
  { claim: "Varenicline more than doubles six-month quit rates against placebo (risk ratio 2.32, 95% CI 2.15–2.51).", about: "existing", strength: "established", label: "high certainty", cite: ["cochrane-partial-agonists"] },
  { claim: "In a 1,025-person trial, 44.0% on varenicline vs 17.7% on placebo were abstinent at weeks 9–12; 21.9% vs 8.4% through a year. Nausea affected 28.1%.", about: "existing", strength: "established", label: "landmark trial", cite: ["jorenby-2006"] },
  { claim: "Varenicline helped people quit vaping (pooled OR 2.52); nicotine replacement did not show a significant effect.", about: "existing", strength: "emerging", label: "4 small trials", cite: ["vape-meta-2026"] },
  { claim: "In 261 young people who vaped, varenicline tablets plus counselling gave 51% vs 14% abstinence at the end of treatment and 28% vs 7% at six months.", about: "existing", strength: "established", label: "randomised trial", cite: ["evins-2025"] },
  { claim: "Cytisinicline, a related partial agonist, beat placebo in two US Phase 3 trials: about 33% vs 7%, and 30.3% vs 9.4%, at the end of a 12-week course.", about: "existing", strength: "established", label: "two Phase 3 trials", cite: ["orca-2-2023", "orca-3-2025"] },
  { claim: "Cytisine was not shown to be as good as varenicline in a 1,452-person head-to-head trial using a shorter course.", about: "existing", strength: "established", label: "single trial", cite: ["courtney-2021"] },
  { claim: "For smokeless tobacco, counselling and varenicline probably help; nicotine replacement may.", about: "existing", strength: "emerging", cite: ["cochrane-slt-2025"] },
  { claim: "Varenicline breathed in can help people quit, at some safe dose.", about: "square", strength: "hypothesis", label: "untested, no dose exists" },
  { claim: "Heated in a vape, it would not work like nicotine: one dose already fills the receptors without easing withdrawal, and heat risks breakdown and impurities.", about: "square", strength: "established", label: "why we do not heat it", cite: ["lotfipour-2012", "fda-nnv"] },
  { claim: "Keeping the hand-and-breath ritual, without nicotine, helps people stay quit.", about: "square", strength: "hypothesis", label: "untested" },
  { claim: "A lockout and a fixed course stop the device becoming a new habit.", about: "square", strength: "concept", label: "design goal" },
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
                  <p>No square product is approved anywhere and nothing has been submitted to a regulator. No formulation, prototype or study exists. In India, a device that heats a substance to make an aerosol is banned unless it is a licensed medicine; square is designed not to heat, and could only exist as a licensed prescription product.<Cite ids={["peca-2019"]} /></p>
                  <p className="label">development stage</p>
                  <p>Concept. Next: regulatory and inhalation-science advice, and whether varenicline can be formulated for inhalation at all.</p>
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
