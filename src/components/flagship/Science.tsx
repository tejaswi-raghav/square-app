import Link from "next/link";
import { Cite } from "../ui/Cite";
import { Mechanism } from "./Mechanism";

const LEDGER: Array<{ k: "established" | "hypothesis" | "unknown"; title: string; items: Array<{ t: string; cite?: string[] }> }> = [
  {
    k: "established",
    title: "Established evidence",
    items: [
      { t: "Swallowed varenicline more than doubles six-month quit rates against placebo in smokers.", cite: ["cochrane-partial-agonists"] },
      { t: "Varenicline tablets with counselling helped young people quit vaping: 51% vs 14% at the end of treatment.", cite: ["evins-2025"] },
      { t: "Cytisinicline, a related partial agonist, beat placebo in two Phase 3 trials.", cite: ["orca-2-2023", "orca-3-2025"] },
      { t: "Counselling and medication together can more than double the chance of quitting.", cite: ["who-tobacco-2025"] },
    ],
  },
  {
    k: "hypothesis",
    title: "Our research hypothesis",
    items: [
      { t: "A prescribed, sealed, unheated device might address the ritual and the chemistry together." },
      { t: "A fixed course with a lockout might stop the device becoming a new habit." },
      { t: "None of the evidence for tablets transfers to this device. It has to be earned separately." },
    ],
  },
  {
    k: "unknown",
    title: "Unknown",
    items: [
      { t: "Whether varenicline can be breathed in safely at all. No human study of inhaled varenicline has been reported.", cite: ["islam-rahman-2012"] },
      { t: "Any formulation, any dose, and lung tolerance. Even the nasal spray causes sneezing and cough in many users.", cite: ["tyrvaya-label"] },
      { t: "Stability: varenicline can form a nitrosamine impurity, the cause of a 2021 recall.", cite: ["fda-nnv"] },
      { t: "Whether keeping the ritual helps people quit or keeps the habit alive." },
    ],
  },
];

/** 06 · What the science says: the mechanism first, then a plain ledger of what is and is not known. */
export function Science() {
  return (
    <section className="sci2" data-tone="shadow" aria-labelledby="sci2-title">
      <div className="wrap">
        <h2 id="sci2-title" className="sci2__title">
          What the science
          <br />
          <em>says, and what it doesn&rsquo;t</em>
        </h2>
        <Mechanism />
        <div className="ledger">
          {LEDGER.map((col) => (
            <div key={col.k} className="ledger__col" data-k={col.k}>
              <h3>{col.title}</h3>
              <ul>
                {col.items.map((i) => (
                  <li key={i.t}>
                    {i.t}
                    {i.cite && <Cite ids={i.cite} />}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="sci2__more">
          <Link href="/science">How dependence works, step by step</Link>
          <Link href="/research">The full evidence and every source</Link>
        </p>
      </div>
    </section>
  );
}
