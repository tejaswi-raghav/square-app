import { Fragment } from "react";

/** Which frame of the opening film heads each page, so every page begins inside the same world. */
/** Each chapter frames its opening differently: over the picture, centred like a title card, or beside it. */
const CUT: Record<string, "over" | "card" | "beside"> = { sci: "over", loop: "card", rx: "beside", why: "card", hi: "beside", app: "over", faq: "beside", ds: "over" };
const FRAMES: Record<string, string> = {
  sci: "7.5",
  loop: "4",
  rx: "10.5",
  why: "0",
  hi: "end",
  app: "14.6",
  faq: "4",
  ds: "end",
};

/**
 * Page opening, in the film's language: a letterboxed frame from the opening shot, the headline on the
 * picture, and one sentence in the bar beneath it, like a subtitle.
 */
export function PageHero({ n = "why", lines, lede, children }: { n?: string; kicker?: string; lines: string[]; lede: string; children?: React.ReactNode }) {
  const f = FRAMES[n] ?? "0";
  const cut = CUT[n] ?? "over";
  const title = (
    <div className="phero__title">
      <h1>
        {lines.map((l, i) => (
          <Fragment key={l}>
            {i > 0 && <br />}
            {l}
          </Fragment>
        ))}
      </h1>
    </div>
  );
  return (
    <header className="phero" data-cut={cut} data-tone="oscuro">
      {cut === "beside" && title}
      <div className="phero__frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="phero__img" src={`/film/still-${f}.webp`} alt="" fetchPriority="high" />
        {cut !== "beside" && title}
      </div>
      <div className="phero__bar">
        <p className="phero__lede">{lede}</p>
        {children}
      </div>
    </header>
  );
}
