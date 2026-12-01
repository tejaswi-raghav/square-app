"use client";
import { motion, useReducedMotion as useFmReduced } from "framer-motion";
import { Cite } from "../ui/Cite";

/** A receptor ring, drawn: five subunits around a pore. α4 subunits filled. */
function Receptor() {
  const kinds = ["α4", "β2", "α4", "β2", "β2"];
  return (
    <svg viewBox="-110 -110 220 220" className="sides__fig" role="img" aria-label="Simplified nicotinic receptor: five subunits around a central channel. Nicotine binds where α4 meets β2.">
      <circle r="86" className="sides__ring" />
      {kinds.map((k, i) => {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return (
          <g key={i} transform={`translate(${Math.cos(a) * 56} ${Math.sin(a) * 56})`}>
            <circle r="28" className={k === "α4" ? "sides__sub sides__sub--a" : "sides__sub"} />
            <text y="6" textAnchor="middle">
              {k}
            </text>
          </g>
        );
      })}
      <circle r="9" className="sides__pore" />
    </svg>
  );
}

/** The habit, drawn: the square path again, broken open where the ritual sits. */
function Habit() {
  return (
    <svg viewBox="0 0 220 220" className="sides__fig" role="img" aria-label="A square path of cue, ritual and reward, the learned side of dependence.">
      <path d="M40 60 H180 V180 H40 V96" className="sides__path" />
      {[
        [40, 60, "cue"],
        [180, 60, "ritual"],
        [180, 180, "reward"],
        [40, 180, "memory"],
      ].map(([x, y, t]) => (
        <g key={t as string}>
          <rect x={(x as number) - 6} y={(y as number) - 6} width="12" height="12" className="sides__node" />
          <text x={x as number} y={(y as number) + ((y as number) < 100 ? -16 : 28)} textAnchor="middle">
            {t}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** 03 · Two sides of dependence, then square's research question. */
export function TwoSides() {
  const still = useFmReduced();
  const enter = (x: number) => (still ? {} : { initial: { opacity: 0, x }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true, amount: 0.35 }, transition: { duration: 0.9, ease: [0.2, 0.7, 0.1, 1] as const } });
  return (
    <section className="sides" aria-labelledby="sides-title">
      <h2 id="sides-title" className="sr-only">
        Two sides of dependence
      </h2>
      <div className="sides__split">
        <motion.div className="sides__half sides__half--chem" {...enter(-40)}>
          <p className="sides__k">Chemistry</p>
          <Receptor />
          <h3>The body learns to expect nicotine.</h3>
          <p>
            Nicotine binds α4β2 receptors and triggers dopamine release. Between doses, the brain is short of it, and withdrawal follows.
            <Cite ids={["wilkerson-a4b2", "benowitz-2010"]} />
          </p>
          <p className="sides__tx">Treated by medicines: nicotine replacement, varenicline, cytisine.</p>
        </motion.div>
        <motion.div className="sides__half sides__half--habit" {...enter(40)}>
          <p className="sides__k">Habit</p>
          <Habit />
          <h3>The mind learns when to expect it.</h3>
          <p>
            Places, people, moods and the hand-to-mouth ritual become cues. They can bring craving back long after withdrawal has passed.
            <Cite ids={["prochaska-benowitz-2016"]} />
          </p>
          <p className="sides__tx">Treated by counselling and behavioural support.</p>
        </motion.div>
      </div>
      <div className="wrap sides__q">
        <p className="sides__both">
          Both sides matter. Counselling and medication together can more than double the chance of quitting.
          <Cite ids={["who-tobacco-2025"]} />
        </p>
        <p className="sides__label">The research question</p>
        <p className="sides__question">Could a medically governed intervention address both the chemical and the behavioural side of dependence, without reinforcing the original addiction?</p>
        <p className="sides__caveat">
          Keeping a familiar ritual might help some people let go. It might also keep the habit alive. That is unresolved, and only evidence can answer it.
        </p>
      </div>
    </section>
  );
}
