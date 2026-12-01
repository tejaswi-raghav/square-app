import { ToneDirector } from "@/components/ui/ToneDirector";
import { Hero } from "@/components/sections/Hero";
import { Loop } from "@/components/sections/Loop";
import { Gap } from "@/components/sections/Gap";
import { Meet } from "@/components/sections/Meet";
import { ScienceExplainer } from "@/components/sections/ScienceExplainer";
import { Inside } from "@/components/sections/Inside";
import { LifeBeyond } from "@/components/sections/LifeBeyond";
import { Evidence } from "@/components/sections/Evidence";
import { Closing } from "@/components/sections/Closing";
import { Mark } from "@/components/ui/Mark";
import { RevealLines } from "@/components/ui/Reveal";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <ToneDirector />
      <Hero />
      <Gap />
      <Loop />
      <Meet />
      <section className="section" data-tone="oscuro" aria-labelledby="science-title">
        <div className="wrap">
          <Mark n="05">the science</Mark>
          <RevealLines id="science-title" lines={["Nicotine teaches.", "Quitting unlearns."]} className="sci__title" />
          <p className="lede">How dependence works, from one receptor to a habit, and what existing medicines change. Switch between a simple and a detailed explanation.</p>
          <ScienceExplainer />
          <Link className="btn" href="/science">
            more on the science
          </Link>
        </div>
      </section>
      <Inside />
      <LifeBeyond />
      <Evidence />
      <Closing />
    </>
  );
}
