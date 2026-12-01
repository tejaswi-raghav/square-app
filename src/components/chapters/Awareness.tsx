"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Eyes } from "../brand/Wordmark";

/** Chapter I. An extreme close-up of the eyes that pulls back as you scroll. */
export function Awareness() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const eyes = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.4,
      onUpdate: (s) => setP(Math.round(s.progress * 200) / 200),
    });
    const move = (ev: PointerEvent) => {
      if (!eyes.current || ev.pointerType !== "mouse") return;
      const x = (ev.clientX / innerWidth - 0.5) * 10, y = (ev.clientY / innerHeight - 0.5) * 6;
      eyes.current.style.translate = `${x}px ${y}px`;
    };
    addEventListener("pointermove", move);
    return () => {
      st.kill();
      removeEventListener("pointermove", move);
    };
  }, [reduced]);

  // 0 → 0.7: pull back from 3.4× to 1×. Headline arrives at 0.3; line two at 0.6.
  const k = Math.min(1, p / 0.7);
  const scale = 3.4 - 2.4 * (1 - Math.pow(1 - k, 3));
  return (
    <section className="ch1" data-tone="carbon" aria-labelledby="ch1-title">
      <div ref={track} className="ch1__track" style={reduced ? { height: "100svh" } : undefined}>
        <div className="ch1__sticky">
          <p className="ch1__kicker label">square® / product concept 001</p>
          <div ref={eyes} className="ch1__eyes" style={{ transform: `scale(${scale})`, transition: "translate 600ms var(--ease)" }}>
            <Eyes priority />
          </div>
          <div className="ch1__copy">
            <h1 id="ch1-title" className="ch1__title" style={{ opacity: reduced ? 1 : Math.min(1, Math.max(0, (p - 0.25) / 0.15)) }}>
              See the habit.
            </h1>
            <p className="ch1__sub" style={{ opacity: reduced ? 1 : Math.min(1, Math.max(0, (p - 0.55) / 0.15)) }}>
              Awareness comes first. Then the pattern can be broken.
            </p>
          </div>
          {!reduced && (
            <p className="ch1__hint label" style={{ opacity: 1 - Math.min(1, p * 6) }} aria-hidden="true">
              scroll
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
