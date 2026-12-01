import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Cite } from "@/components/ui/Cite";

export const metadata: Metadata = {
  title: "Our story",
  description: "Why square exists: the largest group of tobacco users with the least help, and a gap between the chair and support.",
};

const numbers = [
  { n: "199M", t: "adults in India used smokeless tobacco, 2014–17", cite: ["slt-south-asia"] },
  { n: "33.2%", t: "of them had tried to quit in the past year", cite: ["gats2-india"] },
  { n: "40.5%", t: "reported advice to quit from a health worker", cite: ["tcp-india-advice"] },
  { n: "6.5%", t: "of smokeless users quit successfully, 2016–17", cite: ["tcp-india-advice"] },
];

export default function StoryPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="why" kicker="our story" lines={["The biggest group.", "The least help."]} lede="square started as a question about medicines and became a question about reach." />
      <section className="section" data-tone="maduro" aria-label="The numbers">
        <div className="wrap">
          <div className="grid" style={{ rowGap: 48 }}>
            {numbers.map((x) => (
              <div key={x.n} className="stat-col">
                <p className="h2" style={{ fontSize: "var(--step-4)", margin: 0 }}>{x.n}</p>
                <p>
                  {x.t}
                  <Cite ids={x.cite} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" data-tone="paper">
        <div className="wrap">
          <div className="split block">
            <div><h2>Where we started</h2></div>
            <div className="prose">
              <p>We set out to design a better quit medicine for India and the UAE. A review of the evidence found no clear winner among existing options: varenicline, cytisine and combination nicotine replacement were effectively tied on our scoring. A costed plan for a new medicine course did not repay its development in the base case.</p>
              <p>So we parked the medicine and looked for the larger gap.</p>
            </div>
          </div>
          <div className="split block">
            <div><h2>What we found</h2></div>
            <div className="prose">
              <p>Smokeless tobacco is the biggest tobacco habit in South Asia, yet most quitting research is about smokers.<Cite ids={["york-slt-trials"]} /> India has built real services: a free national quitline in 16 languages and over 2,000 cessation centres, 607 of them in dental colleges and private hospitals and clinics.<Cite ids={["ntcp-cessation"]} /> The quitline has helped more than 650,000 callers since 2016.<Cite ids={["who-india-quitline"]} /></p>
              <p>The gap is getting people there and staying with them. In 2021–22, 28.3% of calls to one quitline centre were answered.<Cite ids={["ntqls-mumbai"]} /></p>
            </div>
          </div>
          <div className="split block">
            <div><h2>What we&rsquo;re building</h2></div>
            <div className="prose">
              <p>A bridge from the dentist&rsquo;s chair to support that already exists, with follow-up and a checked result. We intend to work with the quitline, dental colleges and researchers already in this field, not compete with them.</p>
              <p>square is early and independent. Everything on this site is a concept until it is tested.</p>
              <Link className="btn" href="/contact">work with us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
