"use client";
import { toneFor, useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { HeroScene } from "../three/lazy";
import { Plate } from "./Plate";
import { DeviceStill } from "./DeviceStill";

/**
 * Poster hero: the device stands full-bleed in the landscape; the words sit on a small paper plate at
 * the image's base, like the label under a photograph in a museum.
 */
export function Hero() {
  const e = useEdition();
  const reduced = useReducedMotion();
  return (
    <section className="hero hero--poster" data-tone={toneFor(e)} aria-labelledby="hero-title" style={{ color: e.ui, ["--fg" as string]: e.ui, ["--soft" as string]: e.uiSoft, ["--hz" as string]: e.env.horizon }}>
      <Plate code={e.code} still={reduced} />
      <Stage className="hero__stage" eager label="The वि device concept, a square object with an etched front, standing in a desert landscape." poster={<DeviceStill code={e.code} className="hero__still" priority />}>
        {(ready) => <HeroScene edition={e} reduced={reduced} onReady={ready} />}
      </Stage>
      <p className="hero__caption">
        वि, {e.name} edition
        <br />
        Industrial design concept, 2026
      </p>
      <div className="hero__label">
        <h1 id="hero-title" className="hero__title">
          Break the pattern.
        </h1>
        <p className="hero__lede">An investigational approach to nicotine dependence, between chemistry and habit.</p>
        <a className="hero__go" href="#cycle">
          Explore the concept
        </a>
        <p className="hero__status">Research stage. Not tested in people, not approved, not for human use.</p>
      </div>
    </section>
  );
}
