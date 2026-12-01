"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { device, partById, type PartId } from "@/content/device";
import { useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { ExplodedScene } from "../three/lazy";
import { activeAt, type Overlay } from "../three/western";
import { ExplodedDrawing } from "./Drawing";
import { Band } from "./Band";

const STAGES = [
  { at: 0, k: "i", t: "The assembled object", s: "Forty-four millimetres square. वि and the lone rider on the front." },
  { at: 0.08, k: "ii", t: "Turn", s: "A machined frame, brushed panels and minimal seams." },
  { at: 0.24, k: "iii", t: "Separate", s: "The exterior comes away: panels, collar, mouthpiece, control." },
  { at: 0.4, k: "iv", t: "The architecture", s: "Structure, interface and three reserved research volumes." },
  { at: 0.54, k: "v", t: "Part by part", s: "" },
  { at: 0.87, k: "vi", t: "Reassemble", s: "The hatched volumes stay unresolved until qualified pharmaceutical and medical-device work resolves them." },
];

/** Line icons for the annotation column, in the manner of the mockup. */
function Icon({ id }: { id: PartId }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinejoin: "round" as const };
  const g: Record<PartId, React.ReactNode> = {
    mouthpiece: <path d="M8 24h14l-2-16h-10z" {...common} />,
    collar: <><ellipse cx="15" cy="12" rx="9" ry="3" {...common} /><path d="M6 12v5c0 1.7 4 3 9 3s9-1.3 9-3v-5" {...common} /></>,
    front: <><rect x="6" y="6" width="18" height="18" rx="4" {...common} /><path d="M11 18l4-7 4 7" {...common} /></>,
    control: <rect x="12" y="5" width="6" height="20" rx="2" {...common} />,
    frame: <><rect x="5" y="5" width="20" height="20" rx="5" {...common} /><rect x="9" y="9" width="12" height="12" rx="3" {...common} /></>,
    chassis: <><rect x="6" y="6" width="18" height="18" rx="3" {...common} /><path d="M6 12h18M6 18h18" {...common} /></>,
    moduleA: <><rect x="6" y="9" width="18" height="12" strokeDasharray="3 2" {...common} /><path d="M10 15h10" {...common} /></>,
    moduleB: <><rect x="6" y="9" width="18" height="12" strokeDasharray="3 2" {...common} /><path d="M15 12v6" {...common} /></>,
    moduleC: <><rect x="6" y="9" width="18" height="12" strokeDasharray="3 2" {...common} /><circle cx="15" cy="15" r="2" {...common} /></>,
    power: <rect x="6" y="10" width="18" height="10" strokeDasharray="3 2" {...common} />,
    rear: <><rect x="6" y="6" width="18" height="18" rx="2" {...common} /><path d="M10 11h10M10 15h10M10 19h6" {...common} /></>,
  };
  return (
    <svg viewBox="0 0 30 30" className="ann__icon" aria-hidden>
      {g[id]}
    </svg>
  );
}

