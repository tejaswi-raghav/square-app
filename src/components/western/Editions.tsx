"use client";
import { useState } from "react";
import { editions } from "@/design/tokens";
import { setEdition, toneFor, useEdition } from "@/lib/edition";
import { Stage } from "../three/Stage";
import { EditionScene } from "../three/lazy";
import type { View } from "../three/western";
import { Render } from "./Render";
import { Carton } from "./Carton";

const VIEWS: Array<[View, string]> = [
  ["three-quarter", "three-quarter"],
  ["front", "front"],
  ["rear", "rear plate"],
  ["side", "side"],
  ["macro", "macro: material"],
  ["packaging", "packaging"],
];

/** Chapter 02. The configurator: one geometry, three finishes, three worlds. */
export function Editions({ id = "editions" }: { id?: string }) {
  const e = useEdition();
  const [view, setView] = useState<View>("three-quarter");
  return (
    <section
      id={id}
      className="eds"
      data-tone={toneFor(e)}
      aria-labelledby={`${id}-title`}
      style={{
        background: e.env.horizon,
        color: e.ui,
        ["--hz" as string]: e.env.horizon,
        ["--fg" as string]: e.ui,
        ["--soft" as string]: e.uiSoft,
        ["--line" as string]: e.uiSoft,
      }}
    >
      <div className="wrap eds__head">
        <p className="kicker">02 · the three editions</p>
        <h2 id={`${id}-title`} className="eds__title">
          One object.
          <br />
          Three landscapes.
        </h2>
      </div>
      <div className="eds__stagewrap">
        <Stage
          className="eds__stage"
          label={`Interactive model of the ${e.name} edition. Drag to rotate 360 degrees, scroll or pinch to zoom.`}
          poster={
            <Render
              code={e.code}
              view={
                view === "rear"
                  ? "rear"
                  : view === "front"
                    ? "front"
                    : "three-quarter"
              }
              alt=""
            />
          }
        >
          {(ready) => <EditionScene edition={e} view={view} onReady={ready} />}
        </Stage>
      </div>
      <div className="wrap eds__ui">
        <div className="eds__now" aria-live="polite">
          <p className="eds__code">{e.code}</p>
          <p className="eds__name">{e.name}</p>
          <p className="eds__place">{e.env.place}</p>
          <ul className="eds__support" aria-label="Edition colours">
            {[e.finish, ...e.support].map((h) => (
              <li key={h}>
                <i style={{ background: h }} />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="eds__controls">
          <div role="radiogroup" aria-label="Edition" className="eds__pick">
            {editions.map((x) => (
              <button
                key={x.code}
                type="button"
                role="radio"
                aria-checked={x.code === e.code}
                className="eds__opt"
                onClick={() => setEdition(x.code)}
              >
                <i style={{ background: x.finish }} />
                <b>{x.code}</b>
                <span>{x.name}</span>
              </button>
            ))}
          </div>
          <div className="chips" role="group" aria-label="View">
            {VIEWS.map(([v, l]) => (
              <button
                key={v}
                type="button"
                className="chip"
                aria-pressed={view === v}
                onClick={() => setView(v)}
              >
                {l}
              </button>
            ))}
          </div>
          <p className="label">
            Drag to turn · scroll or pinch to zoom · editions are colour,
            material and landscape only. They are not flavours and make no
            difference to any effect.
          </p>
        </div>
      </div>
      <div className="wrap eds__packs">
        <p className="kicker">packaging concepts</p>
        <ul className="packs">
          {editions.map((x) => (
            <li key={x.code} data-active={x.code === e.code}>
              <Carton edition={x} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
