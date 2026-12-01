import type { EditionCode } from "@/design/tokens";

/** Pre-rendered still of the real model on a transparent background (the poster before WebGL is ready). */
export function DeviceStill({ code, view = "three-quarter", className, priority = false }: { code: EditionCode; view?: "front" | "rear" | "three-quarter"; className?: string; priority?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={`still ${className ?? ""}`} src={`/renders/${code}-${view}.webp`} alt="" loading={priority ? "eager" : "lazy"} decoding="async" />
  );
}
