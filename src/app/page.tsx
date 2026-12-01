import { ToneDirector } from "@/components/ui/ToneDirector";
import { Intro } from "@/components/western/Intro";
import { Editions } from "@/components/western/Editions";
import { Inside } from "@/components/western/Inside";
import { Purpose } from "@/components/western/Purpose";
import { Research } from "@/components/western/Research";
import { Closing } from "@/components/western/Closing";

/**
 * The landing page: six chapters. The product is the protagonist, the landscape the atmosphere,
 * the exploded view the spectacle, and the science the foundation.
 */
export default function Home() {
  return (
    <>
      <ToneDirector />
      <Intro />
      <Editions />
      <Inside />
      <Purpose />
      <Research />
      <Closing />
    </>
  );
}
