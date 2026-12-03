import { ToneDirector } from "@/components/ui/ToneDirector";
import { Film } from "@/components/flagship/Film";
import { Introducing } from "@/components/flagship/Introducing";
import { Inside } from "@/components/flagship/Inside";
import { Science } from "@/components/flagship/Science";
import { Closing } from "@/components/flagship/Closing";

/**
 * One shot, then one object. The film carries the problem and the question; the object, its insides,
 * the evidence and the road ahead follow.
 */
export default function Home() {
  return (
    <>
      <ToneDirector />
      <Film />
      <Introducing />
      <Inside />
      <Science />
      <Closing />
    </>
  );
}
