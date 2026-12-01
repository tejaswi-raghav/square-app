"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

const STAGES = ["trigger", "craving", "use", "relief"];
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
const span = (p: number, a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)));

/**
 * Chapters II and III. A square loop repeats and multiplies until it fills the frame; then the
 * red brushstroke cuts through it, the squares fall apart, and one square is left: the device.
 */
export function Cycle() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (s) => setP(Math.round(s.progress * 400) / 400),
    });
    return () => st.kill();
  }, [reduced]);

  const grow = span(p, 0, 0.45); // the loop multiplies
  const wipe = ease(span(p, 0.48, 0.62)); // the brushstroke crosses
  const breakUp = ease(span(p, 0.58, 0.76)); // the squares fall away
  const reveal = ease(span(p, 0.72, 0.9)); // one square remains
  const count = 1 + Math.floor(grow * 17);
  const active = Math.floor((grow * 9) % 4);
  const phase2 = p >= 0.5;

  return (
    <section className="ch2" data-tone="carbon" aria-labelledby="ch2-title">
      <div ref={track} className="ch2__track" style={reduced ? { height: "auto" } : undefined}>
        <div className="ch2__sticky" style={reduced ? { position: "static", height: "auto", padding: "120px 0" } : undefined}>
          <svg className="ch2__svg" viewBox="-300 -300 600 600" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => {
              const s = 70 + i * 13;
              const rot = i * 4.5 + grow * 30;
              const dir = i % 2 ? 1 : -1;
              const fall = breakUp * (120 + i * 22);
              return (
                <rect
                  key={i}
                  x={-s / 2}
                  y={-s / 2}
                  width={s}
                  height={s}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={i === 0 ? 2.4 : 1.2}
                  opacity={(1 - breakUp) * (0.9 - i * 0.035)}
                  transform={`translate(${dir * fall * 0.6} ${fall}) rotate(${rot + breakUp * dir * 40})`}
                />
              );
            })}
            {STAGES.map((st, i) => {
              const a = (i / 4) * Math.PI * 2 - Math.PI / 4 + grow * 0.52;
              return (
                <text key={st} x={Math.cos(a) * 140} y={Math.sin(a) * 140 + 5} textAnchor="middle" className="ch2__lbl" opacity={(i === active ? 1 : 0.4) * (1 - breakUp)}>
                  {st}
                </text>
              );
            })}
            {/* The device silhouette: front view, mouthpiece on top. */}
            <g opacity={reveal} transform={`translate(0 ${30 - reveal * 30})`}>
              <rect x="-21" y="-56" width="42" height="22" rx="3" fill="var(--white)" opacity="0.85" />
              <rect x="-62" y="-36" width="124" height="148" rx="6" fill="none" stroke="var(--white)" strokeWidth="2.4" />
              <rect x="-44" y="-18" width="8" height="8" fill="var(--signal)" />
            </g>
          </svg>
          <div className="ch2__brush" aria-hidden="true" style={{ clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`, opacity: 1 - reveal * 0.6 }} />
          <div className="wrap ch2__copy">
            <p className="label">{phase2 ? "III · the interruption" : "II · the cycle"}</p>
            <h2 id="ch2-title">{phase2 ? "Break the pattern." : "A cycle that repeats."}</h2>
            <p className="ch2__sub">
              {phase2
                ? "Not with another dependence. With an interruption designed to end."
                : "A trigger. A craving. A dose. Brief relief, which teaches the brain to want it again."}
            </p>
          </div>
        </div>
      </div>
      <div className={reduced ? "wrap" : "sr-only"}>
        <p>
          Nicotine dependence repeats as a cycle: a trigger leads to craving, use brings brief relief, and relief reinforces
          the habit. वि/V is designed as an interruption of that cycle, not a replacement for it.
        </p>
      </div>
    </section>
  );
}
