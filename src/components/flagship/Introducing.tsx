"use client";
import { useState } from "react";
import { editions } from "@/design/tokens";
import { setEdition, toneFor, useEdition } from "@/lib/edition";
import { device } from "@/content/device";
import { Stage } from "../three/Stage";
import { ConfigScene } from "../three/lazy";
import type { View } from "../three/flagship";
import { Plate } from "./Plate";
import { DeviceStill } from "./DeviceStill";

const VIEWS: Array<[View, string]> = [
  ["three-quarter", "Turn"],
  ["front", "Front"],
  ["rear", "Rear plate"],
  ["macro", "Detail"],
  ["packaging", "Packaging"],
];

/**
 * 04 · Introducing वि. One object, three editions, each in its own landscape. Drag to turn, scroll or
 * pinch to zoom; a few quiet text controls for presets, assembly and packaging.
 */
export function Introducing({ id = "vi", heading = true }: { id?: string; heading?: boolean }) {
  const e = useEdition();
  const [view, setView] = useState<View>("three-quarter");
  const [apart, setApart] = useState(false);
  return (
    <section id={id} className="intro4" data-tone={toneFor(e)} aria-labelledby={`${id}-title`} style={{ color: e.ui, ["--fg" as string]: e.ui, ["--soft" as string]: e.uiSoft, ["--hz" as string]: e.env.horizon }}>
      <Plate code={e.code} still />
      <Stage className="intro4__stage" label={`Interactive model of वि, ${e.name} edition. Drag to rotate, scroll or pinch to zoom.`} poster={<DeviceStill code={e.code} className="intro4__still" />}>
        {(ready) => <ConfigScene edition={e} view={view} explode={apart ? 0.55 : 0} onReady={ready} />}
      </Stage>
      <div className="intro4__head">
        {heading ? (
          <h2 id={`${id}-title`} className="intro4__title">
            <span lang="hi" className="vi">
              <span className="vi__glyph">वि</span>
            </span>
            <span className="byline">V by square.</span>
          </h2>
        ) : (
          <h2 id={`${id}-title`} className="sr-only">
            वि configurator
          </h2>
        )}
        <p className="intro4__lede">A square object built around the ritual, not the drug. The front carries one mark and an etched rider. Inside, the parts that would matter most are still research.</p>
      </div>
      <div className="intro4__bar">
        <div role="radiogroup" aria-label="Edition" className="intro4__eds">
          {editions.map((x) => (
            <button key={x.code} type="button" role="radio" aria-checked={x.code === e.code} onClick={() => setEdition(x.code)} style={{ ["--sw" as string]: x.finish }}>
              <i aria-hidden />
              <b>{x.code}</b>
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="intro4__views" role="group" aria-label="Inspect">
          {VIEWS.map(([v, l]) => (
            <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
              {l}
            </button>
          ))}
          <button type="button" aria-pressed={apart} onClick={() => setApart((a) => !a)}>
            {apart ? "Assemble" : "Take apart"}
          </button>
        </div>
        <p className="intro4__note">
          {e.env.place} Editions are colour, material and landscape only, not flavours. {device.status}
        </p>
      </div>
    </section>
  );
}
