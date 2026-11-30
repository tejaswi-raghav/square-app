import { Mark } from "./ui/Mark";
import { RevealLines } from "./ui/Reveal";

export function PageHero({ n, kicker, lines, lede, children }: { n: string; kicker: string; lines: string[]; lede: string; children?: React.ReactNode }) {
  return (
    <header className="page-hero" data-tone="paper">
      <div className="wrap">
        <Mark n={n}>{kicker}</Mark>
        <RevealLines as="h1" lines={lines} />
        <p className="lede">{lede}</p>
        {children}
      </div>
    </header>
  );
}
