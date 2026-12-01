"use client";
import { useEffect, useSyncExternalStore } from "react";
import * as THREE from "three";
import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { editionByCode, type EditionCode } from "@/design/tokens";
import { buildDevice, buildPackaging } from "@/three/device";
import { figureReady } from "@/three/textures";
import { RenderScene } from "@/components/three/lazy";

declare global {
  interface Window {
    __exportGLB?: (code: EditionCode) => Promise<string>;
    __ready?: boolean;
  }
}

/** Marks every texture without transparency for JPEG, which keeps the GLB small. */
function jpegWhereOpaque(root: THREE.Object3D) {
  root.traverse((o) => {
    const mats = (o as THREE.Mesh).material;
    for (const m of ([] as THREE.Material[]).concat(mats ?? [])) {
      const sm = m as THREE.MeshStandardMaterial;
      for (const t of [sm.map, sm.roughnessMap, sm.bumpMap]) if (t && !m.transparent) t.userData.mimeType = "image/jpeg";
    }
  });
}

export function RenderTool() {
  const search = useSyncExternalStore(
    () => () => {},
    () => location.search,
    () => null,
  );
  const p = search === null ? null : new URLSearchParams(search);
  const q = p && { code: (p.get("code") as EditionCode) || "CL", view: (p.get("view") as "front" | "rear" | "three-quarter") || "three-quarter" };
  useEffect(() => {
    window.__exportGLB = async (code) => {
      await document.fonts.ready;
      await figureReady();
      const e = editionByCode(code);
      const scene = new THREE.Scene();
      scene.name = `vi-${code}`;
      const d = buildDevice(e);
      const pack = buildPackaging(e);
      pack.position.set(6.2, 1.1, -1.6);
      scene.add(d.root, pack);
      jpegWhereOpaque(scene);
      const out = (await new GLTFExporter().parseAsync(scene, { binary: true, maxTextureSize: 1024 })) as ArrayBuffer;
      let s = "";
      const bytes = new Uint8Array(out);
      for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return btoa(s);
    };
  }, []);
  if (!q) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100 }}>
      <RenderScene edition={editionByCode(q.code)} view={q.view} onReady={() => setTimeout(() => (window.__ready = true), 4000)} />
    </div>
  );
}
