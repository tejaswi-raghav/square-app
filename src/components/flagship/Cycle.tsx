"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Cite } from "../ui/Cite";

/** The six stations of the loop. `side` says whether the step is mostly biology or mostly learning. */
const STATIONS = [
  { t: "Trigger", d: "A cue: the tea break, the end of a meal, stress, a friend offering.", side: "learning", sci: "Environmental cues" },
  { t: "Craving", d: "The brain predicts nicotine. The urge rises before anything is used.", side: "both", sci: "Learned prediction" },
  { t: "Use", d: "The hand, the breath, the pause. Nicotine reaches the brain within seconds.", side: "learning", sci: "Physical ritual" },
  { t: "Relief", d: "Nicotine opens α4β2 receptors and dopamine cells fire. Withdrawal eases, briefly.", side: "biology", sci: "Receptor activation · reward signalling", cite: ["benowitz-2010"] },
  { t: "Reinforcement", d: "Relief teaches the brain that the cue predicts the reward.", side: "learning", sci: "Learned behaviour", cite: ["prochaska-benowitz-2016"] },
  { t: "Withdrawal", d: "As nicotine falls, restlessness and craving return, and the next cue starts the loop.", side: "biology", sci: "Withdrawal" },
] as const;

const LAPS = 3;
const S = 520; // side of the square path, px in the viewBox
const PER = S * 4;
/** Point on the square path at distance d (clockwise from top-left). */
function at(d: number): [number, number] {
  d = ((d % PER) + PER) % PER;
  if (d < S) return [d, 0];
  if (d < 2 * S) return [S, d - S];
  if (d < 3 * S) return [3 * S - d, S];
  return [0, PER - d];
}
const stationD = (i: number) => (i / STATIONS.length) * PER;

/**
 * 02 · The cycle. A marker runs an endless square path; each lap is drawn heavier than the last,
 * the way each repetition makes the loop easier to start. Scroll drives it; nothing is hijacked.
 */
export function Cycle() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced || !track.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({ trigger: track.current, start: "top top", end: "bottom bottom", scrub: 0.4, onUpdate: (s) => setP(Math.round(s.progress * 600) / 600) });
    return () => st.kill();
  }, [reduced]);

  const run = Math.min(1, p / 0.82) * LAPS * PER; // distance travelled
  const lap = Math.min(LAPS, Math.floor(run / PER) + 1);
  const station = Math.floor(((run % PER) / PER) * STATIONS.length) % STATIONS.length;
  const done = p >= 0.84 || reduced;
  const [mx, my] = at(run);
  const cur = STATIONS[done ? 4 : station];

  return (
    <section id="cycle" className="cycle" data-tone="paper" aria-labelledby="cycle-title">
      <div ref={track} className={reduced ? "" : "cycle__track"}>
        <div className={reduced ? "wrap cycle__static" : "cycle__sticky"}>
          <div className="wrap cycle__grid">
            <div className="cycle__copy">
              <h2 id="cycle-title" className="cycle__title">
                The cycle.
              </h2>
              <p className="cycle__lede">Dependence is a loop. Every time it closes, it gets easier to start again.</p>
              <div className="cycle__now" aria-live="polite" key={done ? "done" : station}>
                {done ? (
                  <>
                    <p className="cycle__step">After enough laps, the cue alone starts it.</p>
                    <p>
                      That is why quitting is hard even with the best medicine: in a landmark trial, 44% of people taking varenicline had stopped by the end of
                      treatment; a year later, 22% were still abstinent.
                      <Cite ids={["jorenby-2006"]} />
                    </p>
                  </>
                ) : (
                  <>
                    <p className="cycle__step">
                      <span>{String(station + 1).padStart(2, "0")}</span> {cur.t}
                    </p>
                    <p>
                      {cur.d}
                      {"cite" in cur && cur.cite && <Cite ids={cur.cite} />}
                    </p>
                    <p className="cycle__sci" data-side={cur.side}>
                      {cur.side === "both" ? "biology and learning" : cur.side} · {cur.sci}
                    </p>
                  </>
                )}
              </div>
            </div>
            <figure className="cycle__fig">
              <svg viewBox={`-90 -70 ${S + 180} ${S + 140}`} role="img" aria-labelledby="cycle-svg-t cycle-svg-d">
                <title id="cycle-svg-t">The dependence loop</title>
                <desc id="cycle-svg-d">{STATIONS.map((s, i) => `${i + 1}. ${s.t}: ${s.d}`).join(" ")}</desc>
                {Array.from({ length: LAPS }, (_, k) => {
                  const drawn = Math.max(0, Math.min(PER, run - k * PER));
                  const inset = k * 14;
                  return (
                    <rect
                      key={k}
                      x={inset}
                      y={inset}
                      width={S - inset * 2}
                      height={S - inset * 2}
                      className="cycle__lap"
                      style={{ strokeWidth: 1.2 + k * 2.4, strokeDasharray: `${(drawn / PER) * (S - inset * 2) * 4} 99999` }}
                    />
                  );
                })}
                <rect x={0} y={0} width={S} height={S} className="cycle__guide" />
                {STATIONS.map((s, i) => {
                  const [x, y] = at(stationD(i));
                  const on = !done && i === station;
                  const tx = x <= 0 ? -16 : x >= S ? 16 : 0;
                  const ty = y <= 0 ? -22 : y >= S ? 34 : 0;
                  return (
                    <g key={s.t} className="cycle__st" data-on={on}>
                      <rect x={x - 7} y={y - 7} width="14" height="14" />
                      <text x={x + tx} y={y + ty} textAnchor={x <= 0 ? "end" : x >= S ? "start" : "middle"}>
                        {s.t}
                      </text>
                    </g>
                  );
                })}
                {!done && <rect x={mx - 10} y={my - 10} width="20" height="20" className="cycle__marker" />}
                <text x={S / 2} y={S / 2} textAnchor="middle" className="cycle__lapn">
                  {done ? "∞" : `lap ${lap}`}
                </text>
              </svg>
            </figure>
          </div>
        </div>
      </div>
      <dl className="wrap cycle__facts">
            <div>
              <dt>up to half</dt>
              <dd>
                of tobacco users who do not quit are killed by it.
                <Cite ids={["who-tobacco-2025"]} />
              </dd>
            </div>
            <div>
              <dt>7 million+</dt>
              <dd>
                deaths a year worldwide, including about 1.6 million non-smokers exposed to second-hand smoke.
                <Cite ids={["who-tobacco-2025"]} />
              </dd>
            </div>
            <div>
              <dt>199 million</dt>
              <dd>
                adults in India used smokeless tobacco, 2014–17.
                <Cite ids={["slt-south-asia"]} />
              </dd>
            </div>
          </dl>
    </section>
  );
}
