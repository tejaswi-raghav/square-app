"use client";
import { sources } from "@/content/sources";
import { site } from "@/content/site";
import { OPEN_SOURCE } from "../ui/Cite";

const ROLES: Array<[string, string]> = [
  ["A concept by", "square"],
  ["The object", "वि, an industrial design concept"],
  ["Editions", "Claro, Colorado Maduro, Oscuro"],
  ["The medicine", "Varenicline, a quit-smoking tablet. Never tested inhaled."],
  ["Status", site.status],
];

/**
 * End credits. The cast is the evidence: every source the site cites rolls past in order, and each
 * opens its record in the source drawer.
 */
export function Credits() {
  const list = [...sources].sort((a, b) => a.publisher.localeCompare(b.publisher) || b.year - a.year);
  return (
    <section className="credits" data-tone="oscuro" aria-labelledby="credits-title">
      <h2 id="credits-title" className="sr-only">
        Credits and sources
      </h2>
      <dl className="credits__roles">
        {ROLES.map(([k, v]) => (
          <div key={k} className="credits__row">
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="credits__h">With evidence from</p>
      <ul className="credits__cast">
        {list.map((s) => (
          <li key={s.id}>
            <button type="button" onClick={(e) => window.dispatchEvent(new CustomEvent(OPEN_SOURCE, { detail: { id: s.id, from: e.currentTarget } }))}>
              <span className="credits__pub">{s.publisher}</span>
              <span className="credits__title">
                {s.title}
                {s.descriptive ? " (our description)" : ""}, {s.year}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="credits__fine">Not medical advice. Nothing here is a treatment, a cure or an approved product. Quitting medicines need a clinician&rsquo;s advice.</p>
    </section>
  );
}
