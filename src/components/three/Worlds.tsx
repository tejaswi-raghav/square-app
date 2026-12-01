"use client";
import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PresentationControls } from "@react-three/drei";
import * as THREE from "three";
import { editions, type EditionCode } from "@/design/tokens";
import { Kit } from "./Kit";
import { Fit } from "./Studio";

/**
 * The six edition environments, built as real geometry: one terrain mesh that morphs between
 * six landforms, with fog, sky and light that crossfade. The device sits in front and can be
 * turned independently of the landscape.
 */

// ---- deterministic value noise ----
function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x: number, y: number, oct = 5) {
  let f = 0, amp = 0.5, freq = 1;
  for (let i = 0; i < oct; i++) {
    f += amp * noise(x * freq, y * freq);
    freq *= 2.03;
    amp *= 0.5;
  }
  return f;
}
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

type Landform = (typeof editions)[number]["terrain"];
function height(kind: Landform, x: number, z: number) {
  const n = fbm(x * 0.045, z * 0.045);
  switch (kind) {
    case "dunes":
      return 2.2 * Math.sin(x * 0.12 + z * 0.05 + n * 3) * (0.4 + n) + n * 1.5;
    case "golden":
      return 4.2 * (1 - Math.abs(Math.sin(x * 0.09 + z * 0.03 + n * 4))) + n * 2;
    case "canyon": {
      const b = fbm(x * 0.03, z * 0.03) * 16;
      return Math.floor(b / 2.2) * 2.2 + (b % 2.2) * 0.25 - 4;
    }
    case "ridges": {
      const r = 1 - Math.abs(fbm(x * 0.035, z * 0.035) * 2 - 1);
      return r * r * 18 - 4;
    }
    case "volcanic": {
      const cone = Math.max(0, 14 - Math.hypot(x + 14, z + 52) * 0.5) + Math.max(0, 9 - Math.hypot(x - 26, z + 40) * 0.55);
      return cone + fbm(x * 0.12, z * 0.12) * 3 - 1;
    }
    case "stone":
      return Math.floor(fbm(x * 0.05, z * 0.05) * 6) * 1.1 + fbm(x * 0.3, z * 0.3) * 0.4 - 1;
  }
}

const SIZE_X = 140, SIZE_Z = 110, SEG_X = 140, SEG_Z = 110;

export const terrainMaterial = new THREE.MeshStandardMaterial({ color: editions[5].ground, roughness: 0.96, metalness: 0, flatShading: true });

let built: { geometry: THREE.PlaneGeometry; heights: Record<string, Float32Array> } | null = null;
/** Built once, outside React: the terrain mesh and the six landforms it morphs between. */
function buildTerrain() {
  if (built) return built;
  const g = new THREE.PlaneGeometry(SIZE_X, SIZE_Z, SEG_X, SEG_Z);
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0, -SIZE_Z / 2 + 12);
  const pos = g.attributes.position;
  const heights: Record<string, Float32Array> = {};
  for (const e of editions) {
    const arr = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      // Keep the ground near the device low and calm; let the landform rise with distance.
      const keep = smooth(8, 30, Math.hypot(x, z));
      arr[i] = height(e.terrain, x, z) * (0.15 + 0.85 * keep);
    }
    heights[e.code] = arr;
  }
  built = { geometry: g, heights };
  return built;
}

