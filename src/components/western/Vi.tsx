/** The product name, वि: Noto Serif Devanagari with a hand-set oblique (the face has no italic). */
export function Vi({ className, as: As = "span" }: { className?: string; as?: "span" | "h1" | "h2" | "p" }) {
  return (
    <As lang="hi" className={`vi ${className ?? ""}`}>
      <span className="vi__glyph">वि</span>
    </As>
  );
}

/** Supporting line, always set as typography: V by square. */
export function ByLine({ className }: { className?: string }) {
  return <span className={`byline ${className ?? ""}`}>V by square.</span>;
}
