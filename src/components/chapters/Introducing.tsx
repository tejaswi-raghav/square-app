"use client";
import Link from "next/link";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useEdition } from "@/lib/edition";
import { Stage } from "../three/Stage";
import { KitDrawing } from "../three/KitDrawing";
import { HeroScene } from "../three/lazy";
import { Wordmark } from "../brand/Wordmark";
import { Tag } from "../ui/Tag";
import { Magnetic } from "../ui/Magnetic";

/** Chapter IV. The device, lit like a product launch, and the wordmark. */
export function Introducing() {
  const reduced = useReducedMotion();
  const e = useEdition();
  return (
    <section className="ch4" data-tone="carbon" aria-labelledby="ch4-title">
      <div className="wrap ch4__grid">
        <div className="ch4__stage">
          <Stage label="The वि/V device concept. Drag to turn it." poster={<div className="ch4__poster"><KitDrawing /></div>}>
            {(ready) => <HeroScene reduced={reduced} onReady={ready} finish={e.finish} code={e.code} mood="studio" />}
          </Stage>
        </div>
        <div className="ch4__copy">
          <p className="label">IV · introducing</p>
          <h2 id="ch4-title" className="ch4__wm">
            <Wordmark size="clamp(4.4rem, 2rem + 9vw, 10rem)" />
          </h2>
          <p className="lede">
            A square, nicotine-free inhaler concept. It keeps the hand and the breath, drops the nicotine, and is designed
            to carry a quit medicine instead. Varenicline is under evaluation.
          </p>
          <Tag s="hypothesis">Research concept. No formulation, no established dose, not tested in people, not for sale.</Tag>
          <div className="ch4__actions">
            <Magnetic>
              <Link className="btn btn--solid" href="#editions">
                explore the editions
              </Link>
            </Magnetic>
            <Link className="btn" href="/product">
              the concept in detail
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
