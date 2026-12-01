"use client";
import { toneFor, useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { ClosingScene } from "../three/lazy";
import { UpdatesForm } from "../forms/UpdatesForm";
import { Render } from "./Render";
import { ByLine, Vi } from "./Vi";

/** Chapter 06. The closing shot: the device reassembled, small, in a wide and quiet landscape. */
export function Closing() {
  const e = useEdition();
  const reduced = useReducedMotion();
  return (
    <section id="updates" className="closing" data-tone={toneFor(e)} aria-labelledby="closing-title" style={{ background: e.env.horizon, color: e.ui, ["--hz" as string]: e.env.horizon, ["--fg" as string]: e.ui, ["--soft" as string]: e.uiSoft, ["--line" as string]: e.uiSoft }}>
      <Stage className="closing__stage" label="The वि device, reassembled, in a wide and quiet landscape." poster={<Render code={e.code} view="three-quarter" alt="" />}>
        {(ready) => <ClosingScene edition={e} reduced={reduced} onReady={ready} />}
      </Stage>
      <div className="closing__veil" aria-hidden />
      <div className="wrap closing__copy">
        <p className="kicker">06 · the closing shot</p>
        <h2 id="closing-title" className="closing__title">
          The goal is
          <br />
          to need nothing.
        </h2>
      </div>
      <div className="wrap closing__end">
        <div className="closing__mark">
          <Vi />
          <ByLine />
        </div>
        <div className="closing__form">
          <p>
            वि is at the research stage. Follow the work as it moves, or stops, through each stage of validation. We will write only when there is real progress.
          </p>
          <UpdatesForm idPrefix="closing" />
        </div>
      </div>
    </section>
  );
}