function Terrain({ code, reduced }: { code: EditionCode; reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const cur = useRef<Float32Array | null>(null);
  const { geometry } = buildTerrain();

  useFrame((_, dt) => {
    if (!mesh.current) return;
    const g = mesh.current.geometry as THREE.PlaneGeometry;
    const target = buildTerrain().heights[code];
    const pos = g.attributes.position as THREE.BufferAttribute;
    if (!cur.current) cur.current = Float32Array.from(target);
    const k = reduced ? 1 : 1 - Math.exp(-2.2 * dt);
    let moved = 0;
    for (let i = 0; i < pos.count; i++) {
      const d = target[i] - cur.current[i];
      if (Math.abs(d) > 1e-3) {
        cur.current[i] += d * k;
        moved++;
      }
      if (pos.getY(i) !== cur.current[i]) pos.setY(i, cur.current[i]);
    }
    if (moved || !g.userData.ready) {
      g.userData.ready = true;
      pos.needsUpdate = true;
      g.computeVertexNormals();
    }
  });

  return <mesh ref={mesh} geometry={geometry} material={terrainMaterial} position={[0, -5.6, 0]} receiveShadow />;
}

/** Crossfades sky, fog, ground and light colours toward the selected edition. */
function Atmosphere({ code, reduced }: { code: EditionCode; reduced: boolean }) {
  const e = editions.find((x) => x.code === code)!;
  const bg = useRef<THREE.Color>(null);
  const fog = useRef<THREE.Fog>(null);
  const [first] = useState(e.sky);
  const key = useRef<THREE.DirectionalLight>(null);
  const amb = useRef<THREE.AmbientLight>(null);
  const sky = useMemo(() => new THREE.Color(e.sky), [e.sky]);
  const light = useMemo(() => new THREE.Color(e.light), [e.light]);
  const ground = useMemo(() => new THREE.Color(e.ground), [e.ground]);
  const dark = ["CM", "MA", "OS"].includes(code);
  useFrame((_, dt) => {
    const k = reduced ? 1 : 1 - Math.exp(-2.4 * dt);
    bg.current?.lerp(sky, k);
    fog.current?.color.lerp(sky, k);
    terrainMaterial.color.lerp(ground, k);
    if (key.current) {
      key.current.color.lerp(light, k);
      key.current.intensity = THREE.MathUtils.lerp(key.current.intensity, dark ? 2.4 : 3.0, k);
    }
    if (amb.current) amb.current.intensity = THREE.MathUtils.lerp(amb.current.intensity, dark ? 0.18 : 0.55, k);
  });
  return (
    <>
      <color ref={bg} attach="background" args={[first]} />
      <fog ref={fog} attach="fog" args={[first, 22, 95]} />
      <ambientLight ref={amb} intensity={0.4} />
      <directionalLight
        ref={key}
        position={[-14, 16, 10]}
        intensity={2.6}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.0004}
      />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={1.6} color="white" position={[5, 6, 8]} scale={[10, 5, 1]} />
        <Lightformer form="rect" intensity={0.8} color="white" position={[-8, 2, -4]} rotation-y={Math.PI / 2} scale={[12, 1.5, 1]} />
      </Environment>
    </>
  );
}

export type WorldView = "front" | "three-quarter" | "rear" | "side" | "top" | "bottom" | "macro";
const VIEWS: Record<WorldView, { pos: [number, number, number]; look: [number, number, number] }> = {
  "three-quarter": { pos: [12, 3.6, 25], look: [0, 2.2, 0] },
  front: { pos: [0, 2.4, 25], look: [0, 2.2, 0] },
  rear: { pos: [0, 2.4, -25], look: [0, 2.2, 0] },
  side: { pos: [25, 2.4, 0.01], look: [0, 2.2, 0] },
  top: { pos: [0.01, 24, 0.6], look: [0, 0, 0] },
  bottom: { pos: [0.01, -16, 2], look: [0, 0, 0] },
  macro: { pos: [2.6, 3.0, 6.2], look: [1.0, 1.9, 1.0] },
};

function Rig({ view }: { view: WorldView }) {
  const { camera } = useThree();
  const pos = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);
  const cur = useRef(new THREE.Vector3(...VIEWS["three-quarter"].look));
  useFrame((_, dt) => {
    pos.set(...VIEWS[view].pos);
    look.set(...VIEWS[view].look);
    const k = 1 - Math.exp(-3 * dt);
    camera.position.lerp(pos, k);
    cur.current.lerp(look, k);
    camera.lookAt(cur.current);
  });
  return null;
}

function Idle({ children, reduced }: { children: React.ReactNode; reduced: boolean }) {
  const g = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (g.current && !reduced) g.current.position.y = Math.sin(clock.elapsedTime * 0.6) * 0.12;
  });
  return <group ref={g}>{children}</group>;
}

export function WorldsScene({ code, view, reduced = false, onReady }: { code: EditionCode; view: WorldView; reduced?: boolean; onReady?: () => void }) {
  const e = editions.find((x) => x.code === code)!;
  const lightInk = ["CO", "CM", "MA", "OS"].includes(code);
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 1.75]}
      camera={{ position: VIEWS["three-quarter"].pos, fov: 32, near: 0.5, far: 220 }}
      gl={{ antialias: true, toneMapping: THREE.AgXToneMapping, toneMappingExposure: 1.1 }}
      onCreated={() => onReady?.()}
    >
      <Atmosphere code={code} reduced={reduced} />
      <Terrain code={code} reduced={reduced} />
      <Rig view={view} />
      <Fit />
      <PresentationControls global={false} cursor speed={1.6} polar={[-0.6, 0.6]} azimuth={[-Infinity, Infinity]}>
        <Idle reduced={reduced}>
          <Kit finish={e.finish} code={e.code} lightInk={lightInk} />
        </Idle>
      </PresentationControls>
    </Canvas>
  );
}
