"use client";
import { useState } from "react";
import { Cite } from "../ui/Cite";

/** The six stations of the loop. `side` says whether the step is mostly biology or mostly learning. */
const STATIONS = [
  { t: "Trigger", d: "A cue: the tea break, the end of a meal, stress, a friend offering.", side: "learning" },
  { t: "Craving", d: "The brain predicts nicotine. The urge rises before anything is used.", side: "biology and learning" },
  { t: "Use", d: "The hand, the breath, the pause. Nicotine reaches the brain within seconds.", side: "learning" },
  { t: "Relief", d: "Nicotine opens α4β2 receptors and dopamine cells fire. Withdrawal eases, briefly.", side: "biology", cite: ["benowitz-2010"] },
  { t: "Reinforcement", d: "Relief teaches the brain that the cue predicts the reward.", side: "learning", cite: ["prochaska-benowitz-2016"] },
  { t: "Withdrawal", d: "As nicotine falls, restlessness and craving return, and the next cue starts the loop.", side: "biology" },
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
const stationD = (i: number) => (i / STATIONS.length) * PER;

/**
 * The cycle as a square drawn three times over, each lap heavier: repetition deepens the groove.
 * Six stations are rows you can step through; nothing moves unless asked.
 */
export function Cycle() {
  const [i, setI] = useState(0);
  const cur = STATIONS[i];
  return (
    <section id="cycle" className="cyc" data-tone="paper" aria-labelledby="cycle-title">
      <div className="wrap cyc__grid">
        <div className="cyc__text">
          <h2 id="cycle-title" className="cyc__title">
            Dependence is a loop that gets easier to start
          </h2>
          <ol className="cyc__rows">
            {STATIONS.map((s, j) => (
              <li key={s.t}>
                <button type="button" aria-pressed={i === j} onClick={() => setI(j)}>
                  <span className="cyc__n">{j + 1}</span>
                  <span className="cyc__t">{s.t}</span>
                  <span className="cyc__side">{s.side}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="cyc__now" aria-live="polite">
            {cur.d}
            {"cite" in cur && cur.cite && <Cite ids={cur.cite} />}
          </p>
        </div>
        <figure className="cyc__fig">
          <svg viewBox={`-100 -70 ${S + 200} ${S + 140}`} role="img" aria-labelledby="cyc-t cyc-d">
            <title id="cyc-t">The dependence loop, drawn three times</title>
            <desc id="cyc-d">{STATIONS.map((s, j) => `${j + 1}. ${s.t}: ${s.d}`).join(" ")}</desc>
            {[0, 1, 2].map((k) => (
              <rect key={k} x={k * 16} y={k * 16} width={S - k * 32} height={S - k * 32} className="cyc__lap" style={{ strokeWidth: 1 + k * 2.5 }} />
            ))}
            {STATIONS.map((s, j) => {
              const [x, y] = at(stationD(j));
              const tx = x <= 0 ? -18 : x >= S ? 18 : 0;
              const ty = y <= 0 ? -24 : y >= S ? 38 : 6;
              return (
                <g key={s.t} className="cyc__st" data-on={i === j} onClick={() => setI(j)}>
                  <rect x={x - 9} y={y - 9} width="18" height="18" />
                  <text x={x + tx} y={y + ty} textAnchor={x <= 0 ? "end" : x >= S ? "start" : "middle"}>
                    {s.t}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption>Each lap is drawn heavier: the more often it closes, the less it takes to start.</figcaption>
        </figure>
      </div>
      <dl className="wrap cyc__facts">
        <div>
          <dt>Up to half</dt>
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
          <dt>22%</dt>
          <dd>
            of people on varenicline in a landmark trial were still abstinent a year later, down from 44% at the end of treatment.
            <Cite ids={["jorenby-2006"]} />
          </dd>
        </div>
      </dl>
    </section>
  );
}
