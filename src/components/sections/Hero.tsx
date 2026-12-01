"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/content/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Stage } from "../three/Stage";
import { KitDrawing } from "../three/KitDrawing";
import { HeroScene } from "../three/lazy";
import { Magnetic } from "../ui/Magnetic";

export function Hero() {
  const reduced = useReducedMotion();
  const rise = (d: number) =>
    reduced ? {} : { initial: { y: "110%" }, animate: { y: "0%" }, transition: { duration: 1.1, ease: [0.2, 0.7, 0.1, 1] as const, delay: d } };
  const fade = (d: number) =>
    reduced ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.8, delay: d } };
  return (
    <section className="hero" data-tone="paper" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <motion.p className="mark" {...fade(0.5)}>
            <b>sq-01</b> square inhaler · research concept
          </motion.p>
          <h1 id="hero-title" className="display hero__title" aria-label="square. Break the habit.">
            <span className="reveal-line" aria-hidden="true">
              <motion.span {...rise(0.35)}>Break</motion.span>
            </span>
            <span className="reveal-line" aria-hidden="true">
              <motion.span {...rise(0.45)}>the habit.</motion.span>
            </span>
          </h1>
          <motion.div {...fade(0.9)}>
            <p className="lede">
              A square inhaler that keeps the hand-and-breath ritual of a vape, with no nicotine in it. It is designed to
              carry a quit medicine instead: varenicline is under evaluation. A research concept, with no dose
              established.
            </p>
            <div className="hero__actions">
              <Magnetic>
                <Link className="btn btn--solid" href="#updates">
                  get research updates
                </Link>
              </Magnetic>
              <Link className="btn" href="#meet">
                see the device
              </Link>
            </div>
            <p className="label hero__status">{site.status}</p>
          </motion.div>
        </div>
        <div className="hero__stage">
          <Stage label="The square inhaler, a research concept. Drag to turn it." poster={<KitDrawing />} eager>
            {(ready) => <HeroScene reduced={reduced} onReady={ready} />}
          </Stage>
          <div className="hero__meta label" aria-hidden="true">
            <span>42 × 52 × 14 mm · concept</span>
            <span>drag to turn</span>
          </div>
        </div>
      </div>
    </section>
  );
}
