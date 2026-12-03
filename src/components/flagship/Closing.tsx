"use client";
import { editionByCode } from "@/design/tokens";
import { UpdatesForm } from "../forms/UpdatesForm";
import { Plate } from "./Plate";
import { Roadmap } from "./Roadmap";

/** 07 · The goal is to need nothing: the roadmap, then the quiet closing frame. */
export function Closing() {
  const cl = editionByCode("CL");
  return (
    <>
      <section className="road__sec" data-tone="paper" aria-labelledby="road-title">
        <div className="wrap">
          <h2 id="road-title" className="road__title">
            Nine gates before anyone can use it.
          </h2>
          <Roadmap />
        </div>
      </section>
      <section id="updates" className="end" data-tone="dust" aria-labelledby="end-title" style={{ ["--hz" as string]: cl.env.horizon }}>
        <Plate code="CL" still />
        <div className="end__sun" aria-hidden />
        <div className="wrap end__copy">
          <h2 id="end-title" className="end__title">
            The goal is
            <br />
            to need nothing.
          </h2>
          <div className="end__form">
            <p>Follow the research, wherever it goes.</p>
            <UpdatesForm idPrefix="end" />
          </div>
        </div>
      </section>
    </>
  );
}
