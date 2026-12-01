"use client";
import { useState } from "react";
import { editions } from "@/design/tokens";
import { setEdition, useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { KitDrawing } from "../three/KitDrawing";
import { WorldsScene } from "../three/lazy";
import type { WorldView } from "../three/Worlds";
import { Eyes, Wordmark } from "../brand/Wordmark";
import { Mark } from "../ui/Mark";

const views: Array<{ id: WorldView; label: string }> = [
  { id: "three-quarter", label: "turn" },
  { id: "front", label: "front" },
  { id: "rear", label: "rear" },
  { id: "side", label: "side" },
  { id: "top", label: "top" },
  { id: "bottom", label: "bottom" },
  { id: "macro", label: "close-up" },
];

/** Packaging concept: a flat front of the box, recoloured per edition. */
function Packaging() {
  const e = useEdition();
  return (
    <figure className="pack" style={{ ["--pack" as string]: e.finish, ["--pack-ink" as string]: ["CL", "CC"].includes(e.code) ? "var(--carbon)" : "var(--white)" }}>
      <div className="pack__box" aria-hidden="true">
        <span className="pack__code">{e.code}</span>
        <Eyes variant="signature" className="pack__eyes" />
        <Wordmark size="clamp(2.2rem, 4vw, 3.2rem)" />
        <span className="pack__fine">concept 001 · no nicotine · no flavours · research concept, not for sale</span>
      </div>
      <figcaption className="label">Packaging concept, {e.name} edition</figcaption>
    </figure>
  );
}

/**
 * Chapter V: six environments. Changing edition crossfades the sky, morphs the landscape,
 * relights the scene, refinishes the device and recolours the packaging. The eyes stay put.
 */
export function EditionStudio({ id = "editions", heading = true }: { id?: string; heading?: boolean }) {
  const e = useEdition();
  const reduced = useReducedMotion();
  const [view, setView] = useState<WorldView>("three-quarter");
  return (
    <section
      id={id}
      className="worlds"
      data-tone="carbon"
      aria-labelledby={`${id}-title`}
      style={{ background: e.sky, color: e.ui, ["--fg" as string]: e.ui, ["--soft" as string]: e.uiSoft, ["--line" as string]: e.uiSoft, ["--bg" as string]: e.sky }}
    >
      <div className="worlds__stage">
        <Stage label={`The वि/V concept in the ${e.name} environment: ${e.place}. Drag to turn the device.`} poster={<div className="worlds__poster"><KitDrawing /></div>}>
          {(ready) => <WorldsScene code={e.code} view={view} reduced={reduced} onReady={ready} />}
        </Stage>
      </div>
      <div className="worlds__eyes" aria-hidden="true">
        <Eyes />
      </div>
      <div className="wrap worlds__ui">
        <div className="worlds__head">
          <Mark n="V">six environments</Mark>
          {heading && <h2 id={`${id}-title`}>One gaze. Six worlds.</h2>}
          <p className="worlds__place">
            <b>{e.code}</b> {e.name}. {e.place}.
          </p>
        </div>
        <div className="worlds__controls">
          <div role="radiogroup" aria-label="Edition" className="editions">
            {editions.map((x) => (
              <button
                key={x.code}
                type="button"
                role="radio"
                aria-checked={x.code === e.code}
                aria-label={`${x.code}, ${x.name}`}
                className="edition"
                onClick={() => setEdition(x.code)}
              >
                <i style={{ background: x.finish }} />
                <span>{x.code}</span>
              </button>
            ))}
          </div>
          <div role="group" aria-label="Viewpoint" className="chips">
            {views.map((v) => (
              <button key={v.id} type="button" className="chip" aria-pressed={view === v.id} onClick={() => setView(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
          <p className="label">Editions are colours and landscapes only. They are not flavours, and the concept holds no formulation.</p>
        </div>
      </div>
      <div className="wrap worlds__pack">
        <Packaging />
      </div>
    </section>
  );
}
