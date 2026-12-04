import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ScienceExplainer } from "@/components/sections/ScienceExplainer";
import { Mechanism } from "@/components/flagship/Mechanism";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Cite } from "@/components/ui/Cite";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Science",
  description: "How nicotine dependence works, what existing medicines do, and what square has and has not shown.",
};

const medicines = [
  { name: "Nicotine replacement (gum, patch, lozenge)", how: "Supplies nicotine without tobacco, at a slower and steadier rate, to ease withdrawal.", evidence: "Recommended for smokers by WHO; may help smokeless users.", cite: ["who-guideline-2024", "cochrane-slt-2025"] },
  { name: "Varenicline", how: "Partial agonist at α4β2 receptors: a moderate signal that eases withdrawal, and blocks part of nicotine's effect.", evidence: "Risk ratio 2.32 vs placebo in smokers (high certainty); probably helps smokeless users.", cite: ["cochrane-partial-agonists", "cochrane-slt-2025"] },
  { name: "Cytisine", how: "Plant-derived partial agonist at the same receptors. On the WHO Essential Medicines List.", evidence: "Risk ratio 1.30 vs placebo in smokers (moderate certainty); no established evidence in smokeless users. Not FDA-approved in the US as of late 2026.", cite: ["cochrane-partial-agonists", "who-eml-cytisine", "achieve-10q-2026"] },
];

export default function SciencePage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="sci" kicker="science" lines={["From one receptor", "to a daily habit."]} lede="A simplified, cited explanation of nicotine dependence. Evidence labels say how sure the science is. Nothing here is advice to take any medicine." />
      <section className="section" data-tone="oscuro" aria-label="How a quit medicine changes the signal">
        <div className="wrap">
          <Mechanism />
        </div>
      </section>
      <section className="section" data-tone="paper" aria-label="Step by step">
        <div className="wrap">
          <ScienceExplainer />
        </div>
      </section>
      <section className="section" data-tone="paper" aria-labelledby="meds">
        <div className="wrap">
          <div className="split">
            <div><h2 id="meds">What existing medicines do</h2></div>
            <div>
              <div style={{ overflowX: "auto" }}>
                <table className="table">
                  <thead>
                    <tr><th scope="col">Medicine</th><th scope="col">How it works</th><th scope="col">Evidence</th></tr>
                  </thead>
                  <tbody>
                    {medicines.map((m) => (
                      <tr key={m.name}>
                        <th scope="row" style={{ color: "var(--fg)", fontFamily: "var(--font-sans)" }}>{m.name}</th>
                        <td>{m.how}</td>
                        <td>{m.evidence}<Cite ids={m.cite} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="label" style={{ marginTop: 20 }}>
                These are licensed or listed medicines elsewhere, described for education. They need a clinician&rsquo;s advice; some are unsuitable in pregnancy or with certain heart, kidney or mental-health conditions.
              </p>
            </div>
          </div>
          <div className="split block">
            <div><h2>Why smokeless is different</h2></div>
            <div className="prose">
              <p>Most quitting research is about cigarettes. A 2025 review of smokeless tobacco found 43 trials, 33 of them in North America and five in India.<Cite ids={["york-slt-trials"]} /> Products like gutka and khaini differ in how nicotine is absorbed and in the rituals around them, so results in smokers should not be assumed to carry over.</p>
              <p>Checking whether someone has quit is also different: a breath carbon monoxide test cannot detect smokeless use, while a cotinine test, including simple saliva tests, can.<Cite ids={["srnt-2020"]} /></p>
            </div>
          </div>
          <div className="split block">
            <div><h2>square&rsquo;s position</h2></div>
            <div className="prose">
              <p>square has not developed a medicine. Its idea is to deliver varenicline by inhalation instead of nicotine. Varenicline is approved as a tablet for quitting and as a nasal spray for dry eye; it has never been tested by inhalation for quitting, and no inhaled dose exists.<Cite ids={["tyrvaya-label"]} /></p>
              <Tag s="hypothesis" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
