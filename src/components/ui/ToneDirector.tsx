"use client";
import { useEffect } from "react";
import { tones, type Tone } from "@/design/tokens";

/**
 * The scroll colour narrative. Each <section data-tone="…"> takes over the page colours
 * when it crosses the middle of the viewport; body transitions the change in CSS.
 * Without JavaScript, sections paint their own background (see globals.css).
 */
export function ToneDirector() {
  useEffect(() => {
    const root = document.documentElement;
    const apply = (t: Tone) => {
      const v = tones[t];
      root.style.setProperty("--bg", v.bg);
      root.style.setProperty("--fg", v.fg);
      root.style.setProperty("--soft", v.soft);
      root.style.setProperty("--line", v.line);
      root.style.setProperty("--tint", v.accent);
      root.dataset.activeTone = t;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content", v.bg);
    };
    root.classList.add("tones-live");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-tone]"));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) apply((e.target as HTMLElement).dataset.tone as Tone);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    if (sections[0]) apply(sections[0].dataset.tone as Tone);
    return () => {
      io.disconnect();
      root.classList.remove("tones-live");
      ["--bg", "--fg", "--soft", "--line", "--tint"].forEach((p) => root.style.removeProperty(p));
    };
  }, []);
  return null;
}
