"use client";
/* eslint-disable react-hooks/immutability -- three.js scene objects, materials and overlay DOM nodes are mutated imperatively inside the R3F render loop (useFrame), which is how R3F is meant to be driven; nothing here is React state. */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { color, type Edition } from "@/design/tokens";
import { applyExplode, buildDevice, type DeviceBuild } from "@/three/device";
import * as T from "@/three/textures";

function useFontsReady(cb: () => void) {
  useEffect(() => {
    let live = true;
    Promise.all([document.fonts?.ready, T.woodcutReady()]).then(() => live && cb());
    return () => {
      live = false;
    };
  }, [cb]);
}

/**
 * The वि device in a React Three Fiber scene. One build, three material configurations:
 * switching edition lerps the metal and swaps the printed surfaces; the geometry never changes.
 */
export function Device({
  edition,
  explode = 0,
  onBuild,
  spin = 0,
}: {
  edition: Edition;
  /** 0 assembled, 1 exploded. A ref lets scroll drive it without re-rendering. */
  explode?: number | React.RefObject<number>;
  onBuild?: (b: DeviceBuild) => void;
  /** Idle rotation speed, radians per second. */
  spin?: number;
}) {
  // Built once; edition changes are applied below as material updates.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const b = useMemo(() => buildDevice(edition), []);
  const spinner = useRef<THREE.Group>(null);
  const cur = useRef(typeof explode === "number" ? explode : 0);
  const target = useRef({ finish: new THREE.Color(edition.finish), trim: new THREE.Color(edition.trim), metal: { ...edition.metal } });
  const printed = useRef(edition.code);

  // Printed surfaces follow the edition (and are redrawn once web fonts are ready).
  const reprint = useMemo(
    () => () => {
      const old = [b.mats.plate.map, b.mats.artwork.map, b.mats.artwork.bumpMap, b.mats.artwork.roughnessMap];
      b.mats.plate.map = T.rearLabel(edition);
      const etch = T.etching(edition);
      b.mats.artwork.map = etch.map;
      b.mats.artwork.bumpMap = etch.bump;
      b.mats.artwork.roughnessMap = etch.rough;
      b.mats.artwork.metalness = edition.metal.metalness;
      b.mats.plate.needsUpdate = b.mats.artwork.needsUpdate = true;
      old.forEach((t) => t?.dispose());
      printed.current = edition.code;
    },
    [b, edition],
  );
  useFontsReady(reprint);

  useEffect(() => {
    target.current = { finish: new THREE.Color(edition.finish), trim: new THREE.Color(edition.trim), metal: { ...edition.metal } };
    if (printed.current !== edition.code) reprint();
    b.mats.smoke.attenuationColor.set(edition.smoke).lerp(new THREE.Color(color.claro), 0.25);
    b.mats.smoke.color.set(edition.smoke).lerp(new THREE.Color(color.paper), 0.62);
  }, [edition, b, reprint]);

  useEffect(() => {
    onBuild?.(b);
  }, [b, onBuild]);

  useEffect(
    () => () => {
      b.root.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.LineSegments) o.geometry.dispose();
      });
    },
    [b],
  );

  useFrame((_, dt) => {
    const k = 1 - Math.exp(-3.5 * dt);
    const t = target.current;
    b.mats.shell.color.lerp(t.finish, k);
    b.mats.trim.color.lerp(t.trim, k);
    b.mats.shell.metalness = THREE.MathUtils.lerp(b.mats.shell.metalness, t.metal.metalness, k);
    b.mats.shell.roughness = THREE.MathUtils.lerp(b.mats.shell.roughness, Math.min(1, t.metal.roughness * 1.9), k);
    const goal = typeof explode === "number" ? explode : explode.current ?? 0;
    cur.current = THREE.MathUtils.damp(cur.current, goal, 5, dt);
    applyExplode(b, cur.current);
    if (spin && spinner.current) spinner.current.rotation.y += spin * dt;
  });

  return (
    <group ref={spinner}>
      <primitive object={b.root} />
    </group>
  );
}
