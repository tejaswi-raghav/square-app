"use client";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Page transition: one warm veil lifts, like a slow fade in a cutting room. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <>
      {!reduced && <motion.div className="pt-veil" aria-hidden="true" initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }} />}
      {children}
    </>
  );
}
