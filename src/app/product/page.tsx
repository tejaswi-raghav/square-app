import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Editions } from "@/components/western/Editions";
import { ExplodedDrawing } from "@/components/western/Drawing";
import { device } from "@/content/device";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Tag } from "@/components/ui/Tag";
import { Cite } from "@/components/ui/Cite";
import { pipeline } from "@/content/site";
import { inhalerHurdles, roadmap } from "@/content/report";

export const metadata: Metadata = {
  title: "Product",
  description: "वि, V by square: an industrial design concept for a square, nicotine-free therapeutic device researched around varenicline. No delivery mechanism, no formulation, no dose. Not for human use.",
};

export default function ProductPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="001" kicker="वि · V by square. · product concept" lines={["The ritual,", "without the nicotine."]} lede="A square object designed to keep what people find hardest to give up, the grip, the breath, the pause, while carrying a quit medicine instead of nicotine. Everything below is a concept, shown so experts and partners can react to something real.">
        <Tag s="hypothesis">{device.status}</Tag>
      </PageHero>
      <Editions id="editions-product" />
      <section className="section" data-tone="dust" aria-labelledby="drawing-h">
        <div className="wrap">
          <h2 id="drawing-h" className="kicker">exploded side elevation</h2>
          <ExplodedDrawing />
        </div>
      </section>
      <section className="section" data-tone="paper" aria-labelledby="why">
        <div className="wrap">
          <div className="split block">
            <div><h2 id="why">Why a vape shape</h2></div>
            <div className="prose">
              <p>Quit medicines work: in a landmark trial, 44.0% of smokers on varenicline had stopped at the end of treatment, against 17.7% on placebo. But by one year, 21.9% remained quit.<Cite ids={["jorenby-2006"]} /> Tablets treat the chemistry; they leave the hand-to-mouth habit, the breath and the break.</p>
              <p>Slow replacements also don&rsquo;t match the speed people are used to: nicotine peaks about 7 minutes after a cigarette, against roughly 20 minutes to an hour for oral nicotine pouches.<Cite ids={["pouch-pk-2021", "pouch-pk-2022"]} /> square asks whether the ritual itself can be kept, emptied of nicotine, and used to deliver a medicine that blunts nicotine&rsquo;s reward.</p>
              <Tag s="hypothesis" />
            </div>
          </div>
          <div className="split block">
            <div><h2>Why varenicline</h2></div>
            <div className="prose">
              <p>It has the strongest evidence of any quit medicine in smokers: it more than doubles quit rates against placebo.<Cite ids={["cochrane-partial-agonists"]} /> It has also helped people quit vaping, where nicotine replacement has not shown an effect.<Cite ids={["vape-meta-2026"]} /> And the molecule has been developed for a non-swallowed route before: it is approved as a nasal spray, though for dry eye, not for quitting.<Cite ids={["tyrvaya-label"]} /> Inhaled medicine-and-device products for quitting have also reached studies in people, though they deliver nicotine.<Cite ids={["qnovia-2024"]} /></p>
              <p>None of that shows that breathing varenicline in is safe or works. Our own research report recommended a swallowed cytisine tablet for a first product, for exactly that reason.</p>
            </div>
          </div>
          <div className="split block">
            <div><h2>What has to be proven first</h2></div>
            <div>
              <ul className="plain">
                {inhalerHurdles.map((h) => (
                  <li key={h.t}>
                    <b>{h.t}.</b> {h.d}
                    {h.cite && <Cite ids={h.cite} />}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="split block">
            <div><h2>Roadmap</h2></div>
            <ol className="timeline">
              {roadmap.map((r) => (
                <li key={r.stage} data-done="false">
                  <span className="label">{r.stage}</span>
                  <span className="timeline__sq" aria-hidden="true" />
                  <p>{r.what}</p>
                </li>
              ))}
            </ol>
            <p className="label" style={{ marginTop: 16 }}>In India each trial phase needs CDSCO permission; listed fees are INR 3 lakh for Phase 1 and INR 2 lakh for Phases 2–4.<Cite ids={["ndct-fees"]} /></p>
          </div>
          <div className="split block">
            <div><h2>What it is not</h2></div>
            <div className="prose">
              <ul>
                <li>Not a vape, an e-cigarette or a nicotine product. No delivery mechanism has been designed: the model holds no drug, no nicotine and no flavours.</li>
                <li>Not something to copy: never put varenicline or any medicine into a vape or nebuliser.</li>
                <li>Not a cure. Nothing cures addiction.</li>
                <li>Not for sale, and not approved by any regulator.</li>
              </ul>
              <p>In India, devices that heat a substance to make an aerosol are banned unless licensed as a medicine.<Cite ids={["peca-2019"]} /> square could only ever exist as a licensed, prescription product.</p>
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
        </div>
      </section>
    </>
  );
}
