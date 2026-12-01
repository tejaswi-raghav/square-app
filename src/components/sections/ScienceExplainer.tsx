"use client";
import { useState } from "react";
import { Stage } from "../three/Stage";
import { ReceptorScene } from "../three/lazy";
import type { Ligand } from "../three/ReceptorScene";
import { Cite } from "../ui/Cite";
import { Tag } from "../ui/Tag";
import type { Strength } from "@/content/site";

const steps: Array<{ title: string; simple: string; detail: string; cite: string[]; strength: Strength }> = [
  {
    title: "A lock in the brain",
    simple: "Nicotine fits a receptor on nerve cells, like a key in a lock, and opens a tiny channel.",
    detail:
      "Nicotinic acetylcholine receptors are channels built from five subunits. A common brain type, α4β2, has a high-sensitivity form with two α4 and three β2 subunits. Nicotine binds where α4 meets β2 and opens the channel so ions flow into the cell.",
    cite: ["wilkerson-a4b2"],
    strength: "established",
  },
  {
    title: "A reward signal",
    simple: "Opening those channels makes dopamine cells fire. Dopamine marks the moment as worth repeating.",
    detail:
      "α4β2 receptors sit on dopamine neurons in the ventral tegmental area. Nicotine raises their firing and activates the mesolimbic pathway to the nucleus accumbens, which supports learning that links cues with reward.",
    cite: ["frontiers-2025-nachr", "wilkerson-a4b2"],
    strength: "established",
  },
  {
    title: "Withdrawal and craving",
    simple: "Between doses the brain misses it. Restlessness and craving pull you back, and everyday cues start to trigger the urge.",
    detail:
      "Use is sustained both by its rewarding effects and by relief of withdrawal. Over time, cues paired with use come to provoke craving on their own.",
    cite: ["benowitz-2010", "prochaska-benowitz-2016"],
    strength: "established",
  },
  {
    title: "Turning the lock part-way",
    simple: "Some quit medicines fit the same lock but turn it only part-way. That can soften craving while making nicotine feel less rewarding.",
    detail:
      "Varenicline and cytisine are partial agonists at α4β2: they give a moderate signal that eases withdrawal and occupy the site, so nicotine has less effect. Against placebo, varenicline more than doubles quit rates (risk ratio 2.32); evidence for cytisine is smaller and less consistent (1.30).",
    cite: ["cochrane-partial-agonists"],
    strength: "established",
  },
  {
    title: "Where square stands",
    simple: "square's idea is to deliver varenicline, a partial agonist, by breathing it in, instead of nicotine. Nobody has tested that for quitting, and no inhaled dose exists.",
    detail:
      "Varenicline is approved as a swallowed tablet for quitting, and as a nasal spray for dry eye, not for quitting. Breathing it in to help people quit is square's untested hypothesis. It would need formulation work, lung-safety studies and clinical trials before any dose could be named.",
    cite: ["cochrane-partial-agonists", "tyrvaya-label"],
    strength: "hypothesis",
  },
];

const ligands: Array<{ id: Ligand; label: string; note: string }> = [
  { id: "rest", label: "at rest", note: "Channel closed." },
  { id: "nicotine", label: "nicotine", note: "Full agonist: channel opens wide; a strong burst of firing." },
  { id: "partial", label: "partial agonist", note: "Opens part-way and holds the site, so nicotine has less effect." },
];

function Pathway({ ligand }: { ligand: Ligand }) {
  const level = ligand === "nicotine" ? 1 : ligand === "partial" ? 0.45 : 0.12;
  const pulses = Math.round(2 + level * 6);
  return (
    <svg viewBox="0 0 600 150" className="pathway" role="img" aria-label={`Reward pathway, simplified. Dopamine signal: ${ligand === "nicotine" ? "strong" : ligand === "partial" ? "moderate" : "low"}.`}>
      {[
        { x: 10, t: "VTA", s: "dopamine cells" },
        { x: 230, t: "nucleus accumbens", s: "reward" },
        { x: 450, t: "learning", s: "cue → reward" },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y={30} width={140} height={90} fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x={b.x + 12} y={62} className="pathway__t">{b.t}</text>
          <text x={b.x + 12} y={104} className="pathway__s">{b.s}</text>
        </g>
      ))}
      {[150, 370].map((x0) => (
        <g key={x0}>
          <line x1={x0} y1={75} x2={x0 + 80} y2={75} stroke="currentColor" strokeOpacity="0.4" />
          {Array.from({ length: pulses }, (_, i) => (
            <rect key={i} className="pathway__pulse" x={x0} y={70} width={10} height={10} style={{ animationDelay: `${(i / pulses) * 1.6}s`, fill: "var(--tint)", opacity: 0.25 + level * 0.75 }} />
          ))}
        </g>
      ))}
    </svg>
  );
}

export function ScienceExplainer({ compact = false }: { compact?: boolean }) {
  const [ligand, setLigand] = useState<Ligand>("nicotine");
  const [detail, setDetail] = useState(false);
  const shown = compact ? steps.slice(0, 5) : steps;
  return (
    <div className="sci">
      <div className="sci__model">
        <Stage label="Simplified 3D model of an α4β2 nicotinic receptor, not to scale" poster={<ReceptorPoster />}>
          {(ready) => <ReceptorScene ligand={ligand} onReady={ready} />}
        </Stage>
        <div className="sci__controls">
          <div role="radiogroup" aria-label="What is bound to the receptor" className="chips">
            {ligands.map((l) => (
              <button key={l.id} type="button" role="radio" aria-checked={ligand === l.id} className="chip" onClick={() => setLigand(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
          <p className="label" aria-live="polite">
            {ligands.find((l) => l.id === ligand)!.note} Simplified model, not to scale.
          </p>
        </div>
        <Pathway ligand={ligand} />
      </div>
      <div className="sci__text">
        <div className="sci__toggle" role="group" aria-label="Explanation depth">
          <button type="button" className="chip" aria-pressed={!detail} onClick={() => setDetail(false)}>
            simple
          </button>
          <button type="button" className="chip" aria-pressed={detail} onClick={() => setDetail(true)}>
            detailed
          </button>
        </div>
        <ol className="sci__steps">
          {shown.map((s, i) => (
            <li key={s.title}>
              <span className="label">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>
                {detail ? s.detail : s.simple}
                <Cite ids={s.cite} />
              </p>
              <Tag s={s.strength} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function ReceptorPoster() {
  // Top-down: five subunits around a pore. α4 subunits filled, β2 outlined.
  const kinds = ["α4", "β2", "α4", "β2", "β2"];
  return (
    <svg viewBox="-120 -120 240 240" style={{ width: "70%", maxWidth: 340 }} aria-hidden="true">
      {kinds.map((k, i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(a) * 62, y = Math.sin(a) * 62;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}>
            <rect x={-26} y={-26} width={52} height={52} fill={k === "α4" ? "var(--tint)" : "none"} stroke="currentColor" strokeWidth="2" />
            <text y={6} textAnchor="middle" className="pathway__s" fill={k === "α4" ? "var(--bg)" : "currentColor"} transform={`rotate(${-((a * 180) / Math.PI + 90)})`}>
              {k}
            </text>
          </g>
        );
      })}
      <rect x={-8} y={-8} width={16} height={16} fill="none" stroke="currentColor" strokeDasharray="3 3" />
    </svg>
  );
}
