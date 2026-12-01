"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { canRender3D } from "@/lib/webgl";

const noop = () => () => {};
let cached: boolean | undefined;
const capableSnapshot = () => (cached ??= canRender3D());

/**
 * Lazy 3D: mounts the scene only when its box nears the viewport, unmounts it when far away
 * (so at most one or two WebGL contexts are alive), and shows the static drawing until the
 * first frame is ready, or permanently on devices that cannot or should not run WebGL.
 */
export function Stage({
  poster,
  children,
  label,
  className,
  style,
  eager = false,
}: {
  poster: React.ReactNode;
  children: (onReady: () => void) => React.ReactNode;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  eager?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const capable = useSyncExternalStore(noop, capableSnapshot, () => null);
  const [near, setNear] = useState(eager);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !capable) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setNear(e.isIntersecting);
        if (!e.isIntersecting) setReady(false);
      },
      { rootMargin: "60% 0px 60% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [capable]);

  const live = !!capable && near;
  return (
    <div ref={ref} className={`stage ${className ?? ""}`} style={style} data-live={live && ready} role="group" aria-roledescription="3D view" aria-label={label}>
      <div className="stage__poster" aria-hidden={live && ready}>
        {poster}
      </div>
      {live && <div style={{ position: "absolute", inset: 0 }}>{children(() => setReady(true))}</div>}
    </div>
  );
}
