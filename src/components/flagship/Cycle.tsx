"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

const STATIONS = [
  { t: "Trigger", d: "The tea break. The end of a meal. Stress." },
  { t: "Craving", d: "The brain predicts nicotine before it arrives." },
  { t: "Use", d: "The hand, the breath, the pause." },
  { t: "Relief", d: "Dopamine. Withdrawal eases, briefly." },
  { t: "Reinforcement", d: "The brain learns: this cue means reward." },
  { t: "Withdrawal", d: "Nicotine falls. The next cue starts it again." },
] as const;

const S = 520;
const PER = S * 4;
function at(d: number): [number, number] {
  d = ((d % PER) + PER) % PER;
  if (d < S) return [d, 0];
  if (d < 2 * S) return [S, d - S];
  if (d < 3 * S) return [3 * S - d, S];
  return [0, PER - d];
}

/**
 * The loop as one drawing: a square traced three times, each lap heavier, while a marker keeps going
 * round. Six words sit on it. One line beneath changes with the station you pick.
 */
export function Cycle() {
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(false);
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => en.isIntersecting && setSeen(true), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (reduced || !seen) return;
    const id = setInterval(() => setI((n) => (n + 1) % STATIONS.length), 2600);
    return () => clearInterval(id);
  }, [reduced, seen]);
  return (
    <section id="loop" ref={ref} className="loop2" data-tone="paper" data-seen={seen || reduced} aria-labelledby="loop2-title">
      <h2 id="loop2-title" className="loop2__title">
        Every lap makes the next one easier.
      </h2>
      <figure className="loop2__fig">
        <svg viewBox={`-150 -80 ${S + 300} ${S + 160}`} role="img" aria-labelledby="loop2-d">
          <desc id="loop2-d">The dependence loop: {STATIONS.map((s) => `${s.t}, ${s.d}`).join(" ")}</desc>
          {[0, 1, 2].map((k) => (
            <rect key={k} x={k * 18} y={k * 18} width={S - k * 36} height={S - k * 36} pathLength={1} className="loop2__lap" style={{ strokeWidth: 1 + k * 3, animationDelay: `${k * 0.7}s` }} />
          ))}
          {STATIONS.map((s, j) => {
            const [x, y] = at((j / STATIONS.length) * PER);
            const tx = x <= 0 ? -22 : x >= S ? 22 : 0;
            const ty = y <= 0 ? -28 : y >= S ? 44 : 8;
            return (
              <g key={s.t} className="loop2__st" data-on={i === j} onClick={() => setI(j)}>
                <rect x={x - 10} y={y - 10} width="20" height="20" />
                <text x={x + tx} y={y + ty} textAnchor={x <= 0 ? "end" : x >= S ? "start" : "middle"}>
                  {s.t}
                </text>
              </g>
            );
          })}
        </svg>
        <figcaption className="loop2__now" aria-live="polite" key={i}>
          {STATIONS[i].d}
        </figcaption>
      </figure>
    </section>
  );
}
