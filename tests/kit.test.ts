import { describe, expect, it } from "vitest";
import { parts, partPosition, partProgress, OUTER } from "@/components/three/kitSpec";
import { kit } from "@/content/site";

describe("kit geometry", () => {
  it("has one geometry part for every documented component", () => {
    expect(parts.map((p) => p.id).sort()).toEqual(kit.components.map((c) => c.id).sort());
  });
  it("matches the published outer dimensions", () => {
    expect(OUTER.w * 10).toBe(kit.outer.w);
    expect(OUTER.h * 10).toBe(kit.outer.h);
  });
  it("assembles at 0 and separates fully at 1", () => {
    for (const p of parts) {
      expect(partPosition(p, 0)).toEqual(p.at);
      expect(partProgress(1, p.order)).toBeCloseTo(1);
    }
  });
  it("inner parts fit inside the sleeve", () => {
    for (const p of parts.filter((x) => x.id !== "sleeve")) {
      expect(p.size[0]).toBeLessThan(OUTER.w);
      expect(p.at[1] + p.size[1] / 2).toBeLessThanOrEqual(OUTER.h);
    }
  });
});
