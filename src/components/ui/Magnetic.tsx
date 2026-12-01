"use client";
import { useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** A small pull toward the cursor on fine pointers. Used only on primary calls to action. */
export function Magnetic({ children, strength = 0.18 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const move = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <span
      ref={ref}
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ display: "inline-block", transition: "transform 320ms cubic-bezier(0.2,0.7,0.1,1)" }}
    >
      {children}
    </span>
  );
}