const mq = "(max-width: 760px)";
const sub = (cb: () => void) => {
  const m = window.matchMedia(mq);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useCompact = () => useSyncExternalStore(sub, () => window.matchMedia(mq).matches, () => false);

/** Chapter 03. The signature sequence: a scroll-driven exploded view with technical annotations. */
export function Inside() {
  const e = useEdition();
  const reduced = useReducedMotion();
  const compact = useCompact();
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const overlay = useRef<Overlay>({ svg: null, lines: {}, dots: {}, labels: {} });
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState<PartId | null>(null);
  const rail = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reduced || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (s) => {
        const p = s.progress;
        progress.current = p;
        if (rail.current) rail.current.style.transform = `scaleX(${p})`;
        let i = 0;
        STAGES.forEach((x, j) => p >= x.at && (i = j));
        setStage(i);
        setActive(activeAt(p));
      },
    });
    return () => st.kill();
  }, [reduced]);

  const s = STAGES[stage];
  const a = active ? partById(active) : null;
  const parts = device.parts.filter((p) => p.id !== "frame" || !compact);

  return (
    <section id="inside" className="inside" data-tone="dust" aria-labelledby="inside-title">
      <Band img="product-presentation" kicker="03 · inside वि" position="50% 50%">
        Precise. Three-dimensional.
        <br />
        <em>Taken apart.</em>
      </Band>
      {reduced ? (
        <div className="wrap inside__static">
          <p className="kicker">03 · inside वि</p>
          <h2 id="inside-title" className="inside__title">Inside वि</h2>
          <ExplodedDrawing />
        </div>
      ) : (
        <div ref={track} className="inside__track">
          <div className="inside__sticky">
            <Stage className="inside__stage" label="Exploded view of the वि concept, driven by scrolling. A readable parts list follows this section." poster={<ExplodedDrawing className="inside__poster" />}>
              {(ready) => <ExplodedScene edition={e} progress={progress} overlay={overlay} compact={compact} onReady={ready} />}
            </Stage>
            <svg className="ann__svg" aria-hidden ref={(el) => void (overlay.current.svg = el)}>
              {device.parts.map((p) => (
                <g key={p.id} data-kind={p.kind}>
                  <polyline ref={(el) => void (overlay.current.lines[p.id] = el)} points="" />
                  <circle ref={(el) => void (overlay.current.dots[p.id] = el)} r="3.5" opacity="0" />
                </g>
              ))}
            </svg>
            {!compact &&
              parts.map((p) => (
                <div key={p.id} className="ann" data-kind={p.kind} aria-hidden ref={(el) => void (overlay.current.labels[p.id] = el)} style={{ opacity: 0 }}>
                  <Icon id={p.id} />
                  <span className="ann__n">{String(p.n).padStart(2, "0")}</span>
                  <span className="ann__name">{p.name}</span>
                  <span className="ann__status">{p.status}</span>
                </div>
              ))}
            <div className="wrap inside__caption">
              <p className="kicker">03 · inside वि</p>
              <h2 id="inside-title" className="inside__title">
                <span className="inside__k">{s.k}</span> {s.t}
              </h2>
              {a ? (
                <div className="inside__part" data-kind={a.kind} key={a.id}>
                  <p className="inside__pname">
                    <b>{String(a.n).padStart(2, "0")}</b> {a.name}
                  </p>
                  <p>{a.what}</p>
                  <p className="label">{a.material} · {a.status}</p>
                </div>
              ) : (
                s.s && <p className="inside__sub">{s.s}</p>
              )}
            </div>
            <div className="inside__rail" aria-hidden>
              <span ref={rail} />
            </div>
          </div>
        </div>
      )}
      <Band img="rear-typography" kicker="the parts, in order">
        Technical,
        <br />
        <em>understated identification.</em>
      </Band>
      <div className="wrap inside__list" aria-labelledby="parts-title">
        <div className="inside__listhead">
          <h3 id="parts-title" className="kicker">the parts, in order</h3>
          <p className="inside__note">
            The exterior is industrial design. The hatched volumes are not: the medicine reservoir, the delivery mechanism and the dose control are{" "}
            <strong>unresolved research</strong>. No aerosol, heating or dosing design is shown or implied, and none will be until qualified pharmaceutical and
            medical-device professionals validate one. Varenicline&rsquo;s established use is as a tablet; that does not establish a safe inhaled route.
          </p>
        </div>
        {!reduced && <ExplodedDrawing className="inside__drawing" title="Exploded side elevation, readable version" />}
        <ol className="partlist">
          {device.parts.map((p) => (
            <li key={p.id} data-kind={p.kind}>
              <span className="partlist__n">{String(p.n).padStart(2, "0")}</span>
              <div>
                <h4>{p.name}</h4>
                <p>{p.what}</p>
              </div>
              <span className="partlist__s">{p.status}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
