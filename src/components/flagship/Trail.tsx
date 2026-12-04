"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { label, STEPS, type Status } from "./Roadmap";

/** The first gate not yet passed: where the research actually stands. */
const HERE = STEPS.findIndex((s) => s.s !== "done");

/**
 * A ranch gate, drawn. Passed gates stand open; gates not started are shut; unresolved ones are shut and
 * drawn in broken line, because nobody yet knows what is on the other side.
 */
function Gate({ n, s }: { n: number; s: Status }) {
  const open = s === "done";
  const dash = s === "unresolved" ? "6 5" : undefined;
  return (
    <svg className="gate" viewBox="0 0 240 230" aria-hidden data-s={s}>
      {/* posts with grain */}
      {[22, 202].map((x) => (
        <g key={x}>
          <rect x={x} y={40} width={16} height={180} className="gate__wood" />
          {[60, 92, 130, 168, 200].map((y, i) => (
            <path key={y} d={`M${x + 3} ${y} q 5 ${i % 2 ? 6 : -6} 10 0`} className="gate__grain" />
          ))}
          <rect x={x - 3} y={34} width={22} height={8} className="gate__wood" />
        </g>
      ))}
      {/* arch and sign */}
      <path d="M14 40 Q120 4 226 40" className="gate__arch" />
      <line x1={92} y1={24} x2={92} y2={42} className="gate__line" />
      <line x1={148} y1={24} x2={148} y2={42} className="gate__line" />
      <rect x={82} y={42} width={76} height={34} className="gate__sign" strokeDasharray={dash} />
      <text x={120} y={66} textAnchor="middle" className="gate__num">
        {String(n).padStart(2, "0")}
      </text>
      {/* doors: shut, or swung back toward the viewer */}
      {open ? (
        <g className="gate__door">
          <path d="M38 110 L74 98 L74 196 L38 208 Z" />
          <path d="M38 110 L74 196 M38 160 L74 148" className="gate__brace" />
          <path d="M202 110 L166 98 L166 196 L202 208 Z" />
          <path d="M202 110 L166 196 M202 160 L166 148" className="gate__brace" />
        </g>
      ) : (
        <g className="gate__door" strokeDasharray={dash}>
          <rect x={38} y={104} width={82} height={100} />
          <rect x={120} y={104} width={82} height={100} />
          <path d="M38 104 L120 204 M120 104 L202 204 M38 154 L202 154" className="gate__brace" />
        </g>
      )}
      <line x1={0} y1={220} x2={240} y2={220} className="gate__ground" />
    </svg>
  );
}

/**
 * 07 · Nine gates. The roadmap ridden as a trail across the desert at dusk: scroll carries you past
 * each gate; the rider waits at the first one not yet opened. On phones, and for reduced motion, the
 * trail runs down the page instead.
 */
export function Trail() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLOListElement>(null);
  const sky = useRef<HTMLImageElement>(null);
  const ride = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = track.current;
    const st = strip.current;
    if (reduced || !el || !st) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 761px)", () => {
      const dist = () => st.scrollWidth - window.innerWidth;
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, scrub: 0.6, pin: el.querySelector(".trail__pin"), invalidateOnRefresh: true, anticipatePin: 1 } });
      tl.to(st, { x: () => -dist(), ease: "none" }, 0);
      if (sky.current) tl.to(sky.current, { xPercent: -12, ease: "none" }, 0);
      if (ride.current) tl.fromTo(ride.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
    });
    return () => mm.revert();
  }, [reduced]);

  return (
    <section className="trail" data-tone="oscuro" aria-labelledby="trail-title" data-still={reduced}>
      <div ref={track} className="trail__track">
        <div className="trail__pin">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img ref={sky} className="trail__sky" src="/film/still-0.webp" alt="" aria-hidden loading="lazy" />
          <div className="trail__head">
            <h2 id="trail-title" className="trail__title">
              Nine gates before anyone can use it.
            </h2>
            <p className="trail__lede">Two are open. The rest are research, regulation and trials, and any of them can close the road.</p>
          </div>
          <ol ref={strip} className="trail__strip">
            {STEPS.map((s, i) => (
              <li key={s.t} className="trail__stop" data-s={s.s} data-here={i === HERE}>
                <Gate n={i + 1} s={s.s} />
                <div className="trail__card">
                  <p className="trail__status" data-s={s.s}>
                    {i === HERE ? "We are here. " : ""}
                    {label[s.s]}
                  </p>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  {s.stop && <p className="trail__stopif">{s.stop}</p>}
                </div>
              </li>
            ))}
          </ol>
          <div className="trail__path" aria-hidden>
            <span ref={ride} />
          </div>
        </div>
      </div>
    </section>
  );
}
