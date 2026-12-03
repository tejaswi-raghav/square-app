"use client";
import { toneFor, useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { HeroScene } from "../three/lazy";
import { Plate } from "./Plate";
import { DeviceStill } from "./DeviceStill";

/** Opening frame: the landscape, the object, three words. Nothing else competes. */
export function Hero() {
  const e = useEdition();
  const reduced = useReducedMotion();
  return (
    <section className="hero hero--film" data-tone={toneFor(e)} aria-labelledby="hero-title" style={{ color: e.ui, ["--fg" as string]: e.ui, ["--soft" as string]: e.uiSoft, ["--hz" as string]: e.env.horizon }}>
      <Plate code={e.code} still={reduced} />
      <Stage className="hero__stage" eager label="The वि device concept, a square object with an etched front, standing in a desert landscape." poster={<DeviceStill code={e.code} className="hero__still" priority />}>
        {(ready) => <HeroScene edition={e} reduced={reduced} onReady={ready} />}
      </Stage>
      <h1 id="hero-title" className="film__title">
        Break the
        <br />
        pattern.
      </h1>
      <p className="film__status">A research concept. Not tested, not approved, not for human use.</p>
      <a className="film__cue" href="#loop" aria-label="Begin the story">
        <i aria-hidden />
      </a>
    </section>
  );
}
