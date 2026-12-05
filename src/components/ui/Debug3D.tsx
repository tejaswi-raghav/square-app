"use client";
import { useEffect, useState } from "react";
import { canRender3D } from "@/lib/webgl";

/** Diagnostic panel, shown only with ?debug3d in the address. Lists what the browser offers WebGL and any errors. */
export function Debug3D() {
  const [lines, setLines] = useState<string[] | null>(null);
  useEffect(() => {
    if (!new URLSearchParams(location.search).has("debug3d")) return;
    const errs: string[] = [];
    const push = (s: string) => {
      errs.push(s.slice(0, 300));
      paint();
    };
    const onErr = (e: ErrorEvent) => push(`error: ${e.message} @ ${e.filename?.split("/").pop()}:${e.lineno}`);
    const onRej = (e: PromiseRejectionEvent) => push(`rejection: ${String(e.reason?.message ?? e.reason)}`);
    window.addEventListener("error", onErr);
    window.addEventListener("unhandledrejection", onRej);
    const ce = console.error;
    console.error = (...a: unknown[]) => {
      push(`console: ${a.map((x) => (x instanceof Error ? x.message : String(x))).join(" ")}`);
      ce(...a);
    };
    const ww = console.warn;
    console.warn = (...a: unknown[]) => {
      push(`warn: ${a.map(String).join(" ")}`);
      ww(...a);
    };
    let info: string[] = [];
    try {
      const c = document.createElement("canvas");
      const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGL2RenderingContext | null;
      const dbg = gl?.getExtension("WEBGL_debug_renderer_info");
      info = [
        `ua: ${navigator.userAgent}`,
        `reduced motion: ${matchMedia("(prefers-reduced-motion: reduce)").matches}`,
        `canRender3D: ${canRender3D()}`,
        `context: ${gl ? (gl instanceof WebGL2RenderingContext ? "webgl2" : "webgl1") : "none"}`,
        `renderer: ${gl && dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl?.getParameter(gl.RENDERER)}`,
        `float rt: ${!!gl?.getExtension("EXT_color_buffer_float")}, half rt: ${!!gl?.getExtension("EXT_color_buffer_half_float")}, float linear: ${!!gl?.getExtension("OES_texture_float_linear")}`,
        `max texture: ${gl?.getParameter(gl.MAX_TEXTURE_SIZE)}, frag uniforms: ${gl?.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS)}`,
      ];
    } catch (e) {
      info = [`probe failed: ${String(e)}`];
    }
    function paint() {
      const stages = [...document.querySelectorAll<HTMLElement>(".stage")].map((s, i) => `stage ${i} ${s.className.replace("stage ", "")}: live=${s.dataset.live} canvas=${!!s.querySelector("canvas")}`);
      setLines([...info, ...stages, ...errs]);
    }
    paint();
    const id = setInterval(paint, 1500);
    return () => {
      clearInterval(id);
      window.removeEventListener("error", onErr);
      window.removeEventListener("unhandledrejection", onRej);
      console.error = ce;
      console.warn = ww;
    };
  }, []);
  if (!lines) return null;
  return (
    <pre style={{ position: "fixed", zIndex: 9999, left: 8, bottom: 8, maxWidth: "min(720px, 96vw)", maxHeight: "50vh", overflow: "auto", margin: 0, padding: 12, background: "rgba(0,0,0,0.85)", color: "white", font: "11px/1.4 ui-monospace, monospace", whiteSpace: "pre-wrap" }}>
      {lines.join("\n")}
    </pre>
  );
}
