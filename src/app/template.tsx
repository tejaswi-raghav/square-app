"use client";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Page transition: a 5 × 5 grid of squares folds away, top-left first. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <>
      {!reduced && (
        <div className="pt" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 1.02 }}
              animate={{ scale: 0 }}
              transition={{ duration: 0.55, ease: [0.7, 0, 0.2, 1], delay: ((i % 5) + Math.floor(i / 5)) * 0.035 }}
            />
          ))}
        </div>
      )}
      {children}
    </>
  );
}
