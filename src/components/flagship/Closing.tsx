"use client";
import { UpdatesForm } from "../forms/UpdatesForm";
import { Trail } from "./Trail";
import { Credits } from "./Credits";

/** 07 · The goal is to need nothing: the roadmap, then the quiet closing frame. */
export function Closing() {
  return (
    <>
      <Trail />
      <Credits />
      <section id="updates" className="end end--film" data-tone="oscuro" aria-labelledby="end-title">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="end__film" src="/film/still-0.webp" alt="" aria-hidden loading="lazy" />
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
