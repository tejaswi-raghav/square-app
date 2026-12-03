"use client";
import { toneFor, useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { HeroScene } from "../three/lazy";
import { Plate } from "./Plate";
import { DeviceStill } from "./DeviceStill";

/** 01 · Break the pattern. The product stands in the landscape; the type stays out of its way. */
export function Hero() {
  const e = useEdition();
  const reduced = useReducedMotion();
  return (
    <section className="hero" data-tone={toneFor(e)} aria-labelledby="hero-title" style={{ color: e.ui, ["--fg" as string]: e.ui, ["--soft" as string]: e.uiSoft, ["--hz" as string]: e.env.horizon }}>
      <Plate code={e.code} still={reduced} />
      <Stage className="hero__stage" eager label="The वि device concept, a square object with an etched front, standing in a desert landscape." poster={<DeviceStill code={e.code} className="hero__still" priority />}>
        {(ready) => <HeroScene edition={e} reduced={reduced} onReady={ready} />}
      </Stage>
      <div className="hero__copy">
        <h1 id="hero-title" className="hero__title">
          Break the
          <br />
          pattern.
        </h1>
        <p className="hero__lede">An investigational approach to nicotine dependence, exploring the relationship between chemistry and habit.</p>
        <a className="hero__go" href="#cycle">
          Explore the concept
        </a>
      </div>
      <p className="hero__status">
        <b>Research stage</b> · A design concept for वि. Not tested in people, not approved, not for human use.
      </p>
    </section>
  );
}
