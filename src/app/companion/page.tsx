import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ToneDirector } from "@/components/ui/ToneDirector";
import { Companion } from "@/components/Companion";

export const metadata: Metadata = {
  title: "Companion app",
  description: "The वि/V companion concept: goals, craving journal, triggers, progress and support. No doses, no rewards for use.",
};

const rules = [
  "No gamification of device use: no streaks, badges or points for using it.",
  "No dose suggestions. Treatment details come only from the person's clinician.",
  "Progress means needing less: days without tobacco and fewer cravings.",
  "Setbacks are handled with support, not penalties or resets.",
  "No health data leaves the device without explicit consent (to be designed with a privacy specialist).",
];

export default function CompanionPage() {
  return (
    <>
      <ToneDirector />
      <PageHero n="app" kicker="companion" lines={["Built to be", "deleted."]} lede="The वि/V companion helps someone plan, notice triggers and get through setbacks. Its best possible outcome is that one day they stop opening it." />
      <section className="section" data-tone="carbon" aria-label="App screens">
        <div className="wrap">
          <Companion />
        </div>
      </section>
      <section className="section" data-tone="paper" aria-labelledby="rules">
        <div className="wrap split">
          <div><h2 id="rules">Design rules</h2></div>
          <ul className="plain">{rules.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
