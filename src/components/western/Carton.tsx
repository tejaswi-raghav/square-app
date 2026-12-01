import type { Edition } from "@/design/tokens";

/** Flat front of the packaging carton, typography only. Matches the 3D carton's printed face. */
export function Carton({ edition: e }: { edition: Edition }) {
  return (
    <figure className="carton" style={{ background: e.pack.base, color: e.pack.ink, borderColor: e.pack.rule }}>
      <span className="carton__code">{e.code} / 001</span>
      <span lang="hi" className="vi carton__vi">
        <span className="vi__glyph">वि</span>
      </span>
      <span className="carton__by">V by square.</span>
      <i className="carton__rule" style={{ background: e.pack.rule }} />
      <span className="carton__ed">{e.name}</span>
      <figcaption className="carton__fine">industrial design concept · not for human use</figcaption>
    </figure>
  );
}
