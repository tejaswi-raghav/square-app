"use client";
import { useState } from "react";
import { Cite } from "../ui/Cite";

export type Case = "none" | "nicotine" | "varenicline" | "both";
export const CASES: Array<{ id: Case; label: string; open: number; bound: "none" | "nic" | "var"; simple: string; detail: string; cite: string[] }> = [
  {
    id: "none",
    label: "Nothing bound",
    open: 0.04,
    bound: "none",
    simple: "Closed. In a dependent brain this is withdrawal: the system expects nicotine and it is missing.",
    detail: "Repeated nicotine exposure changes α4β2 receptor numbers and sensitivity, so falling nicotine levels produce restlessness, irritability and craving.",
    cite: ["benowitz-2010"],
  },
  {
    id: "nicotine",
    label: "Nicotine",
    open: 1,
    bound: "nic",
    simple: "Nicotine is a full agonist. It opens the channel wide, dopamine cells fire hard, and the moment is marked as worth repeating.",
    detail: "Nicotine binds at the α4–β2 interface of α4β2 receptors on dopamine neurons in the ventral tegmental area, increasing firing and dopamine release in the nucleus accumbens.",
    cite: ["wilkerson-a4b2", "frontiers-2025-nachr"],
  },
  {
    id: "varenicline",
    label: "Varenicline",
    open: 0.45,
    bound: "var",
    simple: "Varenicline is a partial agonist. It opens the channel part-way: enough to ease withdrawal, not enough for nicotine's surge.",
    detail: "In swallowed form, varenicline more than doubles six-month quit rates against placebo in smokers (high-certainty evidence).",
    cite: ["cochrane-partial-agonists"],
  },
  {
    id: "both",
    label: "Varenicline, then nicotine",
    open: 0.5,
    bound: "var",
    simple: "With varenicline already in the site, nicotine has little room to act. Smoking feels less rewarding.",
    detail: "A single low dose of varenicline filled nearly all α4β2* receptors in the human thalamus and brainstem. Note it did not relieve withdrawal acutely; its benefit builds over a course.",
    cite: ["lotfipour-2012"],
  },
];

/**
 * Receptor, channel and reward signal for four cases. A schematic for understanding, not a simulation
 * or experimental result.
 */
export function Mechanism() {
  const [c, setC] = useState<Case>("nicotine");
  const [more, setMore] = useState(false);
  const cur = CASES.find((x) => x.id === c)!;
  const pulses = Math.round(2 + cur.open * 10);
  return (
    <div className="mech2">
      <div className="mech2__fig">
        <svg viewBox="0 0 640 300" role="img" aria-label={`Schematic. ${cur.label}: channel ${Math.round(cur.open * 100)} percent open; dopamine signal ${cur.open > 0.8 ? "strong" : cur.open > 0.3 ? "moderate" : "low"}.`}>
          {/* receptor, side view: two subunits either side of a channel that opens */}
          <g transform="translate(150 150)">
            <rect x={-80 - cur.open * 18} y={-90} width={60} height={180} rx={14} className="mech2__sub" />
            <rect x={20 + cur.open * 18} y={-90} width={60} height={180} rx={14} className="mech2__sub" />
            <rect x={-20 - cur.open * 18} y={-90} width={40 + cur.open * 36} height={180} className="mech2__pore" />
            {cur.bound !== "none" && <rect x={-10} y={-122} width={20} height={20} className={cur.bound === "nic" ? "mech2__lig mech2__lig--nic" : "mech2__lig mech2__lig--var"} />}
            {c === "both" && <rect x={30} y={-150} width={16} height={16} className="mech2__lig mech2__lig--nic mech2__lig--blocked" />}
            <text y={130} textAnchor="middle" className="mech2__t">
              α4β2 receptor
            </text>
          </g>
          {/* reward signal */}
          <g transform="translate(300 60)">
            <text y={-12} className="mech2__t">
              dopamine signal
            </text>
            {Array.from({ length: 14 }, (_, i) => (
              <rect key={i} x={i * 22} y={cur.open > 0 && i < pulses ? 160 - (40 + cur.open * 120) * (i % 2 ? 0.75 : 1) : 150} width={10} height={cur.open > 0 && i < pulses ? (40 + cur.open * 120) * (i % 2 ? 0.75 : 1) : 10} className="mech2__bar" />
            ))}
            <line x1={0} x2={310} y1={170} y2={170} className="mech2__axis" />
          </g>
        </svg>
        <p className="mech2__schem">Schematic, not to scale and not a measurement.</p>
      </div>
      <div className="mech2__text">
        <div role="radiogroup" aria-label="What is bound to the receptor" className="mech2__cases">
          {CASES.map((x) => (
            <button key={x.id} type="button" role="radio" aria-checked={x.id === c} onClick={() => setC(x.id)}>
              {x.label}
            </button>
          ))}
        </div>
        <p className="mech2__simple" aria-live="polite">
          {cur.simple}
        </p>
        <button type="button" className="mech2__more" aria-expanded={more} onClick={() => setMore((m) => !m)}>
          {more ? "Less detail" : "The science in detail"}
        </button>
        {more && (
          <p className="mech2__detail">
            {cur.detail}
            <Cite ids={cur.cite} />
          </p>
        )}
      </div>
    </div>
  );
}
