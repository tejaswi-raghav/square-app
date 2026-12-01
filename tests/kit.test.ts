import { describe, expect, it } from "vitest";
import { BODY, OUTER, parts, partPosition, partProgress } from "@/components/three/kitSpec";
import { kit } from "@/content/site";

describe("inhaler geometry", () => {
  it("has one geometry part for every documented component", () => {
    expect(parts.map((p) => p.id).sort()).toEqual(kit.components.map((c) => c.id).sort());
  });
  it("matches the published outer dimensions", () => {
    expect(Math.round(OUTER.w * 10)).toBe(kit.outer.w);
    expect(Math.round(OUTER.h * 10)).toBe(kit.outer.h);
    expect(Math.round(OUTER.d * 10)).toBe(kit.outer.d);
  });
  it("has a square body", () => {
    expect(BODY.w).toBe(BODY.h);
  });
  it("assembles at 0 and separates fully at 1", () => {
    for (const p of parts) {
      expect(partPosition(p, 0)).toEqual(p.at);
      expect(partProgress(1, p.order)).toBeCloseTo(1);
    }
  });
  it("internal parts sit inside the shells when assembled", () => {
    for (const p of parts.filter((x) => ["battery", "controller", "cartridge", "engine"].includes(x.id))) {
      expect(Math.abs(p.at[0]) + p.size[0] / 2).toBeLessThanOrEqual(BODY.w / 2);
      expect(p.at[1] + p.size[1] / 2).toBeLessThanOrEqual(BODY.h);
      expect(Math.abs(p.at[2]) + p.size[2] / 2).toBeLessThanOrEqual(BODY.d / 2);
    }
  });
  it("never states a dose", () => {
    expect(JSON.stringify(kit)).not.toMatch(/\d\s?(mg|mcg|µg|ml)\b/i);
  });
});
