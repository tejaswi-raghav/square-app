import { Mark } from "../ui/Mark";
import { RevealLines } from "../ui/Reveal";
import { Cite } from "../ui/Cite";

const moves = [
  { k: "notice", t: "Cravings follow patterns. Writing down when they come, after chai, at the shop, at four o’clock, turns a wall into a map." },
  { k: "delay", t: "An urge rises and falls. Waiting it out, even for a few minutes, is a skill that gets easier with practice." },
  { k: "replace", t: "The hand-and-mouth habit is real. Something to hold, something to chew that isn’t tobacco, a different route home past a different shop." },
  { k: "return", t: "A slip is information, not failure. Many people make more than one attempt before they stop for good. Start the next one sooner." },
];

export function LifeBeyond() {
  return (
    <section className="section life" data-tone="paper" aria-labelledby="life-title">
      <div className="wrap">
        <Mark n="06">life beyond nicotine</Mark>
        <RevealLines id="life-title" lines={["Quitting is not one decision.", "It is a few hundred small ones."]} className="life__title" />
        <div className="life__grid">
          {moves.map((m, i) => (
            <article key={m.k} className="life__move">
              <span className="life__sq" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{m.k}</h3>
              <p>{m.t}</p>
            </article>
          ))}
        </div>
        <p className="label life__note">
          General information about how behavioural support works, not personal medical advice. The WHO recommends
          behavioural support, digital tools and medicines for people quitting any form of tobacco.
          <Cite ids={["who-guideline-2024"]} />
        </p>
      </div>
    </section>
  );
}
