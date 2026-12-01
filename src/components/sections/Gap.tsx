import Link from "next/link";
import { Cite } from "../ui/Cite";
import { Mark } from "../ui/Mark";
import { Tag } from "../ui/Tag";
import { RevealLines } from "../ui/Reveal";

const facts = [
  { n: "44%", t: "of smokers on varenicline were abstinent at weeks 9–12 of a major trial, against 17.7% on placebo", cite: ["jorenby-2006"] },
  { n: "21.9%", t: "were still abstinent at one year: about half of those who had stopped had started again", cite: ["jorenby-2006"] },
  { n: "7 vs 60 min", t: "time for nicotine to peak from a cigarette, against an oral nicotine pouch. Slow replacements don't match the hit", cite: ["pouch-pk-2021"] },
  { n: "OR 2.52", t: "varenicline's pooled odds of helping people quit vaping, against no effect for nicotine replacement", cite: ["vape-meta-2026"] },
];

const steps = [
  { k: "breathe", t: "The same grip and slow breath as a vape. No button, no heat, no nicotine: it would only start on an inhaled breath." },
  { k: "receive", t: "A quit medicine instead of nicotine. Varenicline is under evaluation; no inhaled dose has been established." },
  { k: "stop", t: "A lockout limits use and a 5 × 5 grid counts the days of the course, so the device has an end, with coaching alongside." },
];

/** The problem and the product, stated plainly, straight after the hero. */
export function Gap() {
  return (
    <section className="section gap" data-tone="paper" aria-labelledby="gap-title">
      <div className="wrap">
        <Mark n="01">the problem</Mark>
        <RevealLines id="gap-title" lines={["Medicines help.", "The ritual stays."]} className="gap__title" />
        <p className="lede">
          Quit medicines more than double the odds of stopping, but they come as tablets. The hand-to-mouth habit, the
          breath and the break stay behind, and many people start again once treatment ends.
          <Cite ids={["jorenby-2006"]} />
        </p>
        <ul className="gap__facts">
          {facts.map((f) => (
            <li key={f.n}>
              <b>{f.n}</b>
              <span>
                {f.t}
                <Cite ids={f.cite} />
              </span>
            </li>
          ))}
        </ul>

        <div className="gap__product">
          <div>
            <Mark n="02">our product</Mark>
            <h2 className="gap__h">square: the ritual, without the nicotine.</h2>
            <p className="soft measure">
              A square, hand-held inhaler that keeps what people find hardest to give up, and is designed to deliver a quit
              medicine instead of nicotine. Unheated, prescription-only, and paired with coaching.
            </p>
            <Tag s="hypothesis">Research concept. No formulation, no dose, not tested in people.</Tag>
          </div>
          <ol className="gap__steps">
            {steps.map((s, i) => (
              <li key={s.k}>
                <span className="gap__sq" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.k}</h3>
                <p>{s.t}</p>
              </li>
            ))}
          </ol>
          <Link className="btn" href="#meet">
            see the device
          </Link>
        </div>
      </div>
    </section>
  );
}
