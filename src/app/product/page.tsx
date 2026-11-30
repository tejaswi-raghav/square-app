import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Meet } from "@/components/sections/Meet";
import { Inside } from "@/components/sections/Inside";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Tag } from "@/components/ui/Tag";
import { Cite } from "@/components/ui/Cite";
import { kit, pipeline } from "@/content/site";

export const metadata: Metadata = {
  title: "Product",
  description: "The square kit: an industrial design concept for a quit kit handed over at the dentist's chair. Not manufactured, not for sale.",
};

export default function ProductPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="sq-01" kicker="product" lines={["A kit, not", "a cigarette pack."]} lede="Designed for the moment a dentist says “you should stop”, and the weeks after. Every part below is a concept, shown so partners can react to something real.">
        <Tag s="concept">{kit.status}</Tag>
      </PageHero>
      <Meet />
      <Inside />
      <section className="section" data-tone="paper" aria-labelledby="intended">
        <div className="wrap">
          <div className="split block">
            <div><h2 id="intended">What it is meant to do</h2></div>
            <div className="prose">
              <p>In a national survey in India, only 40.5% of people who use smokeless tobacco reported advice to quit from a health worker, against 67.5% of smokers, and that advice roughly doubled the odds of trying.<Cite ids={["tcp-india-advice"]} /> India already runs a free quitline and thousands of cessation centres.<Cite ids={["ntcp-cessation"]} /> square&rsquo;s intended job is to connect the two: start in the chair, keep in touch, and record a checked result at follow-up.</p>
              <h3>Intended benefits (untested)</h3>
              <ul>
                <li>More people referred from a dental visit into support that already exists.</li>
                <li>Fewer referrals lost between the clinic and the first call.</li>
                <li>A checked quit result that clinics and programmes can count.</li>
              </ul>
              <p className="soft">These are design goals. square has not been tested with users, and no outcome has been measured.</p>
            </div>
          </div>
          <div className="split block">
            <div><h2>What it is not</h2></div>
            <div className="prose">
              <ul>
                <li>Not a medicine, a nicotine product or a substitute for tobacco.</li>
                <li>Not a cure. Nothing cures addiction.</li>
                <li>Not for sale, and not approved by any regulator.</li>
              </ul>
            </div>
          </div>
          <div className="split block">
            <div><h2>Pipeline</h2></div>
            <div className="pipeline">
              {pipeline.map((p) => (
                <article key={p.code} data-s={p.strength}>
                  <p className="mark"><b>{p.code}</b> {p.stage}</p>
                  <h3>{p.name}</h3>
                  <p>{p.what}</p>
                  <Tag s={p.strength} />
                </article>
              ))}
            </div>
          </div>
          <div className="split block">
            <div><h2>Packaging principles</h2></div>
            <div className="prose">
              <ul>
                <li>Square, flat and matte. No slide-and-shell format, no foil, no gloss: nothing that reads as a cigarette or gutka pack.</li>
                <li>No images of tobacco, smoke or people using it.</li>
                <li>Tobacco-wrapper colours used flat, as a reminder of what the kit helps leave behind.</li>
                <li>Recyclable board and moulded pulp; one ink.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
