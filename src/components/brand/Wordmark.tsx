/**
 * वि/V by square. The Devanagari वि and Latin V are set at matched optical size: Noto Sans
 * Devanagari's headline sits taller, so वि is scaled down and lifted to share V's cap line.
 */
export function Wordmark({ size = "1em", by = true, className }: { size?: string; by?: boolean; className?: string }) {
  return (
    <span className={`wm ${className ?? ""}`} style={{ fontSize: size }} aria-label="Vi by square" role="img">
      <span className="wm__vi" aria-hidden="true">
        <span lang="hi" className="wm__deva">वि</span>
        <span className="wm__slash">/</span>
        <span className="wm__v">V</span>
      </span>
      {by && (
        <span className="wm__by" aria-hidden="true">
          by <b>square.</b>
        </span>
      )}
    </span>
  );
}

/** Micro mark: a square, the V, and a red bar where the eyes are. For favicons and small sizes. */
export function MicroMark({ size = 32, tone = "dark", title }: { size?: number; tone?: "dark" | "light" | "red"; title?: string }) {
  const bg = tone === "dark" ? "var(--carbon)" : tone === "light" ? "var(--white)" : "var(--signal)";
  const fg = tone === "dark" ? "var(--white)" : tone === "light" ? "var(--carbon)" : "var(--white)";
  const bar = tone === "red" ? "var(--carbon)" : "var(--signal)";
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <rect width="64" height="64" fill={bg} />
      <rect x="10" y="17" width="44" height="8" fill={bar} />
      <path d="M18 31 L32 52 L46 31" fill="none" stroke={fg} strokeWidth="7" strokeLinejoin="miter" strokeLinecap="square" />
    </svg>
  );
}

/** The signature: the eyes inside the red brushstroke. Always in front of everything else. */
export function Eyes({ variant = "signature", className, priority = false }: { variant?: "signature" | "mono"; className?: string; priority?: boolean }) {
  const src = variant === "mono" ? "/brand/eyes-mono.webp" : "/brand/eyes-signature.webp";
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static transparent brand asset, sized by CSS
    <img
      src={src}
      srcSet={variant === "signature" ? "/brand/eyes-signature-sm.webp 640w, /brand/eyes-signature.webp 1200w" : undefined}
      sizes="(max-width: 700px) 100vw, 70vw"
      alt=""
      aria-hidden="true"
      className={`eyes ${className ?? ""}`}
      width={1200}
      height={271}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      draggable={false}
    />
  );
}
