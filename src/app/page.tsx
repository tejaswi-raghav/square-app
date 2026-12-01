import { ToneDirector } from "@/components/ui/ToneDirector";
import { Hero } from "@/components/flagship/Hero";
import { Cycle } from "@/components/flagship/Cycle";
import { TwoSides } from "@/components/flagship/TwoSides";
import { Introducing } from "@/components/flagship/Introducing";
import { Inside } from "@/components/flagship/Inside";
import { Science } from "@/components/flagship/Science";
import { Closing } from "@/components/flagship/Closing";

/**
 * One narrative in seven chapters:
 * problem → understanding → research hypothesis → product concept → scientific validation.
 */
export default function Home() {
  return (
    <>
      <ToneDirector />
      <Hero />
      <Cycle />
      <TwoSides />
      <Introducing />
      <Inside />
      <Science />
      <Closing />
    </>
  );
}
