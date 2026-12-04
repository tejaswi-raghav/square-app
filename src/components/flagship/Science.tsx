import Link from "next/link";
import { Cite } from "../ui/Cite";
import { Synapse } from "./Synapse";

const LEDGER: Array<{ k: "established" | "hypothesis" | "unknown"; title: string; t: string; cite?: string[] }> = [
  { k: "established", title: "Known", t: "Varenicline tablets more than double quit rates.", cite: ["cochrane-partial-agonists"] },
  { k: "hypothesis", title: "Hypothesis", t: "A sealed, prescribed object might treat the ritual too." },
  { k: "unknown", title: "Unknown", t: "Whether inhaled varenicline is safe at all. No human study exists.", cite: ["islam-rahman-2012"] },
];

/** 06 · What the science says: the mechanism first, then a plain ledger of what is and is not known. */
export function Science() {
  return (
    <section className="sci2 sci2--film" data-tone="oscuro" aria-labelledby="sci2-title">
      <div className="wrap sci2__card">
        <h2 id="sci2-title" className="sci2__title">
          What the science says, and what it doesn&rsquo;t
        </h2>
      </div>
      <Synapse />
      <div className="wrap">
        <div className="ledger">
          {LEDGER.map((col) => (
            <div key={col.k} className="ledger__col" data-k={col.k}>
              <h3>{col.title}</h3>
              <p>
                {col.t}
                {col.cite && <Cite ids={col.cite} />}
              </p>
            </div>
          ))}
        </div>
        <p className="sci2__more">
          <Link href="/science">How dependence works</Link>
          <Link href="/research">Every source</Link>
        </p>
      </div>
    </section>
  );
}
