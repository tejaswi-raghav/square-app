"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { ReceptorStage } from "../three/lazy";
import type { ReceptorFrame } from "../three/Receptor";
import { Cite } from "../ui/Cite";
import { CASES, Mechanism } from "./Mechanism";

const TITLES = ["At rest", "Nicotine", "Varenicline", "The site is taken"];
const mq = "(max-width: 760px)";
const sub = (cb: () => void) => {
  const m = window.matchMedia(mq);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/**
 * The science as a scene: one receptor in a membrane, lit like a lamp-lit room. Scroll moves it through
 * four states; the words beneath each are the same cited lines as the schematic. Reduced motion gets
 * the schematic itself.
 */
export function Synapse() {
  const reduced = useReducedMotion();
  const compact = useSyncExternalStore(sub, () => window.matchMedia(mq).matches, () => false);
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<ReceptorFrame>({ beat: 0 });
  const rail = useRef<HTMLSpanElement>(null);
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (reduced || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (s) => {
        // hold each state for most of its stretch, move between them quickly
        const raw = s.progress * 4 - 0.5;
        const i = Math.max(0, Math.min(3, Math.round(raw)));
        const f = raw - i;
        const eased = i + Math.sign(f) * Math.max(0, Math.abs(f) - 0.3) / 0.2 * 0.5;
        frame.current.beat = Math.max(0, Math.min(3, eased));
        setBeat(i);
        if (rail.current) rail.current.style.transform = `scaleX(${s.progress})`;
      },
    });
    return () => st.kill();
  }, [reduced]);

  if (reduced) {
    return (
      <div className="wrap syn--still">
        <Mechanism />
      </div>
    );
  }

  const c = CASES[beat];
  return (
    <div ref={track} className="syn">
      <div className="syn__sticky">
        <div className="syn__frame">
          <Stage className="syn__stage" label="A lit 3D schematic of one α4β2 nicotinic receptor in a cell membrane, changing as you scroll. Not to scale." poster={<div className="syn__poster" />}>
            {(ready) => <ReceptorStage frame={frame} compact={compact} onReady={ready} />}
          </Stage>
          <i className="film2__grain" aria-hidden />
          <div className="syn__cap" key={beat}>
            <p className="syn__n">{`${beat + 1} / 4`}</p>
            <h3 className="syn__t">{TITLES[beat]}</h3>
          </div>
          <ol className="syn__states" aria-hidden>
            {TITLES.map((t, i) => (
              <li key={t} data-on={i === beat}>
                {t}
              </li>
            ))}
          </ol>
          <div className="syn__meter" aria-hidden>
            <span className="syn__mk">Dopamine signal</span>
            <div className="syn__bars">
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} style={{ transform: `scaleY(${Math.max(0.06, c.open * (i % 3 === 1 ? 0.7 : 1) * (1 - i * 0.03))})`, transitionDelay: `${i * 30}ms` }} />
              ))}
            </div>
          </div>
          <p className="syn__key" aria-hidden>
            <span className="syn__k syn__k--a4" /> α4 <span className="syn__k syn__k--b2" /> β2 <span className="syn__k syn__k--nic" /> nicotine <span className="syn__k syn__k--var" /> varenicline
          </p>
        </div>
        <div className="syn__bar">
          <p className="syn__sub" aria-live="polite" key={c.id}>
            {c.simple}
            <Cite ids={c.cite} />
          </p>
          <p className="syn__note">Schematic. Not to scale, not a measurement.</p>
        </div>
        <div className="syn__rail" aria-hidden>
          <span ref={rail} />
        </div>
      </div>
    </div>
  );
}
