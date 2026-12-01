import Link from "next/link";
import { loop } from "@/content/site";
import { Cite } from "../ui/Cite";
import { ScienceExplainer } from "../sections/ScienceExplainer";
import { Band } from "./Band";

/** The dependence loop, drawn on a square: six stations around the edge, one direction of travel. */
function LoopDiagram() {
  const pts: Array<[number, number, "start" | "middle" | "end"]> = [
    [40, 40, "start"],
    [300, 40, "middle"],
    [560, 40, "end"],
    [560, 340, "end"],
    [300, 340, "middle"],
    [40, 340, "start"],
  ];
  return (
    <svg viewBox="-20 -10 640 420" className="loopd" role="img" aria-labelledby="loopd-t loopd-d">
      <title id="loopd-t">The dependence loop</title>
      <desc id="loopd-d">{loop.map((l) => `${l.label}: ${l.text}`).join(" ")}</desc>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
        </marker>
      </defs>
      <rect x="40" y="40" width="520" height="300" className="loopd__sq" />
      {pts.map(([x, y], i) => {
        const [nx, ny] = pts[(i + 1) % pts.length];
        const mx = x + (nx - x) * 0.55, my = y + (ny - y) * 0.55;
        return <line key={`a${i}`} x1={x + (nx - x) * 0.4} y1={y + (ny - y) * 0.4} x2={mx} y2={my} className="loopd__arrow" markerEnd="url(#arr)" />;
      })}
      {loop.map((l, i) => {
        const [x, y, anchor] = pts[i];
        const below = y > 200;
        return (
          <g key={l.id}>
            <rect x={x - 7} y={y - 7} width="14" height="14" className="loopd__node" />
            <text x={x} y={below ? y + 34 : y - 20} textAnchor={anchor} className="loopd__t">
              {String(i + 1).padStart(2, "0")} {l.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Chapter 04. Why the object exists: dependence is chemistry and ritual together. */
export function Purpose() {
  return (
    <section className="purpose" data-tone="paper" aria-labelledby="purpose-title">
      <Band img="cinematography" kicker="04 · the purpose" id="purpose-title" tall position="50% 60%">
        Dependence is chemistry
        <br />
        <em>and ritual.</em>
      </Band>
      <div className="wrap chapter chapter--banded">
        <div className="purpose__cols">
          <div className="purpose__text">
            <p className="lede">
              Nicotine trains the brain to expect relief from a cue. Craving pulls the hand back to the habit, and every repetition makes the loop stronger.
              <Cite ids={["benowitz-2010", "prochaska-benowitz-2016"]} />
            </p>
            <ol className="purpose__loop">
              {loop.map((l, i) => (
                <li key={l.id}>
                  <b>{String(i + 1).padStart(2, "0")}</b>
                  <span>
                    <strong>{l.label}.</strong> {l.text}
                    {"cite" in l && l.cite && <Cite ids={l.cite} />}
                  </span>
                </li>
              ))}
            </ol>
            <p>
              Medicines that work on the same receptor as nicotine, such as varenicline, already help people quit.
              <Cite ids={["cochrane-partial-agonists"]} /> But tablets treat the chemistry and leave the ritual: the hand, the breath, the pause. वि is an attempt to
              design for both. Whether that helps, or keeps the habit alive, is a question to be tested, not assumed.
            </p>
          </div>
          <LoopDiagram />
        </div>
        <div className="purpose__sci">
          <h3 className="kicker">the mechanism</h3>
          <ScienceExplainer compact />
          <Link className="btn" href="/science">
            the full science
          </Link>
        </div>
      </div>
    </section>
  );
}
