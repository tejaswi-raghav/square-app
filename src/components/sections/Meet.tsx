"use client";
import { useState, useSyncExternalStore } from "react";
import { kit } from "@/content/site";
import { color } from "@/design/tokens";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { KitDrawing } from "../three/KitDrawing";
import { ShowcaseScene } from "../three/lazy";
import type { View } from "../three/scenes";
import { swatchDataUrl } from "../three/textures";
import { Mark } from "../ui/Mark";
import { Tag } from "../ui/Tag";
import { RevealLines } from "../ui/Reveal";

const views: Array<{ id: View; label: string }> = [
  { id: "three-quarter", label: "turn" },
  { id: "front", label: "front" },
  { id: "side", label: "side" },
  { id: "top", label: "top" },
  { id: "macro", label: "close-up" },
];

const swatches = [
  { hex: color.claro, name: "Claro board", part: "sleeve, journal" },
  { hex: color.coloradoClaro, name: "Colorado Claro pulp", part: "day grid, coach card" },
  { hex: color.maduro, name: "Maduro board", part: "base tray" },
  { hex: color.oscuro, name: "Oscuro board", part: "lid" },
];

const noop = () => () => {};
const swatchCache = new Map<string, string>();
function swatch(hex: string, seed: number) {
  const k = hex + seed;
  if (!swatchCache.has(k)) swatchCache.set(k, swatchDataUrl(hex, seed));
  return swatchCache.get(k)!;
}

function Swatch({ hex, seed }: { hex: string; seed: number }) {
  const src = useSyncExternalStore(noop, () => swatch(hex, seed), () => null);
  return <span className="swatch" style={{ background: hex, backgroundImage: src ? `url(${src})` : undefined }} />;
}

export function Meet() {
  const [view, setView] = useState<View>("three-quarter");
  const reduced = useReducedMotion();
  return (
    <section id="meet" className="section meet" data-tone="claro" aria-labelledby="meet-title">
      <div className="wrap">
        <div className="meet__head">
          <Mark n="04">meet square</Mark>
          <RevealLines id="meet-title" lines={["Ninety-six millimetres", "of structure."]} />
          <p className="lede">
            A square box you can carry in a pocket and a clinic can keep in a drawer. Everything inside has a job in the
            first weeks of quitting. Nothing inside is medicine.
          </p>
          <Tag s="concept">{kit.status}</Tag>
        </div>
        <div className="meet__viewer">
          <Stage label="Interactive 3D view of the square kit concept. Drag to turn it all the way round." poster={<KitDrawing />}>
            {(ready) => <ShowcaseScene view={view} reduced={reduced} onReady={ready} />}
          </Stage>
          <div className="meet__views" role="group" aria-label="Viewpoint">
            {views.map((v) => (
              <button key={v.id} type="button" className="chip" aria-pressed={view === v.id} onClick={() => setView(v.id)}>
                {v.label}
              </button>
            ))}
          </div>
          <div className="meet__dims label" aria-hidden="true">
            <span>w 96</span>
            <span>d 96</span>
            <span>h 24 mm</span>
          </div>
        </div>
        <div className="meet__specs grid">
          <dl className="specs">
            <div>
              <dt>Format</dt>
              <dd>Square box, sleeve and lid, seven parts</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>
                {kit.outer.w} × {kit.outer.d} × {kit.outer.h} {kit.outer.unit}. {kit.outer.note}
              </dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>Handed over at a dental visit, with support started by scanning the coach card</dd>
            </div>
            <div>
              <dt>Contains</dt>
              <dd>Coach card, clinic check card, trigger journal, 25-day grid. No medicine.</dd>
            </div>
          </dl>
          <ul className="swatches" aria-label="Materials">
            {swatches.map((s, i) => (
              <li key={s.name}>
                <Swatch hex={s.hex} seed={i + 3} />
                <span>
                  {s.name}
                  <br />
                  <span className="label">{s.part}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
