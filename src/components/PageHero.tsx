import { RevealLines } from "./ui/Reveal";

/** Page opening: one headline and one sentence. `n` and `kicker` are kept for callers but no longer drawn. */
export function PageHero({ lines, lede, children }: { n?: string; kicker?: string; lines: string[]; lede: string; children?: React.ReactNode }) {
  return (
    <header className="page-hero" data-tone="paper">
      <div className="wrap">
        <RevealLines as="h1" lines={lines} />
        <p className="lede">{lede}</p>
        {children}
      </div>
    </header>
  );
}
