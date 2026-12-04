"use client";
import { useState } from "react";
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

export function ScienceExplainer({ compact = false }: { compact?: boolean }) {
  const [detail, setDetail] = useState(false);
  const shown = compact ? steps.slice(0, 5) : steps;
  return (
    <div className="sci sci--text">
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
          {shown.map((s) => (
            <li key={s.title}>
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
