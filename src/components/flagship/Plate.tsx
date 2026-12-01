import { editions, type EditionCode } from "@/design/tokens";

/**
 * The photographic environment behind a scene: one graded plate per edition, stacked, with the active
 * one faded in. Grain and a soft vignette sit on top. Purely decorative.
 */
export function Plate({ code, still = false }: { code: EditionCode; still?: boolean }) {
  return (
    <div className={`plate ${still ? "plate--still" : ""}`} aria-hidden>
      {editions.map((e) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={e.code} src={`/env/${e.code}.webp`} alt="" data-on={e.code === code} decoding="async" />
      ))}
      <i className="plate__shade" />
    </div>
  );
}
