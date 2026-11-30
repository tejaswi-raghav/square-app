import { sourceById, sourceNumber } from "@/content/sources";

/** Superscript citation(s) linking to the source registry on /research. */
export function Cite({ ids, focusable = true }: { ids: readonly string[]; focusable?: boolean }) {
  return (
    <>
      {ids.map((id) => {
        const s = sourceById[id];
        if (!s) throw new Error(`Unknown source id: ${id}`);
        return (
          <a key={id} className="cite" tabIndex={focusable ? undefined : -1} href={`/research#src-${id}`} title={`${s.title} (${s.publisher}, ${s.year})`}>
            [{sourceNumber[id]}]
          </a>
        );
      })}
    </>
  );
}
