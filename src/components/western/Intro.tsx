"use client";
import Link from "next/link";
import { Stage } from "../three/Stage";
import { IntroScene } from "../three/lazy";
import { toneFor, useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { device } from "@/content/device";
import { ByLine, Vi } from "./Vi";
import { Render } from "./Render";

/** Chapter 01. The assembled device in the desert. The product is the protagonist. */
export function Intro() {
  const e = useEdition();
  const reduced = useReducedMotion();
  return (
    <section className="intro" data-tone={toneFor(e)} aria-labelledby="intro-title" style={{ background: e.env.horizon, color: e.ui, ["--hz" as string]: e.env.horizon, ["--fg" as string]: e.ui, ["--soft" as string]: e.uiSoft, ["--line" as string]: e.uiSoft }}>
      <Stage className="intro__stage" eager label={`The वि device concept in the ${e.name} edition, turning slowly in a desert landscape.`} poster={<Render code={e.code} view="three-quarter" priority alt="" />}>
        {(ready) => <IntroScene edition={e} reduced={reduced} onReady={ready} />}
      </Stage>
      <div className="intro__veil" aria-hidden />
      <div className="wrap intro__copy">
        <p className="kicker">01 · the introduction</p>
        <h1 id="intro-title" className="intro__title">
          <Vi />
          <ByLine />
        </h1>
        <p className="intro__lede">A square therapeutic object, designed to help people leave nicotine behind. A design concept, investigational and not for human use.</p>
        <div className="intro__actions">
          <Link className="btn btn--solid" href="#inside">
            see inside
          </Link>
          <Link className="btn" href="#editions">
            three editions
          </Link>
        </div>
      </div>
      <p className="intro__status label">{device.status}</p>
    </section>
  );
}
