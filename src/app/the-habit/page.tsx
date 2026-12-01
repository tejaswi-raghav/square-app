import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { HabitMapper } from "@/components/HabitMapper";
import { Loop } from "@/components/sections/Loop";
import { LifeBeyond } from "@/components/sections/LifeBeyond";
import { ToneDirector } from "@/components/ui/ToneDirector";

export const metadata: Metadata = {
  title: "The habit",
  description: "An interactive explanation of the nicotine habit loop, and a private tool to map your own triggers.",
};

export default function HabitPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="loop" kicker="the habit" lines={["Know the loop", "to break it."]} lede="Dependence is chemistry and routine together. Scroll through the loop, then map your own." />
      <Loop />
      <section className="section" data-tone="paper" aria-label="Map your loop">
        <div className="wrap">
          <HabitMapper />
        </div>
      </section>
      <LifeBeyond />
    </>
  );
}
