import { ImageResponse } from "next/og";
import { color } from "@/design/tokens";

export const dynamic = "force-static";
export const alt = "square. Break the habit.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: color.oscuro, color: color.claro, padding: 72, justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ fontSize: 34, letterSpacing: -1, display: "flex", alignItems: "center" }}>
            <div style={{ width: 22, height: 22, background: color.claro, marginRight: 14 }} />
            square
          </div>
          <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -9, lineHeight: 0.9, display: "flex", flexDirection: "column" }}>
            <span>Break the</span>
            <span>habit.</span>
          </div>
          <div style={{ fontSize: 24, color: color.coloradoClaro }}>Research and design stage. Not for sale.</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", width: 330, height: 330, alignSelf: "center" }}>
          {Array.from({ length: 25 }, (_, i) => (
            <div key={i} style={{ width: 58, height: 58, margin: 4, background: i < 7 ? color.coloradoClaro : color.maduro }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
