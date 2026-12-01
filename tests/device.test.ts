import { describe, expect, it } from "vitest";
import * as THREE from "three";
import { device } from "@/content/device";
import { editions } from "@/design/tokens";
import { applyExplode, BODY, buildDevice, buildPackaging, explodeSpec } from "@/three/device";

const build = (i = 0) => buildDevice(editions[i], { textures: false });

describe("वि device geometry", () => {
  it("has one model part for every documented part", () => {
    const b = build();
    expect(Object.keys(b.parts).sort()).toEqual(device.parts.map((p) => p.id).sort());
  });

  it("has a square body", () => {
    expect(BODY.w).toBe(BODY.h);
    expect(BODY.w * 10).toBe(device.size.w);
  });

  it("uses one base geometry across the three editions", () => {
    const count = (o: THREE.Object3D) => {
      let v = 0;
      o.traverse((m) => m instanceof THREE.Mesh && (v += m.geometry.attributes.position.count));
      return v;
    };
    const [a, b, c] = editions.map((_, i) => count(build(i).root));
    expect(a).toBe(b);
    expect(b).toBe(c);
  });

  it("is not a rounded box: housing, panels, collar and mouthpiece are separate machined meshes", () => {
    const names: string[] = [];
    build().root.traverse((o) => o.name && names.push(o.name));
    for (const n of ["frame-ring", "front-panel", "front-engraving-vi", "rear-panel", "rear-plate-label", "collar-ring", "mouthpiece-shell", "control-button"]) expect(names).toContain(n);
  });

  it("assembles at 0 and separates every moving part at 1", () => {
    const b = build();
    applyExplode(b, 0);
    for (const g of Object.values(b.parts)) expect(g.position.length()).toBeCloseTo(0);
    applyExplode(b, 1);
    for (const [id, s] of Object.entries(explodeSpec)) {
      const len = Math.hypot(...s.to);
      expect(b.parts[id as keyof typeof b.parts].position.length()).toBeCloseTo(len);
    }
  });

  it("marks the drug-delivery internals as reserved research volumes, not designs", () => {
    const b = build();
    for (const id of ["moduleA", "moduleB", "moduleC"] as const) {
      const mats = new Set<string>();
      b.parts[id].traverse((o) => (o as THREE.Mesh).material && mats.add(((o as THREE.Mesh).material as THREE.Material).name));
      expect([...mats].sort()).toEqual(["research-edge", "research-volume"]);
    }
  });

  it("builds packaging for every edition", () => {
    for (const e of editions) expect(buildPackaging(e, { textures: false }).children.length).toBeGreaterThan(0);
  });
});
