"use client";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Masked line reveal: each line rises out of a hard-edged mask, like a slot in a box. */
export function RevealLines({
  lines,
  as: As = "h2",
  className,
  delay = 0,
  id,
}: {
  id?: string;
  lines: string[];
  as?: "h1" | "h2" | "p" | "div";
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  return (
    <As id={id} className={className} aria-label={lines.join(" ")}>
      {lines.map((l, i) => (
        <span className="reveal-line" key={i} aria-hidden="true">
          <motion.span
            initial={reduced ? false : { y: "105%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 0.9, ease: [0.2, 0.7, 0.1, 1], delay: delay + i * 0.08 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </As>
  );
}
