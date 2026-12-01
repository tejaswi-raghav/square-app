import Link from "next/link";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Awareness } from "@/components/chapters/Awareness";
import { Cycle } from "@/components/chapters/Cycle";
import { Introducing } from "@/components/chapters/Introducing";
import { EditionStudio } from "@/components/sections/EditionStudio";
import { Inside } from "@/components/sections/Inside";
import { ScienceExplainer } from "@/components/sections/ScienceExplainer";
import { Evidence } from "@/components/sections/Evidence";
import { Beyond } from "@/components/chapters/Beyond";
import { Mark } from "@/components/ui/Mark";
import { RevealLines } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      <ToneDirector />
      <Awareness />
      <Cycle />
      <Introducing />
      <EditionStudio />
      <Inside />
      <section className="section" data-tone="carbon" aria-labelledby="science-title">
        <div className="wrap">
          <Mark n="VII">the science</Mark>
          <RevealLines id="science-title" lines={["What varenicline does,", "and what is still a question."]} className="sci__title" />
          <p className="lede">
            How dependence works, and what swallowed varenicline is proven to do. वि/V&rsquo;s inhaled concept is a separate,
            untested idea, and every claim below is labelled with its evidence.
          </p>
          <ScienceExplainer />
          <Link className="btn" href="/science">
            more on the science
          </Link>
        </div>
      </section>
      <Evidence />
      <Beyond />
    </>
  );
}
