import Link from "next/link";
import { Cite } from "../ui/Cite";
import { Mark } from "../ui/Mark";
import { Tag } from "../ui/Tag";
import { RevealLines } from "../ui/Reveal";

const facts = [
  { n: "199M", t: "adults in India used smokeless tobacco such as gutka and khaini, 2014–17", cite: ["slt-south-asia"] },
  { n: "40.5%", t: "of them reported being advised to quit by a health worker, against 67.5% of smokers", cite: ["tcp-india-advice"] },
  { n: "28.3%", t: "of calls to one national quitline centre were answered in 2021–22", cite: ["ntqls-mumbai"] },
  { n: "6.5%", t: "of smokeless users quit successfully, 2016–17", cite: ["tcp-india-advice"] },
];

const steps = [
  { k: "chair", t: "A dentist sees tobacco damage and hands over the kit. The patient scans the coach card before leaving." },
  { k: "coach", t: "Support starts on WhatsApp or a phone callback, routed to existing services, with follow-up through the hardest weeks." },
  { k: "check", t: "At the next visit, the clinic records a checked result, not just a self-report." },
];

/** The problem and the product, stated plainly, straight after the hero. */
export function Gap() {
  return (
    <section className="section gap" data-tone="paper" aria-labelledby="gap-title">
      <div className="wrap">
        <Mark n="01">the problem</Mark>
        <RevealLines id="gap-title" lines={["The help exists.", "People don’t reach it."]} className="gap__title" />
        <p className="lede">
          Smokeless tobacco is the biggest tobacco habit in South Asia. India runs a free quitline in 16 languages and over
          2,000 cessation centres.
          <Cite ids={["ntcp-cessation"]} /> Yet few people who chew tobacco are pointed to them, and fewer stay long enough
          to quit.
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
            <h2 className="gap__h">square: a quit kit that starts at the dentist&rsquo;s chair.</h2>
            <p className="soft measure">
              A pocket-sized kit plus a referral programme that connects people who use smokeless tobacco to support that
              already works, keeps in touch, and checks the result. It contains no medicine.
            </p>
            <Tag s="concept">Design concept. Not yet tested or for sale.</Tag>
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
            see the kit
          </Link>
        </div>
      </div>
    </section>
  );
}
