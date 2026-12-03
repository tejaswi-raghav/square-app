"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Cite } from "../ui/Cite";

/**
 * The opening is a single shot: a slow dolly from open desert into an empty frontier street. Scroll is
 * the camera. Five beats of story are laid over it as title cards and subtitles, the way a Leone film
 * lets the picture talk and keeps the words few.
 *
 * Beats are placed on the shot's own timeline (seconds), so each line lands on the image it belongs to.
 */
const DUR = 14.9;
type Beat = { id: string; from: number; to: number; still: string; card?: React.ReactNode; sub?: React.ReactNode; big?: boolean };
const BEATS: Beat[] = [
  {
    id: "open",
    from: -1,
    to: 2.6,
    still: "0",
    card: (
      <h1 id="film-h1" className="film2__h1">
        Break the
        <br />
        pattern.
      </h1>
    ),
    sub: <>A research concept for nicotine dependence. Not tested, not approved, not for human use.</>,
  },
  {
    id: "road",
    from: 3.2,
    to: 5.9,
    still: "4",
    card: <p className="film2__line">Every day, the same road.</p>,
    sub: <>Trigger. Craving. Use. Relief. And again.</>,
  },
  {
    id: "toll",
    from: 6.4,
    to: 8.8,
    still: "7.5",
    big: true,
    card: <p className="film2__num">7,000,000</p>,
    sub: (
      <>
        deaths from tobacco every year.
        <Cite ids={["who-tobacco-2025"]} />
      </>
    ),
  },
  {
    id: "two",
    from: 9.3,
    to: 11.8,
    still: "10.5",
    card: (
      <p className="film2__line">
        The body learns to expect it.
        <br />
        The mind learns when to want it.
      </p>
    ),
    sub: (
      <>
        Medicines treat one side, counselling the other.
        <Cite ids={["benowitz-2010", "prochaska-benowitz-2016"]} />
      </>
    ),
  },
  {
    id: "ask",
    from: 12.2,
    to: 14.2,
    still: "14.6",
    card: <p className="film2__line">Could one treatment reach both, without feeding the habit?</p>,
    sub: <>Unproven. Only evidence can answer it.</>,
  },
];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Opacity of a beat at time t: 0.45 s fades at each end. */
const vis = (b: Beat, t: number) => clamp((t - b.from) / 0.45) * clamp((b.to - t) / 0.45);

const PORTRAIT = "(max-aspect-ratio: 1/1)";
function subPortrait(cb: () => void) {
  const m = window.matchMedia(PORTRAIT);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

export function Film() {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const beats = useRef<Record<string, HTMLDivElement | null>>({});
  const fade = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLSpanElement>(null);
  const portrait = useSyncExternalStore(subPortrait, () => window.matchMedia(PORTRAIT).matches, () => null);
  const src = reduced || portrait === null ? null : portrait ? "/film/road-720p.mp4" : "/film/road-1600.mp4";

  useEffect(() => {
    if (reduced || !src || !track.current || !video.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const v = video.current;
    // iOS only honours seeks on a video that has played once.
    v.play().then(() => v.pause()).catch(() => {});
    let target = 0;
    let shown = -1;
    let raf = 0;
    const paint = (t: number) => {
      for (const b of BEATS) {
        const el = beats.current[b.id];
        if (!el) continue;
        const o = vis(b, t);
        el.style.opacity = String(o);
        el.style.transform = `translateY(${(1 - o) * 14}px)`;
        el.style.visibility = o > 0.01 ? "visible" : "hidden";
      }
      if (fade.current) fade.current.style.opacity = String(clamp((t - 14.2) / 0.6));
      if (rail.current) rail.current.style.transform = `scaleX(${t / DUR})`;
    };
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => (target = s.progress * DUR),
    });
    const tick = () => {
      // Ease the playhead toward the scroll position so the shot glides rather than steps.
      const cur = shown < 0 ? target : shown + (target - shown) * 0.14;
      if (Math.abs(cur - shown) > 0.004) {
        shown = cur;
        if (v.readyState >= 1 && Math.abs(v.currentTime - cur) > 1 / 48) v.currentTime = Math.min(cur, DUR - 0.05);
        paint(cur);
      }
      raf = requestAnimationFrame(tick);
    };
    target = st.progress * DUR;
    paint(target);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      st.kill();
    };
  }, [reduced, src]);

  if (reduced) {
    return (
      <div className="film2 film2--still" data-tone="oscuro">
        {BEATS.map((b) => (
          <section key={b.id} className="film2__frame" aria-label={b.id === "open" ? undefined : "Story"}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="film2__img" src={`/film/still-${b.still}.webp`} alt="" />
            <div className={`film2__beat${b.big ? " film2__beat--big" : ""}`} style={{ opacity: 1, visibility: "visible" }}>
              <div className="film2__card">{b.card}</div>
              {b.sub && <p className="film2__sub">{b.sub}</p>}
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <section className="film2" data-tone="oscuro" aria-labelledby="film-h1">
      <div ref={track} className="film2__track">
        <div className="film2__stage">
          <div className="film2__frame">
            <video
              ref={video}
              className="film2__img"
              src={src ?? undefined}
              poster="/film/still-0.webp"
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden
              tabIndex={-1}
            />
            <i className="film2__grain" aria-hidden />
            {BEATS.map((b) => (
              <div
                key={b.id}
                ref={(el) => void (beats.current[b.id] = el)}
                className={`film2__beat${b.big ? " film2__beat--big" : ""}`}
                style={b.id === "open" ? undefined : { opacity: 0, visibility: "hidden" }}
              >
                <div className="film2__card">{b.card}</div>
                {b.sub && <p className="film2__sub">{b.sub}</p>}
              </div>
            ))}
            <div ref={fade} className="film2__fade" aria-hidden>
              <span lang="hi">वि</span>
            </div>
          </div>
          <div className="film2__bar" aria-hidden>
            <span ref={rail} />
          </div>
        </div>
      </div>
    </section>
  );
}
