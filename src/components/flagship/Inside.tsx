"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { device, partById, type PartId } from "@/content/device";
import { useEdition } from "@/lib/edition";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { InsideScene } from "../three/lazy";
import { activeAt, type InspectState, type Overlay } from "../three/flagship";
import { ExplodedDrawing } from "./Drawing";

const STAGES = [
  { at: 0, t: "The object", s: "Forty-four millimetres square. One mark on the front." },
  { at: 0.2, t: "Closer", s: "Machined edges, brushed panels, seams kept to a hairline." },
  { at: 0.28, t: "The plates come away", s: "Front and rear plates separate from the frame." },
  { at: 0.4, t: "The housing opens", s: "Collar, mouthpiece and control lift out of the frame." },
  { at: 0.5, t: "The architecture", s: "Structure, interface, and three reserved research volumes." },
  { at: 0.555, t: "Part by part", s: "" },
  { at: 0.88, t: "Reassembled", s: "The hatched volumes stay unresolved until qualified pharmaceutical and medical-device work resolves them." },
];

const mq = "(max-width: 760px)";
const sub = (cb: () => void) => {
  const m = window.matchMedia(mq);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
const useCompact = () => useSyncExternalStore(sub, () => window.matchMedia(mq).matches, () => false);
const lowPower = () => typeof navigator !== "undefined" && ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

/**
 * 05 · Inside वि. Scroll drives an eight-stage exploded assembly. Pause at any point to take the camera:
 * orbit, focus a part, assemble or explode, then hand control back to the page.
 */
export function Inside() {
  const e = useEdition();
  const reduced = useReducedMotion();
  const compact = useCompact();
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const overlay = useRef<Overlay>({ lines: {}, dots: {}, labels: {} });
  const state = useRef<InspectState>({ mode: "scroll", explode: 1, focus: null });
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState<PartId | null>(null);
  const [inspect, setInspect] = useState(false);
  const [apart, setApart] = useState(true);
  const [focus, setFocus] = useState<PartId | null>(null);
  const rail = useRef<HTMLSpanElement>(null);
  const set = useRef<HTMLImageElement>(null);

  useEffect(() => {
    state.current = { mode: inspect ? "inspect" : "scroll", explode: apart ? 1 : 0, focus };
  }, [inspect, apart, focus]);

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
        // The street behind drifts slowly closer, out of focus, as the object comes apart.
        if (set.current) set.current.style.transform = `scale(${1.12 + p * 0.1}) translateY(${p * -1.5}%)`;
        let i = 0;
        STAGES.forEach((x, j) => p >= x.at && (i = j));
        setStage(i);
        setActive(activeAt(p));
      },
    });
    return () => st.kill();
  }, [reduced]);

  const s = STAGES[stage];
  const shown = inspect ? focus : active;
  const a = shown ? partById(shown) : null;

  const controls = (
    <div className="inside2__ctl" role="group" aria-label="Exploded view controls">
      <button type="button" aria-pressed={inspect} onClick={() => setInspect((v) => !v)}>
        {inspect ? "Resume scroll" : "Pause and inspect"}
      </button>
      {inspect && (
        <>
          <button type="button" aria-pressed={!apart} onClick={() => setApart((v) => !v)}>
            {apart ? "Assembled view" : "Exploded view"}
          </button>
          <label className="inside2__sel">
            <span className="sr-only">Inspect a component</span>
            <select value={focus ?? ""} onChange={(ev) => setFocus((ev.target.value || null) as PartId | null)}>
              <option value="">Inspect a component…</option>
              {device.parts.map((p) => (
                <option key={p.id} value={p.id}>
                  {String(p.n).padStart(2, "0")} {p.name}
                </option>
              ))}
            </select>
          </label>
          <span className="inside2__hint">Drag to rotate · scroll the page to leave</span>
        </>
      )}
    </div>
  );

  return (
    <section id="inside" className="inside2 inside2--film" data-tone="oscuro" aria-labelledby="inside-title">
      {reduced ? (
        <div className="wrap inside2__static">
          <h2 id="inside-title" className="inside2__h">
            Inside वि
          </h2>
          <ExplodedDrawing />
        </div>
      ) : (
        <div ref={track} className="inside2__track">
          <div className="inside2__sticky">
            <div className="inside2__frame">
              <div className="inside2__set" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img ref={set} src="/film/still-end.webp" alt="" />
              </div>
              <Stage className="inside2__stage" label="Exploded assembly of the वि concept in the street, driven by scrolling, with a pause control for free inspection. A readable parts list follows." poster={<ExplodedDrawing className="inside2__poster" />}>
                {(ready) => <InsideScene edition={e} progress={progress} overlay={overlay} state={state} compact={compact} quality={compact || lowPower() ? "low" : "high"} onReady={ready} />}
              </Stage>
              <svg className="ann2__svg" aria-hidden>
                {device.parts.map((p) => (
                  <g key={p.id} data-kind={p.kind}>
                    <polyline ref={(el) => void (overlay.current.lines[p.id] = el)} points="" />
                    <circle ref={(el) => void (overlay.current.dots[p.id] = el)} r="3" opacity="0" />
                  </g>
                ))}
              </svg>
              {!compact &&
                device.parts.map((p) => (
                  <div key={p.id} className="ann2" data-kind={p.kind} aria-hidden ref={(el) => void (overlay.current.labels[p.id] = el)} style={{ opacity: 0 }}>
                    <span className="ann2__name">
                      <b>{String(p.n).padStart(2, "0")}</b> {p.name}
                    </span>
                    <span className="ann2__status">{p.status}</span>
                  </div>
                ))}
              <i className="film2__grain" aria-hidden />
              <div className="inside2__cap" key={inspect ? "inspect" : s.t}>
                <h2 id="inside-title" className="inside2__h">
                  {inspect ? "Inspect" : s.t}
                </h2>
                {!inspect && !a && s.s && <p className="inside2__sub">{s.s}</p>}
              </div>
            </div>
            <div className="inside2__bar">
              {controls}
              <div className="inside2__now" aria-live="polite">
                {a && (
                  <p className="inside2__part" data-kind={a.kind} key={a.id}>
                    <b>
                      {String(a.n).padStart(2, "0")} {a.name}.
                    </b>{" "}
                    {a.what} <span className="inside2__pstatus">{a.status}</span>
                  </p>
                )}
              </div>
            </div>
            <div className="inside2__rail" aria-hidden>
              <span ref={rail} />
            </div>
          </div>
        </div>
      )}
      <details className="wrap inside2__list">
        <summary>Read the parts list</summary>
        <p className="inside2__note">
          The exterior is industrial design. The hatched volumes are not: the medicine reservoir, the delivery mechanism and the dose control are unresolved
          research. No aerosol, heating or dosing design is shown or implied. Varenicline&rsquo;s established use is as a tablet; that does not establish a safe
          inhaled route.
        </p>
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
      </details>
    </section>
  );
}
