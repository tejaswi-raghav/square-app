"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { kit, type KitPartId } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useEdition } from "@/lib/edition";
import { Stage } from "../three/Stage";
import { KitDrawing } from "../three/KitDrawing";
import { ExplodedStudio } from "../three/lazy";
import { Mark } from "../ui/Mark";

const ORDER = kit.components.map((c) => c.id);

/** Scroll-controlled exploded view: parts separate, then each is annotated in turn. */
export function Inside() {
  const reduced = useReducedMotion();
  const edition = useEdition();
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(reduced ? 1 : 0);
  const [step, setStep] = useState<number>(reduced ? 0 : -1);
  const stepRef = useRef(step);
  const [chosen, setChosen] = useState<KitPartId | null>(null);
  const [drawingExplode, setDrawingExplode] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) {
      progress.current = 1;
      return;
    }
    if (!track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        progress.current = self.progress;
        const s = self.progress < 0.62 ? -1 : Math.min(ORDER.length - 1, Math.floor(((self.progress - 0.62) / 0.36) * ORDER.length));
        if (s !== stepRef.current) {
          stepRef.current = s;
          setStep(s);
          setChosen(null);
        }
        setDrawingExplode(Math.round(Math.min(1, self.progress * 1.25) * 20) / 20);
      },
    });
    return () => st.kill();
  }, [reduced]);

  const active: KitPartId | null = chosen ?? (step >= 0 ? ORDER[step] : null);

  return (
    <section className="inside" data-tone="claro" aria-labelledby="inside-title">
      <div ref={track} className="inside__track" style={reduced ? { height: "auto" } : undefined}>
        <div className="inside__sticky" style={reduced ? { position: "static", height: "auto" } : undefined}>
          <div className="wrap inside__grid">
            <div className="inside__copy">
              <Mark n="VI">inside वि/V</Mark>
              <h2 id="inside-title">Seven parts. No nicotine. No heat.</h2>
              <p className="soft measure">
                Scroll to take it apart. Every part is a non-functional design concept. The drug-delivery parts (cartridge, mist
                engine, dose controller) are unresolved research areas that only pharmaceutical and device specialists could
                validate.
              </p>
              <ol className="parts">
                {kit.components.map((c) => (
                  <li key={c.id} data-active={active === c.id}>
                    <button type="button" onClick={() => setChosen(c.id)} aria-pressed={active === c.id}>
                      <span className="parts__n">{c.n}</span>
                      <span className="parts__name">{c.name}</span>
                    </button>
                    <div className="parts__body" hidden={active !== c.id && !reduced}>
                      <p>{c.role}</p>
                      <p className="label">{c.material} · concept</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="inside__stage">
              <Stage label="Exploded 3D view of the वि/V inhaler concept, with numbered parts" poster={<KitDrawing explode={drawingExplode} title="Exploded drawing of the वि/V inhaler concept" />}>
                {(ready) => <ExplodedStudio progress={progress} active={active} onSelect={setChosen} onReady={ready} finish={edition.finish} code={edition.code} />}
              </Stage>
              {active && (
                <div className="inside__caption" aria-live="polite">
                  <p className="label">
                    {kit.components.find((c) => c.id === active)!.n} · {kit.components.find((c) => c.id === active)!.name} · concept
                  </p>
                  <p>{kit.components.find((c) => c.id === active)!.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
