/**
 * A full-bleed photographic band from the supplied reference set, used as a chapter backdrop.
 * The image is graded and grained to sit with the procedural scenes; the title sits over it.
 */
export type Ref = "cinematography" | "materials" | "rear-typography" | "product-presentation";

export function Band({ img, kicker, children, id, tall = false, position = "50% 50%" }: { img: Ref; kicker: string; children: React.ReactNode; id?: string; tall?: boolean; position?: string }) {
  return (
    <div className={`band ${tall ? "band--tall" : ""}`} style={{ backgroundImage: `url(/references/${img}.webp)`, backgroundPosition: position }}>
      <div className="band__shade" aria-hidden />
      <div className="wrap band__copy">
        <p className="kicker">{kicker}</p>
        <h2 id={id} className="band__title">
          {children}
        </h2>
      </div>
    </div>
  );
}
