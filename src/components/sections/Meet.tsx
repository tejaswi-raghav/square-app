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
  { hex: color.claro, name: "Claro, bead-blasted", part: "front shell" },
  { hex: color.coloradoMaduro, name: "Colorado Maduro, soft-touch", part: "mouthpiece" },
  { hex: color.coloradoClaro, name: "Colorado Claro", part: "cartridge label" },
  { hex: color.maduro, name: "Maduro, bead-blasted", part: "back shell" },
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
          <RevealLines id="meet-title" lines={["Forty-two millimetres,", "square."]} />
          <p className="lede">
            A square you hold, with a mouthpiece on top. Matte, quiet, with no clouds and no flavours. The cartridge in
            this concept is empty: nothing in it has been made or tested.
          </p>
          <Tag s="concept">{kit.status}</Tag>
        </div>
        <div className="meet__viewer">
          <Stage label="Interactive 3D view of the square inhaler concept. Drag to turn it all the way round." poster={<KitDrawing />}>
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
            <span>w {kit.outer.w}</span>
            <span>h {kit.outer.h}</span>
            <span>d {kit.outer.d} mm</span>
          </div>
        </div>
        <div className="meet__specs grid">
          <dl className="specs">
            <div>
              <dt>Format</dt>
              <dd>Hand-held, breath-activated inhaler, seven parts</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>
                {kit.outer.w} × {kit.outer.h} × {kit.outer.d} {kit.outer.unit} (width × height × depth). {kit.outer.note}
              </dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>An unheated mist, designed to start only on an inhaled breath. The actual method must be chosen and tested by inhalation scientists.</dd>
            </div>
            <div>
              <dt>Contains</dt>
              <dd>Nothing yet. No formulation exists and no inhaled dose of varenicline has been established.</dd>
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
