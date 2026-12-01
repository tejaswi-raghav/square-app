import { ImageResponse } from "next/og";
import { color } from "@/design/tokens";

export const dynamic = "force-static";
export const alt = "V by square. The goal is to need nothing.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: color.paper, color: color.oscuro, padding: 72 }}>
        <div style={{ fontSize: 30, letterSpacing: 6, textTransform: "uppercase", color: color.maduro }}>V by square.</div>
        <div style={{ fontSize: 120, lineHeight: 0.95, letterSpacing: -3, display: "flex", flexDirection: "column", fontStyle: "italic" }}>
          <span>The goal is</span>
          <span>to need nothing.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 24, color: color.maduro }}>Industrial design concept · investigational · not for human use</div>
          <div style={{ display: "flex" }}>
            {[color.claro, color.coloradoMaduro, color.oscuro].map((c) => (
              <div key={c} style={{ width: 56, height: 56, background: c, marginLeft: 10 }} />
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
