"use client";
import { sourceById, sourceNumber } from "@/content/sources";

export const OPEN_SOURCE = "square:open-source";

/**
 * Superscript citation. Opens the source in a drawer without leaving the narrative; without
 * JavaScript (or with a modifier key) it links to the full registry on /research.
 */
export function Cite({ ids, focusable = true }: { ids: readonly string[]; focusable?: boolean }) {
  return (
    <>
      {ids.map((id) => {
        const s = sourceById[id];
        if (!s) throw new Error(`Unknown source id: ${id}`);
        return (
          <a
            key={id}
            className="cite"
            tabIndex={focusable ? undefined : -1}
            href={`/research#src-${id}`}
            title={`${s.title} (${s.publisher}, ${s.year})`}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              window.dispatchEvent(new CustomEvent(OPEN_SOURCE, { detail: { id, from: e.currentTarget } }));
            }}
          >
            [{sourceNumber[id]}]
          </a>
        );
      })}
    </>
  );
}
