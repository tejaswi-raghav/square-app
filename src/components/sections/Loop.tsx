"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { interventions, loop } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Cite } from "../ui/Cite";
import { Mark } from "../ui/Mark";
import { Tag } from "../ui/Tag";

/** A point on the perimeter of the 400 × 400 square, t in [0, 1), clockwise from top-left. */
function perimeter(t: number): [number, number] {
  const s = (((t % 1) + 1) % 1) * 1600;
  if (s < 400) return [50 + s, 50];
  if (s < 800) return [450, 50 + s - 400];
  if (s < 1200) return [450 - (s - 800), 450];
  return [50, 450 - (s - 1200)];
}
const nodeT = (i: number) => i / loop.length;
const nodeIndex = (id: string) => loop.findIndex((n) => n.id === id);

/** Inside offset so intervention blocks sit just inside the loop, facing their node. */
function inset([x, y]: [number, number]): [number, number] {
  return [x + (250 - x) * 0.32, y + (250 - y) * 0.32];
}

function LoopDiagram({ t, activeNode, shown, activeBlock }: { t: number; activeNode: number; shown: number; activeBlock: number }) {
  const [mx, my] = perimeter(t);
  return (
    <svg viewBox="-90 0 680 500" className="loop__svg" aria-hidden="true">
      <rect x="50" y="50" width="400" height="400" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      {loop.map((n, i) => {
        const [x, y] = perimeter(nodeT(i));
        const on = i === activeNode;
        return (
          <g key={n.id}>
            <rect x={x - 7} y={y - 7} width="14" height="14" fill={on ? "currentColor" : "var(--bg)"} stroke="currentColor" strokeWidth="1.5" />
            <text x={x + (x > 250 ? 16 : x < 250 ? -16 : 0)} y={y + (y < 250 ? -16 : y > 250 ? 28 : 5)} textAnchor={x > 250 ? "start" : x < 250 ? "end" : "middle"} className="loop__lbl" opacity={on ? 1 : 0.6}>
              {n.label.toLowerCase()}
            </text>
          </g>
        );
      })}
      {interventions.map((iv, k) => {
        if (k >= shown) return null;
        const [x, y] = inset(perimeter(nodeT(nodeIndex(iv.at))));
        const solid = iv.strength === "established" || iv.strength === "emerging";
        const on = k === activeBlock;
        return (
          <g key={iv.title}>
            <line x1={x} y1={y} x2={perimeter(nodeT(nodeIndex(iv.at)))[0]} y2={perimeter(nodeT(nodeIndex(iv.at)))[1]} stroke="var(--tint)" strokeWidth="1.5" />
            <rect x={x - 22} y={y - 22} width="44" height="44" fill={on ? "var(--tint)" : "var(--bg)"} stroke="var(--tint)" strokeWidth="2" strokeDasharray={solid ? undefined : "5 4"} />
            <text x={x} y={y + 6} textAnchor="middle" className="loop__num" fill={on ? "var(--bg)" : "var(--tint)"}>
              {k + 1}
            </text>
          </g>
        );
      })}
      {shown === 0 && <rect x={mx - 10} y={my - 10} width="20" height="20" fill="var(--tint)" />}
      <text x="250" y="258" textAnchor="middle" className="loop__center">
        {shown === 0 ? "the loop" : "square steps in"}
      </text>
    </svg>
  );
}

export function Loop() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    if (reduced || !ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => setP(Math.round(self.progress * 400) / 400),
    });
    return () => st.kill();
  }, [reduced]);

  const split = 0.5;
  const phase1 = Math.min(1, p / split);
  const t = phase1 * 1.5;
  const activeNode = p < split ? Math.floor(((t % 1) + 1e-6) * loop.length) % loop.length : -1;
  const ivP = Math.max(0, (p - split) / (1 - split));
  const shown = reduced ? interventions.length : p < split ? 0 : Math.min(interventions.length, Math.floor(ivP * interventions.length) + 1);
  const activeBlock = shown - 1;
  const node = loop[Math.max(0, activeNode)];
  const iv = interventions[Math.max(0, activeBlock)];

  return (
    <section className="loop" data-tone="maduro" aria-labelledby="loop-title">
      <div ref={ref} className="loop__track" style={reduced ? { height: "auto" } : undefined}>
        <div className="loop__sticky wrap" style={reduced ? { position: "static", height: "auto" } : undefined}>
          <div className="loop__head">
            <Mark n="02">the problem</Mark>
            <h2 id="loop-title">The habit is a loop.</h2>
          </div>
          <div className="loop__body">
            <LoopDiagram t={t} activeNode={activeNode} shown={shown} activeBlock={activeBlock} />
            <div className="loop__panel" aria-hidden="true">
              {shown === 0 ? (
                <div key={node.id} className="loop__card">
                  <p className="label">step {Math.max(0, activeNode) + 1} of {loop.length}</p>
                  <h3>{node.label}</h3>
                  <p>
                    {node.text}
                    {"cite" in node && node.cite ? <Cite ids={node.cite} focusable={false} /> : null}
                  </p>
                </div>
              ) : (
                <div key={iv.title} className="loop__card">
                  <p className="label">where square steps in · {shown} of {interventions.length}</p>
                  <h3>{iv.title}</h3>
                  <p>
                    {iv.text}
                    <Cite ids={iv.cite} focusable={false} />
                  </p>
                  <Tag s={iv.strength} />
                </div>
              )}
              {!reduced && (
                <div className="loop__progress" aria-hidden="true">
                  <i style={{ transform: `scaleX(${p})` }} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Full content for screen readers, and visible when motion is reduced. */}
      <div className={reduced ? "wrap loop__static" : "sr-only"}>
        <h3>The loop</h3>
        <ol>
          {loop.map((n) => (
            <li key={n.id}>
              <b>{n.label}.</b> {n.text}
            </li>
          ))}
        </ol>
        <h3>Where square intends to step in</h3>
        <ol>
          {interventions.map((v) => (
            <li key={v.title}>
              <b>{v.title}.</b> {v.text} <Cite ids={v.cite} /> <Tag s={v.strength} />
            </li>
          ))}
        </ol>
        <p className="label">Square&rsquo;s role is intended, not demonstrated. Evidence labels show what is established for existing approaches.</p>
      </div>
    </section>
  );
}
