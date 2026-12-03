"use client";
import { useEffect, useRef, useState } from "react";
import { sourceById, sourceNumber } from "@/content/sources";
import { OPEN_SOURCE } from "./Cite";

const kindLabel: Record<string, string> = {
  review: "Systematic review",
  trial: "Clinical trial",
  guideline: "Guideline or label",
  government: "Government source",
  science: "Scientific paper",
  report: "Report",
};

/** One drawer for every citation on the site. Escape or the close button returns focus to the citation. */
export function SourceDrawer() {
  const [id, setId] = useState<string | null>(null);
  const from = useRef<HTMLElement | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const open = (e: Event) => {
      const d = (e as CustomEvent<{ id: string; from: HTMLElement }>).detail;
      from.current = d.from;
      setId(d.id);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setId(null);
    window.addEventListener(OPEN_SOURCE, open);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener(OPEN_SOURCE, open);
      window.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    if (id) panel.current?.focus();
    else from.current?.focus();
  }, [id]);
  const s = id ? sourceById[id] : null;
  return (
    <div className="srcd" data-open={!!s} aria-hidden={!s}>
      <button className="srcd__scrim" tabIndex={-1} aria-label="Close source" onClick={() => setId(null)} />
      <div className="srcd__panel" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="srcd-title" tabIndex={-1} ref={panel}>
        {s && (
          <>
            <p className="srcd__n">
              Source {sourceNumber[s.id]} · {kindLabel[s.kind] ?? s.kind}
            </p>
            <h2 id="srcd-title" className="srcd__title">
              {s.title}
              {s.descriptive && <span className="srcd__desc"> (our description)</span>}
            </h2>
            <p className="srcd__pub">
              {s.publisher}, {s.year}
            </p>
            <p className="srcd__use">
              <b>What we use it for.</b> {s.supports}
            </p>
            <div className="srcd__actions">
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                Open the source
              </a>
              <a href={`/research#src-${s.id}`}>All sources</a>
              <button type="button" onClick={() => setId(null)}>
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
