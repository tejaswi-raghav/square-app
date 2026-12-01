"use client";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { site } from "@/content/site";
import { Stage } from "../three/Stage";
import { KitDrawing } from "../three/KitDrawing";
import { ClosingScene } from "../three/lazy";
import { UpdatesForm } from "../forms/UpdatesForm";
import { RevealLines } from "../ui/Reveal";

export function Closing() {
  const reduced = useReducedMotion();
  return (
    <section id="updates" className="closing" data-tone="oscuro" aria-labelledby="closing-title">
      <div className="closing__stage">
        <Stage label="The square inhaler concept, lit on a dark background" poster={<div className="closing__poster"><KitDrawing /></div>}>
          {(ready) => <ClosingScene reduced={reduced} onReady={ready} />}
        </Stage>
      </div>
      <div className="wrap closing__copy">
        <RevealLines id="closing-title" as="h2" className="display closing__title" lines={["Make the last", "one count."]} />
        <div className="closing__form">
          <p className="lede">
            square is a research concept. Get short updates when there is real progress: expert advice, feasibility work,
            partners. No marketing, and nothing to buy.
          </p>
          <UpdatesForm idPrefix="closing" />
          <p className="label">{site.status}</p>
        </div>
      </div>
    </section>
  );
}
